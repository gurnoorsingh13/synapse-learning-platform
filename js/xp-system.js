/**
 * @module xp-system
 * @description XP progression system for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Manages totalXP, level calculation, HUD updates,
 *              toast notifications, and floating XP indicators.
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { CONFIG } from './data/config.js';

/* ── Module State ─────────────────────────────────────── */

/** @type {number} Accumulated experience points */
let totalXP = 0;

/* ── Helpers ──────────────────────────────────────────── */

/**
 * Return the level name for a given level number.
 * @param {number} lv - 1-based level
 * @returns {string}
 */
function getLevelName(lv) {
  return CONFIG.LEVEL_NAMES[Math.min(lv - 1, CONFIG.LEVEL_NAMES.length - 1)];
}

/**
 * Create a floating "+XP" indicator near the HUD element.
 * @param {string} text - e.g. "+20 XP"
 */
function spawnXPFloater(text) {
  const hud = $('xp-hud');
  if (!hud) return;
  const rect = hud.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'xp-floater';
  el.textContent = text;
  el.style.left = (rect.left + rect.width / 2) + 'px';
  el.style.top = rect.top + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

/* ── Public API ───────────────────────────────────────── */

/**
 * Show a toast notification.
 * @param {string} msg   - message text
 * @param {string} [color='linear-gradient(135deg,var(--purple),var(--blue))'] - CSS background
 */
export function showToast(msg, color = 'linear-gradient(135deg,var(--purple),var(--blue))') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.cssText = 'background:' + color + ';color:#fff';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/**
 * Award XP and update all related displays.
 * @param {number} n   - XP amount to add
 * @param {string} [msg] - optional description shown in toast
 */
export function addXP(n, msg) {
  const prevLevel = Math.floor(totalXP / CONFIG.XP_PER_LEVEL) + 1;
  totalXP += n;
  const newLevel = Math.floor(totalXP / CONFIG.XP_PER_LEVEL) + 1;

  // Update display elements
  const xpDisplay = $('xp-display');
  if (xpDisplay) xpDisplay.textContent = totalXP;
  const certXp = $('cert-xp');
  if (certXp) certXp.textContent = totalXP;
  const yourXp = $('your-xp');
  if (yourXp) yourXp.textContent = totalXP + ' XP';

  // XP bar — fills over XP_PER_LEVEL XP per level
  const pct = Math.min(100, (totalXP % CONFIG.XP_PER_LEVEL) / CONFIG.XP_PER_LEVEL * 100);
  const xpBar = $('xp-bar');
  if (xpBar) xpBar.style.width = pct + '%';
  const xpBarLabel = $('xp-bar-label');
  if (xpBarLabel) xpBarLabel.textContent = (totalXP % CONFIG.XP_PER_LEVEL) + ' / ' + CONFIG.XP_PER_LEVEL + ' XP';
  const xpLevel = $('xp-level');
  if (xpLevel) xpLevel.textContent = 'LV.' + newLevel + ' · ' + getLevelName(newLevel);

  // Pulse HUD
  if (n > 0) {
    const hud = $('xp-hud');
    if (hud) {
      hud.classList.remove('xp-pulse');
      void hud.offsetWidth; // force reflow
      hud.classList.add('xp-pulse');
      setTimeout(() => hud.classList.remove('xp-pulse'), 600);
    }
  }

  // Level up celebration
  if (newLevel > prevLevel) {
    showToast(
      '🎉 LEVEL UP! LV.' + newLevel + ' — ' + getLevelName(newLevel),
      'linear-gradient(135deg,var(--gold),var(--orange))'
    );
  }

  // Floating XP number near HUD + inline toast
  if (n > 0 && msg) {
    spawnXPFloater('+' + n + ' XP');
    const t = document.createElement('div');
    t.className = 'toast';
    t.style.cssText = 'background:linear-gradient(135deg,#fbbf24,#fb923c);color:#000';
    t.textContent = '+' + n + ' XP — ' + msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
}

/**
 * Get the current total XP.
 * @returns {number}
 */
export function getXP() {
  return totalXP;
}

/**
 * Initialise the XP system (called once from main.js).
 * Sets initial display values.
 */
export function initXPSystem() {
  const xpDisplay = $('xp-display');
  if (xpDisplay) xpDisplay.textContent = totalXP;
  const xpBar = $('xp-bar');
  if (xpBar) xpBar.style.width = '0%';
  const xpLevel = $('xp-level');
  if (xpLevel) xpLevel.textContent = 'LV.1 · ' + getLevelName(1);
}
