(function(){
 'use strict';
 const cards=[...document.querySelectorAll('#tc-activity-grid .tc-card')];
 const search=document.getElementById('tc-activity-search');
 const clear=document.getElementById('tc-search-clear');
 const count=document.getElementById('tc-result-count');
 const empty=document.getElementById('tc-empty-state');
 if(!search||!clear||!count)return;
 function apply(){
  const query=search.value.trim().toLocaleLowerCase('id');
  let visible=0;
  cards.forEach(card=>{const match=!query||(card.dataset.search||'').toLocaleLowerCase('id').includes(query);card.hidden=!match;if(match)visible++;});
  count.textContent=visible+' activities';
  clear.hidden=!query;
  if(empty)empty.hidden=visible!==0;
 }
 search.addEventListener('input',apply);
 clear.addEventListener('click',()=>{search.value='';apply();search.focus();});
 search.dataset.ready='true';
 apply();
})();