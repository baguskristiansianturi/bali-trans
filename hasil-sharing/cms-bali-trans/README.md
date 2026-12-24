# Pengembangan Bali Trans

> **Dokumen induk proyek.** Baca dokumen ini dan `CHECKLIST.md` sebelum melanjutkan pekerjaan pada chat baru. Judul pekerjaan lintas percakapan: **Pengembangan Bali Trans**.

- Repository: `baguskristiansianturi/bali-trans`
- Branch kerja: `main`
- Folder sharing: `hasil-sharing/cms-bali-trans/`
- Status snapshot: 24 Desember 2026
- Baseline audit kode sebelum hardening JSON: `38b8b5d4c276079a998f905c4f90b85012b36fa8`
- Keputusan hosting: Hostinger VPS ketika siap; VPS belum dimiliki atau diprovisikan.
- Backend: Go 1.23; database: PostgreSQL; **tidak menggunakan Supabase**.

## 1. Tujuan

Membangun CMS Bali Trans yang benar-benar operasional untuk mengelola paket wisata dan artikel: draft, review, preview, publikasi, harga, itinerary, foto/media, FAQ, SEO, audit perubahan, backup, dan integrasi ke frontend publik.

Targetnya bukan demo. Dashboard harus menyimpan ke database server yang sama, dapat dipakai dari HP Android, dan tidak mengharuskan pembuatan HTML/CSS baru untuk setiap konten.

## 2. Keputusan yang tidak boleh berubah tanpa persetujuan

1. Pertahankan website Bali Trans dan URL publik yang sudah ada. Jangan melakukan redesign atau refactor frontend yang tidak diminta.
2. **Bedugul Bali Tour adalah master template** keluarga Bali One Day Tour. Gunakan kembali desain dan komponen yang sudah disetujui.
3. Backend memakai Go; database PostgreSQL; hosting produksi direncanakan Hostinger VPS. Jangan pindah ke Supabase.
4. Dashboard harus mobile-first dan nyaman dari HP.
5. Konten dipisahkan dari markup, CSS, dan template. Editor mengubah data; template/layout dikendalikan kode.
6. Jangan membuat data operasional bergantung pada localStorage, disk sementara, atau database gratis yang bisa kedaluwarsa.
7. Jangan membuat atau mengaktifkan resource berbayar tanpa persetujuan eksplisit.
8. Jangan mengklaim backend/CMS live hanya karena CI atau GitHub Pages deployment sukses.
9. Harga seed Bedugul adalah fixture draft, bukan harga komersial terverifikasi.
10. Rahasia, password, token, data pelanggan, dan draft privat tidak boleh masuk repository publik.

## 3. Arsitektur dan status aktual

### Sudah ada di repository

- `backend/`: Go 1.23 HTTP API.
- PostgreSQL schema untuk admin, session, tour packages, dan audit events.
- Migration `002_commerce_fleet_availability.sql` menambahkan fondasi model armada, unit fisik, katalog produk lintas layanan, booking/alokasi, harga, promosi, dan penawaran homepage. Migration runner kini dirancang memakai ledger, urutan SQL, transaksi, dan advisory lock; migration runner menggunakan ledger, transaksi, dan advisory lock; CI run `51565602890` berhasil.
- Endpoint health/readiness, login/logout/session, CRUD paket admin, dan read-only paket published.
- Password bcrypt, session token acak tersimpan sebagai hash, cookie HttpOnly, CSRF untuk mutasi, CORS allow-origin eksplisit, dan security headers dasar.
- Seed Bedugul berstatus draft dan idempotent.
- Dashboard memiliki adapter `admin/api-admin.js` untuk mode API; Go menyajikan konfigurasi API mode pada origin yang sama.
- Dockerfile dan `backend/docker-compose.yml` dengan named PostgreSQL volume.
- CI backend menjalankan PostgreSQL integration test, Go race tests, vet, build, dan Docker image build.

### Belum tersedia / belum boleh dianggap selesai

- Belum ada VPS/server Go atau PostgreSQL produksi yang aktif.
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

Pekerjaan kode, test CI, skema, API, dashboard, dokumentasi, backup/restore scripts, dan simulasi migrasi dapat dilanjutkan. Jangan menyimpan konten bisnis nyata di database sementara yang tidak memiliki jaminan retensi. Aktivasi produksi, pengujian lintas perangkat terhadap database permanen, dan cutover menunggu VPS serta persetujuan biaya.

