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
await new Promise(resolve => server.listen(4176, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
const routes = [
  { path:'/index.html?page=help', title:'Ada yang bisa kami bantu?' },
  { path:'/index.html?page=contact', title:'Kami siap membantu rencana perjalanan Anda.' },
  { path:'/member/', title:'Satu akun untuk perjalanan Anda.' },
  { path:'/index.html?page=order-confirmation', title:'Konfirmasi Pesanan' },
  { path:'/index.html?page=terms', title:'Syarat dan Ketentuan' },
  { path:'/index.html?page=privacy', title:'Kebijakan Privasi' }
];
try {
  for (const width of [360, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('https://baguskristiansianturi.github.io/bali-trans/assets/**', async route => {
      const url = new URL(route.request().url());
      const localPath = url.pathname.replace('/bali-trans/', '/');
      const file = path.resolve(root, '.' + localPath);
      await route.fulfill({ status: 200, contentType: mime[path.extname(file)] || 'application/octet-stream', body: await readFile(file) });
    });
    for (const route of routes) {
      await page.goto('http://127.0.0.1:4176' + route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.bt-site-header', { timeout: 20000 });
      await page.waitForSelector('.bt-customer-hero', { timeout: 20000 });
      await page.waitForSelector('.bt-site-footer', { timeout: 20000 });
      const audit = await page.evaluate(() => {
        const one = selector => document.querySelector(selector);
        const rect = el => { const r=el.getBoundingClientRect(); return {left:r.left,right:r.right,width:r.width}; };
        const header=one('.bt-site-header'), headerShell=one('.bt-site-header .bt-brand');
        const hero=one('.bt-customer-hero'), content=hero.querySelector('.bt-hero-content');
        const footerShell=one('.bt-site-footer .bt-footer-inner');
        return {
          headers:document.querySelectorAll('.bt-site-header').length,
          footers:document.querySelectorAll('.bt-site-footer').length,
          heroCount:document.querySelectorAll('.bt-customer-hero').length,
          headerShell:rect(headerShell), content:rect(content), footerShell:rect(footerShell), hero:rect(hero),
          contentMinHeight:getComputedStyle(content).minHeight,
          bodyWidth:document.body.scrollWidth,
          viewportWidth:document.documentElement.clientWidth,
          heading:hero.querySelector('h1')?.textContent.trim(),
          hasBreadcrumb:!!hero.querySelector('.bt-customer-breadcrumb'),
          hamburger:!!document.querySelector('#mobileMenuButton')
        };
      });
      assert.equal(audit.headers,1,route.path+' must have exactly one shared navbar');
      assert.equal(audit.footers,1,route.path+' must have exactly one shared footer');
      assert.equal(audit.heroCount,1,route.path+' must have exactly one customer-service master hero');
      assert.ok(audit.hasBreadcrumb,route.path+' must have a breadcrumb');
      assert.equal(audit.heading,route.title,route.path+' must render its expected hero heading');
      assert.ok(Math.abs(audit.content.left-audit.headerShell.left)<=1,route.path+' hero content left edge must align with navbar container at '+width+'px: '+JSON.stringify(audit));
      if (route.path !== '/member/') assert.ok(Math.abs(audit.content.left-audit.footerShell.left)<=1,route.path+' hero content left edge must align with footer container at '+width+'px: '+JSON.stringify(audit));
      assert.ok(Math.abs(audit.hero.left)<=1 && Math.abs(audit.hero.right-width)<=1,route.path+' hero background must span viewport at '+width+'px');
      assert.ok(audit.bodyWidth<=audit.viewportWidth+1,route.path+' must not overflow horizontally at '+width+'px');
      assert.equal(audit.contentMinHeight,'0px',route.path+' hero height must follow content instead of a fixed minimum at '+width+'px');
      assert.equal(audit.hamburger,true,route.path+' must expose the shared responsive navigation');
      console.log('PASS '+route.path+' '+width+'px '+JSON.stringify({heading:audit.heading,heroWidth:audit.hero.width,contentWidth:audit.content.width}));
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
