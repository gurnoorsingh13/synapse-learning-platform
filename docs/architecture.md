# 🏗️ Synapse — System Architecture

> Technical architecture documentation for the Synapse modular codebase.
> Created by **Gurnoor Singh**.

---

## Overview

Synapse is a **zero-dependency, modular ES Module web application** built entirely with vanilla HTML5, CSS3, JavaScript, and the Canvas API. The architecture prioritizes:

- **Separation of concerns** — each feature lives in its own module
- **Event delegation** — a single global click handler routes all interactions
- **No build step** — runs directly in the browser via native ES Modules
- **No API calls** — all responses are pre-written fallbacks for offline operation

---

## High-Level Architecture

```mermaid
graph TB
    subgraph "Entry Layer"
        HTML["index.html"]
        MAIN["main.js<br/>(Orchestrator)"]
    end

    subgraph "CSS Layer"
        BASE["base.css"]
        LAYOUT["layout.css"]
        ANIM_CSS["animations.css"]
        HERO_CSS["hero.css"]
        QUIZ_CSS["quiz.css"]
        LABS_CSS["labs.css"]
        ETHICS_CSS["ethics.css"]
        ML_CSS["ml-universe.css"]
        RESP["responsive.css"]
        THEMES["themes.css"]
    end

    subgraph "Animation Layer"
        CURSOR["cursor.js"]
        STARS["stars.js"]
        REVEAL["reveal.js"]
        COUNTERS["counters.js"]
        RIPPLE["ripple.js"]
    end

    subgraph "Canvas Layer"
        HERO_CV["hero-canvas.js"]
        END_CV["ending-canvas.js"]
        ML_CV["ml-bg-canvas.js"]
        CONFETTI["confetti.js"]
    end

    subgraph "Core Systems"
        XP["xp-system.js"]
        NAV["navigation.js"]
        POPUP["popup-system.js"]
    end

    subgraph "Feature Modules"
        QUIZ["quiz-engine.js"]
        DRAG["drag-drop.js"]
        ETHICS["ethics-game.js"]
        TOKEN["token-game.js"]
        REG["regression.js"]
        MLU["ml-universe.js"]
    end

    subgraph "Lab System"
        LAB_IDX["labs/index.js"]
        DRAW["drawing.js"]
        VOICE["voice.js"]
        SENT["sentiment.js"]
        IMG["image.js"]
        NUMS["numbers.js"]
        BIAS["bias.js"]
    end

    subgraph "Utilities"
        DOM["dom.js"]
    end

    HTML --> MAIN
    HTML --> BASE & LAYOUT & ANIM_CSS & HERO_CSS & QUIZ_CSS & LABS_CSS & ETHICS_CSS & ML_CSS & RESP & THEMES

    MAIN --> CURSOR & STARS & REVEAL & COUNTERS & RIPPLE
    MAIN --> HERO_CV & END_CV & ML_CV & CONFETTI
    MAIN --> XP & NAV & POPUP
    MAIN --> QUIZ & DRAG & ETHICS & TOKEN & REG & MLU
    MAIN --> LAB_IDX
    MAIN --> DOM

    LAB_IDX --> DRAW & VOICE & SENT & IMG & NUMS & BIAS

    QUIZ --> XP & CONFETTI
    DRAG --> XP
    ETHICS --> XP
    TOKEN --> XP
    MLU --> XP
```

---

## Event Delegation Pattern

Instead of inline `onclick` handlers, Synapse uses **data-action attributes** with a single global click handler:

```mermaid
sequenceDiagram
    participant User
    participant DOM
    participant main.js
    participant Module

    User->>DOM: Clicks element with data-action="open-lab"
    DOM->>main.js: click event bubbles up
    main.js->>main.js: handleGlobalClick(e)
    main.js->>main.js: el = e.target.closest('[data-action]')
    main.js->>main.js: switch(el.dataset.action)
    main.js->>Module: openLab(el.dataset.lab)
    Module->>DOM: Updates UI
```

### Supported Actions

| `data-action` | `data-*` params | Handler |
|---|---|---|
| `goto` | `data-target` | Smooth scroll to section |
| `open-popup` | `data-popup` | Open app info popup |
| `close-popup` | — | Close popup |
| `open-lab` | `data-lab` | Open lab modal |
| `close-lab` | — | Close lab modal |
| `vote` | `data-correct` | Section 1 quiz vote |
| `df-vote` | `data-guess` | Deepfake game vote |
| `pick-scenario` | `data-choice` | Ethics scenario pick |
| `run-tokens` | `data-prompt` | Token prediction game |
| `run-prompt` | `data-prompt` | Prompt playground |
| `run-prompt-input` | — | Run from text input |
| `run-clustering` | — | K-Means clustering |
| `start-maze` | — | Start RL maze |
| `reset-maze` | — | Reset RL maze |
| `next-question` | — | Next quiz question |

---

## Module Lifecycle

```mermaid
graph LR
    A["DOMContentLoaded"] --> B["Init Visual Systems"]
    B --> C["Init Core Systems"]
    C --> D["Init Interactive Systems"]
    D --> E["Init Animation Systems"]
    E --> F["Show Welcome Toast"]
    F --> G["Attach Event Listeners"]
    G --> H["App Ready"]
```

### Initialization Order

1. **Visual** — cursor, stars, canvases (immediate visual feedback)
2. **Core** — XP system, navigation (foundational services)
3. **Interactive** — popups, drag-drop, labs, games (feature modules)
4. **Animation** — reveal, counters, ripple (scroll-dependent, can be deferred)
5. **Events** — global click + keydown delegation

---

## XP System Flow

```mermaid
graph TD
    A["User Action"] --> B{"Earns XP?"}
    B -->|Yes| C["addXP(amount, message)"]
    C --> D["Update totalXP"]
    D --> E["Update HUD Display"]
    E --> F["Update Progress Bar"]
    F --> G{"Level Up?"}
    G -->|Yes| H["Show Milestone Popup"]
    G -->|No| I["Show XP Floater"]
    H --> J["Show Toast"]
    I --> J
```

---

## File Organization Principles

| Directory | Purpose | Rule |
|-----------|---------|------|
| `css/` | Stylesheets | One file per concern, no JavaScript |
| `js/` | JavaScript modules | One `init*()` function per module |
| `js/animations/` | Visual effects | Pure animation, no business logic |
| `js/canvas/` | Canvas renderers | Each owns its canvas element |
| `js/labs/` | Lab implementations | Lazy-loaded via lab router |
| `js/utils/` | Shared utilities | Stateless helper functions |
| `docs/` | Documentation | Architecture, UI, animations, components |

---

## Key Design Decisions

### Why No Build System?
- Target audience is students in classes 7–9
- Must work by opening in any browser with a simple HTTP server
- No Node.js, npm, or bundler required
- ES Modules provide native code splitting

### Why Event Delegation?
- Eliminates hundreds of inline `onclick` handlers
- Single point of control for all click actions
- Easier to add analytics, debugging, or logging
- HTML5 DnD handlers kept inline (required by the API)

### Why Pre-written Responses?
- No API keys or network dependencies
- Works completely offline
- Consistent demo experience
- No rate limits or costs

---

*© 2026 Synaptix Technologies · Developed by Gurnoor Singh*
