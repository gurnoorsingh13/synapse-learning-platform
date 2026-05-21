/**
 * reveal.js — Scroll-triggered reveal animations
 * Uses IntersectionObserver to add the 'visible' class to elements
 * as they scroll into view, with staggered animation delays.
 * @module animations/reveal
 */

/**
 * Initialize scroll-reveal animations.
 * - Adds `reveal` and `reveal-delay-N` classes to interactive cards,
 *   section titles, tags, and dividers.
 * - Observes them with IntersectionObserver (threshold 0.12).
 * - Adds `visible` class when elements enter the viewport.
 */
export function initRevealAnimations() {
  // Add reveal class to interactive/content elements with staggered delays
  document.querySelectorAll(
    '.app-card,.card,.lab-card,.h-card,.ml-branch,.scenario-card,.llm-stat,.quiz-card'
  ).forEach((el, i) => {
    el.classList.add('reveal');
    el.classList.add('reveal-delay-' + Math.min(6, (i % 6) + 1));
  });

  // Add reveal class to typography elements (no stagger)
  document.querySelectorAll('.sec-title,.sec-sub,.sec-tag,.divider').forEach((el) => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
  });

  // Observe all reveal elements
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}
