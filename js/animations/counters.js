/**
 * counters.js — LLM stat counter animation
 * Animates numeric values from 0 to their data-count target value
 * when the parent section scrolls into view.
 * @module animations/counters
 */

import { CONFIG } from '../data/config.js';

/**
 * Animate all elements with a [data-count] attribute.
 * Counts up from 0 to the target number over CONFIG.COUNTER_DURATION ms.
 * Large values are formatted as "B+" (billions) or "M+" (millions).
 * @private
 */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    let cur = 0;
    const fps = 60;
    const inc = target / (CONFIG.COUNTER_DURATION / 1000 * fps);

    const timer = setInterval(() => {
      cur = Math.min(cur + inc, target);

      if (target >= 1e11) {
        el.textContent = Math.round(cur / 1e9) + 'B+';
      } else if (target >= 1e9) {
        el.textContent = Math.round(cur / 1e6) + 'M+';
      } else {
        el.textContent = Math.round(cur);
      }

      if (cur >= target) clearInterval(timer);
    }, 1000 / fps);
  });
}

/**
 * Initialize counter animations.
 * Uses IntersectionObserver to trigger counting when section #s4
 * scrolls into view (threshold 0.2). Fires only once.
 */
export function initCounterAnimation() {
  const target = document.getElementById('s4');
  if (!target) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(target);
}
