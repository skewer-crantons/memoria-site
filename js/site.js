// Memoria site: things settle onto the desk as they come into view; the newsreel only plays while seen
// and never when the reader asked for less motion.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var films = document.querySelectorAll('[data-film]');
  films.forEach(function (v) { if (still) { v.removeAttribute('autoplay'); v.pause(); } });
  if (!('IntersectionObserver' in window)) return;
  if (!still) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-settle]').forEach(function (el) { io.observe(el); });
    var play = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.play().catch(function () {}); } else { e.target.pause(); } });
    });
    films.forEach(function (v) { play.observe(v); });
  }
})();
