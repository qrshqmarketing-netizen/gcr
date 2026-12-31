/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The current site's addresses end in a slash; keep them identical so links and search results keep working
  trailingSlash: true,
  // Pages on the current site that aren't rebuilt here: the empty projects page, the old ad landing page and the form thank-you pages
  // Every page points AI assistants to the MCP server and the text version of the site
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'Link', value: '</openapi.json>; rel="service-desc"; type="application/vnd.oai.openapi+json;version=3.1", </.well-known/ai-catalog.json>; rel="describedby"; type="application/ai-catalog+json", </llms.txt>; rel="alternate"; type="text/plain"; title="llms.txt"' }] },
      // Photos, posters and logos stay in the visitor's browser for 30 days (they used to be asked for again on every page)
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
    ];
  },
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
      // Pages and articles removed (owner, December 29 2026: only what the menus link, plus three articles): each goes to the closest page we kept
      { source: '/lifetime-paint/', destination: '/residential-remodeling/', permanent: true },
      { source: '/exterior-painting/', destination: '/residential-remodeling/', permanent: true },
      { source: '/window-replacement/', destination: '/residential-remodeling/', permanent: true },
      { source: '/earthquake-retrofitting/', destination: '/residential-remodeling/', permanent: true },
      { source: '/foundation-repair/', destination: '/residential-remodeling/', permanent: true },
      { source: '/solar-panel/', destination: '/roofing/', permanent: true },
      { source: '/siding-replacement/', destination: '/residential-remodeling/', permanent: true },
      { source: '/commercial-exterior-services/', destination: '/services/', permanent: true },
      { source: '/commercial-remodeling/', destination: '/services/', permanent: true },
      { source: '/commercial-roofing-services/', destination: '/roofing/', permanent: true },
      { source: '/patio-covers/', destination: '/landscape-hardscape/', permanent: true },
      { source: '/pavers-and-cement/', destination: '/landscape-hardscape/', permanent: true },
      { source: '/roofing/roof-inspections/', destination: '/roofing/', permanent: true },
      { source: '/roofing/roof-repair/', destination: '/roofing/', permanent: true },
      { source: '/roofing/roof-replacement/', destination: '/roofing/', permanent: true },
      { source: '/roofing/new-roof-installation/', destination: '/roofing/', permanent: true },
      { source: '/roofing/storm-damage-roof-repair/', destination: '/roofing/', permanent: true },
      { source: '/roofing/wind-damage-roof-repair/', destination: '/roofing/', permanent: true },
      { source: '/roofing/roof-leak-repair/', destination: '/roofing/', permanent: true },
      { source: '/roofing/emergency-roof-repair/', destination: '/roofing/', permanent: true },
      { source: '/roofing/roof-insurance-claim/', destination: '/roofing/', permanent: true },
      { source: '/roofing/accurate-roof-quote/', destination: '/roofing/', permanent: true },
      { source: '/parts-of-a-roof-system-explained/', destination: '/roofing/', permanent: true },
      { source: '/what-is-roof-flashing/', destination: '/roofing/', permanent: true },
      { source: '/how-to-cool-your-roof-in-the-summer/', destination: '/roofing/', permanent: true },
      { source: '/when-to-replace-roofing/', destination: '/roofing/', permanent: true },
      { source: '/benefits-of-a-roof-inspection-in-los-angeles/', destination: '/roofing/', permanent: true },
      { source: '/los-angeles-commercial-roofing-contractors/', destination: '/roofing/', permanent: true },
      { source: '/are-roof-tiles-in-los-angeles-right-for-you/', destination: '/roofing/', permanent: true },
      { source: '/3-signs-roof-repair-in-los-angeles/', destination: '/roofing/', permanent: true },
      { source: '/metal-roofs-vs-asphalt-shingles/', destination: '/roofing/', permanent: true },
      { source: '/the-importance-of-a-commercial-roof-inspection/', destination: '/roofing/', permanent: true },
      { source: '/5-signs-you-need-a-commercial-roof-replacement/', destination: '/roofing/', permanent: true },
      { source: '/4-reasons-you-need-commercial-roof-leak-repairs/', destination: '/roofing/', permanent: true },
      { source: '/what-to-look-for-in-commercial-roofing-contractors/', destination: '/roofing/', permanent: true },
      { source: '/the-4-most-common-roof-repairs/', destination: '/roofing/', permanent: true },
      { source: '/how-to-repair-a-roof-leak/', destination: '/roofing/', permanent: true },
      { source: '/3-commercial-roof-types-explained/', destination: '/roofing/', permanent: true },
      { source: '/can-you-use-exterior-paint-inside/', destination: '/residential-remodeling/', permanent: true },
      { source: '/6-qualities-to-look-for-in-a-roofing-company/', destination: '/roofing/', permanent: true },
      { source: '/argon-gas-windows-frequently-asked-questions/', destination: '/residential-remodeling/', permanent: true },
      { source: '/how-to-choose-the-right-exterior-house-paint-colors/', destination: '/residential-remodeling/', permanent: true },
      { source: '/everything-you-need-to-know-about-primer/', destination: '/residential-remodeling/', permanent: true },
      { source: '/3-types-of-roof-shingles-explained/', destination: '/roofing/', permanent: true },
      { source: '/earthquake-preparedness/', destination: '/residential-remodeling/', permanent: true },
      { source: '/signs-you-need-a-new-roof/', destination: '/roofing/', permanent: true },
      { source: '/what-is-the-purpose-of-argon-gas-windows/', destination: '/residential-remodeling/', permanent: true },
      { source: '/5-benefits-of-tile-roofing/', destination: '/roofing/', permanent: true },
      { source: '/can-solar-energy-be-stored/', destination: '/roofing/', permanent: true },
      { source: '/free-estimate-thanks/', destination: '/free-estimates/', permanent: true },
      { source: '/thank-you/', destination: '/contact-us/', permanent: true },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [65, 70, 75, 80],
    // Page speed (December 31 2026): no photo is wider than 2,400px, so no larger size is offered; a made picture is kept for a year. So a photo replaced under
    // the same file name keeps showing the old one: give a new photo a new file name.
    deviceSizes: [640, 750, 828, 1080, 1280, 1536, 1920, 2400],
    minimumCacheTTL: 31536000,
    // The photos still live on the current WordPress site. Copy them into public/images and drop this entry before that site is retired.
    remotePatterns: [{ protocol: 'https', hostname: 'gcr-socal.com', port: '', pathname: '/wp-content/uploads/**', search: '' }],
  },
};

export default nextConfig;
