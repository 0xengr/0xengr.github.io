# 0xengr.github.io

Personal portfolio and engineering blog of **Mohammad Aman (`0xengr`)** —
Software Developer interested in backend engineering, systems, system design,
DevOps, FDE, and developer tooling.

- **Live site:** https://0xengr.github.io
- **Stack:** Astro 7 (static) · Tailwind CSS v4 · MDX content collections ·
  Shiki (custom PlanetScale-inspired light/dark themes)
- **Deploy:** GitHub Actions → GitHub Pages on every push to `main`

The visual direction is a minimal "Terminal Mono" theme: system monospace
everywhere, flat bordered surfaces, `#f35815` orange accent, light/dark modes,
custom syntax highlighting, and hand-built SVG concept animations.

For the full design and product specification, see [`spec.md`](./spec.md).

**For AI coding agents:** start with [`AGENTS.md`](./AGENTS.md) — a minimal entry
point that links to focused docs under [`docs/`](./docs/) for theme, writing
articles, animated diagrams, portfolio content, tech stack, deployment safety,
and QA. `CLAUDE.md` and `.github/copilot-instructions.md` are thin entry points
that point to it.

---

## Quick start

Requirements: Node.js `>= 22.23.4` (CI uses Node 24) and pnpm `12.x`.

```bash
pnpm install
pnpm dev          # local dev server → http://localhost:4321 (includes drafts)
pnpm build        # production build → dist/ (excludes drafts)
pnpm build:drafts # local preview build including drafts
pnpm preview      # preview the last build
pnpm check        # Astro + TypeScript diagnostics
pnpm test         # Node tests for theme, articles, AI links, promotion
```

---

## Writing a blog post

Drafts live in `drafts/<slug>/` and stay unpublished until you explicitly
approve publishing:

```text
drafts/how-rack-systems-work/
├── brief.md      # angle, audience, must-answer questions, constraints, acceptance
├── sources.md    # provided + researched sources and claim notes
└── article.mdx   # draft with draft: true
```

Copy `drafts/_template/` for a new draft, or invoke the project skill
`.agents/skills/write-article/SKILL.md` (for example: "Use write-article to draft
…; keep it in drafts; do not publish."). Copy a ready-to-fill prompt from
[`docs/article-request-template.md`](./docs/article-request-template.md). The
agent records sources, writes the draft, verifies it locally, and stops for your
review. Full editorial rules live in
[`docs/writing-articles.md`](./docs/writing-articles.md).

Preview a draft with `pnpm dev` (or `pnpm build:drafts && pnpm preview`):

- HTML: `/blogs/<slug>/`
- Clean Markdown for agents: `/blogs/<slug>.md`
- Agent indexes: `/llms.txt` and `/llms-full.txt`

Publishing is a deliberate promotion step after explicit approval:

```bash
pnpm publish:article <slug>
```

It moves `drafts/<slug>/article.mdx` to `src/content/blogs/<slug>.mdx`, sets
`draft: false` (the schema default is `true`), refuses to overwrite an existing
post, and keeps `brief.md` + `sources.md` as provenance. It never commits,
pushes, or deploys. Published posts automatically appear on the HTML page,
clean Markdown endpoint, `/llms.txt`, `/llms-full.txt`, RSS, and sitemap, with
an "Ask AI about this post" row at the top of the article body.

- **Reading time** is calculated automatically (~200 words per minute).
- **Table of contents** is generated automatically from `##` and `###` headings
  on the post page.
- **Code blocks** are highlighted by Shiki using the custom themes in
  `src/themes/planetscale-light.json` and `planetscale-dark.json`.
- **MDX components** can be imported directly into a post:

  ```mdx
  import Note from '../../components/mdx/Note.astro';
  import TcpHandshakeDemo from '../../components/TcpHandshakeDemo.astro';

  <Note>Something worth calling out.</Note>

  <TcpHandshakeDemo />
  ```

  Add a readable Markdown fallback in `src/lib/articles.ts` when introducing a
  new reusable diagram/component.

- Slugs should be kebab-case. `/blog` redirects to `/blogs/`.
- Root [`spec.md`](./spec.md) is the product/system specification — ordinary
  article work uses the article brief instead of editing the spec.

---

## Editing projects

Featured projects are defined in [`src/data/projects.ts`](./src/data/projects.ts).
Each entry has a slug, index, title, kind, description, outcome bullets, stack
tags, repo URL, optional live URL, and a `featured` flag. Home and `/projects/`
both read from this file.

Current featured projects: `portcheck`, `semantic-books`, `citeRAG`,
`linux-for-devops`.

---

## Editing identity, bio, socials & tools

All shared site data lives in [`src/data/site.ts`](./src/data/site.ts): name,
handle, role, email, URLs, tagline, lead, 0x story, interests, social links,
focus areas, and toolbox. Update it there and every page stays in sync.

Assets live in `public/`:

| File | Purpose |
|---|---|
| `avatar.png` | Original supplied illustration |
| `avatar-512.png` | Optimized transparent portrait used on pages |
| `favicon.ico`, `favicon-32x32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Icons derived from the avatar on a dark tile |
| `og-image.png` | 1200×630 social share card |
| `site.webmanifest`, `robots.txt` | PWA manifest and crawler hints |

---

## Project structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment (check → test → build → deploy)
├── .agents/skills/write-article/  # Draft workflow skill with approval gate
├── drafts/                        # Unpublished article workspaces + _template
├── scripts/publish-article.ts     # Explicit draft → published promotion script
├── public/                        # static assets (avatar, icons, OG image, robots)
├── src/
│   ├── components/                # Header, Footer, ThemeToggle, AskAi, cards, EmailCopy, TcpHandshakeDemo
│   │   └── mdx/Note.astro         # MDX callout component
│   ├── content/blogs/             # Published MDX posts (slug = filename)
│   ├── content.config.ts          # Content collection schemas (blogs + drafts)
│   ├── data/site.ts               # Site identity & shared content
│   ├── data/projects.ts           # Featured projects
│   ├── layouts/BaseLayout.astro   # HTML shell, SEO/OG meta, JSON-LD, theme boot script
│   ├── lib/                       # posts, articles/Markdown/llms, ai-actions, theme
│   ├── pages/                     # Routes incl. llms.txt, llms-full.txt, blogs/[slug].md
│   ├── styles/global.css          # Tailwind v4 + design tokens + component/prose styles
│   └── themes/                    # Custom Shiki themes (planetscale-light/dark)
├── tests/                         # Node test suite (articles + theme)
├── astro.config.mjs               # Site URL, MDX, sitemap, Tailwind Vite plugin, Shiki dual themes
├── GLOSSARY.md                    # Domain vocabulary
├── spec.md                        # Full product, design, and implementation spec
└── README.md
```

---

## Design notes

- **Font:** system monospace stack (`ui-monospace, SFMono-Regular, "SF Mono",
  Menlo, Consolas, "Liberation Mono", monospace`) — no webfont requests.
- **Colors:** light paper `#fafafa`, dark paper `#111111`, ink `#111`/`#fafafa`,
  orange accent `#f35815`, blue links `#0b6ec5` / `#73c7f9`, gray scale tokens.
- **Theme toggle:** `html.dark` class + `localStorage("theme")`; an inline boot
  script in `<head>` applies the saved/system theme before paint to avoid a
  flash. Falls back to `prefers-color-scheme`.
- **Theme switch animation:** the toggle uses the View Transitions API to reveal
  the new theme with a circular `clip-path` expanding from the button (560ms,
  ease-out curve), while the sun/moon icons cross-fade and rotate. Browsers
  without View Transitions fall back to a brief document-wide color transition;
  reduced-motion users get an instant switch.
- **Theme-aware avatar:** dark mode keeps the white face on a `#111` tile; light
  mode switches the tile to `#f1f1f1` and applies `mix-blend-mode: multiply` to
  the transparent portrait so it renders as black ink line-art on a light tile.
- **Motion:** `<TcpHandshakeDemo />` is pure SVG + `requestAnimationFrame` with
  custom easing. It pauses off-screen (`IntersectionObserver`) and on hidden
  tabs, and renders a complete static diagram when
  `prefers-reduced-motion: reduce` is set. It ships a mobile-first (320×460) and
  desktop (760×440) SVG layout driven by the same animation loop, swapped by CSS
  at 720px so phones get readable labels without horizontal scrolling.
- **No heavy client framework:** only small inline scripts for theme toggle,
  email copy, Ask AI copy actions, and the TCP animation.

---

## Deployment (GitHub Pages)

The repository is a **GitHub user site**: `0xengr/0xengr.github.io`, served at
`https://0xengr.github.io/`. `astro.config.mjs` sets `site` to that URL.

Deployment is automated by [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. On push to `main` (or manual `workflow_dispatch`), the build job installs
   dependencies with pnpm, runs `pnpm check`, `pnpm test`, and `pnpm build`, and
   uploads `dist/` as the Pages artifact.
2. The deploy job publishes it with `actions/deploy-pages` to the
   `github-pages` environment.

One-time repository setup (already required when the repo was created):

- Repository **Settings → Pages → Build and deployment → Source** must be set to
  **GitHub Actions**.
- Workflow permissions: `contents: read`, `pages: write`, `id-token: write`
  (already declared in the workflow).

If pushing the workflow file with a `gh` CLI OAuth token is blocked, refresh
scopes once with:

```bash
gh auth refresh -s workflow
```

### Custom domain later

Add `public/CNAME` containing your domain (e.g. `0xengr.dev`), point DNS to
GitHub Pages, and update `site` in `astro.config.mjs` + the canonical URLs. No
other code changes are needed.

---

## Verification

```bash
pnpm test    # articles + theme tests
pnpm check   # 0 errors
pnpm build   # generates pages, /llms.txt, /llms-full.txt, /blogs/<slug>.md, RSS, sitemap
```

---

## Credits

- Visual direction inspired by the PlanetScale engineering blog
  (`planetscale.com/blog`): system monospace typography, orange accent, flat
  borders, dual-theme Shiki code blocks, and SVG explainer animations.
- Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com),
  and [Shiki](https://shiki.style).
