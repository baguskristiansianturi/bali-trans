# Blog Bali Trans

Modul blog terpisah. Seluruh pengembangan isi blog harus mengikuti standar editorial dan desain yang tersimpan di folder ini. Standar aktif saat ini: versi 1.1 (17 Desember 2026).

## Acuan wajib sebelum mengerjakan artikel

1. Baca `architecture/standar-editorial-seo-layout.md` sebagai pedoman utama ukuran, font, warna, layout, jarak, penulisan, SEO, responsif, dan isolasi.
2. Periksa contoh visual dan nama blok di [Pustaka Blok](/bali-trans/blog/pustaka-blok.html).
3. Gunakan template artikel bersama di `template/`; jangan membuat sistem layout baru untuk setiap artikel.
4. Jika ada aturan baru yang disetujui, perbarui dokumen standar terlebih dahulu. Versi terbaru menjadi acuan.

## Struktur

- `index.html` — homepage/katalog blog.
- `{slug}/index.html` — halaman artikel.
- `template/` — template dan preview editorial.
- `pustaka-blok.html` — katalog visual blok konten reusable.
- `architecture/` — standar editorial, SEO, desain, dan arsitektur.
- `components/` — dokumentasi komponen blog.
- `assets/css/` dan `assets/js/` — aset khusus blog.

## Aturan halaman internal

- Pustaka Blok: `/blog/pustaka-blok.html` — wajib `noindex,nofollow,noarchive`.
- Preview template: `/blog/template/preview/` — wajib `noindex,nofollow,noarchive`.
- Halaman internal tidak boleh masuk sitemap, kategori, kartu artikel, atau pencarian internal.
- Halaman artikel publik tetap mengikuti aturan SEO di dokumen standar.
- Jangan mengubah homepage, navbar/footer global, atau halaman layanan saat mengerjakan pustaka blok.
- Shell global memakai `assets/js/global-shell.js` dan `assets/css/global-shell.css`; jangan membuat duplikat navbar/footer.
- Seluruh selector dan interaksi khusus blog wajib terisolasi agar tidak memengaruhi halaman lain.
