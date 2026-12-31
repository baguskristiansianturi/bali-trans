package main

import (
 "context"
 "crypto/sha256"
 "crypto/rand"
 "encoding/hex"
 "encoding/json"
 "errors"
 "fmt"
 "net/http"
 "strconv"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
)

var bookingChannels = map[string]bool{"website":true,"whatsapp":true,"instagram":true,"phone":true,"walk_in":true,"agent":true,"referral":true,"admin":true,"other":true}
var bookingTransitions = map[string]map[string]bool{
 "inquiry":{"pending_confirmation":true,"cancelled":true},
 "pending_confirmation":{"pending_payment":true,"confirmed":true,"cancelled":true},
 "pending_payment":{"confirmed":true,"cancelled":true},
 "confirmed":{"completed":true,"cancelled":true},
}

type bookingItemInput struct {
 ProductID string `json:"product_id"`
 RateID string `json:"rate_id"`
 StartsAt string `json:"starts_at"`
 EndsAt string `json:"ends_at"`
 PassengerCount int `json:"passenger_count"`
}
type bookingCreateInput struct {
 CustomerID string `json:"customer_id"`
 CustomerName string `json:"customer_name"`
 CustomerEmail string `json:"customer_email"`
 CustomerPhone string `json:"customer_phone"`
 SourceChannel string `json:"source_channel"`
 ExternalReference string `json:"external_reference"`
 CustomerNotes string `json:"customer_notes"`
 PromotionCode string `json:"promotion_code"`
 ServiceTimezone string `json:"service_timezone"`
 PaymentMethod string `json:"payment_method"`
 Item bookingItemInput `json:"item"`
}
type bookingRecord struct {
 ID string `json:"id"`
 Code string `json:"booking_code"`
 Status string `json:"status"`
 CustomerID string `json:"customer_id,omitempty"`
 CustomerName string `json:"customer_name,omitempty"`
 CustomerEmail string `json:"customer_email,omitempty"`
 CustomerPhone string `json:"customer_phone,omitempty"`
 SourceChannel string `json:"source_channel"`
 PaymentMethod string `json:"payment_method,omitempty"`
 PaymentStatus string `json:"payment_status"`
 Currency string `json:"currency"`
 Subtotal string `json:"subtotal_amount"`
 Discount string `json:"discount_amount"`
 Tax string `json:"tax_amount"`
 Total string `json:"total_amount"`
 CreatedAt string `json:"created_at"`
 UpdatedAt string `json:"updated_at"`
}
type bookingHistoryRecord struct { ID int64 `json:"id"`; PreviousStatus string `json:"previous_status,omitempty"`; NewStatus string `json:"new_status"`; Reason string `json:"reason,omitempty"`; CreatedAt string `json:"created_at"` }
type bookingItemRecord struct {
 ID string `json:"id"`
 ProductID string `json:"product_id"`
 ProductName string `json:"product_name"`
 ProductType string `json:"product_type"`
 RateID string `json:"rate_id"`
 RateLabel string `json:"rate_label"`
 RateUnit string `json:"rate_unit"`
 StartsAt string `json:"starts_at"`
 EndsAt string `json:"ends_at"`
 PassengerCount int `json:"passenger_count"`
 Quantity string `json:"quantity"`
 UnitPrice string `json:"unit_price"`
 LineTotal string `json:"line_total"`
 Currency string `json:"currency"`
 PriceSnapshot json.RawMessage `json:"price_snapshot"`
}

func (a *app) adminBookings(w http.ResponseWriter,r *http.Request) {
 limit,offset:=50,0
 if raw:=r.URL.Query().Get("limit");raw!="" {v,e:=strconv.Atoi(raw);if e!=nil||v<1||v>100 {writeError(w,400,"limit harus antara 1 dan 100");return};limit=v}
 if raw:=r.URL.Query().Get("offset");raw!="" {v,e:=strconv.Atoi(raw);if e!=nil||v<0||v>10000 {writeError(w,400,"offset harus antara 0 dan 10000");return};offset=v}
 status:=strings.TrimSpace(r.URL.Query().Get("status"))
 if status!=""&&!validBookingStatus(status){writeError(w,400,"status booking tidak valid");return}
 q:=strings.TrimSpace(r.URL.Query().Get("q"));if len(q)>120{writeError(w,400,"kata pencarian maksimal 120 karakter");return}
 var total int
 err:=a.db.QueryRow(r.Context(),`SELECT COUNT(*) FROM bookings WHERE ($1='' OR status=$1) AND ($2='' OR booking_code ILIKE '%'||$2||'%' OR COALESCE(customer_name,'') ILIKE '%'||$2||'%' OR COALESCE(customer_phone,'') ILIKE '%'||$2||'%')`,status,q).Scan(&total)
 if err!=nil{writeError(w,500,"gagal menghitung booking");return}
 rows,err:=a.db.Query(r.Context(),`SELECT id::text,booking_code,status,COALESCE(customer_id::text,''),COALESCE(customer_name,''),COALESCE(customer_email,''),COALESCE(customer_phone,''),source_channel,COALESCE(payment_method,''),payment_status,currency::text,subtotal_amount::text,discount_amount::text,tax_amount::text,total_amount::text,created_at::text,updated_at::text FROM bookings WHERE ($1='' OR status=$1) AND ($2='' OR booking_code ILIKE '%'||$2||'%' OR COALESCE(customer_name,'') ILIKE '%'||$2||'%' OR COALESCE(customer_phone,'') ILIKE '%'||$2||'%') ORDER BY created_at DESC,id LIMIT $3 OFFSET $4`,status,q,limit,offset)
 if err!=nil{writeError(w,500,"gagal membaca booking");return};defer rows.Close()
 items:=make([]bookingRecord,0,limit)
 for rows.Next(){var x bookingRecord;if err:=rows.Scan(&x.ID,&x.Code,&x.Status,&x.CustomerID,&x.CustomerName,&x.CustomerEmail,&x.CustomerPhone,&x.SourceChannel,&x.PaymentMethod,&x.PaymentStatus,&x.Currency,&x.Subtotal,&x.Discount,&x.Tax,&x.Total,&x.CreatedAt,&x.UpdatedAt);err!=nil{writeError(w,500,"gagal membaca booking");return};items=append(items,x)}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca booking");return}
 writeJSON(w,200,map[string]any{"items":items,"total":total,"limit":limit,"offset":offset})
}

func (a *app) createBooking(w http.ResponseWriter,r *http.Request) {
 key:=strings.TrimSpace(r.Header.Get("Idempotency-Key"))
 if len(key)<8||len(key)>128{writeError(w,400,"Idempotency-Key wajib 8–128 karakter");return}
 var in bookingCreateInput
 if !decodeJSON(w,r,&in,32<<10){return}
 in.CustomerID=strings.TrimSpace(in.CustomerID);in.CustomerName=strings.TrimSpace(in.CustomerName);in.CustomerEmail=strings.ToLower(strings.TrimSpace(in.CustomerEmail));in.CustomerPhone=strings.TrimSpace(in.CustomerPhone)
 in.SourceChannel=strings.TrimSpace(in.SourceChannel);in.ExternalReference=strings.TrimSpace(in.ExternalReference);in.CustomerNotes=strings.TrimSpace(in.CustomerNotes)
 in.ServiceTimezone=strings.TrimSpace(in.ServiceTimezone);if in.ServiceTimezone==""{in.ServiceTimezone="Asia/Makassar"}
 in.PaymentMethod=strings.TrimSpace(in.PaymentMethod);if in.PaymentMethod!=""&&in.PaymentMethod!="pay_on_arrival"{writeError(w,400,"metode pembayaran belum tersedia");return}
 if !bookingChannels[in.SourceChannel]||len(in.ExternalReference)>160||len(in.CustomerNotes)>4000 {writeError(w,400,"kanal atau informasi booking tidak valid");return}
 if _,err:=time.LoadLocation(in.ServiceTimezone);err!=nil{writeError(w,400,"service_timezone tidak dikenal");return}
 if in.Item.PassengerCount<1||in.Item.PassengerCount>1000{writeError(w,400,"jumlah penumpang harus antara 1 dan 1000");return}
 start,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.Item.StartsAt));if err!=nil{writeError(w,400,"starts_at harus RFC3339 dengan zona waktu");return}
 end,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.Item.EndsAt));if err!=nil||!end.After(start){writeError(w,400,"ends_at harus setelah starts_at dan memakai RFC3339");return}
 if in.CustomerID==""&&(in.CustomerName==""||(in.CustomerEmail==""&&in.CustomerPhone=="")){writeError(w,400,"customer_name dan email atau telepon wajib diisi untuk pelanggan baru");return}
 if len(in.CustomerName)>200||len(in.CustomerEmail)>254||len(in.CustomerPhone)>40{writeError(w,400,"data pelanggan melebihi batas");return}
 fingerprintBytes,_:=json.Marshal(in)
 fingerprint:=fmt.Sprintf("%x",sha256.Sum256(fingerprintBytes))
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi booking");return};defer tx.Rollback(r.Context())
 if _,err=tx.Exec(r.Context(),"SELECT pg_advisory_xact_lock(hashtextextended($1,0))",key);err!=nil{writeError(w,500,"gagal mengunci kunci idempotensi");return}
 var existingID,existingFingerprint string
 err=tx.QueryRow(r.Context(),"SELECT id::text,COALESCE(idempotency_fingerprint,'') FROM bookings WHERE idempotency_key=$1",key).Scan(&existingID,&existingFingerprint)
 if err==nil {if existingFingerprint!=fingerprint{writeError(w,409,"Idempotency-Key sudah digunakan untuk data booking yang berbeda");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyelesaikan pengulangan booking");return};item,readErr:=readBooking(r.Context(),a,existingID);if readErr!=nil{writeError(w,500,"gagal membaca booking terdahulu");return};writeJSON(w,200,item);return}
 if !errors.Is(err,pgx.ErrNoRows){writeError(w,500,"gagal memeriksa idempotency booking");return}
 if err:=validateTourBookingLeadTime(r.Context(),tx,in.Item.ProductID,start,time.Now().UTC());err!=nil{writeError(w,409,err.Error());return}
 chauffeurTermsSnapshot,termsErr:=validateChauffeurRentalBooking(r.Context(),tx,in.Item.ProductID,start,end,in.ServiceTimezone,time.Now().UTC());if termsErr!=nil{writeError(w,409,termsErr.Error());return}
 customerID:=in.CustomerID
 if customerID!="" {var active bool;err=tx.QueryRow(r.Context(),"SELECT status='active' FROM customers WHERE id=$1",customerID).Scan(&active);if errors.Is(err,pgx.ErrNoRows)||err==nil&&!active{writeError(w,400,"pelanggan tidak ditemukan atau tidak aktif");return};if err!=nil{writeError(w,400,"customer_id tidak valid");return}
 } else {
  err=tx.QueryRow(r.Context(),`INSERT INTO customers(full_name,email,phone,phone_normalized,preferred_language) VALUES($1,NULLIF($2,''),NULLIF($3,''),NULLIF($4,''),'id') RETURNING id::text`,in.CustomerName,in.CustomerEmail,in.CustomerPhone,normalizedPhone(in.CustomerPhone)).Scan(&customerID)
  if err!=nil{writeError(w,500,"gagal membuat data pelanggan");return}
 }
 price,priceErr:=calculatePricing(r.Context(),tx,in.Item.ProductID,in.Item.RateID,start,end,in.ServiceTimezone,in.Item.PassengerCount,in.PromotionCode,true)
 if errors.Is(priceErr,errPromotionUnavailable){writeError(w,409,priceErr.Error());return};if priceErr!=nil{writeError(w,409,priceErr.Error());return}
 productID,productName,rateID,rateLabel,rateUnit,currency,unitPrice:=price.ProductID,price.ProductName,price.RateID,price.RateLabel,price.RateUnit,price.Currency,price.UnitPrice
 quantity:=price.Quantity
 var codeBytes [5]byte;if _,err:=rand.Read(codeBytes[:]);err!=nil{writeError(w,500,"gagal membuat kode booking");return}
 bookingCode:="BT-"+time.Now().In(mustLocation(in.ServiceTimezone)).Format("20060102")+"-"+strings.ToUpper(hex.EncodeToString(codeBytes[:]))
 var bookingID string
 err=tx.QueryRow(r.Context(),`INSERT INTO bookings(booking_code,status,customer_id,customer_name,customer_email,customer_phone,customer_notes,source_channel,external_reference,service_timezone,currency,idempotency_key,idempotency_fingerprint,payment_method,payment_status,subtotal_amount,total_amount,price_snapshot) VALUES($1,'inquiry',$2,$3,NULLIF($4,''),NULLIF($5,''),NULLIF($6,''),$7,NULLIF($8,''),$9,$10,$11,$12,NULLIF($13,''),'unpaid',0,0,'{}'::jsonb) RETURNING id::text`,bookingCode,customerID,in.CustomerName,in.CustomerEmail,in.CustomerPhone,in.CustomerNotes,in.SourceChannel,in.ExternalReference,in.ServiceTimezone,currency,key,fingerprint,in.PaymentMethod).Scan(&bookingID)
 if err!=nil{writeError(w,500,"gagal membuat booking");return}
 var itemID string
 err=tx.QueryRow(r.Context(),`INSERT INTO booking_items(booking_id,product_id,starts_at,ends_at,passenger_count,title_snapshot,quantity,unit_price,line_total,currency,price_snapshot) VALUES($1,$2,$3,$4,$5,$6,$7,$8::numeric,($7::numeric*$8::numeric),$9,$10::jsonb) RETURNING id::text`,bookingID,productID,start.UTC(),end.UTC(),in.Item.PassengerCount,productName,quantity,unitPrice,currency,mustJSON(map[string]any{"product_id":productID,"product_name":productName,"rate_id":rateID,"rate_label":rateLabel,"rate_unit":rateUnit,"unit_price":unitPrice,"currency":currency,"quantity":quantity,"subtotal":price.Subtotal,"promotion_code":price.PromotionCode,"promotion_id":price.PromotionID,"discount":price.Discount,"total":price.Total,"chauffeur_rental_terms":chauffeurTermsSnapshot})).Scan(&itemID)
 if err!=nil{writeError(w,500,"gagal menyimpan item booking");return}
 var productType string;if err=tx.QueryRow(r.Context(),"SELECT product_type FROM catalog_products WHERE id=$1",productID).Scan(&productType);err!=nil{writeError(w,500,"gagal membaca tipe layanan");return};if productType=="car_rental"{if err=reserveCarRentalFleet(r.Context(),tx,productID,itemID,start,end,in.Item.PassengerCount,in.SourceChannel=="website");err!=nil{writeError(w,409,err.Error());return}}
 if _,err=tx.Exec(r.Context(),`UPDATE bookings SET subtotal_amount=$1::numeric,discount_amount=$2::numeric,total_amount=$3::numeric,price_snapshot=$4::jsonb,updated_at=NOW() WHERE id=$5`,price.Subtotal,price.Discount,price.Total,mustJSON(map[string]any{"currency":currency,"items":[]any{map[string]any{"item_id":itemID,"product_id":productID,"product_name":productName,"rate_id":rateID,"rate_label":rateLabel,"rate_unit":rateUnit,"unit_price":unitPrice,"quantity":quantity,"subtotal":price.Subtotal,"chauffeur_rental_terms":chauffeurTermsSnapshot}},"promotion":map[string]any{"id":price.PromotionID,"code":price.PromotionCode,"name":price.PromotionName,"discount_type":price.DiscountType,"discount_value":price.DiscountValue,"discount_amount":price.Discount},"total":price.Total}),bookingID);err!=nil{writeError(w,500,"gagal menghitung total booking");return}
 if price.PromotionID!=""{tag,promoErr:=tx.Exec(r.Context(),"UPDATE promotions SET usage_count=usage_count+1,updated_at=NOW() WHERE id=$1 AND (usage_limit IS NULL OR usage_count<usage_limit)",price.PromotionID);if promoErr!=nil||tag.RowsAffected()!=1{writeError(w,409,"kuota promosi habis saat booking disimpan");return}}
 if _,err=tx.Exec(r.Context(),"INSERT INTO booking_status_history(booking_id,previous_status,new_status,reason,actor_admin_id) VALUES($1,NULL,'inquiry','Booking dibuat dari kanal ' || $2,$3)",bookingID,in.SourceChannel,r.Context().Value(sessionUserKey));err!=nil{writeError(w,500,"gagal mencatat riwayat booking");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","booking",bookingID);err!=nil{writeError(w,500,"gagal mencatat audit booking");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"transaksi booking gagal disimpan");return}
 result,err:=readBooking(r.Context(),a,bookingID);if err!=nil{writeError(w,500,"booking tersimpan tetapi gagal dibaca ulang");return}
 writeJSON(w,201,result)
}

func (a *app) adminBooking(w http.ResponseWriter,r *http.Request) {
 result,err:=readBooking(r.Context(),a,r.PathValue("id"));if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"booking tidak ditemukan");return};if err!=nil{writeError(w,400,"ID booking tidak valid");return}
 writeJSON(w,200,result)
}
func (a *app) changeBookingStatus(w http.ResponseWriter,r *http.Request) {
 var in struct{Status string `json:"status"`;Reason string `json:"reason"`}
 if !decodeJSON(w,r,&in,8<<10){return};in.Status=strings.TrimSpace(in.Status);in.Reason=strings.TrimSpace(in.Reason)
 if !validBookingStatus(in.Status)||len(in.Reason)>1000||(in.Status=="cancelled"&&in.Reason==""){writeError(w,400,"status tidak valid; alasan wajib diisi untuk pembatalan");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 var previous string
 err=tx.QueryRow(r.Context(),"SELECT status FROM bookings WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&previous)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"booking tidak ditemukan");return};if err!=nil{writeError(w,400,"ID booking tidak valid");return}
 if !bookingTransitions[previous][in.Status]{writeError(w,409,"perubahan status booking tidak diizinkan");return}
 if _,err=tx.Exec(r.Context(),"UPDATE bookings SET status=$1,updated_at=NOW() WHERE id=$2",in.Status,r.PathValue("id"));err!=nil{writeError(w,500,"gagal memperbarui status booking");return}
 if _,err=tx.Exec(r.Context(),"INSERT INTO booking_status_history(booking_id,previous_status,new_status,reason,actor_admin_id) VALUES($1,$2,$3,NULLIF($4,''),$5)",r.PathValue("id"),previous,in.Status,in.Reason,r.Context().Value(sessionUserKey));err!=nil{writeError(w,500,"gagal menyimpan riwayat status");return}
 if in.Status=="confirmed"{if err=ensureBookingDocuments(r.Context(),tx,r.PathValue("id"),r.Context().Value(sessionUserKey));err!=nil{writeError(w,500,"gagal menerbitkan dokumen booking otomatis: "+err.Error());return};if _,err=tx.Exec(r.Context(),"UPDATE booking_vehicle_allocations SET status='confirmed',hold_expires_at=NULL WHERE booking_item_id IN (SELECT id FROM booking_items WHERE booking_id=$1) AND status='held'",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mengonfirmasi alokasi armada");return}}
 if in.Status=="cancelled"||in.Status=="completed"{if _,err=tx.Exec(r.Context(),"UPDATE booking_vehicle_allocations SET status='released',hold_expires_at=NULL WHERE booking_item_id IN (SELECT id FROM booking_items WHERE booking_id=$1) AND status IN ('held','confirmed')",r.PathValue("id"));err!=nil{writeError(w,500,"gagal melepaskan alokasi armada");return};if in.Status=="cancelled"{if _,err=tx.Exec(r.Context(),"UPDATE service_vouchers SET status='void',updated_at=NOW() WHERE booking_id=$1 AND status IN ('pending_payment','issued')",r.PathValue("id"));err!=nil{writeError(w,500,"gagal membatalkan voucher");return};if _,err=tx.Exec(r.Context(),"UPDATE booking_itineraries SET status='void',updated_at=NOW() WHERE booking_id=$1",r.PathValue("id"));err!=nil{writeError(w,500,"gagal membatalkan itinerary");return}}else if in.Status=="completed"{if _,err=tx.Exec(r.Context(),"UPDATE service_vouchers SET status='expired',updated_at=NOW() WHERE booking_id=$1 AND status IN ('pending_payment','issued')",r.PathValue("id"));err!=nil{writeError(w,500,"gagal menutup voucher layanan");return}}}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"status_change","booking",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mencatat audit status");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"perubahan status gagal disimpan");return}
 result,err:=readBooking(r.Context(),a,r.PathValue("id"));if err!=nil{writeError(w,500,"gagal membaca booking");return};writeJSON(w,200,result)
}

func validateTourBookingLeadTime(ctx context.Context, q interface{ QueryRow(context.Context,string,...any) pgx.Row }, productID string, startsAt, now time.Time) error {
 var productType string
 if err:=q.QueryRow(ctx,"SELECT product_type FROM catalog_products WHERE id=$1",productID).Scan(&productType);err!=nil{return errors.New("produk tidak ditemukan")}
 if productType!="one_day_tour"&&productType!="multi_day_tour"{return nil}
 bali:=mustLocation("Asia/Makassar")
 today:=now.In(bali)
 earliest:=time.Date(today.Year(),today.Month(),today.Day(),0,0,0,0,bali).AddDate(0,0,2)
 serviceDay:=startsAt.In(bali)
 serviceDate:=time.Date(serviceDay.Year(),serviceDay.Month(),serviceDay.Day(),0,0,0,0,bali)
 if serviceDate.Before(earliest){return fmt.Errorf("paket tur hanya dapat dipesan minimal H-2. Tanggal paling awal yang tersedia: %s",earliest.Format("02-01-2006"))}
 return nil
}
func validBookingStatus(s string)bool{switch s{case "inquiry","pending_confirmation","pending_payment","confirmed","cancelled","completed":return true};return false}
func mustLocation(name string)*time.Location{loc,err:=time.LoadLocation(name);if err!=nil{return time.UTC};return loc}
func mustJSON(v any)string{b,_:=json.Marshal(v);return string(b)}
func readBooking(ctx context.Context,a *app,id string)(map[string]any,error){
 var x bookingRecord
 err:=a.db.QueryRow(ctx,`SELECT b.id::text,b.booking_code,b.status,COALESCE(b.customer_id::text,''),COALESCE(NULLIF(b.customer_name,''),c.full_name,''),COALESCE(NULLIF(b.customer_email,''),c.email,''),COALESCE(NULLIF(b.customer_phone,''),c.phone,''),b.source_channel,COALESCE(b.payment_method,''),b.payment_status,b.currency::text,b.subtotal_amount::text,b.discount_amount::text,b.tax_amount::text,b.total_amount::text,b.created_at::text,b.updated_at::text FROM bookings b LEFT JOIN customers c ON c.id=b.customer_id WHERE b.id=$1`,id).Scan(&x.ID,&x.Code,&x.Status,&x.CustomerID,&x.CustomerName,&x.CustomerEmail,&x.CustomerPhone,&x.SourceChannel,&x.PaymentMethod,&x.PaymentStatus,&x.Currency,&x.Subtotal,&x.Discount,&x.Tax,&x.Total,&x.CreatedAt,&x.UpdatedAt)
 if err!=nil{return nil,err}
 rows,err:=a.db.Query(ctx,`SELECT bi.id::text,p.id::text,p.name,p.product_type,COALESCE(bi.price_snapshot->>'rate_id',''),COALESCE(bi.price_snapshot->>'rate_label',''),COALESCE(bi.price_snapshot->>'rate_unit',''),bi.starts_at::text,bi.ends_at::text,bi.passenger_count,bi.quantity::text,bi.unit_price::text,bi.line_total::text,bi.currency::text,bi.price_snapshot FROM booking_items bi JOIN catalog_products p ON p.id=bi.product_id WHERE bi.booking_id=$1 ORDER BY bi.created_at,bi.id`,id)
 if err!=nil{return nil,err};defer rows.Close();items:=[]bookingItemRecord{}
 for rows.Next(){var it bookingItemRecord;if err:=rows.Scan(&it.ID,&it.ProductID,&it.ProductName,&it.ProductType,&it.RateID,&it.RateLabel,&it.RateUnit,&it.StartsAt,&it.EndsAt,&it.PassengerCount,&it.Quantity,&it.UnitPrice,&it.LineTotal,&it.Currency,&it.PriceSnapshot);err!=nil{return nil,err};items=append(items,it)}
 if rows.Err()!=nil{return nil,rows.Err()}
 historyRows,hErr:=a.db.Query(ctx,"SELECT id,COALESCE(previous_status,''),new_status,COALESCE(reason,''),created_at::text FROM booking_status_history WHERE booking_id=$1 ORDER BY created_at,id",id)
 if hErr!=nil{return nil,hErr};defer historyRows.Close();history:=[]bookingHistoryRecord{}
 for historyRows.Next(){var h bookingHistoryRecord;if err:=historyRows.Scan(&h.ID,&h.PreviousStatus,&h.NewStatus,&h.Reason,&h.CreatedAt);err!=nil{return nil,err};history=append(history,h)}
 if historyRows.Err()!=nil{return nil,historyRows.Err()}
 allocRows,aErr:=a.db.Query(ctx,`SELECT a.id::text,a.booking_item_id::text,a.fleet_unit_id::text,COALESCE(u.unit_code,''),COALESCE(u.license_plate,''),m.make,m.model,a.starts_at::text,a.ends_at::text,a.status,COALESCE(a.hold_expires_at::text,'') FROM booking_vehicle_allocations a JOIN booking_items bi ON bi.id=a.booking_item_id JOIN fleet_units u ON u.id=a.fleet_unit_id JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id WHERE bi.booking_id=$1 ORDER BY a.created_at,a.id`,id)
 if aErr!=nil{return nil,aErr};defer allocRows.Close();allocations:=[]map[string]any{}
 for allocRows.Next(){var aid,itemID,unitID,code,plate,make,model,from,to,status,expires string;if err:=allocRows.Scan(&aid,&itemID,&unitID,&code,&plate,&make,&model,&from,&to,&status,&expires);err!=nil{return nil,err};allocations=append(allocations,map[string]any{"id":aid,"booking_item_id":itemID,"fleet_unit_id":unitID,"unit_code":code,"license_plate":plate,"vehicle_name":strings.TrimSpace(make+" "+model),"starts_at":from,"ends_at":to,"status":status,"hold_expires_at":expires})}
 if allocRows.Err()!=nil{return nil,allocRows.Err()}
 return map[string]any{"booking":x,"items":items,"status_history":history,"allocations":allocations},nil
}
func readBookingTx(ctx context.Context,tx pgx.Tx,id string)(map[string]any,error){
 var x bookingRecord
 err:=tx.QueryRow(ctx,`SELECT b.id::text,b.booking_code,b.status,COALESCE(b.customer_id::text,''),COALESCE(NULLIF(b.customer_name,''),c.full_name,''),COALESCE(NULLIF(b.customer_email,''),c.email,''),COALESCE(NULLIF(b.customer_phone,''),c.phone,''),b.source_channel,b.currency::text,b.subtotal_amount::text,b.discount_amount::text,b.tax_amount::text,b.total_amount::text,b.created_at::text,b.updated_at::text FROM bookings b LEFT JOIN customers c ON c.id=b.customer_id WHERE b.id=$1`,id).Scan(&x.ID,&x.Code,&x.Status,&x.CustomerID,&x.CustomerName,&x.CustomerEmail,&x.CustomerPhone,&x.SourceChannel,&x.Currency,&x.Subtotal,&x.Discount,&x.Tax,&x.Total,&x.CreatedAt,&x.UpdatedAt)
 if err!=nil{return nil,err};return map[string]any{"booking":x,"items":[]any{}},nil
}
