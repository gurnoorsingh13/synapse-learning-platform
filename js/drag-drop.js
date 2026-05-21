/**
 * @module drag-drop
 * @description Drag-and-drop interactions for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Covers AI/ML/DL card sorting (Section 2),
 *              emoji classification, and ML classification (Section 7).
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { addXP, showToast } from './xp-system.js';

/* ── Module State ─────────────────────────────────────── */

/** @type {string|null} Currently dragged card id (AI/ML/DL) */
let draggedId = null;

/** @type {string|null} Currently dragged classification image id */
let clfDragId = null;

/** @type {string|null} Currently dragged ML classification image id */
let mlclfDragId = null;

/* ── Drop-zone event handlers (AI / ML / DL game) ───── */

/**
 * Dragover handler for AI/ML/DL drop zones.
 * @param {DragEvent} e
 */
export function dzOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add('over');
}

/**
 * Dragleave handler for AI/ML/DL drop zones.
 * @param {DragEvent} e
 */
export function dzLeave(e) {
  e.currentTarget.classList.remove('over');
}

/**
 * Drop handler for AI/ML/DL drop zones.
 * @param {DragEvent} e
 * @param {string} zone - 'ai' | 'ml' | 'dl'
 */
export function dzDrop(e, zone) {
  e.preventDefault();
  e.currentTarget.classList.remove('over');
  if (!draggedId) return;

  const card = document.getElementById(draggedId);
  if (!card) return;

  const ans = card.dataset.ans;
  const correct = (ans === zone);

  const item = document.createElement('div');
  item.className = 'dropped-item ' + (correct ? 'correct-item' : 'wrong-item');
  item.textContent = (correct ? '✓ ' : '✗ ') + card.textContent;
  document.getElementById('dz-' + zone + '-items').appendChild(item);

  card.style.opacity = '.3';
  card.draggable = false;

  if (correct) {
    addXP(20, 'Correct Classification!');
  } else {
    showToast(
      '❌ ' + card.textContent + ' → Should be ' + ans,
      'linear-gradient(135deg,#ef4444,#b91c1c)'
    );
  }

  draggedId = null;
}

/* ── Classification drag (Section 2 inline) ──────────── */

/**
 * Dragover handler for classification zones.
 * @param {DragEvent} e
 */
export function czOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add('over');
}

/**
 * Dragleave handler for classification zones.
 * @param {DragEvent} e
 */
export function czLeave(e) {
  e.currentTarget.classList.remove('over');
}

/**
 * Drop handler for classification zones.
 * @param {DragEvent} e
 * @param {string} cat - expected category (e.g. 'cat', 'dog')
 */
export function czDrop(e, cat) {
  e.preventDefault();
  e.currentTarget.classList.remove('over');
  if (!clfDragId) return;

  const el = document.getElementById(clfDragId);
  if (!el) return;

  const correct = (el.dataset.cat === cat);
  const item = document.createElement('div');
  item.style.cssText = 'font-size:22px;padding:4px';
  item.textContent = el.textContent;
  document.getElementById('cz-' + cat + '-items').appendChild(item);

  el.style.opacity = '.3';
  el.draggable = false;

  if (correct) {
    addXP(15, 'Classified Correctly!');
    const fb = $('clf-feedback');
    if (fb) fb.textContent = '✅ Correct! Keep going!';
  } else {
    const fb = $('clf-feedback');
    if (fb) fb.textContent = '❌ Oops! Check the category again.';
  }

  clfDragId = null;
}

/* ── ML Classification drag (Section 7) ─────────────── */

/**
 * Dragover handler for ML classification zones.
 * @param {DragEvent} e
 */
export function mlczOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add('over');
}

/**
 * Dragleave handler for ML classification zones.
 * @param {DragEvent} e
 */
export function mlczLeave(e) {
  e.currentTarget.classList.remove('over');
}

/**
 * Drop handler for ML classification zones.
 * @param {DragEvent} e
 * @param {string} cat - expected category (e.g. 'animal', 'fruit')
 */
export function mlczDrop(e, cat) {
  e.preventDefault();
  e.currentTarget.classList.remove('over');
  if (!mlclfDragId) return;

  const el = document.getElementById(mlclfDragId);
  if (!el) return;

  const correct = (el.dataset.cat === cat);
  const item = document.createElement('span');
  item.style.cssText = 'font-size:20px;padding:2px';
  item.textContent = el.textContent;
  document.getElementById('mlcz-' + cat + '-items').appendChild(item);

  el.style.opacity = '.3';
  el.draggable = false;

  if (correct) addXP(15, 'Classified!');
  mlclfDragId = null;
}

/* ── Initialisation ───────────────────────────────────── */

/**
 * Set up dragstart listeners on all draggable elements.
 * Includes basic touch-drag support where feasible.
 */
export function initDragDrop() {
  // AI / ML / DL cards
  document.querySelectorAll('.drag-card').forEach(el => {
    el.addEventListener('dragstart', e => {
      draggedId = el.id;
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragend', () => el.classList.remove('dragging'));
  });

  // Section 2 classification images
  document.querySelectorAll('.c-img').forEach(el => {
    el.addEventListener('dragstart', e => {
      clfDragId = el.id;
      e.dataTransfer.effectAllowed = 'move';
    });
  });

  // Section 7 ML classification images
  document.querySelectorAll('.ml-c-img').forEach(el => {
    el.addEventListener('dragstart', e => {
      mlclfDragId = el.id;
      e.dataTransfer.effectAllowed = 'move';
    });
  });

  // ── Basic touch support for drag cards ───────────────
  _addTouchDrag('.drag-card', (el) => { draggedId = el.id; });
  _addTouchDrag('.c-img', (el) => { clfDragId = el.id; });
  _addTouchDrag('.ml-c-img', (el) => { mlclfDragId = el.id; });
}

/**
 * Add touch-based drag to elements matching selector.
 * @param {string} selector
 * @param {Function} onStart - callback(el) on touch start
 * @private
 */
function _addTouchDrag(selector, onStart) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('touchstart', (e) => {
      onStart(el);
      el.classList.add('dragging');
    }, { passive: true });

    el.addEventListener('touchend', () => {
      el.classList.remove('dragging');
    }, { passive: true });
  });
}
