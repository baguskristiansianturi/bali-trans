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
    text(document.querySelector('#tour-title'), pkg.name);
    text(document.querySelector('.tour-breadcrumb [aria-current="page"]'),pkg.name);
    text(document.querySelector('.bt-hero-content > p'), pkg.summary);
    const description = document.querySelector('.tour-description-copy');
    if (description && pkg.description) {
      description.querySelectorAll('p').forEach(node => node.remove());
      String(pkg.description).split(/\n\s*\n/).filter(Boolean).forEach(paragraph => description.append(element('p','',paragraph.trim())));
    }
    const image=document.querySelector('.tour-description-media img');
    if(pkg.imageUrl){
      try{const heroURL=new URL(pkg.imageUrl,window.location.href);if(heroURL.protocol==='https:'){const heroImage=document.querySelector('.one-day-tour-hero-bg');if(heroImage)heroImage.src=heroURL.href;if(image){image.src=heroURL.href;image.alt=pkg.imageAlt||pkg.name}}}catch{}
    }
  }
  function updatePageSections(product) {
    const content=product.content&&typeof product.content==='object'?product.content:{};
    const hero=document.querySelector('.bt-hero-content');
    const heroEyebrow=hero?.querySelector('.bt-eyebrow');
    const setText=(selector,value)=>{const node=document.querySelector(selector);if(node&&value)node.textContent=value};
    const isBedugul=product.slug==='bedugul-tour-bali'||/\/bedugul-tour(?:-bali)?\.html$/i.test(window.location.pathname);
    const benefitsSection=document.querySelector('.tour-benefits'),placesSection=document.querySelector('.tour-places-section');
    const detailsSection=document.querySelector('.tour-details-grid'),relatedSection=document.querySelector('.tour-related-section'),closingCTA=document.querySelector('.tour-final-cta');
    const faqSection=document.querySelector('.tour-faq-section'),introSection=document.querySelector('.tour-description-section');
    if(!isBedugul){
      if(benefitsSection)benefitsSection.hidden=!(Array.isArray(content.benefits)&&content.benefits.length);
      if(placesSection)placesSection.hidden=!(Array.isArray(content.destinations)&&content.destinations.length);
      if(detailsSection){const panels=detailsSection.querySelectorAll('.tour-info-panel');if(panels[0])panels[0].hidden=!(Array.isArray(content.trip_info)&&content.trip_info.length);if(panels[1])panels[1].hidden=!(content.service_title||content.service_paragraphs?.length);detailsSection.hidden=[...panels].every(panel=>panel.hidden)}
      if(relatedSection)relatedSection.hidden=!(Array.isArray(content.related)&&content.related.length);
      if(closingCTA)closingCTA.hidden=!content.cta_title;
      if(heroEyebrow)heroEyebrow.hidden=!content.hero_eyebrow;
      if(introSection)introSection.hidden=!(content.intro_title||content.description||content.intro_paragraphs?.length);
      if(faqSection)faqSection.hidden=!(Array.isArray(product.faqs)&&product.faqs.length);
      const booking=hero?.querySelector('.one-day-tour-booking-cta');
      if(booking&&!content.hero_booking_url)booking.href='https://wa.me/628218187917?text='+encodeURIComponent('Halo Bali Trans, saya ingin menanyakan '+(product.name||'paket tour')+'.');
      setText('.tour-description-copy .tour-eyebrow',content.intro_eyebrow||('MENGENAL '+String(product.name||'PERJALANAN').toUpperCase()));
      setText('.tour-description-copy h2',content.intro_title||('Mengenal '+(product.name||'perjalanan ini')));
      setText('.tour-places-section .tour-section-heading h2',content.destinations_title||('Destinasi '+(product.name||'perjalanan ini')));
      setText('.tour-itinerary-section .tour-section-heading h2',content.itinerary_title||('Itinerary '+(product.name||'perjalanan ini')));
      setText('.tour-details-grid .tour-info-panel:first-child h2',content.trip_info_title||'Informasi perjalanan');
      setText('.tour-related-section .tour-section-heading h2',content.related_title||'Pilihan perjalanan lainnya');

      setText('#tour-pricing h2',content.pricing_title||('Harga Paket '+(product.name||'Tour')));
      setText('.tour-faq-section h2',content.faq_title||('Pertanyaan seputar '+(product.name||'tour')));
    }

    if(content.hero_eyebrow&&heroEyebrow)heroEyebrow.textContent=content.hero_eyebrow;

    setText('.tour-places-section .tour-eyebrow',content.destinations_eyebrow);
    setText('.tour-places-section .tour-section-heading h2',content.destinations_title);
    setText('.tour-places-section .tour-section-heading p',content.destinations_description);
    setText('.tour-itinerary-section .tour-eyebrow',content.itinerary_eyebrow);
    setText('.tour-itinerary-section .tour-section-heading h2',content.itinerary_title);
    setText('.tour-itinerary-section .tour-section-heading p',content.itinerary_description);
    setText('#tour-pricing .tour-eyebrow',content.pricing_eyebrow);
    setText('#tour-pricing h2',content.pricing_title);
    setText('#tour-pricing .tour-section-intro p',content.pricing_description);
    setText('.tour-details-grid .tour-info-panel:first-child .tour-eyebrow',content.trip_info_eyebrow);
    setText('.tour-details-grid .tour-info-panel:first-child h2',content.trip_info_title);
    setText('.tour-details-grid .tour-info-panel:last-child .tour-eyebrow',content.service_eyebrow);
    setText('.tour-faq-section .tour-eyebrow',content.faq_eyebrow);
    setText('.tour-faq-section h2',content.faq_title);
    setText('.tour-faq-section .tour-section-heading p',content.faq_description);
    setText('.tour-related-section .tour-eyebrow',content.related_eyebrow);
    setText('.tour-related-section .tour-section-heading p',content.related_description);
    const book=hero?.querySelector('.one-day-tour-booking-cta'),itineraryLink=hero?.querySelector('.one-day-tour-itinerary-cta');
    const updateCtaLabel=(link,label)=>{if(!link||!label)return;const textNode=[...link.childNodes].find(node=>node.nodeType===Node.TEXT_NODE&&node.textContent.trim());if(textNode)textNode.textContent=' '+label;else link.append(document.createTextNode(label))};
    updateCtaLabel(book,content.hero_booking_label);
    if(book)book.href=isBedugul?'https://bali-trans-api-production.up.railway.app/member/?product=bedugul-tour-bali#bookings':(content.hero_booking_url||book.href);
    updateCtaLabel(itineraryLink,content.hero_itinerary_label);

    const intro=document.querySelector('.tour-description-section');
    const introEyebrow=intro?.querySelector('.tour-description-copy .tour-eyebrow');
    const introTitle=intro?.querySelector('.tour-description-copy h2');
    if(content.intro_eyebrow&&introEyebrow)introEyebrow.textContent=content.intro_eyebrow;
    if(content.intro_title&&introTitle)introTitle.textContent=content.intro_title;
    if(Array.isArray(content.intro_paragraphs)&&content.intro_paragraphs.length){
      const copy=intro?.querySelector('.tour-description-copy');
      if(copy){copy.querySelectorAll('p').forEach(node=>node.remove());content.intro_paragraphs.forEach(p=>copy.append(element('p','',p)))}
    }
    const benefits=document.querySelector('.tour-benefits');
    if(benefits&&Array.isArray(content.benefits)&&content.benefits.length){
      benefits.replaceChildren();content.benefits.forEach((item,index)=>{const article=element('article','tour-benefit'),iconWrap=element('span'),icon=element('i'),body=element('div');icon.className=['fas fa-car-side','fas fa-mountain-sun','fas fa-route','fas fa-calendar-day'][index%4];icon.setAttribute('aria-hidden','true');iconWrap.append(icon);body.append(element('strong','',item.title),element('p','',item.description));article.append(iconWrap,body);benefits.append(article)})
    }
    const places=document.querySelector('.tour-places-section');
    if(places&&Array.isArray(content.destinations)&&content.destinations.length){
      const heading=places.querySelector('.tour-section-heading');
      if(content.destinations_title&&heading?.querySelector('h2'))heading.querySelector('h2').textContent=content.destinations_title;
      const row=places.querySelector('.tour-recommendation-row');
      if(row){row.replaceChildren();content.destinations.forEach((item,index)=>{const card=element('article','tour-recommendation-card'),img=element('img');img.src=item.image_url||'';img.alt=item.image_alt||item.name||'';img.loading='lazy';const body=element('span','tour-recommendation-body');body.append(element('small','',item.label||'DESTINASI'),element('strong','',item.name||''),element('span','',item.description||''));const tag=element('em','',item.tagline||'Tempat kunjungan');const pin=element('i');pin.className='fas fa-map-marker-alt';pin.setAttribute('aria-hidden','true');tag.append(document.createTextNode(' '),pin);body.append(tag);card.append(img,body);row.append(card)})}
    }
    const details=document.querySelector('.tour-details-grid');
    if(details){
      const panels=details.querySelectorAll('.tour-info-panel');
      const info=panels[0];
      if(info&&Array.isArray(content.trip_info)&&content.trip_info.length){
        const old=[...info.querySelectorAll('.tour-info-row')];old.forEach(n=>n.remove());
        content.trip_info.forEach((item,index)=>{const row=element('div','tour-info-row'),icon=element('i');icon.className=['fas fa-clock','fas fa-map-marker-alt','fas fa-cloud-sun','fas fa-ticket-alt'][index%4];icon.setAttribute('aria-hidden','true');const span=element('span');span.append(element('strong','',item.title),element('small','',item.description));row.append(icon,span);info.append(row)})
      }
      const service=panels[1];
      if(service){
        const title=service.querySelector('h2');if(content.service_title&&title)title.textContent=content.service_title;
        if(Array.isArray(content.service_paragraphs)&&content.service_paragraphs.length){service.querySelectorAll('p').forEach(n=>n.remove());content.service_paragraphs.forEach(p=>service.append(element('p','',p)))}
      }
    }
    const cta=document.querySelector('.tour-final-cta');
    if(cta){const eyebrow=cta.querySelector('.tour-eyebrow'),title=cta.querySelector('h2'),desc=cta.querySelector('p'),link=cta.querySelector('a');if(content.cta_eyebrow&&eyebrow)eyebrow.textContent=content.cta_eyebrow;if(content.cta_title&&title)title.textContent=content.cta_title;if(content.cta_description&&desc)desc.textContent=content.cta_description;if(content.cta_label&&link)link.textContent=content.cta_label;if(content.cta_url&&link)link.href=content.cta_url}
    const related=document.querySelector('.tour-related-section');
    if(related){const heading=related.querySelector('.tour-section-heading');if(content.related_title&&heading?.querySelector('h2'))heading.querySelector('h2').textContent=content.related_title;if(!isBedugul&&Array.isArray(content.related)&&content.related.length){const row=related.querySelector('.tour-recommendation-row');if(row){row.replaceChildren();content.related.forEach(item=>{const card=element('a','tour-recommendation-card');card.href=item.url||'#';const img=element('img');img.src=item.image_url||'';img.alt=item.image_alt||item.title||'';img.loading='lazy';const body=element('span','tour-recommendation-body');body.append(element('small','',item.label||''),element('strong','',item.title||''),element('span','',item.description||''),element('em','','Lihat perjalanan'));card.append(img,body);row.append(card)})}}}
  }
  function updatePrices(pkg) {
    const grid = document.querySelector('.one-day-tour-plan-grid');
    if (!grid || !Array.isArray(pkg.prices) || !pkg.prices.length) return false;
    grid.replaceChildren();
    pkg.prices.forEach((price,index) => {
      const card=element('article','tour-package-card'),body=element('div','tour-package-card-body');
      const heading=element('div','one-day-tour-package-heading');
      heading.append(element('span','tour-package-tag','PAKET '+String(index+1).padStart(2,'0')));
      heading.append(element('h3','',price.label||'Pilihan paket'));
      heading.append(element('p','','Pilihan layanan '+pkg.name+'.'));
      const priceBox=element('div','one-day-tour-package-price');
      priceBox.append(element('small','','Harga'));
      if(Number(price.compareAtAmount||0)>Number(price.amount||0))priceBox.append(element('del','',money(price.compareAtAmount,price.currency)));
      priceBox.append(element('strong','',money(price.amount,price.currency)),element('span','','/ '+(price.unit||'paket')));
      const groups=element('div','one-day-tour-package-inclusions');
      const included=element('div','one-day-tour-inclusion-group');included.append(element('h4','','Termasuk'));
      const includedList=element('ul','tour-inclusion-list');
      (price.included||[]).forEach(item=>includedList.append(element('li','is-included',item)));
      if(!includedList.children.length)includedList.append(element('li','is-included','Rincian dikonfirmasi sebelum pemesanan.'));
      included.append(includedList);
      const excluded=element('div','one-day-tour-inclusion-group');excluded.append(element('h4','','Tidak termasuk'));
      const excludedList=element('ul','tour-inclusion-list');
      (price.excluded||[]).forEach(item=>excludedList.append(element('li','is-excluded',item)));
      if(!excludedList.children.length)excludedList.append(element('li','is-excluded','Biaya di luar rincian paket.'));
      excluded.append(excludedList);groups.append(included,excluded);
      const cta=element('a','tour-primary-cta one-day-tour-package-cta','Tanyakan '+(price.label||'Paket'));
      cta.href='https://wa.me/628218187917?text='+encodeURIComponent('Halo Bali Trans, saya ingin menanyakan '+(price.label||'paket')+' '+pkg.name+'.');
      body.append(heading,priceBox,groups,cta);card.append(body);grid.append(card);
    });
    return true;
  }
  function updateItinerary(pkg) {
    const timeline=document.querySelector('.tour-timeline');
    if(!timeline)return;
    if(!pkg.itinerary.length){timeline.hidden=true;return;}
    timeline.hidden=false;
    const note=timeline.querySelector('.tour-itinerary-note');
    timeline.querySelectorAll('.tour-timeline-item').forEach(node=>node.remove());
    pkg.itinerary.forEach((stop,index)=>{
      const item=element('article','tour-timeline-item');
      item.append(element('span','tour-timeline-number',index+1),element('div','tour-timeline-time',stop.time||(stop.dayNumber?'Hari '+stop.dayNumber:'')));
      const copy=element('div','tour-timeline-copy');
      copy.append(element('h3','',(stop.dayTitle?stop.dayTitle+' · ':'')+(stop.title||'Lokasi perjalanan')));
      if(stop.note)copy.append(element('p','',stop.note));
      item.append(copy);timeline.insertBefore(item,note||null);
    });
  }
  function updateFAQs(pkg) {
    const grid=document.querySelector('.tour-faq-grid');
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
    const grid=document.querySelector('.one-day-tour-plan-grid');
    const pricingSection=grid?.closest('section');
    const normalized=normalizeProduct(product);
    updateMetadata(normalized);updateDescription(normalized);updatePageSections(product);updateItinerary(normalized);updateFAQs(normalized);
    if(updatePrices(normalized)&&pricingSection)pricingSection.hidden=false;
    document.documentElement.dataset.cmsPackage=preview?'preview':'published';
  }
  async function load() {
    const grid=document.querySelector('.one-day-tour-plan-grid');
    const pricingSection=grid?.closest('section');
    if(pricingSection)pricingSection.hidden=true;
    try{
      const response=await fetch(API+'/'+encodeURIComponent(SLUG),{headers:{Accept:'application/json'},cache:'no-store'});
      if(!response.ok)return;
      applyProduct(await response.json(),false);
    }catch(error){console.warn('Bali Trans published Bedugul data is temporarily unavailable.',error)}
  }
  if (PREVIEW_MODE) {
    const previewGrid=document.querySelector('.one-day-tour-plan-grid');
    const previewPricingSection=previewGrid?.closest('section');
    if(previewPricingSection)previewPricingSection.hidden=true;
    const robots=document.querySelector('meta[name="robots"]');
    if(robots)robots.setAttribute('content','noindex,nofollow');
    const banner=element('div','', 'PREVIEW DRAFT · Tampilan pratinjau CMS — belum dipublikasikan');
    banner.setAttribute('role','status');
    banner.className='one-day-tour-preview-banner';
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
