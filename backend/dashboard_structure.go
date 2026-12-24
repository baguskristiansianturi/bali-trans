package main

import (
	"encoding/json"
	"net/http"
)

type dashboardModule struct {
	Key         string   `json:"key"`
	Name        string   `json:"name"`
	Group       string   `json:"group"`
	Description string   `json:"description"`
	Status      string   `json:"status"`
	Capabilities []string `json:"capabilities"`
	Endpoints   []string `json:"endpoints,omitempty"`
}

type dashboardStructureResponse struct {
	Version  string            `json:"version"`
	Timezone string            `json:"business_timezone"`
	Modules  []dashboardModule `json:"modules"`
}

// dashboardModules is the backend-owned module registry. Status describes
// implementation evidence, not user permissions or frontend visibility.
func dashboardModules() []dashboardModule {
	return []dashboardModule{
		{Key:"command_center", Name:"Ringkasan", Group:"Manajemen", Description:"Ringkasan bisnis dari data produksi, KPI, preferensi dashboard, dan akses modul.", Status:"partial", Capabilities:[]string{"business_kpis","revenue_and_receivables","customer_and_member_counts","dashboard_preferences"}, Endpoints:[]string{"GET /api/v1/admin/dashboard/summary","GET /api/v1/admin/dashboard/preferences","PUT /api/v1/admin/dashboard/preferences","GET /api/v1/admin/dashboard/structure"}},
		{Key:"sales_crm", Name:"Penjualan & CRM", Group:"Pelanggan", Description:"Data pelanggan, prospek, pipeline penjualan, follow-up, dan riwayat komunikasi.", Status:"partial", Capabilities:[]string{"customer_records","customer_search","customer_audit","member_registration_and_login","member_account_status_and_last_login","customer_country_and_language"}, Endpoints:[]string{"GET /api/v1/admin/customers","POST /api/v1/admin/customers","GET /api/v1/admin/customers/{id}","PUT /api/v1/admin/customers/{id}"}},
		{Key:"reservations_commerce", Name:"Reservasi & Commerce", Group:"Penjualan", Description:"Satu ledger reservasi untuk website, WhatsApp, Instagram, telepon, walk-in, dan admin.", Status:"partial", Capabilities:[]string{"multi_channel_booking_intake","customer_linkage","server_priced_booking_items","idempotent_booking_create","booking_status_history","transactional_fleet_hold_and_allocation","release_allocations_on_cancel_or_complete"}, Endpoints:[]string{"GET /api/v1/admin/bookings","POST /api/v1/admin/bookings","GET /api/v1/admin/bookings/{id}","POST /api/v1/admin/bookings/{id}/status","POST /api/v1/admin/bookings/{id}/allocate","POST /api/v1/admin/bookings/{id}/allocations/{allocation_id}/release"}},
		{Key:"product_catalogue", Name:"Produk & Katalog", Group:"Produk", Description:"Produk rental, transfer, private tour, One Day Tour, multi-day tour, aktivitas, itinerary, FAQ, dan SEO.", Status:"partial", Capabilities:[]string{"canonical_product_records","draft_product_crud","itinerary_faq_seo","legacy_package_compatibility","hierarchical_catalog_categories","product_category_assignments"}, Endpoints:[]string{"GET /api/v1/admin/catalog/categories","GET /api/v1/admin/catalog/products","POST /api/v1/admin/catalog/products","GET /api/v1/admin/catalog/products/{id}","PUT /api/v1/admin/catalog/products/{id}"}},
		{Key:"pricing_promotions", Name:"Harga & Promosi", Group:"Produk", Description:"Rate, satuan harga, masa berlaku, promo, target, dan kalkulasi harga server-side.", Status:"partial", Capabilities:[]string{"draft_rate_create_update_archive","promotion_campaign_create_list_status","promotion_targeting","server_price_quote","percentage_fixed_override_discount","price_snapshot_schema","cost_amount_margin","compare_at_sale_price"}, Endpoints:[]string{"POST /api/v1/admin/catalog/products/{id}/rates","PUT /api/v1/admin/catalog/products/{id}/rates/{rate_id}","DELETE /api/v1/admin/catalog/products/{id}/rates/{rate_id}","POST /api/v1/admin/pricing/quote","GET /api/v1/admin/promotions","POST /api/v1/admin/promotions","POST /api/v1/admin/promotions/{id}/status"}},
		{Key:"operations_dispatch", Name:"Operasional & Dispatch", Group:"Operasional", Description:"Jadwal layanan, manifest, penugasan driver/guide/mitra, pickup, dan penyelesaian layanan.", Status:"schema_only", Capabilities:[]string{"operational_assignments_schema","booking_operations_schema"}},
		{Key:"fleet_assets", Name:"Armada & Aset", Group:"Operasional", Description:"Model kendaraan, unit fisik, kalender ketersediaan, blokir, alokasi, dan perawatan.", Status:"partial", Capabilities:[]string{"vehicle_model_master_api","physical_fleet_unit_api","private_license_plate_field","fleet_unit_status_api","availability_constraints_schema","maintenance_schema","live_fleet_availability_check","transactional_unit_allocation","expired_hold_cleanup"}, Endpoints:[]string{"GET /api/v1/admin/fleet/models","POST /api/v1/admin/fleet/models","GET /api/v1/admin/fleet/units","POST /api/v1/admin/fleet/units","POST /api/v1/admin/fleet/units/{id}/status","GET /api/v1/admin/availability"}},
		{Key:"suppliers_partners", Name:"Supplier & Mitra", Group:"Operasional", Description:"Profil vendor, driver, guide, pemasok, dokumen, tagihan, dan relasi layanan.", Status:"schema_only", Capabilities:[]string{"supplier_records_schema","vendor_bills_schema"}},
		{Key:"documents_invoices", Name:"Dokumen & Invoice", Group:"Keuangan", Description:"Draft quotation/commercial invoice dari booking, nomor dokumen, immutable issue snapshot, dan detail tagihan.", Status:"partial", Capabilities:[]string{"quotation_schema","invoice_schema","invoice_line_schema","credit_note_schema","create_invoice_from_booking","document_number_sequences","immutable_issued_invoice","invoice_list_detail_issue"}, Endpoints:[]string{"GET /api/v1/admin/invoices","GET /api/v1/admin/invoices/{id}","POST /api/v1/admin/bookings/{id}/invoices","POST /api/v1/admin/invoices/{id}/issue"}},
		{Key:"payments_settlement", Name:"Pembayaran & Settlement", Group:"Keuangan", Description:"Pencatatan pembayaran manual terverifikasi, idempotensi, saldo invoice, provider adapter, refund dan settlement.", Status:"partial", Capabilities:[]string{"payment_attempt_schema","provider_webhook_schema","refund_schema","settlement_schema","manual_cash_transfer_edc_recording","payment_idempotency","invoice_balance_lifecycle"}, Endpoints:[]string{"POST /api/v1/admin/invoices/{id}/payments"}},
		{Key:"finance_accounting", Name:"Keuangan & Akuntansi", Group:"Keuangan", Description:"Kas/bank, piutang, hutang, chart of accounts, jurnal berpasangan, pengeluaran, dan arus kas.", Status:"schema_only", Capabilities:[]string{"chart_of_accounts_schema","accounting_period_schema","journal_schema","cash_account_schema","expense_schema"}},
		{Key:"content_marketing", Name:"Konten & Marketing", Group:"Konten", Description:"CMS halaman dan blog, media, SEO, kampanye, kupon, serta merchandising.", Status:"partial", Capabilities:[]string{"legacy_tour_package_cms","catalogue_content_schema","blog_cms_pending","media_upload_pending"}, Endpoints:[]string{"GET /api/v1/admin/packages","POST /api/v1/admin/packages","GET /api/v1/admin/packages/{id}","PUT /api/v1/admin/packages/{id}"}},
		{Key:"communication_automation", Name:"Komunikasi & Otomasi", Group:"Konten", Description:"Template email/WhatsApp resmi, antrean notifikasi, retry, status delivery, dan opt-out.", Status:"schema_only", Capabilities:[]string{"notification_template_schema","notification_job_schema","delivery_attempt_schema","consent_schema"}},
		{Key:"reporting_bi", Name:"Laporan & BI", Group:"Manajemen", Description:"Penjualan, margin, kanal, utilisasi armada, piutang, hutang, cash flow, dan jejak audit.", Status:"partial", Capabilities:[]string{"live_dashboard_kpi_queries","monthly_revenue_and_receivables_summary","report_definitions_pending","report_queries_pending"}},
		{Key:"system_foundation", Name:"Sistem & Pengaturan", Group:"Sistem", Description:"Autentikasi, sesi, konfigurasi, integrasi, audit, keamanan, backup, dan observability.", Status:"partial", Capabilities:[]string{"admin_session_auth","admin_password_change","csrf_protection","login_rate_limit","audit_events","business_settings_schema","per_admin_dashboard_preferences"}, Endpoints:[]string{"POST /api/v1/admin/login","POST /api/v1/admin/logout","GET /api/v1/admin/me","POST /api/v1/admin/password","GET /api/v1/admin/dashboard/preferences","PUT /api/v1/admin/dashboard/preferences"}},
	}
}

func (a *app) adminDashboardStructure(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("Vary", "Cookie")
	_ = json.NewEncoder(w).Encode(dashboardStructureResponse{
		Version:  "1",
		Timezone: "Asia/Makassar",
		Modules:  dashboardModules(),
	})
}
