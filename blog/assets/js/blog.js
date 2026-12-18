(function(){
  const root=document.getElementById('btBlogHome');
  if(!root)return;
  const searchForm=root.querySelector('#blogSearch');
  const searchInput=root.querySelector('#blogQuery');
  const cards=[...root.querySelectorAll('.latest-card')];
  const chips=[...root.querySelectorAll('.filter-chip')];
  const locationCards=[...root.querySelectorAll('.destination-location-card')];
  const typeChips=[...root.querySelectorAll('.destination-type-chip')];
  const destinationArticles=[...root.querySelectorAll('.destination-article-card')];
  const empty=root.querySelector('#blogEmpty');
  const destinationEmpty=root.querySelector('#destinationEmpty');
  const params=new URLSearchParams(window.location.search);
  const requestedCategory=params.get('kategori');
  let active=['cerita','destinasi','tips'].includes(requestedCategory)?requestedCategory:'semua';
  let selectedLocation=params.get('lokasi')||'semua';
  let selectedSubcategory=params.get('subkategori')||'semua';
  if(selectedLocation!=='semua'||selectedSubcategory!=='semua')active='destinasi';
  let query='';

  function syncControls(){
    chips.forEach(chip=>{
      const selected=chip.dataset.filter===active;
      chip.classList.toggle('is-active',selected);
      chip.setAttribute('aria-pressed',String(selected));
    });
    locationCards.forEach(card=>{
      const selected=card.dataset.location===selectedLocation;
      card.classList.toggle('is-active',selected);
      card.setAttribute('aria-pressed',String(selected));
    });
    typeChips.forEach(chip=>{
      const selected=chip.dataset.subcategory===selectedSubcategory;
      chip.classList.toggle('is-active',selected);
      chip.setAttribute('aria-pressed',String(selected));
    });
  }

  function applyFilters(){
    let visible=0;
    cards.forEach(card=>{
      const categoryMatch=active==='semua'||card.dataset.category===active||(active==='destinasi'&&card.dataset.parentCategory===active);
      const locationMatch=selectedLocation==='semua'||card.dataset.location===selectedLocation;
      const subcategoryMatch=selectedSubcategory==='semua'||card.dataset.subcategory===selectedSubcategory;
      const text=(card.dataset.search||'')+' '+card.textContent;
      const queryMatch=!query||text.toLocaleLowerCase('id').includes(query);
      const show=categoryMatch&&locationMatch&&subcategoryMatch&&queryMatch;
      card.hidden=!show;
      if(show)visible++;
    });
    if(empty)empty.hidden=visible>0;

    let destinationVisible=0;
    destinationArticles.forEach(card=>{
      const locationMatch=selectedLocation==='semua'||card.dataset.location===selectedLocation;
      const subcategoryMatch=selectedSubcategory==='semua'||card.dataset.subcategory===selectedSubcategory;
      const show=locationMatch&&subcategoryMatch;
      card.hidden=!show;
      if(show)destinationVisible++;
    });
    if(destinationEmpty)destinationEmpty.hidden=destinationVisible>0;
  }

  function updateAddress(target='destinasi'){
    const next=new URL(window.location.href);
    if(active==='semua')next.searchParams.delete('kategori');
    else next.searchParams.set('kategori',active);
    if(selectedLocation==='semua')next.searchParams.delete('lokasi');
    else next.searchParams.set('lokasi',selectedLocation);
    if(selectedSubcategory==='semua')next.searchParams.delete('subkategori');
    else next.searchParams.set('subkategori',selectedSubcategory);
    next.hash=target;
    window.history.replaceState({},'',next.pathname+next.search+next.hash);
  }

  chips.forEach(chip=>chip.addEventListener('click',()=>{
    active=chip.dataset.filter;
    if(active!=='destinasi'){
      selectedLocation='semua';
      selectedSubcategory='semua';
    }
    syncControls();
    applyFilters();
    updateAddress('cerita-terbaru');
  }));

  locationCards.forEach(card=>card.addEventListener('click',()=>{
    selectedLocation=card.dataset.location;
    active='destinasi';
    syncControls();
    applyFilters();
    updateAddress('destinasi');
  }));

  typeChips.forEach(chip=>chip.addEventListener('click',()=>{
    selectedSubcategory=chip.dataset.subcategory;
    active='destinasi';
    syncControls();
    applyFilters();
    updateAddress('destinasi');
  }));

  searchForm?.addEventListener('submit',event=>{
    event.preventDefault();
    query=(searchInput?.value||'').trim().toLocaleLowerCase('id');
    applyFilters();
    root.querySelector('#cerita-terbaru')?.scrollIntoView({behavior:'smooth',block:'start'});
  });
  searchInput?.addEventListener('input',()=>{
    query=(searchInput.value||'').trim().toLocaleLowerCase('id');
    applyFilters();
  });
  root.querySelectorAll('[data-scroll]').forEach(button=>button.addEventListener('click',()=>{
    const track=root.querySelector('#'+button.dataset.scroll);
    if(!track)return;
    track.scrollBy({left:Number(button.dataset.direction||1)*Math.max(240,track.clientWidth*.78),behavior:'smooth'});
  }));
  const more=root.querySelector('#loadMore');
  more?.addEventListener('click',()=>{
    more.innerHTML='Semua cerita terbaru sudah ditampilkan <i class="fa-solid fa-check"></i>';
    more.disabled=true;
    more.classList.add('is-complete');
  });
  syncControls();
  applyFilters();
})();