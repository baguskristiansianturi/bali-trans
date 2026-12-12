/* Frontend-only fleet catalogue and availability simulation. Replace FLEET data with backend inventory later. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const fleet=[
{id:'calya',name:'Calya',make:'Toyota',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2 koper sedang',price:350000,image:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85',available:true},
{id:'avanza',name:'Avanza',make:'Toyota',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2–3 koper sedang',price:450000,image:'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85',available:true},
{id:'ertiga',name:'Ertiga',make:'Suzuki',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2–3 koper sedang',price:450000,image:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',available:false},
{id:'rush',name:'Rush',make:'Toyota',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2 koper sedang',price:475000,image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',available:true},
{id:'xpander',name:'Xpander',make:'Mitsubishi',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2–3 koper sedang',price:500000,image:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=85',available:true},
{id:'reborn',name:'Innova Reborn',make:'Toyota',category:'premium',categoryLabel:'Premium',seats:6,bags:'3 koper sedang',price:650000,image:'https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?auto=format&fit=crop&w=900&q=85',available:true},
{id:'zenix',name:'Innova Zenix',make:'Toyota',category:'premium',categoryLabel:'Premium',seats:6,bags:'3 koper sedang',price:800000,image:'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=85',available:true},
{id:'fortuner',name:'Fortuner',make:'Toyota',category:'premium',categoryLabel:'Premium',seats:6,bags:'2–3 koper sedang',price:1100000,image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85',available:false},
{id:'denza',name:'Denza (model konfirmasi)',make:'Denza',category:'luxury',categoryLabel:'Mewah',seats:5,bags:'2 koper sedang',price:1800000,image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85',available:true},
{id:'alphard',name:'Alphard',make:'Toyota',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'3 koper sedang',price:2200000,image:'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=900&q=85',available:true},
{id:'lexus-lm',name:'Lexus LM 500',make:'Lexus',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'2–3 koper sedang',price:3500000,image:'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=85',available:false},
{id:'hiace-premio',name:'Hiace Premio',make:'Toyota',category:'minibus',categoryLabel:'Minibus',seats:10,bags:'10–12 tas/koper kabin',price:1300000,image:'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85',available:true},
{id:'hiace-commuter',name:'Hiace Commuter',make:'Toyota',category:'minibus',categoryLabel:'Minibus',seats:14,bags:'Bagasi terbatas sesuai kursi',price:1100000,image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85',available:true},
{id:'medium-bus',name:'Medium Bus Pariwisata',make:'Bus Pariwisata',category:'bus',categoryLabel:'Bus',seats:25,bags:'Kompartemen bagasi',price:2500000,image:'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85',available:true},
{id:'big-bus',name:'Big Bus Pariwisata',make:'Bus Pariwisata',category:'bus',categoryLabel:'Bus',seats:45,bags:'Bagasi bawah bus',price:4500000,image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85',available:false}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const detailLinks=$('vehicleDetailLinks');
if(detailLinks){
const detailDescriptions={
calya:'Mobil kompak untuk perjalanan keluarga kecil dan mobilitas ringan.',
avanza:'MPV keluarga yang fleksibel untuk perjalanan bersama keluarga.',
ertiga:'MPV keluarga untuk perjalanan harian dan kunjungan destinasi.',
rush:'SUV keluarga untuk perjalanan dengan posisi duduk lebih tinggi.',
xpander:'MPV dengan kabin keluarga untuk perjalanan di Bali.',
reborn:'MPV premium untuk perjalanan keluarga dan antarlokasi.',
zenix:'MPV modern untuk perjalanan yang mengutamakan kenyamanan kabin.',
fortuner:'SUV premium untuk perjalanan pribadi dan keluarga.',
denza:'Kendaraan kategori mewah; model dan variannya perlu dipastikan.',
alphard:'MPV mewah untuk perjalanan dengan perhatian pada kenyamanan kabin.',
'lexus-lm':'MPV mewah Lexus untuk perjalanan privat.',
'hiace-premio':'Minibus untuk rombongan yang membutuhkan ruang penumpang lebih luas.',
'hiace-commuter':'Minibus dengan konfigurasi kursi untuk rombongan.',
'medium-bus':'Pilihan bus pariwisata untuk rombongan menengah; konfigurasi unit perlu dikonfirmasi.',
'big-bus':'Pilihan bus pariwisata untuk rombongan besar; konfigurasi unit perlu dikonfirmasi.'
};
const detailSlugs={"calya":"toyota-calya","avanza":"toyota-avanza","ertiga":"suzuki-ertiga","rush":"toyota-rush","xpander":"mitsubishi-xpander","reborn":"toyota-innova-reborn","zenix":"toyota-innova-zenix","fortuner":"toyota-fortuner","denza":"denza","alphard":"toyota-alphard","lexus-lm":"lexus-lm-500","hiace-premio":"toyota-hiace-premio","hiace-commuter":"toyota-hiace-commuter","medium-bus":"medium-bus-pariwisata","big-bus":"big-bus-pariwisata"};
detailLinks.innerHTML=fleet.map(v=>'<a class="bt-detail-link" href="./kendaraan-'+detailSlugs[v.id]+'.html"><span><strong>'+esc(v.make+' '+v.name)+'</strong><small>'+esc(v.categoryLabel)+' · Lihat detail model</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></a>').join('');
}
const formatPrice=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
const list=$('vehicleList'),tabs=$('categoryTabs');
let activeCategory='all',hasSearched=false,filtered=fleet.slice(),selected=null;
function render(){
const rows=filtered.filter(v=>activeCategory==='all'||v.category===activeCategory);
$('fleetCount').textContent=rows.length+' pilihan kendaraan';
if(!rows.length){list.innerHTML='<div class="bt-vehicle-empty"><i class="fa-solid fa-car-side"></i>Tidak ada kendaraan pada kategori ini untuk pilihan penumpang dan tanggal tersebut. Coba kategori atau jumlah penumpang lain.</div>';return;}
const categoryOrder=['regular','premium','luxury','minibus','bus'];
const categoryNames={regular:'Reguler',premium:'Premium',luxury:'Luxury',minibus:'Minivan',bus:'Bus'};
const cardMarkup=v=>'<article class="bt-vehicle-card" data-vehicle="'+v.id+'"><div class="bt-vehicle-photo"><img src="'+v.image+'" alt="" loading="lazy"></div><div class="bt-vehicle-copy"><div class="bt-vehicle-top"><div><h3 class="bt-vehicle-name">'+esc(v.name)+'</h3><span class="bt-vehicle-make">'+esc(v.make)+'</span></div>'+(hasSearched?'<span class="bt-vehicle-status '+(v.available?'':'is-unavailable')+'">'+(v.available?'Tersedia':'Tidak tersedia')+'</span>':'')+'</div><div class="bt-vehicle-specs"><span class="bt-vehicle-spec"><i class="fa-solid fa-users"></i>'+v.seats+' penumpang*</span><span class="bt-vehicle-spec"><i class="fa-solid fa-suitcase"></i>'+esc(v.bags)+'*</span></div><div class="bt-vehicle-bottom"><div class="bt-vehicle-price"><small>Harga per hari</small><strong>'+formatPrice(v.price)+' <em>/ hari</em></strong></div><button type="button" class="bt-vehicle-select" data-select="'+v.id+'" '+(hasSearched&&!v.available?'disabled':'')+'>'+(selected===v.id?'Dipilih':'Pilih Mobil')+'</button></div></div></article>';
const groups=activeCategory==='all'?categoryOrder:categoryOrder.filter(key=>key===activeCategory);
list.innerHTML=groups.map(key=>{const groupRows=rows.filter(v=>v.category===key);if(!groupRows.length)return '';return '<section class="bt-fleet-category-group" aria-label="Kategori '+categoryNames[key]+'"><div class="bt-fleet-category-heading"><span>'+categoryNames[key]+'</span><i></i></div><div class="bt-vehicle-category-list">'+groupRows.map(cardMarkup).join('')+'</div></section>';}).join('')+'<div class="bt-fleet-list-end" aria-hidden="true"></div>';
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;activeCategory=b.dataset.category;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x===b));render();});
$('vehicleList').addEventListener('click',e=>{const b=e.target.closest('[data-select]');if(!b||b.disabled)return;selected=b.dataset.select;const v=fleet.find(x=>x.id===selected);$('selectedVehicleName').textContent=v.make+' '+v.name;$('selectedVehicleDetail').textContent=v.seats+' penumpang* · '+formatPrice(v.price)+' per hari';const pickupValue=$('pickupDate').value||'Belum ditentukan';const returnValue=$('returnDate').value||'Belum ditentukan';const guestValue=$('guestCount').selectedOptions[0]?.textContent||'Belum ditentukan';const message='Halo Bali Trans, saya ingin menanyakan pemesanan kendaraan.\nKendaraan: '+v.make+' '+v.name+'\nTanggal penggunaan: '+pickupValue+'\nTanggal selesai: '+returnValue+'\nJumlah penumpang: '+guestValue+'\nHarga katalog: '+formatPrice(v.price)+' per hari.\nMohon konfirmasi ketersediaan dan rincian perjalanan.';const waNumber=window.BALI_TRANS_WHATSAPP_NUMBER||'628218187917';$('selectionCta').href='https://wa.me/'+waNumber+'?text='+encodeURIComponent(message);$('selectionSummary').hidden=false;render();});
$('clearSelection').addEventListener('click',()=>{selected=null;$('selectionSummary').hidden=true;render();});
const pickup=$('pickupDate'),ret=$('returnDate'),todayDate=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10);};
pickup.min=todayDate();ret.min=todayDate();
pickup.addEventListener('change',()=>{ret.min=pickup.value||todayDate();if(ret.value&&ret.value<=pickup.value)ret.value='';});
$('rentalSearchForm').addEventListener('submit',e=>{e.preventDefault();if(!pickup.value||!ret.value){alert('Silakan pilih tanggal penggunaan dan tanggal selesai.');return;}if(ret.value<=pickup.value){alert('Tanggal selesai harus setelah tanggal penggunaan.');return;}
const guests=Number($('guestCount').value);hasSearched=true;selected=null;$('selectionSummary').hidden=true;
filtered=fleet.filter(v=>v.seats>=guests&&v.available);
$('fleetHeading').textContent='Rekomendasi Mobil untuk Perjalanan Anda';
$('fleetDescription').textContent='Pilihan kendaraan untuk '+guests+' penumpang, dari '+pickup.value+' hingga '+ret.value+'.';
$('resultsNote').textContent='Menampilkan '+filtered.length+' pilihan kendaraan yang sesuai dengan tanggal dan jumlah penumpang Anda.';
activeCategory='all';tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x.dataset.category==='all'));render();$('fleet').scrollIntoView({behavior:'smooth',block:'start'});
});
render();
})();