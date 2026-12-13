(function(){
'use strict';
const params=new URLSearchParams(location.search),id=params.get('vehicle')||'calya';
const cars={
calya:{name:'Toyota Calya',category:'REGULER',intro:'Pilihan mobil kompak untuk perjalanan pribadi dan keluarga kecil. Jelajahi Bali dengan nyaman bersama sopir profesional.',heading:'Toyota Calya untuk perjalanan praktis di Bali',description:'Toyota Calya merupakan pilihan mobil kompak untuk menjelajahi Bali bersama keluarga kecil atau teman. Dimensinya yang ringkas membantu perjalanan melewati area perkotaan dan destinasi populer. Kabin dirancang untuk kebutuhan mobilitas harian, mulai dari perjalanan makan, berbelanja, hingga mengunjungi tempat wisata. Sebelum memesan, sesuaikan jumlah penumpang dan barang bawaan agar perjalanan tetap nyaman. Sampaikan rencana perjalanan kepada tim kami untuk membantu memastikan pilihan kendaraan dan pengaturan layanan sesuai kebutuhan Anda.',photo:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85'},
avanza:{name:'Toyota Avanza',category:'REGULER',intro:'MPV keluarga untuk menjelajahi Bali bersama keluarga atau teman, dengan layanan sopir profesional.',heading:'Toyota Avanza untuk perjalanan keluarga di Bali',description:'Toyota Avanza menjadi pilihan MPV keluarga untuk perjalanan wisata dan mobilitas antardestinasi di Bali. Ruang kabin dan konfigurasi tempat duduknya dapat mendukung perjalanan bersama keluarga maupun teman. Untuk menjaga kenyamanan, sesuaikan jumlah penumpang dengan barang bawaan yang dibawa. Sampaikan titik penjemputan, rencana tujuan, serta durasi perjalanan agar tim Bali Trans dapat membantu menyiapkan layanan yang sesuai. Ketersediaan kendaraan dan detail perjalanan akan dikonfirmasi sebelum pemesanan diselesaikan.',photo:'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85'},
ertiga:{name:'Suzuki Ertiga',category:'REGULER',intro:'MPV keluarga untuk perjalanan harian dan kunjungan destinasi di Bali bersama sopir.',heading:'Suzuki Ertiga untuk perjalanan nyaman di Bali',description:'Suzuki Ertiga merupakan pilihan MPV untuk perjalanan keluarga dan kunjungan ke berbagai destinasi di Bali. Kendaraan ini dapat dipertimbangkan untuk kebutuhan mobilitas harian, wisata, maupun perjalanan antarlokasi. Pastikan jumlah penumpang dan barang bawaan sesuai dengan konfigurasi unit yang tersedia. Dengan menyampaikan rencana perjalanan sejak awal, tim Bali Trans dapat membantu memeriksa kecocokan kendaraan, jadwal, dan kebutuhan penjemputan Anda.',photo:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85'},
rush:{name:'Toyota Rush',category:'REGULER',intro:'SUV keluarga untuk perjalanan pribadi dan menjelajahi berbagai area di Bali bersama sopir.',heading:'Toyota Rush untuk menjelajahi Bali',description:'Toyota Rush merupakan pilihan SUV keluarga untuk perjalanan pribadi dan kunjungan ke berbagai area di Bali. Posisi berkendara yang lebih tinggi menjadi salah satu karakter kendaraan jenis SUV. Sebelum menentukan pilihan, pertimbangkan jumlah penumpang, barang bawaan, serta rute perjalanan yang direncanakan. Tim Bali Trans dapat membantu mengonfirmasi ketersediaan unit dan detail layanan sesuai tanggal perjalanan Anda.',photo:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85'}
};
const car=cars[id]||cars.calya;
document.title='Sewa '+car.name+' di Bali | Bali Trans';
const meta=document.querySelector('meta[name="description"]');if(meta)meta.content='Sewa '+car.name+' di Bali bersama Bali Trans. Lihat informasi kendaraan, pilih tanggal perjalanan, dan kirim permintaan pemesanan.';
const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href='https://baguskristiansianturi.github.io/bali-trans/'+(id==='calya'?'sewa-mobil-calya-bali.html':'detail-mobil-bali.html?vehicle='+encodeURIComponent(id));
const put=(key,value)=>{const el=document.getElementById(key);if(el)el.textContent=value;};
put('vHeroTitle','Sewa '+car.name+' di Bali');put('vHeroIntro',car.intro);put('vSubheading',car.heading);put('vLongDescription',car.description);
const front=document.getElementById('vPhotoFront');front.src=car.photo;front.alt='Tampilan kendaraan '+car.name;
const book=document.getElementById('vBookingLink');book.href='./car-rental-booking.html?vehicle='+encodeURIComponent(id);
const related=[['avanza','Toyota Avanza','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80'],['ertiga','Suzuki Ertiga','https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=80'],['rush','Toyota Rush','https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80'],['calya','Toyota Calya','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80']];
document.getElementById('vRelated').innerHTML=related.filter(x=>x[0]!==id).map(x=>'<a href="'+(x[0]==='calya'?'./sewa-mobil-calya-bali.html':'./detail-mobil-bali.html?vehicle='+x[0])+'"><img src="'+x[2]+'" alt="'+x[1]+'"><span><small>REGULER</small><b>'+x[1]+'</b><em>Lihat detail <i class="fa-solid fa-arrow-right"></i></em></span></a>').join('');
const startInput=document.getElementById('vStartDate'),startTimeInput=document.getElementById('vStartTime'),endInput=document.getElementById('vEndDate'),endTimeInput=document.getElementById('vEndTime'),driverInput=document.getElementById('vDriverOption'),availabilityForm=document.getElementById('vAvailabilityForm');
const driverIcon=document.getElementById('vDriverIcon');
driverInput.addEventListener('change',()=>{driverIcon.className=driverInput.value==='without_driver'?'fa-solid fa-key':'fa-solid fa-user-tie';});
const todayDate=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10);};
const today=todayDate();
startInput.min=today;endInput.min=today;
[startInput,endInput].forEach(input=>input.addEventListener('blur',()=>{if(!input.value)input.type='text';}));
startInput.addEventListener('change',()=>{startTimeInput.disabled=!startInput.value;if(!startInput.value)startTimeInput.value='';endInput.min=startInput.value||today;if(endInput.value&&endInput.value<startInput.value){endInput.value='';endTimeInput.value='';endTimeInput.disabled=true;}renderCalendar();});
endInput.addEventListener('change',()=>{endTimeInput.disabled=!endInput.value;if(!endInput.value)endTimeInput.value='';endTimeInput.setCustomValidity('');renderCalendar();});

const calendarMonths=document.getElementById('vCalendarMonths');
const calendarPrev=document.getElementById('vCalendarPrev'),calendarNext=document.getElementById('vCalendarNext');
const monthNames=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const weekdays=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
let calendarBase=new Date(new Date().getFullYear(),new Date().getMonth(),1);
const dateKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const monthKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
const parseDate=s=>{if(!s)return null;const p=s.split('-').map(Number);return p.length===3?new Date(p[0],p[1]-1,p[2]):null;};
const isUnavailable=d=>[0,6].includes(d.getDay())&&[2,3].includes(Math.floor(d.getDate()/7));
function renderCalendar(){
 const chosenStart=parseDate(startInput.value),chosenEnd=parseDate(endInput.value);
 if(chosenStart){const offset=(chosenStart.getFullYear()-calendarBase.getFullYear())*12+chosenStart.getMonth()-calendarBase.getMonth();if(offset<0||offset>2)calendarBase=new Date(chosenStart.getFullYear(),chosenStart.getMonth(),1);}
 let count=3;
 if(chosenStart&&chosenEnd){const diff=(chosenEnd.getFullYear()-chosenStart.getFullYear())*12+chosenEnd.getMonth()-chosenStart.getMonth();count=Math.max(3,Math.min(6,diff+1));}
 const months=Array.from({length:count},(_,i)=>new Date(calendarBase.getFullYear(),calendarBase.getMonth()+i,1));
 calendarMonths.innerHTML=months.map(month=>{
  const first=new Date(month.getFullYear(),month.getMonth(),1),days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  let cells=weekdays.map(w=>'<span class="bt-v-calendar-weekday">'+w+'</span>').join('');
  for(let blank=0;blank<first.getDay();blank++)cells+='<span aria-hidden="true"></span>';
  for(let day=1;day<=days;day++){
   const d=new Date(month.getFullYear(),month.getMonth(),day),key=dateKey(d),past=key<today,busy=isUnavailable(d),inRange=chosenStart&&chosenEnd&&d>=chosenStart&&d<=chosenEnd;
   const selectedStart=chosenStart&&key===dateKey(chosenStart),selectedEnd=chosenEnd&&key===dateKey(chosenEnd);
   const cls=['bt-v-calendar-day',past?'is-past':busy?'is-unavailable':'is-available',inRange?'is-range':'',selectedStart?'is-range-start':'',selectedEnd?'is-range-end':'',key===today?'is-today':''].filter(Boolean).join(' ');
   cells+='<button type="button" class="'+cls+'" data-calendar-date="'+key+'" '+(past||busy?'disabled':'')+' aria-label="'+day+' '+monthNames[month.getMonth()]+'">'+day+'</button>';
  }
  return '<section class="bt-v-calendar-month" data-calendar-month="'+monthKey(month)+'"><strong class="bt-v-calendar-month-title">'+monthNames[month.getMonth()]+' '+month.getFullYear()+'</strong><div class="bt-v-calendar-grid">'+cells+'</div></section>';
 }).join('');
 calendarMonths.querySelectorAll('[data-calendar-date]').forEach(button=>button.addEventListener('click',()=>{
  const value=button.dataset.calendarDate;
  if(!startInput.value||endInput.value||value<startInput.value){startInput.value=value;startTimeInput.disabled=false;endInput.value='';endTimeInput.value='';endTimeInput.disabled=true;endInput.min=value;}
  else{endInput.value=value;endTimeInput.disabled=false;endInput.min=startInput.value;}
  renderCalendar();
 }));
 const target=chosenStart?monthKey(chosenStart):monthKey(calendarBase);
 const targetEl=calendarMonths.querySelector('[data-calendar-month="'+target+'"]');
 if(targetEl)targetEl.scrollIntoView({block:'start'});
}
calendarPrev.addEventListener('click',()=>{calendarBase=new Date(calendarBase.getFullYear(),calendarBase.getMonth()-1,1);renderCalendar();});
calendarNext.addEventListener('click',()=>{calendarBase=new Date(calendarBase.getFullYear(),calendarBase.getMonth()+1,1);renderCalendar();});
[startInput,endInput].forEach(input=>input.addEventListener('change',renderCalendar));
renderCalendar();

availabilityForm.addEventListener('submit',e=>{e.preventDefault();if(!startInput.value||!startTimeInput.value||!endInput.value||!endTimeInput.value||!driverInput.value)return;
const startDateTime=startInput.value+'T'+startTimeInput.value,endDateTime=endInput.value+'T'+endTimeInput.value;
if(endDateTime<=startDateTime){endTimeInput.setCustomValidity('Tanggal dan jam selesai harus setelah waktu mulai.');endTimeInput.reportValidity();return;}
const params=new URLSearchParams({vehicle:id,start:startInput.value,start_time:startTimeInput.value,end:endInput.value,return_time:endTimeInput.value,driver_option:driverInput.value});
book.href='./car-rental-booking.html?'+params.toString();
book.scrollIntoView({behavior:'smooth',block:'center'});
});
})();