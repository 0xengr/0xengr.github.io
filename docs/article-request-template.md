# Article Request Template

Copy one of the prompts below into your agent, replace the `<...>`
placeholders, and invoke the project skill `write-article`. The agent follows
`.agents/skills/write-article/SKILL.md`: it creates `drafts/<slug>/`, verifies
the draft locally, and stops for your review without publishing.

## Fill-in guide

- **Working slug:** lowercase kebab-case; it becomes the URL
  `/blogs/<slug>/` and `/blogs/<slug>.md`. Omit it and the agent can propose one.
- **Angle / thesis:** the specific argument or promise of the article, not just
  the topic. This keeps the draft from becoming a generic overview.
- **Must-answer questions:** 3–6 concrete questions the article should satisfy.
- **Non-goals:** topics or tangents to leave out.
- **Primary resources:** paste URLs, titles, notes, or local file paths. For
  long PDFs/local files, add the key excerpts or sections the agent should read.
- **Research policy:** say whether the agent may research gaps or must use only
  your sources. Any external source must be recorded in `sources.md`.
- **Diagram:** default is none. If you want an interactive explainer, say so and
  let the agent check `docs/diagrams.md` first.
- **Stop condition:** always keep the "do not publish" instruction. Publishing
  happens only after your explicit approval and `pnpm publish:article <slug>`.

## Full request prompt

```text
Use the write-article skill to draft a new article for 0xengr.github.io.

## Assignment
- Working title: <Title>
- Working slug: <kebab-case-slug>
- Topic: <One or two sentences describing the subject.>
- Angle / thesis: <The specific argument or promise of the article.>
- Audience: <Who the article is for and what they already know.>
- Must-answer questions:
  1. <Question 1>
  2. <Question 2>
  3. <Question 3>
- Non-goals: <What to avoid or leave out.>
- Target length: <e.g. ~4,000–6,000 words, or "use your judgment">.
- Suggested tags: [<tag-1>, <tag-2>] — reuse existing tags where natural.
- Description: <Draft a concise 1–2 sentence description, or provide one.>
- pubDate: <YYYY-MM-DD, or "use today's date">
- Interactive diagram: <None, or describe the diagram you want; follow docs/diagrams.md.>

## Primary resources
Replace these with the resources you prepared:
- [<Source title>](<url>) — <what it supports>
- [<Source title>](<url>) — <what it supports>
- Notes / files / local paths: <paths or pasted notes>

## Research policy
- Treat the resources above as primary material.
- <May research gaps / Use only the resources above.>
- Record every external source in sources.md with what it supports and an access date.
- Do not invent facts, numbers, benchmarks, quotes, or URLs. Flag uncertain claims for my review.

## Draft requirements
- Create drafts/<slug>/ with:
  - brief.md
  - sources.md
  - article.mdx
- Use drafts/_template/ as the starting shape.
- Follow AGENTS.md, docs/writing-articles.md, and docs/diagrams.md if relevant.
- article.mdx frontmatter must set draft: true.
- Do not add a body H1; use ## and ### headings and end with ## Takeaways.
- Do not edit root spec.md for article content.
- Do not create or edit files in src/content/blogs/.
- Do not set draft: false, run pnpm publish:article, commit/push to main, or deploy.

## Verification
- Run pnpm test, pnpm check, and pnpm build:drafts.
- Preview /blogs/<slug>/ and /blogs/<slug>.md.
- Check links, code examples, light/dark rendering, mobile layout, and the clean Markdown export.

## Report back
Tell me:
- draft path
- sources recorded
- open questions or claims needing verification
- checks run
- anything you need from me

Stop after reporting and wait for my review. Do not publish.
```

## Short request prompt

For quick assignments once the full workflow is familiar:

```text
Use write-article to draft an article for 0xengr.github.io.

Title: <Title>
Slug: <kebab-case-slug>
Angle: <Specific argument or promise>
Audience: <Who it is for>
Must answer: <3–6 concrete questions>
Primary sources: <links or paths>
Research gaps when needed and record every source in sources.md.

Create drafts/<slug>/ with brief.md, sources.md, and article.mdx (draft: true).
Run pnpm test, pnpm check, and pnpm build:drafts. Stop and report for my review
— do not publish or edit spec.md.
```

## Filled example

```text
Use the write-article skill to draft a new article for 0xengr.github.io.

## Assignment
- Working title: How RAG Systems Work
- Working slug: how-rag-systems-work
- Topic: How retrieval-augmented generation (RAG) systems work, from document ingestion and retrieval to context assembly, generation, citations, evaluation, and operations.
- Angle / thesis: Explain RAG as an end-to-end retrieval and grounding system where chunking, embeddings, ranking, context assembly, and evaluation decisions determine answer quality — not just "LLM plus vector database".
- Audience: Software, backend, and AI engineers who know application development and want a practical understanding of production RAG fundamentals.
- Must-answer questions:
  1. What problem does RAG solve, and when is it a better fit than fine-tuning or a long-context prompt?
  2. How does ingestion work: parsing, chunking, metadata, embeddings, and index maintenance?
  3. How do retrieval strategies compare — keyword/BM25, vector search, hybrid retrieval, and reranking — and how do you choose?
  4. How are retrieved chunks assembled into context, cited, and passed to the model while controlling cost and latency?
  5. How do you evaluate a RAG system and diagnose common failures such as missing context, stale indexes, poor ranking, and hallucinated citations?
- Non-goals: Do not turn this into a framework comparison or a guide to training foundation models.
- Target length: ~4,000–6,000 words (adjust if the sources suggest otherwise).
- Suggested tags: ["ai", "rag", "backend", "systems"] — reuse existing tags where natural.
- Description: Draft a concise 1–2 sentence description.
- pubDate: Use today's date unless I give another date.
- Interactive diagram: None unless you propose one first; if I approve a diagram, follow docs/diagrams.md.

## Primary resources
- [<Source title>](<url>) — <what it supports>
- [<Source title>](<url>) — <what it supports>
- Notes / files / local paths: <paths or pasted notes>

## Research policy
- Treat the resources above as primary material.
- You may research gaps to verify or fill missing context.
- Record every external source in sources.md with what it supports and an access date.
- Do not invent facts, numbers, benchmarks, quotes, or URLs. Flag uncertain claims for my review.

## Draft requirements
- Create drafts/how-rag-systems-work/ with:
  - brief.md
  - sources.md
  - article.mdx
- Use drafts/_template/ as the starting shape.
- Follow AGENTS.md, docs/writing-articles.md, and docs/diagrams.md if relevant.
- article.mdx frontmatter must set draft: true.
- Do not add a body H1; use ## and ### headings and end with ## Takeaways.
- Do not edit root spec.md for article content.
- Do not create or edit files in src/content/blogs/.
- Do not set draft: false, run pnpm publish:article, commit/push to main, or deploy.

## Verification
- Run pnpm test, pnpm check, and pnpm build:drafts.
- Preview /blogs/how-rag-systems-work/ and /blogs/how-rag-systems-work.md.
- Check links, code examples, light/dark rendering, mobile layout, and the clean Markdown export.

## Report back
Tell me:
- draft path
- sources recorded
- open questions or claims needing verification
- checks run
- anything you need from me

Stop after reporting and wait for my review. Do not publish.
```
