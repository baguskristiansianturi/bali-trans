package main

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"syscall"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/crypto/bcrypt"
)

type app struct {
	db                *pgxpool.Pool
	adminOrigin       string
	cookieSecure      bool
	sessionTTL        time.Duration
	trustProxyHeaders bool
}

type apiError struct {
	Error string `json:"error"`
}

//go:embed migrations/*.sql seeds/bedugul.json
var embeddedFiles embed.FS

var slugPattern = regexp.MustCompile(`^[a-z0-9]+(?:-[a-z0-9]+)*$`)

func main() {
	if err := run(); err != nil {
		log.Fatal(err)
	}
}

func run() error {
	databaseURL := strings.TrimSpace(os.Getenv("DATABASE_URL"))
	adminPass := os.Getenv("ADMIN_PASSWORD")
	if databaseURL == "" || len(adminPass) < 14 {
		return errors.New("DATABASE_URL and ADMIN_PASSWORD (minimum 14 characters) are required for the initial Owner account")
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	cfg, err := pgxpool.ParseConfig(databaseURL)
	if err != nil {
		return fmt.Errorf("parse DATABASE_URL: %w", err)
	}
	cfg.MaxConns = 10
	cfg.MinConns = 1
	db, err := pgxpool.NewWithConfig(ctx, cfg)
	if err != nil {
		return fmt.Errorf("connect database: %w", err)
	}
	defer db.Close()

	pingCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	if err := db.Ping(pingCtx); err != nil {
		return fmt.Errorf("database unavailable: %w", err)
	}
	if err := migrate(ctx, db); err != nil {
		return fmt.Errorf("database migration: %w", err)
	}
	if err := ensureInitialOwner(ctx, db, adminPass, strings.EqualFold(os.Getenv("OWNER_PASSWORD_RESET_ONCE"), "true")); err != nil {
		return fmt.Errorf("initialize Owner account: %w", err)
	}
	if err := ensureBedugulSeed(ctx, db); err != nil {
		return fmt.Errorf("initialize Bedugul package: %w", err)
	}
	if err := syncLegacyTourPackagesToCatalog(ctx, db); err != nil {
		return fmt.Errorf("synchronize legacy packages into canonical catalogue: %w", err)
	}

	ttlHours := 12
	if raw := os.Getenv("SESSION_TTL_HOURS"); raw != "" {
		if parsed, parseErr := strconv.Atoi(raw); parseErr == nil && parsed >= 1 && parsed <= 168 {
			ttlHours = parsed
		}
	}
	secure := strings.EqualFold(os.Getenv("COOKIE_SECURE"), "true")
	a := &app{
		db:           db,
		adminOrigin:  strings.TrimRight(strings.TrimSpace(os.Getenv("ADMIN_ORIGIN")), "/"),
		cookieSecure: secure,
		sessionTTL:        time.Duration(ttlHours) * time.Hour,
		trustProxyHeaders: strings.EqualFold(os.Getenv("TRUST_PROXY_HEADERS"), "true"),
	}

	cleanupCtx, cleanupCancel := context.WithTimeout(ctx, 5*time.Second)
	if err := a.cleanupExpiredRecords(cleanupCtx); err != nil {
		log.Printf("initial expired-record cleanup failed: %v", err)
	}
	cleanupCancel()
	go a.cleanupLoop(ctx)

	mux := http.NewServeMux()
	adminFiles := http.FileServer(http.Dir(envOr("ADMIN_STATIC_DIR", "./admin")))
	memberFiles := http.FileServer(http.Dir(envOr("MEMBER_STATIC_DIR", "./member")))
	mux.Handle("GET /member/", http.StripPrefix("/member/", memberFiles))
	mux.HandleFunc("GET /member", func(w http.ResponseWriter, r *http.Request) { http.Redirect(w, r, "/member/", http.StatusTemporaryRedirect) })
	mux.Handle("GET /admin/", http.StripPrefix("/admin/", adminFiles))
	mux.HandleFunc("GET /admin/config.js", func(w http.ResponseWriter, r *http.Request) { w.Header().Set("Content-Type", "application/javascript; charset=utf-8"); w.Header().Set("Cache-Control", "no-store"); _, _ = io.WriteString(w, "window.BALI_TRANS_API_MODE = true;") })
	mux.HandleFunc("GET /admin", func(w http.ResponseWriter, r *http.Request) { http.Redirect(w, r, "/admin/", http.StatusTemporaryRedirect) })
	mux.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) { http.Redirect(w, r, "/admin/", http.StatusTemporaryRedirect) })
	mux.HandleFunc("GET /healthz", a.health)
	mux.HandleFunc("GET /readyz", a.ready)
	mux.HandleFunc("POST /api/v1/admin/login", a.login)
	mux.HandleFunc("POST /api/v1/member/register", a.memberRegister)
	mux.HandleFunc("POST /api/v1/member/login", a.memberLogin)
	mux.Handle("POST /api/v1/member/logout", a.requireMember(http.HandlerFunc(a.memberLogout)))
	mux.Handle("GET /api/v1/member/me", a.requireMember(http.HandlerFunc(a.memberMe)))
	mux.Handle("PUT /api/v1/member/me", a.requireMember(http.HandlerFunc(a.memberMe)))
	mux.Handle("GET /api/v1/member/wishlist", a.requireMember(http.HandlerFunc(a.memberWishlist)))
	mux.Handle("POST /api/v1/member/wishlist", a.requireMember(http.HandlerFunc(a.memberWishlist)))
	mux.Handle("DELETE /api/v1/member/wishlist/{id}", a.requireMember(http.HandlerFunc(a.memberWishlist)))
	mux.Handle("GET /api/v1/member/itineraries", a.requireMember(http.HandlerFunc(a.memberItineraries)))
	mux.Handle("POST /api/v1/member/itineraries", a.requireMember(http.HandlerFunc(a.memberItineraries)))
	mux.Handle("PUT /api/v1/member/itineraries/{id}", a.requireMember(http.HandlerFunc(a.memberItinerary)))
	mux.Handle("DELETE /api/v1/member/itineraries/{id}", a.requireMember(http.HandlerFunc(a.memberItinerary)))
	mux.Handle("GET /api/v1/member/itineraries/{id}/items", a.requireMember(http.HandlerFunc(a.memberItineraryItems)))
	mux.Handle("POST /api/v1/member/itineraries/{id}/items", a.requireMember(http.HandlerFunc(a.memberItineraryItems)))
	mux.Handle("DELETE /api/v1/member/itineraries/{id}/items/{item_id}", a.requireMember(http.HandlerFunc(a.memberItineraryItems)))
	mux.Handle("PUT /api/v1/member/itineraries/{id}/items/{item_id}", a.requireMember(http.HandlerFunc(a.memberItineraryItems)))
	mux.Handle("POST /api/v1/member/checkout/quote", a.requireMember(http.HandlerFunc(a.memberCheckoutQuote)))
	mux.Handle("GET /api/v1/member/cart", a.requireMember(http.HandlerFunc(a.memberCart)))
	mux.Handle("POST /api/v1/member/cart", a.requireMember(http.HandlerFunc(a.memberCart)))
	mux.Handle("PATCH /api/v1/member/cart/{id}", a.requireMember(http.HandlerFunc(a.memberCart)))
	mux.Handle("DELETE /api/v1/member/cart/{id}", a.requireMember(http.HandlerFunc(a.memberCart)))
	mux.Handle("GET /api/v1/member/bookings", a.requireMember(http.HandlerFunc(a.memberBookings)))
	mux.Handle("POST /api/v1/member/bookings", a.requireMember(http.HandlerFunc(a.memberBookings)))
	mux.Handle("GET /api/v1/member/bookings/{id}", a.requireMember(http.HandlerFunc(a.memberBookingDetail)))
 mux.Handle("GET /api/v1/member/bookings/{id}/documents", a.requireMember(http.HandlerFunc(a.memberBookingDocuments)))
 mux.Handle("GET /api/v1/member/booking-itineraries/{id}/pdf", a.requireMember(http.HandlerFunc(a.memberItineraryPDF)))
 mux.Handle("GET /api/v1/member/service-vouchers/{id}/pdf", a.requireMember(http.HandlerFunc(a.memberVoucherPDF)))
	mux.Handle("GET /api/v1/member/invoices", a.requireMember(http.HandlerFunc(a.memberInvoices)))
	mux.Handle("GET /api/v1/member/invoices/{id}", a.requireMember(http.HandlerFunc(a.memberInvoices)))
	mux.Handle("GET /api/v1/member/invoices/{id}/pdf", a.requireMember(http.HandlerFunc(a.memberInvoicePDF)))
	mux.Handle("GET /api/v1/member/invoices/{id}/receipts", a.requireMember(http.HandlerFunc(a.memberInvoiceReceipts)))
	mux.Handle("GET /api/v1/member/receipts/{id}/pdf", a.requireMember(http.HandlerFunc(a.memberReceiptPDF)))
	mux.Handle("GET /api/v1/member/reviews", a.requireMember(http.HandlerFunc(a.memberReviews)))
	mux.Handle("POST /api/v1/member/reviews", a.requireMember(http.HandlerFunc(a.memberReviews)))
	mux.Handle("PUT /api/v1/member/reviews/{id}", a.requireMember(http.HandlerFunc(a.memberReviewUpdate)))
	mux.Handle("GET /api/v1/admin/reviews", a.requireAdmin(http.HandlerFunc(a.adminReviews)))
	mux.Handle("POST /api/v1/admin/reviews/{id}/moderate", a.requireAdmin(http.HandlerFunc(a.adminReviewModerate)))
	mux.HandleFunc("GET /api/v1/payment-methods", a.publicPaymentMethods)
	mux.HandleFunc("POST /api/v1/contact-enquiries", a.createPublicContactEnquiry)
	mux.Handle("GET /api/v1/admin/contact-enquiries", a.requireAdmin(http.HandlerFunc(a.adminContactEnquiries)))
	mux.Handle("GET /api/v1/admin/contact-enquiries/{id}", a.requireAdmin(http.HandlerFunc(a.adminContactEnquiry)))
	mux.Handle("PATCH /api/v1/admin/contact-enquiries/{id}", a.requireAdmin(http.HandlerFunc(a.updateAdminContactEnquiry)))
	mux.Handle("POST /api/v1/admin/logout", a.requireAdmin(http.HandlerFunc(a.logout)))
	mux.Handle("GET /api/v1/admin/me", a.requireAdmin(http.HandlerFunc(a.me)))
	mux.Handle("POST /api/v1/admin/password", a.requireAdmin(http.HandlerFunc(a.changeAdminPassword)))
	mux.Handle("GET /api/v1/admin/dashboard/structure", a.requireAdmin(http.HandlerFunc(a.adminDashboardStructure)))
	mux.Handle("GET /api/v1/admin/dashboard/summary", a.requireAdmin(http.HandlerFunc(a.adminDashboardSummary)))
	mux.Handle("GET /api/v1/admin/dashboard/preferences", a.requireAdmin(http.HandlerFunc(a.getDashboardPreferences)))
	mux.Handle("PUT /api/v1/admin/dashboard/preferences", a.requireAdmin(http.HandlerFunc(a.updateDashboardPreferences)))
	mux.Handle("GET /api/v1/admin/customers", a.requireAdmin(http.HandlerFunc(a.adminCustomers)))
	mux.Handle("POST /api/v1/admin/customers", a.requireAdmin(http.HandlerFunc(a.createCustomer)))
	mux.Handle("GET /api/v1/admin/customers/{id}", a.requireAdmin(http.HandlerFunc(a.adminCustomer)))
	mux.Handle("PUT /api/v1/admin/customers/{id}", a.requireAdmin(http.HandlerFunc(a.updateCustomer)))
	mux.Handle("GET /api/v1/admin/fleet/models", a.requireAdmin(http.HandlerFunc(a.adminFleetModels)))
	mux.Handle("GET /api/v1/admin/fleet/models/{id}/availability", a.requireAdmin(http.HandlerFunc(a.adminFleetModelAvailability)))
	mux.Handle("POST /api/v1/admin/fleet/models/{id}/availability-blocks", a.requireAdmin(http.HandlerFunc(a.createFleetModelAvailabilityBlock)))
	mux.Handle("POST /api/v1/admin/fleet/models/{id}/availability-blocks/{block_id}/cancel", a.requireAdmin(http.HandlerFunc(a.cancelFleetModelAvailabilityBlock)))
	mux.Handle("GET /api/v1/admin/fleet/categories", a.requireAdmin(http.HandlerFunc(a.adminFleetCategories)))
	mux.Handle("POST /api/v1/admin/fleet/categories", a.requireAdmin(http.HandlerFunc(a.adminFleetCategories)))
	mux.Handle("POST /api/v1/admin/fleet/models/{id}/category", a.requireAdmin(http.HandlerFunc(a.assignFleetModelCategory)))
	mux.Handle("GET /api/v1/admin/fleet/availability-search", a.requireAdmin(http.HandlerFunc(a.adminFleetAvailabilitySearch)))
	mux.Handle("POST /api/v1/admin/fleet/models", a.requireAdmin(http.HandlerFunc(a.createFleetModel)))
	mux.Handle("PUT /api/v1/admin/fleet/models/{id}", a.requireAdmin(http.HandlerFunc(a.updateFleetModel)))
	mux.Handle("GET /api/v1/admin/fleet/units", a.requireAdmin(http.HandlerFunc(a.adminFleetUnits)))
	mux.Handle("POST /api/v1/admin/fleet/units", a.requireAdmin(http.HandlerFunc(a.createFleetUnit)))
	mux.Handle("POST /api/v1/admin/fleet/units/{id}/status", a.requireAdmin(http.HandlerFunc(a.updateFleetUnitStatus)))
	mux.Handle("GET /api/v1/admin/fleet/calendar", a.requireAdmin(http.HandlerFunc(a.adminFleetCalendar)))
	mux.Handle("POST /api/v1/admin/fleet/product-models", a.requireAdmin(http.HandlerFunc(a.mapFleetModelToProduct)))
	mux.Handle("POST /api/v1/admin/fleet/units/{id}/blocks", a.requireAdmin(http.HandlerFunc(a.createFleetBlock)))
	mux.Handle("POST /api/v1/admin/fleet/units/{id}/blocks/{block_id}/cancel", a.requireAdmin(http.HandlerFunc(a.cancelFleetBlock)))
	mux.Handle("POST /api/v1/admin/pricing/quote", a.requireAdmin(http.HandlerFunc(a.quotePrice)))
	mux.Handle("GET /api/v1/admin/promotions", a.requireAdmin(http.HandlerFunc(a.adminPromotions)))
	mux.Handle("POST /api/v1/admin/promotions", a.requireAdmin(http.HandlerFunc(a.createPromotion)))
	mux.Handle("POST /api/v1/admin/promotions/{id}/status", a.requireAdmin(http.HandlerFunc(a.changePromotionStatus)))
	mux.Handle("GET /api/v1/admin/document-number-policies", a.requireAdmin(http.HandlerFunc(a.adminDocumentNumberPolicies)))
	mux.Handle("PUT /api/v1/admin/document-number-policies/{document_type}", a.requireAdmin(http.HandlerFunc(a.updateDocumentNumberPolicy)))
	mux.Handle("GET /api/v1/admin/invoices", a.requireAdmin(http.HandlerFunc(a.adminInvoices)))
	mux.Handle("GET /api/v1/admin/invoices/{id}", a.requireAdmin(http.HandlerFunc(a.getInvoice)))
	mux.Handle("GET /api/v1/admin/invoices/{id}/pdf", a.requireAdmin(http.HandlerFunc(a.adminInvoicePDF)))
	mux.Handle("GET /api/v1/admin/invoices/{id}/receipts", a.requireAdmin(http.HandlerFunc(a.adminInvoiceReceipts)))
	mux.Handle("GET /api/v1/admin/receipts/{id}/pdf", a.requireAdmin(http.HandlerFunc(a.adminReceiptPDF)))
	mux.Handle("POST /api/v1/admin/bookings/{id}/invoices", a.requireAdmin(http.HandlerFunc(a.createBookingInvoice)))
	mux.Handle("POST /api/v1/admin/invoices/{id}/issue", a.requireAdmin(http.HandlerFunc(a.issueInvoice)))
	mux.Handle("POST /api/v1/admin/invoices/{id}/payments", a.requireAdmin(http.HandlerFunc(a.recordManualPayment)))
	mux.Handle("GET /api/v1/admin/availability", a.requireAdmin(http.HandlerFunc(a.adminAvailability)))
	mux.Handle("POST /api/v1/admin/bookings/{id}/allocate", a.requireAdmin(http.HandlerFunc(a.allocateBookingItem)))
	mux.Handle("POST /api/v1/admin/bookings/{id}/allocations/{allocation_id}/release", a.requireAdmin(http.HandlerFunc(a.releaseBookingAllocation)))
	mux.Handle("GET /api/v1/admin/bookings", a.requireAdmin(http.HandlerFunc(a.adminBookings)))
	mux.Handle("POST /api/v1/admin/bookings", a.requireAdmin(http.HandlerFunc(a.createBooking)))
	mux.Handle("GET /api/v1/admin/bookings/{id}", a.requireAdmin(http.HandlerFunc(a.adminBooking)))
 mux.Handle("GET /api/v1/admin/bookings/{id}/documents", a.requireAdmin(http.HandlerFunc(a.adminBookingDocuments)))
 mux.Handle("POST /api/v1/admin/bookings/{id}/documents/issue", a.requireAdmin(http.HandlerFunc(a.issueBookingDocuments)))
 mux.Handle("GET /api/v1/admin/booking-itineraries/{id}/pdf", a.requireAdmin(http.HandlerFunc(a.adminItineraryPDF)))
 mux.Handle("GET /api/v1/admin/service-vouchers/{id}/pdf", a.requireAdmin(http.HandlerFunc(a.adminVoucherPDF)))
 mux.Handle("PUT /api/v1/admin/itinerary-items/{id}", a.requireAdmin(http.HandlerFunc(a.updateItineraryItem)))
 mux.Handle("POST /api/v1/admin/service-vouchers/{id}/redeem", a.requireAdmin(http.HandlerFunc(a.redeemServiceVoucher)))
 mux.HandleFunc("GET /api/v1/vouchers/{code}", a.verifyServiceVoucher)
 mux.HandleFunc("GET /voucher/{code}", a.verifyServiceVoucher)
	mux.Handle("POST /api/v1/admin/bookings/{id}/status", a.requireAdmin(http.HandlerFunc(a.changeBookingStatus)))
	mux.Handle("GET /api/v1/admin/bookings/{id}/followups", a.requireAdmin(http.HandlerFunc(a.adminBookingFollowups)))
	mux.Handle("POST /api/v1/admin/bookings/{id}/followups", a.requireAdmin(http.HandlerFunc(a.adminBookingFollowups)))
	mux.Handle("POST /api/v1/admin/bookings/{id}/followups/{followup_id}/complete", a.requireAdmin(http.HandlerFunc(a.completeBookingFollowup)))
	mux.Handle("GET /api/v1/admin/leads", a.requireAdmin(http.HandlerFunc(a.adminLeads)))
	mux.Handle("POST /api/v1/admin/leads", a.requireAdmin(http.HandlerFunc(func(w http.ResponseWriter,r *http.Request){ a.saveLead(w,r,true) })))
	mux.Handle("GET /api/v1/admin/leads/{id}", a.requireAdmin(http.HandlerFunc(a.adminLead)))
	mux.Handle("PUT /api/v1/admin/leads/{id}", a.requireAdmin(http.HandlerFunc(func(w http.ResponseWriter,r *http.Request){ a.saveLead(w,r,false) })))
	mux.Handle("GET /api/v1/admin/catalog/categories", a.requireAdmin(http.HandlerFunc(a.adminCatalogCategories)))
	mux.Handle("POST /api/v1/admin/catalog/categories", a.requireAdmin(http.HandlerFunc(a.createCatalogCategory)))
	mux.Handle("GET /api/v1/admin/catalog/products", a.requireAdmin(http.HandlerFunc(a.adminCatalogProducts)))
	mux.Handle("POST /api/v1/admin/catalog/products", a.requireAdmin(http.HandlerFunc(a.createCatalogProduct)))
	mux.Handle("GET /api/v1/admin/catalog/products/{id}", a.requireAdmin(http.HandlerFunc(a.adminCatalogProduct)))
	mux.Handle("PUT /api/v1/admin/catalog/products/{id}", a.requireAdmin(http.HandlerFunc(a.updateCatalogProduct)))
	mux.Handle("PUT /api/v1/admin/catalog/products/{id}/classification", a.requireAdmin(http.HandlerFunc(a.classifyCatalogProduct)))
	mux.Handle("PUT /api/v1/admin/catalog/products/{id}/chauffeur-terms", a.requireAdmin(http.HandlerFunc(a.putChauffeurRentalTerms)))
	mux.Handle("POST /api/v1/admin/catalog/products/{id}/publish", a.requireAdmin(http.HandlerFunc(a.publishCatalogProduct)))
	mux.Handle("POST /api/v1/admin/catalog/products/{id}/unpublish", a.requireAdmin(http.HandlerFunc(a.unpublishCatalogProduct)))
	mux.Handle("POST /api/v1/admin/catalog/products/{id}/rates", a.requireAdmin(http.HandlerFunc(a.createCatalogRate)))
	mux.Handle("POST /api/v1/admin/catalog/products/{id}/rates/{rate_id}/approve", a.requireAdmin(http.HandlerFunc(a.approveCatalogRate)))
	mux.Handle("PUT /api/v1/admin/catalog/products/{id}/rates/{rate_id}", a.requireAdmin(http.HandlerFunc(a.updateCatalogRate)))
	mux.Handle("DELETE /api/v1/admin/catalog/products/{id}/rates/{rate_id}", a.requireAdmin(http.HandlerFunc(a.archiveCatalogRate)))
	mux.Handle("GET /api/v1/admin/packages", a.requireAdmin(http.HandlerFunc(a.adminPackages)))
	mux.Handle("POST /api/v1/admin/packages", a.requireAdmin(http.HandlerFunc(a.createPackage)))
	mux.Handle("GET /api/v1/admin/packages/{id}", a.requireAdmin(http.HandlerFunc(a.adminPackage)))
	mux.Handle("PUT /api/v1/admin/packages/{id}", a.requireAdmin(http.HandlerFunc(a.updatePackage)))
	mux.Handle("POST /api/v1/admin/packages/{id}/publish", a.requireAdmin(http.HandlerFunc(a.publishPackage)))
	mux.Handle("POST /api/v1/admin/packages/{id}/unpublish", a.requireAdmin(http.HandlerFunc(a.unpublishPackage)))
	mux.Handle("DELETE /api/v1/admin/packages/{id}", a.requireAdmin(http.HandlerFunc(a.deletePackage)))
	mux.HandleFunc("GET /api/v1/fleet/availability", a.publicFleetModelAvailability)
	mux.HandleFunc("GET /api/v1/catalog/products", a.publicCatalogProducts)
	mux.HandleFunc("GET /api/v1/catalog/products/{slug}", a.publicCatalogProduct)
	mux.HandleFunc("GET /api/v1/packages", a.publicPackages)
	mux.HandleFunc("GET /api/v1/packages/{slug}", a.publicPackage)

	server := &http.Server{
		Addr:              httpListenAddress(),
		Handler:           a.securityHeaders(a.cors(mux)),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	go func() {
		<-ctx.Done()
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		_ = server.Shutdown(shutdownCtx)
	}()
	log.Printf("Bali Trans API listening on %s", server.Addr)
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}
	return nil
}

func httpListenAddress() string {
	if configured := strings.TrimSpace(os.Getenv("HTTP_ADDR")); configured != "" {
		return configured
	}
	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = "8080"
	}
	if strings.HasPrefix(port, ":") {
		return port
	}
	return ":" + port
}

func envOr(key, fallback string) string {
	if value := strings.TrimSpace(os.Getenv(key)); value != "" {
		return value
	}
	return fallback
}

func migrate(ctx context.Context, db *pgxpool.Pool) error {
	files, err := fs.Glob(embeddedFiles, "migrations/*.sql")
	if err != nil {
		return fmt.Errorf("list embedded migrations: %w", err)
	}
	sort.Strings(files)
	if len(files) == 0 {
		return errors.New("no database migrations found")
	}

	for _, filename := range files {
		migration, err := embeddedFiles.ReadFile(filename)
		if err != nil {
			return fmt.Errorf("read migration %s: %w", filename, err)
		}
		tx, err := db.Begin(ctx)
		if err != nil {
			return fmt.Errorf("begin migration %s: %w", filename, err)
		}
		if _, err = tx.Exec(ctx, "SELECT pg_advisory_xact_lock(7420192601)"); err == nil {
			_, err = tx.Exec(ctx, `CREATE TABLE IF NOT EXISTS schema_migrations (
				version TEXT PRIMARY KEY,
				applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
			)`)
		}
		var applied bool
		if err == nil {
			err = tx.QueryRow(ctx, "SELECT EXISTS(SELECT 1 FROM schema_migrations WHERE version=$1)", filename).Scan(&applied)
		}
		if err == nil && !applied {
			_, err = tx.Exec(ctx, string(migration))
			if err == nil {
				_, err = tx.Exec(ctx, "INSERT INTO schema_migrations(version) VALUES($1)", filename)
			}
		}
		if err != nil {
			_ = tx.Rollback(ctx)
			return fmt.Errorf("apply migration %s: %w", filename, err)
		}
		if err := tx.Commit(ctx); err != nil {
			return fmt.Errorf("commit migration %s: %w", filename, err)
		}
	}
	return nil
}

func ensureBedugulSeed(ctx context.Context, db *pgxpool.Pool) error {
	seed, err := embeddedFiles.ReadFile("seeds/bedugul.json")
	if err != nil {
		return err
	}
	var data map[string]any
	if err := json.Unmarshal(seed, &data); err != nil {
		return err
	}
	slug, _ := data["slug"].(string)
	name, _ := data["name"].(string)
	status, _ := data["status"].(string)
	if slug == "" || name == "" {
		return errors.New("Bedugul seed is missing name or slug")
	}
	if status == "" {
		data["status"] = "draft"
	}
	encoded, err := json.Marshal(data)
	if err != nil {
		return err
	}
	_, err = db.Exec(ctx, "INSERT INTO tour_packages(slug,name,status,data) VALUES($1,$2,'draft',$3) ON CONFLICT (slug) DO NOTHING", slug, name, encoded)
	return err
}

func ensureInitialAdmin(ctx context.Context, db *pgxpool.Pool, username, password string) error {
	// ADMIN_PASSWORD is a bootstrap credential only. Never overwrite an
	// existing database password during deploy/restart: admins rotate their
	// credentials from the authenticated account settings screen.
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	_, err = db.Exec(ctx, `
INSERT INTO admin_users(username,password_hash)
VALUES($1,$2)
ON CONFLICT(username) DO NOTHING`, username, string(hash))
	return err
}

func (a *app) health(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (a *app) ready(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
	defer cancel()
	if err := a.db.Ping(ctx); err != nil {
		writeError(w, http.StatusServiceUnavailable, "database unavailable")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "ready"})
}

func (a *app) cors(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := strings.TrimRight(r.Header.Get("Origin"), "/")
		// Public package reads contain no session data, so static marketing pages
		// may consume the published catalogue cross-origin without credentials.
		if (strings.HasPrefix(r.URL.Path, "/api/v1/packages") || strings.HasPrefix(r.URL.Path, "/api/v1/catalog/products") || r.URL.Path == "/api/v1/fleet/availability") && (r.Method == http.MethodGet || r.Method == http.MethodOptions) {
			w.Header().Set("Access-Control-Allow-Origin", "*")
			w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		}
		publicOrigin := strings.TrimRight(strings.TrimSpace(os.Getenv("PUBLIC_ORIGIN")), "/")
		// The public GitHub Pages site may submit contact enquiries only; it does
		// not receive credentialed access to the admin API.
		if r.URL.Path == "/api/v1/contact-enquiries" && (origin == "https://baguskristiansianturi.github.io" || (publicOrigin != "" && origin == publicOrigin)) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
			w.Header().Set("Vary", "Origin")
		}
		if origin != "" && ((a.adminOrigin != "" && origin == a.adminOrigin) || (publicOrigin != "" && origin == publicOrigin)) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Access-Control-Allow-Credentials", "true")
			w.Header().Set("Vary", "Origin")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, X-CSRF-Token")
			w.Header().Set("Access-Control-Expose-Headers", "X-CSRF-Token")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func (a *app) securityHeaders(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "strict-origin-when-cross-origin")
		w.Header().Set("Cache-Control", "no-store")
		next.ServeHTTP(w, r)
	})
}

func (a *app) login(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if !decodeJSON(w, r, &input, 8<<10) {
		return
	}
	username := strings.TrimSpace(input.Username)
	keys := loginRateLimitKeys(r, username, a.trustProxyHeaders)
	limited, err := a.loginRateLimited(r.Context(), keys)
	if err != nil {
		log.Printf("login rate-limit check failed: %v", err)
		writeError(w, http.StatusServiceUnavailable, "layanan login sementara tidak tersedia")
		return
	}
	if limited {
		w.Header().Set("Retry-After", strconv.Itoa(int(loginBlockDuration.Seconds())))
		writeError(w, http.StatusTooManyRequests, "terlalu banyak percobaan login; coba lagi nanti")
		return
	}

	var userID, hash, role string
	var active bool
	err = a.db.QueryRow(r.Context(),
		"SELECT id::text,password_hash,active,role FROM admin_users WHERE username=$1", username,
	).Scan(&userID, &hash, &active, &role)
	invalidCredentials := errors.Is(err, pgx.ErrNoRows)
	if err == nil {
		invalidCredentials = !active || role != "owner" || bcrypt.CompareHashAndPassword([]byte(hash), []byte(input.Password)) != nil
	}
	if err != nil && !errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusServiceUnavailable, "layanan login sementara tidak tersedia")
		return
	}
	if invalidCredentials {
		if rateErr := a.recordLoginFailure(r.Context(), keys); rateErr != nil {
			log.Printf("record login failure failed: %v", rateErr)
			writeError(w, http.StatusServiceUnavailable, "layanan login sementara tidak tersedia")
			return
		}
		writeError(w, http.StatusUnauthorized, "username atau password tidak valid")
		return
	}
	if err := a.clearLoginFailures(r.Context(), keys); err != nil {
		log.Printf("clear login failures failed: %v", err)
		writeError(w, http.StatusServiceUnavailable, "layanan login sementara tidak tersedia")
		return
	}

	token, err := randomToken(32)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membuat sesi")
		return
	}
	csrf, err := randomToken(32)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membuat sesi")
		return
	}
	expires := time.Now().Add(a.sessionTTL)
	_, err = a.db.Exec(r.Context(),
		"INSERT INTO admin_sessions(user_id,token_hash,csrf_hash,expires_at) VALUES($1,$2,$3,$4)",
		userID, hashToken(token), hashToken(csrf), expires,
	)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyimpan sesi")
		return
	}
	a.setCookie(w, "bt_admin_session", token, int(a.sessionTTL.Seconds()), true)
	a.setCookie(w, "bt_admin_csrf", csrf, int(a.sessionTTL.Seconds()), false)
	writeJSON(w, http.StatusOK, map[string]any{"user": map[string]string{"id": userID, "username": username}, "expiresAt": expires})
}

const (
	loginAttemptLimit = 5
	loginAttemptWindow = 15 * time.Minute
	loginBlockDuration = 15 * time.Minute
)

func requestClientIP(r *http.Request, trustProxyHeaders bool) string {
	if trustProxyHeaders {
		forwarded := strings.TrimSpace(strings.Split(r.Header.Get("X-Forwarded-For"), ",")[0])
		if ip := net.ParseIP(forwarded); ip != nil {
			return ip.String()
		}
		if ip := net.ParseIP(strings.TrimSpace(r.Header.Get("X-Real-IP"))); ip != nil {
			return ip.String()
		}
	}
	if host, _, err := net.SplitHostPort(strings.TrimSpace(r.RemoteAddr)); err == nil {
		if ip := net.ParseIP(host); ip != nil {
			return ip.String()
		}
	}
	if ip := net.ParseIP(strings.TrimSpace(r.RemoteAddr)); ip != nil {
		return ip.String()
	}
	return "unknown"
}

func loginRateLimitKeys(r *http.Request, username string, trustProxyHeaders bool) [][]byte {
	ipKey := hashRateLimitBucket("ip:" + requestClientIP(r, trustProxyHeaders))
	userKey := hashRateLimitBucket("user:" + strings.ToLower(strings.TrimSpace(username)))
	return [][]byte{ipKey, userKey}
}

func hashRateLimitBucket(value string) []byte {
	sum := sha256.Sum256([]byte(value))
	return sum[:]
}

func (a *app) loginRateLimited(ctx context.Context, keys [][]byte) (bool, error) {
	for _, key := range keys {
		var blocked bool
		err := a.db.QueryRow(ctx, `
SELECT COALESCE(blocked_until > NOW(), FALSE)
FROM auth_login_attempts
WHERE bucket_key=$1`, key).Scan(&blocked)
		if errors.Is(err, pgx.ErrNoRows) {
			continue
		}
		if err != nil {
			return false, err
		}
		if blocked {
			return true, nil
		}
	}
	return false, nil
}

func (a *app) recordLoginFailure(ctx context.Context, keys [][]byte) error {
	tx, err := a.db.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)
	for _, key := range keys {
		_, err = tx.Exec(ctx, `
INSERT INTO auth_login_attempts(bucket_key, attempts, window_started_at, blocked_until, updated_at)
VALUES($1, 1, NOW(), NULL, NOW())
ON CONFLICT (bucket_key) DO UPDATE SET
    attempts = CASE
        WHEN auth_login_attempts.window_started_at <= NOW() - ($2::double precision * INTERVAL '1 second') THEN 1
        ELSE auth_login_attempts.attempts + 1
    END,
    window_started_at = CASE
        WHEN auth_login_attempts.window_started_at <= NOW() - ($2::bigint * INTERVAL '1 second') THEN NOW()
        ELSE auth_login_attempts.window_started_at
    END,
    blocked_until = CASE
        WHEN (CASE
            WHEN auth_login_attempts.window_started_at <= NOW() - ($2::bigint * INTERVAL '1 second') THEN 1
            ELSE auth_login_attempts.attempts + 1
        END) >= $3 THEN NOW() + ($4::double precision * INTERVAL '1 second')
        ELSE NULL
    END,
    updated_at = NOW()`, key, int64(loginAttemptWindow.Seconds()), loginAttemptLimit, int64(loginBlockDuration.Seconds()))
		if err != nil {
			return err
		}
	}
	return tx.Commit(ctx)
}

func (a *app) clearLoginFailures(ctx context.Context, keys [][]byte) error {
	tx, err := a.db.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)
	for _, key := range keys {
		if _, err := tx.Exec(ctx, "DELETE FROM auth_login_attempts WHERE bucket_key=$1", key); err != nil {
			return err
		}
	}
	return tx.Commit(ctx)
}

func (a *app) cleanupExpiredRecords(ctx context.Context) error {
	if _, err := a.db.Exec(ctx, "DELETE FROM admin_sessions WHERE expires_at <= NOW()"); err != nil {
		return fmt.Errorf("delete expired admin sessions: %w", err)
	}
	if _, err := a.db.Exec(ctx, "DELETE FROM customer_sessions WHERE expires_at <= NOW()"); err != nil {
		return fmt.Errorf("delete expired member sessions: %w", err)
	}
	if _, err := a.db.Exec(ctx, `
DELETE FROM auth_login_attempts
WHERE updated_at < NOW() - INTERVAL '24 hours'
  AND (blocked_until IS NULL OR blocked_until <= NOW())`); err != nil {
		return fmt.Errorf("delete stale login attempts: %w", err)
	}
	return nil
}

func (a *app) cleanupLoop(ctx context.Context) {
	ticker := time.NewTicker(time.Hour)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			cleanupCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
			if err := a.cleanupExpiredRecords(cleanupCtx); err != nil {
				log.Printf("scheduled expired-record cleanup failed: %v", err)
			}
			cancel()
		}
	}
}

type sessionContextKey string

const sessionUserKey sessionContextKey = "adminUserID"

func (a *app) requireAdmin(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie("bt_admin_session")
		if err != nil || cookie.Value == "" {
			writeError(w, http.StatusUnauthorized, "login diperlukan")
			return
		}
		var userID string
		var csrfHash []byte
		err = a.db.QueryRow(r.Context(), `
SELECT s.user_id::text,s.csrf_hash
FROM admin_sessions s JOIN admin_users u ON u.id=s.user_id
WHERE s.token_hash=$1 AND s.expires_at>NOW() AND u.active=TRUE AND u.role='owner'`, hashToken(cookie.Value)).Scan(&userID, &csrfHash)
		if err != nil {
			writeError(w, http.StatusUnauthorized, "sesi tidak valid atau kedaluwarsa")
			return
		}
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			csrfCookie, cookieErr := r.Cookie("bt_admin_csrf")
			header := r.Header.Get("X-CSRF-Token")
			if cookieErr != nil || header == "" || subtle.ConstantTimeCompare([]byte(csrfCookie.Value), []byte(header)) != 1 || subtle.ConstantTimeCompare(hashToken(csrfCookie.Value), csrfHash) != 1 {
				writeError(w, http.StatusForbidden, "token CSRF tidak valid")
				return
			}
		}
		next.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), sessionUserKey, userID)))
	})
}

func (a *app) logout(w http.ResponseWriter, r *http.Request) {
	if cookie, err := r.Cookie("bt_admin_session"); err == nil {
		_, _ = a.db.Exec(r.Context(), "DELETE FROM admin_sessions WHERE token_hash=$1", hashToken(cookie.Value))
	}
	a.setCookie(w, "bt_admin_session", "", -1, true)
	a.setCookie(w, "bt_admin_csrf", "", -1, false)
	w.WriteHeader(http.StatusNoContent)
}

func (a *app) me(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"id": r.Context().Value(sessionUserKey).(string)})
}

func (a *app) changeAdminPassword(w http.ResponseWriter, r *http.Request) {
	var input struct {
		CurrentPassword string `json:"currentPassword"`
		NewPassword string `json:"newPassword"`
	}
	if !decodeJSON(w, r, &input, 8<<10) { return }
	if len(input.NewPassword) < 14 {
		writeError(w, http.StatusBadRequest, "password baru minimal 14 karakter")
		return
	}
	if input.CurrentPassword == "" || input.NewPassword == input.CurrentPassword {
		writeError(w, http.StatusBadRequest, "password baru harus berbeda dari password saat ini")
		return
	}
	userID := r.Context().Value(sessionUserKey).(string)
	var currentHash string
	if err := a.db.QueryRow(r.Context(), "SELECT password_hash FROM admin_users WHERE id=$1 AND active=true", userID).Scan(&currentHash); err != nil {
		writeError(w, http.StatusUnauthorized, "akun admin tidak aktif")
		return
	}
	if bcrypt.CompareHashAndPassword([]byte(currentHash), []byte(input.CurrentPassword)) != nil {
		writeError(w, http.StatusUnauthorized, "password saat ini tidak benar")
		return
	}
	newHash, err := bcrypt.GenerateFromPassword([]byte(input.NewPassword), bcrypt.DefaultCost)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mengamankan password baru")
		return
	}
	if _, err := a.db.Exec(r.Context(), "UPDATE admin_users SET password_hash=$1 WHERE id=$2 AND active=true", string(newHash), userID); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyimpan password baru")
		return
	}
	if cookie, err := r.Cookie("bt_admin_session"); err == nil {
		_, _ = a.db.Exec(r.Context(), "DELETE FROM admin_sessions WHERE user_id=$1 AND token_hash<>$2", userID, hashToken(cookie.Value))
	}
	writeJSON(w, http.StatusOK, map[string]bool{"changed": true})
}

func (a *app) adminPackages(w http.ResponseWriter, r *http.Request) {
	rows, err := a.db.Query(r.Context(), "SELECT id::text,data FROM tour_packages ORDER BY updated_at DESC")
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	defer rows.Close()
	result := make([]json.RawMessage, 0)
	for rows.Next() {
		var id string
		var data []byte
		if err := rows.Scan(&id, &data); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal membaca paket")
			return
		}
		result = append(result, withPackageID(data, id))
	}
	if rows.Err() != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	writeJSON(w, http.StatusOK, result)
}

func (a *app) adminPackage(w http.ResponseWriter, r *http.Request) {
	var id string
	var data []byte
	err := a.db.QueryRow(r.Context(), "SELECT id::text,data FROM tour_packages WHERE id=$1", r.PathValue("id")).Scan(&id, &data)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(withPackageID(data, id))
}

func insertPackageAuditEvent(ctx context.Context, tx pgx.Tx, actor any, action, packageID string) error {
	_, err := tx.Exec(ctx,
		"INSERT INTO audit_events(actor_id,action,resource_type,resource_id) VALUES($1,$2,'tour_package',$3)",
		actor, action, packageID,
	)
	return err
}

func (a *app) createPackage(w http.ResponseWriter, r *http.Request) {
	data, slug, name, status, ok := readPackageInput(w, r)
	if !ok {
		return
	}
	if status != "draft" {
		writeError(w, http.StatusBadRequest, "paket baru harus disimpan sebagai draft")
		return
	}
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai penyimpanan paket")
		return
	}
	defer tx.Rollback(r.Context())

	var id string
	err = tx.QueryRow(r.Context(), `
INSERT INTO tour_packages(slug,name,status,data,published_at)
VALUES($1,$2,$3,$4,CASE WHEN $3='published' THEN NOW() ELSE NULL END)
RETURNING id::text`, slug, name, status, data).Scan(&id)
	if err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "unique") {
			writeError(w, http.StatusConflict, "slug sudah digunakan")
			return
		}
		writeError(w, http.StatusInternalServerError, "gagal menyimpan paket")
		return
	}
	if err := insertPackageAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "create", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit pembuatan paket")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan penyimpanan paket")
		return
	}
	writeJSON(w, http.StatusCreated, map[string]string{"id": id})
}

func (a *app) updatePackage(w http.ResponseWriter, r *http.Request) {
	data, slug, name, _, ok := readPackageInput(w, r)
	if !ok {
		return
	}
	id := r.PathValue("id")
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai pembaruan paket")
		return
	}
	defer tx.Rollback(r.Context())

	var currentStatus string
	err = tx.QueryRow(r.Context(), "SELECT status FROM tour_packages WHERE id=$1 FOR UPDATE", id).Scan(&currentStatus)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca status paket")
		return
	}
	var payload map[string]any
	if err := json.Unmarshal(data, &payload); err != nil {
		writeError(w, http.StatusBadRequest, "data paket tidak valid")
		return
	}
	payload["status"] = currentStatus
	data, err = json.Marshal(payload)
	if err != nil {
		writeError(w, http.StatusBadRequest, "data paket tidak dapat diproses")
		return
	}

	tag, err := tx.Exec(r.Context(), `
UPDATE tour_packages SET slug=$2,name=$3,data=$4,updated_at=NOW()
WHERE id=$1`, id, slug, name, data)
	if err != nil {
		if strings.Contains(strings.ToLower(err.Error()), "unique") {
			writeError(w, http.StatusConflict, "slug sudah digunakan")
			return
		}
		writeError(w, http.StatusInternalServerError, "gagal memperbarui paket")
		return
	}
	if tag.RowsAffected() == 0 {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err := syncLegacyCatalogLifecycle(r.Context(), tx, id, currentStatus); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyinkronkan status katalog")
		return
	}
	if err := insertPackageAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "update", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit perubahan paket")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan pembaruan paket")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func validatePublishablePackage(data []byte) error {
	var payload map[string]any
	if err := json.Unmarshal(data, &payload); err != nil {
		return errors.New("data paket tidak valid")
	}
	for _, field := range []string{"name", "slug", "summary", "description", "imageAlt", "seoTitle", "seoDescription"} {
		value, _ := payload[field].(string)
		if strings.TrimSpace(value) == "" {
			return fmt.Errorf("field %s wajib diisi sebelum publikasi", field)
		}
	}
	imageURL, _ := payload["imageUrl"].(string)
	if !strings.HasPrefix(strings.TrimSpace(imageURL), "https://") && !strings.HasPrefix(strings.TrimSpace(imageURL), "/") {
		return errors.New("foto utama harus menggunakan URL HTTPS atau path lokal")
	}
	if len(strings.TrimSpace(payload["seoTitle"].(string))) > 70 {
		return errors.New("SEO title maksimal 70 karakter")
	}
	if len(strings.TrimSpace(payload["seoDescription"].(string))) > 180 {
		return errors.New("SEO description maksimal 180 karakter")
	}
	prices, ok := payload["prices"].([]any)
	if !ok || len(prices) == 0 {
		return errors.New("minimal satu pilihan harga wajib diisi")
	}
	for index, raw := range prices {
		price, ok := raw.(map[string]any)
		if !ok {
			return fmt.Errorf("pilihan harga %d tidak valid", index+1)
		}
		label, _ := price["label"].(string)
		unit, _ := price["unit"].(string)
		amount, err := strconv.ParseFloat(fmt.Sprint(price["amount"]), 64)
		if strings.TrimSpace(label) == "" || strings.TrimSpace(unit) == "" || err != nil || amount <= 0 {
			return fmt.Errorf("nama, harga positif, dan satuan wajib diisi pada pilihan harga %d", index+1)
		}
	}
	itinerary, ok := payload["itinerary"].([]any)
	if !ok || len(itinerary) == 0 {
		return errors.New("minimal satu titik itinerary wajib diisi")
	}
	for index, raw := range itinerary {
		stop, ok := raw.(map[string]any)
		if !ok {
			return fmt.Errorf("itinerary %d tidak valid", index+1)
		}
		timeValue, _ := stop["time"].(string)
		title, _ := stop["title"].(string)
		if strings.TrimSpace(timeValue) == "" || strings.TrimSpace(title) == "" {
			return fmt.Errorf("waktu dan lokasi wajib diisi pada itinerary %d", index+1)
		}
	}
	return nil
}

func (a *app) publishPackage(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai publikasi paket")
		return
	}
	defer tx.Rollback(r.Context())

	var currentStatus string
	var data []byte
	err = tx.QueryRow(r.Context(), "SELECT status,data FROM tour_packages WHERE id=$1 FOR UPDATE", id).Scan(&currentStatus, &data)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	if currentStatus == "published" || currentStatus == "archived" {
		writeError(w, http.StatusConflict, "status paket tidak dapat dipublikasikan dari kondisi saat ini")
		return
	}
	if err := validatePublishablePackage(data); err != nil {
		writeError(w, http.StatusUnprocessableEntity, err.Error())
		return
	}
	var payload map[string]any
	if err := json.Unmarshal(data, &payload); err != nil {
		writeError(w, http.StatusUnprocessableEntity, "data paket tidak valid")
		return
	}
	payload["status"] = "published"
	publishedData, err := json.Marshal(payload)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyiapkan data publikasi")
		return
	}
	if _, err := tx.Exec(r.Context(), "UPDATE tour_packages SET status='published',data=$2,published_at=COALESCE(published_at,NOW()),updated_at=NOW() WHERE id=$1", id, publishedData); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mempublikasikan paket")
		return
	}
	if err := syncLegacyCatalogLifecycle(r.Context(), tx, id, "published"); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyinkronkan publikasi katalog")
		return
	}
	if err := insertPackageAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "publish", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit publikasi paket")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan publikasi paket")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (a *app) unpublishPackage(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai penarikan paket")
		return
	}
	defer tx.Rollback(r.Context())

	var currentStatus string
	var data []byte
	err = tx.QueryRow(r.Context(), "SELECT status,data FROM tour_packages WHERE id=$1 FOR UPDATE", id).Scan(&currentStatus, &data)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	if currentStatus != "published" {
		writeError(w, http.StatusConflict, "hanya paket terpublikasi yang dapat ditarik")
		return
	}
	var payload map[string]any
	if err := json.Unmarshal(data, &payload); err != nil {
		writeError(w, http.StatusInternalServerError, "data paket tidak valid")
		return
	}
	payload["status"] = "draft"
	draftData, err := json.Marshal(payload)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyiapkan data penarikan")
		return
	}
	if _, err := tx.Exec(r.Context(), "UPDATE tour_packages SET status='draft',data=$2,published_at=NULL,updated_at=NOW() WHERE id=$1", id, draftData); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menarik paket dari publik")
		return
	}
	if err := syncLegacyCatalogLifecycle(r.Context(), tx, id, "draft"); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyinkronkan penarikan katalog")
		return
	}
	if err := insertPackageAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "unpublish", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit penarikan paket")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan penarikan paket")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (a *app) deletePackage(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	tx, err := a.db.Begin(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal memulai pengarsipan paket")
		return
	}
	defer tx.Rollback(r.Context())

	tag, err := tx.Exec(r.Context(), "UPDATE tour_packages SET status='archived',data=jsonb_set(data,'{status}','\"archived\"'::jsonb),updated_at=NOW() WHERE id=$1", id)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mengarsipkan paket")
		return
	}
	if tag.RowsAffected() == 0 {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err := syncLegacyCatalogLifecycle(r.Context(), tx, id, "archived"); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyinkronkan arsip katalog")
		return
	}
	if err := insertPackageAuditEvent(r.Context(), tx, r.Context().Value(sessionUserKey), "archive", id); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal mencatat audit pengarsipan paket")
		return
	}
	if err := tx.Commit(r.Context()); err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyelesaikan pengarsipan paket")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (a *app) publicPackages(w http.ResponseWriter, r *http.Request) {
	rows, err := a.db.Query(r.Context(), "SELECT id::text,data FROM tour_packages WHERE status='published' ORDER BY published_at DESC")
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	defer rows.Close()
	result := make([]json.RawMessage, 0)
	for rows.Next() {
		var id string
		var data []byte
		if err := rows.Scan(&id, &data); err != nil {
			writeError(w, http.StatusInternalServerError, "gagal membaca paket")
			return
		}
		result = append(result, withPackageID(data, id))
	}
	writeJSON(w, http.StatusOK, result)
}

func (a *app) publicPackage(w http.ResponseWriter, r *http.Request) {
	var id string
	var data []byte
	err := a.db.QueryRow(r.Context(), "SELECT id::text,data FROM tour_packages WHERE slug=$1 AND status='published'", r.PathValue("slug")).Scan(&id, &data)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "paket tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca paket")
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	_, _ = w.Write(withPackageID(data, id))
}

func withPackageID(data []byte, id string) json.RawMessage {
	var payload map[string]any
	if err := json.Unmarshal(data, &payload); err != nil {
		return json.RawMessage(data)
	}
	payload["id"] = id
	encoded, err := json.Marshal(payload)
	if err != nil {
		return json.RawMessage(data)
	}
	return json.RawMessage(encoded)
}

func readPackageInput(w http.ResponseWriter, r *http.Request) ([]byte, string, string, string, bool) {
	body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if err != nil {
		writeError(w, http.StatusRequestEntityTooLarge, "ukuran data paket melebihi batas")
		return nil, "", "", "", false
	}
	var data map[string]any
	if err := json.Unmarshal(body, &data); err != nil {
		writeError(w, http.StatusBadRequest, "format JSON tidak valid")
		return nil, "", "", "", false
	}
	name, _ := data["name"].(string)
	slug, _ := data["slug"].(string)
	status, _ := data["status"].(string)
	name, slug = strings.TrimSpace(name), strings.TrimSpace(slug)
	if name == "" || len(name) > 120 || !slugPattern.MatchString(slug) || len(slug) > 160 {
		writeError(w, http.StatusBadRequest, "nama atau slug paket tidak valid")
		return nil, "", "", "", false
	}
	if status == "" {
		status = "draft"
		data["status"] = status
	}
	switch status {
	case "draft", "review", "published", "archived":
	default:
		writeError(w, http.StatusBadRequest, "status paket tidak valid")
		return nil, "", "", "", false
	}
	data["name"], data["slug"] = name, slug
	encoded, err := json.Marshal(data)
	if err != nil {
		writeError(w, http.StatusBadRequest, "data paket tidak dapat diproses")
		return nil, "", "", "", false
	}
	return encoded, slug, name, status, true
}

func (a *app) setCookie(w http.ResponseWriter, name, value string, maxAge int, httpOnly bool) {
	sameSite := http.SameSiteLaxMode
	if a.cookieSecure {
		sameSite = http.SameSiteNoneMode
	}
	http.SetCookie(w, &http.Cookie{
		Name: name, Value: value, Path: "/", MaxAge: maxAge, HttpOnly: httpOnly,
		Secure: a.cookieSecure, SameSite: sameSite,
	})
}

func randomToken(size int) (string, error) {
	value := make([]byte, size)
	if _, err := rand.Read(value); err != nil {
		return "", err
	}
	return hex.EncodeToString(value), nil
}

func hashToken(value string) []byte {
	sum := sha256.Sum256([]byte(value))
	return sum[:]
}

func decodeJSON(w http.ResponseWriter, r *http.Request, target any, limit int64) bool {
	r.Body = http.MaxBytesReader(w, r.Body, limit)
	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(target); err != nil {
		writeError(w, http.StatusBadRequest, "format permintaan tidak valid")
		return false
	}
	// Accept exactly one JSON document. A second value or malformed trailing
	// bytes must not be silently ignored by authentication and other handlers.
	var trailing any
	if err := decoder.Decode(&trailing); !errors.Is(err, io.EOF) {
		writeError(w, http.StatusBadRequest, "permintaan harus berisi satu dokumen JSON")
		return false
	}
	return true
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	// Authentication and admin API responses must never be replayed from a
	// browser, proxy, or intermediary cache across login state transitions.
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store, no-cache, must-revalidate, private")
	w.Header().Set("Pragma", "no-cache")
	w.Header().Set("Expires", "0")
	w.Header().Add("Vary", "Cookie")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, apiError{Error: message})
}
