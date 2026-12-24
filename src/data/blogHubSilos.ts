/** Topic hubs on /blog/ — one primary link per silo (no duplicate hrefs). */
export interface BlogHubSilo {
  id: string;
  title: string;
  links: { href: string; label: string }[];
}

export const BLOG_HUB_SILOS: BlogHubSilo[] = [
  {
    id: 'buy',
    title: 'Buy & checkout',
    links: [
      { href: '/blog/buy-guide/', label: 'Subscription worth it?' },
      { href: '/blog/lite-vs-pro/', label: 'Lite vs Pro' },
      { href: '/products/arc-raiders-cheats/', label: 'Products hub' },
      { href: '/status/', label: 'Loader status' },
      { href: '/blog/use-codes/', label: 'After checkout setup' },
    ],
  },
  {
    id: 'combat',
    title: 'Shooting & map awareness',
    links: [
      { href: '/blog/esp/', label: 'map awareness' },
      { href: '/blog/aimbot/', label: 'Shot assistance' },
      { href: '/blog/arc-raiders-combat-assist-esp-explained/', label: 'Shooting and awareness' },
      { href: '/blog/map-overlay/', label: 'Reading floor spacing' },
      { href: '/products/arc-raiders-cheats/lite/', label: 'Buy Lite' },
      { href: '/products/arc-raiders-cheats/pro/', label: 'Buy Pro' },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & anti-cheat',
    links: [
      { href: '/blog/are-arc-raiders-cheats-safe/', label: 'Ban risk before buy' },
      { href: '/status/', label: 'status page' },
      { href: '/blog/patch-day/', label: 'Patch day' },
      { href: '/blog/eac-error/', label: 'anti-cheat errors' },
    ],
  },
  {
    id: 'recovery',
    title: 'HWID & accounts',
    links: [
      { href: '/blog/hwid/', label: 'HWID guide' },
      { href: '/products/arc-raiders-cheats/hwid-spoofer/', label: 'HWID spoofer' },
      { href: '/products/arc-raiders-cheats/ugc/', label: 'UGC appeals' },
      { href: '/blog/arc-raiders-accounts/', label: 'Accounts after ban' },
    ],
  },
];
