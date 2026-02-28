/* ══════════════════════════════════════════════════════
   ZATAMNY — Premium Window Tinting
   Interactions & Scroll Effects
   ══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── DOM Refs ───
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const heroCar = document.getElementById('heroCar');
  const tiltCards = document.querySelectorAll('[data-tilt]');
  const reveals = document.querySelectorAll('.reveal');
  const transitions = document.querySelectorAll('.transition-zone');
  const showcaseImg = document.querySelector('.showcase-img');
  const navLinks = document.querySelectorAll('.nav-link');

  // ─── Navbar: solid on scroll ───
  let lastScroll = 0;
  function handleNavbar() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    lastScroll = y;
  }

  // ─── Hero car parallax ───
  let ticking = false;
  function handleParallax() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (heroCar && y < window.innerHeight * 1.2) {
        heroCar.style.transform = `translateY(${y * 0.18}px)`;
      }
      // Showcase parallax
      if (showcaseImg) {
        const rect = showcaseImg.closest('.showcase').getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          showcaseImg.style.transform = `translateY(${(progress - 0.5) * 60}px) scale(1.05)`;
        }
      }
      ticking = false;
    });
  }

  // ─── Scroll-triggered reveals (IntersectionObserver) ───
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  // ─── Transition zone animations ───
  const transitionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.3 }
  );

  transitions.forEach((el) => transitionObserver.observe(el));

  // ─── 3D Tilt on cards ───
  function handleTilt(card, e) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    const inner = card.querySelector('.film-card-inner, .pricing-card-inner');
    if (inner) {
      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }
  }

  function resetTilt(card) {
    const inner = card.querySelector('.film-card-inner, .pricing-card-inner');
    if (inner) {
      inner.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    }
  }

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => handleTilt(card, e), { passive: true });
    card.addEventListener('mouseleave', () => resetTilt(card), { passive: true });
  });

  // ─── Mobile nav toggle ───
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });
  }

  // Close mobile menu on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // ─── Smooth scroll for nav links ───
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Event listeners (passive for perf) ───
  window.addEventListener('scroll', handleNavbar, { passive: true });
  window.addEventListener('scroll', handleParallax, { passive: true });

  // ─── Initial calls ───
  handleNavbar();
})();
