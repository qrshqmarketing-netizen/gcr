import { SITE_URL } from '@/data/site';

// /robots.txt: everything open to crawlers (AI crawlers included) except the form endpoint, with the sitemap.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
