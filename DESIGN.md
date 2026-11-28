# Design System

The single source of truth for colors, type, elevation and radii is the `@theme` block at the top of [`src/index.css`](src/index.css). Every token there becomes a Tailwind utility automatically (`--color-accent` → `text-accent`, `bg-accent/10`, `border-accent/20` …).

**Rule:** components use tokens, never raw values. No `#hex`, `rgba()` or `[...]` arbitrary colors in JSX/JS. If a new color, shadow or size is needed, add a token first.

## Color

### Core palette

| Token | Value | Use |
|---|---|---|
| `accent` | `#7c6ee6` | Brand violet: CTAs, links, active states, highlights, focus |
| `accent-soft` | `#c7d2fe` | Accent on dark backgrounds |
| `ink` | `#111827` | Primary text in light mode; base tone for shadows and borders |
| `ink-soft` | `#374151` | Secondary text |
| `ink-muted` | `#6b7280` | Captions, meta text |
| `paper` | `#f4f7fb` | Primary text in dark mode; light surfaces |
| `steel` | `#5b6473` | Neutral secondary accent |
| `night` | `#121a2a` | Raised surface in dark mode |

Text pairs follow one pattern: `text-ink dark:text-paper`, with opacity for hierarchy (`text-ink/70 dark:text-paper/60`).

Tints come from opacity modifiers, not new colors: `bg-accent/10`, `border-accent/18`.

### Category colors

Skill and project badges use Tailwind's own palette (`violet`, `sky`, `emerald`, `amber`, `rose`, `cyan`, `indigo`, `blue`) in a fixed recipe:

```
bg-{c}-50 border-{c}-200 dark:bg-{c}-500/10   + icon text-{c}-600
```

### Brand marks

`brand-*` tokens (`brand-aws`, `brand-spring`, `brand-linkedin`, …) are **only** for third-party logos and tech icons, which must keep their official colors. Never use them for UI.

## Typography

- **Font:** Outfit (variable, self-hosted via `@fontsource-variable/outfit`), used for both headings (`font-heading`) and body.

| Token | Size | Use |
|---|---|---|
| `text-hero` / `text-hero-md` / `text-hero-lg` | fluid 3.15–6.25rem | Hero name (mobile / sm+ / lg+) |
| `text-section` | fluid 2–3.4rem | Section titles |
| Tailwind `text-xl` … `text-sm` | — | Card titles, body, small text |
| `text-label` | 0.72rem | Uppercase button and chip labels |
| `text-eyebrow` | 0.68rem | Uppercase eyebrow above titles |
| `text-micro` | 0.65rem | Tiny tags |

Uppercase text always gets letter-spacing from the tracking scale:

| Token | Value | Use |
|---|---|---|
| `tracking-tag` | 0.08em | Tags |
| `tracking-label` | 0.16em | Buttons, chips |
| `tracking-caps` | 0.18em | Small caps text |
| `tracking-eyebrow` | 0.24em | Eyebrows |
| `tracking-eyebrow-wide` | 0.28em | Extra-wide eyebrow |

## Elevation

All shadows are tinted with `ink` (or `accent` for glows), so they read correctly in both themes.

| Token | Use |
|---|---|
| `shadow-raised-sm` | Chips, small badges, footer |
| `shadow-raised` | Cards, panels, tabs |
| `shadow-float` | Large feature cards and documents |
| `shadow-deep` | Elements floating over imagery |
| `shadow-glow` / `shadow-glow-soft` | Accent glow for active/hover states |
| `inset-shadow-ring-accent` | 1px inner accent ring (active nav item) |
| `inset-shadow-highlight` | Top inner highlight on glassy tiles |
| `drop-shadow-photo` | Cut-out profile photo |

Colored variants use Tailwind's shadow-color modifier: `shadow-raised-sm shadow-emerald-600/12`.

## Radius

The theme overrides Tailwind's defaults:

| Class | Value | Use |
|---|---|---|
| `rounded-sm` | 15px | Chips, small buttons |
| `rounded-md` | 20px | Inputs, inner panels |
| `rounded-lg` | 24px | Cards and section shells |
| `rounded-full` | — | Pills, avatars, icon buttons |

## Surfaces

Reusable backgrounds live in `src/index.css`:

- **Component classes:** `section-shell`, `surface-soft`, `surface-muted`, `glass-panel`, `premium-card`, `animated-border`, `section-aurora`.
- **Gradient utilities:** `bg-sheen-hero`, `bg-sheen-card`, `bg-sheen-featured`, `bg-glass-tile`, `bg-panel-contact`. They switch automatically in dark mode.

Hand-written CSS derives every violet/ink tint from the tokens, using `color-mix(in srgb, var(--color-accent) 20%, transparent)`. The dark-mode navy gradient stops are still literal values inside those CSS classes; they're candidates for a `night-*` ramp in a later phase.

## Motion

- **Shared values:** easing `[0.22, 1, 0.36, 1]` (`smoothEase` in `src/data/sectionMeta.js`). Scroll reveals come from `src/components/Reveal.jsx`, using `sectionVariants` and `itemVariants`.
- **Reduced motion:** every animation must check `useReducedMotion()` and fall back to a short fade.
- **Exception:** Framer Motion can't interpolate CSS variables inside shadow strings, so the timeline pulse keyframes in `TimelineSection.jsx` use the literal rgb of `accent`. Keep them in sync if the accent changes.

## Changing the brand color

1. Edit `--color-accent` (and `--color-accent-soft`) in `src/index.css`.
2. Update the rgb in the `shadow-glow*` and `inset-shadow-ring-accent` tokens, plus the timeline pulse in `TimelineSection.jsx`.
3. Run `npm run build`. Everything else derives from the token.

## Checking a styling refactor

`.claude/style-snapshot.js` captures the computed styles of every element. Snapshot before and after a change, in both themes, then diff to prove the change is visual-neutral (or to see exactly what moved).
