// Internal links between pages (owner, December 18 2026: "interlink the pages in a strategic way"; cut down December 29 2026 with the site itself):
// - service pages suggest the services in RELATED (the natural next step or add-on, three at most);
// - every post ends with the service pages it supports (POST_SERVICES) and lists the other posts.
// A new service page needs a RELATED row; a new post a POST_SERVICES row. Only link to pages that exist (data/paths.js).

// Service page -> the services to suggest next, best first
export const RELATED = {
  '/roofing/': ['/residential-remodeling/', '/room-additions/', '/adu-garage-conversions/'],
  '/residential-remodeling/': ['/kitchen-remodeling/', '/bathroom-remodeling/', '/room-additions/'],
  '/kitchen-remodeling/': ['/bathroom-remodeling/', '/residential-remodeling/', '/room-additions/'],
  '/bathroom-remodeling/': ['/kitchen-remodeling/', '/residential-remodeling/', '/room-additions/'],
  '/room-additions/': ['/adu-garage-conversions/', '/residential-remodeling/', '/kitchen-remodeling/'],
  '/adu-garage-conversions/': ['/room-additions/', '/residential-remodeling/', '/landscape-hardscape/'],
  '/landscape-hardscape/': ['/pools/', '/adu-garage-conversions/', '/residential-remodeling/'],
  '/pools/': ['/landscape-hardscape/', '/adu-garage-conversions/', '/residential-remodeling/'],
};

// Post slug -> the service pages it supports, main one first
export const POST_SERVICES = {
  '4-types-of-roof-tiles': ['/roofing/'],
  'patio-roof-vs-pergola': ['/landscape-hardscape/', '/pools/'],
  'just-5-of-our-favorite-angelus-paving-stones': ['/landscape-hardscape/', '/pools/'],
};

// For a post's "More articles": posts about the same service first, then the same category, then the rest, each group ordered by how
// close the post is in the list (its neighbours, not always the newest), so every post gets linked from a few others
export function morePosts(post, posts, max = 4) {
  const at = posts.findIndex((p) => p.slug === post.slug);
  const near = (list) => [...list].sort((a, b) => Math.abs(posts.indexOf(a) - at) - Math.abs(posts.indexOf(b) - at));
  const mine = POST_SERVICES[post.slug] || [];
  const others = posts.filter((p) => p.slug !== post.slug);
  const shared = others.filter((p) => (POST_SERVICES[p.slug] || []).some((s) => mine.includes(s)));
  const sameCat = others.filter((p) => p.category === post.category);
  return [...new Map([...near(shared), ...near(sameCat), ...near(others)].map((p) => [p.slug, p])).values()].slice(0, max);
}
