import { ARC_RAIDERS_IMAGE_URLS } from '../arcRaidersImageUrls';

/**
 * Blog card covers — same three in-raid masters as product flip cards only.
 * (Hero carousel and article bodies use arc-raiders-raid / arc-raiders-operator assets.)
 */
export const BLOG_GUIDE_COVER_IMAGES = [
  ...ARC_RAIDERS_IMAGE_URLS.slice(0, 4),
] as const;

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function resolveBlogGuideCover(slug: string, _current?: string): string {
  const idx = hashSlug(slug) % BLOG_GUIDE_COVER_IMAGES.length;
  return BLOG_GUIDE_COVER_IMAGES[idx]!;
}

export function defaultBlogCoverAlt(title: string): string {
  return `ARC Raiders raid image for ${title}`;
}

export function resolveBlogOgImage(image: string): string {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.replace(/\.webp$/i, '-og.webp');
}

export function altForBlogCoverPath(imagePath: string, title: string): string {
  return defaultBlogCoverAlt(title);
}
