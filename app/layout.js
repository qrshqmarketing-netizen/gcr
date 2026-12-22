import { Google_Sans, Old_Standard_TT } from 'next/font/google';
import { BUSINESS, ESTIMATE_FLOW, HERO, META, SITE_URL } from '@/data/site';
import EstimateStepper from '@/components/EstimateStepper';
import RemodelIcon from '@/components/RemodelIcon';
import './globals.css';

// Google Sans for the whole site: headings, labels, buttons and text (owner, December 22 2026; it replaces Poppins and Mulish). Variable,
// 400 to 700, SIL Open Font License. Next has no fallback metrics for it yet, hence adjustFontFallback: false (globals.css names the fallbacks).
const googleSans = Google_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap', adjustFontFallback: false });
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
    <html lang="en" className={`${googleSans.variable} ${oldStandard.variable}`} suppressHydrationWarning>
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
