/* ══════════════════════════════════════════
   ASHLEY MWELESA PORTFOLIO — script.js
   ══════════════════════════════════════════ */

'use strict';

/* ── 1. NAVBAR: scroll shadow + active link ── */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function onScroll() {
  /* shadow on scroll */
  navbar.classList.toggle('scrolled', window.scrollY > 30);

  /* active link highlight */
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load


/* ── 2. MOBILE NAV TOGGLE ── */
const navToggle  = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navLinksEl.classList.contains('open'));
});

/* Close mobile menu when a link is clicked */
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinksEl.classList.remove('open'));
});


/* ── 3. INTERSECTION OBSERVER — fade-in on scroll ── */
const fadeEls = document.querySelectorAll('.fade');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => fadeObserver.observe(el));


/* ── 4. SKILL BARS — animate width when visible ── */
const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      /* The target width is stored in the inline style already;
         we just trigger the CSS transition by confirming it */
      el.style.width = el.style.width; // re-trigger reflow
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });

barFills.forEach(bar => {
  const targetWidth = bar.style.width;
  bar.style.width   = '0';             // start at 0
  setTimeout(() => barObserver.observe(bar), 100); // short delay ensures reset paints first
  bar._targetWidth  = targetWidth;
});

/* Re-apply target width once bar enters viewport */
const barObserver2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target._targetWidth;
      barObserver2.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

barFills.forEach(bar => barObserver2.observe(bar));


/* ── 5. SMOOTH SCROLL for older browsers (fallback) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── 6. PROJECT CARDS — highlight on hover via JS (progressive enhancement) ── */
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 12px 40px rgba(46,31,20,.14)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});


/* ── 7. HERO FADE-IN on page load ── */
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .fade').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 150);
  });
});
