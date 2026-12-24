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

## Paket contoh awal — Bedugul Tour Bali

Pada pembukaan workspace, sistem menambahkan **Bedugul Tour Bali** sebagai satu-satunya paket contoh awal jika ID paket tersebut belum ada di penyimpanan browser. Data contoh diambil dari halaman master `bedugul-tour.html`:
- Informasi utama, ringkasan, deskripsi, slug, kategori Normal, dan template Bali One Day Tour.
- Foto utama berupa URL publik beserta alt text.
- Dua pilihan harga: Paket Reguler (Rp700.000 per mobil) dan Paket All Inclusive (Rp490.000 per orang).
- Isi dan pengecualian masing-masing pilihan harga.
- Lima titik itinerary dengan waktu perkiraan.
- Fasilitas, FAQ, dan metadata SEO.

Paket contoh ini adalah **fixture untuk latihan**, bukan konfirmasi harga komersial terbaru. Edit salinan draftnya untuk menguji alur CMS. Seed hanya ditambahkan satu kali per browser dan tidak menimpa perubahan yang sudah disimpan. Jika browser sudah menyimpan data lama, paket contoh akan ditambahkan tanpa menghapus draft lain.

## Cara menggunakan
1. Buka halaman Admin Workspace dari URL GitHub Pages repository.
2. Buka **Paket wisata**, lalu pilih **Edit** pada Bedugul Tour Bali untuk mencoba alur pengeditan.
3. Ubah informasi utama, foto/alt text, harga, isi tiap pilihan harga, itinerary, fasilitas, FAQ, atau SEO.
4. Tekan **Simpan draft**.
5. Pilih **Ekspor data** secara berkala untuk mengunduh backup JSON.
6. Untuk memulihkan data di browser lain, buka Admin Workspace lalu pilih **Impor backup** dan pilih file JSON hasil ekspor.
7. Pilih **Paket baru** jika ingin mencoba membuat paket kedua.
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


## Status baru — legacy preview, 24 Desember 2026

Mas Bagus telah mengubah arah proyek menjadi production-first. Dashboard GitHub Pages berbasis localStorage di dokumen ini adalah implementasi transisi/legacy dan **bukan lagi target CMS operasional**. Jangan menyimpan data bisnis penting di dalamnya.

Fondasi Go API + PostgreSQL telah dibuat di backend/, dan image container menyertakan folder dashboard agar aplikasi dapat dijalankan pada satu origin. Dashboard belum terhubung ke API dan backend belum dijalankan di server. Gunakan dashboard ini hanya sebagai referensi UI sampai integrasi API dan aktivasi server selesai.


## API dashboard mode

Ketika folder admin/ disajikan oleh Go backend, endpoint /admin/config.js mengaktifkan mode API. Dalam mode tersebut, dashboard memakai login server, session cookie, CSRF token, dan endpoint paket PostgreSQL; penyimpanan localStorage tidak dijalankan. File admin/config.js statis di GitHub Pages menetapkan mode false agar preview lama dan browser smoke tests tetap terisolasi.

Bedugul tersedia sebagai seed draft idempotent pada backend/seeds/bedugul.json. Seed tidak menimpa paket yang sudah ada dan tidak dipublikasikan otomatis. Server tetap harus diprovisikan sebelum dashboard mode API bisa digunakan.
