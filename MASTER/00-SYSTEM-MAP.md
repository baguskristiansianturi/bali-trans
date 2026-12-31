## 2026-12-31 — Akun Member, invoice, dan kuitansi

- Registrasi Member Area mensyaratkan nama lengkap, email, nomor WhatsApp, dan password. Login dapat menggunakan email atau nomor WhatsApp.
- Admin workspace menyediakan pembuatan booking, penerbitan invoice, pencatatan pembayaran, dan unduhan dokumen PDF.
- Member Area membaca invoice terbit berdasarkan `customer_id` dan menyediakan detail serta unduhan PDF. Setelah pembayaran dicatat, PDF yang sama menampilkan judul kuitansi pembayaran dan riwayat pembayaran.
- WhatsApp/email pada workspace saat ini adalah penyusun pesan/handoff manual, bukan pengiriman otomatis. Email provider belum dinyatakan aktif.
- Batas yang masih terbuka: pengujian transaksi akun nyata end-to-end; email otomatis; Google Sign-In; ulasan multi-item satu pesanan.

# 00 — Peta Sistem Bali Trans

**Versi penerapan yang dipetakan:** a8d4282293d98923ecf160f52d95fe6168dd905d  
**Status:** INVENTARIS AWAL

## 1. Cara Website Dijalankan

Bali Trans saat ini merupakan website statis yang dihosting melalui GitHub Pages. Repository menggunakan dua pola penyajian halaman.

### A. Aplikasi SPA Utama

- Berkas masuk: index.html
- Tempat pemasangan konten utama: #appContainer
- Alamat halaman dipilih melalui parameter URL dan ditampilkan oleh JavaScript.
- Pengendali rute utama: assets/js/navigation.js
- Pembentuk tampilan: assets/js/views/
- Status dan interaksi bersama: assets/js/state.js, assets/js/interactions.js
- Header/footer bersama: assets/js/global-shell.js dan assets/css/global-shell.css

### B. Halaman HTML Mandiri

- Berkas HTML publik tetap berada di folder utama repository.
- CSS khusus halaman berada di assets/css/pages/.
- JavaScript khusus halaman berada di assets/js/pages/.
- Alamat publik yang sudah ada harus dipertahankan kecuali pemindahan alamat disetujui dan diuji.
- Jangan memindahkan berkas HTML dari folder utama hanya demi merapikan folder.

## 2. Susunan Komponen Tingkat Tinggi

| Kelompok | Isi |
|---|---|
| Kerangka global | Header/navbar, pencarian, akun, bahasa/mata uang, menu seluler, footer |
| Aplikasi SPA | Halaman utama, destinasi, katalog, detail wisata, artikel, keranjang, checkout, halaman informasi, navigasi bawah |
| Halaman mandiri | Transportasi, transfer bandara/pelabuhan/antarkota, wisata privat, sewa mobil, olahraga air, pemesanan, invoice |
| Layanan teknis bersama | Data/konten, rute/metadata, status/interaksi, bahasa/wilayah, validasi browser, penerapan GitHub Pages |

Peta ini menjelaskan pembagian tanggung jawab, bukan menyatakan bahwa setiap bagian sudah menjadi modul kode yang berdiri sendiri.

## 3. Pengecualian Kerangka Global

Kerangka global tidak digunakan pada setiap halaman.

Pengecualian yang diketahui:
- booking-form.html merupakan formulir pemesanan khusus untuk alur layanan lama.
- bedugul-booking.html merupakan alur pemesanan Bedugul tiga tahap (detail, review/pembayaran, konfirmasi UI); harga dibaca dari katalog API, tetapi submit belum terhubung ke endpoint create-booking.
- bali-airport-transfer-checkout.html merupakan halaman checkout khusus.
- watersport-checkout.html merupakan halaman checkout khusus olahraga air.
- Mode checkout SPA menggunakan checkout-mode; kerangka global dan navigasi bawah seluler sengaja disembunyikan.
- Periksa sumber halaman dan alur sebenarnya sebelum menambahkan kerangka global ke halaman checkout.

Perbarui daftar pengecualian ketika ada halaman baru yang sengaja tidak menggunakan kerangka global.

## 4. Komponen Kerangka Bersama Saat Ini

| Komponen | Sumber penerapan | Pemetaan saat ini |
|---|---|---|
| Navbar/header | assets/js/global-shell.js, assets/css/global-shell.css | Sudah diterapkan; rincian desktop/seluler dicatat terpisah |
| Pencarian header | global-shell.js, interactions.js, global-shell.css | Sudah diterapkan; perilaku dan cakupan hasil perlu diperiksa |
| Menu akun | global-shell.js dan rute akun | Antarmuka tersedia; autentikasi sebenarnya belum diterapkan |
| Pemilih bahasa/mata uang | global-shell.js dan locale.js | Antarmuka tersedia; jangan menganggap semua bahasa/mata uang sudah didukung |
| Menu seluler | global-shell.js dan global-shell.css | Sudah diterapkan |
| Footer | global-shell.js dan global-shell.css | Sudah diterapkan |
| Navigasi bawah seluler | index.html dan interaksi SPA | Khusus SPA; bukan komponen universal halaman mandiri |
| Breadcrumb | Pembentuk detail Dolphin dan metadata SEO | Khusus/sebagian halaman; belum ada komponen visual universal |
| Hero | `assets/css/global-shell.css` + konten markup per halaman | Satu master visual mengikuti homepage; isi per halaman tetap berbeda |

## 5. Batas Sumber Acuan Utama

- Data paket/artikel/bahasa SPA: assets/js/data.js.
- Data induk destinasi: content/bali-master-data.json.
- Rute SPA dan metadata: assets/js/navigation.js.
- Markup kerangka bersama dan tautan rute: assets/js/global-shell.js.
- Gaya kerangka bersama: assets/css/global-shell.css.
- Indeks pola halaman: TEMPLATE-REGISTRY.md.
- Inventaris rute: content/ROUTE_MASTER_MAPPING.md.

Setiap sumber memiliki pengguna berbeda. Jangan menggabungkan, menggandakan, atau menggantinya tanpa menelusuri ketergantungan kode.

## 6. Batasan Tingkat Sistem

- Website menggunakan hosting statis GitHub Pages; backend produksi belum tersedia.
- Inventaris langsung, validasi pemesanan di server, pembayaran nyata, dan sistem akun aman belum tersedia.
- Alamat halaman dan rute parameter yang sudah ada sensitif terhadap perubahan.
- Berkas bersama berdampak ke banyak halaman dan memerlukan pengujian ulang.
- Commit yang berhasil bukan bukti bahwa penerapan berhasil atau tampilan sudah benar.

## 7. Navbar dua tingkat — keputusan 31 Desember 2026

- Header bersama memakai dua baris: navbar utama 55px dan secondary discovery navigation 40px; tinggi total 95px.
- Baris utama mempertahankan logo, pemilih bahasa/mata uang, tautan utilitas, dan menu seluler.
- Baris kedua memuat empat tautan: Thing to Do in Bali, Popular Tours, Popular Destinations, dan Culture and Budaya.
- Area tautan pada baris kedua setinggi 30px. Pada mobile, rail dapat digeser horizontal dan tidak boleh menambah lebar dokumen.
- Sumber markup: `assets/js/global-shell.js`; sumber gaya: `assets/css/global-shell.css`.

## 8. Struktur hero master homepage — keputusan 31 Desember 2026

- Sumber markup hero homepage: `assets/js/views/home.js`; sumber seluruh geometri hero: `assets/css/global-shell.css`.
- `.bt-hero` dan gambar latar tetap full-width.
- `.bt-hero-copy` adalah container luar `.bt-wrap`; lebar, gutter, dan posisi horizontalnya wajib mengikuti master shell yang sama dengan navbar, section homepage, dan footer.
- `.bt-hero-content` adalah pembungkus isi di dalam shell: lebar 70% pada desktop, 100% pada mobile, dan selalu rata kiri. Jangan memberi `margin-inline:auto`, transform, atau offset horizontal pada blok isi.
- Perubahan lebar isi hero tidak boleh mengubah lebar atau posisi container master.
- Browser regression `scripts/homepage-layout-smoke.mjs` memeriksa keselarasan tepi shell serta proporsi blok isi di beberapa breakpoint. Setiap perubahan sumber `home.js` wajib disertai pembaruan query versi script di `index.html` agar browser tidak menggunakan aset JavaScript lama dari cache.

### Mega menu discovery navigation — 31 Desember 2026

- Saat halaman memiliki markup header server-rendered versi lama, initializer mengganti/menambahkan secondary navigation dengan markup discovery bersama terbaru. Ini menjaga mega menu identik di seluruh halaman tanpa menduplikasi header.

- Tautan secondary navigation memakai font weight 450 agar lebih ringan.
- Pada desktop, hover/focus membuka mega menu kategori yang berisi tautan terkelompok dalam beberapa kolom dan satu feature panel.
- Panel ditutup dengan Escape atau setelah pointer meninggalkan area navigasi; status aksesibilitas memakai `aria-expanded`.
- Pada mobile, mega menu hover tidak digunakan; rail kategori tetap horizontal-scroll.
- Pola visual mengambil inspirasi struktur kategori multi-kolom Klook, dengan warna dan komposisi Bali Trans sendiri.

## 9. Aturan Pembaruan

Setiap perubahan pada kelompok halaman, komponen global, rute, berkas data acuan, atau alur penerapan harus diikuti pembaruan catatan Master terkait. Jika perubahan memengaruhi beberapa komponen, sebutkan semuanya. Jangan tandai peta ini terkini sebelum penerapan yang berubah benar-benar diperiksa.


## 10. Arsitektur informasi publik — keputusan 24 Desember 2026

Bali Trans menggunakan **satu halaman kanonis untuk setiap tujuan penelusuran**, bukan beberapa katalog dengan isi yang saling tumpang tindih. Halaman lain boleh menjadi sumber tautan kontekstual, landing kampanye, atau detail produk, tetapi tidak boleh menjadi katalog tandingan.

### Model informasi berbasis lokasi

Setiap area/wilayah (contoh Ubud) menjadi simpul penghubung yang menampilkan relasi ke empat jenis informasi:
1. **Destinasi** — tempat fisik yang dapat dikunjungi. Satu tempat memiliki satu identitas/record kanonis; nama area bukan pengganti daftar tempat individual.
2. **Aktivitas & Pengalaman** — satu katalog kanonis untuk semua kegiatan, atraksi, kelas, workshop, pertunjukan, rekreasi, kuliner, wellness, dan petualangan. Area/lokasi adalah filter/relasi, bukan katalog kedua.
3. **Cerita & Panduan** — artikel blog yang terkait dengan area, destinasi, aktivitas, atau layanan.
4. **Paket & Layanan** — produk yang benar-benar dapat diminta/dipesan, tetap dipisahkan dari konten inspirasi dan katalog penemuan.

Halaman area harus menghubungkan ke daftar kanonis tiap jenis informasi dengan filter yang relevan. Jangan menyalin seluruh konten ke halaman area dan jangan membuat halaman “Ubud Activity”, “Ubud Experience”, atau “Ubud Things to Do” yang saling menduplikasi. Ubud adalah konteks lokasi yang menghubungkan destinasi, kegiatan, artikel, dan produk.

### Halaman fokus kanonis yang ditetapkan

| Kebutuhan | Halaman/route fokus | Aturan |
|---|---|---|
| Beranda | `/` | Pintu masuk global; bukan katalog pengganti |
| Jelajah destinasi | SPA `?page=destinations` dan discovery route yang ada | Satu hub destinasi; satu record/halaman detail untuk tempat fisik yang sudah siap |
| Aktivitas & Pengalaman | `/things-to-do-bali.html` | Satu katalog gabungan; pencarian kategori dan area berada di sini |
| Blog | `/blog/` | Satu katalog artikel; artikel individual tetap detail |
| One Day Tour | `/full-day-tour-bali.html` | Katalog 22 rute satu hari; SPA lama `?page=packages` diarahkan ke hub ini. Detail Lovina tetap merupakan produk yang berbeda dari katalog multi-day. |
| Paket Wisata Multi-Hari | `/paket-wisata-bali.html` | Katalog kanonis 3–10 hari. Detail 3D/4D memakai URL statis masing-masing; 5D–10D memakai route detail SPA yang sudah ada. Header/footer harus menuju katalog ini, bukan SPA generik lama. |
| Layanan transportasi | hub transportasi dan halaman transfer yang telah ditinjau | Satu fokus per jenis layanan; halaman kendaraan adalah detail/model, bukan katalog transportasi baru. Halaman noindex tetap perlu status readiness sebelum diindeks atau dijadikan landing SEO utama. |
| Tiket atraksi | `tiket-atraksi-bali.html` belum menjadi katalog aktif | Saat ini placeholder noindex. Jangan tampilkan sebagai jalur penemuan kedua. Bila kelak aktif, fungsinya hanya katalog produk tiket/transaksi yang menautkan aktivitas/destinasi kanonis, bukan duplikat aktivitas. |

### Aturan route dan tautan

- Navbar desktop, menu seluler, footer, pencarian, kartu, breadcrumb, dan tautan kategori/detail harus memakai tujuan kanonis yang sama.
- Tautan kategori pada halaman detail kembali ke `/things-to-do-bali.html?category=...`; tautan lokasi kembali ke konteks area/katalog dengan filter lokasi yang benar.
- URL lama dipertahankan untuk kompatibilitas hanya jika diperlukan; gunakan redirect/noindex/canonical secara konsisten dan keluarkan route alias dari sitemap.
- Jangan membuat link publik ke halaman placeholder/noindex seolah-olah layanan aktif.
- Satu footer dan satu navbar bersama; kelompok tautan footer menjelaskan hirarki yang sama, tidak menciptakan kategori atau halaman fokus baru.
- Detail produk boleh terpisah karena fungsi transaksi, tetapi metadata kategori, area, dan internal link harus mengarah kembali ke katalog/area kanonis.

### Prinsip pemisahan data

`Area/Region` adalah geografi; `Destination/Place` adalah tempat fisik; `Activity/Experience` adalah hal yang dilakukan; `Article` adalah konten editorial; `Product/Service` adalah penawaran komersial; `Ticket` adalah instrumen transaksi untuk akses produk. Jangan memakai satu jenis record untuk menggantikan jenis lainnya, dan jangan membuat route katalog baru hanya karena label/kategori berbeda.

### Tahap audit wajib sebelum migrasi route massal

1. Inventaris semua HTML, SPA route, query route, canonical, sitemap, redirect, CTA, footer/navbar, dan link silang.
2. Kelompokkan setiap halaman sebagai hub kanonis, halaman area, detail entitas, detail produk, transaksi/checkout, editorial, utility/internal, atau alias.
3. Temukan pasangan/kelompok halaman dengan tujuan dan konten tumpang tindih; pilih satu kanonis berdasarkan data dan alur yang sudah ada.
4. Tetapkan keputusan per route: keep, merge, redirect, noindex, atau retire. Jangan hapus URL yang sudah dipakai tanpa redirect dan pemeriksaan SEO.
5. Jalankan crawl link internal, route/browser smoke test, canonical/sitemap/robots audit, lalu verifikasi deployment dan tampilan live.

## 9. Kategori navigasi publik — keputusan final 24 Desember 2026

Navigasi harus memisahkan tujuan penelusuran dari produk yang dapat dipesan. Jangan menempatkan satu produk sekaligus di dua kelompok footer.

- **Jelajah**
  - Destinasi
  - Aktivitas & Pengalaman (satu katalog gabungan)
  - Blog Bali Trans
- **Produk & Layanan**
  - Tiket Atraksi (hanya setelah katalog tiket/transaksi aktif; saat ini placeholder noindex dan tidak ditautkan)
  - One Day Tour
  - Paket Wisata Multi-Hari
  - Sewa Mobil Bali
  - Transportasi Privat
  - Transfer Bandara
  - Transfer Pelabuhan
- **Layanan Pelanggan**
  - Bantuan, Kontak, Member Area, Konfirmasi Pesanan, Syarat & Ketentuan, Kebijakan Privasi

Footer tidak boleh menampilkan Paket Wisata di kelompok Jelajah sekaligus Produk & Layanan. Katalog aktivitas adalah jalur discovery; halaman tiket dan paket adalah produk/transaksi yang berbeda. Halaman detail destinasi atau area boleh menautkan keduanya secara kontekstual, tetapi bukan membuat katalog duplikat.

Status implementasi tautan diperiksa pada assets/js/global-shell.js. Setiap perubahan struktur wajib menjalankan scripts/global-shell-smoke.mjs dan seluruh workflow validasi.

## 10. Audit route lengkap

Matriks keputusan seluruh 70 berkas HTML dan route SPA/query disimpan di MASTER/01-DATA/PUBLIC-ROUTE-AUDIT.md. Dokumen tersebut menjadi acuan KEEP, REDIRECT, NOINDEX, dan REVIEW. Perbarui matriks setiap kali route, canonical, sitemap, alias, atau status publik berubah. Jangan menghapus route sebelum pemeriksaan inbound link dan redirect selesai.

## 11. Kebijakan tautan keluar

- Navigasi publik, kartu destinasi/aktivitas/produk, rekomendasi artikel, dan komponen informasi harus tetap berada di domain Bali Trans.
- Jangan mengarahkan pengunjung ke website operator, OTA, kompetitor, sumber foto, peta, atau situs referensi pihak lain melalui tautan navigasi.
- CTA pemesanan dan berbagi melalui WhatsApp tetap diperbolehkan karena merupakan kanal komunikasi pelanggan, bukan tautan ke katalog/halaman website pihak lain.
- Sumber gambar, kredit fotografer, dan jenis lisensi boleh ditampilkan sebagai teks; jangan menjadikannya tautan keluar.
- Gambar, font, dan resource teknis eksternal bukan tautan navigasi; jangan mengubah atau menghapusnya hanya karena berasal dari CDN/sumber gambar, kecuali ada keputusan terpisah untuk self-host.
- Semua tautan dinamis harus divalidasi agar hanya menerima path internal. Aturan ini ditegakkan melalui scripts/no-external-links.mjs pada workflow validasi.


## Homepage hero — hashtag search topics (31 December 2026)

- Maintain exactly 40px vertical spacing between the search form and the topic hashtag row on desktop and mobile.
- The row contains `#MUSLIMTOURBALI`, `#FAMILYTRIP`, `#TOURPACKAGES`, and `#ITINERARY` as clean text links only: no icons, button backgrounds, borders, pills, or button padding.


## Homepage — hashtag hero dan jarak kartu kategori (31 Desember 2026)

- Hashtag menggunakan Inter upright, bobot 650, ukuran 10.5px, tracking 0.075em, warna biru-abu terang dengan aksen biru lembut pada tanda `#`; hover tetap halus. Hindari italic dan gaya tombol.
- Jarak vertikal dari batas bawah hero ke navigasi kartu kategori: 15px pada desktop dan mobile.
- Smoke test mengukur jarak tersebut pada viewport 320, 390, 768, dan 1280px.


## Homepage hero copy — 31 Desember 2026

Judul H1 homepage: “Jelajahi Bali Bersama Ahlinya” (dua baris). Menggunakan Manrope khusus pada H1; font utama area lain tetap Inter. Perubahan ini hanya copy judul, tidak mengubah geometri/layout hero.


### 2026-12-31 — Copy hero homepage terbaru

- H1 publik: “Jelajahi Pulau Dewata Bersama Ahlinya”.
- Deskripsi: “Temukan inspirasi, panduan, dan atur perjalanan liburan Anda dengan mudah.”
- Perubahan hanya pada copy hero dan cache key file homepage; struktur/layout hero tetap dipertahankan.


## Homepage hero — hashtag dan search bar (31 Desember 2026)
- Label topik: `#MuslimTourBali`, `#FamilyTrip`, `#TourPackages`, `#Itinerary` (mixed case, bukan uppercase penuh).
- Tipografi: Inter 500, 12px desktop / 11px mobile; teks terang lembut dan tanda `#` aksen sea-blue.
- Hover/focus link hanya mengganti warna; tanpa underline, border, background, atau pill.
- Search bar menggunakan radius 10px di desktop dan mobile.
- Pertahankan jarak deskripsi→search 40px, search→hashtag 15px, dan hero→kartu kategori 15px.


## 9. Proporsi navbar global — keputusan 31 Desember 2026

- Tinggi bidang navbar: 60px desktop dan 54px mobile; perubahan hanya pada tinggi bidang/background dan baris header.
- Ukuran logo, ikon, serta ukuran teks/kontrol di dalam navbar dipertahankan.
- Pemilih bahasa pada desktop tampil tanpa border dan tanpa latar tombol; teks Inter 12px dengan bobot 500, mengikuti ukuran dan ketebalan menu utilitas.
- Jarak ikon ke label tautan utilitas desktop (Recently viewed, Wishlist, Blog, Help, Log in) adalah 4px. Ikon dan label tetap terbaca sebagai satu kelompok tanpa saling menempel.
- Regression test `scripts/global-shell-smoke.mjs` mengukur tinggi navbar pada mobile/desktop, ukuran logo desktop, gaya pemilih bahasa, dan gap ikon-label.


## 2026-12-31 — Pencarian inline secondary navigation

- Komponen pencarian inline berada di sisi kiri tautan Thing to Do pada secondary navigation bersama.
- Tombol ikon SVG abu-abu membuka input horizontal; garis bawah halus menjadi satu-satunya garis pembatas input.
- Ketika terbuka, item navigasi terdorong ke kanan dalam lebar shell yang tersedia; pencarian ditutup dengan Escape dan submit memakai rute pencarian tur yang sudah ada.
- Perubahan dilakukan pada shared shell agar berlaku konsisten di halaman publik yang memakai header bersama.


## 2026-12-31 — Search navbar desktop: warna, jarak, dan state adaptif

- Ikon search memakai warna teks tautan sekunder dan jarak lokal yang lebih rapat ke Thing to Do.
- Search hanya ditampilkan pada desktop. Auto-open mengikuti posisi hero ketika pengguna scroll melewati hero; kembali tertutup ketika hero terlihat lagi.
- Hover pada ikon membuka search sementara; klik dapat membuka/menutup secara manual; Escape menutup. Dismiss manual saat scroll dihormati sampai hero kembali terlihat.

### Search inline pada secondary navigation — proporsi desktop
- Searchbar terbuka menggunakan sekitar 40% lebar ruang secondary navigation, bukan lebar tetap.
- Jarak ujung searchbar ke Thing to Do: 50px ketika terbuka; jarak ikon search ke Thing to Do: sekitar 20px ketika tertutup.
- Berlaku desktop saja; perilaku dan tampilan mobile tidak berubah.

### Homepage — Spesial Untuk Anda
- Section `#bt-special-offers` memiliki jarak atas 40px dari batas bawah kartu kategori, konsisten pada desktop dan mobile.
- Implementasi berada pada style scoped `.bt-home .bt-promo-section`; section lain tidak ikut diubah.

## 8. Ritme vertikal homepage — 31 Desember 2026

- Section Promo, Destinasi, Aktivitas, Pilihan Perjalanan, Blog Bali Trans, dan Mengapa Memilih Bali Trans memakai ritme vertikal gabungan 60px antar konten section.
- Section pembuka Promo memiliki jarak 60px dari navigasi kategori homepage.
- Konten manfaat terakhir memiliki jarak 60px dari footer bersama.
- Implementasi berada pada aturan section bersama di `assets/js/views/home.js`; jangan menambahkan override khusus mobile atau tambalan per-section untuk mengubah ritme ini.
- Browser regression `scripts/homepage-layout-smoke.mjs` memeriksa ukuran 320, 390, 768, dan 1280px.

## 9. Kartu aktivitas homepage — 31 Desember 2026

- Section Aktivitas Seru di Bali menggunakan 12 entri berurutan sesuai daftar produk/aktivitas yang disetujui.
- Sumber data presentasi berada pada array `activities` di `assets/js/views/home.js`; render kartu, wishlist, dan navigasi discovery tetap memakai renderer bersama yang sudah ada.
- Harga saat ini adalah estimasi sementara, ditampilkan sebagai perkiraan rupiah per orang; bukan harga jual final atau data inventori.
- Foto setiap kartu menggunakan URL gambar yang relevan dan alt text sesuai nama kartu. Perubahan daftar tidak mengubah layout section atau grid responsif.
- Regression: `scripts/homepage-layout-smoke.mjs` memeriksa urutan 12 kartu, harga, alt text, dan URL gambar di empat viewport.

## Homepage — Paket Tour Populer Kami (31 Desember 2026)

- Sumber data dan renderer: `assets/js/views/home.js`.
- Daftar publik terdiri dari 12 kartu dalam urutan yang disetujui: Nusa Penida, Bedugul, Lempuyang, Uluwatu, Ubud, Kintamani, Lovina, East Bali, Besakih, Nusa Lembongan, Penglipuran, dan Jatiluwih Tour.
- Setiap kartu memakai gambar destinasi dan alt text yang sesuai. Harga tidak ditampilkan sebagai angka sampai tarif resmi dikonfirmasi; label sementara berbunyi “Cek detail paket”.
- Kartu mempertahankan grid responsif, wishlist, dan tautan ke katalog `full-day-tour-bali.html`.
- Perubahan `home.js` wajib diikuti pembaruan cache key pada `index.html` dan pemeriksaan urutan kartu melalui `scripts/homepage-layout-smoke.mjs`.

## Homepage — Destinasi Populer di Bali (31 Desember 2026)

- Layout desktop: editorial copy mengambil 35% lebar row; destination carousel mengambil 65%.
- Destination carousel memperlihatkan tepat tiga kartu penuh. Lebar kartu sekitar 31,667% dari rail dan dua gap masing-masing 2,5% (total 5% rail).
- Autoplay khusus destinasi berjalan setiap 2.500 ms. Interaksi pointer, keyboard, hover/focus, dan tab visibility dihormati; setelah interaksi pengguna, autoplay menunggu lima detik sebelum melanjutkan. Interval carousel promo tidak berubah.
- Pada breakpoint mobile, aturan layout satu kolom dan rail horizontal yang telah ada tetap dipertahankan.

## 9. Promo Transport Hiace Commuter — keputusan 31 Desember 2026

- Kartu transport pada Promo & Penawaran menggunakan Toyota Hiace Commuter, bukan Avanza.
- Harga mengikuti nilai armada pada `assets/js/pages/private-transport-form.js`: Rp1.100.000/hari sebagai harga normal dan Rp900.000/hari sebagai harga diskon.
- Harga ditampilkan dengan harga normal tercoret dan harga diskon sebagai fokus utama, baik di carousel homepage maupun halaman Semua Promo.
- Kartu mengarah ke halaman kanonis `sewa-mobil-bali.html` dan memakai foto Toyota Hiace Commuter.

## 9. Hero halaman Private Tour Bali — 31 Desember 2026

- Halaman: private-tour-bali.html.
- Hero menggunakan aturan struktur homepage: latar full-width dengan image element dan overlay, isi di dalam container master btpt-wrap, alignment kiri, proporsi isi 70% desktop dan 100% mobile.
- Ukuran desktop mengikuti hero homepage: minimum height 315px, heading Manrope 48px/700, deskripsi 16px; mobile menggunakan hero 350px minimum, isi 100%, heading responsif 34–44px, dan overlay dari bawah.
- Tidak menggunakan search bar homepage karena halaman ini adalah landing page layanan; CTA mengarah ke #private-tour-options, diikuti tiga penanda layanan.
- Copy hero dan pembuka memperkenalkan tepat tiga layanan: sewa mobil dengan supir, Full Day Tour, dan paket wisata beberapa hari.
- Navbar dan footer tetap menggunakan shared global shell. Perubahan tidak membuat varian header/footer baru.

## 10. Ritme section halaman Private Tour Bali — 31 Desember 2026

- Delapan bagian konten mengikuti jarak 60px antararea konten pada desktop, tablet, dan mobile.
- Implementasi memakai padding bawah 30px pada section sebelumnya dan padding atas 30px pada section berikutnya; section pertama memiliki padding atas 60px setelah hero.
- Section CTA terakhir memakai padding atas 30px sehingga tetap berjarak 60px dari konten FAQ sebelumnya.
- Panel bantuan “Perlu bantuan menentukan pilihan?” berada 60px setelah langkah pemesanan, termasuk pada mobile.
- Heading section menggunakan alignment kiri; termasuk heading FAQ dan heading CTA penutup.
- Aturan berlaku khusus selector .pt-section, .pt-intro, .pt-final, dan .pt-heading pada assets/css/pages/bali-private-day-tour.css; tidak mengubah ritme homepage atau halaman lain.
- Regression browser pada scripts/private-tour-hero-smoke.mjs memeriksa spacing, heading alignment, dan overflow pada viewport 320/390/768/1280px.

## 11. Hero halaman Bedugul Tour — 31 Desember 2026

- Halaman: bedugul-tour.html; stylesheet khusus: assets/css/pages/bedugul-tour.css.
- Hero mengikuti geometri master homepage/landing hero: full-width image element, overlay, alignment kiri, minimum height 315px desktop dan 350px mobile.
- Konten memakai 70% lebar shell desktop dan 100% pada mobile; ukuran heading desktop maksimum 48px dan mobile 32–40px.
- Foto latar menampilkan Pura Ulun Danu Beratan di Danau Beratan, Bedugul, karya Lucas Tran dari Pexels (Pexels Free License); kredit foto ditampilkan pada hero tanpa tautan navigasi keluar.
- Dua CTA asli dipertahankan tanpa mengubah label, href, atau kelasnya: Booking sekarang dan Tambahkan ke itinerary.
- Regression scripts/bedugul-hero-smoke.mjs memeriksa empat viewport, proporsi, tinggi minimum, gambar/kredit, tombol, dan overflow; dijalankan oleh validate-prototype workflow.


### Koreksi hero Bedugul — 31 Desember 2026

- Tinggi minimum mengikuti master homepage: 315px desktop, 350px mobile.
- Ruang isi: padding 70px/69px desktop dan 65px/20px mobile; mobile align ke bawah seperti master.
- Uji browser Bedugul memeriksa tinggi dan padding isi pada 320, 390, 768, dan 1280px.


## 31 Desember 2026 — Hero halaman Bedugul mengikuti master homepage

- Hero Bedugul menggunakan geometri dan aturan visual hero homepage: minimum-height 315px desktop/350px mobile, desktop padding isi 70px 0 69px, mobile 65px 16px 20px, alignment mobile ke bawah, lebar konten 70% desktop dan penuh pada mobile, serta tipografi H1 Manrope.
- Struktur konten halaman mempertahankan breadcrumb, label, H1, deskripsi, dan dua CTA. Subtitle dan daftar fakta tambahan tidak digunakan pada hero ini.
- Foto latar tetap menggunakan foto relevan kawasan Pura Ulun Danu Beratan/Bedugul dengan cover dan overlay kontras.
- Penerapan dilakukan pada stylesheet halaman Bedugul tanpa mengubah master homepage atau menambah override pada CSS global.


### Penerapan hero homepage master pada halaman Bedugul — 31 Desember 2026

- Acuan tunggal geometri hero adalah `assets/js/views/home.js`: `.bt-hero` full-width, min-height 315px desktop/350px mobile, `.bt-wrap.bt-hero-copy` sebagai shell dengan token lebar/gutter global, padding 70px 0 69px desktop dan 65px 0 20px mobile, serta `.bt-hero-content` 70% desktop/100% mobile.
- Breakpoint hero mobile adalah 760px, sama dengan homepage; 768px tetap memakai aturan desktop.
- `bedugul-tour.html` wajib mempertahankan shell luar dan blok isi terpisah. Jangan mengganti geometri master dengan margin kiri atau lebar hard-coded pada wrapper konten.
- Konten spesifik Bedugul yang dipertahankan di dalam blok master: breadcrumb, label, H1, deskripsi, dan dua CTA; background memakai foto Bedugul yang relevan.
- Regression: `scripts/bedugul-hero-smoke.mjs` memeriksa struktur shell, geometri, proporsi, padding, breakpoint, CTA, foto, dan overflow.


## Shared homepage master hero dan global navigation — 31 Desember 2026

- Sumber hero tunggal adalah `assets/css/global-shell.css`. Class `.bt-wrap`, `.bt-hero`, `.bt-hero-bg`, `.bt-hero-copy`, dan `.bt-hero-content` mendefinisikan shell, dimensi, overlay, background, padding, proporsi isi, tipografi, dan breakpoint mobile 760px.
- `assets/js/views/home.js` hanya menghasilkan markup homepage dan tidak lagi menyimpan salinan CSS hero. `assets/css/pages/bedugul-tour.css` tidak boleh mendefinisikan ulang geometri atau tipografi `.bt-hero`; stylesheet itu hanya mengatur elemen konten spesifik halaman Bedugul, termasuk breadcrumb/kredit foto dan tombol.
- `index.html` dan `bedugul-tour.html` wajib memuat `assets/css/global-shell.css` versi yang sama. Keduanya memakai `assets/js/global-shell.js` sebagai satu-satunya sumber header, secondary navigation, menu mobile, footer, dan perilaku search saat scroll.
- Hero Bedugul mempertahankan breadcrumb, label, judul, deskripsi, dua CTA, dan foto Bedugul di dalam markup master yang sama.
- Regression `scripts/bedugul-hero-smoke.mjs` membandingkan computed styles dan tinggi render homepage vs Bedugul pada empat viewport, serta memeriksa shared navbar, mobile menu, dan scroll-search handoff.


## Master hero dan header untuk homepage serta Bedugul — 31 Desember 2026

- `assets/css/global-shell.css` adalah satu-satunya sumber geometri dan tipografi hero: `.bt-hero`, `.bt-hero-bg`, `.bt-hero-copy`, dan `.bt-hero-content`. Homepage tidak lagi menyimpan salinan hero di CSS inline `assets/js/views/home.js`; halaman Bedugul tidak lagi menyimpan override hero di `assets/css/pages/bedugul-tour.css`.
- Wrapper `.bt-hero > .bt-hero-copy` memakai lebar penuh dan flex basis penuh, lalu mengatur proporsi konten master 70% desktop/100% mobile. Baseline min-height konten responsif mengikuti tinggi render homepage agar halaman dengan isi yang lebih ringkas tetap memiliki tinggi hero yang konsisten.
- Bedugul tidak boleh memakai class legacy `.dolphin-hero` atau `.dolphin-hero-content` pada hero karena keduanya mewarisi padding, overflow, dan ukuran dari stylesheet legacy. Class spesifik Bedugul hanya untuk breadcrumb, kredit foto, dan CTA.
- Header/footer, secondary navigation, mobile menu, dan perilaku pencarian saat scroll berasal dari `assets/js/global-shell.js` dan `assets/css/global-shell.css`. Body Bedugul memakai state `bt-home-view` agar aturan tampilan header homepage ikut aktif. `assets/js/navigation.js` tetap khusus router SPA homepage dan tidak dimuat ke halaman standalone.
- `scripts/bedugul-hero-smoke.mjs` membandingkan computed style dan tinggi render hero homepage vs Bedugul, serta geometri header, mobile menu, dan scroll-search pada 320/390/768/1280px.


## 10. Master Shell — keputusan 31 Desember 2026

- Kontrak kanonis navbar, hero, footer, dan lebar container: `MASTER/02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md`.
- CSS master: `assets/css/global-shell.css`; markup dan perilaku navbar/footer: `assets/js/global-shell.js`.
- Semua container bersama memakai lebar maksimum 1180px, gutter desktop 26px, dan gutter mobile 12px.
- Hero background menggunakan lebar parent (`100%`); inner hero wrapper tetap memakai container terpusat. Jangan menggunakan negative margin/100vw pada hero dan jangan mengubah `.bt-hero-copy` menjadi full width tanpa max-width.
- Halaman publik yang memuat global shell harus memakai navbar/footer bersama. Halaman yang memiliki hero wajib memakai selector hero master; isi khusus tetap berada di dalam komponen.
- Checkout/focused flows yang sengaja dikecualikan tetap dicatat sebagai pengecualian. Halaman lama yang belum memenuhi kontrak masuk daftar migrasi, bukan dibuatkan sistem alternatif.


## 9. Template One Day Tour

- Halaman acuan saat ini: `bedugul-tour.html`.
- Kontrak reuse dan pemisahan tanggung jawab: `MASTER/02-DESIGN-SYSTEM/ONE-DAY-TOUR-PAGE-TEMPLATE.md`.
- Navbar/footer dan hero tetap memakai Master Shell; CSS/JS halaman hanya menangani konten dan data CMS One Day Tour.


### Pembaruan 31 Desember 2026 — Bedugul One Day Tour

Template One Day Tour kini menetapkan hero full-bleed viewport dengan isi mengikuti `.bt-wrap` master, CTA memakai ikon SVG inline, atribusi foto memiliki tautan Pexels, dan kartu rekomendasi destinasi/tur memiliki aturan layout mandiri yang responsif. Pemeriksaan browser khusus mengukur hero, ikon, atribusi, dan struktur kartu pada empat viewport. Status akhir deployment dicatat pada Roadmap dan Change Register setelah workflow selesai.


## Alur pemesanan Bedugul — 31 Desember 2026

- Halaman: `bedugul-booking.html`; gaya: `assets/css/pages/bedugul-booking.css`; perilaku: `assets/js/pages/bedugul-booking.js`.
- CTA hero Bedugul menuju halaman tersebut. Penyesuaian CTA di `bedugul-live.js` menjaga tujuan booking Bedugul tetap kanonis walau CMS mengirim URL CTA lama.
- Rate dibaca dari `GET /api/v1/catalog/products/bedugul-tour-bali`; Regular dikenali sebagai tarif per kendaraan dan Inclusive sebagai tarif per orang. Kuantitas menentukan total.
- Tahap 2 hanya mengizinkan Bayar nanti di hari tour. Metode transfer dan online payment bersifat disabled/terkunci.
- Tahap 3 adalah konfirmasi antarmuka, bukan bukti reservasi tersimpan. Belum ada integrasi create-booking, invoice, pembayaran, atau penyimpanan server pada alur ini.

- Pengujian browser booking: berhasil pada lebar 390px dan 1280px; pengambilan dua rate katalog, kalkulasi Regular dan Inclusive, navigasi review/konfirmasi UI, metode pembayaran terkunci, serta validasi consent teruji. Ini belum menguji penyimpanan booking backend.

## 31 Desember 2026 — akun pelanggan dengan WhatsApp sebagai identitas login

- [x] Email akun dibuat opsional; minimal salah satu identitas email atau email atau nomor WhatsApp (minimal salah satu); nomor WhatsApp unik jika digunakan.
- [x] Login member menerima email atau nomor WhatsApp pada satu kolom identitas.
- [x] Nomor WhatsApp ternormalisasi disimpan pada akun dan profil pelanggan; perubahan profil memperbarui keduanya.
- [x] Form member area menampilkan email sebagai opsional dan WhatsApp sebagai wajib.
- [ ] Menjalankan Go unit/integration tests, browser smoke member area, lalu memverifikasi migrasi dan deployment backend sebelum mengaktifkan pemesanan member secara publik.


## 31 Desember 2026 — jalur akun dan checkout melalui Member Portal

- [x] Tautan akun pada shared shell diarahkan ke Member Portal yang disajikan bersama Go API agar cookie sesi dan API same-origin.
- [x] URL lama `member-area.html` diarahkan ke Member Portal.
- [x] CTA Booking Bedugul dan URL lama `bedugul-booking.html` diarahkan ke Member Portal dengan produk Bedugul terpilih.
- [x] Member Portal membaca parameter produk dan membuka tab pemesanan setelah login/registrasi.
- [ ] Menunggu validasi browser dan deployment backend Railway untuk perubahan terbaru; setelah itu uji pendaftaran WhatsApp, login, dan checkout end-to-end pada origin produksi.


## Verifikasi produksi — 31 Desember 2026

- [x] Go backend CI commit `c62a42b6e12cd8d76f286287f1d23078cceeb85f`: unit/integration tests, `go vet`, API build, dan production container build berhasil.
- [x] Railway production deployment `a773bc40-f682-4f77-9db9-2dad85621a42` untuk service `bali-trans-api` berstatus SUCCESS; environment online, 1 replica berjalan, tanpa warning/critical issue.
- [x] GitHub Pages deployment run `52949646377` berhasil untuk portal routing dan perubahan halaman publik.
- [x] Browser smoke Bedugul hero dan pemeriksaan redirect URL booking lama ke Member Portal lulus.
- [ ] Validasi seluruh source suite masih memiliki kegagalan lama pada audit lebar search navbar sekunder `about-us.html`; tidak berasal dari perubahan booking/member.
- [ ] Belum dilakukan transaksi uji memakai akun pelanggan nyata. OTP WhatsApp, DP minimum + pembulatan, expiry pembayaran 15 menit, booking follow-up, dan reminder otomatis tetap menjadi tahap implementasi berikutnya; jangan menganggap fitur tersebut sudah aktif.


## Booking & Member Area — verifikasi produksi 31 Desember 2026

- [x] Pendaftaran menerima salah satu identitas: email ATAU nomor WhatsApp. Keduanya tidak diwajibkan bersamaan; password tetap wajib. Login menerima email maupun nomor WhatsApp. OTP WhatsApp belum diaktifkan.
- [x] Member Area, Admin Dashboard, tautan akun, dan CTA Booking Bedugul diarahkan ke origin Go API agar sesi dan API berjalan same-origin.
- [x] Booking Bedugul otomatis memilih produk Bedugul di Member Area; pelanggan harus login/daftar sebelum checkout.
- [x] Paket `one_day_tour` dan `multi_day_tour` divalidasi server-side minimal H-2 menurut kalender Bali; Member Area juga memberi batas tanggal minimum dan mengirim waktu sebagai WITA.
- [x] Booking baru ditampilkan sebagai **Baru Masuk** di admin dan member. Admin dapat mencatat follow-up manual per booking, menjadwalkan tanggal pengingat, dan menandai follow-up selesai. Tidak ada pesan otomatis yang dikirim.
- [x] Pembayaran pertama parsial ditolak jika kurang dari 10% total invoice; IDR dibulatkan ke atas ke kelipatan Rp10.000. Pembayaran penuh langsung diperbolehkan dan admin dapat menetapkan nominal DP lebih tinggi.
- [x] Go CI run `52951210507` sukses (backend tests, go vet, API build, production container build).
- [x] Railway production deployment `f5927f53-5e87-4231-9526-584c792683a0` sukses; service online, satu replica berjalan, tanpa warning/critical issue.
- [x] GitHub Pages deployment run `52951210422` sukses.
- [x] Browser smoke Bedugul hero dan redirect URL booking lama ke Member Portal lulus.
- [ ] Full source suite masih gagal pada pemeriksaan lama lebar search navbar sekunder `about-us.html`; tahap setelahnya tidak dijalankan. Ini terpisah dari backend Go CI.
- [ ] Belum ada uji transaksi dengan akun pelanggan nyata. Kolom kota pada profil, invoice/kuitansi DP dan lunas yang diterbitkan otomatis, serta pengiriman reminder WhatsApp otomatis masih perlu tahap lanjutan.
- [ ] Batas pembayaran 15 menit belum diaktifkan karena semua metode selain Bayar Nanti masih terkunci; implementasikan bersama payment gateway sebelum metode online dibuka.


## 31 Desember 2026 — pemesanan walk-in dan dokumen transaksi dari dashboard admin

- [x] Form Booking Admin dapat dipakai untuk walk-in/lokasi, WhatsApp, telepon, Instagram, referral, dan kanal lain; server menghitung harga dari rate aktif dan menyimpan booking ke ledger.
- [x] Kontak pelanggan pada booking baru divalidasi: minimal satu dari email atau nomor telepon/WhatsApp harus diisi agar admin punya jalur untuk mengirim dokumen.
- [x] Setelah booking admin tersimpan, dashboard langsung membuka detail booking.
- [x] Dari detail booking admin dapat membuat dan menerbitkan invoice komersial otomatis dengan nomor dokumen dari kebijakan nomor invoice.
- [x] Admin dapat mencatat pembayaran tunai, transfer, EDC, atau metode lain; validasi DP minimum 10% dan pembulatan IDR tetap ditegakkan server.
- [x] PDF invoice menampilkan total, jumlah dibayar, sisa tagihan, serta riwayat pembayaran; jika sudah ada pembayaran, judul dokumen berubah menjadi kuitansi pembayaran.
- [x] Admin dapat mengunduh PDF, menyiapkan pesan WhatsApp, atau membuka email pelanggan dengan ringkasan dokumen. Admin harus melampirkan PDF yang telah diunduh dan menekan tombol kirim sendiri.
- [ ] Pengiriman email otomatis dan WhatsApp API belum terhubung. WhatsApp menggunakan aplikasi penyusun pesan; email menggunakan mailto. Pengiriman otomatis memerlukan kredensial SMTP/email dan WhatsApp Business Cloud API serta pengujian deliverability.
- [ ] Belum diuji transaksi walk-in nyata dan pengiriman lampiran ke pelanggan nyata.


### Verifikasi rilis walk-in dan dokumen — 31 Desember 2026

- GitHub Pages deploy run `52955673982` untuk commit `60b1beac0c2d1b49f6becc89d5a60ce069626deb`: success.
- Railway deploy `aa5d6084-6e8e-4de0-9f94-5e273cecace1` untuk commit yang sama: success; service online tanpa warning/critical issue.
- Railway verifier `dd232d64-0583-4d7e-bd88-d3883a134da0`: VERIFIED; `/admin/` menampilkan `Masuk ke CMS` dan form `#apiLoginForm`.
- Railway verifier `1473ca17-a0f2-4c71-89d6-58a928665ef6`: VERIFIED; `GET /healthz` mengembalikan HTTP 200.
- Backend CI run `52955579844` untuk commit backend `9f984f90d8f8fc7cb92c4545b9aebf7c00e5b9f3`: success; Go tests, vet, API build, production container build lulus. Perubahan backend tidak berubah setelah commit ini.
- Front-end JS syntax check pada source validation run `52955674079`: success. Source suite berhenti pada shared-shell/footer route regression lama; admin/member browser suites setelahnya dilewati. Belum ada uji login admin dan transaksi walk-in end-to-end dengan kredensial produksi.


- Railway verifier `e1788629-ee72-4b73-a379-4ff30b044740`: VERIFIED; Member Area `/member/` terbuka, tombol Daftar akun menampilkan form, dan instruksi email/WhatsApp opsional terlihat.
