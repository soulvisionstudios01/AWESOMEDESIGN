/* ════════════════════════════════════════════════════════════════
   VELVET THEORY FILMS — interactions
   Preloader · glass topbar · mobile menu · reveal-on-scroll ·
   draggable gallery + lightbox · stills carousel · testimonial
   carousel · FAQ accordion · film modal · inquiry form (demo)
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ── Image fallback: never show a broken frame ─────────── */
  $$('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (!img.dataset.fbk) {
        img.dataset.fbk = '1';
        img.src = 'data:image/svg+xml,' + encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200">
             <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
               <stop offset="0" stop-color="#40131D"/><stop offset="1" stop-color="#171412"/>
             </linearGradient></defs>
             <rect width="900" height="1200" fill="url(#g)"/>
             <text x="450" y="590" font-family="Georgia,serif" font-size="120" fill="#F2EBDD" text-anchor="middle">V</text>
             <text x="450" y="650" font-family="Georgia,serif" font-size="22" letter-spacing="8" fill="#B89A68" text-anchor="middle">VELVET THEORY FILMS</text>
           </svg>`);
      }
    });
  });

  /* ── Preloader ─────────────────────────────────────────── */
  const preloader = $('#preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('is-done'), 650);
  });
  setTimeout(() => preloader.classList.add('is-done'), 3200); // safety

  /* ── Topbar state ──────────────────────────────────────── */
  const topbar = $('#topbar');
  const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ───────────────────────────────────────── */
  const menuBtn = $('#menuBtn');
  const menuOverlay = $('#menuOverlay');
  const setMenu = (open) => {
    menuOverlay.classList.toggle('is-open', open);
    menuOverlay.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(true));
  $('#menuClose').addEventListener('click', () => setMenu(false));
  $$('.menu-overlay__nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ── Reveal on scroll ──────────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ── Hero video: hide gracefully if it can't play ──────── */
  const heroVideo = $('#heroVideo');
  const hideVideo = () => heroVideo.classList.add('is-hidden');
  heroVideo.addEventListener('error', hideVideo, true);
  $$('source', heroVideo).forEach((s) => s.addEventListener('error', hideVideo));
  const tryPlay = () => { const p = heroVideo.play(); if (p) p.catch(() => {}); };
  tryPlay();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });

  /* ── Scroll gallery: drag + arrows + progress ──────────── */
  const strip = $('#galleryStrip');
  const progress = $('#galleryProgress');
  const updateProgress = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    const pct = max > 0 ? (strip.scrollLeft / max) * 90 + 10 : 100;
    progress.style.width = pct + '%';
  };
  strip.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  let dragging = false, startX = 0, startScroll = 0;
  strip.addEventListener('pointerdown', (e) => {
    dragging = true; startX = e.clientX; startScroll = strip.scrollLeft;
    strip.classList.add('is-dragging'); strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    strip.scrollLeft = startScroll - (e.clientX - startX);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) =>
    strip.addEventListener(ev, () => { dragging = false; strip.classList.remove('is-dragging'); }));

  const step = () => Math.min(340, strip.clientWidth * 0.7);
  $('#galPrev').addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#galNext').addEventListener('click', () => strip.scrollBy({ left: step(), behavior: 'smooth' }));

  /* ── Lightbox ──────────────────────────────────────────── */
  const items = $$('.gallery__item');
  const lightbox = $('#lightbox');
  const lbImg = $('#lightboxImg');
  const lbCap = $('#lightboxCaption');
  let lbIndex = 0;

  const showLb = (i) => {
    lbIndex = (i + items.length) % items.length;
    const img = $('img', items[lbIndex]);
    lbImg.src = img.dataset.full || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = $('figcaption', items[lbIndex]).textContent;
  };
  const openLb = (i) => { showLb(i); lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const closeLb = () => { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };

  items.forEach((item, i) => {
    $('img', item).addEventListener('click', () => { if (!dragging) openLb(i); });
  });
  $('#lightboxClose').addEventListener('click', closeLb);
  $('#lightboxPrev').addEventListener('click', () => showLb(lbIndex - 1));
  $('#lightboxNext').addEventListener('click', () => showLb(lbIndex + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });

  /* ── Featured stills carousel ──────────────────────────── */
  const stillsSets = [
    [
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526045478516-99145907023c?w=800&q=80&auto=format&fit=crop'
    ],
    [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=800&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=800&q=80&auto=format&fit=crop'
    ]
  ];
  const collage = $('#stillsCollage');
  const stillImgs = $$('.stills__img img', collage);
  const stillCount = $('#stillsCount');
  let stillIndex = 0;
  const showStills = (dir) => {
    stillIndex = (stillIndex + dir + stillsSets.length) % stillsSets.length;
    collage.classList.add('is-swapping');
    setTimeout(() => {
      stillImgs.forEach((img, i) => { img.src = stillsSets[stillIndex][i]; });
      stillCount.textContent = String(stillIndex * 4 + 1).padStart(2, '0') + ' — ' + String(stillIndex * 4 + 4).padStart(2, '0');
      collage.classList.remove('is-swapping');
    }, 350);
  };
  $('#stillsPrev').addEventListener('click', () => showStills(-1));
  $('#stillsNext').addEventListener('click', () => showStills(1));

  /* ── Kind words carousel ───────────────────────────────── */
  const testimonials = [
    {
      quote: '“VELVET THEORY CAUGHT THE PRICELESS MOMENTS, PERFECTLY!”',
      body: 'We hired them for our pre-wedding and they delivered far more than a film. They advised us, calmed our big crazy family, and helped us actually enjoy the day. Our entire family was blown away by the pictures. We find ourselves going through the film quite often — and we are blown away every single time.',
      sign: '— Ananya & Rohan'
    },
    {
      quote: '“WE NEVER FELT POSED. WE FELT SEEN.”',
      body: 'They arrived early, said very little, and somehow saw everything. No awkward instructions, no stiff smiles — just us, the way we actually are. Years from now we will press play and be right back there.',
      sign: '— Meera & Aarav'
    },
    {
      quote: '“THE FILM WRITES ITSELF — AND IT WROTE US.”',
      body: 'Sound is story, and they understood ours. Every laugh, every quiet in-between moment is there. It is not a performance. It is the truest record of who we were, on the day before forever.',
      sign: '— Sana & Kabir'
    }
  ];
  const kindQuote = $('#kindQuote'), kindBody = $('#kindBody'), kindSign = $('#kindSign');
  const kindDots = $('#kindDots');
  let kindIndex = 0, kindTimer = null;

  testimonials.forEach((_, i) => {
    const d = document.createElement('span');
    if (i === 0) d.classList.add('is-active');
    kindDots.appendChild(d);
  });
  const showKind = (i) => {
    kindIndex = (i + testimonials.length) % testimonials.length;
    const t = testimonials[kindIndex];
    kindQuote.textContent = t.quote;
    kindBody.textContent = t.body;
    kindSign.textContent = t.sign;
    $$('span', kindDots).forEach((d, j) => d.classList.toggle('is-active', j === kindIndex));
  };
  const restartKindTimer = () => {
    clearInterval(kindTimer);
    kindTimer = setInterval(() => showKind(kindIndex + 1), 6500);
  };
  $('#kindPrev').addEventListener('click', () => { showKind(kindIndex - 1); restartKindTimer(); });
  $('#kindNext').addEventListener('click', () => { showKind(kindIndex + 1); restartKindTimer(); });
  restartKindTimer();

  /* ── FAQ accordion ─────────────────────────────────────── */
  $$('.faq__item').forEach((item) => {
    const btn = $('.faq__q', item);
    const panel = $('.faq__a', item);
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      $$('.faq__item.is-open').forEach((o) => {
        o.classList.remove('is-open');
        $('.faq__a', o).style.maxHeight = '0px';
        $('.faq__q', o).setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── Film modal ────────────────────────────────────────── */
  const filmModal = $('#filmModal');
  const modalVideo = $('#modalVideo');
  const openFilm = () => {
    filmModal.classList.add('is-open');
    filmModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const p = modalVideo.play(); if (p) p.catch(() => {});
  };
  const closeFilm = () => {
    filmModal.classList.remove('is-open');
    filmModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalVideo.pause();
  };
  $$('[data-open-film]').forEach((b) => b.addEventListener('click', openFilm));
  $$('[data-close-film]').forEach((b) => b.addEventListener('click', closeFilm));

  /* ── Escape key closes overlays ────────────────────────── */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeLb(); closeFilm(); setMenu(false);
  });

  /* ── Inquiry form (demo — no backend yet) ──────────────── */
  const form = $('#inquireForm');
  const formError = $('#formError');
  const success = $('#inquireSuccess');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const names = (data.get('names') || '').trim();
    const phone = (data.get('phone') || '').trim();
    const date = (data.get('date') || '').trim();
    const city = (data.get('city') || '').trim();
    const pkg = (data.get('package') || '').trim();

    if (!names || !phone || !date || !city || !pkg) {
      formError.textContent = 'Please complete every field — your story deserves the full frame.';
      return;
    }
    if (!/^[+\d][\d\s\-()]{7,}$/.test(phone)) {
      formError.textContent = 'That phone number doesn’t look quite right — mind checking it?';
      return;
    }
    formError.textContent = '';
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#successReset').addEventListener('click', () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
  });

  /* ── Back to top + year ────────────────────────────────── */
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  $('#year').textContent = new Date().getFullYear();
})();
