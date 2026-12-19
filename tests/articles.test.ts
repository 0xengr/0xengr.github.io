import assert from 'node:assert/strict';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promoteArticle } from '../scripts/publish-article.ts';
import { buildAiActions, buildArticlePrompt } from '../src/lib/ai-actions.ts';
import {
  articleMarkdownPath,
  articlePath,
  articleToMarkdown,
  buildLlmsFullTxt,
  buildLlmsTxt,
  mdxToMarkdown,
  selectPublished,
  selectVisible,
} from '../src/lib/articles.ts';
import type { MarkdownArticle } from '../src/lib/articles.ts';

type Entry = {
  id: string;
  data: { pubDate: Date; draft: boolean };
};

function makeEntry(id: string, day: string, draft = false): Entry {
  return {
    id,
    data: { pubDate: new Date(`${day}T00:00:00Z`), draft },
  };
}

const site = {
  name: 'Mohammad Aman',
  handle: '0xengr',
  description: 'Personal portfolio and engineering blog.',
  url: 'https://0xengr.github.io',
};

test('visibility: published selection excludes drafts and sorts newest first', () => {
  const entries = [
    makeEntry('older', '2026-01-01'),
    makeEntry('hidden', '2026-02-01', true),
    makeEntry('newer', '2026-03-01'),
  ];

  assert.deepEqual(
    selectPublished(entries).map((entry) => entry.id),
    ['newer', 'older'],
  );
});

test('visibility: preview includes drafts only when enabled and detects collisions', () => {
  const published = [makeEntry('published', '2026-01-01')];
  const drafts = [makeEntry('rack-systems', '2026-02-01')];

  assert.deepEqual(
    selectVisible(published, drafts, false).map((entry) => entry.id),
    ['published'],
  );
  assert.deepEqual(
    selectVisible(published, drafts, true).map((entry) => entry.id),
    ['rack-systems', 'published'],
  );

  assert.throws(
    () =>
      selectVisible(
        [makeEntry('same-slug', '2026-01-01')],
        [makeEntry('same-slug', '2026-02-01')],
        true,
      ),
    /collides/,
  );
});

test('paths: article and markdown routes are derived from the slug', () => {
  assert.equal(articlePath('rack-systems'), '/blogs/rack-systems/');
  assert.equal(articleMarkdownPath('rack-systems'), '/blogs/rack-systems.md');
});

test('markdown: clean export strips imports, converts Note and diagrams, keeps code', () => {
  const body = `import Note from '../../components/mdx/Note.astro';
import TcpHandshakeDemo from '../../components/TcpHandshakeDemo.astro';

Intro paragraph.

import data carefully in prose stays here.

<TcpHandshakeDemo />

<Note label="Mental model">
  Flow control asks "can the receiver keep up?"
  Congestion control asks "can the network keep up?"
</Note>

<Note>Plain inline note.</Note>

<CustomThing />

\`\`\`ts
import thing from 'example';
const raw = '<Note>keep in code</Note>';
\`\`\`
`;
  const article: MarkdownArticle = {
    slug: 'how-x-works',
    data: {
      title: 'How X Works',
      description: 'A concise description.',
      pubDate: new Date('2026-12-19T00:00:00Z'),
      tags: ['systems', 'tcp'],
      draft: false,
    },
    body,
  };

  const markdown = articleToMarkdown(article, site.url);

  assert.match(markdown, /^---\ntitle: "How X Works"/);
  assert.match(markdown, /url: "https:\/\/0xengr\.github\.io\/blogs\/how-x-works\/"/);
  assert.match(
    markdown,
    /markdown: "https:\/\/0xengr\.github\.io\/blogs\/how-x-works\.md"/,
  );
  assert.ok(markdown.includes('\n# How X Works\n'));
  assert.ok(markdown.includes('import data carefully in prose stays here.'));
  assert.ok(markdown.includes('> **Mental model**'));
  assert.ok(markdown.includes('> Flow control asks "can the receiver keep up?"'));
  assert.ok(markdown.includes('> Plain inline note.'));
  assert.ok(markdown.includes('Interactive diagram: TCP three-way handshake'));
  assert.ok(
    markdown.includes(
      'View it online: [https://0xengr.github.io/blogs/how-x-works/](https://0xengr.github.io/blogs/how-x-works/)',
    ),
  );
  assert.ok(markdown.includes('Embedded MDX element: CustomThing.'));

  assert.ok(!markdown.includes('import Note from'));
  assert.ok(!markdown.includes('import TcpHandshakeDemo from'));
  assert.ok(!markdown.includes('<TcpHandshakeDemo'));
  assert.ok(!markdown.includes('<CustomThing'));
  assert.ok(!markdown.includes('label="Mental model"'));

  // Fenced code blocks are preserved untouched.
  assert.ok(markdown.includes("import thing from 'example';"));
  assert.ok(markdown.includes("const raw = '<Note>keep in code</Note>';"));
});

test('markdown: notes without labels become plain blockquotes', () => {
  assert.equal(
    mdxToMarkdown('<Note>  Single note line.  </Note>', 'https://example.com/'),
    '> Single note line.',
  );
});

const markdownArticles: MarkdownArticle[] = [
  {
    slug: 'newer-post',
    data: {
      title: 'Newer Post',
      description: 'Newest article.',
      pubDate: new Date('2026-02-01T00:00:00Z'),
      tags: ['systems'],
      draft: false,
    },
    body: 'Newer body.',
  },
  {
    slug: 'older-post',
    data: {
      title: 'Older Post',
      description: 'Older article.',
      pubDate: new Date('2026-01-01T00:00:00Z'),
      tags: [],
      draft: false,
    },
    body: 'Older body.',
  },
];

test('llms.txt: follows the index format and links to Markdown articles', () => {
  const llms = buildLlmsTxt(
    markdownArticles.map((article) => ({
      slug: article.slug,
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      tags: article.data.tags,
      draft: article.data.draft,
    })),
    site,
  );

  assert.ok(llms.startsWith('# Mohammad Aman / 0xengr\n'));
  assert.ok(llms.includes('\n> Personal portfolio and engineering blog.\n'));
  assert.ok(llms.includes('\nBase URL: https://0xengr.github.io/\n'));
  assert.ok(llms.includes('\n## Articles\n'));
  assert.ok(
    llms.includes(
      '- [Newer Post](https://0xengr.github.io/blogs/newer-post.md): Newest article. (Published 2026-02-01; tags: systems)',
    ),
  );
  assert.ok(
    llms.includes(
      '- [Older Post](https://0xengr.github.io/blogs/older-post.md): Older article. (Published 2026-01-01)',
    ),
  );
  assert.ok(
    llms.indexOf('[Newer Post]') < llms.indexOf('[Older Post]'),
  );
  assert.ok(llms.includes('https://0xengr.github.io/llms-full.txt'));
});

test('llms.txt: draft preview entries are marked', () => {
  const llms = buildLlmsTxt(
    [
      {
        slug: 'draft-post',
        title: 'Draft Post',
        description: 'Work in progress.',
        pubDate: new Date('2026-03-01T00:00:00Z'),
        tags: [],
        draft: true,
      },
    ],
    site,
  );

  assert.ok(llms.includes('draft preview'));
});

test('llms-full.txt: concatenates all visible articles newest first', () => {
  const full = buildLlmsFullTxt(markdownArticles, site);

  assert.ok(full.startsWith('# Mohammad Aman / 0xengr — Full article corpus\n'));
  assert.ok(full.includes('Newer body.'));
  assert.ok(full.includes('Older body.'));
  assert.ok(full.indexOf('Newer body.') < full.indexOf('Older body.'));
  assert.ok(full.includes('# Newer Post'));
  assert.ok(full.includes('# Older Post'));
});

test('ai actions: build encoded provider links with Gemini prefill and copy fallback', () => {
  const markdownUrl = 'https://0xengr.github.io/blogs/rack-systems.md';
  const title = 'How Rack Systems Work';
  const actions = buildAiActions({ title, markdownUrl });
  const get = (id: string) => {
    const action = actions.find((candidate) => candidate.id === id);
    if (!action) throw new Error(`Missing action ${id}`);
    return action;
  };
  const prompt = buildArticlePrompt(title, markdownUrl);

  assert.deepEqual(
    actions.map((action) => action.id),
    ['chatgpt', 'claude', 'gemini', 'perplexity'],
  );
  assert.equal(
    decodeURIComponent(get('chatgpt').href.replace('https://chatgpt.com/?q=', '')),
    prompt,
  );
  assert.equal(
    decodeURIComponent(get('claude').href.replace('https://claude.ai/new?q=', '')),
    prompt,
  );
  assert.equal(
    decodeURIComponent(
      get('gemini').href.replace('https://gemini.google.com/app?q=', ''),
    ),
    prompt,
  );
  assert.equal(get('gemini').copyPromptOnOpen, true);
  assert.equal(
    decodeURIComponent(
      get('perplexity').href.replace('https://www.perplexity.ai/search?q=', ''),
    ),
    prompt,
  );
  assert.ok(prompt.includes(markdownUrl));
  assert.ok(prompt.includes(`Title: ${title}`));
});

function setupDraft(root: string, slug: string, draft = true) {
  const dir = join(root, 'drafts', slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'brief.md'), '# Brief\n');
  writeFileSync(join(dir, 'sources.md'), '# Sources\n');
  writeFileSync(
    join(dir, 'article.mdx'),
    `---\ntitle: "Test"\ndescription: "Desc"\npubDate: 2026-12-19\ntags: ["test"]\ndraft: ${draft}\n---\n\nBody.\n`,
  );
  return dir;
}

test('promotion: moves draft, sets draft false, keeps brief and sources', () => {
  const root = mkdtempSync(join(tmpdir(), 'article-promote-'));
  try {
    const draftDir = setupDraft(root, 'rack-systems');
    const result = promoteArticle('rack-systems', { root });

    assert.equal(existsSync(join(draftDir, 'article.mdx')), false);
    assert.equal(existsSync(result.target), true);
    assert.match(readFileSync(result.target, 'utf8'), /draft: false/);
    assert.equal(existsSync(join(draftDir, 'brief.md')), true);
    assert.equal(existsSync(join(draftDir, 'sources.md')), true);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('promotion: refuses invalid slugs, missing drafts, wrong flags, and overwrites', () => {
  const root = mkdtempSync(join(tmpdir(), 'article-promote-'));
  try {
    assert.throws(
      () => promoteArticle('Rack Systems', { root }),
      /Invalid article slug/,
    );
    assert.throws(
      () => promoteArticle('missing', { root }),
      /No draft article found/,
    );

    const dir = setupDraft(root, 'not-draft');
    writeFileSync(
      join(dir, 'article.mdx'),
      '---\ntitle: "Test"\ndraft: false\n---\n\nBody.\n',
    );
    assert.throws(
      () => promoteArticle('not-draft', { root }),
      /draft: true/,
    );

    setupDraft(root, 'duplicate');
    mkdirSync(join(root, 'src', 'content', 'blogs'), { recursive: true });
    writeFileSync(
      join(root, 'src', 'content', 'blogs', 'duplicate.mdx'),
      'existing',
    );
    assert.throws(() => promoteArticle('duplicate', { root }), /already exists/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
