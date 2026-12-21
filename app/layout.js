import { Cormorant_Garamond, Mulish, Tenor_Sans } from 'next/font/google';
import { BUSINESS, HERO, META, SITE_URL } from '@/data/site';
import './globals.css';

// Fonts for the luxury theme (owner, December 18 2026, after mazdausa.com, whose own face, Mazda Type, is licensed to Mazda only): Tenor Sans,
// a wide, quiet sans in the same spirit, for headings and the small tracked capitals of labels, links and buttons; Mulish for running text;
// Cormorant Garamond italic for the review quotes (the reference sets its editorial lines in an old-style serif). All SIL Open Font License.
const tenor = Tenor_Sans({ subsets: ['latin'], weight: '400', variable: '--font-lux', display: 'swap' });
const mulish = Mulish({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500'], style: ['italic'], variable: '--font-serif', display: 'swap', preload: false });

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

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#101010' };

// Runs before the first paint: marks the page as scripted, so the scroll reveals (globals.css, [data-reveal]) only hide content when
// JavaScript is there to show it again
const BOOT = `document.documentElement.dataset.js='1'`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${tenor.variable} ${mulish.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preload" href="/images/gcr-logo-white.webp" as="image" type="image/webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
