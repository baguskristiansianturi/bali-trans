# Standar Editorial, SEO, dan Desain Blog Bali Trans

**Status: PEDOMAN UTAMA — berlaku untuk seluruh artikel dan halaman editorial**  
**Versi:** 1.6 · **Pembaruan:** 17 Desember 2026

Dokumen ini adalah sumber aturan utama. Sebelum membuat atau mengubah artikel, baca dokumen ini dan periksa contoh visual di `/blog/pustaka-blok/`. Jika ada perubahan yang disetujui kemudian, perbarui dokumen ini; versi terbaru yang tersimpan menjadi acuan.

## 1. Prinsip dasar

- Blog harus terasa profesional, editorial, bersih, ringan, dan nyaman dibaca.
- Utamakan pengalaman mobile; jangan mengecilkan teks demi memuat terlalu banyak informasi.
- Gunakan satu sistem desain dan satu template artikel bersama. Konten berubah, sistem layout tetap konsisten.
- Komponen hanya digunakan jika membantu pemahaman. Jangan memasukkan semua jenis blok ke setiap artikel.
- Jangan mengubah homepage, halaman layanan, navbar, atau footer global ketika mengerjakan isi blog.
- Seluruh CSS/JS khusus blog harus terisolasi di folder blog dan tidak menimbulkan efek samping ke halaman lain.
- Hindari dekorasi berlebihan, border bertumpuk, ikon kartun, warna mencolok, teks tebal berlebihan, serta panel latar yang tidak memiliki fungsi.

## 2. Font dan tipografi

- Font utama seluruh modul editorial: **Inter**, fallback Arial, sans-serif.
- Gunakan keluarga font yang sama untuk judul, isi, metadata, label, tabel, dan kontrol agar konsisten.
- Warna judul utama: navy kehijauan gelap (sekitar `#1c3039`); judul bagian sekitar `#20343d`.
- Warna teks isi: sekitar `#52636a`; teks sekunder sekitar `#74817d`; metadata lembut sekitar `#879297`.
- Bobot normal 400; penekanan 500–600. Hindari bold 700 untuk paragraf biasa.
- Line-height isi 1.8–1.9; heading 1.25–1.4; caption 1.5–1.6.
- Gunakan ukuran yang terbaca dan hierarki konsisten. Jangan membuat teks isi lebih kecil hanya agar layout muat.

### Skala tipografi acuan

| Elemen | Desktop | Mobile |
|---|---:|---:|
| H1 artikel | 36–52 px (fluid) | 29–32 px |
| Deskripsi/deck | 18 px | 14–15 px |
| Lead/pembuka | 16–19 px | 15–16 px |
| H2 isi | 27 px | 21–24 px |
| H3 komponen | 16–17 px | 15–16 px |
| Paragraf isi | 16 px | 15–16 px |
| Checklist | 15 px | 13 px |
| Itinerary | 15 px | 14 px |
| Metadata | 11–12 px | 10–11 px |
| Caption | 12 px | 10–11 px |

Ukuran di atas adalah skala acuan, bukan alasan untuk memaksakan semua elemen. Prioritaskan keterbacaan dan konsistensi dengan pustaka blok.

## 3. Warna

- Latar halaman: putih `#ffffff`.
- Teks utama: navy kehijauan `#1c3039` / `#20343d`.
- Teks isi: abu-abu kebiruan `#52636a`.
- Aksen lembut: sea-green `#648783`, `#547a78`, atau warna setara yang sudah dipakai komponen.
- Garis pemisah: abu-abu sangat lembut `#e8edeb` atau `#edf0ef`.
- Latar lembut komponen boleh digunakan seperlunya; transparan/putih tetap menjadi pilihan utama.
- Jangan memperkenalkan warna aksen baru tanpa kebutuhan dan persetujuan desain.

## 4. Lebar konten, grid, dan jarak

- Container artikel maksimum sekitar 1160 px; padding desktop sekitar 28 px.
- Breadcrumb, header judul, cover, dan area layout isi memakai batas kiri yang sama pada desktop; breadcrumb/header/cover memakai lebar maksimum 1040 px.
- Kolom editorial utama maksimum sekitar 720 px. Pada desktop, header judul dan cover memakai lebar maksimum yang sama (1040 px) dan tepi kiri/kanan sejajar; H1 maksimum 980 px dan deck maksimum 760 px agar hierarki judul tetap proporsional.
- Layout desktop dapat memakai kolom daftar isi sekitar 205 px dan isi sekitar 720 px dengan jarak sekitar 62 px.
- Tablet: kurangi jarak antarkolom dan padding tanpa membuat teks terlalu sempit.
- Mobile: padding halaman umumnya 13–16 px; jarak antarbagian 25–38 px sesuai konteks.
- Gunakan satu ritme jarak yang konsisten. Hindari margin/padding bertumpuk dari beberapa selector.
- Setiap grid harus memakai kolom aman seperti `minmax(0,1fr)`; elemen flex/grid wajib memiliki `min-width:0` bila berpotensi overflow.

## 5. Struktur artikel

Urutan umum:
1. Navbar global yang sama dengan situs.
2. Breadcrumb.
3. Label kategori yang dapat menuju kategori terkait.
4. H1 unik dan deskriptif.
5. Deskripsi singkat/deck.
6. Metadata tanggal publikasi dan penulis setelah deck, sebelum gambar utama; ikon kecil dan tanpa garis pemisah header-cover.
7. Gambar utama dengan alt text yang deskriptif.
8. Isi artikel dengan H2/H3 terstruktur.
9. Daftar isi bila artikel cukup panjang.
10. Blok konten pendukung yang relevan.
11. Penutup.
12. Bagikan artikel dan informasi penulis/publikasi.
13. Artikel terkait/kembali ke kategori.
14. Footer global.

Tidak semua artikel harus memakai semua elemen. Jangan menambahkan elemen yang tidak memberi nilai kepada pembaca.

## 6. Aturan paragraf dan penulisan

- Gunakan bahasa Indonesia yang alami, jelas, informatif, dan ditujukan langsung kepada wisatawan.
- Satu paragraf membahas satu gagasan; pecah paragraf panjang agar mudah dipindai di ponsel.
- Hindari pengulangan kata kunci, kalimat promosi kosong, klaim berlebihan, dan pembukaan bertele-tele.
- Gunakan heading yang menjelaskan isi bagian, bukan heading generik.
- Jangan menampilkan catatan teknis internal, status backend, istilah pengembangan, atau placeholder kepada pengunjung.
- Angka, harga, jam operasional, fasilitas, lokasi, dan klaim layanan harus benar serta diverifikasi sebelum dipublikasikan.
- Gunakan ejaan, kapitalisasi, tanda baca, dan istilah secara konsisten.

## 7. Gambar dan media

- Semua foto publik wajib disimpan sebagai aset lokal di `blog/assets/images/`; jangan hotlink dari Wikimedia, Unsplash, CDN, atau layanan render gambar eksternal.
- Utamakan AVIF/WebP dengan varian ukuran yang benar-benar dipakai (misalnya 640, 960, 1600 px) serta `srcset`/`sizes`; jangan mengirim gambar desktop berukuran besar ke ponsel.
- Optimalkan ukuran file tanpa mengorbankan detail dan ketajaman. Target awal: cover sekitar 250 KB atau kurang; inline/kartu sekitar 160 KB atau kurang. Jangan mengejar angka dengan kompresi yang membuat gambar pecah.
- Kualitas visual foto wajib diperiksa sebelum masuk repository: pencahayaan seimbang (tidak terlalu gelap atau highlight terbakar), warna natural, kontras cukup, detail utama tajam, dan tidak ada noise/artefak kompresi yang mengganggu. Hindari sharpening berlebihan atau menaikkan kecerahan sampai warna kulit/langit/pasir tidak natural.
- Foto harus tetap terbaca pada layar ponsel dan layar berdensitas tinggi. Simpan master beresolusi cukup, lalu turunkan ke varian ukuran yang dibutuhkan; jangan memperbesar foto kecil hingga blur.
- Jika foto belum tersedia, gunakan `blog/assets/images/editorial-image-placeholder.svg` di dalam `<figure>`. Pertahankan slot, rasio, dimensi, alt yang menjelaskan foto yang direncanakan, dan caption yang relevan. Jangan menghilangkan area gambar atau memakai foto acak.
- Cover wajib memiliki `width`, `height`, `fetchpriority="high"`, `decoding="async"`, dan tidak memakai `loading="lazy"`. Gambar bawah lipatan wajib memiliki dimensi dan memakai `loading="lazy"` serta `decoding="async"` bila sesuai.
- Gunakan `sizes` yang sesuai dengan lebar kolom. Dimensi intrinsik atau rasio CSS harus mencegah layout shift (CLS).
- Alt text menjelaskan foto secara spesifik. Saat placeholder digunakan, jelaskan bahwa area foto belum tersedia tanpa keyword stuffing.
- `og:image`, `twitter:image`, dan JSON-LD harus memakai URL absolut aset lokal yang sama dengan cover; ganti placeholder dengan foto lokal saat aset final tersedia.
- Jangan biarkan gambar, tabel, atau media menyebabkan halaman melebar secara horizontal.

## 8. Aturan komponen / blok

Gunakan blok yang tersedia di Pustaka Blok:
- Daftar isi: navigasi anchor aktif menuju bagian artikel yang benar; harus fungsional, bukan dekorasi.
- Checklist: ringkas, mudah dipindai, ukuran teks tidak terlalu kecil.
- Quote: kutipan singkat yang relevan; tidak digunakan untuk paragraf biasa.
- Itinerary: urutan hari/waktu yang jelas, judul kegiatan dan penjelasan singkat.
- Catatan informasi: hanya untuk tips/peringatan/konteks penting.
- Kartu destinasi/fitur: gambar, judul, dan deskripsi dengan hierarki yang rapi.
- Tabel dan harga: hanya bila perbandingan lebih mudah dipahami dalam bentuk tabel; bungkus tabel lebar dengan scroll horizontal khusus.
- Daftar bullet/nomor: pilih bentuk sesuai urutan atau tingkat kepentingan. Marker menggunakan bulatan sage yang ringan; daftar bernomor memakai angka di dalam bulatan.
- Pada daftar dengan judul dan uraian, judul poin wajib berada pada baris tersendiri dengan bobot tebal (700), sedangkan uraian di bawahnya memakai bobot normal (400). Keduanya memakai line-height yang sama tanpa jarak tambahan khusus di antara judul dan uraian. Beri jeda yang jelas antarpoin dan setelah daftar. Lebar daftar dibuat sedikit lebih sempit daripada kolom artikel serta diposisikan di tengah.
- Gunakan struktur semantik `ul` untuk butir tanpa urutan dan `ol` untuk langkah berurutan. Pertahankan pembungkusan teks yang aman agar uraian panjang tidak bertabrakan dengan marker.

Jangan menyalin gaya blok secara terpisah ke setiap artikel. Gunakan class dan stylesheet pustaka yang sama, atau salin markup yang ditentukan sambil mempertahankan class-nya.

## 9. Responsif dan performa

- Uji minimal lebar 360, 390, 430 px, tablet, dan desktop.
- Tidak boleh ada overflow horizontal pada halaman utama.
- Overflow horizontal hanya boleh terjadi pada pembungkus tabel atau galeri yang memang dirancang untuk digeser.
- Galeri horizontal menggunakan `overflow-x:auto`, `overscroll-behavior-x:contain`, dan scroll-snap.
- Hindari dependensi JavaScript besar untuk interaksi sederhana.
- Jangan memuat font dari Google Fonts/CDN pada artikel; gunakan system font stack agar teks langsung tampil tanpa menunggu font eksternal.
- Kurangi request eksternal yang tidak diperlukan dan pastikan CSS/JS artikel hanya dimuat satu kali.
- Audit ukuran aset, sumber lokal, rasio, atribut loading, dan font eksternal. Ukur LCP, CLS, dan INP pada halaman live bila alat pengukuran tersedia; audit HTML saja bukan bukti Core Web Vitals.
- Pastikan kontrol memiliki target sentuh yang memadai dan tautan anchor tidak tertutup header.
- Hindari duplikasi CSS/JS dan penambahan patch yang saling bertentangan. Rapikan aturan sumber saat melakukan perubahan.

## 10. Standar SEO struktural artikel publik

Bagian ini mengatur struktur informasi dan sinyal yang dibaca mesin pencari. **Aturan ini tidak mengubah desain visual, skala tipografi, warna, jarak, atau layout.** Semua artikel publik wajib melewati aturan ini.

### 10.1 Identitas halaman dan metadata

Setiap artikel publik wajib memiliki:
- `<title>` yang unik, akurat, ringkas, dan sesuai isi; jangan menjejalkan variasi kata kunci.
- Satu `meta name="description"` yang unik, berupa ringkasan spesifik artikel, bukan daftar keyword. Meta description membantu Google memahami ringkasan, tetapi Google dapat memilih cuplikan dari isi halaman.
- Satu URL slug pendek, deskriptif, huruf kecil, dipisahkan tanda hubung, dan stabil setelah publikasi.
- Satu `<link rel="canonical">` absolut yang menunjuk ke URL final artikel itu sendiri. Jangan canonical ke homepage, kategori, preview, atau URL parameter.
- Meta robots dan googlebot yang mengizinkan indeks untuk artikel publik (`index,follow` atau tidak membatasi secara eksplisit). Halaman preview/pustaka tetap noindex.
- Open Graph: `og:type=article`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, dan `og:image:alt`.
- Twitter Card: `twitter:card=summary_large_image`, title, description, dan image yang konsisten dengan metadata sosial.
- Bahasa dokumen `<html lang="id">` dan URL canonical, OG URL, schema, serta sitemap harus menunjuk ke URL yang sama.
- Title, H1, deskripsi, dan OG boleh dirumuskan berbeda sesuai fungsinya, tetapi harus menggambarkan topik dan maksud pencarian yang sama. Jangan membuat janji yang tidak dijawab isi artikel.

### 10.2 Hierarki heading dan struktur dokumen

- Satu `<h1>` untuk judul utama artikel. Jangan memakai heading hanya karena ukuran atau ketebalan visual.
- H2 membagi topik utama menjadi bagian yang dapat dipahami secara mandiri; H3 hanya menjadi subbagian dari H2 terkait. H4 hanya jika benar-benar diperlukan di bawah H3.
- Jangan melompati level heading untuk mengejar tampilan (misalnya H2 langsung ke H4). Jangan memakai H1 berulang untuk judul komponen.
- Setiap H2/H3 harus menjelaskan isi setelahnya. Hindari heading generik seperti “Informasi lainnya” jika ada judul yang lebih spesifik.
- Gunakan `<article>` untuk konten utama, `<header>` untuk pengantar, `<section>` untuk kelompok topik, `<nav aria-label="Breadcrumb">` untuk breadcrumb, `<figure>` dan `<figcaption>` untuk media berketerangan, serta elemen daftar asli `<ul>`/`<ol>` untuk daftar.
- ID section harus unik, stabil, deskriptif, dan sesuai tautan daftar isi. Setiap tautan daftar isi wajib menuju tepat satu elemen yang ada; daftar isi hanya dibuat bila membantu navigasi artikel.
- Teks penting harus tersedia sebagai teks HTML yang dapat dirayapi, bukan hanya tertanam di gambar, canvas, atau interaksi JavaScript.

### 10.3 Urutan informasi dan isi artikel

Urutan struktur LDP yang wajib dipertahankan:
1. Breadcrumb Beranda / Blog / Judul Artikel yang mencerminkan hierarki URL sebenarnya.
2. Header editorial berisi tepat satu H1 dan deck yang menjelaskan manfaat atau cakupan artikel.
3. Gambar cover representatif, tepat setelah header editorial.
4. Layout baca yang memuat daftar isi (bila artikel cukup panjang) dan badan artikel.
5. Lead di awal badan artikel, sebelum section isi.
6. Section H2 sesuai alur pertanyaan/maksud pencarian; H3 hanya untuk rincian di bawah H2 terkait.
7. Blok pendukung (daftar, tabel, itinerary, quote, kartu, FAQ) hanya jika membantu pembaca; blok tidak relevan tidak perlu dipaksakan.
8. Penutup artikel.
9. Label kategori, kontrol berbagi/salin tautan, informasi penulis/tanggal, dan rekomendasi artikel sesuai urutan master.
10. Footer situs dari global shell.

Urutan di atas adalah struktur DOM LDP, bukan urutan wajib untuk menampilkan setiap jenis blok. Daftar isi berada di dalam layout baca sebelum badan artikel; CSS master mengatur susunan visual mobile tanpa mengubah DOM. Identitas penulis/tanggal berada di komponen byline master. Estimasi baca, label kategori di atas H1, dan blok FAQ bukan komponen wajib saat ini.

Aturan isi:
- Tentukan satu topik utama dan maksud pencarian sebelum menulis. Artikel harus menjawab kebutuhan itu secara menyeluruh, bukan sekadar mengulang keyword.
- Lead harus memberi jawaban atau orientasi paling penting sejak awal. Jangan menyembunyikan jawaban inti di bagian paling bawah.
- Setiap H2 harus memiliki isi substantif. Jangan membuat banyak heading tipis yang hanya berisi satu kalimat, atau mengulang paragraf yang sama pada beberapa bagian.
- Berikan fakta, konteks, batasan, langkah, atau contoh yang berguna. Klaim faktual sensitif terhadap waktu harus diperiksa dan diberi konteks tanggal bila relevan.
- Gunakan variasi istilah secara alami. Tidak ada kepadatan keyword atau jumlah kata wajib yang menjamin peringkat.
- FAQ boleh dipakai untuk pertanyaan nyata yang belum dijawab jelas di bagian lain. Jangan menambahkan pertanyaan hanya untuk mengejar rich result.

### 10.4 Standar gambar dan media

Gambar adalah bagian struktur konten, bukan sekadar dekorasi. Terapkan aturan berikut pada cover, gambar inline, dan gambar kartu:
- Cover diletakkan setelah H1 dan deck, sebelum isi utama. Cover harus relevan langsung dengan topik utama dan menjadi gambar representatif artikel.
- Gambar inline diletakkan di dalam section yang membahas subjek gambar. Tempatkan dekat paragraf yang memberi konteks; jangan mengumpulkan gambar di akhir artikel atau menyisipkannya jauh dari pembahasan terkait.
- Gunakan `<figure>` untuk gambar editorial. `<figcaption>` hanya jika menambah konteks, lokasi, kredit, lisensi, atau informasi yang tidak sudah jelas dari paragraf. Kredit sumber wajib dipertahankan jika memakai gambar berlisensi.
- Setiap gambar informatif wajib memiliki alt text yang singkat, spesifik, dan menggambarkan isi/fungsi gambar dalam konteks artikel. Jangan menjejalkan keyword, menulis “gambar dari”, atau memakai alt generik. Gambar dekoratif yang tidak menambah informasi memakai `alt=""`.
- Nama file harus deskriptif, huruf kecil, dan menggunakan tanda hubung; hindari nama kamera/angka acak jika file dikelola sendiri. Jangan mengganti nama file sampai merusak atribusi atau URL sumber pihak ketiga.
- Gunakan gambar tajam, relevan, legal digunakan, dan dapat diakses crawler tanpa login. Utamakan aset milik sendiri atau sumber berlisensi yang jelas. Hindari gambar yang hanya menjadi latar CSS untuk menyampaikan informasi.
- Cantumkan atribut `width` dan `height` sesuai dimensi asli agar browser dapat menyediakan ruang sebelum gambar selesai dimuat. Jangan mengarang dimensi. Gambar harus tetap responsif melalui CSS master.
- Gambar cover yang tampil di area awal halaman menggunakan prioritas muat tinggi (`fetchpriority="high"`); jangan diberi `loading="lazy"`. Gambar inline/kartu di bawah lipatan memakai `loading="lazy"` dan `decoding="async"` bila sesuai. Jangan menerapkan lazy loading pada semua gambar tanpa membedakan posisi.
- Bila tersedia beberapa ukuran file, gunakan `srcset` dan `sizes` yang sesuai agar perangkat tidak mengunduh gambar terlalu besar. Jangan membuat URL transformasi yang tidak didukung sumber gambar.
- URL gambar yang dipakai pada metadata sosial dan schema harus URL absolut, stabil, dapat diakses publik, dan menunjuk gambar yang sama/relevan dengan cover. Untuk hasil Article yang lebih baik, siapkan variasi resolusi/rasio representatif (1:1, 4:3, 16:9) jika aset memang tersedia; jangan memaksakan crop yang menyesatkan.
- Jangan menaruh teks penting hanya di dalam gambar. Konteks gambar harus juga dijelaskan melalui teks artikel.

### 10.5 Tautan dan hubungan antarhalaman

- Internal link harus mengarah ke halaman publik yang relevan dan benar-benar tersedia. Gunakan anchor text deskriptif yang menjelaskan halaman tujuan, bukan “klik di sini” berulang. Karena halaman blog memakai `<base href="/bali-trans/">`, periksa resolusi setiap tautan relatif terhadap base tersebut; jangan memakai `../blog/` jika tujuan yang dimaksud adalah `/bali-trans/blog/`.
- Hubungkan artikel dengan kategori dan artikel terkait yang benar. Jangan membuat tautan kategori/rekomendasi yang hanya terlihat aktif tetapi mengarah ke tujuan generik atau salah.
- External link dipakai untuk sumber atau rujukan yang kredibel dan relevan. Tautan sumber harus dapat dibuka dan mendukung klaim yang dirujuk.
- Jangan membuat tautan berlebihan atau mengulang anchor keyword secara tidak alami. Tautan berbayar/afiliasi harus memakai atribut yang sesuai kebijakan mesin pencari.
- Breadcrumb visual harus mencerminkan hierarki situs yang nyata; jangan mengarang tingkat kategori yang tidak ada.

### 10.6 Structured data (JSON-LD)

Setiap artikel publik wajib memiliki JSON-LD yang valid dan sesuai konten:
- `BlogPosting` (atau `Article`) dengan `headline`, `description`, `image`, `datePublished`, `dateModified`, `author`, `publisher`, `mainEntityOfPage`, dan `inLanguage`.
- `datePublished` adalah tanggal publikasi pertama dan tidak berubah saat artikel diperbarui. `dateModified` hanya berubah ketika isi artikel benar-benar diperbarui. Gunakan format ISO 8601; sertakan zona waktu bila memakai tanggal dan waktu.
- `author` harus mencerminkan penulis sebenarnya (Person atau Organization), dan `publisher` harus konsisten sebagai Bali Trans. Jangan menciptakan nama penulis atau profil yang tidak ada.
- `image` harus menunjuk gambar artikel yang relevan dan dapat dirayapi, bukan logo/avatar. Gunakan URL absolut.
- `mainEntityOfPage` harus sama dengan canonical. Isi schema harus cocok dengan informasi yang benar-benar terlihat di halaman; jangan menambahkan rating, review, FAQ, harga, atau fakta tersembunyi yang tidak ditampilkan.
- Tambahkan `BreadcrumbList` terpisah; urutan dan nama item harus sama dengan breadcrumb yang terlihat.
- Gunakan URL artikel yang sama untuk canonical, `og:url`, `mainEntityOfPage`, dan item breadcrumb artikel. Gunakan objek WebPage untuk `mainEntityOfPage` bila sesuai; jangan membuat URL alternatif.
- `author` dan `publisher` harus merupakan entitas yang benar. Jangan mengarang profil, logo, alamat, atau tautan profil yang tidak tersedia.
- Jangan menambahkan `FAQPage`, rating, review, harga, atau schema lain hanya untuk mengejar rich result. Gunakan hanya jika jenis konten dan kebijakan hasil kaya saat ini memang mendukungnya.
- JSON-LD bukan pengganti konten HTML. Semua informasi inti tetap harus terbaca pada halaman.
- Structured data membantu mesin pencari memahami halaman, tetapi tidak menjamin rich result atau peringkat. Jangan menambahkan schema yang tidak didukung atau tidak sesuai jenis konten.

### 10.7 Indeksasi, sitemap, dan pemeriksaan publikasi

- Artikel publik yang boleh diindeks harus masuk sitemap XML dengan URL canonical final dan `lastmod` yang diperbarui hanya ketika konten substantif berubah.
- Sitemap tidak boleh memuat preview, pustaka blok, halaman internal, redirect, URL parameter, atau halaman noindex.
- Periksa bahwa robots.txt tidak memblokir artikel atau aset gambar yang diperlukan crawler. Jangan mengandalkan sitemap sebagai pengganti internal link.
- Pastikan canonical tidak bertentangan dengan robots, redirect, sitemap, atau metadata sosial.
- Repository menggunakan sitemap root `/sitemap.xml`; pastikan alamat yang diumumkan di `robots.txt` benar-benar tersedia.
- Setiap URL publik harus dapat diakses (HTTP 200), tidak diblokir robots, tidak noindex, dan canonical-nya konsisten dengan sitemap. Redirect harus menuju URL final dan URL lama tidak dicantumkan sebagai URL artikel.
- Setelah deploy, periksa URL publik dan sumber HTML yang benar-benar dipublikasikan. Jika tersedia, jalankan Rich Results Test untuk Article/Breadcrumb dan URL Inspection di Search Console. Lulus validator bukan jaminan Google mengindeks halaman.

### 10.8 Checklist SEO wajib sebelum artikel diterbitkan

- [ ] Title, description, H1, slug, canonical, robots, Open Graph, dan Twitter metadata unik serta konsisten.
- [ ] Satu H1; H2/H3 logis dan tidak melompati tingkat.
- [ ] Lead menjawab kebutuhan utama; setiap section punya isi substantif.
- [ ] Breadcrumb dan semua anchor daftar isi mengarah ke tujuan yang benar.
- [ ] Cover berada setelah H1/deck; gambar inline berada dekat pembahasan yang relevan.
- [ ] Semua gambar memiliki alt sesuai fungsi, dimensi asli, perilaku loading, dan URL publik yang benar.
- [ ] Kredit/lisensi gambar dan sumber klaim dipertahankan.
- [ ] Internal link, kategori, dan artikel terkait valid serta deskriptif.
- [ ] JSON-LD BlogPosting/Article dan BreadcrumbList sesuai konten terlihat dan canonical.
- [ ] Artikel masuk sitemap; halaman noindex tidak masuk sitemap.
- [ ] Tidak ada konten inti yang hanya tersedia melalui JavaScript atau gambar.
- [ ] Sumber HTML publik dan hasil validasi diperiksa setelah deploy.
- [ ] Validator otomatis memeriksa metadata, heading, ID/TOC, gambar, JSON-LD, canonical, sitemap, dan komponen LDP.
- [ ] Struktur artikel dibandingkan dengan master; perbedaan hanya berupa data/isi artikel dan blok opsional yang relevan.

## 11. Isolasi teknis

- Semua file modul editorial berada di dalam `blog/`.
- CSS halaman pustaka harus dibatasi ke wrapper khusus; jangan menargetkan elemen global secara luas.
- Gunakan navbar/footer global yang sudah ada; jangan membuat duplikat atau mengubah desainnya.
- Jangan mengubah halaman layanan atau homepage saat memperbarui komponen artikel.
- Pustaka Blok berada di `blog/pustaka-blok/`; dokumentasi aturan berada di `blog/architecture/`.

## 12. Pemeriksaan sebelum selesai

- [ ] Aturan editorial, desain, dan SEO struktural versi terbaru sudah dibaca dan dipatuhi.
- [ ] Tampilan sesuai Pustaka Blok dan template artikel.
- [ ] Semua anchor, kategori, dan tautan bekerja.
- [ ] Teks, ukuran, warna, dan jarak terbaca di ponsel.
- [ ] Tidak ada overflow horizontal.
- [ ] Gambar memiliki alt text dan rasio yang tepat.
- [ ] Tidak ada placeholder atau informasi teknis internal di UI publik.
- [ ] Halaman internal/preview tetap noindex dan tidak masuk sitemap.
- [ ] Perubahan hanya menyentuh file yang relevan.
- [ ] Build dan deploy berhasil serta URL publik diperiksa.


## 13. Alur penggunaan LDP dari naskah hingga publikasi

LDP (master template artikel) dan panduan penulisan SEO merupakan satu sistem. Standar pada bagian 10 adalah aturan teknis yang mengikat; `blog/template/PANDUAN-PENULISAN-SEO.md` adalah lembar kerja yang wajib digunakan ketika naskah sudah selesai dan akan dimasukkan ke LDP.

Alur wajib:
1. Telaah naskah final terhadap topik utama, maksud pencarian, kebutuhan pembaca, akurasi, dan kelengkapan jawaban.
2. Tetapkan title SEO, H1, deck, meta description, slug, canonical, kategori, penulis, tanggal publikasi/perubahan, dan gambar utama.
3. Susun urutan H2/H3 berdasarkan pertanyaan dan alur informasi; jangan mengubah level heading demi tampilan.
4. Buat rencana gambar: cover dan gambar inline, konteks penempatan, sumber/lisensi, alt, caption, dimensi asli, format/ukuran, dan prioritas loading.
5. Petakan internal link, sumber eksternal, breadcrumb, daftar isi, dan ID section.
6. Masukkan naskah dan data ke salinan struktur HTML LDP; pertahankan seluruh DOM, komponen, ikon, CSS, JS, dan urutan master.
7. Lengkapi metadata sosial, JSON-LD, dan sitemap menggunakan data yang sama dengan konten yang tampil.
8. Jalankan checklist publikasi pada panduan SEO, validasi source HTML dan tautan, bandingkan DOM terhadap master, lalu deploy dan verifikasi URL publik.
9. Catat tanggal publikasi pertama secara permanen. Ubah tanggal modifikasi hanya ketika ada perubahan substantif.

Tidak ada artikel yang boleh melewati langkah ini hanya karena naskahnya sudah selesai atau tampilannya sudah benar. SEO struktural harus diperiksa sebelum publikasi. Aturan ini tidak mengubah desain visual LDP.


## 14. Audit struktur LDP dan migrasi artikel lama

LDP adalah sumber struktur kanonis. Jika master, standar, CSS, JS, atau komponen berubah, perubahan itu tidak selesai hanya karena preview master diperbarui. **Semua artikel publik yang sudah ada wajib diaudit dan dimigrasikan ke struktur LDP terbaru.**

Aturan migrasi:
- Pertahankan isi artikel: judul editorial, deck, lead, paragraf, fakta, kutipan, gambar, caption, kredit/lisensi, kategori, dan maksud tulisan. Jangan menulis ulang atau menghapus substansi hanya untuk menyesuaikan struktur.
- Perbarui kerangka HTML, urutan komponen, class, atribut aksesibilitas, metadata, structured data, dan tautan sesuai LDP terbaru.
- Pertahankan URL/slug artikel yang sudah terbit kecuali ada keputusan migrasi URL tersendiri dengan redirect yang benar.
- Jangan memaksakan blok contoh master (misalnya itinerary atau checklist) ke artikel yang tidak membutuhkannya. Struktur wajib adalah wrapper dan urutan komponen utama; blok isi bersifat kontekstual.
- Jangan membuat kartu rekomendasi palsu. Jika belum ada artikel relevan lain, tautkan secara jujur ke halaman kategori yang benar dan beri label bahwa tujuan tautan adalah kategori.
- Inventarisasi semua artikel publik dari sitemap dan repository; kecualikan katalog, halaman internal, contoh, pustaka blok, dan preview noindex.
- Migrasikan seluruh artikel dalam satu gelombang kerja, jalankan audit otomatis untuk semuanya, lalu verifikasi URL publik. Satu artikel tertinggal berarti migrasi belum selesai.

### Pemeriksaan struktur wajib otomatis

Validator SEO repository harus memeriksa setiap artikel publik untuk: satu title/description/canonical/robots/H1; canonical absolut dan self-referencing; OG dan Twitter lengkap serta konsisten; satu cover dengan prioritas muat tinggi tanpa lazy-load; atribut alt dan dimensi gambar; heading berurutan; ID unik; setiap tautan TOC menemukan tepat satu target; komponen utama LDP hadir dan berurutan; JSON-LD BlogPosting dan BreadcrumbList valid; canonical artikel tercantum di sitemap; serta halaman noindex/internal tidak tercantum di sitemap.

Validator otomatis tidak menggantikan pemeriksaan editorial, lisensi gambar, akurasi fakta, pengalaman visual, Core Web Vitals, Rich Results Test, atau URL Inspection.
