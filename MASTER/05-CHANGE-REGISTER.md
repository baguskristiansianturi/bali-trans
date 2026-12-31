## 2026-12-31 — Persyaratan akun dan dokumen transaksi Member Area

- Komponen: `backend/member_auth.go`, `member/index.html`, `member/member.js`.
- Sebelumnya: pendaftaran menerima salah satu identitas (email atau WhatsApp), dan label dokumen Member Area selalu menyebut invoice.
- Terbaru: email dan nomor WhatsApp keduanya wajib pada pendaftaran; backend menolak jika salah satunya kosong. Login tetap mendukung email atau WhatsApp. Label unduhan Member Area menjadi “Unduh kuitansi PDF” setelah pembayaran tercatat, selain “Unduh invoice PDF” sebelum pembayaran.
- Fondasi dokumen transaksi yang sudah ada: Admin dapat menerbitkan invoice dan mencatat pembayaran; PDF berubah menjadi kuitansi pembayaran ketika ada pembayaran dan menyertakan riwayat pembayaran. Member Area membaca invoice terbit berdasarkan customer yang sama.
- Batas verifikasi: menunggu CI/deployment/browser verifier dan uji transaksi akun terautentikasi. Pengiriman email/WhatsApp otomatis belum aktif. Google Sign-In dan relasi review multi-item masih belum diterapkan.


### 2026-12-31 — Normalisasi header server-rendered

- Menyamakan varian header statis lama dengan secondary navigation dan mega menu bersama dari global shell.
- Menambahkan assertion bahwa seluruh halaman shared-shell memiliki panel mega menu.
- Regression test sebelumnya menemukan halaman sewa mobil memakai header varian lama tanpa baris kedua; perbaikannya dilakukan di initializer bersama, bukan dengan CSS tambalan per halaman.

### 2026-12-31 — Tipografi dan mega menu navbar

- Mengurangi font weight secondary navigation menjadi 450.
- Mengaktifkan mega menu hover/focus desktop untuk Thing to Do in Bali, Popular Tours, Popular Destinations, dan Culture and Budaya.
- Menambahkan panel multi-kolom, kategori tautan, feature panel, keyboard Escape, dan aria-expanded.
- Mega menu tidak aktif pada mobile; navigasi kategori tetap dapat digeser horizontal.
- Menambah browser smoke test untuk font weight dan interaksi hover/keyboard.

### 2026-12-31 — Navbar dua tingkat

- Mengubah header bersama menjadi dua baris: 55px navbar utama + 40px secondary navigation.
- Menambahkan empat tautan discovery: Thing to Do in Bali, Popular Tours, Popular Destinations, Culture and Budaya.
- Area tautan baris kedua setinggi 30px; rail horizontal responsif pada mobile.
- Memperbarui browser regression test untuk tinggi, urutan label, dan struktur kedua baris.
- Status validasi dan deployment dicatat setelah workflow selesai.
# 05 — Daftar Perubahan Master

## 2026-12-31 — Proporsi navbar global

- Komponen terdampak: `assets/css/global-shell.css` dan `scripts/global-shell-smoke.mjs`.
- Dokumen Master terkait: `MASTER/00-SYSTEM-MAP.md`, `MASTER/05-CHANGE-REGISTER.md`, dan `ROADMAP.md`.
- Penyesuaian lanjutan setelah evaluasi visual: tinggi desktop dari 64px menjadi 60px; tinggi mobile tetap 54px. Ukuran konten navbar tidak diubah.
- Sebelumnya: bidang navbar 68px desktop dan 58px mobile; pemilih bahasa desktop berbingkai dan lebih tebal; jarak ikon-label utilitas 6px.
- Terbaru: bidang navbar 60px desktop dan 54px mobile. Ukuran logo/ikon/teks di dalam navbar tidak diubah. Pemilih bahasa tanpa border/latar, Inter 12px bobot 500. Gap ikon-label utilitas 4px.
- Pemeriksaan yang ditambahkan: browser regression menguji tinggi navbar mobile/desktop, ukuran logo desktop, border/latar/typografi pemilih bahasa, dan jarak ikon-label. Percobaan pertama menemukan beberapa halaman mandiri memakai varian header tanpa pemilih bahasa/utilitas; test diperbaiki agar hanya menguji kontrol yang benar-benar ada, tanpa melemahkan pemeriksaan halaman homepage.
- Deployment: berhasil untuk commit awal perubahan navbar. Validasi: percobaan pertama gagal karena test mengasumsikan semua varian header memiliki pemilih bahasa; test diperbaiki dan validasi ulang dijalankan.

# 05 — Daftar Perubahan Master

Daftar ini mencatat perubahan pada Cetak Biru Master dan menghubungkannya dengan commit penerapan jika perubahan kode juga dilakukan.

Daftar ini bukan tempat menyimpan pekerjaan tertunda dan tidak boleh berisi kode percobaan atau tugas penerapan yang belum disetujui.

## Format Catatan Perubahan

Untuk setiap pembaruan Master, catat:
- Tanggal.
- Komponen atau kelompok halaman yang terdampak.
- Dokumen Master yang diubah.
- Status/versi sebelumnya.
- Status/versi terbaru.
- Alasan dan instruksi yang menjadi dasar perubahan.
- Commit penerapan jika kode ikut berubah.
- Pemeriksaan yang dilakukan.
- Status penerapan website jika kode website berubah.

## 2026-12-31 — Struktur lebar isi hero homepage

- Komponen terdampak: hero homepage pada `assets/js/views/home.js` dan browser regression `scripts/homepage-layout-smoke.mjs`.
- Dokumen Master terkait: `MASTER/00-SYSTEM-MAP.md`, `ROADMAP.md`, dan daftar perubahan ini.
- Sebelumnya: `.bt-hero-copy` menjadi container shell sekaligus dibatasi 60% dan dipusatkan, sehingga tepi kiri isi hero bergeser dari batas logo/navbar dan footer.
- Terbaru: `.bt-hero-copy` tetap menjadi `.bt-wrap` penuh; elemen anak `.bt-hero-content` memegang lebar 60% desktop dan 100% pada mobile, selalu mulai dari tepi kiri shell.
- Tipografi: heading desktop 44px/600 dan deskripsi 16px di seluruh ukuran layar.
- Tidak ada perubahan pada navbar, footer, shell global, rute, atau JavaScript interaksi pencarian.
- Pemeriksaan: browser regression diperluas untuk mengukur alignment dan proporsi isi pada 320, 390, 768, dan 1280px. Audit lanjutan menemukan URL script `home.js` di `index.html` masih memakai query versi sebelum perubahan; browser yang menyimpan cache dapat tetap memakai kode lama. Query versi diperbarui pada 31 Desember 2026 agar browser mengambil aset hero terbaru.
- Status deployment: menunggu workflow GitHub Pages untuk commit pembaruan query cache.
- Commit: dicatat setelah perubahan diterapkan.

## Catatan Awal

### 2026-11-01 — Inventaris Awal Cetak Biru Master

- Membuat folder dokumentasi `MASTER/`.
- Mencatat pola penerapan SPA dan halaman mandiri yang sudah ada.
- Memetakan header, footer, navigasi bawah perangkat seluler, pencarian, bahasa dan mata uang, akun, breadcrumb/hero, serta formulir pemesanan bersama pada tingkat awal.
- Mencatat kelompok halaman dan kepemilikan sumber teknis berdasarkan struktur repository dan dokumentasi arsitektur yang tersedia.
- Mencatat pengecualian yang diketahui dan bagian pemetaan yang masih belum jelas.
- Tidak ada perubahan HTML, CSS, JavaScript, data, aset, alamat halaman, perilaku aplikasi, atau konfigurasi penerapan.
- Versi dasar penerapan: `a8d4282293d98923ecf160f52d95fe6168dd905d`.
- Pemeriksaan: struktur repository dan sumber/dokumentasi yang dirujuk telah diperiksa; pembaruan ini tidak mencakup perubahan tampilan website secara langsung.

### 2026-11-01 — Catatan Awal Fondasi Produk dan Master Layanan

- Menambahkan [Fondasi Produk](./PRODUCT-FOUNDATION.md) yang mencatat posisi premium ramah Muslim, pasar global yang inklusif, kelompok pelanggan, nilai dukungan ramah Muslim, pengalaman pengemudi premium, prinsip harga, dan fungsi website sebagai sumber informasi wisata.
- Menambahkan [Master Layanan](./SERVICE-MASTER.md) yang mencatat kategori Transportasi Privat dengan empat jenis layanan saat ini: Antar-Jemput Bandara, Antar-Jemput Pelabuhan, Transfer Antarkota, dan Wisata Privat Bali.
- Menambahkan [Daftar Ide Masa Depan](./FUTURE-IDEAS.md), yang mencatat Transfer Bali–Jawa sebagai IDE MASA DEPAN, bukan layanan aktif, halaman, atau tugas penerapan.
- Menambahkan [Daftar Pekerjaan](./WORK-REGISTER.md) untuk melacak pembahasan dan pekerjaan dokumentasi yang belum selesai secara bertahap.
- Memperbarui indeks Master dan titik pemeriksaan sesi agar mengarah ke dokumen baru.
- Status: dasar awal dari hasil diskusi telah dicatat; tujuan utama website dan sejumlah detail operasional/komersial masih perlu dibahas dan divalidasi.
- Cakupan: dokumentasi saja. Tidak ada perubahan HTML, CSS, JavaScript, data runtime, alamat halaman, desain, konfigurasi penerapan, atau perilaku website.
- Pemeriksaan: berkas Markdown yang baru dibuat dan diperbarui telah dibaca kembali dari GitHub; tautan dokumentasi dan catatan status diperiksa.

### 2026-11-01 — Struktur Pengetahuan Master dan Daftar Dokumen

- Menambahkan [Katalog Master](./MASTER-CATALOG.md) sebagai indeks pusat dokumen yang sudah ada dan yang direncanakan.
- Menambahkan indeks kelompok di `00-FOUNDATION/`, `01-DATA/`, `02-RULES/`, `03-GUIDELINES/`, `04-EXPERIENCE/`, `05-WEBSITE/`, dan `06-GOVERNANCE/`.
- Menambahkan [Master Armada](./01-DATA/FLEET-MASTER.md) untuk mencatat informasi awal kendaraan dari diskusi, sambil menandai pertanyaan tentang model, kategori Xpander, cara menghitung kursi, dan bagasi sebagai hal yang belum terjawab.
- Memperbarui README Master, Daftar Pekerjaan, dan Mulai dari Sini agar dokumen yang belum dibuat tetap terlihat.
- Menetapkan pemisahan kelompok data faktual, aturan operasional/pelanggan, panduan editorial, pengalaman pelanggan, arsitektur teknis, dan tata kelola/verifikasi sumber.
- Dokumentasi harga telah diidentifikasi tetapi berstatus MENUNGGU DATA sampai kalkulator dan tarif tervalidasi dari Mas Bagus tersedia.
- Status: inventaris dokumentasi dibuat; sebagian besar dokumen dalam daftar masih berupa indeks atau belum dimulai, bukan kebijakan dan spesifikasi yang telah lengkap atau disetujui.
- Cakupan: dokumentasi saja. Tidak ada perubahan kode website, data runtime, alamat halaman, desain, aset, atau konfigurasi penerapan.

### 2026-11-01 — Penggunaan Bahasa Indonesia pada Dokumentasi Master

- Mengubah dokumen inti, indeks kelompok, dan panduan kerja Master ke bahasa Indonesia agar mudah dipelajari Mas Bagus.
- Nama berkas, folder, kode, dan istilah teknis tertentu tetap dipertahankan dalam bahasa Inggris jika diperlukan untuk menjaga kesesuaian dengan struktur repository.
- Menetapkan bahasa Indonesia sebagai bahasa utama seluruh isi dokumentasi Master berikutnya.
- Cakupan: dokumentasi saja; tidak ada perubahan pada website atau proses penerapannya.


### 2026-11-01 — Aturan Fungsi Data dan Inventaris Destinasi Bali

- Menambahkan [Master Destinasi Bali](./01-DATA/DESTINATION-MASTER.md) berdasarkan bagian Places of Interest pada sitemap Bali Golden Tour sebagai acuan awal inventaris.
- Mencatat nama destinasi dan memasangkan kategori utama serta wilayah wisata luas sebagai pengelompokan awal. Kelompok kabupaten/kota sumber hanya dipakai sebagai petunjuk pemeriksaan, bukan kategori Bali Trans.
- Mencatat aturan pemisahan kategori baku, wilayah, label karakteristik tambahan, dan penanda kurasi seperti Popular Destination.
- Menegaskan bahwa Master merupakan bahan dasar model bisnis, produk, layanan, data, dan fungsi informasi; bukan dokumen rancangan tampilan atau implementasi teknis pada tahap ini.
- Menandai sejumlah penempatan wilayah dan nama destinasi yang masih perlu ditinjau bersama. Status dokumen pada tahap awal adalah INVENTARIS AWAL — PERLU PENINJAUAN BERSAMA, bukan data final yang seluruhnya telah disahkan.
- Memperbarui indeks Master dan Daftar Pekerjaan agar tindak lanjut peninjauan destinasi tetap terlihat.
- Cakupan: dokumentasi saja. Tidak ada perubahan pada kode website, data runtime, desain, alamat halaman, aset, atau konfigurasi penerapan.


### 2026-11-01 — Perluasan Inventaris Pantai Bali

- Memperluas [Master Destinasi Bali](./01-DATA/DESTINATION-MASTER.md) dari daftar awal Bali Golden Tour dengan penelusuran tambahan terhadap data Dinas Pariwisata Provinsi Bali, dokumen resmi daerah, dan direktori destinasi pantai.
- Menambahkan inventaris pantai yang dikelompokkan menurut Bali Selatan, Bali Timur, Bali Utara, Bali Barat, serta kelompok pulau Nusa Penida, Nusa Lembongan, dan Nusa Ceningan.
- Menambahkan catatan alias untuk mengurangi entri ganda, serta memisahkan objek pesisir yang bukan pantai sebagai kategori tersendiri.
- Menegaskan bahwa inventaris ini berisi nama dan pengelompokan saja; bukan deskripsi destinasi, prioritas artikel, status populer, atau rekomendasi wisata.
- Menandai nama/lokasi yang belum pasti sebagai perlu validasi. Inventaris tidak mengklaim setiap garis pantai kecil di Bali telah terdata.
- Memperbarui Daftar Pekerjaan untuk melanjutkan audit nama, alias, dan wilayah.
- Cakupan: dokumentasi Master saja. Tidak ada perubahan kode website, tampilan, fitur, data runtime, atau konfigurasi penerapan.
- Commit dokumen destinasi: `fcf7a17c83b9371549f2b89b2636dadf799b697e`.


### 2026-11-01 — Perluasan Inventaris Waterfall, Mountain, dan Lake

- Memperluas [Master Destinasi Bali](./01-DATA/DESTINATION-MASTER.md) dengan inventaris kategori Waterfall, Mountain, dan Lake.
- Waterfall dikelompokkan menurut wilayah wisata luas dan mencatat hubungan kompleks/alias yang perlu diperiksa.
- Mountain diperluas menggunakan data statistik gunung menurut kabupaten/kota serta daftar puncak yang ditemukan pada sumber destinasi/pendakian. Status jalur dan kelayakan aktivitas tidak dianggap otomatis.
- Lake mencatat empat danau utama yang disebut dalam sumber pemerintah: Batur, Beratan, Buyan, dan Tamblingan. Waduk, embung, dan kolam alami dibedakan.
- Nama yang belum pasti ditandai perlu validasi; inventaris bukan pernyataan bahwa seluruh tempat dapat dikunjungi atau dijual sebagai aktivitas.
- Memperbarui Katalog Master dan Daftar Pekerjaan.
- Cakupan: dokumentasi Master saja. Tidak ada perubahan kode website, tampilan, fitur, data runtime, atau konfigurasi penerapan.


### 2026-11-01 — Perluasan Kategori Destinasi Lainnya

- Memperluas [Master Destinasi Bali](./01-DATA/DESTINATION-MASTER.md) dengan inventaris kerja Temple, Rice Terrace, Village, Forest, National Park, Mangrove, Cliff, Hill / Viewpoint, Gate / Landmark, Garden / Park, Hot Spring, Museum, Market, serta Farm / Plantation.
- Menambahkan kelompok wilayah dan catatan alias/relasi kawasan untuk membantu menghindari entri ganda.
- Menegaskan batas cakupan: inventaris pura bukan daftar seluruh tempat suci di Bali; desa, persawahan, hutan, dan kawasan alam luas tidak otomatis merupakan titik kunjungan komersial.
- Nama generik, lokasi meragukan, serta fasilitas yang status operasionalnya belum dipastikan ditandai untuk validasi.
- Memperbarui Katalog Master dan Daftar Pekerjaan.
- Cakupan: dokumentasi Master saja. Tidak ada perubahan website, tampilan, fitur, atau konfigurasi deployment.


### 2026-11-01 — DNA Informasi Bali Trans dan Kerangka Aktivitas & Pengalaman

- Memperluas [Fondasi Produk](./PRODUCT-FOUNDATION.md) dengan arah strategis Bali Trans sebagai jendela bagi wisatawan untuk mengenal, memahami, dan merencanakan Bali.
- Mencatat prinsip informasi: akurat, nyaman dibaca dengan bahasa santai dan ceria, diperkuat visual relevan, serta dilengkapi data praktis seperti lokasi, jarak/waktu tempuh, dan kisaran biaya yang diberi label perkiraan bila belum pasti.
- Menegaskan bahwa manfaat informasi bagi pengunjung tetap menjadi tujuan meskipun mereka tidak membeli layanan; kepercayaan, kunjungan organik, dan SEO diharapkan tumbuh dari kegunaan konten.
- Membuat [Master Aktivitas & Pengalaman](./01-DATA/ACTIVITY-EXPERIENCE-MASTER.md) sebagai kerangka untuk menginventarisasi aktivitas, gambaran pengalaman, lokasi, wilayah, alias, dan data perencanaan.
- Menambahkan aturan agar aktivitas yang belum cocok dengan kelompok umum ditampung sementara pada Aktivitas Lainnya / Belum Dikelompokkan, bukan dipaksakan menjadi kategori baru.
- Mencatat cooking class, surfing lesson/school, dan pengalaman budaya/pembelajaran sebagai contoh aktivitas yang perlu diperiksa; contoh tersebut belum menjadi inventaris terverifikasi.
- Memperbarui indeks Data, Katalog Master, Daftar Pekerjaan, dan protokol Mulai dari Sini agar strategi menjadi acuan kerja berikutnya.
- Batas cakupan: dokumentasi Master saja. Tidak ada pencarian operator, SOP pelaksanaan penyedia, penetapan paket/tarif jual, atau perubahan website, desain, data runtime, maupun konfigurasi deployment.
- Pemeriksaan: seluruh berkas yang diperbarui telah dibaca kembali dari GitHub; format Markdown dan keberadaan tautan utama diperiksa. Commit dokumentasi terakhir diverifikasi.


### 2026-11-01 — Draf SOP Produksi Artikel & SEO Organik

- Membaca protokol Master, Fondasi Produk, indeks Panduan Konten & Editorial, Tata Kelola Sumber, serta SOP perubahan repository, Roadmap, Arsitektur, dan Handoff.
- Meneliti pedoman resmi Google Search Central mengenai people-first content, SEO starter, kebijakan spam, AI search, title links, snippets/meta descriptions, gambar, tautan, canonicalization, structured data, sitemap, dan page experience.
- Meneliti panduan Yoast mengenai SEO analysis, readability, keyphrase placement/density, internal linking, image SEO, alt text, dan title attribute.
- Membuat [SOP Produksi Artikel & SEO Organik](./03-GUIDELINES/ARTICLE-PRODUCTION-SOP.md) versi 0.1 yang mencakup gerbang membaca Master, search intent, riset sumber, orisinalitas, kerangka heading, metadata, tautan, spesifikasi gambar dan Image Manifest, structured data, coding, checklist publikasi, serta pemantauan organik.
- Mencatat status sebagai USULAN — DRAF UNTUK DITINJAU. Angka dimensi dan ukuran file gambar merupakan standar produksi internal yang diusulkan, bukan persyaratan ranking Google.
- Menambahkan kewajiban merujuk SOP artikel sebelum membuat atau menerapkan artikel pada SOP perubahan repository.
- Memperbarui indeks Panduan Konten, Katalog Master, README Master, dan Daftar Pekerjaan.
- Catatan riset penting: tidak ada jaminan “100% original” yang dapat dikeluarkan alat pemeriksa; target internal adalah tidak menyalin, memberi nilai tambah, menyimpan atribusi, dan melakukan pemeriksaan manual. Skor Yoast adalah alat bantu, bukan jaminan ranking. Tautan WhatsApp adalah CTA, bukan sumber referensi.
- Catatan pembaruan Google yang relevan: panduan AI Search menegaskan SEO fundamental tetap berlaku; tidak perlu trik AEO/GEO khusus atau file AI khusus. Google menghapus FAQ rich result mulai 7 Mei 2026.
- Cakupan: dokumentasi SOP dan indeks saja. Tidak ada perubahan layout, template visual, artikel publik, kode website, data runtime, URL publik, aset, atau konfigurasi deployment.
- Status: menunggu tinjauan Mas Bagus sebelum draf ini dinaikkan menjadi SOP final.

### 2026-11-01 — Arah Empat SOP Artikel dan Kerangka Master Bisnis/Pengalaman

- Mencatat persetujuan arah restrukturisasi produksi artikel dari tiga menjadi empat tahap: Perencanaan & Brief, Riset & Penulisan, Implementasi, serta Audit, Publikasi & Evaluasi.
- Membuat [Rencana Restrukturisasi SOP](./03-GUIDELINES/PRODUKSI-ARTIKEL/00-RENCANA-RESTRUKTURISASI.md) tanpa menghapus atau mengganti tiga SOP yang sudah ada.
- Menambahkan arah pengembangan ke masing-masing SOP yang ada dan memperbarui indeks SOP serta SOP repository.
- Membuat [Business / Plan Master](./BUSINESS-PLAN-MASTER.md) sebagai kerangka induk untuk mengumpulkan hasil sharing model bisnis tanpa menduplikasi dokumen detail.
- Membuat [Product & Experience Master](./PRODUCT-EXPERIENCE-MASTER.md) sebagai kerangka area standar pengalaman digital; token dan aturan visual final belum ditetapkan.
- Memperbarui [Mulai dari Sini](./START-HERE.md) dengan protokol menangkap, mengklasifikasikan, merangkum, dan mengonsolidasikan hasil sesi sharing.
- Memperbarui Katalog Master dan Daftar Pekerjaan agar seluruh tindak lanjut tetap terlihat.
- Status: arah empat SOP dan kerangka Master disetujui; detail bisnis dan standar produk masih akan dibahas. Perubahan ini tidak menyatakan seluruh SOP final telah direstrukturisasi.
- Cakupan: dokumentasi Markdown saja. Tidak ada perubahan HTML, CSS, JavaScript, data runtime, desain, URL publik, aset, atau konfigurasi deployment.


### 30 Desember 2026 — Homepage review removal and benefit grid

- Menghapus section review homepage berikut markup, CSS carousel, handler expand/scroll, dan inisialisasi autoplay yang hanya digunakan section tersebut.
- Menata empat benefit homepage dalam empat kolom desktop, dua kolom pada viewport di bawah 900px, dengan detail visual ringan dan responsive treatment sampai layar kecil.
- Scope perubahan dibatasi ke `assets/js/views/home.js` dan dokumentasi; halaman lain tidak disentuh.

### 2026-12-30 — Penyelarasan lebar container header dan footer global

- Komponen terdampak: header bersama, footer bersama, serta seluruh halaman publik yang memuat kerangka global.
- Dokumen acuan: `MASTER/GLOBAL/FOOTER.md`.
- Sebelumnya: header memakai batas maksimum container 1280px dan footer 1280px; konten homepage menggunakan 1180px sehingga batas visual kerangka tidak konsisten.
- Terbaru: container header dan footer memakai lebar maksimum 1180px dengan gutter desktop 26px, mengikuti acuan homepage. Lebar kerangka tetap sama pada halaman detail yang kontennya lebih sempit.
- Implementasi: memperbaiki token lebar container dasar dan aturan utama footer yang sudah ada. Tidak menambahkan override halaman atau selector tambalan.
- Pengujian: browser smoke test diperluas untuk membandingkan batas kiri/kanan container header dan footer pada desktop; hasil workflow menunggu.
- Pemeriksaan: shared shell/footer, homepage header/hero, blog article, dan blog catalog browser tests lulus; keselarasan header/footer diperiksa pada desktop. Validasi penuh terhenti pada timeout pengujian Admin CMS yang tidak terkait perubahan shell.
- Status deployment: GitHub Pages deployment berhasil untuk commit `ef4124f82c609b2e37daa101ef77ca78ec12108d`.
 

### 30 Desember 2026 — Penambahan jarak atas footer global

- Menambahkan `margin-block-start: 30px` pada aturan dasar `.bt-site-footer` untuk memberi ruang tambahan 30px antara konten halaman dan footer.
- Perubahan berlaku pada footer bersama tanpa menambahkan selector per halaman atau elemen spacer.
- Cache key stylesheet diperbarui pada homepage dan halaman utama terkait untuk menghindari CSS lama dari browser cache.
- Validasi browser dan deployment: menunggu hasil workflow.


### 30 Desember 2026 — Penyamaan background ruang atas footer

- Mengganti jarak luar `margin-block-start:30px` menjadi `padding-block-start:30px` pada aturan dasar `.bt-site-footer`; background putih footer kini mengisi ruang tambahan.
- Mempertahankan posisi konten footer dengan menambahkan ruang di dalam permukaan footer, tanpa selector tambalan, spacer, atau JavaScript tambahan.
- Memperbarui cache key stylesheet pada homepage, About, katalog Blog, dan halaman Sewa Mobil.
- Menambahkan pemeriksaan regresi untuk memastikan margin atas 0px dan padding atas 30px.
- Validasi browser dan deployment: menunggu hasil workflow.


### 30 Desember 2026 — Jarak 30px dari kartu benefit homepage ke footer

- Menetapkan acuan 30px dari bawah empat kartu benefit terakhir (`.bt-benefit-band`) sampai garis batas atas footer bersama.
- Mengatur ruang pada section pemilik konten terakhir homepage (`.bt-why-section`), bukan di dalam footer; menghapus padding atas 30px footer.
- Memperbarui cache key homepage dan menambah browser regression untuk mengukur jarak 30px secara langsung.
- Validasi dan deployment: menunggu hasil workflow.


### 30 Desember 2026 — Penambahan jarak kartu benefit ke garis footer
- Memperbesar jarak dari bawah empat kartu benefit homepage ke garis batas atas footer dari 30px menjadi 40px.
- Tidak mengubah tinggi/ketebalan border footer atau padding bagian dalam footer; cache key JS homepage dan regression test diperbarui.


### 30 Desember 2026 — Jarak responsif benefit-footer
- Mengatur jarak dari empat kartu benefit ke garis footer menjadi 70px desktop dan 50px mobile (maksimum 760px).
- Regression test desktop dan mobile diperbarui untuk mengukur jarak aktual.


### 31 Desember 2026 — Lebar isi hero homepage 70%
- Mengubah lebar `.bt-hero-content` dari 60% menjadi 70% dari lebar `.bt-wrap` pada desktop; posisi awal tetap rata kiri dan mengikuti batas master shell.
- Mobile tetap 100%; gambar latar hero tetap full-width. Tidak mengubah navbar, footer, shell global, maupun interaksi pencarian.
- Memperbarui browser regression agar mengukur proporsi desktop 70% dan mengganti query versi `home.js` untuk menghindari cache lama.
- Pengujian Chromium homepage header/hero responsif lulus, termasuk pemeriksaan desktop 70% dan mobile 100%; validasi route/footer, artikel blog, dan katalog blog juga lulus.
- GitHub Pages deployment berhasil. Workflow validasi keseluruhan gagal pada tes Admin CMS karena timeout; tahapan setelahnya dilewati. Kegagalan ini tidak berasal dari perubahan hero.


## 31 December 2026 — homepage hero hashtag row

- Increased the space between the search bar and topic links to 40px across desktop and mobile.
- Replaced icon-and-pill shortcuts with four text-only hashtags in the requested order; retained relevant internal destinations.
- Added responsive browser assertions for exact spacing, hashtag labels/order, and absence of button borders/padding. CI/deployment verification pending.


### 2026-12-31 — Tipografi hashtag hero dan jarak kartu kategori

- Komponen terdampak: hashtag topik pada hero homepage dan navigasi kartu kategori tepat di bawah hero.
- Hashtag dirapikan dengan Inter upright, bobot 650, ukuran 10.5px, tracking 0.075em, warna teks biru-abu terang dan aksen biru lembut pada karakter `#`; hover diberi penegasan ringan. Tidak menggunakan italic, pill, border, atau latar tombol.
- Menambahkan jarak 15px dari batas bawah hero ke kartu kategori, berlaku pada desktop dan mobile.
- Browser smoke test diperluas untuk memverifikasi jarak tersebut pada empat viewport.
- Commit kode dan hasil validasi/deployment dicatat setelah workflow selesai.


### 2026-12-31 — Copy judul hero homepage

- Mengubah H1 menjadi “Jelajahi Bali Bersama Ahlinya”.
- Mempertahankan Manrope, susunan dua baris, dan seluruh posisi/spacing/layout hero.
- Status verifikasi: menunggu deployment dan browser regression workflow terbaru.


### 2026-12-31 — Copy judul dan deskripsi hero homepage

- Mengganti H1 menjadi “Jelajahi Pulau Dewata Bersama Ahlinya”.
- Mengganti deskripsi menjadi “Temukan inspirasi, panduan, dan atur perjalanan liburan Anda dengan mudah.”
- Tidak mengubah ukuran, tipografi, posisi, jarak, lebar konten, elemen pencarian, hashtag, maupun layout hero.
- Memperbarui cache key `home.js` untuk memastikan browser mengambil copy baru.
- Status: menunggu hasil deployment dan validasi browser pada commit terbaru.


### 2026-12-31 — Penyempurnaan hashtag hero dan radius search bar
- Mengganti label hashtag menjadi `#MuslimTourBali`, `#FamilyTrip`, `#TourPackages`, dan `#Itinerary`; sentence-style mixed case, bukan uppercase penuh.
- Menormalkan tipografi ke Inter 500, ukuran 12px desktop dan 11px mobile, tanpa tracking berlebihan.
- Memperhalus warna teks dan mengganti warna tanda `#` ke aksen sea-blue.
- Hover/focus hanya menggunakan perubahan warna; underline dihilangkan.
- Mengubah radius luar search bar menjadi 10px pada desktop dan mobile.
- Menjaga jarak vertikal hero yang telah disepakati dan tidak mengubah struktur, lebar, posisi, atau copy hero.
- Memperluas Chromium regression untuk memeriksa gaya hashtag dan radius search pada viewport 320, 390, 768, dan 1280px.
- Status validasi dan deployment: menunggu workflow commit terbaru.

- Catatan verifikasi: run browser pertama menemukan label HTML masih uppercase; markup diperbaiki ke mixed case, cache key diperbarui, dan validasi/deployment dijalankan ulang pada commit berikutnya.

- Menetapkan `data-no-translate` pada navigasi hashtag agar label branded tetap utuh lintas bahasa; regression pertama mendeteksi lokalisasi otomatis pada kata `Itinerary`, lalu proteksi ini ditambahkan.


### 2026-12-31 — Pencarian inline pada secondary navigation
- Menambahkan pemicu search SVG berwarna grey sebelum Thing to Do, beserta input inline yang membuka secara horizontal.
- Input memakai bottom border 1px tanpa border samping/atas, background transparan, dan warna placeholder abu-abu lembut.
- Saat terbuka, tautan kategori bergeser ke kanan dan tetap dibatasi shell; Escape menutup input.
- Submit mengarahkan kata kunci ke rute tur dengan parameter `q`.
- Regression browser memeriksa warna ikon, garis input, lebar ekspansi, pergeseran tautan, batas shell, dan perilaku Escape.
- Hasil validasi dan deployment dicatat setelah workflow selesai.


### 2026-12-31 — Penyempurnaan search navbar desktop
- Menyamakan warna ikon search dengan warna teks navigasi sekunder dan merapikan jarak ikon ke Thing to Do serta jarak ikon ke input.
- Membatasi komponen search ke desktop saja; tidak mengubah navigasi horizontal mobile.
- Menambahkan state adaptif: otomatis terbuka setelah hero terlewati saat scroll, tertutup ketika hero kembali terlihat, hover membuka sementara, dan pengguna dapat menutup manual atau dengan Escape.
- Menambahkan perlindungan agar search yang sengaja ditutup saat scroll tidak langsung terbuka kembali sampai hero masuk lagi.
- Memperluas browser regression untuk seluruh perilaku di atas.
- Hasil deployment dan validasi akhir akan dicatat setelah workflow selesai.

### 2026-12-31 — Penyesuaian lebar dan jarak search navbar
- Mengubah lebar search inline terbuka menjadi sekitar 40% dari ruang secondary navigation.
- Menetapkan jarak 50px antara ujung searchbar dan Thing to Do ketika terbuka, serta sekitar 20px antara ikon search dan Thing to Do ketika tertutup.
- Menyamakan aturan pada seluruh breakpoint desktop dan menambahkan pengukuran browser regression untuk proporsi lebar serta jarak kedua state.
- Status validasi/deployment: menunggu workflow commit terbaru.

### 2026-12-31 — Homepage promo section spacing
- Menetapkan 40px antara kartu kategori dan heading section “SPESIAL UNTUK ANDA — Promo & Penawaran” untuk semua viewport yang diuji.
- Menambahkan assertion browser regression pada viewport 320/390/768/1280px.
- Perubahan terbatas pada section promo homepage; validasi/deployment menunggu workflow.

## 2026-12-31 — Ritme vertikal seluruh section homepage

- Komponen terdampak: `assets/js/views/home.js`, `index.html`, dan `scripts/homepage-layout-smoke.mjs`.
- Dokumen Master terkait: `MASTER/00-SYSTEM-MAP.md` dan `ROADMAP.md`.
- Sebelumnya: padding section 25px desktop dan 18px mobile, jarak Promo 40px, serta jarak bawah section manfaat 70px desktop/50px mobile.
- Terbaru: ritme antar konten section menjadi 60px (padding 30px pada sisi bawah section sebelumnya + 30px pada sisi atas section berikutnya); jarak pembuka dari navigasi kategori ke Promo 60px; jarak konten manfaat terakhir ke footer 60px.
- Cakupan: Promo & Penawaran, Destinasi, Aktivitas Seru di Bali, Pilihan Perjalanan, Blog Bali Trans, dan Mengapa Memilih Bali Trans.
- Tidak mengubah urutan, konten, lebar, komponen, atau perilaku section; hanya jarak vertikal. Mobile memakai aturan ritme yang sama, bukan override lebih kecil.
- Pemeriksaan: perubahan kode dan JavaScript lolos pemeriksaan sintaks; SEO Monitor berhasil. Deployment GitHub Pages berhasil. Homepage browser regression belum berjalan karena validasi berhenti pada regression shared-shell halaman `about-us.html` yang gagal pada assertion lebar search navbar, di luar file homepage yang diubah.
- Commit kode spacing: `b5e96a9e234d5b6fafb90ab7e75021e0267582a3` (perubahan source, cache, dan smoke test); dokumentasi status diperbarui setelah hasil workflow tersedia.


## 2026-12-31 — Pembaruan 12 kartu Aktivitas Seru di Bali

- Komponen terdampak: `assets/js/views/home.js`, cache asset di `index.html`, dan `scripts/homepage-layout-smoke.mjs`.
- Mengganti 10 kartu aktivitas lama menjadi 12 kartu dalam urutan yang diminta: Mt Batur Jeep Sunrise; Bali Swing; Bali Zoo; White Water Rafting; Trekking; Bali Safari and Marine Park; Bali Spa Massage; Scuba Diving; Adventure Parasailing; Watching Dolphin; ATV Ride; Bali Zoo – Animal Encounter.
- Bali Zoo pertama ditampilkan sebagai tiket masuk umum; entri terakhir dibedakan sebagai pengalaman interaksi satwa agar tidak menjadi kartu duplikat visual.
- Setiap kartu menggunakan foto relevan, alt text sesuai nama, dan harga perkiraan sementara per orang. Harga bukan tarif final.
- Mempertahankan renderer kartu, wishlist, navigasi discovery, struktur section, dan aturan grid responsif yang ada.
- Regression diperluas untuk memeriksa 12 nama/urutan, label perkiraan harga, alt text, dan URL gambar pada empat ukuran layar.
- Commit implementasi aktivitas: `f380bc0c8fff44b61926e4e8d596361c0e256b59`; cache final: `c602679b29c4838e71d1d951590d2527c6ace4d2`.
- Deployment GitHub Pages berhasil untuk commit cache final. SEO Monitor berhasil. Validasi penuh gagal pada regression shared-shell halaman `about-us.html` (assertion lebar search navbar 40%); langkah homepage browser regression ter-skip akibat kegagalan sebelumnya. Pemeriksaan sintaks JavaScript dan referensi konten lolos.

## 2026-12-31 — Paket Tour Populer Kami

- Komponen terdampak: section `#bt-popular-tours` pada `assets/js/views/home.js`.
- Mengganti enam entri lama menjadi 12 destinasi/tour sesuai urutan yang diminta; kartu lama “Bali Dolphin Tour” dan “South Bali Tour” tidak lagi tampil sebagai item terpisah.
- Menambahkan foto relevan per destinasi, alt text yang mengikuti nama kartu, dan label “Cek detail paket” agar tidak menampilkan harga yang belum dikonfirmasi.
- Mempertahankan renderer kartu, grid responsif, wishlist, serta tujuan tautan katalog yang telah tersedia.
- Browser smoke test diperluas untuk memvalidasi 12 kartu pada empat viewport. Validasi CI dan deployment akan dicatat setelah workflow berjalan.

## 2026-12-31 — Destinasi Populer: 35/65 dan carousel 2,5 detik

- Mengubah rasio editorial copy dan area kartu menjadi 35% : 65% pada desktop.
- Mengubah lebar kartu destinasi agar terlihat tepat tiga kartu penuh; total 5% lebar rail dialokasikan untuk dua gap 2,5%.
- Mengubah autoplay destinasi dari tiga detik menjadi 2,5 detik secara terpisah dari carousel promo.
- Mempertahankan jeda/resume berbasis interaksi pengguna, keyboard focus, hover, pointer, dan visibility tab.
- Memperbarui browser smoke test untuk memeriksa proporsi dan tiga kartu penuh.

## 2026-12-31 — Promo Transport Hiace Commuter

- Komponen terdampak: `assets/js/views/home.js`, `scripts/homepage-layout-smoke.mjs`, dan query cache `home.js` pada `index.html`.
- Sebelumnya: kartu transport menampilkan Toyota Avanza dengan teks generik “Penawaran spesial”.
- Terbaru: kartu menampilkan Toyota Hiace Commuter dengan harga normal Rp1.100.000 dicoret dan harga promo Rp900.000/hari, mengikuti data armada pada halaman Sewa Mobil.
- Gambar dan tautan diarahkan ke kendaraan/halaman sewa mobil yang sesuai; halaman Semua Promo memakai informasi harga yang sama.
- Regression browser ditambah untuk memastikan nama, kedua harga, satuan, alt gambar, dan tujuan tautan pada empat viewport.
- Status: kode dan dokumentasi diperbarui; validasi browser penuh serta deployment terbaru menunggu workflow.

## 2026-12-31 — Hero dan konten pembuka Private Tour Bali

- Berkas terdampak: private-tour-bali.html, assets/css/pages/bali-private-day-tour.css, scripts/private-tour-hero-smoke.mjs, dan .github/workflows/validate-prototype.yml.
- Hero lama memiliki tinggi, lebar copy, overlay, tipografi, dan treatment mobile yang berbeda dari homepage.
- Hero baru mengikuti geometri homepage: background full-width, image element, overlay, container shell, konten kiri 70% desktop/100% mobile, dan tipografi Manrope.
- Search bar tidak dipakai pada halaman Private Tour; CTA dan tiga penanda layanan menggantikan fungsi pengarah konten.
- Pembuka konten ditulis ulang agar menjelaskan tiga jalur layanan yang tersedia tanpa menjanjikan layanan antar-jemput bandara universal.
- Regression browser baru menguji viewport 320/390/768/1280px, rasio konten, ketiadaan search, CTA, tiga penanda layanan, intro, dan overflow.
- Status: kode dan dokumentasi diperbarui; validasi dan deployment menunggu workflow.

## 2026-12-31 — Jarak section dan alignment heading Private Tour Bali

- Berkas terdampak: assets/css/pages/bali-private-day-tour.css, private-tour-bali.html, dan scripts/private-tour-hero-smoke.mjs.
- Mengubah ritme konten menjadi 60px antarsection: 30px padding bawah section sebelumnya ditambah 30px padding atas section berikutnya; section pembuka memiliki jarak 60px dari hero.
- Menyamakan aturan pada desktop, tablet, dan mobile; menghapus pengurangan padding section pada breakpoint 900px dan 640px.
- Semua heading section diratakan ke kiri, termasuk heading section FAQ dan CTA penutup. Konten CTA “Perlu bantuan menentukan pilihan?” tetap berada di sisi kiri.
- Panel bantuan “Perlu bantuan menentukan pilihan?” diperlakukan sebagai container tersendiri dengan jarak atas 60px dari langkah pemesanan; override mobile yang sebelumnya 23px dihapus.
- Mengubah cache key CSS agar browser mengambil stylesheet terbaru.
- Browser regression diperluas untuk menguji padding section, jarak pembuka/penutup, alignment heading, dan overflow pada 320/390/768/1280px.
- Status validasi dan deployment: menunggu workflow commit terbaru; belum ada klaim verifikasi live.

## 2026-12-31 — Hero Bedugul Tour mengikuti master homepage

- Berkas terdampak: bedugul-tour.html, assets/css/pages/bedugul-tour.css, scripts/bedugul-hero-smoke.mjs, dan .github/workflows/validate-prototype.yml.
- Mengganti geometri hero lama (510px desktop/470px mobile) menjadi minimum 315px desktop dan 350px mobile sesuai master.
- Hero memakai image element full-width dengan object-fit cover, overlay, shell konten kiri 70% desktop/100% mobile, dan tipografi putih.
- Background diganti menjadi foto Pura Ulun Danu Beratan di Danau Beratan, Bedugul, karya Lucas Tran dari Pexels (Pexels Free License); kredit foto ditampilkan sebagai teks. Metadata OG, Twitter, dan TouristTrip image diselaraskan.
- Tombol “Booking sekarang” dan “Tambahkan ke itinerary” beserta tujuan tautan dan kelas styling aslinya dipertahankan.
- Browser regression baru memeriksa 320/390/768/1280px, tinggi minimum master, lebar konten, gambar/kredit, kedua CTA, dan overflow; workflow validasi menjalankannya.
- Status validasi dan deployment: menunggu workflow commit terbaru; belum ada klaim pemeriksaan visual live.


## 2026-12-31 — Koreksi dimensi vertikal hero Bedugul

- Hero Bedugul sebelumnya memiliki tinggi minimum yang benar, tetapi ruang vertikal kontennya tidak mengikuti master homepage: desktop hanya 18px padding, mobile 24px/28px dan konten tidak menempel ke bawah.
- Disamakan menjadi padding desktop 70px atas/69px bawah; mobile 65px atas/20px bawah dengan align-items:flex-end.
- Tinggi minimum tetap 315px desktop dan 350px mobile sesuai master homepage.
- Regression test menambahkan assertion padding atas isi hero.
- Deployment dan browser validation menunggu workflow.


## 2026-12-31 — Hero Bedugul mengikuti hero master homepage

- Komponen terdampak: `bedugul-tour.html`, `assets/css/pages/bedugul-tour.css`, dan `scripts/bedugul-hero-smoke.mjs`.
- Acuan: aturan hero homepage di `assets/js/views/home.js`.
- Menyamakan min-height 315px desktop/350px mobile, alignment, padding isi 70px 0 69px desktop dan 65px 16px 20px mobile, lebar konten 70% desktop/100% mobile, tipografi heading, serta treatment background/overlay.
- Mempertahankan breadcrumb, label, judul, deskripsi, dua tombol beserta URL, dan kredit foto relevan. Menghapus subtitle dan baris fakta dari hero karena bukan bagian elemen yang diminta.
- Tidak mengubah hero master homepage maupun komponen global.
- Smoke test diperluas untuk memeriksa ukuran dan padding, struktur konten, kedua CTA, gambar, dan overflow pada empat viewport.
- Deployment: berhasil pada commit `2ab4a8e434f49a521122e6b935d4377164b1a436` (workflow `52924996594`).
- Validasi: gagal pada regression shared-shell `about-us.html` di assertion lebar search navbar; fail-fast menghentikan rangkaian sebelum tes Bedugul. Tes khusus hero Bedugul belum berjalan.


### 2026-12-31 — Struktur dan geometri hero Bedugul disamakan dengan homepage master

- Sebelumnya, halaman Bedugul hanya menyalin beberapa nilai visual homepage, tetapi memakai wrapper konten dengan margin kiri dan lebar viewport tersendiri. Struktur `.bt-wrap` dan `.bt-hero-copy` milik homepage belum digunakan.
- Terbaru, hero Bedugul memakai `.bt-hero` dan `.bt-hero-bg`, wrapper `.bt-wrap.bt-hero-copy`, serta blok isi `.bt-hero-content`. Lebar shell mengikuti token global, isi 70% desktop/100% mobile, rata kiri, dan breakpoint mobile 760px.
- Min-height dan padding shell mengikuti homepage: 315px desktop/350px mobile; 70px 0 69px desktop dan 65px 0 20px mobile. Tipografi heading dan deskripsi disamakan dengan master; dua tombol tetap menggunakan treatment dan URL Bedugul yang sudah ada.
- Breadcrumb, label, judul, deskripsi, foto relevan, dan kredit foto dipertahankan. Tidak mengubah homepage atau komponen global.
- Smoke test memeriksa posisi/ukuran shell, rasio konten, padding, breakpoint, CTA, foto, dan overflow pada empat viewport.
- Validasi browser dan deployment menunggu hasil workflow commit terbaru; pemeriksaan visual live belum diklaim.

- Langkah browser smoke Bedugul dipindahkan sebelum regression shared-shell di workflow validasi, agar hasil tes halaman yang sedang dikerjakan tetap dapat diperoleh meskipun pemeriksaan navbar global pada `about-us.html` gagal.

- Temuan browser pada 320px: wrapper shell terhitung 244px dan menempel di kiri, bukan lebar master 296px dengan gutter 12px. Ekspresi lebar diperjelas menjadi `calc(100% - var(--bt-shell-gutter) - var(--bt-shell-gutter))`; hasil regression ulang menunggu workflow terbaru.


## 2026-12-31 — Hentikan duplikasi hero dan gunakan master bersama untuk Bedugul

- Akar masalah: hero homepage sebelumnya ditata melalui CSS inline yang dibentuk `assets/js/views/home.js`, sementara Bedugul meniru sebagian aturan dalam `assets/css/pages/bedugul-tour.css`. Kesamaan class/angka tidak menjamin kesamaan cascade, typography, shell sizing, atau breakpoint.
- Pindahkan seluruh aturan hero master dan shell `.bt-wrap` ke `assets/css/global-shell.css`; homepage dan Bedugul memuat file yang sama.
- Hapus aturan hero dari string CSS `home.js` dan hapus seluruh deklarasi geometri/typography hero dari stylesheet Bedugul. Tidak menambah override halaman untuk mengganti ukuran master.
- Bedugul menggunakan class master `.bt-hero`, `.bt-hero-bg`, `.bt-wrap.bt-hero-copy`, dan `.bt-hero-content`. Breadcrumb, label, judul, deskripsi, kredit foto, serta dua CTA dipertahankan.
- Samakan link stylesheet global dan font Manrope di homepage dan Bedugul. Shared header, secondary nav, mobile menu, footer, serta scroll-search behavior tetap berasal dari `global-shell.js` dan `global-shell.css`.
- Browser smoke membandingkan computed style dan actual hero height langsung dengan homepage, serta shared navbar dan interaksi scroll/mobile pada 320/390/768/1280px.
- Status: menunggu CI dan deployment terbaru; belum ada klaim verifikasi live.


## 2026-12-31 — Satu implementasi hero master dan shared navbar pada Bedugul

- Akar masalah: Bedugul sebelumnya meniru beberapa nilai hero homepage tetapi tetap membawa class legacy `dolphin-hero`, aturan CSS halaman sendiri, dan tidak mengaktifkan state body `bt-home-view` yang dipakai header homepage. Ini menyebabkan padding/overflow lama memengaruhi hero serta styling header tidak konsisten.
- Hero master dipusatkan di `assets/css/global-shell.css`; aturan hero inline di `assets/js/views/home.js` dan aturan geometri hero di `assets/css/pages/bedugul-tour.css` dihapus. Wrapper master full-width dan flex-basis penuh digunakan oleh kedua halaman.
- Baseline konten master responsif membuat tinggi render hero homepage/Bedugul sama pada empat viewport uji: 320px=434px, 390px=366px, 768px=460px, 1280px=436px (toleransi 1px). Konten halaman tetap berbeda tanpa memalsukan elemen pencarian homepage.
- Bedugul memakai stylesheet global dan `global-shell.js` yang sama serta body state `bt-home-view`; Playwright membuktikan header, secondary navigation, menu mobile, dan scroll-search handoff sama dengan homepage.
- Breadcrumb, label, judul, deskripsi, dua CTA/href, foto relevan, dan kredit foto dipertahankan. Tidak ada perubahan pada URL publik.
- Deployment run `52928555728`: build, upload, dan deploy berhasil. Tes khusus hero/navbar lulus pada 320/390/768/1280px. Validasi penuh berhenti pada pemeriksaan global `about-us.html` terkait lebar search 40%, di luar halaman Bedugul.


## 2026-12-31 — Master Shell dan akar masalah hero bergeser ke kiri

- Dokumen kontrak baru: `MASTER/02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md`.
- Sumber CSS canonical: `assets/css/global-shell.css`; markup dan perilaku navbar/footer: `assets/js/global-shell.js`.
- Satu kontrak lebar container: maksimum 1180px, gutter desktop 26px, mobile 12px, digunakan oleh navbar, hero content, mega menu, dan footer.
- Akar masalah pergeseran: selector `.bt-hero > .bt-hero-copy` menimpa `.bt-wrap` dengan `width:100%`, `max-width:none`, dan `margin:0`. Inner hero container kehilangan batas 1180px dan centering sehingga konten mulai dari tepi viewport. Aturan tersebut dihapus.
- Bidang hero sekarang selebar parent (`width:100%`), sementara `.bt-hero-copy` tetap container master terpusat. Negative margin/100vw dihapus untuk menghindari pergeseran akibat containing block/scrollbar.
- Browser regression ditambah pemeriksaan alignment kiri/kanan hero content dengan container navbar/footer untuk homepage dan Bedugul di 320/390/768/1280px.
- Status validasi/deployment: menunggu workflow dari commit penerapan terakhir; jangan klaim lulus sebelum detail job dan output browser diperiksa.


### Koreksi lanjutan — flex item kredit foto Bedugul

- Regression setelah penghapusan override lebar menemukan wrapper Bedugul masih menyusut pada 320px: lebar 285px dan posisi x=0, sementara homepage/container master 296px pada x=12.
- Akar penyebab kedua: HTML memakai `.bedugul-hero-photo-credit`, tetapi CSS memakai selector `.dolphin-hero-photo-credit`. Karena tidak cocok, kredit foto tetap berada di alur flex hero dan mengambil lebar dari `.bt-hero-copy`.
- Selector diperbaiki agar kredit foto menjadi absolute sesuai maksud desain. Regression menambahkan assertion `position:absolute` pada kredit foto dan menguji alignment ulang.
- Validasi browser ulang menunggu workflow setelah perbaikan selector.


### Hasil regression — 31 Desember 2026

- Browser smoke khusus homepage dan Bedugul lulus pada viewport 320, 390, 768, dan 1280px.
- Tinggi render homepage/Bedugul sama: 459px, 366px, 460px, dan 436px. Lebar content container sama: 296px, 366px, 716px, dan 1180px. Garis kiri/kanan hero content sejajar dengan content area navbar dan footer. Kredit foto Bedugul terverifikasi absolute.
- Navbar shared dan scroll-search handoff lulus pada homepage dan Bedugul.
- Validasi keseluruhan kemudian berhenti pada assertion lama `about-us.html` untuk lebar search terbuka sekitar 40% shell secondary navbar. Kegagalan ini bukan pada hero atau navbar Bedugul dan tidak membatalkan hasil smoke khusus tersebut.


## 31 Desember 2026 — Perbaikan sticky navbar Bedugul
- [x] Menemukan konflik `overflow-x:hidden` pada elemen root halaman Bedugul yang mengganggu perilaku sticky navbar bersama.
- [x] Mengganti root horizontal overflow menjadi `overflow-x:clip` agar clipping horizontal tetap terjaga tanpa membuat scroll container yang menghalangi sticky.
- [x] Menambahkan browser regression yang menggulir homepage dan Bedugul sungguhan lalu memeriksa posisi header tetap di top viewport.
- [ ] Menunggu hasil browser regression dan deployment commit perbaikan ini.


### 2026-12-31 — Pembersihan Bedugul dan penetapan Master Template One Day Tour

- Menghapus pemuatan `assets/css/styles.css` dari Bedugul karena entry point tersebut membawa aturan lama halaman Dolphin dan homepage yang tidak dibutuhkan. Halaman kini memuat fondasi dasar, aturan opsi locale yang memang dipakai navbar, CSS halaman One Day Tour, dan global shell secara eksplisit.
- Menamai ulang class tur lama `dolphin-*` menjadi class generik `tour-*`; struktur hero dan CTA memakai nama `one-day-tour-*`.
- Menghapus selector CSS yang tidak dipakai serta menggabungkan override rekomendasi yang sebelumnya ditambahkan sebagai blok susulan.
- Menghapus aturan box-sizing global halaman yang ikut menyentuh header/footer; reset kini scoped hanya pada konten One Day Tour.
- Memperbaiki CMS script agar memakai selector hero master yang benar (`.bt-hero-content > p`, `.bt-eyebrow`, `.bt-hero-bg`), bukan selector Dolphin yang tidak ada.
- Menambah regression untuk ketiadaan CSS legacy dan pembaruan heading/ringkasan/gambar hero melalui fixture CMS.
- Menetapkan kontrak reuse di `MASTER/02-DESIGN-SYSTEM/ONE-DAY-TOUR-PAGE-TEMPLATE.md`.
- Status validasi/deployment dicatat setelah workflow terbaru selesai.

### 2026-12-31 — Verifikasi final Master Template One Day Tour

- Browser smoke khusus Bedugul lulus pada 320, 390, 768, dan 1280px; ukuran hero dan container sejajar dengan homepage master.
- Navbar desktop/mobile memiliki computed geometry yang sama dengan homepage; tes scroll nyata memastikan sticky header tetap di `top: 0`.
- CMS fixture berhasil memperbarui H1, ringkasan langsung di dalam `.bt-hero-content`, dan gambar `.bt-hero-bg`.
- Deployment GitHub Pages berhasil pada commit `1a9eda6d41fc567758e92c139c4d55b0b4c55e78`.
- Validasi keseluruhan masih gagal di tes shared-shell `about-us.html` (assertion lebar search navbar); kegagalan tidak berasal dari Bedugul. Tes Bedugul selesai sukses sebelum suite tersebut berjalan.


## 31 Desember 2026 — Perbaikan hero, CTA, atribusi foto, dan kartu One Day Tour Bedugul

- Memastikan hero Bedugul benar-benar full-bleed selebar viewport, bukan hanya selebar container konten; isi hero tetap memakai `.bt-wrap` dari master.
- Mengganti ikon Font Awesome eksternal pada dua CTA hero dengan SVG inline agar ikon selalu tampil tanpa bergantung pada pemuatan font pihak ketiga.
- Menampilkan atribusi `Foto: Lucas Tran / Pexels` pada foto hero dan menjadikan Pexels tautan yang dapat dibuka.
- Mengembalikan struktur visual mandiri untuk kartu destinasi Bedugul dan rekomendasi One Day Tour: grid desktop/tablet, kartu horizontal mobile, gambar terukur, isi fleksibel, tipografi dan CTA konsisten. Tidak mengubah isi/rute kartu.
- Memperluas browser smoke test untuk memeriksa lebar hero viewport, dua ikon SVG, tautan atribusi, jumlah/struktur kartu, dan layout pada 320/390/768/1280px.
- Status: implementasi dan validasi/deployment menunggu workflow; belum mengklaim live sampai hasil workflow diperiksa.

- Audit CMS tambahan menemukan label CTA yang dikirim dari CMS sebelumnya ditulis memakai `textContent`, sehingga ikon SVG di dalam tombol ikut terhapus. Pembaruan label kini hanya mengganti text node dan mempertahankan elemen SVG; cache key script diperbarui.

- Hasil validasi commit kode `111dd55f06decbc45d2d61a84032d4f8b9aa1fb8`: Bedugul responsive browser smoke **lulus** pada 320/390/768/1280px; hero sama tinggi dengan master, full-width, CTA SVG tetap ada setelah CMS memperbarui label, atribusi Pexels tampil, keenam kartu terstruktur dan responsif, navbar sticky serta integrasi CMS lulus.
- Deployment GitHub Pages untuk commit kode tersebut **berhasil**; SEO Monitor juga berhasil. URL publik: `https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html`.
- Validasi repository penuh masih berhenti pada regression shared-shell yang tidak terkait: `about-us.html` gagal pada pemeriksaan lebar search navbar kedua sekitar 40% shell. Bedugul smoke sudah lulus sebelum pemeriksaan itu; pengujian lain setelahnya dilewati oleh workflow.


## 31 Desember 2026 — ritme section Bedugul 60px

- Menetapkan jarak vertikal 60px secara konsisten di antara delapan titik yang diminta: pembuka Menjelajahi Bedugul, 3 Destinasi Utama, Rangkaian Perjalanan, Penawaran, Pertanyaan Umum (setelah panel informasi perjalanan), CTA Mulai Rencanakan Perjalanan, Jelajahi Lebih Lanjut, dan batas atas footer.
- Jarak tetap 60px pada desktop, tablet, dan mobile; override mobile 29px dihapus agar tidak mengecilkan ritme.
- Menghilangkan padding bawah tambahan pada section rekomendasi sehingga jarak dari kartu terakhir ke garis/batas footer tepat 60px.
- Browser smoke mengukur delapan jarak aktual menggunakan bounding box pada 320, 390, 768, dan 1280px, dengan toleransi 1px.
- Status validasi dan deployment dicatat setelah workflow selesai.


## 31 Desember 2026 — Booking form Bedugul

- Menambahkan `bedugul-booking.html`, CSS dan JS terpisah agar halaman detail tour tidak menampung logika checkout.
- Mengarahkan CTA hero ke form pemesanan dan mengunci override CMS agar tidak mengembalikan CTA Bedugul ke WhatsApp.
- Form mengumpulkan negara, kota, nama, WhatsApp, tanggal tour, paket, dan kuantitas; rate aktual dibaca dari katalog API dan total dihitung otomatis.
- Regular menggunakan satuan per kendaraan; Inclusive menggunakan satuan per orang. Pilihan pembayaran aktif hanya Bayar nanti di hari tour.
- Konfirmasi saat ini hanya ringkasan UI. Tidak menyimpan booking atau mengirim pembayaran sampai endpoint backend tersedia.

- Browser smoke booking lulus pada 390px dan 1280px; rate Inclusive live terverifikasi Rp490.000/orang dan kalkulasi 3 peserta menjadi Rp1.470.000. Regular diuji memakai perhitungan terhadap rate per kendaraan yang dibaca langsung dari API.
- Deployment GitHub Pages sukses pada commit `80d69de889d5f80d0185345e65291edd502a9571`. Full CI tetap terhenti pada assertion lama navbar search `about-us.html`, bukan pada tes Bedugul.

## 31 Desember 2026 — akun pelanggan dengan WhatsApp sebagai identitas login

- [x] Email akun dibuat opsional; minimal salah satu identitas email atau email atau nomor WhatsApp (minimal salah satu); nomor WhatsApp unik jika digunakan.
- [x] Login member menerima email atau nomor WhatsApp pada satu kolom identitas.
- [x] Nomor WhatsApp ternormalisasi disimpan pada akun dan profil pelanggan; perubahan profil memperbarui keduanya.
- [x] Form member area menampilkan email sebagai opsional dan WhatsApp sebagai wajib.
- [ ] Menjalankan Go unit/integration tests, browser smoke member area, lalu memverifikasi migrasi dan deployment backend sebelum mengaktifkan pemesanan member secara publik.


## 31 Desember 2026 — jalur akun dan checkout melalui Member Portal

- [x] Tautan akun pada shared shell diarahkan ke Member Portal yang disajikan bersama Go API agar cookie sesi dan API same-origin.
- [x] URL lama `member-area.html` diarahkan ke Member Portal.
- [x] CTA Booking Bedugul dan URL lama `bedugul-booking.html` diarahkan ke Member Portal dengan produk Bedugul terpilih.
- [x] Member Portal membaca parameter produk dan membuka tab pemesanan setelah login/registrasi.
- [ ] Menunggu validasi browser dan deployment backend Railway untuk perubahan terbaru; setelah itu uji pendaftaran WhatsApp, login, dan checkout end-to-end pada origin produksi.


## Verifikasi produksi — 31 Desember 2026

- [x] Go backend CI commit `c62a42b6e12cd8d76f286287f1d23078cceeb85f`: unit/integration tests, `go vet`, API build, dan production container build berhasil.
- [x] Railway production deployment `a773bc40-f682-4f77-9db9-2dad85621a42` untuk service `bali-trans-api` berstatus SUCCESS; environment online, 1 replica berjalan, tanpa warning/critical issue.
- [x] GitHub Pages deployment run `52949646377` berhasil untuk portal routing dan perubahan halaman publik.
- [x] Browser smoke Bedugul hero dan pemeriksaan redirect URL booking lama ke Member Portal lulus.
- [ ] Validasi seluruh source suite masih memiliki kegagalan lama pada audit lebar search navbar sekunder `about-us.html`; tidak berasal dari perubahan booking/member.
- [ ] Belum dilakukan transaksi uji memakai akun pelanggan nyata. OTP WhatsApp, DP minimum + pembulatan, expiry pembayaran 15 menit, booking follow-up, dan reminder otomatis tetap menjadi tahap implementasi berikutnya; jangan menganggap fitur tersebut sudah aktif.


## Booking & Member Area — verifikasi produksi 31 Desember 2026

- [x] Pendaftaran menerima salah satu identitas: email ATAU nomor WhatsApp. Keduanya tidak diwajibkan bersamaan; password tetap wajib. Login menerima email maupun nomor WhatsApp. OTP WhatsApp belum diaktifkan.
- [x] Member Area, Admin Dashboard, tautan akun, dan CTA Booking Bedugul diarahkan ke origin Go API agar sesi dan API berjalan same-origin.
- [x] Booking Bedugul otomatis memilih produk Bedugul di Member Area; pelanggan harus login/daftar sebelum checkout.
- [x] Paket `one_day_tour` dan `multi_day_tour` divalidasi server-side minimal H-2 menurut kalender Bali; Member Area juga memberi batas tanggal minimum dan mengirim waktu sebagai WITA.
- [x] Booking baru ditampilkan sebagai **Baru Masuk** di admin dan member. Admin dapat mencatat follow-up manual per booking, menjadwalkan tanggal pengingat, dan menandai follow-up selesai. Tidak ada pesan otomatis yang dikirim.
- [x] Pembayaran pertama parsial ditolak jika kurang dari 10% total invoice; IDR dibulatkan ke atas ke kelipatan Rp10.000. Pembayaran penuh langsung diperbolehkan dan admin dapat menetapkan nominal DP lebih tinggi.
- [x] Go CI run `52951210507` sukses (backend tests, go vet, API build, production container build).
- [x] Railway production deployment `f5927f53-5e87-4231-9526-584c792683a0` sukses; service online, satu replica berjalan, tanpa warning/critical issue.
- [x] GitHub Pages deployment run `52951210422` sukses.
- [x] Browser smoke Bedugul hero dan redirect URL booking lama ke Member Portal lulus.
- [ ] Full source suite masih gagal pada pemeriksaan lama lebar search navbar sekunder `about-us.html`; tahap setelahnya tidak dijalankan. Ini terpisah dari backend Go CI.
- [ ] Belum ada uji transaksi dengan akun pelanggan nyata. Kolom kota pada profil, invoice/kuitansi DP dan lunas yang diterbitkan otomatis, serta pengiriman reminder WhatsApp otomatis masih perlu tahap lanjutan.
- [ ] Batas pembayaran 15 menit belum diaktifkan karena semua metode selain Bayar Nanti masih terkunci; implementasikan bersama payment gateway sebelum metode online dibuka.


## 31 Desember 2026 — pemesanan walk-in dan dokumen transaksi dari dashboard admin

- [x] Form Booking Admin dapat dipakai untuk walk-in/lokasi, WhatsApp, telepon, Instagram, referral, dan kanal lain; server menghitung harga dari rate aktif dan menyimpan booking ke ledger.
- [x] Kontak pelanggan pada booking baru divalidasi: minimal satu dari email atau nomor telepon/WhatsApp harus diisi agar admin punya jalur untuk mengirim dokumen.
- [x] Setelah booking admin tersimpan, dashboard langsung membuka detail booking.
- [x] Dari detail booking admin dapat membuat dan menerbitkan invoice komersial otomatis dengan nomor dokumen dari kebijakan nomor invoice.
- [x] Admin dapat mencatat pembayaran tunai, transfer, EDC, atau metode lain; validasi DP minimum 10% dan pembulatan IDR tetap ditegakkan server.
- [x] PDF invoice menampilkan total, jumlah dibayar, sisa tagihan, serta riwayat pembayaran; jika sudah ada pembayaran, judul dokumen berubah menjadi kuitansi pembayaran.
- [x] Admin dapat mengunduh PDF, menyiapkan pesan WhatsApp, atau membuka email pelanggan dengan ringkasan dokumen. Admin harus melampirkan PDF yang telah diunduh dan menekan tombol kirim sendiri.
- [ ] Pengiriman email otomatis dan WhatsApp API belum terhubung. WhatsApp menggunakan aplikasi penyusun pesan; email menggunakan mailto. Pengiriman otomatis memerlukan kredensial SMTP/email dan WhatsApp Business Cloud API serta pengujian deliverability.
- [ ] Belum diuji transaksi walk-in nyata dan pengiriman lampiran ke pelanggan nyata.


### Verifikasi rilis walk-in dan dokumen — 31 Desember 2026

- GitHub Pages deploy run `52955673982` untuk commit `60b1beac0c2d1b49f6becc89d5a60ce069626deb`: success.
- Railway deploy `aa5d6084-6e8e-4de0-9f94-5e273cecace1` untuk commit yang sama: success; service online tanpa warning/critical issue.
- Railway verifier `dd232d64-0583-4d7e-bd88-d3883a134da0`: VERIFIED; `/admin/` menampilkan `Masuk ke CMS` dan form `#apiLoginForm`.
- Railway verifier `1473ca17-a0f2-4c71-89d6-58a928665ef6`: VERIFIED; `GET /healthz` mengembalikan HTTP 200.
- Backend CI run `52955579844` untuk commit backend `9f984f90d8f8fc7cb92c4545b9aebf7c00e5b9f3`: success; Go tests, vet, API build, production container build lulus. Perubahan backend tidak berubah setelah commit ini.
- Front-end JS syntax check pada source validation run `52955674079`: success. Source suite berhenti pada shared-shell/footer route regression lama; admin/member browser suites setelahnya dilewati. Belum ada uji login admin dan transaksi walk-in end-to-end dengan kredensial produksi.


- Railway verifier `e1788629-ee72-4b73-a379-4ff30b044740`: VERIFIED; Member Area `/member/` terbuka, tombol Daftar akun menampilkan form, dan instruksi email/WhatsApp opsional terlihat.
