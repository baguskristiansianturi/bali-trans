package main

import (
 "bytes"
 "encoding/json"
 "errors"
 "net/http"
 "strconv"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
)

func (a *app) memberCustomerID(r *http.Request) (string,error) {
 var id string
 err:=a.db.QueryRow(r.Context(),"SELECT customer_id::text FROM customer_accounts WHERE id=$1 AND status='active'",memberAccountID(r)).Scan(&id)
 return id,err
}

func (a *app) memberCart(w http.ResponseWriter,r *http.Request) {
 accountID:=memberAccountID(r)
 switch r.Method {
 case http.MethodGet:
  rows,err:=a.db.Query(r.Context(),`SELECT ci.id::text,ci.item_type,ci.item_ref,ci.quantity,ci.created_at::text,COALESCE(p.name,'') FROM customer_carts c JOIN customer_cart_items ci ON ci.cart_id=c.id LEFT JOIN catalog_products p ON ci.item_type='product' AND (p.id::text=ci.item_ref OR p.slug=ci.item_ref) WHERE c.account_id=$1 ORDER BY ci.created_at DESC`,accountID)
  if err!=nil {writeError(w,500,"gagal membaca keranjang");return};defer rows.Close()
  items:=[]map[string]any{}
  for rows.Next(){var id,typ,ref,created,title string;var qty int;if err:=rows.Scan(&id,&typ,&ref,&qty,&created,&title);err!=nil{writeError(w,500,"gagal membaca keranjang");return};items=append(items,map[string]any{"id":id,"item_type":typ,"item_ref":ref,"quantity":qty,"created_at":created,"title":title})}
  if rows.Err()!=nil{writeError(w,500,"gagal membaca keranjang");return};writeJSON(w,200,map[string]any{"items":items})
 case http.MethodPost:
  var in struct{Type string `json:"item_type"`;Ref string `json:"item_ref"`;Quantity int `json:"quantity"`}
  if !decodeJSON(w,r,&in,8<<10){return};in.Type=strings.TrimSpace(in.Type);in.Ref=strings.TrimSpace(in.Ref);if in.Quantity==0{in.Quantity=1}
  if in.Type!="product"||in.Ref==""||len(in.Ref)>180||in.Quantity<1||in.Quantity>99{writeError(w,400,"item keranjang tidak valid");return}
  var productID string
  err:=a.db.QueryRow(r.Context(),"SELECT id::text FROM catalog_products WHERE (id::text=$1 OR slug=$1) AND status='published'",in.Ref).Scan(&productID)
  if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"produk tidak tersedia");return};if err!=nil{writeError(w,500,"gagal memeriksa produk");return}
  tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal membuka keranjang");return};defer tx.Rollback(r.Context())
  var cartID string;err=tx.QueryRow(r.Context(),"INSERT INTO customer_carts(account_id) VALUES($1) ON CONFLICT(account_id) DO UPDATE SET updated_at=NOW() RETURNING id::text",accountID).Scan(&cartID)
  if err==nil{_,err=tx.Exec(r.Context(),`INSERT INTO customer_cart_items(cart_id,item_type,item_ref,quantity) VALUES($1,'product',$2,$3) ON CONFLICT(cart_id,item_type,item_ref) DO UPDATE SET quantity=LEAST(customer_cart_items.quantity+EXCLUDED.quantity,99)`,cartID,productID,in.Quantity)}
  if err!=nil{writeError(w,500,"gagal menyimpan keranjang");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyelesaikan keranjang");return};writeJSON(w,201,map[string]string{"status":"added"})
 case http.MethodPatch:
  var in struct{Quantity int `json:"quantity"`}
  if !decodeJSON(w,r,&in,4<<10){return};if in.Quantity<1||in.Quantity>99{writeError(w,400,"quantity harus 1 sampai 99");return}
  tag,err:=a.db.Exec(r.Context(),`UPDATE customer_cart_items ci SET quantity=$1 FROM customer_carts c WHERE ci.cart_id=c.id AND c.account_id=$2 AND ci.id=$3`,in.Quantity,accountID,r.PathValue("id"))
  if err!=nil{writeError(w,500,"gagal memperbarui keranjang");return};if tag.RowsAffected()==0{writeError(w,404,"item keranjang tidak ditemukan");return};writeJSON(w,200,map[string]string{"status":"updated"})
 case http.MethodDelete:
  tag,err:=a.db.Exec(r.Context(),`DELETE FROM customer_cart_items ci USING customer_carts c WHERE ci.cart_id=c.id AND c.account_id=$1 AND ci.id=$2`,accountID,r.PathValue("id"))
  if err!=nil{writeError(w,500,"gagal menghapus keranjang");return};if tag.RowsAffected()==0{writeError(w,404,"item keranjang tidak ditemukan");return};w.WriteHeader(http.StatusNoContent)
 default:writeError(w,405,"metode tidak didukung")
 }
}

func (a *app) memberBookings(w http.ResponseWriter,r *http.Request) {
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 switch r.Method {
 case http.MethodGet:
  limit:=20;if raw:=r.URL.Query().Get("limit");raw!=""{v,e:=strconv.Atoi(raw);if e!=nil||v<1||v>50{writeError(w,400,"limit harus 1 sampai 50");return};limit=v}
  rows,err:=a.db.Query(r.Context(),"SELECT id::text FROM bookings WHERE customer_id=$1 ORDER BY created_at DESC,id LIMIT $2",customerID,limit)
  if err!=nil{writeError(w,500,"gagal membaca pemesanan");return};ids:=[]string{};for rows.Next(){var id string;if err:=rows.Scan(&id);err!=nil{rows.Close();writeError(w,500,"gagal membaca pemesanan");return};ids=append(ids,id)};rows.Close()
  items:=[]any{};for _,id:=range ids{item,e:=readBooking(r.Context(),a,id);if e!=nil{writeError(w,500,"gagal membaca detail pemesanan");return};items=append(items,item)}
  writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
 case http.MethodPost:
  var in bookingCreateInput
  if !decodeJSON(w,r,&in,32<<10){return}
  in.CustomerID=customerID
  var name,email,phone string
  if err:=a.db.QueryRow(r.Context(),"SELECT c.full_name,a.email,COALESCE(c.phone,'') FROM customer_accounts a JOIN customers c ON c.id=a.customer_id WHERE a.id=$1",memberAccountID(r)).Scan(&name,&email,&phone);err!=nil{writeError(w,401,"profil member tidak ditemukan");return}
  in.CustomerName=name;in.CustomerEmail=email;in.CustomerPhone=phone;in.SourceChannel="website"
  if in.PaymentMethod==""{in.PaymentMethod="pay_on_arrival"}
  if in.PaymentMethod!="pay_on_arrival"{writeError(w,400,"metode pembayaran belum tersedia");return}
  body,err:=json.Marshal(in);if err!=nil{writeError(w,400,"data booking tidak valid");return}
  clone:=r.Clone(r.Context());clone.Body=httpBody(body);clone.Header=r.Header.Clone();clone.Header.Set("Content-Type","application/json")
  a.createBooking(w,clone)
 default:writeError(w,405,"metode tidak didukung")
 }
}

func httpBody(b []byte) *readCloser { return &readCloser{Reader:bytes.NewReader(b)} }
type readCloser struct{*bytes.Reader}
func (r *readCloser) Close()error{return nil}

func (a *app) memberBookingDetail(w http.ResponseWriter,r *http.Request) {
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 id:=r.PathValue("id");var owns bool
 if err:=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM bookings WHERE id=$1 AND customer_id=$2)",id,customerID).Scan(&owns);err!=nil{writeError(w,500,"gagal memeriksa pemesanan");return}
 if !owns{writeError(w,404,"pemesanan tidak ditemukan");return}
 item,err:=readBooking(r.Context(),a,id);if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"pemesanan tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca pemesanan");return};writeJSON(w,200,item)
}

func (a *app) memberInvoices(w http.ResponseWriter,r *http.Request) {
 w.Header().Set("Cache-Control","private, no-store")
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 if r.Method==http.MethodGet&&r.PathValue("id")=="" {
  rows,err:=a.db.Query(r.Context(),`SELECT id::text,invoice_number,document_type,status,currency::text,total_amount::text,amount_paid::text,COALESCE(issue_date::text,''),COALESCE(due_date::text,''),created_at::text FROM invoices WHERE customer_id=$1 AND status<>'draft' ORDER BY created_at DESC,id DESC LIMIT 50`,customerID)
  if err!=nil{writeError(w,500,"gagal membaca invoice");return};defer rows.Close();items:=[]map[string]any{}
  for rows.Next(){var id,num,kind,status,currency,total,paid,issue,due,created string;if err:=rows.Scan(&id,&num,&kind,&status,&currency,&total,&paid,&issue,&due,&created);err!=nil{writeError(w,500,"gagal membaca invoice");return};items=append(items,map[string]any{"id":id,"invoice_number":num,"document_type":kind,"status":status,"currency":strings.TrimSpace(currency),"total_amount":total,"amount_paid":paid,"issue_date":issue,"due_date":due,"created_at":created})}
  if rows.Err()!=nil{writeError(w,500,"gagal membaca invoice");return};writeJSON(w,200,map[string]any{"items":items});return
 }
 id:=r.PathValue("id");var owns bool
 if err:=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM invoices WHERE id=$1 AND customer_id=$2 AND status<>'draft')",id,customerID).Scan(&owns);err!=nil{writeError(w,500,"gagal memeriksa invoice");return}
 if !owns{writeError(w,404,"invoice tidak ditemukan");return}
 data,err:=invoiceDetail(r.Context(),a.db,id);if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"invoice tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca invoice");return};writeJSON(w,200,data)
}

func (a *app) memberCheckoutQuote(w http.ResponseWriter,r *http.Request) {
 var in struct {
  ProductID string `json:"product_id"`
  RateID string `json:"rate_id"`
  StartsAt string `json:"starts_at"`
  EndsAt string `json:"ends_at"`
  PassengerCount int `json:"passenger_count"`
  ServiceTimezone string `json:"service_timezone"`
 }
 if !decodeJSON(w,r,&in,12<<10){return}
 in.ProductID=strings.TrimSpace(in.ProductID);in.RateID=strings.TrimSpace(in.RateID)
 in.ServiceTimezone=strings.TrimSpace(in.ServiceTimezone);if in.ServiceTimezone==""{in.ServiceTimezone="Asia/Makassar"}
 if in.ProductID==""||in.RateID==""||in.PassengerCount<1||in.PassengerCount>1000{writeError(w,400,"produk, pilihan harga, dan jumlah peserta wajib valid");return}
 if _,err:=time.LoadLocation(in.ServiceTimezone);err!=nil{writeError(w,400,"zona waktu layanan tidak valid");return}
 start,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.StartsAt));if err!=nil{writeError(w,400,"waktu mulai harus RFC3339");return}
 end,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.EndsAt));if err!=nil||!end.After(start){writeError(w,400,"waktu selesai harus setelah waktu mulai");return}
 price,err:=calculatePricing(r.Context(),a.db,in.ProductID,in.RateID,start,end,in.ServiceTimezone,in.PassengerCount,"",false)
 if err!=nil{writeError(w,http.StatusConflict,err.Error());return}
 var productType string;if err=a.db.QueryRow(r.Context(),"SELECT product_type FROM catalog_products WHERE id=$1",in.ProductID).Scan(&productType);err!=nil{writeError(w,409,"produk tidak ditemukan");return};if err=validateTourBookingLeadTime(r.Context(),a.db,in.ProductID,start,time.Now().UTC());err!=nil{writeError(w,409,err.Error());return};if productType=="car_rental"{available,checkErr:=hasAvailableRentalFleet(r.Context(),a.db,in.ProductID,start,end,in.PassengerCount);if checkErr!=nil{writeError(w,500,"gagal memeriksa kalender armada");return};if !available{writeError(w,409,"Armada tidak tersedia pada jadwal tersebut. Silakan pilih tanggal atau kendaraan lain.");return}}
 writeJSON(w,http.StatusOK,map[string]any{"pricing":price,"payment_method":"pay_on_arrival","payment_label":"Bayar nanti di lokasi layanan","payment_gateway_enabled":false,"booking_status":"inquiry","calculated_at":time.Now().UTC().Format(time.RFC3339Nano)})
}
