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


func TestDecodeJSONAcceptsExactlyOneDocument(t *testing.T) {
	t.Run("valid document", func(t *testing.T) {
		req := httptest.NewRequest("POST", "/", strings.NewReader(`{"username":"admin"}`))
		rec := httptest.NewRecorder()
		var input struct {
			Username string `json:"username"`
		}
		if !decodeJSON(rec, req, &input, 1024) || input.Username != "admin" {
			t.Fatalf("expected one valid JSON document, status=%d body=%s", rec.Code, rec.Body.String())
		}
	})

	for name, body := range map[string]string{
		"second document": `{"username":"admin"} {"username":"attacker"}`,
		"trailing garbage": `{"username":"admin"} trailing`,
		"unknown field": `{"username":"admin","role":"root"}`,
	} {
		t.Run(name, func(t *testing.T) {
			req := httptest.NewRequest("POST", "/", strings.NewReader(body))
			rec := httptest.NewRecorder()
			var input struct {
				Username string `json:"username"`
			}
			if decodeJSON(rec, req, &input, 1024) || rec.Code != 400 {
				t.Fatalf("expected strict JSON rejection, got accepted=%v status=%d body=%s", rec.Code == 200, rec.Code, rec.Body.String())
			}
		})
	}
}
