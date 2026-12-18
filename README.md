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
pnpm dev        # local dev server → http://localhost:4321
pnpm build      # production build → dist/
pnpm preview    # preview the production build
pnpm check      # Astro + TypeScript diagnostics
```

---

## Writing a blog post

Posts live in `src/content/blogs/` as `.mdx` files. The filename (without
extension) becomes the URL slug:

```text
src/content/blogs/how-tcp-works.mdx  →  /blogs/how-tcp-works/
```

Create a new file with this frontmatter:

```mdx
---
title: "How TCP Works"
description: "One or two sentences used for listings, SEO, and RSS."
pubDate: 2026-12-18
updatedDate: 2026-12-20   # optional
tags: ["networking", "systems"]
draft: false              # true hides it from pages, RSS, and sitemap
---

Write the post here in Markdown/MDX.
```

- **Draft posts:** set `draft: true`; they are excluded from routes, listings,
  RSS, and the sitemap.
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

- Slugs should be kebab-case. `/blog` redirects to `/blogs/`.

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
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── public/                        # static assets (avatar, icons, OG image, robots)
├── src/
│   ├── components/                # Header, Footer, ThemeToggle, cards, EmailCopy, TcpHandshakeDemo
│   │   └── mdx/Note.astro         # MDX callout component
│   ├── content/blogs/             # MDX posts (slug = filename)
│   ├── content.config.ts          # Content collection schema (Zod)
│   ├── data/site.ts               # Site identity & shared content
│   ├── data/projects.ts           # Featured projects
│   ├── layouts/BaseLayout.astro   # HTML shell, SEO/OG meta, JSON-LD, theme boot script
│   ├── lib/posts.ts               # Post sorting, dates, reading time, URLs
│   ├── pages/                     # Routes: /, /projects, /blogs, /blogs/[slug], /about, /blog, /404, /rss.xml
│   ├── styles/global.css          # Tailwind v4 + design tokens + component/prose styles
│   └── themes/                    # Custom Shiki themes (planetscale-light/dark)
├── astro.config.mjs               # Site URL, MDX, sitemap, Tailwind Vite plugin, Shiki dual themes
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
  email copy, and the TCP animation.

---

## Deployment (GitHub Pages)

The repository is a **GitHub user site**: `0xengr/0xengr.github.io`, served at
`https://0xengr.github.io/`. `astro.config.mjs` sets `site` to that URL.

Deployment is automated by [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. On push to `main` (or manual `workflow_dispatch`), the build job installs
   dependencies with pnpm, runs `pnpm check` and `pnpm build`, and uploads
   `dist/` as the Pages artifact.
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
pnpm check   # 0 errors
pnpm build   # generates /, /projects, /blogs, /blogs/how-tcp-works, /about, /blog, /404, /rss.xml, sitemap
```

---

## Credits

- Visual direction inspired by the PlanetScale engineering blog
  (`planetscale.com/blog`): system monospace typography, orange accent, flat
  borders, dual-theme Shiki code blocks, and SVG explainer animations.
- Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com),
  and [Shiki](https://shiki.style).
