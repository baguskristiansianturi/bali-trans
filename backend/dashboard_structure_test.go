package main

import (
	"encoding/json"
	"net/http/httptest"
	"testing"
)

func TestDashboardStructureContract(t *testing.T) {
	rec := httptest.NewRecorder()
	req := httptest.NewRequest("GET", "/api/v1/admin/dashboard/structure", nil)
	(&app{}).adminDashboardStructure(rec, req)
	if rec.Code != 200 {
		t.Fatalf("status = %d, want 200", rec.Code)
	}
	var got dashboardStructureResponse
	if err := json.Unmarshal(rec.Body.Bytes(), &got); err != nil {
		t.Fatalf("decode dashboard structure: %v", err)
	}
	if got.Version != "1" || got.Timezone != "Asia/Makassar" {
		t.Fatalf("unexpected contract metadata: %#v", got)
	}
	if len(got.Modules) != 15 {
		t.Fatalf("got %d modules, want 15", len(got.Modules))
	}
	for _, key := range []string{"documents_invoices","payments_settlement"} {
		var module *dashboardModule
		for i := range got.Modules { if got.Modules[i].Key == key { module = &got.Modules[i]; break } }
		if module == nil || module.Status != "partial" { t.Errorf("finance module %q must report partial implementation, got %#v", key, module) }
	}
	var pricing *dashboardModule
	for i := range got.Modules { if got.Modules[i].Key == "pricing_promotions" { pricing = &got.Modules[i]; break } }
	if pricing == nil || pricing.Status != "partial" { t.Fatalf("pricing module must report partial implementation, got %#v", pricing) }
	for _, endpoint := range []string{"POST /api/v1/admin/pricing/quote","GET /api/v1/admin/promotions","POST /api/v1/admin/promotions","POST /api/v1/admin/promotions/{id}/status"} {
		found := false; for _, actual := range pricing.Endpoints { if actual == endpoint { found = true } }; if !found { t.Errorf("pricing endpoint %q missing from registry", endpoint) }
	}
	var reservations *dashboardModule
	for i := range got.Modules { if got.Modules[i].Key == "reservations_commerce" { reservations = &got.Modules[i]; break } }
	if reservations == nil || reservations.Status != "partial" {
		t.Fatalf("reservation module must report partial implementation, got %#v", reservations)
	}
	for _, endpoint := range []string{"GET /api/v1/admin/bookings","POST /api/v1/admin/bookings","GET /api/v1/admin/bookings/{id}","POST /api/v1/admin/bookings/{id}/status","POST /api/v1/admin/bookings/{id}/allocate","POST /api/v1/admin/bookings/{id}/allocations/{allocation_id}/release"} {
		found := false
		for _, actual := range reservations.Endpoints { if actual == endpoint { found = true } }
		if !found { t.Errorf("reservation endpoint %q missing from dashboard registry", endpoint) }
	}
	var fleet *dashboardModule
	for i := range got.Modules { if got.Modules[i].Key == "fleet_assets" { fleet = &got.Modules[i]; break } }
	if fleet == nil || fleet.Status != "partial" { t.Fatalf("fleet module must report partial implementation, got %#v", fleet) }
	for _, endpoint := range []string{"GET /api/v1/admin/fleet/models","POST /api/v1/admin/fleet/models","GET /api/v1/admin/fleet/units","POST /api/v1/admin/fleet/units","POST /api/v1/admin/fleet/units/{id}/status","GET /api/v1/admin/availability"} {
		found := false; for _, actual := range fleet.Endpoints { if actual == endpoint { found = true } }; if !found { t.Errorf("fleet endpoint %q missing from registry", endpoint) }
	}
	seen := map[string]bool{}
	valid := map[string]bool{"planned":true,"schema_only":true,"partial":true}
	for _, module := range got.Modules {
		if module.Key == "" || module.Name == "" || module.Group == "" || module.Description == "" {
			t.Fatalf("module has incomplete identity: %#v", module)
		}
		if seen[module.Key] {
			t.Fatalf("duplicate module key %q", module.Key)
		}
		seen[module.Key] = true
		if !valid[module.Status] {
			t.Fatalf("module %q has invalid implementation status %q", module.Key, module.Status)
		}
		if module.Capabilities == nil {
			t.Fatalf("module %q has no capability declaration", module.Key)
		}
	}
	for _, key := range []string{"command_center","sales_crm","reservations_commerce","product_catalogue","pricing_promotions","operations_dispatch","fleet_assets","suppliers_partners","documents_invoices","payments_settlement","finance_accounting","content_marketing","communication_automation","reporting_bi","system_foundation"} {
		if !seen[key] {
			t.Errorf("required dashboard module %q is missing", key)
		}
	}
}
