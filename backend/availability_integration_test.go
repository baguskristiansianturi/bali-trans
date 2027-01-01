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
 if _,err:=db.Exec(ctx,"UPDATE fleet_vehicle_models SET category_id=(SELECT id FROM fleet_vehicle_categories WHERE slug='reguler') WHERE id=$1",modelID);err!=nil{t.Fatal(err)}
 if _,err:=db.Exec(ctx,"UPDATE catalog_products SET fleet_vehicle_model_id=$1,commercial_group='rental_self_drive' WHERE id=$2",modelID,productID);err!=nil{t.Fatal(err)}
 if _,err:=db.Exec(ctx,"INSERT INTO catalog_product_vehicle_models(product_id,vehicle_model_id,minimum_units,is_default) VALUES($1,$2,1,true)",productID,modelID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type,operational_status) VALUES($1,$2,'owned','active') RETURNING id::text",modelID,"CI-AVAIL-"+suffix).Scan(&unitID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status) VALUES($1,'Per vehicle',700000,'IDR','per_vehicle','active') RETURNING id::text",productID).Scan(&rateID);err!=nil{t.Fatal(err)}
 defer func(){if bookingID!=""{_,_=db.Exec(ctx,"DELETE FROM booking_vehicle_allocations WHERE booking_item_id IN (SELECT id FROM booking_items WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_status_history WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM service_voucher_redemptions WHERE voucher_id IN (SELECT id FROM service_vouchers WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM service_vouchers WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_itinerary_items WHERE itinerary_id IN (SELECT id FROM booking_itineraries WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_itineraries WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"UPDATE invoices SET status='draft' WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM invoice_lines WHERE invoice_id IN (SELECT id FROM invoices WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM payment_receipts WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM payments WHERE invoice_id IN (SELECT id FROM invoices WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM invoices WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_items WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM bookings WHERE id=$1",bookingID)};if customerID!=""{_,_=db.Exec(ctx,"DELETE FROM customers WHERE id=$1",customerID)};if unitID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_unit_blocks WHERE fleet_unit_id=$1",unitID);_,_=db.Exec(ctx,"DELETE FROM fleet_units WHERE id=$1",unitID)};_,_=db.Exec(ctx,"DELETE FROM catalog_product_vehicle_models WHERE product_id=$1 AND vehicle_model_id=$2",productID,modelID);if productID!=""{_,_=db.Exec(ctx,"UPDATE catalog_products SET fleet_vehicle_model_id=NULL WHERE id=$1",productID)};if modelID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_vehicle_models WHERE id=$1",modelID)};if rateID!=""{_,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE id=$1",rateID)};if productID!=""{_,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID)};_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}()
 a:=&app{db:db};loc:=mustLocation("Asia/Makassar");today:=time.Now().In(loc);start:=time.Date(today.Year(),today.Month(),today.Day()+4,8,0,0,0,loc);end:=time.Date(today.Year(),today.Month(),today.Day()+5,0,0,0,0,loc)
 checkPublicAvailability:=func(want bool){t.Helper();local:=start.In(mustLocation("Asia/Makassar"));q:=url.Values{"start_date":[]string{local.Format("2006-01-02")},"end_date":[]string{local.Format("2006-01-02")}};request:=httptest.NewRequest(http.MethodGet,"/api/v1/fleet/availability?"+q.Encode(),nil).WithContext(ctx);response:=httptest.NewRecorder();a.publicFleetModelAvailability(response,request);if response.Code!=http.StatusOK{t.Fatalf("public availability=%d %s",response.Code,response.Body.String())};var out struct{Items []struct{ModelID string `json:"model_id"`;Available bool `json:"available"`} `json:"items"`};if err:=json.Unmarshal(response.Body.Bytes(),&out);err!=nil{t.Fatal(err)};found:=false;for _,item:=range out.Items{if item.ModelID==modelID{found=true;if item.Available!=want{t.Fatalf("public availability after admin booking: want available=%v, got %v; body=%s",want,item.Available,response.Body.String())}}};if !found{t.Fatalf("public availability omitted test model %s; body=%s",modelID,response.Body.String())}}
 checkLeadTime:=func(dayOffset int,wantAvailable bool,wantStatus string){t.Helper();localToday:=time.Now().In(mustLocation("Asia/Makassar"));target:=time.Date(localToday.Year(),localToday.Month(),localToday.Day()+dayOffset,0,0,0,0,mustLocation("Asia/Makassar"));date:=target.Format("2006-01-02");q:=url.Values{"start_date":[]string{date},"end_date":[]string{date}};request:=httptest.NewRequest(http.MethodGet,"/api/v1/fleet/availability?"+q.Encode(),nil).WithContext(ctx);response:=httptest.NewRecorder();a.publicFleetModelAvailability(response,request);if response.Code!=http.StatusOK{t.Fatalf("lead-time availability=%d %s",response.Code,response.Body.String())};var out struct{Items []struct{ModelID string `json:"model_id"`;Available bool `json:"available"`;AvailabilityStatus string `json:"availability_status"`;LeadTimeDays int `json:"lead_time_days"`} `json:"items"`};if err:=json.Unmarshal(response.Body.Bytes(),&out);err!=nil{t.Fatal(err)};for _,item:=range out.Items{if item.ModelID==modelID{if item.Available!=wantAvailable||item.AvailabilityStatus!=wantStatus||item.LeadTimeDays!=2{t.Fatalf("Reguler H-2 at offset %d: want available=%v status=%s lead_time_days=2; got available=%v status=%s lead_time_days=%d; body=%s",dayOffset,wantAvailable,wantStatus,item.Available,item.AvailabilityStatus,item.LeadTimeDays,response.Body.String())};return}};t.Fatalf("lead-time endpoint omitted test model %s",modelID)}
 checkLeadTime(0,false,"booking_window_not_open")
 checkLeadTime(1,false,"booking_window_not_open")
 checkLeadTime(2,true,"available")
 checkPublicAvailability(true)
 checkDateAvailability:=func(target time.Time,want bool){t.Helper();local:=target.In(loc);date:=local.Format("2006-01-02");q:=url.Values{"start_date":[]string{date},"end_date":[]string{date}};request:=httptest.NewRequest(http.MethodGet,"/api/v1/fleet/availability?"+q.Encode(),nil).WithContext(ctx);response:=httptest.NewRecorder();a.publicFleetModelAvailability(response,request);if response.Code!=http.StatusOK{t.Fatalf("public availability for %s=%d %s",date,response.Code,response.Body.String())};var out struct{Items []struct{ModelID string `json:"model_id"`;Available bool `json:"available"`} `json:"items"`};if err:=json.Unmarshal(response.Body.Bytes(),&out);err!=nil{t.Fatal(err)};for _,item:=range out.Items{if item.ModelID==modelID{if item.Available!=want{t.Fatalf("availability for %s: want %v got %v; body=%s",date,want,item.Available,response.Body.String())};return}};t.Fatalf("public availability omitted model %s for %s",modelID,date)}
 body:=fmt.Sprintf(`{"customer_name":"CI Availability Customer","customer_email":"ci-%s@example.test","source_channel":"admin","item":{"product_id":"%s","rate_id":"%s","starts_at":"%s","ends_at":"%s","passenger_count":3}}`,suffix,productID,rateID,start.Format(time.RFC3339),end.Format(time.RFC3339))
 req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(body));req.Header.Set("Idempotency-Key","ci-availability-key-"+suffix);req=req.WithContext(context.WithValue(ctx,sessionUserKey,actorID));rec:=httptest.NewRecorder();a.createBooking(rec,req)
 if rec.Code!=http.StatusCreated{t.Fatalf("create booking=%d %s",rec.Code,rec.Body.String())}
 var created struct{Booking struct{ID string `json:"id"`} `json:"booking"`};if err:=json.Unmarshal(rec.Body.Bytes(),&created);err!=nil{t.Fatal(err)};bookingID=created.Booking.ID
 // The public website's exact availability endpoint must reflect an admin-created
 // booking immediately after the booking transaction commits, without waiting for polling.
 checkPublicAvailability(false)
 if err:=db.QueryRow(ctx,"SELECT id::text FROM booking_items WHERE booking_id=$1",bookingID).Scan(&itemID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT customer_id::text FROM bookings WHERE id=$1",bookingID).Scan(&customerID);err!=nil{t.Fatal(err)}
 // An allocation ending exactly at midnight is exclusive: the following date
 // is free in the public calendar and must also be reservable by the website.
 checkDateAvailability(end,true)
 nextDayStart:=end.Add(8*time.Hour);nextDayEnd:=end.Add(18*time.Hour)
 nextDayTx,txErr:=db.Begin(ctx);if txErr!=nil{t.Fatal(txErr)}
 if err:=reserveCarRentalFleet(ctx,nextDayTx,productID,itemID,nextDayStart,nextDayEnd,3,true);err!=nil{nextDayTx.Rollback(ctx);t.Fatalf("website booking on the date immediately after an exclusive midnight end should be allowed: %v",err)}
 if err:=nextDayTx.Rollback(ctx);err!=nil{t.Fatal(err)}

 transition:=func(status,reason string){req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/status",strings.NewReader(fmt.Sprintf(`{"status":%q,"reason":%q}`,status,reason))).WithContext(context.WithValue(ctx,sessionUserKey,actorID));req.SetPathValue("id",bookingID);rr:=httptest.NewRecorder();a.changeBookingStatus(rr,req);if rr.Code!=http.StatusOK{t.Fatalf("transition to %s=%d %s",status,rr.Code,rr.Body.String())}}
 checkAvailability:=func(want string){q:=url.Values{"product_id":[]string{productID},"starts_at":[]string{start.Format(time.RFC3339)},"ends_at":[]string{end.Format(time.RFC3339)},"passenger_count":[]string{"3"}};req:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/availability?"+q.Encode(),nil).WithContext(ctx);rr:=httptest.NewRecorder();a.adminAvailability(rr,req);if rr.Code!=http.StatusOK{t.Fatalf("availability=%d %s",rr.Code,rr.Body.String())};var out struct{Status string `json:"status"`};if err:=json.Unmarshal(rr.Body.Bytes(),&out);err!=nil{t.Fatal(err)};if out.Status!=want{t.Fatalf("availability want %s got %s body=%s",want,out.Status,rr.Body.String())}}

 if err:=db.QueryRow(ctx,"SELECT id::text FROM booking_vehicle_allocations WHERE booking_item_id=$1 AND status='held'",itemID).Scan(&allocationID);err!=nil{t.Fatalf("checkout should reserve a real vehicle: %v",err)}
 checkAvailability("unavailable")
 transition("pending_confirmation","")
 transition("pending_payment","")
 var holdExpiry *time.Time
 if err:=db.QueryRow(ctx,"SELECT hold_expires_at FROM booking_vehicle_allocations WHERE id=$1",allocationID).Scan(&holdExpiry);err!=nil{t.Fatal(err)}
 if holdExpiry!=nil{t.Fatal("inquiry reservation must remain held until admin confirms or cancels")}
 transition("confirmed","")
 var confirmedStatus string
 if err:=db.QueryRow(ctx,"SELECT status FROM booking_vehicle_allocations WHERE id=$1",allocationID).Scan(&confirmedStatus);err!=nil{t.Fatal(err)}
 if confirmedStatus!="confirmed"{t.Fatalf("confirmed booking should confirm vehicle allocation, got %s",confirmedStatus)}
 var invoiceCount,itineraryCount,voucherCount int
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM invoices WHERE booking_id=$1 AND document_type='commercial_invoice' AND status='issued'",bookingID).Scan(&invoiceCount);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM booking_itineraries WHERE booking_id=$1",bookingID).Scan(&itineraryCount);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM service_vouchers WHERE booking_id=$1 AND status='pending_payment'",bookingID).Scan(&voucherCount);err!=nil{t.Fatal(err)}
 if invoiceCount!=1||itineraryCount!=1||voucherCount!=1{t.Fatalf("confirmation documents: invoice=%d itinerary=%d pending vouchers=%d; want 1 each",invoiceCount,itineraryCount,voucherCount)}
 repairReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/documents/issue",strings.NewReader("{}")).WithContext(context.WithValue(ctx,sessionUserKey,actorID));repairReq.SetPathValue("id",bookingID);repairRec:=httptest.NewRecorder();a.issueBookingDocuments(repairRec,repairReq)
 if repairRec.Code!=http.StatusOK{t.Fatalf("idempotent document repair=%d %s",repairRec.Code,repairRec.Body.String())}
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM invoices WHERE booking_id=$1 AND document_type='commercial_invoice' AND status='issued'",bookingID).Scan(&invoiceCount);err!=nil{t.Fatal(err)}
 if invoiceCount!=1{t.Fatalf("document repair must not duplicate invoice, got %d",invoiceCount)}
 transition("cancelled","Customer cancelled")
 var allocationStatus string;if err:=db.QueryRow(ctx,"SELECT status FROM booking_vehicle_allocations WHERE id=$1",allocationID).Scan(&allocationStatus);err!=nil{t.Fatal(err)};if allocationStatus!="released"{t.Fatalf("cancelled booking must release confirmed fleet allocation, got %s",allocationStatus)}
 var voucherStatus,itineraryStatus string
 if err:=db.QueryRow(ctx,"SELECT status FROM service_vouchers WHERE booking_id=$1",bookingID).Scan(&voucherStatus);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT status FROM booking_itineraries WHERE booking_id=$1",bookingID).Scan(&itineraryStatus);err!=nil{t.Fatal(err)}
 if voucherStatus!="void"||itineraryStatus!="void"{t.Fatalf("cancellation should void order documents: voucher=%s itinerary=%s",voucherStatus,itineraryStatus)}
 // Website checkout must reject an H-1 request, while an admin/offline
 // reservation may place it if the physical unit is genuinely free.
 nearStart:=time.Date(today.Year(),today.Month(),today.Day()+1,8,0,0,0,loc);nearEnd:=nearStart.Add(8*time.Hour)
 websiteTx,txErr:=db.Begin(ctx);if txErr!=nil{t.Fatal(txErr)}
 if err:=reserveCarRentalFleet(ctx,websiteTx,productID,itemID,nearStart,nearEnd,3,true);err==nil{websiteTx.Rollback(ctx);t.Fatal("website reservation must enforce the Reguler H-2 lead time")}
 if err:=websiteTx.Rollback(ctx);err!=nil{t.Fatal(err)}
 adminTx,txErr:=db.Begin(ctx);if txErr!=nil{t.Fatal(txErr)}
 if err:=reserveCarRentalFleet(ctx,adminTx,productID,itemID,nearStart,nearEnd,3,false);err!=nil{adminTx.Rollback(ctx);t.Fatalf("admin/offline reservation should bypass website H-2 when the unit is free: %v",err)}
 if err:=adminTx.Rollback(ctx);err!=nil{t.Fatal(err)}
 // A dashboard block must write to the same operational calendar that the
 // public website reads. Cancelling it must release the exact same date.
 blockStart:=time.Date(today.Year(),today.Month(),today.Day()+6,0,0,0,0,loc);blockEnd:=blockStart.AddDate(0,0,1)
 blockBody:=fmt.Sprintf(`{"starts_at":%q,"ends_at":%q,"reason":"maintenance","notes":"CI shared calendar block"}`,blockStart.Format(time.RFC3339),blockEnd.Format(time.RFC3339))
 blockReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/fleet/units/"+unitID+"/blocks",strings.NewReader(blockBody)).WithContext(context.WithValue(ctx,sessionUserKey,actorID));blockReq.SetPathValue("id",unitID);blockRec:=httptest.NewRecorder();a.createFleetBlock(blockRec,blockReq)
 if blockRec.Code!=http.StatusCreated{t.Fatalf("admin schedule block=%d %s",blockRec.Code,blockRec.Body.String())}
 var blockResult struct{ID string `json:"id"`};if err:=json.Unmarshal(blockRec.Body.Bytes(),&blockResult);err!=nil{t.Fatal(err)};if blockResult.ID==""{t.Fatal("admin schedule block returned no ID")}
 checkDateAvailability(blockStart,false)
 cancelBlockReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/fleet/units/"+unitID+"/blocks/"+blockResult.ID+"/cancel",strings.NewReader(`{}`)).WithContext(context.WithValue(ctx,sessionUserKey,actorID));cancelBlockReq.SetPathValue("id",unitID);cancelBlockReq.SetPathValue("block_id",blockResult.ID);cancelBlockRec:=httptest.NewRecorder();a.cancelFleetBlock(cancelBlockRec,cancelBlockReq)
 if cancelBlockRec.Code!=http.StatusOK{t.Fatalf("admin schedule block cancellation=%d %s",cancelBlockRec.Code,cancelBlockRec.Body.String())}
 checkDateAvailability(blockStart,true)


 checkAvailability("available")
}
