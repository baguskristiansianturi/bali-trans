# One Day Tour — Kontrak Arsitektur Master

Status: kontrak aktif untuk seluruh halaman detail One Day Tour.
Master markup: one-day-tour-template.html
Stylesheet keluarga: assets/css/pages/one-day-tour.css
Renderer: scripts/one-day-tour-renderer.mjs
Generator: scripts/build-one-day-tour-pages.mjs
Data produk: data/one-day-tours/*.json, schema_version 3

## 1. Urutan section wajib

Setiap halaman detail harus memiliki tepat 11 elemen section dengan urutan persis berikut:

| Urutan | Section | ID | Wrapper utama |
|---:|---|---|---|
| 1 | Hero | hero | .bt-hero.one-day-tour-hero |
| 2 | Tour Highlights | tour-highlights | .tour-benefits |
| 3 | Tour Overview | tour-overview | .tour-description-section |
| 4 | Featured Destinations | featured-destinations | .tour-places-section |
| 5 | Tour Itinerary | tour-itinerary | .tour-itinerary-section |
| 6 | Tour Packages | tour-packages | #tour-pricing |
| 7 | Why Choose This Tour | why-choose-this-tour | .tour-why-faq-section |
| 8 | Customer Reviews | customer-reviews | .tour-reviews-section |
| 9 | Closing CTA | closing-cta | .tour-final-cta |
| 10 | Related One Day Tours | related-one-day-tours | .tour-related-section |
| 11 | Editorial Summary | editorial-summary | .tour-editorial-section |

FAQ adalah komponen .tour-faq-panel di dalam section Why Choose This Tour. FAQ bukan section ke-12 dan tidak boleh memiliki data-template-section sendiri.

## 2. Kepemilikan desain — master adalah satu-satunya sumber

one-day-tour-template.html memiliki markup struktur seluruh section dan semua komponen visual yang dipakai turunannya. Hal ini mencakup tag HTML, wrapper, urutan anak, class, ID, data/ARIA attributes, komponen berulang yang menjadi prototype, ikon SVG/Font Awesome, label CTA, ikon dekoratif, serta elemen interaksi.

assets/css/pages/one-day-tour.css adalah satu-satunya stylesheet desain lokal keluarga One Day Tour. Semua warna, font, skala tipografi, ukuran ikon, border, radius, shadow, grid, spacing, breakpoint, hover/focus/active/disabled state, dan perilaku responsif untuk komponen lokal ditentukan di sana.

Setiap perubahan desain/kerangka komponen dilakukan satu kali pada master dan stylesheet keluarga. Jangan membuat salinan markup, stylesheet, class khusus produk, inline style, selector khusus Bedugul/Lovina/Nusa Penida, atau override yang ditempelkan setelah CSS utama.

Render halaman turunan harus berasal dari DOM master. Renderer hanya mengisi nilai teks/atribut dan mengkloning node prototype yang memang sudah ada pada master untuk daftar berulang. Renderer tidak boleh membuat struktur komponen visual tandingan.

## 3. Shell global dan interaksi bersama

Navbar, menu, locale, sticky header, dan footer tetap dimiliki shared shell global: assets/js/global-shell.js dan assets/css/global-shell.css. Halaman detail One Day Tour memanggil shared shell yang sama; halaman turunan tidak membuat shell sendiri.

Carousel/review interaction keluarga dimuat dari assets/js/pages/one-day-tour-interactions.js dan dipanggil dari master. Interaksi bersama harus bekerja dengan komponen master, bukan membangun ulang markup.

Integrasi CMS Bedugul adalah satu-satunya page integration saat ini. Referensinya dinyatakan di integrations pada data Bedugul. Script CMS boleh mengubah nilai data produk, tetapi saat perlu mengganti daftar komponen harus cloneNode dari prototype DOM yang ada pada master. Script itu tidak boleh membuat tag, class, icon, warna, atau layout alternatif. Jangan memasang bedugul-reviews.js terpisah.

## 4. Kontrak data produk

Setiap file JSON menggunakan schema_version 3 dan menyimpan field source_page, seo, catalog, content, serta integrations.

content berisi data semantik: teks, judul, deskripsi, gambar dan alt, breadcrumbs, daftar destinasi, titik itinerary, catatan, informasi perjalanan, pilihan paket dan inklusi, alasan memilih tur, FAQ, review, CTA, dan rekomendasi tur.

JSON tidak boleh menyimpan HTML, tag, wrapper, class, style, selector CSS, inline SVG, markup ikon, atau class glyph Font Awesome. Node ikon dan class glyph-nya tetap berasal dari prototype master. JSON hanya membawa konten produk.

seo memuat nilai metadata per produk (title, description, canonical, Open Graph, Twitter, JSON-LD). Elemen metadata dan slot struktur dokumen dimiliki master; data hanya mengisi nilainya.

catalog memuat nilai untuk halaman katalog, bukan markup detail. integrations hanya berisi script integrasi yang disetujui dan diperlukan oleh produk; saat ini hanya Bedugul CMS adapter.

Perbedaan yang diperbolehkan antar halaman adalah jumlah dan isi item data, bukan jenis tag, struktur wrapper, class, ikon visual, layout, style, atau urutan 11 section.

## 5. Alur build

scripts/build-one-day-tour-pages.mjs membaca master dan setiap JSON produk, lalu memanggil scripts/one-day-tour-renderer.mjs. Renderer mem-parse master, mengisi data SEO/konten, mengkloning prototype master untuk setiap item data, dan menyerialisasi dokumen menjadi HTML statis.

Setiap hasil build harus deterministik: render master + satu JSON harus menghasilkan HTML yang identik pada build berikutnya. HTML turunan adalah artefak build, bukan tempat mengedit desain atau konten secara manual.

## 6. Gerbang kualitas wajib

1. one-day-tour-master-smoke.mjs memeriksa urutan tepat 11 section, FAQ berada di dalam Why Choose, satu stylesheet keluarga, shell global, dan tidak ada inline style.
2. one-day-tour-page-sync-smoke.mjs memeriksa 10 record schema v3, tidak ada markup/class/icon/style dalam JSON, dan setiap file turunan identik dengan render master + datanya.
3. Semua browser smoke One Day Tour harus lulus pada viewport yang ditentukan (320, 390, 768, dan 1280 px; beberapa halaman juga menguji 360 px).
4. Perubahan hanya dinyatakan selesai setelah deployment GitHub Pages sukses dan workflow validasi halaman One Day Tour lulus.
5. Saat menambah produk, cukup tambah record JSON dan data katalog. Saat mengubah desain, edit master/CSS satu kali dan build ulang seluruh turunan.

Aturan lama yang menyebut 12 section, FAQ sebagai section tersendiri, raw HTML di JSON, Bedugul sebagai master, atau stylesheet terpisah bukan aturan aktif.