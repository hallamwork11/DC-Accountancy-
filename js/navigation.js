/* ============================================================
   DC ACCOUNTANCY SERVICES — NAVIGATION
   Scroll-triggered background, mobile menu toggle
   ============================================================ */

(function () {
  'use strict';

  const nav = document.querySelector('.site-nav');
  const hamburger = document.querySelector('.site-nav__hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!nav) return;

  // Scroll-triggered nav background
  function handleScroll() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on page load in case already scrolled

  // Mobile menu toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';

      hamburger.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('is-open', !isExpanded);

      // Prevent body scroll when menu is open
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (
        mobileMenu.classList.contains('is-open') &&
        !nav.contains(e.target) &&
        !mobileMenu.contains(e.target)
      ) {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
        hamburger.focus();
      }
    });
  }
})();
