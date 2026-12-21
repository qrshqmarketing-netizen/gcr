import { Mulish, Old_Standard_TT, Poppins } from 'next/font/google';
import { BUSINESS, ESTIMATE_FLOW, HERO, META, SITE_URL } from '@/data/site';
import EstimateStepper from '@/components/EstimateStepper';
import RemodelIcon from '@/components/RemodelIcon';
import './globals.css';

// Fonts for the warm gold theme (owner, December 21 2026, after dream-home-remodeling.com): Poppins for headings, labels and buttons, Mulish
// for running text, as on the reference. Both SIL Open Font License. (The luxury theme's Tenor Sans and Cormorant Garamond are no longer loaded.)
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-pop', display: 'swap' });
const mulish = Mulish({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
// Old Standard TT italic for the accent words in headings and the About numbers (devart8.com idea, December 21 2026; SIL Open Font License)
const oldStandard = Old_Standard_TT({ subsets: ['latin'], weight: '400', style: ['italic'], variable: '--font-accent', display: 'swap' });

// Only the live site is indexed: preview deployments and local builds are noindex
const INDEXABLE = process.env.VERCEL_ENV === 'production';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: META.title, template: '%s' }, // no brand suffix, as on gemini.google (owner, December 15 2026)
  description: META.description,
  applicationName: BUSINESS.name,
  alternates: { canonical: '/' },
  robots: INDEXABLE ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: BUSINESS.name,
    title: META.title,
    description: META.description,
    url: '/',
    locale: 'en_US',
    images: [{ url: HERO.image, alt: HERO.imageAlt }],
  },
  twitter: { card: 'summary_large_image', title: META.title, description: META.description, images: [HERO.image] },
  formatDetection: { telephone: false },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#3c3c3b' };

// Runs before the first paint: marks the page as scripted, so the scroll reveals (globals.css, [data-reveal]) only hide content when
// JavaScript is there to show it again
const BOOT = `document.documentElement.dataset.js='1'`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${mulish.variable} ${oldStandard.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preload" href="/images/gcr-logo-white.webp" as="image" type="image/webp" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        {/* The free estimate steps, opened by any estimate link; icons rendered here so the icon file stays off the browser bundle */}
        <EstimateStepper icons={Object.fromEntries(ESTIMATE_FLOW.services.map((s) => [s.icon, <RemodelIcon key={s.icon} name={s.icon} />]))} />
      </body>
    </html>
  );
}
