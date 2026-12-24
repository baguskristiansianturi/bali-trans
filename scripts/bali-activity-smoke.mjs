import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [
    { name: 'desktop', width: 1440, height: 1000 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'mobile-360', width: 360, height: 800 }
  ]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto(pathToFileURL(resolve('bali-activity/index.html')).href, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header');
    await page.waitForSelector('.bt-site-footer');
    await page.waitForSelector('#baHeroTitle');
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      shortcuts: document.querySelectorAll('.ba-shortcut').length,
      popularCards: document.querySelectorAll('.ba-activity-card').length,
      categoryCards: document.querySelectorAll('.ba-category-card').length,
      header: !!document.querySelector('.bt-site-header'),
      footer: !!document.querySelector('.bt-site-footer'),
      cardDisplay: getComputedStyle(document.querySelector('.ba-activity-card')).display,
      activityColumns: getComputedStyle(document.querySelector('.ba-activity-grid')).gridTemplateColumns
    }));
    if (metrics.scrollWidth > metrics.width + 1) throw new Error(viewport.name + ' horizontal overflow: ' + JSON.stringify(metrics));
    if (metrics.shortcuts !== 8 || metrics.popularCards !== 4 || metrics.categoryCards !== 8) throw new Error(viewport.name + ' catalogue sections incomplete: ' + JSON.stringify(metrics));
    if (!metrics.header || !metrics.footer) throw new Error(viewport.name + ' missing shared Global Shell');
    if (viewport.width <= 600 && metrics.cardDisplay !== 'block') throw new Error(viewport.name + ' cards are not stacked like the approved mobile mockup');
    if (viewport.width > 900 && metrics.activityColumns.split(' ').length !== 4) throw new Error(viewport.name + ' popular cards are not four columns');
    await page.locator('#baSearchInput').fill('rafting');
    await page.locator('#baSearchForm button').click();
    const visibleAfterSearch = await page.locator('.ba-activity-card:visible').count();
    if (visibleAfterSearch !== 1) throw new Error(viewport.name + ' search filter expected 1 rafting result, got ' + visibleAfterSearch);
    await page.locator('#baSearchInput').fill('');
    await page.locator('a.ba-category-card[data-category~="water-sport"]').click();
    const visibleAfterCategory = await page.locator('.ba-activity-card:visible').count();
    if (visibleAfterCategory !== 1) throw new Error(viewport.name + ' category filter expected 1 water sport result, got ' + visibleAfterCategory);
    console.log('PASS Bali Activity ' + viewport.name + ': shared header/footer, mockup sections, responsive layout, no overflow, search and category filters');
    await page.close();
  }
} finally {
  await browser.close();
}
