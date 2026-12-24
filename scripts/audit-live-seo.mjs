import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const name = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(name);
    else if (entry.name === 'index.html') files.push(name);
  }
}
walk(root);
const paths = files.map((file) => {
  const relative = path.relative(root, path.dirname(file)).replaceAll('\\', '/');
  return relative ? `/${relative}/` : '/';
}).filter((pathname) => !pathname.startsWith('/go/'));
const decode = (text = '') => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&#x27;', "'");
const attr = (tag, key) => decode(tag.match(new RegExp(`\\b${key}="([^"]*)"`, 'i'))?.[1] ?? '');
const tag = (html, pattern) => html.match(pattern)?.[0] ?? '';
const issues = [];
const pages = [];
let redirects = 0;
let imageCount = 0;
for (const pathname of paths) {
  let response;
  try { response = await fetch(`http://127.0.0.1:4321${pathname}`); }
  catch (error) { issues.push(`${pathname} fetch error: ${error.message}`); continue; }
  if (!response.ok) { issues.push(`${pathname} HTTP ${response.status}`); continue; }
  if (new URL(response.url).pathname !== pathname) { redirects++; continue; } // Existing redirect aliases are not separate pages.
  const html = await response.text();
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '');
  const description = attr(tag(html, /<meta\b[^>]*name="description"[^>]*>/i), 'content');
  const robots = attr(tag(html, /<meta\b[^>]*name="robots"[^>]*>/i), 'content');
  const canonical = attr(tag(html, /<link\b[^>]*rel="canonical"[^>]*>/i), 'href');
  const ogImage = attr(tag(html, /<meta\b[^>]*property="og:image"[^>]*>/i), 'content');
  if (ogImage.startsWith('https://cheatsarcraiders.net/')) {
    const assetPath = new URL(ogImage).pathname.replace(/^\//, '');
    if (!fs.existsSync(path.join('public', assetPath)) && !fs.existsSync(path.join('dist', assetPath))) issues.push(`${pathname} missing OG image ${assetPath}`);
  }
  const hreflang = [...html.matchAll(/<link\b[^>]*hreflang="([^"]+)"[^>]*>/gi)].map((match) => ({ lang: match[1], href: attr(match[0], 'href') }));
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  imageCount += images.length;
  const h1Count = [...html.matchAll(/<h1\b/gi)].length;
  if (h1Count !== 1) issues.push(`${pathname} H1 count ${h1Count}`);
  for (const script of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(script[1]); }
    catch { issues.push(`${pathname} invalid JSON-LD`); }
  }
  if (!title) issues.push(`${pathname} missing title`);
  if (!description) issues.push(`${pathname} missing description`);
  if (/\b(operator|enemy|bullet|recoil|weapon|headshot|bite.assist|skeleton|loot esp|team fight|grow server|pvp)\b/i.test(`${title} ${description}`)) issues.push(`${pathname} shooter language in metadata: ${title}`);
  if (description.length > 150) issues.push(`${pathname} description ${description.length} chars`);
  if (title.length > 60) issues.push(`${pathname} title ${title.length} chars`);
  if (!canonical) issues.push(`${pathname} missing canonical`);
  if (!robots.includes('noindex') && canonical !== `https://cheatsarcraiders.net${pathname}`) issues.push(`${pathname} indexable canonical ${canonical}`);
  if (robots.includes('noindex') && hreflang.length) issues.push(`${pathname} noindex with hreflang`);
  for (const image of images) if (!/\balt="[^"]*"/i.test(image)) issues.push(`${pathname} image missing alt ${attr(image, 'src')}`);
  pages.push({ pathname, title, description, robots, canonical, hreflang });
}
for (const field of ['title', 'description']) {
  const values = new Map();
  for (const page of pages.filter((page) => !page.robots.includes('noindex'))) {
    const key = page[field].toLowerCase().trim();
    values.set(key, [...(values.get(key) ?? []), page.pathname]);
  }
  for (const [value, occurrences] of values) if (value && occurrences.length > 1) issues.push(`duplicate ${field}: ${occurrences.join(', ')} | ${value}`);
}
console.log(JSON.stringify({ audited: pages.length, indexable: pages.filter((page) => !page.robots.includes('noindex')).length, intentionalNoindex: pages.filter((page) => page.robots.includes('noindex')).length, redirects, imagesChecked: imageCount, issues }, null, 2));
