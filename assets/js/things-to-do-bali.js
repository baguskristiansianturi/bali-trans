/* Things to Do Bali — activity discovery and destination details */
(function(){
 'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const items=[
 {id:'pantai-kuta',title:'Pantai Kuta',type:'Pantai',area:'Kuta, Badung',summary:'Pantai ikonik dengan garis pasir panjang, suasana pesisir, ombak untuk berselancar, dan pemandangan senja.',slides:3,activities:[['surf-kuta','Berselancar'],['sunset-kuta','Menikmati sunset'],['main-pantai','Bermain di pantai'],['kuliner-kuta','Menikmati kuliner']],info:[['ticket','Tiket masuk','Tarif masuk perlu dikonfirmasi kepada pengelola atau otoritas setempat.'],['users','Tarif pengunjung','Kategori dewasa dan anak-anak ditampilkan jika memang ada perbedaan tarif.'],['clock','Waktu kunjungan','Pilih waktu sesuai aktivitas. Sore hari menjadi salah satu waktu favorit.'],['info','Catatan penting','Perhatikan kondisi ombak, kebersihan pantai, dan arahan petugas.'],['bag','Yang perlu dibawa','Perlindungan matahari, air minum, dan pakaian sesuai aktivitas.']],note:'Informasi tarif mengikuti ketentuan pengelola dan perlu diperiksa kembali sebelum berkunjung.',blogUrl:'https://baguskristiansianturi.github.io/bali-trans/blog/pantai-kuta-bali/',blogTitle:'Mengapa Pantai Kuta Menjadi Pusat Aktivitas Wisata?',blogDescription:'Kenali hubungan Pantai Kuta dengan pusat aktivitas wisata, kawasan sekitar, dan kehidupan masyarakat yang tumbuh di sekitarnya.'},
 {id:'pasar-seni-kuta',title:'Pasar Seni Kuta',type:'Belanja',area:'Kuta, Badung',summary:'Temukan kerajinan, suvenir, pakaian, dan oleh-oleh di kawasan Kuta.',slides:2,activities:[['belanja-suvenir','Berburu suvenir'],['kerajinan-bali','Melihat kerajinan'],['kuliner-kuta','Kuliner sekitar']],info:[['ticket','Tiket masuk','Tidak dikenakan tiket masuk khusus berdasarkan informasi yang tersedia. Periksa ketentuan setempat sebelum berkunjung.'],['clock','Waktu berkunjung','Sesuaikan dengan jam operasional kios dan toko.'],['wallet','Belanja','Harga barang mengikuti penjual dan dapat berbeda antar toko.'],['info','Catatan','Periksa barang dan sepakati harga sebelum membeli.']],note:'Harga barang bukan harga tetap. Tanyakan langsung kepada penjual.',},
 {id:'pura-uluwatu',title:'Pura Uluwatu',type:'Budaya',area:'Pecatu, Badung',summary:'Pura di atas tebing dengan panorama Samudra Hindia dan pengalaman budaya Bali.',slides:3,activities:[['panorama-uluwatu','Menikmati panorama'],['kecak-uluwatu','Menonton Tari Kecak'],['jelajah-pura','Mengenal kawasan pura']],info:[['ticket','Tiket masuk','Tarif tiket perlu dikonfirmasi kepada pengelola sebelum dipublikasikan.'],['users','Kategori tarif','Tarif dewasa dan anak-anak dicantumkan terpisah jika berlaku.'],['clock','Waktu kunjungan','Periksa jam kunjungan dan jadwal pertunjukan.'],['shirt','Pakaian dan aturan','Ikuti ketentuan berpakaian dan aturan memasuki kawasan pura.'],['info','Catatan','Perhatikan batas aman di area tebing.']],note:'Tarif dan jadwal pertunjukan perlu dikonfirmasi kepada pengelola sebelum kunjungan.',},
 {id:'ubud',title:'Ubud',type:'Budaya',area:'Ubud, Gianyar',summary:'Kawasan seni dan budaya dengan galeri, pasar, suasana alam, serta pilihan relaksasi.',slides:3,activities:[['pasar-ubud','Mengunjungi pasar seni'],['galeri-ubud','Menjelajahi galeri'],['spa-bali','Menikmati spa'],['kuliner-ubud','Kuliner di Ubud']],info:[['ticket','Tiket masuk','Bergantung pada tempat atau atraksi spesifik yang dikunjungi.'],['clock','Waktu kunjungan','Luangkan waktu sesuai tempat yang dipilih.'],['map','Jelajahi kawasan','Pilih lokasi spesifik agar informasi akses dan biaya lebih akurat.'],['info','Catatan','Ubud adalah kawasan, bukan satu objek wisata dengan satu tarif.']],note:'Biaya kunjungan ditentukan oleh masing-masing tempat atau aktivitas.',},
 {id:'water-sports',title:'Water Sports Tanjung Benoa',type:'Aktivitas',area:'Tanjung Benoa, Badung',summary:'Kawasan aktivitas air dengan beragam pilihan permainan laut. Pilih aktivitas spesifik untuk melihat produk dan harga.',slides:3,activities:[['banana-boat','Banana Boat'],['snorkeling','Snorkeling'],['diving','Diving']],info:[['ticket','Tiket kawasan','Biaya aktivitas tidak disamakan dengan tiket masuk destinasi.'],['list','Pilih aktivitas','Biaya mengikuti jenis aktivitas dan penyedia layanan yang dipilih.'],['wallet','Sumber harga','Harga mengikuti penawaran penyedia layanan untuk aktivitas yang dipilih.'],['clock','Durasi','Durasi mengikuti jenis aktivitas dan ketentuan penyedia.'],['info','Catatan','Perhatikan persyaratan keselamatan dan instruksi operator.']],note:'Water Sports tidak memiliki satu harga umum. Harga ditampilkan setelah aktivitas dipilih secara spesifik.',},
 {id:'spa-bali',title:'Spa di Bali',type:'Relaksasi',area:'Berbagai kawasan di Bali',summary:'Temukan pengalaman relaksasi dan perawatan tubuh. Pilih tempat atau jenis perawatan untuk informasi yang lebih spesifik.',slides:2,activities:[['spa-tradisional','Spa tradisional'],['pijat-aromaterapi','Pijat aromaterapi'],['perawatan-tubuh','Perawatan tubuh']],info:[['ticket','Biaya kunjungan','Tidak ada tiket masuk umum. Biaya mengikuti tempat dan perawatan yang dipilih.'],['list','Pilih perawatan','Harga mengikuti menu dan produk dari penyedia spa spesifik.'],['clock','Durasi','Durasi berbeda menurut jenis perawatan.'],['info','Catatan','Periksa menu, fasilitas, dan ketersediaan layanan.']],note:'Spa adalah kategori pengalaman. Harga baru relevan setelah tempat dan jenis perawatan ditentukan.',},
 {id:'surf-kuta',title:'Berselancar di Pantai Kuta',type:'Aktivitas',area:'Pantai Kuta, Badung',summary:'Kenali pengalaman berselancar di Pantai Kuta, dari mencoba ombak hingga belajar bersama instruktur.',slides:2,parent:'pantai-kuta',activities:[],info:[['wallet','Biaya belajar','Biaya kelas atau penyewaan papan bergantung pada penyedia layanan.'],['info','Catatan','Perhatikan kondisi ombak dan gunakan instruktur bila masih pemula.']],note:'Harga kelas dan penyewaan papan perlu dikonfirmasi kepada penyedia.'},
 {id:'sunset-kuta',title:'Menikmati Sunset di Kuta',type:'Aktivitas',area:'Pantai Kuta, Badung',summary:'Nikmati perubahan warna langit menjelang senja di tepi Pantai Kuta.',slides:2,parent:'pantai-kuta',activities:[],info:[['clock','Waktu terbaik','Datang sebelum matahari terbenam agar leluasa memilih tempat.'],['info','Catatan','Jaga barang pribadi dan kebersihan pantai.']],note:'Waktu matahari terbenam berubah mengikuti tanggal dan kondisi cuaca.'},
 {id:'main-pantai',title:'Bermain di Pantai Kuta',type:'Aktivitas',area:'Pantai Kuta, Badung',summary:'Menghabiskan waktu di pasir pantai, berjalan di tepi laut, dan menikmati suasana pesisir.',slides:2,parent:'pantai-kuta',activities:[],info:[['bag','Persiapan','Bawa perlindungan matahari, air minum, dan pakaian ganti bila perlu.'],['info','Catatan','Perhatikan ombak dan arahan petugas pantai.']],note:'Perhatikan kondisi laut dan keselamatan selama beraktivitas.'},
 {id:'kuliner-kuta',title:'Kuliner di Kuta',type:'Kuliner',area:'Kuta, Badung',summary:'Jelajahi pilihan makanan lokal, kafe, dan tempat makan di sekitar kawasan Kuta.',slides:2,parent:'pantai-kuta',activities:[],info:[['wallet','Harga makanan','Harga mengikuti menu dan tempat makan yang dipilih.'],['clock','Jam operasional','Setiap tempat makan memiliki jam buka berbeda.']],note:'Belum ada satu daftar harga untuk seluruh kuliner Kuta.'},
 {id:'banana-boat',title:'Banana Boat',type:'Aktivitas',area:'Tanjung Benoa, Badung',summary:'Aktivitas perahu karet yang ditarik perahu bermotor di perairan Tanjung Benoa.',slides:2,parent:'water-sports',activities:[],info:[['wallet','Harga aktivitas','Harga mengikuti penawaran penyedia layanan Banana Boat yang dipilih.'],['info','Keselamatan','Gunakan perlengkapan keselamatan dan ikuti instruksi operator.']],note:'Periksa harga dan fasilitas yang termasuk sebelum melakukan pemesanan.'},
 {id:'snorkeling',title:'Snorkeling',type:'Aktivitas',area:'Tanjung Benoa, Badung',summary:'Melihat kehidupan bawah laut dari permukaan dengan perlengkapan snorkeling.',slides:2,parent:'water-sports',activities:[],info:[['wallet','Harga aktivitas','Harga mengikuti penawaran penyedia layanan snorkeling yang dipilih.'],['info','Keselamatan','Ikuti arahan operator dan pastikan perlengkapan sesuai.']],note:'Periksa harga, lokasi, dan ketersediaan sebelum melakukan pemesanan.'},
 {id:'diving',title:'Diving',type:'Aktivitas',area:'Bali',summary:'Pengalaman menyelam dengan pilihan lokasi, paket, dan persyaratan dari penyedia.',slides:2,parent:'water-sports',activities:[],info:[['wallet','Harga aktivitas','Harga ditentukan berdasarkan lokasi, paket, dan penyedia layanan yang dipilih.'],['list','Pilih paket','Lokasi, durasi, perlengkapan, dan persyaratan perlu dipastikan.']],note:'Harga dan persyaratan perlu dikonfirmasi dari produk yang ditawarkan.'},
 {id:'panorama-uluwatu',title:'Panorama Tebing Uluwatu',type:'Aktivitas',area:'Pecatu, Badung',summary:'Menikmati pemandangan laut lepas dari kawasan tebing Uluwatu.',slides:2,parent:'pura-uluwatu',activities:[],info:[['ticket','Tiket kawasan','Ikuti ketentuan tiket masuk kawasan yang berlaku.'],['info','Catatan','Jaga jarak aman dari tepi tebing.']],note:'Tarif akses mengikuti ketentuan pengelola kawasan.'},
 {id:'kecak-uluwatu',title:'Pertunjukan Tari Kecak',type:'Budaya',area:'Uluwatu, Badung',summary:'Pertunjukan seni tradisional Bali yang dapat dinikmati sesuai jadwal.',slides:2,parent:'pura-uluwatu',activities:[],info:[['ticket','Tiket pertunjukan','Harga dan jadwal perlu dikonfirmasi kepada penyelenggara.'],['clock','Jadwal','Periksa jadwal pada tanggal kunjungan.']],note:'Harga pertunjukan dapat berbeda dari tiket masuk kawasan.'},
 {id:'dolphin-lovina',title:'Melihat Dolphin di Lovina',type:'Aktivitas',area:'Lovina, Buleleng',summary:'Pengalaman mengamati dolphin di perairan Lovina bersama operator setempat.',slides:2,parent:'pantai-lovina',activities:[],info:[['clock','Waktu pengalaman','Jadwal mengikuti kondisi laut dan pengaturan operator setempat.'],['info','Etika pengamatan','Jaga jarak, hindari mengejar atau mengganggu dolphin, dan ikuti arahan operator.']],note:'Ketersediaan, titik keberangkatan, dan biaya perlu dikonfirmasi kepada operator sebelum berangkat.'},
 {id:'snorkeling-amed',title:'Snorkeling di Amed',type:'Aktivitas',area:'Amed, Karangasem',summary:'Jelajahi kehidupan bawah laut Amed dari permukaan dengan perlengkapan snorkeling.',slides:2,parent:'pantai-amed',activities:[],info:[['wallet','Biaya aktivitas','Harga mengikuti lokasi masuk air, perlengkapan, dan penyedia layanan.'],['info','Keselamatan','Perhatikan kondisi laut, gunakan perlengkapan yang sesuai, dan ikuti arahan pemandu.']],note:'Kondisi laut dan akses snorkeling dapat berubah; periksa keadaan setempat sebelum memulai.'}
 ];

 const extraPlaces=[["pantai-seminyak","Pantai Seminyak","Pantai","Seminyak, Badung"],["pantai-double-six","Pantai Double Six","Pantai","Seminyak, Badung"],["pantai-petitenget","Pantai Petitenget","Pantai","Kerobokan, Badung"],["pantai-batu-belig","Pantai Batu Belig","Pantai","Kerobokan, Badung"],["pantai-berawa","Pantai Berawa","Pantai","Canggu, Badung"],["pantai-batu-bolong","Pantai Batu Bolong","Pantai","Canggu, Badung"],["pantai-echo","Echo Beach","Pantai","Canggu, Badung"],["pantai-pererenan","Pantai Pererenan","Pantai","Pererenan, Badung"],["pantai-seseh","Pantai Seseh","Pantai","Munggu, Badung"],["pantai-kedungu","Pantai Kedungu","Pantai","Kedungu, Tabanan"],["pantai-jimbaran","Pantai Jimbaran","Pantai","Jimbaran, Badung"],["pantai-kedonganan","Pantai Kedonganan","Pantai","Kedonganan, Badung"],["pantai-balangan","Pantai Balangan","Pantai","Jimbaran, Badung"],["pantai-dreamland","Pantai Dreamland","Pantai","Pecatu, Badung"],["pantai-padang-padang","Pantai Padang Padang","Pantai","Pecatu, Badung"],["pantai-bingin","Pantai Bingin","Pantai","Pecatu, Badung"],["pantai-green-bowl","Pantai Green Bowl","Pantai","Ungasan, Badung"],["pantai-melasti","Pantai Melasti","Pantai","Ungasan, Badung"],["pantai-pandawa","Pantai Pandawa","Pantai","Kutuh, Badung"],["pantai-gunung-payung","Pantai Gunung Payung","Pantai","Kutuh, Badung"],["pantai-nusa-dua","Pantai Nusa Dua","Pantai","Nusa Dua, Badung"],["pantai-geger","Pantai Geger","Pantai","Nusa Dua, Badung"],["pantai-sanur","Pantai Sanur","Pantai","Sanur, Denpasar"],["pantai-mertasari","Pantai Mertasari","Pantai","Sanur, Denpasar"],["pantai-sindhu","Pantai Sindhu","Pantai","Sanur, Denpasar"],["pantai-amed","Pantai Amed","Pantai","Abang, Karangasem"],["pantai-jemeluk","Teluk Jemeluk","Pantai","Amed, Karangasem"],["pantai-lipah","Pantai Lipah","Pantai","Bunutan, Karangasem"],["pantai-virgin","Virgin Beach","Pantai","Perasi, Karangasem"],["pantai-candidasa","Pantai Candidasa","Pantai","Candidasa, Karangasem"],["pantai-blue-lagoon","Blue Lagoon Padangbai","Pantai","Padangbai, Karangasem"],["pantai-bias-tugel","Pantai Bias Tugel","Pantai","Padangbai, Karangasem"],["pantai-lovina","Pantai Lovina","Pantai","Buleleng"],["pantai-pemuteran","Pantai Pemuteran","Pantai","Gerokgak, Buleleng"],["pantai-medewi","Pantai Medewi","Pantai","Pekutatan, Jembrana"],["pantai-perancak","Pantai Perancak","Pantai","Jembrana"],["tanah-lot","Pura Tanah Lot","Budaya","Beraban, Tabanan"],["ulun-danu-beratan","Pura Ulun Danu Beratan","Budaya","Candikuning, Tabanan"],["besakih","Pura Agung Besakih","Budaya","Rendang, Karangasem"],["tirta-empul","Pura Tirta Empul","Budaya","Tampaksiring, Gianyar"],["lempuyang","Pura Lempuyang Luhur","Budaya","Abang, Karangasem"],["goa-gajah","Goa Gajah","Budaya","Bedulu, Gianyar"],["gunung-kawi","Gunung Kawi Tampaksiring","Budaya","Tampaksiring, Gianyar"],["gunung-kawi-sebatu","Pura Gunung Kawi Sebatu","Budaya","Sebatu, Gianyar"],["taman-ayun","Pura Taman Ayun","Budaya","Mengwi, Badung"],["kehen","Pura Kehen","Budaya","Bangli, Bangli"],["ulun-danu-batur","Pura Ulun Danu Batur","Budaya","Kintamani, Bangli"],["goa-lawah","Pura Goa Lawah","Budaya","Dawan, Klungkung"],["pura-pulaki","Pura Pulaki","Budaya","Gerokgak, Buleleng"],["meduwe-kar","Pura Meduwe Karang","Budaya","Kubutambahan, Buleleng"],["puncak-penulisan","Pura Puncak Penulisan","Budaya","Kintamani, Bangli"],["penglipuran","Desa Wisata Penglipuran","Budaya","Kubu, Bangli"],["trunyan","Desa Trunyan","Budaya","Kintamani, Bangli"],["tenganan","Desa Tenganan Pegringsingan","Budaya","Manggis, Karangasem"],["museum-bali","Museum Bali","Budaya","Denpasar, Denpasar"],["bajra-sandhi","Monumen Bajra Sandhi","Budaya","Renon, Denpasar"],["gwk","Garuda Wisnu Kencana","Budaya","Ungasan, Badung"],["saka-museum","Saka Museum","Budaya","Jimbaran, Badung"],["museum-rudana","Museum Rudana","Budaya","Peliatan, Gianyar"],["puri-lukisan","Museum Puri Lukisan","Budaya","Ubud, Gianyar"],["arma","Museum ARMA","Budaya","Pengosekan, Gianyar"],["blanco","The Blanco Renaissance Museum","Budaya","Campuhan, Gianyar"],["kelingking","Kelingking Beach","Pantai","Nusa Penida, Klungkung"],["broken-beach","Broken Beach","Pantai","Nusa Penida, Klungkung"],["angels-billabong","Angel's Billabong","Pantai","Nusa Penida, Klungkung"],["crystal-bay","Crystal Bay","Pantai","Nusa Penida, Klungkung"],["diamond-beach","Diamond Beach","Pantai","Pejukutan, Nusa Penida"],["atuh-beach","Atuh Beach","Pantai","Pejukutan, Nusa Penida"],["suwehan","Pantai Suwehan","Pantai","Tanglad, Nusa Penida"],["tembeling","Tembeling Natural Pool","Aktivitas","Batu Madeg, Nusa Penida"],["nusa-lembongan","Jelajah Nusa Lembongan","Aktivitas","Nusa Lembongan, Klungkung"],["devils-tear","Devil's Tear","Pantai","Nusa Lembongan, Klungkung"],["dream-beach","Dream Beach Lembongan","Pantai","Nusa Lembongan, Klungkung"],["mangrove-lembongan","Hutan Mangrove Lembongan","Aktivitas","Jungutbatu, Nusa Lembongan"],["yellow-bridge","Yellow Bridge","Aktivitas","Nusa Lembongan, Klungkung"],["blue-lagoon-ceningan","Blue Lagoon Nusa Ceningan","Pantai","Nusa Ceningan, Klungkung"],["tegenungan","Air Terjun Tegenungan","Aktivitas","Kemenuh, Gianyar"],["tukad-cepung","Air Terjun Tukad Cepung","Aktivitas","Tembuku, Bangli"],["sekumpul","Air Terjun Sekumpul","Aktivitas","Sawan, Buleleng"],["gitgit","Air Terjun Gitgit","Aktivitas","Sukasada, Buleleng"],["banyumala","Air Terjun Banyumala","Aktivitas","Wanagiri, Buleleng"],["aling-aling","Air Terjun Aling-Aling","Aktivitas","Sambangan, Buleleng"],["kroya","Air Terjun Kroya","Aktivitas","Sambangan, Buleleng"],["munduk","Air Terjun Munduk","Aktivitas","Munduk, Buleleng"],["nungnung","Air Terjun Nungnung","Aktivitas","Petang, Badung"],["kanto-lampo","Air Terjun Kanto Lampo","Aktivitas","Beng, Gianyar"],["leke-leke","Air Terjun Leke Leke","Aktivitas","Baturiti, Tabanan"],["jembong","Air Terjun Jembong","Aktivitas","Ambengan, Buleleng"],["danau-beratan","Danau Beratan","Aktivitas","Bedugul, Tabanan"],["danau-buyan","Danau Buyan","Aktivitas","Pancasari, Buleleng"],["danau-tamblingan","Danau Tamblingan","Aktivitas","Munduk, Buleleng"],["danau-batur","Danau Batur","Aktivitas","Kintamani, Bangli"],["gunung-batur","Pendakian Gunung Batur","Aktivitas","Kintamani, Bangli"],["gunung-agung","Pendakian Gunung Agung","Aktivitas","Karangasem"],["jatiluwih","Sawah Terasering Jatiluwih","Aktivitas","Penebel, Tabanan"],["tegallalang","Tegallalang Rice Terrace","Aktivitas","Tegallalang, Gianyar"],["sangeh","Hutan Pala Sangeh","Aktivitas","Sangeh, Badung"],["monkey-forest","Sacred Monkey Forest Sanctuary","Aktivitas","Ubud, Gianyar"],["kebun-raya","Kebun Raya Bali","Aktivitas","Candikuning, Tabanan"],["bali-barat","Taman Nasional Bali Barat","Aktivitas","Gerokgak, Buleleng"]].map(([id,title,type,area])=>({id,title,type,area,summary:({Pantai:'Nikmati karakter pesisir, panorama laut, dan suasana kawasan sekitarnya.',Budaya:'Kenali warisan budaya, arsitektur, sejarah, dan tradisi Bali.',Aktivitas:'Temukan pengalaman alam dan kegiatan yang dapat dilakukan di kawasan ini.',Belanja:'Jelajahi kerajinan, produk lokal, dan pilihan oleh-oleh Bali.',Kuliner:'Kenali cita rasa dan pengalaman kuliner khas Bali.',Relaksasi:'Temukan pilihan untuk beristirahat dan menikmati suasana Bali.'})[type],slides:1,activities:[],info:[['info','Informasi kunjungan','Periksa ketentuan akses, kondisi lokasi, dan informasi terbaru sebelum berkunjung.'],['clock','Waktu kunjungan','Waktu terbaik dapat berubah menurut cuaca, musim, dan aktivitas.']],note:'Informasi akses, jam kunjungan, dan biaya perlu dikonfirmasi kepada pengelola atau penyedia sebelum perjalanan.'}));
 items.push(...extraPlaces);
 const destinationActivityLinks={'pantai-lovina':[['dolphin-lovina','Melihat dolphin']],'pantai-amed':[['snorkeling-amed','Snorkeling']]};
 items.forEach(p=>{if(destinationActivityLinks[p.id])p.activities=destinationActivityLinks[p.id];});

 const experienceCatalog=[{"title":"Belajar surfing","group":"Adventure & Outdoor","parent":"pantai-kuta"},{"title":"ATV riding","group":"Adventure & Outdoor","parent":"gunung-batur"},{"title":"Rafting menyusuri sungai","group":"Adventure & Outdoor","parent":"ubud"},{"title":"Trekking di alam terbuka","group":"Adventure & Outdoor","parent":"water-sports"},{"title":"Mendaki gunung","group":"Adventure & Outdoor","parent":"gunung-batur"},{"title":"Bersepeda menyusuri pedesaan","group":"Adventure & Outdoor","parent":"ubud"},{"title":"Paragliding","group":"Adventure & Outdoor","parent":"pantai-nusa-dua"},{"title":"Menjelajahi alam dengan jeep","group":"Adventure & Outdoor","parent":"ubud"},{"title":"Camping di alam terbuka","group":"Adventure & Outdoor","parent":"gunung-batur"},{"title":"Menikmati sunrise dari jalur pendakian","group":"Adventure & Outdoor","parent":"gunung-batur"},{"title":"Snorkeling","group":"Water Activities","parent":"pantai-amed"},{"title":"Scuba diving","group":"Water Activities","parent":"pantai-amed"},{"title":"Freediving","group":"Water Activities","parent":"pantai-amed"},{"title":"Berenang di laut","group":"Water Activities","parent":"pantai-kuta"},{"title":"Stand-up paddleboarding","group":"Water Activities","parent":"pantai-nusa-dua"},{"title":"Kayaking","group":"Water Activities","parent":"pantai-nusa-dua"},{"title":"Banana boat","group":"Water Activities","parent":"water-sports"},{"title":"Jet ski","group":"Water Activities","parent":"water-sports"},{"title":"Parasailing","group":"Water Activities","parent":"pantai-nusa-dua"},{"title":"Glass-bottom boat","group":"Water Activities","parent":"water-sports"},{"title":"Mengamati dolphin di laut","group":"Ocean & Marine Experiences","parent":"pantai-lovina"},{"title":"Mengikuti perjalanan melihat penyu","group":"Ocean & Marine Experiences","parent":"pantai-lovina"},{"title":"Memancing di laut","group":"Ocean & Marine Experiences","parent":"pantai-nusa-dua"},{"title":"Menikmati sunset cruise","group":"Ocean & Marine Experiences","parent":"pantai-kuta"},{"title":"Berlayar dengan perahu tradisional","group":"Ocean & Marine Experiences","parent":"pantai-nusa-dua"},{"title":"Menjelajahi pulau dengan boat trip","group":"Ocean & Marine Experiences","parent":"nusa-lembongan"},{"title":"Menikmati makan malam di kapal","group":"Ocean & Marine Experiences","parent":"pantai-nusa-dua"},{"title":"Mengamati kehidupan laut","group":"Ocean & Marine Experiences","parent":"pantai-amed"},{"title":"Menjelajahi terumbu karang","group":"Ocean & Marine Experiences","parent":"pantai-amed"},{"title":"Menikmati suasana pantai saat senja","group":"Ocean & Marine Experiences","parent":"pantai-kuta"},{"title":"Menonton pertunjukan Tari Kecak","group":"Culture & Local Experiences","parent":"pura-uluwatu"},{"title":"Menyaksikan tari tradisional Bali","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Belajar membuat canang sari","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Mengikuti kelas gamelan Bali","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Belajar tari Bali","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Mengikuti workshop kerajinan perak","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Belajar membuat batik","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Mengikuti kelas melukis tradisional","group":"Culture & Local Experiences","parent":"ubud"},{"title":"Mengenal upacara adat dengan tertib","group":"Culture & Local Experiences","parent":"pura-uluwatu"},{"title":"Mengikuti pengalaman budaya bersama warga lokal","group":"Culture & Local Experiences","parent":"penglipuran"},{"title":"Mengikuti kelas memasak makanan Bali","group":"Food & Culinary","parent":"ubud"},{"title":"Mencicipi kuliner khas Bali","group":"Food & Culinary","parent":"pasar-seni-kuta"},{"title":"Mengikuti food tour","group":"Food & Culinary","parent":"ubud"},{"title":"Menikmati makan malam romantis","group":"Food & Culinary","parent":"pantai-jimbaran"},{"title":"Makan di tepi pantai","group":"Food & Culinary","parent":"pantai-jimbaran"},{"title":"Menjelajahi pasar tradisional","group":"Food & Culinary","parent":"pasar-seni-kuta"},{"title":"Mencicipi kopi Bali","group":"Food & Culinary","parent":"ubud"},{"title":"Mengikuti pengalaman meracik kopi","group":"Food & Culinary","parent":"ubud"},{"title":"Menjelajahi kuliner malam","group":"Food & Culinary","parent":"pasar-seni-kuta"},{"title":"Menikmati pengalaman makan bersama keluarga lokal","group":"Food & Culinary","parent":"ubud"},{"title":"Menikmati pijat tradisional Bali","group":"Wellness & Relaxation","parent":"spa-bali"},{"title":"Mengikuti sesi yoga","group":"Wellness & Relaxation","parent":"ubud"},{"title":"Meditasi di alam terbuka","group":"Wellness & Relaxation","parent":"ubud"},{"title":"Mengikuti sound healing","group":"Wellness & Relaxation","parent":"ubud"},{"title":"Menikmati spa treatment","group":"Wellness & Relaxation","parent":"spa-bali"},{"title":"Mengikuti kelas breathwork","group":"Wellness & Relaxation","parent":"ubud"},{"title":"Menikmati flower bath","group":"Wellness & Relaxation","parent":"spa-bali"},{"title":"Mengikuti wellness retreat","group":"Wellness & Relaxation","parent":"ubud"},{"title":"Menikmati terapi relaksasi","group":"Wellness & Relaxation","parent":"spa-bali"},{"title":"Mengikuti yoga saat sunrise","group":"Wellness & Relaxation","parent":"ubud"},{"title":"Menikmati sunrise di alam terbuka","group":"Nature & Scenic Experiences","parent":"gunung-batur"},{"title":"Menikmati sunset di tepi laut","group":"Nature & Scenic Experiences","parent":"pantai-kuta"},{"title":"Berburu foto lanskap alam","group":"Nature & Scenic Experiences","parent":"ubud"},{"title":"Menjelajahi air terjun","group":"Nature & Scenic Experiences","parent":"tegenungan"},{"title":"Menikmati pemandangan persawahan","group":"Nature & Scenic Experiences","parent":"jatiluwih"},{"title":"Mengikuti perjalanan mengamati kunang-kunang","group":"Nature & Scenic Experiences","parent":"ubud"},{"title":"Mengamati burung di alam","group":"Nature & Scenic Experiences","parent":"bali-barat"},{"title":"Menjelajahi taman tropis","group":"Nature & Scenic Experiences","parent":"kebun-raya"},{"title":"Menikmati piknik di alam terbuka","group":"Nature & Scenic Experiences","parent":"gunung-batur"},{"title":"Mengikuti perjalanan fotografi alam","group":"Nature & Scenic Experiences","parent":"ubud"},{"title":"Mengunjungi taman bermain air","group":"Family & Fun Activities","parent":"kebun-raya"},{"title":"Menikmati wahana permainan keluarga","group":"Family & Fun Activities","parent":"water-sports"},{"title":"Mengunjungi pusat konservasi satwa yang bertanggung jawab","group":"Family & Fun Activities","parent":"bali-barat"},{"title":"Mengikuti kelas kerajinan untuk anak","group":"Family & Fun Activities","parent":"ubud"},{"title":"Menikmati pengalaman berkuda","group":"Family & Fun Activities","parent":"ubud"},{"title":"Bermain mini golf","group":"Family & Fun Activities","parent":"ubud"},{"title":"Mengikuti aktivitas paintball","group":"Family & Fun Activities","parent":"ubud"},{"title":"Berkemah bersama keluarga","group":"Family & Fun Activities","parent":"gunung-batur"},{"title":"Mengikuti kelas memasak keluarga","group":"Family & Fun Activities","parent":"ubud"},{"title":"Menjelajahi kebun binatang","group":"Family & Fun Activities","parent":"kebun-raya"},{"title":"Mengikuti sesi fotografi pasangan","group":"Unique & Special Experiences","parent":"pantai-kuta"},{"title":"Menikmati makan malam di tengah alam","group":"Unique & Special Experiences","parent":"ubud"},{"title":"Mengikuti perjalanan helikopter","group":"Unique & Special Experiences","parent":"gwk"},{"title":"Menikmati pengalaman menginap di alam terbuka","group":"Unique & Special Experiences","parent":"gunung-batur"},{"title":"Mengikuti pengalaman glamping","group":"Unique & Special Experiences","parent":"gunung-batur"},{"title":"Menikmati perjalanan dengan mobil klasik","group":"Unique & Special Experiences","parent":"ubud"},{"title":"Mengikuti sesi fotografi prewedding","group":"Unique & Special Experiences","parent":"pantai-kuta"},{"title":"Menikmati piknik romantis","group":"Unique & Special Experiences","parent":"ubud"},{"title":"Mengikuti perjalanan melihat bintang","group":"Unique & Special Experiences","parent":"gunung-batur"},{"title":"Menikmati private boat trip","group":"Unique & Special Experiences","parent":"pasar-seni-kuta"},{"title":"Berburu kerajinan khas Bali","group":"Shopping & Creative Experiences","parent":"pasar-seni-kuta"},{"title":"Menjelajahi pasar seni","group":"Shopping & Creative Experiences","parent":"pasar-seni-kuta"},{"title":"Mengikuti workshop membuat parfum","group":"Shopping & Creative Experiences","parent":"ubud"},{"title":"Belajar membuat keramik","group":"Shopping & Creative Experiences","parent":"ubud"},{"title":"Mengikuti workshop membuat perhiasan","group":"Shopping & Creative Experiences","parent":"ubud"},{"title":"Berburu produk fashion lokal","group":"Shopping & Creative Experiences","parent":"pasar-seni-kuta"},{"title":"Mengikuti kelas fotografi","group":"Shopping & Creative Experiences","parent":"ubud"},{"title":"Membuat karya seni bersama seniman lokal","group":"Shopping & Creative Experiences","parent":"ubud"},{"title":"Mengikuti workshop merangkai bunga","group":"Shopping & Creative Experiences","parent":"ubud"},{"title":"Menjelajahi toko dan produk kreatif lokal","group":"Shopping & Creative Experiences","parent":"pasar-seni-kuta"}];
 const experienceSummaries={"Adventure & Outdoor":"Nikmati kegiatan aktif di alam Bali, dari petualangan darat hingga pengalaman luar ruang.","Water Activities":"Jelajahi perairan Bali melalui aktivitas air dengan pilihan lokasi dan operator yang sesuai.","Ocean & Marine Experiences":"Rasakan pengalaman laut dan pesisir dengan tetap menghormati satwa serta lingkungan.","Culture & Local Experiences":"Kenali seni, tradisi, dan kehidupan budaya Bali melalui pengalaman langsung.","Food & Culinary":"Jelajahi cita rasa Bali melalui kuliner lokal, kelas memasak, dan pengalaman bersantap.","Wellness & Relaxation":"Luangkan waktu untuk merawat diri, beristirahat, dan menikmati pengalaman wellness.","Nature & Scenic Experiences":"Nikmati lanskap alam Bali melalui perjalanan, pengamatan, dan kegiatan santai.","Family & Fun Activities":"Temukan kegiatan rekreasi yang dapat dinikmati bersama keluarga dengan memperhatikan usia dan keselamatan.","Unique & Special Experiences":"Pilih pengalaman istimewa untuk membuat perjalanan di Bali terasa lebih berkesan.","Shopping & Creative Experiences":"Temukan karya, kerajinan, dan produk lokal sambil mengenal kreativitas Bali."};
 const experienceItems=experienceCatalog.map((x,i)=>{
  const parent=items.find(p=>p.id===x.parent);
  return {id:'experience-'+String(i+1).padStart(3,'0'),title:x.title,type:'Aktivitas',kind:'experience',experienceCategory:x.group,parent:x.parent,area:parent?.area||'Bali',summary:experienceSummaries[x.group],slides:1,activities:[],info:[['info','Tentang pengalaman',experienceSummaries[x.group]],['map','Lokasi terkait','Lokasi ini merupakan kawasan rujukan. Periksa penyedia, titik kegiatan, dan kondisi setempat sebelum berangkat.'],['clock','Waktu dan ketersediaan','Waktu, durasi, persyaratan, serta ketersediaan bergantung pada penyedia dan kondisi di lapangan.']],note:'Informasi penyedia, akses, keselamatan, dan harga perlu dikonfirmasi sebelum aktivitas dipublikasikan sebagai layanan yang tersedia.'};
 });
 items.push(...experienceItems);


 const photoSets={
  'pantai-kuta':[
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Sunset_on_Kuta_Beach%2C_Bali.jpg/960px-Sunset_on_Kuta_Beach%2C_Bali.jpg',alt:'Suasana matahari terbenam di Pantai Kuta, Bali',credit:'Wikimedia Commons · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Sunset_on_Kuta_Beach,_Bali.jpg'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Kuta_Beach_at_sunset.jpg/960px-Kuta_Beach_at_sunset.jpg',alt:'Pantai Kuta saat matahari terbenam',credit:'Photowiki1 · Wikimedia Commons · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Kuta_Beach_at_sunset.jpg'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Bali_-_Sunset_at_Kuta_Beach.JPG/960px-Bali_-_Sunset_at_Kuta_Beach.JPG',alt:'Pemandangan senja di Pantai Kuta, Bali',credit:'Azreey · Wikimedia Commons · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Bali_-_Sunset_at_Kuta_Beach.JPG'}
  ],
  'pasar-seni-kuta':[
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/UbudMarket.jpg/960px-UbudMarket.jpg',alt:'Foto representatif suasana pasar kerajinan Bali, bukan dokumentasi Pasar Seni Kuta',credit:'Wikimedia Commons · CC BY-SA 1.0',source:'https://commons.wikimedia.org/wiki/File:UbudMarket.jpg',representative:true},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Bali_026_-_Ubud_-_hand-made_baskets.jpg/1280px-Bali_026_-_Ubud_-_hand-made_baskets.jpg',alt:'Foto representatif kerajinan anyaman Bali, bukan dokumentasi Pasar Seni Kuta',credit:'mckaysavage · Wikimedia Commons · CC BY 2.0',source:'https://commons.wikimedia.org/wiki/File:Bali_026_-_Ubud_-_hand-made_baskets.jpg',representative:true}
  ],
  'pura-uluwatu':[
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Cliff_at_Uluwatu_temple%2C_Bali.jpg/1280px-Cliff_at_Uluwatu_temple%2C_Bali.jpg',alt:'Tebing dan kawasan Pura Uluwatu di Bali',credit:'Emma THERY · Wikimedia Commons · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Cliff_at_Uluwatu_temple,_Bali.jpg'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Uluwatu_Temple_Cliff%2C_Bali.jpg/960px-Uluwatu_Temple_Cliff%2C_Bali.jpg',alt:'Pemandangan tebing Pura Uluwatu, Bali',credit:'Ken Eckert · Wikimedia Commons · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Uluwatu_Temple_Cliff,_Bali.jpg'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Uluwatu_Temple_Cliff%2C_Bali.jpg/960px-Uluwatu_Temple_Cliff%2C_Bali.jpg',alt:'Panorama tebing Uluwatu di Pecatu, Bali',credit:'Wikimedia Commons · CC BY-SA 4.0',source:'https://commons.wikimedia.org/wiki/File:Tebing_Uluwatu_Bali.jpg'}
  ],
  'ubud':[
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Rice_Terrace_in_Ubud.jpg/960px-Rice_Terrace_in_Ubud.jpg',alt:'Sawah terasering di kawasan Ubud, Bali',credit:'Rudolph A. Furtado · Wikimedia Commons · CC0',source:'https://commons.wikimedia.org/wiki/File:Rice_terraced_fields_in_Ubud.JPG'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Rice_Terrace_in_Ubud.jpg/960px-Rice_Terrace_in_Ubud.jpg',alt:'Hamparan sawah terasering Tegallalang, Ubud, Bali',credit:'Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Rice_terraces,_Ubud,_Bali.jpg'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Rice_Terrace_in_Ubud.jpg/960px-Rice_Terrace_in_Ubud.jpg',alt:'Pemandangan sawah di sekitar Ubud, Bali',credit:'Jos Dielis · Wikimedia Commons · CC BY 2.0',source:'https://commons.wikimedia.org/wiki/File:Ubud_Rice_Fields.jpg'}
  ],
  'water-sports':[
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Tanjung_Benoa.JPG/960px-Tanjung_Benoa.JPG',alt:'Pemandangan pesisir Tanjung Benoa, Bali',credit:'Anton Leddin · Wikimedia Commons · CC BY-SA 3.0',source:'https://commons.wikimedia.org/wiki/File:Tanjung_Benoa.JPG'},
   {src:'https://upload.wikimedia.org/wikipedia/commons/6/68/Tanjung_Benoa.JPG',alt:'Pantai Tanjung Benoa, Bali',credit:'Balitours1 · Wikimedia Commons · CC BY-SA 3.0',source:'https://commons.wikimedia.org/wiki/File:Tanjung.jpg'}
  ],
  'spa-bali':[
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/YHI_Spa_treatment_room_at_Paradisus_by_Meli%C3%A1_Bali.jpg/960px-YHI_Spa_treatment_room_at_Paradisus_by_Meli%C3%A1_Bali.jpg',alt:'Suasana spa di kawasan Ubud, Bali',credit:'Jeong seolah · Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Bali_Ubud_spa.jpg'},
   {src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/YHI_Spa_treatment_room_at_Paradisus_by_Meli%C3%A1_Bali.jpg/960px-YHI_Spa_treatment_room_at_Paradisus_by_Meli%C3%A1_Bali.jpg',alt:'Perawatan pijat tradisional di Bali',credit:'Peter van der Sluijs · Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:Massage_in_Bali_Indonesia.jpg'}
  ]
 };
 function photosFor(p){
  if(photoSets[p.id])return photoSets[p.id];
  if(p.parent){const parent=items.find(x=>x.id===p.parent);if(parent)return photosFor(parent);}
  const key=({Pantai:'pantai-kuta',Budaya:'pura-uluwatu',Belanja:'pasar-seni-kuta',Aktivitas:'water-sports',Relaksasi:'spa-bali',Kuliner:'pasar-seni-kuta'})[p.type]||'pantai-kuta';
  return (photoSets[key]||photoSets['pantai-kuta']).map(photo=>({...photo,alt:'Foto ilustrasi kategori '+p.type+' di Bali',representative:true}));
}
 function imageMarkup(photo,cls){return '<img class="'+cls+'" src="'+photo.src+'" alt="'+esc(photo.alt)+'" loading="lazy" decoding="async">';}

 let savedWishlist=[];try{savedWishlist=JSON.parse(localStorage.getItem('bt-things-wishlist')||'[]');}catch(e){}
 const state={view:'Semua',type:'Semua',activityGroup:'',query:'',stack:[],slide:0,scrollY:0,wishlist:new Set(savedWishlist)};
 const grid=$('#tdResultsGrid'),search=$('#tdSearchInput'),overlay=$('#tdDetailOverlay'),detail=$('#tdDetailContent');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icons={ticket:'ticket',users:'users',clock:'clock',info:'circle-info',bag:'bag-shopping',wallet:'wallet',map:'map-location-dot',shirt:'shirt',list:'list-check'};
 function toast(msg){const el=$('#tdToast');el.textContent=msg;el.classList.add('is-visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('is-visible'),3000);}
 function card(p){
  const photo=photosFor(p)[0],saved=state.wishlist.has(p.id),categoryLabel=p.experienceCategory||((!p.parent&&p.type==='Aktivitas')?'Alam & lanskap':p.type);
  return '<article class="td-card" data-open="'+p.id+'" role="button" tabindex="0" aria-label="Buka '+esc(p.title)+'"><div class="td-card-image">'+imageMarkup(photo,'td-card-photo')+'<span class="td-card-category">'+esc(categoryLabel)+'</span>'+(photo.representative?'<span class="td-photo-note">Ilustrasi</span>':'')+'<button class="td-wishlist-button" type="button" data-wishlist="'+p.id+'" aria-label="'+(saved?'Hapus dari':'Simpan ke')+' Wishlist" aria-pressed="'+saved+'"><i class="fa-'+(saved?'solid':'regular')+' fa-heart"></i></button></div><div class="td-card-body"><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><div class="td-card-location"><i class="fa-solid fa-location-dot"></i><span>'+esc(p.area)+'</span></div></div></article>';
 }
 const activityGroups=[...new Set(experienceItems.map(p=>p.experienceCategory))].map((title,index)=>{
  const rows=experienceItems.filter(p=>p.experienceCategory===title);
  const first=rows[0],photo=photosFor(first)[0];
  const localizedTitles={
   'Adventure & Outdoor':'Petualangan & Alam','Water Activities':'Aktivitas Air',
   'Ocean & Marine Experiences':'Laut & Bahari','Culture & Local Experiences':'Budaya & Tradisi',
   'Food & Culinary':'Kuliner','Wellness & Relaxation':'Spa & Relaksasi',
   'Nature & Scenic Experiences':'Alam & Pemandangan','Family & Fun Activities':'Keluarga & Hiburan',
   'Unique & Special Experiences':'Pengalaman Unik','Shopping & Creative Experiences':'Belanja & Kreativitas'
  };
  const descriptions={
   'Adventure & Outdoor':'Jelajahi alam dan aktivitas penuh tantangan.',
   'Water Activities':'Nikmati serunya berbagai aktivitas air.',
   'Ocean & Marine Experiences':'Temukan pesona laut dan kehidupan bahari.',
   'Culture & Local Experiences':'Kenali seni, tradisi, dan budaya Bali.',
   'Food & Culinary':'Cicipi hidangan lokal dan pengalaman kuliner.',
   'Wellness & Relaxation':'Waktu untuk perawatan tubuh dan relaksasi.',
   'Nature & Scenic Experiences':'Nikmati panorama alam dan suasana Bali.',
   'Family & Fun Activities':'Aktivitas seru untuk semua anggota keluarga.',
   'Unique & Special Experiences':'Coba pengalaman istimewa yang berbeda.',
   'Shopping & Creative Experiences':'Temukan pasar, kerajinan, dan karya lokal.'
  };
   return {id:'experience-group-'+index,title:localizedTitles[title]||title,copy:descriptions[title]||'Temukan pengalaman menarik di Bali.',photo,ids:rows.map(p=>p.id)};
 });
 const activityItems=experienceItems;
 const destinationGroups=[
  {type:'Pantai',title:'Pantai & pesisir',copy:'Pantai, teluk, dan panorama laut.',photo:'pantai-kuta',shape:'td-mosaic-feature'},
  {type:'Budaya',title:'Pura, seni & budaya',copy:'Pura, desa adat, museum, dan warisan Bali.',photo:'pura-uluwatu',shape:'td-mosaic-tall'},
  {type:'Aktivitas',title:'Alam & lanskap',copy:'Air terjun, danau, sawah, hutan, dan pegunungan.',photo:'water-sports',shape:'td-mosaic-horizontal'},
  {type:'Belanja',title:'Pasar & kerajinan',copy:'Pasar seni, suvenir, dan produk lokal.',photo:'pasar-seni-kuta',shape:'td-mosaic-small'}
 ];
 function editorialCard(c,kind,variant){
  const rows=kind==='activity'?c.ids.map(id=>items.find(p=>p.id===id)).filter(Boolean):items.filter(p=>!p.parent&&!['water-sports','spa-bali'].includes(p.id)&&p.type===c.type);
  const photo=photoSets[c.photo]?.[0]||c.photo||photoSets['pantai-kuta'][0];
  const attr=kind==='activity'?'data-activity-group="'+c.id+'"':'data-destination-type="'+c.type+'"';
  const countLabel=kind==='activity'?'pengalaman':'tempat';
  return '<button class="td-editorial-card td-editorial-'+variant+'" type="button" '+attr+'>'+imageMarkup(photo,'td-editorial-photo')+'<span class="td-editorial-shade"></span><span class="td-editorial-copy"><strong>'+esc(c.title)+'</strong><span class="td-editorial-description">'+esc(c.copy||'Temukan pilihan menarik untuk mengisi perjalanan di Bali.')+'</span><small>'+rows.length+' '+countLabel+'</small></span><span class="td-editorial-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-up-right"></i></span></button>';
 }
 function categorySection(title,description,cards,kind){
  const lead=cards.slice(0,1).map(c=>editorialCard(c,kind,'feature')).join('');
  const compact=cards.slice(1,4).map(c=>editorialCard(c,kind,'compact')).join('');
  const rail=cards.slice(4,7).map(c=>editorialCard(c,kind,'rail')).join('');
  const tail=cards.slice(7).map(c=>editorialCard(c,kind,'compact')).join('');
  return '<section class="td-home-category td-home-'+kind+'"><header class="td-home-category-head"><h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></header><div class="td-editorial-feature-row">'+lead+'</div>'+(compact?'<div class="td-editorial-grid">'+compact+'</div>':'')+(rail?'<div class="td-editorial-rail" aria-label="Kategori lainnya">'+rail+'</div>':'')+(tail?'<div class="td-editorial-grid td-editorial-tail">'+tail+'</div>':'')+'</section>';
 }
 function homeFeedSection(title,description,rows,kind){
  const cards=rows.map(p=>card(p).replace('class="td-card"','class="td-card td-home-feed-card"')).join('');
  return '<section class="td-home-feed-section"><header class="td-home-feed-head"><div><h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></div><span>'+rows.length+' pilihan</span></header><div class="td-home-carousel" data-carousel="'+kind+'" aria-label="'+esc(title)+'">'+cards+'</div></section>';
 }
 function storyFeature(){
  const story=items.find(p=>p.blogUrl);if(!story)return '';
  const photo=photosFor(story)[0];
  const storyIds=['surf-kuta','sunset-kuta','kecak-uluwatu','banana-boat'];
  const storyCards=storyIds.map(id=>items.find(p=>p.id===id)).filter(Boolean).map(p=>card(p).replace('class="td-card"','class="td-card td-home-feed-card"')).join('');
  return '<section class="td-home-feed-section td-home-story"><header class="td-home-feed-head"><div><h3>Cerita seru & pengalaman</h3><p>Inspirasi, cerita perjalanan, dan hal menarik di balik tempat-tempat Bali.</p></div></header><a class="td-home-story-card" href="'+esc(story.blogUrl)+'">'+imageMarkup(photo,'td-home-story-photo')+'<span class="td-home-story-copy"><small>CERITA & INSPIRASI</small><strong>'+esc(story.blogTitle)+'</strong><span>'+esc(story.blogDescription)+'</span><em>Baca cerita <i class="fa-solid fa-arrow-right"></i></em></span></a><div class="td-home-carousel td-home-story-rail" data-carousel="stories" aria-label="Pengalaman pilihan">'+storyCards+'</div></section>';
 }
 function render(){
  const q=state.query.toLocaleLowerCase('id');
  const heading=$('#tdResultsHeading');
  if(!q&&!state.activityGroup&&state.view==='Semua'){
   heading.querySelector('h2').textContent='Temukan hal menarik di Bali';
   heading.querySelector('p').textContent='Lihat pilihan terbaru, tempat populer, dan cerita pengalaman sebelum menentukan petualanganmu.';
   $('#tdResultCount').textContent='Pilihan terbaru · tempat populer · cerita perjalanan';
   grid.classList.remove('td-category-mosaic');grid.classList.add('td-category-home');
   const latest=experienceItems.slice(-4).reverse();
   const popularIds=['pantai-kuta','ubud','pura-uluwatu','water-sports'];
   const popular=popularIds.map(id=>items.find(p=>p.id===id)).filter(Boolean);
   const destinationCards=['Pantai','Budaya','Aktivitas','Belanja'].map(t=>destinationGroups.find(c=>c.type===t)).filter(Boolean);
   grid.innerHTML=homeFeedSection('Terbaru','Pengalaman dan tempat yang baru ditambahkan untuk masuk daftar jelajahmu.',latest,'latest')+
    homeFeedSection('Populer di Bali','Tempat dan aktivitas pilihan yang layak masuk rencana perjalanan.',popular,'popular')+
    storyFeature()+'<section class="td-home-feed-section td-home-category-directory"><header class="td-home-feed-head"><div><h3>Jelajahi berdasarkan kategori</h3><p>Pilih kelompok besar untuk menemukan jenis pengalaman atau destinasi yang kamu cari.</p></div></header>'+
    categorySection('Aktivitas & pengalaman','Petualangan alam, aktivitas air, budaya, kuliner, dan waktu santai.',activityGroups,'activity')+
    categorySection('Destinasi & tempat','Pantai, kawasan budaya, alam, serta tempat menarik di berbagai wilayah Bali.',destinationCards,'destination')+'</section>';
   return;
  }
  if(!q&&!state.activityGroup&&state.view==='Aktivitas'){
   heading.querySelector('h2').textContent='Aktivitas & pengalaman di Bali';
   heading.querySelector('p').textContent='Pilih jenis pengalaman untuk melihat aktivitas yang termasuk di dalamnya.';
   $('#tdResultCount').textContent=experienceItems.length+' pengalaman dalam '+activityGroups.length+' kategori';
   grid.classList.remove('td-category-mosaic');grid.classList.add('td-category-home');
   grid.innerHTML=categorySection('Aktivitas & pengalaman','',activityGroups,'activity');
   return;
  }
  if(!q&&state.view==='Destinasi'&&state.type==='Semua'){
   heading.querySelector('h2').textContent='Destinasi & tempat di Bali';
   heading.querySelector('p').textContent='Pilih jenis tempat untuk menemukan destinasi yang ingin dikunjungi.';
   $('#tdResultCount').textContent=destinationGroups.length+' kategori destinasi';
   grid.classList.remove('td-category-mosaic');grid.classList.add('td-category-home');
   grid.innerHTML=categorySection('Destinasi & tempat','Pilih suasana perjalanan, dari pantai hingga kawasan budaya dan alam.',destinationGroups,'destination');
   return;
  }
  let rows=[];
  if(q){
   rows=items.filter(p=>[p.title,p.type,p.area,p.summary].join(' ').toLocaleLowerCase('id').includes(q));
  }else if(state.activityGroup){
   const group=activityGroups.find(c=>c.id===state.activityGroup);
   rows=group?group.ids.map(id=>items.find(p=>p.id===id)).filter(Boolean):[];
  }else{
   rows=items.filter(p=>!p.parent&&!['water-sports','spa-bali'].includes(p.id)&&(state.type==='Semua'||p.type===state.type));
  }
  const selectedActivity=activityGroups.find(c=>c.id===state.activityGroup);
  const selectedDestination=destinationGroups.find(c=>c.type===state.type);
  heading.querySelector('h2').textContent=q?'Hasil pencarian':selectedActivity?selectedActivity.title:selectedDestination?selectedDestination.title:'Destinasi Bali';
  heading.querySelector('p').textContent=q?'Aktivitas dan tempat yang sesuai dengan pencarian Anda.':selectedActivity?'Pilihan aktivitas dan pengalaman dalam kategori ini.':'Tempat yang termasuk dalam kategori destinasi ini.';
  $('#tdResultCount').textContent=rows.length+' pilihan';
  grid.classList.remove('td-category-mosaic','td-category-home');
  grid.innerHTML=rows.length?rows.map(card).join(''):'<div class="td-empty"><strong>Belum ada informasi yang cocok.</strong>Coba kategori atau pencarian lain.</div>';
 }
 function activityMarkup(p){return (p.activities||[]).map(([id,title])=>{const child=items.find(x=>x.id===id);return child?'<button class="td-activity-card" type="button" data-open="'+id+'">'+imageMarkup(photosFor(child)[0],'td-activity-photo')+'<strong>'+esc(title)+'</strong><small>Lihat informasi</small></button>':'';}).join('');}
 function renderDetail(){
  const p=items.find(x=>x.id===state.stack[state.stack.length-1]);if(!p)return;
  state.slide=0;
  const info=(p.info||[]).map(([ic,t,body])=>'<article class="td-info-card"><span class="td-info-icon"><i class="fa-solid fa-'+(icons[ic]||'circle-info')+'"></i></span><h3>'+esc(t)+'</h3><p>'+esc(body)+'</p></article>').join('');
  const gallery=photosFor(p);
  const dots=Array.from({length:gallery.length},(_,i)=>'<button type="button" data-slide="'+i+'" aria-label="Tampilan '+(i+1)+'" aria-current="'+(i===0)+'"></button>').join('');
  const isDestination=p.kind!=='experience'&&!p.parent&&!['water-sports','spa-bali'].includes(p.id);
  detail.innerHTML='<div class="td-detail-hero">'+imageMarkup(gallery[0],'td-detail-photo').replace('<img ','<img id="tdHeroImage" ')+'<a class="td-photo-credit" id="tdPhotoCredit" href="'+gallery[0].source+'" target="_blank" rel="noopener">Foto: '+esc(gallery[0].credit)+'</a><div class="td-hero-controls"><div class="td-hero-dots">'+dots+'</div><div class="td-hero-arrows"><button type="button" data-prev aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button><button type="button" data-next aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button></div></div></div>'+
  '<header class="td-detail-intro"><p class="td-detail-kicker">'+(isDestination?'DESTINASI BALI':'AKTIVITAS & PENGALAMAN · BALI')+'</p><h1>'+esc(p.title)+'</h1><p>'+esc(p.summary)+'</p><a class="td-detail-location" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.title+' '+p.area)+'" target="_blank" rel="noopener"><i class="fa-solid fa-location-dot"></i>'+esc(p.area)+' · Lihat lokasi</a></header>'+
  '<section class="td-detail-section"><h2>'+(isDestination?'Tentang destinasi':'Informasi pengalaman')+'</h2><p>'+(isDestination?'Gambaran singkat tempat, informasi kunjungan, dan hal yang perlu diketahui sebelum datang.':'Informasi ringkas untuk membantu Anda mengenal pengalaman ini sebelum mencobanya.')+'</p><div class="td-info-rail">'+info+'</div></section>'+
  ((p.activities&&p.activities.length)?'<section class="td-detail-section"><h2>'+(isDestination?'Aktivitas yang bisa dilakukan di sini':'Pilihan aktivitas dalam kategori ini')+'</h2><p>'+(isDestination?'Pilih aktivitas untuk mengetahui pengalaman yang tersedia di destinasi ini.':'Pilih pengalaman spesifik untuk melihat informasi lebih lanjut.')+'</p><div class="td-activity-grid">'+activityMarkup(p)+'</div></section>':'')+
  '<section class="td-detail-section"><h2>Lokasi</h2><a class="td-related-link" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.title+' '+p.area)+'" target="_blank" rel="noopener"><span><i class="fa-solid fa-map-location-dot"></i> '+esc(p.area)+'<small>Buka lokasi di peta</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></a></section>'+
  '<section class="td-detail-section"><article class="td-detail-note"><h3>Catatan</h3><p>'+esc(p.note||'Informasi akan dilengkapi setelah dikonfirmasi.')+'</p></article></section>'+(p.blogUrl?'<section class="td-detail-section td-blog-recommendation" aria-label="Rekomendasi artikel Blog"><p class="td-detail-kicker">BACA JUGA DI BLOG BALI TRANS</p><a class="td-blog-card" href="'+esc(p.blogUrl)+'"><img src="'+gallery[0].src+'" alt="Ilustrasi artikel '+esc(p.blogTitle)+'" loading="lazy"><span class="td-blog-card-copy"><small>ARTIKEL TERKAIT</small><strong>'+esc(p.blogTitle)+'</strong><span>'+esc(p.blogDescription)+'</span><em>Baca artikel lengkap <i class="fa-solid fa-arrow-right"></i></em></span></a></section>':'');
  overlay.classList.add('is-open');overlay.setAttribute('aria-hidden','false');overlay.scrollTop=0;
  $('#tdDetailBack').innerHTML='<i class="fa-solid fa-arrow-left"></i><span>'+(state.stack.length>1?'Kembali':'Daftar')+'</span>';
 }
 function openDetail(id){if(!items.some(p=>p.id===id))return;try{const recent=JSON.parse(localStorage.getItem('bt-things-recent')||'[]').filter(x=>x!==id);recent.unshift(id);localStorage.setItem('bt-things-recent',JSON.stringify(recent.slice(0,30)));}catch(e){}if(!state.stack.length){state.scrollY=window.scrollY;document.body.style.overflow='hidden';}state.stack.push(id);renderDetail();try{history.pushState({tdDetail:true,id},'','#td-'+id);}catch(e){}}
 function closeDetail(){if(!state.stack.length)return;if(history.state&&history.state.tdDetail){history.back();return;}state.stack.pop();if(state.stack.length){renderDetail();return;}overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.style.overflow='';window.scrollTo(0,state.scrollY);}
 window.addEventListener('popstate',()=>{if(!state.stack.length)return;state.stack.pop();if(state.stack.length){renderDetail();return;}overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.style.overflow='';window.scrollTo(0,state.scrollY);});
 $('#tdDetailBack').addEventListener('click',closeDetail);
 grid.addEventListener('click',e=>{
  const heart=e.target.closest('[data-wishlist]');
  if(heart){
   e.preventDefault();e.stopPropagation();
   const id=heart.dataset.wishlist;
   if(state.wishlist.has(id))state.wishlist.delete(id);else state.wishlist.add(id);
   try{localStorage.setItem('bt-things-wishlist',JSON.stringify([...state.wishlist]));}catch(err){}
   const saved=state.wishlist.has(id);
   heart.setAttribute('aria-pressed',String(saved));
   heart.setAttribute('aria-label',(saved?'Hapus dari':'Simpan ke')+' Wishlist');
   heart.innerHTML='<i class="fa-'+(saved?'solid':'regular')+' fa-heart"></i>';
   toast(saved?'Ditambahkan ke Wishlist.':'Dihapus dari Wishlist.');
   return;
  }
  const open=e.target.closest('[data-open]');
  if(open){e.preventDefault();openDetail(open.dataset.open);return;}
  const activity=e.target.closest('[data-activity-group]');
  if(activity){
   state.view='Aktivitas';state.activityGroup=activity.dataset.activityGroup;state.type='Semua';
   state.query='';search.value='';
   $$('.td-category').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view==='Aktivitas')));
   render();$('#tdResultsHeading').scrollIntoView({behavior:'smooth',block:'start'});return;
  }
  const destination=e.target.closest('[data-destination-type]');
  if(destination){
   state.view='Destinasi';state.type=destination.dataset.destinationType;state.activityGroup='';state.query='';search.value='';
   $$('.td-category').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view==='Destinasi')));
   render();$('#tdResultsHeading').scrollIntoView({behavior:'smooth',block:'start'});
  }
 });
 grid.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-open]')){
   e.preventDefault();openDetail(e.target.dataset.open);
  }
 });
 detail.addEventListener('click',e=>{
  const b=e.target.closest('[data-open]');if(b){openDetail(b.dataset.open);return;}
  let n=null;if(e.target.closest('[data-next]'))n=1;if(e.target.closest('[data-prev]'))n=-1;
  const dot=e.target.closest('[data-slide]');if(dot)n=Number(dot.dataset.slide)-state.slide;
  if(n!==null){const p=items.find(x=>x.id===state.stack[state.stack.length-1]);const gallery=photosFor(p);state.slide=(state.slide+n+gallery.length)%gallery.length;const photo=gallery[state.slide];const hero=$('#tdHeroImage',detail);hero.src=photo.src;hero.alt=photo.alt;$('#tdPhotoCredit',detail).href=photo.source;$('#tdPhotoCredit',detail).textContent='Foto: '+photo.credit;$$('.td-hero-dots button',detail).forEach((x,i)=>x.setAttribute('aria-current',String(i===state.slide)));}
 });
 $('#tdDetailShare').addEventListener('click',async()=>{const p=items.find(x=>x.id===state.stack[state.stack.length-1]);if(!p)return;const url=location.href.split('#')[0]+'#td-'+p.id;if(navigator.share){try{await navigator.share({title:p.title,text:p.summary,url});}catch(e){}}else if(navigator.clipboard){try{await navigator.clipboard.writeText(url);toast('Tautan detail disalin.');}catch(e){toast('Bagikan halaman ini melalui menu browser.');}}else toast('Bagikan halaman ini melalui menu browser.');});
 let searchFrame=0;
 search.addEventListener('input',()=>{state.query=search.value.trim();if(searchFrame)return;searchFrame=requestAnimationFrame(()=>{searchFrame=0;render();});});
 $('#tdSearchForm').addEventListener('submit',e=>{e.preventDefault();state.query=search.value.trim();render();$('#tdResultsHeading').scrollIntoView({behavior:'smooth',block:'start'});});
 $$('.td-category').forEach(b=>b.addEventListener('click',()=>{state.view=b.dataset.view||'Semua';state.type='Semua';state.activityGroup='';state.query='';search.value='';$$('.td-category').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.stack.length)closeDetail();});
 const sticky=$('.td-sticky-search');let frame=false;
 function updateSticky(){if(frame)return;frame=true;requestAnimationFrame(()=>{frame=false;sticky.classList.toggle('is-compact',window.scrollY>180);});}
 window.addEventListener('scroll',updateSticky,{passive:true});window.addEventListener('resize',updateSticky);updateSticky();
 render();
 // Photo-led hero carousel.
 const heroSlides=$('.td-hero-slide'),heroDots=$('.td-hero-pagination span');
 if(heroSlides.length>1&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  let heroIndex=0;
  window.setInterval(()=>{
   if(document.hidden||overlay.classList.contains('is-open'))return;
   heroSlides[heroIndex].classList.remove('is-active');
   heroDots[heroIndex]?.classList.remove('is-active');
   heroIndex=(heroIndex+1)%heroSlides.length;
   heroSlides[heroIndex].classList.add('is-active');
   heroDots[heroIndex]?.classList.add('is-active');
  },5200);
 }
 // Editorial rails advance automatically, while yielding to touch, hover and keyboard use.
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reducedMotion){
  window.setInterval(()=>{
   Array.from(document.querySelectorAll('.td-editorial-rail,.td-home-carousel')).forEach(rail=>{
    if(document.hidden||rail.matches(':hover')||rail.contains(document.activeElement))return;
    if(Date.now()-Number(rail.dataset.userActive||0)<4500)return;
    const card=rail.querySelector('.td-editorial-card,.td-home-feed-card');
    if(!card)return;
    const gap=parseFloat(getComputedStyle(rail).columnGap)||0;
    const step=card.getBoundingClientRect().width+gap;
    const end=rail.scrollWidth-rail.clientWidth;
    if(end<=4)return;
    if(rail.scrollLeft>=end-8)rail.scrollTo({left:0,behavior:'smooth'});
    else rail.scrollBy({left:step,behavior:'smooth'});
   });
  },3600);
 }
 grid.addEventListener('pointerdown',e=>{
  const rail=e.target.closest('.td-editorial-rail,.td-home-carousel');
  if(rail)rail.dataset.userActive=String(Date.now());
 },{passive:true});
 grid.addEventListener('focusin',e=>{
  const rail=e.target.closest('.td-editorial-rail,.td-home-carousel');
  if(rail)rail.dataset.userActive=String(Date.now());
 });
 if(!grid.children.length)console.error('Things to Do: initial render produced no cards.');
})();