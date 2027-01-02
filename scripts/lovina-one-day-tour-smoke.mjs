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
    await page.goto('http://127.0.0.1:4178/bali-lovina-tour.html', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header', { timeout: 20000 });
    await page.waitForSelector('.bt-site-footer', { timeout: 20000 });
    const result = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      sections: document.querySelectorAll('main.one-day-tour-page > section[data-template-section]').length,
      destinations: [...document.querySelectorAll('[data-template-section="featured-destinations"] .tour-recommendation-card strong')].map(n => n.textContent.trim()),
      related: [...document.querySelectorAll('[data-template-section="related-one-day-tours"] .tour-recommendation-card strong')].map(n => n.textContent.trim()),
      times: [...document.querySelectorAll('[data-template-section="tour-itinerary"] .tour-timeline-time')].map(n => n.textContent.trim()),
      title: document.querySelector('#tour-title')?.textContent.trim(),
      faq: document.querySelectorAll('[data-template-section="why-choose-this-tour"] .tour-faq-panel details').length,
      packages: document.querySelectorAll('[data-template-section="tour-packages"] .tour-package-card').length,
      css: [...document.styleSheets].some(sheet => sheet.href?.includes('/assets/css/pages/one-day-tour.css')),
      sharedInteractions: [...document.scripts].some(script => script.src.includes('one-day-tour-interactions.js')),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    }));
    assert.equal(result.sections, 11);
    assert.equal(result.title, 'Lovina & North Bali Discovery');
    assert.deepEqual(result.destinations, ['Pantai Lovina','Air Terjun Banyumala','Wanagiri Hidden Hills','Handara Gate','Ulun Danu Beratan Temple']);
    assert.deepEqual(result.related, ['Bedugul Tour','Bali Day Tours','Bali Private Day Tour']);
    assert.deepEqual(result.times, ['05.30','09.00','10.30','13.00','14.30','16.00']);
    assert.equal(result.faq, 6);
    assert.equal(result.packages, 2);
    assert.equal(result.css, true);
    assert.equal(result.sharedInteractions, true);
    assert.equal(result.overflow, false);
    console.log('PASS Lovina responsive smoke ' + JSON.stringify(result));
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
