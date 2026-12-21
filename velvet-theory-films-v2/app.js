/* Velvet Theory Films — v2 interactions */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Preloader ---------- */
  const pre = $('#preloader');
  const hidePre = () => pre && pre.classList.add('is-done');
  window.addEventListener('load', () => setTimeout(hidePre, 900));
  setTimeout(hidePre, 3000);

  /* ---------- Topbar scrolled state ---------- */
  const topbar = $('#topbar');
  const onScroll = () => {
    topbar.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuToggle'), menu = $('#mobileMenu');
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Cursor spotlight ---------- */
  const spot = $('#spotlight');
  let sx = 0, sy = 0, tx = 0, ty = 0;
  window.addEventListener('pointermove', (e) => {
    tx = e.clientX; ty = e.clientY; spot.style.opacity = 1;
  });
  (function loopSpot() {
    sx += (tx - sx) * 0.12; sy += (ty - sy) * 0.12;
    spot.style.transform = `translate(${sx}px, ${sy}px)`;
    requestAnimationFrame(loopSpot);
  })();

  /* ---------- Magnetic buttons ---------- */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Image tilt (3D) ---------- */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) scale(1.02)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Split headline into characters ---------- */
  function splitNode(node) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'word';
          Array.from(p).forEach((c, i) => {
            const s = document.createElement('span');
            s.className = 'ch';
            s.style.transitionDelay = `${i * 0.028}s`;
            s.textContent = c;
            w.appendChild(s);
          });
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'SCRIPT') {
        splitNode(child);
      }
    });
  }
  $$('[data-split]').forEach((el) => {
    if (reduce) return;
    splitNode(el);
    // stagger each word a bit for rhythm
    $$('.word', el).forEach((w, i) => { w.style.transitionDelay = `${i * 0.06}s`; });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealSel = '.reveal-up, [data-reveal], .split, .timeline, .mos, .gitem, .jcard, .footer, .featured-in';
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }) : null;

  $$(revealSel).forEach((el) => {
    // jcard / mos inside sets handled separately
    if (el.classList.contains('mos') && el.closest('.mosaic__set:not(.is-active)')) return;
    if (io && !reduce) io.observe(el); else el.classList.add('is-in');
  });
  // journal image mask reveal uses .jcard .img-frame — pair with card reveal
  $$('.jcard').forEach((c) => { c.classList.add('is-in'); });

  /* ---------- Hero rotator ---------- */
  const rot = $$('#rotator b');
  let ri = 0;
  if (rot.length && !reduce) {
    setInterval(() => {
      rot[ri].classList.remove('is-active');
      ri = (ri + 1) % rot.length;
      rot[ri].classList.add('is-active');
    }, 2600);
  }

  /* ---------- Counters ---------- */
  const counters = $$('[data-count]');
  const countIO = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count;
      countIO.unobserve(el);
      if (reduce) { el.textContent = end; return; }
      const t0 = performance.now(), dur = 1800;
      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.6 }) : null;
  counters.forEach((c) => countIO ? countIO.observe(c) : (c.textContent = c.dataset.count));

  /* ---------- Gallery: drag + arrows + progress + lightbox ---------- */
  const strip = $('#gallery-strip'), track = $('#gTrack'), bar = $('#gProgress');
  let down = false, startX = 0, startLeft = 0, moved = false;
  strip.addEventListener('pointerdown', (e) => {
    down = true; moved = false; startX = e.clientX; startLeft = strip.scrollLeft;
    strip.classList.add('is-dragging');
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    strip.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => { down = false; strip.classList.remove('is-dragging'); });
  strip.addEventListener('scroll', () => {
    const max = strip.scrollWidth - strip.clientWidth;
    const p = max > 0 ? strip.scrollLeft / max : 0;
    bar.style.transform = `translateX(${p * 400}%)`;
  }, { passive: true });
  const step = () => Math.min(strip.clientWidth * 0.7, 480);
  $('#gPrev').addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#gNext').addEventListener('click', () => strip.scrollBy({ left: step(), behavior: 'smooth' }));

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  const openLb = (src, cap) => {
    lbImg.src = src; lbImg.alt = cap || ''; lbCap.textContent = cap || '';
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
  };
  const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); };
  $$('.gitem').forEach((b) => b.addEventListener('click', () => {
    if (moved) return;
    openLb(b.dataset.full, b.dataset.cap);
  }));
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  /* ---------- Stills mosaic sets ---------- */
  const sets = $$('.mosaic__set');
  let si = 0;
  const setCount = $('#sCount');
  const showSet = (n) => {
    sets.forEach((s, i) => {
      const on = i === n;
      s.classList.toggle('is-active', on);
      if (on) {
        $$('.mos', s).forEach((m, k) => {
          setTimeout(() => m.classList.add('is-in'), reduce ? 0 : k * 160);
        });
      }
    });
    si = n;
    setCount.textContent = `0${n + 1} / 0${sets.length}`;
  };
  $('#sNext').addEventListener('click', () => showSet((si + 1) % sets.length));
  $('#sPrev').addEventListener('click', () => showSet((si - 1 + sets.length) % sets.length));
  showSet(0);
  // auto-cycle when visible
  const mosaic = $('#mosaic');
  let autoT = null;
  const startAuto = () => { if (!autoT && !reduce) autoT = setInterval(() => showSet((si + 1) % sets.length), 5200); };
  const stopAuto = () => { clearInterval(autoT); autoT = null; };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting ? startAuto() : stopAuto()), { threshold: 0.3 }).observe(mosaic);
  }
  mosaic.addEventListener('mouseenter', stopAuto);
  mosaic.addEventListener('mouseleave', startAuto);

  /* ---------- Timeline line draw ---------- */
  // handled by .timeline.is-in via observer

  /* ---------- Packages (data-driven) ---------- */
  const PKG = {
    half: [
      { name: 'The Glimpse', price: '₹65,000', desc: 'A focused golden-hour story.', list: ['3 hours of coverage', 'Up to 2 locations', 'Cinematic film, 2 min', '150 edited stills', 'Online gallery'] },
      { name: 'The Chapter', price: '₹95,000', desc: 'Our most-booked pre-wedding.', list: ['5 hours of coverage', 'Up to 3 locations', 'Cinematic film, 3–4 min', '300 edited stills', 'Printed album, 20 pages', 'Discovery call'], feature: true },
      { name: 'The Novel', price: '₹1,40,000', desc: 'A longer, layered chronicle.', list: ['Full half-day + prep', 'Up to 4 locations', 'Cinematic film, 5 min', '450 edited stills', 'Premium album + box', 'Mood-board session'] }
    ],
    full: [
      { name: 'The Day in Light', price: '₹1,40,000', desc: 'A full day, unhurried.', list: ['8 hours of coverage', 'Up to 4 locations', 'Cinematic film, 3–4 min', '400 edited stills', 'Printed album, 30 pages'] },
      { name: 'The Long Afternoon', price: '₹1,95,000', desc: 'Two days of story and wardrobe.', list: ['Two-day coverage', 'Unlimited locations (city)', 'Cinematic film, 5–6 min', '650 edited stills', 'Premium album + box', 'Trailer cut (60 sec)'], feature: true },
      { name: 'The Season', price: 'Quoted', desc: 'A multi-scene collection.', list: ['Three-day coverage', 'Multi-city planning', 'Two cinematic films', '900+ edited stills', 'Heirloom album set'] }
    ],
    destination: [
      { name: 'Coast & Stillness', price: 'From ₹2,40,000', desc: 'Beaches and sea light.', list: ['Travel within India', '2 days on location', 'Cinematic film, 4 min', '500 edited stills', 'Stay & travel quoted'] },
      { name: 'Heritage Passage', price: 'From ₹3,20,000', desc: 'Forts, temples and palaces.', list: ['Travel within India', '3 days on location', 'Cinematic film, 5 min', '700 edited stills', 'Permits handled'], feature: true },
      { name: 'Beyond Borders', price: 'Quoted', desc: 'International pre-wedding.', list: ['International travel', 'Custom itinerary', 'Two cinematic films', '1000+ edited stills', 'Full logistics support'] }
    ]
  };
  const pkgGrid = $('#pkgGrid');
  const renderPkgs = (key) => {
    pkgGrid.innerHTML = PKG[key].map((p) => `
      <article class="pkg ${p.feature ? 'pkg--feature' : ''} pkg-swap">
        ${p.feature ? '<span class="pkg__corner">Most loved</span>' : ''}
        <span class="pkg__tag">Pre-wedding</span>
        <h3>${p.name}</h3>
        <p class="pkg__desc">${p.desc}</p>
        <div class="pkg__price">${p.price}</div>
        <ul class="pkg__list">${p.list.map((l) => `<li>${l}</li>`).join('')}</ul>
        <a href="#inquire" class="btn ${p.feature ? 'btn--gold' : 'btn--ghost'}" data-pkg="${p.name}">Enquire</a>
      </article>`).join('');
  };
  const toggleBtns = $$('.toggle__btn');
  const thumb = $('#toggleThumb');
  const moveThumb = (btn) => {
    thumb.style.width = btn.offsetWidth + 'px';
    thumb.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  };
  toggleBtns.forEach((b) => b.addEventListener('click', () => {
    toggleBtns.forEach((x) => x.classList.toggle('is-active', x === b));
    moveThumb(b);
    renderPkgs(b.dataset.dur);
  }));
  const activeBtn = toggleBtns.find((b) => b.classList.contains('is-active'));
  moveThumb(activeBtn);
  renderPkgs('half');
  window.addEventListener('resize', () => moveThumb($('.toggle__btn.is-active')));
  // package → prefill inquire
  pkgGrid.addEventListener('click', (e) => {
    const a = e.target.closest('[data-pkg]');
    if (!a) return;
    const sel = $('#fPkg');
    const dur = $('.toggle__btn.is-active').dataset.dur;
    sel.value = dur === 'half' ? 'Half day' : dur === 'full' ? 'Full day' : 'Destination';
    sel.parentElement.classList.add('has-value');
  });

  /* ---------- Films: filter ---------- */
  const filters = $$('.filter');
  const films = $$('.film');
  filters.forEach((f) => f.addEventListener('click', () => {
    filters.forEach((x) => x.classList.toggle('is-active', x === f));
    const cat = f.dataset.filter;
    films.forEach((card) => {
      const show = cat === 'all' || card.dataset.cat === cat;
      if (show) {
        card.classList.remove('is-hidden');
        requestAnimationFrame(() => card.classList.remove('is-out'));
      } else {
        card.classList.add('is-out');
        setTimeout(() => { if (card.classList.contains('is-out')) card.classList.add('is-hidden'); }, 500);
      }
    });
  }));

  /* ---------- Film modal ---------- */
  const modal = $('#filmModal'), fv = $('#filmVideo');
  $$('[data-video]').forEach((b) => b.addEventListener('click', () => {
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    fv.play().catch(() => {});
  }));
  const closeModal = () => { fv.pause(); modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); };
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLb(); closeModal(); setMenu(false); }
  });

  /* ---------- Testimonials ---------- */
  const testis = $$('.testi'), dots = $('#testiDots');
  let ti = 0, tAuto;
  testis.forEach((_, i) => {
    const d = document.createElement('button');
    d.setAttribute('aria-label', `Testimonial ${i + 1}`);
    if (i === 0) d.classList.add('is-active');
    d.addEventListener('click', () => { showTesti(i); restartT(); });
    dots.appendChild(d);
  });
  const showTesti = (n) => {
    testis.forEach((t, i) => t.classList.toggle('is-active', i === n));
    $$('button', dots).forEach((d, i) => d.classList.toggle('is-active', i === n));
    ti = n;
  };
  const restartT = () => {
    clearInterval(tAuto);
    if (!reduce) tAuto = setInterval(() => showTesti((ti + 1) % testis.length), 6500);
  };
  restartT();

  /* ---------- FAQ accordion ---------- */
  $$('.acc').forEach((acc) => {
    const q = $('.acc__q', acc);
    q.addEventListener('click', () => {
      const open = !acc.classList.contains('is-open');
      $$('.acc').forEach((o) => { o.classList.remove('is-open'); $('.acc__q', o).setAttribute('aria-expanded', 'false'); });
      if (open) { acc.classList.add('is-open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Form: floating label + validation ---------- */
  $$('.field input, .field select, .field textarea').forEach((el) => {
    const wrap = el.parentElement;
    const check = () => wrap.classList.toggle('has-value', !!el.value);
    el.addEventListener('input', check);
    el.addEventListener('change', check);
    check();
  });
  const form = $('#inquireForm'), ok = $('#formOk');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = $('#fName'), email = $('#fEmail');
    const setErr = (el, msg) => {
      const w = el.parentElement;
      w.classList.toggle('is-invalid', !!msg);
      $('small', w).textContent = msg || '';
      if (msg) valid = false;
    };
    setErr(name, name.value.trim().length < 2 ? 'Please enter your names.' : '');
    setErr(email, !emailRe.test(email.value.trim()) ? 'Please enter a valid email.' : '');
    if (!valid) { (form.querySelector('.is-invalid input, .is-invalid textarea'))?.focus(); return; }
    form.querySelectorAll('input, textarea, select, button').forEach((el) => { el.disabled = true; });
    ok.classList.add('is-on');
    form.querySelector('.btn').textContent = 'Received';
  });

  /* ---------- Newsletter ---------- */
  $('#newsletter').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = e.target.querySelector('input');
    const msg = $('#newsOk');
    if (!emailRe.test(inp.value.trim())) { msg.textContent = 'Please add a valid email.'; return; }
    msg.textContent = 'Thank you, you are on the list (demo).';
    inp.value = '';
  });

  /* ---------- Footer year + back to top ---------- */
  $('#year').textContent = new Date().getFullYear();
  $('#backTop').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();
