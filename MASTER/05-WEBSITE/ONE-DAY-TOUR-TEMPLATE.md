# One Day Tour Template


> **Implementasi sinkronisasi master — 2 Januari 2027**
>
> `one-day-tour-template.html` adalah sumber markup/kerangka seluruh halaman detail One Day Tour. Setiap halaman turunan menyimpan data konten, metadata SEO, dan skrip spesifiknya pada `data/one-day-tours/*.json`. Saat validasi dan deployment, `scripts/build-one-day-tour-pages.mjs` merakit HTML statis dengan mengambil seluruh pembungkus section langsung dari master, lalu memasukkan konten tiap halaman. Ini adalah proses build-time di GitHub Actions, bukan runtime generator/browser renderer.
>
> Perubahan pada urutan section, elemen pembungkus, atribut aksesibilitas, atau struktur section di master otomatis diterapkan ke seluruh turunan pada publikasi berikutnya. Isi konten yang memang berbeda (destinasi, itinerary, harga, FAQ, review, rekomendasi, editorial), metadata SEO, serta skrip khusus halaman tetap berasal dari data halaman. Seluruh turunan wajib melewati `scripts/one-day-tour-page-sync-smoke.mjs`; pemeriksaan membandingkan urutan dan markup pembungkus section dengan master serta memastikan isi halaman sesuai data. Jumlah halaman dibaca dinamis dari berkas JSON, bukan angka tetap.
>
> Halaman hasil rakitan disajikan sebagai HTML statis di GitHub Pages. Tidak ada JavaScript runtime untuk mengambil atau merender template master. Jika proses build atau pemeriksaan sinkronisasi gagal, deployment dibatalkan.

**Nama template:** One Day Tour Template  
**Identitas teknis:** `one-day-tour-template`  
**Halaman master/struktur:** `one-day-tour-template.html` (sumber acuan keluarga One Day Tour)  
**Halaman master/preview:** `one-day-tour-template.html` (demo visual terisi dengan data ilustrasi dan Lorem Ipsum, bukan halaman produk aktif)  
**Status:** MASTER TUNGGAL ONE DAY TOUR — seluruh halaman produk wajib mengikuti struktur dan stylesheet bersama  
**Ruang lingkup:** seluruh halaman dari navbar bersama sampai footer bersama.

## 1. Prinsip sumber tunggal

`one-day-tour-template.html` adalah master visual dan struktur keluarga halaman **One Day Tour**. Semua file produk, termasuk `bedugul-tour.html`, adalah halaman turunan yang mengikuti master; tidak ada halaman produk yang menjadi sumber master. Tidak dibuat salinan navbar, footer, CSS global, atau JavaScript global.

- **Navbar dan seluruh navigasi global** tetap dirender oleh `assets/js/global-shell.js` dan ditata oleh `assets/css/global-shell.css`.
- **Footer global** tetap dirender oleh `assets/js/global-shell.js` dan ditata oleh `assets/css/global-shell.css`.
- **Master container dan geometri hero bersama** mengikuti `MASTER/02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md`.
- **Kerangka visual bersama** memakai komponen kelas One Day Tour yang sama pada semua halaman tur. Seluruh layout, komponen, dan aturan visual keluarga berada dalam satu stylesheet: `assets/css/pages/one-day-tour.css`. Tidak ada stylesheet override kedua. Tidak ada stylesheet, komponen, atau halaman Bedugul yang menjadi sumber master.
- Identitas template ditandai pada elemen `main` melalui `data-template-name="One Day Tour Template"` dan `data-template-id="one-day-tour-template"`. Bagian konten memiliki penanda `data-template-section` agar dapat dikenali secara konsisten.

Template tidak boleh menyalin markup navbar/footer ke halaman tur baru. Perubahan pada komponen global hanya dilakukan pada sumber globalnya.

## 2. Peta komponen dari navbar sampai footer

| Urutan | Nama komponen template | Nama teknis / penanda | Peran desain |
|---:|---|---|---|
| 01 | **Global Navbar & Navigation** | `global-shell.js` · `global-shell.css` | Header utama, navigasi kategori, menu, pencarian, bahasa/mata uang, akun, dan interaksi global. |
| 02 | **One Day Tour Hero** | `data-template-section="hero"` · `.bt-hero.one-day-tour-hero` | Pembuka halaman: breadcrumb, label perjalanan, H1, deskripsi, CTA, gambar latar, dan kredit foto. **Desain/konfigurasi hero akan dibahas dan dimodifikasi pada tahap terpisah; jangan menganggap bentuk sekarang sebagai desain hero final.** |
| 03 | **Tour Highlights** | `tour-highlights` · `.tour-benefits` | Deretan ringkasan manfaat/keunggulan utama perjalanan. |
| 04 | **Tour Overview** | `tour-overview` · `.tour-description-section` | Pengantar dan gambaran umum pengalaman tur, dengan teks dan media pendamping. |
| 05 | **Featured Destinations** | `featured-destinations` · `.tour-places-section` | Kartu tempat yang dikunjungi dalam rute tur. |
| 06 | **Tour Itinerary** | `tour-itinerary` · `.tour-itinerary-section` | Urutan agenda, waktu, pin peta dan garis penghubung, deskripsi singkat, catatan, serta panel informasi perjalanan. |
| 07 | **Tour Packages & Pricing** | `tour-packages` · `#tour-pricing` | Pilihan paket, harga, unit harga, rincian termasuk/tidak termasuk, dan CTA pemesanan. |
| 08 | **Why Choose This Tour** | `why-choose-this-tour` · `.tour-why-faq-section` | Alasan utama memilih perjalanan, disusun sebagai poin-poin yang mudah dipindai. |
| 09 | **Frequently Asked Questions** | `frequently-asked-questions` · `.tour-faq-panel` | Pertanyaan dan jawaban untuk membantu keputusan pelanggan. Bagian ini berada di dalam kelompok Why Choose pada struktur saat ini. |
| 10 | **Customer Reviews** | `customer-reviews` · `.tour-reviews-section` | Ulasan pelanggan, identitas penulis, kutipan, dan kontrol carousel/slider bila tersedia. Konten ulasan wajib berasal dari data yang sah; jangan membuat testimoni baru. |
| 11 | **Closing CTA** | `closing-cta` · `.tour-final-cta` | Ajakan tindakan penutup sebelum rekomendasi tur lain. |
| 12 | **Related One Day Tours** | `related-one-day-tours` · `.tour-related-section` | Rekomendasi halaman One Day Tour lain yang relevan. |
| 13 | **Editorial Summary** | `editorial-summary` · `.bedugul-editorial-description` | Konten editorial panjang untuk melengkapi konteks dan informasi tur; ditempatkan setelah rekomendasi dan tepat sebelum footer global. |
| 14 | **Global Footer** | `global-shell.js` · `global-shell.css` | Footer situs bersama; bukan bagian lokal yang disalin atau dibangun ulang oleh template. |

## 3. Struktur urutan halaman

```text
GLOBAL NAVBAR & NAVIGATION
  └─ One Day Tour Hero [akan dirancang ulang]
TOUR HIGHLIGHTS
TOUR OVERVIEW
FEATURED DESTINATIONS
TOUR ITINERARY
TOUR PACKAGES & PRICING
WHY CHOOSE THIS TOUR
  └─ FREQUENTLY ASKED QUESTIONS
CUSTOMER REVIEWS
CLOSING CTA
RELATED ONE DAY TOURS
EDITORIAL SUMMARY
GLOBAL FOOTER
```

Urutan di atas merupakan susunan master saat ini. Jangan memindahkan, menghapus, atau menggabungkan bagian tanpa keputusan desain tersendiri.

## 4. Kepemilikan file dan jalur bersama

| Area | Sumber | Aturan |
|---|---|---|
| Navbar, navigasi, menu, pencarian, locale, akun | `assets/js/global-shell.js` | Satu sumber global untuk semua halaman yang menggunakan shell. |
| Gaya navbar, footer, container, dan geometri hero bersama | `assets/css/global-shell.css` | Jangan ditimpa dengan CSS halaman One Day Tour. |
| Referensi desain dan struktur | `one-day-tour-template.html` | Satu-satunya master struktur dan desain; semua halaman produk termasuk Bedugul wajib mengikuti master ini. |\n| Halaman master/preview | `one-day-tour-template.html` | Berisi instruksi penggunaan, slot judul/deskripsi, tiga contoh slot destinasi, contoh itinerary, slot paket, FAQ, CTA, ulasan, dan editorial. Tidak boleh berisi harga, destinasi, testimoni, atau CTA Bedugul yang dianggap data master. |
| Gaya komponen konten One Day Tour | `assets/css/pages/one-day-tour.css` | Satu stylesheet keluarga untuk master dan seluruh halaman turunan; tidak dimiliki oleh halaman produk tertentu. |
| Review Bedugul | `assets/js/pages/bedugul-reviews.js` | Integrasi khusus Bedugul saat ini; jangan disalin mentah ke halaman tur lain. |
| Data/live rendering Bedugul | `assets/js/pages/bedugul-live.js` | Integrasi khusus Bedugul saat ini; pemakaian ulang harus melalui kontrak data/adapter, bukan salin-tempel. |
| Bahasa dan mata uang | `assets/js/locale.js` | Tetap mengikuti mekanisme bersama yang sudah ada. |

## 5. Aturan pemakaian untuk halaman One Day Tour berikutnya

1. Satu keluarga halaman memakai satu susunan desain master. Halaman baru mengisi data dan konfigurasi, bukan membuat ulang layout.
2. Data per halaman—judul, label, deskripsi, gambar, destinasi, itinerary, harga, inklusi, FAQ, ulasan, CTA, rekomendasi, dan editorial—harus dipisahkan dari struktur presentasi sejauh didukung arsitektur saat implementasi.
3. Jumlah kartu, agenda, pilihan harga, FAQ, dan rekomendasi mengikuti data aktual tiap tur; jangan mengunci jumlah contoh Bedugul sebagai aturan universal.
4. Jangan menyalin integrasi JS Bedugul yang spesifik untuk semua halaman. Audit fungsi dan sumber data terlebih dahulu, lalu buat adapter bersama hanya bila memang diperlukan.
5. Jangan membuat navbar atau footer lokal, dan jangan membuat ulang selector geometri global.
6. Pertahankan semantik heading, aksesibilitas, tautan yang benar-benar tersedia, serta responsivitas yang telah ada.
7. `bedugul-tour.html` tetap menjadi URL publik produk Bedugul; halaman tersebut tidak pernah menjadi sumber template.

## 6. Aturan isi halaman master/preview\n\nHalaman `one-day-tour-template.html` adalah halaman kerja untuk menunjukkan cara mengisi desain, bukan halaman tur sungguhan. Semua teks dalam tanda kurung siku adalah placeholder yang wajib diganti saat membuat halaman tur baru.\n\n- Hero: kategori/label, judul tur, deskripsi pendek, gambar, dan CTA yang dapat dikonfigurasi. Desain hero masih menunggu perancangan ulang.\n- Overview: judul pengantar dan 2–3 paragraf penjelasan pengalaman.\n- Destinasi: kartu bernomor Destinasi 01, 02, 03 dengan nama, foto, alt text, short description, dan label. Jumlah kartu mengikuti rute aktual.\n- Itinerary: waktu, nama agenda/destinasi, deskripsi kegiatan, dan catatan estimasi. Jumlah agenda tidak dikunci.\n- Paket: nama, deskripsi, basis harga, harga, termasuk/tidak termasuk, dan CTA. Nilai contoh tidak boleh dianggap harga jual.\n- Alasan memilih, FAQ, ulasan terverifikasi, CTA penutup, rekomendasi tur, dan editorial diisi berdasarkan fakta paket yang sebenarnya.\n- Jangan gunakan konten, harga, foto, tautan booking, atau testimoni Bedugul sebagai default template.\n\n## 7. Batas tahap pekerjaan

**Selesai pada tahap pembentukan master ini:**
- Penamaan resmi struktur sebagai **One Day Tour Template**.
- Pemetaan komponen dari navbar sampai footer.
- Penetapan jalur global navbar/footer agar tetap memakai shared shell.
- Penanda teknis template dan setiap bagian pada markup halaman sumber.
- Dokumentasi kepemilikan file dan aturan penggunaan ulang.

**Belum dikerjakan dan sengaja ditunda:**
- Desain ulang dan konfigurasi khusus One Day Tour Hero.
- Pemisahan seluruh konten Bedugul menjadi data konfigurasi/CMS dan integrasi renderer lintas produk.
- Pembuatan halaman tur lain dari template.
- Persetujuan final desain setelah pemeriksaan visual lintas breakpoint.

Jangan menandai template sebagai standar final/approved sampai desain hero, struktur, responsivitas, dan pemakaian ulang divalidasi serta disetujui.


## Koreksi kesamaan layout — 1 Januari 2027

Halaman `one-day-tour-template.html` wajib mempertahankan struktur DOM, class layout, urutan section, wrapper, dan komponen responsif yang ditetapkan oleh `one-day-tour-template.html`. Yang diganti hanya konten spesifik produk menjadi placeholder, bukan struktur atau layout. Struktur hero (termasuk background dan CTA), panel informasi itinerary, kartu destinasi, paket, why/FAQ, carousel ulasan, CTA penutup, lima kartu terkait, dan editorial harus tetap mengikuti master. Script khusus halaman produk tidak dimuat pada master.


## 1 Januari 2027 — mengubah One Day Tour Template menjadi demo visual terisi
- [x] Mengganti placeholder dokumentasi dengan contoh konten visual: Ubud Cultural Discovery, subjudul, tiga destinasi contoh, itinerary berjam, highlight, FAQ, CTA, dan lima kartu rekomendasi.
- [x] Mengisi dua kartu paket demo: Standard Package Rp750.000/mobil dan Premium Package Rp1.050.000/orang; angka dan rincian adalah data ilustrasi, bukan penawaran aktif.
- [x] Menggunakan Lorem Ipsum untuk deskripsi editorial dan deskripsi contoh, serta foto ilustrasi eksternal yang sesuai untuk menguji komposisi visual.
- [x] Bagian ulasan tetap mempertahankan struktur carousel master tetapi seluruh kartu dan catatan diberi label demo; tidak menampilkan testimoni pelanggan palsu.
- [x] CTA demo diarahkan ke bagian paket; halaman tidak mengirim pengguna ke proses booking aktif.
- [x] Halaman produk `bedugul-tour.html` tidak menjadi sumber master. Struktur bersama ditentukan oleh `one-day-tour-template.html`.
- [ ] Menunggu workflow validasi, deployment GitHub Pages, dan pemeriksaan tampilan aktual desktop/tablet/mobile.


## 1 Januari 2027 — kartu destinasi One Day Tour menjadi enam
- [x] Section destinasi pada `one-day-tour-template.html` kini menampilkan enam kartu contoh dalam grid responsif.
- [x] Judul section diperjelas menjadi “Tempat yang dikunjungi di Ubud”; nama destinasi dan deskripsi tetap data dummy/Lorem Ipsum untuk pratinjau visual.
- [x] Struktur section dan kelas kartu mengikuti `one-day-tour-template.html`; halaman Bedugul adalah turunan dan tidak menjadi acuan.
- [ ] Menunggu validasi dan deployment GitHub Pages.


## 1 Januari 2027 — palet editorial khusus One Day Tour preview
- [x] Menambahkan stylesheet khusus `assets/css/pages/one-day-tour-template.css`, dimuat setelah stylesheet visual Bedugul.
- [x] Judul konten non-hero memakai hitam pekat `#000`; deskripsi, short description, label, dan teks pendukung memakai hitam 80% (`rgba(0,0,0,.8)`).
- [x] Warna teks, CTA, dan overlay pada hero dipertahankan; CTA penutup bergambar juga tidak diubah.
- [x] Aturan dibatasi ke `data-template-id="one-day-tour-template"`, sehingga aturan tersebut hanya berlaku pada keluarga One Day Tour melalui stylesheet bersama.
- [x] Audit aset: tidak ada inline script atau script halaman lama; `locale.js` dan `global-shell.js` tetap diperlukan untuk locale serta navbar/footer bersama. Font Awesome dipakai oleh ikon halaman; Inter dipakai konten dan Manrope dipakai shared shell, sehingga seluruh dependensi aktif dipertahankan.
- [ ] Menunggu validasi browser desktop/tablet/mobile dan GitHub Pages deploy.

## Pedoman editorial dan batas panjang konten per komponen

Batas berikut menjadi standar penulisan saat mengisi template. Tujuannya menjaga pesan tetap jelas, proporsional dengan ruang visual, dan konsisten pada desktop maupun mobile. Jumlah kata adalah batas editorial, bukan target yang harus selalu dipenuhi; gunakan kalimat lebih pendek bila pesan sudah lengkap. Hitung kata berdasarkan pemisahan spasi. Nama, harga, jam, dan label data tidak perlu dipaksakan menjadi kalimat.

| Komponen / area | Elemen | Pedoman panjang |
|---|---|---:|
| Hero | Eyebrow/kategori | 2–4 kata |
| Hero | Judul utama | 5–9 kata; utamakan maksimal 2 baris desktop dan 3 baris mobile |
| Hero | Subjudul/deskripsi singkat | 10–18 kata |
| Hero | Label CTA | 2–4 kata |
| Highlights | Judul keunggulan | 2–5 kata |
| Highlights | Deskripsi tiap keunggulan | 8–14 kata; satu kalimat |
| Pengantar Perjalanan / Overview | Eyebrow | 2–4 kata |
| Pengantar Perjalanan / Overview | Judul | 5–9 kata |
| Pengantar Perjalanan / Overview | Paragraf pertama | 15–25 kata |
| Pengantar Perjalanan / Overview | Paragraf kedua | 12–20 kata |
| Pengantar Perjalanan / Overview | Paragraf ketiga (opsional) | 12–20 kata |
| Pengantar Perjalanan / Overview | Total isi | Maksimal 65 kata; idealnya 2–3 paragraf pendek |
| Featured Destinations | Eyebrow | 2–4 kata |
| Featured Destinations | Judul section | 4–9 kata |
| Featured Destinations | Pengantar section | 8–16 kata |
| Kartu destinasi | Nama destinasi | 2–5 kata |
| Kartu destinasi | Short description | 8–16 kata; maksimal 2 kalimat pendek |
| Kartu destinasi | Label kecil | 2–4 kata |
| Itinerary | Nama agenda | 2–6 kata |
| Itinerary | Deskripsi agenda | 10–20 kata |
| Itinerary | Catatan tambahan | 6–14 kata |
| Paket & Harga | Nama paket | 1–4 kata |
| Paket & Harga | Deskripsi paket | 8–18 kata |
| Paket & Harga | Nama benefit/inklusi | 2–6 kata per butir |
| Why Choose This Tour | Judul section | 3–8 kata |
| Why Choose This Tour | Judul alasan | 2–5 kata |
| Why Choose This Tour | Deskripsi alasan | 10–18 kata |
| FAQ | Pertanyaan | 5–12 kata |
| FAQ | Jawaban | 20–45 kata; jawab langsung sebelum penjelasan |
| Customer Reviews | Kutipan | 15–35 kata; hanya dari ulasan pelanggan yang benar-benar ada dan diizinkan |
| Closing CTA | Eyebrow | 2–4 kata |
| Closing CTA | Judul | 4–9 kata |
| Closing CTA | Deskripsi | 10–20 kata |
| Closing CTA | Label tombol | 2–4 kata |
| Related Tour | Nama tur | 2–5 kata |
| Related Tour | Deskripsi kartu | 8–16 kata |
| Editorial Summary | Judul | 5–10 kata |
| Editorial Summary | Paragraf | 35–60 kata per paragraf; pecah menjadi beberapa paragraf dengan satu gagasan utama per paragraf |

### Aturan penulisan yang wajib diikuti

1. Tulis berdasarkan fungsi dan ruang komponen, bukan sekadar mengisi semua slot. Jangan menambahkan kata hanya untuk mencapai batas minimum.
2. Utamakan satu gagasan utama per paragraf. Hindari mengulang informasi yang sudah disampaikan pada hero, highlights, kartu destinasi, atau itinerary.
3. Short description harus benar-benar singkat dan mudah dipindai; jangan mengubahnya menjadi paragraf editorial.
4. Judul harus spesifik pada pengalaman/rute, mudah dipahami, dan tidak dijejali kata kunci.
5. Jika judul melewati batas dan membungkus terlalu banyak baris, ringkas redaksinya sebelum mengecilkan ukuran font atau mengubah layout.
6. Pertahankan jumlah paragraf sesuai desain. Pada Overview, gunakan dua paragraf bila sudah cukup; paragraf ketiga bersifat opsional.
7. Pada mobile, periksa ulang tinggi teks, ritme antarparagraf, dan keseimbangan dengan gambar. Batas kata adalah panduan awal; hasil visual responsif tetap menjadi pemeriksaan akhir.
8. Informasi faktual seperti durasi, fasilitas, harga, jam, jarak, dan klaim layanan harus diverifikasi. Batas kata tidak membenarkan pemotongan konteks yang dapat menyesatkan.
9. Jangan membuat testimoni, rating, klaim pelanggan, atau fakta operasional fiktif demi mengisi ruang desain. Gunakan status demo yang jelas bila sedang membuat pratinjau.
10. Untuk bahasa selain Indonesia, pertahankan panjang visual yang sebanding; jumlah kata antarbahasa tidak harus sama persis karena panjang kata dan struktur kalimat berbeda.

### Contoh penerapan pada blok Pengantar Perjalanan

- Eyebrow: PENGANTAR PERJALANAN (2 kata).
- Judul: A Day of Culture, Nature & Discovery (judul ringkas; simbol ampersand diperlakukan sebagai pemisah visual).
- Paragraf pertama: 15–25 kata untuk memperkenalkan pengalaman inti.
- Paragraf kedua: 12–20 kata untuk menjelaskan nilai atau karakter perjalanan.
- Paragraf ketiga: opsional, 12–20 kata untuk konteks tambahan yang belum disampaikan.
- Maksimum keseluruhan isi: 65 kata, tidak termasuk eyebrow dan judul.


## Koreksi arsitektur master — 1 Januari 2027

- `one-day-tour-template.html` adalah sumber master; `bedugul-tour.html` adalah halaman turunan/produk yang wajib mengikuti kerangka master.
- Perubahan visual bersama tidak boleh dibatasi dengan selector khusus `data-template-id="one-day-tour-template"`. Gunakan satu stylesheet keluarga `assets/css/pages/one-day-tour.css` agar aturan master diterapkan ke preview dan seluruh halaman turunan.
- `bedugul-tour.html` tetap mempertahankan konten produk, metadata SEO, booking CTA, ulasan, itinerary, harga, dan data destinasi. Yang diwariskan adalah kerangka dan aturan desain, bukan konten demo Ubud.
- Urutan 12 section utama pada template dan Bedugul harus tetap sejalan. Setiap penambahan/pengubahan section pada master wajib direkonsiliasi ke halaman turunan dan diuji agar tidak ada halaman tertinggal.
- Implementasi statis saat ini menggunakan HTML halaman terpisah; shared stylesheet menjamin perubahan desain/CSS bersama langsung berlaku pada kedua halaman. Propagasi perubahan markup/struktur otomatis lintas halaman masih memerlukan tahap refactor ke shared partial/build renderer dan tidak boleh diklaim otomatis sebelum mekanisme itu tersedia.


## Implementasi turunan: Lovina Tour — 1 Januari 2027

- Halaman baru: `bali-lovina-tour.html`, dibuat dari salinan struktur `one-day-tour-template.html` dan mempertahankan 12 penanda section master.
- Lima destinasi sesuai brief: Pantai Lovina, Air Terjun Banyumala, Wanagiri Hidden Hills, Handara Gate, dan Ulun Danu Beratan Temple.
- Memakai stylesheet keluarga tunggal `one-day-tour.css` dan dependensi bersama `global-shell.css`, `locale.js`, dan `global-shell.js`.
- Konten itinerary, foto ilustrasi, dan harga diisi sebagai draft awal. Harga diberi penanda ilustrasi dan bukan penawaran final; review tidak direkayasa dan ditandai belum tersedia.
- CTA hanya menuju anchor paket/itinerary, bukan alur booking aktif.
- Kartu Lovina pada `full-day-tour-bali.html` kini membuka halaman detail baru; URL ditambahkan ke `sitemap.xml`.
- Sebelum dianggap siap produksi, verifikasi harga/fasilitas final, lisensi/kecocokan foto, durasi dan urutan rute, serta uji browser dan deployment.

- Status rilis halaman Lovina: GitHub Pages deployment sukses (run 53168308992, commit `bb4ad9697ab1b95949cb6465ff4703008574275d`). Pemeriksaan sintaks, route, aset lokal, dan Bedugul hero browser test lulus; repository validation masih berlangsung pada smoke test rental. Browser visual inspection halaman Lovina belum terkonfirmasi.


## 1 Januari 2027 — audit konsistensi Bedugul terhadap One Day Tour master

- [x] Audit perbandingan langsung antara master `one-day-tour-template.html` dan halaman turunan Bedugul serta Lovina: ketiganya memakai 12 penanda section yang sama, urutan section, wrapper utama, class layout, FAQ accordion, panel itinerary, paket, carousel ulasan, CTA penutup, rekomendasi tur, dan editorial summary.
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

- [x] Membuat `ubud-and-bedugul-tour.html` langsung dari `one-day-tour-template.html`, mempertahankan 12 penanda section, shared shell, CSS keluarga bersama, urutan komponen, FAQ accordion, itinerary timeline, panel informasi, dua kartu paket, carousel review demo, CTA, related tours, dan editorial summary.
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


## Inventaris halaman produk One Day Tour

Daftar terpusat seluruh halaman produk yang sudah dibuat dipelihara pada [`ONE-DAY-TOUR-INVENTORY.md`](./ONE-DAY-TOUR-INVENTORY.md). Gunakan inventaris tersebut untuk menghitung dan menyajikan daftar halaman; jangan menghitung file template/preview ini atau halaman katalog sebagai halaman produk. Setiap halaman turunan baru wajib didaftarkan setelah file detail benar-benar dibuat, beserta URL dan status aktualnya.


## Penegasan kepemilikan master — 2 Januari 2027

- `one-day-tour-template.html` adalah satu-satunya master keluarga One Day Tour.
- `bedugul-tour.html` hanya halaman produk turunan, setara dengan sembilan halaman One Day Tour lainnya.
- Layout keluarga dimiliki `assets/css/pages/one-day-tour.css`; tidak ada file CSS dengan identitas Bedugul yang menjadi dependensi bersama.
- Perubahan master tidak boleh memerlukan penyalinan perubahan manual ke halaman produk. Mekanisme propagasi otomatis lintas halaman masih harus diselesaikan dan diuji sebelum arsitektur dinyatakan tuntas.


## 2 Januari 2027 — satu master dijalankan pada proses build

- `one-day-tour-template.html` menjadi satu-satunya pemilik kerangka `<main>` dan wrapper 11 section tingkat atas.
- `scripts/build-one-day-tour-pages.mjs` mengambil isi konten section dari sepuluh record produk, lalu membangun ulang seluruh `<main>` menggunakan kerangka master. FAQ tetap berada di dalam section Why Choose sesuai struktur desain saat ini.
- Workflow GitHub Pages menjalankan renderer sebelum artefak situs diunggah, sehingga perubahan wrapper/urutan/atribut pada master diterapkan pada seluruh halaman produk dalam setiap deployment.
- File produk mempertahankan head/SEO dan konten masing-masing; bagian dalam section adalah slot konten produk, bukan sumber wrapper section keluarga.
- Smoke test `scripts/one-day-tour-master-smoke.mjs` memeriksa 11 slot master dan hasil render sepuluh halaman.
- Catatan batasan: isi komponen di dalam slot masih berupa markup konten per produk. Pemisahan setiap kartu/field menjadi JSON terstruktur adalah tahap lanjutan; jangan menyebutnya sudah menjadi CMS data murni.


## Koreksi final arsitektur data — 2 Januari 2027

- Sembilan halaman produk bukan lagi sumber markup. Konten per produk disimpan pada `data/one-day-tours/*.json` bersama head/SEO dan isi konten 11 slot section.
- `one-day-tour-template.html` adalah satu-satunya pemilik markup kerangka `<main>` dan wrapper 11 section tingkat atas.
- `scripts/build-one-day-tour-pages.mjs` membaca sepuluh JSON, mengisi slot konten pada master, lalu menghasilkan sepuluh file HTML saat build/deploy.
- FAQ tetap menjadi subbagian dalam section Why Choose, sesuai desain yang sudah ada.
- Halaman HTML produk merupakan artefak hasil build dan tidak lagi disimpan sebagai salinan markup sumber di repository.


## Katalog One Day Tour — aturan aktif 2 Januari 2027

- URL katalog aktif hanya `bali-one-day-tour.html`; route lama `full-day-tour-bali.html` dihapus.
- Klasifikasi Rute utama/Normal Trip, Perjalanan lebih jauh, Kombinasi destinasi, dan Nusa Penida bersifat paten; jangan ubah tanpa instruksi pemilik.
- Filter kawasan tidak digunakan. Pencarian nama tour/destinasi tetap tersedia. Copy pengantar singkat; uraian editorial SEO di atas footer maksimal 200 kata.
- Status publish/unpublish CMS belum dianggap terintegrasi ke katalog statis dan sitemap sampai alur dashboard-ke-publik teruji.


## Pemulihan preview master — 2 Januari 2027

- File `one-day-tour-template.html` tetap menjadi satu-satunya sumber markup master dengan 11 slot konten. Slot tersebut sengaja kosong di HTML sumber agar generator halaman produk dapat mengisinya.
- Agar URL master tetap dapat dipakai untuk review visual, halaman master memuat `assets/js/pages/one-day-tour-template-preview.js` yang mengisi slot dari `data/one-day-tour-template-preview.json`.
- Data preview memakai contoh **Ubud Cultural Discovery** yang dipulihkan dari versi master demo terisi dalam riwayat Git. Semua harga/konten contoh hanya ilustrasi; bukan produk aktif atau penawaran.
- Renderer dibatasi pada halaman dengan `data-template-id="one-day-tour-template"`. Script preview tidak dimasukkan ke `head` atau `tail` halaman turunan, sehingga konten produk dan hasil generator tidak terpengaruh.
- Kontrak 11 slot master tidak berubah. `scripts/one-day-tour-template-preview-smoke.mjs` memastikan setiap slot memiliki konten demo dan renderer dimuat pada halaman master.


## Konsolidasi master dan stylesheet — 2 Januari 2027

- `one-day-tour-template.html` adalah satu-satunya master struktur untuk seluruh keluarga One Day Tour. Bedugul adalah halaman turunan penuh, setara dengan halaman turunan lainnya; bukan pengecualian dan bukan master alternatif.
- Semua halaman turunan, termasuk `bedugul-tour.html`, menggunakan satu stylesheet keluarga: `assets/css/pages/one-day-tour.css`. File override `one-day-tour-master.css` dihapus setelah seluruh aturannya digabungkan secara berurutan ke stylesheet tunggal agar urutan cascade dan hasil visual tetap sama.
- Aturan itinerary, paket, Why Choose, dan FAQ adalah aturan bersama keluarga One Day Tour. Komentar/penamaan tidak boleh menyebut Bedugul sebagai pemilik aturan visual bersama.
- CTA paket WhatsApp kini disimpan dalam data section `tour-packages`. Generator dan preview tidak lagi menulis ulang markup CTA melalui JavaScript; keduanya merender markup data yang sama.
- `one-day-tour-template-preview.js` tetap diperlukan hanya untuk memuat data preview ke 11 slot master. `locale.js` dan `global-shell.js` tetap menjadi dependensi global. Script review/live Bedugul tetap khusus fungsi produk Bedugul dan tidak dimuat oleh master atau halaman tur lain.
- Perubahan CSS bersama wajib mempertahankan urutan section, nilai style, breakpoint, dan tampilan semua turunan. Uji kesamaan master/data/generated HTML dan jalankan workflow GitHub Pages sebelum menyatakan selesai.


## 2 Januari 2027 — kontrak komponen internal dan pemeriksaan turunan

Setiap halaman turunan wajib menggunakan struktur komponen bersama yang sama di dalam 11 slot master. Data boleh mengubah jumlah item dan isi teks/foto, tetapi tidak boleh menghilangkan wrapper komponen, kontrol, atau struktur layout yang menjadi bagian master. Catatan itinerary harus berada di section Tour Itinerary, bukan Featured Destinations. Bagian ulasan tanpa review terverifikasi memakai empty state pada struktur review bersama; jangan membuat testimoni/rating ilustrasi pada halaman produk. Smoke test memeriksa komponen internal, bukan hanya jumlah dan urutan section tingkat atas.


## Verifikasi komponen turunan — 2 Januari 2027

Source smoke dan browser smoke keluarga One Day Tour lulus pada commit `f75e5db0dd3f504e89cab0eb91cbd91c9b1f3e7c`. Seluruh 10 halaman dibangun ulang dari master saat deployment GitHub Pages run 7494. Regression khusus One Day Tour yang dijalankan pada workflow validasi run 7606 lulus untuk seluruh sembilan halaman yang memiliki browser smoke terpisah; validasi penuh repository masih berjalan. Pemeriksaan visual manual langsung pada URL publik belum dikonfirmasi.


## 2 Januari 2027 — pemulihan markup tautan kartu tur terkait

- Master preview mengembalikan elemen CTA kartu tur terkait ke markup `<em>` dan label `Lihat pilihan tour`, sama seperti markup halaman turunan. Tidak ada perubahan CSS, desain, isi kartu, atau struktur section.


## Penyederhanaan implementasi — 2 Januari 2027

- `one-day-tour-template.html` memuat HTML contoh secara langsung dan dapat dibuka tanpa JavaScript renderer khusus.
- Halaman turunan adalah file HTML statis; struktur halaman tidak dibuat ulang saat deployment. Semua halaman keluarga memuat `assets/css/pages/one-day-tour.css` dan shell global yang sama.
- Generator halaman, runtime preview master, serta smoke test khusus preview dihapus. Workflow validasi memeriksa master statis dan menjalankan tes halaman/katalog yang relevan.
