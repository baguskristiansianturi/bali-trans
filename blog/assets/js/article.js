(function(){
  const track=document.getElementById('btGallery');
  if(!track)return;
  document.querySelectorAll('[data-gallery]').forEach(button=>{
    button.addEventListener('click',()=>{
      const direction=button.dataset.gallery==='next'?1:-1;
      track.scrollBy({left:direction*Math.max(230,track.clientWidth*.82),behavior:'smooth'});
    });
  });
})();