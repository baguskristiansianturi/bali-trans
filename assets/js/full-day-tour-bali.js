(function(){
 const cards=()=>[...document.querySelectorAll('.tc-card')];
 const groups=[...document.querySelectorAll('.tc-trip-group')];
 const count=document.getElementById('tc-result-count');
 const search=document.getElementById('tc-tour-search');
 const clear=document.getElementById('tc-search-clear');
 const regionSelect=document.getElementById('tc-region-filter');
 let region='all',query='';
 function applyFilters(){
  let visible=0;
  cards().forEach(card=>{
   const show=(region==='all'||card.dataset.region===region)&&
    (!query||card.textContent.toLocaleLowerCase('id').includes(query));
   card.hidden=!show;
   if(show)visible++;
  });
  groups.forEach(group=>{group.hidden=!group.querySelector('.tc-card:not([hidden])');});
  count.textContent=visible+' pilihan';
 }
 document.addEventListener('bali:catalog-updated',applyFilters);
 regionSelect.addEventListener('change',()=>{
  region=regionSelect.value;applyFilters();
 });
 search.addEventListener('input',()=>{
  query=search.value.trim().toLocaleLowerCase('id');
  clear.hidden=!query;applyFilters();
 });
 clear.addEventListener('click',()=>{
  search.value='';query='';clear.hidden=true;applyFilters();search.focus();
 });
 applyFilters();
})();
