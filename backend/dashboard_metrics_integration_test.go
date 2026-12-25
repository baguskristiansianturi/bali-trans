package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func TestDashboardFleetSnapshotTracksPhysicalUnitAndLiveBlock(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not configured")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if err := migrate(ctx, db); err != nil {
		t.Fatal(err)
	}

	suffix := time.Now().UTC().Format("20060102150405000000000")
	var modelID, unitID, blockID string
	if err := db.QueryRow(ctx, "INSERT INTO fleet_vehicle_models(make,model,passenger_capacity,status) VALUES('Toyota',$1,6,'active') RETURNING id::text", "CI Dashboard "+suffix).Scan(&modelID); err != nil {
		t.Fatal(err)
	}
	defer func() {
		if blockID != "" {
			_, _ = db.Exec(ctx, "DELETE FROM fleet_unit_blocks WHERE id=$1", blockID)
		}
		if unitID != "" {
			_, _ = db.Exec(ctx, "DELETE FROM fleet_units WHERE id=$1", unitID)
		}
		if modelID != "" {
			_, _ = db.Exec(ctx, "DELETE FROM fleet_vehicle_models WHERE id=$1", modelID)
		}
	}()
	if err := db.QueryRow(ctx, "INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type,operational_status) VALUES($1,$2,'owned','active') RETURNING id::text", modelID, "CI-DASH-"+suffix).Scan(&unitID); err != nil {
		t.Fatal(err)
	}

	a := &app{db: db}
	readSnapshot := func() struct {
		AvailableOwned int64 `json:"available_owned_fleet_units_now"`
		ActiveOwned int64 `json:"active_owned_fleet_units"`
		FleetByModel []struct {
			ModelID string `json:"model_id"`
			TotalUnits int `json:"total_units"`
			ActiveUnits int `json:"active_units"`
			AvailableOwnedNow int `json:"available_owned_now"`
		} `json:"fleet_by_model"`
	} {
		req := httptest.NewRequest(http.MethodGet, "/api/v1/admin/dashboard/summary", nil).WithContext(ctx)
		rec := httptest.NewRecorder()
		a.adminDashboardSummary(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("dashboard summary status=%d body=%s", rec.Code, rec.Body.String())
		}
		var got struct {
			AvailableOwned int64 `json:"available_owned_fleet_units_now"`
			ActiveOwned int64 `json:"active_owned_fleet_units"`
			FleetByModel []struct {
				ModelID string `json:"model_id"`
				TotalUnits int `json:"total_units"`
				ActiveUnits int `json:"active_units"`
				AvailableOwnedNow int `json:"available_owned_now"`
			} `json:"fleet_by_model"`
		}
		if err := json.Unmarshal(rec.Body.Bytes(), &got); err != nil {
			t.Fatal(err)
		}
		return got
	}

	first := readSnapshot()
	var found bool
	for _, row := range first.FleetByModel {
		if row.ModelID == modelID {
			found = true
			if row.TotalUnits != 1 || row.ActiveUnits != 1 || row.AvailableOwnedNow != 1 {
				t.Fatalf("new active physical unit must appear available: %+v", row)
			}
		}
	}
	if !found {
		t.Fatal("new fleet model missing from dashboard snapshot")
	}
	if first.AvailableOwned < 1 || first.ActiveOwned < 1 {
		t.Fatalf("dashboard aggregate did not include the new unit: %+v", first)
	}

	start := time.Now().UTC().Add(-time.Minute)
	end := start.Add(2 * time.Hour)
	if err := db.QueryRow(ctx, "INSERT INTO fleet_unit_blocks(fleet_unit_id,starts_at,ends_at,reason) VALUES($1,$2,$3,'operational_block') RETURNING id::text", unitID, start, end).Scan(&blockID); err != nil {
		t.Fatal(fmt.Errorf("create current operational block: %w", err))
	}
	second := readSnapshot()
	for _, row := range second.FleetByModel {
		if row.ModelID == modelID {
			if row.TotalUnits != 1 || row.ActiveUnits != 1 || row.AvailableOwnedNow != 0 {
				t.Fatalf("dashboard must remove a blocked unit from available count immediately: %+v", row)
			}
			return
		}
	}
	t.Fatal("fleet model disappeared after creating a block")
}
