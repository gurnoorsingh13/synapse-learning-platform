/**
 * ml-bg-canvas.js — ML Universe background particle canvas
 * Multi-color particles with connection lines for the ML Universe section.
 * Pauses when off-screen using document.hidden check.
 * @module canvas/ml-bg-canvas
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
let ps = [];

/** Multi-color palette for ML particles */
const PARTICLE_COLORS = ['#00c8ff', '#8b5cf6', '#e879f9', '#fb923c'];

/** Connection line max distance */
const CONNECTION_DIST = 100;

/**
 * Resize canvas and regenerate particles.
 * @private
 */
function resize() {
  W = cv.width = cv.offsetWidth;
  H = cv.height = cv.offsetHeight;
  ps = [];
  for (let i = 0; i < CONFIG.ML_BG_NODE_COUNT; i++) {
    ps.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      p: Math.random() * Math.PI * 2,
      c: PARTICLE_COLORS[Math.floor(Math.random() * 4)]
    });
  }
}

/**
 * Main render loop.
 * Draws connection lines and multi-color glowing particles.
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
  ps.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    p.p += 0.01;
  });

  // Draw connection lines
  for (let i = 0; i < ps.length; i++) {
    for (let j = i + 1; j < ps.length; j++) {
      const dx = ps[i].x - ps[j].x;
      const dy = ps[i].y - ps[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < CONNECTION_DIST) {
        ctx.strokeStyle = `rgba(139,92,246,${(1 - d / CONNECTION_DIST) * 0.15})`;
        ctx.lineWidth = 0.4;
        ctx.beginPath();
        ctx.moveTo(ps[i].x, ps[i].y);
        ctx.lineTo(ps[j].x, ps[j].y);
        ctx.stroke();
      }
    }
  }

  // Draw particles
  ps.forEach((p) => {
    const g = (Math.sin(p.p) + 1) * 0.5;
    ctx.fillStyle = p.c;
    ctx.globalAlpha = 0.15 + g * 0.2;
    ctx.shadowBlur = 4;
    ctx.shadowColor = p.c;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  requestAnimationFrame(draw);
}

/**
 * Initialize the ML Universe background particle canvas.
 * Sets up canvas, resize listener, and starts the render loop
 * after a short delay to ensure layout is complete.
 */
export function initMLBgCanvas() {
  cv = $('ml-bg-canvas');
  if (!cv) return;

  ctx = cv.getContext('2d');

  window.addEventListener('resize', () => resize());

  // Delay to allow layout to settle
  setTimeout(() => {
    resize();
    draw();
  }, 200);
}
