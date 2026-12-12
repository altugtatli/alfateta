(function(){
  var els=[].slice.call(document.querySelectorAll('[data-en]')),labs=[].slice.call(document.querySelectorAll('[data-en-label]'));
  els.forEach(function(e){e.dataset.tr=e.innerHTML});
  labs.forEach(function(e){e.dataset.trLabel=e.getAttribute('aria-label')});
  var btn=document.getElementById('lang'),title=document.title,h1=document.querySelector('h1');
  function set(l){
    var en=l==='en';
    els.forEach(function(e){e.innerHTML=en?e.dataset.en:e.dataset.tr});
    labs.forEach(function(e){e.setAttribute('aria-label',en?e.dataset.enLabel:e.dataset.trLabel)});
    [].forEach.call(document.querySelectorAll('.stage figure'),function(f){var c=f.querySelector('figcaption');if(c)f.querySelector('img').alt=c.textContent});
    document.documentElement.lang=l;
    var te=document.documentElement.getAttribute('data-en-title');document.title=en?(te||(title!=='AlfaTeta'?h1.textContent+' · AlfaTeta':title)):title;
    btn.textContent=en?'TR':'EN';
    btn.setAttribute('aria-label',en?'Türkçeye geç':'Switch to English');
    try{localStorage.setItem('lang',l)}catch(e){}
    document.dispatchEvent(new Event('dil'));
  }
  var cur='tr';try{cur=localStorage.getItem('lang')||'tr'}catch(e){}
  if(location.hash==='#en')cur='en';
  set(cur);
  btn.addEventListener('click',function(){cur=cur==='en'?'tr':'en';set(cur)});
})();
