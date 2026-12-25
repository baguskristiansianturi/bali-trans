package main

import (
 "net/http"
 "sort"
 "strings"
)

var supportedDocumentTypes = []string{"quotation","commercial_invoice","receipt","credit_note"}

func validDocumentType(value string) bool {
 for _, candidate := range supportedDocumentTypes { if value == candidate { return true } }
 return false
}

func (a *app) adminDocumentNumberPolicies(w http.ResponseWriter, r *http.Request) {
 rows, err := a.db.Query(r.Context(), "SELECT document_type,prefix,period_format,updated_at::text FROM document_number_policies ORDER BY document_type")
 if err != nil { writeError(w, http.StatusInternalServerError, "gagal membaca kebijakan nomor dokumen"); return }
 defer rows.Close()
 items := make([]map[string]string, 0, len(supportedDocumentTypes))
 for rows.Next() {
  var kind,prefix,period,updated string
  if err := rows.Scan(&kind,&prefix,&period,&updated); err != nil { writeError(w,http.StatusInternalServerError,"gagal membaca kebijakan nomor dokumen"); return }
  items = append(items,map[string]string{"document_type":kind,"prefix":prefix,"period_format":period,"updated_at":updated})
 }
 if rows.Err() != nil { writeError(w,http.StatusInternalServerError,"gagal membaca kebijakan nomor dokumen"); return }
 sort.Slice(items,func(i,j int)bool{return items[i]["document_type"]<items[j]["document_type"]})
 writeJSON(w,http.StatusOK,map[string]any{"items":items,"total":len(items)})
}

func (a *app) updateDocumentNumberPolicy(w http.ResponseWriter, r *http.Request) {
 kind := strings.TrimSpace(r.PathValue("document_type"))
 if !validDocumentType(kind) { writeError(w,http.StatusBadRequest,"jenis dokumen tidak valid"); return }
 var in struct { Prefix string `json:"prefix"` }
 if !decodeJSON(w,r,&in,4<<10) { return }
 in.Prefix = strings.ToUpper(strings.TrimSpace(in.Prefix))
 if len(in.Prefix)<2 || len(in.Prefix)>6 {
  writeError(w,http.StatusBadRequest,"prefix harus 2 sampai 6 huruf A-Z"); return
 }
 for _, ch := range in.Prefix { if ch<'A' || ch>'Z' { writeError(w,http.StatusBadRequest,"prefix harus 2 sampai 6 huruf A-Z"); return } }
 tx,err := a.db.Begin(r.Context())
 if err != nil { writeError(w,http.StatusInternalServerError,"gagal memulai perubahan kebijakan"); return }
 defer tx.Rollback(r.Context())
 var period,updated string
 err = tx.QueryRow(r.Context(),"UPDATE document_number_policies SET prefix=$1,updated_at=NOW() WHERE document_type=$2 RETURNING period_format,updated_at::text",in.Prefix,kind).Scan(&period,&updated)
 if err != nil { writeError(w,http.StatusNotFound,"kebijakan nomor dokumen tidak ditemukan"); return }
 if err = insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"update","document_number_policy",kind); err != nil {
  writeError(w,http.StatusInternalServerError,"gagal mencatat audit kebijakan nomor dokumen"); return
 }
 if err = tx.Commit(r.Context()); err != nil { writeError(w,http.StatusInternalServerError,"gagal menyimpan kebijakan nomor dokumen"); return }
 writeJSON(w,http.StatusOK,map[string]string{"document_type":kind,"prefix":in.Prefix,"period_format":period,"updated_at":updated})
}
