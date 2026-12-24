import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = await chromium.launch({ headless: true });
try {
  const viewports = [
    { name: 'mobile-320', width: 320, height: 740 },
    { name: 'mobile-360', width: 360, height: 800 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'desktop-1440', width: 1440, height: 1000 }
  ];

  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto(pathToFileURL(resolve('bali-activity/index.html')).href, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header');
    await page.waitForSelector('.bt-site-footer');
    await page.waitForSelector('#baHeroTitle');
    const metrics = await page.evaluate(() => {
      const card = document.querySelector('.ba-activity-card');
      const title = card?.querySelector('h3');
      const description = card?.querySelector('p');
      return {
        width: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        shortcuts: document.querySelectorAll('.ba-shortcut').length,
        popularCards: document.querySelectorAll('.ba-activity-card').length,
        categoryCards: document.querySelectorAll('.ba-category-card').length,
        header: !!document.querySelector('.bt-site-header'),
        footer: !!document.querySelector('.bt-site-footer'),
        cardDisplay: card ? getComputedStyle(card).display : '',
        activityColumns: getComputedStyle(document.querySelector('.ba-activity-grid')).gridTemplateColumns,
        cardTitleSize: title ? parseFloat(getComputedStyle(title).fontSize) : 0,
        cardDescriptionSize: description ? parseFloat(getComputedStyle(description).fontSize) : 0,
        cardImageRatio: card ? getComputedStyle(card.querySelector('.ba-card-image')).gridColumn : ''
      };
    });
    if (metrics.scrollWidth > metrics.width + 1) throw new Error(viewport.name + ' horizontal overflow: ' + JSON.stringify(metrics));
    if (metrics.shortcuts !== 6 || metrics.popularCards !== 4 || metrics.categoryCards !== 6) throw new Error(viewport.name + ' catalogue sections incomplete: ' + JSON.stringify(metrics));
    if (!metrics.header || !metrics.footer) throw new Error(viewport.name + ' missing shared Global Shell');
    if (viewport.width <= 600 && metrics.cardDisplay !== 'grid') throw new Error(viewport.name + ' activity cards should use horizontal mobile layout');
    if (viewport.width <= 600 && metrics.activityColumns.split(' ').length !== 1) throw new Error(viewport.name + ' activity cards should be one per row');
    if (viewport.width <= 600 && (metrics.cardTitleSize < 13 || metrics.cardDescriptionSize < 11)) throw new Error(viewport.name + ' catalogue card typography is too small: ' + JSON.stringify(metrics));
    if (viewport.width > 900 && metrics.activityColumns.split(' ').length !== 4) throw new Error(viewport.name + ' popular cards are not four columns');
    await page.locator('#baSearchInput').fill('rafting');
    await page.locator('#baSearchForm button').click();
    const visibleAfterSearch = await page.locator('.ba-activity-card:visible').count();
    if (visibleAfterSearch !== 1) throw new Error(viewport.name + ' search filter expected 1 rafting result, got ' + visibleAfterSearch);
    await page.locator('#baSearchInput').fill('');
    await page.locator('a.ba-category-card[data-parent-category="bahari"]').click();
    const visibleAfterCategory = await page.locator('.ba-activity-card:visible').count();
    if (visibleAfterCategory !== 1) throw new Error(viewport.name + ' parent category filter expected 1 bahari result, got ' + visibleAfterCategory);
    console.log('PASS Bali Activity ' + viewport.name + ': layout, readable card type, shared shell, no overflow, search and category filters');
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
  for (const viewport of viewports) {
    for (const file of detailPages) {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
      await page.goto(pathToFileURL(resolve(file)).href, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.bt-site-header');
      await page.waitForSelector('.bt-site-footer');
      const metrics = await page.evaluate(() => {
        const content = document.querySelector('.content');
        const hero = document.querySelector('.hero');
        const bodyCopy = document.querySelector('.panel p');
        const facts = document.querySelector('.facts');
        const gallery = document.querySelector('.gallery');
        return {
          width: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          header: !!document.querySelector('.bt-site-header'),
          footer: !!document.querySelector('.bt-site-footer'),
          sharedTemplate: [...document.querySelectorAll('link[rel="stylesheet"]')].some(link => link.getAttribute('href') === './assets/css/watersport-detail.css'),
          contentColumns: content ? getComputedStyle(content).gridTemplateColumns : '',
          heroBackground: hero ? getComputedStyle(hero).backgroundImage : '',
          bodyFontSize: bodyCopy ? parseFloat(getComputedStyle(bodyCopy).fontSize) : 0,
          factsColumns: facts ? getComputedStyle(facts).gridTemplateColumns : '',
          galleryOverflow: gallery ? getComputedStyle(gallery).overflowX : ''
        };
      });
      if (metrics.scrollWidth > metrics.width + 1) throw new Error(file + ' ' + viewport.name + ' horizontal overflow: ' + JSON.stringify(metrics));
      if (!metrics.header || !metrics.footer || !metrics.sharedTemplate) throw new Error(file + ' missing shared shell or Banana Boat detail master: ' + JSON.stringify(metrics));
      if (!metrics.heroBackground || metrics.heroBackground === 'none') throw new Error(file + ' missing activity hero image');
      if (viewport.width <= 760 && metrics.contentColumns.split(' ').length !== 1) throw new Error(file + ' ' + viewport.name + ' detail content must stack to one column');
      if (viewport.width <= 760 && metrics.bodyFontSize < 13) throw new Error(file + ' ' + viewport.name + ' detail body typography is too small: ' + JSON.stringify(metrics));
      if (viewport.width <= 760 && metrics.factsColumns.split(' ').length !== 2) throw new Error(file + ' ' + viewport.name + ' facts should use a balanced two-column mobile grid: ' + JSON.stringify(metrics));
      if (viewport.width > 900 && metrics.contentColumns.split(' ').length !== 2) throw new Error(file + ' desktop detail must retain the two-column layout');
      await page.close();
    }
    console.log('PASS Watersport detail master ' + viewport.name + ': ' + detailPages.length + ' pages share Banana Boat layout, readable type, responsive facts, shared shell, and no overflow');
  }
} finally {
  await browser.close();
}
