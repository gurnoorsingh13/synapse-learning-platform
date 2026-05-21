# 🎬 Synapse — Animation Catalog

> Complete reference of all animations, transitions, and motion effects in Synapse.
> Created by **Gurnoor Singh**.

---

## Animation Philosophy

Synapse uses motion to create a sense of **living, breathing technology**. Animations serve three purposes:

1. **Ambient life** — Stars twinkling, cards floating, particles drifting
2. **Feedback** — Correct/wrong answers, XP earned, level up
3. **Delight** — Confetti, milestone popups, hero entrance

---

## CSS Keyframe Animations

### Ambient / Loop Animations

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| `twinkle` | `var(--d, 3s)` | linear | Star opacity pulsing |
| `pulse` | `2s` | ease | Hero badge green dot |
| `bounce` | `2s` | ease | Hero scroll indicator |
| `floatCard` | `4s` | ease-in-out | App cards floating |
| `breathe-ai` | `4s` | ease-in-out | AI circle glow pulse |
| `breathe-ml` | `4s` (1s delay) | ease-in-out | ML circle glow pulse |
| `breathe-dl` | `4s` (2s delay) | ease-in-out | DL circle glow pulse |
| `barShimmer` | `2.2s` | ease-in-out | XP bar shine sweep |
| `blink` | `0.7s` | linear | Typing cursor blink |
| `glitch` | `3s` | linear | Ethics section glitch text |

### Entrance Animations

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| `fadeUp` | `0.8s` | ease | Hero elements staggered entrance |
| `popIn` | `0.4s` | `cubic-bezier(.34,1.56,.64,1)` | Popup/modal appearance |
| `bubblePop` | `0.4s` | ease | Token bubbles appearing |
| `endBounce` | `0.8s` | `cubic-bezier(.34,1.56,.64,1)` | Quiz end emoji |
| `starPop` | `0.4s` | `cubic-bezier(.34,1.56,.64,1)` | Quiz end stars |
| `milestoneShow` | `0.5s` | `cubic-bezier(.34,1.56,.64,1)` | Milestone badge popup |

### Feedback Animations

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| `glowGreen` | `0.6s` | ease | Correct answer glow |
| `shake` | `0.4s` | ease | Wrong answer shake |
| `xpHudPulse` | `0.55s` | ease | XP HUD flash on earn |
| `floatUp` | `0.9s` | ease | XP floater rising |
| `rippleAnim` | `0.6s` | linear | Button ripple effect |
| `toastAnim` | `2.5s` | ease | Toast notification lifecycle |

---

## Transition Specs

### Cards

```css
.card, .app-card, .lab-card {
  transition: all 0.35s cubic-bezier(.34, 1.2, .64, 1);
}
```

- **Hover**: `translateY(-4px)` to `translateY(-8px)` depending on card type
- **Border**: color transitions from `--border` to stronger accent
- **Shadow**: glow shadow appears on hover

### Buttons

```css
.btn {
  transition: all 0.3s ease;
}
.btn:hover {
  transform: translateY(-3px);
}
```

### Nav Links

```css
.nav-link {
  transition: all 0.3s ease;
  border-bottom: 1px solid transparent;
}
.nav-link:hover {
  color: var(--blue);
  border-color: var(--blue);
}
```

---

## Scroll-Triggered Reveals

### `.reveal` System

```css
.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Stagger Delays

| Class | Delay |
|-------|-------|
| `.reveal-delay-1` | `0.1s` |
| `.reveal-delay-2` | `0.2s` |
| `.reveal-delay-3` | `0.3s` |
| `.reveal-delay-4` | `0.4s` |
| `.reveal-delay-5` | `0.5s` |
| `.reveal-delay-6` | `0.6s` |

### Implementation

Uses `IntersectionObserver` in `reveal.js`:
- Threshold: `0.15` (15% visibility triggers)
- Once: `true` (only animates once)
- Root margin: `0px`

---

## Canvas Animations

### Hero Canvas — Particle Network

| Property | Value |
|----------|-------|
| Particle count | 80-120 |
| Connection distance | 150px |
| Particle speed | 0.2-0.8 |
| Colors | Blue, purple, cyan |
| Rendering | `requestAnimationFrame` loop |
| Mouse interaction | Particles attracted to cursor |

### Ending Canvas — Constellations

| Property | Value |
|----------|-------|
| Star count | 60-100 |
| Twinkle speed | Random 2-5s |
| Connection distance | 120px |
| Colors | Gold, purple, white |

### ML Background Canvas

| Property | Value |
|----------|-------|
| Particle count | 40-60 |
| Opacity | 0.5 (via CSS) |
| Movement | Slow drift, no connections |
| Colors | Purple, magenta |

### Confetti Engine

| Property | Value |
|----------|-------|
| Particle count | 150-200 |
| Duration | ~3 seconds |
| Physics | Gravity + wind + rotation |
| Colors | Gold, blue, purple, green, magenta |
| Trigger | Quiz completion, milestones |

---

## Custom Cursor

### Structure

```
#cur  — Inner dot (12px, --blue, mix-blend-mode: screen)
#cur2 — Outer ring (36px, 1px border --blue/40%)
```

### States

| State | Inner Size | Color | Outer |
|-------|-----------|-------|-------|
| Default | 12px | `--blue` | 36px ring |
| Hover (button/link) | 22px | `--magenta` | (follows) |
| Touch device | Hidden | — | — |

### Performance

- Uses `transform: translate(-50%, -50%)` for GPU acceleration
- `pointer-events: none` to prevent interference
- Hidden on touch devices via `@media(hover:none)` query

---

## Stagger Patterns

### Hero Section

| Element | Delay |
|---------|-------|
| `.hero-badge` | `0.0s` |
| `.hero-title` | `0.2s` |
| `.hero-sub` | `0.4s` |
| `.hero-desc` | `0.6s` |
| `.hero-btns` | `0.8s` |
| `.hero-credit` | `1.0s` |

### App Cards

Cards use CSS `animation-delay` on nth-child:
- Card 1: `0s`, Card 2: `0.3s`, Card 3: `0.6s`
- Card 4: `0.9s`, Card 5: `1.2s`, Card 6: `1.5s`
- Card 7: `1.8s`, Card 8: `0.4s`, Card 9: `0.7s`

---

## Reduced Motion Support

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

*© 2026 Synaptix Technologies · Developed by Gurnoor Singh*
