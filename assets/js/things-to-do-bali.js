/* Things to Do Bali — interactive prototype with in-page detail navigation */
(function(){
 'use strict';
 const $=(s,r=document)=>r.querySelector(s);
 const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const scene=(name)=>'td-scene--'+name;
 const items=[
  {id:'pantai-kuta',title:'Pantai Kuta',type:'Pantai',area:'Kuta, Badung',summary:'Pantai dengan garis pasir panjang, ombak untuk berselancar, dan suasana matahari terbenam.',scenes:['kuta','sunset','surf'],activities:[['surf-kuta','Berselancar','surf'],['sunset-kuta','Menikmati sunset','sunset'],['main-pantai','Bermain di pantai','sand'],['kuliner-kuta','Menikmati kuliner','food']],lat:-8.7184,lng:115.1686,info:[['ticket','Tiket masuk','Informasi tarif perlu dikonfirmasi kepada pengelola atau otoritas setempat.'],['users','Tarif pengunjung','Kategori dewasa dan anak-anak ditampilkan jika memang ada tarif yang berbeda.'],['clock','Waktu kunjungan','Pilih waktu sesuai aktivitas. Sore hari menjadi salah satu waktu favorit untuk menikmati suasana pantai.'],['info-circle','Catatan kunjungan','Perhatikan kondisi ombak, kebersihan pantai, dan arahan petugas setempat.'],['bag','Persiapan','Bawa perlindungan matahari, air minum, dan pakaian yang sesuai aktivitas.']],note:'Informasi harga pada demo ini belum diverifikasi. Detail tarif akan mengikuti informasi resmi yang dikonfirmasi.',blog:'Cerita dan panduan Pantai Kuta akan ditautkan di sini apabila artikel terkait sudah tersedia.'},
  {id:'pasar-seni-kuta',title:'Pasar Seni Kuta',type:'Belanja',area:'Kuta, Badung',summary:'Temukan kerajinan, suvenir, pakaian, dan oleh-oleh di kawasan Kuta.',scenes:['market','gallery','food'],activities:[['belanja-suvenir','Berburu suvenir','gallery'],['kerajinan-bali','Melihat kerajinan','market'],['kuliner-kuta','Menikmati kuliner sekitar','food']],lat:-8.7234,lng:115.1712,info:[['ticket','Tiket masuk','Tidak ada informasi tiket masuk khusus yang dicantumkan pada demo ini.'],['clock','Waktu berkunjung','Sesuaikan dengan jam operasional kios dan toko.'],['wallet','Belanja','Harga barang mengikuti penjual dan dapat berbeda antar toko.'],['info-circle','Catatan','Periksa barang dan kesepakatan harga sebelum membeli.'],['map','Lokasi','Berada di kawasan Kuta, Kabupaten Badung.']],note:'Harga barang bukan harga tetap. Tanyakan langsung kepada penjual sebelum melakukan pembelian.',blog:'Artikel tentang sejarah dan kehidupan Pasar Seni Kuta dapat ditautkan di sini jika tersedia.'},
  {id:'pura-uluwatu',title:'Pura Uluwatu',type:'Budaya',area:'Pecatu, Badung',summary:'Pura di atas tebing dengan panorama Samudra Hindia dan pengalaman budaya Bali.',scenes:['cliff','sunset','ubud'],activities:[['panorama-uluwatu','Menikmati panorama tebing','cliff'],['kecak-uluwatu','Menonton Tari Kecak','sunset'],['jelajah-pura','Mengenal kawasan pura','gallery']],lat:-8.8291,lng:115.0849,info:[['ticket','Tiket masuk','Tarif tiket perlu dikonfirmasi kepada pengelola sebelum dipublikasikan.'],['users','Kategori tarif','Tarif dewasa dan anak-anak ditampilkan terpisah apabila diberlakukan.'],['clock','Waktu kunjungan','Periksa jadwal kunjungan dan pertunjukan sebelum datang.'],['shirt','Pakaian dan aturan','Ikuti ketentuan berpakaian serta aturan memasuki kawasan pura.'],['info-circle','Catatan','Perhatikan batas aman di area tebing dan ikuti arahan petugas.']],note:'Tarif dan jadwal pertunjukan pada demo belum menjadi informasi resmi. Perlu konfirmasi langsung kepada pengelola.',blog:'Baca cerita, sejarah, dan panduan mengunjungi Uluwatu jika artikel terkait telah diterbitkan.'},
  {id:'ubud',title:'Ubud',type:'Budaya',area:'Ubud, Gianyar',summary:'Kawasan seni dan budaya dengan galeri, pasar, suasana alam, serta pilihan relaksasi.',scenes:['ubud','gallery','spa'],activities:[['pasar-ubud','Mengunjungi pasar seni','market'],['galeri-ubud','Menjelajahi galeri seni','gallery'],['spa-bali','Menikmati spa','spa'],['kuliner-ubud','Kuliner di Ubud','food']],lat:-8.5069,lng:115.2625,info:[['ticket','Tiket masuk','Tergantung tempat atau atraksi spesifik yang dikunjungi di kawasan Ubud.'],['clock','Waktu kunjungan','Luangkan waktu sesuai tempat yang dipilih; kawasan Ubud memiliki banyak titik kunjungan.'],['map','Jelajahi kawasan','Pilih lokasi spesifik agar informasi akses dan biaya lebih akurat.'],['info-circle','Catatan','Ubud merupakan kawasan, bukan satu objek wisata dengan satu tarif masuk.']],note:'Biaya kunjungan ditentukan oleh masing-masing tempat atau aktivitas di kawasan Ubud.',blog:'Temukan cerita dan panduan Ubud melalui artikel Blog yang tersedia.'},
  {id:'water-sports-benoa',title:'Water Sports Tanjung Benoa',type:'Aktivitas',area:'Tanjung Benoa, Badung',summary:'Kawasan aktivitas air dengan berbagai pilihan permainan laut. Pilih aktivitas spesifik untuk melihat produk dan harga.',scenes:['water','surf','kuta'],activities:[['banana-boat','Banana Boat','water'],['snorkeling','Snorkeling','surf'],['diving','Diving','kuta']],lat:-8.7676,lng:115.2228,info:[['ticket','Tiket kawasan','Biaya aktivitas tidak disamakan dengan tiket masuk destinasi.'],['list','Pilih aktivitas','Harga belum ditampilkan pada kategori umum. Pilih Banana Boat, Snorkeling, atau Diving untuk melihat produk spesifik.'],['wallet','Sumber harga','Harga aktivitas mengacu pada katalog produk BDM Trans setelah tersedia dan dikonfirmasi.'],['clock','Durasi','Durasi mengikuti jenis aktivitas dan ketentuan penyedia.'],['info-circle','Catatan','Perhatikan batas usia, kondisi kesehatan, cuaca, dan instruksi keselamatan.']],note:'Kategori Water Sports tidak memiliki satu harga. Harga hanya ditampilkan setelah pengunjung memilih aktivitas yang spesifik.',blog:'Artikel pengalaman aktivitas air dapat ditautkan apabila sudah dibuat.'},
  {id:'spa-bali',title:'Spa di Bali',type:'Relaksasi',area:'Berbagai kawasan di Bali',summary:'Temukan pengalaman relaksasi dan perawatan tubuh. Pilih tempat atau jenis perawatan untuk informasi yang lebih spesifik.',scenes:['spa','ubud','gallery'],activities:[['spa-tradisional','Spa tradisional','spa'],['pijat-aromaterapi','Pijat aromaterapi','gallery'],['perawatan-tubuh','Perawatan tubuh','sand']],info:[['ticket','Biaya kunjungan','Tidak ada tiket masuk umum. Biaya mengikuti tempat dan perawatan yang dipilih.'],['list','Pilih perawatan','Harga perlu mengikuti menu dan produk dari penyedia spa yang spesifik.'],['clock','Durasi','Durasi berbeda menurut jenis perawatan.'],['info-circle','Catatan','Periksa menu, fasilitas, dan ketersediaan layanan sebelum berkunjung.']],note:'Spa adalah kategori pengalaman. Harga baru relevan setelah tempat dan jenis perawatan ditentukan.',blog:'Cerita dan panduan memilih spa di Bali dapat ditautkan jika tersedia.'},
  {id:'surf-kuta',title:'Berselancar di Kuta',type:'Aktivitas',area:'Pantai Kuta, Badung',summary:'Kenali pengalaman berselancar di Pantai Kuta, dari mencoba ombak hingga belajar bersama instruktur.',scenes:['surf','kuta','sunset'],activities:[['pantai-kuta','Pantai Kuta','kuta']],info:[['ticket','Tiket pantai','Informasi tiket pantai mengikuti ketentuan lokasi.'],['wallet','Biaya belajar','Biaya kelas atau penyewaan papan bergantung pada penyedia layanan.'],['info-circle','Catatan','Perhatikan kondisi ombak dan gunakan instruktur bila masih pemula.']],note:'Harga pelajaran dan penyewaan papan belum dicantumkan karena perlu konfirmasi penyedia.',parent:'pantai-kuta'},
  {id:'sunset-kuta',title:'Menikmati Sunset di Kuta',type:'Aktivitas',area:'Pantai Kuta, Badung',summary:'Nikmati perubahan warna langit menjelang senja di tepi Pantai Kuta.',scenes:['sunset','kuta','sand'],activities:[['pantai-kuta','Pantai Kuta','kuta']],info:[['ticket','Tiket masuk','Ikuti ketentuan akses pantai yang berlaku.'],['clock','Waktu terbaik','Datang sebelum matahari terbenam agar memiliki waktu memilih tempat.'],['info-circle','Catatan','Jaga barang pribadi dan kebersihan area pantai.']],note:'Informasi waktu matahari terbenam dapat berubah mengikuti tanggal dan kondisi cuaca.',parent:'pantai-kuta'},
  {id:'main-pantai',title:'Bermain di Pantai Kuta',type:'Aktivitas',area:'Pantai Kuta, Badung',summary:'Menghabiskan waktu di pasir pantai, berjalan di tepi laut, dan menikmati suasana pesisir.',scenes:['sand','kuta','sunset'],activities:[['pantai-kuta','Pantai Kuta','kuta']],info:[['ticket','Tiket masuk','Ikuti ketentuan akses pantai yang berlaku.'],['bag','Persiapan','Bawa perlindungan matahari, air minum, dan pakaian ganti bila diperlukan.'],['info-circle','Catatan','Perhatikan ombak dan arahan petugas pantai.']],note:'Aktivitas santai di pantai tetap perlu memperhatikan kondisi laut dan keselamatan.',parent:'pantai-kuta'},
  {id:'kuliner-kuta',title:'Kuliner di Kuta',type:'Kuliner',area:'Kuta, Badung',summary:'Jelajahi pilihan makanan lokal, kafe, dan tempat makan di sekitar kawasan Kuta.',scenes:['food','market','kuta'],activities:[['pantai-kuta','Pantai Kuta','kuta']],info:[['wallet','Harga makanan','Harga mengikuti menu dan tempat makan yang dipilih.'],['clock','Jam operasional','Setiap tempat makan memiliki jam buka berbeda.'],['info-circle','Catatan','Periksa menu dan harga sebelum memesan.']],note:'Belum ada satu daftar harga untuk seluruh kuliner Kuta. Harga mengikuti masing-masing penyedia.',parent:'pantai-kuta'},
  {id:'banana-boat',title:'Banana Boat',type:'Aktivitas',area:'Tanjung Benoa, Badung',summary:'Aktivitas perahu karet yang ditarik perahu bermotor di perairan Tanjung Benoa.',scenes:['water','surf','kuta'],activities:[['water-sports-benoa','Water Sports Tanjung Benoa','water']],info:[['wallet','Harga aktivitas','Mengacu pada produk Banana Boat BDM Trans setelah tarif dan ketentuan dikonfirmasi.'],['clock','Durasi','Ikuti durasi yang tercantum pada produk.'],['info-circle','Keselamatan','Gunakan perlengkapan keselamatan dan ikuti instruksi operator.']],note:'Harga demo tidak dicantumkan. Harga final mengikuti katalog produk BDM Trans.',parent:'water-sports-benoa'},
  {id:'snorkeling',title:'Snorkeling',type:'Aktivitas',area:'Tanjung Benoa, Badung',summary:'Melihat kehidupan bawah laut dari permukaan dengan perlengkapan snorkeling.',scenes:['water','kuta','surf'],activities:[['water-sports-benoa','Water Sports Tanjung Benoa','water']],info:[['wallet','Harga aktivitas','Mengacu pada produk Snorkeling BDM Trans setelah tarif dan ketentuan dikonfirmasi.'],['bag','Persiapan','Ikuti arahan operator mengenai perlengkapan dan kondisi laut.'],['info-circle','Keselamatan','Pastikan perlengkapan sesuai dan ikuti instruksi pemandu.']],note:'Harga final mengikuti katalog produk BDM Trans dan ketersediaan aktivitas.',parent:'water-sports-benoa'},
  {id:'diving',title:'Diving',type:'Aktivitas',area:'Bali',summary:'Pengalaman menyelam dengan pilihan lokasi, paket, dan persyaratan yang bergantung pada penyedia.',scenes:['water','surf','ubud'],activities:[['water-sports-benoa','Water Sports Tanjung Benoa','water']],info:[['wallet','Harga aktivitas','Harga mengacu pada produk Diving BDM Trans yang spesifik.'],['list','Pilih paket','Lokasi, durasi, perlengkapan, dan persyaratan perlu dipastikan sebelum harga ditampilkan.'],['info-circle','Keselamatan','Persyaratan pengalaman dan kondisi kesehatan mengikuti ketentuan operator.']],note:'Diving merupakan aktivitas spesifik; harga dan persyaratan perlu dikonfirmasi dari produk yang ditawarkan.',parent:'water-sports-benoa'},
  {id:'panorama-uluwatu',title:'Menikmati Panorama Uluwatu',type:'Aktivitas',area:'Pecatu, Badung',summary:'Menikmati pemandangan laut lepas dari kawasan tebing Uluwatu.',scenes:['cliff','sunset','kuta'],activities:[['pura-uluwatu','Pura Uluwatu','cliff']],info:[['ticket','Tiket kawasan','Ikuti ketentuan tiket masuk kawasan yang berlaku.'],['bag','Persiapan','Gunakan alas kaki nyaman dan perlindungan matahari.'],['info-circle','Catatan','Jaga jarak aman dari tepi tebing.']],note:'Tarif akses mengikuti ketentuan pengelola kawasan.',parent:'pura-uluwatu'},
  {id:'kecak-uluwatu',title:'Menonton Tari Kecak',type:'Budaya',area:'Uluwatu, Badung',summary:'Pertunjukan seni tradisional Bali yang dapat dinikmati di kawasan Uluwatu sesuai jadwal.',scenes:['sunset','cliff','gallery'],activities:[['pura-uluwatu','Pura Uluwatu','cliff']],info:[['ticket','Tiket pertunjukan','Harga dan jadwal harus dikonfirmasi kepada penyelenggara pertunjukan.'],['clock','Jadwal','Periksa jadwal pertunjukan pada tanggal kunjungan.'],['info-circle','Catatan','Datang lebih awal untuk mengikuti proses masuk dan mencari tempat duduk.']],note:'Harga pertunjukan dapat berbeda dari tiket masuk kawasan.',parent:'pura-uluwatu'},
  {id:'spa-tradisional',title:'Spa Tradisional Bali',type:'Relaksasi',area:'Berbagai kawasan di Bali',summary:'Pengalaman perawatan tubuh dengan pilihan layanan yang berbeda pada setiap tempat spa.',scenes:['spa','ubud','gallery'],activities:[['spa-bali','Spa di Bali','spa']],info:[['wallet','Harga perawatan','Mengikuti menu dan produk dari tempat spa yang dipilih.'],['clock','Durasi','Pilih durasi sesuai menu perawatan.'],['info-circle','Catatan','Konfirmasikan layanan dan kondisi khusus sebelum memesan.']],note:'Belum ada harga umum untuk kategori spa. Pilih tempat dan perawatan spesifik.',parent:'spa-bali'}
 ];
 const byId=id=>items.find(x=>x.id===id);
 const grid=$('#tdResultsGrid'),search=$('#tdSearchInput'),overlay=$('#tdDetailOverlay'),detail=$('#tdDetailContent');
 const state={type:'Semua',query:'',stack:[],slide:0,scrollY:0};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icon={ticket:'ticket',users:'users',clock:'clock',info:'circle-info', 'info-circle':'circle-info',bag:'bag-shopping',wallet:'wallet',map:'map-location-dot',shirt:'shirt',list:'list-check'};
 function toast(message){const el=$('#tdToast');el.textContent=message;el.classList.add('is-visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('is-visible'),3000);}
 function cardMarkup(p){return '<button class="td-card" type="button" data-open="'+p.id+'"><span class="td-scene '+scene(p.scenes[0])+'"></span><span class="td-card-body"><span class="td-card-meta">'+esc(p.type)+' · '+esc(p.area.split(',')[0])+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><span class="td-card-foot"><span><i class="fa-solid fa-location-dot"></i> '+esc(p.area)+'</span><strong>Lihat detail <i class="fa-solid fa-arrow-right"></i></strong></span></span></button>';}
 function renderList(){
  const q=state.query.toLocaleLowerCase('id');
  const rows=items.filter(p=>!p.parent&&(state.type==='Semua'||p.type===state.type)&&(!q||[p.title,p.type,p.area,p.summary].join(' ').toLocaleLowerCase('id').includes(q)));
  grid.innerHTML=rows.length?rows.map(cardMarkup).join(''):'<div class="td-empty">Belum ada pilihan yang cocok. Coba kata kunci atau kategori lain.</div>';
  $('#tdResultCount').textContent=rows.length+' pilihan';
 }
 function infoMarkup(p){return (p.info||[]).map(([ico,title,copy])=>'<article class="td-info-card"><span class="td-info-icon"><i class="fa-solid fa-'+(icon[ico]||'circle-info')+'"></i></span><h3>'+esc(title)+'</h3><p>'+esc(copy)+'</p></article>').join('');}
 function activityMarkup(p){return (p.activities||[]).map(([id,title,visual])=>{const child=byId(id);return child?'<button class="td-activity-card" type="button" data-open="'+id+'"><span class="td-scene '+scene(visual)+'"></span><strong>'+esc(title)+'</strong><small>Lihat informasi</small></button>':'';}).join('');}
 function renderDetail(){
  const p=byId(state.stack[state.stack.length-1]);if(!p)return;
  state.slide=0;
  const slides=p.scenes||['kuta'];
  const isActivity=!!p.parent;
  detail.innerHTML='<div class="td-detail-hero"><div class="td-scene '+scene(slides[0])+'" id="tdHeroScene" role="img" aria-label="Ilustrasi visual '+esc(p.title)+'"></div><div class="td-hero-controls"><div class="td-hero-dots">'+slides.map((_,i)=>'<button type="button" data-slide="'+i+'" aria-label="Foto '+(i+1)+'" aria-current="'+(i===0)+'"></button>').join('')+'</div><div class="td-hero-arrows"><button type="button" data-slide-prev aria-label="Gambar sebelumnya"><i class="fa-solid fa-chevron-left"></i></button><button type="button" data-slide-next aria-label="Gambar berikutnya"><i class="fa-solid fa-chevron-right"></i></button></div></div></div>'+
   '<header class="td-detail-intro"><p class="td-detail-kicker">'+esc(p.type)+' · '+(isActivity?'Aktivitas':'Things to Do Bali')+'</p><h1>'+esc(p.title)+'</h1><p>'+esc(p.summary)+'</p><a class="td-detail-location" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.title+' '+p.area)+'" target="_blank" rel="noopener"><i class="fa-solid fa-location-dot"></i>'+esc(p.area)+' · Lihat lokasi</a></header>'+
   '<section class="td-detail-section"><h2>Informasi kunjungan</h2><p>Geser kartu untuk melihat keterangan, tiket, dan catatan penting.</p><div class="td-info-rail">'+infoMarkup(p)+'</div></section>'+
   ((p.activities&&p.activities.length)?'<section class="td-detail-section"><h2>'+(isActivity?'Terkait dengan':'Apa yang bisa dilakukan?')+'</h2><p>Pilih aktivitas atau pengalaman untuk melihat informasi ringkasnya.</p><div class="td-activity-grid">'+activityMarkup(p)+'</div></section>':'')+
   '<section class="td-detail-section"><h2>Lokasi</h2><p>Kenali kawasan tempat ini berada.</p><a class="td-related-link" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.title+' '+p.area)+'" target="_blank" rel="noopener"><span><i class="fa-solid fa-map-location-dot"></i> '+esc(p.area)+'<small>Buka lokasi di peta</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></a></section>'+
   '<section class="td-detail-section"><div class="td-detail-bottom-grid"><article class="td-detail-note"><h3>Catatan informasi</h3><p>'+esc(p.note||'Informasi dapat diperbarui setelah konfirmasi sumber.')+'</p></article><article class="td-detail-note"><h3>Cerita & inspirasi</h3><p>'+esc(p.blog||'Artikel terkait dapat ditautkan apabila tersedia.')+'</p></article></div></section>';
  overlay.classList.add('is-open');overlay.setAttribute('aria-hidden','false');overlay.scrollTop=0;
  $('#tdDetailBack').innerHTML='<i class="fa-solid fa-arrow-left"></i><span>'+(state.stack.length>1?'Kembali':'Daftar')+'</span>';
 }
 function openDetail(id){
  const p=byId(id);if(!p)return;
  if(!state.stack.length){state.scrollY=window.scrollY;document.body.style.overflow='hidden';}
  state.stack.push(id);renderDetail();
  try{history.pushState({tdDetail:true,id:id},'','#td-'+id);}catch(e){}
 }
 function onBack(){
  if(!state.stack.length)return;
  if(history.state&&history.state.tdDetail){history.back();return;}
  state.stack.pop();
  if(state.stack.length){renderDetail();return;}
  overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.style.overflow='';window.scrollTo(0,state.scrollY);
 }
 window.addEventListener('popstate',()=>{
  if(!state.stack.length)return;
  state.stack.pop();
  if(state.stack.length){renderDetail();return;}
  overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.style.overflow='';window.scrollTo(0,state.scrollY);
 });
 $('#tdDetailBack').addEventListener('click',onBack);
 grid.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openDetail(b.dataset.open);});
 detail.addEventListener('click',e=>{
  const open=e.target.closest('[data-open]');if(open){openDetail(open.dataset.open);return;}
  const slide=e.target.closest('[data-slide]');if(slide){setSlide(Number(slide.dataset.slide));return;}
  if(e.target.closest('[data-slide-prev]'))setSlide(state.slide-1);
  if(e.target.closest('[data-slide-next]'))setSlide(state.slide+1);
 });
 function setSlide(index){
  const p=byId(state.stack[state.stack.length-1]);if(!p)return;
  const n=p.scenes.length;state.slide=(index+n)%n;
  $('#tdHeroScene').className='td-scene '+scene(p.scenes[state.slide]);
  $$('.td-hero-dots button',detail).forEach((b,i)=>b.setAttribute('aria-current',String(i===state.slide)));
 }
 $('#tdDetailShare').addEventListener('click',async()=>{
  const p=byId(state.stack[state.stack.length-1]);if(!p)return;
  const share={title:p.title,text:p.summary,url:location.href.split('#')[0]+'#td-'+p.id};
  if(navigator.share){try{await navigator.share(share);}catch(e){}}
  else if(navigator.clipboard&&navigator.clipboard.writeText){try{await navigator.clipboard.writeText(share.url);toast('Tautan detail disalin.');}catch(e){toast('Tautan siap dibagikan dari halaman ini.');}}
  else toast('Gunakan alamat halaman ini untuk membagikan informasi.');
 });
 search.addEventListener('input',()=>{state.query=search.value.trim();renderList();});
 $('#tdSearchForm').addEventListener('submit',e=>{e.preventDefault();state.query=search.value.trim();renderList();});
 $$('.td-category').forEach(b=>b.addEventListener('click',()=>{
  state.type=b.dataset.type;
  $$('.td-category').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  renderList();
 }));
 $$('.td-area-card').forEach(b=>b.addEventListener('click',()=>{
  search.value=b.dataset.area;state.query=b.dataset.area;state.type='Semua';
  $$('.td-category').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.type==='Semua')));
  renderList();document.querySelector('.td-content').scrollIntoView({behavior:'smooth',block:'start'});
 }));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.stack.length)onBack();});
 const sticky=$('.td-sticky-search');let ticking=false;
 function updateSticky(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;sticky.classList.toggle('is-compact',sticky.getBoundingClientRect().top<=0&&window.scrollY>120);});}
 window.addEventListener('scroll',updateSticky,{passive:true});window.addEventListener('resize',updateSticky);updateSticky();
 renderList();
})();