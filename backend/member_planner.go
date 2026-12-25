package main

import (
 "net/http"
 "strings"
 "time"
)

func memberAccountID(r *http.Request) string { return r.Context().Value(memberUserKey).(string) }

func (a *app) memberWishlist(w http.ResponseWriter,r *http.Request) {
 accountID:=memberAccountID(r)
 switch r.Method {
 case http.MethodGet:
  rows,err:=a.db.Query(r.Context(),`SELECT id::text,item_type,item_ref,title_snapshot,image_url,created_at::text FROM customer_wishlist_items WHERE account_id=$1 ORDER BY created_at DESC`,accountID)
  if err!=nil {writeError(w,500,"gagal membaca wishlist");return};defer rows.Close()
  items:=make([]map[string]string,0)
  for rows.Next(){var id,typ,ref,title,image,created string;if err:=rows.Scan(&id,&typ,&ref,&title,&image,&created);err!=nil{writeError(w,500,"gagal membaca wishlist");return};items=append(items,map[string]string{"id":id,"item_type":typ,"item_ref":ref,"title":title,"image_url":image,"created_at":created})}
  if rows.Err()!=nil{writeError(w,500,"gagal membaca wishlist");return};writeJSON(w,200,map[string]any{"items":items})
 case http.MethodPost:
  var in struct{Type string `json:"item_type"`;Ref string `json:"item_ref"`;Title string `json:"title"`;Image string `json:"image_url"`}
  if !decodeJSON(w,r,&in,8<<10){return};in.Type=strings.TrimSpace(in.Type);in.Ref=strings.TrimSpace(in.Ref);in.Title=strings.TrimSpace(in.Title)
  if in.Type!="product"&&in.Type!="activity"&&in.Type!="destination"&&in.Type!="package"||in.Ref==""||len(in.Ref)>180||in.Title==""||len(in.Title)>240||len(in.Image)>1000{writeError(w,400,"data wishlist tidak valid");return}
  var id string;err:=a.db.QueryRow(r.Context(),`INSERT INTO customer_wishlist_items(account_id,item_type,item_ref,title_snapshot,image_url) VALUES($1,$2,$3,$4,$5) ON CONFLICT(account_id,item_type,item_ref) DO UPDATE SET title_snapshot=EXCLUDED.title_snapshot,image_url=EXCLUDED.image_url RETURNING id::text`,accountID,in.Type,in.Ref,in.Title,in.Image).Scan(&id)
  if err!=nil{writeError(w,500,"gagal menyimpan wishlist");return};writeJSON(w,201,map[string]string{"id":id,"status":"saved"})
 case http.MethodDelete:
  id:=r.PathValue("id");tag,err:=a.db.Exec(r.Context(),"DELETE FROM customer_wishlist_items WHERE id=$1 AND account_id=$2",id,accountID)
  if err!=nil{writeError(w,500,"gagal menghapus wishlist");return};if tag.RowsAffected()==0{writeError(w,404,"item wishlist tidak ditemukan");return};w.WriteHeader(http.StatusNoContent)
 default: writeError(w,405,"metode tidak didukung")
 }
}

func (a *app) memberItineraries(w http.ResponseWriter,r *http.Request) {
 accountID:=memberAccountID(r)
 switch r.Method {
 case http.MethodGet:
  rows,err:=a.db.Query(r.Context(),`SELECT id::text,name,COALESCE(arrival_at::text,''),arrival_place,COALESCE(departure_at::text,''),departure_place,party_size,currency,budget_amount::text,notes,timezone,status,created_at::text,updated_at::text FROM customer_itineraries WHERE account_id=$1 ORDER BY updated_at DESC`,accountID)
  if err!=nil{writeError(w,500,"gagal membaca rencana perjalanan");return};defer rows.Close()
  items:=make([]map[string]any,0)
  for rows.Next(){var id,name,arrival,arrivalPlace,departure,departurePlace,currency,budget,notes,zone,status,created,updated string;var party int
   if err:=rows.Scan(&id,&name,&arrival,&arrivalPlace,&departure,&departurePlace,&party,&currency,&budget,&notes,&zone,&status,&created,&updated);err!=nil{writeError(w,500,"gagal membaca rencana perjalanan");return}
   items=append(items,map[string]any{"id":id,"name":name,"arrival_at":arrival,"arrival_place":arrivalPlace,"departure_at":departure,"departure_place":departurePlace,"party_size":party,"currency":currency,"budget_amount":budget,"notes":notes,"timezone":zone,"status":status,"created_at":created,"updated_at":updated})
  }
  if rows.Err()!=nil{writeError(w,500,"gagal membaca rencana perjalanan");return};writeJSON(w,200,map[string]any{"items":items})
 case http.MethodPost:
  var in struct{Name string `json:"name"`;Arrival string `json:"arrival_at"`;ArrivalPlace string `json:"arrival_place"`;Departure string `json:"departure_at"`;DeparturePlace string `json:"departure_place"`;Party int `json:"party_size"`;Currency string `json:"currency"`;Budget float64 `json:"budget_amount"`;Notes string `json:"notes"`;Timezone string `json:"timezone"`}
  if !decodeJSON(w,r,&in,12<<10){return};in.Name=strings.TrimSpace(in.Name);in.ArrivalPlace=strings.TrimSpace(in.ArrivalPlace);in.DeparturePlace=strings.TrimSpace(in.DeparturePlace);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.Timezone=strings.TrimSpace(in.Timezone)
  if in.Name==""||len(in.Name)>160||len(in.ArrivalPlace)>240||len(in.DeparturePlace)>240||in.Party<1||in.Party>100||in.Budget<0||len(in.Notes)>4000{writeError(w,400,"data rencana perjalanan tidak valid");return}
  if in.Currency==""{in.Currency="IDR"};if len(in.Currency)!=3{writeError(w,400,"kode mata uang tidak valid");return};if in.Timezone==""{in.Timezone="Asia/Makassar"};if _,err:=time.LoadLocation(in.Timezone);err!=nil{writeError(w,400,"zona waktu tidak valid");return}
  var id string;err:=a.db.QueryRow(r.Context(),`INSERT INTO customer_itineraries(account_id,name,arrival_at,arrival_place,departure_at,departure_place,party_size,currency,budget_amount,notes,timezone) VALUES($1,$2,NULLIF($3,'')::timestamptz,$4,NULLIF($5,'')::timestamptz,$6,$7,$8,$9,$10,$11) RETURNING id::text`,accountID,in.Name,in.Arrival,in.ArrivalPlace,in.Departure,in.DeparturePlace,in.Party,in.Currency,in.Budget,in.Notes,in.Timezone).Scan(&id)
  if err!=nil{writeError(w,400,"gagal membuat rencana; periksa tanggal kedatangan dan kepulangan");return};writeJSON(w,201,map[string]string{"id":id,"status":"planning"})
 default:writeError(w,405,"metode tidak didukung")
 }
}


func (a *app) memberItinerary(w http.ResponseWriter,r *http.Request) {
 accountID:=memberAccountID(r)
 id:=r.PathValue("id")
 switch r.Method {
 case http.MethodPut:
  var in struct{Name string `json:"name"`;Arrival string `json:"arrival_at"`;ArrivalPlace string `json:"arrival_place"`;Departure string `json:"departure_at"`;DeparturePlace string `json:"departure_place"`;Party int `json:"party_size"`;Currency string `json:"currency"`;Budget float64 `json:"budget_amount"`;Notes string `json:"notes"`;Timezone string `json:"timezone"`}
  if !decodeJSON(w,r,&in,12<<10){return}
  in.Name=strings.TrimSpace(in.Name);in.ArrivalPlace=strings.TrimSpace(in.ArrivalPlace);in.DeparturePlace=strings.TrimSpace(in.DeparturePlace);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency));in.Timezone=strings.TrimSpace(in.Timezone)
  if in.Name==""||len(in.Name)>160||len(in.ArrivalPlace)>240||len(in.DeparturePlace)>240||in.Party<1||in.Party>100||in.Budget<0||len(in.Notes)>4000{writeError(w,400,"data rencana perjalanan tidak valid");return}
  if in.Currency==""{in.Currency="IDR"};if len(in.Currency)!=3{writeError(w,400,"kode mata uang tidak valid");return};if in.Timezone==""{in.Timezone="Asia/Makassar"};if _,err:=time.LoadLocation(in.Timezone);err!=nil{writeError(w,400,"zona waktu tidak valid");return}
  tag,err:=a.db.Exec(r.Context(),`UPDATE customer_itineraries SET name=$1,arrival_at=NULLIF($2,'')::timestamptz,arrival_place=$3,departure_at=NULLIF($4,'')::timestamptz,departure_place=$5,party_size=$6,currency=$7,budget_amount=$8,notes=$9,timezone=$10,updated_at=NOW() WHERE id=$11 AND account_id=$12`,in.Name,in.Arrival,in.ArrivalPlace,in.Departure,in.DeparturePlace,in.Party,in.Currency,in.Budget,in.Notes,in.Timezone,id,accountID)
  if err!=nil{writeError(w,400,"gagal memperbarui rencana; periksa tanggal kedatangan dan kepulangan");return};if tag.RowsAffected()==0{writeError(w,404,"rencana perjalanan tidak ditemukan");return};writeJSON(w,200,map[string]string{"id":id,"status":"updated"})
 case http.MethodDelete:
  tag,err:=a.db.Exec(r.Context(),"DELETE FROM customer_itineraries WHERE id=$1 AND account_id=$2",id,accountID)
  if err!=nil{writeError(w,409,"rencana tidak dapat dihapus; periksa agenda terkait");return};if tag.RowsAffected()==0{writeError(w,404,"rencana perjalanan tidak ditemukan");return};w.WriteHeader(http.StatusNoContent)
 default:writeError(w,405,"metode tidak didukung")
 }
}

func (a *app) memberItineraryItems(w http.ResponseWriter,r *http.Request) {
 accountID:=memberAccountID(r);itineraryID:=r.PathValue("id")
 var owns bool
 if err:=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM customer_itineraries WHERE id=$1 AND account_id=$2)",itineraryID,accountID).Scan(&owns);err!=nil{writeError(w,500,"gagal memeriksa rencana");return};if !owns{writeError(w,404,"rencana perjalanan tidak ditemukan");return}
 switch r.Method {
 case http.MethodGet:
  rows,err:=a.db.Query(r.Context(),`SELECT id::text,COALESCE(day_date::text,''),COALESCE(starts_at::text,''),COALESCE(ends_at::text,''),item_type,item_ref,title,location,estimated_cost::text,currency,COALESCE(duration_minutes,0),notes,sort_order FROM customer_itinerary_items WHERE itinerary_id=$1 ORDER BY day_date,sort_order,starts_at`,itineraryID)
  if err!=nil{writeError(w,500,"gagal membaca jadwal");return};defer rows.Close();items:=make([]map[string]any,0)
  for rows.Next(){var id,day,start,end,typ,ref,title,location,cost,currency,notes string;var duration,order int;if err:=rows.Scan(&id,&day,&start,&end,&typ,&ref,&title,&location,&cost,&currency,&duration,&notes,&order);err!=nil{writeError(w,500,"gagal membaca jadwal");return};items=append(items,map[string]any{"id":id,"day_date":day,"starts_at":start,"ends_at":end,"item_type":typ,"item_ref":ref,"title":title,"location":location,"estimated_cost":cost,"currency":currency,"duration_minutes":duration,"notes":notes,"sort_order":order})}
  if rows.Err()!=nil{writeError(w,500,"gagal membaca jadwal");return};writeJSON(w,200,map[string]any{"items":items})
 case http.MethodPost:
  var in struct{Day string `json:"day_date"`;Start string `json:"starts_at"`;End string `json:"ends_at"`;Type string `json:"item_type"`;Ref string `json:"item_ref"`;Title string `json:"title"`;Location string `json:"location"`;Cost float64 `json:"estimated_cost"`;Currency string `json:"currency"`;Duration int `json:"duration_minutes"`;Notes string `json:"notes"`;Order int `json:"sort_order"`}
  if !decodeJSON(w,r,&in,12<<10){return};in.Type=strings.TrimSpace(in.Type);in.Title=strings.TrimSpace(in.Title);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency))
  validType:=in.Type=="product"||in.Type=="activity"||in.Type=="destination"||in.Type=="package"||in.Type=="free_time"||in.Type=="note"
  if !validType||in.Title==""||len(in.Title)>240||len(in.Location)>240||len(in.Notes)>2000||in.Cost<0||in.Duration<0||in.Duration>1440||in.Order<0{writeError(w,400,"data jadwal tidak valid");return};if in.Currency==""{in.Currency="IDR"}
  var id string;err:=a.db.QueryRow(r.Context(),`INSERT INTO customer_itinerary_items(itinerary_id,day_date,starts_at,ends_at,item_type,item_ref,title,location,estimated_cost,currency,duration_minutes,notes,sort_order) VALUES($1,NULLIF($2,'')::date,NULLIF($3,'')::time,NULLIF($4,'')::time,$5,$6,$7,$8,$9,$10,NULLIF($11,0),$12,$13) RETURNING id::text`,itineraryID,in.Day,in.Start,in.End,in.Type,in.Ref,in.Title,in.Location,in.Cost,in.Currency,in.Duration,in.Notes,in.Order).Scan(&id)
  if err!=nil{writeError(w,400,"gagal menambahkan jadwal; periksa tanggal dan jam");return};_,_=a.db.Exec(r.Context(),"UPDATE customer_itineraries SET updated_at=NOW() WHERE id=$1",itineraryID);writeJSON(w,201,map[string]string{"id":id,"status":"added"})
 case http.MethodPut:
  var in struct{Day string `json:"day_date"`;Start string `json:"starts_at"`;End string `json:"ends_at"`;Type string `json:"item_type"`;Ref string `json:"item_ref"`;Title string `json:"title"`;Location string `json:"location"`;Cost float64 `json:"estimated_cost"`;Currency string `json:"currency"`;Duration int `json:"duration_minutes"`;Notes string `json:"notes"`;Order int `json:"sort_order"`}
  if !decodeJSON(w,r,&in,12<<10){return};in.Type=strings.TrimSpace(in.Type);in.Title=strings.TrimSpace(in.Title);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency))
  validType:=in.Type=="product"||in.Type=="activity"||in.Type=="destination"||in.Type=="package"||in.Type=="free_time"||in.Type=="note"
  if !validType||in.Title==""||len(in.Title)>240||len(in.Location)>240||len(in.Notes)>2000||in.Cost<0||in.Duration<0||in.Duration>1440||in.Order<0{writeError(w,400,"data jadwal tidak valid");return};if in.Currency==""{in.Currency="IDR"}
  tag,err:=a.db.Exec(r.Context(),`UPDATE customer_itinerary_items SET day_date=NULLIF($1,'')::date,starts_at=NULLIF($2,'')::time,ends_at=NULLIF($3,'')::time,item_type=$4,item_ref=$5,title=$6,location=$7,estimated_cost=$8,currency=$9,duration_minutes=NULLIF($10,0),notes=$11,sort_order=$12 WHERE id=$13 AND itinerary_id=$14`,in.Day,in.Start,in.End,in.Type,in.Ref,in.Title,in.Location,in.Cost,in.Currency,in.Duration,in.Notes,in.Order,r.PathValue("item_id"),itineraryID)
  if err!=nil{writeError(w,400,"gagal memperbarui agenda; periksa tanggal dan jam");return};if tag.RowsAffected()==0{writeError(w,404,"agenda tidak ditemukan");return};_,_=a.db.Exec(r.Context(),"UPDATE customer_itineraries SET updated_at=NOW() WHERE id=$1",itineraryID);writeJSON(w,200,map[string]string{"status":"updated"})
 case http.MethodDelete:
  itemID:=r.PathValue("item_id");tag,err:=a.db.Exec(r.Context(),"DELETE FROM customer_itinerary_items WHERE id=$1 AND itinerary_id=$2",itemID,itineraryID);if err!=nil{writeError(w,500,"gagal menghapus jadwal");return};if tag.RowsAffected()==0{writeError(w,404,"item jadwal tidak ditemukan");return};w.WriteHeader(http.StatusNoContent)
 default:writeError(w,405,"metode tidak didukung")
 }
}
