const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const mobileCta = document.querySelector('.mobile-cta');

const updateScrollState = () => {
  const scrolled = window.scrollY > 36;
  header?.classList.toggle('is-scrolled', scrolled);

  if (hero && mobileCta) {
    const heroPassed = hero.getBoundingClientRect().bottom < 120;
    mobileCta.classList.toggle('is-visible', heroPassed);
  }
};

updateScrollState();
window.addEventListener('scroll', updateScrollState, { passive: true });
window.addEventListener('resize', updateScrollState);

document.querySelectorAll('.faq__item').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq__item[open]').forEach((openItem) => {
      if (openItem !== item) openItem.removeAttribute('open');
    });
  });
});

document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  link.addEventListener('click', () => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: 'Azul de Novo V4',
        contact_channel: 'WhatsApp'
      });
    }
  });
});
