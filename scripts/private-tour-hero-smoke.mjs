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
await new Promise(resolve => server.listen(4174, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
try {
  await page.goto('http://127.0.0.1:4174/private-tour-bali.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.pt-hero-content');
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(80);
    const audit = await page.evaluate(() => {
      const shell = document.querySelector('.pt-hero-inner');
      const content = document.querySelector('.pt-hero-content');
      return {
        documentWidth: document.documentElement.scrollWidth,
        contentRatio: content.getBoundingClientRect().width / shell.getBoundingClientRect().width,
        heading: document.querySelector('.pt-hero h1')?.textContent.trim(),
        searchForms: document.querySelectorAll('.pt-hero form, .pt-hero input[type="search"]').length,
        cta: document.querySelector('.pt-hero .pt-primary')?.getAttribute('href'),
        metaCount: document.querySelectorAll('.pt-hero-meta span').length,
        introText: document.querySelector('.pt-intro')?.innerText || '',
        sectionSpacing: [...document.querySelectorAll('.pt-section')].map(section => {
          const style = getComputedStyle(section);
          return { top: parseFloat(style.paddingTop), bottom: parseFloat(style.paddingBottom) };
        }),
        introTop: parseFloat(getComputedStyle(document.querySelector('.pt-intro')).paddingTop),
        finalTop: parseFloat(getComputedStyle(document.querySelector('.pt-final')).paddingTop),
        helpPanelTop: parseFloat(getComputedStyle(document.querySelector('.pt-process-cta')).marginTop),
        headingAlignments: [...document.querySelectorAll('.pt-heading, .pt-copy h2, .pt-final-panel h2')].map(node => getComputedStyle(node).textAlign)
      };
    });
    if (audit.documentWidth > width + 2) throw new Error('Horizontal overflow at ' + width + 'px: ' + JSON.stringify(audit));
    if (audit.searchForms !== 0) throw new Error('Private Tour hero must not contain the homepage search form');
    if (!audit.heading?.includes('Private Tour Bali dengan Supir Muslim Profesional')) throw new Error('Private Tour hero H1 mismatch');
    if (audit.cta !== '#private-tour-options' || audit.metaCount !== 3) throw new Error('Hero CTA or three service markers are missing');
    if (width > 760 && Math.abs(audit.contentRatio - .70) > .025) throw new Error('Desktop hero content must use 70% of the homepage shell: ' + JSON.stringify(audit));
    if (width <= 760 && Math.abs(audit.contentRatio - 1) > .025) throw new Error('Mobile hero content must use 100% of the homepage shell: ' + JSON.stringify(audit));
    if (!audit.introText.includes('sewa mobil dengan supir') || !audit.introText.includes('Full Day Tour') || !audit.introText.includes('paket wisata')) throw new Error('Intro must explain the three Private Tour service choices');
    if (audit.sectionSpacing.some(item => item.top !== 30 || item.bottom !== 30) || audit.introTop !== 60 || audit.finalTop !== 30 || audit.helpPanelTop !== 60) throw new Error('Private Tour sections must maintain 60px content-to-content spacing, including the first and final sections: ' + JSON.stringify(audit));
    if (audit.headingAlignments.some(alignment => alignment !== 'left')) throw new Error('All Private Tour section headings must be left-aligned: ' + JSON.stringify(audit.headingAlignments));
    console.log('PASS private-tour hero ' + width + 'px — content ratio ' + audit.contentRatio.toFixed(3) + ', no search form, three service markers, 60px section rhythm, left-aligned headings');
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
