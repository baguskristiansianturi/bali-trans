import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url || '/', 'http://127.0.0.1').pathname;
    const requestedPath = pathname === '/' ? '/index.html' : decodeURIComponent(pathname);
    let filePath = path.resolve(root, '.' + requestedPath);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    const info = await stat(filePath);
    if (info.isDirectory()) filePath = path.join(filePath, 'index.html');
    const body = await readFile(filePath);
    response.writeHead(200, { 'content-type': mimeTypes[path.extname(filePath)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

await new Promise(resolve => server.listen(4173, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
const pageErrors = [];
page.on('pageerror', error => pageErrors.push(page.url() + ': ' + error.message));

async function checkRoute(label, query, expectedHeading) {
  const url = 'http://127.0.0.1:4173/' + query;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForFunction(() => {
    const app = document.querySelector('#appContainer');
    return app && app.textContent.trim().length > 30 && app.querySelector('h1, h2, h3');
  }, { timeout: 20000 });
  const heading = (await page.locator('#appContainer h1, #appContainer h2, #appContainer h3').first().innerText()).trim();
  if (expectedHeading && !heading.includes(expectedHeading)) {
    throw new Error(label + ': expected heading containing "' + expectedHeading + '", got "' + heading + '"');
  }
  const result = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
    textLength: document.querySelector('#appContainer').innerText.trim().length,
    imagesMissingAlt: [...document.querySelectorAll('#appContainer img')].filter(image => !image.hasAttribute('alt')).length
  }));
  if (result.width > result.viewport + 2) {
    throw new Error(label + ': horizontal overflow (' + result.width + 'px document vs ' + result.viewport + 'px viewport)');
  }
  if (result.imagesMissingAlt > 0) {
    throw new Error(label + ': ' + result.imagesMissingAlt + ' images have no alt attribute');
  }
  console.log('PASS ' + label + ' — "' + heading + '" (' + result.textLength + ' characters)');
}

try {
  await page.goto('http://127.0.0.1:4173/sewa-mobil-bali.html', { waitUntil: 'networkidle' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(100);
    const audit = await page.evaluate(() => {
      const viewport = document.documentElement.clientWidth;
      const offenders = [...document.querySelectorAll('body *')].map(el => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {tag:el.tagName,cls:typeof el.className==='string'?el.className:'',id:el.id,left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,overflowX:cs.overflowX};
      }).filter(x => x.width && (x.left < -1 || x.right > viewport + 1 || x.scrollWidth > x.clientWidth + 2));
      return {viewport,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,offenders:offenders.slice(0,25)};
    });
    console.log('RENTAL RESPONSIVE AUDIT '+JSON.stringify({width,...audit}));
    if (audit.documentWidth > width + 2) throw new Error('Sewa Mobil Bali horizontal overflow at '+width+'px: '+JSON.stringify(audit.offenders.slice(0,8)));
  }
  console.log('PASS sewa-mobil-bali responsive viewport audit at 360/390/430px');
  await page.setViewportSize({width:360,height:800});

  await page.goto('http://127.0.0.1:4173/car-rental-booking.html?vehicleName=Toyota%20Avanza&category=MPV&seats=6&price=450000&passengers=3', { waitUntil: 'domcontentloaded' });
  const bookingStartDate = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 3); return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-'); });
  const bookingEndDate = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 5); return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-'); });
  await page.locator('#pickupDate').fill(bookingStartDate);
  await page.locator('#pickupTime').fill('09:00');
  await page.locator('#returnDate').fill(bookingEndDate);
  await page.locator('#returnTime').fill('09:00');
  await page.locator('#pickupLocation').fill('Kuta family hotel');
  await page.locator('#customerName').fill('Browser Test Guest');
  await page.locator('#customerEmail').fill('browser.test@example.com');
  await page.locator('#customerPhone').fill('+628123456789');
  await page.locator('#rentalBookingForm button[type="submit"]').click();
  await page.waitForSelector('#summaryStage.is-visible');
  if (!(await page.locator('#bookingTotal').innerText()).includes('900.000')) throw new Error('Rental checkout must calculate a two-day total from the selected vehicle rate');
  await page.locator('input[name="paymentMethod"][value="qris"]').locator('..').click();
  await page.locator('#toTerms').click();
  await page.waitForSelector('#termsStage.is-visible');
  await page.locator('#acceptTerms').check();
  await page.locator('#continuePayment').click();
  await page.waitForSelector('#paymentStage.is-visible');
  if (!(await page.locator('#gatewayNotice').isVisible())) throw new Error('Online payment must show the gateway integration notice in preview mode');
  await page.locator('#finishBooking').click();
  await page.waitForSelector('#successStage.is-visible');
  if (!(await page.locator('#successTitle').innerText()).includes('Pembayaran berhasil')) throw new Error('Simulated online payment must end on the success screen');
  if (!(await page.locator('#successReference').innerText()).startsWith('BT-DEMO-')) throw new Error('Simulated success must show a demo reference');
  if (!(await page.locator('.success-home-button').getAttribute('href')).includes('member-area.html')) throw new Error('Success screen must provide a Member Area link');
  await page.waitForURL('**/member-area.html?order=**', { timeout: 7000 });
  if (!(await page.locator('#ordersList .order-card').count())) throw new Error('Completed booking must appear in the member order dashboard');
  if (!(await page.locator('#memberEmail').innerText()).includes('browser.test@example.com')) throw new Error('Member account must be created from the supplied email');
  await page.locator('[data-confirm]').first().click();
  await page.locator('#senderName').fill('Browser Test Sender');
  await page.locator('#transferDate').fill(bookingStartDate);
  await page.locator('#paymentProof').setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/nXcAAAAASUVORK5CYII=', 'base64') });
  await page.locator('#confirmationForm button[type="submit"]').click();
  await page.waitForFunction(() => document.querySelector('#memberToast')?.textContent.includes('tersimpan'));
  if (!(await page.locator('#ordersList .status-pill').first().innerText()).includes('verifikasi')) throw new Error('Payment confirmation must update the order status');
  await page.locator('[data-view="orders"]').click();
  await page.locator('[data-invoice]').first().click();
  if (!(await page.locator('#invoiceModal').isVisible()) || !(await page.locator('#invoiceNumber').innerText()).startsWith('INV-')) throw new Error('Member Area must provide a printable invoice');
  console.log('PASS car rental checkout: details → order summary → QRIS → terms → simulated payment success → homepage link');
  await page.goto('http://127.0.0.1:4173/car-rental-booking.html?vehicleName=Toyota%20Avanza&price=450000', { waitUntil: 'domcontentloaded' });
  await page.locator('#pickupDate').fill(bookingStartDate);
  await page.locator('#pickupTime').fill('09:00');
  await page.locator('#returnDate').fill(bookingEndDate);
  await page.locator('#returnTime').fill('09:00');
  await page.locator('#pickupLocation').fill('Ubud hotel');
  await page.locator('#customerName').fill('Browser Test Guest');
  await page.locator('#customerPhone').fill('+628123456789');
  await page.locator('#rentalBookingForm button[type="submit"]').click();
  await page.locator('input[name="paymentMethod"][value="qris"]').check({ force: true });
  await page.locator('#toTerms').click();
  await page.locator('#acceptTerms').check();
  await page.locator('#continuePayment').click();
  await page.locator('#finishBooking').click();
  await page.waitForSelector('#successStage.is-visible');
  if (!(await page.locator('#successTitle').innerText()).includes('Pemesanan berhasil')) throw new Error('Pay-at-location flow must end on the simulated booking success screen');
  if (!(await page.locator('#successPayment').innerText()).includes('Tanpa deposit')) throw new Error('Pay-at-location flow must show no-deposit payment status');
  console.log('PASS car rental pay-at-location checkout and simulated success');
  await checkRoute('package-4-hari-3-malam', '?page=package-4-hari-3-malam', 'Paket Wisata Bali');
  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(150);
    const audit = await page.evaluate(() => {
      const root = document.querySelector('.bt4p');
      const viewport = document.documentElement.clientWidth;
      const overflow = [...root.querySelectorAll('*')].map(el => {
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, cls: typeof el.className === 'string' ? el.className : '', left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
      }).filter(x => x.width && (x.left < -1 || x.right > viewport + 1));
      const images = [...root.querySelectorAll('img')].map(img => {
        const r = img.getBoundingClientRect();
        return { alt: img.alt, left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
      });
      return { viewport, documentWidth: document.documentElement.scrollWidth, rootWidth: Math.round(root.getBoundingClientRect().width), overflow: overflow.slice(0, 12), images };
    });
    console.log('PACKAGE MOBILE AUDIT ' + JSON.stringify({ width, ...audit }));
    if (audit.documentWidth > width + 2) throw new Error('Package page horizontal overflow at ' + width + 'px: ' + JSON.stringify(audit.overflow));
    if (audit.images.some(img => img.left < -1 || img.right > width + 1)) throw new Error('Package image leaves viewport at ' + width + 'px');
  }
  await page.setViewportSize({ width: 360, height: 844 });
  await page.locator('[data-day="4"]').click();
  await page.waitForTimeout(350);
  if (!(await page.locator('#bt4p-sticky-navigation').isVisible())) throw new Error('Package day navigation must remain visible while navigating to day 4');
  if (!(await page.locator('[data-subsection="description"]').isVisible())) throw new Error('Package subsection navigation must remain visible on day 4');
  console.log('PASS package 4D3N mobile overflow, image bounds and day navigation at 360/390/430px');
  await checkRoute('homepage', '', 'Jelajahi Pulau Dewata');
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  await page.waitForSelector('.bt-site-footer');
  const homepageShellCounts = await page.evaluate(() => ({
    headers: document.querySelectorAll('.bt-site-header').length,
    footers: document.querySelectorAll('.bt-site-footer').length
  }));
  if (homepageShellCounts.headers !== 1 || homepageShellCounts.footers !== 1) {
    throw new Error('Homepage must use exactly one shared header and footer: ' + JSON.stringify(homepageShellCounts));
  }
  const mobileHeaderAudit = await page.evaluate(() => ({
    headerHeight: Math.round(document.querySelector('.bt-site-header').getBoundingClientRect().height),
    secondaryDisplay: getComputedStyle(document.querySelector('.bt-secondary-nav')).display
  }));
  if (mobileHeaderAudit.secondaryDisplay !== 'none' || mobileHeaderAudit.headerHeight > 60) {
    throw new Error('Mobile must show only the 55px primary navbar: ' + JSON.stringify(mobileHeaderAudit));
  }
  await page.locator('#localeButton').click();
  if (!(await page.locator('#localeMenu').isVisible())) throw new Error('Shared language/currency menu did not open on the homepage');
  await page.locator('#localeButton').click();
  await page.locator('#mobileMenuButton').click();
  if (!(await page.locator('#mobileMenuPanel').isVisible())) throw new Error('Mobile menu did not open');
  await page.locator('#mobileMenuButton').click();
  if (await page.locator('#mobileMenuPanel').isVisible()) throw new Error('Mobile navigation did not close when toggled');
  if (!(await page.locator('#btSearchForm').isVisible()) || !(await page.locator('#btDestination').isVisible())) {
    throw new Error('Homepage hero destination search is missing');
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.bt-secondary-nav')).display !== 'none');
  await page.evaluate(() => {
    const hero = document.querySelector('.bt-home .bt-hero');
    if (hero) window.scrollTo(0, window.scrollY + hero.getBoundingClientRect().bottom + 140);
  });
  await page.waitForFunction(() => document.querySelector('.bt-secondary-nav')?.classList.contains('bt-discovery-search-open'), { timeout: 5000 });
  const desktopSearchAudit = await page.evaluate(() => ({
    inputInsideSecondaryNav: !!document.querySelector('.bt-secondary-nav #btDiscoverySearchInput'),
    duplicateInputInPrimaryRow: !!document.querySelector('.bt-header-row #btDiscoverySearchInput'),
    inputVisible: !!document.querySelector('.bt-secondary-nav #btDiscoverySearchInput') &&
      getComputedStyle(document.querySelector('.bt-secondary-nav #btDiscoverySearchForm')).display !== 'none'
  }));
  if (!desktopSearchAudit.inputInsideSecondaryNav || desktopSearchAudit.duplicateInputInPrimaryRow || !desktopSearchAudit.inputVisible) {
    throw new Error('Desktop scroll search must open only beside Thing to Do in the secondary navbar: ' + JSON.stringify(desktopSearchAudit));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() => !document.querySelector('.bt-secondary-nav')?.classList.contains('bt-discovery-search-open'));
  await page.setViewportSize({ width: 360, height: 800 });
  await page.waitForTimeout(100);
  if (await page.locator('.bt-secondary-nav').isVisible()) throw new Error('Secondary navbar must remain hidden at mobile width');
  await page.locator('#btDestination').selectOption('region:south');
  await page.locator('#btSearchForm button').click();
  await page.waitForURL(/page=discovery/);
  console.log('PASS homepage shared shell, locale and mobile menu plus hero destination search');
  await page.goto('http://127.0.0.1:4173/admin/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#login-form');
  if (!(await page.locator('.auth-brand').innerText()).includes('BALI TRANS')) throw new Error('Admin application must use the Bali Trans identity');
  if (!(await page.locator('#auth-screen').isVisible()) || !(await page.locator('#login-form').isVisible())) throw new Error('Admin application must open on its protected sign-in screen');
  const adminLayout = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth, manifest: document.querySelector('link[rel="manifest"]')?.getAttribute('href') }));
  if (adminLayout.width > adminLayout.viewport + 2 || adminLayout.manifest !== './manifest.webmanifest') throw new Error('Admin app mobile layout or install manifest is invalid: ' + JSON.stringify(adminLayout));
  await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.getRegistrations().then(items => items.length > 0));
  console.log('PASS mobile admin app sign-in, Bali Trans branding, install manifest and service worker');
  await checkRoute('destination hub', '?page=destinations', 'Explore Bali’s Destinations');
  await page.waitForSelector('.destination-hub__filter[data-destination-filter="all"]');
  await page.waitForFunction(() => document.querySelector('.destination-hub__card'));
  const destinationHubChecks = await page.evaluate(() => ({
    allCount: document.querySelector('[data-destination-filter="all"] small')?.textContent,
    beachCount: document.querySelector('[data-destination-filter="beach"] small')?.textContent,
    cardHref: document.querySelector('.destination-hub__card')?.getAttribute('href'),
    stickyPosition: getComputedStyle(document.querySelector('.destination-hub__filter-wrap')).position,
    stickyTop: getComputedStyle(document.querySelector('.destination-hub__filter-wrap')).top
  }));
  if (destinationHubChecks.allCount !== '1' || destinationHubChecks.beachCount !== '1') {
    throw new Error('Destination Hub published counts are incorrect: ' + JSON.stringify(destinationHubChecks));
  }
  if (destinationHubChecks.cardHref !== '?page=blog-read&item=pantai-kuta-bali') {
    throw new Error('Destination card must link to its published article: ' + JSON.stringify(destinationHubChecks));
  }
  if (destinationHubChecks.stickyPosition !== 'sticky' || destinationHubChecks.stickyTop !== '60px') {
    throw new Error('Mobile category rail is not sticky below the mobile navbar: ' + JSON.stringify(destinationHubChecks));
  }
  await page.locator('[data-destination-filter="temple"]').click();
  if (!(await page.getByText('No published destinations yet').isVisible())) {
    throw new Error('Empty destination category must display its empty state');
  }
  await page.locator('[data-destination-filter="latest"]').click();
  if (await page.locator('.destination-hub__card').count() !== 1) {
    throw new Error('Latest must show the published destination from Master data');
  }
  console.log('PASS Destination Hub category counts, sticky mobile rail, Latest ordering, article link and empty state');
  await checkRoute('about', '?page=about', 'A simpler way');
  await checkRoute('contact', '?page=contact', 'Let’s talk');
  await checkRoute('help centre', '?page=help', 'How can we help?');
  await checkRoute('FAQ guide', '?page=help-topic&item=faq', 'Frequently asked questions');
  await checkRoute('terms and conditions', '?page=terms', 'Terms and conditions');
  await checkRoute('privacy policy', '?page=privacy', 'Privacy policy');
  await checkRoute('partner enquiries', '?page=partners', 'Local partners');
  await checkRoute('account access', '?page=account', 'Welcome back');
  await checkRoute('package catalogue', '?page=packages', 'Tours & Activities');
  await checkRoute('North Bali region', '?page=discovery&item=region%3Anorth', 'Explore North Bali');
  await checkRoute('valid package detail', '?page=detail&item=lovina-dolphin-tour', 'Bali Dolphin Tour');
  await checkRoute('article list', '?page=blog', 'Plan Your Dream Trip to Bali');
  await checkRoute('article detail', '?page=blog-read&item=pantai-kuta-bali', 'Pantai Kuta Bali');
  if (await page.locator('#article-sources-title').count() !== 1) throw new Error('Existing article detail is missing its source list');
  await checkRoute('Nusa Islands region', '?page=discovery&item=region%3Anusa', 'Explore the Nusa Islands');
  await page.goto('http://127.0.0.1:4173/private-transport.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  await page.evaluate(() => { window.__capturedWhatsApp = []; window.open = (url) => { window.__capturedWhatsApp.push(String(url)); return null; }; });
  await page.locator('#pickup').fill('Kuta family hotel');
  await page.locator('#destination').fill('Ubud and North Bali');
  const startDate = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 2); return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-'); });
  const endDate = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 5); return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-'); });
  await page.locator('#startDate').fill(startDate);
  await page.locator('#endDate').fill(endDate);
  await page.locator('#startTime').fill('10:30');
  await page.locator('#endTime').fill('18:00');
  await page.locator('#passengers').selectOption({ label: '3 passengers' });
  await page.locator('#notes').fill('Please quote a child seat.');
  if (!(await page.locator('#durationValue').textContent()).includes('3 days')) throw new Error('Private transport should calculate the selected date range');
  await page.locator('#transportForm button[type="submit"]').click();
  await page.waitForFunction(() => window.__capturedWhatsApp && window.__capturedWhatsApp.length === 1);
  const privateTransportRequest = await page.evaluate(() => window.__capturedWhatsApp[0]);
  const privateTransportUrl = new URL(privateTransportRequest);
  const privateTransportMessage = privateTransportUrl.searchParams.get('text') || '';
  if (privateTransportUrl.hostname !== 'wa.me' || privateTransportUrl.pathname !== '/628218187917') throw new Error('Private transport must target the configured WhatsApp number');
  for (const detail of ['Kuta family hotel', 'Ubud and North Bali', startDate, endDate, '3 days', '10:30', '18:00', '3 passengers', 'Please quote a child seat.']) { if (!privateTransportMessage.includes(detail)) throw new Error('Private transport WhatsApp message is missing: ' + detail); }
  console.log('PASS private transport date-range duration and WhatsApp availability request');

  await checkRoute('Kelingking Beach article', '?page=blog-read&item=nusa-penida-kelingking-beach', 'Kelingking Beach: Viewpoints, Access and Safety');
  if (await page.locator('#article-sources-title').count() !== 1) throw new Error('Kelingking article is missing its source list');
  await checkRoute('Crystal Bay article', '?page=blog-read&item=nusa-penida-crystal-bay', 'Crystal Bay: Coastal Views and Marine Activities');
  if (await page.locator('#article-sources-title').count() !== 1) throw new Error('Crystal Bay article is missing its source list');
  await checkRoute('Diamond Beach article', '?page=blog-read&item=nusa-penida-diamond-beach', 'Diamond Beach: Access, Views and Safety');
  if (await page.locator('#article-sources-title').count() !== 1) throw new Error('Diamond Beach article is missing its source list');
  await checkRoute('Atuh Beach article', '?page=blog-read&item=nusa-penida-atuh-beach', 'Atuh Beach: A Guide to Nusa Penida’s Eastern Coast');
  if (await page.locator('#article-sources-title').count() !== 1) throw new Error('Atuh Beach article is missing its source list');
  await page.goto('http://127.0.0.1:4173/?page=discovery&item=region%3Anusa', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#appContainer h1'));
  await page.getByRole('button', { name: 'Explore destination' }).first().click();
  await page.waitForFunction(() => new URLSearchParams(location.search).get('item') === 'place:kelingking-beach');
  await page.waitForFunction(() => document.querySelector('#appContainer h1, #appContainer h2')?.textContent.includes('Kelingking Beach'));
  console.log('PASS Nusa region card opens its matching destination detail');
  await checkRoute('cart', '?page=cart', 'Cart');
  await checkRoute('checkout', '?page=checkout', 'Vehicle & optional activities');

  await page.goto('http://127.0.0.1:4173/booking-form.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#guestBookingForm');
  if ((await page.locator('#summaryService').textContent()).trim() !== 'Airport transfer' || await page.locator('#flightField').evaluate(el => el.hidden) || !(await page.locator('#adultsField').evaluate(el => el.hidden))) throw new Error('Default shared booking form must preserve Airport Transfer fields');
  console.log('PASS shared booking form defaults to the Airport Transfer field configuration');

  await page.goto('http://127.0.0.1:4173/?page=detail&item=lovina-dolphin-tour', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#appContainer h1')?.textContent.includes('Dolphin Tour'));
  await page.getByRole('button', { name: /Book this package/ }).first().click();
  await page.waitForURL(url => url.pathname.endsWith('/booking-form.html'));
  await page.waitForSelector('#guestBookingForm');
  if ((await page.locator('#summaryService').textContent()).trim() !== 'Bali Dolphin Tour' || await page.locator('#adultsField').evaluate(el => el.hidden) || !(await page.locator('#flightField').evaluate(el => el.hidden)) || !(await page.locator('#terminalField').evaluate(el => el.hidden))) throw new Error('Tour service adapter must show guest fields and hide airport-only fields');
  const dolphinDate = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 4); return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-'); });
  await page.locator('#travelDate').fill(dolphinDate);
  await page.locator('#destination').fill('Kuta family hotel');
  await page.locator('#adults').selectOption('2');
  await page.getByRole('button', { name: /Continue to guest details/ }).click();
  await page.locator('[name="bookerName"]').fill('Browser Test Guest');
  await page.locator('[name="bookerEmail"]').fill('guest@example.com');
  await page.locator('[name="bookerPhone"]').fill('+628123456789');
  await page.locator('[name="terms"]').check();
  await page.route('https://wa.me/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>WhatsApp request captured</title>' }));
  await page.getByRole('button', { name: /Send request via WhatsApp/ }).click();
  await page.waitForURL(url => url.hostname === 'wa.me' && url.pathname === '/628218187917');
  const dolphinRequestUrl = new URL(page.url());
  const dolphinRequestMessage = dolphinRequestUrl.searchParams.get('text') || '';
  if (dolphinRequestUrl.hostname !== 'wa.me' || dolphinRequestUrl.pathname !== '/628218187917') throw new Error('Dolphin tour request must use the shared WhatsApp number');
  for (const detail of ['BALI TRANS | BOOKING REQUEST', 'Bali Dolphin Tour', 'All-Inclusive Tour', dolphinDate, 'Kuta family hotel', 'Browser Test Guest', 'guest@example.com', 'This is a booking request, not a confirmed reservation.']) { if (!dolphinRequestMessage.includes(detail)) throw new Error('Dolphin tour request is missing or misstates: ' + detail); }
  console.log('PASS Dolphin Tour uses the shared booking-form template and carries tour, guest and pickup details to WhatsApp');
  await checkRoute('photo credits', '?page=image-credits', 'Photo credits');
  await checkRoute('unknown page', '?page=unknown-page', 'We couldn’t find that page');
  await checkRoute('unknown discovery item', '?page=discovery&item=place%3Aunknown', 'We couldn’t find that page');
  await checkRoute('unknown article ID', '?page=blog-read&item=unknown-article', 'We couldn’t find that page');
  await checkRoute('unknown package ID', '?page=detail&item=unknown-package', 'We couldn’t find that page');

  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#appContainer h1, #appContainer h2, #appContainer h3'));
  await page.evaluate(() => navigateTo('blog'));
  await page.waitForFunction(() => new URLSearchParams(location.search).get('page') === 'blog');
  await page.goBack();
  await page.waitForFunction(() => !new URLSearchParams(location.search).has('page'));
  await page.goForward();
  await page.waitForFunction(() => new URLSearchParams(location.search).get('page') === 'blog');
  console.log('PASS browser Back/Forward navigation');

  await page.goto('http://127.0.0.1:4173/transport-service.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  await page.waitForSelector('.bt-site-footer');
  const shellCheck = await page.evaluate(() => {
    const header = document.querySelectorAll('.bt-site-header');
    const footer = document.querySelectorAll('.bt-site-footer');
    const main = document.querySelector('main');
    const topbar = document.getElementById('countdownTimer')?.parentElement?.parentElement;
    return {
      headers: header.length,
      footers: footer.length,
      headerBeforeMain: !!(main && header[0].compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING),
      topbarBeforeHeader: !!(topbar && topbar.compareDocumentPosition(header[0]) & Node.DOCUMENT_POSITION_FOLLOWING),
      viewport: window.innerWidth,
      width: document.documentElement.scrollWidth
    };
  });
  if (shellCheck.headers !== 1 || shellCheck.footers !== 1) throw new Error('Standalone page must have exactly one shared header and footer');
  if (!shellCheck.headerBeforeMain || !shellCheck.topbarBeforeHeader) throw new Error('Shared header order is incorrect on standalone page');
  if (shellCheck.width > shellCheck.viewport + 2) throw new Error('Standalone transport page has horizontal overflow');
  await page.locator('#headerSearchButton').click();
  await page.locator('#headerSearchInput').fill('North Bali');
  await page.locator('#btSearchForm').press('Enter');
  await page.waitForFunction(() => location.pathname.endsWith('/index.html') && new URLSearchParams(location.search).get('q') === 'North Bali');
  await page.waitForFunction(() => document.querySelector('#searchResultsDropdown')?.textContent.includes('North Bali'));
  console.log('PASS search from standalone pages returns to matching homepage results');

  await page.goto('http://127.0.0.1:4173/transport-service.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  await page.locator('#mobileMenuButton').click();
  const menuState = await page.evaluate(() => ({ className: document.querySelector('#mobileMenuPanel')?.className, expanded: document.querySelector('#mobileMenuButton')?.getAttribute('aria-expanded'), display: getComputedStyle(document.querySelector('#mobileMenuPanel')).display, height: document.querySelector('#mobileMenuPanel').getBoundingClientRect().height }));
  if (!(await page.locator('#mobileMenuPanel').isVisible())) throw new Error('Shared mobile navigation did not open: ' + JSON.stringify(menuState));
  await page.mouse.click(2, 790);
  if (await page.locator('#mobileMenuPanel').isVisible()) throw new Error('Shared mobile navigation did not close after an outside click');
  await page.locator('#mobileMenuButton').click();
  await page.getByRole('link', { name: 'Travel guides' }).last().click();
  await page.waitForURL('**/index.html?page=blog');
  console.log('PASS shared shell, outside-click close and working travel-guide route');


  await page.goto('http://127.0.0.1:4173/index.html?page=contact', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#contactEnquiryForm'));
  await page.evaluate(() => { window.__capturedWhatsApp = []; window.open = (url) => { window.__capturedWhatsApp.push(String(url)); return null; }; });
  await page.locator('#contactName').fill('Browser Test Guest');
  await page.locator('#contactEmail').fill('guest@example.com');
  await page.locator('#contactService').selectOption({ label: 'Private transport' });
  await page.locator('#contactMessage').fill('Please quote a private car from Kuta to Ubud.');
  await page.locator('#contactEnquiryForm button[type="submit"]').click();
  await page.waitForFunction(() => window.__capturedWhatsApp && window.__capturedWhatsApp.length === 1);
  const contactRequest = await page.evaluate(() => window.__capturedWhatsApp[0]);
  const contactUrl = new URL(contactRequest);
  const contactMessage = contactUrl.searchParams.get('text') || '';
  if (contactUrl.hostname !== 'wa.me' || contactUrl.pathname !== '/628218187917') throw new Error('Contact enquiry must target the configured WhatsApp number');
  for (const detail of ['Browser Test Guest', 'guest@example.com', 'Private transport', 'Please quote a private car from Kuta to Ubud.']) { if (!contactMessage.includes(detail)) throw new Error('Contact WhatsApp message is missing: ' + detail); }
  console.log('PASS Contact enquiry opens configured WhatsApp with guest details');

  const quoteFormCases = [
    { route: 'bali-intercity-transfer.html', service: 'Bali Intercity Transfer', fields: { pickup: 'Kuta family hotel', destination: 'Ubud family hotel' } },
    { route: 'bali-port-transfer.html', service: 'Bali Port Transfer', fields: { port: 'Padangbai Harbour', route: 'Ubud family hotel' } },
    { route: 'bali-private-day-tour.html', service: 'Bali Private Day Tour', fields: { pickup: 'Kuta family hotel', places: 'Uluwatu Temple and Jimbaran Bay' } }
  ];
  for (const item of quoteFormCases) {
    await page.goto('http://127.0.0.1:4173/' + item.route, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => { window.__capturedWhatsApp = []; window.open = (url) => { window.__capturedWhatsApp.push(String(url)); return null; }; });
    await page.locator('#date').fill(nextDay);
    await page.locator('#time').fill('10:00');
    for (const [id, value] of Object.entries(item.fields)) {
      const field = page.locator('#' + id);
      if (await field.evaluate(el => el.tagName === 'SELECT')) await field.selectOption({ label: value });
      else await field.fill(value);
    }
    await page.locator('#tripForm button[type="submit"]').click();
    await page.waitForFunction(() => window.__capturedWhatsApp && window.__capturedWhatsApp.length === 1);
    const requestUrl = new URL(await page.evaluate(() => window.__capturedWhatsApp[0]));
    const requestMessage = requestUrl.searchParams.get('text') || '';
    if (requestUrl.hostname !== 'wa.me' || requestUrl.pathname !== '/628218187917') throw new Error(item.route + ': request must use the shared WhatsApp number');
    if (!requestMessage.includes(item.service)) throw new Error(item.route + ': WhatsApp request is missing its service name');
    for (const value of Object.values(item.fields)) if (!requestMessage.includes(value)) throw new Error(item.route + ': WhatsApp request is missing ' + value);
  }
  console.log('PASS intercity, port and day-tour enquiry forms use the shared WhatsApp number and preserve entered details');

  await page.goto('http://127.0.0.1:4173/watersport-tanjung-benoa.html', { waitUntil: 'domcontentloaded' });
  const penyuLink = page.locator('a[href*="watersport-glass-bottom-boat-pulau-penyu.html"]').first();
  if (!(await penyuLink.count())) throw new Error('Watersport catalogue is missing the Glass Bottom Boat + Pulau Penyu detail link');
  await penyuLink.click();
  await page.waitForURL('**/watersport-glass-bottom-boat-pulau-penyu.html*', { waitUntil: 'domcontentloaded', timeout: 15000 });
  if (!(await page.locator('h1').first().innerText()).includes('Glass Bottom Boat')) {
    throw new Error('Pulau Penyu card opened the wrong activity detail');
  }
  console.log('PASS Pulau Penyu card opens its matching detail page');

  await page.goto('http://127.0.0.1:4173/watersport-checkout.html?product=glass-bottom-boat', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#product')?.value === 'glass-bottom-boat');
  if (await page.locator('.bt-site-header, .bt-site-footer, .brand').count()) throw new Error('Watersport checkout must remain form-only without site shell or logo');
  const watersportWidth = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  if (watersportWidth.width > watersportWidth.viewport + 2) throw new Error('Watersport checkout has horizontal overflow: ' + JSON.stringify(watersportWidth));
  if (!(await page.locator('#activityDate').getAttribute('min'))) throw new Error('Watersport checkout must set a minimum activity date');
  await page.locator('input[name="forSomeone"]').check();
  if (!(await page.locator('[data-guest-fields]').first().isVisible())) throw new Error('Watersport checkout did not reveal guest fields for someone-else bookings');
  await page.locator('input[name="forSomeone"]').uncheck();
  if (await page.locator('[data-guest-fields]').first().isVisible()) throw new Error('Watersport checkout did not hide guest fields for self bookings');
  await page.locator('#product').selectOption('package');
  if (!(await page.locator('[data-package-wrap]').isVisible()) || await page.locator('#quantity').getAttribute('min') !== '2') {
    throw new Error('Watersport package selection did not show package fields or enforce the minimum participant count');
  }
  console.log('PASS watersport checkout query selection, guest toggle, package rules and clean layout');

  await page.goto('http://127.0.0.1:4173/bali-airport-transfer-checkout.html', { waitUntil: 'domcontentloaded' });
  if (await page.locator('.bt-site-header, .bt-site-footer, .brand').count()) throw new Error('Airport checkout must not show the site shell or logo');
  if (!(await page.locator('.back-link').isVisible())) throw new Error('Airport checkout must retain a clear Back control');
  const futureDate = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 1); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); });
  await page.locator('#date').fill(futureDate);
  await page.locator('#address').fill('Kuta');
  await page.locator('#flight').fill('QZ 506');
  await page.locator('#nextButton').click();
  await page.waitForFunction(() => document.querySelector('#step2') && !document.querySelector('#step2').hidden);
  await page.locator('label.payment-option').filter({ hasText: 'For someone else' }).click();
  if (!(await page.locator('#guestFields').isVisible()) || !(await page.locator('#guestName').evaluate(el => el.required))) {
    throw new Error('Airport checkout did not enable required guest details for someone-else bookings');
  }
  await page.locator('label.payment-option').filter({ hasText: 'For myself' }).click();
  if (await page.locator('#guestFields').isVisible() || await page.locator('#guestName').evaluate(el => el.required)) {
    throw new Error('Airport checkout did not reset guest fields for self bookings');
  }
  const airportWidth = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  if (airportWidth.width > airportWidth.viewport + 2) throw new Error('Airport checkout has horizontal overflow: ' + JSON.stringify(airportWidth));
  console.log('PASS airport checkout clean layout and self/guest validation');

  await page.goto('http://127.0.0.1:4173/bali-airport-transfer.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  if (await page.locator('.bt-service-tab, .bt-car-carousel, .bt-fleet-section, .bt-meal-stop').count()) throw new Error('Airport transfer page must not show service/vehicle carousels or meal add-ons inside the availability filter');
  const airportMin = await page.locator('#btDate').getAttribute('min');
  if (!airportMin || await page.locator('#btDate').inputValue() < airportMin) throw new Error('Airport search must default to a date at least three days ahead');
  if (!(await page.locator('input[name="btDirection"][value="from"]').count()) || !(await page.locator('input[name="btDirection"][value="to"]').count())) throw new Error('Airport transfer must offer both directions');
  if (await page.locator('#btDateGuide, #btDateNote, .bt-date-guide').count()) throw new Error('Airport search filter must not display schedule dates; availability dates belong on vehicle cards only');
  const fleetNames = ['Wuling Confero', 'Toyota Avanza', 'R3', 'Toyota Innova Reborn', 'Toyota Innova Zenix', 'Toyota HiAce Commuter', 'Toyota HiAce Premio'];
  const fleetText = await page.locator('#btFleetShowcase').innerText();
  for (const name of fleetNames) if (!fleetText.includes(name)) throw new Error('Airport fleet showcase missing: ' + name);
  if (await page.locator('#btFleetShowcase .bt-card-date-chips .bt-date-chip').count() < 7) throw new Error('Each airport vehicle card must include a compact date guide');
  // Deep regression check: the catalogue itself must be a horizontal carousel,
  // distinct from the photo gallery inside each card.
  const savedViewport = page.viewportSize() || { width: 1280, height: 900 };
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);
  const fleetLayout = await page.locator('#btFleetShowcase #btFleetSliderTrack').evaluate(track => {
    const cards = [...track.querySelectorAll(':scope > .bt-fleet-card')];
    const first = cards[0]?.getBoundingClientRect();
    const second = cards[1]?.getBoundingClientRect();
    const style = getComputedStyle(track);
    return {
      display: style.display,
      flexWrap: style.flexWrap,
      cardCount: cards.length,
      scrollWidth: track.scrollWidth,
      clientWidth: track.clientWidth,
      firstTop: first?.top,
      secondTop: second?.top,
      firstLeft: first?.left,
      secondLeft: second?.left
    };
  });
  if (fleetLayout.display !== 'flex' || fleetLayout.flexWrap !== 'nowrap' || fleetLayout.cardCount !== 7 ||
      fleetLayout.scrollWidth <= fleetLayout.clientWidth ||
      Math.abs(fleetLayout.firstTop - fleetLayout.secondTop) > 2 ||
      fleetLayout.secondLeft <= fleetLayout.firstLeft) {
    throw new Error('Airport fleet must be a horizontally scrolling single-row carousel on mobile: ' + JSON.stringify(fleetLayout));
  }
  await page.locator('#btFleetShowcase #btFleetSliderTrack').evaluate(track => { track.scrollLeft = track.clientWidth * 0.75; });
  await page.waitForTimeout(50);
  if (await page.locator('#btFleetShowcase #btFleetSliderTrack').evaluate(track => track.scrollLeft) <= 0) {
    throw new Error('Airport fleet carousel must respond to horizontal scrolling');
  }
  await page.setViewportSize(savedViewport);
  await page.locator('input[name="btDirection"][value="to"]').check();
  if (!(await page.locator('#btTerminalField').isHidden())) throw new Error('Airport terminal field should hide for trips to the airport');
  await page.locator('input[name="btDirection"][value="from"]').check();
  await page.locator('#btDestination').fill('Ubud');
  await page.locator('#btAvailabilityForm button[type="submit"]').click();
  await page.waitForFunction(() => document.querySelector('#btAvailabilityResult')?.textContent.includes('Vehicle options for your journey'));
  if (!(await page.locator('#btAvailabilityResult .bt-results-group').count())) throw new Error('Airport search must group results by regular, premium and van category');
  if (!(await page.locator('#btAvailabilityResult [data-book-car]').first().isVisible())) throw new Error('Airport search must show a per-vehicle booking CTA');
  const searchTrack = page.locator('#btAvailabilityResult .bt-results-list').first();
  const searchLayout = await searchTrack.evaluate(el => ({display:getComputedStyle(el).display,wrap:getComputedStyle(el).flexWrap,overflow:getComputedStyle(el).overflowX,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,cards:el.querySelectorAll('.bt-result-vehicle').length}));
  if (searchLayout.display !== 'flex' || searchLayout.wrap !== 'nowrap' || searchLayout.overflow === 'visible' || searchLayout.cards < 2 || searchLayout.scrollWidth <= searchLayout.clientWidth) throw new Error('Airport search results must form a responsive horizontal carousel');
  if (!(await page.locator('#btAvailabilityResult .bt-result-trip-date').first().isVisible())) throw new Error('Each airport search result card must show the selected trip date and time full-width');
  if (await page.locator('#btAvailabilityResult .bt-date-status-legend').count()) throw new Error('Airport vehicle cards must not show the small bookable/not-bookable legend');
  await page.locator('#btAvailabilityResult [data-book-car]').first().click();
  await page.waitForURL('**/booking-form.html?**');
  if (await page.locator('.bt-site-header, .bt-site-footer, .booking-footer').count()) throw new Error('Booking form must not show the global navbar or footer');
  if (!(await page.locator('#summaryVehicle').textContent()).includes('Wuling Confero') || !(await page.locator('#summaryLocation').textContent()).includes('Ubud') || !(await page.locator('#summaryDate').textContent()).length) throw new Error('Airport booking form must preserve selected vehicle, destination and date');
  console.log('PASS airport transfer filter, three-day booking rule, fleet display, date guide, category results and clean booking form');

  await page.goto('http://127.0.0.1:4173/car-rental.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  if (await page.locator('.bt-service-tab').count() !== 4 || await page.locator('.bt-car-card').count() !== 10) {
    throw new Error('Car rental page must show four service tabs and ten vehicle cards');
  }
  const rentalMin = await page.locator('#rentalDate').getAttribute('min');
  if (!rentalMin || await page.locator('#rentalDate').inputValue() < rentalMin) throw new Error('Car rental must default to a date at least two days ahead');
  for (const label of ['All Car', 'Regular Car', 'Premium Car', 'Minivan / Minibus']) if (!(await page.getByRole('button', { name: label, exact: true }).count())) throw new Error('Rental vehicle category missing: ' + label);
  if (!(await page.locator('#rentalPassengers option[value="15"]').count())) throw new Error('Rental passenger selector must support groups up to 15');
  await page.locator('#rentalPassengers').selectOption('6');
  if (!(await page.locator('[data-rental-class="minivan"].is-active').count())) throw new Error('Six rental passengers must automatically select Minivan / Minibus');
  if (await page.locator('#btRentalCarousel .bt-car-card:visible').count() !== 1 || !(await page.locator('#btRentalCarousel [data-car="Toyota HiAce"]:visible').count())) throw new Error('Six rental passengers must see the minivan option only');
  await page.locator('#rentalPassengers').selectOption('2');
  if (!(await page.locator('[data-rental-class="all"].is-active').count())) throw new Error('Changing back to fewer than six rental passengers must restore All Car');
  await page.locator('#rentalPickup').fill('Seminyak hotel');
  await page.locator('#btRentalForm button[type="submit"]').click();
  await page.waitForFunction(() => document.querySelector('#rentalAvailabilityResult')?.textContent.includes('vehicles available'));
  const rentalBookButton = page.locator('#rentalAvailabilityResult [data-book-rental]').first();
  if (!(await rentalBookButton.isVisible())) throw new Error('Car rental search must show a per-vehicle booking CTA');
  await rentalBookButton.click();
  await page.waitForURL('**/booking-form.html?**');
  if (await page.locator('.bt-site-header, .bt-site-footer, .booking-footer').count()) throw new Error('Rental booking form must not show the global navbar or footer');
  if (!(await page.locator('#summaryVehicle').textContent()).includes('Toyota Avanza') || !(await page.locator('#summaryLocation').textContent()).includes('Seminyak hotel') || !(await page.locator('#summaryDuration').textContent()).includes('8 hours')) throw new Error('Rental booking form must preserve vehicle, pickup and duration');
  console.log('PASS rental vehicle CTA opens clean booking form with trip details preserved');

  const standalonePages = [
    'car-rental.html', 'sewa-mobil-bali.html', 'bali-adventure-activities.html', 'bali-airport-transfer.html',
    'bali-intercity-transfer.html', 'bali-port-transfer.html',
    'bali-private-day-tour.html', 'private-transport.html',
    'terms-and-conditions.html', 'transport-service.html',
    'watersport-banana-boat.html', 'watersport-flyboard-tanjung-benoa.html',
    'watersport-flying-fish-donut-boat.html', 'watersport-flying-fish-tanjung-benoa.html',
    'watersport-glass-bottom-boat-pulau-penyu.html', 'watersport-jet-ski.html',
    'watersport-paket-2-aktivitas.html', 'watersport-paket-3-aktivitas.html',
    'watersport-paket-watersport-wisata-laut.html', 'watersport-parasailing.html',
    'watersport-rolling-donut-tanjung-benoa.html', 'watersport-scuba-diving-tanjung-benoa.html',
    'watersport-sea-walker-snorkeling.html', 'watersport-sea-walker-tanjung-benoa.html',
    'watersport-snorkeling-tanjung-benoa.html', 'watersport-tanjung-benoa.html',
    'watersport-wakeboard-tanjung-benoa.html'
  ];
  await page.setViewportSize({ width: 360, height: 800 });
  for (const route of standalonePages) {
    await page.goto('http://127.0.0.1:4173/' + route, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header[data-ready="true"]');
    const audit = await page.evaluate(() => {
      const header = document.querySelector('.bt-site-header');
      const brand = header?.querySelector('.bt-home-brand');
      const actions = header?.querySelector('.bt-home-header-actions');
      const rect = el => { const r=el?.getBoundingClientRect(); return r ? {left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)} : null; };
      return {
      headerBox: rect(header), brandBox: rect(brand), actionsBox: rect(actions),
      headers: document.querySelectorAll('.bt-site-header').length,
      footers: document.querySelectorAll('.bt-site-footer').length,
      width: document.documentElement.scrollWidth,
      viewport: window.innerWidth
      };
    });
    if (audit.headers !== 1 || audit.footers !== 1) throw new Error(route + ': expected exactly one shared header and footer');
    if (audit.width > audit.viewport + 2) throw new Error(route + ': horizontal overflow (' + audit.width + 'px vs ' + audit.viewport + 'px)');
    if (route === 'sewa-mobil-bali.html' &&
        (!audit.headerBox || audit.headerBox.left < -1 || audit.headerBox.right > audit.viewport + 1 ||
         !audit.brandBox || audit.brandBox.left < 0 || !audit.actionsBox || audit.actionsBox.right > audit.viewport + 1)) {
      throw new Error('Sewa Mobil Bali header/logo/actions are shifted outside the 360px viewport: ' + JSON.stringify(audit));
    }
  }
  console.log('PASS shared shell and 360px overflow audit across ' + standalonePages.length + ' standalone pages');

  await page.goto('http://127.0.0.1:4173/watersport-jet-ski.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  if (await page.locator('.bt-site-header').count() !== 1 || await page.locator('.bt-site-footer').count() !== 1) {
    throw new Error('Watersport detail must use one shared site shell');
  }
  await page.goto('http://127.0.0.1:4173/watersport-checkout.html', { waitUntil: 'domcontentloaded' });
  if (await page.locator('.bt-site-header, .bt-site-footer').count() !== 0) throw new Error('Watersport checkout must remain distraction-free without global shell');
  await page.goto('http://127.0.0.1:4173/bali-airport-transfer-checkout.html', { waitUntil: 'domcontentloaded' });
  if (await page.locator('.bt-site-header, .bt-site-footer').count() !== 0) throw new Error('Airport checkout must remain distraction-free without global shell');
  console.log('PASS shared shell on service details and clean checkout layouts');

  await page.goto('http://127.0.0.1:4173/transport-service.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.bt-site-header[data-ready="true"]');
  await page.locator('#localeButton').click();
  if (await page.locator('#localeMenu [data-locale]').count() !== 2) {
    throw new Error('Language menu must contain exactly English and Indonesian');
  }
  await page.locator('#localeMenu [data-locale="en"]').click();
  await page.waitForFunction(() => location.pathname.endsWith('/index.html') && localStorage.getItem('baliTransLanguage') === 'en');
  await page.waitForFunction(() => document.querySelector('#localeCurrentCode')?.textContent.trim() === 'EN');
  if (await page.locator('.bt-site-header').count() !== 1 || await page.locator('#localeButton #localeCurrentCode').count() !== 1) {
    throw new Error('English selection duplicated the shared header or language label');
  }
  await page.locator('#localeButton').click();
  await page.locator('#localeMenu [data-locale="id"]').click();
  await page.waitForFunction(() => localStorage.getItem('baliTransLanguage') === 'id');
  await page.waitForFunction(() => document.querySelector('#localeCurrentCode')?.textContent.trim() === 'ID');
  if (await page.locator('#localeMenu [data-locale]').count() !== 2) {
    throw new Error('Language menu changed unexpectedly after switching back to Indonesian');
  }
  console.log('PASS English/Indonesian switching, persisted locale, and single shared header');

  if (pageErrors.length) throw new Error('Browser JavaScript errors: ' + pageErrors.join(' | '));
  console.log('PASS no uncaught browser JavaScript errors');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
