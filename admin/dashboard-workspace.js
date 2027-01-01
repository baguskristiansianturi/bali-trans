(()=>{'use strict';if(!window.BALI_TRANS_API_MODE)return;
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api=async(path)=>{const options={credentials:'same-origin',headers:{Accept:'application/json'}};if(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function')options.signal=AbortSignal.timeout(15000);const r=await fetch('/api/v1'+path,options);const d=await r.json().catch(()=>null);if(!r.ok)throw new Error(d?.error||'Data tidak dapat dimuat');return d};
const tz='Asia/Makassar',now=()=>new Date(),fmt=(v,opt={})=>{try{return new Intl.DateTimeFormat('id-ID',{timeZone:tz,...opt}).format(new Date(v))}catch{return '—'}},dayKey=v=>fmt(v,{year:'numeric',month:'2-digit',day:'2-digit'}),money=v=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(v||0));
const nav=document.querySelector('.sidebar'),content=document.querySelector('.content'),top=document.querySelector('.topbar');if(!nav||!content||!top)return;
const icon=(name,size=18)=>{const p={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',car:'<path d="m5 11 1.5-5h11L19 11l2 2v5h-2v-2H5v2H3v-5z"/><path d="M6.5 11h11M7 16h.01M17 16h.01"/>',alert:'<path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v4m0 3h.01"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',tag:'<path d="M20 13 11 22l-9-9V2h11z"/><circle cx="7" cy="7" r="1"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',receipt:'<path d="M5 3h14v18l-3-2-4 2-4-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h4"/>',package:'<path d="m12 3 9 5-9 5-9-5z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',search:'<circle cx="10.8" cy="10.8" r="7"/><path d="m16 16 5 5"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',clockCalendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 13v3l2 1"/>',check:'<path d="m5 12 4 4L19 6"/>'};return '<svg class="bt-icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(p[name]||p.alert)+'</svg>'};
const navGroups=[
 {label:'Ringkasan',items:[['command','home','Ringkasan']]},
 {label:'Penjualan',items:[['bookings','calendar','Reservasi & Booking'],['crm','users','Pelanggan']]},
 {label:'Produk & CMS',items:[['catalog','package','Produk & Publikasi'],['pricing','tag','Harga & Promosi'],['reviews','star','Ulasan Pelanggan']]},
 {label:'Operasional',items:[['fleet','car','Armada & Ketersediaan']]},
 {label:'Keuangan',items:[['finance','receipt','Invoice & Pembayaran']]},
 {label:'Pengaturan',items:[['settings','user','Akun & Pengaturan']]}
];
const navMarkup=navGroups.map((group,i)=>'<section class="bt-nav-group '+(i===0?'is-open':'')+'"><button type="button" class="bt-nav-group-toggle" aria-expanded="'+(i===0?'true':'false')+'"><span>'+group.label+'</span><span class="bt-nav-chevron">⌄</span></button><div class="bt-nav-group-items" '+(i===0?'':'hidden')+'>'+group.items.map(v=>'<button type="button" class="side-link '+(v[0]==='command'?'active':'')+'" data-view="'+v[0]+'"><span class="bt-nav-icon">'+icon(v[1],17)+'</span>'+v[2]+'</button>').join('')+'</div></section>').join('');
nav.innerHTML='<div class="bt-brand"><span class="bt-brand-mark">BT<span>↗</span></span><b>Bali Trans</b><small>TRAVEL · RENT · EXPLORE</small></div><div class="bt-side-caption">MENU ADMIN</div>'+navMarkup+'<div class="bt-sidebar-promo"><div class="bt-promo-temple"></div><b>Bali Trans</b><small>Travel · Rent · Explore</small></div>';
nav.querySelectorAll('.bt-nav-group-toggle').forEach(button=>button.addEventListener('click',()=>{const group=button.closest('.bt-nav-group'),items=group.querySelector('.bt-nav-group-items'),open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));group.classList.toggle('is-open',open);items.hidden=!open}));
nav.querySelector('.bt-sidebar-promo')?.insertAdjacentHTML('beforebegin','<button type="button" class="side-link" data-action="logout"><span class="bt-nav-icon">'+icon('user',17)+'</span>Keluar</button>');
// Bind the primary sidebar directly as well as through the delegated controller.
// This keeps every visible Owner menu item actionable on mobile touch browsers.
// Navigation is delegated once below; avoid duplicate handlers on the legacy sidebar.
const scrim=document.createElement('button');scrim.type='button';scrim.className='bt-menu-scrim';scrim.setAttribute('aria-label','Tutup menu navigasi');scrim.tabIndex=-1;document.body.append(scrim);
top.innerHTML='<button type="button" class="bt-mobile-brand" data-jump="command" aria-label="Kembali ke ringkasan"><b>BT</b><i>Bali Trans</i></button><label class="bt-global-search"><span>'+icon('search',18)+'</span><input id="btGlobalSearch" type="search" placeholder="Cari booking, pelanggan, atau layanan…"></label><div class="bt-top-right"><button class="bt-date-button" id="btDateButton">'+icon('calendar',16)+' <span>Hari ini</span></button><button class="bt-refresh-button" id="btRefresh" type="button" aria-label="Perbarui dashboard" title="Perbarui dashboard">'+icon('refresh',17)+'</button><button class="bt-bell" id="btBell" aria-label="Notifikasi">'+icon('bell',19)+'<i id="btBellCount">0</i></button><button class="bt-user" id="btUser"><span>'+icon('user',16)+'</span><b>Owner</b></button></div><button type="button" class="menu-toggle" aria-label="Buka menu navigasi" aria-expanded="false">'+icon('menu',21)+'</button>';
const view=document.createElement('section');view.id='view-command';view.className='view bt-command-view';
view.innerHTML=`
<div class="bt-hero"><div class="bt-hero-copy"><p class="eyebrow">BALI TRANS · OPERATIONAL DASHBOARD</p><h1>Selamat pagi,<br class="bt-mobile-only"> Bali Trans!</h1><p>Pantau aktivitas bisnis Bali Trans · sinkron otomatis setiap 15 detik</p></div><div class="bt-system"><i></i><b id="btSystemStatus">Sinkron Server</b><small id="btSystemTime">Memuat waktu…</small></div></div>
<div class="bt-kpi-grid">
<button class="bt-kpi bt-blue" data-jump="bookings"><span class="bt-kpi-head"><i>${icon('calendar',18)}</i>Booking Hari Ini</span><strong id="btTodayBookings">—</strong><span class="bt-kpi-foot" id="btTodayBookingFoot">Memuat data booking</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
<button class="bt-kpi bt-yellow" data-jump="bookings"><span class="bt-kpi-head"><i>${icon('clock',18)}</i>Menunggu Konfirmasi</span><strong id="btPending">—</strong><span class="bt-kpi-foot" id="btPendingFoot">Perlu tindak lanjut</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
<button class="bt-kpi bt-green" data-jump="fleet"><span class="bt-kpi-head"><i>${icon('car',18)}</i>Armada Tersedia</span><strong id="btAvailable">—</strong><span class="bt-kpi-foot" id="btAvailableFoot">Unit aktif dan siap</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
<button class="bt-kpi bt-red" data-jump="bookings"><span class="bt-kpi-head"><i>${icon('alert',18)}</i>Perlu Tindak Lanjut</span><strong id="btActionCount">—</strong><span class="bt-kpi-foot" id="btActionFoot">Booking dan operasional</span><svg class="bt-spark" viewBox="0 0 110 36" aria-hidden="true"><path d="M2 29 C18 28 18 17 31 20 S47 30 60 18 S79 15 88 8 S99 8 108 2"/></svg></button>
</div>
<div class="bt-main-grid">
<section class="bt-card bt-actions"><header><div><h2>Perlu Tindakan</h2><small>Antrean yang perlu ditangani</small></div><button data-jump="bookings">Lihat Semua →</button></header><div id="btActionList" class="bt-action-list"><div class="bt-loading">Memuat antrean…</div></div></section>
<section class="bt-card bt-today"><header><div><h2>Booking Hari Ini</h2><small id="btBookingDate">Jadwal layanan</small></div><button data-jump="bookings">Lihat Semua →</button></header><div id="btTodayList" class="bt-today-list"><div class="bt-loading">Memuat jadwal…</div></div></section>
<section class="bt-card bt-members"><header><div><h2>Member Terbaru</h2><small>Pendaftaran akun pelanggan</small></div><button data-jump="crm">Lihat Semua →</button></header><div id="btMemberList" class="bt-member-list"><div class="bt-loading">Memuat member…</div></div></section>
<section class="bt-card bt-fleet-card"><header><div><h2>Ketersediaan Armada</h2><small id="btFleetMeta">Inventaris fisik dan kalender operasional</small></div><button data-jump="fleet">Lihat Detail →</button></header><div id="btFleetRows" class="bt-fleet-rows"><div class="bt-loading">Memuat armada…</div></div></section>
<section class="bt-card bt-sales"><header><div><h2>Ringkasan Penjualan</h2><small id="btRevenuePeriod">Bulan berjalan</small></div><span class="bt-sales-total" id="btRevenue">—</span></header><div class="bt-sales-chart" id="btSalesChart"><div class="bt-loading">Memuat ringkasan…</div></div><div class="bt-sales-legend"><span><i></i>Booking</span><span><i></i>Pendapatan</span></div></section>
</div>
<nav class="bt-mobile-nav" aria-label="Navigasi utama"><button type="button" class="active" data-jump="command"><span>${icon('home',19)}</span>Beranda</button><button type="button" data-jump="bookings"><span>${icon('calendar',19)}</span>Booking</button><button type="button" data-jump="fleet"><span>${icon('car',19)}</span>Armada</button><button type="button" data-menu-toggle aria-expanded="false"><span>${icon('menu',19)}</span>Menu</button></nav>`;
content.prepend(view);
const persistentMobileNav=view.querySelector('.bt-mobile-nav');if(persistentMobileNav)content.append(persistentMobileNav);
const old=document.getElementById('view-overview');if(old)old.classList.add('hidden');
function setMenu(open){document.body.classList.toggle('sidebar-open',open);document.querySelectorAll('.menu-toggle,[data-menu-toggle]').forEach(x=>x.setAttribute('aria-expanded',String(open)));const toggle=document.querySelector('.menu-toggle');if(toggle){toggle.setAttribute('aria-label',open?'Tutup menu navigasi':'Buka menu navigasi');toggle.innerHTML=icon(open?'close':'menu',21)}}
function show(name){const target=$('view-'+name);if(!target){const toast=$('toast');if(toast){toast.textContent='Halaman '+name+' belum berhasil dimuat. Halaman sebelumnya tetap dibuka.';toast.classList.add('show');window.setTimeout(()=>toast.classList.remove('show'),2600)}console.error('[BDM CMS] Navigation target missing:',name);return false}document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hidden',x!==target));document.querySelectorAll('.side-link[data-view]').forEach(x=>{const active=x.dataset.view===name;x.classList.toggle('active',active);if(active){x.setAttribute('aria-current','page');const group=x.closest('.bt-nav-group');if(group){group.classList.add('is-open');const toggle=group.querySelector('.bt-nav-group-toggle'),items=group.querySelector('.bt-nav-group-items');toggle?.setAttribute('aria-expanded','true');if(items)items.hidden=false}}else x.removeAttribute('aria-current')});document.querySelectorAll('.bt-mobile-nav [data-jump]').forEach(x=>x.classList.toggle('active',x.dataset.jump===name));setMenu(false);return true}
function empty(t){return '<div class="bt-empty">'+esc(t)+'</div>'}
function isoLocal(d){return new Date(d).toISOString()}
function localStart(){const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
let refreshing=false;
async function refresh(){
 if(refreshing||document.hidden)return;
 refreshing=true;
 const button=$('btDateButton');button?.classList.add('loading');
 try{
  const summary=await api('/admin/dashboard/summary');
  const [bookingResult,unitResult,customerResult]=await Promise.allSettled([
   api('/admin/bookings?limit=100'),api('/admin/fleet/units'),api('/admin/customers?limit=100')
  ]);
  const bs=bookingResult.status==='fulfilled'?(bookingResult.value.items||[]):[];
  const us=unitResult.status==='fulfilled'?(unitResult.value.items||[]):[];
  const cs=customerResult.status==='fulfilled'?(customerResult.value.items||[]):[];
  const today=localStart(),tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);
  const pending=bs.filter(x=>['inquiry','pending_confirmation','pending_payment'].includes(x.status));
  const memberAccounts=cs.filter(c=>{const st=String(c.member_account_status||'').toLowerCase();return st&&!['not_registered','none',''].includes(st)}).sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
  $('btTodayBookings').textContent=String(summary.bookings_today??0);
  $('btTodayBookingFoot').textContent='Booking dengan jadwal mulai hari ini';
  $('btPending').textContent=String(summary.bookings_need_action??pending.length);
  $('btPendingFoot').textContent='Inquiry, konfirmasi, atau pembayaran';
  const availableOwned=Number(summary.available_owned_fleet_units_now||0);
  const activeOwned=Number(summary.active_owned_fleet_units||0);
  $('btAvailable').textContent=availableOwned+' / '+activeOwned;
  const partnerReady=Number(summary.partner_available_fleet_units_now||0);
  const onDemandReady=Number(summary.on_demand_available_fleet_units_now||0);
  $('btAvailableFoot').textContent='Unit milik sendiri siap sekarang · mitra perlu konfirmasi: '+(partnerReady+onDemandReady);
  const maintenance=Number(summary.maintenance_fleet_units||0);
  const actionItems=pending.slice(0,3).map((b,i)=>({tone:i===0?'red':'yellow',title:b.booking_code,desc:(b.customer_name||'Pelanggan')+' · '+b.status.replaceAll('_',' '),id:b.id,tag:i===0?'Prioritas':'Menunggu'}));
  us.filter(u=>u.operational_status==='maintenance').slice(0,2).forEach(u=>actionItems.push({tone:'red',title:u.license_plate||u.make+' '+u.model,desc:'Kendaraan sedang dalam perawatan',tag:'Segera'}));
  if(!us.length&&maintenance>0)actionItems.push({tone:'red',title:maintenance+' unit dalam perawatan',desc:'Periksa status inventaris armada',tag:'Armada'});
  const actionTotal=Number(summary.bookings_need_action||0)+Number(summary.follow_ups_due||0)+maintenance;
  $('btActionCount').textContent=String(actionTotal);
  $('btActionFoot').textContent=Number(summary.bookings_need_action||0)+' booking · '+maintenance+' unit perawatan · '+Number(summary.follow_ups_due||0)+' follow-up';
  $('btBellCount').textContent=String(actionTotal);
  $('btSystemTime').textContent=fmt(summary.generated_at||new Date(),{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' WITA';
  $('btSystemStatus').textContent='Sinkron Server';$('btSystemStatus').parentElement.dataset.state='online';
  $('btBookingDate').textContent=fmt(today,{weekday:'long',day:'numeric',month:'long'});
  $('btActionList').innerHTML=actionItems.length?actionItems.slice(0,4).map(x=>'<button class="bt-action-row" '+(x.id?'data-booking-open="'+esc(x.id)+'"':'data-jump="fleet"')+'><i class="bt-dot '+x.tone+'"></i><span><b>'+esc(x.title)+'</b><small>'+esc(x.desc)+'</small></span><em class="bt-tag '+x.tone+'">'+esc(x.tag)+'</em><strong>›</strong></button>').join(''):empty('Tidak ada tindakan prioritas saat ini.');
  if(bookingResult.status==='fulfilled'){
   const details=await Promise.all(bs.slice(0,25).map(async b=>{try{return {base:b,detail:await api('/admin/bookings/'+encodeURIComponent(b.id))}}catch{return {base:b,detail:null}}}));
   const todays=details.flatMap(({base,detail})=>(detail?.items||[]).filter(i=>new Date(i.starts_at)>=today&&new Date(i.starts_at)<tomorrow&&base.status!=='cancelled').map(i=>({base,item:i}))).sort((a,b)=>new Date(a.item.starts_at)-new Date(b.item.starts_at));
   $('btTodayList').innerHTML=todays.length?todays.slice(0,5).map(x=>'<button class="bt-today-row" data-booking-open="'+esc(x.base.id)+'"><i class="bt-time-dot"></i><time>'+fmt(x.item.starts_at,{hour:'2-digit',minute:'2-digit'})+'</time><span><b>'+esc(x.base.customer_name||'Pelanggan')+'</b><small>'+esc(x.item.product_name)+' · '+esc(x.item.passenger_count||'—')+' orang</small></span><em class="bt-tag '+(x.base.status==='confirmed'?'green':'yellow')+'">'+esc(x.base.status==='confirmed'?'Confirmed':'Pending')+'</em></button>').join(''):(Number(summary.bookings_today||0)>0?empty('Ada '+summary.bookings_today+' booking hari ini, tetapi rincian jadwal belum termuat dari daftar booking terbaru.'):empty('Belum ada jadwal layanan untuk hari ini.'));
  }else $('btTodayList').innerHTML=empty('Daftar booking gagal dimuat. KPI tetap menggunakan ringkasan server.');
  $('btMemberList').innerHTML=customerResult.status!=='fulfilled'?empty('Data pelanggan gagal dimuat.'):memberAccounts.length?memberAccounts.slice(0,5).map(c=>'<button type="button" class="bt-member-row" data-jump="crm"><span class="bt-member-avatar">'+esc((c.full_name||c.name||c.customer_name||'M').trim().slice(0,1).toUpperCase())+'</span><span><b>'+esc(c.full_name||c.name||c.customer_name||'Member Bali Trans')+'</b><small>'+esc(c.email||c.phone||'Akun member terdaftar')+'</small></span><em>'+esc(String(c.member_account_status).replaceAll('_',' '))+'</em></button>').join(''):empty('Belum ada akun member terdaftar.');
  let fleetRows=Array.isArray(summary.fleet_by_model)?summary.fleet_by_model:[];
  let fleetSnapshotMissing=false;
  if(!fleetRows.length&&Number(summary.fleet_models||0)>0){
   try{
    const modelFallback=await api('/admin/fleet/models');
    fleetRows=(modelFallback.items||[]).filter(m=>m.status==='active').map(m=>({model_id:m.id,category:m.category_name||'Tanpa kategori',make:m.make,model:m.model,model_status:m.status,passenger_capacity:m.passenger_capacity,total_units:0,active_units:0,maintenance_units:0,inactive_units:0,available_owned_now:0,partner_need_confirmation_now:0,on_demand_need_confirmation_now:0,snapshot_missing:true}));
    fleetSnapshotMissing=fleetRows.length>0;
   }catch{}
  }
  const physicalUnits=fleetRows.reduce((sum,m)=>sum+Number(m.total_units||0),0);
  const availableUnits=fleetRows.reduce((sum,m)=>sum+Number(m.available_owned_now||0),0);
  $('btFleetMeta').textContent=fleetSnapshotMissing?fleetRows.length+' model · snapshot inventaris belum tersinkron':fleetRows.length?fleetRows.length+' model · '+physicalUnits+' unit fisik · '+availableUnits+' milik sendiri siap sekarang':'Inventaris kendaraan belum terdaftar';
  $('btFleetRows').innerHTML=fleetRows.length?fleetRows.map(m=>{
   const status=m.model_status==='active'?'Aktif':m.model_status==='draft'?'Draft':'Arsip';
   const capacity=m.passenger_capacity?m.passenger_capacity+' penumpang':'Kapasitas belum diatur';
   const units=Number(m.total_units||0),active=Number(m.active_units||0),ready=Number(m.available_owned_now||0);
   const maintenance=Number(m.maintenance_units||0),inactive=Number(m.inactive_units||0);
   const partner=Number(m.partner_need_confirmation_now||0)+Number(m.on_demand_need_confirmation_now||0);
   const supplyLabel=m.snapshot_missing?'Snapshot ketersediaan belum termuat':units?'Unit fisik terdaftar':'Belum ada unit fisik terdaftar';
   const availabilityLabel=m.snapshot_missing?'Periksa sinkronisasi inventaris':units?ready+' siap milik sendiri · '+active+' aktif':'Belum dihitung tersedia';
   const partnerLabel=partner?'<small>'+partner+' unit mitra/on-demand menunggu konfirmasi sebelum dijanjikan</small>':'';
   const unitBreakdown=units?'<small>'+maintenance+' perawatan · '+inactive+' nonaktif</small>':'';
   const progress=units&&!m.snapshot_missing?100*ready/units:0;
   return '<div class="bt-fleet-row"><span class="bt-car-thumb">'+icon('car',21)+'</span><span class="bt-fleet-name"><b>'+esc(m.make+' '+m.model)+'</b><small>'+esc(m.category)+' · '+status+' · '+capacity+'</small></span><span class="bt-fleet-count"><b>'+(m.snapshot_missing?'—':units?ready+' / '+units:'0 unit')+'</b><small>'+supplyLabel+'</small><i><u style="width:'+progress+'%"></u></i><small>'+availabilityLabel+'</small>'+unitBreakdown+partnerLabel+(!units&&!m.snapshot_missing?'<button type="button" class="bt-fleet-register" data-jump="fleet">Daftarkan unit / data mitra →</button>':'')+'</span></div>';
  }).join(''):empty('Master model kendaraan belum tersedia. Periksa modul Armada.');
  $('btRevenue').textContent=money(summary.revenue_month);
  $('btRevenuePeriod').textContent='Pembayaran berhasil · bulan ini';
  const series=Array.isArray(summary.sales_series)?summary.sales_series:[];
  const counts=series.map(x=>Number(x.bookings||0)),revenues=series.map(x=>Number(x.paid_revenue||0));
  const maxCount=Math.max(1,...counts),maxRevenue=Math.max(1,...revenues);
  $('btSalesChart').innerHTML=series.length?'<div class="bt-bars">'+series.map((x,i)=>'<div class="bt-bar-col"><span>'+counts[i]+'</span><div class="bt-bar-pair"><i class="bt-booking-bar" style="height:'+(counts[i]?Math.max(4,78*counts[i]/maxCount):0)+'%"></i><i class="bt-revenue-bar" style="height:'+(revenues[i]?Math.max(4,78*revenues[i]/maxRevenue):0)+'%"></i></div><small>'+fmt(x.date,{day:'2-digit',month:'2-digit',timeZone:tz})+'</small></div>').join('')+'</div><p class="bt-chart-note">Booking dibuat dan pembayaran berhasil · 7 hari terakhir</p>':empty('Belum ada data transaksi tujuh hari terakhir.');
  $('btSalesChart').dataset.customerCount=String(summary.customers??0);
 }catch(e){
  $('btSystemStatus').textContent='Data belum sinkron';$('btSystemStatus').parentElement.dataset.state='error';
  $('btTodayBookings').textContent='—';$('btPending').textContent='—';$('btAvailable').textContent='—';$('btActionCount').textContent='—';
  $('btActionList').innerHTML=empty('Ringkasan server gagal dimuat: '+e.message);
  $('btTodayList').innerHTML=empty('Data jadwal belum tersedia.');
  $('btFleetRows').innerHTML=empty('Data ketersediaan armada gagal dimuat.');
  $('btMemberList').innerHTML=empty('Data member belum tersedia.');
  $('btSalesChart').innerHTML=empty('Ringkasan penjualan belum tersedia.');
 }finally{refreshing=false;button?.classList.remove('loading')}
}
// One in-page navigation controller for the authenticated CMS workspace.
document.addEventListener('click',e=>{
 const logout=e.target.closest('[data-action="logout"]');if(logout){e.preventDefault();window.dispatchEvent(new Event('bali:admin-logout-request'));return}
 const logo=e.target.closest('.bt-brand,.brand,.bt-mobile-brand');
 if(logo){e.preventDefault();e.stopPropagation();show('command');refresh();return}
 const jump=e.target.closest('[data-jump]');if(jump){e.preventDefault();show(jump.dataset.jump);return}
 if(e.target.closest('[data-menu-toggle]')||e.target.closest('.menu-toggle')){setMenu(!document.body.classList.contains('sidebar-open'));return}
 if(e.target.closest('.bt-menu-scrim')){setMenu(false);return}
 const sideLink=e.target.closest('.sidebar .side-link[data-view]');
 if(sideLink){e.preventDefault();e.stopPropagation();show(sideLink.dataset.view);return}
 const row=e.target.closest('[data-booking-open]');if(row){show('bookings');document.querySelector('[data-booking-detail="'+CSS.escape(row.dataset.bookingOpen)+'"]')?.click();return}
 if(e.target.closest('#btBell')){show('bookings');return}
 if(e.target.closest('#btDateButton')||e.target.closest('#btRefresh'))refresh();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('sidebar-open'))setMenu(false)});
$('btGlobalSearch')?.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.currentTarget.value.trim();show('bookings');const input=$('bookingSearch');if(input){input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}))}}});
window.addEventListener('bali:admin-ready',()=>{show('command');refresh()});
window.addEventListener('bali:dashboard-refresh',()=>refresh());
window.addEventListener('focus',()=>refresh());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
window.setInterval(()=>{if(!document.hidden)refresh()},15000);
if(!document.body.classList.contains('api-locked')){show('command');refresh()}
})();
