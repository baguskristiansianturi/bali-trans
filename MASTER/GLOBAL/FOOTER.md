# GLB-002 — Master Footer

**Status penerapan:** AKTIF — SUMBER BERSAMA  
**Sumber markup dan logika:** `assets/js/global-shell.js`  
**Sumber gaya:** `assets/css/global-shell.css`

## Prinsip

Footer publik dibuat dari satu sumber bersama. Jangan menyalin markup footer ke HTML halaman, membuat variasi footer per halaman, atau menambahkan CSS override lokal untuk mengubah footer global. Perubahan struktur, label, dan tujuan tautan dilakukan pada sumber master.

## Struktur yang diterapkan

1. Identitas Bali Trans, deskripsi singkat, dan tautan Tentang Kami.
2. Navigasi **Jelajah**: Destinasi, Aktivitas & Pengalaman, dan Blog Bali Trans.
3. Navigasi **Layanan Pelanggan**: Bantuan, Kontak Kami, Member Area, Konfirmasi Pesanan, Syarat & Ketentuan, dan Kebijakan Privasi.
4. Navigasi **Produk & Layanan**: One Day Tour, Paket Wisata Multi-Hari, Transportasi Privat, Transfer Bandara, Transfer Pelabuhan, dan Sewa Mobil Bali. Tiket Atraksi masuk kelompok ini setelah katalog tiket/transaksi benar-benar aktif; saat ini tidak ditautkan karena halaman tiket masih placeholder noindex.
5. Area media sosial.
6. Metode pembayaran.
7. Baris hak cipta dan penutup.

## Aturan rute

- Semua tautan footer dirakit dari objek rute bersama di `assets/js/global-shell.js`.
- Tautan **Blog Bali Trans** harus menuju katalog blog di `/blog/`, bukan rute SPA homepage.
- Tautan **Aktivitas & Pengalaman** harus menuju satu katalog kanonis `/things-to-do-bali.html`; jangan menambahkan tautan katalog Activity/Experience/Adventure yang terpisah.
- Jangan menampilkan halaman placeholder `noindex` sebagai jalur utama footer. Halaman tiket atraksi saat ini belum aktif dan tidak ditautkan dari footer.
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
- Tautan Blog Bali Trans menuju katalog blog.
- Klik tautan blog tidak tertangkap sebagai navigasi SPA homepage.
- Tidak ada uncaught page error pada halaman yang diuji.

Perubahan footer global wajib menjalankan validasi repository dan pengujian browser tersebut. Setelah deployment, periksa kembali URL publik dan hasil render pada ponsel serta desktop. Status workflow/deployment yang sukses saja bukan bukti bahwa tampilan sudah benar.

## Pembaruan layout footer — 30 Desember 2026

- Desktop memakai satu grid identitas, Produk & Layanan, Layanan Pelanggan, ruang fleksibel, dan Metode Pembayaran di kolom paling kanan.
- Footer menggunakan latar putih, teks slate/navy, garis pembatas abu-abu lembut, dan kartu pembayaran putih.
- Dua belas metode pembayaran ditampilkan sebagai kartu kecil dalam grid 3 kolom desktop dan 4 kolom mobile.
- Baris penutup memuat kredit di kiri dan ikon Instagram, Facebook, YouTube, TikTok di kanan; ikon media sosial yang dipakai tetap sama.
- Pada lebar tablet/mobile, layout menjadi dua kolom navigasi, identitas di atas, pembayaran setelah navigasi, dan baris kredit/sosial di bawah. Breakpoint terkecil diuji sampai 320px.
- Markup footer tetap hanya dirakit dari `assets/js/global-shell.js`; jangan membuat variasi footer per halaman.
