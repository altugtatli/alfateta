(function(){
  document.querySelectorAll('.pvc').forEach(function(b){b.addEventListener('click',function(){var d=document.getElementById(b.dataset.d);d.showModal();d._b=b})});
  document.querySelectorAll('dialog').forEach(function(d){d.querySelector('.x').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){if(d._b)d._b.focus()})});
})();
