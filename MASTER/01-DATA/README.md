# 01 — Data Bisnis & Layanan

**Status:** PEMBAHASAN AKTIF — data dikumpulkan dan dilengkapi secara bertahap.

Kelompok ini menyimpan data faktual yang digunakan untuk halaman layanan, artikel, rencana perjalanan, rekomendasi, perhitungan harga, dan data aplikasi di masa depan.

| Dokumen yang direncanakan | Status | Cakupan yang dibutuhkan |
|---|---|---|
| [Master Layanan](../SERVICE-MASTER.md) | SUDAH ADA — dasar awal | Kelompok dan jenis layanan |
| [Master Armada](./FLEET-MASTER.md) | MASTER MODEL AWAL — unit fisik dan spesifikasi perlu validasi | Model kendaraan, unit fisik, kepemilikan, kelas/tag, kapasitas, kompatibilitas layanan, ketersediaan |
| [Master Destinasi Bali](./DESTINATION-MASTER.md) | INVENTARIS DIPERLUAS — perlu audit | Nama destinasi, kategori, wilayah, alias, identitas lokasi, sumber dan status pemeriksaan |
| [Master Aktivitas & Pengalaman](./ACTIVITY-EXPERIENCE-MASTER.md) | KERANGKA AWAL — inventaris belum diverifikasi | Ragam aktivitas yang dapat dilakukan wisatawan, gambaran pengalaman, lokasi tersedia, wilayah, alias, serta data perencanaan seperti durasi, jarak, waktu tempuh, dan kisaran biaya bila tersedia |
| Rincian Setiap Layanan | BELUM DIMULAI | Cakupan, proses, durasi, persyaratan tiap layanan |
| Master Wilayah Operasional & Rute | BELUM DIMULAI | Area penjemputan, destinasi, rute, jarak, batas layanan |
| Fasilitas yang Termasuk & Tidak Termasuk | BELUM DIMULAI | Fasilitas termasuk, pilihan tambahan, pengecualian, syarat tiap layanan |
| Referensi Akomodasi/Wilayah | MASA DEPAN / PEMBAHASAN | Informasi area dan akomodasi jika diperlukan |
| Master Harga & Kalkulator | MENUNGGU DATA | Rumus yang disetujui, variabel, biaya tambahan, pembulatan, contoh setelah kalkulator divalidasi |
| Referensi Metode Pembayaran | BELUM DIMULAI | Metode yang didukung, mata uang, proses, batasan |
| Daftar Media & Aset | BELUM DIMULAI | Kepemilikan foto/video, sumber, lisensi, hak penggunaan, atribusi |

**Batas harga:** jangan membuat atau mempublikasikan tarif dari contoh ilustrasi. Dokumen harga menunggu logika kalkulator dan tarif yang sudah divalidasi oleh Mas Bagus.

**Mutu data:** bedakan data operasional dari pengguna, fakta yang telah diperiksa dari sumber luar, perkiraan, dan rekomendasi.


**Arsitektur backend komersial:** lihat [COMMERCE-INVENTORY-ARCHITECTURE](../../hasil-sharing/cms-bali-trans/COMMERCE-INVENTORY-ARCHITECTURE.md) untuk relasi produk, armada, availability, booking, harga, promo harga, dan penawaran homepage. Dokumen arsitektur teknis tidak menggantikan validasi fakta armada pada Master Armada.
