# GitHub Pages Admin Workspace — Panduan Tahap Sementara

Tanggal keputusan: 24 Desember 2026  
Repository: `baguskristiansianturi/bali-trans`  
URL path: `/admin/`

## Fungsi saat ini
Admin Workspace adalah frontend statis untuk menyusun dan mengelola draft paket wisata secara lokal:
- Ringkasan jumlah paket.
- Tambah, edit, cari, dan hapus paket.
- Field paket, pilihan harga, itinerary per waktu perkiraan, termasuk/tidak termasuk, fasilitas, FAQ, dan SEO.
- Ekspor dan impor file backup JSON.

## Cara menggunakan
1. Buka halaman Admin Workspace dari URL GitHub Pages repository.
2. Pilih **Paket baru** untuk membuat draft.
3. Isi informasi paket dan pilihan harga. Untuk itinerary, masukkan waktu perkiraan pada setiap lokasi.
4. Tekan **Simpan draft**.
5. Gunakan **Ekspor data** secara berkala untuk mengunduh backup JSON.
6. Untuk memulihkan data di browser lain, buka Admin Workspace lalu pilih **Impor backup** dan pilih file JSON hasil ekspor.

## Peringatan penyimpanan dan keamanan
- Draft disimpan pada `localStorage` browser/perangkat saat ini, bukan ke GitHub dan bukan ke server.
- Draft tidak otomatis tersedia pada perangkat lain atau browser lain.
- Data browser dapat terhapus. Ekspor backup setiap kali selesai sesi kerja penting.
- Tidak ada login/autentikasi pada versi GitHub Pages ini. Jangan menganggap URL sebagai halaman privat.
- `noindex,nofollow` meminta mesin pencari untuk tidak mengindeks halaman, tetapi bukan kontrol akses.
- Jangan masukkan data pelanggan, password, token, data pembayaran, atau informasi rahasia.
- Foto saat ini menggunakan URL publik; unggahan foto dari HP dan penyimpanan permanen belum tersedia.

## Batas kemampuan GitHub Pages
GitHub Pages hanya meng-host file statis. Ia tidak menjalankan server Go, tidak menyediakan database/API privat, dan tidak dapat menjamin penyimpanan konten bersama. Fitur login aman, sinkronisasi antarperangkat, media upload, workflow review/publish, audit trail, dan publikasi konten membutuhkan backend Go dan storage persisten.

## Target migrasi
Dashboard tetap menjadi frontend yang sama. Setelah backend tersedia, ganti adapter penyimpanan lokal dengan API Go. Model data dan backup JSON perlu dipertahankan agar draft yang diekspor dapat diimpor ke CMS server. Target produksi tetap Go + PostgreSQL + media storage persisten di Hostinger (atau infrastruktur produksi yang disetujui).
