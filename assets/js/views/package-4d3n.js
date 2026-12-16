/* Bali Trans — 4 Hari 3 Malam editorial package experience */
function renderFourDayPackageView() {
  const wa = 'https://wa.me/628218187917?text=' + encodeURIComponent('Halo Bali Trans, saya ingin meminta penawaran Paket Wisata Bali 4 Hari 3 Malam.');
  const days = [
    {n:'01',name:'Bali Selatan',title:'Senja di Uluwatu dan makan malam di tepi pantai',copy:'Awali perjalanan dengan penjemputan di Bandara Ngurah Rai. Setelah beristirahat, nikmati panorama pura di atas tebing Uluwatu, saksikan Tari Kecak saat senja, lalu akhiri hari dengan suasana makan malam di kawasan Jimbaran.',stops:['Bandara Ngurah Rai','Pura Luhur Uluwatu','Tari Kecak','Pantai Jimbaran'],time:[['Menyesuaikan penerbangan','Penjemputan di Bandara Ngurah Rai. Check-in hotel jika waktu memungkinkan; jika tidak, perjalanan wisata dimulai langsung dari bandara.'],['15.30','Penjemputan dari hotel untuk memulai tur sore Bali Selatan.'],['17.00','Pura Luhur Uluwatu: menjelajahi pura di atas tebing dan menikmati panorama Samudra Hindia.'],['18.00','Menyaksikan pertunjukan Tari Kecak dan Fire Dance di amfiteater dekat pura.'],['20.00','Makan malam seafood di Pantai Jimbaran.'],['21.30–22.00','Kembali dan tiba di hotel.']],img:'https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=1400'},
    {n:'02',name:'Kintamani & Ubud',title:'Pertunjukan Barong, Gunung Batur, dan sawah berundak',copy:'Awali hari dengan Tari Barong dan Kris, pertunjukan tradisional Bali tentang pertarungan kebaikan dan keburukan. Lanjutkan ke Desa Celuk untuk melihat kerajinan emas dan perak khas Bali, kemudian kunjungi Pura Tirta Empul dengan mata air sucinya. Perjalanan berlanjut ke dataran tinggi Kintamani untuk menikmati panorama Gunung Batur dan Danau Batur sambil makan siang. Setelah itu, lihat lanskap sawah berundak Tegallalang dan akhiri penjelajahan di Monkey Forest Ubud, hutan tropis yang menjadi habitat kera ekor panjang.',stops:['Tari Barong','Desa Celuk','Pura Tirta Empul','Kintamani & Gunung Batur','Tegallalang Rice Terrace','Monkey Forest Ubud'],time:[['08.30','Penjemputan dari hotel.'],['09.30','Menonton Tari Barong dan Kris: pertunjukan tradisional tentang pertarungan kebaikan dan keburukan.'],['Menjelang siang','Desa Celuk: melihat perajin lokal membuat kerajinan emas dan perak khas Bali.'],['Siang','Pura Tirta Empul: mengenal kompleks pura dan mata air suci di Tampaksiring.'],['13.45–14.00','Kintamani: menikmati panorama Gunung Batur dan Danau Batur, dilanjutkan makan siang.'],['15.30','Tegallalang Rice Terrace: melihat sawah berundak dan lanskap lembah hijau.'],['Sore','Monkey Forest Ubud: berjalan di hutan tropis, melihat pura dan habitat kera ekor panjang.'],['17.30–18.30','Perjalanan kembali dan tiba di hotel.']],img:'https://commons.wikimedia.org/wiki/Special:FilePath/Tegallalang_Rice_Terrace.jpg?width=1400'},
    {n:'03',name:'Nusa Penida',title:'Menjelajahi tebing ikonik dan pesisir pulau',copy:'Berangkat dari Pelabuhan Sanur dengan fast boat menuju Nusa Penida. Jelajahi lanskap dramatis Kelingking Beach, Angel’s Billabong, dan Broken Beach, lalu nikmati suasana Crystal Bay sebelum kembali ke Bali.',stops:['Pelabuhan Sanur','Kelingking Beach','Angel’s Billabong','Broken Beach','Crystal Bay'],time:[['06.30','Penjemputan di hotel dan perjalanan menuju Pelabuhan Sanur.'],['08.00','Berangkat ke Nusa Penida menggunakan fast boat.'],['09.00','Tiba di Nusa Penida dan memulai tur pulau.'],['10.00','Kelingking Beach: menikmati panorama tebing ikonik berbentuk T-Rex dari titik pandang.'],['11.00','Angel’s Billabong: melihat kolam alami yang terbentuk di antara batu karang.'],['12.00','Broken Beach: mengagumi lengkungan tebing kapur yang mengitari teluk.'],['13.00','Makan siang dengan hidangan Indonesia.'],['15.00','Crystal Bay: waktu bersantai menikmati pantai dan pesisir.'],['17.00–19.00','Fast boat kembali ke Sanur, kemudian transfer menuju hotel.']],img:'https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1400'},
    {n:'04',name:'Kepulangan',title:'Pagi santai sebelum perjalanan kembali',copy:'Nikmati sarapan dan waktu persiapan check-out. Tim Bali Trans akan mengatur penjemputan dari hotel menuju Bandara Ngurah Rai dengan mempertimbangkan lokasi menginap, kondisi lalu lintas, dan jadwal penerbangan.',stops:['Sarapan','Check-out','Bandara Ngurah Rai'],time:[['Sesuai jadwal penerbangan','Penjemputan di lobi hotel setelah check-out. Waktu keberangkatan diatur berdasarkan jadwal pesawat.'],['Panduan keberangkatan','Disarankan tiba di bandara 3 jam sebelum penerbangan internasional atau 2 jam sebelum penerbangan domestik.'],['Menyesuaikan penerbangan','Transfer pribadi menuju terminal keberangkatan Bandara Ngurah Rai.']],img:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85'}
  ];
  const itinerary = days.map(d=>`
    <article class="bt4-day" id="hari-${d.n}">
      <div class="bt4-day-photo"><img src="${d.img}" alt="${d.title} — paket wisata Bali 4 hari 3 malam" loading="lazy"><span>HARI ${d.n}</span></div>
      <div class="bt4-day-body"><div class="bt4-day-overline">${d.name}</div><h3>${d.title}</h3>
        <div class="bt4-stop-list">${d.stops.map(x=>'<span>'+x+'</span>').join('')}</div>
      </div>
    </article>`).join('');
  window.updateBt4Pricing = function(){
    const root=document.querySelector('.bt4p');
    if(!root)return;
    const selected=root.querySelector('input[name="bt4-hotel-tier"]:checked'),guests=root.querySelector('#bt4-guests'),total=root.querySelector('#bt4-total'),breakdown=root.querySelector('#bt4-breakdown'),link=root.querySelector('#bt4-quote');
    if(!selected||!guests||!total)return;
    const money=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n),per=Number(selected.value),count=Number(guests.value),sum=per*count;
    total.textContent=money(sum);breakdown.textContent=count+' peserta × '+money(per)+' per orang';
    root.querySelectorAll('.bt4p-tier').forEach(label=>label.classList.toggle('selected',label.querySelector('input').checked));
    const tier=selected.parentElement.querySelector('.tier-name').textContent;
    link.href='https://wa.me/628218187917?text='+encodeURIComponent('Halo Bali Trans, saya ingin penawaran Paket Wisata Bali 4 Hari 3 Malam. Pilihan: '+tier+'. Jumlah peserta: '+count+' orang. Estimasi total: '+money(sum)+'.');
  };
  return `
  <style>
  .bt4p{--ink:#17334b;--muted:#667786;--line:#e5ebef;--sea:#167da5;color:#273b4c;background:#fff;font-family:Inter,Arial,sans-serif}
  .bt4p *{box-sizing:border-box}.bt4p a{text-decoration:none}.bt4p .wrap{width:min(1160px,calc(100% - 48px));margin:auto}
  .bt4p-hero{min-height:570px;display:flex;align-items:center;position:relative;color:#fff;background:linear-gradient(90deg,rgba(8,27,43,.72),rgba(8,27,43,.32) 55%,rgba(8,27,43,.06)),url('https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=2200') center 52%/cover}
  .bt4p-hero-inner{padding:104px 0 112px}.bt4p-eyebrow{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#d6edf5;margin:0 0 18px;font-weight:600}
  .bt4p-hero h1{font-size:clamp(38px,5.4vw,64px);line-height:1.04;letter-spacing:-.045em;font-weight:600;max-width:720px;margin:0 0 20px}
  .bt4p-lead{max-width:610px;font-size:16px;line-height:1.75;color:#f1f5f7;margin:0 0 25px}
  .bt4p-meta{display:flex;gap:12px 25px;flex-wrap:wrap;margin-bottom:30px;font-size:13px}.bt4p-meta span{display:flex;gap:9px;align-items:center}
  .bt4p-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#147fa7;color:#fff;padding:14px 21px;border-radius:7px;font-size:13px;font-weight:600}
  .bt4p-facts{position:relative;margin-top:-42px;z-index:2}.bt4p-facts-inner{background:#fff;border:1px solid var(--line);box-shadow:0 16px 40px #18364b12;border-radius:12px;display:grid;grid-template-columns:repeat(4,1fr);padding:23px 10px}
  .bt4p-fact{padding:4px 22px;border-right:1px solid var(--line)}.bt4p-fact:last-child{border:0}.bt4p-fact small{display:block;color:#83919d;font-size:10px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:7px}.bt4p-fact strong{font-size:15px;color:var(--ink);font-weight:600}
  .bt4p-nav{display:flex;justify-content:center;gap:28px;flex-wrap:wrap;padding:28px 0 8px;border-bottom:1px solid var(--line)}.bt4p-nav a{font-size:12px;color:#627483;padding-bottom:12px}.bt4p-nav a:hover{color:var(--sea)}
  .bt4p-section{padding:82px 0 0;scroll-margin-top:20px}.bt4p-heading{max-width:690px;margin:0 auto 34px;text-align:center}.bt4p-kicker{font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:var(--sea);font-weight:650;margin:0 0 11px}
  .bt4p-heading h2{font-size:clamp(28px,3.3vw,39px);line-height:1.16;letter-spacing:-.035em;color:var(--ink);font-weight:600;margin:0 0 13px}.bt4p-heading p:last-child{font-size:14px;line-height:1.75;color:var(--muted);margin:0}
  .bt4p-highlights{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:13px}.bt4p-highlight{height:270px;position:relative;overflow:hidden;border-radius:9px;background:#e8eef1}.bt4p-highlight:first-child{height:300px;grid-row:span 2}.bt4p-highlight img{width:100%;height:100%;object-fit:cover;display:block}.bt4p-highlight:after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,#071d30b8)}.bt4p-highlight strong{position:absolute;z-index:1;left:20px;bottom:18px;color:#fff;font-size:17px;font-weight:550}
  .bt4p-route{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:36px 0 0;position:relative}.bt4p-route:before{content:"";position:absolute;top:17px;left:12%;right:12%;height:1px;background:#cbdbe2}.bt4p-route div{position:relative;text-align:center;padding:0 10px}.bt4p-route b{display:grid;place-items:center;margin:0 auto 12px;width:35px;height:35px;border-radius:50%;background:#eaf3f6;border:1px solid #cbdde4;color:var(--sea);font-size:12px}.bt4p-route strong{display:block;color:var(--ink);font-size:13px;font-weight:600}.bt4p-route small{display:block;color:#83919d;font-size:11px;margin-top:5px}
  .bt4p-itinerary{display:grid;gap:22px}.bt4-day{display:grid;grid-template-columns:42% 1fr;border:1px solid var(--line);border-radius:11px;overflow:hidden;background:#fff}.bt4-day-photo{min-height:360px;position:relative}.bt4-day-photo img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}.bt4-day-photo span{position:absolute;left:18px;top:18px;background:#fff;color:var(--ink);padding:8px 11px;border-radius:3px;font-size:10px;letter-spacing:.12em;font-weight:650}
  .bt4-day-body{padding:30px 34px;align-self:center}.bt4-day-overline{font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--sea);font-weight:650;margin-bottom:10px}.bt4-day h3{font-size:22px;line-height:1.25;letter-spacing:-.02em;color:var(--ink);font-weight:600;margin:0 0 13px}.bt4-day-copy{font-size:13px;line-height:1.8;color:var(--muted);margin:0}
  .bt4-stop-list{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0}.bt4-stop-list span{font-size:10px;color:#5e7180;background:#f2f6f7;padding:7px 9px;border-radius:3px}
  .bt4-schedule{border-top:1px solid var(--line);padding-top:13px}.bt4-schedule summary{font-size:12px;color:var(--sea);font-weight:600;cursor:pointer;list-style:none}.bt4-schedule summary:after{content:'＋';float:right}.bt4-schedule[open] summary:after{content:'−'}.bt4-schedule>div{padding-top:10px}.bt4-schedule p{display:grid;grid-template-columns:105px 1fr;gap:12px;margin:0;padding:8px 0;border-bottom:1px solid #f0f3f5;font-size:11px;line-height:1.5}.bt4-schedule b{font-weight:600;color:var(--ink)}.bt4-schedule span{color:var(--muted)}
  .bt4p-options{display:grid;grid-template-columns:1fr 1fr;gap:18px;max-width:920px;margin:auto}.bt4p-option{border:1px solid var(--line);border-radius:10px;padding:27px;background:#fff}.bt4p-option.featured{border-color:#a9cbd8;box-shadow:0 12px 32px #173b5010}.bt4p-option small{font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--sea);font-weight:650}.bt4p-option h3{font-size:21px;color:var(--ink);font-weight:600;margin:12px 0 9px}.bt4p-option p{font-size:13px;line-height:1.7;color:var(--muted);margin:0 0 18px}.bt4p-option ul{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:10px}.bt4p-option li{font-size:12px;color:#536879}.bt4p-option li:before{content:'✓';color:var(--sea);margin-right:9px}.bt4p-quote{font-size:17px;color:var(--ink);font-weight:600;margin:0 0 16px}
  .bt4p-includes{display:grid;grid-template-columns:repeat(3,1fr);gap:25px 22px}.bt4p-include{display:flex;gap:13px}.bt4p-include i{width:36px;height:36px;flex:0 0 36px;display:grid;place-items:center;border-radius:50%;background:#eff5f7;color:var(--sea);font-size:14px}.bt4p-include strong{display:block;color:var(--ink);font-size:13px;font-weight:600;margin:2px 0 5px}.bt4p-include span{font-size:11px;line-height:1.6;color:var(--muted)}
  .bt4p-note{max-width:920px;margin:24px auto 0;padding:15px 18px;background:#f6f8f9;border-radius:6px;color:#687987;font-size:11px;line-height:1.7}
  .bt4p-faq{max-width:850px;margin:auto;border-top:1px solid var(--line)}.bt4p-faq details{border-bottom:1px solid var(--line);padding:18px 2px}.bt4p-faq summary{cursor:pointer;list-style:none;font-size:13px;color:var(--ink);font-weight:600}.bt4p-faq summary:after{content:'＋';float:right;color:var(--sea);font-size:16px}.bt4p-faq details[open] summary:after{content:'−'}.bt4p-faq p{font-size:12px;line-height:1.75;color:var(--muted);margin:12px 25px 0 0}
  .bt4p-cta{margin:80px auto 75px;padding:55px 28px;text-align:center;color:#fff;border-radius:10px;background:linear-gradient(90deg,#102e46d9,#102e466b),url('https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1600&q=85') center/cover}.bt4p-cta h2{font-size:clamp(25px,3vw,34px);font-weight:600;margin:0 0 12px}.bt4p-cta p{font-size:13px;color:#e7eef2;margin:0 0 23px}



  .bt4p-upgrade{max-width:1000px;margin:auto;border:1px solid var(--line);border-radius:12px;padding:28px;background:#fff;box-shadow:0 16px 40px #18364b0b}
  .bt4p-upgrade-intro{margin-bottom:22px}.bt4p-upgrade-intro .tag{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--sea);font-weight:650}.bt4p-upgrade-intro h3{font-size:21px;color:var(--ink);font-weight:600;margin:9px 0}.bt4p-upgrade-intro p{font-size:12px;line-height:1.7;color:var(--muted);margin:0}
  .bt4p-tier-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.bt4p-tier{display:flex;flex-direction:column;gap:8px;padding:17px 14px;border:1px solid var(--line);border-radius:8px;cursor:pointer;min-width:0;transition:border-color .2s,background .2s}.bt4p-tier.selected,.bt4p-tier:has(input:checked){border-color:#6da7bc;background:#f4f9fb}.bt4p-tier input{accent-color:#167da5;align-self:flex-start;margin:0 0 3px}.bt4p-tier .tier-name{font-size:12px;color:#526878;font-weight:600}.bt4p-tier strong{font-size:19px;color:var(--ink);font-weight:650;letter-spacing:-.03em}.bt4p-tier small{font-size:10px;line-height:1.5;color:#7a8994}.bt4p-tier em{font-style:normal;font-size:10px;color:var(--sea);font-weight:600}
  .bt4p-calc{display:grid;grid-template-columns:160px 1fr auto;align-items:center;gap:20px;padding:20px 0 0;margin-top:20px;border-top:1px solid var(--line)}.bt4p-calc-field label,.bt4p-calc-result span{display:block;font-size:10px;color:#7b8a95;margin-bottom:7px}.bt4p-calc-field select{width:100%;padding:11px;border:1px solid #dce5e9;border-radius:6px;background:#fff;color:var(--ink);font:inherit;font-size:12px}.bt4p-calc-result strong{display:block;font-size:27px;line-height:1.2;color:var(--ink);font-weight:650}.bt4p-calc-result small{display:block;margin-top:5px;color:#758590;font-size:10px}
  @media(max-width:760px){.bt4p-upgrade{padding:18px 14px}.bt4p-tier-grid{grid-template-columns:1fr 1fr;gap:8px}.bt4p-tier{padding:13px 11px;gap:6px}.bt4p-tier strong{font-size:16px}.bt4p-calc{grid-template-columns:1fr 1fr;gap:14px}.bt4p-calc-result strong{font-size:22px}.bt4p-calc .bt4p-btn{grid-column:1/-1;width:100%}}
\n  .bt4p-hotels{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  .bt4p-hotel{border:1px solid var(--line);border-radius:9px;overflow:hidden;background:#fff}
  .bt4p-hotel img{display:block;width:100%;height:205px;object-fit:cover}
  .bt4p-hotel-body{padding:19px}
  .bt4p-hotel-rating{font-size:13px;color:#b28b4e;letter-spacing:.08em}.bt4p-hotel-rating span{font-size:9px;color:#71818c;letter-spacing:.12em;margin-left:7px}
  .bt4p-hotel h3{font-size:17px;color:var(--ink);font-weight:600;margin:10px 0}
  .bt4p-hotel p{font-size:12px;line-height:1.7;color:var(--muted);min-height:62px;margin:0}
  .bt4p-hotel-facilities{border-top:1px solid var(--line);padding:12px 0;margin-top:13px;font-size:10px;line-height:1.6;color:#647989}
  .bt4p-hotel a{font-size:11px;color:var(--sea);font-weight:600}
\n  .bt4p-prices{display:grid;grid-template-columns:1fr 1fr;gap:18px;max-width:930px;margin:0 auto}
  .bt4p-price{border:1px solid var(--line);border-radius:10px;padding:26px 28px;background:#fff}
  .bt4p-price.primary{border-color:#9bbfce;box-shadow:0 12px 30px #173b5010}
  .bt4p-price .tag{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--sea);font-weight:650}
  .bt4p-price h3{font-size:20px;color:var(--ink);margin:10px 0;font-weight:600}
  .bt4p-price .amount{font-size:clamp(25px,3vw,34px);letter-spacing:-.04em;color:var(--ink);font-weight:650;line-height:1.2}
  .bt4p-price .per{font-size:12px;color:var(--muted);margin:5px 0 15px}
  .bt4p-price p{font-size:12px;color:var(--muted);line-height:1.7;margin:0 0 16px}
  .bt4p-price ul{padding:0;margin:0 0 18px;list-style:none;display:grid;gap:8px}
  .bt4p-price li{font-size:12px;color:#526878}.bt4p-price li:before{content:'✓';color:var(--sea);margin-right:8px}
  .bt4p-pricing-note{max-width:930px;margin:15px auto 0;padding:14px 17px;background:#f5f8f9;border-radius:6px;font-size:11px;line-height:1.7;color:#657785}
  .bt4p-places{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  .bt4p-place{border:1px solid var(--line);border-radius:9px;overflow:hidden;background:#fff}
  .bt4p-place img{width:100%;height:190px;display:block;object-fit:cover}
  .bt4p-place-body{padding:17px 17px 19px}
  .bt4p-place small{font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:var(--sea);font-weight:650}
  .bt4p-place h3{font-size:17px;color:var(--ink);font-weight:600;margin:7px 0}
  .bt4p-place p{font-size:12px;line-height:1.75;color:var(--muted);margin:0}
  .bt4p-place .experience{border-top:1px solid var(--line);margin-top:12px;padding-top:10px;font-size:11px;color:#496577}
  
  @media(max-width:760px){
    .bt4p .wrap{width:calc(100% - 30px)}.bt4p-hero{min-height:530px;background-position:58% center}.bt4p-hero-inner{padding:100px 0 90px}.bt4p-hero h1{font-size:38px;max-width:480px}.bt4p-lead{font-size:13px;line-height:1.7;max-width:390px}.bt4p-meta{font-size:11px;gap:10px 16px}
    .bt4p-facts{margin-top:-28px}.bt4p-facts-inner{grid-template-columns:repeat(2,1fr);padding:12px 7px}.bt4p-fact{padding:10px 11px;border-right:0;border-bottom:1px solid var(--line)}.bt4p-fact:nth-child(odd){border-right:1px solid var(--line)}.bt4p-fact:nth-last-child(-n+2){border-bottom:0}.bt4p-fact small{font-size:9px}.bt4p-fact strong{font-size:12px}
    .bt4p-nav{justify-content:flex-start;gap:19px;overflow-x:auto;flex-wrap:nowrap;padding:22px 0 5px;white-space:nowrap}.bt4p-nav a{font-size:11px}.bt4p-section{padding-top:58px}.bt4p-heading{text-align:left;margin-bottom:23px}.bt4p-heading h2{font-size:28px}.bt4p-heading p:last-child{font-size:13px}
    .bt4p-highlights{grid-template-columns:1fr 1fr;gap:9px}.bt4p-highlight,.bt4p-highlight:first-child{height:170px;grid-row:auto}.bt4p-highlight:first-child{grid-column:span 2;height:205px}.bt4p-highlight strong{left:13px;bottom:13px;font-size:13px}
    .bt4p-route{grid-template-columns:repeat(2,1fr);gap:20px 5px}.bt4p-route:before{display:none}.bt4p-route strong{font-size:12px}
    .bt4p-itinerary{gap:15px}.bt4-day{grid-template-columns:1fr}.bt4-day-photo{min-height:0;height:205px}.bt4-day-body{padding:20px 16px}.bt4-day h3{font-size:18px}.bt4-day-copy{font-size:12px}.bt4-schedule p{grid-template-columns:85px 1fr;gap:8px;font-size:10px}
    .bt4p-options{grid-template-columns:1fr;gap:12px}.bt4p-option{padding:21px}.bt4p-includes{grid-template-columns:1fr 1fr;gap:20px 12px}.bt4p-include{gap:9px}.bt4p-include i{width:30px;height:30px;flex-basis:30px;font-size:12px}.bt4p-include strong{font-size:11px}.bt4p-include span{font-size:10px}
    .bt4p-cta{margin:55px auto;padding:40px 18px}.bt4p-cta p{font-size:12px}.bt4p-prices{grid-template-columns:1fr;gap:12px}.bt4p-hotels{grid-template-columns:1fr}.bt4p-hotel img{height:190px}.bt4p-hotel p{min-height:0}.bt4p-price{padding:21px}.bt4p-places{grid-template-columns:1fr 1fr;gap:10px}.bt4p-place img{height:135px}.bt4p-place-body{padding:13px}.bt4p-place h3{font-size:14px}.bt4p-place p{font-size:11px}.bt4p-place .experience{font-size:10px}
  }
  @media(max-width:370px){.bt4p-hero h1{font-size:34px}.bt4p-meta{display:grid}.bt4p-fact{padding:9px 7px}.bt4p-includes{grid-template-columns:1fr}}
 
  /* Visual-first package layout */
  .bt4p-visual-grid{display:grid;grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:220px 220px;gap:12px}
  .bt4p-visual-grid a{position:relative;display:block;overflow:hidden;border-radius:10px;background:#e8eef1}
  .bt4p-visual-grid a:first-child{grid-row:span 2}
  .bt4p-visual-grid img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}
  .bt4p-visual-grid a:hover img{transform:scale(1.04)}
  .bt4p-visual-grid a:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,#071d30bd)}
  .bt4p-visual-grid span{position:absolute;z-index:1;left:18px;bottom:17px;color:#fff;font-size:16px;font-weight:600}
  .bt4p-visual-grid b{display:block;font-size:9px;letter-spacing:.14em;margin-bottom:5px;color:#d8edf4}
  .bt4p-itinerary{gap:14px}
  .bt4-day{grid-template-columns:52% 1fr;border:0;background:#f7f9fa}
  .bt4-day-photo{min-height:300px}
  .bt4-day-body{padding:24px}
  .bt4-day h3{font-size:21px;margin-bottom:15px}
  .bt4-day-copy,.bt4-schedule{display:none!important}
  .bt4-stop-list{margin:0;gap:7px}
  .bt4-stop-list span{font-size:11px;background:#fff}
  .bt4p-section{padding-top:64px}
  .bt4p-heading{margin-bottom:25px}
  .bt4p-heading p:last-child{max-width:550px;margin-inline:auto}
  .bt4p-upgrade-intro p{display:none}
  .bt4p-option,.bt4p-faq{display:none}
  @media(max-width:760px){
    .bt4p-visual-grid{grid-template-columns:1fr 1fr;grid-template-rows:190px 145px 145px;gap:8px}
    .bt4p-visual-grid a:first-child{grid-row:auto;grid-column:span 2}
    .bt4p-visual-grid span{left:12px;bottom:12px;font-size:13px}
    .bt4-day{grid-template-columns:1fr}
    .bt4-day-photo{height:220px;min-height:220px}
    .bt4-day-body{padding:16px}
    .bt4-day h3{font-size:18px}
    .bt4p-section{padding-top:48px}
  }
\n
  .bt4p-destination-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
  .bt4p-destination-card{display:block;min-width:0;border:1px solid var(--line);border-radius:9px;overflow:hidden;background:#fff;color:inherit;transition:transform .2s,box-shadow .2s}
  .bt4p-destination-card:hover{transform:translateY(-3px);box-shadow:0 12px 28px #17364b14}
  .bt4p-destination-card img{display:block;width:100%;height:205px;object-fit:cover;background:#edf1f3}
  .bt4p-destination-card>div{padding:15px 16px 17px}
  .bt4p-destination-card small{font-size:9px;letter-spacing:.12em;color:var(--sea);font-weight:650}
  .bt4p-destination-card h3{font-size:16px;line-height:1.3;color:var(--ink);font-weight:600;margin:7px 0 5px}
  .bt4p-destination-card p{font-size:12px;line-height:1.5;color:var(--muted);margin:0}
  @media(max-width:760px){.bt4p-destination-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bt4p-destination-card img{height:138px}.bt4p-destination-card>div{padding:11px 10px 13px}.bt4p-destination-card h3{font-size:13px}.bt4p-destination-card p{font-size:10px;line-height:1.45}.bt4p-destination-card small{font-size:8px}}
\n  </style>
  <div class="bt4p">
    <section class="bt4p-hero"><div class="wrap bt4p-hero-inner">
      <p class="bt4p-eyebrow">Perjalanan pilihan · Bali Trans</p>
      <h1>Paket Wisata Bali 4 Hari 3 Malam</h1>
      <p class="bt4p-lead">Uluwatu, Ubud, Kintamani, dan Nusa Penida — empat hari menikmati sisi terbaik Bali.</p>
      <div class="bt4p-meta"><span><i class="far fa-calendar"></i> 4 hari perjalanan</span><span><i class="fas fa-moon"></i> 3 malam menginap</span><span><i class="fas fa-car-side"></i> Transportasi pribadi</span></div>
      <a class="bt4p-btn" href="${wa}">Konsultasikan perjalanan <i class="fas fa-arrow-right"></i></a>
    </div></section>
    <div class="wrap bt4p-facts"><div class="bt4p-facts-inner">
      <div class="bt4p-fact"><small>Durasi</small><strong>4 hari 3 malam</strong></div><div class="bt4p-fact"><small>Wilayah</small><strong>Bali Selatan & Ubud</strong></div><div class="bt4p-fact"><small>Eksplorasi</small><strong>Nusa Penida</strong></div><div class="bt4p-fact"><small>Perjalanan</small><strong>Dengan supir Muslim</strong></div>
    </div></div>
    <nav class="wrap bt4p-nav" aria-label="Navigasi paket"><a href="#destinasi">Destinasi</a><a href="#harga">Harga</a><a href="#pilihan">Hotel</a><a href="#termasuk">Fasilitas</a><a href="#faq">FAQ</a></nav>
    <section class="bt4p-section wrap" id="destinasi">
      <div class="bt4p-heading"><p class="bt4p-kicker">Destinasi pilihan</p><h2>Tempat istimewa dalam perjalanan ini</h2><p>Lihat sekilas tempat yang akan Anda kunjungi.</p></div>
      <div class="bt4p-destination-grid">
        <a class="bt4p-destination-card" href="wisata-pura-luhur-uluwatu-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=1000" alt="Pura Luhur Uluwatu di atas tebing Bali" loading="lazy"><div><small>HARI 1 · BALI SELATAN</small><h3>Wisata Pura Luhur Uluwatu Bali</h3><p>Pura di atas tebing dengan panorama Samudra Hindia.</p></div></a>
        <a class="bt4p-destination-card" href="pertunjukan-tari-kecak-uluwatu-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kecak_dance_performance_at_Uluwatu,_Bali.jpg?width=1000" alt="Pertunjukan Tari Kecak di Uluwatu" loading="lazy"><div><small>HARI 1 · BALI SELATAN</small><h3>Pertunjukan Tari Kecak Uluwatu Bali</h3><p>Pertunjukan tari dan api saat matahari terbenam.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-pantai-jimbaran-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Jimbaran_Beach_Bali.jpg?width=1000" alt="Pantai Jimbaran Bali" loading="lazy"><div><small>HARI 1 · JIMBARAN</small><h3>Wisata Pantai Jimbaran Bali</h3><p>Makan malam seafood di tepi pantai.</p></div></a>
        <a class="bt4p-destination-card" href="pertunjukan-tari-barong-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Barong_dance_Bali.jpg?width=1000" alt="Pertunjukan Tari Barong Bali" loading="lazy"><div><small>HARI 2 · UBUD</small><h3>Pertunjukan Tari Barong Bali</h3><p>Mengenal seni pertunjukan tradisional Bali.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-pura-tirta-empul-tampaksiring-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Tirta_Empul_Temple_Bali.jpg?width=1000" alt="Pura Tirta Empul Tampaksiring" loading="lazy"><div><small>HARI 2 · TAMPAKSIRING</small><h3>Wisata Pura Tirta Empul Tampaksiring Bali</h3><p>Kompleks pura dengan mata air suci.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-kintamani-gunung-batur-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Batur_and_Lake_Batur.jpg?width=1000" alt="Gunung Batur dan Danau Batur Kintamani" loading="lazy"><div><small>HARI 2 · KINTAMANI</small><h3>Wisata Kintamani dan Gunung Batur Bali</h3><p>Panorama Gunung Batur dan Danau Batur.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-sawah-terasering-tegallalang-ubud-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Tegallalang_Rice_Terrace.jpg?width=1000" alt="Tegallalang Rice Terrace Ubud" loading="lazy"><div><small>HARI 2 · UBUD</small><h3>Wisata Sawah Terasering Tegallalang Ubud Bali</h3><p>Sawah berundak dengan lanskap hijau.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-mandala-suci-wenara-wana-monkey-forest-ubud.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Ubud_Monkey_Forest.jpg?width=1000" alt="Hutan tropis Monkey Forest Ubud" loading="lazy"><div><small>HARI 2 · UBUD</small><h3>Wisata Monkey Forest Ubud Bali</h3><p>Hutan tropis, pura, dan habitat kera.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-kelingking-beach-nusa-penida-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=1000" alt="Tebing Kelingking Beach Nusa Penida" loading="lazy"><div><small>HARI 3 · NUSA PENIDA</small><h3>Wisata Kelingking Beach Nusa Penida Bali</h3><p>Tebing ikonik menghadap laut biru.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-angels-billabong-nusa-penida-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Angel's_Billabong_Nusa_Penida.jpg?width=1000" alt="Angel's Billabong Nusa Penida" loading="lazy"><div><small>HARI 3 · NUSA PENIDA</small><h3>Wisata Angel’s Billabong Nusa Penida Bali</h3><p>Kolam alami di antara formasi karang.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-broken-beach-pasih-uug-nusa-penida.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Pasih_Uug_Broken_Beach_Nusa_Penida.jpg?width=1000" alt="Broken Beach Pasih Uug Nusa Penida" loading="lazy"><div><small>HARI 3 · NUSA PENIDA</small><h3>Wisata Broken Beach Pasih Uug Nusa Penida</h3><p>Lengkungan tebing yang mengitari teluk.</p></div></a>
        <a class="bt4p-destination-card" href="wisata-crystal-bay-nusa-penida-bali.html"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Crystal_Bay_Nusa_Penida.jpg?width=1000" alt="Crystal Bay Nusa Penida" loading="lazy"><div><small>HARI 3 · NUSA PENIDA</small><h3>Wisata Crystal Bay Nusa Penida Bali</h3><p>Pantai tenang untuk menikmati pesisir.</p></div></a>
      </div>
    </section>

    <section class="bt4p-section wrap" id="harga"><div class="bt4p-heading"><p class="bt4p-kicker">Pilihan menginap</p><h2>Pilih hotel sesuai kenyamanan Anda</h2></div>
      <div class="bt4p-upgrade">
        <div class="bt4p-upgrade-intro"><span class="tag">Paket 4 hari 3 malam</span><h3>Pilih kategori akomodasi</h3><p>Paket dasar menggunakan hotel bintang tiga. Anda dapat memilih upgrade ke hotel bintang empat atau lima, atau mengambil paket tanpa hotel.</p></div>
        <div class="bt4p-tier-grid">
          <label class="bt4p-tier"><input type="radio" name="bt4-hotel-tier" value="2750000" onchange="updateBt4Pricing()"><span class="tier-name">Tanpa hotel</span><strong>Rp2.750.000</strong><small>Per orang · akomodasi sendiri</small></label>
          <label class="bt4p-tier"><input type="radio" name="bt4-hotel-tier" value="3750000" checked onchange="updateBt4Pricing()"><span class="tier-name">Hotel bintang 3</span><strong>Rp3.750.000</strong><small>Per orang · paket dasar</small><em>3 malam dan sarapan</em></label>
          <label class="bt4p-tier"><input type="radio" name="bt4-hotel-tier" value="4450000" onchange="updateBt4Pricing()"><span class="tier-name">Upgrade bintang 4</span><strong>Rp4.450.000</strong><small>Per orang · upgrade Rp700.000</small><em>3 malam dan sarapan</em></label>
          <label class="bt4p-tier"><input type="radio" name="bt4-hotel-tier" value="5350000" onchange="updateBt4Pricing()"><span class="tier-name">Upgrade bintang 5</span><strong>Rp5.350.000</strong><small>Per orang · upgrade Rp1.600.000</small><em>3 malam dan sarapan</em></label>
        </div>
        <div class="bt4p-calc"><div class="bt4p-calc-field"><label for="bt4-guests">Jumlah peserta</label><select id="bt4-guests" onchange="updateBt4Pricing()"><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option><option value="5">5 orang</option><option value="6">6 orang</option><option value="7">7 orang</option><option value="8">8 orang</option><option value="9">9 orang</option><option value="10">10 orang</option></select></div><div class="bt4p-calc-result"><span>Estimasi total paket</span><strong id="bt4-total">Rp7.500.000</strong><small id="bt4-breakdown">2 peserta × Rp3.750.000 per orang</small></div><a class="bt4p-btn" id="bt4-quote" href="${wa}"><i class="fab fa-whatsapp"></i> Minta penawaran</a></div>
        <p class="bt4p-pricing-note">Pilih kategori hotel. Estimasi total langsung menyesuaikan jumlah peserta.</p>
      </div>
    </section>
    <section class="bt4p-section wrap" id="pilihan"><div class="bt4p-heading"><p class="bt4p-kicker">Contoh akomodasi</p><h2>Pilihan hotel bintang 3, 4, dan 5</h2></div>
      <div class="bt4p-hotels">
        <article class="bt4p-hotel"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85" alt="Kolam renang hotel tropis kategori bintang tiga di Bali" loading="lazy"><div class="bt4p-hotel-body"><div class="bt4p-hotel-rating">★ ★ ★ <span>BINTANG 3</span></div><h3>Grandmas Plus Hotel Legian</h3><p>Hotel bergaya modern di kawasan Legian, cocok untuk wisatawan yang mengutamakan lokasi praktis dekat area makan dan pantai.</p><div class="bt4p-hotel-facilities">Kamar nyaman · Wi-Fi · Restoran · Lokasi strategis</div><a href="https://www.grandmas-plus.com/" target="_blank" rel="noopener">Lihat hotel</a></div></article>
        <article class="bt4p-hotel"><img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85" alt="Resort dengan kolam renang kategori bintang empat di Bali" loading="lazy"><div class="bt4p-hotel-body"><div class="bt4p-hotel-rating">★ ★ ★ ★ <span>BINTANG 4</span></div><h3>Mercure Bali Legian</h3><p>Hotel dengan fasilitas resort dan kolam renang di area Legian, memberi keseimbangan antara kenyamanan dan akses ke kawasan wisata.</p><div class="bt4p-hotel-facilities">Kolam renang · Restoran · Spa · Area strategis</div><a href="https://all.accor.com/hotel/9075/index.en.shtml" target="_blank" rel="noopener">Lihat hotel</a></div></article>
        <article class="bt4p-hotel"><img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85" alt="Resort mewah kategori bintang lima di Bali" loading="lazy"><div class="bt4p-hotel-body"><div class="bt4p-hotel-rating">★ ★ ★ ★ ★ <span>BINTANG 5</span></div><h3>The Anvaya Beach Resort Bali</h3><p>Resort premium di kawasan Kartika Plaza dengan suasana tropis, pilihan kolam renang, dan akses mudah ke area pantai.</p><div class="bt4p-hotel-facilities">Resort · Beberapa kolam renang · Restoran · Spa</div><a href="https://www.theanvayabali.com/" target="_blank" rel="noopener">Lihat hotel</a></div></article>
      </div>
    </section>
    <section class="bt4p-section wrap" id="termasuk"><div class="bt4p-heading"><p class="bt4p-kicker">Sudah termasuk</p><h2>Yang Anda dapatkan</h2></div>
      <div class="bt4p-includes">
        <div class="bt4p-include"><i class="fas fa-car-side"></i><div><strong>Kendaraan pribadi ber-AC</strong><span>Transportasi wisata di Bali sesuai rute empat hari.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-user-tie"></i><div><strong>Supir Muslim</strong><span>Pendamping perjalanan yang ramah dan profesional.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-gas-pump"></i><div><strong>BBM dan parkir</strong><span>Biaya operasional kendaraan sesuai rincian penawaran.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-ship"></i><div><strong>Fast boat Nusa Penida</strong><span>Tiket kapal cepat pulang-pergi Sanur–Nusa Penida.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-ticket-alt"></i><div><strong>Tiket destinasi</strong><span>Tiket masuk objek wisata sesuai itinerary.</span></div></div>
        <div class="bt4p-include"><i class="fas fa-hotel"></i><div><strong>Hotel dan sarapan</strong><span>Tiga malam hotel dan sarapan untuk paket dengan hotel.</span></div></div>
      </div>
      <p class="bt4p-note">Termasuk 2 kali makan siang, 1 kali makan malam seafood di Jimbaran, kendaraan wisata di Nusa Penida, dan air mineral. Paket tanpa hotel tidak mencakup akomodasi dan sarapan. Tiket pesawat, pengeluaran pribadi, serta aktivitas di luar itinerary tidak termasuk.</p>
    </section>
    <section class="bt4p-section wrap" id="faq"><div class="bt4p-heading"><p class="bt4p-kicker">Sebelum berangkat</p><h2>Pertanyaan yang sering diajukan</h2></div>
      <div class="bt4p-faq">
        <details><summary>Apakah paket tersedia dengan atau tanpa hotel?</summary><p>Ya. Anda dapat memilih paket dengan pengaturan hotel selama tiga malam atau paket tanpa hotel jika sudah memiliki akomodasi sendiri.</p></details>
        <details><summary>Apakah perjalanan menggunakan kendaraan pribadi?</summary><p>Perjalanan di Bali direncanakan menggunakan kendaraan pribadi ber-AC dengan supir. Jenis kendaraan disesuaikan dengan jumlah peserta dan kebutuhan bagasi.</p></details>
        <details><summary>Apakah jadwal perjalanan dapat disesuaikan?</summary><p>Rute dan urutan kunjungan dapat dibicarakan. Pelaksanaan di Nusa Penida mengikuti jadwal kapal, cuaca, dan kondisi laut.</p></details>
        <details><summary>Bagaimana cara mengetahui harga paket?</summary><p>Hubungi Bali Trans dengan tanggal perjalanan, jumlah peserta, dan pilihan hotel. Tim kami akan menyiapkan penawaran beserta rincian layanan dan biayanya.</p></details>
      </div>
    </section>
    <section class="wrap"><div class="bt4p-cta"><h2>Mulai rencanakan liburan Anda di Bali</h2><p>Sampaikan tanggal perjalanan dan jumlah peserta untuk mendapatkan penawaran yang sesuai.</p><a class="bt4p-btn" href="${wa}"><i class="fab fa-whatsapp"></i> Minta penawaran melalui WhatsApp</a></div></section>
  </div>`;
}
