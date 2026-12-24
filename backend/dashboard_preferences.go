package main

import (
	"encoding/json"
	"errors"
	"net/http"
	"strings"

	"github.com/jackc/pgx/v5"
)

type dashboardPreferences struct {
	VisibleKPIs []string `json:"visible_kpis"`
	ShowOperations bool `json:"show_operations"`
	ShowQuickLinks bool `json:"show_quick_links"`
	ShowModules bool `json:"show_modules"`
	Density string `json:"density"`
}
func defaultDashboardPreferences() dashboardPreferences {
	return dashboardPreferences{VisibleKPIs:[]string{"revenue","bookings","action","customers","member_accounts","receivables","leads"},ShowOperations:true,ShowQuickLinks:true,ShowModules:true,Density:"comfortable"}
}
func (a *app) getDashboardPreferences(w http.ResponseWriter,r *http.Request) {
	adminID:=r.Context().Value(sessionUserKey).(string)
	var raw []byte
	err:=a.db.QueryRow(r.Context(),"SELECT preferences FROM admin_dashboard_preferences WHERE admin_user_id=$1",adminID).Scan(&raw)
	if err!=nil&&!errors.Is(err,pgx.ErrNoRows){writeError(w,500,"gagal membaca pengaturan dashboard");return}
	if len(raw)==0{writeJSON(w,200,defaultDashboardPreferences());return}
	var prefs dashboardPreferences
	if err=json.Unmarshal(raw,&prefs);err!=nil{writeError(w,500,"pengaturan dashboard tidak valid");return}
	writeJSON(w,200,prefs)
}
func (a *app) updateDashboardPreferences(w http.ResponseWriter,r *http.Request) {
	adminID:=r.Context().Value(sessionUserKey).(string)
	var in dashboardPreferences
	if !decodeJSON(w,r,&in,8<<10){return}
	allowed:=map[string]bool{"revenue":true,"bookings":true,"action":true,"customers":true,"member_accounts":true,"receivables":true,"leads":true}
	seen:=map[string]bool{}
	for _,key:=range in.VisibleKPIs{key=strings.TrimSpace(key);if !allowed[key]||seen[key]{writeError(w,400,"pilihan KPI dashboard tidak valid");return};seen[key]=true}
	if len(seen)==0{writeError(w,400,"minimal satu KPI harus ditampilkan");return}
	if in.Density==""{in.Density="comfortable"}
	if in.Density!="comfortable"&&in.Density!="compact"{writeError(w,400,"density dashboard tidak valid");return}
	payload,err:=json.Marshal(in);if err!=nil{writeError(w,400,"pengaturan dashboard tidak valid");return}
	_,err=a.db.Exec(r.Context(),"INSERT INTO admin_dashboard_preferences(admin_user_id,preferences,updated_at) VALUES($1,$2::jsonb,NOW()) ON CONFLICT(admin_user_id) DO UPDATE SET preferences=EXCLUDED.preferences,updated_at=NOW()",adminID,string(payload))
	if err!=nil{writeError(w,500,"gagal menyimpan pengaturan dashboard");return}
	writeJSON(w,200,in)
}
