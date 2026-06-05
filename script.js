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
})();
