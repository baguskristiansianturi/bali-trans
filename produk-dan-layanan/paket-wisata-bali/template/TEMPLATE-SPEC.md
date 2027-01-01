# Standar Induk Landing Page Paket Wisata Bali

Dokumen ini adalah spesifikasi pengembangan internal. Tidak ditampilkan kepada pengunjung.

## Cakupan dan isolasi
- Seluruh halaman detail 3 Hari 2 Malam sampai 10 Hari 9 Malam memakai komponen visual di folder ini.
- Perubahan layout, tipografi, jarak, navigasi, carousel, responsivitas, dan interaksi hanya dilakukan pada folder template.
- Data paket, rute, destinasi, harga, fasilitas, dan catatan disimpan terpisah pada folder durasi masing-masing.
- Jangan mengubah homepage, header/footer global, rental, atau layanan lain saat memperbaiki modul ini.

## Struktur halaman yang wajib konsisten
1. Hero paket dan ringkasan durasi.
2. Pengantar paket.
3. Ringkasan perjalanan.
4. Navigasi hari berbentuk tab horizontal yang dapat digeser pada layar kecil.
5. Navigasi subbagian aktif: Deskripsi, Itinerary, Catatan.
6. Konten setiap hari.
7. Kartu destinasi bergambar untuk destinasi yang tercantum pada data hari tersebut.
8. Harga/permintaan penawaran.
9. Fasilitas, cara pemesanan, FAQ, dan CTA penutup.

## Kontrak data per hari
Setiap objek hari wajib memiliki:
- `n`: nomor hari.
- `area`: kawasan/rute utama.
- `title`: judul hari.
- `desc`: deskripsi pengalaman hari tersebut.
- `image` dan `alt`: gambar utama hari.
- `schedule`: array pasangan waktu dan kegiatan untuk subbagian Itinerary.
- `note`: array pasangan judul dan isi catatan khusus hari.
- `places`: array destinasi hari; setiap item berisi nama, deskripsi singkat, URL gambar, alt, dan tautan detail bila tersedia.

## Perilaku interaksi
- Menekan tab Hari N membawa pengguna ke Deskripsi hari tersebut.
- Menekan Deskripsi/Itinerary/Catatan berpindah ke subbagian aktif pada hari terpilih.
- Tab hari aktif mengikuti posisi gulir dan otomatis digeser agar tetap terlihat.
- Carousel kartu destinasi dapat digeser horizontal pada ponsel dan tidak memotong isi kartu.
- Semua navigasi tetap dapat digunakan dengan keyboard dan tautan anchor.

## Aturan konten
- Jangan mengisi destinasi, jadwal, harga, fasilitas, atau klaim layanan dengan asumsi.
- Jangan mengganti kartu destinasi bergambar dengan paragraf atau kartu jadwal.
- Jangan menampilkan catatan implementasi, istilah backend, atau status pengembangan pada halaman publik.
- Hari kedatangan dan kepulangan harus menyesuaikan jam penerbangan dan waktu operasional yang benar-benar disepakati.

## Pengujian sebelum rilis
- Uji setiap durasi yang terdaftar, jumlah tab hari harus sama dengan jumlah hari paket.
- Uji perpindahan ketiga subbagian pada setiap hari.
- Uji swipe tab hari dan carousel destinasi pada lebar ponsel.
- Pastikan kartu destinasi menampilkan foto, nama, deskripsi, dan tautan yang sesuai data.
- Periksa console error, tautan internal, layout tablet/desktop, serta tidak ada perubahan di halaman lain.
