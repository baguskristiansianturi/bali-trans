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
  if(await page.locator('.bt4p-quick-offer').count()!==1)throw Error('Top price summary missing');
  if(await page.locator('.bt4p-quick-offer').evaluate(el=>el.compareDocumentPosition(document.querySelector('#itinerary'))&Node.DOCUMENT_POSITION_FOLLOWING)===0)throw Error('Top price summary should appear before itinerary');
  const noteCount=await page.locator('.bt4p-note-item').count();
  if(noteCount!==12)throw Error('Expected 3 structured notes for each day, got '+noteCount);
  const badTimes=await page.locator('.bt4p-plan-row b').allTextContents();
  if(badTimes.some(t=>/Pagi|Siang|Sore|Malam|Menjelang|Setelah/i.test(t)))throw Error('Itinerary still uses broad time labels: '+badTimes.join(', '));
  if(errors.length)throw Error('Page JS errors: '+errors.join('; '));
  console.log('PASS 4D3N mobile '+width+'px; pricing toggle, hotel dropdown, direct booking, 12 notes and hourly itinerary');
  await page.close();
 }
}finally{await browser.close();server.close();}
