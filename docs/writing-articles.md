# Writing Blog Articles

Posts are MDX files in `src/content/blogs/`. The filename without extension is
the URL slug:

```text
src/content/blogs/<kebab-case-slug>.mdx  →  /blogs/<kebab-case-slug>/
```

Use `src/content/blogs/how-tcp-works.mdx` as the reference article.

## Steps

1. **Choose a short kebab-case slug** (`how-tls-handshake-works.mdx`,
   `go-scheduler-explained.mdx`). Avoid dates or mutable words in URLs.

2. **Create the MDX file with this frontmatter:**

   ```mdx
   ---
   title: "How TCP Works"
   description: "One or two sentences for listings, SEO, and RSS. State the concrete promise of the article."
   pubDate: 2026-12-18
   updatedDate: 2026-12-20   # optional
   tags: ["networking", "systems", "tcp"]
   draft: false
   ---
   ```

   - Required: `title`, `description`, `pubDate` (`YYYY-MM-DD`; schema uses
     `z.coerce.date()` in `src/content.config.ts`).
   - Optional: `updatedDate` (same date format), `tags` (defaults `[]`),
     `draft` (defaults `false`).
   - Tags are lowercase; reuse existing ones where natural: `networking`,
     `systems`, `tcp`, `backend`, `go`, `devops`, `linux`, `typescript`, `rag`,
     `ai`. There are no tag archive pages; tags render as labels.
   - `draft: true` removes the post from routes, listings, RSS, and sitemap.
     Set it to `false` to preview.
   - Do not add new frontmatter fields without updating the schema in
     `src/content.config.ts` (and the UI if displayed).

3. **Do not put a `# H1` in the body** — the page renders `title` as the only
   `H1`. Start directly with intro paragraphs.

4. **Follow the editorial style** (reference: `how-tcp-works.mdx`):

   - Technical deep-dive: curious, direct, plain English; explain *why* before
     *how*; first person only where natural.
   - Open with 1–3 short paragraphs framing the real problem or question.
   - Use `##` for main sections and `###` for sub-concepts; these feed the
     automatic TOC (desktop sticky sidebar + mobile `<details>`).
   - Prefer concrete examples and numbers (`seq = 1001`, `ack = 1006`,
     `10,000 threads`, measured before/after numbers) over vague claims.
   - Include practical commands, runnable code snippets, or a small worked
     example when it helps. Code must be accurate and reasonably formatted.
   - Use a `<Note>` callout sparingly for caveats, mental models, or deeper
     notes.
   - End with `## Takeaways` containing 5–8 crisp bullets; a short closing line
     afterward is fine.
   - Avoid hype, emojis, filler transitions, invented metrics/benchmarks, fake
     quotes, and fabricated sources. Verify facts and URLs.
   - Use US English (`behavior`, `optimized`, `color`) to match existing copy.
   - Internal links use trailing slashes: `/blogs/`, `/blogs/<slug>/`,
     `/projects/`, `/about/`.

5. **Available MDX components** (relative imports from `src/content/blogs/`):

   ```mdx
   import Note from '../../components/mdx/Note.astro';
   import TcpHandshakeDemo from '../../components/TcpHandshakeDemo.astro';
   ```

   - `<Note>…</Note>` — blue-bordered callout; optional
     `<Note label="Mental model">…</Note>`.
   - `<TcpHandshakeDemo />` — animated SVG explainer (see `docs/diagrams.md`).
   - New reusable MDX components go in `src/components/mdx/`.
   - MDX parses raw `<` and `{` as JSX; wrap comparisons/operators/snippets in
     backticks or fenced code blocks.

6. **Code blocks:** use fenced blocks with explicit language tags (`go`, `bash`,
   `typescript`, `text`). Shiki highlights automatically (themes are custom —
   don't add highlight-specific markup). Wrapping is disabled; keep lines
   readable (~80–90 columns max) so horizontal scroll is rare.

7. **Verify before finishing:**

   ```bash
   pnpm check     # 0 errors
   pnpm build     # post route generated
   pnpm preview   # visually check /blogs/<slug>/
   ```

   Check: metadata/OG title, TOC entries, code colors in light + dark, mobile
   layout at 320/390px, links, and RSS inclusion when not a draft. See
   `docs/qa-checklist.md`.
