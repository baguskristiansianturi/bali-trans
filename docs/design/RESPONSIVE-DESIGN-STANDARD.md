# Responsive Design Standard — Bali Trans

**Status:** Wajib / sumber kebenaran untuk seluruh perubahan UI
**Berlaku untuk:** semua halaman, komponen bersama, kartu produk, form, navigasi, sidebar, dan dashboard responsif.

Dokumen ini adalah aturan kerja, bukan saran. Jika ada catatan lama atau implementasi yang bertentangan, ikuti keputusan terbaru di dokumen ini dan keputusan eksplisit pengguna. Jangan menghidupkan kembali pola lama tanpa persetujuan.

## 1. Prinsip utama

1. **Mobile-first, tetapi bukan satu layout dipaksa ke semua layar.** Setiap breakpoint memiliki susunan, prioritas informasi, dan kepadatan konten sendiri.
2. **Desktop bukan sumber layout untuk mobile.** Jangan menyalin elemen desktop ke mobile hanya karena data tersedia di backend.
3. **Jangan menambah elemen tanpa ruang.** Jika elemen baru membuat kartu sesak, baris patah, teks bertumpuk, tombol bergeser, atau scroll horizontal, jangan dipaksakan tampil.
4. **Pertahankan pola yang sudah disetujui.** Perubahan satu komponen tidak memberi izin untuk mendesain ulang komponen lain.
5. **Tidak ada perubahan lintas breakpoint secara tidak sengaja.** Perubahan desktop harus dibatasi desktop; perubahan mobile harus dibatasi mobile, kecuali pengguna meminta perubahan menyeluruh.
6. **Data dan presentasi adalah dua hal berbeda.** Fitur backend boleh aktif tanpa semua indikator datanya harus tampil di setiap ukuran layar.

## 2. Breakpoint proyek

| Kelas layar | Lebar | Prinsip |
|---|---:|---|
| Mobile kecil | sampai 360px | Prioritaskan informasi inti, hindari baris tambahan |
| Mobile | 361–760px | Kartu ringkas, CTA mudah disentuh, tanpa elemen desktop-only |
| Tablet | 761–1024px | Layout tablet tersendiri; jangan otomatis mewarisi semua elemen desktop |
| Desktop | mulai 1025px | Ruang penuh untuk informasi tambahan dan layout multi-kolom |

Gunakan breakpoint yang sudah menjadi kontrak halaman. Jangan membuat breakpoint baru secara acak.

## 3. Aturan khusus kartu Sewa Mobil Bali

### Kalender ketersediaan 7 hari

- **Hanya tampil di desktop, min-width 1025px.**
- **Tidak tampil di tablet (761–1024px) maupun mobile (maksimum 760px).**
- Tablet dan mobile tidak boleh memuat request preview kalender tujuh hari, tidak boleh membuat placeholder kalender, dan tidak boleh menyisakan ruang kosong untuk strip tersebut.
- Jangan menambahkan kalender ke kartu mobile atau tablet untuk menyamakan fitur desktop. Ruang kartu kecil dipakai untuk identitas kendaraan, spesifikasi, harga, dan aksi utama.
- Pencarian dengan tanggal mulai/selesai yang dipilih pengguna tetap wajib memanggil backend availability dan memfilter kendaraan sesuai hasil aktual. Aturan desktop-only ini hanya untuk **preview tujuh hari di kartu**, bukan mematikan validasi availability.
- Refresh otomatis hasil pencarian tanggal yang sedang aktif tetap berjalan sesuai mekanisme yang ada.
- Pada desktop, tujuh tanggal dan statusnya harus berasal dari backend/inventaris operasional; jangan mengarang status dari flag frontend atau lead time saja.

### Hierarki kartu lintas layar

- Desktop: foto, informasi kendaraan, harga, dan preview ketersediaan mengikuti grid desktop yang telah disetujui.
- Tablet: foto, identitas kendaraan, spesifikasi, harga, dan tombol detail tetap ringkas; tanpa strip kalender.
- Mobile: foto dan informasi inti kendaraan, spesifikasi, harga, serta aksi; tanpa strip kalender dan tanpa request preview tujuh hari.
- Jangan mengubah posisi judul, tahun, Seat/Luggage, harga, foto, atau tombol ketika tugas hanya meminta perubahan kalender, kecuali ada instruksi eksplisit.

## 4. Aturan visual umum

- Pertahankan identitas visual Bali Trans: putih/abu muda, navy/hitam, border abu tipis, ikon sea-blue; tampilan profesional dan tenang.
- Hindari warna dekoratif yang bising, border tebal, kotak ikon warna-warni, dan ornamen kartun.
- Tombol utama boleh navy; tombol sekunder soft/outline.
- Gunakan SVG untuk ikon. Jangan mengganti ikon profesional dengan emoji atau karakter dekoratif.
- Tipografi harus konsisten dengan SOP typography dan standar khusus halaman terkait. Jangan mengecilkan body artikel atau teks penting untuk memaksa layout muat.
- Jangan menambahkan CSS override bertumpuk di akhir file sebagai tambalan. Ubah aturan sumber pada breakpoint yang benar dan hapus aturan usang yang bertentangan.
- Hindari duplikasi CSS/JS dan jangan mengubah komponen bersama jika masalah hanya terjadi pada satu halaman.

## 5. Prosedur wajib sebelum coding

1. Baca dokumen ini, ROADMAP, checklist/progress terkait, dan SOP komponen yang akan diubah.
2. Periksa HTML, CSS, JavaScript, dan riwayat perubahan komponen terkait. Cari aturan pada semua breakpoint, bukan hanya selector terakhir yang terlihat.
3. Catat kontrak tampilan: elemen mana yang terlihat, tersembunyi, urutan, alignment, jarak, dan perilaku pada mobile kecil, mobile, tablet, dan desktop.
4. Pastikan apakah perubahan hanya presentasi atau juga perilaku/data. Jangan mengubah sumber data/backend jika permintaan hanya visual.
5. Tentukan file dan selector paling sempit yang perlu diubah. Jangan menyentuh halaman/komponen lain tanpa alasan teknis yang jelas.

## 6. Prosedur wajib setelah coding

1. Jalankan pemeriksaan syntax dan regression test yang relevan.
2. Uji browser minimal pada 320px, 360px, 390px, 768px, dan 1280px (atau viewport representatif yang sudah ditetapkan test proyek).
3. Periksa screenshot dan geometri nyata: overflow, tinggi kartu, alignment, wrapping, posisi harga/CTA, serta elemen yang wajib tersembunyi.
4. Tambahkan assertion untuk bug yang diperbaiki agar tidak terulang. Untuk elemen desktop-only, test harus membuktikan tidak ada render/request pada tablet dan mobile.
5. Periksa ulang bahwa area yang tidak diminta tidak berubah.
6. Perbarui dokumen ini bila ada keputusan desain permanen, lalu update ROADMAP, CHECKLIST, dan PROGRESS-LOG.
7. Deploy ke GitHub Pages dan verifikasi URL publik serta asset cache-buster. Jangan menyatakan selesai hanya berdasarkan commit.
8. Jika test atau deployment belum selesai, katakan status sebenarnya; jangan klaim lulus.

## 7. Larangan regresi

- Jangan menganggap percakapan terakhir sebagai satu-satunya sumber aturan; baca standar ini sebelum setiap sesi perubahan UI.
- Jangan mengubah layout mobile untuk menyelesaikan masalah desktop, atau sebaliknya.
- Jangan menampilkan elemen desktop-only pada mobile/tablet hanya karena endpoint backend sudah tersedia.
- Jangan menghapus pemeriksaan backend yang diperlukan untuk pencarian tanggal aktual hanya karena preview kalender disembunyikan.
- Jangan menambahkan fitur/ornamen yang tidak diminta.
- Jangan menandai pekerjaan selesai sebelum test dan deployment diverifikasi.

## 8. Checklist singkat sebelum commit

- [ ] Dokumen desain dan status proyek sudah dibaca.
- [ ] Perubahan dibatasi ke komponen dan breakpoint yang diminta.
- [ ] Mobile kecil, mobile, tablet, desktop diperiksa.
- [ ] Elemen desktop-only tidak muncul dan tidak dimuat pada breakpoint yang dilarang.
- [ ] Pencarian/data backend yang harus tetap aktif tidak rusak.
- [ ] Regression test mencakup bug yang diperbaiki.
- [ ] Tidak ada CSS/JS duplikat atau override tambalan yang tidak perlu.
- [ ] Checklist/progress/roadmap diperbarui.
- [ ] GitHub Pages deploy dan halaman publik diverifikasi.