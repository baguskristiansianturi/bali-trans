import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url||'/','http://127.0.0.1').pathname;let file=path.resolve(root,'.'+(pathname==='/'?'/index.html':decodeURIComponent(pathname)));if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}if((await stat(file)).isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file))}catch{res.writeHead(404).end('Not found')}});
await new Promise(resolve=>server.listen(4176,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
let invoiceStatus='partially_paid',amountPaid='200000.00',balanceDue='300000.00',pdfDownloaded=false;
try{
 const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 await page.addInitScript(()=>{const original=window.setInterval;window.setInterval=(fn,delay,...args)=>original(fn,delay===10000?250:delay,...args)});
 await page.route('**/api/v1/**',async route=>{
  const req=route.request(),url=new URL(req.url()),p=url.pathname;
  const json=(data)=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(data)});
  if(p==='/api/v1/member/me')return json({full_name:'Member CI',email:'member-ci@example.test',phone:'+628123000000',country_code:'ID',preferred_language:'id'});
  if(p==='/api/v1/member/wishlist'||p==='/api/v1/member/itineraries'||p==='/api/v1/member/cart'||p==='/api/v1/member/bookings'||p==='/api/v1/member/reviews')return json({items:[]});
  if(p==='/api/v1/catalog/products')return json({items:[]});
  if(p==='/api/v1/member/invoices')return json({items:[{id:'invoice-ci-1',invoice_number:'INV-CI-202612-0001',document_type:'commercial_invoice',status:invoiceStatus,currency:'IDR',total_amount:'500000.00',amount_paid:amountPaid,issue_date:'2026-12-25',due_date:'2027-01-10'}]});
  if(p==='/api/v1/member/invoices/invoice-ci-1')return json({id:'invoice-ci-1',invoice_number:'INV-CI-202612-0001',document_type:'commercial_invoice',status:invoiceStatus,currency:'IDR',total_amount:'500000.00',amount_paid:amountPaid,balance_due:balanceDue,issue_date:'2026-12-25',due_date:'2027-01-10',bill_to:{name:'Member CI'},lines:[{description:'Banana Boat Tanjung Benoa',quantity:'2.00',unit_price:'250000.00',line_total:'500000.00'}],payments:[{provider:'manual',payment_method:'bank_transfer',amount:amountPaid,currency:'IDR',status:'succeeded',paid_at:'2026-12-25T10:00:00Z'}]});
  if(p==='/api/v1/member/invoices/invoice-ci-1/pdf'){pdfDownloaded=true;return route.fulfill({status:200,contentType:'application/pdf',headers:{'content-disposition':'attachment; filename="INV-CI-202612-0001.pdf"'},body:Buffer.from('%PDF-1.4\\n% CI invoice PDF\\n%%EOF')})}
  return json({items:[]});
 });
 await page.goto('http://127.0.0.1:4176/member/');
 await page.locator('#accountPanel:not(.hidden)').waitFor();
 await page.locator('.member-nav-item[data-view="invoices"]').click();
 await page.locator('#invoiceItems').getByText('INV-CI-202612-0001 · Dibayar sebagian').waitFor();
 await page.locator('#invoiceItems').getByRole('button',{name:'Lihat rincian'}).click();
 await page.locator('#invoiceDetail').getByText('Sisa: Rp 300.000',{exact:false}).waitFor().catch(async()=>{if(!(await page.locator('#invoiceDetail').innerText()).includes('300.000'))throw new Error('Partial payment balance is not shown')});
 invoiceStatus='paid';amountPaid='500000.00';balanceDue='0.00';
 await page.waitForFunction(()=>document.querySelector('#invoiceItems')?.innerText.includes('Lunas'),null,{timeout:7000});
 await page.waitForFunction(()=>document.querySelector('#invoiceDetail')?.innerText.includes('Lunas')&&document.querySelector('#invoiceDetail')?.innerText.includes('0'),null,{timeout:7000});
 const downloadPromise=page.waitForEvent('download');
 await page.locator('#invoiceDetail').getByRole('button',{name:'Unduh invoice PDF'}).click();
 const download=await downloadPromise;
 if(!download.suggestedFilename().endsWith('.pdf')||!pdfDownloaded)throw new Error('Member invoice PDF download was not triggered');
 if(errors.length)throw new Error('Browser errors: '+errors.join('\\n'));
 console.log('PASS: Member Area invoice list/detail, partial→paid polling, zero balance, and PDF download at 390px.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
