package main

import (
	"errors"
	"net/http"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

type fleetModelBlockInput struct {
	StartsOn string `json:"starts_on"`
	EndsOn   string `json:"ends_on"`
	Reason   string `json:"reason"`
	Notes    string `json:"notes"`
}

func parseFleetCalendarRange(r *http.Request) (time.Time,time.Time,bool) {
	start,err:=time.Parse("2006-01-02",strings.TrimSpace(r.URL.Query().Get("start_date")))
	if err!=nil { return time.Time{},time.Time{},false }
	end,err:=time.Parse("2006-01-02",strings.TrimSpace(r.URL.Query().Get("end_date")))
	if err!=nil || end.Before(start) || end.Sub(start)>366*24*time.Hour { return time.Time{},time.Time{},false }
	return start,end,true
}

// Public rental availability is derived from physical units and the shared
// operational calendar. A catalogue model without a real active unit is unavailable.
func (a *app) publicFleetModelAvailability(w http.ResponseWriter,r *http.Request) {
 start,end,ok:=parseFleetCalendarRange(r)
 if !ok { writeError(w,http.StatusBadRequest,"start_date dan end_date wajib berformat YYYY-MM-DD dan rentang maksimal satu tahun");return }
 startAt:=time.Date(start.Year(),start.Month(),start.Day(),0,0,0,0,time.FixedZone("WITA",8*60*60))
 endAt:=time.Date(end.Year(),end.Month(),end.Day()+1,0,0,0,0,time.FixedZone("WITA",8*60*60))
 rows,err:=a.db.Query(r.Context(),`SELECT DISTINCT ON (m.id) p.slug,p.name,COALESCE(p.content->>'vehicle_code',''),m.id::text,COALESCE(m.passenger_capacity,0),
 EXISTS(
  SELECT 1 FROM fleet_units u
  JOIN fleet_vehicle_categories cat ON cat.id=m.category_id
  WHERE u.vehicle_model_id=m.id AND u.operational_status='active' AND u.ownership_type='owned'
   AND NOT EXISTS(SELECT 1 FROM fleet_unit_blocks bl WHERE bl.fleet_unit_id=u.id AND bl.status='active' AND bl.period && tstzrange($3,$4,'[)'))
   AND NOT EXISTS(SELECT 1 FROM booking_vehicle_allocations al WHERE al.fleet_unit_id=u.id AND al.status IN ('held','confirmed')
    AND (al.status<>'held' OR al.hold_expires_at IS NULL OR al.hold_expires_at>NOW()) AND al.period && tstzrange($3,$4,'[)'))
   AND NOT EXISTS(SELECT 1 FROM fleet_model_availability_blocks mb WHERE mb.vehicle_model_id=m.id AND mb.status='active' AND mb.starts_on<=$2 AND mb.ends_on>=$1)
   AND $1::date >= ((NOW() AT TIME ZONE 'Asia/Makassar')::date + CASE cat.slug
     WHEN 'reguler' THEN 2 WHEN 'premium' THEN 3 WHEN 'luxury' THEN 4
     WHEN 'minibus' THEN 5 WHEN 'minivan' THEN 5 WHEN 'bus' THEN 6 WHEN 'super-bus' THEN 6 ELSE 366 END)
   AND COALESCE((
     SELECT ($1::date >= ((MAX(prev.ends_at) AT TIME ZONE 'Asia/Makassar')::date + 1))
     FROM (
      SELECT bl.ends_at FROM fleet_unit_blocks bl WHERE bl.fleet_unit_id=u.id AND bl.status='active' AND bl.ends_at<$3
      UNION ALL
      SELECT al.ends_at FROM booking_vehicle_allocations al WHERE al.fleet_unit_id=u.id AND al.status IN ('held','confirmed')
       AND (al.status<>'held' OR al.hold_expires_at IS NULL OR al.hold_expires_at>NOW()) AND al.ends_at<$3
     ) prev
   ), NOT EXISTS(
     SELECT 1 FROM fleet_unit_blocks bl WHERE bl.fleet_unit_id=u.id AND bl.status='active' AND bl.ends_at<$3
     UNION ALL
     SELECT 1 FROM booking_vehicle_allocations al WHERE al.fleet_unit_id=u.id AND al.status IN ('held','confirmed')
      AND (al.status<>'held' OR al.hold_expires_at IS NULL OR al.hold_expires_at>NOW()) AND al.ends_at<$3
   ))
 ) AS available,
 COALESCE(public_cat.slug,'') AS category_slug,
 CASE public_cat.slug WHEN 'reguler' THEN 2 WHEN 'premium' THEN 3 WHEN 'luxury' THEN 4 WHEN 'minibus' THEN 5 WHEN 'minivan' THEN 5 WHEN 'bus' THEN 6 WHEN 'super-bus' THEN 6 ELSE 366 END AS lead_time_days,
 EXISTS(SELECT 1 FROM fleet_units partner_unit WHERE partner_unit.vehicle_model_id=m.id AND partner_unit.operational_status='active' AND partner_unit.ownership_type IN ('partner','on_demand')) AS partner_supply_present
 FROM catalog_products p JOIN fleet_vehicle_models m ON m.id=p.fleet_vehicle_model_id
 LEFT JOIN fleet_vehicle_categories public_cat ON public_cat.id=m.category_id
 WHERE p.status='published' AND p.product_type='car_rental' AND p.commercial_group IN ('rental_with_driver','rental_self_drive')
 AND m.status='active' ORDER BY m.id,p.commercial_group`,start.Format("2006-01-02"),end.Format("2006-01-02"),startAt,endAt)
 if err!=nil { writeError(w,http.StatusInternalServerError,"gagal membaca ketersediaan armada");return }
 type item struct { Slug string `json:"slug"`; Name string `json:"name"`; VehicleCode string `json:"vehicle_code"`; ModelID string `json:"model_id"`; PassengerCapacity int `json:"passenger_capacity"`; Available bool `json:"available"`; CategorySlug string `json:"-"`; LeadTimeDays int `json:"lead_time_days"`; PartnerSupplyPresent bool `json:"-"`; AvailabilityStatus string `json:"availability_status"` }
 items:=make([]item,0)
 for rows.Next(){var v item;if err:=rows.Scan(&v.Slug,&v.Name,&v.VehicleCode,&v.ModelID,&v.PassengerCapacity,&v.Available,&v.CategorySlug,&v.LeadTimeDays,&v.PartnerSupplyPresent);err!=nil{rows.Close();writeError(w,http.StatusInternalServerError,"gagal membaca model kendaraan");return};loc,_:=time.LoadLocation("Asia/Makassar");eligibleDate:=time.Now().In(loc).AddDate(0,0,v.LeadTimeDays).Format("2006-01-02");if start.Format("2006-01-02")<eligibleDate {v.AvailabilityStatus="booking_window_not_open"} else if v.Available {v.AvailabilityStatus="available"} else if v.CategorySlug=="luxury" && v.PartnerSupplyPresent {v.AvailabilityStatus="needs_partner_confirmation"} else {v.AvailabilityStatus="unavailable"};items=append(items,v)}
 if err:=rows.Err();err!=nil{rows.Close();writeError(w,http.StatusInternalServerError,"gagal membaca ketersediaan armada");return};rows.Close()
 writeJSON(w,http.StatusOK,map[string]any{"items":items,"total":len(items),"start_date":start.Format("2006-01-02"),"end_date":end.Format("2006-01-02"),"inventory_source":"physical_units_and_shared_calendar","checked_at":time.Now().UTC()})
}
func (a *app) adminFleetModelAvailability(w http.ResponseWriter,r *http.Request) {
	modelID:=r.PathValue("id")
	var exists bool
	if err:=a.db.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_vehicle_models WHERE id=$1)",modelID).Scan(&exists);err!=nil||!exists{writeError(w,http.StatusNotFound,"model kendaraan tidak ditemukan");return}
	start,end,ok:=parseFleetCalendarRange(r)
	if !ok { writeError(w,http.StatusBadRequest,"start_date dan end_date wajib berformat YYYY-MM-DD dan rentang maksimal satu tahun");return }
	rows,err:=a.db.Query(r.Context(),`SELECT id::text,starts_on::text,ends_on::text,reason,notes,status,created_at
		FROM fleet_model_availability_blocks WHERE vehicle_model_id=$1 AND starts_on<=$3 AND ends_on>=$2
		ORDER BY starts_on,id`,modelID,start,end)
	if err!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca kalender kendaraan");return};defer rows.Close()
	type block struct { ID string `json:"id"`; StartsOn string `json:"starts_on"`; EndsOn string `json:"ends_on"`; Reason string `json:"reason"`; Notes string `json:"notes"`; Status string `json:"status"`; CreatedAt time.Time `json:"created_at"` }
	items:=make([]block,0)
	for rows.Next(){var b block;if err:=rows.Scan(&b.ID,&b.StartsOn,&b.EndsOn,&b.Reason,&b.Notes,&b.Status,&b.CreatedAt);err!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca blokir kalender");return};items=append(items,b)}
	if rows.Err()!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca kalender kendaraan");return}
	writeJSON(w,http.StatusOK,map[string]any{"items":items,"total":len(items)})
}

func (a *app) createFleetModelAvailabilityBlock(w http.ResponseWriter,r *http.Request) {
	modelID:=r.PathValue("id")
	var in fleetModelBlockInput
	if !decodeJSON(w,r,&in,8192){return}
	start,err:=time.Parse("2006-01-02",strings.TrimSpace(in.StartsOn));if err!=nil{writeError(w,http.StatusBadRequest,"tanggal mulai tidak valid");return}
	end,err:=time.Parse("2006-01-02",strings.TrimSpace(in.EndsOn));if err!=nil||end.Before(start)||end.Sub(start)>366*24*time.Hour{writeError(w,http.StatusBadRequest,"tanggal selesai tidak valid atau rentang melebihi satu tahun");return}
	in.Reason=strings.TrimSpace(in.Reason);if in.Reason==""{in.Reason="operational_block"}
	switch in.Reason{case "maintenance","personal_use","operational_block","other":default:writeError(w,http.StatusBadRequest,"alasan ketersediaan tidak valid");return}
	in.Notes=strings.TrimSpace(in.Notes);if len(in.Notes)>1000{writeError(w,http.StatusBadRequest,"catatan maksimal 1000 karakter");return}
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai perubahan kalender");return};defer tx.Rollback(r.Context())
	var blockID string
	err=tx.QueryRow(r.Context(),`INSERT INTO fleet_model_availability_blocks(vehicle_model_id,starts_on,ends_on,reason,notes,created_by)
		SELECT id,$2,$3,$4,$5,$6 FROM fleet_vehicle_models WHERE id=$1 AND status='active' RETURNING id::text`,modelID,start,end,in.Reason,in.Notes,r.Context().Value(sessionUserKey)).Scan(&blockID)
	if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"model kendaraan tidak aktif atau tidak ditemukan");return}
	if err!=nil{if strings.Contains(strings.ToLower(err.Error()),"exclusion"){writeError(w,http.StatusConflict,"tanggal tersebut sudah memiliki blokir aktif untuk model ini");return};writeError(w,http.StatusBadRequest,"blokir tanggal gagal disimpan");return}
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","fleet_model_availability_block",blockID);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit kalender");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan blokir kalender");return}
	writeJSON(w,http.StatusCreated,map[string]any{"id":blockID,"vehicle_model_id":modelID,"starts_on":in.StartsOn,"ends_on":in.EndsOn,"reason":in.Reason,"notes":in.Notes,"status":"active"})
}

func (a *app) cancelFleetModelAvailabilityBlock(w http.ResponseWriter,r *http.Request) {
	modelID,blockID:=r.PathValue("id"),r.PathValue("block_id")
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai perubahan kalender");return};defer tx.Rollback(r.Context())
	var changedID string
	err=tx.QueryRow(r.Context(),`UPDATE fleet_model_availability_blocks SET status='cancelled',cancelled_at=NOW()
		WHERE id=$1 AND vehicle_model_id=$2 AND status='active' RETURNING id::text`,blockID,modelID).Scan(&changedID)
	if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"blokir kalender tidak ditemukan atau sudah dibatalkan");return}
	if err!=nil{writeError(w,http.StatusInternalServerError,"gagal membatalkan blokir kalender");return}
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"cancel","fleet_model_availability_block",changedID);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit kalender");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan pembatalan kalender");return}
	writeJSON(w,http.StatusOK,map[string]any{"id":changedID,"status":"cancelled"})
}
