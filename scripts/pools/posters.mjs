// Draws the still pictures of the 3D scenes on /pools/ (components/water/) into public/images/pools/3d/. Run it again after changing a scene:
//   node scripts/pools/posters.mjs [scene…]
import { join } from 'node:path';
import { ROOT, count as n, draw } from '../scene-posters.mjs';

const from = 'water', ON = ['spa', 'shade', 'house', 'garden'], half = [[1000, 833], [780, 709]], wide = [[1400, 651], [780, 661]];
const each = (name, k, sizes) => ({ from, sizes, states: n(k).map((i) => [`${name}-${i}`, i]) });
draw(process.env.OUT ?? join(ROOT, 'public/images/pools/3d'), {
  swim: { from, sizes: [[1312, 800], [780, 609]], states: [...['lap', 'family', 'between'].flatMap((shape) => [['day', false], ['dusk', true]].map(([t, night]) => [`swim-${shape}-${t}`, { shape, on: ON, at: 'all', night }])), ...['pool', 'spa', 'deck', 'shade', 'house', 'garden'].flatMap((at) => [['day', false], ['dusk', true]].map(([t, night]) => [`swim-at-${at}-${t}`, { shape: 'between', on: ON, at, night }]))] },
  shell: each('shell', 4, half), site: each('site', 4, half), glow: { from, sizes: [[1312, 700], [780, 661]], states: ['pearl', 'blue', 'slate'].flatMap((tile) => [[`glow-day-${tile}`, { split: 1, tile }], [`glow-lit-${tile}`, { split: 0, tile }]]) }, dig: each('dig', 5, wide),
});
