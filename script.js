/* Shark Foundation Repair — interactions
   Scroll reveals, nav state, mobile menu. No dependencies. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mark JS as available — gates the chomp stage's hidden pre-states */
  document.documentElement.classList.add('js');

  /* ---------- nav: solid background after scrolling past the top ---------- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  var pageRegions = document.querySelectorAll('main, footer');

  function setMenu(open, opts) {
    opts = opts || {};
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    /* keep background out of the tab order while the overlay is up */
    pageRegions.forEach(function (el) { el.inert = open; });
    if (open) {
      var first = menu.querySelector('a');
      /* force a style flush so the overlay is visibility:visible before focusing */
      void menu.offsetHeight;
      if (first) first.focus({ preventScroll: true });
    } else if (!opts.skipFocus) {
      burger.focus({ preventScroll: true });
    }
  }

  burger.addEventListener('click', function () {
    setMenu(!menu.classList.contains('open'));
  });
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false, { skipFocus: true }); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
  });
  /* close if the layout switches to the desktop nav (resize/rotation past 1200px) */
  var desktopMq = window.matchMedia('(min-width: 1200px)');
  desktopMq.addEventListener('change', function (e) {
    if (e.matches && menu.classList.contains('open')) setMenu(false, { skipFocus: true });
  });

  /* ---------- scroll reveals ---------- */
  var revealables = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.steps').forEach(function (el) { el.classList.add('lit'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    revealables.forEach(function (el) { io.observe(el); });

    /* process line draws in when the steps enter view */
    var steps = document.querySelector('.steps');
    if (steps) {
      var lineIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            steps.classList.add('lit');
            lineIo.disconnect();
          }
        });
      }, { threshold: 0.3 });
      lineIo.observe(steps);
    }
  }

  /* ---------- scroll-driven progress (--p: 0 enters bottom → 1 exits top) ---------- */
  var driven = document.querySelectorAll('[data-scroll-drive]');
  if (driven.length && !reduceMotion) {
    var ticking = false;
    var updateDrive = function () {
      ticking = false;
      var vh = window.innerHeight;
      var atBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      driven.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return; /* far off-screen: skip */
        var p = (vh - r.top) / (vh + r.height);
        p = Math.max(0, Math.min(1, p));
        el.style.setProperty('--p', p.toFixed(4));
        if (el.classList.contains('chomp')) {
          /* bite once the shark reaches the sign — or at page bottom on tall screens */
          if (p >= 0.34 || (atBottom && p > 0.1)) el.classList.add('chomped');
          else el.classList.remove('chomped');
        }
      });
    };
    var requestDrive = function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateDrive); }
    };
    window.addEventListener('scroll', requestDrive, { passive: true });
    window.addEventListener('resize', requestDrive);
    updateDrive();
  } else if (reduceMotion) {
    document.querySelectorAll('.chomp').forEach(function (el) { el.classList.add('chomped'); });
  }

  /* ---------- reviews: show all / show fewer ---------- */
  var quotes = document.getElementById('quotes');
  var quotesToggle = document.getElementById('quotesToggle');
  if (quotes && quotesToggle) {
    quotesToggle.addEventListener('click', function () {
      var open = quotes.classList.toggle('quotes--open');
      quotesToggle.setAttribute('aria-expanded', String(open));
      quotesToggle.textContent = open ? 'Show fewer' : 'Show all 20 written reviews';
      if (!open) quotes.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
