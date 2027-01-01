# Bali Trans Go API

Backend utama CMS Bali Trans. Server mendengarkan pada environment `PORT` yang disediakan platform (default lokal `8080`); `HTTP_ADDR` dapat dipakai sebagai override eksplisit. Data operasional dirancang tersimpan di PostgreSQL; tidak menggunakan localStorage sebagai sumber data operasional. Schema commerce/fleet dan business management tersedia sebagai fondasi database; banyak endpoint CRUD/domain services masih belum diimplementasikan.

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
- `GET /api/v1/admin/customers` — daftar dan pencarian pelanggan dengan pagination terbatas.
- `POST /api/v1/admin/customers` — membuat pelanggan.
- `GET /api/v1/admin/customers/{id}` — detail pelanggan.
- `PUT /api/v1/admin/customers/{id}` — memperbarui pelanggan; audit dicatat atomik.
- `GET /api/v1/admin/packages` — semua paket (admin).
- `POST /api/v1/admin/packages` — membuat draft/paket.
- `GET /api/v1/admin/packages/{id}` — detail admin.
- `PUT /api/v1/admin/packages/{id}` — memperbarui paket.
- `DELETE /api/v1/admin/packages/{id}` — mengarsipkan paket, bukan hard delete.
- `GET /api/v1/packages` dan `GET /api/v1/packages/{slug}` — hanya konten published.

Mutasi admin membutuhkan cookie sesi dan header `X-CSRF-Token` yang nilainya sama dengan cookie CSRF. Cookie sesi HttpOnly; cookie Secure diaktifkan melalui `COOKIE_SECURE=true`. Login dibatasi hingga 5 kegagalan per 15 menit per IP dan per username (bucket terpisah); bucket diblokir 15 menit dan API mengembalikan HTTP 429 dengan `Retry-After`. Sesi kedaluwarsa dibersihkan saat startup dan setiap jam. Untuk production, tempatkan dashboard dan API pada origin yang sama (atau konfigurasi origin HTTPS yang tepat), aktifkan TLS, dan gunakan `COOKIE_SECURE=true`.

## Data Bedugul awal

Backend memiliki seed Bedugul berstatus draft yang idempotent. Ini terpisah dari Admin Workspace legacy GitHub Pages yang menyimpan data preview pada localStorage. Jangan otomatis menganggap harga seed sebagai harga komersial final. Sinkronisasi record `tour_packages` ke `catalog_products` masih menjadi pekerjaan berikutnya sebelum paket bisa digunakan oleh homepage offers dan pricing engine.


## Domain katalog, armada, ketersediaan, harga, dan penawaran

Migration `002_commerce_fleet_availability.sql` menyediakan fondasi tabel untuk:
- master model kendaraan dan unit armada fisik;
- katalog produk lintas layanan (rental, transfer, Private Tour, One Day Tour, Multi-Day Tour);
- kompatibilitas produk dengan model kendaraan;
- blok perawatan/pemakaian dan alokasi kendaraan per booking;
- booking dan item layanan;
- rate harga dengan satuan per kendaraan/orang/hari/trip/paket;
- promo harga beserta target produk/rate;
- penempatan penawaran homepage yang dapat aktif tanpa diskon.

Migration runner memakai `schema_migrations`, urutan file SQL, transaksi, dan advisory lock. Migration 003 menambahkan bucket rate limit login yang menyimpan hash IP/username, bukan nilai mentah. PostgreSQL integration CI run `51565602890` berhasil menguji migration, idempotence, relasi katalog/harga/promo/homepage, dan pencegahan double allocation pada satu unit.

**Belum tersedia sebagai API:** CRUD master armada, katalog produk bersama, kalender availability, booking/allocation, kalkulasi harga/promo, serta homepage offers. Schema database yang sudah ada bukan berarti fitur dashboard atau frontend sudah berfungsi.

Rancangan domain lengkap berada di `hasil-sharing/cms-bali-trans/COMMERCE-INVENTORY-ARCHITECTURE.md`; daftar model kendaraan dan status validasinya berada di `MASTER/01-DATA/FLEET-MASTER.md`.

## Backup

Volume PostgreSQL bernama `bali_trans_postgres`. Volume Docker bukan pengganti backup. Siapkan backup terenkripsi di lokasi terpisah dan uji restore sebelum memasukkan data operasional penting.

## Catatan

GitHub Pages tidak menjalankan Go. API harus dijalankan pada server/container yang mendukung Go/Docker dan PostgreSQL. Jangan arahkan dashboard publik ke API ini sebelum domain, HTTPS, CORS, cookie, backup, dan proses pemulihan dikonfigurasi.


Mutasi paket create/update/archive dan penulisan audit event berjalan dalam satu transaksi PostgreSQL. Jika audit event gagal disimpan, perubahan paket ikut di-rollback; integration test menguji kegagalan ini pada ketiga operasi.


Upgrade kompatibilitas diuji pada schema lama yang sudah menjalankan migration 001 tetapi belum memiliki `schema_migrations`: runner membuat ledger, mengadopsi schema lama melalui reapply idempotent 001, lalu menerapkan 002 dan 003. Integration test memastikan ledger berisi tiga versi dan reapply tidak menggandakan record.


## Business management foundation — migration 004

Migration `004_business_management_foundation.sql` adds an initial normalized schema layer for customers/consents, CRM leads/follow-ups, suppliers, booking channel/customer and price snapshots, booking status history, operational assignments, fleet maintenance, media metadata, product itinerary/FAQ/SEO, quotations/invoices, payment attempts/payments/provider webhooks/refunds, accounting periods/chart of accounts/journals/cash accounts/expenses/vendor bills, notification templates/jobs/attempts, business settings and private document references. It creates schema only and inserts no fabricated business records. It does not yet provide the corresponding complete APIs, services, workers, OpenAPI contracts or dashboard modules. Migration 004 passed PostgreSQL integration CI run `51639988738` and is now applied to the transition Neon database. Live verification confirmed 52 public tables and no customer/vendor/invoice/payment business records. This is schema only, not a complete business module.


## OpenAPI and first CRM domain

The current API contract is in `backend/openapi.yaml`. The first CRM API slice supports admin-only customer create/list/search/read/update, bounded list pagination, normalized phone lookup field, strict JSON input validation, and audit events in the same PostgreSQL transaction as create/update. No customer delete/merge workflow, consent API, lead pipeline or follow-up API is implemented yet. The customer endpoints use the existing session+CSRF protection; fine-grained staff roles remain deferred. PostgreSQL integration CI verifies create/list/update and audit atomicity; Railway verifier confirms the live route returns 401 when unauthenticated.


## Legacy package to canonical catalogue bridge

At startup, after the idempotent Bedugul seed, the backend runs a one-way transactional bridge for `tour_packages` rows that do not yet have `catalog_product_id`. It creates a canonical `one_day_tour` product and normalizes its price rows, itinerary, FAQs and SEO into `pricing_rates`, `catalog_product_itinerary_*`, `catalog_product_faqs` and `catalog_product_seo`, then links the legacy row. An advisory transaction lock prevents concurrent instances from importing the same row.

The bridge preserves the original legacy JSON and package row. Exact decimal prices are copied without floating-point conversion; known Indonesian/English rate units are normalized. Draft/review packages remain draft in pricing and receive `noindex,nofollow`; published packages retain published product status and active rates. External image URLs remain metadata in product content: this bridge does not download or register external media assets.

Ambiguous existing catalogue slugs, unsupported price units, malformed amounts, invalid itinerary times or incomplete FAQ rows fail the entire transaction rather than guessing. The bridge is idempotent for already-linked records. The old package API remains a compatibility interface for now; canonical catalogue APIs and a deliberate read/write cutover are still pending. Do not treat this bridge as completion of the catalogue module.


## Canonical catalogue and draft pricing API

The authenticated `/api/v1/admin/catalog/products` API now reads/searches/paginates the normalized catalogue and supports creating/updating draft products with content JSON, normalized itinerary days/items, FAQs and SEO in one PostgreSQL transaction. Product changes and audit events commit together. Draft products are always forced to `noindex,nofollow`; only draft products can be edited through this endpoint.

Nested `POST /api/v1/admin/catalog/products/{id}/rates` adds an exact-decimal draft rate. `PUT .../rates/{rate_id}` edits only a draft rate; `DELETE .../rates/{rate_id}` archives a draft rate instead of deleting it. Active rates cannot be overwritten or deleted by these endpoints. Amounts are accepted as decimal strings and written to PostgreSQL `NUMERIC`, never through binary floating point.

This is the first canonical catalogue/pricing API slice. It does not yet publish products, activate rates, manage media uploads, expose public canonical catalogue reads, or dual-write legacy `tour_packages` updates. Existing public package routes remain on the legacy compatibility model until a tested cutover. Fine-grained staff roles remain deferred.


## Backend dashboard structure registry

Authenticated `GET /api/v1/admin/dashboard/structure` returns the canonical 15-workspace company dashboard map from the backend. Each module includes a stable key, display name, grouping, responsibility, capability list and an implementation status:

- `partial`: at least one working API slice exists; the module is not complete.
- `schema_only`: database foundation exists, but its operational API/service is not yet implemented.
- `planned`: domain query/service is not yet implemented.

The registry is descriptive metadata, not a permissions system and not a claim that every module is operational. Business timezone defaults to `Asia/Makassar`. Staff RBAC and approval workflows remain deferred. The admin frontend has not been changed by this backend contract.


## Member login dengan nomor WhatsApp

Migration 026 menjadikan email akun opsional dan menambahkan nomor WhatsApp ternormalisasi sebagai identitas login alternatif. Pendaftaran member wajib menyertakan nama dan password, serta minimal salah satu identitas: email atau nomor WhatsApp unik. Email boleh dikosongkan jika nomor WhatsApp diisi; nomor WhatsApp boleh dikosongkan jika email diisi. Login menerima email atau nomor WhatsApp pada satu kolom identitas. Nomor WhatsApp disimpan pada profil pelanggan dan akun login dengan indeks unik parsial. Perubahan nomor profil memperbarui kedua record. Login tetap memakai password, sesi server-side, CSRF, dan pembatasan percobaan; verifikasi OTP WhatsApp belum diaktifkan dan tidak boleh dianggap sudah tersedia.


## Member Wishlist — API dan penggunaan Member Area

Member Wishlist memiliki endpoint authenticated `GET /api/v1/member/wishlist`, `POST /api/v1/member/wishlist`, dan `DELETE /api/v1/member/wishlist/{id}`. Data disimpan di `customer_wishlist_items` per `customer_accounts.id`. Handler mengikat record ke sesi member; integration test `backend/member_commerce_integration_test.go` membuktikan penambahan item dan bahwa akun lain menerima 404 saat mencoba menghapus item milik member berbeda. UI Member Area menghubungkan operasi ini ke daftar/tambah/hapus, Holiday Planner, dan Keranjang. Wishlist membutuhkan login; guest/localStorage wishlist belum disediakan.


## Homepage Wishlist handoff

Tombol Wishlist hanya ditampilkan pada produk katalog dengan ID dan status `published`. Klik membawa slug/title ke Member Area melalui URL intent. Setelah autentikasi, Member Area mengecek duplikasi, menyimpan item ke `customer_wishlist_items` melalui API, membersihkan parameter URL, dan menampilkan tab Wishlist. Item dapat diteruskan ke Holiday Planner atau Keranjang. Aktivitas dan promo statis tanpa produk kanonis tidak menampilkan kontrol Wishlist.
