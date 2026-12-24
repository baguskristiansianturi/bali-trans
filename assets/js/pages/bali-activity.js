(function(){
  'use strict';
  const form=document.getElementById('baSearchForm');
  const input=document.getElementById('baSearchInput');
  const grid=document.getElementById('baActivityGrid');
  const cards=grid?Array.from(grid.querySelectorAll('.ba-activity-card')):[];
  const empty=document.getElementById('baEmptyState');
  const hint=document.getElementById('baSearchHint');
  if(!form||!input||!grid)return;
  function filter(query){
    const q=String(query||'').trim().toLocaleLowerCase('id');
    let shown=0;
    cards.forEach(card=>{
      const hay=(card.dataset.name+' '+card.dataset.category+' '+card.dataset.location).toLocaleLowerCase('id');
      const match=!q||q.split(/\s+/).every(term=>hay.includes(term));
      card.hidden=!match;
      if(match)shown++;
    });
    if(empty)empty.hidden=shown!==0;
    if(hint)hint.textContent=q?(shown+' aktivitas ditemukan'):'';
  }
  form.addEventListener('submit',event=>{event.preventDefault();filter(input.value);document.getElementById('aktivitas').scrollIntoView({behavior:'smooth',block:'start'});});
  input.addEventListener('input',()=>filter(input.value));
  document.querySelectorAll('a[data-category]').forEach(link=>{
    link.addEventListener('click',()=>{
      const terms=(link.dataset.category||'').split(/\s+/).filter(Boolean);
      cards.forEach(card=>{
        const cats=(card.dataset.category||'').split(/\s+/);
        card.hidden=terms.length>0&&!terms.some(term=>cats.includes(term));
      });
      const count=cards.filter(card=>!card.hidden).length;
      if(empty)empty.hidden=count!==0;
      if(hint)hint.textContent=count+' aktivitas ditampilkan';
    });
  });
  document.querySelectorAll('[data-search]').forEach(link=>link.addEventListener('click',()=>{input.value=link.dataset.search||'';filter(input.value);}));
})();