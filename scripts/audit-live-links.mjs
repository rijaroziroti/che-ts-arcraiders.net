import fs from 'node:fs';
import path from 'node:path';

const base = 'http://127.0.0.1:4321';
const routes = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name === 'index.html') {
      const relative = path.relative('dist', path.dirname(file)).replaceAll('\\', '/');
      if (!relative.startsWith('go/')) routes.push(relative ? `/${relative}/` : '/');
    }
  }
}
walk('dist');
const refs = new Map();
const external = new Map();
const missing = [];
for (const route of routes) {
  const response = await fetch(base + route);
  if (!response.ok) { missing.push({ source: route, target: route, status: response.status }); continue; }
  if (new URL(response.url).pathname !== route) continue;
  const html = await response.text();
  for (const match of html.matchAll(/<(a|img)\b[^>]*>/gi)) {
    const kind = match[1].toLowerCase();
    const raw = match[0].match(new RegExp(`\\b${kind === 'a' ? 'href' : 'src'}="([^"]+)"`, 'i'))?.[1];
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) continue;
    const url = new URL(raw.replaceAll('&amp;', '&'), base + route);
    if (url.origin !== base && url.hostname !== 'cheatsarcraiders.net') {
      if (kind === 'a') external.set(url.href, (external.get(url.href) ?? 0) + 1);
      continue;
    }
    const target = url.pathname;
    if (!refs.has(target)) refs.set(target, { kind, sources: [] });
    refs.get(target).sources.push(route);
  }
}
const entries = [...refs.entries()];
for (let start = 0; start < entries.length; start += 12) {
  await Promise.all(entries.slice(start, start + 12).map(async ([target, ref]) => {
    try {
      const response = await fetch(base + target, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(10000) });
      if (response.status >= 400) missing.push({ target, status: response.status, kind: ref.kind, sources: [...new Set(ref.sources)].slice(0, 5), references: ref.sources.length });
    } catch (error) { missing.push({ target, status: error.message, kind: ref.kind, sources: [...new Set(ref.sources)].slice(0, 5) }); }
  }));
}
console.log(JSON.stringify({ pagesScanned: routes.length, uniqueInternalTargets: refs.size, externalLinks: [...external].map(([url, count]) => ({ url, count })), broken: missing.sort((a, b) => a.target.localeCompare(b.target)) }, null, 2));
