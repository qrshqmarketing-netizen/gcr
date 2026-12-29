# Golden City Remodeling website

Next.js (App Router, JavaScript, plain CSS) home page for Golden City Remodeling, Inc. Content comes from the company's current site
(gcr-socal.com); the layout, type and motion follow the reference design the owner chose (the "Refit" home-improvement layout).

```bash
npm run dev      # http://localhost:3000
npm run build    # production build (the home page is static, /api/contact runs on demand)
```

## Where things are

| What | Where |
| --- | --- |
| All wording, facts, offices, reviews, FAQs, photo addresses | `data/site.js` |
| Page, structured data (business, site, page, FAQ) | `app/page.js` |
| Fonts (Geist and Geist Mono from `next/font/google`), meta title/description, Open Graph, robots | `app/layout.js` |
| Every style, in page order; the current theme is the "Formed theme" block at the end, which restyles the rules above it | `app/globals.css` |
| Sections | `components/` (`Header`, `Hero`, `Trust`, `Roofing`, `Tiles`, `About`, `Expertise`, `Services`, `Approach`, `Locations`, `Testimonials`, `Journal`, `Faq`, `Contact`) |
| Scroll reveals, word-by-word headings, label decode, cursor, counters, stacked cards | `components/Motion.jsx` |
| Contact form delivery | `app/api/contact/route.js` |

## What the design follows

December 11 2026 restyle, after the Framer template formed.framer.media (read December 11 2026: its type, colors, spacing and
animation settings). Rebuilt here in our own code with GCR's content; none of its text, photos or code is used. It replaces the
December 3 look (after brixsa.webflow.io); the section order and content of that redesign stay.

- **Fonts**: Geist for headings, text and buttons (400 for headings with tight tracking, 300 for body text), Geist Mono for small
  uppercase labels: section numbers like `[01]`, `//` kickers, steps, meta lines, buttons. Both from `next/font/google`. The old
  General Sans files in `app/fonts/` are no longer loaded.
- **Colors**: black `#000`, white, light gray `#f0f0f0` sections, body text `#414142`, hairlines at 10% black (15% white on dark).
  GCR's gold `#e4ac00` is the accent: section numbers, plus marks, the button edge, the scroll progress bar, the latest-update card.
- **Shapes**: square corners everywhere (`--r: 0`). Thin L-shaped corner brackets (30px) frame the hero headline, forms, aside
  cards and inset photos; gold "+" clusters mark sections. Buttons are square with a 6px gold block at the left edge that fills
  the button on hover.
- **Type**: fluid headings, weight 400, -0.035 to -0.045em: h1 44-88px, h2 36-64px, h3 30-48px. Body 17px, weight 300.
- **Components**: one black header bar with a "Menu" button that opens a full-screen panel of numbered groups; a full-screen hero
  with the copy at the bottom left (kicker, bracketed headline, finder bar), a gold "[01] Latest update" card (the newest post) and
  a "[02] Work with us" block on the right, and a numbered slide bar with progress lines and arrows along the bottom; the trust strip
  as hairline cells; numbered tiles and service rows; full-screen project panels (blurred photo behind, "Step [001]", numbered
  tags, a review quote, a sharp framed photo), pinned and stacked from 1200px; two rows of review and number cards drifting in
  opposite directions; a 2/1/1 journal row; FAQ beside a sticky heading; a black footer split by hairlines, ending in a large
  "Golden City" wordmark.
- **Motion**: things rise 80px on a soft spring (about 0.9s); the hero copy staggers in; labels decode letter by letter when they
  come into view; photos open with a curtain from below; a gold progress bar runs along the top of the page; the hero photo sinks
  and the copy lifts as you scroll; tile photos drift; the footer wordmark rises letter by letter. All off for reduced motion;
  everything reads without JavaScript.

## Before this goes live

1. **Photos.** They are loaded from the current site's uploads folder (`UPLOADS` in `data/site.js`, allowed in `next.config.mjs`). Most are
   stock pictures, not GCR jobs. Replace them with real job photos in `public/images/` and remove the remote pattern before the old site is
   switched off, or every picture breaks.
2. **Logo.** The header and footer show a text wordmark with a drawn roof mark, because the current logo file is small (180px) and blue on
   transparent, which is hard to read on the dark background. Drop in a proper logo file (SVG, or a white version) when there is one.
3. **Contact form.** It sends through Resend once `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set (see the top of
   `app/api/contact/route.js`). Until then it tells visitors to call instead of pretending the message was sent.
4. **Where the company says it is.** The current site calls itself a Redwood City contractor in its title and a Greater Los Angeles
   contractor in its copy. This page lists the three offices as given and says "Greater Los Angeles Area" only in the service-area FAQ. Decide
   which market the title and headline should name.
5. **Indexing.** Only a Vercel production deployment is indexable (`INDEXABLE` in `app/layout.js`); `SITE_URL` in `data/site.js` is
   `https://goldencityremodeling.com`.
6. **Sub pages.** Every page of the current site now exists at its own address (see AGENTS.md); review the rewritten copy before launch.
