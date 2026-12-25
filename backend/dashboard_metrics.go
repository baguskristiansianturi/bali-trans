package main

import (
	"net/http"
	"time"

	"github.com/jackc/pgx/v5"
)

// adminDashboardSummary is the authoritative Command Center snapshot.
// Fleet availability is calculated from physical units, live allocations and
// active blocks in the same database that powers Booking Desk.
func (a *app) adminDashboardSummary(w http.ResponseWriter, r *http.Request) {
	tx, err := a.db.BeginTx(r.Context(), pgx.TxOptions{IsoLevel: pgx.RepeatableRead, AccessMode: pgx.ReadOnly})
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membuka snapshot dashboard")
		return
	}
	defer tx.Rollback(r.Context())

	var out struct {
		BusinessDate string `json:"business_date"`
		GeneratedAt string `json:"generated_at"`
		Customers int64 `json:"customers"`
		MemberAccounts int64 `json:"member_accounts"`
		NewCustomersMonth int64 `json:"new_customers_month"`
		LeadsOpen int64 `json:"leads_open"`
		BookingsMonth int64 `json:"bookings_month"`
		BookingsToday int64 `json:"bookings_today"`
		BookingsNeedAction int64 `json:"bookings_need_action"`
		BookingsUpcoming int64 `json:"bookings_upcoming"`
		RevenueMonth string `json:"revenue_month"`
		RevenueMonthUSD string `json:"revenue_month_usd"`
		OutstandingInvoices string `json:"outstanding_invoices"`
		OutstandingInvoicesUSD string `json:"outstanding_invoices_usd"`
		FleetModels int64 `json:"fleet_models"`
		ActiveFleetModels int64 `json:"active_fleet_models"`
		TotalFleetUnits int64 `json:"total_fleet_units"`
		ActiveFleetUnits int64 `json:"active_fleet_units"`
		OwnedFleetUnits int64 `json:"owned_fleet_units"`
		ActiveOwnedFleetUnits int64 `json:"active_owned_fleet_units"`
		AvailableOwnedFleetUnitsNow int64 `json:"available_owned_fleet_units_now"`
		PartnerAvailableFleetUnitsNow int64 `json:"partner_available_fleet_units_now"`
		OnDemandAvailableFleetUnitsNow int64 `json:"on_demand_available_fleet_units_now"`
		MaintenanceFleetUnits int64 `json:"maintenance_fleet_units"`
		FleetByModel []map[string]any `json:"fleet_by_model"`
		SalesSeries []map[string]any `json:"sales_series"`
		PublishedProducts int64 `json:"published_products"`
		FollowUpsDue int64 `json:"follow_ups_due"`
		Currency string `json:"currency"`
	}

	err = tx.QueryRow(r.Context(), `
SELECT
  (NOW() AT TIME ZONE 'Asia/Makassar')::date::text,
  (SELECT COUNT(*) FROM customers WHERE status='active'),
  (SELECT COUNT(*) FROM customer_accounts WHERE status='active'),
  (SELECT COUNT(*) FROM customers WHERE status='active' AND created_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),
  (SELECT COUNT(*) FROM leads WHERE stage NOT IN ('won','lost')),
  (SELECT COUNT(*) FROM bookings WHERE created_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),
  (SELECT COUNT(DISTINCT b.id) FROM bookings b JOIN booking_items bi ON bi.booking_id=b.id WHERE b.status<>'cancelled' AND bi.starts_at >= (date_trunc('day', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar') AND bi.starts_at < ((date_trunc('day', NOW() AT TIME ZONE 'Asia/Makassar') + INTERVAL '1 day') AT TIME ZONE 'Asia/Makassar')),
  (SELECT COUNT(*) FROM bookings WHERE status IN ('inquiry','pending_confirmation','pending_payment')),
  (SELECT COUNT(*) FROM bookings WHERE status='confirmed' AND EXISTS (SELECT 1 FROM booking_items bi WHERE bi.booking_id=bookings.id AND bi.starts_at >= NOW())),
  COALESCE((SELECT SUM(amount) FROM payments WHERE status='succeeded' AND currency='IDR' AND paid_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),0)::numeric(14,2)::text,
  COALESCE((SELECT SUM(amount) FROM payments WHERE status='succeeded' AND currency='USD' AND paid_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),0)::numeric(14,2)::text,
  COALESCE((SELECT SUM(total_amount-amount_paid) FROM invoices WHERE status IN ('issued','partially_paid','overdue') AND currency='IDR' AND total_amount>amount_paid),0)::numeric(14,2)::text,
  COALESCE((SELECT SUM(total_amount-amount_paid) FROM invoices WHERE status IN ('issued','partially_paid','overdue') AND currency='USD' AND total_amount>amount_paid),0)::numeric(14,2)::text,
  (SELECT COUNT(*) FROM fleet_vehicle_models),
  (SELECT COUNT(*) FROM fleet_vehicle_models WHERE status='active'),
  (SELECT COUNT(*) FROM fleet_units),
  (SELECT COUNT(*) FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id AND m.status='active' WHERE u.operational_status='active'),
  (SELECT COUNT(*) FROM fleet_units WHERE ownership_type='owned'),
  (SELECT COUNT(*) FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id AND m.status='active' WHERE u.ownership_type='owned' AND u.operational_status='active'),
  (SELECT COUNT(*) FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id AND m.status='active' WHERE u.ownership_type='owned' AND u.operational_status='active'
    AND NOT EXISTS (SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.starts_at<=NOW() AND a.ends_at>NOW())
    AND NOT EXISTS (SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.starts_at<=NOW() AND b.ends_at>NOW())),
  (SELECT COUNT(*) FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id AND m.status='active' WHERE u.ownership_type='partner' AND u.operational_status='active'
    AND NOT EXISTS (SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.starts_at<=NOW() AND a.ends_at>NOW())
    AND NOT EXISTS (SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.starts_at<=NOW() AND b.ends_at>NOW())),
  (SELECT COUNT(*) FROM fleet_units u JOIN fleet_vehicle_models m ON m.id=u.vehicle_model_id AND m.status='active' WHERE u.ownership_type='on_demand' AND u.operational_status='active'
    AND NOT EXISTS (SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.starts_at<=NOW() AND a.ends_at>NOW())
    AND NOT EXISTS (SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.starts_at<=NOW() AND b.ends_at>NOW())),
  (SELECT COUNT(*) FROM fleet_units WHERE operational_status='maintenance'),
  (SELECT COUNT(*) FROM catalog_products WHERE status='published'),
  (SELECT COUNT(*) FROM follow_up_tasks WHERE status IN ('open','in_progress') AND due_at IS NOT NULL AND due_at <= NOW()),
  'IDR'
`).Scan(
		&out.BusinessDate, &out.Customers, &out.MemberAccounts, &out.NewCustomersMonth,
		&out.LeadsOpen, &out.BookingsMonth, &out.BookingsToday, &out.BookingsNeedAction,
		&out.BookingsUpcoming, &out.RevenueMonth, &out.RevenueMonthUSD,
		&out.OutstandingInvoices, &out.OutstandingInvoicesUSD, &out.FleetModels,
		&out.ActiveFleetModels, &out.TotalFleetUnits, &out.ActiveFleetUnits,
		&out.OwnedFleetUnits, &out.ActiveOwnedFleetUnits, &out.AvailableOwnedFleetUnitsNow,
		&out.PartnerAvailableFleetUnitsNow, &out.OnDemandAvailableFleetUnitsNow,
		&out.MaintenanceFleetUnits, &out.PublishedProducts, &out.FollowUpsDue, &out.Currency,
	)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menghitung ringkasan dashboard")
		return
	}

	out.FleetByModel = []map[string]any{}
	rows, err := tx.Query(r.Context(), `
SELECT m.id::text, COALESCE(c.name,'Tanpa kategori'), m.make, m.model, m.status,
       m.passenger_capacity, COUNT(u.id)::int,
       COUNT(u.id) FILTER (WHERE u.operational_status='active')::int,
       COUNT(u.id) FILTER (WHERE u.operational_status='maintenance')::int,
       COUNT(u.id) FILTER (WHERE u.operational_status='inactive')::int,
       COUNT(u.id) FILTER (WHERE m.status='active' AND u.operational_status='active' AND u.ownership_type='owned'
         AND NOT EXISTS (SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.starts_at<=NOW() AND a.ends_at>NOW())
         AND NOT EXISTS (SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.starts_at<=NOW() AND b.ends_at>NOW()))::int,
       COUNT(u.id) FILTER (WHERE m.status='active' AND u.operational_status='active' AND u.ownership_type='partner'
         AND NOT EXISTS (SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.starts_at<=NOW() AND a.ends_at>NOW())
         AND NOT EXISTS (SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.starts_at<=NOW() AND b.ends_at>NOW()))::int,
       COUNT(u.id) FILTER (WHERE m.status='active' AND u.operational_status='active' AND u.ownership_type='on_demand'
         AND NOT EXISTS (SELECT 1 FROM booking_vehicle_allocations a WHERE a.fleet_unit_id=u.id AND a.status IN ('held','confirmed') AND (a.status<>'held' OR a.hold_expires_at IS NULL OR a.hold_expires_at>NOW()) AND a.starts_at<=NOW() AND a.ends_at>NOW())
         AND NOT EXISTS (SELECT 1 FROM fleet_unit_blocks b WHERE b.fleet_unit_id=u.id AND b.status='active' AND b.starts_at<=NOW() AND b.ends_at>NOW()))::int
FROM fleet_vehicle_models m
LEFT JOIN fleet_vehicle_categories c ON c.id=m.category_id
LEFT JOIN fleet_units u ON u.vehicle_model_id=m.id
GROUP BY m.id,c.name,m.make,m.model,m.status,m.passenger_capacity
ORDER BY COALESCE(c.name,''),m.make,m.model
`)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca ringkasan inventaris armada")
		return
	}
	defer rows.Close()
	for rows.Next() {
		var id, category, make, model, status string
		var capacity *int
		var total, active, maintenance, inactive, availableOwned, partnerNeedConfirmation, onDemandNeedConfirmation int
		if err := rows.Scan(&id, &category, &make, &model, &status, &capacity, &total, &active, &maintenance, &inactive, &availableOwned, &partnerNeedConfirmation, &onDemandNeedConfirmation); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal membaca ringkasan inventaris armada")
			return
		}
		out.FleetByModel = append(out.FleetByModel, map[string]any{
			"model_id": id, "category": category, "make": make, "model": model,
			"model_status": status, "passenger_capacity": capacity,
			"total_units": total, "active_units": active, "maintenance_units": maintenance,
			"inactive_units": inactive, "available_owned_now": availableOwned,
			"partner_need_confirmation_now": partnerNeedConfirmation, "on_demand_need_confirmation_now": onDemandNeedConfirmation,
		})
	}
	rows.Close()
	if rows.Err() != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca ringkasan inventaris armada")
		return
	}

	out.SalesSeries = []map[string]any{}
	salesRows, err := tx.Query(r.Context(), `
WITH days AS (
  SELECT generate_series((NOW() AT TIME ZONE 'Asia/Makassar')::date - 6,
                         (NOW() AT TIME ZONE 'Asia/Makassar')::date,
                         INTERVAL '1 day')::date AS day
)
SELECT d.day::text,
       (SELECT COUNT(*) FROM bookings b WHERE (b.created_at AT TIME ZONE 'Asia/Makassar')::date=d.day)::int,
       COALESCE((SELECT SUM(p.amount) FROM payments p WHERE p.status='succeeded' AND p.currency='IDR' AND p.paid_at IS NOT NULL
                 AND (p.paid_at AT TIME ZONE 'Asia/Makassar')::date=d.day),0)::numeric(14,2)::text
FROM days d ORDER BY d.day
`)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca grafik penjualan dashboard")
		return
	}
	defer salesRows.Close()
	for salesRows.Next() {
		var day, paidRevenue string
		var bookingCount int
		if err := salesRows.Scan(&day, &bookingCount, &paidRevenue); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal membaca grafik penjualan dashboard")
			return
		}
		out.SalesSeries = append(out.SalesSeries, map[string]any{"date": day, "bookings": bookingCount, "paid_revenue": paidRevenue})
	}
	salesRows.Close()
	if salesRows.Err() != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca grafik penjualan dashboard")
		return
	}

	loc := mustLocation("Asia/Makassar")
	out.BusinessDate = time.Now().In(loc).Format("2006-01-02")
	out.GeneratedAt = time.Now().UTC().Format(time.RFC3339)
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan snapshot dashboard")
		return
	}
	writeJSON(w, http.StatusOK, out)
}
