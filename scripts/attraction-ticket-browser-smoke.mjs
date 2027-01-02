import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 let file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
 if(!file.startsWith(root)){res.writeHead(403);res.end();return;}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end('not found');return;}
 res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const port=server.address().port,browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 await page.route('https://bali-trans-api-production.up.railway.app/**',route=>route.fulfill({status:200,contentType:'application/json',body:'{"items":[]}'}));
 await page.goto('http://127.0.0.1:'+port+'/tiket-atraksi-bali.html',{waitUntil:'domcontentloaded'});
 await page.locator('.tc-card').first().waitFor({timeout:15000});
 await page.waitForFunction(()=>document.getElementById('tc-ticket-search')?.dataset.ready==='true',{timeout:10000});
 assert.equal(await page.locator('.tc-card').count(),6,'all six attraction cards should render');
 assert.equal(await page.locator('.bt-site-header').count(),1,'shared header should mount once');
 assert.equal(await page.locator('.bt-site-footer').count(),1,'shared footer should mount once');
 const footerProductRoutes=await page.locator('.bt-footer-products > a').evaluateAll(links=>links.map(link=>new URL(link.href).pathname));
 assert.deepEqual(footerProductRoutes,['/bali-trans/bali-day-tours.html','/bali-trans/bali-tour-package.html','/bali-trans/bali-activities-tour.html','/bali-trans/bali-private-transport.html','/bali-trans/tiket-atraksi-bali.html'],'shared footer should expose the five active catalogues in order');
 assert.equal(await page.locator('.bt-footer-products > .bt-footer-maintenance').count(),1,'only one product should remain in maintenance');
 assert.equal(await page.locator('.bt-footer-products > .bt-footer-maintenance small').evaluate(el=>getComputedStyle(el).fontSize),'9px','remaining maintenance label should retain the 9px status style');
 assert.ok(await page.locator('#btMegaMenu a[href*="tiket-atraksi-bali.html"]').count()>=1,'shared mega menu should link to Attraction Ticket');
 for(const width of [320,360,390,768,1440]){
  await page.setViewportSize({width,height:900});
  const audit=await page.evaluate(()=>({
   viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,
   heroHeight:document.querySelector('.tc-hero').getBoundingClientRect().height,
   familyColumns:getComputedStyle(document.querySelector('#tc-group-family .tc-grid')).gridTemplateColumns.split(' ').length,
   cards:document.querySelectorAll('.tc-card:not([hidden])').length
  }));
  assert.ok(audit.documentWidth<=audit.viewport+1,'horizontal overflow at '+width+': '+JSON.stringify(audit));
  assert.ok(audit.heroHeight>=400,'hero height at '+width);
  assert.equal(audit.familyColumns,width<=640?1:width<=900?2:3,'responsive card columns at '+width);
  assert.equal(audit.cards,6,'all cards should be visible at '+width);
 }
 await page.locator('#tc-ticket-search').fill('Bali Zoo');
 await page.waitForFunction(()=>document.querySelector('#tc-result-count')?.textContent==='1 attractions');
 assert.equal(await page.locator('.tc-card:not([hidden])').count(),1,'search should filter to Bali Zoo');
 assert.equal(await page.locator('#tc-group-family').isVisible(),true,'matching category should remain visible');
 assert.equal(await page.locator('#tc-group-wildlife').isVisible(),false,'empty category should hide');
 await page.locator('#tc-search-clear').click();
 assert.equal(await page.locator('.tc-card:not([hidden])').count(),6,'clear search should restore all six cards');
 assert.equal(await page.locator('.tc-trip-group:visible').count(),3,'clear search should restore all three categories');
 console.log('Attraction Ticket responsive and search browser smoke: PASS (320, 360, 390, 768, 1440px)');
}finally{await browser.close();server.close();}
