import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const file=path.join(root,pathname==='/'?'bedugul-booking.html':pathname.replace(/^\//,''));
 if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);res.end('Not found');return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file));
});
await new Promise(resolve=>server.listen(4178,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
try{
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  await page.goto('http://127.0.0.1:4178/bedugul-booking.html',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelectorAll('.package-option').length===2,{timeout:30000});
  assert.equal(await page.locator('.package-option').count(),2,'Regular and Inclusive package options load from catalog');
  assert.equal(await page.locator('#continueReview').isEnabled(),true,'Continue enabled after rates load');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
  assert.equal(overflow,false,'No horizontal overflow at '+width+'px');
  await page.locator('#country').fill('Indonesia');
  await page.locator('#city').fill('Denpasar');
  await page.locator('#customerName').fill('Test Pemesan');
  await page.locator('#whatsapp').fill('+6281234567890');
  await page.locator('#tourDate').fill('2027-01-10');
  await page.locator('#quantity').selectOption('2');
  const regularUnit=await page.locator('#unitPrice').innerText();
  const regularTotal=await page.locator('#estimatedTotal').innerText();
  assert.equal(Number(regularTotal.replace(/[^0-9]/g,'')),Number(regularUnit.replace(/[^0-9]/g,''))*2,'Regular total multiplies the live per-vehicle rate');
  await page.locator('.package-option').filter({hasText:'Inclusive'}).click();
  await page.locator('#quantity').selectOption('3');
  const total=await page.locator('#estimatedTotal').innerText();
  const unit=await page.locator('#unitPrice').innerText();
  assert.notEqual(total,unit,'Inclusive total multiplies unit rate by participant count');
  await page.locator('#continueReview').click();
  await page.waitForSelector('[data-stage="2"]:not([hidden])');
  assert.match(await page.locator('#reviewDetails').innerText(),/Test Pemesan/);
  assert.match(await page.locator('#reviewDetails').innerText(),/Inclusive/);
  assert.match(await page.locator('#reviewDetails').innerText(),/3 orang/);
  assert.equal(await page.locator('.payment-method.is-selected').innerText().then(t=>t.includes('Bayar nanti di hari tour')),true);
  assert.equal(await page.locator('.payment-method.is-locked').count(),2);
  assert.equal(await page.locator('#confirmBooking').isDisabled(),true,'Consent required');
  await page.locator('#bookingConsent').check();
  await page.locator('#confirmBooking').click();
  await page.waitForSelector('[data-stage="3"]:not([hidden])');
  assert.match(await page.locator('#confirmationDetails').innerText(),/Test Pemesan/);
  assert.match(await page.locator('.confirmation-intro').innerText(),/belum tercatat/);
  console.log('PASS Bedugul booking flow at '+width+'px; Inclusive unit '+unit+', total '+total);
  await page.close();
 }
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
