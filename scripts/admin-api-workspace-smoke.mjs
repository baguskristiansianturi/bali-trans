import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url||'/','http://127.0.0.1').pathname;let file=path.resolve(root,'.'+(pathname==='/'?'/index.html':decodeURIComponent(pathname)));if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}if((await stat(file)).isDirectory())file=path.join(file,'index.html');res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file))}catch{res.writeHead(404).end('Not found')}});
await new Promise(resolve=>server.listen(4175,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
try{
 for(const width of [360,390,430]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  let models=[],units=[],bookings=[],createdBooking=null,loggedIn=false,requests=[];
  await page.route('**/admin/config.js',route=>route.fulfill({status:200,contentType:'application/javascript',body:'window.BALI_TRANS_API_MODE=true;'}));
  await page.route('**/api/v1/**',async route=>{
   const req=route.request(),url=new URL(req.url()),path=url.pathname,method=req.method();requests.push({path,method,body:req.postData()});
   const json=(status,data,headers={})=>route.fulfill({status,contentType:'application/json',headers,body:JSON.stringify(data)});
   if(path==='/api/v1/admin/me')return json(loggedIn?200:401,loggedIn?{id:'ci-admin'}:{error:'login required'});
   if(path==='/api/v1/admin/login'){loggedIn=true;return json(200,{id:'ci-admin'},{'set-cookie':'bt_admin_csrf=ci-token; Path=/; SameSite=Lax'})}
   if(path==='/api/v1/admin/logout')return route.fulfill({status:204,body:''});
   if(path==='/api/v1/admin/packages')return json(200,[]);
   if(path==='/api/v1/admin/bookings'&&method==='GET')return json(200,{items:bookings,total:bookings.length,limit:100,offset:0});
   if(path==='/api/v1/admin/bookings'&&method==='POST'){const body=req.postDataJSON();createdBooking={id:'booking-ci-1',booking_code:'BT-CI-001',status:'inquiry',customer_name:body.customer_name,total_amount:'375000.00',currency:'IDR',source_channel:body.source_channel,created_at:new Date().toISOString()};bookings=[createdBooking];return json(201,{booking:createdBooking,items:[],status_history:[{id:1,new_status:'inquiry'}]})}
   if(path==='/api/v1/admin/catalog/products'&&method==='GET')return json(200,{items:[{id:'product-ci-1',product_type:'one_day_tour',name:'CI Bedugul Tour',slug:'ci-bedugul-tour',status:'published'}],total:1,limit:100,offset:0});
   if(path==='/api/v1/admin/catalog/products/product-ci-1')return json(200,{product:{id:'product-ci-1',name:'CI Bedugul Tour',status:'published'},rates:[{id:'rate-ci-1',label:'Per person',amount:'125000.00',currency:'IDR',rate_unit:'per_person',status:'active'}]});
   if(path==='/api/v1/admin/fleet/models'&&method==='GET')return json(200,{items:models,total:models.length});
   if(path==='/api/v1/admin/fleet/models'&&method==='POST'){const b=req.postDataJSON();const item={id:'model-ci-1',make:b.make,model:b.model,variant:b.variant||'',passenger_capacity:b.passenger_capacity,status:b.status};models=[item];return json(201,item)}
   if(path==='/api/v1/admin/fleet/units'&&method==='GET')return json(200,{items:units,total:units.length});
   if(path==='/api/v1/admin/fleet/units'&&method==='POST'){const b=req.postDataJSON();const item={id:'unit-ci-1',vehicle_model_id:b.vehicle_model_id,unit_code:b.unit_code,license_plate:b.license_plate||'',ownership_type:b.ownership_type,operational_status:b.operational_status,make:'Toyota',model:'Avanza'};units=[item];return json(201,item)}
   if(path==='/api/v1/admin/fleet/units/unit-ci-1/status')return json(200,{id:'unit-ci-1',operational_status:req.postDataJSON().status});
   if(path==='/api/v1/admin/bookings/booking-ci-1')return json(200,{booking:createdBooking,items:[],status_history:[{id:1,new_status:'inquiry'}]});
   return json(404,{error:'Unmocked '+method+' '+path});
  });
  await page.goto('http://127.0.0.1:4175/admin/',{waitUntil:'domcontentloaded'});
  await page.locator('#apiLoginForm').waitFor();
  await page.locator('#apiUsername').fill('ci-admin');await page.locator('#apiPassword').fill('ci-password');
  await page.locator('#apiLoginForm button[type=submit]').click();
  await page.waitForFunction(()=>!document.body.classList.contains('api-locked'));
  await page.locator('.side-link[data-view="bookings"]').click();
  await page.waitForFunction(()=>document.querySelector('#bookingProduct')?.options.length>1);
  await page.locator('#bookingNew').click();
  await page.locator('[name=customer_name]').fill('CI Test Customer');
  await page.locator('[name=customer_email]').fill('ci@example.test');
  await page.locator('[name=customer_phone]').fill('+628123456789');
  await page.locator('#bookingProduct').selectOption('product-ci-1');
  await page.locator('#bookingRate').selectOption('rate-ci-1');
  await page.locator('[name=starts_at]').fill('2027-01-05T08:00');
  await page.locator('[name=ends_at]').fill('2027-01-05T16:00');
  await page.locator('[name=passenger_count]').fill('3');
  await page.locator('#bookingCreateForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#bookingList')?.textContent.includes('BT-CI-001')).catch(async error=>{const state=await page.evaluate(()=>({locked:document.body.classList.contains('api-locked'),toast:document.querySelector('#toast')?.textContent,form:document.querySelector('#bookingCreateForm')?.innerText,list:document.querySelector('#bookingList')?.innerText,errors:window.__ciErrors||[]}));throw new Error('Booking UI did not update: '+JSON.stringify(state)+'; requests='+JSON.stringify(requests)+'; '+error.message)});
  await page.locator('.side-link[data-view="fleet"]').click();
  await page.locator('[name=make]').fill('Toyota');
  await page.locator('[name=model]').fill('CI Avanza');
  await page.locator('[name=status]').selectOption('active');
  await page.locator('#fleetModelForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#fleetModelSelect')?.options.length>1);
  await page.locator('[name=vehicle_model_id]').selectOption('model-ci-1');
  await page.locator('[name=unit_code]').fill('CI-UNIT-001');
  await page.locator('[name=license_plate]').fill('');
  await page.locator('#fleetUnitForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#fleetUnitsList')?.textContent.includes('CI-UNIT-001'));
  const result=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,bookingVisible:!!document.querySelector('#bookingList')?.textContent.includes('BT-CI-001'),fleetVisible:!!document.querySelector('#fleetUnitsList')?.textContent.includes('CI-UNIT-001')}));
  if(result.width>result.viewport+2)throw new Error('Operational dashboard overflows at '+width+'px: '+JSON.stringify(result));
  if(!result.bookingVisible||!result.fleetVisible)throw new Error('Booking/fleet workspace did not render at '+width+'px: '+JSON.stringify(result));
  if(errors.length)throw new Error('Operational workspace JS errors at '+width+'px: '+errors.join(' | '));
  console.log('PASS API-mode booking and fleet workspaces at '+width+'px; login, inquiry save, model/unit registration, no horizontal overflow');
  await page.close();
 }
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
