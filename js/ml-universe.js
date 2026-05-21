/**
 * @module ml-universe
 * @description Machine Learning Universe interactive simulations
 *              for Synapse Section 7.
 *              Product of Synaptix Technologies · Built by Gurnoor Singh
 *              Includes K-means clustering, Q-learning maze,
 *              ML regression sliders, and ML classification drag.
 * @author Gurnoor Singh
 */

import { $ } from './utils/dom.js';
import { addXP } from './xp-system.js';
import { formatIndianCurrency } from './utils/math.js';

/* ════════════════════════════════════════════════════════
   K-MEANS CLUSTERING SIMULATION
   ════════════════════════════════════════════════════════ */

/** @type {Array<{x:number,y:number,g:number}>} Data points */
let clusterPts = [];

/** @type {number} Canvas width */
let clW = 0;

/** @type {number} Canvas height */
let clH = 0;

const CLUSTER_COLORS = ['#e879f9', '#00c8ff', '#fb923c'];

/**
 * Generate random data points in 3 groups.
 * @param {CanvasRenderingContext2D} ctx
 * @param {HTMLCanvasElement} cv
 */
function randomPts(ctx, cv) {
  clusterPts = [];
  const centers = [[clW * .25, clH * .35], [clW * .6, clH * .5], [clW * .45, clH * .75]];
  centers.forEach(c => {
    for (let i = 0; i < 18; i++) {
      clusterPts.push({
        x: c[0] + (Math.random() - .5) * clW * .25,
        y: c[1] + (Math.random() - .5) * clH * .3,
        g: -1
      });
    }
  });
  clusterPts.forEach(p => {
    p.x = Math.max(10, Math.min(clW - 10, p.x));
    p.y = Math.max(10, Math.min(clH - 10, p.y));
  });
  drawClusters(ctx, cv);
}

/**
 * Draw current cluster state on canvas.
 * @param {CanvasRenderingContext2D} ctx
 * @param {HTMLCanvasElement} cv
 */
function drawClusters(ctx, cv) {
  ctx.clearRect(0, 0, clW, clH);
  clusterPts.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = p.g >= 0 ? CLUSTER_COLORS[p.g] : 'rgba(255,255,255,0.5)';
    ctx.shadowBlur = p.g >= 0 ? 8 : 0;
    ctx.shadowColor = p.g >= 0 ? CLUSTER_COLORS[p.g] : 'transparent';
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}

/**
 * Run K-means clustering animation (8 iterations, 120ms each).
 * Awards 25 XP on completion.
 */
export function runClustering() {
  const cv = document.getElementById('cluster-canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');

  if (!clusterPts.length || clW <= 0) {
    clW = cv.offsetWidth;
    clH = cv.height;
    randomPts(ctx, cv);
  }

  let centroids = clusterPts.slice(0, 3).map(p => ({
    x: p.x + (Math.random() - .5) * 20,
    y: p.y + (Math.random() - .5) * 20
  }));
  let iter = 0;

  function step() {
    // Assign each point to nearest centroid
    clusterPts.forEach(p => {
      let best = 0, bestD = Infinity;
      centroids.forEach((c, i) => {
        const d = Math.hypot(p.x - c.x, p.y - c.y);
        if (d < bestD) { bestD = d; best = i; }
      });
      p.g = best;
    });

    // Recalculate centroids
    centroids = centroids.map((_, gi) => {
      const gp = clusterPts.filter(p => p.g === gi);
      if (!gp.length) return centroids[gi];
      return {
        x: gp.reduce((s, p) => s + p.x, 0) / gp.length,
        y: gp.reduce((s, p) => s + p.y, 0) / gp.length
      };
    });

    drawClusters(ctx, cv);

    if (++iter < 8) {
      setTimeout(step, 120);
    } else {
      addXP(25, 'Clustering Complete!');
    }
  }

  step();
}

/**
 * Initialise clustering canvas — generate initial random points.
 */
export function initClustering() {
  const cv = document.getElementById('cluster-canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');

  function resize() {
    clW = cv.width = cv.offsetWidth;
    clH = cv.height;
  }

  resize();
  window.addEventListener('resize', resize);
  randomPts(ctx, cv);
}

/* ════════════════════════════════════════════════════════
   Q-LEARNING MAZE (Reinforcement Learning)
   ════════════════════════════════════════════════════════ */

const COLS = 8;
const ROWS = 6;
const MAZE_WALLS = new Set([
  '1,0', '2,0', '3,1', '5,2', '6,2',
  '1,3', '2,3', '4,4', '5,4', '3,5'
]);
const GOAL_X = COLS - 1;
const GOAL_Y = ROWS - 1;

/** @type {number} Agent x position */
let ax = 0;
/** @type {number} Agent y position */
let ay = 0;
/** @type {number} Episode count */
let ep = 0;
/** @type {number} Step count in current episode */
let steps = 0;
/** @type {number} Best step count to goal */
let bestSteps = Infinity;
/** @type {boolean} Whether the maze is running */
let mazeRunning = false;
/** @type {number|null} Maze interval id */
let mazeIntId = null;
/** @type {Object<string,number[]>} Q-table */
let qTable = {};

/**
 * Get Q-table key for a cell.
 * @param {number} x
 * @param {number} y
 * @returns {string}
 */
function getKey(x, y) { return x + ',' + y; }

/**
 * Get Q-value for a state-action pair.
 * @param {number} x
 * @param {number} y
 * @param {number} a - action index
 * @returns {number}
 */
function getQ(x, y, a) { return (qTable[getKey(x, y)] || [0, 0, 0, 0])[a]; }

/**
 * Set Q-value for a state-action pair.
 * @param {number} x
 * @param {number} y
 * @param {number} a - action index
 * @param {number} v - new value
 */
function setQ(x, y, a, v) {
  if (!qTable[getKey(x, y)]) qTable[getKey(x, y)] = [0, 0, 0, 0];
  qTable[getKey(x, y)][a] = v;
}

/**
 * Draw the maze grid, walls, goal, and agent.
 */
function drawMaze() {
  const cv = document.getElementById('maze-canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');

  const cw = cv.offsetWidth || 280;
  cv.width = cw;
  const CW = Math.floor(cw / COLS);
  const CH = Math.floor(cv.height / ROWS);

  ctx.clearRect(0, 0, cw, cv.height);

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const isWall = MAZE_WALLS.has(c + ',' + r);
      ctx.fillStyle = isWall
        ? 'rgba(248,113,113,.15)'
        : (c === GOAL_X && r === GOAL_Y)
          ? 'rgba(74,222,128,.2)'
          : 'rgba(0,200,255,.04)';
      ctx.fillRect(c * CW + 1, r * CH + 1, CW - 2, CH - 2);
      if (isWall) {
        ctx.fillStyle = 'rgba(248,113,113,.4)';
        ctx.fillRect(c * CW + 3, r * CH + 3, CW - 6, CH - 6);
      }
    }
  }

  // Goal flag
  ctx.fillStyle = 'rgba(74,222,128,.7)';
  ctx.font = '14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🏁', GOAL_X * CW + CW / 2, GOAL_Y * CH + CH / 2 + 5);

  // Agent
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#00c8ff';
  ctx.fillStyle = '#00c8ff';
  ctx.beginPath();
  ctx.arc(ax * CW + CW / 2, ay * CH + CH / 2, Math.min(CW, CH) / 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

/**
 * Perform one Q-learning step.
 */
function mazeStep() {
  if (!mazeRunning) return;

  const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  let action;

  // Epsilon-greedy policy
  if (Math.random() < Math.max(0.1, 0.8 - ep * 0.015)) {
    action = Math.floor(Math.random() * 4);
  } else {
    const qs = (qTable[getKey(ax, ay)] || [0, 0, 0, 0]);
    action = qs.indexOf(Math.max(...qs));
  }

  const [dx, dy] = dirs[action];
  const nx = ax + dx;
  const ny = ay + dy;
  const valid = nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && !MAZE_WALLS.has(nx + ',' + ny);

  const reward = valid && nx === GOAL_X && ny === GOAL_Y ? 100 : valid ? -0.1 : -5;
  if (valid) { ax = nx; ay = ny; }
  steps++;

  // Q-learning update
  const nextMaxQ = valid ? Math.max(...(qTable[getKey(ax, ay)] || [0, 0, 0, 0])) : 0;
  const oldQ = getQ(ax - (valid ? dx : 0), ay - (valid ? dy : 0), action);
  setQ(ax - (valid ? dx : 0), ay - (valid ? dy : 0), action, oldQ + 0.3 * (reward + 0.9 * nextMaxQ - oldQ));

  const stepsEl = $('maze-steps');
  if (stepsEl) stepsEl.textContent = steps;
  drawMaze();

  // Check if goal reached
  if (ax === GOAL_X && ay === GOAL_Y) {
    if (steps < bestSteps) {
      bestSteps = steps;
      const bestEl = $('maze-best');
      if (bestEl) bestEl.textContent = steps;
    }
    ep++;
    ax = 0;
    ay = 0;
    steps = 0;
    const epEl = $('maze-ep');
    if (epEl) epEl.textContent = ep;
  }
}

/**
 * Start the maze learning process (4 steps per 80ms tick).
 * Awards 20 XP.
 */
export function startMaze() {
  if (mazeRunning) return;
  mazeRunning = true;
  mazeIntId = setInterval(() => {
    for (let i = 0; i < 4; i++) mazeStep();
  }, 80);
  addXP(20, 'RL Started!');
}

/**
 * Reset the maze to initial state.
 */
export function resetMaze() {
  clearInterval(mazeIntId);
  mazeRunning = false;
  ax = 0; ay = 0;
  ep = 0; steps = 0;
  bestSteps = Infinity;
  qTable = {};

  const epEl = $('maze-ep');
  if (epEl) epEl.textContent = 0;
  const stepsEl = $('maze-steps');
  if (stepsEl) stepsEl.textContent = 0;
  const bestEl = $('maze-best');
  if (bestEl) bestEl.textContent = '—';

  drawMaze();
}

/**
 * Initialise the maze — draw initial state after short delay.
 */
export function initMaze() {
  setTimeout(() => drawMaze(), 300);
}

/* ════════════════════════════════════════════════════════
   ML REGRESSION (House Price Prediction)
   ════════════════════════════════════════════════════════ */

/** @type {number|null} Debounce timer for ML regression XP */
let _mlRegXpTimer = null;

/**
 * Update the ML regression price prediction from sliders.
 * Awards 5 XP after 800ms debounce.
 */
export function updateMLReg() {
  const s = parseInt($('mlreg1').value);
  const r = parseInt($('mlreg2').value);
  const l = parseInt($('mlreg3').value);

  $('mlrv1').textContent = s;
  $('mlrv2').textContent = r;
  $('mlrv3').textContent = l + '/10';

  const price = Math.round((s * 180 + r * 80000 + l * 120000 + 500000) / 100000) * 100000;
  $('mlreg-price').textContent = formatIndianCurrency(price);

  clearTimeout(_mlRegXpTimer);
  _mlRegXpTimer = setTimeout(() => addXP(5, 'ML Regression!'), 800);
}

/**
 * Initialise ML regression — bind oninput listeners.
 */
export function initMLRegression() {
  ['mlreg1', 'mlreg2', 'mlreg3'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('input', updateMLReg);
  });
  updateMLReg();
}

/* ════════════════════════════════════════════════════════
   ML CLASSIFICATION (Drag emoji into zones)
   ════════════════════════════════════════════════════════ */

/**
 * Initialise ML classification — bind dragstart on .ml-c-img elements.
 * (Handled by initDragDrop in drag-drop.js, this is a no-op alias.)
 */
export function initMLClassification() {
  // dragstart listeners are set up by initDragDrop() in drag-drop.js
}
