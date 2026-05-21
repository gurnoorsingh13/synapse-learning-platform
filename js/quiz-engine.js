/**
 * @module quiz-engine
 * @description 10-question AI knowledge quiz for Synapse.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Tracks score, shows feedback, awards XP,
 *              renders end-screen with stats and confetti.
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { QUIZ_QUESTIONS } from './data/quiz-data.js';
import { addXP } from './xp-system.js';
import { launchConfetti } from './canvas/confetti.js';

/* ── Module State ─────────────────────────────────────── */

/** @type {number} Current question index (0-based) */
let qIdx = 0;

/** @type {number} Correct answer count */
let qScore = 0;

/** @type {boolean} Whether the current question has been answered */
let qAnswered = false;

/* ── Internal Helpers ─────────────────────────────────── */

/**
 * Load the current question into the DOM.
 * If all questions are done, calls endQuiz().
 */
function loadQ() {
  if (qIdx >= QUIZ_QUESTIONS.length) {
    endQuiz();
    return;
  }

  const q = QUIZ_QUESTIONS[qIdx];

  $('q-counter').textContent = 'Question ' + (qIdx + 1) + ' of ' + QUIZ_QUESTIONS.length;
  $('q-prog').style.width    = ((qIdx + 1) / QUIZ_QUESTIONS.length * 100) + '%';
  $('q-score').textContent   = 'Score: ' + qScore;
  $('q-text').textContent    = q.q;

  $('q-next').style.display     = 'none';
  $('q-feedback').style.display = 'none';
  $('q-feedback').className     = 'quiz-feedback';

  qAnswered = false;

  // Render option buttons with data-answer-idx
  $('q-opts').innerHTML = q.opts
    .map((o, i) => `<button class="q-opt" data-answer-idx="${i}">${o}</button>`)
    .join('');
}

/**
 * Render the quiz end screen with stats, stars, and action buttons.
 */
function endQuiz() {
  const pct   = Math.round(qScore / 10 * 100);
  const stars = qScore >= 9 ? 3 : qScore >= 6 ? 2 : 1;
  const emoji = qScore >= 9 ? '🏆' : qScore >= 6 ? '🌟' : '💪';
  const msg   = qScore >= 9
    ? 'OUTSTANDING — True AI Pioneer!'
    : qScore >= 6
      ? 'Great work! Keep exploring!'
      : 'Good start! Review and retry!';

  if (qScore >= 7) launchConfetti();
  addXP(qScore * 10, 'Quiz Complete!');

  $('quiz-card').innerHTML = `
    <div class="quiz-end">
      <span class="quiz-end-emoji">${emoji}</span>
      <div class="quiz-stars">${[...Array(3)].map((_, i) =>
        `<span class="quiz-star" style="opacity:${i < stars ? 1 : .2}">${i < stars ? '⭐' : '☆'}</span>`
      ).join('')}</div>
      <div class="quiz-end-score">${qScore}/10</div>
      <div class="quiz-end-label">QUESTIONS CORRECT</div>
      <div class="quiz-end-msg">${msg}</div>
      <div class="quiz-end-xp">+${qScore * 10} BONUS XP EARNED</div>
      <div class="quiz-stat-row">
        <div class="quiz-stat"><div class="quiz-stat-num">${qScore}</div><div class="quiz-stat-lbl">CORRECT</div></div>
        <div class="quiz-stat"><div class="quiz-stat-num">${10 - qScore}</div><div class="quiz-stat-lbl">MISSED</div></div>
        <div class="quiz-stat"><div class="quiz-stat-num">${pct}%</div><div class="quiz-stat-lbl">ACCURACY</div></div>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-p" data-action="retry-quiz">🔄 RETRY QUIZ</button>
        <button class="btn btn-s" data-action="goto" data-target="s9">🎉 SEE CERTIFICATE</button>
      </div>
    </div>`;
}

/* ── Public API ───────────────────────────────────────── */

/**
 * Handle answering the current question.
 * @param {number} idx - Selected option index (0-based)
 */
export function answerQuiz(idx) {
  if (qAnswered) return;
  qAnswered = true;

  const q = QUIZ_QUESTIONS[qIdx];
  const correct = idx === q.ans;

  document.querySelectorAll('.q-opt').forEach((b, i) => {
    b.classList.add('disabled');
    if (i === q.ans)       b.classList.add('correct');
    else if (i === idx)    b.classList.add('wrong');
  });

  const fb = $('q-feedback');
  fb.style.display = 'block';
  fb.className = 'quiz-feedback ' + (correct ? 'qf-correct' : 'qf-wrong');
  fb.textContent = (correct ? '✅ Correct! ' : '❌ Incorrect. ') + q.exp;

  if (correct) {
    qScore++;
    addXP(50, 'Correct Answer!');
  }

  $('q-next').style.display = 'block';
}

/**
 * Advance to the next question.
 */
export function nextQuestion() {
  qIdx++;
  loadQ();
}

/**
 * Reset and restart the quiz.
 */
export function retryQuiz() {
  qIdx = 0;
  qScore = 0;
  loadQ();
}

/**
 * Initialise the quiz — loads the first question.
 */
export function initQuiz() {
  loadQ();
}
