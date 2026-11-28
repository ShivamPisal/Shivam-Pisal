# Design System — Bold Editorial

Big confident type, warm paper and ink, one violet accent, hairline rules instead of boxes. The tokens live in the `@theme` blocks at the top of [`src/index.css`](src/index.css), and every token becomes a Tailwind utility.

**Rules**
- Components use tokens, never raw colors.
- Hierarchy comes from **size and space**, not from cards, shadows or gradients.
- Use the accent sparingly: links, numbers, the period after the name.

## Color

The theme-switching tokens are defined once in `:root` (light) and `.dark`, so a component writes `text-fg` and both themes work. You never need `dark:` pairs for these.

| Utility | Light | Dark | Use |
|---|---|---|---|
| `bg-bg` | `#f4f2ee` paper | `#0e0e10` | Page background |
| `bg-surface` | `#e9e6e0` | `#18181b` | Image frames, quiet panels |
| `text-fg` | `#141414` ink | `#efede8` | Primary text, solid buttons (`bg-fg text-bg`) |
| `text-muted` | `#5c5a55` (6.1:1) | `#a3a19b` (7.6:1) | Secondary text, labels |
| `border-line` | ink 14% | paper 14% | Hairline rules and borders |
| `text-brand` | `#5b4dd0` (6.0:1) | `#a69cf6` (7.2:1) | The accent: links, numbers, highlights |

All text pairs meet WCAG AA, measured with a scan of every text element in both themes. The only other colors are status colors: emerald for "open to opportunities" and success, rose for errors.

## Typography

One family: **Outfit** (variable, self-hosted, preloaded so it never shifts the layout).

| Token | Size | Use |
|---|---|---|
| `text-display` + `tracking-display` | fluid 4.6 → 13.5rem, line-height 0.84 | Your name; "Let's work together." |
| `text-headline` + `tracking-headline` | fluid 2.6 → 5.75rem | Section headings (`h2`) |
| `text-title` | fluid 1.75 → 2.75rem | Project titles |
| `text-lead` | fluid 1.25 → 1.85rem | Intro statements |
| `label` utility | 0.75rem, uppercase, 0.14em tracking | Section numbers, metadata, field labels |

Body text is `text-base leading-7` in `text-muted` for paragraphs, and `text-fg` for anything that must stand out.

## Layout

- **Container:** `mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12` on every section.
- **Grid:** 12 columns on desktop (`lg:grid-cols-12`). Typical splits are 7/4 (text and facts), 5/7 (project text and image) and 3/7 (date and entry).
- **Section rhythm:** `py-16 md:py-24`. Each section opens with `SectionHeader`: a hairline rule, the "(02) Experience" label, and the headline.
- **Rows, not cards:** projects and timeline entries are separated by `border-t border-line`.
- **Radius:** nearly square (`rounded-sm` 4px, `rounded-md` 6px, `rounded-lg` 10px). Pills (`rounded-full`) are only for buttons and tech tags.

## Components

| Component | Where | Notes |
|---|---|---|
| `SectionHeader` | `src/components` | Number, label, headline (`h2`), optional intro |
| `TimelineRow` | `src/sections/ExperienceSection.jsx` | Date / title / org / details; `headingLevel` keeps the outline valid |
| Project row | `src/sections/ProjectsSection.jsx` | Numbered; native `<details>` case study (crawlable, keyboard-accessible) |
| `ContactForm` | `src/components` | Underlined fields with visible labels; background send with states |
| Buttons | inline | Primary: `rounded-full bg-fg text-bg`. Secondary: `rounded-full border border-line hover:border-fg` |
| Text links | `link-underline` utility | Underline draws in on hover/focus; external links get an ↗ arrow |

## Motion

Motion is restrained: content slides up gently as it enters, arrows nudge on hover, and project images scale 2% on hover.

- **Tokens:** `src/utils/motion.js` (easing, durations, stagger). Reveals use `Reveal` / `itemVariants`.
- **Hero:** slides only and never fades, so the prerendered page is visible immediately.
- **Reduced motion:** `MotionConfig reducedMotion="user"` plus the CSS reduced-motion rule make everything instant.
- **Theme switch:** a circular reveal from the toggle (View Transitions API).

## Checking a styling change

`.claude/style-snapshot.js` captures the computed styles of every element. Diff before and after in both themes to see exactly what moved.
