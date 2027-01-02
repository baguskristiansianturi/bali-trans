import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prefix = '/bali-trans';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  const relative = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname;
  let requested = path.resolve(root, '.' + (relative || '/'));
  if (!requested.startsWith(root)) return res.writeHead(403).end('Forbidden');
  if (fs.existsSync(requested) && fs.statSync(requested).isDirectory()) requested = path.join(requested, 'index.html');
  if (!fs.existsSync(requested) || !fs.statSync(requested).isFile()) return res.writeHead(404).end('Not found');
  res.writeHead(200, { 'Content-Type': mime[path.extname(requested).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(requested).pipe(res);
});
await new Promise(resolve => server.listen(4175, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
const mockTours = Array.from({length:13},(_,index)=>({
  id:'tour-'+index,product_type:'one_day_tour',commercial_group:'day_tour',status:'published',slug:index===0?'ubud-and-bedugul-tour':index===1?'bali-lovina-tour':'published-tour-'+index,
  name:index===0?'Ubud and Bedugul Tour':index===1?'Bali Lovina Tour':'Published One Day Tour '+index,
  summary:'Paket perjalanan Bali',content:{image_url:'https://images.example.test/tour-'+index+'.jpg',image_alt:'Foto '+index,...(index===0?{public_url:'./ubud-and-bedugul-tour.html'}:index===1?{page_url:'./bali-lovina-tour.html'}:{})},
  rates:[{label:'Reguler',amount:String(650000+index*10000),currency:'IDR',rate_unit:'per_vehicle'},{label:'All Inclusive',amount:String(1100000+index*10000),currency:'IDR',rate_unit:'per_person'}]
}));
mockTours.push({id:'not-day-tour',product_type:'activity',commercial_group:'day_tour',slug:'activity-test',name:'Activity must not appear',content:{image_url:'https://images.example.test/activity.jpg'},rates:[]});

try {
  for (const viewport of [{ width: 320, height: 740, label: 'mobile-small' }, { width: 390, height: 844, label: 'mobile' }, { width: 768, height: 900, label: 'tablet' }, { width: 1280, height: 900, label: 'desktop' }]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.route(url => url.href.startsWith('https://bali-trans-api-production.up.railway.app/api/v1/catalog/products?'), route => route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'http://127.0.0.1:4175','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'Accept'},body:JSON.stringify({items:mockTours,total:mockTours.length})}));
    await page.goto('http://127.0.0.1:4175' + prefix + '/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#bt-popular-tours .bt-activity-card', { timeout: 15000 });
    await page.waitForSelector('.bt-home .bt-hero', { timeout: 15000 });
    await page.waitForSelector('.bt-site-header[data-ready="true"]', { timeout: 15000 });
    const layout = await page.evaluate(() => {
      const header = document.querySelector('.bt-site-header');
      const hero = document.querySelector('.bt-home .bt-hero');
      const copy = hero.querySelector('.bt-hero-copy');
      const copyLead = copy.querySelector('.bt-hero-content');
      return {
        headerBottom: header.getBoundingClientRect().bottom,
        heroTop: hero.getBoundingClientRect().top,
        headerPosition: getComputedStyle(header).position,
        desktopUtilitiesVisible: getComputedStyle(document.querySelector('.bt-desktop-utilities')).display !== 'none',
        mobileToggleVisible: getComputedStyle(document.querySelector('#mobileMenuButton')).display !== 'none',
        desktopUtilityCount: document.querySelectorAll('.bt-desktop-utilities .bt-desktop-link').length,
        desktopIconColor: getComputedStyle(document.querySelector('.bt-desktop-utilities .bt-desktop-link svg')).color,
        desktopLinkTextColor: getComputedStyle(document.querySelector('.bt-desktop-utilities .bt-desktop-link span')).color,
        heroImages: hero.querySelectorAll('img').length,
        heroBackgroundImages: hero.querySelectorAll('img.bt-hero-bg').length,
        familyOverlays: hero.querySelectorAll('.bt-hero-family').length,
        copyLeft: copyLead.getBoundingClientRect().left,
        contentLeft: copy.getBoundingClientRect().left,
        contentWidth: copy.getBoundingClientRect().width,
        contentBlockWidth: copyLead.getBoundingClientRect().width,
        contentBlockLeft: copyLead.getBoundingClientRect().left,
        shellGutter: getComputedStyle(document.documentElement).getPropertyValue('--bt-shell-gutter').trim(),
        shellMax: getComputedStyle(document.documentElement).getPropertyValue('--bt-shell-max-width').trim(),
        wrapWidth: getComputedStyle(copy).width,
        contentPaddingLeft: parseFloat(getComputedStyle(copy).paddingLeft),
        brandLeft: document.querySelector('.bt-site-header .bt-brand').getBoundingClientRect().left,
        footerLeft: document.querySelector('.bt-site-footer .bt-footer-inner').getBoundingClientRect().left,
        sectionLeft: document.querySelector('.bt-home .bt-category-nav').getBoundingClientRect().left,
        heroLeft: hero.getBoundingClientRect().left,
        textAlign: getComputedStyle(copy).textAlign,
        viewportWidth: document.documentElement.clientWidth,
        benefitColumns: getComputedStyle(document.querySelector('.bt-home .bt-benefit-band')).gridTemplateColumns.split(' ').length,
        reviewSectionCount: document.querySelectorAll('#bt-reviews, .bt-review-section, .bt-review-grid, [data-review-carousel]').length,
        promoCards: [...document.querySelectorAll('#bt-special-offers .bt-promo-card')].map(card => ({name:card.querySelector('.bt-promo-copy>strong')?.textContent.trim(),original:card.querySelector('.bt-promo-price del')?.textContent.trim(),discount:card.querySelector('.bt-promo-price strong')?.textContent.trim(),period:card.querySelector('.bt-promo-price em')?.textContent.trim(),imageAlt:card.querySelector('img')?.alt,href:card.querySelector('.bt-promo-link')?.getAttribute('href')})),
        activityCards: [...document.querySelectorAll('#bt-activities .bt-activity-card')].map(card => ({name:card.querySelector('.bt-activity-info strong')?.textContent.trim(),price:card.querySelector('.bt-activity-info small')?.textContent.trim(),alt:card.querySelector('img')?.alt,src:card.querySelector('img')?.getAttribute('src')})),
        staticHeartCount: document.querySelectorAll('#bt-activities .bt-activity-love, #bt-special-offers .bt-promo-love').length,
        popularTourCards: [...document.querySelectorAll('#bt-popular-tours .bt-activity-card')].map(card => ({name:card.querySelector('.bt-activity-info strong')?.textContent.trim(),label:card.querySelector('.bt-activity-info small')?.textContent.trim(),alt:card.querySelector('img')?.alt,src:card.querySelector('img')?.getAttribute('src'),href:card.querySelector('.bt-activity-link')?.getAttribute('href'),wishlistRef:card.querySelector('[data-wishlist-ref]')?.getAttribute('data-wishlist-ref'),wishlistTitle:card.querySelector('[data-wishlist-title]')?.getAttribute('data-wishlist-title'),canonicalWishlist:Boolean(card.querySelector('[data-wishlist-ref]'))})),
        destinationLayout: (()=>{const section=document.querySelector('#bt-destinations .bt-discover-row');const copy=section.querySelector('.bt-side-copy');const rail=section.querySelector('.bt-destination-rail');const cards=[...rail.querySelectorAll('.bt-image-card')];return {sectionWidth:section.getBoundingClientRect().width,copyWidth:copy.getBoundingClientRect().width,railWidth:rail.getBoundingClientRect().width,gap:getComputedStyle(rail).gap,cardWidths:cards.slice(0,3).map(card=>card.getBoundingClientRect().width),cardCount:cards.length,overflow:rail.scrollWidth>rail.clientWidth};})(),
        descriptionBottom: hero.querySelector('.bt-hero-content>p').getBoundingClientRect().bottom,
        searchTop: hero.querySelector('#btSearchForm').getBoundingClientRect().top,
        searchBottom: hero.querySelector('#btSearchForm').getBoundingClientRect().bottom,
        shortcutTop: hero.querySelector('.bt-search-shortcuts').getBoundingClientRect().top,
        categoryNavTop: document.querySelector('.bt-home .bt-category-nav').getBoundingClientRect().top,
        categoryNavBottom: document.querySelector('.bt-home .bt-category-nav').getBoundingClientRect().bottom,
        promoHeadTop: document.querySelector('.bt-home .bt-promo-section .bt-promo-head').getBoundingClientRect().top,
        sectionWraps: ['#bt-special-offers','#bt-destinations','#bt-activities','#bt-popular-tours','#bt-custom','.bt-why-section'].map(selector => { const section=document.querySelector(selector); const wrap=section.querySelector('.bt-wrap'); return {selector,top:wrap.getBoundingClientRect().top,bottom:wrap.getBoundingClientRect().bottom,paddingTop:parseFloat(getComputedStyle(section).paddingTop),paddingBottom:parseFloat(getComputedStyle(section).paddingBottom)}; }),
        benefitsBottom: document.querySelector('.bt-home .bt-benefit-band').getBoundingClientRect().bottom,
        footerTop: document.querySelector('.bt-site-footer').getBoundingClientRect().top,
        heroBottom: hero.getBoundingClientRect().bottom,
        shortcutLabels: [...hero.querySelectorAll('.bt-search-shortcuts a')].map(a => a.textContent.trim()),
        shortcutDecorations: [...hero.querySelectorAll('.bt-search-shortcuts a')].map(a => ({ border: getComputedStyle(a).borderTopWidth, background: getComputedStyle(a).backgroundColor, padding: getComputedStyle(a).padding, fontFamily: getComputedStyle(a).fontFamily, fontWeight: getComputedStyle(a).fontWeight, textTransform: getComputedStyle(a).textTransform, textDecoration: getComputedStyle(a).textDecorationLine, color: getComputedStyle(a).color })),
        hashtagMarkColor: getComputedStyle(hero.querySelector('.bt-search-shortcuts .bt-hash-mark')).color,
        searchRadius: getComputedStyle(hero.querySelector('#btSearchForm')).borderTopLeftRadius,
        pageScrollWidth: document.documentElement.scrollWidth
      };
    });
    assert.ok(layout.headerBottom <= layout.heroTop + 1, viewport.label + ': header must occupy its own layout row above the hero');
    assert.equal(layout.headerPosition, 'sticky', viewport.label + ': homepage header must remain sticky');
    assert.equal(layout.desktopUtilitiesVisible, viewport.width > 760, viewport.label + ': desktop utility navigation visibility must match the viewport');
    assert.equal(layout.mobileToggleVisible, viewport.width <= 760, viewport.label + ': hamburger visibility must remain mobile-only');
    assert.equal(layout.desktopUtilityCount, 5, viewport.label + ': desktop utility navigation must retain five actions');
    assert.equal(layout.reviewSectionCount, 0, viewport.label + ': homepage review section and carousel must be fully removed');
    assert.equal(layout.promoCards[0]?.name, 'Sewa Toyota Hiace Commuter', viewport.label + ': transport promo must feature Hiace Commuter instead of Avanza');
    assert.deepEqual({original:layout.promoCards[0]?.original,discount:layout.promoCards[0]?.discount,period:layout.promoCards[0]?.period,imageAlt:layout.promoCards[0]?.imageAlt,href:layout.promoCards[0]?.href},{original:'Rp1.100.000',discount:'Rp900.000',period:'/ hari',imageAlt:'Sewa Toyota Hiace Commuter',href:'./sewa-mobil-bali.html'},viewport.label + ': transport promo must show struck-through regular price, discounted price, daily unit, relevant image alt, and canonical rental link');
    assert.deepEqual(layout.activityCards.map(x=>x.name), ['Mt Batur Jeep Sunrise','Bali Swing','Bali Zoo','White Water Rafting','Trekking','Bali Safari and Marine Park','Bali Spa Massage','Scuba Diving','Adventure Parasailing','Watching Dolphin','ATV Ride','Bali Zoo – Animal Encounter'], viewport.label + ': activity cards must retain the approved 12-item order');
    assert.ok(layout.activityCards.every(x=>x.price?.startsWith('Perkiraan Rp ') && x.alt===x.name && x.src?.startsWith('https://')), viewport.label + ': all activity cards must show temporary estimated prices and relevant loaded image references');
    assert.equal(layout.popularTourCards.length,12,viewport.label+': homepage must show at most 12 published One Day Tour products');
    assert.deepEqual(layout.popularTourCards.slice(0,10).map(x=>x.name),['Bedugul Tour Bali','Bali Lovina Tour','Ubud and Bedugul Tour','North Waterfall & Bedugul Tour','Bedugul & Jatiluwih Tour','Bedugul & Tanah Lot Tour','Nusa Dua and Ubud Tour','East Nusa Penida Tour','West Nusa Penida Tour','West and East Nusa Penida Tour'],viewport.label+': all ten existing public One Day Tour pages must be listed first and use CMS names when matching records exist');
    assert.ok(layout.popularTourCards.every(x=>(x.label==='Harga segera tersedia'||x.label.startsWith('Mulai dari Rp'))&&!/per orang|per mobil|\/ orang|\/ mobil/i.test(x.label)&&!!x.alt&&x.src?.startsWith('https://')),viewport.label+': cards must use real images and only actual Reguler prices without exposing rate units');
    assert.ok(layout.popularTourCards.some(x=>x.label.startsWith('Mulai dari Rp')),viewport.label+': matching published CMS products must expose their actual Reguler price');
    assert.equal(layout.popularTourCards[0]?.href,'./bedugul-tour.html',viewport.label+': configured public detail URL must be used');
    assert.equal(layout.popularTourCards[1]?.href,'./bali-lovina-tour.html',viewport.label+': configured page URL must be used');
    assert.equal(layout.popularTourCards[2]?.href,'./ubud-and-bedugul-tour.html',viewport.label+': fallback must use the shared CMS One Day Tour detail route');
    assert.ok(layout.popularTourCards.every(x=>x.href&&!x.href.includes('full-day-tour-bali.html')),viewport.label+': each card must link to a product detail route, not the general catalogue');
    assert.ok(layout.popularTourCards.filter(x=>x.canonicalWishlist).every(x=>x.wishlistRef&&x.wishlistTitle),viewport.label+': every canonical published One Day Tour product must expose a Wishlist reference');
    assert.ok(layout.popularTourCards.some(x=>!x.canonicalWishlist),viewport.label+': static page fallback without a published CMS product must not expose a fake Wishlist action');
    assert.equal(layout.staticHeartCount,0,viewport.label+': non-catalog activity and promotional cards must not show decorative Wishlist hearts');
    if (viewport.width > 760) {
      assert.ok(Math.abs(layout.destinationLayout.copyWidth/layout.destinationLayout.sectionWidth-0.35)<0.015, viewport.label + ': destination editorial copy must occupy 35% of the row');
      assert.ok(Math.abs(layout.destinationLayout.railWidth/layout.destinationLayout.sectionWidth-0.65)<0.015, viewport.label + ': destination cards rail must occupy 65% of the row');
      const cardRatio=layout.destinationLayout.cardWidths[0]/layout.destinationLayout.railWidth;
      assert.ok(Math.abs(cardRatio-0.31666667)<0.015, viewport.label + ': destination carousel must show exactly three full cards, with the remaining 5% split across two gaps');
      assert.ok(layout.destinationLayout.overflow, viewport.label + ': destination rail must retain additional cards for carousel navigation');
    }
    assert.equal(layout.benefitColumns, viewport.width > 900 ? 4 : 2, viewport.label + ': why-choose-us benefits must use four desktop columns and two smaller-screen columns');
    assert.equal(layout.pageScrollWidth, layout.viewportWidth, viewport.label + ': homepage must not overflow horizontally');
    if (viewport.label === 'desktop') {
      assert.equal(layout.desktopIconColor, 'rgb(167, 178, 189)', 'desktop: utility icons must use a soft muted grey');
      assert.equal(layout.desktopLinkTextColor, 'rgb(51, 65, 85)', 'desktop: utility link text color must remain unchanged');
    }
    if (viewport.width <= 760) {
      const mobileToggle = page.locator('#mobileMenuButton');
      await mobileToggle.click();
      assert.equal(await mobileToggle.getAttribute('aria-expanded'), 'true', 'mobile: hamburger must still open the existing menu');
      assert.ok(await page.locator('#mobileMenuPanel').isVisible(), 'mobile: existing menu panel must remain visible');
    }
    await page.evaluate(() => window.scrollTo(0, 420));
    await page.waitForTimeout(100);
    const stickyTop = await page.locator('.bt-site-header').evaluate(header => header.getBoundingClientRect().top);
    assert.ok(Math.abs(stickyTop) <= 1, viewport.label + ': header must stay pinned to the top while scrolling');
    assert.equal(layout.heroImages, 1, viewport.label + ': hero must contain only one image');
    assert.equal(layout.heroBackgroundImages, 1, viewport.label + ': one background image must be present');
    assert.equal(layout.familyOverlays, 0, viewport.label + ': no second hero image may overlap the background');
    assert.ok(Math.abs(layout.searchTop - layout.descriptionBottom - 40) <= 1, viewport.label + ': search bar must sit 40px below the short description');
    assert.ok(Math.abs(layout.shortcutTop - layout.searchBottom - 15) <= 1, viewport.label + ': hashtag row must sit 15px below the search bar');
    assert.ok(Math.abs(layout.categoryNavTop - layout.heroBottom - 15) <= 1, viewport.label + ': category cards must sit at least 15px below the hero');
    assert.ok(Math.abs(layout.promoHeadTop - layout.categoryNavBottom - 60) <= 1, viewport.label + ': Special for You section heading must sit exactly 60px below the category cards');
    assert.deepEqual(layout.sectionWraps.map(x=>x.selector), ['#bt-special-offers','#bt-destinations','#bt-activities','#bt-popular-tours','#bt-custom','.bt-why-section'], viewport.label + ': homepage sections must retain the approved order');
    assert.ok(layout.sectionWraps.every((x,i)=>Math.abs(x.paddingTop-(i===0?60:30))<=1 && Math.abs(x.paddingBottom-(i===5?60:30))<=1), viewport.label + ': homepage sections must use 30px vertical padding on both sides (60px combined rhythm), with 60px at the opening and footer boundaries');
    for(let i=1;i<layout.sectionWraps.length;i++) assert.ok(Math.abs(layout.sectionWraps[i].top-layout.sectionWraps[i-1].bottom-60)<=1, viewport.label + ': each homepage section must have exactly 60px of clear vertical spacing');
    assert.ok(Math.abs(layout.footerTop-layout.benefitsBottom-60)<=1, viewport.label + ': final homepage benefits content must sit 60px above the shared footer');
    assert.deepEqual(layout.shortcutLabels, ['#MuslimTourBali', '#FamilyTrip', '#TourPackages', '#Itinerary'], viewport.label + ': hero hashtags must use sentence-style mixed case and the approved order');
    assert.ok(layout.shortcutDecorations.every(x => x.border === '0px' && x.padding === '0px' && x.fontFamily.toLowerCase().includes('inter') && x.fontWeight === '500' && x.textTransform === 'none' && x.textDecoration === 'none' && x.color === 'rgb(240, 245, 248)'), viewport.label + ': hashtags must use light Inter typography, mixed case, no underline, and no button treatment');
    assert.equal(layout.hashtagMarkColor, 'rgb(85, 173, 216)', viewport.label + ': hashtag marker must use the approved sea-blue accent');
    assert.equal(layout.searchRadius, '10px', viewport.label + ': hero search bar corners must use a restrained 10px radius');
    assert.ok(Math.abs(layout.copyLeft - layout.contentLeft) <= 1, viewport.label + ': hero content must start at the shared content container edge');
    if (viewport.width > 760) assert.ok(Math.abs(layout.contentBlockWidth - layout.contentWidth * 0.7) <= 2, viewport.label + ': inner hero content must occupy 70% of the shared shell');
    else assert.ok(Math.abs(layout.contentBlockWidth - layout.contentWidth) <= 1, viewport.label + ': mobile hero content must use the available shared shell width');
    assert.ok(Math.abs(layout.contentBlockLeft - layout.contentLeft) <= 1, viewport.label + ': inner hero content must remain left-aligned to the shared shell');
    assert.ok(Math.abs(layout.contentLeft - layout.brandLeft) <= 1, viewport.label + ': homepage content must align with the navbar brand edge; measured ' + JSON.stringify({ contentLeft: layout.contentLeft, brandLeft: layout.brandLeft, footerLeft: layout.footerLeft, sectionLeft: layout.sectionLeft, contentWidth: layout.contentWidth, shellGutter: layout.shellGutter, shellMax: layout.shellMax, wrapWidth: layout.wrapWidth }));
    assert.ok(Math.abs(layout.contentLeft - layout.footerLeft) <= 1, viewport.label + ': homepage content must align with the footer shell edge');
    assert.ok(Math.abs(layout.contentLeft - layout.sectionLeft) <= 1, viewport.label + ': hero and homepage sections must share one horizontal grid');
    assert.ok(['left', 'start'].includes(layout.textAlign), viewport.label + ': hero copy must be left aligned in LTR layout');
    if(viewport.label==='desktop'){
      await page.route('https://bali-trans-api-production.up.railway.app/member/**',route=>route.fulfill({status:200,contentType:'text/html',body:'<title>Member Wishlist test</title>'}));
      await page.locator('#bt-popular-tours [data-wishlist-ref]').first().click();
      await page.waitForURL(url=>url.pathname==='/member/',{waitUntil:'commit'});
      const wishlistURL=new URL(page.url());
      assert.equal(wishlistURL.searchParams.get('wishlist'),'bali-lovina-tour','homepage Wishlist action must pass the canonical published product slug to Member Area');
      assert.equal(wishlistURL.searchParams.get('wishlist_title'),'Bali Lovina Tour','homepage Wishlist action must pass the product title to Member Area');
      console.log('PASS homepage tour Wishlist action redirects with canonical product intent');
    }
    console.log('PASS homepage ' + viewport.label + ' layout: ' + JSON.stringify(layout));
    await page.close();
  }

  // Existing public One Day Tour pages remain visible even if the CMS catalog is
  // temporarily unavailable; prices are never fabricated in this fallback.
  const fallbackPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await fallbackPage.route(url => url.href.startsWith('https://bali-trans-api-production.up.railway.app/api/v1/catalog/products?'), route => route.fulfill({status:503,contentType:'application/json',body:'{"error":"temporarily unavailable"}'}));
  await fallbackPage.goto('http://127.0.0.1:4175' + prefix + '/', { waitUntil: 'domcontentloaded' });
  await fallbackPage.waitForSelector('#bt-popular-tours .bt-activity-card', { timeout: 15000 });
  const fallbackCards = await fallbackPage.locator('#bt-popular-tours .bt-activity-card').evaluateAll(cards => cards.map(card => ({slug:card.dataset.tourId,name:card.querySelector('strong')?.textContent.trim(),price:card.querySelector('small')?.textContent.trim(),href:card.querySelector('a')?.getAttribute('href'),wishlistRef:card.querySelector('[data-wishlist-ref]')?.getAttribute('data-wishlist-ref')})));
  assert.deepEqual(fallbackCards.map(card=>card.slug), ['bedugul-tour-bali','bali-lovina-tour','ubud-and-bedugul-tour','north-waterfall-and-bedugul-tour','bedugul-and-jatiluwih-tour','bedugul-and-tanah-lot-tour','nusadua-and-ubud-tour','east-nusa-penida-tour','west-nusa-penida-tour','west-and-east-nusa-penida-tour'], 'CMS outage: all ten existing public One Day Tour pages must remain listed');
  assert.deepEqual(fallbackCards.map(card=>card.price), Array(10).fill('Harga segera tersedia'), 'CMS outage: never invent or hardcode tour prices');
  assert.deepEqual(fallbackCards.map(card=>card.href), ['./bedugul-tour.html','./bali-lovina-tour.html','./ubud-and-bedugul-tour.html','./nort-waterfall-and-bedugul-tour.html','./bedugul-and-jatiluwih-tour.html','./bedugul-and-tanah-lot-tour.html','./nusadua-and-ubud-tour.html','./east-nusa-penida-tour.html','./west-nusa-penida-tour.html','./west-and-east-nusa-penida-tour.html'], 'fallback cards must link to all matching existing public pages');
  assert.deepEqual(fallbackCards.map(card=>card.wishlistRef), Array(10).fill(undefined), 'static fallback pages without canonical CMS records must not expose fake Wishlist controls');
  await fallbackPage.close();
  console.log('PASS homepage One Day Tour static-page fallback when CMS is unavailable');

} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
