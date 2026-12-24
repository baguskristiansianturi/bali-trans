# Pengembangan Bali Trans

> **Dokumen induk proyek.** Baca dokumen ini dan `CHECKLIST.md` sebelum melanjutkan pekerjaan pada chat baru. Judul pekerjaan lintas percakapan: **Pengembangan Bali Trans**.

- Repository: `baguskristiansianturi/bali-trans`
- Branch kerja: `main`
- Folder sharing: `hasil-sharing/cms-bali-trans/`
- Status snapshot: 25 Desember 2026
- Baseline audit kode sebelum hardening JSON: `38b8b5d4c276079a998f905c4f90b85012b36fa8`
- Keputusan hosting produksi: Hostinger VPS ketika dana tersedia; VPS belum dimiliki atau diprovisikan.
- Fase transisi sebelum VPS: backend Go di Railway Free dan PostgreSQL eksternal Neon Free (Singapore), hanya untuk uji/non-kritis. Hostinger VPS tetap target produksi saat dana tersedia.
- Backend: Go 1.23; database: PostgreSQL; **tidak menggunakan Supabase kecuali ada keputusan baru dari Mas Bagus**.
- Target waktu pembelian hosting: diharapkan sekitar satu bulan jika dana tersedia; ini perkiraan/harapan, bukan tenggat atau janji.

## 1. Tujuan

Membangun CMS Bali Trans yang benar-benar operasional untuk mengelola paket wisata dan artikel: draft, review, preview, publikasi, harga, itinerary, foto/media, FAQ, SEO, audit perubahan, backup, dan integrasi ke frontend publik.

Targetnya bukan demo. Dashboard harus menyimpan ke database server yang sama, dapat dipakai dari HP Android, dan tidak mengharuskan pembuatan HTML/CSS baru untuk setiap konten.

## 2. Keputusan yang tidak boleh berubah tanpa persetujuan

1. Pertahankan website Bali Trans dan URL publik yang sudah ada. Jangan melakukan redesign atau refactor frontend yang tidak diminta.
2. **Bedugul Bali Tour adalah master template** keluarga Bali One Day Tour. Gunakan kembali desain dan komponen yang sudah disetujui.
3. Backend memakai Go dan database PostgreSQL. Fase transisi boleh memakai Render Free untuk Go + layanan PostgreSQL eksternal gratis yang sudah diverifikasi dapat dikelola langsung melalui konektor. Hosting produksi tetap direncanakan Hostinger VPS setelah dana tersedia. Jangan mengunci penyedia database transisi sebelum verifikasi batas gratis, retensi, backup, akses operasional, dan jalur migrasi.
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
- `render.yaml`: Render Blueprint untuk backend Go pada paket Free, Dockerfile `backend/Dockerfile`, region Singapore, health check `/healthz`; database dan kredensial admin diisi sebagai secret setelah Neon terhubung.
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
- Workspace Render masih kosong. Blueprint planning dan percobaan Direct Creation Web Service dengan `plan: free` ditolak HTTP 402 karena payment information; tidak ada service atau deploy yang dibuat. Lihat status infrastruktur terbaru di bagian bawah dokumen.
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

Pekerjaan kode, test CI, skema, API, dashboard, dokumentasi, backup/restore scripts, dan simulasi migrasi dapat dilanjutkan. Blueprint Render Free sudah disiapkan di repository. Neon sudah terhubung dan database PostgreSQL transisi sudah diprovisikan; namun Render menolak pembuatan service Free dengan HTTP 402. Jangan deploy API tanpa DATABASE_URL dan kredensial bootstrap. PostgreSQL transisi harus berasal dari layanan gratis yang konektornya benar-benar dapat saya operasikan; verifikasi dulu kuota, masa retensi, kebijakan pause/sleep, backup, ekspor, dan pemulihan sebelum dipilih. Gunakan data uji/non-kritis, bukan data pelanggan atau transaksi produksi. Siapkan dump PostgreSQL standar dan uji restore agar pemindahan ke Hostinger VPS tidak mengubah aplikasi atau desain master. Ketika dana hosting tersedia (diharapkan sekitar satu bulan, tanpa tenggat pasti), provision VPS setelah persetujuan biaya, migrasikan database dan backend, uji hasilnya, lalu cutover hanya setelah Mas Bagus menyetujui.



## Status infrastruktur transisi — diperbarui 24 Desember 2026

- Neon organization Free sudah terhubung melalui konektor. Project PostgreSQL **bali-trans-postgres** berhasil dibuat pada region `aws-ap-southeast-1` (Singapore), PostgreSQL 17, database `bali_trans`, branch `production`, compute minimum 0.25 CU dan maksimum 1 CU. History retention yang diizinkan akun adalah 21.600 detik (6 jam); project baru masih kosong dan belum menerima data operasional.
- Neon membatasi konfigurasi suspend timeout pada akun ini; konfigurasi bawaan akun dipakai. Jangan mengasumsikan compute dapat diatur ke suspend 5 menit.
- Connection string berhasil diambil untuk konfigurasi server; rahasia tidak dicatat di repository, dokumen, atau log publik.
- Render workspace yang terhubung saat audit 25 Desember 2026 hanya satu: `Bali bagus` (type `team`). Workspace ini berasal dari proyek lama Bagusin, bukan workspace yang ditujukan untuk Bali Trans. Jangan gunakan workspace ini untuk deployment Bali Trans tanpa persetujuan baru. Repository dan sumber deploy yang dituju sudah benar-benar `baguskristiansianturi/bali-trans`, branch `main`; nama service yang diminta `bali-trans-api`. `list_services` pada workspace tersebut mengembalikan daftar kosong. Blueprint `exs-dcmjljeq1p3s73dh19bg` gagal planning dengan `need_payment_info`. Percobaan ulang pembuatan Web Service langsung pada 25 Desember 2026 dengan `workspaceId` eksplisit `tea-datu1atg1s2s73aogpog`, repository `https://github.com/baguskristiansianturi/bali-trans`, branch `main`, Dockerfile `backend/Dockerfile`, service `bali-trans-api`, region Singapore, dan `plan: free` juga ditolak HTTP 402. Percobaan pembuatan Web Service langsung sebelumnya melalui konektor pada 24 Desember 2026 juga ditolak HTTP 402 dengan pesan `Payment information is required to complete this request`, meskipun argumen secara eksplisit menetapkan `plan: free`. Belum ada service dibuat atau deploy dijalankan. Dokumentasi resmi Render menyatakan deployment Free tidak memerlukan pembayaran, sehingga blokir ini tampaknya spesifik pada akun/workspace atau jalur API ini; penyebab pastinya belum dapat dipastikan. Jangan meminta pengguna menambahkan kartu atau memilih paket berbayar.
- Workflow backend pada commit `edb150aa2179cc4582a6cbd6100d51e6ef87407f` lulus (run `51614800592`). Website source validation gagal pada browser smoke test Things To Do 320px: pencarian “Belajar surfing” menghasilkan “Pantai Kuta”, “Berselancar di Pantai Kuta”, “Menikmati Sunset di Kuta”, dan “Bermain di Pantai Kuta”, sementara test mengharapkan kecocokan yang lebih tepat (run `51614800591`). Langkah tes setelah kegagalan dilewati.
- API tetap belum live. Migrasi schema akan berjalan otomatis dari Go API saat startup setelah service memperoleh koneksi database dan kredensial bootstrap admin. Sebelum deploy perlu secret `ADMIN_USERNAME` dan `ADMIN_PASSWORD` (minimal 14 karakter), kemudian uji `/healthz`, `/readyz`, login, CSRF, CRUD draft, dan restart/persistensi.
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


## Update infrastruktur — 25 Desember 2026 (Railway)

- Railway project **Bali Trans** berhasil dibuat: `1d7ff409-60f4-4be7-8730-88aa6e89137a`, environment `production` (`1f56ba6b-58b2-42dd-a04d-a8facc9af975`).
- GitHub source berhasil dihubungkan: `baguskristiansianturi/bali-trans`, branch `main`; service `bali-trans-api` (`d59a98fc-9d19-4b9f-bea2-73928cef1f3f`).
- Konfigurasi live service: Dockerfile `backend/Dockerfile`, healthcheck `/healthz`, region Singapore (`asia-southeast1`), satu replica, domain `https://bali-trans-api-production.up.railway.app`, restart policy ON_FAILURE. Variabel environment disetel secara rahasia; nama yang terpasang meliputi `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `APP_ENV`, `ADMIN_ORIGIN`, `COOKIE_SECURE`, `SESSION_TTL_HOURS`, `TRUST_PROXY_HEADERS`, dan `RAILWAY_DOCKERFILE_PATH`. Tidak ada nilai rahasia di repository.
- Deployment build belum berhasil. Dua deployment terakhir `242f96e0-d4dc-4b4b-a278-926cb08f5e89` dan `c6393579-0081-4765-bce5-b5fe569d5cd9` gagal pada tahap `BUILD_IMAGE`; deployment setelah konfigurasi Dockerfile path `150f91ca-3b76-4176-b1ae-96bd1d4e1c2a` juga gagal menurut verifier. Penyebab rinci tidak tersedia dari log query konektor (baris build log kosong) dan diagnosis Railway hanya menyebut image build gagal. Hentikan percobaan deploy berulang sampai sumber error build dapat dibaca/diperbaiki.
- Verifier HTTP `/healthz` dan `/readyz` belum lulus karena deployment gagal sebelum service hidup. API belum live; Neon database `bali_trans` masih kosong (belum ada tabel/migration). Jangan mengklaim CMS operasional.
- Billing Railway saat pemeriksaan: plan workspace `trial`, usage $0, projected bill $0, kredit $5; tidak ada upgrade atau pembayaran yang diaktifkan. Pertahankan batas tanpa resource berbayar.
- Langkah berikutnya: dapatkan build log yang lengkap atau perbaiki konfigurasi Docker build/context berdasarkan bukti, lalu deploy sekali dan verifikasi `/healthz`, `/readyz`, login, migrasi, serta seed. Domain dan secret sudah siap, tetapi jangan bagikan kredensial admin sebelum API live dan diuji.
