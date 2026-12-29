// Draws the still pictures of the 3D scenes on /commercial-remodeling/ (components/business/) into public/images/commercial-remodeling/3d/. Run it again after changing a scene:
//   node scripts/commercial-remodeling/posters.mjs [scene…]
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const { COMMERCIAL_REMODEL } = await import(join(ROOT, 'data/commercialRemodel.js')); const P = COMMERCIAL_REMODEL.planner, from = 'business';
const half = [[1000, 833], [780, 709]], wide = [[1400, 651], [780, 661]]; const each = (name, k, sizes) => ({ from, sizes, states: n(k).map((i) => [`${name}-${i}`, i]) });
draw(join(ROOT, 'public/images/commercial-remodeling/3d'), {
  space: { from, sizes: [[1312, 700], [780, 609]], quality: 0.74, states: P.types.flatMap((a) => P.why.map((b) => [`space-${a.id}-${b.id}`, { type: a.id, why: b.id }])) },
  call: each('call', 4, half), kitchen: each('kitchen', 2, wide), offices: each('offices', 3, wide), units: each('units', 4, half), stay: each('stay', 4, wide), openclose: each('openclose', 2, wide), floors: each('floors', 5, half),
});
