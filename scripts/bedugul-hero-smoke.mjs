import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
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
await new Promise(resolve => server.listen(4175, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
try {
  await page.goto('http://127.0.0.1:4175/bedugul-tour.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bedugul-hero-bg');
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(80);
    const audit = await page.evaluate(() => {
      const hero = document.querySelector('.bedugul-hero');
      const shell = document.querySelector('.bt-hero-copy');
      const content = document.querySelector('.dolphin-hero-content');
      const bg = document.querySelector('.bedugul-hero-bg');
      const shellWidth = shell.getBoundingClientRect().width;
      return {
        viewport: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        heroMinHeight: parseFloat(getComputedStyle(hero).minHeight),
        heroWidth: hero.getBoundingClientRect().width,
        mainWidth: document.querySelector('.bedugul-landing-page').getBoundingClientRect().width,
        mainPaddingLeft: getComputedStyle(document.querySelector('.bedugul-landing-page')).paddingLeft,
        shellMarginLeft: getComputedStyle(shell).marginLeft,
        shellMarginRight: getComputedStyle(shell).marginRight,
        shellCssWidth: getComputedStyle(shell).width,
        shellGutter: getComputedStyle(document.documentElement).getPropertyValue('--bt-shell-gutter').trim(),
        shellLeft: shell.getBoundingClientRect().left,
        shellWidth: shell.getBoundingClientRect().width,
        shellPaddingTop: parseFloat(getComputedStyle(shell).paddingTop),
        shellPaddingBottom: parseFloat(getComputedStyle(shell).paddingBottom),
        label: document.querySelector(".dolphin-hero-content .dolphin-eyebrow")?.textContent.trim(),
        breadcrumbCount: document.querySelectorAll(".dolphin-hero .dolphin-breadcrumb a, .dolphin-hero .dolphin-breadcrumb [aria-current]").length,
        subtitleCount: document.querySelectorAll(".dolphin-hero-subtitle, .dolphin-hero-facts").length,
        contentRatio: content.getBoundingClientRect().width / shellWidth,
        heading: document.querySelector('#bedugul-title')?.textContent.trim(),
        image: bg?.getAttribute('src'),
        imageFit: getComputedStyle(bg).objectFit,
        credit: document.querySelector('.bedugul-hero-photo-credit')?.textContent.trim(),
        bookingText: document.querySelector('.bedugul-booking-cta')?.innerText.trim(),
        bookingHref: document.querySelector('.bedugul-booking-cta')?.getAttribute('href'),
        itineraryText: document.querySelector('.bedugul-itinerary-cta')?.innerText.trim(),
        itineraryHref: document.querySelector('.bedugul-itinerary-cta')?.getAttribute('href'),
        buttonCount: document.querySelectorAll('.bedugul-hero-actions .dolphin-primary-cta').length
      };
    });
    if (audit.documentWidth > width + 2) throw new Error('Horizontal overflow at ' + width + 'px: ' + JSON.stringify(audit));
    if (!audit.heading?.includes('Bedugul Tour Bali')) throw new Error('Bedugul hero heading missing');
    if (!audit.label?.includes("NORMAL TRIP") || audit.breadcrumbCount !== 3 || audit.subtitleCount !== 0) throw new Error("Hero must retain only the requested label, breadcrumb, title, description and CTAs: " + JSON.stringify(audit));
    if (!audit.image?.includes('images.pexels.com') || audit.imageFit !== 'cover') throw new Error('Relevant Bedugul background image missing or not covering the hero');
    if (!audit.credit?.includes('Lucas Tran / Pexels')) throw new Error('Photo credit missing');
    if (audit.buttonCount !== 2 || audit.bookingText !== 'Booking sekarang' || audit.itineraryText !== 'Tambahkan ke itinerary') throw new Error('Existing Bedugul hero buttons must remain unchanged');
    if (!audit.bookingHref?.startsWith('https://wa.me/') || audit.itineraryHref !== '#bedugul-itinerary-title') throw new Error('Existing Bedugul hero button destinations changed');
    if (width > 760 && Math.abs(audit.contentRatio - .70) > .035) throw new Error('Desktop hero content must follow the 70% master shell: ' + JSON.stringify(audit));
    if (width <= 760 && Math.abs(audit.contentRatio - 1) > .035) throw new Error('Mobile hero content must use the full master shell: ' + JSON.stringify(audit));
    if (audit.heroMinHeight !== (width <= 760 ? 350 : 315)) throw new Error('Hero minimum height does not match the master dimensions: ' + JSON.stringify(audit));
    if (audit.shellPaddingTop !== (width <= 760 ? 65 : 70) || audit.shellPaddingBottom !== (width <= 760 ? 20 : 69)) throw new Error('Hero vertical spacing does not match homepage master: ' + JSON.stringify(audit));
    if (Math.abs(audit.shellLeft - (width - audit.shellWidth) / 2) > 1) throw new Error('Hero content shell must be centered on the homepage master grid: ' + JSON.stringify(audit));
    console.log('PASS Bedugul hero ' + width + 'px — homepage shell geometry, master sizing, image, attribution, both original CTAs and no overflow');
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
