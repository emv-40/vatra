
(function() {
  var btn = document.getElementById('to-top');
  if (!btn) return;
  function onScroll() {
    if (window.scrollY > 400) { btn.hidden = false; }
    else { btn.hidden = true; }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  onScroll();
})();
