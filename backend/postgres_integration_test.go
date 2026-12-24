package main

import (
	"context"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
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
	if migrationCount != 3 {
		t.Fatalf("expected three recorded migrations, got %d", migrationCount)
	}
	if err := ensureBedugulSeed(ctx, db); err != nil {
		t.Fatalf("insert Bedugul seed: %v", err)
	}
	if err := ensureBedugulSeed(ctx, db); err != nil {
		t.Fatalf("repeat Bedugul seed should be safe: %v", err)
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
	suffix := time.Now().UTC().Format("20060102150405.000000000")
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
