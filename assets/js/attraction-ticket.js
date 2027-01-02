(function(){
 'use strict';
 const cards=[...document.querySelectorAll('#tc-ticket-grid .tc-card, .tc-trip-group:not(#tc-group-family):not(#tc-group-wildlife):not(#tc-group-culture) .tc-card, #tc-group-wildlife .tc-card, #tc-group-culture .tc-card')];
 const search=document.getElementById('tc-ticket-search');
 const clear=document.getElementById('tc-search-clear');
 const count=document.getElementById('tc-result-count');
 const empty=document.getElementById('tc-empty-state');
 if(!search||!clear||!count)return;
 const groups=[...document.querySelectorAll('.tc-trip-group')];
 function apply(){
  const query=search.value.trim().toLocaleLowerCase('id');
  let visible=0;
  cards.forEach(card=>{const match=!query||(card.dataset.search||'').toLocaleLowerCase('id').includes(query);card.hidden=!match;if(match)visible++;});
  groups.forEach(group=>{group.hidden=!group.querySelector('.tc-card:not([hidden])');});
  count.textContent=visible+' attractions';
  clear.hidden=!query;
  if(empty)empty.hidden=visible!==0;
 }
 search.addEventListener('input',apply);
 clear.addEventListener('click',()=>{search.value='';apply();search.focus();});
 search.dataset.ready='true';
 apply();
})();