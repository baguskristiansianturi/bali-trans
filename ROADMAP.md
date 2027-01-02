## Status rilis — 3 Januari 2027

- [x] Halaman `rafting-and-ubud-tour.html` berhasil dibangun dari master dan terdaftar di katalog, homepage manifest, sitemap, inventaris, serta page ownership.
- [x] GitHub Pages deployment run `53335254793` SUCCESS.
- [x] Browser smoke khusus Rafting & Ubud lulus pada 320, 390, 768, dan 1280px: 11 section master, empat destinasi/pengalaman, delapan itinerary stop, enam FAQ, dua paket, review demo, dan tidak ada horizontal overflow.
- [!] Validasi repository menyeluruh masih gagal pada smoke lama `scripts/lovina-one-day-tour-smoke.mjs`; tes Rafting & Ubud sendiri sudah PASS dan deployment berhasil.

## 3 Januari 2027 — Rafting & Ubud Tour

- [x] Menambahkan produk kombinasi Rafting & Ubud sebagai halaman detail One Day Tour dari data semantik `data/one-day-tours/rafting-and-ubud-tour.json`.
- [x] Menggunakan desain dan struktur One Day Tour yang sudah ada: `one-day-tour-template.html`, stylesheet keluarga, shared shell, dan tepat 11 section; tidak membuat layout tandingan.
- [x] Konten mencakup Ayung River Rafting, Tegallalang Rice Terrace, Ubud Royal Palace, Ubud Art Market, itinerary ilustratif, dua opsi paket tanpa harga rekaan, FAQ keselamatan, dan review demo berlabel demo.
- [x] Menyelaraskan generator, validasi sinkronisasi, katalog Bali Day Tours, homepage manifest, sitemap, inventaris, dan page ownership.
- [ ] Menunggu validasi browser, build, deployment GitHub Pages, serta pemeriksaan URL publik.

- Halaman detail terbaru yang dicatat dalam dokumentasi ini: `rafting-and-ubud-tour.html`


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
## 2 Januari 2027 — Attraction Ticket\n\n- [x] Mengaktifkan katalog publik `tiket-atraksi-bali.html` dengan hero, breadcrumb, search, kategori, kartu, editorial, dan CTA mengikuti desain Bali Day Tours.\n- [x] Menggunakan shared stylesheet `assets/css/pages/tour-catalog.css`; tidak membuat CSS katalog terpisah.\n- [x] Menambahkan enam atraksi pilihan dan pencarian yang memfilter kartu serta kategori.\n- [x] Mengaktifkan link Attraction Ticket pada mega menu dan footer; Car & Moto Bike Rentals tetap maintenance.\n- [x] Memperbarui sitemap, footer master, page ownership map, dan smoke/browser tests.\n- [x] Tidak mempublikasikan harga atau stok yang belum dikonfirmasi; CTA menggunakan enquiry internal.\n- [x] Source smoke dan browser smoke katalog lulus pada 320/360/390/768/1440px; pencarian, kategori, footer, dan mega menu teruji.\n- [x] Deployment GitHub Pages berhasil.\n- [ ] Validasi penuh repository masih terhenti pada regression terpisah `rental-layout-smoke.mjs` di mobile 360px (assertion strip kalender tujuh hari); bukan pada katalog Attraction Ticket. Pemeriksaan visual live belum dapat dilakukan dari sesi ini.\n\n## 2 Januari 2027 — Bali Activities Tour\n\n- [x] Membuat katalog publik `bali-activities-tour.html` dengan hero, breadcrumb, pencarian, kartu, editorial copy, dan CTA mengikuti master desain Bali Day Tours.\n- [x] Menggunakan shared stylesheet `assets/css/pages/tour-catalog.css`; tidak membuat stylesheet katalog duplikat.\n- [x] Menghubungkan 14 kartu ke halaman detail watersport yang telah tersedia; kategori yang ditampilkan saat ini Bahari & Watersport.\n- [x] Mengubah `/bali-activity/` menjadi redirect kompatibilitas, serta memperbarui navigasi global, Things To Do, sitemap, ownership map, dan smoke test.\n- [ ] Menunggu hasil browser smoke, validasi penuh, deployment GitHub Pages, dan pemeriksaan visual publik.\n\n## Status validasi dan deployment — 2 Januari 2027

- [x] Bali Tour Package smoke test lulus.
- [x] Browser test katalog lulus: delapan kartu, pencarian, dan layout 390/768/1280px.
- [x] Deployment GitHub Pages untuk perubahan katalog berhasil.
- [ ] Validasi penuh repository masih berjalan; belum ada kegagalan pada langkah yang telah selesai.
- [ ] Pemeriksaan visual langsung pada URL publik belum dapat dilakukan dari sesi ini.

## 2 Januari 2027 — penggantian katalog Bali Tour Package

- [x] Katalog multi-hari menggunakan URL kanonis baru `bali-tour-package.html` dengan judul publik **Bali Tour Package**.
- [x] Hero mengikuti struktur dan desain master Bali Day Tours: background hero, overlay, breadcrumb, heading, deskripsi, dan search bar.
- [x] Desain kartu paket dipertahankan; delapan paket 3–10 hari, harga, durasi, foto, serta tautan detail tetap memakai data dan template paket yang sama.
- [x] CSS/JS katalog dipindahkan ke `assets/css/pages/bali-tour-package.css` dan `assets/js/bali-tour-package.js`. Aset lama `produk-dan-layanan/paket-wisata-bali/catalog/catalog.css` dan `catalog.js` dihapus; folder data dan template detail tetap dipertahankan.
- [x] URL lama `paket-wisata-bali.html` menjadi redirect HTML tanpa JavaScript/CSS katalog lama.
- [x] Tautan navigasi/footer, sitemap, ownership map, dan dokumentasi sumber paket diperbarui.
- [x] Smoke test katalog dan browser test responsif/pencarian ditambahkan ke workflow validasi.
- [ ] Validasi CI, deployment GitHub Pages, dan pemeriksaan halaman publik desktop/mobile menunggu hasil.
 
## 2 Januari 2027 — katalog Bali Private Transport

- [x] Membuat `bali-private-transport.html` sebagai katalog empat layanan transportasi privat.
- [x] Menggunakan kerangka visual, komponen kartu, hero, pencarian, tipografi, dan responsive layout yang sama dengan katalog Bali Day Tours melalui `assets/css/pages/tour-catalog.css`; tidak membuat salinan CSS katalog.
- [x] Menautkan Bali Car Charter ke `sewa-mobil-bali.html`, Bali Airport Transfer ke `bali-airport-transfer.html`, Bali Port Transfer ke `bali-port-transfer.html`, dan Bali Intercity Transfer ke `bali-intercity-transfer.html`.
- [x] Menggunakan nama layanan **Bali Intercity Transfer** sebagai koreksi istilah “Bali directly transfer”; ini adalah layanan point-to-point antarkota/area.
- [x] Mengarahkan tautan Private Transport pada footer global ke katalog baru dan menambahkan URL kanonis ke sitemap.
- [x] Menambahkan regression smoke test katalog dan memperbarui ekspektasi rute footer.
- [ ] Menunggu validasi workflow, deployment GitHub Pages, dan pemeriksaan hasil publik pada desktop/mobile.



## 2 Januari 2027 — pembersihan katalog Bali One Day Tour

- [x] Menghapus filter kawasan di bawah hero; pencarian tetap tersedia.
- [x] Menyederhanakan copy pengantar agar fokus langsung ke kartu katalog.
- [x] Memindahkan uraian editorial SEO ke area tepat di atas footer (maksimal 200 kata).
- [x] Mempertahankan klasifikasi Rute utama/Normal Trip, Perjalanan lebih jauh, Kombinasi destinasi, dan Nusa Penida tanpa perubahan aturan atau isi.
- [x] Menghapus route katalog lama `full-day-tour-bali.html` dan skrip lama `assets/js/full-day-tour-bali.js`.
- [ ] Sinkronisasi publish/unpublish CMS API dengan katalog statis dan sitemap masih memerlukan bridge end-to-end; tidak mengklaim dashboard sudah mengendalikan visibilitas katalog sebelum teruji.
- [ ] Menunggu validasi dan deployment.
## 2 Januari 2027 — koreksi inisialisasi carousel Promo & Penawaran

- [x] Menelusuri penyebab carousel promo tidak bergerak: inisialisasi sebelumnya mencari elemen promo secara sinkron saat `renderHomeView()` masih menyusun HTML; elemen belum masuk DOM sehingga fungsi autoplay tidak pernah terpasang.
- [x] Memindahkan inisialisasi khusus carousel promo ke `queueMicrotask()`, setelah HTML homepage selesai dimasukkan ke DOM.
- [x] Menjaga interval 3 detik, pause saat hover/fokus/interaksi pengguna, dan jeda resume 2,2 detik.
- [x] Mengubah cache-buster homepage agar browser mengambil skrip hasil perbaikan.
- [ ] Menunggu validasi, deployment GitHub Pages, dan verifikasi homepage publik untuk perbaikan ini.

## 2 Januari 2027 — kontrol autoplay carousel Promo & Penawaran homepage

- [x] Autoplay carousel promo homepage memakai interval 3 detik.
- [x] Autoplay berhenti saat pointer berada di area carousel, saat fokus keyboard/Tab masuk, serta selama interaksi pointer, sentuh, swipe, wheel, atau keyboard.
- [x] Setelah interaksi berakhir/fokus meninggalkan carousel/tab kembali aktif, autoplay menunggu 2,2 detik sebelum timer 3 detik berjalan kembali agar tidak terasa terburu-buru.
- [x] Perpindahan kartu tetap memakai scroll halus dan snap yang sudah ada; ukuran, rasio, gambar, isi kartu, serta layout desktop/mobile tidak diubah.
- [x] Perubahan perilaku diisolasi ke carousel Promo & Penawaran; carousel destinasi dan bagian homepage lain tidak disentuh.
- [x] Cache-buster hanya untuk pemuatan ulang `assets/js/views/home.js` diperbarui pada `index.html`.
- [ ] Menunggu pemeriksaan source/JavaScript, GitHub Actions, deployment GitHub Pages, dan pemeriksaan homepage publik.

## 1 Januari 2027 — pembentukan One Day Tour Template

- [x] Menetapkan nama template **One Day Tour Template** dengan identitas teknis `one-day-tour-template`.
- [x] [CATATAN HISTORIS — DIGANTIKAN 2 JANUARI 2027] Pernah menjadikan `bedugul-tour.html` sebagai acuan; keputusan ini dibatalkan. Master tunggal adalah `one-day-tour-template.html`.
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

## 1 Januari 2027 — pengelompokan sumber halaman dan paket multi-hari

- [x] Audit awal route publik, file root HTML, SPA routes, dan aset halaman.
- [x] Pindahkan modul katalog/template/data Paket Wisata Multi-Hari ke `produk-dan-layanan/paket-wisata-bali/`.
- [x] Kelompokkan 19 aset CSS/JS Transport Services ke subfolder `produk-dan-layanan/transport-services/`.
- [x] Pindahkan shared fleet CSS/JS ke `armada/shared/` dan perbarui 17 halaman model/entrypoint rental yang menggunakannya.
- [x] Perbarui browser smoke rental agar membaca JS dari lokasi sumber yang baru.
- [x] Kelompokkan data 3H2M sampai 10H9M pada folder yang mengikuti identitas route/slug aktual.
- [x] Perbarui referensi aset katalog, homepage SPA, dan entrypoint detail 3H2M/4H3M tanpa mengubah URL publik.
- [x] Buat inventaris kepemilikan halaman untuk Layanan Pelanggan, One Day Tour, Multi-Hari, Transport Services, Armada, Aktivitas & Pengalaman, editorial, dan halaman internal.
- [ ] Lanjutkan pemindahan sumber halaman untuk keluarga lain setelah audit pemanggil, tautan, dan asset references.
- [x] Package browser smoke run 6698 lulus untuk 3H2M, 4H3M, dan seluruh durasi 5H4M–10H9M; seluruh halaman multi-hari ter-render dan lolos pemeriksaan mobile/pricing/itinerary.
- [x] GitHub Pages deployment run 6586 SUCCESS pada commit `bfdee830f322708351e3a8704c78b46b4547accd`.
- [!] Full source validation run 6698 berhenti setelah seluruh tes multi-hari lulus, pada pemeriksaan Bedugul CMS `#bedugul-title` yang timeout; ini jalur One Day Tour/CMS terpisah, bukan pemindahan paket multi-hari.
- [!] Tidak ada halaman dihapus; kandidat unused belum dibuktikan bebas dari route alias, internal link, CMS/API link, sitemap, dan backlink eksternal.

---

## 1 Januari 2027 — lead time menjadi status tidak tersedia yang dipaksakan backend

- [x] Sumber keputusan lead time publik disatukan ke `fleetCategoryLeadTimeDays`; SQL hanya menghitung kondisi inventaris/unit, booking/alokasi, dan blokir operasional.
- [x] API menerapkan cutoff setelah membaca hasil inventaris: bila tanggal mulai lebih awal dari hari ini + lead time kategori, `available` dipaksa `false` dan `availability_status=booking_window_not_open`, meskipun tidak ada blokir atau booking.
- [x] Batas Reguler H-2 diuji untuk hari ini dan besok sebagai tidak tersedia, serta H-2 sebagai tanggal pertama yang dapat dipesan.
- [x] Regression desktop-only menemukan strip ketersediaan masih tampil pada mobile 360px; aturan CSS mobile diperbaiki dan cache-buster halaman diperbarui. Mobile/tablet tetap tanpa request preview tujuh hari.
- [x] Backend CI run `53074761050` lulus: Go tests, Go vet, API build, dan production container build.
- [x] Railway production deploy `1c5fbea5-9dd2-4e79-83cd-f5a5f6564b06` SUCCESS untuk kode lead-time baru (`9f319f9507892273ad94860df91e524d6757f2da`).
- [x] Verifier live API `8ae619b8-e809-4f2a-bec5-97df70472f48` VERIFIED: Calya, Avanza, Ertiga, Rush ditolak pada 1–2 Januari (`available=false`, `booking_window_not_open`) dan tersedia mulai 3 Januari.
- [x] GitHub Pages deploy `53074955242` SUCCESS; halaman publik: `/sewa-mobil-bali.html` (termasuk perbaikan strip mobile dan cache-buster).
- [~] Browser regression desktop/tablet/mobile sedang diperiksa ulang setelah assertion test diarahkan ke kartu Avanza yang diuji; jangan tandai UI regression lulus sebelum hasil run terbaru selesai.
- [!] Source validation masih memiliki kegagalan terpisah pada shared-shell `about-us.html`; bukan bagian dari perubahan kalender rental.

> **Aturan desain responsif yang berlaku:** `docs/design/RESPONSIVE-DESIGN-STANDARD.md` adalah sumber kebenaran untuk perubahan UI. Khusus kartu sewa mobil, kalender ketersediaan 7 hari hanya tampil pada desktop (min-width 1025px); tablet dan mobile tidak menampilkan atau memuat preview kalender. Pencarian tanggal terpilih tetap memeriksa backend. Catatan historis di bawah yang bertentangan telah digantikan.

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

## 1 Januari 2027 — Rilis kartu rental dan integrasi ketersediaan armada

- [x] Judul kartu kendaraan desktop menjadi 15px; tinggi minimum kartu desktop 173px. Gambar dan layout tablet/mobile dipertahankan.
- [x] GitHub Pages deploy SUCCESS pada commit `b69a699de31dd40e2cacd199b3cbb79be7fa5a7e`; target publik `/sewa-mobil-bali.html`.
- [x] Railway API production deploy SUCCESS pada commit yang sama; Go tests, vet, API build dan production container build lulus.
- [x] Dashboard menampilkan panel kalender ketersediaan model melalui aksi **Atur ketersediaan**. Form blokir/batalkan model dan blokir unit memakai endpoint backend yang sesuai dan sudah diuji.
- [x] Aturan lead time backend dan kalender publik: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- [x] Admin fleet dashboard smoke lulus. Focused desktop rental-card test dan focused model/unit schedule-block tests lulus.
- [!] Full Admin workspace smoke masih berhenti pada selector booking `#bookingNextStatus` setelah tes fleet schedule lulus. Source validation masih berhenti pada assertion lebar open-search `about-us.html` di `scripts/global-shell-smoke.mjs`. Keduanya harus ditangani terpisah.
- [!] Inventaris produksi terverifikasi langsung di Neon: 18 model aktif dan 18 unit aktif (4 Reguler, 4 Premium, 3 Luxury, 3 Minivan, 4 Bus). Pemeriksaan jadwal 3 Januari 2027 menemukan seluruh 18 unit tidak terkena blokir model/unit maupun booking/alokasi; Reguler sudah memenuhi H-2.
- [ ] Pendaftaran 18 unit awal sudah tercatat di production. Perubahan ketersediaan selanjutnya dikelola melalui dashboard dan kalender operasional.

## 31 Desember 2026 — Kalender operasional armada (riwayat implementasi; status terbaru 1 Januari 2027 di atas)

- Migration 032 menambah alasan blokir `external_booking` dan `driver_unavailable`. Baris blokir adalah availability hold non-transaksi dan tidak membuat booking atau catatan Finance.
- Migration 033 menegakkan satu unit fisik non-pensiun per model kendaraan untuk tahap operasional awal.
- Kalender unit fisik Admin menjadi kalender operasional utama; booking dan blokir ditampilkan bersama. Model calendar lama disembunyikan dari alur utama.
- Public rental availability sekarang membaca unit fisik aktif, alokasi booking, dan blokir kalender. Model katalog tanpa unit fisik tidak otomatis dianggap tersedia.
- Booking website pertama pada unit mengikuti H-2 (kendaraan non-bus) atau H-5 (Bus/Super Bus). Setelah jadwal terdahulu selesai, tanggal berikutnya mulai bisa dijual pada hari kalender setelah tanggal selesai. Booking yang dibuat Admin dapat menjadi jadwal awal tanpa cutoff website.
- [ ] Menunggu hasil CI, deployment Railway/migrasi production, dan verifikasi endpoint serta workspace Admin. Tidak ada klaim production aktif sebelum terverifikasi.



## 31 Desember 2026 — Verifikasi production selesai

Status release dokumen booking pada commit 5fd7631615b755762e5840d257c85ed953628bac:
- [x] Backend CI lulus: go test -race -cover ./..., go vet, API build, dan production container build.
- [x] Migrasi PostgreSQL 029–031 berhasil dijalankan pada deployment production.
- [x] Railway deployment 36a05ecd-de4a-4ef7-9987-27f991f361d6 berstatus SUCCESS.
- [x] /readyz memberi HTTP 200; browser checks untuk Admin dan Member Area lulus.
- [x] Asset QR lokal /member/qrcode.min.js memberi HTTP 200; route verifikasi voucher publik merespons 404 yang benar untuk kode tidak dikenal.
- [x] Integration test memverifikasi invoice, itinerary, voucher pending-payment saat booking dikonfirmasi, penerbitan dokumen idempotent, dan pembatalan dokumen saat booking dibatalkan. Fixture test dibersihkan setelah tes.
- [ ] Satu pemeriksaan UI proyek yang tidak terkait fitur ini masih gagal: shared-shell/navbar about-us.html (ukuran area search di secondary navbar). Tidak menghalangi build/deploy Pages atau release backend, tetapi tetap perlu ditangani terpisah.

Catatan verifikasi: browser production memeriksa layar masuk Admin/Member, belum melakukan unduhan dokumen melalui sesi pelanggan nyata. Tidak ada booking atau pembayaran pelanggan nyata yang dibuat untuk pengujian. Email/WhatsApp tetap handoff manual sampai provider resmi dikonfigurasi.

## 31 Desember 2026 — Implementasi siklus dokumen booking (validasi/deploy menunggu)

Perubahan kode sudah dibuat di `main` untuk menutup gap audit sebelumnya. Status berikut menggantikan catatan audit awal yang menyebut fitur ini belum diimplementasikan:
- [x] Perubahan booking ke `confirmed` membuat dan menerbitkan commercial invoice otomatis dalam transaksi status yang sama, menyalin customer snapshot serta seluruh booking_items. Invoice draft yang sudah ada akan diterbitkan, bukan dibuat ganda.
- [x] Setiap payment sukses baru tetap membuat kuitansi terpisah. Migration `030_backfill_payment_receipts.sql` menerbitkan receipt bernomor RCT untuk pembayaran sukses historis yang belum memiliki receipt, dengan saldo setelah setiap transaksi dan rekonsiliasi sequence.
- [x] Booking terkonfirmasi menghasilkan satu itinerary order-level dan item itinerary dari semua booking_items. Admin hanya melengkapi lokasi, pickup, meeting point, kendaraan, pengemudi, dan catatan operasional.
- [x] Setiap booking_item menghasilkan service voucher dengan kode verifikasi acak berentropi tinggi dan QR yang dirender lokal pada Member Area. Voucher berstatus menunggu pelunasan sampai invoice lunas; dapat diverifikasi publik tanpa membocorkan data pribadi, ditukar sebagian/seluruh kuantitas oleh Admin, kedaluwarsa, atau dibatalkan.
- [x] Redemption voucher memakai idempotency key dan menyimpan audit event per penukaran.
- [x] Member Area menampilkan satu kumpulan Dokumen Pesanan per booking: invoice, semua kuitansi, itinerary, dan voucher. API membatasi akses berdasarkan customer pemilik.
- [x] Admin booking detail menampilkan dokumen, unduhan PDF, pengisian detail operasional itinerary, dan pencatatan penukaran voucher. Ada tindakan satu klik untuk melengkapi dokumen booking confirmed/completed lama tanpa mengisi ulang data.
- [ ] Menjalankan CI final, migrasi PostgreSQL production, deploy Railway, lalu verifikasi endpoint dan browser end-to-end. Jangan tandai release selesai sebelum semua langkah ini lulus.

Batasan: QR ditampilkan di Member Area menggunakan library lokal; PDF e-voucher memuat kode dan URL verifikasi. Pengiriman email/WhatsApp tetap handoff manual sampai provider resmi dikonfigurasi. Voucher hanya dapat ditebus setelah invoice lunas dan dalam rentang layanan. Invoice adalah dokumen komersial, bukan faktur pajak.

## 31 Desember 2026 — audit lanjutan siklus dokumen pesanan (belum diimplementasikan)

Audit terhadap implementasi aktif menemukan bahwa fondasi booking, invoice, payment ledger, penomoran dokumen, dan PDF sudah tersedia, tetapi siklus dokumen terpadu belum selesai.

### Kondisi yang benar-benar tersedia
- Booking Admin dan Member menyimpan item layanan, jadwal, harga, serta identitas customer.
- Invoice komersial saat ini dibuat melalui endpoint admin `POST /admin/bookings/{id}/invoices`, lalu diterbitkan melalui endpoint terpisah. Ini belum otomatis saat booking dikonfirmasi.
- Pembayaran manual dicatat sebagai baris `payments` yang memperbarui saldo invoice. Nomor receipt belum diterbitkan sebagai dokumen tersendiri untuk setiap payment.
- PDF invoice saat ini mengubah heading menjadi kuitansi ketika ada pembayaran; ini bukan kuitansi terpisah dan tidak memenuhi kebutuhan DP/pelunasan dengan nomor dokumen masing-masing.
- Member Area saat ini menyediakan daftar/detail invoice dan unduhan PDF invoice. Belum ada daftar dokumen terpadu.
- Belum ditemukan lifecycle itinerary pesanan dan e-voucher per booking item dengan kode/QR serta status redemption.

### Target implementasi dan acceptance criteria
- [ ] Booking berstatus dikonfirmasi memicu pembuatan invoice otomatis dari snapshot customer, booking_items, jadwal, kuantitas, harga, diskon, dan total. Draft/provisional hanya digunakan sebelum konfirmasi; admin tidak menginput ulang baris invoice.
- [ ] Setiap payment berstatus berhasil membuat satu receipt immutable dengan nomor RCT sendiri, terhubung ke payment, invoice, dan booking. DP dan pelunasan menghasilkan receipt berbeda; retry idempotent tidak boleh membuat receipt ganda.
- [ ] Receipt PDF merujuk pada satu transaksi pembayaran saja: nominal, metode, waktu, referensi, invoice, saldo setelah pembayaran, dan identitas customer.
- [ ] Satu itinerary order-level diturunkan dari seluruh booking_items dan jadwal. Detail operasional yang memang belum diketahui (pickup, lokasi, kendaraan, pengemudi, meeting point) dilengkapi admin, bukan menyalin ulang item/price.
- [ ] Setiap booking item yang voucherable memperoleh service voucher sendiri dengan kode unik, QR yang dapat diverifikasi server-side, quantity, jadwal/validitas, lokasi, redemption instructions, terms, dan status (issued/redeemed/expired/void). Voucher aktivitas yang belum terkonfirmasi/berhak ditebus tidak boleh diterbitkan sebagai tiket aktif.
- [ ] Member Area memiliki satu tampilan Dokumen Pesanan untuk invoice, seluruh receipts, itinerary, dan vouchers; dokumen dibatasi berdasarkan kepemilikan customer.
- [ ] Dashboard Admin menampilkan dan mengelola dokumen dari detail booking: konfirmasi, data operasional, catat payment, lihat/unduh/cetak dokumen, serta status redemption. Data finansial dan snapshot dokumen terbit tidak boleh diedit diam-diam.
- [ ] Tes integrasi mencakup multi-item booking, konfirmasi otomatis invoice, DP + pelunasan (dua receipt unik), itinerary gabungan, voucher per layanan, ownership member, idempotency, dan status redemption.
- [ ] Deploy Railway dan verifikasi alur end-to-end produksi sebelum status fitur dicentang selesai.

### Aturan bisnis sementara
- Invoice komersial bukan faktur pajak. Identitas legal/NPWP perusahaan hanya ditampilkan bila diatur pada profil perusahaan yang sah; jangan membuat data legal fiktif.
- Receipt adalah bukti satu pembayaran sukses, bukan salinan invoice dengan heading berbeda.
- Voucher penukaran hanya aktif sesuai kebijakan konfirmasi/pembayaran dan kesiapan partner. Booking dengan metode Bayar Nanti tidak otomatis berarti tiket partner sudah dibayar atau dapat ditebus.
- Pengiriman email/WhatsApp tetap handoff manual sampai provider dan kredensial resmi dikonfigurasi; penerbitan dokumen tidak boleh diklaim sebagai pengiriman otomatis.

## 2026-12-31 — Payment receipt implementation (in progress)
- Added migration `028_payment_receipts.sql`: immutable receipt records keyed one-to-one to successful payment rows, with unique `RCT-YYYYMM-####` numbering, customer/invoice/booking linkage, payment amount/method/time, balance-after, and immutable snapshots.
- `recordManualPayment` now creates the payment and its separate receipt in the same database transaction. An idempotent payment replay does not create a duplicate receipt.
- Added separate Admin and Member receipt-list and receipt-PDF endpoints. Member endpoints enforce customer ownership. Invoice PDFs are no longer relabeled as receipts.
- Member Area and Admin booking detail now expose a separate download action for each receipt; invoice download remains an invoice.
- This implementation is committed to `main`; validation and production deployment are still pending. Existing historical payments are not backfilled into receipt documents. Automatic invoice creation on booking confirmation, itinerary documents, e-vouchers, and the full redesigned invoice layout remain outstanding and must not be represented as completed.

## 2026-12-31 — Invoice and receipt release verification
- Redesigned the shared A4 PDF renderer with a branded navy masthead, document-number panel, customer detail card, clearer line-item columns, distinct totals/amount-received/balance treatments, and page footer. Invoice PDFs remain invoice documents; receipt PDFs use their own payment-specific heading and identifier.
- Backend CI on commit `fc9a144cb5e4de2752b7cbdd561e4c2f3d7f9111` passed: Go tests (including two-payment receipt lifecycle and member ownership), `go vet`, API build, and production container build.
- Railway production deployment `e994e044-b2a1-48e9-9342-d7990cd045ac` succeeded. `/readyz` returned HTTP 200 with `{"status":"ready"}`. Browser verifiers passed for `/admin/` CMS sign-in and `/member/` Member Area sign-in.
- The authenticated receipt download controls are implemented in both portals; the live browser checks verified portal entry screens, while end-to-end document lifecycle is covered by backend integration tests. No live customer payment was created for verification.
- Separate receipts are generated for newly recorded manual payments. Historical payments are not backfilled. Automatic invoice creation at booking confirmation, itinerary documents, e-vouchers, and complete automated customer delivery remain open work.

## 31 Desember 2026 — Halaman Sewa Mobil memakai master shell dan sticky desktop layout
- [x] Hapus markup navbar halaman lama; header kini sepenuhnya dibuat oleh `assets/js/global-shell.js`.
- [x] Hero rental memakai struktur dan selector homepage master: `.bt-hero`, `.bt-hero-bg`, `.bt-wrap.bt-hero-copy`, dan `.bt-hero-content`. Form tanggal/penumpang tetap menjadi konten khusus halaman, bukan pengganti geometri hero master.
- [x] Footer tetap berasal dari shared shell; tidak ada markup footer lokal.
- [x] Desktop: daftar armada dan informasi area/jam/FAQ/ketentuan/pemesanan berada di kolom kiri; panel **Fasilitas dan Harga Termasuk** berada di kolom kanan (sekitar 40%) dan sticky pada top 115px, tepat di bawah navbar master.
- [x] Batas sticky mengikuti akhir wrapper konten yang mencakup section **PEMESANAN SEWA MOBIL**; setelah wrapper tersebut panel tidak lagi menempel.
- [x] Tablet/mobile: layout kembali menjadi satu kolom dan panel fasilitas tidak sticky.
- [x] Tambah `scripts/rental-layout-smoke.mjs` dan masukkan ke workflow source validation untuk menguji shell, alignment hero, rasio kolom, sticky behavior, batas akhir sticky, dan responsive reflow.
- [x] Rental-specific Playwright regression lulus pada 390px, 768px, dan 1280px: satu navbar/footer master, alignment hero, tanpa overflow, panel 40% sticky pada top 115px di desktop, panel berhenti pada batas akhir section **PEMESANAN SEWA MOBIL**, dan mobile/tablet non-sticky.
- [x] GitHub Pages deploy run `52971840087` SUCCESS pada commit `48e1a44cb74941905992541977974ca17430e199`; URL publik: `https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html`.
- [x] Perbaikan lanjutan: navbar sticky kini benar-benar bekerja; penyebabnya shorthand `inset:auto!important` sebelumnya membatalkan `top:0`. Regression mengukur posisi header tetap di `top:0` setelah scroll panjang.
- [x] Hero mengikuti geometri master homepage dan full-bleed dari tepi ke tepi pada mobile, tablet, dan desktop; tinggi desktop 436px sesuai master.
- [x] Empat kartu **OUR TRANSPORT SERVICES** tampil satu baris pada desktop, dua kolom pada tablet/mobile.
- [x] Rental-specific Playwright regression lulus pada 390px, 768px, dan 1280px. Full validation masih berhenti pada pemeriksaan shared-shell `about-us.html` (open-search width sekitar 40%), bukan pada halaman rental.


## 31 Desember 2026 — Penyederhanaan halaman sewa mobil dan batas sticky armada
- Menghapus section Jam Operasional, FAQ, dan INFORMASI AREA LAYANAN dari alur utama halaman sewa mobil.
- Memindahkan ringkasan Zona Reguler, Di Luar Zona Reguler, dan SEBELUM MELAKUKAN PEMESANAN ke panel kanan khusus desktop.
- Panel kanan tetap memuat fasilitas dan harga termasuk; sticky berada di bawah navbar dan parent sticky kini berakhir tepat di ujung daftar armada. CTA pemesanan dipindahkan setelah wrapper armada agar tidak memperpanjang batas sticky.
- Pada viewport hingga 1024px, informasi tambahan panel kanan disembunyikan dan susunan mobile/tablet yang sudah ada dipertahankan; bagian yang diminta dihapus tetap tidak ditampilkan.
- Regression rental diperbarui untuk memeriksa penghapusan section, lokasi informasi zona, visibilitas desktop-only, serta sticky boundary di akhir daftar mobil. Menunggu hasil workflow dan deployment Pages.


## 31 Desember 2026 — Panel kanan desktop tanpa bingkai luar
- Menghilangkan border, shadow, background, dan padding pembungkus `.bt-rental-benefits-sidebar` hanya pada desktop (min-width 1025px). Kartu fasilitas, zona penjemputan, dan ketentuan tetap mempertahankan border masing-masing.
- Tablet/mobile tidak diubah; bingkai panel existing tetap dipertahankan.
- Regression menambahkan pemeriksaan frame desktop tanpa border/shadow/padding dan memastikan bingkai tablet/mobile tetap ada. Deployment menunggu hasil workflow.


## 31 Desember 2026 — Penyempurnaan proporsi kolom dan fasilitas desktop
- Kolom kanan halaman sewa mobil dipersempit menjadi 300–340px dengan jarak 40px dari kolom armada; kolom kiri memakai sisa ruang konten.
- Enam fasilitas disusun sebagai baris horizontal: ikon lebih besar di sisi kiri, judul dan deskripsi di sisi kanan. Kartu tetap memiliki border individual; wrapper kanan tetap tanpa bingkai luar.
- Perubahan hanya berlaku pada desktop mulai 1025px. Layout tablet/mobile tetap memakai aturan sebelumnya.
- Regression rental memeriksa gap 40px, lebar panel kanan 300–340px, ukuran ikon 23px, serta struktur horizontal ikon dan teks.


## 31 Desember 2026 — Batas bawah sticky mengikuti garis akhir armada
- Pada desktop, padding bawah section armada dan kolom kiri dihilangkan agar batas parent sticky berhenti tepat pada garis tipis setelah kendaraan terakhir, bukan melewati garis tersebut.
- Jarak horizontal antarkolom dipertahankan konsisten 40px. Pada mobile/tablet tidak ada sticky kanan; susunan bertumpuk dan jarak vertikal yang sudah ada tetap dipertahankan.
- Regression test mengukur posisi garis akhir daftar armada terhadap batas bawah kolom kiri dan memeriksa gap desktop 40px.


## 31 Desember 2026 — Jarak akhir armada, batas sticky, dan CTA
- Garis tipis akhir daftar mobil menjadi acuan jarak: panel sticky desktop berhenti 50px sebelum garis.
- Daftar armada memiliki ruang 50px setelah garis; CTA dimulai tepat 50px setelah garis yang sama (bukan 100px akibat margin ganda).
- Ruang 50px antara garis dan CTA berlaku pada seluruh ukuran layar; sticky clearance 50px hanya berlaku pada desktop. Tablet/mobile tetap tanpa sticky.
- Regression mengukur posisi panel terhadap divider, jarak garis-ke-CTA 50px, serta responsif desktop/tablet/mobile.


## 31 Desember 2026 — Refactor layout armada dan garis batas sticky desktop
- CSS layout sewa mobil dirapikan: aturan grid/sidebar, ukuran kolom 300–340px, gap 40px, ikon 23px, dan zona/ketentuan desktop dikonsolidasikan dalam satu blok responsif; override layout duplikat di ujung stylesheet dihapus. Tidak ada JavaScript baru untuk mengatur geometri.
- Desktop memakai elemen divider `.bt-fleet-list-end` yang sama dari daftar kendaraan, diperlebar melintasi gutter 40px dan kolom kanan. Tidak ada garis kedua/pseudo-element yang bertumpuk.
- Panel sticky berhenti 50px di atas divider bersama. Grid berakhir 50px di bawah divider, dan CTA dimulai tepat 50px setelah divider. Sticky tetap terikat pada tinggi daftar armada, bukan konten lain.
- Mobile/tablet tetap memakai urutan dan styling existing tanpa pseudo-divider lintas kolom dan tanpa sticky.
- Regression browser mengukur lebar divider bersama, keselarasan terhadap garis akhir fleet, jarak panel dan CTA 50px, serta viewport 390/768/1280px.
- Implementation detail: the divider remains the existing `.bt-fleet-list-end` element rendered with the vehicle list; on desktop its width spans the 40px gutter and 340px sidebar. No extra pseudo-element or JavaScript geometry handler is introduced.

- Perubahan hanya CSS/HTML cache dan regression test; tidak menambah JavaScript runtime, request jaringan, font, gambar, atau metadata SEO.


## 31 Desember 2026 — Ruang garis Area Penjemputan
- Pada panel kanan desktop halaman sewa mobil, garis pemisah di atas **Area Penjemputan** kini memiliki jarak 30px di atas (margin section) dan 30px di bawah (padding sebelum judul).
- Perubahan dibatasi pada aturan desktop `.bt-rental-side-zones`; struktur panel, sticky boundary armada, CTA, dan layout tablet/mobile tidak diubah.
- Regression rental memeriksa computed margin-top dan padding-top masing-masing 30px pada desktop.


## 31 Desember 2026 — Jarak kartu armada terakhir ke garis batas
- Jarak visual terukur antara kartu kendaraan terakhir (termasuk kartu Bus 40 Seat) dan garis `.bt-fleet-list-end` pada desktop ditetapkan tepat 50px. Karena ada 11px ruang bawaan di struktur daftar, nilai margin CSS desktop disetel 39px agar hasil geometrisnya tepat 50px.
- Jarak 50px dari garis ke akhir kolom kiri tetap dipertahankan; posisi sticky kanan dan batas sticky 50px di atas garis tidak berubah. Tablet/mobile tetap menggunakan aturan responsif sebelumnya.
- Regression rental kini mengukur jarak aktual kartu kendaraan terakhir ke garis dan mensyaratkan 50px.


- 31 Desember 2026: Admin workspace Armada diperbarui dengan cache-buster baru `fleet-calendar-live-20261231-1` pada `admin/index.html`; deployment Railway production `911d3bf2-1e60-4bc8-bb04-ccef95bcda37` SUCCESS pada commit `46fe795fba7be6d8ab288b92b98ae65bb4da4c1c`. Penyebab dashboard tampak belum berubah: versi query `workspaces.js` sebelumnya tidak ikut dinaikkan sehingga browser dapat memakai JavaScript lama dari cache. Browser end-to-end masih perlu dikonfirmasi pada sesi pengguna.


## 1 Januari 2027 — Foto thumbnail katalog sewa mobil

- Dua belas foto kendaraan yang sebelumnya berada di root repository dipindahkan secara Git ke `assets/images/` dengan nama file deskriptif dan konsisten: awalan `sewa-mobil-`, merek/model, dan `bali`.
- `assets/js/pages/private-transport-form.js` menghubungkan foto Calya, Avanza, Ertiga, Xpander, Innova Reborn, Innova Zenix, Denza, Alphard, Lexus LM 500, Hiace Premio, Hiace 14 seat, dan Isuzu Elf 18 seat ke properti `image` pada data armada.
- Pemakaian terbatas pada elemen gambar kartu kendaraan katalog sewa mobil. Tidak ada perubahan pada hero, banner, detail kendaraan, harga, atau logika ketersediaan.
- Foto bus dan Toyota Rush belum tersedia dari unggahan ini; keduanya tetap memakai placeholder kartu yang sudah ada.
- Gambar asli dipertahankan tanpa kompresi atau penggantian konten. Alt text kartu tetap dihasilkan dari nama kendaraan dan konteks layanan sewa mobil di Bali.
- Perlu verifikasi deployment GitHub Pages dan tampilan kartu setelah commit.


## 1 Januari 2027 — Perbaikan foto kartu armada
- Memperbaiki cache-buster script rental agar browser mengambil `private-transport-form.js` versi terbaru; sebelumnya HTML masih menunjuk versi query lama sehingga browser dapat terus memakai mapping gambar yang tersimpan di cache.
- Placeholder nama kendaraan sekarang hanya tampil ketika foto tidak ditetapkan atau gagal dimuat. Saat foto berhasil dimuat, teks fallback tidak lagi menumpuk di atas foto.
- JavaScript menangani event `load` dan `error` pada setiap thumbnail; tidak mengubah hero, banner, struktur kartu, harga, maupun ketersediaan.
- Verifikasi setelah deploy: cek URL aset GitHub Pages dan regression browser pada katalog rental.


## 1 Januari 2027 — Pembersihan frame foto armada dan inset desktop
- Kolom armada desktop diberi inset horizontal 10px agar isi tidak menempel pada tepi area konten; tablet dan mobile tidak diubah.
- Markup kartu tidak lagi menampilkan ikon gambar atau teks SEO/nama file di atas foto. Foto gagal dimuat disembunyikan agar tidak memunculkan ikon broken-image atau teks alt di frame.
- Menghapus seluruh aturan CSS khusus Toyota Calya yang bertumpuk/duplikat. Calya kini memakai markup, handler gambar, dan perlakuan frame yang sama dengan seluruh kendaraan.
- Memperbarui cache-buster stylesheet. Harga, ketersediaan, tautan detail, dan struktur katalog tidak diubah.

- Pemeriksaan CI awal menangkap satu kesalahan konkatenasi kelas setelah penghapusan penanda khusus Calya; sintaks telah dikoreksi sebelum deployment final.


## 1 Januari 2027 — Foto Toyota Fortuner dan Toyota Rush
- Dua foto baru yang diunggah pada root repository dipindahkan ke `assets/images/` dengan nama `sewa-mobil-toyota-fortuner-bali.jpg` dan `sewa-mobil-toyota-rush-bali.jpg`; file sumber JPG tetap dipertahankan tanpa perubahan konten.
- Properti `image` pada data kendaraan Toyota Fortuner dan Toyota Rush di `assets/js/pages/private-transport-form.js` kini menunjuk ke aset tersebut. Kedua foto hanya digunakan pada thumbnail kartu katalog halaman sewa mobil.
- Cache-buster script pada `sewa-mobil-bali.html` diperbarui. Harga, kategori, tautan detail, markup kartu, CSS, hero, dan aturan ketersediaan tidak diubah.
- Perlu verifikasi CI, GitHub Pages deployment, serta respons HTTP kedua aset dan halaman publik setelah commit.


## 1 Januari 2027 — Penyesuaian frame foto kendaraan khusus desktop
- Hanya pada breakpoint desktop (min-width 1025px), kolom foto kartu armada diperlebar dengan menggeser batas kanan track gambar 20px dan memberi inset kiri 10px dari border kartu. Kolom informasi kendaraan mengikuti track yang lebih lebar sehingga konten bergeser ke kanan secara proporsional.
- Aturan mobile dan tablet tidak diubah: margin foto tetap 0, grid card dan object-position tetap memakai desain responsif yang sudah ada. Tablet tetap memakai foto penuh sesuai lebar track aslinya.
- Cache-buster stylesheet diperbarui dan `scripts/rental-layout-smoke.mjs` diberi pemeriksaan geometri frame desktop serta pemeriksaan bahwa mobile/tablet tetap tanpa inset tambahan.
- Tidak mengubah foto, crop, harga, isi kartu, navigasi, atau logika ketersediaan.


## 1 Januari 2027 — Urutan mobile rental, inset foto, dan hover kartu armada
- Mobile/tablet menampilkan katalog armada tepat setelah hero; panel **Fasilitas dan Harga Termasuk** mengikuti daftar mobil, bukan dipindahkan ke atasnya oleh `order:-1`.
- Pada mobile, frame foto diberi inset kiri 8px dengan penyesuaian track grid agar lebar gambar tetap proporsional dan isi kartu tidak keluar layar. Tablet dan desktop tidak menerima inset mobile.
- Hover kartu kendaraan desktop dibuat tenang: tidak ada gerakan naik atau zoom gambar; hanya perubahan border dan shadow yang sangat ringan. Aturan hover kendaraan lama yang bertumpuk dihapus.
- JavaScript katalog tidak diubah karena hanya mengelola data, harga, filter, dan ketersediaan; urutan serta geometri sepenuhnya ditangani HTML/CSS. Tidak ditambahkan handler layout baru.
- Regression Playwright diperluas ke viewport 320, 360, 390, 768, dan 1280px untuk memeriksa overflow, urutan panel, inset foto, dan hover tanpa zoom.
- Status CI dan deployment Pages dicatat setelah workflow commit ini selesai.


## 1 Januari 2027 — Koreksi lebar intrinsik kolom armada mobile
- Regression pada 320–390px menemukan `.bt-rental-main-column` mewarisi `align-self:start` dari desktop; pada flex-column mobile hal ini membuat lebar kolom mengikuti intrinsic/max-content (hingga sekitar 456px) walaupun wrapper hanya 296px.
- Aturan mobile sekarang mengembalikan kolom armada dan panel fasilitas ke `align-self:stretch;width:100%;min-width:0`, sehingga keduanya mengikuti lebar kontainer secara nyata, bukan sekadar menyembunyikan overflow dokumen.
- Regression menambahkan assertion lebar kolom armada, panel fasilitas, dan kartu kendaraan terhadap lebar kontainer pada viewport 320, 360, dan 390px.


## 1 Januari 2027 — Status verifikasi dan deployment layout rental mobile
- [x] Regression Playwright halaman rental lulus pada viewport 320, 360, 390, 768, dan 1280px. Pemeriksaan mencakup lebar kolom utama/panel/kartu terhadap kontainer, tidak ada horizontal overflow, urutan fleet sebelum fasilitas, inset foto mobile, dan hover desktop tanpa transform/zoom.
- [x] JavaScript syntax dan route/content reference checks lulus.
- [x] GitHub Pages deployment run `53022149322` SUCCESS pada commit `d7997d598b1e1c19dbf1288746915b2022ba9d9e`; URL publik: `https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html`.
- [x] Bali Trans SEO Monitor run `53022149679` SUCCESS.
- [ ] Workflow validasi sumber keseluruhan run `53022149365` masih gagal pada regression shared shell yang sudah ada: `about-us.html` open search tidak memenuhi proporsi sekitar 40% secondary navbar. Langkah regression rental pada workflow yang sama telah lulus; kegagalan tersebut bukan berasal dari halaman sewa mobil.


## 1 Januari 2027 — Kalender ketersediaan armada pada kartu rental

Kartu armada pada halaman `sewa-mobil-bali.html` menampilkan harga di kanan baris spesifikasi (kapasitas penumpang dan bagasi) untuk desktop dan tablet. Area bawah menampilkan label Available dan tanggal ketersediaan aktual dari endpoint `/fleet/availability` untuk tujuh hari berjalan ke depan; setiap tanggal diperiksa sebagai rentang satu hari dengan cache dinonaktifkan. Desktop menampilkan tujuh tanggal, tablet empat tanggal, dan mobile menyembunyikan kalender serta mempertahankan tata letak harga ringkas. Tombol Lihat Detail memiliki kolom aksi khusus 90px desktop / 80px tablet. Status yang tidak berhasil diperoleh dari API ditampilkan sebagai belum diketahui, bukan diasumsikan tersedia. Browser regression mencakup ketiga breakpoint.


## 1 Januari 2027 — Stabilitas kalender live dan kartu armada desktop

- Perbaikan frontend halaman `sewa-mobil-bali.html`: pemetaan status kalender kini memprioritaskan `availability_status` backend. Status `blocked`, `booked`, `maintenance`, `external_booking`, `driver_unavailable`, `unit_unavailable`, `inactive`, dan `retired` tidak boleh ditampilkan hijau hanya karena flag `available` bernilai true; status lead-time dan konfirmasi mitra tetap dibedakan.
- Validasi pencarian tanggal memeriksa bahwa respons API mengembalikan rentang tanggal yang persis diminta, sumber inventaris `physical_units_and_shared_calendar`, dan array item yang valid. Tanggal minimum dan tujuh hari preview dihitung dengan zona waktu Bali (`Asia/Makassar`) memakai date parts, bukan asumsi zona waktu perangkat.
- Refresh preview tujuh hari tidak lagi memanggil `render()` dan membangun ulang daftar kartu. Nilai tanggal diperbarui langsung pada slot kalender yang sudah ada; snapshot tanggal sebelumnya tetap terlihat selama refresh. Refresh pencarian aktif juga mempertahankan kendaraan yang sedang tampil dan memperbarui statusnya tanpa menghapus kartu dari DOM.
- Desktop mulai 1025px memakai tiga area visual dalam satu baris: foto; detail kendaraan/spesifikasi/ketersediaan; harga/label/button pada kolom kanan yang tetap. Slot kalender dan kartu memiliki tinggi minimum tetap sehingga hasil polling tidak menggeser tombol atau mengubah geometri kartu. Tablet/mobile tetap memakai tata letak ringkas existing dan tidak menampilkan kalender tanggal.
- Regression rental ditambah untuk status backend yang bertentangan (flag tersedia tetapi status blocked), dua kolom internal detail/harga desktop, dan kestabilan jumlah serta tinggi kartu saat polling. Hasil CI dan deployment Pages harus dicatat setelah workflow selesai; pemeriksaan respons live API untuk tanggal yang dilaporkan tetap diperlukan sebelum menyimpulkan data kalender backend benar.

- Regression mobile diperbarui setelah implementasi stabilisasi: polling pencarian tanggal mempertahankan kartu yang sudah tampil dan mengganti statusnya menjadi **Tidak tersedia** bila backend menerima booking/blokir baru, alih-alih menghapus kartu saat refresh. Verifikasi ulang regression dan deployment wajib memakai commit terbaru.


### Verifikasi akhir — revisi kalender live dan layout kartu (1 Januari 2027)

- Renderer preview tanggal menggunakan helper status global yang sama dengan pemetaan backend; status kosong/unknown tidak pernah dianggap tersedia hanya dari `available=true`. Hanya pasangan eksplisit `available=true` + `availability_status=available` yang boleh berwarna hijau. Status blokir backend mengalahkan flag boolean yang bertentangan.
- Kartu desktop sudah diuji di browser pada 1280px: tujuh indikator tanggal tampil, harga sejajar dengan spesifikasi, kolom detail/harga terpisah, dan action tetap ringkas. Polling kalender memperbarui node tanggal tanpa membangun ulang kartu; regression membandingkan jumlah dan tinggi kartu sebelum/sesudah refresh. Mobile mempertahankan kartu yang tampil saat status berubah dan tidak menampilkan strip tanggal.
- GitHub Pages deployment terbaru berhasil pada workflow **6409** (commit `013c3caa0d1c543c77b47639f7adc62cb31c69be`). Versi asset halaman sewa mobil saat ini `stable-three-column-calendar-15`.
- Workflow rental UI sebelumnya menyelesaikan smoke test halaman sewa mobil, tetapi keseluruhan workflow gagal pada tes admin API terpisah karena elemen `#bookingNextStatus` tidak ditemukan. Source validation sebelumnya juga terkena kegagalan smoke test Bedugul pada pemeriksaan jarak section. Keduanya bukan kegagalan pada perubahan halaman sewa mobil.
- Audit baca-saja tujuh tanggal langsung ke API produksi ditambahkan pada `scripts/rental-layout-smoke.mjs` agar status aktual backend per tanggal dapat diperiksa; hasil audit workflow terbaru masih berjalan. Jangan menyimpulkan pola tanggal 1–7 sudah benar sebelum hasil audit ini dicatat. Jika API sendiri mengembalikan pola yang salah, koreksi lanjutan harus dilakukan pada sumber kalender backend/dashboard, bukan dengan mengubah tampilan frontend.


## 1 Januari 2027 — Koreksi proporsi kartu armada desktop (revisi terbaru)

- Kartu desktop halaman `sewa-mobil-bali.html` memakai tiga kolom grid pada level kartu: foto kendaraan, informasi (nama/spesifikasi/kalender live), dan harga/label/aksi. Kolom foto menempel ke garis border kiri tanpa inset/margin tambahan.
- Foto desktop menggunakan `object-fit: contain` agar seluruh kendaraan terlihat dan tidak terpotong; frame tetap mengisi tinggi kartu.
- Baris spesifikasi penumpang/bagasi dan harga berada pada satu baris grid yang sama dan disejajarkan vertikal. Kalender tanggal tetap berada di kolom informasi; tombol detail tetap di kolom harga/aksi sehingga pembaruan kalender tidak mengubah lebar/posisi tombol atau tinggi kartu.
- Jika tidak ada promo, harga menampilkan label “Mulai dari”. Jika ada promo, label tersebut digantikan harga asli tercoret di atas harga promo.
- Harga promo, posisi foto, tiga kolom, dan batas kiri foto ditambahkan ke regression browser desktop. Tablet/mobile tidak diubah oleh aturan desktop baru.
- Asset halaman diperbarui ke `desktop-three-column-photo-price-16`. Deployment dan smoke test commit terbaru harus diverifikasi sebelum menyatakan rilis selesai.


## 1 Januari 2027 — Penyelarasan vertikal kartu armada desktop
- [x] Pada breakpoint desktop (min-width: 1025px), jarak bagian bawah konten bagasi dan harga terhadap garis pemisah sebelum area aksi ditetapkan 10px.
- [x] Area Available on/tanggal dan tombol Lihat Detail tidak lagi memakai padding bawah 20px yang menggeser konten ke atas; keduanya dipusatkan vertikal di ruang antara garis pemisah dan batas bawah kartu.
- [x] Kolom foto, aturan object-fit/posisi gambar, grid tiga kolom, border kartu, serta seluruh aturan tablet/mobile tidak diubah.
- [ ] Menunggu CI, deployment GitHub Pages, dan pemeriksaan URL publik. Perubahan belum dinyatakan terverifikasi secara visual sebelum pemeriksaan tersebut selesai.


## 1 Januari 2027 — Penyamaan baseline harga dan spesifikasi kartu desktop
- [x] Pada breakpoint min-width: 1025px, elemen harga dan spesifikasi (Seat/Luggage) menggunakan perataan bawah yang sama di dalam grid row tengah.
- [x] Padding bawah kedua elemen ditetapkan 10px dari garis pembatas menuju area Available on dan tombol; padding atas tidak lagi menggeser titik visual masing-masing.
- [x] Perubahan dibatasi pada aturan desktop untuk `.bt-vehicle-specs` dan `.bt-vehicle-price-top`; markup/JS, gambar mobil, dimensi kolom foto, border, serta aturan tablet/mobile tidak diubah.
- [ ] Menunggu pemeriksaan browser regression dan deployment GitHub Pages untuk commit ini.


## 1 Januari 2027 — Lebar foto kartu armada desktop
- [x] Kolom foto desktop ditambah sekitar 10px (`minmax(245px, calc(31% + 10px))`) sehingga konten tengah bergeser ke kanan secara proporsional dan kolom harga/aksi tetap terpisah.
- [x] `object-fit: contain` dipertahankan agar seluruh mobil terlihat; tidak mengubah foto, crop, border, tinggi kartu, maupun markup.
- [x] Perubahan dibatasi pada breakpoint `min-width:1025px`; tablet dan mobile tetap memakai aturan grid/foto sebelumnya. Regression ditambah untuk memeriksa lebar minimum track desktop.
- [ ] Status CI, deployment, dan live-page verification menunggu hasil workflow.


## 1 Januari 2027 — Kompaksi judul kartu armada desktop
- [x] Font judul kendaraan desktop diturunkan ke 15px dengan line-height 17px.
- [x] Track judul dipadatkan 5px (55px ke 50px) dan minimum tinggi kartu/foto disesuaikan 5px (178px ke 173px) untuk mengurangi tinggi kartu secara terukur.
- [x] Scope desktop saja; mobile/tablet, ukuran lebar foto, object-fit contain, dan kolom harga/aksi dipertahankan. Regression menambahkan pemeriksaan font judul 15px.
- [ ] CI, deployment, dan live verification menunggu.

## 1 Januari 2027 — Kompaksi jarak nama/tahun kendaraan ke spesifikasi (desktop dan tablet)

- [x] Perubahan CSS terisolasi untuk viewport tablet dan desktop (min-width: 761px); ukuran judul desktop diturunkan menjadi 14px, line-height 16px, dan jarak tahun kendaraan dipadatkan.
- [x] Pada desktop, posisi judul/tahun disetel ulang dan spesifikasi Seat/Luggage dimulai 15px setelah baris tahun; tinggi grid kartu dan kolom foto/aksi tidak diubah.
- [x] Aturan mobile (maksimum 760px), gambar, harga, kalender ketersediaan, dan tombol tidak disentuh.
- [ ] Menunggu regression browser desktop/tablet/mobile, GitHub Pages deployment, dan pemeriksaan URL publik.

### Verifikasi lanjutan — jarak nama/tahun kendaraan ke Seat/Luggage (1 Januari 2027)

- [x] Regression rental browser memverifikasi desktop: ukuran judul 14px dan jarak dari tahun kendaraan ke awal spesifikasi maksimal 15px; tes layout rental desktop/tablet/mobile yang dijalankan lulus.
- [x] Workflow GitHub Pages run **6469** selesai dengan status **SUCCESS**; build/upload dan langkah deploy berhasil.
- [x] Workflow rental UI run **106**: tes kartu armada desktop lulus; tes aksi blokir kalender dashboard juga lulus.
- [!] Workflow validasi sumber run **6581** gagal pada pemeriksaan shared navbar/search di about-us.html, bukan pada halaman sewa mobil. Workflow rental UI run **106** gagal pada smoke Admin booking #bookingNextStatus yang tidak ditemukan setelah tes kartu armada dan kalender lulus.
- [ ] Pemeriksaan publik visual langsung belum dapat dilakukan melalui browser tool pada sesi ini. URL publik tetap https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html; deployment GitHub Pages sudah sukses.


## 1 Januari 2027 — Koreksi posisi nama dan tahun kendaraan (desktop/tablet)
- [x] Nama mobil dan tahun kendaraan diturunkan 5px pada desktop dan tablet; yang bergerak hanya blok teks nama/tahun.
- [x] Seat dan Luggage tidak digeser atau dinaikkan; baseline keduanya tetap pada posisi semula dan tetap sejajar dengan harga pada layout desktop.
- [x] Perubahan desktop memakai penyesuaian padding baris judul; tablet memakai pergeseran blok teks judul saja. Tidak mengubah grid kartu, tinggi kartu, foto, harga, kalender, tombol, atau layout mobile (maksimum 760px).
- [x] Rental layout browser regression lulus pada desktop 1280px, tablet 768px, dan mobile 320/360/390px. Pemeriksaan mengukur jarak sampai teks Seat/Luggage yang sebenarnya; posisi nama/tahun turun tanpa menggeser spesifikasi.
- [x] Pemeriksaan kalender armada desktop dan pengujian aksi blokir jadwal dashboard lulus.
- [!] Full Admin workspace smoke masih gagal pada selector booking `#bookingNextStatus` setelah tes rental dan fleet schedule lulus; ini kegagalan alur booking Admin yang sudah tercatat sebelumnya, bukan perubahan kartu rental.
- [ ] GitHub Pages deployment run 6477 masih pending; URL publik belum dinyatakan terverifikasi.


## 1 Januari 2027 — Penyelarasan Seat/Luggage dengan harga (desktop)
- [x] Baris Seat/Luggage diturunkan ke garis visual harga pada kartu desktop; padding bawah spesifikasi disetel agar teks spesifikasi sejajar dengan nominal harga, bukan dengan label harga di atasnya.
- [x] Posisi judul/tahun tetap mengikuti penurunan 5px yang sudah diminta. Aturan tablet dan mobile tidak disentuh oleh koreksi desktop ini.
- [ ] Menunggu regression browser dan GitHub Pages deployment untuk commit `91b4a052d8846c380de7ffc6d6d18c800d47e2ed`; belum dinyatakan live sebelum run sukses.


## 1 Januari 2027 — Judul/tahun ikut turun bersama spesifikasi kartu armada
- [x] Koreksi lanjutan: blok nama dan tahun kendaraan diturunkan lagi 5px pada desktop dan tablet agar mengikuti penurunan baris Seat/Luggage; desktop padding atas judul 26px menjadi 31px, tablet offset blok judul 5px menjadi 10px.
- [x] Posisi harga tidak digeser. Baris Seat/Luggage tetap pada alignment bawah yang sama dengan nominal harga di desktop; aturan mobile ≤760px tidak disentuh.
- [ ] Regression browser dan deployment GitHub Pages untuk commit `c678a671a08df32c4323d083e6c8c39b7a944dec` masih menunggu.


## 1 Januari 2027 — inventaris awal satu unit per model dan aturan lead time terbaru

- [x] Arahan Owner diterapkan sebagai satu unit operasional awal untuk setiap model sewa mobil dengan sopir pada katalog (18 model). Migrasi `034_seed_one_unit_per_rental_vehicle.sql` idempotent, mempertahankan unit non-pensiun yang sudah ada, dan tidak membuat duplikasi.
- [x] Semua unit awal berstatus aktif; kalender unit tidak memiliki blokir awal. Ketersediaan website tetap dihitung dari inventaris unit, booking/alokasi, dan blokir kalender backend yang sama dengan Dashboard.
- [x] Aturan checkout online diperbarui di backend: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- [x] Dashboard Armada menampilkan jumlah unit aktif per model dan lead time kategori; aksi Atur ketersediaan tetap mengelola blokir tanggal pada kalender backend.
- [x] Unit awal diberi kode inventaris internal; nomor polisi dan tahun kendaraan tetap kosong agar dapat dilengkapi melalui Dashboard.
- [ ] Menunggu backend CI, migrasi production, deployment Railway, dan verifikasi data Dashboard serta halaman publik sewa mobil.

### Inventaris awal armada dan aturan lead time — 1 Januari 2027

- Koreksi verifikasi 1 Januari 2027: backend produksi sebelumnya masih menjalankan commit sebelum migrasi inventaris 034; karena itu unit belum muncul di Dashboard. Deployment produksi harus memuat migrasi 034 sebelum status unit dapat diverifikasi.
- API ketersediaan publik diselaraskan agar menerima semua sumber unit aktif (owned/partner/on_demand) dan memakai lead time Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- Integrasi backend menegaskan bahwa seluruh 18 model sewa mobil yang dipublikasikan memperoleh tepat satu unit awal aktif setelah migrasi; verifikasi produksi tetap menunggu deployment dan pemeriksaan data live.


- Status deployment 1 Januari 2027: backend Railway production menjalankan commit `aaadac539e5fec4e16d46bc5f2d38aa9916c413a` dan berstatus `SUCCESS`; startup API melewati healthcheck. GitHub Pages untuk commit yang sama juga berstatus `success`.
- Validasi Go pada commit inventaris `1dd00f8b60f9768f85cace55b2c371d842238040`: seluruh backend tests, `go vet`, dan build API lulus; build container produksi masih diproses pada saat pencatatan.
- Integrasi test kini memeriksa 18 model rental published dan memastikan masing-masing memiliki unit aktif setelah migrasi. Dashboard menghitung unit aktif langsung dari endpoint `/admin/fleet/units`; verifikasi visual jumlah aktual di sesi Dashboard belum dilakukan.


## 1 Januari 2027 — inbox Kontak Kami dan integrasi backend

- [x] Audit menemukan formulir lama hanya membuka WhatsApp; pesan tidak disimpan dan tidak masuk antrean admin.
- [x] Endpoint publik, penyimpanan pesan, nomor referensi, pembatasan spam, status/prioritas, catatan internal, dan jadwal tindak lanjut disiapkan.
- [x] Workspace inbox admin dengan pencarian/filter, detail pesan, tindakan email/WhatsApp, dan penyimpanan status ditambahkan.
- [x] Browser smoke untuk submit publik dan pengelolaan inbox ditambahkan ke workflow.
- [ ] Jalankan Go tests, vet, API build, migration, browser smoke, dan uji submit end-to-end setelah merge.
- [ ] Deploy dan verifikasi live API serta Dashboard Admin; akun Railway produksi masih perlu dipilih: Primary atau Bagus.


## Hasil validasi Contact Inbox — 1 Januari 2027

- [x] Backend CI: Go tests (termasuk migration PostgreSQL), `go vet`, build API, dan build container produksi lulus (run 53138928249).
- [x] Browser regression enam halaman layanan pelanggan lulus pada 360, 390, 768, dan 1280px (run 53139525273, step 8).
- [x] Browser smoke formulir Kontak mengirim payload dan menerima nomor referensi; Admin Inbox membaca pesan serta mengirim perubahan status/prioritas/catatan ke API (run 53139525273, step 9).
- [x] GitHub Pages deployment sukses (run 53139322223, commit 1078da31197a089277b9235e30440e920ba92432).
- [ ] Deployment backend Railway dan uji API/database live menunggu pilihan akun koneksi Primary atau Bagus.
- [ ] Suite browser lain di workflow source validation masih berjalan; jangan menyatakan seluruh repository lulus sebelum selesai.


Catatan suite repository — 1 Januari 2027

- Contact Inbox dan shell enam halaman sudah lulus tes yang relevan.
- Workflow source validation keseluruhan masih gagal pada tes layout rental desktop yang tidak terkait Contact: skrip mengharapkan strip kalender tampil di desktop, tetapi computed display bernilai `none`. Jangan ubah perilaku kalender rental dalam pekerjaan Contact tanpa audit terpisah.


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

- [x] [CATATAN HISTORIS — DIGANTIKAN 2 JANUARI 2027] Penyelarasan lama pernah memakai Bedugul sebagai pembanding; kebijakan saat ini melarang Bedugul menjadi master atau acuan.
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
- [x] [CATATAN HISTORIS — DIGANTIKAN 2 JANUARI 2027] Perubahan master wajib mengalir dari `one-day-tour-template.html` ke seluruh halaman turunan, termasuk Bedugul.
- [ ] Menunggu validasi dan deployment GitHub Pages.


## 1 Januari 2027 — One Day Tour Template: editorial palette dan cleanup aset
- [x] Menambahkan CSS terisolasi untuk preview One Day Tour; heading konten hitam 100%, deskripsi/short description hitam 80%.
- [x] Mempertahankan seluruh warna teks dan CTA hero serta treatment CTA penutup.
- [x] Tidak mengubah stylesheet bersama atau halaman `bedugul-tour.html`.
- [x] Audit menunjukkan hanya `locale.js` dan `global-shell.js` sebagai script aktif; keduanya dipertahankan. Font Awesome, Inter, dan Manrope juga terbukti dipakai.
- [ ] Menunggu uji browser, CI, deployment Pages, dan verifikasi live.



## 1 Januari 2027 — pedoman panjang copy One Day Tour
- [x] Mendokumentasikan batas kata per area agar konten mengikuti kapasitas layout, bukan ditulis terlalu panjang lalu dipaksa masuk.
- [x] Overview: judul 5–9 kata, paragraf 15–25 / 12–20 / 12–20 kata (ketiga opsional), total isi maksimal 65 kata.
- [x] Pedoman mencakup seluruh komponen template dan prinsip akurasi, anti-pengulangan, serta pengecekan mobile.


## 1 Januari 2027 — koreksi master One Day Tour dan propagasi ke Bedugul

- [x] Menegaskan `one-day-tour-template.html` sebagai satu-satunya master; seluruh halaman produk, termasuk Bedugul, adalah turunan.
- [x] Memusatkan palet editorial master ke `assets/css/pages/one-day-tour-master.css` tanpa selector yang hanya menargetkan halaman preview.
- [x] Memuat stylesheet master bersama pada `one-day-tour-template.html` dan `bedugul-tour.html`, sehingga judul section konten menjadi hitam 100% dan deskripsi menjadi hitam 80%; hero dan closing CTA tetap dikecualikan.
- [x] Menghapus stylesheet palet lama yang hanya berlaku untuk preview agar tidak ada sumber aturan ganda.
- [x] Mempertahankan konten, metadata SEO, harga, itinerary, foto, review, dan tautan booking Bedugul; tidak menyalin konten demo Ubud ke halaman produk.
- [x] Memperbarui dokumentasi master dan design-system agar kepemilikan template tidak lagi tertukar.
- [ ] Jalankan regression khusus Bedugul dan cek hasil deploy Pages sebelum menyatakan perubahan terverifikasi.
- [ ] Catatan batas teknis: CSS/visual master kini shared dan langsung berlaku ke halaman yang memuat file tersebut. HTML masih statis per halaman; propagasi otomatis perubahan markup/struktur memerlukan refactor shared partial/build renderer dan belum diklaim selesai.


## 1 Januari 2027 — halaman detail Lovina Tour
- [x] Menambahkan halaman turunan `bali-lovina-tour.html` dari master `one-day-tour-template.html` dengan 12 section.
- [x] Mengisi lima destinasi pilihan Bali Utara sesuai brief dan draft copy/itinerary/foto.
- [x] Menandai harga sebagai ilustrasi, tidak menampilkan testimoni palsu, dan menjaga CTA non-booking.
- [x] Menghubungkan kartu Lovina di katalog One Day Tour dan menambahkan URL ke sitemap.
- [ ] Validasi browser, workflow, deployment, dan verifikasi URL publik.

- [x] Deployment GitHub Pages untuk halaman Lovina berhasil pada run 53168308992.
- [ ] Validasi menyeluruh masih berjalan pada tes halaman rental; pemeriksaan khusus halaman Lovina belum tersedia sebagai browser smoke test tersendiri. Pemeriksaan visual URL publik belum dapat dilakukan pada sesi ini.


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


## 2 Januari 2027 — Admin Dashboard sederhana dan Wishlist aktif

- Arah Admin Dashboard dikunci menjadi enam kelompok: Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, Pengaturan.
- CMS hanya untuk tindakan operasional admin: Terbitkan/Live, Tahan, Ubah Harga, Unggulkan untuk promosi homepage “Spesial Untuk Anda — Promo & Penawaran”. Audit konten adalah proses developer di luar CMS.
- Wishlist harus terhubung ke backend PostgreSQL, mendukung tambah/daftar/hapus, ownership member, guest-to-member merge, sinkronisasi lintas perangkat, dan integrasi ke keranjang/booking/itinerary.
- Langkah implementasi berikutnya dimulai dengan audit aktual route/handler/service/migration agar API dan schema tidak dibuat ganda; lanjut integration tests, browser tests, deploy dan verifikasi.
- Status: keputusan/kontrak sudah didokumentasikan pada MASTER-BACKEND-FOUNDATION, CHECKLIST, HANDOFF, dan README. Implementasi Wishlist belum diverifikasi aktif dan tidak diklaim selesai.


## 2 Januari 2027 — Dashboard Admin dan Wishlist

- Implementasi navigasi Admin Dashboard diringkas menjadi enam area kerja: Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, Pengaturan. Workspace existing dipertahankan.
- Wishlist member terhubung ke endpoint backend authenticated untuk list/add/delete, tersimpan di PostgreSQL dan memiliki integration test ownership. Item dapat diteruskan ke Holiday Planner atau Keranjang; alur Keranjang memakai API server.
- Wishlist hanya untuk member login pada tahap ini; guest/localStorage wishlist tidak disediakan.
- Backend tests, JS syntax, OpenAPI YAML syntax pada workflow #845 lulus. Menunggu hasil Go vet/build/container, source/browser #7025, deploy #6913 dan authenticated browser verification.
- Audit konten tetap proses developer; CMS admin hanya mengelola publikasi, harga, penahanan, dan produk unggulan/promosi.


## 2 Januari 2027 — Wishlist homepage benar-benar aktif

Kartu One Day Tour homepage meneruskan Wishlist hanya untuk record katalog kanonis berstatus published. Klik menuju Member Area dengan product slug/title; sesudah login, intent disimpan melalui API member setelah pengecekan duplikasi, kemudian pengguna diarahkan ke tab Wishlist. Item dapat dilanjutkan ke Holiday Planner atau Keranjang. Kontrol hati pada aktivitas/promo statis yang belum mempunyai record katalog kanonis dihapus agar tidak menjadi pajangan.

Homepage smoke #7047 PASS (termasuk redirect Wishlist). Backend #850 PASS (Go tests/vet/build/container). Deployment #6935 PASS. Workflow source kemudian berhenti pada rental desktop date-strip smoke; authenticated Admin CMS/Member Area browser tests di langkah berikutnya dilewati. Browser live member terautentikasi belum diverifikasi.


## 2 Januari 2027 — inventaris terpusat One Day Tour

- [x] Membuat `MASTER/05-WEBSITE/ONE-DAY-TOUR-INVENTORY.md` sebagai daftar tunggal halaman produk One Day Tour yang benar-benar sudah dibuat.
- [x] Inventaris awal mencatat 3 halaman: Bedugul Tour, Lovina Tour, dan Ubud and Bedugul Tour; masing-masing mencantumkan file sumber, URL publik, dan status.
- [x] Template master dan halaman katalog dipisahkan dari hitungan halaman produk.
- [x] Menetapkan aturan pemeliharaan: setiap halaman baru/perubahan URL/status harus memperbarui inventaris dan dokumen proyek terkait.


## 2 Januari 2027 — koreksi kartu rekomendasi pada Bedugul Tour

- [x] Kartu Bali Lovina Tour diarahkan langsung ke `bali-lovina-tour.html`.
- [x] Kartu Ubud & Bedugul Tour diarahkan langsung ke `ubud-and-bedugul-tour.html`.
- [x] Tiga kartu yang landing page-nya belum dibuat (Bedugul & Tanah Lot, Bedugul & Jatiluwih, North Waterfall & Bedugul) tetap tampil sebagai kartu visual non-interaktif; tidak ada href/tautan sementara ke katalog atau halaman kontak.
- [x] Menambahkan status planned dan label bahwa landing page sedang disiapkan; gaya hover kartu non-interaktif dinonaktifkan.
- [x] Memperluas `scripts/bedugul-hero-smoke.mjs` untuk memeriksa urutan lima kartu, dua URL detail aktif, dan tiga kartu non-interaktif.
- [ ] Menjalankan workflow validasi browser dan memeriksa deployment GitHub Pages sebelum perubahan dinyatakan live.
- [ ] Setelah tiga landing page dibuat, aktifkan tautan masing-masing kartu dan perbarui inventaris One Day Tour.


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

- [x] Membuat halaman detail `bedugul-and-jatiluwih-tour.html` dari kerangka One Day Tour master dengan 12 section.
- [x] Menambahkan lima destinasi sesuai permintaan: Ulun Danu Beratan Temple, Handara Gate, Jatiluwih Rice Terrace, Alas Kedaton, dan Taman Ayun Temple.
- [x] Menyelaraskan lima kartu rekomendasi pada halaman Bedugul, North Waterfall & Bedugul, Ubud & Bedugul, dan halaman baru. Tautan hanya aktif untuk halaman detail yang benar-benar tersedia; Bedugul & Tanah Lot tetap planned/non-klik.
- [x] Menambahkan halaman ke katalog dan sitemap; memperbarui inventaris menjadi lima halaman detail.
- [x] Menambahkan browser smoke khusus halaman baru dan memperbarui regression check untuk tautan silang Bedugul.
- [ ] Menunggu hasil browser validation dan deployment.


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


### Perbaikan autoplay Promo & Penawaran homepage — 2 Januari 2027

- [x] Browser regression test khusus carousel promo ditambahkan untuk viewport mobile dan desktop: auto-advance 3 detik, pause saat hover/focus, dan resume setelah interaksi selesai.
- [x] Tes pertama mereproduksi kegagalan pada mobile: posisi rail tetap `scrollLeft=0` setelah 3,6 detik.
- [x] Akar masalah ditemukan: `initHomeInteractivity()` dideklarasikan dua kali pada scope global—versi homepage di `views/home.js` tertimpa versi placeholder pada `interactions.js`. Akibatnya inisialisasi homepage (termasuk promo carousel) tidak pernah dipanggil.
- [x] Fungsi homepage diganti nama menjadi `initHomeViewInteractivity()` dan pemanggil di `navigation.js` diselaraskan; cache-buster kedua script diperbarui.
- [x] Browser regression test setelah perbaikan lulus pada mobile dan desktop: autoplay bergerak, berhenti saat hover/focus, lalu lanjut kembali setelah interaksi selesai.
- [x] GitHub Pages build dan deploy sukses pada run #7136 untuk commit `b299adedc4f8f62870b31f2ddfdafbfc489e5013`.
- [!] Validasi penuh tetap berakhir FAILURE pada tes terpisah rental master desktop sticky/date strip; tes khusus carousel promo lulus pada mobile dan desktop. Tidak ada file atau desain halaman sewa mobil yang diubah.


## 2 Januari 2027 — penegasan master tunggal One Day Tour

- [x] `one-day-tour-template.html` ditegaskan sebagai satu-satunya master; Bedugul dan seluruh halaman tur lain berstatus halaman turunan.
- [x] Layout stylesheet bersama dipindahkan dari nama `bedugul-tour.css` ke `assets/css/pages/one-day-tour.css` dan referensi master + sembilan halaman produk diperbarui.
- [x] Identitas `data-template-name` pada master diseragamkan menjadi `One Day Tour Template`.
- [ ] Refactor berikutnya wajib menghapus duplikasi markup halaman produk dengan sistem data + generator yang membaca master tunggal; belum boleh diklaim selesai sebelum implementasi, regression test struktur/isi, dan deployment live berhasil diverifikasi.


## 2 Januari 2027 — One Day Tour single-master build

- `one-day-tour-template.html` kini memegang kerangka utama 11 section tingkat atas; FAQ tetap menjadi bagian dari Why Choose.
- `scripts/build-one-day-tour-pages.mjs` membangun ulang sembilan halaman produk dari kerangka master pada proses deploy GitHub Pages dan proses validasi.
- `scripts/one-day-tour-master-smoke.mjs` memeriksa slot master dan hasil render seluruh sembilan halaman.
- Seluruh konten produk dipertahankan dari halaman asal sebagai isi slot. Pemodelan konten tiap kartu/field menjadi JSON terstruktur belum termasuk dalam perubahan renderer ini.


## Koreksi final arsitektur data — 2 Januari 2027

- Sembilan halaman produk bukan lagi sumber markup. Konten per produk disimpan pada `data/one-day-tours/*.json` bersama head/SEO dan isi konten 11 slot section.
- `one-day-tour-template.html` adalah satu-satunya pemilik markup kerangka `<main>` dan wrapper 11 section tingkat atas.
- `scripts/build-one-day-tour-pages.mjs` membaca sembilan JSON, mengisi slot konten pada master, lalu menghasilkan sembilan file HTML saat build/deploy.
- FAQ tetap menjadi subbagian dalam section Why Choose, sesuai desain yang sudah ada.
- Halaman HTML produk merupakan artefak hasil build dan tidak lagi disimpan sebagai salinan markup sumber di repository.


## 2 Januari 2027 — katalog Bali One Day Tour Packages

- [x] Mengganti URL katalog kanonis menjadi `bali-one-day-tour.html` dengan judul publik **Bali One Day Tour Packages**.
- [x] Menjadikan metadata katalog di sembilan data produk One Day Tour sebagai sumber kartu, kategori, gambar, kawasan, deskripsi, dan tautan detail.
- [x] Menambahkan generator katalog pada build dan validasi; jumlah kartu serta URL detail harus selalu sama dengan seluruh data produk yang tersedia.
- [x] Menghapus kartu rute placeholder dari katalog aktif; katalog hanya menampilkan sembilan landing page produk yang sudah dibuat.
- [x] Menyediakan pengalihan dari URL lama `full-day-tour-bali.html` dan memperbarui canonical katalog, sitemap, serta breadcrumb halaman turunan.
- [x] Menyempurnakan tampilan katalog untuk desktop, tablet, dan mobile dengan grid kartu, filter kawasan, pencarian, serta navigasi kategori.
- [ ] Menunggu hasil validasi otomatis, deployment GitHub Pages, dan pemeriksaan URL publik.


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


## 2 Januari 2027 — rebranding katalog menjadi Bali Day Tours

- Nama publik katalog ditetapkan **Bali Day Tours** dengan SEO title `Bali Day Tours – Private Full-Day Trips | Bali Trans` dan H1 `Bali Day Tours`.
- URL kanonis dipindahkan ke `bali-day-tours.html`; `bali-one-day-tour.html` dipertahankan sebagai redirect noindex ke URL baru agar tautan lama tetap aman.
- Master katalog dipindahkan ke `bali-day-tours-template.html`; generator tetap memakai sembilan data produk One Day Tour sebagai sumber kartu.
- Copy pembuka dan editorial diubah ke bahasa Inggris dengan istilah Full-Day Tour dan One-Day Tour sebagai variasi pendukung.
- Shared navigation, homepage CTA, private tour links, sitemap, inventory, dan smoke tests diselaraskan. Klasifikasi empat grup produk tetap sama.
- [x] GitHub Pages deployment run `53260202377` SUCCESS pada commit `fd2928fe1b7f4d619f47918fd3fed994b6ae74f9`.
- [x] Build renderer, sinkronisasi katalog, smoke test responsif/pencarian, dan SEO Monitor run `53260202360` SUCCESS.
- [!] Validasi repository run `53260202282` gagal hanya pada tes terpisah rental master desktop: assertion date strip harus terlihat di desktop. Seluruh tes katalog yang relevan telah lulus sebelum tes rental tersebut.


## 2 Januari 2027 — pembersihan permanen URL dan footer Bali Day Tours

- Menghapus file publik `bali-one-day-tour.html`; tidak mempertahankan redirect.
- Menghapus output redirect dari generator; hanya `bali-day-tours.html` yang dibuat.
- Mengganti `assets/js/bali-one-day-tour.js` menjadi `assets/js/bali-day-tours.js`, memperbarui master, dan menghapus file script lama.
- Membersihkan komentar navigasi lama dan menambahkan regression test bahwa file URL/script lama tidak ada.
- Footer Produk & Layanan kini memiliki lima tautan berurutan: Bali Day Tours, Bali Tour Package, Bali Activities Tour, Bali Private Transport, Bali Attraction Ticket. Entri Activities yang duplikat tidak dibuat.
- Bali Attraction Ticket sementara menuju katalog aktivitas `bali-activity/#kategori` karena halaman tiket atraksi terpisah belum tersedia.
- Browser smoke shared-shell ditambah assertion label, urutan, dan tujuan tautan footer.


## 2 Januari 2027 — status aktif dan maintenance Produk & Layanan

- Footer Produk & Layanan menampilkan empat tautan aktif berurutan: Bali Day Tours, Bali Tour Package, Activities Tour, Private Transport.
- Attraction Ticket dan Car & Moto Bike Rentals tampil sebagai teks `(Maintenance)` 9px tanpa anchor, href, button, atau interaksi klik sampai halaman masing-masing siap.
- Browser smoke memeriksa empat href aktif, dua label maintenance, ukuran font 9px, dan ketiadaan elemen interaktif.


## 2 Januari 2027 — opsi Ubud and Penglipuran Village Tour

- Menambahkan kartu kesembilan **Ubud and Penglipuran Village Tour** pada bagian rekomendasi halaman Ubud and Bedugul Tour.
- Label kategori: **Long Trip · Combination Trip**; foto Penglipuran menggunakan Wikimedia Commons (Pwellesley, CC BY-SA 4.0).
- Smoke test khusus diperbarui untuk mengunci jumlah sembilan kartu, urutan sembilan judul, dan klasifikasi kategori.
- Kartu tetap non-interaktif karena landing page detail belum tersedia; inventaris jumlah halaman detail tidak bertambah.
- Menunggu hasil browser smoke, validasi repository, dan GitHub Pages deployment sebelum menyatakan perubahan live.


## 2 Januari 2027 — perbaikan kartu Penglipuran

- Memperbaiki posisi kartu **Ubud and Penglipuran Village Tour** yang sebelumnya berada di luar `.tour-recommendation-row` karena penyisipan markup pada batas penutup heading yang keliru.
- Kini kartu kesembilan berada dalam row rekomendasi yang sama dan menggunakan struktur kartu bersama yang sudah dipakai delapan pilihan lainnya; tidak ada skrip/komponen render khusus.
- Memperketat smoke test responsif agar memverifikasi satu row bersama dan nol kartu rekomendasi yang berada di luarnya.
- Menunggu hasil validasi, browser test, dan GitHub Pages deployment.


## 2 Januari 2027 — penyelarasan komponen internal One Day Tour

- Audit sampai tingkat komponen menemukan penyimpangan markup di beberapa record turunan meskipun 11 wrapper section sudah sama.
- Koreksi terbatas pada posisi catatan itinerary, elemen hero Nusa Dua and Ubud, dan struktur review kosong Lovina serta West and East Nusa Penida.
- Smoke test diperluas agar memeriksa komponen wajib per section pada seluruh record, bukan hanya wrapper.
- Hasil build, browser regression, dan deployment masih menunggu verifikasi.


## 2 Januari 2027 — hasil perbaikan sinkronisasi One Day Tour

- Sembilan record data yang menyimpang dikoreksi; semua 10 halaman tetap dihasilkan dari master.
- Source smoke komponen internal dan seluruh browser smoke One Day Tour yang tersedia lulus pada workflow validasi run 7606.
- GitHub Pages deployment run 7494 SUCCESS untuk commit `f75e5db0dd3f504e89cab0eb91cbd91c9b1f3e7c`.
- Validasi penuh repository masih berlangsung saat pembaruan status ini dibuat.
- Pemeriksaan visual manual langsung pada URL publik belum dikonfirmasi.


## 2 Januari 2027 — sinkronisasi master One Day Tour

- Sumber markup kerangka section seluruh halaman detail: `one-day-tour-template.html`.
- Konten per halaman: `data/one-day-tours/*.json`.
- Proses build-time menghasilkan HTML statis untuk seluruh data yang tersedia; jumlah halaman dinamis.
- Workflow validasi dan GitHub Pages wajib menjalankan build serta smoke sinkronisasi sebelum publikasi.
- Runtime template renderer tidak digunakan.
