/**
 * @module labs/image-lab
 * @description Image Generation — Diffusion Model Lab.
 *              Simulates a diffusion process with 30 steps,
 *              colour schemes based on prompt keywords.
 * @author Gurnoor Singh
 */

import { $ } from '../utils/dom.js';
import { addXP } from '../xp-system.js';

/* ── Public API ───────────────────────────────────────── */

/**
 * Simulate image generation via a diffusion-like process on canvas.
 * 30 steps at 50ms intervals. Colour scheme depends on prompt keywords.
 * Awards 20 XP on completion.
 */
export function generateImage() {
  const cv = $('gen-canvas');
  if (!cv) return;

  const ctx = cv.getContext('2d');
  const prompt = ($('img-prompt')?.value || '').toLowerCase();
  const status = $('gen-status');
  if (status) status.textContent = 'DIFFUSING FROM NOISE...';

  let step = 0;

  // Choose colour scheme based on keywords
  const colors = prompt.includes('night') || prompt.includes('dark') || prompt.includes('cyber')
    ? ['#020408', '#0a0f2a', '#001040', '#00c8ff', '#8b5cf6', '#e879f9']
    : prompt.includes('ocean') || prompt.includes('water') || prompt.includes('sea')
      ? ['#001830', '#003060', '#00a0c0', '#00d4ff', '#ffffff', '#b0e8ff']
      : ['#050a14', '#0a1428', '#1a2a50', '#3a5080', '#00c8ff', '#8b5cf6', '#e879f9'];

  const interval = setInterval(() => {
    step++;

    for (let i = 0; i < 200; i++) {
      const x = Math.random() * cv.width;
      const y = Math.random() * cv.height;
      const c = colors[Math.floor(Math.random() * colors.length)];
      const a = step / 30 * (0.3 + Math.random() * .4);

      ctx.globalAlpha = a;
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 8 + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;

    if (step >= 30) {
      clearInterval(interval);
      if (status) status.textContent = 'IMAGE GENERATED SUCCESSFULLY ✓';
      addXP(20, 'Image Generated!');
    }
  }, 50);
}
