import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rentalSource = fs.readFileSync(path.join(root, 'produk-dan-layanan/transport-services/sewa-mobil-bali/private-transport-form.js'), 'utf8');
const adminWorkspaceSource = fs.readFileSync(path.join(root, 'admin/workspaces.js'), 'utf8');
assert.match(adminWorkspaceSource, /window\.setInterval\(refreshVisibleWorkspace,15000\)/, 'admin booking and fleet workspaces refresh within 15 seconds');
assert.match(adminWorkspaceSource, /loadBookings\(\)\.catch\(\(\)=>\{\}\)/, 'admin booking list refreshes after shared booking changes');
assert.match(adminWorkspaceSource, /loadFleetCalendar\(\)\.catch\(\(\)=>\{\}\)/, 'admin fleet calendar refreshes after shared booking changes');
assert.match(adminWorkspaceSource, /id="fleetQuickBooking"/, 'fleet dashboard exposes a direct offline booking shortcut');
assert.match(adminWorkspaceSource, /id="fleetQuickBlock"/, 'fleet dashboard exposes a direct schedule block shortcut');
assert.match(adminWorkspaceSource, /<option value="">Semua kendaraan<\/option>/, 'fleet dashboard defaults to the shared all-unit schedule');
assert.match(adminWorkspaceSource, /if\(unit\)q\.set\('unit_id',unit\)/, 'fleet calendar supports an all-unit schedule and optional per-unit filtering');
assert.match(adminWorkspaceSource, /name="starts_on" type="date" required/, 'fleet block uses simple inclusive date inputs');
assert.match(adminWorkspaceSource, /productCache\.find\(p=>p\.product_type==='car_rental'/, 'offline shortcut preselects a published car-rental product');
assert.match(adminWorkspaceSource, /await loadFleetCalendar\(\);window\.dispatchEvent\(new Event\('bali:dashboard-refresh'\)\)/, 'schedule changes refresh the dashboard immediately');
assert.match(rentalSource, /if\(window\.innerWidth<1025\)return;/, 'tablet and mobile never request the seven-day availability preview');
assert.match(rentalSource, /lastRefresh<20000/, 'desktop and tablet availability preview refresh throttle is no more than 20 seconds');
assert.match(rentalSource, /window\.setInterval\(\(\)=>\{if\(!document\.hidden\)\{loadAvailabilityPreview\(true\);refreshActiveSearch\(\);\}\},20000\);/, 'active date searches keep refreshing while preview loading is viewport-guarded');
const prefix = '/bali-trans';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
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
await new Promise(resolve => server.listen(4177, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [{ width: 320, height: 740, label: 'mobile-320' }, { width: 360, height: 780, label: 'mobile-360' }, { width: 390, height: 844, label: 'mobile-390' }, { width: 768, height: 900, label: 'tablet' }, { width: 1280, height: 900, label: 'desktop' }]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    page.on('dialog', async dialog => { console.log('BROWSER DIALOG '+dialog.message()); await dialog.dismiss(); });
    page.on('pageerror', error => console.log('BROWSER PAGE ERROR '+error.message));
    let availabilityRequestCount=0,backendHasInventory=true;
    await page.route('**/fleet/availability*', async route => {
      availabilityRequestCount++;
      const vehicleCodes=['calya','avanza','ertiga','rush','xpander','reborn','zenix','fortuner','denza','alphard','lexus-lm','hiace-premio','hiace-commuter','long-elf','bus-25','bus-30','bus-35','bus-40'];
      const params=new URL(route.request().url()).searchParams;
      const startDate=params.get('start_date'),endDate=params.get('end_date');
      await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({items:vehicleCodes.map(vehicle_code=>({vehicle_code,available:backendHasInventory&&vehicle_code!=='alphard',availability_status:vehicle_code==='alphard'?'needs_partner_confirmation':vehicle_code==='avanza'?'booking_window_not_open':vehicle_code==='ertiga'?'blocked':vehicle_code==='rush'?'':backendHasInventory?'available':'unavailable'})),total:vehicleCodes.length,start_date:startDate,end_date:endDate,inventory_source:'physical_units_and_shared_calendar',checked_at:new Date().toISOString()})});
    });
    await page.goto('http://127.0.0.1:4177' + prefix + '/sewa-mobil-bali.html', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.bt-site-header[data-ready="true"]', { timeout: 15000 });
    await page.waitForSelector('.bt-site-footer', { timeout: 15000 });
    const availabilityStrip=page.locator('#vehicleList .bt-vehicle-card').filter({hasText:'Avanza'}).locator('.bt-vehicle-availability');
    if(viewport.width<1025){
      assert.equal(await availabilityStrip.evaluate(el=>getComputedStyle(el).display),'none',viewport.label+': seven-day availability strip is desktop-only');
      assert.equal(await availabilityStrip.locator('.bt-availability-date').count(),0,viewport.label+': tablet/mobile render no availability dates');
      assert.equal(availabilityRequestCount,0,viewport.label+': tablet/mobile do not fetch the seven-day availability preview');
    }else{
      await availabilityStrip.locator('.bt-availability-date').first().waitFor({state:'attached',timeout:15000});
      await page.waitForFunction(() => {
        const card=[...document.querySelectorAll('#vehicleList .bt-vehicle-card')].find(el=>el.textContent.includes('Alphard'));
        return card?.querySelector('.bt-availability-date.is-partner-pending');
      }, null, { timeout: 15000 });
      const alphardDate = page.locator('#vehicleList .bt-vehicle-card').filter({ hasText: 'Alphard' }).locator('.bt-availability-date').first();
      assert.match(await alphardDate.getAttribute('title'), /Menunggu konfirmasi mitra/, viewport.label + ': partner-pending status is attached to its actual date');
      const avanzaDate = page.locator('#vehicleList .bt-vehicle-card').filter({ hasText: 'Avanza' }).locator('.bt-availability-date').first();
      assert.match(await avanzaDate.getAttribute('title'), /Belum memenuhi batas pemesanan/, viewport.label + ': lead-time status overrides a contradictory physical-availability flag');
      assert.ok(await avanzaDate.evaluate(el=>el.classList.contains('is-booking-window')), viewport.label + ': lead-time date is visually excluded, never green/available');
      const blockedDate=page.locator('#vehicleList .bt-vehicle-card').filter({hasText:'Ertiga'}).locator('.bt-availability-date').first();
      assert.ok(await blockedDate.evaluate(el=>el.classList.contains('is-unavailable')),viewport.label+': backend blocked status overrides a contradictory available=true flag');
      const unknownDate=page.locator('#vehicleList .bt-vehicle-card').filter({hasText:'Rush'}).locator('.bt-availability-date').first();
      assert.ok(await unknownDate.evaluate(el=>el.classList.contains('is-unknown')),viewport.label+': a missing backend status never becomes green from available=true alone');
      const previewLayout=await availabilityStrip.evaluate(el=>({display:getComputedStyle(el).display,visibility:getComputedStyle(el).visibility,height:el.getBoundingClientRect().height}));
      assert.notEqual(previewLayout.display,'none',viewport.label+': live date strip remains visible on desktop only');
      assert.equal(previewLayout.visibility,'visible',viewport.label+': desktop date strip is not visibility-hidden');
      assert.ok(previewLayout.height>0,viewport.label+': desktop date strip has visible layout height');
      assert.equal(await availabilityStrip.locator('.bt-availability-date').count(),7,viewport.label+': all seven daily statuses remain rendered on desktop');
      assert.equal(availabilityRequestCount,7,viewport.label+': seven daily checks run only on desktop');
    }
    const shell = await page.evaluate(() => {
      const hero = document.querySelector('.bt-hero');
      const copy = hero.querySelector('.bt-wrap.bt-hero-copy');
      const content = copy.querySelector('.bt-hero-content');
      const header = document.querySelector('.bt-site-header');
      const footer = document.querySelector('.bt-site-footer');
      return {
        headers: document.querySelectorAll('.bt-site-header').length,
        footers: document.querySelectorAll('.bt-site-footer').length,
        headerHeight: header.getBoundingClientRect().height,
        headerPosition: getComputedStyle(header).position,
        headerTransform: getComputedStyle(header).transform,
        footerHasMasterIdentity: !!footer.querySelector('.bt-footer-identity'),
        heroTop: hero.getBoundingClientRect().top,
        heroHeight: hero.getBoundingClientRect().height,
        heroWidth: hero.getBoundingClientRect().width,
        heroH1Font: getComputedStyle(content.querySelector('h1')).fontSize,
        heroH1LineHeight: getComputedStyle(content.querySelector('h1')).lineHeight,
        heroDescriptionFont: getComputedStyle(content.querySelector('p')).fontSize,
        heroCopyPaddingTop: getComputedStyle(copy).paddingTop,
        heroCopyPaddingBottom: getComputedStyle(copy).paddingBottom,
        booking: (() => { const form=hero.querySelector('.bt-home-booking'), r=form.getBoundingClientRect(), button=form.querySelector('button').getBoundingClientRect(); return {top:r.top,bottom:r.bottom,height:r.height,width:r.width,columns:getComputedStyle(form).gridTemplateColumns,buttonLeft:button.left,buttonRight:button.right,buttonHeight:button.height,formBottom:r.bottom}; })(),
        heroLeft: hero.getBoundingClientRect().left,
        copyLeft: copy.getBoundingClientRect().left,
        copyWidth: copy.getBoundingClientRect().width,
        contentLeft: content.getBoundingClientRect().left,
        contentWidth: content.getBoundingClientRect().width,
        headerLeft: header.querySelector('.bt-brand').getBoundingClientRect().left,
        footerLeft: footer.querySelector('.bt-footer-inner').getBoundingClientRect().left,
        footerWidth: footer.querySelector('.bt-footer-inner').getBoundingClientRect().width,
        pageWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        heroClass: hero.className,
        oldHeroCount: document.querySelectorAll('.bt-home-hero').length
      };
    });
    assert.equal(shell.headers, 1, viewport.label + ': one shared master navbar');
    assert.equal(shell.footers, 1, viewport.label + ': one shared master footer');
    assert.equal(shell.footerHasMasterIdentity, true, viewport.label + ': footer comes from the shared shell');
    assert.equal(shell.oldHeroCount, 0, viewport.label + ': legacy rental hero is removed');
    assert.equal(shell.headerPosition, 'sticky', viewport.label + ': shared header uses sticky positioning');
    assert.equal(shell.heroLeft, 0, viewport.label + ': master hero begins at the viewport edge');
    assert.equal(shell.heroWidth, viewport.width, viewport.label + ': master hero is full viewport width');
    if (viewport.width >= 761) {
      assert.ok(Math.abs(shell.copyLeft - shell.headerLeft) <= 1, viewport.label + ': master hero aligns with navbar container');
      assert.ok(Math.abs(shell.copyLeft - shell.footerLeft) <= 1, viewport.label + ': master hero aligns with footer container');
    } else {
      assert.ok(shell.copyLeft >= 0 && shell.copyLeft + shell.copyWidth <= viewport.width + 1, viewport.label + ': mobile hero copy stays inside the viewport');
    }
    assert.equal(shell.scrollWidth, shell.pageWidth, viewport.label + ': page has no horizontal overflow');
    if (viewport.width >= 1280) {
      assert.equal(shell.headerHeight, 95, 'desktop: shared navbar remains 95px');
      assert.equal(Math.round(shell.copyWidth), 1180, 'desktop: hero copy uses the 1180px master container');
      assert.ok(Math.abs(shell.contentWidth - shell.copyWidth * .7) <= 2, 'desktop: hero content uses the master 70% width');
      assert.equal(Math.round(shell.footerWidth), 1180, 'desktop: footer uses the same 1180px master container');
    } else if (viewport.width <= 760) {
      assert.equal(shell.headerHeight, 55, 'mobile: shared navbar remains 55px');
      assert.ok(Math.abs(shell.contentWidth - shell.copyWidth) <= 1, 'mobile: hero content uses the full master container');
      assert.ok(shell.heroHeight >= 260 && shell.heroHeight <= 410, viewport.label + ': rental hero stays content-led and compact');
      assert.ok(Number.parseFloat(shell.heroH1Font) <= 35, viewport.label + ': rental hero title uses a mobile-specific scale');
      assert.ok(Number.parseFloat(shell.heroDescriptionFont) <= 14.5, viewport.label + ': rental hero description remains compact');
      assert.ok(shell.booking.height >= 80 && shell.booking.height <= 125, viewport.label + ': booking form stays compact in two rows');
      assert.ok(shell.booking.buttonHeight >= 34, viewport.label + ': booking CTA remains comfortably tappable');
      assert.ok(shell.booking.buttonLeft >= 0 && shell.booking.buttonRight <= viewport.width + 1, viewport.label + ': booking CTA stays inside the viewport');
      assert.ok(shell.booking.bottom <= shell.heroTop + shell.heroHeight + 1, viewport.label + ': booking form remains inside the hero');
    }

    const vehicleFrame = await page.evaluate(() => {
      const card = document.querySelector('#vehicleList .bt-vehicle-card');
      const photo = card?.querySelector('.bt-vehicle-photo');
      const copy = card?.querySelector('.bt-vehicle-copy');
      if (!card || !photo || !copy) return null;
      const cardRect = card.getBoundingClientRect();
      const photoRect = photo.getBoundingClientRect();
      const copyRect = copy.getBoundingClientRect();
      const vehicleName=card.querySelector('.bt-vehicle-name'),vehicleYear=card.querySelector('.bt-vehicle-make'),vehicleSpecs=card.querySelector('.bt-vehicle-specs');
      const vehicleYearBottom=vehicleYear?.getBoundingClientRect().bottom??null;
      const vehicleSpecsTop=card.querySelector('.bt-vehicle-spec')?.getBoundingClientRect().top??null;
      return {
        titleYearSpecGap: vehicleYearBottom===null||vehicleSpecsTop===null?null:vehicleSpecsTop-vehicleYearBottom,
        titleFontSize: vehicleName?getComputedStyle(vehicleName).fontSize:null,
        cardLeft: cardRect.left,
        cardWidth: cardRect.width,
        photoLeft: photoRect.left,
        photoRight: photoRect.right,
        photoWidth: photoRect.width,
        imageRect: (() => { const img=photo.querySelector('img'), r=img.getBoundingClientRect(); return {left:r.left,right:r.right,width:r.width,objectFit:getComputedStyle(img).objectFit,objectPosition:getComputedStyle(img).objectPosition}; })(),
        copyLeft: copyRect.left,
        copyZIndex: getComputedStyle(copy).zIndex,
        photoOverflow: getComputedStyle(photo).overflow,
        photoMarginLeft: getComputedStyle(photo).marginLeft,
        copyRight: copyRect.right,
        cardColumns: getComputedStyle(card).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length,
        photoTouchesLeftBorder: Math.abs(photoRect.left-cardRect.left)<=1.1,
        bottomRow: (() => { const row=card.querySelector('.bt-vehicle-bottom'), price=window.innerWidth<=760?card.querySelector('.bt-vehicle-price-mobile'):window.innerWidth>=1025?card.querySelector('.bt-vehicle-availability'):card.querySelector('.bt-vehicle-action'), action=card.querySelector('.bt-vehicle-action'); const a=price.getBoundingClientRect(), b=action.getBoundingClientRect(); return {alignItems:getComputedStyle(row).alignItems,flexWrap:getComputedStyle(row).flexWrap,priceCenter:(a.top+a.bottom)/2,actionCenter:(b.top+b.bottom)/2,actionLeft:b.left,actionRight:b.right,copyRight:copyRect.right}; })(),
         priceTop: (()=>{const el=card.querySelector('.bt-vehicle-price-top'),spec=card.querySelector('.bt-vehicle-specs'),a=el.getBoundingClientRect(),b=spec.getBoundingClientRect(),price=el.querySelector('strong');return {display:getComputedStyle(el).display,left:a.left,right:a.right,center:(a.top+a.bottom)/2,specCenter:(b.top+b.bottom)/2,kicker:el.querySelector('.bt-price-kicker')?.textContent,hasStrikethrough:!!el.querySelector('del'),amountColor:getComputedStyle(price).color,amountFont:getComputedStyle(price).fontFamily,amountSize:getComputedStyle(price).fontSize,objectFit:getComputedStyle(card.querySelector('.bt-vehicle-seo-image')).objectFit};})(),
         availability: (()=>{const el=card.querySelector('.bt-vehicle-availability');if(!el)return {display:'none',heading:'',dateCount:0,totalDates:0,actionWidth:card.querySelector('.bt-vehicle-action').getBoundingClientRect().width,actionHeight:card.querySelector('.bt-vehicle-detail').getBoundingClientRect().height,datesText:[]};const dates=[...card.querySelectorAll('.bt-availability-date')].filter(x=>x.getBoundingClientRect().width>0),heading=el.querySelector('.bt-availability-heading');return {display:getComputedStyle(el).display,heading:heading.textContent.trim(),dateCount:dates.length,totalDates:el.querySelectorAll('.bt-availability-date').length,actionWidth:card.querySelector('.bt-vehicle-action').getBoundingClientRect().width,actionHeight:card.querySelector('.bt-vehicle-detail').getBoundingClientRect().height,datesText:dates.map(x=>x.textContent)};})(),
        columns: getComputedStyle(card).gridTemplateColumns,
        copyColumns: getComputedStyle(copy).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length
      };
    });
    assert.ok(vehicleFrame, viewport.label + ': first vehicle photo frame exists');
    if (viewport.width >= 1025) {
      assert.equal(vehicleFrame.cardColumns, 3, 'desktop: vehicle card has separate photo, information, and price/action columns');
      assert.ok(vehicleFrame.photoTouchesLeftBorder, 'desktop: vehicle photo reaches the full card left border');
      assert.equal(vehicleFrame.priceTop.display, 'flex', 'desktop: price occupies the dedicated third column');
      assert.equal(vehicleFrame.priceTop.hasStrikethrough, true, 'desktop: discounted price replaces the starting-price label with a strikethrough original price');
      assert.equal(vehicleFrame.priceTop.kicker, undefined, 'desktop: discounted price does not repeat the starting-price label');
      assert.equal(vehicleFrame.priceTop.objectFit, 'contain', 'desktop: full vehicle image is visible without cropping');
      assert.ok(Math.abs(vehicleFrame.priceTop.center-vehicleFrame.priceTop.specCenter)<=8, 'desktop: price aligns vertically with passenger and luggage specifications');
      assert.equal(vehicleFrame.priceTop.amountColor, 'rgb(23, 52, 78)', 'desktop: price uses professional navy typography, not orange');
      assert.ok(vehicleFrame.priceTop.amountFont.toLowerCase().includes('inter'), 'desktop: price uses Inter numeric typography');
      assert.equal(vehicleFrame.availability.display, 'flex', 'desktop: availability is visible in the information column');
      assert.equal(vehicleFrame.availability.heading, 'Available on', 'desktop: dates are labeled as backend availability');
      assert.equal(vehicleFrame.availability.dateCount, 7, 'desktop: seven live date indicators are visible');
      assert.ok(vehicleFrame.availability.actionWidth>=70, 'desktop: detail action has a dedicated 70px+ column');
      assert.ok(vehicleFrame.availability.actionHeight<=27, 'desktop: detail action remains compact');
    } else if (viewport.width >= 761) {
      assert.equal(vehicleFrame.priceTop.display, 'block', 'tablet: price stays in the upper specification row');
      assert.equal(vehicleFrame.priceTop.kicker, 'Mulai dari', 'tablet: starting-price label appears above the amount');
      assert.equal(vehicleFrame.availability.display, 'none', 'tablet: seven-day availability is hidden');
      assert.equal(vehicleFrame.availability.totalDates, 0, 'tablet: no availability dates are rendered');
      assert.ok(vehicleFrame.titleYearSpecGap >= 0 && vehicleFrame.titleYearSpecGap <= 15.5, 'tablet: Seat/Luggage begins no more than 15px below the vehicle year');
    } else {
      assert.equal(vehicleFrame.priceTop.display, 'none', viewport.label+': upper price is hidden on mobile');
      assert.equal(vehicleFrame.availability.display, 'none', viewport.label+': mobile cards hide the seven-day availability strip');
      assert.equal(vehicleFrame.availability.totalDates, 0, viewport.label+': mobile cards render no availability dates');
    }

    if (viewport.width >= 1025) {
      assert.ok(vehicleFrame.photoTouchesLeftBorder, 'desktop: photo frame touches the card border without an inset');
      assert.equal(vehicleFrame.photoMarginLeft, '0px', 'desktop: photo frame has no artificial left margin');
      assert.equal(vehicleFrame.imageRect.objectFit, 'contain', 'desktop: full vehicle photo is never cropped');
      assert.ok(vehicleFrame.photoWidth >= (vehicleFrame.cardWidth - 2) * .29, 'desktop: image receives its own proportional first column');
      assert.ok(vehicleFrame.photoWidth >= 245, 'desktop: widened photo track keeps a 245px minimum');
      assert.equal(await page.locator('#vehicleList .bt-vehicle-card .bt-vehicle-name').first().evaluate(el=>getComputedStyle(el).fontSize), '14px', 'desktop: vehicle title uses a compact 14px size');
      assert.ok(vehicleFrame.cardWidth > 0, 'desktop: vehicle card geometry remains measurable after title adjustment');
      assert.ok(vehicleFrame.titleYearSpecGap >= 0 && vehicleFrame.titleYearSpecGap <= 15.5, 'desktop: Seat/Luggage begins no more than 15px below the vehicle year');
    } else if (viewport.width <= 340) {
      assert.equal(vehicleFrame.photoMarginLeft, '0px', viewport.label + ': photo frame remains anchored to the card grid');
      assert.ok(Math.abs(vehicleFrame.photoLeft - vehicleFrame.cardLeft - 1) <= 1, viewport.label + ': no extra inset border is added beside the card border');
      assert.ok(Math.abs(vehicleFrame.imageRect.left - vehicleFrame.photoLeft) <= 1, viewport.label + ': image starts flush with the photo frame');
      assert.ok(vehicleFrame.imageRect.right > vehicleFrame.photoRight + 10, viewport.label + ': overlap is limited to the smallest phone viewport');
      assert.equal(vehicleFrame.photoOverflow, 'visible', viewport.label + ': photo frame allows controlled image overlap');
      assert.equal(vehicleFrame.copyZIndex, '1', viewport.label + ': copy remains above the overlapping image');
      assert.equal(vehicleFrame.imageRect.objectFit, 'cover', viewport.label + ': smallest phone uses the controlled front crop');
      assert.equal(vehicleFrame.bottomRow.alignItems, 'center', viewport.label + ': price and detail action share vertical center alignment');
      assert.equal(vehicleFrame.bottomRow.flexWrap, 'nowrap', viewport.label + ': price and detail action remain on one row');
      assert.ok(Math.abs(vehicleFrame.bottomRow.priceCenter - vehicleFrame.bottomRow.actionCenter) <= 1, viewport.label + ': detail action is vertically centered with price');
      assert.ok(vehicleFrame.bottomRow.actionRight <= vehicleFrame.bottomRow.copyRight + 1, viewport.label + ': detail action stays inside the card content');
      assert.ok(vehicleFrame.copyRight <= vehicleFrame.cardLeft + vehicleFrame.cardWidth + 1, viewport.label + ': vehicle copy stays inside the card');
    } else if (viewport.width <= 1024) {
      assert.equal(vehicleFrame.photoMarginLeft, '0px', viewport.label + ': wider phone and tablet photo frame remains unshifted');
      assert.ok(Math.abs(vehicleFrame.photoLeft - vehicleFrame.cardLeft - 1) <= 1, viewport.label + ': photo frame keeps the original card alignment');
      assert.ok(Math.abs(vehicleFrame.imageRect.left - vehicleFrame.photoLeft) <= 1, viewport.label + ': complete vehicle image uses the full photo frame');
      assert.ok(vehicleFrame.imageRect.right <= vehicleFrame.photoRight + 1, viewport.label + ': no overlap beyond the photo frame');
      assert.equal(vehicleFrame.imageRect.objectFit, 'contain', viewport.label + ': complete vehicle image is visible');
      assert.equal(vehicleFrame.photoOverflow, 'hidden', viewport.label + ': image stays clipped to its own frame');
      assert.equal(vehicleFrame.bottomRow.alignItems, 'center', viewport.label + ': price and detail action share vertical center alignment');
      assert.equal(vehicleFrame.bottomRow.flexWrap, 'nowrap', viewport.label + ': price and detail action remain on one row');
      assert.ok(Math.abs(vehicleFrame.bottomRow.priceCenter - vehicleFrame.bottomRow.actionCenter) <= 1, viewport.label + ': detail action is vertically centered with price');
      assert.ok(vehicleFrame.bottomRow.actionRight <= vehicleFrame.bottomRow.copyRight + 1, viewport.label + ': detail action stays inside the card content');
      assert.ok(vehicleFrame.copyRight <= vehicleFrame.cardLeft + vehicleFrame.cardWidth + 1, viewport.label + ': vehicle copy stays inside the card');
    } else {
      assert.equal(vehicleFrame.photoMarginLeft, '0px', viewport.label + ': tablet photo frame remains unchanged');
      assert.ok(Math.abs(vehicleFrame.photoLeft - vehicleFrame.cardLeft - 1) <= 1, viewport.label + ': tablet photo frame keeps its original alignment');
    }

    const layout = await page.evaluate(() => {
      const grid = document.querySelector('.bt-rental-content-layout');
      const main = document.querySelector('.bt-rental-main-column');
      const aside = document.querySelector('.bt-rental-benefits-sidebar');
      const fleet = document.querySelector('#fleet');
      const booking = document.querySelector('#rental-booking-cta');
      const fleetEnd = fleet.querySelector('.bt-fleet-list-end');
      return {
        columns: getComputedStyle(grid).gridTemplateColumns,
        gridWidth: grid.getBoundingClientRect().width,
        gridTop: grid.getBoundingClientRect().top,
        mainWidth: main.getBoundingClientRect().width,
        asideWidth: aside.getBoundingClientRect().width,
        columnGap: getComputedStyle(grid).columnGap,
        fleetEndBottom: fleetEnd?.getBoundingClientRect().bottom ?? null,
        fleetEndLeft: fleetEnd?.getBoundingClientRect().left ?? null,
        fleetEndRight: fleetEnd?.getBoundingClientRect().right ?? null,
        lastVehicleBottom: Array.from(document.querySelectorAll('#vehicleList .bt-vehicle-card')).at(-1)?.getBoundingClientRect().bottom ?? null,
        fleetCardDividerGap: fleetEnd && Array.from(document.querySelectorAll('#vehicleList .bt-vehicle-card')).at(-1) ? fleetEnd.getBoundingClientRect().top - Array.from(document.querySelectorAll('#vehicleList .bt-vehicle-card')).at(-1).getBoundingClientRect().bottom : null,
        mainBottom: main.getBoundingClientRect().bottom,
        gridBottom: grid.getBoundingClientRect().bottom,
        gridRight: grid.getBoundingClientRect().right,
        fleetDividerWidth: fleetEnd?.getBoundingClientRect().width ?? null,
        asideBottom: aside.getBoundingClientRect().bottom,
        fleetBottomPadding: getComputedStyle(fleet).paddingBottom,
        ctaTop: booking.getBoundingClientRect().top,
        ctaMarginTop: getComputedStyle(booking).marginTop,
        inclusionIconSize: getComputedStyle(aside.querySelector('.bt-inclusion-grid-six article .bt-inclusion-title>i')).fontSize,
        inclusionCardColumns: getComputedStyle(aside.querySelector('.bt-inclusion-grid-six article')).gridTemplateColumns,
        asidePosition: getComputedStyle(aside).position,
        asideTop: getComputedStyle(aside).top,
        asideAfterFleet: aside.compareDocumentPosition(fleet) & Node.DOCUMENT_POSITION_FOLLOWING ? false : true,
        asideOrder: getComputedStyle(aside).order,
        bookingInsideMain: main.contains(booking),
        sidebarZoneTitle: aside.querySelector('.bt-rental-side-zones h2')?.textContent.trim() || null,
        pickupDividerMarginTop: getComputedStyle(aside.querySelector('.bt-rental-side-zones')).marginTop,
        pickupDividerPaddingTop: getComputedStyle(aside.querySelector('.bt-rental-side-zones')).paddingTop,
        desktopOnlyVisible: getComputedStyle(aside.querySelector('.bt-rental-side-zones')).display !== 'none',
        sidebarFrame: { borderWidth: getComputedStyle(aside).borderTopWidth, boxShadow: getComputedStyle(aside).boxShadow, padding: getComputedStyle(aside).padding },
        removedSections: ['.bt-driver-hours-section','#faq-sewa-mobil','.bt-service-area-section'].filter(selector => document.querySelector(selector)).length,
        inclusionTitle: aside.querySelector('h2')?.textContent.trim(),
        inclusionCards: aside.querySelectorAll('.bt-inclusion-grid-six article').length,
        servicesColumns: getComputedStyle(document.querySelector('.bt-service-image-grid')).gridTemplateColumns,
        serviceCardCount: document.querySelectorAll('.bt-service-image-grid .bt-service-image-card').length
      };
    });
    assert.equal(layout.bookingInsideMain, false, viewport.label + ': booking CTA is outside the fleet sticky boundary');
    assert.ok(layout.ctaTop > layout.fleetEndBottom, viewport.label + ': CTA remains below the fleet divider');
    assert.equal(layout.ctaMarginTop, '0px', viewport.label + ': CTA has no duplicate external margin');
    assert.equal(layout.removedSections, 0, viewport.label + ': operating hours, FAQ, and service-area sections are removed');
    if (viewport.width >= 1025) {
      assert.equal(layout.sidebarZoneTitle, 'Area Penjemputan', 'desktop: pickup zones moved into right sidebar');
      assert.equal(layout.pickupDividerMarginTop, '30px', 'desktop: pickup divider has 30px spacing above');
      assert.equal(layout.pickupDividerPaddingTop, '30px', 'desktop: pickup divider has 30px spacing below');
      assert.ok(layout.fleetEndBottom !== null, 'desktop: fleet list divider exists as the sticky boundary');
      assert.ok(Math.abs(layout.fleetCardDividerGap - 50) <= 1, 'desktop: final vehicle card has exactly 50px space before the divider');
      assert.ok(Math.abs(layout.mainBottom - (layout.fleetEndBottom + 50)) <= 1, 'desktop: left column reserves exactly 50px after the fleet-list divider');
      assert.ok(Math.abs(layout.fleetEndRight - layout.gridRight) <= 1, 'desktop: the fleet divider extends across both columns to the sidebar edge');
      assert.ok(Math.abs(layout.fleetDividerWidth - (layout.mainWidth + 40 + layout.asideWidth)) <= 1, 'desktop: the original fleet divider is extended across the exact grid width');
      assert.equal(layout.fleetBottomPadding, '50px', 'desktop: fleet divider has 50px breathing room below it');
      assert.ok(Math.abs(layout.ctaTop - layout.fleetEndBottom - 50) <= 1, 'desktop: CTA begins exactly 50px after the shared divider');
      assert.equal(layout.ctaMarginTop, '0px', 'desktop: CTA spacing is supplied by the 50px fleet bottom padding');
      assert.equal(layout.columnGap, '40px', 'desktop: left-right spacing remains consistent at 40px');
      assert.equal(layout.desktopOnlyVisible, true, 'desktop: pickup zones and pre-booking guidance visible');
      assert.equal(layout.sidebarFrame.borderWidth, '0px', 'desktop: outer sidebar frame border is removed');
      assert.equal(layout.sidebarFrame.boxShadow, 'none', 'desktop: outer sidebar shadow is removed');
      assert.equal(layout.sidebarFrame.padding, '0px', 'desktop: outer sidebar padding is removed');
    } else {
      assert.equal(layout.asideOrder, '0', viewport.label + ': price-inclusion panel follows the fleet in normal flow');
      assert.equal(layout.asideAfterFleet, true, viewport.label + ': fleet appears before price inclusions');
      assert.ok(layout.mainWidth <= layout.gridWidth + 1, viewport.label + ': fleet column stretches to container width without intrinsic overflow');
      assert.ok(layout.asideWidth <= layout.gridWidth + 1, viewport.label + ': inclusion panel stays within container width');
      assert.ok(vehicleFrame.cardWidth <= layout.gridWidth + 1, viewport.label + ': vehicle card stays within the mobile content column');
      assert.equal(layout.desktopOnlyVisible, false, viewport.label + ': desktop-only guidance does not alter smaller-screen layout');
      assert.notEqual(layout.sidebarFrame.borderWidth, '0px', viewport.label + ': existing mobile/tablet sidebar frame is preserved');
    }
    assert.equal(layout.inclusionTitle, 'Fasilitas dan Harga Termasuk', viewport.label + ': right panel keeps the correct title');
    assert.equal(layout.inclusionCards, 6, viewport.label + ': all six included facilities remain visible');
    if (viewport.width >= 1280) assert.equal(layout.servicesColumns.split(' ').length, 4, 'desktop: all four transport service cards fit in one row');
    if (viewport.width <= 760) assert.equal(layout.servicesColumns.split(' ').length, 2, 'mobile: transport service cards remain in two columns');
    assert.equal(layout.serviceCardCount, 4, viewport.label + ': all four transport service cards remain present');
    if (viewport.width >= 1025) {
      assert.equal(layout.asidePosition, 'sticky', 'desktop: inclusion panel is sticky');
      assert.equal(layout.asideTop, '115px', 'desktop: inclusion panel clears the 95px master navbar');
      assert.equal(layout.columnGap, '40px', 'desktop: content columns have a 40px gap');
      assert.ok(layout.asideWidth >= 300 && layout.asideWidth <= 340, 'desktop: right information panel is narrowed to 300–340px');
      assert.equal(layout.inclusionIconSize, '23px', 'desktop: inclusion icons are enlarged');
      assert.ok(layout.inclusionCardColumns.includes('34px'), 'desktop: inclusion icon sits beside title and description');
      await page.locator('#vehicleList .bt-vehicle-card').first().hover();
      const hoverMotion = await page.locator('#vehicleList .bt-vehicle-card').first().evaluate(card => ({cardTransform:getComputedStyle(card).transform,imageTransform:getComputedStyle(card.querySelector('img')).transform}));
      assert.equal(hoverMotion.cardTransform, 'none', 'desktop: vehicle card does not lift on hover');
      assert.equal(hoverMotion.imageTransform, 'none', 'desktop: vehicle photo does not zoom on hover');
      const fleetBox = await page.locator('#fleet').boundingBox();
      await page.evaluate(y => window.scrollTo(0, y + 500), fleetBox.y);
      await page.waitForTimeout(120);
      const stickyMid = await page.locator('.bt-rental-benefits-sidebar').evaluate(el => el.getBoundingClientRect().top);
      assert.ok(Math.abs(stickyMid - 115) <= 2, 'desktop: inclusion panel stays pinned while scrolling through the fleet list');
      const headerMetrics = await page.locator('.bt-site-header').evaluate(el => ({top:el.getBoundingClientRect().top,position:getComputedStyle(el).position,transform:getComputedStyle(el).transform,parent:getComputedStyle(el.parentElement).overflowY,bodyHeight:document.body.getBoundingClientRect().height,scrollY:window.scrollY}));
      console.log('RENTAL STICKY HEADER METRICS '+JSON.stringify(headerMetrics));
      assert.ok(Math.abs(headerMetrics.top) <= 1, 'desktop: shared navbar remains pinned at the top while scrolling');
      await page.locator('#fleet').evaluate(el => el.scrollIntoView({ block: 'end' }));
      await page.waitForTimeout(120);
      const stopBoundary = await page.evaluate(() => {
        const aside = document.querySelector('.bt-rental-benefits-sidebar').getBoundingClientRect();
        const divider = document.querySelector('#fleet .bt-fleet-list-end').getBoundingClientRect();
        return { asideBottom: aside.bottom, dividerBottom: divider.bottom, difference: divider.bottom - aside.bottom };
      });
      assert.ok(Math.abs(stopBoundary.difference - 50) <= 2, 'desktop: sticky panel ends exactly 50px above the shared divider');
    } else {
      assert.equal(layout.asidePosition, 'static', viewport.label + ': sticky side panel is disabled outside desktop');
      assert.equal(await page.locator('.bt-rental-content-layout').evaluate(el => getComputedStyle(el).display), viewport.width <= 760 ? 'flex' : 'grid', viewport.label + ': content reflows without desktop sticky behavior');
    }
    if (viewport.width === 320) {
      const searchDates=await page.evaluate(()=>{
        const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-').map(Number);
        const start=new Date(Date.UTC(parts[0],parts[1]-1,parts[2]+10));
        const end=new Date(Date.UTC(parts[0],parts[1]-1,parts[2]+11));
        const iso=d=>[d.getUTCFullYear(),String(d.getUTCMonth()+1).padStart(2,'0'),String(d.getUTCDate()).padStart(2,'0')].join('-');
        return {start:iso(start),end:iso(end)};
      });
      const mobileFormState=await page.evaluate(({start,end})=>{
        const pickup=document.getElementById('pickupDate'),ret=document.getElementById('returnDate'),form=document.getElementById('rentalSearchForm');
        pickup.type='date';pickup.value=start;ret.type='date';ret.value=end;
        document.getElementById('guestCount').value='2';
        const prevented=!form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
        return {prevented,pickup:pickup.value,returnDate:ret.value,guestCount:document.getElementById('guestCount').value,formExists:!!form};
      },{start:searchDates.start,end:searchDates.end});
      console.log('MOBILE FORM DISPATCH '+JSON.stringify(mobileFormState));
      await page.waitForTimeout(500);
      console.log('MOBILE FORM AFTER DISPATCH note='+await page.locator('#resultsNote').textContent()+' requests='+availabilityRequestCount);
      assert.equal(mobileFormState.prevented,true,'mobile: rental search form submit handler is attached and prevents native navigation');
      await page.waitForFunction(()=>{const note=document.querySelector('#resultsNote')?.textContent||'';return note.includes('Menampilkan')||note.includes('Status tanggal belum dapat dipastikan');},null,{timeout:15000});
      const initialSearchNote=await page.locator('#resultsNote').textContent();
      console.log('MOBILE ACTIVE SEARCH RESULT '+initialSearchNote+' requests='+availabilityRequestCount);
      assert.match(initialSearchNote,/menunggu konfirmasi mitra/i,'mobile search: Luxury partner supply is reported as pending');
      assert.match(initialSearchNote,/belum memenuhi batas pemesanan/i,'mobile search: lead-time eligibility is reported separately');
      const mobileRequestCountBeforeRefresh=availabilityRequestCount,visibleCardCountBeforeRefresh=await page.locator('#vehicleList .bt-vehicle-card').count();
      backendHasInventory=false;
      await page.waitForTimeout(22000);
      assert.equal(availabilityRequestCount,mobileRequestCountBeforeRefresh+1,'mobile: only the active selected-date search refreshes; seven-day preview stays off');
      assert.equal(await page.locator('#vehicleList .bt-vehicle-card').count(),visibleCardCountBeforeRefresh,'mobile: a live refresh preserves the visible vehicle cards instead of collapsing the list');
      const refreshedVehicleStatus=await page.locator('#vehicleList .bt-vehicle-card').filter({hasText:'Calya'}).locator('.bt-vehicle-status').textContent();
      assert.equal(refreshedVehicleStatus.trim(),'Tidak tersedia','mobile: a vehicle booked through another channel remains visible with an updated unavailable status');
    }
    if (viewport.width >= 1280) {
      const desktopRequestCountBeforeRefresh=availabilityRequestCount;
      const cardGeometryBeforeRefresh=await page.locator('#vehicleList .bt-vehicle-card').evaluateAll(cards=>cards.map(card=>({id:card.dataset.vehicleId,height:card.getBoundingClientRect().height})));
      backendHasInventory=false;
      await page.waitForTimeout(22000);
      assert.equal(availabilityRequestCount,desktopRequestCountBeforeRefresh+7,'desktop: seven calendar requests repeat within the 20-second polling window');
      const cardGeometryAfterRefresh=await page.locator('#vehicleList .bt-vehicle-card').evaluateAll(cards=>cards.map(card=>({id:card.dataset.vehicleId,height:card.getBoundingClientRect().height})));
      assert.deepEqual(cardGeometryAfterRefresh.map(card=>card.id),cardGeometryBeforeRefresh.map(card=>card.id),'desktop: live refresh never removes or rebuilds vehicle cards');
      cardGeometryBeforeRefresh.forEach((card,index)=>assert.ok(Math.abs(card.height-cardGeometryAfterRefresh[index].height)<=1,'desktop: card '+card.id+' keeps a fixed height during live refresh'));
      const refreshedDates=page.locator('#vehicleList .bt-vehicle-card').filter({hasText:'Calya'}).locator('.bt-availability-date.is-unavailable');
      assert.equal(await refreshedDates.count(),7,'desktop: a booking committed in the backend is reflected across all seven refreshed date indicators');
    }
    console.log('PASS rental layout ' + viewport.label + ': ' + JSON.stringify({ shell, layout }));
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}


// Read-only live backend audit: records the seven Bali dates and authoritative status groups.
const baliDateParts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(part=>[part.type,part.value]));
const baliYear=Number(baliDateParts.year),baliMonth=Number(baliDateParts.month),baliDay=Number(baliDateParts.day);
const liveAuditDates=Array.from({length:7},(_,index)=>{const d=new Date(Date.UTC(baliYear,baliMonth-1,baliDay+index));return [d.getUTCFullYear(),String(d.getUTCMonth()+1).padStart(2,'0'),String(d.getUTCDate()).padStart(2,'0')].join('-');});
try{
 const liveAudit=await Promise.all(liveAuditDates.map(async date=>{
  const response=await fetch('https://bali-trans-api-production.up.railway.app/api/v1/fleet/availability?'+new URLSearchParams({start_date:date,end_date:date}),{headers:{Accept:'application/json'},signal:AbortSignal.timeout(12000),cache:'no-store'});
  if(!response.ok)throw new Error('HTTP '+response.status+' for '+date);
  const data=await response.json();
  if(data.start_date!==date||data.end_date!==date||data.inventory_source!=='physical_units_and_shared_calendar'||!Array.isArray(data.items))throw new Error('backend response contract mismatch for '+date);
  const groups={available:[],unavailable:[],booking_window_not_open:[],needs_partner_confirmation:[],unknown:[]};
  for(const item of data.items){const code=String(item.vehicle_code||'').trim();if(!code)continue;const status=String(item.availability_status||'').trim().toLowerCase();if(status==='booking_window_not_open')groups.booking_window_not_open.push(code);else if(status==='needs_partner_confirmation')groups.needs_partner_confirmation.push(code);else if(item.available===true&&status==='available')groups.available.push(code);else if(item.available===false||['unavailable','booked','blocked','maintenance','external_booking','driver_unavailable','unit_unavailable','inactive','retired'].includes(status))groups.unavailable.push(code);else groups.unknown.push(code);}
  return {date,checked_at:data.checked_at,counts:Object.fromEntries(Object.entries(groups).map(([key,value])=>[key,value.length])),groups};
 }));
 console.log('LIVE BACKEND SEVEN-DAY AVAILABILITY AUDIT '+JSON.stringify(liveAudit));
}catch(error){console.warn('LIVE BACKEND SEVEN-DAY AUDIT SKIPPED '+error.message);}
