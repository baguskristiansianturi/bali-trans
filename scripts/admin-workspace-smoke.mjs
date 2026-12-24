import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml', '.webmanifest':'application/manifest+json' };
const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url || '/', 'http://127.0.0.1').pathname;
    let file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : decodeURIComponent(pathname)));
    if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise(resolve => server.listen(4174, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 360, height: 820 }, acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4174/admin/', { waitUntil: 'domcontentloaded' });
  await page.locator('.side-link[data-view="packages"]').click();
  await page.waitForFunction(() => document.querySelector('#packageList')?.textContent.includes('Bedugul Tour Bali'));
  const initial = await page.evaluate(() => ({
    cards: document.querySelectorAll('#packageList .package-item').length,
    width: document.documentElement.scrollWidth,
    viewport: window.innerWidth
  }));
  if (initial.cards !== 1) throw new Error('Fresh admin workspace must seed exactly one Bedugul package: ' + JSON.stringify(initial));
  if (initial.width > initial.viewport + 2) throw new Error('Admin package list overflows at 360px: ' + JSON.stringify(initial));

  await page.locator('#packageList [data-edit="bedugul-bali-tour"]').click();
  if (!(await page.locator('#editorTitle').innerText()).includes('Edit')) throw new Error('Edit action did not open the package editor');
  if (await page.locator('#name').inputValue() !== 'Bedugul Tour Bali') throw new Error('Bedugul name was not loaded into the editor');
  if (await page.locator('#priceRows [data-k="amount"]').count() !== 2) throw new Error('Both Bedugul price options must load');
  if (await page.locator('#itineraryRows .repeat-row').count() !== 5) throw new Error('All five estimated itinerary stops must load');

  await page.locator('#name').fill('Bedugul Tour Bali - Uji Edit');
  await page.locator('#summary').fill('Ringkasan hasil uji edit dashboard.');
  await page.locator('#priceRows .repeat-row').nth(0).locator('[data-k="amount"]').fill('710000');
  await page.locator('#priceRows .repeat-row').nth(0).locator('[data-k="included"]').fill('Transportasi pribadi\nSupir profesional');
  const editorLayout = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  if (editorLayout.width > editorLayout.viewport + 2) throw new Error('Admin editor overflows at 360px: ' + JSON.stringify(editorLayout));

  await page.locator('#packageForm button[type="submit"]').click();
  await page.waitForFunction(() => document.querySelector('#packageList')?.textContent.includes('Bedugul Tour Bali - Uji Edit'));
  const saved = await page.evaluate(() => {
    const records = JSON.parse(localStorage.getItem('baliTransCmsWorkspace.v1') || '[]');
    const item = records.find(x => x.id === 'bedugul-bali-tour');
    return { count: records.length, name: item?.name, amount: item?.prices?.[0]?.amount, included: item?.prices?.[0]?.included, summary: item?.summary };
  });
  if (saved.count !== 1 || saved.name !== 'Bedugul Tour Bali - Uji Edit' || saved.amount !== '710000' || !Array.isArray(saved.included) || saved.included.join('|') !== 'Transportasi pribadi|Supir profesional') {
    throw new Error('Saved Bedugul record is incomplete or has invalid field types: ' + JSON.stringify(saved));
  }

  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.side-link[data-view="packages"]').click();
  await page.waitForFunction(() => document.querySelector('#packageList')?.textContent.includes('Bedugul Tour Bali - Uji Edit'));
  await page.locator('#packageList [data-edit="bedugul-bali-tour"]').click();
  if (await page.locator('#name').inputValue() !== 'Bedugul Tour Bali - Uji Edit') throw new Error('Edited name did not survive refresh');
  if (await page.locator('#priceRows .repeat-row').nth(0).locator('[data-k="included"]').inputValue() !== 'Transportasi pribadi\nSupir profesional') throw new Error('Edited price inclusions did not survive refresh');

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportTop').click();
  const download = await downloadPromise;
  if (!download.suggestedFilename().startsWith('bali-trans-cms-backup-')) throw new Error('Backup export filename is unexpected');
  if (errors.length) throw new Error('Browser JavaScript errors: ' + errors.join(' | '));
  console.log('PASS Admin Bedugul edit flow: seed once, load all fields, edit, save, preserve array schema, refresh, reopen, export backup; 360px mobile layout');
  await context.close();

  for (const width of [390, 430]) {
    const mobile = await browser.newPage({ viewport: { width, height: 820 } });
    await mobile.goto('http://127.0.0.1:4174/admin/', { waitUntil: 'domcontentloaded' });
    await mobile.locator('.side-link[data-view="packages"]').click();
    await mobile.waitForSelector('#packageList .package-item');
    const layout = await mobile.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    if (layout.width > layout.viewport + 2) throw new Error('Admin workspace horizontal overflow at ' + width + 'px: ' + JSON.stringify(layout));
    await mobile.close();
  }
  console.log('PASS Admin workspace responsive width audit at 390px and 430px');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
