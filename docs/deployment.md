# Deployment & Repository Safety

## Automatic deploy

- Repository: `0xengr/0xengr.github.io` (GitHub user site)
- Live URL: `https://0xengr.github.io` (`astro.config.mjs` sets `site`)
- **Pushing to `main` triggers `.github/workflows/deploy.yml` → GitHub Pages.**
  Never push to `main`, force-push, or change Pages settings without explicit
  user request or approval.
- Workflow flow: checkout → setup pnpm/Node 24 → `pnpm install --frozen-lockfile`
  → `pnpm check` → `pnpm test` → `pnpm build` → configure-pages → upload
  `dist/` → deploy-pages.
  Permissions declared: `contents: read`, `pages: write`, `id-token: write`.
- Production deploy runs `pnpm build` without `PREVIEW_DRAFTS`; draft articles in
  `drafts/` never publish. Never run `pnpm publish:article`, commit a draft as
  published, or push to `main` without explicit user approval for that article.
- Repository Pages setting must remain **Build and deployment → Source: GitHub
  Actions**.

After an authorized push, verify the deployment:

```bash
gh run list -R 0xengr/0xengr.github.io --limit 3
gh run watch <run-id> -R 0xengr/0xengr.github.io --exit-status
curl -sL -o /dev/null -w "%{http_code}\n" https://0xengr.github.io/
```

## Private repository caveat

GitHub Pages for a **private** repository generally requires a paid GitHub plan
(Pro/Team/Enterprise). On GitHub Free, making this repo private can
disable/unpublish the Pages site.

- Keep the repo public, or confirm the plan supports Pages for private repos.
- After changing visibility, check:

  ```bash
  gh api repos/0xengr/0xengr.github.io/pages
  ```

  Expect `status: built` and the site returning 200. If Pages is disabled,
  either restore public visibility or move hosting (e.g. Vercel/Cloudflare
  Pages — the output is static `dist/`).
- Do not change repo visibility, Pages settings, or hosting on your own.

## Pushing workflow files / auth

If a push fails with “refusing to allow an OAuth App to create or update
workflow `.github/workflows/deploy.yml` without `workflow` scope”:

- Use an SSH remote/key that authenticates as `0xengr`, or
- Ask the user to run `gh auth refresh -s workflow`.

Never delete the workflow file to work around auth.

## SEO, canonical URLs, and custom domain

- Every page must use `BaseLayout` with unique `title` + `description`;
  canonical URLs derive from `Astro.site`.
- Blog posts pass `type="article"`, `publishedTime`, optional `updatedTime`,
  `tags`; `/404` and `/blog` redirect are `noindex`.
- Person JSON-LD lives in `BaseLayout.astro`; keep sameAs/email synced with
  `src/data/site.ts`.
- **Custom domain later:** add `public/CNAME`; update:
  - `astro.config.mjs` `site`
  - `src/data/site.ts` `url` / `repo` if needed
  - `public/robots.txt` sitemap URL
  - `src/pages/blog.astro` canonical URL
  - `BaseLayout.astro` metadata derives from `Astro.site`/`site.ts`
  Then configure DNS + GitHub Pages.
- `docs/portfolio-content.md` covers OG image regeneration when name/role
  changes.
