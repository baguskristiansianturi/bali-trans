package main

import (
 "context"
 "encoding/json"
 "fmt"
 "net/http"
 "net/http/httptest"
 "net/url"
 "os"
 "strings"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

func TestFleetAvailabilityAllocationAndCancellationRelease(t *testing.T){
 dsn:=os.Getenv("TEST_DATABASE_URL");if dsn==""{t.Skip("TEST_DATABASE_URL is not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),45*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatal(err)};defer db.Close();if err:=migrate(ctx,db);err!=nil{t.Fatal(err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 var actorID,productID,modelID,unitID,rateID,bookingID,customerID,itemID,allocationID string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-availability-"+suffix).Scan(&actorID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO catalog_products(product_type,slug,name,status) VALUES('car_rental',$1,'CI Rental Availability','published') RETURNING id::text","ci-availability-"+suffix).Scan(&productID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO fleet_vehicle_models(make,model,passenger_capacity,status) VALUES('Toyota','CI Availability Vehicle',6,'active') RETURNING id::text").Scan(&modelID);err!=nil{t.Fatal(err)}
 if _,err:=db.Exec(ctx,"INSERT INTO catalog_product_vehicle_models(product_id,vehicle_model_id,minimum_units,is_default) VALUES($1,$2,1,true)",productID,modelID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type,operational_status) VALUES($1,$2,'owned','active') RETURNING id::text",modelID,"CI-AVAIL-"+suffix).Scan(&unitID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status) VALUES($1,'Per vehicle',700000,'IDR','per_vehicle','active') RETURNING id::text",productID).Scan(&rateID);err!=nil{t.Fatal(err)}
 defer func(){if bookingID!=""{_,_=db.Exec(ctx,"DELETE FROM booking_vehicle_allocations WHERE booking_item_id IN (SELECT id FROM booking_items WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_status_history WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_items WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM bookings WHERE id=$1",bookingID)};if customerID!=""{_,_=db.Exec(ctx,"DELETE FROM customers WHERE id=$1",customerID)};if unitID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_units WHERE id=$1",unitID)};_,_=db.Exec(ctx,"DELETE FROM catalog_product_vehicle_models WHERE product_id=$1 AND vehicle_model_id=$2",productID,modelID);if modelID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_vehicle_models WHERE id=$1",modelID)};if rateID!=""{_,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE id=$1",rateID)};if productID!=""{_,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID)};_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}()
 a:=&app{db:db};start:=time.Now().UTC().Add(96*time.Hour).Truncate(time.Minute);end:=start.Add(8*time.Hour)
 body:=fmt.Sprintf(`{"customer_name":"CI Availability Customer","customer_email":"ci-%s@example.test","source_channel":"admin","item":{"product_id":"%s","rate_id":"%s","starts_at":"%s","ends_at":"%s","passenger_count":3}}`,suffix,productID,rateID,start.Format(time.RFC3339),end.Format(time.RFC3339))
 req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(body));req.Header.Set("Idempotency-Key","ci-availability-key-"+suffix);req=req.WithContext(context.WithValue(ctx,sessionUserKey,actorID));rec:=httptest.NewRecorder();a.createBooking(rec,req)
 if rec.Code!=http.StatusCreated{t.Fatalf("create booking=%d %s",rec.Code,rec.Body.String())}
 var created struct{Booking struct{ID string `json:"id"`} `json:"booking"`};if err:=json.Unmarshal(rec.Body.Bytes(),&created);err!=nil{t.Fatal(err)};bookingID=created.Booking.ID
 if err:=db.QueryRow(ctx,"SELECT id::text FROM booking_items WHERE booking_id=$1",bookingID).Scan(&itemID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT customer_id::text FROM bookings WHERE id=$1",bookingID).Scan(&customerID);err!=nil{t.Fatal(err)}
 transition:=func(status,reason string){req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/status",strings.NewReader(fmt.Sprintf(`{"status":%q,"reason":%q}`,status,reason))).WithContext(context.WithValue(ctx,sessionUserKey,actorID));req.SetPathValue("id",bookingID);rr:=httptest.NewRecorder();a.changeBookingStatus(rr,req);if rr.Code!=http.StatusOK{t.Fatalf("transition to %s=%d %s",status,rr.Code,rr.Body.String())}}
 checkAvailability:=func(want string){q:=url.Values{"product_id":[]string{productID},"starts_at":[]string{start.Format(time.RFC3339)},"ends_at":[]string{end.Format(time.RFC3339)},"passenger_count":[]string{"3"}};req:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/availability?"+q.Encode(),nil).WithContext(ctx);rr:=httptest.NewRecorder();a.adminAvailability(rr,req);if rr.Code!=http.StatusOK{t.Fatalf("availability=%d %s",rr.Code,rr.Body.String())};var out struct{Status string `json:"status"`};if err:=json.Unmarshal(rr.Body.Bytes(),&out);err!=nil{t.Fatal(err)};if out.Status!=want{t.Fatalf("availability want %s got %s body=%s",want,out.Status,rr.Body.String())}}
 allocate:=func(wantStatus string){req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/allocate",strings.NewReader(fmt.Sprintf(`{"booking_item_id":%q,"fleet_unit_ids":[%q],"hold_minutes":30}`,itemID,unitID))).WithContext(context.WithValue(ctx,sessionUserKey,actorID));req.SetPathValue("id",bookingID);rr:=httptest.NewRecorder();a.allocateBookingItem(rr,req);if rr.Code!=http.StatusCreated{t.Fatalf("allocate=%d %s",rr.Code,rr.Body.String())};var out struct{Status string `json:"status"`;Allocations []struct{ID string `json:"id"`} `json:"allocations"`};if err:=json.Unmarshal(rr.Body.Bytes(),&out);err!=nil{t.Fatal(err)};if out.Status!=wantStatus||len(out.Allocations)!=1{t.Fatalf("allocation response unexpected: %+v",out)};allocationID=out.Allocations[0].ID}
 checkAvailability("available")
 transition("pending_confirmation","")
 transition("pending_payment","")
 allocate("held")
 checkAvailability("unavailable")
 releaseReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/allocations/"+allocationID+"/release",nil).WithContext(context.WithValue(ctx,sessionUserKey,actorID));releaseReq.SetPathValue("id",bookingID);releaseReq.SetPathValue("allocation_id",allocationID);releaseRec:=httptest.NewRecorder();a.releaseBookingAllocation(releaseRec,releaseReq);if releaseRec.Code!=http.StatusOK{t.Fatalf("release=%d %s",releaseRec.Code,releaseRec.Body.String())}
 checkAvailability("available")
 transition("confirmed","")
 allocate("confirmed")
 transition("cancelled","Customer cancelled")
 var allocationStatus string;if err:=db.QueryRow(ctx,"SELECT status FROM booking_vehicle_allocations WHERE id=$1",allocationID).Scan(&allocationStatus);err!=nil{t.Fatal(err)};if allocationStatus!="released"{t.Fatalf("cancelled booking must release confirmed fleet allocation, got %s",allocationStatus)}
 checkAvailability("available")
}
