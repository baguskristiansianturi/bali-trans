# Checklist Aktif — Pengembangan Bali Trans

Snapshot: 25 Desember 2026. Checklist ini adalah daftar kerja aktif dan kanonis. Riwayat rinci serta bukti commit/run lama disimpan di `PROGRESS-LOG.md`; jangan menumpuk catatan harian panjang di bawah checklist ini.

**Legenda:** `[ ]` belum dikerjakan · `[~]` sedang dikerjakan · `[x]` selesai dan memiliki bukti · `[!]` terblokir/menunggu prasyarat atau keputusan.

## Status ringkas

- [x] Keputusan produksi: Go + PostgreSQL + Hostinger VPS setelah dana tersedia.
- [x] Keputusan fase transisi terbaru: backend Go di Railway Free + Neon Free Singapore untuk pengembangan/uji non-kritis; target produksi tetap Hostinger VPS.
- [x] Audit workspace Render: workspace `Bali bagus` (type `team`) adalah workspace lama untuk proyek Bagusin, bukan workspace Bali Trans. Daftar service pada workspace itu kosong.
- [!] Pisahkan workspace: Bali Trans memerlukan workspace Render baru khusus Bali Trans. Konektor saat ini tidak menyediakan operasi membuat/menghapus workspace; jangan deploy ke workspace Bagusin. Tunggu workspace Bali Trans tersedia melalui jalur resmi.
- [x] Siapkan `render.yaml` untuk Go API Free di Singapore, Dockerfile backend, health check `/healthz`, dan secret env vars (tanpa kredensial di repository).
- [x] Perbaiki Go server agar memakai `PORT` dari platform (dengan `HTTP_ADDR` sebagai override dan default lokal 8080); unit test ditambahkan.
- [x] Backend CI pada commit `edb150aa2179cc4582a6cbd6100d51e6ef87407f` lulus (run `51614800592`), termasuk unit test pemilihan `PORT`.
- [x] Hubungkan Neon; project `bali-trans-postgres` PostgreSQL 17 Free berhasil dibuat di Singapore (database `bali_trans`, branch `production`). Batas history retention akun 6 jam; compute suspend timeout tidak dapat diubah pada akun ini.
- [!] Database Neon sudah diprovisikan, tetapi migrasi schema belum dijalankan dan belum ada data. Render Blueprint dan percobaan pembuatan Web Service langsung paket Free ditolak dengan kebutuhan payment info (HTTP 402); belum ada Render service/deploy. Jangan meminta pengguna menambahkan kartu atau mengaktifkan paket berbayar. Cari jalur hosting Go gratis tanpa kartu; pertahankan Neon dan kode Go.
- [x] Fondasi Go API, schema PostgreSQL, seed Bedugul draft, Dockerfile/Compose, dan CI backend tersedia.
- [x] Adapter dashboard untuk mode API telah ditambahkan dan dipisahkan dari mode GitHub Pages.
- [!] VPS produksi, database permanen produksi, domain/HTTPS, backup off-server, dan cutover belum tersedia. Fase gratis sementara baru memiliki project database Neon; API belum live.
- [~] Audit dan penyelesaian dashboard API, workflow paket, kualitas backend, serta fondasi komersial/armada.
- [x] Schema domain katalog, armada, availability, booking, pricing, promotions, dan homepage offers ditambahkan dan lulus CI PostgreSQL integration.
- [ ] Integrasi frontend publik, Media Library, Blog CMS, dan produk lain belum selesai.

## P0 — Audit dan handoff proyek

- [x] Periksa commit terbaru dan dokumen sharing sebelum pembaruan ini.
- [x] Satukan status proyek dan keputusan permanen pada README induk.
- [x] Susun ulang checklist menjadi backlog aktif, bukan catatan historis.
- [x] Pisahkan bukti historis ke `PROGRESS-LOG.md`.
- [x] Audit arsitektur informasi publik: 70 berkas HTML dan route SPA utama diklasifikasikan dalam MASTER/01-DATA/PUBLIC-ROUTE-AUDIT.md; katalog One Day Tour dan Multi-Day Tour dipisahkan, footer dikelompokkan ulang, alias internal diuji dengan browser.
- [x] Matriks route `KEEP / REDIRECT / NOINDEX / REVIEW` untuk seluruh 70 HTML + route SPA sudah dibuat di MASTER/01-DATA/PUBLIC-ROUTE-AUDIT.md. Tidak ada halaman lama yang dihapus massal.
- [~] Pemeriksaan backlink eksternal, hreflang bahasa Indonesia/Inggris, dan verifikasi live di browser/perangkat masih terbuka.
- [ ] Audit sumber data `assets/js/data.js`, `content/bali-master-data.json`, data blog, dan data tour; petakan konsumen masing-masing.
- [x] Audit canonical, sitemap, robots, dan preview: sitemap berisi 29 URL kanonis publik; canonical self ditambahkan ke 13 halaman model kendaraan dan homepage; halaman noindex/alias/preview dikecualikan dengan benar. SEO Monitor run `51597373850` lulus pada commit `9440ae1ccb9ccf960c80e12cf0eff705c16c9682`.
- [x] Browser regression run `51597373843` lulus: shared shell, redirect, Admin Workspace, katalog aktivitas, watersport, dan detail paket 3–10 hari. GitHub Pages deploy run `51597373841` sukses pada commit yang sama.
- [~] Hreflang dan verifikasi visual live di perangkat fisik masih terbuka.
- [ ] Audit master blog dan minta persetujuan desain sebelum mengunci template blog.

- [x] Pisahkan arsitektur publik Things to Do (`/things-to-do-bali.html`) dan Aktivitas & Pengalaman (`/bali-activity/`), pulihkan katalog aktivitas mandiri, keluarkan kuliner dari kedua katalog, dan perbarui navigasi/canonical/sitemap. Source structure + browser validation dan deployment masih harus dibuktikan pada workflow commit terbaru.

## P1 — Backend Go dan PostgreSQL

### Fondasi yang telah diverifikasi

- [x] Go module 1.23 dan HTTP server dasar.
- [x] Health/readiness endpoint.
- [x] PostgreSQL schema: admin users, sessions, tour packages, audit events.
- [x] Admin login/session/logout dan bcrypt password hash.
- [x] Token sesi acak disimpan sebagai hash; cookie sesi HttpOnly.
- [x] CSRF untuk request mutasi dan CORS origin eksplisit.
- [x] CRUD paket dasar dan endpoint publik hanya untuk status published.
- [x] Validasi dasar nama, slug, status, JSON, dan batas ukuran payload.
- [x] Seed Bedugul idempotent dalam status draft.
- [x] PostgreSQL integration test untuk migration dan seed.
- [x] Dockerfile multi-stage dan Compose dengan named volume.
- [x] CI backend: PostgreSQL integration, Go race tests, vet, build, Docker image build.

### Audit/penyempurnaan wajib sebelum disebut production-ready

- [x] Tambahkan migration ledger/versioning, urutan SQL, transaksi, dan advisory lock; fresh install + reapply idempotence lulus CI.
- [x] Uji upgrade database lama yang sudah memiliki schema 001 tetapi belum memiliki migration ledger; isolated PostgreSQL schema berhasil diadopsi, migration 001–003 tercatat, dan reapply idempotent pada backend CI run `51599312525`.
- [~] Audit transaction boundary, error handling, context timeout, koneksi DB, dan graceful shutdown: mutasi paket dan audit sudah transaksional serta diuji rollback; context timeout per-handler, pool tuning, dan uji shutdown masih perlu dituntaskan.
- [x] Tambahkan rate limiting/brute-force protection untuk login: 5 kegagalan per IP dan per username dalam 15 menit, blokir 15 menit, HTTP 429 + Retry-After; PostgreSQL integration dan unit tests lulus pada backend CI run `51598757116`.
- [x] Cleanup sesi kedaluwarsa saat startup dan setiap jam; cleanup bucket rate-limit usang juga diuji pada backend CI run `51598757116`.
- [~] Audit cookie flags, CSRF, CORS, konfigurasi trusted proxy, dan deployment di balik reverse proxy HTTPS; `TRUST_PROXY_HEADERS` default false dan hanya diaktifkan setelah reverse proxy dipercaya dikonfigurasi.
- [x] Perketat JSON decoder agar hanya menerima satu dokumen JSON; trailing JSON/garbage dan unknown fields ditolak. Test backend lulus pada run `51564264400`.
- [ ] Audit validasi data paket secara mendalam: nested price, itinerary, FAQ, SEO, image URL, panjang field, status, dan slug.
- [ ] Pastikan perubahan status publish/unpublish eksplisit dan tercatat; jangan sampai edit konten tanpa sengaja mengubah status.
- [x] Mutasi paket create/update/archive dan audit event berada dalam satu transaksi; kegagalan insert audit membatalkan perubahan paket. PostgreSQL integration test menguji rollback create/update/archive pada backend CI run `51598757116`.
- [~] Test HTTP handler/integration: login 429 + Retry-After dan CRUD paket dengan audit atomik sudah diuji; session, CSRF, slug duplikat, publish, dan akses publik masih perlu cakupan tambahan.
- [ ] Tambahkan pagination/filter/sorting server-side untuk daftar paket.
- [ ] Tambahkan version/concurrency control agar edit bersamaan tidak saling menimpa.
- [ ] Dokumentasikan semua environment variable dan validasi konfigurasi saat startup.
- [ ] Sediakan endpoint/alat bootstrap admin yang aman; jangan mengandalkan password default atau seed rahasia.

### Domain komersial, armada, dan ketersediaan (fondasi database baru)

- [x] Tetapkan taksonomi: Sewa Mobil, transfer bandara/pelabuhan/antarkota, Private Tour, One Day Tour, dan Multi-Day Tour (Paket Wisata Multi-Hari).
- [x] Pisahkan master model kendaraan dari unit fisik yang benar-benar dimiliki/tersedia.
- [x] Tetapkan satu relasi kompatibilitas produk ke model armada untuk semua jenis layanan.
- [x] Tambahkan migration untuk katalog produk, model/unit armada, booking, alokasi unit, blok operasional, rate harga, promosi, dan penawaran homepage; PostgreSQL integration CI lulus.
- [x] Migration runner berurutan dengan schema ledger, transaksi, dan advisory lock; integration CI lulus.
- [ ] Sinkronkan `tour_packages` dengan `catalog_products` secara transaksional pada create/update/archive dan seed Bedugul.
- [ ] Implementasikan CRUD API model kendaraan, unit fisik, produk, kompatibilitas, dan blok kalender.
- [ ] Implementasikan availability service berdasarkan tanggal+jam, kapasitas, kompatibilitas, blok unit, alokasi, dan konfirmasi mitra.
- [ ] Pastikan inquiry tidak memblokir unit; held/confirmed memblokir; cancellation/release mengosongkan alokasi.
- [ ] Implementasikan proses pelepasan hold kedaluwarsa dan pemulihan alokasi secara aman.
- [ ] Gunakan transaksi dan constraint database untuk mencegah double booking pada unit yang sama.
- [ ] Implementasikan API booking dan assignment kendaraan untuk seluruh jenis layanan.
- [ ] Implementasikan rate harga dengan satuan per kendaraan/orang/hari/trip/paket dan periode berlaku.
- [ ] Implementasikan promo harga terpisah dari penempatan homepage; backend mengembalikan rincian harga dasar/diskon/total.
- [ ] Implementasikan homepage offers: produk target, urutan carousel, copy override, jadwal, status, dan promo opsional.
- [ ] Hubungkan seluruh halaman publik ke satu availability/pricing/product API; hapus kalender perkiraan dan duplikasi data.
- [ ] Uji konflik dua booking pada satu unit, batas interval, booking multi-hari, unit maintenance, mitra belum konfirmasi, dan pergantian zona waktu Bali.
- [ ] Input daftar model dari Master Armada hanya setelah validasi; jangan membuat unit fisik dummy atau menandai semua model aktif.


## P2 — Dashboard admin API (prioritas kerja berikutnya)

- [x] Adapter API untuk login, cek sesi, logout, list/create/update/archive paket, dan ekspor data.
- [x] API mode diaktifkan dari konfigurasi yang disajikan Go; preview statis tidak mengaktifkannya.
- [x] Mode API tidak menjalankan script localStorage lama.
- [ ] Uji login/logout/session expiry dan pesan error dari browser.
- [ ] Uji create/edit/reopen/refresh/archive terhadap PostgreSQL pada integration/browser environment.
- [ ] Perbaiki teks dan status warisan di HTML dashboard agar tidak lagi menyebut localStorage pada server mode.
- [ ] Tambahkan pemilihan status draft/review/published dengan konfirmasi dan aturan validasi publikasi.
- [ ] Pastikan edit paket published tidak otomatis menurunkan status tanpa tindakan yang jelas.
- [ ] Perbaiki filter status agar semua status yang tersedia bisa dicari.
- [ ] Tambahkan unsaved-changes guard dan indikator simpan yang akurat.
- [ ] Pastikan backup export berisi data lengkap dari server; beri label waktu dan versi format.
- [ ] Implementasikan import/migrasi backup JSON dengan validasi, preview konflik slug, dry-run, dan transaksi; jangan aktifkan tombol sebelum aman.
- [ ] Uji responsif 360/390/430px dan perangkat Android yang tersedia.
- [ ] Pastikan navigasi, tombol, form, toast, dan aksesibilitas keyboard/screen reader bekerja.

## P3 — Data paket dan template publik
### Bali Activity catalogue
- [x] Consolidate activity and experience discovery into one canonical `/things-to-do-bali.html` catalogue; legacy `/bali-activity/` and `/bali-adventure-activities.html` routes redirect to it.
- [x] Add unified category discovery, activity/experience search, and area-based browsing in the canonical catalogue.
- [x] Consolidate overlapping experience groups into shared parent categories; keep destinations/places separate from activity categories.
- [x] Improve catalogue card visual quality: readable mobile typography, balanced image/text ratio, spacing, and tablet behavior; Playwright passed at 320/360/390/768/1440px.
- [x] Set Things to Do card location pin and label to a consistent 10px size; added explicit `.td-card-location` styles so the location metadata cannot inherit oversized default typography.
- [x] Refine 14 watersport detail pages on the shared Banana Boat master: readable body copy, two-column mobile facts, swipe gallery, related cards, and tablet layout; Playwright passed at 320/360/390/768/1440px.
- [x] GitHub Pages deployment run `51588748465` completed successfully with the responsive revision.
- [ ] Verify external photo URL reliability and complete physical Android/Vivo visual approval.
- [~] Audit and validate activity-to-location relationships across the complete catalogue; do not claim availability without verification.


- [x] Tetapkan jenis produk One Day Tour dan Multi-Day Tour pada fondasi katalog; detail schema konten dan integrasi renderer masih terbuka.
- [ ] Audit pemetaan data Bedugul dari HTML master ke seed; jangan mengubah desain.
- [ ] Konfirmasi harga dan isi paket Bedugul sebelum publikasi.
- [ ] Buat editor dan validasi field lengkap: foto/alt, price options, termasuk/tidak termasuk per harga, itinerary berdasarkan waktu, fasilitas, FAQ, SEO.
- [ ] Implementasikan preview privat/noindex dan workflow draft → review → publish → unpublish/archive.
- [ ] Buat strategi renderer/API atau static build/export yang ramah SEO.
- [ ] Hubungkan data published ke katalog dan halaman detail publik tanpa mengubah URL atau master UI.
- [ ] Buat fixture paket kedua untuk membuktikan template reusable; jangan dipublikasikan.
- [ ] Tentukan migrasi dan sinkronisasi data paket ke katalog komersial bersama tanpa menggandakan source of truth.
- [ ] Regression test Bedugul dan paket kedua pada mobile/desktop.
- [x] Validasi ulang regresi tab hari terakhir paket 8 hari; run `51565602914` lulus untuk paket 8D7N, 9D8N, dan 10D9N pada 390px. Kegagalan sebelumnya tidak terulang.

## P4 — Media Library

- [x] Kontrak Media Library terdokumentasi di `MEDIA-LIBRARY-CONTRACT.md`.
- [ ] Model/schema media dan migration PostgreSQL.
- [ ] API upload/list/detail/update/delete dengan auth dan batas akses.
- [ ] Storage adapter persisten; jangan simpan file hanya pada disk sementara container.
- [ ] Validasi MIME berdasarkan isi file, ukuran, dimensi, nama file, dan proteksi upload.
- [ ] Hapus EXIF GPS; buat varian responsive WebP/AVIF/fallback.
- [ ] Media picker dashboard untuk hero, galeri, itinerary, kartu, dan artikel.
- [ ] Renderer `srcset`, `sizes`, intrinsic dimensions, lazy/eager loading.
- [ ] Backup dan restore file media beserta relasi/metadata.

## P5 — Blog CMS

- [ ] Audit dan tetapkan master template artikel setelah persetujuan Mas Bagus.
- [ ] Schema artikel, kategori, label, author, tanggal, internal links, SEO, dan fact-check notes.
- [ ] CRUD artikel dan workflow draft/review/publish/archive.
- [ ] Editor konten aman (sanitasi HTML/rich text dan proteksi XSS).
- [ ] Preview privat/noindex.
- [ ] Katalog blog, route artikel, canonical, sitemap, schema, dan internal linking.
- [ ] Uji satu artikel dari dashboard hingga tampil publik.

## P6 — Backup, security, dan operasi

- [ ] Script backup PostgreSQL konsisten (custom format) dengan enkripsi dan retensi.
- [ ] Backup disimpan di lokasi terpisah dari VPS/database.
- [ ] Script restore dan verifikasi checksum; lakukan restore drill terukur.
- [ ] Dokumentasikan RPO/RTO, rotasi secret, akses admin, dan prosedur insiden.
- [ ] Audit XSS, CSRF, SQL injection, brute force, session fixation, upload abuse, IDOR, secret leakage, dan dependency vulnerabilities.
- [ ] Logging terstruktur tanpa password/token/PII; audit event untuk aksi admin.
- [ ] Monitoring health, error, disk, database, backup, TLS expiry.
- [ ] SOP operasional admin dan SOP perubahan template.

## P7 — Fase transisi gratis dan aktivasi produksi

### Fase transisi (dikerjakan sebelum VPS)
- [ ] Verifikasi layanan PostgreSQL gratis yang bisa dikelola langsung melalui konektor; pastikan kuota, kebijakan pause/retensi, koneksi Go, backup, ekspor, dan pemulihan.
- [ ] Deploy backend Go ke Render Free melalui workflow/repository; jangan menganggap GitHub Pages sebagai backend.
- [ ] Hubungkan backend ke PostgreSQL transisi melalui secret environment; jangan commit credential.
- [ ] Jalankan migration, health/readiness check, dan integration test terhadap database transisi.
- [ ] Uji CRUD dashboard dari browser/HP menggunakan data uji; dokumentasikan keterbatasan cold start, kuota, dan retensi.
- [ ] Siapkan backup PostgreSQL standar dan uji restore ke database terpisah sebelum data penting dimasukkan.

### Aktivasi produksi (menunggu dana dan VPS)
- [!] VPS Hostinger belum dimiliki; target pembelian diharapkan sekitar satu bulan jika dana tersedia, bukan tenggat pasti. Jangan provision resource berbayar tanpa persetujuan.
- [ ] Pilih paket VPS dan sistem operasi setelah biaya disetujui.
- [ ] Migrasikan backend Go dan PostgreSQL dari lingkungan transisi ke VPS Hostinger; pertahankan schema/migrations dan konfigurasi aplikasi yang sama.
- [ ] Konfigurasi firewall, SSH key, user non-root, update OS, Docker, reverse proxy, HTTPS.
- [ ] Siapkan PostgreSQL, role minimum, secret environment, dan backup off-server.
- [ ] Deploy Go API + dashboard pada origin yang sama.
- [ ] Jalankan migration dan verifikasi /healthz + /readyz.
- [ ] Uji login, CRUD, refresh, akses lintas perangkat, dan restore dari HP.
- [ ] Migrasikan data Bedugul/backup yang disetujui dengan dry-run dan verifikasi jumlah.
- [ ] Hubungkan frontend publik; uji SEO, URL, redirects, canonical, sitemap, robots, dan cache.
- [ ] Cutover hanya setelah persetujuan Mas Bagus dan seluruh acceptance test lulus.

## Audit tautan keluar

- [x] Menghapus tautan ke Google Maps, Maps Gallery, Indonesia Travel, halaman sumber foto Wikimedia, dan halaman lisensi eksternal dari UI publik.
- [x] Menghapus metadata sourceUrl kompetitor dari data paket 5–10 hari.
- [x] Menjaga CTA booking/berbagi WhatsApp; bukan link katalog/halaman website pihak lain.
- [x] Menambahkan guard scripts/no-external-links.mjs ke CI; hasil workflow terbaru masih menunggu.
- [ ] Verifikasi hasil guard CI, crawl tautan setelah deployment, dan pastikan tidak ada external anchor baru.

## Bukti terbaru yang sudah tercatat

- Backend CI run `51562824652`: success; PostgreSQL integration, Go race tests, vet, build, dan Docker image build lulus.
- Backend CI run `51564264400`: success; test strict JSON tambahan, Go race tests, vet, build, dan Docker image build lulus.
- Backend CI run `51565602890`: success; PostgreSQL migration 001+002, idempotence, catalog/pricing/promotion/homepage offer, alokasi armada, dan penolakan double booking lulus; Go race tests, vet, build, dan Docker build juga lulus.
- GitHub Pages deployment run `51562996656`: success untuk website statis/dokumen saja, **bukan** deployment Go API.
- Backend CI run `51564264400`: success.
- Source validation run `51565602914`: shared shell/footer (58 halaman), Admin Bedugul edit flow, Things To Do, dan mobile smoke tests 3D2N serta 4D3N–10D9N lulus. Workflow tetap failure pada audit global HTML/CSS karena noindex/sitemap, inline styles/scripts, dan referensi merek pra-launch yang tercatat di progress log.
- SEO Monitor run `51564264369`: failure pada temuan site-wide yang dirinci di `PROGRESS-LOG.md`.
- Website validation run `51562996746`: catatan historis lama, telah digantikan oleh hasil run `51565602914`.
- Commit terakhir yang diperiksa saat pembaruan dokumen: `38b8b5d4c276079a998f905c4f90b85012b36fa8`.

## Aturan pembaruan

1. Periksa repository dan dokumen terbaru sebelum mengubah kode.
2. Jangan tandai item selesai hanya karena file sudah dibuat.
3. Catat bukti test, workflow run, commit, dan batasan tepat di `PROGRESS-LOG.md`.
4. Jika item tidak relevan lagi, pindahkan ke catatan keputusan/arsip dengan alasan; jangan diam-diam menghapus riwayat.
5. Checklist ini hanya berisi pekerjaan aktif. Detail kronologi jangan ditempel berulang di sini.
\n## Update 24 Desember 2026 — infrastruktur transisi dan regresi\n\n- [x] Project Neon Free dibuat: `shiny-shape-01435072`, PostgreSQL 17, `aws-ap-southeast-1`, database `bali_trans`, branch `production`; belum ada data operasional.\n- [!] Render Blueprint sudah dibuat, tetapi planning berhenti pada `need_payment_info`; tidak ada resource Render yang dibuat.\n- [x] Go backend CI run `51614800592` success pada commit `edb150aa2179cc4582a6cbd6100d51e6ef87407f`.\n- [!] Website validation run `51614800591` gagal pada test pencarian Things To Do di viewport 320px untuk query “Belajar surfing”; perbaiki perilaku pencarian atau ekspektasi test berdasarkan spesifikasi yang benar, lalu jalankan ulang keseluruhan workflow.\n- [ ] Jalankan migrasi database dan uji endpoint setelah Render service dapat dibuat dan secret bootstrap admin tersedia.\n- [ ] Uji backup/restore, retensi, dan migrasi ke VPS sebelum menyimpan data bisnis penting.\n

## Koreksi Render — 25 Desember 2026

- [x] Gunakan workspace yang sudah ada: `Bali bagus` (ID `tea-datu1atg1s2s73aogpog`); tidak perlu workspace baru.
- [x] Nama workspace tidak perlu diubah agar resource dapat dipakai untuk Bali Trans. Jangan hapus workspace/aset lama.
- [!] Pembuatan `bali-trans-api` dari repository Bali Trans pada workspace tersebut kembali ditolak HTTP 402 oleh Render sebelum service dibuat.
- [ ] Selesaikan blokir provisioning Render tanpa menambah resource berbayar atau meminta pengguna memasukkan kartu.
- [ ] Setelah service dapat dibuat, isi secret database dan kredensial admin, lalu deploy dan verifikasi health/readiness serta alur CMS.


## Alternatif hosting

- [x] Evaluasi awal Railway Free: tanpa kartu, $5 kredit penggunaan per bulan, container tidur saat idle, service berhenti bila kredit habis.
- [x] Hubungkan Railway ke ChatGPT; akun dan workspace berhasil dibaca, project `Bali Trans` berhasil dibuat.
- [!] Railway belum mendapat akses baca ke repository GitHub `baguskristiansianturi/bali-trans`; pembuatan service `bali-trans-api` ditolak sebelum service/deployment dibuat. Berikan akses repository ke GitHub App Railway, lalu ulangi pembuatan service pada Free plan saja; tetap gunakan Neon bali_trans.
- [ ] Uji cold start, /healthz, /readyz, login, CRUD, dan persistensi.
- [!] Render belum berhasil membuat service karena HTTP 402; tidak ada deployment.


## Update 25 Desember 2026 — Railway

- [x] Railway terhubung dan aktif melalui ChatGPT.
- [x] Workspace personal terdeteksi: `Bagus Kristian Sianturi's Projects`.
- [x] Project `Bali Trans` dan environment `production` berhasil dibuat (project ID `1d7ff409-60f4-4be7-8730-88aa6e89137a`).
- [!] Railway belum dapat membaca repo GitHub `baguskristiansianturi/bali-trans`; create service ditolak sebelum service/deployment tercipta.
- [ ] Berikan akses repo tersebut ke GitHub App Railway melalui pengaturan instalasi GitHub App.
- [ ] Buat service `bali-trans-api` dari branch `main`, Dockerfile `backend/Dockerfile`, Docker context root.
- [ ] Konfigurasikan DATABASE_URL Neon dan kredensial admin melalui secret manager Railway; jangan masukkan secret ke Git.
- [ ] Deploy dan uji /healthz, /readyz, login, CSRF, CRUD, serta persistensi database.


## P1 — Setup Railway (25 Desember 2026)

- [x] Railway project dan environment `production` dibuat pada workspace yang terhubung.
- [x] Source GitHub `baguskristiansianturi/bali-trans` branch `main` terhubung ke service `bali-trans-api`.
- [x] Service diarahkan ke Dockerfile `backend/Dockerfile`, healthcheck `/healthz`, region Singapore, restart policy ON_FAILURE, dan domain Railway.
- [x] Secret variables database dan bootstrap admin dipasang di Railway (nilai tidak dicatat di GitHub).
- [!] Build image belum berhasil: dua deployment gagal di `BUILD_IMAGE`; deployment setelah penambahan `RAILWAY_DOCKERFILE_PATH=backend/Dockerfile` juga gagal menurut verifier. Build logs dari konektor kosong dan diagnosis belum menunjukkan penyebab spesifik.
- [!] Verifikasi `/healthz` dan `/readyz` gagal sebelum aplikasi live. Jangan tandai backend aktif.
- [!] Neon `bali-trans-postgres` / database `bali_trans` masih kosong, migration belum berjalan.
- [x] Pemeriksaan billing Railway: plan trial/free allowance, penggunaan $0, proyeksi $0, kredit $5; tidak ada upgrade/pembayaran yang diaktifkan.
- [ ] Baca log build lengkap / tentukan akar masalah Docker build context, lalu perbaiki satu kali berdasarkan bukti.
- [ ] Setelah deployment sukses, verifikasi health/readiness, schema migration, admin bootstrap, login/CSRF, CRUD paket, dan persistensi.
- [ ] Jangan bagikan kredensial admin sampai API benar-benar live dan lulus tes.
