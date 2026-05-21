/**
 * ending-canvas.js — Ending section particle network canvas
 * Purple-tinted particle system for the "Journey Complete" section.
 * Pauses when off-screen using document.hidden check.
 * @module canvas/ending-canvas
 */

import { $ } from '../utils/dom.js';
import { CONFIG } from '../data/config.js';

/** @type {HTMLCanvasElement} */
let cv;

/** @type {CanvasRenderingContext2D} */
let ctx;

/** Canvas dimensions */
let W = 0;
let H = 0;

/** Particle array */
let pts = [];

/**
 * Resize canvas and regenerate particles.
 * @private
 */
function resize() {
  W = cv.width = cv.offsetWidth;
  H = cv.height = cv.offsetHeight;
  pts = [];
  for (let i = 0; i < CONFIG.ENDING_NODE_COUNT; i++) {
    pts.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      p: Math.random() * Math.PI * 2
    });
  }
}

/** Connection line max distance */
const CONNECTION_DIST = 120;

/**
 * Main render loop.
 * Draws connection lines and glowing purple particles.
 * @private
 */
function draw() {
  // Pause when tab is hidden
  if (document.hidden) {
    requestAnimationFrame(draw);
    return;
  }

  ctx.clearRect(0, 0, W, H);

  // Update positions
  pts.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    p.p += 0.015;
  });

  // Draw connection lines
  ctx.lineWidth = 0.4;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < CONNECTION_DIST) {
        ctx.strokeStyle = `rgba(139,92,246,${(1 - d / CONNECTION_DIST) * 0.3})`;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }

  // Draw particles
  pts.forEach((p) => {
    const g = (Math.sin(p.p) + 1) * 0.5;
    ctx.fillStyle = 'rgba(139,92,246,' + (0.3 + g * 0.4) + ')';
    ctx.shadowBlur = 6 + g * 10;
    ctx.shadowColor = '#8b5cf6';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  requestAnimationFrame(draw);
}

/**
 * Initialize the ending section particle canvas.
 * Sets up canvas, resize listener, and starts the render loop
 * after a short delay to ensure layout is complete.
 */
export function initEndingCanvas() {
  cv = $('ending-canvas');
  if (!cv) return;

  ctx = cv.getContext('2d');

  window.addEventListener('resize', () => {
    resize();
  });

  // Delay to allow layout to settle
  setTimeout(() => {
    resize();
    draw();
  }, 100);
}
