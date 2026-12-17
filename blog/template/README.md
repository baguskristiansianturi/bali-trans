# Template Artikel

Folder ini menyimpan template master artikel Bali Trans. Halaman contoh **Panduan Liburan ke Bali** adalah acuan desain dan implementasi untuk seluruh artikel berikutnya.

## Acuan wajib

1. **Duplikasi seluruh dokumen dan struktur DOM** dari `preview/index.html` sebagai basis artikel. Jangan membangun ulang halaman dari class CSS, ingatan, atau perkiraan.
2. Gunakan CSS master `assets/css/article-template.css`.
3. Gunakan JavaScript master `assets/js/article-template.js`.
4. Header dan footer tetap memakai global shell situs; jangan menduplikasi CSS/JS shell.
5. Pertahankan semua ikon SVG, markup tombol, atribut aksesibilitas, wrapper, urutan komponen, dan elemen master. Ganti hanya data/konten artikel. Jangan menggambar ulang ikon atau membuat komponen pengganti.
6. Jangan membuat desain baru, stylesheet per artikel, script inline, atau override tambahan. Ganti konten artikel saja.
7. Sebelum mulai, baca `../AGENTS.md`, `../architecture/standar-editorial-seo-layout.md`, `../architecture/komponen-desain-artikel.md`, dan `../pustaka-blok/index.html`.
6. Preview memakai `noindex,nofollow,noarchive` dan tidak masuk sitemap.

Dokumentasi lengkap aturan font, ukuran, bobot, warna, grid, spacing, breakpoint, komponen, struktur HTML, dan perilaku JavaScript ada di [`ACUAN-DESAIN.md`](ACUAN-DESAIN.md).
