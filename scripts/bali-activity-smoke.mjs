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
    if (viewport.width <= 600 && metrics.cardDisplay !== 'grid') throw new Error(viewport.name + ' activity cards should use the compact horizontal mobile layout');
    if (viewport.width <= 600 && metrics.activityColumns.split(' ').length !== 1) throw new Error(viewport.name + ' activity cards should be one horizontal card per row');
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

  const detailPages = [
    'watersport-banana-boat.html',
    'watersport-flyboard-tanjung-benoa.html',
    'watersport-flying-fish-tanjung-benoa.html',
    'watersport-glass-bottom-boat-pulau-penyu.html',
    'watersport-jet-ski.html',
    'watersport-paket-2-aktivitas.html',
    'watersport-paket-3-aktivitas.html',
    'watersport-paket-watersport-wisata-laut.html',
    'watersport-parasailing.html',
    'watersport-rolling-donut-tanjung-benoa.html',
    'watersport-scuba-diving-tanjung-benoa.html',
    'watersport-sea-walker-tanjung-benoa.html',
    'watersport-snorkeling-tanjung-benoa.html',
    'watersport-wakeboard-tanjung-benoa.html'
  ];
  for (const viewport of [
    { name: 'desktop', width: 1440, height: 1000 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'mobile-360', width: 360, height: 800 }
  ]) {
    for (const file of detailPages) {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
      await page.goto(pathToFileURL(resolve(file)).href, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.bt-site-header');
      await page.waitForSelector('.bt-site-footer');
      const metrics = await page.evaluate(() => {
        const content = document.querySelector('.content');
        const hero = document.querySelector('.hero');
        return {
          width: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          header: !!document.querySelector('.bt-site-header'),
          footer: !!document.querySelector('.bt-site-footer'),
          sharedTemplate: [...document.querySelectorAll('link[rel="stylesheet"]')].some(link => link.getAttribute('href') === './assets/css/watersport-detail.css'),
          contentColumns: content ? getComputedStyle(content).gridTemplateColumns : '',
          heroBackground: hero ? getComputedStyle(hero).backgroundImage : ''
        };
      });
      if (metrics.scrollWidth > metrics.width + 1) throw new Error(file + ' ' + viewport.name + ' horizontal overflow: ' + JSON.stringify(metrics));
      if (!metrics.header || !metrics.footer || !metrics.sharedTemplate) throw new Error(file + ' missing shared shell or Banana Boat detail master: ' + JSON.stringify(metrics));
      if (!metrics.heroBackground || metrics.heroBackground === 'none') throw new Error(file + ' missing activity hero image');
      if (viewport.width <= 760 && metrics.contentColumns.split(' ').length !== 1) throw new Error(file + ' ' + viewport.name + ' detail content must stack to one column');
      if (viewport.width > 900 && metrics.contentColumns.split(' ').length !== 2) throw new Error(file + ' desktop detail must retain the two-column layout');
      await page.close();
    }
    console.log('PASS Watersport detail master ' + viewport.name + ': ' + detailPages.length + ' detail pages share Banana Boat layout, shared shell, and no horizontal overflow');
  }
} finally {
  await browser.close();
}
