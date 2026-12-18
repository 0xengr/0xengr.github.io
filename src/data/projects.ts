export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  description: string;
  outcomes: string[];
  stack: string[];
  repo: string;
  live?: string;
  featured: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: 'portcheck',
    index: '01',
    title: 'portcheck',
    kind: 'Go CLI · Networking',
    description:
      'A tiny Go CLI that answers one question: can I bind this local TCP port?',
    outcomes: [
      'Standard library only — zero third-party modules, no runtime dependencies, and ~2 MB cross-platform binaries.',
      'Checks ports and ranges, finds free ports, watches state changes, runs explicit TCP connectivity tests with --connect, and supports JSON output.',
      'Ships a small install script plus deterministic Makefile release builds that report exact artifact sizes across six targets.',
    ],
    stack: ['Go', 'CLI', 'TCP', 'Networking'],
    repo: 'https://github.com/0xengr/portcheck',
    featured: true,
  },
  {
    slug: 'semantic-books',
    index: '02',
    title: 'semantic-books',
    kind: 'TypeScript · Full-stack · RAG',
    description:
      'An open-source semantic book discovery app: describe what you want in natural language or look up an exact title or ISBN.',
    outcomes: [
      'Hybrid retrieval over ~2,000 Open Library works — exact title/ISBN tier, LanceDB cosine + BM25 search, and Reciprocal Rank Fusion.',
      'Bun workspace monorepo with a Hono API, Next.js App Router frontend, shared Zod contracts, and strict TypeScript throughout.',
      'Reproducible evaluation harness and an idempotent Qwen3-Embedding-8B pipeline show hybrid search beating keyword-only retrieval.',
    ],
    stack: ['TypeScript', 'Bun', 'Next.js', 'Hono', 'LanceDB'],
    repo: 'https://github.com/0xengr/semantic-books',
    featured: true,
  },
  {
    slug: 'citerag',
    index: '03',
    title: 'citeRAG',
    kind: 'TypeScript · RAG learning lab',
    description:
      'An inspectable, local RAG learning lab built over a pinned SQLite documentation snapshot.',
    outcomes: [
      'Every ask records a shared 8-stage RunTrace with timings, candidate scores, rerank changes, assembled context, exact prompt, and citation validation.',
      'A CLI, Hono API, web inspector, and eval harness all render the same trace — no orchestration framework hides the pipeline.',
      'Idempotent ingestion, retrieval experiments, and deterministic evals make retrieval quality measurable instead of vibes-based.',
    ],
    stack: ['TypeScript', 'Hono', 'Vite', 'LanceDB', 'RAG'],
    repo: 'https://github.com/0xengr/citeRAG',
    featured: true,
  },
  {
    slug: 'linux-for-devops',
    index: '04',
    title: 'linux-for-devops',
    kind: 'Linux · Course · DevOps',
    description:
      'A free 7-day, hands-on Linux course for developers who need to run real servers.',
    outcomes: [
      '21 short lessons, 7 terminal labs with hidden solutions and checkpoints, 8 reference sheets, and clear diagrams.',
      'Covers filesystem, permissions, processes, systemd, networking, SSH, storage, security, and production troubleshooting.',
      'Ends with a real deployment project — Node.js with systemd and Nginx, then fixing five failures — plus an .ics study calendar builder.',
    ],
    stack: ['Linux', 'DevOps', 'Nginx', 'systemd', 'Node.js'],
    repo: 'https://github.com/0xengr/linux-for-devops',
    live: 'https://0xengr.github.io/linux-for-devops/',
    featured: true,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
