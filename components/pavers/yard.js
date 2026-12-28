// House fronts, paved strips and garden pieces shared by the planner, the lot model and the walk to the front door.
import { BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Group, LatheGeometry, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry, Vector2 } from 'three';
import {
  BRASS, BRONZE, Surface, block, bulb, centre, cut, foliage, glow, lamp, pattern, plain, rect, seeded, spray, surfaceMaterial, windowPane,
} from './kit';

/* A paved strip from z0 (the house) to z1 (the street): straight, or bending when `cx` says where its middle is at each z. Stones are cut to a
   border course that follows the edge. */
export function strip({ cx = () => 0, half, z0, z1, border = 0.2, front = true, back = false }) {
  const slope = (z) => (cx(z + 0.01) - cx(z - 0.01)) / 0.02;
  const edge = (z, side, d) => { const m = slope(z), l = Math.hypot(1, m); return [cx(z) + (side * d) / l, z - (side * d * m) / l]; };
  const inner = half - border;
  const zb = z1 - (front ? border : 0), za = z0 + (back ? border : 0);
  const trim = (poly) => {
    const c = centre(poly);
    if (c[1] < za - 0.4 || c[1] > zb + 0.4 || Math.abs(c[0] - cx(c[1])) > half + 0.6) return [];
    const m = slope(c[1]), l = Math.hypot(1, m);
    let p = cut(cut(poly, edge(c[1], 1, inner), [1 / l, -m / l]), edge(c[1], -1, inner), [-1 / l, m / l]);
    p = p.length > 2 ? cut(cut(p, [0, zb], [0, 1]), [0, za], [0, -1]) : p;
    return p;
  };
  const kerb = (u) => {
    const out = [];
    const n = Math.round((z1 - z0) / u);
    for (let i = 0; i < n; i += 1) for (const s of [-1, 1]) { const a = z0 + ((z1 - z0) * i) / n, b = z0 + ((z1 - z0) * (i + 1)) / n; out.push([edge(a, s, inner), edge(a, s, half), edge(b, s, half), edge(b, s, inner)]); }
    for (const [on, z] of [[front, z1 - border], [back, z0]]) if (on) { const w = inner * 2, k = Math.round(w / u); for (let i = 0; i < k; i += 1) out.push(rect(cx(z) - inner + (w * i) / k, z, w / k, border)); }
    return out;
  };
  const inside = (x, z, pad = 0) => z < z1 + pad && z > z0 - pad && Math.abs(x - cx(z)) / Math.hypot(1, slope(z)) < half + pad;
  const lay = (kind, u) => {
    let [a, b] = [Infinity, -Infinity];
    for (let z = z0; z <= z1; z += 0.2) { a = Math.min(a, cx(z)); b = Math.max(b, cx(z)); }
    return pattern(kind, a - inner, za, b + inner, zb, u).map(trim).filter((p) => p.length > 2);
  };
  // The sand between the stones, cut to the strip so it never shows outside
  const bed = (kit, color, y = -0.026) => {
    const n = 24, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i += 1) { const z = z0 + ((z1 - z0) * i) / n; for (const s of [-1, 1]) { const e = edge(z, s, half - 0.03); pos.push(e[0], y, Math.min(z1 - 0.03, e[1])); uv.push(e[0] * 0.8, e[1] * 0.8); } if (i) { const a = i * 2 - 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new Mesh(g, surfaceMaterial(kit, 'sand', color, { vertex: false })); m.receiveShadow = true; return m;
  };
  return { cx, half, inner, z0, z1, kerb, lay, inside, edge, bed };
}

// A flat piece of ground with real-size texture
export function ground(kit, name, color, w, d, y, { scale = 0.6, x = 0, z = 0, bump = 1 } = {}) {
  const g = new PlaneGeometry(w, d); g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * w * scale, uv.getY(i) * d * scale);
  const m = new Mesh(g, surfaceMaterial(kit, name, color, { vertex: false, bump }));
  m.position.set(x, y, z); m.receiveShadow = true;
  return m;
}

export const walnut = (kit, color = '#7c4e2a', extra = {}) => surfaceMaterial(kit, 'wood', color, { scale: 0.55, roughness: 0.85, ...extra });

function sconce(x, y, z, on = true) {
  const g = new Group(); const metal = BRONZE();
  const tube = new Mesh(new CylinderGeometry(0.05, 0.05, 0.3, 20, 1, true), metal); metal.side = DoubleSide; tube.position.set(0, 0, 0.09); tube.castShadow = true;
  const a = new Mesh(new SphereGeometry(0.032, 12, 8), bulb('#ffd9a0', 4)); a.position.set(0, -0.13, 0.09); const b = a.clone(); b.position.y = 0.13;
  g.add(tube, a, b, glow(0.9, 0, -0.16, 0.14, '#ffb05a', 0.42), glow(0.7, 0, 0.17, 0.14, '#ffb05a', 0.3)); if (on) g.add(lamp(0, -0.24, 0.3, 2.1, 4.2));
  g.position.set(x, y, z); return g;
}
// Framed glass w × h with its foot at y, facing +z
function glazing(x, y, z, w, h, cols, rows, seed, warm = 1) {
  const g = new Group(); const m = BRONZE(); const t = 0.05;
  const p = windowPane(w, h, { seed, warm }); p.position.set(0, h / 2, 0.02); g.add(p);
  for (let i = 0; i <= cols; i += 1) g.add(block(t, h, 0.1, m, -w / 2 + (w * i) / cols, 0, 0.05));
  for (let i = 0; i <= rows; i += 1) g.add(block(w + t, t, 0.1, m, 0, (h * i) / rows - t / 2, 0.05));
  g.position.set(x, y, z); return g;
}

/* One wall of the house, facing the paving, with the roof's edge above */
export function front(kit, kind, z) {
  const g = new Group();
  const stucco = surfaceMaterial(kit, 'stucco', '#cfc5b3', { scale: 0.5, bump: 0.7 }); const dark = BRONZE(); const wood = walnut(kit, '#5c4433');
  const H = 2.95, W = 26;
  const op = { driveway: [0, 4.7, 2.35], walkway: [0, 1.25, 2.4], patio: [0.3, 5.0, 2.45] }[kind];
  const [ox, ow, oh] = op;
  const lw = ox - ow / 2 + W / 2, rw = W / 2 - (ox + ow / 2);
  g.add(block(lw, H, 0.35, stucco, -W / 2 + lw / 2, 0, -0.17), block(rw, H, 0.35, stucco, W / 2 - rw / 2, 0, -0.17), block(ow, H - oh, 0.35, stucco, ox, oh, -0.17));
  // The roof's deep edge with a timber underside
  const soffit = block(W, 0.05, 1.05, wood, 0, H, 0.2); const fascia = block(W, 0.24, 0.06, dark, 0, H, 0.74);
  g.add(soffit, fascia, block(W, 0.1, 1.2, dark, 0, H + 0.2, 0.18), block(W, 0.16, 0.05, dark, 0, 0, 0.01));
  if (kind === 'driveway') {
    for (let i = 0; i < 12; i += 1) g.add(block(ow, oh / 12 - 0.014, 0.05, wood, ox, (oh * i) / 12, -0.12, { off: [i * 0.37, i * 0.21] }));
    g.add(block(ow, oh, 0.02, dark, ox, 0, -0.16), block(0.09, oh, 0.2, dark, ox - ow / 2, 0, -0.03), block(0.09, oh, 0.2, dark, ox + ow / 2, 0, -0.03), block(ow + 0.18, 0.1, 0.2, dark, ox, oh - 0.05, -0.03));
    g.add(sconce(ox - ow / 2 - 0.42, 1.95, 0), sconce(ox + ow / 2 + 0.42, 1.95, 0), glazing(-5, 0.9, 0, 1.8, 1.35, 2, 1, 3), glazing(5.2, 0.9, 0, 1.8, 1.35, 2, 1, 5), glazing(-8.4, 0.9, 0, 1.8, 1.35, 2, 1, 9));
  } else if (kind === 'walkway') {
    const door = new Group(); for (let i = 0; i < 5; i += 1) door.add(block(0.205, oh - 0.06, 0.06, wood, -0.42 + i * 0.21, 0.03, -0.1, { off: [i * 0.31, i * 0.17] }));
    const pull = block(0.03, 1.25, 0.03, BRASS(), 0.33, 0.62, 0.02); door.add(pull);
    g.add(door, block(0.08, oh, 0.2, dark, -ow / 2, 0, -0.03), block(0.08, oh, 0.2, dark, ow / 2, 0, -0.03), block(ow + 0.16, 0.09, 0.2, dark, 0, oh - 0.04, -0.03), glazing(1.12, 0.1, 0, 0.55, 2.25, 1, 1, 8, 1.1), glazing(3.9, 0.75, 0, 2.2, 1.5, 2, 1, 4), glazing(-3.9, 0.75, 0, 2.2, 1.5, 2, 1, 6));
    g.add(sconce(-1.12, 1.85, 0));
  } else {
    const gl = glazing(ox, 0.02, -0.12, ow, oh, 4, 1, 7, 1.05); g.add(gl, lamp(ox, 1.5, 0.9, 3, 5), sconce(ox - ow / 2 - 0.5, 1.9, 0), sconce(ox + ow / 2 + 0.5, 1.9, 0));
  }
  g.position.z = z;
  return g;
}

export function pot(x, z, r = 0.26, h = 0.42, color = '#3b3934') {
  const g = new Group();
  const m = new Mesh(new LatheGeometry([[0, 0], [r * 0.72, 0], [r * 0.98, h * 0.9], [r, h], [r * 0.9, h], [r * 0.88, h * 0.86], [0, h * 0.86]].map((p) => new Vector2(...p)), 40), plain(color, 0.7)); m.castShadow = m.receiveShadow = true;
  g.add(m); g.position.set(x, 0, z); return g;
}
function lounge(kit, x, z, turn, cloth) {
  const g = new Group(); const wood = walnut(kit, '#8f6238'); const w = 0.78, d = 0.78;
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(block(0.05, b < 0 ? 0.66 : 0.52, 0.05, wood, (a * w) / 2, 0, (b * d) / 2));
  for (const a of [-1, 1]) g.add(block(0.07, 0.03, d + 0.06, wood, (a * w) / 2, 0.51, 0)); g.add(block(w, 0.05, d, wood, 0, 0.2, 0));
  const seat = block(w - 0.1, 0.15, d - 0.08, cloth, 0, 0.25, 0.02, { bevel: 0.05 }); const back = block(w - 0.1, 0.42, 0.15, cloth, 0, 0.36, -d / 2 + 0.1, { bevel: 0.05 }); back.rotation.x = -0.18; g.add(seat, back);
  g.position.set(x, 0, z); g.rotation.y = turn; return g;
}
// A square fire table whose flame is drawn by flames() in scenes/planner.js
export function fireTable(kit, x, z, r = 0.55) {
  const g = new Group(); const top = surfaceMaterial(kit, 'concrete', '#6d6962', { scale: 0.8, bump: 0.5 });
  g.add(block(r * 1.7, 0.3, r * 1.7, top, 0, 0, 0), block(r * 2, 0.07, r * 2, top, 0, 0.3, 0, { bevel: 0.02 }), block(r * 0.9, 0.012, r * 0.9, plain('#15120f', 0.8), 0, 0.37, 0));
  g.position.set(x, 0, z); return g;
}
export function patioSet(kit) {
  const g = new Group(); const cloth = surfaceMaterial(kit, 'stucco', '#d9cdb8', { scale: 2, bump: 1.4 });
  g.add(fireTable(kit, 0.2, 0.5), lounge(kit, -1.15, 0.45, Math.PI / 2, cloth), lounge(kit, 1.55, 0.45, -Math.PI / 2, cloth), lounge(kit, -0.3, -0.95, 0.06, cloth), lounge(kit, 0.75, -0.95, -0.06, cloth));
  return g;
}
export function planting(kit, spots, seed = 3) {
  // spots: [x, z, size, kind] with kind 0 clipped ball, 1 loose shrub, 2 feather grass, 3 flax
  const balls = [], loose = [], feather = [], flax = []; const r = seeded(seed);
  for (const [x, z, s, k] of spots) {
    if (k === 0) balls.push({ x, y: s * 0.82, z, r: s, n: 1.5 });
    if (k === 1) for (let i = 0; i < 5; i += 1) loose.push({ x: x + (r() - 0.5) * s * 1.3, y: s * (0.45 + r() * 0.6), z: z + (r() - 0.5) * s * 1.3, r: s * (0.4 + r() * 0.25), color: ['#66734a', '#59683f', '#77825a'][i % 3] });
    if (k === 2) feather.push({ x, z, t: s, color: '#c2a970' });
    if (k === 3) flax.push({ x, z, t: s, color: '#5d6a45' });
  }
  const g = new Group();
  const n = kit.small ? 0.6 : 1;
  if (balls.length) { g.add(foliage(balls, { seed, density: 3400 * n, leaf: 0.045, wide: 0.42, color: '#5d6f3d' })); for (const b of balls) { const c = new Mesh(new SphereGeometry(b.r * 0.86, 16, 12), new MeshStandardMaterial({ color: '#141a0d', roughness: 1 })); c.position.set(b.x, b.y, b.z); c.castShadow = true; g.add(c); } }
  if (loose.length) g.add(foliage(loose, { seed: seed + 1, density: 1500 * n, leaf: 0.075, wide: 0.24 }));
  if (feather.length) g.add(spray(feather, { seed: seed + 2, count: Math.round(110 * n) }));
  if (flax.length) g.add(spray(flax, { seed: seed + 3, count: Math.round(50 * n) }));
  return g;
}
export { Surface };
