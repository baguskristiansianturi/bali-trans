# Pustaka Desain Artikel Bali Trans

Dokumen panduan internal untuk menjaga konsistensi seluruh artikel. Tidak ditampilkan kepada pengunjung.

## Tujuan
- Halaman `blog/template/preview/` menjadi pustaka contoh tata letak, bukan artikel cerita.
- Penulis dapat membuka daftar isi dan memilih contoh yang dibutuhkan: tipografi, paragraf, kutipan, catatan, gambar, kartu destinasi, fitur, itinerary, harga, tabel, daftar, penutup, dan artikel terkait.
- Setiap contoh menunjukkan pola penyajian yang dapat dipilih dan disesuaikan dengan kebutuhan tulisan.
- Halaman pustaka wajib tetap noindex dan tidak dimasukkan ke sitemap, daftar artikel, kategori, atau pencarian internal.

## Prinsip tampilan
- Gunakan Inter untuk isi, metadata, label, tabel, dan kontrol; Playfair Display untuk judul editorial.
- Warna dasar putih, navy kehijauan, sea-green lembut, dan abu-abu hangat.
- Hindari border berlebihan, warna mencolok, ikon kartun, dan teks yang terlalu tebal.
- Mobile-first; isi nyaman dibaca pada layar kecil dengan ukuran sekitar 12–15 px dan jarak baris lega.
- Semua selector halaman pustaka berada dalam lingkup `.bt-library-page` agar tidak mengubah halaman lain.

## Aturan responsif wajib
- Semua elemen grid menggunakan kolom `minmax(0,1fr)`; anak grid/flex diberi `min-width:0`.
- Semua gambar, video, dan SVG dibatasi `max-width:100%`; gambar konten menggunakan `width:100%; height:auto` atau rasio gambar yang eksplisit.
- Tidak boleh ada gambar dengan lebar intrinsik yang membuat viewport melebar.
- Halaman utama tidak boleh mengalami overflow horizontal. Overflow horizontal hanya diperbolehkan pada galeri dan pembungkus tabel masing-masing.
- Galeri menggunakan `overflow-x:auto`, `overscroll-behavior-x:contain`, dan scroll-snap.
- Tabel lebar dibungkus elemen tersendiri dengan `overflow-x:auto`; jangan memaksa seluruh halaman melebar.
- Pada layar kecil, kartu, kolom harga, fitur, dan daftar terkait harus turun menjadi satu atau dua kolom sesuai keterbacaan.
- Periksa pada lebar 360 px, 390 px, 430 px, tablet, dan desktop sebelum menyatakan tampilan responsif.

## Pola tata letak
1. Tipografi: judul utama, deck, H2/H3, metadata, caption.
2. Paragraf: pembuka, informatif, penekanan.
3. Kutipan: sederhana, aksen, bidang lembut.
4. Catatan: tips, informasi, catatan singkat.
5. Gambar: gambar lebar, dua gambar, galeri geser.
6. Kartu destinasi: kartu foto dan kartu horizontal.
7. Fitur: ikon dan keunggulan, daftar bernomor.
8. Urutan: timeline harian dan langkah.
9. Harga: kartu pilihan dan daftar harga.
10. Tabel: tabel perbandingan dan rincian.
11. Daftar: bullet, bernomor, checklist.
12. Penutup: ringkasan, ajakan, artikel terkait.

## Penggunaan dalam artikel
- Gunakan hanya pola yang mendukung isi artikel; tidak perlu memasukkan semua pola ke setiap artikel.
- Ganti semua teks contoh, foto, alt text, angka, tanggal, dan tautan dengan data artikel yang benar.
- Contoh harga pada pustaka hanya contoh tampilan, bukan harga resmi.
- Setiap foto informatif wajib memiliki alt text deskriptif.
- Jangan menggunakan tautan placeholder atau data yang belum diverifikasi pada artikel publik.
- Pertahankan heading berurutan dan teks yang mudah dipindai.

## JavaScript
- `blog/assets/js/article.js` hanya menangani tombol galeri.
- Setiap galeri harus memiliki targetnya sendiri melalui atribut `data-gallery-target`.
- Tidak menggunakan library besar untuk interaksi sederhana.

## Isolasi dan perubahan
- Perubahan pada pustaka hanya boleh menyentuh file di folder blog yang relevan.
- Jangan mengubah homepage atau halaman layanan saat memperbaiki pustaka.
- Saat memperbarui pola desain, periksa halaman artikel yang sudah menggunakan pola tersebut.
