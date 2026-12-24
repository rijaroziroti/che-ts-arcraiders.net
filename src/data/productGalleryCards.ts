import { PRODUCT_BASE } from '../config/site';
import { ARC_RAIDERS_RAID_IMAGE_URLS } from './arcRaidersImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
  href: string;
}

/** In-raid gallery cards on the ARC Raiders products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'arc-raiders-player-esp',
    title: 'Player ESP & outlines',
    image: ARC_RAIDERS_RAID_IMAGE_URLS[0],
    imageAlt: 'ARC Raiders raid with player boxes, skeletons and distance labels through cover',
    tag: 'Vision',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'See rival raiders with boxes, bones and distance even behind cover.',
      'Read health and nametags before you swing into a fight.',
      'Spot drones and cases like the “Drone Case” marker on your route.',
    ],
  },
  {
    id: 'arc-raiders-loot-esp',
    title: 'Loot & extract markers',
    image: ARC_RAIDERS_RAID_IMAGE_URLS[1],
    imageAlt: 'ARC Raiders outdoor raid with loot labels and closed extraction distances',
    tag: 'Loot',
    href: `${PRODUCT_BASE}lite/`,
    points: [
      'Highlight medkits, materials and containers without opening every crate.',
      'Know how far the nearest extraction is while the timer runs down.',
      'Filter label clutter so only the tiers you want stay on screen.',
    ],
  },
  {
    id: 'arc-raiders-combat-aim',
    title: 'Combat lock & soft aim',
    image: ARC_RAIDERS_RAID_IMAGE_URLS[2],
    imageAlt: 'ARC Raiders close-quarters fight with target box, distance and loot ESP',
    tag: 'Combat',
    href: `${PRODUCT_BASE}pro/`,
    points: [
      'Keep a readable box on the target with live distance (e.g. 12m).',
      'Pair soft aim with skeleton ESP for hallway and bunker fights.',
      'Still see nearby loot and players so you are not tunnel-visioned.',
    ],
  },
];