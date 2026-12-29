import { GALLERY_PHOTOS } from './gallery';
import { POSTS } from './posts';

// The description (alt text) of a photo by its address, so a photo reads the same wherever it is used (owner, December 29 2026: "make sure the alt
// tags are present on images"). Library photos take theirs from data/gallery.js, article covers from the article. A photo in neither goes in OTHERS.
// Server only: client components get the text passed in, so the gallery list isn't sent to the browser.
const OTHERS = {
  '/images/craftsman-garden.webp': 'White Craftsman home with a wood front door, a stone path and beds of lavender and shrubs',
  '/images/exterior-painting.webp': 'Green Craftsman home with white trim, stone porch columns and a wood front door',
};
const ALT = new Map([...POSTS.map((p) => [p.image, p.imageAlt]), ...GALLERY_PHOTOS.map((p) => [p.src, p.alt]), ...Object.entries(OTHERS)]);
export const altOf = (src) => ALT.get(src) ?? '';
