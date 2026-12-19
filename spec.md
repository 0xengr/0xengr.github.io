# 0xengr.github.io — Personal Portfolio & Blog

**Owner:** Mohammad Aman (`0xengr`)
**Live URL:** https://0xengr.github.io
**Repository:** https://github.com/0xengr/0xengr.github.io
**Status:** Live — https://0xengr.github.io

---

## 1. Overview

A personal portfolio and engineering blog for Mohammad Aman, a Software Developer
with a strong interest in computer science, backend engineering, system design,
DevOps, Forward Deployed Engineering (FDE), and modern developer tooling.

The site is deliberately minimal: a single-column, typography-first experience
built around a terminal/monospace aesthetic inspired by the PlanetScale blog.
It has three jobs:

1. **Introduce Mohammad** — who he is, what he works on, and how to reach him.
2. **Showcase projects** — four featured projects with outcomes, stack, and links.
3. **Publish long-form technical writing** — starting with "How TCP Works",
   with reusable interactive diagrams to explain concepts.

The site is a static build deployed to GitHub Pages from the
`0xengr/0xengr.github.io` repository at `https://0xengr.github.io`.

### 1.1 Goals

- Visually echo PlanetScale's engineering blog: monospace type, flat bordered
  surfaces, orange accent, light/dark modes, custom Shiki code colors.
- Fast: static HTML, zero UI framework runtime, minimal JavaScript.
- Content-first: writing a new post means adding one MDX file.
- Correct SEO and sharing: per-page metadata, canonical URLs, sitemap, RSS,
  generated Open Graph image.
- Accessible: semantic HTML, keyboard focus states, AA contrast, reduced-motion
  support for every animation.
- Deploy automatically on every push to `main` via GitHub Actions → GitHub Pages.

### 1.2 Non-goals (for v1)

- No backend, database, CMS, authentication, or server runtime.
- No comments (Giscus), search (Pagefind), analytics, newsletter, or contact
  form. Contact is via email and social links.
- No dedicated project case-study routes; project cards link to GitHub/live.
- No resume page yet; location is omitted until provided.
- No custom domain yet; easy to add later via a `CNAME` file.

---

## 2. Brand & Identity

| Token | Value |
|---|---|
| Name | Mohammad Aman |
| Handle | `0xengr` |
| Role | Software Developer |
| Email | `mohammadamaan1105@gmail.com` |
| GitHub | https://github.com/0xengr |
| X | https://x.com/0x_engr |
| LinkedIn | https://www.linkedin.com/in/0xengr |
| Avatar | Supplied black-and-white glasses illustration (`public/avatar.png`) |

### 2.1 The 0x story

Used in the About section and briefly on the home page:

> I go by **0xengr** everywhere. The `0x` means zero — not zero output, but zero
> ceiling. I couldn't find a limit to how far I can push myself as a software
> engineer, so I picked a name that reminds me not to invent one. The moment you
> think you've found your limit, you stop pushing past it.

### 2.2 Tagline & positioning

- Kicker: `SOFTWARE DEVELOPER`
- Lead: "I build backend systems, developer tools, and learning resources — and
  write about how things work under the hood."
- Interest strip: Backend Engineering · Systems · System Design · DevOps · FDE ·
  Developer Tooling

---

## 3. Theme — "Terminal Mono"

Inspired by the PlanetScale blog (`planetscale.com/blog/go-vs-rust`): system
monospace everywhere, sharp corners, thin borders, orange accent, custom
dual-theme Shiki code blocks, and hand-built SVG explainer animations.

### 3.1 Typography

- **Everything** uses the system monospace stack (matching PlanetScale):

  ```css
  --font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas,
    "Liberation Mono", monospace;
  ```

- No custom web fonts.
- Base: `16px / 1.65`; article prose capped at ~`68ch`.
- `h1`: bold, 3px orange left border, slight negative indent, tight line-height.
- `h2`: bold, 1px gray underline with `text-underline-offset: 4px`.
- `h3`: bold, slightly smaller than `h2`.
- Small labels use uppercase + letter-spacing (`0.08em`).
- No italics except comments/notes; no decorative serifs.

### 3.2 Color tokens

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

Dark mode is driven by the `dark` class on `<html>`, persisted in
`localStorage` under `theme`, with a no-flash inline boot script and a system
preference fallback. Only `dark` and `light` are valid stored values; missing,
invalid, or unreadable storage falls back to `prefers-color-scheme` at load
(no live OS listener). Theme state and boot generation live in
`src/lib/theme.ts`. A theme toggle lives in the header.

**Theme transition:** clicking the toggle uses the View Transitions API for a
circular `clip-path` reveal of the new theme expanding from the toggle button
(560ms, `cubic-bezier(0.22, 1, 0.36, 1)`). The default cross-fade is disabled so
every element — including SVG diagrams and the avatar — switches together.
The sun/moon icons cross-fade and rotate. Browsers without View Transitions get
a brief document-wide color transition fallback; `prefers-reduced-motion` makes
the switch instant.

**Theme-aware avatar:** in dark mode the supplied illustration shows as a white
face on a `#111` tile; in light mode the tile becomes `#f1f1f1` and the image
uses `mix-blend-mode: multiply`, turning it into black ink line-art on a light
panel so it no longer reads as a heavy black square.

### 3.3 Surfaces & components

- Square corners (0–2px radius at most), 1px borders, dashed dividers where
  useful, no drop shadows or gradients.
- Buttons: compact rectangular monospace buttons; primary = orange background +
  white text; secondary = transparent + strong border.
- Tags: `[Go]` style bracketed labels in muted/colored text, no pill fills.
- Links: underlined, blue (light) / light-blue (dark); hover brightens to
  orange or contrast color.
- Selection: orange background/white text (or soft orange tint).
- Cards: flat bordered rectangles; hover changes border to orange and background
  to panel; transitions respect reduced motion.
- Signature details: orange `|` separators between nav items, blinking orange
  cursor after the `0xengr` wordmark (disabled with reduced motion).

### 3.4 Code highlighting

- **Shiki** built into Astro, configured with dual custom themes:
  `planetscale-light` and `planetscale-dark` (`src/themes/*.json`).
- Palette mapped from PlanetScale's tokens:
  - keywords/operators `#f35815`
  - strings `#13862e` / `#75db8c`
  - functions/classes/methods `#5e49af` / `#b7a5fb`
  - variables/packages/params `#a78103` / `#f2b600`
  - builtins/numbers accents `#0b6ec5` / `#73c7f9`, `#d92038` / `#ff7082`
  - punctuation `#616161` / `#c1c1c1`
  - comments italic muted
- Code block container: `--code-bg`, 1px border, horizontal scroll,
  `tabindex="0"` for keyboard scrolling, optional filename/language label via
  `data-language` attribute or CSS.
- Inline code: `--panel` background, thin border, 0.9em.

### 3.5 Motion

- Interactive explainers follow the PlanetScale iframe approach, but as native
  inline Astro components (no iframes needed):
  - SVG scene + `requestAnimationFrame` timeline with hand-written easing.
  - `IntersectionObserver` pauses when off-screen; pauses on hidden tab.
  - `prefers-reduced-motion: reduce` renders a static, readable final state.
  - Theme-aware via CSS variables (light/dark).
- First component: `<TcpHandshakeDemo />` — animated TCP 3-way handshake
  (SYN → SYN-ACK → ACK) followed by a data segment + ACK, with client/server
  lifelines, sequence numbers, state labels, and a step legend.
  - Responsive: ships two SVG layouts sharing one animation loop — a 320×460
    mobile-first viewBox with larger relative type and a 760×440 desktop
    viewBox — swapped by CSS at `720px`. No horizontal scrolling at 320px+.
- Theme switch: circular View Transition revealed from the toggle button, with
  a CSS color-transition fallback and instant switch for reduced motion.
- Subtle UI transitions only (150–200ms color/border); no parallax, no libraries.

---

## 4. Information Architecture

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero, selected projects, latest posts, about teaser, contact |
| `/projects` | Projects | All 4 featured projects, detailed cards |
| `/blogs` | Blog index | All published posts, newest first |
| `/blogs/[slug]` | Blog post | MDX article, TOC, metadata, diagram components |
| `/about` | About | Bio, 0x story, focus areas, toolbox, contact |
| `/blog` | Redirect | Static meta-refresh redirect to `/blogs/` |
| `/rss.xml` | RSS feed | Generated from published posts |
| `/sitemap-index.xml` | Sitemap | `@astrojs/sitemap` |
| `/404` | Not found | Styled minimal 404 with links back |

URL convention: kebab-case slugs derived from the MDX filename, e.g.
`src/content/blogs/how-tcp-works.mdx` → `/blogs/how-tcp-works/`.

---

## 5. Page Specifications

### 5.1 Home (`/`)

1. **Hero**
   - Kicker `SOFTWARE DEVELOPER`, orange marker.
   - H1 `Mohammad Aman / 0xengr` with orange left border.
   - Lead sentence, interest strip, CTA buttons (`View projects →`,
     `Read the blog`), social links (GitHub, X, LinkedIn, email with copy).
   - Square framed avatar on the right on desktop, stacked on mobile. The tile is
     theme-aware: white face on a dark tile in dark mode, black ink line-art on a
     light tile in light mode.
2. **Selected projects** — section marker `01`, heading, 2×2 grid of the 4
   projects with 2–3 outcome bullets, stack tags, repo/live links, and
   `All projects →`.
3. **Latest writing** — section marker `02`, featured latest post row with date,
   reading time, title, description, tags; `All posts →`.
4. **About teaser** — section marker `03`, short bio + 0x story pull-quote,
   focus areas, `More about me →`.
5. **Contact footer CTA** — "Let's build something." + email copy button +
   social links.

### 5.2 Projects (`/projects`)

- Intro heading + short paragraph + GitHub link.
- All 4 projects as full-width bordered rows/cards:
  - index `01–04`, title, status/language line
  - description + outcome bullets
  - stack tags
  - links: `repository ↗`, `live ↗` (where available)
- Closing note linking to GitHub for more repositories.

### 5.3 Blogs (`/blogs`)

- Heading, count, short intro.
- Post list (featured latest post as larger card, rest as rows): date, reading
  time, title, description, tags.
- Empty state handled gracefully if no published posts.
- Link to RSS.

### 5.4 Blog post (`/blogs/[slug]`)

- Breadcrumb `blogs / <tag or engineering>`.
- H1, description, meta row (author, date, reading time, tags).
- Desktop: article + sticky right-hand table of contents (`On this page`) built
  from H2/H3 headings. Mobile: collapsible `<details>` TOC above content.
- Head links the clean Markdown alternate (`rel="alternate" type="text/markdown"`)
  and the covering `/llms.txt` (`rel="describedby"`).
- MDX-rendered body with prose styling and custom components (`Note`, diagram).
- Top of the article body column includes the "Ask AI about this post" row:
  ChatGPT, Claude, Gemini (best-effort prefilled link + copy fallback),
  Perplexity, Copy Markdown, Copy prompt, and a Markdown link. Draft previews
  hide external AI links and keep Copy Markdown.
- Post footer: tags, `Back to all posts`, prev/next navigation optional.
- Drafts live in the separate `drafts/` workspace and are excluded from
  production routes, lists, RSS, sitemap, Markdown, and llms endpoints; local
  previews may include them.

### 5.5 About (`/about`)

- H1 `About`, lead.
- Bio (from supplied info): Software Developer with strong interest in computer
  science, backend engineering, system design, DevOps, FDE, and modern developer
  tooling; focused on becoming a stronger engineer rather than just writing code.
- "Why 0xengr?" block with 0x story.
- Focus areas grid: Backend Engineering, Systems & Networking, System Design,
  DevOps, Forward Deployed Engineering, Developer Tooling.
- Toolbox list: Go, TypeScript, Python, Rust (exploring), Linux, Docker,
  SQLite/Postgres, Bun/Node.js, Hono, Next.js, LanceDB, Git/GitHub Actions.
- Contact block: email copy, GitHub, X, LinkedIn. No location/resume.

### 5.6 404

- Orange-bordered `404`, message, links to home, projects, blogs.

---

## 6. Content Model

### 6.1 Projects (`src/data/projects.ts`)

```ts
type Project = {
  slug: string;
  index: string;          // "01"
  title: string;
  description: string;    // card summary
  outcomes: string[];     // 2-3 concrete bullets
  stack: string[];
  repo: string;
  live?: string;
  featured: boolean;
};
```

Featured projects (replacing `just-go` with `semantic-books`):

1. **portcheck** — Go CLI for local TCP port availability & explicit TCP
   connectivity tests. Stdlib only, zero third-party modules, ~2 MB binaries,
   JSON output, `doctor`, release artifacts. Repo: `0xengr/portcheck`.
2. **semantic-books** — Open-source semantic book discovery app. Bun workspace
   monorepo, Next.js App Router + Hono API, LanceDB vector + BM25 hybrid search
   with Reciprocal Rank Fusion, Qwen3-Embedding-8B pipeline, committed ~2,000
   work catalog snapshot, reproducible eval harness. Repo:
   `0xengr/semantic-books`.
3. **citeRAG** — Inspectable local RAG learning lab over a pinned SQLite docs
   snapshot. 8-stage `RunTrace` with timings, scores, rerank changes, prompts;
   CLI, Hono API, web inspector, eval/experiment harness; LanceDB + OpenCode Go
   API; no orchestration framework. Repo: `0xengr/citeRAG`.
4. **linux-for-devops** — Free 7-day hands-on Linux course for DevOps: 21
   lessons, 7 terminal labs, 8 reference sheets, diagrams, calendar builder,
   final Node.js + Nginx/systemd deployment project. Live:
   `https://0xengr.github.io/linux-for-devops/`, repo: `0xengr/linux-for-devops`.

### 6.2 Blog posts (`src/content/blogs/*.mdx`)

Frontmatter schema (`src/content.config.ts`, Astro glob loader + Zod):

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | yes | Post title |
| `description` | string | yes | Meta description + listing excerpt |
| `pubDate` | date | yes | ISO date `YYYY-MM-DD` |
| `updatedDate` | date | no | Optional update timestamp |
| `tags` | string[] | no | Defaults to `[]` |
| `draft` | boolean | no | Defaults to `true`; published posts must explicitly set `false` |

- Published posts live in `src/content/blogs/*.mdx`; drafts live in
  `drafts/<slug>/article.mdx` (separate `drafts` content collection, same
  schema, id = folder slug). `brief.md` and `sources.md` live alongside drafts
  and are not published.
- Slug = MDX filename without extension for published posts (kebab-case).
- Reading time computed from body word count (~200 wpm).
- Posts sorted by `pubDate` descending.
- MDX components available in posts: `Note` (callout), `TcpHandshakeDemo`.

### 6.3 Toolbox / site data (`src/data/site.ts`)

Single source of truth for name, handle, role, email, URL, social links,
tagline, interests, 0x story, focus areas, toolbox.

### 6.4 Authoring workflow

- Draft: create `drafts/<slug>/` from `drafts/_template/` with `brief.md`
  (article spec, written/edited with the agent), `sources.md` (provided +
  researched sources and claim notes), and `article.mdx` (`draft: true`).
  Project skill: `.agents/skills/write-article/SKILL.md`.
- Preview: `pnpm dev` or `pnpm build:drafts` includes drafts in routes,
  listings, Markdown, and llms endpoints. Default `pnpm build` excludes drafts
  from routes, listings, home, RSS, sitemap, Markdown, and llms endpoints.
- Publish: only after explicit user approval, run
  `pnpm publish:article <slug>`. It validates the draft, moves `article.mdx` to
  `src/content/blogs/<slug>.mdx`, sets `draft: false`, refuses to overwrite, and
  keeps `brief.md` + `sources.md` as provenance. It never commits, pushes, or
  deploys.
- Agent rule: article agents never edit root `spec.md` for article content;
  update it only when the system/product changes (schema, routes, workflow,
  reusable component, design tokens).
- Project changes: edit `src/data/projects.ts`.
- Identity/social/email: edit `src/data/site.ts`.

### 6.5 Machine-readable articles & AI actions

Generated at build time from visible posts (published only in production; drafts
only in preview mode):

- `/llms.txt` — llms.txt v2.1 index: H1 site title, blockquote summary,
  `Base URL`, `## Articles` linking to clean Markdown files with descriptions,
  `## Full text` link to `/llms-full.txt`, `## Site` links.
- `/llms-full.txt` — concatenated clean Markdown of all visible articles, newest
  first.
- `/blogs/<slug>.md` — clean Markdown per article: frontmatter metadata, `#`
  title, prose and code preserved; MDX imports stripped; `<Note>` converted to
  blockquotes; diagrams replaced with readable fallback + online link.
- Article HTML links the Markdown alternate and `/llms.txt` describedby.
- Sitemap excludes `/llms.txt`, `/llms-full.txt`, `/blogs/*.md`, and `/blog/`.
- Top-of-article "Ask AI about this post" actions (reusable `AskAi.astro`
  module): ChatGPT, Claude, Gemini (best-effort `?q=` prefill + copy fallback),
  Perplexity, Copy Markdown, Copy prompt, Markdown link. No third-party scripts,
  trackers, or vendor logos; links are outbound only. Draft previews hide
  external AI links and keep Copy Markdown.

---

## 7. Architecture & Tech Stack

| Layer | Choice |
|---|---|
| Framework | Astro 7 (latest stable at build time), static output |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` + custom CSS tokens/layers |
| Content | Astro content collections (`glob` loader) + MDX (`@astrojs/mdx`) |
| Syntax highlighting | Shiki (Astro built-in) with custom `planetscale-light` / `planetscale-dark` themes |
| Client JS | Small inline/vanilla scripts only: theme toggle, email copy, SVG animation |
| Feed | `@astrojs/rss` |
| Sitemap | `@astrojs/sitemap` |
| Package manager | pnpm (lockfile committed) |
| Deployment | GitHub Actions → GitHub Pages (`actions/deploy-pages`) |

No React/Vue/Svelte, no animation libraries, no CSS-in-JS.

### 7.1 Directory structure

```text
0xengr.github.io/
├── .agents/skills/write-article/SKILL.md  # agent draft workflow + approval gate
├── .github/workflows/deploy.yml
├── drafts/
│   ├── README.md
│   ├── _template/{brief.md,sources.md,article.mdx}
│   └── <slug>/{brief.md,sources.md,article.mdx}  # unpublished workspaces
├── scripts/publish-article.ts   # explicit promotion script
├── public/
│   ├── avatar.png              # supplied illustration (original)
│   ├── avatar-512.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── og-image.png            # 1200×630 social card
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── ThemeToggle.astro
│   │   ├── AskAi.astro          # top-of-article AI actions
│   │   ├── EmailCopy.astro
│   │   ├── ProjectCard.astro
│   │   ├── PostCard.astro
│   │   ├── SectionHeading.astro
│   │   ├── TcpHandshakeDemo.astro
│   │   └── mdx/Note.astro
│   ├── content/blogs/how-tcp-works.mdx   # published posts only
│   ├── content.config.ts        # blogs + drafts collections (shared schema)
│   ├── data/site.ts
│   ├── data/projects.ts
│   ├── layouts/BaseLayout.astro
│   ├── lib/
│   │   ├── ai-actions.ts        # prompts + provider links
│   │   ├── articles.ts          # visibility, clean Markdown, llms builders
│   │   ├── posts.ts             # queries, dates, reading time, URLs
│   │   └── theme.ts             # theme state, labels, boot script
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── projects.astro
│   │   ├── blogs/index.astro
│   │   ├── blogs/[slug].astro
│   │   ├── blogs/[slug].md.ts   # clean Markdown endpoint
│   │   ├── llms.txt.ts
│   │   ├── llms-full.txt.ts
│   │   ├── blog.astro            # redirect → /blogs/
│   │   ├── 404.astro
│   │   └── rss.xml.ts
│   ├── styles/global.css
│   └── themes/planetscale-{light,dark}.json
├── tests/
│   ├── articles.test.ts
│   └── theme.test.ts
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── GLOSSARY.md
├── README.md
└── spec.md
```

---

## 8. Featured Blog Post — "How TCP Works"

Starter long-form technical article in MDX, URL `/blogs/how-tcp-works/`:

- Intro: IP is best-effort; TCP turns unreliable packet delivery into a reliable
  ordered byte stream.
- TCP's guarantees and what it does not promise.
- Bytes, segments, and sequence numbers.
- **Interactive `<TcpHandshakeDemo />`**: SYN → SYN-ACK → ACK, then data + ACK;
  sequence numbers and endpoint states (CLOSED/LISTEN, SYN-SENT/SYN-RECEIVED,
  ESTABLISHED).
- Data transfer: cumulative ACKs, retransmission timeout, sliding window.
- Flow control (receiver window / zero window) vs congestion control
  (slow start, congestion avoidance/AIMD, CUBIC/BBR overview).
- Connection teardown: FIN/ACK, half-close, `TIME_WAIT`.
- Hands-on inspection: `ss`, `tcpdump`, a small Go TCP echo client/server
  example, and a mention of `portcheck`.
- Takeaways + further reading.
- Uses `Note` callout; includes code blocks in Go/Bash/Text.

---

## 9. Accessibility, SEO, Performance

- Semantic landmarks (`header`, `nav`, `main`, `article`, `aside`, `footer`),
  skip-to-content link, visible `:focus-visible` outlines.
- Color contrast ≥ WCAG AA in both themes.
- `prefers-reduced-motion` disables blinking cursor, transitions, and animation
  loops (static diagram final state rendered immediately).
- All images have meaningful alt text; decorative SVGs `aria-hidden`.
- SEO: `<title>`, meta description, canonical, Open Graph + Twitter cards,
  author, `theme-color`, RSS autodiscovery, Person JSON-LD on home/about.
- Sitemap + robots.txt + RSS; noindex for 404.
- Zero external network requests at runtime (system fonts, inline SVGs, local
  avatar); static HTML/CSS with tiny inline scripts.
- Target Lighthouse 95+ across categories on the deployed site.

---

## 10. Deployment — GitHub Pages

- Repo: `0xengr/0xengr.github.io` (public user site).
- GitHub Actions workflow `.github/workflows/deploy.yml`:
  - Trigger: push to `main`, `workflow_dispatch`.
  - Permissions: `contents: read`, `pages: write`, `id-token: write`.
  - Concurrency: one deploy at a time, no cancel-in-progress.
  - Build: checkout → setup Node 24 → pnpm → install → `pnpm build` → upload
    Pages artifact from `dist/`.
  - Deploy: `actions/deploy-pages` with `github-pages` environment.
- Repository Pages settings: Source = GitHub Actions.
- `astro.config.mjs`: `site: "https://0xengr.github.io"`.
- Custom domain later: add `public/CNAME` + DNS; no code changes required.
- **Verified:** first production deployment succeeded on 2026-12-18 (GitHub Actions run
  `50215069353`); Pages source is `GitHub Actions`, HTTPS enforced.

---

## 11. Task Breakdown

### T1 — Project setup & configuration
- [x] Create repo/project in `/home/aman/Work/0xengr.github.io`
- [x] Write `spec.md`
- [x] `package.json`, dependencies, `astro.config.mjs`, `tsconfig.json`, `.gitignore`
- [x] Install dependencies and verify dev/build commands

### T2 — Design system & global styles
- [x] CSS tokens for light/dark, system mono stack, base typography
- [x] Prose styles, Shiki dual-theme styling, buttons/cards/tags/links/focus
- [x] Theme boot script + toggle behavior (localStorage + system fallback)

### T3 — Assets & branding
- [x] Extract supplied avatar into `public/avatar.png`
- [x] Generate resized avatar, favicons, apple-touch-icon, OG image
- [x] `robots.txt`

### T4 — Layout & shared components
- [x] `BaseLayout` (SEO meta, OG/Twitter, RSS link, JSON-LD, theme boot)
- [x] `Header` (wordmark, nav, mobile nav, theme toggle)
- [x] `Footer` (socials, email, RSS, credits)
- [x] `EmailCopy`, `SectionHeading`, `ProjectCard`, `PostCard`

### T5 — Site data, pages & content wiring
- [x] `site.ts`, `projects.ts` with supplied details
- [x] `content.config.ts`, custom Shiki theme JSON files, `lib/posts.ts`
- [x] Home page
- [x] Projects page
- [x] About page
- [x] Blogs index + `[slug]` post page with TOC + MDX components
- [x] `/blog` redirect, `404`
- [x] RSS feed, sitemap integration

### T6 — Starter blog post & animation
- [x] Write `how-tcp-works.mdx` starter article
- [x] Build `<TcpHandshakeDemo />` SVG + rAF animation with reduced-motion
- [x] `Note` MDX callout component

### T7 — Deployment & docs
- [x] GitHub Actions Pages workflow
- [x] `README.md` (local dev, authoring guide, deployment)
- [x] Update `spec.md` task checklist
- [x] Create `0xengr/0xengr.github.io`, enable Pages, push `main`
- [x] Verify deployment at `https://0xengr.github.io`

### T8 — Verification
- [x] `pnpm build` passes cleanly
- [x] Route output check (`dist/` contains all pages, rss, sitemap)
- [x] Visual/HTML QA light + dark, mobile + desktop
- [x] Animation behaves and respects reduced motion
- [x] Final acceptance criteria review

---

## 12. Acceptance Criteria

- `pnpm build` succeeds with zero errors.
- `/`, `/projects`, `/blogs`, `/about`, `/blogs/how-tcp-works`, `/rss.xml`,
  `/sitemap-index.xml`, `/404` all generated.
- Theme is recognizably PlanetScale-inspired: system mono, `#f35815` orange,
  light/dark, custom Shiki colors, flat bordered layout.
- Avatar from the supplied image appears in the hero/about and as favicon/OG.
- `portcheck`, `semantic-books`, `citeRAG`, `linux-for-devops` are featured with
  accurate descriptions and working links; `just-go` is not listed.
- "How TCP Works" post renders prose, code blocks, TOC, `Note`, and the animated
  handshake diagram.
- GitHub Actions workflow is valid and the site is live at
  `https://0xengr.github.io`.
- README explains how to add a blog post, edit projects, and deploy.

---

## 13. Future Roadmap

- Resume PDF page/link once available.
- Location/timezone in footer or about once provided.
- Project case-study pages (`/projects/[slug]`) with diagrams/screenshots.
- More explainer animations (TCP teardown, congestion control, Go scheduler,
  RAG retrieval flow) as reusable MDX components.
- Optional: Pagefind search, Giscus comments, GoatCounter analytics, custom
  domain.
