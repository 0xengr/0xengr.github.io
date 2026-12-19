---
name: write-article
description: Draft, revise, and preview blog articles in the drafts/ workspace with a mandatory user-approval gate before publishing. Use when the user asks to write, draft, outline, research, or edit a blog article.
---

Write and revise articles for `0xengr.github.io` without publishing them.

## Required reading

Read before writing:

- `AGENTS.md` — repository-wide rules.
- `docs/writing-articles.md` — editorial style, MDX rules, draft workflow, verification.
- `docs/article-request-template.md` — user-facing request templates; use its fields to fill missing inputs and assumptions in `brief.md`.
- `docs/diagrams.md` — when the article includes or needs an interactive diagram.
- `src/content/blogs/how-tcp-works.mdx` — reference article.

## Hard rules

- Drafts live only in `drafts/<slug>/`. Never create or edit files in
  `src/content/blogs/` during drafting.
- Never set `draft: false`, run `pnpm publish:article`, commit/push to `main`, or
  deploy without explicit user approval for that specific article.
- Never edit root `spec.md` for article content. Update product docs/spec only
  when the article changes the system itself (for example a new reusable diagram
  or MDX component), and update `docs/diagrams.md` + the Markdown fallback.
- Do not invent facts, URLs, benchmarks, quotes, or sources.
- Prompt for user approval only after the draft is complete and reported.

## Inputs to gather

Use what the user provides; infer safe defaults and record assumptions in
`brief.md` instead of blocking on minor gaps. Map the request onto the fields in
`docs/article-request-template.md`:

- title and working kebab-case slug
- angle/thesis and target audience
- must-answer questions and non-goals
- provided resources/sources, or permission to research gaps
- target length, tags, and whether an interactive diagram is wanted

Example user request:

> Use write-article to draft "How RAG systems work".
> Angle: how retrieval, ranking, context assembly, and evaluation shape answer quality.
> Sources: <links>. Keep it in drafts; do not publish. See
> `docs/article-request-template.md` for the full request shape.

## Workspace layout

Copy `drafts/_template/` to `drafts/<slug>/` (folders starting with `_` are
ignored by previews), then fill in:

1. **`brief.md`** — assignment and outline:

   ```md
   # <Title>

   - Slug: `<slug>`
   - Status: draft
   - Angle:
   - Audience:
   - Must-answer questions:
   - Non-goals:
   - Constraints: length, tags, diagram, tone
   - Acceptance checklist:

   ## Outline
   ```

2. **`sources.md`** — provenance:

   ```md
   # Sources — <Title>

   ## Provided

   - [Title](url) — what it supports, accessed date

   ## Researched

   - [Title](url) — what it supports, accessed date

   ## Claims to verify

   - Claim — source / uncertainty
   ```

   Use the user's provided resources as primary material. Research gaps when
   allowed, record every external source, and flag uncertain claims for review.

3. **`article.mdx`** — the draft:

   ```mdx
   ---
   title: "<Title>"
   description: "<One or two sentence promise>"
   pubDate: 2026-01-01
   tags: ["networking"]
   draft: true
   ---

   Intro paragraphs…
   ```

   Follow `docs/writing-articles.md`: no body `# H1`, US English, concrete
   examples, `##`/`###` headings for TOC, fenced code languages, trailing-slash
   internal links, accurate sources, and `## Takeaways`.

## Verify the draft

Run:

```bash
pnpm test
pnpm check
pnpm build:drafts
```

Preview locally with `pnpm dev` (or `pnpm preview` after the preview build):

- HTML: `/blogs/<slug>/`
- Clean Markdown: `/blogs/<slug>.md`
- Index: `/llms.txt` and `/llms-full.txt`

Check frontmatter, TOC, code highlighting in light/dark, mobile layout, links,
and the clean Markdown output. Fix issues before reporting.

## Report and stop

Report:

- draft path (`drafts/<slug>/article.mdx`)
- short summary of what the article covers
- sources recorded in `sources.md`
- open questions or claims needing user confirmation
- checks run and any failures

Then stop and ask the user to review. Do not publish.

## Publishing (only after explicit user approval)

Once the user explicitly approves publishing this specific article:

1. Run `pnpm publish:article <slug>`. This moves `article.mdx` to
   `src/content/blogs/<slug>.mdx`, sets `draft: false`, and keeps `brief.md` +
   `sources.md` in `drafts/<slug>/`.
2. Run `pnpm test`, `pnpm check`, and `pnpm build`.
3. Confirm production output exposes HTML, `/blogs/<slug>.md`, `/llms.txt`,
   `/llms-full.txt`, RSS/sitemap entries, and no draft warnings.
4. Report the diff and ask before committing, pushing, or deploying.
