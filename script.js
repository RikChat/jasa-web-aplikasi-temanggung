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

/* Loading pantun berganti-ganti */
(function(){
  var loader = document.getElementById('loader');
  var pantun = document.getElementById('loaderPantun');
  if (!loader || !pantun) return;
  var daftar = [
    'Pergi ke pasar membeli pepaya,<br>pulangnya mampir membeli jamu.<br>Website rapi usaha pun jaya,<br>konsultasi gratis, yuk mulai dulu.',
    'Naik sepeda ke Temanggung kota,<br>mampir sebentar membeli tembakau.<br>Ide aplikasi jangan dipendam saja,<br>ceritakan dulu, kami bantu wujudkan mau.',
    'Pagi hari minum kopi hangat,<br>ditemani roti isi selai nanas.<br>Aplikasi cepat pelanggan pun lekat,<br>harga bersahabat mulai satu koma delapan.',
    'Ke Jurang jalan-jalan sore,<br>melihat sawah hijau membentang.<br>Bonus SEO dasar ikut serta,<br>usaha Tuan makin dikenal orang.'
  ];
  var i = 0;
  var ganti = setInterval(function(){
    pantun.classList.add('swap');
    setTimeout(function(){
      i = (i + 1) % daftar.length;
      pantun.innerHTML = daftar[i];
      pantun.classList.remove('swap');
    }, 300);
  }, 1600);
  function selesai(){
    clearInterval(ganti);
    loader.classList.add('done');
    setTimeout(function(){ loader.remove(); }, 550);
  }
  if (document.readyState === 'complete') {
    setTimeout(selesai, 1400);
  } else {
    window.addEventListener('load', function(){ setTimeout(selesai, 1200); });
    setTimeout(selesai, 4500);
  }
})();
