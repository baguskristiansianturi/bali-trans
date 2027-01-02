# Bali Trans — Page Ownership & Folder Map

Updated: 1 January 2027. Repository: `baguskristiansianturi/bali-trans`, branch `main`.

## Organization rules

- Source folders use the actual page slug or SPA route key. Do not invent alternative URL names.
- Static HTML entrypoints remain at repository root while GitHub Pages publishes the repository root. Move page-owned CSS/JS/content only after updating references and testing direct routes, local assets, canonical URLs, sitemap, and browser flows.
- `NOINDEX`, `REVIEW`, and `REDIRECT` do not mean unused. Deletion requires a repository-wide inbound-reference scan and external-link/backlink review.
- Shared booking forms, global shell, CMS detail renderer, and shared templates stay in their owning shared modules; do not duplicate them into every product.

## Target parent folders

```text
layanan-pelanggan/
  bantuan/
  kontak-kami/
  member-area/
  konfirmasi-pesanan/
  syarat-dan-ketentuan/
  kebijakan-privasi/
produk-dan-layanan/
  full-day-tour-bali/
  paket-wisata-bali/                 # source moved in this change
  transport-services/
    sewa-mobil-bali/
    bali-airport-transfer/
    bali-intercity-transfer/
    bali-port-transfer/
    private-tour-bali/
  things-to-do-bali/
armada/
  kendaraan-toyota-calya/
  kendaraan-toyota-avanza/
  ...one folder per exact vehicle page slug
editorial/blog/
destinations/
operasional-internal/
  booking/, checkout/, invoices/, admin/, previews/
```

The multi-day tour source module is physically grouped at `produk-dan-layanan/paket-wisata-bali/`. The other groups are the target ownership map; their root HTML entrypoints have not been moved yet to avoid breaking published URLs.

## Layanan Pelanggan

| Current page/route | Canonical identity | Audit status |
|---|---|---|
| SPA `?page=help` | `bantuan` | KEEP |
| SPA `?page=contact` | `kontak-kami` | KEEP |
| `member-area.html` | `member-area` | NOINDEX; member workspace |
| SPA `?page=order-confirmation` | `konfirmasi-pesanan` | KEEP; confirmation/enquiry flow |
| SPA `?page=terms` | `syarat-dan-ketentuan` | KEEP |
| SPA `?page=privacy` | `kebijakan-privasi` | KEEP |
| `terms-and-conditions.html` | legacy Terms alias | REDIRECT/NOINDEX; retain pending link audit |
| `about-us.html` | `about-us` | KEEP; company information |

## Produk & Layanan — One Day Tour

| Current page | Canonical identity | Audit status |
|---|---|---|
| `full-day-tour-bali.html` | `full-day-tour-bali` | KEEP; One Day Tour catalogue |
| `bedugul-tour.html` | `bedugul-tour` | KEEP; Bedugul detail |
| `nusadua-and-ubud-tour.html` | `nusadua-and-ubud-tour` | KEEP; Nusa Dua and Ubud detail generated from shared One Day Tour master and JSON content |
| `rafting-and-ubud-tour.html` | `rafting-and-ubud-tour` | KEEP; Rafting & Ubud combination detail generated from shared One Day Tour master and semantic JSON content |
| `paket-tour-detail.html?slug=...` | `paket-tour-detail` + CMS product slug | KEEP; shared CMS detail renderer |
| `bedugul-booking.html` | `bedugul-booking` | NOINDEX; booking flow |

## Produk & Layanan — Paket Wisata Multi-Hari

Catalog entrypoint: `bali-tour-package.html` (canonical); `paket-wisata-bali.html` is a no-script legacy redirect.

| Durasi | Source folder | Current public route |
|---|---|---|
| 3 Hari 2 Malam | `produk-dan-layanan/paket-wisata-bali/packages/paket-wisata-bali-3-hari-2-malam/` | `/paket-wisata-bali-3-hari-2-malam.html` |
| 4 Hari 3 Malam | `produk-dan-layanan/paket-wisata-bali/packages/paket-wisata-bali-4-hari-3-malam/` | `/paket-wisata-bali-4-hari-3-malam.html` |
| 5 Hari 4 Malam | `.../package-5-hari-4-malam/` | `/?page=package-5-hari-4-malam` |
| 6 Hari 5 Malam | `.../package-6-hari-5-malam/` | `/?page=package-6-hari-5-malam` |
| 7 Hari 6 Malam | `.../package-7-hari-6-malam/` | `/?page=package-7-hari-6-malam` |
| 8 Hari 7 Malam | `.../package-8-hari-7-malam/` | `/?page=package-8-hari-7-malam` |
| 9 Hari 8 Malam | `.../package-9-hari-8-malam/` | `/?page=package-9-hari-8-malam` |
| 10 Hari 9 Malam | `.../package-10-hari-9-malam/` | `/?page=package-10-hari-9-malam` |

All eight package data folders exist. 3H2M and 4H3M have dedicated HTML entrypoints; 5H4M–10H9M use SPA query routes. The existing public URLs have been preserved.

## Produk & Layanan — Transport Services

| Current page | Canonical identity | Audit status |
|---|---|---|
| `bali-private-transport.html` | `bali-private-transport` | KEEP; private transport catalogue linking car charter, airport, port, and intercity transfer services |

| Current page | Canonical identity | Audit status |
|---|---|---|
| `sewa-mobil-bali.html` | `sewa-mobil-bali` | KEEP; rental catalogue |
| `sewa-mobil-calya-bali.html` | `sewa-mobil-calya-bali` | KEEP; rental landing |
| `car-rental-booking.html` | `car-rental-booking` | NOINDEX; rental booking |
| `private-transport.html` | legacy rental alias | REDIRECT/NOINDEX; retain pending link audit |
| `transport-service.html` | `transport-service` | NOINDEX/REVIEW; legacy service hub |
| `bali-airport-transfer.html` | `bali-airport-transfer` | KEEP; airport transfer |
| `bali-airport-transfer-checkout.html` | `bali-airport-transfer-checkout` | NOINDEX; checkout |
| `bali-intercity-transfer.html` | `bali-intercity-transfer` | NOINDEX/REVIEW |
| `bali-port-transfer.html` | `bali-port-transfer` | NOINDEX/REVIEW |
| `private-tour-bali.html` | `private-tour-bali` | KEEP; private-tour hub |
| `bali-private-day-tour.html` | `bali-private-day-tour` | KEEP; English private-tour page |
| `booking-form.html` | `booking-form` | NOINDEX; shared booking form |

Transport Services source assets now live under `produk-dan-layanan/transport-services/`: rental form/booking, airport transfer and checkout, intercity transfer, port transfer, legacy transport service hub, and private-tour styles/forms. The shared fleet presentation stylesheet is owned by `armada/shared/` because rental pages and vehicle detail pages both consume it.

## Armada

| Current page | Audit status |
|---|---|
| `kendaraan-big-bus-pariwisata.html` | KEEP |
| `kendaraan-denza.html` | KEEP |
| `kendaraan-lexus-lm-500.html` | KEEP |
| `kendaraan-medium-bus-pariwisata.html` | KEEP |
| `kendaraan-mitsubishi-xpander.html` | KEEP |
| `kendaraan-suzuki-ertiga.html` | KEEP |
| `kendaraan-toyota-alphard.html` | KEEP |
| `kendaraan-toyota-avanza.html` | KEEP |
| `kendaraan-toyota-calya.html` | KEEP; informational model page |
| `kendaraan-toyota-fortuner.html` | KEEP |
| `kendaraan-toyota-hiace-commuter.html` | KEEP |
| `kendaraan-toyota-hiace-premio.html` | KEEP |
| `kendaraan-toyota-innova-reborn.html` | KEEP |
| `kendaraan-toyota-innova-zenix.html` | KEEP |
| `kendaraan-toyota-rush.html` | KEEP |
| `vehicle-detail.html` | NOINDEX; generic template |
| `detail-mobil-bali.html` | REDIRECT/NOINDEX; legacy alias pending reference audit |

## Things To Do & Aktivitas

| Current page/family | Canonical identity | Audit status |
|---|---|---|
| `things-to-do-bali.html` | Things To Do Bali | KEEP; discovery hub for destinations, places, attractions and ideas |
| `bali-activities-tour.html` | Bali Activities Tour | KEEP; focused catalogue for bookable activities and experiences |
| `bali-activity/index.html` | Legacy activity route | REDIRECT/NOINDEX to `/bali-activities-tour.html` |
| `bali-adventure-activities.html` | Legacy filtered alias | REDIRECT; retain compatibility |
| `tiket-atraksi-bali.html` | Attraction Ticket | KEEP; public attraction-ticket catalogue using shared Bali Day Tours design; six curated attraction cards, enquiry-led until Bali Trans ticket rates and fulfilment are confirmed |
| `watersport-tanjung-benoa.html` and individual `watersport-*.html` products | Activity detail pages | KEEP as detail routes; operator, rate, availability, and fulfilment remain subject to verification |
| `watersport-checkout.html` | Watersport checkout | NOINDEX; checkout |

## Editorial, destination, and internal pages

| Current page/family | Ownership | Audit status |
|---|---|---|
| `blog/` | stories, article pages, catalogue, themes and previews | Preserve; review individual route status |
| `index.html` | homepage SPA entrypoint | KEEP; root URL |
| `about-us.html` | company information | KEEP |
| `invoice.html`, `invoice-generator.html` | invoice/document tools | NOINDEX; internal/transactional |
| `admin/` | CMS and operations | NOINDEX; internal |
| `project-preview/` | private review preview | NOINDEX; do not add to sitemap |

## Penghapusan halaman yang tidak digunakan

Belum ada file yang dinyatakan aman dihapus. Route `NOINDEX`, `REDIRECT`, atau `REVIEW` bukan bukti tidak digunakan. Sebelum penghapusan, scan seluruh referensi HTML/JS/CSS, navigasi, sitemap, canonical/hreflang, CMS/API-generated links, serta tautan eksternal/backlink. Pertahankan redirect kompatibilitas untuk URL lama yang pernah dibagikan atau terindeks.

## Produk & Layanan — Activities Tour

| Current page | Canonical identity | Audit status |
|---|---|---|
| bali-activities-tour.html | bali-activities-tour | KEEP; catalogue of 24 individual activity tours and 17 combo activity tours. Cards lead to internal enquiry; unverified prices and availability are not displayed. |
| bali-activity/index.html | legacy alias | REDIRECT; compatibility route to bali-activities-tour.html. |


## Adventure & Sightseeing Tours

| Page | Canonical URL | Ownership |
|---|---|---|
| adventure-sightseeing-tour.html | /adventure-sightseeing-tour.html | Public catalogue using the shared Bali Day Tours catalogue master stylesheet and global shell; page-owned CSS/JS only for visual tiles and filtering. Linked from Popular Tours. Contains 28 combined activity/sightseeing offers in three groups. |


## One Day Tour — Ubud Tour

| Page | Canonical URL | Ownership |
|---|---|---|
| `ubud-tour.html` | /ubud-tour.html | Generated detail page owned by `data/one-day-tours/ubud-tour.json`; rendered by `scripts/build-one-day-tour-pages.mjs` from `one-day-tour-template.html`. Uses the shared One Day Tour stylesheet and master interactions. |
