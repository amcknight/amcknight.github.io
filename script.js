/* ============================================================
   CODEX — progressive enhancement: reveal-on-scroll + nocturne
   ============================================================ */
(function () {
  "use strict";
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  const rises = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    rises.forEach((el) => io.observe(el));
  } else {
    rises.forEach((el) => el.classList.add('in'));
  }

  /* ---------- the door -> nocturne ---------- */
  const nocturne = document.getElementById('nocturne');
  const door = document.getElementById('door');
  const noctClose = document.getElementById('noct-close');

  function openNight(scroll) {
    if (!nocturne.classList.contains('open')) nocturne.classList.add('open');
    nocturne.querySelectorAll('.rise').forEach((el) => el.classList.add('in'));
    if (scroll !== false) {
      requestAnimationFrame(() => window.scrollTo({ top: nocturne.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' }));
    }
  }
  function closeNight() {
    nocturne.classList.remove('open');
    window.scrollTo({ top: (door.getBoundingClientRect().top + window.scrollY) - 120, behavior: reduce ? 'auto' : 'smooth' });
  }
  door.addEventListener('click', () => { nocturne.classList.contains('open') ? closeNight() : openNight(true); });
  noctClose.addEventListener('click', closeNight);
  const linkTwitch = document.getElementById('link-twitch');
  if (linkTwitch) linkTwitch.addEventListener('click', (e) => { e.preventDefault(); openNight(true); });

  /* ---------- edge figures: figures.json-driven, cross-fading ---------- */
  function buildEdgeFigures(manifest) {
    const figures = (manifest.figures || []).filter((f) => f && f.src);
    if (!figures.length) return;
    const interval = manifest.intervalMs || 6500;
    const containers = [...document.querySelectorAll('.edge-figure')];
    containers.forEach((cont, ci) => {
      cont.innerHTML = '';
      const a = document.createElement('img');
      const b = document.createElement('img');
      a.className = 'fig-layer'; b.className = 'fig-layer';
      a.alt = ''; b.alt = ''; a.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-hidden', 'true');
      a.loading = 'lazy'; b.loading = 'lazy';
      cont.appendChild(a); cont.appendChild(b);
      let idx = ci % figures.length;
      let frontIsA = true;
      a.src = figures[idx].src;
      a.classList.add('show');
      cont._tick = () => {
        if (figures.length < 2) return;
        idx = (idx + 1) % figures.length;
        const incoming = frontIsA ? b : a;
        const outgoing = frontIsA ? a : b;
        const go = () => { incoming.classList.add('show'); outgoing.classList.remove('show'); frontIsA = !frontIsA; };
        incoming.src = figures[idx].src;
        if (incoming.complete) go(); else incoming.onload = go;
      };
    });
    if (reduce || figures.length < 2) return;
    setInterval(() => {
      if (window.innerWidth < 1180) return;
      containers.forEach((c) => c._tick && c._tick());
    }, interval);
  }
  fetch('figures.json')
    .then((r) => r.ok ? r.json() : Promise.reject(new Error('figures.json ' + r.status)))
    .then(buildEdgeFigures)
    .catch(() => { /* no figures: page is fine without them */ });
})();
