# One Day Tour — Design System Terpusat

## Sumber yang berwenang

- Struktur dan komponen HTML: one-day-tour-template.html.
- Visual style seluruh komponen One Day Tour: assets/css/pages/one-day-tour.css.
- Navigasi/header/footer/locale/sticky shell: assets/js/global-shell.js dan assets/css/global-shell.css.
- Interaksi carousel/review bersama: assets/js/pages/one-day-tour-interactions.js.
- Rendering turunan: scripts/one-day-tour-renderer.mjs dan scripts/build-one-day-tour-pages.mjs.

## Aturan perubahan

Desain halaman detail hanya boleh diubah pada master dan stylesheet keluarga. Halaman turunan bukan tempat untuk menambah/mengurangi markup, class, CSS, ikon, font, warna, grid, spacing, breakpoint, button, atau perilaku.

Setiap perubahan master di-render ulang ke semua data produk. Renderer harus clone node komponen yang ada di master untuk setiap daftar berulang. Renderer tidak boleh membentuk tag atau komponen visual alternatif menggunakan string HTML atau DOM builder baru.

JSON hanya menyimpan konten dan nilai konfigurasi produk. JSON tidak menentukan class, tag, icon glyph, warna, font, spacing, atau selector. Glyph ikon, ukuran, warna, posisi, wrapper, dan perilaku ikon ditentukan dari node serta CSS master.

Selector lokal pada stylesheet harus tetap berada dalam lingkup keluarga One Day Tour (root .one-day-tour-page atau body class khusus halaman bila dibutuhkan shell). Jangan menimpa komponen shared global dari stylesheet One Day Tour.

## Urutan struktur tetap

1. Hero
2. Tour Highlights
3. Tour Overview
4. Featured Destinations
5. Tour Itinerary
6. Tour Packages
7. Why Choose This Tour
8. Customer Reviews
9. Closing CTA
10. Related One Day Tours
11. Editorial Summary

FAQ adalah komponen .tour-faq-panel di dalam Why Choose This Tour, bukan section mandiri.

## Elemen yang harus diwariskan

- Typography: family, weight, size, line-height, letter spacing, text transform, warna.
- Visual system: background, foreground, border, radius, shadow, separator, state, focus ring.
- Components: hero, highlight, cards, itinerary timeline, info panel, package card, FAQ, review, CTA, related card, editorial.
- Icons: master-owned markup/glyph. Data produk tidak boleh menimpa class ikon.
- Layout/behavior: container width, grid, flex, order, spacing, sticky behavior milik shared shell, responsive breakpoints, overflow, carousel interaction.

## Data yang boleh berbeda

Konten dan jumlah item: teks, gambar/alt, jumlah destinasi, jumlah itinerary stop, catatan itinerary, rincian paket, inklusi/eksklusi, FAQ, ulasan, CTA target, dan daftar tur terkait. Perbedaan isi tidak boleh menghasilkan class atau kerangka layout per halaman.

## Pemeriksaan

- Semua turunan harus identik dengan output render master + JSON schema v3.
- Satu stylesheet lokal One Day Tour: assets/css/pages/one-day-tour.css.
- Tepat 11 section dalam urutan master; FAQ nested di Why Choose.
- Tidak boleh ada CSS inline, HTML di JSON, class/icon glyph di JSON, atau page-only visual override.
- Semua browser smoke One Day Tour harus lulus sebelum deploy dinyatakan tuntas.