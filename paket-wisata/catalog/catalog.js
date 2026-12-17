/* Bali Trans — katalog khusus Paket Wisata Bali.
   Daftar ini adalah satu-satunya sumber kartu paket yang tampil di katalog.
   Tambahkan entri setelah folder paket dan halaman detail siap dipublikasikan. */
(async function(){
  const packages=[
    {
      id:'3-hari-2-malam',title:'Paket Wisata Bali 3 Hari 2 Malam',
      duration:'3 Hari 2 Malam',days:'3 hari',nights:'2 malam',
      image:'https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=1100',
      alt:'Pura Luhur Uluwatu di tebing Bali',
      description:'Nikmati Uluwatu, pertunjukan seni Bali, Kintamani, Tirta Empul, Tegallalang, dan senja Tanah Lot dalam perjalanan tiga hari.',
      href:'./index.html?page=package-3-hari-2-malam'
    },
    {
      id:'4-hari-3-malam',title:'Paket Wisata Bali 4 Hari 3 Malam',
      duration:'4 Hari 3 Malam',days:'4 hari',nights:'3 malam',
      image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1100',
      alt:'Pemandangan Kelingking Beach Nusa Penida',
      description:'Jelajahi Bali Selatan, Ubud, Kintamani, dan Nusa Penida dalam rangkaian perjalanan empat hari.',
      href:'./index.html?page=package-4-hari-3-malam'
    },
    {
      id:'5-hari-4-malam',title:'Paket Wisata Bali 5 Hari 4 Malam',
      duration:'5 Hari 4 Malam',days:'5 hari',nights:'4 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1100',
      alt:'Destinasi wisata Bali dalam paket 5 hari 4 malam',
      description:'Jelajahi Uluwatu, Bedugul, Nusa Penida, Ubud dan Kintamani dalam lima hari.',
      href:'./index.html?page=package-5-hari-4-malam'
    },
    {
      id:'6-hari-5-malam',title:'Paket Wisata Bali 6 Hari 5 Malam',
      duration:'6 Hari 5 Malam',days:'6 hari',nights:'5 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Tirta_Gangga_Bali.jpg?width=1100',
      alt:'Destinasi wisata Bali dalam paket 6 hari 5 malam',
      description:'Nikmati Bali Selatan, Nusa Penida, Ubud, Kintamani hingga Gate of Heaven di Bali Timur.',
      href:'./index.html?page=package-6-hari-5-malam'
    },
    {
      id:'7-hari-6-malam',title:'Paket Wisata Bali 7 Hari 6 Malam',
      duration:'7 Hari 6 Malam',days:'7 hari',nights:'6 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Ulun_Danu_Beratan_Temple.jpg?width=1100',
      alt:'Destinasi wisata Bali dalam paket 7 hari 6 malam',
      description:'Gabungkan watersport, Nusa Penida, budaya Ubud, dolphin Lovina dan Bali Timur.',
      href:'./index.html?page=package-7-hari-6-malam'
    },
    {
      id:'8-hari-7-malam',title:'Paket Wisata Bali 8 Hari 7 Malam',
      duration:'8 Hari 7 Malam',days:'8 hari',nights:'7 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Ulun_Danu_Beratan_Temple.jpg?width=1100',
      alt:'Destinasi wisata Bali dalam paket 8 hari 7 malam',
      description:'Rute lengkap dari Bali Selatan hingga Ubud, Kintamani, Lovina dan Gate of Heaven.',
      href:'./index.html?page=package-8-hari-7-malam'
    },
    {
      id:'9-hari-8-malam',title:'Paket Wisata Bali 9 Hari 8 Malam',
      duration:'9 Hari 8 Malam',days:'9 hari',nights:'8 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Jatiluwih_Rice_Terrace_Bali.jpg?width=1100',
      alt:'Destinasi wisata Bali dalam paket 9 hari 8 malam',
      description:'Jelajahi Jatiluwih, Nusa Penida, Ubud, Lovina dan pesona Bali Timur.',
      href:'./index.html?page=package-9-hari-8-malam'
    },
    {
      id:'10-hari-9-malam',title:'Paket Wisata Bali 10 Hari 9 Malam',
      duration:'10 Hari 9 Malam',days:'10 hari',nights:'9 malam',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Diamond_Beach_Nusa_Penida.jpg?width=1100',
      alt:'Destinasi wisata Bali dalam paket 10 hari 9 malam',
      description:'Eksplorasi Bali dan menginap di Nusa Penida dalam perjalanan sepuluh hari.',
      href:'./index.html?page=package-10-hari-9-malam'
    }
  ];
  const loadPackageData=id=>new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='./paket-wisata/packages/'+id+'/package.js';
    script.onload=resolve;
    script.onerror=()=>reject(new Error('Data paket tidak dapat dimuat: '+id));
    document.head.appendChild(script);
  });
  const root=document.getElementById('btpw-package-catalog');
  if(!root)return;
  try{
    await Promise.all(packages.map(pkg=>loadPackageData(pkg.id)));
    packages.forEach(pkg=>{
      const data=pkg.id==='3-hari-2-malam'
        ?window.BALI_TOUR_PACKAGE_3D_DATA
        :pkg.id==='4-hari-3-malam'
          ?window.BALI_TOUR_PACKAGE_DATA
          :window.BALI_TOUR_LONG_PACKAGES&&window.BALI_TOUR_LONG_PACKAGES[pkg.id];
      pkg.price=Number(data&&(data.baseFare||data.priceWithoutHotel));
      if(!Number.isFinite(pkg.price)||pkg.price<=0)throw new Error('Harga belum tersedia untuk '+pkg.id);
    });
  }catch(error){
    root.innerHTML='<p class="btpw-catalog-error">Pilihan paket sedang diperbarui. Silakan muat ulang halaman beberapa saat lagi.</p>';
    return;
  }
  window.BALI_TOUR_PACKAGE_CATALOG=packages;
  const cards=packages.map(pkg=>`
    <article class="btpw-card">
      <a class="btpw-card-photo" href="${pkg.href}" aria-label="Lihat ${pkg.title}">
        <img src="${pkg.image}" alt="${pkg.alt}" loading="lazy">
        <span class="btpw-card-photo-shade"></span>
        <span class="btpw-card-duration"><i class="far fa-clock"></i> ${pkg.duration}</span>
        <span class="btpw-card-photo-label">PRIVATE TOUR</span>
      </a>
      <div class="btpw-card-body">
        <p class="btpw-card-kicker"><span></span> BALI · PAKET WISATA</p>
        <h3>${pkg.title}</h3>
        <p class="btpw-card-description">${pkg.description}</p>
        <div class="btpw-card-meta"><span><i class="far fa-calendar"></i> ${pkg.days}</span><span><i class="fas fa-moon"></i> ${pkg.nights}</span></div>
        <div class="btpw-card-offer">
          <div class="btpw-card-price-wrap"><span class="btpw-card-price-prefix">Mulai dari</span><strong class="btpw-card-price">Rp${new Intl.NumberFormat("id-ID").format(pkg.price)}<small>/orang</small></strong></div>
          <a class="btpw-card-link" href="${pkg.href}" aria-label="Lihat detail ${pkg.title}">Lihat detail <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </article>`).join('');
  root.innerHTML=cards;
  const count=document.getElementById('btpw-package-count');
  if(count)count.textContent=packages.length+' paket tersedia';
})();
