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

function walkHtml(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (['.git', 'node_modules', '.github'].includes(entry.name)) continue;
      files.push(...walkHtml(path.join(directory, entry.name)));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      files.push(path.join(directory, entry.name));
    }
  }
  return files;
}

const shellPages = walkHtml(root)
  .filter(file => {
    const source = fs.readFileSync(file, 'utf8');
    return /<script\b[^>]*src=["'][^"']*global-shell\.js(?:\?[^"']*)?["']/i.test(source)
      && !/checkout-mode/.test(source.match(/<body\b[^>]*>/i)?.[0] || '');
  })
  .map(file => ({
    label: path.relative(root, file).replaceAll(path.sep, '/'),
    path: prefix + '/' + path.relative(root, file).replaceAll(path.sep, '/')
  }));

assert.ok(shellPages.length >= 6, 'Expected to discover all shared-shell HTML pages');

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
let megaMenuVerified = false;
try {
  for (const item of shellPages) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto('http://127.0.0.1:4174' + item.path, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header[data-ready="true"]', { timeout: 15000 });
    await page.waitForSelector('.bt-site-footer', { timeout: 15000 });

    const mobileHeader = await page.locator('.bt-site-header').evaluate(el => ({
      height: el.getBoundingClientRect().height,
      logoWidth: el.querySelector('.bt-brand-mark')?.getBoundingClientRect().width
    }));
    assert.equal(mobileHeader.height, 55, item.label + ': mobile uses only the 55px primary navbar');
    const mobileRows = await page.locator('.bt-site-header').evaluate(el => ({
      primary: el.querySelector('.bt-header-row')?.getBoundingClientRect().height,
      secondary: el.querySelector('.bt-secondary-nav')?.getBoundingClientRect().height,
      linkCount: el.querySelectorAll('.bt-secondary-nav-links a').length
    }));
    assert.deepEqual(mobileRows, { primary: 55, secondary: 0, linkCount: 4 }, item.label + ': secondary navbar is removed from mobile while desktop links remain in the shared shell');
    assert.equal(await page.locator('.bt-secondary-nav').isVisible(), false, item.label + ': secondary navbar is desktop-only');
    assert.equal(await page.locator('.bt-discovery-search-toggle').isVisible(), false, item.label + ': inline search is not exposed on mobile');
    assert.ok(await page.locator('#btMegaMenu').count() === 1, item.label + ': shared mega menu exists on every shared-shell page');


    const structure = await page.evaluate(() => ({
      headers: document.querySelectorAll('.bt-site-header').length,
      footers: document.querySelectorAll('.bt-site-footer').length,
      footerBlogCount: document.querySelectorAll('.bt-site-footer a[href*="/blog/"]').length,
      footerProductLinks: [...document.querySelectorAll('.bt-footer-products > a')].map(a => ({ label: a.textContent.trim(), href: new URL(a.getAttribute('href'), document.baseURI).pathname + new URL(a.getAttribute('href'), document.baseURI).hash })),
      footerMaintenance: [...document.querySelectorAll('.bt-footer-products > .bt-footer-maintenance')].map(el => ({ label: el.childNodes[0].textContent.trim(), status: el.querySelector('small')?.textContent.trim(), fontSize: getComputedStyle(el.querySelector('small')).fontSize, clickable: !!el.closest('a,button,[role="link"]') })),
      headerBlogHref: document.querySelector('.bt-site-header a[href*="/blog/"], .bt-site-header a[href*="page=blog"]')?.getAttribute('href') || '',
      footerLeft: document.querySelector('.bt-site-footer').getBoundingClientRect().left,
      footerRight: document.querySelector('.bt-site-footer').getBoundingClientRect().right,
      viewport: document.documentElement.clientWidth
    }));
    assert.equal(structure.headers, 1, item.label + ': exactly one shared header');
    assert.equal(structure.footers, 1, item.label + ': exactly one shared footer');
    assert.equal(structure.footerBlogCount, 0, item.label + ': footer must not contain a Blog link');
    assert.deepEqual(structure.footerProductLinks, [
      { label: 'Bali Day Tours', href: '/bali-trans/bali-day-tours.html' },
      { label: 'Bali Tour Package', href: '/bali-trans/paket-wisata-bali.html' },
      { label: 'Activities Tour', href: '/bali-trans/bali-activity/' },
      { label: 'Private Transport', href: '/bali-trans/bali-private-transport.html' }
    ], item.label + ': four active footer product links and order match the approved catalogue');
    assert.deepEqual(structure.footerMaintenance, [
      { label: 'Attraction Ticket', status: '(Maintenance)', fontSize: '9px', clickable: false },
      { label: 'Car & Moto Bike Rentals', status: '(Maintenance)', fontSize: '9px', clickable: false }
    ], item.label + ': maintenance items remain small and non-clickable');
    assert.ok(structure.headerBlogHref.includes('/blog/') || structure.headerBlogHref.includes('page=blog'), item.label + ': header Blog link remains available');
    assert.ok(structure.footerLeft >= -1 && structure.footerRight <= structure.viewport + 1, item.label + ': footer fits mobile viewport');

    await page.setViewportSize({ width: 1280, height: 900 });
    const desktopHeader = await page.locator('.bt-site-header').evaluate(el => {
      const locale = el.querySelector('.bt-locale');
      const link = el.querySelector('.bt-desktop-link');
      const logo = el.querySelector('.bt-brand-mark');
      return {
        height: el.getBoundingClientRect().height,
        rowHeight: el.querySelector('.bt-header-row')?.getBoundingClientRect().height,
        secondaryHeight: el.querySelector('.bt-secondary-nav')?.getBoundingClientRect().height,
        secondaryLinks: [...el.querySelectorAll('.bt-secondary-nav-links a')].map(a => a.textContent.trim()),
        logoWidth: logo?.getBoundingClientRect().width,
        localeBorder: locale ? getComputedStyle(locale).borderTopWidth : null,
        localeBackground: locale ? getComputedStyle(locale).backgroundColor : null,
        localeWeight: locale ? getComputedStyle(locale).fontWeight : null,
        localeSize: locale ? getComputedStyle(locale).fontSize : null,
        iconTextGap: link ? getComputedStyle(link).gap : null
      };
    });
    assert.equal(desktopHeader.height, 95, item.label + ': two-row desktop navbar totals 95px');
    assert.equal(desktopHeader.rowHeight, 55, item.label + ': primary navbar row is exactly 55px');
    assert.equal(desktopHeader.secondaryHeight, 40, item.label + ': secondary navigation row is exactly 40px');
    assert.deepEqual(desktopHeader.secondaryLinks, ['Thing to Do in Bali', 'Popular Tours', 'Popular Destinations', 'Culture and Budaya'], item.label + ': secondary navigation labels and order remain exact');
    assert.equal(await page.locator('.bt-secondary-nav-links [data-mega-trigger]').count(), 4, item.label + ': all four secondary links activate mega menus');
    assert.equal(await page.locator('.bt-discovery-search-toggle').count(), 1, item.label + ': one inline discovery search toggle is present');
    assert.equal(await page.locator('.bt-discovery-search-toggle').isVisible(), true, item.label + ': desktop inline discovery search is visible beside Thing to Do');
    const discoverySearch = page.locator('.bt-discovery-search-toggle');
    const defaultSearchIconColor = await discoverySearch.locator('svg').evaluate(el => getComputedStyle(el).stroke);
    assert.equal(defaultSearchIconColor, 'rgb(71, 85, 105)', item.label + ': search icon matches secondary navigation link color before interaction');
    await discoverySearch.click();
    await page.locator('#btDiscoverySearchInput').waitFor({ state: 'visible' });
    const expandedSearch = await page.locator('.bt-secondary-nav').evaluate(el => {
      const icon = el.querySelector('.bt-discovery-search-toggle').getBoundingClientRect();
      const input = el.querySelector('.bt-discovery-search-input').getBoundingClientRect();
      const firstLink = el.querySelector('[data-mega-trigger]').getBoundingClientRect();
      return { expanded: el.classList.contains('bt-discovery-search-open'), inputBorder: getComputedStyle(el.querySelector('.bt-discovery-search-input')).borderBottomWidth, inputBorderTop: getComputedStyle(el.querySelector('.bt-discovery-search-input')).borderTopWidth, iconLeft: icon.left, iconRight: icon.right, inputLeft: input.left, inputRight: input.right, inputWidth: input.width, firstLinkLeft: firstLink.left, shellLeft: el.querySelector('.bt-shell').getBoundingClientRect().left, shellWidth: el.querySelector('.bt-shell').getBoundingClientRect().width, shellRight: el.getBoundingClientRect().right };
    });
    assert.equal(expandedSearch.expanded, true, item.label + ': search click expands inline search');
    assert.equal(expandedSearch.inputBorder, '1px', item.label + ': search uses a subtle bottom border');
    assert.equal(expandedSearch.inputBorderTop, '0px', item.label + ': search has no full box border');
    assert.ok(expandedSearch.inputWidth >= expandedSearch.shellWidth * 0.36 && expandedSearch.inputWidth <= expandedSearch.shellWidth * 0.42, item.label + ': open search occupies approximately 40% of the secondary navbar shell');
    assert.ok(Math.abs((expandedSearch.firstLinkLeft - expandedSearch.inputRight) - 50) <= 2, item.label + ': Thing to Do stays 50px after the open search field');
    assert.ok(expandedSearch.firstLinkLeft > expandedSearch.inputWidth + expandedSearch.iconLeft, item.label + ': navigation links are pushed right after search opens');
    assert.ok(expandedSearch.firstLinkLeft < expandedSearch.shellRight, item.label + ': navigation links remain within navbar shell');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), false, item.label + ': Escape closes inline search');
    const closedSearchGap = await page.locator('.bt-secondary-nav').evaluate(el => {
      const icon = el.querySelector('.bt-discovery-search-toggle').getBoundingClientRect();
      const firstLink = el.querySelector('[data-mega-trigger]').getBoundingClientRect();
      return firstLink.left - icon.right;
    });
    assert.ok(Math.abs(closedSearchGap - 20) <= 2, item.label + ': closed search leaves approximately 20px before Thing to Do');
    const homeSearchPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await homeSearchPage.goto('http://127.0.0.1:' + server.address().port + prefix + '/index.html', { waitUntil: 'domcontentloaded' });
    await homeSearchPage.evaluate(() => window.scrollTo(0, 0));
    assert.equal(await homeSearchPage.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), false, item.label + ': search starts closed while hero is visible');
    await homeSearchPage.evaluate(() => window.scrollTo(0, document.querySelector('.bt-home .bt-hero').offsetHeight + 200));
    await homeSearchPage.waitForTimeout(120);
    assert.equal(await homeSearchPage.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), true, item.label + ': search auto-opens after hero scrolls away');
    const scrollSearchPlacement = await homeSearchPage.evaluate(() => ({
      insideSecondaryNav: !!document.querySelector('.bt-secondary-nav #btDiscoverySearchInput'),
      duplicateInPrimaryRow: !!document.querySelector('.bt-header-row #btDiscoverySearchInput')
    }));
    assert.deepEqual(scrollSearchPlacement, { insideSecondaryNav: true, duplicateInPrimaryRow: false }, item.label + ': scrolling keeps the existing search inline beside Thing to Do, with no second search bar');
    await homeSearchPage.locator('.bt-discovery-search-toggle').click();
    assert.equal(await homeSearchPage.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), false, item.label + ': user can dismiss scroll-opened search');
    await homeSearchPage.evaluate(() => window.scrollTo(0, 0));
    await homeSearchPage.waitForTimeout(120);
    assert.equal(await homeSearchPage.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), false, item.label + ': search stays closed when hero returns');
    await homeSearchPage.mouse.move(0, 0);
    await homeSearchPage.locator('.bt-discovery-search-toggle').hover();
    assert.equal(await homeSearchPage.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), true, item.label + ': hovering the icon opens search');
    await homeSearchPage.locator('.bt-discovery-search-input').evaluate(el => el.blur());
    await homeSearchPage.locator('.bt-discovery-search-toggle').evaluate(el => el.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true })));
    await homeSearchPage.waitForTimeout(220);
    assert.equal(await homeSearchPage.locator('.bt-secondary-nav').evaluate(el => el.classList.contains('bt-discovery-search-open')), false, item.label + ': hover-opened search closes after pointer leaves');
    await homeSearchPage.close();
    const secondaryFontWeight = await page.locator('.bt-secondary-nav-links a').first().evaluate(el => getComputedStyle(el).fontWeight);
    assert.equal(secondaryFontWeight, '450', item.label + ': secondary navigation uses lighter font weight');
    if (!megaMenuVerified) {
      const firstMegaTrigger = page.locator('.bt-secondary-nav-links a[data-mega-trigger="things"]');
      await firstMegaTrigger.hover();
      await page.locator('#btMegaMenu').waitFor({ state: 'visible', timeout: 3000 });
      const megaState = await page.locator('#btMegaMenu').evaluate(el => ({
        visible: getComputedStyle(el).display !== 'none',
        activePanels: [...el.querySelectorAll('[data-mega-panel]')].filter(p => getComputedStyle(p).display !== 'none').map(p => p.dataset.megaPanel),
        linkCount: el.querySelectorAll('a').length,
        expanded: document.querySelector('[data-mega-trigger="things"]')?.getAttribute('aria-expanded')
      }));
      assert.equal(megaState.visible, true, item.label + ': hover opens desktop mega menu');
      assert.deepEqual(megaState.activePanels, ['things'], item.label + ': hover opens matching category panel only');
      assert.ok(megaState.linkCount >= 8, item.label + ': mega menu exposes grouped discovery links');
      assert.equal(megaState.expanded, 'true', item.label + ': mega menu trigger exposes expanded state');
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#btMegaMenu').evaluate(el => el.classList.contains('hidden')), true, item.label + ': Escape closes mega menu');
      megaMenuVerified = true;
    }
    assert.equal(desktopHeader.logoWidth, 42, item.label + ': desktop logo size remains unchanged');
    if (desktopHeader.localeBorder !== null) {
      assert.equal(desktopHeader.localeBorder, '0px', item.label + ': navbar language selector has no border');
      assert.equal(desktopHeader.localeBackground, 'rgba(0, 0, 0, 0)', item.label + ': navbar language selector has no button background');
      assert.equal(desktopHeader.localeWeight, '500', item.label + ': navbar language text uses regular-medium weight');
      assert.equal(desktopHeader.localeSize, '12px', item.label + ': navbar language text matches utility menu size');
    }
    if (desktopHeader.iconTextGap !== null) {
      assert.equal(desktopHeader.iconTextGap, '4px', item.label + ': utility icons sit closer to their labels');
    }

    const desktopFooter = await page.locator('.bt-site-footer').evaluate(el => {
      const rect = el.getBoundingClientRect();
      return { left: rect.left, right: rect.right, viewport: document.documentElement.clientWidth };
    });
    assert.ok(desktopFooter.left >= -1 && desktopFooter.right <= desktopFooter.viewport + 1, item.label + ': footer fits desktop viewport');
    const alignedShell = await page.evaluate(() => {
      const headerContent = document.querySelector('.bt-site-header .bt-shell')?.getBoundingClientRect();
      const footerContent = document.querySelector('.bt-site-footer .bt-footer-inner')?.getBoundingClientRect();
      return headerContent && footerContent ? {
        headerLeft: headerContent.left, headerRight: headerContent.right, headerWidth: headerContent.width,
        footerLeft: footerContent.left, footerRight: footerContent.right, footerWidth: footerContent.width,
        masterMaxWidth: getComputedStyle(document.documentElement).getPropertyValue('--bt-shell-max-width').trim()
      } : null;
    });
    assert.ok(alignedShell, item.label + ': shared header and footer content containers exist');
    assert.equal(alignedShell.masterMaxWidth, '1180px', item.label + ': shared shell master maximum width remains locked at 1180px');
    assert.equal(Math.round(alignedShell.headerWidth), 1180, item.label + ': desktop header content remains exactly 1180px at a 1280px viewport');
    assert.equal(Math.round(alignedShell.footerWidth), 1180, item.label + ': desktop footer content remains exactly 1180px at a 1280px viewport');
    assert.ok(Math.abs(alignedShell.headerLeft - alignedShell.footerLeft) <= 1 && Math.abs(alignedShell.headerRight - alignedShell.footerRight) <= 1,
      item.label + ': shared header and footer align to the same homepage-based content width');

    const blogLink = page.locator('.bt-site-header a[href*="/blog/"], .bt-site-header a[href*="page=blog"]').first();
    const blogHref = await blogLink.getAttribute('href');
    if (blogHref.includes('page=blog')) {
      assert.ok(blogHref.includes('page=blog'), item.label + ': SPA header exposes its blog route');
    } else {
      await blogLink.click();
      await page.waitForURL(url => url.pathname.replace(/\/$/, '') === '/bali-trans/blog', { timeout: 10000 });
      assert.equal(new URL(page.url()).pathname.replace(/\/$/, ''), '/bali-trans/blog', item.label + ': header Blog link navigates to blog catalog, not SPA homepage');
    }

    console.log('PASS ' + item.label + ': shared header/footer, mobile/desktop fit, and header Blog route.');
    await page.close();
  }
  console.log('PASS all ' + shellPages.length + ' HTML pages that load the shared shell.');

  const footerPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await footerPage.goto('http://127.0.0.1:4174' + prefix + '/blog/', { waitUntil: 'domcontentloaded' });
  await footerPage.waitForSelector('.bt-site-footer');
  const desktopLayout = await footerPage.locator('.bt-site-footer').evaluate(el => {
    const rect = selector => { const r = el.querySelector(selector).getBoundingClientRect(); return { x:r.x, y:r.y, width:r.width, height:r.height }; };
    return {
      background: getComputedStyle(el).backgroundColor,
      topSpacing: { marginTop: getComputedStyle(el).marginTop, paddingTop: getComputedStyle(el).paddingTop },
      identity: rect('.bt-footer-identity'),
      products: rect('.bt-footer-products'),
      customer: rect('.bt-footer-customer'),
      payment: rect('.bt-payment-methods'),
      bottom: rect('.bt-footer-bottom'),
      socials: rect('.bt-social-links'),
      cards: el.querySelectorAll('.bt-payment-card').length,
      socialIcons: el.querySelectorAll('.bt-social-links .fab').length
    };
  });
  assert.equal(desktopLayout.background, 'rgb(255, 255, 255)', 'desktop footer background should be white');
  assert.equal(desktopLayout.topSpacing.marginTop, '0px', 'footer top spacing must not expose the parent background');
  assert.equal(desktopLayout.topSpacing.paddingTop, '0px', 'footer must not create internal top spacing');
  assert.equal(desktopLayout.cards, 12, 'footer should display twelve payment cards');
  assert.equal(desktopLayout.socialIcons, 4, 'keep the four existing social icons');
  assert.ok(desktopLayout.identity.x < desktopLayout.products.x, 'identity should be left of products');
  assert.ok(desktopLayout.products.x < desktopLayout.customer.x, 'products should be left of customer service');
  assert.ok(desktopLayout.customer.x < desktopLayout.payment.x, 'payment should be the rightmost desktop zone');
  assert.ok(desktopLayout.bottom.y > desktopLayout.identity.y, 'credit/social row should sit beneath the main footer content');
  assert.ok(desktopLayout.socials.x > desktopLayout.bottom.x, 'social icons should align to the right of the credit row');
  console.log('PASS footer desktop composition: white surface, four zones, twelve payment cards, and social footer row.');

  for (const width of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440]) {
    await footerPage.setViewportSize({ width, height: 900 });
    const metrics = await footerPage.locator('.bt-site-footer').evaluate(el => ({
      viewport: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
      footerWidth: el.getBoundingClientRect().width,
      cardCount: el.querySelectorAll('.bt-payment-card').length,
      cardBounds: [...el.querySelectorAll('.bt-payment-card')].every(card => {
        const r = card.getBoundingClientRect(); return r.left >= -1 && r.right <= document.documentElement.clientWidth + 1;
      })
    }));
    assert.ok(metrics.documentWidth <= metrics.viewport + 1, width + 'px: no horizontal page overflow');
    assert.ok(metrics.footerWidth <= metrics.viewport + 1, width + 'px: footer fits viewport');
    assert.equal(metrics.cardCount, 12, width + 'px: all payment cards remain visible');
    assert.ok(metrics.cardBounds, width + 'px: payment cards stay inside viewport');
    console.log('PASS footer responsive width ' + width + 'px.');
  }
  await footerPage.close();

  const homeSpacingPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await homeSpacingPage.goto('http://127.0.0.1:4174' + prefix + '/', { waitUntil: 'domcontentloaded' });
  await homeSpacingPage.waitForSelector('.bt-site-footer');
  const homeSpacing = await homeSpacingPage.evaluate(() => {
    const benefits = document.querySelector('.bt-why-section .bt-benefit-band');
    const footer = document.querySelector('.bt-site-footer');
    return {
      gap: footer.getBoundingClientRect().top - benefits.getBoundingClientRect().bottom,
      sectionPaddingBottom: getComputedStyle(document.querySelector('.bt-why-section')).paddingBottom,
      footerMarginTop: getComputedStyle(footer).marginTop,
      footerPaddingTop: getComputedStyle(footer).paddingTop
    };
  });
  assert.equal(homeSpacing.gap, 70, 'desktop homepage must retain exactly 70px between benefit cards and footer border');
  assert.equal(homeSpacing.sectionPaddingBottom, '70px', 'the desktop final homepage section owns the 70px spacing');
  assert.equal(homeSpacing.footerMarginTop, '0px', 'footer must not use outer margin for homepage spacing');
  assert.equal(homeSpacing.footerPaddingTop, '0px', 'footer must not add internal top spacing');
  console.log('PASS homepage final-section spacing: 70px from the four benefit cards to the footer border.');
  await homeSpacingPage.close();

  const homeMobileSpacingPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await homeMobileSpacingPage.goto('http://127.0.0.1:4174' + prefix + '/', { waitUntil: 'domcontentloaded' });
  await homeMobileSpacingPage.waitForSelector('.bt-site-footer');
  const homeMobileSpacing = await homeMobileSpacingPage.evaluate(() => {
    const benefits = document.querySelector('.bt-why-section .bt-benefit-band');
    const footer = document.querySelector('.bt-site-footer');
    return {
      gap: footer.getBoundingClientRect().top - benefits.getBoundingClientRect().bottom,
      sectionPaddingBottom: getComputedStyle(document.querySelector('.bt-why-section')).paddingBottom
    };
  });
  assert.equal(homeMobileSpacing.gap, 50, 'mobile homepage must retain exactly 50px between benefit cards and footer border');
  assert.equal(homeMobileSpacing.sectionPaddingBottom, '50px', 'mobile final homepage section owns the 50px spacing');
  console.log('PASS mobile homepage final-section spacing: 50px from benefit cards to footer border.');
  await homeMobileSpacingPage.close();

  const vehicleDetail = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await vehicleDetail.goto('http://127.0.0.1:4174' + prefix + '/detail-mobil-bali.html?vehicle=xpander', { waitUntil: 'domcontentloaded' });
  assert.equal(new URL(vehicleDetail.url()).pathname, prefix + '/detail-mobil-bali.html', 'shared vehicle detail must retain the reusable template route');
  assert.equal(new URL(vehicleDetail.url()).searchParams.get('vehicle'), 'xpander', 'shared vehicle detail must retain the selected vehicle');
  console.log('PASS shared vehicle detail template retains the selected model.');
  await vehicleDetail.close();

  const redirects = [
    { from: '/private-transport.html', to: '/sewa-mobil-bali.html' },
    { from: '/bali-adventure-activities.html', to: '/bali-activity/' },
    { from: '/blog/pustaka-blok.html', to: '/blog/pustaka-blok/' },
    { from: '/?page=packages', to: '/full-day-tour-bali.html' },
    { from: '/?page=package-3-hari-2-malam', to: '/paket-wisata-bali-3-hari-2-malam.html' },
    { from: '/?page=package-4-hari-3-malam', to: '/paket-wisata-bali-4-hari-3-malam.html' }
  ];
  for (const route of redirects) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto('http://127.0.0.1:4174' + prefix + route.from, { waitUntil: 'domcontentloaded' });
    const normalizePath = value => value.endsWith('/') ? value.slice(0, -1) : value;
    await page.waitForURL(url => normalizePath(url.pathname) === normalizePath(prefix + route.to), { timeout: 12000 });
    const current = new URL(page.url());
    assert.ok(current.pathname.endsWith(route.to.replace(prefix, '')) || current.pathname === prefix + route.to, route.from + ': redirect target mismatch: ' + current.pathname);
    if (route.query) assert.equal(current.searchParams.get('category'), 'experience-group-0', route.from + ': category query must be preserved');
    console.log('PASS legacy route ' + route.from + ' -> ' + current.pathname + current.search);
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
