import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml' };
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url || '/', 'http://127.0.0.1').pathname;
    const target = path.resolve(root, '.' + decodeURIComponent(pathname));
    if (target !== root && !target.startsWith(root + path.sep)) throw new Error('Forbidden');
    let file = target;
    const info = await stat(file);
    if (info.isDirectory()) file = path.join(file, 'index.html');
    response.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
    response.end(await readFile(file));
  } catch { response.writeHead(404).end('Not found'); }
});
await new Promise(resolve => server.listen(4177, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://127.0.0.1:4177/nort-waterfall-and-bedugul-tour.html', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header', { timeout: 20000 });
    await page.waitForSelector('.bt-site-footer', { timeout: 20000 });
    const result = await page.evaluate(() => {
      const gridColumns = selector => {
        const node = document.querySelector(selector);
        return node ? getComputedStyle(node).gridTemplateColumns.split(' ').length : 0;
      };
      return {
        width: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        sections: document.querySelectorAll('main.one-day-tour-page > section[data-template-section]').length
          + document.querySelectorAll('main.one-day-tour-page > section [data-template-section="frequently-asked-questions"]').length,
        destinationCards: document.querySelectorAll('[data-template-section="featured-destinations"] .tour-recommendation-card').length,
        destinationNames: [...document.querySelectorAll('[data-template-section="featured-destinations"] .tour-recommendation-card strong')].map(node => node.textContent.trim()),
        relatedNames: [...document.querySelectorAll('[data-template-section="related-one-day-tours"] .tour-recommendation-card strong')].map(node => node.textContent.trim()),
        relatedTags: [...document.querySelectorAll('[data-template-section="related-one-day-tours"] .tour-recommendation-card')].map(node => node.tagName),
        relatedCards: document.querySelectorAll('[data-template-section="related-one-day-tours"] .tour-recommendation-card').length,
        itineraryStops: document.querySelectorAll('[data-template-section="tour-itinerary"] .tour-timeline-item').length,
        faqItems: document.querySelectorAll('[data-template-section="frequently-asked-questions"] details').length,
        packageCards: document.querySelectorAll('[data-template-section="tour-packages"] .tour-package-card').length,
        relatedColumns: gridColumns('[data-template-section="related-one-day-tours"] .tour-recommendation-row'),
        destinationColumns: gridColumns('[data-template-section="featured-destinations"] .tour-recommendation-row'),
        title: document.querySelector('#tour-title')?.textContent.trim(),
        pickupTime: [...document.querySelectorAll('.tour-timeline-time')].some(node => node.textContent.trim() === '06.00'),
        reviewCardsMarkedDemo: [...document.querySelectorAll('.tour-review-card')].every(node => node.dataset.reviewDemo === 'true'),
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        robots: document.querySelector('meta[name="robots"]')?.content
      };
    });
    assert.equal(result.sections, 12, 'All 12 One Day Tour master sections must be present');
    assert.equal(result.destinationCards, 5, 'Exactly five main destinations must be rendered');
    assert.deepEqual(result.destinationNames, ['Banyumala Twin Waterfall', 'Wanagiri Hidden Hills', 'Tamblingan Lake', 'Ulun Danu Beratan Temple', 'Banjar Hot Spring']);
    assert.deepEqual(result.relatedNames, ['Bedugul Tour', 'Bali Lovina Tour', 'Ubud & Bedugul Tour', 'Bedugul & Tanah Lot Tour', 'Bedugul & Jatiluwih Tour']);
    assert.deepEqual(result.relatedTags, ['A', 'A', 'A', 'DIV', 'A'], 'Only existing Bedugul-related detail pages should be linked');
    assert.equal(result.relatedCards, 5, 'Exactly five Bedugul-related tours must be rendered');
    assert.equal(result.itineraryStops, 7, 'Itinerary must include pickup, five destinations, and return');
    assert.equal(result.faqItems, 6, 'Six FAQs must be rendered');
    assert.equal(result.packageCards, 2, 'Both package cards must be rendered');
    assert.equal(result.title, 'North Waterfall & Bedugul Tour');
    assert.equal(result.pickupTime, true, 'Itinerary must start with the 06.00 hotel pickup');
    assert.equal(result.reviewCardsMarkedDemo, true, 'No demo review may appear as a real testimonial');
    assert.equal(result.horizontalOverflow, false, 'Page must not overflow horizontally');
    assert.equal(result.robots, 'index,follow,max-image-preview:large');
    const expectedRelatedColumns = width <= 700 ? 1 : width <= 900 ? 2 : 3;
    const expectedDestinationColumns = width <= 700 ? 1 : 3;
    assert.equal(result.relatedColumns, expectedRelatedColumns, 'Related tour cards must follow the master responsive grid');
    assert.equal(result.destinationColumns, expectedDestinationColumns, 'Destination cards must follow the master responsive grid');
    console.log('PASS North Waterfall and Bedugul responsive smoke ' + JSON.stringify({ viewport: width, ...result }));
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
