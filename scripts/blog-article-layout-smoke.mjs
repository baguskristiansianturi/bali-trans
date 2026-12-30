import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prefix = '/bali-trans';
const articlePath = '/blog/pantai-kuta-bali/';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  const relative = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname;
  let requested = path.resolve(root, '.' + (relative || '/'));
  if (!requested.startsWith(root)) return res.writeHead(403).end('Forbidden');
  if (fs.existsSync(requested) && fs.statSync(requested).isDirectory()) requested = path.join(requested, 'index.html');
  if (!fs.existsSync(requested) || !fs.statSync(requested).isFile()) return res.writeHead(404).end('Not found');
  res.writeHead(200, { 'Content-Type': mime[path.extname(requested).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(requested).pipe(res);
});
await new Promise(resolve => server.listen(4176, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [{ width: 1280, height: 900, label: 'desktop' }, { width: 390, height: 844, label: 'mobile' }]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto('http://127.0.0.1:4176' + prefix + articlePath, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-editorial-header h1');
    await page.waitForSelector('.bt-editorial-cover img');
    const layout = await page.evaluate(() => {
      const breadcrumb = document.querySelector('.bt-article-breadcrumb');
      const header = document.querySelector('.bt-editorial-header');
      const title = header.querySelector('h1');
      const deck = header.querySelector('.bt-editorial-deck');
      const byline = header.querySelector('.bt-editorial-byline');
      const cover = document.querySelector('.bt-editorial-cover');
      const editorialLayout = document.querySelector('.bt-editorial-layout');
      const discovery = document.querySelector('.bt-article-discovery');
      const authorSection = document.querySelector('.bt-article-byline-bottom');
      const authorAvatar = authorSection.querySelector('.bt-author-avatar');
      const toc = document.querySelector('.bt-editorial-toc');
      const activeTocLink = toc.querySelector('a[aria-current="location"]');
      const discoveryGrid = document.querySelector('.bt-article-discovery__grid');
      const relatedHeading = discovery.querySelector('.bt-article-section-heading h2');
      const categoryHeading = discovery.querySelector('.bt-article-category-side h3');
      const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; };
      return {
        breadcrumb: rect(breadcrumb),
        header: rect(header),
        title: rect(title),
        deck: rect(deck),
        byline: rect(byline),
        bylineItems: [...byline.querySelectorAll('.bt-editorial-meta-item')].map(item => ({ text: item.textContent.trim(), icon: getComputedStyle(item.querySelector('.bt-editorial-meta-icon')).color, iconWidth: rect(item.querySelector('svg')).width })),
        headerBorderBottom: getComputedStyle(header).borderBottomWidth,
        cover: rect(cover),
        editorialLayout: rect(editorialLayout),
        discovery: rect(discovery),
        authorSection: rect(authorSection),
        authorBackground: getComputedStyle(authorSection).backgroundColor,
        authorAvatar: rect(authorAvatar),
        authorAvatarIconDisplay: getComputedStyle(authorAvatar.querySelector('svg')).display,
        authorAvatarIconStroke: getComputedStyle(authorAvatar.querySelector('svg')).stroke,
        toc: rect(toc),
        tocBorderLeft: getComputedStyle(toc).borderLeftWidth,
        tocBorderTop: getComputedStyle(toc).borderTopWidth,
        tocBorderBottom: getComputedStyle(toc).borderBottomWidth,
        tocBackground: getComputedStyle(toc).backgroundColor,
        tocLinkFontSize: getComputedStyle(toc.querySelector('a')).fontSize,
        tocActiveBackground: activeTocLink ? getComputedStyle(activeTocLink).backgroundColor : 'missing',
        discoveryColumns: getComputedStyle(discoveryGrid).gridTemplateColumns,
        relatedColumn: rect(discovery.querySelector('.bt-article-related')),
        categoryColumn: rect(discovery.querySelector('.bt-article-category-side')),
        relatedHeadingFontSize: parseFloat(getComputedStyle(relatedHeading).fontSize),
        categoryHeadingFontSize: parseFloat(getComputedStyle(categoryHeading).fontSize),
        relatedStoryCount: discovery.querySelectorAll('.bt-article-related .bt-related-card').length,
        otherCategoryCount: discovery.querySelectorAll('.bt-category-mini-card').length,
        categorySide: rect(discovery.querySelector('.bt-article-category-side')),
        titleAlign: getComputedStyle(title).textAlign,
        coverRatio: getComputedStyle(cover.querySelector('img')).aspectRatio,
        viewportWidth: document.documentElement.clientWidth
      };
    });
    assert.ok(Math.abs(layout.breadcrumb.left - layout.header.left) <= 1, viewport.label + ': breadcrumb and title header must share left edge');
    assert.ok(Math.abs(layout.breadcrumb.width - layout.header.width) <= 1, viewport.label + ': breadcrumb and title header must share width');
    assert.ok(Math.abs(layout.header.left - layout.cover.left) <= 1, viewport.label + ': title header and cover must share left edge');
    assert.ok(Math.abs(layout.header.left - layout.editorialLayout.left) <= 1, viewport.label + ': title header and lower article content must share left edge');
    assert.ok(Math.abs(layout.header.width - layout.cover.width) <= 1, viewport.label + ': title header and cover must share width');
    assert.ok(layout.title.width <= layout.header.width + 1, viewport.label + ': H1 must fit inside aligned title header');
    assert.ok(layout.title.width >= layout.header.width * .9, viewport.label + ': H1 should use the balanced desktop/mobile text column');
    assert.ok(['left', 'start'].includes(layout.titleAlign), viewport.label + ': title must remain left aligned');
    assert.ok(layout.deck.width <= layout.header.width + 1, viewport.label + ': deck must remain inside the title header');
    assert.equal(layout.headerBorderBottom, '0px', viewport.label + ': remove divider below the editorial header');
    assert.equal(layout.bylineItems.length, 2, viewport.label + ': show publication date and author metadata');
    assert.ok(layout.byline.top >= layout.deck.bottom + 10, viewport.label + ': metadata must have breathing room below the deck');
    assert.ok(layout.cover.top >= layout.byline.bottom + 18, viewport.label + ': cover must have breathing room below metadata');
    assert.ok(layout.bylineItems.every(item => item.iconWidth >= 13 && item.iconWidth <= 15), viewport.label + ': metadata SVG icons must stay compact');
    assert.equal(layout.authorBackground, 'rgba(0, 0, 0, 0)', viewport.label + ': editorial byline before discovery must have no background band');
    assert.ok(layout.authorAvatar.width >= 35 && layout.authorAvatar.height >= 35, viewport.label + ': editorial team avatar must be visible');
    assert.equal(layout.authorAvatarIconDisplay, 'block', viewport.label + ': editorial team avatar icon must be displayed');
    assert.notEqual(layout.authorAvatarIconStroke, 'none', viewport.label + ': editorial team avatar icon must retain its stroke');
    assert.ok(layout.discovery.top >= layout.authorSection.bottom, viewport.label + ': discovery must follow the editorial byline without overlap');
    assert.equal(layout.relatedStoryCount, 4, viewport.label + ': show four same-category story rows');
    assert.ok(layout.toc.height > 0, viewport.label + ': table of contents must remain visible');
    assert.notEqual(layout.tocActiveBackground, 'missing', viewport.label + ': one table-of-contents item must be active');
    assert.notEqual(layout.tocActiveBackground, 'rgba(0, 0, 0, 0)', viewport.label + ': active table-of-contents item must retain its soft highlight');
    assert.equal(layout.tocBackground, 'rgba(0, 0, 0, 0)', viewport.label + ': table of contents must keep its transparent surface');
    assert.equal(layout.otherCategoryCount, 2, viewport.label + ': show two compact links to other categories');
    assert.ok(Math.abs(layout.discovery.left - layout.editorialLayout.left) <= 1, viewport.label + ': related-story section must align with the article/TOC left edge');
    assert.ok(Math.abs(layout.discovery.width - layout.editorialLayout.width) <= 1, viewport.label + ': related-story section must match the article layout width');
    if (viewport.label === 'desktop') {
      assert.equal(layout.tocBorderLeft, '2px', 'desktop: table of contents must retain its sage left accent');
      assert.equal(layout.tocBorderTop, '0px', 'desktop: table of contents must not gain a top border');
      assert.equal(layout.discoveryColumns.split(' ').length, 2, 'desktop: discovery must use two columns');
      assert.ok(Math.abs(layout.relatedColumn.width - layout.categoryColumn.width) <= 1, 'desktop: discovery left and right columns must each use 50% of available grid space');
      assert.ok(layout.relatedHeadingFontSize >= 22, 'desktop: related-story heading must be prominent');
      assert.ok(layout.categoryHeadingFontSize >= 18, 'desktop: other-category heading must be prominent');
      assert.ok(layout.categorySide.left > layout.discovery.left, 'desktop: other categories must sit in the right column');
    } else {
      assert.equal(layout.tocBorderLeft, '0px', 'mobile: table of contents must not use the desktop left accent');
      assert.equal(layout.tocBorderTop, '1px', 'mobile: table of contents must retain its top divider');
      assert.equal(layout.tocBorderBottom, '1px', 'mobile: table of contents must retain its bottom divider');
      assert.equal(layout.discoveryColumns.split(' ').length, 1, 'mobile: discovery columns must stack');
      assert.ok(layout.relatedHeadingFontSize >= 19, 'mobile: related-story heading remains readable');
      assert.ok(layout.categoryHeadingFontSize >= 16, 'mobile: other-category heading remains readable');
      assert.ok(layout.categorySide.top > layout.discovery.top, 'mobile: other categories must stack below same-category stories');
    }
    console.log('PASS Pantai Kuta article ' + viewport.label + ' title/cover alignment: ' + JSON.stringify(layout));
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
