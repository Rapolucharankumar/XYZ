/**
 * XYZ — AI Visibility Intelligence Platform
 * Prototype Interactions Script
 *
 * Implements all 6 required interactions:
 * 1. Sticky Nav on Scroll
 * 2. Hero Entrance Animation
 * 3. CTA Button Hovers (CSS-handled)
 * 4. Pricing Toggle (Monthly/Annual)
 * 5. FAQ Accordion
 * 6. Scroll-Reveal Cards
 */

/* ── 1. Sticky Nav on Scroll ─────────────────── */
(function initStickyNav() {
  const nav = document.getElementById('mainNav');
  const annBar = document.getElementById('announcementBar');

  function updateNav() {
    const scrolled = window.scrollY > 60;
    if (scrolled) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    // Adjust nav top when announcement bar is present
    const annVisible = annBar && annBar.style.display !== 'none';
    nav.style.top = annVisible ? annBar.offsetHeight + 'px' : '0';
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
})();

/* ── 2. Hero Entrance Animation ─────────────── */
(function initHeroEntrance() {
  const items = document.querySelectorAll('[data-animate]');
  const delays = {
    'hero-0': 0,
    'hero-1': 100,
    'hero-2': 250,
    'hero-3': 400,
    'hero-4': 550,
    'hero-5': 700,
  };

  // Small timeout so DOM is painted
  setTimeout(() => {
    items.forEach(el => {
      const key = el.dataset.animate;
      const delay = delays[key] ?? 0;
      setTimeout(() => {
        el.classList.add('hero-entered');
      }, delay);
    });
  }, 100);
})();

/* ── 4. Pricing Toggle ──────────────────────── */
(function initPricingToggle() {
  const toggle = document.getElementById('pricingToggle');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const annualLabel = document.getElementById('annualLabel');

  const starterPrice = document.getElementById('starterPrice');
  const growthPrice = document.getElementById('growthPrice');
  const starterNote = document.getElementById('starterNote');
  const growthNote = document.getElementById('growthNote');

  let isAnnual = false;

  const prices = {
    starter: { monthly: 49, annual: 39 },
    growth: { monthly: 149, annual: 119 },
  };

  function updatePrices() {
    const mode = isAnnual ? 'annual' : 'monthly';

    // Animate price change
    [starterPrice, growthPrice].forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
    });

    setTimeout(() => {
      starterPrice.textContent = prices.starter[mode];
      growthPrice.textContent = prices.growth[mode];

      starterNote.textContent = isAnnual ? `Save $${(prices.starter.monthly - prices.starter.annual) * 12}/yr` : '';
      growthNote.textContent = isAnnual ? `Save $${(prices.growth.monthly - prices.growth.annual) * 12}/yr` : '';

      [starterPrice, growthPrice].forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        el.style.transition = 'opacity 200ms ease, transform 200ms ease';
      });
    }, 150);
  }

  function setToggleState(annual) {
    isAnnual = annual;
    toggle.setAttribute('aria-checked', annual ? 'true' : 'false');

    if (annual) {
      annualLabel.classList.add('active-label');
      monthlyLabel.classList.remove('active-label');
    } else {
      monthlyLabel.classList.add('active-label');
      annualLabel.classList.remove('active-label');
    }

    updatePrices();
  }

  toggle.addEventListener('click', () => setToggleState(!isAnnual));
})();

/* ── 5. FAQ Accordion ────────────────────────── */
let openFaqIndex = null;

function toggleFaq(index) {
  const items = document.querySelectorAll('.faq-item');

  if (openFaqIndex === index) {
    // Close current
    items[index].classList.remove('open');
    openFaqIndex = null;
    return;
  }

  // Close previously open
  if (openFaqIndex !== null && items[openFaqIndex]) {
    items[openFaqIndex].classList.remove('open');
  }

  // Open new
  items[index].classList.add('open');
  openFaqIndex = index;
}

/* ── 6. Scroll-Reveal Cards ──────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on index within parent
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.querySelectorAll('.scroll-reveal'))
          : [];
        const index = siblings.indexOf(entry.target);
        const delay = Math.min(index * 100, 500);

        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
})();

/* ── Smooth scroll for anchor links ──────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
