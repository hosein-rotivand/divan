/* ============ کسب و مال — script.js ============ */

/* ---------- 1. Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- 2. Course slider (mobile) ---------- */
(function courseSlider() {
  const slider = document.getElementById('courses-slider');
  const dots = document.querySelectorAll('.sdot');
  if (!slider || !dots.length) return;

  const isSliderMode = () => window.innerWidth <= 768;
  const cardWidth = () => {
    const card = slider.querySelector('.course-card');
    if (!card) return 1;
    return card.getBoundingClientRect().width + 16; // card + gap
  };

  const setActive = (index) => {
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  };

  const syncFromScroll = () => {
    if (!isSliderMode()) return;
    const index = Math.round(Math.abs(slider.scrollLeft) / cardWidth());
    setActive(Math.min(index, dots.length - 1));
  };

  slider.addEventListener('scroll', syncFromScroll, { passive: true });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      if (!isSliderMode()) return;
      const index = Number(dot.dataset.index);
      const direction = slider.scrollWidth > slider.clientWidth ? -1 : 1; // RTL
      slider.scrollTo({ left: direction * index * cardWidth(), behavior: 'smooth' });
      setActive(index);
    });
  });

  window.addEventListener('resize', () => {
    if (!isSliderMode()) dots.forEach((d, i) => d.classList.toggle('active', i === 0));
  });
})();

/* ---------- 3. Animated counters (stats) ---------- */
(function statsCounter() {
  const toPersian = (num) => String(num).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

  const animate = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const value = Math.round(target * eased);
      el.textContent = toPersian(value) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('[data-count]').forEach((el) => observer.observe(el));
})();

/* ---------- 4. Newsletter form ---------- */
(function newsletter() {
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');
  const message = document.getElementById('form-message');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    message.classList.remove('error');
    if (!valid) {
      message.classList.add('error');
      message.textContent = 'لطفاً یک آدرس ایمیل معتبر وارد کنید.';
      input.focus();
      return;
    }

    message.textContent = 'عضویت شما در خبرنامه با موفقیت ثبت شد. ✔';
    form.reset();
  });
})();

/* ============ V2: Mobile nav toggle ============ */
(function navToggle() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ============ V2: Course page interactions ============ */
(function coursePage() {
  // curriculum accordion
  document.querySelectorAll('.accordion-head').forEach((head) => {
    head.addEventListener('click', () => {
      const body = head.nextElementSibling;
      const expanded = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', String(!expanded));
      body.classList.toggle('open', !expanded);
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach((q) => {
    q.addEventListener('click', () => {
      const a = q.nextElementSibling;
      const expanded = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!expanded));
      a.classList.toggle('open', !expanded);
    });
  });

  // active tab on scroll
  const tabs = document.querySelectorAll('.course-tab');
  const sections = [...tabs].map((t) => document.querySelector(t.getAttribute('href'))).filter(Boolean);
  if (!sections.length) return;

  const tabObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        tabs.forEach((t) => t.classList.toggle('active', t.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach((s) => tabObserver.observe(s));
})();
