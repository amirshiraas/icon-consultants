/* Icon Consultants – site scripts */
(function () {
  'use strict';
  var WHATSAPP = '94773446146';

  // Year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Sticky header shadow + back-to-top
  var header = document.getElementById('header');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var s = window.scrollY > 20;
    header.classList.toggle('is-scrolled', s);
    toTop.classList.toggle('is-visible', window.scrollY > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Mobile menu
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav link on scroll
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) navObs.observe(s); });
  }

  // Reveal on scroll (staggered within groups)
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + 'ms';
        el.classList.add('is-in');
        ro.unobserve(el);
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { ro.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('is-in'); });
  }

  // Counters
  var yearsEl = document.querySelector('[data-years-since]');
  if (yearsEl) yearsEl.setAttribute('data-to', new Date().getFullYear() - parseInt(yearsEl.getAttribute('data-years-since'), 10));
  function runCount(el) {
    var to = parseInt(el.getAttribute('data-to'), 10) || 0, start = null, dur = 1600;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('.count');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-to'); });
  }

  // Gallery placeholders: show placeholder until the client photo exists
  document.querySelectorAll('.g-card__img img').forEach(function (img) {
    function loaded() { if (img.naturalWidth > 0) img.parentNode.classList.add('has-img'); }
    if (img.complete) loaded();
    img.addEventListener('load', loaded);
  });

  // Generic carousels: any element with [data-carousel]
  document.querySelectorAll('[data-carousel]').forEach(function (track) {
    var wrap = document.createElement('div');
    wrap.className = 'carousel';
    track.parentNode.insertBefore(wrap, track);
    wrap.appendChild(track);
    track.classList.add('carousel__track');
    var all = Array.prototype.slice.call(track.children), items = all;
    all.forEach(function (it) { it.classList.remove('reveal'); });
    function refresh() { items = all.filter(function (it) { return !it.classList.contains('is-hidden'); }); }
    wrap.classList.add('reveal');
    if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { wrap.classList.add('is-in'); o.disconnect(); } }); }, { threshold: 0.1 }); o.observe(wrap); } else wrap.classList.add('is-in');

    var ctrl = document.createElement('div');
    ctrl.className = 'carousel__ctrl';
    ctrl.innerHTML = '<button class="sbtn" aria-label="Previous"><svg class="ic flip"><use href="#i-arrow"/></svg></button><div class="dots"></div><button class="sbtn" aria-label="Next"><svg class="ic"><use href="#i-arrow"/></svg></button>';
    wrap.appendChild(ctrl);
    var dots = ctrl.querySelector('.dots'), timer;

    function step() { if (!items.length) return 1; var g = parseFloat(getComputedStyle(track).columnGap) || 0; return items[0].getBoundingClientRect().width + g; }
    function perView() { return Math.max(1, Math.round(track.clientWidth / step())); }
    function pages() { return Math.max(1, items.length - perView() + 1); }
    function current() { return Math.round(track.scrollLeft / step()); }
    function goTo(n) { var p = pages(); n = (n + p) % p; track.scrollTo({ left: n * step(), behavior: 'smooth' }); }
    function buildDots() {
      dots.innerHTML = '';
      var p = pages();
      ctrl.style.display = p > 1 ? '' : 'none';
      dots.classList.toggle('dots--count', p > 9);
      if (p > 9) { mark(); return; }
      for (var i = 0; i < p; i++) {
        var b = document.createElement('button');
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        (function (n) { b.addEventListener('click', function () { goTo(n); restart(); }); })(i);
        dots.appendChild(b);
      }
      mark();
    }
    function mark() { var c = Math.min(current(), pages() - 1); if (dots.classList.contains('dots--count')) { dots.textContent = (c + 1) + ' / ' + pages(); return; } Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle('is-active', i === c); }); }
    function next() {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) track.scrollTo({ left: 0, behavior: 'smooth' });
      else goTo(current() + 1);
    }
    function restart() { clearInterval(timer); timer = setInterval(next, 5000); }

    ctrl.firstChild.addEventListener('click', function () { goTo(current() - 1); restart(); });
    ctrl.lastChild.addEventListener('click', function () { next(); restart(); });
    var st; track.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(mark, 60); }, { passive: true });
    wrap.addEventListener('mouseenter', function () { clearInterval(timer); });
    wrap.addEventListener('mouseleave', restart);
    track.addEventListener('touchstart', function () { clearInterval(timer); }, { passive: true });
    track.addEventListener('touchend', restart, { passive: true });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(buildDots, 150); });
    track._rebuild = function () { refresh(); track.scrollLeft = 0; buildDots(); restart(); };
    buildDots();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) restart();
  });

  // Package filter chips
  var chips = document.querySelectorAll('.chip');
  var pkgs = document.getElementById('pkgs');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.toggle('is-active', x === c); });
      var f = c.getAttribute('data-filter');
      Array.prototype.forEach.call(pkgs.children, function (p) {
        p.classList.toggle('is-hidden', f !== 'all' && p.getAttribute('data-region') !== f);
      });
      if (pkgs._rebuild) pkgs._rebuild();
    });
  });

  // Pre-select interest from tour buttons
  var interest = document.getElementById('interest');
  document.querySelectorAll('.js-interest').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-interest');
      Array.prototype.forEach.call(interest.options, function (o) { if (o.text === v) interest.value = o.value; });
    });
  });

  // Enquiry form -> WhatsApp
  var form = document.getElementById('enquiry');
  var err = document.getElementById('formErr');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'phone'].forEach(function (k) {
      var bad = !f[k].value.trim();
      f[k].classList.toggle('is-invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) { err.textContent = 'Please enter your name and phone number.'; return; }
    err.textContent = '';
    var msg = 'Hi Icon Consultants,\n\n' +
      'Name: ' + f.name.value.trim() + '\n' +
      'Phone: ' + f.phone.value.trim() + '\n' +
      'Interested in: ' + f.interest.value + '\n' +
      (f.country.value.trim() ? 'Country: ' + f.country.value.trim() + '\n' : '') +
      (f.message.value.trim() ? '\n' + f.message.value.trim() : '');
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
