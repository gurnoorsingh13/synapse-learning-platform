// ============================================================
// Synapse — Main Entry Point
// Product of Synaptix Technologies · Built by Gurnoor Singh
// ============================================================

import { initCursor } from './animations/cursor.js';
import { initStars } from './animations/stars.js';
import { initRevealAnimations } from './animations/reveal.js';
import { initCounterAnimation } from './animations/counters.js';
import { initRippleEffect } from './animations/ripple.js';
import { initHeroCanvas } from './canvas/hero-canvas.js';
import { initEndingCanvas } from './canvas/ending-canvas.js';
import { initMLBgCanvas } from './canvas/ml-bg-canvas.js';
import { initXPSystem, addXP, showToast } from './xp-system.js';
import { initNavigation, goto } from './navigation.js';
import { initPopupSystem, openPopup, closePopup } from './popup-system.js';
import { initQuiz, answerQuiz, nextQuestion, retryQuiz } from './quiz-engine.js';
import { initDragDrop, dzOver, dzLeave, dzDrop, czOver, czLeave, czDrop, mlczOver, mlczLeave, mlczDrop } from './drag-drop.js';
import { initEthicsGame, initScenarios, dfVote, pickScenario } from './ethics-game.js';
import { initClustering, initMaze, startMaze, resetMaze, runClustering, initMLRegression, initMLClassification, updateMLReg } from './ml-universe.js';
import { initTokenGame, initPromptPlayground, runTokens, runPrompt } from './token-game.js';
import { initRegression, initParadigmSlider, updateReg, updateParadigm } from './regression.js';
import { initLabSystem, openLab, closeLab } from './labs/index.js';
import { launchConfetti } from './canvas/confetti.js';
import { $ } from './utils/dom.js';

// ── Expose functions needed by inline HTML handlers ──────
// (ondragover, ondragleave, ondrop, oninput use global scope)
window.dzOver = dzOver;
window.dzLeave = dzLeave;
window.dzDrop = dzDrop;
window.czOver = czOver;
window.czLeave = czLeave;
window.czDrop = czDrop;
window.mlczOver = mlczOver;
window.mlczLeave = mlczLeave;
window.mlczDrop = mlczDrop;
window.updateReg = updateReg;
window.updateParadigm = updateParadigm;
window.updateMLReg = updateMLReg;

document.addEventListener('DOMContentLoaded', () => {
  // ── Visual systems ───────────────────────────────────────
  initCursor();
  initStars();
  initHeroCanvas();
  initEndingCanvas();
  initMLBgCanvas();

  // ── Core systems ─────────────────────────────────────────
  initXPSystem();
  initNavigation();

  // ── Interactive systems ──────────────────────────────────
  initPopupSystem();
  initDragDrop();
  initRegression();
  initParadigmSlider();
  initTokenGame();
  initPromptPlayground();
  initLabSystem();
  initEthicsGame();
  initScenarios();
  initClustering();
  initMaze();
  initMLRegression();
  initMLClassification();
  initQuiz();

  // ── Animation systems ───────────────────────────────────
  initRevealAnimations();
  initCounterAnimation();
  initRippleEffect();

  // ── Welcome toast ───────────────────────────────────────
  setTimeout(() => {
    showToast(
      '🚀 Welcome to Synapse — Product of Synaptix Technologies · Built by Gurnoor Singh!',
      'linear-gradient(135deg,var(--purple),var(--blue))'
    );
  }, 1500);

  // ── Global event delegation ─────────────────────────────
  document.addEventListener('click', handleGlobalClick);
  document.addEventListener('keydown', handleKeydown);

  // ── Prompt input Enter key ──────────────────────────────
  const pgInput = $('pg-input');
  if (pgInput) {
    pgInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runPrompt(pgInput.value);
    });
  }

  // ── Quiz answer delegation ─────────────────────────────
  const qOpts = $('q-opts');
  if (qOpts) {
    qOpts.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-answer-idx]');
      if (opt) answerQuiz(parseInt(opt.dataset.answerIdx, 10));
    });
  }
});

// ============================================================
// Global Click Handler — routes data-action clicks
// ============================================================
function handleGlobalClick(e) {
  const el = e.target.closest('[data-action]');
  if (!el) return;

  switch (el.dataset.action) {
    // ── Navigation ──────────────────────────────────────
    case 'goto':
      if (el.dataset.target === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        goto(el.dataset.target);
      }
      break;

    // ── Popup system ────────────────────────────────────
    case 'open-popup':
      openPopup(el.dataset.popup);
      break;

    case 'close-popup':
      closePopup();
      break;

    case 'stop-propagation':
      e.stopPropagation();
      break;

    // ── Lab system ──────────────────────────────────────
    case 'open-lab':
      openLab(el.dataset.lab);
      break;

    case 'close-lab':
      closeLab();
      break;

    // ── Vote (Section 1 quiz) ───────────────────────────
    case 'vote': {
      const correct = el.dataset.correct === 'true';
      const allBtns = document.querySelectorAll('.vote-btn');
      allBtns.forEach(b => b.disabled = true);
      if (correct) {
        el.classList.add('correct');
        addXP(25, 'Correct Answer!');
      } else {
        el.classList.add('wrong');
        // highlight the correct one
        allBtns.forEach(b => {
          if (b.dataset.correct === 'true') b.classList.add('correct');
        });
      }
      break;
    }

    // ── Deepfake game ───────────────────────────────────
    case 'df-vote':
      dfVote(el.dataset.guess === 'real');
      break;

    // ── Ethics scenarios ────────────────────────────────
    case 'pick-scenario':
      pickScenario(el, el.dataset.choice);
      break;

    // ── Token game ──────────────────────────────────────
    case 'run-tokens':
      runTokens(el.dataset.prompt);
      break;

    // ── Prompt playground ───────────────────────────────
    case 'run-prompt':
      runPrompt(el.dataset.prompt);
      break;

    case 'run-prompt-input': {
      const input = $('pg-input');
      if (input) runPrompt(input.value);
      break;
    }

    // ── ML Universe ─────────────────────────────────────
    case 'run-clustering':
      runClustering();
      break;

    case 'start-maze':
      startMaze();
      break;

    case 'reset-maze':
      resetMaze();
      break;

    // ── Quiz ────────────────────────────────────────────
    case 'next-question':
      nextQuestion();
      break;

    case 'retry-quiz':
      retryQuiz();
      break;

    // ── Lab actions (dynamically injected HTML) ──────────
    case 'clearDraw':       if (window.clearDraw) window.clearDraw(); break;
    case 'guessDraw':       if (window.guessDraw) window.guessDraw(); break;
    case 'speakText':       if (window.speakText) window.speakText(); break;
    case 'stopSpeech':      if (window.stopSpeech) window.stopSpeech(); break;
    case 'analyzeSentiment': if (window.analyzeSentiment) window.analyzeSentiment(); break;
    case 'generateImage':   if (window.generateImage) window.generateImage(); break;
    case 'clearNum':        if (window.clearNum) window.clearNum(); break;
    case 'classifyNum':     if (window.classifyNum) window.classifyNum(); break;
    case 'speakPreset': {
      const input = document.getElementById('voice-input');
      if (input) input.value = el.dataset.preset;
      if (window.speakText) window.speakText();
      break;
    }
    case 'sentimentPreset': {
      const input = document.getElementById('sent-input');
      if (input) input.value = el.dataset.preset;
      if (window.analyzeSentiment) window.analyzeSentiment();
      break;
    }
    case 'imagePreset': {
      const input = document.getElementById('img-prompt');
      if (input) input.value = el.dataset.preset;
      if (window.generateImage) window.generateImage();
      break;
    }
  }
}

// ============================================================
// Global Keyboard Handler
// ============================================================
function handleKeydown(e) {
  if (e.key === 'Escape') {
    closePopup();
    closeLab();
  }
}
