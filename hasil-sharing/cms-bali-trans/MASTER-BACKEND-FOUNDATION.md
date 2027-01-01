# Master Blueprint — Bali Trans Business Management System

> Status: master design baseline, 25 December 2026. This document defines the business system and backend-first delivery order. It is not a claim that every module/API is already implemented. Frontend reconstruction and detailed UI validation intentionally follow the backend contracts.

## 1. Product definition

Bali Trans is to be operated through one integrated **Tourism Business Management System** (tour operator / travel agency / DMC back-office pattern), not a CMS with unrelated booking pages.

The system has:
- one authoritative Go application/API and PostgreSQL database;
- one internal Admin Dashboard with modular workspaces;
- the existing public Bali Trans website as a separate consumer of the same API;
- future customer and partner portals as separate clients, not separate sources of truth;
- provider adapters for payments, email, WhatsApp, storage and hosting.

Start as a **modular monolith**. Keep domain boundaries explicit inside one deployable backend. Do not introduce microservices until independently scaling/operating a domain is justified by measured load, team size or reliability requirements.

## 2. The house plan — required business areas

| Domain / dashboard workspace | Minimum responsibility | Core records |
|---|---|---|
| Command Center | Operational and commercial overview, due work, exceptions, freshness timestamps | KPI definitions, dashboard queries |
| Sales & CRM | Leads, customer 360, source channels, pipeline, follow-up and communication timeline | customers, consents, leads, tasks, conversations |
| Reservations & Commerce | One booking ledger for website, WhatsApp, Instagram, phone, walk-in, agents and admin | bookings, items, status history, orders |
| Product & Catalogue | Rental, transfers, private tour, One Day Tour, multi-day tour, activities; content, itinerary, FAQ, SEO, media | catalog products, packages, itinerary, FAQ, SEO, media |
| Pricing & Promotions | Rate units, validity periods, discounts, promotion targets, snapshots and calculation trace | rates, promotions, targets, price snapshots |
| Operations & Dispatch | Service schedule, manifests, assignments, pickup, driver/guide/vendor instructions and service completion | assignments, operational tasks, manifests |
| Fleet & Assets | Vehicle models separate from physical units, unit identity, availability, blocks, maintenance | models, units, allocations, blocks, maintenance |
| Suppliers & Partners | Hotels, restaurants, drivers, guides, transport, tickets and activity providers | vendors, contacts, bills, service assignments |
| Documents & Invoices | Quotation, commercial invoice, receipt, credit note, customer/vendor documents | invoices, lines, document records |
| Payments & Settlement | Payment attempts, manual payment verification, provider events, refunds and settlement reconciliation | attempts, payments, webhook events, refunds, payouts |
| Finance & Accounting | Cash/bank, AR/AP, customer deposits, expenses, chart of accounts, balanced journals, close, cash flow, P&L | accounts, journals, periods, cash accounts, expenses, bills |
| Content & Marketing | Blog, pages, CMS, media, SEO, campaigns, coupon and merchandising | content records, media, campaigns, coupons |
| Communication & Automation | Transactional email, official WhatsApp, templates, queue, retry, delivery/bounce, opt-out | templates, jobs, attempts, events, consents |
| Reporting & BI | Sales, margin, channel, product, utilization, receivable, payable, cash flow and audit trace | reporting views/queries, definitions |
| System Foundation | Identity, sessions, configuration, integrations, audit, backups, observability | admin users, sessions, audit, settings, integration config |

The workspaces are modules in one application. Do not create a separate finance app, booking database or CRM database just because those are separate departments. A future portal may have its own UI and API surface while sharing the same domain services and records.

## 3. Canonical business rules

1. **One customer identity:** customer records are reusable across leads, bookings, invoices, payments and follow-ups. Deduplication is assisted and auditable; never merge uncertain identities automatically.
2. **One booking ledger:** all sales channels create/update the same booking domain. Store source channel, external reference and the staff/member that originated the record.
3. **Inquiry is not inventory consumption:** an inquiry does not reserve a physical fleet unit. Only explicit holds/confirmed allocations block availability.
4. **Tour sellability is independent of rental fleet availability:** tour products remain sellable while operations arrange fulfilment; do not mark tours sold out because rental units are unavailable.
5. **Snapshot commercial agreement:** booking items and invoices preserve accepted description, quantity, currency, rate, discount, tax treatment and total. Later catalogue edits do not rewrite historical orders.
6. **Backend is authoritative:** all prices, discounts, totals, eligibility, booking status, availability, payment state and financial balances are calculated/validated server-side.
7. **Provider is not the ledger:** Midtrans collects money and sends status events; Bali Trans records the order, invoice, payment, fee, refund, settlement and journal.
8. **Money states are distinct:** booked sales, issued invoices, received cash, customer deposits, earned revenue, receivables, gateway clearing and bank settlement are not interchangeable.
9. **Double-entry accounting:** every posted journal balances; posted entries are immutable and corrected by reversal/adjustment.
10. **No destructive financial history:** never hard-delete issued invoice, payment, refund, journal or reconciliation source records.
11. **Consent is purpose-specific:** transactional messages are distinct from marketing; store channel, purpose, source, timestamp, version and revocation.
12. **No fake business records:** no fabricated customers, bookings, fleet units, payments, expenses, invoices, vendor bills or prices. Test fixtures must be clearly synthetic, isolated and removed.
13. **Timezone:** store timestamps with timezone; business scheduling defaults to Asia/Makassar but preserve offsets and render local time intentionally.
14. **Privacy:** public product media and private internal documents are separate; registration documents, bank data and internal notes are never public.
15. **Portability:** PostgreSQL standard SQL, documented migrations, export/restore, storage abstraction and provider adapters; avoid platform-specific database dependencies.

## 4. System topology

Public Bali Trans Website ─┐
Admin Dashboard ───────────┤
Future Customer Portal ────┼── Go API / Domain Services ── PostgreSQL
Future Partner Portal ─────┘             │
                                         ├── Object Storage Adapter
                                         ├── Payment Provider Adapter (Midtrans first)
                                         ├── Email Provider Adapter
                                         ├── WhatsApp Business Platform / BSP Adapter
                                         ├── Background Job Queue / Scheduler
                                         └── Logs, Metrics, Backup and Alerts

Use a modular monolith initially:
- identity (authentication/session; fine-grained authorization and approval policies are a later governance layer);
- catalog, pricing, crm, booking, operations, fleet, suppliers, documents, payments, finance, messaging, reporting, media, settings.
- HTTP handlers are adapters; business rules live in domain/service functions; persistence is behind repository/query boundaries.
- Avoid a generic CRUD-only architecture. Each domain owns validation, lifecycle transitions, transactions and audit events.

## 5. Backend-first contract

For every module, complete these artifacts before frontend implementation:
1. business glossary and lifecycle/state diagram;
2. normalized PostgreSQL schema, foreign keys, unique/check/exclusion constraints and migration/rollback notes;
3. OpenAPI contract with request/response/error examples and pagination/filter conventions;
4. domain service and transaction boundaries;
5. idempotency and concurrency strategy where operations can repeat/race;
6. audit/event requirements and data-retention classification;
7. unit + PostgreSQL integration + API contract tests;
8. sample synthetic fixtures isolated from real customer/business data;
9. readiness, metrics, logs and backup/restore implications;
10. acceptance criteria for later mobile and desktop frontend integration.

A client UI for a vertical slice may be built in parallel once its API contract and core persistence rules are stable; acceptance requires the backend tests and the real task-oriented workspace to pass together. Do not wait for every backend domain before building the internal staff workflow. The public website is a separate later channel and must consume the same API; no client may duplicate authoritative pricing, inventory or workflow rules.

## 6. API conventions

- Prefix: /api/v1; separate public, customer, partner and admin namespaces.
- JSON request/response; strict decoding; stable error envelope with machine-readable code, human message and request ID.
- Use UUID resource IDs; human-readable booking/invoice codes are separate identifiers.
- List endpoints support bounded pagination, explicit sorting and filters; never return unbounded customer/ledger collections.
- Mutations validate state transitions server-side and run related writes in one database transaction.
- Use idempotency keys for booking submission, payment creation, webhook processing, invoice issuance and notification jobs.
- Use optimistic concurrency/version fields for edits that may conflict.
- Dates use ISO 8601; money uses exact NUMERIC/decimal values and ISO currency code, never binary floating point.
- Public API returns only published/safe fields; private/admin fields are separate DTOs.
- OpenAPI is the contract source; generated docs/client types must not become a second hand-maintained truth.

## 7. Financial foundation

Required distinctions and reports:
- revenue by service/product/channel and service date;
- cash receipts by actual receipt/settlement date;
- customer deposit liability until earned/released under the chosen accounting policy;
- receivables and aging by due date;
- vendor payables and expense commitments;
- gross sales, discounts, refunds, gateway fees, net settlement;
- direct service costs (driver/guide, fuel, parking, toll, tickets, meals, commissions, hotel/activity/vendor);
- operating expenses, cash flow, management P&L and balance sheet;
- reconciliation from booking → invoice → payment → provider settlement → bank → journal.

The chart of accounts, tax treatment, invoice numbering, revenue recognition and accounting policies are configurable decisions requiring owner/accountant review. Do not invent account codes, tax rates or legal tax-invoice claims. A commercial invoice/receipt is not automatically an Indonesian official tax invoice.

## 8. External platform strategy and credibility review

Do not assume the current transition host is the final platform:
- Railway Free + Neon Free is a temporary development/test environment only; do not put production customer/payment-critical records there.
- Hostinger VPS is the intended portable production target when approved/funded.
- Evaluate each platform on measured: database connectivity, persistent storage, object storage, background workers, scheduled jobs, secrets, TLS/custom domains, network egress, logs/metrics, backups/restore, scaling, deployment rollback, regional latency, cost ceiling and exportability.
- Record evidence and limitations in PLATFORM-CAPABILITY-REGISTER.md; never mark a capability supported based only on marketing pages or a successful hello-world deployment.
- Keep app/database/storage portable. Avoid committing to a platform-specific queue or database feature without a migration path.

## 9. Build sequence (backend before frontend)

### B0 — Foundation and domain contracts
- Repository map, backend package boundaries, environment/config validation, structured logging, request IDs, graceful shutdown, health/readiness, database migration discipline, OpenAPI generation/validation and CI.
- Customer, catalogue/product, pricing, booking and channel data model.
- API conventions and shared error/pagination/validation primitives.

### B1 — Core business data and operations
- CRM/customer/consent/lead/follow-up.
- Product/content/media/itinerary/FAQ/SEO.
- Price and promotion calculation service + immutable booking price snapshot.
- Booking lifecycle, channel ingestion, status history and customer/order relationships.
- Operations schedule, assignment, fleet models/units/blocks/maintenance, vendor/partner data.
- Concurrency, availability, idempotency and integration tests.

### B2 — Documents, payments and financial records
- Quotations/invoices/receipts/credit notes, numbering policy and immutable issued documents.
- Payment attempt/payment/refund/provider event adapter; sandbox first; webhook signature, status inquiry, replay protection and reconciliation.
- Chart of accounts, accounting periods, journal lines, expenses, vendor bills, cash/bank and double-entry posting/reversal.
- Reconciliation and finance reporting queries.

### B3 — Messaging, media and reporting
- Media storage abstraction and private/public access policy.
- Notification queue, provider adapters, template versioning, consent, retry, delivery and suppression.
- Reporting definitions, query/index strategy, exports and audit traceability.
- Scheduled jobs/background worker with retry/dead-letter strategy.

### B4 — Hardening and platform qualification
- Performance/load/concurrency, security review, data export, backup off-server, restore drill, observability, failure recovery, cost and capability register.
- Verify Hostinger VPS fit and deployment plan before production cutover.
- Fine-grained staff permissions, approvals, maker-checker and governance controls are a distinct later phase as requested; database and service design must remain extensible for them.

### B5 — Frontend integration
Only after the relevant backend domains are accepted: admin workspace, public website API integration, customer/partner portal if justified, mobile/desktop accessibility and full end-to-end tests.

## 10. Definition of backend-foundation complete

Do not call the foundation complete until:
- all core domain tables and migrations exist, are repeatable, tested on clean and upgrade databases;
- all core APIs are documented in OpenAPI and validated against implementation;
- create/read/update/archive and lifecycle transitions persist in PostgreSQL for each domain;
- pricing, promotion, booking and availability logic is server-authoritative and concurrency-tested;
- invoice/payment/refund and accounting models reconcile and have immutable history;
- every posted journal is balanced by a transactional database/service invariant;
- notification jobs are idempotent and have retry/delivery records;
- media is stored outside ephemeral container disk and private documents are protected;
- backup/restore and data export are proven on a separate target;
- platform capability register records measured limits and costs;
- CI tests migrations, Go tests/race, vet, build, OpenAPI, security/static checks and container build;
- no production-critical data is stored on Free transition services;
- frontend has not been redesigned prematurely; it waits for stable backend contracts.


## Status implementasi terbaru — 26 Desember 2026

- Bedugul Tour Bali sudah published di Neon; public detail API dan katalog mengembalikan HTTP 200. Paket Reguler Rp690.000/mobil dan All Inclusive Rp490.000/orang. Canonical pricing rate diselaraskan ke harga publik dan audit event dicatat.
- Booking ledger API + admin workspace, pricing quote/promotions, fleet master/unit, availability check, transactional hold/allocation dan release telah diuji dengan PostgreSQL integration tests. Backend CI #137 PASS; source validation #4440 PASS; Railway deployment c8061007-1ede-4dc2-9738-eb1512ac13e3 SUCCESS; GitHub Pages run #4328 SUCCESS.
- Admin CMS sekarang API-authenticated; runtime localStorage legacy tidak dimuat pada halaman produksi. Browser smoke mencakup create inquiry, status lifecycle, price quote, promo campaign, fleet unit, availability, allocation hold/release, dan mobile layout.
- B2 (quotation/invoice/payment/refund/accounting), dispatch/driver/HR, partner/supplier, communication automation, BI, complete CRM/member, object storage, backup/restore, security governance dan production VPS tetap belum lengkap. Registry workspace tidak berarti domain itu sudah selesai.
- Railway Free + Neon Free tetap lingkungan transisi/non-kritis. Jangan simpan transaksi atau data pelanggan penting sebelum VPS produksi, off-site backup, restore drill, monitoring, dan security review selesai.

## 11. Current implementation baseline

### Backend dashboard workspace registry

- The authenticated `GET /api/v1/admin/dashboard/structure` endpoint is the canonical backend registry for the 15 company workspaces defined in the architecture.
- Each workspace exposes a stable key, display name, grouping, responsibility, capabilities and implementation status (`partial`, `schema_only`, or `planned`).
- This registry is descriptive contract data; it does not implement the underlying domain services, dashboard frontend, staff RBAC or approval workflows.
- PR #62 CI run `51650884881` passed and the change was merged as `92471fdf2f5440ee450538eae60632432c624983`; Railway deployment `f58dc28f-958d-4cd2-8512-2f0273744a91` is SUCCESS; unauthenticated route protection and readiness are VERIFIED. The module registry is deployed, while underlying schema-only/planned domains remain incomplete.

Existing repository already includes:
- Go API, PostgreSQL migrations 001–003, login/session, package CRUD/publish/unpublish and public published-package reads;
- schema foundations for shared catalogue, fleet models/units, bookings/items/allocations, pricing/promotions/homepage offers;
- basic health/readiness, strict JSON decoding, login rate limiting and audit for package mutations.

Migration 004 begins the broader normalized business schema (customers/CRM, vendors, booking extensions, operations assignments, fleet maintenance, media/product content, invoices, payments, finance, messaging and business settings). It is **schema foundation only**; corresponding complete services, API endpoints, workers, OpenAPI and operational UI remain outstanding until tested and implemented.

### Legacy catalogue bridge — discovered during live schema audit
- The current CMS still stores the Bedugul Tour Bali draft in `tour_packages.data` (one row), including price, itinerary, FAQ and SEO JSON.
- [x] A tested startup bridge now creates/links canonical `catalog_products`, normalizes rates into `pricing_rates`, and maps itinerary/FAQ/SEO into normalized tables (PR #60; PostgreSQL CI PASS).
- Bedugul record is now published. The canonical product has two active rates (Rp690.000/mobil and Rp490.000/orang), five itinerary stops, six FAQs and SEO `index,follow`; the original legacy JSON remains available as a compatibility record. The canonical regular rate was aligned to the already-published legacy price and an audit event records the previous/new value.
- Live verification after deployment: public detail and catalogue APIs return HTTP 200 and the Bedugul page consumes the published CMS payload.
- The old package API remains a temporary compatibility interface. It is not yet dual-writing edits into normalized tables; do not treat the canonical catalogue as ready for frontend consumption until catalogue CRUD, transactional edit synchronization and deliberate API cutover are complete.


Fine-grained staff permissions and approval workflows are intentionally not part of this initial implementation batch.


### Canonical catalogue/pricing API — first backend slice
- [x] Admin list/search/detail/create/update for normalized catalogue products.
- [x] Draft product edits transactionally replace itinerary, FAQ and SEO children; audit writes commit in the same transaction.
- [x] Draft product SEO is forced to `noindex,nofollow`; direct edits are restricted to draft products.
- [x] Exact-decimal draft pricing create/update/archive APIs; active rates cannot be overwritten or deleted by these endpoints.
- [ ] Product publish/review lifecycle, rate activation/supersession, public canonical read APIs, media asset storage and legacy package dual-write/cutover remain pending.
- [ ] The API slice is backend-only; no frontend/dashboard integration is performed yet.


## 12. Schema extension — editorial blog, fleet operations, and document numbering

The additive migration 014 introduces a separate editorial domain rather than forcing long-form blog articles into tour product JSON:

- blog_posts stores structured article content, slug, language, translation group, editorial state, author/reviewer/approver, cover asset, SEO metadata, robots directive, publication schedule, and reading-time estimate.
- blog_post_revisions preserves content snapshots; blog_categories supports parent/child taxonomy; tags and post relations are normalized; blog_post_media reuses the media library; blog_redirects preserves old slugs.
- Public blog reads must expose only published content. Catalog/search lists include only index,follow; noindex content is not listed or indexed. Draft preview remains behind authenticated admin routes. Public detail may render published noindex content with an explicit noindex response header.
- Fleet extension adds vendor linkage, color/acquisition/odometer fields, unit status history, typed registration/insurance/inspection/permit/ownership/contract documents with expiry, odometer logs, and vehicle expenses linkable to a booking. Sensitive fleet documents must be stored with private/restricted media visibility and signed access; never expose them through public catalogue APIs.
- Existing document numbering foundation remains canonical: policies and period sequences are independent of the invoice UI. The Owner API can configure prefixes for quotation, commercial invoice, receipt, and credit note. Current format is PREFIX-YYYYMM-0001; sequence allocation is transactional and collision-safe. Issue date defaults to the Bali business date (Asia/Makassar). Changing a prefix affects future issues only; existing issued numbers are immutable.
- Migration 014 is live on Neon via Railway deployment `cf71939a-3531-42ad-923e-e974b7e7b066` (commit `85345328a06517cafb0867f90afbf9ca5fc1f322`). Live ledger and 12 new tables were verified; blog/fleet business rows remain empty until Owner enters real data. PostgreSQL integration tests, Go vet, API build, and Docker build passed. Next backend vertical slice: blog CRUD/editorial lifecycle/public read API, then fleet documents/odometer/expense APIs, followed by media storage adapter.

## 13. Customer Member Area & Holiday Planner (BDM experience)

The customer portal is a first-class product surface over the same customer, catalogue, booking, invoice and payment records. It must not become a second booking database or a localStorage-only application.

### Member account and personal workspace
- Registration, login, logout, email/phone verification and password recovery; account profile, contact details, preferred language and privacy/marketing consent.
- Responsive member dashboard with clear upcoming trip, booking actions, saved items and itinerary summary.
- Wishlist: save/unsave published products, activities, attractions and places; preserve source and timestamps; allow adding a saved item directly to an itinerary.
- Cart: multi-item selection, quantity/guest details, service dates, price revalidation and checkout. Cart is not a booking and must not reserve inventory.
- Bookings: list, detail, booking reference, status timeline, service details, cancellation/change request rules, payment method/status and linked invoice.
- Reviews: create review only for eligible completed/verified bookings or products under configured policy; edit own review within policy; moderation, publication status and audit history.
- Invoices: customer-safe invoice list/detail/download; issued financial snapshots are immutable. Do not expose internal finance notes or other customers' documents.

### Holiday planner / itinerary workspace
The planner is a parallel core feature, not a checkout prerequisite. A member can create multiple trip plans, including a plan that is still exploratory and not yet booked.

Each plan supports:
- trip name, destination/area, arrival date/time/place, departure date/time/place, timezone (default Asia/Makassar), party size and traveller notes;
- daily schedule with date, start/end time, flexible time blocks, free-and-easy blocks, travel/transit buffers and overnight/accommodation notes;
- adding items from wishlist, public search, product/activity/destination pages, or manual custom notes;
- ordering, moving between days, editing/removing, duplicate detection, map/location references where available, estimated visit duration and travel time;
- estimated cost per item and per day, optional transport/meal/accommodation/other budget lines, currency and contingency allowance;
- budget summary (planned, estimated, booked/confirmed, remaining), time summary and warnings for overlap, impossible travel order, insufficient transit buffer, items outside arrival/departure window, and overfull days;
- clear distinction between estimated/unverified costs and confirmed catalogue quotes. Recalculate estimates when dates, party size, products or rates change; preserve user-entered budget assumptions and show their source.

Planning rules:
1. A wishlist item is only a saved reference; it does not enter the itinerary until the member adds it.
2. Search results can be added to a plan without adding to cart or creating a booking.
3. Itinerary entries are not bookings and do not reserve fleet, tickets, rooms or activity inventory.
4. Cart/checkout revalidates current prices, eligibility and availability; never trust itinerary estimates as payable totals.
5. Arrival/departure anchors and free-and-easy blocks are respected. The planner warns about conflicts and implausible travel times; it must not silently rearrange the member's plan.
6. Do not invent travel times, availability or costs. Use sourced route/quote data when available and mark unknown values as estimates needing confirmation.
7. Member owns private plans by default. Sharing/export and collaborative planning require explicit access controls and are a later extension.

### Booking and payment journey
Public/member booking flow: select product(s) → configure dates, time, guests and options → review server quote → sign in/register or continue under an explicitly supported guest policy → checkout → choose payment method → submit idempotently → receive booking reference and status page.

Payment method policy for initial release:
- Cash / pay on the day or at the agreed service location is the only enabled method, with exact collection instructions controlled by admin.
- Bank transfer, credit/debit card, e-wallet and payment gateway choices may be displayed as disabled "Segera tersedia" options, with no selectable control, no payment attempt and no misleading checkout success.
- Backend must reject disabled method IDs even if a client crafts a request.
- Booking confirmation and payment status are separate. A booking can be received/pending confirmation while cash collection remains unpaid; never mark it paid merely because the customer selected pay on the day.
- Keep a provider-neutral payment-method and payment-attempt model so a gateway can be enabled later without redesigning checkout.

### Required customer API domains (target contract; not all implemented)
- /api/v1/member/register, /login, /logout, /me (existing identity slice to be audited and completed).
- /api/v1/member/wishlist and /wishlist/{id}
- /api/v1/member/cart and /cart/items
- /api/v1/member/bookings, /bookings/{id}, /bookings/{id}/change-requests
- /api/v1/member/reviews and /reviews/{id}
- /api/v1/member/invoices and /invoices/{id}
- /api/v1/member/itineraries, /itineraries/{id}, /itineraries/{id}/days, /days/{id}/items
- /api/v1/payment-methods (public catalogue exposes enabled/disabled state and user-safe label only)
All member-owned reads and writes must be scoped to the authenticated customer ID on the server. UUID guessing must never grant access to another member's data.



### 14.1 Implemented slice — member wishlist & Holiday Planner (25 Dec 2026)
The first persistent slice is now in the codebase:
- Migration 016 adds customer wishlist, cart, itinerary, and itinerary item tables.
- Authenticated member APIs provide wishlist read/add/delete, itinerary list/create, and itinerary item read/add/delete.
- Ownership is scoped to the authenticated customer account ID; item APIs first verify itinerary ownership.
- Member UI exposes account navigation, wishlist, and Holiday Planner creation/listing with arrival/departure anchors, place, party size, budget, timezone, and daily agenda display.
- CSRF token is exposed to the authenticated browser client through a response header.
Still not implemented: cart operations/checkout, customer booking endpoints and booking status, customer invoices, eligible review CRUD, edit/reorder planner items, conflict/route feasibility warnings, itinerary budget aggregation, and adding items directly from public catalog pages. Migration/API/UI require CI and live database verification before production completion.


## 14. Customer commerce API and review lifecycle

Customer-facing operations use the same canonical customer, product, pricing, booking, invoice and payment records as the Owner workspace. They are not a second commerce database.

- Customer identity is derived from the authenticated customer_accounts session for member booking creation. A client-supplied customer ID must never override the session identity.
- Cart stores product references and quantities only. It does not reserve availability, freeze price, issue invoice, or create a booking. Checkout recalculates pricing and availability on the server.
- Member booking reads are scoped to the linked customer record. Booking creation requires an Idempotency-Key, published/sellable product, valid rate and service window, server-side pricing, and the only enabled method pay_on_arrival.
- Member invoice list/detail returns only issued/non-draft invoices belonging to the authenticated customer. Invoice issue snapshots remain immutable.
- Customer reviews are linked to a specific booking item. Eligibility requires the booking to belong to that customer and have status completed; one review is allowed per booking item. Editing creates a revision snapshot and returns the review to pending moderation.
- Owner moderation is explicit (published or rejected), records moderator identity/time and preserves review revisions. Only published reviews may be exposed publicly.
- Payment method options are provider-neutral. pay_on_arrival is enabled; transfer, card, e-wallet and online gateway are locked and must be rejected server-side until a provider adapter and reconciliation workflow are accepted.

Current API paths are documented in backend/openapi.yaml. The code additions do not by themselves prove the full customer journey: PostgreSQL integration tests for ownership/IDOR, booking checkout, invoice privacy, review eligibility/moderation, and the matching member/admin UI remain release gates.


## 15. BDM business model and sellable product taxonomy

The detailed commercial classification is maintained in `BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md`. That document is the source of truth for what BDM sells; this master remains the source of truth for system architecture and domain boundaries.

The five top-level sellable groups are:
1. Chauffeur-driven car rental.
2. Self-drive vehicle rental (cars and motorcycles, with distinct typed policies where required).
3. Day tour packages.
4. Multi-day tour packages.
5. Tickets for activities and experiences.

Activities/experiences are what a ticket entitles a customer to access or participate in; they are not a sixth top-level sellable category. Do not elevate vehicle models, trip durations, destinations, blog content, or editorial categories into top-level sellable categories. Vehicle models are variants/assets; duration is a package configuration; destinations and editorial content are references/supporting content.

The catalogue uses a shared product identity with typed configuration. Pricing, availability, fulfillment and booking snapshots remain category-aware: time-range vehicle allocation; ticket stock/allotment, validity and issuance; ticket session capacity, operator and safety requirements; day-tour schedule/resources; multi-day linked services across dates. A ticket included inside a tour must be represented as a linked component so revenue, supplier cost, inventory and fulfillment are not double-counted.

Do not assume actual ticket/activity SKUs, suppliers, rates, allotments, capacity, API integrations or redemption workflows. Owner validation is required before publishing or marking an offer sellable. Implement one category vertical slice at a time after auditing existing catalogue/pricing/availability/booking APIs against the business model. This business-model document records intended scope; it does not claim those backend capabilities are implemented.


## 16. BDM product taxonomy — existing implementation gap

See `BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md` for the approved five-group commercial model and source-code audit. Existing catalogue and booking primitives are reusable, but legacy product types remain for compatibility and are now separated from the canonical commercial group. Migration 020 adds an explicit five-value `commercial_group`, per-product classification history and a publication guard; it intentionally leaves all existing rows unclassified until reviewed. Current `car_rental` still has one fleet-allocation path and cannot be assumed to cover both chauffeur and self-drive policy; ticket still has no entitlement/issuance domain; activity still lacks session capacity and safety/attendance lifecycle; and tour itinerary content is not operational dispatch.

Do not perform a destructive enum rename or silently remap existing Bedugul/legacy products. Classify legacy products one by one through the audited classification API after reviewing each record. Do not bulk-map legacy types. The OpenAPI enum now includes the runtime-supported legacy `activity` value; this does not make `activity` a canonical commercial group. Continue with compatible typed configuration and tests. New categories remain non-sellable until pricing, availability/fulfillment, supplier lifecycle, OpenAPI and end-to-end tests are complete. The first operational vertical slice now adds configurable chauffeur-rental terms (duration, hours, overtime, cutoff, service areas, pickup policy, inclusions/exclusions and nullable cost-inclusion flags); publication requires this configuration. This does not yet provide dispatch/driver assignment, customer checkout, quote calculation for overtime, or production deployment.


## BDM commercial taxonomy correction — 26 December 2026

The authoritative commercial model is five groups: chauffeur-driven car rental, self-drive car rental, day tour packages, multi-day tour packages, and **tickets for activities/experiences**. Activities and experiences describe what the ticket entitles the customer to access or participate in; they are not a separate top-level sellable category. Editorial and merchandising content (experience landing pages, stories, photos/videos, FAQs, articles, categories and campaigns) explains and sells the product but is not itself a SKU, service or inventory item. Destinations are references/content, not products.

See `BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md` for detailed business rules. Legacy `activity` product records must be individually classified as ticketed experiences, merchandising content or operational references before any migration. Never auto-convert or delete existing records.


## 12. BDM operating model — separate workspaces, shared business records

The detailed team operating model and acceptance scenarios are maintained in `BDM-OPERATING-MODEL-WORKSPACES-AND-CHANNEL-INDEPENDENT-SALES.md`. Its core architectural decision is that BDM must be able to sell and fulfil services before the public website exists.

- Content Editor authors product facts, terms, itinerary, media and editorial content; it may enter a provisional price for preview, but that value is not an approved rate.
- Admin/Commercial owns official catalogue rates, promotions, discounts, validity and commercial approval. Price authority is separate from product authorship.
- Creative/Frontend controls presentation and public placement, not authoritative prices, availability or booking rules.
- CS/Sales captures enquiries, prepares approved quotes, converts accepted offers into bookings, and follows customer/payment status. It sees concise business information, not CMS technical fields.
- Operations manages schedules, supplier confirmations, manifests, assignments and fulfilment.
- Owner/Command Center monitors commercial and operational performance and exceptions.

All workspaces use one canonical product identity and shared domain services. They are task-oriented views, not separate catalogues or databases. Backend authorization must enforce mutation boundaries; hiding controls in a UI is not security.

## 13. Channel-independent commerce — public frontend is optional

The internal system must support walk-in, phone, WhatsApp, Facebook/Instagram referral, agent/partner referral and staff-assisted sales through one CRM → quote → booking → documents → payment → operations lifecycle. A channel is an attribution/intake source, not a separate order system.

The staff-assisted sales journey must work without the public website:
1. capture enquiry and source channel;
2. resolve/create customer;
3. select an approved catalogue offer;
4. calculate an authoritative server-side quote;
5. validate availability, service conditions and supplier confirmation;
6. issue and follow up a quote;
7. convert customer acceptance into a booking with immutable product/price/terms snapshots;
8. issue invoice and record/verify payment;
9. schedule and fulfil the service;
10. reconcile and report sales by channel.

A quote, booking, payment, supplier confirmation and service completion are separate business states. Inquiry must not silently consume inventory. Staff-assisted booking authentication/policy must be distinct from member/public entry while reusing the same domain services and ledger.

The current booking API already stores a source channel, and selected pricing, booking, invoice and manual payment primitives exist. This is not proof of a complete assisted-sale workflow: quote lifecycle, multi-line conversion, channel-specific intake, staff permissions, full manual-payment evidence/verification, dispatch and end-to-end acceptance remain backlog until tested.

## 14. Product, price, content and presentation lifecycle separation

Do not overload one product status or publish flag. Maintain separate concepts for:
- product authoring/review state;
- provisional editor price;
- admin-approved, effective-dated commercial rates and promotions;
- editorial content publication;
- channel visibility (internal, selected channels, public website);
- operational availability by date, slot, capacity or supplier;
- booking and payment lifecycle.

A product may be available for internal assisted sale before public website promotion. A public editorial page may exist while price approval is pending, but it must collect an enquiry rather than display an invented official price or accept a confirmed priced sale. Creative preview may show a clearly labelled provisional price; public APIs and CS quotes must use approved rates only.

The first complete acceptance gate is an internal assisted sale with no public frontend. Only after this passes should the public website be treated as an additional channel client. See the operating-model document for the Facebook enquiry scenario and detailed test criteria.


## Keputusan arsitektur — penyederhanaan Admin Dashboard dan aktivasi Wishlist (2 Januari 2027)

### Admin Dashboard dan CMS

- Satu **Admin Dashboard** menjadi pintu masuk seluruh pekerjaan admin. CMS bukan aplikasi terpisah dan bukan alat audit konten developer.
- Navigasi dashboard disederhanakan ke enam kelompok: **Ringkasan**, **Penjualan**, **Produk & CMS**, **Operasional**, **Keuangan**, dan **Pengaturan**. Submenu hanya ditampilkan di dalam kelompok terkait; jangan memajang banyak kartu/menu yang belum berfungsi.
- CMS/admin mengelola siklus operasional publikasi: **Terbitkan/Live**, **Tahan**, **Ubah Harga**, dan **Unggulkan**. Unggulkan berarti merchandising/promosi, termasuk penempatan pada homepage **“Spesial Untuk Anda — Promo & Penawaran”**. Status unggulan tidak sama dengan status publikasi dan tidak otomatis memberi diskon.
- CMS juga menjadi bagian dari pekerjaan admin untuk katalog, harga/promo, ketersediaan, booking, armada, driver/staf, invoice, pelanggan, dan kebutuhan operasional terkait.
- **Audit konten adalah tanggung jawab developer**, dilakukan melalui proses pemeriksaan kode, konten, SEO, keamanan, aksesibilitas, responsive, regression, dan release. Jangan menambahkan workflow audit developer sebagai pekerjaan admin CMS.
- Setiap menu yang ditampilkan aktif wajib terhubung ke API dan database PostgreSQL. Fitur yang kontrak/API/validasinya belum selesai harus ditandai belum tersedia atau tidak ditampilkan sebagai fitur aktif; UI mockup/localStorage bukan bukti fungsi.

### Wishlist Member Area — wajib fungsional

- Wishlist menjadi fitur transaksi/retensi yang nyata, bukan ikon dekoratif atau data sementara browser.
- Data wishlist disimpan di backend PostgreSQL dan mengacu pada ID produk katalog kanonis; bukan menyimpan salinan harga/nama yang bisa basi sebagai sumber kebenaran.
- Member yang login dapat melihat, menambah, dan menghapus item wishlist; data tetap tersedia lintas perangkat dan sesi.
- Saat pengguna login setelah menyimpan pilihan sebagai tamu, item tamu harus dapat digabungkan secara aman ke wishlist member tanpa duplikasi. Penyimpanan tamu boleh memakai token/session sementara, tetapi PostgreSQL menjadi sumber data setelah sinkronisasi; jangan menjadikan localStorage sebagai penyimpanan permanen.
- Tombol hati pada kartu/detail harus membaca status wishlist, menambah/menghapus melalui API, menampilkan status loading/error yang jelas, dan memperbarui daftar wishlist. Klik tidak boleh hanya mengubah tampilan lokal.
- Wishlist terhubung ke langkah berikutnya: membuka detail produk, menambahkan item yang memenuhi syarat ke keranjang/permintaan booking, dan memilih item untuk perencana itinerary. Item yang tidak lagi aktif/tidak tersedia tetap ditampilkan dengan status yang jujur dan tidak boleh diam-diam di-booking.
- Kontrak API minimal: `GET /api/v1/member/wishlist`, `POST /api/v1/member/wishlist/items` (idempotent untuk produk yang sama), dan `DELETE /api/v1/member/wishlist/items/{product_id}`; seluruh route member dilindungi autentikasi/sesi dan ownership.
- Pengujian wajib mencakup tambah, daftar, hapus, idempotensi, isolasi antar-member, sinkronisasi guest-to-member, produk nonaktif/terarsip, refresh/perangkat berbeda, dan error API. Jangan menandai Wishlist aktif sebelum uji backend + browser terautentikasi lulus.

### Urutan implementasi

1. Audit route, handler, service, migration, dan halaman Admin/Member Area yang benar-benar ada; jangan mengasumsikan nama file atau endpoint.
2. Tetapkan kontrak domain/API dan migration wishlist serta navigasi dashboard sederhana.
3. Implementasikan backend, repository, validasi, autentikasi/ownership, dan integration tests PostgreSQL.
4. Hubungkan dashboard/member UI ke API yang telah lulus; hilangkan kontrol pajangan atau fallback localStorage yang menyamar sebagai data operasional.
5. Jalankan browser smoke pada mobile dan desktop, backend CI, deployment, lalu verifikasi URL live. Perbarui checklist/handoff dengan bukti aktual.

**Batas klaim:** fondasi schema atau halaman UI yang terlihat tidak berarti fitur operasional telah aktif. Railway/Neon saat ini adalah lingkungan transisi untuk pengembangan/uji non-kritis; hosting produksi tetap Hostinger VPS setelah disiapkan dan disetujui. Jangan masukkan data pelanggan/transaksi penting sebelum backup off-server dan uji restore terverifikasi.


## Implementasi navigasi Admin dan Wishlist — 2 Januari 2027

Navigasi dashboard telah diringkas pada `admin/dashboard-workspace.js` menjadi enam kelompok expandable. Workspace operasional existing dipertahankan; tidak ada duplikasi modul. CMS tetap untuk tindakan admin (publish/hold/price/featured); audit konten tidak dimasukkan ke CMS.

Wishlist Member Area menggunakan route authenticated `/api/v1/member/wishlist` (GET/POST/DELETE), PostgreSQL `customer_wishlist_items`, dan ownership per member. Integration test `backend/member_commerce_integration_test.go` menguji penambahan dan menolak penghapusan lintas akun. UI menghubungkan Wishlist ke Holiday Planner dan Keranjang. Guest wishlist tidak disediakan; pengguna harus login. Tambahan terbaru menyediakan aksi Wishlist → Keranjang melalui API `/api/v1/member/cart`.


## Wishlist homepage dan batas produk kanonis — 2 Januari 2027

Tombol Wishlist homepage hanya diberikan kepada record katalog yang memiliki `id` dan `status === 'published'`. Klik mengirim slug/title ke Member Area; setelah autentikasi, frontend mengecek item yang sudah ada, menyimpan melalui endpoint member, membersihkan query intent, dan membuka tab Wishlist. Kartu fallback halaman statis tetap tampil tetapi tidak menawarkan aksi simpan sampai memiliki record katalog kanonis. Kartu aktivitas/promo statis tanpa referensi produk tidak lagi menampilkan hati dekoratif. Wishlist login-only; tidak memakai localStorage/guest wishlist.
