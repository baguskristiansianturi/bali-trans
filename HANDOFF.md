## Status rilis — 3 Januari 2027

- [x] Halaman `rafting-and-ubud-tour.html` berhasil dibangun dari master dan terdaftar di katalog, homepage manifest, sitemap, inventaris, serta page ownership.
- [x] GitHub Pages deployment run `53335254793` SUCCESS.
- [x] Browser smoke khusus Rafting & Ubud lulus pada 320, 390, 768, dan 1280px: 11 section master, empat destinasi/pengalaman, delapan itinerary stop, enam FAQ, dua paket, review demo, dan tidak ada horizontal overflow.
- [!] Validasi repository menyeluruh masih gagal pada smoke lama `scripts/lovina-one-day-tour-smoke.mjs`; tes Rafting & Ubud sendiri sudah PASS dan deployment berhasil.

## 1 Januari 2027 — pembentukan One Day Tour Template

- [x] Menetapkan nama template **One Day Tour Template** dengan identitas teknis `one-day-tour-template`.
- [x] Menjadikan `bedugul-tour.html` sebagai sumber struktur/desain master keluarga One Day Tour tanpa mengubah URL publiknya.
- [x] Memberi penanda teknis pada elemen `main` dan setiap section: Hero, Tour Highlights, Tour Overview, Featured Destinations, Tour Itinerary, Tour Packages & Pricing, Why Choose This Tour, Frequently Asked Questions, Customer Reviews, Closing CTA, Related One Day Tours, dan Editorial Summary.
- [x] Memetakan Navbar dan Footer sebagai komponen global yang tetap dipanggil dari `assets/js/global-shell.js` dan ditata oleh `assets/css/global-shell.css`; tidak dibuat salinan lokal.
- [x] Membuat spesifikasi struktur dan kontrak pemakaian ulang di `MASTER/05-WEBSITE/ONE-DAY-TOUR-TEMPLATE.md`, lalu mencatatnya di Template Registry dan Master Catalog.
- [x] Tidak mengubah teks/konten Bedugul, harga, gambar, tautan, urutan bagian, desain global, atau perilaku JavaScript.
- [ ] Desain ulang/configurasi One Day Tour Hero sengaja ditunda ke tahap berikutnya.
- [ ] Ekstraksi CSS dan integrasi data reusable untuk halaman One Day Tour lain belum dilakukan; perlu audit terpisah agar tidak menduplikasi kode Bedugul.
- [ ] Menunggu validasi source, deployment GitHub Pages, dan pemeriksaan halaman publik. Template belum berstatus final/approved sampai validasi visual dan persetujuan.

## 1 Januari 2027 — penyempurnaan visual itinerary Bedugul
- [x] Menghilangkan border, radius, latar kotak, dan padding pembungkus timeline; garis pemisah bawah antaragenda tetap dipertahankan.
- [x] Mengganti lima angka penanda itinerary dengan ikon pin peta.
- [x] Menambahkan satu garis vertikal tipis yang menghubungkan pin-pin agenda berurutan; garis berhenti pada pin terakhir.
- [x] Perubahan hanya pada markup penanda itinerary dan aturan CSS yang sudah ada. Teks, jam, urutan agenda, catatan itinerary, serta panel informasi perjalanan tidak diubah.
- [ ] Menunggu validasi struktur dan deployment GitHub Pages.

## 1 Januari 2027 — tipografi tautan footer global
- [x] Tautan pada grup footer global (`.bt-footer-links a`) menggunakan 12px pada desktop dan 11px pada seluruh ukuran mobile, termasuk layar kecil.
- [x] Warna tautan diseragamkan menjadi hitam 80% (`rgba(0,0,0,.8)`) pada kondisi normal; interaksi hover/focus tetap memiliki penanda visual.
- [x] Perubahan dibatasi pada tautan navigasi di footer global; judul grup, deskripsi brand, tautan Selengkapnya, copyright, ikon sosial, dan konten halaman tidak diubah.
- [ ] Menunggu validasi workflow dan deployment GitHub Pages.

## 1 Januari 2027 — warna teks deskripsi panjang Bedugul
- [x] Paragraf editorial tepat di atas footer pada `bedugul-tour.html` menggunakan warna hitam 80% (`rgba(0,0,0,.8)`).
- [x] Ukuran teks 15px, jarak section dari konten sebelumnya 40px, dan jarak menuju footer 50px tetap dipertahankan.
- [x] Cache-buster stylesheet diperbarui agar perubahan warna dimuat browser.
- [ ] Menunggu workflow GitHub Pages dan pemeriksaan hasil deployment.

## 1 Januari 2027 — mengunci lima kartu rekomendasi Bedugul di atas footer
- [x] Section “Pilihan One Day Tour lainnya” mempertahankan tepat lima kartu hasil audit yang sudah ada di HTML; data CMS terkait tidak lagi menghapus atau mengganti daftar kartu khusus halaman Bedugul.
- [x] Grid desktop menampilkan tiga kartu pada baris pertama dan dua pada baris kedua; tablet memakai dua kolom dan mobile satu kolom.
- [x] Section dibuat terisolasi dalam alur dokumen dan efek transform hover pada lima kartu dinonaktifkan agar kartu tidak bertumpuk/menimpa area section sebelumnya maupun footer.
- [x] Cache-buster renderer Bedugul diperbarui ke `20270101-bedugul-five-cards-2`.
- [ ] Menunggu regression workflow dan deployment GitHub Pages untuk commit perbaikan ini.



## 1 Januari 2027 — menjaga kartu One Day Tour terkait Bedugul tetap tampil
- [x] Memperbaiki deteksi halaman Bedugul pada renderer CMS: identitas halaman dikenali dari slug produk **atau** URL `bedugul-tour.html` / `bedugul-tour-bali.html`.
- [x] Section “Pilihan One Day Tour lainnya” tidak lagi disembunyikan ketika respons CMS memakai slug alias atau tidak membawa daftar `content.related`; lima kartu statis tetap menjadi fallback yang selalu tampil pada halaman Bedugul.
- [x] Cache-buster `bedugul-live.js` diperbarui agar perbaikan segera dimuat browser.
- [ ] Menunggu pemeriksaan workflow dan deployment GitHub Pages.
## Perbaikan enam halaman layanan pelanggan — 1 Januari 2027

- Semua enam halaman (Bantuan, Kontak Kami, Member Area, Konfirmasi Pesanan, Syarat & Ketentuan, Kebijakan Privasi) memakai pola hero ringkas bersama yang menggunakan .bt-hero dan container .bt-wrap master.
- Navbar/footer SPA tetap berasal dari global-shell.js; Member Area memuat stylesheet dan script global shell yang sama dari GitHub Pages CDN. Header/footer lokal Member Area dihapus.
- global-shell.js mendukung meta bt-public-site-url agar tautan shell pada portal Railway menuju domain publik GitHub Pages.
- Hero text aligned left pada container yang sama dengan navbar/footer, 70% lebar desktop dan 100% mobile; tinggi mengikuti konten, bottom spacing 70px desktop / 52px mobile.
- Cache-buster untuk global shell dan static page renderer diperbarui.
- Browser regression scripts/customer-service-shell-smoke.mjs ditambahkan untuk keenam route pada 360/390/768/1280px; hasil CI dan deployment masih menunggu.

---


## Validasi sumber terbaru — 1 Januari 2027

- [x] JS syntax check lulus untuk file yang berada di `produk-dan-layanan/` dan `armada/`.
- [x] Route/content reference check lulus.
- [x] Local HTML asset reference check lulus setelah seluruh path lama di `about-us.html` dan `detail-mobil-bali.html` diperbarui.
- [x] Browser package regression run 6698 lulus untuk 3H2M, 4H3M, dan 5H4M–10H9M.
- [x] GitHub Pages deploy run 6603 SUCCESS untuk commit `f033b7d88c5e6e9c6381eec151b0860f0dc6af2e`.
- [!] Validation run 6715 berhenti pada rental desktop assertion `live date strip remains visible on desktop only`; path JS rental yang dipindahkan sudah berhasil dimuat dan tes mobile/tablet lulus sebelum assertion desktop. Ini isu responsive rental terpisah dari restrukturisasi folder.
- [!] Full comprehensive asset audit masih melaporkan baseline lain: sitemap belum memuat alias `detail-mobil-bali.html` dan template dinamis `paket-tour-detail.html`, serta inline scripts tersisa pada `bedugul-booking.html` dan `member-area.html`. Tidak diubah dalam scope folder ini.


## Page-family asset ownership — 1 January 2027

- Transport Services CSS/JS are grouped under `produk-dan-layanan/transport-services/`: rental, airport transfer/checkout, intercity, port, legacy transport hub, and private-tour page assets. 19 files moved; 10 HTML entrypoints updated without changing their public URLs.
- Shared fleet presentation assets now live under `armada/shared/`: `private-transport.css` and `vehicle-detail.js`. 15 vehicle detail entrypoints, the generic vehicle template, and two rental entrypoints were updated.
- The rental browser smoke script was updated to read the moved rental form source. CI now syntax-checks JS and checks CSS references in the new product and Armada folders.
- Public HTML entrypoints stay at root for compatibility; route ownership and statuses are tracked in `docs/architecture/PAGE-OWNERSHIP-AND-FOLDER-MAP.md`.


## Page source organization — 1 January 2027

- Multi-day tour source files moved from `paket-wisata/` to `produk-dan-layanan/paket-wisata-bali/`. Eight duration folders now use their current route/page slugs for 3H2M–10H9M.
- Updated script/style references in `index.html`, `paket-wisata-bali.html`, and the 3H2M/4H3M entrypoints. Public page URLs were preserved.
- Added `docs/architecture/PAGE-OWNERSHIP-AND-FOLDER-MAP.md` to map customer service, One Day Tour, Multi-Day, Transport Services, Armada, activities/experiences, editorial and internal pages. Only Multi-Day source has been physically moved so far; remaining families are next migration batches.
- Browser regression run 6698 passed 3H2M, 4H3M, and 5H4M–10H9M on mobile. The workflow later failed on a separate Bedugul CMS selector timeout (`#bedugul-title`).
- GitHub Pages deployment run 6586 succeeded for commit `bfdee830f322708351e3a8704c78b46b4547accd`.
- No page was deleted. Pages marked NOINDEX/REDIRECT/REVIEW are not assumed unused; remove only after inbound-link and dependency audit.

# Bali Trans — Handoff

## Verified work — 1 January 2027: rental cards and fleet availability

- GitHub Pages deployment succeeded on commit `b69a699de31dd40e2cacd199b3cbb79be7fa5a7e` (run: https://github.com/baguskristiansianturi/bali-trans/actions/runs/53056468280). Public page: https://baguskristiansianturi.github.io/bali-trans/sewa-mobil-bali.html
- Railway production API deployment succeeded on the same commit (deployment `977b4c93-4676-4549-8ef8-71b94d3f3a44`). Service domain: `bali-trans-api-production.up.railway.app`.
- Desktop rental card: vehicle title is 15px; desktop minimum card height is 173px. Changes are desktop-only; image dimensions, image fit/proportions, tablet and mobile layout are preserved. Desktop browser regression passed.
- Admin fleet workspace: the **Atur ketersediaan** action now opens the model-level availability calendar. Admins can block and cancel date ranges for an entire model; the unit calendar remains available for individual vehicles. Both async forms retain their form reference across API calls so a successful save refreshes the calendar correctly.
- Availability and checkout lead times are aligned: Reguler H-2, Premium H-2, Luxury H-5, Minivan H-5 (existing rule retained), Bus H-7, Super Bus H-7. Backend Go tests, vet, API build and production container build passed (run: https://github.com/baguskristiansianturi/bali-trans/actions/runs/53056468313).
- Admin fleet dashboard smoke passed (run: https://github.com/baguskristiansianturi/bali-trans/actions/runs/53056468319). Focused desktop rental-card and fleet schedule/model-block browser tests passed at desktop and 360/390/430px.
- Two broader validation suites still have separate failures: source validation stops at the existing `about-us.html` open-search-width assertion in `scripts/global-shell-smoke.mjs`; the full Admin workspace smoke stops later at missing `#bookingNextStatus`. These are not the focused fleet-availability tests and remain open.
- Production database currently has 18 active vehicle models but **0 physical fleet units**, 0 active calendar blocks and 0 active booking allocations. The live availability API is reachable and returns the 18 models, but correctly reports no available units. Do not invent units, ownership, plates or model years. Rental inventory is not ready to accept a vehicle booking until real fleet units are registered.
- Automated deployment status is confirmed; a separate visual inspection of the live page in a normal desktop browser remains outstanding. If an already-open tab still shows the old CSS, reload it without cache (Ctrl+Shift+R).

Updated: 2027-01-01
Default branch: `main`
Repository: https://github.com/baguskristiansianturi/bali-trans
Live preview: https://baguskristiansianturi.github.io/bali-trans/

## Verified working state

- The current site is a static GitHub Pages prototype with a client-rendered SPA and standalone service pages.
- Shared header/footer are injected by `assets/js/global-shell.js`; checkout pages intentionally omit the shared shell.
- The homepage design is approved and must not be changed unless explicitly requested.
- Footer routes were corrected: Help Centre, FAQ guide, Contact, About, Terms, Privacy Policy, Partner Enquiries, Account Access, and guest browsing.
- Account Access is now an honest status page. Account creation, sign-in, password recovery and saved booking history are not implemented because there is no secure account backend.
- Footer now has five groups at desktop width; CSS has a five-column breakpoint for large screens.
- Latest verified source validation and GitHub Pages deployment passed on commit `9c78bdf` (25 Oct 2026). CI covers 360px browser smoke checks, shared navigation overlays, SPA/static routes, private-transport/Contact/intercity/port/day-tour/Dolphin Tour WhatsApp handoffs, service-tab behaviour, and local HTML anchor targets. Manual visual QA on a physical Android phone and desktop browser remains outstanding.

## Recent commits

- `f8a9226` Fix shared footer links and account navigation
- `2fcf001` Add honest account access page for unsupported registration
- `73b4f27` Wire account page into SPA router
- `86eafca` Route registration and help actions to their real pages
- `a6fd616` Route FAQ footer link to FAQ guide
- `b0c4cfb` Connect account menu action to account page
- `c75cb96` Fix account route metadata syntax
- `0e5f515` Balance expanded footer columns on desktop

## Known limitations / next verification

- Real registration cannot be completed on static hosting alone; connect a secure backend/auth provider before enabling account creation.
- WhatsApp is configured as `628218187917` for Contact and transport enquiries; confirm this is the final official business number before launch.
- Automated 360px navigation and route smoke checks are passing; physical-device visual review is still outstanding.
- PR #29 (blog labels/shareable routes) and PR #32 (South Bali articles) remain separate, unmerged work; do not merge them into the transport soft-opening scope without checking the current router and launch priorities.
- PR #33 was closed as superseded because the current service-page CSS already shares hero rules.
- PR #23 was closed to preserve the approved homepage.
- `invoice.html` and `invoice-generator.html` now use external CSS and JavaScript files; their visual design was not changed.


## Verified work — 25 October 2026

- Removed the unrequested WhatsApp button from the global footer; WhatsApp remains available through intended enquiry forms only.
- Private transport, Contact, intercity transfer, port transfer, private day-tour and Lovina Dolphin Tour flows are covered by browser tests that capture generated WhatsApp URLs and assert the shared number and submitted details. Requests remain subject to team confirmation; no online payment is collected.
- Contact form's minimum planned date now uses the visitor's local calendar date rather than UTC.
- The legacy `terms-and-conditions.html` path redirects to the canonical SPA Terms view, where the general and car rental/private transport sections are expandable.
- CI now checks local HTML anchor links in addition to existing syntax, route, responsive overflow, and asset checks.
- Latest verified functional commit at time of this handoff: `9c78bdf221539012007dbe38c9006e8c2497d980`. Validation: https://github.com/baguskristiansianturi/bali-trans/actions/runs/40179651514. Deployment: https://github.com/baguskristiansianturi/bali-trans/actions/runs/40179651546.


## Private Tour Bali page update — 27 October 2026

- Redesigned only `bali-private-day-tour.html` and its dedicated stylesheet `assets/css/pages/bali-private-day-tour.css` to match the approved Private Tour Bali mockup.
- Added vehicle categories and fleet names, service inclusions, Regular Full-Day Tour vs Long Trip explanation, driver/service benefits, booking steps, enquiry form, terms notice and FAQs.
- Preserved the existing shared header/footer injection via `assets/js/global-shell.js` and restored the original four-item mobile bottom navigation (Explore, Activities, Guides, Cart). No homepage or global-shell changes were made.
- Added the preferred vehicle category to the WhatsApp enquiry payload in `assets/js/pages/bali-private-day-tour-form.js`.
- Source-level checks confirmed the page has one main element, references the page stylesheet/form script, includes all listed vehicle models, retains the mobile cart badge, and closes its document structure.
- **Pending release verification:** wait for GitHub Actions source validation and GitHub Pages deployment; then check the live page on Android/mobile and desktop. Do not treat this source update as visually verified until the deployed URL is inspected.


## Bali Dolphin Tour landing page refresh — 27 October 2026

- Reworked only the Dolphin Tour renderer in `assets/js/views/detail.js` and isolated styling appended to `assets/css/styles.css`; refreshed asset cache keys in `index.html` without changing homepage visuals, shared navigation, footer, or mobile bottom navigation.
- New hierarchy: promotional hero, benefits, Regular vs All-Inclusive cards, route-based vehicle selection, optional add-ons, live estimate, itinerary timeline with a paired scrollable destination panel, trip information, FAQ, Full Day Tour recommendations, separate Long Trips recommendations, and closing CTA before the shared footer.
- Regular Tour uses an illustrative route-specific base: Avanza Rp700,000, Innova Rp900,000, HiAce Rp1,300,000. These are prototype examples for the Lovina route, not verified final tariffs. All-Inclusive uses an illustrative Rp750,000/person starting estimate plus vehicle upgrade/add-ons; final business pricing still needs confirmation.
- Tour-page selections are passed into the existing Dolphin booking flow as a locked package/vehicle/add-on draft. Booking requests remain subject to confirmation and WhatsApp handoff; no real payment or inventory is implemented.
- Destination cards currently open the Blog list because destination-specific article routes for all stops are not yet present in `BALI_BLOGS`. Replace these with the exact article routes once the destination articles are published.
- The recommendation cards are structural examples; they route to the tour catalog and should later be driven by real package metadata/categories. Ensure the catalog has the corresponding products before treating them as live offerings.
- Source-level JavaScript parsing succeeded for `detail.js` and `checkout.js`. GitHub Pages deployment succeeded on `5cc160c48cb5a2a380d0dcc03845e68300f29080`: https://github.com/baguskristiansianturi/bali-trans/actions/runs/40498712484. Browser smoke tests passed the Dolphin Tour detail and booking-to-WhatsApp handoff, but the overall validation workflow later failed in an unrelated Airport Transfer checkout radio-click test (`input[name="btDirection"][value="to"]` intercepted by `.bt-form-grid`). Do not change Airport Transfer as part of this task; physical Android and desktop visual QA remains outstanding.


## Reusable template direction — 27 October 2026

- Canonical template/component index: `TEMPLATE-REGISTRY.md`. Check it before creating a page or component; update it when template status or source-of-truth files change.
- Shared booking form source is `booking-form.html` + `assets/css/pages/booking-form.css` + `assets/js/pages/booking-form.js`. Airport Transfer remains the visual reference; service adapters must customize fields, summary, validation and WhatsApp payload without inventing a new form design.
- The Dolphin Tour package CTA now uses the shared booking form with `service=full-day-tour` and `tourId=lovina-dolphin-tour`, passing package, vehicle, guest count, extras and return URL.
- GitHub Pages deployment succeeded on commit `49bb873` (workflow: https://github.com/baguskristiansianturi/bali-trans/actions/runs/40524000654). Browser smoke checks passed the default Airport Transfer form configuration and the Dolphin Tour shared-form flow through the WhatsApp request payload. The overall validation workflow still fails later on the known, separate Airport Transfer direction-radio interaction (`.bt-form-grid` intercepts the click); do not confuse that with the shared booking-form checks. Manual visual review on a physical Android phone and desktop is still outstanding.

- The project is in template/UI-UX design stage. The business offer is known; current work defines how it is presented and sold through clear section order, visual hierarchy, responsive behaviour, and a reusable information architecture. Do not treat the prototype as launched or assume sample prices/copy are approved commercial facts.
- Build semantic SEO structure into every approved template from the start: one clear H1, H2s for main sections, and H3s for relevant subsections/cards. Heading levels follow content hierarchy, not visual styling. Later copy/keyword refinement should fit the approved layout rather than trigger a redesign.
- Approve reusable templates before producing content at scale: (1) tour/service detail, (2) article/destination detail, (3) search results, and (4) booking form. Do not write a large batch of destination articles before the single-article detail template is approved.
- Reuse existing approved code before making new UI. The Airport Transfer booking form chosen as the visual reference is `booking-form.html` + `assets/css/pages/booking-form.css` + `assets/js/pages/booking-form.js`. Adapt that markup and styling for Dolphin Tour; do not recreate its visual system from scratch. Change only service-specific fields, validation, summary, and submission data. Keep existing reference form and other pages intact.
- Dolphin Tour itinerary is a concise schedule: approximate time, stop name, and a brief activity cue. Destination cards carry the short place description. Destination-specific detail links are future wiring work and must not point to nonexistent pages or a generic blog list.
- Full working principles and change-control rules: `TEMPLATE-PLAYBOOK.md`.


## Repository modularization — 28 October 2026

- Added `ARCHITECTURE.md`, `docs/architecture/REPOSITORY_MAP.md`, and `assets/README.md` as guides for module ownership, page families, and safe scoped changes.
- Added `.editorconfig` and `.vscode/` workspace defaults for consistent local editing in VS Code.
- Moved the former 309 KB `assets/js/app.js` to `assets/js/legacy/app.js` as an archive. `index.html` loads the active modular files and does not load the archived predecessor.
- Preserved public root-level HTML paths. Moving those documents without a tested compatibility strategy could break links and relative assets, so standalone HTML files remain entry points while page CSS/controllers live under `assets/css/pages/` and `assets/js/pages/`.
- Current validation is not fully green: JavaScript syntax and route/data checks pass, but Playwright fails on the existing Airport Transfer direction radio (`bt-form-grid` intercepts the click). The full suite must be rerun after that scoped failure is fixed.


## Destination architecture and editorial taxonomy — 1 November 2026

- Updated `TEMPLATE-REGISTRY.md`, `ROADMAP.md`, and `MASTER/03-GUIDELINES/ARTICLE-PRODUCTION-SOP.md` to separate the Destination Hub, Destination Category Catalog, Destination Place Detail and Editorial Article/Blog Detail page families.
- Public destination hierarchy: Destinations → Category → Place. Region is a secondary grouping/catalog destination, not a separate main section on the Destination Hub. Curated collections (Latest, Popular, Hidden Gems) remain editorial groupings.
- Breadcrumbs follow their actual page family. Destination place detail: Home → Destinations → Category → Place. Editorial article: Home → Blog → Article Title. Cross-links between the article and its related destination page are allowed, but the two page identities/templates remain separate.
- Editorial labels must reflect article contents. Do not default to Guide/Panduan. Use Travel Information for general travel information and add Tips when practical tips are genuinely present; Tips can apply across travel, shopping, transport, activities and other topics.
- Destination Master remains the source of place facts and analysis notes, not the article template or editorial taxonomy.
- No website code, route, visual layout or public URL was changed in this documentation update. Destination templates and current SPA route mapping remain pending audit and approval.


## Destination grouping implementation — 1 November 2026

- Added separate destination primary taxonomy to `content/bali-master-data.json`: each of the 87 existing records now has one `primary_category_id`, `characteristic_tags`, `record_kind` and `classification_status`; ambiguous and compound entries retain explicit review notes.
- Preserved `destinations[].categories` as the existing activity/theme cross-link field for compatibility. It must not be mistaken for the primary physical place category.
- Added three island-region identities (Nusa Penida, Nusa Lembongan, Nusa Ceningan) beneath the existing Nusa Islands parent group while preserving existing region IDs/routes.
- Added manual curated collection definitions for Latest, Popular and Hidden Gems; memberships remain empty pending editorial selection.
- Classified the Kuta blog article as Travel Information with Tips, linked its data to destination ID `kuta-beach`, and corrected its blog breadcrumb hierarchy. No visual layout or route migration was made.
- The Destination Master remains the source for place analysis and validation notes; current taxonomy classifications are provisional and do not mean all destination facts are verified.


## Destination Hub first implementation — 1 November 2026

- Added a dedicated SPA route `?page=destinations` and a separate Destination Hub renderer at `assets/js/views/destination-hub.js`, with page-scoped responsive styling in `assets/css/pages/destination-hub.css`.
- The page presents a landscape hero, breadcrumb, title/description, #BaliIsland and #Indonesia labels, a horizontally scrollable sticky category rail below the global sticky navbar, responsive destination cards, a designed zero-result state for every empty category, long-form Bali editorial copy, and the existing shared footer.
- Category names and destination identity come from `content/bali-master-data.json`; only articles explicitly marked `publicationStatus: 'PUBLISHED'` and linked by `relatedDestinationId` to a Master record of `record_kind: 'place'` become public cards. The current published destination article is Pantai Kuta; other categories remain visible with zero counts and empty states.
- Counts are derived from published article-to-Master relations. Latest uses Master record `master_added_at` / `master_updated_at` metadata and falls back to Master array order for legacy records; it does not sort by article upload date.
- Cards link to the published editorial article route, not to the legacy region discovery view. Destination Hub and Editorial Article remain distinct page families.
- Added the Destination Hub publication/count/Latest checklist to `SOP.md` and updated `TEMPLATE-REGISTRY.md`. Physical Android visual QA and final visual approval remain pending.


## Private transport soft-launch scope — 11 December 2026

- Narrowed the private transport request page to private vehicle-with-driver hire; airport-transfer and harbour-transfer tabs were removed from this page.
- Replaced one-way/return fields with a start date and end date, daily service hours, passenger count, preferred vehicle, pickup location, destination/area and itinerary notes.
- Rental duration is calculated as the date difference (end date minus start date). The form rejects an end date that is not later than the start date.
- The CTA sends a WhatsApp availability request for the entire selected period. It does not claim live inventory or confirm a reservation: vehicle scheduling and final price still require team confirmation.
- Added a direct link to the existing private tour page so the two soft-launch service families remain Private Transport and Tour Packages.
- Automated browser smoke test updated to cover date-range calculation and the WhatsApp payload. GitHub Actions validation/deployment for this change must be checked before calling it live.


## Car rental booking flow — 13 December 2026

- Added a dedicated standalone booking route: `car-rental-booking.html`, with page-owned CSS and JavaScript under `assets/css/pages/car-rental-booking.css` and `assets/js/pages/car-rental-booking.js`.
- The vehicle selection action on `sewa-mobil-bali.html` now passes the selected vehicle, category, capacity, rate, image, search date range and passenger count into the booking route.
- Frontend stages: trip/contact details → order summary and payment-method selection → terms acceptance → clean payment stage. The booking route does not load the shared global header/footer.
- The total is calculated from the selected vehicle's daily catalogue rate and the exact pickup/return date-time duration, rounded up to whole rental days.
- Payment options shown: pay at location (no deposit in this prototype), credit/debit card, bank transfer, virtual account and QRIS.
- **Backend/payment boundary:** no booking is submitted and no payment is collected. Online methods show an integration notice until the booking API and payment gateway are connected. A structured draft payload is exposed as `window.BALI_TRANS_BOOKING_DRAFT` and a `bali-trans:booking-ready` browser event for later integration.
- GitHub Pages deployment succeeded on commit `b68623e20e1bb7cc6bb370d0ec21ee2588326a1e` (workflow: https://github.com/baguskristiansianturi/bali-trans/actions/runs/49063076071).
- JavaScript syntax and route/content reference checks passed. The overall browser validation stopped earlier on the existing homepage hero-search assertion at `scripts/browser-smoke.mjs:93` (expected `page=discovery` URL); it did not reach the new booking flow. The live page could not be visually inspected by the current browser retrieval tool, so physical Android/mobile visual QA remains outstanding.


## Desktop navbar and sticky header — 30 December 2026

- Updated the shared desktop header to show the locale/currency selector (**ID | IDR** / **EN | USD**), Recently viewed, Wishlist, Blog, Help, and Log in with an account icon.
- The desktop category navigation row and desktop hamburger are removed from the visible desktop layout. The existing mobile hamburger and its separate menu content remain intact.
- Header sticky positioning is retained on all viewport sizes; homepage and rental-page CSS exceptions that previously forced relative/absolute positioning were adjusted.
- Source files changed: `assets/js/global-shell.js` and `assets/css/global-shell.css`; no new CSS/JS files or duplicate event handlers.
- Validation and Pages deployment are pending for this change. Do not call it complete until the matching workflow run succeeds and the live site is checked.

- Bumped the shared shell CSS/JS query versions in `index.html` to prevent the previous header assets from being served from browser cache.

- Updated `scripts/homepage-layout-smoke.mjs` so the automated layout expectation matches the new sticky-header requirement and explicitly tests desktop/mobile menu visibility plus the mobile menu open interaction.

- Final CSS cascade check: removed the homepage-specific forced `display:grid` from the hamburger sizing rule so the existing desktop breakpoint reliably hides it while the mobile default remains visible.

- A cascade audit found a second earlier homepage-specific `display:grid!important` on the hamburger; removed it so the shared desktop breakpoint is the single rule hiding the hamburger above 767px.


## Final verification — desktop navbar and sticky header (30 December 2026)

- Final source commit: `264f507b116259c79baac6f2e3b970649b26f25b`.
- GitHub Pages build/upload/deploy workflow `52758426876`: SUCCESS.
- Navbar-specific Chromium checks passed at 390px and 1280px: sticky positioning, pinned header after scroll, five desktop utility actions, desktop hamburger hidden, mobile hamburger visible, and existing mobile panel opens.
- Shared-shell route/layout regression passed for all 60 pages using the shared shell; JavaScript syntax and route/content reference checks passed.
- The overall source-validation run `52758426901` remains failed only at the separate Admin CMS/Fleet browser test, `scripts/admin-api-workspace-smoke.mjs:213`, which timed out waiting for `#fleetCategorySelect` options. This is a known unrelated validation issue and was not modified as part of the navbar task.
- Published URL: https://baguskristiansianturi.github.io/bali-trans/. Manual visual inspection of the live URL remains unverified because the current page-inspection route could not load the published page.


## 1 Januari 2027 — Penyelarasan vertikal kartu armada desktop
- [x] Pada breakpoint desktop (min-width: 1025px), jarak bagian bawah konten bagasi dan harga terhadap garis pemisah sebelum area aksi ditetapkan 10px.
- [x] Area Available on/tanggal dan tombol Lihat Detail tidak lagi memakai padding bawah 20px yang menggeser konten ke atas; keduanya dipusatkan vertikal di ruang antara garis pemisah dan batas bawah kartu.
- [x] Kolom foto, aturan object-fit/posisi gambar, grid tiga kolom, border kartu, serta seluruh aturan tablet/mobile tidak diubah.
- [ ] Menunggu CI, deployment GitHub Pages, dan pemeriksaan URL publik. Perubahan belum dinyatakan terverifikasi secara visual sebelum pemeriksaan tersebut selesai.


## 1 Januari 2027 — Penyamaan baseline harga dan spesifikasi kartu desktop
- [x] Pada breakpoint min-width: 1025px, elemen harga dan spesifikasi (Seat/Luggage) menggunakan perataan bawah yang sama di dalam grid row tengah.
- [x] Padding bawah kedua elemen ditetapkan 10px dari garis pembatas menuju area Available on dan tombol; padding atas tidak lagi menggeser titik visual masing-masing.
- [x] Perubahan dibatasi pada aturan desktop untuk `.bt-vehicle-specs` dan `.bt-vehicle-price-top`; markup/JS, gambar mobil, dimensi kolom foto, border, serta aturan tablet/mobile tidak diubah.
- [ ] Menunggu pemeriksaan browser regression dan deployment GitHub Pages untuk commit ini.


## 1 Januari 2027 — Penambahan lebar kolom foto armada desktop (+10px)
- [x] Track foto pada kartu armada desktop diperlebar sekitar 10px melalui grid track (minimum 245px dan preferred width `31% + 10px`); kolom informasi di tengah bergeser ke kanan mengikuti pembagian grid, sementara kolom harga/aksi tetap pada track tersendiri.
- [x] Gambar tetap memakai `object-fit: contain`, jadi seluruh kendaraan tetap terlihat tanpa crop. Tidak ada perubahan pada sumber gambar, tinggi kartu, border, atau struktur markup.
- [x] Tablet dan mobile tidak disentuh; breakpoint desktop saja yang berubah. Cache-buster stylesheet diperbarui dan regression rental memeriksa lebar minimum track foto desktop serta aturan frame responsif yang sudah ada.
- [ ] Menunggu regression, CI, deployment GitHub Pages, dan verifikasi halaman publik pada commit perubahan ini.


## 1 Januari 2027 — Kompaksi judul kartu armada desktop
- [x] Judul/nama kendaraan pada desktop ditetapkan 15px (sebelumnya 17px) dengan line-height 17px agar area judul lebih ringkas.
- [x] Baris judul kartu dikurangi dari 55px menjadi 50px dan tinggi minimum kartu/foto disesuaikan dari 178px menjadi 173px; pengurangan total 5px tanpa mengubah proporsi gambar atau kolom foto.
- [x] Perubahan hanya pada breakpoint desktop min-width:1025px. Tablet dan mobile tidak diubah. Regression memeriksa ukuran font judul desktop.
- [ ] Menunggu hasil CI, browser regression, deployment GitHub Pages, dan verifikasi halaman publik.


## Contact Inbox — 1 Januari 2027 (validasi belum dijalankan)

- Audit menemukan formulir Kontak sebelumnya hanya membuat tautan WhatsApp; tidak ada penyimpanan server atau inbox admin.
- Branch `contact-inbox-20270101` menambahkan endpoint publik `POST /api/v1/contact-enquiries`, tabel `contact_inquiries`, hashed-IP rate limit, endpoint admin terlindungi, serta menu Pesan Kontak.
- Form publik menerima email atau WhatsApp (minimal satu), layanan, tanggal opsional, dan pesan; sukses menampilkan reference code.
- Admin dapat mencari/filter pesan, membaca detail, mengubah status/prioritas, menyimpan catatan internal dan waktu follow-up, serta membuka email/WhatsApp untuk membalas.
- Browser smoke publik dan admin telah ditambahkan ke workflow. Belum dijalankan atau dideploy; validasi CI, migration, CORS, dan uji live masih wajib.
- Deployment Railway produksi memerlukan pilihan akun koneksi: Primary atau Bagus.


## Contact Inbox — hasil CI 1 Januari 2027

- Backend Go tests termasuk migration PostgreSQL, vet, API build, dan production container build lulus pada run `53138928249`.
- Browser smoke halaman layanan pelanggan lulus untuk 6 route pada 360, 390, 768, dan 1280px; Contact form POST dan reference code lulus; Admin Inbox GET dan PATCH status/prioritas/catatan internal lulus pada run `53139525273`.
- GitHub Pages deployment sukses pada run `53139322223`, commit `1078da31197a089277b9235e30440e920ba92432`.
- Backend Railway production belum diterapkan; uji live API/database belum dilakukan. User perlu memilih akun koneksi Primary atau Bagus sebelum Railway redeploy.
- Suite browser lainnya pada source workflow belum selesai; status harus diperbarui setelah run berakhir.


Catatan suite source validation

- Tes Contact Inbox dan customer-service shell lulus. Workflow source validation keseluruhan tetap gagal pada pemeriksaan rental desktop: live date strip terhitung `display:none` ketika tes mengharapkan terlihat. Ini di luar perubahan Contact dan perlu audit kalender rental terpisah.


## 1 Januari 2027 — penyatuan hero katalog One Day Tour ke master hero

- [x] `full-day-tour-bali.html` tidak lagi memakai struktur hero lokal `.tc-hero` / `.tc-hero-inner` yang memiliki container dan padding ganda.
- [x] Hero memakai komponen shared `.bt-hero` + `.bt-customer-hero`, background `.bt-hero-bg`, wrapper `.bt-wrap`, dan `.bt-hero-copy` / `.bt-hero-content` yang sama dengan hero master layanan pelanggan.
- [x] Breadcrumb mengikuti `.bt-customer-breadcrumb`; judul, deskripsi, dan kolom pencarian tetap berada di dalam container master 1180px agar garis kiri konsisten dengan navbar/footer.
- [x] Konten katalog dan perilaku pencarian/filter tidak diubah.
- [ ] Menunggu browser regression desktop/tablet/mobile dan GitHub Pages deployment; belum mengklaim hasil visual live sebelum diverifikasi.


## 1 Januari 2027 — layout dua kolom itinerary Bedugul (desktop)

- [x] Pada desktop (min-width: 1025px), itinerary/timeline ditempatkan di kolom kiri dan panel Informasi Perjalanan di kolom kanan.
- [x] Lebar kolom memakai proporsi 1.55fr : 0.85fr dengan jarak 20px; timeline menggunakan lebar penuh kolom kiri.
- [x] Panel Informasi Perjalanan dipindahkan ke dalam layout itinerary sehingga berada sejajar dengan timeline; isi dan empat poin informasinya dipertahankan.
- [x] Tablet dan mobile tetap menggunakan alur satu kolom melalui aturan default yang sudah ada; breakpoint responsif lama tidak diubah.
- [x] Panel Layanan Private Tour yang tersisa setelah harga tetap menjadi satu panel full-width tersendiri.
- [ ] Menunggu browser regression desktop 1280px serta tablet/mobile, dan deployment GitHub Pages; belum dinyatakan terverifikasi live.


## 1 Januari 2027 — penawaran Bedugul tiga kolom pada desktop
- [x] Bagian Penawaran di `bedugul-tour.html` disusun menjadi tiga kolom desktop: penjelasan perbedaan Regular dan All Inclusive di kiri, kartu Regular di tengah, dan kartu All Inclusive di kanan.
- [x] Penjelasan membedakan basis harga yang sudah tercantum: Regular per mobil dengan tiket/makan terpisah; All Inclusive per orang dengan transportasi, tiket destinasi, dan makan.
- [x] Pada tablet dan mobile, ketiga bagian kembali mengalir satu kolom; kartu dan CTA yang sudah ada dipertahankan.
- [ ] Browser regression desktop/tablet/mobile dan GitHub Pages deployment untuk perubahan ini masih menunggu verifikasi.


## 1 Januari 2027 — section alasan memilih Bedugul Tour dan FAQ dua kolom

- [x] Tepat setelah bagian Penawaran tiga kolom, ditambahkan satu section baru dengan dua panel sejajar pada desktop (min-width: 1025px): “Mengapa memilih Bedugul Tour?” di kiri dan FAQ di kanan.
- [x] Panel alasan berisi lima kelebihan yang sesuai dengan layanan yang dijelaskan di halaman: suasana dataran tinggi, tiga destinasi utama, perjalanan privat, dua pilihan paket, dan agenda yang dapat dibicarakan.
- [x] FAQ berisi enam pertanyaan tentang destinasi, durasi, perbedaan paket, tiket/makan, konsep privat, serta pemesanan dan ketersediaan. FAQ lama dipindahkan agar tidak ada duplikasi.
- [x] Tablet dan mobile menampilkan kedua panel secara bertumpuk; FAQ tetap berupa accordion native yang dapat dibuka pengguna.
- [ ] Menunggu CI/browser regression dan deployment GitHub Pages untuk commit ini. Belum menyatakan hasil live terverifikasi.


### Status deployment — section alasan memilih dan FAQ Bedugul (1 Januari 2027)

- GitHub Pages deployment workflow 53145940116 selesai dengan status SUCCESS setelah seluruh file halaman, stylesheet, dan dokumentasi perubahan dipush ke main.
- Pemeriksaan struktur sumber pada workflow 53145940169 masih berjalan saat catatan ini diperbarui; hasil browser regression desktop/tablet/mobile belum tersedia.
- Pemeriksaan sumber memastikan satu section baru berada setelah Penawaran dan sebelum catatan layanan, berisi tepat lima kelebihan serta enam FAQ; section FAQ lama sudah tidak ada sehingga konten tidak terduplikasi.
- URL publik: https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html
- Pemeriksaan visual langsung melalui pembaca halaman tidak berhasil dimuat; status deploy sukses tidak disamakan dengan verifikasi visual.


### Revisi visual — section Mengapa Bedugul dan FAQ (1 Januari 2027)

- [x] Menghapus seluruh border, radius, background panel, dan shadow pada pembungkus kedua kolom agar tampil terbuka dan editorial.
- [x] Mengganti pemisah item alasan dan FAQ menjadi garis bawah tipis berwarna abu-abu lembut.
- [x] Menambahkan hover/focus background abu-biru sangat muda pada tiap item alasan dan FAQ; FAQ yang sedang terbuka mempertahankan highlight lembut.
- [x] Mempertahankan dua kolom desktop, susunan bertumpuk di tablet/mobile, lima kelebihan, dan maksimal enam FAQ.
- [ ] Menunggu validasi workflow dan deployment GitHub Pages untuk revisi visual ini.


### Penegasan visual terbuka — Bedugul Why & FAQ (1 Januari 2027)

- [x] Cache stylesheet diberi versi baru agar browser meminta CSS terbaru.
- [x] Override akhir memastikan kedua panel tidak memiliki border, radius, background panel, outline, maupun shadow.
- [x] Item kelebihan dan FAQ hanya memakai garis bawah lembut; hover/focus/open memakai latar abu-biru muda.
- [x] Penanda nomor dibuat tipografi sederhana tanpa lingkaran/border.
- [ ] Menunggu deployment dan verifikasi workflow setelah perubahan terakhir.


### Pratinjau ulasan pelanggan Bedugul (1 Januari 2027)

- [x] Menambahkan section ulasan tepat setelah section alasan memilih dan FAQ Bedugul.
- [x] Menampilkan empat kartu contoh dengan avatar inisial, nama contoh, kota/negara, rating visual, dan kutipan contoh; setiap kartu diberi label contoh agar tidak disalahartikan sebagai ulasan asli.
- [x] Menambahkan carousel horizontal dengan tombol navigasi, scroll-snap, dukungan tombol panah keyboard, dan layout responsif desktop/tablet/mobile.
- [x] Menyiapkan struktur kartu yang dapat diperbanyak saat ulasan pelanggan terverifikasi tersedia.
- [ ] Menunggu validasi workflow dan deployment GitHub Pages; konten contoh harus diganti dengan ulasan asli sebelum dipublikasikan sebagai testimoni.


### Copy rekomendasi One Day Tour terkait Bedugul (1 Januari 2027)

- [x] Memperbarui judul pengantar dan deskripsi section Jelajahi Lebih Lanjut.
- [x] Mengganti rekomendasi lama menjadi lima paket: Bali Lovina Tour, Bedugul & Tanah Lot Tour, Ubud & Bedugul Tour, Bedugul & Jatiluwih Tour, dan North Waterfall & Bedugul Tour.
- [x] Menampilkan label kategori Long Trip dan Combination Trip sesuai klasifikasi yang diberikan.
- [x] Menyelaraskan ringkasan tiap kartu dengan kombinasi kawasan/destinasi; seluruh kartu mengarah ke katalog One Day Tour.
- [ ] Menunggu deployment dan validasi otomatis.


### Relevansi foto rekomendasi One Day Tour Bedugul (1 Januari 2027)

- [x] Mengganti lima foto generik pada kartu rekomendasi dengan foto yang menggambarkan lokasi/landskap terkait: Pantai Lovina, Pura Tanah Lot, terasering Tegallalang/Ubud, sawah Jatiluwih, dan Air Terjun Gitgit.
- [x] Memperbarui alt text agar mendeskripsikan foto yang benar-benar ditampilkan.
- [x] Menambahkan kredit foto dan tautan halaman sumber serta lisensi Creative Commons untuk memenuhi atribusi; foto dipotong mengikuti rasio kartu.
- [ ] Menunggu GitHub Pages deploy dan verifikasi URL publik serta pemuatan kelima gambar.
- Catatan validasi: workflow source validation terakhir gagal pada tes layout kalender rental desktop (scripts/rental-layout-smoke.mjs), bukan pada halaman Bedugul; tes lanjutan tetap perlu dipantau.


- [x] Pemeriksaan sumber gambar mengonfirmasi kelima lokasi pada halaman sumber Wikimedia Commons; host thumbnail dikoreksi ke `upload.wikimedia.org` (bukan `thumb.wikimedia.org`) agar URL gambar sesuai pola CDN yang benar.
- [ ] Deploy ulang setelah koreksi URL gambar pada commit `555b9459d86c8157e6c35d6cbe58924ed9fd8d1c` masih perlu dipastikan.


- [x] Menghapus paragraf kredit foto yang tampil di halaman publik Bedugul Tour; tidak menampilkan link eksternal/keterangan lisensi di bawah kartu rekomendasi. Tautan pada kartu tetap menuju katalog internal One Day Tour.


### Penyesuaian halaman Bedugul Tour — hapus section Layanan Private Tour (1 Januari 2027)

- [x] Menghapus seluruh section `LAYANAN PRIVATE TOUR` dari `bedugul-tour.html` sesuai arahan.
- [x] Mempertahankan CTA akhir halaman dan section `Pilihan One Day Tour lainnya`.
- [x] Mempertahankan lima kartu rekomendasi One Day Tour; cache-buster script Bedugul diperbarui agar perubahan terkait dimuat bersama revisi halaman.
- [ ] Menunggu workflow validasi dan deployment GitHub Pages; belum menyatakan perubahan live sebelum deploy berhasil.


### Deskripsi editorial Bedugul Tour tepat di atas footer (1 Januari 2027)

- [x] Menambahkan deskripsi editorial 150 kata yang merangkum perjalanan, tiga destinasi, pilihan Paket Reguler dan All Inclusive, serta layanan perjalanan privat; isi membahas paket dan pengalaman, bukan fitur halaman.
- [x] Menempatkan section sebagai section terakhir di dalam konten `bedugul-tour.html`, tepat sebelum footer global.
- [x] Mengatur teks paragraf 15px dengan line-height nyaman, garis pemisah abu-abu lembut, dan jarak vertikal 60px pada desktop; jarak disesuaikan untuk layar kecil.
- [x] Memperbarui cache-buster stylesheet khusus Bedugul.
- [ ] Menunggu validasi otomatis dan deployment GitHub Pages.


### Lebar deskripsi editorial dan jarak footer Bedugul (1 Januari 2027)

- [x] Memperluas kontainer deskripsi editorial agar mengikuti seluruh lebar area konten halaman, tanpa batas maksimum 980px.
- [x] Menetapkan ruang bawah 60px antara akhir section deskripsi dan footer global, termasuk pada layar mobile.
- [x] Mempertahankan garis pemisah lembut, jarak atas section, dan ukuran paragraf 15px.
- [x] Memperbarui cache-buster stylesheet Bedugul.
- [ ] Menunggu validasi otomatis dan deployment GitHub Pages.


### Koreksi lebar editorial Bedugul mengikuti kontainer halaman (1 Januari 2027)

- [x] Kontainer deskripsi editorial mengikuti aturan .tour-landing-section yang dipakai seluruh section utama: lebar maksimum 1180px dan gutter 24px desktop; pada layar hingga 700px mengikuti lebar calc(100% - 32px).
- [x] Menghapus override width:100% yang sebelumnya membuat deskripsi melebar melebihi kontainer section lain.
- [x] Jarak setelah section editorial ke footer memakai margin footer bersama sebesar 60px; padding bawah tambahan dihapus agar jarak tidak terhitung ganda.
- [x] Garis pemisah, jarak atas, dan ukuran paragraf 15px dipertahankan.
- [ ] Menunggu validasi dan deployment GitHub Pages.


### Penyesuaian jarak editorial Bedugul (1 Januari 2027)

- [x] Mengubah jarak sebelum section deskripsi panjang menjadi 40px, mengikuti kontainer dan lebar section halaman yang sama.
- [x] Mengubah jarak setelah deskripsi panjang menuju footer menjadi 50px melalui aturan footer Bedugul.
- [x] Mempertahankan garis pemisah lembut, ukuran paragraf 15px, dan lebar konten yang sudah dikoreksi.
- [x] Memperbarui cache-buster stylesheet pada halaman Bedugul.
- [ ] Menunggu validasi otomatis dan deployment GitHub Pages.


### Audit dan pembersihan aset Bedugul Tour — 1 Januari 2027

- [x] Memeriksa seluruh referensi CSS/JS pada `bedugul-tour.html`, pemilik shared shell, skrip carousel ulasan, integrasi CMS, dan aturan responsif halaman.
- [x] Menghapus pemuatan `assets/css/base.css` dari halaman Bedugul karena aturan di dalamnya tidak dipakai oleh markup halaman ini; stylesheet locale/navigation, global shell, Font Awesome, Inter, dan Manrope tetap dipertahankan karena masih menjadi dependensi aktif.
- [x] Menjadikan `locale.js` deferred. Urutan eksekusi tetap sebelum `global-shell.js`, sehingga selector bahasa/mata uang tetap tersedia tanpa memblokir parsing HTML.
- [x] Membersihkan CSS lama untuk `.tour-details-grid`, `.tour-service-note-section`, dan `.one-day-tour-plan-grid` yang tidak lagi ada pada struktur halaman aktif.
- [x] Memperbaiki cascade kartu One Day Tour terkait pada layar mobile: aturan khusus section terkait sebelumnya tetap memaksakan dua kolom walau aturan umum mobile satu kolom. Kini lima kartu terkait tersusun satu kolom dengan layout gambar/konten horizontal; konten dan urutannya tidak berubah.
- [x] Menghapus adapter CMS yang sudah tidak memiliki target markup: renderer harga lama yang mencari `.one-day-tour-plan-grid`, renderer panel detail/private-tour yang mencari `.tour-details-grid`, serta selector FAQ lama. Integrasi metadata, hero, deskripsi, benefit, destinasi, itinerary, FAQ, CTA, dan preview CMS tetap aktif. Harga yang tampil saat ini tetap berasal dari markup halaman; tidak ada perubahan teks atau nominal.
- [x] Mempertahankan `bedugul-reviews.js` karena menggerakkan tombol/keyboard carousel ulasan; mempertahankan `bedugul-live.js` untuk sinkronisasi konten CMS; mempertahankan `locale.js` dan `global-shell.js` untuk header/footer bersama serta locale.
- [x] Memperbarui regression test agar memeriksa struktur aktual: tiga kartu destinasi, lima kartu terkait, seluruh jarak antar-section aktual (60px, 40px, dan 50px sesuai kontrak), serta satu kolom untuk lima kartu terkait pada mobile.
- [x] Isi body halaman `bedugul-tour.html` tidak diedit: teks, harga, gambar, alt text, tautan, section, dan urutan delapan kartu dipertahankan.
- [ ] Menunggu hasil regression browser/CI, deployment GitHub Pages, dan verifikasi URL publik. Belum dinyatakan selesai sebelum hasil workflow diperiksa.
- Catatan cascade: selector yang berulang pada breakpoint berbeda tetap dipertahankan bila merupakan override responsif atau aturan final yang disengaja. Penggabungan massal lintas media query tidak dilakukan karena dapat mengubah cascade dan layout.

- [x] Audit lanjutan Bedugul: empat aturan rekomendasi yang duplikat pada konteks CSS dasar yang sama telah dihapus; override lintas breakpoint tetap dipertahankan. Cache-buster stylesheet dinaikkan ke `20270101-bedugul-cleanup-2`.
- [x] Test Bedugul hero pada workflow `53157232074` lulus sebelum suite rental yang terpisah. Suite source validation sebelumnya berhenti pada kegagalan rental desktop date strip (`scripts/rental-layout-smoke.mjs:75`), bukan pada Bedugul. Validasi ulang pada commit cleanup final sedang berjalan.


### Hasil validasi audit Bedugul — 1 Januari 2027

- [x] Pemeriksaan sintaks JavaScript, referensi route/content, dan aset HTML lokal pada workflow validasi selesai tanpa error.
- [x] Regression Bedugul `scripts/bedugul-hero-smoke.mjs` lulus pada commit final kode `1653204e2f5b945ce3aa5b33b0b799c73d1529ae`: viewport 320, 390, 768, dan 1280px; tiga kartu destinasi dan lima kartu terkait; layout kartu terkait satu kolom di mobile; jarak section 60px, editorial 40px, footer 50px; hero CMS dan sticky shared navbar.
- [x] Uji shared shell halaman customer service dan Contact Inbox juga lulus pada workflow yang sama.
- [ ] Workflow source validation keseluruhan berstatus FAILURE pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender armada desktop terdeteksi `display:none` padahal tes mengharapkan terlihat. Kegagalan ini tidak berasal dari halaman Bedugul; langkah Bedugul sudah selesai dengan SUCCESS sebelum langkah rental dijalankan.
- [ ] Deployment Pages untuk commit aset `d53906917823805f5959eba34d63f705d36ba508`: build dan upload static website sudah SUCCESS; tahap deploy masih berjalan saat catatan ini ditulis. URL publik baru dinyatakan selesai setelah job deploy terminal sukses.


## 1 Januari 2027 — Koreksi kesamaan layout One Day Tour Template

- [x] Struktur 12 section pada `one-day-tour-template.html` diselaraskan kembali dengan urutan dan class section `bedugul-tour.html` sebagai master visual.
- [x] Memulihkan struktur hero dengan background dan dua CTA, panel informasi di sisi itinerary, kontrol carousel ulasan, lima kartu tur terkait, serta wrapper editorial.
- [x] Konten spesifik Bedugul diganti dengan placeholder template; aset gambar contoh menggunakan placeholder netral. `bedugul-tour.html` tidak diubah.
- [x] Menghapus script khusus Bedugul dari halaman template; hanya locale dan global shell yang dimuat.
- [ ] Menunggu deployment dan validasi workflow terbaru. Kesamaan struktur sumber sudah diperiksa; verifikasi visual browser desktop/tablet/mobile tetap diperlukan.


## 1 Januari 2027 — mengubah One Day Tour Template menjadi demo visual terisi
- [x] Mengganti placeholder dokumentasi dengan contoh konten visual: Ubud Cultural Discovery, subjudul, tiga destinasi contoh, itinerary berjam, highlight, FAQ, CTA, dan lima kartu rekomendasi.
- [x] Mengisi dua kartu paket demo: Standard Package Rp750.000/mobil dan Premium Package Rp1.050.000/orang; angka dan rincian adalah data ilustrasi, bukan penawaran aktif.
- [x] Menggunakan Lorem Ipsum untuk deskripsi editorial dan deskripsi contoh, serta foto ilustrasi eksternal yang sesuai untuk menguji komposisi visual.
- [x] Bagian ulasan tetap mempertahankan struktur carousel master tetapi seluruh kartu dan catatan diberi label demo; tidak menampilkan testimoni pelanggan palsu.
- [x] CTA demo diarahkan ke bagian paket; halaman tidak mengirim pengguna ke proses booking aktif.
- [x] Halaman sumber bedugul-tour.html tidak diubah. Struktur section, kelas layout, dan pemanggilan shell global tetap dipertahankan.
- [ ] Menunggu workflow validasi, deployment GitHub Pages, dan pemeriksaan tampilan aktual desktop/tablet/mobile.


## 1 Januari 2027 — kartu destinasi One Day Tour menjadi enam
- [x] Section destinasi pada `one-day-tour-template.html` kini menampilkan enam kartu contoh dalam grid responsif.
- [x] Judul section diperjelas menjadi “Tempat yang dikunjungi di Ubud”; nama destinasi dan deskripsi tetap data dummy/Lorem Ipsum untuk pratinjau visual.
- [x] Struktur section dan kelas kartu master dipertahankan; `bedugul-tour.html` tidak diubah.
- [ ] Menunggu validasi dan deployment GitHub Pages.


### One Day Tour Template — palet editorial dan audit aset (1 Januari 2027)
- [x] Palet khusus preview ditambahkan melalui `assets/css/pages/one-day-tour-template.css`: heading non-hero #000; deskripsi dan short description rgba(0,0,0,.8).
- [x] Hero dan CTA penutup bergambar dikecualikan; warna dan treatment-nya tetap.
- [x] CSS dibatasi ke `data-template-id="one-day-tour-template"`; `bedugul-tour.html` tidak disentuh.
- [x] Audit script: tidak ada inline/legacy page script. `locale.js` dan `global-shell.js` adalah dua dependensi aktif untuk locale dan shared shell. Font Awesome, Inter, dan Manrope juga dipertahankan karena digunakan.
- [ ] Validasi responsif, workflow, deployment, dan pemeriksaan URL publik menunggu.



### Pedoman copywriting One Day Tour — 1 Januari 2027
- [x] Menambahkan batas panjang kata per komponen pada dokumen master: hero, highlights, overview, destinasi, itinerary, paket, why/FAQ, review, CTA, related tours, dan editorial summary.
- [x] Pengantar Perjalanan dibatasi maksimal 65 kata isi; 2 paragraf dianjurkan dan paragraf ketiga opsional.
- [x] Pedoman ini menjadi acuan saat membuat/mengisi copy berikutnya, tanpa mengubah layout atau konten halaman saat ini.


## 1 Januari 2027 — koreksi master One Day Tour dan propagasi ke Bedugul

- [x] Menegaskan `one-day-tour-template.html` sebagai sumber master; `bedugul-tour.html` adalah halaman turunan, bukan master.
- [x] Memusatkan palet editorial master ke `assets/css/pages/one-day-tour-master.css` tanpa selector yang hanya menargetkan halaman preview.
- [x] Memuat stylesheet master bersama pada `one-day-tour-template.html` dan `bedugul-tour.html`, sehingga judul section konten menjadi hitam 100% dan deskripsi menjadi hitam 80%; hero dan closing CTA tetap dikecualikan.
- [x] Menghapus stylesheet palet lama yang hanya berlaku untuk preview agar tidak ada sumber aturan ganda.
- [x] Mempertahankan konten, metadata SEO, harga, itinerary, foto, review, dan tautan booking Bedugul; tidak menyalin konten demo Ubud ke halaman produk.
- [x] Memperbarui dokumentasi master dan design-system agar kepemilikan template tidak lagi tertukar.
- [ ] Jalankan regression khusus Bedugul dan cek hasil deploy Pages sebelum menyatakan perubahan terverifikasi.
- [ ] Catatan batas teknis: CSS/visual master kini shared dan langsung berlaku ke halaman yang memuat file tersebut. HTML masih statis per halaman; propagasi otomatis perubahan markup/struktur memerlukan refactor shared partial/build renderer dan belum diklaim selesai.


### Lovina Tour — halaman detail One Day Tour (1 Januari 2027)
- [x] Dibuat `bali-lovina-tour.html` menggunakan kerangka `one-day-tour-template.html` (12 section).
- [x] Lima destinasi sesuai brief pengguna dimasukkan sebagai kartu, itinerary, FAQ, dan ringkasan editorial.
- [x] Harga ditandai sebagai ilustrasi awal, bukan penawaran final. Ulasan pelanggan tidak direkayasa.
- [x] Kartu Lovina di katalog One Day Tour diarahkan ke halaman baru dan sitemap diperbarui.
- [ ] CI/browser test dan deployment Pages masih harus diperiksa sebelum menyatakan halaman live.

- [x] GitHub Pages deployment sukses untuk commit `bb4ad9697ab1b95949cb6465ff4703008574275d` (workflow run 53168308992).
- [ ] Repository validation masih berlangsung pada smoke test layout rental; sintaks, route, aset lokal, dan Bedugul hero test yang selesai telah lulus. Pemeriksaan visual publik Lovina belum dapat dilakukan melalui browser eksternal pada sesi ini.


## 1 Januari 2027 — audit konsistensi Bedugul terhadap One Day Tour master

- [x] Audit perbandingan langsung antara `bedugul-tour.html`, `one-day-tour-template.html`, dan halaman turunan Lovina: ketiganya memakai 12 penanda section yang sama, urutan section, wrapper utama, class layout, FAQ accordion, panel itinerary, paket, carousel ulasan, CTA penutup, rekomendasi tur, dan editorial summary.
- [x] Memastikan tiga kartu destinasi Bedugul tetap dipertahankan karena rute produk Bedugul memang terdiri dari Pura Ulun Danu Beratan, Handara Gate, dan Wanagiri Hidden Hills. Jumlah kartu pada grid master fleksibel; enam kartu pada demo Ubud bukan syarat jumlah untuk setiap paket.
- [x] Menemukan perbedaan isi yang memengaruhi ritme visual: overview Bedugul sebelumnya 3 paragraf/sekitar 110 kata (melewati batas master maksimal 65 kata), editorial summary berupa satu paragraf panjang sekitar 150 kata, serta beberapa copy panel alasan memilih lebih panjang dari pedoman komponen.
- [x] Memadatkan overview menjadi 2 paragraf dengan total sekitar 40–50 kata dan memperpendek intro/deskripsi panel alasan memilih agar sesuai rentang copy master tanpa mengubah makna layanan.
- [x] Memecah editorial summary menjadi 3 paragraf ringkas yang masing-masing mengikuti rentang 35–60 kata; heading dan `aria-labelledby` diseragamkan ke ID `tour-editorial-title` seperti template.
- [x] Audit foto menemukan gambar kartu Handara Gate sebelumnya menampilkan sawah Jatiluwih, sedangkan gambar Wanagiri Hidden Hills menampilkan Air Terjun Gitgit. Kedua gambar diganti dengan foto yang sesuai lokasi dan alt text tetap mendeskripsikan objek yang benar.
- [x] Menyamakan cache-buster stylesheet layout Bedugul dengan master dan halaman Lovina: `20270101-kawasan-tour-cleanup-2`.
- [x] Mempertahankan harga, rincian paket, itinerary, FAQ, tautan booking, data CMS, carousel ulasan contoh yang diberi label, dan seluruh section lain yang tidak perlu diubah.
- [x] Script `bedugul-live.js` tetap dipertahankan untuk sinkronisasi data CMS; `bedugul-reviews.js` tetap dipertahankan untuk navigasi carousel. Keduanya adalah fungsi khusus halaman, bukan penyimpangan layout master.
- [ ] Menunggu regression browser Bedugul di desktop/tablet/mobile, pemeriksaan asset gambar, dan deployment GitHub Pages sebelum status akhir dinyatakan terverifikasi.


### Koreksi renderer CMS Bedugul agar markup dinamis tetap identik dengan master — 1 Januari 2027

- [x] Audit mendalam menemukan ketidaksesuaian utama setelah data CMS dimuat: `bedugul-live.js` membangun item itinerary dengan `.tour-timeline-number`, padahal master memakai urutan anak `.tour-timeline-pin`, `.tour-timeline-time`, dan `.tour-timeline-copy` beserta ikon lokasi SVG/font icon yang sama.
- [x] Renderer itinerary CMS diperbaiki agar menghasilkan struktur dan urutan elemen yang sama persis dengan `one-day-tour-template.html`; CSS grid tiga kolom, garis timeline, ukuran pin, dan breakpoint master kini tetap berlaku sesudah data backend masuk.
- [x] Ketika CMS tidak mengirim itinerary atau FAQ, halaman mempertahankan fallback statis Bedugul daripada menyembunyikan timeline atau mengosongkan accordion sehingga komposisi master tidak pecah.
- [x] Memperbaiki renderer label Closing CTA agar hanya memperbarui teks dan mempertahankan ikon panah serta struktur tautan master.
- [x] Memperluas `scripts/bedugul-hero-smoke.mjs`: fixture CMS sekarang menguji markup itinerary, urutan elemen, label/ikon Closing CTA, serta fallback lima agenda dan enam FAQ ketika data CMS kosong.
- [ ] Menunggu workflow validasi browser terbaru dan deployment GitHub Pages untuk commit perubahan renderer/test.


### Verifikasi akhir penyelarasan Bedugul — 1 Januari 2027

- [x] Regression browser Bedugul pada viewport 320, 390, 768, dan 1280px lulus pada workflow validasi `53169948719`, termasuk kesamaan tinggi/lebarnya hero terhadap master, alignment navbar/footer, jarak antar-section, tiga kartu destinasi, lima kartu tur terkait, dan tidak ada horizontal overflow.
- [x] Uji CMS Bedugul lulus: itinerary hasil render memakai `.tour-timeline-pin` + ikon lokasi, urutan anak `tour-timeline-pin → tour-timeline-time → tour-timeline-copy`, label Closing CTA tetap mempertahankan ikon panah, dan data itinerary/FAQ kosong tetap memakai fallback statis master.
- [x] Pemeriksaan sumber lulus untuk sintaks JavaScript, referensi route/konten, dan aset HTML lokal sebelum rangkaian browser tests dimulai.
- [x] Cache-buster script renderer diperbarui menjadi `20270101-master-itinerary-1`; cache-buster CSS Bedugul disamakan dengan template dan Lovina.
- [x] GitHub Pages deployment run `53169948561` untuk commit kode `fbac83397f8387fe7a24be09e2bb368e86643142` berstatus SUCCESS. URL: https://baguskristiansianturi.github.io/bali-trans/bedugul-tour.html
- [ ] Workflow validasi repository `53169948719` berstatus FAILURE pada tes terpisah halaman sewa mobil: `scripts/rental-layout-smoke.mjs:75`, date strip kalender desktop terbaca `display:none` padahal tes mengharapkan terlihat. Langkah browser Bedugul sudah selesai dengan SUCCESS sebelum tes rental berjalan; kegagalan ini bukan berasal dari halaman Bedugul. Langkah setelah tes rental dilewati oleh workflow.
- [ ] Pemeriksaan halaman publik melalui pembaca web tidak berhasil dimuat pada sesi ini; status deploy dikonfirmasi dari workflow, sedangkan pemeriksaan tampilan dan CMS dilakukan melalui browser smoke test lokal di workflow.


## 2 Januari 2027 — halaman Ubud and Bedugul Tour

- [x] Membuat `ubud-and-bedugul-tour.html` langsung dari `one-day-tour-template.html`, mempertahankan 12 penanda section, shared shell, CSS master, urutan komponen, FAQ accordion, itinerary timeline, panel informasi, dua kartu paket, carousel review demo, CTA, related tours, dan editorial summary.
- [x] Mengisi empat destinasi utama sesuai brief: Tegalalang Rice Terrace, Ubud Art Market, Ubud Royal Palace, dan Ulun Danu Beratan.
- [x] Itinerary dimulai dari penjemputan hotel pukul 07.00. Rute estimasi disusun dari Bedugul ke Tegalalang lalu pusat Ubud; jam singgah diberi keterangan estimasi dan dapat berubah menurut area hotel, lalu lintas, cuaca, serta durasi kunjungan.
- [x] Mengisi tujuh pilihan tur terkait: Full Day Ubud Tour (Normal Trip), Ubud and Kintamani Tour (Normal Trip), serta Ubud and Tanah Lot, Besakih, Canggu, Penglipuran Village, dan Uluwatu (Long Trip · Combination Trip).
- [x] Harga belum ditetapkan karena tidak diberikan dalam brief; kartu paket menampilkan status konfirmasi, bukan nominal harga yang dibuat-buat. Struktur paket Reguler per mobil dan All Inclusive per orang menunggu rincian komersial final.
- [x] Kartu ulasan tetap berupa contoh yang secara eksplisit diberi label demo; tidak ada testimoni atau rating pelanggan palsu.
- [x] Foto utama dan kartu destinasi menggunakan sumber Wikimedia Commons; atribusi nama fotografer dan lisensi ditampilkan sebagai teks tanpa tautan eksternal agar tetap mematuhi kebijakan navigasi internal Bali Trans.
- [x] Menambahkan Ubud and Bedugul Tour ke katalog `full-day-tour-bali.html` pada kelompok Combination Trip dan menambahkan URL baru ke `sitemap.xml`.
- [x] Menambahkan regression browser `scripts/ubud-bedugul-tour-smoke.mjs` ke workflow `.github/workflows/validate-prototype.yml`. Pengujian mencakup viewport 320, 390, 768, 1280px; 12 section; 4 destinasi; 7 tur terkait; itinerary; FAQ; paket; status review demo; dan horizontal overflow.
- [ ] Menunggu workflow validasi browser dan deployment GitHub Pages untuk commit halaman, katalog, sitemap, tes, workflow, dan dokumentasi.
- URL target: https://baguskristiansianturi.github.io/bali-trans/ubud-and-bedugul-tour.html

- [x] Koreksi ekspektasi regression test: grid destinasi master mempertahankan 3 kolom pada 768px, sementara grid tur terkait memakai 2 kolom pada rentang tablet. Tes kini memeriksa breakpoint masing-masing komponen, bukan mengasumsikan keduanya sama.
- [ ] Jalankan ulang validasi browser setelah koreksi tes; deployment konten sebelumnya sudah sukses, tetapi commit koreksi tes memicu deployment/validasi berikutnya.

- [x] Memverifikasi gambar melalui halaman sumber Wikimedia Commons dan mengganti URL `Special:FilePath` menjadi thumbnail langsung `upload.wikimedia.org` untuk mengurangi redirect; foto Penglipuran pada kartu tur terkait juga diganti ke foto Commons berlisensi CC BY-SA 4.0 dan atribusinya ditambahkan.
- [ ] Perlu memeriksa kembali run validasi/deployment terbaru setelah pembaruan URL thumbnail dan atribusi foto.

- [x] Regression browser khusus Ubud and Bedugul Tour lulus pada commit kode halaman dan tes: viewport 320, 390, 768, 1280px; 12 section; empat destinasi; tujuh related tours; enam item itinerary termasuk pickup 07.00; enam FAQ; dua paket; review demo ditandai; tidak ada horizontal overflow. Grid destinasi mengikuti master (1 kolom mobile, 3 tablet/desktop); grid tur terkait mengikuti master (1 mobile, 2 tablet, 3 desktop).
- [x] Pemeriksaan sintaks JavaScript, route/content references, local HTML assets, dan SEO monitor lulus.
- [ ] Workflow repository keseluruhan berstatus FAILURE pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: strip kalender armada desktop terbaca `display:none` padahal tes mengharapkan tampil. Tes khusus Ubud and Bedugul Tour sudah SUCCESS sebelum tes rental; kegagalan tidak berasal dari halaman baru.
- [ ] Deployment Pages untuk commit dokumentasi/kode terbaru `73aae6db0327e85975dbee430f3afbdae54af786` masih berstatus PENDING di GitHub Actions; build/deploy terminal belum dapat dikonfirmasi. Jangan nyatakan URL preview terbaru live sebelum job deploy sukses.


## Homepage — Paket Tour Populer (frontend catalogue binding)
- `assets/js/views/home.js` tidak lagi menyimpan 12 kartu One Day Tour statis. Bagian `PILIHAN PERJALANAN / Paket Tour Populer Kami` mempertahankan markup dan class kartu (`bt-activity-card`, `bt-activity-link`, `bt-activity-photo`, `bt-activity-info`, `bt-activity-love`) serta CSS/layout yang sudah ada.
- Homepage membaca `GET /api/v1/catalog/products?commercial_group=day_tour&limit=100`, lalu hanya menampilkan produk `product_type=one_day_tour` yang dikembalikan katalog publik (endpoint hanya mengembalikan status `published`), maksimal 12 kartu. Tidak ada kartu contoh/fallback statis; jika katalog gagal dimuat atau kosong, bagian ini disembunyikan.
- Foto dan nama memakai data produk CMS. Harga kartu mengambil rate berlabel `Reguler`/`Regular` saja dan ditampilkan sebagai `Mulai dari Rp…`; satuan `per_vehicle`/`per_person` tidak ditampilkan. Jika rate Reguler belum ada, harga tampil `Harga segera tersedia` dan tidak mengambil harga All Inclusive sebagai pengganti.
- Link detail menggunakan `content.public_url`, `content.detail_url`, atau `content.page_url` jika berupa URL same-origin; fallback memakai detail CMS bersama: `./bedugul-tour.html` untuk Bedugul dan `./paket-tour-detail.html?slug=…` untuk produk One Day Tour lainnya. Tidak ada perubahan CSS/desain kartu dan tidak ada mutasi backend/database.
- Harga yang sudah tersimpan di backend tetap menjadi sumber data; perubahan dan audit harga tetap dilakukan melalui alur admin yang sudah tersedia. Pekerjaan ini hanya menghubungkan frontend homepage ke katalog publik dan menyajikan harga Reguler.
- Status verifikasi commit `0e80489be02eb212e57fa64c0e1d3fdfc5277933`: GitHub Pages deployment SUCCESS (run `53175644452`); SEO audit SUCCESS (run `53175644459`); JavaScript syntax, route/content checks, dan local HTML asset checks PASS. Homepage browser smoke PASS pada 320, 390, 768, dan 1280px, termasuk maksimal 12 kartu, harga Reguler `Mulai dari`, URL detail, dan preservasi layout. Validasi repository penuh masih berjalan setelah homepage test.

- Uji homepage diperbarui di `scripts/homepage-layout-smoke.mjs`: mock API menerbitkan 13 One Day Tour dan satu produk aktivitas; browser memverifikasi batas 12 kartu, urutan katalog, foto CMS, harga Reguler berformat `Mulai dari`, tidak menampilkan satuan per orang/per mobil, URL detail produk, dan layout pada 320/390/768/1280px. Homepage browser smoke PASS pada commit `0e80489be02eb212e57fa64c0e1d3fdfc5277933`.

- Hasil akhir validasi repository untuk commit `0e80489be02eb212e57fa64c0e1d3fdfc5277933`: homepage smoke test sudah PASS sebelum job berhenti. Job keseluruhan FAILED hanya pada pemeriksaan terpisah `scripts/rental-layout-smoke.mjs:75` (`desktop: live date strip remains visible on desktop only`; hasil aktual `display:none`). Kegagalan rental ini tidak berasal dari homepage One Day Tour; dicatat sebagai pekerjaan terpisah dan tidak diubah dalam lingkup ini.


## 2 Januari 2027 — integrasi kartu One Day Tour homepage dengan halaman publik

- [x] Mempertahankan desain, markup kartu, class CSS, urutan section, dan seluruh layout homepage yang sudah disetujui; perubahan hanya pada sumber data dan fallback renderer kartu.
- [x] Menyatukan tiga halaman One Day Tour yang sudah dibuat (Bedugul, Lovina, Ubud & Bedugul) ke daftar homepage melalui manifest halaman publik, sehingga tidak bergantung pada keberadaan row katalog CMS.
- [x] Data katalog CMS tetap dipadankan berdasarkan slug; harga hanya dibaca dari rate Reguler/Regular CMS dan tetap ditampilkan sebagai `Mulai dari Rp...`. Jika rate CMS belum tersedia atau API gagal, harga tidak direkayasa dan label menjadi `Harga segera tersedia`.
- [x] Produk One Day Tour CMS lain tetap dapat ditambahkan setelah tiga halaman yang sudah ada, maksimum 12 kartu; produk non-One-Day Tour tetap difilter.
- [x] URL setiap kartu mengarah ke halaman publik yang sesuai; tidak mengubah backend, database, harga, atau alur audit admin.
- [x] Regression test ditambah untuk kondisi API CMS 503: ketiga halaman publik tetap tampil, tautannya benar, dan harga tidak dibuat-buat.
- [ ] Menunggu hasil homepage browser smoke, validasi repository, dan deployment GitHub Pages untuk commit perbaikan ini.
- [ ] Pemeriksaan langsung API produksi masih belum dapat dilakukan dari lingkungan pemeriksaan ini; daftar halaman publik tetap dipastikan tampil tanpa bergantung pada API.


## 2 Januari 2027 — arahan kerja Admin Dashboard, CMS, backend, dan Wishlist

CMS berada di dalam satu Admin Dashboard yang sederhana. Kelompok navigasi: Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, Pengaturan. Admin menggunakan CMS untuk Terbitkan/Live, Tahan, Ubah Harga, dan Unggulkan untuk promosi homepage “Spesial Untuk Anda — Promo & Penawaran”. Audit konten adalah tanggung jawab developer, bukan workflow admin.

Wishlist Member Area wajib benar-benar terhubung ke backend PostgreSQL: tambah/daftar/hapus, ownership per member, guest-to-member merge, sinkronisasi lintas perangkat, dan jalur lanjut ke keranjang/booking/itinerary. Jangan menganggap ikon hati atau penyimpanan localStorage sebagai implementasi.

Langkah berikutnya: audit aktual route/handler/service/migration dan Member Area; implementasikan kontrak/migration/API Wishlist; hubungkan UI; sederhanakan navigasi admin; jalankan integration + authenticated browser tests; deploy dan verifikasi. Jangan mengklaim aktif sebelum seluruh bukti tersedia. Railway/Neon tetap lingkungan transisi non-kritis; Hostinger VPS adalah target produksi setelah disiapkan, backup off-server, restore drill, dan persetujuan.


## 2 Januari 2027 — hasil implementasi dashboard dan Wishlist

Admin Dashboard telah disederhanakan pada `admin/dashboard-workspace.js` dan `admin/dashboard-workspace.css` menjadi enam kelompok navigasi: Ringkasan, Penjualan, Produk & CMS, Operasional, Keuangan, Pengaturan. Workspace lama tetap dipakai; hanya navigasinya yang dikelompokkan dan diringkas.

Member Wishlist menggunakan API authenticated `/api/v1/member/wishlist` dan tabel PostgreSQL `customer_wishlist_items`. Backend integration test yang ada menguji insert dan ownership (member lain tidak dapat menghapus item). UI daftar/tambah/hapus sudah terhubung; perubahan terbaru menambah aksi langsung Wishlist → Keranjang serta tetap mendukung Wishlist → Holiday Planner. Wishlist mensyaratkan login; guest/localStorage wishlist tidak disediakan.

Validasi terakhir: backend Go tests, admin JS syntax, OpenAPI YAML syntax lulus pada workflow #845. Go vet/build/container dan deploy #6913 masih berjalan saat catatan ini dibuat. Workflow browser #7021 sebelumnya terhenti oleh kegagalan test Contact/Admin inbox (tombol Buka tidak terlihat), bukan karena Wishlist; workflow #7025 harus dicek ulang. Belum ada authenticated live browser test untuk akun member nyata.


## Handoff validasi — 2 Januari 2027

Backend workflow #846 lulus penuh: Go tests, Go vet, API build, production container build, JS syntax dan OpenAPI YAML. GitHub Pages deployment #6918 juga lulus. Source checks #7030 lulus untuk syntax, route/content, dan HTML asset references, tetapi browser suite terhenti pada Contact/Admin Inbox smoke test karena test harness tidak mensimulasikan navigasi dashboard dan membiarkan view tetap hidden. Harness diperbaiki pada `scripts/contact-inbox-smoke.mjs`; rerun source/browser suite masih perlu dikonfirmasi. Belum ada inspeksi UI live terautentikasi untuk admin/member.


## Handoff — Wishlist homepage aktif (2 Januari 2027)

Tombol Wishlist pada kartu One Day Tour homepage kini hanya muncul untuk produk katalog kanonis dengan ID dan status `published`. Klik mengarahkan ke `https://bali-trans-api-production.up.railway.app/member/` dengan parameter `wishlist` dan `wishlist_title`; setelah login/sesi terdeteksi, `member/member.js` memeriksa duplikasi, menyimpan via API member, membersihkan query intent, dan membuka tab Wishlist. Item bisa diteruskan ke Holiday Planner atau Keranjang. Hati dekoratif di kartu aktivitas/promosi statis dihapus sampai ada produk kanonis.

Homepage browser smoke #7047 lulus termasuk redirect Wishlist; backend #850 lulus (Go tests/vet/build/container); deployment Pages #6935 lulus. Source suite kemudian gagal pada rental desktop date-strip smoke yang tidak terkait perubahan Wishlist, sehingga langkah authenticated Admin CMS/Member Area berikutnya dilewati. Jangan klaim browser live member terautentikasi sudah diverifikasi.


## Handoff — inventaris One Day Tour (2 Januari 2027)

Daftar terpusat berada di `MASTER/05-WEBSITE/ONE-DAY-TOUR-INVENTORY.md`. Jumlah awal halaman produk yang sudah dibuat: **3** — Bedugul Tour (`bedugul-tour.html`), Lovina Tour (`bali-lovina-tour.html`), dan Ubud and Bedugul Tour (`ubud-and-bedugul-tour.html`). Template master dan katalog tidak masuk hitungan. Setiap pembuatan halaman baru atau perubahan URL/status wajib memperbarui inventaris ini. Status dibuat tidak otomatis berarti deployment/live sudah diverifikasi.


## Handoff — kartu rekomendasi Bedugul Tour (2 Januari 2027)

Bagian “Pilihan One Day Tour lainnya” di `bedugul-tour.html` berisi lima kartu. Bali Lovina Tour kini diarahkan ke `./bali-lovina-tour.html`, dan Ubud & Bedugul Tour ke `./ubud-and-bedugul-tour.html`. Tiga kartu yang belum memiliki landing page—Bedugul & Tanah Lot, Bedugul & Jatiluwih, dan North Waterfall & Bedugul—tetap berupa kartu visual non-interaktif tanpa href, dengan label “Landing page sedang disiapkan”. Jangan hubungkan ke katalog/kontak sebagai pengganti landing page. Setelah masing-masing landing page selesai dibuat, baru pasang jalur langsungnya dan perbarui `MASTER/05-WEBSITE/ONE-DAY-TOUR-INVENTORY.md`. Smoke test Bedugul sudah diperluas untuk mengunci perilaku ini; workflow dan deploy masih harus diperiksa.


## North Waterfall & Bedugul Tour — 2 Januari 2027

- [x] Membuat `nort-waterfall-and-bedugul-tour.html` dengan struktur 12 section dari template master One Day Tour.
- [x] Mengisi lima destinasi sesuai brief: Banyumala Twin Waterfall, Wanagiri Hidden Hills, Tamblingan Lake, Ulun Danu Beratan Temple, dan Banjar Hot Spring.
- [x] Menyusun itinerary long trip dengan penjemputan pagi; waktu kembali dapat mencapai malam hari dan jadwal bersifat estimasi.
- [x] Harga paket tidak direkayasa; nominal ditandai “Konfirmasi” sampai harga final disetujui.
- [x] Bagian “JELAJAHI LEBIH LANJUT” berisi maksimal lima tur Bedugul terkait. Tiga halaman tersedia ditautkan langsung; Bedugul & Tanah Lot serta Bedugul & Jatiluwih tetap planned tanpa href.
- [x] Mengaktifkan kartu North Waterfall & Bedugul di `bedugul-tour.html`, menambahkan kartu ke katalog One Day Tour, sitemap, dan inventaris pusat.
- [ ] Menjalankan browser regression untuk halaman baru dan workflow validasi repository.
- [ ] Memastikan GitHub Pages deployment sukses dan memeriksa URL publik sebelum status live dinyatakan.


## Koreksi struktur section North Waterfall & Bedugul — 2 Januari 2027

- [x] Memastikan section Why/FAQ yang bersarang ditutup satu kali sesuai struktur master; menghapus penutup section berlebih agar DOM tidak terpotong.
- [x] Kartu rekomendasi Bedugul diperbaiki menjadi 3 tautan aktif (Lovina, Ubud & Bedugul, North Waterfall & Bedugul) dan 2 kartu planned non-interaktif (Tanah Lot, Jatiluwih).
- [x] Workflow browser validation diperbaiki: smoke test North Waterfall dijalankan sebagai step tersendiri, bukan duplikasi key `run` pada satu step.
- [ ] Menunggu ulang workflow validasi dan deployment untuk commit koreksi ini.


## Status akhir halaman North Waterfall & Bedugul — 2 Januari 2027

- [x] Browser regression khusus halaman baru lulus pada workflow #7086, mencakup 12 section master, lima destinasi, lima kartu terkait Bedugul, tujuh titik itinerary, enam FAQ, dua paket, empat viewport, dan tidak ada horizontal overflow.
- [x] Browser regression Bedugul lulus pada workflow #7086; kartu North Waterfall aktif dan dua rencana lainnya tetap non-interaktif.
- [x] GitHub Pages deployment #6974 SUCCESS untuk commit `69b40474b975477ebcaf0cd0b64c251390f09783`.
- [!] Workflow validasi repository #7086 berakhir FAILURE pada tes terpisah `scripts/rental-layout-smoke.mjs:75` karena date strip kalender desktop terbaca `display:none`. Browser smoke halaman North Waterfall & Bedugul dan Bedugul sudah PASS sebelum langkah rental; kegagalan tersebut tidak berasal dari halaman One Day Tour.
- [ ] Web reader tidak dapat membuka URL publik dalam sesi pemeriksaan; verifikasi deploy berasal dari GitHub Pages workflow dan verifikasi tampilan berasal dari browser smoke.


## Hasil akhir validasi repository #7086 — 2 Januari 2027

- [x] Langkah source checks, local asset references, shared shell, Contact/Admin inbox, Bedugul hero, Ubud & Bedugul, North Waterfall & Bedugul, serta homepage smoke lulus.
- [!] Workflow penuh berhenti pada rental layout smoke `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop `display:none`, padahal tes mengharapkan tampil. Ini isu terpisah dari halaman One Day Tour dan sudah ada dalam catatan pekerjaan rental.
- [x] GitHub Pages deployment run #6974 SUCCESS untuk halaman One Day Tour; deployment dokumentasi lanjutan akan diverifikasi terpisah.


## Bedugul & Jatiluwih Tour — 2 Januari 2027

- [x] Membuat halaman detail `bedugul-and-jatiluwih-tour.html` dari kerangka One Day Tour master dengan 12 section.
- [x] Menambahkan lima destinasi sesuai permintaan: Ulun Danu Beratan Temple, Handara Gate, Jatiluwih Rice Terrace, Alas Kedaton, dan Taman Ayun Temple.
- [x] Menyelaraskan lima kartu rekomendasi pada halaman Bedugul, North Waterfall & Bedugul, Ubud & Bedugul, dan halaman baru. Tautan hanya aktif untuk halaman detail yang benar-benar tersedia; Bedugul & Tanah Lot tetap planned/non-klik.
- [x] Menambahkan halaman ke katalog dan sitemap; memperbarui inventaris menjadi lima halaman detail.
- [x] Menambahkan browser smoke khusus halaman baru dan memperbarui regression check untuk tautan silang Bedugul.
- [ ] Menunggu hasil browser validation dan deployment.


## Verifikasi Bedugul & Jatiluwih Tour — 2 Januari 2027

- [x] Browser smoke halaman Bedugul & Jatiluwih lulus pada empat viewport (320/390/768/1280 px), mencakup 12 section master, lima destinasi, lima kartu rekomendasi, tujuh titik itinerary, enam FAQ, dan dua paket.
- [x] Regression Bedugul, Ubud & Bedugul, serta North Waterfall & Bedugul lulus setelah tautan silang diselaraskan ke maksimum lima rekomendasi. Kartu Tanah Lot tetap non-klik karena landing page belum dibuat.
- [x] GitHub Pages deployment #7005 SUCCESS untuk commit `a622d59649039ab3ba5fe605f9bb89bcad22ac3e`.
- [!] Validasi repository penuh #7117 berhenti pada tes kalender desktop sewa mobil `scripts/rental-layout-smoke.mjs:75` (date strip `display:none`). Ini terpisah dari pekerjaan One Day Tour; seluruh tes One Day Tour yang dijalankan sebelumnya PASS.
- [ ] Web reader tidak dapat memuat URL publik secara langsung pada sesi ini; deploy dikonfirmasi dari workflow GitHub Pages, dan responsivitas diuji lewat browser smoke di CI.


## Sinkronisasi homepage One Day Tour — 2 Januari 2027

- [x] Akar masalah ditemukan pada `assets/js/views/home.js`: fallback manifest homepage sebelumnya hanya mendaftarkan tiga halaman (Bedugul, Lovina, Ubud & Bedugul), sehingga halaman statis baru tidak muncul meskipun file detailnya sudah live dan katalog One Day Tour sudah diperbarui.
- [x] Manifest homepage sekarang memuat kelima halaman detail yang benar-benar sudah dibuat, termasuk North Waterfall & Bedugul (`nort-waterfall-and-bedugul-tour.html`) dan Bedugul & Jatiluwih (`bedugul-and-jatiluwih-tour.html`).
- [x] Fallback tetap menampilkan halaman statis saat API CMS gagal; harga tetap "Harga segera tersedia" sampai ada rate Reguler kanonis, dan Wishlist tidak ditampilkan tanpa record produk published.
- [x] `scripts/homepage-layout-smoke.mjs` diperbarui untuk memverifikasi kelima halaman pada mode API normal dan saat API tidak tersedia.
- [ ] Menunggu hasil workflow validasi dan GitHub Pages deployment untuk commit perbaikan ini.
- Aturan publikasi berikutnya: setiap halaman One Day Tour baru yang sudah dibuat dan dipublikasikan wajib didaftarkan pada `pageManifest` homepage, selain diperbarui pada katalog, sitemap, dan inventaris. File HTML statis tidak dapat ditemukan otomatis oleh browser GitHub Pages tanpa manifest/indeks publik.


## 2 Januari 2027 — Bedugul & Tanah Lot Tour

- [x] Halaman detail `bedugul-and-tanah-lot-tour.html` dibuat dari struktur 12 section One Day Tour master, dengan empat destinasi: Ulun Danu Beratan Temple, Handara Gate, Wanagiri Hidden Hills, dan Tanah Lot Temple.
- [x] Katalog One Day Tour bertambah menjadi 26 kartu; manifest homepage mencakup enam halaman One Day Tour; sitemap dan inventaris diperbarui.
- [x] Kartu silang Bedugul & Tanah Lot diaktifkan pada empat halaman Bedugul terkait yang sudah terbit; halaman baru menautkan lima tur terkait dan tidak melebihi batas lima kartu.
- [x] Browser smoke khusus halaman baru ditambahkan untuk 320, 390, 768, dan 1280 px; homepage smoke diperluas untuk enam halaman, termasuk fallback saat API CMS tidak tersedia.
- [ ] Menunggu hasil validasi dan deployment GitHub Pages sebelum menyatakan halaman live.


### Hasil validasi Bedugul & Tanah Lot — 2 Januari 2027

- [x] Browser smoke halaman Bedugul & Tanah Lot lulus pada workflow #7150 untuk viewport 320, 390, 768, dan 1280 px: 12 section master, empat destinasi, lima rekomendasi terkait (semuanya tautan aktif), enam titik itinerary, enam FAQ, dua paket, dan tanpa horizontal overflow.
- [x] Browser smoke homepage lulus setelah assertion fallback diperbarui untuk enam halaman. Manifest dan fallback menampilkan halaman Bedugul & Tanah Lot.
- [x] Regression browser Bedugul, Ubud & Bedugul, North Waterfall & Bedugul, dan Bedugul & Jatiluwih lulus; tautan silang Tanah Lot aktif.
- [x] Pemeriksaan JavaScript syntax, route/content references, local HTML asset references, dan SEO Monitor lulus.
- [!] Validasi repository #7150 berhenti pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none`. Semua tes One Day Tour baru dan homepage yang dijalankan sebelumnya lulus; kegagalan rental tidak berasal dari perubahan halaman ini.
- [ ] GitHub Pages deployment run #7038 masih pending; halaman belum dinyatakan live sampai deployment selesai.


## East Nusa Penida Tour — 2 Januari 2027

- [x] Membuat `east-nusa-penida-tour.html` mengikuti kerangka One Day Tour master, termasuk shared navbar/footer dan seluruh section template.
- [x] Empat destinasi utama: Atuh Beach, Diamond Beach, Tree House Molenteng, dan Teletubbies Hill.
- [x] Mengubah seluruh 15 waktu itinerary dengan pengurangan 30 menit: 06.00 sampai estimasi tiba hotel 18.30. Biaya naik/memanjat Tree House Molenteng diberi keterangan tidak termasuk.
- [x] Memperbarui katalog One Day Tour pada kelompok Trip Antar Pulau; East Nusa Penida menjadi tautan halaman detail. Menambahkan kartu katalog West and South Nusa Penida dan Snorkeling and Nusa Penida serta menamai ulang kartu kombinasi menjadi West and East Nusa Penida Tour.
- [x] Menambahkan halaman ke manifest homepage dan sitemap; inventaris naik menjadi tujuh halaman detail.
- [x] Menambahkan browser smoke khusus empat viewport dan menghubungkannya ke workflow validasi.
- [x] Browser smoke West Nusa Penida lulus pada empat viewport (320, 390, 768, 1280 px); seluruh 12 section master, empat destinasi, empat pilihan tur terkait, 15 waktu itinerary, enam FAQ, dua paket, dan tidak ada horizontal overflow.
- [x] Browser smoke homepage lulus; manifest dan fallback statis memuat delapan halaman detail One Day Tour.
- [x] GitHub Pages deployment sukses pada run #7069 untuk commit `7fb9c62123ef4b905be93baadb9b065fdf05611e`.
- [!] Validasi repository run #7181 berhenti pada tes terpisah `scripts/rental-layout-smoke.mjs:75`: date strip kalender desktop terbaca `display:none` (expected tetap tampil). Browser smoke West Nusa Penida empat viewport dan homepage lulus; pemeriksaan syntax, route, serta aset HTML lokal juga lulus. Tidak ada perubahan pada sistem rental dalam pekerjaan ini.


## West Nusa Penida Tour — 2 Januari 2027

- [x] Membuat `west-nusa-penida-tour.html` mengikuti struktur One Day Tour master dan mempertahankan shared navbar/footer serta 12 section template.
- [x] Empat destinasi: Kelingking Beach, Angel Billabong, Broken Beach, dan Crystal Bay.
- [x] Mengurangi seluruh 15 waktu itinerary 30 menit dari jadwal pengguna; waktu menjadi 06.00 hingga 18.30.
- [x] Memperbarui kartu West Nusa Penida pada katalog agar menuju halaman detail baru; kartu East dan pilihan kombinasi tetap dipertahankan.
- [x] Menambahkan West Nusa Penida ke manifest homepage dan sitemap; inventaris halaman detail bertambah dari tujuh menjadi delapan.
- [x] Menambahkan browser smoke khusus empat viewport (320, 390, 768, 1280 px) dan memasukkannya ke workflow validasi.
- [ ] Menunggu hasil browser smoke, validasi repository, dan deployment GitHub Pages sebelum menyatakan halaman live.

- [x] Nama destinasi terakhir diselaraskan persis dengan permintaan: **Crystal Bay Beach** (halaman detail, browser smoke, dan inventaris).

- [x] Pembaruan nama **Crystal Bay Beach** dan copy destinasi dipublikasikan; GitHub Pages build dan deploy sukses pada workflow run `53191404510` setelah commit halaman `89e03e2397c50493bc95300473a5ce7dc4757d34`.
- [x] Browser smoke khusus West Nusa Penida lulus pada empat viewport (320, 390, 768, 1280 px), termasuk empat destinasi dengan nama **Crystal Bay Beach**, empat tautan tur terkait, 15 waktu itinerary, dan tanpa horizontal overflow.
- [ ] Validasi repository `53191404501` masih berjalan pada tes rental master desktop sticky layout; ini terpisah dari halaman tur. Validasi sebelumnya pernah gagal pada tes rental yang sama.


## West and East Nusa Penida Tour — 2 Januari 2027

- [x] Membuat `west-and-east-nusa-penida-tour.html` mengikuti struktur halaman One Day Tour master dan mempertahankan shared navbar/footer.
- [x] Empat destinasi: Diamond Beach, Kelingking Beach, Angel Billabong, dan Broken Beach.
- [x] Itinerary 11 agenda mengikuti seluruh waktu pengguna setelah dikurangi 30 menit: 06.00 sampai estimasi tiba hotel 18.30.
- [x] Bagian “JELAJAHI LEBIH LANJUT” menautkan East Nusa Penida Tour, West Nusa Penida Tour, West and South Nusa Penida Tour, dan Snorkeling and Nusa Penida Tour.
- [x] Kartu katalog West and East Nusa Penida diaktifkan menuju halaman detail; manifest homepage, sitemap, dan inventaris diperbarui menjadi sembilan halaman detail.
- [x] Browser smoke khusus empat viewport dibuat dan dimasukkan ke workflow validasi; hasil pengujian dan deployment akan dicatat setelah workflow selesai.


### Hasil validasi West and East Nusa Penida — 2 Januari 2027

- [x] Browser smoke halaman West and East Nusa Penida lulus pada empat viewport (320, 390, 768, 1280 px): 12 section master, empat destinasi, empat tur terkait, 11 agenda itinerary, enam FAQ, dua paket, dan tanpa horizontal overflow.
- [x] Browser smoke homepage lulus; manifest dan fallback saat CMS tidak tersedia menampilkan sembilan halaman detail One Day Tour.
- [x] Pemeriksaan JavaScript syntax, route/content references, dan local HTML asset references lulus.
- [!] Validasi repository #53192543300 berhenti pada scripts/rental-layout-smoke.mjs untuk date strip desktop; seluruh smoke One Day Tour sampai homepage termasuk halaman baru ini lulus sebelum langkah rental. Tidak ada file rental yang diubah.
- [x] GitHub Pages deployment sukses pada run #53192986636 untuk commit `a83ff48dd1bb3a6de4772097563a70dd8f405cd8`; halaman detail, katalog, manifest, dan sitemap telah ikut terbit.
- [x] Browser smoke West and East Nusa Penida serta homepage lulus pada run #53192986531.
- [!] Validasi repository #53192986531 berakhir FAILURE hanya pada tes terpisah rental master desktop sticky layout (date strip desktop terbaca `display:none`). Browser smoke West and East Nusa Penida, seluruh One Day Tour sebelumnya, homepage, syntax, route, dan local asset references lulus. Tidak ada file rental yang diubah.


### Finalisasi West and East Nusa Penida — 2 Januari 2027

- [x] Bagian ulasan pelanggan tidak menampilkan testimoni/rating rekaan; placeholder demo dan catatan preview internal dihapus. Smoke test memastikan tidak ada kartu ulasan demo.
- [x] Browser smoke West and East Nusa Penida lulus kembali pada empat viewport pada run #53193352524; homepage smoke juga lulus.
- [x] GitHub Pages build dan deploy versi final sukses pada run #53193352559.
- [!] Validasi penuh run #53193352524 berakhir FAILURE hanya pada tes rental master desktop sticky layout; seluruh langkah One Day Tour dan homepage yang dijalankan sebelumnya lulus. Tidak ada perubahan pada file rental.


## 2 Januari 2027 — penyelarasan komponen internal One Day Tour

Audit 10 record produk menemukan bahwa pemeriksaan sebelumnya hanya mengunci wrapper 11 section dan tidak memvalidasi komponen di dalam slot. Perbaikan menyelaraskan posisi catatan itinerary pada tujuh halaman, hero Nusa Dua and Ubud, serta struktur empty-state review Lovina dan West and East Nusa Penida. Smoke test kini memeriksa komponen internal wajib. Status selesai tetap menunggu hasil workflow source/browser dan deployment Pages.


### Verifikasi rilis perbaikan One Day Tour — 2 Januari 2027

- Commit: `f75e5db0dd3f504e89cab0eb91cbd91c9b1f3e7c`.
- GitHub Pages deployment run 7494: SUCCESS.
- Source smoke renderer dan kontrak komponen internal: PASS.
- Browser smoke khusus seluruh halaman One Day Tour yang memiliki test terpisah: PASS, termasuk West and East Nusa Penida pada empat viewport.
- Validasi penuh repository run 7606 masih berlangsung saat handoff ini ditulis; tidak boleh disamakan dengan kegagalan One Day Tour.
- Pemeriksaan visual manual langsung pada URL publik belum dikonfirmasi.
