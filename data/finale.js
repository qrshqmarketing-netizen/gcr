import { altOf } from './alt';

// The closing photo above the footer on the service pages (owner, December 29 2026; components/Finale.jsx): one line per page, and its photo.
// Every page uses the photo the owner sent; to give a page its own, add `image` (and `at`, the point to keep in view: x% y%) to its row.
const PHOTO = '/images/wood-clad-home-driveway-sports-car.webp';
const PAGES = {
  '/services/': { title: 'Come home to something better.', accent: 'something better.' },
  '/residential-remodeling/': { title: 'The same address, a whole new home.', accent: 'a whole new home.' },
  '/room-additions/': { title: 'More room, right where you live.', accent: 'right where you live.' },
  '/adu-garage-conversions/': { title: 'A second home, steps from your own.', accent: 'steps from your own.' },
  '/kitchen-remodeling/': { title: 'The room everyone comes home to.', accent: 'comes home to.' },
  '/bathroom-remodeling/': { title: 'A quiet place to start the day.', accent: 'start the day.' },
  '/landscape-hardscape/': { title: 'A first impression that keeps growing.', accent: 'keeps growing.' },
  '/pools/': { title: 'Stay home. It feels like getting away.', accent: 'like getting away.' },
  '/roofing/': { title: 'A roofline worth coming home to.', accent: 'coming home to.' },
};
export const finaleFor = (path) => {
  const page = PAGES[path];
  if (!page) return null;
  const image = page.image ?? PHOTO;
  return { ...page, image, alt: altOf(image) };
};
