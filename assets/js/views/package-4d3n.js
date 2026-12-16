/* Bali Trans — Paket Wisata Bali 4 Hari 3 Malam */
function renderFourDayPackageView() {
  const waBase = 'https://wa.me/628218187917?text=';
  const days = [
    {n:'01',area:'Bali Selatan',title:'Uluwatu, Tari Kecak & Jimbaran',desc:'Awali liburan dengan penjemputan pribadi di Bandara Ngurah Rai, lalu menuju hotel untuk check-in atau menitipkan bagasi sesuai waktu kedatangan. Setelah beristirahat, perjalanan dapat dilanjutkan ke kawasan Bali Selatan untuk menikmati Pura Luhur Uluwatu yang berdiri di atas tebing menghadap Samudra Hindia. Jika waktu dan jadwal pertunjukan memungkinkan, saksikan Tari Kecak menjelang matahari terbenam. Hari pertama dapat ditutup dengan makan malam seafood di Pantai Jimbaran sebelum kembali ke hotel.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=1400',alt:'Pura Luhur Uluwatu di atas tebing Bali',stops:['Bandara Ngurah Rai','Pura Luhur Uluwatu','Tari Kecak','Pantai Jimbaran'],schedule:[['Sesuai kedatangan','Penjemputan di Bandara Ngurah Rai. Waktu menuju hotel dan check-in menyesuaikan jadwal penerbangan.'],['12.00–14.00','Waktu istirahat dan persiapan sebelum tur sore, jika waktu kedatangan memungkinkan.'],['15.30','Berangkat menuju kawasan Uluwatu setelah mempertimbangkan waktu tiba dan kondisi lalu lintas.'],['17.00–18.30','Mengunjungi Pura Luhur Uluwatu dan menyaksikan Tari Kecak apabila waktu serta jadwal pertunjukan memungkinkan.'],['19.30–21.00','Makan malam di kawasan Jimbaran jika waktu perjalanan mencukupi, lalu kembali ke hotel.']] ,note:[['Waktu kedatangan','Susunan hari pertama mengikuti jam tiba pesawat. Jika kedatangan siang atau sore, jumlah destinasi disesuaikan agar perjalanan tidak terburu-buru.'],['Yang perlu disiapkan','Siapkan data penerbangan, nomor kontak aktif, dan lokasi hotel untuk memudahkan penjemputan.'],['Perhatian','Jadwal Tari Kecak mengikuti jam pertunjukan dan ketersediaan tiket. Kunjungan Uluwatu atau makan malam Jimbaran dapat disesuaikan bila waktu kedatangan terbatas.']]},
    {n:'02',area:'Kintamani & Ubud',title:'Budaya Bali, Gunung Batur & sawah hijau',desc:'Jelajahi kekayaan seni, tradisi, dan alam Bali dalam perjalanan menuju kawasan Ubud dan Kintamani. Hari dimulai dengan menyaksikan pertunjukan Tari Barong, kemudian mengenal kerajinan perak di Desa Celuk dan suasana sakral Pura Tirta Empul di Tampaksiring. Perjalanan berlanjut ke dataran tinggi Kintamani untuk menikmati panorama Gunung dan Danau Batur. Setelah itu, kunjungi sawah terasering Tegallalang dan Monkey Forest Ubud sesuai waktu yang tersedia. Rangkaian kunjungan memberi pengalaman beragam tentang budaya, kehidupan lokal, dan lanskap alam Bali.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Tegallalang_Rice_Terrace.jpg?width=1400',alt:'Sawah terasering Tegallalang Ubud Bali',stops:['Tari Barong','Desa Celuk','Pura Tirta Empul','Kintamani & Gunung Batur','Tegallalang','Monkey Forest Ubud'],schedule:[['08.00','Penjemputan dari hotel dan perjalanan menuju lokasi pertunjukan.'],['09.00–10.30','Menonton pertunjukan Tari Barong dan Kris.'],['11.00','Mengunjungi Desa Celuk dan melihat kerajinan emas serta perak.'],['11.45','Mengunjungi Pura Tirta Empul di Tampaksiring.'],['13.00–14.00','Makan siang dan menikmati panorama Gunung Batur serta Danau Batur di Kintamani.'],['15.00–17.00','Mengunjungi Tegallalang dan Monkey Forest Ubud sesuai waktu serta kondisi perjalanan.'],['17.30–19.00','Perjalanan kembali ke hotel.']],note:[['Yang perlu dibawa','Pakaian nyaman, alas kaki tidak licin, tabir surya, topi, dan uang tunai secukupnya untuk kebutuhan pribadi.'],['Etika kunjungan','Gunakan pakaian sopan saat memasuki area pura dan ikuti arahan petugas setempat.'],['Penyesuaian rute','Urutan kunjungan dapat berubah mengikuti antrean, lalu lintas, durasi pertunjukan, dan waktu makan.']]},
    {n:'03',area:'Nusa Penida',title:'Ikon pesisir Nusa Penida',desc:'Hari ketiga membawa Anda menyeberang dari Pelabuhan Sanur menuju Nusa Penida untuk menikmati karakter pesisir pulau yang berbeda dari daratan Bali. Setelah tiba, perjalanan darat diarahkan ke Kelingking Beach dengan panorama tebing ikonik, kemudian dilanjutkan ke Angel’s Billabong dan Broken Beach yang memiliki bentang karang khas. Jika waktu, kondisi jalan, dan jadwal kapal memungkinkan, kunjungan diteruskan ke Crystal Bay untuk menikmati suasana pantai. Setelah rangkaian wisata selesai, Anda kembali ke Sanur menggunakan fast boat dan diantar menuju hotel.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1400',alt:'Pemandangan Kelingking Beach Nusa Penida',stops:['Pelabuhan Sanur','Kelingking Beach','Angel’s Billabong','Broken Beach','Crystal Bay'],schedule:[['06.30','Penjemputan dari hotel menuju Pelabuhan Sanur sesuai jadwal kapal.'],['07.30–08.30','Check-in pelabuhan dan penyeberangan fast boat sesuai tiket.'],['09.00','Memulai tur darat di Nusa Penida.'],['10.00–12.30','Kunjungan Kelingking Beach, Angel’s Billabong, dan Broken Beach sesuai kondisi akses.'],['12.30–14.00','Makan siang dan perjalanan menuju Crystal Bay jika waktu memungkinkan.'],['15.00–17.00','Kembali ke Sanur dengan fast boat sesuai tiket, lalu transfer ke hotel.']],note:[['Yang perlu dibawa','Identitas diri, tiket kapal, alas kaki nyaman, tabir surya, topi, pakaian ganti, dan obat pribadi bila diperlukan.'],['Kondisi perjalanan','Perjalanan mengikuti jadwal fast boat, cuaca, kondisi laut, antrean pelabuhan, serta kondisi jalan di Nusa Penida.'],['Keselamatan','Area tebing dan pesisir memiliki akses terbatas. Ikuti rambu dan arahan petugas; kunjungan dapat diubah bila kondisi tidak aman.']]},
    {n:'04',area:'Kepulangan',title:'Perjalanan pulang dengan nyaman',desc:'Gunakan hari terakhir untuk menikmati sarapan dan mempersiapkan kepulangan tanpa terburu-buru. Setelah menyelesaikan proses check-out, kendaraan pribadi Bali Trans akan menjemput Anda di lobi hotel sesuai waktu yang telah disepakati. Perjalanan menuju Bandara Ngurah Rai disesuaikan dengan lokasi akomodasi, jadwal penerbangan, serta perkiraan kondisi lalu lintas. Waktu keberangkatan dari hotel direncanakan agar Anda memiliki kesempatan yang cukup untuk proses check-in dan pemeriksaan di bandara. Dengan demikian, rangkaian liburan empat hari tiga malam ditutup dengan transfer yang nyaman dan tertata.',image:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85',alt:'Pesawat bersiap terbang untuk perjalanan pulang',stops:['Sarapan','Check-out hotel','Bandara Ngurah Rai'],schedule:[['07.00–09.00','Sarapan dan persiapan check-out sesuai kebijakan hotel.'],['Menyesuaikan jadwal pesawat','Penjemputan di lobi hotel setelah check-out.'],['Sesuai waktu jemput','Transfer menuju Bandara Ngurah Rai dengan memperhitungkan lalu lintas dan waktu check-in penerbangan.']],note:[['Persiapan check-out','Pastikan barang bawaan lengkap dan proses check-out selesai sesuai kebijakan akomodasi.'],['Waktu menuju bandara','Rencanakan tiba sekitar 2 jam sebelum penerbangan domestik atau 3 jam sebelum penerbangan internasional.'],['Yang perlu diperiksa','Pastikan identitas, tiket pesawat, barang berharga, dan nomor kontak pengemudi sudah siap.']]}
  ];
  const places = [
    ['HARI 1 · BALI SELATAN','Wisata Pura Luhur Uluwatu Bali','Pura di atas tebing dengan panorama Samudra Hindia.','Cliff_at_Uluwatu_temple,_Bali.jpg','wisata-pura-luhur-uluwatu-bali.html'],
    ['HARI 1 · BALI SELATAN','Pertunjukan Tari Kecak Uluwatu Bali','Pertunjukan tari dan api saat matahari terbenam.','Kecak_dance_performance_at_Uluwatu,_Bali.jpg','pertunjukan-tari-kecak-uluwatu-bali.html'],
    ['HARI 1 · JIMBARAN','Wisata Pantai Jimbaran Bali','Makan malam seafood di tepi pantai.','Jimbaran_Beach_Bali.jpg','wisata-pantai-jimbaran-bali.html'],
    ['HARI 2 · UBUD','Pertunjukan Tari Barong Bali','Mengenal seni pertunjukan tradisional Bali.','Barong_dance_Bali.jpg','pertunjukan-tari-barong-bali.html'],
    ['HARI 2 · TAMPAKSIRING','Wisata Pura Tirta Empul Bali','Kompleks pura dengan mata air suci.','Tirta_Empul_Temple_Bali.jpg','wisata-pura-tirta-empul-tampaksiring-bali.html'],
    ['HARI 2 · KINTAMANI','Wisata Kintamani dan Gunung Batur Bali','Panorama gunung dan danau dari dataran tinggi.','Mount_Batur_and_Lake_Batur.jpg','wisata-kintamani-gunung-batur-bali.html'],
    ['HARI 2 · UBUD','Wisata Sawah Terasering Tegallalang Bali','Lanskap sawah berundak yang hijau.','Tegallalang_Rice_Terrace.jpg','wisata-sawah-terasering-tegallalang-ubud-bali.html'],
    ['HARI 2 · UBUD','Wisata Monkey Forest Ubud Bali','Hutan tropis, pura, dan habitat kera.','Ubud_Monkey_Forest.jpg','wisata-mandala-suci-wenara-wana-monkey-forest-ubud.html'],
    ['HARI 3 · NUSA PENIDA','Wisata Kelingking Beach Nusa Penida','Tebing ikonik menghadap laut biru.','Kelingking_Beach,_Nusa_Penida.jpg','wisata-kelingking-beach-nusa-penida-bali.html'],
    ['HARI 3 · NUSA PENIDA','Wisata Angel’s Billabong Nusa Penida','Kolam alami di antara formasi karang.','Angel%27s_Billabong_Nusa_Penida.jpg','wisata-angels-billabong-nusa-penida-bali.html'],
    ['HARI 3 · NUSA PENIDA','Wisata Broken Beach Pasih Uug','Lengkungan tebing yang mengitari teluk.','Pasih_Uug_Broken_Beach_Nusa_Penida.jpg','wisata-broken-beach-pasih-uug-nusa-penida.html'],
    ['HARI 3 · NUSA PENIDA','Wisata Crystal Bay Nusa Penida','Pantai untuk menikmati suasana pesisir.','Crystal_Bay_Nusa_Penida.jpg','wisata-crystal-bay-nusa-penida-bali.html']
  ];
  const hotelRates={3:3750000,4:4450000,5:5350000,villa:6250000};
  const baseFare=2750000;
  const money=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
  const bookingUrl=(fare,guests,label,vehicle)=>'./booking-form.html?service=full-day-tour&tourName='+encodeURIComponent('Paket Wisata Bali 4 Hari 3 Malam')+'&fare='+fare+'&adults='+guests+'&duration='+encodeURIComponent('4 hari 3 malam')+'&packageLabel='+encodeURIComponent(label)+'&vehicle='+encodeURIComponent(vehicle.value)+'&vehicleName='+encodeURIComponent(vehicle.options[vehicle.selectedIndex].text.split(' · ')[0])+'&back='+encodeURIComponent('./?page=package-4-hari-3-malam');
  window.updateBt4Pricing=function(){
    const root=document.querySelector('.bt4p');if(!root)return;
    const toggle=root.querySelector('#bt4-with-hotel'),hotel=root.querySelector('#bt4-hotel'),guests=root.querySelector('#bt4-guests'),vehicle=root.querySelector('#bt4-vehicle');
    const total=root.querySelector('#bt4-total'),perPerson=root.querySelector('#bt4-per-person'),breakdown=root.querySelector('#bt4-breakdown'),book=root.querySelector('#bt4-book');
    if(!toggle||!guests||!vehicle||!total||!book)return;
    const count=Number(guests.value),hasHotel=toggle.checked,per=hasHotel?(hotelRates[hotel.value]||baseFare):baseFare,sum=per*count;
    total.textContent=money(sum);perPerson.textContent=money(per)+' / orang';
    breakdown.textContent=count+' peserta × '+money(per)+' per orang'+(hasHotel?' · termasuk akomodasi':' · paket tanpa hotel');
    root.querySelector('.bt4p-hotel-options').hidden=!hasHotel;
    root.querySelector('.bt4p-hotel-summary').textContent=hasHotel?hotel.options[hotel.selectedIndex].text:'Akomodasi tidak termasuk';
    root.querySelector('#bt4-hotel-switch-label').textContent=hasHotel?'Dengan hotel':'Tanpa hotel';
    book.href=bookingUrl(per,count,hasHotel?hotel.options[hotel.selectedIndex].text:'Tanpa hotel',vehicle);
  };
  const placeCard = p => `<a class="bt4p-place" href="${p[4]}"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${p[3]}?width=900" alt="${p[1]}" loading="lazy"><div><h3>${p[1]}</h3><p>${p[2]}</p><span class="bt4p-place-link">Lihat destinasi <i class="fas fa-arrow-right"></i></span></div></a>`;
  const dayMarkup=days.map(d=>{
    const dayPlaces=places.filter(p=>p[0].startsWith('HARI '+Number(d.n)));
    return `
    <article class="bt4p-day" id="bt4-day-${Number(d.n)}">
      <div class="bt4p-day-image"><img src="${d.image}" alt="${d.alt}" loading="lazy"><span>HARI ${d.n}</span></div>
      <div class="bt4p-day-content">
        <p class="bt4p-eyebrow-dark">${d.area}</p><h3>${d.title}</h3><div class="bt4p-day-description" id="bt4-day-${Number(d.n)}-description"><div class="bt4p-description-copy"><h4>Gambaran perjalanan</h4><p class="bt4p-day-desc">${d.desc.match(/[^.!?]+[.!?]+/g)?.reduce((a,s,i)=>{if(i%2===0)a.push(s);else a[a.length-1]+=" "+s;return a;},[])?.map(s=>`<span>${s.trim()}</span>`).join("")||d.desc}</p></div></div>
        <div class="bt4p-day-plan" id="bt4-day-${Number(d.n)}-itinerary"><h4>Itinerary hari ${Number(d.n)}</h4>${d.schedule.map(x=>'<div class="bt4p-plan-row"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')}</div><div class="bt4p-day-notes" id="bt4-day-${Number(d.n)}-notes"><h4>Catatan penting hari ${Number(d.n)}</h4><div class="bt4p-note-list">${d.note.map((n,i)=>`<div class="bt4p-note-item"><span class="bt4p-note-icon"><i class="${["fas fa-suitcase-rolling","fas fa-info-circle","fas fa-shield-alt"][i]}"></i></span><div><h5>${n[0]}</h5><p>${n[1]}</p></div></div>`).join("")}</div></div>
      </div>
    </article>
    ${dayPlaces.length?`<div class="bt4p-day-destinations"><div class="bt4p-day-dest-head"><div><p class="bt4p-kicker">Tempat yang dikunjungi</p><h4>Jelajahi destinasi hari ${Number(d.n)}</h4></div><span>${dayPlaces.length} tempat</span></div><div class="bt4p-place-carousel" aria-label="Destinasi hari ${Number(d.n)}">${dayPlaces.map(placeCard).join('')}</div></div>`:''}`
  }).join('');
  const wa=waBase+encodeURIComponent('Halo Bali Trans, saya ingin meminta penawaran Paket Wisata Bali 4 Hari 3 Malam.');
  window.setTimeout(function(){ if(window.updateBt4Pricing)window.updateBt4Pricing(); },120);
  window.setTimeout(function(){
    const root=document.querySelector('.bt4p');
    if(!root||root.dataset.dayNavigationReady)return;
    root.dataset.dayNavigationReady='true';
    const nav=root.querySelector('#bt4p-sticky-navigation');
    const itinerary=root.querySelector('#itinerary');
    if(!nav||!itinerary)return;
    const dayLinks=[...nav.querySelectorAll('[data-day]')];
    const subLinks=[...nav.querySelectorAll('[data-subsection]')];
    const dayArticles=[...root.querySelectorAll('.bt4p-day[id]')];
    const sectionTargets=[...root.querySelectorAll('.bt4p-day-description[id],.bt4p-day-plan[id],.bt4p-day-notes[id]')];
    function setDay(day, subsection){
      dayLinks.forEach(a=>a.classList.toggle('is-active',a.dataset.day===String(day)));
      subLinks.forEach(a=>{
        a.href='#bt4-day-'+day+'-'+a.dataset.subsection;
        a.classList.toggle('is-active',a.dataset.subsection===(subsection||'description'));
      });
    }
    function goToSection(day, subsection){
      const target=root.querySelector('#bt4-day-'+day+'-'+subsection);
      if(!target)return;
      setDay(day,subsection);
      const top=target.getBoundingClientRect().top+window.pageYOffset-nav.offsetHeight-12;
      window.history.replaceState(null,'','#bt4-day-'+day+'-'+subsection);
      window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
    }
    dayLinks.forEach(a=>a.addEventListener('click',event=>{
      event.preventDefault();goToSection(a.dataset.day,'description');
    }));
    subLinks.forEach(a=>a.addEventListener('click',event=>{
      event.preventDefault();
      const active=dayLinks.find(x=>x.classList.contains('is-active'))||dayLinks[0];
      goToSection(active.dataset.day,a.dataset.subsection);
    }));
    let queued=false;
    function syncActiveFromScroll(){
      queued=false;
      const itineraryRect=itinerary.getBoundingClientRect();
      const navShouldStick=itineraryRect.top<=0&&itineraryRect.bottom>nav.offsetHeight;
      nav.classList.toggle('bt4p-nav-after',itineraryRect.bottom<=nav.offsetHeight);
      const line=navShouldStick?nav.getBoundingClientRect().bottom+Math.min(160,window.innerHeight*.14):Math.max(90,window.innerHeight*.22);
      let activeDay=dayArticles[0];
      for(const article of dayArticles){
        if(article.getBoundingClientRect().top<=line)activeDay=article;
        else break;
      }
      if(!activeDay)return;
      const day=activeDay.id.replace('bt4-day-','');
      let activeSection='description';
      for(const section of sectionTargets){
        if(!section.id.startsWith('bt4-day-'+day+'-'))continue;
        if(section.getBoundingClientRect().top<=line)activeSection=section.id.split('-').pop();
      }
      setDay(day,activeSection);
    }
    function requestSync(){
      if(queued)return;
      queued=true;window.requestAnimationFrame(syncActiveFromScroll);
    }
    window.addEventListener('scroll',requestSync,{passive:true});
    window.addEventListener('resize',requestSync);
    requestSync();
  },80);
  return `
  
  <div class="bt4p">
    <section class="bt4p-hero bt4p-hero-banner">
      <img class="bt4p-hero-background" src="https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=2000" alt="Panorama Kelingking Beach Nusa Penida Bali" fetchpriority="high">
      <div class="bt4p-hero-shade"></div>
      <div class="bt-wrap bt4p-hero-inner">
        <p class="bt4p-kicker">BALI TRANS · PAKET WISATA PILIHAN</p>
        <h1>Paket Wisata Bali<br>4 Hari 3 Malam</h1>
        <p class="bt4p-hero-lead">Jelajahi Bali Selatan, Ubud, Kintamani, hingga pesona Nusa Penida dalam satu perjalanan yang tertata.</p>
        <div class="bt4p-hero-points"><span><i class="far fa-calendar"></i> 4 hari perjalanan</span><span><i class="fas fa-moon"></i> 3 malam menginap</span><span><i class="fas fa-map-marker-alt"></i> 12 destinasi pilihan</span></div>
        <a class="bt4p-primary" href="#harga">Lihat harga paket <i class="fas fa-arrow-right"></i></a>
      </div>
    </section>
    <section class="bt4p-quick-offer bt-wrap" aria-label="Ringkasan harga paket">
      <div class="bt4p-quick-image"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=900" alt="Pemandangan Kelingking Beach Nusa Penida dalam paket wisata Bali empat hari tiga malam" loading="eager"></div>
      <div class="bt4p-quick-content"><p class="bt4p-kicker">HARGA PAKET · TANPA HOTEL</p><h2>Mulai <strong>Rp2.750.000</strong> <small>/ orang</small></h2><p>Harga dasar untuk perjalanan 4 hari 3 malam dengan kendaraan pribadi pilihan.</p>
        <div class="bt4p-quick-specs"><span><i class="far fa-calendar-check"></i> 4 hari 3 malam</span><span><i class="fas fa-map-marked-alt"></i> 12 destinasi pilihan</span><span><i class="fas fa-user-tie"></i> Supir Muslim</span><span><i class="fas fa-ship"></i> Fast boat Nusa Penida</span></div>
        <a href="#harga" class="bt4p-quick-cta">Sesuaikan paket & kendaraan <i class="fas fa-arrow-right"></i></a>
      </div>
    </section>
    <section class="bt4p-introduction bt-wrap" aria-labelledby="bt4p-intro-title">
      <div class="bt4p-introduction-copy">
        <p class="bt4p-kicker">Liburan lengkap di Pulau Dewata</p>
        <h2 id="bt4p-intro-title">Empat hari untuk mengenal lebih banyak sisi Bali</h2>
        <p>Paket wisata Bali 4 hari 3 malam ini dirancang untuk Anda yang ingin menikmati beragam pengalaman dalam satu perjalanan. Mulai dari panorama tebing dan senja di Uluwatu, kekayaan budaya Ubud, udara sejuk serta pemandangan Gunung Batur di Kintamani, hingga pesisir ikonik Nusa Penida. Setiap hari memiliki rute dan susunan kunjungan yang terencana, sehingga waktu liburan dapat dimanfaatkan dengan nyaman tanpa harus mengatur perjalanan sendiri. Perjalanan didampingi kendaraan pribadi dan supir Muslim, dengan penyeberangan serta kunjungan destinasi sesuai itinerari. Anda juga dapat memilih akomodasi mulai dari tanpa hotel, hotel bintang tiga, empat, lima, hingga vila pribadi. Pilih kategori yang sesuai dengan kebutuhan, lalu konsultasikan tanggal dan jumlah peserta kepada tim Bali Trans.</p>
      </div>
    </section>
    <div class="bt-wrap"><div class="bt4p-summary"><div><small>Durasi</small><strong>4 hari 3 malam</strong></div><div><small>Destinasi</small><strong>12 tempat pilihan</strong></div><div><small>Perjalanan</small><strong>Bali & Nusa Penida</strong></div></div></div>
    <section class="bt4p-section bt-wrap" id="itinerary"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Itinerari</p><h2>Itinerari Anda, hari demi hari</h2><p>Setiap hari dilengkapi deskripsi, itinerari terperinci, dan catatan kunjungan.</p></div></div><div class="bt4p-day-nav-wrap" id="bt4p-sticky-navigation"><nav class="bt4p-day-nav" aria-label="Pilih hari perjalanan"><a class="is-active" href="#bt4-day-1" data-day="1">Hari 1</a><a href="#bt4-day-2" data-day="2">Hari 2</a><a href="#bt4-day-3" data-day="3">Hari 3</a><a href="#bt4-day-4" data-day="4">Hari 4</a></nav><nav class="bt4p-subnav" aria-label="Bagian perjalanan"><a class="is-active" href="#bt4-day-1-description" data-subsection="description">Deskripsi</a><a href="#bt4-day-1-itinerary" data-subsection="itinerary">Itinerary</a><a href="#bt4-day-1-notes" data-subsection="notes">Catatan</a></nav></div><div class="bt4p-days">${dayMarkup}</div></section>
    <section class="bt4p-section bt-wrap" id="harga"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Rancang perjalanan Anda</p><h2>Pilih akomodasi dan jumlah peserta</h2><p>Atur pilihan hotel dan jumlah peserta untuk melihat estimasi biaya perjalanan.</p></div></div>
      <div class="bt4p-booking-panel bt4p-pricing-card">
        <div class="bt4p-booking-intro"><span><i class="fas fa-tags"></i> PILIHAN PAKET & ESTIMASI HARGA</span><h3>Rancang paket perjalanan Anda</h3><p>Pilih paket tanpa hotel atau tambahkan akomodasi sesuai kebutuhan.</p></div>
        <div class="bt4p-hotel-switch"><div><strong>Akomodasi hotel</strong><small>Pilih apakah Anda memerlukan hotel selama 3 malam.</small></div><label class="bt4p-switch" for="bt4-with-hotel"><input id="bt4-with-hotel" type="checkbox" onchange="updateBt4Pricing()"><span aria-hidden="true"></span><b id="bt4-hotel-switch-label">Tanpa hotel</b></label></div>
        <div class="bt4p-hotel-options" hidden><label class="bt4p-config-field" for="bt4-hotel"><span><i class="fas fa-hotel"></i> Pilih kategori akomodasi</span><select id="bt4-hotel" onchange="updateBt4Pricing()"><option value="3">Hotel bintang 3 · Rp3.750.000 / orang</option><option value="4">Hotel bintang 4 · Rp4.450.000 / orang</option><option value="5">Hotel bintang 5 · Rp5.350.000 / orang</option><option value="villa">Vila pribadi · Rp6.250.000 / orang</option></select><small>3 malam menginap termasuk sarapan. Nama hotel dikonfirmasi berdasarkan tanggal dan ketersediaan.</small></label></div>
        <div class="bt4p-config bt4p-config-options">
          <label class="bt4p-config-field" for="bt4-guests"><span><i class="fas fa-users"></i> Jumlah peserta</span><select id="bt4-guests" onchange="updateBt4Pricing()"><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option><option value="5">5 orang</option><option value="6">6 orang</option><option value="7">7 orang</option><option value="8">8 orang</option><option value="9">9 orang</option><option value="10">10 orang</option></select></label>
          <label class="bt4p-config-field" for="bt4-vehicle"><span><i class="fas fa-car-side"></i> Pilihan kendaraan</span><select id="bt4-vehicle" onchange="updateBt4Pricing()"><option value="avanza">Toyota Avanza · Reguler</option><option value="innova-reborn">Toyota Innova Reborn · Premium</option><option value="zenix">Toyota Innova Zenix · Premium</option><option value="fortuner">Toyota Fortuner · Luxury</option><option value="alphard">Toyota Alphard · Luxury</option></select><small>Pilih kendaraan sesuai kenyamanan dan preferensi. Harga akhir kendaraan dikonfirmasi sebelum pemesanan.</small></label>
        </div>
        <div class="bt4p-calc"><div class="bt4p-calc-result"><span>Estimasi total paket</span><strong id="bt4-total">Rp5.500.000</strong><small id="bt4-per-person">Rp2.750.000 / orang</small><small id="bt4-breakdown">2 peserta × Rp2.750.000 per orang</small></div><div class="bt4p-hotel-summary">Akomodasi tidak termasuk</div><a class="bt4p-primary" id="bt4-book" href="./booking-form.html?service=full-day-tour&tourName=Paket%20Wisata%20Bali%204%20Hari%203%20Malam&fare=2750000&adults=2&duration=4%20hari%203%20malam&packageLabel=Tanpa%20hotel"><i class="fas fa-calendar-check"></i> Booking paket ini</a></div>
        <p class="bt4p-price-disclaimer">Harga merupakan estimasi per orang berdasarkan jumlah peserta. Paket tanpa hotel tidak mencakup akomodasi dan sarapan. Harga akhir mengikuti tanggal perjalanan serta ketersediaan layanan.</p>
      </div>
    </section>
    <section class="bt4p-section bt-wrap" id="termasuk"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Kenyamanan perjalanan</p><h2>Sudah termasuk dalam paket</h2><p>Rincian layanan utama yang menemani perjalanan Anda selama di Bali.</p></div></div>
      <div class="bt4p-includes">
        <div class="bt4p-include"><i class="fas fa-car-side"></i><div><strong>Kendaraan pribadi ber-AC</strong><span>Penggunaan kendaraan privat selama rangkaian tur di Bali sesuai itinerari.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-user-tie"></i><div><strong>Supir Muslim</strong><span>Pendamping perjalanan yang ramah dan profesional.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-gas-pump"></i><div><strong>BBM, parkir dan tol</strong><span>Biaya operasional kendaraan selama perjalanan.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-ship"></i><div><strong>Fast boat pulang-pergi</strong><span>Tiket kapal cepat Sanur–Nusa Penida.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-ticket-alt"></i><div><strong>Tiket masuk destinasi</strong><span>Sesuai tempat wisata dalam itinerari.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-utensils"></i><div><strong>Makan dan air mineral</strong><span>2 kali makan siang, 1 makan malam Jimbaran, dan air mineral.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-hotel"></i><div><strong>Akomodasi pilihan</strong><span>3 malam dan sarapan untuk paket dengan hotel.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-car"></i><div><strong>Kendaraan di Nusa Penida</strong><span>Transportasi darat selama tur di pulau.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-plane-arrival"></i><div><strong>Antar-jemput bandara</strong><span>Penjemputan kedatangan dan transfer kepulangan.</span></div></div>
      </div>
      <p class="bt4p-note">Tiket pesawat, pengeluaran pribadi, dan aktivitas di luar itinerari tidak termasuk. Paket tanpa hotel tidak mencakup akomodasi dan sarapan.</p>
    </section>
    <section class="bt4p-section bt-wrap" id="cara-pesan"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Pemesanan mudah</p><h2>Cara memesan paket wisata</h2><p>Rencanakan tanggal perjalanan dan konfirmasikan kebutuhan Anda bersama tim Bali Trans.</p></div></div>
      <div class="bt4p-booking-steps">
        <div><span>01</span><i class="far fa-calendar-check"></i><h3>Tentukan tanggal</h3><p>Pilih tanggal keberangkatan, jumlah peserta, serta kategori hotel yang diinginkan.</p></div>
        <div><span>02</span><i class="fab fa-whatsapp"></i><h3>Minta penawaran</h3><p>Kirim pilihan paket melalui WhatsApp. Tim kami membantu mengecek hotel, kendaraan, dan ketersediaan layanan.</p></div>
        <div><span>03</span><i class="far fa-check-circle"></i><h3>Konfirmasi pesanan</h3><p>Periksa rincian itinerari dan penawaran. Pemesanan dilanjutkan setelah detail serta ketentuan disepakati.</p></div>
      </div>
    </section>
    <section class="bt4p-section bt-wrap" id="faq"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Informasi perjalanan</p><h2>Pertanyaan yang sering diajukan</h2></div></div><div class="bt4p-faq">
      <details><summary>Apakah tersedia pilihan paket tanpa hotel?</summary><p>Ya. Anda dapat memilih paket tanpa hotel jika sudah memiliki akomodasi sendiri di Bali.</p></details>
      <details><summary>Apakah kendaraan selama tur bersifat privat?</summary><p>Ya. Perjalanan darat di Bali menggunakan kendaraan pribadi sesuai kapasitas peserta dan ketersediaan unit. Detail kendaraan dikonfirmasi saat penawaran.</p></details>
      <details><summary>Apakah jadwal perjalanan dapat disesuaikan?</summary><p>Urutan kunjungan dapat dibicarakan. Perjalanan ke Nusa Penida mengikuti jadwal kapal, cuaca, dan kondisi laut.</p></details>
      <details><summary>Apakah harga yang tampil merupakan harga final?</summary><p>Harga yang tampil merupakan estimasi awal. Penawaran akhir dikonfirmasi berdasarkan tanggal perjalanan, ketersediaan hotel, kendaraan, dan jumlah peserta.</p></details>
    </div></section>
    <section class="bt-wrap"><div class="bt4p-final"><div><h2>Siap merencanakan perjalanan ke Bali?</h2><p>Kirim pilihan perjalanan Anda kepada tim Bali Trans untuk mendapatkan penawaran.</p></div><a class="bt4p-primary" href="${wa}"><i class="fab fa-whatsapp"></i> Hubungi Bali Trans</a></div></section>
  </div>`;
}
