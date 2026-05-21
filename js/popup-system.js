/**
 * @module popup-system
 * @description App-card popup overlay for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Opens detail popups for YouTube, Netflix, Maps, etc.
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { POPUP_DATA } from './data/popup-data.js';
import { addXP } from './xp-system.js';

/* ── Public API ───────────────────────────────────────── */

/**
 * Open a popup overlay for the given app key.
 * @param {string} key - Key in POPUP_DATA (e.g. 'youtube', 'netflix')
 */
export function openPopup(key) {
  const d = POPUP_DATA[key];
  if (!d) return;

  $('pi').textContent  = d.icon;
  $('pt').textContent  = d.title;
  $('pty').textContent = d.type;
  $('pd').textContent  = d.desc;
  $('ptags').innerHTML  = d.tags
    .map(t => `<span class="ptag">${t}</span>`)
    .join('');

  $('popup-bg').classList.add('open');
  addXP(10, 'App Explored!');
}

/**
 * Close the popup overlay.
 */
export function closePopup() {
  $('popup-bg').classList.remove('open');
}

/**
 * Initialise the popup system — binds Escape key and close-button.
 */
export function initPopupSystem() {
  // Close button and backdrop handled via event delegation in main.js
}
