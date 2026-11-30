(function(){
  var els=[].slice.call(document.querySelectorAll('[data-en]'));
  els.forEach(function(e){e.dataset.tr=e.innerHTML});
  var btn=document.getElementById('lang');
  function set(l){
    els.forEach(function(e){e.innerHTML=l==='en'?e.dataset.en:e.dataset.tr});
    document.documentElement.lang=l;
    btn.textContent=l==='en'?'TR':'EN';
    btn.setAttribute('aria-label',l==='en'?'Türkçeye geç':'Switch to English');
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  var cur='tr';try{cur=localStorage.getItem('lang')||'tr'}catch(e){}
  if(location.hash==='#en')cur='en';
  set(cur);
  btn.addEventListener('click',function(){cur=cur==='en'?'tr':'en';set(cur)});
})();
