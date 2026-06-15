/* Jail Weddings LA — shared site scripts: header/footer injection + nav behavior */
(function () {
  function loadPartial(id, url, after) {
    var el = document.getElementById(id);
    if (!el) return;
    fetch(url)
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (html) { el.innerHTML = html; if (after) after(el); })
      .catch(function (e) { console.error('Partial load error (' + url + '):', e); });
  }

  function wireHeader(scope) {
    var header = scope.querySelector('.home-header');
    if (!header) return;
    var toggle = scope.querySelector('#home-menu-toggle');
    var menu = scope.querySelector('#home-mobile-menu');

    function openMenu() { header.classList.add('is-open'); if (toggle) { toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close menu'); } if (menu) menu.hidden = false; }
    function closeMenu() { header.classList.remove('is-open'); if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); } if (menu) menu.hidden = true; }

    if (toggle) {
      toggle.addEventListener('click', function () {
        if (header.classList.contains('is-open')) closeMenu(); else openMenu();
      });
    }
    if (menu) {
      menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    }

    // Info bar slide behavior (desktop only)
    var infobar = document.getElementById('home-infobar');
    var lastScrollY = window.scrollY;
    function onScroll() {
      if (!infobar) return;
      if (window.innerWidth <= 900) { infobar.style.display = 'none'; header.style.top = '0'; return; }
      infobar.style.display = ''; header.style.top = '';
      var y = window.scrollY;
      if (y > 80 && y > lastScrollY) { header.classList.add('infobar-hidden'); }
      else if (y < lastScrollY - 5) { header.classList.remove('infobar-hidden'); }
      lastScrollY = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    // Highlight active nav link by data-nav matching body[data-page]
    var page = document.body.getAttribute('data-page');
    if (page) {
      scope.querySelectorAll('[data-nav="' + page + '"]').forEach(function (a) { a.classList.add('is-active'); });
    }
  }

  function wireFooter() {
    var yr = document.getElementById('footer-year');
    if (yr) yr.textContent = new Date().getFullYear();
  }

  function init() {
    loadPartial('header-placeholder', '/partials/header.html', wireHeader);
    loadPartial('footer-placeholder', '/partials/footer.html', wireFooter);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
