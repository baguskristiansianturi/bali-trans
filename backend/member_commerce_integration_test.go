package main

import (
 "context"
 "encoding/json"
 "net/http"
 "net/http/httptest"
 "os"
 "strings"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

func TestMemberCartAndReviewOwnership(t *testing.T) {
 dsn:=os.Getenv("TEST_DATABASE_URL");if dsn==""{t.Skip("TEST_DATABASE_URL is not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatalf("connect test database: %v",err)};t.Cleanup(func(){db.Close()})
 if err:=migrate(ctx,db);err!=nil{t.Fatalf("apply migrations: %v",err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 createMember:=func(label string)(string,string){
  var customerID,accountID string
  email:=label+"-"+suffix+"@example.test"
  if err:=db.QueryRow(ctx,`INSERT INTO customers(full_name,email,preferred_language) VALUES($1,$2,'id') RETURNING id::text`,label,email).Scan(&customerID);err!=nil{t.Fatalf("create customer: %v",err)}
  if err:=db.QueryRow(ctx,`INSERT INTO customer_accounts(customer_id,email,password_hash) VALUES($1,$2,'integration-test-hash') RETURNING id::text`,customerID,email).Scan(&accountID);err!=nil{t.Fatalf("create member account: %v",err)}
  return customerID,accountID
 }
 customerA,accountA:=createMember("Member A")
 customerB,accountB:=createMember("Member B")
 var productID,slug string
 slug="member-ci-product-"+suffix
 if err:=db.QueryRow(ctx,`INSERT INTO catalog_products(product_type,slug,name,status) VALUES('one_day_tour',$1,'Member CI Product','published') RETURNING id::text`,slug).Scan(&productID);err!=nil{t.Fatalf("create published product: %v",err)}
 app:=&app{db:db}
 var bookingID,itemID,adminID string
 t.Cleanup(func(){cleanupCtx,cleanupCancel:=context.WithTimeout(context.Background(),10*time.Second);defer cleanupCancel();_,_=db.Exec(cleanupCtx,"DELETE FROM customer_review_revisions WHERE review_id IN (SELECT id FROM customer_reviews WHERE customer_id=$1 OR customer_id=$2)",customerA,customerB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_reviews WHERE customer_id=$1 OR customer_id=$2",customerA,customerB);_,_=db.Exec(cleanupCtx,"DELETE FROM booking_status_history WHERE booking_id IN (SELECT id FROM bookings WHERE customer_id=$1 OR customer_id=$2)",customerA,customerB);_,_=db.Exec(cleanupCtx,"DELETE FROM booking_items WHERE booking_id IN (SELECT id FROM bookings WHERE customer_id=$1 OR customer_id=$2)",customerA,customerB);_,_=db.Exec(cleanupCtx,"DELETE FROM bookings WHERE customer_id=$1 OR customer_id=$2",customerA,customerB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_itinerary_items WHERE itinerary_id IN (SELECT id FROM customer_itineraries WHERE account_id=$1 OR account_id=$2)",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_itineraries WHERE account_id=$1 OR account_id=$2",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_wishlist_items WHERE account_id=$1 OR account_id=$2",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_cart_items WHERE cart_id IN (SELECT id FROM customer_carts WHERE account_id=$1 OR account_id=$2)",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_carts WHERE account_id=$1 OR account_id=$2",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_accounts WHERE id=$1 OR id=$2",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM pricing_rates WHERE product_id=$1",productID);_,_=db.Exec(cleanupCtx,"DELETE FROM catalog_products WHERE id=$1",productID);if adminID!=""{_,_=db.Exec(cleanupCtx,"DELETE FROM admin_users WHERE id=$1",adminID)};_,_=db.Exec(cleanupCtx,"DELETE FROM customers WHERE id=$1 OR id=$2",customerA,customerB)})
 memberRequest:=func(method,path,accountID,body string)*http.Request{
  req:=httptest.NewRequest(method,path,strings.NewReader(body))
  return req.WithContext(context.WithValue(req.Context(),memberUserKey,accountID))
 }

 profileReq:=memberRequest(http.MethodPut,"/api/v1/member/me",accountA,`{"full_name":"Member A Updated","phone":"+628123456789","country_code":"ID","preferred_language":"en"}`)
 profileRec:=httptest.NewRecorder();app.memberMe(profileRec,profileReq)
 if profileRec.Code!=http.StatusOK{t.Fatalf("member profile update status=%d body=%s",profileRec.Code,profileRec.Body.String())}
 var savedName,savedLanguage string
 if err:=db.QueryRow(ctx,"SELECT full_name,preferred_language FROM customers WHERE id=$1",customerA).Scan(&savedName,&savedLanguage);err!=nil||savedName!="Member A Updated"||savedLanguage!="en"{t.Fatalf("member profile update did not persist: %q %q err=%v",savedName,savedLanguage,err)}
 cartReq:=memberRequest(http.MethodPost,"/api/v1/member/cart",accountA,`{"item_type":"product","item_ref":"`+slug+`","quantity":2}`)
 cartRec:=httptest.NewRecorder();app.memberCart(cartRec,cartReq)
 if cartRec.Code!=http.StatusCreated{t.Fatalf("member cart add status=%d body=%s",cartRec.Code,cartRec.Body.String())}
 var cartItemID string
 if err:=db.QueryRow(ctx,`SELECT ci.id::text FROM customer_cart_items ci JOIN customer_carts c ON c.id=ci.cart_id WHERE c.account_id=$1`,accountA).Scan(&cartItemID);err!=nil{t.Fatalf("read member cart item: %v",err)}
 deleteReq:=memberRequest(http.MethodDelete,"/api/v1/member/cart/"+cartItemID,accountB,"")
 deleteReq.SetPathValue("id",cartItemID)
 deleteRec:=httptest.NewRecorder();app.memberCart(deleteRec,deleteReq)
 if deleteRec.Code!=http.StatusNotFound{t.Fatalf("another member must not delete cart item, status=%d body=%s",deleteRec.Code,deleteRec.Body.String())}
 var remaining int
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM customer_cart_items WHERE id=$1",cartItemID).Scan(&remaining);err!=nil||remaining!=1{t.Fatalf("foreign cart item should remain, count=%d err=%v",remaining,err)}
 wishlistReq:=memberRequest(http.MethodPost,"/api/v1/member/wishlist",accountA,`{"item_type":"product","item_ref":"`+slug+`","title":"Member CI Product"}`)
 wishlistRec:=httptest.NewRecorder();app.memberWishlist(wishlistRec,wishlistReq)
 if wishlistRec.Code!=http.StatusCreated{t.Fatalf("member wishlist add status=%d body=%s",wishlistRec.Code,wishlistRec.Body.String())}
 var wishlistID string
 if err:=db.QueryRow(ctx,"SELECT id::text FROM customer_wishlist_items WHERE account_id=$1 AND item_ref=$2",accountA,slug).Scan(&wishlistID);err!=nil{t.Fatalf("read wishlist item: %v",err)}
 foreignWishlistReq:=memberRequest(http.MethodDelete,"/api/v1/member/wishlist/"+wishlistID,accountB,"");foreignWishlistReq.SetPathValue("id",wishlistID)
 foreignWishlistRec:=httptest.NewRecorder();app.memberWishlist(foreignWishlistRec,foreignWishlistReq)
 if foreignWishlistRec.Code!=http.StatusNotFound{t.Fatalf("another member must not delete wishlist item, status=%d body=%s",foreignWishlistRec.Code,foreignWishlistRec.Body.String())}
 planReq:=memberRequest(http.MethodPost,"/api/v1/member/itineraries",accountA,`{"name":"Member CI Holiday Plan","party_size":2,"currency":"IDR","budget_amount":2500000,"timezone":"Asia/Makassar"}`)
 planRec:=httptest.NewRecorder();app.memberItineraries(planRec,planReq)
 if planRec.Code!=http.StatusCreated{t.Fatalf("member itinerary create status=%d body=%s",planRec.Code,planRec.Body.String())}
 var planPayload map[string]string;if err:=json.Unmarshal(planRec.Body.Bytes(),&planPayload);err!=nil||planPayload["id"]==""{t.Fatalf("itinerary response missing id: %#v err=%v",planPayload,err)}
 planID:=planPayload["id"]
 agendaReq:=memberRequest(http.MethodPost,"/api/v1/member/itineraries/"+planID+"/items",accountA,`{"item_type":"product","item_ref":"`+slug+`","title":"Member CI Product","location":"Bedugul","estimated_cost":125000,"currency":"IDR","duration_minutes":90}`)
 agendaReq.SetPathValue("id",planID);agendaRec:=httptest.NewRecorder();app.memberItineraryItems(agendaRec,agendaReq)
 if agendaRec.Code!=http.StatusCreated{t.Fatalf("member itinerary item create status=%d body=%s",agendaRec.Code,agendaRec.Body.String())}
 var agendaRef string;if err:=db.QueryRow(ctx,"SELECT item_ref FROM customer_itinerary_items WHERE itinerary_id=$1",planID).Scan(&agendaRef);err!=nil||agendaRef!=slug{t.Fatalf("wishlist product reference must be preserved in itinerary, ref=%q err=%v",agendaRef,err)}
 var agendaID string;if err:=db.QueryRow(ctx,"SELECT id::text FROM customer_itinerary_items WHERE itinerary_id=$1",planID).Scan(&agendaID);err!=nil{t.Fatalf("read itinerary item: %v",err)}
 updateAgenda:=memberRequest(http.MethodPut,"/api/v1/member/itineraries/"+planID+"/items/"+agendaID,accountA,`{"day_date":"2026-12-28","starts_at":"10:00","ends_at":"11:30","item_type":"product","item_ref":"`+slug+`","title":"Moved Member CI Product","location":"Ubud","estimated_cost":150000,"currency":"IDR","duration_minutes":90,"sort_order":2}`)
 updateAgenda.SetPathValue("id",planID);updateAgenda.SetPathValue("item_id",agendaID);updateAgendaRec:=httptest.NewRecorder();app.memberItineraryItems(updateAgendaRec,updateAgenda)
 if updateAgendaRec.Code!=http.StatusOK{t.Fatalf("member itinerary update status=%d body=%s",updateAgendaRec.Code,updateAgendaRec.Body.String())}
 var movedTitle,movedDay string;var movedOrder int
 if err:=db.QueryRow(ctx,"SELECT title,day_date::text,sort_order FROM customer_itinerary_items WHERE id=$1",agendaID).Scan(&movedTitle,&movedDay,&movedOrder);err!=nil||movedTitle!="Moved Member CI Product"||movedDay!="2026-12-28"||movedOrder!=2{t.Fatalf("itinerary edit/reorder did not persist: %q %q %d err=%v",movedTitle,movedDay,movedOrder,err)}
 foreignAgenda:=memberRequest(http.MethodPut,"/api/v1/member/itineraries/"+planID+"/items/"+agendaID,accountB,`{"item_type":"product","title":"Foreign update"}`)
 foreignAgenda.SetPathValue("id",planID);foreignAgenda.SetPathValue("item_id",agendaID);foreignAgendaRec:=httptest.NewRecorder();app.memberItineraryItems(foreignAgendaRec,foreignAgenda)
 if foreignAgendaRec.Code!=http.StatusNotFound{t.Fatalf("another member must not edit itinerary item, status=%d",foreignAgendaRec.Code)}
 planUpdate:=memberRequest(http.MethodPut,"/api/v1/member/itineraries/"+planID,accountA,`{"name":"Member CI Updated Plan","arrival_at":"2026-12-27T09:00:00+08:00","arrival_place":"DPS","departure_at":"2026-12-30T18:00:00+08:00","departure_place":"DPS","party_size":3,"currency":"IDR","budget_amount":3000000,"timezone":"Asia/Makassar","notes":"Updated plan"}`)
 planUpdate.SetPathValue("id",planID);planUpdateRec:=httptest.NewRecorder();app.memberItinerary(planUpdateRec,planUpdate)
 if planUpdateRec.Code!=http.StatusOK{t.Fatalf("member itinerary plan update status=%d body=%s",planUpdateRec.Code,planUpdateRec.Body.String())}
 foreignPlan:=memberRequest(http.MethodPut,"/api/v1/member/itineraries/"+planID,accountB,`{"name":"Foreign plan","party_size":2,"currency":"IDR","budget_amount":0,"timezone":"Asia/Makassar"}`)
 foreignPlan.SetPathValue("id",planID);foreignPlanRec:=httptest.NewRecorder();app.memberItinerary(foreignPlanRec,foreignPlan)
 if foreignPlanRec.Code!=http.StatusNotFound{t.Fatalf("another member must not update itinerary plan, status=%d",foreignPlanRec.Code)}
 if err:=db.QueryRow(ctx,"SELECT name,party_size FROM customer_itineraries WHERE id=$1",planID).Scan(&movedTitle,&movedOrder);err!=nil||movedTitle!="Member CI Updated Plan"||movedOrder!=3{t.Fatalf("itinerary plan update not persisted: %q %d err=%v",movedTitle,movedOrder,err)}



 start:=time.Now().UTC().Add(-72*time.Hour);end:=start.Add(6*time.Hour)
 if err:=db.QueryRow(ctx,`INSERT INTO bookings(booking_code,status,customer_id,customer_name,source_channel,service_timezone) VALUES($1,'completed',$2,'Member A','website','Asia/Makassar') RETURNING id::text`,"CI-MEMBER-"+suffix,customerA).Scan(&bookingID);err!=nil{t.Fatalf("create completed booking: %v",err)}
 if err:=db.QueryRow(ctx,`INSERT INTO booking_items(booking_id,product_id,starts_at,ends_at,passenger_count) VALUES($1,$2,$3,$4,2) RETURNING id::text`,bookingID,productID,start,end).Scan(&itemID);err!=nil{t.Fatalf("create completed booking item: %v",err)}
 reviewBody:=`{"booking_id":"`+bookingID+`","booking_item_id":"`+itemID+`","rating":5,"title":"Pengalaman menyenangkan","body":"Layanan berjalan baik dan perjalanan terasa nyaman."}`
 reviewReq:=memberRequest(http.MethodPost,"/api/v1/member/reviews",accountA,reviewBody)
 reviewRec:=httptest.NewRecorder();app.memberReviews(reviewRec,reviewReq)
 if reviewRec.Code!=http.StatusCreated{t.Fatalf("eligible member review status=%d body=%s",reviewRec.Code,reviewRec.Body.String())}
 var status string
 if err:=db.QueryRow(ctx,"SELECT status FROM customer_reviews WHERE booking_item_id=$1",itemID).Scan(&status);err!=nil||status!="pending"{t.Fatalf("new review should enter moderation, status=%q err=%v",status,err)}
 foreignReq:=memberRequest(http.MethodPost,"/api/v1/member/reviews",accountB,reviewBody)
 foreignRec:=httptest.NewRecorder();app.memberReviews(foreignRec,foreignReq)
 if foreignRec.Code!=http.StatusConflict{t.Fatalf("another member must not review a booking they do not own, status=%d body=%s",foreignRec.Code,foreignRec.Body.String())}
 var reviewCount int
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM customer_reviews WHERE booking_item_id=$1",itemID).Scan(&reviewCount);err!=nil||reviewCount!=1{t.Fatalf("review uniqueness must be preserved, count=%d err=%v",reviewCount,err)}
 var rateID string
 if err:=db.QueryRow(ctx,`INSERT INTO pricing_rates(product_id,label,amount,rate_unit,status) VALUES($1,'Member CI rate',125000,'per_person','active') RETURNING id::text`,productID).Scan(&rateID);err!=nil{t.Fatalf("create active member rate: %v",err)}
 bookingStart:=time.Now().UTC().Add(96*time.Hour).Truncate(time.Second);bookingEnd:=bookingStart.Add(4*time.Hour)
 bookingBody:=`{"payment_method":"pay_on_arrival","service_timezone":"Asia/Makassar","item":{"product_id":"`+productID+`","rate_id":"`+rateID+`","starts_at":"`+bookingStart.Format(time.RFC3339)+`","ends_at":"`+bookingEnd.Format(time.RFC3339)+`","passenger_count":2}}`
 bookingReq:=memberRequest(http.MethodPost,"/api/v1/member/bookings",accountA,bookingBody);bookingReq.Header.Set("Idempotency-Key","member-ci-booking-"+suffix)
 bookingRec:=httptest.NewRecorder();app.memberBookings(bookingRec,bookingReq)
 if bookingRec.Code!=http.StatusCreated{t.Fatalf("member booking create status=%d body=%s",bookingRec.Code,bookingRec.Body.String())}
 var bookingPayload map[string]any
 if err:=json.Unmarshal(bookingRec.Body.Bytes(),&bookingPayload);err!=nil{t.Fatalf("decode member booking: %v",err)}
 bookingInfo,ok:=bookingPayload["booking"].(map[string]any);if !ok{t.Fatalf("booking response missing record: %#v",bookingPayload)}
 createdBookingID,_:=bookingInfo["id"].(string);if createdBookingID==""{t.Fatalf("booking response missing id: %#v",bookingInfo)}
 var method,paymentStatus string
 if err:=db.QueryRow(ctx,"SELECT payment_method,payment_status FROM bookings WHERE id=$1",createdBookingID).Scan(&method,&paymentStatus);err!=nil||method!="pay_on_arrival"||paymentStatus!="unpaid"{t.Fatalf("member booking payment state incorrect: method=%q status=%q err=%v",method,paymentStatus,err)}
 listReq:=memberRequest(http.MethodGet,"/api/v1/member/bookings",accountA,"")
 listRec:=httptest.NewRecorder();app.memberBookings(listRec,listReq)
 if listRec.Code!=http.StatusOK||!strings.Contains(listRec.Body.String(),createdBookingID){t.Fatalf("member booking list missing owned booking: status=%d body=%s",listRec.Code,listRec.Body.String())}
 foreignListReq:=memberRequest(http.MethodGet,"/api/v1/member/bookings",accountB,"")
 foreignListRec:=httptest.NewRecorder();app.memberBookings(foreignListRec,foreignListReq)
 if foreignListRec.Code!=http.StatusOK||strings.Contains(foreignListRec.Body.String(),createdBookingID){t.Fatalf("another member must not see booking: status=%d body=%s",foreignListRec.Code,foreignListRec.Body.String())}
 detailReq:=memberRequest(http.MethodGet,"/api/v1/member/bookings/"+createdBookingID,accountB,"");detailReq.SetPathValue("id",createdBookingID)
 detailRec:=httptest.NewRecorder();app.memberBookingDetail(detailRec,detailReq)
 if detailRec.Code!=http.StatusNotFound{t.Fatalf("another member must not read booking detail, status=%d body=%s",detailRec.Code,detailRec.Body.String())}
 lockedBody:=strings.Replace(bookingBody,"pay_on_arrival","bank_transfer",1)
 lockedReq:=memberRequest(http.MethodPost,"/api/v1/member/bookings",accountA,lockedBody);lockedReq.Header.Set("Idempotency-Key","member-ci-locked-"+suffix)
 lockedRec:=httptest.NewRecorder();app.memberBookings(lockedRec,lockedReq)
 if lockedRec.Code!=http.StatusBadRequest{t.Fatalf("locked payment method must be rejected, status=%d body=%s",lockedRec.Code,lockedRec.Body.String())}
 var payload map[string]any
 if err:=json.Unmarshal(reviewRec.Body.Bytes(),&payload);err!=nil||payload["status"]!="pending"{t.Fatalf("unexpected review response: %#v err=%v",payload,err)}
 reviewID,_:=payload["id"].(string);if reviewID==""{t.Fatalf("review response missing id: %#v",payload)}
 editReq:=memberRequest(http.MethodPut,"/api/v1/member/reviews/"+reviewID,accountA,`{"rating":4,"title":"Pengalaman diperbarui","body":"Layanan tetap berjalan baik setelah saya memperbarui ulasan ini."}`);editReq.SetPathValue("id",reviewID)
 editRec:=httptest.NewRecorder();app.memberReviewUpdate(editRec,editReq)
 if editRec.Code!=http.StatusOK{t.Fatalf("member review edit status=%d body=%s",editRec.Code,editRec.Body.String())}
 var editedStatus string;var revisionCount int
 if err:=db.QueryRow(ctx,"SELECT status FROM customer_reviews WHERE id=$1",reviewID).Scan(&editedStatus);err!=nil||editedStatus!="pending"{t.Fatalf("edited review should return to moderation, status=%q err=%v",editedStatus,err)}
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM customer_review_revisions WHERE review_id=$1",reviewID).Scan(&revisionCount);err!=nil||revisionCount!=2{t.Fatalf("review edit must preserve revision snapshot, revisions=%d err=%v",revisionCount,err)}
 if err:=db.QueryRow(ctx,`INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-test-hash') RETURNING id::text`,"ci-review-moderator-"+suffix).Scan(&adminID);err!=nil{t.Fatalf("create moderation admin: %v",err)}
 moderateReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/reviews/"+reviewID,strings.NewReader(`{"status":"published","moderator_note":"Approved by integration test","admin_response":"Terima kasih atas ulasannya."}`))
 moderateReq=moderateReq.WithContext(context.WithValue(moderateReq.Context(),sessionUserKey,adminID));moderateReq.SetPathValue("id",reviewID)
 moderateRec:=httptest.NewRecorder();app.adminReviewModerate(moderateRec,moderateReq)
 if moderateRec.Code!=http.StatusOK{t.Fatalf("admin review moderation status=%d body=%s",moderateRec.Code,moderateRec.Body.String())}
 if err:=db.QueryRow(ctx,"SELECT status FROM customer_reviews WHERE id=$1",reviewID).Scan(&editedStatus);err!=nil||editedStatus!="published"{t.Fatalf("admin moderation should publish review, status=%q err=%v",editedStatus,err)}
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM customer_review_revisions WHERE review_id=$1",reviewID).Scan(&revisionCount);err!=nil||revisionCount!=3{t.Fatalf("moderation must preserve revision snapshot, revisions=%d err=%v",revisionCount,err)}
}
