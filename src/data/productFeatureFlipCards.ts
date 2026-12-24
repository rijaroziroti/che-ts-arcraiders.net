import type { IconName } from '../components/icons/types';
import { PRODUCT_BASE } from '../config/site';

export interface ProductFeatureBullet {
  title: string;
  desc: string;
}

export interface ProductFeatureFlipCard {
  index: number;
  num: string;
  title: string;
  icon: IconName;
  bullets: ProductFeatureBullet[];
  viz: 'combat' | 'vision' | 'stealth' | 'account' | 'hwid' | 'qol';
  href: string;
}

export const PRODUCT_FEATURE_FLIP_CARDS: ProductFeatureFlipCard[] = [
  {
    index: 0,
    num: '01',
    title: 'Combat & aim',
    icon: 'stepCrosshair',
    viz: 'combat',
    href: `${PRODUCT_BASE}pro/`,
    bullets: [
      { title: 'Soft aim', desc: 'Smooth targeting with FOV and hold-to-aim you can tune.' },
      { title: 'Trigger logic', desc: 'Fire when your crosshair lines up—less guesswork in CQB.' },
      { title: 'Recoil help', desc: 'Keep automatic weapons steady during hallway fights.' },
    ],
  },
  {
    index: 1,
    num: '02',
    title: 'Vision & clarity',
    icon: 'eye',
    viz: 'vision',
    href: `${PRODUCT_BASE}lite/`,
    bullets: [
      { title: 'Enemy outlines', desc: 'Boxes and skeletons on raiders through smoke and debris.' },
      { title: 'Distance labels', desc: 'Meters on screen so you know when a third party is close.' },
      { title: 'Loot alerts', desc: 'Mark crates and objectives you care about on the way out.' },
    ],
  },
  {
    index: 2,
    num: '03',
    title: 'Stealth & loader',
    icon: 'streamProof',
    viz: 'stealth',
    href: '/blog/stream-proof/',
    bullets: [
      { title: 'Stream-proof mode', desc: 'Hide overlays from OBS game capture when you record.' },
      { title: 'Portal loader', desc: 'Download current builds from your buyer area.' },
      { title: 'Patch pauses', desc: 'Status goes offline while a risky update is checked.' },
    ],
  },
  {
    index: 3,
    num: '04',
    title: 'Account safe',
    icon: 'shieldCheck',
    viz: 'account',
    href: `${PRODUCT_BASE}ugc/`,
    bullets: [
      { title: 'HWID masking', desc: 'Workflow tips before you try a new account on a flagged PC.' },
      { title: 'Randomize IDs', desc: 'Rotate identifiers when the guide says it is safe.' },
      { title: 'One-click clean', desc: 'Follow the documented wipe so old traces do not follow you.' },
    ],
  },
  {
    index: 4,
    num: '05',
    title: 'Hardware protection',
    icon: 'toolkitSpoofers',
    viz: 'hwid',
    href: `${PRODUCT_BASE}hwid-spoofer/`,
    bullets: [
      { title: 'Disk serials', desc: 'Check and spoof disk IDs from the HWID guide.' },
      { title: 'Board & NIC', desc: 'Cover motherboard and network adapters step by step.' },
      { title: 'EFI traces', desc: 'Run the validator after reboot before you launch.' },
    ],
  },
  {
    index: 5,
    num: '06',
    title: 'Quality of life',
    icon: 'toolkitQol',
    viz: 'qol',
    href: '/blog/settings/',
    bullets: [
      { title: 'Cloud presets', desc: 'Save solo, trio and PvP profiles across PCs.' },
      { title: 'FPS-friendly HUD', desc: 'Trim overlays so frames stay stable in dense zones.' },
      { title: 'Alt-tab stability', desc: 'Switch between Discord, Steam and the loader cleanly.' },
    ],
  },
];