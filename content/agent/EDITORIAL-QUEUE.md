# Bali Trans — editorial and maintenance queue

**Owner:** Bali Trans  
**Agent:** PLUITS Agent  
**Repository:** `baguskristiansianturi/bali-trans`  
**Last reviewed:** 2026-12-11  
**Rule:** Use `MASTER/01-DATA/DESTINATION-MASTER.md` as the complete source inventory. This queue is a starting priority list, not a replacement for the master data.

## Priority 0 — fix verified technical blockers

- [ ] Review missing stylesheet reference `assets/css/pages/transport-journey-results.css` found on:
  - `bali-intercity-transfer.html`
  - `bali-port-transfer.html`
  - `car-rental.html`
  - `private-transport.html`
  - `transport-service.html`
- [ ] Determine whether the stylesheet was renamed or removed. Do not invent a replacement stylesheet or add broad CSS patches. Restore the correct owned module or remove only a confirmed stale reference after visual regression checks.
- [ ] Review the other metadata warnings in the latest SEO audit artifact. Keep preview `noindex` intentional.
- [ ] Re-run browser smoke tests and verify the live Pages deployment after fixes.

## Priority 1 — complete the first destination article cluster

The browser smoke suite currently expects these individual Nusa Islands articles, but the article data currently contains only the Pantai Kuta article. Research, draft, source-check, and add each as a distinct useful article:

1. [ ] Kelingking Beach — viewpoints, access, stairs/terrain, facilities, safety, best visit windows, transport planning.
2. [ ] Crystal Bay — beach character, swimming/snorkelling conditions, access, facilities, safety, responsible marine activities.
3. [ ] Diamond Beach — access and stairs, terrain, viewpoints, facilities, safety, practical visit planning.

For each article:
- establish distinct search intent and avoid repeating generic Nusa Penida copy;
- cite authoritative and current sources for facts;
- separate stable facts from conditions that change seasonally or daily;
- add metadata, descriptive image alt text, FAQ only where genuinely useful, topic tags, and relevant internal links;
- preserve stable URLs and verify all related links;
- run source, route, and mobile browser tests before publication.

## Priority 2 — expand Bali-wide coverage

Build the article plan from the destination master and group it into useful topic clusters rather than publishing a thin page for every keyword variation:

- Bali regions and travel bases;
- beaches and coastal destinations;
- temples, culture, and local etiquette;
- nature, waterfalls, mountains, and outdoor activities;
- family-friendly and accessible travel;
- adventure and watersports;
- itineraries by trip length and traveller needs;
- airport/port transfers and getting around;
- seasonal, weather, and practical travel guidance.

Prioritize pages by visitor usefulness, business relevance, search demand, competition gap, source availability, and distinct intent. Maintain one canonical page per intent unless a clear user need justifies separate pages.

## Priority 3 — recurring maintenance

- [ ] Re-check time-sensitive claims against primary sources and update `last_checked` dates.
- [ ] Detect broken internal/external links, orphan pages, duplicate titles/descriptions, missing canonicals, and outdated sitemap entries.
- [ ] Review competitor SERP changes and content gaps without copying competitor text.
- [ ] Review Search Console impressions, clicks, CTR, indexing, and query/page performance when a verified connection is configured.
- [ ] Review Core Web Vitals and mobile experience with actual measurement data.
- [ ] Produce a dated owner report and keep an evidence trail for every content or URL change.

## Current monitoring baseline

The automated source audit on 2026-12-11 checked 33 HTML pages and reported:
- 5 broken local stylesheet references (the repeated missing file above);
- 20 metadata/heading/canonical warnings;
- 31 informational preview noindex findings.

The SEO monitor itself passed. These are source-level findings, not Google ranking or live-indexing measurements. The mobile browser smoke suite still fails because the three Nusa Penida article routes above are not present in the current article data. Do not mark the website QA as fully passed until those routes are implemented and verified.
