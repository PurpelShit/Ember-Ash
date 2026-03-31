/* ================================================
   EMBER & ASH — MAIN SCRIPT
   Architecture: isolated init functions, DOMContentLoaded controller
================================================ */

/* ── MENU DATA ── */
const menuDataStore = {
  classic: [
    {
      name: 'Cappuccino "Grand Crema"',
      subtitle: 'Smooth espresso with dense micro-foam and hazelnut notes',
      price: '$8.50 / 250ml',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
      badge: { text: '⭐ Bestseller', type: 'primary' }
    },
    {
      name: 'Espresso "Truffle"',
      subtitle: 'Double-shot dark roast with rich chocolate undertones',
      price: '$6.00 / 150ml',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400',
      badge: { text: '🔥 Most Ordered', type: 'secondary' }
    },
    {
      name: 'Specialty "East Rock"',
      subtitle: 'Rare single origin with fruity and floral finish',
      price: '$10.00 / 200ml',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
      urgency: '⚡ Only 6 available today'
    },
    {
      name: 'Flat White "Ember Classic"',
      subtitle: 'Velvety double ristretto with steamed whole milk',
      price: '$7.50 / 180ml',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400'
    }
  ],
  signature: [
    {
      name: 'Ash Latte',
      subtitle: 'Activated charcoal latte with vanilla and oat milk',
      price: '$9.00 / 300ml',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
      badge: { text: "✨ Chef's Pick", type: 'primary' },
      urgency: 'Limited daily batch'
    },
    {
      name: 'Ember Cold Brew',
      subtitle: '18-hour cold steep, served over large ice, hint of citrus',
      price: '$8.00 / 350ml',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400'
    },
    {
      name: 'Spiced Cortado',
      subtitle: 'Espresso with cardamom-infused milk, cinnamon dust',
      price: '$7.00 / 160ml',
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510bd3f5?w=400'
    }
  ],
  bakery: [
    {
      name: 'Almond Croissant',
      subtitle: 'Twice-baked with frangipane, flaked almonds, powdered sugar',
      price: '$4.50',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400'
    },
    {
      name: 'Chocolate Sourdough',
      subtitle: 'Dark chocolate chunks in naturally leavened sourdough',
      price: '$5.00',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'
    },
    {
      name: 'Cardamom Roll',
      subtitle: 'Soft Nordic-style roll with cardamom sugar and pearl sugar topping',
      price: '$4.00',
      image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400'
    }
  ]
};

/* ── CART STATE (persists across tab switches) ── */
let cartCount = 0;

function updateCartBadges() {
  document.querySelectorAll('.nav__cart-badge, .menu__cart-badge').forEach(b => {
    b.textContent = cartCount;
  });
}

/* ════════════════════════════
   INIT: NAV
════════════════════════════ */
function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const overlay = document.getElementById('nav-overlay');
  const closeBtn = document.querySelector('.nav-overlay__close');
  const overlayLinks = document.querySelectorAll('.nav-overlay__link, .nav-overlay__btn');

  // Scrolled state
  const onScroll = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  function openMenu() {
    overlay.classList.add('is-active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  overlayLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Escape key closes overlay
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('is-active')) closeMenu();
  });

  // Smooth scroll for all nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ════════════════════════════
   INIT: CART
════════════════════════════ */
function initCart() {
  updateCartBadges();
}

/* ════════════════════════════
   INIT: TABS
════════════════════════════ */
function initTabs() {
  const tabs = document.querySelectorAll('.menu__tab');
  const carousel = document.querySelector('.menu__carousel');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  tabs.forEach(tab => {
    tab.addEventListener('click', e => {
      if (e.currentTarget.classList.contains('active')) return;
      tabs.forEach(t => t.classList.remove('active'));
      e.currentTarget.classList.add('active');
      if (carousel) carousel.scrollTo({ left: 0, behavior: 'smooth' });

      const category = e.currentTarget.dataset.tab;
      if (!prefersReduced && typeof gsap !== 'undefined') {
        gsap.to('.menu-card', {
          opacity: 0, duration: 0.2, ease: 'power2.in',
          onComplete: () => renderCards(category, true)
        });
      } else {
        renderCards(category);
      }
    });
  });
}

/* ════════════════════════════
   INIT: CAROUSELS
════════════════════════════ */
function initCarousels() {
  const carousel = document.querySelector('.menu__carousel');
  const prevBtn = document.querySelector('.menu__arrow--prev');
  const nextBtn = document.querySelector('.menu__arrow--next');

  function updateArrows() {
    if (!carousel || !prevBtn || !nextBtn) return;
    const atStart = carousel.scrollLeft <= 4;
    const atEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 4;
    prevBtn.style.opacity = atStart ? '0.3' : '1';
    prevBtn.style.pointerEvents = atStart ? 'none' : 'auto';
    nextBtn.style.opacity = atEnd ? '0.3' : '1';
    nextBtn.style.pointerEvents = atEnd ? 'none' : 'auto';
  }

  if (prevBtn) prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -320, behavior: 'smooth' });
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: 320, behavior: 'smooth' });
  });
  if (carousel) {
    carousel.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
  }

  // Mobile order bar scroll
  const mobileOrderBtn = document.getElementById('mobile-order-btn');
  if (mobileOrderBtn) {
    mobileOrderBtn.addEventListener('click', () => {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ── RENDER CARDS (shared by initTabs + initial load) ── */
function renderCards(category, isTabSwitch = false) {
  const track = document.getElementById('menu-track');
  if (!track) return;
  const items = menuDataStore[category];
  track.innerHTML = '';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <div class="menu-card__image-container">
        ${item.badge ? `<span class="menu-card__badge menu-card__badge--${item.badge.type}">${item.badge.text}</span>` : ''}
        <img src="${item.image}" alt="${item.name} coffee drink at Ember &amp; Ash" class="menu-card__img" width="320" height="220" loading="lazy">
        <div class="menu-card__overlay"></div>
      </div>
      <div class="menu-card__body">
        <h3 class="menu-card__name">${item.name}</h3>
        <p class="menu-card__subtitle">${item.subtitle}</p>
        <a href="#order" class="menu-card__details-link">Details</a>
        <div class="menu-card__bottom">
          <div>
            <span class="menu-card__price">${item.price}</span>
            ${item.urgency ? `<span class="menu-card__urgency" aria-label="Urgency notice">${item.urgency}</span>` : ''}
          </div>
          <button class="menu-card__add-btn" aria-label="Add ${item.name} to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </button>
        </div>
      </div>
    `;
    track.appendChild(card);

    card.querySelector('.menu-card__add-btn').addEventListener('click', function() {
      cartCount++;
      updateCartBadges();
      this.classList.remove('is-animating');
      void this.offsetWidth;
      this.classList.add('is-animating');
    });
  });

  if (!prefersReduced && typeof gsap !== 'undefined' && isTabSwitch) {
    gsap.fromTo('.menu-card',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.08, ease: 'power3.out' }
    );
  }

  // Re-check arrow states after new cards render
  const carousel = document.querySelector('.menu__carousel');
  if (carousel) carousel.dispatchEvent(new Event('scroll'));
}

/* ════════════════════════════
   INIT: FORMS
════════════════════════════ */
function initForms() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-message');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let isValid = true;

    form.querySelectorAll('input[required]').forEach(input => {
      input.classList.remove('is-invalid');
      const val = input.value.trim();

      if (input.type === 'tel') {
        const phoneValid = /^[+]?[\d\s\-().]{7,15}$/.test(val);
        if (!phoneValid) { isValid = false; input.classList.add('is-invalid'); }
      } else if (input.type === 'email') {
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!emailValid) { isValid = false; input.classList.add('is-invalid'); }
      } else if (input.type === 'checkbox') {
        if (!input.checked) isValid = false;
      } else {
        if (!val) { isValid = false; input.classList.add('is-invalid'); }
      }
    });

    if (!isValid) {
      if (!prefersReduced && typeof gsap !== 'undefined') {
        gsap.to(form, { x: [-8, 8, -8, 8, 0], duration: 0.4, ease: 'power2.inOut' });
      }
    } else {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.style.display = 'block';
        if (!prefersReduced && typeof gsap !== 'undefined') {
          gsap.fromTo(successMsg, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
        }
      }
    }
  });
}

/* ════════════════════════════
   INIT: MOBILE BAR
════════════════════════════ */
function initMobileBar() {
  const bar = document.getElementById('mobile-order-bar');
  const closeBtn = document.querySelector('.mobile-order-bar__close');
  if (!bar || !closeBtn) return;
  if (sessionStorage.getItem('orderBarDismissed')) return;

  window.addEventListener('scroll', () => {
    bar.classList.toggle('mobile-order-bar--visible', window.scrollY > 300);
  }, { passive: true });

  closeBtn.addEventListener('click', () => {
    bar.classList.remove('mobile-order-bar--visible');
    sessionStorage.setItem('orderBarDismissed', 'true');
  });
}

/* ════════════════════════════
   INIT: ANIMATIONS
════════════════════════════ */
function initAnimations() {
  if (typeof gsap === 'undefined' || typeof Lenis === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lenis smooth scroll
  const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  gsap.ticker.add(time => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
  gsap.registerPlugin(ScrollTrigger);

  if (prefersReduced) return;

  // ── PAGE LOAD sequence ──
  gsap.fromTo('.nav', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.1, ease: 'power3.out' });
  gsap.fromTo('.hero__label', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' });
  gsap.fromTo('.hero__title-line', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, delay: 0.5, ease: 'power3.out' });
  gsap.fromTo('.hero__desc', { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.8, ease: 'power3.out' });
  gsap.fromTo('.hero__cta', { opacity: 0, scale: 0.88 }, { opacity: 1, scale: 1, duration: 0.5, delay: 1.0, ease: 'power3.out' });
  gsap.fromTo('.hero__image-wrapper', { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.9, delay: 0.6, ease: 'power3.out' });

  const st = { start: 'top 85%', once: true };

  // ── SCROLL TRIGGERS ──
  gsap.fromTo('.social-proof__item', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.social-proof', ...st } });
  gsap.fromTo('.why__item', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.why-section', ...st } });
  gsap.fromTo('.about__content', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.about-section', ...st } });
  gsap.fromTo('.about__image-column', { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.about-section', ...st } });
  gsap.fromTo('.menu__header-row', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.menu-section', ...st } });
  gsap.fromTo('.menu-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.menu-section', ...st } });
  gsap.fromTo('.origin-card', { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.origins-section', ...st } });
  gsap.fromTo('.order__content', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.order-section', ...st } });
  gsap.fromTo('.order__image-column', { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.order-section', ...st } });
  gsap.fromTo('.contact__locations, .contact__form-col', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.contact-section', ...st } });
  gsap.fromTo('.trust-signals__item', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.trust-signals', ...st } });
  gsap.fromTo('.footer__col', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.footer', ...st } });

  // ── FLOATING HEART ──
  gsap.fromTo('.order__heart-icon', { y: 0 }, { y: -8, duration: 1.25, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // ── SOCIAL PROOF COUNTERS ──
  document.querySelectorAll('.social-proof__number').forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const isDecimal = counter.hasAttribute('data-decimal');
    gsap.to(counter, {
      scrollTrigger: { trigger: '.social-proof', start: 'top 85%', once: true },
      innerHTML: target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerHTML: isDecimal ? 0.1 : 1 },
      onUpdate() { if (isDecimal) counter.innerHTML = Number(this.targets()[0].innerHTML).toFixed(1); },
      onComplete() { counter.innerHTML = isDecimal ? target.toFixed(1) : target.toLocaleString() + '+'; }
    });
  });
}

/* ════════════════════════════
   INIT: COOKIE CONSENT
════════════════════════════ */
function initCookieConsent() {
  const consentPopup = document.getElementById('cookie-consent');
  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');

  if (!consentPopup || !acceptBtn || !declineBtn) return;

  const cookieChoice = localStorage.getItem('emberAndAshCookieConsent');

  if (!cookieChoice) {
    consentPopup.style.display = 'block';
    setTimeout(() => {
      consentPopup.classList.add('is-visible');
    }, 100);
  }

  const hidePopup = (choice) => {
    localStorage.setItem('emberAndAshCookieConsent', choice);
    consentPopup.classList.remove('is-visible');
    setTimeout(() => {
      consentPopup.style.display = 'none';
    }, 400);
  };

  acceptBtn.addEventListener('click', () => hidePopup('accepted'));
  declineBtn.addEventListener('click', () => hidePopup('declined'));
}

/* ════════════════════════════
   BOOT
════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderCards('classic');
  initNav();
  initCarousels();
  initTabs();
  initForms();
  initCart();
  initMobileBar();
  initCookieConsent();
  initAnimations(); // always last
});
