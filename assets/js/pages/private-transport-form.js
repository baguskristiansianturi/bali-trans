/* Frontend-only fleet catalogue. Calya photo: Alex Neman, Wikimedia Commons, CC BY-SA 4.0 (https://commons.wikimedia.org/wiki/File:2022_Toyota_Calya_1.2_G_(facelift).jpg). */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const fleet=[
{id:'calya',name:'Calya',make:'Toyota',year:'Tahun kendaraan: 2022+',category:'regular',categoryLabel:'Reguler',seats:6,bags:'3 medium',price:650000,discountPrice:625000,image:'',available:true},
{id:'avanza',name:'Avanza',make:'Toyota',year:'Tahun kendaraan: 2022 ke atas',category:'regular',categoryLabel:'Reguler',seats:6,bags:'3 medium',price:700000,discountPrice:650000,image:'',available:true},
{id:'ertiga',name:'Ertiga',make:'Suzuki',year:'Tahun kendaraan: 2022 ke atas',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2–3 koper sedang',price:700000,image:'',available:false},
{id:'rush',name:'Rush',make:'Toyota',year:'Tahun kendaraan: 2022 ke atas',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2 koper sedang',price:750000,image:'',available:true},
{id:'xpander',name:'Xpander',make:'Mitsubishi',year:'Tahun kendaraan: 2022 ke atas',category:'premium',categoryLabel:'Premium',seats:7,bags:'3 medium',price:800000,image:'',available:true},
{id:'reborn',name:'Innova Reborn',make:'Toyota',year:'Tahun kendaraan: 2022 ke atas',category:'premium',categoryLabel:'Premium',seats:6,bags:'3 koper sedang',price:950000,discountPrice:825000,image:'',available:true},
{id:'zenix',name:'Innova Zenix',make:'Toyota',year:'Tahun kendaraan: 2022 ke atas',category:'premium',categoryLabel:'Premium',seats:6,bags:'3 koper sedang',price:1200000,image:'',available:true},
{id:'fortuner',name:'Fortuner',make:'Toyota',year:'Tahun kendaraan: 2022 ke atas',category:'premium',categoryLabel:'Premium',seats:6,bags:'2–3 koper sedang',price:1400000,image:'',available:false},
{id:'denza',name:'Denza (model konfirmasi)',make:'Denza',year:'Tahun kendaraan: 2022 ke atas',category:'luxury',categoryLabel:'Mewah',seats:5,bags:'2 koper sedang',price:1800000,image:'',available:true},
{id:'alphard',name:'Alphard',make:'Toyota',year:'Tahun kendaraan: 2022 ke atas',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'3 koper sedang',price:2200000,image:'',available:true},
{id:'lexus-lm',name:'Lexus LM 500',make:'Lexus',year:'Tahun kendaraan: 2022 ke atas',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'2–3 koper sedang',price:3500000,image:'',available:false},
{id:'hiace-premio',name:'Hiace Premio',make:'Toyota',year:'Tahun kendaraan: 2022+',category:'minibus',categoryLabel:'Minivan',seats:11,bags:'10–12 tas/koper kabin',price:1250000,image:'',available:true},
{id:'hiace-commuter',name:'Hiace Commuter',make:'Toyota',year:'Tahun kendaraan: 2020+',category:'minibus',categoryLabel:'Minibus',seats:14,bags:'Bagasi terbatas sesuai kursi',price:1100000,discountPrice:975000,image:'',available:true},
{id:'long-elf',name:'Long Elf',make:'Isuzu',year:'Tahun kendaraan: 2019+',category:'minibus',categoryLabel:'Minivan',seats:19,bags:'Bagasi luas untuk rombongan',price:1300000,image:'',available:true},
{id:'bus-25',name:'Bus Pariwisata 25 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:25,bags:'Kompartemen bagasi',price:2000000,image:'',available:true},
{id:'bus-30',name:'Bus Pariwisata 30 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:30,bags:'Kompartemen bagasi',price:2200000,image:'',available:true},
{id:'bus-35',name:'Bus Pariwisata 35 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:35,bags:'Kompartemen bagasi',price:2500000,image:'',available:true},
{id:'bus-40',name:'Bus Pariwisata 40 Seat',make:'Bus Pariwisata',year:'Tahun kendaraan: 2017+',category:'bus',categoryLabel:'Bus',seats:40,bags:'Bagasi bawah bus',price:3000000,image:'',available:false}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatPrice=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
const luggageLabel=s=>{const m=String(s).match(/^(\d+)(?:–(\d+))?/);return m?(m[2]?m[1]+'–'+m[2]:m[1])+(String(s).includes('medium')?' Medium Bags':' Bags'):/terbatas/i.test(s)?'Limited luggage':'Luggage space';};
const list=$('vehicleList'),tabs=$('categoryTabs');
let activeCategory='all',hasSearched=false,filtered=fleet.slice();
function render(){
const rows=filtered.filter(v=>activeCategory==='all'||v.category===activeCategory);
$('fleetCount').textContent=rows.length+' pilihan kendaraan';
if(!rows.length){list.innerHTML='<div class="bt-vehicle-empty"><i class="fa-solid fa-car-side"></i>Tidak ada kendaraan pada kategori ini untuk pilihan penumpang dan tanggal tersebut. Coba kategori atau jumlah penumpang lain.</div>';return;}
const categoryOrder=['regular','premium','luxury','minibus','bus'];
const categoryNames={regular:'Reguler',premium:'Premium',luxury:'Luxury',minibus:'Minivan',bus:'Bus'};
const badgeConfig=window.BT_FLEET_BADGE_CONFIG||{labels:{},vehicleLabels:{}};
const vehicleDisplayName=v=>v.name.toLowerCase().includes(v.make.toLowerCase())?v.name:(v.make==='Bus Pariwisata'?v.name:v.make+' '+v.name);const cardMarkup=v=>{const discountedPrice=Number(v.discountPrice);const hasDiscount=Number.isFinite(discountedPrice)&&discountedPrice>0&&discountedPrice<v.price;const discountPercent=hasDiscount?Math.round((v.price-discountedPrice)/v.price*100):0;const priceMarkup=hasDiscount?'<del>'+formatPrice(v.price)+'</del><strong>'+formatPrice(discountedPrice)+' <em>/ hari</em></strong>':'<small>Mulai dari</small><strong>'+formatPrice(v.price)+' <em>/ hari</em></strong>';const labels=(badgeConfig.vehicleLabels[v.id]||[]).map(key=>badgeConfig.labels[key]).filter(label=>label&&label.text).map(label=>'<span class="bt-vehicle-ribbon">'+esc(label.text)+'</span>').join('');return '<article class="bt-vehicle-card"><div class="bt-vehicle-photo bt-vehicle-photo-pending">'+(hasDiscount?'<span class="bt-vehicle-discount">-'+discountPercent+'%</span>':'')+'<img class="bt-vehicle-seo-image" alt="'+esc(vehicleDisplayName(v)+' untuk layanan sewa mobil di Bali')+'" width="640" height="360" loading="lazy" decoding="async"><div class="bt-vehicle-image-placeholder"><i class="fa-regular fa-image" aria-hidden="true"></i><span><strong>'+esc('Sewa '+vehicleDisplayName(v)+' di Bali')+'</strong></span></div></div><div class="bt-vehicle-copy'+(labels?' has-ribbon':'')+'">'+labels+'<div class="bt-vehicle-top"><div><h3 class="bt-vehicle-name">'+esc(v.name)+'</h3><span class="bt-vehicle-make">'+esc(v.year||'')+'</span></div>'+(hasSearched?'<span class="bt-vehicle-status '+(v.available?'':'is-unavailable')+'">'+(v.available?'Tersedia':'Tidak tersedia')+'</span>':'')+'</div><div class="bt-vehicle-specs"><span class="bt-vehicle-spec"><i class="fa-solid fa-users"></i>'+v.seats+' Seats</span><span class="bt-vehicle-spec"><i class="fa-solid fa-suitcase"></i>'+luggageLabel(v.bags)+'</span></div><div class="bt-vehicle-bottom"><div class="bt-vehicle-price">'+priceMarkup+'</div><div class="bt-vehicle-action">'+labels+'<a class="bt-vehicle-detail" href="'+(v.id==='calya'?'./sewa-mobil-calya-bali.html':'./detail-mobil-bali.html?vehicle='+encodeURIComponent(v.id))+'" aria-label="Lihat detail '+esc(v.name)+'">Lihat Detail</a></div></div></div></article>';}
const groups=activeCategory==='all'?categoryOrder:categoryOrder.filter(key=>key===activeCategory);
list.innerHTML=groups.map(key=>{const groupRows=rows.filter(v=>v.category===key);if(!groupRows.length)return '';return '<section class="bt-fleet-category-group" aria-label="Kategori '+categoryNames[key]+'"><div class="bt-fleet-category-heading"><span>'+categoryNames[key]+'</span><i></i></div><div class="bt-vehicle-category-list">'+groupRows.map(cardMarkup).join('')+'</div></section>';}).join('')+'<div class="bt-fleet-list-end" aria-hidden="true"></div>';
}
function centerCategoryTab(button){if(!button||!window.matchMedia('(max-width:760px)').matches)return;const target=button.offsetLeft-(tabs.clientWidth-button.offsetWidth)/2;const max=Math.max(0,tabs.scrollWidth-tabs.clientWidth);tabs.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:'smooth'});}
tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;activeCategory=b.dataset.category;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x===b));centerCategoryTab(b);render();});
const pickup=$('pickupDate'),ret=$('returnDate'),todayDate=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10);};
const today=todayDate();
[pickup,ret].forEach(input=>{input.min=today;input.addEventListener('blur',()=>{if(!input.value)input.type='text';});});
pickup.addEventListener('change',()=>{ret.min=pickup.value||today;if(ret.value&&ret.value<=pickup.value){ret.value='';ret.type='text';}});
$('rentalSearchForm').addEventListener('submit',e=>{e.preventDefault();if(!pickup.value||!ret.value){alert('Silakan pilih tanggal penggunaan dan tanggal selesai.');return;}if(ret.value<=pickup.value){alert('Tanggal selesai harus setelah tanggal penggunaan.');return;}
const guests=Number($('guestCount').value);hasSearched=true;
filtered=fleet.filter(v=>v.seats>=guests&&v.available);
$('fleetHeading').textContent='Rekomendasi Mobil untuk Perjalanan Anda';
$('fleetDescription').textContent='Pilihan mobil yang sesuai untuk '+guests+' penumpang.';
$('resultsNote').textContent='Menampilkan '+filtered.length+' pilihan kendaraan yang sesuai dengan tanggal dan jumlah penumpang Anda.';
activeCategory='all';tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x.dataset.category==='all'));render();$('fleet').scrollIntoView({behavior:'smooth',block:'start'});
});
render();
})();