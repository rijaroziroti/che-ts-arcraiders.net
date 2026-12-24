import { build } from 'esbuild';

const bundled = await build({
  entryPoints: ['src/data/blog.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
  logLevel: 'silent',
});
const source = bundled.outputFiles[0].text;
const { blogPosts, getEffectiveReadTime } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);

function blockText(block) {
  if ('text' in block) return block.text;
  if ('items' in block) return block.items.join(' ');
  if ('rows' in block) return [...block.headers, ...block.rows.flat()].join(' ');
  return '';
}

for (const post of blogPosts) {
  const prose = [post.title, post.desc, ...post.body.map(blockText), ...(post.faqs ?? []).flatMap((faq) => [faq.q, faq.a])].join(' ');
  const words = prose.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim().split(/\s+/).filter(Boolean).length;
  console.log(`${String(words).padStart(4)}  ${getEffectiveReadTime(post).padStart(11)}  ${post.slug}`);
}
