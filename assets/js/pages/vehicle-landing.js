(function(){
'use strict';
const params=new URLSearchParams(location.search),id=params.get('vehicle')||'calya';
const cars={
calya:{name:'Toyota Calya',category:'REGULER',intro:'Sewa Toyota Calya di Bali, tersedia lepas kunci atau dengan sopir Muslim untuk perjalanan yang lebih praktis.',heading:'Rental Toyota Calya di Bali untuk Perjalanan Praktis',description:'Toyota Calya merupakan MPV kompak untuk perjalanan bersama keluarga atau teman di Bali. Bali Trans menyediakan pilihan lepas kunci selama 24 jam atau layanan dengan sopir Muslim hingga 12 jam. Pilih layanan berdasarkan rencana perjalanan, jumlah penumpang, dan barang bawaan; ketersediaan unit dikonfirmasi sebelum pemesanan.',photo:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/2022_Toyota_Calya_1.2_G_%28facelift%29.jpg/960px-2022_Toyota_Calya_1.2_G_%28facelift%29.jpg'},
avanza:{name:'Toyota Avanza',category:'REGULER',intro:'MPV keluarga untuk menjelajahi Bali bersama keluarga atau teman, dengan layanan sopir profesional.',heading:'Toyota Avanza untuk perjalanan keluarga di Bali',description:'Toyota Avanza menjadi pilihan MPV keluarga untuk perjalanan wisata dan mobilitas antardestinasi di Bali. Ruang kabin dan konfigurasi tempat duduknya dapat mendukung perjalanan bersama keluarga maupun teman. Untuk menjaga kenyamanan, sesuaikan jumlah penumpang dengan barang bawaan yang dibawa. Sampaikan titik penjemputan, rencana tujuan, serta durasi perjalanan agar tim Bali Trans dapat membantu menyiapkan layanan yang sesuai. Ketersediaan kendaraan dan detail perjalanan akan dikonfirmasi sebelum pemesanan diselesaikan.',photo:'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85'},
ertiga:{name:'Suzuki Ertiga',category:'REGULER',intro:'MPV keluarga untuk perjalanan harian dan kunjungan destinasi di Bali bersama sopir.',heading:'Suzuki Ertiga untuk perjalanan nyaman di Bali',description:'Suzuki Ertiga merupakan pilihan MPV untuk perjalanan keluarga dan kunjungan ke berbagai destinasi di Bali. Kendaraan ini dapat dipertimbangkan untuk kebutuhan mobilitas harian, wisata, maupun perjalanan antarlokasi. Pastikan jumlah penumpang dan barang bawaan sesuai dengan konfigurasi unit yang tersedia. Dengan menyampaikan rencana perjalanan sejak awal, tim Bali Trans dapat membantu memeriksa kecocokan kendaraan, jadwal, dan kebutuhan penjemputan Anda.',photo:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85'},
rush:{name:'Toyota Rush',category:'REGULER',intro:'SUV keluarga untuk perjalanan pribadi dan menjelajahi berbagai area di Bali bersama sopir.',heading:'Toyota Rush untuk menjelajahi Bali',description:'Toyota Rush merupakan pilihan SUV keluarga untuk perjalanan pribadi dan kunjungan ke berbagai area di Bali. Posisi berkendara yang lebih tinggi menjadi salah satu karakter kendaraan jenis SUV. Sebelum menentukan pilihan, pertimbangkan jumlah penumpang, barang bawaan, serta rute perjalanan yang direncanakan. Tim Bali Trans dapat membantu mengonfirmasi ketersediaan unit dan detail layanan sesuai tanggal perjalanan Anda.',photo:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85'}
};
const car=cars[id]||cars.calya;

// FAQ: keep the viewport equal to five collapsed question rows and allow the rest to scroll.
const faqScroll=document.getElementById('vFaqScroll');
if(faqScroll){
 const faqItems=Array.from(faqScroll.querySelectorAll('details'));
 const sizeFaqViewport=()=>{
  const firstFive=faqItems.slice(0,5);
  const height=firstFive.reduce((sum,item)=>sum+item.querySelector('summary').getBoundingClientRect().height+1,0);
  faqScroll.style.setProperty('--bt-faq-viewport-height',Math.ceil(height)+'px');
 };
 faqItems.forEach(item=>item.addEventListener('toggle',()=>{
  if(item.open)faqItems.forEach(other=>{if(other!==item)other.open=false;});
 }));
 sizeFaqViewport();
 window.addEventListener('resize',sizeFaqViewport,{passive:true});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(sizeFaqViewport);
}

document.title=id==='calya'?'Sewa Mobil Calya Bali – Lepas Kunci & Sopir Muslim | Bali Trans':'Sewa '+car.name+' di Bali | Bali Trans';
const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=id==='calya'?'Sewa mobil Calya Bali mulai Rp250.000/24 jam. Pilih lepas kunci atau dengan sopir Muslim Rp350.000/12 jam, termasuk BBM, parkir, dan tol.':'Sewa '+car.name+' di Bali bersama Bali Trans. Lihat informasi kendaraan, pilih tanggal perjalanan, dan kirim permintaan pemesanan.';
const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle&&id==='calya')ogTitle.content=document.title;
const ogDesc=document.querySelector('meta[property="og:description"]');if(ogDesc&&id==='calya')ogDesc.content='Rental mobil Calya Bali tersedia lepas kunci atau dengan sopir Muslim. Harga mulai Rp250.000/24 jam; paket sopir Rp350.000/12 jam termasuk BBM, parkir, dan tol.';
const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href='https://baguskristiansianturi.github.io/bali-trans/'+(id==='calya'?'sewa-mobil-calya-bali.html':'detail-mobil-bali.html?vehicle='+encodeURIComponent(id));
const put=(key,value)=>{const el=document.getElementById(key);if(el)el.textContent=value;};
put('vHeroTitle',id==='calya'?'Sewa Mobil Calya Bali':'Sewa '+car.name+' di Bali');put('vHeroIntro',car.intro);put('vSubheading',car.heading);put('vLongDescription',car.description);
const front=document.getElementById('vPhotoFront');front.src=car.photo;front.alt='Tampilan kendaraan '+car.name;
const book=document.getElementById('vBookingLink');
book.href='#vAvailabilityForm';
book.addEventListener('click',e=>{
 e.preventDefault();
 const target=document.getElementById('vAvailabilityForm');
 if(target)target.scrollIntoView({behavior:'smooth',block:'center'});
});
const whatsappLink=document.querySelector('[data-whatsapp-link]');
if(whatsappLink){
 const whatsappNumber=window.BALI_TRANS_WHATSAPP_NUMBER||'628218187917';
 const whatsappMessage='Hi Bali Trans! I’d like to ask if the '+car.name+' is available for rent from ____ to ____. Thank you!';
 whatsappLink.href='https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(whatsappMessage);
 whatsappLink.target='_blank';
 whatsappLink.rel='noopener noreferrer';
}
const startInput=document.getElementById('vStartDate'),startTimeInput=document.getElementById('vStartTime'),endInput=document.getElementById('vEndDate'),endTimeInput=document.getElementById('vEndTime'),driverInput=document.getElementById('vDriverOption'),availabilityForm=document.getElementById('vAvailabilityForm');
const driverIcon=document.getElementById('vDriverIcon');
driverInput.addEventListener('change',()=>{driverIcon.className=driverInput.value==='without_driver'?'fa-solid fa-key':'fa-solid fa-user-tie';});
const localDateString=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const tomorrowDate=()=>{const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()+1);return localDateString(date);};
const tomorrow=tomorrowDate();
startInput.min=tomorrow;
startInput.value=tomorrow;
endInput.min=tomorrow;
const endDatePlaceholder=document.getElementById('vEndDatePlaceholder');
const syncEndDatePlaceholder=()=>{if(endDatePlaceholder)endDatePlaceholder.hidden=Boolean(endInput.value);};
syncEndDatePlaceholder();
endInput.addEventListener('input',syncEndDatePlaceholder);
endInput.addEventListener('change',syncEndDatePlaceholder);
startInput.addEventListener('change',()=>{
 const earliestEnd=startInput.value||tomorrow;
 endInput.min=earliestEnd;
 if(endInput.value&&endInput.value<earliestEnd)endInput.value='';
 syncEndDatePlaceholder();
 endTimeInput.setCustomValidity('');
});
endInput.addEventListener('change',()=>{endTimeInput.setCustomValidity('');});

availabilityForm.addEventListener('submit',e=>{e.preventDefault();if(!startInput.value||!startTimeInput.value||!endInput.value||!endTimeInput.value||!driverInput.value)return;
const startDateTime=startInput.value+'T'+startTimeInput.value,endDateTime=endInput.value+'T'+endTimeInput.value;
if(endDateTime<=startDateTime){endTimeInput.setCustomValidity('Tanggal dan jam selesai harus setelah waktu mulai.');endTimeInput.reportValidity();return;}
const params=new URLSearchParams({vehicle:id,start:startInput.value,start_time:startTimeInput.value,end:endInput.value,return_time:endTimeInput.value,driver_option:driverInput.value});
book.href='./car-rental-booking.html?'+params.toString();
book.scrollIntoView({behavior:'smooth',block:'center'});
});
})();