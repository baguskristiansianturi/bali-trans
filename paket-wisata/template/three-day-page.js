/* Adapter 3H2M: konten paket tersendiri, seluruh tampilan dirender oleh template induk. */
function renderThreeDayPackageView(){
  const source=window.BALI_TOUR_PACKAGE_3D_DATA;
  return renderFourDayPackageView(Object.assign({},source,{
    id:'3-hari-2-malam',
    title:'Paket Wisata Bali 3 Hari 2 Malam',
    summary:'Nikmati Uluwatu, Tari Kecak, budaya Bali, panorama Kintamani, Tegallalang, dan senja Tanah Lot dalam tiga hari perjalanan.',
    intro:'Paket wisata Bali 3 hari 2 malam memadukan pesona pesisir, seni tradisi, panorama pegunungan, dan pura bersejarah. Jelajahi Uluwatu dan Tari Kecak, pertunjukan Barong, Tirta Empul, Kintamani, Tegallalang, hingga Tanah Lot. Perjalanan menggunakan kendaraan pribadi dengan supir Muslim, penjemputan bandara, serta pilihan akomodasi sesuai kebutuhan.',
    regionLabel:'Bali Selatan, Tengah & Barat',
    heroImage:source.days[0].image,
    quoteOnly:true,
    includes:[
      ['Kendaraan pribadi ber-AC','Transportasi privat selama rangkaian perjalanan sesuai itinerary.','fa-car-side'],
      ['Supir Muslim','Pendamping perjalanan Bali Trans yang ramah dan profesional.','fa-user-tie'],
      ['BBM dan parkir','Biaya operasional kendaraan selama perjalanan.','fa-gas-pump'],
      ['Tiket destinasi','Tiket masuk objek wisata sesuai itinerary.','fa-ticket-alt'],
      ['Makan siang dan malam','1 kali makan siang dan 1 kali makan malam seafood Jimbaran.','fa-utensils'],
      ['Pilihan akomodasi','2 malam menginap dan sarapan untuk paket dengan hotel.','fa-hotel'],
      ['Transfer bandara','Penjemputan kedatangan dan pengantaran kepulangan.','fa-plane-arrival']
    ]
  }));
}