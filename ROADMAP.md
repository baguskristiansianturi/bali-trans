## 31 Desember 2026 — audit lanjutan siklus dokumen pesanan (belum diimplementasikan)

Audit terhadap implementasi aktif menemukan bahwa fondasi booking, invoice, payment ledger, penomoran dokumen, dan PDF sudah tersedia, tetapi siklus dokumen terpadu belum selesai.

### Kondisi yang benar-benar tersedia
- Booking Admin dan Member menyimpan item layanan, jadwal, harga, serta identitas customer.
- Invoice komersial saat ini dibuat melalui endpoint admin `POST /admin/bookings/{id}/invoices`, lalu diterbitkan melalui endpoint terpisah. Ini belum otomatis saat booking dikonfirmasi.
- Pembayaran manual dicatat sebagai baris `payments` yang memperbarui saldo invoice. Nomor receipt belum diterbitkan sebagai dokumen tersendiri untuk setiap payment.
- PDF invoice saat ini mengubah heading menjadi kuitansi ketika ada pembayaran; ini bukan kuitansi terpisah dan tidak memenuhi kebutuhan DP/pelunasan dengan nomor dokumen masing-masing.
- Member Area saat ini menyediakan daftar/detail invoice dan unduhan PDF invoice. Belum ada daftar dokumen terpadu.
- Belum ditemukan lifecycle itinerary pesanan dan e-voucher per booking item dengan kode/QR serta status redemption.

### Target implementasi dan acceptance criteria
- [ ] Booking berstatus dikonfirmasi memicu pembuatan invoice otomatis dari snapshot customer, booking_items, jadwal, kuantitas, harga, diskon, dan total. Draft/provisional hanya digunakan sebelum konfirmasi; admin tidak menginput ulang baris invoice.
- [ ] Setiap payment berstatus berhasil membuat satu receipt immutable dengan nomor RCT sendiri, terhubung ke payment, invoice, dan booking. DP dan pelunasan menghasilkan receipt berbeda; retry idempotent tidak boleh membuat receipt ganda.
- [ ] Receipt PDF merujuk pada satu transaksi pembayaran saja: nominal, metode, waktu, referensi, invoice, saldo setelah pembayaran, dan identitas customer.
- [ ] Satu itinerary order-level diturunkan dari seluruh booking_items dan jadwal. Detail operasional yang memang belum diketahui (pickup, lokasi, kendaraan, pengemudi, meeting point) dilengkapi admin, bukan menyalin ulang item/price.
- [ ] Setiap booking item yang voucherable memperoleh service voucher sendiri dengan kode unik, QR yang dapat diverifikasi server-side, quantity, jadwal/validitas, lokasi, redemption instructions, terms, dan status (issued/redeemed/expired/void). Voucher aktivitas yang belum terkonfirmasi/berhak ditebus tidak boleh diterbitkan sebagai tiket aktif.
- [ ] Member Area memiliki satu tampilan Dokumen Pesanan untuk invoice, seluruh receipts, itinerary, dan vouchers; dokumen dibatasi berdasarkan kepemilikan customer.
- [ ] Dashboard Admin menampilkan dan mengelola dokumen dari detail booking: konfirmasi, data operasional, catat payment, lihat/unduh/cetak dokumen, serta status redemption. Data finansial dan snapshot dokumen terbit tidak boleh diedit diam-diam.
- [ ] Tes integrasi mencakup multi-item booking, konfirmasi otomatis invoice, DP + pelunasan (dua receipt unik), itinerary gabungan, voucher per layanan, ownership member, idempotency, dan status redemption.
- [ ] Deploy Railway dan verifikasi alur end-to-end produksi sebelum status fitur dicentang selesai.

### Aturan bisnis sementara
- Invoice komersial bukan faktur pajak. Identitas legal/NPWP perusahaan hanya ditampilkan bila diatur pada profil perusahaan yang sah; jangan membuat data legal fiktif.
- Receipt adalah bukti satu pembayaran sukses, bukan salinan invoice dengan heading berbeda.
- Voucher penukaran hanya aktif sesuai kebijakan konfirmasi/pembayaran dan kesiapan partner. Booking dengan metode Bayar Nanti tidak otomatis berarti tiket partner sudah dibayar atau dapat ditebus.
- Pengiriman email/WhatsApp tetap handoff manual sampai provider dan kredensial resmi dikonfigurasi; penerbitan dokumen tidak boleh diklaim sebagai pengiriman otomatis.

## 2026-12-31 — Payment receipt implementation (in progress)
- Added migration `028_payment_receipts.sql`: immutable receipt records keyed one-to-one to successful payment rows, with unique `RCT-YYYYMM-####` numbering, customer/invoice/booking linkage, payment amount/method/time, balance-after, and immutable snapshots.
- `recordManualPayment` now creates the payment and its separate receipt in the same database transaction. An idempotent payment replay does not create a duplicate receipt.
- Added separate Admin and Member receipt-list and receipt-PDF endpoints. Member endpoints enforce customer ownership. Invoice PDFs are no longer relabeled as receipts.
- Member Area and Admin booking detail now expose a separate download action for each receipt; invoice download remains an invoice.
- This implementation is committed to `main`; validation and production deployment are still pending. Existing historical payments are not backfilled into receipt documents. Automatic invoice creation on booking confirmation, itinerary documents, e-vouchers, and the full redesigned invoice layout remain outstanding and must not be represented as completed.
