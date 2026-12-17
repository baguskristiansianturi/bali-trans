# Mandatory instructions for the Bali Trans blog

These instructions apply to **every task that creates, edits, migrates, or reviews any file under `blog/`**, especially article pages. They are a required preflight, not optional reference material.

## STOP: read the source rules before touching files

Before planning an implementation or editing any blog file, read all of the following from the current repository branch:

1. `blog/README.md`
2. `blog/architecture/standar-editorial-seo-layout.md`
3. `blog/architecture/komponen-desain-artikel.md`
4. The visual block library: `blog/pustaka-blok/index.html`
5. `blog/template/README.md`
6. `blog/template/ACUAN-DESAIN.md`
7. The complete canonical HTML: `blog/template/preview/index.html`
8. The publication authoring guide `blog/template/PANDUAN-PENULISAN-SEO.md`.
9. The canonical article CSS and JS: `blog/template/assets/css/article-template.css` and `blog/template/assets/js/article-template.js`

Do not rely on memory, previous chat summaries, old article pages, screenshots alone, or assumptions about class names. Re-read the current files for each new article task because the rules and master can change.

If any required source cannot be read, **stop and report exactly which source is unavailable**. Do not create or modify the article until it has been read.

## Canonical cloning procedure — mandatory

For every new article or migration of an existing article:

1. Start from the complete `blog/template/preview/index.html` document and follow `blog/template/PANDUAN-PENULISAN-SEO.md` from manuscript review through publication checklist. Duplicate its full HTML structure as the article basis.
2. Preserve the master DOM structure and component order exactly. Do not rebuild the page from memory, recreate it from CSS class names, or assemble a similar-looking approximation.
3. Preserve every master element, class, ID pattern where applicable, SVG path, icon, button, accessibility attribute, data attribute, wrapper, and component structure. This includes breadcrumb, editorial header, cover, TOC, article body, closing section, category link, share controls, author/byline, related articles, and all reusable blocks that are present in the master.
4. Replace only article-specific content and values: title, deck, cover image/caption/alt, TOC labels and matching section IDs, lead and body copy, relevant content blocks, category destination, article URL/canonical/social metadata, publication data, and related-article data.
5. Do not remove a master component merely because its sample content differs. Keep its structure and replace its content with suitable article data. If a component genuinely does not apply, follow the explicit master/standard rule; do not silently invent a substitute.
6. Keep the same shared article assets: `blog/template/assets/css/article-template.css` and `blog/template/assets/js/article-template.js`. Only use the approved global shell for shared header/footer.
7. Never add article-specific CSS, duplicate SVG icons, inline styles, inline scripts, new JavaScript behavior, or corrective `!important` patches to imitate the master.
8. Do not modify the master preview, master CSS/JS, global shell, homepage, or unrelated pages while creating an article unless the user explicitly requests a master-level change.

## Required comparison before commit

Compare the completed article against the current master source, not just by visual impression:

- Compare the document head and asset references; only article-specific metadata/content may differ.
- Compare the DOM element hierarchy and component order from breadcrumb through related articles.
- Verify all master SVG markup and icon-bearing controls were copied, not redrawn.
- Verify every TOC anchor resolves to exactly one section ID.
- Verify share, copy-link, WhatsApp, TOC active state, category, and related links use the master behavior and correct article data.
- Verify there are no extra stylesheets, inline styles, inline scripts, duplicated component implementations, or article-specific CSS/JS.
- Check mobile and desktop against the master preview at the required widths in the editorial standard.
- Run repository validation and wait for deployment to complete. Verify the public article URL and the deployed commit before reporting success.

A page is **not** considered cloned because it imports the master CSS/JS or reuses master class names. It is cloned only when its HTML is derived from the complete master structure and differs only in approved article-specific content and data.

## Reporting rule

In the handoff, state which master sources were read, what article data was replaced, what structural comparison and tests passed, the exact deployed commit, and whether public-page verification actually succeeded. Never claim visual verification or successful deployment based only on a queued/running workflow.


## Mandatory SEO structure review

For every public article creation, migration, or structural SEO review, apply section 10 of `architecture/standar-editorial-seo-layout.md` as a publication gate. Do not treat SEO as visual styling. Preserve the master design while validating the HTML information structure and metadata.

Before commit, verify:
- unique title, description, H1, canonical, robots, Open Graph, and Twitter metadata;
- one H1 and a logical H2/H3 hierarchy;
- semantic article/header/nav/section/figure/list markup and working section IDs;
- cover placement after title/deck, inline images adjacent to relevant text, descriptive alt, real width/height, and correct loading priority;
- absolute and crawlable image URLs in social metadata and JSON-LD;
- BlogPosting/Article and BreadcrumbList JSON-LD consistent with visible content;
- valid internal/external links and breadcrumb hierarchy;
- sitemap includes the public canonical article and excludes all noindex/internal pages.

A successful visual comparison does not replace this SEO structure check. Do not change CSS, JS, typography, spacing, colors, or component layout when the task is an SEO structure correction unless separately requested.


## Manuscript-to-publication workflow — mandatory

When the user says a manuscript is ready to publish, do not publish directly from raw prose. First use `blog/template/PANDUAN-PENULISAN-SEO.md` as the editorial intake and publication worksheet. Check search intent, title/H1/deck, section outline, image plan and image metadata, internal references, publication dates, category, canonical URL, social metadata, JSON-LD, and sitemap entry. Then place the approved manuscript into the canonical master HTML structure. Keep all master components and visual behavior unchanged; only article-specific content and data may vary.

The SEO guide is part of the LDP master system, not optional background reading. Read it for every new article and every article publication/migration.
