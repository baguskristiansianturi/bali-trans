import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const root=process.cwd(),mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url||'/','http://127.0.0.1').pathname;let file=path.resolve(root,'.'+decodeURIComponent(pathname));if(file!==root&&!file.startsWith(root+path.sep))throw Error('forbidden');if((await stat(file)).isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file))}catch{res.writeHead(404).end('Not found')}});
await new Promise(r=>server.listen(4177,'127.0.0.1',r));const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:900}});let submitted=null;
 await page.route('https://baguskristiansianturi.github.io/bali-trans/assets/**',async route=>{const u=new URL(route.request().url());await route.continue({url:'http://127.0.0.1:4177'+u.pathname.replace('/bali-trans/','/')+u.search})});
 await page.route('https://bali-trans-api-production.up.railway.app/api/v1/contact-enquiries',async route=>{submitted=route.request().postDataJSON();await route.fulfill({status:201,contentType:'application/json',body:JSON.stringify({accepted:true,reference:'CT-270101-A1B2C3'})})});
 await page.goto('http://127.0.0.1:4177/index.html?page=contact',{waitUntil:'domcontentloaded'});await page.waitForSelector('#contactEnquiryForm');
 await page.locator('#contactName').fill('Penguji Kontak');await page.locator('#contactEmail').fill('uji@example.com');await page.locator('#contactService').selectOption({label:'Sewa mobil'});await page.locator('#contactMessage').fill('Ini adalah pesan uji integrasi halaman Kontak Kami.');
 await page.locator('#contactEnquiryForm button[type=submit]').click();await page.waitForFunction(()=>document.querySelector('#contactEnquiryStatus')?.textContent.includes('CT-270101-A1B2C3'));
 assert.equal(submitted.name,'Penguji Kontak');assert.equal(submitted.email,'uji@example.com');assert.equal(submitted.service,'Sewa mobil');assert.ok(submitted.message.includes('pesan uji'));console.log('PASS public Contact form submits valid payload and displays server reference');
 const admin=await browser.newPage({viewport:{width:1280,height:900}});await admin.addInitScript(()=>{window.BALI_TRANS_API_MODE=true});
 const id='11111111-1111-4111-8111-111111111111';let updated=null;
 await admin.route('**/api/v1/admin/contact-enquiries**',async route=>{const req=route.request();if(req.method()==='GET'){await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({items:[{id,reference:'CT-270101-A1B2C3',name:'Penguji Kontak',email:'uji@example.com',phone:'',service:'Sewa mobil',date:'',message:'Pesan pengujian inbox admin',status:'new',priority:'normal',internal_notes:'',created_at:new Date().toISOString()}],total:1,new:1,open:1,urgent:0})});return}updated=req.postDataJSON();await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id,reference:'CT-270101-A1B2C3',...updated})})});
 await admin.setContent('<head><base href="http://127.0.0.1:4177/"></head><aside class="sidebar"></aside><main class="content"></main><div id="toast"></div><script>window.BALI_TRANS_API_MODE=true</script><script src="http://127.0.0.1:4177/admin/contact-workspace.js"></script>');
 await admin.locator('[data-view="contacts"]').click();await admin.waitForSelector('[data-contact-open="'+id+'"]');await admin.locator('[data-contact-open="'+id+'"]').click();await admin.locator('#contactEditForm [name=status]').selectOption('in_progress');await admin.locator('#contactEditForm [name=priority]').selectOption('high');await admin.locator('#contactEditForm [name=internal_notes]').fill('Sudah dihubungi untuk uji.');await admin.locator('#contactEditForm button[type=submit]').click();await admin.waitForFunction(()=>document.querySelector('#contactSaveStatus')?.textContent.includes('Tersimpan'));
 assert.equal(updated.status,'in_progress');assert.equal(updated.priority,'high');assert.equal(updated.internal_notes,'Sudah dihubungi untuk uji.');console.log('PASS Admin Contact Inbox loads message and saves status, priority, and internal notes');
}finally{await browser.close();server.close()}
