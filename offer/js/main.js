/* Velvet Theory Films: offer funnel
   Package selection · live total · WhatsApp deep links · call tracking
   · validated lead form · UTM capture · optional Meta Pixel · modals */
(function () {
  'use strict';

  /* ================= CONFIG (edit these) ================= */
  var CONFIG = {
    whatsappNumber: '910000000000',     // country code + number, digits only, no +
    callNumber: '+910000000000',        // used by tel: links
    metaPixelId: '',                    // e.g. '1234567890'. Leave empty to disable
    packages: {
      sixhr:   { label: 'Six Hours',  price: 35000,  display: '₹35,000',   select: 'Six Hours' },
      fullday: { label: 'Full Day',   price: 50000,  display: '₹50,000',   select: 'Full Day' },
      twodays: { label: 'Two Days',   price: 100000, display: '₹1,00,000', select: 'Two Days' }
    }
  };
  /* ======================================================== */

  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Tracking ---------- */
  function track(event, params) {
    if (!event) return;
    try {
      if (typeof window.fbq === 'function') {
        var stdName = null;
        if (event === 'lead') stdName = 'Lead';
        else if (/^whatsapp|^call/.test(event)) stdName = 'Contact';
        if (stdName) window.fbq('track', stdName, params || {});
        window.fbq('trackCustom', event, params || {});
      }
    } catch (err) { /* tracking must never break the page */ }
  }

  if (CONFIG.metaPixelId) {
    /* Standard Meta Pixel base code */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  /* ---------- UTM capture (ads traffic source) ---------- */
  var qs = new URLSearchParams(window.location.search);
  var utm = {
    source: qs.get('utm_source') || '',
    campaign: qs.get('utm_campaign') || '',
    medium: qs.get('utm_medium') || ''
  };
  try {
    if (utm.source || utm.campaign) sessionStorage.setItem('vt_utm', JSON.stringify(utm));
    else {
      var saved = JSON.parse(sessionStorage.getItem('vt_utm') || 'null');
      if (saved) utm = saved;
    }
  } catch (err) { /* private mode */ }
  $('#fUtmSource').value = utm.source;
  $('#fUtmCampaign').value = utm.campaign;
  $('#fUtmMedium').value = utm.medium;

  /* ---------- Package state + live total ---------- */
  var state = { pkg: 'fullday', extras: [] };
  var pkgCards = $$('.pkg');
  var segBtns = $$('[data-seg]');
  var sumPkg = $('#sumPkg'), sumPrice = $('#sumPrice'), sumNote = $('#sumNote');
  var fPackage = $('#fPackage'), fExtras = $('#fExtras'), fSel = $('#fPkgSel');

  function fmt(n) { return '₹' + n.toLocaleString('en-IN'); }

  function waLink(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }
  function currentMessage(context) {
    var p = CONFIG.packages[state.pkg];
    var lines = ["Hi Velvet Theory Films, I'd like to book a pre-wedding film."];
    lines.push('Package: ' + p.label + ' (' + p.display + ')');
    if (state.extras.length) lines.push('Add-ons to quote: ' + state.extras.join(', '));
    if (context === 'form') {
      var name = $('#fName').value.trim();
      var city = $('#fCity').value.trim();
      var date = $('#fDate').value;
      if (name) lines.push('Name: ' + name);
      if (city) lines.push('City: ' + city);
      if (date) lines.push('Preferred date: ' + date);
      var msg = $('#fMsg').value.trim();
      if (msg) lines.push('Story: ' + msg);
    }
    if (utm.campaign) lines.push('(from campaign: ' + utm.campaign + ')');
    return lines.join('\n');
  }
  function refreshWaLinks() {
    $$('[data-wa]').forEach(function (a) { a.setAttribute('href', waLink(currentMessage('quick'))); });
  }

  function setPackage(key, opts) {
    if (!CONFIG.packages[key]) return;
    state.pkg = key;
    var p = CONFIG.packages[key];

    pkgCards.forEach(function (c) {
      var on = c.getAttribute('data-pkg') === key;
      c.setAttribute('aria-checked', String(on));
      var pick = $('.pkg__pick', c);
      if (pick) pick.textContent = on ? 'Selected' : 'Select';
    });
    segBtns.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-seg') === key)); });

    // total swap animation
    sumPkg.textContent = p.label;
    sumPrice.classList.add('is-swap');
    setTimeout(function () { sumPrice.textContent = p.display; sumPrice.classList.remove('is-swap'); }, reduce ? 0 : 220);

    fPackage.value = p.label;
    fSel.value = p.select;
    refreshWaLinks();
    if (!(opts && opts.silent)) track('view_package_' + key, { value: p.price, currency: 'INR' });
  }

  pkgCards.forEach(function (c) {
    c.addEventListener('click', function () { setPackage(c.getAttribute('data-pkg')); });
  });
  segBtns.forEach(function (b) {
    b.addEventListener('click', function () { setPackage(b.getAttribute('data-seg')); });
  });
  fSel.addEventListener('change', function () {
    var key = fSel.value === 'Six Hours' ? 'sixhr' : fSel.value === 'Two Days' ? 'twodays' : 'fullday';
    setPackage(key, { silent: true });
  });

  /* ---------- Extras (customisation) ---------- */
  $$('input[name="extra"]').forEach(function (cb) {
    cb.addEventListener('change', function () {
      state.extras = $$('input[name="extra"]:checked').map(function (x) { return x.value; });
      fExtras.value = state.extras.join(', ');
      sumNote.textContent = state.extras.length
        ? 'Add-ons selected: ' + state.extras.join(', ') + '. We quote these on WhatsApp.'
        : 'Extras are quoted separately. We confirm them on WhatsApp.';
      refreshWaLinks();
    });
  });

  /* ---------- Booking jump: sync form package ---------- */
  $$('[data-book-jump]').forEach(function (a) {
    a.addEventListener('click', function () { refreshWaLinks(); });
  });

  /* ---------- WhatsApp + call tracking ---------- */
  $$('[data-wa]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var ctx = a.getAttribute('data-wa');
      var text = currentMessage(ctx === 'form-side' ? 'quick' : 'quick');
      var eventName = a.getAttribute('data-event') || ('whatsapp_' + ctx);
      track('whatsapp_click', { source: ctx, package: state.pkg });
      track(eventName, { package: state.pkg });
      window.open(waLink(text), '_blank', 'noopener');
    });
  });
  $$('[data-call]').forEach(function (a) {
    a.setAttribute('href', 'tel:' + CONFIG.callNumber);
    a.addEventListener('click', function () {
      track('call_click', { package: state.pkg });
      track(a.getAttribute('data-event') || 'call', {});
    });
  });
  $$('[data-event]').forEach(function (a) {
    if (a.hasAttribute('data-wa') || a.hasAttribute('data-call')) return;
    a.addEventListener('click', function () { track(a.getAttribute('data-event')); });
  });

  /* ---------- Form ---------- */
  var form = $('#leadForm');
  var formOk = $('#formOk');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function phoneDigits(v) { return v.replace(/[^\d]/g, ''); }
  function markField(input, msg) {
    var wrap = input.closest('.field');
    if (!wrap) return true;
    var err = $('.err', wrap);
    wrap.classList.toggle('is-invalid', !!msg);
    if (err) err.textContent = msg || '';
    return !msg;
  }
  function validate() {
    var ok = true;
    var name = $('#fName'), phone = $('#fPhone'), email = $('#fEmail');
    ok = markField(name, name.value.trim().length < 2 ? 'Please enter your name.' : '') && ok;
    var d = phoneDigits(phone.value);
    ok = markField(phone, d.length < 10 || d.length > 13 ? 'Enter a valid WhatsApp number with country code.' : '') && ok;
    if (email.value.trim()) ok = markField(email, emailRe.test(email.value.trim()) ? '' : 'Enter a valid email, or leave it empty.') && ok;
    return ok;
  }
  form.querySelectorAll('input, select, textarea').forEach(function (el) {
    el.addEventListener('input', function () { refreshWaLinks(); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var bad = form.querySelector('.is-invalid input');
      if (bad) bad.focus();
      return;
    }
    var p = CONFIG.packages[state.pkg];
    var leadData = {
      package: p.label,
      value: p.price,
      currency: 'INR',
      city: $('#fCity').value.trim(),
      utm_campaign: utm.campaign,
      utm_source: utm.source
    };
    track('lead', leadData);

    var text = currentMessage('form');
    var url = waLink(text);
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Opening WhatsApp…';
    window.open(url, '_blank', 'noopener');
    formOk.hidden = false;
    setTimeout(function () { btn.disabled = false; btn.textContent = 'Send and open WhatsApp'; }, 4000);
    formOk.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  });

  /* ---------- Top bar solid on scroll ---------- */
  var top = $('.top');
  var onScroll = function () { top.classList.toggle('is-solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile dock after hero ---------- */
  var dock = $('#dock');
  var hero = $('.hero');
  if ('IntersectionObserver' in window && hero) {
    new IntersectionObserver(function (en) {
      dock.classList.toggle('is-on', !en[0].isIntersecting);
    }, { threshold: 0.2 }).observe(hero);
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Magnetic primary buttons ---------- */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.2) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  function openLb(src, cap) {
    lbImg.src = src; lbImg.alt = cap || ''; lbCap.innerHTML = cap || '';
    lb.hidden = false; document.body.style.overflow = 'hidden';
    $('.lb__x', lb).focus({ preventScroll: true });
  }
  function closeLb() { if (lb.hidden) return; lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
  $$('[data-lb]').forEach(function (t) {
    t.addEventListener('click', function () { openLb(t.getAttribute('data-lb'), t.getAttribute('data-cap')); });
  });
  $$('[data-lb-close]', lb).forEach(function (el) { el.addEventListener('click', closeLb); });

  /* ---------- Showreel modal ---------- */
  var reel = $('#reelModal'), reelVideo = $('#reelVideo');
  function openReel() {
    reel.hidden = false; document.body.style.overflow = 'hidden';
    try { reelVideo.currentTime = 0; } catch (err) {}
    reelVideo.play().catch(function () {});
    track('showreel_play', {});
    $('.reel-modal__x', reel).focus({ preventScroll: true });
  }
  function closeReel() {
    if (reel.hidden) return;
    reelVideo.pause(); reel.hidden = true; document.body.style.overflow = '';
  }
  $$('[data-reel-open]').forEach(function (b) { b.addEventListener('click', openReel); });
  $$('[data-reel-close]', reel).forEach(function (el) { el.addEventListener('click', closeReel); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeReel(); closeLb(); }
  });

  /* ---------- Init ---------- */
  setPackage('fullday', { silent: true });
  refreshWaLinks();
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
