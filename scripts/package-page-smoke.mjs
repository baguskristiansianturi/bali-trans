import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
const root=process.cwd(),mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url||'/', 'http://127.0.0.1').pathname;let file=path.resolve(root,'.'+(pathname==='/'?'/index.html':decodeURIComponent(pathname)));if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}const info=await stat(file);if(info.isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file));}catch{res.writeHead(404).end();}});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
try{
 // Things to Do opens with a compact asymmetric category collage.
 {
  const page=await browser.newPage({viewport:{width:390,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push('console: '+msg.text());});
  await page.goto('http://127.0.0.1:4173/things-to-do-bali.html',{waitUntil:'domcontentloaded'});
  await page.waitForTimeout(500);
  const initial=await page.evaluate(()=>{
   const grids=[...document.querySelectorAll('#tdResultsGrid .td-mosaic-grid')];
   const cards=[...document.querySelectorAll('#tdResultsGrid .td-mosaic-card')];
   return {
    sections:grids.length,
    activityCards:grids[0]?.querySelectorAll('[data-activity-group]').length||0,
    destinationCards:grids[1]?.querySelectorAll('[data-destination-type]').length||0,
    columns:grids[0]?getComputedStyle(grids[0]).gridTemplateColumns.split(' ').length:0,
    variedShapes:new Set(cards.flatMap(c=>['td-mosaic-feature','td-mosaic-horizontal','td-mosaic-tall','td-mosaic-small'].filter(k=>c.classList.contains(k)))).size,
    hasRepeatedDetailCta:!!document.querySelector('#tdResultsGrid .td-card-detail'),
    scrollWidth:document.documentElement.scrollWidth,
    viewport:innerWidth
   };
  });
  if(initial.sections!==2||initial.activityCards!==10||initial.destinationCards!==4||initial.columns!==2||initial.variedShapes<3||initial.hasRepeatedDetailCta)throw Error('Things to Do category collage mismatch: '+JSON.stringify(initial)+'; JS errors: '+errors.join(' | '));
  if(initial.scrollWidth>initial.viewport+2)throw Error('Things to Do mobile overflow: '+JSON.stringify(initial));
  await page.locator('#tdResultsGrid [data-activity-group]').first().click();
  await page.waitForTimeout(150);
  const category=await page.evaluate(()=>({cards:document.querySelectorAll('#tdResultsGrid .td-card').length,home:document.querySelector('#tdResultsGrid').classList.contains('td-category-home')}));
  if(category.cards<1||category.home)throw Error('Things to Do category navigation failed: '+JSON.stringify(category));
  if(errors.length)throw Error('Things to Do browser errors: '+errors.join(' | '));
  console.log('PASS Things to Do mobile collage: 10 activity + 4 destination cards, varied layouts, category navigation');
  await page.close();
 }
 for(const width of [360,390,430]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4173/?page=package-4-hari-3-malam',{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.bt4p #bt4-with-hotel',{timeout:20000});
  await page.waitForTimeout(250);
  const dims=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
  if(dims.scroll>dims.viewport+2)throw Error('Package page overflow at '+width+': '+JSON.stringify(dims));
  const toggle=page.locator('#bt4-with-hotel'),total=page.locator('#bt4-total'),booking=page.locator('#bt4-book');
  if((await total.innerText()).trim()!=='Rp5.500.000')throw Error('Incorrect default no-hotel total: '+await total.innerText());
  await page.locator('.bt4p-switch').click();
  await page.locator('#bt4-hotel').selectOption('4');
  if((await total.innerText()).trim()!=='Rp8.900.000')throw Error('Incorrect hotel total: '+await total.innerText());
  await page.locator('#bt4-vehicle').selectOption('zenix');
  const href=await booking.getAttribute('href');
  if(!href.includes('service=full-day-tour')||!href.includes('fare=4450000')||!href.includes('vehicle=zenix')||!href.includes('vehicleName=Toyota%20Innova%20Zenix'))throw Error('Booking URL missing selected fare: '+href);
  if(await page.locator('.bt4p-quick-offer').count()!==0)throw Error('Removed top price card should stay absent');
  if(await page.locator('.bt4p-hero + .bt4p-introduction').count()!==1)throw Error('Introduction should follow hero directly after removing top price card');
  const noteCount=await page.locator('.bt4p-note-item').count();
  if(noteCount!==12)throw Error('Expected 3 structured notes for each day, got '+noteCount);
  const badTimes=await page.locator('.bt4p-plan-row b').allTextContents();
  if(badTimes.some(t=>/Pagi|Siang|Sore|Malam|Menjelang|Setelah/i.test(t)))throw Error('Itinerary still uses broad time labels: '+badTimes.join(', '));
  if(errors.length)throw Error('Page JS errors: '+errors.join('; '));
  console.log('PASS 4D3N mobile '+width+'px; pricing toggle, hotel dropdown, direct booking, 12 notes and hourly itinerary');
  await page.close();
 }
 const page=await browser.newPage({viewport:{width:390,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/?page=package-3-hari-2-malam',{waitUntil:'domcontentloaded'});
 await page.waitForSelector('.bt4p #cara-pesan',{timeout:20000});
 await page.waitForTimeout(250);
 const title=(await page.locator('.bt4p-hero h1').innerText()).replace(/\s+/g,' ').trim();
 if(title!=='Paket Wisata Bali 3 Hari 2 Malam')throw Error('Unexpected 3D2N hero title: '+title);
 if(await page.locator('.bt4p-day').count()!==3)throw Error('3D2N must render exactly three itinerary days');
 if(await page.locator('.bt4p-day-nav [data-day="4"]').count()!==0)throw Error('3D2N navigation must not show day four');
 if(await page.locator('.bt4p-place').count()!==8)throw Error('3D2N should show eight destination cards');
  const cardAudit=await page.locator('.bt4p-place').evaluateAll(cards=>cards.map(card=>({children:[...card.children].map(x=>x.tagName),content:[...card.children[1].children].map(x=>x.tagName),cta:!!card.querySelector('.bt4p-place-link'),display:getComputedStyle(card).display,borderRadius:getComputedStyle(card).borderRadius})));if(cardAudit.some(x=>x.children.join(',')!=='IMG,DIV'||x.content.join(',')!=='H3,P,SPAN'||!x.cta||x.display!=='flex'||x.borderRadius!=='9px'))throw Error('Short package destination card structure/design mismatch: '+JSON.stringify(cardAudit));
 if(!(await page.locator('.bt4p').innerText()).includes('Tirta Empul')||!(await page.locator('.bt4p').innerText()).includes('Tanah Lot'))throw Error('3D2N destinations are incomplete');
 if(!(await page.locator('#harga').innerText()).includes('Minta penawaran harga'))throw Error('3D2N price inquiry CTA missing');
 if(errors.length)throw Error('3D2N JS errors: '+errors.join('; '));
 console.log('PASS 3D2N mobile 390px; shared template, three itinerary days, eight destinations and quote CTA');
 await page.close();

 for(const days of [5,6,7,8,9,10]){
  const nights=days-1,id=days+'-hari-'+nights+'-malam';
  const page=await browser.newPage({viewport:{width:390,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4173/?page=package-'+id,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.bt4p #bt4-total',{timeout:20000});
  await page.waitForTimeout(120);
  const root=page.locator('.bt4p');
  if(await page.locator('.bt4p-long').count()!==0)throw Error(days+'D page still uses a separate long-stay layout');
  const count=await root.locator('.bt4p-day').count();
  if(count!==days)throw Error(days+'D page should render '+days+' days, got '+count);
  const title=(await root.locator('.bt4p-hero h1').innerText()).replace(/\s+/g,' ').trim();
  if(title!=='Paket Wisata Bali '+days+' Hari '+nights+' Malam')throw Error('Unexpected '+days+'D title: '+title);
  const dims=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
  if(dims.scroll>dims.viewport+2)throw Error(days+'D mobile overflow: '+JSON.stringify(dims));
  if(await root.locator('.bt4p-day-nav [data-day]').count()!==days)throw Error(days+'D day navigation count mismatch');
  if(await root.locator('.bt4p-subnav [data-subsection]').count()!==3)throw Error(days+'D must have the same three subsection tabs');
  const expectedCards=await page.evaluate(()=>Array.from(document.querySelectorAll('.bt4p-day-destinations .bt4p-place')).length);
  if(expectedCards<days)throw Error(days+'D destination card count is too low: '+expectedCards);
  if(await root.locator('.bt4p-day-destinations .bt4p-place img[alt]').count()!==expectedCards)throw Error(days+'D destination image alt text mismatch');
  const cardAudit=await root.locator('.bt4p-day-destinations .bt4p-place').evaluateAll(cards=>cards.map(card=>({children:[...card.children].map(x=>x.tagName),content:[...card.children[1].children].map(x=>x.tagName),cta:!!card.querySelector('.bt4p-place-link'),display:getComputedStyle(card).display,borderRadius:getComputedStyle(card).borderRadius})));if(cardAudit.some(x=>x.children.join(',')!=='IMG,DIV'||x.content.join(',')!=='H3,P,SPAN'||!x.cta||x.display!=='flex'||x.borderRadius!=='9px'))throw Error(days+'D destination card structure/design mismatch: '+JSON.stringify(cardAudit));
  if(await root.locator('.bt4p-note-item').count()!==days*3)throw Error(days+'D structured notes count mismatch');
  const nav10=page.locator('.bt4p-day-nav [data-day="'+days+'"]');
  await nav10.click();
  if(!(await nav10.evaluate(el=>el.classList.contains('is-active'))))throw Error(days+'D final day tab did not become active');
  await page.locator('.bt4p-switch').click();
  await page.locator('#bt4-hotel').selectOption('3');
  await page.locator('#bt4-guests').selectOption('3');
  const total=(await page.locator('#bt4-total').innerText()).trim();
  if(!total.startsWith('Rp'))throw Error(days+'D shared pricing calculator did not update');
  if(errors.length)throw Error(days+'D JS errors: '+errors.join('; '));
  console.log('PASS '+days+'D'+nights+'N mobile 390px; shared master layout, '+days+' days, '+expectedCards+' destination cards, 3 tabs/day, notes and pricing');
  await page.close();
 }
}finally{await browser.close();server.close();}
