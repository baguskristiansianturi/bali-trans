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
    const relatedSection=document.querySelector('.tour-related-section'),closingCTA=document.querySelector('.tour-final-cta');
    const introSection=document.querySelector('.tour-description-section');
    if(!isBedugul){
      if(benefitsSection)benefitsSection.hidden=!(Array.isArray(content.benefits)&&content.benefits.length);
      if(placesSection)placesSection.hidden=!(Array.isArray(content.destinations)&&content.destinations.length);
      if(relatedSection)relatedSection.hidden=!(Array.isArray(content.related)&&content.related.length);
      if(closingCTA)closingCTA.hidden=!content.cta_title;
      if(heroEyebrow)heroEyebrow.hidden=!content.hero_eyebrow;
      if(introSection)introSection.hidden=!(content.intro_title||content.description||content.intro_paragraphs?.length);
      const booking=hero?.querySelector('.one-day-tour-booking-cta');
      if(booking&&!content.hero_booking_url)booking.href='https://wa.me/628218187917?text='+encodeURIComponent('Halo Bali Trans, saya ingin menanyakan '+(product.name||'paket tour')+'.');
      setText('.tour-description-copy .tour-eyebrow',content.intro_eyebrow||('MENGENAL '+String(product.name||'PERJALANAN').toUpperCase()));
      setText('.tour-description-copy h2',content.intro_title||('Mengenal '+(product.name||'perjalanan ini')));
      setText('.tour-places-section .tour-section-heading h2',content.destinations_title||('Destinasi '+(product.name||'perjalanan ini')));
      setText('.tour-itinerary-section .tour-section-heading h2',content.itinerary_title||('Itinerary '+(product.name||'perjalanan ini')));
      setText('.tour-related-section .tour-section-heading h2',content.related_title||'Pilihan perjalanan lainnya');

      setText('#tour-pricing h2',content.pricing_title||('Harga Paket '+(product.name||'Tour')));
      setText('.tour-faq-panel h2',content.faq_title||('Pertanyaan seputar '+(product.name||'tour')));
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
    setText('.tour-faq-panel .tour-eyebrow',content.faq_eyebrow);
    setText('.tour-faq-panel h2',content.faq_title);
    setText('.tour-faq-intro',content.faq_description);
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
      const prototype=benefits.querySelector('.tour-benefit');
      if(prototype){
        const cards=content.benefits.map(item=>{
          const card=prototype.cloneNode(true),icon=card.querySelector('i');
          if(icon&&item.icon)icon.className=item.icon;
          const title=card.querySelector('strong'),description=card.querySelector('p');
          if(title)title.textContent=item.title||'';
          if(description)description.textContent=item.description||'';
          return card;
        });
        benefits.replaceChildren(...cards);
      }
    }
    const places=document.querySelector('.tour-places-section');
    if(places&&Array.isArray(content.destinations)&&content.destinations.length){
      const heading=places.querySelector('.tour-section-heading');
      if(content.destinations_title&&heading?.querySelector('h2'))heading.querySelector('h2').textContent=content.destinations_title;
      const row=places.querySelector('.tour-recommendation-row'),prototype=row?.querySelector('.tour-recommendation-card');
      if(row&&prototype){
        const cards=content.destinations.map(item=>{
          const card=prototype.cloneNode(true),img=card.querySelector('img'),body=card.querySelector('.tour-recommendation-body');
          if(img){img.src=item.image_url||img.src;img.alt=item.image_alt||item.name||'';img.loading='lazy';}
          const category=card.querySelector('.tour-recommendation-overlay small');
          if(category)category.textContent=item.label||'DESTINASI';
          const title=body?.querySelector('strong'),description=body?.querySelector('span');
          if(title)title.textContent=item.name||'';
          if(description)description.textContent=item.description||'';
          return card;
        });
        row.replaceChildren(...cards);
      }
    }
    const cta=document.querySelector('.tour-final-cta');
    if(cta){const eyebrow=cta.querySelector('.tour-eyebrow'),title=cta.querySelector('h2'),desc=cta.querySelector('p'),link=cta.querySelector('a');if(content.cta_eyebrow&&eyebrow)eyebrow.textContent=content.cta_eyebrow;if(content.cta_title&&title)title.textContent=content.cta_title;if(content.cta_description&&desc)desc.textContent=content.cta_description;if(content.cta_label&&link)updateCtaLabel(link,content.cta_label);if(content.cta_url&&link)link.href=content.cta_url}
    const related=document.querySelector('.tour-related-section');
    if(related){const heading=related.querySelector('.tour-section-heading');if(content.related_title&&heading?.querySelector('h2'))heading.querySelector('h2').textContent=content.related_title;if(!isBedugul&&Array.isArray(content.related)&&content.related.length){const row=related.querySelector('.tour-recommendation-row');if(row){row.replaceChildren();content.related.forEach(item=>{const card=element('a','tour-recommendation-card');card.href=item.url||'#';const img=element('img');img.src=item.image_url||'';img.alt=item.image_alt||item.title||'';img.loading='lazy';const body=element('span','tour-recommendation-body');body.append(element('small','',item.label||''),element('strong','',item.title||''),element('span','',item.description||''),element('em','','Lihat perjalanan'));card.append(img,body);row.append(card)})}}}
  }
  function updateItinerary(pkg) {
    const timeline=document.querySelector('.tour-timeline');
    if(!timeline||!pkg.itinerary.length)return;
    const prototype=timeline.querySelector('.tour-timeline-item');
    if(!prototype)return;
    const note=timeline.querySelector('.tour-itinerary-note');
    const items=pkg.itinerary.map(stop=>{
      const item=prototype.cloneNode(true);
      const time=item.querySelector('.tour-timeline-time');
      const title=item.querySelector('.tour-timeline-copy h3');
      const description=item.querySelector('.tour-timeline-copy p');
      if(time)time.textContent=stop.time||(stop.dayNumber?'Hari '+stop.dayNumber:'');
      if(title)title.textContent=(stop.dayTitle?stop.dayTitle+' · ':'')+(stop.title||'Lokasi perjalanan');
      if(description){if(stop.note)description.textContent=stop.note;else description.remove();}
      return item;
    });
    timeline.querySelectorAll('.tour-timeline-item').forEach(node=>node.remove());
    items.forEach(item=>timeline.insertBefore(item,note||null));
    timeline.hidden=false;
  }
  function updateFAQs(pkg) {
    const grid=document.querySelector('.tour-faq-grid');
    if(!grid||!Array.isArray(pkg.faqs)||!pkg.faqs.length)return;
    const prototype=grid.querySelector('details');
    if(!prototype)return;
    const details=pkg.faqs.map(faq=>{
      const item=prototype.cloneNode(true),question=item.querySelector('summary'),answer=item.querySelector('p');
      if(question)question.textContent=faq.question||'Pertanyaan';
      if(answer)answer.textContent=faq.answer||'';
      return item;
    });
    grid.replaceChildren(...details);
  }
  function normalizeProduct(product) {
    const content=product.content&&typeof product.content==='object'?product.content:{};
    const itinerary=(product.itinerary_days||[]).flatMap(day=>{
      const stops=day.items||[],multiDay=product.commercial_group==='multi_day_tour';
      if(!stops.length)return [{dayNumber:day.day_number,title:day.title||('Hari '+day.day_number),note:day.description||''}];
      return stops.map((stop,index)=>({
        dayNumber:day.day_number,dayTitle:multiDay&&index===0?day.title:'',time:[String(stop.start_time||'').slice(0,5),String(stop.end_time||'').slice(0,5)].filter(Boolean).join('–'),title:stop.title,note:index===0?[day.description,stop.description].filter(Boolean).join('\n\n'):stop.description
      }));
    });
    return {
      name:product.name,summary:product.summary,description:content.description||'',
      imageUrl:content.image_url||'',imageAlt:content.image_alt||product.name,
      durationLabel:content.duration_label||(product.commercial_group==='multi_day_tour'?(Number(content.duration_days||itinerary.length||0)+' Hari'+(content.duration_nights!==undefined&&content.duration_nights!==null?' '+Number(content.duration_nights)+' Malam':'')):'One Day Tour Bali'),
      itinerary,faqs:product.faqs||[],
      seoTitle:product.seo?.meta_title||'',seoDescription:product.seo?.meta_description||''
    };
  }
  function applyProduct(product, preview = false) {
    const normalized=normalizeProduct(product);
    updateMetadata(normalized);updateDescription(normalized);updatePageSections(product);updateItinerary(normalized);updateFAQs(normalized);
    document.documentElement.dataset.cmsPackage=preview?'preview':'published';
  }
  async function load() {
    try{
      const response=await fetch(API+'/'+encodeURIComponent(SLUG),{headers:{Accept:'application/json'},cache:'no-store'});
      if(!response.ok)return;
      applyProduct(await response.json(),false);
    }catch(error){console.warn('Bali Trans published Bedugul data is temporarily unavailable.',error)}
  }
  if (PREVIEW_MODE) {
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
