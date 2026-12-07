/**
 * ==========================================================================
 * RAHAT UL HASSAN PORTFOLIO CONSOLE — SKEUOMORPHIC CONTROLLER (script.js)
 * High-performance tactile hardware engine & multi-realm navigation controller
 * ==========================================================================
 * 
 * TABLE OF CONTENTS:
 * [MODULE 01] Mechanical Push-In & Latch Controller (Desktop ContextMenu & Mobile Long-Press)
 * [MODULE 02] Pointer Press & Tactile Surface State Tracker
 * [MODULE 03] Mobile Header Navigation Drawer & Frosted Backdrop
 * [MODULE 04] Intersection Observer Scroll-Reveal System
 * [MODULE 05] LED Tally Status Pulse Randomizer
 * [MODULE 06] Dynamic Auto-Updating Copyright Year
 * [MODULE 07] Navigation ScrollSpy & Disciplines Active Tracker
 * [MODULE 08] Themed Realm Curtain Page Transitions & Blending Engine
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Interactive Hardware Selector ───────────────── */
  const interactiveSelector = `
    .button, .nav-cta, .nav-link, .brand, .text-link, .button-secondary,
    .card, .world-card, .card-btn, .project-card, .feature-case, .stat, .social-card,
    .mini-stats > div, .next-project, .back-link, .list li, .menu, .panel
  `;

  // Toggle pushed-in latch function
  const toggleLatch = (element) => {
    if (!element) return;
    if (element.classList.contains('active')) return;
    const isPushed = element.classList.toggle('pushed-in');
    element.setAttribute('data-pushed', isPushed ? 'true' : 'false');

    // Haptic feedback for mobile phones and supported touch devices
    if (navigator.vibrate) {
      navigator.vibrate(isPushed ? [30, 25, 30] : 25);
    }
  };

  /* ── 1. Desktop: Right-Click Latch ────────────────── */
  document.addEventListener('contextmenu', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (target) {
      e.preventDefault(); // Prevent standard browser popup menu
      toggleLatch(target);
    }
  });

  /* ── 2. Mobile Phones: Long-Press (400ms) Latch ────── */
  let touchTimer = null;
  let touchTarget = null;
  let touchMoved = false;

  document.addEventListener('touchstart', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (target) {
      touchTarget = target;
      touchMoved = false;
      target.dataset.held = 'true';

      // 400ms long press to lock/latch into pushed-in state
      touchTimer = setTimeout(() => {
        if (!touchMoved && touchTarget) {
          toggleLatch(touchTarget);
        }
      }, 400);
    }
  }, { passive: true });

  document.addEventListener('touchmove', () => {
    touchMoved = true;
    if (touchTimer) clearTimeout(touchTimer);
  }, { passive: true });

  document.addEventListener('touchend', () => {
    if (touchTimer) clearTimeout(touchTimer);
    if (touchTarget) {
      delete touchTarget.dataset.held;
      touchTarget = null;
    }
  });

  document.addEventListener('touchcancel', () => {
    if (touchTimer) clearTimeout(touchTimer);
    if (touchTarget) {
      delete touchTarget.dataset.held;
      touchTarget = null;
    }
  });

  /* ── 3. Pointer & Hover Tactile Feel ──────────────── */
  const tactileEls = document.querySelectorAll(interactiveSelector);
  tactileEls.forEach((el) => {
    el.addEventListener('pointerdown', () => { el.dataset.held = 'true'; });
    el.addEventListener('pointerup',   () => { delete el.dataset.held; });
    el.addEventListener('pointerleave',() => { delete el.dataset.held; });
    el.addEventListener('pointercancel',() => { delete el.dataset.held; });
  });

  /* ── 4. Mobile Drawer Switch & Backdrop ───────────── */
  const menuBtn  = document.getElementById('menu') || document.querySelector('.menu');
  const navLinks = document.getElementById('site-nav') || document.getElementById('preview-nav') || document.querySelector('.nav-links');

  // Create backdrop if not existing
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  if (menuBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '☰';
      backdrop.classList.remove('active');
      document.body.classList.remove('menu-open');
    };

    const openMenu = () => {
      navLinks.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.innerHTML = '✕';
      backdrop.classList.add('active');
      document.body.classList.add('menu-open');
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.contains('open') ? closeMenu() : openMenu();
    });

    // Close on backdrop tap
    backdrop.addEventListener('click', closeMenu);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target) && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });

    // Close after nav link tap on mobile
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Auto-close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  /* ── 5. Bidirectional Scroll Reveal Controller ─────── */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    let lastScrollY = window.scrollY;

    const checkReveals = () => {
      const windowHeight = window.innerHeight;
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY >= lastScrollY;
      lastScrollY = currentScrollY;

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();

        if (scrollingDown) {
          // When scrolling down: fade in smoothly as soon as element enters the screen
          if (rect.top <= windowHeight - 40 && rect.bottom >= 0) {
            el.classList.add('visible');
          }
        } else {
          // When scrolling up: fade out when element moves down into the exit zone
          // (fades out while still in the lower 200px of the viewport, so user sees it fade out)
          if (rect.top > windowHeight - 200) {
            el.classList.remove('visible');
          } else if (rect.top <= windowHeight - 200 && rect.bottom >= 0) {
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

    // Initial check on load
    setTimeout(checkReveals, 50);
  }

  /* ── 6. LED Tally Pulse Randomization ─────────────── */
  const tallies = document.querySelectorAll('.tally-status i, .status i');
  tallies.forEach((led) => {
    const offset = (Math.random() * 1.2).toFixed(2);
    led.style.animationDelay = `-${offset}s`;
  });

  /* ── 7. Auto-updating Copyright Year ─────────────── */
  const yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ── 8. Sliding Hardware Navigation Indicator & Cross-Page Rail Controller ── */
  const navLinksContainer = document.querySelector('.site-header .nav-links');

  if (navLinksContainer) {
    // 1. Ensure indicator element exists
    let indicator = navLinksContainer.querySelector('.nav-indicator-light');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'nav-indicator-light';
      indicator.setAttribute('aria-hidden', 'true');
      navLinksContainer.appendChild(indicator);
    }

    // Helper: Normalize filename / href to a canonical key
    const getNavKey = (urlOrHref) => {
      if (!urlOrHref) return '';
      const clean = urlOrHref.split(/[?#]/)[0].split('/').pop() || 'index.html';
      if (clean === '' || clean === 'index.html') return 'index.html';
      return clean;
    };

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const currentKey = getNavKey(currentPath);

    // Helper: Find a nav-link matching key
    const findNavLinkByKey = (key) => {
      if (!key) return null;
      if (key === 'index.html') {
        return navLinksContainer.querySelector('#nav-home, .nav-link[href="index.html"], .nav-link[href="./"], .nav-link[href="/"]');
      }
      return navLinksContainer.querySelector(`.nav-link[href="${key}"], .nav-link[href*="${key}"]`);
    };

    // Helper: Find the current active link
    const getActiveLink = () => {
      return navLinksContainer.querySelector('.nav-link.active') ||
             findNavLinkByKey(currentKey) ||
             navLinksContainer.querySelector('.nav-link');
    };

    // Helper: Compute center X of target link relative to nav container
    const getIndicatorX = (targetEl) => {
      if (!targetEl) return 0;
      const containerRect = navLinksContainer.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      const targetCenterX = (targetRect.left - containerRect.left) + (targetRect.width / 2);
      const indicatorWidth = indicator.offsetWidth || 16;
      return Math.round(targetCenterX - (indicatorWidth / 2));
    };

    // Position indicator with optional smooth glide transition
    const positionIndicator = (targetEl, animate = true) => {
      if (!targetEl || window.innerWidth <= 768) {
        indicator.style.opacity = '0';
        return;
      }

      const x = getIndicatorX(targetEl);

      if (animate) {
        indicator.style.transition = 'transform 0.52s cubic-bezier(0.2, 0.9, 0.3, 1.0), opacity 0.25s ease';
      } else {
        indicator.style.transition = 'none';
      }

      indicator.style.transform = `translate3d(${x}px, 0, 0)`;
      indicator.style.opacity = '1';
    };

    // Read previous page origin: check URL search params first (supports file:// and http://), then sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    const fromParam = urlParams.get('from');
    if (fromParam) {
      try {
        const cleanUrl = window.location.pathname + (window.location.hash || '');
        window.history.replaceState({}, document.title, cleanUrl);
      } catch (e) {}
    }

    let sessionPrev = null;
    try {
      const storedKey = sessionStorage.getItem('rahat_active_nav_key');
      const storedTime = parseInt(sessionStorage.getItem('rahat_active_nav_time') || '0', 10);
      if (storedKey && (Date.now() - storedTime < 15000)) {
        sessionPrev = storedKey;
      }
    } catch (e) {}

    const prevKey = fromParam || sessionPrev;
    let isTransitioning = false;

    // Initialize cross-page sliding animation
    const initSlidingIndicator = () => {
      if (window.innerWidth <= 768) return;

      const activeLink = getActiveLink();
      if (!activeLink) return;

      const activeKey = getNavKey(activeLink.getAttribute('href')) || currentKey;
      const prevLink = prevKey ? findNavLinkByKey(prevKey) : null;

      // If arriving from another page tab, smoothly slide the light across from the previous tab
      if (prevLink && prevLink !== activeLink) {
        // Place light at previous tab's button position first (instant, no transition)
        positionIndicator(prevLink, false);
        isTransitioning = true;

        // Give the page 40ms to complete initial paint, then smoothly glide across to destination
        setTimeout(() => {
          positionIndicator(activeLink, true);
          setTimeout(() => {
            isTransitioning = false;
          }, 600);
        }, 40);
      } else {
        // First visit or same-page reload: position directly under active link
        positionIndicator(activeLink, false);
        requestAnimationFrame(() => {
          indicator.style.transition = 'opacity 0.3s ease';
          indicator.style.opacity = '1';
        });
      }

      try {
        sessionStorage.setItem('rahat_active_nav_key', activeKey);
        sessionStorage.setItem('rahat_active_nav_time', Date.now().toString());
      } catch (e) {}
    };

    // Attach departure origin on all internal link clicks so file:// and http:// both work
    document.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
          return;
        }

        const activeLink = getActiveLink();
        const originKey = activeLink ? (getNavKey(activeLink.getAttribute('href')) || currentKey) : currentKey;

        try {
          sessionStorage.setItem('rahat_active_nav_key', originKey);
          sessionStorage.setItem('rahat_active_nav_time', Date.now().toString());
        } catch (err) {}

        // If clicking a nav link directly, start moving the indicator immediately
        if (link.classList.contains('nav-link')) {
          positionIndicator(link, true);
        }

        // Attach ?from= to internal .html links for 100% file:// compatibility
        const [pathPart, hashPart] = href.split('#');
        const [cleanPath] = pathPart.split('?');
        if (cleanPath.endsWith('.html') || cleanPath === '' || cleanPath === 'index.html') {
          const hashStr = hashPart ? `#${hashPart}` : '';
          link.href = `${cleanPath}?from=${encodeURIComponent(originKey)}${hashStr}`;
        }
      });
    });

    // Also persist on beforeunload
    window.addEventListener('beforeunload', () => {
      const activeLink = getActiveLink();
      const originKey = activeLink ? (getNavKey(activeLink.getAttribute('href')) || currentKey) : currentKey;
      try {
        sessionStorage.setItem('rahat_active_nav_key', originKey);
        sessionStorage.setItem('rahat_active_nav_time', Date.now().toString());
      } catch (e) {}
    });

    // Run on load
    initSlidingIndicator();

    // Re-align on resize without transition
    window.addEventListener('resize', () => {
      const active = getActiveLink();
      if (active) positionIndicator(active, false);
    }, { passive: true });

    // Handle bfcache back/forward navigation ONLY (e.persisted is true)
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        initSlidingIndicator();
      }
    });

    // Re-check alignment once web fonts are fully loaded (only if not currently in transit)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        setTimeout(() => {
          if (!isTransitioning && window.innerWidth > 768) {
            const active = getActiveLink();
            if (active) positionIndicator(active, false);
          }
        }, 700);
      });
    }

    // ── Homepage Scrollspy Synchronization ──────────────
    const navHome = document.querySelector('#nav-home') || document.querySelector('.nav-link[href="index.html"]');
    const navDisciplines = document.querySelector('.nav-link[href="disciplines.html"]');
    const realmsSection = document.getElementById('realms');

    if (realmsSection && navDisciplines && navHome) {
      let currentScrolledTarget = navHome;

      const syncActiveNav = () => {
        if (window.innerWidth <= 768 || isTransitioning) return;
        const rect = realmsSection.getBoundingClientRect();
        let newTarget = navHome;
        if (rect.top <= 260 && rect.bottom >= 180) {
          newTarget = navDisciplines;
        }

        if (newTarget !== currentScrolledTarget) {
          currentScrolledTarget.classList.remove('active');
          newTarget.classList.add('active');
          positionIndicator(newTarget, true);
          currentScrolledTarget = newTarget;
          const targetKey = getNavKey(newTarget.getAttribute('href'));
          try {
            sessionStorage.setItem('rahat_active_nav_key', targetKey);
            sessionStorage.setItem('rahat_active_nav_time', Date.now().toString());
          } catch (e) {}
        }
      };

      window.addEventListener('scroll', syncActiveNav, { passive: true });
    }
  }

  /* ── 9. Smooth Scroll Controller for Anchor Links ("Explore 3 Realms") ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchorLink) => {
    anchorLink.addEventListener('click', (e) => {
      const href = anchorLink.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();

      // Tactile button depression feedback
      anchorLink.classList.add('pushed-in');
      setTimeout(() => anchorLink.classList.remove('pushed-in'), 220);

      const header = document.querySelector('.site-header');
      const headerHeight = header ? header.offsetHeight : 80;
      const targetY = Math.round(targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16);

      const startY = window.pageYOffset;
      const diff = targetY - startY;
      const duration = 700; // ms
      let startTime = null;

      // Silky smooth cubic easing curve
      const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, Math.round(startY + (diff * eased)));

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          try {
            history.pushState(null, '', href);
          } catch(err) {}
        }
      };

      requestAnimationFrame(step);
    });
  });

});