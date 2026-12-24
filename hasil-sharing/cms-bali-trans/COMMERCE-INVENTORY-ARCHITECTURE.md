# Arsitektur Produk, Armada, Ketersediaan, Harga & Penawaran — Bali Trans

Status: **fondasi domain dan schema database dibuat; API operasional, dashboard, integrasi frontend, dan uji pemesanan nyata belum selesai.**  
Tanggal: 24 Desember 2026  
Judul proyek: **Pengembangan Bali Trans**

Dokumen ini menjadi kontrak bersama untuk backend Go/PostgreSQL, dashboard admin, dan seluruh halaman frontend. Baca bersama `README.md`, `CHECKLIST.md`, `PROGRESS-LOG.md`, serta `MASTER/01-DATA/FLEET-MASTER.md`.

## 1. Prinsip utama: satu sumber data

Armada, harga, ketersediaan, promo harga, dan penempatan penawaran homepage dikelola dari backend yang sama. Halaman sewa mobil, transportasi privat, One Day Tour, Multi-Day Tour, detail produk, dan homepage tidak boleh mempunyai daftar armada atau kalender ketersediaan masing-masing.

Frontend hanya membaca data yang disediakan API. Jangan membuat kalender ketersediaan palsu dari hari kerja/akhir pekan, jumlah unit perkiraan, atau data hard-coded.

## 2. Taksonomi produk dan layanan

Gunakan istilah produk berikut secara konsisten:

| Kode backend | Nama publik/operasional | Makna |
|---|---|---|
| `car_rental` | Sewa Mobil | Kendaraan dengan/atau tanpa pengemudi sesuai cakupan produk yang disetujui |
| `airport_transfer` | Antar-Jemput Bandara | Transfer privat dari/ke bandara |
| `port_transfer` | Antar-Jemput Pelabuhan | Transfer privat dari/ke pelabuhan |
| `intercity_transfer` | Transfer Antarkota | Perjalanan privat antarwilayah |
| `private_tour` | Private Tour | Tur privat dengan susunan perjalanan yang dapat disesuaikan; bukan sinonim dari durasi satu hari |
| `one_day_tour` | One Day Tour / Paket Wisata Harian | Paket wisata dengan itinerary satu hari |
| `multi_day_tour` | Multi-Day Tour / Paket Wisata Multi-Hari | Paket wisata beberapa hari, misalnya 3 hari 2 malam sampai 10 hari 9 malam |

**Penamaan paket beberapa hari:** gunakan istilah kategori **Multi-Day Tour** untuk kode dan pengelompokan produk; di UI Indonesia dapat ditulis **Paket Wisata Multi-Hari**. Durasi tetap menjadi data paket (contoh 3 hari 2 malam), bukan jenis armada atau jenis booking tersendiri.

Private berarti pola layanan privat, sedangkan One Day dan Multi-Day menjelaskan bentuk/durasi paket. Produk dapat memiliki karakter privat dan tetap bertipe One Day Tour atau Multi-Day Tour.

## 3. Model armada: tipe kendaraan berbeda dari unit fisik

Dua entitas harus dipisahkan:

### A. Master model kendaraan

Contoh model yang sudah tercatat dalam Master Armada:
- Toyota Calya
- Toyota Avanza
- Suzuki Ertiga
- Toyota Rush
- Mitsubishi Xpander
- Toyota Innova Reborn
- Toyota Innova Zenix
- Toyota Fortuner
- Denza (model belum disebutkan)
- Toyota Alphard
- Lexus LM 500 (varian perlu diperiksa)
- Toyota Hiace Premio
- Toyota Hiace Commuter

Data ini adalah **daftar model/kandidat kendaraan**, bukan bukti bahwa semua unit tersebut dimiliki atau sedang tersedia. Pengelompokan Xpander yang pernah muncul pada Regular dan Premium masih perlu diputuskan. Jangan membuat duplikasi model untuk mengatasi perbedaan kelas; gunakan kategori/tag dan konfigurasi yang telah diverifikasi.

Master model menyimpan merek, model, varian, tahun, kapasitas penumpang yang telah diverifikasi, jumlah kursi, apakah kursi pengemudi dihitung, data bagasi, fasilitas, foto/media, dan status publikasi.

### B. Unit armada fisik

Setiap kendaraan nyata mempunyai record unit sendiri:
- kode unit internal yang unik;
- relasi ke master model;
- status kepemilikan: milik sendiri, mitra, atau on-demand;
- status operasional: aktif, perawatan, tidak aktif, atau pensiun;
- catatan pemeriksaan/perawatan dan informasi internal lain.

Nomor polisi, dokumen kendaraan, dan catatan sensitif tidak boleh menjadi data publik. Unit mitra/on-demand tidak boleh dihitung tersedia sebelum mitra mengonfirmasi ketersediaannya.

Jangan membuat unit dummy atau menyimpulkan jumlah kendaraan dari jumlah model. Belum ada jumlah unit aktual yang boleh dianggap terkonfirmasi dari daftar model di atas.

## 4. Penggunaan armada lintas produk

Satu unit kendaraan dapat dipakai untuk berbagai jenis layanan, tetapi tidak boleh dialokasikan ke dua pesanan yang waktunya bertabrakan.

Relasi produk dengan model kendaraan diatur melalui tabel kompatibilitas. Dengan begitu:
- halaman Sewa Mobil menampilkan model yang memang ditawarkan untuk sewa;
- Private Tour memilih model sesuai kapasitas dan kebutuhan perjalanan;
- One Day Tour dapat menawarkan pilihan kendaraan yang sesuai;
- Multi-Day Tour dapat memakai unit yang sama selama seluruh rentang perjalanan;
- transfer bandara/pelabuhan/antarkota menggunakan armada yang kompatibel.

Produk boleh memiliki pilihan kendaraan default dan pilihan lain yang diizinkan. Kapasitas penumpang, bagasi, kursi anak, dan fasilitas harus berasal dari data model/unit yang sudah diverifikasi, bukan teks berbeda di setiap halaman.

## 5. Mesin ketersediaan bersama

Ketersediaan dihitung di server dari:
1. unit fisik berstatus operasional aktif;
2. kecocokan model/kapasitas dengan produk dan jumlah penumpang;
3. rentang tanggal dan jam layanan;
4. alokasi unit pada booking yang sedang ditahan atau sudah dikonfirmasi;
5. blok operasional seperti perawatan, pemakaian internal, atau penutupan unit;
6. konfirmasi mitra untuk kendaraan non-milik sendiri.

Rentang waktu memakai timestamp dan zona waktu operasional Bali (`Asia/Makassar`), dengan interval setengah terbuka `[mulai, selesai)` agar pergantian jadwal tepat di batas waktu tidak dianggap tabrakan.

Untuk paket multi-hari, kendaraan harus tersedia sepanjang interval dari penjemputan sampai pengembalian. Jangan hanya memeriksa tanggal keberangkatan pertama.

### Status booking dan pemakaian armada

- Inquiry/permintaan informasi tidak otomatis memblokir kendaraan.
- Alokasi `held` atau `confirmed` memblokir unit.
- Alokasi yang dilepas tidak lagi memblokir.
- Hold yang kedaluwarsa harus dilepas oleh proses backend terjadwal; selama belum dilepas sistem harus memilih hasil konservatif dan tidak menjanjikan unit tersebut.
- Database menolak alokasi waktu yang bertabrakan pada unit fisik yang sama. Pemeriksaan ketersediaan dan pembuatan alokasi nantinya harus berlangsung transaksional untuk mencegah dua pelanggan mendapat unit yang sama.

### Prinsip jawaban ketersediaan

API nantinya menerima setidaknya produk/jenis layanan, tanggal dan jam mulai-selesai, jumlah penumpang, kebutuhan bagasi, serta pilihan kelas/model bila ada.

Hasil harus membedakan:
- tersedia berdasarkan unit aktif dan kalender yang tercatat;
- perlu konfirmasi karena unit mitra/on-demand atau informasi belum lengkap;
- tidak tersedia karena tidak ada unit kompatibel yang bebas.

Sertakan waktu pemeriksaan. Jangan menganggap status hasil pencarian sebagai jaminan booking sebelum alokasi berhasil dibuat. Jika data armada aktual belum dimasukkan, sistem harus menyatakan belum dapat memastikan, bukan mengarang ketersediaan.

## 6. Harga dasar dan promo harga

Harga dasar berada di `pricing_rates`, terhubung ke produk dan mempunyai:
- label harga;
- nominal dan mata uang;
- satuan: per kendaraan, per orang, per hari, per perjalanan, atau per paket;
- masa berlaku;
- status draft/aktif/arsip.

Contoh dua struktur harga Bedugul yang sudah dibahas—Paket Reguler per mobil dan Paket All Inclusive per orang—harus tetap menjadi dua rate terpisah. Jangan menggabungkan satuan atau memasukkan biaya yang berbeda ke satu angka.

Promo harga dikelola pada `promotions` dan target produknya:
- persentase;
- potongan nominal;
- harga khusus pengganti;
- kode promo opsional;
- periode aktif, syarat, batas penggunaan, status, dan aturan penumpukan.

Default promo tidak dapat ditumpuk kecuali aturan secara eksplisit mengizinkan. Harga akhir harus dihitung di backend dan menyimpan rincian harga dasar, promo yang diterapkan, nilai pengurangan, serta total. Frontend tidak boleh menghitung diskon sendiri dari teks badge.

Harga yang belum disetujui tetap draft. Migration ini tidak memasukkan tarif atau promo aktif apa pun.

## 7. Penawaran homepage berbeda dari promo harga

Carousel homepage dikelola melalui `homepage_offers`. Ini adalah sistem merchandising/penempatan konten, bukan tabel diskon.

Admin dapat:
- memilih produk yang akan ditampilkan;
- mengatur judul/subjudul/badge/CTA khusus carousel;
- mengatur gambar khusus bila diperlukan;
- mengatur urutan tampil;
- mengatur jadwal mulai dan berakhir;
- mengaktifkan, menjeda, atau mengarsipkan penempatan;
- menghubungkan promo harga jika memang ada.

Contoh:
- Bedugul Tour dapat ditampilkan sebagai rekomendasi tanpa potongan harga.
- Sewa Innova dapat ditampilkan sebagai layanan unggulan tanpa harga coret.
- Produk yang sedang diskon dapat ditampilkan dengan badge promo dan harga hasil kalkulasi promo.
- Produk yang tidak dipilih dalam homepage carousel tetap bisa tersedia di katalog/halaman produknya.

Dengan demikian, **produk yang dipromosikan secara editorial tidak otomatis memiliki diskon**, dan **produk yang memiliki diskon tidak otomatis harus muncul di homepage**.

## 8. Modul dashboard admin yang dituju

1. **Katalog Produk & Layanan** — sewa mobil, transfer privat, private tour, One Day Tour, Multi-Day Tour.
2. **Master Model Armada** — data model kendaraan dan spesifikasi.
3. **Unit Armada** — unit nyata, kepemilikan, status operasional, perawatan.
4. **Kalender Ketersediaan** — jadwal blok dan alokasi seluruh layanan.
5. **Pemesanan** — inquiry, konfirmasi, alokasi, perubahan jadwal, pembatalan.
6. **Harga** — rate per produk/opsi dan masa berlaku.
7. **Promo Harga** — campaign diskon dan aturan penerapan.
8. **Penawaran Homepage** — carousel, urutan, jadwal, dan materi penempatan.

Semua modul tersebut memakai ID dan relasi backend yang sama; jangan membuat menu/fitur yang menyimpan salinan armada atau kalender sendiri.

## 9. Endpoint backend yang direncanakan

Prefix `/api/v1`; endpoint berikut adalah rancangan, bukan klaim sudah tersedia.

- `/admin/fleet/models` dan `/admin/fleet/units`
- `/admin/catalog/products`
- `/admin/availability/blocks`
- `/admin/bookings` dan `/admin/bookings/{id}/allocations`
- `/admin/pricing/rates`
- `/admin/promotions` dan `/admin/promotions/{id}/targets`
- `/admin/homepage-offers`
- `/availability` untuk pemeriksaan publik yang aman dan tidak membocorkan data internal
- `/homepage/offers` untuk penempatan homepage yang aktif dan telah dipublikasikan

Seluruh endpoint admin memerlukan autentikasi, otorisasi, CSRF, validasi input, audit log, dan transaksi yang tepat. Endpoint publik hanya mengembalikan informasi yang memang boleh ditampilkan.

## 10. Status implementasi teknis

Migration `002_commerce_fleet_availability.sql` menambahkan fondasi tabel:
- master model kendaraan dan tag;
- unit fisik armada;
- katalog produk lintas layanan;
- kompatibilitas produk-kendaraan;
- blok operasional unit;
- booking dan item layanan;
- alokasi kendaraan dengan constraint anti-tabrakan;
- harga dasar;
- promosi dan target promosi;
- penempatan penawaran homepage yang terpisah dari diskon.

Migration runner Go telah diubah untuk membaca migration SQL berurutan, memakai ledger `schema_migrations`, transaksi, dan advisory lock agar migration tidak diterapkan berulang atau saling balapan.

**Belum diimplementasikan:** CRUD API dan dashboard modul-modul tersebut, sinkronisasi `tour_packages` dengan katalog produk, availability query service, hold expiry worker, kalkulator harga, publikasi homepage offers, integrasi frontend, dan pengujian end-to-end. Jangan menyatakan fitur-fitur ini sudah berfungsi sebelum implementasi dan test lulus.

Tidak ada armada aktual, harga komersial, promo aktif, atau booking nyata yang dibuat oleh migration ini.
