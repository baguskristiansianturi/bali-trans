# Bali Trans — Travel Website & CMS

Repository utama untuk website publik dan CMS server-backed Bali Trans. Website publik tetap mempertahankan frontend yang ada; dashboard operasional disajikan oleh backend Go + PostgreSQL. Checkout/booking/payment tetap mengikuti capability yang benar-benar sudah aktif, bukan sekadar tampilan UI.

## Status terverifikasi — 26 Desember 2026

- **Dashboard admin:** [Buka CMS Bali Trans](https://bali-trans-api-production.up.railway.app/admin/).
- **API:** [bali-trans-api-production.up.railway.app](https://bali-trans-api-production.up.railway.app). Database readiness `/readyz` terverifikasi HTTP 200.
- **Runtime deployment aktif:** `42d392f6-aaa2-4351-bb74-c42196dfc195` — Railway SUCCESS; runtime commit `38b6afca21c97b3d98e689ebc94b539687424706`.
- **Backend/database:** Go API terhubung ke Neon PostgreSQL; 23 migration rows diterapkan. Railway/Neon Free masih lingkungan transisi untuk uji/non-kritis, bukan hosting final.
- **CMS/catalogue alignment:** lima kelompok komersial kanonis digunakan oleh CMS dan public catalogue API. Produk lama tanpa kelompok masuk antrean klasifikasi manual. Tiket tetap draft sampai slot/allotment/operator confirmation/voucher/expiry siap.
- **Produk terbit saat snapshot:** satu produk, **Bedugul Tour Bali**, diklasifikasikan sebagai Paket Tur Harian; API filter `/api/v1/catalog/products?commercial_group=day_tour` mengembalikan produk tersebut (HTTP 200). Kelompok rental dengan sopir, rental tanpa sopir, tur beberapa hari, dan tiket belum memiliki produk terbit di database.
- **Armada saat snapshot:** enam kategori; empat master model kendaraan (satu active, tiga draft); belum ada unit fisik pada `fleet_units`. Pencarian availability tidak akan mengarang ketersediaan tanpa unit aktual.
- **Validasi:** source validation run `51951263571` PASS. Backend PostgreSQL integration/Go test/vet/API/container run `51950947631` PASS pada commit backend `e9db973d887fe5bbd1e7fb0bdf0c39f8e34a89bb`. Verifier Railway login CMS, database readiness, dan katalog Bedugul PASS.
- **Batas operasional:** CMS dan paket Bedugul terhubung; belum menyatakan rental availability atau ticket fulfillment siap dipakai untuk transaksi. Owner login produksi dan acceptance test di HP masih perlu dilakukan.

## Prioritas pengembangan

- Daftarkan hanya unit armada fisik yang benar-benar tersedia, lalu lengkapi kapasitas/ownership/kondisi serta cek passenger-first availability.
- Isi dan review produk untuk kelompok layanan lain melalui CMS; jangan menambah produk/harga/stock fiktif.
- Selesaikan ticket session/slot, supplier allotment, operator confirmation, voucher issuance, expiry dan redemption sebelum membuka publikasi tiket.
- Selesaikan pemisahan harga usulan dan rate resmi serta approval komersial sebelum memperluas penjualan.
- Lanjutkan security, backup off-server/restore drill, dan migrasi ke Hostinger VPS saat siap.

## Repository architecture

Start here before changing code:

1. [Architecture rules](./ARCHITECTURE.md) — module boundaries, protected areas, safe change workflow.
2. [Repository map](./docs/architecture/REPOSITORY_MAP.md) — page families, source ownership and high-risk shared files.
3. [Asset ownership rules](./assets/README.md) — CSS/JavaScript responsibilities.
4. [Template registry](./TEMPLATE-REGISTRY.md) — existing templates and reusable components.
5. [Template playbook](./TEMPLATE-PLAYBOOK.md) — standards for new or updated templates.
6. [Handoff](./HANDOFF.md), [roadmap](./ROADMAP.md), and [audit](./AUDIT.md) — current state, pending work and known risks.

### Main source layout

```text
/
├── index.html                 # SPA entry point; protect approved homepage
├── *.html                     # Existing standalone URLs; keep paths compatible
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── navigation.css
│   │   ├── footer.css
│   │   ├── global-shell.css
│   │   ├── styles.css         # SPA stylesheet entry
│   │   └── pages/              # Page-scoped CSS
│   └── js/
│       ├── data.js             # SPA runtime data
│       ├── state.js            # Shared SPA state
│       ├── navigation.js       # SPA routes and metadata
│       ├── interactions.js     # Shared SPA interactions
│       ├── global-shell.js     # Shared standalone shell
│       ├── views/              # SPA views by feature
│       └── pages/              # Standalone page controllers/forms
├── content/                    # Destination master data, audits and editorial content
├── scripts/                    # Browser smoke tests and validation helpers
├── docs/architecture/          # Architecture and dependency maps
└── .github/workflows/          # Validation and GitHub Pages deployment
```

The archived `assets/js/legacy/app.js` is the inactive predecessor of the current SPA modules; `index.html` does not load it. Keep it for reference and do not add new features there.

The project has two delivery patterns: a query-routed client-rendered SPA in `index.html`, plus standalone HTML pages whose current root URLs must remain compatible. Therefore, standalone pages are not being bulk-moved into a new folder until links, relative assets, form actions, canonical URLs and tests can be migrated safely in one verified change. Organizing source ownership first is safer than moving files for appearance alone.

For page-specific work, edit the page's own HTML/CSS/JS where possible. Shared files such as `assets/js/global-shell.js`, `assets/js/navigation.js`, `assets/js/interactions.js`, `assets/js/data.js` and `assets/css/styles.css` have a larger blast radius and require regression checks. The homepage renderer `assets/js/views/home.js` is protected unless homepage changes are explicitly requested.

## Batasan produksi yang masih terbuka

- Kartu paket/aktivitas belum seluruhnya terhubung ke inventaris dan availability backend; jangan menyatakan semua produk dapat dipesan langsung.
- Search is client-side and filters local prototype data; it is not live inventory search.
- Checkout publik belum membuat booking persisten di backend produksi dan belum memproses pembayaran nyata.
- Voucher/QR output is illustrative and is not a valid ticket.
- Any visitor counts, reviews, verification badges, instant-confirmation claims, guarantees, payment logos, exchange rates, contact numbers, social links, or policy links must be verified, replaced, or removed before launch.
- The actual WhatsApp number and final legal/business details must be confirmed before launch.
- Remote Unsplash images need final selection and licensing/use review.
- Preview proyek dan halaman internal tetap noindex serta di luar sitemap.

## Audit and release discipline

See [AUDIT.md](./AUDIT.md) for confirmed static findings and known risks. The default branch is `main`; changes are committed directly without pull requests when requested. A change is only considered deployed after the GitHub Pages workflow succeeds and the live site is checked.

The automated browser suite covers SPA routes, articles, package detail, mobile navigation, 360px overflow, the shared shell, watersport detail routing, and checkout interactions. Manual visual QA on a physical phone is still required before launch.


## Current source layout

The implementation remains a client-rendered SPA with query-based routes. The existing visual design is intentionally preserved while source code is separated into maintainable files.

- `assets/css/styles.css`: CSS entry point importing `base.css`, `navigation.css`, and `footer.css`.
- `assets/js/tailwind.config.js`: shared Tailwind theme configuration.
- `assets/js/data.js`: package, article, locale, and currency data.
- `assets/js/state.js`: shared UI state.
- `assets/js/navigation.js`: route handling and page metadata.
- `assets/js/views/`: discovery, static pages, home, catalog, detail, articles, cart, and checkout renderers.
- `assets/js/interactions.js`: shared UI handlers.
- `content/bali-master-data.json`: destination/category inventory and readiness.
- `content/PAGE_AND_ARTICLE_AUDIT.md`: destination inventory and audit findings.
- `content/ROUTE_MASTER_MAPPING.md`: reconciliation of 41 discovery route keys plus four individual Nusa Penida article routes against the destination master data.

Static validation does not replace browser QA. Prototype checkout is not a real booking/payment flow.
