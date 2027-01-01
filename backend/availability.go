package main

import (
 "context"
 "errors"
 "fmt"
 "net/http"
 "sort"
 "strconv"
 "strings"
 "time"

 "github.com/jackc/pgx/v5"
 "github.com/jackc/pgx/v5/pgxpool"
)

func valueOrEmpty(v *string)string{if v==nil{return ""};return *v}
type availableFleetUnit struct { ID string `json:"id"`; UnitCode string `json:"unit_code"`; LicensePlate string `json:"license_plate"`; Capacity int `json:"passenger_capacity"`; OwnershipType string `json:"ownership_type"` }
type availabilityModelOption struct { ModelID string `json:"model_id"`; ModelName string `json:"model_name"`; MinimumUnits int `json:"minimum_units"`; AvailableUnits []availableFleetUnit `json:"available_units"`; PartnerUnits []availableFleetUnit `json:"partner_units"`; Status string `json:"status"` }
func (a *app) adminAvailability(w http.ResponseWriter,r *http.Request){
 productID:=strings.TrimSpace(r.URL.Query().Get("product_id"));start,err:=time.Parse(time.RFC3339,strings.TrimSpace(r.URL.Query().Get("starts_at")));if err!=nil{writeError(w,400,"starts_at harus RFC3339");return};end,err:=time.Parse(time.RFC3339,strings.TrimSpace(r.URL.Query().Get("ends_at")));if err!=nil||!end.After(start){writeError(w,400,"ends_at harus setelah starts_at");return}
 pax,err:=strconv.Atoi(r.URL.Query().Get("passenger_count"));if err!=nil||pax<1||pax>1000{writeError(w,400,"passenger_count tidak valid");return}
 var productName,productType string;err=a.db.QueryRow(r.Context(),"SELECT name,product_type FROM catalog_products WHERE id=$1 AND status='published'",productID).Scan(&productName,&productType)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"produk published tidak ditemukan");return};if err!=nil{writeError(w,400,"product_id tidak valid");return}
 requiresFleet:=productType=="car_rental"||productType=="transfer"||productType=="airport_transfer"||productType=="private_tour"||productType=="one_day_tour"||productType=="multi_day_tour"
 if !requiresFleet{writeJSON(w,200,map[string]any{"product_id":productID,"product_name":productName,"status":"inquiry_available","inventory_required":false,"note":"Produk ini tidak menggunakan alokasi unit armada otomatis."});return}
 rows,err:=a.db.Query(r.Context(),`SELECT m.id::text,m.make,m.model,COALESCE(c.minimum_units,1),u.id::text,COALESCE(u.unit_code,''),COALESCE(u.license_plate,''),COALESCE(m.passenger_capacity,0),u.ownership_type FROM catalog_product_vehicle_models c JOIN fleet_vehicle_models m ON m.id=c.vehicle_model_id AND m.status='active' LEFT JOIN fleet_units u ON u.vehicle_model_id=m.id AND u.operational_status='active' AND NOT EXISTS(SELECT 1 FROM fleet_model_availability_blocks mb WHERE mb.vehicle_model_id=m.id AND mb.status='active' AND mb.starts_on<=(($3::timestamptz AT TIME ZONE 'Asia/Makassar')::date) AND mb.ends_on>=(($2::timestamptz AT TIME ZONE 'Asia/Makassar')::date)) AND NOT EXISTS(SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.period && tstzrange($2,$3,'[)')) AND NOT EXISTS(SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND a.period && tstzrange($2,$3,'[)') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW())) WHERE c.product_id=$1 ORDER BY c.is_default DESC,m.make,m.model,u.unit_code`,productID,start,end)
 if err!=nil{writeError(w,500,"gagal memeriksa ketersediaan armada");return};defer rows.Close()
 options:=[]availabilityModelOption{};index:=map[string]int{}
 for rows.Next(){var modelID,make,model string;var minimum int;var unitID,unitCode,plate,ownership *string;var capacity int
  if err:=rows.Scan(&modelID,&make,&model,&minimum,&unitID,&unitCode,&plate,&capacity,&ownership);err!=nil{writeError(w,500,"gagal membaca opsi armada");return}
  pos,ok:=index[modelID];if !ok{pos=len(options);index[modelID]=pos;options=append(options,availabilityModelOption{ModelID:modelID,ModelName:strings.TrimSpace(make+" "+model),MinimumUnits:minimum,AvailableUnits:[]availableFleetUnit{},PartnerUnits:[]availableFleetUnit{},Status:"unavailable"})}
  if unitID!=nil{unit:=availableFleetUnit{ID:*unitID,UnitCode:valueOrEmpty(unitCode),LicensePlate:valueOrEmpty(plate),Capacity:capacity,OwnershipType:valueOrEmpty(ownership)};if unit.OwnershipType=="owned"{options[pos].AvailableUnits=append(options[pos].AvailableUnits,unit)}else{options[pos].PartnerUnits=append(options[pos].PartnerUnits,unit)}}
 }
 if rows.Err()!=nil{writeError(w,500,"gagal membaca opsi armada");return}
 if len(options)==0{writeJSON(w,200,map[string]any{"product_id":productID,"product_name":productName,"status":"not_configured","inventory_required":true,"options":options});return}
 overall:="unavailable"
 for i:=range options{ownCapacity:=0;for _,u:=range options[i].AvailableUnits{ownCapacity+=u.Capacity};partnerCapacity:=0;for _,u:=range options[i].PartnerUnits{partnerCapacity+=u.Capacity}
  if len(options[i].AvailableUnits)>=options[i].MinimumUnits&&ownCapacity>=pax{options[i].Status="available";overall="available"}else if len(options[i].AvailableUnits)+len(options[i].PartnerUnits)>=options[i].MinimumUnits&&ownCapacity+partnerCapacity>=pax{options[i].Status="needs_partner_confirmation";if overall!="available"{overall="needs_partner_confirmation"}}else{options[i].Status="unavailable"}
 }
 writeJSON(w,200,map[string]any{"product_id":productID,"product_name":productName,"status":overall,"inventory_required":true,"starts_at":start,"ends_at":end,"passenger_count":pax,"options":options,"checked_at":time.Now().UTC()})
}
func (a *app) allocateBookingItem(w http.ResponseWriter,r *http.Request){
 var in struct{BookingItemID string `json:"booking_item_id"`;FleetUnitIDs []string `json:"fleet_unit_ids"`;HoldMinutes int `json:"hold_minutes"`}
 if !decodeJSON(w,r,&in,16<<10){return};if len(in.BookingItemID)!=36||len(in.FleetUnitIDs)<1||len(in.FleetUnitIDs)>10{writeError(w,400,"booking_item_id atau daftar unit tidak valid");return};if in.HoldMinutes==0{in.HoldMinutes=30};if in.HoldMinutes<5||in.HoldMinutes>240{writeError(w,400,"hold_minutes harus 5 sampai 240");return}
 ids:=append([]string{},in.FleetUnitIDs...);seen:=map[string]bool{};for _,id:=range ids{if len(id)!=36||seen[id]{writeError(w,400,"fleet_unit_ids berisi ID tidak valid atau duplikat");return};seen[id]=true};sort.Strings(ids)
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi alokasi");return};defer tx.Rollback(r.Context())
 var productID,bookingStatus string;var starts,ends time.Time;var passengers int
 err=tx.QueryRow(r.Context(),`SELECT bi.product_id::text,b.status,bi.starts_at,bi.ends_at,bi.passenger_count FROM booking_items bi JOIN bookings b ON b.id=bi.booking_id WHERE b.id=$1 AND bi.id=$2 FOR UPDATE OF b,bi`,r.PathValue("id"),in.BookingItemID).Scan(&productID,&bookingStatus,&starts,&ends,&passengers)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,404,"booking item tidak ditemukan");return};if err!=nil{writeError(w,400,"ID booking atau item tidak valid");return}
 if bookingStatus!="pending_payment"&&bookingStatus!="confirmed"{writeError(w,409,"booking harus menunggu pembayaran atau sudah dikonfirmasi sebelum alokasi armada");return}
 var existingAllocation bool;if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM booking_vehicle_allocations WHERE booking_item_id=$1 AND status IN ('held','confirmed') AND (status<>'held' OR hold_expires_at IS NULL OR hold_expires_at>NOW()))",in.BookingItemID).Scan(&existingAllocation);err!=nil{writeError(w,500,"gagal memeriksa alokasi booking");return};if existingAllocation{writeError(w,409,"booking item sudah memiliki alokasi aktif; lepaskan hold sebelum mengalokasikan ulang");return}
 
 var modelID string;var capacityTotal,minimum int;units:=[]map[string]any{}
 for _,id:=range ids{if _,err=tx.Exec(r.Context(),"UPDATE booking_vehicle_allocations SET status='released' WHERE fleet_unit_id=$1 AND status='held' AND hold_expires_at IS NOT NULL AND hold_expires_at<=NOW()",id);err!=nil{writeError(w,500,"gagal membersihkan hold kedaluwarsa");return};var currentModel,unitCode,plate,ownership string;var capacity,minUnits int
  err=tx.QueryRow(r.Context(),`SELECT u.vehicle_model_id::text,COALESCE(u.unit_code,''),COALESCE(u.license_plate,''),u.ownership_type,COALESCE(m.passenger_capacity,0),c.minimum_units FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id AND m.status='active' JOIN catalog_product_vehicle_models c ON c.vehicle_model_id=m.id AND c.product_id=$2 WHERE u.id=$1 AND u.operational_status='active' FOR UPDATE OF u`,id,productID).Scan(&currentModel,&unitCode,&plate,&ownership,&capacity,&minUnits)
  if errors.Is(err,pgx.ErrNoRows){writeError(w,409,"unit tidak aktif atau tidak kompatibel dengan produk");return};if err!=nil{writeError(w,500,"gagal memvalidasi unit armada");return}
  if ownership!="owned"{writeError(w,409,"unit mitra/on-demand perlu konfirmasi manual sebelum alokasi");return}
  if modelID!=""&&modelID!=currentModel{writeError(w,409,"satu alokasi harus memakai unit dari model kendaraan yang sama");return};modelID=currentModel;minimum=minUnits;capacityTotal+=capacity
  var blocked,allocated,modelBlocked bool
  if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_model_availability_blocks WHERE vehicle_model_id=$1 AND status='active' AND starts_on<=(($3::timestamptz AT TIME ZONE 'Asia/Makassar')::date) AND ends_on>=(($2::timestamptz AT TIME ZONE 'Asia/Makassar')::date))",currentModel,starts,ends).Scan(&modelBlocked);err!=nil{writeError(w,500,"gagal memeriksa blokir model");return}
  if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM fleet_unit_blocks WHERE fleet_unit_id=$1 AND status='active' AND period && tstzrange($2,$3,'[)'))",id,starts,ends).Scan(&blocked);err!=nil{writeError(w,500,"gagal memeriksa blokir unit");return}
  if err=tx.QueryRow(r.Context(),"SELECT EXISTS(SELECT 1 FROM booking_vehicle_allocations WHERE fleet_unit_id=$1 AND status IN ('held','confirmed') AND period && tstzrange($2,$3,'[)') AND (status<>'held' OR hold_expires_at IS NULL OR hold_expires_at>NOW()))",id,starts,ends).Scan(&allocated);err!=nil{writeError(w,500,"gagal memeriksa alokasi unit");return}
  if modelBlocked||blocked||allocated{writeError(w,409,"unit atau model kendaraan tidak tersedia pada periode booking");return}
  units=append(units,map[string]any{"id":id,"unit_code":unitCode,"license_plate":plate,"passenger_capacity":capacity})
 }
 if len(ids)<minimum||capacityTotal<passengers{writeError(w,409,"jumlah unit atau kapasitas penumpang belum mencukupi");return}
 allocationStatus:="held";var holdExpires any;if bookingStatus=="confirmed"{allocationStatus="confirmed"}else{holdExpires=time.Now().UTC().Add(time.Duration(in.HoldMinutes)*time.Minute)}
 allocations:=[]map[string]any{}
 for _,id:=range ids{var allocationID string;if err=tx.QueryRow(r.Context(),`INSERT INTO booking_vehicle_allocations(booking_item_id,fleet_unit_id,starts_at,ends_at,status,hold_expires_at) VALUES($1,$2,$3,$4,$5,$6) RETURNING id::text`,in.BookingItemID,id,starts,ends,allocationStatus,holdExpires).Scan(&allocationID);err!=nil{writeError(w,409,"alokasi bentrok dengan booking atau blokir lain");return};allocations=append(allocations,map[string]any{"id":allocationID,"fleet_unit_id":id,"status":allocationStatus,"hold_expires_at":holdExpires})}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"allocate_fleet","booking",r.PathValue("id"));err!=nil{writeError(w,500,"gagal mencatat audit alokasi");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyimpan alokasi armada");return}
 writeJSON(w,201,map[string]any{"booking_id":r.PathValue("id"),"booking_item_id":in.BookingItemID,"status":allocationStatus,"units":units,"allocations":allocations})
}
func (a *app) releaseBookingAllocation(w http.ResponseWriter,r *http.Request){
 tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai transaksi");return};defer tx.Rollback(r.Context())
 tag,err:=tx.Exec(r.Context(),"UPDATE booking_vehicle_allocations a SET status='released' FROM booking_items i WHERE a.id=$1 AND a.booking_item_id=i.id AND i.booking_id=$2 AND a.status='held'",r.PathValue("allocation_id"),r.PathValue("id"))
 if err!=nil{writeError(w,400,"ID alokasi tidak valid");return};if tag.RowsAffected()==0{writeError(w,409,"alokasi tidak ditemukan atau sudah dikonfirmasi");return}
 if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"release","booking_vehicle_allocation",r.PathValue("allocation_id"));err!=nil{writeError(w,500,"gagal mencatat audit pelepasan alokasi");return}
 if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal melepaskan alokasi");return};writeJSON(w,200,map[string]string{"allocation_id":r.PathValue("allocation_id"),"status":"released"})
}

func fleetCategoryLeadTimeDays(category string)(int,bool){
 switch strings.ToLower(strings.TrimSpace(category)) {
 case "reguler": return 2,true
 case "premium": return 3,true
 case "luxury": return 4,true
 case "minibus", "minivan": return 5,true // minivan is retained as a legacy category slug.
 case "bus", "super-bus": return 6,true
 default: return 0,false
 }
}

func hasAvailableRentalFleet(ctx context.Context,db *pgxpool.Pool,productID string,start,end time.Time,passengers int)(bool,error){
 var available bool
 err:=db.QueryRow(ctx,`SELECT EXISTS(SELECT 1 FROM catalog_product_vehicle_models c JOIN fleet_vehicle_models m ON m.id=c.vehicle_model_id AND m.status='active' JOIN LATERAL (SELECT COUNT(*) unit_count,COALESCE(SUM(COALESCE(u.passenger_capacity,0)),0) capacity FROM fleet_units u WHERE u.vehicle_model_id=m.id AND u.operational_status='active' AND u.ownership_type='owned' AND NOT EXISTS(SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.period && tstzrange($2,$3,'[)')) AND NOT EXISTS(SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.period && tstzrange($2,$3,'[)'))) units ON TRUE WHERE c.product_id=$1 AND units.unit_count>=c.minimum_units AND units.capacity>=$4)`,productID,start,end,passengers).Scan(&available)
 return available,err
}
func reserveCarRentalFleet(ctx context.Context,tx pgx.Tx,productID,itemID string,start,end time.Time,passengers int,enforceInitialLeadTime bool)error{
 type candidate struct{model string;minimum int;unit string;capacity int;plate string}
 rows,err:=tx.Query(ctx,`SELECT m.id::text,c.minimum_units,u.id::text,COALESCE(m.passenger_capacity,0),COALESCE(u.license_plate,'') FROM catalog_product_vehicle_models c JOIN fleet_vehicle_models m ON m.id=c.vehicle_model_id AND m.status='active' JOIN fleet_units u ON u.vehicle_model_id=m.id AND u.operational_status='active' AND u.ownership_type='owned' WHERE c.product_id=$1 AND NOT EXISTS(SELECT 1 FROM fleet_model_availability_blocks mb WHERE mb.vehicle_model_id=m.id AND mb.status='active' AND mb.starts_on<=(($3::timestamptz AT TIME ZONE 'Asia/Makassar')::date) AND mb.ends_on>=(($2::timestamptz AT TIME ZONE 'Asia/Makassar')::date)) AND NOT EXISTS(SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.period && tstzrange($2,$3,'[)')) AND NOT EXISTS(SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.period && tstzrange($2,$3,'[)')) ORDER BY c.is_default DESC,m.make,m.model,u.license_plate,u.id FOR UPDATE OF u SKIP LOCKED`,productID,start,end)
 if err!=nil{return err};candidates:=[]candidate{}
 for rows.Next(){var x candidate;if err:=rows.Scan(&x.model,&x.minimum,&x.unit,&x.capacity,&x.plate);err!=nil{rows.Close();return err};candidates=append(candidates,x)}
 rows.Close();if rows.Err()!=nil{return rows.Err()}
 byModel:=map[string][]candidate{};order:=[]string{}
 for _,x:=range candidates{if _,ok:=byModel[x.model];!ok{order=append(order,x.model)};byModel[x.model]=append(byModel[x.model],x)}
 for _,model:=range order{list:=byModel[model];if len(list)==0{continue};need:=list[0].minimum;chosen:=[]candidate{};capacity:=0
  for _,x:=range list{chosen=append(chosen,x);capacity+=x.capacity;if len(chosen)>=need&&capacity>=passengers{break}}
  if len(chosen)<need||capacity<passengers{continue}
  if enforceInitialLeadTime {
   ready:=true
   for _,x:=range chosen {
    var category string;var previousEnd *time.Time
    err:=tx.QueryRow(ctx,`SELECT cat.slug,MAX(prev.ends_at - INTERVAL '1 microsecond')
     FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id
     JOIN fleet_vehicle_categories cat ON cat.id=m.category_id
     LEFT JOIN LATERAL (
      SELECT b.ends_at FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.ends_at<$2
      UNION ALL
      SELECT a.ends_at FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed')
       AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.ends_at<$2
     ) prev ON TRUE WHERE u.id=$1 GROUP BY cat.slug`,x.unit,start).Scan(&category,&previousEnd)
    if err!=nil{return err}
    loc,locErr:=time.LoadLocation("Asia/Makassar");if locErr!=nil{return locErr}
    requestedDate:=start.In(loc).Format("2006-01-02")
    lead,known:=fleetCategoryLeadTimeDays(category);if !known{return fmt.Errorf("kategori armada %q belum memiliki aturan lead time; minta admin memeriksa konfigurasi",category)}
    earliestLead:=time.Now().In(loc).AddDate(0,0,lead).Format("2006-01-02")
    if requestedDate<earliestLead {ready=false;break}
    if previousEnd!=nil {
     earliestAfterUse:=previousEnd.In(loc).AddDate(0,0,1).Format("2006-01-02")
     if requestedDate<earliestAfterUse {ready=false;break}
    }
   }
   if !ready {continue}
  }
  for _,x:=range chosen{if _,err:=tx.Exec(ctx,`INSERT INTO booking_vehicle_allocations(booking_item_id,fleet_unit_id,starts_at,ends_at,status,hold_expires_at) VALUES($1,$2,$3,$4,'held',NULL)`,itemID,x.unit,start,end);err!=nil{return err}}
  return nil
 }
 return errors.New("armada sewa tidak tersedia pada jadwal tersebut; pilih tanggal atau kendaraan lain")
}
