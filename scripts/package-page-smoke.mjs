import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
const root=process.cwd(),mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url||'/', 'http://127.0.0.1').pathname;let file=path.resolve(root,'.'+(pathname==='/'?'/index.html':decodeURIComponent(pathname)));if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}const info=await stat(file);if(info.isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file));}catch{res.writeHead(404).end();}});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
try{
 for(const width of [360,390,430]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',msg=>{if(msg.type()==='error')errors.push('console: '+msg.text());});
  const response=await page.goto('http://127.0.0.1:4173/paket-wisata-bali-4-hari-3-malam.html',{waitUntil:'domcontentloaded'});
  try {
   await page.waitForSelector('.bt4p #bt4-with-hotel',{timeout:20000});
  } catch(error) {
   const state=await page.evaluate(()=>({title:document.title,app:document.querySelector('#appContainer')?.innerText?.slice(0,1200)||'',body:document.body.innerText.slice(0,1200),navigate:typeof window.navigateTo,render:typeof window.renderFourDayPackageView}));
   throw Error('4D3N route did not render; HTTP '+response?.status()+'; state='+JSON.stringify(state)+'; browser errors='+errors.join(' | ')+'; wait='+error.message);
  }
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
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',msg=>{if(msg.type()==='error')errors.push('console: '+msg.text());});
 const response=await page.goto('http://127.0.0.1:4173/paket-wisata-bali-3-hari-2-malam.html',{waitUntil:'domcontentloaded'});
 try { await page.waitForSelector('.bt4p #cara-pesan',{timeout:20000}); }
 catch(error) {
  const state=await page.evaluate(()=>({pathname:location.pathname,title:document.title,app:document.querySelector('#appContainer')?.innerText?.slice(0,1400)||'',hasData:!!window.BALI_TOUR_PACKAGE_3D_DATA,render:typeof window.renderThreeDayPackageView,navigate:typeof window.navigateTo}));
  throw Error('3D2N route did not render; HTTP '+response?.status()+'; state='+JSON.stringify(state)+'; browser errors='+errors.join(' | ')+'; wait='+error.message);
 }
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
  await page.waitForFunction(day=>document.querySelector('.bt4p-day-nav [data-day="'+day+'"]')?.classList.contains('is-active'),days,{timeout:5000}).catch(async()=>{
   const state=await page.evaluate(day=>({active:document.querySelector('.bt4p-day-nav .is-active')?.dataset.day||'',scrollY:window.scrollY,targetTop:document.querySelector('#bt4-day-'+day+'-description')?.getBoundingClientRect().top??null}),days);
   throw Error(days+'D final day tab did not become active after smooth scroll: '+JSON.stringify(state));
  });
  await page.locator('.bt4p-switch').click();
  await page.locator('#bt4-hotel').selectOption('3');
  await page.locator('#bt4-guests').selectOption('3');
  const total=(await page.locator('#bt4-total').innerText()).trim();
  if(!total.startsWith('Rp'))throw Error(days+'D shared pricing calculator did not update');
  if(errors.length)throw Error(days+'D JS errors: '+errors.join('; '));
  console.log('PASS '+days+'D'+nights+'N mobile 390px; shared master layout, '+days+' days, '+expectedCards+' destination cards, 3 tabs/day, notes and pricing');
  await page.close();
 }

 for(const width of [360,390,430]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const response=await page.goto('http://127.0.0.1:4173/bedugul-tour.html',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.documentElement.dataset.cmsPackage==='published',{timeout:15000}).catch(async()=>{
   const state=await page.evaluate(()=>({title:document.querySelector('#bedugul-title')?.textContent||'',apiState:document.documentElement.dataset.cmsPackage||'',prices:document.querySelector('.bedugul-plan-grid')?.innerText||'',body:document.body.innerText.slice(0,900)}));
   throw Error('Published Bedugul CMS data did not render; HTTP '+response?.status()+'; state='+JSON.stringify(state)+'; errors='+errors.join(' | '));
  });
  if((await page.locator('#bedugul-title').innerText()).trim()!=='Bedugul Tour Bali')throw Error('Bedugul CMS hero title mismatch');
  const priceText=await page.locator('.bedugul-plan-grid').innerText();
  if(!priceText.includes('Paket Reguler')||!priceText.includes('Paket All Inclusive')||!priceText.includes('700.000')||!priceText.includes('490.000'))throw Error('Bedugul CMS price options did not render: '+priceText);
  if(await page.locator('.dolphin-timeline .dolphin-timeline-item').count()!==5)throw Error('Bedugul must render all five CMS itinerary stops');
  if(await page.locator('.dolphin-faq-grid details').count()!==6)throw Error('Bedugul must render all six CMS FAQs');
  const dims=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
  if(dims.scroll>dims.viewport+2)throw Error('Bedugul mobile overflow at '+width+': '+JSON.stringify(dims));
  if(errors.length)throw Error('Bedugul browser JS errors: '+errors.join('; '));
  console.log('PASS Bedugul Tour CMS live data mobile '+width+'px; published title, two prices, five itinerary stops, six FAQs, no overflow');
  await page.close();
 }
 const cataloguePage=await browser.newPage({viewport:{width:390,height:900}});
 const catalogueErrors=[];cataloguePage.on('pageerror',e=>catalogueErrors.push(e.message));
 const catalogueResponse=await cataloguePage.goto('http://127.0.0.1:4173/full-day-tour-bali.html',{waitUntil:'domcontentloaded'});
 await cataloguePage.waitForFunction(()=>document.querySelector('.tc-card[data-package-slug="bedugul-tour-bali"]')?.dataset.cmsStatus==='published',{timeout:15000}).catch(async()=>{
  const state=await cataloguePage.evaluate(()=>({title:document.title,card:document.querySelector('.tc-card a[href="./bedugul-tour.html"]')?.closest('.tc-card')?.innerText||'',body:document.body.innerText.slice(0,800)}));
  throw Error('One Day Tour Bedugul card did not receive published CMS data; HTTP '+catalogueResponse?.status()+'; state='+JSON.stringify(state)+'; errors='+catalogueErrors.join(' | '));
 });
 const liveCard=cataloguePage.locator('.tc-card[data-package-slug="bedugul-tour-bali"]');
 if((await liveCard.locator('h3').innerText()).trim()!=='Bedugul Tour Bali')throw Error('One Day Tour card title did not update from CMS');
 if(!(await liveCard.locator('.tc-card-body p').innerText()).includes('Private one day tour'))throw Error('One Day Tour card summary did not update from CMS');
 const catalogueDims=await cataloguePage.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
 if(catalogueDims.scroll>catalogueDims.viewport+2)throw Error('One Day Tour catalogue mobile overflow: '+JSON.stringify(catalogueDims));
 if(catalogueErrors.length)throw Error('One Day Tour browser JS errors: '+catalogueErrors.join('; '));
 console.log('PASS One Day Tour catalogue mobile 390px; Bedugul CMS title and summary, no overflow');
 await cataloguePage.close();

}finally{await browser.close();server.close();}
