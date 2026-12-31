// The phone cut of every hero photo (page speed, December 31 2026): a portrait phone only shows the middle of a wide photo, so it gets a file with just
// that part (3:4, full height) instead of the whole 2,400px picture. Drawn by components/HeroPhoto.jsx from public/images/phone/. After changing a hero
// photo (HERO.slides in data/site.js, data/heroSlides.js) run: node scripts/hero-phone.mjs   A missing cut falls back to the whole photo (data/phoneCuts.js).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const slides = read('data/heroSlides.js');
const names = new Set([...slides.matchAll(/'\/[a-z/-]*': '([^']+)'/g)].flatMap((m) => m[1].split(' ')).filter((n) => !n.startsWith('r:')));
const site = read('data/site.js');
for (const m of site.slice(site.indexOf('export const HERO ')).split('\n  finder:')[0].matchAll(/image: '\/images\/([\w-]+)\.webp'/g)) names.add(m[1]);
const dir = new URL('../public/images/phone/', import.meta.url).pathname;
mkdirSync(dir, { recursive: true });
const done = [];
for (const n of [...names].sort()) {
  const from = new URL(`../public/images/${n}.webp`, import.meta.url).pathname;
  if (!existsSync(from)) { console.log('no file', n); continue; }
  const { width, height } = await sharp(from).metadata();
  const h = Math.min(height, 1200), w = Math.round(h * 0.75), cut = Math.round(height * 0.75);
  if (cut >= width) { console.log('already narrow', n); continue; }
  await sharp(from).extract({ left: Math.round((width - cut) / 2), top: 0, width: cut, height }).resize(w, h).webp({ quality: 86 }).toFile(`${dir}${n}.webp`);
  done.push(n);
}
writeFileSync(new URL('../data/phoneCuts.js', import.meta.url), `// Written by scripts/hero-phone.mjs: the hero photos that have a phone cut in public/images/phone/\nexport const PHONE_CUTS = new Set(${JSON.stringify(done, null, 2).replace(/"/g, "'")});\n`);
console.log(done.length, 'phone cuts');
