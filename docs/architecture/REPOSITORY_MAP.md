# Bali Trans — Repository Map

Last reviewed: 2026-10-28  
Baseline: architecture refactor on `main`, 2026-10-28

This is a navigation index, not a claim that every file has been fully dependency-traced. Verify references before changing or moving code.

## 1. Delivery and route entry points
| Bali Activity catalogue | `bali-activity/index.html` | Responsive activity homepage/catalogue; page-scoped CSS/JS; shared Global Shell |


| Area | Entry point | Responsibility |
|---|---|---|
| Main SPA and homepage | `index.html` | Loads SPA shell, CSS, global controls and ordered JS modules |
| Airport transfer | `bali-airport-transfer.html` | Standalone transfer search/service page |
| Airport booking | `bali-airport-transfer-checkout.html`, `booking-form.html` | Booking request forms; booking form is shared by supported services |
| Intercity transfer | `bali-intercity-transfer.html` | Intercity service page |
| Port transfer | `bali-port-transfer.html` | Port transfer page |
| Private day tour | `bali-private-day-tour.html` | Private tour sales page |
| Private transport | `private-transport.html` | Transport service and enquiry |
| Transport service index | `transport-service.html` | Transport category entry |
| Activities directory | `bali-adventure-activities.html` | Adventure/activity listing |
| Watersports | `watersport-*.html` | Individual watersport product pages and checkout |
| Car rental | `car-rental.html` | Car rental page/search |
| Legal | `terms-and-conditions.html` | Legacy/canonical Terms route compatibility |
| Invoice tools | `invoice.html`, `invoice-generator.html` | Standalone invoice view and generator |

The SPA itself also renders homepage, discovery, catalog, package detail, Dolphin Tour detail, blog/article, cart/checkout, account/help/contact/about and policy views based on query routes. These are not separate HTML documents.

## 2. SPA JavaScript dependency areas

| File/path | Owns | Change caution |
|---|---|---|
| `assets/js/data.js` | SPA package/article/locale/currency datasets | Shared data affects multiple views |
| `assets/js/legacy/app.js` | Archived monolithic predecessor; not loaded by `index.html` | Reference only; do not add features or delete before caller verification |
| `assets/js/state.js` | Shared in-memory UI state | Can affect navigation/cart/wishlist flows |
| `assets/js/navigation.js` | Query routing, route metadata and page SEO metadata | Route-wide impact; test direct links/back navigation |
| `assets/js/interactions.js` | Shared search, cart, wishlist and UI event handlers | High blast radius; avoid page-specific styling/logic here |
| `assets/js/global-shell.js` | Shared header/footer injection and global navigation actions | Shared by many routes; homepage and mobile shell must be regression-tested |
| `assets/js/views/home.js` | SPA homepage renderer | Protected: change only on explicit homepage request |
| `assets/js/views/discovery.js` | Discovery/destination routes | Check route keys and metadata mapping |
| `assets/js/views/catalog.js` | Catalog/package cards | Shared card changes can affect many categories |
| `assets/js/views/detail.js` | Generic package detail and tour-template dispatch | Dolphin-specific changes need regression checks |
| `assets/js/views/articles.js` | Blog listing/article renderer | Verify article IDs and internal routes |
| `assets/js/views/cart.js`, `checkout.js` | Cart and checkout views | Booking prototype only; no live payment |
| `assets/js/views/static-pages.js` | Static SPA pages such as help/legal/contact/account | Verify all footer destinations |
| `assets/js/views/` other modules | Feature-level view renderers | Keep renderers feature-scoped |

## 3. Standalone page assets

Rule: a standalone page's HTML should reference its dedicated page CSS and page JS from `assets/css/pages/` and `assets/js/pages/`. Some legacy shared/SPA styles and compatibility scripts still exist; check the actual HTML references before editing.

- Airport: `bali-airport-transfer.css`, `airport-search-experience.css`, `airport-vehicle-cards.css`; scripts include airport search, fare calculator and page interactions.
- Booking/checkout: `booking-form.css`, `bali-airport-transfer-checkout.css`; scripts include `booking-form.js`, `bali-airport-transfer-checkout.js`.
- Intercity/port/private tour/private transport: similarly named page CSS and form/controller scripts.
- Watersports: individual `watersport-*.css` files and relevant catalogue/checkout controllers.
- Invoice: `invoice.css`, `invoice-generator.css` and matching scripts.

- One Day Tour family: `one-day-tour-template.html` is the single structural master; product data lives in `data/one-day-tours/`; `assets/css/pages/one-day-tour.css` is the single shared stylesheet for all descendants including Bedugul; `assets/js/pages/one-day-tour-template-preview.js` is preview-only. The page generator and master smoke test are `scripts/build-one-day-tour-pages.mjs` and `scripts/one-day-tour-master-smoke.mjs`.

## 4. Data and content

- `assets/js/data.js`: SPA runtime datasets (packages, blogs, locale/currency and related view data).
- `content/bali-master-data.json`: destination master records, regions, categories, source/check status and editorial routing.
- `content/*.md`: launch preparation, audits and route/content reconciliation.
- `TEMPLATE-REGISTRY.md`: canonical list of approved/reusable templates.
- `TEMPLATE-PLAYBOOK.md`: standards for creating and modifying templates.

These sources are not interchangeable. When editing destination facts, inspect the master record and current runtime content before deciding which source is authoritative for the visible page.

## 5. Validation and release

- `.github/workflows/validate-prototype.yml`: source checks, route/data checks, browser smoke tests, local asset/anchor checks.
- `.github/workflows/deploy-pages.yml`: GitHub Pages deployment.
- `scripts/browser-smoke.mjs`: automated browser flows and mobile-width checks.
- `HANDOFF.md`: verified state, known failures and recent work.
- `ROADMAP.md`: next tasks and release criteria.
- `AUDIT.md`: confirmed architecture/UX risks and historical fixes.

## 6. Files with broad impact

Treat these as high-risk shared files and regression-test more than the target page when they change:
- `index.html`
- `assets/css/styles.css`, `assets/css/base.css`
- `assets/js/data.js`, `assets/js/state.js`
- `assets/js/navigation.js`, `assets/js/interactions.js`
- `assets/js/global-shell.js`
- workflow files and browser smoke tests

## 7. Known architectural debt

- Several standalone HTML entry points remain at repository root to preserve current public paths.
- The former 309 KB `assets/js/app.js` has been moved to `assets/js/legacy/app.js`; retain it until all possible callers are verified.
- `assets/js/interactions.js` and `assets/js/data.js` remain sizeable shared modules and should be decomposed only with regression coverage.
- Styles are split across shared entry files, page-specific CSS and some feature-level watersport styles; cascade ownership should be checked before moving rules.
- No package/build pipeline is assumed; the site is served statically and depends on external CDN assets.
- The architecture map should be updated when a page, template, shared module or source of truth changes.

## 8. Product page source ownership — 1 January 2027

- Multi-day tour source module is grouped under `produk-dan-layanan/paket-wisata-bali/`; catalog, shared template, and eight duration data folders are owned there.
- Duration folders use the current page/route identity: `paket-wisata-bali-3-hari-2-malam`, `paket-wisata-bali-4-hari-3-malam`, and `package-5-hari-4-malam` through `package-10-hari-9-malam`.
- Public HTML entrypoints remain in repository root to preserve existing GitHub Pages URLs. Their asset references now point to the grouped source module.
- Remaining page families are inventoried in `docs/architecture/PAGE-OWNERSHIP-AND-FOLDER-MAP.md`. Do not delete aliases, noindex tools, or review-state pages solely because they are absent from the sitemap.

### Current page-source moves — 1 January 2027

- Multi-day tour catalog, shared template, and eight duration data folders: `produk-dan-layanan/paket-wisata-bali/`.
- Transport Services page-specific CSS/JS: `produk-dan-layanan/transport-services/` (rental, airport transfer/checkout, intercity, port, legacy transport hub, private tour).
- Shared vehicle presentation assets: `armada/shared/private-transport.css` and `armada/shared/vehicle-detail.js`.
- Static HTML entrypoints remain at repository root. `scripts/rental-layout-smoke.mjs` now resolves the grouped rental form script; validation workflow scans JavaScript and CSS under the new product/armada folders.
- Full route and page ownership inventory: `docs/architecture/PAGE-OWNERSHIP-AND-FOLDER-MAP.md`.


## Customer-service shell alignment — 1 January 2027

- SPA customer-service routes: index.html?page=help, ?page=contact, ?page=order-confirmation, ?page=terms, and ?page=privacy; they render the same global navbar/footer and renderCustomerServiceHero().
- Member portal: member/index.html on the Railway API host; it consumes the exact public global-shell.css and global-shell.js assets from GitHub Pages. bt-public-site-url points generated navigation links to the public site origin.
- Shared hero modifier .bt-customer-hero is owned by assets/css/global-shell.css; content aligns with .bt-shell and .bt-footer-inner, with 70% desktop / 100% mobile content width and content-led height.
- Regression: scripts/customer-service-shell-smoke.mjs tests all six routes at 360, 390, 768, and 1280px.
