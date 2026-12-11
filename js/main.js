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

  // 3. Mobile Navigation Drawer
  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (navToggle) navToggle.addEventListener('click', () => toggleDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => toggleDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) toggleDrawer(false);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }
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

  // 8. Interactive FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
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
    document.body.style.overflow = '';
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
          <button type="button" class="sc-popup-close" id="scPopupClose" aria-label="Close consultation popup">&times;</button>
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
            <button type="submit" class="btn btn--primary sc-popup-submit">Submit</button>
            <div class="sc-popup-status" id="scPopupStatus" role="status" aria-live="polite">
              Opening your email client to send this inquiry to <a id="scPopupMailto" href="mailto:contact@shiprachauhan.com" style="text-decoration:underline;font-weight:700;">contact@shiprachauhan.com</a>.
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    const previousOverflow = document.body.style.overflow;
    const closeBtn = overlay.querySelector('#scPopupClose');
    const form = overlay.querySelector('#scPopupForm');
    const statusBox = overlay.querySelector('#scPopupStatus');
    const mailtoAnchor = overlay.querySelector('#scPopupMailto');

    const closePopup = () => {
      overlay.classList.remove('is-open');
      document.body.style.overflow = previousOverflow;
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
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    });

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
      let valid = true;

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const emailVal = emailInput.value.trim();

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

      if (valid) {
        const subject = encodeURIComponent(`Callback Request — ${nameVal}`);
        const body = encodeURIComponent(
          `Full Name: ${nameVal}\nContact Number: ${phoneVal}\nEmail Address: ${emailVal}`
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
});
