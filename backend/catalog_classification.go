package main

import (
	"net/http"
	"strings"

	"github.com/jackc/pgx/v5"
)

var canonicalCommercialGroups = map[string]bool{
	"rental_with_driver": true,
	"rental_self_drive": true,
	"day_tour": true,
	"multi_day_tour": true,
	"experience_ticket": true,
}

// classifyCatalogProduct records an explicit owner decision without rewriting legacy product_type.
func (a *app) classifyCatalogProduct(w http.ResponseWriter, r *http.Request) {
	var in struct {
		CommercialGroup string `json:"commercial_group"`
		Reason          string `json:"reason"`
	}
	if !decodeJSON(w, r, &in, 8<<10) {
		return
	}
	in.CommercialGroup = strings.TrimSpace(in.CommercialGroup)
	in.Reason = strings.TrimSpace(in.Reason)
	if !canonicalCommercialGroups[in.CommercialGroup] || len(in.Reason) < 10 || len(in.Reason) > 500 {
		writeError(w, http.StatusBadRequest, "commercial_group harus salah satu dari lima kelompok komersial BDM dan reason harus 10–500 karakter")
		return
	}

	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai klasifikasi produk")
		return
	}
	defer tx.Rollback(r.Context())

	id := r.PathValue("id")
	var previous, productType string
	err = tx.QueryRow(r.Context(), "SELECT COALESCE(commercial_group,''),product_type FROM catalog_products WHERE id=$1 FOR UPDATE", id).Scan(&previous,&productType)
	if err == pgx.ErrNoRows {
		writeError(w, http.StatusNotFound, "produk katalog tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusBadRequest, "ID produk katalog tidak valid")
		return
	}
	if (in.CommercialGroup=="rental_with_driver" || in.CommercialGroup=="rental_self_drive") && productType!="car_rental" { writeError(w,http.StatusConflict,"kelompok layanan kendaraan hanya dapat dipakai pada produk car_rental"); return }
	if in.CommercialGroup=="experience_ticket" && productType!="ticket" && productType!="activity" { writeError(w,http.StatusConflict,"tiket pengalaman harus memakai product_type ticket atau activity legacy yang ditinjau"); return }
	if previous == in.CommercialGroup {
		if err := tx.Commit(r.Context()); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal menyelesaikan klasifikasi produk")
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"product_id": id, "commercial_group": previous, "changed": false})
		return
	}

	if _, err = tx.Exec(r.Context(), "UPDATE catalog_products SET commercial_group=$2,updated_at=NOW() WHERE id=$1", id, in.CommercialGroup); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyimpan klasifikasi produk")
		return
	}
	var actorID string
	if value := r.Context().Value(sessionUserKey); value != nil {
		actorID, _ = value.(string)
	}
	if _, err = tx.Exec(r.Context(), `INSERT INTO catalog_product_classification_history
		(product_id,previous_group,new_group,reason,changed_by)
		VALUES($1,NULLIF($2,''),$3,$4,NULLIF($5,'')::uuid)`,
		id, previous, in.CommercialGroup, in.Reason, actorID); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat riwayat klasifikasi")
		return
	}
	if err = insertDomainAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "classify", "catalog_product", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit klasifikasi")
		return
	}
	if err = tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan klasifikasi produk")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"product_id": id,
		"previous_commercial_group": previous,
		"commercial_group": in.CommercialGroup,
		"reason": in.Reason,
		"changed": true,
	})
}
