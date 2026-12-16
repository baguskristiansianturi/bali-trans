import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url||'/','http://127.0.0.1').pathname;const requested=pathname==='/'?'/index.html':decodeURIComponent(pathname);let file=path.resolve(root,'.'+requested);if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}const info=await stat(file);if(info.isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file));}catch{res.writeHead(404).end('Not found');}});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:360,height:844}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto('http://127.0.0.1:4173/?page=package-4-hari-3-malam',{waitUntil:'domcontentloaded'});
 await page.waitForSelector('.bt4p #bt4p-sticky-navigation',{timeout:20000});
 for(const width of [360,390,430]){await page.setViewportSize({width,height:844});await page.waitForTimeout(100);const layout=await page.evaluate(()=>({document:document.documentElement.scrollWidth,images:[...document.querySelectorAll('.bt4p img')].map(i=>{const r=i.getBoundingClientRect();return[Math.round(r.left),Math.round(r.right)]})}));if(layout.document>width+2||layout.images.some(([l,r])=>l< -1||r>width+1))throw Error('Viewport overflow '+width+': '+JSON.stringify(layout));}
 await page.setViewportSize({width:360,height:844});await page.locator('[data-day="4"]').click();
 if(await page.locator('[data-day-panel]:visible').count()!==1||!await page.locator('[data-day-panel="4"]').isVisible())throw Error('Day tab did not switch to one matching panel');
 for(const [tab,shown,hidden] of [['description','#bt4-day-4-description',['#bt4-day-4-itinerary','#bt4-day-4-notes']],['itinerary','#bt4-day-4-itinerary',['#bt4-day-4-description','#bt4-day-4-notes']],['notes','#bt4-day-4-notes',['#bt4-day-4-description','#bt4-day-4-itinerary']]]){await page.locator('[data-subsection="'+tab+'"]').click();if(!await page.locator(shown).isVisible())throw Error(tab+' panel missing');for(const sel of hidden)if(await page.locator(sel).isVisible())throw Error(sel+' must be hidden');}
 await page.locator('[data-day="2"]').click();if(!await page.locator('[data-day-panel="2"]').isVisible()||await page.locator('[data-day-panel="4"]').isVisible())throw Error('Day 2 tab switch failed');
 const carousel=await page.locator('[data-day-panel="2"] .bt4p-place-carousel').evaluate(e=>({display:getComputedStyle(e).display,wrap:getComputedStyle(e).flexWrap,overflow:getComputedStyle(e).overflowX,scroll:e.scrollWidth,client:e.clientWidth}));
 if(carousel.display!=='flex'||carousel.wrap!=='nowrap'||carousel.overflow==='visible'||carousel.scroll<=carousel.client)throw Error('Mobile destination carousel failed: '+JSON.stringify(carousel));
 if(errors.length)throw Error('JavaScript errors: '+errors.join(' | '));
 console.log('PASS package 4D3N: 360/390/430px, day switching, Deskripsi/Itinerary/Catatan switching, destination carousel, no JS errors.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
