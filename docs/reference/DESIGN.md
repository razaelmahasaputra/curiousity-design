# DESIGN.md - Razael Fox Portfolio

## Identity

- **Name**: Razael Fox Portfolio. A personal developer portfolio; content is real projects pinned from GitHub, not marketing.
- **Aesthetic**: **Curiosity Design** (ADR 0005), the Razael-Fox design language: a dark navy canvas with fox-facet geometry, whose fun lives in springy motion and Fox Spark moments rather than in busy color or copy. It supersedes the Material You / Liquid Glass framing and the Midnight Fox language name; low-dose glass survives only as a re-adopted rule for floating panels (see below).
- **Liveliness dials**: `ENERGY 2 / RHYTHM 2 / MOTION 2` (balanced energy, consistent rhythm, measured springy bounce at entrance, press, and success; no bounce on hover or passive scroll, no scroll-reveal choreography requirement).
- **Identity motif**: the brand mark's white geometric fox and its forehead star, on one solid navy canvas. Page, cards and surfaces share navy-black (`#030409`); text and borders are neutral white/grays; favicon blue is the only action accent (solid `#193d9a`, text step `#7393e8`), with GitHub language colors adopted on repo cards as secondary **data** color only. "Midnight Fox" now names only the historical palette (ADR 0001-0004); the navy canvas and blue accent are re-chosen under ADR 0005, not inherited. No light mode in the pilot.
- **Anti-slop**: `antislop.md` is a filter, not a style source. No slop: no surface gradients are adopted in the Curiosity Design pilot (the old blanket ban fell with ADR 0001-0004; it is simply not part of the new rules), no glow everywhere, no fake stats, no fabricated testimonials, no generic CTAs, no em dash, no bento-grid default, no sterile default. Every visual decision has a written one-line reason; nothing is added for decoration alone, except the bounded Fox Spark easter eggs defined below.

## Curiosity Design rules (ADR 0005; pilot implemented on branch `curiosity-design`, pending commit)

These rules replace the retired ADR 0001-0004 boundaries (mandatory monochrome, `bounce: 0`, anti-terminal policy, no second accent). They are the pilot specification for the website (Home/Projects, About, Contact, project modal); propagation to `Mux-NF`, `cosmos`, and subdomains comes only after the pilot proves them.

- **Canvas and accent**: one dark navy canvas, favicon blue as the only action/state accent, GitHub language colors as secondary data color on repo cards only. Language colors never become button or focus colors.
- **Geometry**: square corners everywhere (no rounded UI anywhere, owner decision superseding the initial pilot rule that small controls stay pill), with the fox-facet cut on the **top-right corner** of cards and primary buttons only. One cut direction everywhere; the diagonal edge is drawn explicitly (`.facet-edge`) so the silhouette reads on glass. The brand-mark asset keeps its own tile shape; it is not recolored or reshaped here.
- **Motion**: springy with measured bounce at entrance, press, and success; hover and passive scroll stay calm. Exits remain shorter than enters.
- **Fox Spark**: the four-point star from the brand mark is the signature element. It appears only at real success moments (live repo data loaded, contact message sent, project modal opened) and in bounded easter eggs (repeated logo clicks, the 404 page). Never ambient decoration; never on hover alone.
- **Glass**: low dose retained as a new rule: floating panels only (project modal, API status tooltip), solid `--surface` fallback on small screens, as in the dose cap below.
- **Data states**: skeleton while loading; a playful placeholder is allowed only for a genuinely empty state and must never resemble data (no invented numbers or metadata). Errors may be playful in tone but must state the failure explicitly and offer a retry action. Fabricated fallback data remains forbidden.
- **Reduced motion**: honored without exception. Under `prefers-reduced-motion: reduce`, the Fox Spark appears statically and all bounce is off; meaning is preserved, animation is not.
- **Copy voice**: literal and honest as before, with curiosity invitations only at key moments (for example, a hint that a project card can be opened). No playful copy in error-critical information beyond tone.
- **Easter eggs**: bounded and harmless: repeated clicks on the fox logo, and a hidden spark on the 404 page. They never block or distract from the primary task.

## Liquid Glass dose cap (antislop R-10)

Glassmorphism is an accent, not the character of the whole UI. `backdrop-filter` / blur on **at most 1-2 elements**; it is **forbidden** simultaneously on navbar + cards + modals + sidebar. Purpose: lift a floating panel (`.glass-panel`) above content while keeping text readable. Base surfaces use solid `--surface`. On small screens (`max-width: 768px`) `backdrop-filter` is disabled and `.glass-panel` falls back to `--surface`. `.liquid-bg-blob` is disabled; no decorative blobs/grid/glow. No glow except focus accent on at most 1-2 key elements (R-13). Shadows only as elevation, not on everything (R-12).

## Palette (actual tokens in `src/index.css`)

### Single theme (`:root` and `:root[data-theme="dark"]`, identical values, `color-scheme: dark`)

Both token blocks carry the same values (ADR 0002): there is one dark navy theme, no light mode, and no theme toggle. `data-theme="dark"` is pinned once in `App.tsx` for the Tailwind dark variant only. Under Curiosity Design (ADR 0005) the navy canvas and favicon-blue accent are re-chosen values, not inherited constraints; tokens below are unchanged until the pilot implementation lands.

| Token                                  | Value                                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `--bg`                                 | `#030409` (solid navy: page, cards and surfaces share it)                                  |
| `--grad-1` / `--grad-2`                | `#030409` / `#030409` (equal stops: body background is solid)                              |
| `--surface`                            | `#030409` (same navy as `--bg`; separation comes from `--border`)                          |
| `--surface-muted`                      | `#0b0d12` (inputs, hover washes, skeleton fills)                                           |
| `--text-primary`                       | `#ffffff`                                                                                  |
| `--text-secondary`                     | `#b6bcc8`                                                                                  |
| `--text-muted`                         | `#858b99`                                                                                  |
| `--border`                             | `#4d566b` (neutral edge on navy, 2.79:1 vs `--bg`)                                         |
| `--accent`                             | `#7393e8` (favicon-blue hue lightened for text on navy: text, icons, active states, focus) |
| `--accent-solid`                       | `#193d9a` (favicon blue sampled from the tile bottom: button/badge background)             |
| `--accent-fg`                          | `#ffffff`                                                                                  |
| `--focus`                              | `#8fb0ff`                                                                                  |
| `--glass-bg`                           | `rgba(6, 10, 24, 0.55)`                                                                    |
| `--glass-border`                       | `color-mix(in srgb, var(--text-primary) 12%, transparent)`                                 |
| `--glass-blur`                         | `blur(12px) saturate(120%)`                                                                |
| `--glass-shadow`                       | `0 4px 16px 0 rgba(0, 0, 0, 0.35)`                                                         |
| `--bg-start` / `--bg-mid` / `--bg-end` | backward-compat aliases of the gradient stops                                              |

### Themes (R-21 / R-34)

- **Single dark theme.** There is no light mode and no theme toggle (ADR 0002); the shipped theme is dark navy in both token blocks. `data-theme="dark"` is pinned on `<html>` once at boot for the Tailwind dark variant.
- Tailwind dark variant is wired via `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` in `src/index.css`, keyed to `data-theme="dark"`, not `prefers-color-scheme`.
- **Contrast status (2026-12-13, ADR 0004 tokens)**: single-theme monochrome Midnight Fox tokens in `src/index.css` (ADR 0004). All solid-token text pairs measured >= 4.5:1 (worst: `--text-muted` on `--surface-muted` 5.69:1; `--text-primary` on `--bg` 20.48:1; `--accent` on `--bg` 6.89:1; `--accent-fg` on `--accent-solid` 9.65:1; accent text on the 15% accent-solid tint composited over `--surface` 6.51:1). This is numeric token measurement (WCAG 2.x formula on token values), **not** rendered-pixel or browser measurement and not a full-site WCAG AA claim.
  - **History**: the blue-tinted neutrals of ADR 0002, the variant C two-mode tokens (ADR 0001) and the snow-fox palette before them are superseded; their measurements live in git history.
  - **Unmeasured without a browser**: `:focus-visible` vs `outline-none` ordering, `focus:ring-[var(--focus)]/20` 20%-alpha ring contrast (antislop R-32 visible-focus; not pure R-25), `.glass-panel` over arbitrary content, `ProjectDetailsModal` backdrop + glass chain, exact pixel output, 9-10px small-text rendering; `disabled:opacity-50` exempt per WCAG 1.4.3. `--border` on `--bg` is 2.79:1 (below the 3:1 non-text guideline against the page, higher against `--surface-muted` adjacency; accepted monochrome tradeoff, inputs additionally identified by fill, label and placeholder, noted not counted).

## Typography

- **System stack for all text**: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; `Roboto` in the stack is a platform fallback name, not a shipped asset. `-webkit-font-smoothing: antialiased`. Reason: zero network cost, instant render, platform-native readability; the smooth bold grotesque is also the wordmark face already used in `og-image.png`, so landing page and social preview share one voice.
- **Silkscreen pilot reverted (font-brand audit, 2026-12-26, F1/F3)**: pixel type was tried for `h1`/`h2` and the header wordmark, then removed before commit because pixel staircases speak a retro-arcade language while the brand mark and OG wordmark speak clean geometric precision. No `@font-face` is registered and no font file is loaded; `Silkscreen-Regular.ttf`, `Silkscreen-Bold.ttf`, and `Jersey15-Regular.ttf` remain in `public/` as unused assets. Do not re-apply a pixel face to words without a new decision; the `>` prompt glyph and cursor motif stay, set in the inherited grotesque.
- Monospace only where code demands it; no large-monospace "terminal aesthetic" (R-06).
- **Sizes by role** (no separate scale tokens, Tailwind steps): prose inherits 16px; dense card descriptions and UI labels use 14px (`text-sm`); captions/labels floor at 12px (`text-xs`), never the former 9-10px widget sizes; form fields are 16px on mobile (`text-base sm:text-sm`) so iOS does not zoom on focus. Changing numeric values (star counts, API latency) use `tabular-nums`.

## Geometry & spacing

- **Square facet geometry (ADR 0005, full-UI square decision)**: no rounded corners anywhere in the UI (radius `0` on cards, panels, buttons, inputs, chips, nav, avatars, skeletons, and custom CSS radii). Cards and primary buttons additionally carry the fox-facet cut on the top-right corner with an explicit diagonal edge line. One cut direction, used only where defined. On `website/preview` the shipped geometry is still the former goal (cards `12px`, pill interactive elements); the `curiosity-design` branch carries the square facet pilot.
- Spacing consistent across breakpoints; no horizontal overflow; text never escapes container; min tap target 44px; mobile perfect, not an afterthought (R-03).

## Motion (MOTION 2 under Curiosity Design) & reduced motion

- Hover / active / disabled states, plus Curiosity Design bounce: springy entrance, press, and success moments carry a measured overshoot; hover and passive scroll stay calm. No scroll-reveal, parallax, pin, or choreography. The former MOTION 1 rule (`bounce: 0`, hover only) is retired by ADR 0005; `website/preview` still ships `bounce: 0`, while the `curiosity-design` branch carries the measured-bounce pilot. Non-essential motion stops under `prefers-reduced-motion: reduce`; the Fox Spark appears statically there (see Curiosity Design rules).
- `@media (prefers-reduced-motion: reduce)` zeroes animation/transition duration, kills scroll-behavior, stops `.terminal-cursor` blink; a `reduced-motion` honoring build. Anything moving longer than 5s needs a pause control (R-39).
- Theme has no motion of its own; `liquid-bg-blob` static-disabled.

## Accessibility (hard gates)

- **R-02**: no em dash (U+2014) in any text. Use comma, period, colon, or parentheses. (Applies to text written here too.)
- **R-03**: mobile-first; no overflow, no clipped/colliding cards, comfortable navbar, 44px min tap target.
- **R-25**: minimum WCAG AA contrast, 4.5:1 normal / 3:1 large text, across everything under text; no light-grey-on-grey; no dark text on `--surface-muted` washes that drop it under 4.5:1 (measure the composited pair). Contrast measured numerically for token pairs (see "Contrast status"); do not claim measured site-wide AA or rendered-pixel verification.
- **R-32**: all interactive elements keyboard-reachable in logical order, Enter/Space operable, modals/dialogs close with Escape; visible `:focus-visible` outline (`2px solid var(--focus)`, offset 2px); never `outline: none` without replacement.
- **R-39**: actions are `<button>`, navigation `<a href>` to real destinations; no clickable divs; `cursor: pointer` on every enabled control (`not-allowed` when disabled); accessible name for every control (icon-only `aria-label`, `aria-hidden="true"` on icons); `alt` on every image (`alt=""` when decorative); visible `<label>` per field; distinct hover/active/disabled, never color alone; no ARIA contradicting native role; whole document has `lang`, unique `<title>`, `header`/`nav`/`main`/`footer` landmarks, one `h1`, no skipped levels; no `user-scalable=no`/`maximum-scale=1`; reduced-motion honored.
- **R-40**: every `img`/`video`/`iframe` has `width`+`height` or `aspect-ratio`; late content reserves space; no render-blocking third-party scripts in `<head>`; no unmeasured performance numbers.
- Also (not claiming PASS): R-26 no dead controls; R-27 empty/loading/error states; R-24 no dead nav. **No click-through verification is claimed.** `npm run build` is run; runtime click-through was not performed in this slice.

## Data sources

- **Repo source**: GitHub org **`Razael-Fox`** (pinned). `src/services/repoService.ts` (`GITHUB_ORG`, default `"Razael-Fox"`, `PINNED_REPOS_QUERY` fetches org pinned repos). Repo cards show only real fetched metadata; no fabricated stats, no fallback fake repo list (R-17/R-38). Curiosity Design (ADR 0005) adds tone rules only: a playful placeholder may mark a genuinely empty list, and errors may be playful in tone while stating the failure explicitly with a retry action; neither may ever resemble or invent data. **Addition 2026-12-05**: About page adds a separate personal-pinned list below `Owner of {org}`: `fetchUserPinnedRepos("razaelmahasaputra")` via `/api/github?userPinned=` GraphQL `User.pinnedItems`, same `repoService`, server-side `GITHUB_TOKEN`, same `RepoData`, no fabricated data, empty/loading/error states. Homepage pinned-org source unchanged; personal pinned renders a genuinely-empty state (per the Curiosity Design data rules above) when nothing is pinned. **Repo card restyle 2026-12-05**: `ProjectCard` `rounded-xl` 12px, structured header (title + star), meta (owner + language badge), clamped body, optional `onOpenDetails` footer; removed `text-yellow-500` second accent; title links to real repo when no `onOpenDetails`. **Language icons (2026-12-05, supersedes devicon font)**: real SVG via `@iconify/react` `<Icon icon="devicon:..." width={14} height={14} aria-hidden="true" />` in `ProjectCard.tsx` (solid icons, no transparent-hole/CSS-fill issue, no chip). Mapped languages only; unmapped render no icon, text badge remains. Decorative; brand SVG colors are not theme contrast, not measured. `devicon` package + `devicon.min.css` import removed. Caveat: `@iconify/react` fetches icon data from the Iconify API at runtime by default; build passing does not prove runtime resolution (graceful: text label still shows). History: devicon font classes (`-plain`/`-original`) reverted earlier 2026-12-05 because `-original` font classes are not shipped for JS etc. (icons disappeared); CSS cannot fill font-glyph holes.
- **GitHub proxy**: all GitHub API calls go through the serverless **`/api/github`** route; the frontend never calls GitHub API directly with credentials. **`GITHUB_TOKEN`** is server-side only (`process.env.GITHUB_TOKEN` in `api/github.ts`); never committed, never exposed to frontend.
- **Non-repo content**: `ContentData` (`src/types/content.ts`: `global`, `homePage`, `footer`; `HomeComponent`, `HeroConfig`, `FeatureConfig`, `SocialConfig`, etc.) loaded from **`public/data.json`**. `ContentData` covers non-repo content only; it is not a repo list and not a dashboard mirror.
- **No dashboard.** No Next.js Dashboard integration. **No webviews** (no iframe-embedded apps, no `/dashboard`, `/vant`, `/mux-nf`, `/spmmc`, `/skin-pack-maker`, no Vercel webview rewrites, no `BACK_TO_PORTFOLIO`, no `dashEdit`).

## Repo-fixed brand assets (not to recolor here, R-23)

- `public/razael-fox.svg` and `public/razael-fox-hard-simple.svg` (both referenced old orange `#FE6E1E` / dark blue `#202D3C` era assets) were removed with the favicon package update; do not reintroduce them.
- Favicon is now the generated package in `public/`: `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, wired in `index.html` together with `site.webmanifest`. The brand mark tile (navy-to-blue gradient, white fox lines) was the palette source for Midnight Fox (ADR 0001) and is re-chosen under Curiosity Design (ADR 0005) as the source of the navy canvas, the favicon-blue accent, the facet geometry, and the Fox Spark.
- `public/og-image.png` (1200x630) carries the same brand mark on the solid navy background with light-blue wordmark/subtitle/domain text.
- Recoloring any of these assets needs your explicit confirmation plus a contrast check. **Do not claim WCAG AA measured.**
- **Anti-slop R-23**: no new assets (logo, avatar, image) created without explicit instruction; no asset generated as final.

## Anti-slop baseline

Pass purpose test per technique; one focal point per screen; hierarchical contrast; whitespace as structure; one accent; identity motif; real content or honest placeholder; no slop clusters; build verified with `npm run build`. Contrast numerically measured for token pairs (see Themes "Contrast status"); not claimed: rendered WCAG AA, click-through, screenshot regression, Lighthouse/Web Vitals numbers.

## Update 2026-12-07 (verified from code; not browser-verified)

- **Motion library**: `framer-motion` replaced by `motion` (Motion for React, imported from `motion/react`). `App.tsx` wraps the app in `LazyMotion features={domAnimation}` and uses `m` components; no `layout`/`layoutId`/drag animation remains, so `domMax` is not loaded.
- **Motion language**: page and theme-icon transitions use springs `{ type: "spring", bounce: 0 }`; project cards enter with a spring and exit in `150ms ease-out`; exits are shorter and smaller than enters. `bounce: 0` is the shipped behavior at time of writing; ADR 0005 retires it in favor of measured bounce at entrance/press/success when the Curiosity Design pilot is implemented (no choreography either way).
- **Press feedback**: `:active` on enabled buttons/links sets `scale: 0.97` (GPU-only, no layout) and removes the default tap highlight.
- **Dialog**: `ProjectDetailsModal` materializes with `blur(4px)` + `scale(0.98)` + opacity over `200ms`, backdrop fades in, and `html:has(dialog[open]) { overflow: hidden }` plus `scrollbar-gutter: stable` prevents the page behind from scrolling or shifting.
- **Boot skeleton**: `index.html` shows an inline-styled skeleton inside `#root` until React mounts; the semantic text fallback moved to `<noscript>` for crawlers/no-JS.
- **Preference signals**: `prefers-reduced-transparency: reduce` disables blur and solidifies glass, `prefers-contrast: more` strengthens borders and secondary text, `prefers-reduced-motion` remains honored.
- **Social links**: Instagram `razaelmsaputra`, TikTok `@razaelmahasaputra` (also in JSON-LD `sameAs`).
- **`public/data.json`**: trimmed to fields the UI actually reads (`serverIP`, hero `badge`/`ctaButtonText`, features `title*`/`items`, social `title`, footer `sections` removed).
