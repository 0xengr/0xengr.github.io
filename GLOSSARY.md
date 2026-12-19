# 0xengr.github.io

Personal portfolio and engineering blog for Mohammad Aman (0xengr).

## Language

**Theme**:
The resolved light or dark appearance applied to the document. The live **Theme** is the source for theme controls.
_Avoid_: Mode, color mode

**Theme preference**:
A visitor's explicit choice of **Theme**, kept across visits. When no valid **Theme preference** exists, the **System color scheme** decides the initial **Theme**.
_Avoid_: Theme setting, stored theme

**System color scheme**:
The light or dark appearance requested by the visitor's operating system. It is consulted only when the initial **Theme** is resolved, not when it changes later.
_Avoid_: OS theme, system theme

## Writing

**Article brief**:
The per-article statement of topic, angle, audience, must-answer questions, constraints, and acceptance criteria. An **Article brief** stays with its **Draft** and is not the product specification.
_Avoid_: Article spec, brief spec

**Draft**:
An article workspace under construction. A **Draft** is visible in local previews but never on production surfaces before **Promotion**.
_Avoid_: Unpublished post, draft post

**Published post**:
A **Draft** after **Promotion**. A **Published post** is the source for the HTML article, **Article Markdown**, feed, sitemap, and agent-readable indexes.
_Avoid_: Live post, final draft

**Promotion**:
The explicit, user-approved step that turns a **Draft** into a **Published post**.
_Avoid_: Publishing, deploy

**Article Markdown**:
The clean Markdown rendering of an article, generated from the article for agents and AI tools rather than maintained by hand.
_Avoid_: Raw MDX, AI copy

**Article sources**:
The provided and researched references recorded alongside an **Article brief** to support claims and preserve provenance.
_Avoid_: Citations, references alone
