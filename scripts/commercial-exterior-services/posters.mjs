// Draws the still pictures of the 3D scenes on /commercial-exterior-services/ (components/building/) into public/images/commercial-exterior-services/3d/. Run it again after
// changing a scene:   node scripts/commercial-exterior-services/posters.mjs [scene…]
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const { COMMERCIAL_PAINT } = await import(join(ROOT, 'data/commercialPaint.js')); const P = COMMERCIAL_PAINT.planner, from = 'building';
const half = [[1000, 833], [780, 709]], wide = [[1400, 651], [780, 661]]; const each = (name, k, sizes) => ({ from, sizes, states: n(k).map((i) => [`${name}-${i}`, i]) });
draw(join(ROOT, 'public/images/commercial-exterior-services/3d'), {
  who: { from, sizes: [[1312, 700], [780, 609]], quality: 0.74, states: P.types.flatMap((a) => P.who.map((b) => [`who-${a.id}-${b.id}`, { type: a.id, who: b.id }])) },
  fresh: { from, sizes: half, states: [['fresh', 0]] }, arrive: each('arrive', 3, wide), moves: each('moves', 5, wide), notice: each('notice', 4, half), covers: each('covers', 4, half), seven: each('seven', 7, half), ready: each('ready', 4, wide),
});
