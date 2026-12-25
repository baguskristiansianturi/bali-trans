# BDM Trans — Business Model & Product/Service Catalogue

> Status: baseline klasifikasi bisnis untuk perencanaan backend. Dokumen ini mendefinisikan jenis barang/jasa yang dijual BDM Trans, bukan daftar SKU atau klaim bahwa seluruh penawaran sudah tersedia. Nama vendor, harga, inventori, durasi, syarat, dan produk aktual hanya boleh dimasukkan setelah diverifikasi oleh Owner.

## 1. Batas ruang lingkup dan prinsip klasifikasi

BDM menjual **layanan perjalanan dan produk tiket**. Konten bukan produk: konten adalah cara produk ditemukan, dijelaskan, dipromosikan, dibandingkan, dan dikonversi menjadi pemesanan. Destinasi, artikel, halaman inspirasi, kategori editorial, foto, dan itinerary publik adalah materi/referensi penjualan, bukan kategori yang dijual.

**Aktivitas dan pengalaman wisata dijual dalam bentuk tiket.** Karena itu aktivitas/pengalaman bukan kategori produk keenam yang berdiri sendiri. Tiket adalah bentuk produk/transaksi; aktivitas atau pengalaman menjelaskan apa yang didapat/dilakukan pelanggan dan menjadi tipe/konten/atribut dari penawaran tiket. Satu tiket dapat memberi akses masuk, slot sesi, atau partisipasi pada suatu pengalaman. Jangan membuat penjualan ganda antara "tiket" dan "aktivitas".

Katalog komersial BDM memiliki lima kelompok utama:
1. Sewa mobil dengan sopir.
2. Sewa mobil tanpa sopir.
3. Paket tur harian.
4. Paket tur beberapa hari.
5. Tiket aktivitas dan pengalaman wisata.

Model kendaraan, jumlah hari, jenis pengalaman, tema, lokasi, dan format konten adalah varian/atribut/referensi, bukan kelompok bisnis baru.

## 2. Model bisnis dan struktur penawaran

### 2.1 Sewa Mobil dengan Sopir

**Yang dijual:** jasa transportasi/perjalanan menggunakan kendaraan dengan pengemudi.

- Internal type: `chauffeur_vehicle_rental`.
- Kendaraan seperti Avanza, Innova, Hiace, Alphard dan lainnya adalah pilihan kelas/model/unit armada di dalam kategori ini.
- Konfigurasi penawaran: kelas/model, kapasitas penumpang dan bagasi, durasi/jam, area layanan, titik jemput/antar, rute bila relevan, overtime, serta inklusi/eksklusi.
- Pemenuhan: alokasi unit kendaraan dan pengemudi, jadwal, pickup, dispatch, penyelesaian layanan.
- Harga: basis per kendaraan/per trip/per durasi sesuai rate plan; biaya tambahan harus terdefinisi dan masuk snapshot transaksi.
- Armada sendiri dan mitra harus dibedakan sebagai sumber pemenuhan dan biaya.

### 2.2 Sewa Mobil Tanpa Sopir

**Yang dijual:** jasa penyewaan kendaraan yang dikemudikan penyewa.

- Internal type: `self_drive_vehicle_rental`.
- Menggunakan master model dan unit kendaraan yang sama dengan sewa bersopir; kategori layanan dan aturan transaksinya berbeda.
- Sebelum dijual, Owner harus menetapkan syarat usia dan SIM, verifikasi identitas/dokumen, deposit, durasi minimum, batas area/kilometer, bahan bakar, keterlambatan, denda, kerusakan/kecelakaan, asuransi, pembatalan, serta prosedur serah-terima dan pengembalian.
- Pemenuhan mencakup pemeriksaan penyewa, reservasi unit, kontrak, inspeksi kondisi dan odometer saat keluar/kembali, deposit, dan penyelesaian biaya.
- Availability mengunci unit pada rentang sewa termasuk buffer handover/inspection agar tidak terjadi double booking.

### 2.3 Paket Tur Harian

**Yang dijual:** satu paket jasa perjalanan/tur untuk satu hari layanan.

- Internal type: `day_tour_package`.
- Konfigurasi dapat mencakup tema/rute, durasi, jadwal, kapasitas, pilihan kendaraan, pemandu, jumlah peserta, titik jemput, serta pilihan komponen.
- Itinerary adalah susunan layanan dalam paket, bukan produk terpisah. Destinasi hanya referensi tempat pada itinerary.
- Setiap komponen harus ditandai included, optional, atau excluded dan memiliki kuantitas, sumber pemenuhan, biaya, serta ketentuan.
- Rate basis dapat per kendaraan, per orang, per grup atau kombinasi; basis hitung wajib eksplisit.
- Operasional: jadwal, manifest, alokasi kendaraan/pengemudi/pemandu, dan konfirmasi supplier untuk komponen yang melibatkan pihak ketiga.

### 2.4 Paket Tur Beberapa Hari

**Yang dijual:** satu paket perjalanan terpadu dengan layanan lintas beberapa hari.

- Internal type: `multi_day_tour_package`.
- Jumlah hari/malam adalah konfigurasi/varian paket, bukan kategori produk tersendiri.
- Komponen dapat mencakup transportasi, akomodasi, makan, tiket pengalaman, pemandu dan layanan lain hanya jika benar-benar termasuk penawaran.
- Setiap hari dan komponen memiliki jadwal, kuantitas, status included/optional/excluded, supplier/source, biaya, dan aturan perubahan.
- Harga perlu mendukung basis per orang/per grup, konfigurasi kamar/okupansi bila akomodasi dijual, kelas kendaraan, musim/tanggal, dan surcharge.
- Operasional membutuhkan resource scheduling lintas tanggal, supplier confirmation, manifest, serta satu booking induk dengan komponen layanan terhubung.
- Snapshot komersial yang telah dikonfirmasi tidak boleh berubah diam-diam ketika master paket diedit.

### 2.5 Tiket Aktivitas dan Pengalaman Wisata

**Yang dijual:** tiket yang memberikan pelanggan hak masuk, akses, slot, atau partisipasi pada aktivitas/pengalaman wisata.

- Internal type: `ticket`.
- Aktivitas/pengalaman adalah deskripsi nilai dan bentuk partisipasi yang didapat pelanggan melalui tiket; bukan product type terpisah.
- Bentuk penawaran dapat berupa tiket masuk, tiket aktivitas terjadwal, pengalaman dengan instruktur/pemandu, sesi rekreasi, kelas/workshop, pengalaman budaya, petualangan/outdoor, aktivitas air, pelayaran/rekreasi, pertunjukan/event, pass, atau kombinasi tiket. Ini adalah kemampuan klasifikasi katalog, bukan klaim bahwa BDM sudah memiliki semua SKU tersebut.
- Konten penjualan menjelaskan pengalaman: apa yang dilakukan, durasi, suasana/manfaat, siapa yang cocok, apa yang termasuk, persyaratan peserta, panduan persiapan, foto/video, FAQ, dan alasan memilih. Konten tersebut melekat pada penawaran tiket sebagai merchandising; bukan produk tambahan.
- Data komersial tiket: penerbit/operator, jenis entitlement, kategori peserta (dewasa/anak/dll.), unit jual, harga, tanggal berlaku, open-date atau dated ticket, slot/sesi, masa berlaku, kuota/allotment, cut-off, aturan perubahan/pembatalan/refund, serta syarat penebusan.
- Data pengalaman: durasi, jadwal/sesi, kapasitas, usia/tinggi/berat/kemampuan jika relevan, bahasa, perlengkapan, titik kumpul/pickup, instruksi keselamatan, cuaca, dan kebutuhan pendamping.
- Fulfillment: stok langsung atau allotment mitra, status konfirmasi operator, penerbitan/penyerahan tiket atau voucher, expiry, redemption/attendance bila BDM/operator mendukungnya. Jangan menjanjikan instant confirmation bila supplier belum mengonfirmasi.
- Voucher/barcode dan data penebusan adalah data terbatas; hanya pemesan dan staf berwenang yang boleh mengaksesnya.
- Bila tiket aktivitas menjadi komponen paket tur, tautkan sebagai komponen/booking line yang sama dalam satu booking, dengan aturan biaya dan fulfillment yang jelas. Jangan menjual atau menghitungnya dua kali.

## 3. Konten sebagai lapisan penjualan (merchandising)

Konten membantu pelanggan memahami dan membeli penawaran, tetapi tidak mengubah jenis produk. Satu produk tiket dapat memiliki beberapa cara presentasi: landing page pengalaman, artikel inspirasi, halaman kategori, kampanye, atau kartu katalog. Satu konten dapat mengarahkan ke satu atau beberapa produk tiket. Hubungan konten-produk harus berupa referensi/relasi, bukan duplikasi SKU atau inventori.

Konten minimal dapat mengelola judul, ringkasan, cerita/deskripsi, media, highlight, itinerary/agenda pengalaman, inclusions/exclusions, FAQ, SEO, bahasa, CTA dan relasi ke produk yang dapat dipesan. Konten boleh berstatus draft/published; status publikasi konten tidak boleh otomatis mengubah stok atau sellability produk.

## 4. Model data dan domain backend

Gunakan katalog produk kanonis dengan lima kelompok komersial di atas. Hindari membuat satu katalog berbeda untuk setiap halaman konten.

Data bersama:
- product identity/SKU, nama, slug, deskripsi singkat, status sellable, channel, bahasa, audit;
- variant/configuration yang tervalidasi berdasarkan product type;
- rate plan dengan currency, exact decimal, unit/basis hitung, masa berlaku, tanggal/musim, participant band dan add-ons;
- availability/fulfillment policy, booking window, blackout, capacity atau inventory source;
- inclusions/exclusions, surcharge, cancellation/change policy, supplier/source;
- relasi konten-ke-produk untuk merchandising;
- booking line snapshot berisi penawaran/varian yang dibeli, tanggal layanan, peserta, kuantitas, harga, diskon, komponen dan syarat pada saat transaksi.

Domain khusus:
- chauffeur rental: vehicle class/unit, durasi/area, driver dan dispatch;
- self-drive rental: rental term, driver eligibility, deposit, dokumen, kontrak, handover/return inspection;
- day tour: jadwal harian, itinerary operasional, resource dan kapasitas;
- multi-day tour: itinerary per hari dan linked service components lintas tanggal;
- ticket: issuer/operator, entitlement, validity, dated slot, allotment, ticket issuance/voucher, redemption/expiry bila tersedia;
- experience configuration pada tiket: session, duration, capacity, participant requirements, safety dan operator instructions.

## 5. Aturan transaksi lintas kategori

1. Satu customer identity dan satu booking ledger untuk seluruh produk dan kanal penjualan.
2. Konten, wishlist, dan itinerary pelanggan tidak memesan stok atau mengunci harga.
3. Checkout menghitung ulang harga, syarat, kuota, dan konfirmasi supplier di server.
4. Booking dapat memuat beberapa service lines; setiap line menyimpan product type dan snapshot sendiri.
5. Availability berbeda menurut bisnis: kendaraan memakai alokasi unit/rentang waktu; tiket memakai kuota/allotment/validity/slot; tur memakai resource schedule dan kapasitas.
6. Inquiry tidak otomatis mengurangi inventori.
7. Booking status, supplier confirmation, ticket issuance/fulfillment, service completion, dan payment status adalah lifecycle terpisah.
8. Riwayat pembayaran dan dokumen issued immutable; refund/reversal dicatat sebagai transaksi baru.
9. Penawaran yang perlu konfirmasi operator harus tampil sebagai request-to-book/pending confirmation sampai benar-benar dikonfirmasi.
10. Website, Admin, dan Member Area mengonsumsi domain yang sama melalui API sesuai hak akses.

## 6. Urutan backend vertical slice

1. Rapikan canonical product taxonomy dan mapping legacy tanpa merusak data.
2. Stabilkan product configuration, pricing contract, content-to-product relationship dan OpenAPI.
3. Selesaikan satu vertical slice rental bersopir: rate, availability, booking, dispatch dan invoice.
4. Implementasikan self-drive setelah kebijakan risiko/kontrak disetujui.
5. Implementasikan day tour dan multi-day tour dengan komponen layanan dan resource schedule.
6. Implementasikan ticket inventory/allotment, operator confirmation, issuance/voucher dan redemption lifecycle.
7. Hubungkan seluruh kategori dengan multi-line checkout, supplier operations, payment, invoice dan Member Area.

Satu slice harus lulus migration upgrade, API contract, integration, security/ownership, dan end-to-end acceptance sebelum dinyatakan selesai. Kategori berikutnya memakai fondasi bersama; jangan membangun semua sekaligus.

## 7. Keputusan komersial yang masih perlu dikonfirmasi

- SKU tiket dan pengalaman yang benar-benar akan dijual, supplier/operator, kontrak, net rate/komisi, kuota dan cara konfirmasi.
- Apakah BDM menerbitkan voucher sendiri, meneruskan voucher supplier, atau menggunakan API operator.
- Redemption/check-in dikelola BDM, operator, atau tidak termasuk proses BDM.
- Harga peserta dewasa/anak, sesi, masa berlaku, cut-off, refund/reschedule dan aturan cuaca untuk setiap tiket.
- Kebijakan self-drive: dokumen, usia, deposit, asuransi, area, kilometer, inspeksi dan tanggung jawab.
- Isi paket tur, kapasitas, resource, supplier, harga, komponen dan kebijakan perubahan.
- Pajak, biaya supplier, margin, komisi, pembulatan dan promosi per produk.

Jangan mengarang SKU, vendor, harga, kuota, kapasitas atau transaksi. Owner memvalidasi data sebelum produk dinyatakan sellable.

## 8. Hubungan dengan master backend

Dokumen ini menjadi sumber acuan tentang **apa yang BDM jual dan bagaimana penawaran itu diklasifikasikan**. `MASTER-BACKEND-FOUNDATION.md` tetap menjadi acuan arsitektur, domain perusahaan, dan standar teknis. Perubahan klasifikasi harus dicatat sebelum perubahan skema/API.

## 9. Audit awal terhadap backend yang sudah ada (25 Desember 2026)

Audit dilakukan pada `backend/catalog.go`, `backend/bookings.go`, `backend/availability.go`, migrations 002/004/008, dan `backend/openapi.yaml`.

### Fondasi yang sudah tersedia
- Satu `catalog_products` dan `pricing_rates` bersama; exact decimal dan rate unit saat ini `per_vehicle`, `per_person`, `per_day`, `per_trip`, `per_package`.
- Master model kendaraan terpisah dari unit fisik.
- Booking ledger/line dengan tanggal layanan, peserta, kuantitas, harga dan snapshot.
- Availability kendaraan memakai unit fisik, rentang waktu, allocation dan maintenance blocks.
- Vendor master mengenali vendor `activity` dan `ticketing`; operational assignment memiliki tipe `activity` dan `ticket`.
- Fondasi itinerary, FAQ, SEO dan media.

### Gap backend terhadap model bisnis yang benar
1. Legacy product type belum sesuai lima kelompok BDM. Saat ini masih ada `car_rental`, `airport_transfer`, `port_transfer`, `intercity_transfer`, `private_tour`, `one_day_tour`, `multi_day_tour`, `activity`. Belum ada pemisahan eksplisit chauffeur/self-drive dan belum ada `ticket`. `private_tour` dan `one_day_tour` berpotensi overlap.
2. Jalur booking saat ini hanya mengalokasikan armada untuk legacy `car_rental`; self-drive deposit, eligibility, contract, inspection dan liability belum ada.
3. Tiket belum memiliki entitlement, validity/slot, allotment, issuance/voucher, redemption dan expiry model.
4. Aktivitas/pengalaman belum seharusnya menjadi kategori produk terpisah; atribut pengalaman dan konten penjualannya perlu dimodelkan terkait produk `ticket`, termasuk session/capacity, participant constraints, safety/weather dan operator fulfillment.
5. Itinerary editorial bukan pengganti jadwal operasional, komponen paket, supplier confirmation, manifest dan resource lintas hari.
6. Rate units masih generik; belum cukup untuk participant bands, vehicle class, occupancy, session, date/season, add-ons, included components, supplier net cost dan surcharge.
7. Booking create saat ini satu item per request; multi-line atomic checkout dan linked package/ticket components belum lengkap.
8. OpenAPI enum `CatalogProductInput.product_type` belum konsisten dengan validator runtime yang menerima `activity`; kontrak perlu diselaraskan saat taxonomy API diperbarui.
9. Supplier confirmation, ticket fulfillment, service completion, booking dan payment lifecycle harus dipisahkan.

### Aturan migrasi
- Jangan mengganti legacy enum secara destruktif atau diam-diam memetakan produk lama/Bedugul.
- Buat mapping legacy → lima kelompok BDM dan audit semua record sebelum migration additive.
- `activity` legacy harus diperlakukan sebagai data lama yang perlu diklasifikasikan: apakah sebenarnya tiket pengalaman, konten penjualan, atau referensi operasional. Jangan otomatis mengubahnya.
- Jangan aktifkan kategori baru sebelum API, pricing, availability/fulfillment, OpenAPI, migration upgrade dan end-to-end acceptance lulus.
