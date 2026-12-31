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

