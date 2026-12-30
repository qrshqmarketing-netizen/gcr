import { Cinzel, Jost, Open_Sans } from 'next/font/google';
import Script from 'next/script';
import { BUSINESS, ESTIMATE_FLOW, HERO, META, SITE_URL } from '@/data/site';
import EstimateStepper from '@/components/EstimateStepper';
import WebMcpTools from '@/components/WebMcpTools';
import RemodelIcon from '@/components/RemodelIcon';
import './globals.css';

// Open Sans for every heading and its italic accent words (owner, December 23 2026: "i want a non serif font", "just make them 'Open Sans'");
// Jost for text, labels and buttons. Both variable, SIL Open Font License.
const openSans = Open_Sans({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const jost = Jost({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

// Cinzel for the large name at the foot of the page: the closest free match to the lettering in the logo (owner, December 30 2026)
const cinzel = Cinzel({ subsets: ['latin'], weight: '700', variable: '--font-logo', display: 'swap', preload: false });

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
  verification: { google: 'cFGjLbzdCGfvpg387eRiGwJ-63zGvKdoCAPw0SEtjik' }, // Google Search Console: keep it, or the site loses its verification
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

// Runs before the first paint: marks the page as scripted, so the scroll reveals (globals.css, [data-reveal]) only hide content when
// JavaScript is there to show it again
const BOOT = `document.documentElement.dataset.js='1'`;

// Microsoft Clarity (owner, December 29 2026): live site only, and not for browsers that send Global Privacy Control (the privacy policy
// says so). Don't give the script the id "clarity": it would become window.clarity and stop Clarity from starting.
const CLARITY = `if(!navigator.globalPrivacyControl){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","100u0ky5ifg")}`;

// Google Analytics (owner, December 30 2026) through the Tag Manager container, which already holds the Analytics property G-21DDW9E54C: don't add
// a second gtag.js for it, or every visit counts twice. Same rules as Clarity: live site only, never with Global Privacy Control.
const GOOGLE_TAG = `if(!navigator.globalPrivacyControl){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());(function(d,s){s=d.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtm.js?id=GTM-TFGWMNJW';d.head.appendChild(s)})(document)}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${openSans.variable} ${jost.variable} ${cinzel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preload" href="/images/gcr-logo-full-small.webp" as="image" type="image/webp" />
      </head>
      <body>
        {children}
        {/* The free consultation steps, opened by any estimate link; icons rendered here so the icon file stays off the browser bundle */}
        <EstimateStepper icons={Object.fromEntries(ESTIMATE_FLOW.services.map((s) => [s.icon, <RemodelIcon key={s.icon} name={s.icon} />]))} />
        <WebMcpTools />
        {INDEXABLE && <Script id="google-tag" strategy="afterInteractive">{GOOGLE_TAG}</Script>}
        {INDEXABLE && <Script id="ms-clarity" strategy="afterInteractive">{CLARITY}</Script>}
      </body>
    </html>
  );
}
