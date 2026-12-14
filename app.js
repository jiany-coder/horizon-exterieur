(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var b=d.querySelector('.burger'),m=d.getElementById('menu');
  function setMenu(o){if(!b||!m)return;m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');d.body.classList.toggle('noscroll',o)}
  if(b&&m){
    b.addEventListener('click',function(){setMenu(!m.classList.contains('open'))});
    m.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
    window.addEventListener('resize',function(){if(window.innerWidth>=1080)setMenu(false)});
  }
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')})}
  // Galerie / lightbox
  var lb=d.getElementById('lb');
  if(lb){
    var items=[].slice.call(d.querySelectorAll('.gal-item')),cur=0,im=lb.querySelector('.lb-img img'),cap=lb.querySelector('.lb-cap');
    function show(i){cur=(i+items.length)%items.length;var it=items[cur];im.src=it.dataset.full;im.alt=it.dataset.alt;cap.textContent=it.dataset.alt}
    function open(i){show(i);if(lb.showModal)lb.showModal();else lb.setAttribute('open','')}
    items.forEach(function(it,i){it.addEventListener('click',function(){open(i)})});
    lb.querySelector('.lb-x').addEventListener('click',function(){lb.close()});
    lb.querySelector('.lb-p').addEventListener('click',function(){show(cur-1)});
    lb.querySelector('.lb-n').addEventListener('click',function(){show(cur+1)});
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-in'))lb.close()});
    d.addEventListener('keydown',function(e){if(!lb.open)return;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
    var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))},{passive:true});
  }
  d.querySelectorAll('form[data-devis]').forEach(function(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var x=new FormData(f),s='Demande de devis : '+(x.get('projet')||'');
      var t='Nom : '+x.get('nom')+'\nTéléphone : '+x.get('tel')+'\nCommune : '+x.get('commune')+'\nProjet : '+x.get('projet')+'\n\n'+x.get('message');
      window.location.href='mailto:horizon.exterieur@gmail.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(t);
    });
  });
})();
