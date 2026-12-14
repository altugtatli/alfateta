(function(){
  var f=document.getElementById('iletisim-formu');if(!f)return;
  var ts=false;function yukle(){if(ts)return;ts=true;var s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js';s.async=true;document.head.appendChild(s)}
  f.addEventListener('focusin',yukle);f.addEventListener('pointerdown',yukle);
  if(location.hash==='#yazin')yukle();
  var st=f.querySelector('.form-durum'),btn=f.querySelector('button[type=submit]');
  var M={
    tr:{eksik:'Lütfen adınızı, mesajınızı ve en az bir iletişim bilgisini (e-posta ya da telefon) yazın.',robot:'Robot kontrolü tamamlanmadı. Lütfen kutucuğun onaylanmasını bekleyip yeniden deneyin.',gonderim:'Mesaj şu an gönderilemedi. Lütfen biraz sonra yeniden deneyin ya da info@alfateta.net adresine yazın.',ok:'Teşekkürler, mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.',ad:'Lütfen adınızı yazın.',mesaj:'Lütfen mesajınızı yazın.',iletisim:'E-posta ya da telefondan en az birini yazın.',eposta:'E-posta adresi geçerli görünmüyor.',telefon:'Telefon numarası geçerli görünmüyor.',bekle:'Gönderiliyor…'},
    en:{eksik:'Please enter your name, your message and at least one way to reach you (email or phone).',robot:'The bot check is not complete. Please wait for the box to be confirmed and try again.',gonderim:'Your message could not be sent right now. Please try again shortly or write to info@alfateta.net.',ok:'Thank you, your message has reached us. We will get back to you soon.',ad:'Please enter your name.',mesaj:'Please write your message.',iletisim:'Please enter an email or a phone number.',eposta:'This email address does not look valid.',telefon:'This phone number does not look valid.',bekle:'Sending…'}
  };
  function t(k){return M[document.documentElement.lang==='en'?'en':'tr'][k]}
  function clear(){[].forEach.call(f.querySelectorAll('.alan-hata'),function(e){e.remove()});[].forEach.call(f.querySelectorAll('[aria-invalid]'),function(e){e.removeAttribute('aria-invalid');var ds=(e.getAttribute('aria-describedby')||'').split(' ').filter(function(x){return x.indexOf('hata-')!==0}).join(' ');if(ds)e.setAttribute('aria-describedby',ds);else e.removeAttribute('aria-describedby')})}
  function mark(n,k){var el=f.elements[n],p=document.createElement('span');p.className='alan-hata';p.id='hata-'+n;p.textContent=t(k);el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',((el.getAttribute('aria-describedby')||'')+' hata-'+n).trim());el.insertAdjacentElement('afterend',p)}
  function show(k,ok){st.textContent=t(k);st.className='form-durum '+(ok?'iyi':'kotu')}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f);
    var v=function(n){return String(d.get(n)||'').trim()},err=[];
    clear();
    if(!v('ad'))err.push(['ad','ad']);
    if(!v('eposta')&&!v('telefon'))err.push(['eposta','iletisim']);
    else if(v('eposta')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('eposta')))err.push(['eposta','eposta']);
    if(v('telefon')&&v('telefon').replace(/\D/g,'').length<7)err.push(['telefon','telefon']);
    if(!v('mesaj'))err.push(['mesaj','mesaj']);
    if(err.length){err.forEach(function(x){mark(x[0],x[1])});f.elements[err[0][0]].focus();show(err.length===1&&(err[0][1]==='telefon'||err[0][1]==='eposta')?err[0][1]:'eksik');return}
    d.set('dil',document.documentElement.lang==='en'?'en':'tr');
    btn.disabled=true;st.textContent=t('bekle');st.className='form-durum';
    fetch(f.action,{method:'POST',body:d}).then(function(r){return r.json().catch(function(){return{}})}).then(function(j){
      if(j.ok){show('ok',true);f.reset();location.href=document.documentElement.lang==='en'?'/en/thank-you':'/tesekkurler'}else{show(j.error&&M.tr[j.error]?j.error:'gonderim')}
    }).catch(function(){show('gonderim')}).then(function(){
      btn.disabled=false;if(window.turnstile)try{turnstile.reset()}catch(e){}
    });
  });
})();
