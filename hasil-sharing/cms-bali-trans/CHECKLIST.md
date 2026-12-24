# Checklist Pembangunan CMS Bali Trans

Dokumen kerja ini adalah checklist kanonis. Status awal dicatat sesuai bukti pada 24 Desember 2026. Jangan mengubah status menjadi selesai hanya karena rencana atau kode sudah dibuat; wajib ada bukti pengujian.

**Legenda:** `[ ]` belum dikerjakan · `[~]` sedang dikerjakan · `[x]` selesai dan diverifikasi · `[!]` terhambat/menunggu keputusan.

## Status awal

- [x] Hasil sharing dan keputusan dasar proyek didokumentasikan di folder ini.
- [x] Repository Bali Trans dan arsitektur statis yang ada telah ditinjau untuk perencanaan.
- [x] Desain Bedugul Bali Tour ditetapkan oleh Mas Bagus sebagai master template keluarga Bali One Day Tour.
- [x] Fondasi backend Go + PostgreSQL schema + container sudah dibuat; API operasional masih menunggu integrasi dashboard dan server aktif.
- [!] UI admin/ yang ada masih localStorage dan belum terhubung ke API; jangan gunakan untuk data operasional permanen.
- [ ] CMS blog belum dibangun.
- [ ] CMS produk/tour belum dibangun.
- [x] Kontrak dan implementasi penyimpanan PostgreSQL sudah disiapkan; database belum diprovisikan atau dijalankan pada server.
- [ ] Belum ada migrasi PostgreSQL atau deployment backend produksi.

## Tahap 0 — Tata kelola proyek dan audit (mulai dari sini)

- [x] Buat folder hasil sharing proyek CMS.
- [x] Catat tujuan: CMS operasional sebelum server berbayar, siap migrasi saat dana tersedia.
- [x] Catat keputusan Go, rencana PostgreSQL, Hostinger, dan larangan Supabase.
- [x] Catat master desain Bedugul untuk One Day Tour.
- [ ] Audit struktur lengkap repository dan dependensi frontend yang akan dihubungkan.
- [ ] Audit semua sumber data yang ada: `assets/js/data.js`, `content/bali-master-data.json`, data blog, dan data tour; petakan konsumen masing-masing.
- [ ] Audit route/URL saat ini, sitemap, canonical, SEO, dan strategi preview.
- [ ] Audit template blog yang ada dan tetapkan master blog setelah persetujuan Mas Bagus.
- [ ] Buat peta data konten dan kontrak API sebelum coding backend.
- [x] Susun kontrak Media Library: model media, alur upload, API target, storage adapter, varian gambar, keamanan, dan kriteria penerimaan (spesifikasi; belum implementasi).

## Tahap 1 — Desain arsitektur dan kontrak data

- [ ] Tentukan struktur monorepo/folder backend tanpa memindahkan file frontend publik secara gegabah.
- [ ] Tetapkan versi Go dan struktur package (config, server, handler, service, repository, model, middleware).
- [ ] Definisikan model dan schema validasi untuk artikel, kategori/label, tour product, price option, itinerary stop, inclusion/exclusion, fasilitas, FAQ, media, SEO, dan status publikasi.
- [x] Rancang kontrak konseptual Media: ID stabil, storage key, metadata, alt/caption/credit, dimensi, varian, status, relasi konten, dan audit actor (lihat MEDIA-LIBRARY-CONTRACT.md).
- [ ] Turunkan kontrak media konseptual menjadi schema Go dan migration database.
- [ ] Definisikan status workflow: draft, review, published, archived (sesuaikan kebutuhan).
- [ ] Tetapkan aturan slug unik, URL, tanggal, timezone, bahasa, mata uang, dan format harga.
- [ ] Definisikan kontrak REST API dan format error yang konsisten.
- [ ] Definisikan repository interface agar penyimpanan development dapat diganti PostgreSQL tanpa mengubah handler/dashboard.
- [ ] Tetapkan pemisahan konten privat/draft dari data publik.
- [ ] Tentukan cara frontend statis memperoleh konten: API runtime atau static build/export. Putuskan berdasarkan SEO, hosting, dan kebutuhan GitHub Pages.
- [ ] Buat threat model dan baseline keamanan sebelum dashboard menerima konten nyata.

## Tahap 2 — Lingkungan pengembangan tanpa server berbayar

- [ ] Evaluasi lingkungan cloud development yang bisa diakses melalui browser HP (termasuk Codespaces dan batas kuotanya).
- [ ] Pastikan cara membuka dashboard dari HP dan cara menjalankan Go server/port forwarding.
- [ ] Rancang penyimpanan persisten untuk konten dan media yang tidak hilang ketika environment berhenti/dihapus.
- [ ] Sediakan backup/ekspor berkala dan prosedur restore yang sudah diuji.
- [ ] Pisahkan konfigurasi development, test, dan production; rahasia hanya melalui secret manager/environment variables.
- [ ] Siapkan README instruksi menjalankan, menghentikan, dan memulihkan environment.
- [ ] Verifikasi bahwa data tetap ada setelah environment dihentikan dan dijalankan kembali.

## Tahap 3 — Backend Golang

- [ ] Buat Go module dan server HTTP dasar.
- [ ] Tambahkan konfigurasi environment dan graceful shutdown.
- [ ] Implementasikan health/readiness endpoint.
- [ ] Implementasikan model, validasi, service layer, dan repository interface.
- [ ] Implementasikan penyimpanan development yang persisten dan aman; JSON hanya jika strategi locking/backup/konkurensi sesuai untuk lingkupnya.
- [ ] Implementasikan API CRUD artikel dan kategori/label.
- [ ] Implementasikan API CRUD produk tour dan relasi data paket.
- [ ] Implementasikan draft/review/publish/unpublish.
- [ ] Implementasikan pencarian, filter, pagination, dan sorting.
- [ ] Implementasikan validasi slug unik dan pencegahan duplikasi.
- [ ] Implementasikan error handling, logging, audit trail, dan backup/export.
- [ ] Tulis unit test dan integration test untuk seluruh endpoint.
- [ ] Uji data invalid, duplikat, akses tanpa login, dan kegagalan penyimpanan.

## Tahap 4 — Dashboard admin mobile-first

- [ ] Buat halaman login dan logout.
- [ ] Implementasikan autentikasi sesi aman dan otorisasi server-side.
- [ ] Buat dashboard ringkasan.
- [ ] Buat navigasi admin yang nyaman pada layar HP.
- [ ] Buat daftar artikel dengan pencarian, filter status, dan pagination.
- [ ] Buat form artikel: judul, slug, ringkasan, isi, gambar, alt text, kategori, label, author, tanggal, internal link, SEO.
- [ ] Buat editor konten yang aman dan nyaman di HP.
- [ ] Buat daftar produk wisata dengan pencarian dan filter.
- [ ] Buat form produk: nama, slug, jenis/kategori, ringkasan, deskripsi, hero, galeri, harga, itinerary, inclusions/exclusions, fasilitas, FAQ, SEO.
- [ ] Buat pengelolaan media dan upload foto dengan validasi.
- [ ] Implementasikan media picker untuk hero, galeri, itinerary, kartu paket, dan cover artikel berdasarkan media ID.
- [ ] Buat indikator tersimpan, validasi form, pesan error, dan pencegahan kehilangan input.
- [ ] Uji dashboard pada lebar 360px dan perangkat Android yang tersedia.

## Tahap 5 — Workflow editorial dan media

- [ ] Implementasikan autosave atau penyimpanan draft yang aman.
- [ ] Implementasikan preview privat/noindex sebelum publikasi.
- [ ] Implementasikan review dan persetujuan publikasi.
- [ ] Implementasikan riwayat perubahan dan rollback.
- [ ] Implementasikan media library dengan alt text, caption, credit, focal point, dimensi, status proses, dan metadata.
- [ ] Implementasikan pipeline validasi file, penghapusan EXIF GPS, pemrosesan varian WebP/AVIF/fallback, serta dimensi intrinsik.
- [ ] Implementasikan MediaStorage adapter agar development dan produksi dapat berganti tanpa mengubah media ID.
- [ ] Implementasikan media resolver/manifest dan renderer responsif (srcset, sizes, loading priority, fallback) pada template yang dipilih.
- [ ] Pastikan file media tidak tersimpan hanya pada filesystem sementara.
- [ ] Uji upload file besar, format tidak didukung, nama file aneh, dan akses tanpa izin.
- [ ] Uji ekspor dan restore konten beserta referensi media.

## Tahap 6 — Master template dan integrasi frontend

- [ ] Audit kode Bedugul Tour dan dependensinya: HTML, CSS, JS, data, gambar, komponen, dan breakpoint.
- [ ] Dokumentasikan kontrak field data yang dibutuhkan master Bali One Day Tour.
- [ ] Pisahkan data Bedugul dari markup/layout tanpa mengubah desain yang disetujui.
- [ ] Buat renderer/template Bali One Day Tour yang dapat menerima data paket.
- [ ] Pastikan H1/H2/H3, urutan section, kartu harga, itinerary, fasilitas, FAQ, CTA, dan desain mobile tetap dikendalikan kode.
- [ ] Buat fixture paket kedua (misalnya Ubud) untuk membuktikan template reusable tanpa mendesain ulang.
- [ ] Uji Bedugul dan paket fixture berdampingan pada mobile dan desktop.
- [ ] Pastikan konten kosong/opsional memiliki fallback yang rapi dan tidak merusak layout.
- [ ] Pertahankan URL lama dan buat strategi route/slug baru yang diuji.
- [ ] Integrasikan data published ke frontend melalui API atau static build/export yang dipilih.
- [ ] Uji SEO: satu H1, heading hierarchy, title/description, canonical, Open Graph, schema, sitemap, internal links, dan crawlability.
- [ ] Catat master template dan status persetujuannya di `TEMPLATE-REGISTRY.md`.

## Tahap 7 — CMS Blog dan template artikel

- [ ] Audit renderer blog dan desain artikel yang ada.
- [ ] Presentasikan template blog untuk persetujuan Mas Bagus sebelum dikunci.
- [ ] Definisikan schema artikel dan taxonomy.
- [ ] Buat renderer artikel terpisah dari template destination place detail.
- [ ] Hubungkan artikel published ke katalog blog dan navigasi terkait.
- [ ] Implementasikan draft, preview, review, publish, update, dan archive.
- [ ] Implementasikan SEO, internal links, image alt text, author, tanggal, dan sumber/fact-check notes.
- [ ] Uji satu artikel contoh dari dashboard sampai tampil di frontend.
- [ ] Pastikan preview/draft tidak terindeks.

## Tahap 8 — CMS produk wisata lainnya

- [ ] Perluas model dari One Day Tour ke paket multi-day (3–10 malam) tanpa merusak master One Day Tour.
- [ ] Rancang tipe produk untuk sewa mobil, private tour, watersport, transfer, dan layanan lain sesuai kebutuhan.
- [ ] Gunakan template keluarga masing-masing; jangan memaksakan satu layout untuk semua jenis produk.
- [ ] Buat field konfigurasi yang aman dan terstruktur, bukan page builder bebas.
- [ ] Uji pembuatan produk baru hanya dari dashboard tanpa membuat file HTML/CSS baru.
- [ ] Pastikan katalog dan halaman detail menggunakan data produk yang sama dan konsisten.

## Tahap 9 — Pengujian, keamanan, dan kesiapan operasional

- [ ] Unit, integration, browser, responsive, accessibility, link, SEO, dan regression test lulus.
- [ ] Uji seluruh alur create/edit/delete/archive/draft/review/publish/unpublish.
- [ ] Uji role/permission dan akses lintas akun.
- [ ] Uji XSS, CSRF, injection, upload abuse, rate limiting, session expiry, dan secret leakage.
- [ ] Uji backup, restore, ekspor, impor, dan pemulihan setelah environment dihapus.
- [ ] Uji tampilan dari HP Android dan desktop.
- [ ] Buat SOP penulisan artikel dan pembuatan paket dari dashboard.
- [ ] Buat SOP pembaruan template melalui coding dan regression test.
- [ ] Buat panduan operasional untuk admin non-developer.
- [ ] Buat daftar seluruh variabel konfigurasi dan secret untuk produksi.

## Tahap 10 — Migrasi produksi saat dana tersedia

- [ ] Siapkan server Hostinger dan domain/subdomain.
- [ ] Siapkan PostgreSQL dan user/permission database minimum.
- [ ] Siapkan penyimpanan media persisten dan backup.
- [ ] Migrasikan schema dan data development yang disetujui.
- [ ] Migrasikan file media dan verifikasi jumlah/checksum.
- [ ] Konfigurasikan HTTPS, DNS, CORS, session cookie, environment variables, firewall, dan logging.
- [ ] Deploy backend Go dan dashboard.
- [ ] Jalankan migration test, smoke test, dan security check.
- [ ] Uji seluruh konten/URL, redirect, canonical, sitemap, robots, dan noindex policy.
- [ ] Uji backup produksi dan prosedur rollback.
- [ ] Lakukan cutover setelah persetujuan Mas Bagus.
- [ ] Verifikasi halaman live dari browser/HP; baru nyatakan launch selesai setelah hasil nyata diperiksa.

## Tahap 11 — Operasional setelah launching

- [ ] Pantau health, error, log, backup, kapasitas disk, database, dan sertifikat TLS.
- [ ] Buat jadwal backup dan uji restore berkala.
- [ ] Catat perubahan template dan versi aplikasi.
- [ ] Jalankan pemeriksaan link, SEO, media, dan konten usang.
- [ ] Buat laporan status berkala dan backlog pengembangan.

## Catatan progres

### 24 Desember 2026
- Folder hasil sharing dan dokumen acuan dibuat.
- Checklist awal disusun.
- Keputusan desain Bedugul sebagai master Bali One Day Tour dicatat.
- Implementasi backend/CMS belum dimulai. Langkah berikutnya: selesaikan audit repository, data sources, routes, dan template; kemudian tetapkan kontrak data/API sebelum coding.

## Aturan update checklist

Setiap kali pekerjaan dilakukan:
1. Periksa kondisi repository terkini.
2. Ubah `[ ]` menjadi `[~]` hanya ketika benar-benar mulai dikerjakan.
3. Ubah menjadi `[x]` hanya setelah pengujian dan bukti dicatat.
4. Catat commit SHA, workflow/test, URL preview bila ada, dan masalah yang belum selesai.
5. Jangan menghapus item gagal/tertunda; beri catatan dan langkah penyelesaian.


## Tahap Pra-CMS — Penyempurnaan struktur SEO master Bedugul

Prinsip: selesaikan fondasi struktur SEO Bedugul tanpa mengubah desain visual atau copy yang terlihat. Lihat `BEDUGUL-SEO-AUDIT.md` untuk temuan dan standar.

- [x] Audit awal H1/H2/H3/H4 dari source HTML; satu H1 dan hierarki section telah dipetakan.
- [x] Audit metadata title, description, canonical, Open Graph, dan structured data.
- [x] Tambahkan robots directive, Open Graph URL/locale/image/alt, dan Twitter large-image metadata.
- [x] Tambahkan image ke TouristTrip JSON-LD dan BreadcrumbList JSON-LD sesuai breadcrumb yang terlihat.
- [x] Catat kondisi atribut alt pada gambar konten dan gambar background CSS.
- [ ] Periksa visual semua foto dan pastikan alt benar-benar sesuai isi foto.
- [ ] Pilih foto final Bedugul; hindari foto generik/tidak relevan.
- [ ] Pindahkan foto final ke media Bali Trans dengan nama file deskriptif.
- [ ] Tambahkan dimensi intrinsik gambar dan optimasi ukuran/format/loading tanpa mengubah desain.
- [ ] Validasi JSON-LD dan metadata dari URL yang bisa diakses.
- [ ] Uji crawlability, canonical, sitemap, internal links, dan indexability.
- [ ] Regression test tampilan mobile/desktop untuk memastikan tidak ada perubahan desain.
- [ ] Setelah semua item selesai, tetapkan struktur SEO Bedugul sebagai kontrak SEO master untuk Bali One Day Tour.

### Catatan progres — 24 Desember 2026
- Commit metadata HTML: `bf5cf11245ba6f912c761d6e6bdbb0458bc64a0f`.
- Audit rinci: `BEDUGUL-SEO-AUDIT.md`.
- Belum dinyatakan final: foto aktual belum diverifikasi visual, filename foto masih berasal dari URL Unsplash, dan validasi live/browser/Search Console belum dilakukan.
- Desain dan copy terlihat tidak diubah; hanya metadata SEO dan JSON-LD di head yang ditambahkan.


## Koreksi ruang lingkup — dukungan gambar dari CMS

Pada 24 Desember 2026, Mas Bagus menegaskan bahwa kebutuhan utama bukan memeriksa foto produk yang sekarang bersumber dari URL eksternal. Yang diminta adalah memastikan kerangka frontend, backend Go, dan dashboard admin mendukung gambar dinamis yang diunggah dari CMS. Karena itu `MEDIA-LIBRARY-CONTRACT.md` menjadi acuan. Tidak ada foto/URL/markup/CSS halaman Bedugul yang diubah. Spesifikasi media telah dibuat, tetapi implementasi upload, storage, media picker, image processing, dan renderer masih belum selesai.


## Progres implementasi — 24 Desember 2026

### GitHub Pages Admin Workspace (tahap UI sementara)
- [x] Mengganti prototipe admin lama yang memakai Supabase dengan UI statis tanpa dependensi Supabase.
- [x] Membuat ringkasan, navigasi, daftar paket, dan editor paket wisata.
- [x] Menambahkan field dasar paket, template, kategori, harga, itinerary berbasis waktu perkiraan, inclusions/exclusions, fasilitas, FAQ, dan SEO.
- [x] Menambahkan simpan/edit/hapus draft lokal melalui browser `localStorage`.
- [x] Menambahkan ekspor dan impor backup JSON.
- [x] Menambahkan meta `noindex,nofollow` dan keterangan jelas bahwa ini mode pengembangan.
- [x] Memperbarui service worker cache agar perubahan UI tidak tertahan cache versi lama.
- [ ] Uji JavaScript, alur form, ekspor/impor, dan tampilan pada browser nyata.
- [ ] Verifikasi URL GitHub Pages live dan tampilan HP setelah workflow selesai.
- [ ] Tambahkan screenshot/hasil uji visual setelah tersedia.

**Commit implementasi UI (perubahan berurutan):**
- `7a8a1e0416f3a98ab278af546748f9f55d7e6edd` — admin HTML.
- `2d6334a97fcffd244e0accb8ae975c349cbaace0` — admin CSS.
- `f77f019595625ca39e25e30588c89d20141db2c5` — admin JavaScript tanpa Supabase.
- `7cc0bc6c9e309ccaa0541f9b32669cf24ecd43fb` — service worker cache.
- `20275fba37bfc7744c8a63e3a7cc903d7ffcea70` — perbaikan navigasi editor dan penyimpanan saat impor/hapus draft.

**Batasan:** ini UI/workflow prototipe. Data disimpan lokal pada browser yang sama dan tidak tersinkron, tidak ada login aman, backend/API Go, database bersama, upload media permanen, atau publish ke frontend publik. Tidak menandai dashboard CMS maupun media upload sebagai selesai.

### Catatan arsitektur sementara
GitHub Pages dipakai hanya untuk menayangkan file frontend. Jangan menganggap localStorage sebagai database CMS atau penyimpanan backup tunggal. Ekspor JSON secara berkala adalah mekanisme pemindahan draft sementara, bukan backup otomatis. Implementasi berikutnya harus menyediakan backend Go dan storage persisten yang aman, kemudian menghubungkan dashboard melalui API tanpa mengubah master desain Bedugul.

## Koreksi workspace — paket contoh Bedugul (24 Desember 2026)

Mas Bagus menetapkan bahwa workspace tidak boleh terbuka dengan daftar paket kosong. **Bedugul Tour Bali harus menjadi satu-satunya paket contoh awal** agar alur edit dapat diuji sebelum membuat paket lain.

- [x] Tambahkan seed Bedugul Tour Bali otomatis saat workspace dibuka jika fixture belum ada di browser.
- [x] Isi fixture dari halaman master `bedugul-tour.html`: identitas paket, ringkasan/deskripsi, foto + alt, harga, itinerary waktu perkiraan, fasilitas, FAQ, dan SEO.
- [x] Sediakan dua opsi harga sesuai master: Paket Reguler Rp700.000 per mobil dan Paket All Inclusive Rp490.000 per orang.
- [x] Tambahkan field termasuk/tidak termasuk pada masing-masing opsi harga agar perbedaan kedua paket tidak tercampur.
- [x] Perbaiki pemuatan kembali field list/FAQ saat membuka editor agar data contoh dapat diedit dan disimpan tanpa berubah menjadi teks `[object Object]`.
- [ ] Uji alur pertama kali pada browser bersih: Bedugul muncul satu kali sebagai satu-satunya paket.
- [ ] Uji edit seluruh field, simpan, refresh, lalu pastikan perubahan tetap ada.
- [ ] Uji bahwa pembukaan ulang tidak menimpa perubahan Bedugul dan tidak menghapus draft lain.
- [ ] Uji ekspor/impor backup setelah perubahan.
- [ ] Verifikasi tampilan live dari HP Android.

**Implementasi kode:** `admin/admin.js`, commit `5ed935577efb3efe1d5428c241cc88812bdae711` (seed fixture), dilanjutkan commit `693bf4f261800833db3700dbd145c8ed74805685` (field inklusi/eksklusi per harga dan pemuatan ulang field editor). Panduan diperbarui pada commit `f9b1f01df32a77017dd318544e060061a3068807`.

**Catatan data:** harga dan isi paket disalin sebagai data latihan dari halaman Bedugul yang saat ini ada di repository; verifikasi komersial tetap diperlukan sebelum dipakai untuk penawaran publik. Seed tidak menimpa fixture yang sudah tersimpan. Penyimpanan tetap lokal di browser dan belum menjadi CMS server.
### Deployment paket contoh Bedugul — 24 Desember 2026

- [x] GitHub Pages deployment workflow untuk commit `e4add33e244c93141fcc8ad0bc86b870c58fd60c` berstatus **success** (run `51556528781`).
- [x] Pemeriksaan JavaScript syntax, route/content references, dan shared shell/footer regression pada validation run `51556528733` telah lulus.
- [~] Mobile browser smoke test dan pemeriksaan seluruh HTML assets/CSS references pada run `51556528733` masih berjalan saat catatan ini dibuat; belum ditandai selesai.
- [!] SEO Monitor run `51556528826` gagal pada strict audit: 68 halaman diperiksa, ditemukan 7 error dan 35 warning. Temuan termasuk referensi internal/base path dan gambar artikel Pantai Kuta; perlu ditriase sebagai pekerjaan SEO/site-wide terpisah, bukan disembunyikan dari checklist.
- [ ] Setelah validation selesai, catat hasil akhir semua step dan lakukan pemeriksaan visual live dari HP.

**URL workspace:** https://baguskristiansianturi.github.io/bali-trans/admin/ . Deployment workflow sukses tidak menggantikan pemeriksaan tampilan nyata di browser.
### Hasil akhir automated checks untuk commit `e4add33e244c93141fcc8ad0bc86b870c58fd60c`

- [x] Mobile browser smoke tests pada workflow validation lulus.
- [x] JavaScript syntax, route/content references, dan shared shell/footer regression lulus.
- [!] Job validation keseluruhan berstatus failure hanya pada pemeriksaan HTML/CSS lintas repository. Temuan yang dicatat runner: private pre-launch brand references pada file dokumentasi/sharing publik; puluhan halaman publik tanpa noindex pada pemeriksaan yang mengharapkan mode preview; sitemap/robots preview tidak sesuai mode noindex; banyak halaman publik belum tercantum di sitemap; inline style/script masih ada pada sejumlah halaman; dan inline style attributes masih dibuat oleh `assets/js/views/detail.js`. Temuan ini perlu audit kebijakan preview-vs-public dan backlog refactor tersendiri. Jangan mengubah halaman publik menjadi noindex secara massal tanpa memastikan kebijakan launch.
- [!] SEO strict monitor gagal dengan 7 error dan 35 warning pada 68 halaman. Error termasuk link relatif keluar dari base path dan link/gambar pada artikel Pantai Kuta. Buat item terpisah pada audit SEO; bukan alasan untuk mengubah desain Bedugul.
- [ ] Belum dilakukan pemeriksaan visual manual pada HP Android. Automated Chromium mobile smoke test bukan pengganti pemeriksaan visual perangkat nyata.
- [ ] Belum ada automated test khusus yang mengisi form Bedugul, menyimpan, refresh, dan memeriksa semua field fixture. Tambahkan pengujian khusus tersebut sebelum menandai alur edit Bedugul selesai.

**Kesimpulan:** deployment GitHub Pages untuk aplikasi pada commit `e4add33e244c93141fcc8ad0bc86b870c58fd60c` berhasil (run `51556528781`). Ini memastikan workflow upload/publish selesai, bukan bukti visual manual atau lulus semua quality gates. Commit `50052b8d9bda8377ca78dd95a3beb62c8b63f388` hanya memperbarui dokumentasi checklist setelah deployment dan tidak mengubah aplikasi.

## Penyempurnaan alur edit paket Bedugul — 24 Desember 2026

- [x] Perbaiki serialisasi pilihan harga: field termasuk/tidak termasuk yang diedit dari textarea tetap disimpan sebagai array item, konsisten dengan fixture awal dan kontrak data.
- [x] Perkuat pengurutan paket terbaru agar record hasil impor tanpa `updatedAt` tidak memicu error saat dashboard dibuka.
- [x] Tambahkan browser regression test khusus Admin Workspace: seed satu paket Bedugul, muat seluruh field utama, edit nama/ringkasan/harga/termasuk, simpan, verifikasi bentuk data, refresh, buka ulang, ekspor backup, dan audit lebar mobile 360/390/430px.
- [x] Hubungkan test Admin Workspace ke workflow `validate-prototype.yml` setelah instalasi Playwright/Chromium.
- [ ] Tunggu dan verifikasi hasil CI untuk commit implementasi ini; jangan menandai alur edit terverifikasi sebelum test baru lulus.
- [ ] Verifikasi deployment Pages untuk commit final dan URL live.
- [ ] Mas Bagus tetap perlu melakukan uji visual nyata pada HP Android; automated Chromium tidak menggantikan perangkat fisik.

**Batasan tetap:** editor masih menyimpan draft pada `localStorage` browser. Backend Go, login aman, database bersama, upload media, dan sinkronisasi lintas perangkat belum tersedia. Tujuan tahap ini adalah memastikan Mas Bagus dapat menguji dan mengedit fixture Bedugul pada dashboard statis dengan data yang tersimpan di browser yang sama.

**Commit tahap ini:**
- `185b0e12a0d16ad15f51927f964b840d8d8cc140` — perbaikan serialisasi pilihan harga dan pengurutan record.
- `5bb9530a7c33783bddc54b4793ee79be5ddde09a` — browser regression test Admin Workspace.
- `cca76ed472c443e5245ef6693e516f218fb6074f` — workflow menjalankan test editor admin.

- [x] Naikkan versi cache service worker Admin Workspace ke `bali-trans-admin-shell-v3` agar browser HP tidak terus memakai `admin.js` lama setelah pembaruan.
- [ ] Validasi ulang pada workflow yang berjalan untuk commit `ed65430abd98a56fbc83037b4ad2fe1c93427e3a`; deployment final harus memakai commit ini atau commit sesudahnya.


### Hasil verifikasi akhir alur edit Bedugul — 24 Desember 2026

- [x] Browser regression test Admin Workspace lulus pada validation run `51559890771`: Bedugul muncul satu kali pada browser bersih, seluruh field inti dimuat, nama/ringkasan/harga/termasuk diedit, disimpan, dibaca kembali dari localStorage, tetap ada setelah refresh, dapat dibuka ulang, dan backup JSON berhasil diunduh.
- [x] Bentuk data `prices[].included` dan `prices[].excluded` tetap berupa array setelah diedit; multiline input dipisah per baris.
- [x] Uji lebar Admin Workspace 360px, 390px, dan 430px lulus pada Chromium mobile.
- [x] Shared shell/footer regression lulus dan JavaScript syntax + route/content references lulus.
- [x] GitHub Pages deployment run `51559890783` berstatus **success** untuk commit `baafb8bb470f052989a4c3f16f321482fd9c7f57`.
- [!] Validation workflow keseluruhan tetap berstatus failure pada pemeriksaan HTML/CSS global, bukan pada test Admin Workspace. Temuan yang tersisa meliputi noindex/sitemap preview policy, inline style/script di beberapa halaman, serta inline style yang dihasilkan `assets/js/views/detail.js`; perlu backlog terpisah dan jangan mengubah desain Bedugul untuk mengejar pemeriksaan tersebut.
- [!] SEO Monitor pada run `51559890715` juga masih gagal pada audit site-wide; bukan bagian dari pengujian edit paket admin.
- [ ] Uji visual manual pada perangkat Android Mas Bagus masih menunggu hasil penggunaan langsung.

**Link verifikasi:**
- Deployment: https://github.com/baguskristiansianturi/bali-trans/actions/runs/51559890783
- Validation: https://github.com/baguskristiansianturi/bali-trans/actions/runs/51559890771
- Admin Workspace: https://baguskristiansianturi.github.io/bali-trans/admin/

**Status yang boleh diklaim:** Mas Bagus sudah dapat mencoba edit paket Bedugul pada Admin Workspace statis; penyimpanan teruji di browser yang sama. Ini belum CMS backend, belum sinkron antarperangkat, dan belum memublikasikan perubahan ke halaman paket publik.


## Perubahan arah — CMS production-first (24 Desember 2026)

Mas Bagus menegaskan bahwa proyek tidak boleh berhenti pada demo atau penyimpanan browser. Sistem harus dibangun langsung sebagai produk operasional dengan data permanen dan diuji melalui penggunaan nyata. Keputusan ini menggantikan target prototipe penyimpanan lokal sebagai jalur utama.

### Implementasi backend yang sudah masuk repository

- [x] Tambahkan Go module 1.23 pada backend/.
- [x] Tambahkan schema PostgreSQL untuk admin users, server sessions, tour packages, dan audit events.
- [x] Tambahkan Go HTTP API: health/readiness, login/logout, current session, CRUD paket admin, serta read-only paket publik berstatus published.
- [x] Tambahkan password hashing bcrypt, session token acak yang disimpan sebagai hash, cookie HttpOnly, validasi CSRF untuk mutasi, CORS allow-origin eksplisit, dan security headers dasar.
- [x] Tambahkan Dockerfile multi-stage dan Docker Compose dengan named PostgreSQL volume.
- [x] Container membawa folder admin/ yang ada dan Go server menyajikannya di origin yang sama.
- [x] Tambahkan CI backend: go test -race -cover, go vet, go build, dan Docker image build.
- [x] Backend CI run 51561865249 lulus seluruh langkah.

### Status integrasi dan aktivasi

- [ ] Ganti penyimpanan localStorage pada dashboard dengan API Go; tambahkan login/logout UI dan state session.
- [ ] Pastikan dashboard hanya dapat mengubah data melalui endpoint admin terautentikasi; tidak ada fallback localStorage pada mode produksi.
- [ ] Tambahkan test integrasi API dengan PostgreSQL untuk create/read/update/archive dan autentikasi/CSRF.
- [ ] Siapkan mekanisme migrasi/import data Bedugul yang tidak menggandakan record.
- [ ] Provision server dan PostgreSQL pada Hostinger setelah detail paket/akses dan biaya disetujui.
- [ ] Konfigurasi domain, HTTPS, environment secrets, firewall, backup otomatis di lokasi terpisah, dan uji restore.
- [ ] Uji dashboard dari HP: login, edit Bedugul, simpan, refresh, buka dari perangkat/browser lain, dan pastikan perubahan berasal dari database server.
- [ ] Integrasikan data published ke renderer halaman publik tanpa mengubah master desain Bedugul atau URL yang sudah ada.

### Batasan dan keputusan infrastruktur

- Belum ada server/backend atau database yang aktif; tidak ada data permanen yang bisa dipakai dari dashboard sekarang.
- Workspace Render yang diperiksa pada 24 Desember 2026 tidak memiliki service maupun PostgreSQL. Tidak ada resource berbayar yang dibuat.
- Hosting produksi tetap Hostinger sesuai keputusan Mas Bagus. Jangan memindahkan proyek ke Supabase atau membuat resource berbayar lain tanpa persetujuan.
- Dashboard GitHub Pages yang lama masih localStorage. Ia adalah artefak transisi, bukan CMS operasional dan bukan tempat menyimpan data penting.
- Belum boleh menandai CMS selesai sampai dashboard terintegrasi, database aktif, backup/restore, dan alur nyata diverifikasi.


## Integrasi dashboard Go API dan seed Bedugul — 24 Desember 2026

- [x] Tambahkan adapter admin/api-admin.js untuk login, session check, logout, fetch daftar paket, create/update, archive, filter, dan export melalui REST API.
- [x] Pertahankan dashboard GitHub Pages dalam mode preview lama; admin/config.js statis menetapkan API mode false.
- [x] Go server menyajikan admin/config.js dinamis dengan API mode true, sehingga deployment backend memakai API tanpa mengandalkan deteksi hostname.
- [x] Tambahkan login screen mobile-friendly dan logout ke dashboard mode backend.
- [x] Tambahkan Bedugul starter seed dengan status draft dan insert idempotent berdasarkan slug; seed tidak menimpa data yang sudah ada.
- [x] Gunakan PostgreSQL migration file sebagai schema yang di-embed ke binary.
- [x] Tambahkan integration test terhadap PostgreSQL service di GitHub Actions untuk migration dan seed Bedugul.
- [x] Backend CI run 51562745574 lulus JavaScript syntax, PostgreSQL integration tests, Go tests, vet, Go build, dan Docker image build.
- [x] Verifikasi final mode config terbaru pada backend CI run 51562824652: JavaScript syntax, PostgreSQL integration tests, Go tests, vet, Go build, dan Docker build semuanya lulus.

### Yang masih menghalangi penggunaan permanen

- [ ] Provision server Hostinger dan PostgreSQL pada server tersebut; belum ada resource aktif.
- [ ] Set ADMIN_USERNAME, ADMIN_PASSWORD, DATABASE_URL, ADMIN_ORIGIN, COOKIE_SECURE=true melalui environment server (jangan commit rahasia).
- [ ] Konfigurasi HTTPS, domain, reverse proxy, dan batas akses jaringan.
- [ ] Tambahkan backup PostgreSQL terjadwal di lokasi terpisah dan lakukan uji restore.
- [ ] Jalankan container di server dan verifikasi /healthz serta /readyz.
- [ ] Uji login dan CRUD dari HP terhadap database server aktif.
- [ ] Hubungkan halaman publik ke data published dengan strategi SEO/static rendering yang mempertahankan URL dan master template Bedugul.

**Catatan:** CI integration test menggunakan PostgreSQL sementara di GitHub Actions; ini membuktikan migrasi/seed dan operasi test berjalan pada PostgreSQL, bukan berarti database produksi sudah dibuat atau menyimpan data nyata.


### Bukti akhir verifikasi — 24 Desember 2026

- [x] Backend CI run 51562824652 berstatus success setelah perubahan terakhir pada Go API dan konfigurasi mode dashboard.
- [x] Job backend mencakup JavaScript syntax, PostgreSQL service initialization, migration + Bedugul seed integration test, Go race tests, vet, build, dan production Docker image build.
- [x] GitHub Pages deployment run 51562996656 berstatus success untuk update repository terbaru. Ini hanya mengirim website statis; tidak menjalankan Go API atau database.
- [ ] Workflow validasi website umum run 51562996746 masih berjalan saat pencatatan ini dibuat; jangan mengklaim semua quality gates website lulus.
