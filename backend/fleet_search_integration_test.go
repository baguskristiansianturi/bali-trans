package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func TestPassengerFirstFleetAvailabilitySearch(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" { t.Skip("TEST_DATABASE_URL is not configured") }
	ctx,cancel := context.WithTimeout(context.Background(),45*time.Second); defer cancel()
	db,err := pgxpool.New(ctx,dsn); if err != nil { t.Fatal(err) }; defer db.Close()
	if err=migrate(ctx,db); err != nil { t.Fatal(err) }
	suffix:=time.Now().UTC().Format("20060102150405000000000")
	var categoryID,modelID,unitID,blockID string
	if err=db.QueryRow(ctx,"INSERT INTO fleet_vehicle_categories(name,slug) VALUES($1,$2) RETURNING id::text","CI Search "+suffix,"ci-search-"+suffix).Scan(&categoryID);err!=nil{t.Fatal(err)}
	if err=db.QueryRow(ctx,"INSERT INTO fleet_vehicle_models(make,model,passenger_capacity,status,category_id) VALUES('Toyota',$1,6,'active',$2) RETURNING id::text","CI Passenger Search "+suffix,categoryID).Scan(&modelID);err!=nil{t.Fatal(err)}
	if err=db.QueryRow(ctx,"INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type,operational_status) VALUES($1,$2,'owned','active') RETURNING id::text",modelID,"CI-SEARCH-"+suffix).Scan(&unitID);err!=nil{t.Fatal(err)}
	defer func(){if blockID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_unit_blocks WHERE id=$1",blockID)};if unitID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_units WHERE id=$1",unitID)};if modelID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_vehicle_models WHERE id=$1",modelID)};if categoryID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_vehicle_categories WHERE id=$1",categoryID)}}()

	a:=&app{db:db}
	start:=time.Now().UTC().Add(96*time.Hour).Truncate(time.Minute)
	search:=func(want string){
		q:=url.Values{"passenger_count":[]string{"6"},"starts_at":[]string{start.Format(time.RFC3339)},"duration_hours":[]string{"8"}}
		req:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/fleet/availability-search?"+q.Encode(),nil).WithContext(ctx)
		rec:=httptest.NewRecorder();a.adminFleetAvailabilitySearch(rec,req)
		if rec.Code!=http.StatusOK{t.Fatalf("search status=%d body=%s",rec.Code,rec.Body.String())}
		var out struct{Status string `json:"status"`; Categories []fleetSearchCategory `json:"categories"`}
		if err:=json.Unmarshal(rec.Body.Bytes(),&out);err!=nil{t.Fatal(err)}
		if out.Status!=want{t.Fatalf("want status %s got %s body=%s",want,out.Status,rec.Body.String())}
		if len(out.Categories)!=1||len(out.Categories[0].Options)!=1{t.Fatalf("expected one category/model option: %s",rec.Body.String())}
	}
	search("available")
	if err=db.QueryRow(ctx,"INSERT INTO fleet_unit_blocks(fleet_unit_id,starts_at,ends_at,reason) VALUES($1,$2,$3,'operational_block') RETURNING id::text",unitID,start,start.Add(8*time.Hour)).Scan(&blockID);err!=nil{t.Fatal(err)}
	search("unavailable")
	_ = fmt.Sprintf("%s",suffix)
	_ = strings.TrimSpace(suffix)
}
