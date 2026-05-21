/**
 * @module navigation
 * @description Navigation utilities for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Smooth-scroll goto, scroll progress bar,
 *              active section highlighting, mobile menu toggle.
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';

/* ── Public API ───────────────────────────────────────── */

/**
 * Smooth-scroll to a section by its element id.
 * @param {string} id - DOM element id (e.g. 's1', 's9')
 */
export function goto(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Initialise all navigation features.
 * Called once from main.js after DOM is ready.
 */
export function initNavigation() {
  // ── Scroll progress bar & Nav Scroll Effects ────────
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    const prog = $('scroll-prog');
    if (prog) prog.style.width = pct + '%';

    // Toggle frosted glass scroll class
    const navbar = document.querySelector('nav');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
      } else {
        navbar.classList.remove('nav-scrolled');
      }
    }
  }, { passive: true });

  // ── Nav active section tracking ──────────────────────
  const sections = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'];
  const links = document.querySelectorAll('.nav-link[data-section]');

  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('nav-active'));
        const active = document.querySelector(
          '.nav-link[data-section="' + e.target.id + '"]'
        );
        if (active) active.classList.add('nav-active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) navObs.observe(el);
  });

  // ── Mobile hamburger toggle ──────────────────────────
  const toggle = $('nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const navLinks = document.querySelector('nav .nav-links');
      if (navLinks) navLinks.classList.toggle('nav-open');
    });
  }
}
