# GLB-001 — Master Navbar / Header Bersama

**Status penerapan:** SUDAH DITERAPKAN  
**Status persetujuan:** BELUM DICATAT DI MASTER INI  
**Sumber markup/logika utama:** `assets/js/global-shell.js`  
**Sumber gaya bersama utama:** `assets/css/global-shell.css`  
**Gaya/perilaku terkait:** `assets/css/navigation.css`, `assets/js/interactions.js`  
**Versi yang diperiksa:** `a8d4282293d98923ecf160f52d95fe6168dd905d`

## Tujuan

Menyediakan identitas website, pintu masuk navigasi, dan kontrol alat bantu bersama untuk halaman yang menggunakan kerangka global.

## Penanda Merek Saat Ini

- Teks merek yang diatur di `global-shell.js`: **Bali Trans**.
- Penanda saat ini dibuat dari huruf pertama nama merek (huruf “B”) di dalam elemen yang diberi gaya.
- Catatan ini belum mengidentifikasi aset gambar logo terpisah yang telah disetujui. Jangan mengganti penanda atau membuat logo baru tanpa permintaan yang jelas.

## Elemen Header Saat Ini

| Elemen | Penerapan saat ini | Catatan |
|---|---|---|
| Tautan merek/logo | `.bt-brand` | Mengarah ke halaman utama; penanda berupa huruf B dan teks merek |
| Bahasa/mata uang | `.bt-locale-control`, `#localeButton` | Dropdown pilihan bahasa dan mata uang; desktop menampilkan ID | IDR atau EN | USD |
| Recently viewed | `[data-shell-action="recent"]` dalam `.bt-desktop-utilities` | Membuka riwayat item yang baru dilihat |
| Wishlist | `[data-shell-action="wishlist"]` dalam `.bt-desktop-utilities` | Membuka wishlist |
| Blog | `.bt-desktop-utilities` | Tautan ke katalog Blog |
| Help | `.bt-desktop-utilities` | Tautan ke halaman Help |
| Log in | `.bt-login-link` | Ikon akun dan label Log in; menuju Member Area |
| Menu hamburger | `#mobileMenuButton` | Hanya tampil pada mobile; membuka panel menu tersendiri `#mobileMenuPanel` |

## Isi Menu Perangkat Seluler

Tautan menu dibuat dari daftar tautan bersama:
- Beranda
- Destinasi
- Wisata
- Layanan transportasi
- Panduan wisata
- Tentang
- Kontak

Area akun pada menu perangkat seluler mencakup:
- Tombol/tautan masuk;
- Tombol keluar jika sesuai;
- Petunjuk pendaftaran dan tautan Daftar.

Khusus halaman utama SPA, terdapat tindakan menu tambahan:
- Bantuan
- Daftar keinginan dengan jumlah item
- Baru dilihat

## Catatan Desktop dan Perangkat Seluler

**Kontrak aktif 31 Desember 2026:** navbar utama desktop 55px + secondary navigation 40px (total 95px); pada mobile hanya navbar utama 55px. Semua inner shell menggunakan container master maksimum 1180px, gutter desktop 26px dan mobile 12px. Sumber aturan final berada di `MASTER/02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md`.

- Header menggunakan `.bt-site-header` dan `position: sticky; top: 0` dengan z-index 1000 di `global-shell.css`, pada desktop dan mobile.
- Catatan ukuran historis 68px/78px di bawah ini sudah tidak berlaku; gunakan spesifikasi aktif 55px + 40px desktop dan 55px mobile.
- Tombol hamburger hanya tampil hingga lebar 767px; desktop menggunakan baris utilitas tanpa hamburger.
- Navigasi utilitas desktop aktif melalui `.bt-desktop-utilities`; tidak ada menu kategori desktop paralel.
- Menu perangkat seluler mempertahankan panel hamburger tersendiri, kisi kategori/shortcut, dan area akun.
- Pada lebar hingga 380px, tindakan header dan label obrolan langsung menggunakan gaya yang lebih ringkas.

## Perilaku dan Ketergantungan

- Tujuan rute bersama diatur dalam objek `routes` pada `global-shell.js`. Menu discovery harus mengarah ke satu hub kanonis per jenis informasi: Destinasi, Aktivitas & Pengalaman, Paket Wisata, dan Blog. Jangan membuat menu paralel Activity, Adventure, Experience, atau Things to Do.
- Label dan tujuan tautan menu dibuat dari daftar `links` di berkas yang sama.
- Interaksi pencarian, akun, bahasa/wilayah, dan menu seluler dihubungkan melalui perilaku aplikasi bersama; periksa `assets/js/interactions.js` sebelum mengubahnya.
- Kerangka bersama disisipkan oleh `global-shell.js`; jangan menggandakan markup header di halaman masing-masing.
- Gaya header digunakan bersama; jangan menimpanya dari CSS halaman yang tidak terkait.

## Pengecualian

- Halaman checkout sengaja tidak menggunakan kerangka bersama atau menyembunyikannya pada mode checkout. Lihat `MASTER/00-SYSTEM-MAP.md` dan `ARCHITECTURE.md`.
- Halaman utama SPA juga memiliki navigasi bawah perangkat seluler terpisah; bagian tersebut bukan bagian dari navbar.

## Dampak Perubahan

Dampak tinggi. Perubahan dapat memengaruhi rute SPA dan halaman mandiri yang memuat kerangka bersama. Sebelum mengubah:
1. Baca `SOP.md`, `ARCHITECTURE.md`, dan Master ini.
2. Identifikasi semua halaman yang memuat kerangka bersama.
3. Pastikan ruang lingkup permintaan dengan Mas Bagus.
4. Uji ulang navigasi desktop/seluler, pencarian, akun, dan kontrol bahasa.
5. Uji pengecualian checkout dan navigasi bawah SPA.
6. Perbarui Master ini serta daftar repository/serah terima jika diperlukan.

## Kekurangan yang Diketahui — Dokumentasi Saja

- Aset/spesifikasi logo yang benar-benar disetujui belum dicatat di sini.
- Susunan navigasi utama desktop yang diharapkan perlu dikonfirmasi terhadap halaman yang tayang.
- Kumpulan ikon final yang disetujui, ukuran area sentuh, dan perilaku tablet terperinci belum dicatat sebagai standar tetap.
- Pemeriksaan visual pada perangkat nyata tidak boleh diklaim hanya berdasarkan pemeriksaan kode.

## Rute fokus yang berlaku — 24 Desember 2026

- Destinasi: hub destinasi SPA yang sudah ada.
- Aktivitas: satu katalog kanonis /things-to-do-bali.html.
- Paket Tour: katalog Paket Wisata Multi-Hari /paket-wisata-bali.html.
- Sewa Mobil: /sewa-mobil-bali.html.
- Blog: katalog /blog/.

Jangan mengarahkan Paket Tour ke SPA generik ?page=packages. Route lama tersebut sekarang diteruskan ke katalog One Day Tour /full-day-tour-bali.html. One Day Tour dan Multi-Day Tour adalah dua jenis produk berbeda dan tidak boleh saling menggantikan.


## Pembaruan menu desktop dan sticky header — 30 Desember 2026

- Desktop memakai satu baris utilitas di sisi kanan logo, berurutan: pemilih bahasa/mata uang (**ID | IDR** atau **EN | USD**), **Recently viewed**, **Wishlist**, **Blog**, **Help**, dan **Log in** dengan ikon akun.
- Dropdown bahasa mempertahankan sinkronisasi bahasa dan mata uang yang sudah ada; pilihan Indonesia menampilkan IDR dan English menampilkan USD.
- Menu kategori desktop lama tidak ditampilkan pada header. Navigasi kategori dan pintasan mobile tetap berada di panel hamburger tersendiri; struktur serta perilaku panel mobile tidak diubah.
- Tombol hamburger hanya tampil pada breakpoint mobile. Desktop menggunakan tautan utilitas tanpa hamburger.
- Header bersama sticky pada desktop dan mobile, termasuk homepage dan variasi halaman rental.
- Sumber markup tetap `assets/js/global-shell.js`; seluruh aturan header berada di `assets/css/global-shell.css`. Tidak ditambahkan modul JavaScript atau stylesheet baru.
- Pengujian responsive dan deployment dicatat setelah workflow selesai; inspeksi visual manual tetap menjadi pemeriksaan terpisah.

- Cache-busting versions for the shared global shell CSS and JS were updated in the SPA entry point so the new desktop layout and sticky behavior are not masked by stale browser assets.

- Regression coverage: `scripts/homepage-layout-smoke.mjs` now asserts sticky positioning after scroll at 390px and 1280px, checks desktop utility visibility and mobile hamburger visibility, and opens the existing mobile menu.

- Desktop hamburger visibility is controlled by the shared desktop breakpoint; the homepage-specific mobile button sizing rule does not force it to display on desktop.

- Remove the earlier homepage-header forced hamburger display declaration as well; the shared desktop breakpoint is the single authority for hiding the hamburger above 767px.


## Penyempurnaan warna ikon utilitas desktop — 30 Desember 2026

- Warna ikon SVG pada Recently viewed, Wishlist, Blog, Help, dan Log in dibuat lebih lembut (`#a7b2bd`) agar perhatian visual lebih tertuju pada label teks.
- Saat hover, ikon bergeser sedikit ke abu-biru (`#93a3b2`); warna teks, ukuran ikon, ketebalan garis, jarak, urutan, dan perilaku tautan tidak diubah.
- Perubahan hanya berlaku pada ikon utilitas desktop. Struktur dan tampilan menu hamburger mobile tidak disentuh.


## Penyatuan dengan Master Shell — 31 Desember 2026

- Container navbar memakai rumus yang sama dengan isi hero, mega menu, dan footer: maksimum 1180px dengan gutter desktop 26px/mobile 12px.
- Navbar dan perilakunya tetap satu implementasi melalui `global-shell.js`; jangan membuat varian halaman baru untuk meniru homepage.
- Regression wajib membandingkan garis kiri/kanan navbar terhadap hero dan footer pada setiap halaman yang memakai master.

## Migrasi halaman Sewa Mobil — 31 Desember 2026
- `sewa-mobil-bali.html` tidak lagi menyimpan markup navbar lama di HTML. Karena tidak ada `.bt-site-header` lokal, `global-shell.js` memasang header master lengkap termasuk utilitas desktop, secondary navigation, mega menu, dan panel mobile.
- Footer juga tetap disisipkan oleh shared shell; halaman rental tidak membuat header/footer sendiri.
- Regresi shared shell mencakup halaman rental untuk memastikan tepat satu header/footer, alignment container, dan perilaku desktop/mobile.


## Enam halaman layanan pelanggan — 1 Januari 2027

- Rute ?page=help, ?page=contact, ?page=order-confirmation, ?page=terms, ?page=privacy, dan portal /member/ memakai satu implementasi navbar/footer dari assets/js/global-shell.js.
- Member Area memuat file global shell yang sama dari aset publik GitHub Pages, bukan markup navbar lokal; bt-public-site-url memastikan link Beranda, Bantuan, Blog, dan footer mengarah ke domain situs publik.
- Jangan mengembalikan header/footer lokal pada member/index.html atau menambah varian navbar pada renderer SPA.
