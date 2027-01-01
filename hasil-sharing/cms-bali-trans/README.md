# Pengembangan Bali Trans

> **Status terbaru — 26 Desember 2026.** Backend Go live di Railway Free dan terhubung ke PostgreSQL Neon Free. Ini lingkungan transisi untuk uji/non-kritis, bukan hosting produksi final. Target produksi tetap Hostinger VPS setelah dana tersedia.

- API: [https://bali-trans-api-production.up.railway.app](https://bali-trans-api-production.up.railway.app)
- Admin CMS server: [https://bali-trans-api-production.up.railway.app/admin/](https://bali-trans-api-production.up.railway.app/admin/). Jalur `/admin/` pada GitHub Pages diarahkan ke CMS server; jangan gunakan workspace localStorage sebagai penyimpanan operasional.
- Deployment aktif: `c8061007-1ede-4dc2-9738-eb1512ac13e3` — SUCCESS, Singapore; commit `d1e30dc1be078e2c1417daf86ce87d51f484394c`.
- Frontend GitHub Pages: deploy run `51663263059` (run #4328) SUCCESS pada commit `d1e30dc1be078e2c1417daf86ce87d51f484394c`. Halaman Bedugul dan kartu One Day Tour memakai data published dari CMS; /admin/ diarahkan ke CMS server.
- Verifier deployment aktif: `/readyz` HTTP 200 (`cc054bb6-dfc5-4d6d-b3d7-fa9259e9702f`), halaman login CMS tampil (`c6094018-df37-4426-b6f9-48fcb17f74d7`), public packages API HTTP 200 (`81ddfe8f-20b4-433d-bbf4-186b3f1be0cd`), dan CORS publik + isolasi draft lulus (`12ab1b5a-81f2-4371-bf20-017138baa3d8`).
- CRM admin UI kini memiliki workspace server-backed untuk pelanggan dan prospek; deployment Railway `e9fee5ec-76fa-4a18-a511-ebc5ddf68896` SUCCESS, JavaScript syntax check PASS. Uji browser terautentikasi khusus CRM masih pending; jangan menyebut seluruh CRM selesai.
- Booking, Fleet, Pricing & Availability LIVE di API dan admin UI: inquiry, status/history, server price quote, promo campaign/target/usage, model/unit armada, cek ketersediaan, transactional hold/allocation, release hold, dan pelepasan alokasi saat booking dibatalkan/selesai. Railway verifier `30739bda-5ee4-4fe2-ac22-331da6a6c078` VERIFIED. Backend CI #137 (`51662026211`) PASS; source validation #4440 (`51663263033`) PASS.
- **Status publikasi Bedugul:** `bedugul-tour-bali` sekarang `published` di database Neon. `GET /api/v1/packages/bedugul-tour-bali` HTTP 200; `GET /api/v1/packages` HTTP 200 dan memuat Bedugul. Dua rate aktif (Rp690.000/mobil; Rp490.000/orang), lima itinerary, enam FAQ, SEO index/follow. Rate kanonis diselaraskan ke harga yang sudah tampil di halaman publik; audit event align_rate_to_published_price tercatat. Railway verifiers `3317770b-e9c2-4297-b723-9f07662f7f77`, `cc0f1611-c138-46dc-bf2e-4cfa39012550`, `ec912e49-d7e5-417d-a1c4-4acc3148e1d4` VERIFIED.
- Sinkronisasi publish/unpublish/archive dari legacy package API ke canonical catalog (produk, rate, SEO robots) telah diuji dengan PostgreSQL integration test; backend CI run `51653790178` (run #85) SUCCESS.
- Neon: project `shiny-shape-01435072`, branch `br-green-tooth-bi818n8m`, database `bali_trans`; 6 migrations, 52 public application tables, 1 active admin, Bedugul published. Booking records dan physical fleet units masih kosong; jangan mengarang data unit/kendaraan atau transaksi.
- Backend CI run #137 (`51662026211`) PASS: PostgreSQL integration tests untuk booking, diskon promo dan pemakaian kuota, fleet availability, allocation hold/release, cancellation cleanup, Go race/coverage, vet, API build, OpenAPI YAML, dan Docker production image.
- Source validation run #4440 (`51663263033`) SUCCESS: authenticated admin smoke (booking, fleet, pricing, promo, availability, allocation/hold release), Bedugul 360/390/430px, One Day Tour 390px, Things To Do responsive search, shared shell/footer, route/asset checks, dan outbound-link policy lulus.
- Billing Railway saat pemeriksaan tetap pada lingkungan Free/trial; jangan menyimpan data pelanggan/transaksi penting sebelum hosting produksi, backup off-server, dan uji restore selesai.

> **Dokumen induk proyek.** Baca dokumen ini dan `CHECKLIST.md` sebelum melanjutkan pekerjaan pada chat baru. Judul pekerjaan lintas percakapan: **Pengembangan Bali Trans**.

- Repository: `baguskristiansianturi/bali-trans`
- Branch kerja: `main`
- Folder sharing: `hasil-sharing/cms-bali-trans/`
- Status snapshot: 26 Desember 2026
- Baseline audit kode sebelum hardening JSON: `38b8b5d4c276079a998f905c4f90b85012b36fa8`
- Keputusan hosting produksi: Hostinger VPS ketika dana tersedia; VPS belum dimiliki atau diprovisikan.
- Fase transisi sebelum VPS: backend Go di Railway Free dan PostgreSQL eksternal Neon Free (Singapore), hanya untuk uji/non-kritis. Hostinger VPS tetap target produksi saat dana tersedia.
- Backend: Go 1.23; database: PostgreSQL; **tidak menggunakan Supabase kecuali ada keputusan baru dari Mas Bagus**.
- Target waktu pembelian hosting: diharapkan sekitar satu bulan jika dana tersedia; ini perkiraan/harapan, bukan tenggat atau janji.


- **Master backend-first system blueprint:** `MASTER-BACKEND-FOUNDATION.md` menetapkan denah seluruh domain perusahaan pariwisata, modular monolith, API-first, urutan backend sebelum frontend, standar data/keuangan, dan kriteria selesai. `PLATFORM-CAPABILITY-REGISTER.md` mencatat bukti kemampuan/batas hosting yang diuji.
- **Arah kerja aktif:** backend business foundation didahulukan. Frontend tidak didesain ulang atau diintegrasikan ke API domain baru sebelum kontrak OpenAPI, layanan domain, migrasi, dan PostgreSQL integration tests untuk slice tersebut lulus. Kewenangan staf/approval rinci ditunda sesuai arahan pengguna.

## 1. Tujuan

Membangun CMS Bali Trans yang benar-benar operasional untuk mengelola paket wisata dan artikel: draft, review, preview, publikasi, harga, itinerary, foto/media, FAQ, SEO, audit perubahan, backup, dan integrasi ke frontend publik.

Targetnya bukan demo. Dashboard harus menyimpan ke database server yang sama, dapat dipakai dari HP Android, dan tidak mengharuskan pembuatan HTML/CSS baru untuk setiap konten.

## 2. Keputusan yang tidak boleh berubah tanpa persetujuan

1. Pertahankan website Bali Trans dan URL publik yang sudah ada. Jangan melakukan redesign atau refactor frontend yang tidak diminta.
2. **Bedugul Bali Tour adalah master template** keluarga Bali One Day Tour. Gunakan kembali desain dan komponen yang sudah disetujui.
3. Backend memakai Go dan database PostgreSQL. Fase transisi aktif memakai Railway Free untuk Go API dan Neon Free Singapore untuk PostgreSQL; keduanya hanya untuk pengembangan/uji non-kritis. Hosting produksi tetap direncanakan Hostinger VPS setelah dana tersedia.
4. Dashboard harus mobile-first dan nyaman dari HP.
5. Konten dipisahkan dari markup, CSS, dan template. Editor mengubah data; template/layout dikendalikan kode.
6. Jangan membuat data bisnis produksi bergantung pada localStorage atau disk sementara. Database gratis hanya boleh dipakai sebagai lingkungan transisi/pengembangan dengan data uji atau konten non-kritis, backup/ekspor teratur, dan rencana migrasi yang diuji; jangan menganggapnya sebagai penyimpanan produksi permanen.
7. Jangan membuat atau mengaktifkan resource berbayar tanpa persetujuan eksplisit.
8. Jangan mengklaim backend/CMS live hanya karena CI atau GitHub Pages deployment sukses.
9. Harga seed Bedugul adalah fixture draft, bukan harga komersial terverifikasi.
10. Rahasia, password, token, data pelanggan, dan draft privat tidak boleh masuk repository publik.

## 3. Arsitektur dan status aktual

### Sudah ada di repository

- `backend/`: Go 1.23 HTTP API.
- `render.yaml` disimpan sebagai konfigurasi historis/alternatif; Render Free ditolak pada akun ini dengan HTTP 402 dan tidak menjadi jalur hosting aktif. Jalur transisi yang aktif adalah Railway Free + Neon Free.
- PostgreSQL schema untuk admin, session, tour packages, dan audit events.
- Migration `002_commerce_fleet_availability.sql` menambahkan fondasi model armada, unit fisik, katalog produk lintas layanan, booking/alokasi, harga, promosi, dan penawaran homepage. Migration runner kini dirancang memakai ledger, urutan SQL, transaksi, dan advisory lock; migration runner menggunakan ledger, transaksi, dan advisory lock; CI run `51565602890` berhasil.
- Endpoint health/readiness, login/logout/session, CRUD paket admin, dan read-only paket published.
- Password bcrypt, session token acak tersimpan sebagai hash, cookie HttpOnly, CSRF untuk mutasi, CORS allow-origin eksplisit, dan security headers dasar.
- Seed Bedugul berstatus draft dan idempotent.
- Dashboard memiliki adapter `admin/api-admin.js` untuk mode API; Go menyajikan konfigurasi API mode pada origin yang sama.
- Dockerfile dan `backend/docker-compose.yml` dengan named PostgreSQL volume.
- CI backend menjalankan PostgreSQL integration test, Go race tests, vet, build, dan Docker image build.

### Belum tersedia / belum boleh dianggap selesai

- Database PostgreSQL eksternal Neon sudah diprovisikan (PostgreSQL 17, Singapore, database `bali_trans`, branch `production`), tetapi schema migration belum dijalankan dan belum ada data operasional.
- Render tidak dipakai untuk deployment karena provisioning Free ditolak HTTP 402. Railway sekarang memiliki project, service, deployment aktif, dan domain publik; status terkini ada di bagian akhir dokumen.
- Belum ada akun admin produksi, domain/HTTPS, reverse proxy, firewall, atau secret production.
- Belum ada backup PostgreSQL off-server terjadwal dan restore drill yang terbukti.
- CRUD API/dashboard untuk master model/unit armada, availability, booking, harga, promo, dan homepage offers belum tersedia.
- Belum ada data unit armada fisik yang terverifikasi; daftar pada Master Armada adalah model/kandidat, bukan jumlah kendaraan aktif.
- Belum ada uji end-to-end dashboard dari HP ke database server aktif.
- Dashboard API adapter sudah ada di kode, tetapi alur UI dan workflow produk masih perlu audit/pengujian browser menyeluruh. HTML dashboard masih memuat beberapa teks warisan yang menyebut mode lokal.
- Import data lama ke database belum tersedia; tombol import dinonaktifkan pada mode API sampai migrasi aman dibuat.
- Frontend publik belum membaca data paket dari API/static build.
- Blog CMS dan Media Library belum diimplementasikan.

**GitHub Pages hanya menjalankan website statis.** Admin GitHub Pages adalah preview/legacy lokal, bukan CMS server dan bukan tempat menyimpan data bisnis permanen.


## Keputusan taksonomi Things to Do dan Aktivitas & Pengalaman

- `/things-to-do-bali.html` adalah portal Things to Do yang luas: destinasi/tempat menarik, atraksi, alam, rekreasi, dan hal seru. Search mencakup destinasi dan pengalaman. Kuliner dikecualikan.
- `/bali-activity/` adalah katalog mandiri Aktivitas & Pengalaman, khusus kegiatan yang dilakukan wisatawan. Memiliki canonical, metadata, desain, dan konten sendiri; bukan redirect ke Things to Do.
- Kuliner, restoran, food tour, kelas memasak, dan pengalaman bersantap berada di jalur terpisah, bukan kategori pada kedua katalog.
- Header dan footer harus menampilkan kedua tautan secara terpisah. Kedua halaman boleh saling menautkan secara internal, tetapi tidak boleh saling redirect atau canonical silang.
- Sumber kebenaran: `MASTER/01-DATA/ACTIVITY-EXPERIENCE-MASTER.md`.

## 4. Dokumen proyek dan kegunaannya

| Dokumen | Fungsi |
|---|---|
| `README.md` | Indeks, keputusan permanen, arsitektur, status aktual, aturan handoff |
| `CHECKLIST.md` | Satu-satunya checklist kerja aktif; status dan urutan prioritas |
| `PROGRESS-LOG.md` | Riwayat commit, workflow, keputusan implementasi, dan bukti terdahulu |
| `GITHUB-PAGES-WORKSPACE.md` | Batasan dan status dashboard GitHub Pages legacy/preview |
| `BEDUGUL-SEO-AUDIT.md` | Audit metadata/structured data dan pekerjaan SEO master Bedugul |
| `MEDIA-LIBRARY-CONTRACT.md` | Kontrak data, upload, storage, varian gambar, keamanan, renderer |
| `COMMERCE-INVENTORY-ARCHITECTURE.md` | Kontrak katalog produk, armada, availability, booking, harga, promo, dan penawaran homepage |
| `../../ARCHITECTURE.md`, `../../AGENT-OPERATIONS.md`, `../../HANDOFF.md`, `../../TEMPLATE-REGISTRY.md`, `../../docs/architecture/REPOSITORY_MAP.md` | Arsitektur dan aturan operasi repository utama; periksa sebelum menyentuh bagian terkait |

## 5. Cara kerja wajib untuk setiap chat baru

1. Periksa branch dan commit terbaru di GitHub. Jangan mengandalkan ringkasan chat lama.
2. Baca dokumen ini, `CHECKLIST.md`, dan dokumen spesifik modul yang disentuh.
3. Periksa file aktual dan workflow terbaru. Jika status bukti lama sudah berubah, perbarui.
4. Mulai dari prioritas tertinggi yang belum selesai. Jangan mengulang pekerjaan yang sudah terverifikasi.
5. Pertahankan master desain Bedugul dan seluruh keputusan produk.
6. Setelah pekerjaan, jalankan test yang relevan; catat commit SHA, run ID, hasil test, keterbatasan, dan langkah berikutnya.
7. Update checklist dan progress log. Tandai `[x]` hanya dengan bukti yang benar-benar lulus.
8. Jangan meminta Mas Bagus mengawasi proses atau mengulang konteks yang sudah terdokumentasi.

## 6. Batas pekerjaan sebelum VPS tersedia

Fondasi Go API sekarang live pada Railway Free dan terhubung ke Neon PostgreSQL. Migrasi schema 001–003 sudah dijalankan, bootstrap admin aktif, dan draft Bedugul Tour Bali sudah tersimpan. Lingkungan ini tetap transisi/non-kritis; jangan simpan transaksi atau data pelanggan produksi sebelum backup off-server, pemulihan, batas Free, dan cutover ke Hostinger VPS diselesaikan.



## Status infrastruktur transisi — diperbarui 24 Desember 2026

- Neon organization Free sudah terhubung melalui konektor. Project PostgreSQL **bali-trans-postgres** berada di Singapore, PostgreSQL 17, database `bali_trans`, branch `production`. Tiga migrasi (`001_init.sql` hingga `003_auth_rate_limits.sql`) sudah tercatat; 19 tabel aplikasi tersedia, satu admin aktif, dan satu draft Bedugul Tour Bali tersimpan. History retention akun tetap 6 jam.
- Neon membatasi konfigurasi suspend timeout pada akun ini; konfigurasi bawaan akun dipakai. Jangan mengasumsikan compute dapat diatur ke suspend 5 menit.
- Connection string berhasil diambil untuk konfigurasi server; rahasia tidak dicatat di repository, dokumen, atau log publik.
- Render workspace yang terhubung saat audit 25 Desember 2026 hanya satu: `Bali bagus` (type `team`). Workspace ini berasal dari proyek lama Bagusin, bukan workspace yang ditujukan untuk Bali Trans. Jangan gunakan workspace ini untuk deployment Bali Trans tanpa persetujuan baru. Repository dan sumber deploy yang dituju sudah benar-benar `baguskristiansianturi/bali-trans`, branch `main`; nama service yang diminta `bali-trans-api`. `list_services` pada workspace tersebut mengembalikan daftar kosong. Blueprint `exs-dcmjljeq1p3s73dh19bg` gagal planning dengan `need_payment_info`. Percobaan ulang pembuatan Web Service langsung pada 25 Desember 2026 dengan `workspaceId` eksplisit `tea-datu1atg1s2s73aogpog`, repository `https://github.com/baguskristiansianturi/bali-trans`, branch `main`, Dockerfile `backend/Dockerfile`, service `bali-trans-api`, region Singapore, dan `plan: free` juga ditolak HTTP 402. Percobaan pembuatan Web Service langsung sebelumnya melalui konektor pada 24 Desember 2026 juga ditolak HTTP 402 dengan pesan `Payment information is required to complete this request`, meskipun argumen secara eksplisit menetapkan `plan: free`. Belum ada service dibuat atau deploy dijalankan. Dokumentasi resmi Render menyatakan deployment Free tidak memerlukan pembayaran, sehingga blokir ini tampaknya spesifik pada akun/workspace atau jalur API ini; penyebab pastinya belum dapat dipastikan. Jangan meminta pengguna menambahkan kartu atau memilih paket berbayar.
- Workflow backend pada commit `edb150aa2179cc4582a6cbd6100d51e6ef87407f` lulus (run `51614800592`). Website source validation gagal pada browser smoke test Things To Do 320px: pencarian “Belajar surfing” menghasilkan “Pantai Kuta”, “Berselancar di Pantai Kuta”, “Menikmati Sunset di Kuta”, dan “Bermain di Pantai Kuta”, sementara test mengharapkan kecocokan yang lebih tepat (run `51614800591`). Langkah tes setelah kegagalan dilewati.
- API Go kini live di Railway pada domain `https://bali-trans-api-production.up.railway.app`; `/healthz` dan `/readyz` sudah terverifikasi HTTP 200. Login form dan konfigurasi API mode produksi sudah terverifikasi, endpoint admin terlindungi (401 tanpa sesi), dan endpoint publik hanya mengembalikan paket published. CMS tahap awal mengelola draft paket; Media Library/upload file, UI publikasi, editor artikel/blog, backup off-server, dan CRUD operasional lainnya masih pekerjaan lanjutan.
- Database Free hanya untuk data uji/non-kritis sampai backup/restore dan batas retensi terbukti; jangan jadikan satu-satunya salinan data pelanggan atau transaksi.


## Keputusan pemisahan workspace Render — 25 Desember 2026

- Mas Bagus menjelaskan bahwa workspace Render `Bali bagus` sebelumnya digunakan untuk percobaan proyek/website Bagusin yang tidak dilanjutkan. Workspace tersebut bukan workspace proyek Bali Trans.
- Keputusan: Bali Trans harus memakai workspace Render baru yang terpisah dan bernama/bertujuan khusus Bali Trans. Jangan membuat service atau Blueprint Bali Trans di workspace `Bali bagus`.
- Konektor Render yang tersedia hanya menyediakan `list_workspaces`; tidak ada tool untuk membuat workspace baru atau menghapus workspace lama. Karena itu, workspace lama belum dihapus dan workspace baru belum dibuat. Tidak ada resource yang diubah/dihapus.
- Pembuatan workspace baru harus dilakukan melalui mekanisme resmi Render yang dapat diakses/diotorisasi; setelah workspace Bali Trans tersedia dan terlihat pada konektor, lanjutkan pembuatan `bali-trans-api` dari repository `baguskristiansianturi/bali-trans`, branch `main`, Dockerfile `backend/Dockerfile`, paket Free, Singapore.
- Jangan menghapus workspace `Bali bagus` sampai dipastikan tidak ada aset Bagusin yang perlu dipertahankan. Penghapusan workspace tidak didukung oleh konektor yang tersedia.


## Koreksi keputusan workspace Render — 25 Desember 2026

Keputusan terbaru Mas Bagus menggantikan keputusan pemisahan workspace sebelumnya: gunakan workspace Render yang sudah tersedia, **Bali bagus** (ID `tea-datu1atg1s2s73aogpog`), untuk deployment Bali Trans. Tidak perlu membuat workspace baru. Nama workspace boleh tetap Bali bagus apabila tidak dapat diganti; identitas proyek ditentukan oleh repository dan resource di dalamnya. Jangan menghapus workspace atau aset lama. Service Bali Trans tetap harus bernama `bali-trans-api` dan bersumber dari repository `baguskristiansianturi/bali-trans`.

Percobaan langsung terbaru pada workspace yang sama, dengan konfigurasi Docker/Free/Singapore dan health check `/healthz`, ditolak Render dengan HTTP 402: `Payment information is required to complete this request`. Service belum tercipta. Ini adalah blokir provisioning Render, bukan alasan untuk membuat workspace lain. Tidak ada biaya atau resource baru.


## Alternatif hosting setelah Render terblokir — 25 Desember 2026

- Evaluasi awal menemukan Railway Free sebagai kandidat paling sesuai: dokumentasi resminya menyatakan $0/bulan, tanpa kartu kredit, kredit penggunaan $5 per bulan, satu project hingga tiga service, dan service container tidur setelah 5–10 menit tanpa aktivitas. Saat kredit habis, service berhenti sampai siklus berikutnya. Karena ada batas penggunaan dan cold start, ini hanya lingkungan transisi; jangan menganggapnya selalu aktif atau cocok untuk transaksi produksi.
- Arsitektur yang direncanakan: deploy Go API dari repository yang sama ke Railway; tetap gunakan PostgreSQL Neon bali_trans yang sudah ada agar tidak memindahkan database. Belum ada koneksi Railway yang terkonfirmasi dan belum ada deployment.
- Koneksi Railway melalui ChatGPT telah aktif pada 25 Desember 2026. Project `Bali Trans` berhasil dibuat di workspace personal. Percobaan membuat service dari GitHub ditolak karena Railway belum dapat membaca repository `baguskristiansianturi/bali-trans` melalui koneksi GitHub akun pengguna. Belum ada service atau deployment. Lihat catatan terbaru di bagian akhir README.
- Google Cloud Run juga punya free tier, tetapi dokumentasi Google mewajibkan Cloud Billing account, sehingga bukan kandidat pertama untuk kebutuhan tanpa kartu/biaya tak disengaja.


## Status Railway — 25 Desember 2026 (pemeriksaan langsung)

- Railway berhasil terhubung dan diotorisasi di ChatGPT; pemeriksaan dependency mengonfirmasi aplikasi Railway terpasang dan aktif.
- Workspace yang terlihat: `Bagus Kristian Sianturi's Projects` (personal). Sebelum tindakan, workspace berisi 0 project.
- Project `Bali Trans` berhasil dibuat dengan environment `production`. Project ID: `1d7ff409-60f4-4be7-8730-88aa6e89137a`; environment ID: `1f56ba6b-58b2-42dd-a04d-a8facc9af975`.
- Percobaan membuat service `bali-trans-api` dari repository `baguskristiansianturi/bali-trans`, branch `main`, gagal sebelum service dibuat. Pesan Railway: tidak dapat membaca repository dengan akun GitHub pengguna; periksa nama repo dan akses GitHub App Railway ke repository.
- Status aktual: project ada; service belum ada; deployment belum dimulai; tidak ada database/service Railway baru dan tidak ada biaya/upgrade yang diminta.
- Langkah berikutnya: berikan akses repository `baguskristiansianturi/bali-trans` kepada GitHub App Railway melalui pengaturan GitHub App installation/repository access. Setelah akses tersedia, buat service dari repo tersebut dengan Dockerfile `backend/Dockerfile` dan context root, lalu konfigurasi secret Neon serta kredensial admin secara aman. Jangan mencatat secret di dokumen.


## Status infrastruktur terkini — 25 Desember 2026

### Railway
- Project: `Bali Trans` — `1d7ff409-60f4-4be7-8730-88aa6e89137a`; environment `production` — `1f56ba6b-58b2-42dd-a04d-a8facc9af975`.
- Service: `bali-trans-api` — `d59a98fc-9d19-4b9f-bea2-73928cef1f3f`; repository `baguskristiansianturi/bali-trans`, branch `main`, Dockerfile `backend/Dockerfile`, Singapore, healthcheck `/healthz`.
- Deployment aktif: `2ddf9deb-8e7b-4bf6-a086-7c3cfeccbb7a`, commit `a48a368fddfe66ab84488a5621bf4172053046a5`, status SUCCESS.
- Domain: `https://bali-trans-api-production.up.railway.app`; admin: `/admin/`.
- Secret environment variables terpasang pada Railway: `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `APP_ENV`, `ADMIN_ORIGIN`, `COOKIE_SECURE`, `SESSION_TTL_HOURS`, `TRUST_PROXY_HEADERS`, `RAILWAY_DOCKERFILE_PATH`. Jangan menyalin nilai rahasia ke repository atau dokumen.

### Penyebab build dan perbaikan
- Akar masalah build: `backend/go.sum` tidak ada di repository; Dockerfile lama hanya menyalin `go.mod` lalu menjalankan `go mod download`. CI sebelumnya menjalankan `go mod tidy` sebelum build sehingga konteks CI dan Railway berbeda.
- Dockerfile diperbaiki untuk menyalin folder backend, menjalankan `go mod tidy`, lalu kompilasi dengan paralelisme terbatas (`GOMAXPROCS=2`, `go build -p=1`). Railway build berhasil.
- Bootstrap admin sekarang menyelaraskan hash password untuk username yang dikonfigurasi pada setiap startup. Integration test rotasi password ditambahkan; backend CI run `51630293425` sukses.

### Neon PostgreSQL
- Project `bali-trans-postgres`: `shiny-shape-01435072`; branch `production`: `br-green-tooth-bi818n8m`; database `bali_trans`.
- Migration ledger berisi `migrations/001_init.sql`, `migrations/002_commerce_fleet_availability.sql`, `migrations/003_auth_rate_limits.sql`.
- Terdapat 19 tabel aplikasi, satu admin aktif (`baliadmin`), dan satu draft `bedugul-tour-bali` bernama Bedugul Tour Bali. Draft belum dipublikasikan, sehingga API publik mengembalikan array kosong.

### Bukti verifikasi deployment aktif
- `GET /healthz` → HTTP 200.
- `GET /readyz` → HTTP 200; database dapat dijangkau.
- Browser `/admin/` → halaman login dan form admin tampil.
- `GET /admin/config.js` → HTTP 200, `window.BALI_TRANS_API_MODE = true;`.
- `GET /api/v1/admin/packages` tanpa sesi → HTTP 401 (`login diperlukan`).
- `GET /api/v1/packages` → HTTP 200 dan `[]`; draft tidak bocor ke API publik.
- Password bootstrap Railway cocok dengan bcrypt hash di database. Nilai password hanya dibagikan kepada pengguna melalui chat, tidak disimpan dalam dokumen.

### Batas dan langkah berikutnya
- Railway Free dan Neon Free tetap lingkungan transisi; penggunaan saat pemeriksaan $0, proyeksi $0, kredit Railway $5, tanpa paket berbayar/upgrade.
- Jangan menyimpan data pelanggan atau transaksi penting sebelum off-server backup, restore drill, retensi, dan batas Free tervalidasi.
- CMS tahap awal: draft paket, harga, itinerary, FAQ, SEO, login/session/CSRF, audit event, dan database. Media Library upload, UI publikasi, editor artikel/blog, pengelolaan booking/fleet, backup otomatis/off-server, serta integrasi frontend publik masih perlu dibangun dan diuji.
- Hostinger VPS tetap target produksi saat dana tersedia. Dockerfile, Go API, PostgreSQL migrations, dan dump/restore standar dipertahankan agar migrasi tidak mengubah desain frontend.
- Catatan regresi terpisah: source structure workflow masih gagal pada uji pencarian Bali Activity di viewport 320px untuk query “Belajar surfing”; Admin Workspace edit/persistence test lulus. Kegagalan ini bukan kegagalan backend CMS dan tidak diubah dalam pekerjaan setup ini.


## Status lanjutan armada — 25 Desember 2026

- Kebutuhan operasional dikunci: seluruh booking dari website, WhatsApp, Instagram, telepon, walk-in, dan admin menggunakan satu kalender serta satu sumber data booking/alokasi.
- Inventaris dimodelkan sebagai master model kendaraan (mis. Avanza) dan unit fisik unik (Avanza 1/2/3). Jumlah unit aktif berasal dari record unit nyata; jangan membuat jumlah armada asumsi.
- Admin perlu dapat membuat booking manual atau blok pemakaian/perawatan. Booking manual yang menahan/confirmed mengunci unit sama seperti booking website; inquiry tidak mengunci.
- Reschedule dan pembatalan harus transaksional, diaudit, dan dilindungi constraint anti-double-booking. Kalender admin menampilkan status, kanal, dan ketersediaan agregat.
- Foto utama/galeri dan alt text berada pada master model untuk katalog sewa mobil; foto identifikasi unit bersifat internal dan tidak boleh mempublikasikan dokumen atau nomor polisi.
- Spesifikasi rinci dan urutan implementasi ada di COMMERCE-INVENTORY-ARCHITECTURE.md bagian 11. Ini keputusan desain, bukan klaim bahwa endpoint/UI armada sudah berfungsi.
- Pemeriksaan workflow source structure terakhir (run 51634034525) berakhir failure; GitHub Pages docs deploy run 51634034497 sukses. Deployment aplikasi Railway tetap pada versi sebelumnya; belum ada implementasi armada yang dideploy.


## Keputusan lanjutan produk dan dashboard — 25 Desember 2026

- Foto armada adalah aset visual katalog pada master model. Identitas unit terutama nomor polisi; field wilayah/nomor plat boleh kosong sampai admin mengisi data kendaraan nyata. Kode unit internal tetap terpisah untuk penjadwalan.
- Produk One Day Tour/Multi-Day Tour tetap dapat dijual walaupun kalender unit rental penuh. Pemenuhan kendaraan tour diatur sebagai operasional terpisah; jangan otomatis menandai paket sold out akibat stok rental.
- Harga dasar, harga jual, harga coret/pembanding, diskon, dan masa promosi wajib dikelola backend. Frontend menampilkan hasil API, bukan menentukan diskon.
- Dashboard ditata sebagai modul: Pemesanan & Operasional; Konten & Katalog (blog, paket tour, aktivitas); Armada; Harga & Promosi; Pelanggan & Member; Commerce (wishlist, cart, checkout); Pengaturan.
- Area member mencakup pendaftaran, verifikasi/login, profil dan riwayat. Wishlist/cart/checkout dibangun setelah fondasi order, keamanan dan keputusan guest checkout/payment gateway jelas.
- Strategi pengerjaan: satu produk One Day Tour dibangun end-to-end dan diuji dari admin sampai halaman pelanggan, termasuk harga/promo, API, frontend mobile/desktop, pemesanan dan persistensi. Setelah lulus, baru perluas ke produk lain.
- Railway Free tetap lingkungan eksperimen/transisi tanpa upgrade atau pembayaran otomatis. Ukur sleep/cold start, kredit, stabilitas dan deploy; jangan tempatkan transaksi/data kritis sebelum backup/restore dan hosting produksi aman.
- Rincian lengkap ada di `COMMERCE-INVENTORY-ARCHITECTURE.md` bagian 12–16 dan checklist aktif.

## Update 25 Desember 2026 — aksi publikasi CMS

- CMS API mode kini menampilkan aksi **Publikasikan** untuk paket draft/review dan **Tarik publikasi** untuk paket published, dengan filter status Draft, Review, Published, dan Archived.
- Aksi memakai endpoint admin Go yang sudah ada (`/publish` dan `/unpublish`), sehingga validasi konten, transaksi, dan audit event tetap dijalankan backend. Tidak ada perubahan status lokal/browser-only.
- Commit UI: `0d14252091aae8b5a13344dcec3a4635a2c41277`; filter status: `d15e922f68c9733832560a9c795e7f46d141a2d9`; rebuild Docker image: `2bafba6dd5ec934819928486e2452ec2ee8d613b`.
- Backend CI run `51636809975` lulus termasuk syntax JS, Go tests/race, vet, build, dan Docker image build. SEO Monitor run `51636809953` sukses; GitHub Pages deploy run `51636809948` sukses.
- Source structure/browser run `51636809979` gagal pada tes responsif Bali Activity viewport 320px; shared shell/footer dan Admin Workspace edit/persistence lulus sebelum step tersebut. Ini tidak membuktikan alur publikasi UI.
- Deployment Railway `269095c3-3962-4cb6-91e0-ebca30282ffb` SUCCESS, satu replica online. Verifier browser `87693a2f-7d4f-407f-bda9-8e2809234583` PASS untuk layar login CMS (`/admin/`, form login dan field username/password terlihat); verifier HTTP `0a884799-1308-4f33-8a23-0e98c412d1f2` PASS untuk `GET /api/v1/packages` → 200. Verifier HTTP `270056a9-63d3-454c-a83b-7cf69c581ce0` juga PASS: `/admin/api-admin.js` → 200 dan aset server memuat aksi Publikasikan/Tarik Publikasi. Ini membuktikan aset terbaru disajikan server, bukan alur klik dengan sesi admin.
- Belum selesai: browser end-to-end publish/unpublish pada Railway, publikasi produk One Day Tour dari admin sampai halaman publik, kalkulasi promo backend, checkout/order, Media Library, dan backup/restore. Perubahan ini adalah satu langkah pada vertical slice, bukan penyelesaian seluruh CMS.


## Blueprint Dashboard Operasional & Keuangan — 25 Desember 2026

- Dokumen induk analisis: `ADMIN-OPERATING-SYSTEM-ARCHITECTURE.md`.
- Dashboard diposisikan sebagai pusat kendali perusahaan: CRM/follow-up, booking lintas channel, katalog/CMS, harga/promo, armada, invoice, payment gateway, finance double-entry, expenses/vendor, reconciliation, notification/email/WhatsApp, reporting, security dan audit.
- Prinsip pengaman: least privilege, role-based scope, maker-checker, immutable financial history, approval thresholds, backend-authoritative pricing/payment, and break-glass owner access.
- Midtrans diposisikan sebagai payment provider, bukan buku besar. Sistem internal tetap menjadi sumber kebenaran order, invoice, payment ledger, accounting journal, cash flow, dan reconciliation.
- Midtrans Snap direkomendasikan untuk hosted website checkout; Payment Link/Invoicing API dievaluasi untuk penjualan melalui WhatsApp/Instagram/telepon. Fitur dan eligibility harus diverifikasi pada akun merchant produksi. Webhook signature/status inquiry/idempotency wajib sebelum live payment.
- Email transaksional dan WhatsApp Business Platform/BSP resmi dibangun melalui event queue, template, consent, delivery logs, retries dan opt-out; fase awal manual-send template, bukan blast otomatis.
- Dokumen ini blueprint, bukan bukti modul telah dibangun. Implementasi dilakukan bertahap: governance/security → One Day Tour vertical slice → invoice/payment → finance → CRM/messaging → fleet/other products → production readiness.
- Railway/Neon Free tetap uji/non-kritis; jangan simpan data transaksi/pelanggan penting sampai backup off-server, restore drill, dan production hosting tersedia.

## Status backend-first business foundation — 25 Desember 2026

- Master system blueprint, platform capability register, P0–B4 checklist, and migration 004 were merged through PR #57 (merge commit `81c73b1ad0ebbc994c2000da60f6a950e93feb5b`).
- Backend CI run `51639988738` SUCCESS: PostgreSQL integration tests (including clean/legacy migration, repeatability and required-table checks), Go race tests, vet, build and Docker image build.
- Railway deployment `cb9e369f-a808-4d53-8afb-42ddc4a6e77c` SUCCESS on the merged commit. Railway verifiers: healthz `5dc2072f-a83c-4936-9ae5-da9e8a49184a` VERIFIED (200), readyz `2a2215bb-b550-4513-ba72-17545598421f` VERIFIED (200), public packages `f9261cba-95cd-4fc0-be43-294484ee7bee` VERIFIED (200; empty list because there is no published package).
- Neon live schema verified read-only: migration ledger 4; 52 public tables; customers=0, vendors=0, invoices=0, payments=0. Migration created structure only and no business fixtures.
- Important scope: migration 004 is a schema foundation, not completed CRUD/services. Domain APIs, OpenAPI, pricing engine, booking lifecycle, accounting posting/reconciliation, media storage, workers, CRM automation and reports remain to be implemented and tested backend-first. Frontend has not been redesigned.
- Railway/Neon remain Free transition infrastructure, not production-qualified. Backup off-server, restore drill, media object storage, worker/scheduler and Hostinger VPS qualification remain open. No paid resources were provisioned.

## CRM customer API — first backend domain slice

- PR #58 merged as `79218ba3c2d0110445fba22b478abb34c3125831`; CI `51640790538` SUCCESS (PostgreSQL integration lifecycle test, race, vet, build, Docker image).
- Admin API implemented: GET/POST `/api/v1/admin/customers`, GET/PUT `/api/v1/admin/customers/{id}`. Requires existing admin session + CSRF for mutations, strict input validation, bounded pagination/search, transactional audit event.
- OpenAPI baseline: `backend/openapi.yaml`. Live Railway deploy `cfa1f543-ddb8-4086-a101-693afe956809` SUCCESS; verifier `48890a61-2423-4436-9f65-11759be17d66` VERIFIED: unauthenticated GET customer route returns 401, confirming route exists and is protected. Actual CRUD lifecycle was proven by PostgreSQL integration CI, not by a live production customer fixture.
- CRM is not complete: consent management, leads, follow-up, conversation timeline, customer merge/deduplication and CRM reports remain pending. No customer fixture was inserted in Neon.

- OpenAPI contract syntax validation is now included in backend CI; PR #59 merged as `3c1738a5d10f65a1e2758112b6a42d8d44d909d9`, PR CI `51641409350` SUCCESS. Contract coverage remains partial and will expand alongside each backend domain.


## Backend milestone — canonical catalogue bridge deployed (25 Dec 2026)

- PR #60 merged: `cbb9981c98c4fe268bd6b745dc0c005000b6805a`; main backend CI run `51646829190` SUCCESS.
- Railway deployment `49affa31-23f6-47dd-901c-cd3261ff3d5b` SUCCESS on latest main commit `2247e2797dd3c3f59e31bcf8a789ec3697c1c7d1`.
- Verifier `0060e1a9-cbb3-4a2b-9037-cc28eafe4b3e` VERIFIED: `/readyz` 200 (354ms); verifier `7189f2cf-926d-4953-84a2-c3f00fcd1701` VERIFIED: `/api/v1/packages` 200 (275ms).
- Live Neon confirms Bedugul linked to canonical `one_day_tour`, status draft, 2 draft rates (IDR 700000 per vehicle; IDR 490000 per person), 1 itinerary day/5 stops, 6 FAQs and `noindex,nofollow`. Legacy package JSON remains present.
- Current DB snapshot: 4 migrations, 52 tables, 1 legacy package, 1 canonical product, 2 rates; customers/vendors/bookings/invoices/payments remain 0.
- Canonical CRUD/pricing APIs, synchronization of legacy writes, media storage and frontend integration remain pending. Do not present this as a completed catalogue module.


## Backend milestone — canonical catalogue and draft pricing APIs (25 Dec 2026)

- PR #61 merged: `436e9829dd7b3d7de0827f82af83102c34a1d09e`; backend CI `51648035220` PASS and main backend CI `51648237295` PASS (PostgreSQL integration, race, vet, API build, Docker).
- Railway deployment `a400416b-ba74-4489-a42e-0ef94fdda74d` SUCCESS on commit `436e9829dd7b3d7de0827f82af83102c34a1d09e`.
- Verifier `2cd2083f-c48b-43fe-9005-b800b40bf295` VERIFIED: GET `/api/v1/admin/catalog/products` returns 401 when unauthenticated; verifier `09652967-4e21-4fbc-982b-c6037fd10ef8` VERIFIED: `/readyz` 200.
- Implemented admin catalogue list/search/detail/create/update, transactional itinerary/FAQ/SEO replacement, exact-decimal draft rate create/update/archive, and audit events.
- Draft products are forced `noindex,nofollow`; only draft products can be edited; active rates cannot be overwritten/deleted by draft-rate endpoints.
- Live Neon contains no test products from the API CI; Bedugul remains the only canonical product with two draft rates, one day/five stops and six FAQs.
- Still pending: canonical publish/rate activation workflow, legacy `tour_packages` dual-write/cutover, public canonical reads, media storage, and frontend integration. This is a first API slice, not the full catalogue module.


## Fondasi struktur workspace dashboard backend — 26 Desember 2026

- PR #62 menambahkan registry backend untuk 15 workspace perusahaan dan endpoint admin terautentikasi `GET /api/v1/admin/dashboard/structure`.
- Status setiap modul dibedakan menjadi `partial`, `schema_only`, atau `planned`; database schema tidak dianggap sebagai fitur operasional.
- Backend CI PR #62 run `51650577220` PASS: PostgreSQL integration tests, Go race, vet, API build, OpenAPI YAML, JavaScript syntax, dan Docker image.
- PR #62 telah digabung ke `main` melalui merge commit `92471fdf2f5440ee450538eae60632432c624983`. Railway deployment `f58dc28f-958d-4cd2-8512-2f0273744a91` SUCCESS pada commit `653cc9778c83d07fbeacdbc8c24b058637a58651`. Verifier `baec8f10-8b21-46fb-8ce5-9213ff967119` memastikan endpoint registry menolak akses tanpa sesi (401); verifier `d936e2e5-0635-4cb0-8b42-c3afe050f5ad` memastikan `/readyz` 200. Tidak ada perubahan frontend.


## Perbaikan autentikasi admin — 25 Desember 2026

- Commit `385039f7bd2ffa400f9a25373849bc2a64f98915` mengubah bootstrap admin menjadi insert-only: `ADMIN_PASSWORD` hanya dipakai saat akun pertama kali dibuat dan tidak lagi menimpa hash password yang sudah diganti dari dashboard setiap deploy/restart.
- Endpoint `POST /api/v1/admin/password` dan menu **Pengaturan Akun → Ganti password** sudah ada pada kode; perubahan ini memperbaiki persistensi password melewati restart Railway.
- Status terbaru: backend Owner-only sudah deployed dan service Railway online. Pengguna mengonfirmasi login Owner berhasil dan password telah diganti sendiri. `OWNER_PASSWORD_RESET_ONCE` dinonaktifkan; jangan melakukan reset ulang atau menampilkan password.


## Keputusan akses Owner — 25 Desember 2026

- Akun utama pemilik ditetapkan dengan username `owner`. Jalur login memakai halaman CMS server yang sama; tidak membuat dashboard atau jalur login paralel.
- Database Neon `bali_trans` telah memiliki role `owner/admin/staff`. Akun `owner` dibuat aktif; akun lama `baliadmin` dan `bagus.admin` dinonaktifkan dan seluruh sesi lamanya dicabut. Tidak ada tabel, paket, booking, armada, atau data bisnis yang dihapus.
- Login kini menerima role `owner` saja. Akun Admin/Staff lama tidak dapat masuk sampai fitur pembuatan akun dan izin modul oleh Owner dibangun secara terpisah.
- Password awal Owner menggunakan password sementara yang sebelumnya diberikan untuk akun `bagus.admin`; ganti segera melalui Pengaturan Akun setelah berhasil masuk. Bootstrap tidak menimpa password Owner yang sudah diubah.
- Source changes: migration `013_admin_owner_role.sql`, bootstrap `backend/admin_owner.go`, serta auth gate Owner-only di `backend/main.go`. Railway deployment aktif dan Owner login dikonfirmasi pengguna.
- Status operasional: service `bali-trans-api` online; pengguna mengonfirmasi sign-in Owner berhasil. Password baru tidak diminta, tidak disimpan, dan tidak diubah oleh assistant.


## Dashboard Admin dan CRM — 25 Desember 2026

- CRM basic workspace kini tersedia di sidebar dan memakai API server untuk customer serta leads. Browser regression memverifikasi create/edit customer, create/edit lead, relasi customer, dan perubahan pipeline.
- Finance workspace diperbaiki dari syntax error sehingga menu dokumen & pembayaran dapat dimuat; browser regression mencakup invoice draft/issue dan pencatatan pembayaran manual. Ini belum menggantikan payment gateway, reconciliation, atau accounting ledger.
- Railway deployment `3862a4e9-ce36-4760-b1ad-a2913cd5842a` SUCCESS. GitHub Pages deployment `51726821820` SUCCESS.
- Full source validation `51726821910` SUCCESS; JavaScript admin syntax, 57 shared-shell pages, authenticated Admin CMS smoke, Bali Activity responsive, mobile package smoke, external links, dan global HTML/CSS audit lulus.
- Owner sign-in dikonfirmasi pengguna; password telah diganti. Jangan reset password lagi tanpa permintaan eksplisit.


## Homepage — Paket Tour Populer (frontend catalogue binding)
- `assets/js/views/home.js` tidak lagi menyimpan 12 kartu One Day Tour statis. Bagian `PILIHAN PERJALANAN / Paket Tour Populer Kami` mempertahankan markup dan class kartu (`bt-activity-card`, `bt-activity-link`, `bt-activity-photo`, `bt-activity-info`, `bt-activity-love`) serta CSS/layout yang sudah ada.
- Homepage membaca `GET /api/v1/catalog/products?commercial_group=day_tour&limit=100`, lalu hanya menampilkan produk `product_type=one_day_tour` yang dikembalikan katalog publik (endpoint hanya mengembalikan status `published`), maksimal 12 kartu. Tidak ada kartu contoh/fallback statis; jika katalog gagal dimuat atau kosong, bagian ini disembunyikan.
- Foto dan nama memakai data produk CMS. Harga kartu mengambil rate berlabel `Reguler`/`Regular` saja dan ditampilkan sebagai `Mulai dari Rp…`; satuan `per_vehicle`/`per_person` tidak ditampilkan. Jika rate Reguler belum ada, harga tampil `Harga segera tersedia` dan tidak mengambil harga All Inclusive sebagai pengganti.
- Link detail menggunakan `content.public_url`, `content.detail_url`, atau `content.page_url` jika berupa URL same-origin; fallback memakai detail CMS bersama: `./bedugul-tour.html` untuk Bedugul dan `./paket-tour-detail.html?slug=…` untuk produk One Day Tour lainnya. Tidak ada perubahan CSS/desain kartu dan tidak ada mutasi backend/database.
- Harga yang sudah tersimpan di backend tetap menjadi sumber data; perubahan dan audit harga tetap dilakukan melalui alur admin yang sudah tersedia. Pekerjaan ini hanya menghubungkan frontend homepage ke katalog publik dan menyajikan harga Reguler.
- Status verifikasi commit `0e80489be02eb212e57fa64c0e1d3fdfc5277933`: GitHub Pages deployment SUCCESS (run `53175644452`); SEO audit SUCCESS (run `53175644459`); JavaScript syntax, route/content checks, dan local HTML asset checks PASS. Homepage browser smoke PASS pada 320, 390, 768, dan 1280px, termasuk maksimal 12 kartu, harga Reguler `Mulai dari`, URL detail, dan preservasi layout. Validasi repository penuh masih berjalan setelah homepage test.

- Uji homepage diperbarui di `scripts/homepage-layout-smoke.mjs`: mock API menerbitkan 13 One Day Tour dan satu produk aktivitas; browser memverifikasi batas 12 kartu, urutan katalog, foto CMS, harga Reguler berformat `Mulai dari`, tidak menampilkan satuan per orang/per mobil, URL detail produk, dan layout pada 320/390/768/1280px. Homepage browser smoke PASS pada commit `0e80489be02eb212e57fa64c0e1d3fdfc5277933`.

- Hasil akhir validasi repository untuk commit `0e80489be02eb212e57fa64c0e1d3fdfc5277933`: homepage smoke test sudah PASS sebelum job berhenti. Job keseluruhan FAILED hanya pada pemeriksaan terpisah `scripts/rental-layout-smoke.mjs:75` (`desktop: live date strip remains visible on desktop only`; hasil aktual `display:none`). Kegagalan rental ini tidak berasal dari homepage One Day Tour; dicatat sebagai pekerjaan terpisah dan tidak diubah dalam lingkup ini.


## 2 Januari 2027 — integrasi kartu One Day Tour homepage dengan halaman publik

- [x] Mempertahankan desain, markup kartu, class CSS, urutan section, dan seluruh layout homepage yang sudah disetujui; perubahan hanya pada sumber data dan fallback renderer kartu.
- [x] Menyatukan tiga halaman One Day Tour yang sudah dibuat (Bedugul, Lovina, Ubud & Bedugul) ke daftar homepage melalui manifest halaman publik, sehingga tidak bergantung pada keberadaan row katalog CMS.
- [x] Data katalog CMS tetap dipadankan berdasarkan slug; harga hanya dibaca dari rate Reguler/Regular CMS dan tetap ditampilkan sebagai `Mulai dari Rp...`. Jika rate CMS belum tersedia atau API gagal, harga tidak direkayasa dan label menjadi `Harga segera tersedia`.
- [x] Produk One Day Tour CMS lain tetap dapat ditambahkan setelah tiga halaman yang sudah ada, maksimum 12 kartu; produk non-One-Day Tour tetap difilter.
- [x] URL setiap kartu mengarah ke halaman publik yang sesuai; tidak mengubah backend, database, harga, atau alur audit admin.
- [x] Regression test ditambah untuk kondisi API CMS 503: ketiga halaman publik tetap tampil, tautannya benar, dan harga tidak dibuat-buat.
- [ ] Menunggu hasil homepage browser smoke, validasi repository, dan deployment GitHub Pages untuk commit perbaikan ini.
- [ ] Pemeriksaan langsung API produksi masih belum dapat dilakukan dari lingkungan pemeriksaan ini; daftar halaman publik tetap dipastikan tampil tanpa bergantung pada API.


## Arahan Admin Dashboard dan Wishlist — 2 Januari 2027

CMS adalah bagian dari satu Admin Dashboard operasional yang sederhana. Navigasi dikelompokkan menjadi Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, dan Pengaturan. CMS mengelola Terbitkan/Live, Tahan, Ubah Harga, serta Unggulkan untuk promosi homepage “Spesial Untuk Anda — Promo & Penawaran”. Unggulkan adalah merchandising, bukan audit dan bukan otomatis diskon. Audit konten/SEO/kode/responsif/keamanan tetap tanggung jawab developer di luar CMS.

Wishlist Member Area wajib menjadi fitur backend nyata: data PostgreSQL per member, tambah/daftar/hapus, guest-to-member merge, sinkronisasi lintas sesi/perangkat, dan integrasi ke keranjang/booking/itinerary. Ikon hati atau localStorage saja tidak dihitung aktif. Kontrak minimal dan acceptance tests tercatat di `MASTER-BACKEND-FOUNDATION.md` serta `CHECKLIST.md`. Implementasi belum diverifikasi aktif; audit kode aktual harus mendahului penambahan route/migration agar tidak duplikatif.
