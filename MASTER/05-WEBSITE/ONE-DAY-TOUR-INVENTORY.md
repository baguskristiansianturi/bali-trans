

## 2 Januari 2027 — Standar publikasi terpadu dan audit master One Day Tour

- Satu publikasi wajib menyelaraskan halaman detail hasil generate, katalog Bali Day Tours, manifest homepage, sitemap, inventaris, page ownership map, ROADMAP, CHECKLIST, dan PROGRESS-LOG dalam satu commit rilis.
- Workflow deployment harus menjalankan generator dan gerbang publikasi sinkronisasi sebelum artefak GitHub Pages diunggah. Jika satu pemeriksaan gagal, deployment dibatalkan.
- Audit master: 11 slot konten dan urutan section sudah konsisten dengan data 10 halaman saat ini. Label aksesibilitas yang menyebut Ubud Cultural Discovery dan class editorial yang menyebut Bedugul merupakan sisa spesifik halaman; keduanya digeneralisasi agar master benar-benar reusable.
- Generator dan smoke test tidak boleh mengunci jumlah halaman pada angka 10; jumlah harus mengikuti data JSON/manifest aktual.
- Batas arsitektur saat ini: master mengendalikan kerangka <main> dan 11 section, tetapi metadata <head> per halaman masih disimpan dalam JSON, sedangkan header/footer global dipasang oleh global-shell.js. Jadi master ini adalah master layout konten, belum satu-satunya pemilik seluruh dokumen HTML.
- Gerbang sinkronisasi memverifikasi kesamaan hasil render terhadap master, canonical/indexability, link katalog, manifest homepage, sitemap, inventaris, page ownership, dan dokumentasi rilis.


## Pilihan terkait Ubud and Bedugul Tour — 2 Januari 2027

- Section rekomendasi pada halaman Ubud and Bedugul Tour berisi delapan opsi: Full Day Ubud Tour dan Ubud and Kintamani Tour berlabel **Normal Trip**; enam rute kombinasi lainnya berlabel **Long Trip · Combination Trip**.
- Kedelapan kartu merupakan opsi katalog/rekomendasi, bukan bukti halaman detail telah dibuat. Kartu yang belum memiliki landing page khusus ditampilkan non-interaktif agar tidak mengarah ke URL yang belum tersedia.
# Inventaris Halaman One Day Tour

> **Kontrak aktif:** semua detail One Day Tour mengikuti tepat 11 section dalam urutan Hero → Tour Highlights → Tour Overview → Featured Destinations → Tour Itinerary → Tour Packages → Why Choose This Tour → Customer Reviews → Closing CTA → Related One Day Tours → Editorial Summary. FAQ adalah komponen di dalam Why Choose, bukan section tersendiri.
>
> **Master:** \`one-day-tour-template.html\` · **CSS bersama:** \`assets/css/pages/one-day-tour.css\` · **Generator:** \`scripts/build-one-day-tour-pages.mjs\`.
> **Status publikasi terakhir:** 10 halaman dibangun dan GitHub Pages deployment run \`53319873148\` sukses pada 2 Januari 2027.
>
> Penyebutan 12 section dalam riwayat lama di bawah adalah catatan versi terdahulu, bukan aturan atau struktur aktif.


**Arsitektur sinkronisasi aktif (2 Januari 2027):** seluruh halaman detail dirakit ulang saat validasi/deployment dari `one-day-tour-template.html` dan data masing-masing pada `data/one-day-tours/*.json`. Jumlah turunan mengikuti jumlah berkas data; tidak ada batas 10 halaman. Perubahan struktur master tidak diterapkan manual satu per satu. Deployment GitHub Pages #7506 sukses; seluruh 10 data halaman masuk ke artefak publikasi.

Dokumen ini adalah daftar terpusat halaman produk **One Day Tour** Bali Trans. Gunakan dokumen ini untuk menghitung halaman yang sudah dibuat dan menjawab permintaan daftar halaman. Perbarui setiap kali halaman dibuat, URL berubah, halaman dipensiunkan, atau status publikasinya berubah.

**Jumlah halaman produk yang sudah dibuat: 10**

Katalog aktif: [Bali Day Tours](https://baguskristiansianturi.github.io/bali-trans/bali-day-tours.html). URL katalog lama `bali-one-day-tour.html` telah dihapus sepenuhnya dan tidak lagi dibuat oleh generator; tidak ada redirect atau tautan aktif ke URL tersebut.

> Template master dan katalog One Day Tour tidak dihitung sebagai halaman produk. Ide/rencana tur, kartu katalog tanpa halaman detail khusus, serta placeholder juga tidak dihitung.

## Halaman yang sudah dibuat

| No. | Nama halaman | File sumber | URL publik | Status |
|---:|---|---|---|---|
| 1 | Bedugul Tour | `bedugul-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html) | Live · deployment #53321141461 |
| 2 | Lovina Tour | `bali-lovina-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/bali-lovina-tour.html) | Live · deployment #53321141461 |
| 3 | Ubud and Bedugul Tour | `ubud-and-bedugul-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/ubud-and-bedugul-tour.html) | Live · deployment #53321141461 |
| 4 | North Waterfall & Bedugul Tour | `nort-waterfall-and-bedugul-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/nort-waterfall-and-bedugul-tour.html) | Live · deployment #53321141461 |
| 5 | Bedugul & Jatiluwih Tour | `bedugul-and-jatiluwih-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/bedugul-and-jatiluwih-tour.html) | Live · deployment #53321141461 |
| 6 | Bedugul & Tanah Lot Tour | `bedugul-and-tanah-lot-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/bedugul-and-tanah-lot-tour.html) | Live · deployment #53321141461 |
| 7 | East Nusa Penida Tour | `east-nusa-penida-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/east-nusa-penida-tour.html) | Live · deployment #53321141461 |
| 8 | West Nusa Penida Tour | `west-nusa-penida-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/west-nusa-penida-tour.html) | Live · deployment #53321141461 |
| 9 | West and East Nusa Penida Tour | `west-and-east-nusa-penida-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/west-and-east-nusa-penida-tour.html) | Live · deployment #53321141461 |
| 10 | Nusa Dua and Ubud Tour | `nusadua-and-ubud-tour.html` | [Buka halaman](https://baguskristiansianturi.github.io/bali-trans/nusadua-and-ubud-tour.html) | Live · deployment #53321141461 |

## Rencana halaman berikutnya — belum dibuat

Seluruh lima pilihan tur Bedugul terkait kini memiliki halaman detail. East dan West Nusa Penida Tour telah dibuat; tur kombinasi dan snorkeling pada kartu terkait masih berupa pilihan katalog dan belum memiliki halaman detail.

| No. | Nama rencana halaman | Status | Integrasi kartu Bedugul |
|---:|---|---|---|
| — | Tidak ada halaman Bedugul terkait yang masih direncanakan pada kelompok ini. |

## Bukan halaman produk

| Item | File | Perlakuan |
|---|---|---|
| One Day Tour Template | `one-day-tour-template.html` | Master/preview desain; tidak masuk hitungan produk |
| Katalog Bali Day Tours | `bali-day-tours.html` | Halaman katalog; bukan detail produk |

## Aturan pemeliharaan

1. Tambahkan satu baris hanya setelah file halaman detail benar-benar dibuat.
2. Cantumkan nama halaman, path file, URL publik, dan status aktual.
3. Jangan menghitung halaman katalog, template, rencana, placeholder, atau kartu rekomendasi sebagai halaman produk.
4. Status **terbuat** berbeda dari **terverifikasi live**. Ubah status live hanya setelah deployment berhasil dan URL publik diperiksa.
5. Saat ada perubahan, sinkronkan inventaris ini dengan sitemap, katalog, checklist, roadmap, dan handoff bila relevan.
6. Jika halaman dihapus atau digabung, jangan menghilangkan riwayat tanpa catatan; tandai statusnya dan jelaskan penggantinya.

## Riwayat pembaruan

- 2 Januari 2027: inventaris awal dibuat berdasarkan halaman detail yang sudah tercatat di repository dan sitemap. Total awal: 3 halaman.


## North Waterfall & Bedugul Tour — 2 Januari 2027

- Halaman dibuat dari struktur `one-day-tour-template.html` dan mempertahankan 12 section master.
- Lima destinasi: Banyumala Twin Waterfall, Wanagiri Hidden Hills, Tamblingan Lake, Ulun Danu Beratan Temple, dan Banjar Hot Spring.
- Bagian “JELAJAHI LEBIH LANJUT” menampilkan lima tur Bedugul terkait: Bedugul Tour, Lovina Tour, Ubud & Bedugul Tour, Bedugul & Tanah Lot (planned), dan Bedugul & Jatiluwih (planned).
- Kartu North Waterfall & Bedugul pada halaman Bedugul Tour sudah diarahkan ke landing page. Dua kartu planned lainnya tetap non-interaktif.
- Slug mengikuti penulisan yang diminta: `nort-waterfall-and-bedugul-tour.html` (tanpa huruf “h” setelah “n”); judul publik memakai ejaan “North”.


### Status verifikasi publik — 2 Januari 2027

- [x] Browser smoke khusus North Waterfall & Bedugul lulus pada workflow repository #7086: 12 section master, lima destinasi, lima rekomendasi terkait, tujuh titik itinerary, enam FAQ, dua paket, empat viewport (320/390/768/1280px), dan tidak ada horizontal overflow.
- [x] Regression Bedugul lulus pada workflow #7086: lima kartu terkait dengan tiga tautan aktif (Lovina, Ubud & Bedugul, North Waterfall & Bedugul) serta dua kartu planned non-interaktif.
- [x] GitHub Pages deployment run #6974 SUCCESS untuk commit `69b40474b975477ebcaf0cd0b64c251390f09783`.
- [!] Workflow validasi repository #7086 berakhir FAILURE hanya pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none`. Semua langkah sebelumnya PASS, termasuk Bedugul hero, Ubud & Bedugul, dan North Waterfall & Bedugul. Kegagalan ini tidak berasal dari halaman One Day Tour.
- [ ] Pembaca web pada sesi pemeriksaan tidak berhasil memuat URL publik secara langsung; status deployment dikonfirmasi dari workflow GitHub Pages dan tampilan/responsivitas halaman diuji oleh browser smoke di workflow.


## Hasil akhir validasi repository #7086 — 2 Januari 2027

- [x] Langkah source checks, local asset references, shared shell, Contact/Admin inbox, Bedugul hero, Ubud & Bedugul, North Waterfall & Bedugul, serta homepage smoke lulus.
- [!] Workflow penuh berhenti pada rental layout smoke `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop `display:none`, padahal tes mengharapkan tampil. Ini isu terpisah dari halaman One Day Tour dan sudah ada dalam catatan pekerjaan rental.
- [x] GitHub Pages deployment run #6974 SUCCESS untuk halaman One Day Tour; deployment dokumentasi lanjutan akan diverifikasi terpisah.


## Bedugul & Jatiluwih Tour — 2 Januari 2027

- [x] Halaman `bedugul-and-jatiluwih-tour.html` dibuat dengan struktur 12 section One Day Tour master.
- [x] Lima destinasi: Ulun Danu Beratan Temple, Handara Gate, Jatiluwih Rice Terrace, Alas Kedaton, dan Taman Ayun Temple.
- [x] Itinerary, informasi perjalanan, FAQ, dua opsi paket dengan harga konfirmasi (tanpa nominal rekaan), serta editorial summary disesuaikan untuk rute Bedugul–Jatiluwih–Tabanan.
- [x] Bagian rekomendasi dibatasi lima kartu; seluruh halaman Bedugul terkait saling menghubungkan halaman detail yang sudah dibuat. Hanya Bedugul & Tanah Lot yang tetap planned dan tidak dapat diklik.
- [x] Katalog One Day Tour dan sitemap diperbarui; jumlah katalog menjadi 24 pilihan dan inventaris halaman detail menjadi 5.
- [ ] Menunggu browser smoke dan deployment GitHub Pages.


### Verifikasi halaman Bedugul & Jatiluwih — 2 Januari 2027

- [x] Browser smoke halaman baru lulus pada workflow validasi #7117 untuk viewport 320, 390, 768, dan 1280 px.
- [x] Browser regression Bedugul hero/kartu rekomendasi lulus; kartu Bedugul & Jatiluwih aktif, sedangkan Bedugul & Tanah Lot tetap planned/non-klik.
- [x] Browser smoke Ubud & Bedugul dan North Waterfall & Bedugul lulus setelah semua daftar terkait diseragamkan menjadi maksimal lima kartu.
- [x] Pemeriksaan JavaScript syntax, route/content references, dan local HTML asset references lulus.
- [x] GitHub Pages deployment run #7005 SUCCESS untuk commit `a622d59649039ab3ba5fe605f9bb89bcad22ac3e`.
- [!] Workflow validasi repository #7117 gagal hanya pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none`. Seluruh smoke test One Day Tour terkait sudah lulus sebelum langkah rental tersebut.
- [ ] Web reader tidak dapat membuka URL publik secara langsung pada sesi ini; status live dikonfirmasi dari GitHub Pages deployment run, sedangkan layout diuji melalui browser smoke lokal di workflow.


## Sinkronisasi homepage One Day Tour — 2 Januari 2027

- [x] Akar masalah ditemukan pada `assets/js/views/home.js`: fallback manifest homepage sebelumnya hanya mendaftarkan tiga halaman (Bedugul, Lovina, Ubud & Bedugul), sehingga halaman statis baru tidak muncul meskipun file detailnya sudah live dan katalog One Day Tour sudah diperbarui.
- [x] Manifest homepage sekarang memuat kelima halaman detail yang benar-benar sudah dibuat, termasuk North Waterfall & Bedugul (`nort-waterfall-and-bedugul-tour.html`) dan Bedugul & Jatiluwih (`bedugul-and-jatiluwih-tour.html`).
- [x] Fallback tetap menampilkan halaman statis saat API CMS gagal; harga tetap "Harga segera tersedia" sampai ada rate Reguler kanonis, dan Wishlist tidak ditampilkan tanpa record produk published.
- [x] `scripts/homepage-layout-smoke.mjs` diperbarui untuk memverifikasi kelima halaman pada mode API normal dan saat API tidak tersedia.
- [ ] Menunggu hasil workflow validasi dan GitHub Pages deployment untuk commit perbaikan ini.
- Aturan publikasi berikutnya: setiap halaman One Day Tour baru yang sudah dibuat dan dipublikasikan wajib didaftarkan pada `pageManifest` homepage, selain diperbarui pada katalog, sitemap, dan inventaris. File HTML statis tidak dapat ditemukan otomatis oleh browser GitHub Pages tanpa manifest/indeks publik.


## Bedugul & Tanah Lot Tour — 2 Januari 2027

- [x] Membuat `bedugul-and-tanah-lot-tour.html` dengan struktur 12 section One Day Tour master.
- [x] Empat destinasi: Ulun Danu Beratan Temple, Handara Gate, Wanagiri Hidden Hills, dan Tanah Lot Temple.
- [x] Menyesuaikan pengantar, itinerary enam titik (penjemputan, empat destinasi, kembali), paket, FAQ, editorial summary, metadata SEO, dan TouristTrip schema. Nominal harga tidak direka; tetap dikonfirmasi.
- [x] Bagian “JELAJAHI LEBIH LANJUT / Pilihan One Day Tour lainnya” memuat lima tur terkait maksimal: Bedugul, Lovina, Ubud & Bedugul, North Waterfall & Bedugul, dan Bedugul & Jatiluwih.
- [x] Mengaktifkan kartu silang Bedugul & Tanah Lot dari halaman Bedugul, Ubud & Bedugul, North Waterfall & Bedugul, serta Bedugul & Jatiluwih.
- [x] Katalog One Day Tour (26 kartu), manifest homepage (6 halaman detail), sitemap, dan inventaris diperbarui.
- [x] Browser smoke khusus halaman baru ditambahkan untuk 320, 390, 768, dan 1280 px; homepage smoke diperluas untuk enam halaman, termasuk fallback saat API CMS tidak tersedia.
- [ ] Menunggu hasil validasi dan deployment GitHub Pages.


### Hasil validasi Bedugul & Tanah Lot — 2 Januari 2027

- [x] Browser smoke halaman Bedugul & Tanah Lot lulus pada workflow #7150 untuk viewport 320, 390, 768, dan 1280 px: 12 section master, empat destinasi, lima rekomendasi terkait (semuanya tautan aktif), enam titik itinerary, enam FAQ, dua paket, dan tanpa horizontal overflow.
- [x] Browser smoke homepage lulus setelah assertion fallback diperbarui untuk enam halaman. Manifest dan fallback menampilkan halaman Bedugul & Tanah Lot.
- [x] Regression browser Bedugul, Ubud & Bedugul, North Waterfall & Bedugul, dan Bedugul & Jatiluwih lulus; tautan silang Tanah Lot aktif.
- [x] Pemeriksaan JavaScript syntax, route/content references, local HTML asset references, dan SEO Monitor lulus.
- [!] Validasi repository #7150 berhenti pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none`. Semua tes One Day Tour baru dan homepage yang dijalankan sebelumnya lulus; kegagalan rental tidak berasal dari perubahan halaman ini.
- [ ] GitHub Pages deployment run #7038 masih pending; halaman belum dinyatakan live sampai deployment selesai.
\n\n## West Nusa Penida Tour — 2 Januari 2027\n\n- Halaman `west-nusa-penida-tour.html` dibuat dengan kerangka 12 section One Day Tour master dan shared navbar/footer.\n- Destinasi: Kelingking Beach, Angel Billabong, Broken Beach, dan Crystal Bay Beach.\n- Lima belas titik itinerary mengikuti jadwal pengguna dengan pengurangan 30 menit: 06.00 hingga estimasi tiba hotel 18.30.\n- Bagian “JELAJAHI LEBIH LANJUT” memuat East Nusa Penida Tour, West and East Nusa Penida Tour, West and South Nusa Penida Tour, dan Snorkeling and Nusa Penida Tour.\n- Kartu katalog West Nusa Penida diaktifkan menuju halaman detail; manifest homepage, sitemap, checklist, roadmap, dan handoff disinkronkan.\n- Browser smoke empat viewport ditambahkan; status live menunggu hasil workflow deployment.\n

## Status arsitektur master — 2 Januari 2027

- Master tunggal: `one-day-tour-template.html`.
- Renderer build: `scripts/build-one-day-tour-pages.mjs`.
- Halaman produk: 9 halaman; semuanya dirender ulang dari kerangka master saat deploy Pages.
- Smoke test renderer: `scripts/one-day-tour-master-smoke.mjs`.
- FAQ adalah subbagian Why Choose, bukan master atau section layout terpisah.


## Koreksi final arsitektur data — 2 Januari 2027

- Sembilan halaman produk bukan lagi sumber markup. Konten per produk disimpan pada `data/one-day-tours/*.json` bersama head/SEO dan isi konten 11 slot section.
- `one-day-tour-template.html` adalah satu-satunya pemilik markup kerangka `<main>` dan wrapper 11 section tingkat atas.
- `scripts/build-one-day-tour-pages.mjs` membaca sembilan JSON, mengisi slot konten pada master, lalu menghasilkan sembilan file HTML saat build/deploy.
- FAQ tetap menjadi subbagian dalam section Why Choose, sesuai desain yang sudah ada.
- Halaman HTML produk merupakan artefak hasil build dan tidak lagi disimpan sebagai salinan markup sumber di repository.


## Sinkronisasi katalog — 2 Januari 2027

- URL katalog kanonis: `https://baguskristiansianturi.github.io/bali-trans/bali-day-tours.html`.
- Judul publik: **Bali Day Tours**.
- Katalog dibuat otomatis oleh `scripts/build-one-day-tour-catalog.mjs` dari metadata `catalog` pada setiap `data/one-day-tours/*.json`.
- Jumlah kartu harus sama dengan jumlah data landing page; katalog aktif hanya menampilkan halaman produk yang memiliki file sumber dan tidak menambahkan rute placeholder.
- URL lama `full-day-tour-bali.html` dipertahankan sebagai pengalihan ke URL baru dan tidak lagi menjadi URL kanonis.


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


## Perubahan nama dan URL katalog — 2 Januari 2027

- Nama publik katalog diubah menjadi **Bali Day Tours**.
- SEO title: `Bali Day Tours – Private Full-Day Trips | Bali Trans`; H1: `Bali Day Tours`.
- Deskripsi pembuka berbahasa Inggris menjelaskan full-day sightseeing options, destinations, itineraries, durations, dan inclusions. Full-Day Tour serta One-Day Tour dipakai sebagai variasi istilah secara natural.
- URL kanonis: `bali-day-tours.html`. URL lama `bali-one-day-tour.html` dan script bernama `assets/js/bali-one-day-tour.js` dihapus; generator tidak lagi membuat file URL lama. Script katalog kini bernama `assets/js/bali-day-tours.js`. Jumlah sembilan halaman produk dan klasifikasi kategori tidak berubah.
- Master katalog: `bali-day-tours-template.html`; generator: `scripts/build-one-day-tour-catalog.mjs`.
- Deployment dan tes untuk perubahan ini menunggu verifikasi workflow dan URL publik.


### Verifikasi perubahan katalog Bali Day Tours — 2 Januari 2027

- [x] Build master produk dan generator katalog lulus; sembilan halaman produk dan tautan kartu tersinkron.
- [x] Smoke test katalog responsif/pencarian lulus pada viewport 320, 390, 768, dan 1280 px; kategori tetap Normal Trip, Long Trip, Combinations Trip, dan Trip Antar Pulau.
- [x] URL lama `bali-one-day-tour.html` dihasilkan sebagai redirect noindex menuju `bali-day-tours.html`.
- [x] GitHub Pages deployment run `53260202377` SUCCESS pada commit `fd2928fe1b7f4d619f47918fd3fed994b6ae74f9`.
- [x] SEO Monitor run `53260202360` SUCCESS.
- [!] Validasi repository run `53260202282` FAILURE hanya pada regression terpisah rental master desktop (`Run rental master shell and desktop sticky layout tests`: assertion date strip desktop visible). Build katalog, sinkronisasi, dan browser smoke katalog sebelumnya lulus; kegagalan tidak berasal dari katalog.


### Pembersihan URL katalog lama dan script — 2 Januari 2027

- File publik `bali-one-day-tour.html` dihapus; tidak ada redirect yang dibuat.
- Generator `scripts/build-one-day-tour-catalog.mjs` hanya menghasilkan `bali-day-tours.html`.
- Script katalog diganti menjadi `assets/js/bali-day-tours.js` dan direferensikan dari `bali-day-tours-template.html`; file `assets/js/bali-one-day-tour.js` dihapus.
- Smoke test memastikan URL dan script lama tidak ada setelah build.


## Pilihan tur terkait Ubud — 2 Januari 2027

- Bagian rekomendasi pada halaman Ubud and Bedugul Tour memuat sembilan kartu, termasuk **Ubud and Penglipuran Village Tour** sebagai kartu kesembilan.
- Kartu baru diklasifikasikan **Long Trip · Combination Trip**, memakai foto Desa Penglipuran karya Pwellesley (Wikimedia Commons, CC BY-SA 4.0).
- Kartu rekomendasi tidak menambah jumlah landing page One Day Tour pada inventaris; halaman detail Penglipuran belum dibuat dan kartu tetap non-interaktif sampai URL detail tersedia.


## 2 Januari 2027 — Nusa Dua and Ubud Tour

- [x] Menambahkan halaman turunan dari master tunggal One Day Tour dengan enam destinasi: Nusa Dua Beach, Waterblow, Air Terjun Tegenungan, Tegalalang Rice Terrace, Ubud Art Market, dan Royal Palace Ubud.
- [x] Itinerary dimulai dari penjemputan hotel pukul 07.00; jam singgah berikutnya merupakan estimasi.
- [x] Lima opsi tur kombinasi terkait ditampilkan sebagai kartu rekomendasi non-interaktif karena belum ada landing page detail yang terverifikasi.
- [x] Menyinkronkan generator detail/katalog, katalog Bali Day Tours, manifest homepage, sitemap, inventaris halaman (10 halaman), page ownership map, dan browser smoke.
- [ ] Menunggu source smoke, browser smoke, validasi penuh, dan deployment GitHub Pages.


### Verifikasi Nusa Dua and Ubud Tour — 2 Januari 2027

- [x] GitHub Pages deployment berhasil (run 53278945845); browser smoke halaman baru lulus pada 320, 390, 768, dan 1280px; tes katalog Bali Day Tours responsif dan pencarian juga lulus.
- [ ] Validasi repository menyeluruh masih berjalan pada regression homepage carousel dan tes berikutnya; status keseluruhan belum dinyatakan lulus.


## Konsolidasi master dan aset keluarga — 2 Januari 2027

- Master struktur tetap `one-day-tour-template.html`; jumlah record turunan yang terdaftar adalah 10, termasuk `bedugul-tour.html`.
- Semua sepuluh halaman turunan memakai satu stylesheet `assets/css/pages/one-day-tour.css`. `assets/css/pages/one-day-tour-master.css` sudah dihapus setelah seluruh aturan visualnya digabung berurutan ke stylesheet tunggal.
- Bedugul merupakan halaman turunan penuh. CSS itinerary, paket, Why Choose, FAQ, hero, dan komponen lain yang selector-nya memakai `.one-day-tour-page` berlaku untuk Bedugul dan semua halaman turunan, bukan aturan khusus Bedugul.
- Markup CTA paket WhatsApp sekarang menjadi bagian dari data `tour-packages`; generator dan preview tidak lagi melakukan transformasi DOM/HTML terpisah.
- Workflow deploy Pages #7489 berhasil untuk commit `958d018da3bb9e577c81b9daa53a57bda0ddb215`. Browser/source validation #7601 masih berjalan saat catatan ini diperbarui.
