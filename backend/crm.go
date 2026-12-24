package main

import (
	"context"
	"errors"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/jackc/pgx/v5"
)

type customerInput struct {
	FullName          string `json:"full_name"`
	Email             string `json:"email"`
	Phone             string `json:"phone"`
	CountryCode       string `json:"country_code"`
	PreferredLanguage string `json:"preferred_language"`
	Notes             string `json:"notes"`
}

type customerRecord struct {
	ID                string `json:"id"`
	FullName          string `json:"full_name"`
	Email             string `json:"email"`
	Phone             string `json:"phone"`
	CountryCode       string `json:"country_code"`
	PreferredLanguage string `json:"preferred_language"`
	Notes             string `json:"notes"`
	Status            string `json:"status"`
	MemberAccountStatus string `json:"member_account_status"`
	MemberLastLoginAt string `json:"member_last_login_at"`
	CreatedAt         string `json:"created_at"`
	UpdatedAt         string `json:"updated_at"`
}

var countryCodePattern = regexp.MustCompile(`^[A-Z]{2}$`)

func normalizeCustomerInput(w http.ResponseWriter, r *http.Request) (customerInput, bool) {
	var input customerInput
	if !decodeJSON(w, r, &input, 32*1024) {
		return input, false
	}
	input.FullName = strings.TrimSpace(input.FullName)
	input.Email = strings.ToLower(strings.TrimSpace(input.Email))
	input.Phone = strings.TrimSpace(input.Phone)
	input.CountryCode = strings.ToUpper(strings.TrimSpace(input.CountryCode))
	input.PreferredLanguage = strings.ToLower(strings.TrimSpace(input.PreferredLanguage))
	input.Notes = strings.TrimSpace(input.Notes)

	if input.FullName == "" || len(input.FullName) > 200 {
		writeError(w, http.StatusBadRequest, "nama pelanggan wajib diisi dan maksimal 200 karakter")
		return input, false
	}
	if input.Email == "" && input.Phone == "" {
		writeError(w, http.StatusBadRequest, "email atau nomor telepon wajib diisi")
		return input, false
	}
	if len(input.Email) > 254 || (input.Email != "" && (!strings.Contains(input.Email, "@") || strings.HasPrefix(input.Email, "@") || strings.HasSuffix(input.Email, "@"))) {
		writeError(w, http.StatusBadRequest, "format email tidak valid")
		return input, false
	}
	if len(input.Phone) > 40 {
		writeError(w, http.StatusBadRequest, "nomor telepon maksimal 40 karakter")
		return input, false
	}
	if input.CountryCode != "" && !countryCodePattern.MatchString(input.CountryCode) {
		writeError(w, http.StatusBadRequest, "country_code harus berupa kode negara dua huruf")
		return input, false
	}
	if input.PreferredLanguage == "" {
		input.PreferredLanguage = "id"
	}
	if len(input.PreferredLanguage) > 12 || len(input.Notes) > 5000 {
		writeError(w, http.StatusBadRequest, "bahasa atau catatan pelanggan melebihi batas")
		return input, false
	}
	return input, true
}

func normalizedPhone(phone string) string {
	var b strings.Builder
	for i, r := range phone {
		if r >= '0' && r <= '9' {
			b.WriteRune(r)
		} else if r == '+' && i == 0 {
			b.WriteRune(r)
		}
	}
	return b.String()
}

func insertDomainAuditEvent(ctx context.Context, tx pgx.Tx, actor any, action, resourceType, resourceID string) error {
	_, err := tx.Exec(ctx,
		"INSERT INTO audit_events(actor_id,action,resource_type,resource_id) VALUES($1,$2,$3,$4)",
		actor, action, resourceType, resourceID,
	)
	return err
}

func (a *app) adminCustomers(w http.ResponseWriter, r *http.Request) {
	limit := 50
	offset := 0
	if raw := r.URL.Query().Get("limit"); raw != "" {
		parsed, err := strconv.Atoi(raw)
		if err != nil || parsed < 1 || parsed > 100 {
			writeError(w, http.StatusBadRequest, "limit harus antara 1 dan 100")
			return
		}
		limit = parsed
	}
	if raw := r.URL.Query().Get("offset"); raw != "" {
		parsed, err := strconv.Atoi(raw)
		if err != nil || parsed < 0 || parsed > 10000 {
			writeError(w, http.StatusBadRequest, "offset harus antara 0 dan 10000")
			return
		}
		offset = parsed
	}
	query := strings.TrimSpace(r.URL.Query().Get("q"))
	if len(query) > 120 {
		writeError(w, http.StatusBadRequest, "kata pencarian maksimal 120 karakter")
		return
	}

	var total int
	if err := a.db.QueryRow(r.Context(), `
SELECT COUNT(*) FROM customers
WHERE status <> 'merged'
  AND ($1 = '' OR full_name ILIKE '%' || $1 || '%' OR email ILIKE '%' || $1 || '%' OR phone ILIKE '%' || $1 || '%')`, query).Scan(&total); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menghitung pelanggan")
		return
	}
	rows, err := a.db.Query(r.Context(), `
SELECT c.id::text,c.full_name,COALESCE(c.email,''),COALESCE(c.phone,''),COALESCE(c.country_code,''),c.preferred_language,COALESCE(c.notes,''),c.status,COALESCE(a.status,'not_registered'),COALESCE(a.last_login_at::text,''),c.created_at::text,c.updated_at::text
FROM customers c
LEFT JOIN customer_accounts a ON a.customer_id=c.id
WHERE c.status <> 'merged'
  AND ($1 = '' OR c.full_name ILIKE '%' || $1 || '%' OR c.email ILIKE '%' || $1 || '%' OR c.phone ILIKE '%' || $1 || '%')
ORDER BY c.updated_at DESC,c.id
LIMIT $2 OFFSET $3`, query, limit, offset)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca pelanggan")
		return
	}
	defer rows.Close()
	items := make([]customerRecord, 0, limit)
	for rows.Next() {
		var item customerRecord
		if err := rows.Scan(&item.ID, &item.FullName, &item.Email, &item.Phone, &item.CountryCode, &item.PreferredLanguage, &item.Notes, &item.Status, &item.MemberAccountStatus, &item.MemberLastLoginAt, &item.CreatedAt, &item.UpdatedAt); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal membaca pelanggan")
			return
		}
		items = append(items, item)
	}
	if rows.Err() != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca pelanggan")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": items, "total": total, "limit": limit, "offset": offset})
}

func (a *app) adminCustomer(w http.ResponseWriter, r *http.Request) {
	var item customerRecord
	err := a.db.QueryRow(r.Context(), `
SELECT c.id::text,c.full_name,COALESCE(c.email,''),COALESCE(c.phone,''),COALESCE(c.country_code,''),c.preferred_language,COALESCE(c.notes,''),c.status,COALESCE(a.status,'not_registered'),COALESCE(a.last_login_at::text,''),c.created_at::text,c.updated_at::text
FROM customers c LEFT JOIN customer_accounts a ON a.customer_id=c.id WHERE c.id=$1`, r.PathValue("id")).Scan(&item.ID, &item.FullName, &item.Email, &item.Phone, &item.CountryCode, &item.PreferredLanguage, &item.Notes, &item.Status, &item.MemberAccountStatus, &item.MemberLastLoginAt, &item.CreatedAt, &item.UpdatedAt)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "pelanggan tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusBadRequest, "ID pelanggan tidak valid")
		return
	}
	writeJSON(w, http.StatusOK, item)
}

func (a *app) createCustomer(w http.ResponseWriter, r *http.Request) {
	input, ok := normalizeCustomerInput(w, r)
	if !ok {
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai penyimpanan pelanggan")
		return
	}
	defer tx.Rollback(r.Context())

	var item customerRecord
	err = tx.QueryRow(r.Context(), `
INSERT INTO customers(full_name,email,phone,phone_normalized,country_code,preferred_language,notes)
VALUES($1,NULLIF($2,''),NULLIF($3,''),NULLIF($4,''),NULLIF($5,''),$6,NULLIF($7,''))
RETURNING id::text,full_name,COALESCE(email,''),COALESCE(phone,''),COALESCE(country_code,''),preferred_language,COALESCE(notes,''),status,created_at::text,updated_at::text`,
		input.FullName, input.Email, input.Phone, normalizedPhone(input.Phone), input.CountryCode, input.PreferredLanguage, input.Notes,
	).Scan(&item.ID, &item.FullName, &item.Email, &item.Phone, &item.CountryCode, &item.PreferredLanguage, &item.Notes, &item.Status, &item.CreatedAt, &item.UpdatedAt)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyimpan pelanggan")
		return
	}
	if err := insertDomainAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "create", "customer", item.ID); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit pelanggan")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan penyimpanan pelanggan")
		return
	}
	writeJSON(w, http.StatusCreated, item)
}

func (a *app) updateCustomer(w http.ResponseWriter, r *http.Request) {
	input, ok := normalizeCustomerInput(w, r)
	if !ok {
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai perubahan pelanggan")
		return
	}
	defer tx.Rollback(r.Context())

	var item customerRecord
	err = tx.QueryRow(r.Context(), `
UPDATE customers SET full_name=$2,email=NULLIF($3,''),phone=NULLIF($4,''),phone_normalized=NULLIF($5,''),country_code=NULLIF($6,''),preferred_language=$7,notes=NULLIF($8,''),updated_at=NOW()
WHERE id=$1 AND status <> 'merged'
RETURNING id::text,full_name,COALESCE(email,''),COALESCE(phone,''),COALESCE(country_code,''),preferred_language,COALESCE(notes,''),status,created_at::text,updated_at::text`,
		r.PathValue("id"), input.FullName, input.Email, input.Phone, normalizedPhone(input.Phone), input.CountryCode, input.PreferredLanguage, input.Notes,
	).Scan(&item.ID, &item.FullName, &item.Email, &item.Phone, &item.CountryCode, &item.PreferredLanguage, &item.Notes, &item.Status, &item.CreatedAt, &item.UpdatedAt)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "pelanggan tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusBadRequest, "ID pelanggan tidak valid atau perubahan tidak dapat diproses")
		return
	}
	if err := insertDomainAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "update", "customer", item.ID); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit pelanggan")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyimpan perubahan pelanggan")
		return
	}
	writeJSON(w, http.StatusOK, item)
}

