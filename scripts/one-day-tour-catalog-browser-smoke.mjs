import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url||'/', 'http://127.0.0.1').pathname;
  const target=path.resolve(root,'.'+decodeURIComponent(pathname));
  if(target!==root&&!target.startsWith(root+path.sep))throw new Error('Forbidden');
  let file=target;const info=await stat(file);if(info.isDirectory())file=path.join(file,'index.html');
  res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file));
 }catch{res.writeHead(404).end('Not found');}
});
await new Promise(resolve=>server.listen(4176,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 await page.goto('http://127.0.0.1:4176/bali-one-day-tour.html',{waitUntil:'domcontentloaded'});
 await page.waitForSelector('.tc-card');
 assert.equal(await page.locator('.tc-card').count(),9,'catalog should contain exactly nine published One Day Tour pages');
 assert.equal(await page.locator('.bt-site-header').count(),1,'shared Bali Trans header should mount once');
 assert.equal(await page.locator('.bt-site-footer').count(),1,'shared Bali Trans footer should mount once');
 for(const width of [320,390,768,1280]){
  await page.setViewportSize({width,height:900});await page.waitForTimeout(80);
  const audit=await page.evaluate(()=>({
   viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,
   cardCount:document.querySelectorAll('.tc-card:not([hidden])').length,
   gridColumns:getComputedStyle(document.querySelector('#tc-group-combination .tc-grid')).gridTemplateColumns.split(' ').length
  }));
  assert.ok(audit.documentWidth<=audit.viewport,'horizontal overflow at '+width+'px: '+JSON.stringify(audit));
  assert.equal(audit.cardCount,9,'all catalog cards should be visible at '+width+'px');
  assert.equal(audit.gridColumns,width<=640?1:width<=900?2:3,'responsive card grid columns at '+width+'px');
 }
 await page.locator('#tc-region-filter').selectOption('island');
 assert.equal(await page.locator('.tc-card:not([hidden])').count(),3,'Nusa Penida filter should show three published pages');
 await page.locator('#tc-region-filter').selectOption('all');
 await page.locator('#tc-tour-search').fill('Handara');
 assert.ok(await page.locator('.tc-card:not([hidden])').count()>=1,'search should find pages mentioning Handara');
 await page.locator('#tc-search-clear').click();
 assert.equal(await page.locator('.tc-card:not([hidden])').count(),9,'clear search should restore all published pages');
 console.log('One Day Tour catalogue browser smoke passed at 320, 390, 768, and 1280px; filters and search passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
