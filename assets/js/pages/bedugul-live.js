(() => {
  'use strict';
  const API = 'https://bali-trans-api-production.up.railway.app/api/v1/catalog/products';
  const SLUG = new URLSearchParams(window.location.search).get('slug') || 'bedugul-tour-bali';
  const CMS_ORIGIN = 'https://bali-trans-api-production.up.railway.app';
  const PREVIEW_MODE = new URLSearchParams(window.location.search).get('cms-preview') === '1';
  const text = (node, value) => { if (node && value != null) node.textContent = String(value); };
  const element = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null) node.textContent = String(value);
    return node;
  };
  const money = (value, currency = 'IDR') => new Intl.NumberFormat('id-ID', {
    style: 'currency', currency, maximumFractionDigits: 0
  }).format(Number(value || 0));
  const rateUnit = unit => ({
    per_vehicle: 'kendaraan', per_person: 'orang', per_day: 'hari',
    per_trip: 'trip', per_package: 'paket'
  }[unit] || unit || 'paket');

  function updateMetadata(pkg) {
    if (pkg.seoTitle) document.title = pkg.seoTitle;
    const canonical=document.querySelector('link[rel="canonical"]');
    if(canonical)canonical.href=window.location.origin+window.location.pathname+(SLUG!=='bedugul-tour-bali'?'?slug='+encodeURIComponent(SLUG):'');
    if (pkg.seoDescription) {
      ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'].forEach(selector => {
        const node = document.querySelector(selector);
        if (node) node.setAttribute('content', pkg.seoDescription);
      });
    }
    if (pkg.seoTitle) {
      ['meta[property="og:title"]','meta[name="twitter:title"]'].forEach(selector => {
        const node = document.querySelector(selector);
        if (node) node.setAttribute('content', pkg.seoTitle);
      });
    }
    if (pkg.imageUrl) {
      ['meta[property="og:image"]','meta[name="twitter:image"]'].forEach(selector => {
        const node = document.querySelector(selector);
        if (node) node.setAttribute('content', pkg.imageUrl);
      });
    }
  }
  function updateDescription(pkg) {
    text(document.querySelector('#bedugul-title'), pkg.name);
    text(document.querySelector('.dolphin-hero-content > p:not(.dolphin-hero-subtitle)'), pkg.summary);
    const subtitle=document.querySelector('.dolphin-hero-subtitle');if(subtitle)subtitle.textContent=pkg.durationLabel||'Paket wisata Bali';
    const description = document.querySelector('.dolphin-description-copy');
    if (description && pkg.description) {
      description.querySelectorAll('p').forEach(node => node.remove());
      String(pkg.description).split(/\n\s*\n/).filter(Boolean).forEach(paragraph => description.append(element('p','',paragraph.trim())));
    }
    const image=document.querySelector('.dolphin-description-media img'),placeholder=document.getElementById('tourImagePlaceholder');
    if(pkg.imageUrl){if(image){image.src=pkg.imageUrl;image.alt=pkg.imageAlt||pkg.name;image.hidden=false}if(placeholder)placeholder.hidden=true}
    else{if(image)image.hidden=true;if(placeholder)placeholder.hidden=false}
  }
  function updatePrices(pkg) {
    const grid = document.querySelector('.bedugul-plan-grid');
    if (!grid || !Array.isArray(pkg.prices) || !pkg.prices.length) return false;
    grid.replaceChildren();
    pkg.prices.forEach((price,index) => {
      const card=element('article','dolphin-package-card'),body=element('div','dolphin-package-card-body');
      const heading=element('div','bedugul-package-heading');
      heading.append(element('span','dolphin-package-tag','PAKET '+String(index+1).padStart(2,'0')));
      heading.append(element('h3','',price.label||'Pilihan paket'));
      heading.append(element('p','','Pilihan layanan '+pkg.name+'.'));
      const priceBox=element('div','bedugul-package-price');
      priceBox.append(element('small','','Harga'));
      if(Number(price.compareAtAmount||0)>Number(price.amount||0))priceBox.append(element('del','',money(price.compareAtAmount,price.currency)));
      priceBox.append(element('strong','',money(price.amount,price.currency)),element('span','','/ '+(price.unit||'paket')));
      const groups=element('div','bedugul-package-inclusions');
      const included=element('div','bedugul-inclusion-group');included.append(element('h4','','Termasuk'));
      const includedList=element('ul','dolphin-inclusion-list');
      (price.included||[]).forEach(item=>includedList.append(element('li','is-included',item)));
      if(!includedList.children.length)includedList.append(element('li','is-included','Rincian dikonfirmasi sebelum pemesanan.'));
      included.append(includedList);
      const excluded=element('div','bedugul-inclusion-group');excluded.append(element('h4','','Tidak termasuk'));
      const excludedList=element('ul','dolphin-inclusion-list');
      (price.excluded||[]).forEach(item=>excludedList.append(element('li','is-excluded',item)));
      if(!excludedList.children.length)excludedList.append(element('li','is-excluded','Biaya di luar rincian paket.'));
      excluded.append(excludedList);groups.append(included,excluded);
      const cta=element('a','dolphin-primary-cta bedugul-package-cta','Tanyakan '+(price.label||'Paket'));
      cta.href='https://wa.me/628218187917?text='+encodeURIComponent('Halo Bali Trans, saya ingin menanyakan '+(price.label||'paket')+' '+pkg.name+'.');
      body.append(heading,priceBox,groups,cta);card.append(body);grid.append(card);
    });
    return true;
  }
  function updateItinerary(pkg) {
    const timeline=document.querySelector('.dolphin-timeline');
    if(!timeline)return;
    if(!pkg.itinerary.length){timeline.hidden=true;return;}
    timeline.hidden=false;
    const note=timeline.querySelector('.dolphin-itinerary-note');
    timeline.querySelectorAll('.dolphin-timeline-item').forEach(node=>node.remove());
    pkg.itinerary.forEach((stop,index)=>{
      const item=element('article','dolphin-timeline-item');
      item.append(element('span','dolphin-timeline-number',index+1),element('div','dolphin-timeline-time',stop.time||(stop.dayNumber?'Hari '+stop.dayNumber:'')));
      const copy=element('div','dolphin-timeline-copy');
      copy.append(element('h3','',(stop.dayTitle?stop.dayTitle+' · ':'')+(stop.title||'Lokasi perjalanan')));
      if(stop.note)copy.append(element('p','',stop.note));
      item.append(copy);timeline.insertBefore(item,note||null);
    });
  }
  function updateFAQs(pkg) {
    const grid=document.querySelector('.dolphin-faq-grid');
    if(!grid||!Array.isArray(pkg.faqs))return;
    grid.replaceChildren();
    pkg.faqs.forEach(faq=>{const details=element('details');details.append(element('summary','',faq.question||'Pertanyaan'),element('p','',faq.answer||''));grid.append(details)});
  }
  function normalizeProduct(product) {
    const content=product.content&&typeof product.content==='object'?product.content:{};
    const pricingOptions=Array.isArray(content.pricing_options)?content.pricing_options:[];
    const itinerary=(product.itinerary_days||[]).flatMap(day=>{
      const stops=day.items||[],multiDay=product.commercial_group==='multi_day_tour';
      if(!stops.length)return [{dayNumber:day.day_number,title:day.title||('Hari '+day.day_number),note:day.description||''}];
      return stops.map((stop,index)=>({
        dayNumber:day.day_number,dayTitle:multiDay&&index===0?day.title:'',time:[String(stop.start_time||'').slice(0,5),String(stop.end_time||'').slice(0,5)].filter(Boolean).join('–'),title:stop.title,note:index===0?[day.description,stop.description].filter(Boolean).join('\n\n'):stop.description
      }));
    });
    const prices=(product.rates||[]).map(rate=>{
      const legacy=pricingOptions.find(option=>option.label===rate.label)||{};
      return {label:rate.label,amount:rate.amount,compareAtAmount:rate.compare_at_amount,currency:rate.currency||'IDR',unit:rateUnit(rate.rate_unit),included:legacy.included||[],excluded:legacy.excluded||[]};
    });
    return {
      name:product.name,summary:product.summary,description:content.description||'',
      imageUrl:content.image_url||'',imageAlt:content.image_alt||product.name,
      durationLabel:content.duration_label||(product.commercial_group==='multi_day_tour'?(Number(content.duration_days||itinerary.length||0)+' Hari'+(content.duration_nights!==undefined&&content.duration_nights!==null?' '+Number(content.duration_nights)+' Malam':'')):'One Day Tour Bali'),
      prices,itinerary,faqs:product.faqs||[],
      seoTitle:product.seo?.meta_title||'',seoDescription:product.seo?.meta_description||''
    };
  }
  function applyProduct(product, preview = false) {
    const grid=document.querySelector('.bedugul-plan-grid');
    const pricingSection=grid?.closest('section');
    const normalized=normalizeProduct(product);
    updateMetadata(normalized);updateDescription(normalized);updateItinerary(normalized);updateFAQs(normalized);
    if(updatePrices(normalized)&&pricingSection)pricingSection.hidden=false;
    document.documentElement.dataset.cmsPackage=preview?'preview':'published';
  }
  async function load() {
    const grid=document.querySelector('.bedugul-plan-grid');
    const pricingSection=grid?.closest('section');
    if(pricingSection)pricingSection.hidden=true;
    try{
      const response=await fetch(API+'/'+encodeURIComponent(SLUG),{headers:{Accept:'application/json'},cache:'no-store'});
      if(!response.ok)return;
      applyProduct(await response.json(),false);
    }catch(error){console.warn('Bali Trans published Bedugul data is temporarily unavailable.',error)}
  }
  if (PREVIEW_MODE) {
    const previewGrid=document.querySelector('.bedugul-plan-grid');
    const previewPricingSection=previewGrid?.closest('section');
    if(previewPricingSection)previewPricingSection.hidden=true;
    const robots=document.querySelector('meta[name="robots"]');
    if(robots)robots.setAttribute('content','noindex,nofollow');
    const banner=element('div','', 'PREVIEW DRAFT · Tampilan pratinjau CMS — belum dipublikasikan');
    banner.setAttribute('role','status');
    banner.style.cssText='position:sticky;top:0;z-index:9999;padding:10px 16px;background:#102d4d;color:#fff;text-align:center;font:600 12px/1.4 Inter,Arial,sans-serif;letter-spacing:.02em';
    document.body.prepend(banner);
    window.addEventListener('message',event=>{
      if(event.origin!==CMS_ORIGIN||event.source!==window.opener||event.data?.type!=='BALI_TRANS_CMS_PREVIEW'||!event.data.product)return;
      applyProduct(event.data.product,true);
    });
    if(window.opener)window.opener.postMessage({type:'BALI_TRANS_PREVIEW_READY'},CMS_ORIGIN);
  } else {
    load();
  }
})();
