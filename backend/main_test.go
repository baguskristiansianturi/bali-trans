package main

import (
	"net/http/httptest"
	"strings"
	"testing"
)

func TestReadPackageInputAcceptsBedugulDraft(t *testing.T) {
	body := `{"name":"Bedugul Tour Bali","slug":"bedugul-tour-bali","status":"draft","prices":[{"label":"Paket Reguler","amount":"700000"}]}`
	req := httptest.NewRequest("POST", "/api/v1/admin/packages", strings.NewReader(body))
	rec := httptest.NewRecorder()
	data, slug, name, status, ok := readPackageInput(rec, req)
	if !ok {
		t.Fatalf("expected valid package, got %s", rec.Body.String())
	}
	if slug != "bedugul-tour-bali" || name != "Bedugul Tour Bali" || status != "draft" {
		t.Fatalf("unexpected normalized fields: %q %q %q", slug, name, status)
	}
	if !strings.Contains(string(data), `"prices"`) {
		t.Fatalf("package payload lost prices: %s", data)
	}
}

func TestReadPackageInputRejectsInvalidSlug(t *testing.T) {
	req := httptest.NewRequest("POST", "/", strings.NewReader(`{"name":"Bad slug","slug":"Bad Slug"}`))
	rec := httptest.NewRecorder()
	_, _, _, _, ok := readPackageInput(rec, req)
	if ok || rec.Code != 400 {
		t.Fatalf("expected 400 for invalid slug, got ok=%v status=%d", ok, rec.Code)
	}
}

func TestReadPackageInputRejectsUnknownStatus(t *testing.T) {
	req := httptest.NewRequest("POST", "/", strings.NewReader(`{"name":"Valid","slug":"valid","status":"live"}`))
	rec := httptest.NewRecorder()
	_, _, _, _, ok := readPackageInput(rec, req)
	if ok || rec.Code != 400 {
		t.Fatalf("expected 400 for invalid status, got ok=%v status=%d", ok, rec.Code)
	}
}
