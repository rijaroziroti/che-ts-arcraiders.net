/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/arc-raiders).
 */
import { ARC_RAIDERS_IMAGE_URLS } from './arcRaidersImageUrls';

export const heroMediaLibrary = [
  {
    id: 'arc-raiders-hero-1',
    hero: true,
    src: ARC_RAIDERS_IMAGE_URLS[0],
    alt: 'ARC Raiders cheat setup tutorial screenshot on PC',
    caption: 'Loader setup',
    captionDesc: 'Full tutorial overlay for ARC Raiders on Windows',
  },
  {
    id: 'arc-raiders-hero-2',
    hero: true,
    src: ARC_RAIDERS_IMAGE_URLS[1],
    alt: 'ARC Raiders in-raid ESP and HUD gameplay capture one',
    caption: 'In-raid ESP',
    captionDesc: 'Player markers and combat overlay in a live raid',
  },
  {
    id: 'arc-raiders-hero-3',
    hero: true,
    src: ARC_RAIDERS_IMAGE_URLS[2],
    alt: 'ARC Raiders in-raid ESP and HUD gameplay capture two',
    caption: 'Squad push',
    captionDesc: 'Read rivals and loot before you commit',
  },
  {
    id: 'arc-raiders-hero-4',
    hero: true,
    src: ARC_RAIDERS_IMAGE_URLS[3],
    alt: 'ARC Raiders in-raid ESP and HUD gameplay capture three',
    caption: 'Map control',
    captionDesc: 'Overlay tuned for extraction runs',
  },
  {
    id: 'arc-raiders-hero-5',
    hero: true,
    src: ARC_RAIDERS_IMAGE_URLS[4],
    alt: 'ARC Raiders in-raid ESP and HUD gameplay capture four',
    caption: 'Extraction window',
    captionDesc: 'ESP and aim settings during a contested extract',
  },
] as const;

/** Blog / product galleries — five arc raiders Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'arc-raiders-raid-1',
    src: ARC_RAIDERS_IMAGE_URLS[0],
    alt: 'ARC Raiders cheat setup tutorial for guide articles',
    caption: 'Setup walkthrough',
    captionDesc: 'Tutorial capture for blogs and product pages',
  },
  {
    id: 'arc-raiders-raid-2',
    src: ARC_RAIDERS_IMAGE_URLS[1],
    alt: 'ARC Raiders raid gameplay still for guides',
    caption: 'Raid capture',
    captionDesc: 'In-raid HUD for awareness guides',
  },
  {
    id: 'arc-raiders-raid-3',
    src: ARC_RAIDERS_IMAGE_URLS[2],
    alt: 'ARC Raiders squad fight gameplay still',
    caption: 'Combat overlay',
    captionDesc: 'ESP during a contested push',
  },
  {
    id: 'arc-raiders-raid-4',
    src: ARC_RAIDERS_IMAGE_URLS[3],
    alt: 'ARC Raiders map overlay gameplay still',
    caption: 'Tactical intel',
    captionDesc: 'Map and player markers in raid',
  },
  {
    id: 'arc-raiders-raid-5',
    src: ARC_RAIDERS_IMAGE_URLS[4],
    alt: 'ARC Raiders extraction gameplay still',
    caption: 'Extract phase',
    captionDesc: 'Late-raid overlay reference',
  },
  {
    id: 'arc-raiders-raid-6',
    src: ARC_RAIDERS_IMAGE_URLS[3],
    alt: 'ARC Raiders aim assist overlay still',
    caption: 'Aim settings',
    captionDesc: 'Combat module reference shot',
  },
  {
    id: 'arc-raiders-raid-7',
    src: ARC_RAIDERS_IMAGE_URLS[2],
    alt: 'ARC Raiders loot route gameplay still',
    caption: 'Loot routing',
    captionDesc: 'Resource ESP reference',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}
