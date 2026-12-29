// Draws the still pictures of the 3D scenes on /roofing/ (components/roof/) into public/images/roofing/3d/. Run it again after changing a scene:
//   node scripts/roofing/posters.mjs [scene…]
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const { ROOFING } = await import(join(ROOT, 'data/roofing.js')); const P = ROOFING.planner, from = 'roof';
const half = [[1000, 833], [780, 709]], wide = [[1400, 651], [780, 661]];
const each = (name, k, sizes) => ({ from, sizes, states: n(k).map((i) => [`${name}-${i}`, i]) });
draw(join(ROOT, 'public/images/roofing/3d'), {
  roofcheck: { from, sizes: [[1312, 800], [780, 609]], states: P.roofs.flatMap((r) => P.needs.filter((x) => !x.only || x.only === r.id).map((x) => [`roofcheck-${r.id}-${x.id}`, { roof: r.id, need: x.id }])) },
  strata: each('strata', 4, half), pair2: each('pair2', 5, wide), inspect: each('inspect', 4, half), trace: each('trace', 4, half), reroof: each('reroof', 4, wide), relay: each('relay', 4, wide),
});
