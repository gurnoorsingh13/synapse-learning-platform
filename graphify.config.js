// ============================================================
// graphify.config.js — Synapse Module Architecture Map
// Product of Synaptix Technologies · Built by Gurnoor Singh
// ============================================================

export default {
  project: {
    name: 'Synapse',
    version: '2.0.0',
    author: 'Gurnoor Singh',
    description: 'Immersive learning platform — modular ES module architecture under the Synaptix Technologies suite',
    entry: 'js/main.js',
  },

  // ── Module Registry ─────────────────────────────────────────
  modules: {
    // Core orchestrator
    'main': {
      path: 'js/main.js',
      type: 'orchestrator',
      description: 'Entry point — imports all modules, sets up event delegation',
      dependencies: [
        'cursor', 'stars', 'reveal', 'counters', 'ripple',
        'hero-canvas', 'ending-canvas', 'ml-bg-canvas', 'confetti',
        'xp-system', 'navigation', 'popup-system', 'quiz-engine',
        'drag-drop', 'ethics-game', 'token-game', 'regression',
        'ml-universe', 'labs', 'dom',
      ],
    },

    // ── Animation Layer ─────────────────────────────────────
    'cursor':   { path: 'js/animations/cursor.js',   type: 'animation', description: 'Custom dual-ring cursor with hover states' },
    'stars':    { path: 'js/animations/stars.js',     type: 'animation', description: 'Procedural twinkling star field' },
    'reveal':   { path: 'js/animations/reveal.js',    type: 'animation', description: 'Scroll-triggered reveal animations via IntersectionObserver' },
    'counters': { path: 'js/animations/counters.js',  type: 'animation', description: 'Animated number counters for LLM stats' },
    'ripple':   { path: 'js/animations/ripple.js',    type: 'animation', description: 'Material-style button ripple effect' },

    // ── Canvas Layer ────────────────────────────────────────
    'hero-canvas':   { path: 'js/canvas/hero-canvas.js',   type: 'canvas', description: 'Particle network animation for hero section' },
    'ending-canvas': { path: 'js/canvas/ending-canvas.js', type: 'canvas', description: 'Constellation animation for ending section' },
    'ml-bg-canvas':  { path: 'js/canvas/ml-bg-canvas.js',  type: 'canvas', description: 'Floating particles for ML Universe section' },
    'confetti':      { path: 'js/canvas/confetti.js',       type: 'canvas', description: 'Confetti celebration engine' },

    // ── Core Systems ────────────────────────────────────────
    'xp-system':    { path: 'js/xp-system.js',    type: 'core', description: 'XP tracking, leveling, toasts, milestones', exports: ['initXPSystem', 'addXP', 'showToast'] },
    'navigation':   { path: 'js/navigation.js',   type: 'core', description: 'Smooth scroll, active nav highlighting, scroll progress bar', exports: ['initNavigation', 'goto'] },
    'popup-system': { path: 'js/popup-system.js', type: 'core', description: 'App info popup with data registry', exports: ['initPopupSystem', 'openPopup', 'closePopup'] },

    // ── Feature Modules ─────────────────────────────────────
    'quiz-engine': { path: 'js/quiz-engine.js', type: 'feature', description: 'Quiz logic with 10 questions, scoring, confetti', exports: ['initQuiz', 'answerQuiz', 'nextQuestion'], dependencies: ['xp-system', 'confetti'] },
    'drag-drop':   { path: 'js/drag-drop.js',   type: 'feature', description: 'Drag & drop games for AI/ML/DL classification + emoji sorting', dependencies: ['xp-system'] },
    'ethics-game': { path: 'js/ethics-game.js', type: 'feature', description: 'Deepfake detector game + ethical scenario decision trees', exports: ['initEthicsGame', 'initScenarios', 'dfVote', 'pickScenario'], dependencies: ['xp-system'] },
    'token-game':  { path: 'js/token-game.js',  type: 'feature', description: 'Token prediction game + prompt playground with typing effect', exports: ['initTokenGame', 'initPromptPlayground', 'runTokens', 'runPrompt'], dependencies: ['xp-system'] },
    'regression':  { path: 'js/regression.js',  type: 'feature', description: 'House price regression sliders + paradigm spectrum slider', exports: ['initRegression', 'initParadigmSlider'] },
    'ml-universe': { path: 'js/ml-universe.js', type: 'feature', description: 'K-Means clustering, maze RL, ML regression & classification', exports: ['initClustering', 'initMaze', 'startMaze', 'resetMaze', 'runClustering', 'initMLRegression', 'initMLClassification'], dependencies: ['xp-system'] },

    // ── Lab System ──────────────────────────────────────────
    'labs':      { path: 'js/labs/index.js',     type: 'lab-router', description: 'Lab modal controller & module router', exports: ['initLabSystem', 'openLab', 'closeLab'], dependencies: ['xp-system'] },
    'drawing':   { path: 'js/labs/drawing.js',   type: 'lab', description: 'Quick Draw AI — canvas drawing with pattern guessing' },
    'voice':     { path: 'js/labs/voice.js',     type: 'lab', description: 'Voice AI Studio — text-to-speech with waveform viz' },
    'sentiment': { path: 'js/labs/sentiment.js', type: 'lab', description: 'Sentiment Analyzer — keyword-based emotion detection' },
    'image':     { path: 'js/labs/image.js',     type: 'lab', description: 'Image Generation — pixel-by-pixel diffusion simulation' },
    'numbers':   { path: 'js/labs/numbers.js',   type: 'lab', description: 'Number Classifier — handwritten digit recognition sim' },
    'bias':      { path: 'js/labs/bias.js',      type: 'lab', description: 'AI Bias Explorer — interactive fairness scenarios' },

    // ── Utilities ───────────────────────────────────────────
    'dom': { path: 'js/utils/dom.js', type: 'utility', description: 'DOM helper: $() getElementById shorthand', exports: ['$'] },
  },

  // ── CSS Architecture ────────────────────────────────────────
  stylesheets: [
    { path: 'css/base.css',        description: 'Reset, CSS variables, typography, scrollbar, cursor' },
    { path: 'css/layout.css',      description: 'Nav, sections, footer, grid systems, cards' },
    { path: 'css/animations.css',  description: 'Keyframes, transitions, scroll reveal classes' },
    { path: 'css/hero.css',        description: 'Hero section: title, badge, buttons, scroll indicator' },
    { path: 'css/quiz.css',        description: 'Quiz card, options, feedback, end screen, progress bar' },
    { path: 'css/labs.css',        description: 'Lab modal, canvas styles, sentiment bars' },
    { path: 'css/ethics.css',      description: 'Deepfake game, scenario cards, glitch text' },
    { path: 'css/ml-universe.css', description: 'ML branches, clustering, maze, regression sliders' },
    { path: 'css/responsive.css',  description: 'Media queries for tablet (≤900px) and mobile (≤600px)' },
    { path: 'css/themes.css',      description: 'Theme tokens and future light/dark toggle support' },
  ],

  // ── Fonts ───────────────────────────────────────────────────
  fonts: [
    { name: 'Inter',          weights: [300, 400, 500, 600, 700], usage: 'Body text (--fb)' },
    { name: 'Orbitron',       weights: [400, 600, 700, 900],      usage: 'Display headings (--fd)' },
    { name: 'JetBrains Mono', weights: [400, 500],                usage: 'Code blocks (--fm)' },
  ],
};
