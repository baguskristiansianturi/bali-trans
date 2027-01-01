# One Day Tour Template

**Nama template:** One Day Tour Template  
**Identitas teknis:** `one-day-tour-template`  
**Halaman sumber desain:** `bedugul-tour.html` (referensi visual)  
**Halaman master/preview:** `one-day-tour-template.html` (demo visual terisi dengan data ilustrasi dan Lorem Ipsum, bukan halaman produk aktif)  
**Status:** DEMO VISUAL TERISI — MENUNGGU VALIDASI VISUAL DAN PERSETUJUAN  
**Ruang lingkup:** seluruh halaman dari navbar bersama sampai footer bersama.

## 1. Prinsip sumber tunggal

Template ini mengambil struktur dan desain halaman `bedugul-tour.html` sebagai acuan keluarga halaman **One Day Tour**. Tidak dibuat salinan navbar, footer, CSS global, atau JavaScript global.

- **Navbar dan seluruh navigasi global** tetap dirender oleh `assets/js/global-shell.js` dan ditata oleh `assets/css/global-shell.css`.
- **Footer global** tetap dirender oleh `assets/js/global-shell.js` dan ditata oleh `assets/css/global-shell.css`.
- **Master container dan geometri hero bersama** mengikuti `MASTER/02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md`.
- **Desain dan susunan konten One Day Tour** saat ini bersumber dari `bedugul-tour.html` dengan stylesheet `assets/css/pages/bedugul-tour.css`.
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
| Referensi desain dan struktur | `bedugul-tour.html` | Hanya menjadi acuan visual/struktur; konten Bedugul tidak disalin sebagai isi template. |\n| Halaman master/preview | `one-day-tour-template.html` | Berisi instruksi penggunaan, slot judul/deskripsi, tiga contoh slot destinasi, contoh itinerary, slot paket, FAQ, CTA, ulasan, dan editorial. Tidak boleh berisi harga, destinasi, testimoni, atau CTA Bedugul yang dianggap data master. |
| Gaya komponen konten One Day Tour | `assets/css/pages/bedugul-tour.css` | Saat ini dimiliki halaman Bedugul; ekstraksi ke stylesheet keluarga baru hanya dilakukan setelah audit pemakai dan validasi tanpa duplikasi. |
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
7. `bedugul-tour.html` tetap menjadi URL publik Bedugul dan contoh sumber template; pembuatan template tidak mengubah URL atau konten halaman tersebut.

## 6. Aturan isi halaman master/preview\n\nHalaman `one-day-tour-template.html` adalah halaman kerja untuk menunjukkan cara mengisi desain, bukan halaman tur sungguhan. Semua teks dalam tanda kurung siku adalah placeholder yang wajib diganti saat membuat halaman tur baru.\n\n- Hero: kategori/label, judul tur, deskripsi pendek, gambar, dan CTA yang dapat dikonfigurasi. Desain hero masih menunggu perancangan ulang.\n- Overview: judul pengantar dan 2–3 paragraf penjelasan pengalaman.\n- Destinasi: kartu bernomor Destinasi 01, 02, 03 dengan nama, foto, alt text, short description, dan label. Jumlah kartu mengikuti rute aktual.\n- Itinerary: waktu, nama agenda/destinasi, deskripsi kegiatan, dan catatan estimasi. Jumlah agenda tidak dikunci.\n- Paket: nama, deskripsi, basis harga, harga, termasuk/tidak termasuk, dan CTA. Nilai contoh tidak boleh dianggap harga jual.\n- Alasan memilih, FAQ, ulasan terverifikasi, CTA penutup, rekomendasi tur, dan editorial diisi berdasarkan fakta paket yang sebenarnya.\n- Jangan gunakan konten, harga, foto, tautan booking, atau testimoni Bedugul sebagai default template.\n\n## 7. Batas tahap pekerjaan

**Selesai pada tahap pembentukan master ini:**
- Penamaan resmi struktur sebagai **One Day Tour Template**.
- Pemetaan komponen dari navbar sampai footer.
- Penetapan jalur global navbar/footer agar tetap memakai shared shell.
- Penanda teknis template dan setiap bagian pada markup halaman sumber.
- Dokumentasi kepemilikan file dan aturan penggunaan ulang.

**Belum dikerjakan dan sengaja ditunda:**
- Desain ulang dan konfigurasi khusus One Day Tour Hero.
- Ekstraksi CSS Bedugul menjadi stylesheet keluarga yang benar-benar reusable.
- Pemisahan seluruh konten Bedugul menjadi data konfigurasi/CMS dan integrasi renderer lintas produk.
- Pembuatan halaman tur lain dari template.
- Persetujuan final desain setelah pemeriksaan visual lintas breakpoint.

Jangan menandai template sebagai standar final/approved sampai desain hero, struktur, responsivitas, dan pemakaian ulang divalidasi serta disetujui.


## Koreksi kesamaan layout — 1 Januari 2027

Halaman `one-day-tour-template.html` wajib mempertahankan struktur DOM, class layout, urutan section, wrapper, dan komponen responsif dari `bedugul-tour.html`. Yang diganti hanya konten spesifik produk menjadi placeholder, bukan struktur atau layout. Struktur hero (termasuk background dan CTA), panel informasi itinerary, kartu destinasi, paket, why/FAQ, carousel ulasan, CTA penutup, lima kartu terkait, dan editorial harus tetap mengikuti master. Script khusus halaman Bedugul tidak dimuat pada template.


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


## 1 Januari 2027 — palet editorial khusus One Day Tour preview
- [x] Menambahkan stylesheet khusus `assets/css/pages/one-day-tour-template.css`, dimuat setelah stylesheet visual Bedugul.
- [x] Judul konten non-hero memakai hitam pekat `#000`; deskripsi, short description, label, dan teks pendukung memakai hitam 80% (`rgba(0,0,0,.8)`).
- [x] Warna teks, CTA, dan overlay pada hero dipertahankan; CTA penutup bergambar juga tidak diubah.
- [x] Aturan dibatasi ke `data-template-id="one-day-tour-template"`, sehingga tidak mengubah `bedugul-tour.html` maupun halaman lain yang memakai stylesheet Bedugul.
- [x] Audit aset: tidak ada inline script atau script halaman lama; `locale.js` dan `global-shell.js` tetap diperlukan untuk locale serta navbar/footer bersama. Font Awesome dipakai oleh ikon halaman; Inter dipakai konten dan Manrope dipakai shared shell, sehingga seluruh dependensi aktif dipertahankan.
- [ ] Menunggu validasi browser desktop/tablet/mobile dan GitHub Pages deploy.
