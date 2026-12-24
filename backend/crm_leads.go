package main

import (
	"errors"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

var leadMoneyPattern = regexp.MustCompile(`^[0-9]+(?:\\.[0-9]{1,2})?$`)
var leadCurrencyPattern = regexp.MustCompile(`^[A-Z]{3}$`)

var leadChannels = map[string]bool{"website":true,"whatsapp":true,"instagram":true,"phone":true,"walk_in":true,"agent":true,"referral":true,"other":true}
var leadStages = map[string]bool{"new":true,"contacted":true,"qualified":true,"quotation_sent":true,"negotiating":true,"won":true,"lost":true}

type leadInput struct {
	CustomerID string `json:"customer_id"`
	SourceChannel string `json:"source_channel"`
	ExternalReference string `json:"external_reference"`
	Stage string `json:"stage"`
	Subject string `json:"subject"`
	RequestedService string `json:"requested_service"`
	RequestedStartAt string `json:"requested_start_at"`
	RequestedEndAt string `json:"requested_end_at"`
	PassengerCount *int `json:"passenger_count"`
	EstimatedValue string `json:"estimated_value"`
	Currency string `json:"currency"`
	LostReason string `json:"lost_reason"`
	OwnerAdminID string `json:"owner_admin_id"`
}

type leadRecord struct {
	ID string `json:"id"`
	CustomerID string `json:"customer_id,omitempty"`
	SourceChannel string `json:"source_channel"`
	ExternalReference string `json:"external_reference,omitempty"`
	Stage string `json:"stage"`
	Subject string `json:"subject"`
	RequestedService string `json:"requested_service,omitempty"`
	RequestedStartAt *string `json:"requested_start_at,omitempty"`
	RequestedEndAt *string `json:"requested_end_at,omitempty"`
	PassengerCount *int `json:"passenger_count,omitempty"`
	EstimatedValue string `json:"estimated_value,omitempty"`
	Currency string `json:"currency"`
	LostReason string `json:"lost_reason,omitempty"`
	OwnerAdminID string `json:"owner_admin_id,omitempty"`
	CreatedAt string `json:"created_at"`
	UpdatedAt string `json:"updated_at"`
}

func normalizeLeadInput(w http.ResponseWriter,r *http.Request)(leadInput,*time.Time,*time.Time,bool){
	var in leadInput
	if !decodeJSON(w,r,&in,32*1024){return in,nil,nil,false}
	in.CustomerID=strings.TrimSpace(in.CustomerID);in.SourceChannel=strings.TrimSpace(in.SourceChannel);in.ExternalReference=strings.TrimSpace(in.ExternalReference)
	in.Stage=strings.TrimSpace(in.Stage);in.Subject=strings.TrimSpace(in.Subject);in.RequestedService=strings.TrimSpace(in.RequestedService)
	in.RequestedStartAt=strings.TrimSpace(in.RequestedStartAt);in.RequestedEndAt=strings.TrimSpace(in.RequestedEndAt)
	in.EstimatedValue=strings.TrimSpace(in.EstimatedValue);in.Currency=strings.ToUpper(strings.TrimSpace(in.Currency))
	in.LostReason=strings.TrimSpace(in.LostReason);in.OwnerAdminID=strings.TrimSpace(in.OwnerAdminID)
	if in.SourceChannel==""||!leadChannels[in.SourceChannel]||in.Subject==""||len(in.Subject)>240||len(in.RequestedService)>160||len(in.ExternalReference)>160||len(in.LostReason)>1000 {
		writeError(w,http.StatusBadRequest,"kanal, subjek, atau detail prospek tidak valid");return in,nil,nil,false
	}
	if in.Stage==""{in.Stage="new"};if !leadStages[in.Stage]{writeError(w,http.StatusBadRequest,"tahap prospek tidak valid");return in,nil,nil,false}
	if in.Stage=="lost"&&in.LostReason==""{writeError(w,http.StatusBadRequest,"alasan prospek hilang wajib diisi");return in,nil,nil,false}
	if in.Currency==""{in.Currency="IDR"};if !leadCurrencyPattern.MatchString(in.Currency){writeError(w,http.StatusBadRequest,"currency harus berupa kode tiga huruf");return in,nil,nil,false}
	if in.EstimatedValue!=""&&!leadMoneyPattern.MatchString(in.EstimatedValue){writeError(w,http.StatusBadRequest,"estimated_value harus berupa nominal desimal positif atau nol");return in,nil,nil,false}
	if in.PassengerCount!=nil&&(*in.PassengerCount<1||*in.PassengerCount>1000){writeError(w,http.StatusBadRequest,"jumlah penumpang tidak valid");return in,nil,nil,false}
	parseTime:=func(raw string)(*time.Time,bool){if raw==""{return nil,true};v,e:=time.Parse(time.RFC3339,raw);if e!=nil{return nil,false};v=v.UTC();return &v,true}
	start,ok:=parseTime(in.RequestedStartAt);if !ok{writeError(w,http.StatusBadRequest,"requested_start_at harus RFC3339");return in,nil,nil,false}
	end,ok:=parseTime(in.RequestedEndAt);if !ok{writeError(w,http.StatusBadRequest,"requested_end_at harus RFC3339");return in,nil,nil,false}
	if start!=nil&&end!=nil&&!end.After(*start){writeError(w,http.StatusBadRequest,"waktu selesai harus setelah waktu mulai");return in,nil,nil,false}
	if in.CustomerID!=""&&len(in.CustomerID)!=36{writeError(w,http.StatusBadRequest,"customer_id tidak valid");return in,nil,nil,false}
	if in.OwnerAdminID!=""&&len(in.OwnerAdminID)!=36{writeError(w,http.StatusBadRequest,"owner_admin_id tidak valid");return in,nil,nil,false}
	return in,start,end,true
}

func (a *app) adminLeads(w http.ResponseWriter,r *http.Request){
	limit,offset:=50,0
	if raw:=r.URL.Query().Get("limit");raw!=""{v,e:=strconv.Atoi(raw);if e!=nil||v<1||v>100{writeError(w,http.StatusBadRequest,"limit harus antara 1 dan 100");return};limit=v}
	if raw:=r.URL.Query().Get("offset");raw!=""{v,e:=strconv.Atoi(raw);if e!=nil||v<0||v>10000{writeError(w,http.StatusBadRequest,"offset harus antara 0 dan 10000");return};offset=v}
	stage,channel,q:=strings.TrimSpace(r.URL.Query().Get("stage")),strings.TrimSpace(r.URL.Query().Get("source_channel")),strings.TrimSpace(r.URL.Query().Get("q"))
	if (stage!=""&&!leadStages[stage])||(channel!=""&&!leadChannels[channel])||len(q)>120{writeError(w,http.StatusBadRequest,"filter prospek tidak valid");return}
	var total int
	if err:=a.db.QueryRow(r.Context(),`SELECT COUNT(*) FROM leads WHERE ($1='' OR stage=$1) AND ($2='' OR source_channel=$2) AND ($3='' OR subject ILIKE '%'||$3||'%' OR requested_service ILIKE '%'||$3||'%')`,stage,channel,q).Scan(&total);err!=nil{writeError(w,http.StatusInternalServerError,"gagal menghitung prospek");return}
	rows,err:=a.db.Query(r.Context(),`SELECT id::text,COALESCE(customer_id::text,''),source_channel,COALESCE(external_reference,''),stage,subject,COALESCE(requested_service,''),requested_start_at::text,requested_end_at::text,passenger_count,COALESCE(estimated_value::text,''),currency,COALESCE(lost_reason,''),COALESCE(owner_admin_id::text,''),created_at::text,updated_at::text FROM leads WHERE ($1='' OR stage=$1) AND ($2='' OR source_channel=$2) AND ($3='' OR subject ILIKE '%'||$3||'%' OR requested_service ILIKE '%'||$3||'%') ORDER BY updated_at DESC,id LIMIT $4 OFFSET $5`,stage,channel,q,limit,offset)
	if err!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca prospek");return};defer rows.Close()
	items:=make([]leadRecord,0,limit)
	for rows.Next(){var x leadRecord;var start,end *string;if err:=rows.Scan(&x.ID,&x.CustomerID,&x.SourceChannel,&x.ExternalReference,&x.Stage,&x.Subject,&x.RequestedService,&start,&end,&x.PassengerCount,&x.EstimatedValue,&x.Currency,&x.LostReason,&x.OwnerAdminID,&x.CreatedAt,&x.UpdatedAt);err!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca prospek");return};x.RequestedStartAt=start;x.RequestedEndAt=end;items=append(items,x)}
	if rows.Err()!=nil{writeError(w,http.StatusInternalServerError,"gagal membaca prospek");return}
	writeJSON(w,http.StatusOK,map[string]any{"items":items,"total":total,"limit":limit,"offset":offset})
}

func (a *app) adminLead(w http.ResponseWriter,r *http.Request){
	var x leadRecord;var start,end *string
	err:=a.db.QueryRow(r.Context(),`SELECT id::text,COALESCE(customer_id::text,''),source_channel,COALESCE(external_reference,''),stage,subject,COALESCE(requested_service,''),requested_start_at::text,requested_end_at::text,passenger_count,COALESCE(estimated_value::text,''),currency,COALESCE(lost_reason,''),COALESCE(owner_admin_id::text,''),created_at::text,updated_at::text FROM leads WHERE id=$1`,r.PathValue("id")).Scan(&x.ID,&x.CustomerID,&x.SourceChannel,&x.ExternalReference,&x.Stage,&x.Subject,&x.RequestedService,&start,&end,&x.PassengerCount,&x.EstimatedValue,&x.Currency,&x.LostReason,&x.OwnerAdminID,&x.CreatedAt,&x.UpdatedAt)
	if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"prospek tidak ditemukan");return};if err!=nil{writeError(w,http.StatusBadRequest,"ID prospek tidak valid");return}
	x.RequestedStartAt=start;x.RequestedEndAt=end;writeJSON(w,http.StatusOK,x)
}

func (a *app) saveLead(w http.ResponseWriter,r *http.Request,create bool){
	in,start,end,ok:=normalizeLeadInput(w,r);if !ok{return}
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,http.StatusInternalServerError,"gagal memulai penyimpanan prospek");return};defer tx.Rollback(r.Context())
	var x leadRecord;var startOut,endOut *string
	query:=`INSERT INTO leads(customer_id,source_channel,external_reference,stage,subject,requested_service,requested_start_at,requested_end_at,passenger_count,estimated_value,currency,lost_reason,owner_admin_id) VALUES(NULLIF($1,'')::uuid,$2,NULLIF($3,''),$4,$5,NULLIF($6,''),$7,$8,$9,NULLIF($10,'')::numeric,$11,NULLIF($12,''),NULLIF($13,'')::uuid) RETURNING id::text,COALESCE(customer_id::text,''),source_channel,COALESCE(external_reference,''),stage,subject,COALESCE(requested_service,''),requested_start_at::text,requested_end_at::text,passenger_count,COALESCE(estimated_value::text,''),currency,COALESCE(lost_reason,''),COALESCE(owner_admin_id::text,''),created_at::text,updated_at::text`
	args:=[]any{in.CustomerID,in.SourceChannel,in.ExternalReference,in.Stage,in.Subject,in.RequestedService,start,end,in.PassengerCount,in.EstimatedValue,in.Currency,in.LostReason,in.OwnerAdminID}
	action:="create"
	if !create{query=`UPDATE leads SET customer_id=NULLIF($1,'')::uuid,source_channel=$2,external_reference=NULLIF($3,''),stage=$4,subject=$5,requested_service=NULLIF($6,''),requested_start_at=$7,requested_end_at=$8,passenger_count=$9,estimated_value=NULLIF($10,'')::numeric,currency=$11,lost_reason=NULLIF($12,''),owner_admin_id=NULLIF($13,'')::uuid,updated_at=NOW() WHERE id=$14 RETURNING id::text,COALESCE(customer_id::text,''),source_channel,COALESCE(external_reference,''),stage,subject,COALESCE(requested_service,''),requested_start_at::text,requested_end_at::text,passenger_count,COALESCE(estimated_value::text,''),currency,COALESCE(lost_reason,''),COALESCE(owner_admin_id::text,''),created_at::text,updated_at::text`;args=append(args,r.PathValue("id"));action="update"}
	err=tx.QueryRow(r.Context(),query,args...).Scan(&x.ID,&x.CustomerID,&x.SourceChannel,&x.ExternalReference,&x.Stage,&x.Subject,&x.RequestedService,&startOut,&endOut,&x.PassengerCount,&x.EstimatedValue,&x.Currency,&x.LostReason,&x.OwnerAdminID,&x.CreatedAt,&x.UpdatedAt)
	if errors.Is(err,pgx.ErrNoRows){writeError(w,http.StatusNotFound,"prospek tidak ditemukan");return};if err!=nil{writeError(w,http.StatusBadRequest,"data prospek tidak valid atau tidak dapat disimpan");return}
	if err:=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),action,"lead",x.ID);err!=nil{writeError(w,http.StatusInternalServerError,"gagal mencatat audit prospek");return}
	if err:=tx.Commit(r.Context());err!=nil{writeError(w,http.StatusInternalServerError,"gagal menyelesaikan penyimpanan prospek");return}
	x.RequestedStartAt=startOut;x.RequestedEndAt=endOut
	status:=http.StatusCreated;if !create{status=http.StatusOK};writeJSON(w,status,x)
}
