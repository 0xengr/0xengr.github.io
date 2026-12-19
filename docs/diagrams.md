# Interactive Diagrams & Explainers

Canonical template: `src/components/TcpHandshakeDemo.astro` (styles under the
`.tcp-demo` block in `src/styles/global.css`). New concept diagrams should look
and behave like part of the same family.

## Visual & markup rules

- **Inline SVG** inside an Astro component. No GIFs, videos, iframes, canvas, or
  external libraries; styles stay in `global.css` inside `@layer components`.
- **Theme-aware via CSS variables only:** `var(--ink)`, `var(--text)`,
  `var(--muted)`, `var(--subtle)`, `var(--bg)`, `var(--panel)`, `var(--line)`,
  `var(--line-strong)`, `var(--orange)`, `var(--blue)`, `var(--green)`. Never
  hardcode colors, so light/dark switching works automatically.
- Wrapper pattern:
  - `<figure class="…-demo">` with `.demo-head` (orange `interactive` kicker +
    one-line status), `.demo-canvas` with SVG, `<ol class="…-steps">` legend,
    and `<figcaption>` explaining the concept on its own.
  - Use a short title/status, a 5-step legend where applicable, and a caption
    that makes sense even without watching the animation.

## Responsive layout (required)

- Ship **two SVG layouts sharing one animation loop**:
  - **Mobile viewBox ≈ `320×460`** (narrow, larger relative type, shorter
    labels).
  - **Desktop viewBox ≈ `760×440`** with full labels.
- CSS swaps them at `720px` (`display: none/block`); no horizontal scrolling, no
  `min-width` forcing overflow.
- Both layouts duplicate the animation `data-*` hooks; JS queries all matching
  nodes and uses the **step index from `data-msg`**, not DOM order.
- On the mobile viewBox keep labels inside the viewBox, not clipped; shorten
  sublabels rather than shrinking type below readable size.
- Verify `scrollWidth - clientWidth === 0` and readable type at **320px, 390px,
  768px, 1280px**, in both themes (see `docs/qa-checklist.md`).

## Animation runtime

- Vanilla TS + `requestAnimationFrame` with hand-written easing (smoothstep /
  ease-in-out cubic); no animation libraries or CSS-keyframe timelines for
  staged explanations.
- Pause when off-screen via `IntersectionObserver` on the component root; pause
  on `document.visibilitychange`.
- Respect `matchMedia("(prefers-reduced-motion: reduce)")`:
  - Default HTML / no-JS / reduced-motion state must be a **complete static
    diagram** — all messages, labels, and final states visible, dots hidden.
  - JS hides/stages pending steps only when animating; on reduced-motion it
    renders the static final state and cancels RAF.
- Keep per-element structure consistent with the reference:
  - `.msg.msg-orange|msg-blue|msg-green` groups containing `.msg-line`,
    `.msg-head`, `.msg-dot`, `.msg-label`, `.msg-sub`.
  - State `<tspan data-client-state>` / `data-server-state` updated per stage.
  - Animate dots by updating `cx` between each own line's `x1`/`x2`; dim
    completed steps (~0.55 opacity), show active at 1, hide pending.
- Update step legend classes (`is-active`, `is-done`) alongside SVG state.

## Accessibility

- SVG: `role="img"` + unique `<title>` and `<desc>` ids **per layout** (both
  SVGs are in the DOM, so desktop and mobile ids must differ; e.g.
  `…-title-desktop`, `…-title-mobile`).
- Step legend is real `<ol>/<li>` text; do not rely on color alone to convey
  state. Decorative pieces get `aria-hidden="true"`.
- No autoplay-only information: the caption must explain the concept, and the
  static state must be complete.

## Clean Markdown / agent fallback

Every diagram must be understandable in the generated `/blogs/<slug>.md` export:

- Keep a unique `<title>`, `<desc>`, and a self-contained `<figcaption>` that
  explains the concept without watching the animation.
- When adding a reusable explainer, add a concise description to
  `COMPONENT_DESCRIPTIONS` in `src/lib/articles.ts` so Markdown export replaces
  the JSX tag with readable text plus a link to the online article.
- `<Note>` callouts and fenced code blocks are converted automatically.
- Verify a preview build renders readable Markdown with no raw JSX tags.

## Using & documenting

- In MDX: `import MyDemo from '../../components/MyDemo.astro';` then
  `<MyDemo />`.
- Update `spec.md` §3.5 (Motion) and §8 (Featured blog) when adding a reusable
  explainer.
- Reuse existing CSS variable names and the `.demo-head` / `.demo-canvas` /
  `.demo-caption` pattern rather than inventing a new card style.
