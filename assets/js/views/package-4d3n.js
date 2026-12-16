/* Bali Trans — Paket Wisata Bali 4 Hari 3 Malam */
function renderFourDayPackageView() {
  const waBase = 'https://wa.me/628218187917?text=';
  const days = [
    {n:'01',area:'Bali Selatan',title:'Uluwatu, Tari Kecak & Jimbaran',desc:'Awali liburan dengan penjemputan pribadi di Bandara Ngurah Rai, lalu menuju hotel untuk check-in atau menitipkan bagasi sesuai waktu kedatangan. Setelah beristirahat, perjalanan dapat dilanjutkan ke kawasan Bali Selatan untuk menikmati Pura Luhur Uluwatu yang berdiri di atas tebing menghadap Samudra Hindia. Jika waktu dan jadwal pertunjukan memungkinkan, saksikan Tari Kecak menjelang matahari terbenam. Hari pertama dapat ditutup dengan makan malam seafood di Pantai Jimbaran sebelum kembali ke hotel.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=1400',alt:'Pura Luhur Uluwatu di atas tebing Bali',stops:['Bandara Ngurah Rai','Pura Luhur Uluwatu','Tari Kecak','Pantai Jimbaran'],schedule:[['Sesuai kedatangan','Penjemputan di Bandara Ngurah Rai. Waktu menuju hotel dan check-in menyesuaikan jadwal penerbangan.'],['Setelah check-in','Waktu istirahat dan persiapan sebelum tur sore, jika waktu kedatangan memungkinkan.'],['Sore','Berangkat menuju kawasan Uluwatu setelah mempertimbangkan waktu tiba dan kondisi lalu lintas.'],['Menjelang matahari terbenam','Mengunjungi Pura Luhur Uluwatu dan menyaksikan Tari Kecak apabila waktu serta jadwal pertunjukan memungkinkan.'],['Malam','Makan malam di kawasan Jimbaran jika waktu perjalanan mencukupi, lalu kembali ke hotel.']] ,note:'Jadwal hari pertama mengikuti jam kedatangan pesawat. Jika tiba pagi, rangkaian wisata dapat dimulai lebih awal setelah koordinasi. Jika tiba siang, utamakan penjemputan dan check-in hotel, kemudian lanjutkan ke Uluwatu pada sore hari bila waktu mencukupi. Jika tiba terlalu sore atau jadwal pertunjukan tidak memungkinkan, kunjungan dapat disesuaikan bersama tamu. Jangan menjanjikan seluruh destinasi hari pertama tanpa mengetahui jam kedatangan.'},
    {n:'02',area:'Kintamani & Ubud',title:'Budaya Bali, Gunung Batur & sawah hijau',desc:'Jelajahi kekayaan seni, tradisi, dan alam Bali dalam perjalanan menuju kawasan Ubud dan Kintamani. Hari dimulai dengan menyaksikan pertunjukan Tari Barong, kemudian mengenal kerajinan perak di Desa Celuk dan suasana sakral Pura Tirta Empul di Tampaksiring. Perjalanan berlanjut ke dataran tinggi Kintamani untuk menikmati panorama Gunung dan Danau Batur. Setelah itu, kunjungi sawah terasering Tegallalang dan Monkey Forest Ubud sesuai waktu yang tersedia. Rangkaian kunjungan memberi pengalaman beragam tentang budaya, kehidupan lokal, dan lanskap alam Bali.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Tegallalang_Rice_Terrace.jpg?width=1400',alt:'Sawah terasering Tegallalang Ubud Bali',stops:['Tari Barong','Desa Celuk','Pura Tirta Empul','Kintamani & Gunung Batur','Tegallalang','Monkey Forest Ubud'],schedule:[['Pagi','Penjemputan dari hotel sesuai waktu yang disepakati.'],['Pagi','Menonton pertunjukan Tari Barong dan Kris.'],['Menjelang siang','Mengunjungi Desa Celuk dan melihat kerajinan emas serta perak.'],['Siang','Mengunjungi Pura Tirta Empul di Tampaksiring.'],['Setelah makan siang','Menikmati panorama Gunung Batur dan Danau Batur di Kintamani.'],['Sore','Mengunjungi Tegallalang dan Monkey Forest Ubud sesuai waktu serta kondisi perjalanan.'],['Menjelang malam','Kembali ke hotel.']],note:'Urutan dan durasi kunjungan dapat berubah mengikuti waktu mulai tur, kepadatan lalu lintas, antrean objek wisata, serta waktu makan. Tidak semua lokasi harus dipaksakan jika kondisi perjalanan membuat waktu tidak mencukupi.'},
    {n:'03',area:'Nusa Penida',title:'Ikon pesisir Nusa Penida',desc:'Hari ketiga membawa Anda menyeberang dari Pelabuhan Sanur menuju Nusa Penida untuk menikmati karakter pesisir pulau yang berbeda dari daratan Bali. Setelah tiba, perjalanan darat diarahkan ke Kelingking Beach dengan panorama tebing ikonik, kemudian dilanjutkan ke Angel’s Billabong dan Broken Beach yang memiliki bentang karang khas. Jika waktu, kondisi jalan, dan jadwal kapal memungkinkan, kunjungan diteruskan ke Crystal Bay untuk menikmati suasana pantai. Setelah rangkaian wisata selesai, Anda kembali ke Sanur menggunakan fast boat dan diantar menuju hotel.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1400',alt:'Pemandangan Kelingking Beach Nusa Penida',stops:['Pelabuhan Sanur','Kelingking Beach','Angel’s Billabong','Broken Beach','Crystal Bay'],schedule:[['Pagi','Penjemputan dari hotel menuju Pelabuhan Sanur sesuai jadwal kapal.'],['Sesuai tiket kapal','Fast boat menuju Nusa Penida.'],['Setibanya di pulau','Memulai tur darat sesuai kondisi pelabuhan dan lalu lintas.'],['Siang','Mengunjungi Kelingking Beach, Angel’s Billabong, dan Broken Beach sesuai kondisi akses serta waktu.'],['Siang–sore','Waktu makan siang dan kunjungan Crystal Bay jika jadwal memungkinkan.'],['Sesuai tiket kapal','Kembali ke Sanur dan transfer menuju hotel.']],note:'Jadwal Nusa Penida sangat bergantung pada tiket fast boat, cuaca, kondisi laut, antrean pelabuhan, dan kondisi jalan di pulau. Urutan destinasi dapat berubah. Jika cuaca atau keselamatan tidak memungkinkan, operator dapat menyesuaikan rute.'},
    {n:'04',area:'Kepulangan',title:'Perjalanan pulang dengan nyaman',desc:'Gunakan hari terakhir untuk menikmati sarapan dan mempersiapkan kepulangan tanpa terburu-buru. Setelah menyelesaikan proses check-out, kendaraan pribadi Bali Trans akan menjemput Anda di lobi hotel sesuai waktu yang telah disepakati. Perjalanan menuju Bandara Ngurah Rai disesuaikan dengan lokasi akomodasi, jadwal penerbangan, serta perkiraan kondisi lalu lintas. Waktu keberangkatan dari hotel direncanakan agar Anda memiliki kesempatan yang cukup untuk proses check-in dan pemeriksaan di bandara. Dengan demikian, rangkaian liburan empat hari tiga malam ditutup dengan transfer yang nyaman dan tertata.',image:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85',alt:'Pesawat bersiap terbang untuk perjalanan pulang',stops:['Sarapan','Check-out hotel','Bandara Ngurah Rai'],schedule:[['Sebelum keberangkatan','Sarapan dan persiapan check-out sesuai kebijakan hotel.'],['Menyesuaikan penerbangan','Penjemputan di lobi hotel setelah check-out.'],['Perjalanan bandara','Transfer menuju Bandara Ngurah Rai dengan memperhitungkan lalu lintas dan waktu check-in penerbangan.']],note:'Jam penjemputan ditentukan dari waktu penerbangan, lokasi hotel, dan kondisi lalu lintas. Sebagai panduan, rencanakan tiba di bandara sekitar 2 jam sebelum penerbangan domestik atau 3 jam sebelum penerbangan internasional. Konfirmasi waktu jemput bersama tim Bali Trans.'}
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
  const money = n => 'Rp' + new Intl.NumberFormat('id-ID').format(n);
  window.updateBt4Pricing = function(){
    const root=document.querySelector('.bt4p'); if(!root)return;
    const hotel=root.querySelector('#bt4-hotel'),guests=root.querySelector('#bt4-guests');
    const total=root.querySelector('#bt4-total'),breakdown=root.querySelector('#bt4-breakdown'),link=root.querySelector('#bt4-quote');
    if(!hotel||!guests||!total||!link)return;
    const count=Number(guests.value),per=Number(hotel.value),sum=per*count;
    total.textContent=money(sum);
    breakdown.textContent=count+' peserta × '+money(per)+' per orang';
    link.href=waBase+encodeURIComponent('Halo Bali Trans, saya ingin penawaran Paket Wisata Bali 4 Hari 3 Malam. Pilihan paket: '+hotel.options[hotel.selectedIndex].text+'. Jumlah peserta: '+count+' orang. Estimasi total: '+money(sum)+'. Mohon kirimkan rincian paket dan pilihan akomodasi yang tersedia.');
  };
  const placeCard = p => `<a class="bt4p-place" href="${p[4]}"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${p[3]}?width=900" alt="${p[1]}" loading="lazy"><div><h3>${p[1]}</h3><p>${p[2]}</p><span class="bt4p-place-link">Lihat destinasi <i class="fas fa-arrow-right"></i></span></div></a>`;
  const dayMarkup=days.map(d=>{
    const dayPlaces=places.filter(p=>p[0].startsWith('HARI '+Number(d.n)));
    return `
    <article class="bt4p-day" id="bt4-day-${Number(d.n)}">
      <div class="bt4p-day-image"><img src="${d.image}" alt="${d.alt}" loading="lazy"><span>HARI ${d.n}</span></div>
      <div class="bt4p-day-content">
        <p class="bt4p-eyebrow-dark">${d.area}</p><h3>${d.title}</h3><div class="bt4p-day-description" id="bt4-day-${Number(d.n)}-description"><p class="bt4p-day-desc">${d.desc}</p></div>
        <div class="bt4p-day-plan" id="bt4-day-${Number(d.n)}-itinerary"><h4>Itinerary hari ${Number(d.n)}</h4>${d.schedule.map(x=>'<div class="bt4p-plan-row"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')}</div><div class="bt4p-day-notes" id="bt4-day-${Number(d.n)}-notes"><h4>Catatan hari ${Number(d.n)}</h4><p>${d.note}</p></div>
      </div>
    </article>
    ${dayPlaces.length?`<div class="bt4p-day-destinations"><div class="bt4p-day-dest-head"><div><p class="bt4p-kicker">Tempat yang dikunjungi</p><h4>Jelajahi destinasi hari ${Number(d.n)}</h4></div><span>${dayPlaces.length} tempat</span></div><div class="bt4p-place-carousel" aria-label="Destinasi hari ${Number(d.n)}">${dayPlaces.map(placeCard).join('')}</div></div>`:''}`
  }).join('');
  const wa=waBase+encodeURIComponent('Halo Bali Trans, saya ingin meminta penawaran Paket Wisata Bali 4 Hari 3 Malam.');
  window.setTimeout(function(){
    const root=document.querySelector('.bt4p');
    if(!root||root.dataset.dayNavigationReady)return;
    root.dataset.dayNavigationReady='true';
    const header=document.querySelector('.bt-site-header');
    const nav=root.querySelector('#bt4p-sticky-navigation');
    if(!nav)return;
    const navSpacer=document.createElement('div');
    navSpacer.className='bt4p-nav-spacer';
    nav.parentNode.insertBefore(navSpacer,nav);
    function syncNavPosition(){
      const shouldFix=navSpacer.getBoundingClientRect().top<=0;
      nav.classList.toggle('bt4p-nav-fixed',shouldFix);
      navSpacer.style.height=shouldFix?nav.offsetHeight+'px':'0px';
    }
    const dayLinks=[...nav.querySelectorAll('[data-day]')];
    const subLinks=[...nav.querySelectorAll('[data-subsection]')];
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
      const navHeight=nav.getBoundingClientRect().height;
      const top=target.getBoundingClientRect().top+window.pageYOffset-navHeight-14;
      window.history.replaceState(null,'','#bt4-day-'+day+'-'+subsection);
      window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
    }
    dayLinks.forEach(a=>a.addEventListener('click',event=>{
      event.preventDefault();
      goToSection(a.dataset.day,'description');
    }));
    subLinks.forEach(a=>a.addEventListener('click',event=>{
      event.preventDefault();
      const active=dayLinks.find(x=>x.classList.contains('is-active'))||dayLinks[0];
      goToSection(active.dataset.day,a.dataset.subsection);
    }));
    const sectionTargets=[...root.querySelectorAll('.bt4p-day-description[id],.bt4p-day-plan[id],.bt4p-day-notes[id]')];
    let scrollSpyQueued=false;
    function syncActiveFromScroll(){
      scrollSpyQueued=false;
      const activationLine=nav.getBoundingClientRect().bottom+24;
      let current=sectionTargets[0];
      for(const section of sectionTargets){
        if(section.getBoundingClientRect().top<=activationLine)current=section;
        else break;
      }
      if(current){
        const match=current.id.match(/^bt4-day-(\d+)-(description|itinerary|notes)$/);
        if(match)setDay(match[1],match[2]);
      }
    }
    function requestScrollSpy(){
      if(scrollSpyQueued)return;
      scrollSpyQueued=true;
      window.requestAnimationFrame(syncActiveFromScroll);
    }
    function syncHeader(){if(!header)return;const takeover=nav.classList.contains('bt4p-nav-fixed');header.classList.toggle('bt-header-yielded',takeover);}
    window.addEventListener('scroll',()=>{syncNavPosition();syncHeader();requestScrollSpy();},{passive:true});
    window.addEventListener('resize',()=>{syncNavPosition();syncHeader();requestScrollSpy();});
    syncNavPosition();syncHeader();requestScrollSpy();
  },80);
  return `
  <style>
  .bt4p{--bt-ink:#18364b;--bt-muted:#687987;--bt-line:#e4eaee;--bt-sea:#167da5;--bt-soft:#f4f7f8;background:#fff;color:#314654;font-family:Inter,Arial,sans-serif}
  .bt4p *{box-sizing:border-box}.bt4p a{text-decoration:none}.bt4p .bt-wrap{width:min(1200px,calc(100% - 32px));margin-inline:auto}
  @media(max-width:760px){.bt4p .bt-wrap{width:calc(100% - 20px)}}
  .bt4p-hero{padding:42px 0 34px}.bt4p-hero-layout{display:grid;grid-template-columns:.88fr 1.12fr;gap:42px;align-items:center}
  .bt4p-hero-copy{padding:18px 0}.bt4p-kicker{margin:0 0 13px;color:var(--bt-sea);font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
  .bt4p-hero h1{max-width:520px;margin:0 0 18px;color:var(--bt-ink);font-size:clamp(36px,4.4vw,58px);font-weight:600;line-height:1.06;letter-spacing:-.045em}
  .bt4p-hero-lead{max-width:490px;margin:0 0 23px;color:var(--bt-muted);font-size:15px;line-height:1.8}
  .bt4p-hero-points{display:flex;flex-wrap:wrap;gap:10px 18px;margin:0 0 26px;color:#536b7a;font-size:12px}.bt4p-hero-points span{display:flex;align-items:center;gap:7px}.bt4p-hero-points i{color:var(--bt-sea)}
  .bt4p-primary{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 21px;border-radius:5px;background:#167da5;color:#fff!important;font-size:12px;font-weight:650;transition:background .2s}.bt4p-primary:hover{background:#116987}
  .bt4p-hero-photo{position:relative;min-height:440px;border-radius:8px;overflow:hidden;background:#e9eff2}.bt4p-hero-photo img{position:absolute;width:100%;height:100%;inset:0;object-fit:cover}.bt4p-photo-caption{position:absolute;left:18px;bottom:18px;padding:10px 14px;background:#fff;color:var(--bt-ink);border-radius:4px;font-size:11px;font-weight:600}
  .bt4p-summary{display:grid;grid-template-columns:repeat(4,1fr);border-block:1px solid var(--bt-line);padding:19px 0;margin-top:10px}.bt4p-summary div{padding:3px 22px;border-right:1px solid var(--bt-line)}.bt4p-summary div:first-child{padding-left:0}.bt4p-summary div:last-child{border:0}.bt4p-summary small{display:block;margin-bottom:5px;color:#87949d;font-size:9px;letter-spacing:.12em;text-transform:uppercase}.bt4p-summary strong{color:var(--bt-ink);font-size:13px;font-weight:600}
  .bt4p-anchor{display:flex;gap:27px;overflow:auto;border-bottom:1px solid var(--bt-line);padding:17px 0;white-space:nowrap}.bt4p-anchor a{color:#617582;font-size:11px}.bt4p-anchor a:hover{color:var(--bt-sea)}
  .bt4p-section{padding:76px 0 0;scroll-margin-top:20px}.bt4p-section-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:26px}.bt4p-section-head>div{max-width:650px}.bt4p-section-head h2{margin:0 0 9px;color:var(--bt-ink);font-size:clamp(26px,3vw,36px);font-weight:600;letter-spacing:-.035em;line-height:1.15}.bt4p-section-head p:last-child{margin:0;color:var(--bt-muted);font-size:13px;line-height:1.7}
  .bt4p-days{display:grid;gap:16px}.bt4p-day{display:grid;grid-template-columns:39% 1fr;min-height:290px;overflow:visible;background:transparent}.bt4p-day-image{position:relative;min-height:290px;background:#edf1f3}.bt4p-day-image img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bt4p-day-image>span{position:absolute;left:16px;top:16px;padding:8px 11px;background:#fff;color:var(--bt-ink);font-size:9px;font-weight:700;letter-spacing:.12em}
  .bt4p-day-content{align-self:center;padding:27px 32px}.bt4p-eyebrow-dark{margin:0 0 8px;color:var(--bt-sea);font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}.bt4p-day h3{margin:0 0 11px;color:var(--bt-ink);font-size:21px;line-height:1.25;font-weight:600}.bt4p-day-desc{margin:0;color:var(--bt-muted);font-size:12px;line-height:1.75}.bt4p-tags{display:flex;flex-wrap:wrap;gap:7px;margin:17px 0}.bt4p-tags span{padding:7px 9px;background:var(--bt-soft);border-radius:3px;color:#536b7a;font-size:10px}
  .bt4p-timeline{border-top:1px solid var(--bt-line);padding-top:12px}.bt4p-timeline summary{cursor:pointer;list-style:none;color:var(--bt-sea);font-size:11px;font-weight:650}.bt4p-timeline summary::-webkit-details-marker{display:none}.bt4p-timeline summary:after{content:'＋';float:right}.bt4p-timeline[open] summary:after{content:'−'}.bt4p-timeline>div{padding-top:9px}.bt4p-timeline p{display:grid;grid-template-columns:100px 1fr;gap:10px;margin:0;padding:8px 0;border-bottom:1px solid #f0f3f5;font-size:10px;line-height:1.55}.bt4p-timeline b{color:var(--bt-ink);font-weight:650}.bt4p-timeline span{color:var(--bt-muted)}
  .bt4p-places{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}.bt4p-place{display:block;overflow:hidden;border:1px solid var(--bt-line);border-radius:6px;color:inherit;background:#fff;transition:transform .2s,box-shadow .2s}.bt4p-place:hover{transform:translateY(-3px);box-shadow:0 12px 25px #18364b12}.bt4p-place img{display:block;width:100%;height:190px;object-fit:cover;background:#edf1f3}.bt4p-place>div{padding:14px 15px 17px}.bt4p-place small{color:var(--bt-sea);font-size:8px;font-weight:700;letter-spacing:.12em}.bt4p-place h3{margin:7px 0 5px;color:var(--bt-ink);font-size:14px;line-height:1.35;font-weight:600}.bt4p-place p{margin:0;color:var(--bt-muted);font-size:11px;line-height:1.55}
  .bt4p-config{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:25px 0;border:0;border-radius:0;background:transparent}.bt4p-config-field label,.bt4p-calc-field label{display:block;margin-bottom:8px;color:var(--bt-ink);font-size:11px;font-weight:650}.bt4p-config-field select,.bt4p-calc-field select{width:100%;height:48px;padding:0 13px;border:1px solid #d9e2e7;border-radius:4px;background:#fff;color:var(--bt-ink);font:inherit;font-size:12px}.bt4p-config-field small{display:block;margin-top:8px;color:#83919a;font-size:10px;line-height:1.55}
  .bt4p-calc{grid-column:1/-1;display:grid;grid-template-columns:150px 1fr auto;align-items:center;gap:20px;padding-top:20px;margin-top:5px;border-top:1px solid var(--bt-line)}.bt4p-calc-result span{display:block;margin-bottom:5px;color:#7c8b95;font-size:10px}.bt4p-calc-result strong{display:block;color:var(--bt-ink);font-size:27px;line-height:1.15;font-weight:650}.bt4p-calc-result small{display:block;margin-top:5px;color:#83919a;font-size:10px}
  .bt4p-includes{display:grid;grid-template-columns:repeat(3,1fr);gap:25px 22px}.bt4p-include{display:flex;gap:12px}.bt4p-include i{display:grid;place-items:center;flex:0 0 34px;width:34px;height:34px;border-radius:50%;background:#edf4f6;color:var(--bt-sea);font-size:13px}.bt4p-include strong{display:block;margin:2px 0 4px;color:var(--bt-ink);font-size:12px;font-weight:650}.bt4p-include span{display:block;color:var(--bt-muted);font-size:10px;line-height:1.6}
  .bt4p-note{margin:24px 0 0;padding:14px 16px;border-radius:4px;background:var(--bt-soft);color:#687987;font-size:10px;line-height:1.7}
  .bt4p-faq{max-width:850px;border-top:1px solid var(--bt-line)}.bt4p-faq details{padding:16px 2px;border-bottom:1px solid var(--bt-line)}.bt4p-faq summary{cursor:pointer;list-style:none;color:var(--bt-ink);font-size:12px;font-weight:650}.bt4p-faq summary::-webkit-details-marker{display:none}.bt4p-faq summary:after{content:'＋';float:right;color:var(--bt-sea)}.bt4p-faq details[open] summary:after{content:'−'}.bt4p-faq p{margin:10px 25px 0 0;color:var(--bt-muted);font-size:11px;line-height:1.7}
  .bt4p-final{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:75px auto 65px;padding:32px 36px;border-radius:7px;background:#f1f6f8}.bt4p-final h2{margin:0 0 7px;color:var(--bt-ink);font-size:23px;font-weight:600}.bt4p-final p{margin:0;color:var(--bt-muted);font-size:12px;line-height:1.6}
  @media(max-width:760px){
    .bt4p .bt-wrap{width:calc(100% - 30px)}.bt4p-hero{padding:24px 0 22px}.bt4p-hero-layout{grid-template-columns:1fr;gap:19px}.bt4p-hero-copy{padding:8px 0 0}.bt4p-hero h1{font-size:36px;max-width:480px}.bt4p-hero-lead{font-size:13px;line-height:1.7;margin-bottom:17px}.bt4p-hero-points{font-size:10px;gap:9px 13px;margin-bottom:18px}.bt4p-hero-photo{min-height:235px;height:235px;border-radius:5px}.bt4p-photo-caption{left:11px;bottom:11px;font-size:9px}
    .bt4p-summary{grid-template-columns:1fr 1fr;padding:10px 0}.bt4p-summary div{padding:10px 9px;border-right:0;border-bottom:1px solid var(--bt-line)}.bt4p-summary div:first-child{padding-left:9px}.bt4p-summary div:nth-child(odd){border-right:1px solid var(--bt-line)}.bt4p-summary div:nth-last-child(-n+2){border-bottom:0}.bt4p-summary small{font-size:8px}.bt4p-summary strong{font-size:11px}
    .bt4p-anchor{gap:21px;padding:14px 0}.bt4p-anchor a{font-size:10px}.bt4p-section{padding-top:50px}.bt4p-section-head{display:block;margin-bottom:20px}.bt4p-section-head h2{font-size:27px}.bt4p-section-head p:last-child{font-size:12px}
    .bt4p-day{grid-template-columns:1fr;min-height:0}.bt4p-day-image{height:195px;min-height:195px}.bt4p-day-content{padding:18px 15px}.bt4p-day h3{font-size:18px}.bt4p-day-desc{font-size:11px}.bt4p-tags{gap:6px;margin:13px 0}.bt4p-tags span{font-size:9px;padding:6px 7px}.bt4p-timeline p{grid-template-columns:80px 1fr;font-size:9px}
    .bt4p-places{grid-template-columns:1fr 1fr;gap:10px}.bt4p-place img{height:125px}.bt4p-place>div{padding:10px}.bt4p-place small{font-size:7px}.bt4p-place h3{font-size:11px;line-height:1.35}.bt4p-place p{font-size:9px;line-height:1.45}
    .bt4p-config{grid-template-columns:1fr;gap:14px;padding:16px 13px}.bt4p-config-field label{font-size:11px}.bt4p-config-field select,.bt4p-calc-field select{height:46px;font-size:11px}.bt4p-calc{grid-column:auto;grid-template-columns:1fr 1fr;gap:12px;margin-top:0;padding-top:15px}.bt4p-calc-result strong{font-size:21px}.bt4p-calc .bt4p-primary{grid-column:1/-1;width:100%}
    .bt4p-includes{grid-template-columns:1fr 1fr;gap:19px 12px}.bt4p-include{gap:8px}.bt4p-include i{width:29px;height:29px;flex-basis:29px;font-size:11px}.bt4p-include strong{font-size:10px}.bt4p-include span{font-size:9px}.bt4p-note{font-size:9px}
    .bt4p-final{display:block;margin:50px auto 45px;padding:23px 17px}.bt4p-final h2{font-size:20px}.bt4p-final p{font-size:11px;margin-bottom:16px}.bt4p-final .bt4p-primary{width:100%}
  }

  .bt4p-booking-panel{border:1px solid var(--bt-line);border-radius:8px;background:#fff;overflow:hidden;box-shadow:0 14px 38px #18364b0b}
  .bt4p-booking-intro{padding:27px 28px 18px}.bt4p-booking-intro>span{display:block;margin-bottom:9px;color:var(--bt-sea);font-size:9px;font-weight:750;letter-spacing:.16em}.bt4p-booking-intro h3{margin:0 0 8px;color:var(--bt-ink);font-size:21px;font-weight:600;letter-spacing:-.025em}.bt4p-booking-intro p{max-width:760px;margin:0;color:var(--bt-muted);font-size:12px;line-height:1.75}
  .bt4p-booking-panel .bt4p-config{border:0;border-radius:0;box-shadow:none;padding:8px 28px 24px;gap:16px 20px}
  .bt4p-choice-detail{min-height:48px;margin:9px 0 0;padding:10px 12px;background:#f4f7f8;border-left:2px solid #8ab8c9;color:#5e7180;font-size:10px;line-height:1.65}
  .bt4p-stay-promise{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 28px 26px;padding:17px;background:#f5f8f9;border-radius:5px}
  .bt4p-stay-promise>div{display:grid;grid-template-columns:25px 1fr;column-gap:9px;align-content:start}.bt4p-stay-promise i{grid-row:span 2;color:var(--bt-sea);font-size:14px;padding-top:2px}.bt4p-stay-promise strong{color:var(--bt-ink);font-size:11px;font-weight:650}.bt4p-stay-promise span{margin-top:4px;color:var(--bt-muted);font-size:9px;line-height:1.5}
  .bt4p-vehicle-intro{padding-top:12px}.bt4p-vehicle-layout{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:0 28px 25px}.bt4p-vehicle-facts{display:grid;grid-template-columns:1fr 1fr;gap:9px}.bt4p-vehicle-facts>div{padding:11px 13px;background:#f5f8f9;border-radius:4px}.bt4p-vehicle-facts small{display:block;color:#85939c;font-size:8px;text-transform:uppercase;letter-spacing:.1em}.bt4p-vehicle-facts strong{display:block;margin-top:5px;color:var(--bt-ink);font-size:11px;font-weight:600}
  .bt4p-booking-panel .bt4p-calc{margin:0 28px;padding:20px 0 0;border-top:1px solid var(--bt-line);grid-template-columns:minmax(0,1fr) auto}
  .bt4p-price-disclaimer{margin:20px 28px 26px;padding-top:13px;border-top:1px solid var(--bt-line);color:#85939c;font-size:9px;line-height:1.6}
  .bt4p-section#termasuk{padding-top:68px}
  @media(max-width:760px){
    .bt4p-booking-intro{padding:21px 15px 14px}.bt4p-booking-intro h3{font-size:18px}.bt4p-booking-intro p{font-size:11px}
    .bt4p-booking-panel .bt4p-config{padding:5px 15px 18px;gap:13px}
    .bt4p-booking-panel .bt4p-calc{margin:0 15px;padding-top:16px;grid-template-columns:1fr 1fr;gap:12px}
    .bt4p-booking-panel .bt4p-calc .bt4p-primary{grid-column:1/-1;width:100%}
    .bt4p-price-disclaimer{margin:17px 15px 20px;font-size:9px}
  }
  @media(max-width:560px){.bt4p-place-carousel{grid-template-columns:1fr;gap:13px}.bt4p-place-carousel .bt4p-place img{aspect-ratio:16/9}.bt4p-place-carousel .bt4p-place>div{padding:13px 14px 15px}.bt4p-place-carousel .bt4p-place h3{font-size:16px}.bt4p-place-carousel .bt4p-place p{font-size:13px}}
  @media(max-width:370px){.bt4p-hero h1{font-size:32px}.bt4p-places{gap:8px}.bt4p-place img{height:112px}.bt4p-place>div{padding:8px}.bt4p-includes{grid-template-columns:1fr}}
  /* Day-by-day itinerary with an independent destination carousel for each day */
  .bt4p-days{gap:26px}
  .bt4p-day{display:block;min-height:0;border:0;border-radius:0;overflow:visible;background:transparent}
  .bt4p-day-image{height:270px;min-height:270px}
  .bt4p-day-content{padding:22px 0 28px}
  .bt4p-day h3{font-size:24px}
  .bt4p-day-plan{margin-top:22px;padding-top:17px;border-top:1px solid var(--bt-line)}
  .bt4p-day-plan h4,.bt4p-day-dest-head h4{margin:0 0 11px;color:var(--bt-ink);font-size:15px;font-weight:600}
  .bt4p-plan-row{display:grid;grid-template-columns:145px minmax(0,1fr);gap:15px;padding:11px 0;border-bottom:1px solid #f0f3f5;font-size:12px;line-height:1.6}
  .bt4p-plan-row b{color:var(--bt-ink);font-weight:600}
  .bt4p-plan-row span{color:var(--bt-muted)}
  .bt4p-day-destinations{margin-top:24px;padding-top:20px;border-top:1px solid var(--bt-line)}
  .bt4p-day-dest-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:13px}
  .bt4p-day-dest-head .bt4p-kicker{margin-bottom:5px}
  .bt4p-day-dest-head h4{margin:0}
  .bt4p-day-dest-head>span{color:#83919a;font-size:10px;white-space:nowrap}
  .bt4p-place-carousel{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;padding:2px 0 12px;overflow:visible}
  .bt4p-place-carousel .bt4p-place{min-width:0;width:100%;height:100%;display:flex;flex-direction:column}
  .bt4p-place-carousel .bt4p-place img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover}
  .bt4p-place-carousel .bt4p-place>div{display:flex;flex:1;flex-direction:column;padding:15px 16px 17px}
  .bt4p-place-carousel .bt4p-place h3{font-size:15px;margin:0 0 7px}
  .bt4p-place-carousel .bt4p-place p{font-size:12px;line-height:1.65}
  .bt4p-place-carousel .bt4p-place-link{margin-top:auto;padding-top:14px}
  .bt4p-place-link{display:inline-flex;align-items:center;gap:7px;margin-top:12px;color:var(--bt-sea);font-size:10px;font-weight:650}
  @media(max-width:900px){.bt4p-place-carousel{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}}
  @media(max-width:760px){
    .bt4p-days{gap:22px}
    .bt4p-day{border-radius:0}
    .bt4p-day-image{height:205px;min-height:205px}
    .bt4p-day-content{padding:17px 0 22px}
    .bt4p-day h3{font-size:20px;margin-bottom:8px}
    .bt4p-day-desc{font-size:12px;line-height:1.65}
    .bt4p-day-plan{margin-top:18px;padding-top:14px}
    .bt4p-day-plan h4{font-size:14px;margin-bottom:7px}
    .bt4p-plan-row{grid-template-columns:88px minmax(0,1fr);gap:9px;padding:10px 0;font-size:11px;line-height:1.55}
    .bt4p-day-destinations{margin-top:19px;padding-top:16px}
    .bt4p-day-dest-head{align-items:center;margin-bottom:10px}
    .bt4p-day-dest-head h4{font-size:14px}
    .bt4p-place-carousel{gap:10px;margin-right:-14px;padding-right:14px}
    .bt4p-place-carousel .bt4p-place{flex-basis:205px}
    .bt4p-place-carousel .bt4p-place img{height:122px}
    .bt4p-place-carousel .bt4p-place>div{padding:11px}
    .bt4p-place-carousel .bt4p-place h3{font-size:12px}
    .bt4p-place-carousel .bt4p-place p{font-size:10px}
  }

  /* Hero utama dan navigasi hari yang selalu mudah dijangkau */
  .bt4p-hero-banner{position:relative;display:flex;align-items:center;min-height:510px;padding:0;overflow:hidden;background:#19394c}
  .bt4p-hero-background{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 48%}
  .bt4p-hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(9,28,42,.78) 0%,rgba(9,28,42,.53) 48%,rgba(9,28,42,.12) 100%)}
  .bt4p-hero-inner{position:relative;z-index:1;padding-top:76px;padding-bottom:76px}
  .bt4p-hero-inner .bt4p-kicker{color:#d4eaf1;font-size:10px}
  .bt4p-hero-inner h1{max-width:690px;margin:0 0 17px;color:#fff;font-size:clamp(42px,5.5vw,68px);line-height:1.04;font-weight:600;letter-spacing:-.045em}
  .bt4p-hero-inner .bt4p-hero-lead{max-width:550px;color:#f0f5f7;font-size:15px;line-height:1.8}
  .bt4p-hero-inner .bt4p-hero-points{color:#fff}
  .bt4p-hero-inner .bt4p-hero-points i{color:#d6edf5}
  /* Pengantar terbuka dan navigasi bertingkat untuk perjalanan harian */
  .bt4p-introduction{padding:34px 0 28px}
  .bt4p-introduction-copy{max-width:none;margin:0}
  .bt4p-introduction-copy h2{margin:0 0 12px;color:var(--bt-ink);font-size:clamp(25px,3vw,34px);line-height:1.2;font-weight:600;letter-spacing:-.03em}
  .bt4p-introduction-copy>p:last-child{margin:0;color:#60727e;font-size:14px;line-height:1.85}
  .bt4p-day-nav-wrap{position:sticky;top:0;z-index:990;background:rgba(255,255,255,.98);border:0;border-bottom:1px solid #e8edf0;box-shadow:0 5px 14px rgba(25,54,72,.06);backdrop-filter:blur(12px)}
  .bt4p-day-nav-wrap.bt4p-nav-fixed{position:fixed;top:0;left:0;right:0;width:100%;z-index:1200}
  .bt4p-nav-spacer{height:0;pointer-events:none}
  .bt4p-day-nav{display:flex;align-items:center;gap:7px;min-height:54px;overflow-x:auto;scrollbar-width:none;white-space:nowrap}
  .bt4p-day-nav::-webkit-scrollbar,.bt4p-subnav::-webkit-scrollbar{display:none}
  .bt4p-day-nav a{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:78px;height:35px;padding:0 14px;border:0;border-radius:3px;background:transparent;color:#657784;font-size:12px;font-weight:600}
  .bt4p-day-nav a.is-active{background:#edf4f6;color:#176f91}
  .bt4p-subnav{display:flex;align-items:center;gap:22px;min-height:40px;overflow-x:auto;scrollbar-width:none;white-space:nowrap;border-top:1px solid #f0f3f5}
  .bt4p-subnav a{position:relative;display:inline-flex;align-items:center;flex:0 0 auto;height:40px;color:#7a8992;font-size:11px;font-weight:500}
  .bt4p-subnav a.is-active{color:#176f91;font-weight:650}
  .bt4p-subnav a.is-active:after{position:absolute;right:0;bottom:0;left:0;height:2px;background:#167da5;content:""}
  .bt4p-day-description,.bt4p-day-plan{scroll-margin-top:112px}
  .bt4p-day-nav-wrap .bt-wrap{width:min(1200px,calc(100% - 32px))}
  .bt4p-day{scroll-margin-top:112px}
  .bt4p-day{scroll-margin-top:112px}
  .bt4p-summary{grid-template-columns:repeat(3,1fr)}
  .bt4p-booking-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .bt4p-booking-steps>div{position:relative;min-height:185px;padding:23px 22px;border:1px solid var(--bt-line);border-radius:6px;background:#fff}
  .bt4p-booking-steps>div>span{position:absolute;right:17px;top:15px;color:#d4e0e6;font-size:24px;font-weight:600}
  .bt4p-booking-steps i{display:grid;place-items:center;width:37px;height:37px;margin-bottom:17px;border-radius:50%;background:#edf4f6;color:var(--bt-sea);font-size:15px}
  .bt4p-booking-steps h3{margin:0 0 8px;color:var(--bt-ink);font-size:14px;font-weight:650}
  .bt4p-booking-steps p{margin:0;color:var(--bt-muted);font-size:11px;line-height:1.7}
  @media(max-width:760px){
    .bt4p-hero-banner{min-height:490px;align-items:end}
    .bt4p-hero-background{object-position:58% center}
    .bt4p-hero-shade{background:linear-gradient(0deg,rgba(8,28,43,.82) 0%,rgba(8,28,43,.48) 58%,rgba(8,28,43,.14) 100%)}
    .bt4p-hero-inner{padding-top:125px;padding-bottom:35px}
    .bt4p-hero-inner h1{font-size:39px;line-height:1.08;margin-bottom:13px}
    .bt4p-hero-inner .bt4p-hero-lead{font-size:12px;line-height:1.65;margin-bottom:16px}
    .bt4p-hero-inner .bt4p-hero-points{gap:8px 12px;font-size:9px;margin-bottom:17px}
    .bt4p-introduction{padding:24px 0 20px}
    .bt4p-introduction-copy h2{font-size:24px;margin-bottom:10px}
    .bt4p-introduction-copy>p:last-child{font-size:12px;line-height:1.8}
    .bt4p-day-nav{min-height:49px;gap:5px}
    
    .bt4p-day-nav a{min-width:65px;height:33px;padding:0 10px;font-size:11px}
    .bt4p-subnav{min-height:37px;gap:20px}
    .bt4p-subnav a{height:37px;font-size:10px}
    .bt4p-day-nav-wrap .bt-wrap{width:calc(100% - 20px)}
    .bt4p-day,.bt4p-day-description,.bt4p-day-plan{scroll-margin-top:98px}
    .bt4p-summary{grid-template-columns:repeat(3,1fr)}
    .bt4p-summary div{padding:9px 6px}
    .bt4p-summary div:first-child{padding-left:6px}
    .bt4p-summary div:nth-child(odd){border-right:1px solid var(--bt-line)}
    .bt4p-summary div:nth-child(3){border-right:0}
    .bt4p-summary small{font-size:7px;letter-spacing:.06em}
    .bt4p-summary strong{font-size:9px;line-height:1.4}
    .bt4p-booking-steps{grid-template-columns:1fr;gap:10px}
    .bt4p-booking-steps>div{min-height:0;padding:17px 16px 17px 62px}
    .bt4p-booking-steps i{position:absolute;left:15px;top:18px;width:34px;height:34px;margin:0}
    .bt4p-booking-steps h3{font-size:12px}
    .bt4p-booking-steps p{font-size:10px}
  }
  
  /* Mobile-first typography: match the readable scale of the Bali Trans homepage. */
  .bt4p .bt4p-hero-inner .bt4p-kicker{font-size:11px;line-height:1.5}
  .bt4p .bt4p-hero-inner .bt4p-hero-lead{font-size:15px;line-height:1.75}
  .bt4p .bt4p-hero-inner .bt4p-hero-points{font-size:12px;line-height:1.5}
  .bt4p .bt4p-introduction-copy>p:last-child{font-size:15px;line-height:1.85}
  .bt4p .bt4p-day-nav a{font-size:13px}
  .bt4p .bt4p-subnav a{font-size:12px}
  .bt4p .bt4p-summary small{font-size:10px}
  .bt4p .bt4p-summary strong{font-size:13px;line-height:1.45}
  .bt4p .bt4p-day-desc{font-size:15px;line-height:1.75}
  .bt4p .bt4p-plan-row{font-size:14px;line-height:1.7}
  .bt4p .bt4p-day-plan h4,.bt4p .bt4p-day-dest-head h4{font-size:16px}
  .bt4p .bt4p-day-dest-head>span{font-size:12px}
  .bt4p .bt4p-place small{font-size:10px}
  .bt4p .bt4p-place h3,.bt4p .bt4p-place-carousel .bt4p-place h3{font-size:15px;line-height:1.4}
  .bt4p .bt4p-place p,.bt4p .bt4p-place-carousel .bt4p-place p{font-size:13px;line-height:1.6}
  .bt4p .bt4p-place-link{font-size:12px}
  .bt4p .bt4p-config-field label{font-size:14px}
  .bt4p .bt4p-config-field select,.bt4p .bt4p-calc-field select{font-size:14px}
  .bt4p .bt4p-calc-result span{font-size:13px}
  .bt4p .bt4p-calc-result small{font-size:12px}
  .bt4p .bt4p-price-disclaimer,.bt4p .bt4p-note{font-size:12px;line-height:1.7}
  .bt4p .bt4p-include strong{font-size:14px;line-height:1.45}
  .bt4p .bt4p-include span{font-size:13px;line-height:1.65}
  .bt4p .bt4p-faq summary{font-size:15px;line-height:1.5}
  .bt4p .bt4p-faq p{font-size:14px;line-height:1.75}
  .bt4p .bt4p-booking-steps h3{font-size:15px}
  .bt4p .bt4p-booking-steps p{font-size:13px;line-height:1.7}
  .bt4p .bt4p-final p{font-size:14px;line-height:1.7}
  @media(max-width:760px){
    .bt4p .bt4p-hero-inner{padding-top:118px;padding-bottom:30px}
    .bt4p .bt4p-hero-inner h1{font-size:36px;line-height:1.1}
    .bt4p .bt4p-hero-inner .bt4p-hero-lead{font-size:14px;line-height:1.7}
    .bt4p .bt4p-hero-inner .bt4p-hero-points{font-size:11px;gap:9px 12px}
    .bt4p .bt4p-introduction-copy h2{font-size:25px}
    .bt4p .bt4p-introduction-copy>p:last-child{font-size:14px;line-height:1.8}
    .bt4p .bt4p-day-nav{min-height:51px}
    .bt4p .bt4p-day-nav a{min-width:70px;height:36px;font-size:13px}
    .bt4p .bt4p-subnav a{height:39px;font-size:12px}
    .bt4p .bt4p-summary small{font-size:9px}
    .bt4p .bt4p-summary strong{font-size:12px}
    .bt4p .bt4p-day-content{padding:18px 0}
    .bt4p .bt4p-day h3{font-size:21px;line-height:1.3}
    .bt4p .bt4p-day-desc{font-size:14px;line-height:1.7}
    .bt4p .bt4p-plan-row{grid-template-columns:88px minmax(0,1fr);gap:10px;padding:11px 0;font-size:13px;line-height:1.65}
    .bt4p .bt4p-day-plan h4,.bt4p .bt4p-day-dest-head h4{font-size:15px}
    .bt4p .bt4p-day-dest-head>span{font-size:11px}
    .bt4p .bt4p-place-carousel{grid-auto-columns:minmax(190px,72%)}
    .bt4p .bt4p-place img{height:138px}
    .bt4p .bt4p-place>div{padding:12px}
    .bt4p .bt4p-place small{font-size:10px}
    .bt4p .bt4p-place-carousel .bt4p-place h3{font-size:14px;line-height:1.4}
    .bt4p .bt4p-place-carousel .bt4p-place p{font-size:12px;line-height:1.55}
    .bt4p .bt4p-config{grid-template-columns:1fr;gap:14px;padding:18px 0}
    .bt4p .bt4p-config-field label{font-size:13px}
    .bt4p .bt4p-config-field select{height:48px;font-size:14px}
    .bt4p .bt4p-calc{grid-template-columns:1fr;gap:12px}
    .bt4p .bt4p-calc-result strong{font-size:25px}
    .bt4p .bt4p-calc-result span{font-size:13px}
    .bt4p .bt4p-calc-result small{font-size:12px}
    .bt4p .bt4p-price-disclaimer,.bt4p .bt4p-note{font-size:12px;line-height:1.7}
    .bt4p .bt4p-includes{grid-template-columns:1fr;gap:17px}
    .bt4p .bt4p-include{gap:11px}
    .bt4p .bt4p-include i{width:32px;height:32px;flex-basis:32px;font-size:13px}
    .bt4p .bt4p-include strong{font-size:14px}
    .bt4p .bt4p-include span{font-size:13px;line-height:1.65}
    .bt4p .bt4p-faq summary{font-size:14px}
    .bt4p .bt4p-faq p{font-size:13px;line-height:1.7}
    .bt4p .bt4p-booking-steps h3{font-size:14px}
    .bt4p .bt4p-booking-steps p{font-size:13px;line-height:1.65}
    .bt4p .bt4p-final p{font-size:13px}
  }

  
  /* Keep each destination card's own border and rounded corners; never frame the whole destination section. */
  .bt4p .bt4p-day-destinations,
  .bt4p .bt4p-day-destinations::before,
  .bt4p .bt4p-day-destinations::after,
  .bt4p .bt4p-place-carousel,
  .bt4p .bt4p-place-carousel::before,
  .bt4p .bt4p-place-carousel::after{
    border:0!important;border-style:none!important;outline:0!important;box-shadow:none!important
  }
  .bt4p .bt4p-day-destinations{margin:8px 0 30px;padding:0;background:transparent}
  .bt4p .bt4p-day-dest-head{margin-bottom:16px}
  .bt4p .bt4p-place-carousel{display:flex;gap:18px;overflow-x:auto;padding:0 0 12px;background:transparent;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
  .bt4p .bt4p-place-carousel .bt4p-place{display:block;flex:0 0 245px;scroll-snap-align:start;border:1px solid var(--bt-line)!important;border-radius:6px!important;box-shadow:none!important;background:#fff!important;overflow:hidden;color:inherit}
  .bt4p .bt4p-place-carousel .bt4p-place:hover{transform:none;box-shadow:none}
  .bt4p .bt4p-place-carousel .bt4p-place img{display:block;width:100%;height:150px;object-fit:cover;border:0!important;border-radius:5px 5px 0 0}
  .bt4p .bt4p-place-carousel .bt4p-place>div{padding:12px 14px 14px}
  @media(max-width:760px){
    .bt4p .bt4p-day-destinations{margin:4px 0 26px;padding:0}
    .bt4p .bt4p-day-dest-head{margin-bottom:12px}
    .bt4p .bt4p-place-carousel{gap:14px;margin:0;padding:0 0 10px}
    .bt4p .bt4p-place-carousel .bt4p-place{flex-basis:205px}
    .bt4p .bt4p-place-carousel .bt4p-place img{height:132px}
    .bt4p .bt4p-place-carousel .bt4p-place>div{padding:10px 12px 12px}
  }


  /* Day navigation: three clear content levels for every day */
  .bt4p-subnav{display:flex;gap:22px;overflow-x:auto;white-space:nowrap;scrollbar-width:none}
  .bt4p-subnav a{flex:0 0 auto}
  .bt4p-day-notes{margin-top:20px;padding:16px 18px;background:#f4f7f8;border-radius:5px}
  .bt4p-day-notes h4{margin:0 0 8px;color:var(--bt-ink);font-size:15px;font-weight:600}
  .bt4p-day-notes p{margin:0;color:var(--bt-muted);font-size:13px;line-height:1.75}
  @media(max-width:760px){
    .bt4p-day-notes{margin-top:16px;padding:14px}
    .bt4p-day-notes h4{font-size:15px}
    .bt4p-day-notes p{font-size:13px;line-height:1.7}
    .bt4p-subnav{gap:18px}
  }


  /* Mobile overflow correction only — preserve original layout and visual design */
  .bt4p{width:100%;max-width:100%;min-width:0;overflow-x:clip}
  .bt4p .bt-wrap{max-width:100%;min-width:0}
  .bt4p img{max-width:100%}
  .bt4p .bt4p-day,.bt4p .bt4p-day-content,.bt4p .bt4p-place,.bt4p .bt4p-place-carousel,.bt4p .bt4p-plan-row{min-width:0}
  .bt4p .bt4p-plan-row span{overflow-wrap:anywhere}
</style>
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
    <section class="bt4p-introduction bt-wrap" aria-labelledby="bt4p-intro-title">
      <div class="bt4p-introduction-copy">
        <p class="bt4p-kicker">Liburan lengkap di Pulau Dewata</p>
        <h2 id="bt4p-intro-title">Empat hari untuk mengenal lebih banyak sisi Bali</h2>
        <p>Paket wisata Bali 4 hari 3 malam ini dirancang untuk Anda yang ingin menikmati beragam pengalaman dalam satu perjalanan. Mulai dari panorama tebing dan senja di Uluwatu, kekayaan budaya Ubud, udara sejuk serta pemandangan Gunung Batur di Kintamani, hingga pesisir ikonik Nusa Penida. Setiap hari memiliki rute dan susunan kunjungan yang terencana, sehingga waktu liburan dapat dimanfaatkan dengan nyaman tanpa harus mengatur perjalanan sendiri. Perjalanan didampingi kendaraan pribadi dan supir Muslim, dengan penyeberangan serta kunjungan destinasi sesuai itinerari. Anda juga dapat memilih akomodasi mulai dari tanpa hotel, hotel bintang tiga, empat, lima, hingga vila pribadi. Pilih kategori yang sesuai dengan kebutuhan, lalu konsultasikan tanggal dan jumlah peserta kepada tim Bali Trans.</p>
      </div>
    </section>
    <div class="bt4p-day-nav-wrap" id="bt4p-sticky-navigation"><div class="bt-wrap"><nav class="bt4p-day-nav" aria-label="Pilih hari perjalanan"><a class="is-active" href="#bt4-day-1" data-day="1">Hari 1</a><a href="#bt4-day-2" data-day="2">Hari 2</a><a href="#bt4-day-3" data-day="3">Hari 3</a><a href="#bt4-day-4" data-day="4">Hari 4</a></nav><nav class="bt4p-subnav" aria-label="Bagian perjalanan"><a class="is-active" href="#bt4-day-1-description" data-subsection="description">Deskripsi</a><a href="#bt4-day-1-itinerary" data-subsection="itinerary">Itinerary</a><a href="#bt4-day-1-notes" data-subsection="notes">Catatan</a></nav></div></div>
    
    <div class="bt-wrap"><div class="bt4p-summary"><div><small>Durasi</small><strong>4 hari 3 malam</strong></div><div><small>Destinasi</small><strong>12 tempat pilihan</strong></div><div><small>Perjalanan</small><strong>Bali & Nusa Penida</strong></div></div></div>
    <section class="bt4p-section bt-wrap" id="itinerary"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Itinerari</p><h2>Itinerari Anda, hari demi hari</h2><p>Setiap hari dilengkapi deskripsi, itinerari terperinci, dan catatan kunjungan.</p></div></div><div class="bt4p-days">${dayMarkup}</div></section>
    <section class="bt4p-section bt-wrap" id="harga"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Rancang perjalanan Anda</p><h2>Pilih akomodasi dan kendaraan</h2><p>Sesuaikan pilihan menginap, kendaraan, dan jumlah peserta untuk melihat estimasi biaya.</p></div></div>
      <div class="bt4p-booking-panel">
        <div class="bt4p-booking-intro"><span>PILIHAN PAKET & ESTIMASI HARGA</span><h3>Sesuaikan paket perjalanan Anda</h3><p>Pilih kategori akomodasi dan jumlah peserta untuk melihat estimasi biaya paket 4 hari 3 malam.</p></div>
        <div class="bt4p-config">
          <div class="bt4p-config-field"><label for="bt4-hotel">Kategori akomodasi</label><select id="bt4-hotel" onchange="updateBt4Pricing()">
            <option value="2750000" selected>Tanpa hotel — Rp2.750.000 / orang</option>
            <option value="3750000">Hotel bintang 3 — Rp3.750.000 / orang</option>
            <option value="4450000">Hotel bintang 4 — Rp4.450.000 / orang</option>
            <option value="5350000">Hotel bintang 5 — Rp5.350.000 / orang</option>
            <option value="6250000">Vila pribadi — Rp6.250.000 / orang</option>
          </select></div>
          <div class="bt4p-config-field"><label for="bt4-guests">Jumlah peserta</label><select id="bt4-guests" onchange="updateBt4Pricing()">
            <option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option><option value="5">5 orang</option><option value="6">6 orang</option><option value="7">7 orang</option><option value="8">8 orang</option><option value="9">9 orang</option><option value="10">10 orang</option>
          </select></div>
        </div>
        <div class="bt4p-calc"><div class="bt4p-calc-result"><span>Estimasi total paket</span><strong id="bt4-total">Rp5.500.000</strong><small id="bt4-breakdown">2 peserta × Rp2.750.000 per orang</small></div><a class="bt4p-primary" id="bt4-quote" href="${wa}"><i class="fab fa-whatsapp"></i> Minta penawaran</a></div>
        <p class="bt4p-price-disclaimer">Harga hotel merupakan estimasi untuk 3 malam termasuk sarapan. Nama hotel atau vila, lokasi, tipe kamar, dan harga akhir akan dikonfirmasi berdasarkan tanggal perjalanan serta ketersediaan sebelum pemesanan.</p>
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
