# Template LDP Artikel

Folder ini menyimpan kerangka halaman detail artikel Blog Bali Trans.

## File utama
- `preview/index.html`: halaman pratinjau pengembangan yang dapat dibuka saat situs versi branch ini tersedia. Wajib tetap `noindex,nofollow,noarchive`; bukan artikel publik.
- `../assets/css/article.css`: satu stylesheet bersama untuk seluruh halaman detail artikel.
- `../../architecture/standar-editorial-seo-layout.md`: standar wajib SEO, editorial, dan layout.

## Cara menggunakan
1. Sebelum membuat artikel, baca standar editorial/SEO/layout dan periksa template terbaru.
2. Salin struktur HTML template ke folder slug artikel baru sebagai halaman HTML statis mandiri.
3. Ganti semua konten contoh, gambar, ALT, judul, ringkasan, kategori, penulis, tanggal, daftar isi, dan tautan terkait dengan data artikel sebenarnya.
4. Buat metadata unik (title, description, canonical, Open Graph/Twitter, JSON-LD) sesuai URL publik final. Jangan menyalin metadata pratinjau.
5. Untuk artikel draf/pengembangan, pasang `noindex,nofollow,noarchive` pada halaman. Untuk artikel yang disetujui terbit, atur indeksasi sesuai standar dan pastikan tidak ada noindex tertinggal.
6. Semua halaman artikel menggunakan `blog/assets/css/article.css` dan shell global yang sama. Jangan membuat stylesheet layout artikel baru per slug.
7. Jika template diperbarui, evaluasi semua artikel yang sudah ada. Terapkan perubahan layout bersama secara konsisten setelah pemeriksaan agar tidak ada artikel tertinggal.

## Batas perubahan
- Jangan mengubah navbar/footer global dari template artikel.
- Jangan mengubah homepage atau halaman layanan saat memperbaiki template LDP.
- Jangan menerbitkan placeholder, contoh konten, tautan contoh, atau gambar contoh sebagai artikel asli.
- Perubahan standar dan template harus mengikuti persetujuan serta riwayat versi pada dokumen standar.
- Halaman pratinjau hanya untuk review visual; jangan memasukkannya ke sitemap.
