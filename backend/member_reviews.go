package main

import (
 "errors"
 "net/http"
 "strings"

 "github.com/jackc/pgx/v5"
)

func (a *app) memberReviews(w http.ResponseWriter,r *http.Request) {
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 switch r.Method {
 case http.MethodGet:
  rows,err:=a.db.Query(r.Context(),`SELECT id::text,booking_id::text,booking_item_id::text,COALESCE(product_id::text,''),rating,title,body,status,admin_response,created_at::text,updated_at::text FROM customer_reviews WHERE customer_id=$1 ORDER BY created_at DESC LIMIT 50`,customerID)
  if err!=nil{writeError(w,500,"gagal membaca review");return};defer rows.Close();items:=[]map[string]any{}
  for rows.Next(){var id,bid,item,pid,title,body,status,response,created,updated string;var rating int;if err:=rows.Scan(&id,&bid,&item,&pid,&rating,&title,&body,&status,&response,&created,&updated);err!=nil{writeError(w,500,"gagal membaca review");return};items=append(items,map[string]any{"id":id,"booking_id":bid,"booking_item_id":item,"product_id":pid,"rating":rating,"title":title,"body":body,"status":status,"admin_response":response,"created_at":created,"updated_at":updated})}
  if rows.Err()!=nil{writeError(w,500,"gagal membaca review");return};writeJSON(w,200,map[string]any{"items":items})
 case http.MethodPost:
  var in struct{BookingID string `json:"booking_id"`;BookingItemID string `json:"booking_item_id"`;Rating int `json:"rating"`;Title string `json:"title"`;Body string `json:"body"`}
  if !decodeJSON(w,r,&in,12<<10){return};in.Title=strings.TrimSpace(in.Title);in.Body=strings.TrimSpace(in.Body)
  if in.Rating<1||in.Rating>5||len(in.Title)>160||len(in.Body)<20||len(in.Body)>3000{writeError(w,400,"rating harus 1–5 dan isi review 20–3000 karakter");return}
  var productID string;err:=a.db.QueryRow(r.Context(),`SELECT bi.product_id::text FROM booking_items bi JOIN bookings b ON b.id=bi.booking_id WHERE bi.id=$1 AND b.id=$2 AND b.customer_id=$3 AND b.status='completed'`,in.BookingItemID,in.BookingID,customerID).Scan(&productID)
  if errors.Is(err,pgx.ErrNoRows){writeError(w,409,"review hanya dapat dibuat untuk item booking Anda yang sudah selesai");return};if err!=nil{writeError(w,500,"gagal memeriksa kelayakan review");return}
  tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal menyimpan review");return};defer tx.Rollback(r.Context())
  var id string;err=tx.QueryRow(r.Context(),`INSERT INTO customer_reviews(customer_id,booking_id,booking_item_id,product_id,rating,title,body) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id::text`,customerID,in.BookingID,in.BookingItemID,productID,in.Rating,in.Title,in.Body).Scan(&id)
  if err!=nil{writeError(w,409,"review untuk item booking ini sudah pernah dibuat atau data tidak valid");return}
  _,err=tx.Exec(r.Context(),`INSERT INTO customer_review_revisions(review_id,rating,title,body,status,changed_by_customer_id,change_note) VALUES($1,$2,$3,$4,'pending',$5,'review dibuat')`,id,in.Rating,in.Title,in.Body,customerID)
  if err!=nil{writeError(w,500,"gagal mencatat riwayat review");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyelesaikan review");return};writeJSON(w,201,map[string]string{"id":id,"status":"pending"})
 default:writeError(w,405,"metode tidak didukung")
 }
}

func (a *app) memberReviewUpdate(w http.ResponseWriter,r *http.Request) {
 customerID,err:=a.memberCustomerID(r);if err!=nil{writeError(w,401,"akun member tidak ditemukan");return}
 var in struct{Rating int `json:"rating"`;Title string `json:"title"`;Body string `json:"body"`}
 if !decodeJSON(w,r,&in,12<<10){return};in.Title=strings.TrimSpace(in.Title);in.Body=strings.TrimSpace(in.Body)
 if in.Rating<1||in.Rating>5||len(in.Title)>160||len(in.Body)<20||len(in.Body)>3000{writeError(w,400,"rating harus 1–5 dan isi review 20–3000 karakter");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memperbarui review");return};defer tx.Rollback(r.Context())
 var oldRating int;var oldTitle,oldBody,oldStatus string
 err=tx.QueryRow(r.Context(),`SELECT rating,title,body,status FROM customer_reviews WHERE id=$1 AND customer_id=$2 FOR UPDATE`,r.PathValue("id"),customerID).Scan(&oldRating,&oldTitle,&oldBody,&oldStatus)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"review tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca review");return}
 _,err=tx.Exec(r.Context(),`INSERT INTO customer_review_revisions(review_id,rating,title,body,status,changed_by_customer_id,change_note) SELECT id,rating,title,body,status,$2,'snapshot sebelum diedit' FROM customer_reviews WHERE id=$1`,r.PathValue("id"),customerID)
 if err==nil{_,err=tx.Exec(r.Context(),`UPDATE customer_reviews SET rating=$1,title=$2,body=$3,status='pending',moderator_note='',moderated_by=NULL,moderated_at=NULL,updated_at=NOW() WHERE id=$4 AND customer_id=$5`,in.Rating,in.Title,in.Body,r.PathValue("id"),customerID)}
 if err!=nil{writeError(w,500,"gagal menyimpan perubahan review");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyelesaikan perubahan review");return};writeJSON(w,200,map[string]string{"status":"pending","message":"Review diperbarui dan masuk moderasi ulang."})
}

func (a *app) adminReviews(w http.ResponseWriter,r *http.Request) {
 status:=strings.TrimSpace(r.URL.Query().Get("status"));if status!=""&&status!="pending"&&status!="published"&&status!="rejected"{writeError(w,400,"status review tidak valid");return}
 rows,err:=a.db.Query(r.Context(),`SELECT r.id::text,r.customer_id::text,c.full_name,r.booking_id::text,r.booking_item_id::text,COALESCE(r.product_id::text,''),r.rating,r.title,r.body,r.status,r.moderator_note,r.admin_response,r.created_at::text FROM customer_reviews r JOIN customers c ON c.id=r.customer_id WHERE ($1='' OR r.status=$1) ORDER BY r.created_at DESC LIMIT 100`,status)
 if err!=nil{writeError(w,500,"gagal membaca review");return};defer rows.Close();items:=[]map[string]any{}
 for rows.Next(){var id,cid,name,bid,item,pid,title,body,st,note,response,created string;var rating int;if err:=rows.Scan(&id,&cid,&name,&bid,&item,&pid,&rating,&title,&body,&st,&note,&response,&created);err!=nil{writeError(w,500,"gagal membaca review");return};items=append(items,map[string]any{"id":id,"customer_id":cid,"customer_name":name,"booking_id":bid,"booking_item_id":item,"product_id":pid,"rating":rating,"title":title,"body":body,"status":st,"moderator_note":note,"admin_response":response,"created_at":created})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca review");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}

func (a *app) adminReviewModerate(w http.ResponseWriter,r *http.Request) {
 var in struct{Status string `json:"status"`;Note string `json:"moderator_note"`;Response string `json:"admin_response"`}
 if !decodeJSON(w,r,&in,8<<10){return};in.Status=strings.TrimSpace(in.Status);in.Note=strings.TrimSpace(in.Note);in.Response=strings.TrimSpace(in.Response)
 if in.Status!="published"&&in.Status!="rejected"||len(in.Note)>1000||len(in.Response)>2000{writeError(w,400,"keputusan moderasi review tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai moderasi");return};defer tx.Rollback(r.Context())
 var rating int;var title,body,status string
 err=tx.QueryRow(r.Context(),`SELECT rating,title,body,status FROM customer_reviews WHERE id=$1 FOR UPDATE`,r.PathValue("id")).Scan(&rating,&title,&body,&status)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"review tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca review");return}
 _,err=tx.Exec(r.Context(),`INSERT INTO customer_review_revisions(review_id,rating,title,body,status,changed_by_admin_id,change_note) VALUES($1,$2,$3,$4,$5,$6,'moderasi')`,r.PathValue("id"),rating,title,body,status,r.Context().Value(sessionUserKey))
 if err==nil{_,err=tx.Exec(r.Context(),`UPDATE customer_reviews SET status=$1,moderator_note=$2,admin_response=$3,moderated_by=$4,moderated_at=NOW(),updated_at=NOW() WHERE id=$5`,in.Status,in.Note,in.Response,r.Context().Value(sessionUserKey),r.PathValue("id"))}
 if err!=nil{writeError(w,500,"gagal menyimpan moderasi");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyelesaikan moderasi");return};writeJSON(w,200,map[string]string{"status":in.Status})
}
