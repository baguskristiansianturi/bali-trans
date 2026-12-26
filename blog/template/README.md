# Template Artikel

Folder ini menyimpan template master artikel Bali Trans. Halaman contoh **Panduan Liburan ke Bali** adalah acuan desain dan implementasi untuk seluruh artikel berikutnya. `empty-article.html` adalah starter HTML kosong untuk menyiapkan naskah baru; untuk publikasi, tetap salin struktur lengkap `preview/index.html` agar seluruh komponen master ikut terbawa.

## Acuan wajib

1. **Duplikasi seluruh dokumen dan struktur DOM** dari `preview/index.html` sebagai basis artikel. Jangan membangun ulang halaman dari class CSS, ingatan, atau perkiraan.
2. Gunakan CSS master `assets/css/article-template.css` untuk isi editorial artikel.
3. Gunakan pembungkus luar bersama `../assets/css/blog-layout.css` pada halaman artikel dan preview. Pembungkus katalog dan artikel sama; lebar grid katalog mengikuti ruang isi, sedangkan lebar baca artikel dibatasi oleh kolom prose di dalam pembungkus itu.
4. Gunakan JavaScript master `assets/js/article-template.js`.
5. Header dan footer tetap memakai global shell situs; jangan menduplikasi CSS/JS shell.
6. Pertahankan semua ikon SVG, markup tombol, atribut aksesibilitas, wrapper, urutan komponen, dan elemen master. Ganti hanya data/konten artikel. Jangan menggambar ulang ikon atau membuat komponen pengganti.
7. Jangan membuat desain baru, stylesheet per artikel, script inline, atau override tambahan. Ganti konten artikel saja.
8. Sebelum mulai, baca `../AGENTS.md`, `../architecture/standar-editorial-seo-layout.md`, `../architecture/komponen-desain-artikel.md`, dan `../pustaka-blok/index.html`.
6. Preview memakai `noindex,nofollow,noarchive` dan tidak masuk sitemap.

Dokumentasi lengkap aturan font, ukuran, bobot, warna, grid, spacing, breakpoint, komponen, struktur HTML, dan perilaku JavaScript ada di [`ACUAN-DESAIN.md`](ACUAN-DESAIN.md).


## Gerbang SEO sebelum publikasi

Template preview adalah contoh struktur dan tetap noindex. Saat membuat artikel publik, lengkapi metadata canonical/Open Graph/Twitter, JSON-LD BlogPosting dan BreadcrumbList, serta data gambar sesuai standar SEO bagian 10. Pastikan satu H1, urutan H2/H3, posisi gambar yang kontekstual, alt dan dimensi asli, tautan valid, dan sitemap. Jangan mengubah desain visual untuk memenuhi aturan struktur ini.


## Alur naskah selesai → artikel siap publikasi

Setiap kali naskah tulisan sudah selesai dan akan dipublikasikan, buka `PANDUAN-PENULISAN-SEO.md` terlebih dahulu. Dokumen itu adalah lembar kerja wajib untuk menilai naskah, menyusun struktur heading, menentukan penempatan dan atribut gambar, mengisi metadata, membuat data terstruktur, serta memeriksa sitemap. Setelah semua data siap, masukkan konten ke salinan utuh `preview/index.html`. Jangan menganggap preview sebagai halaman publik; preview tetap noindex dan hanya menjadi master struktur.
