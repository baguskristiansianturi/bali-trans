# Paket Wisata Bali

Folder ini adalah ruang kerja terisolasi untuk katalog dan seluruh halaman detail Paket Wisata Bali. Pengembangan di sini tidak boleh mengubah tampilan homepage, rental mobil, atau layanan lain.

## Struktur tetap

```
paket-wisata/
├── template/                 # Template landing page detail semua durasi
│   ├── template.js           # Struktur dan interaksi halaman detail
│   ├── template.css          # Seluruh gaya khusus halaman detail
│   └── three-day-page.js     # Adapter halaman 3 Hari 2 Malam saat ini
├── catalog/                  # Katalog semua paket yang sudah siap tayang
│   ├── catalog.js             # Daftar paket terbit dan pembentuk kartu katalog
│   └── catalog.css            # Gaya khusus katalog
└── packages/                 # Daftar/folder halaman per durasi
    ├── 3-hari-2-malam/
    ├── 4-hari-3-malam/
    ├── 5-hari-4-malam/
    ├── 6-hari-5-malam/
    ├── 7-hari-6-malam/
    ├── 8-hari-7-malam/
    ├── 9-hari-8-malam/
    └── 10-hari-9-malam/
```

## Fungsi setiap bagian

1. **Template landing page** — pusat pengembangan layout, komponen, responsivitas, dan interaksi halaman detail. Perbaikan desain dilakukan satu kali di folder `template/`, lalu diterapkan ke halaman paket yang menggunakan template ini.
2. **Katalog paket** — halaman publik `paket-wisata-bali.html`. Kartu paket dibentuk dari daftar terbit di `catalog/catalog.js`; hanya paket yang sudah memiliki konten dan siap dipublikasikan yang dimasukkan ke daftar tersebut.
3. **Daftar halaman paket** — setiap durasi memiliki folder mandiri di `packages/`. Konten, itinerary, destinasi, catatan, harga, fasilitas, dan pengaturan pemesanan disimpan di folder durasi masing-masing.

## Aturan kerja

- Jangan menyalin template atau CSS ke folder paket.
- Konten satu durasi hanya boleh diedit di folder durasi itu.
- Perubahan desain bersama dilakukan di `template/`, bukan di file paket.
- Paket baru dibuat di folder durasinya, diuji, lalu didaftarkan di `catalog/catalog.js` agar tampil di katalog publik.
- Folder 5–10 hari sudah disiapkan sebagai ruang kerja; jangan tampilkan sebagai paket tersedia sebelum konten detailnya selesai.
- Semua perubahan harus tetap berada dalam modul ini kecuali perubahan rute atau pemanggilan yang memang diperlukan.

## Status saat ini

- 3 Hari 2 Malam: data paket tersedia.
- 4 Hari 3 Malam: data paket tersedia.
- 5 Hari 4 Malam sampai 10 Hari 9 Malam: folder kerja tersedia, konten paket belum disiapkan.
