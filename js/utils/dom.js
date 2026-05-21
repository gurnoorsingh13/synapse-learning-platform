/**
 * dom.js — DOM utility helpers
 * Provides shorthand element lookup, element creation,
 * and timing helpers (throttle / debounce).
 * @module utils/dom
 */

/**
 * Shorthand for document.getElementById.
 * @param {string} id - Element ID
 * @returns {HTMLElement|null}
 */
export function $(id) {
  return document.getElementById(id);
}

/**
 * Create a new DOM element with optional class and text content.
 * @param {string} tag          - Tag name (e.g. 'div', 'span')
 * @param {string} [className]  - CSS class(es) to apply
 * @param {string} [textContent]- Initial text content
 * @returns {HTMLElement}
 */
export function createElement(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

/**
 * Throttle: allow fn to execute at most once every `ms` milliseconds.
 * Uses trailing-edge invocation.
 * @param {Function} fn - Function to throttle
 * @param {number}   ms - Minimum interval in milliseconds
 * @returns {Function}  Throttled function
 */
export function throttle(fn, ms) {
  let lastCall = 0;
  let timerId = null;
  return function (...args) {
    const now = Date.now();
    const remaining = ms - (now - lastCall);
    if (remaining <= 0) {
      clearTimeout(timerId);
      timerId = null;
      lastCall = now;
      fn.apply(this, args);
    } else if (!timerId) {
      timerId = setTimeout(() => {
        lastCall = Date.now();
        timerId = null;
        fn.apply(this, args);
      }, remaining);
    }
  };
}

/**
 * Debounce: delay fn execution until `ms` ms after last invocation.
 * @param {Function} fn - Function to debounce
 * @param {number}   ms - Delay in milliseconds
 * @returns {Function}  Debounced function
 */
export function debounce(fn, ms) {
  let timerId = null;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), ms);
  };
}
