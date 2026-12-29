import { PATHS } from '@/data/paths';
import { SHOWN_PHOTOS } from '@/data/gallery';
import { heroSlides } from '@/data/heroSlides';
import { POSTS } from '@/data/posts';
import { SITE_URL, offered } from '@/data/site';
import { SITE_UPDATED } from '@/data/knowledge';

// /sitemap.xml: the home page and every address in data/paths.js (the same list proxy.js allows), with the photos on the service pages and the gallery.
// The articles were last rewritten on POSTS_UPDATED (their publish dates are years older, and lastmod means the last real change): move it when one changes.
const POSTS_UPDATED = '2026-12-15';
const abs = (src) => (src.startsWith('http') ? src : `${SITE_URL}${src}`);

export default function sitemap() {
  const posts = new Set(POSTS.map((p) => p.path));
  return ['/', ...PATHS.filter(offered)].map((path) => {
    const photos = path === '/gallery/' ? SHOWN_PHOTOS : (heroSlides(path) ?? []);
    return { url: `${SITE_URL}${path}`, lastModified: posts.has(path) ? POSTS_UPDATED : SITE_UPDATED, ...(photos.length ? { images: photos.map((x) => abs(x.src)) } : {}) };
  });
}
