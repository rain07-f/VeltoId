/**
 * WordPress REST API client for Velto blog integration.
 *
 * Configuration:
 *   Set WP_API_URL in your .env file:
 *   WP_API_URL=https://your-wordpress-instance.com/wp-json/wp/v2
 *
 *   The WordPress backend URL is intentionally configurable — it must be
 *   set before blog content will be fetched. If not set, the client returns
 *   empty results and logs a diagnostic message at build time.
 *
 * Security:
 *   Only published posts are fetched via the public REST API.
 *   No admin credentials or secret tokens are used or exposed.
 */

import type { WPPost, PostListResult, NormalizedPost } from './wordpress.types';

// Base URL from environment — must be set before use
const WP_API_BASE = import.meta.env.WP_API_URL as string | undefined;

/**
 * Strips HTML tags from a string for safe plain-text use.
 */
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/gi, (entity) => {
    const entities: Record<string, string> = {
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#039;': "'",
      '&apos;': "'",
      '&nbsp;': ' ',
    };
    return entities[entity] ?? entity;
  }).trim();
}

/**
 * Extracts the best available image URL from embedded media.
 */
function extractImageUrl(post: WPPost): string | undefined {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  if (!media) return undefined;
  return (
    media.media_details?.sizes?.large?.source_url ||
    media.media_details?.sizes?.medium_large?.source_url ||
    media.source_url ||
    undefined
  );
}

/**
 * Extracts category names from embedded terms.
 */
function extractCategories(post: WPPost): string[] {
  const terms = post._embedded?.['wp:term'];
  if (!terms) return [];
  // First term array is categories
  return (terms[0] ?? []).map((t) => t.name);
}

/**
 * Normalizes a raw WP post to a clean application model.
 */
export function normalizePost(post: WPPost): NormalizedPost {
  return {
    id: post.id,
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    excerpt: stripHtml(post.excerpt.rendered),
    content: post.content.rendered, // Keep HTML for article rendering
    date: post.date,
    modified: post.modified,
    imageUrl: extractImageUrl(post),
    imageAlt: post._embedded?.['wp:featuredmedia']?.[0]?.alt_text || undefined,
    categories: extractCategories(post),
    author: post._embedded?.author?.[0]?.name || undefined,
  };
}

/**
 * Fetches a paginated list of published posts.
 *
 * @param page - Page number (1-indexed)
 * @param perPage - Posts per page (max 100 per WP API limits)
 */
export async function getPosts(
  page = 1,
  perPage = 12
): Promise<PostListResult> {
  if (!WP_API_BASE) {
    console.warn(
      '[Velto/WordPress] WP_API_URL is not set. ' +
      'Blog content will not be fetched. ' +
      'Set WP_API_URL in your .env file to enable the blog integration.'
    );
    return { posts: [], total: 0, totalPages: 0 };
  }

  const url = new URL(`${WP_API_BASE}/posts`);
  url.searchParams.set('status', 'publish');
  url.searchParams.set('per_page', String(Math.min(perPage, 100)));
  url.searchParams.set('page', String(page));
  url.searchParams.set('_embed', '1'); // includes media and terms

  try {
    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      if (res.status === 400) {
        // WP returns 400 when page exceeds total — treat as empty
        return { posts: [], total: 0, totalPages: 0 };
      }
      throw new Error(`WordPress API error ${res.status}: ${res.statusText} for ${url}`);
    }

    const total = parseInt(res.headers.get('X-WP-Total') ?? '0', 10);
    const totalPages = parseInt(res.headers.get('X-WP-TotalPages') ?? '0', 10);
    const data: WPPost[] = await res.json();

    return {
      posts: data,
      total,
      totalPages,
    };
  } catch (err) {
    console.error('[Velto/WordPress] Failed to fetch posts:', err);
    return { posts: [], total: 0, totalPages: 0 };
  }
}

/**
 * Fetches ALL published posts across all pages.
 * Used at build time for static generation of /blog/[slug]/ pages.
 */
export async function getAllPosts(): Promise<WPPost[]> {
  if (!WP_API_BASE) {
    return [];
  }

  const allPosts: WPPost[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const result = await getPosts(page, 100);
    allPosts.push(...result.posts);
    totalPages = result.totalPages;
    page++;
  } while (page <= totalPages);

  return allPosts;
}

/**
 * Fetches a single post by slug.
 */
export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  if (!WP_API_BASE) {
    return null;
  }

  const url = new URL(`${WP_API_BASE}/posts`);
  url.searchParams.set('slug', slug);
  url.searchParams.set('status', 'publish');
  url.searchParams.set('_embed', '1');

  try {
    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      throw new Error(`WordPress API error ${res.status} for slug: ${slug}`);
    }

    const data: WPPost[] = await res.json();
    return data[0] ?? null;
  } catch (err) {
    console.error(`[Velto/WordPress] Failed to fetch post "${slug}":`, err);
    return null;
  }
}

/**
 * Fetches recent posts for homepage/sidebar previews.
 */
export async function getRecentPosts(count = 3): Promise<NormalizedPost[]> {
  const { posts } = await getPosts(1, count);
  return posts.map(normalizePost);
}
