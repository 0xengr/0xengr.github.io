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
- Working title: How Rack Systems Work
- Working slug: how-rack-systems-work
- Topic: How modern server racks work, from physical layout and power to cooling, cabling, and operational reliability.
- Angle / thesis: Explain racks as an engineered system where physical layout, power delivery, airflow, and cable management directly shape reliability and failure modes — not just a metal box that holds servers.
- Audience: Software, backend, and systems engineers who know software well but want a practical understanding of data-center and rack fundamentals.
- Must-answer questions:
  1. What is a rack, and what do rack units (U), mounting rails, and form factors actually define?
  2. How do power distribution units, power budgets, redundant feeds, and circuit limits work inside a rack?
  3. How do airflow, front-to-back cooling, hot/cold aisles, containment, and fan behavior affect equipment health?
  4. How should cables be organized, labeled, and routed so they stay reliable and serviceable?
  5. What failure modes and operational checks should an engineer understand when responsible for services running in racks?
- Non-goals: Do not turn this into a vendor buying guide or a general data-center history article.
- Target length: ~4,000–6,000 words (adjust if the sources suggest otherwise).
- Suggested tags: ["systems", "networking", "infrastructure"] — reuse existing tags where natural.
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
- Create drafts/how-rack-systems-work/ with:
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
- Preview /blogs/how-rack-systems-work/ and /blogs/how-rack-systems-work.md.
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
