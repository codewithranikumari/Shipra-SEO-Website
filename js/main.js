/* ==========================================================================
   Shipra Chauhan | SEO Consultant — Strategic Interactions & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerClose = document.querySelector('.mobile-drawer__close');

  // 1. Scroll Progress Bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.prepend(progressBar);

  // 2. Fixed & Shrinking Navbar + Progress + Back to Top
  const handleScroll = () => {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0;
    progressBar.style.width = `${progress.toFixed(2)}%`;

    if (header) header.classList.toggle('is-scrolled', y > 36);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 420);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Navigation Drawer (Proper Toggle + Hamburger/Close Icon Swap)
  const hamburgerIconSVG =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<line x1="3" y1="6" x2="21" y2="6" />' +
    '<line x1="3" y1="12" x2="21" y2="12" />' +
    '<line x1="3" y1="18" x2="21" y2="18" /></svg>';
  const closeIconSVG =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<line x1="18" y1="6" x2="6" y2="18" />' +
    '<line x1="6" y1="6" x2="18" y2="18" /></svg>';

  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      navToggle.innerHTML = open ? closeIconSVG : hamburgerIconSVG;
    }
  };

  if (navToggle) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('is-open');
      toggleDrawer(!isOpen);
    });
  }
  if (drawerClose) {
    drawerClose.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDrawer(false);
    });
  }
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) toggleDrawer(false);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }
  document.addEventListener('click', (e) => {
    if (
      mobileDrawer &&
      mobileDrawer.classList.contains('is-open') &&
      !mobileDrawer.querySelector('.mobile-drawer__panel').contains(e.target) &&
      (!navToggle || !navToggle.contains(e.target))
    ) {
      toggleDrawer(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleDrawer(false);
  });

  // 4. Interactive SEO Process Timeline
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const timelineBadge = document.getElementById('timelineBadge');
  const timelineTitle = document.getElementById('timelineTitle');
  const timelineDesc = document.getElementById('timelineDesc');
  const timelineList = document.getElementById('timelineList');

  const timelineData = [
    {
      badge: 'Phase 01 — Foundation',
      title: 'Discovery & Technical Website Audit',
      desc: 'Before making recommendations, I inspect how search engines crawl, index, and render your website—identifying technical bottlenecks and quick-win opportunities.',
      items: [
        'Full crawlability, indexation, and sitemap review',
        'Core Web Vitals and mobile usability diagnostics',
        'Prioritized action roadmap ranked by impact'
      ]
    },
    {
      badge: 'Phase 02 — Strategy',
      title: 'Search-Intent Keyword & Topic Mapping',
      desc: 'I uncover the exact phrases your ideal audience uses across awareness, comparison, and decision stages, organizing them into structured topic clusters.',
      items: [
        'Commercial and informational keyword discovery',
        'Competitor gap and SERP landscape analysis',
        'Clear keyword-to-URL mapping for every core page'
      ]
    },
    {
      badge: 'Phase 03 — Execution',
      title: 'On-Page, Content & Authority Optimization',
      desc: 'Together with your team, we refine page structure, metadata, internal linking, and topical depth so every page communicates clear value to users and search engines.',
      items: [
        'Semantic headings, title tags, and meta descriptions',
        'Strategic internal linking and schema markup',
        'Content optimization for clarity and conversions'
      ]
    },
    {
      badge: 'Phase 04 — Growth',
      title: 'Measurement, Reporting & Iteration',
      desc: 'SEO is a compounding channel. I monitor impressions, organic traffic quality, and ranking movement to refine priorities as your visibility grows.',
      items: [
        'Transparent KPI and Search Console reporting',
        'Ongoing content refresh and decay prevention',
        'Continuous alignment with business goals'
      ]
    }
  ];

  if (timelineSteps.length && timelineTitle) {
    timelineSteps.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        timelineSteps.forEach((s) => {
          s.classList.remove('is-active');
          s.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');

        const data = timelineData[idx];
        if (!data) return;
        timelineBadge.textContent = data.badge;
        timelineTitle.textContent = data.title;
        timelineDesc.textContent = data.desc;
        timelineList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
      });
    });
  }

  // 5. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay');
            if (delay) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  // 6. Animated Counters
  const counterEls = document.querySelectorAll('[data-counter]');
  if (counterEls.length && 'IntersectionObserver' in window) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      if (Number.isNaN(target)) return;

      const duration = 1100;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${prefix}${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${target}${suffix}`;
        }
      };
      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  // 7. Subtle Image Parallax
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length && !prefersReducedMotion) {
    let ticking = false;
    const updateParallax = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const speed = parseFloat(el.getAttribute('data-parallax')) || 0.06;
          const offset = (rect.top - vh / 2) * speed;
          el.style.transform = `translateY(${offset.toFixed(1)}px) scale(1.03)`;
        }
      });
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 8. Interactive FAQ Accordion (strictly independent per-item open/close state)
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', nextOpen);
      btn.setAttribute('aria-expanded', String(nextOpen));
    });
  });

  // 9. Blog Search & Category Filter
  const blogGrid = document.querySelector('[data-blog-grid]');
  const filterBtns = document.querySelectorAll('[data-filter]');
  const searchInput = document.querySelector('[data-blog-search]');
  const emptyState = document.querySelector('[data-blog-empty]');

  if (blogGrid) {
    let activeCategory = 'all';
    let searchTerm = '';

    const filterPosts = () => {
      const cards = blogGrid.querySelectorAll('.blog-card');
      let visibleCount = 0;

      cards.forEach((card) => {
        const cat = (card.getAttribute('data-category') || '').toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === 'all' || cat === activeCategory;
        const matchesSearch = !searchTerm || text.includes(searchTerm);

        if (matchesCat && matchesSearch) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (emptyState) emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeCategory = btn.getAttribute('data-filter').toLowerCase();
        filterPosts();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.trim().toLowerCase();
        filterPosts();
      });
    }
  }

  // 10. Contact Form Validation & Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const successBox = document.getElementById('formSuccess');

    const setError = (input, message) => {
      const group = input.closest('.form-group');
      const errEl = group ? group.querySelector('.form-error') : null;
      if (message) {
        input.classList.add('is-invalid');
        if (errEl) errEl.textContent = message;
      } else {
        input.classList.remove('is-invalid');
        if (errEl) errEl.textContent = '';
      }
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const website = contactForm.querySelector('#website');
      const interest = contactForm.querySelector('#interest');
      const message = contactForm.querySelector('#message');

      if (!name || !name.value.trim() || name.value.trim().length < 2) {
        if (name) setError(name, 'Please enter your full name.');
        isValid = false;
      } else {
        setError(name, '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.value.trim())) {
        if (email) setError(email, 'Please enter a valid business email address.');
        isValid = false;
      } else {
        setError(email, '');
      }

      const urlVal = website ? website.value.trim() : '';
      const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
      if (!website || !urlVal || !urlRegex.test(urlVal)) {
        if (website) setError(website, 'Please enter a valid website URL (e.g., https://yourdomain.com).');
        isValid = false;
      } else {
        setError(website, '');
      }

      if (!interest || !interest.value.trim()) {
        if (interest) setError(interest, 'Please select your primary area of interest.');
        isValid = false;
      } else {
        setError(interest, '');
      }

      if (message) {
        setError(message, '');
      }

      if (isValid) {
        const subject = encodeURIComponent(`SEO & GEO Consultation Request — ${name.value.trim()}`);
        const body = encodeURIComponent(
          `Full Name: ${name.value.trim()}\n` +
          `Business Email: ${email.value.trim()}\n` +
          `Website URL: ${urlVal}\n` +
          `Primary Area of Interest: ${interest.value.trim()}\n` +
          `Current Search Challenges & Goals:\n${message ? message.value.trim() : ''}`
        );
        const mailtoHref = `mailto:contact@shiprachauhan.com?subject=${subject}&body=${body}`;

        if (successBox) {
          const mailtoLink = successBox.querySelector('#mailtoFallback');
          if (mailtoLink) mailtoLink.setAttribute('href', mailtoHref);
          successBox.classList.add('is-visible');
          successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        window.location.href = mailtoHref;
      }
    });
  }

  // 11. Services Showcase Active Indicator & Progress
  const serviceCards = document.querySelectorAll('[data-service-index]');
  const servicePills = document.querySelectorAll('.services-progress-pill');
  const serviceProgressFill = document.querySelector('.services-progress-bar-fill');

  if (serviceCards.length && servicePills.length) {
    const setActiveService = (index) => {
      servicePills.forEach((pill, i) => {
        pill.classList.toggle('is-active', i === index);
      });
      serviceCards.forEach((card, i) => {
        card.classList.toggle('is-active-service', i === index);
      });
      if (serviceProgressFill) {
        const pct = Math.round(((index + 1) / serviceCards.length) * 100);
        serviceProgressFill.style.width = `${pct}%`;
      }
    };

    serviceCards.forEach((card, idx) => {
      card.addEventListener('mouseenter', () => setActiveService(idx));
    });

    servicePills.forEach((pill, idx) => {
      pill.addEventListener('click', () => {
        setActiveService(idx);
        const target = serviceCards[idx];
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  // 12. 4-Second Consultation Popup (Every Page, Fresh 4s Timer, Max One Open)
  const POPUP_DELAY_MS = 4000;
  let activeEscHandler = null;

  const clearPopupTimer = () => {
    if (window.__scPopupTimer) {
      window.clearTimeout(window.__scPopupTimer);
      window.__scPopupTimer = null;
    }
  };

  const removeExistingPopup = () => {
    const existing = document.getElementById('scPopupOverlay');
    if (existing) existing.remove();
    if (activeEscHandler) {
      document.removeEventListener('keydown', activeEscHandler);
      activeEscHandler = null;
    }
  };

  const openPopup = () => {
    // Guarantee only one popup exists at a time
    if (document.getElementById('scPopupOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'scPopupOverlay';
    overlay.className = 'sc-popup-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'scPopupTitle');

    overlay.innerHTML = `
      <div class="sc-popup-dialog">
        <div class="sc-popup-header">
          <button type="button" class="sc-popup-close" id="scPopupClose" aria-label="Close consultation popup">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
          <span class="sc-popup-eyebrow">Quick Consultation</span>
          <h2 class="sc-popup-title" id="scPopupTitle">Request a Callback</h2>
          <p class="sc-popup-subtitle">Share your details below and Shipra Chauhan will get back to you shortly.</p>
        </div>
        <div class="sc-popup-body">
          <form class="sc-popup-form" id="scPopupForm" novalidate>
            <div class="form-group">
              <label for="scPopupName">Full Name *</label>
              <input type="text" id="scPopupName" name="fullName" class="form-control" placeholder="Enter your full name" required />
              <span class="form-error" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="scPopupPhone">Contact Number *</label>
              <input type="tel" id="scPopupPhone" name="contactNumber" class="form-control" placeholder="+91 98765 43210" required />
              <span class="form-error" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="scPopupEmail">Email Address *</label>
              <input type="email" id="scPopupEmail" name="email" class="form-control" placeholder="you@company.com" required />
              <span class="form-error" aria-live="polite"></span>
            </div>
            <div class="form-group">
              <label for="scPopupProject">Project Name *</label>
              <input type="text" id="scPopupProject" name="projectName" class="form-control" placeholder="Website or project name" required />
              <span class="form-error" aria-live="polite"></span>
            </div>
            <button type="submit" class="btn btn--primary sc-popup-submit">Submit</button>
            <div class="sc-popup-status" id="scPopupStatus" role="status" aria-live="polite">
              Opening your email client to send this inquiry to <a id="scPopupMailto" href="mailto:contact@shiprachauhan.com" style="text-decoration:underline;font-weight:700;">contact@shiprachauhan.com</a>.
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const closeBtn = overlay.querySelector('#scPopupClose');
    const popupBody = overlay.querySelector('.sc-popup-body');
    const form = overlay.querySelector('#scPopupForm');
    const statusBox = overlay.querySelector('#scPopupStatus');
    const mailtoAnchor = overlay.querySelector('#scPopupMailto');

    // Prevent background scroll on wheel/touch without touching body.overflow, position, or scrollTo
    const preventBgScroll = (e) => {
      if (popupBody && popupBody.contains(e.target)) {
        const atTop = popupBody.scrollTop <= 0;
        const atBottom = popupBody.scrollTop + popupBody.clientHeight >= popupBody.scrollHeight - 1;
        if (popupBody.scrollHeight <= popupBody.clientHeight) {
          e.preventDefault();
        } else if (e.type === 'wheel' && ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom))) {
          e.preventDefault();
        }
        return;
      }
      e.preventDefault();
    };

    const closePopup = () => {
      overlay.classList.remove('is-open');
      overlay.removeEventListener('wheel', preventBgScroll);
      overlay.removeEventListener('touchmove', preventBgScroll);
      if (activeEscHandler) {
        document.removeEventListener('keydown', activeEscHandler);
        activeEscHandler = null;
      }
      window.setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
      }, 300);
    };

    activeEscHandler = (e) => {
      if (e.key === 'Escape') closePopup();
    };

    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
    });

    overlay.addEventListener('wheel', preventBgScroll, { passive: false });
    overlay.addEventListener('touchmove', preventBgScroll, { passive: false });
    if (closeBtn) closeBtn.addEventListener('click', closePopup);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closePopup();
    });
    document.addEventListener('keydown', activeEscHandler);

    const setFieldError = (input, msg) => {
      const group = input.closest('.form-group');
      const err = group ? group.querySelector('.form-error') : null;
      input.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
    };

    form.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', () => setFieldError(inp, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('#scPopupName');
      const phoneInput = form.querySelector('#scPopupPhone');
      const emailInput = form.querySelector('#scPopupEmail');
      const projectInput = form.querySelector('#scPopupProject');
      let valid = true;

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const emailVal = emailInput.value.trim();
      const projectVal = projectInput ? projectInput.value.trim() : '';

      if (!nameVal || nameVal.length < 2) {
        setFieldError(nameInput, 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError(nameInput, '');
      }

      const phoneDigits = phoneVal.replace(/\D/g, '');
      if (!phoneVal || !/^[+\d\s()-]+$/.test(phoneVal) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        setFieldError(phoneInput, 'Please enter a valid contact number.');
        valid = false;
      } else {
        setFieldError(phoneInput, '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, '');
      }

      if (!projectVal || projectVal.length < 2) {
        if (projectInput) setFieldError(projectInput, 'Please enter your project name.');
        valid = false;
      } else {
        setFieldError(projectInput, '');
      }

      if (valid) {
        const subject = encodeURIComponent(`Callback Request — ${projectVal} (${nameVal})`);
        const body = encodeURIComponent(
          `Full Name: ${nameVal}\nContact Number: ${phoneVal}\nEmail Address: ${emailVal}\nProject Name: ${projectVal}`
        );
        const href = `mailto:contact@shiprachauhan.com?subject=${subject}&body=${body}`;
        if (mailtoAnchor) mailtoAnchor.setAttribute('href', href);
        if (statusBox) statusBox.classList.add('is-visible');
        window.location.href = href;
      }
    });
  };

  const startFreshPopupTimer = () => {
    clearPopupTimer();
    removeExistingPopup();
    window.__scPopupTimer = window.setTimeout(openPopup, POPUP_DELAY_MS);
  };

  startFreshPopupTimer();

  // Clean up when leaving a page and restart cleanly on bfcache restore
  window.addEventListener('pagehide', () => {
    clearPopupTimer();
    removeExistingPopup();
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      startFreshPopupTimer();
    }
  });

  // 13. Advanced 3D Tilt, Specular Lighting & Magnetic CTAs (Desktop Only)
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const runIdle = (fn) => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(fn, { timeout: 250 });
    else setTimeout(fn, 60);
  };

  runIdle(() => {
    if (!prefersReducedMotion && isFinePointer) {
      // 13a-bis. Inject Visible 3D Floating Stage into Every Hero & Page Hero
      document.querySelectorAll('.hero, .page-hero').forEach((heroEl) => {
        if (heroEl.querySelector('.hero-3d-stage')) return;
        const stage = document.createElement('div');
        stage.className = 'hero-3d-stage';
        stage.setAttribute('aria-hidden', 'true');
        stage.innerHTML = `
          <div class="hero-red-glow-layer"></div>
          <div class="hero-3d-ring"></div>
          <div class="hero-3d-orb hero-3d-orb--a"></div>
          <div class="hero-3d-orb hero-3d-orb--b"></div>
          <div class="hero-3d-diamond"></div>
        `;
        heroEl.prepend(stage);
      });

      // 13b. Spotlight Hover (no 3D tilt, no card movement or cursor-tracking rotation)
      const spotlightSelector = [
        '.service-card',
        '.service-showcase-card',
        '.service-featured-showcase',
        '.blog-card',
        '.contact-detail-card',
        '.methodology-card',
        '.stat-box',
        '.hero-signal-card'
      ].join(', ');

      document.querySelectorAll(spotlightSelector).forEach((card) => {
        card.classList.add('sc-spotlight-card');

        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const px = ((e.clientX - rect.left) / rect.width) * 100;
          const py = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--spot-x', `${px.toFixed(1)}%`);
          card.style.setProperty('--spot-y', `${py.toFixed(1)}%`);
        });
      });
    }

    // 14. Distinct Varied Entrance Animations Per Box (No 3D Tilt, No Consecutive Repeats)
    if (!prefersReducedMotion) {
      const animVariants = ['fade-up', 'fade-left', 'zoom-in', 'fade-right', 'flip-y', 'depth-zoom', 'flip-x', 'rotate-in'];
      const animTargets = document.querySelectorAll(
        '.service-card[data-reveal]:not(.sc-coverflow__card), .service-showcase-card[data-reveal], .service-featured-showcase[data-reveal], .blog-card[data-reveal], .stat-box[data-reveal], .contact-detail-card[data-reveal], .methodology-card[data-reveal]'
      );
      animTargets.forEach((el, idx) => {
        const variant = animVariants[idx % animVariants.length];
        el.setAttribute('data-anim', variant);
        el.setAttribute('data-delay', String((idx % 3) * 110));
      });
    }
  });

  // 15. Professional FAQ-Based Chatbot Widget (Automated, Not Live Human Support)
  if (!document.getElementById('scChatbotToggle')) {
    const chatOpenIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>';
    const chatCloseIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>';

    const faqAnswers = [
      {
        label: 'SEO Services',
        answer: 'Shipra Chauhan offers Technical SEO, On-Page SEO, Off-Page SEO & Link Building, Local SEO & GBP Optimization, Ecommerce SEO, and Generative Engine Optimization (GEO).'
      },
      {
        label: 'Free SEO Audit',
        answer: 'You can request a free initial SEO audit covering crawlability, Core Web Vitals, content gaps, and priority opportunities using the consultation form or Contact page.'
      },
      {
        label: 'Consultation',
        answer: 'Consultations are held directly 1-on-1 with Shipra Chauhan (no junior account managers), virtually worldwide or on-site across Delhi NCR. Responses are sent within 24 business hours.'
      },
      {
        label: 'Timelines',
        answer: 'Most businesses start seeing measurable SERP movement within 3–4 months, with stronger compounding results typically building between months 6–12 depending on competition.'
      },
      {
        label: 'Contact Details',
        answer: 'Email: contact@shiprachauhan.com or info@shiprachauhan.in | Phone: +91 97181 59724 (Mon–Fri, 9:30 AM – 6:30 PM IST).'
      }
    ];

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'scChatbotToggle';
    toggleBtn.className = 'sc-chatbot-toggle';
    toggleBtn.setAttribute('aria-label', 'Open FAQ assistant');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.innerHTML = chatOpenIcon;

    const chatWin = document.createElement('div');
    chatWin.id = 'scChatbotWindow';
    chatWin.className = 'sc-chatbot-window';
    chatWin.setAttribute('role', 'dialog');
    chatWin.setAttribute('aria-label', 'SEO FAQ Assistant');
    chatWin.setAttribute('aria-hidden', 'true');

    chatWin.innerHTML = `
      <div class="sc-chatbot-header">
        <div>
          <div class="sc-chatbot-header__title">SEO FAQ Assistant</div>
          <div class="sc-chatbot-header__sub">Automated answers &middot; Not live human support</div>
        </div>
        <button type="button" class="sc-chatbot-close" id="scChatbotClose" aria-label="Close FAQ assistant">${chatCloseIcon}</button>
      </div>
      <div class="sc-chatbot-messages" id="scChatbotMessages">
        <div class="sc-chat-msg sc-chat-msg--bot">Hello! Choose a topic below for instant answers about Shipra Chauhan's SEO &amp; GEO services.</div>
      </div>
      <div class="sc-chatbot-chips" id="scChatbotChips">
        ${faqAnswers.map((item, i) => `<button type="button" class="sc-chatbot-chip" data-faq-idx="${i}">${item.label}</button>`).join('')}
      </div>
    `;

    document.body.appendChild(toggleBtn);
    document.body.appendChild(chatWin);

    const closeBtn = chatWin.querySelector('#scChatbotClose');
    const msgs = chatWin.querySelector('#scChatbotMessages');

    const setChatOpen = (open) => {
      chatWin.classList.toggle('is-open', open);
      chatWin.setAttribute('aria-hidden', String(!open));
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', open ? 'Close FAQ assistant' : 'Open FAQ assistant');
      toggleBtn.innerHTML = open ? chatCloseIcon : chatOpenIcon;
    };

    toggleBtn.addEventListener('click', () => {
      setChatOpen(!chatWin.classList.contains('is-open'));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => setChatOpen(false));
    }

    chatWin.querySelectorAll('.sc-chatbot-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const idx = parseInt(chip.getAttribute('data-faq-idx'), 10);
        const item = faqAnswers[idx];
        if (!item) return;

        const uMsg = document.createElement('div');
        uMsg.className = 'sc-chat-msg sc-chat-msg--user';
        uMsg.textContent = item.label;
        msgs.appendChild(uMsg);

        const bMsg = document.createElement('div');
        bMsg.className = 'sc-chat-msg sc-chat-msg--bot';
        bMsg.textContent = item.answer;
        msgs.appendChild(bMsg);

        msgs.scrollTop = msgs.scrollHeight;
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatWin.classList.contains('is-open')) {
        setChatOpen(false);
      }
    });
  }

  // 16. Inline Contact / Enquiry Forms (After FAQ, Before Footer on All Pages)
  document.querySelectorAll('.sc-inline-enquiry-form').forEach((form) => {
    const statusBox = form.querySelector('.sc-inline-status');
    const mailtoAnchor = form.querySelector('.sc-inline-mailto');

    const setInlineError = (input, msg) => {
      const group = input.closest('.form-group');
      const err = group ? group.querySelector('.form-error') : null;
      input.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
    };

    form.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('input', () => setInlineError(field, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('[name="fullName"]');
      const phoneInput = form.querySelector('[name="phoneNumber"]');
      const emailInput = form.querySelector('[name="email"]');
      const projectInput = form.querySelector('[name="projectName"]');
      const msgInput = form.querySelector('[name="message"]');
      let valid = true;

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const projectVal = projectInput ? projectInput.value.trim() : '';
      const msgVal = msgInput ? msgInput.value.trim() : '';

      if (!nameVal || nameVal.length < 2) {
        if (nameInput) setInlineError(nameInput, 'Please enter your full name.');
        valid = false;
      }

      const phoneDigits = phoneVal.replace(/\D/g, '');
      if (!phoneVal || !/^[+\d\s()-]+$/.test(phoneVal) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        if (phoneInput) setInlineError(phoneInput, 'Please enter a valid phone number.');
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (emailInput) setInlineError(emailInput, 'Please enter a valid email address.');
        valid = false;
      }

      if (!projectVal || projectVal.length < 2) {
        if (projectInput) setInlineError(projectInput, 'Project Name is required.');
        valid = false;
      }

      if (!msgVal || msgVal.length < 5) {
        if (msgInput) setInlineError(msgInput, 'Please enter your message or query.');
        valid = false;
      }

      if (valid) {
        const subject = encodeURIComponent(`SEO & GEO Enquiry — ${projectVal} (${nameVal})`);
        const body = encodeURIComponent(
          `Full Name: ${nameVal}\n` +
          `Phone Number: ${phoneVal}\n` +
          `Email Address: ${emailVal}\n` +
          `Project Name: ${projectVal}\n` +
          `Message / Query:\n${msgVal}`
        );
        const href = `mailto:contact@shiprachauhan.com?subject=${subject}&body=${body}`;
        if (mailtoAnchor) mailtoAnchor.setAttribute('href', href);
        if (statusBox) {
          statusBox.classList.add('is-visible');
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        window.location.href = href;
      }
    });
  });

  // 17. Page-Specific Advanced 3D Animation System (v3d9)
  // No cursor-glow neon circle, no transform on body, touch & reduced-motion safe.
  (function initPageSpecific3D() {
    const pageId = (document.body.getAttribute('data-page') || '').trim();
    if (!pageId) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const setAnimCycle = (nodes, pattern) => {
      nodes.forEach((el, idx) => {
        el.setAttribute('data-anim', pattern[idx % pattern.length]);
        if (el.hasAttribute('data-reveal')) {
          el.style.transitionDelay = `${(idx % 4) * 75}ms`;
        }
      });
    };

    const addClass = (nodes, cls) => nodes.forEach((el) => el.classList.add(cls));

    // 3D tilt & magnetic pull intentionally removed across the entire website.
    // Replaced with 3D Floating, Layered Depth, 3D Flip, Holographic Shine,
    // Cherry-Red Glow Border, In-place 3D Hover Lift, 3D Rotation,
    // Spotlight Hover, Image Parallax & Scroll Reveal.

    const serviceCards = Array.from(document.querySelectorAll('.service-card'));
    const statBoxes = Array.from(document.querySelectorAll('.stat-box'));
    const serviceIcons = Array.from(document.querySelectorAll('.service-card__icon'));

    if (pageId === 'home') {
      const signals = Array.from(document.querySelectorAll('.hero-signal-card'));
      addClass(signals, 'sc-depth-card');
      addClass(signals.filter((_, i) => i === 0 || i === 2), 'sc-holo-card');
      addClass(serviceCards, 'sc-depth-card');
      addClass(serviceCards.filter((_, i) => i % 3 === 0), 'sc-holo-card');
      addClass(serviceCards.filter((_, i) => i % 3 === 1), 'sc-glow-border');
      addClass(statBoxes, 'sc-depth-card');
      setAnimCycle(serviceCards, ['fade-up', 'flip-y', 'zoom-in', 'fade-right', 'depth-zoom', 'fade-left']);
      setAnimCycle(statBoxes, ['depth-zoom', 'fade-up', 'flip-x', 'zoom-in']);
    } else if (pageId === 'about') {
      addClass(serviceCards, 'sc-depth-card');
      addClass(serviceCards.filter((_, i) => i % 2 === 0), 'sc-soft-glow');
      addClass(serviceCards.filter((_, i) => i % 2 === 1), 'sc-glass-depth');
      addClass(serviceIcons, 'sc-float-icon');
      setAnimCycle(serviceCards, ['depth-zoom', 'fade-left', 'fade-right', 'flip-y', 'rotate-in', 'zoom-in']);
    } else if (pageId === 'services') {
      const featured = Array.from(document.querySelectorAll('.service-featured-showcase'));
      const showcase = Array.from(document.querySelectorAll('.service-showcase-card'));
      const allSvc = [...featured, ...showcase];
      addClass(allSvc, 'sc-depth-card');
      addClass(allSvc, 'sc-holo-card');
      addClass(allSvc, 'sc-glow-border');
      setAnimCycle(allSvc, ['flip-x', 'flip-y', 'depth-zoom', 'rotate-in', 'fade-up', 'zoom-in']);
    } else if (pageId === 'on-page-seo') {
      addClass(serviceCards, 'sc-depth-card');
      addClass(serviceCards, 'sc-glow-border');
      setAnimCycle(serviceCards, ['fade-up', 'flip-x', 'depth-zoom', 'fade-left', 'fade-right']);
    } else if (pageId === 'technical-seo') {
      addClass(serviceCards, 'sc-depth-card');
      addClass(serviceIcons, 'sc-float-icon');
      setAnimCycle(serviceCards, ['flip-y', 'flip-x', 'rotate-in', 'flip-y']);
    } else if (pageId === 'off-page-seo') {
      addClass(serviceCards, 'sc-float-card');
      addClass(serviceCards.filter((_, i) => i % 2 === 0), 'sc-glow-border');
      setAnimCycle(serviceCards, ['fade-up', 'zoom-in', 'fade-right', 'fade-left']);
    } else if (pageId === 'local-seo') {
      addClass(serviceCards, 'sc-depth-card');
      addClass(serviceCards, 'sc-glow-border');
      setAnimCycle(serviceCards, ['map-unfold', 'depth-zoom', 'map-unfold', 'rotate-in']);
    } else if (pageId === 'ecommerce-seo') {
      addClass(serviceCards, 'sc-depth-card');
      addClass(serviceCards, 'sc-holo-card');
      setAnimCycle(serviceCards, ['zoom-in', 'flip-y', 'depth-zoom', 'flip-x']);
    } else if (pageId === 'geo-services') {
      addClass(serviceCards, 'sc-glass-depth');
      addClass(serviceCards, 'sc-glow-border');
      addClass(serviceCards, 'sc-depth-card');
      setAnimCycle(serviceCards, ['rotate-in', 'depth-zoom', 'flip-y', 'zoom-in']);
    } else if (['content-optimization', 'keyword-research', 'search-engine-optimization', 'website-seo-audit'].includes(pageId)) {
      addClass(serviceCards, 'sc-depth-card');
      setAnimCycle(serviceCards, ['fade-up', 'depth-zoom', 'rotate-in', 'flip-x']);
    } else if (pageId === 'blog') {
      const blogCards = Array.from(document.querySelectorAll('.blog-card'));
      blogCards.forEach((card, idx) => {
        card.classList.add('sc-depth-card');
        if (idx === 0) {
          card.classList.add('sc-blog-featured', 'sc-holo-card', 'sc-glow-border');
        } else {
          card.classList.add('sc-blog-regular');
          if (idx % 3 === 0) card.classList.add('sc-holo-card');
        }
      });
      setAnimCycle(blogCards, ['fade-up', 'zoom-in', 'flip-y', 'depth-zoom', 'fade-right', 'fade-left']);
    } else if (pageId === 'blog-detail') {
      const blocks = Array.from(document.querySelectorAll('.article-prose > h2, .article-prose > h3'));
      setAnimCycle(blocks, ['fade-up', 'fade-left']);
      blocks.forEach((el) => {
        if (!el.hasAttribute('data-reveal')) {
          el.setAttribute('data-reveal', '');
          if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries, o) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-revealed');
                  o.unobserve(entry.target);
                }
              });
            }, { threshold: 0.12 });
            obs.observe(el);
          } else {
            el.classList.add('is-revealed');
          }
        }
      });
    } else if (pageId === 'contact') {
      const contactCards = Array.from(document.querySelectorAll('.contact-detail-card'));
      const methodCards = Array.from(document.querySelectorAll('.methodology-card'));
      addClass(contactCards, 'sc-float-card');
      addClass(contactCards, 'sc-depth-card');
      addClass(contactCards, 'sc-glow-border');
      addClass(methodCards, 'sc-depth-card');
      addClass(methodCards.filter((_, i) => i === 1), 'sc-holo-card');
      setAnimCycle(contactCards, ['fade-left', 'zoom-in', 'fade-right']);
      setAnimCycle(methodCards, ['flip-y', 'depth-zoom', 'rotate-in']);
    }

    // Subtle scroll-linked Image Parallax (zero mouse tilt)
    if (!prefersReducedMotion && pageId === 'home') {
      const heroShape = document.querySelector('.hero__accent-shape');
      const heroPortrait = document.querySelector('.hero__portrait-frame');
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY || 0, 520);
          if (heroShape) heroShape.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
          if (heroPortrait) heroPortrait.style.transform = `translate3d(0, ${(y * 0.045).toFixed(1)}px, 0)`;
          ticking = false;
        });
      }, { passive: true });
    }
  })();

  // 18. Luxury 3D Interactive Modules (Carousel, Story Track, Glass/Iso Panels, Light-Sweep, Data Viz)
  (function initLuxuryInteractions() {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // A & D: Apply Glass & Isometric depth classes
    document.querySelectorAll('.hero-signal-card').forEach((el) => el.classList.add('sc-glass-panel'));
    document.querySelectorAll('.about-stats .stat-box, #core-competencies .service-card').forEach((el) => el.classList.add('sc-iso-panel'));

    // F: CTA Internal Light-Sweep (zero sliding/jumping)
    if (!prefersReducedMotion && isFinePointer) {
      document.querySelectorAll('.btn--primary, .btn--services').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const rect = btn.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          btn.style.setProperty('--btn-mx', `${x.toFixed(1)}%`);
          btn.style.setProperty('--btn-my', `${y.toFixed(1)}%`);
        });
      });
    }

    // B: Scroll-Controlled Vertical Diary-Style 3D Page-Flip (services.html)
    const bookFlip = document.getElementById('scPageFlip');
    const diaryTrack = document.getElementById('scDiaryTrack');
    if (bookFlip) {
      const pages = Array.from(bookFlip.querySelectorAll('.sc-flip-page'));
      const indexBtns = Array.from(bookFlip.querySelectorAll('.sc-book-index__btn'));
      const prevBtn = document.getElementById('scFlipPrev');
      const nextBtn = document.getElementById('scFlipNext');
      const counterEl = document.getElementById('scFlipCounter');
      const dotsWrap = document.getElementById('scFlipDots');
      const total = pages.length;
      let currentPage = 0;
      let scrollTick = false;

      const dots = pages.map((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'sc-carousel-dot' + (i === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `Go to service page ${i + 1}`);
        dot.addEventListener('click', () => flipTo(i));
        if (dotsWrap) dotsWrap.appendChild(dot);
        return dot;
      });

      const updateIndicators = (activeIdx) => {
        indexBtns.forEach((b, i) => b.classList.toggle('is-active', i === activeIdx));
        dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
        if (counterEl) {
          counterEl.textContent = `Page ${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }
      };

      const renderDiscreteBook = () => {
        pages.forEach((pg, i) => {
          const isTurned = i < currentPage;
          const isActive = i === currentPage;
          pg.style.transform = '';
          pg.style.opacity = '';
          pg.classList.toggle('is-turned', isTurned);
          pg.classList.toggle('is-active', isActive);
          pg.style.zIndex = isTurned ? String(i + 1) : String(total - i + 10);
        });
        updateIndicators(currentPage);
      };

      const syncDiaryFromScroll = () => {
        scrollTick = false;
        if (!diaryTrack || window.innerWidth <= 960 || prefersReducedMotion) return;
        const rect = diaryTrack.getBoundingClientRect();
        const scrollable = Math.max(1, diaryTrack.offsetHeight - bookFlip.offsetHeight - 96);
        const scrolled = Math.min(Math.max(0, 96 - rect.top), scrollable);
        const progress = scrolled / scrollable; // 0..1 across 6 pages (5 flips)
        const exactPos = progress * (total - 1);
        const activeIdx = Math.min(total - 1, Math.floor(exactPos + 0.001));
        const frac = exactPos - Math.floor(exactPos);
        currentPage = Math.min(total - 1, Math.round(exactPos));

        pages.forEach((pg, i) => {
          pg.classList.remove('is-turned', 'is-active');
          if (i < activeIdx) {
            pg.classList.add('is-turned');
            pg.style.transform = 'rotateX(176deg) scaleY(0.97)';
            pg.style.opacity = '0';
            pg.style.zIndex = String(i + 1);
          } else if (i === activeIdx) {
            pg.classList.add('is-active');
            const angle = activeIdx < total - 1 ? frac * 176 : 0;
            pg.style.transform = `rotateX(${angle.toFixed(1)}deg)`;
            pg.style.opacity = angle > 95 ? String(Math.max(0, 1 - (angle - 95) / 65)) : '1';
            pg.style.zIndex = String(total + 12);
          } else {
            pg.style.transform = 'rotateX(0deg)';
            pg.style.opacity = '1';
            pg.style.zIndex = String(total - i + 10);
          }
        });
        updateIndicators(currentPage);
      };

      const flipTo = (idx) => {
        const targetIdx = ((idx % total) + total) % total;
        currentPage = targetIdx;
        if (diaryTrack && window.innerWidth > 960 && !prefersReducedMotion) {
          const scrollable = Math.max(1, diaryTrack.offsetHeight - bookFlip.offsetHeight - 96);
          const trackTop = window.scrollY + diaryTrack.getBoundingClientRect().top - 96;
          const targetY = trackTop + (targetIdx / (total - 1)) * scrollable;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        } else {
          renderDiscreteBook();
        }
      };

      if (prevBtn) prevBtn.addEventListener('click', () => flipTo(currentPage - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => flipTo(currentPage + 1));
      indexBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = parseInt(btn.getAttribute('data-flip-to') || '0', 10);
          flipTo(target);
        });
      });

      bookFlip.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') flipTo(currentPage - 1);
        else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') flipTo(currentPage + 1);
      });

      window.addEventListener('scroll', () => {
        if (scrollTick) return;
        scrollTick = true;
        window.requestAnimationFrame(syncDiaryFromScroll);
      }, { passive: true });

      window.addEventListener('resize', () => {
        if (window.innerWidth <= 960) renderDiscreteBook();
        else syncDiaryFromScroll();
      }, { passive: true });

      if (window.innerWidth > 960 && !prefersReducedMotion) syncDiaryFromScroll();
      else renderDiscreteBook();
    }

    // B2: Reusable 3D Coverflow Carousel (#techAuditCoverflow & #offpageCoverflow)
    function initCoverflow(rootId, prevId, nextId, dotsId, labelPrefix) {
      const root = document.getElementById(rootId);
      if (!root) return;
      const viewport = root.querySelector('.sc-coverflow__viewport');
      const track = root.querySelector('.sc-coverflow__track');
      const cfCards = Array.from(root.querySelectorAll('.sc-coverflow__card'));
      cfCards.forEach((c) => {
        c.removeAttribute('data-reveal');
        c.removeAttribute('data-anim');
        c.removeAttribute('data-delay');
        c.classList.remove('is-revealed');
      });
      const prevBtn = document.getElementById(prevId);
      const nextBtn = document.getElementById(nextId);
      const dotsWrap = document.getElementById(dotsId);
      let cfIdx = 0;

      const syncCfHeight = () => {
        if (!viewport || !track) return;
        if (window.innerWidth <= 680) {
          viewport.style.minHeight = '';
          track.style.minHeight = '';
          return;
        }
        const maxH = cfCards.reduce((m, c) => Math.max(m, c.offsetHeight), 0);
        if (maxH > 0) {
          track.style.minHeight = `${maxH + 30}px`;
          viewport.style.minHeight = `${maxH + 64}px`;
        }
      };

      const cfDots = cfCards.map((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'sc-carousel-dot' + (i === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `${labelPrefix} ${i + 1}`);
        dot.addEventListener('click', () => goCf(i));
        if (dotsWrap) dotsWrap.appendChild(dot);
        return dot;
      });

      const renderCf = () => {
        const total = cfCards.length;
        const prevI = (cfIdx - 1 + total) % total;
        const nextI = (cfIdx + 1) % total;
        cfCards.forEach((card, i) => {
          card.classList.remove('is-active', 'is-prev', 'is-next');
          if (i === cfIdx) card.classList.add('is-active');
          else if (i === prevI) card.classList.add('is-prev');
          else if (i === nextI) card.classList.add('is-next');
        });
        cfDots.forEach((d, i) => d.classList.toggle('is-active', i === cfIdx));
        syncCfHeight();
      };

      const goCf = (idx) => {
        const total = cfCards.length;
        cfIdx = ((idx % total) + total) % total;
        renderCf();
      };

      if (prevBtn) prevBtn.addEventListener('click', () => goCf(cfIdx - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goCf(cfIdx + 1));
      cfCards.forEach((card, i) => {
        card.addEventListener('click', () => {
          if (i !== cfIdx) goCf(i);
        });
      });
      root.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') goCf(cfIdx - 1);
        else if (e.key === 'ArrowRight') goCf(cfIdx + 1);
      });
      window.addEventListener('resize', syncCfHeight, { passive: true });
      renderCf();
    }

    initCoverflow('techAuditCoverflow', 'techCfPrev', 'techCfNext', 'techCfDots', 'Audit slide');
    initCoverflow('offpageCoverflow', 'offCfPrev', 'offCfNext', 'offCfDots', 'Method slide');
    initCoverflow('localGbpCoverflow', 'localGbpPrev', 'localGbpNext', 'localGbpDots', 'GBP slide');

    // B3: Click-Only Interactive Arrow Slider for On-Page SEO "Why This Agency"
    const whySlider = document.getElementById('onpageWhySlider');
    if (whySlider) {
      const track = document.getElementById('onpageWhyTrack');
      const cards = track ? Array.from(track.querySelectorAll('.why-agency-card')) : [];
      const prevBtn = document.getElementById('onpageWhyPrev');
      const nextBtn = document.getElementById('onpageWhyNext');
      let pos = 0;

      const visibleCount = () => (window.innerWidth <= 768 ? 1 : 2);
      const maxPos = () => Math.max(0, cards.length - visibleCount());

      const updateSlider = () => {
        const max = maxPos();
        if (pos > max) pos = max;
        if (track && cards.length > 0) {
          const stepPx = cards[0].offsetWidth + 18;
          track.style.transform = `translate3d(-${(pos * stepPx).toFixed(1)}px, 0, 0)`;
        }
        if (prevBtn) prevBtn.disabled = pos <= 0;
        if (nextBtn) nextBtn.disabled = pos >= max;
      };

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (pos > 0) {
            pos -= 1;
            updateSlider();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (pos < maxPos()) {
            pos += 1;
            updateSlider();
          }
        });
      }
      window.addEventListener('resize', updateSlider, { passive: true });
      updateSlider();
    }

    // C: Floating WhatsApp & Phone Contact Buttons (All Pages)
    if (!document.querySelector('.sc-floating-contacts')) {
      const floatWrap = document.createElement('div');
      floatWrap.className = 'sc-floating-contacts';
      floatWrap.setAttribute('aria-label', 'Direct Contact Actions');
      floatWrap.innerHTML = `
        <a href="https://wa.me/919718159724" target="_blank" rel="noopener noreferrer" class="sc-float-btn sc-float-btn--wa" aria-label="Chat on WhatsApp (+91 97181 59724)" title="Chat on WhatsApp">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.58 1.97 1.09.97 2.01 1.27 2.3 1.41.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/>
          </svg>
        </a>
        <a href="tel:+919718159724" class="sc-float-btn sc-float-btn--phone" aria-label="Call +91 97181 59724" title="Call +91 97181 59724">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </a>
      `;
      document.body.appendChild(floatWrap);
    }

    // H: Smooth Count-Up Animation for Verified Metrics
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const animateCount = (el, target, suffix) => {
        if (el.dataset.counted === '1') return;
        el.dataset.counted = '1';
        const duration = 900;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = `${target}${suffix}`;
        };
        requestAnimationFrame(tick);
      };

      const countEls = Array.from(document.querySelectorAll('.sc-countup'));
      const countObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const t = parseInt(el.getAttribute('data-target') || '0', 10);
          const s = el.getAttribute('data-suffix') || '';
          if (t > 0) animateCount(el, t, s);
          obs.unobserve(el);
        });
      }, { threshold: 0.25 });
      countEls.forEach((el) => countObs.observe(el));

      // Also count-up numeric .stat-box__num values (10+ Yrs, 100%)
      document.querySelectorAll('.stat-box__num').forEach((el) => {
        const txt = el.textContent.trim();
        const m = txt.match(/^(\d+)(.*)$/);
        if (!m) return;
        const target = parseInt(m[1], 10);
        const suffix = m[2];
        const obs = new IntersectionObserver((entries, o) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCount(el, target, suffix);
            o.unobserve(el);
          });
        }, { threshold: 0.25 });
        obs.observe(el);
      });
    }
  })();
});
