/**
 * cursor.js — Custom cursor system
 * Smooth trailing cursor with lerp interpolation.
 * Uses requestAnimationFrame instead of setInterval for performance.
 * Skips initialization on touch devices.
 * @module animations/cursor
 */

import { $ } from '../utils/dom.js';
import { lerp } from '../utils/math.js';

/** Cursor position (instant) */
let cx = 0;
let cy = 0;

/** Ring position (trailing, lerped) */
let rx = 0;
let ry = 0;

/** Whether the animation loop is running */
let running = false;

/**
 * Animation loop — updates the trailing ring position every frame.
 * Pauses when the document tab is hidden.
 * @private
 */
function animate() {
  if (!running) return;
  if (document.hidden) {
    requestAnimationFrame(animate);
    return;
  }

  rx = lerp(rx, cx, 0.1);
  ry = lerp(ry, cy, 0.1);

  const ring = $('cur2');
  if (ring) {
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
  }

  requestAnimationFrame(animate);
}

/**
 * Initialize the custom cursor system.
 * Attaches mousemove listener and starts the trailing ring animation.
 * Skips on touch-primary devices.
 */
export function initCursor() {
  // Skip on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  document.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    const dot = $('cur');
    if (dot) {
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
    }
  });

  running = true;
  requestAnimationFrame(animate);
}
