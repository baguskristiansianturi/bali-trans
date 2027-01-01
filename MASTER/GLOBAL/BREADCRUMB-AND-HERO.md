# GLB-007 / GLB-008 — Pemetaan Breadcrumb dan Hero

**Status penerapan:** HERO — MASTER GLOBAL DITETAPKAN; BREADCRUMB — KONTEN PER HALAMAN  
**Status persetujuan:** BELUM DICATAT DI MASTER INI  
**Sumber terkait:**
- `assets/js/views/detail.js`
- `assets/js/views/home.js`
- `assets/js/views/discovery.js`
- `assets/js/views/articles.js`
- HTML halaman mandiri dan CSS khusus halaman

## A. Breadcrumb / Penunjuk Lokasi Halaman

Breadcrumb visual tersedia pada pembentuk tampilan detail Dolphin Tour di `assets/js/views/detail.js` (kelas `.dolphin-breadcrumb`).

Metadata rute di `assets/js/navigation.js` juga membuat informasi breadcrumb untuk data terstruktur. Breadcrumb data terstruktur tidak sama dengan komponen breadcrumb yang terlihat oleh pengunjung.

Kesimpulan saat ini:
- Komponen visual breadcrumb universal belum ditetapkan dalam inventaris Master saat ini.
- Jangan menambahkan breadcrumb ke semua halaman berdasarkan asumsi.
- Penggunaan per halaman dan pengecualiannya harus dipetakan sebelum menetapkan standar breadcrumb bersama.

## B. Hero / Bagian Pembuka Halaman

Keputusan terbaru: hero visual utama menggunakan satu master yang mengikuti homepage Bali Trans. Sumber geometri dan responsive rules adalah `assets/css/global-shell.css` dengan selector `.bt-hero`, `.bt-hero-bg`, `.bt-hero-copy`, dan `.bt-hero-content`.

- Background hero full-width pada parent; isi hero memakai container terpusat yang sama dengan navbar dan footer.
- Lebar isi 70% desktop dan 100% mobile, selalu rata kiri pada garis container master.
- Tinggi, padding, overlay, object-fit, object-position, dan breakpoint berasal dari stylesheet master; tidak boleh diulang di CSS halaman.
- Breadcrumb, label, judul, deskripsi, CTA, dan kredit foto merupakan konten yang boleh berbeda per halaman, tetapi ditempatkan di dalam `.bt-hero-content`.
- Tidak boleh ada selector lokal `.bt-hero*` atau class legacy hero yang menimpa geometri master.
- Pengecualian hanya boleh dicatat bila ada alasan produk yang disetujui; bukan karena implementasi halaman lama.
- Rincian normatif: [Master Shell Contract](../02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md).

## Kebutuhan Pemetaan Berikutnya

Ketika pola halaman diperiksa dan disetujui, catat aturan hero/breadcrumb pada dokumen kelompok halaman tersebut dan hubungkan dari dokumen ini. Berkas ini merupakan peta penerapan saat ini, bukan instruksi desain baru.


## Pembaruan implementasi — 31 Desember 2026

Audit menemukan `.bt-hero > .bt-hero-copy` pernah menimpa `.bt-wrap` dengan `width:100%`, `max-width:none`, dan `margin:0`. Ini menghilangkan centering container dan menggeser konten ke tepi kiri viewport. Aturan tersebut dihapus; hero memakai `width:100%` dan inner wrapper tetap menggunakan container master. Regression sekarang mengukur alignment kiri/kanan terhadap navbar dan footer, bukan hanya membandingkan tinggi hero.


## Temuan lanjutan Bedugul — 31 Desember 2026

Selain aturan lebar `.bt-hero-copy` yang pernah membatalkan container master, ditemukan ketidakcocokan kelas kredit foto: HTML menggunakan `.bedugul-hero-photo-credit`, sedangkan CSS mengatur `.dolphin-hero-photo-credit`. Kredit foto yang gagal diposisikan absolut tetap masuk ke alur flex hero dan mengambil lebar dari container. Selector CSS telah disamakan dengan kelas HTML; regression memastikan kredit foto benar-benar absolut dan tidak menyusutkan isi hero.

## Penerapan halaman Sewa Mobil — 31 Desember 2026
- `sewa-mobil-bali.html` sekarang menggunakan hero master homepage dengan struktur `.bt-hero > img.bt-hero-bg + .bt-wrap.bt-hero-copy > .bt-hero-content`.
- Form pencarian tanggal dan jumlah penumpang tetap berada di dalam `.bt-hero-content`; stylesheet halaman hanya mengatur tampilan form tersebut, tidak mengatur geometri hero master.
- Tidak ada overlay foto keluarga atau selector `.bt-home-hero` legacy pada halaman rental.


## Implementasi enam halaman layanan pelanggan — 1 Januari 2027

- Bantuan, Kontak Kami, Member Area, Konfirmasi Pesanan, Syarat & Ketentuan, dan Kebijakan Privasi memakai struktur hero master .bt-hero dengan wrapper .bt-wrap.bt-hero-copy dan .bt-hero-content.
- Variasi .bt-customer-hero didefinisikan hanya di assets/css/global-shell.css: tinggi mengikuti isi, lebar isi 70% desktop/100% mobile, selalu rata kiri pada container navbar/footer 1180px.
- Ruang bawah hero 70px desktop dan 52px mobile untuk menjaga ritme dari deskripsi singkat ke konten halaman.
- Breadcrumb, label, judul, dan deskripsi berada dalam .bt-hero-content; tidak ada offset lokal per halaman.
- Member Area menggunakan navbar/footer global-shell.js dan stylesheet global yang sama; meta bt-public-site-url menjaga seluruh tautan navigasi menuju situs publik GitHub Pages.
