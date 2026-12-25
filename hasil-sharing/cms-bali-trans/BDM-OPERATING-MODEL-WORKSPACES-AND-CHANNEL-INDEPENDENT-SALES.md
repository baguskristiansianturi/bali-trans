# BDM Trans — Operating Model, Team Workspaces & Channel-Independent Sales

> Status: architectural decision baseline, 26 December 2026. This document defines how BDM staff operate the business before, during and independently of the public website. It is a business workflow specification, not a claim that every screen, permission or API described here is already implemented.

## 1. Central decision

**BDM must be able to sell and fulfil a product before the public frontend exists.** A customer may walk into the office, call, send a WhatsApp message, contact BDM through Facebook/Instagram, or be referred by an agent. Staff must be able to capture the enquiry, prepare a quote, check schedule/capacity, create a booking, issue an invoice, record payment and coordinate fulfilment entirely inside the internal business system.

The public website is another discovery and sales channel. It is not the business engine, source of truth, or prerequisite for selling.

BDM therefore needs a channel-independent Tourism Business Management System (tour operator / travel agency / DMC back-office pattern), with multiple role-specific workspaces over shared business records. It is more than a conventional article CMS, but the CMS workspace remains a focused and approachable tool for creating product and editorial data.

## 2. One product record, separate team workspaces

A product is created once and has one canonical identity. Teams see different task-oriented projections of that record; they do not maintain separate catalogues or duplicate product data.

### 2.1 Content Editor workspace — product and editorial authoring

Purpose: prepare the offer so the business can review, price, present and eventually sell it.

The editor may:
- create a draft product in one of the five approved commercial groups;
- add or edit product name, description, features, specifications, service conditions, inclusions/exclusions, itinerary, destination references, FAQs and media;
- add vehicle model options such as Avanza or Innova under the correct rental offer, without treating each model as a new top-level business category;
- propose a temporary/indicative price or enter a draft rate so the creative team can preview a realistic product card/detail page;
- attach editorial content and marketing material to one or more products;
- submit the product for commercial review and later revise editorial fields.

The editor's draft price is **provisional input**, not an approved rate. It must be labelled as draft/proposed and must not silently become a public sellable price, a CS quote, an invoice amount or a booking total. Internal cost assumptions and supplier quotations, if captured, belong in restricted fields and must never leak into public preview.

Editorial lifecycle and commercial lifecycle are separate. Publishing an article does not publish a product for sale. Publishing a product page does not by itself approve its price or guarantee availability.

### 2.2 Admin / Commercial workspace — official price and sale authority

Purpose: decide what BDM actually sells, at what price and under which commercial conditions.

Admin/authorized commercial staff can:
- review a draft product and its proposed price;
- set the official base/rate price, currency, unit/basis, validity dates, seasonal/date rules and participant/vehicle bands where relevant;
- set public selling price, discount, crossed-out/reference price, promotion amount/type, promo window, eligibility and usage constraints;
- approve, revise, suspend or withdraw a commercial offer;
- define whether the offer is available to internal staff, selected channels, public website or all permitted channels;
- inspect price history and the reason/actor for each change.

The system must distinguish at least:
1. editor's proposed/draft price;
2. admin-approved catalogue rate;
3. channel/customer-specific quote or negotiated adjustment, if policy permits;
4. immutable accepted booking price;
5. invoice/receipt/payment records.

A price change affects future quotes/bookings according to its effective period and policy. It must never rewrite an already accepted booking or issued invoice. Promotions are commercial rules, not frontend decorations. A crossed-out price must have a defensible reference-price basis and active validity; the frontend cannot invent it.

The Admin workspace should emphasize commercial decisions and exceptions, not the editor's technical metadata. Fine-grained authority and maker-checker approval can be phased, but backend ownership boundaries must be designed now.

### 2.3 Creative / Frontend workspace — presentation and publication

Purpose: decide how approved or previewable offers are communicated to customers.

The creative team works with product previews using draft content and clearly marked provisional prices; approved public content and commercial price data; page templates, card layouts, category placements, image crops, ordering, highlights, calls to action, landing pages and campaign presentation; preview links and responsive review before publication.

The creative team controls presentation, not commercial truth. It may decide where and how an approved price is shown, but cannot change the authoritative amount, discount eligibility, inventory, booking rules or invoice. A preview must visibly distinguish provisional data from live public data. Public website APIs return only fields and prices approved for public use.

The frontend is a client and rendering surface over backend data. It may cache for performance but must respect versioning/freshness and must not become a second pricing or booking engine.

### 2.4 CS / Sales workspace — customer-facing work, not CMS authoring

Purpose: convert enquiries into valid sales and coordinate customer service.

CS sees operationally useful information: product name, service summary and important conditions; currently valid approved rates and promotions; customer details and conversation/follow-up history; service date/time, capacity/availability and supplier/vehicle confirmation state; quote, booking, payment, invoice and fulfilment status; actionable exceptions and next steps.

CS should not be forced through SEO fields, image metadata, editorial blocks, technical configuration, database identifiers or authoring controls. The screen should answer: who is the customer, what do they want, what can we offer, at what approved price, is it available, what has been promised, and what needs to happen next?

CS may prepare a customer-specific quote or request an authorized exception, but cannot silently edit the official catalogue rate. Any permitted discount/override needs limits, reason, actor and audit trail.

### 2.5 Operations workspace — fulfilment after sale

Purpose: deliver what was sold. Operations sees confirmed service requirements, dates, manifests, pickup details, fleet/driver/guide/vendor assignments, supplier confirmations, documents, service status and completion exceptions. It should not need to edit marketing copy or public price presentation.

### 2.6 Owner / Command Center — business control

Purpose: monitor revenue pipeline, bookings, receivables, service delivery, capacity, exceptions, team workload and audit signals. It is not a substitute for task-specific workspaces.

## 3. Channel-independent sales lifecycle

Every channel enters the same CRM, quote, booking, document, payment and operations domains. The channel changes the intake method and attribution, not the underlying business rules.

Channel concepts include walk-in/counter sale, phone call, WhatsApp conversation, Facebook or Instagram message/referral, public website enquiry/booking, repeat customer/direct staff-assisted sale, and agent/hotel/partner referral. Exact channel enum values and integration availability must be defined in API contracts. Do not claim that a social-platform integration exists merely because CS can manually record a lead originating there.

### Standard internal sales journey

1. **Capture enquiry:** CS records source channel, customer/contact, requested service, dates, passenger/participant count, pickup/location, notes and external conversation/reference when available.
2. **Resolve customer:** search existing customer identity before creating a new record; avoid duplicates and never merge uncertain identities automatically.
3. **Select offer:** choose a product/variant from the canonical catalogue. Draft/unapproved products may be visible to authorized staff for planning, but cannot be quoted as confirmed sellable offers.
4. **Quote:** server calculates from currently approved rates/promotions and valid conditions. Any negotiated adjustment is a separately authorized quote adjustment with audit trail and expiry.
5. **Check feasibility:** validate service rules, operating hours, date/time, fleet or capacity, ticket allotment, supplier confirmation and any required manual confirmation. An enquiry does not itself consume inventory.
6. **Send quotation/follow up:** create a durable quote with validity, itemized amount, conditions and status. Sending can initially be manual through WhatsApp/email; later provider automation can use the same document record.
7. **Accept and book:** convert an accepted quote or staff-assisted order into the canonical booking ledger. Revalidate price, availability, eligibility and supplier state at acceptance; save immutable item/price/terms snapshots.
8. **Issue invoice/record payment:** issue a numbered immutable commercial document; record cash, transfer, EDC or gateway payment through controlled payment records and verification.
9. **Fulfil:** create operational schedule, assignments, supplier confirmations, ticket issuance or vehicle handover as appropriate.
10. **Complete and reconcile:** record service completion, extras/refunds/claims where applicable, close operational tasks, reconcile payments and report margin by product and channel.

A quote is not a booking. A booking is not proof of payment. Payment is not proof of supplier confirmation or service completion. These states must remain distinct.

## 4. What must work before the public frontend

The internal dashboard must support a complete assisted-sale acceptance test with no public website involved:
- staff can create/find a customer;
- staff can select a real, approved catalogue offer;
- staff can quote using server-side pricing and valid promotion rules;
- staff can check availability or record a supplier-confirmation requirement;
- staff can create a booking with channel attribution such as walk-in, phone, WhatsApp or social referral;
- staff can issue/send a quotation and invoice through the available document workflow;
- staff can record and verify a manual payment with evidence/reference and actor;
- staff can schedule/assign fulfilment and update booking/service status;
- Owner can see the transaction in dashboard/reporting with its source channel;
- the complete transaction preserves immutable price, terms and product snapshots.

No fake customer or production booking is to be created to claim this acceptance. Use isolated synthetic integration fixtures and clean them up; real-world acceptance must use an explicitly authorized genuine business transaction.

This is the first end-to-end proof of the business system. The public website can be added later as another client that creates enquiries/bookings through the same domain services.

## 5. Product and content lifecycle must not be conflated

Recommended independent state dimensions:

**Product authoring:** draft → submitted for review → changes requested / approved for commercial setup → archived.

**Commercial offer:** not priced → price draft → approved → scheduled / active → paused / expired / withdrawn.

**Editorial content:** draft → editorial review → scheduled → published → unpublished / archived.

**Channel availability:** internal only / selected channels / public website / all enabled channels, subject to product and commercial approval.

**Operational availability:** available / limited / request confirmation / unavailable for a specific service date, slot, inventory source or supplier.

These are conceptual lifecycle dimensions; exact enum names and transitions must be finalized in the API design. Do not overload one published boolean to mean editorial publication, commercial approval, public visibility, inventory availability and booking eligibility.

A product can have a published editorial landing page while its price is pending, in which case the page may collect an enquiry but must not display an invented live price or accept a confirmed priced booking. Conversely, an internal assisted-sale product may be sellable by CS before it is promoted on the public website.

## 6. Five commercial groups and their different fulfilment logic

1. **Sewa mobil dengan sopir:** vehicle class/unit, duration, service area, driver, pickup, overtime/surcharges and dispatch.
2. **Rental kendaraan tanpa sopir:** vehicle unit, renter eligibility, identity/license checks, deposit, rental period, mileage/area, handover/return inspection, damage/late-return rules.
3. **Paket tur harian:** itinerary, duration, included/optional/excluded components, vehicle/guide/vendor resources and day schedule.
4. **Paket tur beberapa hari:** parent booking with linked day-by-day services, accommodation/meal/ticket/transport components, cross-date supplier/resource coordination.
5. **Tiket aktivitas dan pengalaman:** entitlement, participant bands, validity, dated/undated slot, capacity/allotment, operator confirmation, voucher issuance and redemption/expiry where supported.

Do not treat the five categories as five unrelated applications. They share product identity, commercial pricing, customer, quote, booking, document, payment and reporting foundations, while retaining category-specific configuration and fulfilment rules. A ticket included inside a tour must be linked as a component and must not be counted or sold twice.

## 7. Canonical data boundaries

- **Catalogue domain:** product identity, variant/configuration, product facts, terms, editorial-to-product relationships, media references and authoring status.
- **Pricing domain:** official rates, rate units, validity, promotions, price approval/history and quote calculation.
- **CRM domain:** leads, customers, contact points, consent, conversations and follow-up.
- **Sales/quote domain:** quote header/lines, validity, negotiated adjustments, acceptance and conversion.
- **Reservation domain:** booking header/lines, source channel, service dates, snapshots, status history and idempotency.
- **Availability/operations domain:** inventory, capacity, schedule, supplier confirmation, assignments and service completion.
- **Documents domain:** quotation, invoice, receipt, credit note and delivery history.
- **Payments/finance domain:** payment attempts/receipts, verification, refunds, settlement and accounting.
- **Presentation/content domain:** public page composition, campaigns, editorial content and display preferences; it references catalogue/pricing data but cannot override them.
- **Audit/system domain:** actor, action, reason, timestamp, before/after values, request correlation and permissions.

Use one authoritative record per fact. Do not copy official prices into a separate frontend CMS table or let the creative layer maintain a parallel product list.

## 8. Role-oriented UX rules

The same product can appear in several workspaces, but each workspace should show only the actions and information needed for that job:
- Content Editor: guided authoring form, media, draft preview, proposed price and submit-for-review.
- Admin/Commercial: review queue, commercial summary, price controls, promo controls, effective dates, approval history and exceptions.
- Creative: preview, page builder/presentation controls, approved content and safe draft preview.
- CS: customer, offer, approved quote, availability, next action, booking and payment status.
- Operations: service manifest, time/location, assignment, supplier confirmation and fulfilment checklist.
- Owner: cross-domain KPI, approvals/exceptions, financial exposure and audit.

Do not expose technical fields just because they exist in the database. Do not rely on hiding controls in the browser as security: backend authorization must enforce each mutation boundary. Current broad admin session is not a completed fine-grained staff permission system; that governance layer remains pending.

## 9. Implementation sequence and acceptance gates

1. Confirm business vocabulary and workspace contracts: product authoring, commercial pricing authority, creative preview, assisted sales, operations and owner control.
2. Audit and complete canonical catalogue: five groups, typed configurations, media, itinerary, product/editorial links, draft and approval lifecycle. Preserve existing legacy records and compatibility.
3. Separate draft price from official rate: proposed rate, admin approval, effective-dated rates, promotions and auditable price history. Ensure quote and public API use only eligible approved rates.
4. Complete internal sales desk: lead/customer intake, quote creation, quote revision/expiry, assisted booking, channel attribution and conversion. Staff-assisted path must work without public frontend.
5. Complete documents and manual payments: quotation/invoice/receipt, payment recording/verification, balances and immutable snapshots.
6. Complete category fulfilment vertical slices: chauffeur rental, self-drive rental, day tour, multi-day tour and tickets; each with category-specific validation and operational lifecycle.
7. Complete operational workspace: calendar, manifests, assignments, supplier confirmations, handover/return, ticket delivery and service completion.
8. Connect public frontend: read public-safe published catalogue/content and approved prices; create enquiry/booking through the same backend contracts.
9. Add external channel integrations: WhatsApp Business/BSP, social inbox or partner APIs only after provider access, consent, webhook security, retries and audit are ready. Manual recording remains a valid first stage.
10. Add reporting and finance reconciliation: sales by source channel, product, service date, gross/discount/net, collected cash, receivables, supplier cost and margin.

Each slice requires migration upgrade tests, OpenAPI/handler contract tests, PostgreSQL integration tests, authorization tests, idempotency/concurrency tests where relevant, audit verification and a realistic end-to-end scenario. A workspace label or navigation entry does not prove its business workflow exists.

## 10. Initial architecture audit findings and current gaps

The current repository already has useful primitives: Go API + PostgreSQL, customer/CRM records, canonical catalogue and pricing primitives, booking ledger with source channel, server-side pricing/promotion calculation, booking snapshots, fleet and availability foundations, document/invoice and manual payment slices, and admin workspaces for selected domains.

However, these do **not yet prove** a complete channel-independent assisted-sale operation:
- current booking creation is a one-item request, not a complete quote → accepted quote → multi-line order workflow;
- the current booking API records source channel, but channel capture/attribution, external conversation reference and end-to-end channel workflows need contract and UI verification. Current accepted booking channel values include website, WhatsApp, Instagram, phone, walk-in, agent, referral, admin and other; Facebook is not yet a distinct canonical value and must be added or explicitly mapped without losing attribution;
- a staff booking path must be explicitly separated from member/public booking authentication and policy while reusing the same domain service;
- current catalog rate creation writes a draft row directly into pricing_rates, and current product publication automatically activates all draft rates. This means proposed editor pricing and admin-approved commercial pricing are not yet separate; publication must no longer auto-approve prices. Introduce a distinct proposed-price record/state and an explicit commercial approval action before a rate can become active;
- product authoring and official price approval need independent lifecycle and mutation permissions; an editor's provisional rate must not be treated as an active pricing rate without commercial approval;
- quotations, invoice issue/delivery, manual payment evidence/verification and reconciliation are not yet one complete staff-assisted flow;
- schedule/dispatch and supplier confirmation are incomplete across all five commercial groups;
- current admin dashboard has selected Booking/Fleet/CRM/Finance screens, but must not be described as fully implemented CS, Commercial, Creative or Operations workspaces;
- current admin authentication is not equivalent to finished staff RBAC/approval matrix.

Treat these as backlog items, not assumptions. Reuse existing APIs and schema where valid; extend additively and avoid duplicate ledgers.

## 11. First practical acceptance scenario

**Scenario:** a customer sends a Facebook message asking for a day tour, and CS handles the sale manually in BDM.

Expected result:
- CS records a lead with Facebook source (or the approved canonical source value), customer contact and enquiry.
- CS selects an approved day-tour offer and requests a server-calculated quote for the requested date/party size.
- System validates rate and availability/supplier confirmation rules.
- CS sends or records the quotation and its validity.
- On customer acceptance, CS converts it into a booking with immutable product/rate/discount/terms snapshot.
- Staff issues the invoice and records/verifies the actual payment method.
- Operations receives the service job and confirms the required resources.
- Owner can trace the sale from Facebook source through booking, invoice, payment and service completion.
- No public website page is required for any of these steps.

The scenario must use test fixtures in CI or a clearly authorized genuine transaction in the live system. Never manufacture production customer or financial records.

## 12. Relationship to other project documents

- MASTER-BACKEND-FOUNDATION.md: system topology, technical standards and domain boundaries.
- BDM-BUSINESS-MODEL-PRODUCT-CATALOGUE.md: the five sellable commercial groups and category-specific business rules.
- CHECKLIST.md: active implementation backlog and evidence.
- PROGRESS-LOG.md: dated implementation decisions, commits, tests and deployment evidence.

This document is the source of truth for **how the teams operate the business and how sales work independently of the public website**. When implementation reveals a conflict, document the decision and update all relevant sources of truth before changing schema/API behavior.
