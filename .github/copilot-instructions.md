# GitHub Copilot Instructions

The canonical agent rules live in [`AGENTS.md`](../AGENTS.md). It is a minimal
entry point that links to focused docs under [`docs/`](../docs/). Read
`AGENTS.md` first, then open only the docs relevant to your task (design system,
writing articles, diagrams, portfolio content, tech stack, deployment, QA).

Always:

- Use **pnpm 12** and Node `>=22.23.4`; run `pnpm check` and `pnpm build` before
  finishing.
- Preserve the "Terminal Mono" design (system monospace, `#f35815` orange, flat
  borders, no shadows/frameworks) unless the user explicitly asks to change it.
- Do not push to `main` or change GitHub Pages settings without explicit user
  approval — pushes auto-deploy the live site.
