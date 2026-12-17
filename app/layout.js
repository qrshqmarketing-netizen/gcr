import { Geist, Geist_Mono } from 'next/font/google';
import { BUSINESS, HERO, META, SITE_URL } from '@/data/site';
import './globals.css';

// Fonts, as in the design this follows (formed.framer.media, read December 11 2026): Geist for headings and text (one variable file; headings
// at 400, text at 300) and Geist Mono for the small uppercase labels, numbers in brackets and buttons. Both are free (SIL Open Font License).
const geist = Geist({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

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

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#000000' };

// Runs before the first paint: marks the page as scripted, so the scroll reveals (globals.css, [data-reveal]) only hide content when
// JavaScript is there to show it again
const BOOT = `document.documentElement.dataset.js='1'`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
