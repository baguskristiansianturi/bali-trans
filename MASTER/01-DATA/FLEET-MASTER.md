## 0. Aturan inventaris operasional — 31 Desember 2026

- Setiap model kendaraan pada katalog sewa mobil dengan sopir memiliki **satu unit awal aktif** pada inventaris operasional, sesuai arahan Owner 1 Januari 2027. Unit awal tidak membedakan sumber pemenuhan (armada sendiri/mitra); detail plat dan tahun kendaraan dapat dilengkapi di Dashboard.
- Database menegakkan maksimal satu unit fisik non-pensiun per model. Unit berstatus pensiun dapat diganti.
- Ketersediaan publik dihitung dari unit fisik aktif, alokasi booking, dan blokir kalender unit. Model tanpa unit fisik aktif tidak tersedia.
- Jadwal booking dan blokir operasional menggunakan kalender unit yang sama.
- Blokir dengan alasan pesanan luar website, kendala pengemudi/kesiapan, perawatan, pemakaian internal, atau alasan lain hanya membuat availability hold. Blokir tidak membuat booking, invoice, receipt, payment, atau catatan Finance.
- Lead time booking online pertama per unit: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6. Setelah ada jadwal sebelumnya yang berakhir, tanggal mulai berikutnya baru dapat dijual pada hari kalender berikutnya. Jadwal yang dimasukkan Admin tidak dikenai cutoff awal dan menjadi riwayat operasional unit.
- Aturan ini berlaku pada kalender Bali/WITA. Periode tetap menggunakan rentang waktu [mulai, selesai) dan benturan dicegah di database.



# Master Armada — Bali Trans

| Keterangan | Catatan |
|---|---|
| ID Dokumen | DATA-FLEET-001 |
| Status | 18 MODEL SEWA AKTIF; 1 UNIT AWAL PER MODEL DIDAFTARKAN MELALUI MIGRASI 034 |
| Pertama dicatat | 2026-11-01 |
| Terakhir diperbarui | 2026-12-25 |
| Harga | BELUM DIBERIKAN — MENUNGGU KALKULATOR YANG DISETUJUI |

## 1. Daftar Armada Awal dari Hasil Diskusi

### Kategori Regular
- Toyota Calya (nama kendaraan sebelumnya tertangkap sebagai “Cayla” melalui dikte suara; ejaan/model perlu dikonfirmasi).
- Toyota Avanza.
- Suzuki Ertiga.
- Toyota Rush.
- Mitsubishi Xpander (juga muncul dalam daftar Premium; pengelompokan perlu dikonfirmasi).

Arahan awal yang diberikan:
- Kategori ini disebut memiliki kapasitas 6 kursi.
- Untuk kenyamanan, terutama perjalanan antar-jemput bandara, disarankan jumlah penumpang di bawah kapasitas maksimal.
- Ketika seluruh kursi digunakan, ruang bagasi disebut hanya cukup untuk sekitar dua koper ukuran sedang.
- Melipat kursi baris belakang dapat menambah ruang bagasi, bergantung pada susunan penumpang dan barang bawaan.

### Kategori Premium
- Mitsubishi Xpander (tumpang tindih kategori dengan Regular perlu dikonfirmasi).
- Toyota Innova Reborn.
- Toyota Innova Zenix.
- Toyota Fortuner.
- Denza (model/varian tepat belum disebutkan).
- Toyota Alphard.
- Lexus LM 500 (nama model/varian tepat perlu diperiksa).

Arahan awal yang diberikan:
- Kapasitas maksimal yang disebutkan: 7 kursi.
- Rekomendasi kenyamanan: 5 penumpang.

### Kategori Minivan
- Toyota Hiace Premio — konfigurasi 11 kursi.
- Toyota Hiace Commuter — konfigurasi 14 kursi.




## 1A. Struktur Kategori Operasional yang Disepakati — 25 Desember 2026

Struktur kategori di sistem armada menggunakan nama berikut dan dapat ditambah oleh Owner/Admin:
1. **Reguler**
2. **Premium**
3. **Luxury**
4. **Minivan**
5. **Bus**
6. **Super Bus**

Empat model master awal yang disiapkan pada database:
- Toyota Avanza — Reguler.
- Toyota Rush — Reguler.
- Mitsubishi Xpander — Premium.
- Toyota Innova Reborn — Premium.

Model awal tersebut hanya master model berstatus draft. Kapasitas penumpang dan jumlah unit fisik belum dimasukkan karena harus dikonfirmasi terlebih dahulu. Tidak ada unit kendaraan yang dibuat dari proses seed.

Contoh kandidat pengembangan kategori:
- Luxury: Toyota Alphard dan Lexus (model/varian harus dipastikan).
- Minivan: Avanza Premium, Avanza Commuter, Isuzu Elf (nama/konfigurasi perlu diverifikasi).
- Bus dan Super Bus: kategori disiapkan; model dan konfigurasi menunggu data aktual.

Kategori adalah pengelompokan untuk membantu admin menawarkan pilihan setelah pencarian kebutuhan pelanggan. Kategori bukan filter wajib dan bukan bukti ketersediaan. Alur pencarian dimulai dari jumlah penumpang, waktu mulai, dan durasi; hasil hanya menyatakan tersedia bila ada unit fisik aktif dengan kapasitas cukup dan jadwal tidak berbenturan. Unit mitra/on-demand harus ditandai perlu konfirmasi.

## 2. Model Kendaraan vs Unit Armada Fisik

Daftar di bagian sebelumnya adalah **master model kendaraan/kandidat**, bukan jumlah unit fisik dan bukan bukti bahwa seluruh model dimiliki Bali Trans.

Di sistem operasional, keduanya harus dipisahkan:
- **Model kendaraan:** Toyota Avanza, Innova Reborn, Hiace Premio, dan seterusnya. Menyimpan spesifikasi yang sudah diverifikasi dan kelas/tag layanan.
- **Unit armada:** kendaraan nyata dengan kode internal unik, model, status operasional, dan status kepemilikan (milik sendiri, mitra, atau on-demand). Hanya unit yang benar-benar tercatat dan memenuhi syarat yang dapat dihitung pada pemeriksaan ketersediaan.

Tidak boleh membuat unit fiktif atau mengisi jumlah unit dari daftar model. Unit mitra/on-demand memerlukan konfirmasi pemasok sebelum dianggap tersedia. Nomor polisi dan dokumen kendaraan merupakan informasi internal.

### Pemakaian lintas layanan

Model dan unit armada yang sama dapat digunakan pada:
- Sewa Mobil;
- Antar-Jemput Bandara dan Pelabuhan;
- Transfer Antarkota;
- Private Tour;
- One Day Tour / Paket Wisata Harian;
- Multi-Day Tour / Paket Wisata Multi-Hari.

Kesesuaian kendaraan ditentukan melalui relasi produk-layanan ke model kendaraan. Kalender dan alokasi unit berasal dari satu sumber data, bukan kalender terpisah pada masing-masing halaman.

### Ketersediaan

Ketersediaan dihitung berdasarkan tanggal **dan jam**, kapasitas penumpang, kecocokan kendaraan, blok perawatan/pemakaian, serta alokasi booking yang ditahan atau dikonfirmasi. Paket Multi-Day harus memeriksa seluruh interval perjalanan. Inquiry saja tidak memblokir kendaraan. Database harus menolak alokasi unit yang waktunya bertabrakan.

### Status verifikasi model yang ada

- Mitsubishi Xpander tercatat di Regular dan Premium; perlu keputusan apakah satu model dengan kelas/tag atau perbedaan varian.
- Toyota Calya perlu verifikasi ejaan/varian.
- Denza belum memiliki model/varian spesifik.
- Lexus LM 500 perlu verifikasi nama/varian.
- Kapasitas kursi dan kapasitas penumpang belum boleh dianggap final; pastikan apakah kursi pengemudi dihitung.
- Kapasitas bagasi harus dicatat per model/konfigurasi, bukan klaim umum.
- Inventaris awal operasional: satu unit per masing-masing 18 model sewa mobil dengan sopir pada katalog; unit dapat dikelola status dan kalendernya dari Dashboard Admin.

## 3. Hubungan dengan Backend CMS

Fondasi tabel PostgreSQL dan pemisahan produk/armada/ketersediaan/harga/penawaran dijelaskan pada [Arsitektur Produk, Armada, Ketersediaan, Harga & Penawaran](../../hasil-sharing/cms-bali-trans/COMMERCE-INVENTORY-ARCHITECTURE.md).

Daftar model di dokumen ini menjadi sumber data bisnis untuk proses input master kendaraan. Data tidak otomatis dimasukkan sebagai unit aktif atau dianggap tersedia. Harga kendaraan juga dikelola terpisah melalui rate produk dan tidak ditetapkan hanya dari kategori model.

## 4. Pertanyaan yang Belum Terjawab

- [ ] Konfirmasi apakah Mitsubishi Xpander memang sengaja masuk kategori Regular dan Premium, atau salah satunya merupakan entri ganda.
- [ ] Konfirmasi apakah jumlah kursi yang disebutkan termasuk pengemudi atau hanya penumpang.
- [ ] Konfirmasi ejaan dan model Toyota Calya.
- [ ] Sebutkan model Denza dan varian/tahun Lexus LM 500 yang dimaksud jika relevan.
- [ ] Konfirmasi konfigurasi kendaraan yang sebenarnya dan unit yang tersedia.
- [ ] Tentukan kapasitas bagasi berdasarkan jenis kendaraan dan jumlah penumpang.
- [ ] Konfirmasi apakah kapasitas kursi berbeda antarunit kendaraan.

## 5. Data yang Dibutuhkan Sebelum Dipublikasikan

Untuk setiap kendaraan atau unit, kumpulkan jika tersedia:
- Merek, model, varian, tahun, dan kode unit armada (kode unit hanya untuk catatan internal).
- Kategori dan jenis layanan yang dapat menggunakan kendaraan tersebut.
- Jumlah seluruh kursi dan kapasitas penumpang, dengan penjelasan apakah pengemudi ikut dihitung.
- Kapasitas bagasi yang realistis berdasarkan jumlah penumpang.
- Pendingin udara dan fasilitas lainnya.
- Ketersediaan serta ketentuan kursi anak.
- Aksesibilitas atau perlengkapan khusus jika ada.
- Foto kendaraan beserta hak penggunaan fotonya.
- Pemeriksaan kondisi kendaraan dan tanggal pemeriksaan terakhir.
- Status kendaraan: milik sendiri, milik mitra, atau bergantung pada ketersediaan.

## 6. Aturan Publikasi dan Rekomendasi

- Jangan mempublikasikan kapasitas penumpang sebelum jelas apakah pengemudi ikut dihitung.
- Jangan menjanjikan kapasitas bagasi berdasarkan jumlah koper tertentu sebelum diperiksa dengan konfigurasi kendaraan sebenarnya.
- Rekomendasi kenyamanan adalah panduan, bukan spesifikasi kursi atau bagasi yang dijamin.
- Jangan menyiratkan bahwa semua model selalu tersedia; ketersediaan harus dikonfirmasi untuk tanggal yang diminta.
- Jangan mempublikasikan harga sebelum kalkulator harga dan data tarif yang disetujui diberikan serta divalidasi.
- Gunakan foto kendaraan terkini yang hak penggunaannya jelas; gambar ilustrasi bukan bukti bahwa unit tersebut benar-benar tersedia dalam armada.

## 7. Dokumen Terkait

- [Master Layanan](../SERVICE-MASTER.md)
- [Indeks Data Bisnis dan Layanan](./README.md)
- [Indeks Aturan Operasional](../02-RULES/README.md)
- [Daftar Pekerjaan](../WORK-REGISTER.md)

## 8. Riwayat Perubahan

| Tanggal | Perubahan | Status |
|---|---|---|
| 2026-11-01 | Mencatat daftar awal kendaraan Regular, Premium, Minivan, serta arahan penggunaannya dari diskusi | PEMBAHASAN — pertanyaan validasi masih terbuka |


## 9. Perubahan inventaris dan lead time — 1 Januari 2027

- [x] Satu unit awal aktif dimasukkan untuk setiap model pada katalog sewa mobil dengan sopir (18 model); unit code internal dibuat otomatis, plat dan tahun kendaraan tetap dapat dilengkapi Owner/Admin.
- [x] Unit awal memakai status operasional aktif dan tidak memiliki blokir kalender awal, sehingga pemeriksaan ketersediaan membaca unit yang sama dari Dashboard dan website.
- [x] Lead time checkout website: Reguler H-2, Premium H-3, Luxury H-4, Minivan H-5, Bus H-6, Super Bus H-6.
- [x] Lead time ditampilkan di daftar model Dashboard; tombol Atur ketersediaan tetap memakai kalender operasional backend.
- [ ] Menunggu CI, migrasi production, deploy backend, serta verifikasi Dashboard dan halaman sewa mobil.
