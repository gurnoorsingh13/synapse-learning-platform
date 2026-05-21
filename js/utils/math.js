/**
 * math.js — Math utility helpers
 * Pure functions for clamping, interpolation, random ranges,
 * and Indian currency formatting.
 * @module utils/math
 */

/**
 * Clamp a value between min and max (inclusive).
 * @param {number} val - Value to clamp
 * @param {number} min - Lower bound
 * @param {number} max - Upper bound
 * @returns {number}
 */
export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Linear interpolation between a and b.
 * @param {number} a - Start value
 * @param {number} b - End value
 * @param {number} t - Interpolation factor (0–1)
 * @returns {number}
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Generate a random number in the range [min, max).
 * @param {number} min - Lower bound (inclusive)
 * @param {number} max - Upper bound (exclusive)
 * @returns {number}
 */
export function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Format a number in Indian currency style (₹XX,XX,XXX).
 * @param {number} num - Number to format
 * @returns {string} Formatted string with ₹ prefix
 */
export function formatIndianCurrency(num) {
  return '₹' + num.toLocaleString('en-IN');
}
