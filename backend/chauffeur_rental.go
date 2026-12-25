package main

import (
	"encoding/json"
	"context"
	"net/http"
	"database/sql"
	"regexp"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
)

type chauffeurRentalTermsInput struct {
	IncludedDurationMinutes int      `json:"included_duration_minutes"`
	MaximumDurationMinutes  *int     `json:"maximum_duration_minutes"`
	OperatingStart          string   `json:"operating_start"`
	OperatingEnd            string   `json:"operating_end"`
	OvertimeAmount          string   `json:"overtime_amount"`
	OvertimeUnit            string   `json:"overtime_unit"`
	BookingCutoffMinutes    int      `json:"booking_cutoff_minutes"`
	ServiceAreas            []string `json:"service_areas"`
	PickupPolicy            string   `json:"pickup_policy"`
	Inclusions              []string `json:"inclusions"`
	Exclusions              []string `json:"exclusions"`
	FuelIncluded            *bool    `json:"fuel_included"`
	ParkingIncluded         *bool    `json:"parking_included"`
	TollIncluded            *bool    `json:"toll_included"`
}

var chauffeurMoneyPattern = regexp.MustCompile(`^(0|[1-9][0-9]{0,11})(\.[0-9]{1,2})?$`)

func (a *app) putChauffeurRentalTerms(w http.ResponseWriter, r *http.Request) {
	var in chauffeurRentalTermsInput
	if !decodeJSON(w, r, &in, 32<<10) { return }
	in.OperatingStart = strings.TrimSpace(in.OperatingStart)
	in.OperatingEnd = strings.TrimSpace(in.OperatingEnd)
	in.OvertimeAmount = strings.TrimSpace(in.OvertimeAmount)
	in.OvertimeUnit = strings.TrimSpace(in.OvertimeUnit)
	in.PickupPolicy = strings.TrimSpace(in.PickupPolicy)
	if in.IncludedDurationMinutes < 1 || in.IncludedDurationMinutes > 1440 ||
		(in.MaximumDurationMinutes != nil && (*in.MaximumDurationMinutes < in.IncludedDurationMinutes || *in.MaximumDurationMinutes > 10080)) ||
		in.BookingCutoffMinutes < 0 || in.BookingCutoffMinutes > 10080 ||
		len(in.ServiceAreas) > 100 || len(in.Inclusions) > 100 || len(in.Exclusions) > 100 ||
		len(in.PickupPolicy) < 10 || len(in.PickupPolicy) > 2000 {
		writeError(w, http.StatusBadRequest, "durasi, batas pemesanan, area layanan, atau kebijakan penjemputan tidak valid")
		return
	}
	for _, values := range [][]string{in.ServiceAreas, in.Inclusions, in.Exclusions} {
		for _, value := range values {
			if strings.TrimSpace(value) == "" || len(value) > 300 {
				writeError(w, http.StatusBadRequest, "daftar area, inklusi, dan eksklusi harus berisi teks yang valid")
				return
			}
		}
	}
	if (in.OperatingStart == "") != (in.OperatingEnd == "") {
		writeError(w, http.StatusBadRequest, "jam operasional harus diisi berpasangan")
		return
	}
	for _, value := range []string{in.OperatingStart, in.OperatingEnd} {
		if value != "" {
			if _, err := time.Parse("15:04", value); err != nil {
				writeError(w, http.StatusBadRequest, "jam operasional harus berformat HH:MM")
				return
			}
		}
	}
	if in.OperatingStart != "" && in.OperatingEnd <= in.OperatingStart {
		writeError(w, http.StatusBadRequest, "jam akhir operasional harus setelah jam mulai pada hari yang sama")
		return
	}
	if in.OvertimeAmount == "" {
		if in.OvertimeUnit != "" {
			writeError(w, http.StatusBadRequest, "overtime_unit tidak boleh diisi tanpa overtime_amount")
			return
		}
	} else if !chauffeurMoneyPattern.MatchString(in.OvertimeAmount) || (in.OvertimeUnit != "per_30_minutes" && in.OvertimeUnit != "per_hour") {
		writeError(w, http.StatusBadRequest, "tarif overtime atau satuannya tidak valid")
		return
	}
	if in.ServiceAreas == nil { in.ServiceAreas = []string{} }
	if in.Inclusions == nil { in.Inclusions = []string{} }
	if in.Exclusions == nil { in.Exclusions = []string{} }
	serviceAreas, _ := json.Marshal(in.ServiceAreas)
	inclusions, _ := json.Marshal(in.Inclusions)
	exclusions, _ := json.Marshal(in.Exclusions)

	tx, err := a.db.Begin(r.Context())
	if err != nil { writeError(w, http.StatusInternalServerError, "gagal memulai penyimpanan ketentuan rental"); return }
	defer tx.Rollback(r.Context())

	var productType, group, status string
	err = tx.QueryRow(r.Context(), "SELECT product_type,COALESCE(commercial_group,''),status FROM catalog_products WHERE id=$1 FOR UPDATE", r.PathValue("id")).Scan(&productType, &group, &status)
	if err == pgx.ErrNoRows { writeError(w, http.StatusNotFound, "produk katalog tidak ditemukan"); return }
	if err != nil { writeError(w, http.StatusBadRequest, "ID produk katalog tidak valid"); return }
	if productType != "car_rental" || group != "rental_with_driver" {
		writeError(w, http.StatusConflict, "ketentuan ini hanya berlaku untuk produk car_rental yang diklasifikasikan rental_with_driver")
		return
	}
	if status != "draft" { writeError(w, http.StatusConflict, "ketentuan hanya dapat diubah saat produk masih draft; perubahan produk published memerlukan revisi/versioning"); return }

	_, err = tx.Exec(r.Context(), `INSERT INTO catalog_chauffeur_rental_terms
		(product_id,included_duration_minutes,maximum_duration_minutes,operating_start,operating_end,
		 overtime_amount,overtime_unit,booking_cutoff_minutes,service_areas,pickup_policy,inclusions,exclusions,
		 fuel_included,parking_included,toll_included,updated_at)
		VALUES($1,$2,$3,NULLIF($4,'')::time,NULLIF($5,'')::time,NULLIF($6,'')::numeric,NULLIF($7,''),
		 $8,$9::jsonb,$10,$11::jsonb,$12::jsonb,$13,$14,$15,NOW())
		ON CONFLICT(product_id) DO UPDATE SET
		 included_duration_minutes=EXCLUDED.included_duration_minutes,
		 maximum_duration_minutes=EXCLUDED.maximum_duration_minutes,
		 operating_start=EXCLUDED.operating_start,operating_end=EXCLUDED.operating_end,
		 overtime_amount=EXCLUDED.overtime_amount,overtime_unit=EXCLUDED.overtime_unit,
		 booking_cutoff_minutes=EXCLUDED.booking_cutoff_minutes,service_areas=EXCLUDED.service_areas,
		 pickup_policy=EXCLUDED.pickup_policy,inclusions=EXCLUDED.inclusions,exclusions=EXCLUDED.exclusions,
		 fuel_included=EXCLUDED.fuel_included,parking_included=EXCLUDED.parking_included,
		 toll_included=EXCLUDED.toll_included,updated_at=NOW()`,
		r.PathValue("id"),in.IncludedDurationMinutes,in.MaximumDurationMinutes,in.OperatingStart,in.OperatingEnd,
		in.OvertimeAmount,in.OvertimeUnit,in.BookingCutoffMinutes,serviceAreas,in.PickupPolicy,inclusions,exclusions,
		in.FuelIncluded,in.ParkingIncluded,in.TollIncluded)
	if err != nil { writeError(w, http.StatusBadRequest, "ketentuan rental tidak dapat disimpan"); return }
	if err = insertDomainAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "update", "chauffeur_rental_terms", r.PathValue("id")); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit ketentuan rental"); return
	}
	if err = tx.Commit(r.Context()); err != nil { writeError(w, http.StatusInternalServerError, "gagal menyelesaikan penyimpanan ketentuan rental"); return }
	writeJSON(w, http.StatusOK, map[string]any{"product_id":r.PathValue("id"),"commercial_group":group,"included_duration_minutes":in.IncludedDurationMinutes,"maximum_duration_minutes":in.MaximumDurationMinutes,"operating_start":in.OperatingStart,"operating_end":in.OperatingEnd,"overtime_amount":in.OvertimeAmount,"overtime_unit":in.OvertimeUnit,"booking_cutoff_minutes":in.BookingCutoffMinutes,"service_areas":in.ServiceAreas,"pickup_policy":in.PickupPolicy,"inclusions":in.Inclusions,"exclusions":in.Exclusions,"fuel_included":in.FuelIncluded,"parking_included":in.ParkingIncluded,"toll_included":in.TollIncluded,"driver_included":true})
}


// validateChauffeurRentalBooking enforces configured service terms before a booking
// is priced or inventory is reserved. Overtime is rejected until its quote calculation
// is wired into the shared pricing engine, preventing under-collection.
func validateChauffeurRentalBooking(ctx context.Context, tx pgx.Tx, productID string, start, end time.Time, timezone string, now time.Time) (map[string]any, error) {
	var group string
	if err := tx.QueryRow(ctx, "SELECT COALESCE(commercial_group,'') FROM catalog_products WHERE id=$1", productID).Scan(&group); err != nil { return nil, err }
	if group != "rental_with_driver" { return nil, nil }

	var included int
	var maximum sql.NullInt64
	var operatingStart, operatingEnd, overtimeAmount, overtimeUnit sql.NullString
	var cutoff int
	var serviceAreas, inclusions, exclusions json.RawMessage
	var pickupPolicy string
	var fuel, parking, toll sql.NullBool
	err := tx.QueryRow(ctx, `SELECT included_duration_minutes,maximum_duration_minutes,
		COALESCE(operating_start::text,''),COALESCE(operating_end::text,''),
		COALESCE(overtime_amount::text,''),COALESCE(overtime_unit,''),booking_cutoff_minutes,
		service_areas,pickup_policy,inclusions,exclusions,fuel_included,parking_included,toll_included
		FROM catalog_chauffeur_rental_terms WHERE product_id=$1`, productID).Scan(
		&included,&maximum,&operatingStart,&operatingEnd,&overtimeAmount,&overtimeUnit,&cutoff,
		&serviceAreas,&pickupPolicy,&inclusions,&exclusions,&fuel,&parking,&toll)
	if err != nil { return nil, errors.New("ketentuan operasional rental dengan sopir belum lengkap") }
	if !end.After(start) { return nil, errors.New("waktu layanan rental tidak valid") }
	loc, err := time.LoadLocation(timezone)
	if err != nil { return nil, errors.New("zona waktu layanan tidak valid") }
	localStart, localEnd := start.In(loc), end.In(loc)
	duration := int(end.Sub(start).Minutes())
	if start.Before(now.Add(time.Duration(cutoff)*time.Minute)) {
		return nil, errors.New("pemesanan melewati batas waktu minimum sebelum penjemputan")
	}
	if maximum.Valid && int64(duration) > maximum.Int64 {
		return nil, errors.New("durasi layanan melebihi batas maksimum produk")
	}
	if operatingStart.Valid && operatingEnd.Valid {
		if localStart.Format("2006-01-02") != localEnd.Format("2006-01-02") ||
			localStart.Format("15:04:05") < operatingStart.String ||
			localEnd.Format("15:04:05") > operatingEnd.String {
			return nil, errors.New("jadwal layanan berada di luar jam operasional produk")
		}
	}
	if duration > included {
		if overtimeAmount.Valid && overtimeAmount.String != "" && overtimeUnit.Valid && overtimeUnit.String != "" {
			return nil, errors.New("durasi melebihi waktu termasuk; perhitungan biaya overtime belum tersedia pada pricing engine")
		}
		return nil, errors.New("durasi melebihi waktu layanan yang termasuk dalam harga")
	}
	return map[string]any{
		"commercial_group":"rental_with_driver",
		"included_duration_minutes":included,
		"maximum_duration_minutes":func() any { if maximum.Valid { return maximum.Int64 }; return nil }(),
		"operating_start":operatingStart.String,"operating_end":operatingEnd.String,
		"booking_cutoff_minutes":cutoff,"service_timezone":timezone,
		"service_areas":serviceAreas,"pickup_policy":pickupPolicy,
		"inclusions":inclusions,"exclusions":exclusions,
		"fuel_included":func() any { if fuel.Valid { return fuel.Bool }; return nil }(),
		"parking_included":func() any { if parking.Valid { return parking.Bool }; return nil }(),
		"toll_included":func() any { if toll.Valid { return toll.Bool }; return nil }(),
		"driver_included":true,
	}, nil
}
