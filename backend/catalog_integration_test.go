package main

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func TestCanonicalCatalogAndDraftPricingLifecycle(t *testing.T) {
	dsn:=os.Getenv("TEST_DATABASE_URL")
	if dsn=="" { t.Skip("TEST_DATABASE_URL is not configured") }
	ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
	db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatalf("connect test database: %v",err)};defer db.Close()
	if err:=migrate(ctx,db);err!=nil{t.Fatalf("migrate test database: %v",err)}
	suffix:=time.Now().UTC().Format("20060102150405000000000")
	var actorID string
	if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text","ci-catalog-"+suffix).Scan(&actorID);err!=nil{t.Fatalf("create test actor: %v",err)}
	a:=&app{db:db}
	withActor:=func(req *http.Request)*http.Request{return req.WithContext(context.WithValue(req.Context(),sessionUserKey,actorID))}
	slug:="ci-catalog-"+suffix
	body:=`{"product_type":"one_day_tour","slug":"`+slug+`","name":"CI Catalogue Product","summary":"Initial summary","content":{"description":"First description"},"itinerary_days":[{"day_number":1,"title":"Day one","description":"Route","items":[{"title":"Pickup","description":"Hotel pickup","start_time":"08:00","location_name":"Hotel"}]}],"faqs":[{"question":"Question one?","answer":"Answer one."}],"seo":{"meta_title":"CI Catalogue","meta_description":"CI test product","robots_directive":"noindex,nofollow","structured_data":{}}}`
	createReq:=withActor(httptest.NewRequest(http.MethodPost,"/api/v1/admin/catalog/products",strings.NewReader(body)))
	createRec:=httptest.NewRecorder();a.createCatalogProduct(createRec,createReq)
	if createRec.Code!=http.StatusCreated{t.Fatalf("create product status=%d body=%s",createRec.Code,createRec.Body.String())}
	var created struct{Product struct{ID string `json:"id"`} `json:"product"`}
	if err:=json.Unmarshal(createRec.Body.Bytes(),&created);err!=nil{t.Fatalf("decode created product: %v",err)}
	productID:=created.Product.ID;if productID==""{t.Fatal("create response has no product id")}
	defer func(){_,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE product_id=$1",productID);_,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID);_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}()

	rateBody:=`{"label":"Draft per person","amount":"125000.50","currency":"IDR","rate_unit":"per_person","valid_from":"2027-01-01","valid_until":"2027-12-31"}`
	rateReq:=withActor(httptest.NewRequest(http.MethodPost,"/api/v1/admin/catalog/products/"+productID+"/rates",strings.NewReader(rateBody)));rateReq.SetPathValue("id",productID)
	rateRec:=httptest.NewRecorder();a.createCatalogRate(rateRec,rateReq)
	if rateRec.Code!=http.StatusCreated{t.Fatalf("create rate status=%d body=%s",rateRec.Code,rateRec.Body.String())}
	var rate catalogRateRecord;if err:=json.Unmarshal(rateRec.Body.Bytes(),&rate);err!=nil{t.Fatalf("decode rate: %v",err)}
	if rate.ID==""||rate.Amount!="125000.50"||rate.Status!="draft"{t.Fatalf("unexpected exact draft rate: %#v",rate)}

	updatedBody:=`{"product_type":"one_day_tour","slug":"`+slug+`","name":"CI Catalogue Product Updated","summary":"Updated summary","content":{"description":"Updated description","duration":"1 day"},"itinerary_days":[{"day_number":1,"title":"Revised day","description":"Revised route","items":[{"title":"New pickup","description":"Revised pickup","start_time":"08:30","end_time":"09:00","location_name":"Hotel"}]}],"faqs":[{"question":"Updated question?","answer":"Updated answer."}],"seo":{"meta_title":"Updated CI Catalogue","meta_description":"Updated test product","robots_directive":"noindex,nofollow","structured_data":{}}}`
	updateReq:=withActor(httptest.NewRequest(http.MethodPut,"/api/v1/admin/catalog/products/"+productID,strings.NewReader(updatedBody)));updateReq.SetPathValue("id",productID)
	updateRec:=httptest.NewRecorder();a.updateCatalogProduct(updateRec,updateReq)
	if updateRec.Code!=http.StatusOK||!strings.Contains(updateRec.Body.String(),"Updated summary"){t.Fatalf("update product status=%d body=%s",updateRec.Code,updateRec.Body.String())}

	updatedRateBody:=`{"label":"Revised per person","amount":"130000.25","currency":"IDR","rate_unit":"per_person","valid_from":"2027-01-01","valid_until":"2027-12-31"}`
	updateRateReq:=withActor(httptest.NewRequest(http.MethodPut,"/api/v1/admin/catalog/products/"+productID+"/rates/"+rate.ID,strings.NewReader(updatedRateBody)));updateRateReq.SetPathValue("id",productID);updateRateReq.SetPathValue("rate_id",rate.ID)
	updateRateRec:=httptest.NewRecorder();a.updateCatalogRate(updateRateRec,updateRateReq)
	if updateRateRec.Code!=http.StatusOK||!strings.Contains(updateRateRec.Body.String(),"130000.25"){t.Fatalf("update draft rate status=%d body=%s",updateRateRec.Code,updateRateRec.Body.String())}

	archiveReq:=withActor(httptest.NewRequest(http.MethodDelete,"/api/v1/admin/catalog/products/"+productID+"/rates/"+rate.ID,nil));archiveReq.SetPathValue("id",productID);archiveReq.SetPathValue("rate_id",rate.ID)
	archiveRec:=httptest.NewRecorder();a.archiveCatalogRate(archiveRec,archiveReq)
	if archiveRec.Code!=http.StatusNoContent{t.Fatalf("archive draft rate status=%d body=%s",archiveRec.Code,archiveRec.Body.String())}

	detailReq:=withActor(httptest.NewRequest(http.MethodGet,"/api/v1/admin/catalog/products/"+productID,nil));detailReq.SetPathValue("id",productID)
	detailRec:=httptest.NewRecorder();a.adminCatalogProduct(detailRec,detailReq)
	if detailRec.Code!=http.StatusOK||!strings.Contains(detailRec.Body.String(),"Revised day")||!strings.Contains(detailRec.Body.String(),"Updated question?")||!strings.Contains(detailRec.Body.String(),"archived"){t.Fatalf("detail did not return normalized editorial/rate state: status=%d body=%s",detailRec.Code,detailRec.Body.String())}
	var auditCount int
	if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM audit_events WHERE resource_id IN ($1,$2)",productID,rate.ID).Scan(&auditCount);err!=nil{t.Fatalf("count catalogue audit events: %v",err)}
	if auditCount!=5{t.Fatalf("expected five transactional catalogue/rate audit events, got %d",auditCount)}
}

func TestLegacyPackagePublishSynchronizesCanonicalCatalog(t *testing.T) {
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
	if err := ensureBedugulSeed(ctx, db); err != nil {
		t.Fatalf("ensure Bedugul seed: %v", err)
	}
	if _, err := db.Exec(ctx, `
		UPDATE tour_packages
		SET status='draft', data=jsonb_set(data,'{status}','"draft"'::jsonb),
		    published_at=NULL, updated_at=NOW()
		WHERE slug='bedugul-tour-bali'
	`); err != nil {
		t.Fatalf("reset Bedugul publication state: %v", err)
	}
	if err := syncLegacyTourPackagesToCatalog(ctx, db); err != nil {
		t.Fatalf("bridge Bedugul into canonical catalogue: %v", err)
	}

	var packageID, productID string
	if err := db.QueryRow(ctx, `
		SELECT id::text, catalog_product_id::text
		FROM tour_packages WHERE slug='bedugul-tour-bali'
	`).Scan(&packageID, &productID); err != nil {
		t.Fatalf("read Bedugul package link: %v", err)
	}
	suffix := time.Now().UTC().Format("20060102150405000000000")
	var actorID string
	if err := db.QueryRow(ctx, "INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text", "ci-bedugul-publish-"+suffix).Scan(&actorID); err != nil {
		t.Fatalf("create test actor: %v", err)
	}
	defer func() {
		_, _ = db.Exec(ctx, `UPDATE tour_packages SET status='draft',data=jsonb_set(data,'{status}','"draft"'::jsonb),published_at=NULL WHERE id=$1`, packageID)
		_, _ = db.Exec(ctx, "UPDATE catalog_products SET status='draft' WHERE id=$1", productID)
		_, _ = db.Exec(ctx, "UPDATE pricing_rates SET status='draft' WHERE product_id=$1 AND status <> 'archived'", productID)
		_, _ = db.Exec(ctx, "UPDATE catalog_product_seo SET robots_directive='noindex,nofollow' WHERE product_id=$1", productID)
		_, _ = db.Exec(ctx, "DELETE FROM admin_users WHERE id=$1", actorID)
	}()

	a := &app{db: db}
	withActor := func(req *http.Request) *http.Request {
		return req.WithContext(context.WithValue(req.Context(), sessionUserKey, actorID))
	}
	publishReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/packages/"+packageID+"/publish", nil))
	publishReq.SetPathValue("id", packageID)
	publishRec := httptest.NewRecorder()
	a.publishPackage(publishRec, publishReq)
	if publishRec.Code != http.StatusNoContent {
		t.Fatalf("publish Bedugul status=%d body=%s", publishRec.Code, publishRec.Body.String())
	}

	var legacyStatus, productStatus, rateStatus, robots string
	if err := db.QueryRow(ctx, "SELECT status FROM tour_packages WHERE id=$1", packageID).Scan(&legacyStatus); err != nil {
		t.Fatalf("read legacy publish status: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT status FROM catalog_products WHERE id=$1", productID).Scan(&productStatus); err != nil {
		t.Fatalf("read canonical publish status: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT MIN(status) FROM pricing_rates WHERE product_id=$1", productID).Scan(&rateStatus); err != nil {
		t.Fatalf("read canonical rate status: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT robots_directive FROM catalog_product_seo WHERE product_id=$1", productID).Scan(&robots); err != nil {
		t.Fatalf("read canonical SEO visibility: %v", err)
	}
	if legacyStatus != "published" || productStatus != "published" || rateStatus != "active" || robots != "index,follow" {
		t.Fatalf("publication was not synchronized: legacy=%q product=%q rate=%q robots=%q", legacyStatus, productStatus, rateStatus, robots)
	}
	publicReq := httptest.NewRequest(http.MethodGet, "/api/v1/packages/bedugul-tour-bali", nil)
	publicReq.SetPathValue("slug", "bedugul-tour-bali")
	publicRec := httptest.NewRecorder()
	a.publicPackage(publicRec, publicReq)
	if publicRec.Code != http.StatusOK || !strings.Contains(publicRec.Body.String(), "\"status\":\"published\"") {
		t.Fatalf("published Bedugul public detail status=%d body=%s", publicRec.Code, publicRec.Body.String())
	}

	unpublishReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/packages/"+packageID+"/unpublish", nil))
	unpublishReq.SetPathValue("id", packageID)
	unpublishRec := httptest.NewRecorder()
	a.unpublishPackage(unpublishRec, unpublishReq)
	if unpublishRec.Code != http.StatusNoContent {
		t.Fatalf("unpublish Bedugul status=%d body=%s", unpublishRec.Code, unpublishRec.Body.String())
	}
	if err := db.QueryRow(ctx, "SELECT status FROM catalog_products WHERE id=$1", productID).Scan(&productStatus); err != nil {
		t.Fatalf("read canonical unpublish status: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT MIN(status) FROM pricing_rates WHERE product_id=$1", productID).Scan(&rateStatus); err != nil {
		t.Fatalf("read canonical rate unpublish status: %v", err)
	}
	if err := db.QueryRow(ctx, "SELECT robots_directive FROM catalog_product_seo WHERE product_id=$1", productID).Scan(&robots); err != nil {
		t.Fatalf("read canonical SEO unpublish visibility: %v", err)
	}
	if productStatus != "draft" || rateStatus != "draft" || robots != "noindex,nofollow" {
		t.Fatalf("unpublish was not synchronized: product=%q rate=%q robots=%q", productStatus, rateStatus, robots)
	}
	hiddenReq := httptest.NewRequest(http.MethodGet, "/api/v1/packages/bedugul-tour-bali", nil)
	hiddenReq.SetPathValue("slug", "bedugul-tour-bali")
	hiddenRec := httptest.NewRecorder()
	a.publicPackage(hiddenRec, hiddenReq)
	if hiddenRec.Code != http.StatusNotFound {
		t.Fatalf("unpublished Bedugul public detail status=%d body=%s", hiddenRec.Code, hiddenRec.Body.String())
	}
}
