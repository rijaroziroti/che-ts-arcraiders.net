import fs from 'node:fs';
import path from 'node:path';

const patterns = [/wardogs/gi, /battlefield/gi, /bodycam/gi, /marathon/gi, /the isle/gi, /\boperator(?:s)?\b/gi, /\bweapons?\b/gi, /\bbullets?\b/gi, /\brecoil\b/gi, /\bheadshots?\b/gi, /\bwallhack\b/gi, /\bdrones?\b/gi, /\bmedkits?\b/gi, /\bskeletons?\b/gi, /\bflank(?:ing|s)?\b/gi, /\brifles?\b/gi];
const paths = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name === 'index.html') {
      const relative = path.relative('dist', path.dirname(file)).replaceAll('\\', '/');
      if (!relative.startsWith('go/')) paths.push(relative ? `/${relative}/` : '/');
    }
  }
}
walk('dist');
const findings = [];
for (const pathname of paths) {
  const response = await fetch('http://127.0.0.1:4321' + pathname);
  if (!response.ok || new URL(response.url).pathname !== pathname) continue;
  const html = await response.text();
  const visible = html.replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replaceAll('&nbsp;', ' ').replace(/\s+/g, ' ');
  const hits = patterns.map((re) => {
    const matches = [...visible.matchAll(re)];
    const first = matches[0];
    return { term: re.source, count: matches.length, example: first ? visible.slice(Math.max(0, first.index - 55), first.index + first[0].length + 65).trim() : '' };
  }).filter((hit) => hit.count);
  if (hits.length) findings.push({ pathname, hits });
}
console.log(JSON.stringify({ pagesChecked: paths.length, findings }, null, 2));
