/**
 * @module ethics-game
 * @description Deepfake detection game and ethics scenario picker
 *              for Synapse Section 6.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { DEEPFAKE_ITEMS } from './data/deepfake-data.js';
import { addXP } from './xp-system.js';

/* ── Module State ─────────────────────────────────────── */

/** @type {number} Correct detections */
let dfScore = 0;

/** @type {number} Total attempts */
let dfTotal = 0;

/** @type {number} Current item index */
let dfIdx = 0;

/* ── Internal Helpers ─────────────────────────────────── */

/**
 * Load the current deepfake item into the DOM.
 */
function initDF() {
  const item = DEEPFAKE_ITEMS[dfIdx % DEEPFAKE_ITEMS.length];
  $('df-text').textContent = item.text;
  const result = $('df-result');
  result.style.display = 'none';
  result.className = 'df-result';
}

/**
 * Advance to the next deepfake challenge.
 * Called via onclick on dynamically-injected button.
 */
function nextDF() {
  dfIdx++;
  initDF();
}

/* ── Public API ───────────────────────────────────────── */

/**
 * Handle a user's real/fake vote.
 * @param {boolean} guessReal - true if user voted REAL
 */
export function dfVote(guessReal) {
  const item = DEEPFAKE_ITEMS[dfIdx % DEEPFAKE_ITEMS.length];
  const correct = (guessReal === item.isReal);

  dfTotal++;
  if (correct) dfScore++;

  $('df-score').textContent = dfScore;
  $('df-total').textContent = dfTotal;

  const r = $('df-result');
  r.style.display = 'block';
  r.style.cssText = 'display:block;padding:14px;border-radius:12px;font-size:13px;line-height:1.7;margin-top:14px;background:' +
    (correct ? 'rgba(74,222,128,.1)' : 'rgba(248,113,113,.08)') +
    ';border:1px solid ' +
    (correct ? 'rgba(74,222,128,.3)' : 'rgba(248,113,113,.25)') +
    ';color:' + (correct ? 'var(--green)' : 'var(--red)');

  // Note: using onclick="" string because this button is injected as innerHTML
  r.innerHTML = (correct ? '✅ <strong>CORRECT!</strong> ' : '❌ <strong>WRONG!</strong> ') +
    item.explain +
    `<br><br><button class="btn btn-p btn-sm" onclick="nextDF()" style="margin-top:8px">NEXT CHALLENGE →</button>`;

  if (correct) addXP(30, 'Deepfake Detected!');
}

/**
 * Handle ethics scenario button pick.
 * @param {HTMLElement} el   - the clicked button
 * @param {string}      type - 'good' or 'bad'
 */
export function pickScenario(el, type) {
  const parent = el.closest('.scenario-opts');
  parent.querySelectorAll('.sc-opt').forEach(b => b.disabled = true);
  el.classList.add(type === 'good' ? 'picked-good' : 'picked-bad');
  if (type === 'good') addXP(20, 'Good Digital Citizen!');
}

/**
 * Initialise ethics scenario buttons (no-op — handled via delegation in main.js).
 */
export function initScenarios() {
  // Scenario buttons use inline onclick in HTML or event delegation
}

/**
 * Initialise the deepfake game and make nextDF globally available.
 */
export function initEthicsGame() {
  // Make nextDF available globally since it's called from injected innerHTML onclick
  window.nextDF = nextDF;
  initDF();
}
