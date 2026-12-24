# Kontrak Media Library — CMS Bali Trans

Tanggal: 24 Desember 2026  
Status: **spesifikasi fondasi disusun; implementasi backend/dashboard/frontend belum dimulai.**

Dokumen ini menetapkan bagaimana gambar yang diunggah melalui dashboard admin dikelola backend Go dan digunakan oleh frontend Bali Trans. Ini adalah kontrak data dan integrasi, bukan audit kualitas foto eksternal yang sedang tampil.

## 1. Tujuan dan batasan

- Admin mengunggah dan mengelola satu aset media dari dashboard.
- Backend memvalidasi file, membuat nama penyimpanan aman, menyimpan metadata, dan menghasilkan varian gambar.
- Konten artikel/tour menyimpan referensi media (ID), bukan URL file yang diketik manual.
- Frontend mengambil URL/varian yang disediakan API dan tetap memakai template serta CSS yang telah disetujui.
- Gambar bisa dipindahkan dari storage development ke storage produksi tanpa mengubah referensi konten atau markup.
- Tidak mengubah foto, layout, CSS, atau URL publik Bedugul pada tahap spesifikasi ini.

## 2. Alur upload yang ditargetkan

1. Admin memilih file dari HP/desktop dan mengisi alt text, caption opsional, serta atribusi/sumber bila diperlukan.
2. Dashboard mengirim multipart/form-data ke endpoint upload dengan sesi admin yang sah.
3. Backend memeriksa autentikasi, otorisasi, ukuran, ekstensi, MIME yang terdeteksi dari bytes, signature/magic bytes, dan batas dimensi/pixel. Jangan mempercayai nama file atau Content-Type dari browser.
4. Backend membuat nama object acak/unik; nama asli hanya disimpan sebagai metadata. Nama publik yang SEO-friendly boleh menjadi slug turunan yang aman, tetapi tidak boleh menjadi dasar path yang dipercaya.
5. Backend memproses gambar dengan decoder yang aman, menghapus metadata EXIF sensitif (terutama GPS), lalu membuat varian yang diperlukan. File asli dapat dipertahankan sebagai sumber privat sesuai kebijakan.
6. File dan metadata disimpan melalui interface MediaStorage; implementasi development dan produksi dapat berbeda.
7. API mengembalikan media_id, status pemrosesan, metadata, dan URL varian yang siap dipakai.
8. Dashboard menampilkan hasil upload dan memungkinkan admin memilih aset untuk hero, galeri, itinerary, kartu paket, atau artikel.
9. Saat konten disimpan, backend memvalidasi bahwa referensi media ada dan boleh digunakan oleh konten tersebut.

## 3. Model data media

Bentuk konseptual (field dapat disesuaikan saat schema backend dibuat):

| Field | Tipe/aturan | Keterangan |
|---|---|---|
| id | UUID/ID stabil | Referensi permanen dari konten; tidak berubah saat file dipindah |
| storage_key | string internal | Object key, bukan path filesystem dari pengguna |
| original_filename | string | Nama unggahan asli untuk informasi admin; tidak dipakai sebagai path |
| filename | string | Nama turunan aman dan deskriptif |
| mime_type | enum allowlist | Tipe yang benar-benar terdeteksi |
| size_bytes | integer | Ukuran file |
| width, height | integer | Dimensi intrinsik |
| alt_text | string | Deskripsi aksesibilitas; wajib untuk gambar informatif, kosong untuk dekoratif |
| caption | string nullable | Keterangan yang tampil bila template mendukung |
| credit | string nullable | Kredit/atribusi |
| source_url | URL nullable | Sumber/lisensi internal bila relevan; bukan URL publik rendering |
| focal_point_x/y | number nullable | Titik fokus opsional untuk crop; nilai ternormalisasi 0–1 |
| variants | object | Peta varian seperti original, large, medium, thumbnail, format WebP/AVIF |
| status | enum | processing, ready, failed, archived |
| created_at, updated_at | timestamp | Audit waktu |
| created_by | user ID | Audit aktor |

Relasi konten menggunakan media_id:
- Tour: hero_media_id, gallery_media_ids[] dan referensi media per itinerary stop bila diperlukan.
- Artikel: cover_media_id dan referensi inline yang terstruktur.
- Jangan menyimpan hanya URL hasil CDN/storage sebagai satu-satunya identitas aset.

## 4. API yang disarankan

Prefix versi: /api/v1.

- POST /admin/media — upload satu file; multipart dengan field metadata.
- GET /admin/media — daftar media dengan search, filter status/jenis, pagination.
- GET /admin/media/{id} — detail metadata dan varian.
- PATCH /admin/media/{id} — ubah alt text, caption, credit, focal point, dan metadata editorial yang diizinkan.
- DELETE /admin/media/{id} — soft-delete/archive; hard delete hanya setelah pemeriksaan referensi dan kebijakan retensi.
- GET /media/{id} — metadata/manifest publik hanya untuk aset yang memang boleh tampil.
- URL varian file disajikan oleh media delivery/storage adapter; jangan mengarang URL di dashboard.

Semua endpoint admin wajib autentikasi dan otorisasi server-side, CSRF protection bila memakai cookie session, rate limit, serta audit log. Endpoint publik tidak boleh membocorkan draft atau media privat.

## 5. Pipeline varian dan performa

- Pertahankan rasio/aspect ratio sumber; crop hanya melalui focal point atau konfigurasi template yang eksplisit.
- Hasilkan ukuran responsif yang benar-benar dipakai layout (mis. thumbnail, medium, large); jangan membuat puluhan varian tanpa kebutuhan.
- WebP sebagai baseline modern; AVIF bila encoder/browser delivery mendukung. Pertahankan fallback JPEG/PNG yang sesuai.
- Simpan width/height setiap varian agar renderer dapat mengisi atribut intrinsik dan mengurangi CLS.
- Frontend menggunakan srcset/sizes untuk elemen img dan loading=lazy untuk gambar di bawah fold. Gambar hero/LCP diprioritaskan (fetchpriority=high atau preload yang terukur), bukan lazy-loaded.
- Gunakan decoding=async untuk gambar non-kritis bila sesuai.
- Thumbnail untuk dashboard tidak boleh menggantikan file kualitas penuh pada halaman publik.
- Kegagalan satu varian harus tercatat; jangan mengembalikan status ready jika varian wajib belum tersedia.

## 6. Kontrak renderer frontend

Komponen/template menerima objek media yang telah diselesaikan oleh API atau build pipeline, bukan path filesystem dan bukan URL eksternal yang disusun dari string.

Contoh bentuk respons media yang sudah siap dirender:

~~~json
{
  "id": "media_01...",
  "alt": "Pemandangan Danau Beratan dari kawasan Bedugul",
  "width": 1600,
  "height": 1067,
  "variants": {
    "large": {
      "url": "https://media.example.invalid/.../large.webp",
      "width": 1200,
      "height": 800,
      "mimeType": "image/webp"
    },
    "medium": {
      "url": "https://media.example.invalid/.../medium.webp",
      "width": 720,
      "height": 480,
      "mimeType": "image/webp"
    }
  }
}
~~~

Domain contoh di atas hanya placeholder dokumentasi, bukan endpoint nyata.

Aturan renderer:
- alt berasal dari metadata media yang dipilih admin; backend memvalidasi bahwa alt tersedia untuk gambar informatif.
- Caption ditampilkan hanya jika template menyediakan slot caption.
- Renderer memilih URL varian berdasarkan ukuran tampilan; jangan membuat URL dengan manipulasi string.
- Lebar/tinggi intrinsik harus sesuai varian terpilih.
- Jika media hilang/gagal, tampilkan fallback yang sudah ditentukan template tanpa merusak grid/rasio.
- Untuk CSS background hero yang sekarang ada, integrasi kelak harus menetapkan strategi gambar responsif dan aksesibilitas (gambar informatif menjadi img; dekorasi tetap background). Perubahan ini dilakukan dalam tahap integrasi template dan diuji visual, bukan pada audit ini.

## 7. Penyimpanan dan migrasi

Buat interface backend, misalnya:
- Put(ctx, key, reader, metadata) -> stored object
- Open(ctx, key) -> reader
- Delete(ctx, key) -> error
- PublicURL(ctx, key, variant) -> URL atau manifest resolver

Development dapat memakai persistent volume/storage yang dibackup; production dapat memakai persistent disk atau object storage yang dipilih kemudian. Handler, model konten, dan dashboard tidak boleh bergantung pada provider tertentu. Migrasi memindahkan object dan memperbarui storage mapping, tetapi media_id tetap sama.

Jangan menyimpan file unggahan penting hanya pada filesystem sementara Codespaces. Jangan commit unggahan privat, file draft, atau media pelanggan ke repository publik. Backup harus mencakup metadata database dan objek media serta diuji restore-nya.

## 8. Keamanan dan validasi

- Allowlist format raster yang memang diperlukan (mis. JPEG, PNG, WebP, AVIF); SVG tidak diterima sebagai upload umum kecuali kelak ada sanitizer dan kebijakan khusus.
- Batasi byte size, dimensi, total pixel, jumlah upload, dan waktu pemrosesan.
- Verifikasi signature file dan decode gambar; tolak file polyglot/korup/tidak didukung.
- Gunakan nama object acak, cegah path traversal, dan jangan menjalankan file unggahan.
- Strip EXIF GPS dan metadata privat.
- Lindungi upload dari CSRF, abuse, dan akses lintas akun.
- Jangan expose media draft/private ke endpoint publik atau CDN publik sebelum publish.
- Terapkan status referensi sebelum archive/delete agar konten published tidak mendapat broken image.
- Catat siapa mengunggah, mengubah metadata, mengarsipkan, dan memulihkan aset.

## 9. Kriteria penerimaan sebelum dinyatakan selesai

- [ ] Upload dari Android dan desktop berhasil untuk format yang diizinkan.
- [ ] Format palsu, file rusak, ukuran/dimensi berlebih, dan ekstensi berbahaya ditolak.
- [ ] Alt text/caption/credit tersimpan dan dapat diedit.
- [ ] Media library mendukung pencarian, filter, pagination, dan pemilihan aset.
- [ ] Konten tour dan artikel menyimpan ID media, bukan URL hard-coded.
- [ ] Template Bedugul menampilkan hero, galeri, itinerary, dan kartu melalui media resolver tanpa perubahan visual yang tidak disetujui.
- [ ] srcset, sizes, dimensi intrinsik, loading priority, dan fallback diuji.
- [ ] Draft/private tidak bisa diakses publik.
- [ ] Arsip tidak memutus referensi konten; hard delete memeriksa relasi.
- [ ] Backup/restore media beserta metadata teruji.
- [ ] Pemindahan storage development ke produksi mempertahankan media_id dan tampilan.
- [ ] Uji visual mobile dan desktop lulus terhadap master Bedugul.

## 10. Status implementasi

Dokumen kontrak ini adalah hasil desain awal. Belum ada endpoint upload, tabel media, storage adapter, media library dashboard, image processor, atau renderer API-driven yang dibuat. Item tersebut tetap berstatus belum selesai pada checklist proyek. Jangan menyebut media upload sudah berfungsi sebelum seluruh kriteria penerimaan dibuktikan.
