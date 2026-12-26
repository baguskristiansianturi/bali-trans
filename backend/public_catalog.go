package main

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"github.com/jackc/pgx/v5"
)

type publicCatalogRate struct {
	ID string `json:"id"`
	Label string `json:"label"`
	Amount string `json:"amount"`
	CompareAtAmount string `json:"compare_at_amount,omitempty"`
	Currency string `json:"currency"`
	RateUnit string `json:"rate_unit"`
}
type publicCatalogItineraryItem struct {
	Title string `json:"title"`
	Description string `json:"description"`
	StartTime string `json:"start_time,omitempty"`
	EndTime string `json:"end_time,omitempty"`
	LocationName string `json:"location_name,omitempty"`
}
type publicCatalogItineraryDay struct {
	DayNumber int `json:"day_number"`
	Title string `json:"title"`
	Description string `json:"description"`
	Items []publicCatalogItineraryItem `json:"items"`
}
type publicCatalogFAQ struct {
	Question string `json:"question"`
	Answer string `json:"answer"`
}
type publicCatalogSEO struct {
	MetaTitle string `json:"meta_title"`
	MetaDescription string `json:"meta_description"`
	CanonicalURL string `json:"canonical_url,omitempty"`
	RobotsDirective string `json:"robots_directive"`
}
type publicCatalogProduct struct {
	ID string `json:"id"`
	ProductType string `json:"product_type"`
	CommercialGroup string `json:"commercial_group"`
	FleetVehicleModelID string `json:"fleet_vehicle_model_id,omitempty"`
	Slug string `json:"slug"`
	Name string `json:"name"`
	Summary string `json:"summary"`
	Content json.RawMessage `json:"content"`
	Rates []publicCatalogRate `json:"rates"`
	Categories []map[string]string `json:"categories"`
	ItineraryDays []publicCatalogItineraryDay `json:"itinerary_days"`
	FAQs []publicCatalogFAQ `json:"faqs"`
	SEO publicCatalogSEO `json:"seo"`
}

// Public responses expose approved selling prices and editorial fields only.
// Internal costs and draft rates remain restricted to the authenticated admin API.
func (a *app) loadPublicCatalogEditorial(r *http.Request, p *publicCatalogProduct) error {
	p.Rates = make([]publicCatalogRate, 0)
	rates, err := a.db.Query(r.Context(), `SELECT id::text,label,amount::text,COALESCE(compare_at_amount::text,''),currency,rate_unit
		FROM pricing_rates WHERE product_id=$1 AND status='active' AND amount>0
		AND (valid_from IS NULL OR valid_from<=CURRENT_DATE)
		AND (valid_until IS NULL OR valid_until>=CURRENT_DATE) ORDER BY amount,id`, p.ID)
	if err != nil { return err }
	for rates.Next() {
		var item publicCatalogRate
		if err := rates.Scan(&item.ID,&item.Label,&item.Amount,&item.CompareAtAmount,&item.Currency,&item.RateUnit); err != nil { rates.Close(); return err }
		p.Rates = append(p.Rates,item)
	}
	if err := rates.Err(); err != nil { rates.Close(); return err }; rates.Close()

	p.Categories = make([]map[string]string,0)
	cats, err := a.db.Query(r.Context(), `SELECT c.name,c.slug FROM catalog_product_categories pc
		JOIN catalog_categories c ON c.id=pc.category_id WHERE pc.product_id=$1 AND c.status='active' ORDER BY c.name`,p.ID)
	if err != nil { return err }
	for cats.Next() {
		var name, slug string
		if err := cats.Scan(&name,&slug); err != nil { cats.Close(); return err }
		p.Categories = append(p.Categories,map[string]string{"name":name,"slug":slug})
	}
	if err := cats.Err(); err != nil { cats.Close(); return err }; cats.Close()

	p.ItineraryDays = make([]publicCatalogItineraryDay,0)
	rows, err := a.db.Query(r.Context(), `SELECT d.id::text,d.day_number,d.title,d.description,
		COALESCE(i.title,''),COALESCE(i.description,''),COALESCE(i.start_time::text,''),
		COALESCE(i.end_time::text,''),COALESCE(i.location_name,'')
		FROM catalog_product_itinerary_days d
		LEFT JOIN catalog_product_itinerary_items i ON i.itinerary_day_id=d.id
		WHERE d.product_id=$1 ORDER BY d.day_number,d.sort_order,i.sort_order`,p.ID)
	if err != nil { return err }
	lastDayID := ""
	for rows.Next() {
		var dayID, dayTitle, dayDescription, itemTitle, itemDescription, startTime, endTime, location string
		var dayNumber int
		if err := rows.Scan(&dayID,&dayNumber,&dayTitle,&dayDescription,&itemTitle,&itemDescription,&startTime,&endTime,&location); err != nil { rows.Close(); return err }
		if dayID != lastDayID {
			p.ItineraryDays = append(p.ItineraryDays,publicCatalogItineraryDay{DayNumber:dayNumber,Title:dayTitle,Description:dayDescription,Items:make([]publicCatalogItineraryItem,0)})
			lastDayID = dayID
		}
		if itemTitle != "" {
			last := &p.ItineraryDays[len(p.ItineraryDays)-1]
			last.Items = append(last.Items,publicCatalogItineraryItem{Title:itemTitle,Description:itemDescription,StartTime:startTime,EndTime:endTime,LocationName:location})
		}
	}
	if err := rows.Err(); err != nil { rows.Close(); return err }; rows.Close()

	p.FAQs = make([]publicCatalogFAQ,0)
	faqs, err := a.db.Query(r.Context(), `SELECT question,answer FROM catalog_product_faqs WHERE product_id=$1 ORDER BY sort_order,id`,p.ID)
	if err != nil { return err }
	for faqs.Next() {
		var item publicCatalogFAQ
		if err := faqs.Scan(&item.Question,&item.Answer); err != nil { faqs.Close(); return err }
		p.FAQs = append(p.FAQs,item)
	}
	if err := faqs.Err(); err != nil { faqs.Close(); return err }; faqs.Close()

	p.SEO = publicCatalogSEO{RobotsDirective:"index,follow"}
	err = a.db.QueryRow(r.Context(), `SELECT COALESCE(meta_title,''),COALESCE(meta_description,''),COALESCE(canonical_url,''),COALESCE(robots_directive,'index,follow')
		FROM catalog_product_seo WHERE product_id=$1`,p.ID).Scan(&p.SEO.MetaTitle,&p.SEO.MetaDescription,&p.SEO.CanonicalURL,&p.SEO.RobotsDirective)
	if err != nil && !errors.Is(err,pgx.ErrNoRows) { return err }
	return nil
}

func (a *app) publicCatalogProducts(w http.ResponseWriter,r *http.Request) {
	limit:=50
	if raw:=r.URL.Query().Get("limit");raw!="" { n,err:=strconv.Atoi(raw);if err!=nil||n<1||n>100 { writeError(w,400,"limit harus 1–100");return };limit=n }
	commercialGroup:=strings.TrimSpace(r.URL.Query().Get("commercial_group"))
	if commercialGroup!=""&&!canonicalCommercialGroups[commercialGroup]{writeError(w,400,"commercial_group tidak valid");return}
	rows,err:=a.db.Query(r.Context(),`SELECT id::text,product_type,COALESCE(commercial_group,''),COALESCE(fleet_vehicle_model_id::text,''),slug,name,summary,content
		FROM catalog_products WHERE status='published' AND ($1='' OR commercial_group=$1)
		ORDER BY updated_at DESC,id LIMIT $2`,commercialGroup,limit)
	if err!=nil { writeError(w,500,"gagal membaca katalog publik");return }
	items:=make([]publicCatalogProduct,0)
	for rows.Next() {
		var p publicCatalogProduct
		if err:=rows.Scan(&p.ID,&p.ProductType,&p.CommercialGroup,&p.FleetVehicleModelID,&p.Slug,&p.Name,&p.Summary,&p.Content);err!=nil { rows.Close();writeError(w,500,"gagal membaca produk");return }
		if err:=a.loadPublicCatalogEditorial(r,&p);err!=nil { rows.Close();writeError(w,500,"gagal membaca detail katalog publik");return }
		items=append(items,p)
	}
	if err:=rows.Err();err!=nil { rows.Close();writeError(w,500,"gagal membaca katalog publik");return }; rows.Close()
	writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}

func (a *app) publicCatalogProduct(w http.ResponseWriter,r *http.Request) {
	slug:=r.PathValue("slug")
	var p publicCatalogProduct
	err:=a.db.QueryRow(r.Context(),`SELECT id::text,product_type,COALESCE(commercial_group,''),COALESCE(fleet_vehicle_model_id::text,''),slug,name,summary,content
		FROM catalog_products WHERE slug=$1 AND status='published'`,slug).Scan(&p.ID,&p.ProductType,&p.CommercialGroup,&p.FleetVehicleModelID,&p.Slug,&p.Name,&p.Summary,&p.Content)
	if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"produk tidak ditemukan");return}
	if err!=nil{writeError(w,500,"gagal membaca produk");return}
	if err:=a.loadPublicCatalogEditorial(r,&p);err!=nil{writeError(w,500,"gagal membaca detail produk");return}
	writeJSON(w,200,p)
}
