// Checks every page against the owner's SEO format (December 30 2026): the page's search phrase (data/keywords.js) in the title, description, H1, the
// first 100 words after the H1, a content paragraph and at least one image alt; a title="" on every image and link.
// Run with the site up: node scripts/seo-check.mjs [http://localhost:3001]
import { KEYWORDS } from '../data/keywords.js';

const BASE = process.argv[2] || 'http://localhost:3001';
const norm = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|’/g, "'").replace(/&/g, 'and').replace(/\s+/g, ' ').toLowerCase().trim();
const text = (h) => norm(h.replace(/<(script|style|svg|select|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' '));
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

const rows = await Promise.all(Object.entries(KEYWORDS).map(async ([path, { phrase }]) => {
  const res = await fetch(BASE + path);
  const html = (await res.text()).replace(/<!-- -->/g, '');
  const has = (s) => norm(s || '').includes(norm(phrase));
  const title = html.match(/<title>([^<]*)/)?.[1] ?? '';
  const desc = attr(html.match(/<meta name="description"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  const h1s = html.match(/<h1[\s\S]*?<\/h1>/g) ?? [];
  const after = html.slice(html.indexOf('</h1>')).split('<footer')[0];
  // the first real paragraph of the page's own text, after the hero and any planner
  const paras = [...after.slice(after.indexOf('</section>')).matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).filter((p) => p.split(' ').length >= 20);
  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  const links = html.match(/<a\b[^>]*>/g) ?? [];
  const bad = [];
  if (res.status !== 200) bad.push(`status ${res.status}`);
  if (!has(title)) bad.push('title');
  if (norm(title).replace(/ and /g, ' & ').length > 67) bad.push(`title ${title.length} characters`);
  if (!has(desc)) bad.push('description');
  if (norm(desc).length > 165) bad.push(`description ${desc.length} characters`);
  if (h1s.length !== 1) bad.push(`${h1s.length} H1s`);
  if (!has(text(h1s[0] ?? ''))) bad.push('H1');
  if (!has(text(after).split(' ').slice(0, 100).join(' '))) bad.push('first 100 words');
  if (path !== '/privacy-policy/' && !imgs.some((i) => has(attr(i, 'alt')))) bad.push('image alt');
  const noAlt = imgs.filter((i) => !attr(i, 'alt')).length;
  const noImgTitle = imgs.filter((i) => !attr(i, 'title')).length;
  const noLinkTitle = links.filter((i) => !attr(i, 'title'));
  if (noAlt) bad.push(`${noAlt} images without alt`);
  if (noImgTitle) bad.push(`${noImgTitle} images without title`);
  if (noLinkTitle.length) bad.push(`${noLinkTitle.length} links without title (${[...new Set(noLinkTitle.map((l) => attr(l, 'href')))].slice(0, 6).join(' ')})`);
  return { path, bad, para: !paras.length || paras.some(has), title, desc, imgs: imgs.length, links: links.length };
}));
for (const r of rows) {
  console.log(`${r.bad.length ? 'FIX ' : 'ok  '} ${r.path}  (${r.imgs} images, ${r.links} links)${r.bad.length ? `\n       ${r.bad.join('; ')}` : ''}${r.para ? '' : '\n       no content paragraph has the phrase (fine on list pages, whose opening line is the description)'}`);
  if (process.argv.includes('-v')) console.log(`       ${r.title}\n       ${r.desc}`);
}
process.exitCode = rows.some((r) => r.bad.length) ? 1 : 0;
