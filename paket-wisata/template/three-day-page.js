/* Adapter halaman 3D2N: menggunakan renderer dan komponen visual template bersama. */
function renderThreeDayPackageView(){
 const previous=window.BALI_TOUR_PACKAGE_DATA;
 window.BALI_TOUR_PACKAGE_DATA=window.BALI_TOUR_PACKAGE_3D_DATA;
 let markup=renderFourDayPackageView();
 window.BALI_TOUR_PACKAGE_DATA=previous;
 markup=markup.replace('https://commons.wikimedia.org/wiki/Special:FilePath/Kelingking_Beach,_Nusa_Penida.jpg?width=2000','https://commons.wikimedia.org/wiki/Special:FilePath/Cliff_at_Uluwatu_temple,_Bali.jpg?width=2000');
 markup=markup.replace('Paket Wisata Bali<br>4 Hari 3 Malam','Paket Wisata Bali<br>3 Hari 2 Malam')
 .replace('Jelajahi Bali Selatan, Ubud, Kintamani, hingga pesona Nusa Penida dalam satu perjalanan yang tertata.','Nikmati Uluwatu, budaya Bali, panorama Kintamani, dan senja Tanah Lot dalam tiga hari perjalanan.')
 .replace('4 hari perjalanan','3 hari perjalanan').replace('3 malam menginap','2 malam menginap').replace('12 destinasi pilihan','8 destinasi pilihan')
 .replace('Empat hari untuk mengenal lebih banyak sisi Bali','Tiga hari menikmati ikon budaya dan alam Bali')
 .replace(/Paket wisata Bali 4 hari 3 malam ini dirancang[\s\S]*?<\/p>/,'Paket wisata Bali 3 hari 2 malam memadukan pesona pesisir, seni tradisi, panorama pegunungan, dan pura bersejarah. Jelajahi Uluwatu dan Tari Kecak, Tari Barong, Tirta Empul, Kintamani, Tegallalang, hingga Tanah Lot. Perjalanan menggunakan kendaraan pribadi dengan supir Muslim, penjemputan bandara, serta pilihan akomodasi sesuai kebutuhan.</p>')
 .replace('<strong>4 hari 3 malam</strong>','<strong>3 hari 2 malam</strong>').replace('<strong>12 tempat pilihan</strong>','<strong>8 tempat pilihan</strong>').replace('<strong>Bali & Nusa Penida</strong>','<strong>Bali Selatan, Tengah & Utara</strong>')
 .replace(/<a href="#bt4-day-4" data-day="4">Hari 4<\/a>/,'');
 const start=markup.indexOf('<section class="bt4p-section bt-wrap" id="harga">');
 const end=markup.indexOf('<section class="bt4p-section bt-wrap" id="termasuk">',start);
 const price='<section class="bt4p-section bt-wrap" id="harga"><div class="bt4p-section-head"><div><p class="bt4p-kicker">Rancang perjalanan Anda</p><h2>Minta penawaran harga paket</h2><p>Harga disesuaikan dengan tanggal, jumlah peserta, pilihan hotel, dan kendaraan.</p></div></div><div class="bt4p-booking-panel bt4p-pricing-card"><div class="bt4p-booking-intro"><span><i class="fas fa-tags"></i> PENAWARAN PAKET</span><h3>Konsultasikan perjalanan 3 hari 2 malam</h3><p>Tim Bali Trans akan membantu menyiapkan penawaran berdasarkan kebutuhan perjalanan Anda.</p></div><a class="bt4p-primary" href="https://wa.me/628218187917?text=Halo%20Bali%20Trans%2C%20saya%20ingin%20meminta%20penawaran%20Paket%20Wisata%20Bali%203%20Hari%202%20Malam."><i class="fab fa-whatsapp"></i> Minta penawaran harga</a><p class="bt4p-price-disclaimer">Harga akhir dikonfirmasi berdasarkan tanggal perjalanan, jumlah peserta, dan ketersediaan layanan.</p></div></section>';
 if(start>=0&&end>start) markup=markup.slice(0,start)+price+markup.slice(end);
 const incStart=markup.indexOf('<div class="bt4p-includes">');
 const incEnd=markup.indexOf('<p class="bt4p-note">',incStart);
 const includes='<div class="bt4p-includes"><div class="bt4p-include"><i class="fas fa-car-side"></i><div><strong>Kendaraan pribadi ber-AC</strong><span>Transportasi privat untuk rangkaian perjalanan sesuai itinerari.</span></div></div><div class="bt4p-include"><i class="fas fa-user-tie"></i><div><strong>Supir Muslim</strong><span>Pendamping perjalanan yang ramah selama tur di Bali.</span></div></div><div class="bt4p-include"><i class="fas fa-gas-pump"></i><div><strong>BBM dan parkir</strong><span>Biaya operasional kendaraan sesuai rute perjalanan.</span></div></div><div class="bt4p-include"><i class="fas fa-ticket-alt"></i><div><strong>Tiket destinasi</strong><span>Tiket masuk objek wisata dalam itinerari.</span></div></div><div class="bt4p-include"><i class="fas fa-utensils"></i><div><strong>Makan siang dan malam</strong><span>1 kali makan siang dan 1 kali makan malam seafood Jimbaran.</span></div></div><div class="bt4p-include"><i class="fas fa-hotel"></i><div><strong>Pilihan akomodasi</strong><span>2 malam menginap dan sarapan untuk paket dengan hotel.</span></div></div><div class="bt4p-include"><i class="fas fa-plane-arrival"></i><div><strong>Transfer bandara</strong><span>Penjemputan saat kedatangan dan pengantaran kepulangan.</span></div></div></div>';
 if(incStart>=0&&incEnd>incStart) markup=markup.slice(0,incStart)+includes+markup.slice(incEnd);
 markup=markup.replace(/<p class="bt4p-note">[\s\S]*?<\/p>/,'<p class="bt4p-note">Tiket pesawat, pengeluaran pribadi, aktivitas tambahan, serta makan di luar yang disebutkan dalam penawaran tidak termasuk.</p>');
 markup=markup.replace(/Paket Wisata Bali 4 Hari 3 Malam/g,'Paket Wisata Bali 3 Hari 2 Malam').replace(/4 hari 3 malam/g,'3 hari 2 malam');
 markup=markup.replace('tourName=Paket%20Wisata%20Bali%204%20Hari%203%20Malam','tourName=Paket%20Wisata%20Bali%203%20Hari%202%20Malam');
 return markup;
}