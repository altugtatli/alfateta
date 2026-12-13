(function(){
  // Dil artık ayrı sayfalarda: Türkçe /..., İngilizce /en/... (uret-en.py üretir). Eski #en bağlantıları yönlenir.
  var b=document.getElementById('lang');
  if(b&&location.hash==='#en'&&document.documentElement.lang!=='en')location.replace(b.getAttribute('href'));
  if(b){var h=b.getAttribute('href');b.addEventListener('click',function(){b.href=h+(/^#[a-z]/.test(location.hash)&&location.hash!=='#en'?location.hash:'')})}
})();
