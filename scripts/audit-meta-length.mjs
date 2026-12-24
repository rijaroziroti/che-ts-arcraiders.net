/**
 * Fail if any PAGE_SEO / BLOG_POST_META / FORUM_POST_META description exceeds 150 chars.
 * Also scans dist/ meta tags after build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAX = 150;
const failures = [];

function decodeMeta(htmlEntity) {
  return htmlEntity
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractDescriptions(file, pattern) {
  const raw = fs.readFileSync(file, 'utf8');
  for (const m of raw.matchAll(pattern)) {
    failures.pushIfLong(m[1]?.replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim(), `${path.basename(file)}:${m[1]?.slice(0, 40)}…`);
  }
}

failures.pushIfLong = (text, label) => {
  if (!text) return;
  if (text.length > MAX) failures.push(`${label} → ${text.length} chars`);
};

const pageSeo = fs.readFileSync(path.join(root, 'src/config/pageSeo.ts'), 'utf8');
for (const m of pageSeo.matchAll(/description:\s*\n\s*'([^']+)'/g)) {
  failures.pushIfLong(m[1], `pageSeo ${m[1].slice(0, 35)}`);
}

const blogMeta = fs.readFileSync(path.join(root, 'src/config/blogPostMeta.ts'), 'utf8');
for (const m of blogMeta.matchAll(/description:\s*\n\s*'([^']+)'/g)) {
  failures.pushIfLong(m[1], `blogPostMeta ${m[1].slice(0, 35)}`);
}
for (const m of blogMeta.matchAll(/description: '([^']+)'/g)) {
  failures.pushIfLong(m[1], `blogPostMeta ${m[1].slice(0, 35)}`);
}

const forumMeta = fs.readFileSync(path.join(root, 'src/config/forumPostMeta.ts'), 'utf8');
for (const m of forumMeta.matchAll(/description:\s*\n\s*'([^']+)'/g)) {
  failures.pushIfLong(m[1], `forumPostMeta ${m[1].slice(0, 35)}`);
}

const dist = path.join(root, 'dist');
if (fs.existsSync(dist)) {
  const walk = (dir, out = []) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full, out);
      else if (e.name.endsWith('.html')) out.push(full);
    }
    return out;
  };
  for (const file of walk(dist)) {
    if (file.includes(`${path.sep}go${path.sep}`)) continue;
    const html = fs.readFileSync(file, 'utf8');
    const raw = html.match(/name="description" content="([^"]*)"/i)?.[1];
  const d = raw ? decodeMeta(raw) : '';
    if (d && d.length > MAX) {
      failures.push(`dist ${path.relative(dist, file)} → ${d.length} chars (decoded)`);
    }
  }
}

if (failures.length) {
  console.error('Meta description length audit FAILED (>150 chars):\n');
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}
console.log(`PASS  All checked meta descriptions ≤${MAX} characters.`);