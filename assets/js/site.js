// Small enhancements for the one-page site. The page works without them:
// abstracts are then simply shown open, and the section links still jump.
(function () {
  'use strict';

  // [abstract] toggles
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.abs-btn');
    if (!btn) return;
    var box = document.getElementById(btn.getAttribute('aria-controls'));
    if (!box) return;
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    box.classList.toggle('open', !open);
  });

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;

    // Keep headings clear of the sticky bar, whatever its height.
    function setNavHeight() {
      document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
    }
    setNavHeight();
    window.addEventListener('resize', setNavHeight);

    // Mark the link of the section being read.
    var items = [];
    nav.querySelectorAll('a').forEach(function (a) {
      var id = a.hash && a.hash.slice(1);
      var section = id && document.getElementById(id);
      if (section) items.push({ link: a, section: section });
    });
    if (!items.length) return;

    var ticking = false;
    function update() {
      ticking = false;
      var line = nav.offsetHeight + 24;
      var current = items[0];
      items.forEach(function (it) {
        if (it.section.getBoundingClientRect().top <= line) current = it;
      });
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = items[items.length - 1];
      }
      items.forEach(function (it) {
        if (it === current) it.link.setAttribute('aria-current', 'true');
        else it.link.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  });
})();
