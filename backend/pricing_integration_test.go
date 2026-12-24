package main

import (
 "context"
 "encoding/json"
 "fmt"
 "net/http"
 "net/http/httptest"
 "os"
 "strings"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

func TestPromotionQuoteAndBookingConsumption(t *testing.T){
 dsn:=os.Getenv("TEST_DATABASE_URL");if dsn==""{t.Skip("TEST_DATABASE_URL is not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),45*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatal(err)};defer db.Close();if err:=migrate(ctx,db);err!=nil{t.Fatal(err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000");code:="SAVE"+suffix[len(suffix)-6:]
 var actorID,productID,rateID,promoID string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-promo-"+suffix).Scan(&actorID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO catalog_products(product_type,slug,name,status) VALUES('one_day_tour',$1,'CI Promotion Tour','published') RETURNING id::text","ci-promo-"+suffix).Scan(&productID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status) VALUES($1,'Per person',125000,'IDR','per_person','active') RETURNING id::text",productID).Scan(&rateID);err!=nil{t.Fatal(err)}
 starts:=time.Now().UTC().Add(-time.Hour);ends:=time.Now().UTC().Add(30*24*time.Hour)
 if err:=db.QueryRow(ctx,`INSERT INTO promotions(name,code,discount_type,discount_value,currency,starts_at,ends_at,status,usage_limit) VALUES('CI ten percent', $1,'percentage',10,'IDR',$2,$3,'active',1) RETURNING id::text`,code,starts,ends).Scan(&promoID);err!=nil{t.Fatal(err)}
 if _,err:=db.Exec(ctx,"INSERT INTO promotion_targets(promotion_id,product_id,pricing_rate_id) VALUES($1,$2,$3)",promoID,productID,rateID);err!=nil{t.Fatal(err)}
 var bookingID,customerID string
 defer func(){if bookingID!=""{_,_=db.Exec(ctx,"DELETE FROM booking_status_history WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_items WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM bookings WHERE id=$1",bookingID)};if customerID!=""{_,_=db.Exec(ctx,"DELETE FROM customers WHERE id=$1",customerID)};_,_=db.Exec(ctx,"DELETE FROM promotion_targets WHERE promotion_id=$1",promoID);_,_=db.Exec(ctx,"DELETE FROM promotions WHERE id=$1",promoID);_,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE id=$1",rateID);_,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID);_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}()
 a:=&app{db:db};start:=time.Now().UTC().Add(72*time.Hour).Truncate(time.Minute);end:=start.Add(8*time.Hour)
 price,err:=calculatePricing(ctx,db,productID,rateID,start,end,"Asia/Makassar",3,code,false)
 if err!=nil{t.Fatalf("quote pricing: %v",err)}
 if price.Subtotal!="375000.00"||price.Discount!="37500.00"||price.Total!="337500.00"{t.Fatalf("wrong price breakdown: %+v",price)}
 var usage int;if err:=db.QueryRow(ctx,"SELECT usage_count FROM promotions WHERE id=$1",promoID).Scan(&usage);err!=nil{t.Fatal(err)};if usage!=0{t.Fatalf("quote must not consume promo quota, usage=%d",usage)}
 body:=fmt.Sprintf(`{"customer_name":"CI Promo Customer","customer_email":"ci-%s@example.test","source_channel":"admin","promotion_code":"%s","item":{"product_id":"%s","rate_id":"%s","starts_at":"%s","ends_at":"%s","passenger_count":3}}`,suffix,code,productID,rateID,start.Format(time.RFC3339),end.Format(time.RFC3339))
 req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(body));req.Header.Set("Idempotency-Key","ci-promo-key-"+suffix);req=req.WithContext(context.WithValue(ctx,sessionUserKey,actorID))
 rec:=httptest.NewRecorder();a.createBooking(rec,req);if rec.Code!=http.StatusCreated{t.Fatalf("booking with promo status=%d body=%s",rec.Code,rec.Body.String())}
 var out struct{Booking struct{ID string `json:"id"`;Total string `json:"total_amount"`;Discount string `json:"discount_amount"`} `json:"booking"`}
 if err:=json.Unmarshal(rec.Body.Bytes(),&out);err!=nil{t.Fatal(err)};bookingID=out.Booking.ID
 if out.Booking.Total!="337500.00"||out.Booking.Discount!="37500.00"{t.Fatalf("booking did not preserve discounted price snapshot: %+v",out.Booking)}
 if err:=db.QueryRow(ctx,"SELECT customer_id::text FROM bookings WHERE id=$1",bookingID).Scan(&customerID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT usage_count FROM promotions WHERE id=$1",promoID).Scan(&usage);err!=nil{t.Fatal(err)};if usage!=1{t.Fatalf("booking should consume one promo use, usage=%d",usage)}
 replay:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(body));replay.Header.Set("Idempotency-Key","ci-promo-key-"+suffix);replay=replay.WithContext(context.WithValue(ctx,sessionUserKey,actorID));replayRec:=httptest.NewRecorder();a.createBooking(replayRec,replay)
 if replayRec.Code!=http.StatusOK{t.Fatalf("idempotent promo replay status=%d body=%s",replayRec.Code,replayRec.Body.String())}
 if err:=db.QueryRow(ctx,"SELECT usage_count FROM promotions WHERE id=$1",promoID).Scan(&usage);err!=nil{t.Fatal(err)};if usage!=1{t.Fatalf("idempotent replay must not consume promo twice, usage=%d",usage)}
}
