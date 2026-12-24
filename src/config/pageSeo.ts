/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'ARC Raiders Cheats & Hacks for PC | ESP & Status',
    description:
      'Get ARC Raiders cheats on PC—raid ESP, loot intel & soft aim. Check live loader status after Denuvo patches, then buy Lite or Pro when Online.',
    h1: 'ARC Raiders Cheats',
    h2: 'ESP, Loot Intel & Aim Assist',
  },
  '/products/arc-raiders-cheats/': {
    title: 'Buy Cheats for ARC Raiders | ESP, Pro & Utilities',
    description:
      'Shop ARC Raiders cheats on Windows—compare Lite ESP, Pro aim assist and utilities. Confirm undetected status and delivery before checkout today.',
    h1: 'Buy ARC Raiders Cheats',
    h2: 'ESP, Aim Features & Utilities',
  },
  '/products/arc-raiders-cheats/lite/': {
    title: 'Buy Undetected ARC Raiders ESP | Lite Tier',
    description:
      'Buy undetected ARC Raiders ESP on Lite—player boxes, loot containers & 2D radar for raids. Check Online status before your first extraction run.',
    h1: 'ARC Raiders ESP Cheats for PC',
  },
  '/products/arc-raiders-cheats/pro/': {
    title: 'ARC Raiders Pro Cheats | Aim Assist & ESP',
    description:
      'ARC Raiders Pro adds aim assist, triggerbot options and ESP on PC. Review modules, Windows setup and loader status before you upgrade from Lite.',
    h1: 'ARC Raiders Pro Cheats: Aim Assist & ESP',
  },
  '/products/arc-raiders-cheats/unlock-all/': {
    title: 'ARC Raiders Skin Changer | Local Preview Tool',
    description:
      'Preview ARC Raiders skins on your PC—learn what capture tools show vs real inventory. Read limits and stream caveats before buying the skin changer.',
    h1: 'ARC Raiders Skin Changer',
  },
  '/products/arc-raiders-cheats/hwid-spoofer/': {
    title: 'ARC Raiders HWID Spoofer | Denuvo Hardware Ban',
    description:
      'ARC Raiders HWID spoofer for Denuvo hardware locks—session workflow, BIOS virtualization & loader order. Separate from account-only ban recovery.',
    h1: 'ARC Raiders HWID Spoofer for Hardware Bans',
  },
  '/products/arc-raiders-cheats/ugc/': {
    title: 'ARC Raiders Ban Appeal Tools | UGC Recovery',
    description:
      'Draft ARC Raiders ban appeals with timelines, screenshots & notes. UGC recovery tools organize evidence—they do not promise a platform unban.',
    h1: 'ARC Raiders Ban Appeal & Account Recovery',
  },
  '/products/arc-raiders-cheats/utilities/': {
    title: 'ARC Raiders Utilities | Spoofer, UGC & DMA',
    description:
      'Compare ARC Raiders HWID spoofer, UGC appeal kits and Cloud DMA options. Match hardware vs account recovery, then verify status before checkout.',
    h1: 'ARC Raiders Cheat Utilities: Spoofer & Recovery',
  },
  '/products/arc-raiders-cheats/details/': {
    title: 'ARC Raiders Cheats Pricing | Plans & Delivery',
    description:
      'See ARC Raiders cheat pricing, Lite vs Pro plans & portal delivery. Compare modules and check loader status the same day you intend to purchase.',
    h1: 'ARC Raiders Cheats Pricing & Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'ARC Raiders Cheat Guides | ESP, Aimbot & Setup',
    description:
      'Expert ARC Raiders guides—world ESP, triggerbot tuning, loot filters, HWID recovery & patch-day checks for Windows PC. Deep docs, one topic each.',
    h1: 'ARC Raiders Guides',
    h2: 'ESP, aim features & patch-day setup',
  },
  '/forum/': {
    title: 'ARC Raiders Forum | ESP, Aim & Loader Help',
    description:
      'Ask buyers about ARC Raiders ESP layouts, aim modules, post-patch pauses & spoofer setup. Forum threads link to official guides and live status.',
    h1: 'ARC Raiders Forum',
    h2: 'Gameplay Discussions & Support',
  },
  '/reviews/': {
    title: 'ARC Raiders Reviews | Verified Buyer Feedback',
    description:
      'Read ARC Raiders reviews on loader setup, ESP clarity, aim tuning & support after patches. Filter by Lite, Pro, utilities, rating, or date.',
    h1: 'ARC Raiders Reviews',
    h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'ARC Raiders Cheats FAQ | Tiers & Ban Risk',
    description:
      'ARC Raiders cheats FAQ—Lite vs Pro, checkout, Windows specs, HWID vs account bans & when to pause after patches. Read before you pay.',
    h1: 'ARC Raiders Cheats FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Terms of Sale | ARC Raiders Cheats Store',
    description:
      'Terms for ARC Raiders cheat licenses—digital delivery, refunds, acceptable use & chargebacks. Review before checkout on cheatsarcraiders.net.',
    h1: 'ARC Raiders Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About cheatsarcraiders.net | ARC Raiders Store',
    description:
      'Who runs cheatsarcraiders.net—ARC Raiders product guides, loader status policy, support channels & how we write honest compatibility copy.',
    h1: 'About Buy ARC Raiders Cheats',
  },
  '/status/': {
    title: 'ARC Raiders Cheat Status | Loader & Undetected',
    description:
      'Live ARC Raiders cheat status—Online, Updating or Offline per product. Check undetected labels after Denuvo, Anybrain or patch-day before launch.',
    h1: 'ARC Raiders Cheats Loader Status',
  },
  '/support/': {
    title: 'ARC Raiders Support | Loader & Checkout Help',
    description:
      'Contact ARC Raiders cheat support for loader access, checkout and setup errors. Bring order ID, game version and the exact error text for faster help.',
    h1: 'ARC Raiders Cheats Support',
    h2: 'Loader, checkout & setup help',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheatsarcraiders.net',
    description:
      'Privacy policy for cheatsarcraiders.net—analytics, support tickets & checkout partner data. See what we collect and how to request deletion.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | ARC Raiders Cheats',
    description:
      'That ARC Raiders URL is missing. Return home for cheats & ESP, open guides, check loader status, or contact support for checkout help.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}