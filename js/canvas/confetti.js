/**
 * confetti.js — Canvas-based confetti celebration system
 * Launches 140 colorful confetti pieces that fall and spin.
 * Auto-hides after 3.5 seconds.
 * @module canvas/confetti
 */

import { $ } from '../utils/dom.js';

/** Confetti piece count */
const PIECE_COUNT = 140;

/** Confetti color palette */
const COLORS = ['#fbbf24', '#8b5cf6', '#00c8ff', '#e879f9', '#4ade80', '#fb923c'];

/** Duration before hiding confetti canvas (ms) */
const DISPLAY_DURATION = 3500;

/** @type {HTMLCanvasElement} */
let cv;

/** @type {CanvasRenderingContext2D} */
let ctx;

/** Active confetti pieces */
let pieces = [];

/** Whether the animation loop is running */
let running = false;

/**
 * Animation loop — updates and renders all confetti pieces.
 * @private
 */
function loop() {
  if (!running) return;

  ctx.clearRect(0, 0, cv.width, cv.height);

  pieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.dr;
    if (p.y > cv.height) p.y = -10;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  requestAnimationFrame(loop);
}

/**
 * Launch a confetti celebration.
 * Creates 140 colorful spinning rectangles that fall from the top.
 * The confetti canvas auto-hides after 3.5 seconds.
 */
export function launchConfetti() {
  cv = $('confetti-canvas');
  if (!cv) return;

  ctx = cv.getContext('2d');
  cv.style.display = 'block';
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;

  pieces = [];
  for (let i = 0; i < PIECE_COUNT; i++) {
    pieces.push({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height - cv.height,
      w: 7 + Math.random() * 8,
      h: 4 + Math.random() * 5,
      r: Math.random() * Math.PI * 2,
      dr: (Math.random() - 0.5) * 0.18,
      vx: (Math.random() - 0.5) * 3,
      vy: 3 + Math.random() * 4,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: 1
    });
  }

  if (!running) {
    running = true;
    loop();
  }

  setTimeout(() => {
    running = false;
    cv.style.display = 'none';
  }, DISPLAY_DURATION);
}
