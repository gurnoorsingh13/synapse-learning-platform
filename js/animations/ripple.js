/**
 * ripple.js — Material-style button ripple effect
 * Uses event delegation on document to create a ripple span
 * on any .btn click, then removes it after the animation.
 * @module animations/ripple
 */

/**
 * Initialize the button ripple effect.
 * Attaches a single click handler to the document that creates
 * an expanding ripple animation on any element with the `.btn` class.
 */
export function initRippleEffect() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.cssText = [
      `width:${size}px`,
      `height:${size}px`,
      `left:${e.clientX - rect.left - size / 2}px`,
      `top:${e.clientY - rect.top - size / 2}px`
    ].join(';');

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
}
