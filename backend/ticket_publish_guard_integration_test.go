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

func TestNewTicketProductCannotPublishBeforeFulfillmentExists(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" { t.Skip("TEST_DATABASE_URL is not configured") }
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil { t.Fatalf("connect test database: %v", err) }
	defer db.Close()
	if err := migrate(ctx, db); err != nil { t.Fatalf("migrate test database: %v", err) }

	suffix := time.Now().UTC().Format("20060102150405000000000")
	var actorID string
	if err := db.QueryRow(ctx, "INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-only') RETURNING id::text", "ci-ticket-guard-"+suffix).Scan(&actorID); err != nil { t.Fatalf("create test actor: %v", err) }
	var productID, rateID string
	defer func() {
		if productID != "" { _, _ = db.Exec(ctx, "DELETE FROM pricing_rates WHERE product_id=$1", productID); _, _ = db.Exec(ctx, "DELETE FROM catalog_products WHERE id=$1", productID) }
		_, _ = db.Exec(ctx, "DELETE FROM admin_users WHERE id=$1", actorID)
	}()

	a := &app{db: db}
	withActor := func(req *http.Request) *http.Request { return req.WithContext(context.WithValue(req.Context(), sessionUserKey, actorID)) }
	body := `{"product_type":"ticket","slug":"ci-ticket-` + suffix + `","name":"CI Ticket Draft","summary":"Ticket draft test","content":{"description":"Ticket draft"},"itinerary_days":[],"faqs":[],"seo":{"meta_title":"CI Ticket Draft","meta_description":"Ticket draft test","robots_directive":"noindex,nofollow","structured_data":{}}}`
	createReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products", strings.NewReader(body)))
	createRec := httptest.NewRecorder()
	a.createCatalogProduct(createRec, createReq)
	if createRec.Code != http.StatusCreated { t.Fatalf("create ticket draft status=%d body=%s", createRec.Code, createRec.Body.String()) }
	var created struct { Product struct { ID string `json:"id"` } `json:"product"` }
	if err := json.Unmarshal(createRec.Body.Bytes(), &created); err != nil { t.Fatalf("decode ticket product: %v", err) }
	productID = created.Product.ID

	classifyReq := withActor(httptest.NewRequest(http.MethodPut, "/api/v1/admin/catalog/products/"+productID+"/classification", strings.NewReader(`{"commercial_group":"experience_ticket","reason":"Ticket product verified as an activity entitlement"}`)))
	classifyReq.SetPathValue("id", productID)
	classifyRec := httptest.NewRecorder()
	a.classifyCatalogProduct(classifyRec, classifyReq)
	if classifyRec.Code != http.StatusOK { t.Fatalf("classify ticket status=%d body=%s", classifyRec.Code, classifyRec.Body.String()) }

	rateReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/rates", strings.NewReader(`{"label":"Harga usulan","amount":"100000","currency":"IDR","rate_unit":"per_person"}`)))
	rateReq.SetPathValue("id", productID)
	rateRec := httptest.NewRecorder()
	a.createCatalogRate(rateRec, rateReq)
	if rateRec.Code != http.StatusCreated { t.Fatalf("create ticket draft rate status=%d body=%s", rateRec.Code, rateRec.Body.String()) }
	if err := db.QueryRow(ctx, "SELECT id::text FROM pricing_rates WHERE product_id=$1", productID).Scan(&rateID); err != nil { t.Fatalf("read draft rate id: %v", err) }

	publishReq := withActor(httptest.NewRequest(http.MethodPost, "/api/v1/admin/catalog/products/"+productID+"/publish", nil))
	publishReq.SetPathValue("id", productID)
	publishRec := httptest.NewRecorder()
	a.publishCatalogProduct(publishRec, publishReq)
	if publishRec.Code != http.StatusConflict || !strings.Contains(publishRec.Body.String(), "sesi, kuota/allotment supplier") {
		t.Fatalf("new ticket must remain draft until fulfilment is implemented: status=%d body=%s", publishRec.Code, publishRec.Body.String())
	}

	var productStatus, rateStatus string
	if err := db.QueryRow(ctx, "SELECT status FROM catalog_products WHERE id=$1", productID).Scan(&productStatus); err != nil { t.Fatalf("read ticket product status: %v", err) }
	if err := db.QueryRow(ctx, "SELECT status FROM pricing_rates WHERE id=$1 AND product_id=$2", rateID, productID).Scan(&rateStatus); err != nil { t.Fatalf("read ticket draft rate status: %v", err) }
	if productStatus != "draft" || rateStatus != "draft" { t.Fatalf("blocked ticket publish must preserve draft states: product=%s rate=%s", productStatus, rateStatus) }
}
