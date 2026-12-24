package main

import (
 "context"
 "errors"
 "fmt"
 "math"
 "net/http"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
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
 var discountValue string
 err=q.QueryRow(ctx,query,promoCode,out.ProductID,out.RateID,start).Scan(&out.PromotionID,&out.PromotionName,&out.PromotionCode,&out.DiscountType,&discountValue,&out.Currency)
 if errors.Is(err,pgx.ErrNoRows){return out,errPromotionUnavailable};if err!=nil{return out,err}
 out.DiscountValue=discountValue
 var promoCurrency string
 err=q.QueryRow(ctx,"SELECT currency::text FROM promotions WHERE id=$1",out.PromotionID).Scan(&promoCurrency);if err!=nil{return out,err}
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
