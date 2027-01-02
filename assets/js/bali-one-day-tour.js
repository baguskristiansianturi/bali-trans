(function(){
 'use strict';
 const cards=[...document.querySelectorAll('.tc-card')];
 const groups=[...document.querySelectorAll('.tc-trip-group')];
 const count=document.getElementById('tc-result-count');
 const search=document.getElementById('tc-tour-search');
 const clear=document.getElementById('tc-search-clear');
 if(!count||!search||!clear)return;
 let query='';
 function applySearch(){
  let visible=0;
  cards.forEach(card=>{
   const show=!query||card.dataset.search.includes(query);
   card.hidden=!show;
   if(show)visible++;
  });
  groups.forEach(group=>{group.hidden=!group.querySelector('.tc-card:not([hidden])');});
  count.textContent=visible+' perjalanan';
 }
 search.addEventListener('input',()=>{
  query=search.value.trim().toLocaleLowerCase('id');
  clear.hidden=!query;
  applySearch();
 });
 clear.addEventListener('click',()=>{
  search.value='';query='';clear.hidden=true;applySearch();search.focus();
 });
 applySearch();
})();
