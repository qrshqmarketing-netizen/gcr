// Internal links between pages (owner, December 18 2026: "interlink the pages in a strategic way"). Three topic clusters (roofing,
// commercial, home remodeling and exteriors), each with its service pages and the blog posts that support them:
// - every service page ends with "Related services" (RELATED, the natural next step or add-on, three at most) and the posts written for it
//   (POST_SERVICES inverted, newest first, topped up from its related services' posts);
// - every post ends with the service pages it supports, and its "More articles" list starts with posts about the same service;
// - roofing and commercial pages get their own side-column list (they aren't in the header menu, which leads with remodeling);
// - /services/ lists residential and commercial services.
// A new service page needs a RELATED row; a new post a POST_SERVICES row. Only link to pages that exist (data/paths.js).

export const ROOFING_NAV = {
  label: 'Roofing',
  items: [
    { label: 'Roofing overview', href: '/roofing/' },
    { label: 'Roof Inspections', href: '/roofing/roof-inspections/' },
    { label: 'Roof Repair', href: '/roofing/roof-repair/' },
    { label: 'Roof Leak Repair', href: '/roofing/roof-leak-repair/' },
    { label: 'Emergency Roof Repair', href: '/roofing/emergency-roof-repair/' },
    { label: 'Storm Damage Roof Repair', href: '/roofing/storm-damage-roof-repair/' },
    { label: 'Wind Damage Roof Repair', href: '/roofing/wind-damage-roof-repair/' },
    { label: 'Roof Insurance Claim', href: '/roofing/roof-insurance-claim/' },
    { label: 'Roof Replacement', href: '/roofing/roof-replacement/' },
    { label: 'New Roof Installation', href: '/roofing/new-roof-installation/' },
    { label: 'Accurate Roof Quote', href: '/roofing/accurate-roof-quote/' },
  ],
};

export const COMMERCIAL_NAV = {
  label: 'Commercial',
  items: [
    { label: 'Commercial Roofing', href: '/commercial-roofing-services/' },
    { label: 'Commercial Exterior Painting', href: '/commercial-exterior-services/' },
    { label: 'Commercial Remodeling', href: '/commercial-remodeling/' },
  ],
};

// Service page -> the services to suggest next, best first
export const RELATED = {
  '/roofing/': ['/roofing/roof-inspections/', '/roofing/accurate-roof-quote/', '/commercial-roofing-services/'],
  '/roofing/roof-inspections/': ['/roofing/roof-repair/', '/roofing/roof-replacement/', '/roofing/roof-insurance-claim/'],
  '/roofing/roof-repair/': ['/roofing/roof-leak-repair/', '/roofing/emergency-roof-repair/', '/roofing/roof-inspections/'],
  '/roofing/roof-leak-repair/': ['/roofing/emergency-roof-repair/', '/roofing/roof-repair/', '/roofing/roof-inspections/'],
  '/roofing/emergency-roof-repair/': ['/roofing/roof-leak-repair/', '/roofing/storm-damage-roof-repair/', '/roofing/roof-insurance-claim/'],
  '/roofing/storm-damage-roof-repair/': ['/roofing/roof-insurance-claim/', '/roofing/wind-damage-roof-repair/', '/roofing/emergency-roof-repair/'],
  '/roofing/wind-damage-roof-repair/': ['/roofing/storm-damage-roof-repair/', '/roofing/roof-insurance-claim/', '/roofing/roof-repair/'],
  '/roofing/roof-insurance-claim/': ['/roofing/storm-damage-roof-repair/', '/roofing/wind-damage-roof-repair/', '/roofing/roof-inspections/'],
  '/roofing/roof-replacement/': ['/roofing/new-roof-installation/', '/roofing/accurate-roof-quote/', '/solar-panel/'],
  '/roofing/new-roof-installation/': ['/roofing/roof-replacement/', '/roofing/accurate-roof-quote/', '/solar-panel/'],
  '/roofing/accurate-roof-quote/': ['/roofing/roof-inspections/', '/roofing/roof-replacement/', '/roofing/new-roof-installation/'],
  '/residential-remodeling/': ['/kitchen-remodeling/', '/bathroom-remodeling/', '/room-additions/'],
  '/kitchen-remodeling/': ['/bathroom-remodeling/', '/residential-remodeling/', '/room-additions/'],
  '/bathroom-remodeling/': ['/kitchen-remodeling/', '/residential-remodeling/', '/room-additions/'],
  '/room-additions/': ['/adu-garage-conversions/', '/residential-remodeling/', '/window-replacement/'],
  '/adu-garage-conversions/': ['/room-additions/', '/residential-remodeling/', '/solar-panel/'],
  '/exterior-painting/': ['/lifetime-paint/', '/siding-replacement/', '/window-replacement/'],
  '/lifetime-paint/': ['/exterior-painting/', '/siding-replacement/', '/window-replacement/'],
  '/siding-replacement/': ['/exterior-painting/', '/window-replacement/', '/lifetime-paint/'],
  '/window-replacement/': ['/siding-replacement/', '/exterior-painting/', '/solar-panel/'],
  '/solar-panel/': ['/roofing/roof-replacement/', '/roofing/new-roof-installation/', '/window-replacement/'],
  '/patio-covers/': ['/pavers-and-cement/', '/room-additions/', '/exterior-painting/'],
  '/pavers-and-cement/': ['/patio-covers/', '/foundation-repair/', '/exterior-painting/'],
  '/foundation-repair/': ['/earthquake-retrofitting/', '/pavers-and-cement/', '/residential-remodeling/'],
  '/earthquake-retrofitting/': ['/foundation-repair/', '/residential-remodeling/', '/adu-garage-conversions/'],
  '/commercial-roofing-services/': ['/commercial-exterior-services/', '/commercial-remodeling/', '/roofing/roof-inspections/'],
  '/commercial-exterior-services/': ['/commercial-remodeling/', '/commercial-roofing-services/', '/lifetime-paint/'],
  '/commercial-remodeling/': ['/commercial-exterior-services/', '/commercial-roofing-services/'],
};

// Post slug -> the service pages it supports, main one first
export const POST_SERVICES = {
  'parts-of-a-roof-system-explained': ['/roofing/roof-replacement/', '/roofing/roof-inspections/'],
  '4-types-of-roof-tiles': ['/roofing/new-roof-installation/', '/roofing/roof-replacement/'],
  'what-is-roof-flashing': ['/roofing/roof-leak-repair/', '/roofing/roof-repair/'],
  'how-to-cool-your-roof-in-the-summer': ['/roofing/roof-replacement/', '/solar-panel/'],
  'when-to-replace-roofing': ['/roofing/roof-replacement/', '/roofing/accurate-roof-quote/'],
  'benefits-of-a-roof-inspection-in-los-angeles': ['/roofing/roof-inspections/', '/roofing/roof-repair/'],
  'los-angeles-commercial-roofing-contractors': ['/commercial-roofing-services/'],
  'are-roof-tiles-in-los-angeles-right-for-you': ['/roofing/new-roof-installation/', '/roofing/roof-replacement/'],
  '3-signs-roof-repair-in-los-angeles': ['/roofing/roof-repair/', '/roofing/roof-leak-repair/'],
  'metal-roofs-vs-asphalt-shingles': ['/roofing/roof-replacement/', '/roofing/new-roof-installation/'],
  'the-importance-of-a-commercial-roof-inspection': ['/commercial-roofing-services/'],
  '5-signs-you-need-a-commercial-roof-replacement': ['/commercial-roofing-services/'],
  '4-reasons-you-need-commercial-roof-leak-repairs': ['/commercial-roofing-services/'],
  'what-to-look-for-in-commercial-roofing-contractors': ['/commercial-roofing-services/'],
  'the-4-most-common-roof-repairs': ['/roofing/roof-repair/', '/roofing/roof-leak-repair/'],
  'how-to-repair-a-roof-leak': ['/roofing/roof-leak-repair/', '/roofing/emergency-roof-repair/'],
  'patio-roof-vs-pergola': ['/patio-covers/', '/pavers-and-cement/'],
  '3-commercial-roof-types-explained': ['/commercial-roofing-services/'],
  'can-you-use-exterior-paint-inside': ['/exterior-painting/', '/lifetime-paint/'],
  '6-qualities-to-look-for-in-a-roofing-company': ['/roofing/', '/roofing/accurate-roof-quote/'],
  'argon-gas-windows-frequently-asked-questions': ['/window-replacement/'],
  'just-5-of-our-favorite-angelus-paving-stones': ['/pavers-and-cement/', '/patio-covers/'],
  'how-to-choose-the-right-exterior-house-paint-colors': ['/exterior-painting/', '/lifetime-paint/'],
  'everything-you-need-to-know-about-primer': ['/exterior-painting/', '/lifetime-paint/'],
  '3-types-of-roof-shingles-explained': ['/roofing/new-roof-installation/', '/roofing/roof-replacement/'],
  'earthquake-preparedness': ['/earthquake-retrofitting/', '/foundation-repair/'],
  'signs-you-need-a-new-roof': ['/roofing/roof-replacement/', '/roofing/roof-inspections/'],
  'what-is-the-purpose-of-argon-gas-windows': ['/window-replacement/'],
  '5-benefits-of-tile-roofing': ['/roofing/new-roof-installation/', '/roofing/roof-replacement/'],
  'can-solar-energy-be-stored': ['/solar-panel/'],
};

// Posts (newest first, as given) written for a service page; topped up from its related services' posts
export function postsForService(path, posts, max = 3) {
  const own = posts.filter((p) => POST_SERVICES[p.slug]?.includes(path));
  const more = (RELATED[path] || []).flatMap((r) => posts.filter((p) => POST_SERVICES[p.slug]?.[0] === r));
  return [...new Map([...own, ...more].map((p) => [p.slug, p])).values()].slice(0, max);
}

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

// The side-column list for a page outside the header menu groups
export function navFor(path, group) {
  if (group === 'roofing' || ROOFING_NAV.items.some((i) => i.href === path)) return ROOFING_NAV;
  if (group === 'commercial' || COMMERCIAL_NAV.items.some((i) => i.href === path)) return COMMERCIAL_NAV;
  return null;
}
