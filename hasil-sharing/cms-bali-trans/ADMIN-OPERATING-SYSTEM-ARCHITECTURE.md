# Arsitektur Dashboard Operasional, Keuangan, dan CRM Bali Trans

> Status: rancangan kebutuhan dan kontrol internal — 25 Desember 2026. Dokumen ini adalah blueprint dan keputusan desain, bukan klaim bahwa modul-modulnya sudah terimplementasi. Implementasi dilakukan bertahap setelah skema, aturan bisnis, dan hak akses ditinjau.

## 1. Sasaran dan prinsip utama

Dashboard adalah pusat kendali operasional Bali Trans: katalog, pemesanan, pelanggan, armada, pembayaran, invoice, kas/bank, pengeluaran, komunikasi, dan laporan. Dashboard bukan sekadar CMS dan bukan aplikasi akuntansi yang boleh mengubah data transaksi tanpa jejak.

Prinsip wajib:
1. **Least privilege**: setiap staf hanya melihat dan menjalankan fungsi yang diperlukan pekerjaannya.
2. **Separation of duties / maker-checker**: pembuat transaksi tidak boleh menyetujui tindakan berisiko yang dibuatnya sendiri.
3. **Append-only financial history**: pembayaran, jurnal, invoice final, refund, dan audit tidak dihapus atau ditimpa. Koreksi memakai reversal/credit note/adjustment dengan alasan dan referensi.
4. **Backend is authoritative**: harga, diskon, pajak, saldo, status pembayaran, alokasi armada, dan status order dihitung/divalidasi backend, bukan dipercaya dari browser.
5. **One booking ledger**: website, WhatsApp, Instagram, telepon, walk-in, dan input admin masuk ke sistem booking yang sama; sumber/channel dicatat.
6. **Payment gateway is not accounting**: Midtrans memproses pembayaran dan melaporkan statusnya. Buku besar, rekonsiliasi, pendapatan, biaya, piutang, refund, dan arus kas tetap dicatat di Bali Trans.
7. **Fail safe**: jika status gateway, database, atau notifikasi belum pasti, tandai perlu rekonsiliasi/manual review; jangan otomatis menganggap lunas.
8. **Portability**: PostgreSQL standar, export/restore, object storage yang dapat dipindahkan, dan adapter provider agar migrasi VPS tidak mengunci sistem.
9. **Privacy by design**: data identitas dan kontak hanya tersedia bagi role yang memerlukannya; dokumen sensitif tidak pernah dipublikasikan.
10. **No production money on free transition stack**: Railway/Neon Free tetap untuk uji/non-kritis sampai backup off-server, restore drill, retensi, uptime, dan hosting produksi diselesaikan.

## 2. Peta modul dashboard

### A. Ringkasan / Command Center
- Ringkasan booking hari ini, kedatangan/penjemputan mendatang, inquiry belum ditangani, pembayaran tertunda, invoice jatuh tempo, refund menunggu persetujuan, armada terpakai/tersedia, dan tugas follow-up.
- Ringkasan keuangan hanya untuk role yang berhak: penerimaan hari ini, pengeluaran, saldo kas/bank terakhir hasil rekonsiliasi, piutang, hutang, dan arus kas.
- Indikator harus menyebut sumber serta waktu pembaruan. Jangan menyebut angka "saldo real-time" jika belum tersinkron bank.
- Tidak ada tombol sensitif (ubah rekening, hapus pembayaran, refund massal) pada kartu ringkasan.

### B. Penjualan, CRM, dan Follow-up
- Inbox gabungan atau daftar lead dari website, WhatsApp, Instagram, telepon, walk-in, referral; channel dan pemilik lead selalu tercatat.
- Pipeline: new → contacted → qualified → quotation_sent → negotiating → won/booking_created atau lost. Catat alasan lost.
- Customer 360: kontak, preferensi layanan, histori booking/order, invoice, pembayaran/refund, percakapan, consent, catatan dan tugas follow-up.
- Follow-up memiliki owner, due date, prioritas, hasil, dan pengingat. Tampilkan antrean overdue dan lead tanpa respons.
- Deduplikasi pelanggan berdasarkan nomor telepon/email yang dinormalisasi dengan proses merge yang tercatat; jangan menggabungkan otomatis jika identitas meragukan.
- Catatan internal dipisahkan jelas dari pesan pelanggan. Jangan simpan data kartu atau rahasia pembayaran.
- Marketing consent terpisah dari kebutuhan komunikasi transaksi. Berikan opt-out untuk promosi; pesan operasional tetap dibatasi pada kebutuhan order.
- Template respons dan penawaran dapat disiapkan, tetapi staf harus memeriksa penerima, harga, tanggal, dan isi sebelum mengirim pada tahap awal.

### C. Booking & Operasional
- Semua channel membuat booking ke sistem yang sama; channel asal, staf pembuat, timestamp, dan external reference tersimpan.
- Status booking yang eksplisit: inquiry, pending_confirmation, pending_payment, confirmed, in_service, completed, cancelled, no_show (status akhir disesuaikan kebijakan).
- Inquiry tidak menahan armada. Hold dan confirmed memblok unit hanya untuk layanan yang benar-benar membutuhkan alokasi unit.
- Booking berisi customer, item produk, tanggal/waktu dengan zona Asia/Makassar, jumlah peserta, pickup/dropoff, opsi, itinerary, harga snapshot, deposit, saldo, dan catatan.
- Perubahan jadwal, pembatalan, penggantian kendaraan, perubahan harga setelah konfirmasi, dan pengembalian dana harus melalui alur izin/approval.
- Simpan snapshot harga dan syarat pada saat pelanggan menyetujui pesanan; perubahan katalog berikutnya tidak mengubah order lama.
- Tour product tetap dapat dijual meskipun unit rental penuh; fulfillment tour adalah proses operasional terpisah. Jangan membuat tour sold out hanya karena kalender rental.
- Operasi memiliki manifest harian, penugasan driver/unit/mitra, checklist sebelum layanan, status penjemputan, selesai, insiden, dan biaya aktual.

### D. Katalog, CMS, dan Media
- Produk: sewa mobil, airport/port transfer, private tour, One Day Tour, Multi-Day Tour, aktivitas yang memang dijual langsung.
- Konten terstruktur: nama, slug, ringkasan, body/section, foto, alt text, itinerary, inclusions/exclusions, FAQ, SEO, bahasa, status, jadwal publikasi, versi dan preview.
- Alur editorial: draft → review → approved → published; pembuat konten tidak otomatis berhak menyetujui kontennya sendiri.
- Template dan layout dikendalikan developer; staf mengedit konten dan data, bukan HTML/CSS/JS.
- Media Library: file asli, varian ukuran, alt text, sumber/lisensi, pemakaian aset, soft-delete/restore, dan pemeriksaan tipe/ukuran file.
- Publikasi, unpublish, redirect/slug change, dan perubahan SEO sensitif dicatat audit.

### E. Harga, Promo, dan Penawaran
- Harga per unit/rate (per kendaraan, orang, hari, trip, paket), mata uang, periode berlaku, opsi/season, dan pajak/fee bila berlaku.
- Promo: persentase, nominal, override price, kode kupon, tanggal mulai/akhir, target produk/opsi/channel/customer, kuota, batas per pelanggan, stackability, minimum order, dan syarat.
- Backend menghitung harga akhir; simpan price breakdown dan promo snapshot ke booking/order.
- Hak membuat promo dipisah dari hak menyetujui/mengaktifkan. Promo besar, diskon manual, dan perubahan harga aktif memerlukan approval.
- Harga coret hanya tampil jika harga pembanding sah dan dapat dibuktikan; tidak membuat diskon palsu.

### F. Armada dan Kapasitas
- Master model terpisah dari unit fisik. Foto katalog ada di model; kode unit unik; nomor polisi boleh kosong sampai admin mengisi data aktual.
- Unit: kepemilikan, status aktif/perawatan/nonaktif/pensiun, kalender, dokumen internal terbatas, biaya operasional dan catatan perawatan.
- Satu kalender lintas channel. Constraint PostgreSQL mencegah double booking pada unit yang sama.
- Block untuk maintenance/personal/operational; alasan, waktu, pembuat, dan approval bila berdampak pada booking aktif.
- Partner/on-demand tidak dihitung available sebelum konfirmasi mitra.
- Tour fulfillment tidak bergantung pada stok rental publik; alokasi tour ditangani operasi secara terpisah.

### G. Invoice, Tagihan, dan Dokumen
Pisahkan dokumen berikut:
1. **Quotation/penawaran**: belum menjadi piutang final; masa berlaku dan versi harga jelas.
2. **Invoice komersial**: permintaan pembayaran berdasarkan booking/order; nomor unik, tanggal, jatuh tempo, item, kuantitas, diskon, pajak/biaya bila berlaku, total, deposit, saldo, instruksi pembayaran, status, dan histori pengiriman.
3. **Payment receipt/kuitansi**: bukti uang diterima, metode, tanggal, nominal, referensi gateway/bank/kas, dan invoice/order yang dilunasi.
4. **Credit note/refund document**: koreksi invoice atau pengembalian uang, terhubung ke dokumen awal dan approval.
5. **Faktur pajak**: dokumen perpajakan resmi yang tunduk pada status dan kewajiban pajak perusahaan; jangan menyamakan invoice komersial dengan faktur pajak. Konfigurasi final harus ditetapkan bersama akuntan/konsultan pajak sesuai status usaha.

Invoice dibuat dari booking/order, bukan diketik ulang secara bebas. Invoice final tidak boleh diedit atau dihapus; buat revisi/credit note yang merujuk dokumen sebelumnya. Nomor invoice harus unik, berurutan sesuai kebijakan dan aman terhadap request bersamaan. Kirim ulang invoice memakai dokumen dan nomor yang sama, dengan catatan delivery, bukan membuat tagihan ganda.

### H. Pembayaran dan Midtrans
- Adapter provider: Midtrans untuk online payment; metode manual (transfer bank yang diverifikasi, cash, EDC, atau pembayaran mitra) tetap dapat dicatat terpisah.
- Untuk website checkout, evaluasi Snap sebagai hosted checkout; backend membuat transaksi dan order reference. Untuk penjualan melalui WhatsApp/Instagram/telepon, Payment Link atau Invoicing API dapat dipakai jika akun/fitur produksi tersedia.
- Midtrans Invoicing saat ini mendukung quotation, invoice, payment link/VA, pengingat otomatis, dan rekonsiliasi invoice; ketersediaan fitur perlu dicek pada akun produksi. Jangan menggantungkan nomor invoice internal atau buku besar hanya pada Midtrans.
- Status final tidak boleh ditentukan dari halaman redirect sukses. Backend menerima webhook, memverifikasi signature sesuai skema produk/API yang digunakan, melakukan status inquiry bila diperlukan, memproses event secara idempotent, dan menyimpan raw event yang sudah disanitasi.
- Tangani status pending, settlement/capture, expire, cancel, deny, challenge, refund/partial refund sesuai lifecycle metode pembayaran. Jangan menganggap capture kartu sebagai settlement tanpa mengikuti status/fraud rules provider.
- Buat tabel payment attempts terpisah dari payments yang telah dikonfirmasi; satu order dapat memiliki beberapa percobaan pembayaran.
- Simpan provider transaction ID, order ID internal, gross/net, fee provider, metode, waktu, status, callback history, dan rekonsiliasi payout.
- Webhook duplikat/out-of-order tidak boleh membuat order dibayar dua kali atau menggandakan jurnal. Gunakan unique provider event/transaction key dan idempotency key saat create invoice/payment.
- Refund hanya lewat workflow approval; panggil API provider jika sesuai, lalu tunggu status final dan catat jurnal reversal. Jika dana diterima manual, verifikasi rekening koran/bukti oleh petugas berwenang.
- Server Key, Signature Secret Key, access token, dan credential provider disimpan di secret manager, tidak pernah dikirim ke browser atau ditampilkan ke staf.

### I. Keuangan / Finance
Keuangan bukan sekadar total penjualan. Minimal pisahkan:
- **Penjualan/pendapatan**: nilai jasa yang sudah diperoleh sesuai kebijakan pengakuan pendapatan; booking belum otomatis berarti pendapatan sudah diakui.
- **Penerimaan kas**: uang benar-benar masuk ke kas/bank/gateway settlement. Deposit pelanggan sebelum layanan selesai dapat menjadi uang muka/kewajiban kontrak, bukan langsung pendapatan.
- **Piutang usaha**: invoice yang belum dibayar/masih kurang bayar.
- **Uang muka pelanggan**: deposit yang diterima untuk layanan masa depan.
- **Pengeluaran**: biaya driver, BBM, parkir, tol, tiket, makan, komisi, marketing, software, maintenance, payroll, dan biaya operasional lain.
- **Hutang usaha/biaya belum dibayar**: tagihan vendor/mitra yang belum dilunasi.
- **Refund/chargeback**: dicatat sebagai kewajiban/koreksi sesuai kejadian, bukan menghapus pemasukan lama.
- **Fee payment gateway**: biaya terpisah dari nilai bruto pelanggan dan direkonsiliasi terhadap payout.
- **Transfer antar rekening**: bukan pendapatan atau biaya; catat sebagai perpindahan saldo.
- **Arus kas**: arus masuk/keluar kas dan bank menurut tanggal aktual; laporan operasional harian/mingguan/bulanan.
- **Laba rugi manajemen**: pendapatan, biaya langsung, biaya operasional, dan margin per produk/channel/periode.
- **Neraca**: kas, piutang, uang muka, aset, hutang, kewajiban, dan ekuitas sesuai basis akuntansi yang dipilih.

Gunakan **chart of accounts** dan double-entry journal untuk transaksi finansial yang sudah disahkan. Contoh akun awal (bukan kode final):
- Kas kecil; rekening bank per rekening; saldo settlement Midtrans belum cair.
- Piutang pelanggan; uang muka pelanggan/pendapatan diterima di muka.
- Pendapatan sewa mobil; pendapatan One Day Tour; pendapatan Multi-Day Tour; pendapatan transfer; pendapatan layanan lain.
- Refund/retur penjualan; diskon penjualan.
- Fee Midtrans/payment gateway; biaya bank.
- Biaya driver/guide; BBM; parkir/tol; tiket/aktivitas; konsumsi; komisi mitra.
- Biaya marketing; gaji/insentif; sewa; internet/software; perawatan armada; administrasi.
- Hutang vendor/mitra; pajak terutang; modal/ekuitas.

Setiap journal entry harus balance (total debit = total kredit), punya sumber dokumen, tanggal transaksi dan tanggal posting, actor, approval, serta periode akuntansi. Jurnal posted tidak dapat diedit/dihapus; koreksi memakai reversal dan entry baru. Tutup periode bulanan dengan kontrol agar transaksi lama tidak diubah tanpa izin finance senior.

### J. Pengeluaran, Vendor, dan Kas Kecil
- Pengajuan expense berisi kategori, vendor/penerima, tanggal, tujuan, booking terkait bila ada, nominal, metode pembayaran, bukti, dan cost center.
- Status: draft → submitted → approved/rejected → paid/reconciled.
- Pembuat tidak menyetujui pengajuannya sendiri. Batas nominal approval dapat diatur; transaksi besar memerlukan dua approver.
- Petty cash memiliki saldo awal, kas masuk, voucher keluar, pengisian ulang, hitung fisik, dan rekonsiliasi.
- Vendor/driver/guide/mitra memiliki profil pembayaran, kontrak/dokumen terbatas, hutang, komisi, dan histori pembayaran.
- Pembayaran vendor hanya dapat dilakukan terhadap tagihan/expense yang disetujui; rekening tujuan yang baru diubah perlu verifikasi dan approval terpisah.

### K. Rekonsiliasi dan Laporan
- Rekonsiliasi harian: order vs invoice vs payment provider vs payout bank vs kas manual.
- Rekonsiliasi Midtrans: gross transaction, fee, refund, net payout, settlement batch, dan tanggal dana masuk.
- Rekonsiliasi bank: impor CSV/statement terlebih dahulu; integrasi open banking hanya jika tersedia dan disetujui.
- Laporan: sales by product/channel; booking conversion; receivable aging; deposit liability; cash flow; profit/loss; expense by category; vendor payable; refund; gateway fee; utilization armada; driver/vendor cost; tax summary.
- Setiap angka laporan harus dapat ditelusuri sampai invoice, booking, payment, expense, journal, dan bukti sumbernya.
- Ekspor CSV/PDF dibatasi permission dan dicatat audit; data sensitif di-minimize.

### L. Notifikasi, Email, WhatsApp, dan Task Automation
- Event-driven notification queue dengan retry, idempotency, status queued/sent/delivered/failed/bounced, provider message ID, template version, dan audit.
- Email transaksi: inquiry diterima, quotation, invoice, pembayaran diterima, pengingat jatuh tempo, booking confirmed, detail layanan, perubahan jadwal, pembatalan, refund, receipt, dan follow-up pascalayanan.
- WhatsApp: gunakan WhatsApp Business Platform/Cloud API resmi atau BSP resmi. Pesan template outbound harus sesuai persetujuan/kategori dan aturan Meta; simpan consent, template status, delivery/read/failure webhook, dan opt-out. Jangan memakai otomasi WhatsApp Web tidak resmi.
- Pada fase awal, gunakan tombol kirim manual dengan template siap pakai; otomatisasi bertahap setelah template, consent, dan log pengiriman diuji.
- Email/WhatsApp bukan sumber kebenaran pembayaran. Status transaksi tetap berasal dari database dan callback/status inquiry provider.
- Pisahkan utility/transactional message dari marketing campaign. Batasi frekuensi reminder, jam kirim, dan eskalasi ke manusia.
- Follow-up otomatis hanya membuat task atau mengirim pesan sesuai rule yang disetujui; tidak mengubah harga/booking/refund sendiri.

### M. Pengaturan, Audit, dan Keamanan
- User admin individual; dilarang berbagi akun.
- RBAC per modul + aksi + scope data (mis. hanya booking yang ditugaskan, hanya cabang/channel tertentu).
- MFA/2FA untuk owner, finance, dan tindakan sensitif; session timeout, revoke session, rate limit login, CSRF, secure cookie, audit login/device/IP seperlunya.
- Approval policy dapat diatur per jenis dan nominal; pembuat tidak dapat menyetujui sendiri.
- Audit immutable: actor, role, action, object, before/after diff yang aman, timestamp, reason, approval chain, request ID, origin; jangan simpan secret atau data kartu.
- Soft archive untuk master data; transaksi finansial tidak dihapus.
- Rekening payout, server secrets, role/permission, provider keys, jurnal, refund, dan penutupan periode tidak boleh diubah oleh operator biasa.
- Break-glass owner access disimpan terpisah, MFA, alert, alasan wajib, dan audit. Owner account tidak digunakan untuk pekerjaan harian.
- Backup terenkripsi off-server, retensi, restore drill berkala, monitoring, incident response, dan ekspor data sebelum cutover.

## 3. Matriks role dan kewenangan awal

| Role | Boleh | Tidak boleh |
|---|---|---|
| Owner / Direksi | Melihat semua ringkasan, menunjuk approver, menyetujui tindakan high-risk, melihat audit | Tidak menggunakan akun ini untuk operasional harian; tidak menghapus jejak |
| System Administrator | User, role sesuai kebijakan, konfigurasi teknis non-finansial, monitoring | Tidak otomatis melihat/menyetujui keuangan, mengubah transaksi, atau melakukan refund |
| Sales / Customer Service | Lead, customer contact, quotation draft, booking inquiry, follow-up | Tidak mengubah rekening, posting jurnal, approve refund, atau mengubah harga final tanpa limit |
| Booking / Operations | Konfirmasi operasional, manifest, jadwal, assign unit/driver, catatan layanan | Tidak mengubah payment status, rekening, jurnal, atau menghapus booking |
| Content Editor | Draft konten, media, FAQ, SEO | Tidak publish final tanpa reviewer; tidak mengakses data pelanggan/keuangan |
| Content Approver | Review dan publish konten | Tidak mengubah transaksi/finance; tidak menyetujui konten sendiri |
| Finance Staff | Invoice, pencatatan pembayaran manual menunggu verifikasi, expense draft, rekonsiliasi | Tidak menyetujui transaksi yang dibuat sendiri; tidak mengubah provider secret/rekening |
| Finance Approver | Approve payment/refund/expense/journal sesuai limit, close period | Tidak menghapus transaksi; high-value tetap butuh owner/second approver |
| Auditor / Read-only | Lihat laporan, dokumen dan audit sesuai scope | Tidak melakukan mutasi |
| Driver / Partner (opsional portal) | Lihat tugas yang ditugaskan dan update status operasional terbatas | Tidak melihat harga margin, pelanggan lain, atau laporan perusahaan |

Role dapat digabung saat perusahaan masih kecil, tetapi konflik kepentingan tetap ditegakkan oleh aturan maker-checker dan limit. Owner dapat menjadi approver kedua, bukan operator default.

## 4. Matriks approval yang wajib dibangun

Nilai ambang ditentukan owner/finance sebelum transaksi uang nyata; jangan hardcode nominal berdasarkan asumsi.

- Diskon manual di luar promo terpublikasi: approval sesuai limit.
- Buat/ubah/aktifkan promo: maker + approver.
- Ubah harga order setelah pelanggan setuju: alasan + persetujuan + snapshot sebelum/sesudah.
- Refund, partial refund, cancel setelah pembayaran: finance approver; nilai tinggi memerlukan owner/dua approver.
- Pengeluaran dan reimbursement: submitter ≠ approver; nilai tinggi perlu dua tingkat.
- Ubah rekening payout/vendor: verifikasi independen dan masa tunggu; jangan langsung aktif.
- Manual mark-as-paid: wajib bukti bank/kas, referensi, verifier kedua, dan audit.
- Void invoice/jurnal, credit note, write-off piutang: finance senior/owner sesuai limit.
- Role escalation, reset MFA owner, perubahan payment provider/secret, export data massal: owner approval + alert.
- Close/reopen accounting period: finance approver; reopen memerlukan alasan dan audit khusus.

Sistem harus menyimpan approval request, status, approver, waktu, komentar, batas nominal, dan penolakan. Tidak boleh sekadar mengandalkan tombol "approve" tanpa pemeriksaan server.

## 5. Model data inti yang direkomendasikan

Tambahan domain (nama final diselaraskan dengan schema existing):
- Identity: admin_users, roles, permissions, role_permissions, admin_user_roles, approval_policies, approval_requests, sessions, audit_events.
- CRM: customers, customer_contacts, customer_consents, leads, lead_assignments, conversations, conversation_messages, follow_up_tasks.
- Commerce: catalog_products, pricing_rates, promotions, orders/bookings, booking_items, booking_status_history, quotations, invoices, invoice_lines, credit_notes.
- Payments: payment_attempts, payments, provider_accounts, provider_webhook_events, refunds, payout_batches, payment_reconciliations.
- Finance: chart_of_accounts, journal_entries, journal_lines, cash_accounts, bank_statement_imports, bank_statement_lines, reconciliations, expenses, vendors, vendor_bills, vendor_payments, fiscal_periods.
- Operations: fleet_vehicle_models, fleet_units, allocations, availability_blocks, service_assignments, driver/partner records, maintenance records.
- Messaging: notification_templates, notification_jobs, notification_attempts, inbound_webhook_events, provider_delivery_events, suppression/opt-out list.
- Files: media_assets, document_records, document_access_logs.

Gunakan foreign key, unique constraints, check constraints, transaction boundaries, append-only ledger, dan idempotency. Hindari menyimpan seluruh domain ke satu JSONB blob; JSONB hanya untuk atribut fleksibel yang tidak menjadi kunci relasi, filter, laporan, atau constraint.

## 6. Alur operasional referensi

### Website booking + Midtrans
1. Backend hitung harga dan membuat booking/order snapshot.
2. Backend membuat payment attempt ke Midtrans menggunakan order ID internal dan idempotency.
3. Customer menyelesaikan pembayaran pada hosted checkout.
4. Redirect pelanggan hanya menampilkan status "sedang diverifikasi".
5. Webhook diverifikasi; jika perlu backend melakukan GET Status.
6. Event diproses sekali, payment ledger diperbarui, invoice direkonsiliasi, dan booking dikonfirmasi sesuai kebijakan.
7. Notification queue mengirim receipt/detail booking; tugas operasi dibuat.
8. Payout Midtrans dicocokkan ke rekening bank; fee gateway dicatat terpisah.

### WhatsApp / Instagram / telepon
1. Sales membuat lead/customer dan mencatat channel.
2. Sales membuat quotation; sistem menyimpan versi dan masa berlaku.
3. Saat disetujui pelanggan, sistem membuat booking/order dan invoice.
4. Payment Link/Midtrans invoice dapat dibuat dari backend; link dikirim melalui channel yang diizinkan.
5. Webhook/status provider memperbarui payment; jika manual transfer/cash, finance memverifikasi bukti dan statement.
6. Booking/operasi dan notifikasi mengikuti alur yang sama dengan website.

### Expense dan cash flow
1. Staff membuat expense dengan bukti dan kategori.
2. Approver menyetujui/reject; submitter tidak boleh approve.
3. Pembayaran dicatat saat benar-benar keluar dari kas/bank.
4. Rekonsiliasi statement menandai transaksi cocok/tidak cocok.
5. Jurnal terbentuk sesuai aturan posting; laporan arus kas dan laba rugi diperbarui.
6. Koreksi menggunakan reversal/adjustment, bukan mengedit histori.

## 7. Keputusan integrasi Midtrans

Rekomendasi awal:
- Website checkout: mulai dengan Snap (hosted checkout) agar metode pembayaran dikelola di hosted flow; evaluasi Core API khusus hanya bila ada kebutuhan yang jelas.
- Penjualan manual/social: evaluasi Payment Link API atau Invoicing API untuk membuat tagihan dari sistem, bukan operator masuk dashboard Midtrans dan mengetik ulang transaksi satu per satu.
- Invoicing Midtrans adalah opsi pengiriman/penagihan dan collection; sistem internal tetap menyimpan invoice/order/ledger yang menjadi sumber kebenaran.
- Gunakan webhook + signature validation + status inquiry + idempotency; jangan percaya redirect atau screenshot pembayaran.
- Buat provider adapter sehingga Midtrans dapat diganti tanpa mengubah booking/finance domain.
- Mulai dari sandbox; lakukan test case success, pending, expiry, deny, duplicate webhook, out-of-order webhook, partial/full refund, timeout/retry, payout reconciliation, dan credential rotation.
- API keys dipisah per environment dan least privilege. Jangan meminta user memasukkan secret ke chat atau commit.
- Aktifkan transaksi uang nyata hanya setelah akun merchant, legal entity, settlement bank, callback HTTPS, refund policy, reconciliation, backup, restore, dan hosting produksi siap.

## 8. Tahapan implementasi (incremental, tidak membangun mockup kosong)

### Phase 0 — Governance dan design freeze
- Setujui role matrix, approval limits, status workflow, invoice numbering, chart of accounts awal, refund/cancellation policy, customer data policy, provider choice, dan reporting definitions.
- Review schema existing sebelum migration; tidak membuat data unit armada atau harga komersial fiktif.
- Threat model: admin compromise, staff fraud, double booking, webhook spoof/replay, duplicate charge, data leakage, accidental bulk action.

### Phase 1 — Safe admin foundation
- Admin user/role/permission UI + API; audit; MFA; login rate limiting; approval engine; session revoke; backup/export.
- Pisahkan legacy local GitHub Pages workspace dari server CMS; jangan memberi kesan localStorage sebagai database.
- Uji negative permissions: role sales tidak dapat akses endpoint finance, editor tidak dapat publish sendiri, operator tidak dapat refund.

### Phase 2 — One Day Tour vertical slice
- Satu produk representatif dengan konten, media, itinerary, FAQ, SEO, harga/promo backend, preview/review/publish, API publik, frontend master template.
- Booking dari website dan input manual, invoice komersial, deposit/balance, status order dan audit.
- Uji harga/promo sebelum mulai/aktif/kedaluwarsa, edit konten, mobile/desktop, API persistence, concurrency dan akses.
- Tidak mengaitkan sellability tour dengan ketersediaan unit rental.

### Phase 3 — Payment and invoice
- Payment adapter, Midtrans sandbox, webhook idempotent, invoice/receipt, partial payment, expiry, refund approval, gateway reconciliation.
- Manual transfer/cash/EDC dengan verifikasi dua orang sesuai batas.
- Jangan aktifkan production payments sebelum backup/restore dan hosting siap.

### Phase 4 — Finance core
- Chart of accounts, double-entry journal, cash/bank accounts, expense approval, vendor payable, customer receivable, deposit liability, payout reconciliation, P&L/cash flow/aging reports.
- Uji setiap transaksi dengan jurnal debit/kredit seimbang dan sumber dokumen.
- Finance review bersama akuntan/pajak sebelum posting production.

### Phase 5 — CRM and messaging
- Lead pipeline, customer timeline, tasks, email transactional provider, WhatsApp Business Platform/BSP official integration, template/consent management, delivery webhooks, retries and suppression.
- Mulai dengan manual-send template; otomatisasi setelah test, opt-in, template approval, dan monitoring.

### Phase 6 — Fleet, multi-channel operations, other products
- Master model/unit, calendar, external channel booking, allocation, maintenance, driver/vendor costs.
- Multi-day tour, rental, transfers, activities; reuse shared product/price/order/payment patterns.
- Audit load/concurrency, access scopes, and operations.

### Phase 7 — Production readiness
- VPS, domain/TLS, firewall, secrets, backup encrypted off-server, restore drill, monitoring/alerts, log retention, incident response, data migration, cutover and rollback.
- Penilaian privasi, kontrak provider, accounting/tax review, dan uji operasional sebelum transaksi pelanggan nyata.

## 9. Kriteria penerimaan sebelum dinyatakan siap

- Setiap role diuji dengan akses yang diizinkan dan ditolak.
- Tidak ada user biasa yang dapat menghapus transaksi keuangan atau mengubah status paid tanpa bukti/verifikasi.
- Maker-checker tidak dapat dilewati lewat API langsung.
- Webhook signature, replay, duplicate, out-of-order, idempotency, and provider status inquiry teruji.
- Setiap invoice, receipt, refund, expense, payout, dan journal dapat ditelusuri dua arah.
- Debit = kredit untuk setiap jurnal posted; invoice/booking/payment totals reconcile.
- Saldo kas/bank tidak disajikan sebagai real-time tanpa rekonsiliasi.
- Backup off-server dan restore drill berhasil; akses file dan data sensitif dibatasi.
- Mobile admin diuji pada perangkat low-memory serta desktop; tindakan destruktif memerlukan konfirmasi dan alasan.
- Data pelanggan dan transaksi tidak berada pada free transition environment untuk operasi kritis.
- Tidak ada fitur yang dinyatakan selesai hanya berdasarkan tampilan UI atau CI; diperlukan uji end-to-end pada lingkungan target.

## 10. Sumber dokumentasi integrasi yang harus diperiksa saat implementasi

- Midtrans notifications: https://docs.midtrans.com/docs/https-notification-webhooks
- Midtrans notification handling: https://docs.midtrans.com/reference/handling-notifications
- Midtrans Access Keys and permissions: https://docs.midtrans.com/docs/access-keys
- Midtrans Invoicing: https://docs.midtrans.com/docs/invoicing
- Midtrans Create Invoice: https://docs.midtrans.com/reference/create-invoice
- Midtrans Payment Link API: https://docs.midtrans.com/docs/payment-link-via-api
- Meta WhatsApp Business Platform: https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/
- Meta WhatsApp message templates: https://developers.facebook.com/docs/whatsapp/api/messages/message-templates/interactive-message-templates/
- Transactional email webhook example: https://postmarkapp.com/developer/webhooks/delivery-webhook

Dokumentasi provider dapat berubah. Verifikasi kembali versi API, eligibility akun, biaya, persyaratan bisnis, dan terms sebelum mengaktifkan integrasi.
