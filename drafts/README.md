# Article drafts

Unpublished articles live here as `drafts/<slug>/` workspaces:

```text
drafts/<slug>/
├── brief.md      # angle, audience, must-answer questions, constraints, acceptance
├── sources.md    # provided + researched sources and claim notes
└── article.mdx   # draft article with draft: true
```

Copy `drafts/_template/` to start a new draft. Folders starting with `_` are
templates and are never included in previews.

- Drafts are previewable locally with `pnpm dev` or `pnpm build:drafts`, and are
  excluded from `pnpm build` and all production routes, feeds, Markdown, and llms
  endpoints.
- Do not move `article.mdx` into `src/content/blogs/` or flip publication
  manually. Publishing happens only through explicit user approval and
  `pnpm publish:article <slug>`, which leaves `brief.md` and `sources.md` here.
- See `docs/article-request-template.md`, `docs/writing-articles.md`, and
  `.agents/skills/write-article/SKILL.md`.
