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
const luggageLabel=s=>{const m=String(s).match(/^(\d+)(?:–(\d+))?/);return m?(m[2]?m[1]+'–'+m[2]:m[1])+(String(s).includes('medium')?' Medium Bags':' Bags'):/terbatas/i.test(s)?'Limited luggage':'Luggage space';};
const list=$('vehicleList'),tabs=$('categoryTabs');
let activeCategory='all',hasSearched=false,availabilityKnown=false,filtered=fleet.slice();
function render(){
const rows=filtered.filter(v=>activeCategory==='all'||v.category===activeCategory);
$('fleetCount').textContent=rows.length+' pilihan kendaraan';
if(!rows.length){list.innerHTML='<div class="bt-vehicle-empty"><i class="fa-solid fa-car-side"></i>Tidak ada kendaraan pada kategori ini untuk pilihan penumpang dan tanggal tersebut. Coba kategori atau jumlah penumpang lain.</div>';return;}
const categoryOrder=['regular','premium','luxury','minibus','bus'];
const categoryNames={regular:'Reguler',premium:'Premium',luxury:'Luxury',minibus:'Minivan',bus:'Bus'};
const badgeConfig=window.BT_FLEET_BADGE_CONFIG||{labels:{},vehicleLabels:{}};
const vehicleDisplayName=v=>v.name.toLowerCase().includes(v.make.toLowerCase())?v.name:(v.make==='Bus Pariwisata'?v.name:v.make+' '+v.name);
const availabilityPreviewDates=[];
let availabilityPreviewState='idle',availabilityPreviewPromise=null;
const cardMarkup=v=>{
 const discountedPrice=Number(v.discountPrice),hasDiscount=Number.isFinite(discountedPrice)&&discountedPrice>0&&discountedPrice<v.price;
 const discountPercent=hasDiscount?Math.round((v.price-discountedPrice)/v.price*100):0,currentPrice=hasDiscount?discountedPrice:v.price;
 const currentPriceMarkup='<strong><span class="bt-price-currency">Rp</span> <span class="bt-price-amount">'+new Intl.NumberFormat('id-ID').format(currentPrice)+'</span> <em>/ hari</em></strong>';
 const priceMarkup=hasDiscount?'<del>'+formatPrice(v.price)+'</del>'+currentPriceMarkup:'<small>Mulai dari</small>'+currentPriceMarkup;
 const desktopPriceMarkup=hasDiscount?'<del>'+formatPrice(v.price)+'</del>'+currentPriceMarkup:currentPriceMarkup;
 const labels=(badgeConfig.vehicleLabels[v.id]||[]).map(key=>({key,label:badgeConfig.labels[key]})).filter(item=>item.label&&item.label.text).map(item=>'<span class="bt-vehicle-ribbon bt-vehicle-ribbon--'+esc(item.key)+'">'+esc(item.label.text)+'</span>').join('');
 const detailUrl=v.id==='calya'?'./sewa-mobil-calya-bali.html':'./detail-mobil-bali.html?vehicle='+encodeURIComponent(v.id);
 const dateMarkup=availabilityPreviewState==='idle'||availabilityPreviewState==='loading'
  ?'<span class="bt-availability-loading">Memuat tanggal…</span>'
  :((v.dailyAvailability||[]).map(item=>{const status=item.available===true?'is-available':item.available===false?'is-unavailable':'is-unknown';const statusText=item.available===true?'Tersedia':item.available===false?'Tidak tersedia':'Belum diketahui';return '<span class="bt-availability-date '+status+'" title="'+esc(item.label+' · '+statusText)+'" aria-label="'+esc(item.label+' · '+statusText)+'">'+esc(item.label)+'</span>';}).join('')||'<span class="bt-availability-loading">Jadwal belum tersedia</span>');
 const mobilePriceMarkup=priceMarkup;
 return '<article class="bt-vehicle-card" data-detail-url="'+detailUrl+'" tabindex="0" role="link" aria-label="Buka detail '+esc(v.name)+'"><div class="bt-vehicle-photo bt-vehicle-photo-pending'+(v.image?'':' is-image-missing')+'">'+(hasDiscount?'<span class="bt-vehicle-discount">-'+discountPercent+'%</span>':'')+(v.image?'<img class="bt-vehicle-seo-image" src="'+esc(v.image)+'" alt="'+esc(vehicleDisplayName(v)+' untuk layanan sewa mobil di Bali')+'" width="640" height="360" loading="lazy" decoding="async">':'')+'</div><div class="bt-vehicle-copy'+(labels?' has-ribbon':'')+'">'+labels+'<div class="bt-vehicle-top"><div><h3 class="bt-vehicle-name">'+esc(v.name)+'</h3><span class="bt-vehicle-make">'+esc(v.year||'')+'</span></div>'+(hasSearched?'<span class="bt-vehicle-status '+(v.available?'':'is-unavailable')+'">'+(availabilityKnown?(v.available?'Tersedia':'Tidak tersedia'):'Perlu konfirmasi')+'</span>':'')+'</div><div class="bt-vehicle-specs-row"><div class="bt-vehicle-specs"><span class="bt-vehicle-spec"><i class="fa-solid fa-users"></i>'+v.seats+' Seats</span><span class="bt-vehicle-spec"><i class="fa-solid fa-suitcase"></i>'+luggageLabel(v.bags)+'</span></div><div class="bt-vehicle-price bt-vehicle-price-top">'+desktopPriceMarkup+'</div></div><div class="bt-vehicle-bottom"><div class="bt-vehicle-availability"><strong class="bt-availability-heading">Available</strong><div class="bt-availability-dates">'+dateMarkup+'</div></div><div class="bt-vehicle-price bt-vehicle-price-mobile">'+mobilePriceMarkup+'</div><div class="bt-vehicle-action"><a class="bt-vehicle-detail" href="'+detailUrl+'" aria-label="Lihat detail '+esc(v.name)+'">Lihat Detail</a></div></div></div></article>';
};
const groups=activeCategory==='all'?categoryOrder:categoryOrder.filter(key=>key===activeCategory);
list.innerHTML=groups.map(key=>{const groupRows=rows.filter(v=>v.category===key);if(!groupRows.length)return '';return '<section class="bt-fleet-category-group" aria-label="Kategori '+categoryNames[key]+'"><div class="bt-fleet-category-heading"><span>'+categoryNames[key]+'</span><i></i></div><div class="bt-vehicle-category-list">'+groupRows.map(cardMarkup).join('')+'</div></section>';}).join('')+'<div class="bt-fleet-list-end" aria-hidden="true"></div>';
list.querySelectorAll('.bt-vehicle-seo-image').forEach(img=>{const photo=img.closest('.bt-vehicle-photo');img.addEventListener('load',()=>photo.classList.remove('is-image-missing'),{once:true});img.addEventListener('error',()=>{photo.classList.add('is-image-missing');img.alt='';img.hidden=true;},{once:true});if(img.complete&&img.naturalWidth>0)photo.classList.remove('is-image-missing');else if(img.complete&&img.naturalWidth===0&&img.currentSrc){photo.classList.add('is-image-missing');img.alt='';img.hidden=true;}});
}
list.addEventListener('click',e=>{const card=e.target.closest('.bt-vehicle-card');if(!card||e.target.closest('a,button'))return;const url=card.dataset.detailUrl;if(url)window.location.href=url;});
list.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const card=e.target.closest('.bt-vehicle-card');if(!card||e.target.closest('a,button'))return;e.preventDefault();const url=card.dataset.detailUrl;if(url)window.location.href=url;});
function centerCategoryTab(button){if(!button||!window.matchMedia('(max-width:760px)').matches)return;const target=button.offsetLeft-(tabs.clientWidth-button.offsetWidth)/2;const max=Math.max(0,tabs.scrollWidth-tabs.clientWidth);tabs.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:'smooth'});}
tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;activeCategory=b.dataset.category;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x===b));centerCategoryTab(b);render();});
const pickup=$('pickupDate'),ret=$('returnDate'),todayDate=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10);};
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
async function loadAvailabilityPreview(){
 if(window.innerWidth<761||availabilityPreviewState!=='idle')return availabilityPreviewPromise;
 availabilityPreviewState='loading';render();
 const dates=Array.from({length:7},(_,index)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+index);return {iso:[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),label:new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short'}).format(d)};});
 availabilityPreviewPromise=Promise.allSettled(dates.map(async date=>{
  const q=new URLSearchParams({start_date:date.iso,end_date:date.iso});
  const response=await fetch(API_ORIGIN+'/fleet/availability?'+q.toString(),{headers:{Accept:'application/json'},cache:'no-store'});
  if(!response.ok)throw new Error('Availability '+response.status);
  const data=await response.json();
  return {date,map:new Map((data.items||[]).map(item=>[item.vehicle_code,!!item.available]))};
 })).then(results=>{
  availabilityPreviewDates.splice(0,availabilityPreviewDates.length);
  results.forEach((result,index)=>availabilityPreviewDates.push({date:dates[index].iso,label:dates[index].label,result:result.status==='fulfilled'?result.value.map:null}));
  fleet.forEach(vehicle=>{vehicle.dailyAvailability=availabilityPreviewDates.map(item=>({date:item.date,label:item.label,available:item.result?item.result.has(vehicle.id)?item.result.get(vehicle.id):null:null}));});
  availabilityPreviewState=results.some(result=>result.status==='fulfilled')?'ready':'error';
  render();
 }).catch(error=>{availabilityPreviewState='error';console.warn('Fleet daily availability preview could not be loaded.',error);render();});
 return availabilityPreviewPromise;
}
async function loadAvailability(startDate,endDate,passengers){
 const q=new URLSearchParams({start_date:startDate,end_date:endDate}),response=await fetch(API_ORIGIN+'/fleet/availability?'+q.toString(),{headers:{Accept:'application/json'},cache:'no-store'});
 if(!response.ok)throw new Error('Ketersediaan armada gagal dimuat ('+response.status+').');
 const data=await response.json(),map=new Map((data.items||[]).map(x=>[x.vehicle_code,!!x.available]));
 fleet.forEach(v=>{v.availabilityKnown=true;v.available=map.get(v.id)===true;});
 availabilityKnown=true;
 filtered=fleet.filter(v=>v.seats>=passengers&&v.available);
}
$('rentalSearchForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!pickup.value||!ret.value){alert('Silakan pilih tanggal penggunaan dan tanggal selesai.');return;}if(ret.value<=pickup.value){alert('Tanggal selesai harus setelah tanggal penggunaan.');return;}
 const guests=Number($('guestCount').value);hasSearched=true;availabilityKnown=false;
 $('fleetHeading').textContent='Rekomendasi Mobil untuk Perjalanan Anda';
 $('fleetDescription').textContent='Pilihan mobil untuk '+guests+' penumpang pada tanggal '+pickup.value+' hingga '+ret.value+'.';
 $('resultsNote').textContent='Memeriksa kalender ketersediaan mobil…';filtered=fleet.filter(v=>v.seats>=guests);render();
 try{await loadAvailability(pickup.value,ret.value,guests);$('resultsNote').textContent='Menampilkan '+filtered.length+' mobil yang tersedia untuk tanggal pilihan Anda.';}
 catch(error){availabilityKnown=false;$('resultsNote').textContent='Status tanggal belum dapat dipastikan. '+error.message+' Tim Bali Trans perlu mengonfirmasi ketersediaan.';filtered=fleet.filter(v=>v.seats>=guests);}
 activeCategory='all';tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x.dataset.category==='all'));render();$('fleet').scrollIntoView({behavior:'smooth',block:'start'});
});
render();syncCanonicalRates();loadAvailabilityPreview();window.addEventListener('resize',()=>{if(window.innerWidth>=761&&availabilityPreviewState==='idle')loadAvailabilityPreview();},{passive:true});
})();