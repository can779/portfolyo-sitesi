// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Dışarı tıklayınca kapat
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

// ─── SCROLL REVEAL ───
// Sayfa kaydırıldıkça elemanları göster
const revealElements = document.querySelectorAll(
  '.about-grid, .skill-card, .project-card, .contact-item'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

// ─── ACTIVE NAV LINK ───
// Hangi bölümde olduğunu nav'da vurgula
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = '#c8f060';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(section => navObserver.observe(section));

// ─── NAV SCROLL EFFECT ───
// Scroll edince nav'ın arka planını koyulaştır
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.padding = '0.75rem 3rem';
  } else {
    nav.style.padding = '1.25rem 3rem';
  }
});

// ─── SMOOTH SCROLL ───
// Nav linklerine tıklayınca yumuşak geç
links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navLinks.classList.remove('open');
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});