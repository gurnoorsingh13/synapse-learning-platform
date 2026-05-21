/**
 * @module labs/drawing-lab
 * @description Quick Draw AI — Pattern Recognition Lab.
 *              Canvas drawing with mouse + touch support,
 *              randomised AI guess with confidence bars.
 * @author Gurnoor Singh
 */

import { $ } from '../utils/dom.js';
import { addXP } from '../xp-system.js';

/* ── Public API ───────────────────────────────────────── */

/**
 * Initialise the drawing canvas with mouse and touch event handlers.
 */
export function initDrawCanvas() {
  const cv = $('draw-canvas');
  if (!cv) return;

  const ctx = cv.getContext('2d');
  let drawing = false;

  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 12;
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
 * Clear the drawing canvas and reset prediction display.
 */
export function clearDraw() {
  const cv = $('draw-canvas');
  if (!cv) return;

  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, cv.width, cv.height);

  $('draw-guess').textContent = 'Draw something!';
  $('draw-bars').innerHTML = '';
}

/**
 * Simulate an AI guess on the drawing with random confidence bars.
 * Awards 15 XP.
 */
export function guessDraw() {
  const objects = [
    { name: '🐱 Cat',       conf: Math.random() * .4 + .5  },
    { name: '🐶 Dog',       conf: Math.random() * .25       },
    { name: '🏠 House',     conf: Math.random() * .2        },
    { name: '🌳 Tree',      conf: Math.random() * .15       },
    { name: '✈️ Airplane',  conf: Math.random() * .1        }
  ];

  objects.sort(() => Math.random() - .5);
  objects[0].conf = Math.random() * .2 + .65;

  $('draw-guess').textContent = objects[0].name + ' (' + Math.round(objects[0].conf * 100) + '%)';

  const sorted = [...objects].sort((a, b) => b.conf - a.conf);

  $('draw-bars').innerHTML = sorted.map(o => `
    <div class="sent-bar-wrap">
      <div class="sent-bar-label"><span style="font-size:12px">${o.name}</span><span style="color:var(--blue);font-family:var(--fd);font-size:10px">${Math.round(o.conf * 100)}%</span></div>
      <div class="sent-bar"><div class="sent-bar-fill" style="width:${o.conf * 100}%;background:linear-gradient(90deg,var(--blue),var(--purple))"></div></div>
    </div>`).join('');

  addXP(15, 'Drawing Analyzed!');
}
