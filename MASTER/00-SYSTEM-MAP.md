## 31 Desember 2026 — Kalender operasional armada (implementasi; deploy menunggu)

- Kalender operasional menggunakan unit fisik, `booking_vehicle_allocations`, dan `fleet_unit_blocks` sebagai sumber data bersama.
- `external_booking` dan `driver_unavailable` adalah alasan availability hold non-transaksi; tidak membuat booking atau entri Finance.
- Public rental availability tidak lagi menganggap katalog model sebagai inventaris. Harus ada unit fisik aktif yang tidak bentrok.
- Lead time awal booking website dihitung per unit (H-2 non-bus, H-5 bus); setelah jadwal sebelumnya selesai, slot berikutnya dapat dijual mulai hari kalender berikutnya. Jadwal Admin dapat menjadi jadwal operasional pertama.
- Migration 032/033 menambahkan alasan hold dan batas satu unit fisik non-pensiun per model.
- Backend CI pada commit `656f3bfbc3df3bf2e5160575689c67e20ed6ea59` lulus (Go tests, go vet, API build, production container build, JavaScript syntax).
- Railway production deployment `05e88e16-8fff-41d4-bf9b-f8a0f686d7b8` SUCCESS; log replica menunjukkan healthcheck berhasil setelah startup/migrasi.
- GitHub Pages deployment run `52988302735` SUCCESS.
- Browser end-to-end Admin dan pengujian langsung availability endpoint belum dilakukan. Source validation masih gagal pada pemeriksaan navbar `about-us.html` yang tidak terkait perubahan kalender.



## Production status — order documents — 31 Desember 2026
- Release deployed to Railway: 36a05ecd-de4a-4ef7-9987-27f991f361d6 (commit 5fd7631615b755762e5840d257c85ed953628bac). Deployment SUCCESS.
- PostgreSQL migrations 029 (order itinerary/vouchers), 030 (historical payment receipt backfill), and 031 (voucher redemption idempotency) applied on startup.
- Backend CI passed Go tests with race detector and coverage, go vet, API build, and production container build.
- Railway proofs: /readyz HTTP 200; Admin and Member sign-in screens verified; local QR asset HTTP 200; public voucher verification route correctly returns 404 for unknown code.
- Backend integration coverage confirms invoice/itinerary/voucher generation on booking confirmation, idempotent repair, and cancellation state propagation. No live customer booking or payment was created during tests.
- Remaining unrelated repository check: shared navbar layout test on about-us.html fails because the open-search area is not approximately 40% of the secondary navbar shell. It is outside this document-release change and should be handled separately.
- Email/WhatsApp delivery remains manual handoff pending provider credentials. Browser verification covered portal entry screens; authenticated member document download was not exercised with a real customer session.

## 31 Desember 2026 — Siklus dokumen booking (implementasi kode; deploy menunggu)
- Booking status `confirmed` memicu pembuatan/penerbitan commercial invoice otomatis dari booking dan seluruh booking_items dalam transaksi status yang sama. Existing draft akan diterbitkan idempotently.
- `payment_receipts` tetap one-to-one terhadap payment sukses. Migration 030 melakukan backfill receipt untuk pembayaran historis yang belum memiliki dokumen, serta menyelaraskan sequence RCT.
- `booking_itineraries` dan `booking_itinerary_items` menyimpan itinerary pesanan yang berasal dari booking_items. Admin melengkapi hanya detail operasional yang belum diketahui.
- `service_vouchers` menyimpan satu voucher per booking_item. Kode verifikasi acak menjadi payload QR; QR dibuat secara lokal di browser Member Area, bukan dikirim ke layanan QR pihak ketiga. Status awal pending_payment, aktif setelah invoice lunas, lalu dapat ditebus dengan pencatatan kuantitas dan idempotency.
- Admin dan Member memiliki API dokumen pesanan; Member API membatasi customer ownership. Admin dapat memperbaiki dokumen untuk booking confirmed/completed lama melalui satu tindakan.
- PDF tersedia terpisah untuk invoice, receipt, itinerary, dan voucher. QR tampil pada kartu voucher Member; PDF voucher menampilkan kode serta URL verifikasi.
- Migration baru: 029 booking documents, 030 historical receipt backfill, 031 voucher redemption idempotency. CI dan deploy Railway masih harus diverifikasi sebelum status production.
- Email/WhatsApp belum dikirim otomatis karena kredensial/provider belum tersedia. Tidak ada identitas legal atau data pajak yang dibuat-buat.

## 2026-12-31 — Status aktual siklus dokumen pesanan

Peta implementasi saat ini harus membedakan invoice, receipt, itinerary, dan service voucher. Status aktual:
- Invoice: ada, diturunkan dari booking dan booking_items, tetapi pembuatan/penerbitan masih melalui aksi admin.
- Payment: ada sebagai ledger pembayaran manual dan memperbarui amount_paid/balance invoice.
- Receipt: belum menjadi dokumen terpisah per payment. PDF invoice yang judulnya berubah setelah pembayaran bukan receipt mandiri.
- Itinerary pesanan: belum tersedia sebagai dokumen order-level yang dihasilkan dari booking_items.
- E-voucher: belum tersedia sebagai dokumen per layanan dengan token/QR dan redemption lifecycle.
- Member Area: invoice list/detail/PDF sudah ada; belum ada dokumen pesanan terpadu.
- Dashboard Admin: booking dan invoice/payment tersedia; belum ada pengelolaan receipt, itinerary, voucher, dan redemption.

Arsitektur target:
- `invoices` + `invoice_lines`: satu invoice per order/booking, otomatis saat konfirmasi dan berisi snapshot semua item.
- `payments` + `payment_receipts`: satu receipt per payment sukses, nomor RCT tersendiri, idempotent, immutable.
- `booking_itineraries` + `booking_itinerary_items`: satu itinerary order-level dengan satu item per layanan dan rincian operasional.
- `service_vouchers`: voucher per booking_item, kode unik/QR, terms, masa berlaku, quantity, status dan audit redemption.
- API ownership: Member hanya membaca dokumen dari booking/customer miliknya; Admin mengelola lifecycle dan data operasional.
- Dokumen harus menggunakan snapshot saat penerbitan, nomor unik per periode, audit trail, serta tindakan void/amend alih-alih overwrite.
- QR tidak dianggap aman hanya karena berisi URL atau gambar; endpoint verifikasi harus mengecek token/status dan mencatat redemption secara atomik.

Status pekerjaan: audit dan spesifikasi; implementasi serta verifikasi produksi belum dilakukan. Lihat acceptance criteria terbaru di ROADMAP.md.

## Document lifecycle status — 2026-12-31
- Separate receipt lifecycle is now implemented in code: each newly recorded successful manual payment creates one immutable `payment_receipts` row and a unique `RCT` number within the same transaction.
- Admin and Member APIs expose receipt lists and separate receipt PDFs; Member access is scoped to the authenticated customer. Invoice PDF remains an invoice regardless of aggregate payment status.
- UI now presents invoice download separately from per-payment receipt downloads.
- Deployment/CI verification is pending. Historical payments are not backfilled. Automatic invoice generation at booking confirmation, itinerary, e-voucher issuance/redemption, and a complete visual redesign of the commercial invoice are not yet implemented.

## Invoice and receipt production state — 2026-12-31
- The commercial invoice PDF renderer now has a structured branded A4 layout; a receipt is a distinct PDF tied to one payment, not an invoice with a changed title.
- Every newly recorded manual payment atomically creates one receipt row and unique RCT number. Admin and Member portals have separate receipt-list/download controls; Member API enforces customer ownership.
- Production deployment `e994e044-b2a1-48e9-9342-d7990cd045ac` succeeded. `/readyz` returned 200; Admin and Member portal entry screens passed Railway browser verifiers. Backend tests, Go vet, API build, and container build passed.
- Historical payments are not backfilled. Automatic invoice issuance at booking confirmation, itinerary, e-voucher issue/redemption, and automated email/WhatsApp delivery remain unimplemented.

## Halaman Sewa Mobil — penerapan master shell dan desktop sticky panel (31 Desember 2026)
- `sewa-mobil-bali.html` tidak lagi menyertakan markup header sendiri. Shared shell menyisipkan navbar master dari `global-shell.js` dan footer master yang sama.
- Hero halaman menggunakan selector/struktur master homepage; form pencarian sewa tetap berupa konten halaman di dalam `.bt-hero-content`.
- Layout desktop memakai kolom kiri untuk armada dan informasi sampai CTA pemesanan, serta panel fasilitas 40% di kanan. Panel sticky pada top 115px dan berhenti di batas wrapper setelah section **PEMESANAN SEWA MOBIL**.
- Tablet/mobile tidak memakai sticky; layout satu kolom dipertahankan.
- Regression `scripts/rental-layout-smoke.mjs` lulus pada 390/768/1280px, termasuk sticky behavior dan stop boundary di akhir CTA pemesanan.
- GitHub Pages deploy run `52971840087` SUCCESS pada commit `48e1a44cb74941905992541977974ca17430e199`.
- Perbaikan lanjutan menghapus `inset:auto!important` yang sebelumnya mereset `top:0` dan membatalkan sticky header desktop. Browser regression membuktikan header tetap di top 0 setelah scroll 5.227px.
- Hero full-bleed mengikuti master homepage pada 390/768/1280px; desktop 436px. OUR TRANSPORT SERVICES: empat kartu satu baris desktop, dua kolom tablet/mobile.
- Rental-specific regression lulus pada semua tiga viewport. Full source validation tetap gagal pada pemeriksaan shared-shell `about-us.html` (open-search width sekitar 40%), tidak terkait rental.


## Halaman Sewa Mobil — sticky desktop dibatasi daftar armada (31 Desember 2026)
- Section Jam Operasional, FAQ, dan INFORMASI AREA LAYANAN dihapus dari konten utama.
- Informasi Zona Reguler, Di Luar Zona Reguler, dan ketentuan sebelum pemesanan ditempatkan pada panel kanan desktop di bawah fasilitas/harga termasuk.
- Wrapper dua kolom hanya mencakup daftar armada dan panel kanan. CTA pemesanan berada setelah wrapper; dengan demikian sticky berhenti pada akhir daftar mobil.
- Tablet/mobile mempertahankan susunan sebelumnya dan tidak menampilkan blok tambahan khusus desktop.
- Regression scripts/rental-layout-smoke.mjs memeriksa kondisi tersebut pada 390/768/1280px; hasil workflow/deploy dicatat setelah selesai.


## 31 Desember 2026 — Panel kanan desktop tanpa bingkai luar
- Menghilangkan border, shadow, background, dan padding pembungkus `.bt-rental-benefits-sidebar` hanya pada desktop (min-width 1025px). Kartu fasilitas, zona penjemputan, dan ketentuan tetap mempertahankan border masing-masing.
- Tablet/mobile tidak diubah; bingkai panel existing tetap dipertahankan.
- Regression menambahkan pemeriksaan frame desktop tanpa border/shadow/padding dan memastikan bingkai tablet/mobile tetap ada. Deployment menunggu hasil workflow.


## 31 Desember 2026 — Penyempurnaan proporsi kolom dan fasilitas desktop
- Kolom kanan halaman sewa mobil dipersempit menjadi 300–340px dengan jarak 40px dari kolom armada; kolom kiri memakai sisa ruang konten.
- Enam fasilitas disusun sebagai baris horizontal: ikon lebih besar di sisi kiri, judul dan deskripsi di sisi kanan. Kartu tetap memiliki border individual; wrapper kanan tetap tanpa bingkai luar.
- Perubahan hanya berlaku pada desktop mulai 1025px. Layout tablet/mobile tetap memakai aturan sebelumnya.
- Regression rental memeriksa gap 40px, lebar panel kanan 300–340px, ukuran ikon 23px, serta struktur horizontal ikon dan teks.


## 31 Desember 2026 — Batas bawah sticky mengikuti garis akhir armada
- Pada desktop, padding bawah section armada dan kolom kiri dihilangkan agar batas parent sticky berhenti tepat pada garis tipis setelah kendaraan terakhir, bukan melewati garis tersebut.
- Jarak horizontal antarkolom dipertahankan konsisten 40px. Pada mobile/tablet tidak ada sticky kanan; susunan bertumpuk dan jarak vertikal yang sudah ada tetap dipertahankan.
- Regression test mengukur posisi garis akhir daftar armada terhadap batas bawah kolom kiri dan memeriksa gap desktop 40px.


## 31 Desember 2026 — Jarak akhir armada, batas sticky, dan CTA
- Garis tipis akhir daftar mobil menjadi acuan jarak: panel sticky desktop berhenti 50px sebelum garis.
- Daftar armada memiliki ruang 50px setelah garis; CTA dimulai tepat 50px setelah garis yang sama (bukan 100px akibat margin ganda).
- Ruang 50px antara garis dan CTA berlaku pada seluruh ukuran layar; sticky clearance 50px hanya berlaku pada desktop. Tablet/mobile tetap tanpa sticky.
- Regression mengukur posisi panel terhadap divider, jarak garis-ke-CTA 50px, serta responsif desktop/tablet/mobile.


## 31 Desember 2026 — Refactor layout armada dan garis batas sticky desktop
- CSS layout sewa mobil dirapikan: aturan grid/sidebar, ukuran kolom 300–340px, gap 40px, ikon 23px, dan zona/ketentuan desktop dikonsolidasikan dalam satu blok responsif; override layout duplikat di ujung stylesheet dihapus. Tidak ada JavaScript baru untuk mengatur geometri.
- Desktop memakai elemen divider `.bt-fleet-list-end` yang sama dari daftar kendaraan, diperlebar melintasi gutter 40px dan kolom kanan. Tidak ada garis kedua/pseudo-element yang bertumpuk.
- Panel sticky berhenti 50px di atas divider bersama. Grid berakhir 50px di bawah divider, dan CTA dimulai tepat 50px setelah divider. Sticky tetap terikat pada tinggi daftar armada, bukan konten lain.
- Mobile/tablet tetap memakai urutan dan styling existing tanpa pseudo-divider lintas kolom dan tanpa sticky.
- Regression browser mengukur lebar divider bersama, keselarasan terhadap garis akhir fleet, jarak panel dan CTA 50px, serta viewport 390/768/1280px.
- Implementation detail: the divider remains the existing `.bt-fleet-list-end` element rendered with the vehicle list; on desktop its width spans the 40px gutter and 340px sidebar. No extra pseudo-element or JavaScript geometry handler is introduced.

- Perubahan hanya CSS/HTML cache dan regression test; tidak menambah JavaScript runtime, request jaringan, font, gambar, atau metadata SEO.


## 31 Desember 2026 — Ruang garis Area Penjemputan
- Pada panel kanan desktop halaman sewa mobil, garis pemisah di atas **Area Penjemputan** kini memiliki jarak 30px di atas (margin section) dan 30px di bawah (padding sebelum judul).
- Perubahan dibatasi pada aturan desktop `.bt-rental-side-zones`; struktur panel, sticky boundary armada, CTA, dan layout tablet/mobile tidak diubah.
- Regression rental memeriksa computed margin-top dan padding-top masing-masing 30px pada desktop.


## 31 Desember 2026 — Jarak kartu armada terakhir ke garis batas
- Jarak visual terukur antara kartu kendaraan terakhir (termasuk kartu Bus 40 Seat) dan garis `.bt-fleet-list-end` pada desktop ditetapkan tepat 50px. Karena ada 11px ruang bawaan di struktur daftar, nilai margin CSS desktop disetel 39px agar hasil geometrisnya tepat 50px.
- Jarak 50px dari garis ke akhir kolom kiri tetap dipertahankan; posisi sticky kanan dan batas sticky 50px di atas garis tidak berubah. Tablet/mobile tetap menggunakan aturan responsif sebelumnya.
- Regression rental kini mengukur jarak aktual kartu kendaraan terakhir ke garis dan mensyaratkan 50px.


- 31 Desember 2026: Admin workspace Armada diperbarui dengan cache-buster baru `fleet-calendar-live-20261231-1` pada `admin/index.html`; deployment Railway production `911d3bf2-1e60-4bc8-bb04-ccef95bcda37` SUCCESS pada commit `46fe795fba7be6d8ab288b92b98ae65bb4da4c1c`. Penyebab dashboard tampak belum berubah: versi query `workspaces.js` sebelumnya tidak ikut dinaikkan sehingga browser dapat memakai JavaScript lama dari cache. Browser end-to-end masih perlu dikonfirmasi pada sesi pengguna.


## 1 Januari 2027 — Foto thumbnail katalog sewa mobil

- Dua belas foto kendaraan yang sebelumnya berada di root repository dipindahkan secara Git ke `assets/images/` dengan nama file deskriptif dan konsisten: awalan `sewa-mobil-`, merek/model, dan `bali`.
- `assets/js/pages/private-transport-form.js` menghubungkan foto Calya, Avanza, Ertiga, Xpander, Innova Reborn, Innova Zenix, Denza, Alphard, Lexus LM 500, Hiace Premio, Hiace 14 seat, dan Isuzu Elf 18 seat ke properti `image` pada data armada.
- Pemakaian terbatas pada elemen gambar kartu kendaraan katalog sewa mobil. Tidak ada perubahan pada hero, banner, detail kendaraan, harga, atau logika ketersediaan.
- Foto bus dan Toyota Rush belum tersedia dari unggahan ini; keduanya tetap memakai placeholder kartu yang sudah ada.
- Gambar asli dipertahankan tanpa kompresi atau penggantian konten. Alt text kartu tetap dihasilkan dari nama kendaraan dan konteks layanan sewa mobil di Bali.
- Perlu verifikasi deployment GitHub Pages dan tampilan kartu setelah commit.


## 1 Januari 2027 — Perbaikan foto kartu armada
- Memperbaiki cache-buster script rental agar browser mengambil `private-transport-form.js` versi terbaru; sebelumnya HTML masih menunjuk versi query lama sehingga browser dapat terus memakai mapping gambar yang tersimpan di cache.
- Placeholder nama kendaraan sekarang hanya tampil ketika foto tidak ditetapkan atau gagal dimuat. Saat foto berhasil dimuat, teks fallback tidak lagi menumpuk di atas foto.
- JavaScript menangani event `load` dan `error` pada setiap thumbnail; tidak mengubah hero, banner, struktur kartu, harga, maupun ketersediaan.
- Verifikasi setelah deploy: cek URL aset GitHub Pages dan regression browser pada katalog rental.


## 1 Januari 2027 — Pembersihan frame foto armada dan inset desktop
- Kolom armada desktop diberi inset horizontal 10px agar isi tidak menempel pada tepi area konten; tablet dan mobile tidak diubah.
- Markup kartu tidak lagi menampilkan ikon gambar atau teks SEO/nama file di atas foto. Foto gagal dimuat disembunyikan agar tidak memunculkan ikon broken-image atau teks alt di frame.
- Menghapus seluruh aturan CSS khusus Toyota Calya yang bertumpuk/duplikat. Calya kini memakai markup, handler gambar, dan perlakuan frame yang sama dengan seluruh kendaraan.
- Memperbarui cache-buster stylesheet. Harga, ketersediaan, tautan detail, dan struktur katalog tidak diubah.

- Pemeriksaan CI awal menangkap satu kesalahan konkatenasi kelas setelah penghapusan penanda khusus Calya; sintaks telah dikoreksi sebelum deployment final.


## 1 Januari 2027 — Foto Toyota Fortuner dan Toyota Rush
- Dua foto baru yang diunggah pada root repository dipindahkan ke `assets/images/` dengan nama `sewa-mobil-toyota-fortuner-bali.jpg` dan `sewa-mobil-toyota-rush-bali.jpg`; file sumber JPG tetap dipertahankan tanpa perubahan konten.
- Properti `image` pada data kendaraan Toyota Fortuner dan Toyota Rush di `assets/js/pages/private-transport-form.js` kini menunjuk ke aset tersebut. Kedua foto hanya digunakan pada thumbnail kartu katalog halaman sewa mobil.
- Cache-buster script pada `sewa-mobil-bali.html` diperbarui. Harga, kategori, tautan detail, markup kartu, CSS, hero, dan aturan ketersediaan tidak diubah.
- Perlu verifikasi CI, GitHub Pages deployment, serta respons HTTP kedua aset dan halaman publik setelah commit.


## 1 Januari 2027 — Penyesuaian frame foto kendaraan khusus desktop
- Hanya pada breakpoint desktop (min-width 1025px), kolom foto kartu armada diperlebar dengan menggeser batas kanan track gambar 20px dan memberi inset kiri 10px dari border kartu. Kolom informasi kendaraan mengikuti track yang lebih lebar sehingga konten bergeser ke kanan secara proporsional.
- Aturan mobile dan tablet tidak diubah: margin foto tetap 0, grid card dan object-position tetap memakai desain responsif yang sudah ada. Tablet tetap memakai foto penuh sesuai lebar track aslinya.
- Cache-buster stylesheet diperbarui dan `scripts/rental-layout-smoke.mjs` diberi pemeriksaan geometri frame desktop serta pemeriksaan bahwa mobile/tablet tetap tanpa inset tambahan.
- Tidak mengubah foto, crop, harga, isi kartu, navigasi, atau logika ketersediaan.


## 1 Januari 2027 — Urutan mobile rental, inset foto, dan hover kartu armada
- Mobile/tablet menampilkan katalog armada tepat setelah hero; panel **Fasilitas dan Harga Termasuk** mengikuti daftar mobil, bukan dipindahkan ke atasnya oleh `order:-1`.
- Pada mobile, frame foto diberi inset kiri 8px dengan penyesuaian track grid agar lebar gambar tetap proporsional dan isi kartu tidak keluar layar. Tablet dan desktop tidak menerima inset mobile.
- Hover kartu kendaraan desktop dibuat tenang: tidak ada gerakan naik atau zoom gambar; hanya perubahan border dan shadow yang sangat ringan. Aturan hover kendaraan lama yang bertumpuk dihapus.
- JavaScript katalog tidak diubah karena hanya mengelola data, harga, filter, dan ketersediaan; urutan serta geometri sepenuhnya ditangani HTML/CSS. Tidak ditambahkan handler layout baru.
- Regression Playwright diperluas ke viewport 320, 360, 390, 768, dan 1280px untuk memeriksa overflow, urutan panel, inset foto, dan hover tanpa zoom.
- Status CI dan deployment Pages dicatat setelah workflow commit ini selesai.


## 1 Januari 2027 — Koreksi lebar intrinsik kolom armada mobile
- Regression pada 320–390px menemukan `.bt-rental-main-column` mewarisi `align-self:start` dari desktop; pada flex-column mobile hal ini membuat lebar kolom mengikuti intrinsic/max-content (hingga sekitar 456px) walaupun wrapper hanya 296px.
- Aturan mobile sekarang mengembalikan kolom armada dan panel fasilitas ke `align-self:stretch;width:100%;min-width:0`, sehingga keduanya mengikuti lebar kontainer secara nyata, bukan sekadar menyembunyikan overflow dokumen.
- Regression menambahkan assertion lebar kolom armada, panel fasilitas, dan kartu kendaraan terhadap lebar kontainer pada viewport 320, 360, dan 390px.


## 1 Januari 2027 — Status verifikasi dan deployment layout rental mobile
- [x] Regression Playwright halaman rental lulus pada viewport 320, 360, 390, 768, dan 1280px. Pemeriksaan mencakup lebar kolom utama/panel/kartu terhadap kontainer, tidak ada horizontal overflow, urutan fleet sebelum fasilitas, inset foto mobile, dan hover desktop tanpa transform/zoom.
- [x] JavaScript syntax dan route/content reference checks lulus.
- [x] GitHub Pages deployment run `53022149322` SUCCESS pada commit `d7997d598b1e1c19dbf1288746915b2022ba9d9e`; URL publik: `https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html`.
- [x] Bali Trans SEO Monitor run `53022149679` SUCCESS.
- [ ] Workflow validasi sumber keseluruhan run `53022149365` masih gagal pada regression shared shell yang sudah ada: `about-us.html` open search tidak memenuhi proporsi sekitar 40% secondary navbar. Langkah regression rental pada workflow yang sama telah lulus; kegagalan tersebut bukan berasal dari halaman sewa mobil.
