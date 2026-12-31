## 31 Desember 2026 — audit gap dokumen booking, pembayaran, itinerary, dan e-voucher

Audit kode pada `main` commit `7f7bd243a838eb0bbc9ef21e7397c9f48bafdbdd`:
- Booking dan booking_items sudah menjadi sumber data layanan/jadwal/harga.
- `createBookingInvoice` masih dipicu manual dari Dashboard Admin; invoice tidak otomatis diterbitkan pada perubahan status booking.
- `recordManualPayment` menyimpan satu transaksi ke `payments` dan mengubah `invoices.amount_paid/status`; belum ada receipt record immutable dengan nomor sendiri per transaksi.
- `memberInvoicePDF` membuat satu PDF invoice dan mengubah heading menjadi `KUITANSI PEMBAYARAN` bila amount_paid > 0. Ini tidak dapat mewakili dua kuitansi terpisah untuk DP dan pelunasan.
- Member API hanya memiliki koleksi invoice dan PDF invoice. Tidak ada API dokumen order terpadu untuk receipt, itinerary booking, dan service voucher.
- Dashboard invoice panel masih memerlukan aksi buat/terbitkan invoice; belum mengelola itinerary dan redemption voucher.
- Belum ada dasar untuk mengklaim QR voucher dapat diverifikasi atau layanan telah ditebus.

Keputusan arsitektur untuk implementasi berikutnya:
1. Invoice otomatis dari booking yang telah dikonfirmasi; seluruh baris diturunkan dari booking_items. Draft boleh ada sebelum konfirmasi, tetapi tidak perlu input ulang.
2. Receipt one-to-one terhadap payment sukses dengan sequence `RCT`, immutable snapshot, unique payment_id, dan idempotency.
3. Itinerary order-level dengan itinerary_items per booking_item dan kolom operasional yang dapat dilengkapi admin.
4. Service voucher per booking_item dengan unique public code/token hash, QR yang menunjuk endpoint verifikasi server-side, terms, valid window, quantity, dan status redemption.
5. Satu API/halaman Dokumen Pesanan Member dan satu panel Dokumen pada detail booking Admin.
6. Audit event untuk issue, void, amend, redeem, dan refund; dokumen terbit tidak ditimpa.
7. Tidak menerbitkan dokumen pajak resmi tanpa data legal perusahaan yang terverifikasi.

Status: AUDIT DAN SPESIFIKASI SAJA. Belum ada perubahan kode/migrasi untuk lifecycle ini pada commit audit. Jangan menandai acceptance criteria selesai sebelum tes, deploy, dan transaksi produksi terverifikasi.

## 2026-12-31 — Separate payment receipts
- Implemented migration `028_payment_receipts.sql` and an immutable `payment_receipts` ledger, one receipt per payment, with a unique receipt number using the existing `receipt` document-number policy (`RCT-YYYYMM-####`).
- Manual payment persistence and receipt creation are atomic. The existing payment idempotency key prevents duplicate receipt issuance on retries.
- Added distinct Admin/Member receipt-list and receipt-PDF routes, including member ownership checks. Updated Admin booking documents and Member Area to distinguish invoice PDF from receipt PDFs.
- The invoice PDF handler no longer changes an invoice into a receipt based on aggregate amount paid.
- Status: code committed; CI and Railway deployment verification pending. Historical payments are not backfilled. Full invoice visual redesign and automatic invoice issuance, itinerary, and e-voucher workflows remain open.
