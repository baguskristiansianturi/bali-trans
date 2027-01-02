# GLB-002 — Master Footer

**Status penerapan:** AKTIF — SUMBER BERSAMA  
**Sumber markup dan logika:** `assets/js/global-shell.js`  
**Sumber gaya:** `assets/css/global-shell.css`

## Prinsip

Footer publik dibuat dari satu sumber bersama. Jangan menyalin markup footer ke HTML halaman, membuat variasi footer per halaman, atau menambahkan CSS override lokal untuk mengubah footer global. Perubahan struktur, label, dan tujuan tautan dilakukan pada sumber master.

## Struktur yang diterapkan

1. Identitas Bali Trans dan deskripsi singkat di sisi kiri; tidak ada tautan Blog di dalam footer.
2. Kolom **Produk & Layanan** di sebelah kanan identitas.
3. Kolom **Layanan Pelanggan** di sebelah kanan Produk & Layanan.
4. Ruang fleksibel di antara kolom navigasi dan kolom pembayaran.
5. **Metode Pembayaran** di sisi paling kanan, berisi 12 kartu kecil: Visa, Mastercard, JCB, American Express, BCA, BNI, BRI, Permata Bank, Bank Mandiri, GoPay, ShopeePay, dan QRIS.
6. Baris penutup dengan kredit di kiri dan empat ikon sosial yang sudah digunakan (Instagram, Facebook, YouTube, TikTok) di kanan.

## Aturan rute

- Semua tautan footer dirakit dari objek rute bersama di `assets/js/global-shell.js`.
- Navigasi Blog tetap tersedia pada header bersama dan menuju katalog `/blog/`; footer tidak menampilkan tautan Blog.
- Kolom **Produk & Layanan** menampilkan empat tautan aktif: **Bali Day Tours**, **Bali Tour Package**, **Activities Tour**, dan **Private Transport**. Dua item berikutnya tampil sebagai teks maintenance non-interaktif: **Attraction Ticket** dan **Car & Moto Bike Rentals**.
- Bali Day Tours menuju `/bali-day-tours.html`; Bali Tour Package menuju `/bali-tour-package.html`; Activities Tour menuju `/bali-activities-tour.html`; Private Transport menuju `/bali-private-transport.html`.
- Attraction Ticket dan Car & Moto Bike Rentals belum memiliki halaman siap-publikasi. Keduanya wajib berupa elemen teks, bukan anchor/button, tidak memiliki href, dan label `(Maintenance)` berukuran 9px. Jangan buat tautan placeholder atau area klik sebelum halaman siap.
- Penanganan navigasi SPA hanya boleh mengambil alih tautan yang benar-benar menunjuk dokumen entry `index.html` pada origin dan path homepage yang sama.
- Tautan ke direktori halaman mandiri seperti `/blog/` harus dibiarkan melakukan navigasi browser normal.
- URL publik yang sudah digunakan tetap dipertahankan; jangan mengubah struktur URL hanya untuk merapikan kode.

## Pemasangan dan pengecualian

- Halaman yang menggunakan kerangka global memuat `assets/js/global-shell.js` dan `assets/css/global-shell.css`.
- Skrip harus mempertahankan satu header yang sudah ada bila halaman memang menyediakannya, lalu memasang satu footer master.
- Checkout khusus dan halaman internal tertentu dapat dikecualikan dari kerangka global sesuai `MASTER/00-SYSTEM-MAP.md`. Jangan menambahkan footer ke checkout yang sengaja dibuat fokus pada penyelesaian pemesanan tanpa memeriksa alurnya.

## Pengujian regresi

`scripts/global-shell-smoke.mjs` menguji homepage, halaman Sewa Mobil yang memiliki header markup sendiri, dan artikel blog. Pengujian memastikan:
- Tepat satu header dan satu footer master tampil.
- Footer tidak memiliki tautan Blog; navigasi Blog di header tetap menuju katalog blog dan tidak tertangkap sebagai navigasi SPA homepage.
- Tidak ada uncaught page error pada halaman yang diuji.

Perubahan footer global wajib menjalankan validasi repository dan pengujian browser tersebut. Setelah deployment, periksa kembali URL publik dan hasil render pada ponsel serta desktop. Status workflow/deployment yang sukses saja bukan bukti bahwa tampilan sudah benar.

## Pembaruan layout footer — 30 Desember 2026

- Desktop memakai grid identitas, Produk & Layanan, Layanan Pelanggan, ruang fleksibel, dan Metode Pembayaran di kolom paling kanan.
- Footer menggunakan latar putih, teks slate/navy, garis pembatas abu-abu lembut, dan kartu pembayaran putih.
- Dua belas metode pembayaran ditampilkan sebagai kartu kecil dalam grid 3 kolom desktop dan 4 kolom mobile.
- Baris penutup memuat kredit di kiri dan ikon Instagram, Facebook, YouTube, TikTok di kanan; ikon yang ada dipertahankan sebagai ikon visual tanpa tautan placeholder.
- Pada tablet/mobile, layout menjadi dua kolom navigasi, identitas di atas, pembayaran setelah navigasi, dan baris kredit/sosial di bawah. Breakpoint terkecil diuji sampai 320px.
- Markup footer tetap hanya dirakit dari `assets/js/global-shell.js`; jangan membuat variasi footer per halaman.

## Audit isolasi footer — 30 Desember 2026

- Menghapus tautan Blog Bali Trans dari blok identitas footer sesuai keputusan terbaru; navigasi Blog pada header tetap dipertahankan.
- Menghapus selector `.bt-footer-blog-link` yang tidak lagi memiliki elemen pemakai dan selector `.bt-footer-payment-spacer` yang tidak memiliki node markup.
- Semua selector footer tetap berada dalam namespace `.bt-site-footer` / `.bt-footer-*`; aturan media query desktop, tablet, mobile, dan 320–380px adalah override responsif yang disengaja, bukan salinan footer per halaman.
- `assets/js/global-shell.js` tetap menjadi satu-satunya pembentuk markup footer. Footer tidak memiliki event handler khusus; interaksi header dan navigasi lain tetap terpisah.
- `assets/css/footer.css` berisi aturan legacy generik `.footer-link` dan `.footer-coming-soon`, bukan selector footer master. Tidak dihapus sebelum seluruh referensi HTML dipastikan karena berpotensi dipakai komponen legacy lain.
- `assets/css/global-shell.css` masih memuat gaya halaman informasi/About/Help selain kerangka global. Pemisahan file tersebut adalah pekerjaan arsitektur lintas halaman tersendiri; tidak dilakukan dalam perubahan kecil ini agar tidak mengubah urutan cascade atau tampilan halaman yang sudah disetujui.


## Penyelarasan lebar kerangka global — 30 Desember 2026

- Menetapkan lebar maksimum kerangka header dan footer bersama sebesar 1180px, mengikuti lebar konten utama homepage Bali Trans.
- Header dan footer menggunakan container terpusat dengan batas kiri/kanan yang sama pada desktop; lebar konten halaman yang lebih sempit, seperti artikel blog, tidak mengubah lebar kerangka global.
- Pada mobile, container footer mengikuti gutter 12px yang seirama dengan header mobile. Grid internal footer tetap responsif dan tidak dipaksa mengikuti lebar konten artikel.
- Perubahan dilakukan pada aturan dasar container bersama dan ukuran container footer yang sudah ada, bukan dengan menambahkan selector koreksi atau override halaman.
- Browser smoke test memeriksa kesamaan batas kiri/kanan container header dan footer pada seluruh halaman yang memuat kerangka bersama.
 

## Jarak sebelum footer — 30 Desember 2026

- Footer bersama memiliki jarak vertikal tambahan 30px dari konten sebelumnya melalui properti `margin-block-start` pada aturan dasar `.bt-site-footer`.
- Jarak ini merupakan bagian dari aturan global footer, bukan margin khusus per halaman atau spacer kosong.
- Setelah perubahan CSS, cache key stylesheet perlu diperbarui pada halaman yang memuat kerangka global dan tampilan publik wajib diperiksa; status deployment saja tidak dianggap verifikasi visual.


## Penyamaan background ruang atas footer — 30 Desember 2026

- Jarak 30px sebelum konten footer diterapkan sebagai `padding-block-start` pada `.bt-site-footer`, bukan margin luar.
- Dengan demikian, ruang tambahan menjadi bagian dari permukaan putih footer dan tidak memperlihatkan background elemen induk.
- Tidak menambahkan selector per halaman, pseudo-element, spacer, JavaScript, atau aturan background duplikat.
- Browser regression memeriksa `margin-top: 0px` dan `padding-top: 30px`; cache key stylesheet diperbarui pada halaman utama yang memuat shell.


## Jarak homepage sebelum garis footer — 30 Desember 2026

- Acuan jarak pada homepage adalah tepi bawah `.bt-benefit-band` (empat kartu benefit terakhir) ke garis batas atas `.bt-site-footer`, tepat 30px.
- Jarak menjadi tanggung jawab section terakhir homepage `.bt-why-section` melalui `padding-bottom:30px`, bukan margin atau padding tambahan pada footer.
- Footer tidak diberi margin/padding atas khusus untuk menghasilkan jarak tersebut; ini menjaga garis batas footer tetap menjadi awal permukaan footer.
- Browser regression mengukur jarak aktual kartu benefit ke garis footer dan memeriksa footer tetap tanpa margin/padding atas tambahan.


## Penyesuaian jarak homepage — 30 Desember 2026
- Jarak kosong antara bawah empat kartu benefit dan garis batas atas footer ditetapkan 40px agar tidak terlalu rapat.
- Perubahan hanya pada ruang setelah kartu (`.bt-why-section`); tidak mengubah ketebalan garis maupun jarak internal konten footer.


## Jarak responsif homepage sebelum footer — 30 Desember 2026
- Ruang antara bawah empat kartu benefit dan garis batas footer: 70px desktop, 50px mobile pada breakpoint 760px.
- Nilai diterapkan pada `.bt-why-section`; ketebalan border dan jarak internal footer tetap.


## Kunci lebar master kerangka global — 30 Desember 2026

- Token tunggal `:root --bt-shell-max-width: 1180px` di `assets/css/global-shell.css` adalah sumber ukuran maksimum untuk container header (`.bt-shell`) dan footer (`.bt-footer-inner`).
- Nilai 1180px adalah batas maksimum desktop yang dikunci; jangan mengganti nilai ini melalui CSS halaman, selector khusus halaman, inline style, atau override lokal.
- Header dan footer harus mempertahankan lebar serta posisi horizontal yang sama. Pada viewport yang lebih sempit, keduanya menyusut bersama mengikuti gutter responsif yang sudah ada; pada viewport desktop 1280px atau lebih, lebar konten keduanya tetap maksimal 1180px.
- Konten artikel/detail boleh memakai lebar baca yang lebih sempit. Lebar konten halaman tidak boleh diwariskan ke container header/footer.
- Perubahan pada token master hanya boleh dilakukan sebagai keputusan desain global yang disengaja, dengan pemeriksaan regresi seluruh halaman shell; bukan sebagai efek samping penataan halaman.
- Browser smoke test mengunci nilai token 1180px dan memastikan container header/footer masing-masing tetap 1180px serta sejajar pada viewport desktop 1280px.

## Shared horizontal grid

Footer inner width uses the same global shell tokens as the navbar and homepage content: 1180px maximum width, 26px desktop gutter, and 12px mobile gutter. Do not add footer-specific horizontal offsets or widths.


## Kontrak container master — 31 Desember 2026

Footer menggunakan container yang sama dengan navbar dan isi hero: maksimum 1180px, gutter desktop 26px, gutter mobile 12px. Aturan lebar berasal dari satu deklarasi container di `assets/css/global-shell.css`; selector footer tidak boleh mendefinisikan ulang lebar atau margin horizontalnya. Lihat [Master Shell Contract](../02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md).


## Penyelarasan Produk & Layanan — 2 Januari 2027

- Footer master menampilkan lima tautan: Bali Day Tours, Bali Tour Package, Bali Activities Tour, Bali Private Transport, dan Bali Attraction Ticket.
- Tautan katalog menggunakan halaman yang sudah tersedia. Bali Attraction Ticket sementara menuju bagian kategori katalog aktivitas (`/bali-activity/#kategori`), bukan halaman tiket terpisah yang belum ada.
- Browser smoke memeriksa teks, urutan, dan tujuan kelima tautan pada setiap halaman shared-shell.


## Koreksi status Produk & Layanan — 2 Januari 2027

- Empat produk yang sudah siap dan sedang dikembangkan bertahap tetap berupa tautan aktif: Bali Day Tours, Bali Tour Package, Activities Tour, Private Transport.
- Dua produk belum siap: Attraction Ticket dan Car & Moto Bike Rentals. Keduanya tampil sebagai teks non-klik dengan penanda `(Maintenance)` 9px; bukan link disabled yang masih memiliki href.
- Urutan item mengikuti urutan yang ditetapkan pengguna. Tidak menampilkan halaman maintenance sebagai tujuan navigasi.
