/* ================================================================
   photo-script.js — Retro Photography Page JS
   Handles: mobile menu toggle, reveal-on-scroll, nav active state
   ================================================================ */

(function () {
  'use strict';

  /* ── Mobile Menu ──────────────────────────────── */
  const menuBtn = document.getElementById('menu');
  const navLinks = document.getElementById('site-nav');
  let backdrop = document.querySelector('.nav-backdrop');

  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  if (menuBtn && navLinks) {
    function openMenu() {
      navLinks.classList.add('open');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      menuBtn.setAttribute('aria-expanded', 'true');
    }
    function closeMenu() {
      navLinks.classList.remove('open');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
      menuBtn.setAttribute('aria-expanded', 'false');
    }
    function toggleMenu() {
      if (navLinks.classList.contains('open')) closeMenu();
      else openMenu();
    }

    menuBtn.addEventListener('click', toggleMenu);
    backdrop.addEventListener('click', closeMenu);

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) closeMenu();
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  /* ── Scroll Reveal (Bidirectional Controller) ────── */
  const reveals = document.querySelectorAll('.reveal');

  if (reveals.length) {
    let lastScrollY = window.scrollY;

    const checkReveals = () => {
      const windowHeight = window.innerHeight;
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY >= lastScrollY;
      lastScrollY = currentScrollY;

      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();

        if (scrollingDown) {
          if (rect.top <= windowHeight - 24 && rect.bottom >= 0) {
            el.classList.add('visible');
          }
        } else {
          if (rect.top > windowHeight - 20) {
            el.classList.remove('visible');
          } else if (rect.top <= windowHeight - 20 && rect.bottom >= 0) {
            el.classList.add('visible');
          }
        }
      });
    };

    let ticking = false;
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          checkReveals();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    window.addEventListener('pageshow', requestTick);

    setTimeout(checkReveals, 50);
  }

  /* ── Footer year ──────────────────────────────── */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Letterpress push-in interaction ─────────── */
  document.querySelectorAll('.photo-card').forEach(card => {
    card.addEventListener('click', function () {
      this.style.transform = 'translate(2px, 2px)';
      this.style.boxShadow = '1px 1px 0 rgba(73,53,34,.18)';
      setTimeout(() => {
        this.style.transform = '';
        this.style.boxShadow = '';
      }, 180);
    });
  });


})();


