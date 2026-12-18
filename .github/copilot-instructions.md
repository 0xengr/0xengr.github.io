# GitHub Copilot Instructions

This repository's canonical agent rules live in [`AGENTS.md`](../AGENTS.md) at
the repository root. Read and follow it for every change.

Quick reminders:

- **Theme:** PlanetScale-inspired "Terminal Mono" — system monospace stack,
  `#f35815` orange accent, flat 1px borders, light/dark tokens in
  `src/styles/global.css`. Do not redesign or add webfonts/frameworks.
- **Articles:** MDX in `src/content/blogs/<kebab-case-slug>.mdx`; frontmatter
  `title`, `description`, `pubDate`, optional `updatedDate`, `tags`, `draft`.
  No `# H1` in body; use `##`/`###`; follow `how-tcp-works.mdx` style.
- **Diagrams:** inline SVG Astro components with mobile + desktop layouts,
  CSS-variable colors, `requestAnimationFrame`, `IntersectionObserver`, and
  static `prefers-reduced-motion` state — see `TcpHandshakeDemo.astro`.
- **Portfolio data:** projects in `src/data/projects.ts`; identity/bio/socials
  in `src/data/site.ts`. Don't invent claims or add unrequested features.
- **Before finishing:** run `pnpm check` and `pnpm build`; verify light/dark and
  mobile/desktop; never push to `main` (auto-deploys) without user approval.
