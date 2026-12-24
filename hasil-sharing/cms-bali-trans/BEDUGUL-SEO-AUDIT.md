# Audit Struktur SEO — Bedugul Bali Tour

Tanggal: 24 Desember 2026  
Halaman: `bedugul-tour.html`  
Prinsip wajib: **tidak mengubah desain visual, layout, CSS, ukuran, jarak, warna, atau copy yang terlihat.** Pekerjaan ini hanya menyentuh struktur dokumen, metadata, aksesibilitas gambar, dan data terstruktur.

## 1. Temuan struktur heading

Audit terhadap HTML saat ini menemukan:

- Tepat satu H1: `Bedugul Tour Bali` pada hero.
- Heading bagian utama memakai H2: pengenalan Bedugul, destinasi, itinerary, harga paket, informasi perjalanan, FAQ, CTA, dan tour terkait.
- Subbagian/kartu memakai H3: titik itinerary dan pilihan paket.
- Heading H4 dipakai untuk kelompok fasilitas termasuk/tidak termasuk.
- Tidak ditemukan kebutuhan untuk menambah H1 atau mengubah copy yang terlihat.

Prinsip yang dipertahankan untuk master template:
1. Satu H1 utama per halaman.
2. H2 untuk section utama dalam urutan dokumen.
3. H3 untuk subbagian di dalam section terkait.
4. H4 hanya untuk subbagian yang benar-benar berada di bawah H3.
5. Jangan memilih level heading berdasarkan ukuran visual; styling harus tetap melalui CSS.
6. Judul yang terlihat tetap bisa diubah sebagai konten kelak, tetapi jenis/level heading ditentukan template.

## 2. Metadata dan data terstruktur

Sebelum perubahan:
- Title dan meta description tersedia.
- Canonical tersedia.
- Open Graph hanya memiliki title, description, dan type.
- Data terstruktur TouristTrip tersedia tetapi minimal.
- Breadcrumb terlihat di halaman tetapi belum ada BreadcrumbList JSON-LD.

Perubahan teknis yang diterapkan:
- Menambahkan robots directive `index,follow,max-image-preview:large`.
- Melengkapi Open Graph dengan locale, URL canonical, gambar, dan alt gambar.
- Menambahkan Twitter summary large image metadata.
- Menambahkan image pada TouristTrip JSON-LD.
- Menambahkan BreadcrumbList JSON-LD yang mengikuti breadcrumb yang tampil.

Catatan: structured data membantu mesin pencari memahami entitas dan hubungan halaman, tetapi tidak menjamin rich result atau peringkat tertentu.

## 3. Audit gambar dan aksesibilitas

Temuan:
- Elemen gambar konten yang diperiksa sudah memiliki atribut alt deskriptif.
- Gambar utama hero dan CTA dipasang sebagai CSS background. Background CSS tidak mempunyai atribut alt; untuk gambar dekoratif ini tidak perlu dipaksakan menjadi alt pada elemen yang tidak ada.
- Sumber gambar saat ini menggunakan URL Unsplash dengan ID foto, termasuk beberapa URL yang dipakai ulang. Nama file yang terlihat oleh crawler bukan nama deskriptif yang kita kendalikan.
- Karena gambar eksternal belum dipindahkan ke media library lokal, tahap rename filename belum dapat dinyatakan selesai.
- Alt text harus menjelaskan isi visual yang benar-benar tampak, bukan sekadar menambahkan kata kunci. Foto harus diperiksa satu per satu sebelum alt final dikunci.

Standar saat CMS/media library dibuat:
- Simpan file dengan nama singkat, deskriptif, huruf kecil, dan tanda hubung; contoh pola: `pura-ulun-danu-beratan-bedugul-bali.webp`.
- Hindari nama generik seperti `IMG_1234.jpg`.
- Setiap gambar konten memiliki alt text yang spesifik dan akurat; gambar dekoratif memakai alt kosong jika berupa elemen img.
- Caption hanya jika memberi konteks tambahan yang berguna.
- Tempatkan gambar dekat teks yang menjelaskan subjeknya.
- Gunakan ukuran responsif, format modern (WebP/AVIF jika didukung), kompresi, dimensi eksplisit untuk mengurangi layout shift, dan lazy loading untuk gambar di bawah fold.
- Gambar hero utama harus diprioritaskan pemuatannya bila kelak diubah menjadi elemen img; saat ini ia CSS background sehingga perlu strategi performa terpisah.
- Simpan atribusi/lisensi dan sumber foto dalam metadata internal media bila diperlukan.

## 4. Hal yang sengaja tidak diubah

- Tidak mengubah CSS atau JavaScript.
- Tidak mengubah copy yang terlihat, judul section, maupun urutan section.
- Tidak mengubah ukuran, posisi, komposisi, atau desain gambar.
- Tidak mengubah harga, itinerary, CTA, dan isi paket.
- Tidak mengklaim kesesuaian visual atau hasil Google Search Console telah teruji hanya dari perubahan source.

## 5. Pekerjaan lanjutan sebelum template SEO dikunci

- [ ] Periksa secara visual semua foto Unsplash dan cocokkan alt dengan isi foto sebenarnya.
- [ ] Putuskan foto hero/galeri final yang benar-benar mewakili Bedugul; ganti foto generik yang tidak relevan setelah persetujuan.
- [ ] Pindahkan foto final ke media yang dikendalikan Bali Trans dan gunakan filename deskriptif.
- [ ] Tambahkan width/height atau rasio intrinsik yang benar untuk setiap gambar lokal.
- [ ] Audit apakah semua gambar penting dapat di-crawl dan tidak diblokir.
- [ ] Validasi JSON-LD dengan Rich Results Test/Schema Markup Validator setelah URL dapat diakses.
- [ ] Periksa canonical, status indexability, sitemap, internal link, dan rendering melalui browser serta Google Search Console setelah publikasi.
- [ ] Uji tidak ada perubahan visual pada mobile dan desktop setelah semua tahap.

## 6. Referensi standar

- Google Search Central, SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Central, Google Images best practices: https://developers.google.com/search/docs/appearance/google-images
- Schema.org TouristTrip: https://schema.org/TouristTrip
- Schema.org BreadcrumbList: https://schema.org/BreadcrumbList

## Status

Metadata teknis dan BreadcrumbList telah ditambahkan ke `bedugul-tour.html`. Audit alt dan struktur heading awal telah dilakukan dari source. Audit visual foto, filename lokal, validasi live structured data, dan pengujian visual belum selesai. Jangan tandai SEO Bedugul final sebelum seluruh item lanjutan selesai.


## 7. Koreksi ruang lingkup: dukungan gambar dinamis dari CMS

Penegasan Mas Bagus pada 24 Desember 2026: fokus audit gambar bukan memeriksa atau mengkurasi foto produk yang saat ini memakai URL eksternal. Fokusnya adalah memastikan kerangka sistem mendukung gambar yang kelak diunggah melalui dashboard admin, diproses backend Go, dan digunakan oleh template frontend.

Karena itu, pemeriksaan visual foto Unsplash dan pencocokan alt terhadap foto bukan prasyarat untuk membangun dukungan upload. Alt text tetap menjadi metadata yang diisi/dikelola admin dan divalidasi backend. Kualitas/kurasi foto yang tampil sekarang merupakan pekerjaan konten terpisah.

Kontrak teknis lengkap berada di `MEDIA-LIBRARY-CONTRACT.md`, meliputi:
- model media dengan ID stabil dan relasi dari konten tour/artikel;
- upload aman, validasi MIME/signature/dimensi, penghapusan EXIF GPS;
- MediaStorage adapter untuk penyimpanan development dan produksi;
- varian responsif, WebP/AVIF/fallback, dimensi intrinsik;
- media picker dashboard dan manifest/renderer frontend;
- privasi draft, audit trail, archive/reference checks, backup dan migrasi.

Tidak ada integrasi API, perubahan markup gambar, CSS, foto, atau desain visual pada tahap ini. Kontrak telah didokumentasikan; implementasi dan pengujian tetap belum selesai dan tercatat di checklist CMS.
