import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
const root=process.cwd();
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');let file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
 if(!file.startsWith(root)){res.writeHead(403);res.end();return;}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end('not found');return;}
 res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const port=server.address().port, browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();
 await page.route('https://bali-trans-api-production.up.railway.app/**',route=>route.fulfill({status:200,contentType:'application/json',body:'{"items":[]}'}));
 await page.goto('http://127.0.0.1:'+port+'/bali-tour-package.html',{waitUntil:'domcontentloaded'});
 await page.locator('.btpw-card').first().waitFor({timeout:15000});
 await page.waitForFunction(()=>document.getElementById('btpw-package-search')?.dataset.ready==='true',{timeout:10000});
 assert.equal(await page.locator('.btpw-card').count(),8,'all eight package cards should render');
 for(const width of [390,768,1280]){
  await page.setViewportSize({width,height:900});
  const heroHeight=await page.locator('.tc-hero').evaluate(el=>el.getBoundingClientRect().height);
  assert.ok(heroHeight>=400,'hero should retain the catalogue hero proportions at '+width);
  const cols=await page.locator('#btpw-package-catalog').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
  assert.equal(cols,width<=600?1:width<=900?2:3,'package card columns at '+width);
 }
 await page.locator('#btpw-package-search').fill('10 hari');
 assert.equal(await page.locator('.btpw-card:visible').count(),1,'search should filter package cards');
 await page.locator('#btpw-package-search-clear').click();
 assert.equal(await page.locator('.btpw-card:visible').count(),8,'clear search should restore all package cards');
 console.log('Bali Tour Package responsive and search browser smoke: PASS');
}finally{await browser.close();server.close();}
