(function(){
  var f=document.getElementById('iletisim-formu');if(!f)return;
  var st=f.querySelector('.form-durum'),btn=f.querySelector('button[type=submit]');
  var M={
    tr:{eksik:'Lütfen adınızı, mesajınızı ve en az bir iletişim bilgisini (e-posta ya da telefon) yazın, gizlilik onayını işaretleyin.',robot:'Robot kontrolü tamamlanmadı. Lütfen kutucuğun onaylanmasını bekleyip yeniden deneyin.',gonderim:'Mesaj şu an gönderilemedi. Lütfen biraz sonra yeniden deneyin ya da info@alfateta.net adresine yazın.',ok:'Teşekkürler, mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.',bekle:'Gönderiliyor…'},
    en:{eksik:'Please enter your name, your message and at least one way to reach you (email or phone), and tick the privacy consent.',robot:'The bot check is not complete. Please wait for the box to be confirmed and try again.',gonderim:'Your message could not be sent right now. Please try again shortly or write to info@alfateta.net.',ok:'Thank you, your message has reached us. We will get back to you soon.',bekle:'Sending…'}
  };
  function t(k){return M[document.documentElement.lang==='en'?'en':'tr'][k]}
  function show(k,ok){st.textContent=t(k);st.className='form-durum '+(ok?'iyi':'kotu')}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f);
    if(!String(d.get('ad')||'').trim()||!String(d.get('mesaj')||'').trim()||!d.get('onay')||(!String(d.get('eposta')||'').trim()&&!String(d.get('telefon')||'').trim())){show('eksik');return}
    d.set('dil',document.documentElement.lang==='en'?'en':'tr');
    btn.disabled=true;st.textContent=t('bekle');st.className='form-durum';
    fetch(f.action,{method:'POST',body:d}).then(function(r){return r.json().catch(function(){return{}})}).then(function(j){
      if(j.ok){show('ok',true);f.reset()}else{show(j.error&&M.tr[j.error]?j.error:'gonderim');if(j.kod)st.textContent+=' ('+j.kod+')'}
    }).catch(function(){show('gonderim')}).then(function(){
      btn.disabled=false;if(window.turnstile)try{turnstile.reset()}catch(e){}
    });
  });
})();
