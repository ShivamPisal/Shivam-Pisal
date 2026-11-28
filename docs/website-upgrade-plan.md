# Portfolio Upgrade Plan

## Status: complete (2026-11-28)

| Phase | PR | Result |
|---|---|---|
| 1 Performance | #3 | Page weight 10.4 MB → ~0.3 MB, WebP images, smaller bundle |
| 2 Design system | #4 | Semantic tokens, no hard-coded colors in components, DESIGN.md |
| 3 UI | #5 | Contact form states, honest project actions, layout fixes |
| 4 Motion | #6 | Motion tokens, animated filter, theme reveal |
| 5 SEO | #7 | Build-time prerender + hydration, LCP 3.0 → 2.7 s, llms.txt, 404 |
| 6 Security | #8 | CSP and security headers, CSP build guard, Dependabot |
| 7 Accessibility | #9 | Light-mode contrast (55 elements), skip link, ARIA, headings |
| 8 CI and launch | #10 | Lint + build + Lighthouse CI on every PR |

Lighthouse mobile (local, simulated throttling): Performance 92 · Accessibility 100 · Best Practices 100 · SEO 100. Live site before: LCP 10.5 s, 10.4 MB.

The audit and plan below are the original document, kept for reference.

Site: https://shivampisal.vercel.app — React 19 · Vite 8 · Tailwind 4 · Framer Motion 12, hosted on Vercel.

## Where the site stands today (audit, 2026-11-28)

| Area | Finding | Impact |
|---|---|---|
| Performance | Project and profile images are 1.3–1.9 MB PNGs each (~15 MB total). The hero photo alone is 1.4 MB. | Slow first paint (LCP), poor mobile score, hurts SEO |
| Performance | One 442 KB JS bundle; `PortfolioPage.jsx` is a single 1,764-line file holding every section | Slow parse on phones, hard to maintain |
| Performance | Google Fonts loaded from a render-blocking stylesheet | Delays text rendering |
| SEO | Site renders only in the browser: `<div id="app">` is empty until JS runs | Google renders it late; most AI crawlers (ChatGPT, Perplexity) see an empty page |
| SEO | `meta keywords` (ignored by Google), stale sitemap `lastmod` (2026-09-20), `shivampisal.in` listed as an alternate name but not live | Noise and mixed signals |
| SEO | No 404 page, only one URL, no per-project pages | Few pages to rank for project searches |
| Security | No `vercel.json`, so no security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) | Lower security grade, clickjacking possible |
| Security | Contact form posts straight to Formspree with no spam honeypot | Spam in inbox |
| Security | Email address in plain text in JSON-LD and `mailto:` links | Harvested by spam bots |
| Security | `npm audit`: 0 known vulnerabilities ✅ | — |
| UX | Theme is applied after React mounts, so light-mode users see a dark flash; `localStorage` calls aren't wrapped in try/catch | Visual flash; crash in some private browsers |
| UX | Form gives no in-page success or error state; it redirects to Formspree | Feels unfinished |
| Code | Duplicate résumé (`public/resume.pdf` and `src/assets/shivam-pisal-cv.pdf`), probably unused assets (`profile-photo.png`, `profile-photo-cutout.png`, `hero.png`, `vite.svg`, `CustomCursor.jsx`) | Bigger repo and build |
| Code | No ESLint, Prettier, tests or Lighthouse CI | Regressions go unnoticed |

---

## Phase 0 — Baseline (½ day)

Measure before changing anything, so every later phase can be compared.

1. Run Lighthouse (mobile and desktop) on the live site and record the scores.
2. Run https://securityheaders.com and https://observatory.mozilla.org on the live URL.
3. Check Google Search Console: indexed status, Core Web Vitals, search queries.

**Skills:** `/searchfit-seo:seo-audit`, `/searchfit-seo:technical-seo`, `/security-review`

**Done when:** you have a short "before" scorecard.

---

## Phase 1 — Foundation and performance (1–2 days)

Do this first: a redesign on a slow base still scores poorly.

1. **Images**
   - Convert all PNG photos and screenshots to AVIF/WebP at 2–3 sizes (for example with `vite-imagetools` or a one-off `sharp` script).
   - Use `<picture>` with `srcset` and `sizes`; `loading="lazy"` and `decoding="async"` on everything below the hero.
   - Preload the hero image with `fetchpriority="high"`. Target: hero under 150 KB, each project image under 120 KB.
   - Shrink `favicon.png` (189 KB) and `linkedin-thumbnail.png` (884 KB).
2. **Split the page**
   - Break `PortfolioPage.jsx` into `sections/Hero`, `Experience`, `About`, `Skills`, `Projects`, `Resume`, `Contact`.
   - Move the meta objects (`subskillMeta`, `projectTechMeta` and the rest) into `src/data/`.
   - Lazy-load the sections below the fold with `React.lazy` and `Suspense`.
3. **Fonts:** self-host Outfit with `@fontsource-variable/outfit` and drop the Google Fonts links.
4. **Bundle:** import Framer Motion through `LazyMotion` with `domAnimation` (~30 KB smaller). Check whether both `react-icons` and `lucide-react` are needed, and keep one.
5. **Clean-up:** delete unused assets and the duplicate résumé, and fix the theme flash with a small inline script in `<head>` that sets the `dark` class before paint.
6. **Tooling:** add ESLint (React hooks plugin) and Prettier.

**Skills:** `/searchfit-seo:technical-seo`, `/simplify`, `/code-review`

**Done when:** Lighthouse mobile Performance ≥ 90, LCP < 2.5 s, CLS < 0.1, JS < 250 KB.

---

## Phase 2 — Design system (1 day)

1. Turn the current colors (`vintage-*`, `metallic-gold`) into named Tailwind 4 `@theme` tokens for color, type scale, spacing, radius and shadow, with a matching dark set.
2. Pick one display font and one body font, and a fixed type scale.
3. Write the rules down in a `DESIGN.md` (the Impeccable documenter can produce it).

**Skills:** `/ui-ux-pro-max:design-system`, `/impeccable:impeccable`

**Done when:** no hard-coded hex colors are left in components; every color comes from a token.

---

## Phase 3 — UI redesign (3–5 days)

Section by section, with one clear art direction.

1. **Hero:** a strong headline (your role and value in under 10 words), two calls to action ("View projects", "Download résumé"), and a crisp photo or a subtle generated visual. Proof points such as years of experience, project count and companies.
2. **Projects (most important):**
   - Case-study cards: problem → what you built → stack → result.
   - A featured project at the top. Hover previews. Filters that animate when they change.
   - Optional: a detail page per project (`/projects/document-qa-assistant`). These help SEO; see Phase 5.
3. **Experience and education:** a clean timeline with company logos, dates and 2–3 impact bullets each.
4. **Skills:** group them as Backend / Frontend / Cloud / AI / Industrial instead of a long ticker; show depth, not just names.
5. **Contact:** an async submit with loading, success and error states, field validation messages, and copy-to-clipboard for the email address.
6. **Navigation:** sticky and compact, highlights the current section, with a smooth mobile menu.
7. **Mobile-first check** of every section at 375 px.

Optional: get polished starting pieces (hero, cards, navbar) from 21st.dev and restyle them to your tokens.

**Skills:** `/impeccable:impeccable` (main driver), `/frontend-design:frontend-design`, `/21st:21st-ui`, `/ui-ux-pro-max:ui-ux-pro-max`

**Done when:** the Impeccable finish reviewer reports no major fixes and the site looks right in both themes and on phone, tablet and desktop.

---

## Phase 4 — Motion and animation (1–2 days)

Motion should guide the eye, not decorate.

1. **Shared motion tokens:** 3 durations (0.15 s / 0.3 s / 0.6 s) and 2 easings, kept in one file next to the current `smoothEase`.
2. **Page load:** a staggered hero reveal (headline, then subtext, then CTAs, then photo), under 1 s in total.
3. **Scroll:** sections fade and rise once as they enter the viewport (keep `Reveal.jsx`, tune it). Add a light parallax on the hero background only.
4. **Micro-interactions:** buttons that lift slightly toward the cursor on hover, card tilt and shine on hover (desktop only), animated underlines in the navbar, and a smooth tab indicator. This one already uses `layoutId`.
5. **Project filter:** `AnimatePresence` with layout animation so cards reflow smoothly.
6. **Section transitions:** optionally use the View Transitions API for theme toggling (a circular reveal from the toggle button).
7. **Respect users:** everything collapses to a simple fade under `prefers-reduced-motion`; no animation on `pointer: coarse` that costs frames.
8. **Performance:** animate only `transform` and `opacity`; keep 60 fps on a mid-range Android phone.

**Skills:** `/impeccable:impeccable` (its motion reviewer), `/frontend-design:frontend-design`

**Done when:** the motion review passes, nothing animates on reduced-motion beyond fades, and there are no long frames in the Chrome Performance panel.

---

## Phase 5 — SEO and AI visibility (1–2 days)

1. **Prerender the HTML at build time** so crawlers get real content. This is the single biggest SEO win. Options: `vite-plugin-prerender`, or move to a static framework mode later.
2. **Meta clean-up:** remove `meta keywords`; keep one consistent name and title pattern; remove `shivampisal.in` unless that domain is live (or buy it and redirect it).
3. **Structured data:** tighten the `Person` schema (real photo, `sameAs` for GitHub, LinkedIn and LeetCode). Add `SoftwareSourceCode` with repo links for each project. Remove the raw email from JSON-LD.
4. **Project pages** (if built in Phase 3): one URL, title, description, OG image and schema per project, all added to `sitemap.xml`.
5. **Sitemap and robots:** generate the sitemap at build time with a real `lastmod`; allow AI crawlers in `robots.txt` (GPTBot, ClaudeBot, PerplexityBot) unless you'd rather not.
6. **Content:** a short "About" written for humans that also covers the searches you want to rank for ("Java Spring Boot developer Pune", "RAG developer"). Image `alt` text that describes the image.
7. **Add `llms.txt`:** a plain-text summary of you and your projects for AI assistants.
8. **Fix broken links** in projects, résumé and social profiles.
9. **Analytics:** Vercel Analytics and Speed Insights (privacy-friendly), and resubmit the sitemap in Search Console.

**Skills:** `/searchfit-seo:on-page-seo`, `/searchfit-seo:schema-markup`, `/searchfit-seo:technical-seo`, `/searchfit-seo:ai-visibility`, `/searchfit-seo:broken-links`, `/searchfit-seo:internal-linking` (if project pages are added)

**Done when:** Lighthouse SEO is 100, the Rich Results Test passes, and "View source" shows your real content.

---

## Phase 6 — Security hardening (½ day)

1. **Add `vercel.json` with headers:**
   - `Content-Security-Policy` allowing only self, Formspree, Vercel analytics and your font source
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`)
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
2. **Contact form:** add a Formspree `_gotcha` honeypot, turn on reCAPTCHA or Turnstile in the Formspree dashboard, and validate field length on the client.
3. **External links:** every `target="_blank"` gets `rel="noopener noreferrer"`. Check all 6 places.
4. **Email:** obfuscate it in the markup (build it in JS on click) to cut spam.
5. **Dependencies:** turn on Dependabot alerts in GitHub; run `npm audit` before each release.
6. **Secrets:** confirm no keys are in the repo or in `dist/`.

**Skills:** `/security-review`

**Done when:** securityheaders.com grade A or better, Mozilla Observatory B+ or better.

---

## Phase 7 — Accessibility (½ day, alongside Phase 3)

- A skip-to-content link and visible focus rings everywhere.
- Color contrast ≥ 4.5:1 in both themes, especially the gold text.
- Real `<label>`s on form fields (the floating labels must stay connected to their inputs).
- Keyboard navigation through the nav, filters, tabs and form.
- An `aria-current` marker for the active nav item.

**Skills:** `/ui-ux-pro-max:ui-ux-pro-max`

**Done when:** Lighthouse Accessibility ≥ 95 and the site works with keyboard only.

---

## Phase 8 — Quality and launch (½ day)

1. Run `/code-review` on the full diff and `/simplify` for clean-up.
2. Add Lighthouse CI as a GitHub Action, failing the build if Performance drops below 90.
3. Test on a real Android phone and iPhone, and in Chrome, Safari and Firefox.
4. Work through `/engineering:deploy-checklist`, deploy to a Vercel preview, compare against the Phase 0 scorecard, then ship.
5. Optional: `/product-video` for a 20-second teaser of the new site to post on LinkedIn.

**Done when:** every target below is met on the live site.

---

## Targets

| Metric | Goal |
|---|---|
| Lighthouse Performance (mobile) | ≥ 90 |
| Lighthouse Accessibility / Best Practices / SEO | ≥ 95 / 100 / 100 |
| LCP / CLS / INP | < 2.5 s / < 0.1 / < 200 ms |
| Total page weight on first load | < 1 MB |
| Security headers grade | A |

## Suggested order and rough time

| # | Phase | Time |
|---|---|---|
| 0 | Baseline | ½ day |
| 1 | Foundation and performance | 1–2 days |
| 2 | Design system | 1 day |
| 3 | UI redesign, with 7 Accessibility alongside | 3–5 days |
| 4 | Motion | 1–2 days |
| 5 | SEO and AI visibility | 1–2 days |
| 6 | Security | ½ day |
| 8 | Quality and launch | ½ day |

## Branch workflow

All upgrade work collects on the integration branch `website-upgrade`. The live site (production deploys from `main`) stays unchanged until the whole upgrade is done.

```text
main ──────────────────────────────────────────────●  final PR: website-upgrade → main
  └─ website-upgrade ──●────────●────────●─────────┘
                       ↑        ↑        ↑
          phase-1-performance  phase-2-…  phase-3-…   (one branch + PR per phase)
```

1. Start each phase from the latest integration branch: `git switch website-upgrade`, `git pull`, then `git switch -c phase-N-<name>`.
2. Open the phase PR with **base `website-upgrade`**, review its Vercel preview, and merge it.
3. When every phase is merged, open one PR from `website-upgrade` into `main`, test its preview end to end, then merge it to go live.
