import { getCollection, type CollectionEntry } from 'astro:content';
import {
  articleMarkdownPath,
  articlePath,
  selectPublished,
  selectVisible,
  type MarkdownArticle,
} from './articles';

export type BlogEntry = CollectionEntry<'blogs'>;
export type DraftEntry = CollectionEntry<'drafts'>;
export type ArticleEntry = BlogEntry | DraftEntry;
export type BlogPost = ArticleEntry;

/** Published posts, newest first. Used by public feeds and production surfaces. */
export async function getPublishedPosts(): Promise<ArticleEntry[]> {
  const posts = await getCollection('blogs');
  return selectPublished(posts);
}

/**
 * Posts visible in the current environment: published posts everywhere, plus
 * drafts from the drafts workspace during local/preview builds.
 */
export async function getVisiblePosts(): Promise<ArticleEntry[]> {
  const published = await getCollection('blogs');
  const includeDrafts = isDraftPreviewEnabled();
  const drafts = includeDrafts
    ? (await getCollection('drafts')).filter(
        (entry) => !entry.id.startsWith('_'),
      )
    : [];
  return selectVisible<ArticleEntry>(published, drafts, includeDrafts);
}

export function isDraftPreviewEnabled(): boolean {
  return import.meta.env.DEV || process.env.PREVIEW_DRAFTS === '1';
}

export function isDraftEntry(post: ArticleEntry): boolean {
  return post.collection === 'drafts';
}

export function toMarkdownArticle(post: ArticleEntry): MarkdownArticle {
  return {
    slug: post.id,
    data: post.data,
    body: post.body,
  };
}

/** Rough reading time in minutes (~200 words per minute). */
export function getReadingTime(post: ArticleEntry): number {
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

export function postUrl(post: ArticleEntry): string {
  return articlePath(post.id);
}

export function postMarkdownUrl(post: ArticleEntry): string {
  return articleMarkdownPath(post.id);
}
