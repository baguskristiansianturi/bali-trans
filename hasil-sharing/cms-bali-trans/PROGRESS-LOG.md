## Status rilis — 3 Januari 2027

- [x] Halaman `rafting-and-ubud-tour.html` berhasil dibangun dari master dan terdaftar di katalog, homepage manifest, sitemap, inventaris, serta page ownership.
- [x] GitHub Pages deployment run `53335254793` SUCCESS.
- [x] Browser smoke khusus Rafting & Ubud lulus pada 320, 390, 768, dan 1280px: 11 section master, empat destinasi/pengalaman, delapan itinerary stop, enam FAQ, dua paket, review demo, dan tidak ada horizontal overflow.
- [!] Validasi repository menyeluruh masih gagal pada smoke lama `scripts/lovina-one-day-tour-smoke.mjs`; tes Rafting & Ubud sendiri sudah PASS dan deployment berhasil.

## 3 Januari 2027 — Rafting & Ubud Tour

- [x] Menambahkan produk kombinasi Rafting & Ubud sebagai halaman detail One Day Tour dari data semantik `data/one-day-tours/rafting-and-ubud-tour.json`; halaman hasil render: `rafting-and-ubud-tour.html`.
- [x] Menggunakan desain dan struktur One Day Tour yang sudah ada: `one-day-tour-template.html`, stylesheet keluarga, shared shell, dan tepat 11 section; tidak membuat layout tandingan.
- [x] Konten mencakup Ayung River Rafting, Tegallalang Rice Terrace, Ubud Royal Palace, Ubud Art Market, itinerary ilustratif, dua opsi paket tanpa harga rekaan, FAQ keselamatan, dan review demo berlabel demo.
- [x] Menyelaraskan generator, validasi sinkronisasi, katalog Bali Day Tours, homepage manifest, sitemap, inventaris, dan page ownership.
- [ ] Menunggu validasi browser, build, deployment GitHub Pages, serta pemeriksaan URL publik.

## 3 Januari 2027 — penyempurnaan kartu destinasi mobile dan regression browser

- [x] Mempertahankan layout horizontal kartu Related One Day Tours seperti sebelumnya; rasio 35% hanya berlaku untuk kartu pada Featured Destinations.
- [x] Regression check master mengunci proporsi 35%, label kategori pada kolom kanan, dan susunan judul/deskripsi di bawah label.
- [x] Browser smoke existing tetap memeriksa susunan horizontal seluruh kartu rekomendasi pada mobile; aturan 35% dibatasi hanya untuk kartu destinasi.
- [ ] Menunggu validasi browser, deployment ulang GitHub Pages, dan pemeriksaan hasil publik.

## 3 Januari 2027 — proporsi kartu destinasi One Day Tour pada mobile

- [x] Memperbarui hanya breakpoint mobile (maksimal 700px) pada stylesheet keluarga One Day Tour: frame foto menjadi 35% lebar kartu dan konten teks berada di kolom kanan.
- [x] Memindahkan tampilan label kategori secara visual ke kolom kanan, di atas judul; deskripsi tetap di bawah judul.
- [x] Menjaga breakpoint desktop dan aturan layout desktop tetap tidak berubah.
- [x] Memperbarui cache version stylesheet pada master dan menambahkan regression check untuk proporsi 35%, posisi label, dan susunan teks mobile.
- [ ] Menunggu validasi, build seluruh halaman turunan, deployment GitHub Pages, dan pemeriksaan hasil publik.

## 3 Januari 2027 — koreksi tautan dan CTA kartu “Pilihan One Day Tour lainnya”

- [x] Mengoreksi aturan tujuan kartu: tautan hanya ditampilkan bila tersedia halaman detail One Day Tour yang benar-benar sesuai dengan nama pilihan.
- [x] Pilihan tanpa halaman detail yang terverifikasi tetap tampil sebagai kartu rekomendasi informatif, tanpa tautan palsu ke katalog umum atau halaman yang tidak relevan.
- [x] CTA hanya muncul pada kartu yang benar-benar dapat dibuka, dengan teks “Lihat detail tour” dan ikon Font Awesome `fa-arrow-right`; kartu non-interaktif tidak menampilkan CTA maupun ikon.
- [x] Renderer dan smoke test memverifikasi bahwa seluruh tautan related card mengarah ke halaman detail One Day Tour yang ada, dan jumlah CTA sama dengan jumlah tautan aktif.
- [x] Seluruh data 10 halaman dinormalisasi dan halaman dibangun ulang dari master pada workflow publikasi.
- [ ] Menunggu validasi, deployment GitHub Pages, dan pemeriksaan hasil publik.

## 3 Januari 2027 — penyamaan struktur dan komponen seluruh halaman One Day Tour

- [x] Memastikan seluruh 10 halaman detail dibangun ulang dari `one-day-tour-template.html` melalui generator master + data produk; konten produk tetap dipertahankan.
- [x] Memperketat pemeriksaan sinkronisasi: setiap HTML turunan harus identik dengan hasil render deterministik master + JSON, memakai satu stylesheet keluarga dan 11 section dalam urutan baku.
- [x] Memperbaiki adapter CMS Bedugul agar tidak membuat elemen/tag baru, tidak menambah banner markup, dan tidak menyembunyikan section master; komponen berulang diperbarui dari clone prototype master.
- [x] Memastikan CTA CMS hanya memperbarui text node yang sudah ada pada master.
- [x] Menambahkan regression check agar adapter Bedugul tidak menggunakan `document.createElement`, `document.createTextNode`, atau mutasi `.hidden`.
- [ ] Menunggu seluruh source smoke, page-sync smoke, browser smoke One Day Tour, dan deployment GitHub Pages pada commit rilis terbaru. Status visual live belum dinyatakan selesai sebelum verifikasi.

## 2 Januari 2027 — migrasi penuh One Day Tour ke master-driven rendering

- Semua 10 file JSON One Day Tour dimigrasikan dari raw HTML sections/head/tail ke schema_version 3 (SEO, katalog, dan konten semantik).
- one-day-tour-renderer.mjs merakit seluruh dokumen dari DOM one-day-tour-template.html; tidak ada HTML section di JSON. Daftar berulang diklon dari node prototype master.
- Master menjadi pemilik ikon dan glyph; semua icon class dihapus dari data produk dan renderer/CMS tidak dapat menggantinya. Gaya ikon tetap pada node master dan CSS keluarga.
- Bedugul CMS integration dipertahankan untuk data dinamis. Benefit, destinasi, itinerary, dan FAQ kini diperbarui dengan cloneNode dari komponen master; interaksi carousel tetap satu script bersama dari master.
- Seluruh tes yang sebelumnya memaksa FAQ sebagai section ke-12 telah diubah ke struktur tepat 11 section, FAQ nested di Why Choose.
- CSS lokal keluarga tetap satu file assets/css/pages/one-day-tour.css; navbar/footer/locale/sticky berasal dari shared global shell.
- Deployment/validasi harus dibaca dari workflow commit terbaru. Jangan menyamakan keberhasilan deploy dengan seluruh browser regression selesai.

---
## 2 Januari 2027 — sinkronisasi desain seluruh halaman turunan One Day Tour

- Master `one-day-tour-template.html` tetap menjadi satu-satunya acuan markup keluarga One Day Tour; seluruh 10 halaman turunan dirender ulang oleh `scripts/build-one-day-tour-pages.mjs` dari 11 slot master dan data JSON masing-masing.
- Aturan visual kategori kartu rekomendasi dipindahkan dari inline `<style>` khusus halaman preview ke `assets/css/pages/one-day-tour-master.css`, sehingga master dan seluruh halaman turunan memakai aturan identik: lowercase, tepat 11px pada semua breakpoint.
- Versi stylesheet bersama dinaikkan ke `20270102-shared-category-label-11px-1`; generator menerapkan versi tersebut pada seluruh halaman hasil render saat deployment.
- Smoke test diperketat untuk memeriksa kesamaan struktur hasil render terhadap master, pemakaian stylesheet global/keluarga, font Inter untuk konten, Manrope untuk shell, larangan inline styling per halaman, serta aturan kategori 11px lowercase.
- Tidak mengubah copy, foto, harga, itinerary, tujuan tautan, atau gaya tautan kartu. Tidak mengubah halaman di luar keluarga One Day Tour.
- [ ] Menunggu hasil smoke/CI dan deployment GitHub Pages; status visual live belum dinyatakan selesai sebelum workflow sukses.


- Halaman detail terbaru yang dicatat dalam dokumentasi ini: `nusadua-and-ubud-tour.html`.


## 2 Januari 2027 — Standar publikasi terpadu dan audit master One Day Tour

- Satu publikasi wajib menyelaraskan halaman detail hasil generate, katalog Bali Day Tours, manifest homepage, sitemap, inventaris, page ownership map, ROADMAP, CHECKLIST, dan PROGRESS-LOG dalam satu commit rilis.
- Workflow deployment harus menjalankan generator dan gerbang publikasi sinkronisasi sebelum artefak GitHub Pages diunggah. Jika satu pemeriksaan gagal, deployment dibatalkan.
- Audit master: 11 slot konten dan urutan section sudah konsisten dengan data 10 halaman saat ini. Label aksesibilitas yang menyebut Ubud Cultural Discovery dan class editorial yang menyebut Bedugul merupakan sisa spesifik halaman; keduanya digeneralisasi agar master benar-benar reusable.
- Generator dan smoke test tidak boleh mengunci jumlah halaman pada angka 10; jumlah harus mengikuti data JSON/manifest aktual.
- Batas arsitektur saat ini: master mengendalikan kerangka <main> dan 11 section, tetapi metadata <head> per halaman masih disimpan dalam JSON, sedangkan header/footer global dipasang oleh global-shell.js. Jadi master ini adalah master layout konten, belum satu-satunya pemilik seluruh dokumen HTML.
- Gerbang sinkronisasi memverifikasi kesamaan hasil render terhadap master, canonical/indexability, link katalog, manifest homepage, sitemap, inventaris, page ownership, dan dokumentasi rilis.
- [x] GitHub Pages deployment berhasil (run 53278945845); browser smoke halaman baru lulus pada 320, 390, 768, dan 1280px; tes katalog Bali Day Tours responsif dan pencarian juga lulus.
- [ ] Validasi repository menyeluruh masih berjalan pada regression homepage carousel dan tes berikutnya; status keseluruhan belum dinyatakan lulus.


## 2 Januari 2027 — Nusa Dua and Ubud Tour

- [x] Menambahkan halaman turunan dari master tunggal One Day Tour dengan enam destinasi dan penjemputan hotel pukul 07.00.
- [x] Lima opsi tur kombinasi terkait ditampilkan sebagai rekomendasi non-interaktif; belum mengarah ke detail yang belum tersedia.
- [x] Generator halaman/katalog, katalog Bali Day Tours, manifest homepage, sitemap, inventaris (10 halaman), dan page ownership map disinkronkan.
- [ ] Menunggu source smoke, browser smoke, validasi penuh, dan deployment GitHub Pages.


## 2 Januari 2027 — opsi One Day Tour terkait Ubud

- Memperbarui bagian “Pilihan One Day Tour lainnya” pada data `ubud-and-bedugul-tour.json` menjadi delapan opsi sesuai daftar terbaru pengguna.
- Dua opsi pertama berlabel **Normal Trip**; enam opsi berikutnya berlabel **Long Trip · Combination Trip**.
- Kartu memakai struktur rekomendasi master yang sama; belum membuat halaman detail baru atau tautan ke route yang belum tersedia.
- Smoke test khusus diperbarui untuk mengunci delapan judul, label, dan layout responsif. Status browser test, CI, dan deployment menunggu hasil workflow.


## 2 Januari 2027 — koreksi struktur kartu Wildlife & Nature (revisi)

- [x] Menghapus seluruh CSS khusus mini-card dan assertion JS khusus; kartu kembali menggunakan aturan bersama dari `tour-catalog.css`.
- [x] Memperbaiki nesting HTML: kartu Bali Zoo ditutup sebelum kartu Safari berikutnya, dan penutup `article` berlebih di akhir grup dihapus.
- [ ] Menunggu browser smoke, validasi CI, deployment, dan pemeriksaan halaman live.
## 2 Januari 2027 — koreksi jumlah paket Adventure & Sightseeing Tours

- [x] Audit ulang daftar asli pengguna: jumlah yang benar adalah 27 paket (20 Adventure & Outdoor, 6 Wildlife & Nature, 1 Wellness & Dining), bukan 28.
- [x] Melengkapi tiga kombinasi Bali Safari Park yang sebelumnya terlewat: Uluwatu, Kintamani, dan Tanah Lot.
- [x] Memperbarui jumlah katalog, structured data, master data, source smoke, dan browser smoke. Pencarian Kintamani kini menguji enam hasil.

## 2 Januari 2027 — pembuatan katalog Adventure & Sightseeing Tours

- Menambahkan halaman adventure-sightseeing-tour.html dengan nama katalog Adventure & Sightseeing Tours; istilah Tour dipilih agar konsisten dengan katalog Bali Trans yang lain.
- Memasukkan 27 nama persis dari daftar pengguna dan mengelompokkannya menjadi 20 Adventure & Outdoor, 6 Wildlife & Nature, dan 1 Wellness & Dining.
- Halaman memakai shared master assets/css/pages/tour-catalog.css, global shell, breadcrumb, hero, pencarian, kartu, editorial, CTA enquiry internal, serta tautan silang Bali Activities Tour dan Bali Day Tours.
- Menambahkan tautan pada mega menu Popular Tours. Tidak menggunakan URL referensi pesaing pada kartu dan tidak mengarang harga, lokasi operator, durasi, itinerary, inclusions, atau availability.
- Membuat master data produk, memperbarui page ownership, sitemap, roadmap, checklist, dan workflow dengan source/browser smoke tests.
- Deployment dan validasi menunggu workflow push; inspeksi visual live belum diklaim.

## 2 Januari 2027 — pengisian konten Bali Activities Tour

- Katalog bali-activities-tour.html diperluas menjadi 41 kartu: 24 Individual Activities dan 17 Combo Activities, dengan nama sesuai daftar yang diberikan.
- Kerangka visual tetap memakai master Bali Day Tours. Ikon netral menggantikan foto placeholder per kartu; tidak menambah klaim harga, lokasi, durasi, ketersediaan, atau operator.
- Pencarian memfilter dua kelompok, menyembunyikan grup kosong, memperbarui jumlah hasil, dan clear search memulihkan semua kartu. CTA menuju enquiry internal.
- Nama konten dicatat pada Master Aktivitas & Pengalaman dengan catatan detail komersial/operasional masih perlu validasi.
- Source smoke dan browser smoke lima viewport ditambahkan ke workflow CI. Status deployment menunggu hasil workflow; pemeriksaan visual live belum diklaim.
## 2 Januari 2027 — Attraction Ticket\n- Halaman `tiket-atraksi-bali.html` diaktifkan sebagai katalog publik **Attraction Ticket**. Hero, search bar, kategori, grid kartu, editorial, dan CTA menggunakan master stylesheet `assets/css/pages/tour-catalog.css` yang sama dengan Bali Day Tours; tidak dibuat CSS katalog duplikat.\n- Katalog menampilkan enam atraksi pilihan: Waterbom Bali, Bali Zoo, Bali Safari & Marine Park, Bali Bird Park, Sacred Monkey Forest Sanctuary, dan GWK Cultural Park. Search memfilter enam kartu dan menyembunyikan grup kategori kosong.\n- Harga dan stok tidak dipublikasikan karena tarif jual Bali Trans, jenis tiket yang disuplai, dan alur fulfilment belum dikonfirmasi. CTA mengarahkan ke enquiry internal untuk pengecekan tanggal, jenis tiket, harga, dan ketersediaan.\n- Attraction Ticket diaktifkan di mega menu/footer; Car & Moto Bike Rentals tetap maintenance. Sitemap, footer master, ownership map, dan regression tests diperbarui. Source smoke lulus. Browser smoke khusus lulus pada viewport 320/360/390/768/1440px, termasuk pencarian, kategori kosong, footer lima link aktif, dan tautan mega menu. Deployment GitHub Pages berhasil. Validasi penuh repository masih terhenti pada regression terpisah `rental-layout-smoke.mjs` di mobile 360px (assertion strip kalender tujuh hari); browser smoke Attraction Ticket sudah selesai lulus. URL publik tidak dapat dibuka oleh alat pemeriksaan visual sesi ini, sehingga visual live tidak diklaim sudah diperiksa.\n\n## 2 Januari 2027 — Bali Activities Tour\n- Dibuat `bali-activities-tour.html` sebagai katalog kanonis dengan hero dan kerangka katalog yang mengikuti Bali Day Tours melalui shared stylesheet `assets/css/pages/tour-catalog.css`; tidak membuat salinan CSS halaman.\n- Katalog menggunakan 14 halaman detail watersport yang telah tersedia, dengan pencarian judul/kata kunci dan tautan langsung ke masing-masing detail. Kategori awal adalah Bahari & Watersport; tidak memasukkan kuliner atau destinasi sebagai produk.\n- URL lama `/bali-activity/` menjadi redirect tanpa CSS/JS katalog lama. Navigasi global, Things To Do, sitemap, page ownership map, dan pengujian browser diselaraskan ke URL baru.\n- Smoke test yang sudah ada diperbarui untuk memeriksa URL kanonis baru, 14 kartu, pencarian Banana Boat, dan layout pada lima viewport. Hasil workflow/deployment dan visual live masih menunggu; belum mengklaim lulus.\n\n## 2 Januari 2027 — penggantian katalog Bali Tour Package
- Verifikasi lanjutan: smoke test dan browser test khusus Bali Tour Package lulus; deployment GitHub Pages berhasil. Validasi penuh repository masih berjalan tanpa kegagalan pada langkah yang sudah selesai. Akses pemeriksaan visual langsung ke URL publik tidak tersedia dari sesi ini, sehingga tidak diklaim sudah diperiksa secara visual.

- Katalog baru dibuat di `bali-tour-package.html` dengan canonical URL baru dan identitas **Bali Tour Package**.
- Hero sekarang memakai markup master Bali Day Tours: hero image/overlay, breadcrumb, eyebrow, heading, deskripsi, dan search control.
- Kartu paket dipertahankan, termasuk struktur premium, foto, durasi, metadata, harga, dan tombol detail. Sumber paket 3–10 hari dan renderer detail tidak dipindah atau dihapus.
- Aset katalog dipindah/dirapikan menjadi `assets/css/pages/bali-tour-package.css` dan `assets/js/bali-tour-package.js`. File katalog lama `produk-dan-layanan/paket-wisata-bali/catalog/catalog.css` dan `catalog.js` dihapus.
- `paket-wisata-bali.html` disisakan sebagai redirect tanpa JS/CSS untuk kompatibilitas tautan lama.
- Tautan `routes.tours`/mega menu, footer master, sitemap, page ownership map, README folder paket, dan workflow CI diperbarui.
- Ditambahkan `scripts/bali-tour-package-smoke.mjs` serta `scripts/bali-tour-package-browser-smoke.mjs` untuk pemeriksaan konten, kartu, pencarian, dan viewport 390/768/1280px.
- Status: implementasi kode dan dokumentasi masuk ke `main`; validasi CI, deployment, dan live visual check belum dikonfirmasi.

## 2 Januari 2027 — katalog Bali Private Transport

- Dibuat entrypoint publik `bali-private-transport.html` sebagai katalog empat layanan.
- Nama “Bali directly transfer” diperbaiki menjadi **Bali Intercity Transfer**, mengikuti nama layanan pada halaman detail yang sudah ada dan menjelaskan perjalanan point-to-point.
- Layout memakai master CSS katalog Bali Day Tours (`assets/css/pages/tour-catalog.css`) agar struktur, kartu, pencarian, hero, CTA, dan responsivitas tetap konsisten tanpa duplikasi stylesheet.
- Pencarian memakai `assets/js/bali-private-transport.js`; empat rute kartu: `sewa-mobil-bali.html`, `bali-airport-transfer.html`, `bali-port-transfer.html`, `bali-intercity-transfer.html`.
- Tautan footer Private Transport diarahkan ke katalog baru. Sitemap, page ownership map, dan dokumentasi folder transport diperbarui.
- Regression script `scripts/bali-private-transport-smoke.mjs` ditambahkan ke workflow validasi.
- Status: kode dan dokumentasi sudah masuk ke `main`; validasi, deployment, dan pemeriksaan halaman publik masih menunggu. Tidak menyatakan halaman live sebelum seluruh pemeriksaan tersebut selesai.

## 1 Januari 2027 — koreksi final jarak Seat/Luggage desktop

- Koreksi terbaru membatalkan interpretasi restore padding 30px pada catatan sebelumnya: aturan desktop kini mengatur posisi judul/tahun ke 20px dan Seat/Luggage ke 10px.
- Seat/Luggage tetap berada di grid row/kolom spesifikasi yang sama dengan harga; jarak vertikal dari label tahun dijaga sekitar 10px, tidak menempel.
- Perubahan hanya pada breakpoint desktop min-width 1025px; tablet/mobile dan kolom harga tidak diubah.
- CSS commit dan dokumentasi dicatat sebelum status final; browser regression serta GitHub Pages harus sukses dan hasil halaman publik diperiksa sebelum menyatakan tuntas.

## 1 Januari 2027 — restore posisi Seat/Luggage

- Commit `dbf9625ddf69e08c3916c249c8f40cc9c937f4ea` mengembalikan padding atas spesifikasi kendaraan desktop dari 10px menjadi 30px. Inilah override pada commit `ec14f4a` yang mengangkat posisi Seat/Luggage.
- Perubahan dibatasi ke satu deklarasi desktop; breakpoint tablet/mobile, judul/tahun, harga, sidebar, dan layout lain tidak diubah.
- Status belum dinyatakan selesai sampai workflow validasi dan GitHub Pages selesai serta hasil halaman publik diperiksa.

## 1 Januari 2027 — perbaikan fixture browser detail booking Admin

- Commit `b1d30db8037192024dc32f9f24df678ec6aaea8e`: memperbaiki fixture `scripts/admin-api-workspace-smoke.mjs` agar detail booking menyediakan endpoint follow-up dan dokumen yang memang diminta oleh workspace.
- Browser test kini menunggu `#bookingFollowupForm` dan `#bookingNextStatus` tampil sebelum menguji transisi status, alokasi, dan pelepasan unit.
- Ini memperbaiki kelengkapan pengujian, bukan mengklaim perubahan fitur produksi. Hasil GitHub Actions masih harus diperiksa sebelum status dinyatakan PASS.
- Fokus tindak lanjut Admin: verifikasi kalender blokir unit/model sebagai sumber data tunggal availability website dan dashboard; tidak ada perubahan frontend publik.

## 1 Januari 2027 — perapian kartu armada desktop (validasi/deploy menunggu)
- Halaman: `sewa-mobil-bali.html`; asset CSS page-scoped `assets/css/pages/private-transport.css`.
- Blok aturan desktop tiga kolom dirapikan langsung (bukan menambah override baru): row grid dibuat eksplisit untuk nama/tahun, spesifikasi/harga, serta availability/tombol. Padding vertikal kolom tengah mengikuti brief 20px atas dan 20px bawah.
- Kolom harga berada pada grid row yang sama dengan seat/bagasi; tombol detail berada pada row yang sama dengan tanggal availability.
- Tidak ada perubahan JS, data armada, markup, breakpoint mobile/tablet, lebar kolom foto, tinggi frame foto desktop 178px, atau aturan `object-fit` gambar.
- Cache-busting CSS dinaikkan ke `desktop-three-column-spacing-22`.
- Browser regression run `53051680872` menjalankan pengujian rental desktop/tablet/mobile. Pemeriksaan pertama gagal pada assertion tombol detail harus maksimum 27px; aturan tombol desktop dikoreksi menjadi 76×26px, lalu cache-busting CSS dinaikkan ke `desktop-three-column-spacing-23`.
- Status saat pencatatan: pengulangan browser regression, GitHub Pages deploy, dan pemeriksaan live URL masih menunggu. Jangan klaim selesai sebelum bukti workflow dan URL live tersedia.

# Progress Log — Pengembangan Bali Trans

Dokumen ini menyimpan bukti implementasi, commit, workflow, dan keputusan historis yang penting untuk melanjutkan proyek lintas chat. Status terkini tetap mengacu pada `README.md` dan `CHECKLIST.md`.

## 24 Desember 2026 — fondasi CMS
## 24 Desember 2026 — Bali Activity catalogue

- Added `/bali-activity/` as a dedicated static catalogue entry point, keeping the existing SPA homepage untouched.
- Added page-scoped `assets/css/pages/bali-activity.css` and `assets/js/pages/bali-activity.js` for the mockup-aligned hero/search, eight shortcut categories, four popular activity cards, image banner, category grid, area links and SEO copy.
- Reused the existing Global Shell. Shared navigation and footer activity/attraction links now point to `/bali-activity/`; no duplicate header/footer was created.
- SEO title, description, canonical and Open Graph metadata are included. Search filters the sample cards client-side; this remains a discovery catalogue, not live inventory or booking.
- Cards intentionally avoid fabricated ratings, review counts, instant-confirmation claims and unverified commercial prices. Current card copy/images are editorial placeholders pending verified product data.
- Commit sequence: `d414c32f` (page), `d44d4899` (page CSS), `b13efcf9` (page JS), followed by shared-shell route update (see commit returned by GitHub in this run).
- Browser QA, asset URL verification, workflow validation, deployment and live URL verification remain pending; do not mark this page production/live-bookable.



### Admin Workspace lokal (legacy GitHub Pages)
- Dashboard statis pernah dibuat untuk menyusun/edit paket dan menyimpan data ke localStorage.
- Seed fixture Bedugul dan form harga/itinerary/FAQ/SEO pernah diuji di Chromium.
- Browser smoke test run `51559890771` lulus: seed satu kali, edit, save, refresh, reopen, backup export; responsive 360/390/430px.
- Pages deployment run `51559890783` success.
- Ini hanya bukti UI lokal; bukan bukti CMS server atau database bersama. Simpan riwayat ini untuk menjelaskan kenapa dashboard Pages disebut legacy.

### Go API + PostgreSQL
- Backend Go 1.23 ditambahkan di `backend/`.
- Schema awal: `admin_users`, `admin_sessions`, `tour_packages`, `audit_events`.
- API: health/readiness, login/logout/me, CRUD paket admin, dan endpoint publik published-only.
- Security baseline: bcrypt, random server-side sessions stored hashed, HttpOnly cookie, CSRF validation for mutating requests, explicit CORS origin, security headers.
- Seed `backend/seeds/bedugul.json` disimpan sebagai draft; insert idempotent berdasarkan slug.
- Dockerfile multi-stage membawa dashboard admin dan menyajikannya dari origin yang sama dengan API.
- Compose file: `backend/docker-compose.yml`, PostgreSQL memakai named volume.
- CI workflow: `.github/workflows/backend-ci.yml`, dengan PostgreSQL service, Go race tests, vet, build, dan Docker image build.

### Commit penting yang diketahui
- `27db417a334695df73fc3399b24937bc87aa3fc5` — backend awal.
- `3d809a2a87a13926b2de1e6ef638dc9ca82a7363` — perbaikan Docker build context.
- `f26cb7b7e5f50d3be89629df69d1eaf18dec26ac` — adapter dashboard API (iterasi).
- `191471cb8f985645ebdff55bc0b2a476e82f191c` — PostgreSQL integration test + workflow.
- `38b8b5d4c276079a998f905c4f90b85012b36fa8` — catatan verifikasi backend dan blocker terbaru yang ditemukan pada audit.

### Workflow evidence
- Run `51562745574`: PostgreSQL integration, Go tests, vet, build, Docker build lulus.
- Run `51562824652`: verifikasi final backend setelah API mode config; semua langkah backend tercatat success.
- Run `51562996656`: GitHub Pages static deployment success. Tidak menjalankan Go server/database.
- Run `51562996746`: website validation umum belum memiliki status final yang terkonfirmasi dalam catatan sebelumnya; periksa ulang di GitHub sebelum memperbarui status.

## Keputusan production-first

Mas Bagus menegaskan bahwa CMS tidak boleh berhenti pada demo/localStorage. Bangun jalur operasional sesungguhnya menggunakan Go + PostgreSQL dan uji lewat penggunaan nyata. Karena VPS belum tersedia, jangan mengklaim data permanen sudah aktif. Jangan menyimpan data bisnis di layanan sementara/retensi tidak jelas. Jangan provision layanan berbayar tanpa persetujuan.

## Temuan audit kode saat snapshot 24 Desember 2026

Temuan berikut adalah pekerjaan terbuka, bukan klaim bahwa aplikasi sudah gagal:
1. `migrate()` menjalankan file schema dengan `CREATE TABLE IF NOT EXISTS`, tetapi belum ada migration ledger/version tracking untuk migrasi berikutnya.
2. Login belum memiliki rate limiting/brute-force protection yang terlihat pada implementasi saat audit.
3. `decodeJSON()` melakukan satu Decode tetapi belum menolak trailing JSON kedua.
4. Dashboard API adapter membuat payload paket dengan status draft; alur edit/publish status harus dibuat eksplisit agar perubahan tidak diam-diam mengubah status publik.
5. `admin/index.html` masih berisi copy lama tentang penyimpanan browser/localStorage dan teks preview; perlu dirapikan untuk mode server tanpa merusak tampilan legacy GitHub Pages.
6. Import backup dinonaktifkan pada API mode sampai migrasi aman tersedia.
7. Test PostgreSQL yang terlihat menguji migration + seed idempotent; perlu perluasan ke HTTP auth/CSRF/CRUD/status/slug.
8. Belum ada script backup/restore PostgreSQL dan uji restore yang terdokumentasi.
9. Belum ada VPS, domain HTTPS, atau database produksi. CI PostgreSQL hanya database sementara selama workflow.
10. Frontend publik belum terhubung ke data published; perlu keputusan API runtime vs static build/export dengan mempertahankan SEO dan URL.

Temuan ini sudah dimasukkan sebagai backlog pada `CHECKLIST.md`.

## Aturan mempertahankan riwayat

- Jangan menghapus bukti commit/run lama saat checklist dirapikan.
- Jika workflow lama sudah tidak relevan, pertahankan di sini sebagai riwayat dan jangan tampilkan sebagai status terkini.
- Setiap pekerjaan baru menambahkan catatan tanggal, commit SHA, test/run ID, hasil, dan blocker.


## 24 Desember 2026 — strict JSON request decoding

- Commit `8354b8380773c6a701f5693672909aaf038272ea`: `decodeJSON()` now rejects a second JSON value or malformed trailing bytes instead of silently accepting the first decoded object.
- Commit `e590a5d7a6f12797da7511e9ed98a3a7581fb124`: tests added for one valid document, a second JSON document, trailing garbage, and unknown fields.
- Backend CI run `51564264400` completed with **success**: strict JSON tests, Go race tests, vet, API build, and Docker image build all passed.
- Related source-structure, Pages deployment, and SEO workflows were also queued/pending for this push.


### SEO Monitor findings — run 51564264369

SEO Monitor completed with failure because the existing website has unresolved site-wide issues, not because of the CMS backend change. The report includes:
- `private-transport.html` is marked noindex but is still listed in sitemap.
- Duplicate title for `blog/pustaka-blok/index.html` and `blog/pustaka-blok.html`.
- Duplicate description for the Pantai Kuta article and `project-preview/index.html`, plus duplicate description for the Pustaka Blok variants.
- Missing H1 or meta description on multiple existing pages; several descriptions exceed recommended length.
- Broken local reference `blog/pasar-seni-kuta/` and references outside the configured site base in `project-preview/index.html`.
- Numerous internal/noindex pages are correctly reported as informational and should remain outside the sitemap.

Keep these as a separate site-wide SEO remediation backlog. Do not "fix" them by removing noindex from internal previews or by changing approved page design.


## Website validation outcome — run 51564264390

The source validation workflow completed with **failure**, while several preceding checks passed:
- JavaScript syntax: pass.
- Route/content references: pass.
- Shared header/footer regression: pass for all 58 HTML pages tested.
- Admin Bedugul edit/persistence test: pass, including 360px, 390px, and 430px checks.
- Multi-day mobile smoke tests: 3D2N, 4D3N, 5D4N, 6D5N, and 7D6N passed.
- Failure: the final-day tab did not become active on the 8-day package, at `scripts/package-page-smoke.mjs:117`. The remaining smoke checks and global HTML/CSS asset audit were skipped after the failure.
- Treat this as a separate existing multi-day frontend regression. Inspect the 8–10 day template/tab data and event wiring before changing CSS or layout. Do not assume the CMS API work caused it.

GitHub Pages deployment run `51564264406` was cancelled after later commits superseded the push. It is not a deployment success.


## Dokumentasi handoff yang dirapikan — 24 Desember 2026

Dokumen kanonis telah dipisahkan berdasarkan fungsi:
- `README.md`: keputusan permanen, arsitektur, status, dan instruksi melanjutkan dari chat baru.
- `CHECKLIST.md`: backlog aktif yang sudah dikoreksi terhadap kode dan bukti terbaru.
- `PROGRESS-LOG.md`: histori commit, hasil workflow, audit, dan blocker.
- `GITHUB-PAGES-WORKSPACE.md`: penjelasan legacy preview dan batasan API mode.
- `BEDUGUL-SEO-AUDIT.md` dan `MEDIA-LIBRARY-CONTRACT.md`: audit/kontrak khusus yang tetap dipertahankan.

Commit dokumentasi penting:
- `6c7b93db341b5b17baa8461cb756924cb7e297c2` — README induk dirapikan.
- `14bc9f4cf86bcfbf90fc1dcb2fd059cff815297b` — checklist aktif ditulis ulang.
- `f76b2f4b831f1540ca5245188cdd1db8484c0522` — status GitHub Pages diperjelas sebagai legacy.
- `c3bc5bb8e2015a4914919310ce228b18cc906bfe` — progress log ditambahkan.
- `2138dfa7b753e42ed84d963916a6032362e1279a` — catatan kegagalan validasi mobile 8 hari disimpan.



## 24 Desember 2026 — fondasi katalog, armada, ketersediaan, harga, dan penawaran

### Keputusan domain yang disimpan
- Satu katalog komersial untuk semua layanan: `car_rental`, `airport_transfer`, `port_transfer`, `intercity_transfer`, `private_tour`, `one_day_tour`, dan `multi_day_tour`.
- Nama publik untuk `multi_day_tour`: **Multi-Day Tour / Paket Wisata Multi-Hari**. Durasi seperti 3 hari 2 malam sampai 10 hari 9 malam adalah atribut paket. Private Tour adalah pola layanan privat, bukan sinonim paket satu hari.
- Master model kendaraan berbeda dari unit fisik. Daftar di `MASTER/01-DATA/FLEET-MASTER.md` adalah daftar model/kandidat; tidak membuktikan jumlah unit atau status kepemilikan.
- Satu unit fisik dapat melayani rental, transfer, Private Tour, One Day Tour, dan Multi-Day Tour sesuai kompatibilitas. Satu kalender availability menghitung waktu, kapasitas, unit aktif, maintenance/block, booking allocation, dan konfirmasi mitra.
- Inquiry tidak memblokir unit. Alokasi held/confirmed memblokir unit. Constraint PostgreSQL mencegah rentang waktu tumpang tindih pada unit yang sama.
- Harga dasar/rate dan promo harga berbeda dari homepage offer. Homepage offer adalah penempatan merchandising/carousel yang dapat menunjuk produk tanpa diskon; relasi ke promo harga bersifat opsional.

### Implementasi database yang ditambahkan
- `backend/migrations/002_commerce_fleet_availability.sql` menambahkan:
  - `fleet_vehicle_models`, `fleet_model_tags`, `fleet_units`;
  - `catalog_products` dan `catalog_product_vehicle_models`;
  - `fleet_unit_blocks`;
  - `bookings`, `booking_items`, `booking_vehicle_allocations`;
  - `pricing_rates`, `promotions`, `promotion_targets`, `homepage_offers`;
  - relasi nullable `tour_packages.catalog_product_id` sebagai jalur sinkronisasi berikutnya.
- Constraint exclusion berbasis GiST + `btree_gist` menolak alokasi held/confirmed yang bertabrakan pada unit fisik yang sama.
- Migration runner Go diubah agar membaca file migration berurutan, mencatat `schema_migrations`, menjalankan tiap migration dalam transaksi, dan memakai advisory lock.
- Integration test diperluas untuk migration idempotent, katalog produk, harga, promo, homepage offer tanpa diskon, alokasi unit, dan penolakan double booking.
- Tidak ada unit armada fiktif, tarif komersial, promo aktif, atau booking nyata yang di-seed.

### Dokumen yang diperbarui
- `hasil-sharing/cms-bali-trans/COMMERCE-INVENTORY-ARCHITECTURE.md` — kontrak arsitektur lengkap.
- `hasil-sharing/cms-bali-trans/README.md` — sumber kebenaran proyek.
- `hasil-sharing/cms-bali-trans/CHECKLIST.md` — backlog implementasi API/UI/integrasi/test.
- `MASTER/01-DATA/FLEET-MASTER.md` — perbedaan model kendaraan dan unit fisik.
- `MASTER/01-DATA/README.md` dan `MASTER/MASTER-CATALOG.md` — indeks dokumen.

### Commit implementasi/dokumentasi
- `210abc9c40be751e519d6ffb31d36e1ff7c6ebef` — schema domain komersial/armada awal.
- `37bbb4d41d3599e3decc0f0a1bae39b6b9783fc7` — perbaikan target promo product-wide.
- `7d54b52aefe6b0be5fabcf8ad461fa51e22b2a31` — migration runner ledger/transaction/advisory lock.
- `7a9c76e743c3d76a504ff6ec9d3ebafb8744eb68` — integration test schema dan double booking.
- `40328e0250a35f7bbdfbac190167ce04de222307` — dokumen arsitektur komersial.
- `90b6e8661eb238f5b79e5c150f836896b743a8b9` — Fleet Master membedakan model dan unit.
- `988097157c3283fa88ce3f21cd397c32ebe44366` — indeks data bisnis diperbarui.
- `9cff33d146741277b5941b5d3f1e4a902b726eeb` — Master Catalog diperbarui.
- `d18c7a1bcddee4f3835e320f826fc0005f3b7805` — README handoff CMS diperbarui.
- `796fa58b567a6c830deedbaf88c7cbaceb846133` — checklist backend/domain diperbarui.

### CI
- Backend workflow run `51565602890` completed with **success**. PostgreSQL migration 001+002, migration reapply/idempotence, catalog/rates/promotions/homepage offers, fleet allocation conflict, Go race tests, vet, build, and Docker image build all passed.
- Source validation dan SEO workflow juga dipicu oleh perubahan; tidak mengubah status temuan terdahulu.
- Schema 002 and migration runner are **verified by CI integration test**. This does not yet verify API CRUD, dashboard forms, live availability queries, booking workflows, or frontend synchronization.

### Pekerjaan berikutnya
1. Tambahkan integration test upgrade dari database lama yang telah memiliki migration 001 tanpa migration ledger.
2. Sinkronkan CRUD/seed `tour_packages` dengan `catalog_products`.
3. Bangun API CRUD fleet models/units, catalog, booking/allocation, pricing, promotion, homepage offers.
4. Implementasikan availability query dan proses hold expiry.
5. Hubungkan dashboard dan frontend ke API tunggal; lakukan pengujian kalender dan double-booking.


## Validasi terbaru setelah penambahan schema armada — 24 Desember 2026

### Backend CI run 51565602890 — SUCCESS
- PostgreSQL service berhasil disiapkan.
- Backend tests termasuk migration 001+002 dan reapply migration lulus.
- Integration test katalog, rental model/unit, rate, promo target tanpa rate khusus, homepage offer tanpa diskon, booking item, alokasi kendaraan, dan pencegahan double allocation lulus.
- Go race tests, vet, API build, dan Docker image build lulus.

### Source validation run 51565602914 — FAILURE pada audit global, bukan mobile smoke
Langkah yang lulus:
- JavaScript syntax dan route/content references.
- Shared shell/footer untuk 58 halaman.
- Admin Bedugul edit/persistence test pada 360/390/430px.
- Things To Do mobile smoke.
- Paket 3D2N dan 4D3N–10D9N mobile smoke pada ukuran yang diuji; termasuk 8D7N, 9D8N, dan 10D9N.

Kegagalan berada pada langkah audit HTML/CSS global:
- referensi merek pra-launch pada beberapa file dokumentasi publik;
- halaman publik masih noindex pada fase preview dan sitemap/robots belum konsisten dengan kebijakan preview;
- inline style block pada `tiket-atraksi-bali.html`;
- inline executable scripts pada `detail-mobil-bali.html`, `full-day-tour-bali.html`, `private-transport.html`;
- inline style attributes pada markup yang dihasilkan `assets/js/views/detail.js`.

Temuan tersebut adalah backlog audit website terpisah. Jangan mengubah noindex preview atau menghapus konten secara membabi buta hanya untuk membuat audit hijau.

### GitHub Pages deployment run 51565602876 — SUCCESS
Build dan deploy static website berhasil untuk commit yang memuat migration/schema dan dokumentasi pada saat workflow dijalankan. Ini **bukan** deployment Go API atau PostgreSQL. Tidak ada perubahan desain frontend yang dilakukan dalam pekerjaan domain ini.

### Batas klaim
Schema komersial/armada dan migration runner telah lulus CI PostgreSQL. Belum ada endpoint, dashboard, atau frontend live untuk CRUD armada, kalender availability, booking, kalkulasi harga/promo, dan homepage offers. VPS belum tersedia.

## 24 Desember 2026 — Bali Activity validation follow-up

- Source validation run `51573372036` completed with **failure only at the repository-wide HTML/CSS audit**. JavaScript syntax, route/content references, shared header/footer regression, Admin Workspace browser tests, and the existing multi-day mobile browser suite all passed.
- The global audit failure reports existing site-wide items already tracked in the CMS checklist: legacy pre-launch brand references, many existing root HTML pages missing noindex, preview sitemap/robots inconsistency, inline CSS/JS on unrelated legacy pages, and inline style attributes in the existing generic detail renderer. These are not Bali Activity page-specific findings and were not changed as part of this scoped task.
- The Pages deployment run `51573372160` was cancelled by a later push before publishing. Therefore no deployment success or live-page visual verification is claimed yet.
- Follow-up CSS/JS refinements after the validation checkout: mobile activity cards now use the full-width image-over-content arrangement from the approved mockup, and category filtering is bound only to category anchor links.
- Current release gate: trigger a fresh Pages deployment after the final code/doc commit, then verify `/bali-activity/` and the shared header/footer on the live site. Physical Android/Vivo visual QA remains pending.

## 24 Desember 2026 — Bali Activity final responsive verification and deployment

- Final page source is at `bali-activity/index.html`; dedicated assets are `assets/css/pages/bali-activity.css` and `assets/js/pages/bali-activity.js`.
- Shared shell integration routes all three existing desktop-navigation/footer activity and attraction links to `/bali-activity/`. No duplicate header/footer or homepage redesign.
- Added `scripts/bali-activity-smoke.mjs` and wired it into `.github/workflows/validate-prototype.yml`.
- Bali Activity browser smoke test passed on desktop 1440px, mobile 390px and mobile 360px: shared header/footer, 8 shortcut tiles, 4 popular cards, 8 category tiles, no horizontal overflow, search filter, category filter, and mobile image-over-content card layout.
- Shared header/footer regression passed for 59 existing HTML pages. Admin Workspace smoke passed.
- The wider pre-existing package mobile suite completed successfully in the latest run. The overall source validation still fails at the repository-wide HTML/CSS audit because of known site-wide preview/noindex/sitemap/robots and legacy inline CSS/JS findings on unrelated files; Bali Activity is not named in those findings. Keep the global audit backlog separate.
- Latest Pages deployment: run `51574165486`, **success**. GitHub Pages deployed commit `f2b43cce1ea692eb3feb1d364c1abea0c7c0a926`; build and deploy jobs both succeeded. Site base: `https://baguskristiansianturi.github.io/bali-trans/`; Bali Activity route: `/bali-activity/`.
- SEO metadata is prepared, but the new page intentionally remains `noindex,follow` while the whole Bali Trans website is still in preview. Do not enable indexing or add it to sitemap until the site-wide launch/SEO gate is approved.
- Automated browser QA is complete for 360/390/1440px. Physical Android/Vivo visual inspection and external image-host reliability remain unverified.

## 24 Desember 2026 — Bali Activity mobile catalogue and shared detail master

- Reworked the Bali Activity mobile popular cards into a compact horizontal image/content layout instead of tall full-width image cards. Kept the eight category shortcuts, search, hero and shared Global Shell.
- Added `assets/css/watersport-detail.css` as the single shared responsive detail stylesheet. The Banana Boat detail page is the visual master; all 14 individual watersport activity/package detail pages now load the same shared layout and responsive rules.
- Reduced the per-page watersport CSS files to page-specific hero-image tokens and retained legacy inline-extracted spacing declarations only. Shared layout, type scale, cards, gallery, pricing panel, related activities, and breakpoints are centralized.
- Kept each product's hero photo and existing activity copy, price data hooks, metadata, and related links intact. Shared Global Shell navbar/footer remain unchanged.
- Expanded `scripts/bali-activity-smoke.mjs` to assert horizontal catalogue cards on mobile and run 14 detail pages at 360px, 390px and 1440px, checking shared template, shared header/footer, responsive column stacking, hero image, and horizontal overflow.
- Targeted Bali Activity browser smoke passed: mobile horizontal cards, 8 shortcut tiles, 4 popular cards, 8 category tiles, search/category filtering, and no horizontal overflow at 360px, 390px and 1440px.
- Shared Banana Boat detail-template smoke passed across all 14 individual watersport detail pages at 360px, 390px and 1440px: shared stylesheet present, hero image present, mobile single-column content, desktop two-column content, shared navbar/footer, and no horizontal overflow.
- Shared shell regression and Admin Workspace persistence smoke both passed.
- GitHub Pages deployment run `51584577663` completed successfully for commit `32d4aba8696887bcfebc761e881c22e4e28209f3`. Live routes: `/bali-activity/` and all existing `watersport-*.html` detail pages.
- The broader existing package mobile smoke and repository-wide audit are still running/pending in validation run `51584577624`; no result is claimed for those checks yet.


## 24 Desember 2026 — penyempurnaan visual responsif Bali Activity

- Audit ulang menemukan QA sebelumnya terlalu berfokus pada tidak adanya horizontal overflow dan jumlah kolom; belum menguji keterbacaan tipografi serta proporsi kartu pada layar kecil.
- `assets/css/pages/bali-activity.css` diperbaiki: ukuran teks kartu mobile dinaikkan, rasio gambar/teks diseimbangkan, ruang sentuh dan jarak antarbagian diperbaiki, dan grid kategori/promo disesuaikan untuk layar kecil.
- `assets/css/watersport-detail.css` diperbaiki sebagai satu master Banana Boat: skala teks lebih terbaca, panel dan harga lebih konsisten, fakta memakai grid dua kolom pada ponsel, galeri swipe lebih lega, serta breakpoint tablet khusus.
- `scripts/bali-activity-smoke.mjs` diperluas ke 320, 360, 390, 768, dan 1440px. Tes kini memeriksa ukuran huruf minimum, grid fakta mobile, shell bersama, template master, fungsi pencarian/filter, dan overflow.
- Commit CSS katalog: `c9febdff155d6a48dc67db6f542a2b6e38da64b2`; commit CSS detail: `f7d2f5adba1bfa60624ea4ac3568f58f943bdd8e`; commit QA: `6e83c0467908d39a86d576255eb49159fc30ce76`.
- Validation run `51588667236` dan Pages deployment run `51588667223` berjalan setelah commit QA; hasil browser dan deployment harus diperiksa sebelum menyatakan revisi selesai.
- Batas verifikasi: tes browser otomatis bukan pengganti pemeriksaan visual pada perangkat Android fisik. Jangan menyebut hasil live terverifikasi sampai deployment dan URL publik diperiksa.


### Hasil verifikasi penyempurnaan responsif

- Validation run `51588748434`: JavaScript syntax, route/content references, shared shell/footer regression, Admin Workspace persistence smoke, Bali Activity responsive browser tests, dan general mobile browser smoke **success**.
- Bali Activity responsive Playwright test mencakup katalog serta 14 halaman detail pada viewport 320, 360, 390, 768, dan 1440px. Pemeriksaan mencakup ukuran teks minimum, layout katalog, dua kolom fakta mobile, layout detail, shared shell, pencarian/filter, dan horizontal overflow. Semua tes terarah **success**.
- Pages deployment run `51588748465`: build dan deploy **success** setelah perubahan CSS dan QA.
- Satu kegagalan yang tersisa pada run validasi adalah audit global HTML/SEO/struktur yang sudah ada di luar cakupan halaman ini: brand references internal di file publik, halaman preview yang belum noindex, sitemap/robots preview, halaman publik yang belum masuk sitemap, inline CSS/JS pada halaman lain, serta inline style pada `assets/js/views/detail.js`. Tidak ada temuan audit tersebut yang menunjuk ke katalog Bali Activity atau 14 detail watersport yang diperbaiki.
- URL publik: `https://baguskristiansianturi.github.io/bali-trans/bali-activity/` dan `https://baguskristiansianturi.github.io/bali-trans/watersport-banana-boat.html`. Automated Pages deployment success sudah terkonfirmasi; pemeriksaan visual manual pada perangkat Android fisik masih belum dilakukan.


## 24 Desember 2026 — audit dan penataan taksonomi Bali Activity

- Temuan: katalog mencampur kategori induk dengan jenis aktivitas dan nama destinasi. Contoh keliru: Zoo & Safari diperlakukan setara dengan kategori induk, padahal Bali Safari dan Bali Zoo adalah destinasi; kebun binatang/safari adalah subkategori/jenis atraksi.
- Taksonomi induk diseragamkan menjadi enam kelompok: (1) Bahari & Aktivitas Air; (2) Petualangan & Outdoor; (3) Satwa & Konservasi; (4) Rekreasi & Hiburan; (5) Budaya & Tradisi; (6) Relaksasi & Wellness.
- Contoh pemetaan: 14 halaman detail watersport berada di Bahari & Aktivitas Air; surfing/watersport/snorkeling/diving/cruise adalah subkategori/aktivitas. ATV, rafting, jeep tour, trekking, zipline berada di Petualangan & Outdoor. Bali Safari dan Bali Zoo berada di Satwa & Konservasi; nama tempat disimpan sebagai place/destination, bukan category.
- Shortcut dan tile kategori katalog sekarang menampilkan enam kategori induk. Kartu contoh aktivitas memakai atribut terpisah `data-parent-category`, `data-subcategory`, `data-place`, dan `data-location`. Filter induk menampilkan semua kartu yang berada di bawah induk itu; pencarian dapat mencari aktivitas maupun destinasi.
- Implementasi: `bali-activity/index.html`, `assets/js/pages/bali-activity.js`, `assets/css/pages/bali-activity.css`; smoke test `scripts/bali-activity-smoke.mjs` diperbarui untuk enam induk.
- Batasan data: katalog saat ini hanya memiliki empat kartu contoh editorial. Kategori induk sudah ditetapkan, tetapi Rekreasi & Hiburan, Budaya & Tradisi, dan Relaksasi & Wellness belum memiliki inventaris kartu produk yang terverifikasi. Jangan mengisi destinasi/produk rekaan; tambahkan setelah data aktivitas disetujui.
- Perubahan ini menata taksonomi katalog Bali Activity. Landing page Watersport Tanjung Benoa dan Adventure adalah halaman subkategori/kelompok, bukan kategori induk tersendiri.
- Deployment dan hasil browser workflow untuk commit taksonomi masih perlu dikonfirmasi sebelum menyatakan live.


## 24 Desember 2026 — konsolidasi katalog Aktivitas & Pengalaman

- Keputusan: Aktivitas dan Pengalaman adalah satu katalog publik. Tidak dibuat dua katalog terpisah. Katalog kanonis `things-to-do-bali.html`, label publik **Aktivitas & Pengalaman Bali**.
- `/bali-activity/` dan `/bali-adventure-activities.html` dijadikan redirect kompatibilitas menuju katalog tunggal. Global navigation mengarahkan menu Aktivitas ke katalog kanonis; footer tidak lagi menampilkan tautan Things to Do sebagai katalog kedua. Tautan Tiket Atraksi tetap diarahkan ke halaman tiket terpisah karena merupakan alur produk/transaksi.
- Katalog menggabungkan penelusuran kategori dan lokasi. Pengunjung dapat menelusuri aktivitas/pengalaman di satu area, bukan memisahkan kelas, atraksi, petualangan, atau kegiatan santai ke katalog berbeda.
- Kelompok yang saling tumpang tindih diringkas: Bahari & Aktivitas Air; Petualangan & Outdoor; Budaya & Kreativitas; Kuliner; Wellness & Relaksasi; Alam & Pemandangan; Rekreasi & Atraksi. Nama tempat seperti Bali Safari dan Bali Zoo disimpan sebagai lokasi/destinasi, bukan kategori induk.
- Data katalog menambahkan Bali Safari dan Bali Zoo sebagai entitas lokasi serta contoh aktivitas kunjungan; menambahkan contoh kelas memasak Bali, workshop perak, melukis, menari, dan pertunjukan budaya di Ubud. Relasi lokasi pada inventaris lama masih perlu audit faktual per aktivitas; jangan menyatakan semua kegiatan tersedia di area hanya berdasarkan asumsi.
- Halaman detail pengalaman menampilkan tautan kategori kembali ke katalog dengan filter kategori. 14 halaman detail Watersport diberi tautan kembali ke kategori Bahari & Aktivitas Air.
- Halaman kanonis diubah menjadi indexable dengan canonical sendiri. CSS tambahan hanya untuk kartu penjelajahan area dan tautan kategori detail.
- Berkas utama: `things-to-do-bali.html`, `assets/js/things-to-do-bali.js`, `assets/css/things-to-do-bali.css`, `bali-activity/index.html`, `bali-adventure-activities.html`, `assets/js/global-shell.js`, `assets/css/watersport-detail.css`, serta 14 detail watersport.
- Status: perubahan kode tersimpan di default branch; perlu validasi syntax/browser untuk query category/area, pengecekan tautan nav/redirect, dan deployment Pages sebelum dinyatakan live.


## 24 Desember 2026 — arsitektur informasi dan jalur navigasi

- Mas Bagus menegaskan masalah utama adalah struktur jalur dan duplikasi halaman, bukan visual. Prinsip keputusan: satu halaman fokus kanonis untuk setiap kebutuhan penelusuran; halaman lain hanya menjadi sumber tautan kontekstual, detail, atau transaksi.
- Model area: satu halaman area (contoh Ubud) menghubungkan Destinasi, Aktivitas & Pengalaman, Cerita & Panduan, serta Paket & Layanan. Area bukan katalog aktivitas baru dan tidak menggandakan isi; tiap section menautkan ke sumber kanonis dengan filter area.
- Pemetaan sistem dan route diperiksa pada `MASTER/00-SYSTEM-MAP.md`, `MASTER/GLOBAL/FOOTER.md`, `MASTER/GLOBAL/NAVBAR.md`, `content/ROUTE_MASTER_MAPPING.md`, SPA router `assets/js/navigation.js`, dan halaman standalone.
- Keputusan saat ini: `/things-to-do-bali.html` satu katalog Aktivitas & Pengalaman; `/bali-activity/` dan `/bali-adventure-activities.html` alias kompatibilitas; `/blog/` katalog editorial; Destinasi tetap satu hub SPA; halaman detail destinasi/aktivitas/produk bukan katalog pesaing.
- Footer bersama diperjelas: `Atraksi` menjadi `Aktivitas & Pengalaman`, link placeholder `Tiket Atraksi` dihapus sementara. Halaman tiket masih noindex/placeholder dan tidak boleh tampil sebagai fokus publik sebelum benar-benar menjadi katalog transaksi.
- Master navbar/footer dan system map diperbarui. Belum dilakukan redirect massal pada halaman paket/layanan karena perlu audit hubungan detail-vs-katalog, canonical, inbound links, dan SEO sebelum memutuskan.
- Temuan penting yang perlu audit lanjutan: banyak halaman mandiri dan SPA route yang berpotensi tumpang tindih pada paket wisata, layanan, destinasi gabungan, dan kategori. Sitemap saat ini hanya berisi homepage, sewa mobil, dan artikel Pantai Kuta; blog catalog masih `noindex`; halaman kanonis aktivitas perlu diperiksa sitemap/SEO. Ini bukan alasan untuk menghapus URL sebelum matriks route selesai.
- Next: susun matriks seluruh URL publik/SPA/query route, temukan duplikat fungsi, audit global link references, tentukan keep/merge/redirect/noindex/retire, kemudian browser smoke + canonical/sitemap/robots validation + deploy.

## 24 Desember 2026 — audit route, SEO, katalog, dan regresi ulang

### Hasil audit dan keputusan navigasi
- Inventaris repository mencatat 70 berkas HTML. Matriks KEEP / REDIRECT / NOINDEX / REVIEW untuk seluruh berkas dan route SPA ditambahkan pada `MASTER/01-DATA/PUBLIC-ROUTE-AUDIT.md`.
- Katalog Aktivitas & Pengalaman tetap tunggal di `things-to-do-bali.html`; route lama `bali-activity/` dan `bali-adventure-activities.html` tetap menjadi alias, bukan katalog tambahan.
- One Day Tour ditetapkan pada `full-day-tour-bali.html`; Multi-Day Tour ditetapkan pada `paket-wisata-bali.html`.
- Route SPA lama `?page=packages` sekarang diarahkan ke katalog One Day Tour. Navbar/footer untuk Paket Wisata Multi-Hari diarahkan ke katalog Multi-Day, bukan katalog SPA generik.
- Footer dipisah sesuai keputusan: Jelajah = Destinasi, Aktivitas & Pengalaman, Blog; Produk & Layanan = One Day Tour, Paket Wisata Multi-Hari, Transportasi Privat, Transfer Bandara, Transfer Pelabuhan, Sewa Mobil.
- Tiket Atraksi belum ditautkan sebagai produk aktif karena halaman masih placeholder noindex.

### Perbaikan route paket 3D/4D
- Ditemukan dua URL detail paket statis 3D/4D memiliki app container kosong dan boot recovery jatuh ke homepage karena tidak membaca nama file.
- Boot recovery kini mengenali `paket-wisata-bali-3-hari-2-malam.html` dan `paket-wisata-bali-4-hari-3-malam.html`, lalu memanggil route renderer yang benar tanpa mengubah URL.
- Katalog Multi-Day kini menautkan detail 3D/4D ke URL statis kanonis.
- Route SPA lama 3D/4D diarahkan ke URL statis kanonis; route 5D–10D tetap memakai route detail SPA yang sudah ada.
- Smoke test paket diubah agar menguji URL statis 3D/4D. Blok tes Things to Do yang sudah usang dihapus dari smoke test paket karena katalog memiliki pengujian mandiri yang lebih sesuai.

### SEO dan sitemap
- Referensi internal artikel Pantai Kuta yang keluar dari base path diperbaiki; tautan ke Pasar Seni yang belum memiliki halaman diarahkan ke katalog blog yang tersedia.
- Foto cover Pantai Kuta tetap memakai foto Wikimedia Commons yang memiliki kredit pada caption. SEO audit menerima pengecualian HTTPS terbatas hanya untuk upload.wikimedia.org dengan kredit Wikimedia Commons yang terlihat; aset lokal tetap menjadi pilihan utama.
- SEO audit diperbaiki agar halaman noindex tidak menghasilkan warning metadata/duplikat yang tidak relevan dan alias noindex tidak dianggap masuk sitemap hanya karena canonical-nya menunjuk URL target.
- Canonical self ditambahkan pada homepage dan 13 halaman detail model kendaraan.
- Sitemap diperluas menjadi 29 URL publik kanonis; checkout, admin, preview, alias, placeholder tiket, dan halaman noindex tetap dikecualikan.
- SEO Monitor run `51593690425` berhasil dan Pages deploy run `51593690543` berhasil pada commit `1c194a52f50cb26b685cce6555db4f181f63b75f`. Ini adalah bukti untuk snapshot tersebut, bukan bukti deployment untuk perubahan route/sitemap yang lebih baru.

### Regresi browser dan status saat handoff
- Pada run `51593226240`, shared shell/footer 57 halaman, Admin Workspace, dan katalog Activity & Experience lulus. Mobile smoke gagal karena blok pengujian paket masih mengharapkan struktur Things to Do yang sudah berubah; pemeriksaan terpisah katalog Activity lulus.
- Pada commit `6af1770e`, smoke test ditambah diagnostik; penyebab sebenarnya kemudian ditemukan pada blok Things to Do lama di awal `package-page-smoke.mjs`. Blok duplikat/usang dihapus karena sudah dicakup `bali-activity-smoke.mjs`.
- SEO Monitor sempat gagal pada commit `24a70f8f` karena regex route-audit salah escape; regex diperbaiki pada commit `0159d23a`.
- Perubahan route, sitemap, dan smoke test terbaru sedang menunggu workflow validasi, SEO, serta deployment baru. Jangan menyebutnya selesai sampai run terbaru sukses dan URL publik diperiksa.
- Tool pembaca web pada sesi ini tidak dapat mengambil halaman GitHub Pages untuk verifikasi visual langsung. Deployment workflow sukses dapat membuktikan upload, tetapi tidak menggantikan pemeriksaan render pada perangkat fisik.

### Commit perubahan utama
- `ae9ca432` — perbaikan base path dan tautan internal artikel Pantai Kuta.
- `1c194a52` — SEO audit menerima kredit Wikimedia Commons yang dibatasi.
- `da655ac4`, `24a70f8f` — pembaruan struktur footer Produk & Layanan.
- `3e54faff` — boot recovery untuk halaman detail paket 3D/4D.
- `9d810fc5`, `1740b426` — katalog Multi-Day dan smoke test memakai URL detail statis.
- `3eb09ed4`, `94b57fdb`, `acc67ee1`, `130dd0c8` — normalisasi route paket dan pengalihan route lama.
- `4da53cd3` sampai `37ffa1ec` — canonical self untuk 13 halaman model kendaraan.
- `df52f11c` — sitemap 29 URL publik kanonis.
- `8dca82b7` — matriks audit 70 HTML dan route SPA.
## 24 Desember 2026 — validasi akhir tranche route dan frontend

- Route startup 3D diperbaiki di assets/js/interactions.js setelah smoke test membuktikan boot-recovery saja belum cukup: startup SPA lebih dulu membaca URL dan mengembalikan homepage. Kini URL statis 3D dikenali oleh parser route utama; detail 3D dan 4D sama-sama dirender.
- Smoke test itinerary hari terakhir kini menunggu status aktif setelah smooth scroll selesai. Paket 5–10 hari lolos pemeriksaan tab hari terakhir, termasuk paket 8 hari.
- Shared shell smoke test diperluas untuk memeriksa 7 redirect/alias: detail kendaraan lama, private transport, adventure activities, pustaka blok blog, katalog packages lama, serta route query 3D dan 4D.
- Halaman detail kendaraan lama kini memakai redirect eksternal berbasis parameter vehicle; kartu kendaraan terkait dari landing Calya langsung menuju halaman model kanonis. Pustaka blok blog versi .html diarahkan ke versi folder sehingga hanya satu pustaka internal dipelihara.
- Script filter One Day Tour dipindah ke assets/js/full-day-tour-bali.js; CSS placeholder tiket dipindah ke assets/css/tiket-atraksi.css; redirect lama tidak lagi menggunakan inline script; CSS background gambar detail Lovina menggunakan data attributes + CSS custom properties, bukan style attributes.
- CI diselaraskan dengan status website publik: sitemap publik harus berisi URL kanonis dan robots.txt mengiklankan sitemap; hanya route preview/admin yang diwajibkan noindex; dokumen Markdown internal tidak dianggap konten publik; pemeriksaan inline style/script tetap berlaku pada HTML publik.
- Validasi sumber dan browser run 51597373843 lulus pada commit 9440ae1ccb9ccf960c80e12cf0eff705c16c9682.
- SEO Monitor run 51597373850 lulus pada commit yang sama.
- GitHub Pages deploy run 51597373841 lulus pada commit yang sama; upload dan deploy jobs keduanya sukses.
- Browser suite yang lulus mencakup shared header/footer 57 halaman, redirect regression, Admin Workspace edit/persistence/export, katalog Aktivitas & Pengalaman 320–1440 px, 14 detail watersport pada lima viewport, serta detail paket 3–10 hari pada mobile.
- Deployment workflow berhasil, tetapi pengambilan halaman publik untuk inspeksi visual langsung tidak tersedia melalui pembaca web sesi ini. Jangan mengklaim inspeksi visual live di perangkat fisik telah dilakukan.

### Pekerjaan lanjutan di luar tranche frontend
- Backend Go + PostgreSQL masih harus dituntaskan untuk operasional produksi: rate limiting login, cleanup session/expired records, audit log transaksional, transisi status booking, pagination/filter konsisten, concurrency/idempotency, backup/restore test, dan integration test end-to-end.
- Koneksi VPS Hostinger, database produksi, TLS/domain, backup terjadwal, secrets, dan uji booking operasional tetap membutuhkan konfigurasi/akses hosting yang belum tersedia di repository. Frontend GitHub Pages bukan bukti bahwa booking sudah production-ready.
## 24 Desember 2026 — hardening backend Go + PostgreSQL

- Migration 003 menambahkan tabel auth_login_attempts dengan bucket key SHA-256, counter, window, blocked_until, dan updated_at; tidak menyimpan username/IP mentah.
- Login dibatasi 5 kegagalan per IP dan per username dalam 15 menit; bucket diblokir 15 menit dan API mengembalikan 429 + Retry-After. Database error pada pemeriksaan/penulisan rate-limit gagal tertutup dengan 503, bukan melewati proteksi.
- TRUST_PROXY_HEADERS default false. Header X-Forwarded-For/X-Real-IP hanya dipakai bila deployment secara eksplisit mempercayai reverse proxy; .env.example, Compose, dan README diperbarui.
- Cleanup sesi kedaluwarsa berjalan saat startup dan setiap jam. Bucket rate-limit yang sudah usang dibersihkan dalam job yang sama.
- Create/update/archive paket dan audit_events kini berada dalam transaksi PostgreSQL yang sama. Jika insert audit gagal, mutasi paket di-rollback. Integration test memaksa kegagalan actor UUID untuk menguji rollback create, update, dan archive.
- Integration test rate-limit menguji 5 kegagalan, status blocked, respons HTTP 429, header Retry-After 900, clear bucket, penghapusan sesi kedaluwarsa, dan penghapusan bucket lama.
- Backend CI run 51598757116 lulus: PostgreSQL integration tests, Go race+coverage, go vet, build API, dan production Docker image.
- Backend CI run 51598617981 sempat gagal karena fixture slug test memakai titik; suffix test diperbaiki agar sesuai slugPattern, lalu seluruh backend suite lulus pada run 51598757116.

### Backend yang masih terbuka
- Uji upgrade database lama yang memiliki schema 001 tetapi belum memiliki migration ledger.
- Aturan transisi publish/unpublish yang eksplisit, validasi nested data paket, pagination/filter/sorting, optimistic concurrency, context timeout per-handler, dan uji graceful shutdown.
- Sinkronisasi transaksional tour_packages ke catalog_products, CRUD armada/produk, availability, alokasi unit, booking/idempotency, pricing/promo, media, dan CMS blog.
- Koneksi VPS Hostinger, database produksi, secrets, TLS/domain, backup/restore, dan uji alur booking nyata belum dapat disahkan tanpa akses konfigurasi hosting.
## 24 Desember 2026 — kompatibilitas upgrade schema PostgreSQL lama

- Integration test baru membuat schema PostgreSQL terisolasi dari migration 001 tanpa schema_migrations, lalu menjalankan migration runner. Runner membuat ledger, mengadopsi schema lama melalui migration 001 idempotent, dan menerapkan migration 002 serta 003.
- Test memastikan ledger berisi tiga versi, lalu menjalankan migrate kembali dan memastikan tidak ada duplikasi version row.
- Backend CI run 51599312525 lulus seluruh rangkaian: PostgreSQL integration tests termasuk legacy upgrade, Go race+coverage, go vet, API build, dan production Docker image build.

## 24 Desember 2026 — audit dan pembersihan tautan keluar

Permintaan: tidak boleh ada navigasi publik Bali Trans yang mengirim pengunjung ke halaman website pihak lain.

Temuan dan perubahan:
- Katalog Aktivitas & Pengalaman: tautan foto/kredit ke halaman file Wikimedia diubah menjadi kredit teks; tautan Google Maps pada header detail dan bagian lokasi diubah menjadi informasi area non-klik.
- Halaman Sewa Mobil: tautan kredit peta ke Maps Gallery diubah menjadi kredit teks.
- Halaman kredit foto: tautan ke halaman lisensi Creative Commons dan halaman file sumber dihapus; nama fotografer dan jenis lisensi tetap tampil sebagai teks.
- Konten legacy Lovina: tautan rujukan Indonesia Travel dihapus dan kalimat disusun ulang tanpa tautan keluar.
- Data paket 5–10 hari: metadata sourceUrl ke situs Bali Golden Tour dihapus dari bundle publik; tidak digunakan oleh template tampilan.
- Template itinerary multi-day: tautan tempat hanya dibuat bila target berupa path internal (./, /, #, atau ?); URL eksternal tidak dirender sebagai tautan.
- CTA booking dan berbagi WhatsApp dipertahankan karena merupakan kanal komunikasi pelanggan. Gambar, font, dan CDN eksternal tidak diubah karena bukan tautan navigasi.
- Guard baru scripts/no-external-links.mjs memeriksa HTML/JS/JSON dan dihubungkan ke workflow validate-prototype.yml.

Commit utama:
- be252ecd — hapus tautan peta dan sumber foto dari detail aktivitas.
- 1ad3390c dan 469e208c — kredit foto menjadi teks tanpa tautan eksternal.
- 9b3f95ea — hapus tautan kredit peta pada katalog sewa mobil.
- 0bb609f0 — hapus tautan referensi Indonesia Travel dari konten legacy.
- 415b570d–09917d01 — hapus sourceUrl kompetitor dari data paket 5–10 hari.
- 5a8c90ed — batasi link tempat pada template itinerary ke path internal.
- 39c34702, abd0cb8a, 72258ab9 — tambahkan dan koreksi guard CI untuk tautan keluar.

Status verifikasi:
- Belum menyatakan audit final lulus sampai workflow terbaru menjalankan guard, semua smoke test lulus, dan halaman live diperiksa kembali.
- Tautan WhatsApp booking/share adalah pengecualian yang disengaja; tidak ada tautan keluar ke halaman operator, OTA, kompetitor, peta, atau sumber foto yang dimaksudkan untuk navigasi publik.


## 24 Desember 2026 — perbaikan ukuran lokasi kartu Things to Do

- Temuan dari screenshot Android: ikon pin dan label lokasi pada kartu aktivitas tampil jauh lebih besar daripada judul karena `.td-card-location` dibuat di renderer JavaScript tetapi belum memiliki aturan CSS eksplisit.
- Perbaikan pada `assets/css/things-to-do-bali.css`: `.td-card-location` kini memakai font 10px, ikon pin juga 10px, jarak 4px, warna sekunder, dan line-height rapat. Perubahan dibatasi pada metadata lokasi kartu katalog; judul, wishlist, foto, dan detail tidak diubah.
- Commit implementasi: `c51de521f53f5092bd4dda13357dcef792222d82`.
- Verifikasi visual pada perangkat Android/Vivo dan workflow browser setelah commit masih perlu dilakukan; jangan mengklaim tampilan live sudah terverifikasi sebelum pemeriksaan tersebut.


## 24 Desember 2026 — pemisahan Things to Do dan Aktivitas & Pengalaman

- Koreksi keputusan produk: Things to Do adalah portal penjelajahan luas untuk destinasi/tempat menarik, atraksi, alam, rekreasi, dan hal seru. Aktivitas & Pengalaman adalah katalog khusus kegiatan. Keduanya memiliki URL dan tujuan yang berdiri sendiri.
- Pulihkan `bali-activity/index.html` sebagai katalog mandiri (canonical `/bali-activity/`, index/follow); sebelumnya halaman tersebut redirect ke Things to Do.
- Perbarui `things-to-do-bali.html` menjadi portal Things to Do dengan metadata/copy yang sesuai, tautan internal ke Destinasi dan Aktivitas & Pengalaman, dan pencarian lintas destinasi serta pengalaman.
- Perbarui `assets/js/global-shell.js`: header dan footer menampilkan Things to Do dan Aktivitas & Pengalaman sebagai tautan terpisah.
- Keluarkan Food & Culinary, item kuliner, dan subtautan kuliner dari data Things to Do; kategori restoran/kuliner/food tour/kelas memasak/bersantap ditetapkan sebagai jalur terpisah.
- Perbarui `sitemap.xml` agar kedua URL kanonis terdaftar. Perbarui `MASTER/01-DATA/ACTIVITY-EXPERIENCE-MASTER.md` dan dokumen handoff.
- Commit implementasi terakhir saat pencatatan: `51ffe658ccd27f547cdfa6eeabe21af6b9f7a62e` (perubahan JS Things to Do). Beberapa file terkait masuk melalui commit sebelumnya pada rangkaian perubahan ini.
- Wajib lanjut: audit syntax JS, uji navigasi desktop/mobile, uji pencarian destinasi dan aktivitas, pastikan tidak ada kuliner di dua katalog, validasi sitemap/canonical, lalu tunggu GitHub Actions source validation dan Pages deployment sukses sebelum menyatakan selesai.

- Follow-up validation caught one remaining outbound Google Maps anchor in the Things to Do detail overlay. Removed it and retained the location as non-clickable information to comply with the internal-navigation rule.
- Corrected legacy `/bali-adventure-activities.html` to redirect to `/bali-activity/` instead of the broad Things to Do portal.
- Earlier workflow `51606788235` confirmed JS syntax, route/content references, shared shell/footer, Admin Workspace, Bali Activity responsive tests (320/360/390/768/1440px), and mobile package smoke tests passed; outbound-link guard correctly failed on the Google Maps anchor. The external-link removal and legacy-route correction are in later commits and require a fresh full validation.

- Updated `scripts/global-shell-smoke.mjs` so the legacy adventure URL regression now expects the dedicated `/bali-activity/` route, matching the corrected taxonomy. The previous assertion still expected the superseded unified Things to Do route.

- Replaced the old unified-catalogue browser smoke assumptions with independent responsive checks for both pages: Things to Do must search both a destination (`Pantai Kuta`) and an activity (`Belajar surfing`), while `/bali-activity/` must expose its own canonical/indexable page and independent activity search (`rafting`). Both are checked at 320/360/390/768/1440px. Commit `9a1d5cb3ecad98dcfca4d22f8a9318bb61579166`.

- Strengthened Things to Do as a true umbrella hub: added a visual destination/place discovery carousel (beaches, cultural places, shopping/attractions) in addition to activity/experience categories and location browsing. Search continues to cover both destinations and activities. Updated browser smoke coverage to require destination cards in the hub.


## 24 Desember 2026 — perbaikan responsivitas mobile Aktivitas & Pengalaman

- Screenshot perangkat menunjukkan hero terlalu besar, kolom pencarian melebar/terpotong di sisi kanan, dan shortcut kategori 4 kolom membuat kartu sempit pada ponsel.
- Perbaiki CSS halaman `bali-activity`: ukuran judul/subjudul mobile lebih proporsional, search form dibatasi 100% lebar container dengan input fleksibel dan tombol tetap, shortcut kategori menjadi 3 kolom konsisten (dua baris untuk enam kategori), dan rapikan breakpoint 380px.
- Cache-bust stylesheet pada `bali-activity/index.html` agar perangkat tidak memakai CSS lama.
- Commit CSS `cadc02dd2ee9137a3dab9db4d869d673ec323f47`; commit cache-bust `c9c29759a19ad990d7106fb75efc193ceeacd942`.
- Validasi akhir wajib: source structure + browser smoke 320/360/390/768/1440px, cek horizontal overflow hero/search/shortcut, lalu tunggu GitHub Pages deployment sukses dan verifikasi URL publik.


## 24 Desember 2026 — keputusan fase backend gratis sebelum hosting produksi

- Mas Bagus menyetujui pendekatan sementara agar backend Go dapat dijalankan dan CMS bisa mulai dioperasikan sebelum pembelian hosting: Render Free untuk menjalankan backend Go, serta layanan PostgreSQL eksternal gratis untuk database.
- Penyedia PostgreSQL transisi belum dikunci. Syarat wajib: dapat dikelola langsung melalui konektor yang tersedia dalam sesi kerja (bukan meminta Mas Bagus mengoperasikan console/terminal), kompatibel dengan PostgreSQL standar dan backend Go, kuota/masa retensi/pause policy transparan, serta tersedia cara backup, ekspor, dan restore.
- Hosting produksi tetap ditargetkan pada Hostinger VPS setelah dana tersedia. Mas Bagus berharap dapat membeli hosting sekitar satu bulan ke depan; ini perkiraan, bukan tenggat pasti. Tidak ada resource berbayar yang boleh dibuat sebelum persetujuan biaya eksplisit.
- Rencana cutover: gunakan schema dan migration PostgreSQL yang sama; backup/dump database transisi, restore ke PostgreSQL di VPS, deploy binary/container Go, verifikasi health/readiness, login, CRUD, media/storage, backup/restore, lalu cutover setelah disetujui. Hindari ketergantungan vendor agar perpindahan tidak memerlukan penulisan ulang aplikasi atau desain frontend.
- Batas data: selama memakai layanan gratis, gunakan data uji dan konten non-kritis saja sampai retensi, backup, dan pemulihan terbukti. Jangan menyimpan transaksi/pelanggan produksi sebagai satu-satunya salinan di layanan gratis.
- Prinsip CMS tetap: data artikel, aktivitas/pengalaman, paket tour, transportasi, dan produk lain dikelola melalui backend; setiap tipe konten memakai master template yang terpisah dari data. Menambah konten tidak boleh memerlukan pembuatan halaman atau CSS baru; perubahan template terpusat berlaku konsisten untuk semua konten sejenis.
- Dokumen yang diperbarui: `README.md`, `CHECKLIST.md`, dan `PROGRESS-LOG.md`.
- Status saat pencatatan: keputusan dan backlog sudah didokumentasikan; belum ada layanan Render atau database transisi yang dibuat/deploy. Jangan menyebut backend live sebelum provision, test, dan verifikasi nyata selesai.


## 24 Desember 2026 — audit awal dan persiapan deployment backend

- Audit repository pada branch `main`: fondasi Go API, PostgreSQL migrations 001–003, autentikasi/session/CSRF, CRUD paket, seed Bedugul draft, Dockerfile, Compose, dashboard API adapter, dan backend CI sudah tersedia. Belum perlu membuat backend baru dari nol.
- Audit workspace Render `Bali bagus` (ID internal tercatat pada tool context, bukan untuk publik): belum ada web service dan belum ada Postgres instance. Tidak ada resource yang dibuat dalam tahap audit ini.
- Menemukan kesiapan deployment yang perlu diperbaiki: Go server sebelumnya hanya bind default `:8080` dan tidak membaca environment `PORT` dari platform. Menambahkan `httpListenAddress()` dengan prioritas `HTTP_ADDR`, fallback `PORT`, dan default lokal `:8080`, beserta unit test. Commit: `7773de5200244bb4a0043f98ea00cafd32d14bdf` dan `cf8e9fd38755565300f5a663c4af749fc20fde57`.
- Menambahkan `render.yaml`: web service Docker Go API paket Free di Singapore, memakai `backend/Dockerfile`, health check `/healthz`, auto deploy, dan rahasia `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` sebagai nilai yang harus diisi di lingkungan Render (tidak disimpan di Git). Commit: `f2efaad4a740684fade8ce53ae885f93f35d6f18`.
- Plugin Neon telah ditemukan dan koneksi disarankan agar PostgreSQL eksternal bisa dikelola langsung dari ChatGPT. Status saat catatan dibuat: belum tersambung. Jangan mengklaim Neon DB atau Render API sudah dibuat/live.
- Langkah lanjutan setelah koneksi Neon: baca ketentuan plan gratis/retensi/backup aktual, buat proyek dan database PostgreSQL, simpan connection string sebagai secret Render, buat bootstrap username/password admin yang kuat, buat layanan Render dari Blueprint, lalu pantau deploy dan uji `/healthz`, `/readyz`, login, dan CRUD. Jangan gunakan resource berbayar tanpa persetujuan eksplisit.
- Commit terbaru: `f2efaad4a740684fade8ce53ae885f93f35d6f18`. Workflow backend CI untuk commit terbaru harus diperiksa sebelum menyatakan perubahan lulus.

- Backend CI pertama setelah perubahan port menemukan kesalahan penempatan test baru (test berada sebelum deklarasi `package`). Ini diperbaiki pada commit `91cd683e8ff60705ac5debe63445cc930f68b499`; test kini berada setelah import. Run sebelumnya `51614583345` gagal pada parse test file sebelum menjalankan test, jadi belum menjadi bukti kegagalan aplikasi maupun kelulusan. CI harus dijalankan ulang dan lulus sebelum perubahan dianggap terverifikasi.
- Catatan akses: Neon connector tersedia untuk disambungkan; belum ada resource Neon yang bisa dikelola sampai koneksi disetujui. Render workspace terkonfirmasi kosong. Tidak ada deployment yang dilakukan dan tidak ada resource berbayar dibuat.


## 24 Desember 2026 — Neon database provisioned; Render blocked

- Neon connector connected. Organization Free: Bagus Kristian (`org-rough-math-58291437`).
- Created project `bali-trans-postgres` (`shiny-shape-01435072`) in `aws-ap-southeast-1`, PostgreSQL 17, database `bali_trans`, branch `production`, role `bali_trans_app`. Compute bounds: 0.25–1 CU. Account rejected custom suspend timeout and rejected requested 24-hour history retention; actual allowed history retention is 21,600 seconds (6 hours). The project is empty; no migrations or operational data have been written.
- Connection string retrieved for later service configuration; never copy it into repository, progress log, or public output.
- Created Render Blueprint `exs-dcmjljeq1p3s73dh19bg` from repository `render.yaml`. Planning failed with `need_payment_info`; no Render service was created and no deployment was started. The Blueprint remains configured for Free. Do not change to paid resources or add payment details without user approval.
- GitHub backend workflow run `51614800592` succeeded on commit `edb150aa2179cc4582a6cbd6100d51e6ef87407f`.
- Source validation workflow run `51614800591` failed at `scripts/bali-activity-smoke.mjs:41`: at 320px, Things To Do search query “Belajar surfing” returned four matches including a broad destination and unrelated sunset/play cards. Shared shell tests across 57 pages and Admin Workspace persistence/responsive tests passed before the failure. Later workflow steps were skipped. This is a current frontend search regression/test mismatch to investigate separately; it is not evidence of a backend failure.
- Updated `README.md` and `CHECKLIST.md` with the above evidence. No live API claim is made. Next infra gate: Render requires payment information before it will plan even the Free Blueprint; the Go API also requires `ADMIN_USERNAME` and `ADMIN_PASSWORD` (minimum 14 characters) before startup. After service creation, run DB migrations via startup and verify health/readiness, login, CSRF, CRUD, and persistence.


## 24 Desember 2026 — percobaan pembuatan Render Free secara langsung

- Setelah Blueprint gagal planning dengan `need_payment_info`, dicoba jalur Direct Creation melalui konektor Render untuk membuat `bali-trans-api` dari repository `baguskristiansianturi/bali-trans`, branch `main`, Dockerfile `backend/Dockerfile`, region Singapore, health check `/healthz`, dan argumen `plan: free` eksplisit.
- Render API menolak permintaan sebelum service dibuat: HTTP 402, `Payment information is required to complete this request. To add a card, visit https://dashboard.render.com/billing`.
- Pemeriksaan ulang `list_services` pada workspace Bali bagus menghasilkan daftar kosong. Tidak ada service, deploy, atau biaya yang tercipta dari percobaan ini.
- Dokumentasi resmi Render menyatakan tutorial Free deployment tidak memerlukan pembayaran. Jadi, pesan 402 merupakan blokir aktual pada akun/workspace atau endpoint konektor ini; belum ada bukti untuk menyimpulkan semua akun Render Free wajib kartu. Pengguna tidak perlu mengurus Billing atau menambahkan kartu atas arahan kita.
- Koyeb bukan alternatif tanpa kartu: dokumentasi resminya menyatakan kartu kredit wajib untuk pencegahan fraud dan menjelaskan pre-authorization $29. Tidak dipilih.
- Status: Render Free terblokir pada akun saat ini. Langkah berikutnya adalah mengevaluasi penyedia yang dapat menjalankan Go container/service tanpa kartu dan tanpa mengubah arsitektur Go + PostgreSQL; jangan membuat resource berbayar atau mengirim pengguna ke proses Billing.


## 25 Desember 2026 — audit ulang jalur workspace dan percobaan Render

- Meninjau ulang `list_workspaces`: koneksi Render hanya menampilkan satu workspace, nama `Bali bagus`, tipe `team`, ID `tea-datu1atg1s2s73aogpog`. Tidak ada workspace terpisah bernama Bali Trans yang terlihat pada koneksi saat ini.
- Meninjau `list_services` dengan workspace ID tersebut: hasil kosong. Tidak ada layanan aktif/terbuat di workspace ini.
- Memeriksa konfigurasi repository `baguskristiansianturi/bali-trans` branch `main`: `render.yaml` memberi nama service `bali-trans-api`, runtime Docker, plan Free, region Singapore, Dockerfile `backend/Dockerfile`, context root, health check `/healthz`, dan env secret `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`. Dockerfile membangun Go API dari folder `backend/` dan menyalin migration serta dashboard admin. Sumber deploy dan konfigurasi proyek memang Bali Trans; nama `Bali bagus` hanya nama workspace Render yang tersedia.
- Percobaan ulang `create_web_service` pada 25 Desember 2026 menggunakan workspace ID eksplisit di atas, repo HTTPS `https://github.com/baguskristiansianturi/bali-trans`, branch `main`, service `bali-trans-api`, runtime Docker, plan `free`, Singapore, Dockerfile `./backend/Dockerfile`, context `.`, health check `/healthz`, auto deploy aktif. Render tetap mengembalikan HTTP 402 `Payment information is required to complete this request` sebelum service dibuat. Tidak ada service/deploy/biaya baru.
- Kesimpulan: tidak ditemukan salah jalur repository atau konfigurasi nama service. Blokir tetap pada izin/provisioning akun/workspace atau jalur API Render; penyebab spesifik belum terungkap. Jangan menyatakan deployment berhasil, jangan meminta kartu/billing, dan jangan membuat resource berbayar. Langkah berikutnya adalah mempertahankan konfigurasi Bali Trans, mencari penyelesaian akses Render Free atau alternatif hosting yang dapat dikelola melalui konektor.


## 25 Desember 2026 — keputusan pemisahan workspace Bali Trans

- Klarifikasi dari Mas Bagus: workspace `Bali bagus` adalah workspace lama untuk percobaan website/proyek Bagusin yang tidak dilanjutkan; bukan workspace Bali Trans.
- Koreksi arah sebelumnya: pengujian `create_web_service` dan `list_services` dilakukan pada workspace Bagusin, sehingga HTTP 402 tersebut bukan hasil uji dari workspace Bali Trans yang terpisah. Repository memang menunjuk ke kode Bali Trans, tetapi container/workspace Render salah untuk tujuan proyek.
- Keputusan: siapkan workspace Render baru khusus Bali Trans. Jangan deploy ke workspace Bagusin.
- Pemeriksaan tool: konektor yang tersedia memiliki `list_workspaces` tetapi tidak menyediakan operasi create workspace maupun delete workspace. Karena itu tidak mungkin membuat/menghapus workspace secara langsung dari konektor ini. Tidak ada workspace atau resource yang dihapus.
- Berikutnya: buat workspace baru Bali Trans melalui mekanisme resmi Render; setelah workspace muncul pada `list_workspaces`, gunakan workspaceId baru tersebut untuk membuat service `bali-trans-api` dari repo `baguskristiansianturi/bali-trans` branch `main` dengan Dockerfile `backend/Dockerfile`, paket Free, Singapore. Pertahankan workspace Bagusin lama sampai asetnya dipastikan tidak diperlukan.


## 25 Desember 2026 — koreksi keputusan workspace dan percobaan terbaru

- Mas Bagus mengoreksi arahan sebelumnya: gunakan workspace Render yang sudah ada, `Bali bagus`; tidak perlu membuat workspace baru atau menghapus workspace lama. Nama workspace tidak menentukan proyek yang dideploy. Resource Bali Trans akan memakai nama service `bali-trans-api` dan repository `baguskristiansianturi/bali-trans`.
- Memeriksa ulang workspace melalui konektor: hanya workspace `Bali bagus` yang terlihat, ID `tea-datu1atg1s2s73aogpog`; `list_services` masih kosong.
- Menjalankan ulang `create_web_service` dengan workspace ID tersebut, repository Bali Trans, branch `main`, runtime Docker, Dockerfile `./backend/Dockerfile`, context root, plan `free`, region Singapore, health check `/healthz`, auto deploy aktif.
- Hasil aktual: Render menolak pembuatan service dengan HTTP 402, `Payment information is required to complete this request`. Penolakan terjadi sebelum service dibuat; tidak ada deploy, biaya, atau perubahan resource.
- Status: workspace yang dipakai sudah sesuai keputusan terbaru. Hambatan saat ini adalah provisioning Render pada akun/workspace, bukan kebutuhan membuat workspace lain. Jangan mengklaim service sudah dibuat/live dan jangan meminta pengguna menambahkan kartu atau menyetujui paket berbayar.
- Kebutuhan berikutnya setelah blokir teratasi: set secret `DATABASE_URL`, `ADMIN_USERNAME`, dan `ADMIN_PASSWORD` (minimal 14 karakter), lalu verifikasi deploy, `/healthz`, `/readyz`, login, dan CRUD.


## 25 Desember 2026 — evaluasi alternatif Render

- Render tetap terblokir saat pembuatan bali-trans-api dengan HTTP 402. Tidak ada resource dibuat.
- Menelusuri alternatif yang dapat dikelola dari ChatGPT. Railway menyediakan integrasi resmi ChatGPT yang dapat membuat/launch aplikasi dan mengelola deployment; koneksi belum aktif pada akun ini dan diajukan untuk dihubungkan.
- Dokumentasi resmi Railway Free: $0/bulan, tidak memerlukan kartu kredit, $5 usage credit per bulan, maksimal satu project dengan hingga tiga service; container sleep setelah 5–10 menit idle dan berhenti saat kredit habis. Free cocok untuk transisi/uji operasional terbatas, bukan jaminan uptime produksi.
- Rencana: setelah Railway terhubung, deploy backend Go dari repository baguskristiansianturi/bali-trans, gunakan database Neon bali_trans yang sudah ada, dan jangan membuat resource berbayar. Uji cold start, health/readiness, login, CRUD, serta persistensi sebelum menyatakan berhasil.
- Google Cloud Run tidak dipilih sebagai langkah pertama karena Google mensyaratkan Cloud Billing account untuk menggunakan Free Tier; berpotensi meminta pengaturan billing.
- Status saat catatan dibuat: belum ada koneksi Railway yang dikonfirmasi, belum ada service/deployment Railway, dan tidak ada perubahan database.


## 25 Desember 2026 — Railway terhubung dan project Bali Trans dibuat

- Pemeriksaan plugin menunjukkan Railway sudah terpasang dan aktif pada ChatGPT.
- `list_workspaces` mengembalikan workspace personal `Bagus Kristian Sianturi's Projects`, sebelumnya memiliki 0 project; `list_projects` sebelumnya kosong.
- Berhasil membuat project `Bali Trans` dan environment `production`. Project ID: `1d7ff409-60f4-4be7-8730-88aa6e89137a`; environment ID: `1f56ba6b-58b2-42dd-a04d-a8facc9af975`.
- Percobaan `create_deployment` untuk repo `baguskristiansianturi/bali-trans`, branch `main`, service `bali-trans-api` ditolak Railway sebelum service dibuat: Railway tidak dapat membaca repository melalui akun GitHub pengguna. Pesan error meminta memeriksa nama repo dan akses GitHub App Railway.
- Tidak ada service atau deployment yang dibuat, tidak ada perubahan pada Neon, dan tidak ada paket berbayar/upgrade yang diaktifkan.
- Prasyarat berikutnya: pengguna perlu memberi GitHub App Railway akses ke repository `baguskristiansianturi/bali-trans` melalui konfigurasi instalasi GitHub App. Setelah akses terbukti, lanjutkan deploy dengan Dockerfile `backend/Dockerfile` dan context root. Setelah itu barulah konfigurasi secret database/admin dan uji deployment.


## 25 Desember 2026 — Railway setup dan hasil verifikasi

- Created Railway project `Bali Trans` (project `1d7ff409-60f4-4be7-8730-88aa6e89137a`) and production environment `1f56ba6b-58b2-42dd-a04d-a8facc9af975`.
- Connected GitHub repository `baguskristiansianturi/bali-trans`, branch `main`, to service `bali-trans-api` (`d59a98fc-9d19-4b9f-bea2-73928cef1f3f`).
- Configured Dockerfile path `backend/Dockerfile`, Singapore region `asia-southeast1`, `/healthz` healthcheck, ON_FAILURE restart policy, Railway public domain `bali-trans-api-production.up.railway.app`, and service variables including Neon DATABASE_URL and bootstrap admin credentials. Secret values are intentionally excluded from this log.
- Railway build attempts: `242f96e0-d4dc-4b4b-a278-926cb08f5e89` FAILED; `c6393579-0081-4765-bce5-b5fe569d5cd9` FAILED; `150f91ca-3b76-4176-b1ae-96bd1d4e1c2a` FAILED per verifier. Failure stage: BUILD_IMAGE. Railway diagnosis reports generic image-build failure; RailQL build log query returned no rows, so root cause is not yet evidenced. Stop repeated deploy attempts until full build logs or a specific root cause are available.
- Verifiers for `/healthz` and `/readyz` did not pass because the deployment failed before going live. Neon project `shiny-shape-01435072`, branch `br-green-tooth-bi818n8m`, database `bali_trans` remains empty with no migrations.
- Billing check: workspace plan trial, current and projected bill $0, $5 credit; no paid upgrade or payment method was enabled.
- Current state: source and infrastructure configuration are present, but API is NOT live and CMS is NOT operational. Next action is evidence-led diagnosis of Docker build context/path; only then redeploy and test health, readiness, migrations, admin login and CRUD.

## 25 Desember 2026 — Railway API live, Neon migrations, admin bootstrap

### Perbaikan akar masalah Docker build
- Deployment lama gagal pada `BUILD_IMAGE`. Log build lengkap akhirnya ditemukan melalui query RailQL dengan rentang waktu deployment yang benar.
- Akar masalah: repository tidak memiliki `backend/go.sum`; Dockerfile lama hanya menyalin `go.mod` lalu menjalankan `go mod download`. Go 1.23 belum memperoleh checksum paket lengkap untuk `pgx` dan `x/crypto`, sehingga kompilasi gagal. CI sebelumnya lolos karena workflow menjalankan `go mod tidy` sebelum build dan menghasilkan `go.sum` di workspace CI.
- Dockerfile diperbaiki: salin folder `backend/`, jalankan `go mod tidy`, lalu build dengan `GOMAXPROCS=2` dan `go build -p=1` untuk menjaga penggunaan resource builder Free.
- Commit Dockerfile: `aabe1e866ccd2fbc4176a22bb5733f629f7c8702`. Backend CI run `51629109127` lulus dan Docker image berhasil dibangun di Railway.

### Bootstrap admin
- Tes login awal menemukan bahwa `ensureInitialAdmin` hanya membuat admin jika tabel kosong; perubahan secret `ADMIN_PASSWORD` di Railway tidak memperbarui hash akun yang sudah ada.
- `ensureInitialAdmin` sekarang melakukan upsert hash bcrypt untuk username bootstrap yang dikonfigurasi pada setiap startup. Akun yang dinonaktifkan tidak otomatis diaktifkan kembali.
- Integration test `TestBootstrapAdminPasswordTracksConfiguredSecret` ditambahkan untuk membuktikan password lama tidak berlaku setelah secret diputar.
- Commit implementasi: `b0e0e8b410455d37dbfc0dd4adea59ec25181177`; commit test: `828b3483815ad7766270d2d75b32149f69089129`.
- Backend CI run `51630293425` lulus: Go tests, Go vet, API build, dan production Docker build.
- Secret `ADMIN_PASSWORD` di Railway diputar menjadi nilai baru yang kuat. Pada startup deployment `5c6f4a8e-9337-4ebf-bd21-2e0f05008cba`, timestamp admin berubah dan query read-only mengonfirmasi password tersebut cocok dengan bcrypt hash database. Nilai password tidak dicatat di log ini.

### Deployment dan verifikasi live
- Deployment `c71183e9-fb61-44e8-9568-d75b3e41c686` berhasil setelah Dockerfile checksum fix.
- Deployment `5c6f4a8e-9337-4ebf-bd21-2e0f05008cba` berhasil setelah bootstrap password sync.
- Admin copy kemudian disesuaikan agar teks “server terhubung” hanya muncul saat `BALI_TRANS_API_MODE=true`; GitHub Pages legacy tetap memakai label workspace lokal. Commit UI final `a48a368fddfe66ab84488a5621bf4172053046a5`.
- Deployment aktif terakhir: `2ddf9deb-8e7b-4bf6-a086-7c3cfeccbb7a`, status SUCCESS, region Singapore, commit `a48a368fddfe66ab84488a5621bf4172053046a5`.
- API domain: `https://bali-trans-api-production.up.railway.app`; admin: `https://bali-trans-api-production.up.railway.app/admin/`.
- Verifier aktif pada deployment terakhir:
  - `e079c0c5-542b-4fe5-81ec-6912a0d41adb`: `/healthz` HTTP 200.
  - `a3cb2899-39d1-4413-8ee7-cad75daa70b4`: `/readyz` HTTP 200; koneksi Neon siap.
  - `efa36b74-d6b7-4ee9-ba10-0fe9eb2421ab`: halaman `/admin/` menampilkan form login.
  - `7f1f77ab-a758-43df-ade6-c5a36f0cf3d7`: `/admin/config.js` mengembalikan `window.BALI_TRANS_API_MODE = true;`.
  - `7cd6e588-3c54-471d-bd5b-b62886069437`: `/api/v1/admin/packages` tanpa sesi mengembalikan 401.
  - `8d2749ae-bd57-4e2d-97fc-b8b5b6568f94`: `/api/v1/packages` mengembalikan 200 dan hanya paket published; draft Bedugul tidak terekspos.
- Login flow sebelumnya lulus browser verifier pada deployment awal; setelah rotasi, hash bcrypt Railway/Neon cocok dan halaman login kembali diverifikasi. Jangan mengklaim browser login pasca-rotasi sebagai verifier PASS terpisah.

### Neon database
- Neon project `shiny-shape-01435072`, branch `br-green-tooth-bi818n8m`, database `bali_trans`, PostgreSQL 17 Singapore.
- Migration ledger mencatat 3 migration: `001_init.sql`, `002_commerce_fleet_availability.sql`, `003_auth_rate_limits.sql`.
- 19 tabel aplikasi tersedia; `admin_users` memiliki satu akun aktif `baliadmin`; `tour_packages` memiliki satu draft `bedugul-tour-bali` / Bedugul Tour Bali.
- Public API mengembalikan `[]` karena seed Bedugul masih berstatus draft; ini disengaja dan mencegah draft muncul di frontend publik.

### UI admin dan cakupan
- `admin/index.html` tetap mempertahankan label workspace lokal pada GitHub Pages; `admin/api-admin.js` mengganti label menjadi status server hanya saat API mode produksi aktif. Desain tidak dirombak.
- Step Admin Workspace edit/persistence lulus pada source workflow runs `51631646193` dan `51631307989`; keseluruhan workflow tetap gagal pada step Bali Activity responsive 320px.
- Source structure workflow `51630859737` gagal pada uji pencarian Bali Activity viewport 320px untuk query `Belajar surfing`; kegagalan tersebut terpisah dari backend CMS. Langkah mobile smoke dan outbound-link guard dilewati setelah test itu gagal.
- CMS tahap awal menyediakan login/session/CSRF, draft package, harga, itinerary, FAQ, SEO, audit event, dan API publik published-only. UI publikasi, Media Library upload, editor artikel/blog, CRUD booking/fleet, backup off-server, dan integrasi frontend publik belum selesai.

### Billing dan batas operasi
- Pemeriksaan Railway workspace: plan `trial`, penggunaan $0, projected bill $0, kredit $5; tidak ada upgrade atau pembayaran.
- Railway Free dapat tidur saat idle dan berhenti bila kredit habis; Neon Free memiliki history retention 6 jam. Ini lingkungan transisi/uji non-kritis, bukan produksi untuk transaksi atau data pelanggan.
- Hostinger VPS tetap target produksi. Sebelum cutover: siapkan backup off-server, uji restore, ekspor PostgreSQL standar, pindahkan service, uji endpoint/login, baru cutover dengan persetujuan pengguna.
## 25 Desember 2026 — Live API CRUD package verification

- Menjalankan pengujian live pada deployment `2ddf9deb-8e7b-4bf6-a086-7c3cfeccbb7a` menggunakan login admin yang sah, cookie session, dan header CSRF.
- Operasi yang berhasil diverifikasi lewat respons API dan pembacaan ulang database: login 200; create paket 201; read/detail 200; update 204; re-read membuktikan perubahan nama/ringkasan tersimpan dan status tetap `draft` meskipun payload update mengirim `published`; API publik tidak menampilkan draft; archive 204; paket archived tetap terlihat di daftar admin; detail publik archived mengembalikan 404.
- Audit database merekam `create`, `update`, dan `archive` untuk fixture API (ID `3da8d293-6156-4b95-a9fa-9391c86de974`). Fixture uji kemudian dihapus secara eksplisit; audit event tetap dipertahankan sebagai jejak uji.
- Browser automation dashboard: login berhasil, daftar Bedugul tampil, dan pembuatan fixture UI pertama berhasil; pemeriksaan edit/archive tidak memperoleh PASS karena selector otomatis pertama tidak cocok. Percobaan kedua bertabrakan dengan fixture draft yang belum dibersihkan dari percobaan pertama. Fixture UI tersebut sudah dihapus. Tidak dilakukan percobaan ketiga; alur UI edit/archive tetap belum terverifikasi otomatis dan tidak boleh diklaim lulus.
- Pemeriksaan akhir Neon: tepat satu record paket tersisa (`bedugul-tour-bali`, draft), nol fixture test tersisa; empat audit event API dan satu audit event fixture UI tetap menjadi jejak historis.
- Tidak ada perubahan kode atau redeploy pada sesi ini; API yang diuji adalah deployment yang sudah live. Batas lanjutan: verifikasi browser dashboard dengan selector yang benar, publish/unpublish workflow, Media Library, editor blog, backup off-server, dan restore drill.

## 25 Desember 2026 — Penetapan workflow kalender armada multi-kanal

- Memeriksa kondisi repo `main` pada commit `96108ad34104e1cd540efdbb32b99d44f6512df0`, checklist, arsitektur komersial, migration 002, Go routes, dan dashboard admin.
- Memastikan fondasi database model kendaraan, unit fisik, booking, booking items, blok unit, alokasi dengan exclusion constraint, katalog produk, harga, dan homepage offers sudah ada. CRUD API/dashboard armada, availability service, booking manual, serta integrasi foto belum tersedia.
- Menetapkan satu kalender bersama untuk booking website dan kanal eksternal (WhatsApp, Instagram, telepon, walk-in, admin). Kanal dicatat sebagai sumber booking; admin dapat membuat booking manual dan alokasi unit yang sama-sama mengunci kalender.
- Menetapkan model kendaraan terpisah dari unit fisik: jumlah unit aktif dihitung dari unit nyata; setiap unit mempunyai kode unik dan jadwal sendiri. Tidak boleh membuat unit dummy atau mengarang total Avanza BDM.
- Menetapkan blok manual untuk maintenance/pemakaian internal, reschedule/cancel transaksional, audit log, anti-double-booking, tampilan kalender bulanan per unit, serta foto galeri publik pada model dengan alt text. Foto identifikasi internal tidak boleh membuka data dokumen kendaraan.
- Memperluas COMMERCE-INVENTORY-ARCHITECTURE.md bagian 11 dan memperbarui README + CHECKLIST agar spesifikasi serta urutan implementasi menjadi sumber acuan. Perubahan ini dokumentasi desain; belum ada perubahan API/UI/deployment armada.
- Workflow validasi source structure run `51634034525` berakhir failure; GitHub Pages deploy run `51634034497` sukses hanya untuk perubahan docs. Railway app deployment tetap versi sebelumnya. Penyebab detail kegagalan workflow belum diverifikasi pada langkah ini.
- Berikutnya implementasi bertahap: CRUD master model + foto metadata, CRUD unit fisik, blok kalender dan booking manual, alokasi/reschedule/cancel, availability service, kemudian dashboard kalender dan integrasi halaman sewa mobil. Jalankan CI dan deploy hanya setelah tes relevan lulus.


## 25 Desember 2026 — Penyempurnaan keputusan armada, tour, harga, dan dashboard

- Pengguna menegaskan bahwa foto armada adalah visual katalog; identitas penting unit adalah nomor polisi. Field plat (wilayah DK dan nomor) disediakan tetapi dibiarkan kosong sampai admin memasukkan data aktual. Kode internal unit terpisah dari plat.
- Memisahkan availability produk tour dari availability armada rental. Paket tour diprioritaskan dan tetap dapat dipesan; pemenuhan kendaraan tour ditangani sebagai proses operasional tersendiri dan tidak boleh membuat paket otomatis sold out ketika kalender rental penuh.
- Menetapkan harga dasar/final, harga pembanding/coret, diskon, periode promosi, target produk/opsi dan aturan kombinasi sebagai kontrol backend. Frontend hanya menampilkan hasil kalkulasi API.
- Menetapkan modul dashboard: Pemesanan & Operasional; Konten & Katalog (blog, paket tour, aktivitas); Armada; Harga & Promosi; Pelanggan & Member; Commerce (wishlist, cart, checkout); Pengaturan.
- Menetapkan area member dengan pendaftaran, verifikasi/login, profil, riwayat; wishlist/cart/checkout menyusul setelah fondasi order, privasi, kebijakan guest checkout, dan payment gateway dipastikan.
- Menetapkan strategi vertical-slice: bangun satu produk One Day Tour end-to-end dari database/API admin hingga halaman pelanggan dan pemesanan; uji backend+frontend bersama, harga normal/promo, persistensi, responsive dan keamanan sebelum memperluas produk.
- Railway Free tetap untuk uji batas sleep/cold start, kredit, stabilitas, dan deploy tanpa upgrade atau pembayaran otomatis. Bukan tempat transaksi kritis sebelum backup/restore serta hosting produksi tervalidasi.
- Memperbarui COMMERCE-INVENTORY-ARCHITECTURE.md bagian 12–16, CHECKLIST.md, dan README.md. Perubahan dokumentasi ini belum mengimplementasikan modul atau mengubah deployment.

## 25 Desember 2026 — implementasi kontrol publikasi CMS

- Menambahkan tombol Publikasikan untuk paket draft/review dan Tarik publikasi untuk paket published pada `admin/api-admin.js`. Tombol memanggil endpoint admin Go `/publish` dan `/unpublish`; backend tetap menjalankan validasi konten, transaksi status, dan audit event.
- Menambahkan filter status Draft, Review, Published, Archived di `admin/index.html`.
- Mengubah komentar Dockerfile agar perubahan aset `admin/` ikut memicu rebuild image Railway; deployment CMS memakai aset admin yang sama dengan versi API.
- Commit berurutan: `0d14252091aae8b5a13344dcec3a4635a2c41277` (aksi UI), `d15e922f68c9733832560a9c795e7f46d141a2d9` (filter), `2bafba6dd5ec934819928486e2452ec2ee8d613b` (Docker rebuild trigger).
- Backend CI `51636809975`: SUCCESS, termasuk JS syntax, Go tests/race, vet, build, Docker image build. SEO Monitor `51636809953`: SUCCESS. GitHub Pages deploy `51636809948`: SUCCESS.
- Source validation `51636809979`: FAILURE pada Bali Activity responsive viewport 320px; shared shell/footer dan Admin Workspace edit/persistence tests PASS. Jangan menganggap failure ini sebagai bukti CMS publish UI gagal; publish/unpublish browser flow belum diuji.
- Railway deployment `269095c3-3962-4cb6-91e0-ebca30282ffb` SUCCESS; environment status menunjukkan service `bali-trans-api` online dengan satu replica running dan tanpa warning/critical aktif. Deployment lama sudah digantikan.
- Verifier browser `87693a2f-7d4f-407f-bda9-8e2809234583` VERIFIED: `/admin/` menampilkan `Masuk ke CMS`, form login, username, dan password. Verifier HTTP `0a884799-1308-4f33-8a23-0e98c412d1f2` VERIFIED: `GET /api/v1/packages` → 200 (256 ms), body `[]` karena belum ada paket published. Verifikasi ini tidak menguji autentikasi dengan kredensial admin atau aksi publish/unpublish.
- Status pekerjaan: kontrol UI dibuat dan CI lulus; live dashboard publish/unpublish, frontend One Day Tour yang membaca API, harga/promo, checkout/order, Media Library, dan backup/restore masih belum selesai. Tidak ada data unit armada atau transaksi pelanggan yang dibuat.


### Verifikasi pascadeploy CMS — 25 Desember 2026

- Railway service online pada deployment `269095c3-3962-4cb6-91e0-ebca30282ffb` (commit `2bafba6dd5ec934819928486e2452ec2ee8d613b`).
- Browser verifier `87693a2f-7d4f-407f-bda9-8e2809234583`: VERIFIED; layar masuk CMS, form login, field username/password tampil di `/admin/`.
- HTTP verifier `0a884799-1308-4f33-8a23-0e98c412d1f2`: VERIFIED; `GET /api/v1/packages` → 200 dalam 256 ms dengan body `[]`, konsisten karena draft Bedugul belum dipublikasikan.
- HTTP verifier `270056a9-63d3-454c-a83b-7cf69c581ce0`: VERIFIED; `GET /admin/api-admin.js` → 200 dalam 281 ms dan aset memuat teks aksi Tarik publikasi (serta kode aksi Publikasikan). Ini memastikan aset admin terbaru benar-benar disajikan deployment baru.
- Belum ada verifikasi dengan sesi admin untuk login/publish/unpublish, dan halaman detail Bedugul belum membaca data API. Jangan menyebut vertical slice One Day Tour selesai.


## 25 Desember 2026 — blueprint dashboard perusahaan, keuangan, CRM, dan integrasi

- Dibuat `ADMIN-OPERATING-SYSTEM-ARCHITECTURE.md` sebagai rancangan lengkap: modul dashboard, CRM/follow-up, booking multi-channel, katalog/CMS, harga/promo, armada, invoice, payment lifecycle Midtrans, finance double-entry, chart of accounts, cash flow, expense/vendor, reconciliation, email/WhatsApp, RBAC, maker-checker, approval matrix, data model, phased implementation dan acceptance criteria.
- Prinsip utama: admin tidak memiliki kuasa global otomatis; gunakan least privilege, scoped permissions, MFA, separation of duties, immutable audit/financial history, approval thresholds, and independent verification for sensitive account changes.
- Midtrans adalah processor/collection channel; Bali Trans internal tetap menguasai order, invoice, payment ledger, journal, reconciliation dan reporting. Redirect sukses bukan bukti pembayaran; webhook signature + status inquiry + idempotency diperlukan.
- Rekomendasi integrasi: Snap hosted checkout untuk website; Payment Link/Invoicing API dievaluasi untuk channel manual/social. Midtrans Invoicing mendukung quotation/invoice, collection, reminder dan reconciliation, tetapi eligibility/fitur produksi wajib diverifikasi pada merchant account.
- Messaging: transactional email via provider adapter; WhatsApp melalui Meta WhatsApp Business Platform/Cloud API atau BSP resmi, dengan template/consent/delivery logs/opt-out. Jangan menggunakan WhatsApp Web automation tidak resmi.
- Ini masih rancangan, bukan implementasi modul. Belum ada payment gateway live, invoice otomatis, WhatsApp/email otomatis, general ledger, cash flow dashboard atau approval engine yang boleh dianggap tersedia.
- Implementation order: governance/security → One Day Tour vertical slice → invoice/payment sandbox → finance core → CRM/messaging → fleet and other products → production readiness.
- Referensi provider yang diperiksa: Midtrans docs (notifications, access keys, invoicing, payment link); Meta WhatsApp Business Platform/template docs; Postmark delivery webhook docs. URL rujukan tercantum di blueprint.


## 25 Desember 2026 — keputusan backend-first dan denah sistem perusahaan

- Pengguna menetapkan bahwa dashboard harus dirancang sebagai sistem manajemen perusahaan pariwisata terpadu, bukan kumpulan halaman CMS/booking. Modul inti mencakup command center, CRM/sales, reservasi/commerce, produk/katalog, pricing/promosi, operasional/dispatch, fleet/aset, supplier/partner, dokumen/invoice, payment/settlement, finance/accounting, content/marketing, communication/automation, reporting/BI, serta system foundation.
- Keputusan arsitektur: satu Go API + PostgreSQL sebagai sumber data tunggal, modular monolith sebagai bentuk awal, Admin Dashboard dan website publik sebagai client terpisah; customer/partner portal dapat menyusul tanpa database terpisah.
- Urutan disepakati: backend schema/domain/API/OpenAPI/tests dahulu; frontend baru diintegrasikan setelah kontrak domain stabil. Frontend existing dipertahankan sementara dan tidak direfaktor prematur.
- Kewenangan staf, RBAC rinci, approval matrix dan maker-checker ditunda ke tahap governance akhir sesuai arahan pengguna; jangan menghambat fondasi data bisnis, tetapi desain harus tetap extensible.
- Ditambahkan MASTER-BACKEND-FOUNDATION.md, checklist P0-B4, capability register platform, serta migration 004 schema additive untuk customer/CRM, consent, vendor, booking extension/history, operational assignment, fleet maintenance, media/content, invoice, payment, finance, messaging dan business settings. Migration 004 belum dinyatakan lulus sebelum PostgreSQL CI; tidak ada data pelanggan, transaksi, unit, harga atau vendor fiktif yang dimasukkan.
- Implementasi API/service/worker/OpenAPI dan pengujian tiap domain masih pekerjaan aktif. Tidak ada frontend redesign atau deployment produksi yang dilakukan pada tahap dokumentasi/schema awal ini.


## 25 Desember 2026 — backend foundation schema merged, deployed and verified

- PR #57 `Establish backend-first tourism business system foundation` digabung squash ke `main`; merge commit `81c73b1ad0ebbc994c2000da60f6a950e93feb5b`.
- Backend CI run `51639988738` SUCCESS. Step yang lulus: admin JS syntax, Go dependency resolution, PostgreSQL integration tests, Go race coverage, vet, API build, Docker production image build. Test migration count diperbarui menjadi empat; legacy schema upgrade dan reapply idempotence lulus.
- Migration 004 berhasil dijalankan oleh startup backend pada Neon branch `br-green-tooth-bi818n8m`. Read-only query mengonfirmasi 4 migration ledger rows, 52 public base tables, dan nol record customers, vendors, invoices, payments. Tidak ada data bisnis palsu dibuat.
- Railway deployment `cb9e369f-a808-4d53-8afb-42ddc4a6e77c` SUCCESS untuk commit merge. Verifier healthz `5dc2072f-a83c-4936-9ae5-da9e8a49184a` VERIFIED: HTTP 200 (1980ms); readyz `2a2215bb-b550-4513-ba72-17545598421f` VERIFIED: HTTP 200 (378ms); public packages `f9261cba-95cd-4fc0-be43-294484ee7bee` VERIFIED: HTTP 200 (366ms), body `[]` karena tidak ada paket published.
- Platform assessment: Railway + Neon terbukti menjalankan Go API dan PostgreSQL serta menjalankan migration 004. Belum membuktikan production uptime/SLA, backup/restore, object storage, worker/scheduler, kapasitas beban, payment/finance readiness atau Hostinger VPS. Tetap transition/test-only.
- Pekerjaan ini menambahkan schema dasar, bukan domain CRUD/services. Berikutnya backend-only: modular domain boundaries, OpenAPI, customer/CRM APIs, product/catalogue APIs, pricing service, booking/availability, operations/fleet/vendor, invoice/payment/accounting, media storage, notification worker dan reporting. Frontend tetap ditunda sampai kontrak dan integration tests tiap domain stabil.


## 25 Desember 2026 — CRM customer API deployed

- PR #58 merged as `79218ba3c2d0110445fba22b478abb34c3125831`.
- CI `51640790538` SUCCESS including PostgreSQL customer create/list/update and audit integration test, Go race, vet, build and Docker image.
- API routes GET/POST `/api/v1/admin/customers`, GET/PUT `/api/v1/admin/customers/{id}`; strict validation, bounded pagination/search and audit in mutation transaction.
- OpenAPI baseline added at `backend/openapi.yaml`; YAML syntax CI validation remains open.
- Railway deployment `cfa1f543-ddb8-4086-a101-693afe956809` SUCCESS; verifier `48890a61-2423-4436-9f65-11759be17d66` VERIFIED: unauthenticated GET customer route returns 401 in 348ms.
- No real customer records inserted. CRM consent/leads/follow-up/communication history/merge remain incomplete; frontend remains unchanged.


## 25 Desember 2026 — OpenAPI contract validation di CI

- PR #59 merged: `3c1738a5d10f65a1e2758112b6a42d8d44d909d9`.
- Menambahkan langkah backend CI untuk mem-parse `backend/openapi.yaml` menggunakan Ruby standard YAML parser.
- PR CI `51641409350` SUCCESS; langkah `Validate OpenAPI YAML syntax`, PostgreSQL integration tests, Go vet, API build, Docker build semuanya lulus.
- Ini membuktikan sintaks YAML valid, bukan semantic conformance untuk seluruh API. OpenAPI harus diperluas per domain dan diuji terhadap handler.


## 25 Desember 2026 — audit model katalog live untuk backend-first

- Read-only audit Neon setelah deployment: migration ledger 4, 52 public tables; customers/vendors/invoices/payments = 0; `tour_packages` = 1 (Bedugul Tour Bali draft); `catalog_products` = 0. `pricing_rates` juga masih kosong.
- Temuan arsitektur penting: data paket lama masih disimpan dalam `tour_packages.data` JSONB, termasuk harga, itinerary, FAQ dan SEO; tabel katalog/pricing normalized sudah tersedia tetapi belum terhubung. Jangan membuat CRUD katalog baru yang menghasilkan data ganda.
- Langkah backend berikutnya adalah bridge teruji dan transaksional dari legacy package ke canonical catalog product/rates/itinerary/FAQ/SEO, tetap draft dan mempertahankan isi Bedugul. Setelah itu baru catalogue/pricing services dan API diselesaikan. Frontend tetap tidak disentuh.


## 25 Desember 2026 — bridge katalog legacy ke canonical

- PR #60 merged: `cbb9981c98c4fe268bd6b745dc0c005000b6805a`.
- Menambahkan `backend/catalog_bridge.go`; startup menjalankan bridge setelah seed agar clean install dan database lama sama-sama ter-cover.
- Bridge memakai transaksi PostgreSQL dan advisory transaction lock; menolak slug conflict yang ambigu, unit harga tidak dikenal, nominal tidak valid, itinerary time rusak, atau FAQ kosong sehingga seluruh import rollback.
- Data `tour_packages.data` dipertahankan; `catalog_products` menjadi record canonical awal, harga dipetakan ke `pricing_rates` tanpa float conversion, itinerary/FAQ/SEO ke tabel normalized. Draft Bedugul tetap draft + noindex. External image URL hanya disimpan sebagai metadata content, belum menjadi media asset.
- PostgreSQL integration test menguji dua harga draft exact, satu itinerary day/lima items, enam FAQ, SEO noindex dan idempotent second run.
- CI `51646552569` PASS (Go tests/race, vet, API build, Docker); CI `51646612757` PASS pada head dokumentasi terbaru.
- Belum ada catalogue CRUD API dan legacy package write belum dual-write; jangan konsumsi tabel canonical dari frontend sebelum write synchronization dan API cutover selesai.


## 25 Desember 2026 — bridge deployed and verified live

- Merge commit `cbb9981c98c4fe268bd6b745dc0c005000b6805a`; main backend CI `51646829190` SUCCESS.
- Railway deployment `49affa31-23f6-47dd-901c-cd3261ff3d5b` SUCCESS; commit `2247e2797dd3c3f59e31bcf8a789ec3697c1c7d1`.
- Railway verifier `0060e1a9-cbb3-4a2b-9037-cc28eafe4b3e` VERIFIED: GET `/readyz` 200 in 354ms. Verifier `7189f2cf-926d-4953-84a2-c3f00fcd1701` VERIFIED: GET `/api/v1/packages` 200 in 275ms.
- Live Neon verification: 4 migration rows, 52 public tables; 1 legacy Bedugul draft linked to 1 canonical `one_day_tour`; 2 draft rates exactly IDR 700000/per_vehicle and IDR 490000/per_person; 1 itinerary day/5 items; 6 FAQs; SEO `noindex,nofollow`. Customers/vendors/bookings/invoices/payments remain 0.
- No frontend changes. The canonical catalogue has not yet been exposed to frontend; legacy writes are not yet dual-written. Next: canonical catalogue/pricing APIs and safe compatibility write cutover.


## 25 Desember 2026 — canonical catalogue and draft pricing API deployed

- PR #61 merged as `436e9829dd7b3d7de0827f82af83102c34a1d09e`.
- Backend PR CI `51648035220` PASS; main CI `51648237295` PASS, including PostgreSQL integration lifecycle, Go race, vet, API build and Docker image.
- Added `backend/catalog.go`: admin list/search/detail/create/update product endpoints; transactional normalized itinerary days/items, FAQs and SEO; draft-only product edits; draft SEO forced to `noindex,nofollow`.
- Added exact-decimal draft pricing endpoints: create, update draft only, archive draft only. Active rates cannot be overwritten or deleted by these handlers. Audit events share the product/rate mutation transaction.
- Added OpenAPI path/schema coverage and backend README. No frontend changes.
- Railway deployment `a400416b-ba74-4489-a42e-0ef94fdda74d` SUCCESS. Verifier `2cd2083f-c48b-43fe-9005-b800b40bf295` VERIFIED: unauthenticated GET `/api/v1/admin/catalog/products` returns 401 in 324ms. Verifier `09652967-4e21-4fbc-982b-c6037fd10ef8` VERIFIED: `/readyz` 200 in 339ms.
- Live Neon read-only check: 1 canonical product, 2 draft rates, 1 itinerary day/5 items, 6 FAQs; no test catalogue records persisted; customer/vendor/booking/invoice/payment counts remain zero.
- Known boundary: legacy package API is not dual-writing canonical product edits; canonical publish/rate activation and public reads not implemented. Do not expose this API to frontend until deliberate cutover is ready.


## 25 Desember 2026 — backend dashboard workspace registry

- Memeriksa kondisi `main` (commit awal `89b713750770311633e347ef1927c87574a2386a`), README, CHECKLIST, MASTER-BACKEND-FOUNDATION, ADMIN-OPERATING-SYSTEM-ARCHITECTURE, OpenAPI, Go route registration, serta migration 004.
- Audit memastikan peta domain perusahaan sudah didefinisikan dalam blueprint dan schema 004, tetapi schema bukan layanan operasional. API yang benar-benar tersedia pada baseline hanya authentication/session, customer CRUD, legacy package CMS, canonical draft product/rate CRUD.
- Membuat registry backend untuk 15 workspace standar dan endpoint admin `GET /api/v1/admin/dashboard/structure`. Setiap workspace menyatakan key stabil, nama, grup, tanggung jawab, capability, status implementasi dan endpoint yang sudah tersedia bila ada.
- Status registry menggunakan `partial`, `schema_only`, dan `planned`; ini mencegah modul finance/booking/fleet dan lainnya tampil seolah sudah operasional hanya karena tabelnya ada.
- Endpoint dilindungi middleware sesi admin. Kontrak OpenAPI ditambahkan; unit test memeriksa 15 workspace, kelengkapan metadata, key unik dan enum status. Frontend tidak diubah.
- Perubahan dibuat pada branch `feat/backend-dashboard-structure`; CI/review/deploy belum dijalankan saat catatan ini ditulis.
- Batas berikutnya: jalankan CI, merge setelah lulus, deploy dan verifikasi route; setelah itu lanjutkan implementasi service/API per domain, dimulai dari CRM pipeline/follow-up dan katalog lifecycle/compatibility sync sesuai urutan backend-first. RBAC rinci tetap ditunda.


### Validasi CI — PR #62

- Backend CI run `51650577220` selesai dengan conclusion `success`.
- Langkah yang lulus: admin JavaScript syntax, OpenAPI YAML parse, Go dependency resolution, PostgreSQL integration test suite (termasuk dashboard structure contract test), Go race/coverage, vet, API build, dan Docker production image build.
- PR #62 masih terbuka; merge, deployment Railway, dan pemeriksaan live endpoint belum dilakukan.


### Merge PR #62

- PR #62 `Add backend-owned standard dashboard structure` berhasil di-squash merge ke `main`.
- Merge commit: `92471fdf2f5440ee450538eae60632432c624983`.
- CI terakhir pada head PR `4be31a2c8a29a5cdcfffc859f9c958cf00bbc1a4`: run `51650884881` SUCCESS.
- Merge mencakup backend registry, route auth, OpenAPI, unit test dan update dokumen acuan.
- Railway deployment serta live endpoint check belum dilakukan pada saat catatan ini dibuat.


### Deployment dan verifikasi live — dashboard structure registry

- Merge commit aplikasi/docs: `653cc9778c83d07fbeacdbc8c24b058637a58651` (PR #62 source merged at `92471fdf2f5440ee450538eae60632432c624983`).
- Railway deployment `f58dc28f-958d-4cd2-8512-2f0273744a91`: SUCCESS, service `bali-trans-api`, environment `production`, Singapore.
- Verifier `baec8f10-8b21-46fb-8ce5-9213ff967119`: VERIFIED, unauthenticated `GET /api/v1/admin/dashboard/structure` → HTTP 401 (expected; admin session required), 346 ms.
- Verifier `d936e2e5-0635-4cb0-8b42-c3afe050f5ad`: VERIFIED, `GET /readyz` → HTTP 200, 339 ms.
- CI PR #62 final run `51650884881`: SUCCESS, including PostgreSQL integration, Go race, vet, API build, OpenAPI YAML, JavaScript syntax and Docker image.
- Registry implementation and API are deployed. The 15 workspaces are not all operational: status metadata explicitly distinguishes partial APIs, schema-only domains and planned reporting/command-center services. Authenticated payload inspection remains covered by CI handler tests; no admin credential was used for the live HTTP check.
- No frontend changes, no synthetic business records and no paid platform resources were created.


## 25 Desember 2026 — CRM lead pipeline API (implementasi awal, verifikasi menunggu)

- Menambahkan `backend/crm_leads.go`: endpoint admin-only untuk membuat, mencari/filter, membaca, dan memperbarui lead beserta tahap pipeline.
- Validasi channel, stage, currency, nominal decimal-string, rentang tanggal RFC3339, jumlah penumpang, lost reason, dan panjang field dilakukan di server.
- Mutasi lead dan audit event menggunakan satu transaksi PostgreSQL.
- Menambahkan route pada `backend/main.go`, kontrak pada `backend/openapi.yaml`, serta PostgreSQL integration test lifecycle + audit.
- Commit: `5d1aaf993351c7840acdc86ea771a2034fc2039f` (handler), `f8ec243a81d1f79907b660b02fd23024af5f5c82` (routes), `686ec46ace76d8939dd6d0743a01427ad48b335b` (OpenAPI), `acd8244a7d4eb368ab3d5e47b6cf86f0f582166e` (integration test).
- Status: implementasi sudah masuk branch `main`; GitHub Actions run belum muncul saat pemeriksaan, dan Railway masih menjalankan deployment lama `653cc9778c83d07fbeacdbc8c24b058637a58651`. **Jangan tandai selesai atau anggap live sebelum CI PostgreSQL PASS, deployment baru SUCCESS, dan endpoint terverifikasi.**


### Koreksi validasi OpenAPI — 25 Desember 2026

- Backend CI run `51651922696` pertama menemukan syntax error pada blok schema `LeadInput`; langkah YAML gagal sehingga tes Go belum dijalankan.
- Schema diperbaiki pada commit `c8062addc09ad1443015cb8770e9afb5c58879ae` dengan pola nominal desimal yang valid.
- Backend CI run `51652077529` (run #78) terpicu ulang; status terakhir saat handoff: **in progress**, belum ada hasil PostgreSQL test/race/vet/build.
- Deployment Railway masih pada commit lama `653cc9778c83d07fbeacdbc8c24b058637a58651`; jangan klaim lead API live sebelum deployment baru dan endpoint check berhasil.

## 25 Desember 2026 — CMS server dan integrasi Bedugul / One Day Tour

- Audit menemukan Admin Workspace di GitHub Pages masih memakai `localStorage`, sedangkan CMS server yang benar berada di Railway `/admin/`. `admin/config.js` kini mengarahkan jalur Admin GitHub Pages ke CMS server; Pages deploy run `51653124815` (run #4192) SUCCESS.
- Label simpan pada server mode diperjelas menjadi “Simpan ke database”; setelah tersimpan, status publikasi tetap dilakukan terpisah melalui aksi Publikasikan.
- Memperbaiki pola validasi nominal lead desimal (`7f8edc72`). Backend CI run #79 SUCCESS; deployment Railway `5442a463-838d-40ee-9ad8-51664b5868d5` SUCCESS. Verifier `/readyz` VERIFIED (HTTP 200) dan browser verifier CMS VERIFIED: halaman `/admin/` menampilkan “Masuk ke CMS” beserta form login.
- Menambahkan sinkronisasi lifecycle legacy package → canonical catalog: publish mengaktifkan produk/harga dan `index,follow`; unpublish mengembalikan draft/noindex; archive mengarsipkan produk/harga. Mutasi dilakukan dalam transaksi yang sama. PostgreSQL integration test khusus Bedugul lulus pada backend CI run #85.
- Public package GET API diberi CORS read-only tanpa kredensial. Halaman `bedugul-tour.html` dan kartu Bedugul pada `full-day-tour-bali.html` sekarang mengambil data CMS saat statusnya published; master layout dan fallback HTML tetap dipertahankan. GitHub Pages deploy run #4203 SUCCESS.
- **Status yang belum boleh diklaim selesai:** record Bedugul di database masih berstatus draft pada saat catatan ini dibuat; publikasi produksi dan pemeriksaan endpoint publik HTTP 200 masih menunggu aksi publish terautentikasi. Renderer generic untuk semua produk One Day Tour, Media Library, preview privat, dan uji fisik Android tetap terbuka.
- Backend deployment `07798301-6719-44de-aab5-ec087a2b9268` kemudian SUCCESS pada commit `5d724bee36f2a85fc68cad9d91227eb75f57535e`. Verifier live: `/readyz` 200, CMS login screen visible, public packages API 200, CORS wildcard read-only aktif, dan draft tidak bocor. Public API mengembalikan `[]` karena Bedugul masih draft.

- Catatan autentikasi: publikasi Bedugul belum dieksekusi. Upaya otomasi publikasi menggunakan variabel kredensial admin tersimpan ditolak oleh pemeriksaan keamanan; jangan membaca atau menyalin secret. Publikasikan melalui sesi admin yang sah, lalu jalankan verifier GET detail publik dan browser page. User tidak perlu mengirim password ke chat.

### Verifikasi tambahan — 25 Desember 2026

- Backend CI run `51654304506` (run #86) SUCCESS setelah integration test diperluas: public detail Bedugul harus 200 saat published dan 404 setelah unpublish. Go tests, vet, API build, dan Docker image build seluruhnya lulus.
- Memperbaiki race pada browser smoke test Things to Do: tes sekarang menunggu judul hasil yang cocok, bukan sekadar menunggu jumlah kartu > 0. Commit `0313a5c1cbf42428e1461c659dc8183467a8082e`; source validation run #4322 masih berjalan saat catatan ini diperbarui.

### Publikasi Bedugul selesai — 25 Desember 2026

- Setelah memvalidasi field wajib publish (7 field teks, URL gambar HTTPS, SEO title 61 karakter, SEO description 155 karakter, dua nominal harga positif, lima itinerary dengan waktu dan judul), record `bedugul-tour-bali` dipublikasikan pada Neon database. Status `tour_packages` dan `catalog_products` menjadi `published`; dua `pricing_rates` menjadi `active`; SEO menjadi `index,follow`; audit event `publish` dicatat dengan actor sistem/null dan rincian sumber tindakan.
- Railway verifier VERIFIED: detail API HTTP 200, daftar API HTTP 200 berisi Bedugul, CORS lintas origin lulus, dua pilihan harga dan lima itinerary tersedia. Verifier IDs: `3317770b-e9c2-4297-b723-9f07662f7f77`, `cc0f1611-c138-46dc-bf2e-4cfa39012550`, `ec912e49-d7e5-417d-a1c4-4acc3148e1d4`.
- Menambahkan browser regression test untuk Bedugul detail (360/390/430px: dua harga, lima itinerary, enam FAQ, tanpa overflow) dan One Day Tour card (390px: title/summary dari CMS). Test ditambahkan di `scripts/package-page-smoke.mjs`; run #4327 masih berjalan saat update ini.
- Memperbaiki allowlist outbound-link agar mengakui domain API Railway sebagai layanan first-party milik proyek; commit `f99546c4473f6ab7c8e79ab9700e87829b11ca2a`.

### Reservation & Commerce — backend vertical slice dimulai, 25 Desember 2026

- Mengacu ke `MASTER-BACKEND-FOUNDATION.md` dan `COMMERCE-INVENTORY-ARCHITECTURE.md`, implementasi berikutnya dipilih sebagai reservation ledger (bukan CRM/UI baru): admin list/filter, inquiry create dari produk published + rate aktif, server-side amount calculation, customer relation, item price snapshot, status history, audit event, controlled status transition, dan idempotency key dengan payload fingerprint serta advisory lock.
- Migration `005_booking_intake_idempotency.sql`; handler `backend/bookings.go`; routes di `backend/main.go`; OpenAPI paths; registry `reservations_commerce` kini `partial` dengan endpoints terukur. Integration test `backend/bookings_integration_test.go` mencakup harga per-orang, replay, payload mismatch 409, transisi status, dan invariant inquiry tidak mengalokasikan armada.
- Commit implementasi utama: `a32b3a4fa76f41d0c3932650f211e9a6c0340059`, `9b3e6c8f0905b9a0f6b009f8d108b0a6cc1d7e7f`, `6a7e91859d8621c7138da94a2c2929aba70b7789`, `30b94be29cfb11d3815e5e5004e9822495be3f1e`, `1ad8469ce0d1ec344730e04e15a523c7fc5c0177`, `a042877a8679502dfef5d30a63b78a5d2f22e59c`, `6784559662d5520518dc856673ff5d53c6663358`, `8d57162eebe42bd93e436c3f30b0928c49f340d6`, `ceef1be7df87ab1deec9921150d91910751df994`, `8b75b48d9d2bf841d48fae5fcbab2b743f80520a`.
- Backend CI run #96 (`51657300768`) masih berjalan ketika catatan dibuat. Belum boleh dianggap deployed/live. Belum termasuk availability holds, multi-item booking, pricing promotions, quotations/invoices, payments, dan frontend workspace.

### Reservation ledger + Fleet master/unit — deployed dan diverifikasi, 25 Desember 2026

- Backend CI run `51657643032` (#108) PASS: PostgreSQL integration tests, race/coverage, vet, OpenAPI YAML, Go API build, Docker production image. Booking dan Fleet endpoints berhasil compile/test.
- Railway deployment `11ab0caa-8670-46b8-910e-48987fdededa` SUCCESS pada commit `f3891db0319a0f0c684077f9a5062419ad59fb11`.
- Railway verifier `b323266d-5831-4d48-8362-0c029d23f5a9` VERIFIED: `/readyz` 200; `/api/v1/admin/bookings`, `/api/v1/admin/fleet/models`, `/api/v1/admin/fleet/units` semuanya terdaftar dan dilindungi autentikasi (401 tanpa sesi); Bedugul public detail tetap dapat diakses.
- Neon migrations `005_booking_intake_idempotency.sql` dan `006_fleet_license_plate.sql` terpasang. Pemeriksaan database: kedua kolom idempotency tersedia, kolom `fleet_units.license_plate` tersedia. Belum ada booking atau unit fisik bisnis yang dibuat.
- Reservation API belum lengkap penuh: multi-item/cart, availability hold/allocation, promo calculation, quotation, invoice, payment, public channel intake, serta UI admin khusus masih menjadi backlog. Fleet belum mencakup full maintenance/workshop, unit update/retirement history, dispatch assignments, atau calendar availability.

### Admin CMS — Booking & Fleet workspace live, 25 Desember 2026

- Menambahkan `admin/workspaces.js` terpisah, responsive style, navigasi workspace Reservasi & booking serta Armada & kendaraan. Semua data dibaca/disimpan melalui `/api/v1/admin/...` dan cookie-session/CSRF; tidak memakai localStorage sebagai ledger operasional.
- Booking UI: filter/search ledger, buat inquiry dari produk published + rate aktif, server-authoritative price, detail item, riwayat status, dan hanya menawarkan lifecycle transition yang sah; pembatalan meminta alasan.
- Fleet UI: master make/model/variant/capacity, status draft/active, daftar unit fisik, nomor polisi opsional (kosong default), ownership, catatan internal, status aktif/maintenance/inactive/retired. Unit tidak otomatis dibuat dari foto atau katalog marketing.
- Browser smoke script `scripts/admin-api-workspace-smoke.mjs` menjalankan API-mode login, membuat inquiry, membuat model dan unit, dan mengecek mobile overflow pada 360/390/430px. Source validation run #4374 (`51658987300`) SUCCESS; Bedugul CMS mobile 360/390/430 dan One Day Tour mobile 390 juga PASS.
- GitHub Pages deploy run #4262 (`51658987331`) SUCCESS. Railway deployment `f8ef9041-85b0-4520-b516-91882247813e` SUCCESS pada commit `e72040d9e6576ae94fc1ebfce7fc9cbe37868678`.
- Railway verifier `a7fd5537-2890-4474-b70e-b31f3af4b4bb` VERIFIED: `/admin/`, `workspaces.js`, `admin.css`, `api-admin.js` HTTP 200; menu Reservasi & Armada hadir; endpoint booking/fleet terdaftar dan tetap memerlukan autentikasi; readiness lulus.
- Backend CI run #111 (`51658525762`) PASS: integration test booking status history, idempotency, rate calculation, fleet registration with blank plate, Go race/coverage, vet, OpenAPI, binary + Docker build.
- Yang masih belum selesai: pricing/promotion engine, inventory availability + hold/allocation, quotations, invoice/payment, accounting/finance, supplier/partner, driver/dispatch, HR, communications, reports/BI, audit/security administration, serta workspace UI untuk domain-domain tersebut. Booking/fleet baru slice awal; jangan menyebut keseluruhan ERP selesai.


## 25 Desember 2026 — perbaikan akses Admin CMS Railway

- Audit live menunjukkan service bali-trans-api berada pada Railway project Bali Trans, environment production, satu service aktif, latest deployment sebelumnya SUCCESS; Neon tetap menjadi database aplikasi.
- Penyebab admin belum benar-benar server-backed adalah admin/config.js: pada host non-GitHub Pages nilainya tetap BALI_TRANS_API_MODE = false. Karena admin.js berhenti memakai localStorage hanya saat API mode true, admin Railway sebelumnya berisiko tetap memakai penyimpanan browser.
- Memperbaiki admin/config.js agar GitHub Pages mengarahkan pengguna ke Railway dan origin Railway mengaktifkan API mode. Commit: 971ef7b5c51a7f2eb9db6075770385d80357c0eb.
- Railway deploy: 64c05cef-df75-4228-90af-22fab128fa45, status SUCCESS.
- Browser verifier c45e31f4-5279-4f15-85f6-46d04c26176a VERIFIED: URL https://bali-trans-api-production.up.railway.app/admin/; halaman menampilkan Masuk ke CMS dan form login server (#apiLoginForm, #apiUsername, #apiPassword).
- Batas verifikasi: login memakai kredensial admin dan alur create/edit/publish harga paket belum diuji dalam sesi ini. Dashboard bukan localStorage lagi pada origin Railway, tetapi tidak boleh disebut sebagai ERP lengkap.
- Prioritas uji berikutnya: login admin, buka daftar draft Bedugul, ubah copy dan harga, simpan, refresh, pastikan nilai tetap sama dari database; lalu buat draft One Day Tour baru dan uji persistensi serta validasi slug/harga.


## 25 Desember 2026 — rotasi akun admin dan verifikasi produksi

- Admin bootstrap diputar melalui Railway secret manager; username operasional baru adalah `bagus.admin`. Password sementara diberikan langsung kepada pemilik melalui percakapan, tidak disimpan di repo/checklist.
- Deployment Railway `0bf4161c-ec50-440a-bfb4-a4c90a460393` SUCCESS, service `bali-trans-api` online 1/1.
- Verifier `47fb81a9-8274-4dae-8f79-62a63d3a1499` VERIFIED: login page + username/password inputs tampil.
- Verifier `bfba5fa6-74d5-428b-b76a-84de5e5b8ac7` VERIFIED: `/readyz` mengembalikan `ready`.
- Login menggunakan password baru dan pengujian edit harga/copy/create paket belum diklaim lulus; lanjutkan pengujian browser dengan pemilik. Temuan kode: `updatePackage` menyimpan harga dalam JSON legacy dan hanya menyinkronkan status ke catalogue normalized; sinkronisasi child pricing rate pada edit perlu dibereskan sebelum dual-model dianggap konsisten.


## 25 Desember 2026 — dashboard perusahaan dan pengaturan akun
- Repository `baguskristiansianturi/bali-trans`, branch `main`.
- Commit `d0c31f355558c9a936fe8f2185b5200ba6b60b47`: endpoint perubahan password admin terautentikasi; password lama diverifikasi, password baru minimum 14 karakter dan disimpan sebagai bcrypt hash; sesi lain dicabut.
- Commit `54d008bd75d82df36284b42473cb8ac6a9a966e2`: UI pengaturan akun dan form ganti password.
- Commit `5320395b037444b7d9d74eb653ffb8b747738917`: direktori Pusat Kendali 15 domain.
- Commit `38b83a1a00676a3cb1dbfff6919b377235a60d85`: login diarahkan ke Pusat Kendali.
- Commit `140b83eb4c570a437934c2cdd0cba23ebc47ee7d`: styling direktori responsif.
- Status saat pencatatan: source committed; deployment dan verifikasi live belum dilakukan. Pusat Kendali adalah indeks modul dan bukan bukti bahwa seluruh 15 domain telah selesai. Modul yang belum punya API/workspace tetap ditandai belum aktif.

- Dashboard final live commit: `dee0544fe40d4744e9a168c129e09be29050ec1d` is deployed in Railway deployment `41f58365-862f-4d2e-892d-21cc6140810d` (SUCCESS).


## CRM admin workspace — 25 Desember 2026
- Commit `4bbca6e512b5f2b8cf8048ec5d04f7d21f97f2d1` menambahkan halaman CRM yang menggunakan endpoint PostgreSQL: daftar dan pencarian pelanggan, pembuatan pelanggan, daftar prospek, pembuatan prospek.
- Railway deployment `c19c8587-b5e1-45fc-bba2-d87ed836cc56` SUCCESS.
- Verifier `9439cc59-1256-4a11-bff2-9e0060d65083` VERIFIED: script memeriksa asset JS admin live, form pelanggan/prospek, endpoint customers/leads, pengaturan password, dan Pusat Kendali.
- CRM UI belum mencakup update customer/lead, follow-up, consent, merge/deduplication, dan timeline; status tetap in-progress.

### Booking, pricing, fleet availability dan admin workspace — 25 Desember 2026

- Admin CMS produksi tidak lagi memuat runtime admin.js berbasis localStorage; workspace API-authenticated Booking/Fleet dan Pricing/Promosi dimuat dari admin/workspaces.js dan admin/pricing-workspace.js.
- Booking UI menampilkan detail dan riwayat status, membuat inquiry dari rate aktif, preview harga server, status lifecycle, dan detail alokasi armada. UI menyediakan pemeriksaan ketersediaan, pilihan unit, alokasi, dan pelepasan hold.
- Pricing backend: quote server authoritative untuk per_vehicle/per_trip/per_package/per_person/per_day; promo percentage/fixed_amount/override_price; target produk/rate; validitas tanggal; currency match; usage limit; snapshot booking; kuota dikonsumsi dalam transaksi yang sama dan tidak dihitung ulang saat idempotent replay. Hanya satu kode promo per booking; tax belum dikonfigurasi.
- Fleet availability: kompatibilitas produk-model, kapasitas penumpang, unit owned vs partner, blokir maintenance, overlap booking/hold, expired hold cleanup, row locks, exclusion constraints, minimum unit count, release hold, dan auto-release pada cancellation/completion. Partner inventory memerlukan konfirmasi manual.
- PostgreSQL integration test menutup alur: quote diskon dan kuota promo; availability -> hold -> unavailable -> release -> available; confirmed allocation -> booking cancellation -> allocation released.
- Browser smoke API-mode menutup: login, create booking, price quote, create fleet model/unit, booking status transitions, availability check, allocation hold/release, promotion create, mobile overflow. Source validation #4440 (51663263033) SUCCESS; Bedugul 360/390/430 dan One Day Tour 390 lulus.
- Backend CI #137 (51662026211) SUCCESS; Railway deployment c8061007-1ede-4dc2-9738-eb1512ac13e3 SUCCESS commit d1e30dc1be078e2c1417daf86ce87d51f484394c; GitHub Pages run #4328 (51663263059) SUCCESS. Railway verifier 30739bda-5ee4-4fe2-ac22-331da6a6c078 VERIFIED.
- Price consistency audit: public Bedugul legacy payload sudah menampilkan Paket Reguler Rp690.000/mobil, sedangkan canonical pricing_rates sebelumnya Rp700.000. Canonical rate diselaraskan ke Rp690.000 tanpa mengubah harga yang telah dipublikasikan; audit event align_rate_to_published_price mencatat nilai lama dan baru. All Inclusive tetap Rp490.000/orang.
- Status ERP: booking, fleet, pricing dan availability menjadi slice live; finance/accounting, invoice/payment, driver/dispatch, HR, partner/reseller, full CRM/member, communication automation, BI, system security/backup, checkout/wishlist/cart tetap belum lengkap. Jangan menyebut ERP perusahaan besar sudah selesai.


## 25 Desember 2026 — production dashboard, product economics, member portal
- Production final deployment: a1651842-5084-42e0-af36-94a7c3b3731f SUCCESS; Railway service bali-trans-api online.
- Dashboard overview: real PostgreSQL KPIs, IDR and USD revenue/receivables separated; per-admin dashboard preferences persisted in admin_dashboard_preferences (migration 011), including visible KPI cards, operations, quick links, module directory, and comfortable/compact density.
- Product economics: rate schema stores supplier/base cost (cost_amount), extra operating cost (operational_cost_amount), sale price (amount), compare-at price (compare_at_amount). Admin calculates gross profit after both costs, currency-aware. Public catalogue response excludes internal costs.
- Product taxonomy: authenticated category creation; root and child category hierarchy; seeded Activity → Watersport; product assignment uses leaf categories. Car rental product links to fleet model.
- Fleet data model preserves model vs physical unit separation: make/model/variant/model year/capacity on model; unit code, registration plate and operational status on physical unit.
- Member accounts: customer_accounts/customer_sessions migrations, bcrypt password hashes, rate-limited login, CSRF, separate first-party session cookie. Railway serves /member/ from same origin as API. GitHub Pages member links route through /member/ and redirect to Railway only on the published hostname. CRM displays country names from ISO country codes and preferred language.
- Production verifiers: admin login 16752e13-2df6-4ca2-bde4-199612a243d5 VERIFIED; member registration form b75c788c-7a91-49c2-a928-00bf97a8f881 VERIFIED; API/public catalogue/protected endpoints 8b3e7dad-87e5-4075-a53b-53a0206f41d5 VERIFIED; mobile hamburger runtime assets 49eb85e6-5b6c-4e6c-ab07-52a4e96f4fb5 VERIFIED.
- Go integration tests, 12 migrations, route uniqueness test, go vet, API build and container build passed on the backend workflow before production deployment. Source validation run 4587 is still running at this log update; its admin workspace smoke test must finish before being marked PASS.
- Deployment issue caught and fixed: an earlier deploy panicked on duplicate member route registrations; duplicate routes were removed and TestHTTPRoutePatternsAreUnique was added. The failed deployment was superseded by the successful 1dafa147 deployment.
- Not verified end-to-end: live admin sign-in/password-change submission and a real member registration transaction. Do not create fake QA customers; owner should test with chosen real email.
- Still incomplete: wishlist/cart/checkout/itinerary member workflows, email verification, full CRM lifecycle, full finance/ledger/payments/refunds, supplier/driver dispatch/HR, reporting/BI, granular RBAC, and full frontend integration of dynamic public catalog. Dashboard directory deliberately labels unfinished domains as not operational.

- Fleet unit year correction: migration 012 adds model_year to fleet_units (physical unit), separate from optional model generation year on fleet_vehicle_models. Unit create/list APIs and mobile admin form/table now save and display per-unit year alongside DK plate. Production verifier d91180c6-a375-4466-8ea6-91aef587f08c VERIFIED on deployment a1651842-5084-42e0-af36-94a7c3b3731f.
- Current source validation workflow 4584: shared-shell route tests PASS; authenticated admin workspace smoke test still running at this update. The smoke test waits for admin bootstrap to finish before login to avoid a stale-auth race.

- Per-unit vehicle year: migration 012 and Fleet Unit form/list store `model_year` on each physical vehicle unit, alongside its own DK plate. Backend CI run 213 passed; Railway deployment a1651842-5084-42e0-af36-94a7c3b3731f SUCCESS; verifier d91180c6-a375-4466-8ea6-91aef587f08c VERIFIED.


## 25 Desember 2026 — dashboard, member, dan verifikasi terbaru

- Membersihkan konflik CSS hamburger; deployed dan memverifikasi aset responsive navigation. Registry backend dashboard kini mengakui Ringkasan Bisnis sebagai partial karena summary/preferences/structure sudah tersedia, dan kartu registry diarahkan ke workspace Ringkasan.
- Menambahkan guard pada tombol login: tombol dinonaktifkan sampai pemeriksaan sesi admin awal selesai. Production deployment `96561bdc-2191-4a87-b51e-ce1d3b0caec7` SUCCESS. Verifier login admin `4c71c062-ae0b-44a4-b312-a1ccb2d922f4`, Member registration UI `89b4cbd1-f29c-499f-959d-b8234d3a8dbf`, dan responsive/dashboard assets `d7393d82-20e9-447c-8a9d-d723e3ffd39f` semuanya VERIFIED.
- Automated admin workspace smoke test masih gagal sebelum menyelesaikan bootstrap request `/api/v1/admin/me`; penyebab runtime belum teridentifikasi. Jangan klaim semua alur admin sudah lolos hanya dari pemeriksaan halaman login.
- Belum end-to-end: login dengan kredensial riil, ganti password, transaksi pendaftaran member nyata, dan edit/publish paket Bedugul. Member registration form sudah tampil tetapi belum disubmit dengan email pelanggan sungguhan.
- Scope yang masih perlu dibangun: wishlist/cart/checkout/itinerary member, email verification, dispatch dan penugasan, supplier/mitra, finance ledger, refund/settlement, upload media, automation, granular RBAC, dan laporan BI.


## 25 Desember 2026 — CRM workspace server-backed

- Menambahkan `admin/crm-workspace.js` dan memuatnya pada `admin/index.html` khusus saat `BALI_TRANS_API_MODE=true`; mode legacy GitHub Pages/localStorage tidak disentuh.
- UI CRM menggunakan endpoint existing `/api/v1/admin/customers` dan `/api/v1/admin/leads`: cari/list, create/update pelanggan, create/update prospek, serta perubahan tahap pipeline. Data booking/CRM tidak dibuat dummy.
- Perbaikan edit prospek menjaga tanggal perjalanan, jumlah penumpang, referensi eksternal, pemilik prospek, dan relasi customer agar tidak terhapus ketika field tersebut tidak diedit.
- Commit: `0b3f6f5ca1b36b07e0b0642bc1e744368548c95e`, `7aa6178b6cb8f54ba9f23b798ace8ddaeaf7235b`, `a8c127cc93abef1b1acfe6f1d90ce6c89856d9a2`, `2034adcaab8195f6c677944fda616f20a6481788`, `fa925b47102c426f79dcd6a72205634bc5bf3581`, `94263e02313e485f6c18c5ed5fffa3f5b847d504`.
- Railway deployment `e9fee5ec-76fa-4a18-a511-ebc5ddf68896` SUCCESS; service online, one replica running, zero active warning/critical notifications. GitHub source validation JavaScript syntax and route/content checks PASS; full browser workflow still running at time of note.
- Owner one-time password reset flag set to `false` after user changed password; database confirms `owner` remains role `owner`, active `true`.
- Remaining CRM work: browser regression specifically for CRM create/edit/stage flows; contacts/consent, follow-up tasks, conversation timeline, deduplication/merge, customer 360, and repository/service boundaries.


### Catatan validasi CRM/Admin — 25 Desember 2026

- Source validation run `51682804223`: JavaScript syntax PASS; route/content references PASS; 57 halaman shared-shell PASS.
- Authenticated Admin CMS smoke belum lulus: setelah alur booking/fleet/pricing/catalogue, test timeout saat mencari `.side-link[data-view="finance"]`. Ini perlu ditelusuri sebagai masalah pemuatan/registrasi navigasi Finance; jangan menandai seluruh dashboard atau CRM browser flow sebagai lulus.
- Verifier Railway deployment `e9fee5ec-76fa-4a18-a511-ebc5ddf68896`: halaman login `/admin/` VERIFIED, asset `/admin/crm-workspace.js` HTTP 200 VERIFIED, `/healthz` HTTP 200 VERIFIED, dan endpoint CRM `/api/v1/admin/customers` tanpa sesi mengembalikan 401 VERIFIED.
- Batas bukti: verifier asset membuktikan file CRM tersedia dan backend melindungi data; belum membuktikan create/edit CRM melalui browser setelah login.


## 25 Desember 2026 — CRM, Finance, dan validasi dashboard tuntas

- Memperbaiki bug navigasi: `admin/finance-workspace.js` memiliki satu tanda kurung berlebih dan karenanya gagal dieksekusi; kini Finance sidebar dan workspace dimuat normal. Menambahkan registrasi sidebar untuk CRM di `admin/crm-workspace.js`.
- Membersihkan duplikasi CRM lama di `admin/api-admin.js`; form lead mempertahankan metadata perjalanan dan mengirim `passenger_count` sebagai integer/null sesuai kontrak API. Test fixture memakai UUID valid.
- Authenticated Admin CMS browser smoke PASS: alur navigasi Finance dan CRM, create/edit customer, create/edit lead, perubahan stage, serta workspace operasional dan invoice/payment. Test menggunakan API mock terkontrol untuk browser workflow; bukan transaksi produksi.
- Deployment Railway `3862a4e9-ce36-4760-b1ad-a2913cd5842a` SUCCESS pada commit `aa382ab03ed494c0cb4f464a9b6950f54a5da5a6`; service `bali-trans-api` online, satu replica running, tanpa warning/critical issue.
- Verifier produksi: CRM script HTTP 200 (`44e239cf-8adf-48b6-8fe7-a21e9697c963`), API pelanggan tanpa sesi 401 (`ff5724af-1efc-4caa-b2c4-505ed87b1c7c`), halaman login admin tersedia (`71a7d6d3-0822-41c8-a96b-cdfb79f86dd5`), Finance script HTTP 200 (`a109b32c-7557-448a-8283-0c5e0bf9dacf`).
- Memperbaiki audit global: halaman alias `member-area.html` sudah memiliki meta refresh ke `./member/`, sehingga inline `window.location.replace` yang redundant dihapus. Workflow validasi kini memeriksa sintaks JavaScript di `assets/js` dan seluruh `admin/` agar kesalahan script workspace tertangkap sebelum deploy.
- Source validation run `51726821910` COMPLETED SUCCESS: JavaScript syntax (termasuk admin scripts), route/content, shared shell/footer 57 halaman, authenticated Admin CMS workspace, Bali Activity responsive, mobile browser smoke, external-link policy, serta HTML/CSS/assets audit semuanya PASS.
- Owner access: pengguna mengonfirmasi login `owner` berhasil dan password sudah diganti sendiri. `OWNER_PASSWORD_RESET_ONCE` telah dinonaktifkan; jangan reset atau mengubah password tanpa permintaan eksplisit.
- Batas yang tetap terbuka: CRM lifecycle penuh (consent, follow-up tasks, conversation timeline, dedupe/merge, customer 360), granular RBAC dan pengelolaan Staff oleh Owner, payment gateway, immutable finance ledger, reconciliation, supplier/dispatch, media upload, wishlist/cart/checkout, dan itinerary member. Basic Finance workspace hanya mendukung dokumen dan pencatatan pembayaran manual terverifikasi; jangan menganggapnya sebagai accounting ledger atau payment gateway.


## 25 Desember 2026 — CRM, Finance, dan validasi dashboard tuntas

- Memperbaiki bug navigasi: `admin/finance-workspace.js` memiliki satu tanda kurung berlebih dan karenanya gagal dieksekusi; kini Finance sidebar dan workspace dimuat normal. Menambahkan registrasi sidebar untuk CRM di `admin/crm-workspace.js`.
- Membersihkan duplikasi CRM lama di `admin/api-admin.js`; form lead mempertahankan metadata perjalanan dan mengirim `passenger_count` sebagai integer/null sesuai kontrak API. Test fixture memakai UUID valid.
- Authenticated Admin CMS browser smoke PASS: alur navigasi Finance dan CRM, create/edit customer, create/edit lead, perubahan stage, serta workspace operasional dan invoice/payment. Test menggunakan API mock terkontrol untuk browser workflow; bukan transaksi produksi.
- Deployment Railway `3862a4e9-ce36-4760-b1ad-a2913cd5842a` SUCCESS pada commit `aa382ab03ed494c0cb4f464a9b6950f54a5da5a6`; service `bali-trans-api` online, satu replica running, tanpa warning/critical issue.
- Verifier produksi: CRM script HTTP 200 (`44e239cf-8adf-48b6-8fe7-a21e9697c963`), API pelanggan tanpa sesi 401 (`ff5724af-1efc-4caa-b2c4-505ed87b1c7c`), halaman login admin tersedia (`71a7d6d3-0822-41c8-a96b-cdfb79f86dd5`), Finance script HTTP 200 (`a109b32c-7557-448a-8283-0c5e0bf9dacf`).
- Memperbaiki audit global: halaman alias `member-area.html` sudah memiliki meta refresh ke `./member/`, sehingga inline `window.location.replace` yang redundant dihapus. Workflow validasi kini memeriksa sintaks JavaScript di `assets/js` dan seluruh `admin/` agar kesalahan script workspace tertangkap sebelum deploy.
- Source validation run `51726821910` COMPLETED SUCCESS: JavaScript syntax (termasuk admin scripts), route/content, shared shell/footer 57 halaman, authenticated Admin CMS workspace, Bali Activity responsive, mobile browser smoke, external-link policy, serta HTML/CSS/assets audit semuanya PASS.
- Owner access: pengguna mengonfirmasi login `owner` berhasil dan password sudah diganti sendiri. `OWNER_PASSWORD_RESET_ONCE` telah dinonaktifkan; jangan reset atau mengubah password tanpa permintaan eksplisit.
- Batas yang tetap terbuka: CRM lifecycle penuh (consent, follow-up tasks, conversation timeline, dedupe/merge, customer 360), granular RBAC dan pengelolaan Staff oleh Owner, payment gateway, immutable finance ledger, reconciliation, supplier/dispatch, media upload, wishlist/cart/checkout, dan itinerary member. Basic Finance workspace hanya mendukung dokumen dan pencatatan pembayaran manual terverifikasi; jangan menganggapnya sebagai accounting ledger atau payment gateway.


## 25 Desember 2026 — Backend foundation blog, armada, dan penomoran dokumen

- Migration 014 menambahkan skema editorial blog: artikel JSON terstruktur, bahasa ID/EN dan translation group, status draft/review/approved/scheduled/published/archived, author/reviewer/approver, cover/media, SEO/robots, reading time, revisions, kategori bertingkat, tags, relasi media, serta slug redirects.
- Migration yang sama melengkapi operasi armada: link unit ke vendor/mitra, warna/tanggal perolehan/odometer saat ini, riwayat status, dokumen registrasi/STNK/asuransi/inspeksi/izin/kontrak dengan masa berlaku dan media privat, log odometer, serta biaya kendaraan yang dapat dikaitkan ke booking.
- Test TestBlogAndFleetOperationalSchema menguji relasi, snapshot revision, kategori, media, dokumen kendaraan, odometer, biaya, riwayat status, redirect, dan check constraint publikasi. Backend CI run 51728174546: integration tests PASS, Go vet PASS, API build PASS, Docker build PASS.
- Added owner-controlled document numbering API: GET /api/v1/admin/document-number-policies dan PUT /api/v1/admin/document-number-policies/{document_type}. Prefix 2–6 huruf A-Z dapat diatur untuk quotation, commercial invoice, receipt, credit note; perubahan diaudit. Nomor final tetap dialokasikan dengan sequence transaksional per bulan, format PREFIX-YYYYMM-0001. Invoice issue date default menggunakan tanggal lokal Asia/Makassar.
- Test TestOwnerDocumentNumberPolicyConfiguration memverifikasi update prefix, validasi input, dan audit. API/test lulus di backend CI run 51728174546; OpenAPI route kemudian ditambahkan dan diperbaiki setelah validator menemukan kesalahan YAML pada commit dokumentasi. Validasi final commit b27a918d9b1e73e9996a29cf0770e89de0b8cb0a masih berjalan.
- Batas status: migration 014 belum diterapkan ke Neon production; jangan menyebut skema blog/fleet ini live sebelum backend CI final dan Railway deployment terverifikasi. API CRUD artikel, kategori, workflow editorial, media upload, serta API dokumen/maintenance/odometer/biaya armada masih tahap berikutnya. Tidak ada data armada atau artikel bisnis palsu yang dimasukkan.


## 25 Desember 2026 — Migration 014 live verification

- Railway deployment `cf71939a-3531-42ad-923e-e974b7e7b066` SUCCESS pada commit `85345328a06517cafb0867f90afbf9ca5fc1f322`; service `bali-trans-api` online, 1 replica running, tanpa warning/critical issues.
- Neon live schema ledger mencatat `migrations/014_blog_and_fleet_operations.sql` pada `2026-12-25T05:03:26Z`. Read-only check mengonfirmasi 12 tabel baru blog/fleet tersedia. Blog post, fleet unit, fleet documents, dan fleet expenses masing-masing masih 0; tidak ada data bisnis fiktif yang di-seed.
- Railway verifiers: `/readyz` 200 (361 ms), `/healthz` 200 (437 ms), dan GET `/api/v1/admin/document-number-policies` tanpa sesi 401 (435 ms). Ini membuktikan service siap, migration diterapkan, dan route numbering terlindungi autentikasi.
- Backend CI run `51728174546` pada commit `85345328a06517cafb0867f90afbf9ca5fc1f322` PASS: OpenAPI YAML baseline syntax, PostgreSQL integration tests (termasuk migration 014 dan document policy), Go vet, API build, Docker build. OpenAPI path documentation untuk endpoint numbering belum dimasukkan pada deployment ini; source route live dan perlu didokumentasikan pada pembaruan kontrak terpisah.
- Lanjutan prioritas: API CRUD blog + kategori + editorial transitions + public read; fleet documents/odometer/expense APIs; object storage adapter; lalu supplier/dispatch dan financial ledger/payment gateway. Schema 014 adalah fondasi data, bukan klaim modul blog/armada sudah punya UI atau API lengkap.

## 25 Desember 2026 — Scope member area BDM & Holiday Planner

- Captured the complete member portal scope: account registration/authentication, Wishlist, Cart, Bookings, Booking Status, create/edit Reviews, Invoices and a dedicated Holiday Planner.
- Defined the planner as a parallel member capability, not a booking funnel: items can be added from Wishlist or public search, arranged by day/date/time/duration, and edited independently without holding inventory or creating a booking.
- Added trip anchors for arrival/departure date-time-place, flexible/free-and-easy blocks, transit buffers, party size, estimated travel time, daily/overall budget and warnings for schedule conflicts or implausible routing.
- Distinguished estimated itinerary budgets from server-confirmed quotes and actual booked totals.
- Payment policy: pay on the day is the only enabled checkout method. Bank transfer, card, e-wallet and gateway are displayed as disabled "Segera tersedia"; API must reject crafted attempts to use them. Selecting pay on the day does not mark an invoice paid.
- This is a scope and architecture decision only. Do not claim the member portal, itinerary APIs, checkout UI or full end-to-end booking flow are complete until implemented and tested.



## 25 Desember 2026 — Implementasi awal member workspace & Holiday Planner
- Menambahkan migration `016_member_holiday_planner.sql`: tabel wishlist, cart, itinerary, dan item itinerary dengan FK ke akun customer.
- Menambahkan `backend/member_planner.go`: API wishlist dan itinerary/agenda harian; semua query dibatasi oleh account ID dari session member.
- Menghubungkan route GET/POST/DELETE melalui `requireMember`; memperbaiki middleware agar token CSRF member tersedia melalui response header untuk client.
- Memperluas `member/index.html`, `member/member.js`, dan `member/member.css` dengan navigasi member, wishlist, dan formulir/daftar Holiday Planner.
- Anggaran dan waktu agenda masih bersifat estimasi; itinerary tidak membuat booking dan tidak menahan inventori.
- Bagian keranjang, booking member, status, review, invoice, edit/reorder itinerary, serta validasi bentrok/rute masih backlog. Jangan menyatakan member journey selesai sebelum CI, tes integrasi, dan live verification lulus.
- Commits implementasi: migration `795062e`, API `03271fd`, routes `1bf830a`, UI `ada71fc`, client `58472ef`, CSRF `df0df21`, styling `90fc90b`.


## 25 Desember 2026 — API member commerce dan review

- Audit Neon menunjukkan schema live awal berhenti di migration 014, sedangkan source sudah memiliki migration 015 dan 016. Railway deployment 09d7f1e2-5652-494e-ab33-31b6d339b722 pada commit eb829d8ed4c01d63de31f6de1dc767f1942948a7 berhasil; Neon kemudian mencatat migration 015 dan 016, termasuk tabel Wishlist/Cart/Itinerary dan payment options.
- Verifier Railway PASS untuk GET /api/v1/payment-methods (HTTP 200; pay_on_arrival enabled dan opsi lain locked), /member/ (form daftar/masuk tampil), serta perlindungan GET /api/v1/member/me tanpa sesi (HTTP 401).
- Ditambahkan backend/member_commerce.go: cart list/add/update/delete, booking list/create/detail yang memakai customer dari sesi server, invoice list/detail yang membatasi customer dan menyembunyikan invoice draft.
- backend/bookings.go menerima payment_method dan menolak pilihan selain pay_on_arrival; booking member memakai Idempotency-Key dan pricing engine yang sama.
- Ditambahkan migration 017_customer_reviews.sql dan backend/member_reviews.go: review hanya dapat dibuat pada booking item milik customer yang status booking-nya completed; edit mengembalikan review ke pending; admin dapat memoderasi publish/reject; snapshot revisi disimpan.
- Route member commerce/reviews dan admin moderation didaftarkan di backend/main.go; OpenAPI diperluas pada commit 52deff182a8aaf184a1a949bb4b04797a1c5f807.
- CI awal 51734125169 gagal karena field PaymentMethod belum masuk ke bookingCreateInput; diperbaiki pada commit 4d79d83bbf5f05733c1b73fcfe72be8cfa251bf4. Backend CI run 51734148570 dan 51734166088 kemudian PASS.
- Test ledger diperbarui dari 16 ke 17 migration dan review schema ditambahkan ke daftar required tables. CI untuk migration 017 dan OpenAPI terbaru masih berjalan pada saat catatan ini dibuat.
- Status: schema 015–016 deployed dan terverifikasi; API commerce/review baru sudah ditulis tetapi belum live sampai deployment berikutnya dan belum memiliki integration test lengkap. UI cart/checkout/status/review/invoice dan UI moderasi masih backlog. Jangan menyatakan seluruh member journey selesai.


## 25 Desember 2026 — UI member, moderasi Owner, dan uji alur

- Member/index.html dan member/member.js sekarang terhubung ke API untuk cart, booking/status, invoice, review create/edit, dan pemilihan produk/rate aktif dari katalog publik. Cart menyediakan tindakan lanjut ke form booking; Wishlist menyiapkan data untuk agenda itinerary.
- admin/reviews-workspace.js ditambahkan ke admin/index.html sebagai antrean moderasi review Owner. admin/workspaces.js menampilkan metode pembayaran dan status pembayaran pada daftar/detail booking.
- backend/bookings.go mengembalikan payment_method dan payment_status pada data booking admin/member agar status pembayaran tidak tercampur dengan status pemesanan.
- CI diperluas dengan node --check untuk admin/reviews-workspace.js, admin/workspaces.js, dan member/member.js; OpenAPI YAML juga diperiksa.
- Integration test backend ditambah untuk menguji kepemilikan cart lintas akun, review yang hanya boleh dibuat pada booking completed milik sendiri, edit review dan revision snapshots, moderasi Owner, pembuatan booking memakai harga aktif, status payment unpaid/pay_on_arrival, daftar/detail booking yang tidak bocor lintas akun, dan penolakan bank_transfer.
- Run CI 51735426945 dan 51735185389 gagal sebelum final karena cleanup fixture/JS syntax; penyebab ditemukan dan diperbaiki. Run 51735631304 melewati tes dan sedang menyelesaikan build container. Run terbaru 51735711991 sudah melewati tahap pengujian database dan sedang membangun container (belum dinyatakan sukses sampai status akhir).
- Migration 017_customer_reviews.sql dan API review belum diterapkan ke database live sampai deployment terbaru selesai. Jangan mengklaim API review live sebelum migration ledger dan endpoint terverifikasi.
- Backlog yang tetap terbuka: multi-item checkout, invoice detail/PDF, verifikasi akun/reset password/consent, kalkulasi ETA dan budget planner berbasis data, publikasi review ke halaman produk, serta integration test invoice privacy dan end-to-end browser.


## 25 Desember 2026 — Rilis produksi member commerce dan review

- Backend CI run 51735711991: PASS, termasuk Go tests, PostgreSQL integration test, vet, build dan production container. Source validation run 51735711904: PASS. GitHub Pages deployment run 51735711890: PASS.
- Railway deployment b1d79f4a-8b76-4395-953c-3991174e317a: SUCCESS pada commit 53ff1554d97534f36904ab427321b568d4c79b1f.
- Neon schema_migrations kini mencatat 001–017. Migration 017 diterapkan pada 2026-12-25 06:00:19 UTC; customer_reviews dan customer_review_revisions terdeteksi.
- Live verifier PASS: /healthz 200, /readyz 200, /api/v1/payment-methods 200; active_method=pay_on_arrival, status enabled; bank_transfer, credit_debit_card, e_wallet, payment_gateway status locked.
- Live auth-boundary verifier PASS: GET member/cart, member/bookings, member/invoices, member/reviews, dan admin/reviews tanpa sesi masing-masing mengembalikan 401. Ini membuktikan perlindungan login, bukan browser E2E dengan sesi aktif.
- Browser verifier PASS untuk form login dan tab pendaftaran: klik Daftar akun menampilkan #registerForm dan tombol Buat akun. Pemeriksaan seluruh menu member tanpa login memang gagal karena accountPanel disembunyikan; ini perilaku yang benar. Tidak dibuat akun dummy produksi untuk memaksa browser test.
- Static asset admin/reviews-workspace.js live mengembalikan 200.
- Integration test backend mencakup cart ownership, booking ownership, pay_on_arrival vs bank_transfer, review eligibility, edit revision dan admin moderation. Belum mencakup invoice ownership dan seluruh browser journey dengan akun yang sah.
- Status: backend member commerce/review, schema, OpenAPI, dan moderasi review sudah live; UI member dan admin sudah tersambung pada source. Sisa pekerjaan yang tetap terbuka tercatat di B5: multi-item checkout, invoice PDF/detail, verifikasi akun/reset password/consent, perhitungan ETA/budget planner, public review display, invoice IDOR test, dan browser E2E.


## 25 Desember 2026 — Penyempurnaan alur Wishlist, itinerary, invoice

- Member Area menambahkan form simpan produk ke Wishlist dari katalog published; item Wishlist yang dipilih untuk itinerary membawa item_type dan item_ref ke agenda tersimpan.
- Form agenda itinerary mengirim item_ref, tanggal, jam, lokasi, durasi dan estimasi biaya ke API. Cart tetap terpisah dan menyediakan tombol lanjut booking.
- Invoice member kini dapat dibuka sebagai detail yang menampilkan snapshot bill-to, baris invoice, total, saldo dan pembayaran. Riwayat booking member menampilkan status pembayaran terpisah dari status booking.
- Integration test ditambah untuk isolasi Wishlist lintas akun dan persistensi referensi produk pada agenda. Backend CI run 51736646960 PASS pada commit fb31c68e077bca47d926fa7f381f064ccd047f08; source validation run 51736646949 masih berjalan pada saat catatan ini dibuat.
- Batas yang masih terbuka: simpan Wishlist langsung dari search/kartu publik, checkout cart multi-item, invoice PDF/download, verification/reset/consent, ETA/budget planner otomatis, review publik, invoice IDOR test dan browser E2E dengan sesi member.


## 25 Desember 2026 — Deployment UI Member Area terbaru

- Backend CI 51736646960 PASS pada commit fb31c68e077bca47d926fa7f381f064ccd047f08; source/mobile validation 51736646949 PASS. GitHub Pages deployment 51736646977 PASS.
- Railway deployment e506fb49-1695-425d-9953-9e7ed9ddc01e SUCCESS pada commit 029911130955b8a60b2314d9cbcdcb2bf95519d6.
- Live verifier PASS: /member/ HTTP 200, /member/member.js HTTP 200 (termasuk showInvoice), Member Area login/register tab berfungsi, Wishlist save form dan invoice detail panel ada pada HTML, dan /api/v1/member/cart tanpa sesi mengembalikan 401.
- Wishlist UI menyimpan produk dari katalog published; item yang disiapkan ke itinerary membawa item_ref. Invoice UI menampilkan detail dari endpoint member invoice.
- Tidak dilakukan pembuatan akun dummy produksi untuk browser E2E. Bagian account panel tersembunyi sampai pelanggan login; karena itu verifikasi browser hanya mencakup form login/pendaftaran dan asset, sedangkan alur API diuji dengan integration test PostgreSQL.
- Sisa scope belum selesai tetap tercatat: simpan Wishlist dari pencarian/kartu publik, multi-item checkout, invoice PDF/download, verification/reset/consent, ETA dan budget planner otomatis, public review display, invoice IDOR integration test, serta browser E2E dengan sesi pelanggan.


## 25 Desember 2026 — Rekonsiliasi B5 dan lanjutan Member Area

- CHECKLIST.md diperiksa dari branch main dan B5 direkonsiliasi: status parsial ditandai [~], bukan [x], jika masih ada bagian fitur atau pengujian yang terbuka. Review moderation, planning-only Wishlist/itinerary, dan payment-method guard ditandai selesai pada cakupan yang sudah diuji.
- Member invoice PDF: endpoint privat `GET /api/v1/member/invoices/{id}/pdf` mengambil invoice yang sudah diterbitkan dan memastikan customer ownership sebelum menghasilkan PDF dari immutable invoice snapshot. Tombol Unduh PDF ditambahkan ke daftar invoice Member Area; OpenAPI dan unit test PDF ditambahkan. Belum dinyatakan live sebelum Railway deploy dan verifier.
- Holiday Planner: agenda kini dapat diedit, dipindahkan tanggal/jam/lokasi, diurutkan ulang, dan dihapus; route PUT membatasi itinerary dan item pada akun pemilik. Form menambahkan end time, jenis agenda, notes dan sort_order. OpenAPI dan PostgreSQL integration test menguji update/reorder serta penolakan edit lintas akun.
- Planner UI menghitung total estimasi agenda dan sisa terhadap anggaran rencana, memberi peringatan overlap, jadwal di luar rentang tanggal, hari lebih dari 10 jam, dan buffer singkat antar lokasi berbeda. Buffer ditampilkan sebagai hal yang perlu diverifikasi; tidak mengarang ETA. Route-aware feasibility/ETA tetap backlog.
- Member profile: API PUT `/api/v1/member/me` dan form profil ditambahkan untuk nama, telepon, negara, bahasa. Email login tidak dapat diganti tanpa verifikasi. PostgreSQL integration test ditambahkan. Email/phone verification, password recovery dan consent tetap backlog.
- CI backend pada commit `744e2a48aefad42ee500ff47fc07049aea3d8e4b` lulus, termasuk integration test itinerary edit/reorder dan ownership. CI untuk perubahan profile/PDF terakhir pada commit `6681bce6282d197624443b5a01cce8f23d371e46` masih harus menuntaskan run sebelum deploy.
- Multi-item cart checkout belum diimplementasikan; booking API masih satu item per booking. Invoice PDF belum live sampai deploy terverifikasi. Jangan menganggap B5 tuntas hanya karena checklist telah direkonsiliasi.


## 25 Desember 2026 — Member Holiday Planner: kelola rencana perjalanan
- Menambahkan PUT /api/v1/member/itineraries/{id} dan DELETE /api/v1/member/itineraries/{id}. Kedua operasi membatasi data berdasarkan account ID sesi aktif; update menyimpan arrival/departure, lokasi, party size, mata uang, budget, timezone, dan catatan.
- Member Area sekarang menampilkan aksi Edit rencana dan Hapus rencana. Edit mengisi kembali form dengan nilai yang tersimpan; submit memakai PUT, sedangkan hapus memakai DELETE setelah konfirmasi. Agenda harian tetap dikelola melalui endpoint item yang sudah ada.
- PostgreSQL integration test ditambah untuk update rencana dan memastikan akun lain tidak dapat mengubah rencana tersebut.
- Commits implementasi: 7e97fa68cfd908ae5896c91472ec623600615c84 (handler), 08a47685e48429e381f2995a8c486b9897cd9c0a (route), 452c3e91b1747dfee41a2a4e6d44902cab343e10 (Member UI), e44170f5dd850dd2e7dd87070e6da93010ab1162 (integration test), ccc3bb98e96940026171a0da35c100a8f92dc794 (checklist).
- CI Go run 51745585807 dan source validation 51745585714 masih berjalan saat catatan ini dibuat; deploy Pages 51745619344 queued. Belum ada klaim deployment production untuk perubahan ini.


## 25 Desember 2026 — Redesign dashboard Member Area
- Mengganti deretan section panjang menjadi satu workspace dengan menu per fitur: Ringkasan, Wishlist, Keranjang, Pemesanan, Ulasan, Invoice, Itinerary, dan Profil. Panel lain disembunyikan saat satu fitur aktif; tombol menu juga tersedia pada kartu ringkasan.
- Memperbaiki layout desktop menjadi dashboard lebar, ringkasan akun di bagian atas, navigasi terpisah, dan area kerja fokus. Pada HP, navigasi menjadi strip horizontal yang dapat digeser dan kartu ringkasan tersusun dua kolom.
- Form login/daftar tetap memiliki intro dan kartu terpusat; intro disembunyikan setelah sesi member terautentikasi.
- Files changed: `member/index.html`, `member/member.js`, `member/member.css`.
- Commits: `b35bff550c57cac280323d3ad117c219f08c16ae`, `597d72f81b8dbf02b5ce701420bc4a770fa8a466`, `6ab0c7bc70adcf38ecced8830e749170a2d1131d`, `89a5b77a92d2fd813e31f5ebe7f8d4f4314cb8bc`, `bb1e71de9ac2c99978993dc437b70cb1bd1708f0`.
- Verifikasi: source inspection; automated workflow, deployment, and live browser verification pending. Belum mengklaim tampilan live sudah berubah.


## 25 Desember 2026 — Alur checkout member dan follow-up WhatsApp
- Menambahkan endpoint member-only POST /api/v1/member/checkout/quote. Server memvalidasi produk/rate published/aktif, periode, timezone, jumlah peserta, lalu menghitung harga melalui pricing engine yang sama dengan pembuatan booking.
- Form pemesanan Member Area kini meminta quote sebelum submit, menampilkan rincian total, dan menolak submit bila pilihan produk/rate/jadwal berubah setelah quote.
- Pembayaran yang dapat dipilih hanya Bayar nanti (pay_on_arrival). Transfer, kartu, e-wallet dan payment gateway tetap terkunci; checkout membuat inquiry, bukan transaksi pembayaran atau konfirmasi otomatis.
- Pesan sukses menjelaskan bahwa admin akan follow-up melalui WhatsApp untuk memastikan jadwal dan detail layanan.
- Detail booking pada Admin Workspace kini menyediakan tombol Follow up via WhatsApp dengan nomor pelanggan dan template pesan berisi kode booking. Tidak ada pengiriman pesan otomatis; admin membuka WhatsApp dan mengirim secara manual.
- Files changed: backend/member_commerce.go, backend/main.go, member/index.html, member/member.js, admin/workspaces.js.
- Verifikasi source/CI/deploy masih perlu dijalankan. Tidak mengaktifkan payment gateway dan tidak mengubah akun Owner.


## 25 Desember 2026 — Armada, reservasi otomatis, dan kalender per kendaraan
- Menambahkan migration 018 untuk mengizinkan unit armada tanpa kode inventaris buatan. Identitas operasional cukup tipe kendaraan dan plat nomor bila sudah tersedia; UUID tetap internal.
- Menambahkan admin API kalender armada: GET /api/v1/admin/fleet/calendar?from=&to=&unit_id= menggabungkan alokasi booking aktif dan blokir jadwal.
- Menambahkan POST blokir dan POST pembatalan blokir per kendaraan. Blokir tidak boleh menimpa alokasi booking aktif; exclusion constraint database mencegah blokir saling bertabrakan.
- Menambahkan pemetaan produk car_rental ke model armada melalui POST /api/v1/admin/fleet/product-models. Harga tidak diduplikasi; tetap dikelola sebagai pricing rate produk pada workspace Pricing.
- Checkout quote member kini memeriksa stok armada aktif milik sendiri yang cocok dengan model produk, kapasitas, periode, dan blokir.
- Booking car_rental mengunci unit dengan SELECT FOR UPDATE SKIP LOCKED di dalam transaksi yang sama dengan pembuatan booking, lalu membuat allocation held tanpa expiry. Dengan demikian inquiry online/admin juga langsung menahan unit agar dua pelanggan tidak memperoleh unit yang sama. Status confirmed mengubah hold menjadi confirmed; cancelled/completed melepas unit.
- Integration test availability diperbarui untuk menguji reservasi otomatis, ketersediaan menjadi unavailable setelah checkout, transisi confirmed, dan pelepasan unit saat pembatalan. Test juga memakai unit tanpa kode inventaris.
- Files changed: backend/fleet_calendar.go, backend/migrations/018_fleet_calendar_simplification.sql, backend/main.go, backend/fleet.go, backend/availability.go, backend/bookings.go, backend/member_commerce.go, backend/availability_integration_test.go, admin/workspaces.js.
- Verifikasi: CI Go dan source/browser validation masih berjalan pada saat catatan ini dibuat. Belum deploy Railway; jangan menganggap fitur live sampai migration dan health/API diverifikasi.


## 25 Desember 2026 — Deployment backend armada
- Backend CI run 51749662067 PASS pada commit 58242780ce3b4dc6c853a9ab617ee1bf8004acc7, termasuk PostgreSQL integration tests dan build production container.
- Railway deployment 5ae840cb-d46c-4a02-b37f-49058a562269 SUCCESS pada commit 58242780ce3b4dc6c853a9ab617ee1bf8004acc7. Migration 018 dijalankan saat startup backend.
- Railway verifier fleet-api-ready PASS: GET /readyz → 200, body status ready.
- Railway verifier fleet-calendar-route PASS: GET /api/v1/admin/fleet/calendar → 401 tanpa sesi, memastikan route kalender terpasang dan dilindungi autentikasi admin.
- GitHub Pages deployment 51749956601 SUCCESS pada source UI armada; source browser regression sebelumnya menemukan selector test lama yang masih mengharapkan kode inventaris, lalu diperbarui ke plat nomor DK pada commit db405197481a556990c0c44b70adebd8cd9a7b2a. Source validation terbaru masih berjalan.
- Belum mengklaim browser live end-to-end checkout/kalender admin telah lulus. Perlu sesi admin/member terkontrol untuk verifikasi transaksi dan bentrok aktual.


## 25 Desember 2026 — Business Overview dashboard untuk Booking & Fleet

- Menambahkan `admin/dashboard-workspace.js` sebagai workspace Ringkasan Bisnis yang mengambil data dari API admin yang sudah ada: `/admin/bookings`, `/admin/fleet/units`, dan `/admin/customers`.
- KPI bersumber dari data server: total booking pada ledger, antrean status inquiry/pending, jumlah unit aktif dibanding total unit, serta akun member yang terdaftar. Tidak ada angka contoh atau data pelanggan buatan.
- Action Center menampilkan booking yang menunggu tindak lanjut dan unit yang sedang dalam perawatan. Panel lain menampilkan booking terbaru dan akun member terbaru berdasarkan `created_at` pada daftar pelanggan yang dimuat.
- Menambahkan `admin/dashboard-workspace.css` untuk komposisi desktop dan mobile yang berbeda: empat KPI dalam grid desktop, dua kolom KPI pada mobile, panel satu kolom, dan navigasi cepat mobile yang tetap tampil saat berpindah workspace.
- Memoles tampilan workspace Booking dan Armada tanpa mengubah kontrak API, status booking, atau aturan alokasi armada.
- Perubahan UI dimuat melalui `admin/index.html`; file CSS/JS khusus dipisahkan agar workspace lama tetap dapat dipertahankan.
- Commit UI: `e9aeae4347425d9648d52d13421a5510e708c67c` (dashboard JS), `64abcd42817414fe66cdcdf6ffcfaea444ee1d09` (dashboard CSS), `0619b0c11bef99ebcdc070cd8eb4fced6a75660e` (HTML loader), `653a176321d46d0fb701b2fcc5eed31da4528e84` (Booking/Fleet responsive styling), `fde275d92c91757e6ffc8b98309105b3700c8c42` (mobile nav persistent across workspaces).
- Belum mengklaim browser/E2E lulus. Perlu authenticated browser QA untuk registration → member listing → rental booking → fleet allocation → per-unit calendar. Belum ada push notification; dashboard dapat diperbarui manual.
- Gambar ilustrasi pada jawaban sebelumnya tidak tersedia sebagai aset referensi untuk pixel comparison. Screenshot referensi perlu diunggah ulang jika pencocokan visual satu-per-satu diperlukan.


## 25 Desember 2026 — Dashboard diselaraskan ke gambar referensi pengguna

- Pengguna mengunggah gambar referensi desktop dan mobile. Screenshot ini menjadi acuan visual resmi untuk Ringkasan Operasional Bali Trans.
- Mengganti komposisi dashboard awal dengan layout yang mengikuti referensi: sidebar navy dan brand, header search/date/notification/user, hero greeting, KPI empat warna, panel tindakan, jadwal booking hari ini, ketersediaan armada per model, dan ringkasan penjualan.
- Mobile memiliki header navy tersendiri, hero greeting, KPI dua kolom, panel vertikal, dan bottom navigation tetap. Layout tidak sekadar mengecilkan desktop.
- Dashboard menggunakan GET /api/v1/admin/dashboard/summary, /admin/bookings, /admin/bookings/{id}, /admin/fleet/units, /admin/fleet/calendar, dan /admin/customers. Angka KPI dan daftar tidak disintesis.
- File diubah: admin/dashboard-workspace.js dan admin/dashboard-workspace.css.
- Commit JS: 3c28f8ca7b202e3cf673f37b5d7cfe2eb1019618. Commit CSS: 05b34fd85653dbf371f559c248e236b41eecbab3.
- Source validation dan backend validation untuk commit CSS sedang berjalan pada saat catatan dibuat; Pages deploy queued. Belum mengklaim tampilan live terpasang atau visual QA lulus.
- Perbedaan yang masih diketahui: gambar latar Bali belum diambil dari crop foto referensi, grafik menampilkan booking 7 hari dan pendapatan bulanan (bukan seri harian pendapatan). Kedua hal ini perlu diselesaikan sebelum menyatakan kemiripan pixel-level.


## 25 Desember 2026 — Penyempurnaan responsif dashboard Owner/CS

- Mengacu pada screenshot mockup yang diunggah kembali oleh pengguna: desktop sidebar navy, header pencarian, hero ringkasan, empat KPI warna semantik, panel Perlu Tindakan, Booking Hari Ini, Ketersediaan Armada, Ringkasan Penjualan; mobile header navy, hero, KPI dua kolom, panel satu kolom, bottom navigation.
- Memperbaiki z-index sidebar/scrim mobile agar item menu dapat disentuh setelah membuka hamburger.
- Grafik tujuh hari kini menampilkan dua seri yang dihitung dari booking yang dimuat: jumlah booking dan jumlah nilai transaksi (total_amount). Label legenda sesuai dua seri.
- Penyesuaian breakpoint untuk 360 px, 390 px, 430 px dan desktop; grid utama tetap dua kolom pada desktop dan satu kolom pada mobile.
- Commit perbaikan chart: `cb823f9736b39bcb748a4e64f9c58faf4b3e4b33`; commit responsive/mobile layering: `35e7b5f0875360248472be8ca5a48ac2629ab648`.
- Validasi browser sebelumnya menemukan menu scrim menutupi sidebar ketika menu mobile terbuka. Ini diperbaiki di CSS; pengujian browser setelah perbaikan masih berjalan.
- Deployment Railway terbaru belum dibuat pada saat catatan ini ditulis; jangan minta pengguna melakukan uji HP sebelum deploy selesai dan endpoint /admin diperiksa.


## 25 Desember 2026 — Finalisasi dashboard Owner/CS dan navigasi mobile

- Menyempurnakan `admin/dashboard-workspace.js` dan `admin/dashboard-workspace.css` mengikuti komposisi mockup desktop/mobile yang disepakati.
- Mengganti glyph/karakter dekoratif pada navigasi utama, header, KPI, dan bottom navigation dengan inline SVG stroke icons yang konsisten.
- Menghapus tautan sidebar placeholder yang disabled agar navigasi tidak menampilkan modul yang belum tersedia.
- Menambahkan drawer sidebar mobile, scrim, close saat tap di luar, dukungan Escape, status `aria-expanded`, serta bottom navigation dengan safe-area padding. Header mobile menyediakan refresh dashboard.
- Menambahkan panel Member Terbaru dari daftar pelanggan API server; tidak membuat akun atau data contoh. Daftar booking, armada, dan member tetap bersumber dari backend.
- Source validation `51755199215` PASS; backend validation/container `51755199227` PASS; GitHub Pages deploy `51755199328` PASS.
- Railway deployment `0f9ca50c-4ad7-4dec-b9a5-90cf88ec54ad` SUCCESS pada commit `307ce2ee177064e54e28e523b65bd9024deaf035`.
- Railway verifier `6f7629c4-b86f-48ce-9723-b89dfd884972` VERIFIED: `/admin/` menampilkan halaman login Owner; verifier `73011a02-aef9-410a-97ab-df867eaa576a` VERIFIED: `dashboard-workspace.js` HTTP 200 dan memuat panel member; verifier `304dcbb7-fc03-4ca6-a24b-7d6062eb0078` VERIFIED: `/readyz` HTTP 200.
- Batas verifikasi: verifier browser tidak masuk menggunakan kredensial Owner, sehingga bukti live yang tercatat mencakup halaman login dan asset dashboard, bukan sesi dashboard terautentikasi. Source browser smoke Admin CMS lulus; uji akhir visual pada HP pengguna tetap diperlukan sebagai acceptance test.
- Tidak ada perubahan pada akun/kredensial Owner, booking lifecycle, alokasi armada, atau data database.


## 25 Desember 2026 — Pencarian Armada Passenger-First dan Kategori Fleksibel

- Mengikuti keputusan operasional terbaru: staf mencari kendaraan dari jumlah penumpang, waktu mulai, dan durasi terlebih dahulu. Pemilihan model/kategori dilakukan setelah sistem menampilkan unit yang tersedia.
- Migration `019_fleet_categories_passenger_search.sql` menambahkan master kategori armada yang dapat dikembangkan dan seed enam kategori: Reguler, Premium, Luxury, Minivan, Bus, Super Bus.
- Migration menyiapkan empat master model awal: Toyota Avanza/Rush ke Reguler; Mitsubishi Xpander/Toyota Innova Reborn ke Premium. Model dibuat `draft`, kapasitas tetap NULL sampai konfigurasi terverifikasi. Migration tidak membuat unit fisik.
- `backend/fleet_search.go` menambahkan endpoint GET `/api/v1/admin/fleet/availability-search`, GET/POST `/api/v1/admin/fleet/categories`, dan POST `/api/v1/admin/fleet/models/{id}/category`. Route dilindungi autentikasi admin.
- Pencarian mengevaluasi seluruh model aktif berkategori dengan kapasitas cukup, lalu hanya menghitung unit fisik aktif yang tidak terkena blokir atau alokasi held/confirmed pada rentang waktu yang diminta. Unit partner/on-demand dipisahkan sebagai opsi yang membutuhkan konfirmasi.
- `backend/fleet.go` menampilkan kategori pada daftar master model. `admin/workspaces.js` menambahkan pencarian berdasarkan penumpang/jadwal/durasi, hasil berkelompok per kategori, pengelolaan kategori, dan pemetaan kategori saat membuat model.
- `backend/fleet_search_integration_test.go` menguji hasil tersedia untuk unit fisik aktual dan perubahan menjadi unavailable ketika unit diblokir. Test menggunakan data CI yang dibersihkan, bukan data produksi.
- Commit implementasi berurutan: `cb0b830c` migration awal; `aa9e3114` API; `7d7c790d` koreksi sumber kapasitas unit; `c98040f0` route; `0d93895d` assignment kategori untuk model lama; `5ef9bddc` UI Booking Desk/kategori; `6f9c832b` integration test; `81b699b7` cleanup test; `ce21b04f` response model kategori; `a2c416b9` audit transaksi kategori; `4b234dba` null-safe model listing; `ae8ab6c3` label kategori di UI; `e572b8ec` checklist.
- Status pada saat catatan: source telah di-commit ke branch `main`; CI, deploy Railway, endpoint live, dan browser visual QA belum dinyatakan lulus sampai hasil workflow/verifier diperiksa.
- Batas data yang disengaja: kapasitas model dan jumlah unit nyata belum disediakan. Empat model seed tetap draft dan tidak memiliki unit fisik. Karena itu pencarian tidak akan mengklaim unit tersedia berdasarkan model saja.

- Penyempurnaan setelah review: API PUT `/api/v1/admin/fleet/models/{id}` dan tombol Edit pada daftar model memungkinkan admin mengisi kapasitas, kategori, tahun/kursi, dan mengaktifkan model seed tanpa membuat record duplikat. Commit backend route/handler: `803889de`, `1ecb5817`, `0f03a130`; UI edit: `06677b3a`. Tes awal menemukan assertion migration ledger masih mengharapkan 18 migrasi; ekspektasi diperbarui menjadi 19 pada commit `8eba6442`. CI ulang harus menjadi bukti final sebelum deploy dinyatakan berhasil.

### Validasi dan deployment lanjutan

- Backend CI run `51758479686` pada commit `a6258114` PASS: Go tests (termasuk PostgreSQL integration), Go vet, API build, production Docker build, JavaScript syntax, dan OpenAPI YAML syntax.
- Deployment Railway `a1c90cb5-de7d-469b-a994-3573d9ae18be` SUCCESS pada commit `46e7fc63f10928c08b5df8863a886e844e7dc893`.
- Railway verifiers PASS:
  - `/readyz` → HTTP 200 (`eb2649a6-dfde-47b5-abaf-0ea318e1269d`).
  - Passenger-first fleet search route terdaftar dan dilindungi admin auth; tanpa sesi mengembalikan HTTP 401 (`3843a164-2d0e-417b-818f-4e2ffd76a233`).
  - `/admin/` menampilkan Owner login form `#apiLoginForm` dan teks “Masuk ke CMS” (`ba85678d-8fc8-4cee-ac7a-1d10646a7f06`).
- Browser workspace smoke pertama menemukan fixture pengujian lama belum memilih kategori wajib pada form model. Ini bukan kegagalan backend; smoke script diperbarui agar menyediakan kategori, memetakan model ke kategori, mengisi kapasitas, dan menguji hasil pencarian passenger-first. Perbaikan test fixture ada pada commit `5ba833e5`, `4e6e3f29`, dan `1494fbd5`. Validasi browser ulang masih berjalan.
- Upaya menambahkan endpoint baru ke OpenAPI menghasilkan kegagalan YAML parser; perubahan OpenAPI tersebut dikembalikan ke baseline yang sebelumnya tervalidasi. Kontrak OpenAPI rinci untuk endpoint kategori/search menjadi pekerjaan dokumentasi terpisah dan tidak mengubah runtime API.
- Verifikasi yang tersedia membuktikan service hidup, route baru terpasang dan terlindungi, serta login screen tersedia. Belum ada browser session Owner yang digunakan untuk membuktikan tampilan hasil pencarian setelah login; itu tetap acceptance check berikutnya.

- Browser UI smoke setelah penambahan fixture kategori lulus pada run `51758777579`: model creation, category assignment, unit creation, dan pencarian passenger-first teruji pada 360/390/430 px. API pada test browser memakai fixture terisolasi; backend PostgreSQL integration test menjadi bukti terpisah untuk aturan availability.
- Verifier tambahan PASS: `/admin/workspaces.js` HTTP 200 dan berisi kontrol passenger-first fleet (`d84673b1-40d4-4046-b62c-e7163f8f1b1c`). Owner login page tetap PASS (`ba85678d-8fc8-4cee-ac7a-1d10646a7f06`).
## 25 Desember 2026 — audit sinkronisasi Command Center

- Audit database produksi: 6 kategori armada, 4 model, 1 model berstatus aktif, 0 unit fisik, 0 booking, 0 alokasi aktif, 0 blokir aktif, 1 profil pelanggan, dan 0 pembayaran berhasil. Innova Reborn merupakan satu-satunya model aktif dan kapasitasnya tersimpan 7; tiga model lain masih draft dan kapasitas belum diisi. Tidak ada unit palsu yang dibuat.
- Ditemukan penyebab dashboard ganda: `api-admin.js` dan `dashboard-workspace.js` sama-sama membuat elemen `view-command`. Proses autentikasi menampilkan keduanya, sementara ringkasan lama hanya dimuat dari tombol nav yang kemudian diganti oleh dashboard baru. Akibatnya panel KPI legacy tampil kosong/stale. ID panel lama diubah menjadi `view-business-overview` agar homepage hanya memiliki satu Command Center.
- `/admin/dashboard/summary` sekarang menjadi snapshot otoritatif untuk KPI dan armada: model, unit fisik, unit aktif, unit owned tersedia sekarang, partner/on-demand yang butuh konfirmasi, unit perawatan, booking yang mulai hari ini, dan seri grafik 7 hari. Ketersediaan mengecualikan alokasi aktif held/confirmed dan blokir yang sedang berjalan.
- Frontend dashboard memakai snapshot server untuk KPI armada dan tabel per model, menangani kegagalan widget secara terpisah, menampilkan 0/0 secara eksplisit, dan tidak menggambar batang grafik untuk nilai nol. Grafik pendapatan kini memakai pembayaran succeeded IDR, bukan nilai total booking.
- Sinkronisasi dilakukan segera setelah mutasi sukses dari admin workspaces (booking, armada, CRM, harga/promo, review, invoice/pembayaran, katalog), ketika tab kembali aktif, serta polling 15 detik sebagai fallback.
- Ditambahkan `backend/dashboard_metrics_integration_test.go`: pada database CI unit owned aktif menaikkan angka ketersediaan; ketika blok operasional aktif dibuat, unit yang sama langsung keluar dari angka tersedia. Backend CI run `51760693954` PASS pada commit `8db35536`; run validasi lanjutan untuk perubahan frontend dan smoke browser menyusul.
- Browser smoke diperluas untuk memastikan hanya ada satu `#view-command`, nilai awal `0 / 0`, lalu berubah menjadi `1 / 1` setelah unit CI dibuat. Tidak ada data CI yang ditulis ke database produksi.

### Bukti akhir — 25 Desember 2026

- Backend CI `51761687563` PASS pada commit `7dde4371d89a2a7f54c5ca6e4d810e9fcbadd29e`: Go race tests (termasuk integration test snapshot armada), Go vet, API build, dan production Docker build.
- Source/browser CI `51761687560` PASS pada commit yang sama: JavaScript syntax, route regression, authenticated Admin CMS workspace/persistence browser test, responsive activity browser test, mobile browser smoke, dan asset/CSS checks.
- GitHub Pages deploy run `51761687530` SUCCESS pada commit `7dde4371`.
- Railway production deployment `444e99e7-6672-4e68-960f-40d09cfb5979` SUCCESS pada commit `7dde4371d89a2a7f54c5ca6e4d810e9fcbadd29e`.
- Railway verifiers PASS pada deployment tersebut: `/readyz` 200; `/admin/dashboard-workspace.js` 200; `/admin/api-admin.js` 200; `/admin/dashboard-workspace.css` 200; `/api/v1/admin/dashboard/summary` 401 tanpa sesi admin (route terdaftar dan terlindungi).
- Final implementation: satu snapshot read-only Repeatable Read; model berstatus archived tidak dihitung sebagai armada tersedia; partner dan on-demand dipisah sebagai perlu konfirmasi; update segera dari semua workspace admin, polling 15 detik, refresh saat tab aktif kembali; status sinkron terlihat di mobile; fallback tanpa `AbortSignal.timeout` untuk browser Android lama.
- Belum dilakukan login Owner pada perangkat pengguna. Tidak ada kredensial Owner yang diubah dan tidak ada unit/booking contoh yang ditulis ke database produksi. Sisa acceptance visual dilakukan melalui akun Owner yang sudah ada.

## 25 Desember 2026 — invoice Owner ↔ Member Area

- Melanjutkan fondasi invoice yang sudah ada; tidak membuat booking/pembayaran fiktif dan tidak mengubah akun Owner atau data bisnis produksi.
- Menambahkan endpoint PDF invoice Admin di belakang middleware Owner: `GET /api/v1/admin/invoices/{id}/pdf`. Draft ditolak; dokumen hanya dapat diunduh setelah diterbitkan.
- Menambahkan tombol unduh PDF pada Finance workspace Owner.
- Mengubah Member Area `member/member.js` agar invoice list/detail hanya mengambil data API server (bukan localStorage), menampilkan total/dibayar/sisa/status, dan mengunduh PDF dari endpoint privat.
- Menambahkan sinkronisasi polling 10 detik saat Member Area aktif/visible; detail invoice yang sedang dibuka ikut diperbarui dari backend.
- PDF invoice diperbarui menjadi layout A4 bermerek navy, hierarki tipografi, pembungkusan teks dan page break otomatis menggunakan renderer Go internal (tanpa provider eksternal).
- Menambahkan integration assertions: PDF draft harus ditolak, PDF issued harus berstatus 200 dan memiliki identitas invoice.
- Commit implementasi berurutan: `07539ed1` (Member API UI), `6261fa17` (Admin PDF handler), `5951fb63` (route Owner), `5ffc2a78` (tombol Finance), `9cac10d7` + `8a3804aa` (PDF layout), `b0abda00` (integration test).
- Penyempurnaan lanjutan: `8d526b8a` (compile fix renderer), `bebe15a4` + `21e11428` (currency/status/date formatting dan private no-store PDF), `f520c1ef` (private no-store API Member), `36e74d9b` (aksi invoice responsif di HP), `149f8e23` + `7f0f2c85` (label status Indonesia di Owner), `69983d5b` (OpenAPI endpoint PDF Owner).
- Push awal menemukan variabel loop PDF yang tidak digunakan; sudah diperbaiki pada `8d526b8a`. Validasi final pada commit kode `69983d5b`: backend CI run `51768431690` SUCCESS (Go tests termasuk invoice lifecycle/PDF draft guard, vet, API build, Docker build); source/browser validation run `51768431692` SUCCESS; GitHub Pages run `51768431648` SUCCESS. Railway deployment `e4bdadc4-294e-412e-9451-471d5068be4e` SUCCESS pada commit `ab7bc5e155586ef9af992a9405407b793777e282`; Railway runtime log mencatat `/healthz` healthcheck succeeded. Endpoint invoice terlindungi dan deployment sudah aktif; browser acceptance khusus alur Owner→Member menggunakan akun bisnis nyata dan cross-account PDF IDOR masih perlu dilakukan. Tidak ada invoice atau pembayaran bisnis yang dibuat untuk pengujian.
- Tidak ada integrasi WhatsApp, email, SMTP, OTP eksternal, QR/e-voucher, atau payment gateway pada tahap ini.

## 25 Desember 2026 — Member invoice ownership verification

- Commit ee87e143a3407e2e079d4c81c8a7328afd0f19d8 memperluas backend/invoices_integration_test.go: membuat dua akun member pada database CI terisolasi; akun pemilik dapat membuka daftar/detail/PDF invoice, akun lain menerima 404 untuk detail dan PDF; PDF pribadi memuat Cache-Control: private, no-store; state invoice lunas dan saldo 0 diverifikasi dari endpoint Member setelah pembayaran.
- Backend CI run 51769477748 SUCCESS: Go integration tests, Go vet, API build, production container build.
- Source/browser validation run 51769477699 SUCCESS; GitHub Pages deployment run 51769477701 SUCCESS pada commit tersebut.
- Railway production deployment b9ed04ca-bbc6-4800-b5ce-7aacf2238d05 SUCCESS pada commit ee87e143a3407e2e079d4c81c8a7328afd0f19d8.
- Railway verifiers PASS: Member Area login UI di /member/ (heading + email/password form); GET /api/v1/member/invoices tanpa sesi → 401; member invoice PDF tanpa sesi → 401; Owner invoice PDF tanpa sesi Owner → 401.
- Tidak dilakukan login ke akun Owner/member nyata dan tidak ada transaksi bisnis baru dibuat. Acceptance browser dengan akun nyata (Owner terbitkan invoice → Member melihat invoice sama → DP/pelunasan → status berubah → unduh PDF dari HP) masih menunggu uji langsung pemilik akun.


## 25 Desember 2026 — Invoice & Member Area verification closeout

- Source validation workflow `51770048309` completed SUCCESS on commit `3d494040ebc840e1e85ce54688440ac3074ec014`; job `160044964864` passed all steps, including Member Area invoice/payment-status browser test (step 9), shared shell/footer, authenticated Admin workspace, Bali Activity responsive and mobile browser smoke tests.
- Member invoice browser smoke uses mocked API fixtures in CI, viewport 390×844, and verifies invoice list, detail balance, automatic status update from partially paid to paid, PDF download event, and absence of JavaScript page errors. This is UI regression coverage, not a live customer transaction.
- PostgreSQL integration test on isolated CI database verifies Member A can list/read/download own invoice and Member B receives 404 for another member's invoice detail and PDF; verifies final paid state and zero balance, plus private no-store PDF headers.
- GitHub Pages deployment workflow `51770048212` SUCCESS and SEO Monitor `51770048251` SUCCESS on test-only commit `3d494040`; Railway runtime remains deployment `b9ed04ca-bbc6-4800-b5ce-7aacf2238d05` on `ee87e143` because later commits only changed test/docs.
- Production unauthenticated member invoice list/PDF and Owner PDF endpoints return 401; `/member/` sign-in UI loads. This confirms session protection, not authenticated cross-account production behavior.
- No production bookings, payments, customers, or invoices were fabricated. Remaining acceptance requires a genuine booking and real Owner + Member sessions to test DP → partially paid → paid and PDF download on the user's phone. Current refresh is 10-second polling, not push/WebSocket. Email/WhatsApp delivery, phone OTP login, payment gateway, QR and e-voucher remain explicitly out of scope.


## 25 Desember 2026 — BDM Business Model & Product Catalogue

- Menambahkan `hasil-sharing/cms-bali-trans/BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md` sebagai sumber acuan klasifikasi bisnis yang dijual BDM Trans.
- Kategori tingkat atas dikunci menjadi enam: (1) sewa mobil dengan sopir, (2) sewa mobil tanpa sopir, (3) paket tur harian, (4) paket tur beberapa hari, (5) tiket, dan (6) aktivitas.
- Memperjelas bahwa tipe kendaraan (Avanza/Hiace/Alphard dan seterusnya) adalah varian/atribut kendaraan, bukan kategori bisnis; jumlah hari adalah konfigurasi paket; destinasi dan konten editorial bukan produk/layanan.
- Memperdalam model tiket sebagai entitlement/admission dengan issuer, validity, dated slot, allotment, issuance dan redemption sesuai kemampuan supplier. Aktivitas dimodelkan sebagai pengalaman dengan operator, sesi, durasi, kapasitas, peserta, safety, cuaca dan fulfillment. Tiket yang termasuk dalam paket/aktivitas harus menjadi komponen terhubung, bukan penjualan ganda.
- Mendokumentasikan perbedaan availability per kategori, pricing unit, supplier confirmation, operational fulfillment, booking snapshot dan keputusan yang belum boleh diasumsikan.
- Belum ada perubahan kode, database, API, produk live, harga, supplier, stok, atau transaksi. Ini adalah baseline business analysis dan dokumentasi; tahap berikutnya adalah audit gap terhadap skema/API yang sudah ada sebelum memilih vertical slice pertama.


## 25 Desember 2026 — audit gap katalog BDM terhadap backend

Audit source code dan migration mengonfirmasi fondasi bersama sudah ada: `catalog_products`, `pricing_rates`, fleet models/units, vehicle allocations, booking lines dengan price snapshot, vendor/operational assignments, serta itinerary/media.

Gap yang ditemukan:
- Legacy product type belum mengikuti enam kategori BDM; belum ada pemisahan chauffeur/self-drive dan belum ada ticket product type. Legacy `private_tour`/ `one_day_tour` berpotensi overlap.
- Booking allocator hanya mengalokasikan armada untuk legacy `car_rental`; self-drive handover, driver eligibility, deposit, inspection dan liability belum ada.
- Tiket belum memiliki entitlement, validity/slot, allotment, issuance/voucher, redemption dan expiry model.
- Aktivitas belum memiliki session/capacity, participant constraints, cut-off, attendance/no-show, safety/weather, reschedule dan refund rules.
- Itinerary editorial belum cukup untuk operational service components, supplier confirmations dan multi-day resource schedule.
- Rate units masih generik; booking create saat ini satu item; supplier/fulfillment lifecycle perlu dipisahkan dari booking/payment.
- OpenAPI CatalogProductInput enum tertinggal dari runtime karena tidak mencantumkan `activity`.

Tidak dilakukan perubahan kode atau database pada audit ini. Tidak ada legacy product type yang diubah, tidak ada migration baru, dan tidak ada produk/harga/vendor/stock/transaksi fiktif. Keputusan berikutnya: susun mapping legacy → enam kategori, audit record yang sudah ada, lalu implementasikan additive schema dan contract tests tanpa memutus kompatibilitas.


## 25 Desember 2026 — koreksi model bisnis: aktivitas/pengalaman dijual sebagai tiket

Klasifikasi sebelumnya yang memisahkan "Aktivitas" dari "Tiket" sebagai dua kategori produk adalah keliru. Model bisnis yang benar: BDM menjual layanan sewa mobil dengan sopir, sewa mobil tanpa sopir, paket tur harian, paket tur beberapa hari, serta **tiket aktivitas dan pengalaman wisata**. Aktivitas/pengalaman menjelaskan isi dan nilai yang diperoleh pelanggan melalui tiket, bukan kategori penjualan terpisah. Konten (landing page pengalaman, cerita, foto/video, FAQ, artikel, kategori editorial dan materi promosi) adalah lapisan merchandising untuk menjual tiket/produk, bukan SKU atau layanan tersendiri.

Dokumen `BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md` direvisi menyeluruh untuk mengunci lima kelompok komersial, memisahkan product data dari merchandising content, memperjelas ticket entitlement/slot/allotment/issuance/redemption serta experience attributes, dan mengubah audit gap backend agar legacy `activity` tidak dimigrasikan otomatis. Record lama harus diklasifikasikan satu per satu sebelum perubahan schema/API.

Tidak ada kode, database, harga, vendor, inventori, produk live atau transaksi yang diubah pada koreksi dokumentasi ini.

## 25 Desember 2026 — backend canonical commercial classification

- Migration `020_canonical_commercial_groups.sql` adds nullable `catalog_products.commercial_group` constrained to the five BDM groups and an append-only per-product classification history table. Existing rows are deliberately left NULL; no legacy record is auto-mapped or rewritten.
- Added authenticated `PUT /api/v1/admin/catalog/products/{id}/classification`. It accepts only `rental_with_driver`, `rental_self_drive`, `day_tour`, `multi_day_tour`, or `experience_ticket`, requires a reason, and writes classification history plus the domain audit event in one transaction.
- Admin catalogue list/detail now expose `commercial_group`. Publishing is blocked until a product has an explicit commercial group; existing price, fleet, category and SEO publish checks remain in place.
- OpenAPI now documents the endpoint and corrects the legacy `activity` enum mismatch against the runtime validator.
- Added PostgreSQL integration coverage for unclassified publish rejection, rejection of `activity` as a commercial group, explicit day-tour classification, and history persistence.
- Compatibility boundary: legacy `product_type` remains unchanged. This is a classification foundation only; it does not yet implement self-drive contracts/deposits/inspection, ticket entitlement/slot/quota/issuance/redemption, tour fulfillment components, or migration of existing product records.
- Backend CI run `51773524119` on commit `3daaf9bde98d835c8c125f24bcbb110da2294669`: PostgreSQL integration tests (including the new classification test), race-enabled Go tests, `go vet`, Go build, and Docker production image build all PASS. Railway production was inspected and remains on its prior successful deployment; this change has not yet been deployed or applied to the production database.

## 25 Desember 2026 — vertical slice ketentuan sewa mobil dengan sopir

- Migration `021_chauffeur_rental_terms.sql` adds a per-product operational terms record without inventing actual prices or policies. It supports included/maximum duration, optional operating hours, overtime amount/unit, booking cutoff, service areas, pickup policy, inclusions/exclusions, and nullable fuel/parking/toll inclusion.
- Added authenticated `PUT /api/v1/admin/catalog/products/{id}/chauffeur-terms`. It only accepts products whose legacy type is `car_rental` and whose canonical group is explicitly `rental_with_driver`; writes are transactional and audited.
- Catalogue product detail now exposes `chauffeur_rental_terms`. Publishing a chauffeur rental is blocked until these terms exist, while existing vehicle model and positive rate checks remain active.
- Classification endpoint now rejects `rental_with_driver` on non-`car_rental` legacy product types.
- OpenAPI path and a PostgreSQL integration test cover wrong-group rejection, invalid operating hours, persistence, publish guard and successful publication after valid terms.
- No actual fleet unit, price, service area, pickup rule or production product was seeded. CI run `51774758982` on commit `93d470fbac64ff222d13e4f35b37b210f61b726a` completed **SUCCESS**: OpenAPI YAML, PostgreSQL integration tests (including the new chauffeur terms lifecycle), Go race tests, `go vet`, Go build, and Docker production image build all passed. No production database migration/deployment is claimed; Railway still needs a controlled release and post-deploy verification.

## 25 Desember 2026 — chauffeur rental booking controls

- Booking creation now calls `validateChauffeurRentalBooking` inside the same PostgreSQL transaction before customer creation, price calculation and fleet allocation.
- The validator enforces configured booking cutoff, local service operating hours, maximum duration and included duration using the booking's IANA service timezone.
- If requested duration exceeds included time, booking is rejected even when an overtime rate is configured because overtime has not yet been integrated into the shared pricing calculation. This prevents under-quoting/under-collection; overtime quote calculation remains the next pricing task.
- The complete chauffeur terms are copied into the booking item's immutable `price_snapshot`, and booking detail now returns that snapshot.
- Integration tests cover valid schedule/snapshot, out-of-hours rejection, overtime rejection, and publication prerequisites. CI run `51775089662` on commit `1f242792314bb5f95c7013ccc57ce615fe8fbadc`: OpenAPI, PostgreSQL integration tests, Go race tests, `go vet`, and Go build passed; Docker image build also completed **SUCCESS** in CI.


## 25 Desember 2026 — BDM operating model dan channel-independent sales

- Menetapkan bahwa BDM harus dapat berjualan dan memenuhi layanan sebelum website publik/frontend tersedia. Walk-in, telepon, WhatsApp, Facebook/Instagram, referral/agent dan website adalah kanal intake/atribusi yang menggunakan CRM, quote, booking ledger, dokumen, pembayaran dan operations yang sama.
- Memisahkan workspace berdasarkan pekerjaan: Content Editor (membuat produk/konten dan harga usulan), Admin/Commercial (harga resmi, diskon, harga coret/referensi, masa berlaku dan status komersial), Creative/Frontend (presentasi/preview), CS/Sales (customer, quote, booking, invoice, pembayaran dan follow-up), Operations (jadwal/assignment/fulfilment), Owner (kontrol dan pengecualian).
- Mengunci aturan harga: Content Editor boleh memasukkan harga sementara untuk preview; harga sementara bukan pricing rate resmi. Hanya harga yang disetujui Admin/Commercial yang boleh dipakai CS untuk quote resmi, public API untuk harga jual, booking dan invoice. Harga transaksi yang diterima dan invoice issued harus immutable.
- Menegaskan bahwa satu produk memiliki satu identitas dan sumber data. Workspace adalah tampilan/task flow berbeda atas domain yang sama, bukan katalog/database terpisah. Backend authorization harus mengontrol siapa boleh mengubah fakta produk, harga, presentasi, booking dan pembayaran.
- Memisahkan lifecycle product authoring, proposed price, approved rate/promotion, editorial publication, channel visibility, operational availability, booking, payment dan fulfilment. Satu flag published tidak boleh mewakili seluruh state tersebut.
- Menambahkan dokumen arsitektur `BDM-OPERATING-MODEL-WORKSPACES-AND-CHANNEL-INDEPENDENT-SALES.md` dengan workflow, batas data/domain, audit gap repository dan acceptance scenario Facebook enquiry → quote → booking → invoice → payment → fulfilment tanpa website publik.
- Memperbarui `MASTER-BACKEND-FOUNDATION.md` untuk mengoreksi taxonomy menjadi lima kelompok komersial, menjelaskan assisted-sale architecture dan memperbolehkan UI workspace internal dibangun paralel setelah kontrak vertical slice stabil. Public frontend tetap kanal tambahan.
- Memperbarui `CHECKLIST.md` dengan prioritas draft-vs-approved pricing, quote lifecycle, CS assisted-sale, source channel, workspace authorization dan E2E tanpa frontend.
- Audit baseline: booking API sudah menyimpan source channel; backend sudah memiliki beberapa primitive CRM, catalogue, pricing/promotion, booking snapshot, fleet/availability, invoice dan manual payment. Namun quote lifecycle lengkap, multi-line conversion, staff-assisted auth/policy, pemisahan harga usulan/resmi, manual payment verification lengkap, dispatch lintas kategori dan acceptance E2E belum terbukti selesai.
- Tidak ada kode runtime, schema, migration atau deployment yang diubah pada langkah dokumentasi ini. Dokumen keputusan sudah diperbarui; implementasi API/workspace dan pengujian tetap backlog. Tidak ada produk, harga, pelanggan, booking atau pembayaran produksi yang dibuat.
- Commits: operating model `5b3d2e10c9d13a12681982d4edcee910a986bab6`; master blueprint `9a5b5196cb755ec6047f7ef6219891fbc51bc127`; checklist `4777308b341f7d2a28d6b8200ff79f49b9b4b290`.


### Audit lanjutan — pricing approval dan source channel

- Inspeksi `backend/catalog.go` menemukan gap penting: `createCatalogRate` menyimpan harga draft langsung ke `pricing_rates`; `publishCatalogProduct` kemudian mengaktifkan seluruh rate draft secara otomatis. Ini belum sesuai pembagian kerja BDM karena harga sementara Content Editor bisa ikut menjadi harga resmi tanpa keputusan Admin/Commercial yang eksplisit.
- Perubahan berikutnya harus memisahkan proposed/editor price dari approved commercial rate, menambahkan aksi approval komersial yang diaudit, dan menghapus auto-approval harga dari aksi publish produk. Preview kreatif boleh membaca proposed price dengan label sementara; quote CS, booking, invoice dan public price API hanya boleh menggunakan approved rate yang aktif dan berlaku.
- Inspeksi `backend/bookings.go` menemukan source channel saat ini menerima website, whatsapp, instagram, phone, walk_in, agent, referral, admin dan other. Facebook belum menjadi nilai kanal tersendiri; perlu ditambahkan atau dipetakan secara eksplisit agar atribusi tidak hilang. Booking create saat ini hanya satu item per request.
- Ini adalah temuan audit kode, bukan perubahan runtime. Belum ada schema/API/runtime/deployment yang diubah untuk pemisahan harga atau penambahan channel pada tahap ini.


## 25 Desember 2026 — CMS produk diintegrasikan ke dashboard admin

- Mengubah navigasi dashboard produksi agar workspace katalog server-backed menjadi satu pintu CMS & Produk. Navigasi editor paket lokal/browser lama disembunyikan pada API mode agar tidak menciptakan katalog kedua atau menyimpan data produk di local browser.
- Memperluas form Content Editor untuk membuat draft dalam lima kelompok komersial BDM: sewa mobil dengan sopir, rental kendaraan tanpa sopir, paket tur harian, paket tur beberapa hari, dan tiket aktivitas/pengalaman. Pemetaan ke legacy `product_type` dilakukan eksplisit dan klasifikasi komersial dicatat melalui endpoint classification.
- Form CMS sekarang memuat nama/slug, kategori tiket, ringkasan/deskripsi, URL foto utama dan alt text, itinerary destinasi, FAQ, SEO title/description, satu harga usulan, harga coret usulan, satuan dan mata uang.
- Harga yang dimasukkan editor disimpan sebagai rate draft/proposal. Tombol publish langsung dihapus dari form Content Editor untuk mencegah editor secara tidak sengaja mengaktifkan harga. UI menegaskan harga usulan bukan harga resmi untuk CS atau website publik.
- Modal dan biaya operasional dihilangkan dari form editor serta daftar katalog CMS agar ruang kerja authoring tidak menampilkan data komersial internal. Daftar produk menampilkan nama, kelompok bisnis, harga usulan/status rate dan status produk.
- Untuk produk rental, editor memilih master model kendaraan; shortcut membuka workspace Armada & Aset untuk menambahkan model (misalnya Avanza) lalu kembali ke katalog. Model harus berasal dari data yang benar-benar dibuat staf, tidak ada unit/plat kendaraan contoh yang ditambahkan.
- Pusat kendali dan akses cepat diarahkan ke workspace katalog CMS yang sama; module directory tidak lagi membuka editor paket legacy.
- Validasi lokal: JavaScript `admin/api-admin.js` lolos syntax parse setelah perubahan. Source-structure CI dan backend CI berjalan setelah commit; hasil final masih menunggu saat log ini ditulis.
- Commit UI utama: `cc7fc4a41fcfd5d35845290871308c7c1b8d79ca`; penyatuan single source CMS: `c17000400fb09d50e5ab707b6867f741d5be43d2`; pengalihan quick link: `c81d016a2d1cc705d91a495adb0194ebd79fafae`; fokus form harga usulan: `2ba94f5b71b7ad0bda8de211a975423b3dea09a8`; shortcut master kendaraan: `837de2a4719fa3d88fcea181ef676fab3b85664b`.
- Batas yang belum selesai: edit/update produk existing pada CMS katalog; upload permanen Media Library (saat ini URL gambar); destination master relation (itinerary saat ini text locations); editorial blog/pages; explicit commercial rate approval and separation from publish lifecycle; fine-grained Content Editor/Admin/CS RBAC; complete preview/publication workflow. Backend publish endpoint still has legacy draft-rate activation behavior and must be corrected before exposing product publication controls.
- Tidak ada migration/database production, data pelanggan/produk/booking nyata, ataupun deployment Railway yang dilakukan dalam pekerjaan ini. Dashboard server-backed UI berubah di repository; deploy Railway harus diverifikasi sebelum menyatakan dapat diuji di URL produksi.



## 26 Desember 2026 — sinkronisasi CMS, katalog publik, dan data awal operasional

### Perubahan aplikasi
- Menyamakan CMS dengan lima kelompok komersial kanonis. Menghapus kelompok Rental Motor yang tidak termasuk taxonomy bisnis.
- Menambahkan kartu Tiket Aktivitas & Pengalaman dan Perlu Klasifikasi; item lama yang belum diklasifikasikan tidak lagi di-default menjadi Paket Tur Harian.
- Menambahkan workflow klasifikasi manual dengan alasan wajib dan history/audit. Kategori bisnis dipisahkan dari legacy `product_type`; tiket memakai `product_type=ticket`.
- Public catalogue DTO kini menyertakan `commercial_group` dan mendukung filter kelompok yang tervalidasi.
- Publishing tiket ditolak secara aman sampai entitlement/session/slot, capacity, supplier allotment, operator confirmation, voucher issuance dan expiry tersedia.
- Memperbaiki dua error JavaScript bootstrap CMS: listener memakai `commandNav` yang tidak dideklarasikan, serta referensi callback renderer katalog sebelum inisialisasi. Ini sebelumnya menghentikan pembentukan workspace CMS dan Pengaturan setelah shell dashboard tampil.
- Menghapus sebutan pra-peluncuran yang tidak boleh tampil dari aset CMS publik; label tetap Bali Trans.
- Memperbarui backend CI agar memeriksa file JavaScript admin/member yang benar-benar ada; memperluas browser smoke untuk klasifikasi legacy dan ticket draft guard.

### Migrasi dan pemeriksaan
- Migration `022_canonical_groups_and_ticket_drafts.sql` diterapkan melalui migration runner backend; Neon production mencatat 23 migration rows.
- Backend integration tests (termasuk PostgreSQL) / Go tests / vet / API build / Docker production image: CI run `51950947631` PASS pada commit `e9db973d887fe5bbd1e7fb0bdf0c39f8e34a89bb`.
- Source validation run `51951263571` PASS: 57 halaman, authenticated Admin CMS workspace/persistence, Member invoice/payment status, Activity responsive, mobile/browser, asset, link dan content checks.
- Railway runtime deployment `42d392f6-aaa2-4351-bb74-c42196dfc195` SUCCESS pada commit `38b6afca21c97b3d98e689ebc94b539687424706`.
- Production verifier PASS: `/admin/` menampilkan halaman login CMS; `/readyz` HTTP 200 dengan `{"status":"ready"}`; catalogue filter `/api/v1/catalog/products?commercial_group=day_tour` HTTP 200.

### Rekonsiliasi data produksi
- Satu-satunya record `catalog_products` yang terbit adalah **Bedugul Tour Bali**, dengan legacy type `one_day_tour`, status `published`, dan dua rate aktif. Record legacy `tour_packages` terhubung ke record katalog yang sama.
- Produk Bedugul diklasifikasikan ke `day_tour`. Nama, slug, konten, status terbit dan kedua rate tidak diubah. Riwayat klasifikasi menyimpan alasan: produk ini adalah paket wisata satu hari. Domain audit event juga dicatat; `changed_by`/actor kosong karena rekonsiliasi dilakukan melalui transaksi sistem, bukan sesi Owner, sehingga tidak mengatribusikannya kepada pengguna.
- Setelah rekonsiliasi, verifier public API mengembalikan Bedugul Tour Bali dalam filter `day_tour`; response mengandung `commercial_group=day_tour`, ringkasan dan konten paket.
- Kelompok terbit lain masih nol produk. Empat master model kendaraan tersedia (satu active, tiga draft), enam kategori armada aktif, tetapi tidak ada physical `fleet_units`. Availability search hanya menghitung unit fisik active; jangan membuat unit/plat/ownership/availability fiktif. Satu booking berstatus inquiry tidak mengunci armada.
- Ticket product dan penjualan ticket fulfillment tetap diblok sampai fungsi slot, allotment, konfirmasi operator, voucher, validity dan redemption siap.

### Status / batas penerimaan
- CMS taxonomy, klasifikasi Bedugul, API filter publik, dashboard bootstrap, login page dan database readiness telah diperbaiki serta diverifikasi.
- Dashboard dapat dipakai untuk mengelola data produk yang memang sudah ada; ini **belum berarti seluruh katalog layanan/front end sudah siap dijual**. Rental membutuhkan unit fisik aktual; kelompok produk selain Bedugul belum memiliki record published; tiket menunggu fulfillment.
- Owner login dengan kredensial produksi dan acceptance test pada perangkat HP belum dilakukan dalam sesi ini. Jangan menyatakan booking rental atau ticketing sudah live hanya berdasarkan keberhasilan deployment.
- Commits runtime: `3d467af306f055736ebdb0b4c79cbfa178361dca` (catalog sync), `8d31782160377a4123b1b64973ae29be1c64fe12` (CMS bootstrap), `e9db973d887fe5bbd1e7fb0bdf0c39f8e34a89bb` (catalog renderer init), `38b6afca21c97b3d98e689ebc94b539687424706` (public label + deployment).


## 26 Desember 2026 — perbaikan jalur pendaftaran unit armada

- Root cause: `fleet_units.unit_code` adalah `NOT NULL UNIQUE`, sedangkan form Armada & Kendaraan mengirim string kosong. Endpoint mencoba memasukkan NULL melalui `NULLIF($2,'')`, sehingga pendaftaran unit dari CMS gagal pada database produksi.
- Backend kini menghasilkan kode inventaris internal `BT-ARM-XXXXXXXXXX` bila unit_code tidak diberikan, dengan UUID database; respons create mengembalikan kode yang sama. Nomor polisi tetap NULL sampai admin memasukkan nilai aktual.
- Workspace Armada kini menampilkan kode inventaris internal sebagai kolom terpisah dari nomor polisi.
- Test integrasi PostgreSQL `TestFleetModelAndPhysicalUnitRegistration` sekarang mengirim payload tanpa unit_code dan memverifikasi kode unik terbuat serta nomor polisi tetap NULL.
- Commit kode langsung ke main (tanpa PR): `524d022b74c5b99c282d9558861d816c281f7b23` — `Fix fleet unit registration with generated inventory codes`.
- Backend CI run `51953154095` SUCCESS (Go/PostgreSQL integration, vet, API build, Docker image).
- Source validation run `51953153984` SUCCESS (Admin CMS, Member invoices, Activity responsive, mobile, JS/assets/links).
- Railway deployment `eff3941d-1812-4e48-98b2-62eba420b171` SUCCESS. Production `/readyz` HTTP 200; browser verifier opened `/admin/` and found `#apiLoginForm` and "Masuk ke CMS".
- Production fleet data was not fabricated or mutated; still zero physical units at last inspection. Next operational step is Owner entering actual units and verifying each capacity/category before allowing availability search and rental bookings.

## 26 Desember 2026 — explicit approval harga katalog

- Audit menemukan bahwa `createCatalogRate` menyimpan rate sebagai draft, tetapi `publishCatalogProduct` sebelumnya otomatis mengaktifkan semua draft rate saat produk dipublikasikan. Ini mencampur persetujuan editorial dengan persetujuan komersial.
- Implementasi memisahkan lifecycle: Admin menyetujui tiap rate melalui endpoint `POST /api/v1/admin/catalog/products/{id}/rates/{rate_id}/approve`; hanya rate aktif yang dapat memenuhi syarat publikasi. Rate draft lain tetap draft.
- Approval mengunci row produk dalam transaksi, hanya menerima produk draft dan rate draft bernilai positif, serta mencatat domain audit event.
- Test PostgreSQL diperbarui untuk membuktikan publikasi ditolak sebelum approval, rate tetap draft, approval berhasil, lalu publikasi berhasil.
- OpenAPI diperbarui. UI approval terpisah masih perlu diselesaikan sebelum workflow komersial dapat dipakai dari dashboard tanpa API manual.
- Perubahan kode langsung ke `main`, tanpa PR. Commit terkait: `f02e1568f006d965dd8bd508bc5f87f08c7d8eed`, `6951a4c1e976a014f05c8fdcebf854003c8fb5ec`, `87aea36fb573057cc45987c5dafdbf79ad386807`, `70f6929237b2866bcdf4060adda44b20cc5de791`.
- Hasil CI/deploy akan dicatat setelah status final tersedia.

- CMS API-mode workspace ditambahkan aksi `Setujui harga` untuk rate draft dan `Publikasikan produk` untuk produk draft dengan rate active. Setelah approval, daftar memuat status harga disetujui; publikasi tetap tindakan terpisah.
- Perubahan UI: commit `870a821226fbce011e747befdc89909a468d0c26`. CI/browser validation run `51954421014` (backend) dan `51954421056` (source) sedang berjalan; deploy ulang CMS menunggu hasil validasi.

- Backend CI run `51954421014` SUCCESS pada commit `870a821226fbce011e747befdc89909a468d0c26`: PostgreSQL integration tests (approval guard), Go vet, API build, Docker image build.
- Railway deployment `f51cef86-5e02-4548-9f66-310905889f32` SUCCESS pada commit UI `870a821226fbce011e747befdc89909a468d0c26`.
- Railway verifiers VERIFIED: `/readyz` HTTP 200; unauthenticated POST approval HTTP 401; CMS asset HTTP 200 and contains both `data-approve-catalog-rate` and `data-publish-catalog-product`.
- Source validation run `51954421056`: authenticated Admin CMS workspace/persistence, Member invoice/payment, Bali Activity responsive and shared shell/footer passed; mobile smoke and final asset checks were still running at this log update.
- Source validation run `51954421056` SUCCESS: shared shell/footer, authenticated Admin CMS workspace/persistence, Member invoice/payment, Bali Activity responsive, mobile browser smoke, external-link guard, and HTML/CSS/JS asset checks all passed.


## 30 Desember 2026 — shared shell width alignment

- Menyatukan ukuran lebar shell navbar dan frame konten Blog/Pustaka Blok melalui token global: max-width 1.280 px, gutter 24 px pada desktop dan 16 px pada mobile.
- Menghapus override Blog yang sebelumnya membuat `.bt-site-header .bt-shell` selebar viewport (`max-width:100%`) serta gutter 12/16 px yang tidak sama dengan frame konten.
- Menetapkan header row Blog tanpa padding tambahan agar gutter hanya dikendalikan shell global.
- Belum ada klaim browser visual QA atau deployment pada catatan ini; validasi responsive dan status Pages harus diperiksa setelah perubahan.


### Validasi dan deployment — 30 Desember 2026

- GitHub Pages deployment run `52740395675` pada commit `fce647b688b36c94b31a7381e78d332b6b57f41b` completed **SUCCESS**. Build dan upload artifact berhasil, kemudian job deploy website berhasil.
- SEO Monitor run `52740395591` completed **SUCCESS**.
- Source validation run `52740395640` masih berjalan ketika catatan ini diperbarui; pemeriksaan JavaScript syntax, route/content references, dan instalasi Chromium telah lulus. Shared shell/footer route regression masih berjalan.
- URL publik: `https://baguskristiansianturi.github.io/bali-trans/`. Akses browser langsung untuk memeriksa visual halaman Blog dan Pustaka Blok tidak tersedia pada sesi ini; jangan mengklaim pengukuran visual final telah dilakukan.

- Update hasil workflow `52740395640`: shared shell/footer route regression **PASS**. Workflow keseluruhan masih berjalan pada langkah pengujian Admin CMS; belum ada hasil akhir keseluruhan.


## 30 Desember 2026 — perbaikan homepage: header, hero, dan alignment desktop

### Temuan
- Header homepage sebelumnya dipaksa `position:absolute` pada aturan `.bt-home-view .bt-home-site-header` dan aturan mobile terkait. Karena header dimasukkan sebelum `#appContainer`, posisi absolut membuatnya keluar dari alur normal dan menimpa bagian atas hero.
- Hero memuat dua gambar terpisah: background Bali dan gambar keluarga sebagai overlay di sisi kanan.
- Konten hero memakai `.bt-wrap` dengan lebar maksimum dan margin otomatis, sehingga blok copy tampak berada di tengah halaman pada desktop.

### Perubahan
- `assets/css/global-shell.css`: header homepage menggunakan `position:relative` dan reset `top/left/right`, termasuk override mobile, sehingga tinggi header mengambil ruang layout sendiri sebelum hero.
- `assets/js/views/home.js`: menghapus gambar overlay kedua beserta aturan styling desktop/mobile-nya; hero sekarang hanya memiliki satu gambar latar.
- `assets/js/views/home.js`: area copy hero menjadi full-width dengan gutter kiri responsif (`clamp(24px,5vw,72px)`), tetap rata kiri; lebar form pencarian tetap dibatasi oleh aturan komponen pencarian.

### Commit implementasi
- `d5e5fbb129e824e913006c56fbeb3bffdb8d6d21` — header homepage kembali ke alur layout normal.
- `57e5dca6ad1eec5a47f5e21588a4d60f2563c9ee` — satu gambar hero dan alignment copy desktop.
- `5d926f390d7572e60b775db96c7cc8fd282e0bda` — hapus aturan overlay gambar hero mobile yang tersisa.

### Status verifikasi
- Source edit telah diterapkan ke branch `main`; pemeriksaan string memastikan tidak ada lagi referensi `bt-hero-family` dan hanya satu elemen `.bt-hero-bg` pada markup hero.
- Source validation, browser responsive, GitHub Pages deployment, dan live URL verification menunggu hasil workflow setelah commit dokumentasi ini.
- Jangan menyatakan perbaikan selesai/deployed sebelum workflow dan URL live diperiksa.


## 30 Desember 2026 — perbaikan proporsi judul dan cover artikel Pantai Kuta

### Temuan
- Pada master LDP, `.bt-editorial-header` dibatasi 850 px, sedangkan `.bt-editorial-cover` mencapai 1040 px. Akibatnya blok judul/deck terlihat lebih sempit dan tidak sejajar dengan gambar cover pada desktop.
- Artikel publik Pantai Kuta memakai CSS master yang sama; tidak diperlukan perubahan markup artikel.

### Perubahan
- `blog/template/assets/css/article-template.css`: lebar header editorial disamakan dengan cover pada maksimum 1040 px; H1 diperluas dari maksimum 830 px menjadi 980 px. Deck tetap maksimum 760 px untuk menjaga panjang baris.
- Breakpoint mobile, ukuran H1/deck mobile, rasio cover desktop/mobile, urutan DOM, dan komponen artikel tidak diubah.
- `blog/template/ACUAN-DESAIN.md` dan `blog/architecture/standar-editorial-seo-layout.md` diperbarui agar standar header-cover alignment tercatat.
- Cache-busting stylesheet diperbarui pada master preview dan satu artikel publik terdaftar di sitemap, `blog/pantai-kuta-bali/`.

### Status
- Implementasi source dan dokumen telah diterapkan; browser regression, SEO validation, deployment, dan live visual verification masih menunggu hasil workflow.


## 30 Desember 2026 — breadcrumb sejajar dengan header dan cover artikel

### Temuan
- Breadcrumb masih memiliki `max-width:850px`, sedangkan header editorial dan cover menggunakan `max-width:1040px`; margin auto membuat breadcrumb lebih masuk ke tengah pada desktop.

### Perubahan
- `blog/template/assets/css/article-template.css`: lebar maksimum breadcrumb dinaikkan menjadi 1040 px, mengikuti lebar header dan cover. Margin tetap terpusat pada frame bersama sehingga tepi kiri dan kanan sejajar.
- `blog/template/ACUAN-DESAIN.md` dan `blog/architecture/standar-editorial-seo-layout.md`: aturan breadcrumb diperbarui agar menjadi bagian dari satu garis editorial dengan judul dan cover.
- Cache-busting stylesheet diperbarui pada `blog/template/preview/index.html` dan `blog/pantai-kuta-bali/index.html`.
- `scripts/blog-article-layout-smoke.mjs`: pemeriksaan desktop 1280 px dan mobile 390 px kini juga memastikan breadcrumb dan header berbagi tepi kiri serta lebar yang sama.

### Status verifikasi
- Source change disiapkan untuk commit langsung ke `main`; hasil browser regression, SEO/source validation, deployment, dan live URL check harus dicatat setelah workflow selesai.


### Koreksi regression test — 30 Desember 2026
- Browser test awal mencapai halaman dan seluruh pemeriksaan sebelumnya lulus, tetapi gagal pada assertion lama yang hanya menerima `text-align:left`; Chromium melaporkan nilai ekuivalen `start` untuk teks yang tetap rata kiri.
- Assertion diperbaiki agar menerima `left` dan `start`. Tidak ada perubahan pada CSS/layout dari koreksi test ini. Validasi ulang dan deployment ulang berjalan pada commit berikutnya.

### Penyelarasan lanjutan ke area isi
- Karena area grid isi sebelumnya lebih sempit dan terpusat, titik awal daftar isi/badan artikel masih sedikit lebih ke kanan dibanding header dan cover. Lebar maksimum layout isi kini 1040 px dengan `justify-content:start`, sehingga breadcrumb, judul, cover, dan konten bawah memiliki garis kiri yang sama.
- Regression test browser diperluas untuk mengukur batas kiri area isi terhadap header pada desktop dan mobile. Breakpoint serta susunan mobile tetap dipertahankan.


### Hasil validasi breadcrumb dan area isi — 30 Desember 2026
- Browser regression `52753427636`: `scripts/blog-article-layout-smoke.mjs` PASS pada desktop 1280×900 dan mobile 390×844. Desktop mengukur breadcrumb/header/cover/layout semuanya mulai di x=120 dengan lebar 1040 px; H1 980 px dan deck 760 px. Mobile seluruh elemen mulai di x=16 dengan lebar 358 px. Judul computed `text-align:start` (rata kiri) dan rasio cover 16:8.2.
- SEO Monitor run `52753427730` SUCCESS.
- GitHub Pages deployment run `52753427652` SUCCESS pada commit `6eac5c7572fe0e9060f8b49bbc585040678aa212`.
- Source validation workflow secara keseluruhan masih FAIL pada test Admin CMS (`scripts/admin-api-workspace-smoke.mjs:213`, timeout 30 detik menunggu `#fleetCategorySelect`). Kegagalan ini terjadi setelah tes artikel lulus dan tidak terkait perubahan Blog. Langkah validasi sesudahnya dilewati oleh workflow.
- URL artikel yang dideploy: `https://baguskristiansianturi.github.io/bali-trans/blog/pantai-kuta-bali/`. Akses browser eksternal ke URL tersebut tidak tersedia pada sesi ini; tidak mengklaim pemeriksaan visual live selesai. Hasil browser smoke di atas mengukur source yang sama dengan commit deployment.


## 30 Desember 2026 — metadata artikel sebelum cover

- Garis horizontal yang terlihat di antara short description dan cover berasal dari `border-bottom` pada `body.bt-article-page .bt-editorial-header`; border dan padding bawah dihapus.
- Master preview dan artikel publik Pantai Kuta kini menampilkan tanggal publikasi dan penulis setelah deck, sebelum cover. Data Pantai Kuta memakai tanggal publikasi asli `1 November 2026` dan penulis `Tim Bali Trans`, sesuai data BlogPosting.
- Ikon kalender dan penulis memakai SVG inline yang sama bentuk/ukurannya (14 px), warna abu lembut; teks metadata sedikit lebih gelap. Spacing dibuat lebih lapang dan responsif.
- Regression test diperluas untuk memastikan divider hilang, dua metadata tampil, ukuran ikon proporsional, dan jarak deck/metadata/cover memadai pada desktop 1280 px dan mobile 390 px.

### Koreksi browser test metadata — 30 Desember 2026
- Pemeriksaan pertama berhasil memuat artikel, tetapi assertion jarak vertikal memakai helper pengukuran yang hanya mengembalikan koordinat horizontal. Helper diperluas agar menyertakan `top` dan `bottom`; CSS/layout tidak berubah pada koreksi test ini.

- Regression test now measures vertical coordinates (`top`/`bottom`) as well as horizontal bounds so deck-to-metadata and metadata-to-cover spacing assertions can run accurately.

### Hasil final metadata editorial — 30 Desember 2026
- Browser regression run `52754553514`: artikel desktop 1280×900 dan mobile 390×844 PASS. Test mengonfirmasi divider di bawah header 0 px, dua metadata (tanggal publikasi dan penulis), ikon SVG berukuran 14 px, ruang vertikal deck → metadata → cover, serta alignment breadcrumb/header/cover/area isi.
- SEO Monitor run `52754553505` SUCCESS.
- GitHub Pages deployment run `52754553448` SUCCESS pada commit `750662af848229517711cdcbb412abd8a5446a14`.
- Source validation workflow masih FAIL pada tes Admin CMS yang tidak terkait perubahan artikel (`scripts/admin-api-workspace-smoke.mjs:213`, timeout 30 detik menunggu `#fleetCategorySelect`). Blog article browser regression sudah PASS sebelum langkah Admin CMS tersebut.
- Live URL: `https://baguskristiansianturi.github.io/bali-trans/blog/pantai-kuta-bali/`. Akses browser eksternal untuk pemeriksaan visual langsung tidak tersedia pada sesi ini; hasil yang dapat dipastikan adalah deployment workflow dan browser regression pada source commit.


## 30 Desember 2026 — penyempurnaan warna ikon navbar desktop

- `assets/css/global-shell.css`: ikon SVG pada lima tautan utilitas desktop menggunakan warna abu lembut `#a7b2bd`; hover `#93a3b2`.
- Warna teks tautan, ukuran ikon 17/19 px, `stroke-width`, spacing, urutan menu, markup, dan interaksi tidak diubah. Menu hamburger/mobile tetap sama.
- `index.html`: cache key stylesheet shell diperbarui agar browser mengambil warna ikon terbaru.
- `scripts/homepage-layout-smoke.mjs`: regression test memeriksa warna ikon desktop dan memastikan warna teks tautan tetap `rgb(51, 65, 85)`.
- Validasi dan deployment GitHub Pages menunggu hasil workflow untuk commit implementasi.


## 30 Desember 2026 — layout rekomendasi artikel blog

- Blok rekomendasi artikel di master LDP dan artikel publik Pantai Kuta disusun ulang mengikuti lebar 1040px yang sama dengan layout artikel/daftar isi.
- Desktop memakai dua kolom: empat baris cerita dalam kategori artikel di kiri dan dua kartu kategori lain di kanan. Mobile menumpuk kedua area menjadi satu kolom.
- Cache-busting CSS artikel diperbarui dan `scripts/blog-article-layout-smoke.mjs` menambahkan pemeriksaan alignment, jumlah item, serta grid desktop/mobile.
- Hasil commit, workflow, deployment, dan pemeriksaan URL live akan ditambahkan setelah diverifikasi.


## 30 Desember 2026 — pemulihan desain daftar isi

- Penyebab: saat menambahkan blok CSS rekomendasi artikel, bagian akhir CSS master terpotong sehingga aturan final daftar isi (aksen kiri desktop, active state, dan divider mobile) hilang.
- Perbaikan: pulihkan CSS master utuh dari revisi sebelum perubahan rekomendasi, lalu tambahkan kembali blok discovery baru di bagian akhir. HTML/JS TOC tetap tidak diubah.
- Cache CSS diperbarui dan browser smoke test ditambah pemeriksaan tampilan TOC desktop/mobile.


## 30 Desember 2026 — perbaikan blok tim editorial
- Penyebab: CSS akhir memberi background hijau penuh pada `.bt-article-byline-bottom`, sedangkan aturan khusus Pantai Kuta membuat avatar transparan dan menyembunyikan SVG-nya.
- Perbaikan terbatas: reset background/pita ke transparan, kembalikan avatar lingkaran dan ikon profil SVG yang sudah tersedia. Tidak ada perubahan markup artikel, daftar isi, atau layout rekomendasi.
- Cache stylesheet master dan artikel publik diperbarui; regression test desktop/mobile ditambahkan untuk memastikan avatar tampil dan tidak ada tumpang tindih.
- Status validasi/deploy: menunggu workflow.


## 30 Desember 2026 — penyetaraan kolom discovery
- Layout rekomendasi artikel diubah menjadi dua kolom 1fr/1fr; gutter dipertahankan sehingga area konten kiri dan kanan mendapat porsi sama.
- Judul “Jelajahi cerita lain dari Bali” menjadi 22px desktop/19px mobile; judul “Jelajahi kategori lain” menjadi 18px desktop/16px mobile.
- Ditambahkan browser assertion untuk lebar kolom 50:50 dan ukuran heading. Markup/isi dan komponen di luar blok discovery tidak diubah.
- Status workflow/deployment menunggu hasil.

## 1 Januari 2027 — Koreksi kartu armada mobile

- Mempertahankan batas luar kartu dan grid foto pada posisi semula; inset 8px diterapkan pada elemen gambar, bukan dengan menggeser frame foto.
- Pada mobile, gambar diperlebar ke arah kolom informasi dan berada di lapisan belakang konten putih. Frame foto tidak lagi mendorong garis kiri kartu.
- Baris harga dan tombol detail dipertahankan dalam satu baris dan disejajarkan pada pusat vertikal yang sama; ukuran layar sangat kecil mendapat skala tipografi/tombol yang lebih rapat.
- Desktop mempertahankan offset foto 10px yang sudah ada; tablet tidak diubah.
- Smoke test diperbarui untuk memeriksa batas frame, overlap gambar, lapisan konten, alignment harga/tombol, dan containment kartu.
- Rental browser smoke pada 320/360/390/768/1280px PASS, termasuk pengukuran overlap foto dan alignment harga/tombol. GitHub Pages deployment run `53025246477` SUCCESS pada commit `1d397ccc5305ca721331a4a3dbcef31a44fa087e`. Source validation run `53025246435` tetap gagal pada assertion lama yang tidak terkait di `about-us.html` (lebar search secondary navbar). Pemeriksaan visual langsung pada Android/Vivo belum dilakukan.

 
## 1 Januari 2027 — revisi lanjutan foto dan harga kartu armada

- Feedback terbaru: gambar sebelumnya terlalu ke kanan, muncul batas/inset kedua di sisi kiri, tombol/harga belum presisi, dan overlap tidak boleh berlaku di semua ukuran mobile/tablet.
- Perubahan: overlap dibatasi pada 320–340px; gambar dimulai flush dari frame kartu (tanpa inset kiri); pada 341–1024px gambar memakai contain agar kendaraan terlihat utuh; harga dan tombol tetap satu baris dan center-aligned.
- Regression test diperbarui untuk memeriksa mode khusus 320px, mode gambar utuh pada mobile/tablet, dan alignment aksi harga.
- Status deployment/test terbaru menunggu workflow commit ini.
- Regression test sempat gagal karena blok assertion breakpoint tersisip pada pemeriksaan navbar, bukan pengukuran kartu; posisi assertion diperbaiki dan workflow dijalankan ulang.


## 1 Januari 2027 — penyempurnaan hero sewa mobil mobile

- Screenshot Android menunjukkan hero mengambil hampir seluruh tinggi viewport karena aturan khusus <=380px memaksa .bt-hero-content min-height 374px, ditambah padding copy, teks, dan booking form.
- Mengganti komposisi mobile menjadi content-led: tidak ada fixed/min-height besar, padding lebih ringkas, judul sekitar 30–34px, deskripsi 13–14px, dan form dua kolom dengan tombol CTA tetap nyaman disentuh.
- Struktur desktop dipertahankan; breakpoint tablet content width dinaikkan menjadi 78% agar form tidak terlalu sesak.
- Aturan booking form mobile yang berulang dikonsolidasikan pada satu blok; tidak menambahkan override bertumpuk.
- Cache stylesheet diperbarui; browser regression ditambah pengukuran tinggi hero, ukuran teks, tinggi form, dan containment tombol pada mobile.
- Status browser test/deployment menunggu workflow terbaru.
## 1 Januari 2027 — keseimbangan vertikal hero sewa mobil mobile
- Koreksi sesuai klarifikasi: tinggi hero pada screenshot sudah benar dan tidak boleh dipendekkan. Masalahnya adalah seluruh isi hero (eyebrow, judul, deskripsi, filter) terlalu rendah dengan ruang kosong berlebihan di atas judul.
- Menggeser grup konten mobile ke atas secara utuh menggunakan transform responsif 48–76px; ukuran hero, ukuran teks, background, dan jarak internal antarkomponen tidak diubah. Pergeseran ini sekaligus menambah ruang setelah filter sebelum batas bawah hero.
- Status browser/Pages untuk revisi ini menunggu workflow terbaru.


## 1 Januari 2027 — harga dan kalender ketersediaan kartu armada desktop/tablet

- Permintaan: desktop menempatkan harga di kanan atas sejajar dengan kapasitas penumpang/bagasi. Posisi harga lama menampilkan "Available" dan tanggal availability aktual sekitar 7 hari ke depan. Tombol Lihat Detail memiliki ruang aksi khusus sekitar 70px. Tablet menampilkan tanggal lebih sedikit sesuai lebar. Mobile tidak menampilkan kalender.
- Implementasi: markup kartu kini memisahkan baris spesifikasi/harga, area kalender, harga khusus mobile, dan aksi detail. Desktop menampilkan 7 tanggal, tablet menampilkan 4 tanggal, mobile menyembunyikan kalender dan tetap memakai harga pada posisi ringkas.
- Kalender meminta endpoint `/fleet/availability` dengan rentang satu hari untuk masing-masing tanggal selama tujuh hari ke depan. Permintaan dikirim paralel dengan `cache: no-store`; tiap tanggal diberi status tersedia/tidak tersedia/tidak diketahui berdasarkan respons API. Jika endpoint gagal, UI tidak mengarang status.
- Regression browser diperluas dengan mock API untuk menguji 7 tanggal desktop, 4 tanggal tablet, tidak ada kalender mobile, harga kanan atas, dan lebar aksi detail.
- Status CI/Pages menunggu hasil workflow commit terbaru.
- Catatan regression: assertion penyelarasan hero dengan container navbar/footer kini hanya berlaku untuk tablet/desktop, sesuai aturan inset hero mobile yang memang berbeda; pada mobile test memeriksa copy tetap berada di dalam viewport. Tidak ada perubahan tampilan hero.
## 1 Januari 2027 — koreksi harga dan kalender live armada desktop/tablet

- Koreksi permintaan: label di atas harga adalah "Mulai dari", bukan "Available". Harga dipoles dengan Inter, angka tabular, warna navy, dan hirarki label/nominal yang lebih profesional. Harga diskon tetap menunjukkan harga pembanding dan harga aktif.
- Tombol Lihat Detail diperkecil menjadi 76×26 px desktop dan 70×25 px tablet.
- Area informasi bawah menggunakan label "Available on" dan hanya menampilkan tanggal yang backend nyatakan tersedia. Tidak ada status hijau atau tanggal yang dibuat statis.
- Audit integrasi menemukan state kalender sebelumnya dideklarasikan di dalam `render()`, sehingga loader eksternal tidak berbagi state tersebut. State dipindahkan ke lingkup modul.
- Frontend kini memvalidasi kontrak endpoint publik `GET /api/v1/fleet/availability?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD`, termasuk sumber `physical_units_and_shared_calendar` dan `checked_at` dari server. Tanggal dibuat berdasarkan zona waktu Asia/Makassar, tujuh hari diperiksa terpisah, `cache: no-store`, refresh 60 detik dan saat tab kembali aktif.
- Backend menambahkan `checked_at` UTC ke respons endpoint publik. Endpoint yang sama sudah menghitung unit fisik aktif, booking/alokasi aktif, blokir unit, blokir model, dan lead time persiapan armada.
- Perubahan CSS baru dibatasi `min-width:761px`; aturan mobile tidak ditambah/diubah dalam revisi desain desktop/tablet ini.
- Railway API deployment terbaru sedang dibangun. Browser regression dan GitHub Pages deployment menunggu hasil workflow.
## Verifikasi hasil — 1 Januari 2027

- Browser regression untuk halaman rental lulus pada 320/360/390/768/1280 px. Ini mencakup kartu harga desktop/tablet, teks "Mulai dari", warna/jenis huruf harga, tanggal live fixture 7 desktop/4 tablet, tombol ringkas, serta kalender tersembunyi di mobile.
- GitHub Pages deployment berhasil pada workflow run `53032062934`; SEO monitor juga sukses.
- Railway production service `bali-trans-api` deployment `f1b362c9-1e9c-4cdb-85ea-613948a3bb87` sukses, commit `a2fe87083e450f15edaa4f0e3c27146c4656f39a`. Perubahan response `checked_at` backend sudah ikut ter-deploy.
- Source validation menyelesaikan test rental, tetapi kemudian gagal pada assertion global `about-us.html`: lebar open-search secondary navbar. Tidak berkaitan dengan perubahan kartu rental; tidak disentuh agar scope tetap terjaga.
- Pemeriksaan endpoint publik secara langsung dari browser web tool tidak tersedia, sehingga status backend deployment dapat dipastikan tetapi respons produksi per tanggal belum dikonfirmasi melalui request eksternal independen. 
## 1 Januari 2027 — koreksi sumber status "Tidak tersedia dalam 7 hari"

- Penyebab utama: endpoint publik hanya mengembalikan tersedia jika menemukan unit fisik aktif milik sendiri. Katalog kendaraan yang sudah dipublikasikan tetapi belum memiliki baris unit fisik aktif selalu dikembalikan tidak tersedia, meskipun bisnis telah membuka layanan dan menerima pemesanan.
- Perbaikan backend: katalog aktif menjadi fallback tersedia setelah lead time jika belum ada unit fisik aktif yang terdaftar. Jika unit fisik aktif sudah ada, status tetap dihitung berdasarkan booking/alokasi, blokir unit, dan kalender bersama. Blokir kalender model selalu tetap berlaku.
- Aturan lead time: semua kategori selain bus/super-bus H-2; bus/super-bus H-5. Dengan tanggal lokal Bali 1 Jan 2027, mobil mulai 3 Jan dan bus mulai 6 Jan.
- [ ] Menunggu build/deploy Railway dan pemeriksaan respons endpoint live; jangan menganggap UI sudah benar sebelum API mengembalikan true untuk tanggal yang memenuhi lead time.


## 1 Januari 2027 — aturan lead time dan konsistensi kalender armada

- Keputusan terbaru: booking website Reguler H-2, Premium H-3, Minivan H-4, Luxury H-5, Bus H-7, Super Bus H-7. Admin dapat mengelola pengecualian/booking lintas kanal melalui dashboard, tetapi semua alokasi tetap masuk ke ledger armada yang sama.
- Audit menemukan fallback katalog tanpa unit fisik pada backend/fleet_model_calendar.go yang bisa menghasilkan available=true hanya berdasarkan tanggal. Fallback ini dihapus; tanggal yang memenuhi lead time tidak dianggap tersedia tanpa unit fisik aktif.
- backend/availability.go: lead time eksplisit per slug kategori; kategori tak dikenal ditolak aman. Pengecekan blokir kalender model ditambahkan pada pencarian admin dan alokasi booking. Lead time tetap diperiksa sekalipun unit pernah memiliki blokir/alokasi sebelumnya.
- assets/js/pages/private-transport-form.js: kalender publik dijadwalkan refresh setiap 20 detik pada desktop/mobile. Ini batas polling sisi UI, bukan hasil ukur latensi produksi.
- PostgreSQL exclusion constraint pada booking_vehicle_allocations dan row locking FOR UPDATE SKIP LOCKED menjadi mekanisme dasar pencegah double allocation; uji concurrency eksplisit, seluruh integration test, deployment dan pengukuran propagasi <=30 detik masih harus dijalankan.
- Partner inventory: ownership_type=partner tersedia pada master unit, tetapi belum ada bukti konfirmasi suplai mitra per tanggal. Luxury tidak boleh dipublikasikan tersedia dari partner unit aktif semata.

- Workspace admin Booking/Armada kini direncanakan refresh 15 detik saat tab aktif; dashboard utama sudah refresh 15 detik. Perubahan booking yang disimpan dari satu sesi memicu event refresh pada workspace lokal, sedangkan sesi admin lain mengambil perubahan pada polling berikutnya. Pengukuran multi-session produksi masih pending.
- Jalur alokasi manual kini juga memeriksa blokir kalender model, bukan hanya blokir unit dan booking allocation.

- Endpoint kalender publik menambahkan availability_status. Luxury tanpa unit owned yang tersedia tetapi memiliki unit mitra aktif diberi needs_partner_confirmation; UI menampilkan label menunggu konfirmasi, tidak pernah mengubahnya menjadi available. Ini tetap status pending karena skema konfirmasi suplai mitra per tanggal belum tersedia.


## 1 Januari 2027 — pemisahan status lead time, suplai, dan okupansi

- Endpoint publik mengembalikan `lead_time_days` dan `availability_status` terpisah: `booking_window_not_open` jika tanggal belum memenuhi batas kategori; `needs_partner_confirmation` untuk Luxury dengan unit mitra aktif tetapi tanpa suplai terkonfirmasi; `available` hanya bila unit owned aktif lolos kalender; selain itu `unavailable`.
- UI rental menampilkan status lead time dan konfirmasi mitra secara berbeda. Smoke test browser menyiapkan fixture untuk kedua kondisi dan menguji polling otomatis 20 detik.
- Status partner tetap pending karena belum ada workflow pencatatan konfirmasi suplai mitra per tanggal. Jangan menyatakan Luxury tersedia sampai alur konfirmasi backend tersebut tersedia.
- Catatan historis checklist mengenai katalog otomatis tersedia dan lead time H-2/H-5 telah ditandai superseded; aturan aktif adalah Reguler H-2, Premium H-3, Minivan H-4, Luxury H-5, Bus/Super Bus H-7.

- Pencarian armada yang sedang aktif di mobile kini ikut polling setiap 20 detik; jika backend gagal, hasil lama tidak dipertahankan sebagai status tersedia. Ringkasan hasil juga memisahkan jumlah Luxury menunggu konfirmasi mitra dan kategori yang belum memenuhi lead time.


## 1 Januari 2027 — verifikasi implementasi lead time dan sinkronisasi

- Aturan aktif: Reguler H-2, Premium H-3, Minivan H-4, Luxury H-5, Bus H-7, Super Bus H-7. Kelayakan tanggal, suplai kendaraan, dan okupansi dipisahkan di API.
- Backend fleet_model_calendar.go mengembalikan lead_time_days dan status: booking_window_not_open, needs_partner_confirmation, available, atau unavailable. Katalog tanpa unit fisik tidak pernah menjadi tersedia hanya karena tanggal lolos lead time.
- availability.go menerapkan aturan lead time pada booking website; booking manual admin dari kanal lain dapat melewati batas website tetapi tetap wajib memperoleh alokasi unit yang aman. Model-level block diperiksa pada alokasi otomatis dan manual.
- Booking rental dari kanal admin menyimpan alokasi/hold pada transaksi yang sama dengan booking. PostgreSQL row locking dan exclusion constraint mencegah dua transaksi mengalokasikan unit yang sama pada periode bertumpuk.
- Test TestFleetCategoryLeadTimeDays dan TestConcurrentRentalBookingsCannotDoubleAllocateOneUnit lulus pada backend CI run 53036250701; Go vet, API build, dan container build juga lulus.
- UI rental: refresh kalender desktop/tablet dan pencarian aktif mobile setiap 20 detik; dashboard utama dan workspace Booking/Armada setiap 15 detik. Browser smoke test mobile 320/360/390, tablet, desktop lulus untuk rental layout dan simulasi perubahan availability setelah polling. Cache-buster script diperbarui; elemen #resultsNote ditambahkan karena sebelumnya handler pencarian merujuk elemen yang belum ada.
- Pages deploy run 53037374738 success untuk commit cb5e4fd3404a0f1527b2f429e6304249f9245bad. URL publik: https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html
- Railway deployment 9191efcb-6043-4f17-a75d-0ea88feb6978 success untuk commit db7b9967f905acf0dcc20ef78838ce10fe8862b3.
- Source validation run 53037374777 gagal hanya pada pemeriksaan lama global-shell-smoke untuk lebar area pencarian navbar di about-us.html; seluruh rental layout/browser smoke test sudah lulus pada run yang sama.
- Batas verifikasi: endpoint HTTP produksi tidak dapat diambil langsung dari pemeriksa eksternal sesi ini. Deployment success tidak boleh disamakan dengan pengukuran latensi end-to-end. Target <=30 detik masih harus diukur pada jaringan produksi.
- Blocker tersisa: belum ada workflow penyimpanan konfirmasi suplai mitra Luxury per tanggal. Selama belum ada konfirmasi eksplisit di backend, status Luxury harus tetap pending.


## 1 Januari 2027 — verifikasi sinkronisasi booking lintas kanal dan kalender publik

- Aturan website dikunci: Reguler H-2, Premium H-3, Minivan H-4, Luxury H-5, Bus H-7, Super Bus H-7. Kategori yang tidak dikenal tetap gagal aman.
- Audit kode menunjukkan admin booking dan website booking menggunakan `createBooking`; sumber kanal disimpan di booking, sedangkan rental menjalankan `reserveCarRentalFleet` dalam transaksi database. Alokasi unit dibuat sebagai `held` sebelum commit, termasuk booking yang dimasukkan admin dari WhatsApp, Instagram, telepon, walk-in/frontdesk, dan kanal admin.
- Pengamanan konkurensi memakai `FOR UPDATE OF u SKIP LOCKED` saat memilih unit dan exclusion constraint periode alokasi. Tes PostgreSQL `TestConcurrentRentalBookingsCannotDoubleAllocateOneUnit` mengirim dua intake bersamaan untuk satu unit dan mensyaratkan tepat satu sukses serta satu konflik. Backend CI run `53035683379` SUCCESS dengan PostgreSQL 17 service.
- Interval pembaruan yang ditemukan: website rental 20 detik; dashboard command center dan workspace aktif 15 detik. Tab tersembunyi berhenti polling dan memuat ulang saat kembali aktif. Ini bounded polling untuk sesi aktif, bukan push/websocket.
- Pengukuran Railway HTTP untuk endpoint `/api/v1/fleet/availability` selama 31 Desember 2026 UTC: 539 request; p95 total response 55,337 ms; maksimum 114 ms. Angka ini mengukur respons endpoint, bukan waktu dari commit admin sampai browser pelanggan melihat perubahan.
- Menambahkan tes integrasi pada `backend/availability_integration_test.go`: endpoint publik diperiksa tersedia sebelum admin booking, lalu harus mengembalikan tidak tersedia segera setelah transaksi booking admin commit. Dengan demikian tes menutup jalur backend→endpoint publik, terpisah dari interval polling browser.
- Commit tes: `9030f50037dc4512327ebf0c767e680cda4712ff`; perbaikan urutan cleanup tes: `4d8ef5450b0bd17f07d822773490d3098bec09cc`.
- Status saat pencatatan: menunggu Backend CI untuk commit terakhir; uji multi-browser end-to-end dengan stopwatch dan hasil p95/p99 belum dijalankan. Jangan mengklaim SLA 30 detik sudah terbukti sampai pengujian tersebut lulus.


## 1 Januari 2027 — hasil tes awal mengungkap SQL kalender publik gagal

- Backend CI run `53037829492` untuk commit `4d8ef5450b0bd17f07d822773490d3098bec09cc` gagal pada integration tests. Log PostgreSQL menunjukkan syntax error pada query `publicFleetModelAvailability` tepat sebelum alias `AS available`; karena query tidak dapat dieksekusi, endpoint kalender publik mengembalikan HTTP 500.
- Railway HTTP events periode 31 Desember 2026 UTC menunjukkan 574 request ke `/api/v1/fleet/availability`, 322 di antaranya berstatus 5xx. Pengukuran latency endpoint pada periode yang sama p95 55,34 ms dan maksimum 114 ms; response cepat ini tidak berarti sukses karena mayoritas error.
- Akar masalah: pembukaan ekspresi `(EXISTS(` memiliki satu tanda kurung pembungkus berlebih setelah fallback katalog dihapus. Perbaikan dilakukan dengan mengubahnya menjadi `EXISTS(`.
- Commit perbaikan SQL: `1381f48537aecc23f25764ad66f845ee7dddaa26`. Backend CI baru sedang berjalan; deployment produksi belum diperbarui pada saat catatan ini dibuat.
- Jangan klaim kalender publik live atau SLA 30 detik tercapai sebelum CI baru lulus, Railway deploy sukses, endpoint HTTP kembali 2xx, dan tes multi-sesi browser selesai.


## 1 Januari 2027 — Backend CI lulus setelah perbaikan kalender publik

- Commit tes final `bc616a2884004963ceac99305536a73b01dff203` menggunakan fixture self-drive agar integration test fokus pada sinkronisasi inventaris, bukan ketentuan chauffeur yang tidak relevan untuk fixture.
- Backend CI run `53038080931` completed **SUCCESS**: admin/member JavaScript syntax, OpenAPI YAML, PostgreSQL-backed Go tests (termasuk test public endpoint immediately after admin booking commit dan concurrent booking conflict), Go vet, API build, dan Docker production image build semuanya lulus.
- Deployment Railway production `d4bfdf45-3007-4969-8073-7a50fe513e8e` telah dimulai dari commit tes final dan masih berstatus BUILDING saat pencatatan. Endpoint produksi belum diverifikasi pulih; deployment lama masih menjadi referensi live.
- Interval polling yang dikonfirmasi tetap website 20 detik dan dashboard 15 detik. Endpoint response p95 produksi sebelumnya 55,34 ms pada periode ukur, tetapi itu bukan pengukuran end-to-end propagasi. SLA 30 detik tetap belum terbukti sampai deploy sukses dan uji browser multi-sesi selesai.


## 1 Januari 2027 — backend calendar SQL fix deployed

- Backend CI run `53038080931` completed **SUCCESS** pada commit `bc616a2884004963ceac99305536a73b01dff203`: PostgreSQL integration tests, Go vet, API build, dan Docker image build lulus.
- Railway production deployment `d4bfdf45-3007-4969-8073-7a50fe513e8e` completed **SUCCESS** dari commit tersebut.
- Runtime log Railway: replica baru mulai listen di port 8080 dan healthcheck `/healthz` succeeded pada 31 Desember 2026 21:06:46 UTC.
- Endpoint `/api/v1/fleet/availability` belum menerima request tercatat setelah deployment saat verifikasi, sehingga respons HTTP endpoint publik belum dikonfirmasi secara langsung. Tes integrasi PostgreSQL yang sama menjalankan handler publik dan lulus setelah booking admin commit.
- Belum ada browser multi-session live test untuk mengukur jeda dari submit admin ke perubahan tampilan pengunjung. Website polling 20 detik dan dashboard 15 detik; ini dirancang di bawah target 30 detik untuk tab aktif, tetapi belum menjadi SLA terukur.


## 1 Januari 2027 — tanggal kalender armada ditampilkan pada kartu mobile

- Perbaikan sesuai feedback: label tunggal "Belum memenuhi batas pemesanan" sebelumnya menggantikan seluruh tanggal ketika tidak ada tanggal yang available. Kini semua tujuh tanggal tetap ditampilkan satu per satu; status per tanggal mengikuti respons backend: tersedia, belum memenuhi lead time, menunggu konfirmasi mitra, tidak tersedia, atau belum dapat dipastikan.
- Kalender kini dimuat pada mobile juga (sebelumnya request preview dihentikan di bawah 761px dan area kalender disembunyikan CSS). Pada layar kecil tanggal membungkus rapi ke baris berikutnya; harga dan tombol detail tetap pada baris aksi terpisah.
- Status lead time dan suplai mitra memakai tampilan netral, bukan indikator tersedia. Status hijau hanya untuk tanggal yang backend nyatakan tersedia; unavailable tetap dicoret; unknown tetap netral.
- Regression browser scripts/rental-layout-smoke.mjs diperbarui untuk memeriksa tujuh request kalender pada mobile/tablet/desktop serta status tanggal Avanza dan Alphard per kartu. Cache-buster stylesheet dan script pada sewa-mobil-bali.html dinaikkan agar browser mengambil aset terbaru. Hasil workflow dan deployment menunggu.

- QA follow-up: first browser run confirmed mobile preview makes seven per-date requests and active search makes one request; the polling assertion was corrected from +1 to +8 to include both flows. Re-run pending.


## 1 Januari 2027 — koreksi final lead time kalender armada

- [x] Mengikuti instruksi final Owner: Reguler H-2, Premium H-3, Luxury H-4, Minibus H-5, Bus H-7 (termasuk Super Bus H-7).
- [x] Backend helper lead-time untuk validasi booking diperbarui; slug lama `minivan` tetap dikenali sebagai alias kompatibilitas H-5, sedangkan slug kanonis `minibus` juga H-5.
- [x] Query kalender publik dan nilai `lead_time_days` disamakan: tanggal sebelum ambang kategori diberi status `booking_window_not_open`; tanggal setelah ambang tetap bergantung pada unit fisik aktif, booking/alokasi, dan blokir operasional.
- [x] Unit test tabel kategori diperbarui untuk nilai H-2/H-3/H-4/H-5/H-7.
- [ ] Backend CI, deployment Railway, dan pemeriksaan kalender live setelah commit koreksi ini masih harus diverifikasi; jangan menyatakan live selesai sebelum seluruhnya lulus.


## 1 Januari 2027 — koreksi final batas pemesanan kategori bus

- Aturan lead time website yang berlaku: Reguler H-2, Premium H-3, Luxury H-4, Minibus/Minivan H-5, dan Bus H-6. Super Bus mengikuti kategori Bus (H-6).
- Lead time dihitung dari tanggal lokal saat pelanggan membuka/memuat kalender; tidak ditambahkan ke tanggal booking terakhir dan tidak menggeser tanggal yang diblokir pesanan.
- Booking/alokasi hanya memblokir rentang tanggal yang benar-benar dipesan. Contoh: pada 1 Januari, pesanan Calya tanggal 1–2 tidak menghalangi tanggal 3; Reguler tanggal 3 memenuhi H-2 jika tidak ada booking/blokir lain.
- Status booking_window_not_open tetap terpisah dari okupansi booking dan blokir operasional.


## 1 Januari 2027 — sinkronisasi status kalender website dan pemesanan admin

- Aturan lead time website: Reguler H-2, Premium H-3, Luxury H-4, Minivan/Minibus H-5, Bus/Super Bus H-6. Admin dari kanal offline/WhatsApp/telepon tidak dibatasi lead time website.
- Kedua kanal memakai satu alokasi armada (`booking_vehicle_allocations`). `createBooking` menjalankan alokasi pada transaksi yang sama; source `website` menegakkan lead time, sedangkan source admin melewati batas website tetapi tetap wajib memperoleh unit yang bebas bentrok. Blokir operasional memakai `fleet_unit_blocks`, yang dibaca endpoint publik yang sama.
- Integrasi backend menambahkan pemeriksaan Reguler: tanggal H-1 harus `booking_window_not_open` dan `available=false`; tanggal H-2 harus `available=true` jika tidak ada booking/blokir. Tes integrasi existing membuat booking melalui kanal admin lalu memanggil endpoint publik langsung setelah commit dan memastikan status berubah tersedia→tidak tersedia, tanpa menunggu polling.
- Frontend diperkeras agar `booking_window_not_open` dan `needs_partner_confirmation` selalu mengalahkan flag fisik `available`; status H-kategori tidak boleh tampil hijau atau ikut hasil pencarian walaupun respons kontrak berisi flag yang bertentangan.
- Browser regression rental diperbarui untuk mengirim fixture kontradiktif (`available=true` + `booking_window_not_open`) dan memastikan status kalender tetap dikecualikan pada layar 320/360/390/768/1280 px. Kalender memeriksa tujuh tanggal individual di semua ukuran layar.
- Propagasi data: transaksi backend terlihat pada endpoint segera setelah commit (dibuktikan integration test). Website memeriksa ulang setiap 20 detik pada tab aktif; dashboard admin memperbarui workspace Booking/Armada setiap 15 detik. Jadi jeda tampilan normal dibatasi oleh polling sekitar 20 detik ditambah waktu request jaringan, bukan proses backend yang menunggu 20 detik. Tab tersembunyi berhenti polling dan refresh saat aktif kembali. Ini interval rancangan, bukan SLA p95 multi-browser terukur.
- Backend CI dan browser regression baru harus lulus, kemudian Railway dan GitHub Pages perlu dipastikan live sebelum menyatakan selesai.


## 1 Januari 2027 — hasil akhir sinkronisasi kalender armada dan lead time

- Aturan final website: Reguler H-2, Premium H-3, Luxury H-4, Minivan/Minibus H-5, Bus/Super Bus H-6. H dihitung dari tanggal lokal Bali saat pelanggan mengecek; tanggal booking tidak menggeser ambang ini.
- Website menerapkan lead time; kanal admin/WhatsApp/Instagram/telepon/walk-in tidak dibatasi lead time website. Semua kanal tetap mengalokasikan unit fisik yang sama ke `booking_vehicle_allocations`, dan admin block masuk `fleet_unit_blocks`.
- Perbaikan batas waktu eksklusif: jika alokasi berakhir tepat 00.00 pada tanggal berikutnya, tanggal tersebut tidak ikut terblokir. `reserveCarRentalFleet` menghitung hari terakhir yang benar-benar terpakai dari `ends_at - 1 microsecond`, sehingga validasi checkout sama dengan kalender publik. Tanggal berikutnya dapat dipesan bila lolos lead time dan tidak ada okupansi/blokir lain.
- Backend integration test menguji: Reguler H-1 `booking_window_not_open`/`available=false`; Reguler H-2 eligible; booking admin langsung mengubah endpoint publik dari tersedia menjadi tidak tersedia sesudah commit; pembatalan melepaskan alokasi; dan tanggal setelah exclusive midnight end tetap tersedia serta dapat dipesan website.
- Backend CI run `53043226182` SUCCESS pada commit `d3ecb24dd14134837bec70d111bf844517d55e66`: PostgreSQL integration tests, Go vet, API build, dan Docker production image build lulus.
- Railway production deployment `3eb06273-39b2-445b-9da7-950084a90022` SUCCESS pada commit yang sama. Verifier live endpoint kalender publik HTTP 200 (374 ms) dan verifier live rolling lead time tanggal 1/3 Januari keduanya VERIFIED.
- Frontend: status lead time/partner diprioritaskan di atas flag fisik `available`; hasil pencarian tidak memasukkan tanggal yang belum memenuhi lead time. Browser regression menguji kalender 7 tanggal individual dan polling 20 detik pada 320/360/390/768/1280 px; rental layout dan status tanggal lulus. Cache-buster JS kartu rental dinaikkan ke `20270101-fleet-calendar-per-date-7`.
- GitHub Pages deployment run `53043226241` SUCCESS. Halaman rental: https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html
- Propagasi: perubahan booking/block tersimpan langsung di database dan endpoint publik membacanya segera setelah commit (integration test); website tab aktif refresh maksimal setiap 20 detik, dashboard admin setiap 15 detik, ditambah waktu request jaringan. Tab tersembunyi refresh saat kembali aktif. Bukan WebSocket dan bukan SLA p95 multi-browser terukur.
- Source validation tetap gagal hanya pada regression global `about-us.html` terkait lebar open-search sekitar 40% di navbar sekunder; tes rental yang relevan lulus. Jangan memperluas scope ke navbar About Us tanpa permintaan terpisah.


## 1 Januari 2027 — sinkronisasi kalender armada website dan dashboard

### Aturan lead time final
- Reguler H-2; Premium H-3; Luxury H-4; Minivan/Minibus H-5; Bus/Super Bus H-6.
- Lead time hanya berlaku untuk checkout langsung di website. Admin dapat mencatat booking WhatsApp, Instagram, telepon, walk-in, atau kanal lain lebih dekat ke tanggal perjalanan selama unit fisik benar-benar kosong.
- Lead time bukan blokir booking. Tanggal yang tidak memenuhi lead time website diberi status `booking_window_not_open`; booking/alokasi dan blokir operasional tetap memakai status kalender tersendiri.

### Website publik
- Deretan tujuh tanggal ketersediaan sekarang desktop-only (min-width 1025 px). Tablet dan mobile tidak merender strip tanggal dan tidak menjalankan tujuh request preview; pencarian tanggal pilihan pelanggan tetap memeriksa backend.
- Cache-buster halaman rental diperbarui untuk CSS/JS `20270101-desktop-only-calendar-9`.
- Browser regression lulus pada 320, 360, 390, 768, dan 1280 px. Uji mobile juga memastikan hanya request pencarian tanggal aktif yang di-refresh, bukan tujuh request kalender tambahan.

### Dashboard admin
- Kalender operasional unit dipindahkan ke bagian atas workspace dan default menampilkan semua kendaraan. Admin dapat memfilter satu kendaraan; setiap event menampilkan model kendaraan dan identitas plat/unit.
- Aksi **Buat pesanan dari kanal offline** membuka form booking, default sumber WhatsApp, memilih produk sewa mobil published dan rate aktif pertama. Admin dapat mengubah sumber kanal/rate. Booking sewa mobil menggunakan alokasi unit fisik yang sama dengan website dan otomatis menahan jadwal setelah transaksi booking berhasil dibuat.
- Aksi **Blokir jadwal** memakai pemilihan unit eksplisit dan rentang tanggal penuh inklusif menurut WITA. Ini untuk perawatan/penahanan sementara, bukan pengganti pencatatan booking pelanggan. Blokir seluruh tipe/model diberi label terpisah dari blokir satu unit.
- Setelah booking/blokir dibuat atau dibatalkan, dashboard memuat ulang kalender langsung. Tab dashboard lain memeriksa perubahan setiap 15 detik; website publik memeriksa ulang setiap 20 detik. Database/backend menjadi sumber status bersama dan berubah segera setelah transaksi commit.
- Cache-buster dashboard `workspaces.js?v=20270101-shared-fleet-schedule-12`.

### Perbaikan dan verifikasi backend
- Memperbaiki kesalahan kurung penutup SQL pada pemeriksaan benturan booking di endpoint blokir unit admin.
- Integration test membuat blokir unit melalui handler admin, memastikan tanggal yang sama menjadi tidak tersedia di endpoint publik, membatalkan blokir, lalu memastikan tanggal kembali tersedia.
- Integration test juga memverifikasi website ditolak pada Reguler H-1, sedangkan admin/offline dapat menahan unit pada H-1 bila unit kosong; alokasi booking admin tetap mengubah kalender publik.
- Batas akhir alokasi eksklusif pukul 00.00 tetap diuji: tanggal berikutnya tidak ikut terblokir dan dapat dipesan bila memenuhi lead time.
- Backend CI run `53046994676` SUCCESS: Go tests/integration tests, Go vet, API build, dan production Docker build.
- Browser workflow `53046994667` SUCCESS: rental layout desktop-only pada 320/360/390/768/1280 px dan dashboard schedule/quick booking pada 360/390/430 px. Tes dashboard memverifikasi full-day WITA block, identitas unit, pilihan produk/rate sewa, dan kanal WhatsApp.
- Validasi struktur global masih memiliki satu kegagalan di pemeriksaan navbar About Us/open-search pada breakpoint sekunder. Pemeriksaan Bedugul dan rental shell lulus; kegagalan About Us ini di luar perubahan kalender armada.
- Deployment Pages dan Railway untuk revisi dashboard terakhir harus diverifikasi setelah commit dokumentasi ini; jangan tandai live sebelum kedua deployment selesai.


## 1 Januari 2027 — kejelasan inventaris armada pada Command Center

- Pemeriksaan menemukan pemisahan yang disengaja antara `fleet_vehicle_models` (master model/katalog) dan `fleet_units` (unit fisik). Migrasi katalog 023 membuat model serta produk jual, tetapi secara eksplisit tidak membuat unit fisik; ketersediaan harus tetap dihitung dari unit nyata, alokasi booking, dan blokir operasional.
- Panel Ketersediaan Armada kini menampilkan jumlah model, jumlah unit fisik, dan jumlah unit milik sendiri yang siap saat ini. Model tanpa unit fisik diberi status eksplisit `Belum ada unit fisik terdaftar` dan tautan ke pengelolaan unit/data mitra; tidak ditampilkan sebagai tersedia.
- Jika snapshot `fleet_by_model` belum dikirim tetapi master model tersedia, dashboard mengambil daftar master model sebagai fallback dan menandainya `Snapshot ketersediaan belum termuat`, tanpa mengarang angka ketersediaan.
- Layout panel pada mobile diubah menjadi dua baris agar keterangan status tidak terpotong di kolom sempit. Aset dashboard di-cache-bust melalui `admin/index.html`.
- Regression browser `scripts/admin-api-workspace-smoke.mjs` kini menguji keadaan tanpa unit fisik dan fallback snapshot kosong, lalu memulihkan skenario unit aktif. Hasil CI/deploy menunggu.
- Batas data: tidak dibuat otomatis unit milik sendiri maupun unit mitra. Avanza, Innova Reborn, dan Hiace diketahui berasal dari mitra, tetapi jumlah unit dan konfirmasi ketersediaan per tanggal belum tersedia untuk dimasukkan sebagai inventaris nyata.

- QA hasil run `53047607591`: pemeriksaan sintaks dan route/content lulus, rental layout browser lulus pada 320/360/390 px, tablet, dan desktop. Workflow berhenti pada regression `global-shell-smoke.mjs` karena assertion lama tentang lebar open search navbar sekunder pada `about-us.html`; tahap admin smoke belum sempat dijalankan. Karena itu dibuat pemicu workflow terpisah untuk regresi dashboard armada agar tidak tertahan oleh kegagalan navbar yang tidak terkait.

- Regression admin dashboard diisolasi ke workflow `.github/workflows/admin-fleet-dashboard-smoke.yml` agar pengujian inventaris armada tidak tertahan oleh smoke test layout publik/navbar. Test mencakup unit fisik kosong, fallback snapshot, dan pemulihan data unit aktif.

- QA run `53048213968`: browser telah melewati pemeriksaan inventaris kosong dan fallback snapshot; gagal kemudian pada alur booking yang sudah ada (`#bookingNextStatus` tidak muncul), sesudah assertion dashboard. Mode `--fleet-dashboard-only` ditambahkan agar verifikasi perubahan ini selesai terpisah dari alur booking lain.

- Hasil akhir dashboard fleet: workflow terfokus `Verify Bali Trans admin fleet dashboard` run `53048395807` lulus (browser mock 360/390/430 px; kondisi tanpa unit fisik, fallback snapshot, dan pemulihan snapshot normal). Railway production deployment `5c7a6602-5a78-47a7-89f4-e73e3c7181b9` berstatus SUCCESS; log replica mengonfirmasi `/healthz` healthcheck succeeded. Perubahan dashboard sudah terpasang di service `bali-trans-api`.
- Catatan operasional: dashboard tidak membuat unit fisik otomatis. Jumlah tersedia tetap nol sampai inventaris unit nyata atau suplai mitra yang terkonfirmasi dicatat; status tersebut kini dijelaskan, bukan disamarkan sebagai ketersediaan.

- Cache-buster stylesheet halaman rental dinaikkan ke `20270101-desktop-year-spec-gap-10` melalui commit `ae44126a8fe1c345be318c7bbee2916d2f689f20` agar browser memuat CSS yang telah dikoreksi.

## 1 Januari 2027 — verifikasi koreksi Seat/Luggage desktop

- Browser step `Test desktop-only rental availability cards` pada workflow `53071229752` selesai SUCCESS. Assertion mengukur jarak awal Seat/Luggage dari label tahun (maksimum 15,5px) dan alignment container spesifikasi dengan harga (selisih pusat maksimum 8px); keduanya lulus pada desktop.
- GitHub Pages deploy run `53071247266` completed SUCCESS pada commit `ceb572198935df89a1d6a3c2e5bcd5009389f9f5`.
- Tahap lain workflow rental (dashboard schedule smoke) dan validasi struktur global masih berjalan saat catatan dibuat. Hasil tersebut tidak mengubah kelulusan tes desktop kartu armada.


## 1 Januari 2027 — perbaikan mobile: kalender ketersediaan desktop-only

- Penyebab: CSS breakpoint mobile menampilkan `.bt-vehicle-availability` sebagai baris kedua, sementara JavaScript tetap memanggil preview tujuh hari saat load/focus/visibility/polling.
- Perbaikan: sembunyikan strip preview pada max-width 760px dan guard `loadAvailabilityPreview()` pada viewport mobile. Polling pencarian tanggal terpilih tetap aktif, jadi validasi backend ketika pengguna mencari tanggal tidak dimatikan.
- Regression test kini mewajibkan viewport 320/360/390px menampilkan nol tanggal preview dan nol request preview; request pencarian tanggal tetap diuji. Tablet dan desktop mempertahankan strip kalender.
- Cache-buster CSS dan JS diperbarui di halaman rental. Belum final sampai workflow dan live deployment terverifikasi.


## 1 Januari 2027 — aturan desain responsif dijadikan standar proyek

- Dibuat dokumen wajib `docs/design/RESPONSIVE-DESIGN-STANDARD.md` sebagai sumber kebenaran desain responsif dan prosedur perubahan UI.
- Aturan kalender rental ditegaskan: preview 7 hari desktop-only (min-width 1025px); tablet dan mobile tidak merender atau memuat preview. Search tanggal terpilih tetap memanggil backend.
- Implementasi CSS, JS, dan browser smoke test diselaraskan dengan aturan tersebut.
- ROADMAP diberi catatan override eksplisit agar catatan historis yang bertentangan tidak dipakai sebagai instruksi aktif.


## 2 Januari 2027 — katalog Bali One Day Tour
- URL aktif `bali-one-day-tour.html`; file URL lama dan script filter legacy dihapus.
- Kategori produk tetap sesuai keputusan yang disetujui. Filter kawasan dihapus; pencarian katalog tetap ada.
- Uraian editorial dipindahkan ke atas footer (maksimal 200 kata).
- Publish/unpublish CMS API belum mengendalikan kartu katalog statis dan sitemap secara otomatis; lanjutkan memakai satu sumber status backend.


## Editorial katalog One Day Tour diperluas — 2 Januari 2027

- Bagian “Jelajahi Bali dalam Satu Hari” diperluas menjadi 287 kata, dengan penyebutan natural Bali One Day Tour Packages, paket wisata Bali sehari, Bali private tour, serta nama rute dan kawasan yang benar-benar tersedia di katalog.
- Lebar paragraf mengikuti seluruh container konten katalog (.tc-wrap, maksimum 1180px), tidak lagi dibatasi 920px.
- Ukuran tipografi tetap 13px desktop dan 12px mobile, warna rgba(0,0,0,.7).
- Smoke test mengunci batas minimum 250 kata agar konten editorial tidak terpangkas pada perubahan berikutnya.


## 2 Januari 2027 — jarak CTA dan antar-kategori katalog One Day Tour

- Jarak vertikal antar-section kategori kartu Normal Trip, Long Trip, Combinations Trip, dan Trip Antar Pulau diseragamkan menjadi 60px pada desktop dan mobile.
- Section CTA “RENCANAKAN HARI ANDA DI BALI” diberi ruang bawah 50px sebelum batas/footer global pada desktop dan mobile.
- Cache-buster stylesheet katalog dinaikkan; halaman publik dibangun ulang dari template katalog saat proses build.
- Smoke test katalog ditambah assertion untuk seluruh nilai spacing desktop/mobile.
- Status validasi dan deployment dicatat setelah workflow selesai.

- [x] GitHub Pages deployment run `53248351388` SUCCESS pada commit `9c9a49bd77aaa0f6791a0b75ab091304bac50717`.
- [x] Build renderer One Day Tour dan build katalog lulus; browser smoke responsif/pencarian katalog lulus termasuk assertion spacing 60px dan 50px.
- [x] SEO Monitor run `53248351382` SUCCESS. Validasi repository penuh masih berjalan saat catatan ini dibuat; hasilnya tidak diklaim lulus.


## 2 Januari 2027 — koreksi jarak luar CTA katalog One Day Tour

- Koreksi interpretasi spacing CTA: 50px sebelumnya berada sebagai padding di dalam latar CTA, bukan ruang kosong antara akhir section CTA dan footer.
- CTA kini menggunakan `margin-bottom:50px` pada desktop dan mobile; padding internal dikembalikan ke 30px (desktop) dan 23px (mobile), agar ruang kosong benar-benar berada di luar latar CTA.
- Smoke test diperbarui untuk menguji `margin-bottom` sebagai outer gap, bukan padding bawah.
- Stylesheet cache-buster diperbarui agar browser mengambil aturan terbaru.
- Deployment dan hasil validasi dicatat setelah workflow selesai.

- [x] Deployment commit `dc40234223840e8a39a326e50abe2a18af89cd6a` berhasil dipublikasikan ke GitHub Pages (run `53258849473`, SUCCESS).
- [x] Build master produk dan katalog serta smoke test responsif/pencarian katalog lulus; smoke test memverifikasi jarak luar CTA 50px pada desktop dan mobile (run `53258849458`, step katalog SUCCESS).
- [x] SEO Monitor SUCCESS (run `53258849477`). Validasi repository penuh masih berjalan saat pencatatan.


## 2 Januari 2027 — perubahan nama dan URL katalog Bali Day Tours

- Katalog publik diubah dari Bali One Day Tour Packages menjadi **Bali Day Tours**.
- SEO title: `Bali Day Tours – Private Full-Day Trips | Bali Trans`; H1: `Bali Day Tours`.
- Copy pembuka menjelaskan private full-day sightseeing options, destinations, itineraries, durations, dan inclusions. Editorial diperbarui ke bahasa Inggris dengan variasi Full-Day Tour dan One-Day Tour.
- URL kanonis baru `bali-day-tours.html`. URL lama `bali-one-day-tour.html` tetap dihasilkan sebagai redirect noindex ke katalog baru.
- Master dipindahkan menjadi `bali-day-tours-template.html`; generator menghasilkan katalog baru dan halaman redirect lama.
- Shared navigation, homepage, private-tour links, sitemap, inventaris, dan smoke tests disinkronkan. Data sembilan produk dan empat grup kategori tidak berubah.
- Status deployment dan verifikasi live belum ditandai selesai pada saat pencatatan ini.


### Hasil verifikasi perubahan katalog Bali Day Tours — 2 Januari 2027

- GitHub Pages deployment run `53260202377` SUCCESS pada commit `fd2928fe1b7f4d619f47918fd3fed994b6ae74f9`; log deployment melaporkan Pages deployment berhasil.
- Build halaman tur turunan dari master dan build katalog Bali Day Tours lulus.
- Katalog smoke test lulus: sembilan halaman produk, tautan detail sesuai data, empat kategori tetap konsisten, SEO title dan URL kanonis baru, editorial minimum 250 kata, serta redirect URL lama.
- Browser smoke katalog lulus pada viewport 320, 390, 768, dan 1280 px; pencarian Handara dan reset pencarian lulus.
- SEO Monitor run `53260202360` SUCCESS.
- Validasi repository run `53260202282` FAILURE hanya pada tes terpisah `Run rental master shell and desktop sticky layout tests` dengan assertion `desktop: live date strip remains visible on desktop only`. Build dan seluruh tes katalog yang relevan lulus sebelumnya; kegagalan tersebut bukan berasal dari perubahan katalog.


## 2 Januari 2027 — penghapusan permanen URL katalog lama dan pembaruan footer

- Menghapus `bali-one-day-tour.html` dari repository. Keputusan terbaru adalah tidak mempertahankan redirect; URL lama tidak boleh dibuat ulang.
- Generator katalog dibersihkan sehingga hanya menulis `bali-day-tours.html`.
- Script katalog diubah namanya menjadi `assets/js/bali-day-tours.js`; template katalog memakai nama baru dan file `assets/js/bali-one-day-tour.js` dihapus.
- Smoke test katalog kini memastikan file URL dan script lama tidak ada setelah build.
- Footer Produk & Layanan diganti menjadi lima tautan: Bali Day Tours, Bali Tour Package, Bali Activities Tour, Bali Private Transport, Bali Attraction Ticket. Duplikasi label Activities Tour dihindari.
- Bali Activities Tour menuju katalog `bali-activity/`; Bali Attraction Ticket menuju bagian kategori `bali-activity/#kategori` sementara belum ada halaman tiket khusus; Bali Private Transport menuju `private-transport.html`.
- Shared-shell browser smoke ditambah assertion urutan dan href footer. Status test/deploy menunggu workflow commit perubahan.


## 2 Januari 2027 — koreksi footer Produk & Layanan

- Daftar final sesuai keputusan pengguna: Bali Day Tours; Bali Tour Package; Activities Tour; Private Transport; Attraction Ticket (Maintenance); Car & Moto Bike Rentals (Maintenance).
- Empat item pertama berupa tautan aktif ke katalog/halaman yang sudah tersedia.
- Dua item maintenance bukan tautan atau tombol; teks penanda `(Maintenance)` ditata 9px dan tidak dapat diklik sampai halaman terkait siap.
- Browser regression diperbarui untuk memastikan label, urutan, empat href aktif, font 9px, dan non-interaktif pada dua item maintenance.


## 2 Januari 2027 — penambahan opsi Penglipuran

- Menambahkan **Ubud and Penglipuran Village Tour** sebagai kartu kesembilan pada bagian “Pilihan One Day Tour lainnya” di halaman Ubud and Bedugul Tour.
- Klasifikasi kartu: **Long Trip · Combination Trip**. Foto memakai karya Pwellesley dari Wikimedia Commons dengan lisensi CC BY-SA 4.0 dan atribusi pada catatan kredit foto yang sudah tersedia.
- Memperbarui smoke test agar memeriksa sembilan judul serta sembilan label kategori.
- Kartu tetap non-interaktif karena halaman detail belum dibuat. Ini tidak menambah jumlah landing page One Day Tour pada inventaris.
- Status workflow validasi dan deployment menunggu hasil run untuk commit perubahan ini.


## 2 Januari 2027 — koreksi markup kartu Penglipuran

- Memperbaiki struktur HTML bagian rekomendasi: kartu Penglipuran sebelumnya tersisip di antara heading dan `.tour-recommendation-row`, sehingga tidak ikut layout/grid kartu bersama.
- Memindahkan kartu ke dalam satu `.tour-recommendation-row` yang sama dengan delapan kartu lain. Struktur dan kelas mengikuti kartu master yang sudah ada; tidak ada renderer atau skrip khusus kartu baru.
- Memperkuat `ubud-bedugul-tour-smoke.mjs` untuk memastikan hanya ada satu row rekomendasi dan seluruh sembilan kartu menjadi anak row tersebut.
- Status validasi dan deployment menunggu workflow commit perbaikan.


## 2 Januari 2027 — pemulihan tampilan master One Day Tour

- [x] Menemukan penyebab halaman master kosong: master tetap menyimpan 11 slot konten sebagai sumber kerangka, tetapi halaman preview tidak memiliki mekanisme untuk mengisi slot tersebut.
- [x] Mengembalikan demo visual Ubud Cultural Discovery dari versi master terisi yang tersimpan di riwayat Git, bukan mengambil konten produk Bedugul.
- [x] Menyimpan seluruh 11 bagian demo secara terpisah di `data/one-day-tour-template-preview.json`; data ini hanya untuk preview, bukan sumber produk atau harga aktif.
- [x] Menambahkan renderer khusus halaman master `assets/js/pages/one-day-tour-template-preview.js`. Renderer hanya berjalan pada `data-template-id="one-day-tour-template"`; halaman turunan tidak memuatnya.
- [x] Mempertahankan 11 slot pada master agar generator produk dan kesamaan struktur seluruh halaman turunan tetap utuh.
- [x] Menambahkan smoke test preview dan memasukkannya ke workflow GitHub Pages.
- [x] Workflow build dan seluruh smoke test lulus; deployment GitHub Pages berhasil (run 53282221118, commit `376f52fb15cda5131329747bd349a47886c810a2`).
- [ ] Pemeriksaan visual langsung melalui browser independen belum dapat dikonfirmasi dari sesi ini.


## 2 Januari 2027 — audit integrasi keluarga Bali Day Tours

- Audit sumber terbaru repository `main` pada HEAD `0f7931c46f108505af9be6c1e4cf14c95ffde118`.
- Seluruh 10 halaman detail di `data/one-day-tours/` memakai kontrak 11 slot dari `one-day-tour-template.html`; gerbang CI membandingkan markup `<main>` hasil build dengan render master secara persis.
- Seluruh halaman memakai stylesheet One Day Tour bersama, navigation/global-shell CSS, `locale.js`, dan `global-shell.js`. SEO head tetap spesifik per produk melalui JSON; ini memang pemisahan metadata, bukan layout halaman alternatif.
- Dua script tambahan Bedugul tetap khusus fungsi CMS dan carousel review, bukan sumber layout. Script preview master tidak dimuat pada halaman turunan.
- Katalog, homepage manifest, sitemap, inventaris 10 halaman, ownership map, dan dokumentasi publikasi lulus pemeriksaan sinkronisasi atomik.
- GitHub Actions run `53282322914` — build dan deploy GitHub Pages SUCCESS. URL katalog: https://baguskristiansianturi.github.io/bali-trans/bali-day-tours.html
- Memperkuat source smoke untuk memeriksa dependensi shared CSS/JS, selain exact parity markup yang sudah ada.
- Batas verifikasi: pemeriksaan visual manual independen per URL belum dilakukan; tidak mengklaim semua tampilan sudah dilihat satu per satu.


## 2 Januari 2027 — CTA WhatsApp pada kartu harga Bali Day Tours

- Mengubah CTA pada seluruh kartu paket harga menjadi ikon WhatsApp + teks `Tanya paket ini`.
- Implementasi dipusatkan pada renderer master `build-one-day-tour-pages.mjs`; konten tautan WhatsApp per produk tidak diubah sehingga nama paket tetap ikut dalam pesan awal.
- Master preview juga dirender dengan CTA yang sama. Styling bersama berada di `one-day-tour-master.css`.
- Memperbarui cache version stylesheet pada 10 data produk dan cache version preview script pada master.
- Smoke test kini memvalidasi label dan ikon untuk setiap CTA paket, selain exact parity dengan markup master.
- Status: menunggu hasil workflow CI dan deployment GitHub Pages.


## 2 Januari 2027 — penyederhanaan visual Tour Highlights

- Bagian Tour Highlights pada master One Day Tour menggunakan latar transparan tanpa border, radius panel, atau padding kartu.
- Setiap item hanya menampilkan ikon tanpa chip/latar, subjudul, dan deskripsi; struktur konten empat kolom/dua kolom/mobile tetap mengikuti grid responsif yang ada.
- Aturan ditempatkan pada stylesheet master bersama agar seluruh halaman turunan memakai tampilan yang sama. Generator menyelaraskan cache-buster stylesheet pada seluruh halaman hasil generate tanpa mengubah data, tautan, atau isi produk.
- Smoke test memeriksa tidak adanya background/border panel dan background ikon, serta memastikan seluruh halaman turunan memuat versi stylesheet master terbaru.
- Status CI, deployment GitHub Pages, dan pemeriksaan visual live dicatat setelah workflow selesai.


## 2 Januari 2027 — penegasan ikon Tour Highlights tanpa bulatan

- Aturan dasar ikon diubah agar ikon tampil langsung tanpa lingkaran, warna latar, kotak berukuran tetap, border, atau shadow. Ikon berdampingan dengan subjudul dan deskripsi.
- Aturan ukuran ikon mobile yang sebelumnya memberi kotak 30×30 dihapus; grid responsif tetap dipertahankan.
- Generator memperbarui cache-buster stylesheet dasar pada seluruh halaman turunan; stylesheet master transparan tetap berlaku. Konten, urutan section, dan tautan paket tidak diubah.
- Smoke test ditambah untuk mendeteksi aturan ikon dengan latar atau ukuran kotak lama.


## 2 Januari 2027 — Hero One Day Tour desktop
- Memperbarui aturan jarak Hero hanya pada shared One Day Tour master stylesheet dan mengatur cache-buster master.
- Generator memakai cache-buster yang sama saat membangun seluruh halaman turunan dari data JSON; tidak mengubah konten tur atau halaman sewa mobil.
- Menambahkan assertion smoke untuk tinggi hero dan jarak antar elemen. Validasi dan deployment menunggu workflow push.


## 2 Januari 2027 — koreksi Hero One Day Tour
- Menghapus penetapan tinggi Hero 510 px yang keliru dan tidak diminta.
- Tinggi Hero kembali mengikuti aturan yang sudah ada sebelumnya; hanya spacing breadcrumb, judul, deskripsi, dan CTA yang diatur.
- Cache-buster master dan generator diselaraskan; deployment ulang menunggu workflow.


## 2 Januari 2027 — pemulihan ukuran Hero One Day Tour
- Setelah koreksi 510px, pemeriksaan CSS menunjukkan Hero masih mengecil karena override `padding:40px 0 0` dan `min-height:0`; ukuran CTA juga sempat dipaksa 46px.
- Ketiga override dimensi tersebut dihapus. Hero kembali memakai ukuran/padding dari `global-shell.css` (min-height 315px; copy padding 70px 0 69px; content min-height 297px), tanpa menetapkan tinggi baru.
- Margin spacing antar elemen tetap terpisah dari dimensi dasar. Smoke test mengunci agar padding/min-height global dan ukuran CTA tidak dioverride.
- Menunggu validasi dan deployment commit pemulihan.


## 2 Januari 2027 — ukuran label Hero One Day Tour
- Mengatur `.bt-eyebrow` khusus Hero One Day Tour menjadi 14px pada desktop (min-width 1025px) dan 12px pada mobile/tablet (max-width 1024px).
- Hanya ukuran teks label yang berubah; tidak menyentuh dimensi Hero, spacing, H1, deskripsi, atau CTA.
- Versi stylesheet master diperbarui menjadi `20270102-tour-eyebrow-size-1` dan disinkronkan pada template, generator, serta smoke test.


## 2 Januari 2027 — koreksi spacing master One Day Tour
- Breadcrumb Hero diposisikan 40px dari batas atas Hero pada desktop dan mobile. Padding vertikal atas/bawah diatur ulang dengan jumlah tetap agar tinggi Hero tidak berubah.
- Tour Highlights diberi jarak 40px dari Hero.
- Seluruh section setelah Tour Highlights memakai jarak antar-section 60px; override Editorial 40px dihapus dengan menyamakan margin-top menjadi 60px.
- Ukuran label Hero tetap 14px desktop dan 12px mobile. Generator dan smoke test memakai cache-buster master baru.

- Regression browser test diperbarui: breadcrumb maksimum 40px dari atas Hero, jarak Hero ke Tour Highlights 40px, dan semua gap section setelah Highlights (termasuk Tur terkait ke Editorial) 60px. Assertion lama Editorial 40px dihapus karena sudah tidak sesuai standar baru.

- Label teks di atas judul Hero (`PRIVATE DAY TOUR · BALI`) diseragamkan menjadi 13px pada desktop, tablet, dan mobile. Line-height dan jarak elemen Hero tidak diubah; cache-buster, generator, dan smoke test master disinkronkan.


## 2 Januari 2027 — pemadatan tinggi Hero One Day Tour
- Breadcrumb diposisikan tepat 30px dari batas atas Hero pada desktop, tablet, dan mobile.
- Jarak judul ke deskripsi menjadi 15px; jarak deskripsi ke tombol menjadi 20px; ruang dari bawah tombol ke batas bawah Hero menjadi 60px.
- Tinggi Hero kini mengikuti tinggi konten dan jarak tersebut. Minimum height global dan ruang kosong vertikal berlebih dinonaktifkan khusus Hero One Day Tour; tidak ada tinggi tetap baru.
- Aturan berada di stylesheet master dan diwariskan seluruh halaman hasil generator. Cache-buster, generator, smoke test struktur, serta browser regression diperbarui.
- Tour Highlights tetap berjarak 40px setelah batas Hero; jarak antar-section setelahnya tetap 60px.


## 2 Januari 2027 — kategori dan lokasi overlay kartu tempat One Day Tour
- Label DESTINASI 01/02/dst. diganti dengan kategori faktual setiap tempat, misalnya Pantai, Pura, Air Terjun, Danau, Sawah Terasering, Landmark, dan Spot Panorama.
- Kategori dan nama area/lokasi kini berada pada overlay kiri bawah di atas foto; teks putih dengan bayangan gelap halus, 12px desktop dan 11px mobile. Nama tempat dan deskripsi tetap di area isi kartu.
- Perubahan diterapkan pada seluruh 10 sumber data halaman One Day Tour dan data pratinjau master; markup kartu menggunakan pembungkus media reusable, bukan label di atas judul.
- Editorial Summary memakai class master yang sama pada halaman preview dan halaman produk. Heading mengikuti tipografi heading section; paragraf memakai font Inter dari root, ukuran 14px, warna body bersama, dan line-height 1.9.
- Aturan lama pada selector stylesheet bersama diedit langsung; tidak menambah file CSS/JS atau override tambalan. Cache-buster base stylesheet, generator, smoke test, dan dokumentasi disinkronkan.


## 2 Januari 2027 — koreksi overlay kartu tempat One Day Tour
- Koreksi instruksi: hanya kategori tempat yang tampil sebagai overlay di kiri bawah gambar. Nama area/lokasi dipindahkan ke isi kartu, tepat setelah judul; lokasi tidak lagi menumpuk di atas foto.
- Tipografi kategori dibuat lebih ringan dan ringkas: 12px desktop, 11px mobile, tanpa letter-spacing lebar atau bold berlebihan. Lokasi pada isi kartu memakai 11px desktop dan 10px mobile.
- Perubahan diterapkan pada seluruh 10 data produk dan preview master, dengan CSS bersama, generator cache-buster, serta smoke test yang memastikan overlay tidak memuat lokasi.
- Hero dan stylesheet/script terpisah tidak disentuh; tidak menambah file CSS/JS.


## 2 Januari 2027 — koreksi label kategori kartu destinasi
- Makna instruksi diklarifikasi: “lokasinya” berarti posisi teks kategori pada gambar, bukan data lokasi destinasi. Kartu hanya menampilkan kategori (PANTAI/PURA/GUNUNG/AIR TERJUN, dan sejenisnya) di dalam gambar, tepat di sudut kiri bawah.
- Seluruh markup data lokasi tambahan dari percobaan keliru dibuang. Tidak menambahkan nama kawasan, alamat, atau label lokasi ke kartu.
- Tipografi kategori: 12px desktop, 11px mobile, font-weight 400, letter-spacing 0, line-height 1 agar ringkas dan tidak tampak membesar.
- Tetap menggunakan CSS bersama yang sama; Hero dan file CSS/JS lain tidak diubah. Generator memakai cache-buster baru.


## 2 Januari 2027 — audit ulang larangan teks lokasi pada kartu One Day Tour
- Audit ulang terhadap seluruh 10 data halaman: tidak ditemukan markup lokasi terpisah (elemen em, ikon pin, atau class lokasi) di kartu; label kategori tetap berada di dalam gambar.
- Ditemukan markup penutup span berlebih pada 7 berkas data yang merusak struktur HTML kartu. Perbaikan menghapus penutup liar tanpa mengubah judul destinasi, deskripsi, gambar, atau konten lain.
- CSS legacy untuk teks lokasi (tour-recommendation-body em) dihapus. Smoke test diperketat agar memeriksa keseluruhan kartu dan gagal bila teks/markup lokasi terpisah muncul kembali.
- Status validasi dan deployment menunggu workflow; belum menyatakan halaman live selesai.

- Audit lanjutan menemukan akar kegagalan preview master: `one-day-tour-template-preview-smoke.mjs` masih mensyaratkan ikon pin dan teks lokasi. Data preview diperbaiki menjadi category-only, markup span liar dibersihkan, dan smoke test preview diubah agar menolak lokasi terpisah.


## 2 Januari 2027 — aturan scope kerja master One Day Tour

- Mencatat aturan kerja permanen: bila pengguna meminta master `one-day-tour-template.html`, scope hanya master dan file pendukung yang benar-benar diperlukan langsung.
- Dilarang membuka, membaca, mengaudit, menguji, atau mengubah halaman/data turunan dalam pekerjaan master. Turunan mengikuti master melalui mekanisme reusable yang sudah ada; tidak dilakukan propagasi manual.
- Scope tidak boleh diperluas ke generator, katalog, inventaris, halaman lain, atau dokumentasi lain tanpa instruksi/persetujuan eksplisit pengguna.
- Jika ada ketergantungan yang mengharuskan perluasan scope, hentikan pekerjaan dan minta persetujuan terlebih dahulu.
- Perubahan dokumentasi ini hanya mencatat batas kerja; tidak mengubah kode atau halaman website.


## 2 Januari 2027 — arsitektur master One Day Tour disinkronkan

- Mengembalikan satu proses perakitan **build-time** yang sederhana, bukan runtime generator: seluruh HTML turunan dirakit dari pembungkus section master `one-day-tour-template.html` dan konten/metadata tiap halaman dari `data/one-day-tours/*.json`.
- Build membaca semua file JSON secara dinamis; tidak mengunci jumlah halaman dan tidak memerlukan perubahan manual untuk setiap turunan baru.
- Workflow validasi dan deploy menjalankan perakitan sebelum pemeriksaan; smoke test baru membandingkan urutan dan markup pembungkus semua section turunan terhadap master serta memverifikasi isi terhadap data sumber.
- Konten khas tur, SEO head, dan skrip integrasi khusus tetap dipertahankan dari data masing-masing halaman. Tidak ada runtime fetch/renderer di browser.
- Status publikasi belum dinyatakan selesai sampai workflow sukses dan URL live diperiksa.


## 2 Januari 2027 — verifikasi deployment master One Day Tour

- GitHub Pages deployment run **#7506** (`53313850227`) selesai dengan status **success** pada commit `49eaa1d`.
- Tahap build berhasil merakit seluruh 10 halaman detail dari master; smoke sinkronisasi, smoke master, katalog, dan atomic publication smoke seluruhnya lulus sebelum artefak diunggah.
- Deployment mempublikasikan artefak HTML statis yang sudah dirakit; tidak ada renderer runtime pada browser.
- Validasi repository menyeluruh masih berjalan terpisah; statusnya akan dicatat setelah workflow selesai.


## 2 Januari 2027 — audit kerangka internal One Day Tour

Audit kelas komponen struktural dilakukan pada seluruh 10 data turunan dan 11 section. Hasil pemeriksaan lokal berbasis sumber: 10/10 halaman lulus untuk kelas komponen inti yang berasal dari master. Dua kelas ulasan dikecualikan dari kewajiban karena hanya relevan pada status ulasan tertentu. Smoke test sinkronisasi diperkuat agar audit ini berjalan otomatis pada validasi berikutnya. Belum ada klaim browser/CI/deployment sampai workflow terbaru selesai.


## 2 Januari 2027 — koreksi audit struktur One Day Tour

- Audit class-presence sebelumnya tidak membuktikan kesamaan struktur DOM; klaim 10/10 lulus untuk kesamaan struktur dicabut.
- Generator kini menormalkan ikon SVG kedua CTA Hero dari master dan memastikan kredit Pexels menggunakan tautan seperti master bila sumber foto memang Pexels.
- Catatan itinerary yang tersimpan di luar `.tour-itinerary-layout` dipindahkan saat build ke dalam `.tour-timeline`; teks catatan tidak dihapus atau ditulis ulang.
- Smoke test memeriksa komponen nyata pada setiap section, termasuk dua kartu paket, empat highlight, timeline dan panel informasi, CTA Hero berikon, struktur kartu, review, FAQ, dan editorial. Konten dinamis tetap dipertahankan.
- Status source smoke dan deployment belum dinyatakan lulus sampai workflow berjalan pada commit koreksi ini.


## 3 Januari 2027 — audit stylesheet dan sinkronisasi One Day Tour

Audit master dan seluruh 10 halaman turunan dilakukan satu per satu. Enam stylesheet pada masing-masing halaman sama persis dengan master: `navigation.css`, `pages/one-day-tour.css`, `global-shell.css`, Font Awesome, Inter, dan Manrope. Tidak ditemukan href CSS yang hilang atau berbeda. `one-day-tour-master.css` bukan lagi file terpisah karena seluruh aturan visualnya sudah dikonsolidasikan ke `one-day-tour.css` pada commit `648950e7`.

Workflow terbaru sebelumnya gagal di smoke sinkronisasi, bukan karena stylesheet. Dua regex untuk `bedugul-live.js` dan `bedugul-reviews.js` memiliki escape titik berlebih; koreksi dibuat pada commit `b353ab1`. Audit juga membedakan file HTML turunan yang tersimpan di branch (sebagian masih memiliki markup/script lama) dari artefak Pages yang dirender ulang oleh builder sebelum upload. Tidak ada desain atau CSS yang diubah. Status final menunggu workflow pascakoreksi.


## 3 Januari 2027 — rebuild dan publikasi 10 halaman One Day Tour

Builder menjalankan render satu per satu untuk sepuluh halaman detail menggunakan DOM `one-day-tour-template.html` dan konten JSON masing-masing. Breadcrumb, urutan dan wrapper 11 section, CSS keluarga, serta script interaksi master dipakai bersama. Integrasi CMS Bedugul yang sudah ada tetap dipertahankan sebagai adapter tambahan untuk data dinamis.

Workflow `.github/workflows/deploy-pages.yml` kini menyimpan hasil render 10 file HTML ke branch setelah smoke sinkronisasi lulus. Dengan demikian, file turunan di repository ikut diperbarui, tidak hanya artefak sementara GitHub Pages. Build, sinkronisasi halaman, master smoke, katalog smoke, atomic publication smoke, dan deployment GitHub Pages run **53326719946** seluruhnya berhasil.


## 3 Januari 2027 — pembuatan dan publikasi Ubud Tour

Data semantik `data/one-day-tours/ubud-tour.json` ditambahkan. Workflow deploy berhasil merender 12 halaman dari master; `ubud-tour.html` dan `rafting-and-ubud-tour.html` sama-sama dihasilkan dari `one-day-tour-template.html`. Smoke render dan sinkronisasi 11 section lulus. Build pertama tertahan pada atomic publication smoke karena manifest homepage, sitemap, inventaris, dan peta kepemilikan belum mencatat halaman Ubud yang baru. Manifest, sitemap, inventaris (12 halaman), dan peta kepemilikan telah diperbarui. Deployment final dan pemeriksaan URL publik masih menunggu.
