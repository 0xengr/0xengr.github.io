import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PromoteResult = {
  source: string;
  target: string;
};

/**
 * Promotes an approved draft article into published content. Leaves the
 * article's brief.md and sources.md in the drafts workspace. Never commits,
 * pushes, or deploys.
 */
export function promoteArticle(
  slug: string,
  options: { root?: string } = {},
): PromoteResult {
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(
      `Invalid article slug "${slug}". Use lowercase kebab-case letters, digits, and hyphens.`,
    );
  }

  const root = options.root ?? process.cwd();
  const source = join(root, 'drafts', slug, 'article.mdx');
  const target = join(root, 'src', 'content', 'blogs', `${slug}.mdx`);

  if (!existsSync(source)) {
    throw new Error(`No draft article found at ${source}`);
  }
  if (existsSync(target)) {
    throw new Error(`A published article already exists at ${target}`);
  }

  const content = readFileSync(source, 'utf8');
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!frontmatter?.[1]) {
    throw new Error('Draft article is missing a frontmatter block.');
  }

  if (!/^\s*draft:\s*true\s*$/m.test(frontmatter[1])) {
    throw new Error('Draft frontmatter must set "draft: true" before promotion.');
  }

  const updatedFrontmatter = frontmatter[1].replace(
    /^(\s*draft:\s*)true\s*$/m,
    '$1false',
  );
  const updatedContent = content.replace(
    frontmatter[0],
    `---\n${updatedFrontmatter}\n---\n`,
  );

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, updatedContent, 'utf8');
  rmSync(source);

  return { source, target };
}

function main() {
  const slug = process.argv[2];
  if (!slug) {
    console.error('Usage: pnpm publish:article <slug>');
    process.exitCode = 1;
    return;
  }

  try {
    const { source, target } = promoteArticle(slug);
    console.log(`Promoted ${source} -> ${target}`);
    console.log(
      'Brief and sources were left in place. Review the diff, then run pnpm test, pnpm check, and pnpm build before pushing.',
    );
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  main();
}
