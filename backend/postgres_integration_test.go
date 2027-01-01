package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/crypto/bcrypt"
)

func TestPostgresMigrationAndBedugulSeed(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect test database: %v", err)
	}
	defer db.Close()

	if err := migrate(ctx, db); err != nil {
		t.Fatalf("apply schema migration: %v", err)
	}
	if err := migrate(ctx, db); err != nil {
		t.Fatalf("reapplying migrations should be idempotent: %v", err)
	}
	var migrationCount int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM schema_migrations").Scan(&migrationCount); err != nil {
		t.Fatalf("read migration ledger: %v", err)
	}
	if migrationCount != 35 {
		t.Fatalf("expected thirty-five recorded migrations, got %d", migrationCount)
	}

	var rentalModelCount, seededUnitModelCount int
	if err := db.QueryRow(ctx, `
		SELECT COUNT(DISTINCT m.id),
		       COUNT(DISTINCT m.id) FILTER (WHERE EXISTS (
		         SELECT 1 FROM fleet_units u
		         WHERE u.vehicle_model_id=m.id AND u.operational_status='active'
		       ))
		FROM catalog_products p
		JOIN fleet_vehicle_models m ON m.id=p.fleet_vehicle_model_id
		WHERE p.product_type='car_rental'
		  AND p.commercial_group='rental_with_driver'
		  AND p.status='published'
		  AND m.status='active'`).Scan(&rentalModelCount, &seededUnitModelCount); err != nil {
		t.Fatalf("count seeded chauffeur-rental inventory: %v", err)
	}
	if rentalModelCount != 18 || seededUnitModelCount != rentalModelCount {
		t.Fatalf("expected one active initial unit for each of 18 published rental models, got %d models and %d seeded", rentalModelCount, seededUnitModelCount)
	}
	var orderDocumentTables int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public' AND table_name IN ('booking_itineraries','booking_itinerary_items','service_vouchers','service_voucher_redemptions')").Scan(&orderDocumentTables); err != nil { t.Fatalf("check order document tables: %v", err) }
	if orderDocumentTables != 4 { t.Fatalf("expected all four order document tables, got %d", orderDocumentTables) }

	var memberTables, economicsColumns, watersportCategory int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public' AND table_name IN ('customer_accounts','customer_sessions')").Scan(&memberTables); err != nil {
		t.Fatalf("check member account tables: %v", err)
	}
	if memberTables != 2 {
		t.Fatalf("expected customer account and session tables, got %d", memberTables)
	}
	var dashboardPreferenceTable int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public' AND table_name='admin_dashboard_preferences'").Scan(&dashboardPreferenceTable); err != nil {
		t.Fatalf("check dashboard preference table: %v", err)
	}
	if dashboardPreferenceTable != 1 {
		t.Fatalf("expected dashboard preference table, got %d", dashboardPreferenceTable)
	}
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM information_schema.columns WHERE table_schema='public' AND table_name='pricing_rates' AND column_name IN ('cost_amount','operational_cost_amount','compare_at_amount')").Scan(&economicsColumns); err != nil {
		t.Fatalf("check product economics columns: %v", err)
	}
	if economicsColumns != 3 {
		t.Fatalf("expected internal cost, operational cost and compare-at columns, got %d", economicsColumns)
	}
	var fleetYearColumn int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM information_schema.columns WHERE table_schema='public' AND table_name='fleet_units' AND column_name='model_year'").Scan(&fleetYearColumn); err != nil {
		t.Fatalf("check physical fleet unit model year column: %v", err)
	}
	if fleetYearColumn != 1 {
		t.Fatalf("expected model year on each physical fleet unit, got %d", fleetYearColumn)
	}
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM catalog_categories child JOIN catalog_categories parent ON parent.id=child.parent_id WHERE parent.slug='activity' AND child.slug='watersport'").Scan(&watersportCategory); err != nil {
		t.Fatalf("check Activity / Watersport category seed: %v", err)
	}
	if watersportCategory != 1 {
		t.Fatalf("expected seeded Activity / Watersport category, got %d", watersportCategory)
	}
	if err := ensureBedugulSeed(ctx, db); err != nil {
		t.Fatalf("insert Bedugul seed: %v", err)
	}
	if err := ensureBedugulSeed(ctx, db); err != nil {
		t.Fatalf("repeat Bedugul seed should be safe: %v", err)
	}
	if err := syncLegacyTourPackagesToCatalog(ctx, db); err != nil {
		t.Fatalf("bridge seeded Bedugul package into canonical catalogue: %v", err)
	}
	if err := syncLegacyTourPackagesToCatalog(ctx, db); err != nil {
		t.Fatalf("repeat catalogue bridge should be idempotent: %v", err)
	}

	var linkedProductID, productStatus, robots string
	if err := db.QueryRow(ctx, `
		SELECT tp.catalog_product_id::text, cp.status, seo.robots_directive
		FROM tour_packages tp
		JOIN catalog_products cp ON cp.id=tp.catalog_product_id
		JOIN catalog_product_seo seo ON seo.product_id=cp.id
		WHERE tp.slug='bedugul-tour-bali'
	`).Scan(&linkedProductID, &productStatus, &robots); err != nil {
		t.Fatalf("read canonical Bedugul product link: %v", err)
	}
	if linkedProductID == "" || productStatus != "draft" || robots != "noindex,nofollow" {
		t.Fatalf("Bedugul canonical product must remain linked draft and noindex: id=%q status=%q robots=%q", linkedProductID, productStatus, robots)
	}
	var rateCount, itineraryDayCount, itineraryItemCount, faqCount int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM pricing_rates WHERE product_id=$1", linkedProductID).Scan(&rateCount); err != nil {
		t.Fatalf("count canonical rates: %v", err)
	}
	if err := db.QueryRow(ctx, `
		SELECT COUNT(*) FROM catalog_product_itinerary_days WHERE product_id=$1
	`, linkedProductID).Scan(&itineraryDayCount); err != nil {
		t.Fatalf("count itinerary days: %v", err)
	}
	if err := db.QueryRow(ctx, `
		SELECT COUNT(*) FROM catalog_product_itinerary_items i
		JOIN catalog_product_itinerary_days d ON d.id=i.itinerary_day_id
		WHERE d.product_id=$1
	`, linkedProductID).Scan(&itineraryItemCount); err != nil {
		t.Fatalf("count itinerary items: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM catalog_product_faqs WHERE product_id=$1", linkedProductID).Scan(&faqCount); err != nil {
		t.Fatalf("count canonical FAQs: %v", err)
	}
	if rateCount != 2 || itineraryDayCount != 1 || itineraryItemCount != 5 || faqCount != 6 {
		t.Fatalf("unexpected normalized Bedugul child records: rates=%d days=%d items=%d faqs=%d", rateCount, itineraryDayCount, itineraryItemCount, faqCount)
	}
	var exactRateCount int
	if err := db.QueryRow(ctx, `
		SELECT COUNT(*) FROM pricing_rates
		WHERE product_id=$1 AND status='draft'
		  AND ((label='Paket Reguler' AND amount=700000 AND rate_unit='per_vehicle')
		    OR (label='Paket All Inclusive' AND amount=490000 AND rate_unit='per_person'))
	`, linkedProductID).Scan(&exactRateCount); err != nil {
		t.Fatalf("verify exact migrated draft rates: %v", err)
	}
	if exactRateCount != 2 {
		t.Fatalf("legacy Bedugul draft prices must be preserved exactly, got %d matching rows", exactRateCount)
	}

	var count int
	var status string
	if err := db.QueryRow(ctx, "SELECT COUNT(*), MIN(status) FROM tour_packages WHERE slug='bedugul-tour-bali'").Scan(&count, &status); err != nil {
		t.Fatalf("read seeded package: %v", err)
	}
	if count != 1 || status != "draft" {
		t.Fatalf("expected exactly one unpublished Bedugul draft, got count=%d status=%q", count, status)
	}

	// Exercise the shared commercial catalog and a real unit allocation. The
	// test fixture is synthetic and exists only inside the disposable CI DB.
	var modelID, unitID, rentalProductID, tourProductID, bookingID, itemID string
	if err := db.QueryRow(ctx, `
		INSERT INTO fleet_vehicle_models(make,model,status)
		VALUES('Test Make','Test Fleet Model','active') RETURNING id::text
	`).Scan(&modelID); err != nil {
		t.Fatalf("create fleet model: %v", err)
	}
	if err := db.QueryRow(ctx, `
		INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type)
		VALUES($1,'CI-UNIT-001','owned') RETURNING id::text
	`, modelID).Scan(&unitID); err != nil {
		t.Fatalf("create fleet unit: %v", err)
	}
	if err := db.QueryRow(ctx, `
		INSERT INTO catalog_products(product_type,slug,name,status,fleet_vehicle_model_id)
		VALUES('car_rental','ci-car-rental','CI Car Rental','published',$1) RETURNING id::text
	`, modelID).Scan(&rentalProductID); err != nil {
		t.Fatalf("create rental catalog product: %v", err)
	}
	if err := db.QueryRow(ctx, `
		INSERT INTO catalog_products(product_type,slug,name,status)
		VALUES('multi_day_tour','ci-multi-day-tour','CI Multi-Day Tour','published') RETURNING id::text
	`).Scan(&tourProductID); err != nil {
		t.Fatalf("create multi-day catalog product: %v", err)
	}
	var rateID, promotionID string
	if err := db.QueryRow(ctx, `
		INSERT INTO pricing_rates(product_id,label,amount,rate_unit,status)
		VALUES($1,'CI daily rate',500000,'per_day','active') RETURNING id::text
	`, rentalProductID).Scan(&rateID); err != nil {
		t.Fatalf("create pricing rate: %v", err)
	}
	if err := db.QueryRow(ctx, `
		INSERT INTO promotions(name,discount_type,discount_value,starts_at,ends_at,status)
		VALUES('CI promotion','percentage',10,NOW(),NOW()+INTERVAL '2 days','active')
		RETURNING id::text
	`).Scan(&promotionID); err != nil {
		t.Fatalf("create promotion: %v", err)
	}
	if _, err := db.Exec(ctx, "INSERT INTO promotion_targets(promotion_id,product_id) VALUES($1,$2)", promotionID, rentalProductID); err != nil {
		t.Fatalf("target promotion to product without rate-specific restriction: %v", err)
	}
	if _, err := db.Exec(ctx, "INSERT INTO homepage_offers(product_id,title_override,status) VALUES($1,'Featured without discount','active')", tourProductID); err != nil {
		t.Fatalf("create independent homepage offer: %v", err)
	}

	if err := db.QueryRow(ctx, `
		INSERT INTO bookings(booking_code,status) VALUES('CI-BOOKING-001','confirmed') RETURNING id::text
	`).Scan(&bookingID); err != nil {
		t.Fatalf("create booking: %v", err)
	}
	startsAt := time.Now().UTC().Add(48 * time.Hour).Truncate(time.Second)
	endsAt := startsAt.Add(4 * time.Hour)
	if err := db.QueryRow(ctx, `
		INSERT INTO booking_items(booking_id,product_id,starts_at,ends_at,passenger_count)
		VALUES($1,$2,$3,$4,2) RETURNING id::text
	`, bookingID, rentalProductID, startsAt, endsAt).Scan(&itemID); err != nil {
		t.Fatalf("create booking item: %v", err)
	}
	if _, err := db.Exec(ctx, `
		INSERT INTO booking_vehicle_allocations(booking_item_id,fleet_unit_id,starts_at,ends_at,status)
		VALUES($1,$2,$3,$4,'confirmed')
	`, itemID, unitID, startsAt, endsAt); err != nil {
		t.Fatalf("allocate fleet unit: %v", err)
	}

	var secondBookingID, secondItemID string
	if err := db.QueryRow(ctx, "INSERT INTO bookings(booking_code,status) VALUES('CI-BOOKING-002','confirmed') RETURNING id::text").Scan(&secondBookingID); err != nil {
		t.Fatalf("create second booking: %v", err)
	}
	if err := db.QueryRow(ctx, `
		INSERT INTO booking_items(booking_id,product_id,starts_at,ends_at)
		VALUES($1,$2,$3,$4) RETURNING id::text
	`, secondBookingID, rentalProductID, startsAt.Add(time.Hour), endsAt.Add(time.Hour)).Scan(&secondItemID); err != nil {
		t.Fatalf("create second booking item: %v", err)
	}
	if _, err := db.Exec(ctx, `
		INSERT INTO booking_vehicle_allocations(booking_item_id,fleet_unit_id,starts_at,ends_at,status)
		VALUES($1,$2,$3,$4,'held')
	`, secondItemID, unitID, startsAt.Add(time.Hour), endsAt.Add(time.Hour)); err == nil {
		t.Fatal("overlapping allocation for the same physical unit should be rejected")
	}
	if _, err := db.Exec(ctx, "UPDATE booking_vehicle_allocations SET status='released' WHERE booking_item_id=$1", itemID); err != nil {
		t.Fatalf("release allocation: %v", err)
	}
	if _, err := db.Exec(ctx, `
		INSERT INTO booking_vehicle_allocations(booking_item_id,fleet_unit_id,starts_at,ends_at,status)
		VALUES($1,$2,$3,$4,'held')
	`, secondItemID, unitID, startsAt.Add(time.Hour), endsAt.Add(time.Hour)); err != nil {
		t.Fatalf("released unit should be allocatable for another time: %v", err)
	}
}



func TestBusinessFoundationMigrationCreatesCoreDomainsWithoutBusinessFixtures(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect test database: %v", err)
	}
	defer db.Close()
	if err := migrate(ctx, db); err != nil {
		t.Fatalf("apply migrations: %v", err)
	}

	required := []string{
		"customers", "customer_consents", "customer_reviews", "customer_review_revisions", "leads", "follow_up_tasks",
		"vendors", "vendor_contacts", "booking_status_history",
		"operational_assignments", "fleet_maintenance_records",
		"media_assets", "catalog_product_media", "catalog_product_itinerary_days",
		"catalog_product_itinerary_items", "catalog_product_faqs", "catalog_product_seo",
		"invoices", "invoice_lines", "payment_attempts", "payments",
		"provider_webhook_events", "refunds", "chart_of_accounts",
		"accounting_periods", "journal_entries", "journal_lines", "cash_accounts",
		"expense_claims", "vendor_bills", "notification_templates",
		"notification_jobs", "notification_attempts", "business_settings", "document_records",
	}
	for _, table := range required {
		var exists bool
		if err := db.QueryRow(ctx, "SELECT to_regclass('public.' || $1) IS NOT NULL", table).Scan(&exists); err != nil {
			t.Fatalf("check table %s: %v", table, err)
		}
		if !exists {
			t.Errorf("required business foundation table %q is missing", table)
		}
	}

	var customerCount, vendorCount, invoiceCount, paymentCount int
	for table, target := range map[string]*int{
		"customers": &customerCount, "vendors": &vendorCount,
		"invoices": &invoiceCount, "payments": &paymentCount,
	} {
		if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM "+table).Scan(target); err != nil {
			t.Fatalf("count %s: %v", table, err)
		}
	}
	if customerCount != 0 || vendorCount != 0 || invoiceCount != 0 || paymentCount != 0 {
		t.Fatalf("migration must not create fake business records: customers=%d vendors=%d invoices=%d payments=%d", customerCount, vendorCount, invoiceCount, paymentCount)
	}
}


func TestCRMCustomerAPICreatesListsUpdatesAndAudits(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect test database: %v", err)
	}
	defer db.Close()
	if err := migrate(ctx, db); err != nil {
		t.Fatalf("apply migrations: %v", err)
	}

	suffix := time.Now().UTC().Format("20060102150405000000000")
	var actorID string
	if err := db.QueryRow(ctx, "INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text", "ci-crm-"+suffix).Scan(&actorID); err != nil {
		t.Fatalf("create admin actor: %v", err)
	}
	app := &app{db: db}
	withActor := func(req *http.Request) *http.Request {
		return req.WithContext(context.WithValue(req.Context(), sessionUserKey, actorID))
	}
	email := "crm-" + suffix + "@example.test"
	body := `{"full_name":"CRM Integration Customer","email":"` + email + `","phone":"+628123456789","country_code":"ID","preferred_language":"id","notes":"synthetic integration fixture"}`
	createReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/customers", strings.NewReader(body)))
	createRec := httptest.NewRecorder()
	app.createCustomer(createRec, createReq)
	if createRec.Code != http.StatusCreated {
		t.Fatalf("create customer status=%d body=%s", createRec.Code, createRec.Body.String())
	}
	var created customerRecord
	if err := json.Unmarshal(createRec.Body.Bytes(), &created); err != nil {
		t.Fatalf("decode created customer: %v", err)
	}
	if created.ID == "" || created.Email != email || created.FullName != "CRM Integration Customer" {
		t.Fatalf("unexpected created customer: %#v", created)
	}

	listReq := withActor(httptest.NewRequest(http.MethodGet, "/api/v1/admin/customers?q=CRM+Integration", nil))
	listRec := httptest.NewRecorder()
	app.adminCustomers(listRec, listReq)
	if listRec.Code != http.StatusOK || !strings.Contains(listRec.Body.String(), email) || !strings.Contains(listRec.Body.String(), `"total":1`) {
		t.Fatalf("customer list did not return created customer: status=%d body=%s", listRec.Code, listRec.Body.String())
	}

	updatedBody := `{"full_name":"CRM Integration Customer Updated","email":"` + email + `","phone":"+628123456789","country_code":"ID","preferred_language":"en","notes":"updated synthetic fixture"}`
	updateReq := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/customers/"+created.ID, strings.NewReader(updatedBody)))
	updateReq.SetPathValue("id", created.ID)
	updateRec := httptest.NewRecorder()
	app.updateCustomer(updateRec, updateReq)
	if updateRec.Code != http.StatusOK || !strings.Contains(updateRec.Body.String(), "CRM Integration Customer Updated") {
		t.Fatalf("update customer failed: status=%d body=%s", updateRec.Code, updateRec.Body.String())
	}

	var auditCount int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM audit_events WHERE resource_type='customer' AND resource_id=$1", created.ID).Scan(&auditCount); err != nil {
		t.Fatalf("count customer audit events: %v", err)
	}
	if auditCount != 2 {
		t.Fatalf("expected create and update audit events, got %d", auditCount)
	}
}

func TestLoginRateLimitAndExpiredRecordCleanup(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect test database: %v", err)
	}
	defer db.Close()
	if err := migrate(ctx, db); err != nil {
		t.Fatalf("apply migrations: %v", err)
	}

	app := &app{db: db}
	suffix := time.Now().UTC().Format("20060102150405000000000")
	username := "ci-rate-limit-" + suffix
	req := httptest.NewRequest("POST", "/api/v1/admin/login", nil)
	req.RemoteAddr = "198.51.100.24:54321"
	keys := loginRateLimitKeys(req, username, false)

	for attempt := 0; attempt < loginAttemptLimit; attempt++ {
		if err := app.recordLoginFailure(ctx, keys); err != nil {
			t.Fatalf("record login failure %d: %v", attempt+1, err)
		}
	}
	blocked, err := app.loginRateLimited(ctx, keys)
	if err != nil {
		t.Fatalf("check blocked login buckets: %v", err)
	}
	if !blocked {
		t.Fatal("expected login buckets to be blocked after the configured failure limit")
	}
	loginReq := httptest.NewRequest("POST", "/api/v1/admin/login", strings.NewReader(`{"username":"`+username+`","password":"wrong"}`))
	loginReq.RemoteAddr = req.RemoteAddr
	loginRec := httptest.NewRecorder()
	app.login(loginRec, loginReq)
	if loginRec.Code != http.StatusTooManyRequests || loginRec.Header().Get("Retry-After") != "900" {
		t.Fatalf("blocked login should return 429 and Retry-After, status=%d retry=%q body=%s", loginRec.Code, loginRec.Header().Get("Retry-After"), loginRec.Body.String())
	}
	if err := app.clearLoginFailures(ctx, keys); err != nil {
		t.Fatalf("clear successful login buckets: %v", err)
	}
	blocked, err = app.loginRateLimited(ctx, keys)
	if err != nil || blocked {
		t.Fatalf("successful login should clear buckets, blocked=%v err=%v", blocked, err)
	}

	var userID string
	if err := db.QueryRow(ctx, `
		INSERT INTO admin_users(username,password_hash,active)
		VALUES($1,'integration-test-only',TRUE) RETURNING id::text
	`, username).Scan(&userID); err != nil {
		t.Fatalf("create admin cleanup fixture: %v", err)
	}
	expiredToken := hashToken("expired-session-" + suffix)
	if _, err := db.Exec(ctx, `
		INSERT INTO admin_sessions(user_id,token_hash,csrf_hash,expires_at)
		VALUES($1,$2,$3,NOW()-INTERVAL '1 hour')
	`, userID, expiredToken, hashToken("expired-csrf-"+suffix)); err != nil {
		t.Fatalf("create expired session fixture: %v", err)
	}

	staleBucket := hashRateLimitBucket("stale:" + suffix)
	if _, err := db.Exec(ctx, `
		INSERT INTO auth_login_attempts(bucket_key,attempts,window_started_at,updated_at)
		VALUES($1,1,NOW()-INTERVAL '2 days',NOW()-INTERVAL '2 days')
	`, staleBucket); err != nil {
		t.Fatalf("create stale login bucket fixture: %v", err)
	}
	if err := app.cleanupExpiredRecords(ctx); err != nil {
		t.Fatalf("cleanup expired records: %v", err)
	}

	var sessionCount, staleBucketCount int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM admin_sessions WHERE token_hash=$1", expiredToken).Scan(&sessionCount); err != nil {
		t.Fatalf("check expired session cleanup: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM auth_login_attempts WHERE bucket_key=$1", staleBucket).Scan(&staleBucketCount); err != nil {
		t.Fatalf("check stale login bucket cleanup: %v", err)
	}
	if sessionCount != 0 || staleBucketCount != 0 {
		t.Fatalf("expected expired records removed, session_count=%d stale_bucket_count=%d", sessionCount, staleBucketCount)
	}
}


func TestPackageMutationsAndAuditAreAtomic(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect test database: %v", err)
	}
	defer db.Close()
	if err := migrate(ctx, db); err != nil {
		t.Fatalf("apply migrations: %v", err)
	}

	suffix := time.Now().UTC().Format("20060102150405000000000")
	username := "ci-audit-" + suffix
	var actorID string
	if err := db.QueryRow(ctx, `
		INSERT INTO admin_users(username,password_hash,active)
		VALUES($1,'integration-test-only',TRUE) RETURNING id::text
	`, username).Scan(&actorID); err != nil {
		t.Fatalf("create admin actor: %v", err)
	}
	app := &app{db: db}
	slug := "ci-audit-package-" + suffix
	body := `{"name":"CI Audit Package","slug":"` + slug + `","status":"draft"}`
	withActor := func(req *http.Request, actor string) *http.Request {
		return req.WithContext(context.WithValue(req.Context(), sessionUserKey, actor))
	}
	countPackage := func() int {
		var count int
		if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM tour_packages WHERE slug=$1", slug).Scan(&count); err != nil {
			t.Fatalf("count package fixture: %v", err)
		}
		return count
	}
	countAudit := func(packageID string) int {
		var count int
		if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM audit_events WHERE resource_type='tour_package' AND resource_id=$1", packageID).Scan(&count); err != nil {
			t.Fatalf("count audit fixture: %v", err)
		}
		return count
	}

	badCreate := withActor(httptest.NewRequest("POST", "/api/v1/admin/packages", strings.NewReader(body)), "not-a-uuid")
	badCreateRec := httptest.NewRecorder()
	app.createPackage(badCreateRec, badCreate)
	if badCreateRec.Code != http.StatusInternalServerError || countPackage() != 0 {
		t.Fatalf("failed create audit must roll back package insert, status=%d count=%d body=%s", badCreateRec.Code, countPackage(), badCreateRec.Body.String())
	}

	goodCreate := withActor(httptest.NewRequest("POST", "/api/v1/admin/packages", strings.NewReader(body)), actorID)
	goodCreateRec := httptest.NewRecorder()
	app.createPackage(goodCreateRec, goodCreate)
	if goodCreateRec.Code != http.StatusCreated || countPackage() != 1 {
		t.Fatalf("valid create should persist package and audit, status=%d count=%d body=%s", goodCreateRec.Code, countPackage(), goodCreateRec.Body.String())
	}
	var packageID string
	if err := db.QueryRow(ctx, "SELECT id::text FROM tour_packages WHERE slug=$1", slug).Scan(&packageID); err != nil {
		t.Fatalf("read created package ID: %v", err)
	}
	if got := countAudit(packageID); got != 1 {
		t.Fatalf("expected one create audit event, got %d", got)
	}

	updatedBody := `{"name":"CI Audit Package Updated","slug":"` + slug + `","status":"draft"}`
	badUpdate := withActor(httptest.NewRequest("PUT", "/api/v1/admin/packages/"+packageID, strings.NewReader(updatedBody)), "not-a-uuid")
	badUpdate.SetPathValue("id", packageID)
	badUpdateRec := httptest.NewRecorder()
	app.updatePackage(badUpdateRec, badUpdate)
	var nameAfterFailedUpdate string
	if err := db.QueryRow(ctx, "SELECT name FROM tour_packages WHERE id=$1", packageID).Scan(&nameAfterFailedUpdate); err != nil {
		t.Fatalf("read package after failed update: %v", err)
	}
	if badUpdateRec.Code != http.StatusInternalServerError || nameAfterFailedUpdate != "CI Audit Package" || countAudit(packageID) != 1 {
		t.Fatalf("failed update audit must roll back mutation, status=%d name=%q audit=%d", badUpdateRec.Code, nameAfterFailedUpdate, countAudit(packageID))
	}

	goodUpdate := withActor(httptest.NewRequest("PUT", "/api/v1/admin/packages/"+packageID, strings.NewReader(updatedBody)), actorID)
	goodUpdate.SetPathValue("id", packageID)
	goodUpdateRec := httptest.NewRecorder()
	app.updatePackage(goodUpdateRec, goodUpdate)
	if goodUpdateRec.Code != http.StatusNoContent || countAudit(packageID) != 2 {
		t.Fatalf("valid update should commit with audit, status=%d audit=%d", goodUpdateRec.Code, countAudit(packageID))
	}

	badDelete := withActor(httptest.NewRequest("DELETE", "/api/v1/admin/packages/"+packageID, nil), "not-a-uuid")
	badDelete.SetPathValue("id", packageID)
	badDeleteRec := httptest.NewRecorder()
	app.deletePackage(badDeleteRec, badDelete)
	var statusAfterFailedDelete string
	if err := db.QueryRow(ctx, "SELECT status FROM tour_packages WHERE id=$1", packageID).Scan(&statusAfterFailedDelete); err != nil {
		t.Fatalf("read package after failed archive: %v", err)
	}
	if badDeleteRec.Code != http.StatusInternalServerError || statusAfterFailedDelete != "draft" || countAudit(packageID) != 2 {
		t.Fatalf("failed archive audit must roll back status, status_code=%d status=%q audit=%d", badDeleteRec.Code, statusAfterFailedDelete, countAudit(packageID))
	}

	goodDelete := withActor(httptest.NewRequest("DELETE", "/api/v1/admin/packages/"+packageID, nil), actorID)
	goodDelete.SetPathValue("id", packageID)
	goodDeleteRec := httptest.NewRecorder()
	app.deletePackage(goodDeleteRec, goodDelete)
	var finalStatus string
	if err := db.QueryRow(ctx, "SELECT status FROM tour_packages WHERE id=$1", packageID).Scan(&finalStatus); err != nil {
		t.Fatalf("read archived package: %v", err)
	}
	if goodDeleteRec.Code != http.StatusNoContent || finalStatus != "archived" || countAudit(packageID) != 3 {
		t.Fatalf("valid archive should commit with audit, status_code=%d status=%q audit=%d", goodDeleteRec.Code, finalStatus, countAudit(packageID))
	}
}


func TestLegacySchemaWithoutMigrationLedgerUpgradesSafely(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	baseDB, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect base test database: %v", err)
	}
	defer baseDB.Close()

	schemaName := fmt.Sprintf("legacy_upgrade_%d", time.Now().UnixNano())
	if _, err := baseDB.Exec(ctx, "CREATE SCHEMA "+schemaName); err != nil {
		t.Fatalf("create isolated legacy schema: %v", err)
	}
	if _, err := baseDB.Exec(ctx, "CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public"); err != nil {
		_, _ = baseDB.Exec(ctx, "DROP SCHEMA "+schemaName+" CASCADE")
		t.Fatalf("ensure pgcrypto extension: %v", err)
	}

	config, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		_, _ = baseDB.Exec(ctx, "DROP SCHEMA "+schemaName+" CASCADE")
		t.Fatalf("parse legacy test database config: %v", err)
	}
	if config.ConnConfig.RuntimeParams == nil {
		config.ConnConfig.RuntimeParams = map[string]string{}
	}
	config.ConnConfig.RuntimeParams["search_path"] = schemaName + ",public"
	legacyDB, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		_, _ = baseDB.Exec(ctx, "DROP SCHEMA "+schemaName+" CASCADE")
		t.Fatalf("connect isolated legacy schema: %v", err)
	}
	defer func() {
		legacyDB.Close()
		cleanupCtx, cleanupCancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cleanupCancel()
		_, _ = baseDB.Exec(cleanupCtx, "DROP SCHEMA "+schemaName+" CASCADE")
	}()

	legacySchema, err := embeddedFiles.ReadFile("migrations/001_init.sql")
	if err != nil {
		t.Fatalf("read legacy schema migration: %v", err)
	}
	if _, err := legacyDB.Exec(ctx, string(legacySchema)); err != nil {
		t.Fatalf("create legacy schema without ledger: %v", err)
	}
	var ledgerExists bool
	if err := legacyDB.QueryRow(ctx, "SELECT EXISTS(SELECT 1 FROM information_schema.tables WHERE table_schema=$1 AND table_name='schema_migrations')", schemaName).Scan(&ledgerExists); err != nil {
		t.Fatalf("check missing legacy migration ledger: %v", err)
	}
	if ledgerExists {
		t.Fatal("legacy fixture should not have a migration ledger before upgrade")
	}

	if err := migrate(ctx, legacyDB); err != nil {
		t.Fatalf("upgrade legacy schema without ledger: %v", err)
	}
	var migrationCount int
	if err := legacyDB.QueryRow(ctx, "SELECT COUNT(*) FROM schema_migrations").Scan(&migrationCount); err != nil {
		t.Fatalf("read upgraded migration ledger: %v", err)
	}
	if migrationCount != 35 {
		t.Fatalf("expected all thirty-five migrations recorded after legacy upgrade, got %d", migrationCount)
	}
	if err := migrate(ctx, legacyDB); err != nil {
		t.Fatalf("reapply legacy upgrade idempotently: %v", err)
	}
	if err := legacyDB.QueryRow(ctx, "SELECT COUNT(*) FROM schema_migrations").Scan(&migrationCount); err != nil {
		t.Fatalf("read migration ledger after reapply: %v", err)
	}
	if migrationCount != 35 {
		t.Fatalf("reapply must not duplicate thirty-five migration rows, got %d", migrationCount)
	}
}


func TestBootstrapAdminPasswordDoesNotOverwriteExistingPassword(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatalf("connect test database: %v", err)
	}
	defer db.Close()
	if err := migrate(ctx, db); err != nil {
		t.Fatalf("apply migrations: %v", err)
	}

	username := "ci-bootstrap-" + time.Now().UTC().Format("20060102150405000000000")
	if err := ensureInitialAdmin(ctx, db, username, "first-bootstrap-password"); err != nil {
		t.Fatalf("create bootstrap admin: %v", err)
	}
	var firstHash string
	if err := db.QueryRow(ctx, "SELECT password_hash FROM admin_users WHERE username=$1", username).Scan(&firstHash); err != nil {
		t.Fatalf("read first bootstrap hash: %v", err)
	}
	if err := bcrypt.CompareHashAndPassword([]byte(firstHash), []byte("first-bootstrap-password")); err != nil {
		t.Fatalf("first configured password should authenticate: %v", err)
	}

	if err := ensureInitialAdmin(ctx, db, username, "rotated-bootstrap-password"); err != nil {
		t.Fatalf("re-running bootstrap for an existing admin should be harmless: %v", err)
	}
	var unchangedHash string
	if err := db.QueryRow(ctx, "SELECT password_hash FROM admin_users WHERE username=$1", username).Scan(&unchangedHash); err != nil {
		t.Fatalf("read existing bootstrap hash: %v", err)
	}
	if unchangedHash != firstHash {
		t.Fatal("bootstrap must not overwrite an existing admin password; password changes belong to the authenticated password-change flow")
	}
	if err := bcrypt.CompareHashAndPassword([]byte(unchangedHash), []byte("first-bootstrap-password")); err != nil {
		t.Fatalf("original password should remain valid after an idempotent bootstrap: %v", err)
	}
	if err := bcrypt.CompareHashAndPassword([]byte(unchangedHash), []byte("rotated-bootstrap-password")); err == nil {
		t.Fatal("a new environment bootstrap secret must not silently replace an existing admin password")
	}
}


func TestCRMLeadLifecycleAndAudit(t *testing.T) {
	dsn:=os.Getenv("TEST_DATABASE_URL");if dsn==""{t.Skip("TEST_DATABASE_URL is not configured")}
	ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
	db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatalf("connect test database: %v",err)};defer db.Close()
	if err:=migrate(ctx,db);err!=nil{t.Fatalf("apply migrations: %v",err)}
	suffix:=time.Now().UTC().Format("20060102150405000000000")
	var actorID string
	if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text","ci-lead-"+suffix).Scan(&actorID);err!=nil{t.Fatalf("create admin actor: %v",err)}
	app:=&app{db:db}
	withActor:=func(req *http.Request)*http.Request{return req.WithContext(context.WithValue(req.Context(),sessionUserKey,actorID))}
	body:=`{"source_channel":"whatsapp","stage":"new","subject":"Bedugul family tour","requested_service":"one_day_tour","requested_start_at":"2027-01-15T01:00:00Z","requested_end_at":"2027-01-15T09:00:00Z","passenger_count":4,"estimated_value":"1250000.00","currency":"IDR"}`
	createReq:=withActor(httptest.NewRequest(http.MethodPost,"/api/v1/admin/leads",strings.NewReader(body)))
	createRec:=httptest.NewRecorder();app.saveLead(createRec,createReq,true)
	if createRec.Code!=http.StatusCreated{t.Fatalf("create lead status=%d body=%s",createRec.Code,createRec.Body.String())}
	var created leadRecord;if err:=json.Unmarshal(createRec.Body.Bytes(),&created);err!=nil{t.Fatalf("decode lead: %v",err)}
	if created.ID==""||created.Stage!="new"||created.EstimatedValue!="1250000.00"{t.Fatalf("unexpected created lead: %#v",created)}
	listReq:=withActor(httptest.NewRequest(http.MethodGet,"/api/v1/admin/leads?source_channel=whatsapp&q=Bedugul",nil))
	listRec:=httptest.NewRecorder();app.adminLeads(listRec,listReq)
	if listRec.Code!=http.StatusOK||!strings.Contains(listRec.Body.String(),created.ID){t.Fatalf("lead list failed: status=%d body=%s",listRec.Code,listRec.Body.String())}
	updated:=`{"source_channel":"whatsapp","stage":"qualified","subject":"Bedugul family tour","requested_service":"one_day_tour","requested_start_at":"2027-01-15T01:00:00Z","requested_end_at":"2027-01-15T09:00:00Z","passenger_count":4,"estimated_value":"1250000.00","currency":"IDR"}`
	updateReq:=withActor(httptest.NewRequest(http.MethodPut,"/api/v1/admin/leads/"+created.ID,strings.NewReader(updated)));updateReq.SetPathValue("id",created.ID)
	updateRec:=httptest.NewRecorder();app.saveLead(updateRec,updateReq,false)
	if updateRec.Code!=http.StatusOK||!strings.Contains(updateRec.Body.String(),"\"qualified\""){t.Fatalf("update lead failed: status=%d body=%s",updateRec.Code,updateRec.Body.String())}
	var audits int;if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM audit_events WHERE resource_type='lead' AND resource_id=$1",created.ID).Scan(&audits);err!=nil{t.Fatalf("count lead audit: %v",err)}
	if audits!=2{t.Fatalf("expected create/update audit events, got %d",audits)}
	badReq:=withActor(httptest.NewRequest(http.MethodPost,"/api/v1/admin/leads",strings.NewReader(`{"source_channel":"website","stage":"lost","subject":"Invalid lost lead"}`)))
	badRec:=httptest.NewRecorder();app.saveLead(badRec,badReq,true)
	if badRec.Code!=http.StatusBadRequest{t.Fatalf("lost lead without reason should be rejected, got %d",badRec.Code)}
}


func TestHTTPRoutePatternsAreUnique(t *testing.T) {
	source, err := os.ReadFile("main.go")
	if err != nil { t.Fatalf("read HTTP route registrations: %v", err) }
	seen := map[string]int{}
	for lineNo, line := range strings.Split(string(source), "\n") {
		if !strings.Contains(line, "mux.Handle") { continue }
		start := strings.Index(line, "(")
		if start < 0 || len(line) < start+2 || line[start+1] != 34 { continue }
		rest := line[start+2:]
		end := strings.IndexByte(rest, 34)
		if end < 0 { continue }
		pattern := rest[:end]
		seen[pattern]++
		if seen[pattern] > 1 { t.Fatalf("duplicate HTTP route %q at main.go line %d", pattern, lineNo+1) }
	}
}
