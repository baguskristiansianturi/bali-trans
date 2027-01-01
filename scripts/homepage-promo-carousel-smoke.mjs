import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prefix = '/bali-trans';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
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
  for (const viewport of [{ width: 390, height: 844, label: 'mobile' }, { width: 1280, height: 900, label: 'desktop' }]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    page.on('pageerror', error => { throw error; });
    await page.route(url => url.href.startsWith('https://bali-trans-api-production.up.railway.app/api/v1/catalog/products?'), route => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': 'http://127.0.0.1:4176' }, body: JSON.stringify({ items: [], total: 0 }) }));
    await page.goto('http://127.0.0.1:4176' + prefix + '/', { waitUntil: 'domcontentloaded' });
    const rail = page.locator('#bt-special-offers [data-promo-carousel="1"]');
    await rail.locator('.bt-promo-card').nth(3).waitFor({ state: 'attached', timeout: 15000 });
    const dimensions = await rail.evaluate(el => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth, cardCount: el.querySelectorAll('.bt-promo-card').length }));
    assert.equal(dimensions.cardCount, 4, viewport.label + ': all four existing promo cards must remain present');
    assert.ok(dimensions.scrollWidth > dimensions.clientWidth + 4, viewport.label + ': promo rail must have horizontal overflow to scroll');

    await page.waitForTimeout(3600);
    const diagnostic = await rail.evaluate(el => ({ scrollLeft: el.scrollLeft, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, ready: el.dataset.promoAutoplayReady || null, hover: el.matches(':hover'), hidden: document.hidden, activeElement: document.activeElement?.tagName + (document.activeElement?.id ? '#' + document.activeElement.id : ''), cardWidth: el.querySelector('.bt-promo-card')?.getBoundingClientRect().width, gap: getComputedStyle(el).gap }));
    console.log('PROMO AUTOPLAY DIAGNOSTIC ' + viewport.label + ' ' + JSON.stringify(diagnostic));
    const firstMove = diagnostic.scrollLeft;
    assert.ok(firstMove > 8, viewport.label + ': promo carousel must advance automatically after 3 seconds (diagnostic=' + JSON.stringify(diagnostic) + ')');

    await rail.hover();
    await page.waitForTimeout(500);
    const pausedAt = await rail.evaluate(el => el.scrollLeft);
    await page.waitForTimeout(3300);
    const whileHovered = await rail.evaluate(el => el.scrollLeft);
    assert.ok(Math.abs(whileHovered - pausedAt) < 2, viewport.label + ': autoplay must pause while the pointer hovers over promo cards');

    await page.mouse.move(10, 10);
    await page.waitForTimeout(5600);
    const afterResume = await rail.evaluate(el => el.scrollLeft);
    assert.ok(Math.abs(afterResume - whileHovered) > 8, viewport.label + ': autoplay must resume gently after pointer leaves the promo rail');

    const firstLink = rail.locator('.bt-promo-link').first();
    await firstLink.focus();
    await page.waitForTimeout(1000);
    const focusDiagnostic = await rail.evaluate(el => ({ scrollLeft: el.scrollLeft, activeInsideRail: el.contains(document.activeElement), activeElement: document.activeElement?.tagName, ready: el.dataset.promoAutoplayReady }));
    console.log('PROMO FOCUS DIAGNOSTIC ' + viewport.label + ' ' + JSON.stringify(focusDiagnostic));
    const focusedAt = focusDiagnostic.scrollLeft;
    await page.waitForTimeout(3300);
    const whileFocused = await rail.evaluate(el => el.scrollLeft);
    assert.ok(focusDiagnostic.activeInsideRail && Math.abs(whileFocused - focusedAt) < 2, viewport.label + ': autoplay must pause while a promo link has keyboard focus (diagnostic=' + JSON.stringify(focusDiagnostic) + ', after=' + whileFocused + ')');

    await firstLink.evaluate(el => el.blur());
    await page.waitForTimeout(5600);
    const afterFocusResume = await rail.evaluate(el => el.scrollLeft);
    assert.ok(Math.abs(afterFocusResume - whileFocused) > 8, viewport.label + ': autoplay must resume after keyboard focus leaves the promo rail');

    console.log('PASS homepage promo carousel ' + viewport.label + ': auto-advance, hover pause/resume, and focus pause/resume (' + JSON.stringify(dimensions) + ')');
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
