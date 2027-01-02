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
    // Broad discovery hub: destinations, attractions and interesting things.
    const thingsPage = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await thingsPage.goto(pathToFileURL(resolve('things-to-do-bali.html')).href, { waitUntil: 'domcontentloaded' });
    await thingsPage.waitForSelector('.bt-site-header');
    await thingsPage.waitForSelector('.bt-site-footer');
    await thingsPage.waitForSelector('.td-hero h1');
    await thingsPage.waitForSelector('#tdResultsGrid .td-home-category-card');
    const thingsMetrics = await thingsPage.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      title: document.querySelector('.td-hero h1')?.textContent?.trim() || '',
      categoryCards: document.querySelectorAll('#tdResultsGrid .td-home-category-card').length,
      destinationCards: document.querySelectorAll('#tdResultsGrid .td-home-destination-card').length,
      activityRoute: [...document.querySelectorAll('#tdResultsGrid a')].some(a => a.getAttribute('href') === 'bali-activities-tour.html'),
      destinationRoute: [...document.querySelectorAll('#tdResultsGrid a')].some(a => a.getAttribute('href')?.includes('page=destinations')),
      search: !!document.querySelector('#tdSearchInput')
    }));
    if (thingsMetrics.scrollWidth > thingsMetrics.width + 1) throw new Error(viewport.name + ' Things to Do horizontal overflow: ' + JSON.stringify(thingsMetrics));
    if (!thingsMetrics.title || thingsMetrics.categoryCards < 1 || thingsMetrics.destinationCards < 1 || !thingsMetrics.activityRoute || !thingsMetrics.destinationRoute || !thingsMetrics.search) throw new Error(viewport.name + ' Things to Do hub is missing destination cards, discovery routes or search: ' + JSON.stringify(thingsMetrics));

    for (const query of ['Pantai Kuta', 'Belajar surfing']) {
      await thingsPage.locator('#tdSearchInput').fill(query);
      await thingsPage.waitForFunction(value => [...document.querySelectorAll('#tdResultsGrid .td-card h3')]
        .some(node => node.textContent.toLocaleLowerCase('id').includes(value.toLocaleLowerCase('id'))), query);
      const matches = await thingsPage.locator('#tdResultsGrid .td-card h3').allTextContents();
      if (!matches.some(title => title.toLocaleLowerCase('id').includes(query.toLocaleLowerCase('id')))) {
        throw new Error(viewport.name + ' Things to Do search failed for ' + query + ': ' + JSON.stringify(matches));
      }
    }
    console.log('PASS Things to Do hub ' + viewport.name + ': destinations + experiences search, separate activity route, shared shell, and no overflow');
    await thingsPage.close();

    // Dedicated activity and experience catalogue, with its own page and search.
    const activityPage = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await activityPage.goto(pathToFileURL(resolve('bali-activities-tour.html')).href, { waitUntil: 'domcontentloaded' });
    await activityPage.waitForSelector('.bt-site-header');
    await activityPage.waitForSelector('.bt-site-footer');
    await activityPage.waitForSelector('.tc-hero h1');
    await activityPage.waitForSelector('#tc-activity-grid .tc-card');
    const activityMetrics = await activityPage.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      title: document.querySelector('.tc-hero h1')?.textContent?.trim() || '',
      cards: document.querySelectorAll('#tc-activity-grid .tc-card').length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
      robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') || ''
    }));
    if (activityMetrics.scrollWidth > activityMetrics.width + 1) throw new Error(viewport.name + ' Activity catalogue horizontal overflow: ' + JSON.stringify(activityMetrics));
    if (!activityMetrics.title || activityMetrics.cards !== 41 || !activityMetrics.canonical.endsWith('/bali-activities-tour.html') || !activityMetrics.robots.includes('index')) throw new Error(viewport.name + ' Bali Activities Tour catalogue is incomplete: ' + JSON.stringify(activityMetrics));
    await activityPage.locator('#tc-activity-search').fill('Bali Rafting Tour');
    await activityPage.waitForFunction(() => [...document.querySelectorAll('#tc-activity-grid .tc-card')].some(card => !card.hidden && card.textContent.toLowerCase().includes('bali rafting tour')));
    const visibleActivityCards = await activityPage.locator('#tc-activity-grid .tc-card:not([hidden])').count();
    if (visibleActivityCards < 1) throw new Error(viewport.name + ' Activity & Experience search returned no Bali Rafting Tour result');
    console.log('PASS Activity & Experience catalogue ' + viewport.name + ': dedicated URL, independent search, responsive cards, shared shell, and no overflow');
    await activityPage.close();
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
