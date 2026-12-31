## 2026-12-31 — Status aktual siklus dokumen pesanan

Peta implementasi saat ini harus membedakan invoice, receipt, itinerary, dan service voucher. Status aktual:
- Invoice: ada, diturunkan dari booking dan booking_items, tetapi pembuatan/penerbitan masih melalui aksi admin.
- Payment: ada sebagai ledger pembayaran manual dan memperbarui amount_paid/balance invoice.
- Receipt: belum menjadi dokumen terpisah per payment. PDF invoice yang judulnya berubah setelah pembayaran bukan receipt mandiri.
- Itinerary pesanan: belum tersedia sebagai dokumen order-level yang dihasilkan dari booking_items.
- E-voucher: belum tersedia sebagai dokumen per layanan dengan token/QR dan redemption lifecycle.
- Member Area: invoice list/detail/PDF sudah ada; belum ada dokumen pesanan terpadu.
- Dashboard Admin: booking dan invoice/payment tersedia; belum ada pengelolaan receipt, itinerary, voucher, dan redemption.

Arsitektur target:
- `invoices` + `invoice_lines`: satu invoice per order/booking, otomatis saat konfirmasi dan berisi snapshot semua item.
- `payments` + `payment_receipts`: satu receipt per payment sukses, nomor RCT tersendiri, idempotent, immutable.
- `booking_itineraries` + `booking_itinerary_items`: satu itinerary order-level dengan satu item per layanan dan rincian operasional.
- `service_vouchers`: voucher per booking_item, kode unik/QR, terms, masa berlaku, quantity, status dan audit redemption.
- API ownership: Member hanya membaca dokumen dari booking/customer miliknya; Admin mengelola lifecycle dan data operasional.
- Dokumen harus menggunakan snapshot saat penerbitan, nomor unik per periode, audit trail, serta tindakan void/amend alih-alih overwrite.
- QR tidak dianggap aman hanya karena berisi URL atau gambar; endpoint verifikasi harus mengecek token/status dan mencatat redemption secara atomik.

Status pekerjaan: audit dan spesifikasi; implementasi serta verifikasi produksi belum dilakukan. Lihat acceptance criteria terbaru di ROADMAP.md.

## Document lifecycle status — 2026-12-31
- Separate receipt lifecycle is now implemented in code: each newly recorded successful manual payment creates one immutable `payment_receipts` row and a unique `RCT` number within the same transaction.
- Admin and Member APIs expose receipt lists and separate receipt PDFs; Member access is scoped to the authenticated customer. Invoice PDF remains an invoice regardless of aggregate payment status.
- UI now presents invoice download separately from per-payment receipt downloads.
- Deployment/CI verification is pending. Historical payments are not backfilled. Automatic invoice generation at booking confirmation, itinerary, e-voucher issuance/redemption, and a complete visual redesign of the commercial invoice are not yet implemented.

## Invoice and receipt production state — 2026-12-31
- The commercial invoice PDF renderer now has a structured branded A4 layout; a receipt is a distinct PDF tied to one payment, not an invoice with a changed title.
- Every newly recorded manual payment atomically creates one receipt row and unique RCT number. Admin and Member portals have separate receipt-list/download controls; Member API enforces customer ownership.
- Production deployment `e994e044-b2a1-48e9-9342-d7990cd045ac` succeeded. `/readyz` returned 200; Admin and Member portal entry screens passed Railway browser verifiers. Backend tests, Go vet, API build, and container build passed.
- Historical payments are not backfilled. Automatic invoice issuance at booking confirmation, itinerary, e-voucher issue/redemption, and automated email/WhatsApp delivery remain unimplemented.
