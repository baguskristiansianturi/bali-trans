/* Bali Trans — 4 Hari 3 Malam package landing page */
function renderFourDayPackageView() {
    const wa = 'https://wa.me/628218187917?text=' + encodeURIComponent('Halo Bali Trans, saya ingin bertanya tentang Paket Wisata Bali 4 Hari 3 Malam.');
    const days = [
        {day:'Hari 1',title:'Sambutan Bali, sunset Uluwatu & Jimbaran',desc:'Setibanya di Bandara Ngurah Rai, Anda dijemput dan diantar ke hotel untuk check-in atau beristirahat. Sore hari, kunjungi Pura Uluwatu yang berdiri di atas tebing Samudra Hindia. Nikmati pertunjukan Tari Kecak saat senja, lalu tutup hari dengan makan malam seafood di kawasan Pantai Jimbaran sebelum kembali ke hotel.',schedule:[['Sesuai kedatangan','Penjemputan bandara dan transfer hotel'],['Sore','Mengunjungi Pura Uluwatu'],['Menjelang malam','Pertunjukan Tari Kecak'],['Malam','Makan malam di kawasan Pantai Jimbaran'],['Setelah makan malam','Kembali ke hotel']],places:['Bandara Ngurah Rai','Pura Uluwatu','Tari Kecak','Pantai Jimbaran'],image:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85'},
        {day:'Hari 2',title:'Warisan budaya, Ubud & panorama Kintamani',desc:'Awali hari dengan pertunjukan Tari Barong yang mengisahkan tradisi Bali. Lanjutkan ke Sacred Monkey Forest Sanctuary untuk berjalan di tengah hutan tropis dan kawasan pura. Perjalanan diteruskan ke Kintamani untuk menikmati panorama Gunung dan Danau Batur sambil makan siang. Setelah itu, kunjungi persawahan terasering Tegalalang dan Pura Tirta Empul yang dikenal dengan mata air sucinya.',schedule:[['08.30','Penjemputan dari hotel'],['09.30','Pertunjukan Tari Barong'],['11.00','Sacred Monkey Forest Sanctuary'],['13.00','Kintamani dan makan siang dengan panorama Gunung Batur'],['15.00','Tegalalang Rice Terrace'],['16.00','Pura Tirta Empul'],['Sore','Kembali ke hotel']],places:['Tari Barong','Monkey Forest','Kintamani','Tegalalang','Tirta Empul'],image:'https://images.unsplash.com/photo-1532186651327-6ac23687d189?auto=format&fit=crop&w=1000&q=85'},
        {day:'Hari 3',title:'Eksplorasi tebing dan pantai Nusa Penida',desc:'Berangkat pagi menuju Pelabuhan Sanur untuk menyeberang dengan fast boat. Setibanya di Nusa Penida, jelajahi Kelingking Beach, Angel’s Billabong, dan Broken Beach. Setelah istirahat makan siang, perjalanan berlanjut ke Crystal Bay sebelum kembali ke pelabuhan dan menyeberang ke Bali. Urutan kunjungan mengikuti jadwal kapal, cuaca, dan kondisi laut.',schedule:[['06.30','Penjemputan hotel menuju Pelabuhan Sanur'],['Pagi','Fast boat menuju Nusa Penida'],['Pagi menjelang siang','Kelingking Beach'],['Siang','Angel’s Billabong dan Broken Beach'],['Siang','Istirahat dan makan siang'],['Sore','Crystal Bay'],['Sore menjelang malam','Fast boat kembali ke Sanur dan transfer hotel']],places:['Pelabuhan Sanur','Kelingking Beach','Angel’s Billabong','Broken Beach','Crystal Bay'],image:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1000&q=85'},
        {day:'Hari 4',title:'Sarapan, check-out & transfer bandara',desc:'Nikmati sarapan dan persiapan check-out. Driver Bali Trans menjemput sesuai jadwal penerbangan dan mengantar Anda ke Bandara Internasional I Gusti Ngurah Rai. Waktu penjemputan mempertimbangkan lokasi hotel, kondisi lalu lintas, dan jadwal penerbangan.',schedule:[['Pagi','Sarapan dan persiapan check-out'],['Sesuai jadwal','Penjemputan dari hotel'],['Berikutnya','Transfer menuju Bandara Ngurah Rai']],places:['Sarapan','Check-out hotel','Transfer bandara'],image:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85'}
    ];
    const dayCards = days.map((d,i)=>`
        <article class="bt-4d-day">
            <div class="bt-4d-day-copy">
                <span class="bt-4d-day-number">0${i+1}</span>
                <div><p class="bt-4d-kicker">${d.day}</p><h3>${d.title}</h3><p>${d.desc}</p>
                <div class="bt4-day-schedule">${(d.schedule||[]).map(item=>'<div class="bt4-schedule-row"><strong>'+item[0]+'</strong><span>'+item[1]+'</span></div>').join('')}</div>
                <div class="bt-4d-tags">${d.places.map(p=>'<span>'+p+'</span>').join('')}</div></div>
            </div>
            <img src="${d.image}" alt="${d.title} dalam paket wisata Bali 4 hari 3 malam" loading="lazy">
        </article>`).join('');
    return `
    <style>
    .bt-4d{--bt4-ink:#102c4c;--bt4-blue:#087fbd;--bt4-muted:#64748b;color:#24364b;background:#fff;font-family:Inter,Arial,sans-serif}
    .bt-4d *{box-sizing:border-box}.bt-4d a{text-decoration:none}.bt-4d .bt4-wrap{width:min(1180px,calc(100% - 40px));margin:auto}
    .bt-4d-hero{min-height:490px;position:relative;display:flex;align-items:center;background:linear-gradient(90deg,rgba(6,28,49,.78),rgba(6,28,49,.35) 58%,rgba(6,28,49,.08)),url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2000&q=88') center 48%/cover;color:#fff}
    .bt-4d-hero-inner{padding:78px 0 86px}.bt-4d-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:#c9eaff;margin:0 0 18px}
    .bt-4d-hero h1{font-size:clamp(36px,5vw,58px);line-height:1.08;letter-spacing:-.035em;max-width:700px;margin:0 0 18px;font-weight:650}
    .bt-4d-hero .bt4-lead{font-size:17px;line-height:1.7;max-width:600px;color:rgba(255,255,255,.92);margin:0 0 24px}
    .bt4-hero-meta{display:flex;flex-wrap:wrap;gap:10px 22px;margin:0 0 28px;font-size:14px;color:#fff}.bt4-hero-meta span{display:flex;align-items:center;gap:8px}
    .bt4-primary{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:13px 21px;border-radius:9px;background:#0788c9;color:#fff;font-size:14px;font-weight:600;box-shadow:0 8px 22px #001b3330}
    .bt4-overview{position:relative;margin-top:-38px;z-index:2}.bt4-overview-card{display:grid;grid-template-columns:repeat(3,1fr);background:#fff;border:1px solid #e7edf2;border-radius:13px;box-shadow:0 12px 35px #0b2c4812;padding:22px 10px}
    .bt4-overview-item{display:flex;justify-content:center;align-items:center;gap:13px;padding:4px 15px;border-right:1px solid #e5ebf0}.bt4-overview-item:last-child{border:0}
    .bt4-overview-icon{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:#edf7fc;color:#087fbd;font-size:19px}
    .bt4-overview-item strong{display:block;color:var(--bt4-ink);font-size:15px;font-weight:650}.bt4-overview-item small{display:block;color:var(--bt4-muted);font-size:12px;margin-top:3px}
    .bt4-section{padding:76px 0 0}.bt4-section-head{max-width:720px;margin:0 auto 30px;text-align:center}.bt4-kicker{font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#0785c2;font-weight:650;margin:0 0 10px}
    .bt4-section h2{font-size:clamp(27px,3vw,36px);line-height:1.2;color:var(--bt4-ink);font-weight:650;letter-spacing:-.025em;margin:0 0 12px}.bt4-section-head>p:last-child{font-size:15px;line-height:1.7;color:var(--bt4-muted);margin:0}
    .bt4-highlights{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.bt4-highlight{position:relative;height:235px;border-radius:12px;overflow:hidden;background:#dce7ed}
    .bt4-highlight img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .45s}.bt4-highlight:hover img{transform:scale(1.04)}
    .bt4-highlight:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,rgba(4,22,39,.78))}
    .bt4-highlight span{position:absolute;z-index:1;left:18px;bottom:17px;color:white;font-size:17px;font-weight:600}
    .bt4-itinerary{display:grid;gap:15px}.bt-4d-day{display:grid;grid-template-columns:1fr 34%;min-height:205px;border:1px solid #e7edf2;border-radius:13px;overflow:hidden;background:#fff;box-shadow:0 4px 14px #0b2c4808}
    .bt-4d-day-copy{display:flex;gap:17px;padding:25px 25px 22px}.bt-4d-day-number{flex:0 0 42px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#edf7fc;color:#0785c2;font-size:16px;font-weight:650}
    .bt-4d-kicker{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#0785c2;font-weight:650;margin:0 0 7px}.bt-4d-day h3{font-size:19px;line-height:1.3;color:var(--bt4-ink);font-weight:650;margin:0 0 8px}
    .bt-4d-day-copy p:not(.bt-4d-kicker){font-size:14px;line-height:1.65;color:#607184;margin:0;max-width:650px}.bt-4d-day>img{width:100%;height:100%;min-height:205px;object-fit:cover}
    .bt4-day-schedule{display:grid;gap:7px;margin-top:16px;max-width:680px}.bt4-schedule-row{display:grid;grid-template-columns:125px 1fr;gap:10px;padding:7px 10px;border-radius:7px;background:#f7f9fb;font-size:12px;line-height:1.45}.bt4-schedule-row strong{color:#183b59;font-weight:600}.bt4-schedule-row span{color:#607184}.bt-4d-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:15px}.bt-4d-tags span{font-size:11px;color:#536579;background:#f3f6f8;border-radius:20px;padding:6px 9px}
    .bt4-stay-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.bt4-stay{height:220px;border-radius:12px;overflow:hidden;position:relative;color:white}
    .bt4-stay img{width:100%;height:100%;object-fit:cover}.bt4-stay:after{content:"";position:absolute;inset:25% 0 0;background:linear-gradient(transparent,rgba(4,22,39,.72))}
    .bt4-stay strong{position:absolute;z-index:1;left:20px;bottom:18px;font-size:18px;font-weight:600}
    .bt4-includes{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 16px}.bt4-include{display:flex;gap:12px;align-items:flex-start}.bt4-include i{flex:0 0 38px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#edf7fc;color:#087fbd;font-size:15px}.bt4-include strong{display:block;font-size:13px;color:var(--bt4-ink);font-weight:600;margin:2px 0 4px}.bt4-include small{display:block;color:var(--bt4-muted);font-size:12px;line-height:1.5}
    .bt4-note{margin-top:20px;padding:15px 17px;background:#f7fafc;border-radius:9px;color:#68798a;font-size:12px;line-height:1.6}
    .bt4-faq{max-width:850px;margin:auto;border-top:1px solid #e6edf2}.bt4-faq details{border-bottom:1px solid #e6edf2;padding:17px 2px}.bt4-faq summary{cursor:pointer;list-style:none;color:var(--bt4-ink);font-size:14px;font-weight:600;display:flex;justify-content:space-between;gap:16px}.bt4-faq summary:after{content:"+";color:#0785c2;font-size:19px;font-weight:400}.bt4-faq details[open] summary:after{content:"−"}.bt4-faq details p{font-size:13px;line-height:1.7;color:var(--bt4-muted);margin:12px 28px 0 0}
    .bt4-cta{margin:70px auto 76px;border-radius:14px;overflow:hidden;min-height:190px;display:flex;align-items:center;justify-content:center;text-align:center;padding:32px 20px;color:white;background:linear-gradient(#082d4b99,#082d4bcc),url('https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1500&q=85') center/cover}
    .bt4-cta h2{font-size:clamp(24px,3vw,32px);font-weight:650;margin:0 0 17px}.bt4-cta .bt4-primary{background:#0788c9}

    .bt4-price-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;max-width:900px;margin:auto}
    .bt4-price-card{border:1px solid #e4ebf0;border-radius:14px;padding:25px;background:#fff;box-shadow:0 8px 26px #102c4c0b}
    .bt4-price-card:first-child{border-color:#b8dced;box-shadow:0 10px 30px #087fbd12}
    .bt4-price-label{display:inline-flex;padding:6px 10px;border-radius:20px;background:#edf7fc;color:#087fbd;font-size:11px;font-weight:600}
    .bt4-price-card h3{font-size:20px;color:var(--bt4-ink);margin:14px 0 8px;font-weight:650}
    .bt4-price-desc{font-size:13px;line-height:1.65;color:var(--bt4-muted);min-height:66px;margin:0}
    .bt4-price-value{font-size:20px;color:#087fbd;font-weight:650;margin:18px 0 12px}
    .bt4-price-card ul{list-style:none;padding:0;margin:0 0 20px;display:grid;gap:10px}
    .bt4-price-card li{font-size:13px;color:#526579;display:flex;gap:9px;align-items:flex-start}
    .bt4-price-card li:before{content:"✓";color:#0785c2;font-weight:700}
    .bt4-price-link{display:flex;justify-content:center;align-items:center;gap:9px;padding:12px 15px;border-radius:8px;background:#087fbd;color:#fff;font-size:13px;font-weight:600}
    .bt4-price-footnote{max-width:900px;margin:16px auto 0;color:#718096;font-size:12px;line-height:1.6}
    .bt4-excludes{margin-top:26px;padding:20px 22px;border-radius:12px;background:#f7f9fb}
    .bt4-excludes h3{font-size:14px;color:var(--bt4-ink);margin:0 0 13px;font-weight:650}
    .bt4-excludes>div{display:flex;flex-wrap:wrap;gap:9px}
    .bt4-excludes span{font-size:12px;color:#627386;padding:7px 11px;background:#fff;border:1px solid #e7edf2;border-radius:20px}
    @media(max-width:767px){.bt4-price-grid{grid-template-columns:1fr;gap:12px}.bt4-price-card{padding:19px}.bt4-price-desc{min-height:0}.bt4-price-value{font-size:18px}.bt4-excludes{padding:16px}.bt4-excludes>div{gap:7px}}
    @media(max-width:767px){.bt-4d .bt4-wrap{width:calc(100% - 28px)}.bt-4d-hero{min-height:440px;background-position:58% center}.bt-4d-hero-inner{padding:65px 0 72px}.bt-4d-hero h1{font-size:36px;max-width:420px}.bt-4d-hero .bt4-lead{font-size:14px;line-height:1.65;max-width:440px}.bt4-hero-meta{font-size:12px;gap:9px 14px}.bt4-overview{margin-top:-25px}.bt4-overview-card{padding:14px 5px;grid-template-columns:repeat(3,1fr)}.bt4-overview-item{gap:7px;padding:3px 5px;flex-direction:column;text-align:center;border-right:1px solid #e5ebf0}.bt4-overview-icon{width:34px;height:34px;font-size:15px}.bt4-overview-item strong{font-size:12px}.bt4-overview-item small{font-size:10px}.bt4-section{padding-top:54px}.bt4-section-head{margin-bottom:22px;text-align:left}.bt4-section h2{font-size:26px}.bt4-section-head>p:last-child{font-size:13px}.bt4-highlights{grid-template-columns:1fr;gap:12px}.bt4-highlight{height:190px}.bt4-highlight span{font-size:15px;left:15px;bottom:14px}.bt-4d-day{grid-template-columns:1fr;min-height:0}.bt-4d-day-copy{padding:18px 15px;gap:12px}.bt-4d-day-number{width:34px;height:34px;flex-basis:34px;font-size:13px}.bt-4d-day h3{font-size:16px}.bt-4d-day-copy p:not(.bt-4d-kicker){font-size:12px;line-height:1.65}.bt-4d-day>img{height:160px;min-height:160px;grid-row:1}.bt4-day-schedule{gap:5px;margin-top:12px}.bt4-schedule-row{grid-template-columns:95px 1fr;gap:7px;padding:7px 8px;font-size:11px}.bt-4d-tags{gap:5px;margin-top:11px}.bt-4d-tags span{font-size:10px;padding:5px 8px}.bt4-stay-grid{grid-template-columns:1fr;gap:12px}.bt4-stay{height:180px}.bt4-includes{grid-template-columns:repeat(2,1fr);gap:18px 12px}.bt4-include{gap:8px}.bt4-include i{width:32px;height:32px;flex-basis:32px;font-size:13px}.bt4-include strong{font-size:11px}.bt4-include small{font-size:10px}.bt4-note{font-size:11px}.bt4-cta{margin:52px auto 55px;min-height:175px}.bt4-cta h2{font-size:23px}}
    @media(min-width:768px) and (max-width:1023px){.bt4-highlights{grid-template-columns:repeat(3,1fr)}.bt4-includes{grid-template-columns:repeat(2,1fr)}}
    </style>
    <div class="bt-4d">
      <section class="bt-4d-hero"><div class="bt4-wrap bt-4d-hero-inner">
        <p class="bt-4d-eyebrow">Paket wisata Bali · 4 hari 3 malam</p>
        <h1>Paket Wisata Bali 4 Hari 3 Malam</h1>
        <p class="bt4-lead">Jelajahi pantai, budaya, dan keindahan Nusa Penida dalam satu perjalanan yang dirancang lebih nyaman bersama supir Muslim profesional.</p>
        <div class="bt4-hero-meta"><span><i class="far fa-calendar"></i> 4 hari perjalanan</span><span><i class="fas fa-moon"></i> 3 malam menginap</span><span><i class="fas fa-car"></i> Perjalanan privat</span></div>
        <a class="bt4-primary" href="${wa}">Konsultasikan perjalanan <i class="fas fa-arrow-right"></i></a>
      </div></section>
      <div class="bt4-wrap bt4-overview"><div class="bt4-overview-card">
        <div class="bt4-overview-item"><span class="bt4-overview-icon"><i class="far fa-calendar"></i></span><span><strong>4 hari</strong><small>Menjelajahi Bali</small></span></div>
        <div class="bt4-overview-item"><span class="bt4-overview-icon"><i class="fas fa-bed"></i></span><span><strong>3 malam</strong><small>Pilihan menginap</small></span></div>
        <div class="bt4-overview-item"><span class="bt4-overview-icon"><i class="fas fa-user-shield"></i></span><span><strong>Supir Muslim</strong><small>Profesional dan ramah</small></span></div>
      </div></div>
      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Sorotan perjalanan</p><h2>Jelajahi tiga wajah terbaik Bali</h2><p>Wisata budaya dan alam Bali Selatan dan Ubud, dilanjutkan perjalanan menyeberang ke Nusa Penida.</p></div>
        <div class="bt4-highlights">
          <div class="bt4-highlight"><img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85" alt="Pura dan pemandangan Bali" loading="lazy"><span>Pesona Bali Selatan</span></div>
          <div class="bt4-highlight"><img src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=85" alt="Pemandangan alam dan sawah Bali" loading="lazy"><span>Budaya dan alam Ubud</span></div>
          <div class="bt4-highlight"><img src="https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=900&q=85" alt="Pantai dan tebing Nusa Penida" loading="lazy"><span>Eksplorasi Nusa Penida</span></div>
        </div>
      </section>
      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Rencana perjalanan</p><h2>Itinerary 4 hari 3 malam</h2><p>Gambaran perjalanan dari kedatangan hingga waktu kembali ke bandara.</p></div><div class="bt4-itinerary">${dayCards}</div></section>

      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Pilihan paket & harga</p><h2>Atur liburan sesuai kebutuhan Anda</h2><p>Pilih perjalanan dengan akomodasi atau gunakan hotel pilihan Anda sendiri. Kami bantu menyiapkan penawaran berdasarkan tanggal perjalanan dan jumlah peserta.</p></div>
        <div class="bt4-price-grid">
          <article class="bt4-price-card"><span class="bt4-price-label">Pilihan praktis</span><h3>Paket dengan hotel</h3><p class="bt4-price-desc">Nikmati perjalanan sekaligus akomodasi selama tiga malam, cocok untuk Anda yang ingin kebutuhan utama liburan diatur dalam satu paket.</p><div class="bt4-price-value">Minta penawaran harga</div><ul><li>Hotel untuk 3 malam</li><li>Sarapan selama menginap</li><li>Transportasi dan itinerary 4 hari</li><li>Rangkaian kunjungan sesuai paket</li></ul><a class="bt4-price-link" href="${wa}">Tanyakan paket dengan hotel <i class="fas fa-arrow-right"></i></a></article>
          <article class="bt4-price-card"><span class="bt4-price-label">Lebih fleksibel</span><h3>Paket tanpa hotel</h3><p class="bt4-price-desc">Untuk Anda yang sudah memiliki akomodasi sendiri dan ingin fokus menikmati perjalanan wisata bersama Bali Trans.</p><div class="bt4-price-value">Minta penawaran harga</div><ul><li>Tanpa biaya akomodasi</li><li>Transportasi sesuai itinerary</li><li>Perjalanan wisata selama 4 hari</li><li>Penjemputan dan transfer bandara</li></ul><a class="bt4-price-link" href="${wa}">Tanyakan paket tanpa hotel <i class="fas fa-arrow-right"></i></a></article>
        </div>
        <p class="bt4-price-footnote">Harga disesuaikan dengan tanggal perjalanan, jumlah peserta, pilihan kendaraan, dan kategori hotel. Hubungi tim Bali Trans untuk mendapatkan rincian biaya tertulis sebelum memesan.</p>
      </section>
      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Rincian layanan</p><h2>Apa saja yang termasuk dalam paket?</h2><p>Komponen perjalanan dijelaskan agar Anda mengetahui layanan yang disiapkan sejak awal.</p></div>
        <div class="bt4-includes">
          <div class="bt4-include"><i class="fas fa-car-side"></i><span><strong>Kendaraan pribadi ber-AC</strong><small>Transportasi selama rute wisata di Bali sesuai itinerary.</small></span></div>
          <div class="bt4-include"><i class="fas fa-user-tie"></i><span><strong>Supir Muslim</strong><small>Supir ramah dan profesional untuk mendampingi perjalanan.</small></span></div>
          <div class="bt4-include"><i class="fas fa-gas-pump"></i><span><strong>BBM dan parkir</strong><small>Biaya operasional kendaraan selama perjalanan sesuai paket.</small></span></div>
          <div class="bt4-include"><i class="fas fa-ship"></i><span><strong>Fast boat Nusa Penida</strong><small>Tiket penyeberangan pulang-pergi Sanur–Nusa Penida.</small></span></div>
          <div class="bt4-include"><i class="fas fa-car"></i><span><strong>Transportasi di Nusa Penida</strong><small>Kendaraan untuk mengunjungi destinasi dalam itinerary pulau.</small></span></div>
          <div class="bt4-include"><i class="fas fa-ticket-alt"></i><span><strong>Tiket masuk wisata</strong><small>Tiket destinasi yang tercantum dalam rincian penawaran.</small></span></div>
          <div class="bt4-include"><i class="fas fa-plane-arrival"></i><span><strong>Transfer bandara</strong><small>Penjemputan kedatangan dan pengantaran saat kepulangan.</small></span></div>
          <div class="bt4-include"><i class="fas fa-utensils"></i><span><strong>Makan sesuai paket</strong><small>Rincian makan siang dan makan malam Jimbaran dikonfirmasi dalam penawaran.</small></span></div>
        </div>
        <div class="bt4-excludes"><h3>Belum termasuk, kecuali tercantum dalam penawaran</h3><div><span>Pengeluaran pribadi</span><span>Aktivitas di luar itinerary</span><span>Tambahan layanan di luar kesepakatan</span><span>Tiket pesawat</span></div></div>
      </section>
      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Akomodasi</p><h2>Pilihan menginap sesuai kebutuhan</h2><p>Perjalanan dapat dibicarakan dengan pilihan penginapan atau tanpa penginapan.</p></div>
        <div class="bt4-stay-grid">
          <div class="bt4-stay"><img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85" alt="Hotel dan kolam renang di Bali" loading="lazy"><strong>Paket dengan hotel</strong></div>
          <div class="bt4-stay"><img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=85" alt="Akomodasi tropis di Bali" loading="lazy"><strong>Paket tanpa hotel</strong></div>
        </div>
      </section>
      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Fasilitas perjalanan</p><h2>Perjalanan dirancang lebih praktis</h2><p>Layanan perjalanan disusun untuk membantu Anda menikmati setiap destinasi dengan lebih nyaman.</p></div>
        <div class="bt4-includes">
          <div class="bt4-include"><i class="fas fa-car"></i><span><strong>Transportasi pribadi</strong><small>Kendaraan pribadi ber-AC untuk perjalanan sesuai itinerary di Bali.</small></span></div>
          <div class="bt4-include"><i class="fas fa-user-tie"></i><span><strong>Supir Muslim profesional</strong><small>Supir Muslim profesional yang mendampingi perjalanan Anda.</small></span></div>
          <div class="bt4-include"><i class="fas fa-gas-pump"></i><span><strong>BBM dan parkir</strong><small>BBM dan biaya parkir selama rute paket.</small></span></div>
          <div class="bt4-include"><i class="fas fa-ship"></i><span><strong>Penyeberangan Nusa Penida</strong><small>Fast boat pulang-pergi Sanur–Nusa Penida dan kendaraan wisata di pulau.</small></span></div>
          <div class="bt4-include"><i class="fas fa-ticket-alt"></i><span><strong>Tiket destinasi</strong><small>Tiket masuk destinasi sesuai daftar kunjungan dalam penawaran.</small></span></div>
          <div class="bt4-include"><i class="fas fa-hotel"></i><span><strong>Pilihan akomodasi</strong><small>Paket tersedia dengan atau tanpa hotel.</small></span></div>
          <div class="bt4-include"><i class="fas fa-plane-arrival"></i><span><strong>Transfer bandara</strong><small>Transfer kedatangan dan keberangkatan Bandara Ngurah Rai.</small></span></div>
          <div class="bt4-include"><i class="fas fa-utensils"></i><span><strong>Pengaturan makan</strong><small>Makan siang selama tur dan makan malam Jimbaran sesuai rincian paket.</small></span></div>
        </div>
        <div class="bt4-note">Pilihan hotel mencakup 3 malam menginap dan sarapan. Paket tanpa hotel tersedia bagi Anda yang sudah memiliki akomodasi sendiri. Rincian jenis kendaraan, tiket atraksi, jumlah makan, dan biaya akan dicantumkan dalam penawaran sesuai tanggal serta jumlah peserta. Jadwal Nusa Penida mengikuti ketersediaan kapal dan kondisi laut.</div>
      </section>
      <section class="bt4-section bt4-wrap"><div class="bt4-section-head"><p class="bt4-kicker">Informasi perjalanan</p><h2>Pertanyaan yang sering diajukan</h2></div>
        <div class="bt4-faq">
          <details><summary>Apakah paket ini sudah termasuk hotel?</summary><p>Pilih paket dengan akomodasi 3 malam dan sarapan, atau paket tanpa hotel jika Anda sudah memiliki tempat menginap sendiri. Jenis dan lokasi hotel dibahas sebelum pemesanan.</p></details>
          <details><summary>Apakah perjalanan menggunakan kendaraan pribadi?</summary><p>Konsep perjalanan menggunakan transportasi pribadi di Bali. Jenis kendaraan disesuaikan dengan jumlah peserta dan kebutuhan bagasi.</p></details>
          <details><summary>Apakah itinerary bisa disesuaikan?</summary><p>Rute dan urutan kunjungan dapat dibahas berdasarkan waktu kedatangan, jadwal kapal, kondisi cuaca, dan kebutuhan perjalanan.</p></details>
          <details><summary>Apakah harga sudah termasuk tiket dan makan?</summary><p>Penawaran merinci tiket masuk destinasi, fast boat Nusa Penida, makan siang, makan malam Jimbaran, serta layanan yang termasuk sesuai tanggal dan jumlah peserta.</p></details>
        </div>
      </section>
      <section class="bt4-wrap"><div class="bt4-cta"><div><h2>Rencanakan liburan Anda di Bali</h2><a class="bt4-primary" href="${wa}"><i class="fab fa-whatsapp"></i> Tanya paket melalui WhatsApp</a></div></div></section>
    </div>`;
}
