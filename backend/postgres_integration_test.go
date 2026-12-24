package main

import (
	"context"
	"os"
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
}
