/**
 * Thin or supporting blog URLs: noindex + canonical to the primary guide (avoids cannibalization).
 */
export const BLOG_CANONICAL_ALIASES: Record<string, string> = {
  elite: '/blog/lite-vs-pro/',
  'arc-raiders-patch-day-checklist': '/blog/patch-day/',
  'buy-arc-raiders-combat-assist-ranked': '/blog/buy-guide/',
  'undetected-arc-raiders-cheats': '/blog/are-arc-raiders-cheats-safe/',
  'arc-raiders-combat-assist-silent-magic-bullet': '/blog/recoil/',
  'arc-raiders-resources-aim': '/blog/recoil/',
  'arc-raiders-esp-ESP': '/blog/esp/',
  'arc-raiders-anti-cheat-undetected': '/blog/are-arc-raiders-cheats-safe/',
  dupe: '/blog/free/',
  roles: '/blog/bones/',
  vehicles: '/blog/map-overlay/',
  cameras: '/blog/fov/',
};

function normalizeBlogPath(path: string): string {
  let p = path.trim();
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

/** Canonical target when this slug should not compete in the index; undefined = self-canonical indexable. */
export function getBlogCanonicalPolicy(slug: string, supportOf?: string): string | undefined {
  const alias = BLOG_CANONICAL_ALIASES[slug];
  if (alias) return alias;
  if (supportOf?.trim()) return normalizeBlogPath(supportOf);
  return undefined;
}

export function isBlogSeoAlias(slug: string, supportOf?: string): boolean {
  return Boolean(getBlogCanonicalPolicy(slug, supportOf));
}
