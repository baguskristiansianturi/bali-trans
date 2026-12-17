(function(){
  const root=document.getElementById('btBlogHome');
  if(!root)return;
  const form=document.getElementById('btBlogSearch');
  const input=document.getElementById('btBlogQuery');
  const cards=[...root.querySelectorAll('.bt-blog-test-card')];
  const empty=document.getElementById('btBlogEmpty');
  let category='all';
  function filter(){
    const query=(input.value||'').trim().toLowerCase();
    let shown=0;
    cards.forEach(card=>{
      const matchesCategory=category==='all'||(card.dataset.category||'').split(/\\s+/).includes(category);
      const matchesQuery=!query||((card.dataset.search||'')+' '+card.textContent).toLowerCase().includes(query);
      const visible=matchesCategory&&matchesQuery;
      card.hidden=!visible;
      if(visible)shown++;
    });
    empty.hidden=shown>0;
  }
  form.addEventListener('submit',event=>{event.preventDefault();filter();});
  input.addEventListener('input',filter);
  root.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>{
    category=link.dataset.category;
    root.querySelectorAll('[data-category]').forEach(item=>item.removeAttribute('aria-current'));
    link.setAttribute('aria-current','page');
    filter();
  }));
})();