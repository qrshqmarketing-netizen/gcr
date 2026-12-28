// Draws the still pictures of the 3D scenes on /pavers-and-cement/ (components/pavers/) with Chrome and saves them as WebP in
// public/images/pavers-and-cement/: `<name>.webp` for desktop, `<name>-s.webp` in the phone shape. Run it again after changing a scene:
//   node scripts/pavers-and-cement/posters.mjs            all pictures
//   node scripts/pavers-and-cement/posters.mjs lot steps  only these scenes
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const { PAVERS } = await import(join(ROOT, 'data/pavers.js')); const P = PAVERS.planner;
const wide = [1400, 651], phone = [780, 661];
const from = 'pavers';
const SCENES = {
  planner: { from, sizes: [[1200, 743], phone], quality: 0.68, states: P.places.flatMap((a) => P.patterns.flatMap((b) => P.colors.map((c) => [`planner-${a.id}-${b.id}-${c.id}`, { place: a.id, pattern: b.id, color: c.id }]))) },
  setting: { from, sizes: [[1000, 833], [780, 709]], states: [['setting', 0]] }, rain: { from, sizes: [[1000, 833], [780, 709]], states: [['rain', 0]] },
  lot: { from, sizes: [[1000, 806], [780, 696]], states: n(3).map((i) => [`lot-${i}`, i]) }, layers: { from, sizes: [[1000, 833], [780, 722]], states: n(5).map((i) => [`layers-${i}`, i]) },
  versus: { from, sizes: [wide, [780, 549]], states: n(4).map((i) => [`versus-${i}`, i]) }, steps: { from, sizes: [wide, phone], states: n(5).map((i) => [`steps-${i}`, i]) },
  stones: { from, sizes: [[1000, 806], [780, 582]], states: n(5).map((i) => [`stones-${i}`, i]), fresh: true },
};
draw(join(ROOT, 'public/images/pavers-and-cement'), SCENES);
