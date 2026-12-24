# Hasil Sharing — CMS Bali Trans

Dokumen ini adalah sumber acuan proyek untuk membangun dan mengoperasikan CMS Bali Trans sebelum tersedia dana untuk server produksi.

- **Repository:** `baguskristiansianturi/bali-trans`
- **Folder proyek:** `hasil-sharing/cms-bali-trans/`
- **Dokumen utama:** `README.md`
- **Checklist kerja:** `CHECKLIST.md`
- **Status per 24 Desember 2026:** Fondasi Go API + PostgreSQL, seed Bedugul draft, dan adapter dashboard berbasis API sudah masuk repository serta lulus CI. Server/database produksi belum diprovisikan.
- **Pemilik keputusan produk/desain:** Mas Bagus.

## 1. Tujuan proyek

Membangun CMS Bali Trans yang benar-benar dapat dipakai untuk pekerjaan operasional sebelum menyewa server: menulis dan mengelola artikel, membuat paket wisata, mengatur harga/foto/itinerary/fasilitas/FAQ/SEO, menyimpan draft, melihat preview, menguji, dan menyiapkan publikasi.

Saat server produksi sudah terjangkau, sistem beserta konten yang telah disiapkan dapat dimigrasikan dan diluncurkan tanpa membangun ulang website atau mengisi ulang konten dari awal.

**Target akhirnya bukan demo dashboard. Targetnya adalah CMS yang berfungsi, konten tersimpan dengan aman, proses editorial dan produk sudah teruji, dan migrasi produksi terdokumentasi.**

## 2. Keputusan yang sudah disepakati

1. Backend dibangun menggunakan **Go (Golang)**.
2. Frontend Bali Trans yang sudah ada tetap dipertahankan; jangan merusak homepage, navigasi, footer, halaman lain, atau URL publik saat mengerjakan CMS.
3. Tidak menggunakan Supabase untuk proyek ini. Database produksi direncanakan PostgreSQL, dengan hosting produksi di Hostinger ketika dana tersedia.
4. Pembangunan dan pengoperasian CMS dimulai sebelum ada server berbayar.
5. Dashboard harus nyaman dipakai dari HP Android, bukan hanya desktop.
6. Artikel dan produk dibuat melalui dashboard dengan mengisi field konten; penambahan konten normal tidak boleh mengharuskan pembuatan HTML/CSS baru.
7. Konten dipisahkan dari template/rendering. Backend/API, penyimpanan, dan frontend dibuat dengan batas tanggung jawab yang jelas agar penyimpanan dapat diganti tanpa menulis ulang dashboard.
8. Draft, media, dan data kerja tidak boleh bergantung hanya pada disk sementara Codespaces atau environment cloud yang dapat dihentikan/dihapus.
9. Kode aplikasi dapat berada di repository Bali Trans. Draft dan data yang belum boleh publik harus berada di penyimpanan privat yang sesuai; jangan menyimpan rahasia, kredensial, data pelanggan, atau draft privat di repository publik.
10. Template desain diubah melalui proses coding/review, bukan oleh editor konten biasa. Perubahan template harus diuji regresinya.
11. Admin dapat mengubah konten, harga, foto, itinerary, fasilitas, FAQ, metadata SEO, dan field lain yang disediakan. Admin tidak bebas mengubah struktur heading semantik, susunan komponen inti, CSS, tipografi, breakpoint, atau layout.
12. Artikel dan produk wisata adalah dua jenis konten berbeda dan masing-masing memakai struktur data serta template keluarga halaman yang sesuai.
13. Setiap fitur harus diuji; jangan menyatakan berhasil hanya karena kode sudah ditulis atau deployment workflow sukses.

## 3. Standar desain dan template

### 3.1 Bali One Day Tour

Desain halaman **Bedugul Bali Tour yang disetujui Mas Bagus pada 24 Desember 2026** menjadi acuan/master template untuk seluruh halaman Bali One Day Tour.

Ketentuannya:
- Satu master template dipakai ulang oleh Bedugul dan paket One Day Tour lainnya.
- Data paket (judul, deskripsi, foto, estimasi waktu itinerary, harga, inclusions/exclusions, FAQ, SEO) diisi melalui CMS.
- Struktur H1/H2/H3, urutan section, kartu harga, komponen, jarak, warna, tipografi, dan responsivitas dikendalikan kode.
- Admin tidak membuat layout sendiri saat menambah paket.
- Perubahan master template harus disengaja, direview, dan diuji pada beberapa paket serta ukuran layar.
- Jangan mengubah desain Bedugul yang telah disetujui saat mengerjakan CMS tanpa permintaan eksplisit.

### 3.2 Blog

CMS blog akan mendukung artikel dengan field seperti judul, slug, ringkasan, isi, gambar, alt text, kategori/label, penulis, tanggal, internal links, SEO title/description, status draft/review/published, dan tanggal pemeriksaan fakta.

Blog memiliki keluarga template sendiri. Template artikel yang sudah ada harus diaudit dan dipilih sebagai master sebelum dikunci. Jangan menganggap desain blog sudah disetujui hanya karena template One Day Tour sudah disetujui. Artikel destinasi, panduan, inspirasi, dan cerita dapat memiliki tipe/variasi konten, tetapi harus mengikuti kontrak template yang disetujui.

## 4. Arsitektur sasaran

### Mode pengembangan (tanpa server berbayar)

- Jalankan Go API dan dashboard pada cloud development environment atau lingkungan lokal yang dapat diakses dari HP.
- Gunakan environment tersebut untuk membuat, mengedit, memvalidasi, dan mem-preview konten.
- Sediakan penyimpanan persisten yang terpisah dari filesystem sementara environment. Evaluasi penyimpanan privat dan backup/ekspor terjadwal sebelum memasukkan konten penting.
- GitHub Codespaces dapat menjadi opsi lingkungan coding/operasi sementara, tetapi bukan hosting 24/7 dan bukan satu-satunya tempat menyimpan konten. Periksa kuota/masa retensi akun sebelum memilihnya.
- Preview dapat berjalan pada URL development sementara. Website GitHub Pages yang statis tidak dapat menjalankan Go backend; integrasi preview perlu dijalankan pada environment yang sama atau melalui mekanisme build statis.

### Mode produksi (ketika dana tersedia)

- Go backend/API di Hostinger atau server produksi yang dipilih.
- PostgreSQL sebagai database produksi.
- Penyimpanan media yang persisten dan dapat dibackup.
- Domain/subdomain API dan dashboard dengan HTTPS.
- Frontend publik mengonsumsi data terbit dari API atau hasil build/render yang sesuai dengan kebutuhan SEO.
- Migrasi konten, media, akun admin, konfigurasi, dan URL diuji sebelum cutover.

### Prinsip migrasi

Gunakan repository/interface penyimpanan di backend. Implementasi penyimpanan development dan PostgreSQL harus memenuhi kontrak data/API yang sama. Migrasi tidak boleh mengubah bentuk data konten atau memaksa pembuatan ulang dashboard.

JSON boleh digunakan untuk fixture, seed, ekspor/impor, atau prototipe terkontrol. Jangan menjadikan file JSON pada filesystem Codespaces yang sementara sebagai satu-satunya database operasional jangka panjang atau sebagai solusi multi-admin produksi.

## 5. Modul CMS yang direncanakan

1. **Autentikasi dan akses:** login admin, sesi aman, role/permission, logout, proteksi endpoint.
2. **Dashboard:** ringkasan konten, status draft/review/published, aktivitas, dan navigasi yang nyaman di HP.
3. **Media library:** upload/kelola foto, alt text, validasi tipe/ukuran, penyimpanan persisten, dan referensi media.
4. **Blog CMS:** daftar artikel, editor konten, kategori/label, preview, SEO, workflow editorial.
5. **Tour/product CMS:** kategori produk, paket, slug, harga, pilihan paket, itinerary dengan estimasi waktu, inclusions/exclusions, fasilitas, FAQ, foto, SEO.
6. **Template registry:** memilih template yang diizinkan untuk jenis konten; bukan page builder bebas.
7. **Preview dan publikasi:** draft, preview privat/noindex, review, publish/unpublish, validasi URL dan metadata.
8. **Audit trail:** siapa mengubah apa dan kapan; riwayat versi/rollback.
9. **Import/export dan backup:** ekspor konten/media metadata, restore, dan migrasi.
10. **Integrasi frontend:** renderer memakai data API/build tanpa menggandakan markup dan CSS per produk.

## 6. Aturan keamanan dan publikasi

- Jangan pernah commit password, API key, token, cookie, secret, atau data pelanggan.
- Preview dan draft harus privat atau dilindungi akses; jangan sampai terindeks mesin pencari.
- Semua input divalidasi di backend, bukan hanya di browser.
- Sanitasi konten rich text untuk mencegah XSS.
- Batasi ukuran dan tipe file upload; nama file dibuat aman.
- Lindungi endpoint admin dengan autentikasi dan otorisasi.
- Gunakan HTTPS, secure session/cookie, CSRF protection bila relevan, rate limiting, dan logging tanpa membocorkan rahasia.
- Publikasi harus melalui validasi konten, slug unik, metadata, link, gambar, dan tampilan responsive.
- Harga, klaim komersial, kebijakan, jam operasional, dan fakta destinasi harus diverifikasi sebelum dipublikasikan.
- Keberhasilan CI/deploy tidak sama dengan bukti halaman tampil benar; lakukan pemeriksaan browser/HP.

## 7. Hubungan dengan arsitektur repository saat ini

Repository Bali Trans saat ini adalah website statis GitHub Pages dengan SPA dan halaman HTML mandiri. Ikuti `ARCHITECTURE.md`, `AGENT-OPERATIONS.md`, `HANDOFF.md`, `TEMPLATE-REGISTRY.md`, dan `docs/architecture/REPOSITORY_MAP.md` sebelum mengubah implementasi.

Perhatikan bahwa `assets/js/data.js` dan `content/bali-master-data.json` saat ini melayani konsumen yang berbeda. Jangan menggabungkan atau mengganti sumber data tersebut secara membabi buta. Audit alur data dan route terlebih dahulu.

Jangan mengasumsikan bahwa seluruh frontend langsung dapat diubah menjadi API-driven dalam satu langkah. Lakukan integrasi bertahap, pertahankan URL publik, dan sediakan fallback/build strategy yang jelas selama masa transisi.

## 8. Audit SEO master Bedugul

Sebelum pembangunan CMS, struktur SEO halaman Bedugul sedang disempurnakan tanpa perubahan desain visual maupun copy yang terlihat. Catatan temuan, perubahan metadata, standar gambar, serta pekerjaan yang belum selesai ada di `BEDUGUL-SEO-AUDIT.md`. Status tahapannya ada di bagian **Tahap Pra-CMS — Penyempurnaan struktur SEO master Bedugul** pada `CHECKLIST.md`. Struktur SEO ini akan menjadi acuan awal untuk keluarga template Bali One Day Tour setelah audit foto dan validasi teknis selesai.

## 9. Kontrak Media Library dan gambar dinamis

Kontrak data, alur upload, keamanan, varian responsif, API, renderer, dan migrasi penyimpanan gambar ditetapkan di `MEDIA-LIBRARY-CONTRACT.md`. Dokumen ini menjadi acuan implementasi Media Library dashboard dan backend Go. Gambar pada halaman publik belum dihubungkan ke API; tidak ada perubahan visual pada tahap spesifikasi. Checklist implementasinya berada di Tahap 1, Tahap 3, Tahap 4, Tahap 5, dan Tahap 6.

## 10. Cara melanjutkan proyek pada chat baru

Jika Mas Bagus meminta melanjutkan CMS Bali Trans:
1. Buka dokumen ini dan `CHECKLIST.md`.
2. Periksa repository dan commit terbaru; jangan mengandalkan status dari chat lama saja.
3. Periksa checklist dan bukti aktual (file, test, workflow, preview). Tandai selesai hanya jika benar-benar selesai dan diverifikasi.
4. Lanjutkan dari item pertama yang belum selesai atau sedang berjalan; jangan mengulang pekerjaan yang sudah terverifikasi.
5. Pertahankan keputusan desain/arsitektur di dokumen ini. Jika ada perubahan keputusan, catat alasan dan tanggalnya di dokumen.
6. Setelah setiap tahap, update checklist dengan hasil, commit, pengujian, keterbatasan, dan langkah berikutnya.
7. Jangan meminta Mas Bagus mengulang konteks yang sudah tercatat di sini kecuali ada keputusan baru yang memang belum ditetapkan.



## 11. Tahap sementara GitHub Pages — Admin Workspace

Pada 24 Desember 2026, Mas Bagus menyetujui GitHub Pages sebagai tempat menayangkan **UI workspace admin sementara**, karena server dan domain produksi belum dibeli.

Implementasi awal berada di folder `admin/`:
- Ringkasan workspace dan daftar paket wisata.
- Form paket dengan keluarga template, kategori, slug, durasi, deskripsi, URL foto + alt, pilihan harga, itinerary berbasis waktu perkiraan, termasuk/tidak termasuk, fasilitas, FAQ, dan SEO.
- Simpan/edit/hapus draft secara lokal pada browser menggunakan `localStorage`.
- Ekspor dan impor backup JSON.
- Layout responsif untuk desktop dan HP.

**Batasan wajib dipahami:** GitHub Pages hanya mengirim file statis. Workspace ini tidak memiliki autentikasi aman, API Go, database bersama, upload media permanen, sinkronisasi antarperangkat, atau publikasi konten ke website utama. Data draft hanya berada pada browser/perangkat yang dipakai. Membersihkan data situs/browser atau berganti perangkat dapat membuat draft tidak tersedia; ekspor backup JSON secara berkala. Jangan masukkan password, token, data pelanggan, atau draft rahasia. Halaman memakai `noindex,nofollow`, tetapi itu bukan mekanisme akses privat.

Foto pada tahap ini hanya berupa URL gambar publik. Upload file dari galeri dan penyimpanan permanen akan dibuat pada Media Library backend Go sesuai `MEDIA-LIBRARY-CONTRACT.md`.

Rincian implementasi, uji, dan status deploy dicatat pada `CHECKLIST.md`. Dashboard ini adalah prototipe UI/workflow, bukan CMS produksi dan tidak menggantikan keputusan arsitektur Go + PostgreSQL + Hostinger.

## 12. Paket contoh awal untuk latihan editor

Admin Workspace memuat Bedugul Tour Bali sebagai fixture pertama secara otomatis jika record tersebut belum ada pada localStorage browser. Data fixture mengikuti halaman master `bedugul-tour.html`, termasuk dua opsi harga (Reguler Rp700.000/mobil dan All Inclusive Rp490.000/orang), isi/tidak termasuk per opsi, itinerary dengan waktu perkiraan, fasilitas, FAQ, foto + alt, dan SEO.

Fixture tidak menimpa data Bedugul yang telah diedit dan tidak menghapus draft lain. Pada browser yang telah memiliki draft lama, Bedugul akan ditambahkan satu kali. Pengguna dapat membuka Paket wisata → Edit untuk mencoba alur perubahan. Ini tetap data latihan di localStorage, bukan database bersama; pengujian pertama kali yang benar-benar bersih memerlukan browser/site storage yang belum pernah dipakai.

## 13. Keputusan terbaru — production-first, 24 Desember 2026

Keputusan sebelumnya untuk menjadikan penyimpanan lokal/Codespaces sebagai tahap operasional sementara **digantikan**. Mas Bagus meminta sistem dibangun langsung sebagai CMS yang menyimpan data permanen, lalu diuji sambil digunakan. Jangan menambah demo/localStorage sebagai tujuan produk atau membuat ulang UI yang tidak diperlukan.

Implementasi fondasi yang sudah masuk repository:
- backend/ berisi Go 1.23 API, PostgreSQL schema, sesi admin server-side, password hash bcrypt, CSRF token, cookie sesi HttpOnly, endpoint CRUD paket, endpoint publik yang hanya membaca paket berstatus published, dan audit event dasar.
- backend/Dockerfile membangun image API sekaligus membawa folder admin/ yang ada agar dashboard dapat disajikan pada origin yang sama dengan API.
- backend/docker-compose.yml menyediakan stack Go + PostgreSQL dengan named volume.
- .github/workflows/backend-ci.yml menjalankan go test -race -cover, go vet, go build, dan Docker image build.
- Pengujian backend run 51561865249 berstatus success untuk test, vet, build, dan container build.

Batasan yang masih nyata:
- Belum ada server Go atau database PostgreSQL aktif. Workspace Render yang diperiksa kosong; keputusan hosting produksi tetap Hostinger.
- Belum ada kredensial admin produksi, domain/API HTTPS, backup terjadwal dan restore teruji.
- Dashboard admin/ saat ini masih berisi implementasi lama berbasis localStorage; belum boleh dipakai untuk menyimpan data operasional permanen. Integrasi UI ke endpoint Go harus diselesaikan sebelum CMS dinyatakan bisa dipakai.
- Data fixture Bedugul belum dimigrasikan ke database. Harga fixture perlu dikonfirmasi sebelum publikasi.
- Blog CMS dan Media Library belum diimplementasikan.

**Aturan lanjut:** jangan mengklaim CMS operasional hanya karena backend berhasil dibangun. Selesaikan integrasi dashboard, provision server/database yang disetujui, konfigurasi HTTPS dan backup, migrasikan Bedugul, lalu verifikasi create/edit/reopen/publish dari browser HP terhadap database yang sama.


## 14. Integrasi dashboard API dan seed Bedugul — 24 Desember 2026

Pekerjaan lanjutan:
- admin/api-admin.js menjadi adapter dashboard untuk mode backend: login, cek sesi, logout, daftar paket, edit, simpan, arsip, filter, dan ekspor backup melalui Go API.
- Go server menyediakan admin/config.js yang mengaktifkan mode API hanya ketika dashboard disajikan dari backend. GitHub Pages/local smoke test tetap memakai mode preview; data pada GitHub Pages tetap bukan data operasional.
- Dashboard produksi disajikan dari origin Go yang sama dengan API untuk menghindari ketergantungan pada third-party cookies.
- backend/seeds/bedugul.json menyediakan Bedugul sebagai draft awal. Seed dijalankan idempotent dan tidak menimpa record yang sudah ada. Harga pada seed tetap berstatus draft dan bukan harga final yang boleh dipublikasikan otomatis.
- Backend CI menambahkan PostgreSQL service dan integration test migrasi + seed; test memverifikasi Bedugul hanya tersimpan satu kali dan statusnya draft.
- Backend CI run 51562745574 lulus JavaScript syntax, PostgreSQL integration tests, Go tests, vet, build, dan Docker build. Verifikasi final setelah mode config backend selesai pada run 51562824652: seluruh langkah lulus, termasuk JavaScript syntax, PostgreSQL integration tests, Go tests, vet, build, dan Docker image build.

Dashboard dan API kini memiliki jalur integrasi kode, tetapi belum ada server aktif. Jangan menggunakan URL GitHub Pages admin sebagai CMS produksi.


**Verifikasi final backend:** GitHub Actions run 51562824652 — success. Commit kode backend yang diuji mencakup konfigurasi API-mode dinamis pada Go origin. GitHub Pages deployment run 51562996656 juga success untuk commit dokumentasi/preview terakhir; ini hanya deployment situs statis, bukan aktivasi backend.
