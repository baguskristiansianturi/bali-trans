package main

import (
 "context"
 "fmt"
 "net/http"
 "net/http/httptest"
 "os"
 "strings"
 "sync"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

// Two independent intake requests compete for one physical unit and the same
// service period. PostgreSQL row locking and the allocation exclusion constraint
// must ensure that only one request can hold that unit.
func TestConcurrentRentalBookingsCannotDoubleAllocateOneUnit(t *testing.T) {
 dsn:=os.Getenv("TEST_DATABASE_URL")
 if dsn=="" { t.Skip("TEST_DATABASE_URL is not configured") }
 ctx,cancel:=context.WithTimeout(context.Background(),60*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatal(err)};defer db.Close()
 if err:=migrate(ctx,db);err!=nil{t.Fatal(err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 var actorID,productID,modelID,unitID,rateID string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-fleet-race-"+suffix).Scan(&actorID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO catalog_products(product_type,slug,name,status) VALUES('car_rental',$1,'CI Fleet Race Rental','published') RETURNING id::text","ci-fleet-race-"+suffix).Scan(&productID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO fleet_vehicle_models(make,model,passenger_capacity,status) VALUES('Toyota',$1,6,'active') RETURNING id::text","CI Fleet Race "+suffix).Scan(&modelID);err!=nil{t.Fatal(err)}
 if _,err:=db.Exec(ctx,"INSERT INTO catalog_product_vehicle_models(product_id,vehicle_model_id,minimum_units,is_default) VALUES($1,$2,1,true)",productID,modelID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type,operational_status) VALUES($1,$2,'owned','active') RETURNING id::text",modelID,"CI-RACE-"+suffix).Scan(&unitID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status) VALUES($1,'Per vehicle',700000,'IDR','per_vehicle','active') RETURNING id::text",productID).Scan(&rateID);err!=nil{t.Fatal(err)}
 keyPrefix:="ci-fleet-race-key-"+suffix+"-%"
 defer func(){
  _,_=db.Exec(ctx,"DELETE FROM booking_vehicle_allocations WHERE booking_item_id IN (SELECT bi.id FROM booking_items bi JOIN bookings b ON b.id=bi.booking_id WHERE b.idempotency_key LIKE $1)",keyPrefix)
  _,_=db.Exec(ctx,"DELETE FROM booking_status_history WHERE booking_id IN (SELECT id FROM bookings WHERE idempotency_key LIKE $1)",keyPrefix)
  _,_=db.Exec(ctx,"DELETE FROM booking_items WHERE booking_id IN (SELECT id FROM bookings WHERE idempotency_key LIKE $1)",keyPrefix)
  _,_=db.Exec(ctx,"DELETE FROM customers WHERE id IN (SELECT customer_id FROM bookings WHERE idempotency_key LIKE $1 AND customer_id IS NOT NULL)",keyPrefix)
  _,_=db.Exec(ctx,"DELETE FROM bookings WHERE idempotency_key LIKE $1",keyPrefix)
  if unitID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_units WHERE id=$1",unitID)}
  if productID!=""&&modelID!=""{_,_=db.Exec(ctx,"DELETE FROM catalog_product_vehicle_models WHERE product_id=$1 AND vehicle_model_id=$2",productID,modelID)}
  if modelID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_vehicle_models WHERE id=$1",modelID)}
  if rateID!=""{_,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE id=$1",rateID)}
  if productID!=""{_,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID)}
  if actorID!=""{_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}
 }()
 a:=&app{db:db}
 start:=time.Now().UTC().Add(96*time.Hour).Truncate(time.Minute);end:=start.Add(8*time.Hour)
 gate:=make(chan struct{});results:=make(chan int,2);var wg sync.WaitGroup
 for i:=0;i<2;i++ { wg.Add(1);go func(index int){defer wg.Done()
  body:=fmt.Sprintf(`{"customer_name":"CI Race Customer %d","customer_email":"ci-race-%s-%d@example.test","source_channel":"whatsapp","item":{"product_id":"%s","rate_id":"%s","starts_at":"%s","ends_at":"%s","passenger_count":3}}`,index,suffix,index,productID,rateID,start.Format(time.RFC3339),end.Format(time.RFC3339))
  req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(body))
  req.Header.Set("Idempotency-Key",fmt.Sprintf("ci-fleet-race-key-%s-%d",suffix,index))
  req=req.WithContext(context.WithValue(ctx,sessionUserKey,actorID))
  <-gate
  rec:=httptest.NewRecorder();a.createBooking(rec,req);results<-rec.Code
 }(i) }
 close(gate);wg.Wait();close(results)
 created,conflicts:=0,0
 for code:=range results { if code==http.StatusCreated {created++} else if code==http.StatusConflict {conflicts++} else {t.Fatalf("unexpected concurrent booking response: HTTP %d",code)} }
 if created!=1||conflicts!=1 {t.Fatalf("one unit must allow exactly one of two simultaneous bookings; created=%d conflicts=%d",created,conflicts)}
 var activeAllocations int
 if err:=db.QueryRow(ctx,`SELECT COUNT(*) FROM booking_vehicle_allocations a JOIN booking_items bi ON bi.id=a.booking_item_id JOIN bookings b ON b.id=bi.booking_id WHERE b.idempotency_key LIKE $1 AND a.status IN ('held','confirmed') AND a.period && tstzrange($2,$3,'[)')`,keyPrefix,start,end).Scan(&activeAllocations);err!=nil{t.Fatal(err)}
 if activeAllocations!=1 {t.Fatalf("expected exactly one active allocation for the shared unit and period, got %d",activeAllocations)}
}
