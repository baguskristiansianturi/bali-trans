package main

import (
	"context"
	"encoding/json"
	"fmt"
	"regexp"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

var legacyMoneyPattern = regexp.MustCompile("^[0-9]+(?:\\.[0-9]{1,2})?$")

type legacyPackagePrice struct {
	Label  string          `json:"label"`
	Amount json.RawMessage `json:"amount"`
	Unit   string          `json:"unit"`
}

type legacyPackageItineraryItem struct {
	Time     string `json:"time"`
	Title    string `json:"title"`
	Note     string `json:"note"`
	Duration string `json:"duration"`
}

type legacyPackageFAQ struct {
	Question string `json:"question"`
	Answer   string `json:"answer"`
}

// syncLegacyTourPackagesToCatalog is a one-way, transactional compatibility
// bridge. The legacy package record remains intact; normalized catalogue tables
// become the canonical data model for future backend APIs. It runs after the
// idempotent seed so clean installations are bridged as well.
func syncLegacyTourPackagesToCatalog(ctx context.Context, db *pgxpool.Pool) error {
	tx, err := db.Begin(ctx)
	if err != nil {
		return fmt.Errorf("begin legacy catalogue bridge: %w", err)
	}
	defer func() { _ = tx.Rollback(ctx) }()

	if _, err := tx.Exec(ctx, "SELECT pg_advisory_xact_lock(7420192602)"); err != nil {
		return fmt.Errorf("lock legacy catalogue bridge: %w", err)
	}

	rows, err := tx.Query(ctx, `
		SELECT id::text, slug, name, status, data, created_at, updated_at
		FROM tour_packages
		WHERE catalog_product_id IS NULL
		ORDER BY created_at, id
	`)
	if err != nil {
		return fmt.Errorf("list legacy tour packages: %w", err)
	}
	type legacyRow struct {
		id, slug, name, status string
		data                   []byte
		createdAt, updatedAt   time.Time
	}
	var packages []legacyRow
	for rows.Next() {
		var item legacyRow
		if err := rows.Scan(&item.id, &item.slug, &item.name, &item.status, &item.data, &item.createdAt, &item.updatedAt); err != nil {
			rows.Close()
			return fmt.Errorf("scan legacy tour package: %w", err)
		}
		packages = append(packages, item)
	}
	if err := rows.Err(); err != nil {
		rows.Close()
		return fmt.Errorf("iterate legacy tour packages: %w", err)
	}
	rows.Close()

	for _, item := range packages {
		if err := bridgeOneLegacyTourPackage(ctx, tx, item.id, item.slug, item.name, item.status, item.data, item.createdAt, item.updatedAt); err != nil {
			return fmt.Errorf("bridge legacy package %q: %w", item.slug, err)
		}
	}
	// The legacy tour_packages table represents daily-tour inventory. Backfill
	// its canonical group for records linked before commercial groups existed.
	if _, err := tx.Exec(ctx, `
		UPDATE catalog_products p
		SET commercial_group='day_tour'
		FROM tour_packages t
		WHERE t.catalog_product_id=p.id
		  AND p.product_type='one_day_tour'
		  AND COALESCE(p.commercial_group,'')=''
	`); err != nil {
		return fmt.Errorf("backfill canonical daily-tour classification: %w", err)
	}
	// Backfill legacy price inclusions once for products bridged by older versions.
	// Never overwrite editorial content already maintained in the canonical CMS.
	if _, err := tx.Exec(ctx, `
		UPDATE catalog_products p
		SET content = COALESCE(p.content, '{}'::jsonb) || jsonb_build_object('pricing_options', t.data->'prices')
		FROM tour_packages t
		WHERE t.catalog_product_id=p.id
		  AND t.data->'prices' IS NOT NULL
		  AND p.content->'pricing_options' IS NULL
	`); err != nil {
		return fmt.Errorf("backfill canonical legacy pricing terms: %w", err)
	}
	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("commit legacy catalogue bridge: %w", err)
	}
	return nil
}

func bridgeOneLegacyTourPackage(ctx context.Context, tx pgx.Tx, id, slug, name, status string, data []byte, createdAt, updatedAt time.Time) error {
	var fields map[string]json.RawMessage
	if err := json.Unmarshal(data, &fields); err != nil {
		return fmt.Errorf("decode legacy JSON: %w", err)
	}
	if slug == "" || name == "" {
		return fmt.Errorf("legacy package is missing slug or name")
	}
	switch status {
	case "draft", "review", "published", "archived":
	default:
		return fmt.Errorf("unsupported legacy status %q", status)
	}

	var existingID string
	err := tx.QueryRow(ctx, "SELECT id::text FROM catalog_products WHERE slug=$1", slug).Scan(&existingID)
	if err == nil {
		return fmt.Errorf("catalog product with slug %q already exists but legacy package is not linked; refusing to guess identity", slug)
	}
	if err != pgx.ErrNoRows {
		return fmt.Errorf("check catalogue slug conflict: %w", err)
	}

	contentFields := make(map[string]json.RawMessage, len(fields))
	for key, value := range fields {
		switch key {
		case "id", "slug", "name", "status", "summary", "description", "itinerary", "faqs", "seoTitle", "seoDescription", "updatedAt":
			continue
		case "prices":
			contentFields["pricing_options"] = value
		default:
			contentFields[key] = value
		}
	}
	if description, ok := fields["description"]; ok {
		contentFields["description"] = description
	}
	contentJSON, err := json.Marshal(contentFields)
	if err != nil {
		return fmt.Errorf("encode canonical content: %w", err)
	}
	summary := rawJSONText(fields["summary"])
	var productID string
	if err := tx.QueryRow(ctx, `
		INSERT INTO catalog_products(product_type,commercial_group,slug,name,status,summary,content,created_at,updated_at)
		VALUES('one_day_tour','day_tour',$1,$2,$3,$4,$5,$6,$7)
		RETURNING id::text
	`, slug, name, status, summary, contentJSON, createdAt, updatedAt).Scan(&productID); err != nil {
		return fmt.Errorf("create canonical catalogue product: %w", err)
	}

	var prices []legacyPackagePrice
	if raw := fields["prices"]; len(raw) > 0 && string(raw) != "null" {
		if err := json.Unmarshal(raw, &prices); err != nil {
			return fmt.Errorf("decode legacy prices: %w", err)
		}
	}
	rateStatus := "draft"
	if status == "published" {
		rateStatus = "active"
	} else if status == "archived" {
		rateStatus = "archived"
	}
	for index, price := range prices {
		label := strings.TrimSpace(price.Label)
		amount := strings.TrimSpace(rawJSONText(price.Amount))
		if label == "" || !legacyMoneyPattern.MatchString(amount) {
			return fmt.Errorf("price row %d has missing label or invalid exact decimal amount", index+1)
		}
		unit, err := normalizeLegacyRateUnit(price.Unit)
		if err != nil {
			return fmt.Errorf("price row %d: %w", index+1, err)
		}
		if _, err := tx.Exec(ctx, `
			INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status)
			VALUES($1,$2,$3::numeric,'IDR',$4,$5)
		`, productID, label, amount, unit, rateStatus); err != nil {
			return fmt.Errorf("insert normalized price row %d: %w", index+1, err)
		}
	}

	var itinerary []legacyPackageItineraryItem
	if raw := fields["itinerary"]; len(raw) > 0 && string(raw) != "null" {
		if err := json.Unmarshal(raw, &itinerary); err != nil {
			return fmt.Errorf("decode legacy itinerary: %w", err)
		}
	}
	if len(itinerary) > 0 {
		var dayID string
		if err := tx.QueryRow(ctx, `
			INSERT INTO catalog_product_itinerary_days(product_id,day_number,title,description,sort_order)
			VALUES($1,1,'Itinerary','',1) RETURNING id::text
		`, productID).Scan(&dayID); err != nil {
			return fmt.Errorf("create itinerary day: %w", err)
		}
		for index, stop := range itinerary {
			title := strings.TrimSpace(stop.Title)
			if title == "" {
				return fmt.Errorf("itinerary item %d has no title", index+1)
			}
			var startTime any
			if strings.TrimSpace(stop.Time) != "" {
				parsed, err := time.Parse("15.04", strings.TrimSpace(stop.Time))
				if err != nil {
					return fmt.Errorf("itinerary item %d has invalid time %q", index+1, stop.Time)
				}
				startTime = parsed.Format("15:04:05")
			}
			if _, err := tx.Exec(ctx, `
				INSERT INTO catalog_product_itinerary_items(itinerary_day_id,title,description,start_time,sort_order)
				VALUES($1,$2,$3,$4,$5)
			`, dayID, title, stop.Note, startTime, index+1); err != nil {
				return fmt.Errorf("insert itinerary item %d: %w", index+1, err)
			}
		}
	}

	var faqs []legacyPackageFAQ
	if raw := fields["faqs"]; len(raw) > 0 && string(raw) != "null" {
		if err := json.Unmarshal(raw, &faqs); err != nil {
			return fmt.Errorf("decode legacy FAQs: %w", err)
		}
	}
	for index, faq := range faqs {
		question, answer := strings.TrimSpace(faq.Question), strings.TrimSpace(faq.Answer)
		if question == "" || answer == "" {
			return fmt.Errorf("FAQ row %d has an empty question or answer", index+1)
		}
		if _, err := tx.Exec(ctx, `
			INSERT INTO catalog_product_faqs(product_id,question,answer,sort_order)
			VALUES($1,$2,$3,$4)
		`, productID, question, answer, index+1); err != nil {
			return fmt.Errorf("insert FAQ row %d: %w", index+1, err)
		}
	}

	robots := "noindex,nofollow"
	if status == "published" {
		robots = "index,follow"
	}
	if _, err := tx.Exec(ctx, `
		INSERT INTO catalog_product_seo(product_id,meta_title,meta_description,robots_directive)
		VALUES($1,NULLIF($2,''),NULLIF($3,''),$4)
	`, productID, rawJSONText(fields["seoTitle"]), rawJSONText(fields["seoDescription"]), robots); err != nil {
		return fmt.Errorf("insert canonical SEO metadata: %w", err)
	}

	tag, err := tx.Exec(ctx, `
		UPDATE tour_packages SET catalog_product_id=$1
		WHERE id=$2 AND catalog_product_id IS NULL
	`, productID, id)
	if err != nil {
		return fmt.Errorf("link legacy package to canonical product: %w", err)
	}
	if tag.RowsAffected() != 1 {
		return fmt.Errorf("legacy package link changed concurrently")
	}
	return nil
}

func rawJSONText(raw json.RawMessage) string {
	if len(raw) == 0 || string(raw) == "null" {
		return ""
	}
	var value string
	if err := json.Unmarshal(raw, &value); err == nil {
		return value
	}
	return strings.TrimSpace(string(raw))
}

func normalizeLegacyRateUnit(value string) (string, error) {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "per mobil", "per vehicle", "per kendaraan":
		return "per_vehicle", nil
	case "per orang", "per person":
		return "per_person", nil
	case "per hari", "per day":
		return "per_day", nil
	case "per trip", "per perjalanan":
		return "per_trip", nil
	case "per paket", "per package":
		return "per_package", nil
	default:
		return "", fmt.Errorf("unsupported legacy price unit %q", value)
	}
}

// syncLegacyCatalogLifecycle keeps the normalized catalogue publication state
// in the same transaction as the temporary legacy package API.
func syncLegacyCatalogLifecycle(ctx context.Context, tx pgx.Tx, legacyPackageID, nextStatus string) error {
	switch nextStatus {
	case "draft", "review", "published", "archived":
	default:
		return fmt.Errorf("unsupported catalogue lifecycle status %q", nextStatus)
	}

	var productID string
	err := tx.QueryRow(ctx, `
		SELECT COALESCE(catalog_product_id::text, '')
		FROM tour_packages
		WHERE id=$1
	`, legacyPackageID).Scan(&productID)
	if err != nil {
		return fmt.Errorf("read linked catalogue product: %w", err)
	}
	if productID == "" {
		return nil
	}

	rateStatus := "draft"
	robots := "noindex,nofollow"
	if nextStatus == "published" {
		rateStatus = "active"
		robots = "index,follow"
	} else if nextStatus == "archived" {
		rateStatus = "archived"
	}

	if _, err := tx.Exec(ctx, `
		UPDATE catalog_products
		SET status=$2, updated_at=NOW()
		WHERE id=$1
	`, productID, nextStatus); err != nil {
		return fmt.Errorf("synchronize catalogue product status: %w", err)
	}
	if _, err := tx.Exec(ctx, `
		UPDATE pricing_rates
		SET status=$2, updated_at=NOW()
		WHERE product_id=$1 AND status <> 'archived'
	`, productID, rateStatus); err != nil {
		return fmt.Errorf("synchronize catalogue rate status: %w", err)
	}
	if _, err := tx.Exec(ctx, `
		UPDATE catalog_product_seo
		SET robots_directive=$2, updated_at=NOW()
		WHERE product_id=$1
	`, productID, robots); err != nil {
		return fmt.Errorf("synchronize catalogue SEO visibility: %w", err)
	}
	return nil
}
