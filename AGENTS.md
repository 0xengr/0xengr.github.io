# AGENTS.md — Project Rules for AI Agents

This is the single source of truth for any AI coding agent working in this
repository (OpenCode, Codex, Claude Code, Cursor, Copilot, etc.).

Read this file first, then `spec.md` for full design/product context and
`README.md` for authoring/deployment basics.

---

## 1. Project at a glance

- **Owner:** Mohammad Aman (`0xengr`) — Software Developer
- **Live site:** https://0xengr.github.io
- **Repo:** `0xengr/0xengr.github.io` (GitHub user site)
- **Stack:** Astro 7 (static) · Tailwind CSS v4 (`@tailwindcss/vite`) · MDX
  content collections · Shiki (custom dual themes) · pnpm
- **Deploy:** GitHub Actions → GitHub Pages on push to `main`
- **Personality:** minimal "Terminal Mono" theme inspired by the PlanetScale
  engineering blog: system monospace, flat bordered surfaces, orange accent,
  custom syntax colors, hand-built SVG concept animations.

**Never redesign the site or add major features unless the user explicitly
asks.** Default to small, focused, consistent changes.

---

## 2. Non-negotiable design rules

These define the site's identity. Preserve them unless the user explicitly
requests a change.

### Typography
- **Everything uses the system monospace stack** (via `--font-mono-stack` in
  `src/styles/global.css`):
  `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`
- **Do not add webfonts / Google Fonts / @fontsource** unless asked.
- `h1` / page titles: bold, 2px–3px orange left border, tight tracking.
- `h2`: bold with a subtle gray underline (`text-underline-offset: 4–5px`).
- Body copy line-height ~1.65–1.8; article prose capped around `70ch`.

### Colors — light / dark tokens (`src/styles/global.css`)
| Token | Light | Dark |
|---|---|---|
| `--bg` | `#fafafa` | `#111111` |
| `--panel` | `#f1f1f1` | `#1a1a1a` |
| `--code-bg` | `#ebebeb` | `#1a1a1a` |
| `--ink` | `#111111` | `#fafafa` |
| `--text` | `#2b2b2b` | `#e1e1e1` |
| `--muted` | `#616161` | `#c1c1c1` |
| `--subtle` | `#818181` | `#818181` |
| `--line` | `#e1e1e1` | `#2b2b2b` |
| `--line-strong` | `#c1c1c1` | `#414141` |
| `--orange` | `#f35815` | `#f35815` |
| `--orange-soft` | `#ffe8d8` | `#3c1403` |
| `--blue` | `#0b6ec5` | `#73c7f9` |
| `--green` | `#13862e` | `#75db8c` |
| `--purple` | `#5e49af` | `#b7a5fb` |
| `--yellow` | `#a78103` | `#f2b600` |
| `--red` | `#d92038` | `#ff7082` |

- Use CSS variables (`var(--bg)`, `var(--orange)`, etc.) — never hardcode hex
  values in components/SVGs.
- Keep `:root`, `html.dark`, `@theme inline`, `spec.md` and this table in sync
  if tokens ever change.
- Dark mode is `html.dark` + `localStorage("theme")` + no-flash inline boot
  script in `BaseLayout.astro`; system preference fallback.
- **Theme switch animation:** `ThemeToggle.astro` uses the View Transitions API
  for a circular `clip-path` reveal from the button. Keep the
  `::view-transition-*` rules, `.theme-vt` (suppresses per-element transitions
  during snapshots), `.theme-transition` fallback, and the rotating icon
  cross-fade. Do not replace with a simple instant class toggle. Must stay
  instant under `prefers-reduced-motion`.
- **Theme-aware avatar tile:**
  - Dark: white face on `#111111` tile (`--avatar-bg`, `--avatar-blend: normal`).
  - Light: `#f1f1f1` tile + `mix-blend-mode: multiply` so the transparent PNG
    renders as black ink line-art (`--avatar-blend: multiply`).
  - Do not remove `isolation: isolate` on `.avatar-tile`; it scopes the blend.
  - Do not replace the avatar with the GitHub avatar or a stock image.

### Shape, surfaces, components
- Square corners (0–2px max), 1px borders, dashed dividers; **no drop shadows,
  gradients, glassmorphism, or large rounded cards**.
- Buttons: compact monospace `.btn` (outline) / `.btn-primary` (orange).
- Tags: bracketed text `.tag` → `[Go]`, not pill badges.
- Links: blue underline; hover orange.
- Cards: flat bordered; hover border orange + background panel.
- Signature details: orange `|` nav separators; blinking orange cursor after
  `0xengr` (disabled for reduced motion); section indices `01`, `02`, `03`.
- CSS lives in `src/styles/global.css`. Base rules are in `@layer base`,
  component/prose rules in `@layer components` so Tailwind utilities override
  them. If adding CSS, put component rules inside the existing
  `@layer components { ... }` block — **do not append unlayered CSS** (it would
  beat Tailwind utility classes such as `mt-*`).

### Code highlighting (Shiki)
- Built-in Astro Shiki with **custom themes**:
  `src/themes/planetscale-light.json` and `planetscale-dark.json`, configured in
  `astro.config.mjs` under `markdown.shikiConfig.themes`.
- Do not switch to Prism, highlight.js, or an off-the-shelf Shiki theme.
- Token palette: keywords `#f35815`, strings `#13862e`/`#75db8c`, functions
  `#5e49af`/`#b7a5fb`, variables/packages `#a78103`/`#f2b600`, builtins
  `#0b6ec5`/`#73c7f9`, numbers `#d92038`/`#ff7082`, punctuation
  `#616161`/`#c1c1c1`, comments muted italic.
- Dark-theme CSS overrides live in `global.css` under `.prose pre.astro-code`.
  When updating token colors, edit both JSON files and keep light/dark in sync.

### Motion
- **No animation libraries** (no GSAP, Framer Motion, Lottie, Rive, Three.js,
  canvas/WebGL scenes, or iframes for diagrams) unless the user explicitly asks.
- Use vanilla JS + inline SVG + `requestAnimationFrame` + hand-written easing,
  as in `src/components/TcpHandshakeDemo.astro`.
- All animations must pause off-screen (`IntersectionObserver`) and on hidden
  tabs, and must respect `prefers-reduced-motion` by rendering a complete static
  final state (which should also be the default HTML state without JS).
- No client framework: only small vanilla scripts (theme toggle, email copy,
  diagrams). Do not introduce React/Vue/Svelte.

---

## 3. How to write a new blog article

Posts are MDX files in `src/content/blogs/`. The filename without extension is
the URL slug:

```text
src/content/blogs/<kebab-case-slug>.mdx  →  /blogs/<kebab-case-slug>/
```

Use `src/content/blogs/how-tcp-works.mdx` as the reference article.

### Step-by-step

1. **Pick a clear kebab-case slug** (e.g. `how-tls-handshake-works.mdx`,
   `go-scheduler-explained.mdx`). Keep URLs short and permanent.
2. **Create the MDX file** with this exact frontmatter:

   ```mdx
   ---
   title: "How TCP Works"
   description: "One or two sentences used for listings, SEO, and RSS. Explain the promise of the article concretely."
   pubDate: 2026-12-18
   updatedDate: 2026-12-20   # optional
   tags: ["networking", "systems", "tcp"]
   draft: false
   ---
   ```

   - `title`, `description`, `pubDate` are required.
   - `pubDate` / `updatedDate` are ISO `YYYY-MM-DD`; schema uses
     `z.coerce.date()` in `src/content.config.ts`.
   - `tags` is a lowercase array; reuse existing tags where natural
     (`networking`, `systems`, `tcp`, `backend`, `go`, `devops`, `linux`,
     `typescript`, `rag`, `ai`). No tag pages exist yet; tags display as labels.
   - `draft: true` hides the post from routes, listings, RSS, and sitemap.
   - **Do not add new frontmatter fields without updating the schema** in
     `src/content.config.ts` (and `PostCard`/`[slug].astro` if displayed).

3. **Do not write a `# H1` in the body.** The page renders `title` as the only
   `H1`. Start directly with the intro paragraphs.

4. **Follow the editorial style:**
   - Technical deep-dive tone: curious, direct, plain English, first-person only
     where natural. Explain *why* before *how*.
   - Open with 1–3 short paragraphs framing the real problem, then explore it
     from first principles.
   - Use `##` for main sections and `###` for sub-concepts. These feed the
     automatic table of contents (desktop sticky sidebar + mobile `<details>`).
   - Prefer concrete examples and numbers (`seq = 1001`, `ack = 1006`,
     `10,000 threads`, before/after benchmarks) over vague statements.
   - Include practical commands, runnable code, or a small worked example where
     helpful. Keep code accurate and reasonably formatted (~80–90 cols max;
     code blocks scroll horizontally, no wrapping).
   - Use a short `<Note>` callout sparingly for caveats, mental models, or
     "go deeper" notes.
   - End with a `## Takeaways` section: 5–8 crisp bullets summarizing the core
     mental model. A short closing line after the list is fine.
   - Avoid marketing hype, emojis, filler transitions, invented metrics, fake
     quotes, and fabricated sources. Verify factual claims and URLs.
   - Prefer US English spelling (`behavior`, `optimized`, `color`) to match the
     existing site copy.
   - Internal links use trailing slashes: `/blogs/`, `/blogs/<slug>/`,
     `/projects/`, `/about/`.

5. **Available MDX components** (import with relative paths from
   `src/content/blogs/`):

   ```mdx
   import Note from '../../components/mdx/Note.astro';
   import TcpHandshakeDemo from '../../components/TcpHandshakeDemo.astro';
   ```

   - `<Note>...</Note>` — blue-bordered callout with label. Optional custom
     label: `<Note label="Mental model">...</Note>`.
   - `<TcpHandshakeDemo />` — animated SVG explainer (see section 4).
   - Other custom components can be added to `src/components/mdx/` when needed.
   - Because this is MDX, raw `<` or `{` in prose can be parsed as JSX. Wrap
     comparisons/operators/code in backticks or fenced code blocks.

6. **Code blocks:** use fenced blocks with a language tag
   (` ```go `, ` ```bash `, ` ```typescript `, ` ```text `). Shiki highlights
   automatically. Keep comments inside code short; they render muted italic.

7. **Verify before finishing:**

   ```bash
   pnpm check     # 0 errors
   pnpm build     # post route generated
   pnpm preview   # check /blogs/<slug>/ in browser
   ```

   Check: title/meta/OG, TOC headings, code colors in light + dark, mobile
   layout at 320/390px, links, and RSS entry. Drafts are intentionally not built
   in production preview; set `draft: false` when ready to view.

---

## 4. How to create a new diagram / interactive illustration

Use `src/components/TcpHandshakeDemo.astro` as the canonical template. Every
concept diagram should look and behave like it belongs to this site.

### Visual & technical spec
- **Inline SVG** built in an Astro component; styles in `global.css` under
  `@layer components` using `.tcp-demo`-style scoped classes. No image/GIF/video,
  no external libraries, no iframes.
- **Theme-aware via CSS variables only**: `var(--ink)`, `var(--text)`,
  `var(--muted)`, `var(--subtle)`, `var(--bg)`, `var(--panel)`,
  `var(--line)`, `var(--line-strong)`, `var(--orange)`, `var(--blue)`,
  `var(--green)`. Never hardcode colors so light/dark works automatically.
- **Two responsive SVG layouts sharing one animation loop:**
  - Mobile viewBox ≈ `320×460` (or similar narrow width) with larger relative
    type and shorter labels.
  - Desktop viewBox ≈ `760×440` with full labels.
  - CSS swaps them at `720px` (`display: none/block`); no horizontal scroll,
    no `min-width` forcing overflow; verify at 320px, 390px, 768px, 1280px.
  - Duplicate `data-*` hooks in both SVGs; JS iterates all matching nodes and
    keys animation steps by `data-msg` step numbers, not DOM order.
- **Wrapper structure:**
  - `.tcp-demo` figure with `.demo-head` (orange `interactive` kicker +
    one-line status), `.demo-canvas` containing SVG(s), `<ol class="tcp-steps">`
    legend, and `<figcaption class="demo-caption">`.
  - Use a short title/status + 5-step legend + explanatory caption; caption
    should explain the concept on its own for readers who skip animation.
- **Animation runtime rules:**
  - `requestAnimationFrame` loop with hand-written easing (e.g. smoothstep /
    ease-in-out cubic); no CSS animation libraries.
  - `IntersectionObserver` on the component root pauses off-screen; listen to
    `document.visibilitychange`; respect `matchMedia("(prefers-reduced-motion: reduce)")`.
  - Default HTML/no-JS/reduced-motion state must be a **complete static diagram**
    (all messages, labels and final states visible, dots hidden). JS hides/stages
    pending steps when animating.
  - Example: per-message groups `.msg.msg-orange|msg-blue|msg-green` with
    `.msg-line`, `.msg-head`, `.msg-dot`, `.msg-label`, `.msg-sub`; state
    `<tspan data-client-state>` / `data-server-state`.
  - Pause animations when tab hidden; cancel RAF on cleanup/change.
- **Accessibility:**
  - SVG has `role="img"` and unique `<title>` + `<desc>` ids per layout
    (desktop and mobile ids must differ because both SVGs are in the DOM).
  - Step legend is real `<ol>`/`<li>` text; don't rely on color alone to convey
    state. Decorative elements `aria-hidden`.
  - Reduced motion renders complete static state with no pulsing cursor.
- **Geometry checks:** on mobile viewBox keep labels within the viewBox, avoid
  clipping long labels; shorten sublabels if needed rather than shrinking font
  below readability. Test element widths and `scrollWidth - clientWidth === 0`
  at 320px and 390px.
- **If the diagram is used in a new article**, import it in the MDX file:
  `import MyDemo from '../../components/MyDemo.astro';` then `<MyDemo />`.
- **Docs:** update `spec.md` §3.5 / §8 when adding a new reusable explainer.

---

## 5. How to update portfolio content

### Projects — `src/data/projects.ts`
- All project cards on `/` and `/projects/` come from this array. Current
  featured projects (do not re-add `just-go`):
  1. `portcheck` — Go CLI for local TCP port availability/connectivity
  2. `semantic-books` — TypeScript/Bun/Next.js/Hono semantic book discovery with
     LanceDB hybrid retrieval
  3. `citeRAG` — TypeScript inspectable local RAG learning lab
  4. `linux-for-devops` — hands-on Linux course (has `live` URL)
- Fields: `slug`, `index` (`01`–`04`), `title`, `kind`, `description`,
  `outcomes[]` (2–3 concrete bullets), `stack[]`, `repo`, optional `live`,
  `featured`.
- Keep claims factual and specific (numbers, tools, outcomes). Do not invent
  stars, users, metrics, or features. Link to real GitHub/live URLs; external
  links open in new tab with `rel="noopener noreferrer"` (handled in
  `ProjectCard.astro`).
- No `/projects/[slug]` case-study pages exist; don't add them unless asked.

### Identity, bio, socials, focus areas, toolbox — `src/data/site.ts`
- Single source of truth: name, handle (`0xengr`), role (`Software Developer`),
  email (`mohammadamaan1105@gmail.com`), URL, repo, title/description, lead,
  short bio, the 0x story, interests, social links, focus areas, toolbox.
- Edit `site.ts` instead of duplicating strings across pages.
- Location and resume are intentionally omitted until the user provides them.
  Do not invent a location, resume PDF, availability status, or new socials.
- When changing role/name/email/socials, check:
  `BaseLayout.astro` JSON-LD/OG metadata, `public/og-image.png` (static image
  contains name/role/URL — regenerate or ask user), `public/robots.txt`,
  `src/pages/blog.astro` canonical URL, and `README.md`/`spec.md` if relevant.

### Assets — `public/`
- `avatar.png` (original uploaded transparent illustration),
  `avatar-512.png` (used on pages), `favicon.ico`, `favicon-32x32.png`,
  `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `og-image.png`
  (1200×630 dark card with orange accent), `site.webmanifest`, `robots.txt`.
- Favicons/icons are composited on a dark tile. Do not replace assets unless the
  user supplies new ones; if avatar changes, re-derive icons + OG image and test
  both light/dark tile behavior.

### Pages & shared components
| File | Purpose |
|---|---|
| `src/layouts/BaseLayout.astro` | HTML shell, SEO/OG/Twitter meta, canonical, JSON-LD, theme boot script, Header/Footer |
| `src/components/Header.astro` | Brand wordmark + blinking cursor, desktop nav (`Projects`, `Blogs`, `About`), mobile `<details>` nav, theme toggle |
| `src/components/ThemeToggle.astro` | Theme toggle + View Transition reveal + icon animation |
| `src/components/Footer.astro` | Brand, links, copyright, email |
| `src/components/ProjectCard.astro` | Project card markup |
| `src/components/PostCard.astro` | Blog card (normal + `featured` variant) |
| `src/components/EmailCopy.astro` | Mailto link + copy-to-clipboard button |
| `src/components/SectionHeading.astro` | Numbered section header with optional "view all" link |
| `src/components/TcpHandshakeDemo.astro` | Reference animated diagram |
| `src/components/mdx/Note.astro` | MDX callout |
| `src/pages/index.astro` | Home |
| `src/pages/projects.astro` | Projects list |
| `src/pages/about.astro` | About, focus areas, toolbox, contact |
| `src/pages/blogs/index.astro` | Blog listing |
| `src/pages/blogs/[slug].astro` | Post renderer + TOC + metadata |
| `src/pages/blog.astro` | Static meta-refresh redirect `/blog` → `/blogs/` |
| `src/pages/404.astro` | Styled 404 (noindex) |
| `src/pages/rss.xml.ts` | RSS feed from published posts |
| `src/styles/global.css` | Tokens, base, components, prose, demo, theme transition |
| `src/lib/posts.ts` | Post sorting, date formatting, reading time, post URLs |
| `src/content.config.ts` | Zod frontmatter schema + glob loader |
| `src/themes/*.json` | Shiki light/dark themes |
| `astro.config.mjs` | `site`, static output, MDX, sitemap (excludes `/blog/`), Shiki themes, Tailwind Vite plugin |

- Adding a new top-level page: create under `src/pages/`, wrap in `BaseLayout`
  with unique `title` + `description`, add to `Header.astro` `navItems` if it
  should appear in nav, follow existing section/card styles. Sitemap picks it up
  automatically; RSS only covers `blogs`.
- Existing default exclusions (do not add without explicit request): search,
  comments, analytics, newsletter, contact form, CMS, auth, dark/light toggle
  alternatives (theme toggle already exists).

---

## 6. Tech stack, commands, conventions

- **Node:** `>=22.23.4` (CI uses Node 24). **Package manager:** pnpm `12.x`
  (`packageManager` pinned in `package.json`; commit `pnpm-lock.yaml`).
  Do not switch package managers or delete the lockfile.
- **Commands:**
  ```bash
  pnpm install
  pnpm dev       # http://localhost:4321
  pnpm check     # astro check + TypeScript (must be 0 errors)
  pnpm build     # static output → dist/
  pnpm preview   # serve dist/ (Astro preview daemon; stop with `pnpm exec astro preview stop`)
  ```
- **Formatting:** TypeScript single quotes, semicolons, 2-space indentation,
  trailing commas matching existing files; Astro templates use double-quoted
  HTML attributes; CSS 2-space indentation, lowercase hex except existing Shiki
  theme token values. Match surrounding code style; no formatter preference is
  configured beyond existing patterns.
- **Don't edit** generated dirs: `dist/`, `.astro/`, `node_modules/`.
- **Dependencies:** avoid adding packages for small things; this site stays
  deliberately lightweight. No client UI framework or animation library.
- **No external runtime requests:** system fonts only, local assets, inline
  SVGs, no remote scripts/analytics/trackers.
- **TypeScript/Astro:** use typed frontmatter props; avoid `any` unless needed;
  keep scripts `<script>` TypeScript-compatible (Astro processes them).
- **Images:** meaningful `alt`; hero avatar uses `fetchpriority="high"`,
  below-fold/lazy `loading="lazy"`; width/height attributes where practical.
- **SEO:** every page uses `BaseLayout` with `title` + `description`; canonical
  derives from `Astro.site`; blog posts pass `type="article"`, `publishedTime`,
  `tags`; 404/redirect are `noindex`.
- **JSON-LD:** Person schema lives in `BaseLayout.astro`; update sameAs/email if
  `site.ts` changes.

---

## 7. Deployment & repository safety

- **Live deployment is automatic:** pushing to `main` triggers
  `.github/workflows/deploy.yml` → GitHub Pages. **Do not push to `main`,
  force-push, or change Pages settings unless the user explicitly asks or
  approves it.**
- Repo is a user site (`0xengr/0xengr.github.io`) with:
  - `astro.config.mjs`: `site: 'https://0xengr.github.io'`
  - workflow permissions: `contents: read`, `pages: write`, `id-token: write`
  - job: install → `pnpm check` → `pnpm build` → upload `dist/` → deploy-pages
- **Private repo caveat:** GitHub Pages for a **private** repo requires a paid
  GitHub plan (Pro/Team/Enterprise on typical plans). On GitHub Free, making this
  repo private can disable/unpublish the Pages site. If the user makes it
  private, verify `Settings → Pages` and `gh api repos/0xengr/0xengr.github.io/pages`
  still show `status: built`; otherwise keep public or move hosting (e.g.
  Vercel/Cloudflare Pages). Do not change repo visibility or hosting on your own.
- **Pushing workflow files with a `gh` OAuth token:** if push fails with
  "refusing to allow an OAuth App to create or update workflow … without
  `workflow` scope", either use an SSH remote/key or ask the user to run
  `gh auth refresh -s workflow`. Never strip the workflow file from the repo to
  work around it.
- **Custom domain later:** add `public/CNAME`, update `astro.config.mjs` `site`,
  `public/robots.txt` sitemap URL, `src/pages/blog.astro` canonical, and
  `src/data/site.ts` `url`/`repo` as relevant; then configure DNS + Pages.
- **Git hygiene:** check `git status` first; do not discard user changes. Use
  clear imperative commit messages. After deployment (when authorized), monitor
  `gh run list -R 0xengr/0xengr.github.io` until success and verify the live route
  returns 200.

---

## 8. Definition of done / QA checklist

Before you say a change is complete:

- [ ] `pnpm check` passes with **0 errors / 0 warnings**.
- [ ] `pnpm build` succeeds; expected routes exist (`/`, `/projects/`, `/blogs/`,
      `/about/`, post routes, `/rss.xml`, sitemap, `404.html`).
- [ ] Visually checked in **light + dark** (theme toggle + persistence + circular
      reveal; avatar renders correctly in both modes).
- [ ] Checked at **mobile (320px, 390px), tablet (~768px), desktop (1280px+)**;
      no horizontal overflow (`scrollWidth - clientWidth === 0`).
- [ ] **Reduced motion** (`prefers-reduced-motion: reduce`) shows static,
      complete diagrams and instant theme switch.
- [ ] New diagrams: readable labels, all steps animate, past steps dim, states
      update, loop/restart works, no console/page errors.
- [ ] New article: frontmatter valid, slug kebab-case, title/description/OG
      metadata, TOC populated from H2/H3, code blocks colored in both themes,
      local links resolve, RSS includes the post (if not draft).
- [ ] No new trackers, remote fonts/scripts, frameworks, or unnecessary
      dependencies.
- [ ] `AGENTS.md` / `spec.md` / `README.md` updated if behavior, design tokens,
      or authoring workflows changed.

When you finish a task, report what changed, what you verified, and anything the
user needs to do (e.g. provide assets, approve a push/deploy). Keep responses
concise and concrete.
