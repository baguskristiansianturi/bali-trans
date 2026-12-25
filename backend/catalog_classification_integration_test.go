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

func TestCatalogCommercialClassificationIsExplicitAndAudited(t *testing.T) {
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
		t.Fatalf("migrate test database: %v", err)
	}

	suffix := time.Now().UTC().Format("20060102150405000000000")
	var actorID, productID string
	if err := db.QueryRow(ctx, "INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text", "ci-classification-"+suffix).Scan(&actorID); err != nil {
		t.Fatalf("create test actor: %v", err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO catalog_products(product_type,slug,name,status)
		VALUES('one_day_tour',$1,'Unclassified CI product','draft') RETURNING id::text`, "ci-unclassified-"+suffix).Scan(&productID); err != nil {
		t.Fatalf("create test product: %v", err)
	}
	defer func() {
		_, _ = db.Exec(ctx, "DELETE FROM catalog_products WHERE id=$1", productID)
		_, _ = db.Exec(ctx, "DELETE FROM admin_users WHERE id=$1", actorID)
	}()

	a := &app{db: db}
	withActor := func(req *http.Request) *http.Request {
		return req.WithContext(context.WithValue(req.Context(), sessionUserKey, actorID))
	}

	publishReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/publish", nil))
	publishReq.SetPathValue("id", productID)
	publishRec := httptest.NewRecorder()
	a.publishCatalogProduct(publishRec, publishReq)
	if publishRec.Code != http.StatusConflict || !strings.Contains(publishRec.Body.String(), "klasifikasi komersial") {
		t.Fatalf("unclassified product should be blocked from publishing: status=%d body=%s", publishRec.Code, publishRec.Body.String())
	}

	invalidReq := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/classification", strings.NewReader(`{"commercial_group":"activity","reason":"Legacy activity type"}`)))
	invalidReq.SetPathValue("id", productID)
	invalidRec := httptest.NewRecorder()
	a.classifyCatalogProduct(invalidRec, invalidReq)
	if invalidRec.Code != http.StatusBadRequest {
		t.Fatalf("legacy activity must not be accepted as a commercial group: status=%d body=%s", invalidRec.Code, invalidRec.Body.String())
	}

	classifyReq := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/classification", strings.NewReader(`{"commercial_group":"day_tour","reason":"Confirmed as a one-day tour product"}`)))
	classifyReq.SetPathValue("id", productID)
	classifyRec := httptest.NewRecorder()
	a.classifyCatalogProduct(classifyRec, classifyReq)
	if classifyRec.Code != http.StatusOK || !strings.Contains(classifyRec.Body.String(), `"commercial_group":"day_tour"`) {
		t.Fatalf("classify product status=%d body=%s", classifyRec.Code, classifyRec.Body.String())
	}

	var group string
	if err := db.QueryRow(ctx, "SELECT commercial_group FROM catalog_products WHERE id=$1", productID).Scan(&group); err != nil {
		t.Fatalf("read product classification: %v", err)
	}
	if group != "day_tour" {
		t.Fatalf("expected canonical day_tour group, got %q", group)
	}
	var historyCount int
	if err := db.QueryRow(ctx, "SELECT COUNT(*) FROM catalog_product_classification_history WHERE product_id=$1", productID).Scan(&historyCount); err != nil {
		t.Fatalf("count classification history: %v", err)
	}
	if historyCount != 1 {
		t.Fatalf("expected one immutable classification history row, got %d", historyCount)
	}

	// Classification alone is not enough to publish: existing rate and editorial
	// publication checks still apply after the commercial group is assigned.
	publishAfterClassification := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/publish", nil))
	publishAfterClassification.SetPathValue("id", productID)
	publishAfterRec := httptest.NewRecorder()
	a.publishCatalogProduct(publishAfterRec, publishAfterClassification)
	if publishAfterRec.Code != http.StatusConflict || strings.Contains(publishAfterRec.Body.String(), "klasifikasi komersial") {
		t.Fatalf("classified product should proceed to existing publish validation: status=%d body=%s", publishAfterRec.Code, publishAfterRec.Body.String())
	}
}
