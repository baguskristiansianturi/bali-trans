package main

import (
 "context"
 "encoding/json"
 "regexp"
 "errors"
 "fmt"
 "math"
 "net/http"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
 "github.com/jackc/pgx/v5/pgconn"
)

var errPromotionUnavailable=errors.New("kode promo tidak aktif, tidak berlaku untuk produk/rate ini, atau kuotanya habis")

type pricingQueryer interface { QueryRow(context.Context,string,...any) pgx.Row }
type pricingResult struct {
 ProductID string `json:"product_id"`
 ProductName string `json:"product_name"`
 ProductType string `json:"product_type"`
 RateID string `json:"rate_id"`
 RateLabel string `json:"rate_label"`
 RateUnit string `json:"rate_unit"`
 Currency string `json:"currency"`
 UnitPrice string `json:"unit_price"`
 Quantity string `json:"quantity"`
 Subtotal string `json:"subtotal"`
 Discount string `json:"discount"`
 Total string `json:"total"`
 PromotionID string `json:"promotion_id,omitempty"`
 PromotionCode string `json:"promotion_code,omitempty"`
 PromotionName string `json:"promotion_name,omitempty"`
 DiscountType string `json:"discount_type,omitempty"`
 DiscountValue string `json:"discount_value,omitempty"`
}
func calculatePricing(ctx context.Context,q pricingQueryer,productID,rateID string,start,end time.Time,timezone string,passengers int,promoCode string,lockPromotion bool)(pricingResult,error){
 var out pricingResult
 if passengers<1||passengers>1000||!end.After(start){return out,errors.New("periode atau jumlah penumpang tidak valid")}
 err:=q.QueryRow(ctx,`SELECT p.id::text,p.name,p.product_type,r.id::text,r.label,r.rate_unit,r.currency::text,r.amount::text FROM catalog_products p JOIN pricing_rates r ON r.product_id=p.id WHERE p.id=$1 AND p.status='published' AND r.id=$2 AND r.status='active' AND (r.valid_from IS NULL OR r.valid_from <= ($3::timestamptz AT TIME ZONE $4)::date) AND (r.valid_until IS NULL OR r.valid_until >= ($3::timestamptz AT TIME ZONE $4)::date)`,productID,rateID,start,timezone).Scan(&out.ProductID,&out.ProductName,&out.ProductType,&out.RateID,&out.RateLabel,&out.RateUnit,&out.Currency,&out.UnitPrice)
 if errors.Is(err,pgx.ErrNoRows){return out,errors.New("produk atau rate tidak aktif pada tanggal layanan")};if err!=nil{return out,err}
 qty:=1.0
 switch out.RateUnit {
 case "per_person":qty=float64(passengers)
 case "per_day":loc,e:=time.LoadLocation(timezone);if e!=nil{return out,e};hours:=end.In(loc).Sub(start.In(loc)).Hours();days:=int(math.Ceil(hours/24));if days<1{days=1};qty=float64(days)
 case "per_vehicle","per_trip","per_package":
 default:return out,errors.New("satuan rate belum didukung")
 }
 out.Quantity=fmt.Sprintf("%.3f",qty)
 if err=q.QueryRow(ctx,"SELECT ROUND($1::numeric*$2::numeric,2)::text",out.UnitPrice,out.Quantity).Scan(&out.Subtotal);err!=nil{return out,err}
 out.Discount="0.00";out.Total=out.Subtotal
 promoCode=strings.ToUpper(strings.TrimSpace(promoCode))
 if promoCode==""{return out,nil}
 if len(promoCode)>40{return out,errPromotionUnavailable}
 query:=`SELECT p.id::text,p.name,p.code,p.discount_type,p.discount_value::text,p.currency::text FROM promotions p JOIN promotion_targets pt ON pt.promotion_id=p.id AND pt.product_id=$2 AND (pt.pricing_rate_id IS NULL OR pt.pricing_rate_id=$3) WHERE upper(p.code)=upper($1) AND p.status='active' AND p.starts_at <= $4 AND p.ends_at >= $4 AND (p.usage_limit IS NULL OR p.usage_count < p.usage_limit) ORDER BY (pt.pricing_rate_id IS NOT NULL) DESC LIMIT 1`
 if lockPromotion{query+=" FOR UPDATE OF p"}
 var discountValue,promoCurrency string
 err=q.QueryRow(ctx,query,promoCode,out.ProductID,out.RateID,start).Scan(&out.PromotionID,&out.PromotionName,&out.PromotionCode,&out.DiscountType,&discountValue,&promoCurrency)
 if errors.Is(err,pgx.ErrNoRows){return out,errPromotionUnavailable};if err!=nil{return out,err}
 out.DiscountValue=discountValue
 if strings.TrimSpace(promoCurrency)!=strings.TrimSpace(out.Currency){return out,errPromotionUnavailable}
 switch out.DiscountType {
 case "percentage":err=q.QueryRow(ctx,"SELECT LEAST($1::numeric,ROUND($1::numeric*$2::numeric/100,2))::text",out.Subtotal,discountValue).Scan(&out.Discount)
 case "fixed_amount":err=q.QueryRow(ctx,"SELECT LEAST($1::numeric,$2::numeric)::text",out.Subtotal,discountValue).Scan(&out.Discount)
 case "override_price":err=q.QueryRow(ctx,"SELECT GREATEST(0,$1::numeric-ROUND($2::numeric*$3::numeric,2))::text",out.Subtotal,discountValue,out.Quantity).Scan(&out.Discount)
 default:return out,errPromotionUnavailable
 }
 if err!=nil{return out,err}
 if err=q.QueryRow(ctx,"SELECT ($1::numeric-$2::numeric)::numeric(14,2)::text",out.Subtotal,out.Discount).Scan(&out.Total);err!=nil{return out,err}
 return out,nil
}
func (a *app) quotePrice(w http.ResponseWriter,r *http.Request){
 var in struct{ProductID string `json:"product_id"`;RateID string `json:"rate_id"`;StartsAt string `json:"starts_at"`;EndsAt string `json:"ends_at"`;PassengerCount int `json:"passenger_count"`;ServiceTimezone string `json:"service_timezone"`;PromotionCode string `json:"promotion_code"`}
 if !decodeJSON(w,r,&in,12<<10){return};in.ServiceTimezone=strings.TrimSpace(in.ServiceTimezone);if in.ServiceTimezone==""{in.ServiceTimezone="Asia/Makassar"};if _,err:=time.LoadLocation(in.ServiceTimezone);err!=nil{writeError(w,400,"zona waktu tidak valid");return}
 start,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.StartsAt));if err!=nil{writeError(w,400,"starts_at harus RFC3339");return};end,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.EndsAt));if err!=nil||!end.After(start){writeError(w,400,"ends_at harus setelah starts_at");return}
 price,err:=calculatePricing(r.Context(),a.db,in.ProductID,in.RateID,start,end,in.ServiceTimezone,in.PassengerCount,in.PromotionCode,false)
 if errors.Is(err,errPromotionUnavailable){writeError(w,409,err.Error());return};if err!=nil{writeError(w,400,err.Error());return}
 writeJSON(w,200,map[string]any{"pricing":price,"calculated_at":time.Now().UTC().Format(time.RFC3339Nano),"tax_amount":"0.00","tax_note":"Tax rules are not configured; no tax is added."})
}

var promotionCodePattern=regexp.MustCompile(`^[A-Z0-9_-]{3,40}$`)
type promotionTargetInput struct { ProductID string `json:"product_id"`; RateID string `json:"rate_id"` }
type promotionCreateInput struct {
 Name string `json:"name"`
 Code string `json:"code"`
 DiscountType string `json:"discount_type"`
 DiscountValue string `json:"discount_value"`
 Currency string `json:"currency"`
 StartsAt string `json:"starts_at"`
 EndsAt string `json:"ends_at"`
 Status string `json:"status"`
 Stackable bool `json:"stackable"`
 UsageLimit *int `json:"usage_limit"`
 Terms json.RawMessage `json:"terms"`
 Targets []promotionTargetInput `json:"targets"`
}
func validPromotionStatus(s string)bool{switch s{case "draft","scheduled","active","paused","ended","archived":return true};return false}
func (a *app) adminPromotions(w http.ResponseWriter,r *http.Request){
 status:=strings.TrimSpace(r.URL.Query().Get("status"));if status!=""&&!validPromotionStatus(status){writeError(w,400,"status promosi tidak valid");return}
 rows,err:=a.db.Query(r.Context(),`SELECT id::text,name,COALESCE(code,''),discount_type,discount_value::text,currency::text,starts_at::text,ends_at::text,status,stackable,usage_limit,usage_count,created_at::text FROM promotions WHERE ($1='' OR status=$1) ORDER BY created_at DESC,id LIMIT 100`,status)
 if err!=nil{writeError(w,500,"gagal membaca promosi");return};defer rows.Close();items:=[]map[string]any{}
 for rows.Next(){var id,name,code,kind,value,currency,starts,ends,st,created string;var stackable bool;var limit *int;var count int
  if err:=rows.Scan(&id,&name,&code,&kind,&value,&currency,&starts,&ends,&st,&stackable,&limit,&count,&created);err!=nil{writeError(w,500,"gagal membaca promosi");return}
  items=append(items,map[string]any{"id":id,"name":name,"code":code,"discount_type":kind,"discount_value":value,"currency":strings.TrimSpace(currency),"starts_at":starts,"ends_at":ends,"status":st,"stackable":stackable,"usage_limit":limit,"usage_count":count,"created_at":created})
 }
 if rows.Err()!=nil{writeError(w,500,"gagal membaca promosi");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items),"limit":100})
}
func (a *app) createPromotion(w http.ResponseWriter,r *http.Request){
 var in promotionCreateInput;if !decodeJSON(w,r,&in,32<<10){return}
 in.Name=strings.TrimSpace(in.Name);in.Code=strings.ToUpper(strings.TrimSpace(in.Code));in.DiscountType=strings.TrimSpace(in.DiscountType);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.Status=strings.TrimSpace(in.Status)
 if in.Status==""{in.Status="draft"};if len(in.Name)<3||len(in.Name)>160||!promotionCodePattern.MatchString(in.Code)||!validPromotionStatus(in.Status)||len(in.Currency)!=3||len(in.Targets)<1||len(in.Targets)>50{writeError(w,400,"data promosi atau target tidak valid");return}
 if in.DiscountType!="percentage"&&in.DiscountType!="fixed_amount"&&in.DiscountType!="override_price"{writeError(w,400,"jenis diskon tidak valid");return}
 var starts,ends time.Time;var err error
 starts,err=time.Parse(time.RFC3339,strings.TrimSpace(in.StartsAt));if err!=nil{writeError(w,400,"starts_at harus RFC3339");return};ends,err=time.Parse(time.RFC3339,strings.TrimSpace(in.EndsAt));if err!=nil||!ends.After(starts){writeError(w,400,"ends_at harus setelah starts_at");return}
 var amount string
 if _,err=a.db.QueryRow(r.Context(),"SELECT $1::numeric(14,2)::text",strings.TrimSpace(in.DiscountValue)).Scan(&amount);err!=nil{writeError(w,400,"nilai diskon harus nominal desimal yang valid");return}
 var positive bool;if err=a.db.QueryRow(r.Context(),"SELECT $1::numeric > 0 AND ($2 <> 'percentage' OR $1::numeric <= 100)",amount,in.DiscountType).Scan(&positive);err!=nil||!positive{writeError(w,400,"nilai diskon harus positif dan persentase maksimal 100");return}
 if in.UsageLimit!=nil&&(*in.UsageLimit<1||*in.UsageLimit>10000000){writeError(w,400,"usage_limit tidak valid");return}
 terms:=in.Terms;if len(terms)==0{terms=json.RawMessage("{}")};if !json.Valid(terms)||len(terms)>8000{writeError(w,400,"terms harus JSON valid maksimal 8 KB");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi promosi");return};defer tx.Rollback(r.Context())
 var id string
 err=tx.QueryRow(r.Context(),`INSERT INTO promotions(name,code,discount_type,discount_value,currency,starts_at,ends_at,status,stackable,usage_limit,terms) VALUES($1,$2,$3,$4::numeric,$5,$6,$7,$8,$9,$10,$11::jsonb) RETURNING id::text`,in.Name,in.Code,in.DiscountType,amount,in.Currency,starts,ends,in.Status,in.Stackable,in.UsageLimit,string(terms)).Scan(&id)
 if err!=nil{writeError(w,409,"kode promosi sudah digunakan atau data promosi tidak valid");return}
 for _,target:=range in.Targets{
  target.ProductID=strings.TrimSpace(target.ProductID);target.RateID=strings.TrimSpace(target.RateID)
  var tag pgconn.CommandTag
  if target.RateID==""{tag,err=tx.Exec(r.Context(),"INSERT INTO promotion_targets(promotion_id,product_id,pricing_rate_id) SELECT $1,id,NULL FROM catalog_products WHERE id=$2",id,target.ProductID)}else{tag,err=tx.Exec(r.Context(),"INSERT INTO promotion_targets(promotion_id,product_id,pricing_rate_id) SELECT $1,p.id,r.id FROM catalog_products p JOIN pricing_rates r ON r.product_id=p.id WHERE p.id=$2 AND r.id=$3",id,target.ProductID,target.RateID)}
  if err!=nil||tag.RowsAffected()!=1{writeError(w,400,"target produk atau rate tidak ditemukan / tidak cocok");return}
 }
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","promotion",id);err!=nil{writeError(w,500,"gagal mencatat audit promosi");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan promosi");return}
 writeJSON(w,201,map[string]any{"id":id,"name":in.Name,"code":in.Code,"discount_type":in.DiscountType,"discount_value":amount,"currency":in.Currency,"status":in.Status,"starts_at":starts,"ends_at":ends,"targets":len(in.Targets)})
}
func (a *app) changePromotionStatus(w http.ResponseWriter,r *http.Request){
 var in struct{Status string `json:"status"`};if !decodeJSON(w,r,&in,4<<10){return};in.Status=strings.TrimSpace(in.Status);if !validPromotionStatus(in.Status){writeError(w,400,"status promosi tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 var previous string;err=tx.QueryRow(r.Context(),"SELECT status FROM promotions WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&previous)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"promosi tidak ditemukan");return};if err!=nil{writeError(w,400,"ID promosi tidak valid");return}
 allowed:=map[string]map[string]bool{"draft":{"scheduled":true,"active":true,"paused":true,"archived":true},"scheduled":{"active":true,"paused":true,"archived":true},"active":{"paused":true,"ended":true,"archived":true},"paused":{"active":true,"ended":true,"archived":true},"ended":{"archived":true}}
 if !allowed[previous][in.Status]{writeError(w,409,"perubahan status promosi tidak diizinkan");return}
 if _,err=tx.Exec(r.Context(),"UPDATE promotions SET status=$1,updated_at=NOW() WHERE id=$2",in.Status,r.PathValue("id"));err!=nil{writeError(w,500,"gagal mengubah status promosi");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"status_change","promotion",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mencatat audit promosi");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan status promosi");return}
 writeJSON(w,200,map[string]string{"id":r.PathValue("id"),"status":in.Status})
}
