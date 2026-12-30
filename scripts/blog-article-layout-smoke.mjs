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
      const cover = document.querySelector('.bt-editorial-cover');
      const editorialLayout = document.querySelector('.bt-editorial-layout');
      const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, width: r.width, right: r.right }; };
      return {
        breadcrumb: rect(breadcrumb),
        header: rect(header),
        title: rect(title),
        deck: rect(deck),
        cover: rect(cover),
        editorialLayout: rect(editorialLayout),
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
    console.log('PASS Pantai Kuta article ' + viewport.label + ' title/cover alignment: ' + JSON.stringify(layout));
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
