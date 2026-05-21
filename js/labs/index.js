/**
 * @module labs/index
 * @description Lab system orchestrator for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Opens/closes lab modals and delegates to
 *              individual lab init functions.
 * @author Gurnoor Singh
 */

import { $ } from '../utils/dom.js';
import { addXP } from '../xp-system.js';
import { LAB_CONTENT } from '../data/lab-content.js';
import { initDrawCanvas, clearDraw, guessDraw } from './drawing-lab.js';
import { initWaveCanvas, speakText, stopSpeech } from './voice-lab.js';
import { analyzeSentiment } from './sentiment-lab.js';
import { generateImage } from './image-lab.js';
import { initNumCanvas, clearNum, classifyNum } from './number-lab.js';

/* ── Public API ───────────────────────────────────────── */

/**
 * Open a lab modal for the given type.
 * Injects HTML from LAB_CONTENT, awards 25 XP, and calls the
 * appropriate initialisation function.
 * @param {string} type - Lab key: 'drawing'|'voice'|'sentiment'|'image'|'numbers'|'bias'
 */
export function openLab(type) {
  const d = LAB_CONTENT[type];
  if (!d) return;

  $('lab-title').textContent = d.title;
  $('lab-body').innerHTML = d.html;
  $('lab-modal').classList.add('open');

  addXP(25, 'Lab Entered!');

  // Initialise lab-specific functionality
  if (type === 'drawing')   initDrawCanvas();
  if (type === 'voice')     initWaveCanvas();
  if (type === 'sentiment') setTimeout(analyzeSentiment, 300);
  if (type === 'image')     setTimeout(generateImage, 400);
  if (type === 'numbers')   initNumCanvas();
}

/**
 * Close the lab modal and stop any running speech.
 */
export function closeLab() {
  $('lab-modal').classList.remove('open');
  stopSpeech();
}

/**
 * Initialise the lab system.
 * Sets up event delegation for action buttons inside lab-body
 * and exposes lab functions globally for inline onclick handlers
 * in lab content HTML.
 */
export function initLabSystem() {
  // Make lab functions available globally for inline onclick in lab HTML
  window.clearDraw       = clearDraw;
  window.guessDraw       = guessDraw;
  window.speakText       = speakText;
  window.stopSpeech      = stopSpeech;
  window.analyzeSentiment = analyzeSentiment;
  window.generateImage   = generateImage;
  window.clearNum        = clearNum;
  window.classifyNum     = classifyNum;

  // Event delegation for lab body action buttons
  const labBody = $('lab-body');
  if (labBody) {
    labBody.addEventListener('click', e => {
      const btn = e.target.closest('[data-lab-action]');
      if (!btn) return;

      const action = btn.dataset.labAction;
      switch (action) {
        case 'clear-draw':       clearDraw(); break;
        case 'guess-draw':       guessDraw(); break;
        case 'speak':            speakText(); break;
        case 'stop-speech':      stopSpeech(); break;
        case 'analyze-sentiment': analyzeSentiment(); break;
        case 'generate-image':   generateImage(); break;
        case 'clear-num':        clearNum(); break;
        case 'classify-num':     classifyNum(); break;
        default: break;
      }
    });
  }
}
