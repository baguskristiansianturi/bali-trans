(()=>{'use strict';
if(!window.BALI_TRANS_API_MODE)return;
// Server-backed CMS shell; no local-storage dashboard is loaded.
const $=id=>document.getElementById(id);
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
const gate=$('apiAuthGate');
const loginButton=gate.querySelector('button[type="submit"]');
const loginStatus=$('apiLoginStatus');
document.body.classList.add('api-locked');
const showGate=()=>{document.body.classList.add('api-locked');gate.hidden=false;};
const showApp=()=>{document.body.classList.remove('api-locked');gate.hidden=true;};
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
  try{await renderDirectory();window.dispatchEvent(new Event('bali:admin-ready'));loginStatus.hidden=true}
  catch(loadError){loginStatus.hidden=true;notify('Login berhasil. Dashboard terbuka, tetapi sebagian data gagal dimuat: '+(loadError.message||'coba perbarui.'))}
 }catch(e){
  showGate();
  if(e.status===401)setLoginError('Sesi belum terbentuk setelah login. Silakan coba sekali lagi.',true);
  else if(e.status===429)setLoginError('Terlalu banyak percobaan. Tunggu 15 menit sebelum mencoba kembali.');
  else if(e.status===503)setLoginError('Layanan login sedang tidak tersedia. Coba beberapa saat lagi.');
  else if(e.name==='TimeoutError'||e.name==='AbortError')setLoginError('Server tidak merespons. Periksa koneksi lalu coba lagi.');
  else setLoginError(e.message||'Login gagal. Silakan coba lagi.');
 }finally{loginSubmitting=false;button.disabled=false;button.textContent='Masuk';loginForm.removeAttribute('aria-busy')}
});
// Enterprise workspace directory: the backend registry is the source of truth.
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
document.addEventListener('click',event=>{if(event.target.closest('.sidebar .side-link[data-view="business-overview"]')){renderDirectory();loadDashboard().catch(e=>notify(e.message))}});
$('dashboardRefresh')?.addEventListener('click',()=>Promise.all([renderDirectory(),loadDashboard(),loadDashboardPreferences()]).then(()=>notify('Ringkasan diperbarui.')).catch(e=>notify(e.message)));

// Shared product catalogue workspace: internal cost is private; only sell and compare-at prices are public.
const catalogNav=document.querySelector('.sidebar [data-view="catalog"]')||document.createElement('button');catalogNav.type='button';catalogNav.className='side-link';catalogNav.dataset.view='catalog';catalogNav.innerHTML='<span>▧</span> CMS & Content Editor';
const catalogDivider=document.createElement('div');catalogDivider.className='side-divider';document.querySelector('.sidebar')?.append(catalogDivider,catalogNav);
const catalogView=document.createElement('section');catalogView.id='view-catalog';catalogView.className='view hidden';
catalogView.innerHTML='<div class="heading"><div><p class="eyebrow">PRODUCT & SERVICE MANAGEMENT</p><h1>CMS & Katalog Produk</h1><p class="muted">Satu ruang kerja Owner untuk membuat, mengedit, melihat preview, dan menerbitkan produk. Harga yang disimpan di sini menjadi harga resmi website.</p></div><button class="button button-quiet" id="catalogReload">↻ Muat ulang</button></div><section class="section-card"><div class="section-head"><div><p class="eyebrow">PRODUK BARU</p><h2>Editor produk & layanan</h2></div></div><form id="catalogProductForm" class="workspace-form"><div class="field-grid"><label>Kelompok layanan<select name="commercial_group" id="catalogType"><option value="rental_with_driver">Sewa mobil dengan sopir</option><option value="rental_self_drive">Rental mobil tanpa sopir</option><option value="day_tour">Paket tour sehari</option><option value="multi_day_tour">Paket tour beberapa hari</option><option value="experience_ticket">Tiket aktivitas & pengalaman</option></select></label><label>Kategori produk<select name="category_id" id="catalogCategory"><option value="">Memuat kategori…</option></select><small>Contoh: Activity / Watersport / Banana Boat.</small><button type="button" class="mini-button" id="catalogAddCategory">＋ Kategori baru</button></label><label id="catalogFleetModelWrap" class="wide hidden">Model kendaraan terkait<select name="fleet_vehicle_model_id" id="catalogFleetModel"><option value="">Pilih model kendaraan aktif</option></select><small>Daftar model kendaraan tetap. Pilih mobil yang akan diedit; penambahan model baru tidak tersedia.</small></label><label class="wide">Nama produk *<input name="name" id="catalogName" required maxlength="200" placeholder="Banana Boat"></label><label>Slug URL *<input name="slug" id="catalogSlug" required pattern="[a-z0-9-]+" placeholder="banana-boat"></label><label>Label harga<input name="rate_label" required maxlength="120" value="Per hari" placeholder="Per hari / per orang"></label><label class="wide">Ringkasan publik<textarea name="summary" maxlength="500" rows="2" placeholder="Ringkasan yang boleh dilihat calon pelanggan"></textarea></label><label class="wide">Deskripsi produk<textarea name="description" rows="3" placeholder="Informasi lengkap untuk halaman detail produk"></textarea></label><label id="catalogTourGroupWrap" class="hidden">Kelompok katalog tur<select name="tour_catalog_group" id="catalogTourGroup"><option value="normal">Normal Trip</option><option value="long">Long Trip</option><option value="combination">Combination Trip</option><option value="island">Trip Antar Pulau</option></select></label><label id="catalogTourRegionWrap" class="hidden">Kawasan wisata<select name="region_slug" id="catalogTourRegion"><option value="north">Bali Utara</option><option value="central" selected>Bali Tengah</option><option value="south">Bali Selatan</option><option value="east">Bali Timur</option><option value="island">Pulau sekitar Bali</option></select></label><label id="catalogTourLocationWrap" class="wide hidden">Label lokasi<input name="location_label" maxlength="120" placeholder="Ubud · Gianyar"></label><label id="catalogDurationLabelWrap" class="hidden">Label durasi<input name="duration_label" maxlength="80" placeholder="Full Day · sekitar 12 jam"></label><label id="catalogDurationDaysWrap" class="hidden">Jumlah hari<input name="duration_days" type="number" min="1" max="30" step="1" placeholder="3"></label><label id="catalogDurationNightsWrap" class="hidden">Jumlah malam<input name="duration_nights" type="number" min="0" max="29" step="1" placeholder="2"></label><label class="wide">Foto utama — URL gambar<input name="image_url" type="url" placeholder="https://…"></label><label class="wide">Alt foto<input name="image_alt" maxlength="180" placeholder="Keterangan isi foto"></label><div class="wide catalog-page-content-editor"><div class="catalog-itinerary-heading"><div><b>Konten halaman detail</b><small>Setiap produk menyimpan kontennya sendiri. Baris berulang dipisahkan dengan tanda | sesuai petunjuk.</small></div></div><label>Hero — label<input name="hero_eyebrow" placeholder="NORMAL TRIP · BALI"></label><label>Hero — subjudul<input name="hero_subtitle" placeholder="Danau, pura, dan pesona pegunungan"></label><label class="wide">Hero — fakta perjalanan<textarea name="hero_facts" rows="2" placeholder="Perjalanan satu hari | Private tour | Kawasan pegunungan"></textarea></label><label>Hero — teks tombol booking<input name="hero_booking_label" placeholder="Booking sekarang"></label><label class="wide">Hero — URL tombol booking<input name="hero_booking_url" type="url" placeholder="https://wa.me/…"></label><label>Hero — teks tombol itinerary<input name="hero_itinerary_label" placeholder="Tambahkan ke itinerary"></label><label>Destinasi — label bagian<input name="destinations_eyebrow" placeholder="3 DESTINASI UTAMA"></label><label>Destinasi — judul bagian<input name="destinations_title" placeholder="Tempat yang dikunjungi"></label><label class="wide">Destinasi — pengantar<textarea name="destinations_description" rows="2"></textarea></label><label>Itinerary — label bagian<input name="itinerary_eyebrow" placeholder="RANGKAIAN PERJALANAN"></label><label>Itinerary — judul bagian<input name="itinerary_title" placeholder="Itinerary perjalanan"></label><label class="wide">Itinerary — pengantar<textarea name="itinerary_description" rows="2"></textarea></label><label>Harga — label bagian<input name="pricing_eyebrow" placeholder="PENAWARAN"></label><label>Harga — judul bagian<input name="pricing_title" placeholder="Harga paket tour"></label><label class="wide">Harga — pengantar<textarea name="pricing_description" rows="2"></textarea></label><label>Informasi — label bagian<input name="trip_info_eyebrow" placeholder="SEBELUM BERANGKAT"></label><label>Informasi — judul bagian<input name="trip_info_title" placeholder="Informasi perjalanan"></label><label>Layanan — label bagian<input name="service_eyebrow" placeholder="LAYANAN PRIVATE TOUR"></label><label>FAQ — label bagian<input name="faq_eyebrow" placeholder="PERTANYAAN UMUM"></label><label>FAQ — judul bagian<input name="faq_title" placeholder="Pertanyaan seputar tur"></label><label class="wide">FAQ — pengantar<textarea name="faq_description" rows="2"></textarea></label><label>Rekomendasi — label bagian<input name="related_eyebrow" placeholder="JELAJAHI LEBIH LANJUT"></label><label class="wide">Rekomendasi — pengantar<textarea name="related_description" rows="2"></textarea></label><label class="wide">Label pengenalan<input name="intro_eyebrow" placeholder="MENJELAJAHI BEDUGUL"></label><label class="wide">Judul pengenalan<input name="intro_title" placeholder="Judul bagian pengenalan"></label><label class="wide">Paragraf pengenalan<textarea name="intro_paragraphs" rows="4" placeholder="Satu paragraf per blok. Pisahkan paragraf dengan satu baris kosong."></textarea></label><label class="wide">Keunggulan — satu baris: Judul | Keterangan<textarea name="page_benefits" rows="4" placeholder="Perjalanan privat | Kendaraan dan supir untuk rombongan Anda."></textarea></label><label class="wide">Destinasi — satu baris: Nama | Label | Deskripsi | URL foto | Alt foto<textarea name="page_destinations" rows="5" placeholder="Pura Ulun Danu Beratan | DESTINASI BEDUGUL | Pura di tepi danau. | https://… | Pura Ulun Danu Beratan"></textarea></label><label class="wide">Informasi perjalanan — satu baris: Judul | Keterangan<textarea name="page_trip_info" rows="4" placeholder="Durasi perjalanan | Perjalanan satu hari…"></textarea></label><label class="wide">Layanan privat — judul<input name="service_title" placeholder="Perjalanan yang lebih personal"></label><label class="wide">Layanan privat — paragraf<textarea name="service_paragraphs" rows="3" placeholder="Satu paragraf per blok. Pisahkan dengan satu baris kosong."></textarea></label><label>CTA penutup — label<input name="cta_eyebrow" placeholder="MULAI RENCANAKAN PERJALANAN"></label><label>CTA penutup — tombol<input name="cta_label" placeholder="Hubungi Bali Trans"></label><label class="wide">CTA penutup — judul<input name="cta_title" placeholder="Jelajahi Bedugul bersama Bali Trans"></label><label class="wide">CTA penutup — deskripsi<textarea name="cta_description" rows="2"></textarea></label><label class="wide">CTA penutup — URL tombol<input name="cta_url" type="url" placeholder="https://wa.me/…"></label><label class="wide">Judul rekomendasi tur<input name="related_title" placeholder="Pilihan One Day Tour lainnya"></label><label class="wide">Rekomendasi — satu baris: Label | Judul | Deskripsi | URL halaman | URL foto | Alt foto<textarea name="page_related" rows="4" placeholder="NORMAL TRIP | Kintamani Tour | Panorama gunung… | ./kintamani-tour.html | https://… | Kintamani Tour Bali"></textarea></label></div><div class="wide catalog-itinerary-editor"><div class="catalog-itinerary-heading"><div><b>Itinerary perjalanan</b><small id="catalogItineraryHelp">Tambahkan jadwal kunjungan untuk paket tour.</small></div><button type="button" class="mini-button" id="catalogAddItineraryDay">＋ Tambah hari</button></div><div id="catalogItineraryBuilder" class="catalog-itinerary-builder"></div><textarea name="itinerary" id="catalogItineraryRaw" hidden></textarea></div><label class="wide">FAQ<textarea name="faqs" rows="3" placeholder="Satu FAQ per baris: Pertanyaan | Jawaban"></textarea></label><label>SEO title<input name="seo_title" maxlength="200"></label><label>SEO description<textarea name="seo_description" rows="2" maxlength="500"></textarea></label></div><p id="catalogTicketNote" class="notice hidden" role="note">Tiket aktivitas/pengalaman disimpan sebagai draft. Penerbitan belum diaktifkan karena sesi, kuota/allotment operator, konfirmasi supplier, voucher, dan masa berlaku belum terhubung.</p><div class="catalog-economics"><p class="eyebrow">HARGA JUAL & OPSI PAKET</p><div class="field-grid"><label class="wide">Pilih opsi harga tersimpan<select name="rate_record_selector" id="catalogRateSelector"><option value="">Opsi harga baru</option></select><small>Pilih harga Reguler, All Inclusive, atau opsi lain untuk mengeditnya. Perubahan pada harga aktif dibuat sebagai usulan harga baru sampai disetujui.</small></label><div class="wide"><button type="button" class="mini-button" id="catalogAddRate">＋ Tambah opsi harga</button></div><label>Harga awal / harga jual (Rp) *<input name="amount" type="number" min="1" step="1" required placeholder="Contoh: 1.500.000"></label><label>Harga coret (Rp)<input name="compare_at_amount" type="number" min="0" step="1" placeholder="Contoh: 1.800.000"></label><label>Harga modal (internal) (Rp)<input name="cost_amount" type="number" min="0" step="1" placeholder="Contoh: 1.000.000"></label><label>Satuan harga<select name="rate_unit"><option value="per_person">Per orang</option><option value="per_trip">Per trip</option><option value="per_package">Per paket</option><option value="per_vehicle">Per kendaraan</option><option value="per_day">Per hari</option></select></label><label>Mata uang<select name="currency"><option value="IDR">IDR</option><option value="USD">USD</option></select></label><label class="wide">Termasuk (satu item per baris)<textarea name="rate_included" rows="3" placeholder="Transportasi pribadi"></textarea></label><label class="wide">Tidak termasuk (satu item per baris)<textarea name="rate_excluded" rows="3" placeholder="Tiket masuk destinasi"></textarea></label></div><p class="muted">Harga awal tampil sebagai harga jual. Harga coret tampil tercoret di website. Harga modal hanya tersimpan untuk kebutuhan internal dan tidak ditampilkan kepada pelanggan.</p></div><div class="form-actions"><span id="catalogSaveStatus" class="save-status">Produk baru dapat disimpan sebagai draft atau langsung diterbitkan.</span><button class="button button-secondary" id="catalogPreviewProduct" type="button">Preview tampilan website</button><button class="button button-quiet" id="catalogSaveDraft" type="submit" name="intent" value="draft">Simpan draft</button><button class="button button-primary" id="catalogPublishSubmit" type="submit" name="intent" value="publish">Simpan &amp; terbitkan</button></div></form><div id="catalogCategoryFormWrap" class="hidden"><form id="catalogCategoryForm" class="field-grid"><label>Nama kategori<input name="name" id="catalogCategoryName" required maxlength="100" placeholder="Watersport"></label><label>Slug<input name="slug" id="catalogCategorySlug" required pattern="[a-z0-9-]+" placeholder="watersport"></label><label>Kategori induk<select name="parent_id" id="catalogCategoryParent"><option value="">Kategori utama</option></select></label><label class="wide">Deskripsi<input name="description" maxlength="500" placeholder="Jenis aktivitas dan pengalaman"></label><div class="form-actions wide"><button type="button" class="button button-quiet" id="catalogCancelCategory">Batal</button><button type="submit" class="button button-secondary">Simpan kategori</button></div></form></div></section><section class="section-card"><div class="section-head"><div><p class="eyebrow">DATABASE PRODUK</p><h2>Produk & layanan tersimpan</h2></div></div><div id="catalogProductList" class="table-wrap"><div class="empty">Memuat katalog…</div></div></section>';

document.querySelector('.content')?.append(catalogView);
// Simple CMS flow: service directory, product list, focused editor.
const catalogOriginalHeading=catalogView.querySelector('.heading');
const catalogSections=[...catalogView.querySelectorAll(':scope > .section-card')];
const catalogEditor=catalogSections[0],catalogList=catalogSections[1];
catalogEditor.id='catalogEditorPanel';catalogEditor.classList.add('hidden');
catalogList.id='catalogListPanel';catalogList.classList.add('hidden');
const catalogHome=document.createElement('section');catalogHome.id='catalogHomePanel';
catalogHome.innerHTML+=`<div class="heading"><div><p class="eyebrow">CONTENT MANAGEMENT</p><h1>CMS & Content Editor</h1><p class="muted">Kelola produk dan layanan Bali Trans. Pilih jenis bisnis untuk melihat katalog atau menambahkan produk baru.</p></div></div><div class="catalog-group-grid">
<button class="catalog-group-card" data-catalog-group="rental_with_driver"><span class="catalog-group-icon">▱</span><b>Sewa Mobil + Sopir</b><small>Layanan kendaraan pribadi dengan pengemudi</small><span data-group-count="rental_with_driver">Memuat…</span></button>
<button class="catalog-group-card" data-catalog-group="rental_self_drive"><span class="catalog-group-icon">◇</span><b>Rental Mobil</b><small>Sewa kendaraan tanpa sopir</small><span data-group-count="rental_self_drive">Memuat…</span></button>
<section class="catalog-service-card"><div class="catalog-service-heading"><span class="catalog-group-icon">⌖</span><div><b>Paket Tour</b><small>Pilih paket perjalanan sesuai durasi</small></div><strong data-group-count="tour_total">Memuat…</strong></div><div class="catalog-service-options"><button type="button" data-catalog-group="day_tour">Paket Tour Harian <span data-group-count="day_tour">Memuat…</span></button><button type="button" data-catalog-group="multi_day_tour">Paket Tour Beberapa Hari <span data-group-count="multi_day_tour">Memuat…</span></button></div></section><button class="catalog-group-card" data-catalog-group="experience_ticket"><span class="catalog-group-icon">◇</span><b>Tiket Aktivitas & Pengalaman</b><small>Banana Boat, watersport dan pengalaman wisata yang dijual sebagai tiket</small><span data-group-count="experience_ticket">Memuat…</span></button><button class="catalog-group-card" data-catalog-group="unclassified"><span class="catalog-group-icon">≡</span><b>Perlu Klasifikasi</b><small>Produk lama yang harus diperiksa sebelum masuk kelompok layanan</small><span data-group-count="unclassified">Memuat…</span></button></div>`;
const catalogLoadError=document.createElement('div');catalogLoadError.className='notice';catalogLoadError.id='catalogLoadError';catalogLoadError.hidden=true;catalogLoadError.setAttribute('role','status');catalogHome.prepend(catalogLoadError);
catalogView.insertBefore(catalogHome,catalogOriginalHeading);
catalogOriginalHeading.classList.add('hidden');
catalogOriginalHeading.querySelector('h1').textContent='Daftar Produk & Layanan';
catalogOriginalHeading.querySelector('.muted').textContent='Pilih produk untuk membuka detail dan pengaturannya.';
catalogOriginalHeading.insertAdjacentHTML('beforeend','<button class="button button-quiet" id="catalogBackHome">← Semua kelompok</button>');
catalogList.querySelector('.section-head').insertAdjacentHTML('beforeend','<button class="button button-primary" id="catalogNewProduct">＋ Tambah produk</button>');
catalogEditor.querySelector('.section-head').insertAdjacentHTML('beforeend','<button class="button button-quiet" id="catalogBackList">← Kembali ke daftar</button>');
catalogList.insertAdjacentHTML('afterbegin','<div id="catalogClassificationPanel" class="section-card hidden"><div class="section-head"><div><p class="eyebrow">PEMERIKSAAN DATA LAMA</p><h2>Klasifikasikan produk</h2><p class="muted">Pemetaan ini dicatat ke riwayat audit. Periksa halaman dan penawaran sebelum memilih kelompok.</p></div><button type="button" class="button button-quiet" id="catalogClassificationClose">Tutup</button></div><form id="catalogClassificationForm" class="workspace-form"><input type="hidden" name="product_id" id="catalogClassifyProductId"><label class="wide">Produk yang diperiksa<input id="catalogClassifyProductName" readonly></label><label>Kelompok komersial<select name="commercial_group" required><option value="rental_with_driver">Sewa mobil dengan sopir</option><option value="rental_self_drive">Sewa mobil tanpa sopir</option><option value="day_tour">Paket tur harian</option><option value="multi_day_tour">Paket tur beberapa hari</option><option value="experience_ticket">Tiket aktivitas & pengalaman</option></select></label><label class="wide">Alasan klasifikasi (wajib, 10–500 karakter)<textarea name="reason" minlength="10" maxlength="500" required rows="2" placeholder="Contoh: Ditinjau sebagai paket tur harian berdasarkan halaman penawaran yang aktif."></textarea></label><div class="form-actions"><span class="save-status" id="catalogClassificationStatus">Klasifikasi tersimpan dengan jejak audit.</span><button class="button button-primary" type="submit">Simpan klasifikasi</button></div></form></div><div class="catalog-list-tools"><b id="catalogGroupTitle"></b><input id="catalogListSearch" type="search" placeholder="Cari produk…"></div>');
let activeCatalogGroup='rental_with_driver',catalogProductRows=[];
const catalogGroupLabels={rental_with_driver:'Sewa Mobil dengan Sopir',rental_self_drive:'Sewa Mobil Tanpa Sopir',day_tour:'Paket Tur Harian',multi_day_tour:'Paket Tur Beberapa Hari',experience_ticket:'Tiket Aktivitas & Pengalaman',unclassified:'Perlu Klasifikasi'};
const catalogKnownGroups=new Set(['rental_with_driver','rental_self_drive','day_tour','multi_day_tour','experience_ticket']);
const catalogGroupOf=x=>catalogKnownGroups.has(x.commercial_group)?x.commercial_group:'unclassified';
const showCatalogPanel=panel=>{catalogHome.classList.toggle('hidden',panel!=='home');catalogOriginalHeading.classList.toggle('hidden',panel==='home');catalogList.classList.toggle('hidden',panel!=='list');catalogEditor.classList.toggle('hidden',panel!=='editor')};
catalogHome.addEventListener('click',e=>{const card=e.target.closest('[data-catalog-group]');if(!card)return;activeCatalogGroup=card.dataset.catalogGroup;$('catalogGroupTitle').textContent=catalogGroupLabels[activeCatalogGroup];$('catalogListSearch').value='';$('catalogNewProduct').hidden=activeCatalogGroup==='unclassified';$('catalogClassificationPanel').classList.add('hidden');renderCatalogProductList();showCatalogPanel('list')});
$('catalogBackHome').addEventListener('click',()=>{$('catalogClassificationPanel').classList.add('hidden');showCatalogPanel('home')});
$('catalogBackList').addEventListener('click',()=>showCatalogPanel('list'));
$('catalogNewProduct').addEventListener('click',async()=>{if(activeCatalogGroup==='unclassified'){notify('Produk lama harus diklasifikasikan terlebih dahulu.');return}clonePendingRates=[];editingCatalogProductId='';editingCatalogRateId='';editingCatalogContent={};editingCatalogOriginalRate=null;editingCatalogProductStatus='draft';editingCatalogRates=[];$('catalogRateSelector').innerHTML='<option value="">Opsi harga baru</option>';$('catalogProductForm').reset();$('catalogType').value=activeCatalogGroup;$('catalogType').dispatchEvent(new Event('change'));renderCatalogItineraryBuilder('');$('catalogSaveStatus').textContent='Produk baru akan disimpan sebagai draft.';$('catalogProductForm').querySelector('#catalogPublishSubmit').textContent='Simpan & terbitkan';$('catalogProductForm').querySelector('#catalogSaveDraft').hidden=false;$('catalogProductForm').querySelector('#catalogPublishSubmit').hidden=false;await Promise.all([loadCatalogCategories(),loadCatalogFleetModels()]);showCatalogPanel('editor');window.scrollTo(0,0)});
$('catalogListSearch').addEventListener('input',()=>renderCatalogProductList());

const formatCatalogMoney=(v,currency='IDR')=>new Intl.NumberFormat('id-ID',{style:'currency',currency,maximumFractionDigits:2}).format(Number(v||0));
const loadCatalogCategories=async()=>{
 const d=await api('/admin/catalog/categories');const rows=d.items||[];const byId=Object.fromEntries(rows.map(x=>[x.id,x]));
 $('catalogCategory').innerHTML='<option value="">Pilih kategori</option>'+rows.filter(x=>rows.some(y=>y.parent_id===x.id)===false).filter(x=>!!x.parent_id).map(x=>{const parent=byId[x.parent_id];return '<option value="'+escapeHTML(x.id)+'">'+escapeHTML(parent?parent.name+' / '+x.name:x.name)+'</option>'}).join('');
 $('catalogCategoryParent').innerHTML='<option value="">Kategori utama</option>'+rows.filter(x=>!x.parent_id).map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML(x.name)+'</option>').join('');
};
const loadCatalogFleetModels=async()=>{
 const select=$('catalogFleetModel');
 try{
  const d=await api('/admin/fleet/models?status=active'),rows=d.items||[];
  select.innerHTML='<option value="">Pilih model armada aktif</option>'+rows.map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML([x.make,x.model,x.variant,x.model_year].filter(Boolean).join(' '))+'</option>').join('');
  select.dataset.sourceAvailable='true';
 }catch(error){
  // Fleet master data is optional for opening the CMS catalogue. A temporary
  // fleet endpoint failure must not blank the whole product-management page.
  select.innerHTML='<option value="">Data armada belum tersedia</option>';
  select.dataset.sourceAvailable='false';
 }
};
$('catalogAddCategory').addEventListener('click',()=>$('catalogCategoryFormWrap').classList.remove('hidden'));
$('catalogCancelCategory').addEventListener('click',()=>$('catalogCategoryFormWrap').classList.add('hidden'));
$('catalogCategoryName').addEventListener('input',()=>{$('catalogCategorySlug').value=$('catalogCategoryName').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});
$('catalogCategoryForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('name')||'').trim(),slug=String(f.get('slug')||'').trim();const button=e.submitter;button.disabled=true;try{await api('/admin/catalog/categories',{method:'POST',body:JSON.stringify({name,slug,parent_id:String(f.get('parent_id')||''),description:String(f.get('description')||'')})});e.currentTarget.reset();$('catalogCategoryFormWrap').classList.add('hidden');await loadCatalogCategories();$('catalogCategory').value='';notify('Kategori baru berhasil disimpan.')}catch(err){notify(err.message)}finally{button.disabled=false}});
let editingCatalogProductId='',editingCatalogRateId='',editingCatalogContent={},editingCatalogOriginalRate=null,editingCatalogProductStatus='draft',editingCatalogRates=[],clonePendingRates=[];
const setCatalogRateFields=rate=>{
 const form=$('catalogProductForm');
 editingCatalogRateId=rate?.status==='draft'?rate.id:'';
 editingCatalogOriginalRate=rate?.status==='active'?rate:null;
 form.querySelector('[name=rate_label]').value=rate?.label||'';
 form.querySelector('[name=amount]').value=rate?.amount||'';
 form.querySelector('[name=compare_at_amount]').value=rate?.compare_at_amount||'';
 form.querySelector('[name=cost_amount]').value=rate?.cost_amount||'';
 form.querySelector('[name=rate_unit]').value=rate?.rate_unit||'per_person';
 form.querySelector('[name=currency]').value=rate?.currency||'IDR';
 const options=Array.isArray(editingCatalogContent.pricing_options)?editingCatalogContent.pricing_options:[];
 const option=options.find(x=>x.label===(rate?.label||''))||{};
 form.querySelector('[name=rate_included]').value=(option.included||[]).join('\n');
 form.querySelector('[name=rate_excluded]').value=(option.excluded||[]).join('\n');
};


const renderCatalogProductList=()=>{
 const q=($('catalogListSearch')?.value||'').trim().toLowerCase();
 const rows=catalogProductRows.filter(x=>catalogGroupOf(x)===activeCatalogGroup&&(!q||(x.name+' '+x.slug).toLowerCase().includes(q)));
 $('catalogProductList').innerHTML=rows.length?'<table class="workspace-table"><thead><tr><th>Produk / layanan</th><th>Harga jual</th><th>Status website</th><th>Aksi</th></tr></thead><tbody>'+rows.map(x=>{
  const rate=x._rate,cur=rate?.currency||'IDR';
  const priceHTML=!rate?'Belum ada harga':(Number(rate.compare_at_amount||0)>Number(rate.amount||0)?'<del>'+formatCatalogMoney(rate.compare_at_amount,cur)+'</del> <b>'+formatCatalogMoney(rate.amount,cur)+'</b>':formatCatalogMoney(rate.amount,cur))+'<small>'+escapeHTML(rate.label||'Harga')+' · '+escapeHTML(rate.status==='active'?'Aktif':'Belum diterapkan')+'</small>';
  const act=catalogGroupOf(x)==='unclassified'?'<button class="mini-button" type="button" data-classify-catalog-product="'+escapeHTML(x.id)+'">Klasifikasikan →</button>':'<button class="mini-button" type="button" data-edit-catalog-product="'+escapeHTML(x.id)+'">Edit</button>'+(x.status==='published'?'<button class="mini-button" type="button" data-unpublish-catalog-product="'+escapeHTML(x.id)+'">Tarik publikasi</button>':'');
  const rateAction=rate?.status==='draft'?'<button class="mini-button" type="button" data-publish-catalog-product="'+escapeHTML(x.id)+'" data-rate-id="'+escapeHTML(rate.id)+'">'+(x.status==='published'?'Terapkan harga baru':'Simpan & terbitkan')+'</button>':x.status==='draft'&&rate?.status==='active'?'<button class="mini-button" type="button" data-publish-catalog-product="'+escapeHTML(x.id)+'">Terbitkan ke website</button>':'';
  const cloneAction='<button class="mini-button" type="button" data-clone-catalog-product="'+escapeHTML(x.id)+'">Clone</button>';
  return '<tr><td><b>'+escapeHTML(x.name)+'</b><small>'+escapeHTML(x.slug)+'</small></td><td>'+priceHTML+'</td><td><span class="status">'+escapeHTML(x.status==='published'?'Tayang':'Draft')+'</span></td><td>'+act+cloneAction+rateAction+'</td></tr>'
 }).join('')+'</tbody></table>':'<div class="empty">'+(activeCatalogGroup==='unclassified'?'Tidak ada produk yang menunggu klasifikasi.':'Belum ada produk di kelompok ini. Tambahkan produk untuk membuat draft pertama.')+'</div>';
};
const loadCatalogProducts=async()=>{
 const d=await api('/admin/catalog/products?limit=100'),rows=d.items||[];
 const details=await Promise.all(rows.map(async x=>{try{return await api('/admin/catalog/products/'+encodeURIComponent(x.id))}catch{return null}}));
 catalogProductRows=rows.map((x,i)=>({...x,_rate:(details[i]?.rates||[]).find(r=>r.status==='draft')||(details[i]?.rates||[]).find(r=>r.status==='active')||null}));
 Object.keys(catalogGroupLabels).forEach(g=>{const el=catalogHome.querySelector('[data-group-count="'+g+'"]');if(el)el.textContent=catalogProductRows.filter(x=>catalogGroupOf(x)===g).length+' produk'});const tourTotal=catalogHome.querySelector('[data-group-count="tour_total"]');if(tourTotal)tourTotal.textContent=catalogProductRows.filter(x=>['day_tour','multi_day_tour'].includes(catalogGroupOf(x))).length+' produk';
 renderCatalogProductList();
};
const editCatalogProduct=async id=>{
 try{
  const detail=await api('/admin/catalog/products/'+encodeURIComponent(id)),p=detail.product||detail;
  if(!['draft','published'].includes(p.status)){notify('Produk arsip tidak dapat diedit sebelum dipulihkan.');return}
  await loadCatalogCategories();await loadCatalogFleetModels();
  const group=catalogGroupOf(p);if(group==='unclassified'){notify('Produk lama perlu diklasifikasikan terlebih dahulu.');return}
  let body={};try{body=typeof p.content==='string'?JSON.parse(p.content||'{}'):(p.content||{})}catch{}
  editingCatalogRates=detail.rates||[];const rate=editingCatalogRates.find(x=>x.status==='draft')||editingCatalogRates.find(x=>x.status==='active')||null;const rateSelector=$('catalogRateSelector');rateSelector.innerHTML='<option value="">Opsi harga baru</option>'+editingCatalogRates.map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML(x.label)+' · '+escapeHTML(x.status)+' · '+escapeHTML(x.amount)+'</option>').join('');rateSelector.value=rate?.id||'';
  const form=$('catalogProductForm');editingCatalogProductId=id;editingCatalogRateId=rate?.status==='draft'?rate.id:'';editingCatalogOriginalRate=rate?.status==='active'?rate:null;editingCatalogContent=body;form.querySelector('[name=cost_amount]').value=rate?.cost_amount||'';
  $('catalogType').value=group;$('catalogType').dispatchEvent(new Event('change'));
  $('catalogCategory').value=detail.categories?.[0]?.id||'';
  $('catalogFleetModel').value=p.fleet_vehicle_model_id||'';
  $('catalogName').value=p.name||'';$('catalogSlug').value=p.slug||'';
  setCatalogRateFields(rate);
  form.querySelector('[name=summary]').value=p.summary||'';
  form.querySelector('[name=description]').value=body.description||'';
  form.querySelector('[name=tour_catalog_group]').value=body.catalog_group||'normal';form.querySelector('[name=region_slug]').value=body.region_slug||'central';form.querySelector('[name=location_label]').value=body.location_label||'';form.querySelector('[name=duration_label]').value=body.duration_label||'';form.querySelector('[name=duration_days]').value=body.duration_days||'';form.querySelector('[name=duration_nights]').value=body.duration_nights??'';
  form.querySelector('[name=image_url]').value=body.image_url||'';
  form.querySelector('[name=image_alt]').value=body.image_alt||'';
  const lines=(items,fields)=> (items||[]).map(x=>fields.map(k=>String(x[k]||'')).join(' | ')).join('\n');
  form.querySelector('[name=hero_eyebrow]').value=body.hero_eyebrow||'';form.querySelector('[name=hero_subtitle]').value=body.hero_subtitle||'';form.querySelector('[name=hero_facts]').value=(body.hero_facts||[]).join(' | ');form.querySelector('[name=hero_booking_label]').value=body.hero_booking_label||'';form.querySelector('[name=hero_booking_url]').value=body.hero_booking_url||'';form.querySelector('[name=hero_itinerary_label]').value=body.hero_itinerary_label||'';form.querySelector('[name=destinations_eyebrow]').value=body.destinations_eyebrow||'';form.querySelector('[name=destinations_title]').value=body.destinations_title||'';form.querySelector('[name=destinations_description]').value=body.destinations_description||'';form.querySelector('[name=itinerary_eyebrow]').value=body.itinerary_eyebrow||'';form.querySelector('[name=itinerary_title]').value=body.itinerary_title||'';form.querySelector('[name=itinerary_description]').value=body.itinerary_description||'';form.querySelector('[name=pricing_eyebrow]').value=body.pricing_eyebrow||'';form.querySelector('[name=pricing_title]').value=body.pricing_title||'';form.querySelector('[name=pricing_description]').value=body.pricing_description||'';form.querySelector('[name=trip_info_eyebrow]').value=body.trip_info_eyebrow||'';form.querySelector('[name=trip_info_title]').value=body.trip_info_title||'';form.querySelector('[name=service_eyebrow]').value=body.service_eyebrow||'';form.querySelector('[name=faq_eyebrow]').value=body.faq_eyebrow||'';form.querySelector('[name=faq_title]').value=body.faq_title||'';form.querySelector('[name=faq_description]').value=body.faq_description||'';form.querySelector('[name=related_eyebrow]').value=body.related_eyebrow||'';form.querySelector('[name=related_description]').value=body.related_description||'';
  form.querySelector('[name=intro_eyebrow]').value=body.intro_eyebrow||'';
  form.querySelector('[name=intro_title]').value=body.intro_title||'';
  form.querySelector('[name=intro_paragraphs]').value=(body.intro_paragraphs||[]).join('\n\n');
  form.querySelector('[name=page_benefits]').value=lines(body.benefits,['title','description']);
  form.querySelector('[name=page_destinations]').value=lines(body.destinations,['name','label','description','image_url','image_alt']);
  form.querySelector('[name=page_trip_info]').value=lines(body.trip_info,['title','description']);
  form.querySelector('[name=service_title]').value=body.service_title||'';
  form.querySelector('[name=service_paragraphs]').value=(body.service_paragraphs||[]).join('\n\n');
  ['cta_eyebrow','cta_title','cta_description','cta_label','cta_url','related_title'].forEach(k=>{const el=form.querySelector('[name='+k+']');if(el)el.value=body[k]||''});
  form.querySelector('[name=page_related]').value=lines(body.related,['label','title','description','url','image_url','image_alt']);
  const days=detail.itinerary_days||[];
  form.querySelector('[name=itinerary]').value=JSON.stringify(days.map((day,index)=>({day_number:index+1,title:day.title||('Hari '+(index+1)),description:day.description||'',items:(day.items||[]).map(x=>({start_time:String(x.start_time||'').slice(0,5),end_time:String(x.end_time||'').slice(0,5),title:x.title||'',description:x.description||'',location_name:x.location_name||x.title||''}))})));renderCatalogItineraryBuilder(form.querySelector('[name=itinerary]').value);
  form.querySelector('[name=faqs]').value=(detail.faqs||[]).map(x=>x.question+' | '+x.answer).join('\n');
  const seo=detail.seo||{};form.querySelector('[name=seo_title]').value=seo.meta_title||'';form.querySelector('[name=seo_description]').value=seo.meta_description||'';
  form.querySelector('[name=amount]').value=rate?.amount||'';
  form.querySelector('[name=compare_at_amount]').value=rate?.compare_at_amount||'';
  form.querySelector('[name=cost_amount]').value=rate?.cost_amount||'';
  form.querySelector('[name=rate_unit]').value=rate?.rate_unit||(['rental_with_driver','rental_self_drive'].includes(group)?'per_day':'per_person');
  form.querySelector('[name=currency]').value=rate?.currency||'IDR';
  editingCatalogProductStatus=p.status;
  $('catalogSaveStatus').textContent=p.status==='published'?'Perubahan konten tersimpan langsung ke website. Harga baru diterapkan saat tombol Simpan perubahan ditekan.':'Produk masih draft. Pilih Simpan draft atau Simpan & terbitkan.';
  form.querySelector('#catalogSaveDraft').hidden=p.status==='published';
  form.querySelector('#catalogPublishSubmit').textContent=p.status==='published'?'Simpan perubahan langsung':'Simpan & terbitkan';
  $('catalogView')?.scrollIntoView({behavior:'smooth',block:'start'});
  showCatalogPanel('editor');window.scrollTo(0,0);
 }catch(err){notify(err.message||'Draft produk gagal dimuat.')}
};
document.addEventListener('click',async event=>{
 const unpublish=event.target.closest('[data-unpublish-catalog-product]');
 if(unpublish){
  const productId=unpublish.dataset.unpublishCatalogProduct;unpublish.disabled=true;
  try{await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/unpublish',{method:'POST'});await loadCatalogProducts();notify('Produk ditarik dari website dan kembali menjadi draft.')}
  catch(err){notify(err.message||'Penarikan publikasi gagal.')}
  finally{unpublish.disabled=false}
  return;
 }
 const publish=event.target.closest('[data-publish-catalog-product]');
 if(publish){
  const productId=publish.dataset.publishCatalogProduct,rateId=publish.dataset.rateId||'';publish.disabled=true;
  try{await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/publish',{method:'POST',body:JSON.stringify({rate_id:rateId})});await loadCatalogProducts();notify('Produk dan harga berhasil diterapkan ke website.')}
  catch(err){notify(err.message||'Publikasi atau penerapan harga gagal.')}
  finally{publish.disabled=false}
 }
});
document.addEventListener('click',async event=>{const clone=event.target.closest('[data-clone-catalog-product]');if(clone){clone.disabled=true;try{await editCatalogProduct(clone.dataset.cloneCatalogProduct);if(!editingCatalogProductId)return;const sourceName=$('catalogName').value||'Produk';const sourceSlug=$('catalogSlug').value||'produk';const selectedRateId=editingCatalogRateId||editingCatalogOriginalRate?.id||'';clonePendingRates=editingCatalogRates.filter(rate=>rate.id!==selectedRateId).map(rate=>({label:rate.label,amount:String(rate.amount),compare_at_amount:String(rate.compare_at_amount||''),cost_amount:rate.cost_amount?String(rate.cost_amount):'',currency:rate.currency||'IDR',rate_unit:rate.rate_unit||'per_person'}));editingCatalogProductId='';editingCatalogRateId='';editingCatalogOriginalRate=null;editingCatalogProductStatus='draft';editingCatalogRates=[];$('catalogName').value=sourceName+' (Salinan)';$('catalogSlug').value=sourceSlug+'-salinan-'+Date.now().toString(36);$('catalogRateSelector').innerHTML='<option value="">Opsi harga baru</option>';$('catalogSaveStatus').textContent='Salinan dibuat sebagai produk baru. Konten disalin; produk asal tidak berubah. Periksa nama, slug, dan harga sebelum menyimpan.';$('catalogSaveDraft').hidden=false;$('catalogPublishSubmit').hidden=false;$('catalogPublishSubmit').textContent='Simpan & terbitkan';notify('Salinan siap diedit sebagai produk baru.')}catch(err){notify(err.message||'Produk gagal di-clone.')}finally{clone.disabled=false}return}const legacy=event.target.closest('[data-classify-catalog-product]');if(legacy){const row=catalogProductRows.find(x=>x.id===legacy.dataset.classifyCatalogProduct);if(!row)return;$('catalogClassificationForm').reset();$('catalogClassifyProductId').value=row.id;$('catalogClassifyProductName').value=row.name+' · '+row.product_type;$('catalogClassificationStatus').textContent='Alasan klasifikasi akan disimpan sebagai riwayat audit.';$('catalogClassificationPanel').classList.remove('hidden');$('catalogClassificationPanel').scrollIntoView({behavior:'smooth',block:'nearest'});return}const button=event.target.closest('[data-edit-catalog-product]');if(button){button.disabled=true;editCatalogProduct(button.dataset.editCatalogProduct).finally(()=>button.disabled=false)}});
$('catalogClassificationClose').addEventListener('click',()=>$('catalogClassificationPanel').classList.add('hidden'));
$('catalogRateSelector').addEventListener('change',()=>{const id=$('catalogRateSelector').value;const rate=editingCatalogRates.find(x=>x.id===id)||null;setCatalogRateFields(rate)});
$('catalogAddRate').addEventListener('click',()=>{$('catalogRateSelector').value='';setCatalogRateFields(null);$('catalogProductForm').querySelector('[name=rate_label]').value='';$('catalogProductForm').querySelector('[name=amount]').focus()});

$('catalogClassificationForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,data=new FormData(form),id=String(data.get('product_id')||''),group=String(data.get('commercial_group')||''),reason=String(data.get('reason')||'').trim(),button=e.submitter;if(!id||!catalogKnownGroups.has(group)||reason.length<10||reason.length>500){notify('Periksa kelompok dan alasan klasifikasi.');return}button.disabled=true;$('catalogClassificationStatus').textContent='Menyimpan klasifikasi dan jejak audit…';try{await api('/admin/catalog/products/'+encodeURIComponent(id)+'/classification',{method:'PUT',body:JSON.stringify({commercial_group:group,reason})});$('catalogClassificationPanel').classList.add('hidden');await loadCatalogProducts();notify('Klasifikasi produk tersimpan.')}catch(err){$('catalogClassificationStatus').textContent=err.message||'Klasifikasi gagal disimpan.';notify(err.message||'Klasifikasi gagal disimpan.')}finally{button.disabled=false}});
const loadCatalog=async()=>{const status=$('catalogLoadError');if(status){status.hidden=true;status.textContent=''}try{await Promise.all([loadCatalogCategories(),loadCatalogFleetModels(),loadCatalogProducts()]);showCatalogPanel('home')}catch(e){if(status){status.textContent='CMS belum dapat memuat data dari server: '+(e.message||'Terjadi gangguan koneksi.')+' Tekan Muat ulang untuk mencoba lagi.';status.hidden=false}const list=$('catalogProductList');if(list)list.innerHTML='<div class="empty">'+escapeHTML(e.message)+'</div>';showCatalogPanel('home')}};
document.addEventListener('click',event=>{if(event.target.closest('.side-link[data-view="catalog"]'))loadCatalog()});
$('catalogType').dispatchEvent(new Event('change'));
$('catalogReload').addEventListener('click',()=>loadCatalog().then(()=>notify('Katalog diperbarui.')));
$('catalogType').addEventListener('change',e=>{const group=e.target.value,isRental=['rental_with_driver','rental_self_drive'].includes(group),isTour=['day_tour','multi_day_tour'].includes(group);document.querySelector('.catalog-page-content-editor')?.classList.toggle('hidden',!isTour);$('catalogCategory').disabled=group!=='experience_ticket';$('catalogFleetModelWrap').classList.toggle('hidden',!isRental);$('catalogTicketNote').classList.toggle('hidden',group!=='experience_ticket');$('catalogPublishSubmit').disabled=group==='experience_ticket';$('catalogPublishSubmit').textContent=group==='experience_ticket'?'Publikasi tiket belum tersedia':editingCatalogProductStatus==='published'?'Simpan perubahan langsung':'Simpan & terbitkan';$('catalogPublishSubmit').title=group==='experience_ticket'?'Penerbitan tiket memerlukan sesi, kuota, dan voucher yang belum tersedia.':'';$('catalogTourGroupWrap').classList.toggle('hidden',group!=='day_tour');$('catalogTourRegionWrap').classList.toggle('hidden',!isTour);$('catalogTourLocationWrap').classList.toggle('hidden',!isTour);$('catalogDurationLabelWrap').classList.toggle('hidden',group!=='day_tour');$('catalogDurationDaysWrap').classList.toggle('hidden',group!=='multi_day_tour');$('catalogDurationNightsWrap').classList.toggle('hidden',group!=='multi_day_tour');if(!editingCatalogProductId){$('catalogProductForm').querySelector('[name=rate_label]').value=isRental?'Per hari':group==='day_tour'||group==='multi_day_tour'?'Per orang':'Per tiket';$('catalogProductForm').querySelector('[name=rate_unit]').value=isRental?'per_day':'per_person'}});
$('catalogName').addEventListener('input',()=>{$('catalogSlug').value=$('catalogName').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});
const parseCatalogItinerary=(raw,group)=>{
 const source=String(raw||'').trim();
 if(!source)return [];
 if(source.startsWith('[')){
  let days;try{days=JSON.parse(source)}catch{throw new Error('Data itinerary tidak terbaca. Periksa kembali daftar hari dan kunjungan.')}
  if(!Array.isArray(days))throw new Error('Format itinerary tidak valid.');
  return days.map((day,index)=>({day_number:index+1,title:String(day.title||('Hari '+(index+1))).trim(),description:String(day.description||'').trim(),items:(Array.isArray(day.items)?day.items:[]).filter(x=>String(x.title||'').trim()).map(x=>({title:String(x.title).trim(),description:String(x.description||'').trim(),start_time:String(x.start_time||''),end_time:String(x.end_time||''),location_name:String(x.location_name||x.title||'').trim()}))}));
 }
 const lines=source.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(group!=='multi_day_tour')return [{day_number:1,title:'Hari 1',description:'',items:lines.map(line=>{const p=line.split('|').map(x=>x.trim());if(p.length>=4&&/^\d{1,2}:\d{2}$/.test(p[0]))return {start_time:p[0],title:p[1],description:p[2]||'',location_name:p[3]||p[1]};if(p.length>=2)return {title:p[0],description:p[1]||'',location_name:p[2]||p[0]};return {title:line,description:'',location_name:line}})}];
 const days=new Map();
 for(const line of lines){const p=line.split('|').map(x=>x.trim());const match=(p[0]||'').match(/^hari\s*(\d+)$/i);if(!match)throw new Error('Format itinerary lama tidak dikenali. Buka kembali dan simpan ulang itinerary.');const n=Number(match[1]);if(!days.has(n))days.set(n,{day_number:n,title:p[1]||('Hari '+n),description:p[2]||'',items:[]});(p[3]||'').split(';').map(x=>x.trim()).filter(Boolean).forEach(x=>days.get(n).items.push({title:x,description:'',location_name:x}));}
 return [...days.values()].sort((a,b)=>a.day_number-b.day_number);
};
const parseCatalogFAQs=raw=>String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(line=>{const p=line.split('|');return {question:(p.shift()||'').trim(),answer:p.join('|').trim()}});

const itineraryBuilder=$('catalogItineraryBuilder'),itineraryRaw=$('catalogItineraryRaw');
const itineraryEscape=escapeHTML;
function renderCatalogItineraryBuilder(raw=''){
 const group=$('catalogType').value,multi=group==='multi_day_tour',isTour=group==='day_tour'||multi;
 const wrapper=itineraryBuilder.closest('.catalog-itinerary-editor');wrapper?.classList.remove('hidden');itineraryBuilder.hidden=!isTour;itineraryRaw.hidden=isTour;
 if(!isTour){itineraryBuilder.replaceChildren();return}
 let days=[];try{days=parseCatalogItinerary(raw,group)}catch{}
 if(!days.length)days=[{day_number:1,title:'Hari 1',description:'',items:[{title:'',description:'',start_time:'',location_name:''}]}];
 $('catalogItineraryHelp').textContent='Isi jam dan destinasi. Tambahkan atau hapus kunjungan di dalam setiap hari.';
 $('catalogAddItineraryDay').hidden=!multi;
 itineraryBuilder.innerHTML=days.map((day,index)=>'<section class="catalog-itinerary-day" data-itinerary-day><div class="catalog-itinerary-day-head"><b>Hari '+(index+1)+'</b><button type="button" class="mini-button" data-remove-itinerary-day>Hapus hari</button></div><div class="field-grid"><label class="wide">Judul hari<input data-day-title maxlength="200" value="'+itineraryEscape(day.title||('Hari '+(index+1)))+'" placeholder="Contoh: Bedugul & sekitarnya"></label><label class="wide">Keterangan hari<textarea data-day-description rows="2" maxlength="1000" placeholder="Gambaran singkat perjalanan hari ini">'+itineraryEscape(day.description||'')+'</textarea></label></div><div class="catalog-itinerary-stops">'+(day.items||[]).map(stop=>'<div class="catalog-itinerary-stop" data-itinerary-stop><label>Mulai<input type="time" data-stop-time value="'+itineraryEscape(String(stop.start_time||'').slice(0,5))+'"></label><label>Selesai<input type="time" data-stop-end-time value="'+itineraryEscape(String(stop.end_time||'').slice(0,5))+'"></label><label>Destinasi / kegiatan<input data-stop-title maxlength="200" value="'+itineraryEscape(stop.title||'')+'" placeholder="Contoh: Ulun Danu Beratan"></label><label class="wide">Keterangan<input data-stop-note maxlength="5000" value="'+itineraryEscape(stop.description||'')+'" placeholder="Apa yang dilakukan di sini?"></label><label class="wide">Lokasi<input data-stop-location maxlength="200" value="'+itineraryEscape(stop.location_name||stop.title||'')+'" placeholder="Contoh: Bedugul, Tabanan"></label><button type="button" class="mini-button" data-remove-itinerary-stop>Hapus kunjungan</button></div>').join('')+'</div><button type="button" class="mini-button" data-add-itinerary-stop>＋ Tambah kunjungan</button></section>').join('');
 addItineraryReorderControls();
 syncCatalogItineraryField();
}
function addItineraryReorderControls(){
 itineraryBuilder.querySelectorAll('[data-itinerary-day]').forEach(day=>{
  const head=day.querySelector('.catalog-itinerary-day-head');
  if(head&&!head.querySelector('[data-move-day]')){const actions=document.createElement('span');actions.className='itinerary-row-actions';actions.innerHTML='<button type="button" class="mini-button" data-move-day="up" aria-label="Pindah hari ke atas">↑</button><button type="button" class="mini-button" data-move-day="down" aria-label="Pindah hari ke bawah">↓</button>';head.append(actions)}
  day.querySelectorAll('[data-itinerary-stop]').forEach(stop=>{if(!stop.querySelector('[data-move-stop]')){const actions=document.createElement('span');actions.className='itinerary-row-actions';actions.innerHTML='<button type="button" class="mini-button" data-move-stop="up" aria-label="Pindah kunjungan ke atas">↑</button><button type="button" class="mini-button" data-move-stop="down" aria-label="Pindah kunjungan ke bawah">↓</button>';stop.append(actions)}});
 });
}
function syncCatalogItineraryField(){
 if(!itineraryBuilder||!itineraryRaw||!['day_tour','multi_day_tour'].includes($('catalogType').value))return;
 const days=[...itineraryBuilder.querySelectorAll('[data-itinerary-day]')].map((day,index)=>({
  day_number:index+1,
  title:day.querySelector('[data-day-title]')?.value.trim()||('Hari '+(index+1)),
  description:day.querySelector('[data-day-description]')?.value.trim()||'',
  items:[...day.querySelectorAll('[data-itinerary-stop]')].map(stop=>({start_time:stop.querySelector('[data-stop-time]')?.value||'',end_time:stop.querySelector('[data-stop-end-time]')?.value||'',title:stop.querySelector('[data-stop-title]')?.value.trim()||'',description:stop.querySelector('[data-stop-note]')?.value.trim()||'',location_name:stop.querySelector('[data-stop-location]')?.value.trim()||''})).filter(item=>item.title)
 }));
 itineraryRaw.value=JSON.stringify(days);
}
function addCatalogItineraryStop(day){
 const wrap=day?.querySelector('.catalog-itinerary-stops');if(!wrap)return;
 const row=document.createElement('div');row.className='catalog-itinerary-stop';row.dataset.itineraryStop='';
 row.innerHTML='<label>Mulai<input type="time" data-stop-time></label><label>Selesai<input type="time" data-stop-end-time></label><label>Destinasi / kegiatan<input data-stop-title maxlength="200" placeholder="Contoh: Pura Ulun Danu Beratan"></label><label class="wide">Keterangan<input data-stop-note maxlength="5000" placeholder="Apa yang dilakukan di sini?"></label><label class="wide">Lokasi<input data-stop-location maxlength="200" placeholder="Contoh: Bedugul, Tabanan"></label><button type="button" class="mini-button" data-remove-itinerary-stop>Hapus kunjungan</button>';
 wrap.append(row);addItineraryReorderControls();syncCatalogItineraryField();
}
function addCatalogItineraryDay(){
 const dayCount=itineraryBuilder.querySelectorAll('[data-itinerary-day]').length+1;
 const day=document.createElement('section');day.className='catalog-itinerary-day';day.dataset.itineraryDay='';
 day.innerHTML='<div class="catalog-itinerary-day-head"><b>Hari '+dayCount+'</b><button type="button" class="mini-button" data-remove-itinerary-day>Hapus hari</button></div><div class="field-grid"><label class="wide">Judul hari<input data-day-title maxlength="200" value="Hari '+dayCount+'" placeholder="Judul perjalanan"></label><label class="wide">Keterangan hari<textarea data-day-description rows="2" maxlength="1000" placeholder="Gambaran singkat perjalanan hari ini"></textarea></label></div><div class="catalog-itinerary-stops"></div><button type="button" class="mini-button" data-add-itinerary-stop>＋ Tambah kunjungan</button>';
 itineraryBuilder.append(day);addCatalogItineraryStop(day);addItineraryReorderControls();syncCatalogItineraryField();
}
$('catalogAddItineraryDay').addEventListener('click',addCatalogItineraryDay);
itineraryBuilder.addEventListener('click',event=>{
 const addStop=event.target.closest('[data-add-itinerary-stop]');if(addStop){addCatalogItineraryStop(addStop.closest('[data-itinerary-day]'));return}
 const removeStop=event.target.closest('[data-remove-itinerary-stop]');if(removeStop){const day=removeStop.closest('[data-itinerary-day]');removeStop.closest('[data-itinerary-stop]')?.remove();if(day&&!day.querySelector('[data-itinerary-stop]'))addCatalogItineraryStop(day);syncCatalogItineraryField();return}
 const moveStop=event.target.closest('[data-move-stop]');if(moveStop){const stop=moveStop.closest('[data-itinerary-stop]'),target=moveStop.dataset.moveStop==='up'?stop?.previousElementSibling:stop?.nextElementSibling;if(stop&&target?.matches('[data-itinerary-stop]')){if(moveStop.dataset.moveStop==='up')stop.parentElement.insertBefore(stop,target);else stop.parentElement.insertBefore(target,stop);syncCatalogItineraryField()}return}
 const moveDay=event.target.closest('[data-move-day]');if(moveDay){const day=moveDay.closest('[data-itinerary-day]'),target=moveDay.dataset.moveDay==='up'?day?.previousElementSibling:day?.nextElementSibling;if(day&&target?.matches('[data-itinerary-day]')){if(moveDay.dataset.moveDay==='up')day.parentElement.insertBefore(day,target);else day.parentElement.insertBefore(target,day);[...itineraryBuilder.querySelectorAll('[data-itinerary-day]')].forEach((node,index)=>{const label=node.querySelector('.catalog-itinerary-day-head b');if(label)label.textContent='Hari '+(index+1)});syncCatalogItineraryField()}return}
 const removeDay=event.target.closest('[data-remove-itinerary-day]');if(removeDay){removeDay.closest('[data-itinerary-day]')?.remove();[...itineraryBuilder.querySelectorAll('[data-itinerary-day]')].forEach((node,index)=>{const label=node.querySelector('.catalog-itinerary-day-head b');if(label)label.textContent='Hari '+(index+1);const title=node.querySelector('[data-day-title]');if(title&&!title.value.trim())title.value='Hari '+(index+1)});if(!itineraryBuilder.querySelector('[data-itinerary-day]'))addCatalogItineraryDay();syncCatalogItineraryField()}
});
itineraryBuilder.addEventListener('input',syncCatalogItineraryField);
$('catalogType').addEventListener('change',()=>{const group=$('catalogType').value;if(catalogKnownGroups.has(group)){activeCatalogGroup=group;$('catalogGroupTitle').textContent=catalogGroupLabels[group]}renderCatalogItineraryBuilder(itineraryRaw.value)});

$('catalogProductForm').addEventListener('submit',async e=>{
 e.preventDefault();
 syncCatalogItineraryField();
 const form=e.currentTarget,f=new FormData(form),button=e.submitter,intent=String(button?.value||'draft');
 const group=String(f.get('commercial_group')),types={rental_with_driver:'car_rental',rental_self_drive:'car_rental',day_tour:'one_day_tour',multi_day_tour:'multi_day_tour',experience_ticket:'ticket'};
 const type=types[group],category=String(f.get('category_id')||''),name=String(f.get('name')||'').trim(),slug=String(f.get('slug')||'').trim();
 const salePrice=Number(f.get('amount')),compareText=String(f.get('compare_at_amount')||'').trim(),comparePrice=compareText?Number(compareText):0,costText=String(f.get('cost_amount')||'').trim(),costPrice=costText?Number(costText):0;
 if(!type){notify('Pilih kelompok layanan yang valid.');return}if(intent==='publish'&&group==='experience_ticket'){notify('Penerbitan tiket belum tersedia sampai sesi, kuota, dan voucher terhubung.');return}
 if(group==='experience_ticket'&&!category){notify('Pilih kategori untuk tiket aktivitas atau pengalaman.');return}
 const fleetModel=['rental_with_driver','rental_self_drive'].includes(group)?String(f.get('fleet_vehicle_model_id')||''):'';
 if(['rental_with_driver','rental_self_drive'].includes(group)&&!fleetModel){notify('Pilih salah satu model mobil yang sudah tersedia di katalog tetap.');return}
 if(!Number.isFinite(salePrice)||salePrice<=0){notify('Harga awal / harga jual harus berupa nominal positif.');return}
 if(compareText&&(!Number.isFinite(comparePrice)||comparePrice<=salePrice)){notify('Harga coret harus lebih tinggi daripada harga awal / harga jual.');return}
 if(costText&&(!Number.isFinite(costPrice)||costPrice<0)){notify('Harga modal tidak valid.');return}
 const compareAt=compareText?String(comparePrice):'';
 let itineraryDays,faqs;try{itineraryDays=parseCatalogItinerary(f.get('itinerary'),group);faqs=parseCatalogFAQs(f.get('faqs'))}catch(err){notify(err.message);return}
 if(faqs.some(x=>!x.question||!x.answer)){notify('Setiap FAQ harus berisi pertanyaan dan jawaban yang dipisahkan tanda |.');return}
 button.disabled=true;
 $('catalogSaveStatus').textContent=intent==='publish'?'Menyimpan konten dan menerapkan harga ke website…':'Menyimpan perubahan…';
 try{
  const rateLabel=String(f.get('rate_label')||'Per hari');
  const pricingOptions=Array.isArray(editingCatalogContent.pricing_options)?editingCatalogContent.pricing_options.slice():[];
  const included=String(f.get('rate_included')||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const excluded=String(f.get('rate_excluded')||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const priceOption={label:rateLabel,amount:String(salePrice),compare_at_amount:compareAt,unit:String(f.get('rate_unit')||'per_day'),included,excluded};
  const optionIndex=pricingOptions.findIndex(option=>option.label===rateLabel);if(optionIndex>=0)pricingOptions[optionIndex]=priceOption;else pricingOptions.push(priceOption);
  const parseRows=(raw,keys)=>String(raw||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean).map(line=>{const parts=line.split('|').map(x=>x.trim());return Object.fromEntries(keys.map((key,index)=>[key,parts[index]||'']))});
  const paragraphs=raw=>String(raw||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
  const content={...editingCatalogContent,description:String(f.get('description')||''),image_url:String(f.get('image_url')||''),image_alt:String(f.get('image_alt')||''),hero_eyebrow:String(f.get('hero_eyebrow')||''),hero_subtitle:String(f.get('hero_subtitle')||''),hero_facts:String(f.get('hero_facts')||'').split('|').map(x=>x.trim()).filter(Boolean),hero_booking_label:String(f.get('hero_booking_label')||''),hero_booking_url:String(f.get('hero_booking_url')||''),hero_itinerary_label:String(f.get('hero_itinerary_label')||''),destinations_eyebrow:String(f.get('destinations_eyebrow')||''),destinations_title:String(f.get('destinations_title')||''),destinations_description:String(f.get('destinations_description')||''),itinerary_eyebrow:String(f.get('itinerary_eyebrow')||''),itinerary_title:String(f.get('itinerary_title')||''),itinerary_description:String(f.get('itinerary_description')||''),pricing_eyebrow:String(f.get('pricing_eyebrow')||''),pricing_title:String(f.get('pricing_title')||''),pricing_description:String(f.get('pricing_description')||''),trip_info_eyebrow:String(f.get('trip_info_eyebrow')||''),trip_info_title:String(f.get('trip_info_title')||''),service_eyebrow:String(f.get('service_eyebrow')||''),faq_eyebrow:String(f.get('faq_eyebrow')||''),faq_title:String(f.get('faq_title')||''),faq_description:String(f.get('faq_description')||''),related_eyebrow:String(f.get('related_eyebrow')||''),related_description:String(f.get('related_description')||''),intro_eyebrow:String(f.get('intro_eyebrow')||''),intro_title:String(f.get('intro_title')||''),intro_paragraphs:paragraphs(f.get('intro_paragraphs')),benefits:parseRows(f.get('page_benefits'),['title','description']),destinations:parseRows(f.get('page_destinations'),['name','label','description','image_url','image_alt']),trip_info:parseRows(f.get('page_trip_info'),['title','description']),service_title:String(f.get('service_title')||''),service_paragraphs:paragraphs(f.get('service_paragraphs')),cta_eyebrow:String(f.get('cta_eyebrow')||''),cta_title:String(f.get('cta_title')||''),cta_description:String(f.get('cta_description')||''),cta_label:String(f.get('cta_label')||''),cta_url:String(f.get('cta_url')||''),related_title:String(f.get('related_title')||''),related:parseRows(f.get('page_related'),['label','title','description','url','image_url','image_alt']),catalog_group:String(f.get('tour_catalog_group')||editingCatalogContent.catalog_group||'normal'),region_slug:String(f.get('region_slug')||editingCatalogContent.region_slug||'central'),region_label:({north:'Bali Utara',central:'Bali Tengah',south:'Bali Selatan',east:'Bali Timur',island:'Pulau sekitar Bali'})[String(f.get('region_slug')||editingCatalogContent.region_slug||'central')],location_label:String(f.get('location_label')||''),duration_label:String(f.get('duration_label')||''),duration_days:Number(f.get('duration_days')||0),duration_nights:Number(f.get('duration_nights')||0),pricing_options:pricingOptions};
  if(fleetModel){content.vehicle_code=String(content.vehicle_code||slug.replace(/^sewa-mobil-/,'').replace(/-bali$/,''));content.detail_template='vehicle'}
  const productPayload={product_type:type,category_ids:category?[category]:[],fleet_vehicle_model_id:fleetModel,slug,name,summary:String(f.get('summary')||''),content,itinerary_days:itineraryDays,faqs,seo:{meta_title:String(f.get('seo_title')||name),meta_description:String(f.get('seo_description')||f.get('summary')||''),robots_directive:editingCatalogProductStatus==='published'?'index,follow':'noindex,nofollow',structured_data:{}}};
  const productResponse=editingCatalogProductId?await api('/admin/catalog/products/'+encodeURIComponent(editingCatalogProductId),{method:'PUT',body:JSON.stringify(productPayload)}):await api('/admin/catalog/products',{method:'POST',body:JSON.stringify(productPayload)});
  const product=productResponse.product||productResponse,productId=product.id||editingCatalogProductId;
  await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/classification',{method:'PUT',body:JSON.stringify({commercial_group:group,reason:'Perubahan klasifikasi melalui CMS Owner.'})});
  const ratePayload={label:rateLabel,amount:String(salePrice),compare_at_amount:compareAt,currency:String(f.get('currency')||'IDR'),rate_unit:String(f.get('rate_unit')||'per_day')};if(costText)ratePayload.cost_amount=String(costPrice);
  const rateChanged=!!editingCatalogRateId||!editingCatalogOriginalRate||String(Number(editingCatalogOriginalRate.amount))!==String(Number(ratePayload.amount))||String(Number(editingCatalogOriginalRate.compare_at_amount||0))!==String(Number(ratePayload.compare_at_amount||0))||String(Number(editingCatalogOriginalRate.cost_amount||0))!==String(Number(ratePayload.cost_amount||0))||editingCatalogOriginalRate.label!==ratePayload.label||editingCatalogOriginalRate.rate_unit!==ratePayload.rate_unit||editingCatalogOriginalRate.currency!==ratePayload.currency;
  if(editingCatalogProductId&&editingCatalogRateId)await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/rates/'+encodeURIComponent(editingCatalogRateId),{method:'PUT',body:JSON.stringify(ratePayload)});
  else if(rateChanged)await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/rates',{method:'POST',body:JSON.stringify(ratePayload)});
  if(!editingCatalogProductId&&clonePendingRates.length){for(const copiedRate of clonePendingRates){const copiedPayload={label:copiedRate.label,amount:copiedRate.amount,compare_at_amount:copiedRate.compare_at_amount,currency:copiedRate.currency,rate_unit:copiedRate.rate_unit};if(copiedRate.cost_amount)copiedPayload.cost_amount=copiedRate.cost_amount;await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/rates',{method:'POST',body:JSON.stringify(copiedPayload)})}}
  const detail=await api('/admin/catalog/products/'+encodeURIComponent(productId));
  const pendingRate=(detail.rates||[]).find(x=>x.status==='draft');
  if(intent==='publish'&&(product.status==='draft'||pendingRate)){
   await api('/admin/catalog/products/'+encodeURIComponent(productId)+'/publish',{method:'POST',body:JSON.stringify({rate_id:pendingRate?.id||''})});
  }
  const message=intent==='publish'?(product.status==='published'?'Perubahan dan harga baru berhasil diterapkan ke website.':'Produk berhasil diterbitkan ke website.'):(product.status==='published'?'Perubahan konten langsung tersimpan di website. Harga baru masih menunggu diterapkan.':'Draft tersimpan. Tekan Simpan & terbitkan saat siap ditayangkan.');
  $('catalogSaveStatus').textContent=message;notify(message);
  form.reset();editingCatalogProductId='';editingCatalogRateId='';editingCatalogOriginalRate=null;editingCatalogContent={};editingCatalogRates=[];clonePendingRates=[];editingCatalogProductStatus='draft';
  $('catalogSlug').value='';$('catalogType').value=activeCatalogGroup;$('catalogType').dispatchEvent(new Event('change'));
  form.querySelector('#catalogSaveDraft').hidden=false;form.querySelector('#catalogPublishSubmit').hidden=false;form.querySelector('#catalogPublishSubmit').textContent='Simpan & terbitkan';
  await loadCatalog();showCatalogPanel('list');
 }catch(err){$('catalogSaveStatus').textContent=err.message||'Gagal menyimpan produk.';notify(err.message||'Gagal menyimpan produk.')}
 finally{button.disabled=false}
});
// Preview uses the same public detail templates; draft data is passed only to the opener window.
const catalogPreviewOrigin='https://baguskristiansianturi.github.io';
let catalogPreviewWindow=null,catalogPreviewProduct=null;
window.addEventListener('message',event=>{
 if(event.origin!==catalogPreviewOrigin||event.source!==catalogPreviewWindow)return;
 if(event.data?.type==='BALI_TRANS_PREVIEW_READY'&&catalogPreviewProduct&&catalogPreviewWindow){
  catalogPreviewWindow.postMessage({type:'BALI_TRANS_CMS_PREVIEW',product:catalogPreviewProduct},catalogPreviewOrigin);
 }
});
$('catalogPreviewProduct').addEventListener('click',()=>{
 const form=$('catalogProductForm');if(!form.reportValidity())return;
 syncCatalogItineraryField();
 const f=new FormData(form),group=String(f.get('commercial_group')),slug=String(f.get('slug')||'').trim(),name=String(f.get('name')||'').trim();
 const salePrice=Number(f.get('amount')),compareText=String(f.get('compare_at_amount')||'').trim(),comparePrice=compareText?Number(compareText):0,costText=String(f.get('cost_amount')||'').trim(),costPrice=costText?Number(costText):0;
 if(!Number.isFinite(salePrice)||salePrice<=0||(compareText&&(!Number.isFinite(comparePrice)||comparePrice<=salePrice))){notify('Periksa harga awal dan harga coret sebelum preview.');return}
 const compareAt=compareText?String(comparePrice):'';
 let itineraryDays,faqs;try{itineraryDays=parseCatalogItinerary(f.get('itinerary'),group);faqs=parseCatalogFAQs(f.get('faqs'))}catch(err){notify(err.message);return}
 const vehicleCode=slug.replace(/^sewa-mobil-/,'').replace(/-bali$/,'');
  const parseRows=(raw,keys)=>String(raw||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean).map(line=>{const parts=line.split('|').map(x=>x.trim());return Object.fromEntries(keys.map((key,index)=>[key,parts[index]||'']))});
  const paragraphs=raw=>String(raw||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
  const content={...editingCatalogContent,description:String(f.get('description')||''),image_url:String(f.get('image_url')||''),image_alt:String(f.get('image_alt')||''),hero_eyebrow:String(f.get('hero_eyebrow')||''),hero_subtitle:String(f.get('hero_subtitle')||''),hero_facts:String(f.get('hero_facts')||'').split('|').map(x=>x.trim()).filter(Boolean),hero_booking_label:String(f.get('hero_booking_label')||''),hero_booking_url:String(f.get('hero_booking_url')||''),hero_itinerary_label:String(f.get('hero_itinerary_label')||''),destinations_eyebrow:String(f.get('destinations_eyebrow')||''),destinations_title:String(f.get('destinations_title')||''),destinations_description:String(f.get('destinations_description')||''),itinerary_eyebrow:String(f.get('itinerary_eyebrow')||''),itinerary_title:String(f.get('itinerary_title')||''),itinerary_description:String(f.get('itinerary_description')||''),pricing_eyebrow:String(f.get('pricing_eyebrow')||''),pricing_title:String(f.get('pricing_title')||''),pricing_description:String(f.get('pricing_description')||''),trip_info_eyebrow:String(f.get('trip_info_eyebrow')||''),trip_info_title:String(f.get('trip_info_title')||''),service_eyebrow:String(f.get('service_eyebrow')||''),faq_eyebrow:String(f.get('faq_eyebrow')||''),faq_title:String(f.get('faq_title')||''),faq_description:String(f.get('faq_description')||''),related_eyebrow:String(f.get('related_eyebrow')||''),related_description:String(f.get('related_description')||''),intro_eyebrow:String(f.get('intro_eyebrow')||''),intro_title:String(f.get('intro_title')||''),intro_paragraphs:paragraphs(f.get('intro_paragraphs')),benefits:parseRows(f.get('page_benefits'),['title','description']),destinations:parseRows(f.get('page_destinations'),['name','label','description','image_url','image_alt']),trip_info:parseRows(f.get('page_trip_info'),['title','description']),service_title:String(f.get('service_title')||''),service_paragraphs:paragraphs(f.get('service_paragraphs')),cta_eyebrow:String(f.get('cta_eyebrow')||''),cta_title:String(f.get('cta_title')||''),cta_description:String(f.get('cta_description')||''),cta_label:String(f.get('cta_label')||''),cta_url:String(f.get('cta_url')||''),related_title:String(f.get('related_title')||''),related:parseRows(f.get('page_related'),['label','title','description','url','image_url','image_alt']),vehicle_code:vehicleCode,catalog_group:String(f.get('tour_catalog_group')||editingCatalogContent.catalog_group||'normal'),region_slug:String(f.get('region_slug')||editingCatalogContent.region_slug||'central'),region_label:({north:'Bali Utara',central:'Bali Tengah',south:'Bali Selatan',east:'Bali Timur',island:'Pulau sekitar Bali'})[String(f.get('region_slug')||editingCatalogContent.region_slug||'central')],location_label:String(f.get('location_label')||''),duration_label:String(f.get('duration_label')||''),duration_days:Number(f.get('duration_days')||0),duration_nights:Number(f.get('duration_nights')||0),pricing_options:[{label:String(f.get('rate_label')||'Per hari'),amount:String(salePrice),compare_at_amount:compareAt,unit:String(f.get('rate_unit')||'per_day'),included:String(f.get('rate_included')||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),excluded:String(f.get('rate_excluded')||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)}]};
 catalogPreviewProduct={product_type:group.startsWith('rental_')?'car_rental':group==='day_tour'?'one_day_tour':group==='multi_day_tour'?'multi_day_tour':'ticket',commercial_group:group,self_drive_available:group==='rental_self_drive',slug,name,summary:String(f.get('summary')||''),content,rates:[{label:String(f.get('rate_label')||'Per hari'),amount:String(salePrice),compare_at_amount:compareAt,currency:String(f.get('currency')||'IDR'),rate_unit:String(f.get('rate_unit')||'per_day')}],itinerary_days:itineraryDays,faqs,seo:{meta_title:String(f.get('seo_title')||name),meta_description:String(f.get('seo_description')||f.get('summary')||'')}};
 let previewURL='';
 if(group==='rental_with_driver'||group==='rental_self_drive')previewURL=catalogPreviewOrigin+'/bali-trans/detail-mobil-bali.html?vehicle='+encodeURIComponent(vehicleCode)+'&cms-preview=1';
 else if(group==='day_tour')previewURL=catalogPreviewOrigin+'/bali-trans/bedugul-tour.html?slug='+encodeURIComponent(slug)+'&cms-preview=1';
 else if(group==='multi_day_tour')previewURL=catalogPreviewOrigin+'/bali-trans/paket-tour-detail.html?slug='+encodeURIComponent(slug)+'&cms-preview=1';
 else {notify('Preview template untuk tiket aktivitas belum diaktifkan.');return}
 catalogPreviewWindow=window.open(previewURL,'bt-catalog-preview');
 if(!catalogPreviewWindow)notify('Browser memblokir jendela preview. Izinkan pop-up untuk membuka pratinjau.');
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

window.addEventListener('bali:admin-logout-request',async()=>{try{await api('/admin/logout',{method:'POST'})}catch{}showGate();window.dispatchEvent(new Event('bali:admin-logout'))});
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
   await renderDirectory();
   window.dispatchEvent(new Event('bali:admin-ready'));
  }catch(e){
   notify('Sesi Owner aktif, tetapi data dashboard gagal dimuat: '+(e.message||'silakan muat ulang.'));
  }
 }finally{
  if(loginButton){loginButton.disabled=false;loginButton.textContent='Masuk';}
  loginStatus.hidden=true;
  window.__BALI_ADMIN_BOOT_COMPLETE=true;
 }
})();
})();