# Bali Trans — CMS, Content Production & Website Integration Plan

Status: approved implementation direction; repository migration not yet performed.
Updated: 26 December 2026

## 1. Product decision

Bali Trans will use one repository and one operational data source. The public website and administrator CMS are separate applications with different access and presentation needs, but both use the same Go API and PostgreSQL database.

The CMS is the production tool for creating and maintaining content. Staff must not need to write HTML or JavaScript to add a product, tour, activity, article, or destination record.

## 2. Repository reality today

The current repository is not yet organized as the proposed `apps/web` and `apps/admin` monorepo. It currently contains:

- Public static website entry points at the repository root, plus the SPA at `index.html`.
- Shared public assets in `assets/`, editorial content in `blog/` and `content/`, and a template registry.
- Server-backed CMS assets in `admin/` and member-area assets in `member/`.
- A Go API in `backend/`, with SQL migrations in `backend/migrations/`, a Bedugul seed, integration tests, and OpenAPI documentation.
- Separate GitHub Actions workflows for GitHub Pages deployment and Go backend validation.

The backend already exposes admin catalog/product CRUD, product publication, rates, public catalog reads, legacy package CRUD/publication, fleet, booking, invoice, and customer endpoints. Existing API/schema capability does not prove that every CMS screen or public page is fully integrated. Verify each end-to-end path before marking it complete.

## 3. Target architecture

Keep a single repository. The intended logical boundaries are:

- Public web: current public site, its approved URL paths, shared shell, page-family templates, and API client.
- Admin: authenticated CMS and operational workspaces.
- Backend: Go API, business rules, authentication/authorization, publication workflow, and integrations.
- Database: PostgreSQL migrations, seeds, and query definitions.
- Infrastructure: reverse proxy, Docker configuration, backup/restore scripts, deployment and monitoring.
- Tests and docs: API/integration/browser tests, architecture decisions, runbooks, and content-template contracts.

Do not bulk-move current root-level HTML pages into `apps/web` yet. GitHub Pages currently deploys the repository root, and public URLs, relative asset paths, canonical metadata, forms, scripts, and SEO references may break if files are moved without a tested migration. First establish the canonical runtime and deployment arrangement; then migrate paths only with redirects and regression tests. The proposed `apps/web` and `apps/admin` can be introduced as staged boundaries, not as a cosmetic folder reshuffle.

## 4. Content model and templates

Use structured content types with shared publication metadata, while preserving type-specific fields and validation. Do not force every service into one identical schema.

Initial content families:

1. Car rental (with driver / self-drive).
2. Daily tour.
3. Multi-day tour.
4. Ticket and activity/experience.
5. Blog article.
6. Destination information.

A destination is informational content, not a sellable product. Activities and experiences are sellable ticket products where applicable; culinary content remains a separate editorial category.

Each family gets one approved presentation template and a matching CMS form schema. A record stores content data; the template renders it. Adding another item means creating a record in the CMS, not creating another HTML page.

The CMS authoring flow is:

1. Choose a content family.
2. Create a draft using that family's form.
3. Enter structured fields, pricing or itinerary where relevant, media, categories, and SEO metadata.
4. Validate required fields and business rules on the server.
5. Preview the record using the same public template and design system.
6. Publish only after validation and editorial approval.
7. Edit, unpublish, archive, and republish with an audit trail.

Drafts must never appear in public API responses. Public pages must consume published records from the API; they must not silently fall back to hard-coded duplicate product data for CMS-managed content.

## Dashboard and fleet editing contract

- Mobile navigation must remain visible on every admin workspace, not only the dashboard home.
- Non-home workspaces should use the available desktop width and mobile forms should keep readable controls and resizable multiline fields.
- Fleet model editing is linked to the corresponding rental catalog product: the product editor owns the main image URL, alt text, descriptive content, and rate records. Model availability blocks are managed separately by date; physical unit operational status is edited on the unit record.
- Current image editing is via an image URL and alt-text field, not a binary upload manager. Do not describe this as direct photo upload until an upload/storage workflow exists.

## 5. First vertical slice: Bedugul daily tour

Bedugul is the first implementation and acceptance test for the daily-tour template.

Required end-to-end proof:

- Owner/admin can create and edit a Bedugul draft in the CMS.
- Itinerary, destinations, inclusions/exclusions, price/rates, gallery/media, FAQs, and SEO fields are validated and saved in PostgreSQL.
- Preview matches the approved public daily-tour detail template.
- Publish makes the record appear in the correct public daily-tour catalog and detail route.
- Unpublish removes it from public results without deleting the record.
- Editing and republishing updates the same record and does not create duplicates.
- A second daily tour can be created with the same template without code changes.
- Existing approved public pages and routes continue to work.

Do not invent or publish commercial prices, availability, or factual destination claims. Draft/seed values remain draft until confirmed by the owner.

## 6. Integration contract

- Go API is the authority for validation, pricing, permissions, and publication state.
- PostgreSQL is the durable source of truth for CMS-managed products, content, prices, bookings, and operational records.
- Admin and public web use documented API contracts.
- Public reads expose published content only.
- CMS preview may read drafts through an authenticated admin endpoint.
- Media references store metadata and stable storage keys; storage provider choice must be explicit and backed up.
- Booking records must snapshot product name, itinerary/terms, and quoted prices at booking time.
- Availability allocation must be transactional and protected against double booking.
- Invoice/payment/ledger records must remain distinct from booking status.

## 7. Delivery order

1. Audit current routes, modules, API handlers, migrations, templates, data sources, CI, and deployment. Record verified, partial, missing, and broken states.
2. Stabilize the existing server-backed CMS and remove only confirmed dead/duplicate code after reference checks.
3. Complete the Bedugul daily-tour authoring, preview, publish, public catalog, and detail-page vertical slice.
4. Reuse the approved template to create additional daily tours through CMS.
5. Add the remaining content-family forms and templates one family at a time.
6. Complete the operational booking, fleet availability, invoice, and manual payment workflows end-to-end.
7. Harden RBAC, audit logging, backups and restore drills, monitoring, security, and deployment.
8. Expand member features, advanced finance, automation, and internal AI only after the core operational flows are reliable.

## 8. Completion rules

A feature is complete only when it is implemented, tested against PostgreSQL, tested through the CMS, visible correctly on the public website when published, and verified after deployment. A commit, schema table, UI control, or successful health check alone is not proof of end-to-end functionality.

No broad framework migration, mass file move, homepage redesign, or destructive cleanup is authorized by this plan. Preserve approved public layouts and URLs. Work directly on the established main-branch workflow, run the relevant CI and deployment checks, and report exact verified outcomes and any remaining limitations.


## 9. Product-owned tour landing-page modules (27 December 2026)

A tour detail page uses one shared renderer and a product-owned content object. The shared renderer is not permission to reuse one tour's copy on every product. Each product stores its own module values in `catalog_products.content` (JSONB); the public catalogue API already returns this object, and the CMS editor must load/save it as part of the same product record.

The Bedugul one-day tour page's editable content scope is:
- Hero: eyebrow, subtitle, summary, hero facts, hero image, booking CTA label/URL, itinerary CTA label.
- Benefits: repeatable title/description rows.
- Introduction: eyebrow, heading, paragraph blocks, image and alt text.
- Destinations: repeatable name, label, description, image URL and alt text.
- Itinerary: existing repeatable day/stop model, including start/end time, description, location, add/remove/reorder.
- Pricing: active rate records and per-rate included/excluded lists, normal/sale/compare-at values, internal cost, unit and currency. Existing rate records remain independent; content options are matched by rate label.
- Travel information: repeatable title/description rows.
- Private-tour service block: eyebrow, title and paragraph blocks.
- FAQ: repeatable question/answer rows.
- Closing CTA: eyebrow, title, description, button label and URL.
- Related tours: repeatable label, title, description, URL, image and alt text.
- SEO metadata remains in the existing SEO object.

The CMS uses newline-separated rows with `|` delimiters for repeatable benefits, destinations, information and related products; paragraphs are separated by a blank line. This is a first operational editor pass, not a final drag-and-drop block builder. Do not remove or silently reuse existing module data when editing a different product.

The renderer must hide or omit a module when a different product has no corresponding content, rather than showing Bedugul's static fallback copy. Bedugul's existing page copy is backfilled by migration `024_bedugul_page_content_modules.sql`; other products are not modified. Preview for one-day tours must use the same Bedugul shared landing template and preview handshake. Multi-day tours retain their own page template.

Acceptance remains open until production CMS Owner can edit each module, save, preview, publish, and see the exact same content on the public page without changing prices unintentionally.

### Clone and public static-site contract

- Cloning creates a new `catalog_products` record; it must never reuse the source product ID, slug, SEO row, itinerary IDs, FAQ rows, or pricing-rate IDs.
- Clone copies the source editorial JSON, itinerary, FAQ, and selected price values into an editable draft. The copied rate is a draft rate on the new product; the source's active rate is never changed.
- Publishing is explicit and runs through the existing server publication lifecycle. A clone is not public merely because its source is public.
- GitHub Pages is static. CMS products do not create physical HTML files. The supported daily-tour public route is the shared `paket-tour-detail.html?slug=<product-slug>` renderer, and the One Day Tour catalogue must fetch published records from the canonical public API and link to that route.
- Public catalogue filters must run against dynamically inserted CMS cards as well as initial static cards.

Migration 025 activates the existing Bedugul catalog record as a published `day_tour` and restores its existing public SEO metadata so the public renderer can read the product. It does not create or modify pricing-rate rows. This activation reflects the fact that the Bedugul landing page and its active prices were already public on the static site.


## Katalog One Day Tour statis dan lifecycle CMS

Katalog GitHub Pages saat ini dibangun dari sembilan record editorial `data/one-day-tours/*.json`. Lifecycle publish/unpublish produk pada CMS API belum menjadi sumber status generator katalog statis. Karena itu, aksi Tarik Publikasi di dashboard belum boleh dianggap otomatis menghapus kartu katalog atau URL sitemap sampai bridge API-to-build/runtime dan acceptance test end-to-end diterapkan. Jangan membuat status manual kedua yang berpotensi berbeda dari backend.
