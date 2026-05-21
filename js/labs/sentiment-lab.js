/**
 * @module labs/sentiment-lab
 * @description Sentiment Analyzer — NLP Lab.
 *              Keyword-based sentiment analysis with
 *              13 positive and 13 negative words.
 * @author Gurnoor Singh
 */

import { $ } from '../utils/dom.js';
import { addXP } from '../xp-system.js';

/* ── Keyword Lists ────────────────────────────────────── */

/** @type {string[]} Positive sentiment keywords */
const POSITIVE_WORDS = [
  'love', 'amazing', 'great', 'wonderful', 'excellent',
  'best', 'fantastic', 'excited', 'happy', 'awesome',
  'perfect', 'incredible', 'brilliant'
];

/** @type {string[]} Negative sentiment keywords */
const NEGATIVE_WORDS = [
  'hate', 'terrible', 'awful', 'horrible', 'worst',
  'disgusting', 'annoying', 'frustrating', 'bad', 'stupid',
  'boring', 'useless', 'fail'
];

/* ── Public API ───────────────────────────────────────── */

/**
 * Analyse the text in #sent-input for sentiment.
 * Renders positive/neutral/negative bars with percentages.
 * Awards 20 XP.
 */
export function analyzeSentiment() {
  const text = $('sent-input')?.value || '';
  if (!text) return;

  let posScore = 0;
  let negScore = 0;

  const words = text.toLowerCase().split(/\W+/);
  words.forEach(w => {
    if (POSITIVE_WORDS.includes(w)) posScore += 0.15;
    if (NEGATIVE_WORDS.includes(w)) negScore += 0.15;
  });

  posScore = Math.min(.98, Math.max(.02, posScore + .2));
  negScore = Math.min(.95, Math.max(.02, negScore + .05));
  const neutral = Math.max(.02, 1 - posScore - negScore);

  const dominant = posScore > negScore && posScore > neutral
    ? 'POSITIVE 😊'
    : negScore > neutral
      ? 'NEGATIVE 😠'
      : 'NEUTRAL 😐';

  const color = posScore > negScore && posScore > neutral
    ? 'var(--green)'
    : negScore > neutral
      ? 'var(--red)'
      : 'var(--blue)';

  $('sent-result').innerHTML = `
    <div style="font-family:var(--fd);font-size:20px;margin-bottom:16px;color:${color}">${dominant}</div>
    <div class="sent-bar-wrap"><div class="sent-bar-label"><span style="color:var(--green)">Positive</span><span style="color:var(--green);font-family:var(--fd);font-size:10px">${Math.round(posScore * 100)}%</span></div><div class="sent-bar"><div class="sent-bar-fill" style="width:${posScore * 100}%;background:var(--green)"></div></div></div>
    <div class="sent-bar-wrap"><div class="sent-bar-label"><span style="color:var(--dim)">Neutral</span><span style="color:var(--dim);font-family:var(--fd);font-size:10px">${Math.round(neutral * 100)}%</span></div><div class="sent-bar"><div class="sent-bar-fill" style="width:${neutral * 100}%;background:var(--dim)"></div></div></div>
    <div class="sent-bar-wrap"><div class="sent-bar-label"><span style="color:var(--red)">Negative</span><span style="color:var(--red);font-family:var(--fd);font-size:10px">${Math.round(negScore * 100)}%</span></div><div class="sent-bar"><div class="sent-bar-fill" style="width:${negScore * 100}%;background:var(--red)"></div></div></div>`;

  addXP(20, 'Sentiment Analyzed!');
}
