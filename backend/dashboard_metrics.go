package main

import (
	"net/http"
	"time"
)

// adminDashboardSummary reports only persisted operational and financial records.
// Empty tables correctly return zero; no sample/demo metrics are synthesized.
func (a *app) adminDashboardSummary(w http.ResponseWriter, r *http.Request) {
	var out struct {
		BusinessDate string `json:"business_date"`
		Customers int64 `json:"customers"`
		MemberAccounts int64 `json:"member_accounts"`
		NewCustomersMonth int64 `json:"new_customers_month"`
		LeadsOpen int64 `json:"leads_open"`
		BookingsMonth int64 `json:"bookings_month"`
		BookingsNeedAction int64 `json:"bookings_need_action"`
		BookingsUpcoming int64 `json:"bookings_upcoming"`
		RevenueMonth string `json:"revenue_month"`
		RevenueMonthUSD string `json:"revenue_month_usd"`
		OutstandingInvoices string `json:"outstanding_invoices"`
		OutstandingInvoicesUSD string `json:"outstanding_invoices_usd"`
		ActiveFleetUnits int64 `json:"active_fleet_units"`
		PublishedProducts int64 `json:"published_products"`
		FollowUpsDue int64 `json:"follow_ups_due"`
		Currency string `json:"currency"`
	}
	err := a.db.QueryRow(r.Context(), `
SELECT
  (NOW() AT TIME ZONE 'Asia/Makassar')::date::text,
  (SELECT COUNT(*) FROM customers WHERE status='active'),
  (SELECT COUNT(*) FROM customer_accounts WHERE status='active'),
  (SELECT COUNT(*) FROM customers WHERE status='active' AND created_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),
  (SELECT COUNT(*) FROM leads WHERE stage NOT IN ('won','lost')),
  (SELECT COUNT(*) FROM bookings WHERE created_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),
  (SELECT COUNT(*) FROM bookings WHERE status IN ('inquiry','pending_confirmation','pending_payment')),
  (SELECT COUNT(*) FROM bookings WHERE status='confirmed' AND EXISTS (SELECT 1 FROM booking_items bi WHERE bi.booking_id=bookings.id AND bi.starts_at >= NOW())),
  COALESCE((SELECT SUM(amount) FROM payments WHERE status='succeeded' AND currency='IDR' AND paid_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),0)::numeric(14,2)::text,
  COALESCE((SELECT SUM(amount) FROM payments WHERE status='succeeded' AND currency='USD' AND paid_at >= (date_trunc('month', NOW() AT TIME ZONE 'Asia/Makassar') AT TIME ZONE 'Asia/Makassar')),0)::numeric(14,2)::text,
  COALESCE((SELECT SUM(total_amount-amount_paid) FROM invoices WHERE status IN ('issued','partially_paid','overdue') AND currency='IDR' AND total_amount>amount_paid),0)::numeric(14,2)::text,
  COALESCE((SELECT SUM(total_amount-amount_paid) FROM invoices WHERE status IN ('issued','partially_paid','overdue') AND currency='USD' AND total_amount>amount_paid),0)::numeric(14,2)::text,
  (SELECT COUNT(*) FROM fleet_units WHERE operational_status='active'),
  (SELECT COUNT(*) FROM catalog_products WHERE status='published'),
  (SELECT COUNT(*) FROM follow_up_tasks WHERE status IN ('open','in_progress') AND due_at IS NOT NULL AND due_at <= NOW()),
  'IDR'
`).Scan(&out.BusinessDate,&out.Customers,&out.MemberAccounts,&out.NewCustomersMonth,&out.LeadsOpen,&out.BookingsMonth,&out.BookingsNeedAction,&out.BookingsUpcoming,&out.RevenueMonth,&out.RevenueMonthUSD,&out.OutstandingInvoices,&out.OutstandingInvoicesUSD,&out.ActiveFleetUnits,&out.PublishedProducts,&out.FollowUpsDue,&out.Currency)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menghitung ringkasan dashboard")
		return
	}
	out.BusinessDate = time.Now().In(mustLocation("Asia/Makassar")).Format("2006-01-02")
	writeJSON(w, http.StatusOK, out)
}
