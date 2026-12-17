# Standar Editorial, SEO, dan Desain Blog Bali Trans

**Status: PEDOMAN UTAMA — berlaku untuk seluruh artikel dan halaman editorial**  
**Versi:** 1.2 · **Pembaruan:** 17 Desember 2026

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
- Kolom editorial utama maksimum sekitar 720 px; header artikel maksimum sekitar 850 px.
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
6. Informasi penulis, tanggal, dan estimasi baca bila relevan.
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

- Gambar konten harus responsif: `width:100%; height:auto` atau rasio yang ditentukan dengan `object-fit:cover`.
- Semua gambar informatif wajib memiliki alt text spesifik yang menjelaskan isi gambar; jangan gunakan alt generik.
- Gunakan caption hanya jika memberi konteks tambahan.
- Beri ukuran/rasio agar layout stabil saat gambar dimuat; gunakan lazy loading untuk gambar di bawah lipatan.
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
- Pastikan kontrol memiliki target sentuh yang memadai dan tautan anchor tidak tertutup header.
- Hindari duplikasi CSS/JS dan penambahan patch yang saling bertentangan. Rapikan aturan sumber saat melakukan perubahan.

## 10. SEO artikel publik

- Setiap artikel publik memiliki title, meta description, H1, URL slug, canonical, dan metadata sosial yang sesuai.
- Satu H1 utama per artikel; struktur H2/H3 berurutan.
- Slug singkat, deskriptif, huruf kecil, dan menggunakan tanda hubung.
- Internal link harus menuju halaman yang benar dan relevan.
- Gambar memiliki nama file dan alt text deskriptif.
- Jangan memasukkan halaman contoh, preview, pustaka blok, atau halaman internal ke sitemap, kategori, pencarian blog, maupun schema artikel publik.
- Halaman preview dan Pustaka Blok wajib menggunakan `noindex,nofollow,noarchive` serta `googlebot` noindex.

## 11. Isolasi teknis

- Semua file modul editorial berada di dalam `blog/`.
- CSS halaman pustaka harus dibatasi ke wrapper khusus; jangan menargetkan elemen global secara luas.
- Gunakan navbar/footer global yang sudah ada; jangan membuat duplikat atau mengubah desainnya.
- Jangan mengubah halaman layanan atau homepage saat memperbarui komponen artikel.
- Pustaka Blok berada di `blog/pustaka-blok/`; dokumentasi aturan berada di `blog/architecture/`.

## 12. Pemeriksaan sebelum selesai

- [ ] Aturan ini sudah dibaca dan dipatuhi.
- [ ] Tampilan sesuai Pustaka Blok dan template artikel.
- [ ] Semua anchor, kategori, dan tautan bekerja.
- [ ] Teks, ukuran, warna, dan jarak terbaca di ponsel.
- [ ] Tidak ada overflow horizontal.
- [ ] Gambar memiliki alt text dan rasio yang tepat.
- [ ] Tidak ada placeholder atau informasi teknis internal di UI publik.
- [ ] Halaman internal/preview tetap noindex dan tidak masuk sitemap.
- [ ] Perubahan hanya menyentuh file yang relevan.
- [ ] Build dan deploy berhasil serta URL publik diperiksa.
