/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The current site's addresses end in a slash; keep them identical so links and search results keep working
  trailingSlash: true,
  // Pages on the current site that aren't rebuilt here: the empty projects page, the old ad landing page and the form thank-you pages
  async redirects() {
    return [
      { source: '/feed/', destination: '/feed.xml', permanent: true },
      { source: '/my-projects/', destination: '/', permanent: true },
      { source: '/golden-city-remodeling-landing-roofers-in-los-angeles/', destination: '/roofing/', permanent: true },
      // Location pages removed (owner, December 15 2026): they go to the roofing page
      { source: '/roofing-company-in-los-angeles/', destination: '/roofing/', permanent: true },
      { source: '/roofing-in-pasadena-ca/', destination: '/roofing/', permanent: true },
      { source: '/roofing-contractors-in-whittier-ca/', destination: '/roofing/', permanent: true },
      { source: '/roofing-contractors-in-burbank-ca/', destination: '/roofing/', permanent: true },
      // Services we no longer provide (owner, December 29 2026; RETIRED in data/site.js): each goes to the closest one we do
      { source: '/lifetime-paint/', destination: '/residential-remodeling/', permanent: true },
      { source: '/exterior-painting/', destination: '/residential-remodeling/', permanent: true },
      { source: '/window-replacement/', destination: '/residential-remodeling/', permanent: true },
      { source: '/siding-replacement/', destination: '/residential-remodeling/', permanent: true },
      { source: '/earthquake-retrofitting/', destination: '/residential-remodeling/', permanent: true },
      { source: '/foundation-repair/', destination: '/residential-remodeling/', permanent: true },
      { source: '/solar-panel/', destination: '/roofing/', permanent: true },
      { source: '/commercial-exterior-services/', destination: '/services/', permanent: true },
      { source: '/commercial-remodeling/', destination: '/services/', permanent: true },
      { source: '/free-estimate-thanks/', destination: '/free-estimates/', permanent: true },
      { source: '/thank-you/', destination: '/contact-us/', permanent: true },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75, 80],
    // The photos still live on the current WordPress site. Copy them into public/images and drop this entry before that site is retired.
    remotePatterns: [{ protocol: 'https', hostname: 'gcr-socal.com', port: '', pathname: '/wp-content/uploads/**', search: '' }],
  },
};

export default nextConfig;
