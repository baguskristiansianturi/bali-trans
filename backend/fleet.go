package main

import (
 "errors"
 "net/http"
 "strings"

 "github.com/jackc/pgx/v5"
)

type fleetModelInput struct {
 Make string `json:"make"`
 Model string `json:"model"`
 Variant string `json:"variant"`
 ModelYear *int `json:"model_year"`
 PassengerCapacity *int `json:"passenger_capacity"`
 SeatCount *int `json:"seat_count"`
 Status string `json:"status"`
}
type fleetUnitInput struct {
 VehicleModelID string `json:"vehicle_model_id"`
 UnitCode string `json:"unit_code"`
 LicensePlate string `json:"license_plate"`
 ModelYear *int `json:"model_year"`
 OwnershipType string `json:"ownership_type"`
 OperationalStatus string `json:"operational_status"`
 InternalNotes string `json:"internal_notes"`
}
func validFleetModelStatus(s string)bool{return s=="draft"||s=="active"||s=="archived"}
func validFleetUnitStatus(s string)bool{return s=="active"||s=="maintenance"||s=="inactive"||s=="retired"}
func (a *app) adminFleetModels(w http.ResponseWriter,r *http.Request){
 status:=strings.TrimSpace(r.URL.Query().Get("status"));if status!=""&&!validFleetModelStatus(status){writeError(w,400,"status model kendaraan tidak valid");return}
 rows,err:=a.db.Query(r.Context(),`SELECT m.id::text,m.make,m.model,COALESCE(m.variant,''),COALESCE(m.category_id::text,''),COALESCE(c.name,''),m.model_year,m.passenger_capacity,m.seat_count,m.status,m.created_at::text,m.updated_at::text FROM fleet_vehicle_models m LEFT JOIN fleet_vehicle_categories c ON c.id=m.category_id WHERE ($1='' OR m.status=$1) ORDER BY m.make,m.model,m.variant,m.id`,status)
 if err!=nil{writeError(w,500,"gagal membaca master model kendaraan");return};defer rows.Close()
 items:=[]map[string]any{}
 for rows.Next(){var id,make,model,variant,categoryID,categoryName,st,created,updated string;var year,capacity,seats *int;if err:=rows.Scan(&id,&make,&model,&variant,&categoryID,&categoryName,&year,&capacity,&seats,&st,&created,&updated);err!=nil{writeError(w,500,"gagal membaca master model kendaraan");return};items=append(items,map[string]any{"id":id,"make":make,"model":model,"variant":variant,"category_id":categoryID,"category_name":categoryName,"model_year":year,"passenger_capacity":capacity,"seat_count":seats,"status":st,"created_at":created,"updated_at":updated})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca master model kendaraan");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}
func (a *app) createFleetModel(w http.ResponseWriter,r *http.Request){
 var in fleetModelInput;if !decodeJSON(w,r,&in,16<<10){return};in.Make=strings.TrimSpace(in.Make);in.Model=strings.TrimSpace(in.Model);in.Variant=strings.TrimSpace(in.Variant);in.Status=strings.TrimSpace(in.Status);if in.Status==""{in.Status="draft"}
 if in.Make==""||len(in.Make)>100||in.Model==""||len(in.Model)>120||len(in.Variant)>120||!validFleetModelStatus(in.Status){writeError(w,400,"merek, model, varian, atau status tidak valid");return}
 if in.ModelYear!=nil&&(*in.ModelYear<1950||*in.ModelYear>2100){writeError(w,400,"tahun model tidak valid");return}
 if in.PassengerCapacity!=nil&&(*in.PassengerCapacity<1||*in.PassengerCapacity>100){writeError(w,400,"kapasitas penumpang tidak valid");return}
 if in.SeatCount!=nil&&(*in.SeatCount<1||*in.SeatCount>120){writeError(w,400,"jumlah kursi tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 var id string;err=tx.QueryRow(r.Context(),`INSERT INTO fleet_vehicle_models(make,model,variant,model_year,passenger_capacity,seat_count,status) VALUES($1,$2,NULLIF($3,''),$4,$5,$6,$7) RETURNING id::text`,in.Make,in.Model,in.Variant,in.ModelYear,in.PassengerCapacity,in.SeatCount,in.Status).Scan(&id)
 if err!=nil{writeError(w,409,"model kendaraan gagal disimpan; periksa duplikasi atau data");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","fleet_vehicle_model",id);err!=nil{writeError(w,500,"gagal mencatat audit model kendaraan");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan model kendaraan");return}
 writeJSON(w,201,map[string]any{"id":id,"make":in.Make,"model":in.Model,"variant":in.Variant,"model_year":in.ModelYear,"passenger_capacity":in.PassengerCapacity,"seat_count":in.SeatCount,"status":in.Status})
}
func (a *app) adminFleetUnits(w http.ResponseWriter,r *http.Request){
 status:=strings.TrimSpace(r.URL.Query().Get("status"));if status!=""&&!validFleetUnitStatus(status){writeError(w,400,"status unit kendaraan tidak valid");return}
 rows,err:=a.db.Query(r.Context(),`SELECT u.id::text,u.vehicle_model_id::text,COALESCE(u.unit_code,''),COALESCE(u.license_plate,''),u.model_year,u.ownership_type,u.operational_status,COALESCE(u.internal_notes,''),m.make,m.model,COALESCE(m.variant,'') FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id WHERE ($1='' OR u.operational_status=$1) ORDER BY u.unit_code,u.id`,status)
 if err!=nil{writeError(w,500,"gagal membaca unit armada");return};defer rows.Close();items:=[]map[string]any{}
 for rows.Next(){var id,modelID,code,plate,owner,st,notes,make,model,variant string;var year *int;if err:=rows.Scan(&id,&modelID,&code,&plate,&year,&owner,&st,&notes,&make,&model,&variant);err!=nil{writeError(w,500,"gagal membaca unit armada");return};items=append(items,map[string]any{"id":id,"vehicle_model_id":modelID,"unit_code":code,"license_plate":plate,"model_year":year,"ownership_type":owner,"operational_status":st,"internal_notes":notes,"make":make,"model":model,"variant":variant})}
 if rows.Err()!=nil{writeError(w,500,"gagal membaca unit armada");return};writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}
func (a *app) createFleetUnit(w http.ResponseWriter,r *http.Request){
 var in fleetUnitInput;if !decodeJSON(w,r,&in,16<<10){return};in.VehicleModelID=strings.TrimSpace(in.VehicleModelID);in.UnitCode=strings.TrimSpace(in.UnitCode);in.LicensePlate=strings.ToUpper(strings.TrimSpace(in.LicensePlate));in.OwnershipType=strings.TrimSpace(in.OwnershipType);in.OperationalStatus=strings.TrimSpace(in.OperationalStatus);in.InternalNotes=strings.TrimSpace(in.InternalNotes);if in.OperationalStatus==""{in.OperationalStatus="active"}
 if len(in.VehicleModelID)!=36||len(in.UnitCode)>80||len(in.LicensePlate)>20||(in.ModelYear!=nil&&(*in.ModelYear<1950||*in.ModelYear>2100))||len(in.InternalNotes)>2000||!(in.OwnershipType=="owned"||in.OwnershipType=="partner"||in.OwnershipType=="on_demand")||!validFleetUnitStatus(in.OperationalStatus){writeError(w,400,"data unit kendaraan tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 var id,unitCode string;err=tx.QueryRow(r.Context(),`INSERT INTO fleet_units(vehicle_model_id,unit_code,license_plate,model_year,ownership_type,operational_status,internal_notes) SELECT id,COALESCE(NULLIF($2,''),'BT-ARM-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),NULLIF($3,''),$4,$5,$6,NULLIF($7,'') FROM fleet_vehicle_models WHERE id=$1 AND status='active' RETURNING id::text,unit_code`,in.VehicleModelID,in.UnitCode,in.LicensePlate,in.ModelYear,in.OwnershipType,in.OperationalStatus,in.InternalNotes).Scan(&id,&unitCode)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,409,"master model kendaraan belum aktif atau tidak ditemukan");return};if err!=nil{writeError(w,409,"unit gagal disimpan; kode unit atau nomor polisi mungkin sudah digunakan");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","fleet_unit",id);err!=nil{writeError(w,500,"gagal mencatat audit unit armada");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan unit armada");return}
 writeJSON(w,201,map[string]any{"id":id,"vehicle_model_id":in.VehicleModelID,"unit_code":unitCode,"license_plate":in.LicensePlate,"model_year":in.ModelYear,"ownership_type":in.OwnershipType,"operational_status":in.OperationalStatus})
}
func (a *app) updateFleetUnitStatus(w http.ResponseWriter,r *http.Request){
 var in struct{Status string `json:"status"`};if !decodeJSON(w,r,&in,4<<10){return};in.Status=strings.TrimSpace(in.Status);if !validFleetUnitStatus(in.Status){writeError(w,400,"status unit tidak valid");return}
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 var previous string;err=tx.QueryRow(r.Context(),"SELECT operational_status FROM fleet_units WHERE id=$1 FOR UPDATE",r.PathValue("id")).Scan(&previous)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"unit kendaraan tidak ditemukan");return};if err!=nil{writeError(w,400,"ID unit kendaraan tidak valid");return}
 if previous==in.Status{writeJSON(w,200,map[string]string{"id":r.PathValue("id"),"operational_status":in.Status});return}
 if _,err=tx.Exec(r.Context(),"UPDATE fleet_units SET operational_status=$1,updated_at=NOW() WHERE id=$2",in.Status,r.PathValue("id"));err!=nil{writeError(w,500,"gagal memperbarui status unit");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"status_change","fleet_unit",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mencatat audit status unit");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan status unit");return}
 writeJSON(w,200,map[string]string{"id":r.PathValue("id"),"operational_status":in.Status})
}
