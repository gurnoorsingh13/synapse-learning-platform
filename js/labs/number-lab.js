/**
 * @module labs/number-lab
 * @description Number Classifier — Neural Network Lab.
 *              Digit drawing canvas (lineWidth 22) + random classification.
 * @author Gurnoor Singh
 */

import { $ } from '../utils/dom.js';
import { addXP } from '../xp-system.js';

/* ── Public API ───────────────────────────────────────── */

/**
 * Initialise the number drawing canvas with mouse and touch events.
 * Uses lineWidth 22 for thick digit strokes.
 */
export function initNumCanvas() {
  const cv = $('num-canvas');
  if (!cv) return;

  const ctx = cv.getContext('2d');
  let drawing = false;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  /**
   * Get position from mouse event relative to canvas.
   * @param {MouseEvent} e
   * @returns {{x: number, y: number}}
   */
  function pos(e) {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  /**
   * Get position from touch event relative to canvas.
   * @param {TouchEvent} e
   * @returns {{x: number, y: number}}
   */
  function touchPos(e) {
    const r = cv.getBoundingClientRect();
    const t = e.touches[0];
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  }

  // Mouse events
  cv.onmousedown = e => {
    drawing = true;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };
  cv.onmousemove = e => {
    if (!drawing) return;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };
  cv.onmouseup = cv.onmouseleave = () => drawing = false;

  // Touch events
  cv.addEventListener('touchstart', e => {
    e.preventDefault();
    drawing = true;
    const p = touchPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }, { passive: false });

  cv.addEventListener('touchmove', e => {
    e.preventDefault();
    if (!drawing) return;
    const p = touchPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }, { passive: false });

  cv.addEventListener('touchend', () => drawing = false);
}

/**
 * Clear the digit canvas and reset result display.
 */
export function clearNum() {
  const cv = $('num-canvas');
  if (!cv) return;

  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, cv.width, cv.height);

  $('num-result').textContent = '?';
  $('num-conf').textContent = 'Draw a digit 0-9';
}

/**
 * Simulate neural network digit classification.
 * Random digit with random confidence 65–90%.
 * Awards 15 XP.
 */
export function classifyNum() {
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const pick = digits[Math.floor(Math.random() * 10)];
  const conf = Math.round(Math.random() * 25 + 65);

  $('num-result').textContent = pick;
  $('num-conf').textContent = 'Confidence: ' + conf + '%';

  addXP(15, 'Digit Classified!');
}
