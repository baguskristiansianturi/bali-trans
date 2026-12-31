## 31 Desember 2026 — penyelesaian alur Admin, Member Area, invoice, dan kuitansi

- [x] Pendaftaran akun Member Area mewajibkan nama lengkap, email, nomor WhatsApp, dan password; validasi diterapkan pada UI dan backend. Login tetap menerima email atau nomor WhatsApp.
- [x] Admin dapat membuat booking, menerbitkan invoice, mencatat pembayaran, lalu mengunduh PDF dokumen terbaru. PDF menampilkan kuitansi pembayaran ketika pembayaran telah tercatat.
- [x] Member Area menampilkan invoice terbit milik customer dan menyediakan unduhan PDF; label unduhan berubah menjadi kuitansi ketika sudah ada pembayaran.
- [ ] Verifikasi CI, deploy Railway, dan browser verifier untuk perubahan ini.
- [ ] Uji transaksi terautentikasi end-to-end dengan data uji: booking admin → invoice → pembayaran/DP → PDF kuitansi → invoice terlihat pada akun Member Area yang sama.
- [ ] Integrasi email otomatis belum aktif; WhatsApp masih berupa handoff manual. Jangan mengklaim invoice telah terkirim otomatis.
- [ ] Integrasi Google Sign-In untuk review dan relasi satu review ke beberapa item/produk dalam satu pesanan masih menjadi pekerjaan lanjutan; review saat ini masih terikat ke satu booking item.


## 31 Desember 2026 — jalur akun dan checkout melalui Member Portal

- [x] Tautan akun pada shared shell diarahkan ke Member Portal yang disajikan bersama Go API agar cookie sesi dan API same-origin.
- [x] URL lama `member-area.html` diarahkan ke Member Portal.
- [x] CTA Booking Bedugul dan URL lama `bedugul-booking.html` diarahkan ke Member Portal dengan produk Bedugul terpilih.
- [x] Member Portal membaca parameter produk dan membuka tab pemesanan setelah login/registrasi.
- [ ] Menunggu validasi browser dan deployment backend Railway untuk perubahan terbaru; setelah itu uji pendaftaran WhatsApp, login, dan checkout end-to-end pada origin produksi.


## 31 Desember 2026 — akun pelanggan dengan WhatsApp sebagai identitas login

- [x] Email akun dibuat opsional; minimal salah satu identitas email atau email atau nomor WhatsApp (minimal salah satu); nomor WhatsApp unik jika digunakan.
- [x] Login member menerima email atau nomor WhatsApp pada satu kolom identitas.
- [x] Nomor WhatsApp ternormalisasi disimpan pada akun dan profil pelanggan; perubahan profil memperbarui keduanya.
- [x] Form member area menampilkan email sebagai opsional dan WhatsApp sebagai wajib.
- [ ] Menjalankan Go unit/integration tests, browser smoke member area, lalu memverifikasi migrasi dan deployment backend sebelum mengaktifkan pemesanan member secara publik.

## 31 Desember 2026 — Ritme section halaman Private Tour Bali

- [x] Menetapkan jarak 60px antararea konten dari delapan bagian yang diminta: Pilihan Liburan di Bali, Pilih Layanan Perjalanan, Kenali Setiap Pilihan, Alasan Memilih Bali Trans, Langkah Pemesanan, bantuan menentukan pilihan, Informasi Layanan, dan CTA penutup.
- [x] Mengimplementasikan ritme 30px padding bawah section sebelumnya + 30px padding atas section berikutnya; section pertama mendapat 60px dari hero.
- [x] Menyamakan jarak desktop, tablet, dan mobile tanpa mengecilkan spacing pada breakpoint kecil.
- [x] Meratakan judul seluruh section ke kiri, termasuk heading pada section FAQ dan CTA penutup.
- [x] Menetapkan jarak 60px sebelum container bantuan “Perlu bantuan menentukan pilihan?” dari langkah pemesanan.
- [x] Memperluas browser regression Private Tour untuk mengukur padding section, jarak pembuka/penutup, alignment heading, dan overflow pada viewport 320/390/768/1280px.
- [ ] Menunggu hasil validasi browser dan deployment GitHub Pages; belum mengklaim tampilan live terverifikasi.

## 31 Desember 2026 — Hero dan pembuka konten Private Tour Bali

- [x] Menyamakan fondasi hero private-tour-bali.html dengan homepage: background full-width, overlay, container master, isi rata kiri, lebar konten 70% desktop dan 100% mobile.
- [x] Menggunakan gambar hero yang sama dengan homepage agar struktur visual menjadi satu acuan.
- [x] Tidak membawa search bar homepage ke hero halaman dalam; hero tetap memakai satu CTA menuju tiga pilihan layanan dan tiga penanda layanan.
- [x] Memperjelas copy pembuka agar langsung menerangkan sewa mobil dengan supir, Full Day Tour, dan paket wisata beberapa hari.
- [x] Menambahkan browser regression khusus pada viewport 320, 390, 768, dan 1280px untuk proporsi hero, ketiadaan search, CTA, penanda layanan, copy pembuka, dan overflow.
- [ ] Menunggu validasi browser dan deployment GitHub Pages sebelum mengklaim hasil live terverifikasi.

## 31 Desember 2026 — Promo Transport Hiace Commuter

- [x] Mengganti kartu promo transport dari Toyota Avanza menjadi Toyota Hiace Commuter.
- [x] Mengikuti data armada pada `assets/js/pages/private-transport-form.js`: harga normal Rp1.100.000/hari dan harga diskon Rp900.000/hari.
- [x] Mengganti teks generik di bawah judul dengan harga normal tercoret, harga promo, dan satuan per hari pada homepage serta halaman Semua Promo.
- [x] Mengarahkan kartu promo ke halaman kanonis `sewa-mobil-bali.html` dan menggunakan foto Toyota Hiace Commuter.
- [x] Menambahkan regression assertion untuk nama kendaraan, harga, satuan, teks alternatif gambar, dan tujuan tautan pada viewport 320, 390, 768, dan 1280px.
- [ ] Menjalankan validasi browser penuh dan memeriksa deployment GitHub Pages; belum mengklaim verifikasi visual live.

## 31 Desember 2026 — pembaruan 12 kartu Aktivitas Seru di Bali

- [x] Mengganti daftar lama menjadi 12 aktivitas sesuai urutan permintaan: Mt Batur Jeep Sunrise, Bali Swing, Bali Zoo, White Water Rafting, Trekking, Bali Safari and Marine Park, Bali Spa Massage, Scuba Diving, Adventure Parasailing, Watching Dolphin, ATV Ride, dan Bali Zoo – Animal Encounter.
- [x] Menggunakan foto yang relevan untuk masing-masing aktivitas dan teks alternatif yang mengikuti nama kartu.
- [x] Menandai seluruh harga sebagai perkiraan sementara dalam rupiah per orang.
- [x] Memperluas browser regression agar memeriksa jumlah, urutan, label harga, alt text, dan URL gambar pada viewport 320, 390, 768, dan 1280px.
- [x] Deployment GitHub Pages berhasil pada commit `c602679b29c4838e71d1d951590d2527c6ace4d2`.
- [ ] Validasi penuh gagal sebelum homepage smoke dijalankan: regression shared-shell pada `about-us.html` gagal di assertion lebar search navbar (40% shell). Pemeriksaan sintaks dan SEO Monitor berhasil; validasi urutan/gambar 12 kartu belum terkonfirmasi melalui browser.

## 31 Desember 2026 — jarak vertikal seluruh section homepage

- [x] Menetapkan ritme jarak 60px di antara konten section Promo, Destinasi, Aktivitas, Pilihan Perjalanan, Blog Bali Trans, dan Mengapa Memilih Bali Trans.
- [x] Menetapkan jarak awal 60px dari navigasi kategori ke section Promo.
- [x] Menetapkan jarak 60px dari konten manfaat terakhir ke footer bersama.
- [x] Menggunakan satu aturan padding section yang konsisten untuk desktop, tablet, dan mobile; menghapus override mobile yang sebelumnya memperkecil jarak.
- [x] Memperluas homepage browser regression untuk memeriksa urutan, padding, dan jarak 60px pada viewport 320, 390, 768, dan 1280px.
- [x] Deployment GitHub Pages berhasil untuk commit perubahan spacing; SEO Monitor juga berhasil.
- [ ] Browser regression homepage belum dijalankan karena workflow berhenti lebih awal pada regression shared-shell yang gagal di halaman `about-us.html` (assertion lebar search navbar); kegagalan tersebut berada di luar perubahan homepage spacing.

# 31 Desember 2026 — perbaikan navbar kedua desktop dan perilaku homepage

- [x] Deteksi hero untuk auto-open search dilakukan secara dinamis, termasuk setelah SPA memasukkan konten homepage; homepage tidak lagi kehilangan pemicu scroll karena hero belum ada saat shared shell diinisialisasi.
- [x] Search saat scroll tetap memakai satu form yang sama di baris navigasi kedua, tepat di sebelah Thing to Do; tidak membuat search bar baru pada baris navbar utama.
- [x] Saat hero kembali terlihat, pencarian otomatis menutup; hover, klik, Escape, dan dismiss manual tetap memakai kontrol yang sama.
- [x] Navbar kedua disembunyikan sepenuhnya pada viewport mobile; tinggi header mobile menjadi satu baris 55px.
- [x] Menambahkan regression browser untuk memastikan navbar kedua tidak tampil di mobile, search homepage terbuka saat hero terlewati di desktop, form tetap berada di baris kedua, dan search menutup saat kembali ke hero.
- [ ] Menjalankan browser regression/CI, memverifikasi GitHub Pages deployment, lalu memeriksa hasil live desktop dan mobile.

# 31 Desember 2026 — pencarian inline pada navbar kategori

- [x] Menambahkan ikon search SVG abu-abu di sisi kiri tautan Thing to Do pada baris navigasi kedua.
- [x] Klik ikon membuka kolom pencarian secara horizontal dengan garis bawah tipis; tidak menggunakan border kotak atau latar.
- [x] Tautan kategori bergeser ke kanan mengikuti ruang pencarian dan tetap berada dalam batas container navbar.
- [x] Escape menutup pencarian; input menerima kata kunci dan submit meneruskan pencarian ke halaman tur melalui parameter q.
- [ ] Menjalankan regression browser desktop/mobile, validasi keseluruhan, dan memverifikasi deployment GitHub Pages.

# 31 Desember 2026 — konsistensi mega menu seluruh halaman

- [x] Menormalisasi varian header server-rendered lama agar memakai secondary navigation dan mega menu bersama yang sama.
- [x] Memastikan empat pemicu hover/focus dan panel mega menu hadir di seluruh halaman yang memakai shared shell.
- [x] Memperbaiki regression test untuk memeriksa keberadaan mega menu pada semua varian header.
- [ ] Menjalankan ulang browser regression test penuh dan memeriksa deployment terbaru.

# 31 Desember 2026 — tipografi dan mega menu navbar

- [x] Menurunkan ketebalan teks tautan secondary navigation dari 550 menjadi 450 tanpa mengubah tinggi baris 40px atau area tautan 30px.
- [x] Mengaktifkan mega menu desktop berbasis hover dan keyboard focus pada keempat kategori navigasi.
- [x] Menata panel dropdown menjadi beberapa kolom kategori dengan area pengantar dan feature panel, mengambil inspirasi pola kategori Klook tanpa menyalin identitas visualnya.
- [x] Menambahkan perilaku Escape, penutupan saat pointer meninggalkan panel, dan status aksesibilitas aria-expanded.
- [x] Menjaga mobile tetap memakai navigasi geser horizontal tanpa mega menu hover.
- [ ] Menjalankan regression test desktop/mobile dan memverifikasi deployment GitHub Pages.

# 31 Desember 2026 — navbar dua tingkat

- [x] Menata navbar menjadi dua baris: baris utama 55px dan baris navigasi kategori 40px (total 95px).
- [x] Menambahkan tautan Thing to Do in Bali, Popular Tours, Popular Destinations, dan Culture and Budaya pada baris kedua.
- [x] Menjaga logo dan kontrol utama tetap pada baris pertama; tautan baris kedua memiliki area interaksi 30px dan tanpa dekorasi tombol.
- [x] Menyediakan rail horizontal yang dapat digeser pada layar mobile tanpa menyebabkan overflow halaman.
- [ ] Menjalankan regression test shared-shell, memeriksa navigasi desktop/mobile, dan memastikan deployment GitHub Pages terbaru.

# 31 Desember 2026 — proporsi navbar global

- [x] Mengurangi tinggi bidang/background navbar desktop dari 68px menjadi 60px dan mobile dari 58px menjadi 54px.
- [x] Mempertahankan ukuran logo, ikon, dan teks/kontrol lain di dalam navbar.
- [x] Menghilangkan border dan latar tombol pada pemilih bahasa; bobot teks menjadi 500 dan ukuran 12px agar setara dengan menu utilitas.
- [x] Mendekatkan jarak ikon ke label Recently viewed, Wishlist, Blog, Help, dan Log in menjadi 4px tanpa membuatnya berhimpitan.
- [x] Menambahkan pemeriksaan browser untuk tinggi navbar dan ukuran logo pada seluruh halaman shared-shell, serta pemilih bahasa dan jarak ikon-label pada halaman yang memang menampilkan kontrol tersebut.
- [x] Memperbaiki regression test agar tidak menganggap kontrol bahasa/utilitas wajib ada pada halaman mandiri yang memakai varian header berbeda.

## 31 Desember 2026 — jarak pencarian dan hashtag hero homepage

- [x] Memberi jarak vertikal 40px antara search bar dan baris topik di bawahnya pada desktop maupun mobile.
- [x] Mengganti shortcut berikon dan berbingkai menjadi empat hashtag teks tanpa border, latar tombol, atau padding tombol: `#MUSLIMTOURBALI`, `#FAMILYTRIP`, `#TOURPACKAGES`, `#ITINERARY`.
- [x] Memperbarui browser smoke test untuk memeriksa jarak 40px, urutan hashtag, dan ketiadaan tampilan tombol.
- [ ] Menjalankan validasi browser/CI dan memastikan deployment Pages terbaru.

## 31 Desember 2026 — perbaikan struktur konten hero homepage

- [x] Mempertahankan `.bt-hero-copy` sebagai container luar `.bt-wrap` dengan lebar dan batas kiri/kanan mengikuti master shell.
- [x] Memindahkan batas lebar 60% ke elemen isi bagian dalam `.bt-hero-content`, tanpa centering atau pergeseran horizontal.
- [x] Pada layar mobile, elemen isi memakai lebar shell yang tersedia; hero background tetap full-width.
- [x] Mempertahankan heading desktop 44px/600 dan deskripsi 16px, termasuk layar sangat kecil.
- [x] Memperluas browser regression test untuk memastikan lebar 60% desktop dan alignment shell pada 320/390/768/1280px.
- [ ] Validasi CI dan deployment GitHub Pages untuk commit cache-bust terbaru; pemeriksaan visual URL live belum dapat dilakukan melalui kanal browser yang tersedia.

## 30 Desember 2026 — penyatuan grid homepage dengan master shell

- [x] Menghapus override gutter homepage mobile yang membuat tepi konten berbeda dari navbar/footer; `.bt-wrap` kini memakai rumus lebar dan gutter master shell pada seluruh breakpoint.
- [x] Hero tetap full-width; isi hero mengikuti batas container homepage yang sama dengan logo/navbar, section, dan footer tanpa inset khusus atau geser manual.
- [x] Menghapus deklarasi `width:100%`, `max-width:none`, dan `margin:0` pada `.bt-hero-copy` yang sebelumnya menimpa ukuran serta centering otomatis `.bt-wrap` karena kedua class berada pada elemen yang sama.
- [x] Memindahkan aturan jarak bawah section manfaat mobile setelah aturan padding section mobile agar jarak 50px tidak tertimpa shorthand CSS.
- [x] Memakai ulang browser regression tests yang sudah ada untuk menguji keselarasan hero pada 320/390/768/1280px serta jarak footer 70px desktop dan 50px mobile.
- [ ] Menunggu hasil validasi penuh dan deployment GitHub Pages untuk commit perbaikan ini.

## 30 Desember 2026 — penyelarasan lebar header dan footer global

- [x] Menyatukan lebar maksimum container header dan footer pada 1180px sesuai acuan konten homepage.
- [x] Menjaga lebar header/footer tetap konsisten pada halaman dengan konten lebih sempit, termasuk detail artikel blog.
- [x] Menggunakan aturan container dasar yang sama; tidak menambah override CSS per halaman atau tambalan selector.
- [x] Menambahkan browser regression check untuk memastikan batas kiri dan kanan container header/footer sejajar pada desktop.
- [x] Deployment GitHub Pages berhasil untuk commit `ef4124f82c609b2e37daa101ef77ca78ec12108d`.
- [x] Browser regression kerangka global/footer, homepage header/hero, dan artikel/katalog blog lulus; pemeriksaan keselarasan header-footer lulus pada seluruh halaman kerangka global.
- [ ] Validasi penuh masih gagal pada pengujian Admin CMS (`admin-api-workspace-smoke.mjs`, timeout menunggu kondisi workspace); kegagalan berada di luar komponen header/footer dan perlu ditangani terpisah.

# Bali Trans — Roadmap

## 30 Desember 2026 — penataan rekomendasi artikel blog

- [x] Area rekomendasi artikel disejajarkan dengan lebar dan tepi kiri layout artikel/daftar isi pada desktop.
- [x] Rekomendasi dibagi menjadi daftar vertikal empat cerita satu kategori dan dua kartu ringkas kategori lain; mobile tetap satu kolom.
- [x] Master preview, artikel publik Pantai Kuta, dan browser smoke test diperbarui. Verifikasi workflow/deployment dicatat setelah hasil tersedia.


## 27 December 2026 — Dashboard responsive layout and fleet editor

- Persistent mobile bottom navigation now sits outside the home-only dashboard view and remains visible across workspaces.
- Non-home workspaces use the available desktop width; mobile workspaces receive top breathing room, single-column controls, readable input sizing, larger resizable text areas, and horizontally scrollable data tables.
- Fleet editor rows route to the associated rental catalog product editor for photo URL, alt text, descriptive content, and rates; date availability is managed in the model calendar and physical unit operational status remains editable.
- Owner-authenticated production acceptance is still required; this UI change does not claim photo uploads or image storage beyond the existing product image URL field.

Updated: 2026-11-01
Rule: preserve the approved homepage and existing approved page designs. Avoid broad redesigns while fixing specific functionality.

## P0 — Current release integrity

- [x] Correct shared footer Help Centre and FAQ destinations.
- [x] Route Terms and Conditions and Privacy Policy to their actual SPA pages.
- [x] Add Partner Enquiries destination to footer.
- [x] Add Account Access page and connect Create account menu action.
- [x] Explain honestly that real account registration is unavailable until a secure backend is connected.
- [x] Improve large-desktop footer layout for five navigation groups.
- [x] Confirm source validation workflow passes (run 755 on commit `9fb63cd`).
- [x] Confirm GitHub Pages deployment succeeds for the same commit.
- [x] Extend CI to audit local HTML anchor targets and run 360px mobile-browser checks for SPA routes and standalone pages.
- [x] Add automated browser coverage for private transport, Contact, intercity transfer, port transfer, private day-tour, and Lovina Dolphin Tour WhatsApp handoffs; confirm requests carry entered details and remain requests pending team confirmation.
- [x] Route the legacy `terms-and-conditions.html` URL to the single canonical expandable Terms view.
- [ ] Manually inspect the deployed pages on a physical Android phone and desktop browser (still requires human visual review).
- [x] Update audit with final workflow and browser results.

## P1 — Open pull requests

- [ ] PR #29 — blog topic labels/shareable routes. Currently draft; review against current SPA router before making ready.
- [ ] PR #32 — South Bali destination articles. Prior CI check passed on its head commit; reconcile with current `main` and verify routes/content before merge.
- [x] PR #33 — closed as superseded after confirming current service-page styles already share hero rules.
- [x] PR #23 — homepage redesign proposal closed to preserve the approved homepage.

## P2 — Production capability gaps

- [ ] Decide and implement secure account registration/sign-in/password recovery, using a real backend or authentication provider.
- [ ] Confirm that the configured WhatsApp number (`628218187917`) is the final official business contact before launch.
- [ ] Replace or substantiate all unverified reviews, counts, guarantees, payment and availability claims.
- [ ] Implement real booking submission, inventory/availability, payment processing and server-side validation if launch scope requires them.
- [ ] Verify privacy/legal copy against the actual data-processing and booking setup.
- [ ] Complete manual visual QA on a physical Android phone and desktop browser.

## Release criteria

A change is not complete until source validation passes, deployment succeeds, the correct live URL reflects the change, and affected flows are tested. A successful commit alone is not deployment verification.


## 27 October 2026 — Dolphin Tour landing page refresh

- [x] Replace the existing Dolphin Tour detail layout with a landing-page hierarchy aligned to the approved mockup.
- [x] Add Regular vs All-Inclusive package choices, route-specific Avanza base and illustrative vehicle upgrades, optional add-ons, and live price summary.
- [x] Pair itinerary timeline with a destination panel that scrolls on desktop and becomes a horizontal scroller on mobile.
- [x] Add separate recommendation sections for Full Day Tours and Long Trips before the closing CTA/footer.
- [x] Keep CSS scoped to the Dolphin landing page; preserve global shell and mobile bottom navigation.
- [x] Pass selected package, vehicle, and add-ons into the existing booking flow as locked selections.
- [ ] Replace temporary recommendation content with actual available products and route each destination card to its specific published blog article.
- [ ] Confirm real vehicle upgrade prices and package inclusion/price rules before public advertising.
- [x] GitHub Pages deployment succeeded on `5cc160c48cb5a2a380d0dcc03845e68300f29080`.
- [x] Browser smoke tests passed the Dolphin Tour page and booking request handoff.
- [ ] Resolve the unrelated Airport Transfer checkout radio-click failure in its own scoped task; do not change Airport Transfer as part of Dolphin Tour work.
- [ ] Manually inspect the live Dolphin Tour page on Android and desktop.


## Template-first design system — 27 October 2026

- [x] Create `TEMPLATE-REGISTRY.md` as the canonical index for page-family templates and shared components.
- [x] Extend the canonical `booking-form.html` / CSS / JS form so tour booking can reuse the Airport Transfer design with service-specific fields and payload.
- [ ] Validate the shared Airport Transfer and Dolphin Tour booking flows, including mobile layout and WhatsApp payload, before calling the shared-form refactor verified.
- [ ] Use `TEMPLATE-PLAYBOOK.md` as the working standard for all new template work.
- [ ] Approve the reusable tour/service detail template, including semantic H1/H2/H3 hierarchy and section order, before polishing final copy or scaling pages.
- [ ] Approve one article/destination detail template before creating destination articles in quantity.
- [ ] Approve the search-results layout, including mobile filters, result cards, empty states, and responsive behaviour.
- [x] Refactor the Dolphin Tour booking form to reuse the approved Airport Transfer booking form in `booking-form.html` and its dedicated CSS/JS; preserve the same typography, colours, spacing, controls, and visual hierarchy, changing only service-specific fields and behaviour.
- [ ] Complete the full validation workflow; the shared-form-specific browser checks pass, but the workflow currently fails later on the known Airport Transfer direction-radio interaction in a separate page.
- [ ] Keep Dolphin Tour itinerary concise (time + stop + brief activity cue); use destination cards for short place descriptions. Wire specific article links only after those target pages exist.
- [ ] Once each template is approved, record it and reuse it for related pages. Do not create new visual systems or write batches of article content before their templates are approved.


## Repository modularization — 28 October 2026

- [x] Add architecture rules and a repository map for page families, shared modules, source ownership, and high-risk files.
- [x] Add asset ownership guidance and consistent VS Code / EditorConfig defaults.
- [x] Archive the inactive monolithic predecessor under `assets/js/legacy/` while retaining it for reference.
- [x] Preserve public standalone HTML paths; defer moving the HTML entry points until URL and relative-reference compatibility can be tested safely.
- [ ] Fix the existing Airport Transfer checkout direction-radio browser smoke failure and obtain a fully green validation run.
- [ ] Decompose large active modules (`interactions.js`, `data.js`) only after dependency boundaries have regression coverage.
- [ ] Complete manual Android and desktop visual QA after automated validation and deployment pass.


## Destination information architecture and page-family separation — 1 November 2026

- [x] Record the public hierarchy: **Destinations → Category → Place**.
- [x] Record Region as a secondary geographic/editorial grouping with its own catalog destination where implemented, not a standalone section on the main Destination Hub.
- [x] Record curated collections such as Latest, Popular and Hidden Gems as editorial groupings, separate from destination categories.
- [x] Require clickable breadcrumbs that follow the actual page family: destination place pages use `Home → Destinations → Category → Place`; editorial articles use `Home → Blog → Article Title`.
- [x] Separate the Destination Hub, Destination Category Catalog, Destination Place Detail and Editorial Article/Blog Detail as distinct page families and templates.
- [x] Clarify editorial labels: do not call every article a Guide/Panduan; use Travel Information for general travel information and add Tips only when practical tips are genuinely included. Tips is a cross-topic label, not a destination category.
- [ ] Audit current SPA routes, data sources and blog renderer before designing or implementing destination page templates.
- [ ] Approve Destination Hub, Category Catalog and Place Detail templates separately from the Editorial Article template before scaling content or implementation.
- [ ] Implement destination catalogs using one destination record reused across category, region, collection and search views; do not duplicate destination identity data.


## Destination and article grouping data — 1 November 2026

- [x] Add a distinct primary destination category to each current destination record without repurposing existing activity/theme category links.
- [x] Add characteristic tags separately from primary destination categories.
- [x] Mark area-level and compound place/activity records for editorial review rather than treating them as final single-place entries.
- [x] Preserve the five Bali cardinal regions and add separate Nusa Penida, Nusa Lembongan and Nusa Ceningan island-region identities under the existing Nusa Islands parent, preserving existing routes.
- [x] Define Latest, Popular and Hidden Gems as manual curated collections; leave memberships empty until editorial selection.
- [x] Classify the Kuta article as Travel Information and Tips; keep its blog breadcrumb separate from the destination hierarchy.
- [ ] Review all `NEEDS_EDITORIAL_REVIEW` destination records against the Master inventory before building destination catalogs.
- [ ] Approve final category names, region assignments and collection memberships before layout/design work.


## Destination Hub implementation — 1 November 2026

- [x] Add a dedicated Destination Hub route without repurposing the legacy region discovery route.
- [x] Build the requested hero, breadcrumb, page heading, Bali/Indonesia labels, sticky horizontal category rail, responsive cards, long-form editorial section and shared footer integration.
- [x] Keep every primary category visible even when empty and provide a polished zero-result state.
- [x] Derive category totals from published destination articles linked to place records in the Master; do not expose the raw candidate inventory as published counts.
- [x] Define Latest by Master destination addition order/date rather than article upload date.
- [x] Make destination cards open the corresponding published article route.
- [x] Add the post-publication synchronization checklist to SOP and update the template registry/handoff.
- [ ] Review the Destination Hub design with Mas Bagus and complete visual QA on physical Android and desktop.
- [ ] Complete source validation, browser checks, GitHub Pages deployment and live URL verification for this implementation.
- [ ] Add `master_added_at` to new Master destination records and maintain it as part of the content publication workflow.


## 11 December 2026 — soft-launch focus
- [x] Narrow private transport page to multi-day private vehicle hire with driver.
- [x] Add start/end date selection and automatic rental-day calculation.
- [x] Validate date range and include complete schedule, duration, passenger count and vehicle preference in the WhatsApp enquiry.
- [ ] Connect a real vehicle calendar/inventory so availability can be checked automatically and overlapping reservations prevented.
- [ ] Reconcile homepage navigation and service discovery so the public launch presents only Private Transport and Tour Packages.
- [ ] Complete the launch audit: final brand/legal details, contact number, pricing, vehicle fleet, policies and mobile QA.

## CMS content production architecture — 26 December 2026

- [x] Record the agreed target architecture and safe migration rules in `docs/CMS-CONTENT-ARCHITECTURE.md`.
- [x] Verify current repository boundaries: root-level public static site, `admin/`, `member/`, `backend/`, `backend/migrations/`, and separate Pages/backend CI workflows.
- [x] Verify that catalog CRUD/publication and public catalog read endpoints already exist in the Go API; do not duplicate them without an implementation gap.
- [ ] Audit the actual CMS catalog authoring UI against the existing catalog API; identify missing forms, preview, media, and publish workflows.
- [ ] Complete Bedugul as the first end-to-end daily-tour content vertical slice: CMS draft → PostgreSQL → preview → publish → public catalog/detail page.
- [ ] Verify a second daily-tour record can use the same template without a code change.
- [ ] Only after the vertical slice passes, expand the same content workflow to multi-day tours, rental products, activity/tickets, blog, and destination information.
- [ ] Keep public root-level paths stable until a tested deployment and URL migration plan exists; no cosmetic bulk move to `apps/web` / `apps/admin`.

## CMS Bedugul vertical slice — implementation checkpoint (26 December 2026)

- Direct commits to `main`; no pull request was opened.
- Added an authenticated `POST /api/v1/admin/catalog/products/{id}/unpublish` operation. It locks the product row, only accepts currently published products, returns the product to draft, sets SEO robots to `noindex,nofollow`, and records an audit event.
- Added the CMS catalogue action “Tarik publikasi” for published products.
- GitHub Pages deployment for commit `9a947966d28b77789958f5d7730d9a65fd44a31d` completed successfully. Backend Go CI and source/browser regression workflows were still running at the time of this checkpoint; do not treat backend deployment or end-to-end CMS acceptance as verified yet.
- Repository audit finding: Bedugul currently starts in `backend/seeds/bedugul.json`, is inserted into legacy `tour_packages`, then bridged transactionally into `catalog_products`. The bridge does not assign a commercial group, so Bedugul needs an explicit audited classification in CMS before it appears in the daily-tour group.
- Current editor supports draft CRUD, editorial itinerary/FAQ/SEO fields, category/model selection, draft rate proposals, rate approval and publication. It does not yet provide a protected preview that uses the public detail renderer. The public catalogue/detail templates are still partly static and are not yet proven to consume the canonical catalogue API end-to-end.
- Next acceptance work, in order: (1) finish CI and verify backend deployment/health; (2) verify Bedugul is visible in CMS and classify it as `day_tour`; (3) implement protected preview using the same public renderer; (4) connect the existing Bedugul public detail/catalogue routes to published canonical API data without breaking their URLs; (5) test create → draft → preview → publish → public page → edit/unpublish/republish against the live database. Do not publish unapproved legacy Bedugul prices; treat them as draft data until owner approval.

## Bedugul canonical CMS vertical slice — deployed checkpoint (26 December 2026)

Direct-to-main delivery only; no PR was opened.

### Implemented
- Canonical public catalogue API now returns safe editorial details: active sell prices only, categories, itinerary days/items, FAQs, and SEO metadata. Internal cost fields and draft rates are not exposed.
- Legacy Bedugul bridge now classifies the package as `day_tour`, preserves legacy price inclusion/exclusion terms as `content.pricing_options`, and backfills those fields for previously bridged records without overwriting CMS-edited content.
- Bedugul public catalogue card and detail renderer now read the canonical public API rather than the legacy `/packages` feed. The static legacy price section remains hidden unless the canonical product has published active rates.
- CMS editor now preserves each price option's inclusion/exclusion terms and preserves itinerary time, title, notes, and location when editing.
- CMS “Preview tampilan website” opens the actual Bedugul public detail template in preview mode. Unsaved draft data is passed by a strict origin/window handshake; the preview is marked as draft and set to noindex.
- Added audited catalog unpublish action, restoring a published product to draft and setting SEO to noindex.

### Verified
- Go backend CI: tests, `go vet`, API build, and production Docker build succeeded for commit `a9d683eebdafb724197830c6c80db10d23e6160e`.
- GitHub Pages deployment succeeded for the same commit.
- Source/browser validation succeeded, including admin CMS workspace/persistence, member invoice/payment status, Bali Activity responsive, mobile browser, outbound-link, and asset/CSS checks.
- Railway production service `bali-trans-api` deployed commit `a9d683eebdafb724197830c6c80db10d23e6160e` successfully; Railway reported the healthcheck succeeded.
- Railway HTTP logs after deployment recorded HTTP 200 for `GET /api/v1/catalog/products` and `GET /api/v1/catalog/products/bedugul-tour-bali` from HeadlessChrome, confirming the public canonical catalogue endpoints were reached successfully.

### Still required before calling the whole CMS workflow fully accepted
- Perform a real authenticated Owner session through the CMS on production: open Bedugul, edit and save draft, use preview, approve the proposed rate, publish, verify the live public page, then unpublish and republish.
- Verify the preview handshake on a real mobile browser; CI currently validates syntax and general browser workflows but does not specifically assert the popup handshake.
- After Bedugul is accepted, reuse the same type-specific workflow for multi-day tours, activity tickets, rentals, and editorial articles. Do not claim these verticals are fully integrated until each has its own end-to-end acceptance test.
- Do not alter existing live prices without explicit owner approval. Keep all unapproved proposed prices in draft state.


## 27 December 2026 — CMS cloning and dynamic public catalogue visibility

- Added an independent clone workflow in the CMS: content and the currently selected price option are copied into a new draft record with a fresh slug and no reused product/rate IDs. Publishing remains a separate explicit action.
- Corrected the One Day Tour public filter so it re-queries cards after CMS catalogue data arrives; previously its static card snapshot was captured before the deferred API renderer inserted newly published products, leaving CMS cards outside subsequent search/region filtering.
- The public detail route remains a shared static GitHub Pages template with a `?slug=` parameter; GitHub Pages does not create a separate physical HTML file for each CMS product. New published day tours should be discoverable in the One Day Tour catalogue and open `paket-tour-detail.html?slug=<slug>`.
- Acceptance remains open until the specific Owner-created product and clone are verified against production API and live GitHub Pages.

## 27 December 2026 — Bedugul full-page CMS vertical slice

- [x] Audit all visible Bedugul sections from hero to related-tour cards.
- [x] Add per-product content controls for hero, intro, benefits, destinations, itinerary, pricing-section copy, travel information, private-tour block, FAQ, closing CTA and related tours.
- [x] Connect the product content object to the existing public catalogue API and shared one-day tour renderer.
- [x] Backfill Bedugul's current public copy via migration 024 without altering existing rate records.
- [ ] Verify Railway applies migration 024 and the public product API exposes every module.
- [ ] Pass authenticated Owner edit/save/preview/publish acceptance and verify the live GitHub Pages page.
- [ ] Ensure other one-day tours do not inherit Bedugul-specific static content when their own module data is absent.
- [ ] Complete source validation and mobile browser QA before marking the vertical slice accepted.

- [x] Activate the existing Bedugul catalogue record for the CMS-backed public renderer without changing existing active prices (migration 025).
- [ ] Verify the public Bedugul product endpoint and full-page content after migration 025.


### Verification notes — 27 December 2026
- [x] GitHub Pages deployment `86e6cf6b` SUCCESS; Railway deployment `0e1a7003` SUCCESS.
- [x] Bedugul content API verifier `31098568-2119-4fa1-8b49-f0fb1fe5f7e2` VERIFIED; CMS login browser verifier `8c1c06bc-d345-4418-96ce-11a15b28b449` VERIFIED.
- [!] Broad source validation `51979779310` still fails at the Fleet category selector smoke step (`#fleetCategorySelect`), after syntax and route checks pass. Keep this separate from the Bedugul CMS slice.
- [ ] Real Owner-authenticated editing and mobile preview acceptance remains open.

## 28 December 2026 — Blog catalog latest-article feature

- [x] Replace the static “Inspirasi Pilihan” hero with the currently published article, “Mengapa Pantai Kuta Menjadi Pusat Aktivitas Wisata?”, linking its image, headline, and CTA to the canonical article URL.
- [x] Show the article category, publication date, and reading time in the feature metadata.
- [x] GitHub Pages deployment succeeded: workflow run `52187938830` (run #5193); build/upload and deploy jobs both completed successfully.
- [ ] Independently verify the rendered live page on mobile/desktop; external page fetch was unavailable during this check.
- [ ] Replace the remaining hard-coded editorial placeholders with CMS-published article records when the blog content vertical slice is implemented; do not present placeholder cards as published CMS content.

## 28 December 2026 — Destination catalog mobile proportions

- [x] Reduce excessive vertical whitespace above the destination breadcrumb and tighten heading/search spacing in `assets/css/pages/destination-hub.css`.
- [x] Reduce mobile spacing before the destination collection so search, location selector, category rail, and first results enter the viewport sooner.
- [x] Bump the destination stylesheet cache key in `index.html` so mobile browsers request the updated CSS.
- [ ] Verify GitHub Pages deployment and inspect the live destination page at mobile width.


## 30 December 2026 — Desktop utility navbar and sticky header

- Replace the desktop category-link row with the compact utility navigation: locale/currency dropdown (ID | IDR or EN | USD), Recently viewed, Wishlist, Blog, Help, and Log in with account icon.
- Keep the existing mobile hamburger, mobile menu content, and locale flag presentation unchanged.
- Ensure the shared header remains sticky at desktop and mobile breakpoints, including the homepage and rental-page shell variants.
- Keep the implementation in the existing shared files only: `assets/js/global-shell.js` and `assets/css/global-shell.css`; do not add duplicate scripts/stylesheets.
- Pending: run source/browser validation, verify GitHub Pages deployment, and visually inspect the published header at desktop and mobile widths.

- Bump the shared shell CSS/JS cache keys in `index.html` so the published SPA requests the updated desktop navigation and sticky-header code.

- Extend the homepage browser smoke test to assert sticky header behavior after scroll, desktop-only utility links, and unchanged mobile hamburger/menu behavior at mobile and desktop viewports.

- Keep the homepage hamburger sizing rule free of a forced desktop display value so the existing desktop breakpoint can hide it correctly.

- Remove the remaining earlier homepage-specific forced hamburger display declaration; keep the shared 768px desktop breakpoint as the single visibility authority.


### Verification — desktop utility navbar and sticky header (30 December 2026)

- Commit: `264f507b116259c79baac6f2e3b970649b26f25b`.
- GitHub Pages deployment: SUCCESS, workflow run `52758426876`.
- Navbar-specific browser coverage: PASS at 390px mobile and 1280px desktop. Header computed position is sticky at both sizes and remains pinned after scroll; desktop utility links are visible, hamburger hidden; mobile utility row is hidden, hamburger visible, and the existing mobile panel opens.
- Shared-shell regression: PASS across all 60 HTML pages that load the shared shell. JavaScript syntax and route/content reference checks also passed.
- Overall source-validation workflow still reports an unrelated existing CMS/Fleet smoke timeout at `scripts/admin-api-workspace-smoke.mjs:213` while waiting for `#fleetCategorySelect` options. This is outside the navbar change; keep it tracked separately.
- Published URL: https://baguskristiansianturi.github.io/bali-trans/. Automated layout checks passed, but a separate manual visual inspection of the published URL remains outstanding.


## 30 Desember 2026 — warna ikon navbar desktop

- Lembutkan warna SVG ikon utilitas desktop saja agar teks Recently viewed, Wishlist, Blog, Help, dan Log in lebih dominan secara visual.
- Pertahankan warna teks, ukuran/ketebalan ikon, spacing, susunan navbar, dropdown, dan seluruh perilaku desktop/mobile lainnya.
- Tambahkan regression assertion untuk warna ikon lembut dan memastikan warna teks tautan tetap sama.


## 30 Desember 2026 — pemulihan desain daftar isi artikel

- Mengembalikan seluruh aturan CSS daftar isi dari master sebelum perubahan rekomendasi artikel, termasuk aksen kiri desktop, permukaan transparan, item aktif sage, dan pembatas atas/bawah pada mobile.
- Mempertahankan CSS rekomendasi dua kolom yang baru sebagai tambahan setelah aturan master; tidak mengubah HTML/JS daftar isi.
- Menambahkan regresi browser untuk tampilan dan status aktif daftar isi desktop/mobile; cache CSS artikel diperbarui.


## 30 Desember 2026 — penyempurnaan identitas tim editorial sebelum rekomendasi

- Hilangkan bidang background penuh pada blok “Disusun oleh Tim Editorial Bali Trans” tepat sebelum “Jelajahi cerita lain”; blok kembali transparan dan tidak lagi membentuk pita yang bertumpuk dengan section berikutnya.
- Tampilkan kembali avatar editorial berbentuk lingkaran dengan ikon profil SVG yang sudah ada; tidak menambah aset atau mengubah markup konten.
- Tambahkan regression check desktop/mobile untuk background transparan, avatar terlihat, dan jarak aman sebelum discovery.
- Cache stylesheet master dan artikel publik diperbarui. Menunggu hasil validasi dan deployment.


## 30 Desember 2026 — proporsi dan hierarki judul rekomendasi artikel

- Grid desktop/tablet bagian “Jelajahi cerita lain dari Bali” dan “Jelajahi kategori lain” memakai dua kolom sama lebar (50:50), dengan gutter tetap di antaranya.
- Perbesar judul bagian cerita menjadi 22px desktop dan judul kategori menjadi 18px; ukuran mobile disetel 19px dan 16px agar tetap proporsional.
- Tambahkan regression browser yang membandingkan lebar kedua kolom dan ukuran judul di desktop/mobile. Struktur konten, daftar isi, byline, dan komponen lain tidak diubah.

## 30 Desember 2026 — audit tumpang tindih CSS/JS blog

- [x] Baca ulang instruksi blog, standar editorial/SEO, arsitektur komponen, panduan LDP, master preview, CSS/JS master, dan halaman Pantai Kuta sebelum perubahan.
- [x] Hapus pemanggilan `.click()` yang tidak menghasilkan apa pun saat inisialisasi filter kategori; status chip sudah ditetapkan langsung dan filter tetap dijalankan sekali pada akhir inisialisasi.
- [x] Dokumentasikan kepemilikan stylesheet dan script agar katalog, artikel LDP, pustaka blok, dan global shell tidak saling memuat aset yang bukan miliknya.
- [x] Catat bahwa selector berulang dalam `article-template.css` adalah cascade berlapis yang dapat memengaruhi hasil akhir master; jangan konsolidasikan tanpa baseline visual dan pemeriksaan computed styles.
- [x] Catat `blog/assets/css/article.css` sebagai kandidat stylesheet lama, tetapi belum dihapus karena bukti pencarian referensi menyeluruh seluruh repository belum tersedia.
- [x] Konfirmasi halaman artikel Pantai Kuta dan preview hanya memuat CSS master artikel + frame blog, dan JS artikel + global shell; tidak memuat CSS katalog atau script blog katalog.
- [x] Pertahankan Font Awesome pada halaman artikel karena `global-shell.js` menyuntikkan ikon dengan class Font Awesome; penghapusan CDN akan merusak ikon shell.
- [ ] Jalankan browser regression dan SEO audit pada commit audit ini; pastikan layout Pantai Kuta tidak berubah pada desktop/mobile.
- [ ] Verifikasi GitHub Pages deployment dan halaman publik setelah workflow selesai.

## 30 Desember 2026 — tindak lanjut audit CSS/JS katalog blog

- [x] Menemukan tombol “Jelajahi lebih banyak cerita” tidak melakukan pagination atau navigasi; semua kartu sudah dirender dan handler hanya mengganti label lalu menonaktifkan tombol.
- [x] Menghapus tombol semu, handler JavaScript, serta dua aturan CSS khusus yang menjadi tidak terpakai. Pencarian, filter kategori, empty state, dan carousel tetap dipertahankan.
- [x] Memperbarui cache key CSS/JS katalog.
- [x] Menambahkan `scripts/blog-catalog-smoke.mjs` untuk memeriksa filter, pencarian, empty state, carousel, tidak adanya tombol semu, dan overflow pada desktop 1280px serta mobile 390px.
- [x] Memasukkan regression katalog ke workflow validasi utama.
- [x] Mendokumentasikan bahwa selector CSS berulang adalah cascade berlapis dan header blog memiliki override statis eksplisit; tidak meratakan cascade atau mengubah header tanpa baseline/keputusan desain.
- [ ] Menunggu browser regression katalog + artikel, SEO monitor, dan deployment Pages pada commit terbaru.
- [ ] Lakukan audit lanjutan atas aset gambar katalog eksternal, status `noindex` katalog, serta pemakaian `article.css` di seluruh repository sebelum memutuskan perubahan.
## 30 Desember 2026 — pembaruan master footer

- [x] Susun ulang footer desktop menjadi identitas di kiri, Produk & Layanan, Layanan Pelanggan, dan Metode Pembayaran di sisi paling kanan dengan ruang fleksibel yang proporsional.
- [x] Ubah latar footer menjadi putih dan sesuaikan warna teks, judul, link, kartu pembayaran, serta garis pembatas.
- [x] Tampilkan 12 kartu metode pembayaran dalam grid ringkas.
- [x] Pindahkan kredit ke kiri dan pertahankan empat ikon sosial yang ada di kanan pada baris bawah.
- [x] Pertahankan satu sumber markup master di `assets/js/global-shell.js`.
- [x] Tambahkan browser regression untuk urutan kolom desktop, warna latar, jumlah kartu, ikon sosial, dan overflow pada 320–1440px.
- [ ] Tunggu hasil validasi browser seluruh halaman, inspeksi visual live desktop/mobile, dan deployment Pages.


## 30 Desember 2026 — finalisasi footer global dan audit isolasi

- [x] Hapus tautan Blog Bali Trans dari blok identitas footer; navigasi Blog pada header tetap tersedia.
- [x] Hapus selector footer yang sudah tidak memiliki elemen pemakai (`.bt-footer-blog-link`, `.bt-footer-payment-spacer`).
- [x] Perbarui browser regression agar memastikan footer bebas tautan Blog dan header tetap mengarah ke katalog Blog.
- [x] Audit namespace footer: selector master terisolasi pada `.bt-site-footer` / `.bt-footer-*`; breakpoint responsif dipertahankan sebagai override yang disengaja.
- [x] Pastikan markup footer tetap dirakit dari satu file JS global dan tidak memiliki handler footer duplikat.
- [ ] Jalankan ulang validasi penuh dan deploy untuk commit perubahan ini; audit terpisah untuk pemecahan CSS halaman informasi masih ditunda demi menjaga cascade halaman yang sudah disetujui.


## 30 Desember 2026 — pembersihan review homepage dan perapian benefit

- [x] Hapus seluruh section ulasan/review pelanggan dari template homepage, termasuk empat kartu contoh dan ID `bt-reviews`.
- [x] Hapus CSS khusus review carousel/card dari stylesheet inline template homepage.
- [x] Hapus event handler navigasi/expand review dan inisialisasi autoplay review carousel yang tidak lagi memiliki elemen target.
- [x] Ubah area “Mengapa Memilih Bali Trans?” menjadi empat kolom sejajar pada desktop dengan separator tipis, ikon konsisten, dan proporsi teks yang seimbang.
- [x] Sediakan layout dua kolom pada tablet dan layar kecil; pertahankan batas dan padding agar tidak overflow.
- [x] Perluas `homepage-layout-smoke.mjs` untuk memeriksa 320px, 390px, 768px, dan 1280px; pastikan section review tidak ada, jumlah kolom sesuai breakpoint, dan tidak terjadi horizontal overflow.
- [ ] Jalankan pemeriksaan sintaks, browser regression homepage, dan deployment Pages untuk commit akhir.


## 30 Desember 2026 — penambahan ruang sebelum footer global

- [x] Menambahkan jarak vertikal 30px di atas footer bersama melalui aturan dasar `.bt-site-footer`, berlaku konsisten lintas halaman.
- [x] Memperbarui cache key stylesheet kerangka global pada homepage dan halaman utama yang memakai kerangka bersama agar perubahan CSS dimuat ulang.
- [ ] Menunggu browser regression, validasi repository, dan deployment GitHub Pages.


## 30 Desember 2026 — penyamaan background ruang atas footer

- Menghapus margin luar 30px dari `.bt-site-footer` karena ruang tersebut memperlihatkan background elemen induk.
- Memindahkan jarak 30px ke `padding-block-start` footer sehingga seluruh ruang tambahan memakai permukaan putih footer yang sama; tinggi posisi konten footer dipertahankan.
- Memperbarui cache key CSS pada homepage, About, katalog Blog, dan halaman Sewa Mobil.
- Menambahkan regression assertion untuk memastikan margin atas 0px dan padding atas 30px.
- Menunggu hasil validasi dan deployment GitHub Pages.


## 30 Desember 2026 — jarak 30px dari kartu benefit homepage ke footer

- Menelusuri struktur homepage dan memastikan empat kartu benefit di `.bt-why-section` merupakan konten terakhir sebelum footer bersama.
- Menempatkan jarak 30px sebagai `padding-bottom` pada section terakhir homepage, sehingga jarak diukur dari bawah empat kartu ke garis batas atas footer.
- Menghapus padding atas 30px dari footer; footer kembali memakai struktur normal dan tidak mengubah jarak internalnya.
- Memperbarui cache key CSS/JS homepage dan menambahkan browser regression yang mengukur jarak aktual 30px antara kartu benefit dan garis footer.
- Menunggu hasil validasi dan deployment.


## 30 Desember 2026 — penambahan ruang kartu benefit ke footer
- Setelah evaluasi visual, jarak dari tepi bawah empat kartu benefit ke garis batas atas footer diperbesar dari 30px menjadi 40px.
- Perubahan tetap berada pada `padding-bottom` section terakhir homepage; tinggi/ketebalan garis dan padding internal footer tidak diubah.
- Browser regression diperbarui untuk mengukur jarak aktual 40px.


## 30 Desember 2026 — jarak responsif kartu benefit ke footer
- Jarak dari bawah empat kartu benefit ke garis batas atas footer ditetapkan 70px pada desktop dan 50px pada layar mobile (breakpoint 760px).
- Jarak tetap diatur oleh padding bawah section terakhir homepage; border dan padding internal footer tidak berubah.
- Browser regression mengukur kedua ukuran viewport secara terpisah.


## 30 Desember 2026 — penguncian lebar master header/footer

- [x] Menetapkan `--bt-shell-max-width: 1180px` sebagai satu-satunya token lebar maksimum bersama untuk container header dan footer.
- [x] Menetapkan aturan isolasi: konten artikel/detail boleh lebih sempit, tetapi tidak boleh mengubah ukuran atau posisi horizontal header/footer.
- [x] Memperkuat browser regression test agar memeriksa nilai token 1180px dan lebar aktual kedua container pada viewport desktop 1280px.
- [ ] Menjalankan validasi, browser smoke test, dan deployment; status akhir dicatat setelah workflow selesai.


## 30 Desember 2026 — penyelarasan konten hero homepage

- [x] Mempertahankan gambar/latar hero full-width dari tepi ke tepi.
- [x] Menghilangkan inset horizontal tambahan pada `.bt-hero-copy`; konten hero kini mengikuti batas container `.bt-wrap` yang sama dengan logo/header dan section homepage lain.
- [x] Pada desktop, konten mengikuti container maksimum 1180px; pada mobile, mengikuti gutter 12px yang sudah ditetapkan pada `.bt-wrap` (gutter 10px untuk viewport terkecil sesuai aturan responsif yang ada).
- [x] Memperkuat browser smoke test di 320px, 390px, 768px, dan 1280px agar posisi awal konten hero harus sejajar tepat dengan container homepage.
- [ ] Validasi dan deployment menunggu hasil workflow commit terbaru.

## 30 Desember 2026 — koreksi posisi konten hero homepage

- Mengoreksi arah penyesuaian: konten hero digeser sedikit ke kanan/ke arah tengah, bukan dirapatkan ke kiri.
- Menambahkan inset kiri responsif yang ringan (12–20px desktop dan 6px mobile); gambar latar hero tetap full-width dan container utama tidak diubah.
- Memperbarui browser regression agar menguji inset konten terhadap batas container pada 320px, 390px, 768px, dan 1280px.
- Validasi browser dan deployment untuk commit koreksi ini masih menunggu hasil workflow.

## 30 Desember 2026 — satu grid horizontal navbar hingga footer

- [x] Menghapus seluruh inset khusus hero yang sebelumnya membuat konten bergeser sendiri.
- [x] Menjadikan token kerangka global `--bt-shell-max-width` dan `--bt-shell-gutter` sebagai satu-satunya acuan lebar homepage, header, dan footer.
- [x] Menyamakan gutter seluler menjadi 12px pada kerangka global; desktop tetap memakai gutter 26px dan lebar maksimum 1180px.
- [x] Menggunakan token yang sama pada `.bt-home .bt-wrap` dan `.bt-footer-inner`; gambar hero tetap full-width.
- [x] Memperluas browser regression untuk membandingkan tepi kiri konten hero, logo navbar, section homepage, dan footer pada 320px, 390px, 768px, dan 1280px.
- [ ] Menunggu validasi source, browser regression, dan deployment untuk commit final.


## 31 Desember 2026 — Penyesuaian lebar isi hero
- [x] Lebar isi hero desktop diubah dari 60% menjadi 70% dari shell bersama.
- [x] Posisi kiri tetap sejajar dengan batas logo/navbar dan konten section; tidak dipusatkan atau diberi offset.
- [x] Mobile tetap 100%; hero background tetap full-width.
- [x] Regression test Chromium desktop/mobile untuk homepage header dan hero lulus; pengukuran desktop memverifikasi lebar blok isi 70% dari shell.
- [x] GitHub Pages deployment berhasil. Validasi workflow keseluruhan berhenti pada tes Admin CMS yang timeout (terpisah dari tes hero).


## 31 Desember 2026 — penyempurnaan hashtag hero dan jarak kartu kategori

- Hashtag hero memakai Inter upright, bobot 650, ukuran 10.5px, tracking 0.075em, warna teks biru-abu terang dengan aksen biru lembut pada karakter `#`; hover diberi penegasan halus. Tidak menggunakan italic, pill, border, atau latar tombol.
- Kartu kategori di bawah hero diberi jarak vertikal 15px dari batas bawah hero pada desktop dan mobile.
- Browser regression mengukur jarak hero ke kartu kategori pada empat viewport.
- Validasi dan deployment untuk commit terbaru menunggu hasil workflow.


## 31 Desember 2026 — perubahan copy judul hero

- Copy H1 homepage diperbarui menjadi “Jelajahi Bali Bersama Ahlinya” dengan pemenggalan dua baris.
- Tipografi Manrope pada H1 tetap; layout, posisi, lebar, dan spacing hero tidak diubah.
- Deployment dan pemeriksaan browser untuk perubahan copy ini menunggu workflow terbaru.


### 31 Desember 2026 — Copy judul dan deskripsi hero homepage

- Mengubah judul hero menjadi “Jelajahi Pulau Dewata Bersama Ahlinya” dengan susunan dua baris.
- Mengubah deskripsi menjadi “Temukan inspirasi, panduan, dan atur perjalanan liburan Anda dengan mudah.”
- Mempertahankan tipografi Manrope, lebar konten hero, posisi, jarak, pencarian, hashtag, dan seluruh layout lainnya.
- Memperbarui cache key `home.js` agar copy terbaru dimuat browser.
- Deployment dan pengujian setelah commit: menunggu hasil workflow terbaru.


## 31 Desember 2026 — penyempurnaan hashtag hero dan search bar
- Hashtag diubah ke gaya campuran/camel case: `#MuslimTourBali`, `#FamilyTrip`, `#TourPackages`, `#Itinerary`; tidak lagi full uppercase.
- Tipografi hashtag memakai Inter 500, warna teks terang yang lembut, ukuran 12px desktop dan 11px mobile; tanda `#` memakai aksen sea-blue. Hover/focus hanya mengubah warna, tanpa underline.
- Search bar hero memakai border-radius 10px pada desktop dan mobile.
- Jarak deskripsi→search 40px, search→hashtag 15px, dan hero→kartu kategori 15px tetap dipertahankan.
- Regression browser diperluas untuk memeriksa label, font, bobot, warna, dekorasi link, dan radius search bar pada empat viewport.
- Deployment dan validasi workflow commit terbaru: menunggu.

- Pemeriksaan pertama menemukan teks markup masih uppercase walaupun style telah diperbarui; empat label markup kemudian diperbaiki menjadi mixed case sebelum validasi ulang.
- Validasi ulang untuk commit final sedang berjalan; deployment sebelumnya berhasil tetapi mendahului koreksi markup terakhir.

- Hashtag diberi `data-no-translate` agar nama topik tetap berupa hashtag yang utuh dan tidak diubah menjadi frasa ber-spasi oleh mesin lokalisasi bahasa Indonesia.


## 31 Desember 2026 — Perilaku pencarian navbar desktop

- Warna ikon search disamakan dengan warna teks tautan navigasi sekunder (#475569); hover memakai aksen link navbar.
- Jarak ikon ke Thing to Do dirapatkan dengan pengaturan jarak lokal pada ikon, tanpa mengubah jarak antarkategori lain. Jarak ikon ke input juga dirapikan.
- Fitur pencarian inline hanya aktif pada desktop (mulai 768px); tombol dan form disembunyikan pada mobile.
- Search terbuka otomatis setelah hero terlewati saat scroll, terbuka ketika ikon di-hover, dan bisa ditutup manual/tekan Escape. Search otomatis kembali tertutup saat hero masuk kembali ke viewport.
- Jika pengguna menutup search ketika sedang berada di bawah hero, fitur tidak memaksa terbuka lagi sampai hero kembali terlihat; hover tetap dapat membukanya.
- Regression browser mencakup warna, proporsi jarak, desktop-only, auto-open saat scroll, dismiss manual, auto-close saat hero kembali, dan perilaku hover.
- Status validasi dan deployment dicatat setelah workflow commit selesai.

### 2026-12-31 — Proporsi dan jarak search navbar desktop
- Memperbesar area search inline saat terbuka menjadi sekitar 40% lebar ruang secondary navigation, menggantikan batas lebar tetap 240px.
- Menetapkan jarak dari ujung search ke tautan Thing to Do sebesar 50px saat terbuka.
- Saat tertutup, jarak ikon search ke Thing to Do ditetapkan sekitar 20px.
- Menghapus pengecualian lebar tetap pada breakpoint desktop menengah agar proporsi 40% konsisten.
- Browser regression diperluas untuk mengukur lebar search dan kedua kondisi jarak tersebut. Hasil validasi/deployment menunggu workflow commit terbaru.

### 2026-12-31 — Jarak section Spesial Untuk Anda
- Jarak vertikal dari bawah kartu kategori homepage ke heading section “SPESIAL UNTUK ANDA — Promo & Penawaran” ditetapkan 40px pada desktop dan mobile.
- Perubahan dibatasi pada padding atas section promo; jarak dan section homepage lain tidak diubah.
- Regression browser homepage ditambah pengukuran jarak 40px pada viewport 320, 390, 768, dan 1280px.
- Validasi dan deployment commit ini menunggu workflow.

## 31 Desember 2026 — 12 kartu Paket Tour Populer Kami

- [x] Mengganti enam kartu lama menjadi 12 pilihan sesuai urutan: Nusa Penida, Bedugul, Lempuyang, Uluwatu, Ubud, Kintamani, Lovina, East Bali, Besakih, Nusa Lembongan, Penglipuran, dan Jatiluwih Tour.
- [x] Memasangkan gambar destinasi yang relevan dan alt text sesuai nama masing-masing kartu.
- [x] Tidak mengarang harga; label kartu sementara mengarahkan pengunjung untuk melihat detail paket.
- [x] Mempertahankan grid, tombol wishlist, dan tautan katalog tour yang sudah ada.
- [x] Memperluas homepage browser smoke test untuk memeriksa 12 kartu, urutan, gambar, label, dan tujuan tautan pada viewport 320, 390, 768, dan 1280px.
- [ ] Validasi penuh, deployment, dan pemeriksaan visual live menunggu hasil workflow; regression shared-shell sebelumnya masih memiliki kegagalan terpisah pada lebar search navbar di about-us.html.


## 31 Desember 2026 — Proporsi dan carousel Destinasi Populer di Bali

- [x] Atur baris editorial destinasi homepage menjadi 35% untuk judul/deskripsi dan 65% untuk area kartu.
- [x] Tampilkan tepat tiga kartu penuh pada area desktop; gunakan 2,5% gap di antara kartu (total 5% area rail) dan lebar kartu sekitar 31,667% dari rail.
- [x] Aktifkan autoplay carousel destinasi setiap 2,5 detik tanpa mengubah interval carousel promo.
- [x] Pertahankan kontrol alami pengguna: autoplay berhenti saat pointer berada di rail, fokus keyboard masuk, atau pengguna mulai berinteraksi; setelah interaksi selesai, autoplay melanjutkan dengan jeda 5 detik. Carousel juga berhenti saat tab tidak terlihat.
- [x] Perluas homepage browser smoke test untuk proporsi 35/65, tiga kartu penuh, ruang gap, dan overflow rail pada desktop/tablet.
- [ ] Validasi browser penuh masih terhalang regression shared-shell navbar yang gagal pada about-us.html; deployment dan pemeriksaan visual live harus diverifikasi terpisah.

## 31 Desember 2026 — Penyelarasan hero Bedugul Tour dengan master homepage

- [x] Menyamakan tinggi minimum hero desktop 315px dan mobile 350px dengan master hero.
- [x] Menggunakan background image element full-width, object-fit cover, dan overlay gelap responsif agar teks putih tetap terbaca.
- [x] Menyamakan lebar konten hero menjadi 70% shell desktop dan 100% shell mobile; alignment konten tetap kiri.
- [x] Mempertahankan dua tombol asli: “Booking sekarang” dan “Tambahkan ke itinerary”, termasuk URL dan kelas styling yang sudah ada.
- [x] Mengganti gambar hero dan metadata Open Graph/Twitter/JSON-LD dengan foto Pura Ulun Danu Beratan yang relevan; mencantumkan kredit foto Pexels.
- [x] Menambahkan regression browser untuk ukuran 320/390/768/1280px, dimensi master, proporsi konten, foto/kredit, kedua CTA, dan horizontal overflow.
- [ ] Menunggu hasil validasi CI dan deployment GitHub Pages sebelum menyatakan tampilan live terverifikasi.



## 31 Desember 2026 — Koreksi tinggi dan ruang vertikal hero Bedugul

- [x] Menyamakan tinggi minimum hero dengan master homepage: 315px desktop dan 350px mobile.
- [x] Menyamakan padding isi hero: 70px atas/69px bawah desktop; 65px atas/20px bawah mobile.
- [x] Pada mobile, isi hero mengikuti perilaku master dengan posisi menempel ke bawah (align-items:flex-end).
- [x] Tombol booking dan itinerary serta gambar latar tetap dipertahankan.
- [ ] Menunggu regression browser dan deployment.


## 31 Desember 2026 — penyamaan hero Bedugul dengan hero master homepage

- [x] Menggunakan ukuran master homepage: minimum 315px desktop dan 350px mobile; padding isi 70px 0 69px desktop dan 65px 16px 20px mobile.
- [x] Menyamakan alignment, lebar isi 70% desktop/100% mobile, tipografi judul, overlay, serta perilaku background cover dengan master homepage.
- [x] Mempertahankan breadcrumb, label NORMAL TRIP · BALI, judul, deskripsi, dua CTA beserta tujuan aslinya, dan kredit foto.
- [x] Menghapus elemen tambahan subtitle dan tiga fakta agar hero hanya memuat elemen yang diminta.
- [x] Memperbarui browser smoke test untuk memeriksa elemen yang dipertahankan, ukuran/padding master, gambar, dua CTA, dan overflow pada 320/390/768/1280px.
- [x] Deployment GitHub Pages berhasil untuk commit `2ab4a8e434f49a521122e6b935d4377164b1a436` (workflow deploy `52924996594`).
- [ ] Validasi penuh gagal sebelum tes hero Bedugul dijalankan: regression shared-shell berhenti pada assertion lebar search navbar di `about-us.html` (`scripts/global-shell-smoke.mjs:146`). Tes hero Bedugul belum terkonfirmasi; perlu dijalankan setelah kegagalan shared-shell ditangani.


## 31 Desember 2026 — Penyamaan struktur hero Bedugul dengan homepage master

- Mengganti wrapper isi hero Bedugul menjadi struktur yang sama dengan homepage: `.bt-wrap.bt-hero-copy` sebagai shell luar dan `.bt-hero-content` sebagai blok isi di dalamnya.
- Menggunakan token lebar shell global, gutter yang sama dengan homepage, alignment kiri, lebar isi 70% desktop dan 100% mobile.
- Menyamakan breakpoint master (mobile sampai 760px), min-height 315px desktop/350px mobile, padding shell 70px 0 69px desktop dan 65px 0 20px mobile, serta tipografi H1/deskripsi.
- Breadcrumb, label, judul, deskripsi, dua tombol dan tujuan tautannya, foto Bedugul, serta kredit foto tetap dipertahankan.
- Memperbarui smoke test agar memeriksa wrapper master, posisi shell, rasio isi, breakpoint, tinggi minimum, padding, CTA, foto, dan overflow pada 320/390/768/1280px.
- Status validasi browser dan deployment: menunggu workflow commit terbaru; belum mengklaim pemeriksaan visual live.

- Urutan CI disesuaikan agar smoke test Bedugul berjalan sebelum regression shared-shell yang saat ini gagal pada halaman `about-us.html`; kegagalan global tidak lagi membuat tes Bedugul ter-skip.

- Koreksi lanjutan hasil browser 320px: shell sempat menyusut menjadi 244px karena ekspresi lebar CSS tidak menghasilkan lebar shell yang diharapkan. Perhitungan gutter diganti menjadi pengurangan eksplisit dua token gutter; pengujian ulang menunggu workflow terbaru.


## 31 Desember 2026 — Hero master dan navbar Bedugul memakai sumber bersama

- Menghapus implementasi hero duplikat dari `assets/js/views/home.js` dan seluruh aturan geometri/typografi hero Bedugul dari `assets/css/pages/bedugul-tour.css`.
- Memindahkan aturan hero master homepage (shell `.bt-wrap`, `.bt-hero`, background, overlay, padding, proporsi konten, heading, deskripsi, dan breakpoint 760px) ke `assets/css/global-shell.css`, yang dimuat oleh homepage dan Bedugul.
- Homepage dan Bedugul sekarang menggunakan class struktur yang sama; Bedugul hanya menyimpan konten spesifik berupa breadcrumb, label, judul, deskripsi, kredit foto, dan dua CTA.
- Memastikan Bedugul memuat stylesheet global yang sama, `global-shell.js` yang sama, serta font Manrope yang juga digunakan homepage. Header, secondary navigation, mobile menu, footer, dan perilaku search saat scroll dikelola shared shell, bukan implementasi halaman.
- Browser regression diperbarui untuk membandingkan computed style hero dan geometri navbar langsung antara homepage dan Bedugul pada 320/390/768/1280px, termasuk actual rendered hero height, serta menguji scroll-search dan mobile menu.
- Validasi browser/deployment menunggu workflow commit terbaru; tidak ada klaim visual live sebelum hasil tes selesai.


## 31 Desember 2026 — Finalisasi hero master dan navbar halaman Bedugul

- Hero homepage dan Bedugul sekarang memakai satu sumber CSS di `assets/css/global-shell.css`. Duplikasi CSS hero dari `assets/js/views/home.js` dan `assets/css/pages/bedugul-tour.css` telah dihapus.
- Wrapper hero menggunakan aturan full-width master yang sama; class warisan `dolphin-hero` dan `dolphin-hero-content` dilepas agar padding/overflow legacy dari `styles.css` tidak lagi mengubah geometri hero.
- Aturan konten master menetapkan lebar 70% desktop dan 100% mobile, tipografi Manrope, overlay, object-fit/position gambar, padding, dan breakpoint 760px. Baseline tinggi konten master menjaga tinggi render Bedugul tetap sama dengan homepage tanpa menambahkan search field palsu.
- Tinggi render yang terverifikasi pada viewport 320/390/768/1280px: homepage dan Bedugul masing-masing 434/366/460/436px (selisih maksimum 1px).
- Bedugul memakai `global-shell.css` dan `global-shell.js` yang sama dengan homepage serta body state `bt-home-view` agar header sticky/transparan mendapat aturan visual yang sama. Regression membuktikan secondary-nav, menu mobile, dan scroll-search handoff berfungsi pada homepage dan Bedugul.
- Breadcrumb, label, judul, deskripsi, dua CTA beserta href, background Bedugul, dan kredit foto dipertahankan.
- Deployment kode: berhasil pada run `52928555728`. Browser smoke hero/navbar: lulus untuk empat viewport. Validasi penuh masih gagal pada regression search bar `about-us.html` (40% lebar secondary navbar), bukan pada Bedugul. Pemeriksaan visual melalui browser publik tidak tersedia pada sesi ini; hasil yang diklaim adalah browser smoke Playwright lokal CI dan status deployment.


## 31 Desember 2026 — fondasi Master Shell dan koreksi alignment hero

- [x] Menetapkan satu kontrak Master Shell di `MASTER/02-DESIGN-SYSTEM/MASTER-SHELL-CONTRACT.md` untuk navbar, hero, footer, dan lebar container, dengan homepage Bali Trans sebagai acuan.
- [x] Memusatkan aturan lebar container di `assets/css/global-shell.css`: maksimum 1180px, gutter desktop 26px, gutter mobile 12px; digunakan bersama oleh navbar, hero content, mega menu, dan footer.
- [x] Menghapus aturan child hero yang memaksa `.bt-hero-copy` menjadi full-width dan menghilangkan centering `.bt-wrap`. Ini adalah penyebab isi hero bergeser ke tepi kiri viewport.
- [x] Mengubah bidang hero menjadi `width:100%` tanpa negative margin `100vw`; isi tetap berada pada container master terpusat.
- [x] Memperluas `scripts/bedugul-hero-smoke.mjs` agar menguji garis kiri/kanan hero content terhadap navbar dan footer pada homepage dan Bedugul, bukan hanya menyamakan tinggi hero.
- [x] Memperbarui dokumen Master navbar, hero, footer, System Map, Design Lock, dan indeks komponen agar menunjuk satu kontrak implementasi.
- [ ] Menunggu browser regression terbaru untuk memastikan alignment pada 320/390/768/1280px, lalu memeriksa deployment Pages dari commit terakhir.
- [ ] Audit dan migrasikan halaman lain yang memiliki hero lokal/legacy ke selector Master Shell; daftar pengecualian harus dicatat, bukan ditambal per halaman.


- [x] Audit lanjutan menemukan kelas kredit foto Bedugul salah sasaran: HTML `.bedugul-hero-photo-credit`, CSS `.dolphin-hero-photo-credit`. Selector diperbaiki agar kredit foto benar-benar absolute dan tidak menyusutkan flex container hero; regression memeriksa posisi tersebut.


- [x] Browser smoke hero Bedugul vs homepage berhasil pada 320/390/768/1280px: tinggi render masing-masing 459/366/460/436px; lebar container isi 296/366? /716/1180px; posisi kiri/kanan hero content sejajar dengan navbar dan footer. Kredit foto terverifikasi `position:absolute` dan tidak menyusutkan flex container.
- [x] Perilaku navbar bersama dan scroll-search handoff homepage/Bedugul lulus dalam smoke test.
- [ ] Validasi penuh masih berhenti pada regression existing `about-us.html`: field search saat terbuka tidak memenuhi assertion lebar sekitar 40% secondary navbar shell. Ini terpisah dari hero/navbar Bedugul.


## 31 Desember 2026 — Perbaikan sticky navbar Bedugul
- [x] Menemukan konflik `overflow-x:hidden` pada elemen root halaman Bedugul yang mengganggu perilaku sticky navbar bersama.
- [x] Mengganti root horizontal overflow menjadi `overflow-x:clip` agar clipping horizontal tetap terjaga tanpa membuat scroll container yang menghalangi sticky.
- [x] Menambahkan browser regression yang menggulir homepage dan Bedugul sungguhan lalu memeriksa posisi header tetap di top viewport.
- [ ] Menunggu hasil browser regression dan deployment commit perbaikan ini.


## 31 Desember 2026 — audit bersih dan Master Template One Day Tour (Bedugul)

- [x] Memastikan hero memakai struktur dan computed layout homepage master tanpa override CSS lokal untuk `.bt-hero*`.
- [x] Memastikan navbar desktop/mobile berasal dari global shell yang sama; sticky diuji setelah scroll nyata pada homepage dan Bedugul.
- [x] Menghapus `styles.css` gabungan dari Bedugul dan memuat hanya fondasi dasar, aturan locale yang diperlukan, global shell, serta CSS halaman One Day Tour.
- [x] Mengganti seluruh class `dolphin-*` warisan menjadi class generik `tour-*` dan `one-day-tour-*`.
- [x] Menghapus selector tak terpakai dan menyatukan aturan rekomendasi yang sebelumnya menjadi blok override susulan.
- [x] Memperbaiki selector CMS untuk heading, ringkasan, dan gambar hero master.
- [x] Menambah browser regression untuk CMS fixture, CSS legacy, master hero, navbar, sticky, dan empat viewport.
- [x] Membuat `MASTER/02-DESIGN-SYSTEM/ONE-DAY-TOUR-PAGE-TEMPLATE.md` sebagai kontrak halaman acuan berikutnya.
- [x] Browser regression Bedugul lulus: hero/navbar master pada 320/390/768/1280px, sticky setelah scroll, dan CMS fixture mengubah H1/ringkasan/gambar hero.
- [x] Deployment GitHub Pages berhasil pada commit `1a9eda6d41fc567758e92c139c4d55b0b4c55e78`.
- [ ] Validasi keseluruhan masih berhenti pada assertion shared-shell lama `about-us.html` (lebar search navbar ~40%); Bedugul hero smoke sudah lulus sebelum tes shared-shell tersebut.

- [x] Mengoreksi margin default `body` yang terungkap setelah stylesheet gabungan dilepas; hero kembali full-bleed tanpa mengubah konteks sticky navbar.
- [ ] Menjalankan ulang regression browser setelah koreksi margin dan memverifikasi deployment commit terbaru.

- [x] Menyeragamkan ID section menjadi generik (`tour-title`, `tour-itinerary-title`, `tour-pricing`, dan seterusnya) agar struktur dapat diduplikasi untuk One Day Tour lain.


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


## 31 Desember 2026 — alur pemesanan Bedugul Tour

- [x] Tombol Booking Sekarang pada hero Bedugul diarahkan ke halaman pemesanan khusus, termasuk saat konten hero diperbarui dari CMS.
- [x] Membuat alur tiga tahap: Detail Pemesan, Review & Pembayaran, dan Konfirmasi.
- [x] Mewajibkan negara, kota, nama lengkap, nomor WhatsApp, dan tanggal tour.
- [x] Menampilkan pilihan Regular (per kendaraan) dan Inclusive (per orang); harga satuan dan total dibaca dari rate katalog CMS Bedugul dan dihitung otomatis sesuai kuantitas.
- [x] Mengaktifkan hanya Bayar nanti di hari tour; transfer bank dan pembayaran online ditampilkan terkunci.
- [x] Menyediakan ringkasan konfirmasi tanpa mengklaim reservasi tersimpan atau terkonfirmasi karena endpoint create-booking/invoice/payment belum tersedia untuk integrasi frontend.
- [x] Uji alur browser pada viewport 390px dan 1280px; kedua paket berhasil dimuat dari API katalog dan total terhitung otomatis. Inclusive teruji Rp490.000/orang × 3 = Rp1.470.000; Regular diuji terhadap rate live per kendaraan × 2.
- [ ] Tahap berikutnya: sambungkan submit pemesanan ke backend, validasi server-side, nomor booking, dan status reservasi sebelum mengaktifkan konfirmasi final.
- [x] Deployment GitHub Pages berhasil pada commit `80d69de889d5f80d0185345e65291edd502a9571`.
- [ ] Validasi keseluruhan masih terhenti pada regression lama shared-shell `about-us.html` (lebar search navbar); Bedugul hero dan booking browser smoke berhasil.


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
