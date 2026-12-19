export type AiProviderId = 'chatgpt' | 'claude' | 'gemini' | 'perplexity';

export type AiAction = {
  id: AiProviderId;
  label: string;
  href: string;
  /** External HTTP(S) destinations open in a new tab. */
  external?: boolean;
  /** Copy the prompt on click as a fallback when prefill is unreliable. */
  copyPromptOnOpen?: boolean;
};

export function buildArticlePrompt(title: string, markdownUrl: string): string {
  return [
    `Read this article and help me understand it: ${markdownUrl}`,
    '',
    `Title: ${title}`,
    '',
    'Summarize the key ideas first, then wait for my questions.',
  ].join('\n');
}

export function buildAiActions({
  title,
  markdownUrl,
}: {
  title: string;
  markdownUrl: string;
}): AiAction[] {
  const prompt = buildArticlePrompt(title, markdownUrl);
  const encoded = encodeURIComponent(prompt);

  return [
    {
      id: 'chatgpt',
      label: 'ChatGPT',
      href: `https://chatgpt.com/?q=${encoded}`,
      external: true,
    },
    {
      id: 'claude',
      label: 'Claude',
      href: `https://claude.ai/new?q=${encoded}`,
      external: true,
    },
    {
      id: 'gemini',
      label: 'Gemini',
      href: `https://gemini.google.com/app?q=${encoded}`,
      external: true,
      copyPromptOnOpen: true,
    },
    {
      id: 'perplexity',
      label: 'Perplexity',
      href: `https://www.perplexity.ai/search?q=${encoded}`,
      external: true,
    },
  ];
}
