/* Velvet Theory Films, Offer 2
   Intro · floating nav · embedded reel controls · animated package price
   · three-step booking with commitment · WhatsApp and payment hand-off
   · testimonials · lightbox · optional Meta Pixel + UTM */
(function () {
  'use strict';

  /* ================= CONFIG (edit these) ================= */
  var CONFIG = {
    whatsappNumber: '910000000000',   // country code + number, digits only
    callNumber: '+910000000000',
    instagramUrl: 'https://instagram.com/velvettheoryfilms',
    instagramHandle: '@velvettheoryfilms',
    paymentLink: '',                  // e.g. a Razorpay payment link. Empty = hide payment button
    offerEndsAt: '',                  // e.g. '2027-03-31T23:59:00+05:30'. Empty = no countdown
    metaPixelId: '',                  // e.g. '1234567890'. Empty = no pixel
    packages: {
      sixhr:   { label: 'Six hours', name: 'Six hours', price: 35000,  display: '35,000',    cover: 'Six hours of coverage. A focused golden-hour story at one or two locations.' },
      fullday: { label: 'Full day',  name: 'Full day',  price: 50000,  display: '50,000',    cover: 'One complete day, unhurried, across several locations and outfits.' },
      twodays: { label: 'Two days',  name: 'Two days',  price: 100000, display: '1,00,000',  cover: 'Two full days of story, travel between scenes and every change of light.' }
    }
  };
  /* ======================================================== */

  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---------- Tracking ---------- */
  function track(name, params) {
    try {
      if (typeof window.fbq === 'function') {
        var std = name === 'lead' ? 'Lead' : (/^wa_|^call_|^whatsapp/.test(name) ? 'Contact' : null);
        if (std) window.fbq('track', std, params || {});
        window.fbq('trackCustom', name, params || {});
      }
    } catch (err) { /* never break the page */ }
  }
  if (CONFIG.metaPixelId) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  /* ---------- UTM (kept for the session) ---------- */
  var qs = new URLSearchParams(window.location.search);
  var utm = { source: qs.get('utm_source') || '', campaign: qs.get('utm_campaign') || '', medium: qs.get('utm_medium') || '' };
  try {
    if (utm.source || utm.campaign) sessionStorage.setItem('vt2_utm', JSON.stringify(utm));
    else { var saved = JSON.parse(sessionStorage.getItem('vt2_utm') || 'null'); if (saved) utm = saved; }
  } catch (err) {}

  /* ---------- Intro curtain ---------- */
  var intro = $('#intro');
  var hideIntro = function () { intro.classList.add('is-done'); };
  intro.addEventListener('click', hideIntro);
  setTimeout(hideIntro, 1900);

  /* ---------- Mobile sheet ---------- */
  var menuBtn = $('#menuBtn'), sheet = $('#sheet');
  var setSheet = function (open) {
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', function () { setSheet(sheet.hidden); });
  $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { setSheet(false); }); });

  /* ---------- Reveal ---------- */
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

  /* ---------- Scroll: parallax + nav state ---------- */
  var parallaxEls = $$('[data-parallax]').map(function (el) { return { el: el, k: parseFloat(el.getAttribute('data-parallax')) }; });
  var ticking = false;
  function onScroll() {
    var vh = window.innerHeight;
    if (!reduce) {
      parallaxEls.forEach(function (p) {
        var r = p.el.parentElement.getBoundingClientRect();
        var center = r.top + r.height / 2 - vh / 2;
        p.el.style.translate = '0 ' + (center * p.k).toFixed(1) + 'px';
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Magnetic buttons + card tilt (fine pointers) ---------- */
  if (fine && !reduce) {
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.22) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.32) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
    $$('[data-tilt]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateY(' + (px * 8).toFixed(2) + 'deg) rotateX(' + (-py * 8).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- Showreel: embedded custom player ---------- */
  var player = $('#player'), vid = $('#reelVid');
  var playBtn = $('#playBtn'), playBig = $('#playBig'), muteBtn = $('#muteBtn'), fsBtn = $('#fsBtn');
  var progress = $('#progress'), progFill = $('#progFill'), timeEl = $('#time');
  player.classList.add('is-paused');
  var fmtTime = function (s) {
    if (!isFinite(s)) return '0:00';
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  };
  var togglePlay = function () {
    if (vid.paused) { vid.play().catch(function () {}); track('showreel_play', {}); }
    else vid.pause();
  };
  vid.addEventListener('play', function () { player.classList.remove('is-paused'); });
  vid.addEventListener('pause', function () { player.classList.add('is-paused'); });
  vid.addEventListener('ended', function () { player.classList.add('is-paused'); });
  vid.addEventListener('timeupdate', function () {
    var p = vid.duration ? vid.currentTime / vid.duration : 0;
    progFill.style.width = (p * 100).toFixed(2) + '%';
    progress.style.setProperty('--p', (p * progress.clientWidth).toFixed(1) + 'px');
    progress.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    timeEl.textContent = fmtTime(vid.currentTime);
  });
  vid.addEventListener('loadedmetadata', function () { timeEl.textContent = fmtTime(vid.duration); });
  vid.addEventListener('volumechange', function () { player.classList.toggle('is-muted', vid.muted); muteBtn.setAttribute('aria-label', vid.muted ? 'Unmute' : 'Mute'); });
  player.addEventListener('click', function (e) {
    if (e.target.closest('.player__bar') || e.target.closest('.player__tag')) return;
    togglePlay();
  });
  playBig.addEventListener('click', function (e) { e.stopPropagation(); togglePlay(); });
  playBtn.addEventListener('click', function (e) { e.stopPropagation(); togglePlay(); });
  muteBtn.addEventListener('click', function (e) { e.stopPropagation(); vid.muted = !vid.muted; });
  fsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (document.fullscreenElement) document.exitFullscreen && document.exitFullscreen();
    else (player.requestFullscreen || player.webkitRequestFullscreen || function () {}).call(player);
  });
  var seek = function (clientX) {
    var r = progress.getBoundingClientRect();
    var p = clamp((clientX - r.left) / r.width, 0, 1);
    if (vid.duration) vid.currentTime = p * vid.duration;
  };
  var dragging = false;
  progress.addEventListener('pointerdown', function (e) { e.stopPropagation(); dragging = true; seek(e.clientX); });
  window.addEventListener('pointermove', function (e) { if (dragging) seek(e.clientX); });
  window.addEventListener('pointerup', function () { dragging = false; });
  progress.addEventListener('keydown', function (e) {
    if (!vid.duration) return;
    if (e.key === 'ArrowRight') vid.currentTime = Math.min(vid.duration, vid.currentTime + 5);
    if (e.key === 'ArrowLeft') vid.currentTime = Math.max(0, vid.currentTime - 5);
  });

  /* ---------- Lightbox ---------- */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var openLb = function (src, cap) {
    lbImg.src = src; lbImg.alt = cap || ''; lbCap.innerHTML = cap || '';
    lb.hidden = false; document.body.style.overflow = 'hidden';
    $('.lb__x', lb).focus({ preventScroll: true });
  };
  var closeLb = function () { if (lb.hidden) return; lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; };
  $$('[data-lb]').forEach(function (f) { f.addEventListener('click', function () { openLb(f.getAttribute('data-lb'), f.getAttribute('data-cap')); }); });
  $$('[data-lb-close]', lb).forEach(function (el) { el.addEventListener('click', closeLb); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeLb(); setSheet(false); } });

  /* ---------- Packages: tabs, animated price, wizard sync ---------- */
  var state = { pkg: 'fullday', city: '', date: '', story: '', name: '', phone: '', email: '' };
  var tabs = $$('.tab');
  var offName = $('#offName'), offAmount = $('#offAmount'), offNote = $('#offNote'), covText = $('#covText');
  var choices = $$('[data-choose]');
  var offBook = $('#offBook');
  var rvPkg = $('#rvPkg');
  var amountTween = null;

  var fmtINR = function (n) {
    var s = String(Math.round(n)), last3 = s.slice(-3), rest = s.slice(0, -3);
    return rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3;
  };
  var tweenAmount = function (to) {
    var from = parseInt(String(offAmount.textContent).replace(/,/g, ''), 10) || 0;
    if (reduce) { offAmount.textContent = fmtINR(to); return; }
    cancelAnimationFrame(amountTween);
    var t0 = performance.now(), dur = 650;
    (function step(now) {
      var p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 4);
      offAmount.textContent = fmtINR(from + (to - from) * e);
      if (p < 1) amountTween = requestAnimationFrame(step);
    })(t0);
  };

  function waLink(text) { return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text); }
  function bookingMessage() {
    var p = CONFIG.packages[state.pkg];
    var lines = ["Hi Velvet Theory Films, I'd like to reserve a pre-wedding film."];
    lines.push('Package: ' + p.name + ' (₹' + p.display + ')');
    if (state.name) lines.push('Name: ' + state.name);
    if (state.phone) lines.push('WhatsApp: ' + state.phone);
    if (state.city) lines.push('City: ' + state.city);
    if (state.date) lines.push('Preferred date: ' + state.date);
    if (state.story) lines.push('Our story: ' + state.story);
    if (utm.campaign) lines.push('(campaign: ' + utm.campaign + ')');
    return lines.join('\n');
  }
  function quickMessage() {
    var p = CONFIG.packages[state.pkg];
    return "Hi Velvet Theory Films, I'm interested in the " + p.name + " pre-wedding package (₹" + p.display + ").";
  }
  function refreshLinks() {
    $$('[data-wa]').forEach(function (a) { a.setAttribute('href', waLink(quickMessage())); });
    var rvPkgText = CONFIG.packages[state.pkg].name + ' · ₹' + CONFIG.packages[state.pkg].display;
    rvPkg.textContent = rvPkgText;
  }

  function setPackage(key) {
    var p = CONFIG.packages[key];
    if (!p) return;
    state.pkg = key;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-pkg') === key;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
    });
    choices.forEach(function (c) { c.setAttribute('aria-checked', String(c.getAttribute('data-choose') === key)); });
    offAmount.classList.add('is-swap');
    setTimeout(function () {
      offName.textContent = p.name;
      offNote.textContent = p.cover;
      covText.textContent = p.cover;
      tweenAmount(p.price);
      offAmount.classList.remove('is-swap');
    }, reduce ? 0 : 220);
    offBook.setAttribute('data-book', key);
    refreshLinks();
    track('view_package_' + key, { value: p.price, currency: 'INR' });
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setPackage(t.getAttribute('data-pkg')); }); });
  choices.forEach(function (c) { c.addEventListener('click', function () { setPackage(c.getAttribute('data-choose')); }); });
  offBook.addEventListener('click', function () {
    setPackage(offBook.getAttribute('data-book') || state.pkg);
    goStep(1);
  });

  /* ---------- Countdown (only when a real end date is configured) ---------- */
  var cd = $('#countdown'), cdText = $('#cdText');
  if (CONFIG.offerEndsAt) {
    var end = new Date(CONFIG.offerEndsAt).getTime();
    if (!isNaN(end) && end > Date.now()) {
      cd.hidden = false;
      var tick = function () {
        var left = end - Date.now();
        if (left <= 0) { cd.hidden = true; clearInterval(cdTimer); return; }
        var d = Math.floor(left / 86400000), h = Math.floor(left / 3600000) % 24;
        var m = Math.floor(left / 60000) % 60, s = Math.floor(left / 1000) % 60;
        cdText.textContent = d + 'd ' + String(h).padStart(2, '0') + 'h ' + String(m).padStart(2, '0') + 'm ' + String(s).padStart(2, '0') + 's';
      };
      var cdTimer = setInterval(tick, 1000);
      tick();
    }
  }

  /* ---------- Booking wizard ---------- */
  var wizard = $('#wizard');
  var steps = $$('.wstep', wizard);
  var stepper = $$('#stepper li');
  var form = $('#bookForm');
  var wdone = $('#wdone');
  var current = 1;

  function goStep(n) {
    current = n;
    steps.forEach(function (s) {
      var on = parseInt(s.getAttribute('data-step'), 10) === n;
      s.hidden = !on;
      s.classList.toggle('is-on', on);
    });
    stepper.forEach(function (li, i) {
      li.classList.toggle('is-on', i + 1 === n);
      li.classList.toggle('is-done', i + 1 < n);
    });
    wdone.hidden = true;
    var target = $('#reserve');
    if (target && window.scrollY > target.offsetTop + 200) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  function validateNames() {
    var ok = true;
    var name = $('#fName'), phone = $('#fPhone'), email = $('#fEmail');
    var mark = function (input, msg) {
      var wrap = input.closest('.fld');
      wrap.classList.toggle('is-invalid', !!msg);
      $('.err', wrap).textContent = msg || '';
      if (msg) ok = false;
    };
    mark(name, name.value.trim().length < 2 ? 'Please enter your name.' : '');
    var digits = phone.value.replace(/\D/g, '');
    mark(phone, digits.length < 10 || digits.length > 13 ? 'Enter a WhatsApp number with country code.' : '');
    if (email.value.trim()) mark(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? '' : 'Enter a valid email, or leave it empty.');
    return ok;
  }

  $$('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (current === 1) {
        goStep(2);
      } else if (current === 2) {
        var city = $('#fCity'), wrap = city.closest('.fld');
        var bad = !city.value.trim();
        wrap.classList.toggle('is-invalid', bad);
        if (bad) { city.focus(); return; }
        state.city = city.value.trim();
        state.date = $('#fDate').value;
        state.story = $('#fStory').value.trim();
        goStep(3);
        refreshReview();
        $('#fName').focus({ preventScroll: true });
      }
    });
  });
  $$('[data-back]').forEach(function (b) { b.addEventListener('click', function () { goStep(current - 1); }); });

  function refreshReview() {
    $('#rvCity').textContent = state.city || ($('#fCity').value.trim() || 'Not set');
    var d = $('#fDate').value;
    $('#rvDate').textContent = d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Open to suggestion';
  }
  $('#fDate').addEventListener('change', function () { state.date = this.value; });
  $('#fCity').addEventListener('input', function () { state.city = this.value.trim(); refreshReview(); });
  ['fName', 'fPhone', 'fEmail'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { this.closest('.fld').classList.remove('is-invalid'); });
  });
  $('#fAgree').addEventListener('change', function () { $('#agreeErr').textContent = ''; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = validateNames();
    var agreed = $('#fAgree').checked;
    $('#agreeErr').textContent = agreed ? '' : 'Please tick the box to reserve your date.';
    if (!ok || !agreed) {
      var bad = form.querySelector('.is-invalid input');
      if (bad) bad.focus();
      return;
    }
    state.name = $('#fName').value.trim();
    state.phone = $('#fPhone').value.trim();
    state.email = $('#fEmail').value.trim();

    var p = CONFIG.packages[state.pkg];
    track('lead', { package: p.name, value: p.price, currency: 'INR', city: state.city, utm_campaign: utm.campaign });

    var message = bookingMessage();
    var url = waLink(message);

    steps.forEach(function (s) { s.hidden = true; });
    stepper.forEach(function (li) { li.classList.add('is-done'); li.classList.remove('is-on'); });
    $('#doneName').textContent = state.name.split(' ')[0] || 'friend';
    $('#doneWa').setAttribute('href', url);
    var pay = $('#donePay');
    if (CONFIG.paymentLink) { pay.hidden = false; pay.setAttribute('href', CONFIG.paymentLink); }
    else pay.hidden = true;
    wdone.hidden = false;
    window.open(url, '_blank', 'noopener');
  });

  /* ---------- Voices carousel ---------- */
  var voices = $$('.voice'), dots = $$('.dotbtn');
  var vi = 0, vTimer = null;
  var showVoice = function (n) {
    vi = (n + voices.length) % voices.length;
    voices.forEach(function (v, i) { v.classList.toggle('is-on', i === vi); });
    dots.forEach(function (d, i) { d.classList.toggle('is-on', i === vi); });
  };
  var startVoices = function () {
    if (reduce) return;
    clearInterval(vTimer);
    vTimer = setInterval(function () { showVoice(vi + 1); }, 7000);
  };
  dots.forEach(function (d) { d.addEventListener('click', function () { showVoice(parseInt(d.getAttribute('data-v'), 10)); startVoices(); }); });
  showVoice(0);
  startVoices();

  /* ---------- Links: WhatsApp, call, Instagram ---------- */
  $$('[data-call]').forEach(function (a) { a.setAttribute('href', 'tel:' + CONFIG.callNumber); });
  var ig = $('#igLink');
  if (ig) { ig.setAttribute('href', CONFIG.instagramUrl); $('span', ig).textContent = CONFIG.instagramHandle; }
  $$('[data-wa]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      track('wa_click', { package: state.pkg });
      window.open(waLink(quickMessage()), '_blank', 'noopener');
    });
  });
  $$('[data-event]').forEach(function (el) {
    el.addEventListener('click', function () { track(el.getAttribute('data-event'), { package: state.pkg }); });
  });
  $$('[data-call]').forEach(function (a) { a.addEventListener('click', function () { track('call_click', {}); }); });


  /* ================= CREATIVE LAYER ================= */

  /* Split headlines into words that rise through a mask */
  var splitEls = $$('[data-split]');
  var wordIdx = 0;
  function splitNode(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'w';
          var inner = document.createElement('span'); inner.textContent = part;
          inner.style.transitionDelay = (wordIdx++ * 80) + 'ms';
          w.appendChild(inner); frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) { splitNode(n); }
    });
  }
  splitEls.forEach(function (el) { wordIdx = 0; splitNode(el); el.classList.add('split'); });
  var splitIO = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); splitIO.unobserve(en.target); } });
  }, { threshold: 0.3 }) : null;
  splitEls.forEach(function (el) { if (splitIO) splitIO.observe(el); else el.classList.add('is-in'); });

  /* Frames: clip-wipe reveal */
  /* Observe the grid, not the clipped frames: a clip-path hides the
     frame from IntersectionObserver, so it would never trigger. */
  var clipEls = $$('.frame');
  clipEls.forEach(function (f) { f.classList.add('clip'); });
  var revealGrid = function (grid) {
    $$('.frame', grid).forEach(function (f) { f.classList.add('is-in'); });
  };
  var grids = $$('.stagger');
  if ('IntersectionObserver' in window && !reduce) {
    var clipIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { revealGrid(en.target); clipIO.unobserve(en.target); } });
    }, { threshold: 0.12 });
    grids.forEach(function (g) { clipIO.observe(g); });
  } else { grids.forEach(revealGrid); }

  /* Scroll progress + pinned horizontal strip */
  var progbar = $('#progbar'), hs = $('.hstrip'), ht = $('#hTrack');
  function onCreativeScroll() {
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    progbar.style.transform = 'scaleX(' + (max > 0 ? clamp(window.scrollY / max, 0, 1) : 0).toFixed(4) + ')';
    if (hs && ht && !reduce) {
      var r = hs.getBoundingClientRect();
      var travel = hs.offsetHeight - vh;
      var p = travel > 0 ? clamp(-r.top / travel, 0, 1) : 0;
      var dist = Math.max(0, ht.scrollWidth - window.innerWidth);
      ht.style.setProperty('--x', (-p * dist).toFixed(1) + 'px');
    }
  }
  window.addEventListener('scroll', onCreativeScroll, { passive: true });
  window.addEventListener('resize', onCreativeScroll);
  onCreativeScroll();

  /* Hero spotlight, custom cursor, magnetic CTAs (fine pointers only) */
  if (fine && !reduce) {
    root.classList.add('has-cursor');
    var hero = $('.hero');
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    var cur = $('#cursor'), mx = -100, my = -100, cx = -100, cy = -100;
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY; cur.classList.add('is-live');
    }, { passive: true });
    (function loop() {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
    var hotSel = 'a,button,.frame,.hframe,.tab,.choice,.ptile,.fs,.voice,.dotbtn,summary';
    document.addEventListener('pointerover', function (e) { if (e.target.closest && e.target.closest(hotSel)) cur.classList.add('is-hot'); });
    document.addEventListener('pointerout', function (e) { if (e.target.closest && e.target.closest(hotSel)) cur.classList.remove('is-hot'); });
    document.addEventListener('pointerleave', function () { cur.classList.remove('is-live'); });

    $$('.btn:not(.magnetic), .pillbar__cta').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.2) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }


  /* Sticky booking bar: show after the cover, hide while the booking form is on screen */
  var sticky = $('#stickybar'), reserveEl = $('#reserve'), heroEl = $('.hero');
  var stickyTick = false;
  function updateSticky() {
    var pastHero = window.scrollY > heroEl.offsetHeight * 0.8;
    var r = reserveEl.getBoundingClientRect();
    var inReserve = r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3;
    sticky.classList.toggle('is-show', pastHero && !inReserve);
    stickyTick = false;
  }
  window.addEventListener('scroll', function () { if (!stickyTick) { stickyTick = true; requestAnimationFrame(updateSticky); } }, { passive: true });
  updateSticky();
  /* ================= END CREATIVE LAYER ================= */

  /* ---------- Init ---------- */
  setPackage('fullday');
  refreshLinks();
  goStep(1);
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
