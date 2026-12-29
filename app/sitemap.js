import { PATHS } from '@/data/paths';
import { SHOWN_PHOTOS } from '@/data/gallery';
import { POSTS } from '@/data/posts';
import { SITE_URL, offered } from '@/data/site';
import { SITE_UPDATED } from '@/data/knowledge';

// /sitemap.xml: the home page and every address in data/paths.js (the same list proxy.js allows), with each post's own date and the gallery's photos.
export default function sitemap() {
  const postDate = Object.fromEntries(POSTS.map((p) => [p.path, p.date]));
  return ['/', ...PATHS.filter(offered)].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: postDate[path] ?? SITE_UPDATED, ...(path === '/gallery/' ? { images: SHOWN_PHOTOS.map((x) => `${SITE_URL}${x.src}`) } : {}) }));
}
