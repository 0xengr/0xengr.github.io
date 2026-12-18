# Tech Stack & Conventions

## Stack

- **Framework:** Astro 7 (static output, `site: https://0xengr.github.io`)
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` + custom CSS tokens/layers
- **Content:** Astro content collections (`glob` loader) + MDX (`@astrojs/mdx`)
- **Syntax highlighting:** Astro built-in Shiki with custom themes
- **Feed / sitemap:** `@astrojs/rss`, `@astrojs/sitemap` (filters out `/blog/`)
- **Client JS:** small vanilla scripts only — theme toggle, email copy, SVG
  diagrams. No React/Vue/Svelte, no animation libraries, no trackers.
- **Package manager:** pnpm 12 (`packageManager` pinned in `package.json`)
- **Node:** `>=22.23.4` (CI uses Node 24)
- **Deployment:** GitHub Actions → GitHub Pages (`docs/deployment.md`)

Exact versions live in `package.json` / `pnpm-lock.yaml`. Don't switch package
managers, delete the lockfile, or add a package for something small.

## Commands

```bash
pnpm install
pnpm dev       # local dev → http://localhost:4321
pnpm check     # astro check + TypeScript diagnostics (must be 0 errors)
pnpm build     # static output → dist/
pnpm preview   # serve dist/ via Astro preview daemon
pnpm exec astro preview stop   # stop preview daemon
```

## Repository layout

```text
.github/workflows/deploy.yml   GitHub Pages deployment
public/                        avatar, icons, OG image, robots, webmanifest
src/
├── components/                UI + ThemeToggle, cards, EmailCopy, TcpHandshakeDemo
│   └── mdx/Note.astro         MDX callout
├── content/blogs/             MDX posts (filename = slug)
├── content.config.ts          Content collection schema
├── data/site.ts               Identity & shared content
├── data/projects.ts           Featured projects
├── layouts/BaseLayout.astro   Shell, SEO/OG, JSON-LD, theme boot
├── lib/posts.ts               Post helpers (dates, reading time, URLs)
├── pages/                     Routes
├── styles/global.css          Tailwind + design tokens + component/prose styles
└── themes/                    Shiki planetscale-light/dark JSON themes
astro.config.mjs               Site URL, MDX, sitemap, Shiki themes, Tailwind Vite plugin
spec.md                        Full product/design spec
README.md                      Human guide
docs/                          Agent docs (linked from AGENTS.md)
```

## Formatting conventions

- TypeScript: single quotes, semicolons, 2-space indentation, trailing commas —
  match surrounding files. No formatter is configured beyond existing patterns.
- Astro templates: double-quoted HTML attributes, 2-space indentation.
- CSS: 2-space indentation; keep existing uppercase hex token values in Shiki
  theme JSON; all CSS additions go inside the correct layer
  (`docs/design-system.md`).
- Don't edit generated directories: `dist/`, `.astro/`, `node_modules/`.
- Use typed Astro component props; keep scripts TypeScript-compatible (Astro
  processes `<script>` blocks).
- Images: meaningful `alt`; hero avatar `fetchpriority="high"`; lazy-load
  below-the-fold images; include dimensions where practical.
- No external runtime requests: system fonts only, local assets, inline SVG, no
  remote scripts/analytics/trackers.
- Content & docs alignment: `spec.md` is the design/product reference; update it
  when behavior, tokens, or reusable components change.
