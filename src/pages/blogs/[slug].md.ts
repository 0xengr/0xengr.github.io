import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE } from '../../data/site';
import { articleToMarkdown } from '../../lib/articles';
import {
  getVisiblePosts,
  toMarkdownArticle,
  type ArticleEntry,
} from '../../lib/posts';

type Props = { post: ArticleEntry };

export const getStaticPaths = (async () => {
  const posts = await getVisiblePosts();
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = ({ props, site }) => {
  const markdown = articleToMarkdown(
    toMarkdownArticle(props.post),
    site?.href ?? SITE.url,
  );

  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
