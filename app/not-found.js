import Missing from '@/components/Missing';

// Unknown addresses go through app/[...slug]/page.js (proxy.js), which shows the same page with its styles. No stylesheet is imported here: Next would add it
// to every page of the site (page speed, December 31 2026).
export const metadata = { title: 'Page not found', robots: { index: false } };
export default Missing;
