# Portfolio Content & Pages

## Projects — `src/data/projects.ts`

All project cards on `/` and `/projects/` come from this array.

**Current featured projects (keep these; do not re-add `just-go`):**

1. `portcheck` — Go CLI for local TCP port availability/connectivity checks
2. `semantic-books` — TypeScript/Bun/Next.js/Hono semantic book discovery with
   LanceDB hybrid retrieval
3. `citeRAG` — TypeScript inspectable local RAG learning lab
4. `linux-for-devops` — hands-on Linux/DevOps course (has `live` URL)

Fields: `slug`, `index` (`01`–`04`), `title`, `kind`, `description`,
`outcomes[]` (2–3 concrete bullets), `stack[]`, `repo`, optional `live`,
`featured`.

- Keep claims factual and specific (tools, numbers, outcomes). Do not invent
  stars, user counts, benchmarks, or features.
- Use real GitHub/live URLs. Background `rel="noopener noreferrer"` and
  new-tab behavior are handled in `ProjectCard.astro`.
- No `/projects/[slug]` case-study routes exist; don't add them unless asked.

## Identity, bio, socials, toolbox — `src/data/site.ts`

Single source of truth for: name, handle (`0xengr`), role (`Software Developer`),
email (`mohammadamaan1105@gmail.com`), URL, repo, title/description, lead, short
bio, the 0x story, interests, social links, focus areas, toolbox.

- Edit `site.ts` rather than duplicating strings in pages.
- **Intentionally omitted until the user provides them:** location and resume.
  Do not invent a location, resume PDF, availability status, or new socials.
- When changing name/role/email/socials, check:
  - `src/layouts/BaseLayout.astro` — JSON-LD Person schema, default title/meta,
    OG/Twitter tags
  - `public/og-image.png` — static 1200×630 card containing name/role/URL;
    regenerate or ask the user for a new image
  - `public/robots.txt` sitemap URL, `src/pages/blog.astro` canonical,
    `src/data/site.ts` `url`/`repo` (for domain changes see `docs/deployment.md`)
  - `README.md` / `spec.md` if core facts change

## Assets — `public/`

- `avatar.png` — original uploaded transparent illustration
- `avatar-512.png` — optimized portrait used on pages
- `favicon.ico`, `favicon-32x32.png`, `icon-192.png`, `icon-512.png`,
  `apple-touch-icon.png` — avatar composited on a dark tile
- `og-image.png` — static 1200×630 dark social card with orange accent
- `site.webmanifest`, `robots.txt`

Do not replace assets unless the user supplies new ones. If the avatar changes,
re-derive icons + OG image and test the light/dark tile behavior
(`docs/design-system.md`). See `README.md` for asset details.

## Pages & components map

| File | Purpose |
|---|---|
| `src/layouts/BaseLayout.astro` | HTML shell, SEO/OG/Twitter meta, canonical, JSON-LD, theme boot script, Header/Footer |
| `src/components/Header.astro` | Brand wordmark + blinking cursor, desktop nav (`Projects`, `Blogs`, `About`), mobile `<details>` nav, theme toggle |
| `src/components/ThemeToggle.astro` | Theme toggle + View Transition reveal + icon animation |
| `src/components/Footer.astro` | Brand, links, copyright, email |
| `src/components/ProjectCard.astro` | Project card markup |
| `src/components/PostCard.astro` | Blog card (normal + `featured` variant) |
| `src/components/EmailCopy.astro` | Mailto link + copy-to-clipboard button |
| `src/components/SectionHeading.astro` | Numbered section heading with optional "view all" link |
| `src/components/TcpHandshakeDemo.astro` | Reference animated diagram |
| `src/components/mdx/Note.astro` | MDX callout |
| `src/pages/index.astro` | Home |
| `src/pages/projects.astro` | Projects list |
| `src/pages/about.astro` | About, focus areas, toolbox, contact |
| `src/pages/blogs/index.astro` | Blog listing |
| `src/pages/blogs/[slug].astro` | Post renderer + TOC + metadata |
| `src/pages/blog.astro` | Static meta-refresh redirect `/blog` → `/blogs/` (noindex) |
| `src/pages/404.astro` | Styled 404 (noindex) |
| `src/pages/rss.xml.ts` | RSS feed from published posts |
| `src/lib/posts.ts` | Post sorting, dates, reading time, post URLs |
| `src/content.config.ts` | Zod frontmatter schema + glob loader |
| `src/styles/global.css` | Tokens, base, components, prose, demo, theme transition |
| `src/themes/*.json` | Shiki light/dark themes |

## Adding a page or feature

- New top-level page: create in `src/pages/`, wrap in `BaseLayout` with unique
  `title` + `description`; add to `Header.astro` `navItems` only if it belongs in
  nav. Sitemap includes it automatically; RSS covers `blogs` only.
- New route should follow existing section/card styles and the rules in
  `docs/design-system.md`.
- **Not present by default — do not add without explicit request:** search,
  comments, analytics, newsletter, contact form, CMS, auth, or alternative
  theme-toggle systems.
