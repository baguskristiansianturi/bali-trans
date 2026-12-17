# Arsitektur dan alur Blog Bali Trans

## URL publik

| Tujuan | URL |
|---|---|
| Homepage/katalog | `/blog/` |
| Artikel | `/blog/{slug}/` |
| Artikel lama yang dipertahankan | `/blog/pantai-kuta-bali/` |

## Alur

```text
Navbar global ─┐
               ├──> /blog/ ──> pencarian / kategori ──> kartu artikel
Footer global ─┘                                      │
                                                     v
                                              /blog/{slug}/
                                                     │
                                      artikel terkait / kembali ke katalog
                                                     │
                                                     v
                                               Footer global
```

## Integrasi global

Navbar/footer bukan bagian yang dibuat ulang di modul blog. Blog memuat komponen global yang sudah tersedia. Dokumen di dalam folder blog perlu mengatur base URL root agar rute dan aset shell global tidak berubah menjadi relatif terhadap `/blog/`.

Integrasi tautan global dilakukan setelah katalog siap: tautan Blog pada header dan Blog Bali Trans pada footer diarahkan ke `/blog/`. Perubahan ini tidak boleh mengubah markup, style, atau perilaku komponen global lainnya.

## Batas dependensi

- Boleh memakai: global shell dan aset fondasi yang memang dibutuhkan untuk memuat shell.
- Tidak boleh bergantung pada: SPA router, SPA state, SPA article renderer, atau data artikel SPA.
- Seluruh tampilan isi, kategori, pencarian, kartu, dan template artikel dimiliki modul blog.
