// ═══════════════════════════════════════════════════════════════════
// NJJK – Script
// ═══════════════════════════════════════════════════════════════════

// ── THEME TOGGLE ──
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// ── MOBILE MENU ──
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.querySelector('.mobile-overlay');
  
  if (nav.classList.contains('mobile-open')) {
    closeMenu();
  } else {
    nav.classList.add('mobile-open');
    hamburger.classList.add('open');
    overlay.classList.add('visible');
  }
}

function closeMenu() {
  const nav = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.querySelector('.mobile-overlay');
  
  nav.classList.remove('mobile-open');
  hamburger.classList.remove('open');
  overlay.classList.remove('visible');
}

// Initialize all on page load
function initAll() {
  initTheme();
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  initScrollReveal();
  initBackToTop();
}

document.addEventListener('DOMContentLoaded', initAll);

// ── STICKY NAV SHADOW ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ── TAB SWITCHER ──
function showTab(name, btn) {
  document.querySelectorAll('.tt-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tt-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
}

// ── SCROLL REVEAL ANIMATIONS ──
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  reveals.forEach(el => observer.observe(el));
}

// ── BACK TO TOP BUTTON ──
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ── INITIALIZE ON PAGE LOAD ──
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollReveal();
  initBackToTop();
});
