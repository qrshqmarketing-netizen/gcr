// "Stones that lock together, set by hand": up close, one stone after another comes off the stack, is lowered into its gap and tapped level with a
// mallet, along a string line.
import { Color, CylinderGeometry, Fog, Group, Mesh } from 'three';
import { BRASS, Surface, TONES, block, clamp, orbit, pattern, plain, rect, rocks, seeded, smooth, surfaceMaterial, world, placeRock, centre } from './kit';
import { ground, walnut } from './yard';

export function mallet(kit) {
  const g = new Group();
  const head = new Mesh(new CylinderGeometry(0.052, 0.052, 0.15, 32), plain('#1d1b19', 0.75)); head.castShadow = true; g.add(head);
  for (const y of [-0.062, 0.062]) { const r = new Mesh(new CylinderGeometry(0.0535, 0.0535, 0.01, 32), BRASS()); r.position.y = y; g.add(r); }
  const wood = walnut(kit, '#b98a55'); const h = block(0.028, 0.44, 0.022, wood, 0, 0, 0); h.rotation.z = -Math.PI / 2; h.position.set(0.46, 0, 0); g.add(h);
  return g;
}

export default function setting(kit) {
  const w = world({ fov: 30, sun: [-2.4, 2.5, 1.3], reach: 2.1, power: 2.5, small: kit.small, map: 2048 });
  w.scene.background = new Color('#14110e'); w.scene.fog = new Fog('#14110e', 2.9, 5.6);
  w.key.shadow.radius = 2.4;
  const cam = orbit(w.camera, { yaw: 0.46, pitch: 0.52, dist: 3.15, look: [0.12, 0.02, 0.06], sway: 0.14, drift: 0.06 });
  const rnd = seeded(31); const u = 0.17, t = TONES.sand;
  const mat = surfaceMaterial(kit, 'stone', '#fff', { scale: 1.25, bump: 1.15 });
  const all = pattern('herringbone', -3, -3.4, 2.4, 1.2, u).map((poly) => ({ poly, c: centre(poly), color: t[Math.floor(rnd() * 4)] }));
  // The laid part ends along a slanting front; the stones just past it are the ones to come
  const front = (c) => c[1] - 0.14 + (c[0] - 0.1) * 0.3;
  const done = all.filter((s) => front(s.c) < 0);
  const next = all.filter((s) => { const f = front(s.c); return f >= 0 && f < 0.24 && s.c[0] > -0.75 && s.c[0] < 0.95; }).sort((a, b) => a.c[0] - b.c[0]).slice(0, 8);
  const laid = new Surface(done, mat, { h: 0.075, bevel: 0.0085, gap: 0.008, seed: 3 }); w.scene.add(laid);
  const go = new Surface(next, mat, { h: 0.075, bevel: 0.0085, gap: 0.008, seed: 5, shade: 0.55 }); w.scene.add(go);
  w.scene.add(ground(kit, 'sand', '#8f7750', 9, 9, -0.072, { scale: 1.1, bump: 1.5 }));
  const jointed = ground(kit, 'sand', '#8a7048', 6, 4, -0.016, { scale: 1.1, x: -0.6, z: -2.55 }); jointed.rotation.y = -0.29; w.scene.add(jointed);
  // Loose grains in front, the string line on two pins, the waiting stack, a level
  const loose = []; for (let i = 0; i < 420; i += 1) loose.push([(rnd() - 0.5) * 3.4, -0.07, 0.25 + rnd() * 1.5, 0.002 + rnd() * rnd() * 0.009]);
  w.scene.add(rocks(kit, loose, { seed: 8, colors: ['#d9bd86', '#b3935e', '#8d7a5c'] }));
  const line = new Group(); const gold = plain('#ffcf6b', 0.5, 0, { emissive: '#e0a63a', emissiveIntensity: 0.9 });
  const cord = new Mesh(new CylinderGeometry(0.003, 0.003, 4, 6), gold); cord.rotation.z = Math.PI / 2; line.add(cord);
  for (const x of [-1.05, 1.4]) { const p = new Mesh(new CylinderGeometry(0.009, 0.004, 0.26, 12), BRASS()); p.position.set(x, -0.03, 0); p.castShadow = true; line.add(p); }
  line.position.set(0.1, 0.045, 0.5); line.rotation.y = 0.29; w.scene.add(line);
  const stack = []; for (let k = 0; k < 3; k += 1) for (let i = 0; i < 4 - k; i += 1) stack.push({ poly: rect(0, 0, u * 2, u), color: t[(i * 2 + k) % 4], at: [1.12 + (rnd() - 0.5) * 0.02, 0.004 + k * 0.077, 0.38 + i * (u + 0.012) + k * 0.08], turn: 0.22 + (rnd() - 0.5) * 0.09 });
  const pile = new Surface(stack, mat, { h: 0.075, bevel: 0.0085, gap: 0.004, seed: 9, shade: 0.7 }); pile.items.forEach((i) => { [i.x, i.y, i.z] = i.at; i.ry = i.turn; }); pile.flush(); w.scene.add(pile);
  const level = new Group(); level.add(block(0.62, 0.05, 0.028, plain('#b58d3c', 0.35, 0.85)), block(0.075, 0.03, 0.032, plain('#e7f0a0', 0.1, 0, { emissive: '#c9d85a', emissiveIntensity: 0.5 }), 0, 0.014, 0)); level.position.set(-0.62, 0, -0.42); level.rotation.y = 0.35; w.scene.add(level);
  const m = mallet(kit); const arm = new Group(); m.position.set(0, 0, 0); arm.add(m); w.scene.add(arm);
  const dust = []; for (let i = 0; i < 26; i += 1) dust.push([0, 0, 0, 0.002 + rnd() * 0.003]); const puff = rocks(kit, dust, { seed: 2, colors: ['#e8cf9b'] }); puff.castShadow = false; w.scene.add(puff);

  const each = 3.3, total = next.length * each + 3.2;
  const pose = (T) => {
    go.items.forEach((i, n) => {
      const q = T - n * each; const lift = T > next.length * each + 1.6 ? smooth(next.length * each + 1.6, total - 0.1, T) : 0;
      const a = smooth(0, 1.15, q), hit = [1.62, 2.06, 2.5].reduce((s, h) => s + smooth(h, h + 0.05, q), 0);
      const from = [1.12, 0.36, 0.55];
      i.s = q < 0 ? 0 : 1; i.x = from[0] + (i.hx - from[0]) * a; i.z = from[2] + (i.hz - from[2]) * a;
      i.y = (1 - a) * from[1] + Math.sin(a * Math.PI) * 0.3 + (1 - hit / 3) * 0.026 * a; i.rx = (1 - a) * 0.3 + (1 - hit / 3) * 0.05 * a; i.rz = -(1 - hit / 3) * 0.035 * a; i.ry = (1 - a) * 0.5;
      if (lift) { i.y = lift * 0.5; i.s = 1 - smooth(0.6, 1, lift); }
    });
    go.flush();
    const n = Math.min(next.length - 1, Math.floor(T / each)), q = T - n * each, i = go.items[n];
    const show = smooth(1.05, 1.5, q) * (1 - smooth(2.7, 3.1, q)); const swing = [1.62, 2.06, 2.5].reduce((s, h) => Math.max(s, 1 - Math.min(1, Math.abs(q - h) / 0.2)), 0);
    arm.visible = show > 0.01; const y = 0.075 + i.y + 0.1 * (1 - smooth(0, 1, swing));
    arm.position.set(i.hx, y + (1 - show) * 0.7, i.hz); arm.rotation.set(0, -0.65, 0.42 * (1 - smooth(0, 1, swing)));
    const h = [2.5, 2.06, 1.62].find((v) => q >= v) ?? 9; const d = q - h;
    puff.visible = d >= 0 && d < 0.5; if (puff.visible) { puff.userData.list.forEach((g, k) => { const an = k * 2.4; g.x = i.hx + Math.cos(an) * (0.1 + d * (0.16 + g.k * 0.3)); g.z = i.hz + Math.sin(an) * (0.1 + d * (0.16 + g.k * 0.3)); placeRock(puff, k, d * 0.5 * g.k - d * d * 1.3, 1 - d * 2); }); puff.instanceMatrix.needsUpdate = true; }
  };
  return {
    scene: w.scene, camera: w.camera, moving: true,
    size(cw, ch) { cam.fit = clamp(1.2 / (cw / ch), 0.9, 1.25); },
    update(time, dt, p, still) { cam(time, dt, p, still); pose(still ? each * 3 + 1.9 : (time + each * 0.2) % total); },
  };
}
