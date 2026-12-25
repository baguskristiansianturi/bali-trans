package main

import (
 "bytes"
 "testing"
)

func TestBuildInvoicePDF(t *testing.T){
 got:=buildInvoicePDF([]string{"BALI TRANS","INVOICE: INV-202612-0001","Total (IDR): 125000"})
 if !bytes.HasPrefix(got,[]byte("%PDF-1.4\n")){t.Fatalf("missing PDF header: %q",got[:min(12,len(got))])}
 if !bytes.Contains(got,[]byte("xref\n"))||!bytes.Contains(got,[]byte("%%EOF")){t.Fatal("PDF cross-reference or EOF marker missing")}
 if !bytes.Contains(got,[]byte("INVOICE: INV-202612-0001")){t.Fatal("invoice text missing")}
}
func TestPDFEscape(t *testing.T){
 got:=pdfEscape("Invoice (Bali) \\ Test — Rp")
 want:="Invoice \\(Bali\\) \\\\ Test - Rp"
 if got!=want{t.Fatalf("pdfEscape=%q want %q",got,want)}
}
