/* Velvet Theory Films, v3
   Smooth scroll · header states · reveal system · parallax · draggable rails
   · testimonial carousel · showreel modal · cursor ring · magnetic buttons */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---------- Curtain on load ---------- */
  var curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = '<span class="curtain__mono">VT</span><span class="curtain__script">Velvet Theory</span>';
  document.body.appendChild(curtain);
  var lift = function () {
    requestAnimationFrame(function () { curtain.classList.add('is-lifted'); });
    setTimeout(function () { if (curtain.parentNode) curtain.parentNode.removeChild(curtain); }, 2200);
  };
  if (document.readyState === 'complete') setTimeout(lift, 900);
  else window.addEventListener('load', function () { setTimeout(lift, 900); });
  setTimeout(lift, 3500);

  /* ---------- Custom cursor ring ---------- */
  if (finePointer && !reduce) {
    var ring = document.createElement('div');
    ring.className = 'cursor';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    var mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY; ring.classList.add('is-visible');
    }, { passive: true });
    document.addEventListener('pointerleave', function () { ring.classList.remove('is-visible'); });
    $$('a, button, .film-still, .g-item, .hl-img, .mp').forEach(function (el) {
      el.addEventListener('pointerenter', function () { ring.classList.add('is-hover'); });
      el.addEventListener('pointerleave', function () { ring.classList.remove('is-hover'); });
    });
    (function loop() {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$('.btn, .pill, .btn-inquire, .arrow').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.25;
        var y = (e.clientY - r.top - r.height / 2) * 0.35;
        el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Header: solid on scroll, hide on scroll down ---------- */
  var header = $('.site-header');
  var lastY = window.scrollY;
  var ticking = false;

  /* ---------- Parallax targets ---------- */
  var parallax = $$('.hero-video, .love-video, .cta-video, .manifesto-ghost, .films-script').map(function (el) {
    return { el: el, speed: el.classList.contains('manifesto-ghost') ? -0.25 : (el.classList.contains('films-script') ? -0.12 : 0.22) };
  });

  function onFrame() {
    var y = window.scrollY;
    var vh = window.innerHeight;

    header.classList.toggle('is-scrolled', y > 40);
    if (y > lastY && y > 320) header.classList.add('is-hidden');
    else header.classList.remove('is-hidden');
    lastY = y;

    if (!reduce) {
      parallax.forEach(function (p) {
        var host = p.el.parentElement;
        if (p.el.classList.contains('manifesto-ghost') || p.el.classList.contains('films-script')) host = p.el.parentElement;
        var r = host.getBoundingClientRect();
        var prog = (vh - r.top) / (vh + r.height); // 0 entering → 1 leaving
        var offset = (prog - 0.5) * r.height * p.speed;
        p.el.style.setProperty('--py', offset.toFixed(1) + 'px');
        if (p.el.classList.contains('manifesto-ghost')) p.el.style.translate = '-50% calc(-50% + ' + offset.toFixed(1) + 'px)';
        else if (p.el.classList.contains('hero-video')) p.el.style.translate = '0 ' + offset.toFixed(1) + 'px';
      });
    }
    ticking = false;
  }
  function requestFrame() {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);
  onFrame();

  /* ---------- Smooth anchor scrolling with custom easing ---------- */
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var scrollAnim = null;
  function smoothTo(targetY, duration) {
    if (reduce) { window.scrollTo(0, targetY); return; }
    var startY = window.scrollY;
    var dist = targetY - startY;
    var t0 = null;
    cancelAnimationFrame(scrollAnim);
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = clamp((ts - t0) / duration, 0, 1);
      window.scrollTo(0, startY + dist * easeInOutCubic(p));
      if (p < 1) scrollAnim = requestAnimationFrame(step);
    }
    scrollAnim = requestAnimationFrame(step);
  }
  function headerOffset() { return header ? header.offsetHeight : 0; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    var y = target.getBoundingClientRect().top + window.scrollY - (id === '#home' || id === '#top' ? 0 : headerOffset() - 1);
    if (id === '#home') y = 0;
    var dist = Math.abs(y - window.scrollY);
    smoothTo(Math.max(0, y), clamp(dist * 0.8, 700, 1400));
    history.replaceState(null, '', id);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('.menu-toggle');
  var menu = $('#mobile-menu');
  var menuLabel = $('.menu-toggle-label');
  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    if (menuLabel) menuLabel.textContent = 'Close';
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (menuLabel) menuLabel.textContent = 'Menu';
    document.body.style.overflow = '';
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      if (menu.hidden) openMenu(); else closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var navLinks = $$('.site-nav a');
  var sectionIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sectionIds.forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
  }

  /* ---------- Origin marquee: seamless loop ---------- */
  var track = $('.origin-track');
  if (track && !reduce) {
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    });
  }

  /* ---------- Draggable rails (gallery + films) ---------- */
  function makeDraggable(rail) {
    var isDown = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      isDown = true; moved = false;
      startX = e.clientX; startLeft = rail.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!isDown) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5 && !moved) { moved = true; rail.classList.add('is-dragging'); }
      if (moved) rail.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove('is-dragging');
    });
    rail.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
  }
  var galleryRail = $('[data-gallery-rail]');
  var filmsRail = $('[data-films-rail]');
  if (galleryRail) makeDraggable(galleryRail);
  if (filmsRail) makeDraggable(filmsRail);
  $$('.gallery-rail img, .films-rail img').forEach(function (img) { img.setAttribute('draggable', 'false'); });

  function railStep(rail) { return Math.max(320, rail.clientWidth * 0.6); }
  function bindArrows(prevSel, nextSel, rail) {
    var prev = $(prevSel), next = $(nextSel);
    if (!rail) return;
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -railStep(rail), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: railStep(rail), behavior: 'smooth' }); });
  }
  bindArrows('[data-gallery-prev]', '[data-gallery-next]', galleryRail);
  bindArrows('[data-films-prev]', '[data-films-next]', filmsRail);

  /* ---------- Film still 3D tilt ---------- */
  if (finePointer && !reduce) {
    $$('.film-still, .hl-img').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateY(' + (px * 9).toFixed(2) + 'deg) rotateX(' + (-py * 9).toFixed(2) + 'deg) scale(1.02)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Testimonials carousel ---------- */
  var quotes = $$('[data-quote]');
  var dots = $$('[data-quote-dot]');
  var qi = 0, qTimer = null;
  quotes.forEach(function (q) { q.hidden = false; }); // visibility handled by .is-active
  function showQuote(n) {
    qi = (n + quotes.length) % quotes.length;
    quotes.forEach(function (q, i) { q.classList.toggle('is-active', i === qi); q.setAttribute('aria-hidden', String(i !== qi)); });
    dots.forEach(function (d, i) {
      d.classList.toggle('is-active', i === qi);
      d.setAttribute('aria-selected', String(i === qi));
    });
  }
  function startQuotes() {
    if (reduce || quotes.length < 2) return;
    clearInterval(qTimer);
    qTimer = setInterval(function () { showQuote(qi + 1); }, 7000);
  }
  var quoteBox = $('[data-quotes]');
  if (quotes.length) {
    showQuote(0);
    $$('[data-quote-prev]').forEach(function (b) { b.addEventListener('click', function () { showQuote(qi - 1); startQuotes(); }); });
    $$('[data-quote-next]').forEach(function (b) { b.addEventListener('click', function () { showQuote(qi + 1); startQuotes(); }); });
    dots.forEach(function (d) {
      d.addEventListener('click', function () { showQuote(parseInt(d.getAttribute('data-quote-dot'), 10)); startQuotes(); });
    });
    if (quoteBox) {
      quoteBox.addEventListener('mouseenter', function () { clearInterval(qTimer); });
      quoteBox.addEventListener('mouseleave', startQuotes);
    }
    startQuotes();
  }

  /* ---------- Hero video pause / play ---------- */
  var heroVideo = $('.hero-video');
  var toggle = $('[data-video-toggle]');
  if (toggle && heroVideo) {
    var icon = $('.video-toggle-icon', toggle);
    var label = $('.video-toggle-label', toggle);
    toggle.addEventListener('click', function () {
      var paused = heroVideo.paused;
      if (paused) { heroVideo.play().catch(function () {}); } else { heroVideo.pause(); }
      var nowPaused = !paused;
      icon.classList.toggle('is-paused', nowPaused);
      label.textContent = nowPaused ? 'Play film' : 'Pause film';
      toggle.setAttribute('aria-label', nowPaused ? 'Play background video' : 'Pause background video');
    });
    if (reduce) { heroVideo.pause(); icon.classList.add('is-paused'); label.textContent = 'Play film'; }
  }

  /* ---------- Showreel modal ---------- */
  var reel = $('[data-reel-modal]');
  var reelVideo = reel ? $('.reel-video', reel) : null;
  var reelName = reel ? $('[data-reel-name]', reel) : null;
  var lastFocus = null;
  function openReel(title) {
    if (!reel) return;
    lastFocus = document.activeElement;
    reelName.textContent = title || 'Showreel';
    reel.hidden = false;
    document.body.style.overflow = 'hidden';
    try { reelVideo.currentTime = 0; } catch (err) {}
    reelVideo.play().catch(function () {});
    var closeBtn = $('.reel-close', reel);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeReel() {
    if (!reel || reel.hidden) return;
    reelVideo.pause();
    reel.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open-reel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openReel(btn.getAttribute('data-film') || 'Showreel');
    });
  });
  if (reel) {
    $$('[data-reel-close]', reel).forEach(function (el) { el.addEventListener('click', closeReel); });
  }

  /* ---------- Keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeReel(); closeMenu(); }
  });

  /* ---------- Back to top ---------- */
  $$('[data-to-top]').forEach(function (b) {
    b.addEventListener('click', function () { smoothTo(0, 1200); });
  });

  /* ---------- Footer year (in copyright if needed) ---------- */
  var copy = $('.footer-base p');
  if (copy && !/MMXXVI/.test(copy.textContent)) copy.textContent = '© ' + new Date().getFullYear() + ' Velvet Theory Films';
})();
