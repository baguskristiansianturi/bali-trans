package main

import (
	"errors"
	"net/http"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

type bookingFollowupInput struct {
	Channel string `json:"channel"`
	Direction string `json:"direction"`
	Note string `json:"note"`
	DueAt string `json:"due_at"`
}

func (a *app) adminBookingFollowups(w http.ResponseWriter, r *http.Request) {
	bookingID := r.PathValue("id")
	if r.Method == http.MethodGet {
		var exists bool
		if err := a.db.QueryRow(r.Context(), "SELECT EXISTS(SELECT 1 FROM bookings WHERE id=$1)", bookingID).Scan(&exists); err != nil {
			writeError(w, 400, "ID booking tidak valid")
			return
		}
		if !exists { writeError(w, 404, "booking tidak ditemukan"); return }
		rows, err := a.db.Query(r.Context(), `SELECT f.id::text,f.channel,f.direction,f.note,COALESCE(f.due_at::text,''),f.status,COALESCE(f.completed_at::text,''),f.created_at::text,COALESCE(u.username,'Owner') FROM booking_followups f LEFT JOIN admin_users u ON u.id=f.created_by WHERE f.booking_id=$1 ORDER BY f.created_at DESC,f.id DESC`, bookingID)
		if err != nil { writeError(w, 500, "gagal membaca riwayat follow-up"); return }
		defer rows.Close()
		items := make([]map[string]any, 0)
		for rows.Next() {
			var id, channel, direction, note, dueAt, status, completedAt, createdAt, createdBy string
			if err := rows.Scan(&id,&channel,&direction,&note,&dueAt,&status,&completedAt,&createdAt,&createdBy); err != nil { writeError(w,500,"gagal membaca riwayat follow-up"); return }
			items = append(items,map[string]any{"id":id,"channel":channel,"direction":direction,"note":note,"due_at":dueAt,"status":status,"completed_at":completedAt,"created_at":createdAt,"created_by":createdBy})
		}
		if rows.Err()!=nil { writeError(w,500,"gagal membaca riwayat follow-up"); return }
		writeJSON(w,200,map[string]any{"items":items})
		return
	}
	if r.Method != http.MethodPost { writeError(w,405,"metode tidak diizinkan"); return }
	var in bookingFollowupInput
	if !decodeJSON(w,r,&in,8<<10) { return }
	in.Channel = strings.TrimSpace(in.Channel)
	in.Direction = strings.TrimSpace(in.Direction)
	in.Note = strings.TrimSpace(in.Note)
	if in.Channel=="" { in.Channel="whatsapp" }
	if in.Direction=="" { in.Direction="outbound" }
	if in.Channel!="whatsapp"&&in.Channel!="phone"&&in.Channel!="email"&&in.Channel!="other" { writeError(w,400,"kanal follow-up tidak valid"); return }
	if in.Direction!="outbound"&&in.Direction!="inbound" { writeError(w,400,"arah komunikasi tidak valid"); return }
	if in.Note==""||len(in.Note)>4000 { writeError(w,400,"catatan follow-up wajib diisi (maksimal 4000 karakter)"); return }
	var dueAt any
	if strings.TrimSpace(in.DueAt)!="" { parsed,err:=time.Parse(time.RFC3339,in.DueAt);if err!=nil { writeError(w,400,"due_at harus RFC3339");return };dueAt=parsed }
	tx,err:=a.db.Begin(r.Context());if err!=nil { writeError(w,500,"gagal memulai follow-up");return };defer tx.Rollback(r.Context())
	var followupID string
	err=tx.QueryRow(r.Context(),`INSERT INTO booking_followups(booking_id,channel,direction,note,due_at,created_by) SELECT $1,$2,$3,$4,$5,$6 WHERE EXISTS(SELECT 1 FROM bookings WHERE id=$1) RETURNING id::text`,bookingID,in.Channel,in.Direction,in.Note,dueAt,r.Context().Value(sessionUserKey)).Scan(&followupID)
	if errors.Is(err,pgx.ErrNoRows) { writeError(w,404,"booking tidak ditemukan");return }
	if err!=nil { writeError(w,400,"gagal menyimpan follow-up");return }
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","booking_followup",followupID);err!=nil { writeError(w,500,"gagal mencatat audit follow-up");return }
	if err=tx.Commit(r.Context());err!=nil { writeError(w,500,"gagal menyimpan follow-up");return }
	writeJSON(w,201,map[string]any{"id":followupID,"booking_id":bookingID,"channel":in.Channel,"direction":in.Direction,"note":in.Note,"due_at":dueAt,"status":"open"})
}

func (a *app) completeBookingFollowup(w http.ResponseWriter,r *http.Request) {
	tx,err:=a.db.Begin(r.Context());if err!=nil { writeError(w,500,"gagal memulai transaksi");return };defer tx.Rollback(r.Context())
	tag,err:=tx.Exec(r.Context(),`UPDATE booking_followups SET status='completed',completed_at=NOW(),updated_at=NOW() WHERE id=$1 AND booking_id=$2 AND status='open'`,r.PathValue("followup_id"),r.PathValue("id"))
	if err!=nil { writeError(w,400,"follow-up tidak valid");return }
	if tag.RowsAffected()==0 { writeError(w,404,"follow-up tidak ditemukan atau sudah selesai");return }
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"complete","booking_followup",r.PathValue("followup_id"));err!=nil { writeError(w,500,"gagal mencatat penyelesaian follow-up");return }
	if err=tx.Commit(r.Context());err!=nil { writeError(w,500,"gagal menyelesaikan follow-up");return }
	writeJSON(w,200,map[string]any{"completed":true,"id":r.PathValue("followup_id")})
}
