// Draws the still pictures of the 3D scenes on /residential-remodeling/ (components/remodel/) with Chrome and saves them as WebP in
// public/images/residential-remodeling/3d/: `<name>.webp` for desktop, `<name>-s.webp` in the phone shape. Run it again after changing a scene:
//   node scripts/residential-remodeling/posters.mjs             all pictures
//   node scripts/residential-remodeling/posters.mjs house desk  only these scenes
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const from = 'remodel'; const ROOMS = ['kitchen', 'dining', 'bathroom', 'living', 'bedroom', 'spare'];
const SCENES = {
  house: { from, sizes: [[1360, 850], [780, 488]], states: [['house-off', { on: [], last: null }], ['house-on', { on: ROOMS, last: null }]] }, pair: { from, sizes: [[1240, 577], [780, 549]], states: n(5).map((i) => [`pair-${i}`, i]) },
  wall: { from, sizes: [[1400, 651], [780, 661]], states: n(6).map((i) => [`wall-${i}`, i]) }, room: { from, sizes: [[1040, 780], [780, 585]], states: [['room-before', { split: 1 }], ['room-after', { split: 0 }]] },
  desk: { from, sizes: [[900, 857], [780, 743]], states: n(5).map((i) => [`desk-${i}`, i]) }, clip: { from, sizes: [[640, 640], [390, 640]], states: [['clip', 0]] },
};
draw(join(ROOT, 'public/images/residential-remodeling/3d'), SCENES);
