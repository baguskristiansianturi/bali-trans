(function () {
  const routes = {
    calya: 'sewa-mobil-calya-bali.html',
    xpander: 'kendaraan-mitsubishi-xpander.html',
    reborn: 'kendaraan-toyota-innova-reborn.html',
    zenix: 'kendaraan-toyota-innova-zenix.html',
    avanza: 'kendaraan-toyota-avanza.html',
    ertiga: 'kendaraan-suzuki-ertiga.html',
    rush: 'kendaraan-toyota-rush.html',
    fortuner: 'kendaraan-toyota-fortuner.html',
    alphard: 'kendaraan-toyota-alphard.html',
    'hiace-commuter': 'kendaraan-toyota-hiace-commuter.html',
    'hiace-premio': 'kendaraan-toyota-hiace-premio.html',
    'lexus-lm-500': 'kendaraan-lexus-lm-500.html',
    denza: 'kendaraan-denza.html',
    'big-bus': 'kendaraan-big-bus-pariwisata.html',
    'medium-bus': 'kendaraan-medium-bus-pariwisata.html'
  };
  const key = (new URLSearchParams(window.location.search).get('vehicle') || 'calya').toLowerCase();
  const target = routes[key] || routes.calya;
  window.location.replace('./' + target + window.location.hash);
})();
