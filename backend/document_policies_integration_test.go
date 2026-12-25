package main

import (
 "context"
 "net/http"
 "net/http/httptest"
 "os"
 "strings"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

func TestOwnerDocumentNumberPolicyConfiguration(t *testing.T) {
 dsn:=os.Getenv("TEST_DATABASE_URL")
 if dsn=="" { t.Skip("TEST_DATABASE_URL is not configured") }
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 db,err:=pgxpool.New(ctx,dsn);if err!=nil{t.Fatal(err)};defer db.Close()
 if err:=migrate(ctx,db);err!=nil{t.Fatal(err)}
 suffix:=time.Now().UTC().Format("20060102150405000000000")
 var adminID,originalPrefix string
 if err:=db.QueryRow(ctx,"INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text","ci-doc-policy-"+suffix).Scan(&adminID);err!=nil{t.Fatal(err)}
 if err:=db.QueryRow(ctx,"SELECT prefix FROM document_number_policies WHERE document_type='commercial_invoice'").Scan(&originalPrefix);err!=nil{t.Fatal(err)}
 defer func(){_,_=db.Exec(ctx,"UPDATE document_number_policies SET prefix=$1,updated_at=NOW() WHERE document_type='commercial_invoice'",originalPrefix);_,_=db.Exec(ctx,"DELETE FROM admin_users WHERE id=$1",adminID)}()
 a:=&app{db:db}
 req:=httptest.NewRequest(http.MethodPut,"/api/v1/admin/document-number-policies/commercial_invoice",strings.NewReader(`{"prefix":"BTINV"}`)).WithContext(context.WithValue(ctx,sessionUserKey,adminID))
 req.SetPathValue("document_type","commercial_invoice")
 rec:=httptest.NewRecorder();a.updateDocumentNumberPolicy(rec,req)
 if rec.Code!=http.StatusOK{t.Fatalf("update policy=%d %s",rec.Code,rec.Body.String())}
 var prefix,period string
 if err:=db.QueryRow(ctx,"SELECT prefix,period_format FROM document_number_policies WHERE document_type='commercial_invoice'").Scan(&prefix,&period);err!=nil{t.Fatal(err)}
 if prefix!="BTINV"||period!="YYYYMM"{t.Fatalf("unexpected policy: %s %s",prefix,period)}
 invalid:=httptest.NewRequest(http.MethodPut,"/api/v1/admin/document-number-policies/commercial_invoice",strings.NewReader(`{"prefix":"INV-1"}`)).WithContext(context.WithValue(ctx,sessionUserKey,adminID))
 invalid.SetPathValue("document_type","commercial_invoice")
 invalidRec:=httptest.NewRecorder();a.updateDocumentNumberPolicy(invalidRec,invalid)
 if invalidRec.Code!=http.StatusBadRequest{t.Fatalf("invalid prefix status=%d body=%s",invalidRec.Code,invalidRec.Body.String())}
 var audits int
 if err:=db.QueryRow(ctx,"SELECT COUNT(*) FROM audit_events WHERE resource_type='document_number_policy' AND resource_id='commercial_invoice'").Scan(&audits);err!=nil{t.Fatal(err)}
 if audits<1{t.Fatal("document number policy update must create an audit event")}
}
