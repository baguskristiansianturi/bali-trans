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

func TestChauffeurRentalTermsRequireCorrectCommercialGroupAndPersist(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" { t.Skip("TEST_DATABASE_URL is not configured") }
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil { t.Fatalf("connect test database: %v", err) }
	defer db.Close()
	if err := migrate(ctx, db); err != nil { t.Fatalf("migrate test database: %v", err) }

	suffix := time.Now().UTC().Format("20060102150405000000000")
	var actorID, modelID, productID, rateID string
	if err := db.QueryRow(ctx, "INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text", "ci-chauffeur-"+suffix).Scan(&actorID); err != nil { t.Fatalf("create actor: %v", err) }
	if err := db.QueryRow(ctx, "INSERT INTO fleet_vehicle_models(make,model,passenger_capacity,status) VALUES('CI','Chauffeur Model',6,'active') RETURNING id::text").Scan(&modelID); err != nil { t.Fatalf("create model: %v", err) }
	if err := db.QueryRow(ctx, "INSERT INTO catalog_products(product_type,slug,name,status,fleet_vehicle_model_id) VALUES('car_rental',$1,'CI Chauffeur Rental','draft',$2) RETURNING id::text", "ci-chauffeur-"+suffix, modelID).Scan(&productID); err != nil { t.Fatalf("create product: %v", err) }
	if err := db.QueryRow(ctx, "INSERT INTO pricing_rates(product_id,label,amount,rate_unit,status) VALUES($1,'CI rate',100000,'per_vehicle','draft') RETURNING id::text", productID).Scan(&rateID); err != nil { t.Fatalf("create rate: %v", err) }
	defer func() {
		_, _ = db.Exec(ctx, "DELETE FROM catalog_chauffeur_rental_terms WHERE product_id=$1", productID)
		_, _ = db.Exec(ctx, "DELETE FROM pricing_rates WHERE id=$1", rateID)
		_, _ = db.Exec(ctx, "DELETE FROM catalog_products WHERE id=$1", productID)
		_, _ = db.Exec(ctx, "DELETE FROM fleet_vehicle_models WHERE id=$1", modelID)
		_, _ = db.Exec(ctx, "DELETE FROM admin_users WHERE id=$1", actorID)
	}()
	a := &app{db: db}
	withActor := func(req *http.Request) *http.Request { return req.WithContext(context.WithValue(req.Context(), sessionUserKey, actorID)) }

	wrongGroup := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/chauffeur-terms", strings.NewReader(`{"included_duration_minutes":720,"booking_cutoff_minutes":60,"service_areas":["Bali"],"pickup_policy":"Pickup address must be confirmed before service.","inclusions":[],"exclusions":[]}`)))
	wrongGroup.SetPathValue("id", productID)
	wrongRec := httptest.NewRecorder()
	a.putChauffeurRentalTerms(wrongRec, wrongGroup)
	if wrongRec.Code != http.StatusConflict { t.Fatalf("terms must require chauffeur classification: status=%d body=%s", wrongRec.Code, wrongRec.Body.String()) }

	classify := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/classification", strings.NewReader(`{"commercial_group":"rental_with_driver","reason":"Owner confirms this rental includes a professional driver"}`)))
	classify.SetPathValue("id", productID)
	classifyRec := httptest.NewRecorder()
	a.classifyCatalogProduct(classifyRec, classify)
	if classifyRec.Code != http.StatusOK { t.Fatalf("classification failed: status=%d body=%s", classifyRec.Code, classifyRec.Body.String()) }

	approveRate := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/rates/"+rateID+"/approve", nil))
	approveRate.SetPathValue("id", productID)
	approveRate.SetPathValue("rate_id", rateID)
	approveRateRec := httptest.NewRecorder()
	a.approveCatalogRate(approveRateRec, approveRate)
	if approveRateRec.Code != http.StatusOK { t.Fatalf("approve draft rate: status=%d body=%s", approveRateRec.Code, approveRateRec.Body.String()) }

	publishWithoutTerms := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/publish", nil))
	publishWithoutTerms.SetPathValue("id", productID)
	publishWithoutTermsRec := httptest.NewRecorder()
	a.publishCatalogProduct(publishWithoutTermsRec, publishWithoutTerms)
	if publishWithoutTermsRec.Code != http.StatusConflict || !strings.Contains(publishWithoutTermsRec.Body.String(), "ketentuan operasional") { t.Fatalf("publish should require chauffeur terms: status=%d body=%s", publishWithoutTermsRec.Code, publishWithoutTermsRec.Body.String()) }

	invalid := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/chauffeur-terms", strings.NewReader(`{"included_duration_minutes":720,"booking_cutoff_minutes":60,"operating_start":"18:00","operating_end":"08:00","service_areas":["Bali"],"pickup_policy":"Pickup address must be confirmed before service.","inclusions":[],"exclusions":[]}`)))
	invalid.SetPathValue("id", productID)
	invalidRec := httptest.NewRecorder()
	a.putChauffeurRentalTerms(invalidRec, invalid)
	if invalidRec.Code != http.StatusBadRequest { t.Fatalf("invalid operating hours should be rejected: status=%d body=%s", invalidRec.Code, invalidRec.Body.String()) }

	valid := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/chauffeur-terms", strings.NewReader(`{"included_duration_minutes":720,"maximum_duration_minutes":900,"operating_start":"06:00","operating_end":"22:00","overtime_amount":"150000","overtime_unit":"per_hour","booking_cutoff_minutes":120,"service_areas":["Bali"],"pickup_policy":"Pickup address and time must be confirmed before service.","inclusions":["Driver"],"exclusions":["Personal expenses"],"fuel_included":null,"parking_included":false,"toll_included":false}`)))
	valid.SetPathValue("id", productID)
	validRec := httptest.NewRecorder()
	a.putChauffeurRentalTerms(validRec, valid)
	if validRec.Code != http.StatusOK { t.Fatalf("save chauffeur terms: status=%d body=%s", validRec.Code, validRec.Body.String()) }

	var duration int
	var overtime string
	if err := db.QueryRow(ctx, "SELECT included_duration_minutes,overtime_amount::text FROM catalog_chauffeur_rental_terms WHERE product_id=$1", productID).Scan(&duration, &overtime); err != nil { t.Fatalf("read saved terms: %v", err) }
	if duration != 720 || overtime != "150000.00" { t.Fatalf("unexpected persisted terms: duration=%d overtime=%s", duration, overtime) }

	loc, err := time.LoadLocation("Asia/Makassar")
	if err != nil { t.Fatalf("load service timezone: %v", err) }
	futureDay := time.Now().In(loc).AddDate(0, 0, 2)
	validStart := time.Date(futureDay.Year(), futureDay.Month(), futureDay.Day(), 8, 0, 0, 0, loc)
	tx, err := db.Begin(ctx)
	if err != nil { t.Fatalf("begin terms validation transaction: %v", err) }
	snapshot, validationErr := validateChauffeurRentalBooking(ctx, tx, productID, validStart, validStart.Add(12*time.Hour), "Asia/Makassar", time.Now().UTC())
	if validationErr != nil || snapshot == nil { _ = tx.Rollback(ctx); t.Fatalf("valid chauffeur schedule should pass and produce snapshot: snapshot=%v err=%v", snapshot, validationErr) }
	_, validationErr = validateChauffeurRentalBooking(ctx, tx, productID, validStart, validStart.Add(13*time.Hour), "Asia/Makassar", time.Now().UTC())
	if validationErr == nil || !strings.Contains(validationErr.Error(), "overtime") { _ = tx.Rollback(ctx); t.Fatalf("overtime duration must not be booked before pricing calculation exists: %v", validationErr) }
	_, validationErr = validateChauffeurRentalBooking(ctx, tx, productID, validStart.Add(15*time.Hour), validStart.Add(15*time.Hour+30*time.Minute), "Asia/Makassar", time.Now().UTC())
	if validationErr == nil || !strings.Contains(validationErr.Error(), "jam operasional") { _ = tx.Rollback(ctx); t.Fatalf("out-of-hours schedule should be rejected: %v", validationErr) }
	if err := tx.Rollback(ctx); err != nil { t.Fatalf("rollback terms validation transaction: %v", err) }

	publishWithTerms := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/publish", nil))
	publishWithTerms.SetPathValue("id", productID)
	publishWithTermsRec := httptest.NewRecorder()
	a.publishCatalogProduct(publishWithTermsRec, publishWithTerms)
	if publishWithTermsRec.Code != http.StatusOK { t.Fatalf("publish after valid chauffeur terms should pass: status=%d body=%s", publishWithTermsRec.Code, publishWithTermsRec.Body.String()) }

	detail, err := readCatalogProductDetail(ctx, db, productID)
	if err != nil { t.Fatalf("read product detail: %v", err) }
	if _, ok := detail["chauffeur_rental_terms"]; !ok { t.Fatal("catalogue detail did not expose chauffeur rental terms") }
}
