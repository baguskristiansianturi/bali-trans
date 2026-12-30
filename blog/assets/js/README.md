# JavaScript Blog

Semua interaksi khusus blog disimpan di sini. Hindari perubahan pada router dan interaction handler global.

## Kepemilikan script

- `blog.js` — pencarian, filter kategori, dan kontrol carousel pada katalog blog saja.
- `template/assets/js/article-template.js` — perilaku artikel LDP: Web Share/copy, tautan WhatsApp, status aktif daftar isi, dan tanggal modifikasi bila tersedia.
- `assets/js/global-shell.js` — header/footer bersama; jangan menggandakan perilakunya di modul blog.

## Aturan pemeliharaan

- Artikel harus tetap terbaca dan memiliki struktur konten lengkap tanpa JavaScript.
- Muat setiap script hanya sekali dan gunakan `defer` untuk script halaman bila memungkinkan.
- Jangan menambahkan framework/library untuk interaksi sederhana.
- Jangan mengklaim pagination pada katalog: script saat ini hanya memfilter daftar yang sudah dirender dan tombol “Jelajahi lebih banyak cerita” menampilkan status bahwa seluruh cerita yang tersedia sudah ditampilkan. Pagination nyata memerlukan sumber data/halaman tambahan.
- Pastikan setiap handler memiliki elemen target yang sesuai dan tidak melakukan inisialisasi ganda.
- Jangan mengubah perilaku atau DOM LDP untuk membersihkan kode katalog.
