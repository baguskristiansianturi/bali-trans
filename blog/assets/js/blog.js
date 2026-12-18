(function(){
  const root=document.getElementById('btBlogHome');
  if(!root)return;
  const searchForm=root.querySelector('#blogSearch');
  const searchInput=root.querySelector('#blogQuery');
  const cards=[...root.querySelectorAll('.latest-card')];
  const chips=[...root.querySelectorAll('.filter-chip')];
  const empty=root.querySelector('#blogEmpty');
  const params=new URLSearchParams(window.location.search);
  const requestedCategory=params.get('kategori');
  let active=['cerita','destinasi','pantai','tips'].includes(requestedCategory)?requestedCategory:'semua';
  let query='';
  function applyFilters(){
    let visible=0;
    cards.forEach(card=>{
      const categoryMatch=active==='semua'||card.dataset.category===active||(active==='destinasi'&&card.dataset.parentCategory===active);
      const text=(card.dataset.search||'')+' '+card.textContent;
      const queryMatch=!query||text.toLocaleLowerCase('id').includes(query);
      const show=categoryMatch&&queryMatch;
      card.hidden=!show;
      if(show)visible++;
    });
    empty.hidden=visible>0;
  }
  chips.forEach(chip=>{
    const selected=chip.dataset.filter===active;
    chip.classList.toggle('is-active',selected);
    chip.setAttribute('aria-pressed',String(selected));
  });
  if(active!=='semua'){
    const selectedChip=chips.find(chip=>chip.dataset.filter===active);
    if(selectedChip) selectedChip.click();
  }
  chips.forEach(chip=>chip.addEventListener('click',()=>{
    active=chip.dataset.filter;
    chips.forEach(item=>{
      const selected=item===chip;
      item.classList.toggle('is-active',selected);
      item.setAttribute('aria-pressed',String(selected));
    });
    applyFilters();
  }));
  searchForm.addEventListener('submit',event=>{
    event.preventDefault();
    query=(searchInput.value||'').trim().toLocaleLowerCase('id');
    applyFilters();
    root.querySelector('#cerita-terbaru').scrollIntoView({behavior:'smooth',block:'start'});
  });
  searchInput.addEventListener('input',()=>{
    query=(searchInput.value||'').trim().toLocaleLowerCase('id');
    applyFilters();
  });
  root.querySelectorAll('[data-scroll]').forEach(button=>button.addEventListener('click',()=>{
    const track=root.querySelector('#'+button.dataset.scroll);
    if(!track)return;
    track.scrollBy({left:Number(button.dataset.direction||1)*Math.max(240,track.clientWidth*.78),behavior:'smooth'});
  }));
  const more=root.querySelector('#loadMore');
  more.addEventListener('click',()=>{
    more.innerHTML='Semua cerita terbaru sudah ditampilkan <i class="fa-solid fa-check"></i>';
    more.disabled=true;
    more.classList.add('is-complete');
  });
  applyFilters();
})();