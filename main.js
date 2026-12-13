history.scrollRestoration = 'manual';
if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }

// Mobile menu (instant toggle, no transition)
var toggle = document.querySelector('[data-menu-toggle]');
var menu = document.querySelector('[data-mobile-menu]');
if (toggle && menu) {
  toggle.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

// Scroll-spy
var spyLinks = document.querySelectorAll('.main-nav a[href^="#"], .mobile-menu a[href^="#"]');
var sections = ['mithai', 'cakes', 'bakery', 'pizza', 'gallery', 'find-us']
  .map(function (id) { return document.getElementById(id); })
  .filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        spyLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(function (s) { spy.observe(s); });
}

// Gentle reveal on scroll
var revealEls = document.querySelectorAll('.chunk-card, .why-card, .trust-item, .gallery-item, .faq-item');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  var ro = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        ro.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { ro.observe(el); });
}

// Lightbox
var lightbox = document.getElementById('lightbox');
var lbImg = document.getElementById('lightbox-img');
var lbCap = document.getElementById('lightbox-caption');
var lbClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
var lastFocus = null;
document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    lastFocus = btn;
    lbImg.src = btn.getAttribute('data-lightbox');
    var img = btn.querySelector('img');
    lbImg.alt = img ? img.alt : '';
    lbCap.textContent = btn.getAttribute('data-caption') || '';
    lightbox.hidden = false;
    lbClose.focus();
  });
});
function closeLightbox() {
  lightbox.hidden = true;
  lbImg.src = '';
  if (lastFocus) lastFocus.focus();
}
if (lightbox) {
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
}
