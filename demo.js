(function(){
  var modal=document.getElementById('demoModal'),frame=document.getElementById('demoFrame'),title=document.getElementById('demoTitle');
  if(!modal||!frame)return;
  document.querySelectorAll('[data-demo]').forEach(function(b){
    b.addEventListener('click',function(){
      title.textContent=b.dataset.title||'Project demo';
      frame.src=b.dataset.demo;
      modal.showModal();
    });
  });
  document.getElementById('closeDemo').addEventListener('click',function(){modal.close();});
  modal.addEventListener('click',function(e){if(e.target===modal)modal.close();});
  modal.addEventListener('close',function(){frame.src='about:blank';});
})();
