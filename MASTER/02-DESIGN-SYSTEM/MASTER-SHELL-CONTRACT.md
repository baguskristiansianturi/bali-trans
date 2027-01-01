# Master Shell Contract — Bali Trans

**Status:** ATURAN IMPLEMENTASI BERSAMA — BERLAKU UNTUK HALAMAN PUBLIK YANG MEMAKAI GLOBAL SHELL  
**Acuan visual:** Homepage Bali Trans  
**Sumber implementasi CSS:** `assets/css/global-shell.css`  
**Sumber markup dan perilaku navbar/footer:** `assets/js/global-shell.js`  
**Entry point homepage:** `index.html` dan `assets/js/views/home.js`

Dokumen ini menetapkan satu kontrak untuk empat fondasi lintas halaman: navbar, hero, footer, dan lebar container. Tujuannya bukan membuat ulang desain homepage, melainkan menjadikan homepage sumber acuan yang dipakai langsung oleh halaman lain.

## 1. Prinsip sumber tunggal

1. Navbar dan footer dirakit oleh `assets/js/global-shell.js`; tidak boleh dibuat ulang di HTML atau JavaScript khusus halaman.
2. Seluruh geometri navbar, hero, footer, dan container diatur oleh `assets/css/global-shell.css`.
3. Hero homepage dan hero halaman mandiri memakai selector master yang sama: `.bt-hero`, `.bt-hero-bg`, `.bt-hero-copy`, dan `.bt-hero-content`.
4. Halaman boleh memiliki isi hero yang berbeda—breadcrumb, label, judul, deskripsi, CTA, atau kredit foto—tetapi tidak boleh membuat ulang tinggi, lebar, alignment, padding, overlay, atau breakpoint hero.
5. CSS halaman hanya boleh mengatur elemen konten khusus di dalam hero, misalnya tampilan CTA atau breadcrumb. CSS halaman tidak boleh menargetkan geometri selector master.
6. JavaScript halaman tidak boleh mengukur atau mengubah ukuran/posisi komponen master. Perilaku header/search tetap berada di shared shell.

## 2. Master lebar container

Satu sistem ukuran dipakai bersama oleh:

- `.bt-shell` — isi navbar dan panel mega menu;
- `.bt-wrap` — isi hero dan section yang memakai wrapper master;
- `.bt-footer-inner` — isi footer;
- `.bt-mega-menu-inner` — isi mega menu.

| Token | Nilai | Fungsi |
|---|---:|---|
| `--bt-shell-max-width` | 1180px | Lebar maksimum konten |
| `--bt-shell-gutter` desktop | 26px | Ruang minimum sisi kiri/kanan |
| `--bt-shell-gutter` mobile (≤760px) | 12px | Ruang sisi kiri/kanan mobile |

Rumus container:

`width: min(1180px, calc(100% - 2 × gutter))`

Container selalu berada di tengah melalui `margin-inline: auto`. Batas kiri dan kanan navbar, isi hero, mega menu, dan footer harus sejajar. Jangan menambahkan `margin-left`, transform, padding kompensasi, atau width khusus pada salah satu halaman untuk menggeser isi.

## 3. Master navbar

### Desktop

- Baris utama: 55px.
- Navigasi kategori kedua: 40px.
- Tinggi total: 95px.
- Urutan, logo, kontrol bahasa/mata uang, utilitas, pencarian inline, mega menu, dan perilaku scroll mengikuti implementasi homepage.
- Search yang muncul ketika halaman di-scroll tetap menggunakan satu field di secondary navigation; jangan membuat search bar duplikat di baris utama.

### Mobile

- Hanya baris utama yang tampil: 55px.
- Secondary navigation disembunyikan.
- Hamburger membuka panel mobile yang sama.
- Tidak boleh ada navbar kedua atau menu desktop yang menggantung di bawah header.

Navbar tidak boleh diberi markup, event listener, atau CSS duplikat di halaman mandiri. Halaman yang termasuk pengecualian checkout tetap mengikuti daftar pengecualian di `MASTER/00-SYSTEM-MAP.md`.

## 4. Master hero

### Kerangka

- Bidang/background hero memenuhi lebar parent halaman: `width: 100%`; bukan `100vw` dengan negative margin.
- Background image menutup seluruh bidang hero dengan `object-fit: cover`.
- Overlay, posisi background, tinggi, dan breakpoint berasal dari `global-shell.css`.
- Isi hero berada di dalam `.bt-wrap.bt-hero-copy`. Elemen ini harus tetap menjadi container 1180px yang terpusat.
- `.bt-hero-content` adalah kolom isi di dalam container; tidak boleh dipusatkan sendiri atau diberi offset horizontal.

### Proporsi konten

- Desktop: lebar isi 70% dari container, rata kiri.
- Mobile: lebar isi 100% dari container, rata kiri.
- Isi selalu dimulai tepat pada batas kiri container master yang sama dengan navbar dan footer.
- Tinggi dan padding hero mengikuti computed style homepage, bukan nilai yang ditebak atau disalin sebagian ke stylesheet halaman.

### Variasi konten yang diperbolehkan

Breadcrumb, eyebrow/label, H1, deskripsi, CTA, dan kredit gambar boleh berbeda sesuai halaman. Elemen-elemen tersebut harus ditempatkan di dalam `.bt-hero-content`. Jumlah CTA atau ada/tidaknya breadcrumb tidak boleh menyebabkan container bergeser dari garis master.

### Larangan

- Jangan gunakan `.dolphin-hero` atau selector hero legacy sebagai pembungkus hero master.
- Jangan membuat aturan `.bt-hero`, `.bt-hero-bg`, `.bt-hero-copy`, atau `.bt-hero-content` di CSS halaman.
- Jangan mengubah `.bt-hero-copy` menjadi `width:100%; max-width:none; margin:0`; itu menghilangkan container terpusat dan membuat isi bergeser ke tepi viewport.
- Jangan gunakan `100vw` + negative margin untuk full bleed; pola itu rawan perbedaan scrollbar dan containing block.
- Jangan membuat hero versi JavaScript/CSS baru untuk setiap halaman.

## 5. Master footer

- Markup dan isi footer berasal dari `global-shell.js`.
- Gaya, grid, ukuran, breakpoint, dan responsivitas berasal dari `global-shell.css`.
- Isi footer memakai lebar container yang sama: maksimum 1180px, gutter desktop 26px, mobile 12px.
- Halaman tidak boleh membuat footer lokal atau mengubah footer bersama untuk memperbaiki konten tengah halaman.
- Checkout dan halaman yang secara eksplisit dikecualikan tetap tidak menerima footer.

## 6. Komposisi halaman

Pola halaman publik:

`[MASTER NAVBAR] + [PAGE CONTENT / OPTIONAL MASTER HERO] + [MASTER FOOTER]`

Untuk halaman yang memiliki hero:

`<section class="bt-hero"> + <div class="bt-wrap bt-hero-copy"> + <div class="bt-hero-content">...`

Halaman hanya menyediakan konten di dalam `.bt-hero-content`; semua geometri berasal dari master.

## 7. Checklist sebelum halaman dianggap memakai master

- [ ] Memuat `global-shell.css` dan `global-shell.js` dari sumber bersama.
- [ ] Tidak memiliki markup navbar/footer duplikat.
- [ ] Tidak memiliki aturan CSS lokal untuk geometri navbar, hero, footer, atau container.
- [ ] Hero background full-width dan inner content sejajar dengan container navbar/footer.
- [ ] Hero desktop memakai content width 70%; mobile 100%; keduanya rata kiri.
- [ ] Header desktop 55px + 40px; mobile hanya 55px.
- [ ] Footer memakai container 1180px dan gutter responsif yang sama.
- [ ] Diuji pada 320, 390, 768, dan 1280px.
- [ ] Browser regression memastikan tidak ada overflow, pergeseran horizontal, duplikasi header/footer, atau perubahan perilaku navbar/search.
- [ ] Setelah deployment, URL publik yang terdampak diperiksa. Status deployment sukses saja tidak dianggap sebagai pemeriksaan visual.

## 8. Temuan akar masalah Bedugul — 31 Desember 2026

Audit lanjutan menemukan dua sumber pergeseran yang berbeda. Pertama, selector `.bt-hero > .bt-hero-copy` pernah menetapkan `width:100%`, `max-width:none`, dan `margin:0`, sehingga membatalkan batas dan centering `.bt-wrap`. Selector tersebut dihapus. Kedua, halaman Bedugul memberi kelas `.bedugul-hero-photo-credit` pada kredit foto, tetapi stylesheet sebelumnya menargetkan `.dolphin-hero-photo-credit`. Karena aturan `position:absolute` tidak pernah cocok, kredit foto tetap menjadi flex item langsung di dalam hero dan menyusutkan `.bt-hero-copy`; pada viewport 320px lebar wrapper turun menjadi 285px dan mulai di x=0.

Perbaikan lengkap: hero background memakai `width:100%` tanpa negative margin; `.bt-hero-copy` tetap container `.bt-wrap` terpusat; selector kredit foto diperbaiki agar elemen benar-benar `position:absolute` dan tidak ikut alur flex. Tes memeriksa lebar/posisi wrapper, garis container, dan posisi absolut kredit foto.

Regression `scripts/bedugul-hero-smoke.mjs` memeriksa garis kiri/kanan hero content terhadap container navbar dan footer pada homepage dan Bedugul, selain membandingkan tinggi dan computed style hero.

## 9. Perluasan penerapan

Master ini adalah sumber dasar untuk halaman yang sudah ada maupun halaman baru. Penerapan ke seluruh halaman dilakukan melalui pemanggilan shared shell dan selector master, bukan dengan membuat CSS/JS baru per halaman. Daftar halaman yang dikecualikan atau belum dimigrasikan wajib dicatat di `MASTER/00-SYSTEM-MAP.md` dan diperbarui setelah audit.


## 10. Koreksi konteks sticky Bedugul — 31 Desember 2026

Audit setelah laporan bahwa navbar Bedugul tidak menempel saat scroll menemukan `overflow-x:hidden` pada `html, body.bt-bedugul-page` di stylesheet halaman. Aturan ini mengubah konteks overflow root dan mengganggu perilaku sticky header. Diganti menjadi `overflow-x:clip`, yang tetap memotong overflow horizontal tanpa membuat scroll container baru. Regression sekarang benar-benar menggulir homepage dan Bedugul, lalu memastikan header tetap berada di posisi atas viewport; pemeriksaan `position:sticky` saja tidak lagi dianggap cukup.


### Compact customer-service variation

The following six routes use the shared navbar/footer and the same .bt-hero / .bt-hero-bg / .bt-wrap.bt-hero-copy / .bt-hero-content structure: Help, Contact, Member Area, Order Confirmation, Terms, and Privacy. Their named modifier .bt-customer-hero is defined centrally in assets/css/global-shell.css (not in page CSS). It keeps the 1180px master container and exact navbar/footer alignment, desktop content width 70%, mobile content width 100%, and left alignment. Unlike the full homepage hero, this compact variant uses content-led height: the content column has no forced minimum height; bottom spacing is 70px desktop and 52px mobile. Breadcrumb, eyebrow, title, and description remain inside .bt-hero-content. Member Area loads the same global shell assets from the public site and sets bt-public-site-url so its shared navigation links return to the canonical Bali Trans website rather than the API host.
