(()=>{'use strict';if(!window.BALI_TRANS_API_MODE)return;
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api=async(path)=>{const r=await fetch('/api/v1'+path,{credentials:'same-origin',headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000)});const d=await r.json().catch(()=>null);if(!r.ok)throw new Error(d?.error||'Data tidak dapat dimuat');return d};
const tz='Asia/Makassar',now=()=>new Date(),fmt=(v,opt={})=>{try{return new Intl.DateTimeFormat('id-ID',{timeZone:tz,...opt}).format(new Date(v))}catch{return '—'}},dayKey=v=>fmt(v,{year:'numeric',month:'2-digit',day:'2-digit'}),money=v=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(v||0));
const nav=document.querySelector('.sidebar'),content=document.querySelector('.content'),top=document.querySelector('.topbar');if(!nav||!content||!top)return;
const views=[['command','⌂','Ringkasan'],['bookings','▣','Reservasi & Booking'],['fleet','▰','Kalender Armada'],['crm','♙','Pelanggan'],['pricing','◇','Layanan & Harga'],['catalog','▧','Katalog Layanan'],['reviews','★','Ulasan'],['finance','▤','Invoice & Pembayaran'],['packages','▧','Paket Wisata']];
const extra=[['reports','▥','Laporan'],['settings','⚙','Pengaturan']];
nav.innerHTML='<div class="bt-brand"><span class="bt-brand-mark">BT<span>↗</span></span><b>Bali Trans</b><small>TRAVEL · RENT · EXPLORE</small></div><div class="bt-side-caption">MENU UTAMA</div>'+views.map((v,i)=>'<button type="button" class="side-link '+(i===0?'active':'')+'" data-view="'+v[0]+'"><span>'+v[1]+'</span>'+v[2]+'</button>').join('')+'<div class="bt-side-caption bt-side-caption-bottom">MANAJEMEN</div>'+extra.map(v=>'<button type="button" class="side-link bt-disabled" disabled title="Modul belum tersedia">'+ '<span>'+v[1]+'</span>'+v[2]+'</button>').join('')+'<div class="bt-sidebar-promo"><div class="bt-promo-temple"></div><b>Bali Trans</b><small>Travel · Rent · Explore</small></div>';
top.innerHTML='<a class="bt-mobile-brand" href="./"><b>BT</b><i>Bali Trans</i></a><label class="bt-global-search"><span>⌕</span><input id="btGlobalSearch" type="search" placeholder="Cari booking, pelanggan, atau layanan…"></label><div class="bt-top-right"><button class="bt-date-button" id="btDateButton">▦ <span>Hari ini</span>⌄</button><button class="bt-bell" id="btBell" aria-label="Notifikasi">♧<i id="btBellCount">0</i></button><button class="bt-user" id="btUser"><span>BT</span><b>Owner</b>⌄</button></div><button type="button" class="menu-toggle" aria-label="Buka menu navigasi" aria-expanded="false">☰</button>';
const view=document.createElement('section');view.id='view-command';view.className='view bt-command-view';
view.innerHTML=`
<div class="bt-hero"><div class="bt-hero-copy"><p class="eyebrow">BALI TRANS · OPERATIONAL DASHBOARD</p><h1>Selamat pagi,<br class="bt-mobile-only"> Bali Trans!</h1><p>Pantau aktivitas bisnis Bali Trans hari ini</p></div><div class="bt-system"><i></i><b>Sistem Online</b><small id="btSystemTime">Memuat waktu…</small></div></div>
<div class="bt-kpi-grid">
<button class="bt-kpi bt-blue" data-jump="bookings"><span class="bt-kpi-head"><i>▣</i>Booking Hari Ini</span><strong id="btTodayBookings">—</strong><span class="bt-kpi-foot" id="btTodayBookingFoot">Memuat data booking</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
<button class="bt-kpi bt-yellow" data-jump="bookings"><span class="bt-kpi-head"><i>◷</i>Menunggu Konfirmasi</span><strong id="btPending">—</strong><span class="bt-kpi-foot" id="btPendingFoot">Perlu tindak lanjut</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
<button class="bt-kpi bt-green" data-jump="fleet"><span class="bt-kpi-head"><i>▰</i>Armada Tersedia</span><strong id="btAvailable">—</strong><span class="bt-kpi-foot" id="btAvailableFoot">Unit aktif dan siap</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
<button class="bt-kpi bt-red" data-jump="bookings"><span class="bt-kpi-head"><i>!</i>Perlu Tindak Lanjut</span><strong id="btActionCount">—</strong><span class="bt-kpi-foot" id="btActionFoot">Booking dan operasional</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
</div>
<div class="bt-main-grid">
<section class="bt-card bt-actions"><header><div><h2>Perlu Tindakan</h2><small>Antrean yang perlu ditangani</small></div><button data-jump="bookings">Lihat Semua →</button></header><div id="btActionList" class="bt-action-list"><div class="bt-loading">Memuat antrean…</div></div></section>
<section class="bt-card bt-today"><header><div><h2>Booking Hari Ini</h2><small id="btBookingDate">Jadwal layanan</small></div><button data-jump="bookings">Lihat Semua →</button></header><div id="btTodayList" class="bt-today-list"><div class="bt-loading">Memuat jadwal…</div></div></section>
<section class="bt-card bt-fleet-card"><header><div><h2>Ketersediaan Armada</h2><small>Per tipe kendaraan</small></div><button data-jump="fleet">Lihat Detail →</button></header><div id="btFleetRows" class="bt-fleet-rows"><div class="bt-loading">Memuat armada…</div></div></section>
<section class="bt-card bt-sales"><header><div><h2>Ringkasan Penjualan</h2><small id="btRevenuePeriod">Bulan berjalan</small></div><span class="bt-sales-total" id="btRevenue">—</span></header><div class="bt-sales-chart" id="btSalesChart"><div class="bt-loading">Memuat ringkasan…</div></div><div class="bt-sales-legend"><span><i></i>Booking</span><span><i></i>Pendapatan</span></div></section>
</div>
<div class="bt-mobile-nav"><button class="active" data-jump="command"><span>⌂</span>Beranda</button><button data-jump="bookings"><span>▣</span>Booking</button><button data-jump="fleet"><span>▰</span>Armada</button><button data-menu-toggle><span>☰</span>Menu</button></div>`;
content.prepend(view);
const old=document.getElementById('view-overview');if(old)old.classList.add('hidden');
function show(name){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hidden',x.id!=='view-'+name));document.querySelectorAll('.side-link[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===name));document.querySelectorAll('.bt-mobile-nav [data-jump]').forEach(x=>x.classList.toggle('active',x.dataset.jump===name));document.body.classList.remove('sidebar-open');}
function empty(t){return '<div class="bt-empty">'+esc(t)+'</div>'}
function isoLocal(d){return new Date(d).toISOString()}
function localStart(){const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
async function refresh(){
 const button=$('btDateButton');button?.classList.add('loading');
 try{
  const [summary,bookings,units,customers]=await Promise.all([api('/admin/dashboard/summary'),api('/admin/bookings?limit=100'),api('/admin/fleet/units'),api('/admin/customers?limit=100')]);
  const bs=bookings.items||[],us=units.items||[],cs=customers.items||[],today=localStart(),tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);
  const pending=bs.filter(x=>['inquiry','pending_confirmation','pending_payment'].includes(x.status));
  const active=us.filter(x=>x.operational_status==='active');
  const calendar=await api('/admin/fleet/calendar?from='+encodeURIComponent(isoLocal(today))+'&to='+encodeURIComponent(isoLocal(tomorrow)));
  const events=calendar.events||[],current=new Date();
  const available=active.filter(u=>!events.some(e=>e.unit_id===u.id&&new Date(e.starts_at)<tomorrow&&new Date(e.ends_at)>current));
  const details=await Promise.all(bs.slice(0,10).map(async b=>{try{return {base:b,detail:await api('/admin/bookings/'+encodeURIComponent(b.id))}}catch{return {base:b,detail:null}}}));
  const todays=details.flatMap(({base,detail})=>(detail?.items||[]).filter(i=>new Date(i.starts_at)>=today&&new Date(i.starts_at)<tomorrow).map(i=>({base,item:i}))).sort((a,b)=>new Date(a.item.starts_at)-new Date(b.item.starts_at));
  const activeAccounts=cs.filter(c=>['active','verified','registered'].includes(String(c.member_account_status||'').toLowerCase()));
  const actionItems=pending.slice(0,3).map((b,i)=>({kind:'booking',tone:i===0?'red':'yellow',title:b.booking_code,desc:(b.customer_name||'Pelanggan')+' · '+b.status.replaceAll('_',' '),id:b.id,tag:i===0?'Prioritas':'Menunggu'}));
  us.filter(u=>u.operational_status==='maintenance').slice(0,2).forEach(u=>actionItems.push({kind:'fleet',tone:'red',title:u.license_plate||u.make+' '+u.model,desc:'Jadwal kendaraan dalam perawatan',tag:'Segera'}));
  $('btTodayBookings').textContent=todays.length;
  $('btTodayBookingFoot').textContent='Jadwal layanan hari ini';
  $('btPending').textContent=summary.bookings_need_action??pending.length;
  $('btPendingFoot').textContent='Menunggu konfirmasi / pembayaran';
  $('btAvailable').textContent=available.length+' / '+active.length;
  $('btAvailableFoot').textContent='Unit aktif yang tidak sedang terjadwal';
  $('btActionCount').textContent=actionItems.length+(summary.follow_ups_due||0);
  $('btActionFoot').textContent=(summary.follow_ups_due||0)+' follow-up jatuh tempo';
  $('btBellCount').textContent=String(actionItems.length+(summary.follow_ups_due||0));
  $('btSystemTime').textContent=fmt(new Date(),{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' WITA';
  $('btBookingDate').textContent=fmt(today,{weekday:'long',day:'numeric',month:'long'});
  $('btActionList').innerHTML=actionItems.length?actionItems.slice(0,4).map(x=>'<button class="bt-action-row" '+(x.id?'data-booking-open="'+esc(x.id)+'"':'data-jump="fleet"')+'><i class="bt-dot '+x.tone+'"></i><span><b>'+esc(x.title)+'</b><small>'+esc(x.desc)+'</small></span><em class="bt-tag '+x.tone+'">'+esc(x.tag)+'</em><strong>›</strong></button>').join(''):empty('Tidak ada tindakan prioritas saat ini.');
  $('btTodayList').innerHTML=todays.length?todays.slice(0,5).map(x=>'<button class="bt-today-row" data-booking-open="'+esc(x.base.id)+'"><i class="bt-time-dot"></i><time>'+fmt(x.item.starts_at,{hour:'2-digit',minute:'2-digit'})+'</time><span><b>'+esc(x.base.customer_name||'Pelanggan')+'</b><small>'+esc(x.item.product_name)+' · '+esc(x.item.passenger_count||'—')+' orang</small></span><em class="bt-tag '+(x.base.status==='confirmed'?'green':'yellow')+'">'+esc(x.base.status==='confirmed'?'Confirmed':'Pending')+'</em></button>').join(''):empty('Belum ada jadwal layanan untuk hari ini.');
  const groups=new Map();active.forEach(u=>{const k=u.make+' '+u.model;const g=groups.get(k)||{name:k,total:0,available:0,plate:u.license_plate};g.total++;if(available.some(a=>a.id===u.id))g.available++;groups.set(k,g)});
  $('btFleetRows').innerHTML=groups.size?[...groups.values()].slice(0,4).map(g=>'<div class="bt-fleet-row"><span class="bt-car-thumb">▰</span><span class="bt-fleet-name"><b>'+esc(g.name)+'</b><small>'+esc(g.plate||'Nomor polisi belum diisi')+'</small></span><span class="bt-fleet-count"><b>'+g.available+' / '+g.total+'</b><small>Tersedia</small><i><u style="width:'+(g.total?100*g.available/g.total:0)+'%"></u></i></span></div>').join(''):empty('Belum ada unit armada aktif.');
  $('btRevenue').textContent=money(summary.revenue_month);
  $('btRevenuePeriod').textContent='Pendapatan berhasil · bulan ini';
  const counts=Array(7).fill(0),labels=[];for(let i=6;i>=0;i--){const d=new Date(today);d.setDate(d.getDate()-i);labels.push(d);counts[6-i]=bs.filter(b=>dayKey(b.created_at)===dayKey(d)).length}
  const revenues=Array(7).fill(0);bs.forEach(b=>{const index=labels.findIndex(d=>dayKey(d)===dayKey(b.created_at));if(index>=0)revenues[index]+=Number(b.total_amount||0)});const maxCount=Math.max(1,...counts),maxRevenue=Math.max(1,...revenues);
  $('btSalesChart').innerHTML='<div class="bt-bars">'+counts.map((v,i)=>'<div class="bt-bar-col"><span>'+v+'</span><div class="bt-bar-pair"><i class="bt-booking-bar" style="height:'+Math.max(4,78*v/maxCount)+'%"></i><i class="bt-revenue-bar" style="height:'+Math.max(4,78*revenues[i]/maxRevenue)+'%"></i></div><small>'+fmt(labels[i],{day:'2-digit',month:'2-digit'})+'</small></div>').join('')+'</div><p class="bt-chart-note">Booking dan nilai transaksi tercatat · 7 hari terakhir</p>';
  $('btSalesChart').dataset.customerCount=String(summary.customers??cs.length);
  $('btUpdated')?.replaceChildren(document.createTextNode('Diperbarui '+fmt(new Date(),{hour:'2-digit',minute:'2-digit',second:'2-digit'})));
 }catch(e){$('btActionList').innerHTML=empty(e.message);$('btTodayList').innerHTML=empty('Data jadwal belum tersedia.');$('btFleetRows').innerHTML=empty('Data armada belum tersedia.');$('btSalesChart').innerHTML=empty('Ringkasan penjualan belum tersedia.')}
 finally{button?.classList.remove('loading')}
}
document.addEventListener('click',e=>{
 const jump=e.target.closest('[data-jump]');if(jump){show(jump.dataset.jump);return}
 if(e.target.closest('[data-menu-toggle]')||e.target.closest('.menu-toggle')){document.body.classList.toggle('sidebar-open');return}
 const row=e.target.closest('[data-booking-open]');if(row){show('bookings');document.querySelector('[data-booking-detail="'+CSS.escape(row.dataset.bookingOpen)+'"]')?.click();return}
 if(e.target.closest('#btBell')){show('bookings');return}
 if(e.target.closest('#btDateButton'))refresh();
});
$('btGlobalSearch')?.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.currentTarget.value.trim();show('bookings');const input=$('bookingSearch');if(input){input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}))}}});
window.addEventListener('bali:admin-ready',()=>{show('command');refresh()});
if(!document.body.classList.contains('api-locked')){show('command');refresh()}
})();
