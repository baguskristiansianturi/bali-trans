func TestHTTPListenAddress(t *testing.T) {
	t.Run("platform PORT", func(t *testing.T) {
		t.Setenv("HTTP_ADDR", "")
		t.Setenv("PORT", "10000")
		if got := httpListenAddress(); got != ":10000" {
			t.Fatalf("expected Render PORT binding, got %q", got)
		}
	})
	t.Run("explicit address takes precedence", func(t *testing.T) {
		t.Setenv("HTTP_ADDR", "0.0.0.0:9090")
		t.Setenv("PORT", "10000")
		if got := httpListenAddress(); got != "0.0.0.0:9090" {
			t.Fatalf("expected explicit HTTP_ADDR, got %q", got)
		}
	})
	t.Run("local default", func(t *testing.T) {
		t.Setenv("HTTP_ADDR", "")
		t.Setenv("PORT", "")
		if got := httpListenAddress(); got != ":8080" {
			t.Fatalf("expected local default port, got %q", got)
		}
	})
}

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

func TestRequestClientIPTrustsProxyHeadersOnlyWhenEnabled(t *testing.T) {
	req := httptest.NewRequest("POST", "/api/v1/admin/login", strings.NewReader("{}"))
	req.RemoteAddr = "10.0.0.2:8080"
	req.Header.Set("X-Forwarded-For", "203.0.113.8, 10.0.0.1")
	req.Header.Set("X-Real-IP", "203.0.113.9")

	if got := requestClientIP(req, false); got != "10.0.0.2" {
		t.Fatalf("untrusted proxy headers must be ignored, got %q", got)
	}
	if got := requestClientIP(req, true); got != "203.0.113.8" {
		t.Fatalf("trusted X-Forwarded-For first hop should be used, got %q", got)
	}
}

func TestLoginRateLimitKeysAreHashedAndStable(t *testing.T) {
	req := httptest.NewRequest("POST", "/api/v1/admin/login", strings.NewReader("{}"))
	req.RemoteAddr = "192.0.2.10:4321"
	first := loginRateLimitKeys(req, "Admin", false)
	second := loginRateLimitKeys(req, " admin ", false)
	if len(first) != 2 || len(first[0]) != 32 || len(first[1]) != 32 {
		t.Fatalf("expected two SHA-256 bucket keys, got %#v", first)
	}
	if string(first[0]) != string(second[0]) || string(first[1]) != string(second[1]) {
		t.Fatal("normalized login bucket keys should be stable")
	}
	if string(first[0]) == "192.0.2.10" || string(first[1]) == "admin" {
		t.Fatal("rate-limit bucket keys must not expose raw IP or username")
	}
}

