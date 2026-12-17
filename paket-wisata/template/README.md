# Template Landing Page Paket Wisata Bali

Folder ini adalah pusat tampilan untuk seluruh halaman detail paket, dari 3 Hari 2 Malam hingga 10 Hari 9 Malam.

## File utama

- `template.js` — markup, komponen halaman, navigasi itinerary, dan interaksi.
- `template.css` — seluruh style khusus halaman detail, termasuk desktop dan mobile.
- `three-day-page.js` — adapter khusus konten 3 Hari 2 Malam.
- `long-stay-template.js` — renderer generik untuk paket 5–10 hari; menerima data dari folder masing-masing paket.

## Ketentuan

1. Perbaikan layout, ukuran teks, jarak, kartu, navigasi, dan responsivitas dikerjakan di folder ini.
2. Folder paket hanya menyimpan data dan konfigurasi paket; jangan salin template atau CSS ke sana.
3. Perubahan template harus diuji pada halaman 3 Hari 2 Malam dan 4 Hari 3 Malam sebelum dianggap aman.
4. Paket durasi 5–10 hari baru boleh memakai template setelah struktur data hari, itinerary, catatan, destinasi, dan ringkasan paketnya siap.
5. Jangan mengubah CSS/JavaScript global homepage, rental, atau layanan lain untuk memperbaiki halaman paket.

Template awal mengacu pada tampilan halaman 4 Hari 3 Malam yang sudah ada. Renderer masih memiliki bagian konfigurasi khusus 4 hari; generalisasi penuh untuk semua durasi harus dilakukan bertahap tanpa mengubah hasil visual halaman yang sudah berjalan.
