/**
 * @module regression
 * @description Regression sliders (Section 2) and paradigm slider (Section 3)
 *              for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { addXP } from './xp-system.js';
import { formatIndianCurrency } from './utils/math.js';

/* ── Module State ─────────────────────────────────────── */

/** @type {number|null} Debounce timer for regression XP */
let _regXpTimer = null;

/* ── Public API ───────────────────────────────────────── */

/**
 * Update the regression price prediction from slider values.
 * Awards 5 XP after 800ms debounce.
 */
export function updateReg() {
  const size  = parseInt($('reg1').value);
  const rooms = parseInt($('reg2').value);
  const loc   = parseInt($('reg3').value);

  $('rv1').textContent = size;
  $('rv2').textContent = rooms;
  $('rv3').textContent = loc + '/10';

  const price = Math.round((size * 180 + rooms * 80000 + loc * 120000 + 500000) / 100000) * 100000;
  $('reg-price').textContent = formatIndianCurrency(price);

  // XP only once per slider interaction (debounced)
  clearTimeout(_regXpTimer);
  _regXpTimer = setTimeout(() => addXP(5, 'Regression Explored!'), 800);
}

/**
 * Update the paradigm slider output message.
 * @param {number} v - slider value (0–100)
 */
export function updateParadigm(v) {
  const msgs = [
    'Pure rule-based programming — every case manually coded',
    'Mostly rules, some statistical patterns',
    'Hybrid approach — rules + ML components',
    'Predominantly machine learning with some hand-crafted features',
    'Pure end-to-end machine learning — AI learns everything from data'
  ];
  const output = $('paradigm-output');
  if (output) output.textContent = msgs[Math.floor(v / 25)];
}

/**
 * Initialise the regression sliders — bind oninput listeners, run initial calc.
 */
export function initRegression() {
  ['reg1', 'reg2', 'reg3'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('input', updateReg);
  });
  // Run initial calculation
  updateReg();
}

/**
 * Initialise the paradigm slider — bind oninput, show initial message.
 */
export function initParadigmSlider() {
  const slider = $('paradigm-slider');
  if (slider) {
    slider.addEventListener('input', () => updateParadigm(parseInt(slider.value)));
  }
  // Show initial message (value = 50)
  updateParadigm(50);
}
