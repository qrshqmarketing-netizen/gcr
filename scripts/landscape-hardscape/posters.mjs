// Draws the still pictures of the 3D scenes on /landscape-hardscape/ (components/garden/) into public/images/landscape-hardscape/3d/. Run it again after changing a scene:
//   node scripts/landscape-hardscape/posters.mjs [scene…]
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const from = 'garden', ALL = ['patio', 'pergola', 'kitchen', 'fire', 'path', 'planting'], half = [[1000, 833], [780, 709]], wide = [[1400, 651], [780, 661]];
const each = (name, k, sizes) => ({ from, sizes, states: n(k).map((i) => [`${name}-${i}`, i]) });
draw(process.env.OUT ?? join(ROOT, 'public/images/landscape-hardscape/3d'), {
  build: { from, sizes: [[1312, 800], [780, 609]], states: ['all', ...ALL].flatMap((at) => [['day', false], ['dusk', true]].map(([t, night]) => [`build-${at}-${t}`, { on: ALL, at, night }])) },
  under: each('under', 4, half), read: each('read', 4, half), draft: { from, sizes: [[1312, 700], [780, 661]], states: [['draft-plan', { split: 1, stone: 'limestone' }], ...['limestone', 'slate', 'terracotta'].map((stone) => [`draft-${stone}`, { split: 0, stone }])] }, steps: each('steps', 5, wide),
});
