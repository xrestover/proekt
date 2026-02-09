// скрипты сайта
// тут: анимации при прокрутке, мобильное меню, подсветка активной страницы, форма (демо)

// Reveal-on-scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('show');
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll('.animate').forEach((el) => observer.observe(el));

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));

  // Close menu when clicking a link
  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => nav.classList.remove('open'));
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('open')) return;
    const target = e.target;
    if (target === toggle) return;
    if (nav.contains(target)) return;
    nav.classList.remove('open');
  });
}

// Active link highlight
(function setActiveNav() {
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === path) a.classList.add('active');
  });
})();

// Header shadow on scroll
(function headerOnScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Soft form submit (demo)
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      const old = btn.textContent;
      btn.textContent = 'Заявка отправлена ✓';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = old;
        btn.disabled = false;
        form.reset();
      }, 1800);
    }
  });
}
