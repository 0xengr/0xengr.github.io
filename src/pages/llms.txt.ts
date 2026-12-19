import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { buildLlmsTxt } from '../lib/articles';
import { getVisiblePosts, isDraftEntry } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getVisiblePosts();
  const body = buildLlmsTxt(
    posts.map((post) => ({
      slug: post.id,
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      tags: post.data.tags,
      draft: isDraftEntry(post),
    })),
    {
      name: SITE.name,
      handle: SITE.handle,
      description: SITE.description,
      url: site?.href ?? SITE.url,
    },
  );

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
