# 📦 Synapse — Component Documentation

> Detailed documentation for every interactive component in Synapse.
> Created by **Gurnoor Singh**.

---

## Table of Contents

1. [XP System](#xp-system)
2. [Navigation](#navigation)
3. [App Popup System](#app-popup-system)
4. [Vote Box](#vote-box)
5. [Drag & Drop Game](#drag--drop-game)
6. [Classification Game](#classification-game)
7. [Regression Slider](#regression-slider)
8. [Paradigm Slider](#paradigm-slider)
9. [Token Prediction Game](#token-prediction-game)
10. [Prompt Playground](#prompt-playground)
11. [Lab System](#lab-system)
12. [Deepfake Detector](#deepfake-detector)
13. [Ethics Scenarios](#ethics-scenarios)
14. [K-Means Clustering](#k-means-clustering)
15. [RL Maze](#rl-maze)
16. [Quiz Engine](#quiz-engine)

---

## XP System

**Module**: `js/xp-system.js`
**Exports**: `initXPSystem()`, `addXP(amount, message)`, `showToast(text, gradient)`

### Overview

A gamification layer that rewards user interactions with experience points. Tracks total XP, current level, and progress toward the next level.

### Level System

| Level | Name | XP Required |
|-------|------|-------------|
| 1 | NOVICE | 0 |
| 2 | EXPLORER | 150 |
| 3 | LEARNER | 300 |
| 4 | THINKER | 450 |
| 5 | BUILDER | 600 |
| 6 | MASTER | 750 |
| 7 | AI PIONEER | 900 |

### XP Rewards

| Action | XP |
|--------|----|
| Correct quiz answer | 30 |
| Correct vote | 25 |
| Correct drag & drop | 15 |
| Correct classification | 15 |
| Deepfake correct guess | 20 |
| Good ethics choice | 15 |
| Lab interaction | 20 |

### DOM Elements

- `#xp-display` — Current XP number
- `#xp-level` — Level label (e.g., "LV.3 · LEARNER")
- `#xp-bar` — Progress bar fill
- `#xp-bar-label` — Progress text (e.g., "120 / 150 XP")
- `#cert-xp` — Certificate XP display
- `#your-xp` — Leaderboard XP display

---

## Navigation

**Module**: `js/navigation.js`
**Exports**: `initNavigation()`, `goto(sectionId)`

### Features

- **Smooth scroll** to any section by ID
- **Active nav highlighting** — tracks which section is in viewport
- **Scroll progress bar** — `#scroll-prog` width maps to scroll position
- **Nav toggle** — hamburger menu for mobile

### Scroll Progress

```
width = (scrollTop / (scrollHeight - clientHeight)) * 100%
```

---

## App Popup System

**Module**: `js/popup-system.js`
**Exports**: `initPopupSystem()`, `openPopup(appName)`, `closePopup()`

### App Data Registry

Each app has a data entry with: `icon`, `name`, `type`, `description`, `tags[]`

| App Key | Name | AI Type |
|---------|------|---------|
| `youtube` | YouTube | Recommendation AI |
| `netflix` | Netflix | Prediction AI |
| `maps` | Google Maps | Route Optimization |
| `instagram` | Instagram | Computer Vision |
| `alexa` | Alexa | Speech Recognition |
| `faceunlock` | Face Unlock | Facial Recognition |
| `spotify` | Spotify | Music Recommendation |
| `snapchat` | Snapchat | AR/Computer Vision |
| `chatgpt` | ChatGPT | Large Language Model |

### DOM Elements

- `#popup-bg` — Overlay background (click to close)
- `.popup-box` — Content container (stops propagation)
- `#pi` — App icon
- `#pt` — App title
- `#pty` — AI type label
- `#pd` — Description
- `#ptags` — Tags container

---

## Vote Box

**Location**: Section 1 (What is AI)
**Handler**: `data-action="vote"` with `data-correct="true|false"`

### Behavior

1. User clicks a vote button
2. All buttons become disabled
3. Clicked button gets `.correct` or `.wrong` class
4. If wrong, the correct button gets `.correct` class
5. Correct answer awards 25 XP

---

## Drag & Drop Game

**Module**: `js/drag-drop.js`
**Export**: `initDragDrop()`

### AI/ML/DL Classification

- **Drag cards**: 7 items with `data-ans="AI|ML|DL"`
- **Drop zones**: 3 zones for AI, ML, DL
- **Feedback**: Green border = correct, red = wrong
- **XP**: 15 per correct drop

### HTML5 DnD Handlers (kept inline)

- `ondragover="dzOver(event)"` — prevent default, add `.over` class
- `ondragleave="dzLeave(event)"` — remove `.over` class
- `ondrop="dzDrop(event, 'AI')"` — check answer, add item

---

## Classification Game

**Location**: Section 2 inline, Section 7 ML supervised branch

### Section 2 Version
- Items: 🍎🐱🍌🐶🍇🐦
- Categories: Animals, Fruits
- Drop handlers: `czOver`, `czLeave`, `czDrop`

### Section 7 Version
- Items: 🍊🐘🍓🦁
- Categories: Animals, Fruits
- Drop handlers: `mlczOver`, `mlczLeave`, `mlczDrop`

---

## Regression Slider

**Module**: `js/regression.js`
**Export**: `initRegression()`

### Section 2 Regression

| Slider | Range | Default | Label |
|--------|-------|---------|-------|
| SIZE (sqft) | 500-5000 | 2000 | `#rv1` |
| BEDROOMS | 1-8 | 3 | `#rv2` |
| LOCATION | 1-10 | 5 | `#rv3` |

### Formula

```
price = (size × 800) + (bedrooms × 500000) + (location × 300000) + 1000000
```

Output formatted in Indian rupee notation (₹XX,XX,XXX).

---

## Paradigm Slider

**Module**: `js/regression.js`
**Export**: `initParadigmSlider()`

A spectrum slider (0-100) showing the transition from traditional programming to machine learning with descriptive output at different positions.

---

## Token Prediction Game

**Module**: `js/token-game.js`
**Export**: `initTokenGame()`, `runTokens(prompt)`

### Pre-written Completions

| Prompt | Completion Tokens |
|--------|-------------------|
| "The capital of India is" | "New", "Delhi", ",", "which", "is", "also", "the", "seat", "of", "government." |
| "Artificial Intelligence is" | "the", "simulation", "of", "human", "intelligence", "by", "machines." |
| "The fastest animal on Earth is" | "the", "Peregrine", "Falcon", ",", "diving", "at", "390", "km/h." |
| "Water is made of" | "two", "hydrogen", "atoms", "and", "one", "oxygen", "atom", "(H₂O)." |

### Animation

- User tokens: `.t-user` class (blue)
- AI tokens: `.t-ai` class (purple)
- Each token animated with `bubblePop` at staggered `--d` delays

---

## Prompt Playground

**Module**: `js/token-game.js`
**Export**: `initPromptPlayground()`, `runPrompt(prompt)`

### Pre-written Responses

Stored as a map of prompt → response text. Includes fallback for custom prompts.

### Typing Effect

Characters appear one at a time with `.pg-typing::after` showing a blinking cursor.

---

## Lab System

**Module**: `js/labs/index.js`
**Exports**: `initLabSystem()`, `openLab(labName)`, `closeLab()`

### Lab Registry

| Lab Key | Module | Title |
|---------|--------|-------|
| `drawing` | `labs/drawing.js` | Quick Draw AI |
| `voice` | `labs/voice.js` | Voice AI Studio |
| `sentiment` | `labs/sentiment.js` | Sentiment Analyzer |
| `image` | `labs/image.js` | Image Generation |
| `numbers` | `labs/numbers.js` | Number Classifier |
| `bias` | `labs/bias.js` | AI Bias Explorer |

### Modal Structure

```html
<div class="lab-modal" id="lab-modal">
  <div class="lab-inner">
    <div class="lab-header">
      <div class="lab-header-title" id="lab-title">Lab Name</div>
      <button class="popup-close" data-action="close-lab">✕</button>
    </div>
    <div class="lab-body" id="lab-body">
      <!-- Dynamically populated by lab module -->
    </div>
  </div>
</div>
```

---

## Deepfake Detector

**Module**: `js/ethics-game.js`
**Exports**: `initEthicsGame()`, `dfVote(isReal)`

### Game Data

Array of items, each with:
- `text` — The statement to judge
- `real` — Boolean (is it real?)
- `explanation` — Shown after voting

### Scoring

- Correct guess: `dfScore++`, +20 XP
- Displayed: "SCORE: X / Y"
- After all items: shows "Next" button to cycle

---

## Ethics Scenarios

**Module**: `js/ethics-game.js`
**Exports**: `initScenarios()`, `pickScenario(element, choice)`

### Behavior

1. User clicks option button
2. If `choice === 'good'`: button gets `.picked-good`, +15 XP
3. If `choice === 'bad'`: button gets `.picked-bad`
4. All sibling buttons disabled after choice

---

## K-Means Clustering

**Module**: `js/ml-universe.js`
**Exports**: `initClustering()`, `runClustering()`

### Canvas: `#cluster-canvas`

1. **Init**: Random data points scattered on canvas
2. **Run**: Animate K-Means algorithm
   - Random centroid placement
   - Iterative assignment + centroid update
   - Color groups: magenta, cyan, gold
3. **Visual**: Points animate to cluster colors

---

## RL Maze

**Module**: `js/ml-universe.js`
**Exports**: `initMaze()`, `startMaze()`, `resetMaze()`

### Canvas: `#maze-canvas`

- Grid-based maze (7×7 or similar)
- Agent starts at top-left, goal at bottom-right
- Q-learning algorithm with epsilon-greedy exploration
- Visual: agent path drawn, episode counter, steps counter, best score

### Display Elements

- `#maze-ep` — Episode counter
- `#maze-steps` — Current steps
- `#maze-best` — Best (shortest) path

---

## Quiz Engine

**Module**: `js/quiz-engine.js`
**Exports**: `initQuiz()`, `answerQuiz(index)`, `nextQuestion()`

### Question Bank

10 questions covering all sections: AI basics, ML vs DL, LLMs, ethics, supervised/unsupervised/reinforcement learning.

### Flow

```
Load Question → Show 4 Options → User Clicks →
  Correct: +30 XP, green highlight, feedback
  Wrong: red highlight, show correct, feedback
→ Show "Next" Button → Load Next Question
→ After Q10: Show End Screen with Score + Confetti
```

### End Screen

- Score display (X/10)
- Star rating (0-3 stars based on score)
- Stats: correct count, XP earned
- Confetti launch if score ≥ 7
- "Explore Again" button

### DOM Elements

- `#q-counter` — "Question X of 10"
- `#q-prog` — Progress bar fill
- `#q-score` — "Score: X"
- `#q-text` — Question text
- `#q-opts` — Answer options container
- `#q-feedback` — Correct/wrong explanation
- `#q-next` — Next question button

---

*© 2026 Synaptix Technologies · Developed by Gurnoor Singh*
