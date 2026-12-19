# Definition of Done / QA Checklist

Run before saying any task is complete.

## Automated

- [ ] `pnpm check` → **0 errors / 0 warnings**
- [ ] `pnpm test` → all theme tests pass
- [ ] `pnpm build` → succeeds; expected routes exist: `/`, `/projects/`,
      `/blogs/`, `/about/`, post routes, `/rss.xml`, sitemap, `404.html`
- [ ] No new warnings/errors in browser console on touched pages

## Visual & responsive

- [ ] Checked in **light and dark** mode: theme toggle works, persists in
      `localStorage`, circular reveal animation runs, avatar tile renders
      correctly in both modes
- [ ] Checked at **320px, 390px, ~768px, 1280px+**; no horizontal overflow
      (`scrollWidth - clientWidth === 0`)
- [ ] `prefers-reduced-motion: reduce`: theme switch is instant; diagrams render
      complete static state without animation

## If you added/changed a diagram

- [ ] Mobile and desktop SVG layouts both present; only the right one displays at
      the 720px breakpoint
- [ ] All steps animate, completed steps dim, states update, loop restarts
- [ ] Labels readable and unclipped on mobile; no horizontal scroll
- [ ] Pauses off-screen and on hidden tab; no console errors

## If you added/changed an article

- [ ] Drafts live in `drafts/<slug>/` with `brief.md`, `sources.md`, and
      `article.mdx`; frontmatter sets `draft: true`; slug is kebab-case; no body
      `# H1`
- [ ] `pnpm test`, `pnpm check`, and `pnpm build:drafts` pass; preview checked at
      `/blogs/<slug>/`, `/blogs/<slug>.md`, `/llms.txt`, `/llms-full.txt`
- [ ] Clean Markdown has readable Note callouts, removed imports/JSX, readable
      diagram fallbacks, and untouched fenced code blocks
- [ ] Article head has `rel="alternate" type="text/markdown"` and
      `rel="describedby"` pointing to `/llms.txt`
- [ ] Top-of-article "Ask AI about this post" actions render: ChatGPT, Claude,
      Gemini (prefill link + copy fallback), Perplexity, Copy Markdown, Copy
      prompt, Markdown; draft preview hides external AI links but keeps Copy
      Markdown
- [ ] Production `pnpm build` excludes drafts from routes, listings, home, RSS,
      sitemap, Markdown, and llms endpoints; sitemap excludes raw Markdown/llms
      endpoints
- [ ] Publishing happened only after explicit user approval via
      `pnpm publish:article <slug>`; `brief.md` + `sources.md` remain in
      `drafts/<slug>/`; production includes the published post
- [ ] Title/description/OG metadata correct; TOC populated from H2/H3
- [ ] Code blocks highlighted in both themes; links resolve; RSS includes post
      only after publication

## Guardrails

- [ ] No new frameworks, animation libraries, trackers, remote fonts/scripts, or
      unnecessary dependencies
- [ ] `AGENTS.md` / relevant `docs/` file / `spec.md` / `README.md` updated if
      design tokens, behavior, or authoring workflow changed
- [ ] Pushing/deploying only if user asked or approved (`docs/deployment.md`)

## Reporting

When finished, report: what changed, what you verified, and anything the user
must provide or approve (assets, push/deploy, etc.).
