// The one search phrase each page is written for (owner, December 30 2026: "follow this keyword format for SEO": meta data, H1, the first 100 words
// of the content, image alt text and title="" attributes). `phrase` has to appear in the page's title, description, H1, opening text and first
// photo's alt; `tip` is the title="" of every link to the page. Check with: node scripts/seo-check.mjs
// Light on purpose: client components import it.
export const KEYWORDS = {
  '/': { phrase: 'luxury home remodeling contractor', tip: 'Golden City Remodeling, luxury home remodeling contractor' },
  '/residential-remodeling/': { phrase: 'luxury home remodeling', tip: 'Luxury home remodeling, planned as one project' },
  '/room-additions/': { phrase: 'luxury home additions', tip: 'Luxury home additions and new rooms' },
  '/adu-garage-conversions/': { phrase: 'luxury ADUs and garage conversions', tip: 'Luxury ADUs and garage conversions' },
  '/kitchen-remodeling/': { phrase: 'luxury kitchen remodeling', tip: 'Luxury kitchen remodeling' },
  '/bathroom-remodeling/': { phrase: 'luxury bathroom remodeling', tip: 'Luxury bathroom remodeling' },
  '/landscape-hardscape/': { phrase: 'luxury landscape and hardscape', tip: 'Luxury landscape and hardscape design' },
  '/pools/': { phrase: 'luxury pool design', tip: 'Luxury pool design and construction' },
  '/roofing/': { phrase: 'luxury home roofing contractor', tip: 'Luxury home roofing contractor' },
  '/services/': { phrase: 'luxury home remodeling services', tip: 'All luxury home remodeling services' },
  '/gallery/': { phrase: 'luxury home remodeling gallery', tip: 'Luxury home remodeling gallery' },
  '/free-estimates/': { phrase: 'free luxury remodeling consultation', tip: 'Book a free luxury remodeling consultation' },
  '/contact-us/': { phrase: 'contact Golden City Remodeling', tip: 'Contact Golden City Remodeling' },
  '/about-us/': { phrase: 'family-owned remodeling contractor', tip: 'About our family-owned remodeling contractor' },
  '/careers/': { phrase: 'roofing jobs', tip: 'Roofing jobs at Golden City Remodeling' },
  '/blogs/': { phrase: 'home improvement guides', tip: 'Home improvement guides' },
  '/privacy-policy/': { phrase: 'privacy policy', tip: 'Golden City Remodeling privacy policy' },
  '/4-types-of-roof-tiles/': { phrase: 'types of roof tiles', tip: '4 types of roof tiles compared' },
  '/patio-roof-vs-pergola/': { phrase: 'patio roof vs. pergola', tip: 'Patio roof vs. pergola compared' },
  '/just-5-of-our-favorite-angelus-paving-stones/': { phrase: 'Angelus Paving Stones', tip: 'Angelus Paving Stones: 5 favorite styles' },
};

// "Luxury kitchen remodeling: a dark walnut kitchen with…": the page's main photo, for its alt text
const upper = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export function keywordAlt(path, alt) {
  const phrase = KEYWORDS[path]?.phrase;
  if (!phrase || !alt || alt.toLowerCase().includes(phrase.toLowerCase())) return alt;
  return `${upper(phrase)}: ${alt.replace(/^(An?|The) /, (m) => m.toLowerCase())}`;
}

// The title="" of a link, from its address (components/Anchor.jsx)
export function linkTitle(href) {
  if (href === '/mcp/') return 'Connect your AI assistant to Golden City Remodeling';
  if (typeof href !== 'string') return undefined;
  if (href.startsWith('tel:')) return 'Call Golden City Remodeling';
  if (href.startsWith('mailto:')) return 'Email Golden City Remodeling';
  if (href === '#contact') return KEYWORDS['/free-estimates/'].tip;
  if (href === '#services') return KEYWORDS['/services/'].tip;
  if (/^#[a-z]/.test(href)) return `Go to the ${href.slice(1).replace(/-/g, ' ')} section`;
  if (/^https?:/.test(href)) return `Opens ${new URL(href).hostname.replace(/^www\./, '')}`;
  return KEYWORDS[href.split(/[?#]/)[0]]?.tip;
}
