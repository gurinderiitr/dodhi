const revealElements = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -30px 0px'
  }
);

revealElements.forEach((element) => observer.observe(element));

const hero = document.querySelector('.hero');
const heroVisual = document.querySelector('.hero-visual');
const cursorGlow = document.querySelector('.cursor-glow');

if (!prefersReducedMotion && hero && heroVisual) {
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 22;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 22;

    heroVisual.style.setProperty('--px', `${x}px`);
    heroVisual.style.setProperty('--py', `${y}px`);
  });

  hero.addEventListener('pointerleave', () => {
    heroVisual.style.setProperty('--px', '0px');
    heroVisual.style.setProperty('--py', '0px');
  });
}

if (!prefersReducedMotion && cursorGlow) {
  window.addEventListener('pointermove', (event) => {
    cursorGlow.style.opacity = '1';
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  window.addEventListener('pointerleave', () => {
    cursorGlow.style.opacity = '0';
  });
}

const counterElements = document.querySelectorAll('[data-counter]');

const animateCounter = (counterElement) => {
  const target = Number(counterElement.getAttribute('data-counter'));
  const suffix = counterElement.getAttribute('data-suffix') || '';

  if (!Number.isFinite(target)) {
    return;
  }

  const durationMs = 1300;
  const startTime = performance.now();

  const formatValue = (value) => {
    const rounded = Math.round(value);
    return `${rounded.toLocaleString('en-IN')}${suffix}`;
  };

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    counterElement.textContent = formatValue(current);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.45
  }
);

counterElements.forEach((counterElement) => {
  if (prefersReducedMotion) {
    const target = Number(counterElement.getAttribute('data-counter'));
    const suffix = counterElement.getAttribute('data-suffix') || '';
    counterElement.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
    return;
  }

  counterObserver.observe(counterElement);
});

const form = document.querySelector('.join-form');
const note = form ? form.querySelector('.form-note') : null;

if (form && note) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();

    note.textContent = name
      ? `Thanks, ${name}. Dodhi team will call you shortly.`
      : 'Thanks. Dodhi team will call you shortly.';

    form.reset();
  });
}
