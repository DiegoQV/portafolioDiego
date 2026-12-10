const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const siteHeader = document.querySelector('.site-header');

function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', `${siteHeader.offsetHeight}px`);
}

updateHeaderHeight();
if ('ResizeObserver' in window) {
  new ResizeObserver(updateHeaderHeight).observe(siteHeader, { box: 'border-box' });
}

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const revealInset = Math.min(112, Math.round(window.innerHeight * 0.15));
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: `0px 0px -${revealInset}px 0px` });

  document.querySelectorAll('[data-reveal]').forEach((card) => {
    if (card.getBoundingClientRect().top >= window.innerHeight - revealInset) {
      card.classList.add('will-reveal');
      observer.observe(card);
    }
  });
}

const demo = document.querySelector('#ppym-demo');
const openDemo = document.querySelector('[data-open-demo]');
const demoControls = Array.from(demo.querySelectorAll('.demo-controls button'));
const demoSteps = demo.querySelectorAll('.demo-step');

function showDemoStep(activeControl) {
  const activeStep = activeControl.getAttribute('aria-controls');
  for (const control of demoControls) {
    control.setAttribute('aria-pressed', String(control === activeControl));
  }
  for (const step of demoSteps) {
    step.hidden = step.id !== activeStep;
  }
}

if (typeof demo.showModal === 'function') {
  openDemo.hidden = false;
  openDemo.addEventListener('click', () => {
    showDemoStep(demoControls[0]);
    demo.showModal();
  });
  for (const control of demoControls) {
    control.addEventListener('click', () => showDemoStep(control));
  }
}
