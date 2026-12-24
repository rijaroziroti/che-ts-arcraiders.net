/**
 * One primary URL per search intent — use on hub pages and internal linking.
 * Secondary URLs support the primary; long-tail supporting blogs stay indexable with self-canonicals.
 */
export interface SeoIntentRow {
  intent: string;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional ARC Raiders cheats',
    primaryPath: '/products/arc-raiders-cheats/',
    primaryLabel: 'Products hub',
    secondary: [
      { path: '/products/arc-raiders-cheats/pro/', label: 'Pro aim assist' },
      { path: '/products/arc-raiders-cheats/lite/', label: 'Buy undetected ESP (Lite)' },
      { path: '/blog/buy-guide/', label: 'Buy cheats for arcraiders' },
      { path: '/status/', label: 'Arc raiders cheat status' },
    ],
    rule: 'Money intent → hub or tier page; always check status before checkout.',
  },
  {
    intent: 'ARC Raiders hacks (synonym for cheats)',
    primaryPath: '/blog/what-are-arc-raiders-cheats/',
    primaryLabel: 'Cheats & hacks explained',
    secondary: [
      { path: '/', label: 'Home' },
      { path: '/products/arc-raiders-cheats/', label: 'Products hub' },
    ],
    rule: 'Hacks queries → education page; checkout on products hub.',
  },
  {
    intent: 'Cheats for ARC Raiders / buy undetected ESP',
    primaryPath: '/products/arc-raiders-cheats/lite/',
    primaryLabel: 'Lite ESP tier',
    secondary: [
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/blog/esp/', label: 'ESP setup' },
      { path: '/status/', label: 'Status' },
    ],
    rule: 'ESP buy intent → Lite; confirm Online before payment.',
  },
  {
    intent: 'Safe / status / ban risk',
    primaryPath: '/blog/are-arc-raiders-cheats-safe/',
    primaryLabel: 'Are ARC Raiders cheats safe?',
    secondary: [
      { path: '/status/', label: 'status page' },
      { path: '/blog/patch-day/', label: 'Patch day' },
    ],
    rule: 'Safety hub is primary; undetected / anti-cheat keyword posts are separate indexable support URLs.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    primaryPath: '/products/arc-raiders-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/products/arc-raiders-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Commercial HWID queries → product; how-to → blog.',
  },
  {
    intent: 'Account / UGC recovery',
    primaryPath: '/products/arc-raiders-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [{ path: '/products/arc-raiders-cheats/utilities/', label: 'Utilities hub' }],
    rule: 'UGC buy intent stays on UGC.',
  },
  {
    intent: 'Triggerbot / aim assist / combat modules',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Aim assist & triggerbot guide',
    secondary: [
      { path: '/blog/recoil/', label: 'No recoil tuning' },
      { path: '/blog/fov/', label: 'Aim FOV' },
      { path: '/products/arc-raiders-cheats/pro/', label: 'Pro tier' },
    ],
    rule: 'Silent/magic bullet URL is noindex → /blog/aimbot/; deep tuning stays on aimbot guide.',
  },
  {
    intent: 'World ESP / skeleton / drone / ARC machine ESP',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP & world markers guide',
    secondary: [
      { path: '/blog/loot/', label: 'Loot & extraction ESP' },
      { path: '/blog/map-overlay/', label: '2D radar' },
      { path: '/products/arc-raiders-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Buy-ESP support URL is noindex → /blog/esp/; setup depth stays on ESP guide.',
  },
  {
    intent: 'Loot ESP containers / extraction esp',
    primaryPath: '/blog/loot/',
    primaryLabel: 'Loot ESP guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player & world ESP' },
      { path: '/products/arc-raiders-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Container loot intent → loot guide; players → esp guide.',
  },
  {
    intent: 'No recoil / weapon handling',
    primaryPath: '/blog/recoil/',
    primaryLabel: 'Recoil & combat tuning',
    secondary: [{ path: '/blog/aimbot/', label: 'Aim assist' }],
    rule: 'No recoil phrases → recoil guide; confirm module names on Pro listing.',
  },
  {
    intent: 'Private external cheat / DMA arc raiders',
    primaryPath: '/blog/external/',
    primaryLabel: 'External loader guide',
    secondary: [
      { path: '/products/arc-raiders-cheats/utilities/', label: 'DMA utilities' },
      { path: '/blog/features/', label: 'Feature checklist' },
    ],
    rule: 'Generic DMA education only—no third-party brand landing pages.',
  },
  {
    intent: 'Anybrain / behavioral detection / undetected labels',
    primaryPath: '/blog/are-arc-raiders-cheats-safe/',
    primaryLabel: 'Safety & detection guide',
    secondary: [
      { path: '/blog/undetected-arc-raiders-cheats/', label: 'Undetected support URL' },
      { path: '/status/', label: 'Cheat status' },
    ],
    rule: 'undetected-arc-raiders-cheats is noindex → safe guide; status is operational truth.',
  },
  {
    intent: 'Tier comparison / what to buy',
    primaryPath: '/blog/lite-vs-pro/',
    primaryLabel: 'Lite vs Pro',
    secondary: [
      { path: '/products/arc-raiders-cheats/', label: 'Products hub' },
      { path: '/blog/buy-guide/', label: 'Lite vs Pro renewals' },
    ],
    rule: 'Legacy /elite/ URL redirects or noindexes here.',
  },
  {
    intent: 'Loader status / patch day',
    primaryPath: '/status/',
    primaryLabel: 'status page',
    secondary: [{ path: '/blog/patch-day/', label: 'Patch-day checklist (primary)' }],
    rule: 'Status is truth after anti-cheat updates; arc-raiders-patch-day-checklist is noindex → patch-day.',
  },
  {
    intent: '2D radar / map overlay',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: '2D radar guide',
    secondary: [
      { path: '/blog/esp/', label: 'Player ESP' },
      { path: '/products/arc-raiders-cheats/lite/', label: 'Lite tier' },
    ],
    rule: 'Map overlay intent stays on map-overlay guide.',
  },
  {
    intent: 'Buy Pro aim assist / ranked raids',
    primaryPath: '/blog/buy-arc-raiders-combat-assist-ranked/',
    primaryLabel: 'Buy Pro aim assist guide',
    secondary: [
      { path: '/blog/arc-raiders-combat-assist-esp-explained/', label: 'Aim assist & ESP tuning' },
      { path: '/blog/loot/', label: 'Product guide' },
    ],
    rule: 'High-intent buyers → Official server checkout guide; tune on combat assist article.',
  },
  {
    intent: 'Free cheats / downloads',
    primaryPath: '/blog/free/',
    primaryLabel: 'Free cheats risks',
    secondary: [
      { path: '/blog/are-arc-raiders-cheats-safe/', label: 'Safety guide' },
      { path: '/blog/buy-guide/', label: 'When to renew' },
    ],
    rule: 'Free-download intent → risk education, then safe checkout path.',
  },
];
