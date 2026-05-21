# 🎨 Synapse — UI Design System

> Design tokens, component styles, and visual guidelines for Synapse.
> Created by **Gurnoor Singh**.

---

## Design Philosophy

Synapse uses a **deep-space dark theme** with glassmorphism effects, neon glow accents, and layered transparency. The design language evokes a futuristic command center while remaining readable and accessible for students.

---

## Color Tokens

### Core Palette

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--bg` | `#020408` | `2, 4, 8` | Page background |
| `--surface` | `rgba(255,255,255,0.04)` | — | Card backgrounds |
| `--surface2` | `rgba(255,255,255,0.08)` | — | Hover states, elevated surfaces |
| `--text` | `#e2e8f0` | `226, 232, 240` | Primary text |
| `--dim` | `#64748b` | `100, 116, 139` | Secondary text, labels |
| `--border` | `rgba(139,92,246,0.25)` | — | Card borders, dividers |

### Accent Colors

| Token | Hex | Semantic | Sections |
|-------|-----|----------|----------|
| `--blue` | `#00c8ff` | Primary accent | AI, links, CTA |
| `--purple` | `#8b5cf6` | Secondary accent | ML, borders, tags |
| `--magenta` | `#e879f9` | Tertiary accent | Deep Learning |
| `--cyan` | `#06b6d4` | Info | Highlights |
| `--orange` | `#fb923c` | Traditional | Supervised Learning |
| `--green` | `#4ade80` | Success | Correct answers |
| `--red` | `#f87171` | Error | Wrong answers |
| `--gold` | `#fbbf24` | Achievement | XP, scores, quiz |

### Glow Shadows

```css
--gb: 0 0 20px rgba(0,200,255,0.4), 0 0 60px rgba(0,200,255,0.15);     /* Blue glow */
--gp: 0 0 20px rgba(139,92,246,0.5), 0 0 60px rgba(139,92,246,0.2);     /* Purple glow */
--gm: 0 0 20px rgba(232,121,249,0.5), 0 0 60px rgba(232,121,249,0.2);   /* Magenta glow */
```

---

## Typography

### Font Stack

| Variable | Font Family | Weights | Usage |
|----------|-------------|---------|-------|
| `--fd` | Space Grotesk | 400, 500, 600, 700 | Display headings, titles, CTA buttons |
| `--fb` | Plus Jakarta Sans | 300, 400, 500, 600, 700, 800 | Immersive body copy, descriptions, details |
| `--fm` | JetBrains Mono | 400, 500 | Code blocks, pre-token predictions |
| `--fw` | Syncopate | 400, 700 | Cockpit HUD panels, watermark, logos, nav links |

### Type Scale

| Element | Font | Size | Weight | Spacing |
|---------|------|------|--------|---------|
| Hero title | `--fd` | `clamp(52px, 10vw, 118px)` | 700 | `-2px` |
| Section title | `--fd` | `clamp(32px, 4vw, 56px)` | 700 | — |
| Section tag | `--fw` | `8px` | 700 | `4px` |
| Nav link | `--fw` | `8px` | 700 | `2px` |
| Body text | `--fb` | `14-17px` | 400 | — |
| Button label | `--fd` | `11px` | 700 | `3px` |
| Small label | `--fw` | `7-8px` | 700 | `2-3px` |

---

## Component Library

### Glass Card

```css
.card {
  background: var(--surface);           /* 4% white */
  border: 1px solid var(--border);      /* 25% purple */
  border-radius: 20px;
  backdrop-filter: blur(20px);
  padding: 28px;
  transition: all 0.35s;
}
.card:hover {
  background: var(--surface2);          /* 8% white */
  border-color: rgba(139,92,246,0.45);
  transform: translateY(-4px);
  box-shadow: var(--gp);               /* Purple glow */
}
```

### Buttons

| Variant | Class | Background | Border |
|---------|-------|------------|--------|
| Primary | `.btn-p` | `linear-gradient(135deg, --blue, --purple)` | none |
| Secondary | `.btn-s` | `transparent` | `1px solid rgba(139,92,246,0.5)` |
| Small | `.btn-sm` | (inherits) | (inherits) |

```
Sizes:
- Default: padding 14px 36px, font-size 11px
- Small:   padding 9px 22px,  font-size 10px
- Border-radius: 100px (pill shape)
```

### Chips / Tags

```css
.ptag, .h-chip, .lab-tag {
  padding: 3-4px 10-12px;
  border-radius: 100px;
  font-size: 9-10px;
  font-family: var(--fd);
  letter-spacing: 1-2px;
  background: rgba(accent, 0.1);
  border: 1px solid rgba(accent, 0.3);
  color: var(--accent);
}
```

### Toast Notification

```css
.toast {
  position: fixed;
  top: 76px;
  left: 50%;
  transform: translateX(-50%);
  padding: 11px 28px;
  border-radius: 100px;
  font-family: var(--fd);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  z-index: 9999;
  animation: toastAnim 2.5s forwards;
}
```

---

## Layout System

### Section Structure

```html
<section id="s1">
  <div class="sec-wrap">          <!-- max-width: 1500px, centered -->
    <div class="sec-tag">         <!-- Small label with line -->
    <div class="sec-title">       <!-- Large heading -->
    <p class="sec-sub">           <!-- Description paragraph -->
    <!-- Section content -->
  </div>
</section>
```

### Grid Systems

| Grid | Columns | Gap | Usage |
|------|---------|-----|-------|
| `.apps-grid` | `repeat(auto-fill, minmax(150px, 1fr))` | `16px` | App cards |
| `.h-cards` | `repeat(3, 1fr)` | `22px` | AI/ML/DL explanation cards |
| `.drop-zones` | `repeat(3, 1fr)` | `16px` | Drag & drop zones |
| `.sim-grid` | `1fr 1fr` | `28px` | Classification + regression |
| `.split` | `1fr 1fr` | `28px` | Traditional vs ML |
| `.labs-grid` | `repeat(auto-fit, minmax(290px, 1fr))` | `22px` | Lab cards |
| `.ml-branches` | `repeat(3, 1fr)` | `28px` | ML Universe branches |
| `.quiz-opts` | `1fr 1fr` | `12px` | Quiz answer options |
| `.ending-bottom` | `1fr 1fr` | `36px` | Certificate + leaderboard |

### Breakpoints

| Breakpoint | Changes |
|------------|---------|
| `≤ 900px` | Grids collapse to 1 column: `.h-cards`, `.split`, `.ml-branches`, `.quiz-opts`, `.ending-bottom`, `.sim-grid`, `.drop-zones` |
| `≤ 768px` | Nav links hidden, footer grid → 1 column, section padding reduced |
| `≤ 600px` | Section padding → `80px 18px`, LLM stats → 2-column |

---

## Z-Index Scale

| Layer | Z-Index | Element |
|-------|---------|---------|
| Stars background | `0` | `.stars` |
| Section content | `2` | `.sec-wrap` |
| Hero inner | `10` | `.hero-inner` |
| Navigation | `500` | `nav` |
| XP HUD | `600` | `#xp-hud` |
| Watermark | `999` | `.watermark` |
| Popup background | `2000` | `.popup-bg` |
| Lab modal | `3000` | `.lab-modal` |
| XP floater | `7000` | `.xp-floater` |
| Confetti | `8000` | `#confetti-canvas` |
| Milestone popup | `9000` | `.milestone-popup` |
| Scroll progress | `9999` | `#scroll-prog` |
| Toast | `9999` | `.toast` |
| Cursor | `99999` | `#cur` |

---

*© 2026 Synaptix Technologies · Developed by Gurnoor Singh*
