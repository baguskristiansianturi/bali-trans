import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prefix = '/bali-trans';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  const relative = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname;
  let requested = path.resolve(root, '.' + (relative || '/'));
  if (!requested.startsWith(root)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  if (fs.existsSync(requested) && fs.statSync(requested).isDirectory()) requested = path.join(requested, 'index.html');
  if (!fs.existsSync(requested) || !fs.statSync(requested).isFile()) {
    res.writeHead(404).end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': mime[path.extname(requested).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(requested).pipe(res);
});

await new Promise(resolve => server.listen(4174, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  const cases = [
    { label: 'homepage', path: '/bali-trans/index.html' },
    { label: 'rental page with existing header', path: '/bali-trans/sewa-mobil-bali.html' },
    { label: 'One Day Tour', path: '/bali-trans/full-day-tour-bali.html' },
    { label: 'Bedugul Tour', path: '/bali-trans/bedugul-tour.html' },
    { label: 'blog catalog', path: '/bali-trans/blog/' },
    { label: 'blog article', path: '/bali-trans/blog/pantai-kuta-bali/' }
  ];

  for (const item of cases) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    await page.goto('http://127.0.0.1:4174' + item.path, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header[data-ready="true"]', { timeout: 15000 });
    await page.waitForSelector('.bt-site-footer', { timeout: 15000 });

    const structure = await page.evaluate(() => ({
      headers: document.querySelectorAll('.bt-site-header').length,
      footers: document.querySelectorAll('.bt-site-footer').length,
      footerBlogHref: document.querySelector('.bt-site-footer a[href*="/blog/"]')?.getAttribute('href') || ''
    }));
    assert.equal(structure.headers, 1, item.label + ': exactly one shared header');
    assert.equal(structure.footers, 1, item.label + ': exactly one shared footer');
    assert.ok(structure.footerBlogHref.includes('/blog/'), item.label + ': footer Blog link points to blog catalog');

    await page.locator('.bt-site-footer a').filter({ hasText: 'Blog Bali Trans' }).click();
    await page.waitForURL(url => url.pathname === '/bali-trans/blog/' || url.pathname === '/bali-trans/blog', { timeout: 10000 });
    assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), '/bali-trans/blog', item.label + ': Blog link navigates to blog catalog, not SPA homepage');
    assert.deepEqual(pageErrors, [], item.label + ': no uncaught page errors');

    console.log('PASS ' + item.label + ': one shared header/footer; Blog Bali Trans opens /blog/.');
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
