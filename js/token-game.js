/**
 * @module token-game
 * @description Token prediction game and prompt playground
 *              for Synapse Section 4 (LLM section).
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              CRITICAL: No API calls — uses only pre-written responses.
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { addXP } from './xp-system.js';

/* ── Token Continuations ─────────────────────────────── */

/**
 * Pre-defined token continuations for the prediction game.
 * @type {Object<string, string[]>}
 */
const TOKEN_CONTINUATIONS = {
  'The capital of India is':      [' New', ' Delhi', '.', ' It', ' is', ' a', ' vibrant', ' city'],
  'Artificial Intelligence is':   [' the', ' science', ' of', ' making', ' machines', ' that', ' think'],
  'The fastest animal on Earth is': [' the', ' cheetah', ',', ' reaching', ' speeds', ' of', ' 112', ' km/h'],
  'Water is made of':             [' two', ' hydrogen', ' atoms', ' and', ' one', ' oxygen', ' atom', ' (H₂O)']
};

/* ── Prompt Playground Responses (NO API CALLS) ──────── */

/**
 * Pre-written responses for specific prompts.
 * @type {Object<string, string>}
 */
const PROMPT_RESPONSES = {
  'Explain black holes to a 5 year old in 3 sentences': "Imagine space is like a giant trampoline. When a very heavy star collapses, it makes a deep hole in the trampoline \u2014 so deep that even light falls in! That's a black hole: a place where gravity is SO strong, nothing can escape! \ud83c\udf0c",
  'Write a 4-line rap song about artificial intelligence': "AI is learning fast, yeah it's taking the lead \ud83c\udfa4\nProcessing data at incredible speed\nFrom robots to chatbots, the future is here\nArtificial intelligence, something to cheer! \ud83e\udd16",
  'Explain cricket rules like an excited anime narrator': "INCREDIBLE! The batsman UNLEASHES a massive six!! That's 6 points in the realm of cricket, a sport where two teams battle for supremacy with bat and ball! \u26a1",
  'What would a robot eat for breakfast? Be creative!': "A robot would start with a bowl of binary cereal (0s and 1s) soaked in motor oil milk! \ud83e\udd16 Then some freshly compiled toast with RAM butter, and a warm cup of Java code! Debugging those taste sensors before work... priceless! \u2615"
};

/**
 * Generic fallback responses for any other prompt.
 * @type {string[]}
 */
const GENERIC_RESPONSES = [
  "That's a fascinating prompt! A real AI would process this through billions of neural network parameters. The transformer architecture would attend to each word, understanding context and meaning, then generate a response token by token. The magic of LLMs is that they learn patterns from trillions of words of text! \ud83e\udde0",
  "Great question! Large Language Models work by predicting the next most likely token. Your prompt would flow through 96 transformer layers, each one refining the understanding. The AI doesn't truly \"think\" \u2014 it's incredibly sophisticated pattern matching trained on the entire internet! \ud83d\ude80",
  "Interesting prompt! In a real LLM, your text gets converted to tokens, processed through attention mechanisms that weigh which words relate to which, and then generates a creative response. It's like having a conversation with the collective knowledge of humanity! \u2728",
  "Love this prompt! AI models like GPT process language using self-attention \u2014 every word looks at every other word to understand relationships. Your prompt would activate specific neural pathways, producing a unique response every time. That's the beauty of generative AI! \ud83c\udf1f"
];

/* ── Public API ───────────────────────────────────────── */

/**
 * Run the token prediction animation.
 * Shows the user's prompt as blue bubbles, then AI continuation as purple bubbles.
 * @param {string} prompt - The selected prompt text
 */
export function runTokens(prompt) {
  const stream = $('token-stream');
  stream.innerHTML = '';

  const words = prompt.split(' ');

  // User tokens (blue)
  words.forEach((w, i) => {
    const b = document.createElement('span');
    b.className = 't-bubble t-user';
    b.textContent = w;
    b.style.setProperty('--d', (i * .1) + 's');
    stream.appendChild(b);
  });

  // AI continuation tokens (purple)
  const cont = TOKEN_CONTINUATIONS[prompt] || [' ...'];
  cont.forEach((w, i) => {
    const b = document.createElement('span');
    b.className = 't-bubble t-ai';
    b.textContent = w;
    b.style.setProperty('--d', (words.length * .1 + .3 + i * .2) + 's');
    stream.appendChild(b);
  });

  addXP(10, 'Token Prediction!');
}

/**
 * Run the prompt playground — NO API CALLS, uses only pre-written responses.
 * Shows a typing animation for the response (20ms per character).
 * @param {string} text - User's prompt text
 */
export function runPrompt(text) {
  if (!text || !text.trim()) return;

  const input = $('pg-input');
  if (input) input.value = text;

  const out = $('pg-output');
  out.innerHTML = '<span class="pg-typing" style="color:var(--dim);font-family:var(--fd);font-size:11px;letter-spacing:2px">AI IS THINKING</span>';

  // Determine response — exact match first, then random generic
  const response = PROMPT_RESPONSES[text] ||
    GENERIC_RESPONSES[Math.floor(Math.random() * GENERIC_RESPONSES.length)];

  // Simulate typing effect — show text character by character at 20ms
  setTimeout(() => {
    out.className = 'pg-output';
    out.textContent = '';
    let idx = 0;

    const typeInterval = setInterval(() => {
      if (idx < response.length) {
        out.textContent += response[idx];
        idx++;
      } else {
        clearInterval(typeInterval);
      }
    }, 20);

    addXP(20, 'Prompt Explored!');
  }, 800); // Short "thinking" delay
}

/**
 * Initialise the token game — no-op, event delegation in main.js.
 */
export function initTokenGame() {
  // Token buttons use onclick in HTML or event delegation
}

/**
 * Initialise the prompt playground — no-op, event delegation in main.js.
 */
export function initPromptPlayground() {
  // Prompt buttons use onclick in HTML or event delegation
}
