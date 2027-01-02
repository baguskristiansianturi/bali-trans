import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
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
const homepage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const bedugul = await browser.newPage({ viewport: { width: 1280, height: 900 } });

async function waitForSharedShell(page, label) {
  await page.waitForSelector('.bt-site-header', { timeout: 20000 });
  await page.waitForSelector('.bt-secondary-nav', { timeout: 20000 });
  if (!await page.locator('.bt-site-footer').count()) throw new Error(label + ': shared footer was not mounted');
}
async function heroAudit(page, selector) {
  return page.evaluate((rootSelector) => {
    const root = document.querySelector(rootSelector);
    const image = root.querySelector('.bt-hero-bg');
    const shell = root.querySelector('.bt-hero-copy');
    const content = root.querySelector('.bt-hero-content');
    const heading = root.querySelector('h1');
    const paragraph = content.querySelector(':scope > p');
    const headerShell = document.querySelector('.bt-site-header .bt-shell');
    const footerShell = document.querySelector('.bt-site-footer .bt-footer-inner');
    const style = node => getComputedStyle(node);
    const rect = node => { const box = node.getBoundingClientRect(); const computed = getComputedStyle(node); const left = box.left + parseFloat(computed.paddingLeft); const right = box.right - parseFloat(computed.paddingRight); return { left, right, width: right - left }; };
    return {
      minHeight: style(root).minHeight,
      actualHeight: root.getBoundingClientRect().height,
      alignItems: style(root).alignItems,
      display: style(root).display,
      overflow: style(root).overflow,
      imageFit: style(image).objectFit,
      imagePosition: style(image).objectPosition,
      overlay: getComputedStyle(root, '::after').backgroundImage,
      shellWidth: shell.getBoundingClientRect().width - parseFloat(style(shell).paddingLeft) - parseFloat(style(shell).paddingRight),
      shellLeft: shell.getBoundingClientRect().left + parseFloat(style(shell).paddingLeft),
      shellRight: shell.getBoundingClientRect().right - parseFloat(style(shell).paddingRight),
      contentLeft: content.getBoundingClientRect().left,
      headerShell: rect(headerShell),
      footerShell: rect(footerShell),
      heroRect: rect(root),
      diagnostics: { innerWidth: window.innerWidth, clientWidth: document.documentElement.clientWidth, bodyWidth: document.body.getBoundingClientRect().width, mainWidth: document.querySelector('.bedugul-landing-page')?.getBoundingClientRect().width, heroWidth: root.getBoundingClientRect().width, heroLeft: root.getBoundingClientRect().left, heroPaddingLeft: style(root).paddingLeft, heroPaddingRight: style(root).paddingRight, shellOuterWidth: shell.getBoundingClientRect().width, shellComputedWidth: style(shell).width, shellMarginLeft: style(shell).marginLeft, shellMarginRight: style(shell).marginRight, gutter: getComputedStyle(document.documentElement).getPropertyValue('--bt-shell-gutter').trim(), shellGutter: style(shell).getPropertyValue('--bt-shell-gutter'), parentWidth: shell.parentElement.getBoundingClientRect().width, matchedRules: [...document.styleSheets].flatMap(sheet => { try { return [...sheet.cssRules].filter(rule => rule.selectorText && /bt-wrap|bt-hero-copy|bedugul-landing-page/.test(rule.selectorText)).map(rule => rule.selectorText + ' { ' + rule.style.cssText + ' }'); } catch { return []; } }) },
      shellPaddingTop: style(shell).paddingTop,
      shellPaddingBottom: style(shell).paddingBottom,
      contentRatio: content.getBoundingClientRect().width / shell.getBoundingClientRect().width,
      headingFamily: style(heading).fontFamily,
      headingSize: style(heading).fontSize,
      headingWeight: style(heading).fontWeight,
      headingLineHeight: style(heading).lineHeight,
      headingMarginTop: style(heading).marginTop,
      headingMarginBottom: style(heading).marginBottom,
      paragraphSize: style(paragraph).fontSize,
      paragraphLineHeight: style(paragraph).lineHeight,
      paragraphMargin: style(paragraph).margin
    };
  }, selector);
}
async function navbarAudit(page) {
  return page.evaluate(() => {
    const header = document.querySelector('.bt-site-header');
    const secondary = document.querySelector('.bt-secondary-nav');
    const menu = document.querySelector('#mobileMenuPanel');
    return {
      headerPosition: getComputedStyle(header).position,
      headerHeight: getComputedStyle(header).height,
      headerMinHeight: getComputedStyle(header).minHeight,
      headerZIndex: getComputedStyle(header).zIndex,
      secondaryDisplay: getComputedStyle(secondary).display,
      secondaryHeight: getComputedStyle(secondary).height,
      hasSearchToggle: !!document.querySelector('.bt-discovery-search-toggle'),
      hasMobileMenu: !!document.querySelector('#mobileMenuButton'),
      hasMobilePanel: !!menu,
      homeViewClass: document.body.classList.contains('bt-home-view'),
      headerBackground: getComputedStyle(header).backgroundImage,
      headerBorderBottom: getComputedStyle(header).borderBottom,
      headerShadow: getComputedStyle(header).boxShadow,
      headerBackdrop: getComputedStyle(header).backdropFilter
    };
  });
}
try {
  await homepage.goto('http://127.0.0.1:4175/index.html', { waitUntil: 'domcontentloaded' });
  await homepage.waitForSelector('.bt-home .bt-hero', { timeout: 20000 });
  await waitForSharedShell(homepage, 'Homepage master');
  await bedugul.goto('http://127.0.0.1:4175/bedugul-tour.html', { waitUntil: 'domcontentloaded' });
  await bedugul.waitForSelector('.one-day-tour-hero .bt-hero-bg');
  await waitForSharedShell(bedugul, 'Bedugul');

  const pageCss = await readFile(path.join(root, 'assets/css/pages/one-day-tour.css'), 'utf8');
  const homeJs = await readFile(path.join(root, 'assets/js/views/home.js'), 'utf8');
  const sharedCss = await readFile(path.join(root, 'assets/css/global-shell.css'), 'utf8');
  assert.doesNotMatch(pageCss, /(?:^|,)\s*\.bt-hero(?:-bg|-copy|-content)?\s*\{/m,
    'One Day Tour stylesheet must not define unscoped homepage master hero rules');
  assert.match(pageCss, /\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.bt-hero-copy\s*\{/,
    'One Day Tour hero adjustments must remain scoped to the shared tour-family root');
  assert.doesNotMatch(pageCss, /dolphin-/i, 'One Day Tour stylesheet must not retain legacy Dolphin Tour selectors');
  assert.doesNotMatch(await readFile(path.join(root, 'assets/js/pages/bedugul-live.js'), 'utf8'), /dolphin-|tour-hero-content|tour-hero-subtitle|tour-hero-facts/, 'One Day Tour CMS script must not retain stale Dolphin hero selectors');
  assert.doesNotMatch(await readFile(path.join(root, 'bedugul-tour.html'), 'utf8'), /assets\/css\/styles\.css/, 'Bedugul must not load the legacy combined stylesheet');
  assert.doesNotMatch(homeJs, /\.bt-home \.bt-hero(?:-bg|-copy|-content)?\s*\{/,
    'Homepage must not keep a second inline hero implementation');
  assert.match(sharedCss, /Homepage master hero — full-bleed background with centered master-width content/,
    'Shared global stylesheet must own the homepage master hero');

  for (const width of [320, 390, 768, 1280]) {
    await homepage.setViewportSize({ width, height: 900 });
    await bedugul.setViewportSize({ width, height: 900 });
    await homepage.waitForTimeout(80);
    await bedugul.waitForTimeout(80);
    const master = await heroAudit(homepage, '.bt-home .bt-hero');
    const actual = await heroAudit(bedugul, '.one-day-tour-hero');
    const spacingAudit = await bedugul.evaluate(() => {
      const pairs = [
        ['Keunggulan ke pengantar', '.tour-benefits', '.tour-description-section', 60],
        ['Pengantar ke destinasi', '.tour-description-section', '.tour-places-section', 60],
        ['Destinasi ke itinerary', '.tour-places-section', '.tour-itinerary-section', 60],
        ['Itinerary ke penawaran', '.tour-itinerary-section', '#tour-pricing', 60],
        ['Penawaran ke alasan dan FAQ', '#tour-pricing', '.tour-why-faq-section', 60],
        ['Alasan dan FAQ ke ulasan', '.tour-why-faq-section', '.tour-reviews-section', 60],
        ['Ulasan ke CTA akhir', '.tour-reviews-section', '.tour-final-cta', 60],
        ['CTA akhir ke tur terkait', '.tour-final-cta', '.tour-related-section', 60],
        ['Tur terkait ke editorial', '.tour-related-section', '.tour-editorial-section', 60],
        ['Editorial ke footer bersama', '.tour-editorial-section', '.bt-site-footer', 50]
      ];
      const hero = document.querySelector('.one-day-tour-hero');
      const breadcrumb = hero.querySelector('.tour-breadcrumb');
      const highlights = document.querySelector('.tour-benefits');
      const breadcrumbOffset = Number((breadcrumb.getBoundingClientRect().top - hero.getBoundingClientRect().top).toFixed(2));
      const heading=hero.querySelector('h1'), description=hero.querySelector('.bt-hero-content > p'), actions=hero.querySelector('.one-day-tour-hero-actions');
      const gap=(next,previous)=>Number((next.getBoundingClientRect().top-previous.getBoundingClientRect().bottom).toFixed(2));
      const titleDescriptionGap=gap(description,heading);
      const descriptionButtonGap=gap(actions,description);
      const buttonBottomGap=Number((hero.getBoundingClientRect().bottom-actions.getBoundingClientRect().bottom).toFixed(2));
      const heroToHighlights = Number((highlights.getBoundingClientRect().top - hero.getBoundingClientRect().bottom).toFixed(2));
      return { breadcrumbOffset, titleDescriptionGap, descriptionButtonGap, buttonBottomGap, heroToHighlights, pairs: pairs.map(([label, previous, next, expected]) => {
        const a=document.querySelector(previous), b=document.querySelector(next);
        return {label,expected,gap:a&&b?Number((b.getBoundingClientRect().top-a.getBoundingClientRect().bottom).toFixed(2)):null};
      }) };
    });
    assert.ok(Math.abs(spacingAudit.breadcrumbOffset-30)<=1, 'Bedugul breadcrumb must sit 30px below Hero top at '+width+'px: '+JSON.stringify(spacingAudit));
    assert.ok(Math.abs(spacingAudit.titleDescriptionGap-15)<=1, 'Bedugul title-to-description gap must be 15px at '+width+'px: '+JSON.stringify(spacingAudit));
    assert.ok(Math.abs(spacingAudit.descriptionButtonGap-20)<=1, 'Bedugul description-to-button gap must be 20px at '+width+'px: '+JSON.stringify(spacingAudit));
    assert.ok(Math.abs(spacingAudit.buttonBottomGap-60)<=1, 'Bedugul button-to-Hero-bottom gap must be 60px at '+width+'px: '+JSON.stringify(spacingAudit));
    assert.ok(Math.abs(spacingAudit.heroToHighlights-40)<=1, 'Bedugul Tour Highlights must start 40px below Hero at '+width+'px: '+JSON.stringify(spacingAudit));
    for (const item of spacingAudit.pairs) assert.ok(item.gap!==null && Math.abs(item.gap-item.expected)<=1, 'Bedugul section spacing mismatch at '+width+'px: '+JSON.stringify(item));
    console.log('PASS compact Hero spacing and 60px section rhythm Bedugul '+width+'px '+JSON.stringify(spacingAudit));

    console.log('CONTENT-LED HERO HEIGHT AUDIT ' + width + 'px ' + JSON.stringify({ homepage: master.actualHeight, bedugul: actual.actualHeight, masterShell: master.shellWidth, bedugulShell: actual.shellWidth }));
    assert.ok(actual.actualHeight > 0, 'Bedugul content-led Hero must have a measurable positive height at ' + width + 'px');
    for (const [label, audit] of [['Homepage', master], ['Bedugul', actual]]) {
      assert.ok(Math.abs(audit.shellLeft - audit.headerShell.left) <= 1, label + ' hero content container must align with navbar left edge at ' + width + 'px: ' + JSON.stringify(audit));
      assert.ok(Math.abs(audit.shellRight - audit.headerShell.right) <= 1, label + ' hero content container must align with navbar right edge at ' + width + 'px: ' + JSON.stringify(audit));
      assert.ok(Math.abs(audit.shellLeft - audit.footerShell.left) <= 1, label + ' hero content container must align with footer left edge at ' + width + 'px: ' + JSON.stringify(audit));
      assert.ok(Math.abs(audit.shellRight - audit.footerShell.right) <= 1, label + ' hero content container must align with footer right edge at ' + width + 'px: ' + JSON.stringify(audit));
      assert.ok(Math.abs(audit.contentLeft - audit.shellLeft) <= 1, label + ' hero content must start at the master container left edge at ' + width + 'px: ' + JSON.stringify(audit));
      assert.ok(Math.abs(audit.heroRect.left) <= 1 && Math.abs(audit.heroRect.right - width) <= 1, label + ' hero background must remain full viewport width at ' + width + 'px');
    }
    for (const key of Object.keys(master).filter(key => !['actualHeight','diagnostics','headerShell','footerShell','heroRect','minHeight','alignItems','shellPaddingTop','shellPaddingBottom','headingMarginTop','headingMarginBottom'].includes(key))) {
      assert.equal(actual[key], master[key],
        'Bedugul hero must use the exact homepage master computed style at ' + width + 'px (' + key + '): ' + JSON.stringify({ master, actual }));
    }

    const content = await bedugul.evaluate(() => {
      const hero = document.querySelector('.one-day-tour-hero');
      const bg = hero.querySelector('.bt-hero-bg');
      return {
        documentWidth: document.documentElement.scrollWidth,
        label: hero.querySelector('.bt-eyebrow')?.textContent.trim(),
        breadcrumbCount: hero.querySelectorAll('.tour-breadcrumb a, .tour-breadcrumb [aria-current]').length,
        heading: hero.querySelector('h1')?.textContent.trim(),
        description: hero.querySelector('.bt-hero-content > p')?.textContent.trim(),
        image: bg?.getAttribute('src'),
        credit: hero.querySelector('.one-day-tour-hero-photo-credit')?.textContent.trim(),
        creditPosition: hero.querySelector('.one-day-tour-hero-photo-credit') ? getComputedStyle(hero.querySelector('.one-day-tour-hero-photo-credit')).position : null,
        bookingText: hero.querySelector('.one-day-tour-booking-cta')?.innerText.trim(),
        bookingHref: hero.querySelector('.one-day-tour-booking-cta')?.getAttribute('href'),
        itineraryText: hero.querySelector('.one-day-tour-itinerary-cta')?.innerText.trim(),
        itineraryHref: hero.querySelector('.one-day-tour-itinerary-cta')?.getAttribute('href'),
        buttonCount: hero.querySelectorAll('.one-day-tour-hero-actions .tour-primary-cta').length,
        buttonIcons: [...hero.querySelectorAll('.one-day-tour-hero-actions .tour-primary-cta')].map(button => button.querySelector('svg.one-day-tour-button-icon')?.getAttribute('viewBox') || null),
        creditLink: hero.querySelector('.one-day-tour-hero-photo-credit a')?.getAttribute('href')
      };
    });
    assert.ok(content.documentWidth <= width + 2, 'Horizontal overflow at ' + width + 'px');
    assert.ok(Math.abs(actual.heroRect.left) <= 1 && Math.abs(actual.heroRect.right - width) <= 1, 'Bedugul hero must span the complete viewport width at ' + width + 'px');
    assert.match(content.label || '', /NORMAL TRIP/);
    assert.equal(content.breadcrumbCount, 3);
    assert.match(content.heading || '', /Bedugul Tour Bali/);
    assert.ok(content.description?.length > 20);
    assert.ok(content.image?.includes('images.pexels.com'));
    assert.match(content.credit || '', /Lucas Tran \/ Pexels/);
    assert.equal(content.creditPosition, 'absolute', 'Bedugul photo credit must be removed from the hero flex content flow');
    assert.equal(content.buttonCount, 2);
    assert.deepEqual(content.buttonIcons, ['0 0 24 24','0 0 24 24'], 'Both hero CTAs must contain self-hosted inline SVG icons');
    assert.equal(content.creditLink, 'https://www.pexels.com/', 'Photo credit must expose a working Pexels link');
    assert.equal(content.bookingText, 'Booking sekarang');
    assert.equal(content.bookingHref, 'https://bali-trans-api-production.up.railway.app/member/?product=bedugul-tour-bali#bookings', 'Hero booking CTA must route through the authenticated member portal');
    assert.equal(content.itineraryText, 'Tambahkan ke itinerary');
    assert.equal(content.itineraryHref, '#tour-itinerary-title');

    const masterNav = await navbarAudit(homepage);
    const pageNav = await navbarAudit(bedugul);
    assert.deepEqual(pageNav, masterNav, 'Bedugul must use the exact shared homepage navbar geometry at ' + width + 'px');
    if (width <= 767) {
      assert.equal(pageNav.secondaryDisplay, 'none');
      await bedugul.locator('#mobileMenuButton').click();
      await bedugul.waitForFunction(() => !document.querySelector('#mobileMenuPanel').classList.contains('hidden'));
      await bedugul.locator('#mobileMenuButton').click();
    } else {
      assert.notEqual(pageNav.secondaryDisplay, 'none');
    }
    const cardAudit = await bedugul.evaluate(() => {
      const destinationRow = document.querySelector('.tour-places-section .tour-recommendation-row');
      const relatedRow = document.querySelector('.tour-related-section .tour-recommendation-row');
      const destinationCards = [...document.querySelectorAll('.tour-places-section .tour-recommendation-card')];
      const relatedCards = [...document.querySelectorAll('.tour-related-section .tour-recommendation-card')];
      const cards = [...destinationCards, ...relatedCards];
      return {destinationCount:destinationCards.length,relatedCount:relatedCards.length,destinationColumns:getComputedStyle(destinationRow).gridTemplateColumns,relatedDisplay:getComputedStyle(relatedRow).display,relatedColumns:getComputedStyle(relatedRow).gridTemplateColumns,cards:cards.map(card=>({display:getComputedStyle(card).display,imageHeight:card.querySelector('img')?.getBoundingClientRect().height,bodyDisplay:getComputedStyle(card.querySelector('.tour-recommendation-body')).display,title:card.querySelector('strong')?.textContent.trim()})),related:relatedCards.map(card=>({tag:card.tagName,href:card.getAttribute('href'),status:card.dataset.pageStatus,title:card.querySelector('strong')?.textContent.trim()}))};
    });
    assert.equal(cardAudit.destinationCount, 3, 'Bedugul must retain exactly three destination cards');
    assert.equal(cardAudit.relatedCount, 5, 'Bedugul must retain exactly five related tour cards');
    assert.deepEqual(cardAudit.related.map(card => card.title), ['Bali Lovina Tour', 'Bedugul & Tanah Lot Tour', 'Ubud & Bedugul Tour', 'Bedugul & Jatiluwih Tour', 'North Waterfall & Bedugul Tour'], 'Bedugul related-tour cards must keep the approved five-item order');
    assert.deepEqual(cardAudit.related.map(card => card.tag), ['A', 'A', 'A', 'A', 'A'], 'All five related tours now have published landing pages');
    assert.equal(cardAudit.related[0].href, './bali-lovina-tour.html', 'Lovina card must open its own landing page');
    assert.equal(cardAudit.related[2].href, './ubud-and-bedugul-tour.html', 'Ubud & Bedugul card must open its own landing page');
    assert.equal(cardAudit.related[3].href, './bedugul-and-jatiluwih-tour.html', 'Bedugul & Jatiluwih card must open its own landing page');
    assert.equal(cardAudit.related[4].href, './nort-waterfall-and-bedugul-tour.html', 'North Waterfall & Bedugul card must open its own landing page');
    assert.equal(cardAudit.relatedDisplay, 'grid', 'Related tour cards must render in a grid at ' + width + 'px');
    assert.ok(cardAudit.cards.every(card => card.imageHeight > 100 && card.bodyDisplay === 'flex' && card.title), 'Every recommendation card must have a visible image and structured body: ' + JSON.stringify(cardAudit));
    if (width <= 700) {
      assert.equal(cardAudit.relatedColumns.split(' ').length, 1, 'Related tour cards must stack in one column on mobile');
      assert.ok(cardAudit.cards.every(card => card.display === 'grid'), 'Mobile recommendation cards must use the horizontal image/content layout');
    }
    console.log('PASS homepage master hero + 3 destination cards + 5 related cards + shared navbar ' + width + 'px ' + JSON.stringify(cardAudit));
  }

  for (const page of [homepage, bedugul]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.evaluate(() => {
      const hero = document.querySelector('.bt-hero');
      window.scrollTo(0, hero.getBoundingClientRect().bottom + window.scrollY + 30);
    });
    await page.waitForFunction(() => document.querySelector('.bt-secondary-nav')?.classList.contains('bt-discovery-search-open'), { timeout: 3000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForFunction(() => !document.querySelector('.bt-secondary-nav')?.classList.contains('bt-discovery-search-open'), { timeout: 3000 });
  }
  console.log('PASS shared navbar scroll-search handoff on homepage and Bedugul');

  const cmsFixture = {
    slug: 'bedugul-tour-bali',
    name: 'Bedugul CMS Regression',
    summary: 'Ringkasan hero yang dikirim dari CMS untuk menguji integrasi template One Day Tour.',
    content: {
      image_url: 'https://images.pexels.com/photos/27375301/pexels-photo-27375301.jpeg?auto=compress&cs=tinysrgb&w=1920',
      image_alt: 'Foto uji hero Bedugul',
      description: 'Deskripsi uji CMS.',
      cta_title: 'CMS closing CTA fixture',
      cta_label: 'CMS CTA Regression',
      cta_url: '#tour-pricing'
    },
    rates: [],
    itinerary_days: [{
      day_number: 1,
      title: 'CMS itinerary fixture',
      items: [{
        start_time: '09:00',
        end_time: '10:00',
        title: 'CMS destination fixture',
        description: 'CMS itinerary description fixture'
      }]
    }],
    faqs: [],
    seo: {}
  };
  await bedugul.route('https://bali-trans-api-production.up.railway.app/api/v1/catalog/products/**', route =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(cmsFixture) })
  );
  await bedugul.reload({ waitUntil: 'domcontentloaded' });
  await bedugul.waitForFunction(() => document.querySelector('#tour-title')?.textContent.trim() === 'Bedugul CMS Regression');
  const cmsHero = await bedugul.evaluate(() => ({
    title: document.querySelector('#tour-title')?.textContent.trim(),
    summary: document.querySelector('.bt-hero-content > p')?.textContent.trim(),
    image: document.querySelector('.one-day-tour-hero-bg')?.getAttribute('src')
  }));
  assert.equal(cmsHero.title, cmsFixture.name, 'CMS must update the master hero heading');
  assert.equal(cmsHero.summary, cmsFixture.summary, 'CMS must update the direct master hero paragraph');
  assert.ok(cmsHero.image?.includes('27375301'), 'CMS image must update the master hero background image');
  const cmsTimeline = await bedugul.evaluate(() => {
    const item = document.querySelector('.tour-timeline-item');
    const pin = item?.querySelector('.tour-timeline-pin');
    return {
      itemCount: document.querySelectorAll('.tour-timeline-item').length,
      pinClass: pin?.className || '',
      iconClass: pin?.querySelector('i')?.className || '',
      time: item?.querySelector('.tour-timeline-time')?.textContent.trim() || '',
      title: item?.querySelector('.tour-timeline-copy h3')?.textContent.trim() || '',
      description: item?.querySelector('.tour-timeline-copy p')?.textContent.trim() || '',
      legacyNumberCount: document.querySelectorAll('.tour-timeline-number').length,
      directChildren: item ? [...item.children].map(node => node.className) : []
    };
  });
  assert.equal(cmsTimeline.itemCount, 1, 'CMS fixture must replace static itinerary stops');
  assert.equal(cmsTimeline.pinClass, 'tour-timeline-pin', 'CMS itinerary must use the exact master timeline pin class');
  assert.equal(cmsTimeline.iconClass, 'fas fa-map-marker-alt', 'CMS itinerary pin must use the master location icon');
  assert.equal(cmsTimeline.time, '09:00–10:00', 'CMS itinerary must preserve the scheduled time range');
  assert.equal(cmsTimeline.title, 'CMS destination fixture', 'CMS itinerary must preserve the master heading structure');
  assert.equal(cmsTimeline.description, 'CMS itinerary description fixture', 'CMS itinerary must preserve the stop description');
  assert.equal(cmsTimeline.legacyNumberCount, 0, 'CMS itinerary must not inject the obsolete timeline-number element');
  assert.deepEqual(cmsTimeline.directChildren, ['tour-timeline-pin', 'tour-timeline-time', 'tour-timeline-copy'], 'CMS itinerary child order must match the One Day Tour master');
  console.log('PASS CMS itinerary uses exact One Day Tour master markup ' + JSON.stringify(cmsTimeline));
  const cmsCTA = await bedugul.evaluate(() => {
    const link = document.querySelector('.tour-final-cta a');
    return {
      title: document.querySelector('.tour-final-cta h2')?.textContent.trim() || '',
      label: link?.childNodes ? [...link.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent.trim()).join(' ') : '',
      iconClass: link?.querySelector('i')?.className || '',
      href: link?.getAttribute('href') || ''
    };
  });
  assert.equal(cmsCTA.title, 'CMS closing CTA fixture', 'CMS must update the master closing CTA title');
  assert.equal(cmsCTA.label, 'CMS CTA Regression', 'CMS must update the closing CTA label');
  assert.equal(cmsCTA.iconClass, 'fas fa-arrow-right', 'CMS must preserve the master closing CTA arrow icon');
  assert.equal(cmsCTA.href, '#tour-pricing', 'CMS must update the closing CTA destination without replacing its structure');
  console.log('PASS CMS closing CTA preserves master icon and markup ' + JSON.stringify(cmsCTA));
  cmsFixture.itinerary_days = [];
  await bedugul.reload({ waitUntil: 'domcontentloaded' });
  await bedugul.waitForFunction(() => document.querySelector('#tour-title')?.textContent.trim() === 'Bedugul CMS Regression');
  const fallbackSections = await bedugul.evaluate(() => ({
    timelineHidden: document.querySelector('.tour-timeline')?.hidden,
    timelineItems: document.querySelectorAll('.tour-timeline-item').length,
    faqItems: document.querySelectorAll('.tour-faq-grid details').length
  }));
  assert.equal(fallbackSections.timelineHidden, false, 'Empty CMS itinerary must retain the static master timeline');
  assert.equal(fallbackSections.timelineItems, 5, 'Empty CMS itinerary must retain the five static Bedugul stops');
  assert.equal(fallbackSections.faqItems, 6, 'Empty CMS FAQ data must retain the six static master FAQs');
  console.log('PASS empty CMS sections preserve static master fallbacks ' + JSON.stringify(fallbackSections));
  console.log('PASS CMS content updates One Day Tour master hero ' + JSON.stringify(cmsHero));

  for (const [page, label] of [[homepage, 'Homepage'], [bedugul, 'Bedugul']]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.evaluate(() => window.scrollTo(0, 720));
    await page.waitForTimeout(120);
    const sticky = await page.evaluate(() => {
      const header = document.querySelector('.bt-site-header');
      return {
        scrollY: window.scrollY,
        position: getComputedStyle(header).position,
        top: header.getBoundingClientRect().top,
        overflowX: getComputedStyle(document.body).overflowX,
        documentHeight: document.documentElement.scrollHeight
      };
    });
    assert.ok(sticky.scrollY > 100, label + ': page must actually scroll for sticky-header regression: ' + JSON.stringify(sticky));
    assert.equal(sticky.position, 'sticky', label + ': shared header must use position:sticky');
    assert.ok(Math.abs(sticky.top) <= 1, label + ': shared header must remain pinned to viewport top while scrolling: ' + JSON.stringify(sticky));
    console.log('PASS sticky navbar remains pinned ' + label + ' ' + JSON.stringify(sticky));
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
