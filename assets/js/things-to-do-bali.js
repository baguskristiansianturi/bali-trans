/* Things to Do Bali — progressive nearby discovery (1–5 km) */
(function(){
 'use strict';
 const $=(s,r=document)=>r.querySelector(s);
 const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const places=[
  {id:'kuta-beach',title:'Pantai Kuta',type:'Referensi',area:'Kuta',lat:-8.7184,lng:115.1686,desc:'Mengenal garis pantai, suasana, aktivitas, dan karakter kawasan Kuta.',img:'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=78'},
  {id:'kuta-art-market',title:'Pasar Seni Kuta',type:'Tempat Belanja',area:'Kuta',lat:-8.7234,lng:115.1712,desc:'Mengenal pasar seni, kerajinan, dan pengalaman belanja lokal di Kuta.',img:'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=78'},
  {id:'kuta-food',title:'Kuliner di Kuta',type:'Kuliner',area:'Kuta',lat:-8.7210,lng:115.1718,desc:'Panduan menemukan makanan lokal dan tempat makan di sekitar Kuta.',img:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=78'},
  {id:'surf-kuta',title:'Belajar Surfing di Kuta',type:'Aktivitas',area:'Kuta',lat:-8.7202,lng:115.1669,desc:'Mengenal ombak Kuta dan pengalaman belajar selancar untuk pemula.',img:'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=78'},
  {id:'seminyak-food',title:'Kuliner Seminyak',type:'Kuliner',area:'Seminyak',lat:-8.6913,lng:115.1687,desc:'Mengenal pilihan tempat makan dan suasana kuliner di Seminyak.',img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=78'},
  {id:'seminyak-shopping',title:'Belanja di Seminyak',type:'Tempat Belanja',area:'Seminyak',lat:-8.6868,lng:115.1597,desc:'Panduan butik, toko desain, dan tempat belanja di Seminyak.',img:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=78'},
  {id:'benoa-water',title:'Water Sport Tanjung Benoa',type:'Aktivitas',area:'Tanjung Benoa',lat:-8.7676,lng:115.2228,desc:'Mengenal kawasan wisata bahari dan beragam aktivitas air di Tanjung Benoa.',img:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=78'},
  {id:'jimbaran-food',title:'Kuliner Jimbaran',type:'Kuliner',area:'Jimbaran',lat:-8.7829,lng:115.1651,desc:'Mengenal kawasan kuliner pesisir dan hidangan laut Jimbaran.',img:'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=78'},
  {id:'ubud-market',title:'Pasar Seni Ubud',type:'Tempat Belanja',area:'Ubud',lat:-8.5069,lng:115.2625,desc:'Mengenal pasar seni dan kerajinan yang menjadi bagian dari kehidupan Ubud.',img:'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=78'}
 ];
 const state={lat:null,lng:null,accuracy:null,locationName:'Lokasi belum diaktifkan',radius:1,autoRadius:true,type:'Semua',query:'',hasLocation:false};
 const search=$('#tdSearchInput'),grid=$('#tdResultsGrid'),count=$('#tdResultCount'),loc=$('#tdLocationStatus'),radiusText=$('#tdRadiusText'),modal=$('#tdFilterModal');
 const km=(a,b,c,d)=>{const R=6371,rad=x=>x*Math.PI/180;const x=rad(c-a),y=rad(d-b);const h=Math.sin(x/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function toast(msg){const t=$('#tdToast');t.textContent=msg;t.classList.add('is-visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('is-visible'),3400);}
 function distanceLabel(p){if(!state.hasLocation)return p.area+' · Bali';const d=km(state.lat,state.lng,p.lat,p.lng);return d<1?(Math.round(d*1000)+' m dari Anda'):(d.toFixed(1).replace('.',',')+' km dari Anda');}
 function render(){
  const q=state.query.trim().toLocaleLowerCase('id');
  let rows=places.map(p=>({...p,distance:state.hasLocation?km(state.lat,state.lng,p.lat,p.lng):null}))
   .filter(p=>(state.type==='Semua'||p.type===state.type)&&(!q||[p.title,p.type,p.area,p.desc].join(' ').toLocaleLowerCase('id').includes(q)));
  if(state.hasLocation){
   rows.sort((a,b)=>a.distance-b.distance);
   // Start at 1 km and widen one kilometre at a time until matching content appears,
   // never exceeding 5 km. This applies to the active search and selected topic.
   let activeRadius=1;
   while(activeRadius<5 && !rows.some(p=>p.distance<=activeRadius)) activeRadius++;
   if(state.autoRadius) state.radius=activeRadius;
   rows=rows.filter(p=>p.distance<=state.radius);
  }
  count.textContent=state.hasLocation?(rows.length+' informasi dalam radius '+state.radius+' km'):(rows.length+' informasi pilihan di Bali');
  radiusText.textContent=state.hasLocation?('Dalam radius '+state.radius+' km dari lokasi Anda'):'Aktifkan lokasi untuk hasil terdekat';
  grid.innerHTML=rows.length?rows.map(p=>'<article class="td-card"><a class="td-card-image" href="#" data-place="'+p.id+'" aria-label="Baca '+esc(p.title)+'"><img src="'+p.img+'" alt="'+esc(p.title+' Bali')+'" loading="lazy" decoding="async"></a><div class="td-card-body"><div class="td-card-meta">'+esc(p.type)+' <span class="dot"></span> '+esc(p.area)+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p><div class="td-card-foot"><span><i class="fa-solid fa-location-dot" aria-hidden="true"></i> '+esc(distanceLabel(p))+'</span><a href="#" data-place="'+p.id+'">Baca panduan <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div></div></article>').join(''):'<div class="td-empty"><strong>Belum ada informasi yang cocok dalam jangkauan ini.</strong>Coba perluas radius pencarian hingga 5 km atau ubah kata pencarian.</div>';
 }
 function setLocation(position){
  state.lat=position.coords.latitude;state.lng=position.coords.longitude;state.accuracy=position.coords.accuracy;state.hasLocation=true;state.radius=1;
  state.locationName='Lokasi Anda terdeteksi';
  loc.innerHTML='<strong>Lokasi Anda terdeteksi</strong> · akurasi GPS sekitar '+Math.round(state.accuracy)+' m';
  $('#tdLocationTitle').textContent='Menampilkan informasi di sekitar Anda';
  $('#tdLocationDescription').textContent='Mulai dari 1 km. Jika belum cukup, pencarian diperluas bertahap hingga 5 km.';
  render();
  toast(state.radius>1?'Belum ada konten pada jarak 1 km. Jangkauan diperluas bertahap hingga '+state.radius+' km.':'Lokasi ditemukan. Menampilkan informasi dalam 1 km terdekat.');
 }
 function locate(){
  if(!navigator.geolocation){toast('Browser ini belum mendukung deteksi lokasi. Silakan pilih kawasan secara manual.');return;}
  loc.textContent='Sedang mendeteksi lokasi perangkat…';
  navigator.geolocation.getCurrentPosition(setLocation,err=>{loc.textContent='Lokasi belum diizinkan';const msg=err.code===1?'Izin lokasi belum diberikan. Anda tetap bisa mencari kawasan melalui kolom pencarian.':'Lokasi tidak berhasil ditemukan. Periksa GPS dan koneksi perangkat.';toast(msg);},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
 }
 function openFilter(){modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
 function closeFilter(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
 $('#tdLocateButton').addEventListener('click',locate);
 $('#tdLocationBannerButton').addEventListener('click',locate);
 $('#tdFilterOpen').addEventListener('click',openFilter);
 $('#tdMobileFilterOpen').addEventListener('click',openFilter);
 $('#tdFilterClose').addEventListener('click',closeFilter);
 modal.addEventListener('click',e=>{if(e.target===modal)closeFilter();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFilter();});
 search.addEventListener('input',()=>{state.query=search.value;render();});
 $('#tdSearchForm').addEventListener('submit',e=>{e.preventDefault();state.query=search.value;render();document.querySelector('#tdResultsHeading').scrollIntoView({behavior:'smooth',block:'start'});});
 $$('.td-category').forEach(b=>b.addEventListener('click',()=>{const type=b.dataset.type;state.type=type;$$('.td-category').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.td-chip[data-filter-type]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filterType===type)));render();}));
 $$('.td-chip[data-filter-type]').forEach(b=>b.addEventListener('click',()=>{$$('.td-chip[data-filter-type]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));state.type=b.dataset.filterType;}));
 $$('.td-chip[data-radius]').forEach(b=>b.addEventListener('click',()=>{$$('.td-chip[data-radius]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));state.radius=Number(b.dataset.radius);state.autoRadius=false;}));
 $('#tdFilterApply').addEventListener('click',()=>{render();closeFilter();});
 $('#tdFilterReset').addEventListener('click',()=>{$$('.td-chip[data-filter-type],.td-chip[data-radius]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filterType==='Semua'||x.dataset.radius==='1')));state.type='Semua';state.radius=1;state.autoRadius=true;render();});
 grid.addEventListener('click',e=>{const a=e.target.closest('[data-place]');if(a){e.preventDefault();const p=places.find(x=>x.id===a.dataset.place);toast('Panduan '+p.title+' akan dibuka saat halaman detail konten tersedia.');}});
 render();
 const stickyBar=$('.td-sticky-search');
 const siteHeader=$('.bt-site-header.bt-home-site-header');
 let stickyFrame=false;
 const updateSticky=()=>{
  if(stickyFrame)return;
  stickyFrame=true;
  window.requestAnimationFrame(()=>{
   stickyFrame=false;
   const headerHeight=siteHeader?siteHeader.offsetHeight:0;
   const shouldReplace=!!siteHeader&&window.scrollY>headerHeight&&stickyBar.getBoundingClientRect().top<=headerHeight+1;
   if(siteHeader)siteHeader.classList.toggle('td-header-replaced',shouldReplace);
   stickyBar.classList.toggle('is-compact',shouldReplace);
   stickyBar.style.top=shouldReplace?'0px':headerHeight+'px';
  });
 };
 window.addEventListener('scroll',updateSticky,{passive:true});
 window.addEventListener('resize',updateSticky);
 updateSticky();
 // Do not request geolocation on page load. Ask only after a clear user action.
})();