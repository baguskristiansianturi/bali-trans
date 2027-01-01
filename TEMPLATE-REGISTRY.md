# Bali Trans — Template & Component Registry

Updated: 1 January 2027

This file is the canonical index of reusable layouts and shared components. When a page or component is approved, update its status and source path here. Do not create a new visual system for an existing page family.

## Source-of-truth rules

1. **One template per page family.** New pages populate the matching approved template; they do not redesign it.
2. **One source for shared components.** Change the shared component, not copies embedded in individual pages.
3. **Service-specific configuration, shared design.** Different services may change fields, content, validation and submitted data, but must retain the approved form layout and design tokens.
4. **Approval is a gate.** A template is a standard only after Mas Bagus approves its mockup and implementation.
5. **Preserve unrelated pages.** A scoped template change must not redesign the homepage or unrelated page families.
6. **Record actual status.** “Implemented” is not the same as “visually approved” or “verified in the live deployment.”

## Canonical template inventory
| Activity catalogue | `bali-activity/index.html` | `assets/css/pages/bali-activity.css`, `assets/js/pages/bali-activity.js`; shared `global-shell.js` header/footer | Implemented; automated responsive browser tests pass at 360/390/1440px; awaiting physical Android visual approval |
| Watersport activity detail master | `assets/css/watersport-detail.css` | Shared responsive layout based on `watersport-banana-boat.html`; per-page CSS retains hero image token only | Applied to 14 individual activity/package detail pages; responsive Playwright smoke passed at 360/390/1440px |


| Family | Canonical source | Shared assets | Current status |
|---|---|---|---|
| Site-wide header, navigation, footer | `assets/js/global-shell.js` | `assets/css/global-shell.css`, `assets/css/styles.css` | Shared source exists; preserve it and change it centrally |
| Airport transfer / service booking form | `booking-form.html` | `assets/css/pages/booking-form.css`, `assets/js/pages/booking-form.js` | Canonical booking-form design; service adapter being expanded |
| Car rental booking | `car-rental-booking.html` | `assets/css/pages/car-rental-booking.css`, `assets/js/pages/car-rental-booking.js` | Frontend flow implemented 13 Dec 2026; backend/payment gateway not connected; awaiting live visual QA |
| Tour detail — Bali Dolphin Tour | SPA renderer in `assets/js/views/detail.js` | `assets/css/styles.css`; SEO metadata/schema in `assets/js/navigation.js` | Template SEO layer implemented (heading/alt/meta/JSON-LD); production indexing remains blocked by site-wide noindex and client-rendered SPA architecture |
| Tour packages | `bali-private-day-tour.html` | `assets/css/pages/bali-private-day-tour.css`, `assets/js/pages/bali-private-day-tour-form.js` | Launch service family; existing package/detail layout retained |
| **One Day Tour Template** | `bedugul-tour.html` (template identity: `one-day-tour-template`) | Shared shell: `assets/js/global-shell.js` + `assets/css/global-shell.css`; current content styling: `assets/css/pages/bedugul-tour.css`; Bedugul-specific scripts remain page-owned | Structure mapped from navbar through footer; hero redesign deferred; CSS/data extraction and cross-page reuse not yet implemented; awaiting visual validation and approval |
| Destination hub | `assets/js/views/destination-hub.js` | `assets/css/pages/destination-hub.css`; taxonomy `content/bali-master-data.json`; published article links from `BALI_BLOGS` | First responsive implementation; awaiting Mas Bagus's visual approval and live QA |
| Destination category catalog | To be selected and approved | Reuses destination catalog card/filter components with category context | Structure defined; visual template not yet approved |
| Destination place detail | To be selected and approved | Destination place data from `MASTER/01-DATA/DESTINATION-MASTER.md`; dedicated place renderer/styles to be recorded | Separate destination template required; not yet approved |
| Editorial article / blog detail | Existing SPA blog/article renderer to be audited | Article content data and dedicated article styling; exact source to be confirmed | Separate from destination place detail; canonical visual template not yet approved |
| Search results | Existing search implementation to be audited before selection | Reuse existing result/filter components where appropriate | Canonical layout pending review |

## Destination and editorial page-family contract

These are separate page families and must not be collapsed into one generic “article/destination detail” template:

1. **Destination Hub** — primary public catalog for all published destinations. Current information architecture: visual hero → breadcrumb/title/description/island labels → sticky horizontal category rail → responsive destination cards → long-form island editorial copy → shared footer. All Destinations, Latest and primary categories are separate filters. Category totals are computed from published article-to-Master relations; zero-count categories remain visible with an empty state. Latest sorts by Master record addition date/order, not article upload date. Do not add a standalone “Explore by Region” section to the hub.
2. **Destination Category Catalog** — filtered catalog for one destination category (e.g. Beaches, Temples, Waterfalls, Lakes). Reuse the catalog card/filter system and show a polished empty state when a category has no records; do not hide the category.
3. **Destination Place Detail** — canonical page for one physical destination. Its source facts come from `MASTER/01-DATA/DESTINATION-MASTER.md`. Public hierarchy: `Home → Destinations → Category → Place`. Breadcrumb segments must link to their actual catalog pages. Category and region labels on cards may link to their respective catalog pages when those routes exist.
4. **Editorial Article / Blog Detail** — independent editorial page, even when it discusses a destination already in the Master. Its breadcrumb follows the blog hierarchy, e.g. `Home → Blog → Article Title`. It may link to the related Destination Place Detail, but it must not masquerade as that destination page or inherit its breadcrumb.

**Destination Master is a place-data inventory, not an article template, page layout specification, or article taxonomy.** Keep one destination record and reuse it in category catalogs, region catalogs, curated collections and search. Region is a secondary grouping, not a primary section on the Destination Hub. Latest/Popular/Hidden Gems are curated collections, not destination categories.

**Editorial labels:** Do not assign “Guide”/“Panduan” by default. Use `Travel Information` for general travel information when appropriate, and add `Tips` only when practical tips are genuinely present. `Tips` is cross-topic (travel, shopping, transport, activities, etc.), not a destination category. Category (`Beach`) and region (`South Bali`) metadata remain distinct from editorial labels.

Public URL patterns and router implementation must be checked against the current SPA before creating or changing routes. Clean URL proposals are not approved route migrations. Preserve existing public routes unless a migration is explicitly reviewed and tested.

## Shared booking form contract

The Airport Transfer form is the visual reference for Airport Transfer and Tour booking. Reuse its progress indicator, summary card, field styling, fare breakdown, guest/contact details, payment notice, terms consent and responsive layout for those services. Car Rental has a separate approved three-stage checkout because it requires a distinct rental-date/contact → order/payment-method → terms → clean payment-screen journey.

- HTML structure: `booking-form.html`
- Visual design: `assets/css/pages/booking-form.css`
- Behaviour and service adapters: `assets/js/pages/booking-form.js`
- Default service when no `service` query parameter is supplied: `airport-transfer`
- Supported service modes: `airport-transfer`, `car-rental`, `full-day-tour`.
- The Dolphin Tour price adapter is activated by `tourId=lovina-dolphin-tour`; other full-day tours use a supplied estimate or display a quote-pending state instead of inheriting Dolphin pricing.
- Optional query context can prefill the selected service, tour/package, vehicle, date/time, guest count, extras and estimated fare.
- Service adapters may hide irrelevant fields and adjust labels, validation, summary and WhatsApp payload. They must not create a second visual design.
- The tour flow must preserve the selected package, vehicle and extras when handing off from the tour page. A request remains a request until the team confirms it.

When a new service is added, extend the adapter/configuration in the canonical JavaScript file and test the existing Airport Transfer flow as a regression. Do not clone the form into a service-specific HTML/CSS/JS trio unless an approved requirement proves the shared layout cannot serve it.

## Shared component contract

- Header/footer: edit `assets/js/global-shell.js` and its shared stylesheet; do not duplicate header/footer markup per content page.
- Global design tokens and shared utilities: keep in shared stylesheets. Page-specific styles stay in that page family's dedicated stylesheet or explicitly scoped component rules.
- Page-family layouts: one canonical source per family, documented above.
- Content data: titles, descriptions, images, labels, prices, itinerary items and FAQs should be supplied as page data where the current architecture supports it, rather than changing layout markup for each product.
- Navigation targets must exist. Do not create fake links to future articles or products.

## Change checklist

Before implementation:
- Identify the matching family in this registry.
- Read its canonical source and the current handoff.
- Confirm the requested change does not duplicate an existing component.

After implementation:
- Run source/HTML/JavaScript validation.
- Test the changed service and at least one existing service using the shared component.
- Verify responsive behaviour and affected interactions.
- Check GitHub Actions deployment and the actual live URL.
- Update this registry and `HANDOFF.md` with what was actually verified.


## Soft-launch service scope — 11 December 2026

For the initial BDM Trans soft launch, the public offer is limited to two service families: **Private Transport** and **Tour Packages**. The private-transport request form uses a start/end date range and calculates rental days as the difference between those dates. Its current WhatsApp handoff is an availability enquiry only; it is not a live inventory engine or booking confirmation. Do not claim automatic vehicle availability until a real schedule/inventory source is implemented and overlap checks are tested.


## Car rental checkout contract — 13 December 2026

- Canonical source: `car-rental-booking.html`; dedicated behaviour and styling live in `assets/js/pages/car-rental-booking.js` and `assets/css/pages/car-rental-booking.css`.
- Entry point: vehicle selection from `sewa-mobil-bali.html`; pass vehicle name/category/capacity/daily price/image, selected date range and passenger count in the query string.
- Stages: customer trip details; order review with computed total and payment-method selection; terms review and explicit checkbox; final clean payment stage without global navbar/footer.
- Rental duration is calculated from pickup and return date-time values and rounded up to whole days. Total = selected catalogue daily rate × calculated days.
- Payment choices: pay at location (no deposit in this prototype), credit/debit card, bank transfer, virtual account and QRIS.
- Do not claim availability confirmation, booking submission, deposit collection or online payment. Until backend/payment gateway integration exists, the page only prepares a draft payload and clearly marks online payment as unavailable.
- Future integration contract: `window.BALI_TRANS_BOOKING_DRAFT` and the `bali-trans:booking-ready` event expose the validated frontend draft. Replace this bridge with the authenticated booking API and payment provider only after those services are implemented and tested.
