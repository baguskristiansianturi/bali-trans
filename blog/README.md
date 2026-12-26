# Blog Bali Trans

Modul blog terpisah. Seluruh pengembangan isi blog harus mengikuti standar editorial dan desain yang tersimpan di folder ini. Standar aktif saat ini: versi 1.6 (17 Desember 2026).

## Gerbang wajib sebelum mengerjakan artikel

**Baca `blog/AGENTS.md` terlebih dahulu.** File tersebut adalah instruksi wajib untuk setiap pembuatan, migrasi, dan perubahan artikel; pekerjaan tidak boleh dimulai sebelum seluruh sumber acuan dibaca.

## Acuan wajib sebelum mengerjakan artikel

1. Baca `architecture/standar-editorial-seo-layout.md` sebagai pedoman utama editorial, desain, dan SEO struktural. Aturan SEO mencakup metadata, heading, isi, posisi dan atribut gambar, tautan, JSON-LD, indeksasi, serta sitemap.
2. Periksa contoh visual dan nama blok di [Pustaka Blok](/bali-trans/blog/pustaka-blok.html).
3. Duplikasi seluruh struktur HTML dari `template/preview/index.html` sebagai basis; pertahankan semua komponen, ikon SVG, atribut, dan urutannya. Ganti hanya konten/data artikel. Ikuti prosedur wajib di `AGENTS.md` dan `template/README.md`.
4. Untuk alur dari naskah selesai sampai publikasi, wajib gunakan `template/PANDUAN-PENULISAN-SEO.md` sebagai lembar kerja editorial dan checklist penerbitan.
5. Jika ada aturan baru yang disetujui, perbarui dokumen standar terlebih dahulu. Versi terbaru menjadi acuan. Semua artikel publik wajib melewati checklist SEO struktural pada bagian 10 sebelum deploy. Setiap perubahan master wajib dimigrasikan ke seluruh artikel publik yang sudah terbit; isi tulisan dipertahankan dan hanya struktur template/SEO yang diperbarui. Validator otomatis berjalan melalui SEO Monitor.

## Struktur

- `index.html` — homepage/katalog blog.
- `{slug}/index.html` — halaman artikel.
- `template/` — template dan preview editorial.
- `pustaka-blok.html` — katalog visual blok konten reusable.
- `architecture/` — standar editorial, SEO, desain, dan arsitektur.
- `components/` — dokumentasi komponen blog.
- `assets/css/blog-layout.css` — pembungkus halaman bersama untuk katalog dan artikel (lebar maksimum, gutter, dan aturan shell blog).
- `assets/css/` dan `assets/js/` — aset khusus blog; `blog.css` hanya mengatur katalog, sedangkan CSS master artikel hanya mengatur isi editorial.
- `assets/images/` — foto editorial lokal dan placeholder gambar; hindari sumber gambar eksternal saat halaman dirender.

## Aturan halaman internal

- Pustaka Blok: `/blog/pustaka-blok.html` — wajib `noindex,nofollow,noarchive`.
- Preview template: `/blog/template/preview/` — wajib `noindex,nofollow,noarchive`.
- Halaman internal tidak boleh masuk sitemap, kategori, kartu artikel, atau pencarian internal.
- Halaman artikel publik tetap mengikuti aturan SEO di dokumen standar.
- Jangan mengubah homepage, navbar/footer global, atau halaman layanan saat mengerjakan pustaka blok.
- Shell global memakai `assets/js/global-shell.js` dan `assets/css/global-shell.css`; jangan membuat duplikat navbar/footer.
- Seluruh selector dan interaksi khusus blog wajib terisolasi agar tidak memengaruhi halaman lain.
