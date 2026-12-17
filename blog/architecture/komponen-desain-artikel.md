# Komponen Desain Artikel Bali Trans

Dokumen internal untuk menjaga konsistensi semua halaman artikel. Jangan tampilkan isi dokumen ini kepada pengunjung.

## Prinsip visual
- Gunakan font Inter untuk isi, metadata, label, tabel, dan kontrol.
- Gunakan Playfair Display untuk judul utama dan heading bagian agar karakter editorial terasa hangat dan elegan.
- Warna dasar: navy kehijauan untuk teks utama, sea-green lembut untuk aksen, abu-abu hangat untuk teks pendukung, dan latar putih.
- Hindari kotak berwarna mencolok, border berlebihan, ikon kartun, serta teks yang terlalu tebal.
- Mobile-first. Isi artikel nyaman dibaca pada layar kecil; ukuran isi sekitar 13.5–15 px dengan line-height lega.
- Semua komponen artikel berada dalam namespace `.bt-article-*` agar tidak mengubah halaman utama atau homepage blog.

## Komponen siap pakai
1. **Tipografi**: judul artikel, deck/ringkasan, lead paragraph, H2/H3, body, metadata, caption, quote.
2. **Catatan**: `.bt-article-note`, variasi `.bt-note-tip` dan `.bt-note-info`.
3. **Galeri horizontal**: `.bt-gallery-wrap`, `.bt-gallery-track`; tombol geser dihubungkan oleh `blog/assets/js/article.js`.
4. **Kartu destinasi**: `.bt-place-grid`, `.bt-place-card`.
5. **Ikon fasilitas/fitur**: `.bt-feature-list`, `.bt-feature-item`, `.bt-feature-icon`; gunakan SVG garis sederhana dengan ukuran konsisten.
6. **Itinerary/timeline**: `.bt-itinerary`, `.bt-itinerary-row`, `.bt-day`.
7. **Kartu harga/pilihan**: `.bt-price-grid`, `.bt-price-card`, variasi sorotan `.bt-price-featured`.
8. **Tabel perbandingan**: `.bt-table-wrap`, `.bt-compare-table`; pembungkus mendukung scroll horizontal di layar kecil.
9. **Kutipan**: `.bt-article-quote`.
10. **Daftar checklist**: `.bt-check-list`.
11. **Daftar isi dan artikel terkait**: `.bt-article-toc`, `.bt-article-related`.

## Cara menggunakan
- Jadikan `blog/template/preview/index.html` sebagai referensi visual dan struktur komponen.
- Setiap artikel baru menggunakan `blog/assets/css/article.css` dan `blog/assets/js/article.js`, bukan membuat gaya atau script serupa dari awal.
- Ambil hanya komponen yang diperlukan oleh topik artikel. Jangan memaksakan kartu harga, tabel, galeri, atau itinerary bila tidak membantu pembaca.
- Ubah konten, foto, alt text, data, dan tautan sesuai artikel. Jangan menyalin contoh harga atau informasi contoh sebagai fakta.
- Untuk galeri, pertahankan tombol geser dan scroll-snap; pastikan dapat digeser dengan sentuhan.
- Untuk tabel lebar, gunakan pembungkus scroll horizontal dan jangan mengecilkan teks sampai sulit dibaca.
- Untuk harga, jelaskan satuan, cakupan, durasi, dan syarat harga dengan jelas. Jangan menampilkan angka yang belum diverifikasi.
- Gunakan ikon SVG garis sederhana, satu gaya dan ukuran; ikon harus dekoratif atau disertai label teks yang jelas.

## JavaScript
Script artikel hanya menangani interaksi yang diperlukan oleh komponen artikel. Saat ini `article.js` mengendalikan tombol geser galeri. Tambahkan fungsi hanya jika ada kebutuhan nyata, gunakan event listener yang ringan, dan jangan memuat library besar untuk interaksi sederhana.

## SEO dan aksesibilitas
- Halaman pengembangan ini wajib tetap memakai `noindex,nofollow,noarchive` dan tidak boleh masuk sitemap, daftar artikel, kategori, atau pencarian internal.
- Artikel publik harus memiliki metadata SEO dan structured data sesuai standar editorial blog.
- Semua gambar informatif wajib memiliki alt text deskriptif; gambar dekoratif gunakan alt kosong.
- Gunakan heading berurutan, tabel dengan header, tombol berlabel, dan kontras yang memadai.

## Perubahan
Jika komponen diperbarui, periksa tampilan desktop dan mobile, seluruh komponen di halaman referensi, serta artikel yang sudah menggunakan komponen tersebut. Perubahan yang disetujui menjadi acuan terbaru untuk artikel berikutnya.
