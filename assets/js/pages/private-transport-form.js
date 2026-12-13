/* Frontend-only fleet catalogue and availability simulation. Replace FLEET data with backend inventory later. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const fleet=[
{id:'calya',name:'Calya',make:'Toyota',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2 koper sedang',price:350000,image:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85',available:true},
{id:'avanza',name:'Avanza',make:'Toyota',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2–3 koper sedang',price:450000,image:'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85',available:true},
{id:'ertiga',name:'Ertiga',make:'Suzuki',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2–3 koper sedang',price:450000,image:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',available:false},
{id:'rush',name:'Rush',make:'Toyota',category:'regular',categoryLabel:'Reguler',seats:6,bags:'2 koper sedang',price:475000,image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',available:true},
{id:'xpander',name:'Xpander',make:'Mitsubishi',category:'premium',categoryLabel:'Premium',seats:6,bags:'2–3 koper sedang',price:500000,image:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=85',available:true},
{id:'reborn',name:'Innova Reborn',make:'Toyota',category:'premium',categoryLabel:'Premium',seats:6,bags:'3 koper sedang',price:650000,image:'https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?auto=format&fit=crop&w=900&q=85',available:true},
{id:'zenix',name:'Innova Zenix',make:'Toyota',category:'premium',categoryLabel:'Premium',seats:6,bags:'3 koper sedang',price:800000,image:'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=85',available:true},
{id:'fortuner',name:'Fortuner',make:'Toyota',category:'premium',categoryLabel:'Premium',seats:6,bags:'2–3 koper sedang',price:1100000,image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85',available:false},
{id:'denza',name:'Denza (model konfirmasi)',make:'Denza',category:'luxury',categoryLabel:'Mewah',seats:5,bags:'2 koper sedang',price:1800000,image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85',available:true},
{id:'alphard',name:'Alphard',make:'Toyota',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'3 koper sedang',price:2200000,image:'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=900&q=85',available:true},
{id:'lexus-lm',name:'Lexus LM 500',make:'Lexus',category:'luxury',categoryLabel:'Mewah',seats:6,bags:'2–3 koper sedang',price:3500000,image:'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=85',available:false},
{id:'hiace-premio',name:'Hiace Premio',make:'Toyota',category:'minibus',categoryLabel:'Minivan',seats:11,bags:'10–12 tas/koper kabin',price:1300000,image:'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85',available:true},
{id:'hiace-commuter',name:'Hiace Commuter',make:'Toyota',category:'minibus',categoryLabel:'Minibus',seats:14,bags:'Bagasi terbatas sesuai kursi',price:1100000,image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85',available:true},
{id:'long-elf',name:'Long Elf',make:'Isuzu',category:'minibus',categoryLabel:'Minivan',seats:19,bags:'Bagasi luas untuk rombongan',price:1600000,image:'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85',available:true},
{id:'medium-bus',name:'Medium Bus Pariwisata',make:'Bus Pariwisata',category:'bus',categoryLabel:'Bus',seats:25,bags:'Kompartemen bagasi',price:2500000,image:'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85',available:true},
{id:'big-bus',name:'Big Bus Pariwisata',make:'Bus Pariwisata',category:'bus',categoryLabel:'Bus',seats:45,bags:'Bagasi bawah bus',price:4500000,image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85',available:false}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatPrice=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
const luggageLabel=s=>{const m=String(s).match(/^(\d+)(?:–(\d+))?/);return m?(m[2]?m[1]+'–'+m[2]:m[1])+' Bags':/terbatas/i.test(s)?'Limited luggage':'Luggage space';};
const list=$('vehicleList'),tabs=$('categoryTabs');
let activeCategory='all',hasSearched=false,filtered=fleet.slice();
function render(){
const rows=filtered.filter(v=>activeCategory==='all'||v.category===activeCategory);
$('fleetCount').textContent=rows.length+' pilihan kendaraan';
if(!rows.length){list.innerHTML='<div class="bt-vehicle-empty"><i class="fa-solid fa-car-side"></i>Tidak ada kendaraan pada kategori ini untuk pilihan penumpang dan tanggal tersebut. Coba kategori atau jumlah penumpang lain.</div>';return;}
const categoryOrder=['regular','premium','luxury','minibus','bus'];
const categoryNames={regular:'Reguler',premium:'Premium',luxury:'Luxury',minibus:'Minivan',bus:'Bus'};
const cardMarkup=v=>'<article class="bt-vehicle-card"><div class="bt-vehicle-photo"><img src="'+v.image+'" alt="'+esc(v.make+' '+v.name)+'" loading="lazy"></div><div class="bt-vehicle-copy"><div class="bt-vehicle-top"><div><h3 class="bt-vehicle-name">'+esc(v.name)+'</h3><span class="bt-vehicle-make">'+esc(v.make)+'</span></div>'+(hasSearched?'<span class="bt-vehicle-status '+(v.available?'':'is-unavailable')+'">'+(v.available?'Tersedia':'Tidak tersedia')+'</span>':'')+'</div><div class="bt-vehicle-specs"><span class="bt-vehicle-spec"><i class="fa-solid fa-users"></i>'+v.seats+' Seats</span><span class="bt-vehicle-spec"><i class="fa-solid fa-suitcase"></i>'+luggageLabel(v.bags)+'</span></div><div class="bt-vehicle-bottom"><div class="bt-vehicle-price"><small>Harga per hari</small><strong>'+formatPrice(v.price)+' <em>/ hari</em></strong></div><a class="bt-vehicle-detail" href="'+(v.id==='calya'?'./sewa-mobil-calya-bali.html':'./detail-mobil-bali.html?vehicle='+encodeURIComponent(v.id))+'" aria-label="Lihat detail '+esc(v.name)+'">Detail <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div></div></article>'
const groups=activeCategory==='all'?categoryOrder:categoryOrder.filter(key=>key===activeCategory);
const pricingMarkup='<section class="bt-rental-rate-section" aria-label="Harga dan fasilitas sewa mobil"><article class="bt-rental-rate-card bt-rental-rate-main"><div class="bt-rental-rate-icon"><i class="fa-solid fa-tags"></i></div><span class="bt-rental-rate-kicker">HARGA SEWA HARIAN</span><h3>Pilihan durasi sewa</h3><div class="bt-rental-rate-row"><div><strong>Dengan sopir</strong><small>Durasi hingga 12 jam</small></div><b>Rp350.000<small>/ hari</small></b></div><div class="bt-rental-rate-row"><div><strong>Lepas kunci</strong><small>Durasi 24 jam</small></div><b>Rp250.000<small>/ hari</small></b></div></article><article class="bt-rental-rate-card"><div class="bt-rental-rate-icon"><i class="fa-solid fa-clipboard-check"></i></div><span class="bt-rental-rate-kicker">DENGAN SOPIR</span><h3>Syarat &amp; harga termasuk</h3><ul><li><i class="fa-solid fa-check"></i>BBM selama perjalanan</li><li><i class="fa-solid fa-check"></i>Biaya parkir</li><li><i class="fa-solid fa-check"></i>Biaya tol</li><li><i class="fa-solid fa-check"></i>Layanan sopir Muslim</li></ul></article><article class="bt-rental-rate-card"><div class="bt-rental-rate-icon"><i class="fa-solid fa-car-side"></i></div><span class="bt-rental-rate-kicker">LEPAS KUNCI</span><h3>Fasilitas kendaraan</h3><ul><li><i class="fa-solid fa-check"></i>Bensin full saat serah terima</li><li><i class="fa-solid fa-check"></i>Pilihan transmisi manual</li><li><i class="fa-solid fa-check"></i>Pilihan transmisi otomatis (matic)</li><li><i class="fa-solid fa-check"></i>Pilihan unit sesuai ketersediaan</li></ul></article></section>';
list.innerHTML=groups.map(key=>{const groupRows=rows.filter(v=>v.category===key);if(!groupRows.length)return '';return '<section class="bt-fleet-category-group" aria-label="Kategori '+categoryNames[key]+'"><div class="bt-fleet-category-heading"><span>'+categoryNames[key]+'</span><i></i></div><div class="bt-vehicle-category-list">'+groupRows.map(cardMarkup).join('')+'</div></section>'+(key==='regular'?pricingMarkup:'');}).join('')+'<div class="bt-fleet-list-end" aria-hidden="true"></div>';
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
$('fleetDescription').textContent='Pilihan kendaraan untuk '+guests+' penumpang, dari '+pickup.value+' hingga '+ret.value+'.';
$('resultsNote').textContent='Menampilkan '+filtered.length+' pilihan kendaraan yang sesuai dengan tanggal dan jumlah penumpang Anda.';
activeCategory='all';tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('is-active',x.dataset.category==='all'));render();$('fleet').scrollIntoView({behavior:'smooth',block:'start'});
});
render();
})();