/**
 * stars.js — Starfield background generator
 * Creates 120 twinkling star divs with randomized sizes,
 * positions, and animation timing.
 * @module animations/stars
 */

import { $ } from '../utils/dom.js';

/** Total number of star elements to generate */
const STAR_COUNT = 120;

/**
 * Initialize the star field by appending star divs to the #stars container.
 * Each star has random position, size, and CSS custom properties for
 * twinkle animation timing.
 */
export function initStars() {
  const starsEl = $('stars');
  if (!starsEl) return;

  for (let i = 0; i < STAR_COUNT; i++) {
    const s = document.createElement('div');
    s.className = 'star';

    const size = Math.random() < 0.8 ? 1 : 2;
    s.style.cssText = [
      `left:${Math.random() * 100}%`,
      `top:${Math.random() * 100}%`,
      `width:${size}px`,
      `height:${size}px`,
      `--d:${2 + Math.random() * 4}s`,
      `--dl:${Math.random() * 5}s`,
      `--lo:${0.1 + Math.random() * 0.3}`,
      `--hi:${0.5 + Math.random() * 0.5}`
    ].join(';');

    starsEl.appendChild(s);
  }
}
