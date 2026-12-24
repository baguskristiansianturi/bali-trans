package main

import (
	"context"
	"encoding/json"
	"fmt"
	"regexp"
	"strings"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

var legacyMoneyPattern = regexp.MustCompile(`^[0-9]+(?:\\.[0-9]{1,2})?$`)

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
// bridge. The legacy package record remains intact; catalog_products and its
// normalized child tables become the canonical read model for future APIs.
// It runs after the idempotent seed so clean installations are bridged too.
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
		SELECT id::text, slug, name, status, data, created_at, updated_at,
		       COALESCE(catalog_product_id::text, '')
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
		var ignoredLink string
		if err := rows.Scan(&item.id, &item.slug, &item.name, &item.status, &item.data, &item.createdAt, &item.updatedAt, &ignoredLink); err != nil {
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
	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("commit legacy catalogue bridge: %w", err)
	}
	return nil
}

func bridgeOneLegacyTourPackage(ctx context.Context, tx interface {
	Exec(context.Context, string, ...any) (pgconnCommandTag, error)
	QueryRow(context.Context, string, ...any) pgxRow
}, id, slug, name, status string, data []byte, createdAt, updatedAt time.Time) error {
	return fmt.Errorf("unreachable")
}
