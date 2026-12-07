(function(){
  var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var bands=$$('.band');
  bands.forEach(function(b){
    var h=b.querySelector('.band__h');
    h.addEventListener('click',function(){
      var open=!b.classList.contains('is-open');
      bands.forEach(function(o){
        o.classList.remove('is-open');
        o.querySelector('.band__h').setAttribute('aria-expanded','false');
      });
      if(open){ b.classList.add('is-open'); h.setAttribute('aria-expanded','true'); }
    });
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    $$('.hero .col,.band,.clin__c').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
