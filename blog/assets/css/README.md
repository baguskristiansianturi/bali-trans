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

## Hasil audit cascade — 30 Desember 2026

- Pemeriksaan selector menunjukkan banyak selector berulang di `blog.css`, `article-template.css`, dan `article.css`. Sebagian besar berada pada breakpoint berbeda atau blok refinement yang lebih baru; jumlah pengulangan saja bukan bukti duplikasi. Jangan menghapus deklarasi tanpa memeriksa urutan cascade, media query, dan computed style pada desktop/mobile.
- `blog-layout.css` secara eksplisit menormalkan header katalog ke posisi relatif dan memberi header artikel perlakuan statis. Ini mengalahkan `position:sticky` bawaan shell global. Pertahankan sebagai keputusan halaman sampai perilaku header blog diputuskan; jangan mengubahnya sebagai efek samping pembersihan CSS.
- `article.css` tidak dimuat oleh halaman katalog, artikel Pantai Kuta, preview master, atau Pustaka Blok yang diperiksa. File tetap dipertahankan karena audit referensi seluruh halaman dan script di repository belum memberikan bukti final bahwa file dapat dihapus.
- Katalog masih memakai gambar eksternal Unsplash/Wikimedia; audit ini belum mengganti aset karena perubahan sumber gambar memerlukan pemilihan dan validasi foto, dimensi, kredit, serta tampilan kartu.
- Katalog `blog/index.html` saat ini menggunakan `noindex,follow`. Pertahankan sampai status indeksasi katalog dikonfirmasi sebagai keputusan SEO, bukan mengubahnya otomatis dalam audit CSS/JS.