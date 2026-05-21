/**
 * @module labs/voice-lab
 * @description Voice AI Studio — Speech Synthesis Lab.
 *              Waveform canvas animation + Web Speech API TTS.
 * @author Gurnoor Singh
 */

import { $ } from '../utils/dom.js';
import { addXP } from '../xp-system.js';

/* ── Module State ─────────────────────────────────────── */

/** @type {number|null} Waveform animation frame id */
let waveAnimId = null;

/* ── Public API ───────────────────────────────────────── */

/**
 * Initialise the waveform canvas animation.
 */
export function initWaveCanvas() {
  const cv = $('wave-canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');

  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(0,0,0,.4)';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = 'var(--blue)';
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let x = 0; x < cv.width; x++) {
      const y = cv.height / 2 +
        Math.sin(x / 20 + Date.now() / 200) * 15 * Math.random() +
        Math.sin(x / 8 + Date.now() / 100) * 8;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }

    ctx.stroke();
    waveAnimId = requestAnimationFrame(draw);
  }

  draw();
}

/**
 * Speak text using the Web Speech API.
 * Rate = 0.9, pitch = 1.1.
 * Awards 20 XP.
 */
export function speakText() {
  const text = $('voice-input')?.value || 'Hello AI!';

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9;
    u.pitch = 1.1;
    window.speechSynthesis.speak(u);
    addXP(20, 'Voice Generated!');
  } else {
    alert('Speech synthesis not available in this browser.');
  }
}

/**
 * Stop any currently playing speech synthesis.
 */
export function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (waveAnimId) {
    cancelAnimationFrame(waveAnimId);
    waveAnimId = null;
  }
}
