(()=>{'use strict';
if(!window.BALI_TRANS_API_MODE)return;
// Production dashboard uses the canonical server-backed catalogue workspace.
// Hide the legacy browser/local package editor to avoid a second product source.
document.querySelectorAll('.sidebar [data-view="packages"],.sidebar [data-view="editor"],#view-packages,#view-editor,#exportTop,#exportSide,#importButton,#importFile').forEach(el=>{el.hidden=true;el.style.display='none'});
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
 const requestOptions={...options,method,headers,credentials:'same-origin'};if(!requestOptions.signal&&typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function')requestOptions.signal=AbortSignal.timeout(12000);const response=await fetch('/api/v1'+path,requestOptions);
 if(response.status===204)return null;
 const type=response.headers.get('content-type')||'';
 const body=type.includes('application/json')?await response.json():null;
 if(!response.ok){const error=new Error(body?.error||'Permintaan gagal.');error.status=response.status;throw error}
 if(!['GET','HEAD','OPTIONS'].includes(method))window.dispatchEvent(new Event('bali:dashboard-refresh'));
 return body;
};
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const notify=message=>{const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)};
const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(value||0));
const gate=document.createElement('section');
gate.id='apiAuthGate';gate.className='api-auth-gate';
gate.innerHTML='<form id="apiLoginForm" class="api-login-card"><div class="api-login-mark">BT</div><p class="eyebrow">BALI TRANS · ADMIN</p><h1>Masuk ke CMS</h1><p class="muted">Gunakan akun admin untuk mengelola data yang tersimpan di server.</p><label>Username<input id="apiUsername" name="username" autocomplete="username" required></label><label>Password<input id="apiPassword" name="password" type="password" autocomplete="current-password" required></label><p id="apiLoginError" class="api-login-error" role="alert"></p><button class="button button-primary" type="submit">Masuk</button></form>';
document.body.prepend(gate);
const loginButton=gate.querySelector('button[type="submit"]');
const loginStatus=document.createElement('p');loginStatus.id='apiLoginStatus';loginStatus.className='api-login-status';loginStatus.setAttribute('role','status');loginStatus.textContent='Memeriksa sesi masuk…';gate.querySelector('.api-login-card').insertBefore(loginStatus,loginButton);
if(loginButton){loginButton.disabled=false;loginButton.textContent='Masuk';loginButton.setAttribute('aria-describedby','apiLoginStatus');}
document.body.classList.add('api-locked');
const showGate=()=>{document.body.classList.add('api-locked');gate.hidden=false};
const showApp=()=>{document.body.classList.remove('api-locked');gate.hidden=true};
const view=name=>{document.querySelectorAll('.view').forEach(el=>el.classList.toggle('hidden',el.id!=='view-'+name));document.querySelectorAll('.side-link[data-view]').forEach(el=>el.classList.toggle('active',el.dataset.view===name));if(name==='overview')renderRecent();if(name==='packages')renderPackages()};
const loginForm=gate.querySelector('#apiLoginForm');
const usernameField=gate.querySelector('#apiUsername'),passwordField=gate.querySelector('#apiPassword'),loginError=gate.querySelector('#apiLoginError');
let loginSubmitting=false;
const setLoginError=(message,invalid=false)=>{loginError.textContent=message;loginError.hidden=!message;[usernameField,passwordField].forEach(field=>{field.setAttribute('aria-invalid',invalid?'true':'false');field.classList.toggle('is-invalid',invalid)})};
[usernameField,passwordField].forEach(field=>field.addEventListener('input',()=>setLoginError('')));
loginForm.addEventListener('submit',async event=>{
 event.preventDefault();
 if(loginSubmitting)return;
 setLoginError('');
 const username=usernameField.value.trim(),password=passwordField.value;
 if(!username||!password){setLoginError('Username dan password wajib diisi.');(!username?usernameField:passwordField).focus();return}
 const button=loginForm.querySelector('button[type="submit"]');
 loginSubmitting=true;button.disabled=true;button.textContent='Memeriksa…';loginForm.setAttribute('aria-busy','true');
 try{
  await api('/admin/login',{method:'POST',body:JSON.stringify({username,password})});
  passwordField.value='';
  await api('/admin/me');
  showApp();
  loginStatus.textContent='Sesi Owner aktif. Memuat dashboard…';loginStatus.hidden=false;
  try{await load();view('command');await renderDirectory();window.dispatchEvent(new Event('bali:admin-ready'));loginStatus.hidden=true}
  catch(loadError){view('command');loginStatus.hidden=true;notify('Login berhasil. Dashboard terbuka, tetapi sebagian data gagal dimuat: '+(loadError.message||'coba perbarui.'))}
 }catch(e){
  showGate();
  if(e.status===401)setLoginError('Sesi belum terbentuk setelah login. Silakan coba sekali lagi.',true);
  else if(e.status===429)setLoginError('Terlalu banyak percobaan. Tunggu 15 menit sebelum mencoba kembali.');
  else if(e.status===503)setLoginError('Layanan login sedang tidak tersedia. Coba beberapa saat lagi.');
  else if(e.name==='TimeoutError'||e.name==='AbortError')setLoginError('Server tidak merespons. Periksa koneksi lalu coba lagi.');
  else setLoginError(e.message||'Login gagal. Silakan coba lagi.');
 }finally{loginSubmitting=false;button.disabled=false;button.textContent='Masuk';loginForm.removeAttribute('aria-busy')}
});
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
const commandNav=document.createElement('button');commandNav.type='button';commandNav.className='side-link';commandNav.dataset.view='business-overview';commandNav.innerHTML='<span>▦</span> Pusat kendali';document.querySelector('.sidebar')?.insertBefore(commandNav,dirDivider);
const directoryView=document.createElement('section');directoryView.id='view-business-overview';directoryView.className='view hidden';
directoryView.innerHTML='<div class="heading"><div><p class="eyebrow">BALI TRANS · BUSINESS OVERVIEW</p><h1>Ringkasan Bisnis</h1><p class="muted">Angka di bawah dihitung langsung dari database produksi. Nilai nol berarti belum ada transaksi tercatat, bukan data contoh.</p><small class="muted" id="dashboardBusinessDate">Memuat tanggal bisnis…</small></div><div class="dashboard-actions"><button class="button button-quiet" id="dashboardLayoutButton">⚙ Atur tampilan</button><button class="button button-quiet" id="dashboardRefresh">↻ Perbarui</button></div></div><section class="section-card dashboard-preferences hidden" id="dashboardPreferencesPanel"><div class="section-head"><div><p class="eyebrow">PREFERENSI DASHBOARD</p><h2>Atur panel yang ditampilkan</h2><p class="muted">Pengaturan tersimpan per akun admin.</p></div></div><form id="dashboardPreferencesForm"><div class="field-grid"><fieldset class="wide"><legend>Kartu ringkasan</legend><div class="preference-checks"><label><input type="checkbox" name="visible_kpis" value="revenue"> Pemasukan bulan ini</label><label><input type="checkbox" name="visible_kpis" value="bookings"> Booking bulan ini</label><label><input type="checkbox" name="visible_kpis" value="action"> Perlu ditindaklanjuti</label><label><input type="checkbox" name="visible_kpis" value="customers"> Database pelanggan</label><label><input type="checkbox" name="visible_kpis" value="member_accounts"> Akun member aktif</label><label><input type="checkbox" name="visible_kpis" value="receivables"> Piutang invoice</label><label><input type="checkbox" name="visible_kpis" value="leads"> Prospek aktif</label></div></fieldset><label>Kepadatan tampilan<select name="density"><option value="comfortable">Nyaman</option><option value="compact">Ringkas</option></select></label><fieldset><legend>Panel tambahan</legend><div class="preference-checks"><label><input type="checkbox" name="show_operations"> Kondisi operasional</label><label><input type="checkbox" name="show_quick_links"> Akses cepat</label><label><input type="checkbox" name="show_modules"> Modul perusahaan</label></div></fieldset><div class="form-actions wide"><span id="dashboardPreferencesStatus" class="save-status">Pilih panel sesuai alur kerja.</span><button class="button button-primary" type="submit">Simpan pengaturan</button></div></div></form></section><div class="stats dashboard-kpis"><article class="stat" data-kpi="revenue"><span>Pemasukan bulan ini</span><strong id="kpiRevenue">—</strong><small id="kpiRevenueUSD">USD 0.00</small></article><article class="stat" data-kpi="bookings"><span>Booking bulan ini</span><strong id="kpiBookings">—</strong><small>Semua kanal masuk</small></article><article class="stat" data-kpi="action"><span>Perlu ditindaklanjuti</span><strong id="kpiAction">—</strong><small>Inquiry / menunggu proses</small></article><article class="stat" data-kpi="customers"><span>Database pelanggan</span><strong id="kpiCustomers">—</strong><small>Profil pelanggan aktif</small></article><article class="stat" data-kpi="member_accounts"><span>Akun member aktif</span><strong id="kpiMemberAccounts">—</strong><small>Pelanggan yang sudah mendaftar</small></article><article class="stat" data-kpi="receivables"><span>Piutang invoice</span><strong id="kpiReceivables">—</strong><small id="kpiReceivablesUSD">USD 0.00 · saldo invoice</small></article><article class="stat" data-kpi="leads"><span>Prospek aktif</span><strong id="kpiLeads">—</strong><small>Pipeline penjualan</small></article></div><div class="grid-two dashboard-secondary"><section class="section-card" data-dashboard-section="operations"><div class="section-head"><div><p class="eyebrow">OPERASIONAL</p><h2>Kondisi hari ini</h2></div></div><div class="dashboard-list"><div><span>Booking mendatang</span><b id="kpiUpcoming">—</b></div><div><span>Armada aktif</span><b id="kpiFleet">—</b></div><div><span>Produk dipublikasikan</span><b id="kpiProducts">—</b></div><div><span>Follow-up jatuh tempo</span><b id="kpiFollowups">—</b></div></div></section><section class="section-card" data-dashboard-section="quick"><div class="section-head"><div><p class="eyebrow">AKSES CEPAT</p><h2>Mulai kelola</h2></div></div><div class="quick-grid dashboard-quick"><button class="quick" data-view="catalog"><b>CMS & produk</b><small>Produk, layanan, itinerary, foto, dan harga usulan</small></button><button class="quick" data-view="fleet"><b>Armada</b><small>Model dan unit kendaraan</small></button><button class="quick" data-view="pricing"><b>Harga & promosi</b><small>Modal, harga jual, diskon</small></button><button class="quick" data-view="bookings"><b>Reservasi</b><small>Booking dan status layanan</small></button><button class="quick" data-view="crm"><b>Pelanggan & prospek</b><small>Database dan pipeline</small></button><button class="quick" data-view="settings"><b>Pengaturan</b><small>Akun dan keamanan</small></button></div></section></div><section class="section-card" data-dashboard-section="modules"><div class="section-head"><div><p class="eyebrow">STRUKTUR SISTEM</p><h2>Modul perusahaan</h2><p class="muted">Status berdasarkan kemampuan backend yang benar-benar terpasang.</p></div></div><div class="module-directory" id="moduleDirectoryGrid"></div></section>';
document.querySelector('.content')?.append(directoryView);
const workspaceByModule={command_center:'command',sales_crm:'crm',reservations_commerce:'bookings',product_catalogue:'catalog',pricing_promotions:'pricing',fleet_assets:'fleet',system_foundation:'settings'};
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
const catalogNav=document.querySelector('.sidebar [data-view="catalog"]')||document.createElement('button');catalogNav.type='button';catalogNav.className='side-link';catalogNav.dataset.view='catalog';catalogNav.innerHTML='<span>▧</span> CMS & Produk';
const catalogDivider=document.createElement('div');catalogDivider.className='side-divider';document.querySelector('.sidebar')?.append(catalogDivider,catalogNav);
const catalogView=document.createElement('section');catalogView.id='view-catalog';catalogView.className='view hidden';
catalogView.innerHTML='<div class="heading"><div><p class="eyebrow">PRODUCT & SERVICE MANAGEMENT</p><h1>CMS & Katalog Produk</h1><p class="muted">Satu ruang kerja untuk menyusun produk, ketentuan, destinasi, foto, itinerary dan harga usulan. Harga resmi tetap dikendalikan workspace Admin.</p></div><button class="button button-quiet" id="catalogReload">↻ Muat ulang</button></div><section class="section-card"><div class="section-head"><div><p class="eyebrow">PRODUK BARU</p><h2>Editor produk & layanan</h2></div></div><form id="catalogProductForm" class="workspace-form"><div class="field-grid"><label>Kelompok layanan<select name="commercial_group" id="catalogType"><option value="rental_with_driver">Sewa mobil dengan sopir</option><option value="rental_self_drive">Rental mobil tanpa sopir</option><option value="rental_motor">Rental motor</option><option value="day_tour">Paket tour sehari</option><option value="multi_day_tour">Paket tour beberapa hari</option><option value="experience_ticket">Tiket aktivitas & pengalaman</option></select></label><label>Kategori produk<select name="category_id" id="catalogCategory"><option value="">Memuat kategori…</option></select><small>Contoh: Activity / Watersport / Banana Boat.</small><button type="button" class="mini-button" id="catalogAddCategory">＋ Kategori baru</button></label><label id="catalogFleetModelWrap" class="wide hidden">Model kendaraan / motor terkait<select name="fleet_vehicle_model_id" id="catalogFleetModel"><option value="">Pilih model kendaraan aktif</option></select><small>Belum ada model? Tambahkan dulu di master Armada & Aset, lalu kembali ke editor produk.</small><button type="button" class="mini-button" data-view="fleet">＋ Tambah model kendaraan</button></label><label class="wide">Nama produk *<input name="name" id="catalogName" required maxlength="200" placeholder="Banana Boat"></label><label>Slug URL *<input name="slug" id="catalogSlug" required pattern="[a-z0-9-]+" placeholder="banana-boat"></label><label>Nama harga usulan<input name="rate_label" required maxlength="120" value="Harga sementara" placeholder="Per mobil / per orang"></label><label class="wide">Ringkasan publik<textarea name="summary" maxlength="500" rows="2" placeholder="Ringkasan yang boleh dilihat calon pelanggan"></textarea></label><label class="wide">Deskripsi produk<textarea name="description" rows="3" placeholder="Informasi lengkap untuk halaman detail produk"></textarea></label><label class="wide">Foto utama — URL gambar<input name="image_url" type="url" placeholder="https://…"></label><label class="wide">Alt foto<input name="image_alt" maxlength="180" placeholder="Keterangan isi foto"></label><label class="wide">Destinasi / itinerary<textarea name="itinerary" rows="4" placeholder="Untuk tur harian: satu lokasi per baris. Untuk multi-day: Hari 1 | Judul hari | Deskripsi | Lokasi A; Lokasi B"></textarea></label><label class="wide">FAQ<textarea name="faqs" rows="3" placeholder="Satu FAQ per baris: Pertanyaan | Jawaban"></textarea></label><label>SEO title<input name="seo_title" maxlength="200"></label><label>SEO description<textarea name="seo_description" rows="2" maxlength="500"></textarea></label></div><div class="catalog-economics"><p class="eyebrow">HARGA USULAN · BELUM RESMI</p><div class="field-grid"><label>Harga sementara (Rp) *<input name="amount" type="number" min="1" step="0.01" required placeholder="100000"></label><label>Harga coret usulan (opsional)<input name="compare_at_amount" type="number" min="0" step="0.01" placeholder="120000"></label><label>Satuan harga<select name="rate_unit"><option value="per_person">Per orang</option><option value="per_trip">Per trip</option><option value="per_package">Per paket</option><option value="per_vehicle">Per kendaraan</option><option value="per_day">Per hari</option></select></label><label>Mata uang<select name="currency"><option value="IDR">IDR</option><option value="USD">USD</option></select></label></div><p class="muted">Harga ini hanya usulan Content Editor untuk preview. Admin Komersial menetapkan harga resmi secara terpisah. CS dan website publik tidak boleh menggunakan harga usulan.</p></div><div class="form-actions"><span id="catalogSaveStatus" class="save-status">Produk baru akan disimpan sebagai draft.</span><button class="button button-primary" type="submit">Simpan produk sebagai draft</button></div></form><div id="catalogCategoryFormWrap" class="hidden"><form id="catalogCategoryForm" class="field-grid"><label>Nama kategori<input name="name" id="catalogCategoryName" required maxlength="100" placeholder="Watersport"></label><label>Slug<input name="slug" id="catalogCategorySlug" required pattern="[a-z0-9-]+" placeholder="watersport"></label><label>Kategori induk<select name="parent_id" id="catalogCategoryParent"><option value="">Kategori utama</option></select></label><label class="wide">Deskripsi<input name="description" maxlength="500" placeholder="Jenis aktivitas dan pengalaman"></label><div class="form-actions wide"><button type="button" class="button button-quiet" id="catalogCancelCategory">Batal</button><button type="submit" class="button button-secondary">Simpan kategori</button></div></form></div></section><section class="section-card"><div class="section-head"><div><p class="eyebrow">DATABASE PRODUK</p><h2>Produk & layanan tersimpan</h2></div></div><div id="catalogProductList" class="table-wrap"><div class="empty">Memuat katalog…</div></div></section>';

document.querySelector('.content')?.append(catalogView);
// Simple CMS flow: service directory, product list, focused editor.
const catalogOriginalHeading=catalogView.querySelector('.heading');
const catalogSections=[...catalogView.querySelectorAll(':scope > .section-card')];
const catalogEditor=catalogSections[0],catalogList=catalogSections[1];
catalogEditor.id='catalogEditorPanel';catalogEditor.classList.add('hidden');
catalogList.id='catalogListPanel';catalogList.classList.add('hidden');
const catalogHome=document.createElement('section');catalogHome.id='catalogHomePanel';
catalogHome.innerHTML+=`<div class="heading"><div><p class="eyebrow">CONTENT MANAGEMENT</p><h1>Layanan BDM Trans</h1><p class="muted">Pilih layanan untuk melihat produk yang tersedia atau menambahkan produk dan layanan baru.</p></div></div><div class="catalog-group-grid">
<button class="catalog-group-card" data-catalog-group="rental_with_driver"><span class="catalog-group-icon">▱</span><b>Sewa Mobil</b><small>Mobil dengan sopir</small><span data-group-count="rental_with_driver">Memuat…</span></button>
<button class="catalog-group-card" data-catalog-group="rental_self_drive"><span class="catalog-group-icon">◇</span><b>Rental Mobil</b><small>Mobil tanpa sopir</small><span data-group-count="rental_self_drive">Memuat…</span></button>
<button class="catalog-group-card" data-catalog-group="rental_motor"><span class="catalog-group-icon">⌁</span><b>Rental Motor</b><small>Motor tanpa sopir</small><span data-group-count="rental_motor">Memuat…</span></button>
<section class="catalog-service-card"><div class="catalog-service-heading"><span class="catalog-group-icon">⌖</span><div><b>Paket Tour</b><small>Produk perjalanan harian dan beberapa hari</small></div><strong data-group-count="tour_total">Memuat…</strong></div><div class="catalog-service-options"><button type="button" data-catalog-group="day_tour">Paket Tour Sehari <span data-group-count="day_tour">Memuat…</span></button><button type="button" data-catalog-group="multi_day_tour">Paket Tour Beberapa Hari <span data-group-count="multi_day_tour">Memuat…</span></button></div></section>
<button class="catalog-group-card" data-catalog-group="experience_ticket"><span class="catalog-group-icon">✧</span><b>Tiket Aktivitas & Pengalaman</b><small>Atraksi, aktivitas, dan pengalaman wisata</small><span data-group-count="experience_ticket">Memuat…</span></button></div>`;
const catalogLoadError=document.createElement('div');catalogLoadError.className='notice';catalogLoadError.id='catalogLoadError';catalogLoadError.hidden=true;catalogLoadError.setAttribute('role','status');catalogHome.prepend(catalogLoadError);
catalogView.insertBefore(catalogHome,catalogOriginalHeading);
catalogOriginalHeading.classList.add('hidden');
catalogOriginalHeading.querySelector('h1').textContent='Daftar Produk & Layanan';
catalogOriginalHeading.querySelector('.muted').textContent='Pilih produk untuk membuka detail dan pengaturannya.';
catalogOriginalHeading.insertAdjacentHTML('beforeend','<button class="button button-quiet" id="catalogBackHome">← Semua kelompok</button>');
catalogList.querySelector('.section-head').insertAdjacentHTML('beforeend','<button class="button button-primary" id="catalogNewProduct">＋ Tambah produk</button>');
catalogEditor.querySelector('.section-head').insertAdjacentHTML('beforeend','<button class="button button-quiet" id="catalogBackList">← Kembali ke daftar</button>');
catalogList.insertAdjacentHTML('afterbegin','<div class="catalog-list-tools"><b id="catalogGroupTitle"></b><input id="catalogListSearch" type="search" placeholder="Cari produk…"></div>');
let activeCatalogGroup='rental_with_driver',catalogProductRows=[];
const catalogGroupLabels={rental_with_driver:'Sewa Mobil',rental_self_drive:'Rental Mobil',rental_motor:'Rental Motor',day_tour:'Paket Tour Sehari',multi_day_tour:'Paket Tour Beberapa Hari',experience_ticket:'Tiket Aktivitas & Pengalaman'};
const catalogGroupOf=x=>x.commercial_group||({one_day_tour:'day_tour',multi_day_tour:'multi_day_tour',activity:'experience_ticket',car_rental:'rental_with_driver'}[x.product_type]||'day_tour');
const showCatalogPanel=panel=>{catalogHome.classList.toggle('hidden',panel!=='home');catalogOriginalHeading.classList.toggle('hidden',panel==='home');catalogList.classList.toggle('hidden',panel!=='list');catalogEditor.classList.toggle('hidden',panel!=='editor')};
catalogHome.addEventListener('click',e=>{const card=e.target.closest('[data-catalog-group]');if(!card)return;activeCatalogGroup=card.dataset.catalogGroup;$('catalogGroupTitle').textContent=catalogGroupLabels[activeCatalogGroup];$('catalogListSearch').value='';renderCatalogProductList();showCatalogPanel('list')});
$('catalogBackHome').addEventListener('click',()=>showCatalogPanel('home'));
$('catalogBackList').addEventListener('click',()=>showCatalogPanel('list'));
$('catalogNewProduct').addEventListener('click',async()=>{editingCatalogProductId='';editingCatalogRateId='';$('catalogProductForm').reset();$('catalogType').value=activeCatalogGroup;$('catalogType').dispatchEvent(new Event('change'));$('catalogSaveStatus').textContent='Produk baru akan disimpan sebagai draft.';$('catalogProductForm').querySelector('button[type=submit]').textContent='Simpan produk sebagai draft';await Promise.all([loadCatalogCategories(),loadCatalogFleetModels()]);showCatalogPanel('editor');window.scrollTo(0,0)});
$('catalogListSearch').addEventListener('input',renderCatalogProductList);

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
let editingCatalogProductId='',editingCatalogRateId='';

const renderCatalogProductList=()=>{
 const q=($('catalogListSearch')?.value||'').trim().toLowerCase();
 const rows=catalogProductRows.filter(x=>catalogGroupOf(x)===activeCatalogGroup&&(!q||(x.name+' '+x.slug).toLowerCase().includes(q)));
 $('catalogProductList').innerHTML=rows.length?'<table class="workspace-table"><thead><tr><th>Produk / layanan</th><th>Harga usulan</th><th>Status</th><th>Aksi</th></tr></thead><tbody>'+rows.map(x=>{const rate=x._rate,cur=rate?.currency||'IDR',act=x.status==='draft'?'<button class="mini-button" type="button" data-edit-catalog-product="'+escapeHTML(x.id)+'">Buka produk →</button>':'<small>Konten terkunci setelah publikasi</small>';return '<tr><td><b>'+escapeHTML(x.name)+'</b><small>'+escapeHTML(x.slug)+'</small></td><td>'+(rate?formatCatalogMoney(rate.amount,cur)+'<small>'+escapeHTML(rate.label)+'</small>':'Belum ada harga')+'</td><td><span class="status">'+escapeHTML(x.status)+'</span></td><td>'+act+'</td></tr>'}).join('')+'</tbody></table>':'<div class="empty">Belum ada produk di kelompok ini. Tambahkan produk untuk membuat draft pertama.</div>';
};
const loadCatalogProducts=async()=>{
 const d=await api('/admin/catalog/products?limit=100'),rows=d.items||[];
 const details=await Promise.all(rows.map(async x=>{try{return await api('/admin/catalog/products/'+encodeURIComponent(x.id))}catch{return null}}));
 catalogProductRows=rows.map((x,i)=>({...x,_rate:(details[i]?.rates||[]).find(r=>r.status==='draft')||(details[i]?.rates||[])[0]}));
 Object.keys(catalogGroupLabels).forEach(g=>{const el=catalogHome.querySelector('[data-group-count="'+g+'"]');if(el)el.textContent=catalogProductRows.filter(x=>catalogGroupOf(x)===g).length+' produk'});const tourTotal=catalogHome.querySelector('[data-group-count="tour_total"]');if(tourTotal)tourTotal.textContent=catalogProductRows.filter(x=>['day_tour','multi_day_tour'].includes(catalogGroupOf(x))).length+' produk';
 renderCatalogProductList();
};
const editCatalogProduct=async id=>{
 try{
  const detail=await api('/admin/catalog/products/'+encodeURIComponent(id)),p=detail.product||detail;
  if(p.status!=='draft'){notify('Produk yang sudah dipublikasikan tidak dapat diedit melalui Content Editor.');return}
  await loadCatalogCategories();await loadCatalogFleetModels();
  const group=p.commercial_group||({one_day_tour:'day_tour',multi_day_tour:'multi_day_tour',activity:'experience_ticket',car_rental:'rental_with_driver'}[p.product_type]||'day_tour');
  let body={};try{body=typeof p.content==='string'?JSON.parse(p.content||'{}'):(p.content||{})}catch{}
  const rate=(detail.rates||[]).find(x=>x.status==='draft')||null;
  const form=$('catalogProductForm');editingCatalogProductId=id;editingCatalogRateId=rate?.id||'';
  $('catalogType').value=group;$('catalogType').dispatchEvent(new Event('change'));
  $('catalogCategory').value=detail.categories?.[0]?.id||'';
  $('catalogFleetModel').value=p.fleet_vehicle_model_id||'';
  $('catalogName').value=p.name||'';$('catalogSlug').value=p.slug||'';
  form.querySelector('[name=rate_label]').value=rate?.label||'Harga usulan';
  form.querySelector('[name=summary]').value=p.summary||'';
  form.querySelector('[name=description]').value=body.description||'';
  form.querySelector('[name=image_url]').value=body.image_url||'';
  form.querySelector('[name=image_alt]').value=body.image_alt||'';
  const days=detail.itinerary_days||[];
  form.querySelector('[name=itinerary]').value=days.map(day=>group==='multi_day_tour'?'Hari '+day.day_number+' | '+(day.title||'')+' | '+(day.description||'')+' | '+(day.items||[]).map(x=>x.location_name||x.title).filter(Boolean).join('; '):(day.items||[]).map(x=>x.location_name||x.title).filter(Boolean).join('\n')).join('\n');
  form.querySelector('[name=faqs]').value=(detail.faqs||[]).map(x=>x.question+' | '+x.answer).join('\n');
  const seo=detail.seo||{};form.querySelector('[name=seo_title]').value=seo.meta_title||'';form.querySelector('[name=seo_description]').value=seo.meta_description||'';
  form.querySelector('[name=amount]').value=rate?.amount||'';
  form.querySelector('[name=compare_at_amount]').value=rate?.compare_at_amount||'';
  form.querySelector('[name=rate_unit]').value=rate?.rate_unit||'per_person';
  form.querySelector('[name=currency]').value=rate?.currency||'IDR';
  $('catalogSaveStatus').textContent='Mengedit draft. Harga aktif tidak akan ditimpa.';
  form.querySelector('button[type=submit]').textContent='Simpan perubahan draft';
  $('catalogView')?.scrollIntoView({behavior:'smooth',block:'start'});
  showCatalogPanel('editor');window.scrollTo(0,0);
 }catch(err){notify(err.message||'Draft produk gagal dimuat.')}
};
document.addEventListener('click',event=>{const button=event.target.closest('[data-edit-catalog-product]');if(button){button.disabled=true;editCatalogProduct(button.dataset.editCatalogProduct).finally(()=>button.disabled=false)}});
const loadCatalog=async()=>{const status=$('catalogLoadError');if(status){status.hidden=true;status.textContent=''}try{await Promise.all([loadCatalogCategories(),loadCatalogFleetModels(),loadCatalogProducts()]);showCatalogPanel('home')}catch(e){if(status){status.textContent='CMS belum dapat memuat data dari server: '+(e.message||'Terjadi gangguan koneksi.')+' Tekan Muat ulang untuk mencoba lagi.';status.hidden=false}const list=$('catalogProductList');if(list)list.innerHTML='<div class="empty">'+escapeHTML(e.message)+'</div>';showCatalogPanel('home')}};
document.addEventListener('click',event=>{if(event.target.closest('.side-link[data-view="catalog"]'))loadCatalog()});
$('catalogType').dispatchEvent(new Event('change'));
$('catalogReload').addEventListener('click',()=>loadCatalog().then(()=>notify('Katalog diperbarui.')));
$('catalogType').addEventListener('change',e=>{const group=e.target.value;$('catalogCategory').disabled=group!=='experience_ticket';$('catalogFleetModelWrap').classList.toggle('hidden',!['rental_with_driver','rental_self_drive','rental_motor'].includes(group))});
$('catalogName').addEventListener('input',()=>{$('catalogSlug').value=$('catalogName').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});
const parseCatalogItinerary=(raw,group)=>{
 const lines=String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(!lines.length)return [];
 if(group!=='multi_day_tour')return [{day_number:1,title:'Itinerary',description:'Rangkaian destinasi yang dikunjungi',items:lines.map((x,i)=>({title:x,description:'',location_name:x}))}];
 const days=new Map();
 for(const line of lines){const p=line.split('|').map(x=>x.trim());const match=(p[0]||'').match(/^hari\s*(\d+)$/i);if(!match)throw new Error('Format itinerary multi-day: Hari 1 | Judul hari | Deskripsi | Lokasi A; Lokasi B');const n=Number(match[1]);if(!days.has(n))days.set(n,{day_number:n,title:p[1]||('Hari '+n),description:p[2]||'',items:[]});(p[3]||'').split(';').map(x=>x.trim()).filter(Boolean).forEach(x=>days.get(n).items.push({title:x,description:'',location_name:x}));}
 return [...days.values()].sort((a,b)=>a.day_number-b.day_number);
};
const parseCatalogFAQs=raw=>String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(line=>{const p=line.split('|');return {question:(p.shift()||'').trim(),answer:p.join('|').trim()}});
$('catalogProductForm').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget,f=new FormData(form),button=e.submitter;
 const group=String(f.get('commercial_group')),types={rental_with_driver:'car_rental',rental_self_drive:'car_rental',rental_motor:'car_rental',day_tour:'one_day_tour',multi_day_tour:'multi_day_tour',experience_ticket:'activity'};
 const type=types[group],category=String(f.get('category_id')||''),name=String(f.get('name')||'').trim(),slug=String(f.get('slug')||'').trim(),price=Number(f.get('amount')),compare=String(f.get('compare_at_amount')||'');
 if(!type){notify('Pilih kelompok layanan yang valid.');return}
 if(group==='experience_ticket'&&!category){notify('Pilih kategori untuk tiket aktivitas atau pengalaman.');return}
 const fleetModel=String(f.get('fleet_vehicle_model_id')||'');
 if(['rental_with_driver','rental_self_drive'].includes(group)&&!fleetModel){notify('Pilih model kendaraan yang sudah terdaftar.');return}
 if(compare&&Number(compare)<=price){notify('Harga coret harus lebih tinggi daripada harga usulan.');return}
 if(!Number.isFinite(price)||price<=0){notify('Harga sementara harus berupa nominal positif.');return}
 let itineraryDays,faqs;try{itineraryDays=parseCatalogItinerary(f.get('itinerary'),group);faqs=parseCatalogFAQs(f.get('faqs'));}catch(err){notify(err.message);return}
 if(faqs.some(x=>!x.question||!x.answer)){notify('Setiap FAQ harus berisi pertanyaan dan jawaban yang dipisahkan tanda |.');return}
 button.disabled=true;$('catalogSaveStatus').textContent=editingCatalogProductId?'Memperbarui draft produk dan harga usulan…':'Menyimpan draft produk dan harga usulan…';
 try{
  const productPayload={product_type:type,category_ids:category?[category]:[],fleet_vehicle_model_id:fleetModel,slug,name,summary:String(f.get('summary')||''),content:{description:String(f.get('description')||''),image_url:String(f.get('image_url')||''),image_alt:String(f.get('image_alt')||'')},itinerary_days:itineraryDays,faqs,seo:{meta_title:String(f.get('seo_title')||name),meta_description:String(f.get('seo_description')||f.get('summary')||''),robots_directive:'noindex,nofollow',structured_data:{}}};
  const productResponse=editingCatalogProductId?await api('/admin/catalog/products/'+encodeURIComponent(editingCatalogProductId),{method:'PUT',body:JSON.stringify(productPayload)}):await api('/admin/catalog/products',{method:'POST',body:JSON.stringify(productPayload)});
  const product=productResponse.product||productResponse,productId=product.id||editingCatalogProductId;
  await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/classification',{method:'PUT',body:JSON.stringify({commercial_group:group,reason:'Klasifikasi awal produk dari workspace CMS editor.'})});
  const ratePayload={label:String(f.get('rate_label')||'Harga usulan'),amount:String(f.get('amount')),compare_at_amount:compare,currency:String(f.get('currency')||'IDR'),rate_unit:String(f.get('rate_unit')||'per_person')};
  if(editingCatalogProductId&&editingCatalogRateId)await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/rates/'+encodeURIComponent(editingCatalogRateId),{method:'PUT',body:JSON.stringify(ratePayload)});
  else await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/rates',{method:'POST',body:JSON.stringify(ratePayload)});
  $('catalogSaveStatus').textContent='Produk tersimpan sebagai draft. Harga menunggu keputusan Admin.';
  notify(editingCatalogProductId?'Perubahan draft produk tersimpan.':'Draft produk dan harga usulan tersimpan.');
  form.reset();editingCatalogProductId='';editingCatalogRateId='';form.querySelector('button[type=submit]').textContent='Simpan produk sebagai draft';$('catalogSlug').value='';$('catalogType').value=activeCatalogGroup;$('catalogType').dispatchEvent(new Event('change'));await loadCatalog();showCatalogPanel('list');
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
(async()=>{
 try{
  // Authentication and dashboard data loading are separate states.
  // Only a failed session check may return the user to the Owner login gate.
  try{
   await api('/admin/me');
  }catch(e){
   if(e.status===401){
    showGate();
    loginError.textContent='Sesi Owner tidak aktif. Silakan masuk kembali.';
    loginError.hidden=false;
    return;
   }
   // A timeout, network interruption, or server error is not proof that
   // the Owner session expired. Do not eject the user to the login gate.
   showApp();
   loginStatus.textContent='Sesi belum dapat diperiksa karena koneksi server terganggu. Dashboard tetap dibuka; coba muat ulang.';
   loginStatus.hidden=false;
   notify('Pemeriksaan sesi gagal sementara. Tidak ada sesi yang dihapus.');
   return;
  }

  // A valid Owner session must remain inside the dashboard even if a
  // separate dashboard data endpoint temporarily fails.
  showApp();
  try{
   await load();
   view('command');
   await renderDirectory();
   window.dispatchEvent(new Event('bali:admin-ready'));
  }catch(e){
   view('command');
   notify('Sesi Owner aktif, tetapi data dashboard gagal dimuat: '+(e.message||'silakan muat ulang.'));
  }
 }finally{
  if(loginButton){loginButton.disabled=false;loginButton.textContent='Masuk';loginButton.removeAttribute('aria-describedby')}
  loginStatus.hidden=true;
  window.__BALI_ADMIN_BOOT_COMPLETE=true;
 }
})();
})();