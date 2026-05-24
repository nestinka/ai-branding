# Implementation Plan — Nestinka Rebello Personal Brand Site

**Goal:** A from-scratch, editorial one-pager positioning Nestinka as a fintech *thinker* (trust infrastructure for global money movement), balancing institutional credibility with her human Goa-origin story. Emphasis: voice, content pillars, story.

**Stack:** Single `index.html`, inline styles, Tailwind via CDN with custom config, Satoshi + Inter via CDN fonts. Mobile-first. No build step.

---

## 0. Pre-build setup
1. Back up current page → copy `index.html` to `index-v1-backup.html` (preserve prior work; nothing destroyed).
2. Invoke **frontend-design skill** (mandatory per CLAUDE.md).
3. Confirm/start dev server: `node serve.mjs` (background) → `http://localhost:3000`.
4. Pre-fetch the portrait `https://nestinka.in/assets/img/hero-img-1.png` into `brand_assets/` so the build doesn't depend on a live remote (fallback to `placehold.co` only if unreachable).

---

## 1. Design tokens

**Color (Tailwind `extend.colors`)**
```
graphite:  900 #0F1114 · 800 #16181C · 700 #1E2127 · 600 #2A2E36 · 500 #3A3F49
offwhite:  DEFAULT #F7F6F2 · 200 #EFEDE6
electric:  DEFAULT #2B5BFF · soft #5B7FFF
emerald2:  #2F9E7E
```
Rule: zero default Tailwind palette usage; electric = accent only (links, signals, focus), emerald = compliance/positive signals.

**Type scale (clamp, fluid)**
| Token | Size | Font / weight | Tracking / LH |
|---|---|---|---|
| Display XL (hero) | `clamp(2.75rem, 6vw, 5.25rem)` | Satoshi 900 | `-0.04em` / `1.02` |
| H2 section | `clamp(2rem, 4vw, 3.25rem)` | Satoshi 700 | `-0.03em` / `1.08` |
| H3 card | `1.375rem` | Satoshi 700 | `-0.02em` / `1.2` |
| Lead/body-lg | `1.125rem` | Inter 400 | `1.7` |
| Body | `1rem` | Inter 400 | `1.7` |
| Eyebrow/label | `0.8125rem` | Inter 600 | `0.16em` uppercase |

**Spacing:** 8px base. Section rhythm `py-24 md:py-32`. Container `max-w-6xl` (72rem), gutter `px-6 md:px-8`. Consistent tokens only — no random steps.

**Radii:** cards `rounded-2xl`, pills/nav `rounded-full`, chips `rounded-md`.

**Shadows:** `float` (light, blue-tinted), `floatDark`, `inset1`. No flat `shadow-md`.

**Motion:** easing `cubic-bezier(0.16,1,0.3,1)`; durations 400–700ms; animate only `transform`/`opacity`; full `prefers-reduced-motion` off-switch.

---

## 2. Global / reusable elements
- `.grain` — SVG fractal-noise overlay (depth).
- `.field-dark` — layered radial-gradient hero/dark bands.
- `.portrait` + `.portrait-wrap` — duotone monochrome treatment + gradient overlay + inset hairline.
- `.flow` — animated dashed transaction-flow path (signature motif).
- `.reveal` — IntersectionObserver scroll-in (translateY 18px + fade).
- `.link-underline` — animated underline on links.
- `.compliance-grid` — faint SVG line-grid + plotted "monitoring" points as recurring quiet texture in dark bands.
- **Interactive states:** every clickable element gets `hover`, `focus-visible` (electric ring), `active`.

---

## 3. Section-by-section spec

Band pattern: **dark → light → dark → light → dark → light → dark**

### 3.1 Nav (floating glass pill, dark)
- Wordmark "Nestinka Rebello" + initials mark. Anchors: **Ideas · Story · Work · Connect**. CTA: "Connect" (electric).
- Sticky, blur backdrop, hairline border. Mobile: wordmark + anchor links stacked.

### 3.2 Hero (dark, `field-dark` + grain + compliance-grid)
- **Eyebrow:** `FINTECH OPERATOR · GOA → GLOBAL`
- **Display headline (thesis):** "Money should move as fast as trust allows."
- **Sub (lead):** *"Seventeen years building cross-border payment infrastructure — where compliance, technology, and execution converge."*
- **Portrait:** right column, duotone treatment + floating glass "Transaction settled · ~2s" card with pulse-dot and animated flow line.
- Two CTAs: "Read my point of view" (scrolls to POV section), ghost "Connect".

### 3.3 Point of view (light) — thought-leadership anchor
- Eyebrow `POINT OF VIEW`. Large editorial statement (2–3 sentences) on trust infrastructure, compliance, and global money movement. Operator voice. Thin divider.

### 3.4 What I think about — content pillars (light) — core feature
5 cards (1→2→3 col responsive):
1. **Cross-Border Payments** — infrastructure, scaling, operations
2. **Compliance & Monitoring** — AML, transaction monitoring, regulatory trust
3. **Fintech Execution** — building systems, operational leadership
4. **AI + Financial Operations** — AI-assisted compliance, automation
5. **Leadership & Industry** — GCCI, education, ecosystem building

Each card: number, title, 1-line take, optional "Read →" link slot. Minimal cards, hairline border, hover lift + electric edge.

### 3.5 The human story (dark) — "human clarity" half
Two-column editorial: Goa → Logo 1995 → rappelling anecdote → fintech → scuba/skydiving as composure-under-pressure. Pull-quote: *"Every adventure teaches me something I can use at work — plan ahead, don't panic when things go wrong."*

### 3.6 Track record (light) — lightweight proof
Stat band: `17+ yrs in tech` · `~2 sec settle (Orion)` · `1995 first code` · `Goa → European markets`. **No team-count stat.** Role timeline: Sr Developer (2016) → Dev Manager → Director & CTO → Director & COO. Not "co-founder." One line on Orion vs 15–30 min industry. "Top 10 Goa startup" recognition.

### 3.7 Beyond the work (dark) — values & leadership
Cards: Safe Us Initiative, Education access in rural Goa, GCCI / tech ecosystem. Quote: *"If you have something, why not help others benefit from it too?"*

### 3.8 Connect (dark, `field-dark`) — close
Bold closing line, email CTA (`nestinka.rebello@gmail.com`), secondary links: LinkedIn, nestinka.in. Footer © 2026.

---

## 4. Responsive strategy
- Breakpoints: base (mobile) → `md` (768) → `lg` (1024).
- Hero: portrait stacks below copy on mobile.
- Pillar grid: 1→2→3 col. Stat band: 2→4 col.
- Tap targets ≥ 44px. Test at 375 / 768 / 1280.

## 5. Accessibility
- Semantic landmarks, one `h1` (hero), logical heading order. WCAG AA contrast. `focus-visible` rings. `alt` on portrait. `prefers-reduced-motion` honored. `aria-label` on icon links.

## 6. Performance
- Preconnect/preload fonts; `font-display: swap`. Local portrait. Defer IntersectionObserver script. Inline critical SVG.

## 7. QA — screenshot compare loop (per CLAUDE.md)
1. `node screenshot.mjs http://localhost:3000` → Read PNG → grade each section vs Stripe/Linear/Ramp.
2. Log specific deltas. Fix → re-screenshot. Minimum 2 rounds.
3. Spot-check mobile width screenshot.

---

## 8. Build sequence
1. Backup v1 → invoke skill → start server.
2. Scaffold `<head>`, Tailwind config, fonts, base CSS utilities.
3. Build sections top-down (Nav → Hero → POV → Pillars → Story → Track Record → Beyond → Connect).
4. Wire motifs (flow line, compliance-grid, pulse) + scroll-reveal JS.
5. Responsive pass.
6. Screenshot loop ×2+.
7. A11y + perf final check.

---

## Open item
**§3.4 pillar link slots** — Defaulting to "areas of focus" (no links). Provide article/talk URLs to wire up later.
