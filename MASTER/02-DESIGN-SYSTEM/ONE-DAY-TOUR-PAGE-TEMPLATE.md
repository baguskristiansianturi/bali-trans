# One Day Tour — Design System

**Sumber markup:** \`one-day-tour-template.html\`
**Stylesheet halaman:** \`assets/css/pages/one-day-tour.css\`
**Shell global:** \`assets/css/global-shell.css\` dan \`assets/js/global-shell.js\`

## Batas kepemilikan

- Navbar, navigasi, menu mobile, locale, sticky behavior, hero shell bersama, dan footer dimiliki shared shell. Jangan membuat ulang atau menimpa geometri shell dari CSS One Day Tour.
- Layout dan komponen lokal One Day Tour dimiliki satu stylesheet keluarga, \`assets/css/pages/one-day-tour.css\`, dengan selector lokal scoped pada \`.one-day-tour-page\`.
- \`one-day-tour-template.html\` adalah satu-satunya master markup dan urutan section. \`bedugul-tour.html\` adalah satu produk turunan, bukan master alternatif.
- Tidak ada stylesheet tambahan khusus master/preview/Bedugul. Jangan memulihkan \`one-day-tour-master.css\`, \`one-day-tour-template.css\`, atau preview JS lama.

## Urutan section yang harus dipakai

1. Hero — \`.bt-hero.one-day-tour-hero\`
2. Tour Highlights — \`.tour-benefits\`
3. Tour Overview — \`.tour-description-section\`
4. Featured Destinations — \`.tour-places-section\`
5. Tour Itinerary — \`.tour-itinerary-section\`
6. Tour Packages — \`#tour-pricing\`
7. Why Choose This Tour — \`.tour-why-faq-section\`
8. Customer Reviews — \`.tour-reviews-section\`
9. Closing CTA — \`.tour-final-cta\`
10. Related One Day Tours — \`.tour-related-section\`
11. Editorial Summary — \`.tour-editorial-section\`

FAQ merupakan komponen \`<div class="tour-faq-panel">\` di dalam Why Choose This Tour, bukan section tersendiri.

## Kontrak komponen utama

- Hero: \`.bt-hero-bg\`, \`.bt-wrap.bt-hero-copy\`, \`.bt-hero-content\`, \`.tour-breadcrumb\`, \`.one-day-tour-hero-actions\`, \`.one-day-tour-booking-cta\`, \`.one-day-tour-itinerary-cta\`.
- Highlights: empat \`.tour-benefit\` dengan icon wrapper, \`<strong>\`, dan deskripsi.
- Overview: \`.tour-description-layout\`, \`.tour-description-copy\`, dan \`.tour-description-media\`.
- Destinations: \`.tour-section-heading\`, \`.tour-recommendation-row\`, \`.tour-recommendation-card\`, \`.tour-recommendation-media\`, dan \`.tour-recommendation-body\`.
- Itinerary: \`.tour-itinerary-layout\`, \`.tour-timeline\`, \`.tour-timeline-item\`, \`.tour-timeline-pin\`, \`.tour-timeline-time\`, \`.tour-timeline-copy\`, \`.tour-itinerary-note\`, dan \`.tour-info-panel\`.
- Packages: \`.tour-section-intro\`, \`.tour-pricing-layout\`, \`.tour-pricing-explainer\`, dua \`.tour-package-card\`, \`.one-day-tour-package-price\`, \`.one-day-tour-package-inclusions\`, dan \`.one-day-tour-package-cta\`.
- Why/FAQ: \`.tour-why-panel\`, \`.tour-why-list\`, \`.tour-faq-panel\`, dan \`.tour-faq-grid\`.
- Reviews: \`.tour-reviews-heading\`, \`.tour-reviews-track\`, \`.tour-review-card\`, \`.tour-review-avatar\`, \`.tour-review-author\`, dan \`.tour-review-quote\`.
- Related cards menggunakan \`.tour-recommendation-card\`; kartu tanpa tautan tujuan memakai \`.tour-recommendation-card-pending\`.
- Editorial: \`.tour-editorial-inner\`.

## Ketentuan visual

- Pertahankan nilai style, breakpoint, ukuran, grid, spacing, warna, tipografi, dan perilaku responsif yang sudah ada. Prompt perubahan harus menyebut bagian visual yang boleh diubah.
- Jangan menambahkan CSS override, selector khusus halaman produk, inline style, atau pengulangan selector yang sudah dimiliki stylesheet keluarga.
- Jangan mengubah komponen global untuk menyelesaikan masalah lokal One Day Tour.
- Variasi data (jumlah destinasi, agenda, item FAQ/rekomendasi, isi paket, teks, foto, ikon) tidak boleh mengubah class komponen/layout yang digunakan stylesheet.

## Validasi

- Master dan turunan harus lulus \`scripts/one-day-tour-master-smoke.mjs\` serta \`scripts/one-day-tour-page-sync-smoke.mjs\`.
- Pengujian browser keluarga One Day Tour harus mencakup 320, 390, 768, dan 1280 px.
- Satu-satunya stylesheet keluarga yang boleh tampil pada master/produk adalah \`assets/css/pages/one-day-tour.css\`; shared shell tetap dimuat terpisah.
- FAQ tidak boleh menjadi section kedua belas.

Dokumen ini menggantikan arahan lama tentang desain ulang hero yang tertunda, 12 section, master Bedugul, stylesheet khusus preview, dan runtime preview renderer.