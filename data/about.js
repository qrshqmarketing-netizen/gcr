// The About page's words (components/AboutPage.jsx). Title, description and H1 stay in data/pages.js. Every fact was already on the page before
// it was shortened (December 28 2026): the family's 30+ years in construction, founded in 2014, the three licenses, the share of returning clients,
// in-person estimates, permits, and the service guarantee. No city names here (owner's rule).
export const ABOUT_PAGE = {
  menu: [
    ['Services', '/services/'],
    ['Gallery', '/gallery/'],
    ['Careers', '/careers/'],
    ['Blog', '/blogs/'],
    ['Contact', '/contact-us/'],
  ],
  overview: {
    statement: ['A family business', 'with more than 30 years in the building trades'], // [in gold, the rest]
    lead: 'Golden City Remodeling is a family-owned remodeling contractor for luxury homes, founded in 2014. We remodel, add on to and build around fine homes.',
    text: [
      'We visit every property before we price a job, so the number we give you is more accurate. We handle the plans, the renderings, the permits and the inspections.',
      'That approach keeps people coming back. About 70% of our work comes from returning clients or from people they sent our way.',
    ],
    photo: { src: '/images/remodel-project-manager-homeowner-plans.webp', alt: 'A Golden City Remodeling project manager holding plans and pointing out details to a homeowner at a home under construction', position: '40% 50%' },
  },
  quote: { text: ['We see ourselves as your partner,', 'not just your contractor.'], image: '/images/kitchen-walnut-bronze-island-steel-doors.webp', video: '/videos/kitchen-walnut-bronze-zoom.webm' },
  promise: {
    title: 'Our service guarantee',
    text: 'Every product we install comes with its manufacturer’s warranty, and we add our own guarantee on top. If a problem ever comes up with our work, we pay for the labor, materials or other expenses it takes to fix it.',
  },
  values: {
    title: 'How we work',
    items: [
      ['In-person estimates', 'We look at the job first. When we can, we hand you a complete estimate on the spot.'],
      ['Transparent quotes', 'Materials, installation and cleanup are laid out up front.'],
      ['Licensed for the job', 'General B, C-39 roofing and C-33 painting, CSLB #1011228.'],
      ['Trained crews', 'We hire experienced people in each trade and train every new hire ourselves.'],
      ['Respect for your home', 'We treat your property and your family with care on every job.'],
      ['Simple financing', 'Payment options make it easier to go ahead with the project you want.'],
    ],
  },
  cards: [
    { title: 'Services', href: '/services/', image: '/images/kitchen-cream-marble-island-garden-doors.webp', position: '50% 50%', text: 'Luxury home remodels, room additions, ADUs, kitchens, bathrooms, landscapes, pools and roofing.' },
    { title: 'Gallery', href: '/gallery/', image: '/images/hillside-home-pool-golden-gate-dusk.webp', position: '45% 50%', text: 'Kitchens, bathrooms, living spaces, patios and whole homes, for ideas of your own.' },
    { title: 'Careers', href: '/careers/', image: '/images/roof-charcoal-shingle-stone-stucco-home.webp', position: '50% 50%', text: 'Roofer and crew manager roles, training and how to apply.' },
  ],
};

// The headings for the page index, like the other pages with their own layout
export const ABOUT_SECTIONS = [ABOUT_PAGE.overview.statement.join(' '), ABOUT_PAGE.promise.title, ABOUT_PAGE.values.title].map((heading) => ({ heading, blocks: [] }));
