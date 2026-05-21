/**
 * hero-canvas.js — Hero section neural network particle canvas
 * Full particle network animation with mouse-reactive gradient.
 * Uses requestAnimationFrame with document.hidden check for efficiency.
 * @module canvas/hero-canvas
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

/** Particle node array */
let nodes = [];

/** Mouse position for radial gradient */
let mx = 0;
let my = 0;

/** Node color palette */
const NODE_COLORS = ['#00c8ff', '#8b5cf6', '#e879f9'];

/**
 * Create particle nodes based on canvas area.
 * @private
 */
function initNodes() {
  nodes = [];
  const count = Math.min(CONFIG.HERO_MAX_NODES, Math.floor(W * H / CONFIG.HERO_NODE_DENSITY));
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 1 + Math.random() * 2,
      c: NODE_COLORS[Math.floor(Math.random() * 3)],
      p: Math.random() * Math.PI * 2
    });
  }
}

/**
 * Handle canvas resize — update dimensions and regenerate nodes.
 * @private
 */
function resize() {
  W = cv.width = window.innerWidth;
  H = cv.height = window.innerHeight;
  initNodes();
}

/**
 * Main render loop. Draws:
 * 1. Mouse-following radial gradient overlay
 * 2. Connection lines between nearby nodes
 * 3. Glowing particle nodes with phase-based pulsing
 * @private
 */
function draw() {
  // Pause rendering when tab is hidden
  if (document.hidden) {
    requestAnimationFrame(draw);
    return;
  }

  ctx.clearRect(0, 0, W, H);

  // Mouse-reactive gradient
  const g = ctx.createRadialGradient(mx, my, 0, mx, my, 600);
  g.addColorStop(0, 'rgba(139,92,246,.06)');
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Update node positions
  nodes.forEach((n) => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
    n.p += 0.02;
  });

  // Draw connection lines
  ctx.lineWidth = 0.5;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < CONFIG.HERO_CONNECTION_DISTANCE) {
        ctx.strokeStyle = `rgba(139,92,246,${(1 - d / CONFIG.HERO_CONNECTION_DISTANCE) * 0.22})`;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // Draw glowing nodes
  nodes.forEach((n) => {
    const gw = (Math.sin(n.p) + 1) * 0.5;
    ctx.shadowBlur = 8 + gw * 14;
    ctx.shadowColor = n.c;
    ctx.fillStyle = n.c;
    ctx.globalAlpha = 0.35 + gw * 0.45;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r * (1 + gw * 0.3), 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  requestAnimationFrame(draw);
}

/**
 * Initialize the hero canvas neural network animation.
 * Sets up the canvas, resize listener, mouse tracking, and starts the render loop.
 */
export function initHeroCanvas() {
  cv = $('hero-canvas');
  if (!cv) return;

  ctx = cv.getContext('2d');

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  window.addEventListener('resize', resize);
  resize();
  draw();
}
