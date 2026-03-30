document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof gsap !== 'undefined' && typeof Lenis !== 'undefined') {
        const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        gsap.ticker.add((time) => { lenis.raf(time * 1000) });
        gsap.ticker.lagSmoothing(0);
        gsap.registerPlugin(ScrollTrigger);
    }
    
    // JS array for menu/products to populate later
    const menuData = [];
    
    // Core functions to be implemented
    initNavigation();
    initHero();
    initWhyUs();
    initAbout();
    initMenu();
    initOrigins();
    initOrder();
    initContact();
    initCRO();
});

function initNavigation() {
    const nav = document.getElementById('nav');
    const hamburger = document.querySelector('.nav__hamburger');
    const overlay = document.getElementById('nav-overlay');
    const closeBtn = document.querySelector('.nav-overlay__close');
    const overlayLinks = document.querySelectorAll('.nav-overlay__link, .nav-overlay__btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    });

    function openMenu() {
        overlay.classList.add('is-active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        overlay.classList.remove('is-active');
        document.body.style.overflow = '';
    }

    if(hamburger) hamburger.addEventListener('click', openMenu);
    if(closeBtn) closeBtn.addEventListener('click', closeMenu);

    overlayLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('is-active')) {
            closeMenu();
        }
    });
}

function initHero() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.nav',
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.5, delay: 0.1, ease: 'power3.out' }
        );
        gsap.fromTo('.hero__label', 
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' }
        );
        gsap.fromTo('.hero__title-line',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, delay: 0.5, ease: 'power3.out' }
        );
        gsap.fromTo('.hero__desc',
            { opacity: 0 },
            { opacity: 1, duration: 0.8, delay: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo('.hero__cta',
            { opacity: 0, scale: 0.88 },
            { opacity: 1, scale: 1, duration: 0.5, delay: 1.0, ease: 'power3.out' }
        );
        gsap.fromTo('.hero__image-wrapper',
            { opacity: 0, x: 50 },
            { opacity: 1, x: 0, duration: 0.9, delay: 0.6, ease: 'power3.out' }
        );
    }
}

function initWhyUs() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.why__item',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.why-section', start: 'top 85%', once: true } }
        );
    }
}

function initAbout() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.about__content',
            { opacity: 0, x: -40 },
            { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.about-section', start: 'top 85%', once: true } }
        );
        gsap.fromTo('.about__image-column',
            { opacity: 0, x: 40 },
            { opacity: 1, x: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.about-section', start: 'top 85%', once: true } }
        );
    }
}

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
            badge: { text: '✨ Chef\'s Pick', type: 'primary' },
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

function initMenu() {
    const track = document.getElementById('menu-track');
    const tabs = document.querySelectorAll('.menu__tab');
    const prevBtn = document.querySelector('.menu__arrow--prev');
    const nextBtn = document.querySelector('.menu__arrow--next');
    const carousel = document.querySelector('.menu__carousel');
    let isInitialMenuRender = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.menu__header-row',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.menu-section', start: 'top 85%', once: true } }
        );
    }

    function renderCards(category, isTabSwitch = false) {
        const items = menuDataStore[category];
        track.innerHTML = '';
        
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="menu-card__image-container">
                    ${item.badge ? `<span class="menu-card__badge menu-card__badge--${item.badge.type}">${item.badge.text}</span>` : ''}
                    <img src="${item.image}" alt="${item.name}" class="menu-card__img" loading="lazy">
                    <div class="menu-card__overlay"></div>
                </div>
                <div class="menu-card__body">
                    <h3 class="menu-card__name">${item.name}</h3>
                    <p class="menu-card__subtitle">${item.subtitle}</p>
                    <a href="#" class="menu-card__details-link">Details</a>
                    <div class="menu-card__bottom">
                        <div>
                            <span class="menu-card__price">${item.price}</span>
                            ${item.urgency ? `<span class="menu-card__urgency">${item.urgency}</span>` : ''}
                        </div>
                        <button class="menu-card__add-btn" aria-label="Add to cart">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        </button>
                    </div>
                </div>
            `;
            track.appendChild(card);
        });

        const cartBtns = track.querySelectorAll('.menu-card__add-btn');
        cartBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.remove('is-animating');
                void this.offsetWidth; 
                this.classList.add('is-animating');
                
                const badges = document.querySelectorAll('.nav__cart-badge, .menu__cart-badge');
                badges.forEach(b => {
                    b.innerText = (parseInt(b.innerText) || 0) + 1;
                });
            });
        });

        if (!prefersReducedMotion && typeof gsap !== 'undefined') {
            if (isInitialMenuRender) {
                gsap.fromTo('.menu-card', 
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.menu-section', start: 'top 85%', once: true } }
                );
                isInitialMenuRender = false;
            } else if (isTabSwitch) {
                gsap.fromTo('.menu-card', 
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.3, stagger: 0.1, ease: 'power3.out' }
                );
            }
        }
    }

    if(track) renderCards('classic');

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            if (e.target.classList.contains('active')) return;
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            if(carousel) carousel.scrollTo({ left: 0, behavior: 'smooth' });
            
            if (!prefersReducedMotion && typeof gsap !== 'undefined') {
                gsap.to('.menu-card', {
                    opacity: 0,
                    duration: 0.2,
                    ease: 'power2.in',
                    onComplete: () => {
                        renderCards(e.target.dataset.tab, true);
                    }
                });
            } else {
                renderCards(e.target.dataset.tab);
            }
        });
    });

    if (prevBtn && nextBtn && carousel) {
        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -320, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }
}

function initOrigins() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.origin-card',
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.origins-section', start: 'top 85%', once: true } }
        );
    }
}

function initOrder() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.order__content',
            { opacity: 0, x: -40 },
            { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.order-section', start: 'top 85%', once: true } }
        );
        gsap.fromTo('.order__image-column',
            { opacity: 0, x: 40 },
            { opacity: 1, x: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.order-section', start: 'top 85%', once: true } }
        );
        gsap.fromTo('.order__heart-icon', 
            { y: 0 },
            { y: -8, duration: 1.25, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
    }
}

function initContact() {
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-message');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.contact__locations, .contact__form-col',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.contact-section', start: 'top 85%', once: true } }
        );
    }

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            const inputs = form.querySelectorAll('input[required]');
            
            inputs.forEach(input => {
                input.classList.remove('is-invalid');
                if(!input.value.trim() && input.type !== 'checkbox') {
                    isValid = false;
                    input.classList.add('is-invalid');
                }
                if(input.type === 'checkbox' && !input.checked) {
                    isValid = false;
                }
            });

            if(!isValid) {
                if(typeof gsap !== 'undefined') {
                    gsap.to(form, {x: [-8,8,-8,8,0], duration: 0.4, ease: "power2.inOut"});
                }
            } else {
                form.style.display = 'none';
                successMsg.style.display = 'block';
                if(typeof gsap !== 'undefined') {
                    gsap.fromTo(successMsg, {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: 0.5, ease: 'power3.out'});
                }
            }
        });
    }
}

function initCRO() {
    const mobileBar = document.getElementById('mobile-order-bar');
    const mobileClose = document.querySelector('.mobile-order-bar__close');
    
    if (mobileBar && mobileClose) {
        if (!sessionStorage.getItem('orderBarDismissed')) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    mobileBar.classList.add('mobile-order-bar--visible');
                } else {
                    mobileBar.classList.remove('mobile-order-bar--visible');
                }
            });
            mobileClose.addEventListener('click', () => {
                mobileBar.classList.remove('mobile-order-bar--visible');
                sessionStorage.setItem('orderBarDismissed', 'true');
            });
        }
    }

    const counters = document.querySelectorAll('.social-proof__number');
    if (counters.length > 0 && typeof gsap !== 'undefined') {
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isDecimal = counter.hasAttribute('data-decimal');
            
            gsap.to(counter, {
                scrollTrigger: { trigger: '.social-proof', start: 'top 85%', once: true },
                innerHTML: target,
                duration: 2,
                ease: 'power2.out',
                snap: { innerHTML: isDecimal ? 0.1 : 1 },
                onUpdate: function() {
                    if(isDecimal) counter.innerHTML = Number(this.targets()[0].innerHTML).toFixed(1);
                },
                onComplete: function() {
                    counter.innerHTML = isDecimal ? target.toFixed(1) : target.toLocaleString() + '+';
                }
            });
        });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo('.trust-signals__item',
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.trust-signals', start: 'top 85%', once: true } }
        );
        gsap.fromTo('.footer__col',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.footer', start: 'top 85%', once: true } }
        );
    }
}
