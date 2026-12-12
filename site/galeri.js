(function(){
  var t=document.querySelector('.stage-track');if(!t)return;
  var BEKLE=4000;
  var f=[].slice.call(t.children);
  t.scrollLeft=0;
  var c=document.querySelector('.stage-count');c.setAttribute('aria-hidden','true');
  var p=document.getElementById('stage-prev'),n=document.getElementById('stage-next'),pl=document.getElementById('stage-play');
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i=0,last=f.length-1,user=false,over=false,focus=false,seen=false,off=calm,timer,settle;
  var sr=document.createElement('span');sr.className='sr-only';sr.setAttribute('aria-live','polite');c.parentNode.appendChild(sr);
  function say(){sr.textContent=(document.documentElement.lang==='en'?'Photo ':'Fotoğraf ')+(i+1)+' / '+f.length}
  function left(k){return f[k].offsetLeft-f[0].offsetLeft}
  function max(){return t.scrollWidth-t.clientWidth}
  function yakin(){for(var k=i-1;k<i+6;k++){var e=f[(k+f.length)%f.length];e.querySelector('img').loading='eager'}}
  function paint(){yakin();c.textContent=(i+1)+' / '+f.length;pl.textContent=off?'▶':'❚❚';pl.setAttribute('aria-label',document.documentElement.lang==='en'?(off?'Play':'Pause'):(off?'Oynat':'Duraklat'))}
  function show(k){user=false;i=left(k)>=max()-2?last:k;t.scrollTo({left:left(k),behavior:calm?'auto':'smooth'});paint()}
  function next(){show(i>=last?0:i+1)}
  function prev(){
    if(i===0)return show(last);
    var k=i-1;while(k>0&&left(k)>=max()-2)k--;show(k);
  }
  function arm(){clearTimeout(timer);if(off||over||focus||!seen||document.hidden)return;timer=setTimeout(function(){next();arm()},BEKLE)}
  p.onclick=function(){prev();say();arm()};n.onclick=function(){next();say();arm()};
  pl.onclick=function(){off=!off;paint();arm()};
  var box=document.querySelector('.stage');
  box.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){over=true;arm()}});
  box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){over=false;arm()}});
  box.addEventListener('focusin',function(e){focus=e.target.matches(':focus-visible');arm()});
  box.addEventListener('focusout',function(){focus=false;arm()});
  t.addEventListener('touchstart',function(){user=true;clearTimeout(timer)},{passive:true});
  ['touchend','touchcancel'].forEach(function(e){t.addEventListener(e,arm)});
  ['wheel','pointerdown'].forEach(function(e){t.addEventListener(e,function(){user=true},{passive:true})});
  t.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();next();say()}
    if(e.key==='ArrowLeft'){e.preventDefault();prev();say()}
  });
  t.addEventListener('scroll',function(){clearTimeout(settle);settle=setTimeout(function(){
    if(!user)return;
    var s=t.scrollLeft,k=0;f.forEach(function(_,j){if(Math.abs(left(j)-s)<Math.abs(left(k)-s))k=j});
    i=s>=max()-2?last:k;paint();
  },120)});
  document.addEventListener('visibilitychange',arm);
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;arm()},{threshold:.2}).observe(t);
  document.addEventListener('dil',paint);
  paint();
})();
