import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { buildLlmsFullTxt } from '../lib/articles';
import { getVisiblePosts, toMarkdownArticle } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getVisiblePosts();
  const body = buildLlmsFullTxt(posts.map(toMarkdownArticle), {
    name: SITE.name,
    handle: SITE.handle,
    description: SITE.description,
    url: site?.href ?? SITE.url,
  });

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
