document.documentElement.classList.add('js');
document.getElementById('tahun').textContent = new Date().getFullYear();
var els = document.querySelectorAll('.card,.why,.work,.steps li,.faq-list details,.hero-card');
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
