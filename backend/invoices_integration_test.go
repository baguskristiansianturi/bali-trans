package main

import (
 "bytes"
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

func TestBookingInvoiceIssueAndManualPaymentLifecycle(t *testing.T){
 dsn:=os.Getenv("TEST_DATABASE_URL");if dsn==""{t.Skip("TEST_DATABASE_URL is not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),45*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatal(err)};defer db.Close();if err:=migrate(ctx,db);err!=nil{t.Fatal(err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 var actorID,productID,rateID,bookingID,customerID,itemID,invoiceID,memberAccountA,customerB,memberAccountB string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-invoice-"+suffix).Scan(&actorID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO catalog_products(product_type,slug,name,status) VALUES('one_day_tour',$1,'CI Invoice Rental','published') RETURNING id::text","ci-invoice-"+suffix).Scan(&productID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status) VALUES($1,'Per vehicle',500000,'IDR','per_vehicle','active') RETURNING id::text",productID).Scan(&rateID);err!=nil{t.Fatal(err)}
 defer func(){if invoiceID!=""{_,_=db.Exec(ctx,"ALTER TABLE invoices DISABLE TRIGGER invoices_protect_issued_fields");_,_=db.Exec(ctx,"ALTER TABLE invoice_lines DISABLE TRIGGER invoice_lines_protect_after_issue");_,_=db.Exec(ctx,"DELETE FROM payment_receipts WHERE invoice_id=$1",invoiceID);_,_=db.Exec(ctx,"DELETE FROM payments WHERE invoice_id=$1",invoiceID);_,_=db.Exec(ctx,"DELETE FROM invoice_lines WHERE invoice_id=$1",invoiceID);_,_=db.Exec(ctx,"DELETE FROM invoices WHERE id=$1",invoiceID);_,_=db.Exec(ctx,"ALTER TABLE invoice_lines ENABLE TRIGGER invoice_lines_protect_after_issue");_,_=db.Exec(ctx,"ALTER TABLE invoices ENABLE TRIGGER invoices_protect_issued_fields")};if bookingID!=""{_,_=db.Exec(ctx,"DELETE FROM booking_vehicle_allocations WHERE booking_item_id IN (SELECT id FROM booking_items WHERE booking_id=$1)",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_status_history WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM booking_items WHERE booking_id=$1",bookingID);_,_=db.Exec(ctx,"DELETE FROM bookings WHERE id=$1",bookingID)};if memberAccountA!=""{_,_=db.Exec(ctx,"DELETE FROM customer_accounts WHERE id=$1",memberAccountA)};if memberAccountB!=""{_,_=db.Exec(ctx,"DELETE FROM customer_accounts WHERE id=$1",memberAccountB)};if customerB!=""{_,_=db.Exec(ctx,"DELETE FROM customers WHERE id=$1",customerB)};if customerID!=""{_,_=db.Exec(ctx,"DELETE FROM customers WHERE id=$1",customerID)};if rateID!=""{_,_=db.Exec(ctx,"DELETE FROM pricing_rates WHERE id=$1",rateID)};if productID!=""{_,_=db.Exec(ctx,"DELETE FROM catalog_products WHERE id=$1",productID)};_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}()
 a:=&app{db:db};start:=time.Now().UTC().Add(96*time.Hour).Truncate(time.Minute);end:=start.Add(8*time.Hour)
 bookingBody:=fmt.Sprintf(`{"customer_name":"CI Invoice Customer","customer_email":"ci-%s@example.test","source_channel":"admin","item":{"product_id":"%s","rate_id":"%s","starts_at":"%s","ends_at":"%s","passenger_count":2}}`,suffix,productID,rateID,start.Format(time.RFC3339),end.Format(time.RFC3339))
 bookingReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings",strings.NewReader(bookingBody));bookingReq.Header.Set("Idempotency-Key","ci-invoice-booking-"+suffix);bookingReq=bookingReq.WithContext(context.WithValue(ctx,sessionUserKey,actorID));bookingRec:=httptest.NewRecorder();a.createBooking(bookingRec,bookingReq)
 if bookingRec.Code!=http.StatusCreated{t.Fatalf("create booking=%d %s",bookingRec.Code,bookingRec.Body.String())}
 var created struct{Booking struct{ID string `json:"id"`} `json:"booking"`};if err:=json.Unmarshal(bookingRec.Body.Bytes(),&created);err!=nil{t.Fatal(err)};bookingID=created.Booking.ID
 if err:=db.QueryRow(ctx,"SELECT customer_id::text FROM bookings WHERE id=$1",bookingID).Scan(&customerID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO customer_accounts(customer_id,email,password_hash) VALUES($1,$2,'integration-test-hash') RETURNING id::text",customerID,"ci-invoice-member-a-"+suffix+"@example.test").Scan(&memberAccountA);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO customers(full_name,email) VALUES('CI Invoice Other Member',$1) RETURNING id::text","ci-invoice-member-b-"+suffix+"@example.test").Scan(&customerB);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"INSERT INTO customer_accounts(customer_id,email,password_hash) VALUES($1,$2,'integration-test-hash') RETURNING id::text",customerB,"ci-invoice-member-b-"+suffix+"@example.test").Scan(&memberAccountB);err!=nil{t.Fatal(err)}

 if err:=db.QueryRow(ctx,"SELECT id::text FROM booking_items WHERE booking_id=$1",bookingID).Scan(&itemID);err!=nil{t.Fatal(err)}
 invoiceReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/bookings/"+bookingID+"/invoices",strings.NewReader(`{"document_type":"commercial_invoice","due_date":"2027-01-10","notes":"CI invoice test"}`)).WithContext(context.WithValue(ctx,sessionUserKey,actorID));invoiceReq.SetPathValue("id",bookingID);invoiceRec:=httptest.NewRecorder();a.createBookingInvoice(invoiceRec,invoiceReq)
 if invoiceRec.Code!=http.StatusCreated{t.Fatalf("create invoice=%d %s",invoiceRec.Code,invoiceRec.Body.String())}
 var draft struct{ID string `json:"id"`;Status string `json:"status"`;Total string `json:"total_amount"`;Lines []any `json:"lines"`};if err:=json.Unmarshal(invoiceRec.Body.Bytes(),&draft);err!=nil{t.Fatal(err)};invoiceID=draft.ID
 draftPDFReq:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/invoices/"+invoiceID+"/pdf",nil);draftPDFReq.SetPathValue("id",invoiceID);draftPDFRec:=httptest.NewRecorder();a.adminInvoicePDF(draftPDFRec,draftPDFReq)
 if draftPDFRec.Code!=http.StatusConflict{t.Fatalf("draft PDF must be blocked, got %d",draftPDFRec.Code)}

 if draft.Status!="draft"||draft.Total!="500000.00"||len(draft.Lines)!=1{t.Fatalf("draft invoice snapshot wrong: %+v",draft)}
 issueReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/invoices/"+invoiceID+"/issue",strings.NewReader(`{"issue_date":"2026-12-26","due_date":"2027-01-10"}`)).WithContext(context.WithValue(ctx,sessionUserKey,actorID));issueReq.SetPathValue("id",invoiceID);issueRec:=httptest.NewRecorder();a.issueInvoice(issueRec,issueReq)
 if issueRec.Code!=http.StatusOK{t.Fatalf("issue invoice=%d %s",issueRec.Code,issueRec.Body.String())}
 var issued struct{InvoiceNumber string `json:"invoice_number"`;Status string `json:"status"`;Balance string `json:"balance_due"`};if err:=json.Unmarshal(issueRec.Body.Bytes(),&issued);err!=nil{t.Fatal(err)}
 if issued.Status!="issued"||!strings.HasPrefix(issued.InvoiceNumber,"INV-202612-")||issued.Balance!="500000.00"{t.Fatalf("issued invoice state wrong: %+v",issued)}
 pdfReq:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/invoices/"+invoiceID+"/pdf",nil);pdfReq.SetPathValue("id",invoiceID);pdfRec:=httptest.NewRecorder();a.adminInvoicePDF(pdfRec,pdfReq)
 if pdfRec.Code!=http.StatusOK||pdfRec.Header().Get("Content-Type")!="application/pdf"||!strings.HasPrefix(pdfRec.Body.String(),"%PDF-1.4"){t.Fatalf("issued admin PDF invalid: status=%d content-type=%s",pdfRec.Code,pdfRec.Header().Get("Content-Type"))}
 if !strings.Contains(pdfRec.Body.String(),"BALI TRANS")||!strings.Contains(pdfRec.Body.String(),issued.InvoiceNumber){t.Fatal("admin PDF is missing invoice identity")}
 // Verify the same issued invoice is visible to its owner, and invisible to another member.
 memberReq:=func(method,path,accountID string)*http.Request{return httptest.NewRequest(method,path,nil).WithContext(context.WithValue(ctx,memberUserKey,accountID))}
 listReq:=memberReq(http.MethodGet,"/api/v1/member/invoices",memberAccountA);listRec:=httptest.NewRecorder();a.memberInvoices(listRec,listReq)
 if listRec.Code!=http.StatusOK||!strings.Contains(listRec.Body.String(),issued.InvoiceNumber){t.Fatalf("own member invoice list failed: %d %s",listRec.Code,listRec.Body.String())}
 detailMemberReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID,memberAccountA);detailMemberReq.SetPathValue("id",invoiceID);detailMemberRec:=httptest.NewRecorder();a.memberInvoices(detailMemberRec,detailMemberReq)
 if detailMemberRec.Code!=http.StatusOK||!strings.Contains(detailMemberRec.Body.String(),issued.InvoiceNumber){t.Fatalf("own member invoice detail failed: %d %s",detailMemberRec.Code,detailMemberRec.Body.String())}
 memberPDFReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID+"/pdf",memberAccountA);memberPDFReq.SetPathValue("id",invoiceID);memberPDFRec:=httptest.NewRecorder();a.memberInvoicePDF(memberPDFRec,memberPDFReq)
 if memberPDFRec.Code!=http.StatusOK||memberPDFRec.Header().Get("Cache-Control")!="private, no-store"||!strings.HasPrefix(memberPDFRec.Body.String(),"%PDF-1.4"){t.Fatalf("own member PDF failed: status=%d cache=%s",memberPDFRec.Code,memberPDFRec.Header().Get("Cache-Control"))}
 foreignDetailReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID,memberAccountB);foreignDetailReq.SetPathValue("id",invoiceID);foreignDetailRec:=httptest.NewRecorder();a.memberInvoices(foreignDetailRec,foreignDetailReq)
 if foreignDetailRec.Code!=http.StatusNotFound{t.Fatalf("foreign member invoice detail must be hidden, got %d",foreignDetailRec.Code)}
 foreignPDFReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID+"/pdf",memberAccountB);foreignPDFReq.SetPathValue("id",invoiceID);foreignPDFRec:=httptest.NewRecorder();a.memberInvoicePDF(foreignPDFRec,foreignPDFReq)
 if foreignPDFRec.Code!=http.StatusNotFound{t.Fatalf("foreign member invoice PDF must be hidden, got %d",foreignPDFRec.Code)}


 if _,err:=db.Exec(ctx,"UPDATE invoice_lines SET description='tampered' WHERE invoice_id=$1",invoiceID);err==nil{t.Fatal("issued invoice lines must be immutable")}
 if _,err:=db.Exec(ctx,"UPDATE invoices SET notes='tampered' WHERE id=$1",invoiceID);err==nil{t.Fatal("issued invoice financial/document fields must be immutable")}
 record:=func(key,amount string,wantStatus int)map[string]any{body:=fmt.Sprintf(`{"amount":%q,"payment_method":"bank_transfer","reference":"CI-%s"}`,amount,key);req:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/invoices/"+invoiceID+"/payments",strings.NewReader(body)).WithContext(context.WithValue(ctx,sessionUserKey,actorID));req.SetPathValue("id",invoiceID);req.Header.Set("Idempotency-Key",key);rec:=httptest.NewRecorder();a.recordManualPayment(rec,req);if rec.Code!=wantStatus{t.Fatalf("payment %s status=%d body=%s",key,rec.Code,rec.Body.String())};var out map[string]any;if err:=json.Unmarshal(rec.Body.Bytes(),&out);err!=nil{t.Fatal(err)};return out}
 first:=record("ci-invoice-payment-1-"+suffix,"200000",http.StatusCreated);if first["invoice_status"]!="partially_paid"{t.Fatalf("partial payment state: %+v",first)}
 replay:=record("ci-invoice-payment-1-"+suffix,"200000",http.StatusOK);if replay["idempotent_replay"]!=true{t.Fatalf("idempotent payment replay failed: %+v",replay)}
 second:=record("ci-invoice-payment-2-"+suffix,"300000",http.StatusCreated);if second["invoice_status"]!="paid"{t.Fatalf("final payment state: %+v",second)}
 record("ci-invoice-payment-3-"+suffix,"1",http.StatusConflict)
 detailReq:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/invoices/"+invoiceID,nil);detailReq.SetPathValue("id",invoiceID);detailRec:=httptest.NewRecorder();a.getInvoice(detailRec,detailReq);if detailRec.Code!=http.StatusOK{t.Fatalf("get invoice=%d %s",detailRec.Code,detailRec.Body.String())}
 var detail struct{Status string `json:"status"`;Paid string `json:"amount_paid"`;Balance string `json:"balance_due"`;Payments []any `json:"payments"`};if err:=json.Unmarshal(detailRec.Body.Bytes(),&detail);err!=nil{t.Fatal(err)}
 if detail.Status!="paid"||detail.Paid!="500000.00"||detail.Balance!="0.00"||len(detail.Payments)!=2{t.Fatalf("final invoice ledger incorrect: %+v",detail)}
 finalMemberReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID,memberAccountA);finalMemberReq.SetPathValue("id",invoiceID);finalMemberRec:=httptest.NewRecorder();a.memberInvoices(finalMemberRec,finalMemberReq)
 if finalMemberRec.Code!=http.StatusOK||!strings.Contains(finalMemberRec.Body.String(),"\"status\":\"paid\"")||!strings.Contains(finalMemberRec.Body.String(),"\"balance_due\":\"0.00\""){t.Fatalf("member final invoice state not synchronized: %d %s",finalMemberRec.Code,finalMemberRec.Body.String())}
 finalPDFReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID+"/pdf",memberAccountA);finalPDFReq.SetPathValue("id",invoiceID);finalPDFRec:=httptest.NewRecorder();a.memberInvoicePDF(finalPDFRec,finalPDFReq);if finalPDFRec.Code!=http.StatusOK||!bytes.Contains(finalPDFRec.Body.Bytes(),[]byte("INVOICE")){t.Fatalf("member invoice PDF must remain an invoice after payment: %d",finalPDFRec.Code)}
 adminReceiptsReq:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/invoices/"+invoiceID+"/receipts",nil);adminReceiptsReq.SetPathValue("id",invoiceID);adminReceiptsRec:=httptest.NewRecorder();a.adminInvoiceReceipts(adminReceiptsRec,adminReceiptsReq)
 var receipts struct{Items []struct{ID string `json:"id"`;Number string `json:"receipt_number"`} `json:"items"`};if adminReceiptsRec.Code!=http.StatusOK||json.Unmarshal(adminReceiptsRec.Body.Bytes(),&receipts)!=nil||len(receipts.Items)!=2{t.Fatalf("admin must see one receipt per payment: %d %s",adminReceiptsRec.Code,adminReceiptsRec.Body.String())}
 if first["receipt_number"]==second["receipt_number"]||first["receipt_id"]==second["receipt_id"]{t.Fatal("DP and settlement must have distinct receipt identities")}
 memberReceiptsReq:=memberReq(http.MethodGet,"/api/v1/member/invoices/"+invoiceID+"/receipts",memberAccountA);memberReceiptsReq.SetPathValue("id",invoiceID);memberReceiptsRec:=httptest.NewRecorder();a.memberInvoiceReceipts(memberReceiptsRec,memberReceiptsReq)
 if memberReceiptsRec.Code!=http.StatusOK||!bytes.Contains(memberReceiptsRec.Body.Bytes(),[]byte("RCT-")){t.Fatalf("invoice owner must see receipt list: %d %s",memberReceiptsRec.Code,memberReceiptsRec.Body.String())}
 receiptPDFReq:=httptest.NewRequest(http.MethodGet,"/api/v1/admin/receipts/"+receipts.Items[0].ID+"/pdf",nil);receiptPDFReq.SetPathValue("id",receipts.Items[0].ID);receiptPDFRec:=httptest.NewRecorder();a.adminReceiptPDF(receiptPDFRec,receiptPDFReq)
 if receiptPDFRec.Code!=http.StatusOK||!bytes.Contains(receiptPDFRec.Body.Bytes(),[]byte("KUITANSI PEMBAYARAN")){t.Fatalf("admin receipt PDF must be a distinct receipt: %d",receiptPDFRec.Code)}
 memberReceiptPDFReq:=memberReq(http.MethodGet,"/api/v1/member/receipts/"+receipts.Items[0].ID+"/pdf",memberAccountA);memberReceiptPDFReq.SetPathValue("id",receipts.Items[0].ID);memberReceiptPDFRec:=httptest.NewRecorder();a.memberReceiptPDF(memberReceiptPDFRec,memberReceiptPDFReq)
 if memberReceiptPDFRec.Code!=http.StatusOK||!bytes.Contains(memberReceiptPDFRec.Body.Bytes(),[]byte("KUITANSI PEMBAYARAN")){t.Fatalf("member receipt PDF must be accessible to owner: %d",memberReceiptPDFRec.Code)}
 foreignReceiptPDFReq:=memberReq(http.MethodGet,"/api/v1/member/receipts/"+receipts.Items[0].ID+"/pdf",memberAccountB);foreignReceiptPDFReq.SetPathValue("id",receipts.Items[0].ID);foreignReceiptPDFRec:=httptest.NewRecorder();a.memberReceiptPDF(foreignReceiptPDFRec,foreignReceiptPDFReq)
 if foreignReceiptPDFRec.Code!=http.StatusNotFound{t.Fatalf("foreign member must not access receipt PDF, got %d",foreignReceiptPDFRec.Code)}

}
