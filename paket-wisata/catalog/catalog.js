/* Bali Trans — katalog khusus Paket Wisata Bali.
   Daftar ini adalah satu-satunya sumber kartu paket yang tampil di katalog.
   Tambahkan entri setelah folder paket dan halaman detail siap dipublikasikan. */
(function(){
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
    }
  ];
  window.BALI_TOUR_PACKAGE_CATALOG=packages;
  const root=document.getElementById('btpw-package-catalog');
  if(!root)return;
  const cards=packages.map(pkg=>`
    <article class="btpw-card">
      <a class="btpw-card-photo" href="${pkg.href}" aria-label="Lihat ${pkg.title}">
        <img src="${pkg.image}" alt="${pkg.alt}" loading="lazy">
        <span class="btpw-card-duration">${pkg.duration}</span>
      </a>
      <div class="btpw-card-body">
        <p class="btpw-card-kicker">BALI · PAKET WISATA</p>
        <h3>${pkg.title}</h3>
        <p class="btpw-card-description">${pkg.description}</p>
        <div class="btpw-card-meta"><span><i class="far fa-calendar"></i> ${pkg.days}</span><span><i class="fas fa-moon"></i> ${pkg.nights}</span></div>
        <a class="btpw-card-link" href="${pkg.href}">Lihat detail paket <i class="fas fa-arrow-right"></i></a>
      </div>
    </article>`).join('');
  root.innerHTML=cards;
  const count=document.getElementById('btpw-package-count');
  if(count)count.textContent=packages.length+' paket tersedia';
})();
