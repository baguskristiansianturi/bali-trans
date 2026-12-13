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
const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href='https://baguskristiansianturi.github.io/bali-trans/detail-mobil-bali.html?vehicle='+encodeURIComponent(id);
const put=(key,value)=>{const el=document.getElementById(key);if(el)el.textContent=value;};
put('vHeroTitle','Sewa '+car.name+' di Bali');put('vHeroIntro',car.intro);put('vSubheading',car.heading);put('vLongDescription',car.description);
const front=document.getElementById('vPhotoFront');front.src=car.photo;front.alt='Tampilan kendaraan '+car.name;
const book=document.getElementById('vBookingLink');book.href='./car-rental-booking.html?vehicle='+encodeURIComponent(id);
const related=[['avanza','Toyota Avanza','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80'],['ertiga','Suzuki Ertiga','https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=80'],['rush','Toyota Rush','https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80'],['calya','Toyota Calya','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80']];
document.getElementById('vRelated').innerHTML=related.filter(x=>x[0]!==id).map(x=>'<a href="./detail-mobil-bali.html?vehicle='+x[0]+'"><img src="'+x[2]+'" alt="'+x[1]+'"><span><small>REGULER</small><b>'+x[1]+'</b><em>Lihat detail <i class="fa-solid fa-arrow-right"></i></em></span></a>').join('');
const monthNames=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
let shown=new Date();shown.setDate(1);
const busyDemo=[1,2,3];
function renderCalendar(){
 const y=shown.getFullYear(),m=shown.getMonth(),start=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
 put('vMonthLabel',monthNames[m]+' '+y);
 const root=document.getElementById('vCalendar');let out=['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map(d=>'<div class="bt-v-dayname">'+d+'</div>').join('');
 for(let i=0;i<start;i++)out+='<div class="bt-v-date is-empty"></div>';
 for(let d=1;d<=days;d++){const busy=(y===shown.getFullYear()&&m===shown.getMonth()&&busyDemo.includes(d));out+='<button type="button" class="bt-v-date '+(busy?'is-busy':'is-free')+(d===new Date().getDate()&&m===new Date().getMonth()&&y===new Date().getFullYear()?' is-today':'')+'" '+(busy?'disabled aria-label="Tanggal '+d+' tidak tersedia"':'aria-label="Pilih tanggal '+d+'" data-date="'+y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0')+'"')+'>'+d+'</button>';}
 root.innerHTML=out;
 root.querySelectorAll('[data-date]').forEach(btn=>btn.addEventListener('click',()=>{root.querySelectorAll('.is-selected').forEach(x=>x.classList.remove('is-selected'));btn.classList.add('is-selected');}));
}
document.getElementById('vPrevMonth').addEventListener('click',()=>{shown.setMonth(shown.getMonth()-1);renderCalendar();});
document.getElementById('vNextMonth').addEventListener('click',()=>{shown.setMonth(shown.getMonth()+1);renderCalendar();});
renderCalendar();
})();