(function(){
'use strict';
const form=document.getElementById('baSearchForm'),input=document.getElementById('baSearchInput'),grid=document.getElementById('baActivityGrid'),empty=document.getElementById('baEmptyState'),hint=document.getElementById('baSearchHint');
const cards=grid?Array.from(grid.querySelectorAll('.ba-activity-card')):[];
if(!form||!input||!grid)return;
let parent='',subcategory='';
function apply(){
 const terms=(input.value||'').trim().toLocaleLowerCase('id').split(/\s+/).filter(Boolean);let count=0;
 cards.forEach(card=>{
  const parents=(card.dataset.parentCategory||'').split(/\s+/),subs=(card.dataset.subcategory||'').split(/\s+/);
  const hay=[card.dataset.name,card.dataset.parentCategory,card.dataset.subcategory,card.dataset.place,card.dataset.location].join(' ').toLocaleLowerCase('id');
  const show=(!parent||parents.includes(parent))&&(!subcategory||subs.includes(subcategory))&&(!terms.length||terms.every(term=>hay.includes(term)));
  card.hidden=!show;if(show)count++;
 });
 if(empty)empty.hidden=count!==0;
 if(hint)hint.textContent=(terms.length||parent||subcategory)?count+' aktivitas ditemukan':'';
}
form.addEventListener('submit',e=>{e.preventDefault();apply();document.getElementById('aktivitas').scrollIntoView({behavior:'smooth',block:'start'});});
input.addEventListener('input',apply);
document.querySelectorAll('[data-parent-category]').forEach(link=>link.addEventListener('click',()=>{parent=link.dataset.parentCategory||'';subcategory='';apply();}));
document.querySelectorAll('[data-subcategory-filter]').forEach(link=>link.addEventListener('click',()=>{subcategory=link.dataset.subcategoryFilter||'';apply();}));
document.querySelectorAll('[data-search]').forEach(link=>link.addEventListener('click',()=>{parent='';subcategory='';input.value=link.dataset.search||'';apply();}));
})();