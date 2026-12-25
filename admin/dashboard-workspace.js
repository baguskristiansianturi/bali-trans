(()=>{'use strict';if(!window.BALI_TRANS_API_MODE)return;
const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api=async(path)=>{const r=await fetch('/api/v1'+path,{credentials:'same-origin',headers:{Accept:'application/json'},signal:AbortSignal.timeout(12000)});const d=await r.json().catch(()=>null);if(!r.ok)throw new Error(d?.error||'Data dashboard tidak dapat dimuat');return d};
const fmtDate=v=>{if(!v)return '—';try{return new Intl.DateTimeFormat('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Makassar'}).format(new Date(v))}catch{return '—'}};
const nav=document.querySelector('.sidebar'),content=document.querySelector('.content');if(!nav||!content)return;
const section=document.createElement('div');section.className='side-label';section.textContent='BUSINESS OVERVIEW';nav.insertBefore(section,nav.children[1]||null);
const link=document.createElement('button');link.type='button';link.className='side-link active';link.dataset.view='command';link.innerHTML='<span>◫</span> Ringkasan bisnis';nav.insertBefore(link,section.nextSibling);
const view=document.createElement('section');view.id='view-command';view.className='view bt-command-view';
view.innerHTML=`
<div class="bt-page-head"><div><p class="eyebrow">BALI TRANS · BUSINESS OVERVIEW</p><h1>Ringkasan bisnis</h1><p class="muted">Pantau pemesanan, pelanggan, dan kesiapan kendaraan dari satu tempat.</p></div><div class="bt-head-actions"><span class="bt-live"><i></i> Data server</span><button class="button button-quiet" id="btRefresh">↻ Perbarui</button></div></div>
<div class="bt-date-line"><span id="btToday"></span><span id="btUpdated">Memuat data…</span></div>
<div class="bt-kpi-grid">
<button class="bt-kpi bt-kpi-blue" data-jump="bookings"><span class="bt-kpi-icon">▣</span><span class="bt-kpi-label">Booking masuk</span><strong id="btBookingCount">—</strong><small id="btBookingHint">Seluruh status</small><b class="bt-kpi-arrow">Lihat booking →</b></button>
<button class="bt-kpi bt-kpi-yellow" data-jump="bookings"><span class="bt-kpi-icon">◷</span><span class="bt-kpi-label">Perlu konfirmasi</span><strong id="btPendingCount">—</strong><small>Menunggu tindak lanjut</small><b class="bt-kpi-arrow">Buka antrean →</b></button>
<button class="bt-kpi bt-kpi-green" data-jump="fleet"><span class="bt-kpi-icon">▰</span><span class="bt-kpi-label">Armada aktif</span><strong id="btFleetCount">—</strong><small id="btFleetHint">Unit kendaraan nyata</small><b class="bt-kpi-arrow">Kelola armada →</b></button>
<button class="bt-kpi bt-kpi-red" data-jump="crm"><span class="bt-kpi-icon">♙</span><span class="bt-kpi-label">Akun member</span><strong id="btMemberCount">—</strong><small id="btMemberHint">Terdaftar pada data pelanggan</small><b class="bt-kpi-arrow">Lihat pelanggan →</b></button>
</div>
<div class="bt-dashboard-grid">
<section class="bt-panel bt-priority"><div class="bt-panel-head"><div><p class="eyebrow">ACTION CENTER</p><h2>Perlu perhatian</h2></div><span class="bt-panel-count" id="btPriorityCount">—</span></div><div id="btPriorityList" class="bt-priority-list"><div class="empty">Memuat antrean…</div></div></section>
<section class="bt-panel bt-fleet-panel"><div class="bt-panel-head"><div><p class="eyebrow">FLEET READINESS</p><h2>Kesiapan armada</h2></div><button class="text-link" data-jump="fleet">Kelola armada →</button></div><div id="btFleetSummary" class="bt-fleet-summary"><div class="empty">Memuat status armada…</div></div></section>
<section class="bt-panel bt-booking-panel"><div class="bt-panel-head"><div><p class="eyebrow">RESERVATION DESK</p><h2>Booking terbaru</h2></div><button class="text-link" data-jump="bookings">Semua booking →</button></div><div id="btRecentBookings" class="bt-recent-list"><div class="empty">Memuat booking…</div></div></section>
<section class="bt-panel bt-member-panel"><div class="bt-panel-head"><div><p class="eyebrow">CUSTOMER & MEMBER</p><h2>Pendaftaran member terbaru</h2></div><button class="text-link" data-jump="crm">Semua pelanggan →</button></div><div id="btRecentMembers" class="bt-member-list"><div class="empty">Memuat pelanggan…</div></div></section>
</div>
`;
content.prepend(view);
const mobileNav=document.createElement('nav');mobileNav.className='bt-bottom-nav';mobileNav.setAttribute('aria-label','Navigasi cepat');mobileNav.innerHTML='<button class="active" data-jump="command"><span>⌂</span>Beranda</button><button data-jump="bookings"><span>▣</span>Booking</button><button data-jump="fleet"><span>▰</span>Armada</button><button data-menu-toggle><span>☰</span>Menu</button>';document.body.append(mobileNav);
const legacy=document.getElementById('view-overview');if(legacy)legacy.classList.add('hidden');
function show(name){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hidden',x.id!=='view-'+name));document.querySelectorAll('.side-link[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===name));document.querySelectorAll('.bt-bottom-nav [data-jump]').forEach(x=>x.classList.toggle('active',x.dataset.jump===name));document.body.classList.remove('sidebar-open');}
function empty(text){return '<div class="bt-empty">'+esc(text)+'</div>'}
function memberStatus(x){return ['active','verified','registered'].includes(String(x.member_account_status||'').toLowerCase())}
async function refresh(){
 $('btRefresh').disabled=true;
 try{
  const [bookings,units,customers]=await Promise.all([api('/admin/bookings?limit=100'),api('/admin/fleet/units'),api('/admin/customers?limit=100')]);
  const bs=bookings.items||[],us=units.items||[],cs=customers.items||[];
  const pending=bs.filter(x=>['inquiry','pending_confirmation','pending_payment'].includes(x.status));
  const active=us.filter(x=>x.operational_status==='active');
  const members=cs.filter(memberStatus).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  $('btBookingCount').textContent=String(bookings.total??bs.length);
  $('btBookingHint').textContent=bs.length+' data terakhir dimuat';
  $('btPendingCount').textContent=String(pending.length);
  $('btFleetCount').textContent=active.length+'/'+us.length;
  $('btFleetHint').textContent=(us.length-active.length)+' unit tidak aktif / perawatan';
  $('btMemberCount').textContent=String(members.length);
  $('btMemberHint').textContent='Akun terdaftar dalam 100 pelanggan terbaru';
  $('btPriorityCount').textContent=String(pending.length+(us.filter(x=>x.operational_status==='maintenance').length));
  const priority=pending.slice(0,4).map(x=>'<button class="bt-priority-item" data-booking-open="'+esc(x.id)+'"><span class="bt-priority-dot '+(x.status==='inquiry'?'is-blue':'is-yellow')+'"></span><span><b>'+esc(x.booking_code||'Booking')+'</b><small>'+esc(x.customer_name||'Pelanggan')+' · '+esc(x.status.replaceAll('_',' '))+'</small></span><strong>›</strong></button>');
  const maintenance=us.filter(x=>x.operational_status==='maintenance');
  maintenance.slice(0,2).forEach(x=>priority.push('<button class="bt-priority-item" data-jump="fleet"><span class="bt-priority-dot is-red"></span><span><b>'+esc(x.license_plate||x.make+' '+x.model)+'</b><small>Armada dalam perawatan</small></span><strong>›</strong></button>'));
  $('btPriorityList').innerHTML=priority.length?priority.join(''):empty('Tidak ada pekerjaan prioritas saat ini.');
  const counts=[['Siap beroperasi',active.length,'green'],['Dalam perawatan',maintenance.length,'yellow'],['Tidak aktif',us.filter(x=>!['active','maintenance'].includes(x.operational_status)).length,'red']];
  $('btFleetSummary').innerHTML=counts.map(x=>'<div class="bt-fleet-row"><span><i class="bt-status-dot '+x[2]+'"></i>'+x[0]+'</span><b>'+x[1]+'</b></div>').join('')+'<div class="bt-fleet-total"><span>Total unit terdaftar</span><b>'+us.length+'</b></div>';
  $('btRecentBookings').innerHTML=bs.slice(0,5).map(x=>'<button class="bt-booking-row" data-booking-open="'+esc(x.id)+'"><span class="bt-booking-code">'+esc(x.booking_code||'Booking')+'</span><span class="bt-booking-customer">'+esc(x.customer_name||x.customer_phone||'Pelanggan')+'</span><span class="bt-status-pill '+(x.status==='confirmed'?'green':x.status==='cancelled'?'red':'yellow')+'">'+esc(x.status.replaceAll('_',' '))+'</span><span class="bt-row-date">'+fmtDate(x.created_at)+'</span></button>').join('')||empty('Belum ada booking masuk.');
  $('btRecentMembers').innerHTML=members.slice(0,5).map(x=>'<div class="bt-member-row"><span class="bt-avatar">'+esc((x.full_name||'M').trim().slice(0,1).toUpperCase())+'</span><span><b>'+esc(x.full_name)+'</b><small>'+esc(x.email||x.phone||'Kontak belum diisi')+'</small></span><time>'+fmtDate(x.created_at)+'</time></div>').join('')||empty('Belum ada akun member terdaftar.');
  $('btUpdated').textContent='Diperbarui '+new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Makassar'}).format(new Date());
  $('btToday').textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Makassar'}).format(new Date());
 }catch(e){$('btPriorityList').innerHTML=empty(e.message);$('btUpdated').textContent='Gagal memuat data';}
 finally{$('btRefresh').disabled=false}
}
document.addEventListener('click',e=>{
 const jump=e.target.closest('[data-jump]');if(jump){show(jump.dataset.jump);return}
 if(e.target.closest('[data-menu-toggle]')){document.body.classList.toggle('sidebar-open');return}
 const booking=e.target.closest('[data-booking-open]');if(booking){show('bookings');document.querySelector('[data-booking-detail="'+CSS.escape(booking.dataset.bookingOpen)+'"]')?.click();return}
});
$('btRefresh').addEventListener('click',refresh);
window.addEventListener('bali:admin-ready',()=>{show('command');refresh()});
if(!document.body.classList.contains('api-locked')){show('command');refresh()}
})();
