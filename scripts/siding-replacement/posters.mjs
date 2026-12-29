// Draws the still pictures of the 3D scenes on /siding-replacement/ (components/siding/) into public/images/siding-replacement/3d/. Run it again after changing a scene:
//   node scripts/siding-replacement/posters.mjs [scene…]
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const { SIDING } = await import(join(ROOT, 'data/siding.js')); const P = SIDING.planner, from = 'siding';
const half = [[1000, 833], [780, 709]], wide = [[1400, 651], [780, 661]];
draw(join(ROOT, 'public/images/siding-replacement/3d'), {
  check: { from, sizes: [[1312, 800], [780, 609]], quality: 0.74, states: P.now.flatMap((a) => P.signs.map((b) => [`check-${a.id}-${b.id}`, { now: a.id, sign: b.id }])) },
  coat: { from, sizes: half, states: [['coat', 0]] }, swap: { from, sizes: wide, states: n(6).map((row) => [`swap-${row}`, { cut: 0.5, row }]) },
  mend: { from, sizes: wide, states: n(3).map((i) => [`mend-${i}`, i]) }, open: { from, sizes: half, states: n(3).map((i) => [`open-${i}`, i]) },
  lap: { from, sizes: half, states: n(4).map((i) => [`lap-${i}`, i]) }, order: { from, sizes: wide, states: n(3).map((i) => [`order-${i}`, i]) }, job: { from, sizes: wide, states: n(4).map((i) => [`job-${i}`, i]) },
});
