## 31 Desember 2026 — Kalender operasional armada terpadu

- [x] Menambahkan alasan blokir non-transaksi: pesanan dari luar website dan kendala sopir/kesiapan operasional, selain perawatan, pemakaian internal, dan blokir umum.
- [x] Blokir tetap berada di `fleet_unit_blocks`; tidak membuat booking, invoice, kuitansi, payment, atau ledger Finance.
- [x] Kalender unit fisik ditampilkan di workspace Armada; daftar booking dan blokir dibaca dari kalender yang sama. Model calendar lama disembunyikan dari alur operasional utama.
- [x] Ketersediaan publik rental dihitung dari unit fisik aktif, alokasi booking, blokir unit, dan blokir model legacy. Model tanpa unit fisik aktif tidak dianggap tersedia.
- [x] Lead time awal booking website dihitung per unit: H-2 untuk kendaraan non-bus dan H-5 untuk kategori Bus/Super Bus. Setelah jadwal sebelumnya selesai, tanggal berikutnya dapat dijual mulai hari kalender setelah selesai.
- [x] Booking yang dimasukkan Admin melewati cutoff awal sehingga Admin dapat membuat jadwal operasional pertama.
- [x] Migration 032 menambah alasan blokir; migration 033 menegakkan satu unit fisik non-pensiun per model untuk tahap operasional awal.
- [x] Backend CI lulus pada commit `656f3bfbc3df3bf2e5160575689c67e20ed6ea59`: Go tests, go vet, API build, production container build, dan JavaScript syntax.
- [x] Railway deployment production `05e88e16-8fff-41d4-bf9b-f8a0f686d7b8` SUCCESS; replica healthcheck berhasil. Migrasi 032/033 berjalan pada startup sebelum server aktif.
- [x] GitHub Pages deployment run `52988302735` SUCCESS.
- [ ] Browser end-to-end Admin dan pengujian langsung endpoint availability masih perlu dilakukan. Source validation masih gagal pada navbar `about-us.html` (isu lama di luar perubahan kalender).



## 2026-12-31 — Production release verification
- Railway deployment 36a05ecd-de4a-4ef7-9987-27f991f361d6 is SUCCESS for commit 5fd7631615b755762e5840d257c85ed953628bac.
- Backend CI passed race-enabled tests, Go vet, API build, and production container build. PostgreSQL migrations 029–031 applied successfully.
- Verified /readyz HTTP 200; Admin and Member entry pages; locally bundled QR asset HTTP 200; public voucher verification route's not-found behavior for unknown codes.
- Integration tests cover automatic invoice/itinerary/voucher creation on confirmation, one-click idempotent document repair, and cancellation handling. Test fixtures and issued invoices are cleaned up after tests.
- Authenticated live document download was not browser-tested with a real customer account; no real booking/payment was created. Email/WhatsApp delivery remains manual until providers are configured.
- An unrelated pre-existing shared navbar layout test for about-us.html remains failing; Pages deploy itself succeeded.

## 2026-12-31 — Automatic invoice, itinerary, voucher, and historical receipt backfill
- Added automatic invoice creation/issue in the booking confirmation transaction. It reuses an existing draft and avoids creating duplicate commercial invoices for a booking.
- Added migration 030 to create one RCT receipt for each historical succeeded payment that lacks one, calculate balance-after in payment order, and reconcile receipt numbering sequences.
- Added order-level itinerary and per-booking-item service vouchers. Itinerary derives from booking_items; operational fields are admin-editable. Vouchers are pending payment until the invoice is fully paid, then become redeemable within their service window. Partial quantity redemption is audited and idempotent.
- Added member booking document collection with ownership checks, itinerary/voucher PDF endpoints, public minimal voucher verification, local QR rendering in Member Area, and Admin controls for operational itinerary details and voucher redemption.
- Added one-click repair for existing confirmed/completed bookings that predate automatic document issuance.
- Migrations: `029_booking_documents.sql`, `030_backfill_payment_receipts.sql`, `031_voucher_redemption_idempotency.sql`. CI, production migration, Railway deployment, and live document-flow verification remain pending; do not describe this release as deployed yet.

## 31 Desember 2026 — audit gap dokumen booking, pembayaran, itinerary, dan e-voucher

Audit kode pada `main` commit `7f7bd243a838eb0bbc9ef21e7397c9f48bafdbdd`:
- Booking dan booking_items sudah menjadi sumber data layanan/jadwal/harga.
- `createBookingInvoice` masih dipicu manual dari Dashboard Admin; invoice tidak otomatis diterbitkan pada perubahan status booking.
- `recordManualPayment` menyimpan satu transaksi ke `payments` dan mengubah `invoices.amount_paid/status`; belum ada receipt record immutable dengan nomor sendiri per transaksi.
- `memberInvoicePDF` membuat satu PDF invoice dan mengubah heading menjadi `KUITANSI PEMBAYARAN` bila amount_paid > 0. Ini tidak dapat mewakili dua kuitansi terpisah untuk DP dan pelunasan.
- Member API hanya memiliki koleksi invoice dan PDF invoice. Tidak ada API dokumen order terpadu untuk receipt, itinerary booking, dan service voucher.
- Dashboard invoice panel masih memerlukan aksi buat/terbitkan invoice; belum mengelola itinerary dan redemption voucher.
- Belum ada dasar untuk mengklaim QR voucher dapat diverifikasi atau layanan telah ditebus.

Keputusan arsitektur untuk implementasi berikutnya:
1. Invoice otomatis dari booking yang telah dikonfirmasi; seluruh baris diturunkan dari booking_items. Draft boleh ada sebelum konfirmasi, tetapi tidak perlu input ulang.
2. Receipt one-to-one terhadap payment sukses dengan sequence `RCT`, immutable snapshot, unique payment_id, dan idempotency.
3. Itinerary order-level dengan itinerary_items per booking_item dan kolom operasional yang dapat dilengkapi admin.
4. Service voucher per booking_item dengan unique public code/token hash, QR yang menunjuk endpoint verifikasi server-side, terms, valid window, quantity, dan status redemption.
5. Satu API/halaman Dokumen Pesanan Member dan satu panel Dokumen pada detail booking Admin.
6. Audit event untuk issue, void, amend, redeem, dan refund; dokumen terbit tidak ditimpa.
7. Tidak menerbitkan dokumen pajak resmi tanpa data legal perusahaan yang terverifikasi.

Status: AUDIT DAN SPESIFIKASI SAJA. Belum ada perubahan kode/migrasi untuk lifecycle ini pada commit audit. Jangan menandai acceptance criteria selesai sebelum tes, deploy, dan transaksi produksi terverifikasi.

## 2026-12-31 — Separate payment receipts
- Implemented migration `028_payment_receipts.sql` and an immutable `payment_receipts` ledger, one receipt per payment, with a unique receipt number using the existing `receipt` document-number policy (`RCT-YYYYMM-####`).
- Manual payment persistence and receipt creation are atomic. The existing payment idempotency key prevents duplicate receipt issuance on retries.
- Added distinct Admin/Member receipt-list and receipt-PDF routes, including member ownership checks. Updated Admin booking documents and Member Area to distinguish invoice PDF from receipt PDFs.
- The invoice PDF handler no longer changes an invoice into a receipt based on aggregate amount paid.
- Status: code committed; CI and Railway deployment verification pending. Historical payments are not backfilled. Full invoice visual redesign and automatic invoice issuance, itinerary, and e-voucher workflows remain open.

## 2026-12-31 — Invoice/receipt release
- Replaced the line-only PDF presentation with a structured A4 commercial-document layout: branded masthead, document number, customer panel, item rows, prominent totals/received/balance, and footer. Receipt PDF uses the same visual system but remains a separate payment-specific document.
- `payment_receipts` migration, atomic one-per-payment receipt creation, idempotent replay protection, Admin/Member list and PDF endpoints, ownership guard, and portal download controls are now implemented.
- Verification: backend CI for `fc9a144cb5e4de2752b7cbdd561e4c2f3d7f9111` passed Go tests, `go vet`, API build, and production container build. Railway deployment `e994e044-b2a1-48e9-9342-d7990cd045ac` is SUCCESS; `/readyz` HTTP 200; browser verifiers passed Admin and Member sign-in entry pages.
- Remaining: no backfill for old payments; automatic invoice creation, itinerary, e-vouchers, and customer delivery automation are not part of this release.

## 31 Desember 2026 — Migrasi halaman Sewa Mobil ke master shell
- Menghapus header HTML legacy dari `sewa-mobil-bali.html`; navbar dan footer kini sepenuhnya mengikuti shared shell.
- Mengganti hero tiruan `.bt-home-hero` dengan struktur `.bt-hero` master dan mempertahankan form tanggal, tanggal kembali, jumlah penumpang, serta tombol pencarian sebagai konten khusus.
- Mengubah susunan konten desktop menjadi 60/40: armada dan konten lanjutan hingga CTA pemesanan di kiri, panel fasilitas/harga termasuk di kanan.
- Panel kanan sticky di bawah navbar dan dibatasi oleh wrapper sampai akhir section **PEMESANAN SEWA MOBIL**. Tablet/mobile kembali ke alur satu kolom tanpa sticky.
- Browser regression khusus rental lulus pada 390px, 768px, dan 1280px; panel 40% terbukti sticky sampai batas section pemesanan dan non-sticky pada tablet/mobile.
- GitHub Pages deploy run `52971840087` SUCCESS pada commit `48e1a44cb74941905992541977974ca17430e199`.
- Memperbaiki sticky navbar: deklarasi shorthand `inset:auto!important` pada shared shell ternyata mereset `top:0`; deklarasi tersebut dihapus sehingga sticky benar-benar bertahan saat scroll.
- Hero full-bleed dan ukuran/struktur master homepage diuji pada 390/768/1280px.
- Empat kartu OUR TRANSPORT SERVICES kini satu baris pada desktop dan dua kolom pada tablet/mobile.
- Rental regression lulus untuk sticky header (posisi top 0 setelah scroll), full-width hero, serta 4 kolom desktop. Full source validation tetap terhenti pada pemeriksaan unrelated `about-us.html`.


## 31 Desember 2026 — Penyederhanaan konten sewa mobil dan sticky boundary armada
- Menghapus blok Jam Operasional, FAQ, dan INFORMASI AREA LAYANAN dari sewa-mobil-bali.html.
- Memindahkan Zona Reguler, Di Luar Zona Reguler, serta SEBELUM MELAKUKAN PEMESANAN ke panel kanan khusus desktop.
- Memisahkan CTA pemesanan dari wrapper dua kolom sehingga batas sticky panel kanan mengikuti akhir daftar mobil, bukan akhir CTA pemesanan.
- Menjaga susunan mobile/tablet; blok tambahan sidebar disembunyikan pada lebar hingga 1024px.
- Menambahkan assertion regression untuk section yang dihapus, isi panel kanan, dan stop boundary sticky di ujung fleet list. Menunggu CI dan Pages deployment.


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
