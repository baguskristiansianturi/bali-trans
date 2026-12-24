package main

import (
	"errors"
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/jackc/pgx/v5"
)

func (a *app) publishCatalogProduct(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	tx, err := a.db.Begin(r.Context())
	if err != nil { writeError(w, 500, "gagal memulai publikasi produk"); return }
	defer tx.Rollback(r.Context())
	var productType, status string
	err = tx.QueryRow(r.Context(), "SELECT product_type,status FROM catalog_products WHERE id=$1 FOR UPDATE", id).Scan(&productType,&status)
	if errors.Is(err, pgx.ErrNoRows) { writeError(w,404,"produk tidak ditemukan"); return }
	if err != nil { writeError(w,400,"ID produk tidak valid"); return }
	if status != "draft" && status != "review" { writeError(w,409,"hanya produk draft atau review yang dapat dipublikasikan"); return }
	var rateCount int
	if err=tx.QueryRow(r.Context(),"SELECT COUNT(*) FROM pricing_rates WHERE product_id=$1 AND status IN ('draft','active')",id).Scan(&rateCount);err!=nil||rateCount==0 { writeError(w,409,"produk harus memiliki minimal satu pilihan harga"); return }
	if productType=="activity" {
		var categoryCount int
		if err=tx.QueryRow(r.Context(),"SELECT COUNT(*) FROM catalog_product_categories WHERE product_id=$1",id).Scan(&categoryCount);err!=nil||categoryCount==0 { writeError(w,409,"aktivitas harus dimasukkan ke kategori terlebih dahulu"); return }
	}
	if _,err=tx.Exec(r.Context(),"UPDATE pricing_rates SET status='active',updated_at=NOW() WHERE product_id=$1 AND status='draft'",id);err!=nil { writeError(w,500,"gagal mengaktifkan harga"); return }
	if _,err=tx.Exec(r.Context(),"UPDATE catalog_products SET status='published',updated_at=NOW() WHERE id=$1",id);err!=nil { writeError(w,500,"gagal mempublikasikan produk"); return }
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"publish","catalog_product",id);err!=nil { writeError(w,500,"gagal mencatat audit publikasi"); return }
	if err=tx.Commit(r.Context());err!=nil { writeError(w,500,"gagal menyelesaikan publikasi"); return }
	writeJSON(w,200,map[string]any{"id":id,"status":"published","active_rates":rateCount})
}

type publicCatalogRate struct {
	ID string `json:"id"`
	Label string `json:"label"`
	Amount string `json:"amount"`
	CompareAtAmount string `json:"compare_at_amount,omitempty"`
	Currency string `json:"currency"`
	RateUnit string `json:"rate_unit"`
}
type publicCatalogProduct struct {
	ID string `json:"id"`
	ProductType string `json:"product_type"`
	Slug string `json:"slug"`
	Name string `json:"name"`
	Summary string `json:"summary"`
	Content json.RawMessage `json:"content"`
	Rates []publicCatalogRate `json:"rates"`
	Categories []map[string]string `json:"categories"`
}
func (a *app) publicCatalogProducts(w http.ResponseWriter,r *http.Request) {
	limit:=50
	if raw:=r.URL.Query().Get("limit");raw!="" { n,err:=strconv.Atoi(raw);if err!=nil||n<1||n>100 { writeError(w,400,"limit harus 1–100");return };limit=n }
	rows,err:=a.db.Query(r.Context(),"SELECT id::text,product_type,slug,name,summary,content FROM catalog_products WHERE status='published' ORDER BY updated_at DESC,id LIMIT $1",limit)
	if err!=nil { writeError(w,500,"gagal membaca katalog publik");return };defer rows.Close()
	items:=make([]publicCatalogProduct,0)
	for rows.Next() {
		var p publicCatalogProduct
		if err:=rows.Scan(&p.ID,&p.ProductType,&p.Slug,&p.Name,&p.Summary,&p.Content);err!=nil { writeError(w,500,"gagal membaca produk");return }
		p.Rates=make([]publicCatalogRate,0);p.Categories=make([]map[string]string,0)
		rates,err:=a.db.Query(r.Context(),"SELECT id::text,label,amount::text,COALESCE(compare_at_amount::text,''),currency,rate_unit FROM pricing_rates WHERE product_id=$1 AND status='active' ORDER BY amount,id",p.ID)
		if err!=nil { writeError(w,500,"gagal membaca harga produk");return }
		for rates.Next(){var x publicCatalogRate;if err:=rates.Scan(&x.ID,&x.Label,&x.Amount,&x.CompareAtAmount,&x.Currency,&x.RateUnit);err!=nil{rates.Close();writeError(w,500,"gagal membaca harga produk");return};p.Rates=append(p.Rates,x)}
		rates.Close()
		cats,err:=a.db.Query(r.Context(),"SELECT c.name,c.slug FROM catalog_product_categories pc JOIN catalog_categories c ON c.id=pc.category_id WHERE pc.product_id=$1 AND c.status='active' ORDER BY c.name",p.ID)
		if err!=nil { writeError(w,500,"gagal membaca kategori produk");return }
		for cats.Next(){var name,slug string;if err:=cats.Scan(&name,&slug);err!=nil{cats.Close();writeError(w,500,"gagal membaca kategori produk");return};p.Categories=append(p.Categories,map[string]string{"name":name,"slug":slug})};cats.Close()
		items=append(items,p)
	}
	if rows.Err()!=nil { writeError(w,500,"gagal membaca katalog publik");return }
	writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}
func (a *app) publicCatalogProduct(w http.ResponseWriter,r *http.Request) {
	slug:=r.PathValue("slug")
	var p publicCatalogProduct
	err:=a.db.QueryRow(r.Context(),"SELECT id::text,product_type,slug,name,summary,content FROM catalog_products WHERE slug=$1 AND status='published'",slug).Scan(&p.ID,&p.ProductType,&p.Slug,&p.Name,&p.Summary,&p.Content)
	if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"produk tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca produk");return}
	p.Rates=make([]publicCatalogRate,0);p.Categories=make([]map[string]string,0)
	rates,err:=a.db.Query(r.Context(),"SELECT id::text,label,amount::text,COALESCE(compare_at_amount::text,''),currency,rate_unit FROM pricing_rates WHERE product_id=$1 AND status='active' ORDER BY amount,id",p.ID)
	if err!=nil{writeError(w,500,"gagal membaca harga produk");return};for rates.Next(){var x publicCatalogRate;if err:=rates.Scan(&x.ID,&x.Label,&x.Amount,&x.CompareAtAmount,&x.Currency,&x.RateUnit);err!=nil{rates.Close();writeError(w,500,"gagal membaca harga produk");return};p.Rates=append(p.Rates,x)};rates.Close()
	cats,err:=a.db.Query(r.Context(),"SELECT c.name,c.slug FROM catalog_product_categories pc JOIN catalog_categories c ON c.id=pc.category_id WHERE pc.product_id=$1 AND c.status='active' ORDER BY c.name",p.ID)
	if err!=nil{writeError(w,500,"gagal membaca kategori produk");return};for cats.Next(){var name,categorySlug string;if err:=cats.Scan(&name,&categorySlug);err!=nil{cats.Close();writeError(w,500,"gagal membaca kategori produk");return};p.Categories=append(p.Categories,map[string]string{"name":name,"slug":categorySlug})};cats.Close()
	writeJSON(w,200,p)
}
