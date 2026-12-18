# Data editorial Blog

Data kategori dan artikel blog disimpan di folder ini. Setiap artikel perlu memiliki slug URL yang stabil, judul, ringkasan, kategori, thumbnail, tanggal publikasi/pembaruan, estimasi waktu baca, dan status publikasi.

Jangan mengubah dataset `assets/js/data.js` atau data SPA untuk mengelola katalog blog mandiri ini.


## Taksonomi destinasi

Homepage Blog menggunakan satu hierarki destinasi yang konsisten:

1. **Kategori utama:** Destinasi.
2. **Lokasi:** nama kawasan/kecamatan/kota beserta kabupaten atau wilayahnya, misalnya Kuta, Kabupaten Badung, Bali.
3. **Subkategori:** jenis tempat atau lanskap, misalnya Pantai, Gunung, Sawah, Air Terjun, Danau, dan Budaya.
4. **Artikel:** konten yang benar-benar sudah dipublikasikan dan cocok dengan lokasi serta subkategori tersebut.

Setiap artikel destinasi wajib memiliki nilai kategori, lokasi, dan subkategori yang terpisah. Jangan menukar lokasi dengan subkategori. Homepage menampilkan lokasi dan jenis destinasi melalui carousel/filter, lalu hanya menampilkan artikel publik yang sesuai; jangan membuat kartu lokasi atau artikel seolah-olah tersedia jika belum ada konten publiknya.

Data artikel Pantai Kuta:
- Kategori utama: `destinasi`
- Lokasi: `kuta` — Kuta, Kabupaten Badung, Bali
- Subkategori: `pantai`
- URL artikel: `/blog/pantai-kuta-bali/`

Tautan label artikel harus membuka homepage Blog dengan filter yang tepat: kategori memakai `kategori`, lokasi memakai `lokasi`, dan subkategori memakai `subkategori`.