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
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatalf("connect test database: %v",err)};defer db.Close()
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
 var bookingID,itemID string
 t.Cleanup(func(){cleanupCtx,cleanupCancel:=context.WithTimeout(context.Background(),10*time.Second);defer cleanupCancel();_,_=db.Exec(cleanupCtx,"DELETE FROM customer_review_revisions WHERE review_id IN (SELECT id FROM customer_reviews WHERE customer_id=$1 OR customer_id=$2)",customerA,customerB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_reviews WHERE customer_id=$1 OR customer_id=$2",customerA,customerB);if bookingID!=""{_,_=db.Exec(cleanupCtx,"DELETE FROM booking_items WHERE booking_id=$1",bookingID);_,_=db.Exec(cleanupCtx,"DELETE FROM bookings WHERE id=$1",bookingID)};_,_=db.Exec(cleanupCtx,"DELETE FROM customer_cart_items WHERE cart_id IN (SELECT id FROM customer_carts WHERE account_id=$1 OR account_id=$2)",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_carts WHERE account_id=$1 OR account_id=$2",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM customer_accounts WHERE id=$1 OR id=$2",accountA,accountB);_,_=db.Exec(cleanupCtx,"DELETE FROM catalog_products WHERE id=$1",productID);_,_=db.Exec(cleanupCtx,"DELETE FROM customers WHERE id=$1 OR id=$2",customerA,customerB)})
 memberRequest:=func(method,path,accountID,body string)*http.Request{
  req:=httptest.NewRequest(method,path,strings.NewReader(body))
  return req.WithContext(context.WithValue(req.Context(),memberUserKey,accountID))
 }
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
 var payload map[string]any
 if err:=json.Unmarshal(reviewRec.Body.Bytes(),&payload);err!=nil||payload["status"]!="pending"{t.Fatalf("unexpected review response: %#v err=%v",payload,err)}
}
