
(function() {
  var input = document.getElementById('search-input');
  var btn = document.getElementById('search-btn');
  var box = document.getElementById('search-results');
  if (!input || !box) return;

  function norm(s) {
    return (s || '').toLowerCase().trim();
  }

  function find(q) {
    q = norm(q);
    if (!q) return [];
    var results = [];
    var data = window.CATALOG || [];
    for (var i = 0; i < data.length; i++) {
      var it = data[i];
      var hay = [
        it.title,
        it.category,
        it.summary,
        (it.pdfs || []).join(' ')
      ].join(' ').toLowerCase();
      if (hay.indexOf(q) !== -1) results.push(it);
    }
    return results;
  }

  function render(items, q) {
    if (!q) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    if (!items.length) {
      box.innerHTML = '<div class="no-results">Нічого не знайдено</div>';
      return;
    }
    var html = '<ul>';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      html += '<li><a href="' + it.url + '">' +
              '<strong>' + escapeHtml(it.title) + '</strong>' +
              ' <span style="color:#777">— ' + escapeHtml(it.category) + '</span>' +
              '</a></li>';
    }
    html += '</ul>';
    box.innerHTML = html;
  }

  function escapeHtml(s) {
    return (s || '').replace(/[&<>"']/g, function(c) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
    });
  }

  function run() { render(find(input.value), input.value); }

  input.addEventListener('input', run);
  if (btn) btn.addEventListener('click', run);
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') { input.value = ''; run(); }
  });
  document.addEventListener('click', function(e) {
    if (!box.contains(e.target) && e.target !== input) box.hidden = true;
  });
})();
