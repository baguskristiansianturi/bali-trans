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

func TestBookingIntakePricingIdempotencyAndLifecycle(t *testing.T) {
 dsn:=os.Getenv("TEST_DATABASE_URL")
 if dsn=="" { t.Skip("TEST_DATABASE_URL is not configured") }
 ctx,cancel:=context.WithTimeout(context.Background(),45*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatalf("connect test database: %v",err)};defer db.Close()
 if err:=migrate(ctx,db);err!=nil{t.Fatalf("migrate: %v",err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 var actorID,productID,rateID string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-booking-"+suffix).Scan(&actorID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO catalog_products(product_type,slug,name,status) VALUES('one_day_tour',$1,'CI Published Tour','published') RETURNING id::text","ci-booking-"+suffix).Scan(&productID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status) VALUES($1,'Per person test rate',125000,'IDR','per_person','active') RETURNING id::text",productID).Scan(&rateID);err!=nil{t.Fatal(err)}
 var bookingID,customerID string
 defer func(){
  if bookingID!="" {_,_=db.Exec(ctx,"DELETE FROM booking_status_history WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_items WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM bookings WHERE id=$1",bookingID)}
  if customerID!="" {_,_=db.Exec(ctx,"DELETE FROM customers WHERE id=$1",customerID)}
  _,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE id=$1",rateID)
  _,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID)
  _,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)
 }()
 a:=&app{db:db}
 start:=time.Now().UTC().Add(72*time.Hour).Truncate(time.Minute)
 body:=fmt.Sprintf(`{"customer_name":"CI Booking Customer","customer_email":"ci-%s@example.test","source_channel":"admin","item":{"product_id":"%s","rate_id":"%s","starts_at":"%s","ends_at":"%s","passenger_count":3}}`,suffix,productID,rateID,start.Format(time.RFC3339),start.Add(8*time.Hour).Format(time.RFC3339))
 request:=func(payload string)*http.Request{req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(payload));req.Header.Set("Idempotency-Key","ci-booking-key-"+suffix);return req.WithContext(context.WithValue(req.Context(),sessionUserKey,actorID))}
 rec:=httptest.NewRecorder();a.createBooking(rec,request(body))
 if rec.Code!=http.StatusCreated{t.Fatalf("create status=%d body=%s",rec.Code,rec.Body.String())}
 var response struct{Booking struct{ID string `json:"id"`;Status string `json:"status"`;Total string `json:"total_amount"`} `json:"booking"`;Items []bookingItemRecord `json:"items"`}
 if err:=json.Unmarshal(rec.Body.Bytes(),&response);err!=nil{t.Fatal(err)}
 bookingID=response.Booking.ID
 if bookingID==""||response.Booking.Status!="inquiry"||response.Booking.Total!="375000.00"{t.Fatalf("unexpected booking result: %+v",response.Booking)}
 if len(response.Items)!=1||response.Items[0].Quantity!="3.000"||response.Items[0].UnitPrice!="125000.00"{t.Fatalf("server pricing snapshot incorrect: %+v",response.Items)}
 if err:=db.QueryRow(ctx,"SELECT customer_id::text FROM bookings WHERE id=$1",bookingID).Scan(&customerID);err!=nil{t.Fatal(err)}
 replay:=httptest.NewRecorder();a.createBooking(replay,request(body))
 if replay.Code!=http.StatusOK{t.Fatalf("idempotent replay status=%d body=%s",replay.Code,replay.Body.String())}
 mismatch:=strings.Replace(body,`"passenger_count":3`,`"passenger_count":4`,1)
 conflict:=httptest.NewRecorder();a.createBooking(conflict,request(mismatch));if conflict.Code!=http.StatusConflict{t.Fatalf("idempotency payload mismatch status=%d body=%s",conflict.Code,conflict.Body.String())}
 statusReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/status",strings.NewReader(`{"status":"pending_confirmation","reason":"CI transition"}`)).WithContext(context.WithValue(context.Background(),sessionUserKey,actorID));statusRec:=httptest.NewRecorder();statusReq.SetPathValue("id",bookingID);a.changeBookingStatus(statusRec,statusReq);if statusRec.Code!=http.StatusOK{t.Fatalf("status transition=%d body=%s",statusRec.Code,statusRec.Body.String())};detail,detailErr:=readBooking(ctx,a,bookingID);if detailErr!=nil{t.Fatal(detailErr)};historyItems,ok:=detail["status_history"].([]bookingHistoryRecord);if !ok||len(historyItems)!=2{t.Fatalf("booking detail must return both status history events, got %#v",detail["status_history"])}
 var history,allocations int;if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM booking_status_history WHERE booking_id=$1",bookingID).Scan(&history);err!=nil{t.Fatal(err)};if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM booking_vehicle_allocations WHERE booking_item_id IN (SELECT id FROM booking_items WHERE booking_id=$1)",bookingID).Scan(&allocations);err!=nil{t.Fatal(err)};if history!=2||allocations!=0{t.Fatalf("inquiry should retain 2 history entries and no vehicle allocation: history=%d allocations=%d",history,allocations)}
}
