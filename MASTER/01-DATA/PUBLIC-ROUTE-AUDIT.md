# Audit Route Publik Bali Trans — 24 Desember 2026

Dokumen ini menginventarisasi 70 berkas HTML repository dan route SPA utama. Keputusan memisahkan katalog penemuan, halaman produk, detail, transaksi, dan alat internal. Status KEEP berarti route dipertahankan; bukan klaim bahwa seluruh konten/SEO sudah final.

## Keputusan route HTML

| Route | Keputusan | Target / alasan |
|---|---|---|
| about-us.html | KEEP | Halaman Tentang; canonical self. |
| admin/index.html | NOINDEX | Dashboard internal; tidak masuk sitemap. |
| bali-activity/index.html | REDIRECT | Alias lama menuju things-to-do-bali.html. |
| bali-adventure-activities.html | REDIRECT | Alias kategori menuju things-to-do-bali.html dengan filter kategori. |
| bali-airport-transfer-checkout.html | NOINDEX | Alur checkout/transaksi. |
| bali-airport-transfer.html | KEEP | Landing produk transfer bandara; canonical self. |
| bali-intercity-transfer.html | NOINDEX / REVIEW | Halaman layanan tersedia, tetapi belum siap untuk indeks publik; evaluasi konten dan readiness sebelum index. |
| bali-port-transfer.html | NOINDEX / REVIEW | Halaman layanan tersedia, tetapi belum siap untuk indeks publik; evaluasi konten dan readiness sebelum index. |
| bali-private-day-tour.html | KEEP | Halaman private driver berbahasa Inggris; berbeda bahasa dan fokus dari hub Private Tour Indonesia. Tambahkan hreflang saat strategi bahasa ditetapkan. |
| bedugul-tour.html | KEEP | Detail One Day Tour Bedugul; gunakan master LDP yang disetujui. |
| blog/contoh-artikel/index.html | NOINDEX | Contoh artikel/template, bukan konten editorial publik. |
| blog/index.html | NOINDEX / REVIEW | Katalog blog dapat dibuka pengguna, tetapi masih memuat kartu/editorial contoh; buka indeks setelah konten nyata dan internal link siap. |
| blog/pantai-kuta-bali/index.html | KEEP | Artikel editorial publik; canonical dan schema artikel self. |
| blog/pustaka-blok.html | REDIRECT / NOINDEX | Alias internal diarahkan ke /blog/pustaka-blok/; versi folder menjadi satu-satunya pustaka komponen. |
| blog/pustaka-blok/index.html | NOINDEX | Pustaka komponen internal; pilih satu lokasi internal kanonis pada perapian berikutnya. |
| blog/template/preview/index.html | NOINDEX | Preview template artikel. |
| booking-form.html | NOINDEX | Formulir transaksi/pemesanan. |
| car-rental-booking.html | NOINDEX | Formulir transaksi rental. |
| detail-mobil-bali.html | REDIRECT / NOINDEX | Alias kompatibilitas; parameter vehicle diarahkan ke halaman model kendaraan kanonis (Calya sebagai fallback). |
| full-day-tour-bali.html | KEEP | Katalog One Day Tour kanonis, termasuk kelompok Normal, Long, Combination, dan Antar Pulau. |
| index.html | KEEP | Homepage SPA; canonical root. |
| invoice-generator.html | NOINDEX | Alat internal pembuatan invoice. |
| invoice.html | NOINDEX | Dokumen/alat invoice, bukan halaman pemasaran. |
| kendaraan-big-bus-pariwisata.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-denza.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-lexus-lm-500.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-medium-bus-pariwisata.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-mitsubishi-xpander.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-suzuki-ertiga.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-alphard.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-avanza.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-calya.html | KEEP | Detail informasi model; berbeda fungsi dari landing rental Calya yang memiliki form ketersediaan. |
| kendaraan-toyota-fortuner.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-hiace-commuter.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-hiace-premio.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-innova-reborn.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-innova-zenix.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| kendaraan-toyota-rush.html | KEEP | Detail model kendaraan; canonical self ditambahkan. |
| member-area.html | NOINDEX | Area akun pengguna. |
| paket-wisata-bali-3-hari-2-malam.html | KEEP | Detail Multi-Day Tour kanonis; boot route diperbaiki agar merender paket 3D, bukan homepage. |
| paket-wisata-bali-4-hari-3-malam.html | KEEP | Detail Multi-Day Tour kanonis; boot route diperbaiki agar merender paket 4D, bukan homepage. |
| paket-wisata-bali.html | KEEP | Katalog Paket Wisata Multi-Hari kanonis 3–10 hari. |
| private-tour-bali.html | KEEP | Hub Private Tour Indonesia dengan tiga pilihan layanan utama. |
| private-transport.html | REDIRECT / NOINDEX | Alias lama menuju sewa-mobil-bali.html. |
| project-preview/index.html | NOINDEX | Preview privat untuk review desain; tidak masuk sitemap/katalog. |
| sewa-mobil-bali.html | KEEP | Katalog rental kendaraan kanonis. |
| sewa-mobil-calya-bali.html | KEEP | Landing rental Calya dengan form tanggal/layanan; berbeda dari halaman informasi model. |
| terms-and-conditions.html | NOINDEX / ALIAS | Halaman legal lama; canonical mengarah ke route legal SPA. |
| things-to-do-bali.html | KEEP | Satu katalog Aktivitas & Pengalaman kanonis. |
| tiket-atraksi-bali.html | NOINDEX / REVIEW | Placeholder; jangan ditautkan sebagai produk aktif sampai katalog tiket/transaksi sungguhan tersedia. |
| transport-service.html | NOINDEX / REVIEW | Hub transportasi lama; masih dapat digunakan sebagai navigasi pengguna, tetapi perlu review konten, bahasa, canonical, dan kesiapan indeks. |
| vehicle-detail.html | NOINDEX | Template detail kendaraan generik; halaman model spesifik menjadi route publik. |
| watersport-banana-boat.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data harga, penyedia, ketersediaan, dan pemesanan diverifikasi. |
| watersport-checkout.html | NOINDEX | Checkout/transaksi watersport. |
| watersport-flyboard-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-flying-fish-donut-boat.html | NOINDEX / REVIEW | Perlu periksa apakah alias/varian dari Flying Fish sebelum indeks. |
| watersport-flying-fish-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-glass-bottom-boat-pulau-penyu.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-jet-ski.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-paket-2-aktivitas.html | NOINDEX / REVIEW | Paket produk watersport; perlu validasi isi dan harga. |
| watersport-paket-3-aktivitas.html | NOINDEX / REVIEW | Paket produk watersport; perlu validasi isi dan harga. |
| watersport-paket-watersport-wisata-laut.html | NOINDEX / REVIEW | Paket produk watersport; perlu validasi isi dan harga. |
| watersport-parasailing.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-rolling-donut-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-scuba-diving-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-sea-walker-snorkeling.html | NOINDEX / REVIEW | Perlu periksa apakah route gabungan/alias dari produk Sea Walker dan Snorkeling. |
| watersport-sea-walker-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-snorkeling-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |
| watersport-tanjung-benoa.html | NOINDEX / REVIEW | Hub watersport; perlu review konten dan kesiapan komersial. |
| watersport-wakeboard-tanjung-benoa.html | NOINDEX / REVIEW | Detail produk watersport; tahan indeks sampai data komersial diverifikasi. |

## Keputusan SPA / query route

| Route | Keputusan | Target / alasan |
|---|---|---|
| ?page=destinations | KEEP | Hub destinasi SPA; bukan katalog aktivitas atau produk. |
| ?page=packages | REDIRECT | Route katalog generik lama diarahkan ke full-day-tour-bali.html; katalog Multi-Day memakai paket-wisata-bali.html. |
| ?page=package-3-hari-2-malam | REDIRECT | URL kanonis adalah paket-wisata-bali-3-hari-2-malam.html. |
| ?page=package-4-hari-3-malam | REDIRECT | URL kanonis adalah paket-wisata-bali-4-hari-3-malam.html. |
| ?page=package-5-hari-4-malam hingga ?page=package-10-hari-9-malam | KEEP | Detail paket Multi-Day yang belum memiliki berkas HTML statis tersendiri; tetap diuji responsif dan fungsional. |
| ?page=detail&item=lovina-dolphin-tour | KEEP / REVIEW | Detail produk Lovina lama; integrasi link langsung dari katalog One Day Tour dan canonical SEO masih perlu diselesaikan. |
| ?page=blog | REDIRECT | Menu Blog menuju katalog /blog/ melalui navigasi normal. |
| ?page=blog-read | REDIRECT | Membuka slug artikel pada /blog/{slug}/. |
| ?page=terms | KEEP | Route legal SPA yang menjadi target canonical halaman legal lama. |
| ?page=contact, ?page=about, ?page=help, ?page=account, ?page=order-confirmation | KEEP | Halaman informasi/dukungan SPA; transaksi dan akun tetap noindex sesuai kebutuhan. |

## Sitemap dan prinsip indeks

Sitemap memuat URL publik kanonis yang telah dipilih: homepage, hub discovery, katalog One Day Tour, katalog Multi-Day, detail paket 3D/4D, layanan publik yang siap, halaman rental, detail model kendaraan, dan artikel Pantai Kuta. Route alias, checkout, admin, preview, invoice, akun, placeholder tiket, serta halaman watersport yang belum diverifikasi tetap di luar sitemap.

Jangan menghapus route lama sebelum redirect dan internal link diuji. Jangan mengubah noindex menjadi index hanya untuk mengurangi warning. Halaman yang berstatus REVIEW memerlukan keputusan konten/operasional sebelum dimasukkan ke sitemap.

## Pekerjaan lanjutan yang masih terbuka

- Verifikasi seluruh inbound link eksternal dan backlink sebelum route lama dihapus.
- Uji live redirect dan canonical setelah deployment; tool pembaca web tidak dapat memverifikasi GitHub Pages secara langsung pada sesi audit ini.
- Lengkapi hreflang untuk halaman Indonesia/Inggris yang benar-benar merupakan pasangan bahasa.
- Audit isi, harga, dan status booking produk watersport serta transfer pelabuhan/antarkota.
- Selesaikan blog catalog: ganti kartu contoh dengan artikel nyata sebelum mengaktifkan index.
- Audit ulang halaman kendaraan secara visual dan validasi spesifikasi/foto terhadap armada nyata sebelum mengklaim unit tersedia.
