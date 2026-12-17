# Panduan Penulisan SEO dan Publikasi Artikel — LDP Bali Trans

Status: **wajib digunakan setiap kali naskah artikel selesai dan akan dipublikasikan**.

Dokumen ini adalah catatan kerja yang melekat pada LDP (master template artikel). Ini bukan desain alternatif dan bukan instruksi mengubah tampilan. Gunakan bersama:
- Master HTML: `preview/index.html` (salin seluruh dokumen; preview sendiri tetap noindex).
- Acuan visual/DOM: `ACUAN-DESAIN.md`.
- CSS master: `assets/css/article-template.css`.
- JS master: `assets/js/article-template.js`.
- Standar teknis SEO tertinggi: `../architecture/standar-editorial-seo-layout.md`, khususnya bagian 10.
- Instruksi kerja: `../AGENTS.md`.

**Prinsip utama:** naskah boleh berbeda, tetapi struktur HTML, urutan komponen utama, desain, CSS, JS, ikon, dan perilaku semua artikel harus mengikuti satu LDP master. Jangan membuat kerangka artikel baru. Setiap perubahan LDP wajib diterapkan ke seluruh artikel publik yang sudah terbit; isi tulisan tetap dipertahankan.

## A. Telaah naskah sebelum masuk LDP

- [ ] Tentukan satu topik utama artikel.
- [ ] Tentukan maksud pencarian dan pertanyaan utama pembaca.
- [ ] Pastikan naskah menjawab kebutuhan pembaca secara lengkap, akurat, dan tidak berputar-putar.
- [ ] Periksa klaim faktual, harga, jam, lokasi, aturan, dan informasi yang dapat berubah.
- [ ] Hilangkan pengulangan, paragraf pengisi, dan heading yang tidak memiliki pembahasan.
- [ ] Pastikan isi memberikan nilai nyata; jangan menulis demi mengejar jumlah kata atau kepadatan keyword.

## B. Tetapkan identitas SEO artikel

Catat dan periksa sebelum membuat HTML publik:

| Elemen | Aturan pengisian |
|---|---|
| Topik utama | Satu topik dan maksud pencarian yang jelas |
| SEO title | Unik, akurat, ringkas, menarik secara wajar; tidak menjejalkan keyword |
| H1 | Satu judul utama yang mewakili isi artikel |
| Deck | Ringkasan singkat yang menjelaskan cakupan/manfaat |
| Meta description | Ringkasan unik yang relevan; bukan daftar keyword |
| Slug | Pendek, deskriptif, huruf kecil, tanda hubung |
| Canonical | URL absolut artikel final, self-canonical |
| Kategori | Kategori yang benar-benar tersedia dan tautannya valid |
| Penulis | Identitas penulis sebenarnya |
| datePublished | Tanggal publikasi pertama; jangan diubah saat update |
| dateModified | Hanya berubah jika isi mengalami perubahan substantif |
| Bahasa | `id` / Bahasa Indonesia |

SEO title, H1, deck, dan meta description tidak harus identik, tetapi harus konsisten membicarakan topik dan kebutuhan pembaca yang sama.

## C. Susun kerangka isi

- [ ] Buat outline H2 berdasarkan urutan pertanyaan pembaca.
- [ ] Tambahkan H3 hanya untuk rincian yang benar-benar berada di bawah H2 terkait.
- [ ] Jangan melompati tingkat heading dan jangan memilih heading berdasarkan ukuran visual.
- [ ] Pastikan setiap H2 memiliki isi substantif; hindari heading tipis.
- [ ] Lead menjawab inti pertanyaan atau memberi orientasi utama sejak awal.
- [ ] Penutup merangkum atau memberi langkah lanjutan yang relevan.
- [ ] FAQ hanya dipakai untuk pertanyaan nyata yang belum dijawab dengan jelas.
- [ ] Buat ID section unik dan deskriptif; cocokkan seluruh tautan daftar isi.

## D. Rencana gambar — wajib sebelum publikasi

Buat inventaris untuk cover dan setiap gambar inline:

| Data gambar | Yang harus dipastikan |
|---|---|
| Fungsi | Cover representatif atau gambar pendukung section tertentu |
| Posisi | Cover setelah H1/deck; gambar inline dekat paragraf relevan di section-nya |
| Sumber | Foto final disimpan sebagai aset lokal repository; lisensi/sumber dicatat dengan benar |
| Nama file | Deskriptif, huruf kecil, dipisahkan tanda hubung jika aset dikelola sendiri |
| Alt | Menjelaskan isi/fungsi gambar secara spesifik; tanpa keyword stuffing |
| Caption | Tambahkan hanya jika memberi konteks, lokasi, kredit, atau lisensi |
| Dimensi | Isi width dan height sesuai dimensi file yang benar; jangan menebak |
| URL | URL publik menunjuk aset lokal repository; URL absolut yang sama dipakai metadata/schema |
| Loading | Cover: fetchpriority high, decoding async, tanpa lazy; gambar bawah lipatan: lazy dan decoding async |
| Responsif | Simpan varian AVIF/WebP yang relevan; gunakan srcset/sizes agar ponsel tidak mengunduh gambar desktop |

Jangan:
- memuat gambar dari URL eksternal/CDN/render saat halaman dibuka;
- menghapus ruang figure saat foto belum tersedia; gunakan placeholder lokal dengan rasio tetap;
- mengumpulkan seluruh gambar di akhir artikel;
- menempatkan gambar jauh dari pembahasan yang terkait;
- menggunakan alt generik seperti “gambar Bali” bila objeknya dapat dijelaskan lebih spesifik;
- memakai gambar dekoratif untuk menyampaikan informasi penting;
- memakai logo/avatar sebagai gambar utama artikel di schema;
- mengarang dimensi, kredit, atau lisensi.

## E. Performa dan keterbacaan

- [ ] Tidak ada font eksternal Google Fonts; gunakan system font stack agar teks langsung tampil.
- [ ] Semua gambar tampilan artikel berasal dari `blog/assets/images/`.
- [ ] Cover mempunyai prioritas tinggi; gambar bawah lipatan lazy-load.
- [ ] Ukuran file dan varian gambar sesuai perangkat; detail tetap tajam dan tidak pecah.
- [ ] Pencahayaan seimbang, warna natural, kontras cukup, dan detail utama tajam; tidak terlalu gelap, terlalu terang, atau oversharpened.
- [ ] Foto diuji pada layar ponsel agar tetap jelas tanpa harus mengunduh file desktop yang terlalu besar.
- [ ] Placeholder lokal dipakai jika foto belum tersedia; rasio dan ruang gambar tetap stabil.
- [ ] Uji teks, kontras, line-height, dan lebar paragraf pada ponsel.
- [ ] Periksa LCP, CLS, dan INP pada halaman live jika alat pengukuran tersedia.

## E. Tautan dan navigasi

- [ ] Breadcrumb mencerminkan hierarki situs yang nyata.
- [ ] Setiap TOC menuju satu section dengan ID yang benar.
- [ ] Internal link menuju halaman Bali Trans yang sudah ada dan relevan.
- [ ] Anchor text menjelaskan tujuan tautan.
- [ ] Sumber eksternal kredibel, dapat dibuka, dan mendukung klaim.
- [ ] Kategori dan artikel terkait menuju tujuan yang benar, bukan tautan generik yang seolah-olah aktif.

## F. Metadata sosial dan structured data

Untuk artikel publik:
- [ ] Title dan meta description unik.
- [ ] Canonical absolut menunjuk artikel itu sendiri.
- [ ] Robots mengizinkan indeksasi.
- [ ] Open Graph berisi type=article, site_name, url, title, description, image, image:alt.
- [ ] Twitter Card memakai summary_large_image dengan title, description, dan image yang konsisten.
- [ ] JSON-LD BlogPosting/Article lengkap: headline, description, image, datePublished, dateModified, author, publisher, mainEntityOfPage, inLanguage.
- [ ] JSON-LD BreadcrumbList cocok dengan breadcrumb yang terlihat.
- [ ] Informasi schema benar-benar tampak/terwakili di halaman; jangan menambah fakta tersembunyi.
- [ ] URL gambar schema absolut, publik, dan merupakan gambar artikel.

Preview LDP dan Pustaka Blok tetap noindex. Jangan menyalin robots noindex dari preview ke artikel publik. Jangan menyalin metadata contoh/URL preview sebagai metadata artikel baru.

## G. Masukkan ke LDP master

1. Salin seluruh `preview/index.html` sebagai basis artikel baru.
2. Pertahankan seluruh DOM, urutan komponen, ikon SVG, atribut aksesibilitas, wrapper, dan komponen master.
3. Ganti hanya data dan isi artikel: metadata, breadcrumb, H1/deck, cover, TOC/ID, lead, section, gambar, kategori, tanggal/penulis, share data, dan rekomendasi.
4. Hubungkan ke CSS dan JS master yang sama.
5. Jangan menambah CSS, JS, inline style/script, komponen alternatif, atau desain baru.
6. Hapus seluruh konten contoh yang tidak sesuai, tetapi jangan menghapus kerangka/komponen master.

## H. Gerbang pemeriksaan sebelum publish

- [ ] Satu H1; H2/H3 logis.
- [ ] Title, description, canonical, robots, OG, Twitter unik dan konsisten.
- [ ] Lead, setiap section, dan penutup telah ditelaah.
- [ ] TOC, breadcrumb, kategori, internal/external links valid.
- [ ] Cover dan gambar inline berada di posisi kontekstual.
- [ ] Alt, caption, dimensi asli, URL, lisensi, dan loading gambar benar.
- [ ] BlogPosting/Article dan BreadcrumbList valid serta konsisten; JSON-LD dapat diparse tanpa error.
- [ ] Canonical, og:url, mainEntityOfPage, dan URL breadcrumb artikel konsisten.
- [ ] Sitemap root (`/sitemap.xml`) memuat canonical artikel dan lastmod yang akurat; alamat sitemap di robots.txt tersedia.
- [ ] Halaman publik mengizinkan indeksasi; preview, pustaka blok, dan halaman internal noindex tidak masuk sitemap.
- [ ] Semua tautan lokal, TOC, kategori, dan rekomendasi menuju tujuan yang benar.
- [ ] Validator otomatis repository lulus untuk seluruh artikel publik.
- [ ] Preview/pustaka noindex dan tidak masuk sitemap.
- [ ] Tidak ada konten inti yang hanya muncul sebagai gambar atau bergantung pada interaksi JavaScript.
- [ ] DOM artikel dibandingkan dengan LDP master.
- [ ] Tidak ada CSS/JS duplikat atau perubahan desain.
- [ ] Mobile dan desktop diperiksa.
- [ ] Deploy selesai; URL publik dan commit yang terpasang diverifikasi.

**Artikel belum boleh dinyatakan siap publikasi jika checklist wajib belum terpenuhi.** Jika ada informasi yang belum tersedia (misalnya dimensi gambar atau tanggal publikasi), cari dan verifikasi; jangan mengarang nilainya.


## I. Migrasi artikel lama saat LDP diperbarui

Bagian ini wajib dijalankan setiap kali master LDP atau standar SEO struktural berubah.

1. Inventarisasi seluruh artikel publik yang telah terbit. Gunakan sitemap dan repository; jangan menghitung katalog blog, pustaka blok, contoh uji, atau preview noindex sebagai artikel.
2. Catat URL, canonical, title, H1, deck, tanggal publikasi, tanggal modifikasi, kategori, gambar, serta komponen isi setiap artikel.
3. Bandingkan struktur masing-masing artikel dengan LDP terbaru: head, breadcrumb, header editorial, cover, layout/TOC, body/lead, section, penutup, kategori, share, byline, rekomendasi, dan shell global.
4. Pindahkan konten artikel ke struktur master terbaru. Pertahankan isi dan data editorial yang sudah benar; jangan menulis ulang paragraf, mengganti fakta, menghapus gambar, atau mengubah tanggal publikasi pertama hanya karena migrasi struktur.
5. Perbarui metadata dan JSON-LD hanya jika ada ketidaksesuaian dengan isi/URL aktual. Tanggal modifikasi artikel hanya berubah jika konten substantif benar-benar diperbarui; perubahan struktur teknis saja tidak otomatis mengubahnya.
6. Jalankan validator untuk seluruh artikel, bandingkan komponen master, periksa tautan dan sitemap, lalu verifikasi halaman publik setelah deploy.
7. Catat daftar artikel yang sudah dimigrasikan dan hasil validasinya. Migrasi selesai hanya jika seluruh artikel publik dalam inventaris telah lulus.

**Aturan perlindungan konten:** yang diperbarui adalah kerangka/template dan elemen SEO. Konten editorial tetap sama kecuali pengguna secara terpisah meminta revisi isi.
