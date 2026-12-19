# Writing Blog Articles

Articles move through two states:

```text
drafts/<slug>/article.mdx        Draft — previewable locally, never production-published
src/content/blogs/<slug>.mdx     Published post — source for HTML, Markdown, llms, RSS, sitemap
```

The published filename without extension is the URL slug:

```text
src/content/blogs/<kebab-case-slug>.mdx  →  /blogs/<kebab-case-slug>/
```

Use `src/content/blogs/how-tcp-works.mdx` as the reference article.

## Requesting an article from an agent

Invoke the project skill `write-article` (`.agents/skills/write-article/SKILL.md`)
with the assignment. Use the copy-paste prompt templates and fill-in guide in
[`docs/article-request-template.md`](article-request-template.md) — it includes
a full structured prompt, a short prompt, and a filled example:

```text
Use write-article to draft "How RAG systems work".
Angle: how retrieval, ranking, context assembly, and evaluation shape answer quality.
Must answer: ingestion and chunking, retrieval strategies, context and citations, evaluation and failure modes.
Sources: <links>. Keep it in drafts; do not publish.
```

The agent creates `drafts/<slug>/` with `brief.md`, `sources.md`, and
`article.mdx`, verifies it locally, and stops for review. It must not publish,
set `draft: false`, move files to `src/content/blogs/`, push to `main`, or deploy
without explicit approval for that article.

## Draft workspace

Start from `drafts/_template/`; folders starting with `_` are ignored by
previews.

```text
drafts/<slug>/
├── brief.md      # angle, audience, must-answer questions, constraints, acceptance
├── sources.md    # provided + researched sources, what each supports, claims to verify
└── article.mdx   # the draft article
```

- **`brief.md`** is the article's own specification. Root `spec.md` is the
  product/design/architecture spec and is not edited for each article.
- **`sources.md`** is mandatory provenance. Use provided resources first;
  research gaps only when allowed; record every external URL and flag uncertain
  claims.
- **`article.mdx`** uses the same frontmatter schema as published posts, with
  `draft: true`.

## Frontmatter

```mdx
---
title: "How TCP Works"
description: "One or two sentences for listings, SEO, RSS, and clean Markdown. State the concrete promise."
pubDate: 2026-12-18
updatedDate: 2026-12-20   # optional
tags: ["networking", "systems", "tcp"]
draft: false
---
```

- Required: `title`, `description`, `pubDate` (`YYYY-MM-DD`; schema uses
  `z.coerce.date()` in `src/content.config.ts`).
- Optional: `updatedDate` (same date format), `tags` (defaults `[]`).
- `draft` defaults to **`true`**. Published posts in `src/content/blogs/` must
  explicitly set `draft: false`; the promotion script does this for drafts.
- Tags are lowercase; reuse existing ones where natural: `networking`,
  `systems`, `tcp`, `backend`, `go`, `devops`, `linux`, `typescript`, `rag`,
  `ai`. There are no tag archive pages; tags render as labels.
- Do not add new frontmatter fields without updating the schema in
  `src/content.config.ts` (both the `blogs` and `drafts` collections share it).

## Editorial style

- Technical deep-dive: curious, direct, plain English; explain *why* before
  *how*; first person only where natural.
- **Do not put a `# H1` in the body** — the page renders `title` as the only
  `H1`. Start directly with intro paragraphs. The clean Markdown export adds a
  standalone `# Title` for agents.
- Open with 1–3 short paragraphs framing the real problem or question.
- Use `##` for main sections and `###` for sub-concepts; these feed the
  automatic TOC (desktop sticky sidebar + mobile `<details>`).
- Prefer concrete examples and numbers (`seq = 1001`, `ack = 1006`,
  `10,000 threads`, measured before/after numbers) over vague claims.
- Include practical commands, runnable code snippets, or a small worked example
  when it helps. Code must be accurate and reasonably formatted.
- Use a `<Note>` callout sparingly for caveats, mental models, or deeper notes.
- End with `## Takeaways` containing 5–8 crisp bullets; a short closing line
  afterward is fine.
- Avoid hype, emojis, filler transitions, invented metrics/benchmarks, fake
  quotes, and fabricated sources. Verify facts and URLs.
- Use US English (`behavior`, `optimized`, `color`) to match existing copy.
- Internal links use trailing slashes: `/blogs/`, `/blogs/<slug>/`,
  `/projects/`, `/about/`.

## MDX components and code

Available MDX components (relative imports from the article file):

```mdx
import Note from '../../components/mdx/Note.astro';
import TcpHandshakeDemo from '../../components/TcpHandshakeDemo.astro';
```

- `<Note>…</Note>` — blue-bordered callout; optional
  `<Note label="Mental model">…</Note>`.
- `<TcpHandshakeDemo />` — animated SVG explainer (see `docs/diagrams.md`).
- New reusable MDX components go in `src/components/mdx/` (or
  `src/components/` if used by pages too).
- MDX parses raw `<` and `{` as JSX; wrap comparisons/operators/snippets in
  backticks or fenced code blocks.
- Fenced code blocks use explicit language tags (`go`, `bash`, `typescript`,
  `text`). Shiki highlights automatically (themes are custom — don't add
  highlight-specific markup). Wrapping is disabled; keep lines readable
  (~80–90 columns max) so horizontal scroll is rare.

### Clean Markdown export rules

Every visible article is also generated as `/blogs/<slug>.md` for agents and AI
tools. Keep the article readable when MDX-only syntax is removed:

- `import` lines are stripped.
- `<Note>` becomes a Markdown blockquote, with the label in bold when present.
- Interactive diagrams are replaced by the fallback description in
  `COMPONENT_DESCRIPTIONS` in `src/lib/articles.ts`, plus a link to the online
  article. When adding a reusable diagram/component, add its description there
  and document the diagram in `docs/diagrams.md`.
- Unknown self-closing components get a generic readable fallback; remaining
  wrapper tags are stripped while keeping their content.
- Fenced code blocks are preserved untouched.

Keep code examples in fenced code blocks so they survive the clean Markdown
export. Do not write MDX-only JSX expressions or component props that are
essential to understanding the article.

## Preview and verify drafts

Local dev includes drafts automatically:

```bash
pnpm dev             # drafts appear under /blogs/<slug>/ and /blogs/<slug>.md
pnpm test            # unit tests for visibility, Markdown, llms, AI links, promotion
pnpm check           # 0 errors / warnings
pnpm build:drafts    # production-like preview build that includes drafts
pnpm preview         # serve the last build
```

Preview URLs:

- HTML: `/blogs/<slug>/`
- Clean Markdown: `/blogs/<slug>.md`
- Agent index: `/llms.txt` and `/llms-full.txt`

Draft preview pages keep Copy Markdown available but hide external AI deep links
against unpublished URLs. `pnpm build` (without preview mode) always excludes
drafts from routes, listings, RSS, sitemap, Markdown, and llms endpoints.

Check metadata/OG title, TOC entries, code colors in light + dark, mobile layout
at 320/390px, links, and the generated Markdown. See `docs/qa-checklist.md`.

## Publishing — explicit approval only

Never publish until the user gives explicit permission for that specific
article. Publication is a promotion step, not a frontmatter edit inside
`drafts/`:

```bash
pnpm publish:article <slug>
```

The script:

- validates the slug and `drafts/<slug>/article.mdx` frontmatter (`draft: true`)
- refuses to overwrite an existing published post
- moves `article.mdx` to `src/content/blogs/<slug>.mdx`
- changes frontmatter to `draft: false`
- leaves `brief.md` and `sources.md` in `drafts/<slug>/` as provenance

Then run `pnpm test`, `pnpm check`, and `pnpm build`. Do not commit, push to
`main`, or deploy without explicit approval — every push to `main` deploys the
live site.

Publishing exposes the article automatically on:

- `/blogs/<slug>/` HTML page, with `<link rel="alternate" type="text/markdown">`
  and `<link rel="describedby" href="/llms.txt">`
- `/blogs/<slug>.md` clean Markdown
- `/llms.txt` and `/llms-full.txt`
- RSS feed and sitemap
- the top-of-article "Ask AI about this post" actions

## When to update `spec.md`

Root `spec.md` is the product/design/architecture spec. Update it — and the
relevant docs — only when the *system* changes: schema, routes, workflow,
design tokens, new reusable component/diagram, machine-readable surfaces, or
deployment. An ordinary article changes only its draft workspace and, after
approval, its published file.
