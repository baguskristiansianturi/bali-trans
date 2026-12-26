package main

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

var catalogMoneyPattern = regexp.MustCompile("^[0-9]+(?:\\.[0-9]{1,2})?$")
var catalogCurrencyPattern = regexp.MustCompile("^[A-Z]{3}$")

type catalogProductInput struct {
	ProductType string `json:"product_type"`
	CategoryIDs []string `json:"category_ids"`
	Slug string `json:"slug"`
	Name string `json:"name"`
	Summary string `json:"summary"`
	Content json.RawMessage `json:"content"`
	FleetVehicleModelID string `json:"fleet_vehicle_model_id"`
	ItineraryDays []catalogDayInput `json:"itinerary_days"`
	FAQs []catalogFAQInput `json:"faqs"`
	SEO catalogSEOInput `json:"seo"`
}
type catalogDayInput struct { DayNumber int `json:"day_number"`; Title string `json:"title"`; Description string `json:"description"`; Items []catalogStopInput `json:"items"` }
type catalogStopInput struct { Title string `json:"title"`; Description string `json:"description"`; StartTime string `json:"start_time"`; EndTime string `json:"end_time"`; LocationName string `json:"location_name"` }
type catalogFAQInput struct { Question string `json:"question"`; Answer string `json:"answer"` }
type catalogSEOInput struct { MetaTitle string `json:"meta_title"`; MetaDescription string `json:"meta_description"`; CanonicalURL string `json:"canonical_url"`; RobotsDirective string `json:"robots_directive"`; StructuredData json.RawMessage `json:"structured_data"` }
type catalogRateInput struct { Label string `json:"label"`; Amount string `json:"amount"`; CostAmount string `json:"cost_amount"`; OperationalCostAmount string `json:"operational_cost_amount"`; CompareAtAmount string `json:"compare_at_amount"`; Currency string `json:"currency"`; RateUnit string `json:"rate_unit"`; ValidFrom string `json:"valid_from"`; ValidUntil string `json:"valid_until"` }
type catalogProductRecord struct { ID string `json:"id"`; ProductType string `json:"product_type"`; CommercialGroup string `json:"commercial_group"`; Slug string `json:"slug"`; Name string `json:"name"`; Status string `json:"status"`; Summary string `json:"summary"`; Content json.RawMessage `json:"content"`; FleetVehicleModelID string `json:"fleet_vehicle_model_id,omitempty"`; CreatedAt string `json:"created_at"`; UpdatedAt string `json:"updated_at"` }
type catalogRateRecord struct { ID string `json:"id"`; Label string `json:"label"`; Amount string `json:"amount"`; CostAmount string `json:"cost_amount,omitempty"`; OperationalCostAmount string `json:"operational_cost_amount,omitempty"`; CompareAtAmount string `json:"compare_at_amount,omitempty"`; Currency string `json:"currency"`; RateUnit string `json:"rate_unit"`; ValidFrom string `json:"valid_from,omitempty"`; ValidUntil string `json:"valid_until,omitempty"`; Status string `json:"status"` }

func supportedCatalogType(v string) bool { switch v { case "car_rental","airport_transfer","port_transfer","intercity_transfer","private_tour","one_day_tour","multi_day_tour","activity","ticket": return true }; return false }
func normalizeCatalogTime(v string)(string,bool){v=strings.TrimSpace(v);if v==""{return "",true};for _,layout:=range []string{"15:04","15:04:05"}{if t,e:=time.Parse(layout,v);e==nil{return t.Format("15:04:05"),true}};return "",false}

func normalizeCatalogProductInput(w http.ResponseWriter,r *http.Request)(catalogProductInput,bool){
	var in catalogProductInput
	if !decodeJSON(w,r,&in,1024*1024){return in,false}
	in.ProductType=strings.TrimSpace(in.ProductType);in.Slug=strings.ToLower(strings.TrimSpace(in.Slug));in.Name=strings.TrimSpace(in.Name);in.Summary=strings.TrimSpace(in.Summary);in.FleetVehicleModelID=strings.TrimSpace(in.FleetVehicleModelID)
	if !supportedCatalogType(in.ProductType)||!slugPattern.MatchString(in.Slug)||in.Name==""||len(in.Name)>200||len(in.Summary)>500{writeError(w,http.StatusBadRequest,"jenis, slug, nama, atau ringkasan produk tidak valid");return in,false}
	if in.ProductType=="car_rental"&&in.FleetVehicleModelID==""{writeError(w,http.StatusBadRequest,"produk rental wajib terhubung ke model kendaraan");return in,false}
	if in.ProductType!="car_rental"&&in.FleetVehicleModelID!=""{writeError(w,http.StatusBadRequest,"model kendaraan hanya berlaku untuk produk rental");return in,false}
	if len(in.CategoryIDs)>10{writeError(w,http.StatusBadRequest,"maksimal 10 kategori per produk");return in,false};if len(in.Content)==0{in.Content=json.RawMessage("{}")};var content map[string]json.RawMessage
	if e:=json.Unmarshal(in.Content,&content);e!=nil||content==nil{writeError(w,http.StatusBadRequest,"content harus berupa objek JSON");return in,false}
	if len(in.ItineraryDays)>60||len(in.FAQs)>100{writeError(w,http.StatusBadRequest,"jumlah itinerary atau FAQ melebihi batas");return in,false}
	seen:=map[int]bool{}
	for i:=range in.ItineraryDays{d:=&in.ItineraryDays[i];d.Title=strings.TrimSpace(d.Title);d.Description=strings.TrimSpace(d.Description);if d.DayNumber<1||d.DayNumber>60||seen[d.DayNumber]||d.Title==""||len(d.Items)>100{writeError(w,http.StatusBadRequest,"nomor hari harus unik dan judul itinerary wajib diisi");return in,false};seen[d.DayNumber]=true
		for j:=range d.Items{s:=&d.Items[j];s.Title=strings.TrimSpace(s.Title);s.Description=strings.TrimSpace(s.Description);s.LocationName=strings.TrimSpace(s.LocationName);if s.Title==""||len(s.Title)>200||len(s.Description)>5000||len(s.LocationName)>200{writeError(w,http.StatusBadRequest,"judul atau isi titik itinerary tidak valid");return in,false};if _,ok:=normalizeCatalogTime(s.StartTime);!ok&&s.StartTime!=""{writeError(w,http.StatusBadRequest,"start_time harus HH:MM atau HH:MM:SS");return in,false};if _,ok:=normalizeCatalogTime(s.EndTime);!ok&&s.EndTime!=""{writeError(w,http.StatusBadRequest,"end_time harus HH:MM atau HH:MM:SS");return in,false}}
	}
	for i:=range in.FAQs{in.FAQs[i].Question=strings.TrimSpace(in.FAQs[i].Question);in.FAQs[i].Answer=strings.TrimSpace(in.FAQs[i].Answer);if in.FAQs[i].Question==""||in.FAQs[i].Answer==""||len(in.FAQs[i].Question)>500||len(in.FAQs[i].Answer)>5000{writeError(w,http.StatusBadRequest,"pertanyaan dan jawaban FAQ wajib diisi");return in,false}}
	in.SEO.MetaTitle=strings.TrimSpace(in.SEO.MetaTitle);in.SEO.MetaDescription=strings.TrimSpace(in.SEO.MetaDescription);in.SEO.CanonicalURL=strings.TrimSpace(in.SEO.CanonicalURL);in.SEO.RobotsDirective=strings.TrimSpace(in.SEO.RobotsDirective)
	// Draft products are not indexable. Publishing has a separate lifecycle.
	if in.SEO.RobotsDirective!="" && in.SEO.RobotsDirective!="noindex,nofollow"{writeError(w,http.StatusBadRequest,"produk draft wajib menggunakan robots_directive noindex,nofollow");return in,false}
	in.SEO.RobotsDirective="noindex,nofollow"
	if len(in.SEO.MetaTitle)>200||len(in.SEO.MetaDescription)>500||len(in.SEO.CanonicalURL)>1000{writeError(w,http.StatusBadRequest,"metadata SEO melebihi batas");return in,false}
	if len(in.SEO.StructuredData)==0{in.SEO.StructuredData=json.RawMessage("{}")};var structured map[string]json.RawMessage
	if e:=json.Unmarshal(in.SEO.StructuredData,&structured);e!=nil||structured==nil{writeError(w,http.StatusBadRequest,"structured_data harus berupa objek JSON");return in,false}
	return in,true
}
func normalizeCatalogRateInput(w http.ResponseWriter,r *http.Request)(catalogRateInput,bool){
	var in catalogRateInput;if !decodeJSON(w,r,&in,16*1024){return in,false}
	in.Label=strings.TrimSpace(in.Label);in.Amount=strings.TrimSpace(in.Amount);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.RateUnit=strings.TrimSpace(in.RateUnit);in.ValidFrom=strings.TrimSpace(in.ValidFrom);in.ValidUntil=strings.TrimSpace(in.ValidUntil)
	if in.Label==""||len(in.Label)>120||!catalogMoneyPattern.MatchString(in.Amount){writeError(w,http.StatusBadRequest,"label atau nominal harga tidak valid");return in,false}
	if in.Currency==""{in.Currency="IDR"};if !catalogCurrencyPattern.MatchString(in.Currency){writeError(w,http.StatusBadRequest,"currency harus berupa kode tiga huruf");return in,false}
	switch in.RateUnit{case "per_vehicle","per_person","per_day","per_trip","per_package":default:writeError(w,http.StatusBadRequest,"rate_unit tidak valid");return in,false}
	for _,d:=range []string{in.ValidFrom,in.ValidUntil}{if d!=""{if _,e:=time.Parse("2006-01-02",d);e!=nil{writeError(w,http.StatusBadRequest,"tanggal harga harus YYYY-MM-DD");return in,false}}}
	if in.ValidFrom!=""&&in.ValidUntil!=""&&in.ValidUntil<in.ValidFrom{writeError(w,http.StatusBadRequest,"valid_until tidak boleh sebelum valid_from");return in,false}
	return in,true
}

func (a *app) createCatalogCategory(w http.ResponseWriter,r *http.Request){
 var in struct{Name string `json:"name"`;Slug string `json:"slug"`;ParentID string `json:"parent_id"`;Description string `json:"description"`}
 if !decodeJSON(w,r,&in,8<<10){return};in.Name=strings.TrimSpace(in.Name);in.Slug=strings.ToLower(strings.TrimSpace(in.Slug));in.ParentID=strings.TrimSpace(in.ParentID);in.Description=strings.TrimSpace(in.Description)
 if in.Name==""||len(in.Name)>100||!slugPattern.MatchString(in.Slug)||len(in.Description)>500{writeError(w,400,"nama, slug, atau deskripsi kategori tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai pembuatan kategori");return};defer tx.Rollback(r.Context())
 if in.ParentID!=""{var active bool;if err=tx.QueryRow(r.Context(),"SELECT status='active' AND parent_id IS NULL FROM catalog_categories WHERE id=$1",in.ParentID).Scan(&active);err!=nil||!active{writeError(w,400,"kategori induk tidak ditemukan atau tidak aktif");return}}
 var id string;err=tx.QueryRow(r.Context(),"INSERT INTO catalog_categories(parent_id,name,slug,description) VALUES(NULLIF($1,'')::uuid,$2,$3,$4) RETURNING id::text",in.ParentID,in.Name,in.Slug,in.Description).Scan(&id)
 if err!=nil{writeError(w,409,"kategori gagal disimpan; nama slug mungkin sudah digunakan pada induk yang sama");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","catalog_category",id);err!=nil{writeError(w,500,"gagal mencatat audit kategori");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan kategori");return}
 writeJSON(w,201,map[string]any{"id":id,"name":in.Name,"slug":in.Slug,"parent_id":in.ParentID,"description":in.Description,"status":"active"})
}
func replaceCatalogCategories(ctx context.Context,tx pgx.Tx,productID string,categoryIDs []string)error{
 if _,err:=tx.Exec(ctx,"DELETE FROM catalog_product_categories WHERE product_id=$1",productID);err!=nil{return err};seen:=map[string]bool{}
 for _,id:=range categoryIDs{id=strings.TrimSpace(id);if id==""||seen[id]{continue};seen[id]=true;var active bool;if err:=tx.QueryRow(ctx,"SELECT status='active' FROM catalog_categories WHERE id=$1",id).Scan(&active);err!=nil||!active{return errors.New("kategori tidak ditemukan atau tidak aktif")};if _,err:=tx.Exec(ctx,"INSERT INTO catalog_product_categories(product_id,category_id) VALUES($1,$2)",productID,id);err!=nil{return err}}
 return nil
}
func (a *app) unpublishCatalogProduct(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai penarikan publikasi")
		return
	}
	defer tx.Rollback(r.Context())

	var status string
	err = tx.QueryRow(r.Context(), "SELECT status FROM catalog_products WHERE id=$1 FOR UPDATE", id).Scan(&status)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "produk katalog tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusBadRequest, "ID produk katalog tidak valid")
		return
	}
	if status != "published" {
		writeError(w, http.StatusConflict, "hanya produk terpublikasi yang dapat ditarik")
		return
	}
	if _, err = tx.Exec(r.Context(), "UPDATE catalog_products SET status='draft', updated_at=NOW() WHERE id=$1", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menarik produk dari publikasi")
		return
	}
	if _, err = tx.Exec(r.Context(), "UPDATE catalog_product_seo SET robots_directive='noindex,nofollow', updated_at=NOW() WHERE product_id=$1", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memperbarui status SEO")
		return
	}
	if err = insertDomainAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "unpublish", "catalog_product", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit penarikan publikasi")
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan penarikan publikasi")
		return
	}
	out, err := readCatalogProductDetail(r.Context(), a.db, id)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "produk ditarik tetapi gagal dibaca")
		return
	}
	writeJSON(w, http.StatusOK, out)
}

func (a *app) adminCatalogProducts(w http.ResponseWriter,r *http.Request){
	limit,offset:=50,0
	if v:=r.URL.Query().Get("limit");v!=""{n,e:=strconv.Atoi(v);if e!=nil||n<1||n>100{writeError(w,http.StatusBadRequest,"limit harus 1–100");return};limit=n}
	if v:=r.URL.Query().Get("offset");v!=""{n,e:=strconv.Atoi(v);if e!=nil||n<0||n>10000{writeError(w,http.StatusBadRequest,"offset harus 0–10000");return};offset=n}
	q,typ,status:=strings.TrimSpace(r.URL.Query().Get("q")),strings.TrimSpace(r.URL.Query().Get("type")),strings.TrimSpace(r.URL.Query().Get("status"))
	if len(q)>120||(typ!=""&&!supportedCatalogType(typ)){writeError(w,http.StatusBadRequest,"filter katalog tidak valid");return};switch status{case "","draft","review","published","archived":default:writeError(w,http.StatusBadRequest,"filter status tidak valid");return}
	var total int;if e:=a.db.QueryRow(r.Context(),`SELECT COUNT(*) FROM catalog_products WHERE ($1='' OR name ILIKE '%'||$1||'%' OR slug ILIKE '%'||$1||'%') AND ($2='' OR product_type=$2) AND ($3='' OR status=$3)`,q,typ,status).Scan(&total);e!=nil{writeError(w,http.StatusInternalServerError,"gagal menghitung katalog");return}
	rows,e:=a.db.Query(r.Context(),`SELECT id::text,product_type,COALESCE(commercial_group,''),slug,name,status,summary,content,COALESCE(fleet_vehicle_model_id::text,''),created_at::text,updated_at::text FROM catalog_products WHERE ($1='' OR name ILIKE '%'||$1||'%' OR slug ILIKE '%'||$1||'%') AND ($2='' OR product_type=$2) AND ($3='' OR status=$3) ORDER BY updated_at DESC,id LIMIT $4 OFFSET $5`,q,typ,status,limit,offset)
	if e!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca katalog");return};defer rows.Close();items:=make([]catalogProductRecord,0,limit)
	for rows.Next(){var x catalogProductRecord;if e:=rows.Scan(&x.ID,&x.ProductType,&x.CommercialGroup,&x.Slug,&x.Name,&x.Status,&x.Summary,&x.Content,&x.FleetVehicleModelID,&x.CreatedAt,&x.UpdatedAt);e!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca katalog");return};items=append(items,x)}
	if rows.Err()!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca katalog");return};writeJSON(w,http.StatusOK,map[string]any{"items":items,"total":total,"limit":limit,"offset":offset})
}
func (a *app) adminCatalogProduct(w http.ResponseWriter,r *http.Request){out,e:=readCatalogProductDetail(r.Context(),a.db,r.PathValue("id"));if errors.Is(e,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"produk katalog tidak ditemukan");return};if e!=nil{writeError(w,http.StatusBadRequest,"ID produk katalog tidak valid");return};writeJSON(w,http.StatusOK,out)}
func readCatalogProductDetail(ctx context.Context,db interface{QueryRow(context.Context,string,...any)pgx.Row;Query(context.Context,string,...any)(pgx.Rows,error)},id string)(map[string]any,error){
	var p catalogProductRecord;e:=db.QueryRow(ctx,`SELECT id::text,product_type,COALESCE(commercial_group,''),slug,name,status,summary,content,COALESCE(fleet_vehicle_model_id::text,''),created_at::text,updated_at::text FROM catalog_products WHERE id=$1`,id).Scan(&p.ID,&p.ProductType,&p.CommercialGroup,&p.Slug,&p.Name,&p.Status,&p.Summary,&p.Content,&p.FleetVehicleModelID,&p.CreatedAt,&p.UpdatedAt);if e!=nil{return nil,e}
	out:=map[string]any{"product":p}
	var included, maxDuration, cutoff *int
	var operatingStart, operatingEnd, overtimeAmount, overtimeUnit *string
	var serviceAreas, inclusions, exclusions json.RawMessage
	var pickupPolicy string
	var fuel, parking, toll *bool
	termsErr:=db.QueryRow(ctx,`SELECT included_duration_minutes,maximum_duration_minutes,COALESCE(operating_start::text,''),COALESCE(operating_end::text,''),COALESCE(overtime_amount::text,''),COALESCE(overtime_unit,''),booking_cutoff_minutes,service_areas,pickup_policy,inclusions,exclusions,fuel_included,parking_included,toll_included FROM catalog_chauffeur_rental_terms WHERE product_id=$1`,id).Scan(&included,&maxDuration,&operatingStart,&operatingEnd,&overtimeAmount,&overtimeUnit,&cutoff,&serviceAreas,&pickupPolicy,&inclusions,&exclusions,&fuel,&parking,&toll)
	if termsErr==nil { out["chauffeur_rental_terms"]=map[string]any{"included_duration_minutes":included,"maximum_duration_minutes":maxDuration,"operating_start":operatingStart,"operating_end":operatingEnd,"overtime_amount":overtimeAmount,"overtime_unit":overtimeUnit,"booking_cutoff_minutes":cutoff,"service_areas":serviceAreas,"pickup_policy":pickupPolicy,"inclusions":inclusions,"exclusions":exclusions,"fuel_included":fuel,"parking_included":parking,"toll_included":toll,"driver_included":true} } else if !errors.Is(termsErr,pgx.ErrNoRows) { return nil,termsErr }
	rates,e:=db.Query(ctx,`SELECT id::text,label,amount::text,COALESCE(cost_amount::text,''),COALESCE(operational_cost_amount::text,''),COALESCE(compare_at_amount::text,''),currency,rate_unit,COALESCE(valid_from::text,''),COALESCE(valid_until::text,''),status FROM pricing_rates WHERE product_id=$1 ORDER BY created_at,id`,id);if e!=nil{return nil,e};rateItems:=make([]catalogRateRecord,0)
	for rates.Next(){var x catalogRateRecord;if e:=rates.Scan(&x.ID,&x.Label,&x.Amount,&x.CostAmount,&x.OperationalCostAmount,&x.CompareAtAmount,&x.Currency,&x.RateUnit,&x.ValidFrom,&x.ValidUntil,&x.Status);e!=nil{rates.Close();return nil,e};rateItems=append(rateItems,x)};if e:=rates.Err();e!=nil{rates.Close();return nil,e};rates.Close();out["rates"]=rateItems;cats,e:=db.Query(ctx,"SELECT c.id::text,COALESCE(c.parent_id::text,''),c.name,c.slug FROM catalog_product_categories pc JOIN catalog_categories c ON c.id=pc.category_id WHERE pc.product_id=$1 ORDER BY c.name",id);if e!=nil{return nil,e};categoryItems:=make([]map[string]any,0);for cats.Next(){var cid,parent,name,slug string;if e:=cats.Scan(&cid,&parent,&name,&slug);e!=nil{cats.Close();return nil,e};categoryItems=append(categoryItems,map[string]any{"id":cid,"parent_id":parent,"name":name,"slug":slug})};if e:=cats.Err();e!=nil{cats.Close();return nil,e};cats.Close();out["categories"]=categoryItems
	days,e:=db.Query(ctx,`SELECT id::text,day_number,title,description,sort_order FROM catalog_product_itinerary_days WHERE product_id=$1 ORDER BY day_number,sort_order`,id);if e!=nil{return nil,e}
	type day struct{ID string `json:"id"`;DayNumber int `json:"day_number"`;Title string `json:"title"`;Description string `json:"description"`;SortOrder int `json:"sort_order"`;Items []map[string]any `json:"items"`}
	dayItems:=make([]day,0);for days.Next(){var d day;if e:=days.Scan(&d.ID,&d.DayNumber,&d.Title,&d.Description,&d.SortOrder);e!=nil{days.Close();return nil,e};d.Items=make([]map[string]any,0);items,e:=db.Query(ctx,`SELECT id::text,title,description,COALESCE(start_time::text,''),COALESCE(end_time::text,''),COALESCE(location_name,''),sort_order FROM catalog_product_itinerary_items WHERE itinerary_day_id=$1 ORDER BY sort_order,id`,d.ID);if e!=nil{days.Close();return nil,e}
		for items.Next(){var iid,title,desc,start,end,loc string;var order int;if e:=items.Scan(&iid,&title,&desc,&start,&end,&loc,&order);e!=nil{items.Close();days.Close();return nil,e};d.Items=append(d.Items,map[string]any{"id":iid,"title":title,"description":desc,"start_time":start,"end_time":end,"location_name":loc,"sort_order":order})};if e:=items.Err();e!=nil{items.Close();days.Close();return nil,e};items.Close();dayItems=append(dayItems,d)}
	if e:=days.Err();e!=nil{days.Close();return nil,e};days.Close();out["itinerary_days"]=dayItems
	faqs,e:=db.Query(ctx,`SELECT id::text,question,answer,sort_order FROM catalog_product_faqs WHERE product_id=$1 ORDER BY sort_order,id`,id);if e!=nil{return nil,e};faqItems:=make([]map[string]any,0)
	for faqs.Next(){var fid,q,a string;var order int;if e:=faqs.Scan(&fid,&q,&a,&order);e!=nil{faqs.Close();return nil,e};faqItems=append(faqItems,map[string]any{"id":fid,"question":q,"answer":a,"sort_order":order})};if e:=faqs.Err();e!=nil{faqs.Close();return nil,e};faqs.Close();out["faqs"]=faqItems
	var seo catalogSEOInput;e=db.QueryRow(ctx,`SELECT COALESCE(meta_title,''),COALESCE(meta_description,''),COALESCE(canonical_url,''),robots_directive,structured_data FROM catalog_product_seo WHERE product_id=$1`,id).Scan(&seo.MetaTitle,&seo.MetaDescription,&seo.CanonicalURL,&seo.RobotsDirective,&seo.StructuredData);if errors.Is(e,pgx.ErrNoRows){seo=catalogSEOInput{RobotsDirective:"noindex,nofollow",StructuredData:json.RawMessage("{}")}}else if e!=nil{return nil,e};out["seo"]=seo;return out,nil
}
func (a *app) createCatalogProduct(w http.ResponseWriter,r *http.Request){
	in,ok:=normalizeCatalogProductInput(w,r);if !ok{return};if in.ProductType=="car_rental"{var exists bool;if e:=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_vehicle_models WHERE id=$1)",in.FleetVehicleModelID).Scan(&exists);e!=nil||!exists{writeError(w,http.StatusBadRequest,"model kendaraan tidak ditemukan");return}}
	tx,e:=a.db.Begin(r.Context());if e!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai pembuatan produk");return};defer tx.Rollback(r.Context());var id string
	e=tx.QueryRow(r.Context(),`INSERT INTO catalog_products(product_type,slug,name,status,summary,content,fleet_vehicle_model_id) VALUES($1,$2,$3,'draft',$4,$5,NULLIF($6,'')::uuid) RETURNING id::text`,in.ProductType,in.Slug,in.Name,in.Summary,[]byte(in.Content),in.FleetVehicleModelID).Scan(&id)
	if e!=nil{if strings.Contains(strings.ToLower(e.Error()),"unique"){writeError(w,http.StatusConflict,"slug sudah digunakan")}else{writeError(w,http.StatusBadRequest,"produk katalog tidak dapat disimpan")};return}
	if e:=replaceCatalogEditorial(r.Context(),tx,id,in);e!=nil{writeError(w,http.StatusBadRequest,"konten itinerary, FAQ, atau SEO tidak valid");return};if e:=replaceCatalogCategories(r.Context(),tx,id,in.CategoryIDs);e!=nil{writeError(w,http.StatusBadRequest,"kategori produk tidak valid");return};if e:=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","catalog_product",id);e!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit produk");return};if e:=tx.Commit(r.Context());e!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan pembuatan produk");return}
	out,e:=readCatalogProductDetail(r.Context(),a.db,id);if e!=nil{writeError(w,http.StatusInternalServerError,"produk tersimpan tetapi gagal dibaca");return};writeJSON(w,http.StatusCreated,out)
}
func (a *app) updateCatalogProduct(w http.ResponseWriter,r *http.Request){
	in,ok:=normalizeCatalogProductInput(w,r);if !ok{return};id:=r.PathValue("id");tx,e:=a.db.Begin(r.Context());if e!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai perubahan produk");return};defer tx.Rollback(r.Context())
	var typ,status string;e=tx.QueryRow(r.Context(),"SELECT product_type,status FROM catalog_products WHERE id=$1 FOR UPDATE",id).Scan(&typ,&status);if errors.Is(e,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"produk katalog tidak ditemukan");return};if e!=nil{writeError(w,http.StatusBadRequest,"ID produk katalog tidak valid");return};if status!="draft"&&status!="published"{writeError(w,http.StatusConflict,"produk arsip tidak dapat diedit; pulihkan terlebih dahulu");return};if in.ProductType!=typ{writeError(w,http.StatusConflict,"jenis produk tidak dapat diubah setelah dibuat");return}
	if typ=="car_rental"{var exists bool;if e:=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_vehicle_models WHERE id=$1)",in.FleetVehicleModelID).Scan(&exists);e!=nil||!exists{writeError(w,http.StatusBadRequest,"model kendaraan tidak ditemukan");return}}
	if status=="published"{in.SEO.RobotsDirective="index,follow"}
	_,e=tx.Exec(r.Context(),`UPDATE catalog_products SET slug=$2,name=$3,summary=$4,content=$5,fleet_vehicle_model_id=NULLIF($6,'')::uuid,updated_at=NOW() WHERE id=$1`,id,in.Slug,in.Name,in.Summary,[]byte(in.Content),in.FleetVehicleModelID);if e!=nil{if strings.Contains(strings.ToLower(e.Error()),"unique"){writeError(w,http.StatusConflict,"slug sudah digunakan")}else{writeError(w,http.StatusBadRequest,"produk katalog tidak dapat diperbarui")};return}
	if e:=replaceCatalogEditorial(r.Context(),tx,id,in);e!=nil{writeError(w,http.StatusBadRequest,"konten itinerary, FAQ, atau SEO tidak valid");return};if e:=replaceCatalogCategories(r.Context(),tx,id,in.CategoryIDs);e!=nil{writeError(w,http.StatusBadRequest,"kategori produk tidak valid");return};if e:=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"update","catalog_product",id);e!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit produk");return};if e:=tx.Commit(r.Context());e!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan perubahan produk");return}
	out,e:=readCatalogProductDetail(r.Context(),a.db,id);if e!=nil{writeError(w,http.StatusInternalServerError,"produk diperbarui tetapi gagal dibaca");return};writeJSON(w,http.StatusOK,out)
}
func replaceCatalogEditorial(ctx context.Context,tx pgx.Tx,id string,in catalogProductInput)error{
	if _,e:=tx.Exec(ctx,"DELETE FROM catalog_product_itinerary_days WHERE product_id=$1",id);e!=nil{return e};if _,e:=tx.Exec(ctx,"DELETE FROM catalog_product_faqs WHERE product_id=$1",id);e!=nil{return e}
	for di,d:=range in.ItineraryDays{var dayID string;if e:=tx.QueryRow(ctx,`INSERT INTO catalog_product_itinerary_days(product_id,day_number,title,description,sort_order) VALUES($1,$2,$3,$4,$5) RETURNING id::text`,id,d.DayNumber,d.Title,d.Description,di+1).Scan(&dayID);e!=nil{return e};for si,s:=range d.Items{start,_:=normalizeCatalogTime(s.StartTime);end,_:=normalizeCatalogTime(s.EndTime);if _,e:=tx.Exec(ctx,`INSERT INTO catalog_product_itinerary_items(itinerary_day_id,title,description,start_time,end_time,location_name,sort_order) VALUES($1,$2,$3,NULLIF($4,'')::time,NULLIF($5,'')::time,NULLIF($6,''),$7)`,dayID,s.Title,s.Description,start,end,s.LocationName,si+1);e!=nil{return e}}}
	for i,f:=range in.FAQs{if _,e:=tx.Exec(ctx,"INSERT INTO catalog_product_faqs(product_id,question,answer,sort_order) VALUES($1,$2,$3,$4)",id,f.Question,f.Answer,i+1);e!=nil{return e}}
	_,e:=tx.Exec(ctx,`INSERT INTO catalog_product_seo(product_id,meta_title,meta_description,canonical_url,robots_directive,structured_data,updated_at) VALUES($1,NULLIF($2,''),NULLIF($3,''),NULLIF($4,''),$5,$6,NOW()) ON CONFLICT(product_id) DO UPDATE SET meta_title=EXCLUDED.meta_title,meta_description=EXCLUDED.meta_description,canonical_url=EXCLUDED.canonical_url,robots_directive=EXCLUDED.robots_directive,structured_data=EXCLUDED.structured_data,updated_at=NOW()`,id,in.SEO.MetaTitle,in.SEO.MetaDescription,in.SEO.CanonicalURL,in.SEO.RobotsDirective,[]byte(in.SEO.StructuredData));return e
}
func (a *app) createCatalogRate(w http.ResponseWriter,r *http.Request){
	var in catalogRateInput;if !decodeJSON(w,r,&in,16*1024){return};in.Label=strings.TrimSpace(in.Label);in.Amount=strings.TrimSpace(in.Amount);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.RateUnit=strings.TrimSpace(in.RateUnit);in.ValidFrom=strings.TrimSpace(in.ValidFrom);in.ValidUntil=strings.TrimSpace(in.ValidUntil)
	if in.Label==""||len(in.Label)>120||!catalogMoneyPattern.MatchString(in.Amount){writeError(w,http.StatusBadRequest,"label atau nominal harga tidak valid");return};if in.Currency==""{in.Currency="IDR"};if !catalogCurrencyPattern.MatchString(in.Currency){writeError(w,http.StatusBadRequest,"currency harus berupa kode tiga huruf");return};switch in.RateUnit{case "per_vehicle","per_person","per_day","per_trip","per_package":default:writeError(w,http.StatusBadRequest,"rate_unit tidak valid");return}
	for _,d:=range []string{in.ValidFrom,in.ValidUntil}{if d!=""{if _,e:=time.Parse("2006-01-02",d);e!=nil{writeError(w,http.StatusBadRequest,"tanggal harga harus YYYY-MM-DD");return}}};if in.ValidFrom!=""&&in.ValidUntil!=""&&in.ValidUntil<in.ValidFrom{writeError(w,http.StatusBadRequest,"valid_until tidak boleh sebelum valid_from");return}
	tx,e:=a.db.Begin(r.Context());if e!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai penambahan harga");return};defer tx.Rollback(r.Context());var status string;e=tx.QueryRow(r.Context(),"SELECT status FROM catalog_products WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&status);if errors.Is(e,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"produk katalog tidak ditemukan");return};if e!=nil{writeError(w,http.StatusBadRequest,"ID produk tidak valid");return};if status!="draft"&&status!="published"{writeError(w,http.StatusConflict,"harga hanya dapat ditambahkan ke produk aktif atau draft");return}
	var x catalogRateRecord;e=tx.QueryRow(r.Context(),`INSERT INTO pricing_rates(product_id,label,amount,cost_amount,operational_cost_amount,compare_at_amount,currency,rate_unit,valid_from,valid_until,status) VALUES($1,$2,$3::numeric,NULLIF($4,'')::numeric,NULLIF($5,'')::numeric,NULLIF($6,'')::numeric,$7,$8,NULLIF($9,'')::date,NULLIF($10,'')::date,'draft') RETURNING id::text,label,amount::text,COALESCE(cost_amount::text,''),COALESCE(operational_cost_amount::text,''),COALESCE(compare_at_amount::text,''),currency,rate_unit,COALESCE(valid_from::text,''),COALESCE(valid_until::text,''),status`,r.PathValue("id"),in.Label,in.Amount,in.CostAmount,in.OperationalCostAmount,in.CompareAtAmount,in.Currency,in.RateUnit,in.ValidFrom,in.ValidUntil).Scan(&x.ID,&x.Label,&x.Amount,&x.CostAmount,&x.OperationalCostAmount,&x.CompareAtAmount,&x.Currency,&x.RateUnit,&x.ValidFrom,&x.ValidUntil,&x.Status);if e!=nil{writeError(w,http.StatusBadRequest,"harga tidak dapat disimpan");return};if e:=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","pricing_rate",x.ID);e!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit harga");return};if e:=tx.Commit(r.Context());e!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan penambahan harga");return};writeJSON(w,http.StatusCreated,x)
}
func (a *app) updateCatalogRate(w http.ResponseWriter,r *http.Request){
	in,ok:=normalizeCatalogRateInputForUpdate(w,r);if !ok{return};tx,e:=a.db.Begin(r.Context());if e!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai perubahan harga");return};defer tx.Rollback(r.Context());var x catalogRateRecord
	e=tx.QueryRow(r.Context(),`UPDATE pricing_rates SET label=$3,amount=$4::numeric,cost_amount=NULLIF($5,'')::numeric,operational_cost_amount=NULLIF($6,'')::numeric,compare_at_amount=NULLIF($7,'')::numeric,currency=$8,rate_unit=$9,valid_from=NULLIF($10,'')::date,valid_until=NULLIF($11,'')::date,updated_at=NOW() WHERE product_id=$1 AND id=$2 AND status='draft' RETURNING id::text,label,amount::text,COALESCE(cost_amount::text,''),COALESCE(operational_cost_amount::text,''),COALESCE(compare_at_amount::text,''),currency,rate_unit,COALESCE(valid_from::text,''),COALESCE(valid_until::text,''),status`,r.PathValue("id"),r.PathValue("rate_id"),in.Label,in.Amount,in.CostAmount,in.OperationalCostAmount,in.CompareAtAmount,in.Currency,in.RateUnit,in.ValidFrom,in.ValidUntil).Scan(&x.ID,&x.Label,&x.Amount,&x.CostAmount,&x.OperationalCostAmount,&x.CompareAtAmount,&x.Currency,&x.RateUnit,&x.ValidFrom,&x.ValidUntil,&x.Status)
	if errors.Is(e,pgx.ErrNoRows){writeError(w,http.StatusConflict,"harga tidak ditemukan atau bukan draft; harga aktif tidak boleh ditimpa");return};if e!=nil{writeError(w,http.StatusBadRequest,"harga tidak valid atau tidak dapat diperbarui");return};if e:=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"update","pricing_rate",x.ID);e!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit harga");return};if e:=tx.Commit(r.Context());e!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan perubahan harga");return};writeJSON(w,http.StatusOK,x)
}
// approveCatalogRate is the explicit commercial approval gate; product publication never approves draft prices.
func (a *app) approveCatalogRate(w http.ResponseWriter,r *http.Request){
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai persetujuan harga");return};defer tx.Rollback(r.Context())
 var productStatus string
 err=tx.QueryRow(r.Context(),"SELECT status FROM catalog_products WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&productStatus)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"produk katalog tidak ditemukan");return}
 if err!=nil{writeError(w,http.StatusBadRequest,"ID produk tidak valid");return}
 if productStatus!="draft"&&productStatus!="published"{writeError(w,http.StatusConflict,"harga hanya dapat disetujui untuk produk draft atau terbit");return}
 var x catalogRateRecord
 err=tx.QueryRow(r.Context(),"UPDATE pricing_rates SET status='active',updated_at=NOW() WHERE product_id=$1 AND id=$2 AND status='draft' AND amount>0 RETURNING id::text,label,amount::text,COALESCE(cost_amount::text,''),COALESCE(operational_cost_amount::text,''),COALESCE(compare_at_amount::text,''),currency,rate_unit,COALESCE(valid_from::text,''),COALESCE(valid_until::text,''),status",r.PathValue("id"),r.PathValue("rate_id")).Scan(&x.ID,&x.Label,&x.Amount,&x.CostAmount,&x.OperationalCostAmount,&x.CompareAtAmount,&x.Currency,&x.RateUnit,&x.ValidFrom,&x.ValidUntil,&x.Status)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusConflict,"rate tidak ditemukan, bukan draft, atau harga jual tidak positif");return}
 if err!=nil{writeError(w,http.StatusBadRequest,"rate tidak dapat disetujui");return}
 if productStatus=="published"{if _,err=tx.Exec(r.Context(),"UPDATE pricing_rates SET status='archived',updated_at=NOW() WHERE product_id=$1 AND id<>$2 AND status='active'",r.PathValue("id"),x.ID);err!=nil{writeError(w,http.StatusInternalServerError,"harga lama gagal diarsipkan");return}}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"approve","pricing_rate",x.ID);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat persetujuan harga");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan persetujuan harga");return}
 writeJSON(w,http.StatusOK,x)
}
func normalizeCatalogRateInputForUpdate(w http.ResponseWriter,r *http.Request)(catalogRateInput,bool){
	var in catalogRateInput;if !decodeJSON(w,r,&in,16*1024){return in,false};in.Label=strings.TrimSpace(in.Label);in.Amount=strings.TrimSpace(in.Amount);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.RateUnit=strings.TrimSpace(in.RateUnit);in.ValidFrom=strings.TrimSpace(in.ValidFrom);in.ValidUntil=strings.TrimSpace(in.ValidUntil)
	if in.Label==""||len(in.Label)>120||!catalogMoneyPattern.MatchString(in.Amount){writeError(w,http.StatusBadRequest,"label atau nominal harga tidak valid");return in,false};if in.Currency==""{in.Currency="IDR"};if !catalogCurrencyPattern.MatchString(in.Currency){writeError(w,http.StatusBadRequest,"currency tidak valid");return in,false};switch in.RateUnit{case "per_vehicle","per_person","per_day","per_trip","per_package":default:writeError(w,http.StatusBadRequest,"rate_unit tidak valid");return in,false};for _,d:=range []string{in.ValidFrom,in.ValidUntil}{if d!=""{if _,e:=time.Parse("2006-01-02",d);e!=nil{writeError(w,http.StatusBadRequest,"tanggal harga harus YYYY-MM-DD");return in,false}}};if in.ValidFrom!=""&&in.ValidUntil!=""&&in.ValidUntil<in.ValidFrom{writeError(w,http.StatusBadRequest,"valid_until tidak boleh sebelum valid_from");return in,false};return in,true
}
func (a *app) archiveCatalogRate(w http.ResponseWriter,r *http.Request){
	tx,e:=a.db.Begin(r.Context());if e!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai pengarsipan harga");return};defer tx.Rollback(r.Context());var id string;e=tx.QueryRow(r.Context(),`UPDATE pricing_rates SET status='archived',updated_at=NOW() WHERE product_id=$1 AND id=$2 AND status='draft' RETURNING id::text`,r.PathValue("id"),r.PathValue("rate_id")).Scan(&id);if errors.Is(e,pgx.ErrNoRows){writeError(w,http.StatusConflict,"hanya harga draft yang dapat diarsipkan; harga aktif tidak dihapus");return};if e!=nil{writeError(w,http.StatusBadRequest,"harga tidak valid");return};if e:=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"archive","pricing_rate",id);e!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit harga");return};if e:=tx.Commit(r.Context());e!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan pengarsipan harga");return};w.WriteHeader(http.StatusNoContent)
}

func (a *app) adminCatalogCategories(w http.ResponseWriter,r *http.Request){
 status:=strings.TrimSpace(r.URL.Query().Get("status"));parentID:=strings.TrimSpace(r.URL.Query().Get("parent_id"))
 rows,err:=a.db.Query(r.Context(),`SELECT c.id::text,COALESCE(c.parent_id::text,''),c.name,c.slug,c.description,c.sort_order,c.status,(SELECT COUNT(*) FROM catalog_categories child WHERE child.parent_id=c.id AND child.status='active') FROM catalog_categories c WHERE ($1='' OR c.status=$1) AND ($2='' OR c.parent_id::text=$2) ORDER BY COALESCE(c.parent_id::text,''),c.sort_order,c.name,c.id`,status,parentID)
 if err!=nil{writeError(w,500,"gagal membaca kategori katalog");return};defer rows.Close();items:=[]map[string]any{}
 for rows.Next(){var id,parent,name,slug,description,st string;var order int;var children int;if err:=rows.Scan(&id,&parent,&name,&slug,&description,&order,&st,&children);err!=nil{writeError(w,500,"gagal membaca kategori katalog");return};items=append(items,map[string]any{"id":id,"parent_id":parent,"name":name,"slug":slug,"description":description,"sort_order":order,"status":st,"active_child_count":children})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca kategori katalog");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}

func (a *app) publishCatalogProduct(w http.ResponseWriter,r *http.Request){
 var in struct{RateID string `json:"rate_id"`}
 if r.Body!=nil && r.ContentLength!=0 { if !decodeJSON(w,r,&in,4096){return} }
 in.RateID=strings.TrimSpace(in.RateID)
 id:=r.PathValue("id")
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai publikasi produk");return};defer tx.Rollback(r.Context())
 var productType,status,commercialGroup string;var vehicleModelID *string
 err=tx.QueryRow(r.Context(),"SELECT product_type,status,COALESCE(commercial_group,''),fleet_vehicle_model_id::text FROM catalog_products WHERE id=$1 FOR UPDATE",id).Scan(&productType,&status,&commercialGroup,&vehicleModelID)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"produk katalog tidak ditemukan");return};if err!=nil{writeError(w,http.StatusBadRequest,"ID produk katalog tidak valid");return}
 if status!="draft"&&status!="published"{writeError(w,http.StatusConflict,"hanya produk draft atau terbit yang dapat diproses");return}
 if commercialGroup==""{writeError(w,http.StatusConflict,"produk harus memiliki klasifikasi komersial sebelum dipublikasikan");return}
 if commercialGroup=="day_tour"||commercialGroup=="multi_day_tour"{
  var summary string;var itineraryCount int
  if err=tx.QueryRow(r.Context(),"SELECT summary,(SELECT COUNT(*) FROM catalog_product_itinerary_days WHERE product_id=$1) FROM catalog_products WHERE id=$1",id).Scan(&summary,&itineraryCount);err!=nil{writeError(w,http.StatusInternalServerError,"gagal memvalidasi konten paket tur");return}
  if strings.TrimSpace(summary)==""||itineraryCount==0{writeError(w,http.StatusConflict,"paket tur wajib memiliki ringkasan dan itinerary sebelum diterbitkan");return}
  if commercialGroup=="day_tour"&&productType!="one_day_tour"{writeError(w,http.StatusConflict,"Paket Tur Harian harus menggunakan template one_day_tour");return}
  if commercialGroup=="multi_day_tour"{
   var durationDays,durationNights int
   if err=tx.QueryRow(r.Context(),"SELECT COALESCE((content->>'duration_days')::int,0),COALESCE((content->>'duration_nights')::int,-1) FROM catalog_products WHERE id=$1",id).Scan(&durationDays,&durationNights);err!=nil||durationDays<1||durationNights<0||itineraryCount!=durationDays{writeError(w,http.StatusConflict,"paket beberapa hari wajib mengisi jumlah hari, jumlah malam, dan itinerary untuk setiap hari");return}
   if productType!="multi_day_tour"{writeError(w,http.StatusConflict,"Paket Tur Beberapa Hari harus menggunakan template multi_day_tour");return}
  }
 }
 if productType=="ticket"{writeError(w,http.StatusConflict,"tiket belum dapat dipublikasikan: sesi, kuota/allotment supplier, konfirmasi operator, penerbitan voucher, dan masa berlaku belum tersedia");return}
 if in.RateID!=""{
  var activatedID string
  err=tx.QueryRow(r.Context(),"UPDATE pricing_rates SET status='active',updated_at=NOW() WHERE product_id=$1 AND id=$2 AND status='draft' AND amount>0 RETURNING id::text",id,in.RateID).Scan(&activatedID)
  if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusConflict,"harga baru tidak ditemukan atau nominalnya tidak valid");return};if err!=nil{writeError(w,http.StatusBadRequest,"harga baru tidak dapat diterapkan");return}
  if _,err=tx.Exec(r.Context(),"UPDATE pricing_rates SET status='archived',updated_at=NOW() WHERE product_id=$1 AND id<>$2 AND status='active'",id,activatedID);err!=nil{writeError(w,http.StatusInternalServerError,"harga sebelumnya gagal diarsipkan");return}
  if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"activate","pricing_rate",activatedID);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat perubahan harga");return}
 }else if status=="published"{
  writeError(w,http.StatusConflict,"produk sudah terbit; pilih harga baru untuk diterapkan");return
 }
 var rateCount int;var hasPositivePrice bool
 if err=tx.QueryRow(r.Context(),"SELECT COUNT(*),COALESCE(BOOL_AND(amount>0),false) FROM pricing_rates WHERE product_id=$1 AND status='active' AND (valid_from IS NULL OR valid_from<=CURRENT_DATE) AND (valid_until IS NULL OR valid_until>=CURRENT_DATE)",id).Scan(&rateCount,&hasPositivePrice);err!=nil{writeError(w,http.StatusInternalServerError,"gagal memvalidasi harga produk");return}
 if rateCount==0||!hasPositivePrice{writeError(w,http.StatusConflict,"produk harus memiliki harga jual aktif yang positif");return}
 if productType=="activity"{var hasCategory bool;if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM catalog_product_categories pc JOIN catalog_categories c ON c.id=pc.category_id WHERE pc.product_id=$1 AND c.status='active')",id).Scan(&hasCategory);err!=nil||!hasCategory{writeError(w,http.StatusConflict,"aktivitas harus memiliki kategori aktif");return}}
 if commercialGroup=="rental_with_driver"{if productType!="car_rental"{writeError(w,http.StatusConflict,"rental_with_driver harus memakai produk car_rental");return};var hasTerms bool;if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM catalog_chauffeur_rental_terms WHERE product_id=$1)",id).Scan(&hasTerms);err!=nil||!hasTerms{writeError(w,http.StatusConflict,"ketentuan operasional rental dengan sopir wajib dilengkapi sebelum publikasi");return}}
 if productType=="car_rental"{var modelActive bool;if vehicleModelID==nil{writeError(w,http.StatusConflict,"produk rental wajib dipetakan ke model kendaraan aktif");return};if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_vehicle_models WHERE id=$1 AND status='active')",*vehicleModelID).Scan(&modelActive);err!=nil||!modelActive{writeError(w,http.StatusConflict,"model kendaraan produk tidak aktif");return}}
 if status=="draft"{
  if _,err=tx.Exec(r.Context(),"UPDATE catalog_products SET status='published',published_at=COALESCE(published_at,NOW()),updated_at=NOW() WHERE id=$1",id);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mempublikasikan produk");return}
  if _,err=tx.Exec(r.Context(),"UPDATE catalog_product_seo SET robots_directive='index,follow',updated_at=NOW() WHERE product_id=$1",id);err!=nil{writeError(w,http.StatusInternalServerError,"gagal memperbarui SEO publikasi");return}
  if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"publish","catalog_product",id);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit publikasi");return}
 }else if in.RateID==""{writeError(w,http.StatusConflict,"tidak ada perubahan untuk diterapkan");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan publikasi produk");return}
 out,err:=readCatalogProductDetail(r.Context(),a.db,id);if err!=nil{writeError(w,http.StatusInternalServerError,"produk diproses tetapi gagal dibaca");return};writeJSON(w,http.StatusOK,out)
}
