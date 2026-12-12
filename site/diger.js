(function(){
  var box=document.getElementById('diger');if(!box||!window.fetch||!window.DOMParser)return;
  var list=box.querySelector('.posts'),nm=function(s){return (s||'').split('/').pop().replace(/\.html$/,'')},cur=nm(location.pathname);
  fetch('/yansimalar').then(function(r){return r.text()}).then(function(h){
    var d=new DOMParser().parseFromString(h,'text/html'),n=0,g=7*864e5,now=Date.now();
    [].forEach.call(d.querySelectorAll('#yazilar .posts a'),function(a){
      if(nm(a.getAttribute('href'))===cur)return;
      var c=document.importNode(a,true);
      var t=Date.parse((c.dataset.date||'')+'T00:00:00+03:00');
      if(now>=t&&now-t<g){var r=document.createElement('span');r.className='yeni';r.setAttribute('aria-hidden','true');c.querySelector('.thumb').appendChild(r)}
      list.appendChild(c);n++;
    });
    if(!n)return;
    var els=[].slice.call(box.querySelectorAll('[data-en]'));
    els.forEach(function(e){e.dataset.tr=e.innerHTML});
    function s(){var en=document.documentElement.lang==='en';
      els.forEach(function(e){e.innerHTML=en?e.dataset.en:e.dataset.tr});
      [].forEach.call(box.querySelectorAll('.yeni'),function(r){r.textContent=en?'NEW':'YENİ'})}
    s();document.addEventListener('dil',s);box.hidden=false;
  }).catch(function(){});
})();
