# Master Template — One Day Tour

**Status:** Satu master aktif; sepuluh halaman produk dibangun dari data JSON saat build. Validasi renderer dan deployment GitHub Pages berhasil.  
**Halaman master:** `one-day-tour-template.html`  
**Contoh halaman turunan:** `bedugul-tour.html` (konten produk, bukan acuan desain/master)  
**Template shell:** [Master Shell Contract](./02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md)

## 1. Batas tanggung jawab

- Navbar, secondary navigation, mega menu, mobile menu, sticky behavior, locale, dan footer hanya dimiliki `assets/js/global-shell.js` + `assets/css/global-shell.css`.
- Hero memakai komponen homepage yang sama dari `global-shell.css`; halaman tur hanya mengisi slot konten dan CTA.
- CSS halaman hanya mengatur isi One Day Tour di luar kerangka global dan elemen khusus di dalam hero (breadcrumb, foto kredit, serta tampilan dua CTA).
- JS halaman hanya menangani data produk/CMS dan konten One Day Tour. Tidak boleh menginisialisasi navbar/footer atau membuat ulang hero.

## 2. Kontrak markup hero

Urutan elemen di dalam `.bt-hero-content`:
1. Breadcrumb `.tour-breadcrumb`.
2. Label master `.bt-eyebrow`.
3. Satu H1 dengan ID `tour-title`.
4. Ringkasan sebagai paragraf anak langsung `.bt-hero-content > p` agar kontrak CMS stabil.
5. Dua CTA dalam `.one-day-tour-hero-actions`.

Struktur shell harus tetap:
- `.bt-hero` sebagai section full-bleed.
- `.bt-hero-bg` untuk gambar background.
- `.bt-wrap.bt-hero-copy` sebagai container master yang mengikuti lebar navbar/footer.
- `.bt-hero-content` sebagai slot isi master.

Jangan menambahkan aturan CSS halaman untuk `.bt-hero`, `.bt-hero-bg`, `.bt-hero-copy`, atau `.bt-hero-content`. Jangan menggunakan `overflow:hidden/auto/scroll` pada root `html/body`; clipping horizontal sudah diatur oleh global shell.

## 3. Kontrak CSS dan JavaScript

CSS yang dimuat halaman:
- `assets/css/base.css` untuk fondasi dasar.
- `assets/css/navigation.css` hanya untuk ukuran minimum opsi locale yang dipakai header bersama.
- `assets/css/global-shell.css` untuk seluruh navbar, sticky behavior, hero master, dan footer.
- `assets/css/pages/one-day-tour.css` untuk layout dan komponen bersama seluruh keluarga One Day Tour yang scoped di `.one-day-tour-page`.
- Seluruh aturan visual keluarga, termasuk palet editorial, hero, itinerary, paket, Why/FAQ, dan review, berada di `assets/css/pages/one-day-tour.css`. Tidak ada stylesheet override kedua.

`assets/css/styles.css` tidak boleh dimuat pada template ini karena merupakan entry point gabungan dengan aturan lama halaman Dolphin dan homepage yang tidak diperlukan. `footer.css` juga tidak diperlukan; footer modern sepenuhnya dimiliki global shell.

JavaScript yang dipakai:
- `global-shell.js`: satu-satunya pemilik navbar/footer dan interaksinya.
- `locale.js`: terjemahan halaman dan dukungan bahasa.
- `one-day-tour-template-preview.js`: memuat data contoh hanya pada halaman master preview; tidak dimuat pada halaman produk.\n- `bedugul-live.js` dan `bedugul-reviews.js`: integrasi CMS/live dan navigasi review yang khusus untuk halaman turunan Bedugul; bukan dependensi layout bersama dan tidak boleh dimuat ke semua tur.

CMS hero harus memperbarui `#tour-title`, `.tour-breadcrumb [aria-current="page"]`, `.bt-hero-content > p`, dan gambar `.bt-hero-bg`. Jangan menyisakan selector lama `.dolphin-*`, `.tour-hero-content`, `.tour-hero-subtitle`, atau `.tour-hero-facts` yang tidak ada pada markup master.

## 4. Aturan reuse untuk halaman One Day Tour berikutnya

- Duplikasi struktur halaman ini sebagai titik awal, bukan membuat hero/navbar baru.
- Pertahankan urutan dan nama kelas generik `.one-day-tour-page` dan `.tour-*`.
- Ganti data spesifik produk: slug CMS, title, breadcrumb, label, ringkasan, foto, CTA, itinerary, harga, inclusions/exclusions, FAQ, serta SEO metadata.
- ID section harus generik dan konsisten; tautan CTA itinerary harus mengarah ke ID itinerary halaman yang sama.
- Tambahkan variasi desain hanya setelah ada kebutuhan yang jelas dan melalui komponen/template bersama, bukan override per halaman.
- Setiap halaman tur baru harus lolos regression shell dan hero pada 320, 390, 768, serta 1280px, tes sticky setelah scroll nyata, dan tes pemuatan data CMS.

## 5. Kriteria bersih dan selesai

- Tidak memuat `styles.css` atau CSS gabungan halaman lain.
- Tidak ada selector `.dolphin-*` dalam HTML, CSS, atau JS template.
- Tidak ada aturan page CSS yang menargetkan komponen master `.bt-hero*` atau navbar/footer bersama.
- Tidak ada CSS inline untuk layout halaman; preview banner memakai class CSS.
- Tidak ada class CSS yang tak terpakai kecuali kelas yang dibuat dinamis oleh CMS/JS atau state/pseudo-class.
- Browser test membuktikan ukuran/alignment hero sama dengan homepage, geometri navbar sama, sticky header tetap di top viewport setelah scroll, mobile menu berfungsi, dan CMS benar-benar mengubah heading/ringkasan/gambar hero.

## 6. Status verifikasi penerapan awal

- Browser smoke responsif dijalankan pada seluruh halaman produk di 320, 390, 768, dan 1280px.
- Geometri navbar dan hero sama dengan homepage; sticky diuji setelah scroll nyata.
- Fixture CMS berhasil mengubah H1, ringkasan, dan gambar hero.
- Deployment Pages berhasil pada commit `1a9eda6d41fc567758e92c139c4d55b0b4c55e78`.
- Kegagalan suite penuh yang tersisa berada pada regression shared-shell `about-us.html`, bukan kegagalan arsitektur master One Day Tour.


## Komponen visual tambahan — CTA, atribusi, dan kartu rekomendasi

- CTA hero memakai ikon SVG inline (bukan icon font eksternal) dan harus memiliki satu ikon yang terlihat pada masing-masing tombol.
- Atribusi foto hero diletakkan absolut di dalam hero agar tidak mengubah aliran/flex isi hero. Jika sumber menyediakan tautan, nama penyedia ditautkan.
- `.tour-recommendation-row` dan `.tour-recommendation-card` harus memiliki styling eksplisit dalam stylesheet template; jangan bergantung pada stylesheet legacy; gunakan stylesheet keluarga One Day Tour.
- Desktop/tablet memakai grid tiga kolom; mobile memakai kartu horizontal dengan gambar dan konten berdampingan. Gambar harus memiliki tinggi/minimum tinggi terdefinisi dan body kartu memakai flex-column.
- Hero background wajib selebar viewport; container copy tetap mengikuti `.bt-wrap` master.


## Ritme vertikal One Day Tour

- Antar-section konten menggunakan jarak vertikal 60px pada desktop, tablet, dan mobile; jangan menurunkan spacing melalui media query.
- Section CTA dan rekomendasi mengikuti ritme 60px yang sama.
- Pada halaman yang memakai shared footer, batas atas footer berjarak 60px dari bagian paling bawah kartu/section terakhir.
- Browser regression harus mengukur jarak aktual antar pasangan section dan jarak section terakhir ke footer pada 320/390/768/1280px.


## Booking flow Bedugul — implementasi awal

- Hero CTA untuk Bedugul mengarah ke `bedugul-booking.html`; perlakukan alur ini sebagai integrasi khusus produk Bedugul; jangan menjadikannya acuan layout atau master halaman lain.
- Form mengumpulkan negara, kota, nama lengkap, WhatsApp, tanggal tour, pilihan Regular/Inclusive, dan jumlah kendaraan/orang sesuai unit harga.
- Harga tidak ditulis statis di UI; baca rate katalog CMS dan hitung total berdasarkan unit `per_vehicle` atau `per_person`.
- Tahap review menampilkan ringkasan dan hanya metode Bayar nanti di hari tour yang aktif. Metode online tetap terkunci sampai integrasi pembayaran siap.
- Status konfirmasi UI tidak boleh dinyatakan sebagai reservasi berhasil sebelum backend menyimpan booking dan mengembalikan referensi/status.

- Browser smoke awal form Bedugul lulus pada 390px dan 1280px, termasuk kedua jenis tarif, total otomatis, review, opsi bayar nanti, metode terkunci, dan layar ringkasan konfirmasi. Full repository validation memiliki kegagalan terpisah pada regression navbar `about-us.html`.


## Koreksi arsitektur aktif — 2 Januari 2027

`one-day-tour-template.html` adalah satu-satunya sumber markup kerangka dan wrapper 11 section tingkat atas. Konten spesifik setiap produk berada di `data/one-day-tours/*.json`; `scripts/build-one-day-tour-pages.mjs` mengisi slot konten master dan menghasilkan sepuluh HTML produk saat build/deploy. File HTML produk tidak lagi menjadi sumber markup atau master. `bedugul-tour.html` hanya nama output untuk produk Bedugul, setara dengan sembilan produk lain. FAQ tetap menjadi subbagian Why Choose. Stylesheet keluarga adalah `assets/css/pages/one-day-tour.css`; tidak ada lagi stylesheet Bedugul yang menjadi sumber desain keluarga.


## Ketentuan sumber tunggal yang berlaku

- Bedugul adalah halaman turunan One Day Tour dan wajib mengikuti struktur serta stylesheet bersama. Konten dan integrasi khusus Bedugul boleh menjadi referensi data/fungsi produk, tetapi tidak boleh menjadi stylesheet atau layout terpisah untuk keluarga.
- Perubahan markup/wrapper/urutan section dilakukan hanya di `one-day-tour-template.html` dan otomatis masuk ke seluruh sepuluh output melalui renderer.
- Data tiap produk diedit pada JSON masing-masing di `data/one-day-tours/`; bukan dengan mengedit output HTML hasil build.
