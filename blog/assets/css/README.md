# CSS Blog

Semua stylesheet khusus blog disimpan di sini. Gunakan root scope `.bt-blog` untuk komponen katalog dan blok; jangan menulis selector global tanpa scope. Pengecualian shell bersama harus tetap sempit, terdokumentasi, dan tidak boleh mengubah halaman di luar blog.

## Kepemilikan stylesheet

- `blog.css` — hanya katalog/homepage blog.
- `blog-layout.css` — frame bersama katalog/artikel dan aturan integrasi shell. File ini berisi selector `body`/`html` yang memang lintas-komponen; jangan memperluas cakupannya.
- `template/assets/css/article-template.css` — satu-satunya stylesheet visual kanonis untuk artikel publik dan preview LDP.
- `block-library.css` — hanya halaman Pustaka Blok.
- `article.css` — stylesheet lama dengan selector yang sangat tumpang tindih dengan LDP. Jangan menautkannya ke halaman baru atau menghapusnya sebelum pencarian referensi menyeluruh di seluruh repository membuktikan tidak ada pemakai tersisa.

## Aturan pemeliharaan

- Jangan memuat stylesheet katalog pada artikel.
- Jangan menambahkan stylesheet per artikel, inline style, atau patch `!important` untuk mengoreksi tampilan master.
- Pengulangan selector di `article-template.css` tidak otomatis berarti duplikasi yang aman dihapus: sebagian merupakan penyesuaian breakpoint atau revisi visual yang menentukan hasil akhir Pantai Kuta. Konsolidasikan hanya setelah membandingkan computed styles dan screenshot baseline desktop/mobile.
- Jangan mengubah cascade master hanya demi mengurangi jumlah baris. Hasil visual Pantai Kuta dan preview harus tetap identik.
- Jangan mengedit `assets/css/global-shell.css` untuk memperbaiki isi blog.
