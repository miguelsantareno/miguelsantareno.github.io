// Mobile menu + in-page search
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var input = document.getElementById('q');
  if (!input) return;
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-item]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.section'));
  var empty = document.querySelector('.empty');
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    items.forEach(function (li) {
      li.classList.toggle('hide', q && li.textContent.toLowerCase().indexOf(q) === -1);
    });
    var any = false;
    sections.forEach(function (s) {
      var groups = s.querySelectorAll('.group');
      Array.prototype.forEach.call(groups, function (g) {
        g.classList.toggle('hide', !g.querySelector('[data-item]:not(.hide)'));
      });
      var visible = s.querySelector('[data-item]:not(.hide)');
      s.classList.toggle('hide', !visible);
      if (visible) any = true;
    });
    if (empty) empty.style.display = any ? 'none' : 'block';
  });
})();
