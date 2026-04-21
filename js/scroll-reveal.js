/* ============================================================
   DC ACCOUNTANCY SERVICES — SCROLL REVEAL
   IntersectionObserver for entrance animations
   ============================================================ */

(function () {
  'use strict';

  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const options = {
    threshold: 0.12,
    rootMargin: '0px 0px -48px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, options);

  // Observe all .reveal elements
  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // Observe stagger containers
  document.querySelectorAll('.reveal-stagger').forEach(function (el) {
    observer.observe(el);
  });

  // Observe .fade-up elements
  document.querySelectorAll('.fade-up').forEach(function (el) {
    observer.observe(el);
  });
})();
