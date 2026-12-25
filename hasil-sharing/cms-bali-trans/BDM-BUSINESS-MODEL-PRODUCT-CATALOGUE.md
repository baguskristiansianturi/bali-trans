# BDM Trans — Business Model & Product/Service Catalogue

> Status: baseline klasifikasi bisnis untuk perencanaan backend. Dokumen ini mendefinisikan jenis barang/jasa yang dijual BDM Trans, bukan daftar SKU atau klaim bahwa seluruh penawaran sudah tersedia. Nama vendor, harga, inventori, durasi, syarat, dan produk aktual hanya boleh dimasukkan setelah diverifikasi oleh Owner.

## 1. Batas ruang lingkup

Dokumen ini hanya mengatur **produk dan layanan yang dapat ditawarkan, dipesan, dan ditransaksikan**. Destinasi, artikel/blog, halaman informasi, kategori konten, foto, dan itinerary editorial bukan kategori produk. Data tersebut dapat menjadi konten pendukung atau atribut produk, tetapi tidak boleh dihitung sebagai jenis penjualan tersendiri.

Katalog BDM menggunakan enam kategori bisnis tingkat atas berikut. Kategori ini stabil; pilihan kendaraan, jumlah hari, tipe tiket, sesi aktivitas, fasilitas, dan opsi lainnya menjadi tipe/varian/konfigurasi di bawah kategori yang tepat, bukan kategori bisnis baru.

## 2. Taksonomi produk dan layanan

### 2.1 Sewa Mobil dengan Sopir

**Yang dijual:** jasa penyediaan kendaraan untuk perjalanan pelanggan dengan pengemudi.

- Kategori produk: `chauffeur_vehicle_rental`.
- Varian/atribut: model atau kelas kendaraan (mis. Avanza, Innova, Hiace, Alphard), kapasitas, bagasi, kelas layanan, area layanan, durasi/jam layanan, titik jemput, dan ketentuan overtime.
- Sumber pemenuhan: armada milik sendiri atau mitra; sumber unit harus tercatat agar availability dan biaya dapat dihitung dengan benar.
- Unit jual: per kendaraan/per trip atau per durasi yang ditetapkan rate plan; jangan mengasumsikan semua kendaraan memiliki satu unit harga.
- Operasional: jadwal layanan, alokasi unit, pengemudi, pickup, status penugasan, overtime, dan penyelesaian layanan.
- Harga: rate berdasarkan kendaraan, durasi, area/rute atau paket layanan; biaya tambahan harus berupa komponen terdefinisi dan masuk snapshot booking.
- Tidak termasuk: sewa tanpa sopir. Itu kategori layanan terpisah dengan aturan serah-terima dan tanggung jawab kendaraan berbeda.

### 2.2 Sewa Mobil Tanpa Sopir

**Yang dijual:** hak penggunaan kendaraan oleh penyewa tanpa pengemudi dari BDM.

- Kategori produk: `self_drive_vehicle_rental`.
- Varian/atribut kendaraan tetap menggunakan master model/kelas yang sama dengan kategori 2.1; unit fisik tetap satu sumber data armada.
- Aturan wajib sebelum sellable: persyaratan usia/pengemudi, SIM dan dokumen, deposit/jaminan, durasi minimum, batas area/kilometer, bahan bakar, keterlambatan, denda, kerusakan/kecelakaan, asuransi, inspeksi awal/akhir, dan kebijakan pembatalan.
- Operasional: pemeriksaan kelayakan penyewa, verifikasi dokumen, reservasi unit, kontrak/serah-terima, odometer dan kondisi kendaraan saat keluar/kembali, deposit dan penyelesaian biaya.
- Availability harus mencegah satu unit disewakan pada rentang waktu yang bertabrakan, termasuk buffer inspeksi/serah-terima.
- Jangan aktifkan kategori ini hanya karena master kendaraan tersedia; kebijakan risiko, dokumen, kontrak, dan proses handover harus disetujui Owner terlebih dahulu.

### 2.3 Paket Tur Harian

**Yang dijual:** satu layanan perjalanan/tur dengan tanggal layanan tertentu dan cakupan paket yang ditentukan.

- Kategori produk: `day_tour_package`.
- Varian: paket/tema/rute, pilihan kendaraan atau kapasitas, bahasa/pemandu jika ditawarkan, jumlah peserta, serta opsi inklusi.
- Data itinerary merupakan isi/komponen paket, bukan produk terpisah dan bukan katalog destinasi.
- Setiap paket harus mendefinisikan durasi/jam layanan, titik jemput dan area, komponen termasuk/tidak termasuk, biaya tambahan, kapasitas, syarat minimum peserta, serta aturan perubahan/pembatalan.
- Unit harga dapat per kendaraan, per orang, per grup, atau kombinasi komponen; rate engine harus menyimpan basis hitung yang eksplisit.
- Operasional: jadwal, alokasi kendaraan/pengemudi/pemandu/vendor, konfirmasi tiket atau reservasi pihak ketiga bila termasuk, manifest, dan status pelaksanaan.
- Harga yang ditampilkan ke pelanggan harus berasal dari quote backend berdasarkan tanggal, jumlah peserta, pilihan, promosi, dan komponen paket yang berlaku.

### 2.4 Paket Tur Beberapa Hari

**Yang dijual:** satu paket perjalanan berurutan dengan layanan lintas beberapa hari.

- Kategori produk: `multi_day_tour_package`.
- Varian utama: jumlah hari/malam dan konfigurasi paket. Contoh durasi 3–10 hari adalah rentang pengembangan yang pernah dibahas, bukan batas maksimum permanen.
- Struktur paket: hari-ke-hari, layanan transportasi, akomodasi, makan, tiket/aktivitas, pemandu, serta komponen lain hanya jika benar-benar termasuk dalam penawaran.
- Tiap komponen harus memiliki status include/optional/excluded, kuantitas, pemasok atau sumber pemenuhan, biaya, dan aturan perubahan.
- Harga perlu mendukung per orang, per grup, okupansi kamar, tipe kendaraan, musim/tanggal, dan surcharge yang relevan; jangan menyimpan seluruh paket sebagai satu angka tanpa rincian kalkulasi.
- Operasional membutuhkan master itinerary per hari, alokasi resource lintas tanggal, supplier confirmation, room/participant configuration bila akomodasi dijual, serta satu booking induk dengan service lines terhubung.
- Perubahan satu komponen harus menghasilkan perubahan/versi quote yang dapat diaudit; snapshot komersial booking yang sudah dikonfirmasi tidak boleh diam-diam berubah.

### 2.5 Tiket

**Yang dijual:** hak masuk, hak menggunakan layanan berjadwal, atau entitlement yang diterbitkan/diotorisasi oleh operator/penyelenggara lain dan dapat ditebus pelanggan. Tiket adalah produk transaksi tersendiri; lokasi/atraksi tempat tiket berlaku hanyalah referensi produk.

- Kategori produk: `ticket`.
- Jenis tiket yang dapat didukung model (bukan pernyataan bahwa BDM sudah menjual semuanya): tiket masuk; tiket bertanggal atau open-date; sesi/jam masuk; tiket pertunjukan/event; pass beberapa kunjungan/hari; tiket transportasi; serta combo/bundle tiket.
- Identitas penawaran harus mencatat penerbit/operator, produk/jenis entitlement, masa berlaku, tanggal atau slot jika wajib, aturan penebusan, nama peserta jika diwajibkan, batas usia/kategori pengunjung, kuota, dan syarat perubahan/refund.
- Unit jual dapat per tiket/orang, per kendaraan, per grup, atau per pass; kuantitas dan kategori pengunjung (dewasa/anak/lainnya) harus eksplisit.
- Sumber fulfillment dapat berupa stok/kuota langsung, allotment mitra, atau pemesanan berdasarkan konfirmasi vendor. Simpan sumber dan status konfirmasi; jangan tampilkan instant confirmation jika vendor belum mengonfirmasi.
- Backend perlu memisahkan: katalog tiket, rate/price, availability/stock atau allotment, booking line, issuance/fulfillment, dan redemption/usage status bila BDM memang mengelola proses tersebut.
- Status operasional minimal dirancang agar dapat membedakan pending supplier confirmation, confirmed, issued/delivered, redeemed/used, expired, cancelled, dan refunded sesuai kemampuan vendor. Status yang tidak relevan tidak perlu dipaksakan ke semua tiket.
- Kode voucher/barcode adalah data fulfillment sensitif: akses dibatasi ke pemesan dan staf berwenang; jangan menyimpan data sensitif di log atau menampilkannya di katalog publik.
- Jika tiket menjadi bagian dari paket tur, tiket dicatat sebagai komponen/booking line yang terhubung ke paket dan pemasok, bukan dibuat menjadi penjualan ganda. Aturan siapa yang menerbitkan dan menanggung perubahan/refund harus jelas.

### 2.6 Aktivitas

**Yang dijual:** pengalaman atau kegiatan yang diikuti/dijalankan pelanggan, biasanya memiliki durasi, jadwal/sesi, kapasitas peserta, instruktur/guide/operator, dan instruksi keselamatan/partisipasi. Aktivitas berbeda dari tiket: tiket terutama memberikan entitlement masuk/akses; aktivitas menjual pelaksanaan pengalaman/kegiatan. Sebuah aktivitas dapat menyertakan tiket masuk sebagai komponen, tetapi kedua komponen tidak boleh dihitung ganda.

- Kategori produk: `activity`.
- Jenis pengalaman yang dapat ditampung model (contoh klasifikasi, belum merupakan daftar produk BDM yang terverifikasi): aktivitas air, petualangan/outdoor, kelas atau workshop, pengalaman budaya, tur berpemandu tematik, pelayaran/rekreasi, dan pengalaman keluarga.
- Konfigurasi: operator, lokasi pelaksanaan sebagai referensi, durasi, bahasa, usia/tinggi/berat atau syarat kemampuan bila relevan, perlengkapan, instruksi keselamatan, titik kumpul/pickup, dan apa yang termasuk/tidak termasuk.
- Penjualan dapat per peserta, per sesi, per grup/private booking, atau per unit aktivitas. Rate basis dan batas minimum/maksimum peserta harus eksplisit.
- Availability umumnya berbasis sesi/jadwal dan kapasitas; dukung tanggal, waktu mulai, durasi, kapasitas tersisa, cut-off booking, blackout, dan konfirmasi mitra. Aktivitas tanpa jadwal tetap dapat memakai request-to-book bila operator mengonfirmasi manual.
- Operasional: supplier/operator assignment, roster peserta, instruksi kehadiran, status konfirmasi, check-in/attendance jika proses itu memang disediakan, completion/no-show, serta incident/safety note dengan akses terbatas.
- Kebijakan cuaca, pembatalan oleh operator, reschedule, keterlambatan, no-show, refund, dan kebutuhan kesehatan/keselamatan harus ditetapkan per produk; jangan menganggap satu aturan berlaku untuk seluruh aktivitas.
- Jika aktivitas mencakup tiket masuk, transportasi, makanan atau perlengkapan, definisikan tiap komponen sebagai included/optional/excluded dengan sumber biaya dan fulfillment yang jelas.

## 3. Model data lintas kategori

Gunakan satu katalog produk kanonis dengan `product_type` yang dibatasi pada enam kategori di atas. Jangan membuat tabel katalog terpisah untuk setiap kategori bila atribut bersama dapat dinormalisasi.

Data bersama:
- identitas produk, SKU/internal code, nama, slug, deskripsi penjualan, status draft/review/published/archived, channel, bahasa, media reference, dan audit;
- variant/configuration yang terikat pada produk; jangan menggunakan nama kendaraan atau jumlah hari sebagai kategori;
- rate plans dengan currency, exact decimal, unit/basis hitung, valid-from/to, weekday/season, participant band, occupancy atau vehicle class bila relevan;
- sellability/availability policy, booking window, blackout, capacity atau inventory source;
- inclusion/exclusion, add-ons, surcharges, cancellation/change policy, dan supplier/fulfillment source;
- booking line snapshot: nama/opsi yang dibeli, tanggal layanan, kuantitas, peserta, rate, diskon, komponen, syarat dan total saat transaksi;
- status dan riwayat perubahan yang diaudit. Draft katalog boleh berubah; booking dan dokumen finansial yang sudah diterbitkan harus mempertahankan snapshot historis.

Data khusus kategori berada pada extension/configuration yang tervalidasi per product_type:
- sewa dengan sopir: vehicle class, service duration/area, driver and dispatch requirements;
- sewa tanpa sopir: rental term, driver eligibility, deposit, handover/return inspection;
- tur harian: day schedule, itinerary, service inclusions and day capacity;
- tur beberapa hari: day-by-day services, lodging/room configuration where sold, linked service components;
- tiket: issuer, entitlement, validity, admission slot, allotment/issuance/redemption;
- aktivitas: operator, session, duration, capacity, participant requirements and safety instructions.

## 4. Aturan transaksi dan integrasi

1. Satu customer identity dan satu booking ledger untuk semua kategori dan kanal penjualan.
2. Cart/wishlist/itinerary tidak memesan stok, tidak mengunci harga, dan tidak mengurangi kapasitas.
3. Checkout menghitung ulang harga, syarat, kapasitas, dan konfirmasi vendor di server.
4. Booking dapat memiliki beberapa service lines; setiap line menyimpan product type dan snapshot komersial sendiri.
5. Availability policy tidak boleh disamaratakan: unit kendaraan memakai time-range allocation; tiket dapat memakai stock/allotment/dated entry; aktivitas memakai session capacity; paket multi-hari memerlukan resource lintas tanggal.
6. Inquiry atau permintaan penawaran tidak otomatis mengurangi inventori.
7. Status booking, status konfirmasi supplier, status pemenuhan layanan, dan status pembayaran adalah lifecycle berbeda.
8. Pembayaran terverifikasi dan dokumen issued memiliki riwayat immutable; refund/reversal dicatat sebagai transaksi baru, bukan mengubah sejarah.
9. Produk yang membutuhkan konfirmasi vendor harus jelas sebagai request-to-book/pending confirmation sampai konfirmasi benar-benar diterima.
10. Website publik, Admin, dan Member Area membaca/mengubah domain yang sama melalui API sesuai hak akses.

## 5. Backend vertical slices yang mengikuti model bisnis

Urutan implementasi yang disarankan:
1. Product type registry + canonical catalogue and variant validation untuk enam kategori.
2. Pricing/rate contract lintas kategori dengan unit hitung yang eksplisit.
3. Availability contract per kategori: vehicle allocation, ticket stock/allotment, activity sessions/capacity, tour resource schedules.
4. Booking multi-line dan snapshot komersial.
5. Supplier confirmation dan operational fulfillment per service line.
6. Dokumen, pembayaran, refund, finance, reporting dan customer portal integration.

Jangan membangun semua enam kategori sekaligus. Pilih satu kategori, selesaikan business rules dan backend vertical slice sampai lulus integration/E2E acceptance, lalu lanjut kategori berikutnya. Shared primitives tetap dirancang agar kategori berikutnya tidak memerlukan arsitektur ulang.

## 6. Keputusan yang belum boleh diasumsikan

- Daftar SKU/produk tiket dan aktivitas yang benar-benar dijual BDM.
- Nama dan kontrak supplier/operator, komisi/net rate, allotment, cut-off, dan cara konfirmasi.
- Apakah tiket diterbitkan otomatis oleh API vendor, manual oleh staf, atau dikirim oleh supplier.
- Apakah BDM menangani redemption/check-in atau hanya menjual dan menyerahkan voucher.
- Sesi, kapasitas, syarat peserta, keselamatan, cuaca, reschedule dan refund untuk setiap aktivitas.
- Kebijakan final self-drive: deposit, dokumen, usia, asuransi, kilometer, area, inspeksi dan tanggung jawab.
- Detail inclusions, lodging, meal, guide dan kapasitas untuk paket tur.
- Pajak, biaya vendor, margin, komisi, pembulatan dan aturan promosi per kategori.

Owner harus mengonfirmasi data komersial/operasional tersebut sebelum produk dipublikasikan atau dibuat sellable. Jangan membuat produk, vendor, harga, stok, kapasitas, atau transaksi fiktif untuk mengisi kekosongan.

## 7. Hubungan dengan master backend

Dokumen ini melengkapi `MASTER-BACKEND-FOUNDATION.md`. Master backend tetap menjadi acuan arsitektur dan domain perusahaan; dokumen ini menjadi acuan klasifikasi bisnis yang dijual. Jika klasifikasi produk berubah, revisi dokumen ini dan catat dampaknya pada skema/API sebelum implementasi.


## 8. Audit awal terhadap backend yang sudah ada (25 Desember 2026)

Audit dilakukan pada `backend/catalog.go`, `backend/bookings.go`, `backend/availability.go`, migrations 002/004/008, dan `backend/openapi.yaml`.

### Yang sudah tersedia dan dapat dipakai ulang
- Satu `catalog_products` dan `pricing_rates` bersama; harga menggunakan NUMERIC/exact decimal dan rate unit saat ini `per_vehicle`, `per_person`, `per_day`, `per_trip`, `per_package`.
- Master model kendaraan terpisah dari unit fisik; produk dapat dihubungkan dengan model kendaraan dan minimum unit.
- Booking ledger dan booking line menyimpan tanggal layanan, peserta, kuantitas, harga, dan price snapshot.
- Availability kendaraan memakai unit fisik, rentang waktu, hold/confirmed allocation, blok maintenance/operasional, dan perlindungan bentrok.
- Vendor master sudah mengenali tipe vendor `activity` dan `ticketing`; operational assignment sudah memiliki tipe `activity` dan `ticket`.
- Itinerary, FAQ, SEO dan media reference sudah memiliki fondasi tabel katalog.

### Gap penting sebelum enam kategori dapat dinyatakan didukung
1. **Taksonomi belum sama dengan model bisnis BDM.** Database dan Go masih memakai legacy product types `car_rental`, `airport_transfer`, `port_transfer`, `intercity_transfer`, `private_tour`, `one_day_tour`, `multi_day_tour`, `activity`. Belum ada product type eksplisit untuk sewa dengan sopir vs tanpa sopir, atau tiket. `private_tour` dan `one_day_tour` berpotensi tumpang tindih. Jangan mengubah arti record lama atau menghapus alias sebelum pemetaan data diperiksa.
2. **Pemetaan armada belum cukup untuk dua jenis rental.** Jalur booking saat ini melakukan alokasi unit hanya untuk `car_rental`; belum ada pemisahan kebijakan driver vs self-drive, deposit, dokumen pengemudi, kontrak, inspeksi serah-terima/kembali, odometer dan liability self-drive.
3. **Tiket belum memiliki domain fulfillment khusus.** Vendor type dan assignment type tersedia, tetapi belum ada model ticket issuer/entitlement, dated validity/slot, allotment/stock, issuance, voucher privacy, redemption, expiry dan refund policy per vendor.
4. **Aktivitas baru memiliki label katalog umum.** Belum ada session schedule, session capacity, participant constraints, cut-off, operator confirmation, attendance/no-show, safety/weather policy dan reschedule/refund lifecycle.
5. **Tur belum memiliki sellability/operations lengkap.** Itinerary editorial tersedia, tetapi bukan pengganti jadwal operasional, komponen paket, linked supplier services, manifest, kapasitas, atau resource lintas hari. Day tour dan multi-day perlu aturan berbeda.
6. **Pricing masih terlalu generik.** Lima rate units tersedia, tetapi belum cukup sendiri untuk participant bands, vehicle class, occupancy, session, date/season, child/adult pricing, add-ons, included components, supplier net cost dan surcharge yang tervalidasi.
7. **Booking API saat ini satu item per request.** Multi-line atomic checkout, komponen paket, komponen tiket/aktivitas, dan line-level supplier fulfillment belum lengkap.
8. **OpenAPI tertinggal dari runtime.** Runtime validator mendukung `activity`, tetapi enum `CatalogProductInput.product_type` di OpenAPI belum memasukkannya. Kontrak juga belum mencerminkan enam kategori BDM.
9. **Lifecycle supplier terpisah dari booking/payment masih perlu diperdalam.** Status booking, supplier confirmation, issuance/fulfillment, service completion, dan payment harus tetap berbeda.

### Keputusan migrasi
- Jangan langsung mengganti legacy enum atau memaksa semua tipe lama ke enam kategori melalui satu migration.
- Langkah berikut adalah membuat mapping table legacy → BDM category, mengaudit seluruh produk yang sudah ada termasuk Bedugul, menambahkan contract tests, lalu melakukan additive migration yang mempertahankan kompatibilitas.
- Jangan publish/aktifkan product type baru sebelum endpoint, pricing, availability/fulfillment, OpenAPI, migration upgrade test dan end-to-end acceptance kategori tersebut lulus.
