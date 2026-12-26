package main

import (
 "context"
 "encoding/json"
 "net/http"
 "net/http/httptest"
 "os"
 "strings"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

func TestFleetModelAndPhysicalUnitRegistration(t *testing.T) {
 dsn:=os.Getenv("TEST_DATABASE_URL");if dsn==""{t.Skip("TEST_DATABASE_URL is not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatal(err)};defer db.Close()
 if err:=migrate(ctx,db);err!=nil{t.Fatal(err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 var actorID,modelID,unitID string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-fleet-"+suffix).Scan(&actorID);err!=nil{t.Fatal(err)}
 defer func(){if unitID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_units WHERE id=$1",unitID)};if modelID!=""{_,_=db.Exec(ctx,"DELETE FROM fleet_vehicle_models WHERE id=$1",modelID)};_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",actorID)}()
 a:=&app{db:db}
 modelReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/fleet/models",strings.NewReader(`{"make":"Toyota","model":"CI Test Unit","passenger_capacity":6,"status":"active"}`)).WithContext(context.WithValue(ctx,sessionUserKey,actorID))
 modelRec:=httptest.NewRecorder();a.createFleetModel(modelRec,modelReq);if modelRec.Code!=http.StatusCreated{t.Fatalf("model create status=%d body=%s",modelRec.Code,modelRec.Body.String())}
 var model struct{ID string `json:"id"`};if err:=json.Unmarshal(modelRec.Body.Bytes(),&model);err!=nil{t.Fatal(err)};modelID=model.ID
 unitBody:=`{"vehicle_model_id":"`+modelID+`","ownership_type":"owned"}`
 unitReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/fleet/units",strings.NewReader(unitBody)).WithContext(context.WithValue(ctx,sessionUserKey,actorID))
 unitRec:=httptest.NewRecorder();a.createFleetUnit(unitRec,unitReq);if unitRec.Code!=http.StatusCreated{t.Fatalf("unit create status=%d body=%s",unitRec.Code,unitRec.Body.String())}
 var unit struct{ID string `json:"id"`;Code string `json:"unit_code"`;Plate string `json:"license_plate"`};if err:=json.Unmarshal(unitRec.Body.Bytes(),&unit);err!=nil{t.Fatal(err)};unitID=unit.ID
 if unitID==""||unit.Code==""||!strings.HasPrefix(unit.Code,"BT-ARM-")||unit.Plate!=""{t.Fatalf("new unit should receive a unique generated inventory code while keeping its plate empty: %+v",unit)}
 var plateIsNull bool;if err:=db.QueryRow(ctx,"SELECT license_plate IS NULL FROM fleet_units WHERE id=$1",unitID).Scan(&plateIsNull);err!=nil{t.Fatal(err)};if !plateIsNull{t.Fatal("license plate must remain NULL until a real plate is entered")}
 statusReq:=httptest.NewRequest(http.MethodPost,"/api/v1/admin/fleet/units/"+unitID+"/status",strings.NewReader(`{"status":"maintenance"}`)).WithContext(context.WithValue(ctx,sessionUserKey,actorID));statusReq.SetPathValue("id",unitID)
 statusRec:=httptest.NewRecorder();a.updateFleetUnitStatus(statusRec,statusReq);if statusRec.Code!=http.StatusOK{t.Fatalf("unit status update=%d body=%s",statusRec.Code,statusRec.Body.String())}
 var audits int;if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM audit_events WHERE resource_type IN ('fleet_vehicle_model','fleet_unit') AND resource_id IN ($1,$2)",modelID,unitID).Scan(&audits);err!=nil{t.Fatal(err)};if audits!=3{t.Fatalf("expected three transactional fleet audit events, got %d",audits)}
}
