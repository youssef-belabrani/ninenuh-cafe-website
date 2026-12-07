/* ------------------------------------------------------------------
   NINENUH CAFÉ — interactions, language switching, lightbox
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  const SITE = window.SITE || {};
  const T = window.I18N || { en: {}, km: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- language ---------------- */
  const STORAGE_KEY = 'ninenuh-lang';
  const buttons = $$('.lang__btn');

  function translate(lang) {
    const dict = T[lang] || T.en;
    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      let value = dict[key];
      if (value == null) value = T.en[key];
      if (value == null) return;
      el.textContent = value.replace('{year}', new Date().getFullYear());
    });

    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-km', lang === 'km');

    buttons.forEach(b => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  buttons.forEach(b => b.addEventListener('click', () => translate(b.dataset.lang)));

  let saved = 'en';
  try { saved = localStorage.getItem(STORAGE_KEY) || 'en'; } catch (e) {}
  try {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'km') saved = fromUrl;
  } catch (e) {}
  translate(saved === 'km' ? 'km' : 'en');

  /* ---------------- business links & optional rows ---------------- */
  const q = encodeURIComponent(SITE.mapQuery || SITE.address || '');
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + q;

  const mapFrame = $('#mapFrame');
  if (mapFrame && q) {
    mapFrame.src = 'https://maps.google.com/maps?q=' + q + '&z=16&output=embed';
  }
  ['#addrLink', '#mapsLink'].forEach(sel => {
    const el = $(sel);
    if (el) el.href = maps;
  });

  if (SITE.hours) {
    const row = $('#hoursRow');
    const val = $('#hoursValue');
    if (row && val) { val.textContent = SITE.hours; row.hidden = false; }
  }

  if (SITE.socials && Object.keys(SITE.socials).length) {
    const list = $('.visit__list');
    if (list) {
      const li = document.createElement('li');
      const label = document.createElement('span');
      label.className = 'visit__k';
      label.textContent = 'Social';
      li.appendChild(label);
      Object.entries(SITE.socials).forEach(([name, url]) => {
        const a = document.createElement('a');
        a.href = url; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = name;
        a.style.marginRight = '12px';
        li.appendChild(a);
      });
      list.appendChild(li);
    }
  }

  /* ---------------- nav state + mobile menu ---------------- */
  const nav = $('#nav');
  const burger = $('#burger');
  const navLinks = $('#navLinks');

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (burger) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('nav--open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('a', navLinks).forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('nav--open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }));
  }

  /* ---------------- reveal on scroll ---------------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const delay = Number(e.target.dataset.delay || 0);
        setTimeout(() => e.target.classList.add('is-in'), delay * 90);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------------- lightbox ---------------- */
  const zoomables = $$('[data-zoom]');
  const lb = $('#lightbox');
  const lbImg = $('#lightboxImg');
  let lbIndex = 0;

  function show(i) {
    if (!zoomables.length) return;
    lbIndex = (i + zoomables.length) % zoomables.length;
    const fig = zoomables[lbIndex];
    const src = fig.dataset.zoom;
    const alt = $('img', fig) ? $('img', fig).alt : '';
    lbImg.src = src;
    lbImg.alt = alt;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function hide() {
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  zoomables.forEach((el, i) => {
    el.addEventListener('click', () => show(i));
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); }
    });
  });

  if (lb) {
    lb.addEventListener('click', e => {
      if (e.target.closest('[data-close]') || e.target === lb) hide();
      if (e.target.closest('[data-next]')) show(lbIndex + 1);
      if (e.target.closest('[data-prev]')) show(lbIndex - 1);
    });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') hide();
      if (e.key === 'ArrowRight') show(lbIndex + 1);
      if (e.key === 'ArrowLeft') show(lbIndex - 1);
    });
  }

  /* ---------------- subtle hero parallax ---------------- */
  const frame = $('[data-parallax]');
  if (frame && !reduce) {
    let raf = 0;
    window.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        frame.style.transform = 'translate3d(0,' + (y * 0.06) + 'px,0)';
        raf = 0;
      });
    }, { passive: true });
  }
})();
