// Konuşma konuları: ortadaki bilet öne çıkar, oklar bir bilet kaydırır
(function(){
  var s=document.getElementById('biletler');if(!s)return;
  var k=[].slice.call(s.children),b=[].slice.call(document.querySelectorAll('.bilet-ok button')),a=-1,bek=0;
  function yer(i){return k[i].offsetLeft+k[i].offsetWidth/2-s.clientWidth/2}
  function bul(){
    bek=0;var y=0,en=1e9;
    k.forEach(function(e,i){var d=Math.abs(yer(i)-s.scrollLeft);if(d<en){en=d;y=i}});
    if(y===a)return;a=y;
    k.forEach(function(e,i){e.classList.toggle('on',i===a)});
    document.getElementById('bilet-say').textContent=(a+1)+' / '+k.length;
    b[0].disabled=a===0;b[1].disabled=a===k.length-1;
  }
  function git(i,ani){
    i=Math.max(0,Math.min(k.length-1,i));
    var yumusak=!ani&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
    s.scrollTo({left:yer(i),behavior:yumusak?'smooth':'instant'});
  }
  s.addEventListener('scroll',function(){if(!bek)bek=requestAnimationFrame(bul)},{passive:true});
  b[0].onclick=function(){git(a-1)};b[1].onclick=function(){git(a+1)};
  k.forEach(function(e,i){e.onclick=function(){if(i!==a)git(i)}});
  s.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();git(a+(e.key==='ArrowRight'?1:-1))}});
  addEventListener('resize',function(){git(a,true)});
  s.classList.add('canli');git(s.clientWidth>800?1:0,true);bul();
})();
