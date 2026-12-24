/**
 * Fail if other-game filenames or copy remain in shippable trees (excl. node_modules/dist).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const skipDirs = new Set(['node_modules', 'dist', '.git', '.astro', '_clone_tmp']);
const filenameBad = [/league-/i, /favicon-league/i, /nba-2k26/i, /nba2k26/i, /^nba-/i, /cheatslol/i];
const copyBad = [
  /\bLeague of Legends\b/i,
  /\bcheatslol\.com\b/i,
  /\bnba\s*2k26\b/i,
  /\/products\/league-cheats\//i,
  /\/blog\/are-league-cheats-safe\//i,
];
const scanDirs = ['public', 'assets', 'src', 'scripts'];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const failures = [];

for (const relDir of scanDirs) {
  for (const file of walk(path.join(root, relDir))) {
    const base = path.basename(file);
    if (filenameBad.some((re) => re.test(base))) {
      failures.push(`forbidden filename: ${path.relative(root, file)}`);
    }
    if (!/\.(ts|astro|mjs|js|md|txt|json|css|svg|webmanifest)$/.test(base)) continue;
    if (file.includes(`${path.sep}starwind${path.sep}`)) continue;
    if (base === 'purge-leftover-games.mjs' || base === 'audit-leftover-games.mjs') continue;
    if (file.includes('agentic-seo-audit') || file.includes('verify-site-seo')) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const re of copyBad) {
      if (re.test(text)) failures.push(`${path.relative(root, file)} matches ${re}`);
    }
  }
}

if (failures.length) {
  console.error(`FAIL: ${failures.length} leftover-game issue(s):`);
  for (const f of failures.slice(0, 20)) console.error(`  ${f}`);
  process.exit(1);
}

console.log('OK: no other-game filenames or forbidden copy in public/assets/src/scripts.');