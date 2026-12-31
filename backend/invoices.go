package main

import (
 "bytes"
 "context"
 "encoding/json"
 "errors"
 "fmt"
 "net/http"
 "strconv"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
)

func invoiceDetail(ctx context.Context,db interface{QueryRow(context.Context,string,...any) pgx.Row;Query(context.Context,string,...any)(pgx.Rows,error)},id string)(map[string]any,error){
 var invoice map[string]any
 var invoiceID,number,docType,status,currency,subtotal,discount,tax,total,paid,balance,created string
 var bookingID,customerID,issueDate,dueDate,issuedAt,notes *string
 var billTo,terms []byte
 err:=db.QueryRow(ctx,`SELECT id::text,invoice_number,document_type,booking_id::text,customer_id::text,status,currency::text,issue_date::text,due_date::text,subtotal_amount::text,discount_amount::text,tax_amount::text,total_amount::text,amount_paid::text,GREATEST(total_amount-amount_paid,0)::numeric(14,2)::text,bill_to_snapshot,terms_snapshot,notes,issued_at::text,created_at::text FROM invoices WHERE id=$1`,id).Scan(&invoiceID,&number,&docType,&bookingID,&customerID,&status,&currency,&issueDate,&dueDate,&subtotal,&discount,&tax,&total,&paid,&balance,&billTo,&terms,&notes,&issuedAt,&created)
 if err!=nil{return nil,err}
 linesRows,err:=db.Query(ctx,`SELECT id::text,booking_item_id::text,description,quantity::text,unit_price::text,line_total::text,line_snapshot FROM invoice_lines WHERE invoice_id=$1 ORDER BY sort_order,id`,id);if err!=nil{return nil,err};defer linesRows.Close()
 lines:=[]map[string]any{};for linesRows.Next(){var lid,itemID *string;var description,qty,unit,line string;var snapshot []byte;if err:=linesRows.Scan(&lid,&itemID,&description,&qty,&unit,&line,&snapshot);err!=nil{return nil,err};lines=append(lines,map[string]any{"id":lid,"booking_item_id":itemID,"description":description,"quantity":qty,"unit_price":unit,"line_total":line,"snapshot":json.RawMessage(snapshot)})};if linesRows.Err()!=nil{return nil,linesRows.Err()}
 paymentRows,err:=db.Query(ctx,`SELECT id::text,provider,payment_method,amount::text,provider_fee::text,currency::text,status,paid_at::text,raw_reference,idempotency_key FROM payments WHERE invoice_id=$1 ORDER BY created_at,id`,id);if err!=nil{return nil,err};defer paymentRows.Close()
 payments:=[]map[string]any{};for paymentRows.Next(){var pid,provider,amount,fee,curr,paymentStatus string;var method,paidAt,key *string;var reference []byte;if err:=paymentRows.Scan(&pid,&provider,&method,&amount,&fee,&curr,&paymentStatus,&paidAt,&reference,&key);err!=nil{return nil,err};payments=append(payments,map[string]any{"id":pid,"provider":provider,"payment_method":method,"amount":amount,"provider_fee":fee,"currency":strings.TrimSpace(curr),"status":paymentStatus,"paid_at":paidAt,"reference":json.RawMessage(reference),"idempotency_key":key})};if paymentRows.Err()!=nil{return nil,paymentRows.Err()}
 invoice=map[string]any{"id":invoiceID,"invoice_number":number,"document_type":docType,"booking_id":bookingID,"customer_id":customerID,"status":status,"currency":strings.TrimSpace(currency),"issue_date":issueDate,"due_date":dueDate,"subtotal_amount":subtotal,"discount_amount":discount,"tax_amount":tax,"total_amount":total,"amount_paid":paid,"balance_due":balance,"bill_to":json.RawMessage(billTo),"terms":json.RawMessage(terms),"notes":notes,"issued_at":issuedAt,"created_at":created,"lines":lines,"payments":payments}
 return invoice,nil
}
func (a *app) adminInvoices(w http.ResponseWriter,r *http.Request){
 status:=strings.TrimSpace(r.URL.Query().Get("status"));bookingID:=strings.TrimSpace(r.URL.Query().Get("booking_id"));limit:=100
 rows,err:=a.db.Query(r.Context(),`SELECT i.id::text,i.invoice_number,i.document_type,i.status,i.currency::text,i.total_amount::text,i.amount_paid::text,COALESCE(i.issue_date::text,''),COALESCE(i.due_date::text,''),COALESCE(c.full_name,''),i.created_at::text FROM invoices i LEFT JOIN customers c ON c.id=i.customer_id WHERE ($1='' OR i.status=$1) AND ($2='' OR i.booking_id::text=$2) ORDER BY i.created_at DESC,i.id DESC LIMIT $3`,status,bookingID,limit)
 if err!=nil{writeError(w,500,"gagal membaca daftar invoice");return};defer rows.Close();items:=[]map[string]any{}
 for rows.Next(){var id,number,kind,st,currency,total,paid,issue,due,customer,created string;if err:=rows.Scan(&id,&number,&kind,&st,&currency,&total,&paid,&issue,&due,&customer,&created);err!=nil{writeError(w,500,"gagal membaca daftar invoice");return};items=append(items,map[string]any{"id":id,"invoice_number":number,"document_type":kind,"status":st,"currency":strings.TrimSpace(currency),"total_amount":total,"amount_paid":paid,"issue_date":issue,"due_date":due,"customer_name":customer,"created_at":created})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca daftar invoice");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items),"limit":limit})
}
func (a *app) getInvoice(w http.ResponseWriter,r *http.Request){
 data,err:=invoiceDetail(r.Context(),a.db,r.PathValue("id"));if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"invoice tidak ditemukan");return};if err!=nil{writeError(w,400,"invoice tidak valid");return};writeJSON(w,200,data)
}
func (a *app) createBookingInvoice(w http.ResponseWriter,r *http.Request){
 var in struct{DocumentType string `json:"document_type"`;DueDate string `json:"due_date"`;Notes string `json:"notes"`}
 if !decodeJSON(w,r,&in,8<<10){return};in.DocumentType=strings.TrimSpace(in.DocumentType);in.Notes=strings.TrimSpace(in.Notes)
 if in.DocumentType==""{in.DocumentType="commercial_invoice"};if in.DocumentType!="quotation"&&in.DocumentType!="commercial_invoice"{writeError(w,400,"document_type harus quotation atau commercial_invoice");return};if len(in.Notes)>1000{writeError(w,400,"notes maksimal 1000 karakter");return}
 var due any;if strings.TrimSpace(in.DueDate)!=""{d,err:=time.Parse("2006-01-02",in.DueDate);if err!=nil{writeError(w,400,"due_date harus YYYY-MM-DD");return};due=d}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi invoice");return};defer tx.Rollback(r.Context())
 var customerID,customerName,currency,subtotal,discount,total string;var email,phone *string
 err=tx.QueryRow(r.Context(),`SELECT b.customer_id::text,c.full_name,c.email,c.phone,b.currency::text,b.subtotal_amount::text,b.discount_amount::text,b.total_amount::text FROM bookings b JOIN customers c ON c.id=b.customer_id WHERE b.id=$1 FOR UPDATE OF b`,r.PathValue("id")).Scan(&customerID,&customerName,&email,&phone,&currency,&subtotal,&discount,&total)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"booking atau pelanggan tidak ditemukan");return};if err!=nil{writeError(w,400,"booking tidak valid");return}
 var lineCount int;if err=tx.QueryRow(r.Context(),"SELECT COUNT(*) FROM booking_items WHERE booking_id=$1",r.PathValue("id")).Scan(&lineCount);err!=nil||lineCount==0{writeError(w,409,"booking belum memiliki item untuk ditagihkan");return}
 var invoiceID string
 err=tx.QueryRow(r.Context(),`INSERT INTO invoices(invoice_number,document_type,booking_id,customer_id,status,currency,due_date,subtotal_amount,discount_amount,tax_amount,total_amount,bill_to_snapshot,terms_snapshot,notes,created_by) VALUES('DRAFT-'||gen_random_uuid()::text,$1,$2,$3,'draft',$4,$5,$6::numeric,$7::numeric,0,$8::numeric,jsonb_build_object('name',$9::text,'email',$10::text,'phone',$11::text),'{}'::jsonb,NULLIF($12,''),$13) RETURNING id::text`,in.DocumentType,r.PathValue("id"),customerID,strings.TrimSpace(currency),due,subtotal,discount,total,customerName,email,phone,in.Notes,r.Context().Value(sessionUserKey)).Scan(&invoiceID)
 if err!=nil{writeError(w,500,"gagal membuat draft invoice");return}
 tag,err:=tx.Exec(r.Context(),`INSERT INTO invoice_lines(invoice_id,booking_item_id,description,quantity,unit_price,line_total,line_snapshot,sort_order) SELECT $1,bi.id,COALESCE(NULLIF(bi.title_snapshot,''),p.name),bi.quantity,bi.unit_price,bi.line_total,bi.price_snapshot,ROW_NUMBER() OVER(ORDER BY bi.created_at,bi.id)::integer FROM booking_items bi JOIN catalog_products p ON p.id=bi.product_id WHERE bi.booking_id=$2`,invoiceID,r.PathValue("id"))
 if err!=nil||tag.RowsAffected()!=int64(lineCount){writeError(w,500,"gagal menyalin item booking ke invoice");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","invoice",invoiceID);err!=nil{writeError(w,500,"gagal mencatat audit invoice");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan draft invoice");return}
 data,err:=invoiceDetail(r.Context(),a.db,invoiceID);if err!=nil{writeError(w,500,"invoice tersimpan tetapi gagal dibaca");return};writeJSON(w,201,data)
}
func (a *app) issueInvoice(w http.ResponseWriter,r *http.Request){
 var in struct{IssueDate string `json:"issue_date"`;DueDate string `json:"due_date"`}
 if !decodeJSON(w,r,&in,4<<10){return};location,locErr:=time.LoadLocation("Asia/Makassar");if locErr!=nil{location=time.FixedZone("WITA",8*60*60)};nowLocal:=time.Now().In(location);issueDate:=time.Date(nowLocal.Year(),nowLocal.Month(),nowLocal.Day(),0,0,0,0,location);if strings.TrimSpace(in.IssueDate)!=""{d,err:=time.Parse("2006-01-02",in.IssueDate);if err!=nil{writeError(w,400,"issue_date harus YYYY-MM-DD");return};issueDate=d}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi penerbitan");return};defer tx.Rollback(r.Context())
 var docType,status,currency string;var dueDate *time.Time;var subtotal,discount,tax,total string
 err=tx.QueryRow(r.Context(),`SELECT document_type,status,currency::text,due_date,subtotal_amount::text,discount_amount::text,tax_amount::text,total_amount::text FROM invoices WHERE id=$1 FOR UPDATE`,r.PathValue("id")).Scan(&docType,&status,&currency,&dueDate,&subtotal,&discount,&tax,&total)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"invoice tidak ditemukan");return};if err!=nil{writeError(w,400,"ID invoice tidak valid");return};if status!="draft"{writeError(w,409,"hanya draft invoice yang dapat diterbitkan");return}
 var lineSubtotal string;var lineCount int
 if err=tx.QueryRow(r.Context(),"SELECT COUNT(*),COALESCE(SUM(line_total),0)::numeric(14,2)::text FROM invoice_lines WHERE invoice_id=$1",r.PathValue("id")).Scan(&lineCount,&lineSubtotal);err!=nil||lineCount==0{writeError(w,409,"invoice harus memiliki minimal satu baris");return}
 if _,err=tx.Exec(r.Context(),"UPDATE invoices SET subtotal_amount=$1::numeric,discount_amount=$2::numeric,tax_amount=$3::numeric,total_amount=$4::numeric WHERE id=$5",lineSubtotal,discount,tax,total,r.PathValue("id"));err!=nil{writeError(w,500,"gagal memvalidasi total invoice");return}
 var computed string;if err=tx.QueryRow(r.Context(),"SELECT ($1::numeric-$2::numeric+$3::numeric)::numeric(14,2)::text",lineSubtotal,discount,tax).Scan(&computed);err!=nil{writeError(w,500,"gagal menghitung total invoice");return}
 var positive bool;if err=tx.QueryRow(r.Context(),"SELECT $1::numeric>0 AND $2::numeric<=$3::numeric",computed,discount,lineSubtotal).Scan(&positive);err!=nil||!positive{writeError(w,409,"total atau diskon invoice tidak valid");return}
 if strings.TrimSpace(in.DueDate)!=""{d,e:=time.Parse("2006-01-02",in.DueDate);if e!=nil{writeError(w,400,"due_date harus YYYY-MM-DD");return};dueDate=&d}
 if dueDate!=nil&&dueDate.Before(issueDate){writeError(w,400,"due_date tidak boleh sebelum issue_date");return}
 var prefix,periodFormat string;if err=tx.QueryRow(r.Context(),"SELECT prefix,period_format FROM document_number_policies WHERE document_type=$1 FOR UPDATE",docType).Scan(&prefix,&periodFormat);err!=nil{writeError(w,500,"kebijakan nomor dokumen belum tersedia");return}
 periodKey:=issueDate.Format("200601");if periodFormat!="YYYYMM"{writeError(w,500,"format nomor dokumen tidak didukung");return}
 var sequence int64;err=tx.QueryRow(r.Context(),`INSERT INTO document_sequences(document_type,period_key,next_number) VALUES($1,$2,2) ON CONFLICT(document_type,period_key) DO UPDATE SET next_number=document_sequences.next_number+1,updated_at=NOW() RETURNING next_number-1`,docType,periodKey).Scan(&sequence);if err!=nil{writeError(w,500,"gagal mengambil nomor dokumen");return}
 number:=fmt.Sprintf("%s-%s-%04d",prefix,periodKey,sequence)
 _,err=tx.Exec(r.Context(),`UPDATE invoices SET invoice_number=$1,status='issued',issue_date=$2,due_date=$3,subtotal_amount=$4::numeric,discount_amount=$5::numeric,tax_amount=$6::numeric,total_amount=$7::numeric,issued_at=NOW(),updated_at=NOW() WHERE id=$8`,number,issueDate,dueDate,lineSubtotal,discount,tax,computed,r.PathValue("id"))
 if err!=nil{writeError(w,500,"gagal menerbitkan invoice");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"issue","invoice",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mencatat audit penerbitan");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan penerbitan invoice");return};data,err:=invoiceDetail(r.Context(),a.db,r.PathValue("id"));if err!=nil{writeError(w,500,"invoice diterbitkan tetapi gagal dibaca");return};writeJSON(w,200,data)
}
func (a *app) recordManualPayment(w http.ResponseWriter,r *http.Request){
 key:=strings.TrimSpace(r.Header.Get("Idempotency-Key"));if key==""||len(key)>128{writeError(w,400,"Idempotency-Key wajib dan maksimal 128 karakter");return}
 var in struct{Amount string `json:"amount"`;Currency string `json:"currency"`;Method string `json:"payment_method"`;Reference string `json:"reference"`;Notes string `json:"notes"`;PaidAt string `json:"paid_at"`}
 if !decodeJSON(w,r,&in,8<<10){return};in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.Method=strings.TrimSpace(in.Method);in.Reference=strings.TrimSpace(in.Reference);in.Notes=strings.TrimSpace(in.Notes)
 if in.Method!="cash"&&in.Method!="bank_transfer"&&in.Method!="edc"&&in.Method!="other"{writeError(w,400,"payment_method tidak valid");return};if len(in.Reference)>200||len(in.Notes)>500{writeError(w,400,"reference/notes terlalu panjang");return}
 paidAt:=time.Now().UTC();if strings.TrimSpace(in.PaidAt)!=""{d,err:=time.Parse(time.RFC3339,in.PaidAt);if err!=nil{writeError(w,400,"paid_at harus RFC3339");return};paidAt=d}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi pembayaran");return};defer tx.Rollback(r.Context())
 var existingID string
 var samePayment bool
 err=tx.QueryRow(r.Context(),"SELECT id::text,(invoice_id=$2 AND amount=$3::numeric) FROM payments WHERE idempotency_key=$1",key,r.PathValue("id"),strings.TrimSpace(in.Amount)).Scan(&existingID,&samePayment)
 if err==nil{if !samePayment{writeError(w,409,"Idempotency-Key sudah dipakai untuk pembayaran lain");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal membaca pembayaran sebelumnya");return};writeJSON(w,200,map[string]any{"payment_id":existingID,"idempotent_replay":true});return}
 if !errors.Is(err,pgx.ErrNoRows){writeError(w,500,"gagal memeriksa idempotensi pembayaran");return}
 var status,currency,total,paid string
 err=tx.QueryRow(r.Context(),"SELECT status,currency::text,total_amount::text,amount_paid::text FROM invoices WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&status,&currency,&total,&paid)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"invoice tidak ditemukan");return};if err!=nil{writeError(w,400,"ID invoice tidak valid");return};if status!="issued"&&status!="partially_paid"&&status!="overdue"{writeError(w,409,"invoice tidak menerima pembayaran pada status ini");return}
 if in.Currency==""{in.Currency=strings.TrimSpace(currency)};if in.Currency!=strings.TrimSpace(currency){writeError(w,409,"mata uang pembayaran harus sama dengan invoice");return}
 var amount string;if err=tx.QueryRow(r.Context(),"SELECT $1::numeric(14,2)::text",strings.TrimSpace(in.Amount)).Scan(&amount);err!=nil{writeError(w,400,"amount harus nominal desimal valid");return}
 var minimumDeposit string
 if strings.TrimSpace(currency)=="IDR" {
  if err=tx.QueryRow(r.Context(),"SELECT CEIL(CEIL($1::numeric*0.10/10000)*10000)::numeric(14,2)::text",total).Scan(&minimumDeposit);err!=nil{writeError(w,500,"gagal menghitung minimum DP");return}
 } else {
  if err=tx.QueryRow(r.Context(),"SELECT CEIL($1::numeric*0.10)::numeric(14,2)::text",total).Scan(&minimumDeposit);err!=nil{writeError(w,500,"gagal menghitung minimum DP");return}
 }
 var belowMinimumDeposit bool
 if err=tx.QueryRow(r.Context(),"SELECT $1::numeric=0 AND $2::numeric<$3::numeric AND $2::numeric<$4::numeric",paid,amount,minimumDeposit,total).Scan(&belowMinimumDeposit);err!=nil{writeError(w,500,"gagal memvalidasi minimum DP");return}
 if belowMinimumDeposit{writeError(w,409,"pembayaran pertama minimal DP 10% yang dibulatkan ke atas: "+minimumDeposit+" "+strings.TrimSpace(currency));return}
 var valid bool;if err=tx.QueryRow(r.Context(),"SELECT $1::numeric>0 AND $2::numeric+$1::numeric<=$3::numeric",amount,paid,total).Scan(&valid);err!=nil||!valid{writeError(w,409,"jumlah pembayaran harus positif dan tidak boleh melebihi sisa tagihan");return}
 reference:=mustJSON(map[string]any{"reference":in.Reference,"notes":in.Notes,"recorded_by_admin":true})
 var paymentID string
 err=tx.QueryRow(r.Context(),`INSERT INTO payments(payment_attempt_id,booking_id,invoice_id,provider,payment_method,amount,provider_fee,currency,status,paid_at,raw_reference,idempotency_key) SELECT NULL,i.booking_id,i.id,'manual',$1,$2::numeric,0,$3,'succeeded',$4,$5::jsonb,$6 FROM invoices i WHERE i.id=$7 RETURNING id::text`,in.Method,amount,in.Currency,paidAt,reference,key,r.PathValue("id")).Scan(&paymentID)
 if err!=nil{writeError(w,409,"pembayaran gagal disimpan atau idempotency key bentrok");return}
 var newPaid,newStatus,balanceAfter string
 err=tx.QueryRow(r.Context(),`UPDATE invoices SET amount_paid=amount_paid+$1::numeric,status=CASE WHEN amount_paid+$1::numeric=total_amount THEN 'paid' ELSE 'partially_paid' END,updated_at=NOW() WHERE id=$2 RETURNING amount_paid::text,status,GREATEST(total_amount-amount_paid,0)::numeric(14,2)::text`,amount,r.PathValue("id")).Scan(&newPaid,&newStatus,&balanceAfter)
 if err!=nil{writeError(w,500,"gagal memperbarui saldo invoice");return}
 if newStatus=="paid"{if _,err=tx.Exec(r.Context(),"UPDATE service_vouchers SET status='issued',updated_at=NOW() WHERE booking_id=(SELECT booking_id FROM invoices WHERE id=$1) AND status='pending_payment'",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mengaktifkan voucher setelah pelunasan");return}}
 location,locErr:=time.LoadLocation("Asia/Makassar");if locErr!=nil{location=time.FixedZone("WITA",8*60*60)}
 periodKey:=paidAt.In(location).Format("200601")
 var receiptPrefix string
 if err=tx.QueryRow(r.Context(),"SELECT prefix FROM document_number_policies WHERE document_type='receipt' FOR UPDATE").Scan(&receiptPrefix);err!=nil{writeError(w,500,"kebijakan nomor kuitansi belum tersedia");return}
 var receiptSequence int64
 if err=tx.QueryRow(r.Context(),`INSERT INTO document_sequences(document_type,period_key,next_number) VALUES('receipt',$1,2) ON CONFLICT(document_type,period_key) DO UPDATE SET next_number=document_sequences.next_number+1,updated_at=NOW() RETURNING next_number-1`,periodKey).Scan(&receiptSequence);err!=nil{writeError(w,500,"gagal mengambil nomor kuitansi");return}
 receiptNumber:=fmt.Sprintf("%s-%s-%04d",receiptPrefix,periodKey,receiptSequence)
 var receiptID string
 err=tx.QueryRow(r.Context(),`INSERT INTO payment_receipts(payment_id,invoice_id,invoice_number,booking_id,customer_id,receipt_number,currency,amount,payment_method,paid_at,balance_after,bill_to_snapshot,reference_snapshot)
 SELECT p.id,i.id,i.invoice_number,i.booking_id,i.customer_id,$1,i.currency,p.amount,p.payment_method,p.paid_at,$2::numeric,i.bill_to_snapshot,p.raw_reference
 FROM payments p JOIN invoices i ON i.id=p.invoice_id WHERE p.id=$3 RETURNING id::text`,receiptNumber,balanceAfter,paymentID).Scan(&receiptID)
 if err!=nil{writeError(w,500,"pembayaran tercatat tetapi kuitansi gagal dibuat; transaksi dibatalkan");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"record_manual_payment","payment",paymentID);err!=nil{writeError(w,500,"gagal mencatat audit pembayaran");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan pembayaran dan kuitansi");return}
 writeJSON(w,201,map[string]any{"payment_id":paymentID,"receipt_id":receiptID,"receipt_number":receiptNumber,"invoice_id":r.PathValue("id"),"amount":amount,"amount_paid":newPaid,"balance_after":balanceAfter,"invoice_status":newStatus,"idempotent_replay":false})
}


// memberInvoicePDF renders an issued invoice from its immutable database snapshot.
func invoiceStatusLabel(status any)string{switch fmt.Sprint(status){case "issued":return "Menunggu pembayaran";case "partially_paid":return "Dibayar sebagian";case "paid":return "Lunas";case "overdue":return "Terlambat";case "cancelled","void":return "Dibatalkan";default:return fmt.Sprint(status)}}
func invoiceCurrencyAmount(currency string,value any)string{return strings.TrimSpace(currency)+" "+pdfText(value)}

func (a *app) memberInvoicePDF(w http.ResponseWriter,r *http.Request){
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 id:=r.PathValue("id");var owns bool
 if err:=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM invoices WHERE id=$1 AND customer_id=$2 AND status<>'draft')",id,customerID).Scan(&owns);err!=nil{writeError(w,500,"gagal memeriksa invoice");return}
 if !owns{writeError(w,404,"invoice tidak ditemukan");return}
 data,err:=invoiceDetail(r.Context(),a.db,id);if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"invoice tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca invoice");return}
 currency:=strings.TrimSpace(fmt.Sprint(data["currency"]));lines:=[]string{"BALI TRANS","INVOICE","INVOICE: "+fmt.Sprint(data["invoice_number"]),"Status: "+invoiceStatusLabel(data["status"]),"Tanggal terbit: "+pdfText(data["issue_date"]),"Jatuh tempo: "+pdfText(data["due_date"]),"","Ditagihkan kepada: "+pdfText(data["bill_to"])}
 if items,ok:=data["lines"].([]map[string]any);ok{for _,line:=range items{lines=append(lines,pdfText(line["description"])+" | "+pdfText(line["quantity"])+" x "+pdfText(line["unit_price"])+" = "+pdfText(line["line_total"]))}}
 lines=append(lines,"","Subtotal: "+invoiceCurrencyAmount(currency,data["subtotal_amount"]),"Diskon: "+invoiceCurrencyAmount(currency,data["discount_amount"]),"Pajak: "+invoiceCurrencyAmount(currency,data["tax_amount"]),"TOTAL: "+invoiceCurrencyAmount(currency,data["total_amount"]),"Dibayar: "+invoiceCurrencyAmount(currency,data["amount_paid"]),"Sisa tagihan: "+invoiceCurrencyAmount(currency,data["balance_due"]),"","Dokumen ini dibuat dari catatan invoice Bali Trans.")
 pdf:=buildInvoicePDF(lines)
 w.Header().Set("Content-Type","application/pdf");w.Header().Set("Cache-Control","private, no-store");w.Header().Set("Content-Disposition",fmt.Sprintf("attachment; filename=%q",fmt.Sprint(data["invoice_number"])+".pdf"));w.Header().Set("Content-Length",strconv.Itoa(len(pdf)));w.WriteHeader(http.StatusOK);_,_=w.Write(pdf)
}

// adminInvoiceReceipts and memberInvoiceReceipts expose immutable receipts separately from invoice PDFs.
func (a *app) adminInvoiceReceipts(w http.ResponseWriter,r *http.Request){
 invoiceID:=r.PathValue("id")
 rows,err:=a.db.Query(r.Context(),`SELECT id::text,receipt_number,amount::text,currency::text,payment_method,paid_at::text,balance_after::text FROM payment_receipts WHERE invoice_id=$1 ORDER BY created_at,id`,invoiceID)
 if err!=nil{writeError(w,500,"gagal membaca daftar kuitansi");return};defer rows.Close()
 items:=[]map[string]any{}
 for rows.Next(){var id,number,amount,currency,method,paidAt,balance string;if err:=rows.Scan(&id,&number,&amount,&currency,&method,&paidAt,&balance);err!=nil{writeError(w,500,"gagal membaca daftar kuitansi");return};items=append(items,map[string]any{"id":id,"receipt_number":number,"amount":amount,"currency":strings.TrimSpace(currency),"payment_method":method,"paid_at":paidAt,"balance_after":balance})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca daftar kuitansi");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}
func (a *app) memberInvoiceReceipts(w http.ResponseWriter,r *http.Request){
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 var owns bool;if err=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM invoices WHERE id=$1 AND customer_id=$2 AND status<>'draft')",r.PathValue("id"),customerID).Scan(&owns);err!=nil{writeError(w,500,"gagal memeriksa invoice");return};if !owns{writeError(w,404,"invoice tidak ditemukan");return}
 rows,err:=a.db.Query(r.Context(),`SELECT id::text,receipt_number,amount::text,currency::text,payment_method,paid_at::text,balance_after::text FROM payment_receipts WHERE invoice_id=$1 AND customer_id=$2 ORDER BY created_at,id`,r.PathValue("id"),customerID)
 if err!=nil{writeError(w,500,"gagal membaca daftar kuitansi");return};defer rows.Close()
 items:=[]map[string]any{}
 for rows.Next(){var id,number,amount,currency,method,paidAt,balance string;if err:=rows.Scan(&id,&number,&amount,&currency,&method,&paidAt,&balance);err!=nil{writeError(w,500,"gagal membaca daftar kuitansi");return};items=append(items,map[string]any{"id":id,"receipt_number":number,"amount":amount,"currency":strings.TrimSpace(currency),"payment_method":method,"paid_at":paidAt,"balance_after":balance})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca daftar kuitansi");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}
func (a *app) receiptPDF(w http.ResponseWriter,r *http.Request,member bool){
 id:=r.PathValue("id")
 var receiptID,number,invoiceNumber,bookingID,currency,amount,method,paidAt,balance string
 var billTo,reference []byte
 query:=`SELECT id::text,receipt_number,invoice_number,booking_id::text,currency::text,amount::text,payment_method,paid_at::text,balance_after::text,bill_to_snapshot,reference_snapshot FROM payment_receipts WHERE id=$1`
 args:=[]any{id}
 if member{customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return};query+=` AND customer_id=$2`;args=append(args,customerID)}
 err:=a.db.QueryRow(r.Context(),query,args...).Scan(&receiptID,&number,&invoiceNumber,&bookingID,&currency,&amount,&method,&paidAt,&balance,&billTo,&reference)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"kuitansi tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca kuitansi");return}
 lines:=[]string{"BALI TRANS","KUITANSI PEMBAYARAN","NOMOR KUITANSI: "+number,"TERKAIT INVOICE: "+invoiceNumber,"KODE BOOKING: "+bookingID,"Tanggal pembayaran: "+paidAt,"Metode pembayaran: "+method,"","Diterima dari: "+pdfText(json.RawMessage(billTo)),"","JUMLAH DITERIMA: "+invoiceCurrencyAmount(strings.TrimSpace(currency),amount),"Sisa tagihan setelah pembayaran: "+invoiceCurrencyAmount(strings.TrimSpace(currency),balance),"","Referensi pembayaran: "+pdfText(json.RawMessage(reference)),"","Kuitansi ini merupakan bukti satu transaksi pembayaran yang tercatat pada sistem Bali Trans."}
 pdf:=buildInvoicePDF(lines)
 w.Header().Set("Content-Type","application/pdf");w.Header().Set("Cache-Control","private, no-store");w.Header().Set("Content-Disposition",fmt.Sprintf("attachment; filename=%q",number+".pdf"));w.Header().Set("Content-Length",strconv.Itoa(len(pdf)));w.WriteHeader(http.StatusOK);_,_=w.Write(pdf)
}
func (a *app) adminReceiptPDF(w http.ResponseWriter,r *http.Request){a.receiptPDF(w,r,false)}
func (a *app) memberReceiptPDF(w http.ResponseWriter,r *http.Request){a.receiptPDF(w,r,true)}

func pdfText(v any)string{if v==nil{return "-"};if p,ok:=v.(*string);ok{if p==nil{return "-"};return strings.TrimSpace(*p)};if raw,ok:=v.(json.RawMessage);ok{var bill map[string]any;if json.Unmarshal(raw,&bill)==nil{parts:=[]string{};for _,key:=range []string{"name","full_name","email","phone","address"}{if value:=strings.TrimSpace(fmt.Sprint(bill[key]));value!=""&&value!="<nil>"{parts=append(parts,value)}};if len(parts)>0{return strings.Join(parts," | ")}};return "-"};return strings.TrimSpace(fmt.Sprint(v))}
func pdfEscape(s string)string{var b strings.Builder;for _,r:=range s{if r<32||r>126{if r=='–'||r=='—'{b.WriteByte('-')}else{b.WriteByte('?')};continue};if r=='('||r==')'||r=='\\'{b.WriteByte('\\')};b.WriteRune(r)};return b.String()}
func buildInvoicePDF(lines []string)[]byte{
 title:="INVOICE";if len(lines)>1{kind:=strings.ToUpper(lines[1]);switch{case strings.Contains(kind,"KUITANSI"):title="KUITANSI PEMBAYARAN";case strings.Contains(kind,"COMMERCIAL"):title="COMMERCIAL INVOICE";case strings.Contains(kind,"ITINERARY"):title="ITINERARY PERJALANAN";case strings.Contains(kind,"VOUCHER"):title="SERVICE VOUCHER"}}
 content:=[]string{};contentStart:=2
 if len(lines)>1&&(strings.HasPrefix(strings.ToUpper(lines[1]),"INVOICE:")||strings.HasPrefix(strings.ToUpper(lines[1]),"NOMOR KUITANSI:")||strings.HasPrefix(strings.ToUpper(lines[1]),"ITINERARY:")||strings.HasPrefix(strings.ToUpper(lines[1]),"VOUCHER:")){contentStart=1}
 if contentStart<len(lines){content=append(content,lines[contentStart:]...)}
 pages:=[][]string{{}};y:=690
 for _,raw:=range content{
  line:=strings.TrimSpace(raw)
  if line==""{pages[len(pages)-1]=append(pages[len(pages)-1],"");y-=12;if y<76{pages=append(pages,[]string{});y=690};continue}
  max:=92
  for len(line)>max{cut:=max;for cut>max-18&&line[cut]!=' '{cut--};if cut<=max-18{cut=max};pages[len(pages)-1]=append(pages[len(pages)-1],line[:cut]);line=strings.TrimSpace(line[cut:]);y-=16;if y<76{pages=append(pages,[]string{});y=690}}
  pages[len(pages)-1]=append(pages[len(pages)-1],line);y-=20
  if y<76{pages=append(pages,[]string{});y=690}
 }
 if len(pages)>1&&len(pages[len(pages)-1])==0{pages=pages[:len(pages)-1]}
 streams:=make([]string,len(pages))
 for pi,items:=range pages{
  var c strings.Builder
  c.WriteString("q 0.055 0.16 0.29 rg 0 724 595 118 re f Q\n")
  c.WriteString("q 0.08 0.49 0.61 rg 0 718 595 6 re f Q\n")
  c.WriteString("BT /F2 22 Tf 42 802 Td (BALI TRANS) Tj ET\n")
  c.WriteString("BT /F1 8 Tf 42 783 Td (TRAVEL AND TOUR SERVICES) Tj ET\n")
  c.WriteString(fmt.Sprintf("BT /F2 18 Tf 42 750 Td (%s) Tj ET\n",pdfEscape(title)))
  c.WriteString("BT /F1 8 Tf 42 732 Td (DOKUMEN PERJALANAN DAN LAYANAN) Tj ET\n")
  c.WriteString("q 0.88 0.91 0.94 RG 0.6 w 36 708 m 559 708 l S Q\n")
  draw:=func(font string,size,x,yy int,color,text string){c.WriteString(fmt.Sprintf("q %s rg BT %s %d Tf %d %d Td (%s) Tj ET Q\n",color,font,size,x,yy,pdfEscape(text)))}
  yy:=690;row:=0
  for _,item:=range items{
   if item==""{yy-=10;continue}
   upper:=strings.ToUpper(item)
   switch{
   case strings.HasPrefix(upper,"INVOICE:")||strings.HasPrefix(upper,"NOMOR KUITANSI:")||strings.HasPrefix(upper,"ITINERARY:")||strings.HasPrefix(upper,"VOUCHER:"):
    c.WriteString(fmt.Sprintf("q 0.94 0.96 0.98 rg 36 %d 523 28 re f Q\n",yy-8))
    draw("/F2",11,48,yy,"0.055 0.16 0.29",item);yy-=34
   case strings.HasPrefix(upper,"DITAGIHKAN KEPADA:")||strings.HasPrefix(upper,"DITERIMA DARI:"):
    c.WriteString(fmt.Sprintf("q 0.96 0.97 0.98 rg 36 %d 523 34 re f Q\n",yy-12))
    parts:=strings.SplitN(item,":",2);draw("/F2",8,48,yy,"0.35 0.42 0.49",strings.TrimSpace(parts[0])+":")
    if len(parts)>1{draw("/F2",9,48,yy-14,"0.055 0.16 0.29",strings.TrimSpace(parts[1]))};yy-=42
   case strings.HasPrefix(upper,"TOTAL:")||strings.HasPrefix(upper,"JUMLAH DITERIMA:"):
    c.WriteString(fmt.Sprintf("q 0.055 0.16 0.29 rg 36 %d 523 32 re f Q\n",yy-10))
    parts:=strings.SplitN(item,":",2);draw("/F2",10,48,yy,"1 1 1",strings.TrimSpace(parts[0])+":")
    if len(parts)>1{draw("/F2",13,330,yy-1,"1 1 1",strings.TrimSpace(parts[1]))};yy-=40
   case strings.HasPrefix(upper,"SISA TAGIHAN:"):
    c.WriteString(fmt.Sprintf("q 0.90 0.94 0.97 rg 36 %d 523 28 re f Q\n",yy-8))
    parts:=strings.SplitN(item,":",2);draw("/F2",9,48,yy,"0.055 0.16 0.29",strings.TrimSpace(parts[0])+":")
    if len(parts)>1{draw("/F2",11,330,yy-1,"0.055 0.16 0.29",strings.TrimSpace(parts[1]))};yy-=36
   case strings.HasPrefix(upper,"SUBTOTAL:")||strings.HasPrefix(upper,"DISKON:")||strings.HasPrefix(upper,"PAJAK:")||strings.HasPrefix(upper,"DIBAYAR:")||strings.HasPrefix(upper,"TANGGAL TERBIT:")||strings.HasPrefix(upper,"JATUH TEMPO:")||strings.HasPrefix(upper,"STATUS:")||strings.HasPrefix(upper,"METODE PEMBAYARAN:")||strings.HasPrefix(upper,"TANGGAL PEMBAYARAN:")||strings.HasPrefix(upper,"TERKAIT INVOICE:")||strings.HasPrefix(upper,"KODE BOOKING:")||strings.HasPrefix(upper,"REFERENSI PEMBAYARAN:"):
    parts:=strings.SplitN(item,":",2);label:=strings.TrimSpace(parts[0])+":";value:="";if len(parts)>1{value=strings.TrimSpace(parts[1])}
    draw("/F1",9,48,yy,"0.35 0.42 0.49",label);draw("/F2",9,290,yy,"0.12 0.18 0.24",value);yy-=20
   case strings.Contains(item," | ") && strings.Contains(item," x ") && strings.Contains(item," = "):
    parts:=strings.SplitN(item," | ",2);desc:=parts[0];rest:=strings.SplitN(parts[1]," x ",2);qty,unit,total:="","",""
    if len(rest)>1{qty=rest[0];price:=strings.SplitN(rest[1]," = ",2);unit=price[0];if len(price)>1{total=price[1]}}
    if row%2==0{c.WriteString(fmt.Sprintf("q 0.97 0.98 0.99 rg 36 %d 523 20 re f Q\n",yy-6))}
    draw("/F1",9,48,yy,"0.12 0.18 0.24",desc);draw("/F1",9,315,yy,"0.35 0.42 0.49",qty);draw("/F1",9,355,yy,"0.12 0.18 0.24",unit);draw("/F2",9,475,yy,"0.055 0.16 0.29",total);yy-=22;row++
   case strings.HasPrefix(upper,"RIWAYAT PEMBAYARAN:"):
    draw("/F2",9,48,yy,"0.055 0.16 0.29",item);yy-=22
   default:
    if strings.Contains(item," | "){draw("/F1",8,48,yy,"0.35 0.42 0.49",item);yy-=18
    }else{draw("/F1",9,48,yy,"0.12 0.18 0.24",item);yy-=20}
   }
   if yy<72{yy=72}
  }
  c.WriteString("q 0.88 0.91 0.94 RG 0.5 w 36 42 m 559 42 l S Q\n")
  c.WriteString(fmt.Sprintf("BT /F1 8 Tf 42 27 Td (Bali Trans | Dokumen komersial | Halaman %d dari %d) Tj ET\n",pi+1,len(pages)))
  streams[pi]=c.String()
 }
 objects:=[]string{"","", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"}
 kids:=make([]string,0,len(pages))
 for i,stream:=range streams{pageID:=5+i*2;contentID:=pageID+1;kids=append(kids,fmt.Sprintf("%d 0 R",pageID));objects=append(objects,fmt.Sprintf("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents %d 0 R >>",contentID));objects=append(objects,fmt.Sprintf("<< /Length %d >>\nstream\n%sendstream",len(stream),stream))}
 objects[0]="<< /Type /Catalog /Pages 2 0 R >>";objects[1]=fmt.Sprintf("<< /Type /Pages /Kids [%s] /Count %d >>",strings.Join(kids," "),len(pages))
 var out bytes.Buffer;out.WriteString("%PDF-1.4\n");offsets:=[]int{0}
 for i,obj:=range objects{offsets=append(offsets,out.Len());fmt.Fprintf(&out,"%d 0 obj\n%s\nendobj\n",i+1,obj)}
 xref:=out.Len();fmt.Fprintf(&out,"xref\n0 %d\n0000000000 65535 f \n",len(offsets));for _,off:=range offsets[1:]{fmt.Fprintf(&out,"%010d 00000 n \n",off)}
 fmt.Fprintf(&out,"trailer << /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF",len(offsets),xref);return out.Bytes()
}

func (a *app) adminInvoicePDF(w http.ResponseWriter,r *http.Request){
 id:=r.PathValue("id")
 data,err:=invoiceDetail(r.Context(),a.db,id)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"invoice tidak ditemukan");return}
 if err!=nil{writeError(w,500,"gagal membaca invoice");return}
 if fmt.Sprint(data["status"])=="draft"{writeError(w,409,"draft invoice belum dapat diunduh sebagai dokumen resmi");return}
 currency:=strings.TrimSpace(fmt.Sprint(data["currency"]));lines:=[]string{"BALI TRANS","COMMERCIAL INVOICE","INVOICE: "+fmt.Sprint(data["invoice_number"]),"Status: "+invoiceStatusLabel(data["status"]),"Tanggal terbit: "+pdfText(data["issue_date"]),"Jatuh tempo: "+pdfText(data["due_date"]),"","Ditagihkan kepada: "+pdfText(data["bill_to"])}
 if items,ok:=data["lines"].([]map[string]any);ok{for _,line:=range items{lines=append(lines,pdfText(line["description"])+" | "+pdfText(line["quantity"])+" x "+pdfText(line["unit_price"])+" = "+pdfText(line["line_total"]))}}
 lines=append(lines,"","Subtotal: "+invoiceCurrencyAmount(currency,data["subtotal_amount"]),"Diskon: "+invoiceCurrencyAmount(currency,data["discount_amount"]),"Pajak: "+invoiceCurrencyAmount(currency,data["tax_amount"]),"TOTAL: "+invoiceCurrencyAmount(currency,data["total_amount"]),"Dibayar: "+invoiceCurrencyAmount(currency,data["amount_paid"]),"Sisa tagihan: "+invoiceCurrencyAmount(currency,data["balance_due"]),"","Riwayat pembayaran:")
 if payments,ok:=data["payments"].([]map[string]any);ok{for _,p:=range payments{lines=append(lines,pdfText(p["paid_at"])+" | "+pdfText(p["payment_method"])+" | "+invoiceCurrencyAmount(currency,p["amount"])+" | "+pdfText(p["status"]))}}
 lines=append(lines,"","Dokumen komersial ini bukan faktur pajak.","Diterbitkan oleh Bali Trans.")
 pdf:=buildInvoicePDF(lines)
 w.Header().Set("Content-Type","application/pdf")
 w.Header().Set("Cache-Control","private, no-store")
 w.Header().Set("Content-Disposition",fmt.Sprintf("attachment; filename=%q",fmt.Sprint(data["invoice_number"])+".pdf"))
 w.Header().Set("Content-Length",strconv.Itoa(len(pdf)))
 w.WriteHeader(http.StatusOK);_,_=w.Write(pdf)
}
