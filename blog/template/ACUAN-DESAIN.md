# Acuan Master Template Artikel — Bali Trans

Status: **template kanonis** · Struktur LDP versi 1.5. Artikel contoh “Panduan Liburan ke Bali” adalah sumber desain yang harus diikuti untuk seluruh artikel berikutnya. Jangan membuat desain, skala tipografi, komponen, atau variasi layout baru tanpa instruksi langsung.

## Sumber file yang wajib dipakai

- **HTML acuan:** `preview/index.html` — struktur dan urutan elemen artikel.
- **CSS khusus artikel:** `assets/css/article-template.css` — seluruh aturan visual artikel, komponen, breakpoint, dan state.
- **JavaScript khusus artikel:** `assets/js/article-template.js` — daftar isi aktif, share, salin tautan, dan perilaku artikel.
- **Shell situs bersama:** `/assets/css/global-shell.css` dan `/assets/js/global-shell.js` — hanya untuk header/footer global situs. Jangan menyalin atau menduplikasi CSS/JS shell ke template artikel.

CSS dan JS artikel telah dipisahkan dari aset halaman beranda blog. Jangan menambahkan kembali `blog.css` atau script inline ke halaman artikel. Perubahan desain artikel dilakukan pada aset master di atas, bukan dengan menambahkan patch di halaman artikel satu per satu.

## Font dan tipografi

- Font utama: **Inter** dari Google Fonts; fallback: **Arial, sans-serif**.
- Bobot yang dipakai: 400 (regular), 500 (medium), 600 (semibold), 650 (semibold tegas), 700 (bold).
- Warna judul utama: `#1c3039`; judul bagian: `#20343d`; teks isi: `#52636a`; teks sekunder: `#63737a`.
- H1 desktop: `clamp(36px, 4.2vw, 52px)`, bobot 650, line-height 1.13, letter-spacing -1.65px. Pada lebar ≤900px: 42px. ≤680px: 32px/1.2, letter-spacing -0.8px. ≤380px: 29px.
- Deskripsi/deck: 18px/1.75 desktop; ≤680px 15px/1.7; ≤380px 14px.
- Paragraf isi: 17px/1.9 desktop (aturan final); ≤680px 16px/1.85; ≤380px 15px.
- Paragraf pembuka/lead: 17px/1.85 desktop; ≤680px 17px/1.8; ≤380px 16px.
- H2 isi artikel: 29px/1.3 desktop, bobot 650; ≤680px 25px/1.35; ≤380px 23px.
- H3 itinerary: 18px desktop, bobot 700; ≤680px 16px.
- Teks itinerary: 15px desktop; ≤680px dan layar sangat kecil 14px.
- Checklist: 15px desktop; ≤680px 13px/1.7; ≤380px 13px.
- Daftar isi: 13px desktop; ≤680px 11.5px; ≤380px 11px.
- Caption gambar: 12px desktop; 10px mobile.
- Bagian berbagi: judul 18px desktop/17px mobile; tombol 13px desktop/12px mobile.
- Byline: nama penulis 13px pada aturan akhir; label dan tanggal 10–12px sesuai breakpoint.

## Warna dan karakter visual

- Latar halaman: putih `#fff`; teks dasar `#273943`.
- Palet editorial utama: navy/charcoal lembut `#1c3039`, `#20343d`; teks abu kebiruan `#52636a`, `#63737a`; aksen hijau-sage redup `#648783`, `#527466`.
- Garis pemisah: sekitar `#e8edeb` / `#edf0ef`.
- Permukaan komponen lembut: `#f1f6f3` atau `#f7f9f7` hanya pada komponen yang memang telah ditentukan.
- Sudut gambar/kartu kecil dan tenang (umumnya 3–5px); hindari radius besar, bayangan tebal, warna mencolok, dan kotak dekoratif baru.
- Daftar isi memiliki latar **transparan**, tanpa panel berwarna atau shadow. Desktop memakai garis aksen kiri; mobile memakai garis pemisah atas/bawah. Item aktif menggunakan highlight transparan sage dan penanda kecil.

## Lebar, grid, dan jarak

- Kontainer artikel: maksimum 1160px.
- Breadcrumb, header judul, cover, dan area layout isi berbagi batas kiri yang sama pada desktop; breadcrumb/header/cover maksimum 1040px.
- Header judul dan cover berbagi lebar maksimum 1040px dan tepi kiri/kanan yang sama pada desktop; H1 maksimum 980px agar pemenggalan judul tetap seimbang, sedangkan deck maksimum 760px untuk menjaga panjang baris.
- Di bawah deck tampil metadata tanggal publikasi dan penulis dengan ikon SVG kecil berwarna abu lembut; tanpa garis pemisah di bawah header. Jarak metadata ke cover harus terasa lega dan konsisten pada desktop/mobile.
- Cover: maksimum 1040px; gambar rasio desktop 16:8.2, mobile 16:10.
- Area isi: grid sidebar 205px + isi 720px, gap 62px. Pada ≤900px: sidebar 175px, isi maksimum 680px, gap 34px.
- Pada ≤680px, sidebar/daftar isi berpindah ke atas isi artikel dan layout menjadi satu kolom.
- Padding artikel desktop: 28px horizontal; ≤900px 22px; ≤680px 16px; ≤380px 13px.
- Jarak antarbagian isi: 38px desktop, 31px mobile. Heading dan paragraf mengikuti margin yang telah ditetapkan di CSS master.
- Gambar inline: rasio 16:9 desktop dan 16:10 mobile.
- Jangan mengubah proporsi atau jarak template saat membuat artikel baru. Ubah konten, bukan sistem desain.

## Urutan dan struktur HTML artikel

1. Breadcrumb.
2. Header editorial: H1, deskripsi singkat, metadata tanggal publikasi dan penulis.
3. Gambar cover dan caption.
4. Layout baca: daftar isi + badan artikel.
5. Badan artikel: lead, section ber-ID unik dengan H2, paragraf, dan komponen editorial bila diperlukan.
6. Penutup artikel.
7. Label kategori yang dapat diklik.
8. Aksi bagikan/salin tautan.
9. Informasi penulis dan tanggal.
10. Rekomendasi artikel terkait.
11. Footer situs dari global shell.

Gunakan elemen semantik `article`, `header`, `nav`, `aside`, `section`, `figure`, `figcaption`, dan `footer` seperti contoh. Setiap tautan daftar isi harus mengarah ke ID section yang benar dan unik. Jangan mengubah urutan komponen atau menambahkan blok baru tanpa kebutuhan konten yang jelas.

## Rekomendasi artikel dan penjelajahan kategori

- Blok rekomendasi di bagian akhir artikel mengikuti lebar area artikel/daftar isi (maksimum 1040px) dan rata kiri dengan area tersebut; jangan diposisikan sebagai panel sempit di tengah.
- Pada desktop, susun dua kolom: daftar vertikal sekitar empat cerita dari kategori yang sama di sisi kiri, serta kartu kategori lain berukuran ringkas di sisi kanan.
- Pada mobile, kedua area ditumpuk menjadi satu kolom; daftar cerita tetap vertikal dan kartu kategori tetap mudah disentuh.
- Tautan rekomendasi harus menuju artikel atau kategori yang benar-benar tersedia. Konten contoh pada preview harus diganti dengan data editorial yang valid sebelum publikasi.

## Perilaku JavaScript yang sudah menjadi standar

- Daftar isi menggulir ke section yang dituju.
- Item daftar isi aktif berubah berdasarkan section yang sedang dibaca melalui IntersectionObserver.
- Status aktif juga disetel saat halaman dibuka dengan hash dan saat tautan daftar isi diklik.
- Tombol Bagikan memakai Web Share API jika tersedia; fallback menyalin URL.
- Tombol Salin tautan menyalin URL artikel dan menampilkan feedback.
- Tautan WhatsApp dibangun dari judul dan URL artikel saat halaman dimuat.
- JavaScript harus tetap ringan, vanilla JS, tanpa framework atau library tambahan.
- Jangan menambahkan event handler inline. Semua perilaku artikel berada di file JS master.

## Responsif dan aksesibilitas

Breakpoint master: 900px, 680px, dan 380px. Pertahankan breakpoint ini agar hasil antarartikel konsisten.
- Pastikan gambar responsif, tidak meluber, dan memakai alt text deskriptif.
- Tombol memakai elemen button; tautan navigasi memakai anchor.
- Ikon dekoratif diberi `aria-hidden="true"`.
- Daftar isi memakai label aksesibel dan item aktif memakai `aria-current="location"`.
- Feedback share memakai `aria-live="polite"`.
- Hormati `prefers-reduced-motion`.

## Aturan membuat artikel baru

- Duplikasi struktur HTML master sebagai basis konten baru, tetapi tetap hubungkan ke CSS dan JS master yang sama.
- Jangan membuat file CSS/JS baru per artikel, kecuali ada persetujuan khusus.
- Jangan menulis ulang aturan CSS di halaman artikel, jangan menambah style inline, dan jangan menambahkan `<style>` atau script inline.
- Jangan mengubah desain template untuk menyesuaikan satu artikel. Sesuaikan isi artikel dengan komponen yang tersedia.
- Preview tetap memakai `noindex,nofollow,noarchive` dan tidak dimasukkan ke sitemap.
- Sebelum publikasi, ganti semua konten contoh, metadata, gambar, alt text, tautan kategori, dan rekomendasi dengan data artikel yang benar.

## Catatan pemeliharaan

File CSS master mempertahankan seluruh aturan yang sudah membentuk tampilan contoh saat ini, termasuk aturan penyesuaian di bagian akhir stylesheet. Jangan menghapus atau merapikan aturan override secara selektif tanpa membandingkan hasil visual terhadap halaman preview. Bila suatu saat CSS dikonsolidasikan, hasil akhirnya wajib identik pada desktop dan mobile.


## Standar struktur SEO (wajib untuk seluruh artikel publik)

Bagian ini adalah spesifikasi struktur HTML dan metadata, bukan instruksi mengubah tampilan. Artikel tetap memakai seluruh komponen dan desain master di atas.

1. **Head halaman:** isi `title`, meta description, canonical absolut, robots index/follow, Open Graph article, dan Twitter summary large image. Semua URL dan deskripsi harus konsisten dengan artikel yang tampil.
2. **Dokumen:** pertahankan `html lang="id"`, satu `main`, satu `article`, breadcrumb semantik, header editorial, satu H1, cover figure, isi artikel, section ber-ID, penutup, dan komponen penulis/related sesuai urutan master.
3. **Heading:** satu H1; H2 untuk topik utama; H3 untuk rincian di bawah H2. Jangan memilih level berdasarkan ukuran visual.
4. **Gambar:** cover tepat setelah header H1/deck. Semua foto publik disimpan di `blog/assets/images/`, bukan hotlink/CDN/render eksternal. Utamakan AVIF/WebP dengan varian `srcset`/`sizes`; optimalkan ukuran tanpa merusak ketajaman. Jika foto belum tersedia, gunakan `editorial-image-placeholder.svg` di dalam figure dengan rasio dan dimensi tetap. Pakai alt spesifik, cover priority tinggi tanpa lazy, serta lazy/async untuk media bawah lipatan. Metadata sosial dan schema memakai URL absolut aset lokal yang sama.
5. **Isi:** lead menjawab kebutuhan inti; tiap H2 punya pembahasan substantif; daftar, tabel, itinerary, dan FAQ dipakai sesuai fungsi, bukan sebagai dekorasi atau cara menambah keyword.
6. **Tautan:** breadcrumb, TOC, kategori, internal link, sumber eksternal, dan rekomendasi harus menuju tujuan valid dengan anchor text deskriptif.
7. **Structured data:** artikel publik memakai JSON-LD BlogPosting/Article dan BreadcrumbList. Data harus sama dengan konten terlihat, canonical, tanggal publikasi/perubahan, penulis, penerbit, dan gambar artikel.
8. **Indeksasi:** artikel publik masuk sitemap dengan canonical URL dan lastmod akurat. Preview dan pustaka blok tetap noindex dan tidak masuk sitemap.
9. **Validasi:** periksa HTML publik setelah deploy, metadata, heading, gambar, tautan, JSON-LD, dan sitemap. Gunakan Rich Results Test/URL Inspection bila tersedia.

Detail dan checklist mengikat ada pada `../architecture/standar-editorial-seo-layout.md` bagian 10. Jika ada perbedaan, dokumen standar tersebut menjadi acuan tertinggi.


## Catatan penggunaan LDP saat naskah siap diterbitkan

LDP bukan hanya contoh tampilan. File `preview/index.html` adalah master DOM; `PANDUAN-PENULISAN-SEO.md` adalah catatan kerja wajib untuk mengubah naskah final menjadi artikel publik. Setiap publikasi harus melalui panduan tersebut sebelum HTML artikel dibuat. Aturan SEO struktural dari `../architecture/standar-editorial-seo-layout.md` bagian 10 tetap menjadi standar teknis tertinggi. Tidak boleh ada perubahan desain untuk memenuhi aturan SEO; struktur HTML dan metadata yang disesuaikan.

Urutan keputusan: naskah final → telaah search intent dan kelengkapan → peta H2/H3 → rencana gambar → metadata dan tautan → salin master LDP → JSON-LD dan sitemap → validasi → deploy dan cek halaman publik.


## Prosedur pembaruan master dan migrasi seluruh artikel

LDP adalah sumber struktur untuk semua artikel. Saat master berubah, jangan berhenti pada preview. Audit dan terapkan perubahan struktur itu ke setiap artikel publik yang sudah ada tanpa mengubah isi editorialnya. Pertahankan teks, fakta, gambar, caption, tanggal publikasi, dan karakter artikel. Yang disesuaikan adalah DOM/wrapper/urutan komponen, metadata, JSON-LD, atribut aksesibilitas, dan tautan yang memang perlu diperbaiki.

Komponen isi seperti itinerary, checklist, quote, tabel, dan FAQ bersifat opsional sesuai kebutuhan artikel. Jangan memaksakan contoh isi dari preview ke semua artikel. Komponen utama LDP dan urutannya wajib konsisten.


## Performa gambar dan font

Foto artikel wajib berada di `blog/assets/images/`. Foto yang belum ada memakai placeholder lokal agar ruang gambar tetap tampak dan layout tidak bergeser. Hindari hotlink, image CDN, dan font eksternal. Gunakan system font stack, varian gambar responsif, ukuran file terukur, serta atribut loading sesuai posisi gambar.
