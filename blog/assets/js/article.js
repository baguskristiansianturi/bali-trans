(function(){
  document.querySelectorAll('[data-gallery]').forEach(button=>{
    button.addEventListener('click',()=>{
      const targetId=button.getAttribute('data-gallery-target');
      const track=targetId?document.getElementById(targetId):document.getElementById('btGallery');
      if(!track)return;
      const direction=button.dataset.gallery==='next'?1:-1;
      track.scrollBy({left:direction*Math.max(210,track.clientWidth*.82),behavior:'smooth'});
    });
  });
})();