# AGENTS.md

Personal portfolio and engineering blog for Mohammad Aman (`0xengr`) — a static
Astro site deployed to GitHub Pages at https://0xengr.github.io.

Start here for every task. Read only the linked docs relevant to your change.

## Essentials

- **Package manager:** `pnpm` 12 (`packageManager` pinned; commit
  `pnpm-lock.yaml`; do not switch to npm/yarn).
- **Runtime:** Node `>=22.23.4` (CI uses Node 24).
- **Commands:** `pnpm dev` · `pnpm check` · `pnpm build` · `pnpm preview`
  (preview runs as a daemon; stop with `pnpm exec astro preview stop`).
  Run `pnpm check` and `pnpm build` before finishing every task.
- **Do not push to `main` or change GitHub Pages settings** without explicit user
  approval — every push auto-deploys the live site.
- **Article publishing gate:** drafts live in `drafts/<slug>/` and stay
  unpublished (`draft: true`) until the user explicitly approves that article.
  Never run `pnpm publish:article`, move a draft into `src/content/blogs/`, set
  `draft: false`, or commit/push/deploy without that approval.
- **Stay in scope:** do not redesign the theme, add features, or introduce
  frameworks/trackers unless the user asks.
- **Do not edit generated directories:** `dist/`, `.astro/`, `node_modules/`.

## Docs map

| Topic | Read this when | File |
|---|---|---|
| Theme, tokens, typography, components, Shiki, motion, theme switch, avatar | Touching UI, styling, tokens, components, or animations | [docs/design-system.md](docs/design-system.md) |
| Writing blog articles (drafts, briefs, sources, approval gate, MDX, verification) | Adding or editing a post | [docs/writing-articles.md](docs/writing-articles.md) · [docs/article-request-template.md](docs/article-request-template.md) · [.agents/skills/write-article/SKILL.md](.agents/skills/write-article/SKILL.md) |
| Building interactive SVG diagrams / explainers | Creating or changing a diagram component | [docs/diagrams.md](docs/diagrams.md) |
| Projects, identity/bio, socials, assets, pages & routes | Updating portfolio content or adding a page | [docs/portfolio-content.md](docs/portfolio-content.md) |
| Stack details, formatting conventions, repo layout | Adding dependencies, config, or conventions | [docs/tech-stack.md](docs/tech-stack.md) |
| GitHub Pages deployment, private repo caveat, custom domain | Shipping, workflow, or domain changes | [docs/deployment.md](docs/deployment.md) |
| Definition of done / QA checklist | Before declaring any task complete | [docs/qa-checklist.md](docs/qa-checklist.md) |

## Other references

- [`spec.md`](spec.md) — full product, design, and implementation spec
- [`README.md`](README.md) — human guide for local dev, authoring, and deploy
- `CLAUDE.md` and `.github/copilot-instructions.md` are thin entry points for
  other harnesses; this file is the source of truth.
