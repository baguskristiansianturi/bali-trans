# Blog Bali Trans

## Tujuan

Modul editorial Bali Trans yang dikembangkan terpisah dari halaman layanan, rental mobil, paket wisata, dan SPA utama. Folder ini menjadi satu-satunya area kerja untuk katalog blog, template artikel, data editorial, komponen khusus blog, dan aset blog.

## Status awal

- Folder `blog/` sudah memiliki satu halaman artikel lama: `blog/pantai-kuta-bali/index.html`. File dan URL tersebut dipertahankan.
- Homepage katalog baru direncanakan pada `/blog/` melalui `blog/index.html`.
- Halaman artikel menggunakan URL bersih per slug: `/blog/{slug}/`.
- Navbar dan footer tetap memakai global shell Bali Trans dari `assets/js/global-shell.js` dan `assets/css/global-shell.css`.
- Tautan Blog Bali Trans pada footer global saat ini masih menuju daftar blog SPA (`?page=blog`). Pengalihan ke `/blog/` dilakukan saat katalog baru siap dan setelah pemeriksaan seluruh tautan header/footer.

## Struktur modul

```text
blog/
├── index.html                 # Homepage/katalog blog (tahap desain berikutnya)
├── README.md                  # Kontrak modul dan aturan isolasi
├── architecture/
│   └── README.md              # Peta URL, dependensi, dan alur navigasi
├── assets/
│   ├── css/                   # CSS khusus blog; semua selector di-scope
│   ├── images/                # Gambar hero, thumbnail, dan editorial
│   └── js/                    # Interaksi katalog dan artikel khusus blog
├── components/                # Hero, pencarian, kategori, kartu, pagination
├── data/                      # Data kategori dan artikel
├── template/                  # Acuan layout LDP artikel
└── pantai-kuta-bali/          # Artikel yang sudah ada; jangan dipindah/diubah tanpa audit
```

## Batas isolasi

1. Pengembangan blog hanya menambah atau mengubah file di dalam `blog/`, kecuali satu titik integrasi global yang memang diminta: tautan Blog pada navbar/footer.
2. Jangan mengubah homepage, router SPA, dataset SPA, stylesheet global, atau komponen global untuk mengatur tampilan isi blog.
3. CSS blog wajib diawali scope `.bt-blog` atau turunan uniknya. Dilarang memakai selector global seperti `body`, `header`, `footer`, `h1`, `a`, atau `button` tanpa scope.
4. JavaScript blog wajib memakai namespace/fungsi khusus blog; jangan menambah handler ke `assets/js/interactions.js`, `assets/js/navigation.js`, atau `assets/js/data.js`.
5. Data kategori dan artikel katalog bersumber dari file di `blog/data/`, bukan dari `BALI_BLOGS` di SPA.
6. Halaman blog memuat shell global yang sudah ada. Gunakan `<base href="/">` pada dokumen bersarang agar URL aset dan tautan global tetap mengarah ke root situs; verifikasi semua tautan sebelum rilis.
7. Jangan memindahkan artikel lama, mengubah URL publik, atau menghapus route lama selama migrasi katalog.
8. Setiap perubahan pada tautan navbar/footer global harus menjadi perubahan integrasi yang kecil dan diuji regresi di homepage serta halaman mandiri.

## Alur pengunjung

- Navbar global → Blog → `/blog/`.
- Footer global → Blog Bali Trans → `/blog/`.
- Homepage blog → pencarian artikel atau pilih kategori → daftar kartu artikel.
- Kartu artikel → `/blog/{slug}/`.
- Halaman artikel → breadcrumb/tautan kembali ke katalog, artikel terkait, lalu footer global.

## Tahapan kerja

1. Struktur dan kontrak isolasi (dokumen ini).
2. Homepage katalog: hero + pencarian konten, kategori, daftar artikel, pagination, dan shell global.
3. Template LDP artikel: identitas artikel, isi editorial, navigasi isi bila diperlukan, sumber, FAQ bila relevan, artikel terkait, dan shell global.
4. Integrasi tautan footer/navbar ke katalog baru.
5. Pemeriksaan mobile/desktop, tautan, SEO, aksesibilitas, dan regresi halaman lain sebelum publikasi.

Belum ada desain atau konten publik baru yang diterbitkan oleh struktur awal ini.
