export type ArticleLike = {
  id: string;
  data: {
    pubDate: Date;
    draft: boolean;
  };
};

export type MarkdownArticle = {
  slug: string;
  data: {
    title: string;
    description: string;
    pubDate: Date;
    updatedDate?: Date;
    tags: readonly string[];
    draft: boolean;
  };
  body?: string | undefined;
};

export type LlmsArticle = {
  slug: string;
  title: string;
  description: string;
  pubDate: Date;
  tags: readonly string[];
  draft: boolean;
};

export type SiteIdentity = {
  name: string;
  handle: string;
  description: string;
  url: string;
};

export function articlePath(slug: string): string {
  return `/blogs/${slug}/`;
}

export function articleMarkdownPath(slug: string): string {
  return `/blogs/${slug}.md`;
}

export function sortNewestFirst<T extends ArticleLike>(entries: readonly T[]): T[] {
  return [...entries].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** Entries that are allowed on public surfaces: never drafts. */
export function selectPublished<T extends ArticleLike>(entries: readonly T[]): T[] {
  return sortNewestFirst(entries.filter((entry) => !entry.data.draft));
}

/**
 * Entries visible to the current build. Drafts from the drafts workspace are
 * included only when preview mode is explicitly enabled.
 */
export function selectVisible<T extends ArticleLike>(
  published: readonly T[],
  drafts: readonly T[],
  includeDrafts: boolean,
): T[] {
  const visible = selectPublished(published);
  if (!includeDrafts) return visible;

  const ids = new Set(visible.map((entry) => entry.id));
  for (const draft of drafts) {
    if (ids.has(draft.id)) {
      throw new Error(
        `Draft "${draft.id}" collides with an existing published post.`,
      );
    }
    ids.add(draft.id);
  }

  return sortNewestFirst([...visible, ...drafts]);
}

function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function singleLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

const COMPONENT_DESCRIPTIONS: Record<string, string> = {
  TcpHandshakeDemo:
    'Interactive diagram: TCP three-way handshake and first data segment (SYN → SYN-ACK → ACK → DATA → ACK).',
};

function dedent(text: string): string {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  while (lines.length > 0 && lines[0]?.trim() === '') lines.shift();
  while (lines.length > 0 && lines[lines.length - 1]?.trim() === '') lines.pop();

  const indents = lines
    .filter((line) => line.trim())
    .map((line) => line.match(/^[ \t]*/)?.[0].length ?? 0);
  const minIndent = indents.length > 0 ? Math.min(...indents) : 0;

  return lines.map((line) => line.slice(minIndent)).join('\n');
}

function toBlockquote(text: string): string {
  return text
    .split('\n')
    .map((line) => (line.trim() ? `> ${line}` : '>'))
    .join('\n');
}

function componentFallback(name: string, articleUrl: string): string {
  const description =
    COMPONENT_DESCRIPTIONS[name] ?? `Embedded MDX element: ${name}.`;
  return `> **${description}** View it online: [${articleUrl}](${articleUrl}).`;
}

function transformProse(chunk: string, articleUrl: string): string {
  let text = chunk
    .split('\n')
    .filter(
      (line) =>
        !/^\s*import\s+(?:.+?\s+from\s+)?['"][^'"]+['"];?\s*$/.test(line),
    )
    .join('\n');

  text = text.replace(
    /<Note(?:\s+label=(?:"([^"]*)"|'([^']*)'))?\s*>([\s\S]*?)<\/Note>/g,
    (
      _match,
      doubleLabel: string | undefined,
      singleLabel: string | undefined,
      inner: string,
    ) => {
      const label = doubleLabel ?? singleLabel ?? '';
      const body = toBlockquote(dedent(inner));
      return label ? `> **${label}**\n>\n${body}` : body;
    },
  );

  text = text.replace(
    /<([A-Z][A-Za-z0-9]*)\b[^>]*\/>/g,
    (_match, name: string) => componentFallback(name, articleUrl),
  );

  // Strip any remaining MDX wrapper tags, keeping their inner Markdown text.
  text = text.replace(/<\/?[A-Z][A-Za-z0-9]*\b[^>]*>/g, '');

  return text.replace(/\n{3,}/g, '\n\n');
}

/**
 * Converts article MDX into clean Markdown for agents, leaving fenced code
 * blocks untouched and removing MDX-only syntax.
 */
export function mdxToMarkdown(source: string, articleUrl: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const output: string[] = [];
  let buffer: string[] = [];
  let fenceChar: string | null = null;
  let fenceLength = 0;

  const flush = () => {
    if (buffer.length === 0) return;
    output.push(transformProse(buffer.join('\n'), articleUrl));
    buffer = [];
  };

  for (const line of lines) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];

    if (fenceChar) {
      output.push(line);
      if (marker && marker[0] === fenceChar && marker.length >= fenceLength) {
        fenceChar = null;
        fenceLength = 0;
      }
      continue;
    }

    if (marker) {
      flush();
      fenceChar = marker[0] ?? null;
      fenceLength = marker.length;
      output.push(line);
      continue;
    }

    buffer.push(line);
  }

  flush();
  return output.join('\n').trim();
}

export function articleToMarkdown(
  article: MarkdownArticle,
  siteUrl: string,
): string {
  const canonicalUrl = new URL(articlePath(article.slug), siteUrl).href;
  const markdownUrl = new URL(articleMarkdownPath(article.slug), siteUrl).href;
  const body = mdxToMarkdown(article.body ?? '', canonicalUrl);

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(article.data.title)}`,
    `description: ${JSON.stringify(article.data.description)}`,
    `pubDate: ${isoDate(article.data.pubDate)}`,
    ...(article.data.updatedDate
      ? [`updatedDate: ${isoDate(article.data.updatedDate)}`]
      : []),
    `tags: [${article.data.tags.map((tag) => JSON.stringify(tag)).join(', ')}]`,
    `draft: ${String(article.data.draft)}`,
    `url: ${JSON.stringify(canonicalUrl)}`,
    `markdown: ${JSON.stringify(markdownUrl)}`,
    '---',
  ];

  return `${[...frontmatter, '', `# ${article.data.title}`, '', body]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()}\n`;
}

function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).href;
}

export function buildLlmsTxt(
  articles: readonly LlmsArticle[],
  site: SiteIdentity,
): string {
  const sorted = [...articles].sort(
    (a, b) => b.pubDate.valueOf() - a.pubDate.valueOf(),
  );

  const lines = [
    `# ${site.name} / ${site.handle}`,
    '',
    `> ${singleLine(site.description)}`,
    '',
    `Base URL: ${absoluteUrl(site.url, '/')}`,
    '',
    'Personal portfolio and engineering blog. Articles below link to clean Markdown versions with no site navigation or scripts.',
    '',
    '## Articles',
    '',
  ];

  if (sorted.length === 0) {
    lines.push('- No articles available yet.');
  }

  for (const article of sorted) {
    const markdownUrl = absoluteUrl(
      site.url,
      articleMarkdownPath(article.slug),
    );
    const meta = [`Published ${isoDate(article.pubDate)}`];
    if (article.tags.length > 0) meta.push(`tags: ${article.tags.join(', ')}`);
    if (article.draft) meta.push('draft preview');
    lines.push(
      `- [${article.title}](${markdownUrl}): ${singleLine(article.description)} (${meta.join('; ')})`,
    );
  }

  lines.push(
    '',
    '## Full text',
    '',
    `- [Full article corpus](${absoluteUrl(site.url, '/llms-full.txt')}): All visible articles concatenated as clean Markdown for one-shot reading.`,
    '',
    '## Site',
    '',
    `- [Home](${absoluteUrl(site.url, '/')}): Portfolio and latest writing.`,
    `- [About](${absoluteUrl(site.url, '/about/')}): Background, focus areas, and toolbox.`,
    `- [Projects](${absoluteUrl(site.url, '/projects/')}): Selected projects.`,
    '',
  );

  return lines.join('\n');
}

export function buildLlmsFullTxt(
  articles: readonly MarkdownArticle[],
  site: SiteIdentity,
): string {
  const sorted = [...articles].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const header = [
    `# ${site.name} / ${site.handle} — Full article corpus`,
    '',
    `> ${singleLine(site.description)}`,
    '',
    `Base URL: ${absoluteUrl(site.url, '/')}`,
    '',
    'This file concatenates every visible article as clean Markdown. Use individual article files from /llms.txt for focused reading.',
    '',
  ].join('\n');

  if (sorted.length === 0) return `${header}\nNo articles available yet.\n`;

  const corpus = sorted
    .map((article) => articleToMarkdown(article, site.url))
    .join('\n\n---\n\n')
    .trimEnd();

  return `${header}\n${corpus}\n`;
}
