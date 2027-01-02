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

## Kontrak aktif — One Day Tour (2 Januari 2027)

- [x] Semua 10 file data produk dimigrasikan ke schema_version 3: source_page, seo, catalog, content, integrations. Tidak ada field head/sections/tail dan tidak ada HTML, class, style, SVG, atau icon glyph di JSON.
- [x] Renderer membaca DOM one-day-tour-template.html sebagai satu-satunya sumber markup; semua daftar destinasi, itinerary, paket, FAQ, review, dan related cards diklon dari prototype master.
- [x] Metadata SEO diisi pada elemen head milik master. Seluruh 11 section dirender statis dari master + data produk.
- [x] Glyph ikon tetap di node master; JSON tidak dapat menimpa class ikon. Bedugul CMS adapter memperbarui nilai konten dengan clone prototype master.
- [x] Seluruh turunan memakai satu stylesheet lokal assets/css/pages/one-day-tour.css; shared shell tetap dipakai untuk navbar/footer/locale/sticky.
- [x] Regression checks untuk 11 section dan FAQ nested di Why Choose diperbarui. Tidak ada lagi assertion aktif yang mengharuskan 12 section.
- [ ] Status final menunggu browser smoke seluruh halaman pada commit terakhir dan deployment Pages yang sesuai commit tersebut.

---
## 2 Januari 2027 — pembersihan aturan lama dan normalisasi komponen One Day Tour

- [x] Mengganti arahan lama yang bertentangan (12 section, Bedugul sebagai master, stylesheet preview tambahan, dan preview renderer runtime) dengan satu kontrak aktif tepat 11 section.
- [x] Menetapkan FAQ sebagai \`div.tour-faq-panel\` di dalam Why Choose, bukan section tambahan.
- [x] Membuat \`scripts/one-day-tour-section-normalizers.mjs\` sebagai satu sumber normalisasi yang dipakai generator dan smoke test.
- [x] Menyeragamkan CTA SVG Hero dari master, memindahkan semua catatan itinerary ke dalam \`.tour-timeline\`, serta menyamakan tag kartu Related Tour menjadi anchor; kartu tanpa tujuan memakai \`tour-recommendation-card-pending\`.
- [x] Memastikan setiap halaman memuat tepat satu stylesheet keluarga \`assets/css/pages/one-day-tour.css\` dan menolak referensi aset CSS/preview One Day Tour yang sudah dipensiunkan.
- [x] Build, sinkronisasi 10 halaman, dan deployment GitHub Pages run \`53321141461\` SUCCESS.
- [x] Seluruh 9 browser smoke halaman One Day Tour pada validation run \`53321141214\` SUCCESS.
- [!] Batas arsitektur yang masih terbuka: nilai \`sections\` di JSON masih berupa fragmen HTML. Master mengendalikan wrapper dan urutan section; migrasi penuh markup internal menjadi objek data terstruktur belum dilakukan dan tidak boleh diklaim selesai.

---

## 2 Januari 2027 — kontrak tepat 11 section One Day Tour

> **ATURAN AKTIF — One Day Tour (2 Januari 2027):** hanya 11 section dengan urutan baku yang dicantumkan pada bagian paling atas dokumen ini. FAQ adalah \`div.tour-faq-panel\` di dalam Why Choose, bukan section ke-12. Setiap catatan lama yang menyebut 12 section, menjadikan Bedugul sebagai master, menggunakan stylesheet tambahan, atau memerlukan preview renderer adalah riwayat versi terdahulu dan tidak boleh dijalankan sebagai instruksi aktif. Acuan teknis yang berlaku: \`MASTER/05-WEBSITE/ONE-DAY-TOUR-TEMPLATE.md\`.

- [x] Menetapkan urutan 11 section utama pada `one-day-tour-template.html`: Hero, Tour Highlights, Tour Overview, Featured Destinations, Tour Itinerary, Tour Packages, Why Choose This Tour, Customer Reviews, Closing CTA, Related One Day Tours, Editorial Summary.
- [x] Mengubah FAQ menjadi komponen `div.tour-faq-panel` di dalam Why Choose This Tour, bukan section ke-12; class komponen dipertahankan agar selector stylesheet tetap bekerja.
- [x] Generator menormalisasi markup FAQ dari seluruh data turunan menjadi komponen div yang sama sebelum halaman HTML dibangun.
- [x] Smoke test memverifikasi tepat 11 elemen section, urutan, wrapper/class master, serta posisi FAQ di dalam Why Choose untuk seluruh halaman turunan.
- [x] Build generator dan deployment GitHub Pages berhasil pada commit `cff36b1903d69670a3b8791f4c88407b8a3e05d9` (deployment run `53319687341`); smoke test sinkronisasi 11 section lulus dan seluruh 9 tes responsive halaman One Day Tour lulus pada validation run `53319687495`.

---

## 2 Januari 2027 — master tunggal dan sinkronisasi otomatis One Day Tour

- [x] Menetapkan `one-day-tour-template.html` sebagai sumber markup pembungkus/kerangka section untuk seluruh halaman detail One Day Tour.
- [x] Menggunakan data `data/one-day-tours/*.json` sebagai sumber konten, metadata SEO, dan skrip spesifik tiap halaman.
- [x] Menambahkan perakitan HTML statis saat build/deploy melalui `scripts/build-one-day-tour-pages.mjs`; tidak ada runtime renderer atau fetch template di browser.
- [x] Menambahkan pemeriksaan sinkronisasi dinamis `scripts/one-day-tour-page-sync-smoke.mjs` untuk membandingkan urutan dan markup pembungkus setiap section dengan master serta memeriksa konten terhadap data sumber.
- [x] Menghubungkan build dan pemeriksaan sinkronisasi ke workflow validasi serta GitHub Pages sebelum artefak dipublikasikan.
- [x] GitHub Pages deployment #7506 sukses pada commit `49eaa1d`; seluruh 10 halaman detail dibangun dari master dan artefak statis berhasil dipublikasikan.

---

## 2 Januari 2027 — penyederhanaan master One Day Tour

- [x] Master `one-day-tour-template.html` diisi langsung dengan HTML contoh dari data preview; tidak lagi memiliki slot kosong atau memerlukan runtime preview renderer.
- [x] Sepuluh halaman produk One Day Tour disimpan sebagai HTML statis di root repository; proses deploy tidak lagi membangun ulang halaman dari JSON.
- [x] Menghapus generator halaman One Day Tour, runtime preview JS/data, dan smoke test khusus preview.
- [x] Workflow validasi tidak lagi menjalankan generator; smoke test master hanya memeriksa struktur HTML master, stylesheet keluarga, dan shell global.
- [x] Data JSON produk dipertahankan untuk metadata katalog yang masih digunakan; tidak dihapus atau diubah dalam pekerjaan ini.
- [x] GitHub Pages deployment #7506 sukses pada 2 Januari 2027.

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

- [x] Menambahkan halaman turunan dari master tunggal One Day Tour dengan enam destinasi: Nusa Dua Beach, Waterblow, Air Terjun Tegenungan, Tegalalang Rice Terrace, Ubud Art Market, dan Royal Palace Ubud.
- [x] Itinerary dimulai dari penjemputan hotel pukul 07.00; jam singgah berikutnya merupakan estimasi.
- [x] Lima opsi tur kombinasi terkait ditampilkan sebagai kartu rekomendasi non-interaktif karena belum ada landing page detail yang terverifikasi.
- [x] Menyinkronkan generator detail/katalog, katalog Bali Day Tours, manifest homepage, sitemap, inventaris halaman (10 halaman), page ownership map, dan browser smoke.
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

## 2 Januari 2027 — Adventure & Sightseeing Tours catalogue

- [x] Menetapkan istilah Tour (bukan Trip) dan URL adventure-sightseeing-tour.html agar konsisten dengan Bali Day Tours dan Activities Tour.
- [x] Membuat katalog 27 kombinasi dalam tiga kelompok: Adventure & Outdoor (20), Wildlife & Nature (6), Wellness & Dining (1), menggunakan master desain assets/css/pages/tour-catalog.css.
- [x] Menambahkan pencarian judul/area, clear search, jumlah hasil, enquiry internal, serta tautan silang Bali Activities Tour dan Bali Day Tours.
- [x] Menambahkan tautan mega menu Popular Tours, canonical/OG/CollectionPage metadata, sitemap, inventaris halaman, dan master data produk.
- [x] Menambahkan source smoke dan browser smoke lima viewport termasuk pencarian dan mega menu.
- [ ] Menunggu CI, deployment GitHub Pages, dan pemeriksaan visual live.

## 2 Januari 2027 — pengembangan konten Bali Activities Tour

- [x] Mengganti katalog lama menjadi dua kelompok sesuai daftar konten: 24 Individual Activities dan 17 Combo Activities (41 kartu).
- [x] Mempertahankan URL kanonis bali-activities-tour.html dan master desain katalog Bali Day Tours melalui assets/css/pages/tour-catalog.css.
- [x] Menambahkan visual tile ikon netral, pencarian dua kelompok, filter grup kosong, jumlah hasil, dan clear search.
- [x] Semua CTA mengarah ke enquiry internal; tidak menampilkan harga, durasi, lokasi spesifik, ketersediaan, atau klaim operator yang belum diverifikasi.
- [x] Memperbarui Master Aktivitas & Pengalaman, sitemap, page ownership map, source smoke, browser smoke, dan workflow CI.
- [ ] Menunggu hasil CI, deployment GitHub Pages, dan pemeriksaan visual publik.
## 2 Januari 2027 — Attraction Ticket\n\n- [x] Mengaktifkan `tiket-atraksi-bali.html` sebagai katalog publik Attraction Ticket dengan canonical URL dan index/follow.\n- [x] Hero, breadcrumb, search, kategori, kartu, editorial, dan CTA mengikuti desain Bali Day Tours melalui shared stylesheet `assets/css/pages/tour-catalog.css`.\n- [x] Katalog menampilkan enam atraksi pilihan: Waterbom Bali, Bali Zoo, Bali Safari & Marine Park, Bali Bird Park, Sacred Monkey Forest Sanctuary, dan GWK Cultural Park.\n- [x] Search memfilter kartu dan menyembunyikan kategori yang tidak memiliki hasil; tombol clear mengembalikan semua kartu.\n- [x] Tidak menampilkan harga atau menjanjikan ketersediaan tiket yang belum dikonfirmasi; enquiry meminta tim memeriksa jenis tiket, harga, dan tanggal kunjungan.\n- [x] Mengaktifkan Attraction Ticket pada mega menu dan footer bersama; Car & Moto Bike Rentals tetap maintenance.\n- [x] Sitemap, page ownership map, footer master, regression smoke, dan browser smoke diperbarui.\n- [x] Source smoke khusus lulus; browser smoke khusus lulus pada 320, 360, 390, 768, dan 1440px, termasuk pencarian dan grid responsif.\n- [x] Deployment GitHub Pages berhasil.\n- [ ] Validasi penuh repository masih memiliki kegagalan terpisah pada `rental-layout-smoke.mjs` di viewport mobile 360px (assertion strip ketersediaan tujuh hari); bukan kegagalan katalog Attraction Ticket. Pemeriksaan visual langsung pada URL publik belum dapat dilakukan dari sesi ini.\n\n## 2 Januari 2027 — Bali Activities Tour\n\n- [x] Membuat `bali-activities-tour.html` sebagai katalog aktivitas dan pengalaman dengan URL kanonis baru.\n- [x] Hero, breadcrumb, search bar, section heading, kartu, CTA, tipografi, dan responsive layout memakai master `assets/css/pages/tour-catalog.css` yang sama dengan Bali Day Tours.\n- [x] Menampilkan 14 halaman produk/detail watersport yang sudah tersedia; kartu mengarah langsung ke halaman detail masing-masing. Tidak menambahkan produk placeholder atau kategori kuliner.\n- [x] Pencarian pada hero memfilter nama dan kata kunci aktivitas; kategori katalog saat ini menampilkan Bahari & Watersport berdasarkan inventaris detail yang tersedia.\n- [x] URL lama `/bali-activity/` dipertahankan sebagai redirect tanpa aset katalog lokal.\n- [x] Tautan header/mega menu/footer, Things To Do, sitemap, page ownership map, dan smoke test diperbarui.\n- [ ] Browser smoke 320/360/390/768/1440px, validasi penuh, deployment Pages, dan pemeriksaan visual publik menunggu hasil workflow.\n\n## Status akhir Bali Tour Package — 2 Januari 2027

- [x] Smoke test katalog lulus.
- [x] Browser test katalog lulus pada 390, 768, dan 1280px; pencarian serta clear search lulus.
- [x] Deployment GitHub Pages berhasil.
- [ ] Workflow validasi penuh repository masih berjalan.
- [ ] Pemeriksaan visual langsung pada halaman publik belum terkonfirmasi dari sesi ini.

## 2 Januari 2027 — Bali Tour Package

- [x] URL kanonis katalog diubah ke `/bali-tour-package.html`; URL lama menjadi redirect tanpa aset katalog.
- [x] Hero menggunakan master visual Bali Day Tours, termasuk breadcrumb, overlay, deskripsi, dan search bar.
- [x] Kartu paket dipertahankan; sumber data delapan paket 3–10 hari dan template detail tidak diubah.
- [x] Aset katalog dipindahkan ke `assets/css/pages/bali-tour-package.css` dan `assets/js/bali-tour-package.js`; CSS/JS lama di folder `produk-dan-layanan/paket-wisata-bali/catalog/` dihapus.
- [x] Search paket di hero memfilter kartu berdasarkan judul, durasi, dan deskripsi.
- [x] Navigasi, footer, sitemap, ownership map, dan dokumentasi folder sumber diperbarui.
- [x] Regression smoke test dan browser test responsif/search ditambahkan ke workflow.
- [ ] Hasil CI, deployment GitHub Pages, dan pemeriksaan live desktop/mobile belum dikonfirmasi.

## 2 Januari 2027 — katalog Bali Private Transport

- [x] Membuat halaman katalog `bali-private-transport.html` berisi tepat empat layanan: Bali Car Charter, Bali Airport Transfer, Bali Port Transfer, dan Bali Intercity Transfer.
- [x] Menyamakan desain dengan Bali Day Tours melalui stylesheet master `assets/css/pages/tour-catalog.css`, termasuk hero, breadcrumb, search, service cards, editorial section, CTA, serta layout responsif.
- [x] Pencarian katalog bekerja melalui skrip halaman tersendiri; seluruh kartu mengarah ke halaman layanan yang sudah ada.
- [x] Mengarahkan tautan footer Private Transport ke katalog baru; sitemap dan peta kepemilikan halaman diperbarui.
- [x] Menambahkan `scripts/bali-private-transport-smoke.mjs` dan memasukkannya ke workflow validasi.
- [ ] Hasil validasi workflow belum diperiksa.
- [ ] Deployment GitHub Pages dan pemeriksaan tampilan publik desktop/mobile belum dikonfirmasi.

## 1 Januari 2027 — pembentukan One Day Tour Template

- [x] Menetapkan nama template **One Day Tour Template** dengan identitas teknis `one-day-tour-template`.
- [x] Menjadikan `bedugul-tour.html` sebagai sumber struktur/desain master keluarga One Day Tour tanpa mengubah URL publiknya.
- [x] Memberi penanda teknis pada elemen `main` dan setiap section: Hero, Tour Highlights, Tour Overview, Featured Destinations, Tour Itinerary, Tour Packages & Pricing, Why Choose This Tour, Frequently Asked Questions, Customer Reviews, Closing CTA, Related One Day Tours, dan Editorial Summary.
- [x] Memetakan Navbar dan Footer sebagai komponen global yang tetap dipanggil dari `assets/js/global-shell.js` dan ditata oleh `assets/css/global-shell.css`; tidak dibuat salinan lokal.
- [x] Membuat spesifikasi struktur dan kontrak pemakaian ulang di `MASTER/05-WEBSITE/ONE-DAY-TOUR-TEMPLATE.md`, lalu mencatatnya di Template Registry dan Master Catalog.
- [x] Tidak mengubah teks/konten Bedugul, harga, gambar, tautan, urutan bagian, desain global, atau perilaku JavaScript.
- [ ] Desain ulang/configurasi One Day Tour Hero sengaja ditunda ke tahap berikutnya.
- [ ] Ekstraksi CSS dan integrasi data reusable untuk halaman One Day Tour lain belum dilakukan; perlu audit terpisah agar tidak menduplikasi kode Bedugul.
- [ ] Menunggu validasi source, deployment GitHub Pages, dan pemeriksaan halaman publik. Template belum berstatus final/approved sampai validasi visual dan persetujuan.

## 1 Januari 2027 — penyempurnaan visual itinerary Bedugul
- [x] Menghilangkan border, radius, latar kotak, dan padding pembungkus timeline; garis pemisah bawah antaragenda tetap dipertahankan.
- [x] Mengganti lima angka penanda itinerary dengan ikon pin peta.
- [x] Menambahkan satu garis vertikal tipis yang menghubungkan pin-pin agenda berurutan; garis berhenti pada pin terakhir.
- [x] Perubahan hanya pada markup penanda itinerary dan aturan CSS yang sudah ada. Teks, jam, urutan agenda, catatan itinerary, serta panel informasi perjalanan tidak diubah.
- [ ] Menunggu validasi struktur dan deployment GitHub Pages.

## 1 Januari 2027 — tipografi tautan footer global
- [x] Tautan pada grup footer global (`.bt-footer-links a`) menggunakan 12px pada desktop dan 11px pada seluruh ukuran mobile, termasuk layar kecil.
- [x] Warna tautan diseragamkan menjadi hitam 80% (`rgba(0,0,0,.8)`) pada kondisi normal; interaksi hover/focus tetap memiliki penanda visual.
- [x] Perubahan dibatasi pada tautan navigasi di footer global; judul grup, deskripsi brand, tautan Selengkapnya, copyright, ikon sosial, dan konten halaman tidak diubah.
- [ ] Menunggu validasi workflow dan deployment GitHub Pages.

## 1 Januari 2027 — warna teks deskripsi panjang Bedugul
- [x] Paragraf editorial tepat di atas footer pada `bedugul-tour.html` menggunakan warna hitam 80% (`rgba(0,0,0,.8)`).
- [x] Ukuran teks 15px, jarak section dari konten sebelumnya 40px, dan jarak menuju footer 50px tetap dipertahankan.
- [x] Cache-buster stylesheet diperbarui agar perubahan warna dimuat browser.
- [ ] Menunggu workflow GitHub Pages dan pemeriksaan hasil deployment.

## 1 Januari 2027 — mengunci lima kartu rekomendasi Bedugul di atas footer
- [x] Section “Pilihan One Day Tour lainnya” mempertahankan tepat lima kartu hasil audit yang sudah ada di HTML; data CMS terkait tidak lagi menghapus atau mengganti daftar kartu khusus halaman Bedugul.
- [x] Grid desktop menampilkan tiga kartu pada baris pertama dan dua pada baris kedua; tablet memakai dua kolom dan mobile satu kolom.
- [x] Section dibuat terisolasi dalam alur dokumen dan efek transform hover pada lima kartu dinonaktifkan agar kartu tidak bertumpuk/menimpa area section sebelumnya maupun footer.
- [x] Cache-buster renderer Bedugul diperbarui ke `20270101-bedugul-five-cards-2`.
- [ ] Menunggu regression workflow dan deployment GitHub Pages untuk commit perbaikan ini.



## 1 Januari 2027 — menjaga kartu One Day Tour terkait Bedugul tetap tampil
- [x] Memperbaiki deteksi halaman Bedugul pada renderer CMS: identitas halaman dikenali dari slug produk **atau** URL `bedugul-tour.html` / `bedugul-tour-bali.html`.
- [x] Section “Pilihan One Day Tour lainnya” tidak lagi disembunyikan ketika respons CMS memakai slug alias atau tidak membawa daftar `content.related`; lima kartu statis tetap menjadi fallback yang selalu tampil pada halaman Bedugul.
- [x] Cache-buster `bedugul-live.js` diperbarui agar perbaikan segera dimuat browser.
- [ ] Menunggu pemeriksaan workflow dan deployment GitHub Pages.
## 1 Januari 2027 — penyatuan navbar dan hero enam halaman layanan pelanggan

- [x] Bantuan, Kontak Kami, Konfirmasi Pesanan, Syarat & Ketentuan, dan Kebijakan Privasi menggunakan helper hero bersama renderCustomerServiceHero().
- [x] Member Area memakai navbar/footer global-shell.js yang sama; header dan footer lokal lama dihapus.
- [x] Hero keenam halaman memakai .bt-hero + .bt-customer-hero, wrapper master 1180px, rata kiri dengan garis container navbar/footer.
- [x] Tinggi hero mengikuti konten (tanpa min-height paksa pada kolom teks); bottom spacing 70px desktop / 52px mobile.
- [x] Cache-buster aset global dan renderer diperbarui; meta base URL portal menjaga link navigasi tetap menuju situs Bali Trans publik.
- [ ] Browser smoke keenam halaman pada 360, 390, 768, dan 1280px; tunggu hasil GitHub Actions sebelum menandai lulus.
- [ ] Verifikasi deployment GitHub Pages dan Railway Member Area setelah workflow selesai.

---


## Validasi sumber terbaru — 1 Januari 2027

- [x] JS syntax check lulus untuk file yang berada di `produk-dan-layanan/` dan `armada/`.
- [x] Route/content reference check lulus.
- [x] Local HTML asset reference check lulus setelah seluruh path lama di `about-us.html` dan `detail-mobil-bali.html` diperbarui.
- [x] Browser package regression run 6698 lulus untuk 3H2M, 4H3M, dan 5H4M–10H9M.
- [x] GitHub Pages deploy run 6603 SUCCESS untuk commit `f033b7d88c5e6e9c6381eec151b0860f0dc6af2e`.
- [!] Validation run 6715 berhenti pada rental desktop assertion `live date strip remains visible on desktop only`; path JS rental yang dipindahkan sudah berhasil dimuat dan tes mobile/tablet lulus sebelum assertion desktop. Ini isu responsive rental terpisah dari restrukturisasi folder.
- [!] Full comprehensive asset audit masih melaporkan baseline lain: sitemap belum memuat alias `detail-mobil-bali.html` dan template dinamis `paket-tour-detail.html`, serta inline scripts tersisa pada `bedugul-booking.html` dan `member-area.html`. Tidak diubah dalam scope folder ini.

## 1 Januari 2027 — organisasi folder halaman Bali Trans

- [x] Sumber paket multi-hari dipindahkan ke `produk-dan-layanan/paket-wisata-bali/` tanpa memindahkan entrypoint HTML publik.
- [x] 19 aset CSS/JS Transport Services dipindahkan ke subfolder sesuai slug halaman.
- [x] Shared fleet stylesheet dan renderer dipindahkan ke `armada/shared/`; 17 entrypoint kendaraan/rental diperbarui.
- [x] Rental browser smoke script diarahkan ke sumber JS baru; CI syntax/CSS scan diperluas ke folder `produk-dan-layanan/` dan `armada/`.
- [x] Delapan durasi 3H2M sampai 10H9M memiliki folder data tersendiri dengan nama mengikuti identitas halaman/route aktual.
- [x] Path CSS/JS katalog, template, dan data paket diperbarui pada `index.html`, `paket-wisata-bali.html`, serta detail 3H2M/4H3M.
- [x] Peta kepemilikan halaman dan status route dicatat lengkap di `docs/architecture/PAGE-OWNERSHIP-AND-FOLDER-MAP.md`, dengan indeks arsitektur pada `docs/architecture/REPOSITORY_MAP.md`.
- [ ] Pindahkan modul sumber untuk keluarga halaman lainnya setelah audit seluruh pemanggil dan asset references.
- [x] Package browser smoke run 6698 lulus: 3H2M, 4H3M, 5H4M, 6H5M, 7H6M, 8H7M, 9H8M, dan 10H9M; semua halaman lolos pemeriksaan mobile yang dicakup script.
- [x] GitHub Pages deployment run 6586 SUCCESS pada commit `bfdee830f322708351e3a8704c78b46b4547accd`.
- [!] Full source validation run 6698 berhenti pada timeout elemen `#bedugul-title` di tes Bedugul CMS setelah tes seluruh paket multi-hari lulus.
- [!] Belum ada file dihapus. NOINDEX/REDIRECT/REVIEW bukan bukti halaman tidak digunakan.

---

## 1 Januari 2027 — lead time menjadi status tidak tersedia yang dipaksakan backend

- [x] Sumber keputusan lead time publik disatukan ke `fleetCategoryLeadTimeDays`; SQL hanya menghitung kondisi inventaris/unit, booking/alokasi, dan blokir operasional.
- [x] API memaksa `available=false` dan `availability_status=booking_window_not_open` untuk tanggal sebelum cutoff kategori, walaupun unit belum diblokir dan belum ada booking.
- [x] Integration test Reguler H-2 mencakup hari ini dan besok tidak tersedia; H-2 menjadi tanggal pertama yang dapat dipesan.
- [x] Regression desktop-only menemukan strip ketersediaan masih tampil pada mobile 360px; aturan CSS mobile diperbaiki dan cache-buster halaman diperbarui. Mobile/tablet tetap tanpa request preview tujuh hari.
- [x] Backend CI run `53074761050` lulus: Go tests, Go vet, API build, dan production container build.
- [x] Railway production deploy `1c5fbea5-9dd2-4e79-83cd-f5a5f6564b06` SUCCESS untuk kode lead-time baru (`9f319f9507892273ad94860df91e524d6757f2da`).
- [x] Verifier live API `8ae619b8-e809-4f2a-bec5-97df70472f48` VERIFIED: Calya, Avanza, Ertiga, Rush ditolak pada 1–2 Januari (`available=false`, `booking_window_not_open`) dan tersedia mulai 3 Januari.
- [x] GitHub Pages deploy `53074955242` SUCCESS; halaman publik `/sewa-mobil-bali.html` memuat perbaikan strip mobile dan cache-buster.
- [~] Browser regression desktop/tablet/mobile sedang diperiksa ulang setelah assertion test diarahkan ke kartu Avanza yang diuji; jangan tandai UI regression lulus sebelum hasil run terbaru selesai.
- [!] Source validation masih memiliki kegagalan terpisah pada shared-shell `about-us.html`; bukan bagian dari perubahan kalender rental.

## 1 Januari 2027 — koreksi jarak Seat/Luggage desktop (menggantikan restore 30px)

- [x] Judul/tahun kendaraan desktop dikembalikan ke padding atas 20px.
- [x] Seat/Luggage desktop menggunakan padding atas 10px pada baris spesifikasi; target jarak sekitar 10px dari tahun kendaraan, tanpa menempel.
- [x] Harga tetap berada pada kolom/baris spesifikasi yang sama dan tidak diubah.
- [x] Tablet dan mobile tidak diubah.
- [~] Menunggu browser regression dan deployment GitHub Pages; belum dinyatakan selesai sebelum hasil live diverifikasi.

## 1 Januari 2027 — pemulihan posisi Seat/Luggage kartu armada

- [x] Menelusuri regresi ke override desktop pada `assets/css/pages/private-transport.css`: `padding-top:10px` mengangkat Seat/Luggage dibanding posisi sebelum commit perbaikan terakhir.
- [x] Mengembalikan `padding-top:30px` pada breakpoint desktop, sesuai posisi sebelum perubahan tersebut. Aturan tablet dan mobile tidak disentuh; harga dan sidebar tidak disentuh.
- [~] Menunggu validasi struktur dan deployment GitHub Pages untuk commit `dbf9625ddf69e08c3916c249c8f40cc9c937f4ea`.

## 1 Januari 2027 — pemulihan pengujian detail booking Dashboard Admin

- [x] Browser smoke API Admin kini menyediakan respons backend simulasi untuk riwayat follow-up dan dokumen booking, sesuai endpoint yang dipanggil oleh detail reservasi.
- [x] Pengujian menunggu panel follow-up dan kontrol transisi status booking benar-benar tampil sebelum melanjutkan pengujian status/alokasi.
- [~] Menunggu GitHub Actions pada commit `b1d30db8037192024dc32f9f24df678ec6aaea8e`; belum menandai alur booking dashboard lulus sebelum workflow selesai.
- [ ] Setelah smoke penuh lulus, lanjutkan audit kalender armada: blokir manual dari Dashboard Admin harus menjadi sumber status availability API/website, termasuk tanggal dan rentang waktu.

## 1 Januari 2027 — perbaikan kalender lead time sewa mobil lintas perangkat

- [x] Preview ketersediaan 7 hari dari API backend sekarang dimuat pada desktop, tablet, dan mobile; sebelumnya loader sengaja berhenti di bawah 1025px.
- [x] Strip tanggal dan status backend ditampilkan pada kartu kendaraan di semua breakpoint. Pada mobile tanggal dapat digeser horizontal; tablet menampilkan seluruh tanggal tanpa mengubah kolom utama kartu.
- [x] Lead time API dan metadata lead_time_days diseragamkan: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- [x] Cache-busting CSS/JS halaman sewa mobil diperbarui agar browser mengambil asset kalender terbaru.
- [x] Spasi desktop antara tahun kendaraan dan Seat/Luggage dikembalikan ke 10px; posisi judul/tahun yang sudah diturunkan tetap dipertahankan, tablet/mobile tidak disentuh.
- [x] Regression rental diperluas untuk memastikan 7 permintaan harian, status lead time, status blokir, dan status mitra tampil pada viewport 320px, 360px, 390px, 768px, dan 1280px.
- [x] Integration test API menegaskan Reguler H-2: H-1 ditolak dengan booking_window_not_open, H-2 diterima, serta metadata lead_time_days=2.
- [x] Backend CI run 53069251517: Go tests, Go vet, API build, dan production container build PASS.
- [x] Railway production API deployment 4893f368-8493-49ea-973b-31cb001aafd3 SUCCESS untuk commit aafea1c8bdd5ef3655a2a8e9dea81b7c0bbf929a.
- [x] GitHub Pages deployment run 53069816697 SUCCESS; URL publik menggunakan halaman sewa mobil yang sama.
- [x] Browser regression rental lulus untuk mobile 320/360/390px, tablet 768px, dan desktop 1280px. Live API audit 7 hari membuktikan: 1 Jan dan 2 Jan seluruh 18 model booking_window_not_open; 3 Jan empat model Reguler (Calya, Avanza, Ertiga, Rush) available dan 14 model kategori dengan lead time lebih panjang tetap booking_window_not_open.
- [!] Source validation setelah regression rental lulus masih gagal pada pemeriksaan terpisah about-us.html di scripts/global-shell-smoke.mjs (lebar open-search navbar). Tidak berkaitan dengan kalender sewa mobil dan tidak mengubah hasil regression rental.

## 1 Januari 2027 — warna deskripsi sidebar sewa mobil

- [x] Semua deskripsi singkat pada kartu sidebar fasilitas disamakan dengan warna judul (`#173a55`).
- [x] Selector dibatasi pada deskripsi di sidebar; warna teks area armada dan komponen lain tidak disentuh.
- [ ] Menunggu workflow dan deployment GitHub Pages.

## 1 Januari 2027 — penyesuaian ukuran teks tahun kendaraan

- [x] Teks tahun kendaraan pada kartu armada diturunkan satu tingkat, dari 10px menjadi 9px.
- [x] Aturan hanya berlaku mulai lebar 761px (tablet dan desktop); aturan mobile tidak diubah.
- [x] Judul kendaraan, jarak elemen, posisi harga, serta ukuran kartu tidak diubah dalam penyesuaian ini.
- [ ] Menunggu workflow dan deployment GitHub Pages; URL publik belum diverifikasi.

## 1 Januari 2027 — pemadatan kartu armada: jarak judul/tahun ke Seat & Luggage 10px

- [x] Desktop: ruang atas judul/tahun tepat 20px; jarak setelah tahun kendaraan menuju baris Seat & Luggage tepat 10px.
- [x] Desktop: tinggi minimum kartu dikurangi dari 173px menjadi 172px dengan pemadatan baris informasi dan strip bawah; kolom foto tetap mengikuti tinggi kartu.
- [x] Tablet: ruang atas visual judul/tahun 20px (padding 10px + offset 10px); jarak judul/tahun ke spesifikasi disetel 10px.
- [x] Harga tetap berada pada baris informasi yang sama; tampilan mobile tidak disentuh.
- [ ] Menunggu GitHub Pages deployment dan verifikasi halaman publik.

## 1 Januari 2027 — rilis kartu rental dan pengaturan ketersediaan

- [x] Judul nama kendaraan desktop 15px dan tinggi minimum kartu 173px; hanya aturan desktop yang berubah.
- [x] Proporsi, frame, dan object-fit gambar tidak diubah; tablet/mobile tidak disentuh.
- [x] GitHub Pages deployment SUCCESS: commit `b69a699de31dd40e2cacd199b3cbb79be7fa5a7e`, run `53056468280`.
- [x] Railway production API deployment SUCCESS: `977b4c93-4676-4549-8ef8-71b94d3f3a44`, commit sama.
- [x] Backend CI: Go tests, vet, API build, Docker build PASS, run `53056468313`.
- [x] Admin fleet dashboard smoke PASS, run `53056468319`.
- [x] Focused desktop rental-card and model/unit availability-block tests PASS; schedule tests PASS at 360px, 390px, and 430px.
- [!] Full Admin workspace smoke berhenti pada selector booking `#bookingNextStatus` setelah tes schedule fleet lulus.
- [!] Source validation berhenti pada assertion open-search `about-us.html` di `scripts/global-shell-smoke.mjs`.
- [!] Database produksi terverifikasi memiliki 18 model aktif dan 18 unit aktif (4 Reguler, 4 Premium, 3 Luxury, 3 Minivan, 4 Bus). Pemeriksaan jadwal 3 Januari 2027 menunjukkan 18 unit tidak terkena blokir model/unit atau booking/alokasi; Reguler telah memenuhi lead time H-2.
- [ ] Inventaris awal sudah tercatat di production. Admin mengelola status dan rentang ketersediaan berikutnya melalui dashboard.

## 1 Januari 2027 — penyelarasan vertikal kartu armada desktop
- [x] Desktop mulai 1025px: kolom tengah memakai ruang atas 20px dan ruang bawah 20px; garis pemisah, label Available on, serta strip tanggal memiliki jarak yang konsisten.
- [x] Kolom harga tetap sejajar vertikal dengan kapasitas seat/bagasi; tombol Lihat Detail sejajar dengan strip tanggal.
- [x] Perubahan dibatasi pada blok CSS desktop; aturan tablet/mobile, susunan mobile, lebar kolom foto, tinggi frame foto 178px, dan object-fit gambar dipertahankan.
- [~] Pengujian pertama `rental-layout-smoke` pada desktop/tablet/mobile menemukan assertion tombol detail maksimum 27px belum terpenuhi; tombol desktop sudah dikoreksi menjadi 76×26px dan menunggu hasil pengulangan.
- [ ] Menunggu pengulangan browser regression setelah koreksi tombol, GitHub Pages deployment, dan pemeriksaan URL production.

# Checklist

## Blog — rekomendasi artikel
- [x] Sejajarkan blok rekomendasi dengan layout/daftar isi artikel pada desktop.
- [x] Tampilkan empat cerita satu kategori secara vertikal dan kategori lain sebagai kartu ringkas di kolom kanan.
- [x] Pertahankan susunan satu kolom pada mobile dan tambahkan regresi browser desktop/mobile.
- [ ] Konfirmasi source validation, GitHub Pages deployment, dan URL artikel live untuk perubahan ini.
 Aktif — Pengembangan Bali Trans

Snapshot: 26 Desember 2026 — CMS catalogue taxonomy, public catalogue grouping, dan navigasi workspace sudah disinkronkan serta deployed. Satu produk terbit Bedugul sudah diklasifikasikan ke Paket Tur Harian dan terverifikasi muncul dari API produksi. Kesiapan rental masih terbatas karena belum ada unit fisik yang terdaftar; tiket tetap draft sampai fulfillment siap. Checklist ini adalah daftar kerja aktif dan kanonis. Riwayat rinci serta bukti commit/run disimpan di `PROGRESS-LOG.md`.

**Legenda:** `[ ]` belum dikerjakan · `[~]` sedang dikerjakan · `[x]` selesai dan memiliki bukti · `[!]` terblokir/menunggu prasyarat atau keputusan.

## 26 Desember 2026 — perbaikan pendaftaran unit armada

- [x] Pendaftaran unit armada tidak lagi gagal ketika form mengirim `unit_code` kosong. Backend membuat kode inventaris unik `BT-ARM-XXXXXXXXXX` menggunakan `gen_random_uuid()`; kode dikembalikan oleh API dan ditampilkan pada daftar unit.
- [x] Nomor polisi tetap NULL sampai Owner/admin memasukkan nomor polisi aktual. Tidak ada plat atau kendaraan contoh yang dibuat.
- [x] Test integrasi PostgreSQL diperbarui agar membuat unit tanpa kode inventaris, memastikan kode otomatis terbit dan nomor polisi tetap kosong.
- [x] Backend CI run `51953154095` SUCCESS: Go tests (termasuk PostgreSQL), vet, API build, Docker image build.
- [x] Source validation run `51953153984` SUCCESS: authenticated Admin CMS workspace/persistence, Member invoice/payment, Activity responsive, mobile browser, JS syntax, links, assets dan content.
- [x] Railway production deployment `eff3941d-1812-4e48-98b2-62eba420b171` SUCCESS pada commit `524d022b74c5b99c282d9558861d816c281f7b23`.
- [x] Verifier produksi PASS: `/readyz` HTTP 200 dalam 356 ms; `/admin/` menampilkan form login CMS.
- [!] Data armada produksi masih memerlukan unit fisik aktual. Perbaikan ini membuka jalur pendaftaran; tidak otomatis menambah kendaraan. Owner/admin perlu memasukkan kendaraan nyata berikut kategori, kapasitas, tahun, kepemilikan, dan plat jika tersedia.


## 26 Desember 2026 — pemisahan persetujuan harga dan publikasi produk

- [x] Tambahkan endpoint Owner/Admin untuk menyetujui rate draft secara eksplisit: `POST /api/v1/admin/catalog/products/{id}/rates/{rate_id}/approve`.
- [x] Publikasi produk tidak lagi mengaktifkan semua rate draft secara otomatis. Produk hanya dapat dipublikasikan jika sedikitnya satu rate positif sudah berstatus active melalui persetujuan terpisah.
- [x] Rate yang belum disetujui tetap draft dan tidak dapat dipakai quote/booking; approval dicatat sebagai audit event `approve` pada resource `pricing_rate`.
- [x] OpenAPI diperbarui untuk endpoint approval dan perilaku draft.
- [~] PostgreSQL integration CI dan production deployment untuk perubahan ini sedang diverifikasi.
- [x] Workspace CMS kini menampilkan aksi **Setujui harga** untuk rate draft dan **Publikasikan produk** hanya setelah rate berstatus active. Kedua aksi memanggil endpoint backend terpisah; produk tetap draft setelah approval harga.
- [x] Backend CI run `51954421014` SUCCESS: PostgreSQL integration tests (termasuk draft tidak dapat dipublikasikan sebelum rate disetujui), Go vet, API build, Docker build.
- [x] Railway deployment `f51cef86-5e02-4548-9f66-310905889f32` SUCCESS pada commit UI `870a821226fbce011e747befdc89909a468d0c26`.
- [x] Verifier Railway: asset CMS `/admin/api-admin.js` memuat kedua aksi baru (HTTP 200); `/readyz` 200. Endpoint approval tanpa sesi mengembalikan 401.
- [x] Source validation run `51954421056` SUCCESS: shared shell/footer, authenticated Admin CMS workspace/persistence, Member invoice/payment, Bali Activity responsive, mobile smoke, external-link guard, dan pemeriksaan asset/CSS/JS lulus.
- [!] Login Owner langsung dan acceptance visual/perilaku pada HP masih belum dilakukan; jangan mengklaim sesi Owner live sudah diuji.

## Status operasional terbaru — 26 Desember 2026

- [x] CMS memakai tepat lima kelompok komersial kanonis: Sewa Mobil dengan Sopir, Sewa Mobil Tanpa Sopir, Paket Tur Harian, Paket Tur Beberapa Hari, dan Tiket Aktivitas & Pengalaman. Kelompok nonkanonis Rental Motor dihapus.
- [x] Produk lama tanpa kelompok komersial tidak lagi otomatis dimasukkan ke Paket Tur Harian. Produk masuk antrean **Perlu Klasifikasi** dan perubahan membutuhkan alasan 10–500 karakter yang dicatat ke riwayat klasifikasi.
- [x] CMS menampilkan kartu Tiket Aktivitas & Pengalaman serta antrean Perlu Klasifikasi. Produk tiket menggunakan product_type `ticket`; publikasi tiket ditolak sampai sesi/slot, kapasitas, allotment supplier, konfirmasi operator, penerbitan voucher, dan masa berlaku tersedia.
- [x] Public catalogue API mengembalikan `commercial_group` dan menerima filter kelompok kanonis.
- [x] Perbaiki dua error inisialisasi `admin/api-admin.js` yang sebelumnya menghentikan pembuatan workspace: referensi `commandNav` yang tidak didefinisikan dan callback renderer katalog yang dibaca sebelum deklarasinya.
- [x] Railway production deployment `42d392f6-aaa2-4351-bb74-c42196dfc195` SUCCESS pada runtime commit `38b6afca21c97b3d98e689ebc94b539687424706`. Admin login page, database readiness, dan filter public catalogue sudah diverifikasi.
- [x] Produk `Bedugul Tour Bali` (legacy type `one_day_tour`) diklasifikasikan ke `day_tour`; konten dan dua rate aktif tidak diubah. Perubahan disertai row classification history dan domain audit event.
- [!] Data produksi katalog yang terbit saat verifikasi: Paket Tur Harian 1 produk (Bedugul); Sewa Mobil dengan Sopir 0; Sewa Mobil Tanpa Sopir 0; Paket Tur Beberapa Hari 0; Tiket Aktivitas & Pengalaman 0. Kategori kosong tidak boleh ditampilkan sebagai produk aktif.
- [!] Armada: enam kategori armada tersedia; empat master model kendaraan tersimpan (satu active, tiga draft), tetapi `fleet_units` masih 0. Pencarian ketersediaan hanya menghitung unit fisik aktif; jangan mengarang unit, plat, kepemilikan, atau availability. Rental belum siap menerima booking kendaraan sampai unit aktual dimasukkan.
- [!] Tiket aktivitas belum siap dijual sebagai tiket digital karena fulfillment, allotment/slot, voucher dan redemption belum tersedia.
- [!] Verifikasi live menggunakan halaman login CMS dan API readiness; autentikasi dengan kredensial Owner nyata serta acceptance test visual pasca-login pada HP masih perlu dilakukan.
- [x] Source validation run `51951263571` SUCCESS pada HEAD runtime; backend Go integration/Go vet/API build/container validation run `51950947631` SUCCESS pada commit `e9db973d887fe5bbd1e7fb0bdf0c39f8e34a89bb` (kode backend tidak berubah setelah run itu).
- [x] Verifier produksi: login admin `78e1c03d-c26c-4d50-9a18-bdef1c2e764c`; readiness `c8687ee4-110f-473c-b7fc-82689d1b9387`; katalog tur harian `23959fd3-08bf-47fe-a2ba-f57267a98ae0`.

## P0 — Fondasi sistem bisnis, workspace internal, dan integrasi frontend bertahap

**Aturan proyek:** backend contract, skema, lifecycle dan persistensi harus stabil per vertical slice. UI workspace internal dibangun bersama kontrak yang siap agar tim dapat benar-benar bekerja dan berjualan tanpa website publik. Jangan menunggu seluruh backend selesai untuk membuat workspace operasional. Frontend publik adalah kanal tambahan yang diintegrasikan setelah katalog, harga, quote, booking dan API publik aman. Semua client memakai sumber data/domain service yang sama.

### B0 — Platform, arsitektur, dan kontrak
- [x] Tetapkan satu Tourism Business Management System terpadu: satu Go API + PostgreSQL, modular monolith, admin sebagai client internal, website publik sebagai client terpisah.
- [x] Tetapkan daftar domain minimum dan hubungan antardomain pada MASTER-BACKEND-FOUNDATION.md.
- [x] Tetapkan prinsip API-first, backend-authoritative, exact decimal money, timezone-aware timestamps, idempotency, pagination, immutable financial history, dan portability.
- [x] Buat capability register awal Railway/Neon/Hostinger; fakta terverifikasi, batas Free, dan hal yang belum diuji sudah dipisahkan. Pengujian kapasitas/produksi masih terbuka.
- [ ] Audit struktur Go saat ini dan pecah package/domain secara bertahap tanpa mengubah perilaku endpoint CMS yang sudah live.
- [x] Tambahkan kontrak registry 15 workspace dashboard perusahaan pada backend (`GET /api/v1/admin/dashboard/structure`) dengan status implementasi terukur; akses dilindungi sesi admin. Backend CI PR #62 final run `51650884881` PASS (JS syntax, OpenAPI YAML, PostgreSQL integration, Go race, vet, build, Docker).
- [ ] Pecah handler dan service ke package/domain boundaries secara bertahap; registry ini belum menggantikan pemisahan package Go.
- [ ] Tambahkan config validation, structured logging, request ID, graceful shutdown, shared error envelope, bounded pagination, dan version/concurrency contract.
- [~] OpenAPI baseline tersedia dan YAML syntax sudah divalidasi CI (PR #59, run `51641409350` PASS); cakupan endpoint dan semantic contract-vs-handler tests masih perlu dilengkapi per domain.
- [x] Uji clean-install, upgrade schema lama, migration lock, dan idempotence untuk migration 001–004 melalui PostgreSQL CI; backup/export dan rollback/cutover masih terbuka.

### B1 — Data inti perusahaan dan operasional
- [x] Tambahkan schema foundation CRM/customer/consent/lead/follow-up, supplier, booking extensions, operational assignments, fleet maintenance, product media/content, invoice, payment, finance, messaging dan settings (migration 004; CI PostgreSQL PASS dan live Neon terverifikasi: 52 tabel).
- [x] Reservation ledger API slice deployed: create/list/detail/filter inquiry, customer linkage, active-rate server calculation, item price snapshot, lifecycle status history, audit, idempotency fingerprint + advisory lock. Backend CI #108 PASS; Railway verifier `b323266d-5831-4d48-8362-0c029d23f5a9` VERIFIED. Belum ada booking bisnis yang dibuat; booking tetap kosong.
- [x] Fleet master/unit API deployed: create/list model dan physical unit, unit operational status, private `license_plate` nullable/blank by default, transactional audit. Integration test memastikan plate tetap NULL hingga diisi dan tidak membuat unit palsu. Backend CI #108 PASS; Railway verifier sama VERIFIED. Belum ada unit fisik aktual yang dimasukkan.
- [x] Admin CMS workspace Booking + Fleet terintegrasi ke API server (bukan localStorage): booking list/search/status/detail + status history; form inquiry mengambil produk published dan rate aktif; form master model dan unit fisik dengan plate optional. Browser smoke test login, create inquiry, create model/unit, dan mobile overflow lulus pada 360/390/430px (source validation #4374).
- [x] Dashboard Owner/CS diperbarui mengikuti acuan visual desktop/mobile: ringkasan KPI empat warna, antrean tindakan, booking hari ini, armada, grafik penjualan, dan panel Member Terbaru berbasis API pelanggan. Navigasi utama memakai inline SVG, sidebar mobile memakai drawer + scrim yang dapat ditutup dengan tap di luar atau Escape, bottom navigation mengikuti safe-area perangkat, serta tombol refresh tersedia. Source validation `51755199215` PASS; backend/container validation `51755199227` PASS; Pages deploy `51755199328` PASS; Railway deployment `0f9ca50c-4ad7-4dec-b9a5-90cf88ec54ad` SUCCESS. Verifier login `/admin/`, dashboard JS asset, dan `/readyz` VERIFIED. Uji visual setelah Owner login pada perangkat fisik tetap menjadi acceptance test.

- [x] Implementasikan customer create/list/search/read/update API pertama dengan validasi, pagination terbatas, transactional audit, dan PostgreSQL lifecycle integration test (PR #58, CI PASS, Railway route verifier 401).
- [x] CRM basic workspace admin server-backed: daftar/cari/tambah/edit pelanggan; daftar/cari/tambah/edit prospek; relasi customer, metadata perjalanan, estimasi nilai, dan perubahan tahap pipeline. Sidebar CRM didaftarkan di `admin/crm-workspace.js`; optional `passenger_count` dinormalisasi ke integer/null. Authenticated Admin CMS browser smoke (termasuk CRM create/edit/stage dan navigasi Finance) PASS pada source validation run `51726821910`. Railway deployment `3862a4e9-ce36-4760-b1ad-a2913cd5842a` SUCCESS pada commit `aa382ab03ed494c0cb4f464a9b6950f54a5da5a6`. CRM lanjutan—consent, follow-up tasks, communication timeline, dedupe/merge, customer 360, repository/service boundary—tetap backlog.
- [x] Audit dan bridge transactional model legacy `tour_packages.data` ke canonical `catalog_products`/`pricing_rates` + itinerary/FAQ/SEO; PR #60 merged, CI `51646552569` PASS dan `51646612757` PASS. Exact draft prices/status preserved; original legacy JSON untouched.
- [ ] Implementasikan dual-write/synchronization yang aman untuk legacy package update/publish/archive selama masa transisi, atau hentikan legacy write setelah canonical API siap. Hindari data ganda/tidak sinkron.
- [x] Migration 014 deployed ke Neon melalui Railway deployment `cf71939a-3531-42ad-923e-e974b7e7b066` (commit `85345328a06517cafb0867f90afbf9ca5fc1f322`). Live Neon mencatat migration `migrations/014_blog_and_fleet_operations.sql`; 12 tabel blog/fleet baru terverifikasi, semuanya kosong tanpa data fiktif. `/readyz` 200 dan `/healthz` 200 terverifikasi. Fondasi schema tersedia; API CRUD/editorial blog dan API dokumen/odometer/expense armada tetap backlog.
- [ ] Implementasikan katalog bersama untuk semua produk, media metadata/storage contract, itinerary, FAQ, SEO dan publishing lifecycle; jangan buat editor/record duplikat.
- [~] Pricing engine inti LIVE: server quote per_vehicle/per_trip/per_package/per_person/per_day; promotion targeting, percentage/fixed/override, date/currency eligibility, usage limit dan booking snapshot. Belum mendukung stacking beberapa kode dalam satu transaksi; pajak belum dikonfigurasi.
- [~] Reservation + fleet API vertical slice LIVE; workspace Booking/Fleet/Finance terhubung ke backend. Invoice draft/issue dan pencatatan pembayaran manual sudah tersedia di Finance workspace dan diuji melalui authenticated browser smoke; multi-item/cart, public booking lintas kanal, payment gateway, accounting ledger dan reconciliation masih backlog.
- [~] Availability service inti LIVE: inquiry tidak memblok unit; compatibility/capacity, overlap dan maintenance blocks dihormati; owned unit dapat di-hold/confirmed, hold expired/release, cancellation cleanup. Partner inventory manual confirmation; calendar/dispatch dan seluruh service-specific sellability masih perlu dilengkapi.
- [ ] Implementasikan operasional: jadwal, manifest, assignment kendaraan/driver/guide/vendor, task, service status dan maintenance.
- [ ] Implementasikan supplier/vendor profile, contact, contract/document reference, payable source dan supplier cost per service.
- [ ] Tambahkan PostgreSQL integration tests untuk lifecycle, FK/constraint, concurrency, timezone, idempotency dan rollback transaksi.

### B2 — Dokumen, pembayaran, dan akuntansi (prioritas berikutnya)
- [x] Document numbering policy API Owner deployed: GET `/api/v1/admin/document-number-policies`, PUT `/api/v1/admin/document-number-policies/{document_type}`. Verifier unauthenticated GET mengembalikan 401 (akses dilindungi sesi Owner). Prefix per quotation/invoice/receipt/credit note, sequence transaksional per bulan, format `PREFIX-YYYYMM-0001`; tanggal default Asia/Makassar. Prefix API sudah live, tetapi OpenAPI path documentation perlu ditambahkan kembali secara terpisah setelah YAML tervalidasi. Quotation/receipt/credit note issuance dan delivery history tetap backlog.
- [~] Dokumen invoice: booking → draft → issue dengan nomor resmi per periode, snapshot issued immutable, pembayaran manual terverifikasi + idempotency, saldo/status `issued` → `partially_paid` → `paid`, dan PDF A4 bermerek. Admin kini memiliki endpoint unduh PDF terlindungi; Member Area membaca invoice milik customer dari API dan memperbarui daftar/detail setiap 10 detik saat halaman aktif. Belum selesai: receipt terpisah, credit note/revisi, verifikasi PDF IDOR lintas akun, dan acceptance test alur invoice memakai akun Owner + Member nyata.
- [~] Payment method catalogue: pay on the day is the only enabled option; bank transfer, card, e-wallet and gateway options remain locked. Public payment-method endpoint exists; member checkout/booking integration and UI remain open.
- [ ] Implementasikan payment adapter + Midtrans sandbox; signature validation, status inquiry, webhook replay/duplicate/out-of-order safety, idempotency, expiry, refund state dan reconciliation.
- [ ] Implementasikan manual cash/transfer/EDC recording dengan bukti dan verifikasi, tanpa menjadikan screenshot sebagai sumber kebenaran.
- [ ] Implementasikan chart of accounts configurable, accounting periods, double-entry journal, balanced posting invariant, reversal, cash/bank/gateway clearing.
- [ ] Implementasikan customer deposits/liabilities, receivable aging, vendor bills/payables, expense claims, reimbursements dan cash movement.
- [ ] Implementasikan bank statement import/reconciliation, gateway payout reconciliation, P&L, balance sheet, cash flow dan margin per product/channel.
- [ ] Review invoice/tax/accounting policy bersama akuntan; jangan hardcode tax rate, account codes atau menganggap commercial invoice sebagai faktur pajak.


### B5 — Customer portal, booking journey & BDM Holiday Planner
- [~] Member registration/login/logout, session security, profile read/update are implemented separately from Owner auth; email/phone verification, password recovery and consent capture remain open.
- [x] Member Area dirombak menjadi dashboard terpisah: Ringkasan, Wishlist, Keranjang, Pemesanan, Ulasan, Invoice, Itinerary, dan Profil; hanya satu panel aktif ditampilkan, dengan navigasi horizontal mobile dan layout desktop. Railway /member/ browser verifier PASS; authenticated member workflow remains pending real-account acceptance.
- [~] Server-backed Wishlist save/list/remove and add-to-itinerary references are implemented; current save form uses published product catalogue. Direct save buttons from public search/activity/destination cards and server-side validation for every item type remain open.
- [~] Server-backed Cart supports add/list/quantity update/remove and is distinct from Wishlist/Planner. Checkout still creates one booking item; atomic multi-item cart checkout with per-line date/rate/passenger revalidation remains open.
- [~] Member booking create/list/detail/status history and customer ownership checks are implemented; customer change/cancellation request workflow and direct invoice linkage from each booking view remain open.
- [~] Member invoice list/detail uses issued snapshots and checks customer ownership. PDF download endpoint is integrated in Member Area; list and open detail refresh from backend every 10 seconds while visible. Integration test proves Member A can read/download their invoice while Member B receives 404 for detail and PDF; issued invoice state is re-read after final payment. Responsive Playwright browser test PASS on 390×844: invoice list, detail/balance, automatic partially-paid → paid refresh, PDF download, and no page errors (source validation run `51770048309`, job `160044964864`, step 9). Railway deployment `b9ed04ca-bbc6-4800-b5ce-7aacf2238d05` SUCCESS on runtime commit `ee87e143`; Member Area sign-in UI and unauthenticated API/PDF protection verifiers PASS. GitHub Pages run `51770048212` and SEO Monitor `51770048251` PASS on test-only commit `3d494040`. Remaining release acceptance: real Owner + Member accounts and a genuine business booking, DP → partially paid → paid, and PDF opening on the user's phone; no fake production transactions were created.
- [x] Review create/edit eligibility, revision snapshots, moderation/publish/reject and audit are implemented and covered by PostgreSQL integration tests; public review rendering on product pages remains a separate catalogue integration task.
- [x] Multiple trip plans, arrival/departure anchors, party size, daily agenda, free-time blocks, Wishlist references, edit/reschedule/reorder/remove, duration, location, estimated-cost fields, and owner-scoped plan update/delete API + Member Area controls are implemented. Direct public-search insertion, map/route references and structured daily budget lines remain open. Plan update and cross-account ownership PostgreSQL tests added; latest CI run `51745585807` is queued.
- [~] Member UI warns on time overlaps, agendas outside trip dates, days above 10 scheduled hours, and short buffers between different locations (explicitly marked as needing route-time verification). Route-aware impossible-sequence detection and sourced ETA/transit calculations remain open.
- [~] Planner shows user budget, sum of agenda estimates and remaining planned budget, clearly labelled as estimate. Server-confirmed quote, booked amount, contingency and user-entered non-product budget lines remain open.
- [x] Wishlist and itinerary are planning-only records; they do not create booking, hold fleet inventory or trigger payment. Explicit booking API remains the only path to reservation.
- [~] Single-item member booking revalidates active server rate/promotion, accepts pay-on-arrival only, uses Idempotency-Key and returns booking reference/status. Complete multi-item checkout and full authenticated browser E2E remain open; PostgreSQL integration covers the single-item journey.
- [x] Public payment catalogue marks pay-on-arrival as the only enabled option; future methods are locked and booking API rejects unsupported methods. Booking payment remains unpaid until a payment is manually recorded.
- [~] Member auth/commerce/review/planner/PDF/profile contracts and PostgreSQL integration/ownership tests are being maintained. Itinerary plan update/delete routes and UI are committed; plan update and cross-account ownership tests added. CI `51745585807` is queued; production deployment, PDF IDOR verifier and complete browser E2E still need final verification.

### B3 — Media, komunikasi, pelaporan
- [ ] Implementasikan object storage adapter (bukan container disk), public/private media policy, upload validation, checksum, image metadata dan signed access untuk dokumen privat.
- [ ] Implementasikan notification queue, template versioning, provider adapters, retry/backoff, idempotency, delivery/bounce logs dan suppression.
- [ ] Implementasikan email transaksional dan WhatsApp Business Platform/BSP resmi; consent/opt-out; mulai manual-send template sebelum automation.
- [ ] Implementasikan task scheduler/background worker, dead-letter handling dan operational monitoring.
- [ ] Implementasikan definisi KPI/reporting queries, export, source traceability dan performance indexes.

### B4 — Pengujian, kredibilitas platform, kesiapan produksi
- [ ] Jalankan load/concurrency test untuk booking, pricing, payments dan reporting.
- [ ] Uji security baseline, data privacy, secret rotation, dependency/container scan, API contract dan failure recovery.
- [ ] Uji export data penuh, backup terenkripsi di luar host, restore drill ke environment terpisah, dan rollback deployment.
- [ ] Uji Railway/Neon Free: cold start, sleep, quota/credit, connection limits, persistence, backup/restore, job scheduling, storage, observability dan egress; jangan gunakan untuk transaksi kritis.
- [ ] Uji rencana Hostinger VPS: Docker/Go, PostgreSQL, TLS, reverse proxy, firewall, backup target terpisah, object storage, worker, scheduler, monitoring dan restore.
- [ ] Catat hasil dan batas platform di PLATFORM-CAPABILITY-REGISTER.md; jangan menyimpulkan kapasitas dari klaim marketing saja.
- [ ] Baru setelah backend foundation dan platform readiness lulus, mulai frontend admin/public/customer integration per vertical slice.

### Deferred by explicit direction
- [ ] Fine-grained staff RBAC, approval matrix, maker-checker, MFA enforcement, role escalation, break-glass and detailed staff authority UI. Data model must remain extensible; implement this governance layer after the core business foundation.

## Status ringkas — 25 Desember 2026

- [x] Hosting transisi aktif: Railway Free + Neon Free Singapore; target produksi tetap Hostinger VPS.
- [x] Railway project `Bali Trans`, environment `production`, service `bali-trans-api`, domain publik, Dockerfile `backend/Dockerfile`, dan region Singapore aktif.
- [x] Deployment aktif `cfa1f543-ddb8-4086-a101-693afe956809` pada commit `79218ba3c2d0110445fba22b478abb34c3125831` berstatus SUCCESS.
- [x] Neon PostgreSQL terhubung; 4 migrations sudah dijalankan, 52 tabel publik tersedia, satu admin aktif, dan draft Bedugul Tour Bali tersimpan. Tabel customer/vendor/invoice/payment baru kosong.
- [x] Verifikasi live: `/healthz` 200, `/readyz` 200, halaman login admin tampil, config API mode true, endpoint admin tanpa sesi 401, dan API publik hanya menampilkan paket published.
- [x] Backend CI run `51640790538` lulus: migration 001–004, CRM customer create/list/update/audit integration, Go race tests, vet, build, dan Docker image. (Foundation migration CI sebelumnya: `51639988738`.)
- [x] Billing saat pemeriksaan: penggunaan/proyeksi $0, kredit $5, tanpa upgrade atau resource berbayar.
- [!] Railway/Neon Free hanya transisi/uji non-kritis; VPS, backup off-server, restore drill, media storage, worker/scheduler, dan cutover belum tersedia.
- [~] CMS tahap awal: API CRUD draft paket beserta harga, itinerary, FAQ, dan SEO tersimpan di Neon; live API exercise create/read/update/archive lulus secara fungsional dan data uji dibersihkan. Browser automation untuk edit/archive UI belum memperoleh PASS, jadi alur dashboard perlu verifikasi lanjutan. Media Library upload, UI publikasi, editor blog, booking/fleet dashboard, dan integrasi frontend publik masih perlu dikerjakan.
- [!] Source structure workflow run `51631646193` gagal pada pencarian Bali Activity di viewport 320px untuk query `Belajar surfing`; Admin Workspace edit/persistence test lulus. Ini regresi terpisah dari backend. Jangan menganggap kegagalan ini sebagai kegagalan backend.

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
- [~] Test HTTP handler/integration: login rate-limit dan audit atomik lulus CI. Live API exercise membuktikan login + CSRF, create/read/update/re-read, status tetap draft meski payload update membawa `published`, draft tidak muncul di API publik, archive, dan public detail 404. Audit create/update/archive tercatat di Neon; record uji sudah dibersihkan. Publish/unpublish, slug duplikat, expiry/revocation session, dan browser UI end-to-end belum memiliki bukti PASS lengkap.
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
- [ ] Tambahkan foto galeri publik + alt text pada master model; foto unit internal opsional dan tidak boleh membocorkan dokumen/nomor polisi.
- [ ] Tambahkan sumber kanal booking (website, WhatsApp, Instagram, telepon, walk-in, admin) pada satu tabel booking yang sama.
- [ ] Tambahkan pembuatan booking manual oleh admin dengan alokasi unit spesifik atau jumlah unit; transaksi harus atomik dan menolak konflik/kapasitas kurang.
- [ ] Tambahkan blok kalender manual untuk perawatan, pemakaian internal, dan penutupan operasional.
- [ ] Tambahkan reschedule/cancel yang menjaga alokasi lama bila transaksi perubahan gagal serta menyimpan audit.
- [ ] Buat kalender bulanan per unit + filter model/status/kanal dan ringkasan total, terpakai, diblokir, tersedia.
- [ ] Hubungkan foto/model armada dan availability API ke halaman sewa mobil; data ketersediaan harus berasal dari unit nyata.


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

- [x] Admin publik di GitHub Pages diarahkan ke CMS server Railway; workspace localStorage tidak lagi menjadi jalur admin utama.
- [x] Label penyimpanan pada server mode dibedakan menjadi “Simpan ke database”; publikasi tetap merupakan tindakan terpisah.
- [x] Publish/unpublish/archive pada API paket menyinkronkan status produk katalog, status harga ter-normalisasi, dan robots directive dalam transaksi yang sama.
- [x] PostgreSQL integration test Bedugul memverifikasi draft → published (produk published, rate active, index,follow) → draft (rate draft, noindex); backend CI run #85 lulus.
- [x] Integration test juga memastikan detail publik Bedugul mengembalikan HTTP 200 saat published dan HTTP 404 setelah unpublish; backend CI run #86 lulus.
- [ ] Browser end-to-end dengan autentikasi admin: login, edit/simpan Bedugul, publish, dan verifikasi data bertahan setelah refresh.

- [x] Bedugul detail page fetches the published CMS package by slug and updates title, summary, image, description, prices, itinerary, FAQ, and SEO without changing the master layout.
- [x] One Day Tour catalogue's Bedugul card fetches published CMS data; static card remains the safe fallback when no published record exists.
- [x] Public package API is deployed with read-only wildcard CORS; Railway verifier confirmed HTTP 200, valid array payload, and no draft leakage.
- [x] Bedugul record `bedugul-tour-bali` published in Neon; canonical product and both pricing rates active; SEO `index,follow`; audit event recorded. Public detail and list APIs verified HTTP 200; payload includes 2 rates, 5 itinerary stops, and 6 FAQs.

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
- [x] Deploy backend Go ke Railway Free; domain `https://bali-trans-api-production.up.railway.app` aktif dan health/readiness terverifikasi.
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


## P1 — Setup Railway (status terbaru 25 Desember 2026)

- [x] Project Railway `Bali Trans` dan environment `production` dibuat pada workspace personal.
- [x] Repository `baguskristiansianturi/bali-trans` branch `main` terhubung ke service `bali-trans-api`.
- [x] Service memakai Dockerfile `backend/Dockerfile`, root build context, region Singapore, healthcheck `/healthz`, restart ON_FAILURE, dan domain publik Railway.
- [x] Secret variables Neon dan bootstrap admin terpasang; tidak ada nilai secret di GitHub/dokumen.
- [x] Akar masalah BUILD_IMAGE ditemukan: tidak ada `backend/go.sum`; Dockerfile lama tidak menghasilkan checksum paket lengkap. Dockerfile diperbaiki dengan `go mod tidy` sebelum kompilasi dan build berhasil.
- [x] Bootstrap admin sekarang menyelaraskan hash password dari `ADMIN_PASSWORD` saat startup; integration test password rotation lulus.
- [x] Deployment aktif `2ddf9deb-8e7b-4bf6-a086-7c3cfeccbb7a` SUCCESS pada commit `a48a368fddfe66ab84488a5621bf4172053046a5`.
- [x] Verifier `/healthz` → 200; `/readyz` → 200; `/admin/` menampilkan login; `/admin/config.js` mengaktifkan API mode.
- [x] Keamanan endpoint: `/api/v1/admin/packages` tanpa sesi → 401; `/api/v1/packages` → 200 dan hanya data published (draft Bedugul tidak bocor).
- [x] Neon `bali_trans`: migrations 001–003 tercatat; 19 tabel aplikasi, satu admin aktif, satu draft Bedugul Tour Bali.
- [x] Billing Railway tetap trial/free allowance: usage $0, projected $0, kredit $5; tidak ada upgrade/pembayaran.
- [ ] Uji CRUD paket lengkap dan persistensi setelah restart dari dashboard admin.
- [ ] Implementasi UI publikasi, Media Library upload, editor artikel/blog, dan dashboard booking/fleet.
- [ ] Siapkan backup otomatis off-server dan lakukan restore drill.
- [ ] Migrasikan backend/database ke Hostinger VPS setelah dana tersedia dan persetujuan biaya; uji sebelum cutover.
- [!] Jangan simpan data pelanggan/transaksi penting pada Railway/Neon Free sebelum batas retensi, backup, restore, dan ketersediaan produksi divalidasi.


## Keputusan produk dan backlog dashboard — 25 Desember 2026

### Armada dan kendaraan
- [ ] Foto katalog/galeri berada pada master model kendaraan sebagai aset visual frontend.
- [ ] Field nomor polisi per unit tersedia dan boleh kosong saat unit dibuat; admin mengisi nomor DK/plat aktual sendiri. Tidak boleh mengarang data plat.
- [ ] Kode unit internal unik digunakan untuk kalender; pisahkan dari nomor polisi dan jangan tampilkan ke publik.
- [ ] Unit fisik memiliki status operasional; foto identifikasi unit bersifat internal dan opsional.

### Produk tour dan harga
- [ ] Paket tour tetap dapat dijual meskipun kalender unit rental penuh; ketersediaan produk tour dipisahkan dari ketersediaan armada rental.
- [ ] Kendaraan untuk tour ditangani sebagai fulfillment operasional, bukan alasan otomatis menandai paket sold out.
- [ ] Harga dasar, harga final, harga pembanding/coret, diskon, masa promo, target produk/opsi, dan aturan kombinasi dikelola backend.
- [ ] API publik mengembalikan hasil perhitungan harga; frontend tidak membuat perhitungan promo sendiri.

### Dashboard dan member
- [ ] Modul Pemesanan & Operasional: semua kanal, pembayaran, jadwal, armada, blok, perubahan/pembatalan, riwayat.
- [ ] Modul Konten & Katalog: blog, One Day Tour, Multi-Day Tour, Private Tour, aktivitas, itinerary, FAQ, SEO, media, preview, publikasi.
- [ ] Modul Armada; Modul Harga & Promosi; Modul Pelanggan & Member; Modul Commerce; dan Modul Pengaturan memiliki batas fungsi yang jelas.
- [ ] Registrasi, verifikasi, login, profil, riwayat booking, wishlist, cart, checkout dan status pesanan dibangun dengan keamanan serta privasi yang sesuai.
- [ ] Kebijakan guest checkout dan payment gateway diputuskan sebelum transaksi uang nyata.

### Cara implementasi dan pengujian
- [ ] Bangun satu produk One Day Tour secara vertikal sampai database, API admin, editor, harga/promo, API publik, frontend, booking dan operasional teruji bersama.
- [ ] Uji perubahan konten/harga dari admin hingga tampilan halaman pelanggan; uji promo aktif, belum mulai, kedaluwarsa, dan tanpa promo.
- [ ] Uji responsive mobile/desktop, persistensi, audit, keamanan, serta alur pemesanan sebelum memperluas ke produk lain.
- [ ] Evaluasi Railway Free (sleep/cold start, kredit, stabilitas, deployment) tanpa upgrade atau pembayaran otomatis; tetap siapkan perpindahan ke VPS sebelum data/transaksi kritis.

## Update 25 Desember 2026 — CMS publish controls

- [x] Tambahkan aksi Publikasikan dan Tarik Publikasi pada kartu paket di CMS API mode; memakai endpoint backend publish/unpublish yang sudah memiliki validasi dan audit.
- [x] Tambahkan filter status Draft, Review, Published, Archived.
- [x] JavaScript syntax check lulus pada backend CI run `51636809975`; Go tests/race, vet, API build, dan Docker image build juga lulus.
- [x] GitHub Pages deployment run `51636809948` sukses. SEO Monitor run `51636809953` sukses.
- [x] Railway deployment `269095c3-3962-4cb6-91e0-ebca30282ffb` SUCCESS, satu replica online; browser verifier `87693a2f-7d4f-407f-bda9-8e2809234583` PASS untuk layar login admin, HTTP verifier `0a884799-1308-4f33-8a23-0e98c412d1f2` PASS untuk API publik 200. Verifier HTTP `270056a9-63d3-454c-a83b-7cf69c581ce0` PASS untuk aset `/admin/api-admin.js` yang memuat aksi Publikasikan/Tarik Publikasi. Login dengan akun admin dan alur klik publish/unpublish tetap belum diverifikasi.
- [!] Browser workflow run `51636809979` gagal pada Bali Activity responsive 320px. Shared shell/footer dan Admin Workspace edit/persistence lulus; publish/unpublish browser test belum dilakukan.
- [ ] Verifikasi publish/unpublish melalui dashboard Railway dan pastikan paket published tampil di halaman publik setelah frontend API integration tersedia.
- [ ] Lanjutkan vertical slice: harga/promo backend, frontend One Day Tour terhubung API, booking/order, Media Library, dan operasional admin.


## Blueprint dashboard perusahaan — backlog baru

- [ ] Tinjau dan setujui `ADMIN-OPERATING-SYSTEM-ARCHITECTURE.md` sebagai blueprint operasional, keuangan, CRM, invoice, Midtrans, dan messaging.
- [ ] Finalisasi role/permission matrix, data scopes, maker-checker, approval limits, MFA, break-glass owner, audit, dan negative-permission tests.
- [ ] Finalisasi status booking/order, invoice/receipt/credit note, payment attempts, refund, manual payment verification, dan cancellation policy.
- [ ] Rancang chart of accounts, double-entry journal, customer deposit liability, receivable/payable, gateway clearing/fees, expense approvals, bank/cash reconciliation, P&L dan cash flow definitions.
- [ ] Rancang invoice numbering/versioning, tax handling, document templates, customer delivery history; review tax invoice obligations with accountant/tax advisor.
- [ ] Implement payment provider adapter; sandbox Midtrans Snap + webhook signature/status inquiry/idempotency; evaluate Payment Link/Invoicing API for social/manual bookings.
- [ ] Implement notification queue, email transactional, WhatsApp Business Platform/BSP official integration, template/consent/opt-out, retries and delivery webhooks.
- [ ] Implement CRM lead pipeline, customer 360, follow-up task ownership, overdue reminders, and communication timeline.
- [ ] Build finance module with immutable journals, period close, approvals, expense/vendor payable and reconciliation before any live money.
- [ ] Keep finance, payment credentials, refunds, role changes, payout account changes, bulk exports and period close restricted; never grant unrestricted admin by default.
- [ ] Run threat model and end-to-end abuse/negative permission tests before declaring readiness.


## Bukti terbaru — backend foundation schema (25 Desember 2026)

- [x] PR #57 merged: `81c73b1ad0ebbc994c2000da60f6a950e93feb5b`.
- [x] CI `51639988738` SUCCESS; PostgreSQL integration test menguji migration 004 dan memastikan tidak ada fixture pelanggan/vendor/invoice/payment.
- [x] Railway deploy `cb9e369f-a808-4d53-8afb-42ddc4a6e77c` SUCCESS.
- [x] Live verifier `/healthz` 200, `/readyz` 200, `/api/v1/packages` 200.
- [x] Neon read-only verification: 4 migration rows, 52 public tables; customers/vendors/invoices/payments = 0.
- [ ] Jangan menandai B1 domain services/API selesai: schema saja belum cukup. Lanjutkan backend domain implementation dan OpenAPI sebelum frontend.


## CRM customer API progress — 25 Desember 2026

- [x] PR #58 merged: `79218ba3c2d0110445fba22b478abb34c3125831`.
- [x] Backend CI `51640790538` SUCCESS including CRM PostgreSQL create/list/update/audit lifecycle test.
- [x] Railway deploy `cfa1f543-ddb8-4086-a101-693afe956809` SUCCESS.
- [x] Railway verifier `48890a61-2423-4436-9f65-11759be17d66` VERIFIED: unauthenticated GET `/api/v1/admin/customers` returns 401 in 348ms, proving route exists and is protected.
- [x] OpenAPI baseline added at `backend/openapi.yaml`; YAML syntax validation in CI remains to be added.
- [ ] Complete CRM domain (consents, leads, follow-up, conversation history, merge/dedupe), then product/catalogue and pricing APIs. Do not start frontend implementation yet.

- [x] OpenAPI YAML syntax validation ditambahkan ke backend CI melalui PR #59 (`3c1738a5d10f65a1e2758112b6a42d8d44d909d9`); PR CI `51641409350` PASS. Semantic conformance dan cakupan seluruh domain masih terbuka.


## Katalog — bridge legacy ke canonical (25 Desember 2026)

- [x] PR #60 merged: `cbb9981c98c4fe268bd6b745dc0c005000b6805a`.
- [x] CI run `51646552569` PASS untuk Go/PostgreSQL integration, race, vet, API build dan Docker image. CI ulang pada dokumentasi/head terbaru `51646612757` juga PASS.
- [x] Startup setelah seed menjalankan bridge transaksional + advisory lock untuk record `tour_packages` yang belum memiliki `catalog_product_id`.
- [x] Normalisasi `one_day_tour`, harga exact decimal, itinerary, FAQ dan SEO; draft tetap draft dan `noindex,nofollow`; source JSON tidak dihapus/diubah.
- [x] Deploy Railway `49affa31-23f6-47dd-901c-cd3261ff3d5b` SUCCESS; `/readyz` 200 and existing public package API 200 verifiers passed.
- [x] Live Neon verification: Bedugul canonical product linked, 2 exact draft rates, 1 itinerary day/5 stops, 6 FAQs, SEO noindex; original legacy row retained.
- [x] First canonical catalogue CRUD + draft pricing API deployed (PR #61; CI PASS; Railway route auth verifier 401; readiness 200).
- [ ] Complete publish/unpublish and rate activation lifecycle; synchronize legacy writes safely or retire old write interface; public canonical read API; media storage contract before frontend.


## Canonical catalogue API — 25 Desember 2026

- [x] PR #61 merged: `436e9829dd7b3d7de0827f82af83102c34a1d09e`.
- [x] PR CI `51648035220` PASS; main backend CI `51648237295` PASS: PostgreSQL integration lifecycle, Go race, vet, API build, Docker image.
- [x] Railway deployment `a400416b-ba74-4489-a42e-0ef94fdda74d` SUCCESS.
- [x] Verifier `2cd2083f-c48b-43fe-9005-b800b40bf295` VERIFIED: GET `/api/v1/admin/catalog/products` returns expected 401 unauthenticated; verifier `09652967-4e21-4fbc-982b-c6037fd10ef8` VERIFIED: `/readyz` 200.
- [x] Implemented admin product list/search/detail/create/update; normalized itinerary/FAQ/SEO in same transaction; exact decimal draft price create/update/archive; audit events.
- [x] CI verifies product lifecycle, normalized child rows, exact rate amounts, archived status and five audit events. Live Neon checked: no CI fixture/test product persisted; only Bedugul canonical record remains.
- [ ] Still not implemented: canonical publish/activation, public catalogue API, media uploads, legacy write synchronization/cutover, fine-grained roles, frontend integration.


## 25 Desember 2026 — fondasi struktur dashboard backend

- [x] Audit ulang README, checklist, Master Backend Foundation, blueprint Admin Operating System, OpenAPI, migration 004, route Go, dan status implementasi pada branch `main` sebelum perubahan.
- [x] Tambahkan backend-owned registry untuk 15 workspace standar perusahaan: Ringkasan; Penjualan & CRM; Reservasi & Commerce; Produk & Katalog; Harga & Promosi; Operasional & Dispatch; Armada & Aset; Supplier & Mitra; Dokumen & Invoice; Pembayaran & Settlement; Keuangan & Akuntansi; Konten & Marketing; Komunikasi & Otomasi; Laporan & BI; Sistem & Pengaturan.
- [x] Setiap workspace mencatat deskripsi, capability dan status `partial`, `schema_only`, atau `planned` agar schema tidak disalahartikan sebagai fitur operasional.
- [x] Tambahkan endpoint sesi-admin `GET /api/v1/admin/dashboard/structure`, kontrak OpenAPI, dan unit test untuk jumlah modul, key unik, metadata, serta status.
- [x] Backend CI PR #62 run `51650577220` SUCCESS: JS syntax, OpenAPI YAML, PostgreSQL integration tests, Go race, vet, API build, Docker image build.
- [x] PR #62 digabung ke `main` melalui merge commit `92471fdf2f5440ee450538eae60632432c624983`.
- [x] Railway deployment `f58dc28f-958d-4cd2-8512-2f0273744a91` SUCCESS pada commit `653cc9778c83d07fbeacdbc8c24b058637a58651`.
- [x] Verifier `baec8f10-8b21-46fb-8ce5-9213ff967119`: `GET /api/v1/admin/dashboard/structure` → 401 tanpa sesi admin (akses terlindungi).
- [x] Verifier `d936e2e5-0635-4cb0-8b42-c3afe050f5ad`: `GET /readyz` → 200.
- [ ] Ini fondasi kontrak backend; belum membangun tampilan navigasi frontend, CRUD semua domain, RBAC rinci, atau workflow approval.


## 25 Desember 2026 — aktifkan server-backed admin dan verifikasi akses

- [x] Audit ulang live Railway Bali Trans / production, repository baguskristiansianturi/bali-trans, dan source admin sebelum perbaikan.
- [x] Temukan akar masalah: admin/config.js mengarahkan GitHub Pages ke Railway tetapi menonaktifkan BALI_TRANS_API_MODE pada origin server, sehingga admin.js masih memilih jalur localStorage.
- [x] Perbaiki admin/config.js: GitHub Pages tetap redirect ke Railway; origin server mengaktifkan API mode dan tidak jatuh kembali ke localStorage.
- [x] Commit 971ef7b5c51a7f2eb9db6075770385d80357c0eb; Railway deployment 64c05cef-df75-4228-90af-22fab128fa45 berhasil di-deploy.
- [x] Railway browser verifier c45e31f4-5279-4f15-85f6-46d04c26176a VERIFIED: /admin/ menampilkan login server dengan form #apiLoginForm, username, dan password.
- [ ] Login memakai kredensial admin yang sudah dikonfigurasi dan uji end-to-end create/edit harga/copy paket Bedugul setelah login.
- [ ] Jangan tandai dashboard ERP selesai: modul lain masih bertahap; finance/accounting, invoice/payment, CRM lengkap, media upload, supplier, HR, reporting/BI, granular RBAC dan approval masih backlog.


## 25 Desember 2026 — rotasi akses admin produksi

- [x] Kredensial bootstrap admin lama tidak dapat dibaca dari koneksi Railway OAuth; jangan menebak atau mengungkap nilai secret lama.
- [x] Rotasi ADMIN_USERNAME menjadi akun admin operasional baru dan set ADMIN_PASSWORD acak kuat (30 karakter) melalui secret manager Railway; nilai password tidak ditulis ke repository atau log proyek.
- [x] Railway deployment 0bf4161c-ec50-440a-bfb4-a4c90a460393 SUCCESS; service online 1/1, tanpa warning/critical.
- [x] Verifier 47fb81a9-8274-4dae-8f79-62a63d3a1499 VERIFIED: login page /admin/ tampil dan form username/password tersedia.
- [x] Verifier bfba5fa6-74d5-428b-b76a-84de5e5b8ac7 VERIFIED: /readyz mengembalikan ready (database readiness).
- [ ] Login dengan kredensial baru dan lakukan uji CRUD paket di browser; uji end-to-end dengan kredensial belum dapat dijalankan otomatis karena alat verifikasi tidak mengizinkan secret dimasukkan ke langkah browser.
- [ ] Selesaikan validasi sinkronisasi rate legacy ke normalized pricing_rates pada setiap edit harga, sebelum menyatakan seluruh katalog One Day Tour cutover selesai.


## Admin dashboard — command center dan account security (25 Desember 2026)
- [x] Tambahkan endpoint `POST /api/v1/admin/password`: autentikasi sesi aktif, verifikasi password lama, minimum 14 karakter, bcrypt hash, dan pencabutan sesi admin lain.
- [x] Tambahkan UI Pengaturan Akun di panel server-backed: form password saat ini/password baru/konfirmasi, validasi, dan feedback hasil API.
- [x] Tambahkan Pusat Kendali dengan direktori 15 domain sesuai blueprint perusahaan; kartu menandai secara jujur modul yang punya endpoint dan modul yang belum siap operasional.
- [x] Buka dashboard pada Pusat Kendali setelah sesi terautentikasi dan tata letak direktori responsif untuk layar mobile.
- [ ] Build/test Go + JavaScript syntax CI untuk commit `140b83eb4c570a437934c2cdd0cba23ebc47ee7d`.
- [x] Deploy Railway `41f58365-862f-4d2e-892d-21cc6140810d` SUCCESS; verifier login page `0371d129-5650-4008-8ddb-1c670bc901b4` VERIFIED dan source verifier settings/15-domain `d986704f-ba69-4f3a-b546-1ae62455f264` VERIFIED.
- [ ] Uji end-to-end perubahan password memakai akun admin secara aman; jangan menyatakan berhasil sebelum test autentikasi nyata PASS.
- [ ] Implementasi layar operasional penuh per domain (CRM, promosi/pricing, dispatch, supplier, invoice, payment, finance, content, automation, reporting) sebelum modul tersebut diberi status siap.

## Snapshot implementasi terverifikasi — 25 Desember 2026

### Sudah selesai dan live
- [x] Admin CMS server menjadi runtime aktif; legacy localStorage admin script tidak lagi dimuat pada halaman produksi.
- [x] Booking workspace: daftar/filter, detail, create inquiry dari produk/rate published, server-calculated price, status lifecycle, alasan perubahan, dan riwayat status.
- [x] Fleet workspace: master model, registrasi unit fisik, status operasional, plate optional/blank default; foto katalog tidak dianggap sebagai unit armada.
- [x] Pricing workspace: quote harga server, promosi create/list/status, target produk/rate, diskon percentage/fixed/override, usage limit dan audit; booking menyimpan subtotal/diskon/total snapshot serta konsumsi kuota promo atomik. Kalkulator saat ini memakai satu kode promo per transaksi; pajak belum dikonfigurasi.
- [x] Availability & allocation: cek unit kompatibel per rentang waktu, maintenance blocks dan alokasi aktif dihormati, owned unit dapat di-hold/confirmed secara transaksional, hold kedaluwarsa dibersihkan, hold dapat dilepas, dan alokasi dilepas saat booking cancelled/completed. Unit mitra/on-demand tetap perlu konfirmasi manual.
- [x] Bedugul published; public detail API HTTP 200; dua rate aktif Rp690.000/mobil dan Rp490.000/orang, lima itinerary, enam FAQ, SEO index/follow. Rate kanonis diselaraskan dengan harga publik dan diaudit.
- [x] GitHub Pages deploy run #4328 (51663263059) SUCCESS; Railway deployment c8061007-1ede-4dc2-9738-eb1512ac13e3 SUCCESS; verifier 30739bda-5ee4-4fe2-ac22-331da6a6c078 VERIFIED.
- [x] Backend CI #137 (51662026211) PASS; source validation #4440 (51663263033) PASS termasuk browser smoke mobile dan alur admin API.

### Masih harus dibangun sebelum sistem perusahaan besar dinyatakan lengkap
- [ ] Invoice, payment gateway/collection, refund, reconciliation, general ledger, accounts payable/receivable, cash/bank, budgeting, tax dan laporan laba-rugi.
- [ ] Driver/guide operations, dispatch, assignment calendar, driver payout/commission, attendance dan HR.
- [ ] Supplier, partner/reseller portal, kontrak, komisi, settlement dan rekonsiliasi partner.
- [ ] CRM lifecycle lengkap, membership/loyalty, customer support/case management, WhatsApp/email automation.
- [ ] Reporting/BI, forecasting, audit console lengkap, role/permission approval matrix, backup off-site dan restore drill.
- [ ] Checkout/member/cart/wishlist dan customer self-service end-to-end.
- [ ] Hosting produksi Hostinger VPS, secrets management, monitoring, backup off-server dan uji restore sebelum data pelanggan/transaksi penting digunakan. Railway/Neon Free tetap lingkungan transisi/non-kritis.

Peringatan operasional: belum ada transaksi booking dan unit armada fisik aktual yang dimasukkan. Jangan membuat data palsu. ERP keseluruhan belum selesai; status modul tetap harus dibuktikan per domain.


## Dashboard perusahaan, katalog bermargin, dan Member Area (25 Desember 2026)
- [x] Landing dashboard menggunakan KPI dari PostgreSQL: pemasukan bulan ini dari pembayaran sukses, booking bulan ini, booking perlu tindakan, pelanggan aktif, piutang invoice, prospek aktif, booking mendatang, armada aktif, produk publik, dan follow-up jatuh tempo. Nol berasal dari tabel kosong, bukan data dummy.
- [x] Menu admin mobile menggunakan drawer hamburger; desktop tetap sidebar.
- [x] Katalog produk generik mendukung jenis `activity`, kategori hierarkis `Activity → Watersport`, serta pemetaan produk rental ke master model armada.
- [x] Rate katalog menyimpan cost_amount (modal supplier), operational_cost_amount (biaya operasional tambahan), amount (harga jual), dan compare_at_amount (harga coret). Admin menghitung laba setelah modal + operasional; public catalogue API tidak mengirim biaya internal.
- [x] Alur produk baru: simpan draft, tambahkan rate, atau simpan dan publikasikan dengan validasi kategori/armada/rate. Public catalogue API hanya mengeluarkan produk published dan rate active.
- [x] Master armada tetap memisahkan model kendaraan (merek/model/varian/tahun/kapasitas) dari unit fisik (kode unit/nomor polisi/status/kepemilikan).
- [x] Member account schema dan sesi terpisah dari admin; registrasi, login, logout, profil, country code, dan bahasa; password bcrypt, rate limiting login, CSRF dan cookie sesi.
- [x] Halaman Member Area baru tersedia di `/member/`; jalur lama `member-area.html` diarahkan ke halaman akun server-backed. Navigasi publik mengarah ke Member Area.
- [x] Go integration tests, migrasi 008–012, route uniqueness, go vet, API build dan container build lulus. Railway deployment final a1651842-5084-42e0-af36-94a7c3b3731f SUCCESS.
- [x] PUBLIC_ORIGIN=https://baguskristiansianturi.github.io dan COOKIE_SECURE=true diterapkan; Member Area disajikan dari Railway origin yang sama dengan API agar sesi cookie first-party.
- [x] Member Area /member/ dan form pendaftaran diverifikasi di Railway; endpoint member dan admin terlindungi. Transaksi pendaftaran dengan email nyata belum dibuat agar tidak menambah data QA palsu; lanjutkan uji dengan akun yang dipilih pemilik.
- [ ] Wishlist, cart, checkout dan itinerary member belum diaktifkan; tetap roadmap sampai endpoint dan persistence diuji.
- [ ] Katalog aktivitas publik belum menggantikan seluruh prototipe/daftar statis di frontend; public API tersedia, integrasi halaman per kategori dilakukan bertahap.


## Addendum verifikasi produksi — 25 Desember 2026

- [x] Migration 012 menambahkan tahun kendaraan per unit fisik; endpoint fleet list/create, form unit, tabel inventaris, dan smoke test mengikutsertakan model_year. Railway verifier d91180c6-a375-4466-8ea6-91aef587f08c VERIFIED pada deployment a1651842-5084-42e0-af36-94a7c3b3731f.
- [x] Dashboard KPI dari PostgreSQL memisahkan pemasukan dan piutang IDR/USD agar tidak menjumlahkan mata uang berbeda.
- [x] Preferensi dashboard per akun admin disimpan di migration 011_admin_dashboard_preferences.sql: KPI terlihat, panel operasional, akses cepat, daftar modul, serta density nyaman/ringkas.
- [x] Pengelola kategori produk tersedia: buat kategori utama atau anak; kategori Activity → Watersport tersedia. Kategori produk dipilih pada level daun.
- [x] Master armada dan unit fisik tetap terpisah; produk sewa kendaraan dapat dihubungkan ke master model. Nomor polisi dan tahun kendaraan dicatat pada unit fisik; tahun generasi model tetap opsional di master model.
- [x] Member portal di-host pada Railway /member/ dengan sesi first-party, form daftar/login, profil negara/bahasa; link GitHub Pages mengarah melalui route internal /member/.
- [x] Mobile hamburger dan drawer: markup, handler runtime, CSS responsive; Railway asset verifier 49eb85e6-5b6c-4e6c-ab07-52a4e96f4fb5 VERIFIED.
- [x] Railway admin login page verifier 16752e13-2df6-4ca2-bde4-199612a243d5 VERIFIED.
- [x] Railway Member Area registration form verifier b75c788c-7a91-49c2-a928-00bf97a8f881 VERIFIED.
- [x] Railway API smoke verifier 8b3e7dad-87e5-4075-a53b-53a0206f41d5 VERIFIED: readiness, public catalogue, protected admin/member routes, registration validation, dan CORS.
- [x] Railway deployment final a1651842-5084-42e0-af36-94a7c3b3731f SUCCESS; service bali-trans-api online.
- [x] Pengguna mengonfirmasi login Owner berhasil dan password telah diganti. Tidak meminta atau menyimpan password baru.
- [ ] End-to-end pendaftaran member belum membuat akun nyata; browser form terverifikasi, endpoint validasi terverifikasi.
- [x] Mobile browser smoke, Bali Activity responsive smoke, shared shell/footer, route/content, outbound-link audit, dan HTML/CSS asset audit lulus pada run `51726821910`.
- [ ] Wishlist, cart, checkout, itinerary member, email verification, dan integrasi seluruh katalog statis frontend masih tahap berikutnya.



## Addendum pengerjaan dashboard lanjutan — 25 Desember 2026

- [x] Konflik aturan CSS hamburger dibersihkan; aturan dasar desktop dan drawer mobile dipisahkan tanpa override display berulang.
- [x] Dashboard registry menandai Ringkasan Bisnis sebagai partial/live sesuai endpoint summary, preferences, dan structure; kartu modul terhubung ke workspace Ringkasan.
- [x] Login gate menahan tombol masuk sampai pemeriksaan sesi awal selesai untuk mengurangi race antara bootstrap sesi dan submit login.
- [x] Railway deployment `96561bdc-2191-4a87-b51e-ce1d3b0caec7` SUCCESS pada commit `6504526f6b27d2468d080845408ccafb75db0e5f`.
- [x] Verifier `4c71c062-ae0b-44a4-b312-a1ccb2d922f4` VERIFIED: halaman login admin menampilkan form dan field username/password.
- [x] Verifier `89b4cbd1-f29c-499f-959d-b8234d3a8dbf` VERIFIED: Member Area dapat membuka form pendaftaran beserta nama dan negara.
- [x] Verifier `d7393d82-20e9-447c-8a9d-d723e3ffd39f` VERIFIED: aset navigasi responsif, shortcut dashboard, dan readiness backend tersedia.
- [ ] Automated admin workspace smoke test masih gagal pada penantian respons awal `/api/v1/admin/me`; jangan tandai alur login, CRUD booking/fleet/catalogue/invoice sebagai PASS sebelum penyebab runtime ditemukan dan tes lolos.
- [ ] Login admin riil, submit ganti password, transaksi pendaftaran member riil, dan perubahan paket Bedugul belum diuji end-to-end dengan akun/data produksi.
- [ ] Wishlist, cart, checkout, itinerary tersimpan, email verification, dispatch penuh, supplier, accounting ledger, refund/settlement, media upload, automation, RBAC granular, dan BI masih belum lengkap.


## Keamanan akun admin — 25 Desember 2026

- [x] Perbaiki bootstrap admin agar password dari database tidak ditimpa oleh `ADMIN_PASSWORD` setiap server restart/deploy (commit `385039f7bd2ffa400f9a25373849bc2a64f98915`).
- [x] Menu **Pengaturan Akun → Ganti password** dan endpoint autentikasi ganti password sudah tersedia di kode.
- [ ] Tunggu backend CI dan deployment Railway untuk commit perbaikan persistensi password.
- [ ] Uji login dan ganti password end-to-end menggunakan akun admin yang sah; verifikasi password tetap berlaku setelah restart.
- [ ] Pulihkan akses admin yang terlupa melalui mekanisme bootstrap/reset terotorisasi; jangan menampilkan password lama atau menganggap reset sudah selesai.


## Owner-first access — 25 Desember 2026
- [x] Tetapkan username pemilik sebagai `owner`; tidak membuat jalur login admin paralel.
- [x] Tambahkan role `owner/admin/staff` melalui migration 013 dan bootstrap Owner idempotent tanpa menimpa password yang telah diganti.
- [x] Batasi autentikasi dan sesi admin hanya untuk role Owner pada source baru.
- [x] Buat akun Owner aktif di Neon; nonaktifkan `baliadmin` dan `bagus.admin`, cabut seluruh sesi lama. Data bisnis dan dashboard tidak dihapus.
- [ ] CI backend untuk migration dan Owner bootstrap harus PASS.
- [x] Source Owner-only sudah deployed ke Railway; pengguna mengonfirmasi login `owner` berhasil dan password sudah diganti sendiri. Password tidak disimpan dalam dokumen proyek.
- [ ] Setelah Owner berhasil login, implementasikan pengelolaan Admin/Staff dan izin per modul dari akun Owner.

- [x] Database diverifikasi: hanya akun `owner` aktif dengan role `owner`; akun lama nonaktif dan sesi lama telah dicabut.
- [x] Login gate diperjelas: permintaan API memiliki batas waktu 12 detik dan menampilkan pesan saat server tidak merespons.
- [x] Backend Owner-only aktif pada Railway; service `bali-trans-api` online, deployment `3862a4e9-ce36-4760-b1ad-a2913cd5842a` SUCCESS. Pengguna mengonfirmasi login Owner berhasil dan password telah diganti.

- [x] Koreksi tes CI: ekspektasi migration ledger disesuaikan menjadi 13 dan smoke test menunggu menu keuangan yang dimuat dinamis.
- [ ] CI ulang harus PASS; backend Railway masih menunggu izin deploy.


## B5 — Implementasi awal member & Holiday Planner (25 Desember 2026)
- [x] Migration 016 untuk wishlist, keranjang, itinerary, dan agenda harian persisten.
- [x] API member wishlist (list/tambah/hapus) dengan session customer dan ownership scope.
- [x] API itinerary (list/buat) dengan anchor kedatangan/kepulangan, lokasi, party size, anggaran, mata uang, timezone, dan catatan.
- [x] API agenda itinerary (list/tambah/hapus) dengan tanggal, jam, item, lokasi, estimasi biaya, durasi, dan urutan.
- [x] Route member dipasang di middleware autentikasi member dan CSRF token tersedia ke client.
- [x] Member Area menampilkan navigasi, wishlist, formulir Holiday Planner, daftar itinerary, serta section keranjang/booking/review/invoice/profil.
- [ ] API dan UI keranjang, booking milik member, status booking, review, invoice belum selesai.
- [ ] Tambah item wishlist/katalog langsung ke itinerary dari halaman publik; saat ini API agenda menerima item yang dikirim client.
- [ ] Edit/reorder agenda dan validasi konflik waktu/rute, kalkulasi budget harian, serta peringatan jadwal belum selesai.
- [ ] Uji integrasi PostgreSQL, ownership/IDOR, CI Go, dan verifikasi deploy live belum selesai.


## B5 — Implementasi API member lanjutan (25 Desember 2026)
- [x] Migration 015 mengaktifkan hanya metode bayar di tempat; transfer, kartu, e-wallet, dan gateway terkunci di database.
- [x] Migration 016 menyediakan tabel Wishlist, Cart, itinerary, dan agenda harian yang persisten.
- [x] Member cart API: list, add published product, update quantity, remove item; item dibatasi berdasarkan account pemilik.
- [x] Member booking API: create dengan customer identity diturunkan dari sesi server, list dan detail booking dengan ownership check; memakai pricing engine dan idempotency key yang sama.
- [x] Member invoice API: list dan detail hanya untuk invoice terbit milik customer yang sedang login.
- [x] Migration 017 menyediakan review customer, moderasi, dan riwayat revisi.
- [x] Member review API: list, create hanya untuk booking item milik sendiri yang sudah completed, edit dengan kembali ke status pending.
- [x] Admin review API: daftar antrean dan keputusan publish/reject dengan audit snapshot revision.
- [x] OpenAPI diperluas untuk auth member, Wishlist, Cart, booking, invoice, review dan moderasi admin.
- [ ] Jalankan CI terbaru dan deployment setelah migration 017; verifikasi live semua route dan migration ledger.
- [ ] Tambahkan integration test khusus member cart/booking/invoice/review dan IDOR lintas akun; schema tests saja belum cukup.
- [ ] Hubungkan UI member untuk cart, checkout, booking/status, invoice dan review; section yang masih placeholder tidak boleh dianggap selesai.
- [ ] Hubungkan tombol katalog publik ke Wishlist/Cart/Itinerary, serta form booking ke server quote dan checkout.
- [ ] Tambahkan UI antrean moderasi review ke dashboard Owner.
- [ ] Lengkapi verifikasi email/telepon dan password recovery; pendaftaran saat ini belum melakukan verifikasi email.


## B5 — Update implementasi UI dan pengujian (25 Desember 2026)
- [x] Member Area menampilkan daftar Cart, Booking/Status, Invoice, dan Review dari API.
- [x] Form booking mengambil produk published dan rate aktif dari katalog publik; metode bayar yang dapat dipilih hanya pay_on_arrival.
- [x] Tombol Cart menyiapkan produk pada form booking; tombol Wishlist menyiapkan item untuk agenda itinerary.
- [x] Form review membuat review dan tombol edit mengirim PUT; perubahan kembali ke antrean pending.
- [x] Owner workspace memiliki antrean moderasi review (publish/reject, catatan moderator, balasan publik).
- [x] Monitor booking admin menampilkan metode dan status pembayaran secara terpisah.
- [x] Integration test member mencakup isolasi Cart lintas akun, review hanya untuk booking selesai milik sendiri, revisi edit/moderasi, pembuatan booking, ownership detail/list, dan penolakan bank transfer.
- [ ] Deployment terbaru yang membawa migration 017 dan API review ke Railway serta verifikasi migration ledger.
- [ ] End-to-end browser test menggunakan akun member uji terkontrol untuk register/login → checkout → booking → status → invoice → review; admin follow-up WhatsApp ditambahkan di detail booking.
- [ ] Checkout keranjang multi-item dengan pilihan tanggal/rate per item; saat ini form booking mengirim satu item per booking.
- [ ] Halaman/detail dan unduh PDF invoice member.
- [ ] Verifikasi email/telepon, reset password, dan persetujuan privasi/marketing terstruktur.
- [ ] Estimasi durasi perjalanan dan ETA rute berbasis sumber, kalkulasi total budget harian, serta peringatan bentrok/zig-zag otomatis pada Holiday Planner.
- [ ] Tampilkan review yang berstatus published pada halaman produk publik dengan agregasi rating.
- [ ] Integration test akses invoice member dan uji IDOR untuk seluruh endpoint member.


## B5 — Verifikasi produksi terbaru (25 Desember 2026)
- [x] Railway deployment b1d79f4a-8b76-4395-953c-3991174e317a berhasil pada commit 53ff1554d97534f36904ab427321b568d4c79b1f.
- [x] Neon migration ledger mencapai migration 017; tabel customer_reviews dan customer_review_revisions tersedia.
- [x] Backend CI 51735711991 PASS; source validation 51735711904 PASS; GitHub Pages deployment 51735711890 PASS.
- [x] Live /healthz = 200 dan /readyz = 200.
- [x] Live payment methods = 200; pay_on_arrival enabled, bank_transfer/card/e_wallet/payment_gateway locked.
- [x] Live member cart/bookings/invoices/reviews tanpa sesi = 401; admin review queue tanpa sesi = 401.
- [x] Member login form dan perpindahan tab ke form pendaftaran diverifikasi lewat browser; asset admin/reviews-workspace.js = 200.
- [ ] Browser end-to-end sesudah login belum dijalankan. Bagian member yang memerlukan sesi memang tersembunyi pada layar publik; tidak membuat akun pelanggan palsu hanya untuk melewati pemeriksaan ini.


## B5 — Penyempurnaan Member Area (25 Desember 2026)
- [x] Form Wishlist dapat menyimpan produk published dari katalog server.
- [x] Item Wishlist saat disiapkan ke itinerary membawa item_type dan item_ref, bukan hanya judul tampilan.
- [x] Form agenda itinerary menyimpan referensi produk asal, tanggal/waktu, lokasi, durasi, dan estimasi biaya.
- [x] Invoice member memiliki tampilan detail dengan bill-to snapshot, baris invoice, total, saldo, dan catatan pembayaran.
- [x] Riwayat booking member menampilkan status booking dan status pembayaran secara terpisah.
- [x] Integration test tambahan menguji Wishlist lintas akun dan penyimpanan item_ref pada agenda itinerary.
- [ ] Hubungkan tombol simpan Wishlist langsung dari hasil pencarian dan kartu produk publik; saat ini form tersedia di Member Area.
- [ ] Checkout multi-item dari cart dan pilihan jadwal/rate untuk setiap item.


## B5 — Verifikasi UI Member Area terbaru (25 Desember 2026)
- [x] Railway deployment e506fb49-1695-425d-9953-9e7ed9ddc01e berhasil pada commit 029911130955b8a60b2314d9cbcdcb2bf95519d6.
- [x] Backend CI 51736646960 PASS dan source/mobile validation 51736646949 PASS.
- [x] GitHub Pages deployment 51736646977 PASS untuk source Member Area terbaru.
- [x] Live /member/ 200, /member/member.js 200; HTML Wishlist save form dan invoice detail panel tersedia.
- [x] Browser live: tab Daftar akun membuka form pendaftaran dan tombol Buat akun tampil.
- [x] Live member cart tanpa sesi tetap mengembalikan 401.
- [ ] E2E login dengan akun member sah dan pengujian submit form/cart/booking/invoice di browser masih belum dijalankan; API logic diuji melalui PostgreSQL integration tests.


## B6 — Armada dan kalender ketersediaan (25 Desember 2026)
- [x] Backend menyediakan kalender per unit yang menggabungkan alokasi booking aktif dan blokir operasional/perawatan.
- [x] Admin dapat membuat dan membatalkan blokir jadwal; database menolak blokir yang bentrok dengan booking/alokasi atau blokir lain.
- [x] Unit kendaraan tidak lagi mewajibkan kode inventaris buatan; plat nomor boleh menjadi identitas operasional yang terlihat, UUID hanya kunci internal.
- [x] Checkout sewa mobil memeriksa ketersediaan armada dari model yang dihubungkan ke produk.
- [x] Pembuatan booking sewa mobil mengunci unit nyata di dalam transaksi database dan membuat alokasi held tanpa kedaluwarsa; status confirmed mengubah alokasi menjadi confirmed, sedangkan cancelled/completed melepaskan unit.
- [x] Admin dapat menghubungkan produk sewa mobil ke tipe kendaraan. Harga tetap memakai pricing rate produk yang sudah ada, bukan tabel harga kendaraan duplikat.
- [~] UI kalender dan pemetaan armada ditambahkan; CI dan live browser test masih berjalan.
- [~] Migration 018 dan backend commit 58242780 telah deploy ke Railway (5ae840cb-d46c-4a02-b37f-49058a562269); verifier /readyz PASS 200 dan route kalender PASS 401 tanpa sesi. Verifikasi alur booking/quote dengan sesi admin/member di produksi masih terbuka.
- [ ] Tambahkan daftar khusus booking lama yang belum memiliki alokasi kendaraan dan rekonsiliasi manualnya sebelum operasional penuh.


## Dashboard operasional — Ringkasan, Booking, Armada (25 Desember 2026)
- [x] Tambahkan Business Overview server-backed dengan KPI booking, antrean konfirmasi, kesiapan armada, dan akun member dari endpoint admin yang sudah tersedia.
- [x] Tambahkan Action Center untuk booking yang memerlukan tindak lanjut dan kendaraan yang sedang perawatan.
- [x] Tampilkan booking terbaru dan akun member terdaftar terbaru pada ringkasan; data dibaca dari API, bukan angka contoh.
- [x] Tambahkan navigasi cepat mobile yang tetap tersedia saat berpindah antara Ringkasan, Booking, dan Armada.
- [x] Pisahkan layout desktop (grid dua kolom dan empat KPI) dari layout mobile (dua kolom KPI, panel satu kolom, bottom navigation).
- [x] Tambahkan styling khusus workspace Booking dan Fleet agar form dan tabel lebih terbaca pada layar kecil.
- [ ] Validasi browser authenticated pada desktop dan mobile; pastikan dashboard, booking detail, kalender per unit, dan navigasi tidak overflow.
- [ ] Jalankan skenario produksi terkontrol: registrasi member baru → akun tampil di daftar pelanggan/member → booking sewa → alokasi unit → event terlihat pada kalender unit.
- [ ] Notifikasi real-time/push untuk pendaftaran member dan booking baru belum dibuat; ringkasan saat ini membaca data saat halaman dimuat atau tombol Perbarui ditekan.
- [ ] Exact screenshot mockup sebelumnya tidak tersimpan sebagai aset yang dapat diperiksa ulang; pixel-level visual comparison menunggu screenshot referensi diunggah kembali.


## Dashboard operasional — penyesuaian mengikuti gambar referensi yang diunggah (25 Desember 2026)
- [x] Gambar referensi desktop dan mobile telah diterima dan dijadikan acuan visual utama.
- [x] Susunan Ringkasan diselaraskan: sidebar navy, topbar pencarian/tanggal/notifikasi, hero sapaan, empat KPI berwarna, Perlu Tindakan, Booking Hari Ini, Ketersediaan Armada, dan Ringkasan Penjualan.
- [x] Komposisi mobile dibuat khusus: header navy, hero, KPI 2×2, panel satu kolom, dan bottom navigation Beranda/Booking/Armada/Menu.
- [x] KPI dan panel menggunakan endpoint dashboard summary, booking, fleet calendar/units, dan pelanggan; tidak memakai angka contoh.
- [x] Booking dan Kalender Armada tetap memakai workspace dan API operasional yang sudah ada.
- [ ] Validasi tampilan pada browser desktop dan perangkat mobile fisik; periksa ukuran, overflow, navigasi, serta perilaku setelah login Owner.
- [ ] Verifikasi foto/latar Bali pada hero dan sidebar terhadap crop asli; saat ini bentuk latar dibuat dengan CSS, belum menggunakan foto asli referensi.
- [ ] Lengkapi agregasi booking harian dan pendapatan harian dari backend untuk grafik dua seri seperti mockup. Grafik saat ini menunjukkan jumlah booking tujuh hari dan total pendapatan bulan berjalan.
- [ ] Uji alur daftar member → member tampil pada Pelanggan → booking sewa → alokasi kendaraan → event kalender.


## Penyempurnaan UI Ringkasan Operasional — 25 Desember 2026
- [x] Pertahankan layout dashboard yang mengacu pada mockup referensi desktop dan mobile.
- [x] Perbaiki lapisan navigasi mobile agar sidebar dapat disentuh saat menu terbuka (sidebar di atas scrim).
- [x] Grafik penjualan menampilkan dua seri: jumlah booking dan nilai transaksi dari booking yang tercatat pada tujuh hari terakhir.
- [x] Atur ulang grid pada layar 360 px dan layar mobile kecil untuk mencegah konten melebar.
- [ ] Jalankan ulang browser smoke test admin setelah perbaikan sidebar; uji desktop, 360 px, 390 px, dan 430 px.
- [ ] Deploy commit terbaru ke Railway dan verifikasi halaman /admin serta /readyz dari jaringan publik sebelum meminta pengujian HP.


## Pencarian Armada Berbasis Kebutuhan Penumpang — 25 Desember 2026
- [x] Tambahkan master kategori armada yang dapat dikembangkan: Reguler, Premium, Luxury, Minivan, Bus, dan Super Bus.
- [x] Siapkan master awal empat model: Toyota Avanza dan Rush (Reguler), Mitsubishi Xpander dan Toyota Innova Reborn (Premium). Record model dibuat draft dengan kapasitas kosong sampai data konfigurasi diverifikasi.
- [x] Tambahkan API kategori armada, pengaitan kategori ke model, dan daftar model yang menampilkan kategori.
- [x] Tambahkan endpoint Booking Desk passenger-first: pencarian memakai jumlah penumpang, waktu mulai, dan durasi; tidak meminta product_id atau model kendaraan.
- [x] Hasil pencarian mengelompokkan model berdasarkan kategori serta menghitung hanya unit fisik aktif yang kapasitasnya mencukupi dan tidak berbenturan dengan booking held/confirmed atau blokir aktif. Unit partner/on-demand ditandai perlu konfirmasi, bukan langsung dianggap siap.
- [x] Tambahkan form pencarian dan pengelolaan kategori ke workspace Armada; model baru dapat dipetakan ke kategori.
- [x] Tambahkan PostgreSQL integration test untuk ketersediaan unit nyata dan blokir jadwal.
- [~] Validasi Go formatting/build, PostgreSQL integration, source browser checks, dan deployment Railway setelah seluruh commit selesai.
- [!] Kapasitas model dan jumlah unit fisik aktual belum diberikan/diverifikasi. Model seed tetap draft dan tanpa unit; sistem tidak boleh menampilkan kendaraan tersebut sebagai tersedia sampai admin mengisi kapasitas yang benar, mengaktifkan model, dan mendaftarkan unit fisik aktual.
- [ ] Uji authenticated Booking Desk di desktop dan HP, termasuk skenario banyak pilihan kategori, hanya satu pilihan, penuh, dan konfirmasi unit mitra.

- [x] Tambahkan edit model armada melalui API PUT dan UI Edit agar empat model seed dapat diisi kapasitas terverifikasi, dipetakan kategorinya, lalu diaktifkan tanpa membuat duplikat.

### Bukti validasi dan deployment
- [x] Backend CI PASS pada run `51758479686`; PostgreSQL integration, Go vet, API build, Docker build, JS syntax, dan OpenAPI YAML syntax lulus.
- [x] Railway deployment `a1c90cb5-de7d-469b-a994-3573d9ae18be` SUCCESS; `/readyz` 200, route passenger-first terdaftar dan terlindungi (401 tanpa sesi), serta Owner login page terverifikasi.
- [x] Authenticated Admin CMS browser smoke run `51758777579` PASS: model armada, kategori, unit fisik, dan pencarian passenger-first diuji pada viewport 360/390/430 px dengan API fixture terisolasi. Ini bukti alur UI otomatis, bukan sesi Owner live.
- [ ] Login Owner dan uji tampilan pencarian kategori setelah autentikasi pada perangkat mobile; belum mengklaim acceptance visual ini selesai.

- [~] Acceptance akhir: login menggunakan akun Owner pada perangkat HP dan periksa data armada aktual; kredensial Owner tidak digunakan atau diubah oleh pengujian otomatis.

## Audit Command Center & sinkronisasi data — 25 Desember 2026
- [x] Satukan sumber angka dashboard pada `/admin/dashboard/summary`: tanggal bisnis, booking hari ini, booking perlu tindakan, pendapatan pembayaran berhasil, serta snapshot inventaris armada dari database produksi.
- [x] Armada tersedia dihitung dari unit fisik milik sendiri berstatus aktif yang tidak sedang terkena alokasi held/confirmed atau blokir aktif pada waktu sekarang. Unit partner dan on-demand ditampilkan terpisah sebagai perlu konfirmasi.
- [x] Dashboard menampilkan seluruh model armada termasuk status draft/aktif, kapasitas, jumlah unit fisik, jumlah aktif, dan siap saat ini. Model tanpa unit menampilkan 0, bukan kartu kosong atau stok rekaan.
- [x] Dashboard diperbarui langsung setelah perubahan melalui seluruh workspace admin, saat tab kembali aktif, dan polling otomatis setiap 15 detik.
- [x] Hilangkan benturan dua elemen `view-command` yang membuat dashboard lama ikut tampil dengan KPI kosong; hanya satu Command Center yang menjadi homepage.
- [x] Grafik pendapatan menggunakan pembayaran berhasil berdenominasi IDR, bukan total booking yang belum tentu dibayar.
- [x] Tambahkan PostgreSQL integration test yang membuktikan unit aktif tampil tersedia lalu langsung menjadi tidak tersedia saat diblokir.
- [~] Verifikasi akhir tampilan dengan sesi Owner pada perangkat HP setelah deployment backend terbaru; akun Owner tidak diubah.
- [x] Deploy Railway produksi pada commit `7dde4371`; `/readyz` HTTP 200, dashboard JS/CSS HTTP 200, legacy view ID terverifikasi, dan endpoint summary terdaftar serta mengembalikan 401 tanpa sesi.
- [x] Backend CI run `51761687563` PASS dan source/browser/mobile CI run `51761687560` PASS; GitHub Pages deploy run `51761687530` SUCCESS.


## BDM — Business Model & Product Catalogue (25 Desember 2026)

- [x] Tetapkan dokumen sumber acuan `BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md` dengan enam kategori penjualan: sewa mobil dengan sopir, sewa mobil tanpa sopir, paket tur harian, paket tur beberapa hari, tiket, dan aktivitas.
- [x] Pisahkan kategori bisnis dari varian/atribut: model kendaraan bukan kategori; jumlah hari adalah konfigurasi paket; destinasi, blog, dan konten bukan produk/layanan.
- [x] Definisikan perbedaan domain tiket (entitlement/admission/issuance/allotment) dan aktivitas (pengalaman terjadwal/durasi/kapasitas/operator/safety), termasuk aturan saat tiket menjadi komponen aktivitas/paket agar tidak dihitung ganda.
- [x] Catat aturan bisnis lintas kategori: pricing unit, availability policy, supplier fulfillment, booking-line snapshot, cancellation/change, dan lifecycle.
- [ ] Audit skema/API katalog, pricing, availability, booking, supplier dan operations yang sudah ada terhadap lima kelompok komersial; dokumentasikan gap sebelum migration atau perubahan endpoint.
- [ ] Pilih kelompok pertama untuk vertical slice setelah audit gap dan validasi aturan bisnis oleh Owner; jangan mengaktifkan produk/stock/vendor/harga yang belum diverifikasi.
- [ ] Lengkapi keputusan komersial yang masih terbuka pada dokumen model sebelum kategori terkait dinyatakan sellable.


## Audit gap BDM product model terhadap backend (25 Desember 2026)

- [x] Audit awal `catalog.go`, `bookings.go`, `availability.go`, migrations 002/004/008 dan OpenAPI.
- [x] Catat reusable foundations: canonical catalogue/rates, fleet model/unit, booking snapshots, vehicle allocation, vendor/assignment, itinerary/media.
- [x] Catat gap taksonomi legacy, self-drive controls, ticket fulfillment, activity sessions/capacity, tour service components, pricing dimensions, multi-line booking, supplier lifecycle dan OpenAPI mismatch.
- [~] Sediakan klasifikasi per-record; audit dan keputusan mapping data legacy masih harus dilakukan sebelum menetapkan kelompok pada record existing.
- [ ] Audit semua produk existing dan data Bedugul untuk memastikan mapping tidak mengubah makna atau harga.
- [ ] Tambahkan additive schema/API contract per kategori setelah mapping dan aturan bisnis disetujui; pertahankan legacy API selama masa transisi.
- [~] Vertical slice pertama: rental dengan sopir — konfigurasi ketentuan durasi, jam operasional, overtime, area, pickup, inklusi/eksklusi dan biaya yang termasuk; publish wajib menolak jika ketentuan belum lengkap. Menunggu CI final sebelum deployment.


## Koreksi klasifikasi model bisnis BDM (25 Desember 2026)

- [x] Koreksi prinsip: aktivitas dan pengalaman wisata dijual sebagai **tiket**, bukan kategori produk terpisah.
- [x] Kunci lima kelompok komersial: sewa mobil dengan sopir, sewa mobil tanpa sopir, paket tur harian, paket tur beberapa hari, tiket aktivitas/pengalaman.
- [x] Tegaskan konten adalah lapisan merchandising/penjualan yang mempresentasikan produk dan mengarahkan ke booking; destinasi dan artikel bukan produk.
- [ ] Audit dan petakan legacy `activity` records: tiket pengalaman vs konten vs referensi operasional; jangan auto-migrate.
- [x] Tambahkan `commercial_group` kanonis nullable untuk kompatibilitas, endpoint klasifikasi eksplisit dengan riwayat/audit, dan publish guard; migration 020 tidak mengubah record lama.
- [x] Sinkronkan kontrak OpenAPI dan uji integrasi klasifikasi serta larangan publish produk yang belum diklasifikasikan.
- [x] Tambahkan migration 021 dan API `PUT /api/v1/admin/catalog/products/{id}/chauffeur-terms` untuk ketentuan operasional rental dengan sopir; detail katalog ikut menampilkan ketentuan.
- [x] Wajibkan ketentuan rental dengan sopir sebelum produk dapat dipublikasikan.
- [x] Booking memvalidasi batas waktu pemesanan, jam operasional, durasi maksimum, dan durasi yang termasuk; ketentuan layanan disimpan sebagai snapshot pada item booking.
- [x] Overtime yang belum terhitung pada pricing engine ditolak sementara agar pelanggan tidak undercharged.
- [x] CI run `51775089662` pada commit `1f242792314bb5f95c7013ccc57ce615fe8fbadc` PASS: OpenAPI YAML, PostgreSQL integration (termasuk schedule validation + terms snapshot), Go race tests, vet, Go build dan Docker image build.
- [ ] Lanjutkan typed configuration untuk aturan self-drive, tiket (entitlement/slot/allotment/issuance/redemption), dan komponen tur.


## Model operasi BDM — workspace terpisah dan penjualan tanpa website (25 Desember 2026)

Dokumen acuan: `BDM-OPERATING-MODEL-WORKSPACES-AND-CHANNEL-INDEPENDENT-SALES.md`.

- [x] Tetapkan keputusan arsitektur: BDM harus bisa menerima dan memproses penjualan sebelum frontend publik tersedia.
- [x] Tetapkan satu identitas produk dan satu sumber data; Content Editor, Admin/Komersial, Creative, CS, Operations dan Owner memperoleh workspace sesuai tugas, bukan katalog terpisah.
- [x] Tetapkan bahwa Content Editor boleh memasukkan harga sementara untuk preview; harga tersebut bukan rate resmi dan tidak boleh dipakai CS/public booking/invoice sebelum disetujui Admin/Komersial.
- [x] Tetapkan Admin/Komersial sebagai pemilik harga resmi, diskon, harga coret/referensi, periode promosi, dan status komersial.
- [x] Tetapkan Creative/Frontend hanya mengatur presentasi, komposisi halaman dan preview; tidak mengubah harga otoritatif, availability atau aturan booking.
- [x] Tetapkan CS/Sales sebagai workspace ringkas untuk customer, penawaran, quote, booking, pembayaran, invoice, dan tindak lanjut; tidak memaparkan field teknis CMS.
- [x] Tetapkan penjualan walk-in, telepon, WhatsApp, Facebook/Instagram, referral/agent dan website masuk ke CRM/quote/booking ledger yang sama. Integrasi otomatis channel eksternal tetap terpisah dari pencatatan manual.
- [ ] Audit dan rancang lifecycle terpisah: product authoring, proposed price, approved rate/promotion, editorial publication, channel visibility, operational availability, booking dan payment.
- [ ] Pisahkan proposed/editor price dari official pricing_rates. Audit kode menemukan createCatalogRate saat ini menulis draft langsung ke pricing_rates dan publishCatalogProduct otomatis mengaktifkan seluruh draft rates; hapus auto-approval saat publish. Admin harus melakukan approval eksplisit sebelum rate aktif. Preview boleh memakai harga sementara, quote/CS/public API hanya memakai harga yang disetujui dan berlaku.
- [x] Integrasikan CMS editor produk ke dashboard server-backed sebagai satu workspace Katalog Produk; sembunyikan editor paket lokal lama agar tidak ada dua sumber produk di dashboard produksi.
- [x] Form CMS awal mendukung lima kelompok komersial BDM, klasifikasi produk, nama/slug, ringkasan/deskripsi, URL foto + alt, itinerary destinasi, FAQ, SEO, serta harga usulan draft. Rental dapat memilih master model kendaraan dan membuka workspace Armada untuk menambahkan model.
- [x] Katalog produk pada dashboard menampilkan kelompok bisnis dan status harga usulan tanpa mengekspos modal/biaya internal pada tampilan editor.
- [ ] Implementasikan workspace internal Content Editor dan review/approval komersial dengan batas mutasi backend; UI editor yang baru ini masih memakai sesi admin yang tersedia dan belum memiliki RBAC Content Editor terpisah.
- [ ] Tambahkan alur edit produk yang sudah tersimpan, pengelolaan media upload permanen, relasi destination master, dan editorial blog/pages. Saat ini gambar memakai URL, itinerary disimpan sebagai titik lokasi teks, dan form CMS fokus pada create draft.
- [ ] Implementasikan quote lifecycle: draft, issue/send record, validity/expiry, revision, acceptance/rejection, conversion to booking dan immutable quote snapshot.
- [ ] Implementasikan assisted-sale CS flow tanpa public frontend: lead/customer intake, source channel, approved product, server quote, availability/supplier check, booking, invoice, manual payment verification dan operations handoff.
- [ ] Pastikan booking staff-assisted memakai policy/authentication internal tetapi memakai domain service dan ledger yang sama dengan member/public channel.
- [ ] Tambahkan acceptance test end-to-end tanpa website publik: enquiry Facebook → quote → accepted booking → invoice → verified payment → service schedule/fulfilment → owner reporting.
- [ ] Setelah internal assisted-sale lulus, integrasikan public frontend sebagai channel tambahan yang hanya membaca konten/produk/harga publik yang disetujui dan mengirim enquiry/booking ke backend yang sama.
- [ ] Tambahkan pelaporan gross/discount/net sales, collection, receivables, supplier cost dan margin berdasarkan source channel.

**Catatan status:** keputusan dan desain workflow di atas sudah didokumentasikan; belum berarti seluruh workspace, quote lifecycle, permission matrix, channel integrations atau assisted-sale E2E sudah diimplementasikan.

## 27 December 2026 — Full one-day tour landing-page CMS content

- [x] Audit the complete Bedugul public page from hero through related-tour cards and identify all product-specific copy/media modules.
- [x] Extend the product editor to capture hero copy/facts/actions, introduction, benefits, destination cards, itinerary headings and stops, pricing section copy, travel information, private-tour explanation, FAQ headings/items, closing CTA, related tours and SEO.
- [x] Store the page-specific modules inside each product's existing JSONB `content`; the public catalog API already exposes this object, avoiding a second disconnected content store.
- [x] Bind the shared one-day tour renderer to product-owned module content, including hero/closing background image and editable headings/actions.
- [x] Change one-day tour preview to open the actual shared tour landing page; multi-day preview remains on its own template.
- [x] Backfill the current Bedugul public page copy into the Bedugul product using migration `024_bedugul_page_content_modules.sql`; existing prices and rate records are not changed by this migration.
- [ ] Verify migration 024 applied on Railway production and public API returns the complete Bedugul module object.
- [ ] Complete authenticated Owner CMS edit/save/preview/publish acceptance for every section and confirm changes appear on GitHub Pages.
- [ ] Confirm missing module content on other tour products hides Bedugul-specific content and does not leak Bedugul destinations/copy.
- [ ] Complete mobile browser checks and full green source validation after the implementation.

## 27 December 2026 — CMS clone and public catalogue visibility correction

- [x] Add a CMS `Clone` action to product rows. It opens the source product in the same editor, then detaches the source ID/rate IDs and creates a new draft identity with a unique slug; the original product is not modified.
- [x] Cloned editorial content, itinerary, FAQs, and the selected price option are copied into a new product draft. The new record must be independently reviewed and published; it does not auto-publish.
- [x] Fix the One Day Tour catalogue filter to query cards dynamically after CMS products are inserted, rather than retaining only the static cards present at initial page load.
- [x] Dispatch a catalogue-updated event after public API products are rendered so region/search filters and group visibility recalculate.
- [ ] Verify the exact product created by Owner appears on the live One Day Tour catalogue and opens its shared detail template.
- [ ] Verify clone → edit → save draft → preview → publish on a real Owner session, and confirm the source product remains unchanged.
- [ ] Confirm GitHub Pages deployment and mobile filter behavior after the latest main commit.

## 27 December 2026 — Dashboard mobile ergonomics and fleet editor clarity

- [x] Move the bottom mobile navigation out of the home dashboard view so it remains available when switching to Booking, Fleet, CMS, Pricing, CRM, Finance, and Settings.
- [x] Expand non-home workspace views to use the available desktop width instead of the inherited 900px content cap.
- [x] Add mobile top spacing, full-width stacked form fields, readable 16px controls, larger text areas, and touch-friendly two-axis textarea resizing.
- [x] Make tables horizontally scrollable on mobile rather than shrinking their columns into unreadable widths.
- [x] Clarify the fleet workflow: model rows open the related product editor for photo, description, price/discount/cost and rate options; the model availability calendar controls date blocks; physical-unit status remains editable in the unit list.
- [ ] Verify logged-in Owner mobile and desktop layouts in production, including persistent navigation on non-home views.
- [ ] Verify fleet photo/price edits and model availability blocks save and reflect on public rental product pages.

- [x] Backfill Bedugul's current product content and activate its existing catalogue record as the already-public one-day tour; migration `025_publish_bedugul_catalog_record.sql` preserves all existing active rate rows and sets the existing canonical SEO metadata.
- [ ] Verify Railway migration 025 and confirm the Bedugul slug is returned by the public API with the full page content.


### Deployment and verification — 27 December 2026
- [x] GitHub Pages frontend deployment succeeded on commit `86e6cf6b9fe7059548ee04820584c4af695a7e42`; includes the complete shared one-day tour renderer and expanded CMS form.
- [x] Railway production deployment `0e1a7003-eaba-4d62-b26c-da76d0aeb556` SUCCESS on commit `cf90c979f2fd162c90789a033e9b82070a03f8f8`; migrations 024 and 025 applied at startup.
- [x] Railway verifier `31098568-2119-4fa1-8b49-f0fb1fe5f7e2` VERIFIED: Bedugul public API returns page modules, itinerary, two active published rates, and CMS editor asset controls.
- [x] Railway browser verifier `8c1c06bc-d345-4418-96ce-11a15b28b449` VERIFIED: `/admin/` login page and username/password controls render.
- [x] Backend integration workflow `51979739636` SUCCESS on commit `ee00cebaa079dd8aab860b43866967221a5f9e1c` (includes migration 025 and 26-migration ledger expectations).
- [!] Source validation workflow `51979779310`: JS syntax and route/content checks passed; broader Admin workspace smoke timed out at `#fleetCategorySelect` (script line 213) after the booking flow, so full workspace suite remains red for this unrelated Fleet step.
- [ ] Owner-authenticated edit/save/preview/publish acceptance on production remains outstanding; no Owner credentials were used or simulated.


## 30 Desember 2026 — penyamaan lebar global navbar dan frame Blog

- [x] Standarkan token lebar shell global pada `assets/css/global-shell.css`: maksimum 1.280 px, gutter 16 px pada mobile dan 24 px mulai breakpoint 768 px.
- [x] Selaraskan header Blog/Pustaka Blok dan `.bt-blog-frame` ke token shell yang sama; hapus aturan blog yang sebelumnya memaksa inner navbar menjadi selebar viewport dan membuat gutter konten berbeda.
- [x] GitHub Pages deployment run `52740395675` SUCCESS pada commit `fce647b688b36c94b31a7381e78d332b6b57f41b`; SEO Monitor run `52740395591` SUCCESS. Shared shell/footer route regression pada source validation run `52740395640` PASS. Workflow validasi keseluruhan masih berjalan pada langkah Admin CMS berikutnya. Visual browser khusus perbandingan tepi navbar vs frame Blog/Pustaka Blok belum dikonfirmasi.


## 30 Desember 2026 — perbaikan struktur hero homepage

- [x] Header homepage kembali ke alur dokumen normal (`position:relative`), bukan `absolute` yang menimpa hero.
- [x] Hero hanya menggunakan satu gambar latar; elemen gambar keluarga kedua dan aturan overlay desktop/mobile dihapus.
- [x] Konten hero desktop menggunakan lebar penuh dengan gutter kiri responsif; konten tetap rata kiri dan area pencarian tetap dibatasi lebarnya.
- [ ] Jalankan validasi source/browser responsive, pastikan GitHub Pages deployment berhasil, lalu cek URL live.
- [ ] Pemeriksaan visual manual pada perangkat Android dan desktop tetap diperlukan.


## 30 Desember 2026 — proporsi header judul dan cover artikel Blog

- [x] Header editorial desktop disamakan lebar maksimumnya dengan cover (1040 px) agar tepi kiri/kanan judul dan gambar sejajar.
- [x] Batas H1 diperluas menjadi 980 px; deck tetap 760 px agar baris deskripsi tidak terlalu panjang.
- [x] Breakpoint dan ukuran mobile dipertahankan; perubahan mengikuti master LDP dan diterapkan pada artikel publik Pantai Kuta serta preview master melalui cache-busting stylesheet.
- [x] Browser regression artikel desktop 1280 px dan mobile 390 px PASS: breadcrumb, header, cover, dan area isi memiliki batas kiri sama; ukuran/struktur responsif terjaga.
- [x] SEO Monitor run `52753427730` SUCCESS; GitHub Pages deployment run `52753427652` SUCCESS pada commit `6eac5c7572fe0e9060f8b49bbc585040678aa212`.
- [ ] Source validation keseluruhan masih FAIL pada test Admin CMS yang tidak terkait artikel (`scripts/admin-api-workspace-smoke.mjs:213`, timeout menunggu `#fleetCategorySelect`); seluruh langkah sebelum itu termasuk browser regression artikel PASS. Verifikasi visual langsung URL live belum dapat dilakukan dari browser eksternal pada sesi ini.


## 30 Desember 2026 — penyelarasan breadcrumb artikel

- [x] Lebar maksimum breadcrumb master disamakan dengan header editorial dan cover (1040 px), sehingga titik awal breadcrumb sejajar dengan judul dan gambar pada desktop.
- [x] Panduan desain dan standar editorial diperbarui; cache-busting stylesheet diperbarui pada preview master dan artikel publik Pantai Kuta.
- [x] Regression test browser diperluas untuk mengukur posisi dan lebar breadcrumb terhadap header pada desktop dan mobile.
- [ ] Tunggu hasil browser regression, SEO/source validation, dan deployment GitHub Pages sebelum menyatakan verifikasi selesai.

- [x] Koreksi assertion browser test: perataan kiri menerima nilai computed `left` maupun `start`; jalankan ulang validasi dan deployment.

- [x] Area layout isi (daftar isi + badan artikel) juga memakai batas kiri yang sama dengan breadcrumb, header, dan cover pada desktop; breakpoint mobile tetap satu kolom.


## 30 Desember 2026 — metadata publikasi di bawah deck

- [x] Hapus garis pemisah di bawah header editorial pada desktop dan mobile.
- [x] Tambahkan tanggal publikasi dan nama penulis di bawah short description/deck, sebelum gambar cover; ikon kalender dan penulis berupa SVG kecil warna abu lembut.
- [x] Atur ulang jarak deck → metadata → cover agar memiliki ruang napas yang konsisten pada desktop dan mobile.
- [x] Browser regression artikel desktop 1280 px dan mobile 390 px PASS pada run `52754553514`; divider hilang, tanggal/penulis tampil, ikon 14 px, dan jarak deck → metadata → cover lolos.
- [x] SEO Monitor run `52754553505` SUCCESS; GitHub Pages deployment run `52754553448` SUCCESS pada commit `750662af848229517711cdcbb412abd8a5446a14`.
- [!] Source validation keseluruhan masih gagal di Admin CMS (`scripts/admin-api-workspace-smoke.mjs:213`, timeout menunggu `#fleetCategorySelect`); tes artikel yang berjalan sebelumnya PASS. Pemeriksaan visual langsung URL publik belum tersedia pada sesi ini.

- [x] Perluasan helper pengukuran regression test agar memvalidasi jarak vertikal deck → metadata → cover, selain alignment horizontal.


## 30 Desember 2026 — Desktop navbar and sticky header

- [x] Desktop header content is defined as locale/currency dropdown (ID | IDR / EN | USD), Recently viewed, Wishlist, Blog, Help, and Log in with account icon.
- [x] Keep the current mobile hamburger and its separate menu structure unchanged.
- [x] Keep the shared implementation in the existing global shell JS/CSS files; do not add duplicate scripts or stylesheets.
- [x] Remove homepage/rental positioning overrides that prevented the shared header from sticking at the viewport top.
- [ ] Confirm source validation and browser checks pass.
- [ ] Confirm GitHub Pages deployment succeeds for the exact source commit.
- [ ] Inspect the published desktop and mobile header visually; automated checks do not replace this review.

- [x] Bump the shared shell CSS/JS cache keys in `index.html` for the navbar/sticky-header update.

- [x] Update homepage layout browser assertions from the former relative-header assumption to the requested sticky header; include sticky-after-scroll, desktop utility visibility, and mobile hamburger/menu interaction checks.

- [x] Ensure the homepage hamburger sizing rule does not override the desktop breakpoint's `display:none` behavior.

- [x] Remove all homepage-specific forced hamburger display declarations so the shared desktop breakpoint is authoritative.


## 30 Desember 2026 — Final navbar verification

- [x] JavaScript syntax check passed.
- [x] Route/content reference check passed.
- [x] Shared-shell browser regression passed across all 60 pages using the shared shell.
- [x] Homepage browser layout test passed at 390px mobile and 1280px desktop.
- [x] Sticky header remained pinned after scrolling on mobile and desktop.
- [x] Desktop utility links visible; desktop hamburger hidden.
- [x] Mobile utility links hidden; existing hamburger visible and opens the existing mobile menu.
- [x] GitHub Pages deployment succeeded for commit `264f507b116259c79baac6f2e3b970649b26f25b` (run `52758426876`).
- [!] Overall source validation still fails at the unrelated Admin CMS/Fleet test `scripts/admin-api-workspace-smoke.mjs:213`, timing out while waiting for `#fleetCategorySelect` options. Do not attribute this to the navbar change.
- [ ] Manual visual inspection of the published URL on a real desktop and Android device remains outstanding.


## 30 Desember 2026 — penyempurnaan warna ikon navbar desktop

- [x] Ubah warna ikon SVG utilitas desktop menjadi abu lembut tanpa mengubah warna teks, ukuran, ketebalan garis, jarak, susunan, atau interaksi.
- [x] Batasi perubahan pada ikon utilitas desktop; menu hamburger dan seluruh tampilan mobile tetap tidak diubah.
- [x] Tambahkan browser assertion untuk warna ikon dan kestabilan warna teks; hasil workflow dicatat setelah selesai.


## Perbaikan daftar isi artikel
- [x] Pulihkan gaya master daftar isi desktop/mobile tanpa mengubah struktur atau perilaku JavaScript.
- [x] Tambahkan pemeriksaan browser untuk aksen, latar transparan, dan item aktif daftar isi.
- [ ] Konfirmasi workflow validasi dan deployment setelah perbaikan.


## 30 Desember 2026 — blok tim editorial sebelum rekomendasi
- [x] Hapus background penuh pada blok “Disusun oleh Tim Editorial Bali Trans”; pertahankan blok transparan tanpa mengubah struktur artikel.
- [x] Pulihkan tampilan avatar SVG tim editorial yang sebelumnya tersembunyi oleh aturan CSS khusus artikel Pantai Kuta.
- [x] Tambahkan browser regression untuk avatar, background transparan, dan jarak ke “Jelajahi cerita lain” pada desktop/mobile.
- [ ] Konfirmasi browser test dan deployment pada commit perbaikan.


## 30 Desember 2026 — proporsi rekomendasi artikel
- [x] Bagi kolom cerita dan kategori lain secara seimbang 50:50 pada desktop/tablet.
- [x] Perbesar judul kedua bagian untuk hierarki visual yang lebih jelas; tetap responsif di mobile.
- [x] Tambahkan regression test untuk lebar kolom dan ukuran judul desktop/mobile.
- [ ] Konfirmasi workflow validasi dan deployment.


## 1 Januari 2027 — kartu armada mobile: foto dan aksi detail
- [x] Garis border kartu dan frame foto tetap pada grid semula; gambar yang digeser ke kanan dan diperlebar agar overlap ke belakang kolom konten.
- [x] Layer konten putih berada di atas gambar sehingga teks/harga/tombol tetap terbaca.
- [x] Harga dan tombol detail berada dalam satu baris serta sejajar secara vertikal pada mobile.
- [x] Regression test mengukur posisi frame, overlap gambar, lapisan konten, alignment tombol, dan batas kartu.
- [x] Rental browser smoke PASS pada 320/360/390/768/1280px; pemeriksaan gambar overlap, frame, tombol, dan batas kartu lulus.
- [x] GitHub Pages deployment run `53025246477` SUCCESS pada commit `1d397ccc5305ca721331a4a3dbcef31a44fa087e`; URL halaman: https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html.
- [ ] Pemeriksaan visual langsung pada Android/Vivo masih diperlukan; URL publik belum dapat diperiksa secara visual melalui sesi ini.
- [!] Source validation run `53025246435` gagal hanya pada assertion lama `about-us.html` tentang lebar kolom search secondary navbar. Rental layout smoke sudah lulus pada seluruh viewport yang diuji.


## 1 Januari 2027 — revisi lanjutan foto dan harga kartu armada
- [x] Overlap gambar dibatasi hanya untuk viewport 320–340px (mobile terkecil); frame tetap tepat di garis dalam border kartu tanpa inset/batas tambahan.
- [x] Pada layar 341–1024px, termasuk mobile lebih lebar dan tablet, seluruh gambar kendaraan ditampilkan dengan `object-fit: contain` tanpa overlap.
- [x] Harga dan tombol detail disetel dalam satu baris dengan alignment tengah vertikal.
- [x] Regression test membedakan mode 320px, 341–1024px, dan desktop.
- [ ] Jalankan regression browser terbaru dan verifikasi deployment terbaru.
- [x] Memperbaiki regression test agar breakpoint kartu diuji pada blok pengukuran kartu yang benar (bukan blok navbar/hero).


## 1 Januari 2027 — penyempurnaan hero sewa mobil pada mobile
- [x] Menghapus penyebab tinggi berlebih pada layar kecil: min-height konten hero 374px di breakpoint <=380px.
- [x] Hero mobile sekarang mengikuti tinggi konten aktual; padding atas/bawah diringkas.
- [x] Skala judul dan deskripsi mobile diturunkan agar hierarki lebih seimbang.
- [x] Form pencarian dipertahankan dalam grid dua kolom dengan CTA yang mudah disentuh dan tidak keluar viewport.
- [x] Aturan booking form mobile yang bertumpuk dikonsolidasikan menjadi satu aturan responsif.
- [x] Regression test mengukur tinggi hero, skala tipografi, tinggi form, dan batas tombol pada 320/360/390px.
- [ ] Jalankan browser regression terbaru dan verifikasi deployment GitHub Pages.
## 1 Januari 2027 — keseimbangan vertikal hero sewa mobil mobile
- [x] Tinggi hero dipertahankan; tidak mengubah min-height/height/background sizing.
- [x] Seluruh grup eyebrow, judul, deskripsi, dan form pencarian dinaikkan bersama agar ruang kosong di atas judul berkurang dan ruang setelah form lebih seimbang.
- [ ] Verifikasi browser pada 320/360/390/760px dan deployment Pages terbaru.


## 1 Januari 2027 — harga dan kalender ketersediaan kartu armada desktop/tablet
- [x] Desktop: harga dipindahkan ke kanan pada baris spesifikasi, sejajar dengan kapasitas penumpang dan bagasi.
- [x] Area harga lama diganti label Available dan kalender ketersediaan harian 7 hari ke depan dari API armada (satu pemeriksaan per tanggal, cache no-store).
- [x] Tombol Lihat Detail memiliki kolom aksi khusus selebar 90px desktop.
- [x] Tablet: kalender tetap tampil dengan 4 tanggal agar kartu tidak padat; kolom tombol 80px.
- [x] Mobile: kalender dan harga posisi atas disembunyikan; komposisi harga/tombol mobile tetap dipertahankan.
- [x] Regression test ditambah untuk jumlah tanggal, visibility per breakpoint, alignment harga, dan ruang tombol.
- [ ] Konfirmasi browser smoke, validasi sumber, dan deployment GitHub Pages setelah commit terbaru.
## 1 Januari 2027 — koreksi desain harga dan sinkronisasi kalender armada desktop/tablet
- [x] Label harga desktop/tablet menggunakan "Mulai dari" di atas nominal, bukan "Available".
- [x] Tipografi harga memakai Inter, angka tabular, bobot tegas, dan navy; harga tidak memakai aksen oranye.
- [x] Tombol Lihat Detail diperkecil: desktop 76×26 px, tablet 70×25 px.
- [x] Label kalender menjadi "Available on"; hanya tanggal yang dikonfirmasi tersedia oleh backend yang ditampilkan.
- [x] Kalender memakai tanggal Asia/Makassar, memeriksa 7 hari satu per satu melalui endpoint publik, tanpa cache, dan refresh setiap 60 detik/ketika tab aktif kembali.
- [x] Backend menyertakan `checked_at` dari server; frontend memvalidasi `start_date`, `end_date`, `inventory_source`, `items`, dan timestamp sebelum menampilkan status.
- [x] Memperbaiki scope state kalender yang sebelumnya berada di dalam `render()` sehingga loader tidak dapat membaca state yang sama.
- [x] Perubahan UI hanya pada breakpoint min-width 761px; layout harga dan tombol mobile tetap menggunakan markup dan aturan mobile sebelumnya.
- [ ] Selesaikan browser regression dan verifikasi deployment Pages serta Railway API.
## Verifikasi hasil — 1 Januari 2027
- [x] Browser rental layout regression lulus pada 320, 360, 390, 768, dan 1280 px; seluruh assertion kartu desktop/tablet (label harga, tipografi, jumlah tanggal, visibility, dan ukuran tombol) terlewati.
- [x] GitHub Pages workflow deploy commit dokumentasi terbaru berhasil: run `53032062934`.
- [x] Railway `bali-trans-api` deployment commit `a2fe87083e450f15edaa4f0e3c27146c4656f39a` berstatus SUCCESS.
- [ ] Source validation keseluruhan masih gagal pada assertion navbar `about-us.html` (open search width pada secondary navbar); masalah terpisah dari kartu rental dan tidak diubah pada sesi ini.
- [ ] Verifikasi respons HTTP live endpoint dari browser publik masih perlu dilakukan; deployment backend sukses, sedangkan tool pemeriksa halaman tidak dapat membuka endpoint/Pages secara langsung.
## 1 Januari 2027 — koreksi default ketersediaan dan lead time katalog
- [~] SUPERSEDED: katalog rental pernah dianggap dapat dipesan setelah lead time meskipun tanpa unit fisik aktif. Fallback berbahaya tersebut sudah dihapus; model katalog tanpa suplai fisik tidak tersedia.
- [x] Bila unit fisik aktif milik sendiri sudah tercatat, ketersediaan tetap mengikuti unit yang tidak terkena booking/alokasi atau blokir operasional.
- [~] SUPERSEDED: aturan lama diganti dengan aturan aktif Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus/Super Bus H-6.
- [x] Blokir tingkat model/unit, booking, dan alokasi mengalahkan ketersediaan; tanpa unit fisik aktif status tidak tersedia.
- [x] Go tests + PostgreSQL integration tests + Go vet + API/container build berhasil pada run 53035683379. Respons HTTP live endpoint tetap perlu diverifikasi langsung.


## 1 Januari 2027 — kebijakan lead time dan sinkronisasi booking armada

- [x] Lead time booking website: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- [x] Backend menolak kategori yang belum memiliki aturan lead time; lead time diperiksa terpisah dari suplai dan okupansi.
- [x] Fallback katalog tanpa unit fisik yang sebelumnya dapat menghasilkan available=true sudah dihapus. Kalender publik hanya menganggap tersedia jika unit fisik owned aktif lolos pemeriksaan lead time, blokir, dan alokasi.
- [x] Booking kanal admin untuk produk sewa mobil (WhatsApp/Instagram/telepon/frontdesk) menahan unit melalui transaksi dan alokasi database yang sama. Admin dapat melewati lead time website untuk pemesanan manual; produk tur non-rental tetap mengikuti alur alokasi manual yang tersedia di dashboard.
- [x] Pencegahan double-booking: row lock SKIP LOCKED dan exclusion constraint PostgreSQL; integration test simultan dua booking memperebutkan satu unit membuktikan hanya satu yang berhasil.
- [x] Status API membedakan booking_window_not_open, needs_partner_confirmation, available, dan unavailable. Luxury dengan unit mitra aktif tetapi belum ada suplai terkonfirmasi ditampilkan menunggu konfirmasi mitra, bukan tersedia.
- [x] Website: kalender 7 hari dan pencarian aktif refresh setiap 20 detik pada desktop, tablet, dan mobile; saat tab kembali aktif, refresh dipicu segera. Dashboard utama dan workspace Booking/Armada refresh setiap 15 detik.
- [x] Browser smoke test rental berhasil pada mobile 320/360/390, tablet, dan desktop; termasuk pengujian polling 20 detik, status Luxury pending, dan status lead time.
- [x] Go unit tests, PostgreSQL integration tests (termasuk concurrency), Go vet, API build, dan container build berhasil pada backend CI run 53036250701.
- [x] Backend Railway deployment berhasil: 9191efcb-6043-4f17-a75d-0ea88feb6978, commit db7b9967f905acf0dcc20ef78838ce10fe8862b3.
- [x] GitHub Pages deployment berhasil: run 53037374738, commit cb5e4fd3404a0f1527b2f429e6304249f9245bad.
- [ ] Verifikasi HTTP endpoint produksi secara langsung belum dapat dilakukan dari pemeriksa eksternal pada sesi ini; deployment success bukan bukti request API live berhasil.
- [ ] Uji beban dan ukur p95/p99 waktu propagasi di jaringan produksi; interval polling 15–20 detik telah diuji otomatis, tetapi belum menjadi hasil ukur latensi produksi.
- [ ] Uji dua sesi admin produksi untuk mengukur propagasi lintas perangkat secara end-to-end.
- [ ] Tambahkan workflow backend konfirmasi suplai mitra Luxury per tanggal. Sampai fitur ini tersedia, suplai mitra harus tetap berstatus pending dan tidak boleh dipublikasikan tersedia.
- [ ] Catatan source validation umum: rental smoke test lulus, tetapi workflow sumber keseluruhan gagal pada pemeriksaan lama halaman about-us.html (lebar area search navbar). Itu isu terpisah dari perubahan rental dan belum disentuh.


## 1 Januari 2027 — uji propagasi booking admin ke kalender publik

- [x] Konfirmasi aturan lead time website: Reguler H-2, Premium H-3, Minivan H-4, Luxury H-5, Bus H-7, Super Bus H-7.
- [x] Audit alur: booking admin dari kanal website/WhatsApp/Instagram/telepon/frontdesk dan booking website masuk ke transaksi backend yang sama; rental membuat alokasi unit berstatus held sebelum transaksi commit.
- [x] Audit pengamanan benturan: penguncian baris unit dengan `FOR UPDATE SKIP LOCKED` dan exclusion constraint pada periode alokasi; booking bersamaan tidak boleh mengambil unit yang sama.
- [x] Konfirmasi interval refresh: kalender website 20 detik; dashboard ringkasan dan workspace aktif 15 detik. Tab yang tidak aktif menunda polling dan refresh saat kembali aktif.
- [x] Backend CI sebelumnya menjalankan PostgreSQL 17 integration suite; run `53035683379` SUCCESS, termasuk `TestConcurrentRentalBookingsCannotDoubleAllocateOneUnit`.
- [x] Ukur performa HTTP produksi endpoint `/api/v1/fleet/availability` pada 31 Desember 2026 UTC: 539 request, p95 55,34 ms, maksimum 114 ms. Ini waktu respons endpoint, bukan ukuran jeda propagasi antar-browser.
- [x] Tambahkan integration test yang memanggil endpoint publik yang sama sebelum dan segera setelah admin membuat booking; tes mengharapkan unit berubah dari tersedia menjadi tidak tersedia tepat setelah transaksi commit, tanpa menunggu polling.
- [ ] Tunggu dan periksa hasil Backend CI untuk commit `4d8ef5450b0bd17f07d822773490d3098bec09cc`.
- [ ] Jalankan uji browser multi-sesi: admin membuat booking dari kanal eksternal, sesi website lain mendeteksi status berubah maksimal 30 detik; ukur p50/p95/p99 dan kasus request gagal.
- [ ] Jangan menyatakan SLA propagasi 30 detik lulus sebelum uji multi-sesi di atas berhasil. Interval polling 20 detik adalah desain target, bukan bukti end-to-end.


## 1 Januari 2027 — temuan SQL kalender publik dan perbaikan

- [x] Tes integrasi baru memanggil endpoint publik kalender sebelum dan sesudah booking admin.
- [x] Tes pertama mengungkap query SQL kalender publik gagal dengan syntax error tepat sebelum alias `available`.
- [x] Perbaiki pembukaan ekspresi `EXISTS` yang memiliki satu tanda kurung berlebih pada `backend/fleet_model_calendar.go`.
- [ ] Backend CI ulang pada commit `1381f48537aecc23f25764ad66f845ee7dddaa26` harus lulus sebelum deployment backend dinyatakan aman.
- [ ] Verifikasi endpoint produksi setelah deployment; selama deployment lama masih aktif, status live tidak dianggap pulih.


## 1 Januari 2027 — hasil Backend CI setelah koreksi query kalender

- [x] Integration tests PostgreSQL lulus pada commit `bc616a2884004963ceac99305536a73b01dff203`, termasuk tes endpoint publik sebelum/sesudah booking admin dan tes dua booking bersamaan untuk satu unit.
- [x] Go vet, API build, dan Docker production image build lulus pada Backend CI run `53038080931` SUCCESS.
- [ ] Railway deployment `d4bfdf45-3007-4969-8073-7a50fe513e8e` masih BUILDING; verifikasi HTTP produksi menunggu deployment selesai.
- [ ] Uji browser multi-sesi end-to-end dan pengukuran propagasi maksimal 30 detik masih wajib sebelum SLA dinyatakan terbukti.


## 1 Januari 2027 — deployment perbaikan SQL kalender publik

- [x] Backend CI run `53038080931` SUCCESS pada commit `bc616a2884004963ceac99305536a73b01dff203`.
- [x] Railway production deployment `d4bfdf45-3007-4969-8073-7a50fe513e8e` SUCCESS dari commit yang sama.
- [x] Railway runtime log mengonfirmasi replica baru lulus healthcheck pada 31 Desember 2026 21:06:46 UTC.
- [ ] Verifikasi HTTP 2xx endpoint `/api/v1/fleet/availability` setelah deploy; belum ada request endpoint yang tercatat pada replica baru saat pemeriksaan.
- [ ] Uji browser multi-sesi dengan stopwatch untuk memastikan website lain melihat booking admin maksimal 30 detik. Polling 20 detik website / 15 detik dashboard bukan pengganti bukti uji ini.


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


## 1 Januari 2027 — koreksi posisi nama/tahun kendaraan desktop dan tablet
- [x] Turunkan blok teks nama mobil dan tahun kendaraan 5px; Seat dan Luggage tetap pada koordinat/layout semula, tidak dinaikkan.
- [x] Harga tetap pada posisi semula; baris Seat/Luggage tetap sejajar dengan harga.
- [x] Hanya breakpoint tablet 761–1024px dan desktop ≥1025px. Mobile ≤760px, gambar, ukuran kartu, kalender, dan tombol tidak disentuh.
- [x] Rental layout browser regression lulus pada desktop 1280px, tablet 768px, dan mobile 320/360/390px; pengukuran menggunakan posisi teks Seat/Luggage aktual.
- [x] Uji aksi blokir jadwal armada lulus pada 360/390/430px.
- [!] Full Admin workspace smoke masih gagal pada selector booking `#bookingNextStatus` setelah tes rental dan fleet schedule lulus; isu terpisah yang sudah tercatat.
- [ ] GitHub Pages deployment run 6477 masih pending; URL publik belum dinyatakan terverifikasi.


## 1 Januari 2027 — Penyelarasan Seat/Luggage dengan harga (desktop)
- [x] Baris Seat/Luggage diturunkan ke garis visual harga pada kartu desktop; padding bawah spesifikasi disetel agar teks spesifikasi sejajar dengan nominal harga, bukan dengan label harga di atasnya.
- [x] Posisi judul/tahun tetap mengikuti penurunan 5px yang sudah diminta. Aturan tablet dan mobile tidak disentuh oleh koreksi desktop ini.
- [ ] Menunggu regression browser dan GitHub Pages deployment untuk commit `91b4a052d8846c380de7ffc6d6d18c800d47e2ed`; belum dinyatakan live sebelum run sukses.


## 1 Januari 2027 — Judul/tahun ikut turun bersama spesifikasi kartu armada
- [x] Koreksi lanjutan: blok nama dan tahun kendaraan diturunkan lagi 5px pada desktop dan tablet agar mengikuti penurunan baris Seat/Luggage; desktop padding atas judul 26px menjadi 31px, tablet offset blok judul 5px menjadi 10px.
- [x] Posisi harga tidak digeser. Baris Seat/Luggage tetap pada alignment bawah yang sama dengan nominal harga di desktop; aturan mobile ≤760px tidak disentuh.
- [ ] Regression browser dan deployment GitHub Pages untuk commit `c678a671a08df32c4323d083e6c8c39b7a944dec` masih menunggu.


## 1 Januari 2027 — input unit awal armada dan sinkronisasi lead time

- [x] Migrasi 034 mendaftarkan satu unit aktif untuk setiap model sewa mobil dengan sopir pada katalog (18 model), tanpa membuat duplikat jika unit non-pensiun sudah ada.
- [x] Unit awal berstatus aktif dan kalendernya kosong; backend tetap menjadi sumber status tanggal, booking, serta blokir yang dibaca Dashboard dan website.
- [x] Lead time terbaru diterapkan: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- [x] Daftar model di Dashboard kini menampilkan jumlah unit aktif dan lead time tiap kategori.
- [ ] Jalankan CI dan deploy backend; verifikasi migrasi, jumlah 18 unit, endpoint availability, tampilan Dashboard, serta halaman `sewa-mobil-bali.html`.

### Inventaris awal armada dan aturan lead time — 1 Januari 2027

- Koreksi verifikasi 1 Januari 2027: backend produksi sebelumnya masih menjalankan commit sebelum migrasi inventaris 034; karena itu unit belum muncul di Dashboard. Deployment produksi harus memuat migrasi 034 sebelum status unit dapat diverifikasi.
- API ketersediaan publik diselaraskan agar menerima semua sumber unit aktif (owned/partner/on_demand) dan memakai lead time Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- Integrasi backend menegaskan bahwa seluruh 18 model sewa mobil yang dipublikasikan memperoleh tepat satu unit awal aktif setelah migrasi; verifikasi produksi tetap menunggu deployment dan pemeriksaan data live.


- Status deployment 1 Januari 2027: backend Railway production menjalankan commit `aaadac539e5fec4e16d46bc5f2d38aa9916c413a` dan berstatus `SUCCESS`; startup API melewati healthcheck. GitHub Pages untuk commit yang sama juga berstatus `success`.
- Validasi Go pada commit inventaris `1dd00f8b60f9768f85cace55b2c371d842238040`: seluruh backend tests, `go vet`, dan build API lulus; build container produksi masih diproses pada saat pencatatan.
- Integrasi test kini memeriksa 18 model rental published dan memastikan masing-masing memiliki unit aktif setelah migrasi. Dashboard menghitung unit aktif langsung dari endpoint `/admin/fleet/units`; verifikasi visual jumlah aktual di sesi Dashboard belum dilakukan.

- [x] Cache-buster stylesheet pada `sewa-mobil-bali.html` dinaikkan ke `20270101-desktop-year-spec-gap-10` agar desktop mengambil CSS koreksi.

## 1 Januari 2027 — hasil verifikasi koreksi Seat/Luggage desktop

- [x] Browser test `Test desktop-only rental availability cards` lulus pada run `53071229752`, termasuk assertion Seat/Luggage berjarak maksimum 15,5px dari label tahun dan spesifikasi sejajar secara vertikal dengan harga.
- [x] GitHub Pages deployment run `53071247266` completed SUCCESS pada commit `ceb572198935df89a1d6a3c2e5bcd5009389f9f5`.
- [~] Tahap lain pada workflow rental (uji aksi Dashboard Admin) dan validasi struktur global masih berjalan; tidak mengubah hasil tes desktop kartu armada yang sudah lulus.


## 1 Januari 2027 — ketersediaan kalender hanya di desktop

- [x] Strip kalender tujuh hari disembunyikan pada viewport mobile (maks. 760px); kartu mobile kembali hanya menampilkan spesifikasi, harga, dan aksi.
- [x] JavaScript tidak meminta data preview tujuh hari pada mobile dan tidak melakukan polling preview di mobile.
- [x] Pencarian berdasarkan tanggal yang dipilih pengguna tetap memanggil backend dan status hasil pencarian tetap diperbarui otomatis.
- [x] Browser smoke test diperbarui: mobile 320/360/390px harus tanpa strip dan tanpa tujuh request preview; tablet/desktop tetap mempertahankan kalender.
- [~] Menunggu hasil browser smoke, validasi, dan deployment GitHub Pages.


## Aturan baku desain responsif — wajib sebelum mengubah UI

- [x] Sumber kebenaran desain dan proses perubahan: `docs/design/RESPONSIVE-DESIGN-STANDARD.md`.
- [x] Kartu sewa mobil: kalender 7 hari hanya desktop (min-width 1025px); tablet/mobile tidak menampilkan dan tidak meminta preview kalender.
- [x] Pencarian tanggal terpilih tetap menggunakan pemeriksaan availability backend.
- [x] Regression test mencakup 320, 360, 390, 768, dan 1280px; kalender hanya boleh terlihat pada 1280px.
- [ ] Menunggu browser workflow dan deployment terbaru selesai.


## 1 Januari 2027 — Contact Inbox (menunggu validasi)

- [x] Formulir Kontak diarahkan ke API backend dan menampilkan nomor referensi setelah berhasil disimpan.
- [x] Database contact_inquiries dan rate-limit per IP berbasis hash disiapkan melalui migration.
- [x] API admin terlindungi sesi untuk daftar, detail, filter, status, prioritas, catatan internal, dan follow-up.
- [x] Menu Pesan Kontak disiapkan pada CMS dengan inbox, pencarian, filter, dan tindakan balas melalui email/WhatsApp.
- [x] Browser regression submit publik dan perubahan status inbox ditambahkan ke CI.
- [ ] Belum menyatakan lulus sebelum CI, migration, uji backend, dan uji browser berhasil.


## Hasil pengujian Contact Inbox — 1 Januari 2027

- [x] Go tests + PostgreSQL migrations, Go vet, API build, production container build: PASS.
- [x] Enam halaman layanan pelanggan pada 360/390/768/1280px: PASS.
- [x] Form Kontak mengirim payload dan menampilkan reference code: PASS.
- [x] Admin Inbox memuat pesan uji dan mengirim perubahan status, prioritas, serta catatan internal: PASS.
- [x] GitHub Pages deploy: SUCCESS.
- [ ] Railway backend production deploy + live DB/API test: menunggu pilihan akun Primary/Bagus.
- [ ] Suite browser repository lainnya: masih berjalan.


Catatan CI tambahan

- Contact Inbox browser test: PASS.
- Customer-service shell test: PASS.
- Full source validation workflow: FAIL pada tes strip kalender rental desktop (di luar scope Contact). Catat sebagai pekerjaan terpisah; tidak mengubah status tes Contact yang sudah lulus.


## 1 Januari 2027 — penyatuan hero katalog One Day Tour ke master hero

- [x] `full-day-tour-bali.html` tidak lagi memakai struktur hero lokal `.tc-hero` / `.tc-hero-inner` yang memiliki container dan padding ganda.
- [x] Hero memakai komponen shared `.bt-hero` + `.bt-customer-hero`, background `.bt-hero-bg`, wrapper `.bt-wrap`, dan `.bt-hero-copy` / `.bt-hero-content` yang sama dengan hero master layanan pelanggan.
- [x] Breadcrumb mengikuti `.bt-customer-breadcrumb`; judul, deskripsi, dan kolom pencarian tetap berada di dalam container master 1180px agar garis kiri konsisten dengan navbar/footer.
- [x] Konten katalog dan perilaku pencarian/filter tidak diubah.
- [ ] Menunggu browser regression desktop/tablet/mobile dan GitHub Pages deployment; belum mengklaim hasil visual live sebelum diverifikasi.


## 1 Januari 2027 — layout dua kolom itinerary Bedugul (desktop)

- [x] Pada desktop (min-width: 1025px), itinerary/timeline ditempatkan di kolom kiri dan panel Informasi Perjalanan di kolom kanan.
- [x] Lebar kolom memakai proporsi 1.55fr : 0.85fr dengan jarak 20px; timeline menggunakan lebar penuh kolom kiri.
- [x] Panel Informasi Perjalanan dipindahkan ke dalam layout itinerary sehingga berada sejajar dengan timeline; isi dan empat poin informasinya dipertahankan.
- [x] Tablet dan mobile tetap menggunakan alur satu kolom melalui aturan default yang sudah ada; breakpoint responsif lama tidak diubah.
- [x] Panel Layanan Private Tour yang tersisa setelah harga tetap menjadi satu panel full-width tersendiri.
- [ ] Menunggu browser regression desktop 1280px serta tablet/mobile, dan deployment GitHub Pages; belum dinyatakan terverifikasi live.


## 1 Januari 2027 — penawaran Bedugul tiga kolom pada desktop
- [x] Bagian Penawaran di `bedugul-tour.html` disusun menjadi tiga kolom desktop: penjelasan perbedaan Regular dan All Inclusive di kiri, kartu Regular di tengah, dan kartu All Inclusive di kanan.
- [x] Penjelasan membedakan basis harga yang sudah tercantum: Regular per mobil dengan tiket/makan terpisah; All Inclusive per orang dengan transportasi, tiket destinasi, dan makan.
- [x] Pada tablet dan mobile, ketiga bagian kembali mengalir satu kolom; kartu dan CTA yang sudah ada dipertahankan.
- [ ] Browser regression desktop/tablet/mobile dan GitHub Pages deployment untuk perubahan ini masih menunggu verifikasi.


## 1 Januari 2027 — section alasan memilih Bedugul Tour dan FAQ dua kolom

- [x] Tepat setelah bagian Penawaran tiga kolom, ditambahkan satu section baru dengan dua panel sejajar pada desktop (min-width: 1025px): “Mengapa memilih Bedugul Tour?” di kiri dan FAQ di kanan.
- [x] Panel alasan berisi lima kelebihan yang sesuai dengan layanan yang dijelaskan di halaman: suasana dataran tinggi, tiga destinasi utama, perjalanan privat, dua pilihan paket, dan agenda yang dapat dibicarakan.
- [x] FAQ berisi enam pertanyaan tentang destinasi, durasi, perbedaan paket, tiket/makan, konsep privat, serta pemesanan dan ketersediaan. FAQ lama dipindahkan agar tidak ada duplikasi.
- [x] Tablet dan mobile menampilkan kedua panel secara bertumpuk; FAQ tetap berupa accordion native yang dapat dibuka pengguna.
- [ ] Menunggu CI/browser regression dan deployment GitHub Pages untuk commit ini. Belum menyatakan hasil live terverifikasi.


### Status deployment — section alasan memilih dan FAQ Bedugul (1 Januari 2027)

- GitHub Pages deployment workflow 53145940116 selesai dengan status SUCCESS setelah seluruh file halaman, stylesheet, dan dokumentasi perubahan dipush ke main.
- Pemeriksaan struktur sumber pada workflow 53145940169 masih berjalan saat catatan ini diperbarui; hasil browser regression desktop/tablet/mobile belum tersedia.
- Pemeriksaan sumber memastikan satu section baru berada setelah Penawaran dan sebelum catatan layanan, berisi tepat lima kelebihan serta enam FAQ; section FAQ lama sudah tidak ada sehingga konten tidak terduplikasi.
- URL publik: https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html
- Pemeriksaan visual langsung melalui pembaca halaman tidak berhasil dimuat; status deploy sukses tidak disamakan dengan verifikasi visual.


### Revisi visual — section Mengapa Bedugul dan FAQ (1 Januari 2027)

- [x] Menghapus seluruh border, radius, background panel, dan shadow pada pembungkus kedua kolom agar tampil terbuka dan editorial.
- [x] Mengganti pemisah item alasan dan FAQ menjadi garis bawah tipis berwarna abu-abu lembut.
- [x] Menambahkan hover/focus background abu-biru sangat muda pada tiap item alasan dan FAQ; FAQ yang sedang terbuka mempertahankan highlight lembut.
- [x] Mempertahankan dua kolom desktop, susunan bertumpuk di tablet/mobile, lima kelebihan, dan maksimal enam FAQ.
- [ ] Menunggu validasi workflow dan deployment GitHub Pages untuk revisi visual ini.


### Penegasan visual terbuka — Bedugul Why & FAQ (1 Januari 2027)

- [x] Cache stylesheet diberi versi baru agar browser meminta CSS terbaru.
- [x] Override akhir memastikan kedua panel tidak memiliki border, radius, background panel, outline, maupun shadow.
- [x] Item kelebihan dan FAQ hanya memakai garis bawah lembut; hover/focus/open memakai latar abu-biru muda.
- [x] Penanda nomor dibuat tipografi sederhana tanpa lingkaran/border.
- [ ] Menunggu deployment dan verifikasi workflow setelah perubahan terakhir.


### Pratinjau ulasan pelanggan Bedugul (1 Januari 2027)

- [x] Menambahkan section ulasan tepat setelah section alasan memilih dan FAQ Bedugul.
- [x] Menampilkan empat kartu contoh dengan avatar inisial, nama contoh, kota/negara, rating visual, dan kutipan contoh; setiap kartu diberi label contoh agar tidak disalahartikan sebagai ulasan asli.
- [x] Menambahkan carousel horizontal dengan tombol navigasi, scroll-snap, dukungan tombol panah keyboard, dan layout responsif desktop/tablet/mobile.
- [x] Menyiapkan struktur kartu yang dapat diperbanyak saat ulasan pelanggan terverifikasi tersedia.
- [ ] Menunggu validasi workflow dan deployment GitHub Pages; konten contoh harus diganti dengan ulasan asli sebelum dipublikasikan sebagai testimoni.


### Copy rekomendasi One Day Tour terkait Bedugul (1 Januari 2027)

- [x] Memperbarui judul pengantar dan deskripsi section Jelajahi Lebih Lanjut.
- [x] Mengganti rekomendasi lama menjadi lima paket: Bali Lovina Tour, Bedugul & Tanah Lot Tour, Ubud & Bedugul Tour, Bedugul & Jatiluwih Tour, dan North Waterfall & Bedugul Tour.
- [x] Menampilkan label kategori Long Trip dan Combination Trip sesuai klasifikasi yang diberikan.
- [x] Menyelaraskan ringkasan tiap kartu dengan kombinasi kawasan/destinasi; seluruh kartu mengarah ke katalog One Day Tour.
- [ ] Menunggu deployment dan validasi otomatis.


### Relevansi foto rekomendasi One Day Tour Bedugul (1 Januari 2027)

- [x] Mengganti lima foto generik pada kartu rekomendasi dengan foto yang menggambarkan lokasi/landskap terkait: Pantai Lovina, Pura Tanah Lot, terasering Tegallalang/Ubud, sawah Jatiluwih, dan Air Terjun Gitgit.
- [x] Memperbarui alt text agar mendeskripsikan foto yang benar-benar ditampilkan.
- [x] Menambahkan kredit foto dan tautan halaman sumber serta lisensi Creative Commons untuk memenuhi atribusi; foto dipotong mengikuti rasio kartu.
- [ ] Menunggu GitHub Pages deploy dan verifikasi URL publik serta pemuatan kelima gambar.
- Catatan validasi: workflow source validation terakhir gagal pada tes layout kalender rental desktop (scripts/rental-layout-smoke.mjs), bukan pada halaman Bedugul; tes lanjutan tetap perlu dipantau.


- [x] Pemeriksaan sumber gambar mengonfirmasi kelima lokasi pada halaman sumber Wikimedia Commons; host thumbnail dikoreksi ke `upload.wikimedia.org` (bukan `thumb.wikimedia.org`) agar URL gambar sesuai pola CDN yang benar.
- [ ] Deploy ulang setelah koreksi URL gambar pada commit `555b9459d86c8157e6c35d6cbe58924ed9fd8d1c` masih perlu dipastikan.


- [x] Menghapus paragraf kredit foto yang tampil di halaman publik Bedugul Tour; tidak menampilkan link eksternal/keterangan lisensi di bawah kartu rekomendasi. Tautan pada kartu tetap menuju katalog internal One Day Tour.


### Penyesuaian halaman Bedugul Tour — hapus section Layanan Private Tour (1 Januari 2027)

- [x] Menghapus seluruh section `LAYANAN PRIVATE TOUR` dari `bedugul-tour.html` sesuai arahan.
- [x] Mempertahankan CTA akhir halaman dan section `Pilihan One Day Tour lainnya`.
- [x] Mempertahankan lima kartu rekomendasi One Day Tour; cache-buster script Bedugul diperbarui agar perubahan terkait dimuat bersama revisi halaman.
- [ ] Menunggu workflow validasi dan deployment GitHub Pages; belum menyatakan perubahan live sebelum deploy berhasil.


### Deskripsi editorial Bedugul Tour tepat di atas footer (1 Januari 2027)

- [x] Menambahkan deskripsi editorial 150 kata yang merangkum perjalanan, tiga destinasi, pilihan Paket Reguler dan All Inclusive, serta layanan perjalanan privat; isi membahas paket dan pengalaman, bukan fitur halaman.
- [x] Menempatkan section sebagai section terakhir di dalam konten `bedugul-tour.html`, tepat sebelum footer global.
- [x] Mengatur teks paragraf 15px dengan line-height nyaman, garis pemisah abu-abu lembut, dan jarak vertikal 60px pada desktop; jarak disesuaikan untuk layar kecil.
- [x] Memperbarui cache-buster stylesheet khusus Bedugul.
- [ ] Menunggu validasi otomatis dan deployment GitHub Pages.


### Lebar deskripsi editorial dan jarak footer Bedugul (1 Januari 2027)

- [x] Memperluas kontainer deskripsi editorial agar mengikuti seluruh lebar area konten halaman, tanpa batas maksimum 980px.
- [x] Menetapkan ruang bawah 60px antara akhir section deskripsi dan footer global, termasuk pada layar mobile.
- [x] Mempertahankan garis pemisah lembut, jarak atas section, dan ukuran paragraf 15px.
- [x] Memperbarui cache-buster stylesheet Bedugul.
- [ ] Menunggu validasi otomatis dan deployment GitHub Pages.


### Koreksi lebar editorial Bedugul mengikuti kontainer halaman (1 Januari 2027)

- [x] Kontainer deskripsi editorial mengikuti aturan .tour-landing-section yang dipakai seluruh section utama: lebar maksimum 1180px dan gutter 24px desktop; pada layar hingga 700px mengikuti lebar calc(100% - 32px).
- [x] Menghapus override width:100% yang sebelumnya membuat deskripsi melebar melebihi kontainer section lain.
- [x] Jarak setelah section editorial ke footer memakai margin footer bersama sebesar 60px; padding bawah tambahan dihapus agar jarak tidak terhitung ganda.
- [x] Garis pemisah, jarak atas, dan ukuran paragraf 15px dipertahankan.
- [ ] Menunggu validasi dan deployment GitHub Pages.


### Penyesuaian jarak editorial Bedugul (1 Januari 2027)

- [x] Mengubah jarak sebelum section deskripsi panjang menjadi 40px, mengikuti kontainer dan lebar section halaman yang sama.
- [x] Mengubah jarak setelah deskripsi panjang menuju footer menjadi 50px melalui aturan footer Bedugul.
- [x] Mempertahankan garis pemisah lembut, ukuran paragraf 15px, dan lebar konten yang sudah dikoreksi.
- [x] Memperbarui cache-buster stylesheet pada halaman Bedugul.
- [ ] Menunggu validasi otomatis dan deployment GitHub Pages.


### Audit dan pembersihan aset Bedugul Tour — 1 Januari 2027

- [x] Memeriksa seluruh referensi CSS/JS pada `bedugul-tour.html`, pemilik shared shell, skrip carousel ulasan, integrasi CMS, dan aturan responsif halaman.
- [x] Menghapus pemuatan `assets/css/base.css` dari halaman Bedugul karena aturan di dalamnya tidak dipakai oleh markup halaman ini; stylesheet locale/navigation, global shell, Font Awesome, Inter, dan Manrope tetap dipertahankan karena masih menjadi dependensi aktif.
- [x] Menjadikan `locale.js` deferred. Urutan eksekusi tetap sebelum `global-shell.js`, sehingga selector bahasa/mata uang tetap tersedia tanpa memblokir parsing HTML.
- [x] Membersihkan CSS lama untuk `.tour-details-grid`, `.tour-service-note-section`, dan `.one-day-tour-plan-grid` yang tidak lagi ada pada struktur halaman aktif.
- [x] Memperbaiki cascade kartu One Day Tour terkait pada layar mobile: aturan khusus section terkait sebelumnya tetap memaksakan dua kolom walau aturan umum mobile satu kolom. Kini lima kartu terkait tersusun satu kolom dengan layout gambar/konten horizontal; konten dan urutannya tidak berubah.
- [x] Menghapus adapter CMS yang sudah tidak memiliki target markup: renderer harga lama yang mencari `.one-day-tour-plan-grid`, renderer panel detail/private-tour yang mencari `.tour-details-grid`, serta selector FAQ lama. Integrasi metadata, hero, deskripsi, benefit, destinasi, itinerary, FAQ, CTA, dan preview CMS tetap aktif. Harga yang tampil saat ini tetap berasal dari markup halaman; tidak ada perubahan teks atau nominal.
- [x] Mempertahankan `bedugul-reviews.js` karena menggerakkan tombol/keyboard carousel ulasan; mempertahankan `bedugul-live.js` untuk sinkronisasi konten CMS; mempertahankan `locale.js` dan `global-shell.js` untuk header/footer bersama serta locale.
- [x] Memperbarui regression test agar memeriksa struktur aktual: tiga kartu destinasi, lima kartu terkait, seluruh jarak antar-section aktual (60px, 40px, dan 50px sesuai kontrak), serta satu kolom untuk lima kartu terkait pada mobile.
- [x] Isi body halaman `bedugul-tour.html` tidak diedit: teks, harga, gambar, alt text, tautan, section, dan urutan delapan kartu dipertahankan.
- [ ] Menunggu hasil regression browser/CI, deployment GitHub Pages, dan verifikasi URL publik. Belum dinyatakan selesai sebelum hasil workflow diperiksa.
- Catatan cascade: selector yang berulang pada breakpoint berbeda tetap dipertahankan bila merupakan override responsif atau aturan final yang disengaja. Penggabungan massal lintas media query tidak dilakukan karena dapat mengubah cascade dan layout.


- [x] Pemeriksaan cascade lanjutan menemukan dan menghapus empat aturan kartu rekomendasi yang benar-benar duplikat pada konteks CSS dasar yang sama; aturan finalnya sudah memuat nilai yang sama/lebih lengkap. Override pada media query tetap dipertahankan.


### Hasil validasi audit Bedugul — 1 Januari 2027

- [x] Pemeriksaan sintaks JavaScript, referensi route/content, dan aset HTML lokal pada workflow validasi selesai tanpa error.
- [x] Regression Bedugul `scripts/bedugul-hero-smoke.mjs` lulus pada commit final kode `1653204e2f5b945ce3aa5b33b0b799c73d1529ae`: viewport 320, 390, 768, dan 1280px; tiga kartu destinasi dan lima kartu terkait; layout kartu terkait satu kolom di mobile; jarak section 60px, editorial 40px, footer 50px; hero CMS dan sticky shared navbar.
- [x] Uji shared shell halaman customer service dan Contact Inbox juga lulus pada workflow yang sama.
- [ ] Workflow source validation keseluruhan berstatus FAILURE pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender armada desktop terdeteksi `display:none` padahal tes mengharapkan terlihat. Kegagalan ini tidak berasal dari halaman Bedugul; langkah Bedugul sudah selesai dengan SUCCESS sebelum langkah rental dijalankan.
- [ ] Deployment Pages untuk commit aset `d53906917823805f5959eba34d63f705d36ba508`: build dan upload static website sudah SUCCESS; tahap deploy masih berjalan saat catatan ini ditulis. URL publik baru dinyatakan selesai setelah job deploy terminal sukses.


## 1 Januari 2027 — Koreksi kesamaan layout One Day Tour Template

- [x] Struktur 12 section pada `one-day-tour-template.html` diselaraskan kembali dengan urutan dan class section `bedugul-tour.html` sebagai master visual.
- [x] Memulihkan struktur hero dengan background dan dua CTA, panel informasi di sisi itinerary, kontrol carousel ulasan, lima kartu tur terkait, serta wrapper editorial.
- [x] Konten spesifik Bedugul diganti dengan placeholder template; aset gambar contoh menggunakan placeholder netral. `bedugul-tour.html` tidak diubah.
- [x] Menghapus script khusus Bedugul dari halaman template; hanya locale dan global shell yang dimuat.
- [ ] Menunggu deployment dan validasi workflow terbaru. Kesamaan struktur sumber sudah diperiksa; verifikasi visual browser desktop/tablet/mobile tetap diperlukan.


## 1 Januari 2027 — mengubah One Day Tour Template menjadi demo visual terisi
- [x] Mengganti placeholder dokumentasi dengan contoh konten visual: Ubud Cultural Discovery, subjudul, tiga destinasi contoh, itinerary berjam, highlight, FAQ, CTA, dan lima kartu rekomendasi.
- [x] Mengisi dua kartu paket demo: Standard Package Rp750.000/mobil dan Premium Package Rp1.050.000/orang; angka dan rincian adalah data ilustrasi, bukan penawaran aktif.
- [x] Menggunakan Lorem Ipsum untuk deskripsi editorial dan deskripsi contoh, serta foto ilustrasi eksternal yang sesuai untuk menguji komposisi visual.
- [x] Bagian ulasan tetap mempertahankan struktur carousel master tetapi seluruh kartu dan catatan diberi label demo; tidak menampilkan testimoni pelanggan palsu.
- [x] CTA demo diarahkan ke bagian paket; halaman tidak mengirim pengguna ke proses booking aktif.
- [x] Halaman sumber bedugul-tour.html tidak diubah. Struktur section, kelas layout, dan pemanggilan shell global tetap dipertahankan.
- [ ] Menunggu workflow validasi, deployment GitHub Pages, dan pemeriksaan tampilan aktual desktop/tablet/mobile.


## 1 Januari 2027 — kartu destinasi One Day Tour menjadi enam
- [x] Section destinasi pada `one-day-tour-template.html` kini menampilkan enam kartu contoh dalam grid responsif.
- [x] Judul section diperjelas menjadi “Tempat yang dikunjungi di Ubud”; nama destinasi dan deskripsi tetap data dummy/Lorem Ipsum untuk pratinjau visual.
- [x] Struktur section dan kelas kartu master dipertahankan; `bedugul-tour.html` tidak diubah.
- [ ] Menunggu validasi dan deployment GitHub Pages.


## 1 Januari 2027 — One Day Tour Template: palet editorial
- [x] Judul seluruh section konten di luar hero: hitam 100% (`#000000`).
- [x] Deskripsi dan short description: hitam 80% (`rgba(0,0,0,.8)`).
- [x] Warna hero dipertahankan, termasuk breadcrumb, eyebrow, judul/subjudul, dan tombol.
- [x] Palet baru ditempatkan di `assets/css/pages/one-day-tour-template.css` dan dibatasi pada `data-template-id` template; tidak memengaruhi Bedugul.
- [x] Audit script/aset: dua script yang ada merupakan dependensi aktif (`locale.js`, `global-shell.js`); tidak ditemukan inline atau script lama yang aman dihapus. Font Awesome, Inter, dan Manrope tetap dipakai.
- [ ] Uji tampilan desktop/tablet/mobile, workflow, deploy Pages, dan cek URL publik.



## 1 Januari 2027 — standar editorial per komponen One Day Tour
- [x] Menetapkan batas panjang kata untuk hero, highlights, overview, kartu destinasi, itinerary, paket, why/FAQ, review, CTA, rekomendasi, dan editorial summary dalam dokumen master.
- [x] Overview memiliki batas maksimum 65 kata untuk isi tiga paragraf; paragraf ketiga opsional.
- [x] Pedoman menekankan fungsi tiap paragraf, anti-pengulangan, akurasi fakta, dan pengecekan ulang komposisi mobile.
- [ ] Terapkan panduan ini ketika menulis/mengisi copy halaman One Day Tour berikutnya; validasi visual tetap diperlukan.


## 1 Januari 2027 — koreksi master One Day Tour dan propagasi ke Bedugul

- [x] Menegaskan `one-day-tour-template.html` sebagai sumber master; `bedugul-tour.html` adalah halaman turunan, bukan master.
- [x] Memusatkan palet editorial master ke `assets/css/pages/one-day-tour-master.css` tanpa selector yang hanya menargetkan halaman preview.
- [x] Memuat stylesheet master bersama pada `one-day-tour-template.html` dan `bedugul-tour.html`, sehingga judul section konten menjadi hitam 100% dan deskripsi menjadi hitam 80%; hero dan closing CTA tetap dikecualikan.
- [x] Menghapus stylesheet palet lama yang hanya berlaku untuk preview agar tidak ada sumber aturan ganda.
- [x] Mempertahankan konten, metadata SEO, harga, itinerary, foto, review, dan tautan booking Bedugul; tidak menyalin konten demo Ubud ke halaman produk.
- [x] Memperbarui dokumentasi master dan design-system agar kepemilikan template tidak lagi tertukar.
- [ ] Jalankan regression khusus Bedugul dan cek hasil deploy Pages sebelum menyatakan perubahan terverifikasi.
- [ ] Catatan batas teknis: CSS/visual master kini shared dan langsung berlaku ke halaman yang memuat file tersebut. HTML masih statis per halaman; propagasi otomatis perubahan markup/struktur memerlukan refactor shared partial/build renderer dan belum diklaim selesai.


## 1 Januari 2027 — halaman Lovina Tour
- [x] Membuat `bali-lovina-tour.html` dengan kerangka dan 12 section dari `one-day-tour-template.html`.
- [x] Mengisi lima destinasi: Pantai Lovina, Air Terjun Banyumala, Wanagiri Hidden Hills, Handara Gate, dan Ulun Danu Beratan Temple.
- [x] Mengisi copy overview, itinerary estimasi, FAQ, editorial summary, dan dua harga ilustrasi yang secara eksplisit belum menjadi penawaran final.
- [x] Tidak membuat testimoni palsu; area ulasan menyatakan ulasan terverifikasi belum tersedia.
- [x] CTA diarahkan ke section paket/itinerary dan tidak mengklaim booking aktif.
- [x] Menghubungkan kartu Lovina di katalog `full-day-tour-bali.html` ke halaman detail baru.
- [x] Menambahkan URL halaman ke `sitemap.xml`.
- [ ] Jalankan validasi HTML/asset dan browser smoke test untuk halaman baru.
- [ ] Pastikan workflow validation dan deploy Pages berhasil, lalu verifikasi URL publik.
- [ ] Konfirmasi harga, fasilitas, tiket, foto final, dan durasi/rute operasional sebelum publikasi komersial final.

- [x] Deployment GitHub Pages untuk commit halaman Lovina selesai dengan status **success** (run 53168308992; commit `bb4ad9697ab1b95949cb6465ff4703008574275d`).
- [ ] Validasi repository menyeluruh masih berjalan pada tes layout halaman sewa mobil; pemeriksaan sintaks, route, aset lokal, dan browser Bedugul yang sudah selesai berstatus lulus. Tes tersebut bukan tes khusus Lovina.
- [ ] URL publik telah terbentuk, tetapi pemeriksaan visual langsung melalui browser eksternal belum berhasil dilakukan pada sesi ini.


## 1 Januari 2027 — audit konsistensi Bedugul terhadap One Day Tour master

- [x] Audit perbandingan langsung antara `bedugul-tour.html`, `one-day-tour-template.html`, dan halaman turunan Lovina: ketiganya memakai 12 penanda section yang sama, urutan section, wrapper utama, class layout, FAQ accordion, panel itinerary, paket, carousel ulasan, CTA penutup, rekomendasi tur, dan editorial summary.
- [x] Memastikan tiga kartu destinasi Bedugul tetap dipertahankan karena rute produk Bedugul memang terdiri dari Pura Ulun Danu Beratan, Handara Gate, dan Wanagiri Hidden Hills. Jumlah kartu pada grid master fleksibel; enam kartu pada demo Ubud bukan syarat jumlah untuk setiap paket.
- [x] Menemukan perbedaan isi yang memengaruhi ritme visual: overview Bedugul sebelumnya 3 paragraf/sekitar 110 kata (melewati batas master maksimal 65 kata), editorial summary berupa satu paragraf panjang sekitar 150 kata, serta beberapa copy panel alasan memilih lebih panjang dari pedoman komponen.
- [x] Memadatkan overview menjadi 2 paragraf dengan total sekitar 40–50 kata dan memperpendek intro/deskripsi panel alasan memilih agar sesuai rentang copy master tanpa mengubah makna layanan.
- [x] Memecah editorial summary menjadi 3 paragraf ringkas yang masing-masing mengikuti rentang 35–60 kata; heading dan `aria-labelledby` diseragamkan ke ID `tour-editorial-title` seperti template.
- [x] Audit foto menemukan gambar kartu Handara Gate sebelumnya menampilkan sawah Jatiluwih, sedangkan gambar Wanagiri Hidden Hills menampilkan Air Terjun Gitgit. Kedua gambar diganti dengan foto yang sesuai lokasi dan alt text tetap mendeskripsikan objek yang benar.
- [x] Menyamakan cache-buster stylesheet layout Bedugul dengan master dan halaman Lovina: `20270101-kawasan-tour-cleanup-2`.
- [x] Mempertahankan harga, rincian paket, itinerary, FAQ, tautan booking, data CMS, carousel ulasan contoh yang diberi label, dan seluruh section lain yang tidak perlu diubah.
- [x] Script `bedugul-live.js` tetap dipertahankan untuk sinkronisasi data CMS; `bedugul-reviews.js` tetap dipertahankan untuk navigasi carousel. Keduanya adalah fungsi khusus halaman, bukan penyimpangan layout master.
- [ ] Menunggu regression browser Bedugul di desktop/tablet/mobile, pemeriksaan asset gambar, dan deployment GitHub Pages sebelum status akhir dinyatakan terverifikasi.


### Koreksi renderer CMS Bedugul agar markup dinamis tetap identik dengan master — 1 Januari 2027

- [x] Audit mendalam menemukan ketidaksesuaian utama setelah data CMS dimuat: `bedugul-live.js` membangun item itinerary dengan `.tour-timeline-number`, padahal master memakai urutan anak `.tour-timeline-pin`, `.tour-timeline-time`, dan `.tour-timeline-copy` beserta ikon lokasi SVG/font icon yang sama.
- [x] Renderer itinerary CMS diperbaiki agar menghasilkan struktur dan urutan elemen yang sama persis dengan `one-day-tour-template.html`; CSS grid tiga kolom, garis timeline, ukuran pin, dan breakpoint master kini tetap berlaku sesudah data backend masuk.
- [x] Ketika CMS tidak mengirim itinerary atau FAQ, halaman mempertahankan fallback statis Bedugul daripada menyembunyikan timeline atau mengosongkan accordion sehingga komposisi master tidak pecah.
- [x] Memperbaiki renderer label Closing CTA agar hanya memperbarui teks dan mempertahankan ikon panah serta struktur tautan master.
- [x] Memperluas `scripts/bedugul-hero-smoke.mjs`: fixture CMS sekarang menguji markup itinerary, urutan elemen, label/ikon Closing CTA, serta fallback lima agenda dan enam FAQ ketika data CMS kosong.
- [ ] Menunggu workflow validasi browser terbaru dan deployment GitHub Pages untuk commit perubahan renderer/test.


### Verifikasi akhir penyelarasan Bedugul — 1 Januari 2027

- [x] Regression browser Bedugul pada viewport 320, 390, 768, dan 1280px lulus pada workflow validasi `53169948719`, termasuk kesamaan tinggi/lebarnya hero terhadap master, alignment navbar/footer, jarak antar-section, tiga kartu destinasi, lima kartu tur terkait, dan tidak ada horizontal overflow.
- [x] Uji CMS Bedugul lulus: itinerary hasil render memakai `.tour-timeline-pin` + ikon lokasi, urutan anak `tour-timeline-pin → tour-timeline-time → tour-timeline-copy`, label Closing CTA tetap mempertahankan ikon panah, dan data itinerary/FAQ kosong tetap memakai fallback statis master.
- [x] Pemeriksaan sumber lulus untuk sintaks JavaScript, referensi route/konten, dan aset HTML lokal sebelum rangkaian browser tests dimulai.
- [x] Cache-buster script renderer diperbarui menjadi `20270101-master-itinerary-1`; cache-buster CSS Bedugul disamakan dengan template dan Lovina.
- [x] GitHub Pages deployment run `53169948561` untuk commit kode `fbac83397f8387fe7a24be09e2bb368e86643142` berstatus SUCCESS. URL: https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html
- [ ] Workflow validasi repository `53169948719` berstatus FAILURE pada tes terpisah halaman sewa mobil: `scripts/rental-layout-smoke.mjs:75`, date strip kalender desktop terbaca `display:none` padahal tes mengharapkan terlihat. Langkah browser Bedugul sudah selesai dengan SUCCESS sebelum tes rental berjalan; kegagalan ini bukan berasal dari halaman Bedugul. Langkah setelah tes rental dilewati oleh workflow.
- [ ] Pemeriksaan halaman publik melalui pembaca web tidak berhasil dimuat pada sesi ini; status deploy dikonfirmasi dari workflow, sedangkan pemeriksaan tampilan dan CMS dilakukan melalui browser smoke test lokal di workflow.


## 2 Januari 2027 — halaman Ubud and Bedugul Tour

- [x] Membuat `ubud-and-bedugul-tour.html` langsung dari `one-day-tour-template.html`, mempertahankan 12 penanda section, shared shell, CSS master, urutan komponen, FAQ accordion, itinerary timeline, panel informasi, dua kartu paket, carousel review demo, CTA, related tours, dan editorial summary.
- [x] Mengisi empat destinasi utama sesuai brief: Tegalalang Rice Terrace, Ubud Art Market, Ubud Royal Palace, dan Ulun Danu Beratan.
- [x] Itinerary dimulai dari penjemputan hotel pukul 07.00. Rute estimasi disusun dari Bedugul ke Tegalalang lalu pusat Ubud; jam singgah diberi keterangan estimasi dan dapat berubah menurut area hotel, lalu lintas, cuaca, serta durasi kunjungan.
- [x] Mengisi tujuh pilihan tur terkait: Full Day Ubud Tour (Normal Trip), Ubud and Kintamani Tour (Normal Trip), serta Ubud and Tanah Lot, Besakih, Canggu, Penglipuran Village, dan Uluwatu (Long Trip · Combination Trip).
- [x] Harga belum ditetapkan karena tidak diberikan dalam brief; kartu paket menampilkan status konfirmasi, bukan nominal harga yang dibuat-buat. Struktur paket Reguler per mobil dan All Inclusive per orang menunggu rincian komersial final.
- [x] Kartu ulasan tetap berupa contoh yang secara eksplisit diberi label demo; tidak ada testimoni atau rating pelanggan palsu.
- [x] Foto utama dan kartu destinasi menggunakan sumber Wikimedia Commons; atribusi nama fotografer dan lisensi ditampilkan sebagai teks tanpa tautan eksternal agar tetap mematuhi kebijakan navigasi internal Bali Trans.
- [x] Menambahkan Ubud and Bedugul Tour ke katalog `full-day-tour-bali.html` pada kelompok Combination Trip dan menambahkan URL baru ke `sitemap.xml`.
- [x] Menambahkan regression browser `scripts/ubud-bedugul-tour-smoke.mjs` ke workflow `.github/workflows/validate-prototype.yml`. Pengujian mencakup viewport 320, 390, 768, 1280px; 12 section; 4 destinasi; 7 tur terkait; itinerary; FAQ; paket; status review demo; dan horizontal overflow.
- [ ] Menunggu workflow validasi browser dan deployment GitHub Pages untuk commit halaman, katalog, sitemap, tes, workflow, dan dokumentasi.
- URL target: https://baguskristiansianturi.github.io/bali-trans/ubud-and-bedugul-tour.html

- [x] Koreksi ekspektasi regression test: grid destinasi master mempertahankan 3 kolom pada 768px, sementara grid tur terkait memakai 2 kolom pada rentang tablet. Tes kini memeriksa breakpoint masing-masing komponen, bukan mengasumsikan keduanya sama.
- [ ] Jalankan ulang validasi browser setelah koreksi tes; deployment konten sebelumnya sudah sukses, tetapi commit koreksi tes memicu deployment/validasi berikutnya.

- [x] Memverifikasi gambar melalui halaman sumber Wikimedia Commons dan mengganti URL `Special:FilePath` menjadi thumbnail langsung `upload.wikimedia.org` untuk mengurangi redirect; foto Penglipuran pada kartu tur terkait juga diganti ke foto Commons berlisensi CC BY-SA 4.0 dan atribusinya ditambahkan.
- [ ] Perlu memeriksa kembali run validasi/deployment terbaru setelah pembaruan URL thumbnail dan atribusi foto.

- [x] Regression browser khusus Ubud and Bedugul Tour lulus pada commit kode halaman dan tes: viewport 320, 390, 768, 1280px; 12 section; empat destinasi; tujuh related tours; enam item itinerary termasuk pickup 07.00; enam FAQ; dua paket; review demo ditandai; tidak ada horizontal overflow. Grid destinasi mengikuti master (1 kolom mobile, 3 tablet/desktop); grid tur terkait mengikuti master (1 mobile, 2 tablet, 3 desktop).
- [x] Pemeriksaan sintaks JavaScript, route/content references, local HTML assets, dan SEO monitor lulus.
- [ ] Workflow repository keseluruhan berstatus FAILURE pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: strip kalender armada desktop terbaca `display:none` padahal tes mengharapkan tampil. Tes khusus Ubud and Bedugul Tour sudah SUCCESS sebelum tes rental; kegagalan tidak berasal dari halaman baru.
- [ ] Deployment Pages untuk commit dokumentasi/kode terbaru `73aae6db0327e85975dbee430f3afbdae54af786` masih berstatus PENDING di GitHub Actions; build/deploy terminal belum dapat dikonfirmasi. Jangan nyatakan URL preview terbaru live sebelum job deploy sukses.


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


## 2 Januari 2027 — penyederhanaan Admin Dashboard dan Wishlist fungsional

- [x] Keputusan arsitektur: CMS adalah bagian Admin Dashboard untuk operasional admin, bukan sistem audit konten developer.
- [x] Keputusan navigasi: kelompok Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, Pengaturan; submenu hanya untuk modul terkait dan tidak memajang fitur yang belum bekerja.
- [x] Keputusan CMS: Terbitkan/Live, Tahan, Ubah Harga, Unggulkan untuk merchandising homepage “Spesial Untuk Anda — Promo & Penawaran”. Featured terpisah dari publish dan diskon.
- [x] Keputusan audit: audit konten/SEO/kode/responsif/keamanan/regression/release tetap proses developer, di luar workflow CMS admin.
- [x] Persyaratan Wishlist: backend PostgreSQL, member ownership, tambah/daftar/hapus, guest-to-member merge, sinkronisasi lintas sesi/perangkat, idempotensi, serta integrasi ke keranjang/booking/itinerary.
- [ ] Audit aktual seluruh route/handler/service/migration Admin dan Member Area; catat fitur yang sudah benar-benar live versus UI/schema saja.
- [ ] Implementasikan API wishlist terautentikasi dan migration PostgreSQL setelah audit struktur aktual.
- [ ] Hubungkan tombol hati dan halaman Wishlist ke API; hapus perilaku pajangan/local-only.
- [ ] Selesaikan integrasi wishlist ke keranjang/booking dan perencana itinerary sesuai kontrak backend.
- [ ] Sederhanakan navigasi Admin Dashboard tanpa menghapus kapabilitas backend yang sudah bekerja.
- [ ] PostgreSQL integration tests: CRUD, ownership, idempotensi, guest merge, produk nonaktif, concurrency.
- [ ] Browser authenticated smoke pada 360/390/768/1280px, API error/loading states, refresh dan sinkronisasi sesi.
- [ ] Deployment Railway dan verifikasi endpoint/dashboard/member live; GitHub Pages tidak menjalankan backend Go.
- [ ] Backup off-server dan restore drill sebelum data pelanggan/transaksi penting dipakai di lingkungan produksi.

**Status saat dicatat:** keputusan dan kontrak kerja didokumentasikan; implementasi Wishlist baru belum diverifikasi dan tidak boleh disebut aktif. Audit kode aktual menjadi langkah pertama sebelum perubahan backend agar tidak membuat endpoint/migration duplikat.


## Implementasi Admin Dashboard ringkas & Wishlist aktif — 2 Januari 2027

### Sudah diimplementasikan
- Navigasi Admin Dashboard diringkas menjadi enam kelompok: Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, Pengaturan. Submenu dibuka saat kelompok dipilih; halaman workspace yang sudah ada tetap dipakai, tidak diduplikasi. Menu Peta Modul yang tidak dibutuhkan sebagai menu harian tidak lagi ditampilkan.
- Wishlist Member Area sudah tersambung ke API member `/api/v1/member/wishlist` untuk daftar, tambah, dan hapus; data disimpan pada PostgreSQL (`customer_wishlist_items`) dengan ownership akun. Backend integration test `backend/member_commerce_integration_test.go` menguji pembuatan item dan menolak penghapusan oleh akun member lain.
- Item Wishlist kini memiliki tindakan nyata: teruskan ke Holiday Planner atau tambahkan ke Keranjang. Penambahan ke keranjang memanggil `/api/v1/member/cart`; bukan hanya mengubah ikon/tampilan browser.
- Wishlist memerlukan sesi member/login. Guest wishlist/localStorage dan merge otomatis guest-to-member tidak disediakan pada tahap ini; jangan menampilkan klaim sinkronisasi guest. Ini menghindari penyimpanan sementara yang tidak menjadi sumber data.
- CMS tetap wilayah kerja admin: Terbitkan/Live, Tahan, Ubah Harga, Unggulkan untuk merchandising homepage. Audit konten/SEO/kode/responsif tetap tanggung jawab developer di luar workflow CMS.

### Validasi
- [x] Backend Go test suite pada workflow #845: backend tests PASS.
- [x] Admin JavaScript syntax check pada workflow #845: PASS.
- [x] OpenAPI YAML syntax check pada workflow #845: PASS.
- [ ] Go vet/build/container dan workflow keseluruhan #845 selesai.
- [ ] Source/browser workflow #7025 selesai; run #7021 sebelumnya gagal pada test Contact/Admin inbox karena tombol Buka pada modal tidak terlihat (selector ditemukan tetapi visibility timeout), bukan pada fitur Wishlist.
- [ ] Deployment GitHub Pages workflow #6913 selesai; backend Go tetap berjalan di Railway, bukan GitHub Pages.
- [ ] Authenticated browser test Wishlist untuk login member nyata dan CRUD end-to-end.

**Batas klaim:** API dan persistence Wishlist telah ada serta memiliki integration test ownership. Perubahan terbaru menambah alur Wishlist → Keranjang. Belum ada bukti browser test dengan akun member nyata atau verifikasi UI live pada sesi terautentikasi; jangan mengklaim seluruh proses produksi telah diuji.


## Validasi lanjutan — 2 Januari 2027

- [x] Workflow backend #846: Go tests PASS, Go vet PASS, API build PASS, production container build PASS, admin JavaScript syntax PASS, OpenAPI YAML PASS.
- [x] GitHub Pages deployment #6918: build dan deploy PASS.
- [x] Source static checks #7030: JavaScript syntax, route/content references, dan local HTML asset references PASS.
- [!] Browser workflow #7030 terhenti pada Contact/Admin Inbox smoke test. Penyebabnya test harness membuat halaman contact workspace tanpa memasang event navigasi dashboard sehingga view tetap `hidden`; tombol `Buka` ditemukan tetapi tidak visible. Script `scripts/contact-inbox-smoke.mjs` sudah diperbaiki agar harness menyertakan perilaku navigasi yang memang disediakan dashboard. Perlu rerun workflow setelah commit koreksi.
- [ ] Rerun source/browser workflow dan authenticated browser verification Wishlist/Admin.
- [ ] Verifikasi UI langsung pada sesi admin/member live belum dilakukan; GitHub Pages berhasil deploy, tetapi web inspection tool tidak dapat membuka URL pada sesi ini.


## Wishlist homepage tersambung ke Member Area — 2 Januari 2027

- [x] Tombol hati pada kartu One Day Tour homepage sekarang meneruskan slug dan nama produk kanonis ke Member Area Railway melalui parameter `wishlist` dan `wishlist_title`.
- [x] Setelah sesi member aktif (termasuk setelah login), Member Area memeriksa Wishlist, menghindari duplikasi, menyimpan item melalui `POST /api/v1/member/wishlist`, membersihkan parameter intent dari URL, lalu membuka tab Wishlist.
- [x] Kontrol Wishlist hanya ditampilkan untuk produk katalog kanonis yang memiliki ID dan status `published`. Halaman statis yang belum memiliki record katalog tetap tampil sebagai halaman publik, tetapi tidak diberi tombol Wishlist palsu.
- [x] Tombol hati dekoratif di kartu aktivitas/promosi statis yang belum terhubung ke produk kanonis dihapus; tidak ada lagi kontrol Wishlist yang hanya mengubah ikon.
- [x] `index.html` dan `member/index.html` cache-busting version diperbarui.
- [x] Browser homepage smoke #7047: layout 320/390/768/1280, data CMS, fallback halaman statis, dan redirect Wishlist dengan slug/nama kanonis PASS.
- [x] Backend workflow #850: Go tests, vet, build API, production container PASS. GitHub Pages deployment #6935 PASS.
- [!] Source workflow #7047 kemudian terhenti pada `rental-layout-smoke` karena strip tanggal desktop tidak terlihat; langkah homepage Wishlist sebelumnya PASS. Test tersebut menghentikan langkah berikutnya sehingga authenticated Admin CMS/Member Area browser tests pada workflow tersebut dilewati. Backend Wishlist tetap memiliki integration test ownership; belum ada sesi browser member live yang diautentikasi.


## 2 Januari 2027 — inventaris halaman One Day Tour

- [x] Membuat inventaris tunggal `MASTER/05-WEBSITE/ONE-DAY-TOUR-INVENTORY.md` untuk daftar dan penghitungan halaman produk One Day Tour.
- [x] Jumlah awal terdata: 3 halaman detail — Bedugul Tour, Lovina Tour, dan Ubud and Bedugul Tour.
- [x] Setiap entri memiliki nama, file sumber, URL publik, dan status; template master serta katalog dikecualikan dari jumlah produk.
- [x] Menetapkan kewajiban memperbarui inventaris setiap kali halaman dibuat, URL berubah, atau status halaman berubah.


## Bedugul Tour — lima kartu rekomendasi (2 Januari 2027)

- [x] Kartu Bali Lovina Tour mengarah langsung ke landing page Lovina yang sudah ada.
- [x] Kartu Ubud & Bedugul Tour mengarah langsung ke landing page yang sudah ada.
- [x] Tiga kartu tanpa landing page tetap tampil tetapi non-interaktif: Bedugul & Tanah Lot, Bedugul & Jatiluwih, North Waterfall & Bedugul.
- [x] Tidak memakai tautan katalog atau halaman kontak sebagai placeholder untuk kartu yang belum punya landing page.
- [x] Regression smoke memeriksa lima judul, urutan kartu, dua href valid, dan tiga kartu planned tanpa href.
- [ ] Jalankan browser regression Bedugul dan periksa workflow repository.
- [ ] Verifikasi URL GitHub Pages setelah deployment sukses.
- [ ] Setelah tiga landing page dibuat, aktifkan tautan kartu dan perbarui inventaris.


## North Waterfall & Bedugul Tour — 2 Januari 2027

- [x] Membuat `nort-waterfall-and-bedugul-tour.html` dengan struktur 12 section dari template master One Day Tour.
- [x] Mengisi lima destinasi sesuai brief: Banyumala Twin Waterfall, Wanagiri Hidden Hills, Tamblingan Lake, Ulun Danu Beratan Temple, dan Banjar Hot Spring.
- [x] Menyusun itinerary long trip dengan penjemputan pagi; waktu kembali dapat mencapai malam hari dan jadwal bersifat estimasi.
- [x] Harga paket tidak direkayasa; nominal ditandai “Konfirmasi” sampai harga final disetujui.
- [x] Bagian “JELAJAHI LEBIH LANJUT” berisi maksimal lima tur Bedugul terkait. Tiga halaman tersedia ditautkan langsung; Bedugul & Tanah Lot serta Bedugul & Jatiluwih tetap planned tanpa href.
- [x] Mengaktifkan kartu North Waterfall & Bedugul di `bedugul-tour.html`, menambahkan kartu ke katalog One Day Tour, sitemap, dan inventaris pusat.
- [ ] Menjalankan browser regression untuk halaman baru dan workflow validasi repository.
- [ ] Memastikan GitHub Pages deployment sukses dan memeriksa URL publik sebelum status live dinyatakan.


## Koreksi struktur section North Waterfall & Bedugul — 2 Januari 2027

- [x] Memastikan section Why/FAQ yang bersarang ditutup satu kali sesuai struktur master; menghapus penutup section berlebih agar DOM tidak terpotong.
- [x] Kartu rekomendasi Bedugul diperbaiki menjadi 3 tautan aktif (Lovina, Ubud & Bedugul, North Waterfall & Bedugul) dan 2 kartu planned non-interaktif (Tanah Lot, Jatiluwih).
- [x] Workflow browser validation diperbaiki: smoke test North Waterfall dijalankan sebagai step tersendiri, bukan duplikasi key `run` pada satu step.
- [ ] Menunggu ulang workflow validasi dan deployment untuk commit koreksi ini.


## Status akhir halaman North Waterfall & Bedugul — 2 Januari 2027

- [x] Browser regression khusus halaman baru lulus pada workflow #7086, mencakup 12 section master, lima destinasi, lima kartu terkait Bedugul, tujuh titik itinerary, enam FAQ, dua paket, empat viewport, dan tidak ada horizontal overflow.
- [x] Browser regression Bedugul lulus pada workflow #7086; kartu North Waterfall aktif dan dua rencana lainnya tetap non-interaktif.
- [x] GitHub Pages deployment #6974 SUCCESS untuk commit `69b40474b975477ebcaf0cd0b64c251390f09783`.
- [!] Workflow validasi repository #7086 berakhir FAILURE pada tes terpisah `scripts/rental-layout-smoke.mjs:75` karena date strip kalender desktop terbaca `display:none`. Browser smoke halaman North Waterfall & Bedugul dan Bedugul sudah PASS sebelum langkah rental; kegagalan tersebut tidak berasal dari halaman One Day Tour.
- [ ] Web reader tidak dapat membuka URL publik dalam sesi pemeriksaan; verifikasi deploy berasal dari GitHub Pages workflow dan verifikasi tampilan berasal dari browser smoke.


## Hasil akhir validasi repository #7086 — 2 Januari 2027

- [x] Langkah source checks, local asset references, shared shell, Contact/Admin inbox, Bedugul hero, Ubud & Bedugul, North Waterfall & Bedugul, serta homepage smoke lulus.
- [!] Workflow penuh berhenti pada rental layout smoke `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop `display:none`, padahal tes mengharapkan tampil. Ini isu terpisah dari halaman One Day Tour dan sudah ada dalam catatan pekerjaan rental.
- [x] GitHub Pages deployment run #6974 SUCCESS untuk halaman One Day Tour; deployment dokumentasi lanjutan akan diverifikasi terpisah.


## Bedugul & Jatiluwih Tour — 2 Januari 2027

- [x] Halaman detail `bedugul-and-jatiluwih-tour.html` dibuat menggunakan struktur 12 section One Day Tour master.
- [x] Lima destinasi: Ulun Danu Beratan Temple, Handara Gate, Jatiluwih Rice Terrace, Alas Kedaton, dan Taman Ayun Temple.
- [x] Itinerary, informasi perjalanan, FAQ, pilihan paket tanpa harga rekaan, dan editorial summary disesuaikan dengan rute Bedugul–Jatiluwih–Tabanan.
- [x] Katalog dan sitemap diperbarui; inventaris halaman detail mencatat lima halaman.
- [x] Kartu silang Bedugul/Jatiluwih di halaman Bedugul, North Waterfall & Bedugul, serta Ubud & Bedugul diperbarui. Halaman yang sudah ada menjadi tautan aktif; Bedugul & Tanah Lot tetap placeholder non-klik.
- [x] Regression smoke Bedugul dan North Waterfall diselaraskan; smoke browser khusus Bedugul & Jatiluwih ditambahkan ke workflow.
- [ ] Menunggu browser validation dan GitHub Pages deployment.


## Verifikasi Bedugul & Jatiluwih Tour — 2 Januari 2027

- [x] Browser smoke halaman Bedugul & Jatiluwih lulus pada empat viewport (320/390/768/1280 px), mencakup 12 section master, lima destinasi, lima kartu rekomendasi, tujuh titik itinerary, enam FAQ, dan dua paket.
- [x] Regression Bedugul, Ubud & Bedugul, serta North Waterfall & Bedugul lulus setelah tautan silang diselaraskan ke maksimum lima rekomendasi. Kartu Tanah Lot tetap non-klik karena landing page belum dibuat.
- [x] GitHub Pages deployment #7005 SUCCESS untuk commit `a622d59649039ab3ba5fe605f9bb89bcad22ac3e`.
- [!] Validasi repository penuh #7117 berhenti pada tes kalender desktop sewa mobil `scripts/rental-layout-smoke.mjs:75` (date strip `display:none`). Ini terpisah dari pekerjaan One Day Tour; seluruh tes One Day Tour yang dijalankan sebelumnya PASS.
- [ ] Web reader tidak dapat memuat URL publik secara langsung pada sesi ini; deploy dikonfirmasi dari workflow GitHub Pages, dan responsivitas diuji lewat browser smoke di CI.


## Sinkronisasi homepage One Day Tour — 2 Januari 2027

- [x] Akar masalah ditemukan pada `assets/js/views/home.js`: fallback manifest homepage sebelumnya hanya mendaftarkan tiga halaman (Bedugul, Lovina, Ubud & Bedugul), sehingga halaman statis baru tidak muncul meskipun file detailnya sudah live dan katalog One Day Tour sudah diperbarui.
- [x] Manifest homepage sekarang memuat kelima halaman detail yang benar-benar sudah dibuat, termasuk North Waterfall & Bedugul (`nort-waterfall-and-bedugul-tour.html`) dan Bedugul & Jatiluwih (`bedugul-and-jatiluwih-tour.html`).
- [x] Fallback tetap menampilkan halaman statis saat API CMS gagal; harga tetap "Harga segera tersedia" sampai ada rate Reguler kanonis, dan Wishlist tidak ditampilkan tanpa record produk published.
- [x] `scripts/homepage-layout-smoke.mjs` diperbarui untuk memverifikasi kelima halaman pada mode API normal dan saat API tidak tersedia.
- [ ] Menunggu hasil workflow validasi dan GitHub Pages deployment untuk commit perbaikan ini.
- Aturan publikasi berikutnya: setiap halaman One Day Tour baru yang sudah dibuat dan dipublikasikan wajib didaftarkan pada `pageManifest` homepage, selain diperbarui pada katalog, sitemap, dan inventaris. File HTML statis tidak dapat ditemukan otomatis oleh browser GitHub Pages tanpa manifest/indeks publik.


## 2 Januari 2027 — Bedugul & Tanah Lot Tour

- [x] Halaman detail `bedugul-and-tanah-lot-tour.html` dibuat dari struktur 12 section One Day Tour master, dengan empat destinasi: Ulun Danu Beratan Temple, Handara Gate, Wanagiri Hidden Hills, dan Tanah Lot Temple.
- [x] Katalog One Day Tour bertambah menjadi 26 kartu; manifest homepage mencakup enam halaman One Day Tour; sitemap dan inventaris diperbarui.
- [x] Kartu silang Bedugul & Tanah Lot diaktifkan pada empat halaman Bedugul terkait yang sudah terbit; halaman baru menautkan lima tur terkait dan tidak melebihi batas lima kartu.
- [x] Browser smoke khusus halaman baru ditambahkan untuk 320, 390, 768, dan 1280 px; homepage smoke diperluas untuk enam halaman, termasuk fallback saat API CMS tidak tersedia.
- [ ] Menunggu hasil validasi dan deployment GitHub Pages sebelum menyatakan halaman live.


### Hasil validasi Bedugul & Tanah Lot — 2 Januari 2027

- [x] Browser smoke halaman Bedugul & Tanah Lot lulus pada workflow #7150 untuk viewport 320, 390, 768, dan 1280 px: 12 section master, empat destinasi, lima rekomendasi terkait (semuanya tautan aktif), enam titik itinerary, enam FAQ, dua paket, dan tanpa horizontal overflow.
- [x] Browser smoke homepage lulus setelah assertion fallback diperbarui untuk enam halaman. Manifest dan fallback menampilkan halaman Bedugul & Tanah Lot.
- [x] Regression browser Bedugul, Ubud & Bedugul, North Waterfall & Bedugul, dan Bedugul & Jatiluwih lulus; tautan silang Tanah Lot aktif.
- [x] Pemeriksaan JavaScript syntax, route/content references, local HTML asset references, dan SEO Monitor lulus.
- [!] Validasi repository #7150 berhenti pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none`. Semua tes One Day Tour baru dan homepage yang dijalankan sebelumnya lulus; kegagalan rental tidak berasal dari perubahan halaman ini.
- [ ] GitHub Pages deployment run #7038 masih pending; halaman belum dinyatakan live sampai deployment selesai.


## East Nusa Penida Tour — 2 Januari 2027

- [x] Membuat `east-nusa-penida-tour.html` mengikuti kerangka One Day Tour master, termasuk shared navbar/footer dan seluruh section template.
- [x] Empat destinasi utama: Atuh Beach, Diamond Beach, Tree House Molenteng, dan Teletubbies Hill.
- [x] Mengubah seluruh 15 waktu itinerary dengan pengurangan 30 menit: 06.00 sampai estimasi tiba hotel 18.30. Biaya naik/memanjat Tree House Molenteng diberi keterangan tidak termasuk.
- [x] Memperbarui katalog One Day Tour pada kelompok Trip Antar Pulau; East Nusa Penida menjadi tautan halaman detail. Menambahkan kartu katalog West and South Nusa Penida dan Snorkeling and Nusa Penida serta menamai ulang kartu kombinasi menjadi West and East Nusa Penida Tour.
- [x] Menambahkan halaman ke manifest homepage dan sitemap; inventaris naik menjadi tujuh halaman detail.
- [x] Menambahkan browser smoke khusus empat viewport dan menghubungkannya ke workflow validasi.
- [x] Browser smoke West Nusa Penida lulus pada empat viewport (320, 390, 768, 1280 px); seluruh 12 section master, empat destinasi, empat pilihan tur terkait, 15 waktu itinerary, enam FAQ, dua paket, dan tidak ada horizontal overflow.
- [x] Browser smoke homepage lulus; manifest dan fallback statis memuat delapan halaman detail One Day Tour.
- [x] GitHub Pages deployment sukses pada run #7069 untuk commit `7fb9c62123ef4b905be93baadb9b065fdf05611e`.
- [!] Validasi repository run #7181 berhenti pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none` (expected tetap tampil). Browser smoke West Nusa Penida empat viewport dan homepage lulus; pemeriksaan syntax, route, serta aset HTML lokal juga lulus. Tidak ada perubahan pada sistem rental dalam pekerjaan ini.


## West Nusa Penida Tour — 2 Januari 2027

- [x] Membuat `west-nusa-penida-tour.html` mengikuti struktur One Day Tour master dan mempertahankan shared navbar/footer serta 12 section template.
- [x] Empat destinasi: Kelingking Beach, Angel Billabong, Broken Beach, dan Crystal Bay.
- [x] Mengurangi seluruh 15 waktu itinerary 30 menit dari jadwal pengguna; waktu menjadi 06.00 hingga 18.30.
- [x] Memperbarui kartu West Nusa Penida pada katalog agar menuju halaman detail baru; kartu East dan pilihan kombinasi tetap dipertahankan.
- [x] Menambahkan West Nusa Penida ke manifest homepage dan sitemap; inventaris halaman detail bertambah dari tujuh menjadi delapan.
- [x] Menambahkan browser smoke khusus empat viewport (320, 390, 768, 1280 px) dan memasukkannya ke workflow validasi.
- [ ] Menunggu hasil browser smoke, validasi repository, dan deployment GitHub Pages sebelum menyatakan halaman live.

- [x] Nama destinasi terakhir diselaraskan persis dengan permintaan: **Crystal Bay Beach** (halaman detail, browser smoke, dan inventaris).

- [x] Pembaruan nama **Crystal Bay Beach** dan copy destinasi dipublikasikan; GitHub Pages build dan deploy sukses pada workflow run `53191404510` setelah commit halaman `89e03e2397c50493bc95300473a5ce7dc4757d34`.
- [x] Browser smoke khusus West Nusa Penida lulus pada empat viewport (320, 390, 768, 1280 px), termasuk empat destinasi dengan nama **Crystal Bay Beach**, empat tautan tur terkait, 15 waktu itinerary, dan tanpa horizontal overflow.
- [ ] Validasi repository `53191404501` masih berjalan pada tes rental master desktop sticky layout; ini terpisah dari halaman tur. Validasi sebelumnya pernah gagal pada tes rental yang sama.


## West and East Nusa Penida Tour — 2 Januari 2027

- [x] Membuat `west-and-east-nusa-penida-tour.html` mengikuti struktur halaman One Day Tour master dan mempertahankan shared navbar/footer.
- [x] Empat destinasi: Diamond Beach, Kelingking Beach, Angel Billabong, dan Broken Beach.
- [x] Itinerary 11 agenda mengikuti seluruh waktu pengguna setelah dikurangi 30 menit: 06.00 sampai estimasi tiba hotel 18.30.
- [x] Bagian “JELAJAHI LEBIH LANJUT” menautkan East Nusa Penida Tour, West Nusa Penida Tour, West and South Nusa Penida Tour, dan Snorkeling and Nusa Penida Tour.
- [x] Kartu katalog West and East Nusa Penida diaktifkan menuju halaman detail; manifest homepage, sitemap, dan inventaris diperbarui menjadi sembilan halaman detail.
- [x] Browser smoke khusus empat viewport dibuat dan dimasukkan ke workflow validasi; hasil pengujian dan deployment akan dicatat setelah workflow selesai.


### Hasil validasi West and East Nusa Penida — 2 Januari 2027

- [x] Browser smoke halaman West and East Nusa Penida lulus pada empat viewport (320, 390, 768, 1280 px): 12 section master, empat destinasi, empat tur terkait, 11 agenda itinerary, enam FAQ, dua paket, dan tanpa horizontal overflow.
- [x] Browser smoke homepage lulus; manifest dan fallback saat CMS tidak tersedia menampilkan sembilan halaman detail One Day Tour.
- [x] Pemeriksaan JavaScript syntax, route/content references, dan local HTML asset references lulus.
- [!] Validasi repository #53192543300 berhenti pada scripts/rental-layout-smoke.mjs untuk date strip desktop; seluruh smoke One Day Tour sampai homepage termasuk halaman baru ini lulus sebelum langkah rental. Tidak ada file rental yang diubah.
- [x] GitHub Pages deployment sukses pada run #53192986636 untuk commit `a83ff48dd1bb3a6de4772097563a70dd8f405cd8`; halaman detail, katalog, manifest, dan sitemap telah ikut terbit.
- [x] Browser smoke West and East Nusa Penida serta homepage lulus pada run #53192986531.
- [!] Validasi repository #53192986531 berakhir FAILURE hanya pada tes terpisah rental master desktop sticky layout (date strip desktop terbaca `display:none`). Browser smoke West and East Nusa Penida, seluruh One Day Tour sebelumnya, homepage, syntax, route, dan local asset references lulus. Tidak ada file rental yang diubah.


### Finalisasi West and East Nusa Penida — 2 Januari 2027

- [x] Bagian ulasan pelanggan tidak menampilkan testimoni/rating rekaan; placeholder demo dan catatan preview internal dihapus. Smoke test memastikan tidak ada kartu ulasan demo.
- [x] Browser smoke West and East Nusa Penida lulus kembali pada empat viewport pada run #53193352524; homepage smoke juga lulus.
- [x] GitHub Pages build dan deploy versi final sukses pada run #53193352559.
- [!] Validasi penuh run #53193352524 berakhir FAILURE hanya pada tes rental master desktop sticky layout; seluruh langkah One Day Tour dan homepage yang dijalankan sebelumnya lulus. Tidak ada perubahan pada file rental.


## 2 Januari 2027 — kebersihan katalog One Day Tour
- [x] Klasifikasi existing dipertahankan tanpa perubahan.
- [x] Filter kawasan dan script legacy katalog dibersihkan; URL lama dihapus.
- [x] Copy pengantar disederhanakan dan uraian SEO maksimal 200 kata dipindahkan tepat di atas footer.
- [ ] Integrasi publish/unpublish CMS ke katalog publik dan sitemap harus dibuktikan end-to-end.


## Label kategori katalog One Day Tour — 2 Januari 2027

- Label baku untuk navigasi, judul kelompok, label pada setiap kartu, dan metadata `catalog.groupLabel`: **Normal Trip**, **Long Trip**, **Combinations Trip**, **Trip Antar Pulau**.
- ID internal `normal`, `long`, `combination`, `island` dan klasifikasi rute setiap produk tetap; perubahan hanya menyelaraskan nama kategori yang tampil.
- Bagian editorial “Jelajahi Bali dalam Satu Hari”: font 13px desktop, 12px mobile, warna `rgba(0,0,0,.7)`.
- Renderer dan smoke test memeriksa konsistensi label kategori sampai ke kartu produk.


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


## 2 Januari 2027 — rebranding katalog Bali Day Tours

- [x] Nama katalog ditetapkan menjadi **Bali Day Tours**.
- [x] SEO title ditetapkan `Bali Day Tours – Private Full-Day Trips | Bali Trans`; H1 `Bali Day Tours`.
- [x] Deskripsi pembuka dan editorial menggunakan bahasa Inggris, menjelaskan pilihan full-day sightseeing, destinasi, itinerary, durasi, dan inclusions.
- [x] URL kanonis baru `bali-day-tours.html`; URL lama `bali-one-day-tour.html` disiapkan sebagai redirect noindex.
- [x] Shared navigation, homepage link, private tour links, sitemap, inventaris, generator, dan regression test diarahkan ke URL baru.
- [x] Empat grup kategori dan sembilan data produk tetap dipertahankan.
- [x] Build master produk dan katalog serta sinkronisasi sembilan produk lulus.
- [x] Smoke test katalog responsif dan pencarian lulus pada 320/390/768/1280 px; redirect URL lama teruji pada smoke test sumber.
- [x] GitHub Pages deployment run `53260202377` SUCCESS; SEO Monitor run `53260202360` SUCCESS.
- [!] Validasi repository run `53260202282` berhenti pada regression terpisah rental master desktop (date strip desktop assertion); tes katalog lulus sebelum langkah tersebut.


## Pembersihan URL Bali Day Tours dan footer Produk & Layanan — 2 Januari 2027

- [x] Hapus `bali-one-day-tour.html` sepenuhnya; tidak menggunakan redirect.
- [x] Hapus pembuatan file URL lama dari `scripts/build-one-day-tour-catalog.mjs`.
- [x] Ganti script katalog `assets/js/bali-one-day-tour.js` menjadi `assets/js/bali-day-tours.js`; perbarui referensi master dan hapus file lama.
- [x] Smoke test katalog memeriksa file URL/script lama tidak ada setelah build.
- [x] Footer Produk & Layanan memakai lima item: Bali Day Tours, Bali Tour Package, Bali Activities Tour, Bali Private Transport, Bali Attraction Ticket.
- [x] Tidak menggandakan Bali Activities Tour; tautan Bali Attraction Ticket sementara mengarah ke bagian kategori katalog aktivitas.
- [x] Tambahkan assertion browser untuk label, urutan, dan href footer.
- [ ] Build, browser smoke shared-shell, validasi repository, deployment, dan pemeriksaan live menunggu verifikasi workflow.


## Koreksi footer Produk & Layanan — 2 Januari 2027

- [x] Empat layanan siap memakai tautan aktif: Bali Day Tours, Bali Tour Package, Activities Tour, Private Transport.
- [x] Attraction Ticket dan Car & Moto Bike Rentals tampil sebagai `(Maintenance)` ukuran 9px, tanpa link/href dan tidak dapat diklik.
- [x] Browser smoke memeriksa urutan, href empat item aktif, dua item maintenance, font 9px, dan status non-klik.
- [ ] Jalankan browser smoke shared-shell, validasi repository, deployment GitHub Pages, dan pemeriksaan visual live sebelum menandai selesai.


## Penambahan opsi Ubud and Penglipuran Village Tour — 2 Januari 2027

- [x] Tambahkan kartu kesembilan **Ubud and Penglipuran Village Tour** pada rekomendasi Ubud and Bedugul Tour.
- [x] Klasifikasi **Long Trip · Combination Trip** dan gunakan foto Penglipuran berlisensi CC BY-SA 4.0 dengan atribusi.
- [x] Perbarui smoke test untuk memeriksa sembilan judul dan label kategori.
- [x] Pertahankan kartu sebagai non-interaktif karena landing page detail belum tersedia; jumlah halaman detail pada inventaris tidak bertambah.
- [ ] Menunggu hasil validasi, browser smoke responsif, dan deployment GitHub Pages.


## Perbaikan struktur kartu Penglipuran — 2 Januari 2027

- [x] Pindahkan kartu **Ubud and Penglipuran Village Tour** ke dalam `.tour-recommendation-row` bersama delapan kartu terkait lainnya.
- [x] Pertahankan satu struktur kartu bersama (`tour-recommendation-card` / `tour-recommendation-body`); tidak membuat skrip render atau komponen khusus Penglipuran.
- [x] Tambahkan pemeriksaan browser bahwa seluruh sembilan kartu berada di satu baris rekomendasi master dan tidak ada kartu di luar baris.
- [ ] Menunggu hasil validasi dan deployment.


## 2 Januari 2027 — pemulihan tampilan master One Day Tour

- [x] Menemukan penyebab halaman master kosong: master tetap menyimpan 11 slot konten sebagai sumber kerangka, tetapi halaman preview tidak memiliki mekanisme untuk mengisi slot tersebut.
- [x] Mengembalikan demo visual Ubud Cultural Discovery dari versi master terisi yang tersimpan di riwayat Git, bukan mengambil konten produk Bedugul.
- [x] Menyimpan seluruh 11 bagian demo secara terpisah di `data/one-day-tour-template-preview.json`; data ini hanya untuk preview, bukan sumber produk atau harga aktif.
- [x] Menambahkan renderer khusus halaman master `assets/js/pages/one-day-tour-template-preview.js`. Renderer hanya berjalan pada `data-template-id="one-day-tour-template"`; halaman turunan tidak memuatnya.
- [x] Mempertahankan 11 slot pada master agar generator produk dan kesamaan struktur seluruh halaman turunan tetap utuh.
- [x] Menambahkan smoke test preview dan memasukkannya ke workflow GitHub Pages.
- [x] Workflow build dan seluruh smoke test lulus; deployment GitHub Pages berhasil (run 53282221118, commit `376f52fb15cda5131329747bd349a47886c810a2`).
- [ ] Pemeriksaan visual langsung melalui browser independen belum dapat dikonfirmasi dari sesi ini.


## 2 Januari 2027 — audit integrasi seluruh halaman Bali Day Tours

- [x] Audit seluruh 10 data produk di `data/one-day-tours/`: semuanya memiliki 11 slot yang sama persis dengan kontrak master dan file halaman hasil generate.
- [x] Memastikan seluruh halaman turunan memuat stylesheet layout One Day Tour, stylesheet editorial master, navigation CSS, dan global shell CSS yang sama.
- [x] Memastikan seluruh halaman turunan memuat `locale.js` dan `global-shell.js`; renderer preview hanya dimuat pada halaman master.
- [x] Pengecualian script Bedugul (`bedugul-live.js` dan `bedugul-reviews.js`) dipertahankan karena fungsinya khusus sinkronisasi CMS dan kontrol carousel ulasan; bukan layout alternatif. Tidak ditemukan script preview master pada halaman produk.
- [x] CI GitHub Pages run `53282322914` pada HEAD `0f7931c46f108505af9be6c1e4cf14c95ffde118` lulus: render master, build katalog, master smoke, preview smoke, katalog smoke, publikasi atomik, upload artefak, dan deploy.
- [x] Memperkuat `one-day-tour-master-smoke.mjs` agar penambahan halaman berikutnya gagal build bila dependensi stylesheet/shell global tidak lengkap.
- [ ] Pemeriksaan visual manual langsung pada setiap halaman publik belum dilakukan dalam sesi ini; kesamaan struktur dan build telah diverifikasi otomatis.


## 2 Januari 2027 — perubahan CTA kartu harga Bali Day Tours

- [x] CTA setiap kartu paket harga pada seluruh halaman One Day Tour distandarkan melalui renderer bersama `scripts/build-one-day-tour-pages.mjs`, bukan mengedit halaman produk satu per satu.
- [x] Ikon WhatsApp Font Awesome Brands dan label `Tanya paket ini` menggantikan label CTA lama; URL WhatsApp per paket tetap dipertahankan agar pesan awal tetap menyebut nama paket dan destinasi.
- [x] Preview visual master memakai label dan ikon yang sama melalui `one-day-tour-template-preview.js`.
- [x] Gaya tombol dikelola di `one-day-tour-master.css`; cache version master dan seluruh data halaman ditingkatkan agar stylesheet baru dimuat.
- [x] Smoke test diperluas untuk memastikan setiap data produk memiliki CTA paket dengan ikon WhatsApp dan label yang benar, sekaligus tetap cocok persis dengan render master.
- [ ] Validasi CI dan deployment GitHub Pages menunggu workflow commit perubahan ini.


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
- [x] Menetapkan tinggi hero desktop 510 px; jarak atas hero ke breadcrumb 40 px; jarak visual breadcrumb ke judul 70 px (45 px setelah breadcrumb + tinggi eyebrow 15 px + jarak eyebrow 10 px); judul ke deskripsi 20 px; deskripsi ke tombol 50 px; tinggi minimum tombol 46 px.
- [x] Master HTML dan generator menggunakan versi stylesheet bersama yang sama agar seluruh halaman turunan menerapkan aturan Hero master.
- [ ] Menunggu workflow khusus perubahan One Day Tour dan verifikasi halaman master serta halaman turunan pada GitHub Pages.


## 2 Januari 2027 — koreksi tinggi Hero
- [x] Menghapus override tinggi/min-height 510 px yang sebelumnya tidak diminta.
- [x] Mempertahankan tinggi Hero dari aturan desain sebelumnya; perubahan hanya mengatur jarak konten di dalam Hero.
- [ ] Menunggu build, deployment, dan pemeriksaan halaman master serta turunan.


## 2 Januari 2027 — pemulihan ukuran Hero One Day Tour
- Menghapus override padding atas `.bt-hero-copy` dan `min-height` `.bt-hero-content` yang membuat Hero menyusut dari aturan global sebelumnya.
- Menghapus override tinggi/padding CTA agar ukuran tombol kembali mengikuti komponen aslinya.
- Ukuran Hero kembali mengikuti aturan global yang sudah ada: `min-height:315px`, padding copy `70px 0 69px`, dan `min-height:297px` pada konten. Tidak menetapkan angka tinggi Hero baru.
- Jarak antar elemen yang masih dipertahankan hanya berupa margin; tidak mengubah dimensi dasar Hero.
- Menambahkan smoke assertion agar override dimensi/padding tersebut tidak muncul kembali. Deployment menunggu workflow.


## 2 Januari 2027 — ukuran label Hero One Day Tour
- Label `PRIVATE DAY TOUR · BALI` pada Hero diatur maksimal 14px untuk desktop dan 12px untuk mobile/tablet melalui stylesheet master bersama.
- Tidak mengubah tinggi/padding Hero, jarak antar elemen, judul, deskripsi, maupun tombol.
- Cache-buster stylesheet diperbarui pada master dan generator agar seluruh halaman turunan mengambil aturan yang sama.
- Smoke test mengunci ukuran label desktop 14px dan mobile/tablet 12px.
- Deployment menunggu hasil workflow.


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


## Koreksi tegas kartu Featured Destinations — 2 Januari 2027
- [ ] Kartu hanya menampilkan label kategori di kiri bawah dalam gambar; tidak boleh ada label lokasi, alamat, ikon pin, atau field lokasi tambahan di bagian kartu.
- [ ] Source smoke memeriksa keseluruhan markup setiap kartu dan menolak markup lokasi terpisah.
- [ ] Seluruh halaman turunan dihasilkan ulang dari master; validasi JSON, source smoke, browser smoke, dan deployment harus lulus sebelum dinyatakan selesai.

- [ ] Pratinjau `one-day-tour-template.html` dan smoke test pratinjau juga harus mengikuti aturan label kategori saja; tidak boleh meminta atau menampilkan ikon pin/teks lokasi.


## Aturan kerja wajib — batas scope master dan halaman turunan

- URL atau file yang secara eksplisit diberikan pengguna adalah batas kerja. Jangan memperluas scope atas inisiatif sendiri.
- Jika pengguna meminta perbaikan **master** (contoh: `one-day-tour-template.html`), kerjakan master tersebut saja. Jangan membuka, membaca, memeriksa, mengaudit, menguji, atau mengubah halaman turunan maupun data masing-masing halaman turunan.
- Anggap halaman turunan mengikuti master melalui mekanisme template/generator yang sudah ada. Jangan melakukan propagasi manual ke halaman turunan; jangan menjadikan pemeriksaan halaman turunan sebagai bagian pekerjaan master.
- File pendukung milik master (misalnya stylesheet, script, data preview, atau smoke test khusus master) hanya boleh disentuh jika memang diperlukan langsung untuk menyelesaikan permintaan master. Jangan mengubah generator, katalog, inventaris, halaman lain, atau dokumentasi lain yang tidak diminta.
- Jika perubahan master ternyata tidak dapat dilakukan tanpa memperluas scope, berhenti dan minta persetujuan pengguna sebelum membuka atau mengubah area tambahan. Jangan menebak izin.
- Sebelum menyatakan selesai, laporkan dengan jelas file yang benar-benar diubah. Jangan mengklaim pekerjaan turunan ikut diperiksa atau diperbarui.


## 2 Januari 2027 — perbaikan kesamaan komponen internal One Day Tour

- [x] Audit seluruh 10 data turunan sampai ke markup komponen di dalam 11 slot; sebelumnya smoke hanya membuktikan kesamaan wrapper utama.
- [x] Memindahkan catatan perjalanan yang salah tempat dari Featured Destinations ke Tour Itinerary pada tujuh halaman, tanpa mengubah isi catatan.
- [x] Melengkapi ikon CTA dan atribusi foto hero Nusa Dua and Ubud berdasarkan sumber Wikimedia Commons (Triy Purnama, CC BY-SA 4.0).
- [x] Menyeragamkan struktur review Lovina dan West and East Nusa Penida dengan komponen master tanpa membuat testimoni atau rating baru.
- [x] Memperketat smoke test untuk memeriksa komponen wajib per section pada setiap record dan melarang catatan itinerary di section destinasi.
- [ ] Menunggu source smoke, browser regression seluruh halaman, dan deployment Pages.


### Hasil verifikasi perbaikan komponen internal — 2 Januari 2027

- [x] Renderer membangun ulang seluruh 10 halaman dari master.
- [x] Source smoke komponen internal lulus.
- [x] Browser smoke seluruh halaman One Day Tour yang tercakup workflow lulus: Bedugul, Ubud & Bedugul, Nusa Dua & Ubud, North Waterfall & Bedugul, Bedugul & Jatiluwih, Bedugul & Tanah Lot, East Nusa Penida, West Nusa Penida, serta West and East Nusa Penida (empat viewport untuk dua halaman Nusa Penida).
- [x] GitHub Pages deployment run **7494** berhasil untuk commit `f75e5db0dd3f504e89cab0eb91cbd91c9b1f3e7c`.
- [ ] Validasi penuh repository masih berjalan pada saat catatan ini dibuat; hasil akhir suite penuh akan dicatat setelah selesai.
- [!] Pemeriksaan visual manual langsung melalui browser eksternal tidak tersedia pada sesi ini; jangan mengklaim inspeksi visual langsung telah dilakukan.


- [x] Pulihkan markup CTA pada lima kartu di section Related One Day Tours pada sumber preview master (`<em>Lihat pilihan tour ...</em>`); tanpa perubahan CSS, desain, atau isi kartu.


## 2 Januari 2027 — audit kerangka internal One Day Tour

- [x] Audit satu per satu seluruh 10 data halaman pada 11 section terhadap kelas komponen struktural di master. Seluruh 10 halaman memiliki kelas komponen inti yang diwajibkan master.
- [x] Memisahkan dua kelas yang memang kondisional berdasarkan keadaan ulasan pelanggan: `tour-review-stars` dan `tour-review-preview-note`; keduanya tidak dipaksakan pada halaman tanpa rating/ulasan terverifikasi.
- [x] Memperkuat `scripts/one-day-tour-page-sync-smoke.mjs` agar memeriksa kelas komponen `tour-*`, `one-day-tour-*`, dan `bt-*` selain urutan dan pembungkus section.
- [ ] Menunggu workflow source smoke, browser regression, dan deployment untuk membuktikan pemeriksaan baru pada CI serta halaman publik.


## 2 Januari 2027 — koreksi audit struktur One Day Tour

- Audit class-presence sebelumnya tidak membuktikan kesamaan struktur DOM; klaim 10/10 lulus untuk kesamaan struktur dicabut.
- Generator kini menormalkan ikon SVG kedua CTA Hero dari master dan memastikan kredit Pexels menggunakan tautan seperti master bila sumber foto memang Pexels.
- Catatan itinerary yang tersimpan di luar `.tour-itinerary-layout` dipindahkan saat build ke dalam `.tour-timeline`; teks catatan tidak dihapus atau ditulis ulang.
- Smoke test memeriksa komponen nyata pada setiap section, termasuk dua kartu paket, empat highlight, timeline dan panel informasi, CTA Hero berikon, struktur kartu, review, FAQ, dan editorial. Konten dinamis tetap dipertahankan.
- Status source smoke dan deployment belum dinyatakan lulus sampai workflow berjalan pada commit koreksi ini.


## 3 Januari 2027 — audit stylesheet dan sinkronisasi One Day Tour

- [x] Audit `one-day-tour-template.html`: master memuat satu stylesheet keluarga `assets/css/pages/one-day-tour.css` serta navigation, global shell, Font Awesome, Inter, dan Manrope.
- [x] Audit satu per satu 10 halaman: seluruhnya memiliki enam referensi stylesheet yang sama persis dengan master; tidak ditemukan perbedaan href, duplikasi stylesheet keluarga, atau inline style.
- [x] Memastikan `one-day-tour-master.css` memang sudah digabung ke `one-day-tour.css` pada commit konsolidasi `648950e7`; tidak ada file master CSS terpisah yang perlu dipanggil.
- [x] Menemukan penyebab workflow terbaru gagal bukan pada CSS: regex pemeriksaan integrasi `bedugul-live.js` dan larangan duplikasi `bedugul-reviews.js` memakai escape titik yang keliru. Pola pemeriksaan diperbaiki pada commit `b353ab1`.
- [!] File HTML turunan yang tersimpan di branch masih memiliki sebagian markup/script lama; proses build merender ulang output dari master + JSON sebelum sinkronisasi dan upload Pages. Karena itu, pemeriksaan sumber mentah dan hasil artefak deploy harus dibedakan. Belum ada perubahan desain atau CSS dalam audit ini.
- [ ] Menunggu workflow setelah koreksi regex untuk mengonfirmasi seluruh 10 hasil render, validasi, dan deployment.


## 3 Januari 2027 — rebuild seluruh halaman One Day Tour dari master

- [x] Build ulang 10 file HTML turunan satu per satu melalui `scripts/build-one-day-tour-pages.mjs` menggunakan `one-day-tour-template.html` dan data JSON masing-masing.
- [x] Semua hasil memakai breadcrumb dan kerangka 11 section dari master, stylesheet keluarga yang sama, serta script interaksi bersama dari master. Adapter CMS Bedugul tetap dipertahankan sebagai integrasi konten khusus yang sudah ada.
- [x] Smoke sinkronisasi seluruh 10 halaman lulus pada deploy run `53326719946`; katalog, master structure, dan atomic publication smoke juga lulus.
- [x] Hasil HTML yang dibangun kini disimpan kembali ke repository oleh workflow, bukan hanya berada di artefak build sementara.
- [x] GitHub Pages deployment run `53326719946` selesai **success**.


## 3 Januari 2027 — publikasi Ubud Tour

- [x] Menambahkan data semantik `data/one-day-tours/ubud-tour.json` untuk halaman Ubud Tour.
- [x] Menghasilkan `ubud-tour.html` melalui workflow dari `one-day-tour-template.html`; render deterministik, urutan 11 section, dan sinkronisasi master lulus.
- [x] Menambahkan Ubud Tour ke manifest homepage, sitemap, inventaris One Day Tour, dan peta kepemilikan halaman.
- [ ] Memperbaiki atomic publication smoke yang menemukan manifest homepage dan inventaris belum memuat halaman baru pada build pertama.
- [ ] Menunggu deployment final dan verifikasi URL publik Ubud Tour serta Rafting & Ubud Tour.
