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


## 11. Operasional kalender armada: website dan kanal manual

### Prinsip satu kalender

Semua pemesanan—website, WhatsApp, Instagram, telepon, walk-in, dan input admin—harus masuk ke tabel booking dan alokasi unit yang sama. Kanal hanya metadata sumber pemesanan; kanal tidak membuat kalender terpisah.

### Inventaris jumlah unit

- Admin membuat model kendaraan (mis. Toyota Avanza), lalu menambahkan unit fisik satu per satu dengan kode internal unik (mis. AVZ-01, AVZ-02, AVZ-03).
- Jumlah armada tersedia dihitung dari unit fisik berstatus aktif, bukan angka stok manual yang dapat berbeda dari daftar unit.
- Form tambah unit dapat menyediakan tindakan tambah beberapa unit sekaligus, tetapi backend tetap membuat identitas unik per unit. Jangan membuat unit sebelum jumlah aktual dikonfirmasi.
- Model kendaraan menyimpan galeri foto publik dan teks alt; unit fisik dapat memiliki foto identifikasi internal opsional. Foto nomor polisi/dokumen tidak boleh tampil publik.

### Booking eksternal/manual

- Admin membuat booking dengan sumber kanal website, whatsapp, instagram, phone, walk_in, atau admin.
- Booking manual memuat nama/kontak pelanggan seperlunya, model/layanan, tanggal-jam mulai dan selesai, status, catatan internal, serta unit yang dialokasikan.
- Saat admin memilih unit spesifik, backend memeriksa bentrok dan menyimpan booking + alokasi + audit event dalam satu transaksi.
- Jika admin hanya memilih model dan jumlah unit, backend mengalokasikan sejumlah unit kompatibel yang bebas. Jika jumlah unit yang tersedia kurang, seluruh transaksi ditolak; jangan membuat reservasi parsial tanpa persetujuan admin.
- Admin dapat membuat blok kalender tanpa data pelanggan untuk perawatan, pemakaian internal, atau penutupan operasional.
- Booking manual yang berstatus menahan/confirmed langsung mengunci kalender persis seperti booking website. Inquiry saja tidak mengunci unit.

### Perubahan dan pembatalan

- Reschedule dilakukan sebagai satu transaksi: validasi interval baru, pindahkan alokasi, simpan perubahan booking dan audit; bila gagal, jadwal lama tetap utuh.
- Pembatalan melepaskan alokasi dengan status released; riwayat booking dan audit tidak dihapus.
- Konflik pada unit yang sama ditolak oleh exclusion constraint PostgreSQL, termasuk bila dua admin menyimpan jadwal bersamaan.
- Interval menggunakan [mulai, selesai) dan timezone Asia/Makassar; akhir jadwal tepat pada waktu mulai jadwal berikutnya tidak dianggap tabrakan.

### Tampilan kalender admin

- Tampilan awal berupa kalender bulanan dengan filter model, unit, status, dan kanal; tiap baris/unit menampilkan blok jadwal secara visual.
- Admin dapat berpindah ke tampilan daftar untuk memeriksa detail dan melakukan edit/reschedule/cancel.
- Kalender menampilkan label kanal (Website, WhatsApp, Instagram, Manual), status booking, dan alasan blok operasional; data pribadi hanya terlihat di detail berizin.
- Ringkasan per model menampilkan total unit aktif, sedang terpakai pada rentang pilihan, diblokir, dan tersedia. Angka tersedia dihitung dari unit, bukan diketik manual.
- Kalender publik hanya menyajikan ketersediaan agregat; tidak membocorkan kode unit, kanal, nama, nomor telepon, atau catatan internal.

### Urutan implementasi

1. CRUD master model + foto/alt dan CRUD unit fisik.
2. CRUD blok kalender manual dan daftar booking manual lintas kanal.
3. Assignment, reschedule, cancellation, audit, serta anti-double-booking.
4. Availability API yang dipakai booking website dan halaman sewa mobil.
5. Kalender admin mobile-first dan integrasi foto/model ke halaman sewa mobil.
6. Uji konflik bersamaan, booking multi-hari, unit maintenance, kanal eksternal, pembatalan, dan pergantian zona waktu.

Fitur di atas adalah spesifikasi yang disetujui untuk implementasi; bukan klaim bahwa UI/API-nya sudah tersedia.

## 12. Data unit armada: identitas kendaraan dan foto

- Foto kendaraan adalah aset visual katalog frontend. Foto utama/galeri disimpan pada master model kendaraan (contoh Toyota Avanza), bukan sebagai pengganti identitas unit.
- Identitas terpenting unit fisik adalah nomor polisi. Field `plate_region` (contoh DK) dan `plate_number` harus tersedia, tetapi boleh kosong saat unit pertama kali dibuat. Admin mengisi sesuai kendaraan nyata; jangan membuat nomor polisi contoh/fiktif.
- `unit_code` tetap menjadi kode internal unik untuk kalender dan relasi booking (mis. AVZ-01); bukan nomor polisi dan tidak perlu ditampilkan ke pelanggan.
- Data model menyimpan make, model, kategori/kapasitas, deskripsi publik, foto utama, galeri, alt text, dan status model. Data unit menyimpan model, kode internal, nomor polisi opsional, status operasional, serta catatan internal.
- Foto identifikasi unit (jika kelak dibutuhkan) dipisahkan dari foto katalog dan hanya dapat dilihat admin berizin. Nomor polisi dan data unit tidak otomatis dipublikasikan ke halaman sewa mobil.

## 13. Ketersediaan produk tur berbeda dari ketersediaan unit sewa

- Produk paket tour (One Day Tour dan Multi-Day Tour) tetap dapat ditawarkan/dipesan sebagai produk. Ketersediaan paket tidak boleh otomatis menjadi sold out hanya karena kalender unit rental penuh.
- Kebutuhan kendaraan untuk tour adalah proses fulfillment operasional. Admin dapat menyiapkan kendaraan sendiri, mengalokasikan unit armada, atau mengatur penyediaan operasional terpisah setelah pesanan masuk.
- Ketersediaan produk tour tetap mengikuti aturan penjualan yang dikelola admin (aktif/nonaktif, tanggal penjualan, kapasitas peserta bila ditetapkan), bukan stok unit rental.
- Jika kendaraan tertentu dibutuhkan untuk memenuhi booking tour, sistem boleh membuat kebutuhan/penugasan operasional terpisah. Jangan mengunci atau menolak penjualan paket secara otomatis hanya karena tidak ada unit rental yang cocok.
- Sewa mobil tetap menggunakan availability unit fisik agar kendaraan yang sama tidak terjual dua kali. Pisahkan aturan availability produk dari alokasi sumber daya operasional.

## 14. Harga, harga coret, dan promosi dari backend

- Harga dasar, harga jual aktif, harga pembanding/coret, diskon nominal/persentase, periode berlaku, target produk/opsi, prioritas promo, dan aturan kombinasi dikendalikan backend.
- Frontend tidak menghitung atau mengarang diskon. API mengembalikan harga final, harga pembanding bila sah ditampilkan, nilai/label promo, mata uang, periode dan metadata yang dibutuhkan UI.
- Harga coret hanya tampil bila ada harga pembanding yang valid dan aturan promo aktif untuk produk/opsi serta tanggal pemesanan tersebut. Jangan menampilkan harga coret permanen sebagai dekorasi.
- Tour dapat memiliki variasi harga berdasarkan opsi/ukuran grup/tanggal atau kondisi yang disetujui; struktur harga perlu mendukung beberapa rate tanpa menggandakan halaman produk.
- Pengujian satu produk One Day Tour harus memeriksa harga normal, promo aktif, promo belum mulai, promo kedaluwarsa, perubahan harga backend, serta tampilan mobile dan desktop.

## 15. Modul dashboard admin dan area pelanggan

Dashboard admin disusun sebagai modul kerja yang terpisah tetapi berbagi backend, autentikasi, audit, dan data relasional:

1. **Pemesanan & Operasional** — booking semua kanal, status, pembayaran, jadwal, alokasi armada, blok kalender, perubahan/pembatalan, dan riwayat.
2. **Konten & Katalog** — editor blog, kategori/tag/media, produk One Day Tour, Multi-Day Tour, Private Tour, aktivitas, FAQ, itinerary, SEO, preview, draft, dan publikasi.
3. **Armada** — master model, foto katalog, unit fisik, nomor polisi opsional, status operasional, kalender dan perawatan.
4. **Harga & Promosi** — rate, opsi harga, harga pembanding, diskon, periode, target, aturan kombinasi dan audit perubahan.
5. **Pelanggan & Member** — pendaftaran, verifikasi, login, profil, alamat/kontak, riwayat booking dan preferensi dengan akses yang aman.
6. **Commerce** — wishlist, cart, checkout, kupon bila disetujui, pembayaran, konfirmasi, dan status pesanan.
7. **Pengaturan** — pengguna admin/role, kanal booking, konfigurasi layanan, log aktivitas, serta status integrasi.

Area pelanggan/member terpisah dari admin. Wishlist, cart, checkout, dan riwayat pelanggan menggunakan identitas member bila login; kebijakan guest checkout harus diputuskan sebelum implementasi. Jangan menyimpan data pembayaran sensitif sendiri; integrasi payment gateway dan aturan privasi harus ditetapkan sebelum transaksi uang nyata.

## 16. Strategi implementasi vertikal: satu produk sampai tuntas

- Implementasi tidak dilakukan dengan membuat banyak layar mockup sekaligus. Pilih satu produk representatif: One Day Tour.
- Selesaikan alur vertikal dari database/migration, API admin, editor data, API publik, integrasi frontend, harga/promo, itinerary/FAQ/SEO, preview/publikasi, hingga pemesanan dan pencatatan operasional yang relevan.
- Uji backend dan frontend sebagai satu perjalanan pengguna: admin membuat/mengubah produk, mengatur harga dan promo, mempublikasikan, pelanggan membuka halaman, melihat harga yang benar, memilih opsi/tanggal, dan mengirim pemesanan.
- Lakukan regression test mobile/desktop, validasi respons API, keamanan admin, data persistence, audit, dan aturan bisnis sebelum produk berikutnya dibuat.
- Setelah pola One Day Tour terbukti, gunakan model data/komponen yang sama untuk produk berikutnya; jangan menduplikasi sistem harga, media, atau booking.
- Railway Free dipakai untuk menguji batas operasional dan biaya aktual tanpa upgrade atau pembayaran otomatis. Catat cold start/sleep, batas kredit, stabilitas, dan perilaku deploy. Jangan gunakan untuk transaksi/data pelanggan kritis sampai backup/restore dan ketersediaan produksi terbukti; target migrasi tetap VPS Hostinger.

Ketentuan ini adalah keputusan arsitektur dan backlog. Modul yang belum memiliki implementasi serta bukti pengujian tetap berstatus belum selesai.