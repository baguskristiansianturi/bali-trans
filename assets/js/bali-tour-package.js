/* Bali Trans — Bali Tour Package catalogue.
   Paket lama tetap ditampilkan; paket baru yang diterbitkan dari CMS ditambahkan
   otomatis dan memakai template detail paket yang sama. */
(async function(){
 const packages=[
  {id:'3-hari-2-malam',title:'Paket Wisata Bali 3 Hari 2 Malam',duration:'3 Hari 2 Malam',days:'3 hari',nights:'2 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=1100',alt:'Pura Luhur Uluwatu di tebing Bali',description:'Nikmati Uluwatu, pertunjukan seni Bali, Kintamani, Tirta Empul, Tegallalang, dan senja Tanah Lot dalam perjalanan tiga hari.',href:'./paket-wisata-bali-3-hari-2-malam.html'},
  {id:'4-hari-3-malam',title:'Paket Wisata Bali 4 Hari 3 Malam',duration:'4 Hari 3 Malam',days:'4 hari',nights:'3 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1100',alt:'Pemandangan Kelingking Beach Nusa Penida',description:'Jelajahi Bali Selatan, Ubud, Kintamani, dan Nusa Penida dalam rangkaian perjalanan empat hari.',href:'./paket-wisata-bali-4-hari-3-malam.html'},
  {id:'5-hari-4-malam',title:'Paket Wisata Bali 5 Hari 4 Malam',duration:'5 Hari 4 Malam',days:'5 hari',nights:'4 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1100',alt:'Destinasi wisata Bali dalam paket 5 hari 4 malam',description:'Jelajahi Uluwatu, Bedugul, Nusa Penida, Ubud dan Kintamani dalam lima hari.',href:'./index.html?page=package-5-hari-4-malam'},
  {id:'6-hari-5-malam',title:'Paket Wisata Bali 6 Hari 5 Malam',duration:'6 Hari 5 Malam',days:'6 hari',nights:'5 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Tirta_Gangga_Bali.jpg?width=1100',alt:'Destinasi wisata Bali dalam paket 6 hari 5 malam',description:'Nikmati Bali Selatan, Nusa Penida, Ubud, Kintamani hingga Gate of Heaven di Bali Timur.',href:'./index.html?page=package-6-hari-5-malam'},
  {id:'7-hari-6-malam',title:'Paket Wisata Bali 7 Hari 6 Malam',duration:'7 Hari 6 Malam',days:'7 hari',nights:'6 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Ulun_Danu_Beratan_Temple.jpg?width=1100',alt:'Destinasi wisata Bali dalam paket 7 hari 6 malam',description:'Gabungkan watersport, Nusa Penida, budaya Ubud, dolphin Lovina dan Bali Timur.',href:'./index.html?page=package-7-hari-6-malam'},
  {id:'8-hari-7-malam',title:'Paket Wisata Bali 8 Hari 7 Malam',duration:'8 Hari 7 Malam',days:'8 hari',nights:'7 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Ulun_Danu_Beratan_Temple.jpg?width=1100',alt:'Destinasi wisata Bali dalam paket 8 hari 7 malam',description:'Rute lengkap dari Bali Selatan hingga Ubud, Kintamani, Lovina dan Gate of Heaven.',href:'./index.html?page=package-8-hari-7-malam'},
  {id:'9-hari-8-malam',title:'Paket Wisata Bali 9 Hari 8 Malam',duration:'9 Hari 8 Malam',days:'9 hari',nights:'8 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Jatiluwih_Rice_Terrace_Bali.jpg?width=1100',alt:'Destinasi wisata Bali dalam paket 9 hari 8 malam',description:'Jelajahi Jatiluwih, Nusa Penida, Ubud, Lovina dan pesona Bali Timur.',href:'./index.html?page=package-9-hari-8-malam'},
  {id:'10-hari-9-malam',title:'Paket Wisata Bali 10 Hari 9 Malam',duration:'10 Hari 9 Malam',days:'10 hari',nights:'9 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Beach_Nusa_Penida.jpg?width=1100',alt:'Destinasi wisata Bali dalam paket 10 hari 9 malam',description:'Eksplorasi Bali dan menginap di Nusa Penida dalam perjalanan sepuluh hari.',href:'./index.html?page=package-10-hari-9-malam'}
 ];
 const packageFolders={'3-hari-2-malam':'paket-wisata-bali-3-hari-2-malam','4-hari-3-malam':'paket-wisata-bali-4-hari-3-malam','5-hari-4-malam':'package-5-hari-4-malam','6-hari-5-malam':'package-6-hari-5-malam','7-hari-6-malam':'package-7-hari-6-malam','8-hari-7-malam':'package-8-hari-7-malam','9-hari-8-malam':'package-9-hari-8-malam','10-hari-9-malam':'package-10-hari-9-malam'};
 const loadPackageData=id=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./produk-dan-layanan/paket-wisata-bali/packages/'+(packageFolders[id]||('package-'+id))+'/package.js';script.onload=resolve;script.onerror=()=>reject(new Error('Data paket tidak dapat dimuat: '+id));document.head.appendChild(script)});
 const root=document.getElementById('btpw-package-catalog');if(!root)return;
 try{
  await Promise.all(packages.map(pkg=>loadPackageData(pkg.id)));
  packages.forEach(pkg=>{const data=pkg.id==='3-hari-2-malam'?window.BALI_TOUR_PACKAGE_3D_DATA:pkg.id==='4-hari-3-malam'?window.BALI_TOUR_PACKAGE_DATA:window.BALI_TOUR_LONG_PACKAGES&&window.BALI_TOUR_LONG_PACKAGES[pkg.id];pkg.price=Number(data&&(data.baseFare||data.priceWithoutHotel));if(!Number.isFinite(pkg.price)||pkg.price<=0)throw new Error('Harga belum tersedia untuk '+pkg.id)});
 }catch(error){root.innerHTML='<p class="btpw-catalog-error">Pilihan paket sedang diperbarui. Silakan muat ulang halaman beberapa saat lagi.</p>';return}
 try{
  const response=await fetch('https://bali-trans-api-production.up.railway.app/api/v1/catalog/products?commercial_group=multi_day_tour&limit=100',{headers:{Accept:'application/json'},cache:'no-store'});
  if(response.ok){const data=await response.json();for(const product of data.items||[]){
   if(!product.slug||packages.some(pkg=>pkg.id===product.slug||pkg.title===product.name))continue;
   const content=product.content&&typeof product.content==='object'?product.content:{},rate=(product.rates||[]).find(x=>x.rate_unit==='per_person')||(product.rates||[])[0];
   if(!rate||Number(rate.amount)<=0)continue;
   const days=Number(content.duration_days||(product.itinerary_days||[]).length||0),nights=content.duration_nights===undefined||content.duration_nights===null?'':Number(content.duration_nights);
   packages.push({id:product.slug,title:product.name,duration:content.duration_label||(days?days+' Hari'+(nights!==''?' '+nights+' Malam':''):'Paket Multi Hari'),days:days?days+' hari':'',nights:nights!==''?nights+' malam':'',image:content.image_url||packages[0].image,alt:content.image_alt||product.name,description:product.summary||'Paket wisata Bali bersama Bali Trans.',href:'./paket-tour-detail.html?slug='+encodeURIComponent(product.slug),price:Number(rate.amount),compareAt:Number(rate.compare_at_amount||0),cms:true});
  }}
 }catch(error){console.warn('Paket multi-hari CMS belum dapat dimuat; katalog paket lama tetap ditampilkan.',error)}
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const format=value=>'Rp'+new Intl.NumberFormat('id-ID',{maximumFractionDigits:0}).format(Number(value||0));
 const cards=packages.map(pkg=>`
  <article class="btpw-card" data-search="${esc([pkg.title,pkg.duration,pkg.description,pkg.days,pkg.nights].filter(Boolean).join(" ").toLocaleLowerCase('id-ID'))}" ${pkg.cms?'data-cms-package="published"':''}>
   <a class="btpw-card-photo" href="${esc(pkg.href)}" aria-label="Lihat ${esc(pkg.title)}">
    <img src="${esc(pkg.image)}" alt="${esc(pkg.alt)}" loading="lazy">
    <span class="btpw-card-photo-shade"></span><span class="btpw-card-duration"><i class="far fa-clock"></i> ${esc(pkg.duration)}</span><span class="btpw-card-photo-label">PRIVATE TOUR</span>
   </a>
   <div class="btpw-card-body">
    <p class="btpw-card-kicker"><span></span> BALI · PAKET WISATA</p><h3>${esc(pkg.title)}</h3><p class="btpw-card-description">${esc(pkg.description)}</p>
    <div class="btpw-card-meta">${pkg.days?'<span><i class="far fa-calendar"></i> '+esc(pkg.days)+'</span>':''}${pkg.nights?'<span><i class="fas fa-moon"></i> '+esc(pkg.nights)+'</span>':''}</div>
    <div class="btpw-card-offer"><div class="btpw-card-price-wrap"><span class="btpw-card-price-prefix">Mulai dari</span>${pkg.compareAt>pkg.price?'<del class="btpw-card-old-price">'+format(pkg.compareAt)+'</del>':''}<strong class="btpw-card-price">${format(pkg.price)}<small>/orang</small></strong></div><a class="btpw-card-link" href="${esc(pkg.href)}" aria-label="Lihat detail ${esc(pkg.title)}">Lihat detail <i class="fas fa-arrow-right"></i></a></div>
   </div>
  </article>`).join('');
 root.innerHTML=cards;window.BALI_TOUR_PACKAGE_CATALOG=packages;
 const count=document.getElementById('btpw-package-count');
 const search=document.getElementById('btpw-package-search');
 const clear=document.getElementById('btpw-package-search-clear');
 const cardNodes=[...root.querySelectorAll('.btpw-card')];
 const applySearch=()=>{const query=(search?.value||'').trim().toLocaleLowerCase('id-ID');let visible=0;cardNodes.forEach(card=>{const match=!query||card.dataset.search.includes(query);card.hidden=!match;if(match)visible++;});if(count)count.textContent=query?(visible+' paket ditemukan'):(packages.length+' paket tersedia');};
 if(search){search.addEventListener('input',()=>{if(clear)clear.hidden=!search.value;applySearch();});search.dataset.ready='true';}
 if(clear&&search){clear.addEventListener('click',()=>{search.value='';clear.hidden=true;applySearch();search.focus();});}
 applySearch();
})();
