# Bali Trans Go API

Backend utama CMS Bali Trans. Data paket disimpan di PostgreSQL; tidak menggunakan localStorage sebagai sumber data operasional.

## Menjalankan stack pengembangan

1. Salin `.env.example` menjadi `.env` di folder ini.
2. Ganti `POSTGRES_PASSWORD` dan `ADMIN_PASSWORD` dengan nilai acak yang panjang. Jangan commit file `.env`.
3. Jalankan `docker compose up --build -d`.
4. Periksa `http://localhost:8080/healthz` dan `http://localhost:8080/readyz`.

Akun admin awal dibuat hanya ketika tabel admin masih kosong. Kredensial dibaca dari environment saat bootstrap; setelah akun pertama dibuat, mengganti environment password tidak otomatis mengganti password database.

## API saat ini

- `POST /api/v1/admin/login` — login; membuat sesi server-side.
- `POST /api/v1/admin/logout` — menghapus sesi.
- `GET /api/v1/admin/me` — sesi aktif.
- `GET /api/v1/admin/packages` — semua paket (admin).
- `POST /api/v1/admin/packages` — membuat draft/paket.
- `GET /api/v1/admin/packages/{id}` — detail admin.
- `PUT /api/v1/admin/packages/{id}` — memperbarui paket.
- `DELETE /api/v1/admin/packages/{id}` — mengarsipkan paket, bukan hard delete.
- `GET /api/v1/packages` dan `GET /api/v1/packages/{slug}` — hanya konten published.

Mutasi admin membutuhkan cookie sesi dan header `X-CSRF-Token` yang nilainya sama dengan cookie CSRF. Cookie sesi HttpOnly; cookie Secure diaktifkan melalui `COOKIE_SECURE=true`. Untuk production, tempatkan dashboard dan API pada origin yang sama (atau konfigurasi origin HTTPS yang tepat), aktifkan TLS, dan gunakan `COOKIE_SECURE=true`.

## Data Bedugul awal

Data fixture Bedugul saat ini berada pada browser lokal. Setelah dashboard terhubung, gunakan fungsi import/migrasi terkontrol untuk memindahkan backup JSON yang diekspor ke database. Jangan otomatis menganggap harga fixture sebagai harga komersial final. Migrasi data harus dilakukan sekali dan diverifikasi agar tidak menggandakan paket.

## Backup

Volume PostgreSQL bernama `bali_trans_postgres`. Volume Docker bukan pengganti backup. Siapkan backup terenkripsi di lokasi terpisah dan uji restore sebelum memasukkan data operasional penting.

## Catatan

GitHub Pages tidak menjalankan Go. API harus dijalankan pada server/container yang mendukung Go/Docker dan PostgreSQL. Jangan arahkan dashboard publik ke API ini sebelum domain, HTTPS, CORS, cookie, backup, dan proses pemulihan dikonfigurasi.
