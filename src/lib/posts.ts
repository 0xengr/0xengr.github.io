import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blogs'>;

/** Published posts, newest first. Drafts are excluded everywhere. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blogs', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** Rough reading time in minutes (~200 words per minute). */
export function getReadingTime(post: BlogPost): number {
  const body = post.body ?? '';
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatDateIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function postUrl(post: BlogPost): string {
  return `/blogs/${post.id}/`;
}
