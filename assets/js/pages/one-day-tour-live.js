(() => {
 'use strict';
 const API='https://bali-trans-api-production.up.railway.app/api/v1/catalog/products?commercial_group=day_tour&limit=100';
 const cards=[...document.querySelectorAll('.tc-card')];
 const bedugul=cards.find(node=>node.querySelector('a[href="./bedugul-tour.html"]'));
 const count=document.getElementById('tc-result-count');
 const updateCount=()=>{if(count)count.textContent=document.querySelectorAll('.tc-card:not([hidden])').length+' pilihan'};
 const money=value=>'Rp'+new Intl.NumberFormat('id-ID',{maximumFractionDigits:0}).format(Number(value||0));
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 if(bedugul){bedugul.hidden=true}
 fetch(API,{headers:{Accept:'application/json'},cache:'no-store'})
  .then(response=>response.ok?response.json():Promise.reject(new Error('Katalog tidak tersedia')))
  .then(data=>{
   const products=Array.isArray(data.items)?data.items:[];
   const used=new Set();
   products.forEach(product=>{
    if(!product.slug||used.has(product.slug))return;used.add(product.slug);
    const content=product.content&&typeof product.content==='object'?product.content:{};
    const isBedugul=product.slug==='bedugul-tour-bali';
    let card=isBedugul?bedugul:null;
    if(!card){
     card=bedugul?.cloneNode(true)||cards[0]?.cloneNode(true);
     if(!card)return;
     card.hidden=false;
     const group=['normal','long','combination','island'].includes(content.catalog_group)?content.catalog_group:'normal';
     const groupGrid=document.querySelector('.tc-trip-group[data-group="'+group+'"] .tc-grid')||document.querySelector('.tc-trip-group[data-group="normal"] .tc-grid');
     if(!groupGrid)return;
     groupGrid.appendChild(card);
    }
    card.hidden=false;card.dataset.cmsStatus='published';card.dataset.packageSlug=product.slug;
    card.dataset.region=['north','central','south','east','island'].includes(content.region_slug)?content.region_slug:'central';
    const group=['normal','long','combination','island'].includes(content.catalog_group)?content.catalog_group:'normal';
    card.dataset.type=group;
    const detailURL=isBedugul?'./bedugul-tour.html':'./paket-tour-detail.html?slug='+encodeURIComponent(product.slug);
    card.querySelectorAll('a').forEach(a=>{a.href=detailURL;a.setAttribute('aria-label','Lihat '+product.name)});
    const title=card.querySelector('h3'),summary=card.querySelector('.tc-card-body p'),location=card.querySelector('.tc-location'),image=card.querySelector('.tc-photo img');
    if(title)title.textContent=product.name||'Paket Tour Bali';
    if(summary)summary.textContent=product.summary||'Paket perjalanan Bali bersama Bali Trans.';
    if(location)location.textContent=content.location_label||'Bali';
    if(image){if(content.image_url){image.src=content.image_url;image.alt=content.image_alt||product.name||'Paket tour Bali';image.hidden=false}else{image.removeAttribute('src');image.hidden=true}}
    const tag=card.querySelector('.tc-tag');if(tag)tag.textContent=content.region_label||'Bali';
    const caption=card.querySelector('.tc-photo-caption');if(caption)caption.textContent=group==='long'?'Long Trip':group==='combination'?'Combination Trip':group==='island'?'Trip Antar Pulau':'Normal Trip';
    const link=card.querySelector('.tc-link');if(link)link.textContent='Lihat detail →';
    const rate=(product.rates||[]).find(x=>x.rate_unit==='per_vehicle')||(product.rates||[])[0];
    let price=card.querySelector('.tc-card-price');if(price)price.remove();
    if(rate){price=document.createElement('div');price.className='tc-card-price';const amount=Number(rate.amount),compare=Number(rate.compare_at_amount||0);price.innerHTML=(compare>amount?'<del>'+money(compare)+'</del> ':'')+'<strong>'+money(amount)+'</strong><small> / '+esc(rate.label||'paket')+'</small>';card.querySelector('.tc-card-body')?.appendChild(price)}
   });
   updateCount();
   document.dispatchEvent(new Event('bali:catalog-updated'));
  })
  .catch(error=>{if(bedugul)bedugul.hidden=false;updateCount();console.warn('Published One Day Tour catalogue is temporarily unavailable.',error)});
})();
