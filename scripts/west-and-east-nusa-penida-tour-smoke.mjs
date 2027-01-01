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
await new Promise(resolve => server.listen(4178, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://127.0.0.1:4178/west-and-east-nusa-penida-tour.html', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header', { timeout: 20000 });
    await page.waitForSelector('.bt-site-footer', { timeout: 20000 });
    const result = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      sections: document.querySelectorAll('main.one-day-tour-page > section[data-template-section]').length + document.querySelectorAll('main.one-day-tour-page > section [data-template-section="frequently-asked-questions"]').length,
      destinations: [...document.querySelectorAll('[data-template-section="featured-destinations"] .tour-recommendation-card strong')].map(n => n.textContent.trim()),
      related: [...document.querySelectorAll('[data-template-section="related-one-day-tours"] .tour-recommendation-card strong')].map(n => n.textContent.trim()),
      times: [...document.querySelectorAll('[data-template-section="tour-itinerary"] .tour-timeline-time')].map(n => n.textContent.trim()),
      title: document.querySelector('#tour-title')?.textContent.trim(),
      faq: document.querySelectorAll('[data-template-section="frequently-asked-questions"] details').length,
      packages: document.querySelectorAll('[data-template-section="tour-packages"] .tour-package-card').length,
      reviewDemoCards: document.querySelectorAll('[data-review-demo]').length,
      reviewPreviewNotes: document.querySelectorAll('.tour-review-preview-note').length,
      requestedDestinationsPresent: ['Diamond Beach','Kelingking Beach','Angel Billabong','Broken Beach'].every(name => document.querySelector('[data-template-section="tour-itinerary"]')?.textContent.includes(name)),
      robots: document.querySelector('meta[name="robots"]')?.content,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    }));
    assert.equal(result.sections, 12, 'All One Day Tour master sections must be present');
    assert.equal(result.title, 'West and East Nusa Penida Tour');
    assert.deepEqual(result.destinations, ['Diamond Beach','Kelingking Beach','Angel Billabong','Broken Beach']);
    assert.deepEqual(result.related, ['East Nusa Penida Tour','West Nusa Penida Tour','West and South Nusa Penida Tour','Snorkeling and Nusa Penida Tour']);
    assert.deepEqual(result.times, ['06.00','07.30','08.30','09.30','11.00','12.30','14.00','14.30','16.30','17.30','18.30']);
    assert.equal(result.faq, 6);
    assert.equal(result.packages, 2);
    assert.equal(result.reviewDemoCards, 0, 'Do not display fabricated customer reviews');
    assert.equal(result.reviewPreviewNotes, 0, 'Do not expose internal preview notes');
    assert.equal(result.requestedDestinationsPresent, true);
    assert.equal(result.robots, 'index,follow,max-image-preview:large');
    assert.equal(result.overflow, false, 'Page must not overflow horizontally');
    console.log('PASS West and East Nusa Penida responsive smoke ' + JSON.stringify(result));
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
