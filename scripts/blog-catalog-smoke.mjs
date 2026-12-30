import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prefix = '/bali-trans';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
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
await new Promise(resolve => server.listen(4177, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [{ width: 1280, height: 900, label: 'desktop' }, { width: 390, height: 844, label: 'mobile' }]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto('http://127.0.0.1:4177' + prefix + '/blog/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#btBlogHome');
    assert.equal(await page.locator('.latest-card:visible').count(), 7, viewport.label + ': all seven rendered stories should be visible initially');
    assert.equal(await page.locator('#loadMore').count(), 0, viewport.label + ': fake load-more control must be removed');
    await page.locator('[data-filter="inspirasi"]').click();
    assert.equal(await page.locator('.latest-card:visible').count(), 1, viewport.label + ': category filter should show one inspiration story');
    await page.locator('#blogQuery').fill('Pantai Kuta');
    assert.equal(await page.locator('.latest-card:visible').count(), 0, viewport.label + ': search and category filters should combine');
    assert.equal(await page.locator('#blogEmpty').isVisible(), true, viewport.label + ': empty state should appear when no card matches');
    await page.locator('[data-filter="cerita"]').click();
    assert.equal(await page.locator('.latest-card:visible').count(), 1, viewport.label + ': changing category should preserve the search query');
    await page.locator('#blogQuery').fill('');
    assert.equal(await page.locator('.latest-card:visible').count(), 4, viewport.label + ': clearing search should restore all stories in the selected category');
    assert.equal(await page.locator('#blogEmpty').isVisible(), false, viewport.label + ': empty state should disappear when matches return');
    const track = page.locator('#editorTrack');
    const trackMetrics = await track.evaluate(el => ({ before: el.scrollLeft, clientWidth: el.clientWidth, scrollWidth: el.scrollWidth }));
    await page.locator('[data-scroll="editorTrack"][data-direction="1"]').click();
    await page.waitForTimeout(180);
    const after = await track.evaluate(el => el.scrollLeft);
    if (viewport.label === 'mobile') {
      assert.ok(trackMetrics.scrollWidth > trackMetrics.clientWidth, 'mobile: editor track should overflow horizontally');
      assert.ok(after > trackMetrics.before, 'mobile: carousel next control should move the overflowing track');
    } else {
      assert.ok(trackMetrics.scrollWidth <= trackMetrics.clientWidth + 1, 'desktop: three editor cards should fit without horizontal scrolling');
    }
    const widths = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    assert.ok(widths.content <= widths.viewport + 1, viewport.label + ': catalog must not create horizontal page overflow');
    console.log('PASS blog catalog ' + viewport.label + ': filters, search, empty state, carousel, and no fake pagination');
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
