# Paket Wisata Bali

Modul ini menjadi batas isolasi untuk seluruh halaman Paket Wisata Bali.

## Struktur

- `template/template.js`: renderer/layout utama. Perubahan desain dan perilaku tampilan dilakukan di sini satu kali.
- `template/template.css`: seluruh style khusus halaman paket wisata; tidak dicampur dengan CSS halaman rental, homepage, atau modul lain.
- `packages/4-hari-3-malam/package.js`: data paket 4 hari 3 malam (destinasi, jadwal, catatan, tarif).
- `packages/3-hari-2-malam/` sampai `packages/10-hari-9-malam/`: folder data mandiri untuk paket berikutnya.

## Aturan pengembangan

1. Template adalah sumber tunggal untuk layout dan komponen visual seluruh paket.
2. File dalam `packages/<durasi>/` hanya menyimpan data/konfigurasi paket, bukan salinan CSS/layout.
3. Mengubah data satu paket tidak boleh mengubah paket lain.
4. Mengubah template berlaku ke semua paket yang memakai renderer tersebut.
5. Semua aset dan style khusus paket berada di dalam folder ini; jangan menambahkan aturan paket ke stylesheet global.

Saat ini paket 4 hari 3 malam sudah dipisahkan menjadi data dan renderer. Paket durasi lain ditambahkan sebagai konfigurasi data yang menggunakan template yang sama.
