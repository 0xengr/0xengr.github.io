# Design System — "Terminal Mono"

PlanetScale-inspired visual identity: system monospace, flat bordered surfaces,
orange accent, custom Shiki colors, hand-built SVG animations. Preserve this
unless the user explicitly asks to redesign.

## Typography

- Use only the system monospace stack via `--font-mono-stack` in
  `src/styles/global.css`:
  `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`.
  Do not add webfonts, Google Fonts, or `@fontsource`.
- `h1` / page / article titles: bold, **3px** orange left border, tight tracking.
- `h2`: bold with subtle gray underline (`text-underline-offset: 4–5px`).
- Body line-height ~1.65–1.8; article prose max-width ~`70ch`.

## Color tokens

Defined in `src/styles/global.css` (`:root`, `html.dark`, and `@theme inline`).

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#fafafa` | `#111111` |
| `--panel` | `#f1f1f1` | `#1a1a1a` |
| `--code-bg` | `#ebebeb` | `#1a1a1a` |
| `--ink` | `#111111` | `#fafafa` |
| `--text` | `#2b2b2b` | `#e1e1e1` |
| `--muted` | `#616161` | `#c1c1c1` |
| `--subtle` | `#818181` | `#818181` |
| `--line` | `#e1e1e1` | `#2b2b2b` |
| `--line-strong` | `#c1c1c1` | `#414141` |
| `--orange` | `#f35815` | `#f35815` |
| `--orange-soft` | `#ffe8d8` | `#3c1403` |
| `--blue` | `#0b6ec5` | `#73c7f9` |
| `--green` | `#13862e` | `#75db8c` |
| `--purple` | `#5e49af` | `#b7a5fb` |
| `--yellow` | `#a78103` | `#f2b600` |
| `--red` | `#d92038` | `#ff7082` |

- Use CSS variables everywhere (`var(--bg)`, `var(--orange)`, …); don't hardcode
  hex values in components or SVG.
- If tokens change, keep `:root`, `html.dark`, `@theme inline`, the table in
  `spec.md`, and this table in sync.
- **Dark mode mechanism:** `html.dark` is the live **Theme** state.
  `src/lib/theme.ts` owns the contract: storage key `theme`, exact values
  `dark` / `light`, system fallback via `prefers-color-scheme`, and toggle
  labels. `buildThemeBootScript()` generates the no-flash inline boot injected
  by `BaseLayout.astro`; `createThemeControl()` owns runtime class, persistence,
  and toggle affordance state for `ThemeToggle.astro`.
- Only exact stored values count. Missing, invalid, or unreadable storage falls
  back to the system color scheme; the system preference is read at load only,
  with no live change listener. A storage write failure must not block applying
  the theme.

## Theme switch animation

Implemented in `src/components/ThemeToggle.astro` + `src/styles/global.css`.
`ThemeToggle.astro` is an adapter over `createThemeControl()`; keep transition
choreography out of `src/lib/theme.ts`.

- Uses the View Transitions API for a circular `clip-path` reveal expanding from
  the toggle button (560ms, `cubic-bezier(0.22, 1, 0.36, 1)`).
- Keep the `::view-transition-old/new(root)` rules, `html.theme-vt` (suppresses
  per-element CSS transitions while snapshots are captured), the
  `html.theme-transition` fallback for browsers without View Transitions, and
  the rotating sun/moon icon cross-fade.
- Do not revert to an instant class toggle. `prefers-reduced-motion: reduce`
  must switch instantly with no transition classes/animation.

## Theme-aware avatar

The source illustration in `public/` is a transparent PNG with a white face and
black line-art.

- **Dark mode:** white face on a `#111111` tile — `--avatar-bg: #111111`,
  `--avatar-blend: normal`.
- **Light mode:** `#f1f1f1` tile + `mix-blend-mode: multiply`, so the white face
  blends into the tile and the portrait reads as black ink line-art —
  `--avatar-bg: #f1f1f1`, `--avatar-blend: multiply`.
- Keep `isolation: isolate` on `.avatar-tile` so the blend stays scoped.
- Do not replace the avatar with the GitHub avatar, a stock image, or remove the
  light-mode treatment.

## Ask AI actions

- Rendered by `src/components/AskAi.astro` at the top of the article body column
  (before the TOC and prose); styles are `.ask-ai*` inside `@layer components`
  in `src/styles/global.css`.
- Flat 1px bordered text buttons matching the site's terminal aesthetic — no
  vendor logos, new icons, third-party scripts, or trackers.
- Web providers open in a new tab with `rel="noopener noreferrer"`; Gemini uses
  the best-effort `?q=` prefill link and copies the prompt on click as a
  fallback because Google does not document URL prefill; Copy Markdown/Copy
  prompt use the clipboard with a polite status message.
- Draft preview hides external AI deep links and keeps Copy Markdown + the
  Markdown link. Keep this behavior so unpublished URLs are never sent out.
- Wrap buttons cleanly on mobile; keep hover/focus states consistent with `.btn`
  and verify both themes.

## Shape & components

- Square corners (0–2px max), 1px borders, dashed dividers.
- **No drop shadows, gradients, glassmorphism, or large rounded cards.** (The
  mobile nav popover uses only its 1px border; keep it that way.)
- Buttons: `.btn` (outline) and `.btn-primary` (orange).
- Tags: `.tag` renders `[Go]`-style bracketed labels, not pill badges.
- Links: blue underline; hover orange (navigation/footer links use muted/ink
  tones with orange hover as implemented).
- Cards: flat bordered; hover switches border to orange and background to panel.
- Signatures: orange `|` nav separators, blinking orange cursor after `0xengr`
  (disabled for reduced motion), numbered section indices `01`, `02`, `03`.

## CSS architecture

- All global CSS lives in `src/styles/global.css`.
- Base element rules are inside `@layer base`; component/prose rules are inside
  `@layer components` so Tailwind utilities can override them.
- **Add new component rules inside the existing `@layer components { … }` block.**
  Never append unlayered CSS — it outranks Tailwind utility classes (e.g.
  `mt-*`) and breaks spacing precedence.
- Tailwind v4 is loaded via `@tailwindcss/vite` and `@import "tailwindcss";` in
  `global.css`. Don't add a separate Tailwind config/PostCSS pipeline.

## Syntax highlighting (Shiki)

- Astro's built-in Shiki with custom themes:
  `src/themes/planetscale-light.json` and `planetscale-dark.json`, wired in
  `astro.config.mjs` under `markdown.shikiConfig.themes`.
- Do not switch to Prism, highlight.js, or a stock Shiki theme.
- Token palette: keywords `#f35815`; strings `#13862e` / `#75db8c`; functions &
  types `#5e49af` / `#b7a5fb`; variables/packages `#a78103` / `#f2b600`; builtins
  `#0b6ec5` / `#73c7f9`; numbers `#d92038` / `#ff7082`; punctuation `#616161` /
  `#c1c1c1`; comments muted italic.
- Update both JSON files together; dark overrides live in `global.css` under
  `.prose pre.astro-code` (including font-style/weight variables from Shiki).
- Inline code uses `--panel` background + thin border.

## Motion rules

- **No animation libraries** (GSAP, Framer Motion, Lottie, Rive, Three.js) and no
  client UI frameworks (React/Vue/Svelte) unless the user explicitly asks.
- Animations are vanilla JS + inline SVG + `requestAnimationFrame` with
  hand-written easing (see `src/components/TcpHandshakeDemo.astro` and
  `docs/diagrams.md`).
- Pause off-screen (`IntersectionObserver`) and on hidden tabs; disable/replace
  with complete static states under `prefers-reduced-motion: reduce`.
- No external runtime requests: system fonts, local assets, inline SVGs, no
  remote scripts/analytics/trackers.
