/** Remove other-game image assets and scrub leftover game strings in src/public/scripts. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const skip = new Set(['node_modules', '.git', '.astro', 'docs', '_clone_tmp']);

const deletePatterns = [
  /league-/i,
  /favicon-league/i,
  /nba-2k26/i,
  /nba2k26/i,
  /^nba-/i,
  /cheatslol/i,
  /lol-logo/i,
];

/** Unreferenced legacy source assets (safe after ARC Raiders brand pipeline). */
const deleteExactPublic = new Set([
  'league-logo-source.webp',
  'favicon-league.png',
  'shared-logo.png',
  'shared-logo-source.webp',
  'navbar-logo.png',
  'navbar-logo-source.jpg',
  'tab-favicon-source.png',
]);

const deleteExactImages = new Set(['arc-raiders-court.svg']);

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function shouldDeleteAsset(filePath) {
  const base = path.basename(filePath);
  const rel = path.relative(root, filePath).replace(/\\/g, '/');
  if (rel.startsWith('public/') && deleteExactPublic.has(base)) return true;
  if (rel.startsWith('public/images/') && deleteExactImages.has(base)) return true;
  if (!rel.startsWith('public/') && !rel.startsWith('assets/') && !rel.startsWith('dist/')) return false;
  return deletePatterns.some((re) => re.test(base));
}

let deleted = 0;
for (const dir of ['public', 'assets', 'dist']) {
  for (const file of walk(path.join(root, dir))) {
    if (!shouldDeleteAsset(file)) continue;
    fs.unlinkSync(file);
    console.log('deleted', path.relative(root, file));
    deleted += 1;
  }
}

const textFixes = [
  [/marc raidersading/g, 'misleading'],
  [/green release/gi, 'clean shots'],
  [/court vision/gi, 'map awareness'],
  [/shot timing/gi, 'aim timing'],
  [/player builds/gi, 'loadout builds'],
  [/Shooting, builds & gameplay talk/g, 'Raids, loadouts & extraction talk'],
  [/basketball/gi, 'raid'],
  [/Basketball/g, 'Raid'],
  [/nba-2k26/gi, 'arc-raiders'],
  [/NBA2K26/gi, 'ARC_RAIDERS'],
  [/nba 2k26/gi, 'ARC Raiders'],
  [/\bNBA\b/g, 'ARC Raiders'],
  [/\b2K26\b/g, ''],
];

function walkSrc(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkSrc(full));
    else if (
      /\.(ts|astro|mjs|js|txt|json|css|svg|md|webmanifest)$/.test(ent.name) ||
      ent.name === '_redirects'
    )
      out.push(full);
  }
  return out;
}

for (const file of [
  ...walkSrc(path.join(root, 'src')),
  ...walkSrc(path.join(root, 'public')),
  ...walkSrc(path.join(root, 'scripts')),
]) {
  if (file.includes('purge-leftover-games')) continue;
  let text = fs.readFileSync(file, 'utf8');
  let next = text;
  for (const [re, rep] of textFixes) next = next.replace(re, rep);
  if (next !== text) fs.writeFileSync(file, next);
}

console.log(`Purge complete (${deleted} asset(s) removed).`);