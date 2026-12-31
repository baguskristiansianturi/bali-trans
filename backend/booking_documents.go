package main

import (
 "context"
 "crypto/rand"
 "encoding/hex"
 "encoding/json"
 "errors"
 "fmt"
 "html"
 "net/http"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
)

func ensureBookingDocuments(ctx context.Context, tx pgx.Tx, bookingID string, actor any) error {
 var customerID, customerName, customerEmail, customerPhone, currency, discount string
 err:=tx.QueryRow(ctx,`SELECT b.customer_id::text,COALESCE(NULLIF(b.customer_name,''),c.full_name),COALESCE(NULLIF(b.customer_email,''),c.email,''),COALESCE(NULLIF(b.customer_phone,''),c.phone,''),b.currency::text,b.discount_amount::text FROM bookings b JOIN customers c ON c.id=b.customer_id WHERE b.id=$1 FOR UPDATE OF b`,bookingID).Scan(&customerID,&customerName,&customerEmail,&customerPhone,&currency,&discount)
 if err!=nil{return fmt.Errorf("booking harus memiliki pelanggan terdaftar sebelum dikonfirmasi: %w",err)}
 var invoiceID, invoiceStatus string
 err=tx.QueryRow(ctx,`SELECT id::text,status FROM invoices WHERE booking_id=$1 AND document_type='commercial_invoice' AND status NOT IN ('void','cancelled') ORDER BY created_at DESC LIMIT 1 FOR UPDATE`,bookingID).Scan(&invoiceID,&invoiceStatus)
 if errors.Is(err,pgx.ErrNoRows) {
  err=tx.QueryRow(ctx,`INSERT INTO invoices(invoice_number,document_type,booking_id,customer_id,status,currency,subtotal_amount,discount_amount,tax_amount,total_amount,bill_to_snapshot,terms_snapshot,notes,created_by) SELECT 'DRAFT-'||gen_random_uuid()::text,'commercial_invoice',b.id,b.customer_id,'draft',b.currency,b.subtotal_amount,b.discount_amount,b.tax_amount,b.total_amount,jsonb_build_object('name',$2::text,'email',$3::text,'phone',$4::text),'{}'::jsonb,'Dibuat otomatis saat booking dikonfirmasi',$5 FROM bookings b WHERE b.id=$1 RETURNING id::text`,bookingID,customerName,customerEmail,customerPhone,actor).Scan(&invoiceID)
  if err!=nil{return fmt.Errorf("buat draft invoice otomatis: %w",err)}
  invoiceStatus="draft"
  tag,e:=tx.Exec(ctx,`INSERT INTO invoice_lines(invoice_id,booking_item_id,description,quantity,unit_price,line_total,line_snapshot,sort_order) SELECT $1,bi.id,COALESCE(NULLIF(bi.title_snapshot,''),p.name),bi.quantity,bi.unit_price,bi.line_total,bi.price_snapshot,ROW_NUMBER() OVER(ORDER BY bi.created_at,bi.id)::integer FROM booking_items bi JOIN catalog_products p ON p.id=bi.product_id WHERE bi.booking_id=$2`,invoiceID,bookingID)
  if e!=nil{return fmt.Errorf("salin item booking ke invoice: %w",e)}
  if tag.RowsAffected()==0{return errors.New("booking belum memiliki item untuk ditagihkan")}
 } else if err!=nil{return fmt.Errorf("periksa invoice booking: %w",err)}
 if invoiceStatus=="draft" {
  var prefix string
  if err=tx.QueryRow(ctx,"SELECT prefix FROM document_number_policies WHERE document_type='commercial_invoice' FOR UPDATE").Scan(&prefix);err!=nil{return fmt.Errorf("kebijakan nomor invoice tidak tersedia: %w",err)}
  loc,locErr:=time.LoadLocation("Asia/Makassar");if locErr!=nil{loc=time.FixedZone("WITA",8*60*60)}
  now:=time.Now().In(loc);issueDate:=time.Date(now.Year(),now.Month(),now.Day(),0,0,0,0,loc);period:=issueDate.Format("200601")
  var seq int64
  if err=tx.QueryRow(ctx,`INSERT INTO document_sequences(document_type,period_key,next_number) VALUES('commercial_invoice',$1,2) ON CONFLICT(document_type,period_key) DO UPDATE SET next_number=document_sequences.next_number+1,updated_at=NOW() RETURNING next_number-1`,period).Scan(&seq);err!=nil{return fmt.Errorf("ambil nomor invoice: %w",err)}
  number:=fmt.Sprintf("%s-%s-%04d",prefix,period,seq)
  var subtotalAmount,discountAmount,taxAmount,totalAmount string
  var lineCount int
  if err=tx.QueryRow(ctx,`SELECT COUNT(*),COALESCE(SUM(line_total),0)::numeric(14,2)::text FROM invoice_lines WHERE invoice_id=$1`,invoiceID).Scan(&lineCount,&subtotalAmount);err!=nil{return fmt.Errorf("hitung baris invoice: %w",err)}
  if lineCount==0{return errors.New("invoice otomatis tidak memiliki rincian layanan")}
  if err=tx.QueryRow(ctx,`SELECT discount_amount::text,tax_amount::text FROM invoices WHERE id=$1`,invoiceID).Scan(&discountAmount,&taxAmount);err!=nil{return err}
  if err=tx.QueryRow(ctx,`SELECT ($1::numeric-$2::numeric+$3::numeric)::numeric(14,2)::text`,subtotalAmount,discountAmount,taxAmount).Scan(&totalAmount);err!=nil{return err}
  var positive bool
  if err=tx.QueryRow(ctx,`SELECT $1::numeric>0 AND $2::numeric<=$3::numeric`,totalAmount,discountAmount,subtotalAmount).Scan(&positive);err!=nil||!positive{return errors.New("total invoice otomatis tidak valid")}
  _,err=tx.Exec(ctx,`UPDATE invoices SET invoice_number=$1,status='issued',issue_date=$2,subtotal_amount=$3::numeric,discount_amount=$4::numeric,tax_amount=$5::numeric,total_amount=$6::numeric,issued_at=NOW(),updated_at=NOW() WHERE id=$7`,number,issueDate,subtotalAmount,discountAmount,taxAmount,totalAmount,invoiceID)
  if err!=nil{return fmt.Errorf("terbitkan invoice otomatis: %w",err)}
 }
 var invoiceTotal,invoicePaid string
 if err=tx.QueryRow(ctx,"SELECT total_amount::text,amount_paid::text FROM invoices WHERE id=$1",invoiceID).Scan(&invoiceTotal,&invoicePaid);err!=nil{return err}
 var itineraryID string
 var random [5]byte
 if _,err=rand.Read(random[:]);err!=nil{return err}
 itineraryNumber:="ITN-"+time.Now().In(mustLocation("Asia/Makassar")).Format("200601")+"-"+strings.ToUpper(hex.EncodeToString(random[:]))
 err=tx.QueryRow(ctx,`INSERT INTO booking_itineraries(booking_id,customer_id,itinerary_number,title,customer_snapshot) VALUES($1,$2,$3,'Itinerary Perjalanan',jsonb_build_object('name',$4::text,'email',$5::text,'phone',$6::text)) ON CONFLICT(booking_id) DO UPDATE SET updated_at=booking_itineraries.updated_at RETURNING id::text`,bookingID,customerID,itineraryNumber,customerName,customerEmail,customerPhone).Scan(&itineraryID)
 if err!=nil{return fmt.Errorf("buat itinerary booking: %w",err)}
 _,err=tx.Exec(ctx,`INSERT INTO booking_itinerary_items(itinerary_id,booking_item_id,title_snapshot,product_type,starts_at,ends_at,quantity,sort_order) SELECT $1,bi.id,COALESCE(NULLIF(bi.title_snapshot,''),p.name),p.product_type,bi.starts_at,bi.ends_at,bi.quantity,ROW_NUMBER() OVER(ORDER BY bi.starts_at,bi.created_at)::integer FROM booking_items bi JOIN catalog_products p ON p.id=bi.product_id WHERE bi.booking_id=$2 ON CONFLICT(booking_item_id) DO NOTHING`,itineraryID,bookingID)
 if err!=nil{return fmt.Errorf("salin jadwal layanan ke itinerary: %w",err)}
 paid:=false
 if err=tx.QueryRow(ctx,"SELECT $1::numeric>0 AND $2::numeric>=$1::numeric",invoiceTotal,invoicePaid).Scan(&paid);err!=nil{return err}
 type voucherSource struct{id,title,productType,starts,ends,currency,quantity,instructions string; terms []byte}
 rows,err:=tx.Query(ctx,`SELECT bi.id::text,COALESCE(NULLIF(bi.title_snapshot,''),p.name),p.product_type,bi.starts_at::text,bi.ends_at::text,bi.currency::text,bi.quantity::text,COALESCE(p.content->'voucher_terms',p.content->'terms','{}'::jsonb),COALESCE(NULLIF(p.content->>'redemption_instructions',''),'Tunjukkan voucher ini kepada petugas layanan.') FROM booking_items bi JOIN catalog_products p ON p.id=bi.product_id WHERE bi.booking_id=$1 ORDER BY bi.created_at,bi.id`,bookingID)
 if err!=nil{return err}
 sources:=[]voucherSource{}
 for rows.Next(){var s voucherSource;if err=rows.Scan(&s.id,&s.title,&s.productType,&s.starts,&s.ends,&s.currency,&s.quantity,&s.terms,&s.instructions);err!=nil{rows.Close();return err};sources=append(sources,s)}
 rows.Close();if rows.Err()!=nil{return rows.Err()}
 for _,s:=range sources{
  var exists bool
  if err=tx.QueryRow(ctx,"SELECT EXISTS(SELECT 1 FROM service_vouchers WHERE booking_item_id=$1)",s.id).Scan(&exists);err!=nil{return err}
  if exists{continue}
  var bytes [20]byte;if _,err=rand.Read(bytes[:]);err!=nil{return err}
  code:=strings.ToUpper(hex.EncodeToString(bytes[:]))
  voucherNumber:="VCH-"+time.Now().In(mustLocation("Asia/Makassar")).Format("200601")+"-"+code[:16]
  status:="pending_payment";if paid{status="issued"}
  terms:=s.terms;if len(terms)==0{terms=[]byte("{}")}
  _,err=tx.Exec(ctx,`INSERT INTO service_vouchers(booking_id,booking_item_id,customer_id,voucher_number,voucher_code,status,currency,quantity,valid_from,valid_until,service_snapshot,terms_snapshot,redemption_instructions) VALUES($1,$2,$3,$4,$5,$6,$7,$8::numeric,$9::timestamptz,$10::timestamptz,$11::jsonb,$12::jsonb,$13)`,bookingID,s.id,customerID,voucherNumber,code,status,strings.TrimSpace(s.currency),s.quantity,s.starts,s.ends,mustJSON(map[string]any{"title":s.title,"product_type":s.productType}),string(terms),s.instructions)
  if err!=nil{return fmt.Errorf("buat voucher layanan %s: %w",s.title,err)}
 }
 return nil
}

func (a *app) issueBookingDocuments(w http.ResponseWriter,r *http.Request){
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai penerbitan dokumen");return};defer tx.Rollback(r.Context())
 var status string
 err=tx.QueryRow(r.Context(),"SELECT status FROM bookings WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&status)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"booking tidak ditemukan");return};if err!=nil{writeError(w,400,"booking tidak valid");return}
 if status!="confirmed"&&status!="completed"{writeError(w,409,"dokumen pesanan hanya dapat diterbitkan untuk booking terkonfirmasi atau selesai");return}
 if err=ensureBookingDocuments(r.Context(),tx,r.PathValue("id"),r.Context().Value(sessionUserKey));err!=nil{writeError(w,500,"gagal melengkapi dokumen pesanan: "+err.Error());return}
 if status=="completed"{if _,err=tx.Exec(r.Context(),"UPDATE service_vouchers SET status='expired',updated_at=NOW() WHERE booking_id=$1 AND status IN ('pending_payment','issued')",r.PathValue("id"));err!=nil{writeError(w,500,"gagal menutup voucher booking selesai");return}}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"dokumen pesanan gagal disimpan");return}
 writeJSON(w,200,map[string]any{"issued":true,"booking_id":r.PathValue("id")})
}

func (a *app) bookingDocuments(w http.ResponseWriter,r *http.Request,member bool){
 id:=r.PathValue("id")
 var bookingCode,customerID,status string
 err:=a.db.QueryRow(r.Context(),"SELECT booking_code,customer_id::text,status FROM bookings WHERE id=$1",id).Scan(&bookingCode,&customerID,&status)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"booking tidak ditemukan");return};if err!=nil{writeError(w,400,"ID booking tidak valid");return}
 if member{owner,e:=a.memberCustomerID(r);if e!=nil||owner!=customerID{writeError(w,404,"booking tidak ditemukan");return}}
 result:=map[string]any{"booking_code":bookingCode,"booking_status":status,"invoices":[]map[string]any{},"receipts":[]map[string]any{},"vouchers":[]map[string]any{}}
 var invoiceRows pgx.Rows
 invoiceRows,err=a.db.Query(r.Context(),`SELECT id::text,invoice_number,status,currency::text,total_amount::text,amount_paid::text FROM invoices WHERE booking_id=$1 AND status<>'draft' ORDER BY created_at DESC`,id)
 if err!=nil{writeError(w,500,"gagal membaca invoice booking");return}
 invoices:=[]map[string]any{};invoiceIDs:=[]string{}
 for invoiceRows.Next(){var x map[string]any;var iid,number,st,currency,total,paid string;if e:=invoiceRows.Scan(&iid,&number,&st,&currency,&total,&paid);e!=nil{invoiceRows.Close();writeError(w,500,"gagal membaca invoice");return};x=map[string]any{"id":iid,"invoice_number":number,"status":st,"currency":strings.TrimSpace(currency),"total_amount":total,"amount_paid":paid};invoices=append(invoices,x);invoiceIDs=append(invoiceIDs,iid)}
 invoiceRows.Close();if invoiceRows.Err()!=nil{writeError(w,500,"gagal membaca invoice");return}
 receipts:=[]map[string]any{}
 rr,e:=a.db.Query(r.Context(),`SELECT id::text,receipt_number,invoice_number,amount::text,currency::text,payment_method,paid_at::text,balance_after::text FROM payment_receipts WHERE booking_id=$1 ORDER BY paid_at,id`,id)
 if e!=nil{writeError(w,500,"gagal membaca kuitansi");return}
 for rr.Next(){var rid,num,inv,amount,curr,method,paid,balance string;if e=rr.Scan(&rid,&num,&inv,&amount,&curr,&method,&paid,&balance);e!=nil{rr.Close();writeError(w,500,"gagal membaca kuitansi");return};receipts=append(receipts,map[string]any{"id":rid,"receipt_number":num,"invoice_number":inv,"amount":amount,"currency":strings.TrimSpace(curr),"payment_method":method,"paid_at":paid,"balance_after":balance})};rr.Close()
 var itinerary any
 var itID,itNum,itTitle,itStatus string
 e=a.db.QueryRow(r.Context(),"SELECT id::text,itinerary_number,title,status FROM booking_itineraries WHERE booking_id=$1",id).Scan(&itID,&itNum,&itTitle,&itStatus)
 if e==nil{
  ir,_:=a.db.Query(r.Context(),`SELECT id::text,booking_item_id::text,title_snapshot,product_type,starts_at::text,ends_at::text,quantity::text,location,pickup_details,meeting_point,vehicle_details,driver_details,notes FROM booking_itinerary_items WHERE itinerary_id=$1 ORDER BY starts_at,sort_order,id`,itID)
  items:=[]map[string]any{};if ir!=nil{for ir.Next(){var iid,bid,title,ptype,from,to,qty,loc,pickup,meeting,vehicle,driver,note string;if ir.Scan(&iid,&bid,&title,&ptype,&from,&to,&qty,&loc,&pickup,&meeting,&vehicle,&driver,&note)==nil{items=append(items,map[string]any{"id":iid,"booking_item_id":bid,"title":title,"product_type":ptype,"starts_at":from,"ends_at":to,"quantity":qty,"location":loc,"pickup_details":pickup,"meeting_point":meeting,"vehicle_details":vehicle,"driver_details":driver,"notes":note})}};ir.Close()}
  itinerary=map[string]any{"id":itID,"itinerary_number":itNum,"title":itTitle,"status":itStatus,"items":items}
 }else if !errors.Is(e,pgx.ErrNoRows){writeError(w,500,"gagal membaca itinerary");return}
 _,_=a.db.Exec(r.Context(),"UPDATE service_vouchers SET status='expired',updated_at=NOW() WHERE booking_id=$1 AND status IN ('pending_payment','issued') AND valid_until<NOW()",id)
 vr,e:=a.db.Query(r.Context(),`SELECT id::text,voucher_number,voucher_code,status,currency::text,quantity::text,quantity_redeemed::text,valid_from::text,valid_until::text,service_snapshot,terms_snapshot,redemption_instructions FROM service_vouchers WHERE booking_id=$1 AND customer_id=$2 ORDER BY created_at,id`,id,customerID)
 if e!=nil{writeError(w,500,"gagal membaca voucher");return}
 vouchers:=[]map[string]any{};for vr.Next(){var vid,num,code,st,curr,qty,redeemed,from,to,instructions string;var snapshot,termsSnapshot []byte;if e=vr.Scan(&vid,&num,&code,&st,&curr,&qty,&redeemed,&from,&to,&snapshot,&termsSnapshot,&instructions);e!=nil{vr.Close();writeError(w,500,"gagal membaca voucher");return};var service,terms any;_ = json.Unmarshal(snapshot,&service);_ = json.Unmarshal(termsSnapshot,&terms);vouchers=append(vouchers,map[string]any{"id":vid,"voucher_number":num,"voucher_code":code,"status":st,"currency":strings.TrimSpace(curr),"quantity":qty,"quantity_redeemed":redeemed,"valid_from":from,"valid_until":to,"service":service,"terms":terms,"redemption_instructions":instructions})};vr.Close()
 result["invoices"]=invoices;result["receipts"]=receipts;result["itinerary"]=itinerary;result["vouchers"]=vouchers
 writeJSON(w,200,result)
}

func (a *app) adminBookingDocuments(w http.ResponseWriter,r *http.Request){a.bookingDocuments(w,r,false)}
func (a *app) memberBookingDocuments(w http.ResponseWriter,r *http.Request){a.bookingDocuments(w,r,true)}

func (a *app) updateItineraryItem(w http.ResponseWriter,r *http.Request){
 var in struct{Location string `json:"location"`;Pickup string `json:"pickup_details"`;Meeting string `json:"meeting_point"`;Vehicle string `json:"vehicle_details"`;Driver string `json:"driver_details"`;Notes string `json:"notes"`}
 if !decodeJSON(w,r,&in,12<<10){return}
 for _,v:=range []string{in.Location,in.Pickup,in.Meeting,in.Vehicle,in.Driver,in.Notes}{if len(v)>1000{writeError(w,400,"detail operasional maksimal 1000 karakter");return}}
 tag,err:=a.db.Exec(r.Context(),`UPDATE booking_itinerary_items SET location=$1,pickup_details=$2,meeting_point=$3,vehicle_details=$4,driver_details=$5,notes=$6,updated_at=NOW() WHERE id=$7`,strings.TrimSpace(in.Location),strings.TrimSpace(in.Pickup),strings.TrimSpace(in.Meeting),strings.TrimSpace(in.Vehicle),strings.TrimSpace(in.Driver),strings.TrimSpace(in.Notes),r.PathValue("id"))
 if err!=nil{writeError(w,500,"gagal memperbarui operasional itinerary");return};if tag.RowsAffected()==0{writeError(w,404,"item itinerary tidak ditemukan");return};writeJSON(w,200,map[string]any{"updated":true})
}

func (a *app) redeemServiceVoucher(w http.ResponseWriter,r *http.Request){
 key:=strings.TrimSpace(r.Header.Get("Idempotency-Key"));if key==""||len(key)>128{writeError(w,400,"Idempotency-Key wajib dan maksimal 128 karakter");return}
 var in struct{Quantity string `json:"quantity"`;Note string `json:"note"`}
 if !decodeJSON(w,r,&in,4<<10){return};if in.Quantity==""{in.Quantity="1"};if len(in.Note)>500{writeError(w,400,"catatan terlalu panjang");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai penukaran");return};defer tx.Rollback(r.Context())
 var existingVoucher string
 err=tx.QueryRow(r.Context(),"SELECT voucher_id::text FROM service_voucher_redemptions WHERE idempotency_key=$1",key).Scan(&existingVoucher)
 if err==nil{var redeemed,status string;if err=tx.QueryRow(r.Context(),"SELECT quantity_redeemed::text,status FROM service_vouchers WHERE id=$1",existingVoucher).Scan(&redeemed,&status);err!=nil{writeError(w,500,"gagal membaca penukaran sebelumnya");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal membaca penukaran sebelumnya");return};writeJSON(w,200,map[string]any{"redeemed":redeemed,"status":status,"idempotent_replay":true});return}
 if !errors.Is(err,pgx.ErrNoRows){writeError(w,500,"gagal memeriksa idempotensi penukaran");return}
 var status,quantity,redeemed,from,to string
 err=tx.QueryRow(r.Context(),`SELECT status,quantity::text,quantity_redeemed::text,valid_from::text,valid_until::text FROM service_vouchers WHERE id=$1 FOR UPDATE`,r.PathValue("id")).Scan(&status,&quantity,&redeemed,&from,&to)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"voucher tidak ditemukan");return};if err!=nil{writeError(w,400,"voucher tidak valid");return}
 if status!="issued"{writeError(w,409,"voucher belum aktif atau sudah ditutup");return}
 var valid bool
 if err=tx.QueryRow(r.Context(),`SELECT $1::numeric>0 AND $2::numeric+$1::numeric<=$3::numeric AND NOW() BETWEEN $4::timestamptz AND $5::timestamptz`,in.Quantity,redeemed,quantity,from,to).Scan(&valid);err!=nil||!valid{writeError(w,409,"jumlah penukaran atau masa berlaku voucher tidak valid");return}
 var newRedeemed,newStatus string
 err=tx.QueryRow(r.Context(),`UPDATE service_vouchers SET quantity_redeemed=quantity_redeemed+$1::numeric,status=CASE WHEN quantity_redeemed+$1::numeric=quantity THEN 'redeemed' ELSE 'issued' END,redeemed_at=CASE WHEN quantity_redeemed+$1::numeric=quantity THEN NOW() ELSE redeemed_at END,updated_at=NOW() WHERE id=$2 RETURNING quantity_redeemed::text,status`,in.Quantity,r.PathValue("id")).Scan(&newRedeemed,&newStatus)
 if err!=nil{writeError(w,500,"gagal mencatat penukaran voucher");return}
 _,err=tx.Exec(r.Context(),`INSERT INTO service_voucher_redemptions(voucher_id,quantity,note,redeemed_by_admin_id,idempotency_key) VALUES($1,$2::numeric,$3,$4,$5)`,r.PathValue("id"),in.Quantity,strings.TrimSpace(in.Note),r.Context().Value(sessionUserKey),key)
 if err!=nil{writeError(w,500,"gagal menyimpan audit penukaran");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"penukaran voucher gagal disimpan");return}
 writeJSON(w,200,map[string]any{"redeemed":newRedeemed,"status":newStatus,"idempotent_replay":false})
}

func (a *app) verifyServiceVoucher(w http.ResponseWriter,r *http.Request){
 var code,num,status,title,from,to,quantity,redeemed string
 voucherCode:=strings.ToUpper(strings.TrimSpace(r.PathValue("code")))
 _,_=a.db.Exec(r.Context(),"UPDATE service_vouchers SET status='expired',updated_at=NOW() WHERE voucher_code=$1 AND status IN ('issued','pending_payment') AND valid_until<NOW()",voucherCode)
 err:=a.db.QueryRow(r.Context(),`SELECT v.voucher_code,v.voucher_number,v.status,COALESCE(v.service_snapshot->>'title','Layanan Bali Trans'),v.valid_from::text,v.valid_until::text,v.quantity::text,v.quantity_redeemed::text FROM service_vouchers v WHERE v.voucher_code=$1`,voucherCode).Scan(&code,&num,&status,&title,&from,&to,&quantity,&redeemed)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"voucher tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal memverifikasi voucher");return}
 if strings.HasPrefix(r.URL.Path,"/voucher/"){
  label:=map[string]string{"issued":"BERLAKU","pending_payment":"MENUNGGU PELUNASAN","redeemed":"SUDAH DITEBUS","expired":"KEDALUWARSA","void":"DIBATALKAN"}[status];if label==""{label=strings.ToUpper(status)}
  w.Header().Set("Content-Type","text/html; charset=utf-8");w.Header().Set("Cache-Control","no-store")
  _,_=fmt.Fprintf(w,`<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Verifikasi E-voucher · Bali Trans</title><style>body{font:16px/1.5 system-ui,sans-serif;background:#f4f7fa;color:#18324d;margin:0;padding:28px 16px}.card{max-width:520px;margin:5vh auto;background:#fff;border:1px solid #e1e8ef;border-radius:16px;padding:26px;box-shadow:0 8px 28px #102d4d12}.brand{font-weight:800;letter-spacing:.12em;color:#102d4d}.status{display:inline-block;padding:7px 12px;border-radius:8px;background:#eaf3f6;font-weight:700;margin:14px 0}.muted{color:#65778a;font-size:13px}.value{font-weight:650;overflow-wrap:anywhere}</style><main class="card"><div class="brand">BALI TRANS</div><p class="muted">VERIFIKASI E-VOUCHER</p><h1>%s</h1><div class="status">%s</div><p class="muted">Layanan</p><p class="value">%s</p><p class="muted">Masa berlaku</p><p class="value">%s — %s</p><p class="muted">Kuantitas</p><p class="value">%s · Digunakan %s</p><p class="muted">Halaman verifikasi resmi Bali Trans. Status voucher diperiksa langsung dari sistem.</p></main></html>`,html.EscapeString(num),html.EscapeString(label),html.EscapeString(title),html.EscapeString(from),html.EscapeString(to),html.EscapeString(quantity),html.EscapeString(redeemed))
  return
 }
 writeJSON(w,200,map[string]any{"voucher_number":num,"status":status,"service":title,"valid_from":from,"valid_until":to,"quantity":quantity,"quantity_redeemed":redeemed})
}

func (a *app) itineraryPDF(w http.ResponseWriter,r *http.Request,member bool){
 var id,number,bookingCode,title,status,customerID string
 query:=`SELECT i.id::text,i.itinerary_number,b.booking_code,i.title,i.status,i.customer_id::text FROM booking_itineraries i JOIN bookings b ON b.id=i.booking_id WHERE i.id=$1`
 err:=a.db.QueryRow(r.Context(),query,r.PathValue("id")).Scan(&id,&number,&bookingCode,&title,&status,&customerID)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"itinerary tidak ditemukan");return};if err!=nil{writeError(w,400,"itinerary tidak valid");return}
 if member{owner,e:=a.memberCustomerID(r);if e!=nil||owner!=customerID{writeError(w,404,"itinerary tidak ditemukan");return}}
 lines:=[]string{"BALI TRANS","ITINERARY","ITINERARY: "+number,"Kode booking: "+bookingCode,"Status: "+status,""}
 rows,e:=a.db.Query(r.Context(),`SELECT title_snapshot,product_type,starts_at::text,ends_at::text,quantity::text,location,pickup_details,meeting_point,vehicle_details,driver_details,notes FROM booking_itinerary_items WHERE itinerary_id=$1 ORDER BY starts_at,sort_order,id`,id)
 if e!=nil{writeError(w,500,"gagal membaca item itinerary");return}
 for rows.Next(){var title,ptype,from,to,qty,loc,pickup,meeting,vehicle,driver,note string;if e=rows.Scan(&title,&ptype,&from,&to,&qty,&loc,&pickup,&meeting,&vehicle,&driver,&note);e!=nil{rows.Close();writeError(w,500,"gagal membaca itinerary");return};lines=append(lines,title+" ("+ptype+")","Waktu: "+from+" - "+to,"Jumlah: "+qty);if loc!=""{lines=append(lines,"Lokasi: "+loc)};if pickup!=""{lines=append(lines,"Penjemputan: "+pickup)};if meeting!=""{lines=append(lines,"Meeting point: "+meeting)};if vehicle!=""{lines=append(lines,"Kendaraan: "+vehicle)};if driver!=""{lines=append(lines,"Pengemudi: "+driver)};if note!=""{lines=append(lines,"Catatan: "+note)};lines=append(lines,"")}
 rows.Close();pdf:=buildInvoicePDF(lines);w.Header().Set("Content-Type","application/pdf");w.Header().Set("Cache-Control","private, no-store");w.Header().Set("Content-Disposition",fmt.Sprintf("attachment; filename=%q",number+".pdf"));w.WriteHeader(200);_,_=w.Write(pdf)
}
func (a *app) adminItineraryPDF(w http.ResponseWriter,r *http.Request){a.itineraryPDF(w,r,false)}
func (a *app) memberItineraryPDF(w http.ResponseWriter,r *http.Request){a.itineraryPDF(w,r,true)}

func (a *app) voucherPDF(w http.ResponseWriter,r *http.Request,member bool){
 _,_=a.db.Exec(r.Context(),"UPDATE service_vouchers SET status='expired',updated_at=NOW() WHERE id=$1 AND status IN ('issued','pending_payment') AND valid_until<NOW()",r.PathValue("id"))
 var id,number,code,status,title,from,to,qty,redeemed,instructions,customerID string
 var termsSnapshot []byte
 err:=a.db.QueryRow(r.Context(),`SELECT v.id::text,v.voucher_number,v.voucher_code,v.status,COALESCE(v.service_snapshot->>'title','Layanan Bali Trans'),v.valid_from::text,v.valid_until::text,v.quantity::text,v.quantity_redeemed::text,v.redemption_instructions,v.customer_id::text,v.terms_snapshot FROM service_vouchers v WHERE v.id=$1`,r.PathValue("id")).Scan(&id,&number,&code,&status,&title,&from,&to,&qty,&redeemed,&instructions,&customerID,&termsSnapshot)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"voucher tidak ditemukan");return};if err!=nil{writeError(w,400,"voucher tidak valid");return}
 if member{owner,e:=a.memberCustomerID(r);if e!=nil||owner!=customerID{writeError(w,404,"voucher tidak ditemukan");return}}
 verifyURL:="https://bali-trans-api-production.up.railway.app/voucher/"+code
 lines:=[]string{"BALI TRANS","SERVICE VOUCHER","VOUCHER: "+number,"Layanan: "+title,"Status: "+status,"Kode verifikasi: "+code,"Verifikasi: "+verifyURL,"Berlaku: "+from+" - "+to,"Kuantitas: "+qty,"Telah digunakan: "+redeemed,"","Petunjuk: "+instructions}
 if len(termsSnapshot)>0&&string(termsSnapshot)!="{}"&&string(termsSnapshot)!="null"{lines=append(lines,"Syarat & ketentuan: "+string(termsSnapshot))}
 lines=append(lines,"","Tunjukkan kode verifikasi ini kepada petugas Bali Trans.")
 pdf:=buildInvoicePDF(lines);w.Header().Set("Content-Type","application/pdf");w.Header().Set("Cache-Control","private, no-store");w.Header().Set("Content-Disposition",fmt.Sprintf("attachment; filename=%q",number+".pdf"));w.WriteHeader(200);_,_=w.Write(pdf)
}
func (a *app) adminVoucherPDF(w http.ResponseWriter,r *http.Request){a.voucherPDF(w,r,false)}
func (a *app) memberVoucherPDF(w http.ResponseWriter,r *http.Request){a.voucherPDF(w,r,true)}
