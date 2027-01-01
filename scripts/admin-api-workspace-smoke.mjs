import assert from 'node:assert/strict';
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
  const errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
  let models=[{id:'model-ci-1',make:'Toyota',model:'CI Avanza',variant:'',passenger_capacity:6,seat_count:7,status:'active',category_id:'fleet-category-ci',category_name:'Reguler'}],units=[{id:'unit-ci-1',vehicle_model_id:'model-ci-1',unit_code:'BT-CI-UNIT',license_plate:'DK 1234 CI',model_year:2022,ownership_type:'owned',operational_status:'active',make:'Toyota',model:'CI Avanza'}],fleetBlocks=[],modelBlocks=[],fleetCategories=[{id:'fleet-category-ci',name:'Reguler',slug:'reguler',status:'active',sort_order:10}],bookings=[],customers=[],leads=[],promotions=[],createdBooking=null,allocated=false,allocationStatus='',invoiceCreated=false,invoiceIssued=false,invoicePaid=false,catalogCreated=false,tourCreated=false,tourPublished=false,legacyClassified=false,loggedIn=false,hideDashboardFleetRows=false,requests=[];
  await page.route('**/admin/config.js',route=>route.fulfill({status:200,contentType:'application/javascript',body:'window.BALI_TRANS_API_MODE=true;'}));
  await page.route('**/api/v1/**',async route=>{
   const req=route.request(),url=new URL(req.url()),path=url.pathname,method=req.method();requests.push({path,method,body:req.postData()});
   const json=(status,data,headers={})=>route.fulfill({status,contentType:'application/json',headers,body:JSON.stringify(data)});
   if(path==='/api/v1/admin/dashboard/summary'&&method==='GET'){
   const activeOwned=units.filter(u=>u.operational_status==='active'&&u.ownership_type==='owned').length;
   const partnerReady=units.filter(u=>u.operational_status==='active'&&u.ownership_type==='partner').length;
   const onDemandReady=units.filter(u=>u.operational_status==='active'&&u.ownership_type==='on_demand').length;
   const fleetByModel=models.map(m=>{const own=units.filter(u=>u.vehicle_model_id===m.id),active=own.filter(u=>u.operational_status==='active');return {model_id:m.id,category:m.category_name||'Tanpa kategori',make:m.make,model:m.model,model_status:m.status,passenger_capacity:m.passenger_capacity||null,total_units:own.length,active_units:active.length,maintenance_units:own.filter(u=>u.operational_status==='maintenance').length,inactive_units:own.filter(u=>u.operational_status==='inactive').length,available_owned_now:active.filter(u=>u.ownership_type==='owned'&&!allocated).length,partner_need_confirmation_now:active.filter(u=>u.ownership_type==='partner').length}});
   return json(200,{business_date:'2026-12-25',generated_at:new Date().toISOString(),customers:customers.length,member_accounts:0,new_customers_month:0,leads_open:leads.length,bookings_month:bookings.length,bookings_today:0,bookings_need_action:bookings.filter(b=>['inquiry','pending_confirmation','pending_payment'].includes(b.status)).length,bookings_upcoming:0,revenue_month:'0.00',revenue_month_usd:'0.00',outstanding_invoices:'0.00',outstanding_invoices_usd:'0.00',fleet_models:models.length,active_fleet_models:models.filter(m=>m.status==='active').length,total_fleet_units:units.length,active_fleet_units:units.filter(u=>u.operational_status==='active').length,owned_fleet_units:units.filter(u=>u.ownership_type==='owned').length,active_owned_fleet_units:activeOwned,available_owned_fleet_units_now:Math.max(0,activeOwned-(allocated?1:0)),partner_available_fleet_units_now:partnerReady,on_demand_available_fleet_units_now:onDemandReady,maintenance_fleet_units:units.filter(u=>u.operational_status==='maintenance').length,fleet_by_model:hideDashboardFleetRows?[]:fleetByModel,sales_series:Array.from({length:7},(_,i)=>({date:new Date(Date.now()-(6-i)*86400000).toISOString().slice(0,10),bookings:0,paid_revenue:'0.00'})),published_products:1,follow_ups_due:0,currency:'IDR'});
  }
  if(path==='/api/v1/admin/me')return json(loggedIn?200:401,loggedIn?{id:'ci-admin'}:{error:'login required'});
   if(path==='/api/v1/admin/login'){loggedIn=true;return json(200,{id:'ci-admin'},{'set-cookie':'bt_admin_csrf=ci-token; Path=/; SameSite=Lax'})}
   if(path==='/api/v1/admin/logout')return route.fulfill({status:204,body:''});
   if(path==='/api/v1/admin/packages')return json(200,[]);
   if(path==='/api/v1/admin/customers'&&method==='GET')return json(200,{items:customers,total:customers.length,limit:100,offset:0});
   if(path==='/api/v1/admin/customers'&&method==='POST'){const b=req.postDataJSON(),item={id:'11111111-1111-4111-8111-111111111111',...b,status:'active',member_account_status:'not_registered',member_last_login_at:'',created_at:new Date().toISOString(),updated_at:new Date().toISOString()};customers=[item];return json(201,item)}
   if(path==='/api/v1/admin/customers/11111111-1111-4111-8111-111111111111'&&method==='GET')return json(200,customers[0]);
   if(path==='/api/v1/admin/customers/11111111-1111-4111-8111-111111111111'&&method==='PUT'){customers[0]={...customers[0],...req.postDataJSON(),updated_at:new Date().toISOString()};return json(200,customers[0])}
   if(path==='/api/v1/admin/leads'&&method==='GET')return json(200,{items:leads,total:leads.length,limit:100,offset:0});
   if(path==='/api/v1/admin/leads'&&method==='POST'){const b=req.postDataJSON(),item={id:'22222222-2222-4222-8222-222222222222',...b,created_at:new Date().toISOString(),updated_at:new Date().toISOString()};leads=[item];return json(201,item)}
   if(path==='/api/v1/admin/leads/22222222-2222-4222-8222-222222222222'&&method==='GET')return json(200,leads[0]);
   if(path==='/api/v1/admin/leads/22222222-2222-4222-8222-222222222222'&&method==='PUT'){leads[0]={...leads[0],...req.postDataJSON(),updated_at:new Date().toISOString()};return json(200,leads[0])}
   if(path==='/api/v1/admin/bookings'&&method==='GET')return json(200,{items:bookings,total:bookings.length,limit:100,offset:0});
   if(path==='/api/v1/admin/bookings'&&method==='POST'){const body=req.postDataJSON();createdBooking={id:'booking-ci-1',booking_code:'BT-CI-001',status:'inquiry',customer_name:body.customer_name,total_amount:'375000.00',currency:'IDR',source_channel:body.source_channel,created_at:new Date().toISOString()};bookings=[createdBooking];return json(201,{booking:createdBooking,items:[],status_history:[{id:1,new_status:'inquiry'}]})}
   if(path==='/api/v1/admin/bookings/booking-ci-1'&&method==='GET')return json(200,{booking:createdBooking,items:[{id:'item-ci-1',product_id:'product-ci-1',product_name:'CI Bedugul Tour',product_type:'car_rental',rate_label:'Per vehicle',line_total:'375000.00',currency:'IDR',starts_at:'2027-01-05T08:00:00Z',ends_at:'2027-01-05T16:00:00Z',passenger_count:3}],status_history:[{id:1,new_status:createdBooking.status,created_at:new Date().toISOString()}],allocations:allocated?[{id:'allocation-ci-1',booking_item_id:'item-ci-1',fleet_unit_id:'unit-ci-1',unit_code:'',license_plate:'DK 1234 CI',status:allocationStatus,hold_expires_at:allocationStatus==='held'?new Date(Date.now()+1800000).toISOString():''}]:[]});
   if(path==='/api/v1/admin/bookings/booking-ci-1/status'&&method==='POST'){createdBooking.status=req.postDataJSON().status;return json(200,{id:'booking-ci-1',status:createdBooking.status})}
   if(path==='/api/v1/admin/availability'&&method==='GET')return json(200,{status:allocated?'unavailable':'available',inventory_required:true,options:[{model_id:'model-ci-1',model_name:'Toyota CI Avanza',minimum_units:1,status:allocated?'unavailable':'available',available_units:allocated?[]:[{id:'unit-ci-1',unit_code:'',license_plate:'DK 1234 CI',passenger_capacity:6,ownership_type:'owned'}],partner_units:[]}]});
   if(path==='/api/v1/admin/bookings/booking-ci-1/allocate'&&method==='POST'){allocated=true;allocationStatus='held';return json(201,{booking_id:'booking-ci-1',status:'held',allocations:[{id:'allocation-ci-1',status:'held'}]})}
   if(path==='/api/v1/admin/bookings/booking-ci-1/allocations/allocation-ci-1/release'&&method==='POST'){allocated=true;allocationStatus='released';return json(200,{allocation_id:'allocation-ci-1',status:'released'})}
   if(path==='/api/v1/admin/catalog/categories'&&method==='GET')return json(200,{items:[{id:'category-activity',parent_id:'',name:'Activity',slug:'activity',status:'active'},{id:'category-watersport',parent_id:'category-activity',name:'Watersport',slug:'watersport',status:'active'}],total:2});
   if(path==='/api/v1/admin/catalog/products'&&method==='GET')return json(200,{items:[{id:'product-ci-1',product_type:'one_day_tour',commercial_group:'day_tour',name:'CI Bedugul Tour',slug:'ci-bedugul-tour',status:'published'},{id:'product-rental-ci',product_type:'car_rental',commercial_group:'rental_with_driver',name:'CI Rental Car',slug:'ci-rental-car',status:'published'},{id:'legacy-ci',product_type:'private_tour',commercial_group:legacyClassified?'day_tour':'',name:'Legacy Private Tour',slug:'legacy-private-tour',status:'published'},...(catalogCreated?[{id:'catalog-new-ci',product_type:'ticket',commercial_group:'experience_ticket',name:'CI Banana Boat',slug:'ci-banana-boat',status:'draft'}]:[]),...(tourCreated?[{id:'catalog-tour-ci',product_type:'one_day_tour',commercial_group:'day_tour',name:'CI Bedugul CMS',slug:'ci-bedugul-cms',status:tourPublished?'published':'draft'}]:[])],total:catalogCreated?3:2,limit:100,offset:0});
   if(path==='/api/v1/admin/catalog/products'&&method==='POST'){const body=req.postDataJSON();if(body.slug==='ci-bedugul-cms'){tourCreated=true;return json(201,{product:{id:'catalog-tour-ci',name:'CI Bedugul CMS',slug:'ci-bedugul-cms',status:'draft'}})}catalogCreated=true;return json(201,{product:{id:'catalog-new-ci',name:'CI Banana Boat',slug:'ci-banana-boat',status:'draft'}})}
   if(path==='/api/v1/admin/catalog/products/legacy-ci'&&method==='GET')return json(200,{product:{id:'legacy-ci',name:'Legacy Private Tour',slug:'legacy-private-tour',status:'published',product_type:'private_tour',commercial_group:legacyClassified?'day_tour':''},rates:[]});
   if((path==='/api/v1/admin/catalog/products/product-ci-1'||path==='/api/v1/admin/catalog/products/catalog-new-ci')&&method==='GET'){const isNew=path.endsWith('catalog-new-ci');return json(200,{product:{id:isNew?'catalog-new-ci':'product-ci-1',name:isNew?'CI Banana Boat':'CI Bedugul Tour',slug:isNew?'ci-banana-boat':'ci-bedugul-tour',status:isNew?'draft':'published',product_type:isNew?'ticket':'one_day_tour',commercial_group:isNew?'experience_ticket':'day_tour'},rates:[{id:isNew?'rate-new-ci':'rate-ci-1',label:'Harga reguler',status:isNew?'draft':'active',amount:isNew?'100000.00':'125000.00',cost_amount:isNew?'80000.00':'90000.00',operational_cost_amount:isNew?'5000.00':'0.00',compare_at_amount:isNew?'120000.00':'150000.00',currency:'IDR',rate_unit:'per_person'}],categories:isNew?[{id:'category-watersport',name:'Watersport',slug:'watersport'}]:[]})}
   if(path==='/api/v1/admin/catalog/products/catalog-new-ci/rates'&&method==='POST')return json(201,{id:'rate-new-ci',amount:'100000.00',cost_amount:'80000.00',compare_at_amount:'120000.00',status:'draft'});
   if(path==='/api/v1/admin/catalog/products/catalog-tour-ci'&&method==='GET')return json(200,{product:{id:'catalog-tour-ci',name:'CI Bedugul CMS',slug:'ci-bedugul-cms',status:tourPublished?'published':'draft',product_type:'one_day_tour',commercial_group:'day_tour'},rates:[{id:'rate-tour-ci',label:'Per orang',status:tourPublished?'active':'draft',amount:'300000.00',compare_at_amount:'350000.00',currency:'IDR',rate_unit:'per_person'}]});
   if(path==='/api/v1/admin/catalog/products/catalog-tour-ci/rates'&&method==='POST')return json(201,{id:'rate-tour-ci',amount:'300000.00',compare_at_amount:'350000.00',status:'draft'});
   if(path==='/api/v1/admin/catalog/products/catalog-tour-ci/classification'&&method==='PUT')return json(200,{product_id:'catalog-tour-ci',commercial_group:req.postDataJSON().commercial_group,changed:true});
   if(path==='/api/v1/admin/catalog/products/catalog-tour-ci/publish'&&method==='POST'){tourPublished=true;return json(200,{id:'catalog-tour-ci',status:'published',rate_id:req.postDataJSON().rate_id})}
   if(path==='/api/v1/admin/catalog/products/catalog-new-ci/classification'&&method==='PUT')return json(200,{product_id:'catalog-new-ci',commercial_group:req.postDataJSON().commercial_group,changed:true});
   if(path==='/api/v1/admin/catalog/products/legacy-ci/classification'&&method==='PUT'){legacyClassified=true;return json(200,{product_id:'legacy-ci',commercial_group:req.postDataJSON().commercial_group,changed:true})}
   if(path==='/api/v1/admin/catalog/products/catalog-new-ci/publish'&&method==='POST')return json(200,{id:'catalog-new-ci',status:'published'});
   if(path==='/api/v1/admin/catalog/products/product-ci-1')return json(200,{product:{id:'product-ci-1',name:'CI Bedugul Tour',status:'published'},rates:[{id:'rate-ci-1',label:'Per person',amount:'125000.00',currency:'IDR',rate_unit:'per_person',status:'active'}]});
   if(path==='/api/v1/admin/catalog/products/product-rental-ci'&&method==='GET')return json(200,{product:{id:'product-rental-ci',name:'CI Rental Car',status:'published',product_type:'car_rental'},rates:[{id:'rate-rental-ci',label:'Sewa harian',amount:'700000.00',currency:'IDR',rate_unit:'per_day',status:'active'}]});
   if(path==='/api/v1/catalog/products'&&method==='GET')return json(200,{items:[{id:'product-rental-ci',name:'CI Rental Car',fleet_vehicle_model_id:'model-ci-1',rates:[]}],total:1});
   if(path==='/api/v1/admin/pricing/quote')return json(200,{pricing:{unit_price:'125000.00',quantity:'3.000',subtotal:'375000.00',discount:'37500.00',total:'337500.00',currency:'IDR',promotion_code:'CI10'},tax_note:'Tax not configured'});
   if(path==='/api/v1/admin/promotions'&&method==='GET')return json(200,{items:promotions,total:promotions.length,limit:100});
   if(path==='/api/v1/admin/invoices'&&method==='GET')return json(200,{items:invoiceCreated?[{id:'invoice-ci-1',invoice_number:invoiceIssued?'INV-CI-001':'DRAFT-CI-001',document_type:'commercial_invoice',status:invoicePaid?'paid':invoiceIssued?'issued':'draft',currency:'IDR',total_amount:'375000.00',amount_paid:invoicePaid?'375000.00':'0.00',customer_name:'CI Customer',issue_date:invoiceIssued?'2026-12-26':'',due_date:'2027-01-10'}]:[],total:invoiceCreated?1:0,limit:100});
   if(path==='/api/v1/admin/bookings/booking-ci-1/invoices'&&method==='POST'){invoiceCreated=true;return json(201,{id:'invoice-ci-1'})}
   if(path==='/api/v1/admin/invoices/invoice-ci-1'&&method==='GET')return json(200,{id:'invoice-ci-1',invoice_number:invoiceIssued?'INV-CI-001':'DRAFT-CI-001',document_type:'commercial_invoice',status:invoicePaid?'paid':invoiceIssued?'issued':'draft',currency:'IDR',issue_date:invoiceIssued?'2026-12-26':'',due_date:'2027-01-10',subtotal_amount:'375000.00',discount_amount:'0.00',tax_amount:'0.00',total_amount:'375000.00',amount_paid:invoicePaid?'375000.00':'0.00',balance_due:invoicePaid?'0.00':'375000.00',bill_to:{name:'CI Customer',email:'ci@example.test',phone:'08123456789'},lines:[{id:'line-ci-1',description:'CI Bedugul Tour',quantity:'3.000',unit_price:'125000.00',line_total:'375000.00'}],payments:invoicePaid?[{id:'payment-ci-1',payment_method:'bank_transfer',amount:'375000.00',currency:'IDR',status:'succeeded',paid_at:new Date().toISOString(),reference:{reference:'CI-RECEIPT-1'}}]:[]});
   if(path==='/api/v1/admin/invoices/invoice-ci-1/issue'&&method==='POST'){invoiceIssued=true;return json(200,{id:'invoice-ci-1',status:'issued',invoice_number:'INV-CI-001'})}
   if(path==='/api/v1/admin/invoices/invoice-ci-1/payments'&&method==='POST'){invoicePaid=true;return json(201,{payment_id:'payment-ci-1',invoice_status:'paid'})}
   if(path==='/api/v1/admin/promotions'&&method==='POST'){const b=req.postDataJSON();const item={id:'promotion-ci-1',name:b.name,code:b.code,discount_type:b.discount_type,discount_value:b.discount_value,currency:b.currency,starts_at:b.starts_at,ends_at:b.ends_at,status:b.status,usage_count:0,usage_limit:b.usage_limit};promotions=[item];return json(201,item)}
   if(path==='/api/v1/admin/promotions/promotion-ci-1/status'&&method==='POST'){promotions[0].status=req.postDataJSON().status;return json(200,{id:'promotion-ci-1',status:promotions[0].status})}
   if(path==='/api/v1/fleet/availability'&&method==='GET')return json(200,{start_date:url.searchParams.get('start_date'),end_date:url.searchParams.get('end_date'),inventory_source:'physical_units_and_shared_calendar',checked_at:new Date().toISOString(),items:[{name:'Toyota Avanza',vehicle_code:'avanza',passenger_capacity:6,available:true,availability_status:'available'}]});
   if(path==='/api/v1/admin/fleet/categories'&&method==='GET')return json(200,{items:fleetCategories,total:fleetCategories.length});
   if(path==='/api/v1/admin/fleet/categories'&&method==='POST'){const b=req.postDataJSON(),item={id:'fleet-category-new-ci',...b,status:'active'};fleetCategories.push(item);return json(201,item)}
   if(path==='/api/v1/admin/fleet/models'&&method==='GET')return json(200,{items:models,total:models.length});
   if(path==='/api/v1/admin/fleet/models'&&method==='POST'){const b=req.postDataJSON();const item={id:'model-ci-1',make:b.make,model:b.model,variant:b.variant||'',passenger_capacity:b.passenger_capacity,status:b.status};models=[item];return json(201,item)}
   if(path==='/api/v1/admin/fleet/models/model-ci-1/category'&&method==='POST'){const category=fleetCategories.find(x=>x.id===req.postDataJSON().category_id);if(!category)return json(409,{error:'category not found'});models[0].category_id=category.id;models[0].category_name=category.name;return json(200,{model_id:'model-ci-1',category_id:category.id})}
   if(path==='/api/v1/admin/fleet/units'&&method==='GET')return json(200,{items:units,total:units.length});
   if(path==='/api/v1/admin/fleet/units'&&method==='POST'){const b=req.postDataJSON();const item={id:'unit-ci-1',vehicle_model_id:b.vehicle_model_id,unit_code:b.unit_code,license_plate:b.license_plate||'',model_year:b.model_year,ownership_type:b.ownership_type,operational_status:b.operational_status,make:'Toyota',model:'Avanza'};units=[item];return json(201,item)}
   if(path==='/api/v1/admin/fleet/units/unit-ci-1/status')return json(200,{id:'unit-ci-1',operational_status:req.postDataJSON().status});
   if(path==='/api/v1/admin/fleet/models/model-ci-1/availability'&&method==='GET')return json(200,{items:modelBlocks.filter(x=>x.status==='active')});
  if(path==='/api/v1/admin/fleet/models/model-ci-1/availability-blocks'&&method==='POST'){const b=req.postDataJSON(),item={id:'model-block-ci-1',starts_on:b.starts_on,ends_on:b.ends_on,reason:b.reason,notes:b.notes||'',status:'active'};modelBlocks.push(item);return json(201,item)}
  if(path==='/api/v1/admin/fleet/models/model-ci-1/availability-blocks/model-block-ci-1/cancel'&&method==='POST'){modelBlocks=modelBlocks.map(x=>({...x,status:'cancelled'}));return json(200,{id:'model-block-ci-1',status:'cancelled'})}
  if(path==='/api/v1/admin/fleet/calendar'&&method==='GET')return json(200,{events:fleetBlocks});
   if(path==='/api/v1/admin/fleet/units/unit-ci-1/blocks'&&method==='POST'){const b=req.postDataJSON(),item={id:'block-ci-'+(fleetBlocks.length+1),type:'block',unit_id:'unit-ci-1',vehicle:'Toyota Avanza',unit_label:'DK 1234 CI',starts_at:b.starts_at,ends_at:b.ends_at,status:'active',reference:b.reason,notes:b.notes||''};fleetBlocks.push(item);return json(201,item)}
   if(path==='/api/v1/admin/bookings/booking-ci-1')return json(200,{booking:createdBooking,items:[{id:'item-ci-1',product_id:'product-ci-1',product_name:'CI Bedugul Tour',product_type:'car_rental',rate_label:'Per vehicle',line_total:'375000.00',currency:'IDR',starts_at:'2027-01-05T08:00:00Z',ends_at:'2027-01-05T16:00:00Z',passenger_count:3}],status_history:[{id:1,new_status:createdBooking.status,created_at:new Date().toISOString()}],allocations:allocated?[{id:'allocation-ci-1',booking_item_id:'item-ci-1',fleet_unit_id:'unit-ci-1',unit_code:'',license_plate:'DK 1234 CI',status:allocationStatus,hold_expires_at:allocationStatus==='held'?new Date(Date.now()+1800000).toISOString():''}]:[]});
   if(path==='/api/v1/admin/bookings/booking-ci-1/followups'&&method==='GET')return json(200,{items:[]});
   if(path==='/api/v1/admin/bookings/booking-ci-1/documents'&&method==='GET')return json(200,{itinerary:null,vouchers:[]});
   return json(404,{error:'Unmocked '+method+' '+path});
  });
  await page.goto('http://127.0.0.1:4175/admin/',{waitUntil:'domcontentloaded'});
  const openView=async name=>{
    const link=page.locator('.side-link[data-view="'+name+'"]').first();
    await link.waitFor({state:'attached',timeout:10000});
    await link.evaluate(el=>el.click());
    await page.waitForFunction(viewName=>{const el=document.getElementById('view-'+viewName);return !!el&&!el.classList.contains('hidden')},name,{timeout:10000});
  };
  await page.locator('#apiLoginForm').waitFor();
  await page.waitForFunction(()=>{const b=document.querySelector('#apiLoginForm button[type="submit"]');return b&&!b.disabled},{timeout:10000}).catch(async error=>{const state=await page.evaluate(()=>({boot:window.__BALI_ADMIN_BOOT_COMPLETE,body:document.body.className,buttonDisabled:document.querySelector('#apiLoginForm button[type="submit"]')?.disabled,scriptErrors:window.__BALI_ADMIN_BOOT_ERROR||null}));throw new Error('Admin bootstrap did not finish: '+JSON.stringify({state,errors,requests})+'; '+error.message)});
  await page.locator('#apiUsername').fill('ci-admin');await page.locator('#apiPassword').fill('ci-password');
  await page.locator('#apiLoginForm button[type=submit]').click();
  await page.waitForFunction(()=>!document.body.classList.contains('api-locked'));
  await page.waitForFunction(()=>document.querySelectorAll('#view-command').length===1&&document.querySelector('#btAvailable')?.textContent==='1 / 1');
  // Exercise every primary workspace route on a phone-sized viewport. Switching
  // sections must never reload the document, lose the active navigation state, or
  // send an authenticated Owner back to the login gate.
  const adminPath=await page.evaluate(()=>location.pathname);
  for(const name of ['bookings','fleet','crm','pricing','reviews','finance','catalog','settings']){
   await openView(name);
   await page.waitForFunction(viewName=>{const el=document.getElementById('view-'+viewName);return !!el&&!el.classList.contains('hidden')},name,{timeout:6000}).catch(async error=>{const state=await page.evaluate(viewName=>({requested:viewName,bodyClass:document.body.className,views:[...document.querySelectorAll('.view')].map(el=>({id:el.id,hidden:el.classList.contains('hidden'),display:getComputedStyle(el).display})),nav:[...document.querySelectorAll('.sidebar .side-link[data-view]')].map(el=>({view:el.dataset.view,active:el.classList.contains('active'),text:el.textContent.trim()})),errors:window.__BALI_ADMIN_BOOT_ERROR||null}),name);throw new Error('Workspace view did not become visible: '+JSON.stringify({...state,pageErrors:errors})+'; '+error.message)});
   const navState=await page.evaluate(viewName=>({path:location.pathname,locked:document.body.classList.contains('api-locked'),sidebarLinks:document.querySelectorAll('.sidebar .side-link[data-view]').length,active:document.querySelector('.sidebar .side-link.active')?.dataset.view,menuOpen:document.body.classList.contains('sidebar-open')}),name);
   if(navState.path!==adminPath||navState.locked||navState.sidebarLinks<7||navState.active!==name||navState.menuOpen)throw new Error('Workspace navigation became inconsistent at '+name+': '+JSON.stringify(navState));
  }
  // The production CMS catalogue is the single server-backed product authoring workspace.
  await openView('catalog');
  await page.waitForFunction(()=>{const count=document.querySelector('[data-group-count="experience_ticket"]'),error=document.querySelector('#catalogLoadError');return (count&&count.textContent.trim()!=='Memuat…')||(error&&!error.hidden)},{timeout:12000}).catch(async error=>{const state=await page.evaluate(()=>({catalogView:!!document.querySelector('#view-catalog'),catalogHidden:document.querySelector('#view-catalog')?.classList.contains('hidden'),count:document.querySelector('[data-group-count="experience_ticket"]')?.textContent,loadError:document.querySelector('#catalogLoadError')?.textContent,loadErrorHidden:document.querySelector('#catalogLoadError')?.hidden,sidebarOpen:document.body.classList.contains('sidebar-open')}));throw new Error('CMS catalogue did not render: '+JSON.stringify({state,requests,errors})+'; '+error.message)});
  const catalogLoadState=await page.locator('#catalogLoadError').evaluate(el=>({hidden:el.hidden,text:el.textContent}));
  if(!catalogLoadState.hidden)throw new Error('CMS catalogue returned a visible load error: '+catalogLoadState.text);
  if(await page.locator('[data-group-count="unclassified"]').textContent()!=='1 produk')throw new Error('Legacy private_tour must remain unclassified rather than defaulting to day tour');
  await page.locator('[data-catalog-group="unclassified"]').click();
  await page.locator('[data-classify-catalog-product="legacy-ci"]').click();
  await page.locator('#catalogClassificationForm [name=commercial_group]').selectOption('day_tour');
  await page.locator('#catalogClassificationForm [name=reason]').fill('Owner checked the legacy offer against the current day-tour service.');
  await page.locator('#catalogClassificationForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#catalogProductList')?.textContent.includes('Tidak ada produk yang menunggu klasifikasi.'));
  const legacyClassification=requests.find(x=>x.path==='/api/v1/admin/catalog/products/legacy-ci/classification'&&x.method==='PUT');
  if(!legacyClassification||JSON.parse(legacyClassification.body).commercial_group!=='day_tour')throw new Error('Legacy classification was not explicitly recorded through the audit API');
  await page.locator('#catalogBackHome').click();
  await page.locator('[data-catalog-group="experience_ticket"]').click();
  await page.locator('#catalogListPanel').waitFor({state:'visible'});
  await page.locator('#catalogNewProduct').click();
  await page.locator('#catalogProductForm').waitFor({state:'visible'});
  await page.locator('#catalogType').selectOption('experience_ticket');
  await page.locator('#catalogCategory').selectOption('category-watersport');
  await page.locator('#catalogName').fill('CI Banana Boat');
  await page.locator('#catalogSlug').fill('ci-banana-boat');
  await page.locator('#catalogProductForm [name=rate_label]').fill('Per tiket');
  await page.locator('#catalogProductForm [name=summary]').fill('Draft ticket product for CMS smoke test');
  await page.locator('#catalogProductForm [name=description]').fill('CMS description');
  await page.locator('#catalogProductForm [name=image_url]').fill('https://example.test/banana-boat.jpg');
  await page.locator('#catalogProductForm [name=image_alt]').fill('Banana boat activity');
  await page.locator('#catalogProductForm [name=itinerary]').fill('Titik keberangkatan');
  await page.locator('#catalogProductForm [name=faqs]').fill('Apa termasuk tiket? | Ya, untuk pengujian draft.');
  await page.locator('#catalogProductForm [name=seo_title]').fill('CI Banana Boat');
  await page.locator('#catalogProductForm [name=seo_description]').fill('CMS product smoke test');
  await page.locator('#catalogProductForm [name=amount]').fill('100000');
  await page.locator('#catalogSaveDraft').click();
  await page.waitForFunction(()=>document.querySelector('#catalogProductList')?.textContent.includes('CI Banana Boat'));
  const catalogCreate=requests.find(x=>x.path==='/api/v1/admin/catalog/products'&&x.method==='POST');
  const catalogClassify=requests.find(x=>x.path==='/api/v1/admin/catalog/products/catalog-new-ci/classification'&&x.method==='PUT');
  const catalogRate=requests.find(x=>x.path==='/api/v1/admin/catalog/products/catalog-new-ci/rates'&&x.method==='POST');
  if(!catalogCreate||!catalogClassify||!catalogRate)throw new Error('CMS must persist product, canonical commercial group, and proposed rate through server APIs');
  const createBody=JSON.parse(catalogCreate.body),classifyBody=JSON.parse(catalogClassify.body),rateBody=JSON.parse(catalogRate.body);
  if(createBody.product_type!=='ticket'||createBody.itinerary_days?.length!==1||createBody.faqs?.length!==1||createBody.content?.image_url!=='https://example.test/banana-boat.jpg')throw new Error('CMS editorial fields were not mapped to the canonical product API');
  if(classifyBody.commercial_group!=='experience_ticket'||!classifyBody.reason)throw new Error('CMS did not explicitly classify the commercial group');
  if(rateBody.amount!=='100000'||rateBody.cost_amount!==undefined)throw new Error('CMS proposed price must remain a draft rate without editor access to internal cost');
  if(!await page.locator('#catalogPublishSubmit').isDisabled())throw new Error('Ticket publication must stay disabled until sessions, allotment, and vouchers are operational');
   if(requests.some(x=>x.path==='/api/v1/admin/catalog/products/catalog-new-ci/publish'))throw new Error('Saving a ticket draft must not publish it or activate its proposed price');
   await page.locator('#catalogNewProduct').click();
   await page.locator('#catalogProductForm').waitFor({state:'visible'});
   await page.locator('#catalogType').selectOption('day_tour');
   await page.locator('#catalogName').fill('CI Bedugul CMS');
   await page.locator('#catalogSlug').fill('ci-bedugul-cms');
   await page.locator('#catalogProductForm [name=summary]').fill('Paket tur harian untuk menguji alur publikasi CMS.');
   await page.locator('#catalogProductForm [name=description]').fill('Deskripsi paket tur yang dibuat dari dashboard.');
   await page.locator('#catalogItineraryBuilder [data-stop-time]').fill('08:00');
    await page.locator('#catalogItineraryBuilder [data-stop-title]').fill('Ulun Danu Beratan');
    await page.locator('#catalogItineraryBuilder [data-stop-note]').fill('Kunjungan utama');
    await page.locator('#catalogItineraryBuilder [data-stop-location]').fill('Ulun Danu Beratan');
   await page.locator('#catalogProductForm [name=duration_label]').fill('Full Day');
   await page.locator('#catalogProductForm [name=rate_label]').fill('Per orang');
   await page.locator('#catalogProductForm [name=amount]').fill('300000');
   await page.locator('#catalogProductForm [name=compare_at_amount]').fill('350000');
   await page.locator('#catalogProductForm [name=cost_amount]').fill('150000');
   await page.locator('#catalogPublishSubmit').click();
   await page.waitForFunction(()=>document.querySelector('#catalogProductList')?.textContent.includes('CI Bedugul CMS'));
   const tourCreate=requests.find(x=>x.path==='/api/v1/admin/catalog/products'&&x.method==='POST'&&JSON.parse(x.body||'{}').slug==='ci-bedugul-cms');
   const tourRate=requests.find(x=>x.path==='/api/v1/admin/catalog/products/catalog-tour-ci/rates'&&x.method==='POST');
   const tourPublish=requests.find(x=>x.path==='/api/v1/admin/catalog/products/catalog-tour-ci/publish'&&x.method==='POST');
   if(!tourCreate||!tourRate||!tourPublish)throw new Error('One Day Tour CMS must create content, save its price, and publish in one action');
   const tourRateBody=JSON.parse(tourRate.body),tourPublishBody=JSON.parse(tourPublish.body);
   if(tourRateBody.amount!=='300000'||tourRateBody.compare_at_amount!=='350000'||tourRateBody.cost_amount!=='150000')throw new Error('CMS must save sale price, crossed-out price, and internal cost as three separate values');
   if(tourPublishBody.rate_id!=='rate-tour-ci'||!tourPublished)throw new Error('CMS publish must activate the new price and publish the tour in the same action');

  await openView('crm');
  await page.locator('#crmNewCustomer').click();
  if(await page.locator('#crmCustomerForm [name=full_name]').count()!==1)throw new Error('CRM customer form must contain exactly one full_name field');
  await page.locator('#crmCustomerForm [name=full_name]').fill('CI CRM Customer');
  await page.locator('#crmCustomerForm [name=email]').fill('crm-ci@example.test');
  await page.locator('#crmCustomerForm [name=phone]').fill('+628123450001');
  await page.locator('#crmCustomerForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#crmCustomerList')?.textContent.includes('CI CRM Customer'));
  await page.locator('[data-crm-edit-customer="11111111-1111-4111-8111-111111111111"]').click();
  await page.locator('#crmCustomerForm [name=full_name]').fill('CI CRM Customer Updated');
  await page.locator('#crmCustomerForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#crmCustomerList')?.textContent.includes('CI CRM Customer Updated'));
  await page.locator('#crmNewLead').click();
  if(await page.locator('#crmLeadForm [name=subject]').count()!==1)throw new Error('CRM lead form must contain exactly one subject field');
  await page.locator('#crmLeadForm [name=subject]').fill('CI family tour enquiry');
  await page.locator('#crmLeadForm [name=source_channel]').selectOption('whatsapp');
  await page.locator('#crmLeadForm [name=customer_id]').selectOption('11111111-1111-4111-8111-111111111111');
  await page.locator('#crmLeadForm [name=requested_service]').fill('Private tour Bali');
  await page.locator('#crmLeadForm [name=estimated_value]').fill('2500000');
  await page.locator('#crmLeadForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#crmLeadList')?.textContent.includes('CI family tour enquiry'));
  await page.locator('[data-crm-lead-stage="22222222-2222-4222-8222-222222222222"]').selectOption('contacted');
  await page.waitForFunction(()=>document.querySelector('[data-crm-lead-stage="22222222-2222-4222-8222-222222222222"]')?.value==='contacted');
  await page.locator('[data-crm-edit-lead="22222222-2222-4222-8222-222222222222"]').click();
  await page.locator('#crmLeadForm [name=subject]').fill('CI family tour enquiry updated');
  await page.locator('#crmLeadForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#crmLeadList')?.textContent.includes('CI family tour enquiry updated'));
  await openView('bookings');
  await page.waitForFunction(()=>document.querySelector('#bookingProduct')?.options.length>1);
  await page.locator('#bookingNew').click();
  await page.locator('#bookingCreateForm [name=customer_name]').fill('CI Test Customer');
  await page.locator('#bookingCreateForm [name=customer_email]').fill('ci@example.test');
  await page.locator('#bookingCreateForm [name=customer_phone]').fill('+628123456789');
  await page.locator('#bookingProduct').selectOption('product-ci-1');
  await page.locator('#bookingRate').selectOption('rate-ci-1');
  await page.locator('#bookingCreateForm [name=starts_at]').fill('2027-01-05T08:00');
  await page.locator('#bookingCreateForm [name=ends_at]').fill('2027-01-05T16:00');
  await page.locator('#bookingCreateForm [name=passenger_count]').fill('3');
  await page.locator('#bookingQuote').click();
  await page.waitForFunction(()=>document.querySelector('#bookingQuoteResult')?.textContent.includes('337.500'));
  await page.locator('#bookingCreateForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#bookingList')?.textContent.includes('BT-CI-001')).catch(async error=>{const state=await page.evaluate(()=>({locked:document.body.classList.contains('api-locked'),toast:document.querySelector('#toast')?.textContent,form:document.querySelector('#bookingCreateForm')?.innerText,list:document.querySelector('#bookingList')?.innerText,errors:window.__ciErrors||[]}));throw new Error('Booking UI did not update: '+JSON.stringify(state)+'; requests='+JSON.stringify(requests)+'; '+error.message)});
  await openView('fleet');
  await page.waitForFunction(()=>document.querySelector('#fleetCategorySelect')?.options.length>1);
  await page.waitForFunction(()=>document.querySelector('#fleetUnitsList')?.textContent.includes('DK 1234 CI')&&document.querySelector('#fleetUnitsList')?.textContent.includes('2022'));
  await openView('command');
  await page.waitForFunction(()=>document.querySelector('#btAvailable')?.textContent==='1 / 1'&&document.querySelector('#btFleetRows')?.textContent.includes('Toyota CI Avanza'));
  if(!process.argv.includes('--fleet-schedule-only')){
   const registeredUnits=units;units=[];
   await page.locator('#btRefresh').click();
   await page.waitForFunction(()=>document.querySelector('#btFleetRows')?.textContent.includes('Belum ada unit fisik terdaftar'));
   assert.ok((await page.locator('#btFleetRows').textContent()).includes('Daftarkan unit / data mitra'),'dashboard clearly identifies catalog models without physical inventory');
   units=registeredUnits;hideDashboardFleetRows=true;
   await page.locator('#btRefresh').click();
   await page.waitForFunction(()=>document.querySelector('#btFleetRows')?.textContent.includes('Snapshot ketersediaan belum termuat'));
   assert.ok((await page.locator('#btFleetMeta').textContent()).includes('snapshot inventaris belum tersinkron'),'dashboard falls back to the fleet master without presenting false zero availability');
   hideDashboardFleetRows=false;
   await page.locator('#btRefresh').click();
   await page.waitForFunction(()=>document.querySelector('#btAvailable')?.textContent==='1 / 1'&&document.querySelector('#btFleetRows')?.textContent.includes('Toyota CI Avanza'));
  }
  if(process.argv.includes('--fleet-dashboard-only')){
   if(errors.length)throw new Error('Dashboard fleet browser errors at '+width+'px: '+errors.join(' | '));
   console.log('PASS dashboard fleet inventory empty state and snapshot fallback at '+width+'px');
   await page.close();
   continue;
  }
  await openView('fleet');
  await page.locator('[data-fleet-calendar-model="model-ci-1"]').click();
  await page.waitForFunction(()=>{const card=document.querySelector('#fleetModelCalendarCard');return card&&!card.classList.contains('hidden')&&document.querySelector('#fleetModelCalendarSelect')?.value==='model-ci-1'});
  await page.locator('#fleetModelBlockForm [name=starts_on]').fill('2027-01-05');
  await page.locator('#fleetModelBlockForm [name=ends_on]').fill('2027-01-06');
  await page.locator('#fleetModelBlockForm [name=reason]').selectOption('operational_block');
  await page.locator('#fleetModelBlockForm [name=notes]').fill('CI model availability hold');
  await page.locator('#fleetModelBlockForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#fleetModelCalendarEvents')?.textContent.includes('CI model availability hold')).catch(async error=>{const state=await page.evaluate(()=>({cardHidden:document.querySelector('#fleetModelCalendarCard')?.classList.contains('hidden'),modelId:document.querySelector('#fleetModelCalendarSelect')?.value,events:document.querySelector('#fleetModelCalendarEvents')?.textContent,formExists:!!document.querySelector('#fleetModelBlockForm'),toast:document.querySelector('#toast')?.textContent,submitDisabled:document.querySelector('#fleetModelBlockForm button[type=submit]')?.disabled}));throw new Error('Model availability form diagnostic: '+JSON.stringify({state,requests:requests.filter(x=>x.path.includes('/fleet/models/')),errors})+'; '+error.message)});
  const modelBlockRequest=requests.find(x=>x.path==='/api/v1/admin/fleet/models/model-ci-1/availability-blocks'&&x.method==='POST');
  if(!modelBlockRequest)throw new Error('Model-level availability form did not save to the backend API');
  const modelBlockBody=JSON.parse(modelBlockRequest.body);
  if(modelBlockBody.starts_on!=='2027-01-05'||modelBlockBody.ends_on!=='2027-01-06'||modelBlockBody.reason!=='operational_block')throw new Error('Model-level availability payload is incorrect: '+JSON.stringify(modelBlockBody));
  await page.locator('[data-cancel-model-block="model-block-ci-1"]').click();
  await page.waitForFunction(()=>document.querySelector('#fleetModelCalendarEvents')?.textContent.includes('Tidak ada tanggal yang diblokir'));
  await page.locator('#fleetAvailabilitySearchForm [name=passenger_count]').fill('6');
  await page.locator('#fleetAvailabilitySearchForm [name=starts_on]').fill('2027-01-05');
  await page.locator('#fleetAvailabilitySearchForm [name=ends_on]').fill('2027-01-05');
  await page.locator('#fleetAvailabilitySearchForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#fleetAvailabilityResults')?.textContent.includes('Toyota Avanza')&&document.querySelector('#fleetAvailabilityResults')?.textContent.includes('Tersedia'));
  await page.locator('#fleetCalendarUnit').selectOption('unit-ci-1');
  await page.locator('#fleetQuickBlock').click();
  await page.locator('#fleetBlockForm [name=starts_on]').fill('2027-01-05');
  await page.locator('#fleetBlockForm [name=ends_on]').fill('2027-01-06');
  await page.locator('#fleetBlockForm [name=reason]').selectOption('maintenance');
  await page.locator('#fleetBlockForm [name=notes]').fill('CI maintenance block');
  await page.locator('#fleetBlockForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#fleetCalendarEvents')?.textContent.includes('Perawatan kendaraan')&&document.querySelector('#fleetCalendarEvents')?.textContent.includes('Toyota Avanza')&&document.querySelector('#fleetCalendarEvents')?.textContent.includes('DK 1234 CI'));
  const blockRequest=requests.find(x=>x.path==='/api/v1/admin/fleet/units/unit-ci-1/blocks'&&x.method==='POST');
  if(!blockRequest)throw new Error('Quick block did not create a physical-unit schedule block');
  const blockBody=JSON.parse(blockRequest.body);
  if(blockBody.starts_at!=='2027-01-04T16:00:00.000Z'||blockBody.ends_at!=='2027-01-06T16:00:00.000Z')throw new Error('Full-day WITA block boundaries are incorrect: '+JSON.stringify(blockBody));
  await page.locator('#fleetQuickBooking').click();
  await page.waitForFunction(()=>document.querySelector('#bookingCreatePanel')&&!document.querySelector('#bookingCreatePanel').classList.contains('hidden'));
  if(await page.locator('#bookingCreateForm [name=source_channel]').inputValue()!=='whatsapp')throw new Error('Offline booking shortcut must default to WhatsApp but remain editable');
  const shortcutState=await page.evaluate(()=>({product:document.querySelector('#bookingProduct')?.value,options:[...(document.querySelector('#bookingProduct')?.options||[])].map(x=>({value:x.value,text:x.textContent})),source:document.querySelector('#bookingCreateForm [name=source_channel]')?.value,panelHidden:document.querySelector('#bookingCreatePanel')?.classList.contains('hidden'),toast:document.querySelector('#toast')?.textContent}));if(shortcutState.product!=='product-rental-ci')throw new Error('Offline booking shortcut must preselect a published car-rental product: '+JSON.stringify(shortcutState)+' requests='+JSON.stringify(requests.filter(x=>x.path.includes('/catalog/products'))));
  if(await page.locator('#bookingRate').inputValue()!=='rate-rental-ci')throw new Error('Offline booking shortcut must load the selected rental rate');
  if(process.argv.includes('--fleet-schedule-only')){
   const result=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,quickBookingVisible:!!document.querySelector('#bookingCreatePanel')&&!document.querySelector('#bookingCreatePanel').classList.contains('hidden'),product:document.querySelector('#bookingProduct')?.value,rate:document.querySelector('#bookingRate')?.value,channel:document.querySelector('#bookingCreateForm [name=source_channel]')?.value,fleetEvents:document.querySelector('#fleetCalendarEvents')?.textContent||''}));
   if(result.width>result.viewport+2)throw new Error('Fleet schedule workspace overflows at '+width+'px: '+JSON.stringify(result));
   if(!result.quickBookingVisible||result.product!=='product-rental-ci'||result.rate!=='rate-rental-ci'||result.channel!=='whatsapp')throw new Error('Quick offline booking form is incomplete at '+width+'px: '+JSON.stringify(result));
   if(!result.fleetEvents.includes('Perawatan kendaraan')||!result.fleetEvents.includes('Toyota Avanza')||!result.fleetEvents.includes('DK 1234 CI'))throw new Error('Shared fleet schedule does not identify the blocked unit at '+width+'px: '+JSON.stringify(result));
   if(errors.length)throw new Error('Fleet schedule browser errors at '+width+'px: '+errors.join(' | '));
   console.log('PASS fleet schedule full-day block and WhatsApp booking shortcut at '+width+'px');
   await page.close();
   continue;
  }
  await openView('bookings');
  await page.locator('[data-booking-detail="booking-ci-1"]').click();
  await page.locator('#bookingFollowupForm').waitFor();
  await page.locator('#bookingNextStatus').waitFor();
  await page.locator('#bookingNextStatus').selectOption('pending_confirmation');
  await page.locator('#bookingStatusApply').click();
  await page.waitForFunction(()=>document.querySelector('#bookingDetail')?.textContent.includes('Menunggu konfirmasi'));
  await page.locator('#bookingNextStatus').selectOption('pending_payment');
  await page.locator('#bookingStatusApply').click();
  await page.waitForFunction(()=>document.querySelector('#bookingDetail')?.textContent.includes('Menunggu pembayaran'));
  await page.locator('[data-check-availability]').click();
  await page.locator('[data-allocation-unit]').waitFor();
  await page.locator('[data-allocation-unit]').check();
  await page.locator('[data-allocate-item]').click();
  await page.waitForFunction(()=>document.querySelector('#bookingDetail')?.textContent.includes('DK 1234 CI'));
  await page.locator('[data-release-allocation]').click();
  await page.waitForFunction(()=>document.querySelector('#bookingDetail')?.textContent.includes('released'));
  await openView('pricing');
  await page.waitForFunction(()=>document.querySelector('#promotionProduct')?.options.length>1);
  await page.locator('#promotionForm [name=name]').fill('CI Campaign');
  await page.locator('#promotionForm [name=code]').fill('CI10');
  await page.locator('#promotionForm [name=discount_type]').selectOption('percentage');
  await page.locator('#promotionForm [name=discount_value]').fill('10');
  await page.locator('#promotionForm [name=currency]').selectOption('IDR');
  await page.locator('#promotionForm [name=starts_at]').fill('2027-01-01T00:00');
  await page.locator('#promotionForm [name=ends_at]').fill('2027-01-31T23:59');
  await page.locator('#promotionForm [name=status]').last().selectOption('active');
  await page.locator('#promotionProduct').selectOption('product-ci-1');
  await page.locator('#promotionForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#promotionList')?.textContent.includes('CI10'));
  await openView('finance');
  await page.waitForFunction(()=>document.querySelector('#invoiceBooking')?.options.length>1);
  await page.locator('#invoiceBooking').selectOption('booking-ci-1');
  await page.locator('#invoiceCreateForm [name=document_type]').selectOption('commercial_invoice');
  await page.locator('#invoiceCreateForm [name=due_date]').fill('2027-01-10');
  await page.locator('#invoiceCreateForm [name=notes]').fill('CI invoice');
  await page.locator('#invoiceCreateForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#invoiceDetail')?.textContent.includes('DRAFT-CI-001'));
  await page.locator('[data-issue-invoice]').click();
  await page.waitForFunction(()=>document.querySelector('#invoiceDetail')?.textContent.includes('INV-CI-001'));
  await page.locator('#invoicePaymentForm [name=amount]').fill('375000');
  await page.locator('#invoicePaymentForm [name=reference]').fill('CI-RECEIPT-1');
  await page.locator('#invoicePaymentForm button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#invoiceDetail')?.textContent.includes('paid'));
  const result=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,bookingVisible:!!document.querySelector('#bookingList')?.textContent.includes('BT-CI-001'),fleetVisible:!!document.querySelector('#fleetUnitsList')?.textContent.includes('DK 1234 CI'),crmCustomerVisible:!!document.querySelector('#crmCustomerList')?.textContent.includes('CI CRM Customer Updated'),crmLeadVisible:!!document.querySelector('#crmLeadList')?.textContent.includes('CI family tour enquiry updated')}));
  if(result.width>result.viewport+2){const overflow=await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>({tag:el.tagName,id:el.id,cls:String(el.className||''),w:el.clientWidth,sw:el.scrollWidth,txt:(el.innerText||'').slice(0,80)})).sort((a,b)=>b.sw-a.sw).slice(0,12));throw new Error('Operational dashboard overflows at '+width+'px: '+JSON.stringify({result,overflow}))}
  if(!result.bookingVisible||!result.fleetVisible||!result.crmCustomerVisible||!result.crmLeadVisible)throw new Error('Booking/fleet workspace did not render at '+width+'px: '+JSON.stringify(result));
  if(errors.length)throw new Error('Operational workspace JS errors at '+width+'px: '+errors.join(' | '));
  console.log('PASS API-mode CRM customer/lead create-edit-stage, booking, fleet, pricing, promotion, invoice issue and manual payment workspaces at '+width+'px; login, price quote, inquiry, model/unit, promotion save, no overflow');
  await page.close();
 }
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
