document.documentElement.classList.add('js');
document.getElementById('tahun').textContent = new Date().getFullYear();
var els = document.querySelectorAll('.card,.why,.work,.steps li,.faq-list details');
els.forEach(function(el){ el.classList.add('reveal'); });
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function(el){ io.observe(el); });
} else {
  els.forEach(function(el){ el.classList.add('in'); });
}

/* Banner slide promo: geser otomatis, berhenti saat disentuh */
(function(){
  var track = document.getElementById('promoTrack');
  var dots = document.querySelectorAll('#promoDots span');
  if (!track || !dots.length) return;
  var idx = 0, timer = null;
  function go(i){
    idx = (i + dots.length) % dots.length;
    track.scrollTo({ left: idx * (track.clientWidth + 14), behavior: 'smooth' });
    dots.forEach(function(d, j){ d.classList.toggle('on', j === idx); });
  }
  function start(){ timer = setInterval(function(){ go(idx + 1); }, 4000); }
  function stop(){ if (timer) clearInterval(timer); }
  track.addEventListener('scroll', function(){
    var i = Math.round(track.scrollLeft / (track.clientWidth + 14));
    if (i !== idx && i >= 0 && i < dots.length) {
      idx = i;
      dots.forEach(function(d, j){ d.classList.toggle('on', j === idx); });
    }
  }, { passive: true });
  track.addEventListener('touchstart', stop, { passive: true });
  track.addEventListener('touchend', function(){ stop(); start(); }, { passive: true });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
})();
