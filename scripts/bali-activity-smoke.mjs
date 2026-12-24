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

  // The legacy /bali-activity/ route is now an alias. Test the canonical
  // unified discovery catalogue instead of obsolete .ba-* markup.
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto(pathToFileURL(resolve('things-to-do-bali.html')).href, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header');
    await page.waitForSelector('.bt-site-footer');
    await page.waitForSelector('.td-hero h1');
    await page.waitForSelector('#tdResultsGrid .td-home-category-card');
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      header: !!document.querySelector('.bt-site-header'),
      footer: !!document.querySelector('.bt-site-footer'),
      heroTitle: document.querySelector('.td-hero h1')?.textContent?.trim() || '',
      categoryCards: document.querySelectorAll('#tdResultsGrid .td-home-category-card').length,
      areaCards: document.querySelectorAll('#tdResultsGrid [data-area]').length,
      search: !!document.querySelector('#tdSearchInput'),
      categoryRail: !!document.querySelector('#tdCategoryRail')
    }));
    if (metrics.scrollWidth > metrics.width + 1) throw new Error(viewport.name + ' horizontal overflow: ' + JSON.stringify(metrics));
    if (!metrics.header || !metrics.footer || !metrics.search || !metrics.categoryRail) throw new Error(viewport.name + ' missing canonical catalogue shell or controls: ' + JSON.stringify(metrics));
    if (!metrics.heroTitle || metrics.categoryCards < 1 || metrics.areaCards < 1) throw new Error(viewport.name + ' unified catalogue discovery sections incomplete: ' + JSON.stringify(metrics));

    const firstCategory = page.locator('#tdCategoryRail button[data-group]').nth(1);
    await firstCategory.click();
    await page.waitForFunction(() => document.querySelectorAll('#tdResultsGrid .td-card').length > 0);
    const firstTitle = (await page.locator('#tdResultsGrid .td-card h3').first().textContent()).trim();
    await page.locator('#tdSearchInput').fill(firstTitle);
    await page.waitForFunction(() => document.querySelectorAll('#tdResultsGrid .td-card').length > 0);
    const visibleSearchResults = await page.locator('#tdResultsGrid .td-card').count();
    if (visibleSearchResults < 1) throw new Error(viewport.name + ' canonical catalogue search returned no result for ' + firstTitle);
    console.log('PASS Unified Activity & Experience catalogue ' + viewport.name + ': hero, area/category discovery, search, shared shell, and no overflow');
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
