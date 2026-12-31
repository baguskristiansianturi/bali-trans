/* Frontend-only fleet catalogue. Calya photo: Alex Neman, Wikimedia Commons, CC BY-SA 4.0 (https://commons.wikimedia.org/wiki/File:2022_Toyota_Calya_1.2_G_(facelift).jpg). */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const fleet=[
{id:'calya',name:'Toyota Calya',make:'Toyota',year:'Tahun kendaraan: 2022+',category:'regular',categoryLabel:'Reguler',seats:6,bags:'3 medium',price:650000,discountPrice:625000,image:'./assets/images/sewa-mobil-toyota-calya-bali.jpg',available:true},
{id:'avanza',name:'Toyota Avanza',make:'Toyota',year:'Tahun kendaraan: 2022+',category:'regular',categoryLabel:'Reguler',seats:6,bags:'3 medium',price:700000,discountPrice:650000,image:'./assets/images/sewa-mobil-toyota-avanza-bali.jpg',available:true},
{id:'ertiga',name:'Suzuki Ertiga',make:'Suzuki',year:'Tahun kendaraan: 2022+',category:'regular',categoryLabel:'Reguler',seats:6,bags:'3 medium',price:700000,image:'./assets/images/sewa-mobil-suzuki-ertiga-bali.jpg',available:true},
{id:'rush',name:'Toyota Rush',make:'Toyota',year:'Tahun kendaraan: 2022+',category:'regular',categoryLabel:'Reguler',seats:6,bags:'3 medium',price:750000,image:'./assets/images/sewa-mobil-toyota-rush-bali.jpg',available:true},
{id:'xpander',name:'Mitsubishi Xpander',make:'Mitsubishi',year:'Tahun kendaraan: 2022+',category:'premium',categoryLabel:'Premium',seats:7,bags:'3 medium',price:800000,image:'./assets/images/sewa-mobil-mitsubishi-xpander-bali.jpg',available:true},
{id:'reborn',name:'Innova Reborn',make:'Toyota',year:'Tahun kendaraan: 2021+',category:'premium',categoryLabel:'Premium',seats:7,bags:'3 medium',price:950000,discountPrice:825000,image:'./assets/images/sewa-mobil-toyota-innova-reborn-bali.jpg',available:true},
{id:'zenix',name:'Innova Zenix',make:'Toyota',year:'Tahun kendaraan: 2023+',category:'premium',categoryLabel:'Premium',seats:7,bags:'3 medium',price:1200000,image:'./assets/images/sewa-mobil-toyota-innova-zenix-bali.jpg',available:true},
{id:'fortuner',name:'Toyota Fortuner',make:'Toyota',year:'Tahun kendaraan: 2023+',category:'premium',categoryLabel:'Premium',seats:7,bags:'3 medium',price:1375000,image:'./assets/images/sewa-mobil-toyota-fortuner-bali.jpg',available:true},
{id:'denza',name:'Denza (model konfirmasi)',make:'Denza',year:'Tahun kendaraan: 2023+',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'3 medium',price:2500000,image:'./assets/images/sewa-mobil-denza-bali.jpg',available:true},
{id:'alphard',name:'Alphard',make:'Toyota',year:'Tahun kendaraan: 2023+',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'3 medium',price:2800000,image:'./assets/images/sewa-mobil-toyota-alphard-bali.jpg',available:true},
{id:'lexus-lm',name:'Lexus LM 500',make:'Lexus',year:'Tahun kendaraan: 2023+',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'3 medium',price:3500000,image:'./assets/images/sewa-mobil-lexus-lm-500-bali.jpg',available:true},
{id:'hiace-premio',name:'Hiace Premio',make:'Toyota',year:'Tahun kendaraan: 2022+',category:'minibus',categoryLabel:'Minivan',seats:11,bags:'10–12 tas/koper kabin',price:1250000,image:'./assets/images/sewa-mobil-toyota-hiace-premio-bali.jpg',available:true},
{id:'hiace-commuter',name:'Hiace Commuter',make:'Toyota',year:'Tahun kendaraan: 2020+',category:'minibus',categoryLabel:'Minibus',seats:14,bags:'Bagasi terbatas sesuai kursi',price:1100000,discountPrice:900000,image:'./assets/images/sewa-mobil-toyota-hiace-14-seat-bali.jpg',available:true},
{id:'long-elf',name:'Isuzu Long Elf',make:'Isuzu',year:'Tahun kendaraan: 2019+',category:'minibus',categoryLabel:'Minivan',seats:19,bags:'Bagasi luas untuk rombongan',price:1300000,image:'./assets/images/sewa-mobil-isuzu-elf-18-seat-bali.jpg',available:true},
{id:'bus-25',name:'Bus 25 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:25,bags:'Kompartemen bagasi',price:2000000,image:'',available:true},
{id:'bus-30',name:'Bus 30 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:30,bags:'Kompartemen bagasi',price:2200000,image:'',available:true},
{id:'bus-35',name:'Bus 35 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:35,bags:'Kompartemen bagasi',price:2500000,image:'',available:true},
{id:'bus-40',name:'Bus 40 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:40,bags:'Bagasi bawah bus',price:3000000,image:'',available:true}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatPrice=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
const normalizeAvailability=item=>{const status=String(item?.availability_status||'').trim().toLowerCase(),raw=item?.available,blocked=['unavailable','booked','blocked','maintenance','external_booking','driver_unavailable','unit_unavailable','inactive','retired'];if(status==='booking_window_not_open'||status==='needs_partner_confirmation'||blocked.includes(status)||raw===false)return {available:false,status:status||'unavailable'};if(raw===true&&status==='available')return {available:true,status:'available'};return {available:null,status:status||'unknown'};};
const availabilityStatusLabel=item=>{if(item.availabilityStatus==='booking_window_not_open')return 'Belum memenuhi batas pemesanan';if(item.availabilityStatus==='needs_partner_confirmation')return 'Menunggu konfirmasi mitra';if(item.available===true&&item.availabilityStatus==='available')return 'Tersedia';if(item.available===false||['unavailable','booked','blocked','maintenance','external_booking','driver_unavailable','unit_unavailable','inactive','retired'].includes(item.availabilityStatus))return 'Tidak tersedia';return 'Ketersediaan belum dapat dipastikan';};
const luggageLabel=s=>{const m=String(s).match(/^(\d+)(?:–(\d+))?/);return m?(m[2]?m[1]+'–'+m[2]:m[1])+(String(s).includes('medium')?' Medium Bags':' Bags'):/terbatas/i.test(s)?'Limited luggage':'Luggage space';};
const list=$('vehicleList'),tabs=$('categoryTabs');
let activeCategory='all',hasSearched=false,availabilityKnown=false,filtered=fleet.slice();
const availabilityPreview={state:'idle',days:[],checkedAt:null,promise:null,lastRefresh:0};
let lastAvailabilitySearch=null,activeSearchPromise=null;
function render(){
const rows=filtered.filter(v=>activeCategory==='all'||v.category===activeCategory);
$('fleetCount').textContent=rows.length+' pilihan kendaraan';
if(!rows.length){list.innerHTML='<div class="bt-vehicle-empty"><i class="fa-solid fa-car-side"></i>Tidak ada kendaraan pada kategori ini untuk pilihan penumpang dan tanggal tersebut. Coba kategori atau jumlah penumpang lain.</div>';return;}
const categoryOrder=['regular','premium','luxury','minibus','bus'];
const categoryNames={regular:'Reguler',premium:'Premium',luxury:'Luxury',minibus:'Minivan',bus:'Bus'};
const badgeConfig=window.BT_FLEET_BADGE_CONFIG||{labels:{},vehicleLabels:{}};
const vehicleDisplayName=v=>v.name.toLowerCase().includes(v.make.toLowerCase())?v.name:(v.make==='Bus Pariwisata'?v.name:v.make+' '+v.name);
const cardMarkup=v=>{
 const discountedPrice=Number(v.discountPrice),hasDiscount=Number.isFinite(discountedPrice)&&discountedPrice>0&&discountedPrice<v.price;
 const discountPercent=hasDiscount?Math.round((v.price-discountedPrice)/v.price*100):0,currentPrice=hasDiscount?discountedPrice:v.price;
 const currentPriceMarkup='<strong><span class="bt-price-currency">Rp</span> <span class="bt-price-amount">'+new Intl.NumberFormat('id-ID').format(currentPrice)+'</span> <em>/ hari</em></strong>';
 const priceMarkup=hasDiscount?'<del>'+formatPrice(v.price)+'</del>'+currentPriceMarkup:'<small>Mulai dari</small>'+currentPriceMarkup;
 const desktopPriceMarkup='<div class="bt-price-line">'+(desktopAvailabilityVisible&&hasDiscount?'<del>'+formatPrice(v.price)+'</del>':'<small class="bt-price-kicker">Mulai dari</small>')+currentPriceMarkup+'</div>';
 const labels=(badgeConfig.vehicleLabels[v.id]||[]).map(key=>({key,label:badgeConfig.labels[key]})).filter(item=>item.label&&item.label.text).map(item=>'<span class="bt-vehicle-ribbon bt-vehicle-ribbon--'+esc(item.key)+'">'+esc(item.label.text)+'</span>').join('');
 const detailUrl=v.id==='calya'?'./sewa-mobil-calya-bali.html':'./detail-mobil-bali.html?vehicle='+encodeURIComponent(v.id);
 const daily=v.dailyAvailability||[];
 const dateStatusLabel=availabilityStatusLabel;
 const desktopAvailabilityVisible=window.matchMedia('(min-width:1025px)').matches;
 const dateMarkup=!desktopAvailabilityVisible?'':availabilityPreview.state==='idle'||availabilityPreview.state==='loading'
  ?'<span class="bt-availability-loading">Memeriksa kalender armada…</span>'
  :availabilityPreview.state==='error'
   ?'<span class="bt-availability-loading">Ketersediaan belum dapat dimuat</span>'
   :daily.length
    ?daily.map(item=>{
      const status=item.availabilityStatus==='booking_window_not_open'?'is-booking-window':item.availabilityStatus==='needs_partner_confirmation'?'is-partner-pending':item.available===true?'is-available':item.available===false?'is-unavailable':'is-unknown';
      const label=availabilityStatusLabel(item),accessible=item.label+' · '+label;
      return '<span class="bt-availability-date '+status+'" title="'+esc(accessible)+'" aria-label="'+esc(accessible)+'">'+esc(item.label)+'</span>';
     }).join('')
    :'<span class="bt-availability-loading">Tanggal belum dapat diperiksa</span>';
 const checkedAtLabel=availabilityPreview.checkedAt?new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'short'}).format(new Date(availabilityPreview.checkedAt))+' WITA':'';
 const mobilePriceMarkup=priceMarkup;
 return '<article class="bt-vehicle-card" data-vehicle-id="'+esc(v.id)+'" data-detail-url="'+detailUrl+'" tabindex="0" role="link" aria-label="Buka detail '+esc(v.name)+'"><div class="bt-vehicle-photo bt-vehicle-photo-pending'+(v.image?'':' is-image-missing')+'">'+(hasDiscount?'<span class="bt-vehicle-discount">-'+discountPercent+'%</span>':'')+(v.image?'<img class="bt-vehicle-seo-image" src="'+esc(v.image)+'" alt="'+esc(vehicleDisplayName(v)+' untuk layanan sewa mobil di Bali')+'" width="640" height="360" loading="lazy" decoding="async">':'')+'</div><div class="bt-vehicle-copy'+(labels?' has-ribbon':'')+'">'+labels+'<div class="bt-vehicle-top"><div><h3 class="bt-vehicle-name">'+esc(v.name)+'</h3><span class="bt-vehicle-make">'+esc(v.year||'')+'</span></div>'+(hasSearched?'<span class="bt-vehicle-status '+(v.available?'':'is-unavailable')+'">'+(availabilityKnown?(v.available?'Tersedia':v.availabilityStatus==='booking_window_not_open'?'Belum memenuhi batas pemesanan':v.availabilityStatus==='needs_partner_confirmation'?'Menunggu konfirmasi mitra':'Tidak tersedia'):'Perlu konfirmasi')+'</span>':'')+'</div><div class="bt-vehicle-specs-row"><div class="bt-vehicle-specs"><span class="bt-vehicle-spec"><i class="fa-solid fa-users"></i>'+v.seats+' Seats</span><span class="bt-vehicle-spec"><i class="fa-solid fa-suitcase"></i>'+luggageLabel(v.bags)+'</span></div><div class="bt-vehicle-price bt-vehicle-price-top">'+desktopPriceMarkup+'</div></div><div class="bt-vehicle-bottom">'+(desktopAvailabilityVisible?'<div class="bt-vehicle-availability"><strong class="bt-availability-heading"'+(checkedAtLabel?' title="Diperiksa dari backend: '+esc(checkedAtLabel)+'"':'')+' >Available on</strong><div class="bt-availability-dates">'+dateMarkup+'</div></div>':'')+'<div class="bt-vehicle-price bt-vehicle-price-mobile">'+mobilePriceMarkup+'</div><div class="bt-vehicle-action"><a class="bt-vehicle-detail" href="'+detailUrl+'" aria-label="Lihat detail '+esc(v.name)+'">Lihat Detail</a></div></div></div></article>';
};
const groups=activeCategory==='all'?categoryOrder:categoryOrder.filter(key=>key===activeCategory);
list.innerHTML=groups.map(key=>{const groupRows=rows.filter(v=>v.category===key);if(!groupRows.length)return '';return '<section class="bt-fleet-category-group" aria-label="Kategori '+categoryNames[key]+'"><div class="bt-fleet-category-heading"><span>'+categoryNames[key]+'</span><i></i></div><div class="bt-vehicle-category-list">'+groupRows.map(cardMarkup).join('')+'</div></section>';}).join('')+'<div class="bt-fleet-list-end" aria-hidden="true"></div>';
list.querySelectorAll('.bt-vehicle-seo-image').forEach(img=>{const photo=img.closest('.bt-vehicle-photo');img.addEventListener('load',()=>photo.classList.remove('is-image-missing'),{once:true});img.addEventListener('error',()=>{photo.classList.add('is-image-missing');img.alt='';img.hidden=true;},{once:true});if(img.complete&&img.naturalWidth>0)photo.classList.remove('is-image-missing');else if(img.complete&&img.naturalWidth===0&&img.currentSrc){photo.classList.add('is-image-missing');img.alt='';img.hidden=true;}});
}
list.addEventListener('click',e=>{const card=e.target.closest('.bt-vehicle-card');if(!card||e.target.closest('a,button'))return;const url=card.dataset.detailUrl;if(url)window.location.href=url;});
list.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const card=e.target.closest('.bt-vehicle-card');if(!card||e.target.closest('a,button'))return;e.preventDefault();const url=card.dataset.detailUrl;if(url)window.location.href=url;});
function centerCategoryTab(button){if(!button||!window.matchMedia('(max-width:760px)').matches)return;const target=button.offsetLeft-(tabs.clientWidth-button.offsetWidth)/2;const max=Math.max(0,tabs.scrollWidth-tabs.clientWidth);tabs.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:'smooth'});}
tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;activeCategory=b.dataset.category;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x===b));centerCategoryTab(b);render();});
const pickup=$('pickupDate'),ret=$('returnDate'),todayDate=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;};
const today=todayDate();
[pickup,ret].forEach(input=>{input.min=today;input.addEventListener('blur',()=>{if(!input.value)input.type='text';});});
pickup.addEventListener('change',()=>{ret.min=pickup.value||today;if(ret.value&&ret.value<=pickup.value){ret.value='';ret.type='text';}});
const API_ORIGIN='https://bali-trans-api-production.up.railway.app/api/v1';
async function syncCanonicalRates(){
 try{const response=await fetch(API_ORIGIN+'/catalog/products?commercial_group=rental_with_driver&limit=100',{headers:{Accept:'application/json'},cache:'no-store'});if(!response.ok)throw new Error('catalog API '+response.status);const data=await response.json();
  (data.items||[]).forEach(product=>{let content={};try{content=typeof product.content==='string'?JSON.parse(product.content):(product.content||{})}catch{}const v=fleet.find(item=>item.id===content.vehicle_code);if(!v)return;const rate=(product.rates||[]).find(x=>x.rate_unit==='per_day')||(product.rates||[])[0];if(rate){const amount=Number(rate.amount),compare=Number(rate.compare_at_amount||0);if(Number.isFinite(amount)&&amount>0){v.price=compare>amount?compare:amount;if(compare>amount)v.discountPrice=amount;else delete v.discountPrice;}}if(product.summary)v.summary=product.summary;});
  render();
 }catch(error){console.warn('Bali Trans canonical vehicle prices could not be refreshed.',error)}
}
async function loadAvailabilityPreview(force=false){
 if(!window.matchMedia('(min-width:1025px)').matches){availabilityPreview.state='idle';availabilityPreview.days=[];return;}
 if(availabilityPreview.promise)return availabilityPreview.promise;
 if(availabilityPreview.state==='ready'&&!force&&Date.now()-availabilityPreview.lastRefresh<20000)return;
 const hadUsableSnapshot=availabilityPreview.state==='ready'&&availabilityPreview.days.length>0;availabilityPreview.state='loading';updateAvailabilityPreviewNodes(hadUsableSnapshot);
 const baliParts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(part=>[part.type,part.value]));
 const year=Number(baliParts.year),month=Number(baliParts.month),day=Number(baliParts.day);
 const dates=Array.from({length:7},(_,index)=>{const d=new Date(Date.UTC(year,month-1,day+index));const iso=[d.getUTCFullYear(),String(d.getUTCMonth()+1).padStart(2,'0'),String(d.getUTCDate()).padStart(2,'0')].join('-');return {iso,label:new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'2-digit',month:'short'}).format(d)};});
 const request=Promise.allSettled(dates.map(async date=>{
  const q=new URLSearchParams({start_date:date.iso,end_date:date.iso});
  const response=await fetch(API_ORIGIN+'/fleet/availability?'+q.toString(),{headers:{Accept:'application/json'},cache:'no-store'});
  if(!response.ok)throw new Error('Availability API '+response.status);
  const data=await response.json();
  if(data.start_date!==date.iso||data.end_date!==date.iso||data.inventory_source!=='physical_units_and_shared_calendar'||!Array.isArray(data.items)||!data.checked_at||!Number.isFinite(Date.parse(data.checked_at)))throw new Error('Kontrak data kalender armada tidak sesuai');
  const map=new Map(data.items.map(item=>[String(item.vehicle_code||'').trim().toLowerCase(),normalizeAvailability(item)]).filter(entry=>entry[0]));
  return {map,checkedAt:data.checked_at};
 }));
 availabilityPreview.promise=request.then(results=>{
  availabilityPreview.days=results.map((result,index)=>result.status==='fulfilled'?{date:dates[index].iso,label:dates[index].label,map:result.value.map,checkedAt:result.value.checkedAt}:{date:dates[index].iso,label:dates[index].label,map:null,checkedAt:null});
  availabilityPreview.lastRefresh=Date.now();
  const checkTimes=results.filter(result=>result.status==='fulfilled').map(result=>result.value.checkedAt).sort();availabilityPreview.checkedAt=checkTimes.length?checkTimes[checkTimes.length-1]:null;
  const successes=results.filter(result=>result.status==='fulfilled').length;
  availabilityPreview.state=successes===0?'error':'ready';
  fleet.forEach(vehicle=>{const code=vehicle.id.toLowerCase();vehicle.dailyAvailability=availabilityPreview.days.map(day=>({date:day.date,label:day.label,available:day.map&&day.map.has(code)?day.map.get(code).available:null,availabilityStatus:day.map&&day.map.has(code)?day.map.get(code).status:null}));});
  updateAvailabilityPreviewNodes();
 }).catch(error=>{availabilityPreview.state='error';if(!availabilityPreview.checkedAt)availabilityPreview.days=[];console.warn('Live fleet availability could not be loaded from the shared backend calendar.',error);updateAvailabilityPreviewNodes();}).finally(()=>{availabilityPreview.promise=null;});
 return availabilityPreview.promise;
}

async function loadAvailability(startDate,endDate,passengers){
 const q=new URLSearchParams({start_date:startDate,end_date:endDate}),response=await fetch(API_ORIGIN+'/fleet/availability?'+q.toString(),{headers:{Accept:'application/json'},cache:'no-store'});
 if(!response.ok)throw new Error('Ketersediaan armada gagal dimuat ('+response.status+').');
 const data=await response.json();if(data.start_date!==startDate||data.end_date!==endDate||data.inventory_source!=='physical_units_and_shared_calendar'||!Array.isArray(data.items))throw new Error('Respons kalender armada tidak sesuai tanggal atau sumber inventaris backend.');const items=data.items,map=new Map(items.map(x=>[String(x.vehicle_code||'').trim().toLowerCase(),normalizeAvailability(x)]));
 fleet.forEach(v=>{const result=map.get(v.id.toLowerCase())||{available:false,status:'unavailable'};v.availabilityKnown=true;v.availabilityStatus=result.status;v.available=result.available===true;});
 availabilityKnown=true;
 return {pendingPartnerCount:items.filter(x=>x.availability_status==='needs_partner_confirmation').length,leadTimeCount:items.filter(x=>x.availability_status==='booking_window_not_open').length};
}
function searchStatusSummary(result){
 const parts=[];
 if(result?.pendingPartnerCount)parts.push(result.pendingPartnerCount+' armada Luxury menunggu konfirmasi mitra');
 if(result?.leadTimeCount)parts.push(result.leadTimeCount+' armada belum memenuhi batas pemesanan');
 return parts.length?' '+parts.join('; ')+'.':'';
}
function refreshActiveSearch(){
 if(!lastAvailabilitySearch||activeSearchPromise||document.hidden)return;
 const {startDate,endDate,passengers}=lastAvailabilitySearch,visibleIds=new Set(filtered.map(v=>v.id));
 $('resultsNote').textContent='Memperbarui kalender ketersediaan armada…';
 const request=loadAvailability(startDate,endDate,passengers);activeSearchPromise=request;
 request.then(result=>{$('resultsNote').textContent='Ketersediaan diperbarui otomatis dari backend.'+searchStatusSummary(result);filtered=fleet.filter(v=>visibleIds.has(v.id));updateVehicleStatusNodes();})
 .catch(error=>{availabilityKnown=false;filtered=fleet.filter(v=>visibleIds.has(v.id));$('resultsNote').textContent='Status tanggal belum dapat dipastikan. '+error.message+' Tim Bali Trans perlu mengonfirmasi ketersediaan.';updateVehicleStatusNodes();})
 .finally(()=>{if(activeSearchPromise===request)activeSearchPromise=null;});
}
$('rentalSearchForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!pickup.value||!ret.value){alert('Silakan pilih tanggal penggunaan dan tanggal selesai.');return;}if(ret.value<=pickup.value){alert('Tanggal selesai harus setelah tanggal penggunaan.');return;}
 const guests=Number($('guestCount').value);hasSearched=true;availabilityKnown=false;lastAvailabilitySearch={startDate:pickup.value,endDate:ret.value,passengers:guests};
 $('fleetHeading').textContent='Rekomendasi Mobil untuk Perjalanan Anda';
 $('fleetDescription').textContent='Pilihan mobil untuk '+guests+' penumpang pada tanggal '+pickup.value+' hingga '+ret.value+'.';
 $('resultsNote').textContent='Memeriksa kalender ketersediaan mobil…';filtered=fleet.filter(v=>v.seats>=guests);render();
 const request=loadAvailability(pickup.value,ret.value,guests);activeSearchPromise=request;
 try{const result=await request;filtered=fleet.filter(v=>v.seats>=guests&&v.available);$('resultsNote').textContent='Menampilkan '+filtered.length+' mobil yang tersedia untuk tanggal pilihan Anda.'+searchStatusSummary(result);}
 catch(error){availabilityKnown=false;$('resultsNote').textContent='Status tanggal belum dapat dipastikan. '+error.message+' Tim Bali Trans perlu mengonfirmasi ketersediaan.';filtered=fleet.filter(v=>v.seats>=guests);}
 finally{if(activeSearchPromise===request)activeSearchPromise=null;}
 activeCategory='all';tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x.dataset.category==='all'));render();$('fleet').scrollIntoView({behavior:'smooth',block:'start'});
});
function updateAvailabilityPreviewNodes(keepSnapshot=false){document.querySelectorAll('.bt-vehicle-card').forEach(card=>{const vehicle=fleet.find(v=>v.id===card.dataset.vehicleId),host=card.querySelector('.bt-availability-dates');if(!vehicle||!host)return;host.setAttribute('aria-busy',availabilityPreview.state==='loading'?'true':'false');host.classList.toggle('is-refreshing',availabilityPreview.state==='loading');if(keepSnapshot&&host.querySelector('.bt-availability-date'))return;if(availabilityPreview.state==='error'){host.innerHTML='<span class="bt-availability-loading">Ketersediaan belum dapat dimuat</span>';return;}const daily=vehicle.dailyAvailability||[];if(availabilityPreview.state!=='ready'||!daily.length){host.innerHTML='<span class="bt-availability-loading">Memeriksa kalender armada…</span>';return;}host.innerHTML=daily.map(item=>{const label=availabilityStatusLabel(item),status=label==='Tersedia'?'is-available':label==='Tidak tersedia'?'is-unavailable':item.availabilityStatus==='booking_window_not_open'?'is-booking-window':item.availabilityStatus==='needs_partner_confirmation'?'is-partner-pending':'is-unknown',accessible=item.label+' · '+label;return '<span class="bt-availability-date '+status+'" title="'+esc(accessible)+'" aria-label="'+esc(accessible)+'">'+esc(item.label)+'</span>';}).join('');const heading=card.querySelector('.bt-availability-heading');if(heading&&availabilityPreview.checkedAt)heading.title='Diperiksa dari backend: '+new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'short'}).format(new Date(availabilityPreview.checkedAt))+' WITA';});}
function updateVehicleStatusNodes(){document.querySelectorAll('.bt-vehicle-card').forEach(card=>{const v=fleet.find(item=>item.id===card.dataset.vehicleId),badge=card.querySelector('.bt-vehicle-status');if(!v||!badge)return;badge.classList.toggle('is-unavailable',availabilityKnown&&!v.available);badge.textContent=!availabilityKnown?'Perlu konfirmasi':v.available?'Tersedia':v.availabilityStatus==='booking_window_not_open'?'Belum memenuhi batas pemesanan':v.availabilityStatus==='needs_partner_confirmation'?'Menunggu konfirmasi mitra':'Tidak tersedia';});}
render();syncCanonicalRates();loadAvailabilityPreview();window.addEventListener('resize',()=>{render();if(window.innerWidth>=1025&&availabilityPreview.state==='idle')loadAvailabilityPreview();},{passive:true});window.addEventListener('focus',()=>{loadAvailabilityPreview(true);refreshActiveSearch();});document.addEventListener('visibilitychange',()=>{if(!document.hidden){loadAvailabilityPreview(true);refreshActiveSearch();}});window.setInterval(()=>{if(!document.hidden){loadAvailabilityPreview(true);refreshActiveSearch();}},20000);
})();