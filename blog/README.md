# Blog Bali Trans

> **ATURAN WAJIB AI/PENGEMBANG:** Sebelum membuat atau memperbarui artikel, baca [Standar Editorial, SEO, dan Layout](architecture/standar-editorial-seo-layout.md). Standar versi terbaru yang berstatus **FINAL BERLAKU** wajib diikuti.


Modul blog terpisah. Tahap ini menyediakan route uji pada `/blog/` dan `/blog/contoh-artikel/` agar navigasi mobile dapat diperiksa sebelum desain final dibuat.

- Homepage katalog sementara: `index.html`
- Artikel uji navigasi: `contoh-artikel/index.html`
- Pratinjau template LDP: `template/preview/index.html` (khusus pengembangan, `noindex,nofollow,noarchive`)
- Template LDP bersama: `assets/css/article.css`
- CSS dan JS khusus blog: `assets/css/`, `assets/js/`
- Shell global: menggunakan `assets/js/global-shell.js` dan `assets/css/global-shell.css`
- Semua selector isi blog di-scope; tidak ada perubahan desain halaman layanan.
- Tautan Blog pada shell global diarahkan ke `blog/`.
- Halaman uji menggunakan `noindex,follow`; hapus noindex saat desain dan konten siap dipublikasikan.
- Artikel lama `pantai-kuta-bali` dipertahankan tanpa perubahan.

Desain katalog dan LDP final belum dibuat pada tahap pengujian jalur ini.
