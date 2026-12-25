package main

import (
	"net/http"
	"strconv"
	"strings"
	"time"

)

type fleetSearchUnit struct {
	ID string `json:"id"`
	UnitCode string `json:"unit_code"`
	OwnershipType string `json:"ownership_type"`
	PassengerCapacity int `json:"passenger_capacity"`
}
type fleetSearchModel struct {
	ID string `json:"model_id"`
	Name string `json:"model_name"`
	Capacity int `json:"passenger_capacity"`
	Status string `json:"availability_status"`
	OwnedUnits []fleetSearchUnit `json:"available_units"`
	PartnerUnits []fleetSearchUnit `json:"partner_units"`
}
type fleetSearchCategory struct {
	ID string `json:"category_id"`
	Name string `json:"category_name"`
	Options []fleetSearchModel `json:"options"`
}

// GET /api/v1/admin/fleet/availability-search?passenger_count=6&starts_at=...&duration_hours=8
// Search is passenger-first: it deliberately does not require a product or vehicle model.
func (a *app) adminFleetAvailabilitySearch(w http.ResponseWriter, r *http.Request) {
	pax, err := strconv.Atoi(strings.TrimSpace(r.URL.Query().Get("passenger_count")))
	if err != nil || pax < 1 || pax > 100 {
		writeError(w, http.StatusBadRequest, "passenger_count harus antara 1 sampai 100")
		return
	}
	start, err := time.Parse(time.RFC3339, strings.TrimSpace(r.URL.Query().Get("starts_at")))
	if err != nil {
		writeError(w, http.StatusBadRequest, "starts_at harus menggunakan format RFC3339")
		return
	}
	hours, err := strconv.Atoi(strings.TrimSpace(r.URL.Query().Get("duration_hours")))
	if err != nil || hours < 1 || hours > 720 {
		writeError(w, http.StatusBadRequest, "duration_hours harus antara 1 sampai 720 jam")
		return
	}
	end := start.Add(time.Duration(hours) * time.Hour)
	rows, err := a.db.Query(r.Context(), `
		SELECT c.id::text,c.name,m.id::text,trim(m.make || ' ' || m.model),
		       m.passenger_capacity,
		       u.id::text,COALESCE(u.unit_code,''),u.ownership_type,
		       m.passenger_capacity
		FROM fleet_vehicle_categories c
		JOIN fleet_vehicle_models m ON m.category_id=c.id
		  AND m.status='active' AND m.passenger_capacity >= $1
		LEFT JOIN fleet_units u ON u.vehicle_model_id=m.id
		  AND u.operational_status='active'
		  AND m.passenger_capacity >= $1
		  AND NOT EXISTS (
		    SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id
		      AND b.status='active' AND b.period && tstzrange($2,$3,'[)')
		  )
		  AND NOT EXISTS (
		    SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id
		      AND a.status IN ('held','confirmed') AND a.period && tstzrange($2,$3,'[)')
		      AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW())
		  )
		WHERE c.status='active'
		ORDER BY c.sort_order,c.name,m.make,m.model,u.unit_code
	`, pax, start, end)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencari ketersediaan kendaraan")
		return
	}
	defer rows.Close()

	categories := make([]fleetSearchCategory, 0)
	categoryIndex := map[string]int{}
	modelIndex := map[string][2]int{}
	for rows.Next() {
		var categoryID, categoryName, modelID, modelName string
		var capacity int
		var unitID, unitCode, ownership *string
		var unitCapacity int
		if err := rows.Scan(&categoryID,&categoryName,&modelID,&modelName,&capacity,&unitID,&unitCode,&ownership,&unitCapacity); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal membaca hasil ketersediaan")
			return
		}
		ci, ok := categoryIndex[categoryID]
		if !ok {
			ci = len(categories)
			categoryIndex[categoryID] = ci
			categories = append(categories, fleetSearchCategory{ID:categoryID,Name:categoryName,Options:[]fleetSearchModel{}})
		}
		key := modelID
		mi, ok := modelIndex[key]
		if !ok {
			mi = [2]int{ci,len(categories[ci].Options)}
			modelIndex[key] = mi
			categories[ci].Options = append(categories[ci].Options, fleetSearchModel{ID:modelID,Name:modelName,Capacity:capacity,Status:"unavailable",OwnedUnits:[]fleetSearchUnit{},PartnerUnits:[]fleetSearchUnit{}})
		}
		if unitID != nil {
			unit := fleetSearchUnit{ID:*unitID,UnitCode:*unitCode,OwnershipType:*ownership,PassengerCapacity:unitCapacity}
			model := &categories[mi[0]].Options[mi[1]]
			if unit.OwnershipType == "owned" {
				model.OwnedUnits = append(model.OwnedUnits,unit)
				model.Status = "available"
			} else {
				model.PartnerUnits = append(model.PartnerUnits,unit)
				if model.Status != "available" { model.Status = "needs_partner_confirmation" }
			}
		}
	}
	if rows.Err() != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan pencarian armada")
		return
	}
	available, partner := 0, 0
	for _, category := range categories {
		for _, model := range category.Options {
			available += len(model.OwnedUnits)
			partner += len(model.PartnerUnits)
		}
	}
	status := "unavailable"
	if available > 0 { status = "available" } else if partner > 0 { status = "needs_partner_confirmation" }
	writeJSON(w,http.StatusOK,map[string]any{
		"status":status,"passenger_count":pax,"starts_at":start,"ends_at":end,
		"duration_hours":hours,"categories":categories,
		"summary":map[string]int{"available_owned_units":available,"partner_units_need_confirmation":partner},
		"note":"Hanya unit fisik aktif yang memenuhi kapasitas dan tidak berbenturan dengan blok atau booking aktif yang dihitung. Inquiry tidak mengunci unit.",
		"checked_at":time.Now().UTC(),
	})
}

func (a *app) adminFleetCategories(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodPost {
		var in struct { Name string `json:"name"`; Slug string `json:"slug"`; Description string `json:"description"`; SortOrder int `json:"sort_order"` }
		if !decodeJSON(w,r,&in,8<<10) { return }
		in.Name=strings.TrimSpace(in.Name); in.Slug=strings.TrimSpace(strings.ToLower(in.Slug)); in.Description=strings.TrimSpace(in.Description)
		if in.Name=="" || len(in.Name)>80 || !slugPattern.MatchString(in.Slug) || len(in.Description)>500 || in.SortOrder < 0 || in.SortOrder > 10000 {
			writeError(w,http.StatusBadRequest,"nama, slug, deskripsi, atau urutan kategori tidak valid"); return
		}
		tx,err:=a.db.Begin(r.Context()); if err!=nil { writeError(w,500,"gagal memulai transaksi kategori"); return }; defer tx.Rollback(r.Context())
		var id string
		err=tx.QueryRow(r.Context(),`INSERT INTO fleet_vehicle_categories(name,slug,description,sort_order) VALUES($1,$2,$3,$4) RETURNING id::text`,in.Name,in.Slug,in.Description,in.SortOrder).Scan(&id)
		if err!=nil { writeError(w,http.StatusConflict,"kategori gagal disimpan; nama atau slug mungkin sudah digunakan"); return }
		if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","fleet_vehicle_category",id);err!=nil { writeError(w,500,"gagal mencatat audit kategori"); return }
		if err=tx.Commit(r.Context());err!=nil { writeError(w,500,"gagal menyimpan kategori"); return }
		writeJSON(w,http.StatusCreated,map[string]any{"id":id,"name":in.Name,"slug":in.Slug,"description":in.Description,"sort_order":in.SortOrder,"status":"active"})
		return
	}
	rows,err:=a.db.Query(r.Context(),`SELECT id::text,name,slug,description,sort_order,status FROM fleet_vehicle_categories ORDER BY sort_order,name`)
	if err!=nil { writeError(w,http.StatusInternalServerError,"gagal membaca kategori armada"); return }
	defer rows.Close()
	items:=[]map[string]any{}
	for rows.Next(){var id,name,slug,description,status string;var order int;if err:=rows.Scan(&id,&name,&slug,&description,&order,&status);err!=nil{writeError(w,500,"gagal membaca kategori armada");return};items=append(items,map[string]any{"id":id,"name":name,"slug":slug,"description":description,"sort_order":order,"status":status})}
	if rows.Err()!=nil { writeError(w,500,"gagal membaca kategori armada");return }
	writeJSON(w,200,map[string]any{"items":items,"total":len(items)})
}

func (a *app) assignFleetModelCategory(w http.ResponseWriter,r *http.Request) {
	var in struct { CategoryID string `json:"category_id"` }
	if !decodeJSON(w,r,&in,4<<10){return}
	in.CategoryID=strings.TrimSpace(in.CategoryID)
	if len(in.CategoryID)!=36 {writeError(w,400,"category_id tidak valid");return}
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi kategori model");return};defer tx.Rollback(r.Context())
	tag,err:=tx.Exec(r.Context(),`UPDATE fleet_vehicle_models m SET category_id=c.id,updated_at=NOW() FROM fleet_vehicle_categories c WHERE m.id=$1 AND c.id=$2 AND c.status='active'`,r.PathValue("id"),in.CategoryID)
	if err!=nil {writeError(w,500,"gagal memperbarui kategori model kendaraan");return}
	if tag.RowsAffected()==0 {var exists bool;_ = tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_vehicle_models WHERE id=$1)",r.PathValue("id")).Scan(&exists);if !exists{writeError(w,404,"model kendaraan tidak ditemukan")}else{writeError(w,409,"kategori aktif tidak ditemukan")};return}
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"update","fleet_vehicle_model",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mencatat audit kategori model");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan kategori model");return}
	writeJSON(w,200,map[string]string{"model_id":r.PathValue("id"),"category_id":in.CategoryID})
}


func (a *app) updateFleetModel(w http.ResponseWriter,r *http.Request) {
	var in fleetModelInput
	if !decodeJSON(w,r,&in,16<<10){return}
	in.Make=strings.TrimSpace(in.Make);in.Model=strings.TrimSpace(in.Model);in.Variant=strings.TrimSpace(in.Variant);in.Status=strings.TrimSpace(in.Status)
	var categoryID string
	if raw:=r.Header.Get("X-Fleet-Category-ID");raw!=""{categoryID=strings.TrimSpace(raw)}
	if in.Make==""||len(in.Make)>100||in.Model==""||len(in.Model)>120||len(in.Variant)>120||!validFleetModelStatus(in.Status) {
		writeError(w,400,"merek, model, varian, atau status tidak valid");return
	}
	if in.ModelYear!=nil&&(*in.ModelYear<1950||*in.ModelYear>2100){writeError(w,400,"tahun model tidak valid");return}
	if in.PassengerCapacity!=nil&&(*in.PassengerCapacity<1||*in.PassengerCapacity>100){writeError(w,400,"kapasitas penumpang tidak valid");return}
	if in.SeatCount!=nil&&(*in.SeatCount<1||*in.SeatCount>120){writeError(w,400,"jumlah kursi tidak valid");return}
	// Category is supplied as part of the JSON body by the admin workspace.
	var body struct { CategoryID string `json:"category_id"` }
	_ = categoryID
	_ = body
	var payload map[string]any
	_ = payload
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi model");return};defer tx.Rollback(r.Context())
	var id string
	err=tx.QueryRow(r.Context(),`UPDATE fleet_vehicle_models SET make=$1,model=$2,variant=NULLIF($3,''),model_year=$4,passenger_capacity=$5,seat_count=$6,status=$7,updated_at=NOW() WHERE id=$8 RETURNING id::text`,in.Make,in.Model,in.Variant,in.ModelYear,in.PassengerCapacity,in.SeatCount,in.Status,r.PathValue("id")).Scan(&id)
	if err!=nil{if err==pgx.ErrNoRows{writeError(w,404,"model kendaraan tidak ditemukan")}else{writeError(w,400,"gagal memperbarui model kendaraan")};return}
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"update","fleet_vehicle_model",id);err!=nil{writeError(w,500,"gagal mencatat audit model kendaraan");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan model kendaraan");return}
	writeJSON(w,200,map[string]any{"id":id,"make":in.Make,"model":in.Model,"variant":in.Variant,"model_year":in.ModelYear,"passenger_capacity":in.PassengerCapacity,"seat_count":in.SeatCount,"status":in.Status})
}
