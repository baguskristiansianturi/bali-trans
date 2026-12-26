(function(){
'use strict';
const params=new URLSearchParams(location.search),id=params.get('vehicle')||'calya';
const API_ORIGIN='https://bali-trans-api-production.up.railway.app',CMS_ORIGIN='https://bali-trans-api-production.up.railway.app',PREVIEW_MODE=params.get('cms-preview')==='1';
const $=key=>document.getElementById(key);
const defaults={
 calya:{name:'Toyota Calya',category:'Reguler',capacity:6,luggage:'3 medium',summary:'Mobil ringkas untuk perjalanan praktis bersama keluarga kecil.',description:'Toyota Calya merupakan pilihan kendaraan ringkas untuk perjalanan harian dan kebutuhan wisata keluarga kecil di Bali.',photo:'./assets/images/toyota-calya.webp'},
 avanza:{name:'Toyota Avanza',category:'Reguler',capacity:6,luggage:'3 medium',summary:'Pilihan serbaguna untuk perjalanan keluarga dan aktivitas di Bali.',description:'MPV serbaguna untuk perjalanan keluarga, penjemputan, dan aktivitas wisata di Bali.'},
 ertiga:{name:'Suzuki Ertiga',category:'Reguler',capacity:6,luggage:'3 medium',summary:'MPV keluarga untuk perjalanan harian dan kebutuhan wisata.',description:'Pilihan MPV untuk perjalanan keluarga dan aktivitas wisata dengan rute yang fleksibel.'},
 rush:{name:'Toyota Rush',category:'Reguler',capacity:6,luggage:'3 medium',summary:'SUV keluarga untuk perjalanan pribadi dan menjelajahi Bali.',description:'SUV untuk perjalanan keluarga dan wisata di Bali. Sesuaikan kapasitas penumpang dengan barang bawaan.'},
 xpander:{name:'Mitsubishi Xpander',category:'Premium',capacity:7,luggage:'3 medium',summary:'MPV modern untuk perjalanan keluarga dan rombongan kecil.',description:'MPV untuk perjalanan keluarga dan rombongan kecil yang membutuhkan ruang kabin lebih lega.'},
 reborn:{name:'Innova Reborn',category:'Premium',capacity:7,luggage:'3 medium',summary:'MPV untuk perjalanan keluarga dengan ruang lebih lega.',description:'Pilihan MPV untuk perjalanan wisata keluarga, penjemputan, dan perjalanan privat di Bali.'},
 zenix:{name:'Innova Zenix',category:'Premium',capacity:7,luggage:'3 medium',summary:'MPV modern untuk perjalanan wisata keluarga.',description:'MPV untuk perjalanan privat dan wisata keluarga di Bali.'},
 fortuner:{name:'Toyota Fortuner',category:'Premium',capacity:7,luggage:'3 medium',summary:'SUV premium untuk perjalanan pribadi dan keluarga.',description:'SUV untuk perjalanan privat dan wisata dengan kapasitas hingga tujuh penumpang.'},
 denza:{name:'Denza',category:'Luxury',capacity:6,luggage:'3 medium',summary:'Pilihan kendaraan luxury untuk perjalanan privat.',description:'Kendaraan kategori luxury untuk perjalanan pribadi dan kebutuhan transportasi eksklusif.'},
 alphard:{name:'Toyota Alphard',category:'Luxury',capacity:6,luggage:'3 medium',summary:'MPV luxury untuk perjalanan keluarga dan tamu khusus.',description:'MPV luxury untuk perjalanan privat, keluarga, dan penjemputan tamu.'},
 'lexus-lm':{name:'Lexus LM 500',category:'Luxury',capacity:6,luggage:'3 medium',summary:'MPV luxury untuk perjalanan privat.',description:'Pilihan MPV luxury untuk perjalanan pribadi dan kebutuhan transportasi eksklusif.'},
 'hiace-premio':{name:'Hiace Premio',category:'Minivan',capacity:11,luggage:'10–12 tas/koper kabin',summary:'Minibus untuk perjalanan rombongan dan keluarga besar.',description:'Kendaraan minibus untuk perjalanan rombongan dengan kapasitas hingga sebelas penumpang.'},
 'hiace-commuter':{name:'Hiace Commuter',category:'Minivan',capacity:14,luggage:'Bagasi terbatas sesuai kursi',summary:'Minibus untuk perjalanan rombongan.',description:'Kendaraan minibus untuk perjalanan rombongan dan kebutuhan wisata bersama di Bali.'},
 'long-elf':{name:'Isuzu Long Elf',category:'Minivan',capacity:19,luggage:'Bagasi luas untuk rombongan',summary:'Minibus untuk rombongan wisata.',description:'Kendaraan untuk perjalanan rombongan wisata dengan kapasitas hingga sembilan belas penumpang.'},
 'bus-25':{name:'Bus 25 Seat',category:'Bus',capacity:25,luggage:'Kompartemen bagasi',summary:'Bus pariwisata untuk rombongan.',description:'Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas dua puluh lima penumpang.'},
 'bus-30':{name:'Bus 30 Seat',category:'Bus',capacity:30,luggage:'Kompartemen bagasi',summary:'Bus pariwisata untuk rombongan.',description:'Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas tiga puluh penumpang.'},
 'bus-35':{name:'Bus 35 Seat',category:'Bus',capacity:35,luggage:'Kompartemen bagasi',summary:'Bus pariwisata untuk rombongan.',description:'Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas tiga puluh lima penumpang.'},
 'bus-40':{name:'Bus 40 Seat',category:'Bus',capacity:40,luggage:'Bagasi bawah bus',summary:'Bus pariwisata untuk rombongan besar.',description:'Pilihan bus pariwisata untuk perjalanan rombongan besar dengan kapasitas empat puluh penumpang.'}
};
const car=defaults[id]||defaults.calya;
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const money=value=>'Rp'+new Intl.NumberFormat('id-ID',{maximumFractionDigits:0}).format(Number(value||0));
const setText=(key,value)=>{const node=$(key);if(node)node.textContent=value};
function addPreviewBanner(){
 let robots=document.querySelector('meta[name="robots"]');if(!robots){robots=document.createElement('meta');robots.name='robots';document.head.appendChild(robots)}
 robots.content='noindex,nofollow';
 const banner=document.createElement('div');banner.setAttribute('role','status');banner.textContent='PREVIEW DRAFT · Tampilan pratinjau CMS — belum dipublikasikan';
 banner.style.cssText='position:sticky;top:0;z-index:9999;padding:10px 16px;background:#102d4d;color:#fff;text-align:center;font:600 12px/1.4 Inter,Arial,sans-serif';
 document.body.prepend(banner);
}
function applyProduct(product,preview=false){
 let content={};try{content=typeof product.content==='string'?JSON.parse(product.content):(product.content||{})}catch{}
 const name=product.name||car.name,summary=product.summary||car.summary,description=content.description||car.description||summary;
 const capacity=Number(content.passenger_capacity||car.capacity),luggage=content.luggage||car.luggage,category=({reguler:'Reguler',regular:'Reguler',premium:'Premium',luxury:'Luxury',minivan:'Minivan',bus:'Bus'})[content.category_slug]||car.category;
 const title=product.seo?.meta_title||('Sewa '+name+' di Bali | Bali Trans'),metaDescription=product.seo?.meta_description||summary;
 document.title=title;
 const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=metaDescription;
 const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.content=title;
 const twitterTitle=document.querySelector('meta[name="twitter:title"]');if(twitterTitle)twitterTitle.content=title;
 const ogDesc=document.querySelector('meta[property="og:description"]');if(ogDesc)ogDesc.content=metaDescription;
 const twitterDesc=document.querySelector('meta[name="twitter:description"]');if(twitterDesc)twitterDesc.content=metaDescription;
 const canonical=document.querySelector('link[rel="canonical"]');
 if(canonical){const path=id==='calya'&&location.pathname.endsWith('sewa-mobil-calya-bali.html')?'sewa-mobil-calya-bali.html':'detail-mobil-bali.html?vehicle='+encodeURIComponent(id);canonical.href='https://baguskristiansianturi.github.io/bali-trans/'+path}
 const ogURL=document.querySelector('meta[property="og:url"]');if(ogURL)ogURL.content=canonical?.href||location.href;
 setText('vHeroTitle','Sewa Mobil '+name+' Bali');setText('vHeroIntro',summary);
 setText('vSubheading',content.detail_heading||('Sewa '+name+' di Bali untuk perjalanan Anda'));setText('vLongDescription',description);
 const eyebrow=document.querySelector('.bt-rental-hero-copy .bt-rental-eyebrow');if(eyebrow)eyebrow.textContent='SEWA MOBIL '+name.toUpperCase()+' BALI';
 const facts=document.querySelector('.bt-v-quickfacts');if(facts)facts.innerHTML='<span><i class="fa-solid fa-car-side" aria-hidden="true"></i><b>'+escapeHTML(category)+'</b></span><span><i class="fa-solid fa-users" aria-hidden="true"></i><b>'+escapeHTML(capacity)+' Penumpang</b></span><span><i class="fa-solid fa-suitcase" aria-hidden="true"></i><b>'+escapeHTML(luggage)+'</b></span>';
 const galleryTitle=document.querySelector('.bt-v-gallery-copy h2');if(galleryTitle)galleryTitle.textContent=name+' untuk Perjalanan di Bali';
 const galleryCopy=document.querySelector('.bt-v-gallery-copy p');if(galleryCopy)galleryCopy.textContent='Informasi kendaraan dan kapasitas untuk membantu Anda memilih layanan sewa.';
 const image=$('vPhotoFront'),placeholder=$('vPhotoPlaceholder'),imageURL=content.image_url||car.photo||'';
 if(imageURL&&image){image.src=imageURL;image.alt='Tampilan kendaraan '+name;image.hidden=false;if(placeholder)placeholder.hidden=true}
 else if(image){image.removeAttribute('src');image.hidden=true;if(placeholder)placeholder.hidden=false}
 setText('vRateTitle','Harga sewa '+name+' Bali');
 const rateList=$('vRateList'),rates=(product.rates||[]).filter(rate=>Number(rate.amount)>0);rateList?.closest('.bt-rental-rate-section')?.setAttribute('aria-label','Harga dan fasilitas sewa '+name);
 if(rateList){
  rateList.innerHTML=rates.length?rates.map(rate=>{
   const amount=Number(rate.amount),compare=Number(rate.compare_at_amount||0),unit=rate.rate_unit==='per_day'?'per hari':rate.rate_unit==='per_person'?'per orang':rate.rate_unit==='per_vehicle'?'per kendaraan':'per paket';
   const serviceMode=rate.service_mode||(product.commercial_group==='rental_self_drive'?'without_driver':'with_driver');
   const service=serviceMode==='without_driver'?'Tanpa Sopir (Lepas Kunci)':'Dengan Sopir';
   const duration=serviceMode==='without_driver'?'Durasi 24 jam':'Durasi layanan hingga 12 jam';
   return '<div class="bt-rental-rate-option"><strong>'+service+'</strong><span class="bt-rental-rate-duration">'+duration+'</span><div class="bt-rental-rate-price">'+(compare>amount?'<del>'+money(compare)+'</del> ':'')+'<b>'+money(amount)+'</b></div><span class="bt-rental-rate-period">'+unit+'</span></div>';
  }).join(''):'<div class="bt-rental-rate-option"><strong>Harga belum tersedia</strong><span class="bt-rental-rate-duration">Hubungi Bali Trans untuk informasi tarif</span><b>—</b><span class="bt-rental-rate-period">Harga dikonfirmasi</span></div>';
 }
 const schema=document.getElementById('vehicleProductSchema')||document.createElement('script');schema.id='vehicleProductSchema';schema.type='application/ld+json';
 const offer=rates[0]?{ '@type':'Offer',price:Number(rates[0].amount),priceCurrency:rates[0].currency||'IDR',availability:'https://schema.org/InStock'}:undefined;
 schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name,description,image:imageURL?[new URL(imageURL,location.href).href]:undefined,brand:{'@type':'Brand',name:car.name.split(' ')[0]},offers:offer});
 if(!schema.parentNode)document.head.appendChild(schema);
 const selfDriveOption=$('vDriverOption')?.querySelector('option[value="without_driver"]');if(selfDriveOption){selfDriveOption.disabled=!product.self_drive_available&&product.commercial_group!=='rental_self_drive';if(selfDriveOption.disabled&&$('vDriverOption').value==='without_driver')$('vDriverOption').value=''}
 document.documentElement.dataset.cmsVehicle=preview?'preview':'published';
 if(preview){const form=$('vAvailabilityForm');if(form){form.querySelectorAll('input,select,button').forEach(el=>el.disabled=true)}}
}
async function loadPublished(){
 try{
  const [driverResponse,selfResponse]=await Promise.all([
   fetch(API_ORIGIN+'/api/v1/catalog/products?commercial_group=rental_with_driver&limit=100',{headers:{Accept:'application/json'},cache:'no-store'}),
   fetch(API_ORIGIN+'/api/v1/catalog/products?commercial_group=rental_self_drive&limit=100',{headers:{Accept:'application/json'},cache:'no-store'})
  ]);
  if(!driverResponse.ok||!selfResponse.ok)throw new Error('Katalog kendaraan gagal dimuat.');
  const [driverData,selfData]=await Promise.all([driverResponse.json(),selfResponse.json()]);
  const findVehicle=items=>items.find(product=>{let data={};try{data=typeof product.content==='string'?JSON.parse(product.content):(product.content||{})}catch{}return data.vehicle_code===id});
  const driver=findVehicle(driverData.items||[]),selfDrive=findVehicle(selfData.items||[]),primary=driver||selfDrive;
  if(!primary)throw new Error('Detail kendaraan tidak ditemukan.');
  const rates=[...(driver?.rates||[]).map(rate=>({...rate,service_mode:'with_driver'})),...(selfDrive?.rates||[]).map(rate=>({...rate,service_mode:'without_driver'}))];
  applyProduct({...primary,rates,self_drive_available:!!selfDrive},false);
 }catch(error){console.warn('Gagal memuat detail kendaraan dari CMS.',error);setText('vHeroIntro','Informasi kendaraan sedang tidak dapat dimuat. Silakan coba kembali.')}
}
if(PREVIEW_MODE){
 addPreviewBanner();
 window.addEventListener('message',event=>{if(event.origin!==CMS_ORIGIN||event.source!==window.opener||event.data?.type!=='BALI_TRANS_CMS_PREVIEW'||!event.data.product)return;applyProduct(event.data.product,true)});
 if(window.opener)window.opener.postMessage({type:'BALI_TRANS_PREVIEW_READY'},CMS_ORIGIN);
}else loadPublished();

// FAQ accordion: retain the compact, single-open behaviour on the public detail page.
const faqScroll=$('vFaqScroll');
if(faqScroll){const faqItems=Array.from(faqScroll.querySelectorAll('details'));const size=()=>{const first=faqItems.slice(0,5),height=first.reduce((sum,item)=>sum+item.querySelector('summary').getBoundingClientRect().height+1,0);faqScroll.style.setProperty('--bt-faq-viewport-height',Math.ceil(height)+'px')};faqItems.forEach(item=>item.addEventListener('toggle',()=>{if(item.open)faqItems.forEach(other=>{if(other!==item)other.open=false})}));size();window.addEventListener('resize',size,{passive:true});if(document.fonts?.ready)document.fonts.ready.then(size)}

// Booking date and time interaction remains the same for every vehicle detail.
const book=$('vBookingLink');if(book){book.href='#vAvailabilityForm';book.addEventListener('click',event=>{event.preventDefault();$('vAvailabilityForm')?.scrollIntoView({behavior:'smooth',block:'center'})})}
const whatsappLink=document.querySelector('[data-whatsapp-link]');
if(whatsappLink){const number=window.BALI_TRANS_WHATSAPP_NUMBER||'628218187917';whatsappLink.href='https://wa.me/'+number+'?text='+encodeURIComponent('Halo Bali Trans, saya ingin menanyakan ketersediaan '+car.name+' untuk tanggal perjalanan saya.');whatsappLink.target='_blank';whatsappLink.rel='noopener noreferrer'}
const startInput=$('vStartDate'),startTimeInput=$('vStartTime'),endInput=$('vEndDate'),endTimeInput=$('vEndTime'),driverInput=$('vDriverOption'),availabilityForm=$('vAvailabilityForm'),driverIcon=$('vDriverIcon');
if(driverInput&&driverIcon)driverInput.addEventListener('change',()=>{driverIcon.className=driverInput.value==='without_driver'?'fa-solid fa-key':'fa-solid fa-user-tie'});
const localDateString=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const tomorrowDate=()=>{const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()+1);return localDateString(date)};
if(startInput&&startTimeInput&&endInput&&endTimeInput&&driverInput&&availabilityForm){
 const tomorrow=tomorrowDate();startInput.min=tomorrow;startInput.value=tomorrow;endInput.min=tomorrow;
 const placeholder=$('vEndDatePlaceholder'),syncPlaceholder=()=>{if(placeholder)placeholder.hidden=Boolean(endInput.value)};
 syncPlaceholder();endInput.addEventListener('input',syncPlaceholder);endInput.addEventListener('change',syncPlaceholder);
 startInput.addEventListener('change',()=>{const min=startInput.value||tomorrow;endInput.min=min;if(endInput.value&&endInput.value<min)endInput.value='';syncPlaceholder();endTimeInput.setCustomValidity('')});
 endInput.addEventListener('change',()=>endTimeInput.setCustomValidity(''));
 availabilityForm.addEventListener('submit',event=>{event.preventDefault();if(!startInput.value||!startTimeInput.value||!endInput.value||!endTimeInput.value||!driverInput.value)return;const start=startInput.value+'T'+startTimeInput.value,end=endInput.value+'T'+endTimeInput.value;if(end<=start){endTimeInput.setCustomValidity('Tanggal dan jam selesai harus setelah waktu mulai.');endTimeInput.reportValidity();return}const query=new URLSearchParams({vehicle:id,start:startInput.value,start_time:startTimeInput.value,end:endInput.value,return_time:endTimeInput.value,driver_option:driverInput.value});book.href='./car-rental-booking.html?'+query.toString();book.scrollIntoView({behavior:'smooth',block:'center'})});
}
})();