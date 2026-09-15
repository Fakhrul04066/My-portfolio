const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('.theme-icon');
const savedTheme = localStorage.getItem('portfolio-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const useDark = savedTheme ? savedTheme === 'dark' : prefersDark;

function applyTheme(isDark) {
  root.classList.toggle('dark', isDark);
  if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
  themeToggle?.setAttribute('aria-pressed', String(isDark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#07111f' : '#f6f8fb');
}

applyTheme(useDark);

themeToggle?.addEventListener('click', () => {
  const isDark = !root.classList.contains('dark');
  applyTheme(isDark);
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  navLinks?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}

menuButton?.addEventListener('click', () => {
  const open = navLinks?.classList.toggle('open') ?? false;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});

navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!navLinks?.classList.contains('open')) return;
  if (!event.target.closest('.nav')) closeMenu();
});

const progress = document.getElementById('scrollProgress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
  if (progress) progress.style.width = `${value}%`;
}
updateProgress();
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navItems = [...document.querySelectorAll('.nav-links a')];
const sectionObserver = new IntersectionObserver(entries => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
  });
}, { rootMargin: '-30% 0px -55% 0px', threshold: [0.01, 0.25, 0.5] });
sections.forEach(section => sectionObserver.observe(section));

const copyEmail = document.getElementById('copyEmail');
copyEmail?.addEventListener('click', async () => {
  const email = 'fakhrulof02@gmail.com';
  const original = copyEmail.textContent;
  try {
    await navigator.clipboard.writeText(email);
    copyEmail.textContent = 'Email copied ✓';
  } catch {
    window.location.href = `mailto:${email}`;
    return;
  }
  setTimeout(() => { copyEmail.textContent = original; }, 1800);
});

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const subject = String(data.get('subject') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (message.length < 20) {
    if (formFeedback) formFeedback.textContent = 'Please write at least 20 characters in your message.';
    return;
  }

  const mailSubject = encodeURIComponent(subject);
  const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  if (formFeedback) formFeedback.textContent = 'Opening your email app…';
  window.location.href = `mailto:fakhrulof02@gmail.com?subject=${mailSubject}&body=${mailBody}`;
});

document.getElementById('backToTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
