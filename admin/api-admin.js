(()=>{'use strict';
if(!window.BALI_TRANS_API_MODE)return;
// The same HTML is used by the legacy GitHub Pages workspace and the
// production Railway CMS. Only show server-backed wording in API mode.
document.querySelector('.mode')?.replaceChildren('SERVER TERHUBUNG');
document.querySelector('.side-note b')?.replaceChildren('Database server');
document.querySelector('.side-note p')?.replaceChildren('Perubahan paket tersimpan di database Bali Trans.');
document.querySelector('#view-overview .heading .muted')?.replaceChildren('Kelola draft paket wisata yang tersimpan di server Bali Trans.');
const productionNotice=document.querySelector('#view-overview .notice');
productionNotice?.querySelector('b')?.replaceChildren('CMS terhubung ke server');
productionNotice?.querySelector('p')?.replaceChildren('Data paket disimpan di database Bali Trans. Gunakan akun admin untuk mengelola draft.');
const productionTotal=document.querySelector('.stats .stat:first-child');
productionTotal?.querySelector('span')?.replaceChildren('Total paket');
productionTotal?.querySelector('small')?.replaceChildren('Di database server');
document.querySelector('#view-packages .heading .muted')?.replaceChildren('Daftar paket yang tersimpan di database server.');
const editorDescription=document.querySelector('#view-editor .heading .muted');
editorDescription?.replaceChildren('Data disimpan permanen di database. Setelah tersimpan, publikasikan paket agar tampil di katalog website.');
const saveButton=document.querySelector('#packageForm button[type="submit"]');
saveButton?.replaceChildren('Simpan ke database');
document.querySelector('.footer')?.replaceChildren('Bali Trans CMS · Draft tersimpan di database server');
const $=id=>document.getElementById(id);
let items=[],busy=false;
const api=async(path,options={})=>{
 const method=(options.method||'GET').toUpperCase();
 const headers=new Headers(options.headers||{});
 if(options.body&&!(options.body instanceof FormData))headers.set('Content-Type','application/json');
 if(!['GET','HEAD','OPTIONS'].includes(method)){
  const csrf=document.cookie.split('; ').find(x=>x.startsWith('bt_admin_csrf='))?.split('=').slice(1).join('=');
  if(csrf)headers.set('X-CSRF-Token',decodeURIComponent(csrf));
 }
 const response=await fetch('/api/v1'+path,{...options,method,headers,credentials:'same-origin',signal:options.signal||AbortSignal.timeout(12000)});
 if(response.status===204)return null;
 const type=response.headers.get('content-type')||'';
 const body=type.includes('application/json')?await response.json():null;
 if(!response.ok){const error=new Error(body?.error||'Permintaan gagal.');error.status=response.status;throw error}
 return body;
};
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const notify=message=>{const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)};
const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(value||0));
const gate=document.createElement('section');
gate.id='apiAuthGate';gate.className='api-auth-gate';
gate.innerHTML='<form id="apiLoginForm" class="api-login-card"><div class="api-login-mark">BT</div><p class="eyebrow">BALI TRANS · ADMIN</p><h1>Masuk ke CMS</h1><p class="muted">Gunakan akun admin untuk mengelola data yang tersimpan di server.</p><label>Username<input id="apiUsername" name="username" autocomplete="username" required></label><label>Password<input id="apiPassword" name="password" type="password" autocomplete="current-password" required></label><p id="apiLoginError" class="api-login-error" role="alert"></p><button class="button button-primary" type="submit">Masuk</button></form>';
document.body.prepend(gate);
const loginButton=gate.querySelector('button[type="submit"]');if(loginButton)loginButton.disabled=true;
document.body.classList.add('api-locked');
const showGate=()=>{document.body.classList.add('api-locked');gate.hidden=false};
const showApp=()=>{document.body.classList.remove('api-locked');gate.hidden=true};
const view=name=>{document.querySelectorAll('.view').forEach(el=>el.classList.toggle('hidden',el.id!=='view-'+name));document.querySelectorAll('.side-link[data-view]').forEach(el=>el.classList.toggle('active',el.dataset.view===name));if(name==='overview')renderRecent();if(name==='packages')renderPackages()};
const lines=id=>$(id).value.split('\n').map(x=>x.trim()).filter(Boolean);
const repeatRow=(kind,data={})=>{
 const box=document.createElement('div');box.className='repeat-row';
 if(kind==='price')box.innerHTML='<label>Nama pilihan<input data-k="label" value="'+escapeHTML(data.label||'')+'"></label><label>Harga (Rp)<input data-k="amount" type="number" min="0" inputmode="numeric" value="'+escapeHTML(data.amount||'')+'"></label><label>Satuan<input data-k="unit" value="'+escapeHTML(data.unit||'')+'"></label><label class="wide">Termasuk<textarea data-k="included" rows="3">'+escapeHTML(Array.isArray(data.included)?data.included.join('\n'):data.included||'')+'</textarea></label><label class="wide">Tidak termasuk<textarea data-k="excluded" rows="3">'+escapeHTML(Array.isArray(data.excluded)?data.excluded.join('\n'):data.excluded||'')+'</textarea></label><button type="button" class="remove-row">Hapus</button>';
 else box.innerHTML='<label>Waktu perkiraan<input data-k="time" value="'+escapeHTML(data.time||'')+'"></label><label>Durasi (opsional)<input data-k="duration" value="'+escapeHTML(data.duration||'')+'"></label><label class="wide">Lokasi / aktivitas<input data-k="title" value="'+escapeHTML(data.title||'')+'"></label><label class="wide">Catatan<textarea data-k="note" rows="2">'+escapeHTML(data.note||'')+'</textarea></label><button type="button" class="remove-row">Hapus lokasi</button>';
 box.querySelector('.remove-row').addEventListener('click',()=>box.remove());return box;
};
const getRows=(id,kind)=>[...$(id).children].map(row=>{
 const value=Object.fromEntries([...row.querySelectorAll('[data-k]')].map(el=>[el.dataset.k,el.value.trim()]));
 if(kind==='price'){value.included=String(value.included||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);value.excluded=String(value.excluded||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)}
 return value;
}).filter(x=>Object.values(x).some(v=>Array.isArray(v)?v.length>0:Boolean(v)));
const fillRows=(id,kind,data)=>{$(id).innerHTML='';(data?.length?data:[{}]).forEach(x=>$(id).append(repeatRow(kind,x)))};
const clearForm=()=>{$('packageForm').reset();$('packageId').value='';$('editorTitle').textContent='Tambah paket wisata';$('slug').dataset.manual='';fillRows('priceRows','price',[{label:'Paket reguler',unit:'per mobil'}]);fillRows('itineraryRows','stop',[{}]);$('imagePreview').classList.add('hidden');$('saveStatus').textContent='Belum disimpan'};
const edit=id=>{
 const p=items.find(x=>x.id===id);if(!p)return;clearForm();$('packageId').value=p.id;$('editorTitle').textContent='Edit paket wisata';
 for(const k of ['name','slug','template','category','duration','summary','description','imageUrl','imageAlt','seoTitle','seoDescription'])$(k).value=p[k]||'';
 for(const k of ['included','excluded','features'])$(k).value=Array.isArray(p[k])?p[k].join('\n'):(p[k]||'');
 $('faqs').value=Array.isArray(p.faqs)?p.faqs.map(x=>x.question+' | '+x.answer).join('\n'):(p.faqs||'');
 $('slug').dataset.manual='1';fillRows('priceRows','price',p.prices);fillRows('itineraryRows','stop',p.itinerary);previewImage();view('editor');window.scrollTo(0,0);
};
const collect=()=>({id:$('packageId').value||'',name:$('name').value.trim(),slug:$('slug').value.trim(),template:$('template').value,category:$('category').value,duration:$('duration').value.trim(),summary:$('summary').value.trim(),description:$('description').value.trim(),imageUrl:$('imageUrl').value.trim(),imageAlt:$('imageAlt').value.trim(),prices:getRows('priceRows','price'),itinerary:getRows('itineraryRows','stop'),included:lines('included'),excluded:lines('excluded'),features:lines('features'),faqs:lines('faqs').map(x=>{const a=x.split('|');return {question:a[0].trim(),answer:(a.slice(1).join('|')||'').trim()}}),seoTitle:$('seoTitle').value.trim(),seoDescription:$('seoDescription').value.trim(),status:'draft',updatedAt:new Date().toISOString()});
const valid=p=>!p.name||!p.slug?'Nama paket dan slug wajib diisi.':!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)?'Format slug belum benar.':items.some(x=>x.slug===p.slug&&x.id!==p.id)?'Slug sudah dipakai paket lain.':!p.prices.length?'Tambahkan minimal satu pilihan harga.':'';
const card=p=>'<article class="package-item"><div class="package-thumb" '+(p.imageUrl?'style="background-image:url(\''+escapeHTML(p.imageUrl).replace(/'/g,'%27')+'\');background-size:cover;background-position:center"':'')+'></div><div class="package-info"><b>'+escapeHTML(p.name)+'</b><p>'+escapeHTML(p.category)+' · '+escapeHTML(p.duration||'Durasi belum diisi')+'</p><span class="status">'+escapeHTML(p.status||'draft')+'</span></div><div class="package-actions"><button class="mini-button" data-edit="'+escapeHTML(p.id)+'">Edit</button>'+(p.status==='published'?'<button class="mini-button" data-unpublish="'+escapeHTML(p.id)+'">Tarik publikasi</button>':p.status!=='archived'?'<button class="mini-button" data-publish="'+escapeHTML(p.id)+'">Publikasikan</button>':'')+(p.status!=='archived'?'<button class="mini-button" data-delete="'+escapeHTML(p.id)+'">Arsipkan</button>':'')+'</div></article>';
const renderList=(target,data)=>{$(target).innerHTML=data.length?data.map(card).join(''):'<div class="empty">Belum ada paket tersimpan di database.</div>'};
const renderPackages=()=>{const q=($('searchPackages').value||'').toLowerCase();const status=$('filterStatus')?.value||'all';renderList('packageList',items.filter(p=>(p.name+' '+p.category+' '+p.slug).toLowerCase().includes(q)&&(status==='all'||p.status===status)))};
const renderRecent=()=>renderList('recentList',items.slice().sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||''))).slice(0,4));
const renderStats=()=>{$('statTotal').textContent=items.length;$('statDraft').textContent=items.filter(p=>p.status!=='published').length;$('statPhotos').textContent=items.filter(p=>p.imageUrl).length};
const load=async()=>{items=await api('/admin/packages');renderStats();renderRecent();renderPackages()};
const previewImage=()=>{const url=$('imageUrl').value.trim(),box=$('imagePreview');if(!url){box.classList.add('hidden');box.innerHTML='';return}box.classList.remove('hidden');box.innerHTML='<img alt="Pratinjau foto paket" src="'+escapeHTML(url)+'" onerror="this.hidden=true">'};



/* CRM workspace: customer and lead records use the authenticated PostgreSQL APIs. */
const crmNav=document.createElement('button');crmNav.type='button';crmNav.className='side-link';crmNav.dataset.view='crm';crmNav.innerHTML='<span>♙</span> CRM & pelanggan';
const crmDivider=document.createElement('div');crmDivider.className='side-divider';
const crmLabel=document.createElement('div');crmLabel.className='side-label';crmLabel.textContent='PENJUALAN';
const side=document.querySelector('.sidebar');side?.append(crmDivider,crmLabel,crmNav);
const crmView=document.createElement('section');crmView.id='view-crm';crmView.className='view hidden';
crmView.innerHTML='<div class="heading"><div><p class="eyebrow">CUSTOMER RELATIONSHIP MANAGEMENT</p><h1>CRM & Pelanggan</h1><p class="muted">Satu database pelanggan dan pipeline prospek untuk seluruh kanal penjualan.</p></div></div><div class="stats"><article class="stat"><span>Total pelanggan</span><strong id="crmCustomerCount">—</strong><small>Record aktif di database</small></article><article class="stat"><span>Total prospek</span><strong id="crmLeadCount">—</strong><small>Pipeline penjualan</small></article></div><section class="section-card"><div class="section-head"><div><p class="eyebrow">CUSTOMER DATABASE</p><h2>Pelanggan</h2></div><button class="button button-secondary" id="crmAddCustomer">＋ Pelanggan baru</button></div><div class="toolbar"><input id="crmCustomerSearch" type="search" placeholder="Cari nama, email, telepon…"></div><div id="crmCustomerFormWrap" class="hidden"><form id="crmCustomerForm" class="field-grid"><label>Nama lengkap *<input name="full_name" required maxlength="200"></label><label>Email<input name="email" type="email" maxlength="254"></label><label>Nomor telepon<input name="phone" maxlength="40"></label><label>Kode negara<input name="country_code" maxlength="2" placeholder="ID"></label><label>Bahasa<select name="preferred_language"><option value="id">Indonesia</option><option value="en">English</option></select></label><label class="wide">Catatan<textarea name="notes" rows="2" maxlength="5000"></textarea></label><div class="form-actions wide"><button type="button" class="button button-quiet" id="crmCancelCustomer">Batal</button><button class="button button-primary" type="submit">Simpan pelanggan</button></div></form></div><div id="crmCustomers" class="package-list"><div class="empty">Memuat pelanggan…</div></div></section><section class="section-card"><div class="section-head"><div><p class="eyebrow">SALES PIPELINE</p><h2>Prospek / Leads</h2></div><button class="button button-secondary" id="crmAddLead">＋ Prospek baru</button></div><div id="crmLeadFormWrap" class="hidden"><form id="crmLeadForm" class="field-grid"><label>Subjek prospek *<input name="subject" required maxlength="240" placeholder="Permintaan Bedugul Tour"></label><label>Layanan yang diminta<input name="requested_service" maxlength="160"></label><label>Kanal masuk<select name="source_channel"><option value="whatsapp">WhatsApp</option><option value="website">Website</option><option value="instagram">Instagram</option><option value="phone">Telepon</option><option value="walk_in">Walk-in</option><option value="agent">Agen</option><option value="referral">Referral</option><option value="other">Lainnya</option></select></label><label>Tahap<select name="stage"><option value="new">Baru</option><option value="contacted">Sudah dihubungi</option><option value="qualified">Terkualifikasi</option><option value="quotation_sent">Penawaran dikirim</option><option value="negotiating">Negosiasi</option></select></label><div class="form-actions wide"><button type="button" class="button button-quiet" id="crmCancelLead">Batal</button><button class="button button-primary" type="submit">Simpan prospek</button></div></form></div><div id="crmLeads" class="package-list"><div class="empty">Memuat prospek…</div></div></section>';
document.querySelector('.content')?.append(crmView);
const crmApi=async(path,options={})=>api(path,options);
const renderCRM=async()=>{
 const customers=$('crmCustomers'),leads=$('crmLeads');if(!customers||!leads)return;
 try{
  const q=encodeURIComponent(($('crmCustomerSearch')?.value||'').trim());
  const [c,l]=await Promise.all([crmApi('/admin/customers?limit=50&q='+q),crmApi('/admin/leads?limit=50')]);
  $('crmCustomerCount').textContent=String(c.total??c.items?.length??0);$('crmLeadCount').textContent=String(l.total??l.items?.length??0);
   customers.innerHTML=(c.items||[]).map(x=>{const country=x.country_code?(new Intl.DisplayNames(['id'],{type:'region'}).of(x.country_code)||x.country_code):'Negara belum diisi';return '<article class="package-item"><div class="package-info"><b>'+escapeHTML(x.full_name)+'</b><p>'+escapeHTML(x.email||'Email belum diisi')+' · '+escapeHTML(x.phone||'Telepon belum diisi')+' · '+escapeHTML(country)+' · '+escapeHTML(x.preferred_language||'id')+'</p><span class="status">'+escapeHTML(x.status||'active')+'</span><small class="muted">'+(x.member_account_status&&x.member_account_status!=='not_registered'?'Akun member: '+escapeHTML(x.member_account_status)+(x.member_last_login_at?' · Login terakhir '+escapeHTML(new Date(x.member_last_login_at).toLocaleString('id-ID')):' · Belum pernah login'):'Belum membuat akun member')+'</small></div></article>'}).join('')||'<div class="empty">Belum ada pelanggan yang cocok.</div>';
   leads.innerHTML=(l.items||[]).map(x=>'<article class="package-item"><div class="package-info"><b>'+escapeHTML(x.subject)+'</b><p>'+escapeHTML(x.requested_service||'Layanan belum ditentukan')+' · '+escapeHTML(x.source_channel||'')+'</p><span class="status">'+escapeHTML(x.stage||'new')+'</span></div></article>').join('')||'<div class="empty">Belum ada prospek. Tambahkan prospek pertama.</div>';
 }catch(e){customers.innerHTML=leads.innerHTML='<div class="empty">Gagal memuat CRM: '+escapeHTML(e.message)+'</div>'}
};
crmNav.addEventListener('click',renderCRM);
$('crmAddCustomer').addEventListener('click',()=>$('crmCustomerFormWrap').classList.remove('hidden'));
$('crmCancelCustomer').addEventListener('click',()=>$('crmCustomerFormWrap').classList.add('hidden'));
$('crmCustomerSearch').addEventListener('input',()=>{clearTimeout(window.__crmSearchTimer);window.__crmSearchTimer=setTimeout(renderCRM,250)});
$('crmCustomerForm').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());try{await crmApi('/admin/customers',{method:'POST',body:JSON.stringify(data)});e.currentTarget.reset();$('crmCustomerFormWrap').classList.add('hidden');notify('Pelanggan tersimpan di database.');await renderCRM()}catch(err){notify(err.message)}});
$('crmAddLead').addEventListener('click',()=>$('crmLeadFormWrap').classList.remove('hidden'));
$('crmCancelLead').addEventListener('click',()=>$('crmLeadFormWrap').classList.add('hidden'));
$('crmLeadForm').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());data.currency='IDR';try{await crmApi('/admin/leads',{method:'POST',body:JSON.stringify(data)});e.currentTarget.reset();$('crmLeadFormWrap').classList.add('hidden');notify('Prospek tersimpan di database.');await renderCRM()}catch(err){notify(err.message)}});
// Enterprise workspace directory: the backend registry is the source of truth.
const moduleDirectory = [
 ['command','Pusat Kendali','Ringkasan bisnis, indikator, dan pekerjaan prioritas','GET /api/v1/admin/dashboard/structure'],
 ['crm','CRM & Pelanggan','Data pelanggan, prospek, dan tindak lanjut','GET /api/v1/admin/customers · GET /api/v1/admin/leads'],
 ['bookings','Reservasi & Booking','Inquiry lintas kanal, status, dan riwayat','GET /api/v1/admin/bookings'],
 ['packages','Produk & Katalog','Paket tour, layanan, itinerary, FAQ, dan SEO','GET /api/v1/admin/packages'],
 ['pricing','Harga & Promosi','Rate, aturan harga, dan kode promosi','GET /api/v1/admin/promotions'],
 ['fleet','Armada & Aset','Model kendaraan, unit fisik, dan status operasional','GET /api/v1/admin/fleet/models · GET /api/v1/admin/fleet/units'],
  ['operations','Operasional & Dispatch','Jadwal, manifest, dan penugasan layanan','Kontrak backend lanjutan'],
 ['suppliers','Supplier & Mitra','Vendor, guide, hotel, restoran, dan mitra','Kontrak backend lanjutan'],
 ['documents','Dokumen & Invoice','Quotation, invoice komersial, dan receipt','Kontrak backend lanjutan'],
 ['payments','Pembayaran & Settlement','Pembayaran, refund, dan rekonsiliasi','Kontrak backend lanjutan'],
 ['finance','Keuangan & Akuntansi','Kas, bank, hutang-piutang, jurnal, dan laporan','Kontrak backend lanjutan'],
 ['content','Konten & Marketing','Blog, halaman, media, kampanye, dan SEO','Kontrak backend lanjutan'],
 ['automation','Komunikasi & Otomasi','Email, WhatsApp resmi, template, dan antrean','Kontrak backend lanjutan'],
 ['reports','Laporan & BI','Penjualan, margin, utilisasi, dan performa kanal','Kontrak backend lanjutan'],
 ['settings','Pengaturan Sistem','Akun admin dan keamanan akses','POST /api/v1/admin/password']
];
const dirDivider=document.createElement('div');dirDivider.className='side-divider';document.querySelector('.sidebar')?.append(dirDivider);
const dirLabel=document.createElement('div');dirLabel.className='side-label';dirLabel.textContent='MANAJEMEN PERUSAHAAN';document.querySelector('.sidebar')?.append(dirLabel);
const commandNav=document.createElement('button');commandNav.type='button';commandNav.className='side-link';commandNav.dataset.view='command';commandNav.innerHTML='<span>▦</span> Pusat kendali';document.querySelector('.sidebar')?.insertBefore(commandNav,dirDivider);
const directoryView=document.createElement('section');directoryView.id='view-command';directoryView.className='view hidden';
directoryView.innerHTML='<div class="heading"><div><p class="eyebrow">BALI TRANS · BUSINESS OVERVIEW</p><h1>Ringkasan Bisnis</h1><p class="muted">Angka di bawah dihitung langsung dari database produksi. Nilai nol berarti belum ada transaksi tercatat, bukan data contoh.</p><small class="muted" id="dashboardBusinessDate">Memuat tanggal bisnis…</small></div><div class="dashboard-actions"><button class="button button-quiet" id="dashboardLayoutButton">⚙ Atur tampilan</button><button class="button button-quiet" id="dashboardRefresh">↻ Perbarui</button></div></div><section class="section-card dashboard-preferences hidden" id="dashboardPreferencesPanel"><div class="section-head"><div><p class="eyebrow">PREFERENSI DASHBOARD</p><h2>Atur panel yang ditampilkan</h2><p class="muted">Pengaturan tersimpan per akun admin.</p></div></div><form id="dashboardPreferencesForm"><div class="field-grid"><fieldset class="wide"><legend>Kartu ringkasan</legend><div class="preference-checks"><label><input type="checkbox" name="visible_kpis" value="revenue"> Pemasukan bulan ini</label><label><input type="checkbox" name="visible_kpis" value="bookings"> Booking bulan ini</label><label><input type="checkbox" name="visible_kpis" value="action"> Perlu ditindaklanjuti</label><label><input type="checkbox" name="visible_kpis" value="customers"> Database pelanggan</label><label><input type="checkbox" name="visible_kpis" value="member_accounts"> Akun member aktif</label><label><input type="checkbox" name="visible_kpis" value="receivables"> Piutang invoice</label><label><input type="checkbox" name="visible_kpis" value="leads"> Prospek aktif</label></div></fieldset><label>Kepadatan tampilan<select name="density"><option value="comfortable">Nyaman</option><option value="compact">Ringkas</option></select></label><fieldset><legend>Panel tambahan</legend><div class="preference-checks"><label><input type="checkbox" name="show_operations"> Kondisi operasional</label><label><input type="checkbox" name="show_quick_links"> Akses cepat</label><label><input type="checkbox" name="show_modules"> Modul perusahaan</label></div></fieldset><div class="form-actions wide"><span id="dashboardPreferencesStatus" class="save-status">Pilih panel sesuai alur kerja.</span><button class="button button-primary" type="submit">Simpan pengaturan</button></div></div></form></section><div class="stats dashboard-kpis"><article class="stat" data-kpi="revenue"><span>Pemasukan bulan ini</span><strong id="kpiRevenue">—</strong><small id="kpiRevenueUSD">USD 0.00</small></article><article class="stat" data-kpi="bookings"><span>Booking bulan ini</span><strong id="kpiBookings">—</strong><small>Semua kanal masuk</small></article><article class="stat" data-kpi="action"><span>Perlu ditindaklanjuti</span><strong id="kpiAction">—</strong><small>Inquiry / menunggu proses</small></article><article class="stat" data-kpi="customers"><span>Database pelanggan</span><strong id="kpiCustomers">—</strong><small>Profil pelanggan aktif</small></article><article class="stat" data-kpi="member_accounts"><span>Akun member aktif</span><strong id="kpiMemberAccounts">—</strong><small>Pelanggan yang sudah mendaftar</small></article><article class="stat" data-kpi="receivables"><span>Piutang invoice</span><strong id="kpiReceivables">—</strong><small id="kpiReceivablesUSD">USD 0.00 · saldo invoice</small></article><article class="stat" data-kpi="leads"><span>Prospek aktif</span><strong id="kpiLeads">—</strong><small>Pipeline penjualan</small></article></div><div class="grid-two dashboard-secondary"><section class="section-card" data-dashboard-section="operations"><div class="section-head"><div><p class="eyebrow">OPERASIONAL</p><h2>Kondisi hari ini</h2></div></div><div class="dashboard-list"><div><span>Booking mendatang</span><b id="kpiUpcoming">—</b></div><div><span>Armada aktif</span><b id="kpiFleet">—</b></div><div><span>Produk dipublikasikan</span><b id="kpiProducts">—</b></div><div><span>Follow-up jatuh tempo</span><b id="kpiFollowups">—</b></div></div></section><section class="section-card" data-dashboard-section="quick"><div class="section-head"><div><p class="eyebrow">AKSES CEPAT</p><h2>Mulai kelola</h2></div></div><div class="quick-grid dashboard-quick"><button class="quick" data-view="packages"><b>Produk & paket</b><small>Tour, rental, dan aktivitas</small></button><button class="quick" data-view="fleet"><b>Armada</b><small>Model dan unit kendaraan</small></button><button class="quick" data-view="pricing"><b>Harga & promosi</b><small>Modal, harga jual, diskon</small></button><button class="quick" data-view="bookings"><b>Reservasi</b><small>Booking dan status layanan</small></button><button class="quick" data-view="crm"><b>Pelanggan & prospek</b><small>Database dan pipeline</small></button><button class="quick" data-view="settings"><b>Pengaturan</b><small>Akun dan keamanan</small></button></div></section></div><section class="section-card" data-dashboard-section="modules"><div class="section-head"><div><p class="eyebrow">STRUKTUR SISTEM</p><h2>Modul perusahaan</h2><p class="muted">Status berdasarkan kemampuan backend yang benar-benar terpasang.</p></div></div><div class="module-directory" id="moduleDirectoryGrid"></div></section>';
document.querySelector('.content')?.append(directoryView);
const workspaceByModule={command_center:'command',sales_crm:'crm',reservations_commerce:'bookings',product_catalogue:'packages',pricing_promotions:'pricing',fleet_assets:'fleet',system_foundation:'settings'};
const moduleStatusLabel=s=>({live:'Aktif',partial:'Tersedia sebagian',schema_only:'Struktur database tersedia',planned:'Belum dibangun'}[s]||'Perlu verifikasi');
const renderDirectory=async()=>{
 const grid=$('moduleDirectoryGrid');if(!grid)return;
 try{
  const data=await api('/admin/dashboard/structure');
  grid.innerHTML=(data.modules||[]).map(info=>{
   const view=workspaceByModule[info.key],label=moduleStatusLabel(info.status),caps=(info.capabilities||[]).slice(0,4).join(' · ');
   return '<article class="section-card module-card"><div class="section-head"><div><p class="eyebrow">'+escapeHTML(info.group||'MODUL')+'</p><h2>'+escapeHTML(info.name)+'</h2></div><span class="status">'+escapeHTML(label)+'</span></div><p class="muted">'+escapeHTML(info.description)+'</p><small>'+escapeHTML(caps)+'</small>'+(view?'<button class="mini-button" data-view="'+view+'">Buka workspace →</button>':'')+'</article>';
  }).join('');
 }catch(e){grid.innerHTML='<div class="empty">Registry modul belum dapat dimuat: '+escapeHTML(e.message)+'</div>'}
};
const applyDashboardPreferences=p=>{
 const visible=new Set(p.visible_kpis||['revenue','bookings','action','customers','member_accounts','receivables','leads']);
 document.querySelectorAll('[data-kpi]').forEach(el=>{el.hidden=!visible.has(el.dataset.kpi)});
 document.querySelectorAll('[data-dashboard-section]').forEach(el=>{const key=el.dataset.dashboardSection;el.hidden=key==='operations'?!p.show_operations:key==='quick'?!p.show_quick_links:key==='modules'?!p.show_modules:false});
 document.body.classList.toggle('dashboard-compact',p.density==='compact');
};
const loadDashboardPreferences=async()=>{
 const p=await api('/admin/dashboard/preferences');const form=$('dashboardPreferencesForm');
 form.querySelectorAll('input[name="visible_kpis"]').forEach(x=>x.checked=(p.visible_kpis||[]).includes(x.value));
 form.querySelector('input[name="show_operations"]').checked=!!p.show_operations;
 form.querySelector('input[name="show_quick_links"]').checked=!!p.show_quick_links;
 form.querySelector('input[name="show_modules"]').checked=!!p.show_modules;
 form.querySelector('select[name="density"]').value=p.density||'comfortable';
 applyDashboardPreferences(p);
};
$('dashboardLayoutButton').addEventListener('click',async()=>{const panel=$('dashboardPreferencesPanel');panel.classList.toggle('hidden');if(!panel.classList.contains('hidden')){try{await loadDashboardPreferences()}catch(e){$('dashboardPreferencesStatus').textContent=e.message}}});
$('dashboardPreferencesForm').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget,visible_kpis=Array.from(form.querySelectorAll('input[name="visible_kpis"]:checked')).map(x=>x.value);
 const prefs={visible_kpis,show_operations:form.querySelector('input[name="show_operations"]').checked,show_quick_links:form.querySelector('input[name="show_quick_links"]').checked,show_modules:form.querySelector('input[name="show_modules"]').checked,density:form.querySelector('select[name="density"]').value};
 const button=form.querySelector('button[type="submit"]');button.disabled=true;
 try{const saved=await api('/admin/dashboard/preferences',{method:'PUT',body:JSON.stringify(prefs)});applyDashboardPreferences(saved);$('dashboardPreferencesStatus').textContent='Pengaturan dashboard tersimpan.';notify('Tampilan dashboard diperbarui.')}catch(err){$('dashboardPreferencesStatus').textContent=err.message;notify(err.message)}finally{button.disabled=false}
});
const formatDashboardMoney=v=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(v||0));
const formatDashboardUSD=v=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(Number(v||0));
const loadDashboard=async()=>{
 const d=await api('/admin/dashboard/summary');
 $('dashboardBusinessDate').textContent='Tanggal bisnis Bali · '+new Intl.DateTimeFormat('id-ID',{dateStyle:'full',timeZone:'Asia/Makassar'}).format(new Date(d.business_date+'T12:00:00+08:00'));
 $('kpiRevenue').textContent=formatDashboardMoney(d.revenue_month);$('kpiRevenueUSD').textContent=formatDashboardUSD(d.revenue_month_usd)+' · pembayaran USD';
 $('kpiBookings').textContent=Number(d.bookings_month||0).toLocaleString('id-ID');
 $('kpiAction').textContent=Number(d.bookings_need_action||0).toLocaleString('id-ID');
 $('kpiCustomers').textContent=Number(d.customers||0).toLocaleString('id-ID');
 $('kpiMemberAccounts').textContent=Number(d.member_accounts||0).toLocaleString('id-ID');
 $('kpiReceivables').textContent=formatDashboardMoney(d.outstanding_invoices);$('kpiReceivablesUSD').textContent=formatDashboardUSD(d.outstanding_invoices_usd)+' · saldo invoice USD';
 $('kpiLeads').textContent=Number(d.leads_open||0).toLocaleString('id-ID');
 $('kpiUpcoming').textContent=Number(d.bookings_upcoming||0).toLocaleString('id-ID');
 $('kpiFleet').textContent=Number(d.active_fleet_units||0).toLocaleString('id-ID');
 $('kpiProducts').textContent=Number(d.published_products||0).toLocaleString('id-ID');
 $('kpiFollowups').textContent=Number(d.follow_ups_due||0).toLocaleString('id-ID');
};
commandNav.addEventListener('click',()=>{renderDirectory();loadDashboard().catch(e=>notify(e.message))});
$('dashboardRefresh')?.addEventListener('click',()=>Promise.all([renderDirectory(),loadDashboard(),loadDashboardPreferences()]).then(()=>notify('Ringkasan diperbarui.')).catch(e=>notify(e.message)));

// Shared product catalogue workspace: internal cost is private; only sell and compare-at prices are public.
const catalogNav=document.createElement('button');catalogNav.type='button';catalogNav.className='side-link';catalogNav.dataset.view='catalog';catalogNav.innerHTML='<span>▧</span> Katalog produk';
const catalogDivider=document.createElement('div');catalogDivider.className='side-divider';document.querySelector('.sidebar')?.append(catalogDivider,catalogNav);
const catalogView=document.createElement('section');catalogView.id='view-catalog';catalogView.className='view hidden';
catalogView.innerHTML='<div class="heading"><div><p class="eyebrow">PRODUCT & SERVICE MANAGEMENT</p><h1>Katalog produk</h1><p class="muted">Buat layanan baru sekali, simpan modal internal, tentukan harga jual dan harga coret, lalu publikasikan.</p></div><button class="button button-quiet" id="catalogReload">↻ Muat ulang</button></div><section class="section-card"><div class="section-head"><div><p class="eyebrow">PRODUK BARU</p><h2>Tambah produk / aktivitas</h2></div></div><form id="catalogProductForm" class="workspace-form"><div class="field-grid"><label>Jenis produk<select name="product_type" id="catalogType"><option value="activity">Aktivitas</option><option value="one_day_tour">One Day Tour</option><option value="multi_day_tour">Paket Multi-Day</option><option value="private_tour">Private Tour</option><option value="car_rental">Rental mobil</option><option value="airport_transfer">Airport Transfer</option><option value="port_transfer">Port Transfer</option><option value="intercity_transfer">Intercity Transfer</option></select></label><label>Kategori produk<select name="category_id" id="catalogCategory"><option value="">Memuat kategori…</option></select><small>Contoh: Activity / Watersport / Banana Boat.</small><button type="button" class="mini-button" id="catalogAddCategory">＋ Kategori baru</button></label><label id="catalogFleetModelWrap" class="wide hidden">Model armada terkait<select name="fleet_vehicle_model_id" id="catalogFleetModel"><option value="">Pilih model armada aktif</option></select></label><label class="wide">Nama produk *<input name="name" id="catalogName" required maxlength="200" placeholder="Banana Boat"></label><label>Slug URL *<input name="slug" id="catalogSlug" required pattern="[a-z0-9-]+" placeholder="banana-boat"></label><label>Nama pilihan harga<input name="rate_label" required maxlength="120" value="Harga reguler" placeholder="Per orang"></label><label class="wide">Ringkasan publik<textarea name="summary" maxlength="500" rows="2" placeholder="Ringkasan yang boleh dilihat calon pelanggan"></textarea></label><label class="wide">Deskripsi produk<textarea name="description" rows="3" placeholder="Informasi lengkap untuk halaman detail produk"></textarea></label></div><div class="catalog-economics"><p class="eyebrow">HARGA & BIAYA INTERNAL</p><div class="field-grid"><label>Harga modal / biaya supplier (Rp) *<input name="cost_amount" type="number" min="0" step="0.01" required placeholder="80000"></label><label>Biaya operasional tambahan (Rp)<input name="operational_cost_amount" type="number" min="0" step="0.01" value="0" placeholder="0"></label><label>Harga jual (Rp) *<input name="amount" type="number" min="0" step="0.01" required placeholder="100000"></label><label>Harga coret / harga normal (opsional)<input name="compare_at_amount" type="number" min="0" step="0.01" placeholder="120000"></label><label>Satuan harga<select name="rate_unit"><option value="per_person">Per orang</option><option value="per_trip">Per trip</option><option value="per_package">Per paket</option><option value="per_vehicle">Per kendaraan</option><option value="per_day">Per hari</option></select></label><label>Mata uang<select name="currency"><option value="IDR">IDR</option><option value="USD">USD</option></select></label></div><div id="catalogMarginPreview" class="catalog-margin">Isi modal dan harga jual untuk menghitung estimasi margin.</div><p class="muted">Modal dan margin hanya tersimpan untuk admin. Endpoint katalog publik hanya mengirim harga jual dan harga coret.</p></div><div class="form-actions"><span id="catalogSaveStatus" class="save-status">Produk baru akan disimpan sebagai draft.</span><button class="button button-secondary" type="submit" data-publish="false">Simpan draft</button><button class="button button-primary" type="submit" data-publish="true">Simpan & publikasikan</button></div></form><div id="catalogCategoryFormWrap" class="hidden"><form id="catalogCategoryForm" class="field-grid"><label>Nama kategori<input name="name" id="catalogCategoryName" required maxlength="100" placeholder="Watersport"></label><label>Slug<input name="slug" id="catalogCategorySlug" required pattern="[a-z0-9-]+" placeholder="watersport"></label><label>Kategori induk<select name="parent_id" id="catalogCategoryParent"><option value="">Kategori utama</option></select></label><label class="wide">Deskripsi<input name="description" maxlength="500" placeholder="Jenis aktivitas dan pengalaman"></label><div class="form-actions wide"><button type="button" class="button button-quiet" id="catalogCancelCategory">Batal</button><button type="submit" class="button button-secondary">Simpan kategori</button></div></form></div></section><section class="section-card"><div class="section-head"><div><p class="eyebrow">DATABASE KATALOG</p><h2>Produk tersimpan</h2></div></div><div id="catalogProductList" class="table-wrap"><div class="empty">Memuat katalog…</div></div></section>';
document.querySelector('.content')?.append(catalogView);
const formatCatalogMoney=(v,currency='IDR')=>new Intl.NumberFormat('id-ID',{style:'currency',currency,maximumFractionDigits:2}).format(Number(v||0));
const loadCatalogCategories=async()=>{
 const d=await api('/admin/catalog/categories');const rows=d.items||[];const byId=Object.fromEntries(rows.map(x=>[x.id,x]));
 $('catalogCategory').innerHTML='<option value="">Pilih kategori</option>'+rows.filter(x=>rows.some(y=>y.parent_id===x.id)===false).filter(x=>!!x.parent_id).map(x=>{const parent=byId[x.parent_id];return '<option value="'+escapeHTML(x.id)+'">'+escapeHTML(parent?parent.name+' / '+x.name:x.name)+'</option>'}).join('');
 $('catalogCategoryParent').innerHTML='<option value="">Kategori utama</option>'+rows.filter(x=>!x.parent_id).map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML(x.name)+'</option>').join('');
};
const loadCatalogFleetModels=async()=>{
 const d=await api('/admin/fleet/models?status=active');const rows=d.items||[];
 $('catalogFleetModel').innerHTML='<option value="">Pilih model armada aktif</option>'+rows.map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML([x.make,x.model,x.variant,x.model_year].filter(Boolean).join(' '))+'</option>').join('');
};
$('catalogAddCategory').addEventListener('click',()=>$('catalogCategoryFormWrap').classList.remove('hidden'));
$('catalogCancelCategory').addEventListener('click',()=>$('catalogCategoryFormWrap').classList.add('hidden'));
$('catalogCategoryName').addEventListener('input',()=>{$('catalogCategorySlug').value=$('catalogCategoryName').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});
$('catalogCategoryForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('name')||'').trim(),slug=String(f.get('slug')||'').trim();const button=e.submitter;button.disabled=true;try{await api('/admin/catalog/categories',{method:'POST',body:JSON.stringify({name,slug,parent_id:String(f.get('parent_id')||''),description:String(f.get('description')||'')})});e.currentTarget.reset();$('catalogCategoryFormWrap').classList.add('hidden');await loadCatalogCategories();$('catalogCategory').value='';notify('Kategori baru berhasil disimpan.')}catch(err){notify(err.message)}finally{button.disabled=false}});
const loadCatalogProducts=async()=>{
 const d=await api('/admin/catalog/products?limit=30');const rows=d.items||[];
 const details=await Promise.all(rows.map(async x=>{try{return await api('/admin/catalog/products/'+encodeURIComponent(x.id))}catch{return null}}));
 $('catalogProductList').innerHTML=rows.length?'<table class="workspace-table"><thead><tr><th>Produk / kategori</th><th>Modal</th><th>Operasional</th><th>Harga jual</th><th>Harga coret</th><th>Laba kotor</th><th>Status</th></tr></thead><tbody>'+rows.map((x,i)=>{const detail=details[i],rate=detail?.rates?.[0],cost=rate?.cost_amount===''||rate?.cost_amount==null?null:Number(rate.cost_amount),operational=Number(rate?.operational_cost_amount||0),amount=rate?Number(rate.amount):null,compare=rate?.compare_at_amount?Number(rate.compare_at_amount):null,currency=rate?.currency||'IDR',margin=cost!==null&&amount!==null?amount-cost-operational:null,cats=(detail?.categories||[]).map(z=>z.name).join(' / ');return '<tr><td><b>'+escapeHTML(x.name)+'</b><small>'+escapeHTML(cats||x.product_type)+' · '+escapeHTML(x.slug)+'</small></td><td>'+(cost===null?'Belum diisi':formatCatalogMoney(cost,currency))+'</td><td>'+formatCatalogMoney(operational,currency)+'</td><td>'+(amount===null?'—':formatCatalogMoney(amount,currency))+'</td><td>'+(compare===null?'—':formatCatalogMoney(compare,currency))+'</td><td>'+(margin===null?'—':formatCatalogMoney(margin,currency))+'</td><td><span class="status">'+escapeHTML(x.status)+'</span></td></tr>'}).join('')+'</tbody></table>':'<div class="empty">Belum ada produk katalog. Tambahkan produk pertama dari formulir di atas.</div>';
};
const loadCatalog=async()=>{try{await Promise.all([loadCatalogCategories(),loadCatalogFleetModels(),loadCatalogProducts()])}catch(e){$('catalogProductList').innerHTML='<div class="empty">'+escapeHTML(e.message)+'</div>'}};
catalogNav.addEventListener('click',loadCatalog);
$('catalogReload').addEventListener('click',()=>loadCatalog().then(()=>notify('Katalog diperbarui.')));
$('catalogType').addEventListener('change',e=>{$('catalogCategory').disabled=e.target.value!=='activity';$('catalogFleetModelWrap').classList.toggle('hidden',e.target.value!=='car_rental')});
$('catalogName').addEventListener('input',()=>{$('catalogSlug').value=$('catalogName').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});
const updateCatalogMargin=()=>{const f=new FormData($('catalogProductForm')),cost=Number(f.get('cost_amount')),operational=Number(f.get('operational_cost_amount')||0),price=Number(f.get('amount')),currency=String(f.get('currency')||'IDR'),el=$('catalogMarginPreview');if(!f.get('cost_amount')||!f.get('amount')){el.textContent='Isi modal dan harga jual untuk menghitung estimasi margin.';return}const margin=price-cost-operational,percent=price>0?margin/price*100:0;el.textContent='Estimasi laba setelah modal & operasional: '+formatCatalogMoney(margin,currency)+' · Margin '+percent.toFixed(1)+'%';el.dataset.negative=String(margin<0)};
$('catalogProductForm').addEventListener('input',e=>{if(['cost_amount','operational_cost_amount','amount'].includes(e.target.name))updateCatalogMargin()});
$('catalogProductForm').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget,f=new FormData(form),button=e.submitter,publish=button?.dataset.publish==='true';
 const type=String(f.get('product_type')),category=String(f.get('category_id')||''),name=String(f.get('name')||'').trim(),slug=String(f.get('slug')||'').trim(),price=Number(f.get('amount')),cost=Number(f.get('cost_amount')),operational=Number(f.get('operational_cost_amount')||0),compare=String(f.get('compare_at_amount')||'');
 if(type==='activity'&&!category){notify('Pilih kategori aktivitas, misalnya Activity / Watersport.');return}const fleetModel=String(f.get('fleet_vehicle_model_id')||'');if(type==='car_rental'&&!fleetModel){notify('Pilih model armada untuk produk rental mobil.');return}
 if(compare&&Number(compare)<=price){notify('Harga coret harus lebih tinggi daripada harga jual.');return}
 if(!Number.isFinite(price)||!Number.isFinite(cost)||!Number.isFinite(operational)||price<0||cost<0||operational<0){notify('Modal dan harga jual harus berupa nominal yang valid.');return}
 button.disabled=true;$('catalogSaveStatus').textContent='Menyimpan produk dan rate…';
 try{
  const product=await api('/admin/catalog/products',{method:'POST',body:JSON.stringify({product_type:type,category_ids:category?[category]:[],fleet_vehicle_model_id:fleetModel,slug,name,summary:String(f.get('summary')||''),content:{description:String(f.get('description')||'')},itinerary_days:[],faqs:[],seo:{meta_title:name,meta_description:String(f.get('summary')||''),robots_directive:'noindex,nofollow',structured_data:{}}})});
  await api('/admin/catalog/products/'+encodeURIComponent(product.product.id)+'/rates',{method:'POST',body:JSON.stringify({label:String(f.get('rate_label')||'Harga reguler'),amount:String(f.get('amount')),cost_amount:String(f.get('cost_amount')),operational_cost_amount:String(f.get('operational_cost_amount')||'0'),compare_at_amount:compare,currency:String(f.get('currency')||'IDR'),rate_unit:String(f.get('rate_unit')||'per_person')})});
  if(publish)await api('/admin/catalog/products/'+encodeURIComponent(product.product.id)+'/publish',{method:'POST'});
  $('catalogSaveStatus').textContent=publish?'Produk sudah dipublikasikan.':'Draft tersimpan di database.';
  notify(publish?'Produk berhasil dipublikasikan.':'Draft produk berhasil disimpan.');
  form.reset();$('catalogSlug').value='';updateCatalogMargin();await loadCatalog();
 }catch(err){$('catalogSaveStatus').textContent=err.message||'Gagal menyimpan produk.';notify(err.message||'Gagal menyimpan produk.')}finally{button.disabled=false}
});
// Real account settings: password is changed against the authenticated database account.
const settingsNav=document.createElement('button');settingsNav.type='button';settingsNav.className='side-link';settingsNav.dataset.view='settings';settingsNav.innerHTML='<span>⚙</span> Pengaturan akun';
document.querySelector('.sidebar')?.append(settingsNav);
const settingsView=document.createElement('section');settingsView.id='view-settings';settingsView.className='view hidden';
settingsView.innerHTML='<div class="heading"><div><p class="eyebrow">SISTEM & KEAMANAN</p><h1>Pengaturan akun</h1><p class="muted">Ubah password akun admin yang tersimpan aman dalam database.</p></div></div><section class="form-card"><div class="form-title"><span>01</span><div><h2>Ganti password</h2><p>Gunakan password unik minimal 14 karakter. Sesi admin lain akan dicabut setelah perubahan.</p></div></div><form id="changePasswordForm" class="field-grid"><label class="wide">Password saat ini<input name="currentPassword" type="password" autocomplete="current-password" required></label><label>Password baru<input name="newPassword" type="password" minlength="14" autocomplete="new-password" required></label><label>Ulangi password baru<input name="confirmPassword" type="password" minlength="14" autocomplete="new-password" required></label><div class="wide form-actions"><span id="passwordStatus" class="save-status">Password tidak pernah ditampilkan kembali.</span><button class="button button-primary" type="submit">Simpan password baru</button></div></form></section><section class="form-card"><div class="form-title"><span>02</span><div><h2>Status koneksi</h2><p>Informasi sesi dan koneksi database.</p></div></div><p class="muted" id="systemConnectionStatus">Memeriksa sesi admin…</p></section>';
document.querySelector('.content')?.append(settingsView);
const loadSettings=async()=>{try{const me=await api('/admin/me');$('systemConnectionStatus').textContent='Sesi admin aktif · ID '+String(me.id||'').slice(0,8)+'… · API server terhubung'}catch(e){$('systemConnectionStatus').textContent='Sesi tidak aktif. Silakan masuk kembali.'}};
document.addEventListener('click',e=>{if(e.target.closest('[data-view="settings"]'))loadSettings()});
$('changePasswordForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget,fd=new FormData(f),currentPassword=String(fd.get('currentPassword')||''),newPassword=String(fd.get('newPassword')||''),confirmPassword=String(fd.get('confirmPassword')||''),status=$('passwordStatus');if(newPassword!==confirmPassword){status.textContent='Konfirmasi password tidak sama.';return}if(newPassword.length<14){status.textContent='Password minimal 14 karakter.';return}const button=f.querySelector('button[type="submit"]');button.disabled=true;status.textContent='Menyimpan password…';try{await api('/admin/password',{method:'POST',body:JSON.stringify({currentPassword,newPassword})});f.reset();status.textContent='Password berhasil diubah. Gunakan password baru pada login berikutnya.';notify('Password admin berhasil diperbarui.')}catch(err){status.textContent=err.message||'Password gagal diubah.'}finally{button.disabled=false}});

// Mobile navigation uses a compact drawer instead of a horizontal carousel.
const menuButton=document.querySelector('.menu-toggle')||document.createElement('button');menuButton.type='button';menuButton.className='menu-toggle';menuButton.setAttribute('aria-label','Buka menu navigasi');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';
if(!menuButton.isConnected)document.querySelector('.topbar')?.insertBefore(menuButton,document.querySelector('.top-actions'));
const syncMenuButtonVisibility=()=>{menuButton.style.display=window.matchMedia('(max-width:700px)').matches?'inline-grid':''};syncMenuButtonVisibility();window.addEventListener('resize',syncMenuButtonVisibility);
const menuScrim=document.createElement('button');menuScrim.type='button';menuScrim.className='menu-scrim';menuScrim.setAttribute('aria-label','Tutup menu');document.body.append(menuScrim);
const closeMobileMenu=()=>{document.body.classList.remove('sidebar-open');menuButton.setAttribute('aria-expanded','false')};
menuButton.addEventListener('click',()=>{const open=document.body.classList.toggle('sidebar-open');menuButton.setAttribute('aria-expanded',String(open))});
menuScrim.addEventListener('click',closeMobileMenu);
document.querySelector('.sidebar')?.addEventListener('click',e=>{if(e.target.closest('[data-view]'))closeMobileMenu()});
const exportData=()=>{const blob=new Blob([JSON.stringify({format:'bali-trans-cms-backup',version:1,exportedAt:new Date().toISOString(),packages:items},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bali-trans-cms-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();URL.revokeObjectURL(a.href);notify('Backup database diunduh.')};
const save=async event=>{event.preventDefault();if(busy)return;const p=collect(),error=valid(p);if(error){notify(error);return}busy=true;try{if(p.id){await api('/admin/packages/'+encodeURIComponent(p.id),{method:'PUT',body:JSON.stringify(p)})}else{const created=await api('/admin/packages',{method:'POST',body:JSON.stringify(p)});p.id=created.id}$('saveStatus').textContent='Tersimpan di database server';await load();notify('Paket berhasil disimpan ke database.');view('packages')}catch(e){notify(e.message||'Gagal menyimpan paket.')}finally{busy=false}};
$('apiLoginForm').addEventListener('submit',async event=>{event.preventDefault();const error=$('apiLoginError');error.textContent='';error.setAttribute('aria-live','polite');const button=event.submitter;button.disabled=true;try{await api('/admin/login',{method:'POST',body:JSON.stringify({username:$('apiUsername').value.trim(),password:$('apiPassword').value})});$('apiPassword').value='';showApp();await load();view('command');await Promise.all([renderDirectory(),loadDashboard(),loadDashboardPreferences()]);window.dispatchEvent(new Event('bali:admin-ready'))}catch(e){error.textContent=e.name==='TimeoutError'?'Server CMS tidak merespons dalam 12 detik. Periksa koneksi server lalu coba lagi.':(e.message||'Login gagal.')}finally{button.disabled=false}});
const logout=document.createElement('button');logout.type='button';logout.className='button button-quiet';logout.textContent='Keluar';logout.addEventListener('click',async()=>{try{await api('/admin/logout',{method:'POST'})}catch{}items=[];showGate();window.dispatchEvent(new Event('bali:admin-logout'))});document.querySelector('.top-actions')?.append(logout);
document.addEventListener('click',async event=>{
 const v=event.target.closest('[data-view]');if(v){if(v.dataset.view==='editor')clearForm();view(v.dataset.view);return}
 const n=event.target.closest('[data-action="new"]');if(n){clearForm();view('editor');window.scrollTo(0,0);return}
 const ed=event.target.closest('[data-edit]');if(ed){edit(ed.dataset.edit);return}
 const pub=event.target.closest('[data-publish]');if(pub&&confirm('Publikasikan paket ini ke website?')){try{await api('/admin/packages/'+encodeURIComponent(pub.dataset.publish)+'/publish',{method:'POST'});await load();notify('Paket berhasil dipublikasikan.')}catch(e){notify(e.message||'Paket belum memenuhi syarat publikasi.')}return}
 const unpub=event.target.closest('[data-unpublish]');if(unpub&&confirm('Tarik paket ini dari website?')){try{await api('/admin/packages/'+encodeURIComponent(unpub.dataset.unpublish)+'/unpublish',{method:'POST'});await load();notify('Paket ditarik dari publikasi dan disimpan sebagai draft.')}catch(e){notify(e.message)}return}
 const del=event.target.closest('[data-delete]');if(del&&confirm('Arsipkan paket ini? Data tidak dihapus permanen.')){try{await api('/admin/packages/'+encodeURIComponent(del.dataset.delete),{method:'DELETE'});await load();notify('Paket diarsipkan.')}catch(e){notify(e.message)}}
});
$('packageForm').addEventListener('submit',save);
$('addPrice').addEventListener('click',()=>$('priceRows').append(repeatRow('price')));
$('addStop').addEventListener('click',()=>$('itineraryRows').append(repeatRow('stop')));
$('name').addEventListener('input',()=>{if(!$('slug').dataset.manual)$('slug').value=$('name').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});
$('slug').addEventListener('input',()=>{$('slug').dataset.manual='1';$('slug').value=$('slug').value.toLowerCase().replace(/[^a-z0-9-]/g,'').replace(/-+/g,'-')});
$('imageUrl').addEventListener('change',previewImage);
$('searchPackages').addEventListener('input',renderPackages);
$('filterStatus')?.addEventListener('change',renderPackages);
['exportTop','exportSide','quickBackup'].forEach(id=>$(id)?.addEventListener('click',exportData));
$('importButton')?.setAttribute('disabled','disabled');
$('importButton')?.setAttribute('title','Impor data akan diaktifkan setelah mekanisme migrasi tervalidasi');
(async()=>{try{await api('/admin/me');showApp();await load();view('command');await renderDirectory();window.dispatchEvent(new Event('bali:admin-ready'))}catch(e){showGate();if(e.name==='TimeoutError')$('apiLoginError').textContent='Server CMS belum merespons. Form login tetap tersedia; coba lagi setelah server aktif.';else if(e.status&&e.status!==401)$('apiLoginError').textContent=e.message||'Server CMS belum siap.'}finally{if(loginButton)loginButton.disabled=false;window.__BALI_ADMIN_BOOT_COMPLETE=true}})();
})();