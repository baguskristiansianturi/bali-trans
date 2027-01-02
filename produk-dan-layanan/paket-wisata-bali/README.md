# Paket Wisata Bali — struktur sumber

Folder ini menjadi pemilik template detail dan data seluruh paket wisata multi-hari. Katalog publik kini menggunakan entrypoint root `bali-tour-package.html`; aset CSS/JS katalog berada di `assets/css/pages/bali-tour-package.css` dan `assets/js/bali-tour-package.js`. Folder ini tetap menjadi sumber data paket, bukan nama URL katalog.

## Struktur

- `template/` — satu template detail bersama untuk seluruh durasi.
- `packages/` — delapan folder data paket dari 3 Hari 2 Malam sampai 10 Hari 9 Malam.

## Folder dan route paket

| Durasi | Folder data | Route publik saat ini |
|---|---|---|
| 3 Hari 2 Malam | `packages/paket-wisata-bali-3-hari-2-malam/` | `/paket-wisata-bali-3-hari-2-malam.html` |
| 4 Hari 3 Malam | `packages/paket-wisata-bali-4-hari-3-malam/` | `/paket-wisata-bali-4-hari-3-malam.html` |
| 5 Hari 4 Malam | `packages/package-5-hari-4-malam/` | `/?page=package-5-hari-4-malam` |
| 6 Hari 5 Malam | `packages/package-6-hari-5-malam/` | `/?page=package-6-hari-5-malam` |
| 7 Hari 6 Malam | `packages/package-7-hari-6-malam/` | `/?page=package-7-hari-6-malam` |
| 8 Hari 7 Malam | `packages/package-8-hari-7-malam/` | `/?page=package-8-hari-7-malam` |
| 9 Hari 8 Malam | `packages/package-9-hari-8-malam/` | `/?page=package-9-hari-8-malam` |
| 10 Hari 9 Malam | `packages/package-10-hari-9-malam/` | `/?page=package-10-hari-9-malam` |

## Batas kompatibilitas

- Katalog kanonis memakai `/bali-tour-package.html`; URL lama `/paket-wisata-bali.html` hanya berisi redirect tanpa CSS/JS katalog lama.
- Detail 3H2M dan 4H3M tetap memakai file HTML publik yang sudah ada.
- Detail 5H4M sampai 10H9M tetap dirender melalui route SPA `?page=package-...` pada `index.html`.
- Jangan memindahkan file HTML entrypoint dari root tanpa rencana redirect, canonical, sitemap, internal-link, dan regresi deployment.
- Keberadaan data sumber bukan bukti harga, itinerary, operator, tiket, atau kesiapan operasional telah disetujui untuk transaksi.