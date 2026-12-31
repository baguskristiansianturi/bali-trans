package main

import (
 "errors"
 "net/http"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
)

func (a *app) adminFleetCalendar(w http.ResponseWriter,r *http.Request) {
 from,err:=time.Parse(time.RFC3339,strings.TrimSpace(r.URL.Query().Get("from")));if err!=nil{writeError(w,400,"from harus RFC3339");return}
 to,err:=time.Parse(time.RFC3339,strings.TrimSpace(r.URL.Query().Get("to")));if err!=nil||!to.After(from){writeError(w,400,"to harus setelah from");return}
 unitID:=strings.TrimSpace(r.URL.Query().Get("unit_id"))
 query := "SELECT event_id,event_type,fleet_unit_id,vehicle_name,unit_label,starts_at::text,ends_at::text,event_status,COALESCE(reference_code,''),COALESCE(customer_name,''),COALESCE(notes,'') FROM ("+
 "SELECT b.id::text||':'||a.id::text event_id,'booking'::text event_type,u.id fleet_unit_id,trim(m.make||' '||m.model) vehicle_name,COALESCE(NULLIF(u.license_plate,''),NULLIF(u.unit_code,''),'Plat belum diisi') unit_label,a.starts_at,a.ends_at,a.status event_status,b.booking_code reference_code,COALESCE(b.customer_name,c.full_name,'') customer_name,b.customer_notes notes FROM booking_vehicle_allocations a JOIN booking_items bi ON bi.id=a.booking_item_id JOIN bookings b ON b.id=bi.booking_id JOIN fleet_units u ON u.id=a.fleet_unit_id JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id LEFT JOIN customers c ON c.id=b.customer_id WHERE a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.period && tstzrange($1,$2,'[)') AND ($3='' OR u.id::text=$3) "+
 "UNION ALL SELECT b.id::text event_id,'block'::text event_type,u.id,trim(m.make||' '||m.model),COALESCE(NULLIF(u.license_plate,''),NULLIF(u.unit_code,''),'Plat belum diisi'),b.starts_at,b.ends_at,b.status,b.reason,'',COALESCE(b.notes,'') FROM fleet_unit_blocks b JOIN fleet_units u ON u.id=b.fleet_unit_id JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id WHERE b.status='active' AND b.period && tstzrange($1,$2,'[)') AND ($3='' OR u.id::text=$3)) events ORDER BY starts_at,event_type,event_id"
 rows,err:=a.db.Query(r.Context(),query,from,to,unitID);if err!=nil{writeError(w,500,"gagal membaca kalender armada");return};defer rows.Close()
 events:=[]map[string]any{}
 for rows.Next(){var id,kind,uid,model,label,start,end,status,ref,customer,notes string;if err:=rows.Scan(&id,&kind,&uid,&model,&label,&start,&end,&status,&ref,&customer,&notes);err!=nil{writeError(w,500,"gagal membaca kalender armada");return};events=append(events,map[string]any{"id":id,"type":kind,"unit_id":uid,"vehicle":model,"unit_label":label,"starts_at":start,"ends_at":end,"status":status,"reference":ref,"customer":customer,"notes":notes})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca kalender armada");return};writeJSON(w,200,map[string]any{"from":from,"to":to,"events":events,"total":len(events)})
}
func (a *app) createFleetBlock(w http.ResponseWriter,r *http.Request) {
 var in struct{StartsAt string `json:"starts_at"`;EndsAt string `json:"ends_at"`;Reason string `json:"reason"`;Notes string `json:"notes"`}
 if !decodeJSON(w,r,&in,8<<10){return};start,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.StartsAt));if err!=nil{writeError(w,400,"waktu mulai harus RFC3339");return};end,err:=time.Parse(time.RFC3339,strings.TrimSpace(in.EndsAt));if err!=nil||!end.After(start){writeError(w,400,"waktu selesai harus setelah waktu mulai");return}
 in.Reason=strings.TrimSpace(in.Reason);in.Notes=strings.TrimSpace(in.Notes);if in.Reason!="maintenance"&&in.Reason!="personal_use"&&in.Reason!="operational_block"&&in.Reason!="external_booking"&&in.Reason!="driver_unavailable"&&in.Reason!="other"{writeError(w,400,"alasan blokir tidak valid");return};if len(in.Notes)>1000{writeError(w,400,"catatan maksimal 1000 karakter");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai blokir armada");return};defer tx.Rollback(r.Context())
 var bookingConflict bool;if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM booking_vehicle_allocations WHERE fleet_unit_id=$1 AND status IN ('held','confirmed') AND (status<>'held' OR hold_expires_at IS NULL OR hold_expires_at>NOW()) AND period && tstzrange($2,$3,'[)'))",r.PathValue("id"),start,end).Scan(&bookingConflict);err!=nil{writeError(w,500,"gagal memeriksa jadwal booking");return};if bookingConflict{writeError(w,409,"kendaraan sudah memiliki booking pada periode tersebut");return}
 var id string;err=tx.QueryRow(r.Context(),"INSERT INTO fleet_unit_blocks(fleet_unit_id,starts_at,ends_at,reason,notes) SELECT id,$2,$3,$4,NULLIF($5,'') FROM fleet_units WHERE id=$1 AND operational_status='active' RETURNING id::text",r.PathValue("id"),start,end,in.Reason,in.Notes).Scan(&id)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"kendaraan aktif tidak ditemukan");return};if err!=nil{writeError(w,409,"jadwal bentrok dengan booking atau blokir lain");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","fleet_unit_block",id);err!=nil{writeError(w,500,"gagal mencatat audit blokir");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan blokir");return};writeJSON(w,201,map[string]any{"id":id,"unit_id":r.PathValue("id"),"starts_at":start,"ends_at":end,"reason":in.Reason,"status":"active"})
}
func (a *app) cancelFleetBlock(w http.ResponseWriter,r *http.Request){
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 tag,err:=tx.Exec(r.Context(),"UPDATE fleet_unit_blocks SET status='cancelled' WHERE id=$1 AND fleet_unit_id=$2 AND status='active'",r.PathValue("block_id"),r.PathValue("id"));if err!=nil{writeError(w,400,"ID blokir tidak valid");return};if tag.RowsAffected()==0{writeError(w,404,"blokir aktif tidak ditemukan");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"cancel","fleet_unit_block",r.PathValue("block_id"));err!=nil{writeError(w,500,"gagal mencatat audit");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal membatalkan blokir");return};writeJSON(w,200,map[string]string{"id":r.PathValue("block_id"),"status":"cancelled"})
}

func (a *app) mapFleetModelToProduct(w http.ResponseWriter,r *http.Request){
 var in struct{ProductID string `json:"product_id"`;ModelID string `json:"model_id"`;MinimumUnits int `json:"minimum_units"`;IsDefault bool `json:"is_default"`}
 if !decodeJSON(w,r,&in,8<<10){return};in.ProductID=strings.TrimSpace(in.ProductID);in.ModelID=strings.TrimSpace(in.ModelID);if len(in.ProductID)!=36||len(in.ModelID)!=36{writeError(w,400,"produk dan model wajib dipilih");return};if in.MinimumUnits==0{in.MinimumUnits=1};if in.MinimumUnits<1||in.MinimumUnits>10{writeError(w,400,"jumlah unit minimal tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai relasi kendaraan");return};defer tx.Rollback(r.Context())
 var productType,modelStatus string;err=tx.QueryRow(r.Context(),"SELECT p.product_type,m.status FROM catalog_products p CROSS JOIN fleet_vehicle_models m WHERE p.id=$1 AND m.id=$2",in.ProductID,in.ModelID).Scan(&productType,&modelStatus);if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"produk atau model tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal memvalidasi produk dan model");return};if productType!="car_rental"||modelStatus!="active"{writeError(w,409,"hanya produk sewa mobil dan model aktif yang dapat dihubungkan");return}
 if in.IsDefault{if _,err=tx.Exec(r.Context(),"UPDATE catalog_product_vehicle_models SET is_default=FALSE WHERE product_id=$1",in.ProductID);err!=nil{writeError(w,500,"gagal memperbarui model default");return}}
 _,err=tx.Exec(r.Context(),"INSERT INTO catalog_product_vehicle_models(product_id,vehicle_model_id,minimum_units,is_default) VALUES($1,$2,$3,$4) ON CONFLICT(product_id,vehicle_model_id) DO UPDATE SET minimum_units=EXCLUDED.minimum_units,is_default=EXCLUDED.is_default",in.ProductID,in.ModelID,in.MinimumUnits,in.IsDefault);if err!=nil{writeError(w,409,"relasi produk dan kendaraan gagal disimpan");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"map","catalog_product_vehicle_model",in.ProductID);err!=nil{writeError(w,500,"gagal mencatat audit relasi");return};if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan relasi");return};writeJSON(w,200,map[string]any{"product_id":in.ProductID,"model_id":in.ModelID,"minimum_units":in.MinimumUnits,"is_default":in.IsDefault})
}
