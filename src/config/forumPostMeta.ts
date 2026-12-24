/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
import { forumCopy } from '../data/forumCopy';

export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Live Raid Settings vs Practice Menus',
    description:
      'Which ARC Raiders settings carry into live raids? Buyers compare HUD, controls & practice menus before enabling ESP on public extraction runs.',
  },
  'practice-console': {
    title: 'Forum: Controls Before Aim Modules',
    description:
      'Set camera, bindings and baseline drills before ARC Raiders aim assist. Thread covers control profiles that make ESP and Pro modules easier to learn.',
  },
  'aim-drill-safe': {
    title: 'Forum: Practice Range Before Live Raids',
    description:
      'Use the practice range to test timing and recoil before live ARC Raiders raids. Community notes on low-risk drills before enabling combat modules.',
  },
  'after-patch': {
    title: 'Forum: After an ARC Raiders Update',
    description:
      'Post-patch checklist—game files, bindings, loader status & when to pause ARC Raiders cheats until the status page shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: First Buy — Lite or Pro?',
    description:
      'ESP-only Lite vs Pro aim assist for first-time buyers. Links to the buy guide, products hub & live cheat status before checkout on PC.',
  },
  'aim-modules': {
    title: 'Forum: Which Tier Has Soft Aim?',
    description:
      'Compare Lite and Pro feature tables for ARC Raiders ESP vs aim assist. Verify current modules on the site—not old forum screenshots—before you pay.',
  },
  'aim-drill-host': {
    title: 'Forum: Squad Route Practice',
    description:
      'Repeat one extract route with callouts before changing squad strats. Forum tips for ARC Raiders trios balancing ESP reads and aim settings.',
  },
  'esp-include': {
    title: 'Forum: What Lite ESP Includes',
    description:
      'Boxes, team indicators and distance labels—what ARC Raiders Lite lists and which modules require Pro.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time arc raiders ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Aim Assist FOV That Feels Natural',
    description:
      'Soft bite cones & FOV limits that avoid snaps—pair search radius with in-game sensitivity for believable arc raiders grow fights.',
  },
  'aim-smooth': {
    title: 'Forum: Aim Assist Smoothing Explained',
    description:
      'What smoothing sliders do for arc raiders aim assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Practice bite timing without rage toggles—forum notes on keeping ARC Raiders cheats believable in public arc raiders queues.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro Upgrades',
    description:
      'Player ESP, radar and skin tools vs Pro aim assist—community picks for ARC Raiders subscriptions.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro in Plain English',
    description:
      'ESP-only vs aim assist pricing—who should buy HWID spoofer utilities instead of upgrading combat tiers on cheatsarcraiders.net.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how arc raiders skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: anti-cheat Init Failed on arc raiders?',
    description:
      'anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on PC.',
  },
  'ext-loader': {
    title: 'Forum: External arc raiders Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for arc raiders ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on arc raiders.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which arc raiders Tier to Buy?',
    description:
      'Community tier advice for buy intent—Lite operator ESP vs Pro aim assist plus links to live loader status on cheatsarcraiders.net.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  const curated = FORUM_POST_META[slug];
  if (curated) return curated;
  const raidCopy = forumCopy[slug];
  if (raidCopy?.title && raidCopy.excerpt) {
    return { title: raidCopy.title, description: raidCopy.excerpt };
  }
  return undefined;
}
