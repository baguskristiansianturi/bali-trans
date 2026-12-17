/* Adapter data paket 5–10 hari ke satu template induk Bali Trans. */
function renderLongStayPackageView(packageId){
  const pkg=(window.BALI_TOUR_LONG_PACKAGES||{})[packageId];
  if(!pkg)return '<section class="bt4p bt-wrap"><h1>Paket wisata belum tersedia</h1><p>Silakan kembali ke katalog paket wisata Bali.</p><a href="./?page=packages">Kembali ke katalog paket wisata</a></section>';
  const places=[];
  (pkg.daysData||[]).forEach(function(day){
    (day.places||[]).forEach(function(place){
      places.push([
        'HARI '+Number(day.n),
        place.name,
        place.description,
        place.imageFile,
        place.href||''
      ]);
    });
  });
  const days=(pkg.daysData||[]).map(function(day){
    return {
      n:day.n,area:day.area,title:day.title,desc:day.desc,
      image:day.image,alt:day.alt,schedule:day.schedule||[],note:day.note||[]
    };
  });
  const includes=(pkg.includes||[]).map(function(item,index){
    if(Array.isArray(item))return item;
    const icons=['fa-car-side','fa-user-tie','fa-gas-pump','fa-ticket-alt','fa-tint','fa-plane-arrival','fa-ship','fa-utensils','fa-hotel'];
    return [item,'Layanan diberikan sesuai susunan perjalanan dan rincian penawaran.',icons[index%icons.length]];
  });
  const data={
    id:pkg.id,title:pkg.title,days:days,places:places,
    hotelRates:{3:pkg.priceWithHotel},baseFare:pkg.priceWithoutHotel,
    waBase:'https://wa.me/628218187917?text=',
    nights:pkg.nights,summary:pkg.summary,intro:pkg.intro||pkg.summary,
    heroImage:(days[0]&&days[0].image)||'',
    regionLabel:pkg.regionLabel||'Bali & Nusa Penida',
    includes:includes,quoteOnly:false
  };
  return renderFourDayPackageView(data);
}