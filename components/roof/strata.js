// "Four layers, one roof": a piece of roof drawn apart into its boards, underlayment, flashing and top, half shingles and half clay tile. The picked layer gets room
// and a gold edge. In the order of `what.items` in data/roofing.js.
import { Group } from 'three';
import { COLORS, block, caps, clamp, clay, copper, day, deck, felt, light, near, orbit, pipe, shingles, slab, smooth, stand } from './parts';

const W = 3.3, L = 2.7, BASE = [0, 0.4, 0.74, 1.08];
export default function strata(kit, state) {
  const w = day(kit, { fov: 25, reach: 4.6 }), add = (...m) => w.scene.add(...m), s = slab(kit, { w: W, L, pitch: 0.46, y: 0.3 }), u = s.userData; add(s, stand(4.3, 3.5));
  const layers = BASE.map(() => new Group()); u.slope.add(...layers); const boards = deck(kit, u.a, u.b, L), under = felt(kit, u.a, u.b, L), cu = copper(); layers[0].add(boards); layers[1].add(under);
  /* drip edge, a strip where the two roofs meet, a pipe's collar */ layers[2].add(block(W + 0.04, 0.012, 0.12, cu, 0, 0, L - 0.05), block(W + 0.04, 0.09, 0.012, cu, 0, -0.08, L + 0.012), block(0.32, 0.01, L, cu, 0, 0, L / 2), block(0.03, 0.05, L, cu, 0, 0, L / 2)); const collar = pipe(cu); collar.position.set(-0.95, 0.02, 0.95); collar.rotation.x = -0.46; collar.scale.setScalar(0.62); layers[2].add(collar);
  const left = shingles(kit, u.a, -0.06, L, { seed: 4, colors: COLORS.charcoal }), right = clay(kit, 0.1, u.b - 0.08, L, { seed: 7 }); layers[3].add(left, right);
  left.items.forEach((i) => { if (Math.hypot(i.home.x + 0.95, i.home.z - 0.95) < 0.09) i.s = 0; }); left.flush();
  const gold = light('#e0a52c', 0), edges = BASE.map(() => { const g = new Group(), t = 0.022; for (const [a, b, c, d] of [[W + 0.12, t, 0, -0.05], [W + 0.12, t, 0, L + 0.06], [t, L + 0.12, -W / 2 - 0.06, L / 2], [t, L + 0.12, W / 2 + 0.06, L / 2]]) { const o = block(a, 0.012, b, gold.clone(), c, 0, d); o.castShadow = false; g.add(o); } return g; }); edges.forEach((e, i) => layers[i].add(e));
  const cam = orbit(w.camera, { yaw: 0.62, pitch: 0.34, dist: 10.4, look: [0, 1.25, 0.1], sway: 0.24, drift: 0.09 }); let on = state, clock = 9; const at = BASE.map((b, i) => b + (i > state ? 0.42 : 0) + (i >= state && i ? 0.16 : 0)), lit = BASE.map((_, i) => (i === state ? 1 : 0));
  return { scene: w.scene, camera: w.camera, moving: true, set(n) { if (n !== on) { on = n; clock = 0; } }, size(cw, ch) { cam.fit = clamp(1.2 / (cw / ch), 0.95, 1.3); },
    update(t, dt, p, still) { cam(t, dt, p, still); clock += dt; layers.forEach((g, i) => { const to = BASE[i] + (i > on ? 0.42 : 0) + (i >= on && i ? 0.16 : 0); at[i] = still ? to : near(at[i], to, dt, 3.2); g.position.y = at[i] + (still || !i ? 0 : Math.sin(t * 0.8 + i) * 0.012); lit[i] = still ? Number(i === on) : near(lit[i], Number(i === on), dt, 4); edges[i].children.forEach((o) => { o.material.opacity = lit[i]; }); edges[i].visible = lit[i] > 0.02; }); under.userData.run(on === 1 && !still ? clamp(smooth(0.2, 3, clock) || 0.01) : 1); } };
}
