import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { getPublishedPosts, postUrl } from '../lib/posts';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();

  return rss({
    title: `${SITE.name} — Blogs`,
    description:
      'Engineering notes and deep dives on networking, backend systems, Go, RAG, and developer tooling.',
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: postUrl(post),
      categories: [...post.data.tags],
    })),
    customData: '<language>en-us</language>',
  });
};
