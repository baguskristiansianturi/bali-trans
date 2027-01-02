# One Day Tour — Kontrak Master Aktif

**Status:** Aktif dan menjadi satu-satunya standar struktur keluarga One Day Tour.
**Master:** \`one-day-tour-template.html\`
**Stylesheet keluarga:** \`assets/css/pages/one-day-tour.css\`
**Generator:** \`scripts/build-one-day-tour-pages.mjs\`
**Pemeriksaan:** \`scripts/one-day-tour-master-smoke.mjs\` dan \`scripts/one-day-tour-page-sync-smoke.mjs\`

## 1. Urutan 11 section wajib

Urutan berikut bersifat tetap. Semua halaman detail harus memiliki tepat 11 elemen \`<section>\` di dalam \`.one-day-tour-page\`.

| No. | Nama section | \`data-template-section\` | Wrapper/class master |
|---:|---|---|---|
| 1 | Hero | \`hero\` | \`.bt-hero.one-day-tour-hero\` |
| 2 | Tour Highlights | \`tour-highlights\` | \`.tour-benefits\` |
| 3 | Tour Overview | \`tour-overview\` | \`.tour-landing-section.tour-description-section\` |
| 4 | Featured Destinations | \`featured-destinations\` | \`.tour-landing-section.tour-places-section\` |
| 5 | Tour Itinerary | \`tour-itinerary\` | \`.tour-landing-section.tour-itinerary-section\` |
| 6 | Tour Packages | \`tour-packages\` | \`.tour-landing-section#tour-pricing\` |
| 7 | Why Choose This Tour | \`why-choose-this-tour\` | \`.tour-landing-section.tour-why-faq-section\` |
| 8 | Customer Reviews | \`customer-reviews\` | \`.tour-landing-section.tour-reviews-section\` |
| 9 | Closing CTA | \`closing-cta\` | \`.tour-final-cta\` |
| 10 | Related One Day Tours | \`related-one-day-tours\` | \`.tour-related-section\` |
| 11 | Editorial Summary | \`editorial-summary\` | \`.tour-landing-section.tour-editorial-section\` |

FAQ bukan section ke-12. FAQ adalah komponen \`<div class="tour-faq-panel">\` di dalam section Why Choose This Tour.

## 2. Aturan struktur dan class

- Wrapper, urutan, atribut section, dan class tingkat atas hanya boleh diubah pada \`one-day-tour-template.html\`.
- Generator mengambil wrapper section langsung dari master. Jangan membuat wrapper atau class khusus per halaman.
- Komponen berulang boleh memiliki jumlah item berbeda sesuai produk, tetapi setiap item harus memakai komponen dan class keluarga yang sama.
- Perbedaan yang diperbolehkan adalah isi konten: judul, deskripsi, gambar/alt, ikon destinasi, jam itinerary, jumlah destinasi/titik agenda/rekomendasi, rincian paket, FAQ, ulasan, dan tautan yang benar-benar tersedia.
- Related card tanpa tujuan tautan memakai class \`tour-recommendation-card-pending\`; jangan membuat URL palsu.
- Semua catatan itinerary harus menjadi anak \`.tour-timeline\`, bukan saudara \`.tour-itinerary-layout\` atau berada di luar section.
- Jangan menambahkan section, panel layout, class khusus halaman, atau komponen baru hanya untuk satu tur. Tambahkan pada master dan pastikan semua turunan tetap kompatibel.

## 3. Kepemilikan CSS dan shell

- Semua komponen lokal One Day Tour menggunakan satu stylesheet: \`assets/css/pages/one-day-tour.css\`.
- Semua selector lokal harus scoped ke \`.one-day-tour-page\` kecuali selector yang memang dimiliki global shell.
- Navbar, menu, hero shell bersama, dan footer dimiliki \`assets/js/global-shell.js\` serta \`assets/css/global-shell.css\`.
- \`assets/css/pages/one-day-tour-master.css\`, \`one-day-tour-template.css\`, dan preview-only renderer bukan aset aktif. Jangan dipanggil kembali.
- Jangan memuat \`assets/css/styles.css\`, stylesheet halaman lain, CSS inline, atau override khusus produk ke halaman One Day Tour.
- Perubahan CSS keluarga harus tetap bekerja untuk master dan seluruh halaman turunan tanpa selector khusus Bedugul, Lovina, Nusa Penida, atau halaman tertentu.

## 4. Sumber data dan proses build saat ini

- Setiap produk mempunyai satu file di \`data/one-day-tours/*.json\` yang menyimpan \`source_page\`, \`head\`, \`sections\`, \`tail\`, dan data \`catalog\`.
- GitHub Actions menjalankan generator untuk merakit HTML statis sebelum upload GitHub Pages. Halaman publik tidak mengambil template atau merender ulang halaman melalui runtime browser.
- File HTML turunan adalah hasil build; ubah konten produk pada data JSON, bukan mengedit output HTML secara manual.
- **Batas implementasi yang harus dinyatakan dengan jujur:** nilai \`sections\` pada JSON saat ini masih berupa fragmen HTML. Master mengendalikan seluruh wrapper section dan urutannya, sedangkan sebagian markup komponen bagian dalam masih dibawa oleh fragmen data dan dinormalisasi oleh generator. Karena itu, jangan mengklaim setiap node DOM bagian dalam berasal langsung dari master. Struktur komponen dan class wajib tetap mengikuti kontrak di atas dan diperiksa oleh smoke test.
- Migrasi fragmen HTML menjadi objek data terstruktur adalah pekerjaan arsitektur terpisah; jangan menyebutnya selesai sebelum seluruh 10 data produk dimigrasikan dan diuji tanpa kehilangan konten.

## 5. Gerbang publikasi

1. Jalankan generator dan \`one-day-tour-master-smoke.mjs\`.
2. Jalankan \`one-day-tour-page-sync-smoke.mjs\` untuk seluruh file data.
3. Pastikan tepat 11 section, urutan dan wrapper master identik, FAQ berada di dalam Why Choose, catatan itinerary berada di timeline, CTA hero memiliki ikon master, dan semua kartu terkait memakai komponen yang sama.
4. Pastikan hanya satu stylesheet keluarga yang dimuat dan tidak ada referensi aset One Day Tour lama.
5. Jalankan browser smoke One Day Tour pada viewport 320, 390, 768, dan 1280 px melalui workflow repository.
6. Periksa hasil deployment GitHub Pages sebelum menyatakan halaman live.

## 6. Status publikasi

- Halaman detail One Day Tour yang tercatat saat ini: 10.
- Deployment GitHub Pages terakhir yang membangun seluruh 10 turunan: run \`53319873148\` pada 2 Januari 2027, status sukses.
- Pada validasi run \`53319873178\`, seluruh pemeriksaan build/sinkronisasi serta sembilan browser smoke halaman One Day Tour selesai sukses. Workflow repository keseluruhan gagal pada satu tes rental yang berada di luar ruang lingkup One Day Tour; kegagalan itu tidak boleh dicatat sebagai kegagalan One Day Tour.

Dokumen ini menggantikan aturan One Day Tour lama yang menyebut 12 section, menjadikan Bedugul sebagai master, memakai stylesheet tambahan, atau memakai preview renderer runtime. Catatan historis tetap berada di checklist/progress log, tetapi bukan aturan aktif.