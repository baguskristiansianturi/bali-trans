# Bali Trans — editorial and front-end completion queue

**Owner:** Bali Trans  
**Agent:** PLUITS Agent  
**Repository:** `baguskristiansianturi/bali-trans`  
**Last reviewed:** 2026-12-11  
**Current phase:** Front-end, editorial library, UX, SEO, responsive quality and maintenance only. No backend dependency may block this phase.

## Mission for this phase

Complete the useful public-facing website before introducing backend systems. Work continuously through the backlog without waiting for a new chat prompt. Publish low-risk, fully researched editorial and isolated front-end improvements directly to `main` after checks pass. Every meaningful change must be visible in GitHub history and on GitHub Pages after a successful deployment.

Do not manufacture activity. If a page is already complete and tests pass, mark it complete and move on. Do not keep rewriting good pages or creating near-duplicate articles to inflate page count.

## Priority 0 — complete and verify the existing article

- [ ] Re-research the existing Pantai Kuta article against current official and primary sources.
- [ ] Verify each material factual claim and replace stale/broken source URLs with current specific source pages.
- [ ] Review all headings, article length, reader usefulness, internal links, FAQs, image credits/licences, alt text, metadata, canonical and preview noindex.
- [ ] Add a visible last-reviewed record to the content audit metadata (not unnecessary dated copy inside the article body).
- [ ] Test the article route on mobile and desktop, including source links, image fallbacks, TOC, FAQ, share, related content, and no horizontal overflow.
- [ ] Keep it published only if evidence and checks support it; otherwise fix it before proceeding.

## Priority 1 — build the first destination article cluster

The current `assets/js/data.js` source contains one `BALI_BLOGS` record: `pantai-kuta-bali`. The older audit notes that describe seven articles are not the current live data baseline. Reconcile the master, source and route records before relying on historical audit notes.

Create genuinely distinct, useful articles in this order:
1. Kelingking Beach — viewpoints, access, stairs/terrain, facilities, safety and practical planning.
2. Crystal Bay — beach character, access, marine activities, variable sea conditions, safety and responsible visits.
3. Diamond Beach — access and stairs, terrain, viewpoints, facilities, safety and practical planning.
4. Atuh Beach — eastern Nusa Penida coast, access, terrain, viewpoints, facilities and trip planning.
5. Broken Beach (Pasih Uug) — coastal formation, viewpoints, access and visitor guidance.

For every article:
- establish a distinct reader need and search intent before writing;
- review the destination master and existing routes to avoid duplicate or conflicting pages;
- research official/primary sources and credible local/authority sources; record exact URLs and checked dates;
- compare current competitor coverage to find unanswered visitor questions, never copy competitor wording;
- distinguish stable facts from variable conditions such as weather, sea state, access, prices and opening times;
- do not promise swimming/snorkelling safety or state conditions are safe without current authoritative evidence;
- source images with suitable reuse rights, keep licence/credit details and meaningful alt text;
- add contextually useful internal links, metadata, FAQ only when useful, and a clear update record;
- run syntax, route, link, image, SEO, responsive and browser smoke tests before publishing.

## Priority 2 — resolve technical and UX blockers

- [ ] Investigate missing stylesheet reference `assets/css/pages/transport-journey-results.css` reported on:
  - `bali-intercity-transfer.html`
  - `bali-port-transfer.html`
  - `car-rental.html`
  - `private-transport.html`
  - `transport-service.html`
- [ ] Determine whether the stylesheet was renamed or removed. Restore the correct module or remove only confirmed stale references; no broad CSS patch.
- [ ] Reconcile all discovery routes with the destination master and actual article data.
- [ ] Fix the browser smoke failures caused by missing article routes, without weakening the tests.
- [ ] Review metadata warnings and duplicate titles/descriptions. Keep preview `noindex` intentional.
- [ ] Test mobile navigation, all page routes, booking/inquiry front-end flows, forms and validation, back/forward, empty/error states, accessibility and overflow.
- [ ] Check image loading, alt text, image rights/credits, layout stability and performance.
- [ ] Preserve existing visual design unless a clearly evidenced defect warrants an isolated change.

## Priority 3 — complete the front-end business experience

Before backend work, ensure that all visitor-facing screens are coherent and usable:
- homepage and destination discovery;
- destination and editorial article pages;
- transport, airport/port transfer, private driver and car-rental service pages;
- tour/activity catalogue and detail pages;
- inquiry/quote/booking forms with clear front-end-only status;
- cart/checkout presentation without implying that a real payment or booking was processed;
- About, Contact, FAQ/help, partner information, legal/privacy and image-credit pages;
- shared navigation, footer, language/currency UI and mobile behavior.

Do not display technical placeholder copy such as “demo” as polished customer-facing content. Where a backend-dependent action cannot actually complete, explain its current front-end status clearly and honestly.

## Priority 4 — Bali-wide content expansion

After the initial article cluster and front-end blockers are complete, prioritize destination coverage from `MASTER/01-DATA/DESTINATION-MASTER.md` by visitor usefulness, business relevance, source availability, search demand and genuine competitor gaps.

Build coherent clusters for:
- Bali regions and travel bases;
- beaches and coastal destinations;
- temples, culture and local etiquette;
- nature, waterfalls, mountains and outdoor activities;
- family-friendly and accessible travel;
- adventure and watersports;
- itineraries by trip length and traveller needs;
- airport/port transfers and getting around;
- seasonal and practical travel guidance.

One canonical page per genuine visitor intent. Do not create thin pages for every keyword variation.

## Priority 5 — continuous care and completion standard

- [ ] Recheck each published article at least every 48 hours for source freshness, broken links, factual changes, image availability/rights and competitor/search-intent changes.
- [ ] Rotate through all public routes to check responsive behavior, navigation, forms, accessibility, performance and SEO.
- [ ] Check broken internal/external links, orphan pages, duplicate metadata, canonical integrity, structured data and sitemap coverage.
- [ ] Review Search Console and analytics only when authorized connections provide reliable data.
- [ ] Maintain a dated owner report and evidence trail for every meaningful change.

A page/article is complete only when its content is useful and sourced, metadata and links are correct, images are licensed/credited, mobile/desktop behavior is verified, accessibility and technical checks pass, no high-severity issue remains, and the deployed GitHub Pages version has been checked. A successful deployment alone is not proof of quality or search indexing.

## Monitoring baseline

The existing source audit previously checked 33 HTML pages and reported:
- 5 broken local stylesheet references (the repeated missing file listed above);
- 20 metadata/heading/canonical warnings;
- 31 informational preview noindex findings.

The SEO audit passing does not mean the full site QA passed. Re-run the audit and browser suite against the current commit; update this baseline with actual fresh results. The scheduled SEO workflow is a technical monitor only, not the always-on AI manager.
