// The remodel planner: an architect's model of one house at dusk. Every room starts as it was, dim and dated; a room that is picked is cleared,
// gets its new floor board by board, then its furniture, and its lamps come on. `state` is { on: [room ids], last }.
import { Group } from 'three';
import { Surface, clamp, foliage, near, orbit, outBack, plain, seeded, smooth, surfaceMaterial, world } from '../pavers/kit';
import * as F from './parts';

const { B, at, group } = F;
export const ROOMS = {
  kitchen: { lo: [-6.3, 0, -4.4], hi: [-1.5, 2.6, -0.7], lamp: [-3.7, 1.9, -2.3], pin: [-3.9, 0.1, -0.95] }, dining: { lo: [-1.5, 0, -4.4], hi: [1.7, 2.6, -0.7], lamp: [0.1, 1.8, -2.6], pin: [0.1, 0.1, -0.95] },
  bathroom: { lo: [1.7, 0, -4.4], hi: [6.3, 2.6, -0.7], lamp: [4, 2, -2.6], pin: [3.7, 0.1, -0.95] }, living: { lo: [-6.3, 0, -0.7], hi: [1, 2.6, 4.4], lamp: [-3, 2.1, 1.9], pin: [-4.8, 0.1, 4.25] },
  bedroom: { lo: [1, 0, -0.7], hi: [6.3, 2.6, 2], lamp: [4.2, 1.9, 0.6], pin: [2.1, 0.1, 1.8] }, spare: { lo: [1, 0, 2], hi: [6.3, 2.6, 4.4], lamp: [3.4, 1.9, 3.1], pin: [2.1, 0.1, 4.25] },
};
export const ORDER = Object.keys(ROOMS);

// Oak boards (or stone slabs) cut to a room, laid from the door side
export function boards(kit, [x0, , z0], [x1, , z1], { u = 0.2, len = 1.7, mat, color = ['#c39763', '#b98a55', '#cda371', '#af804c'], seed = 3, y = 0.016, gap = 0.004 }) {
  const r = seeded(seed), out = []; for (let j = 0, z = z0; z < z1 - 0.01; j += 1, z += u) for (let x = x0 - r() * len; x < x1; x += len) { const a = Math.max(x0, x), b = Math.min(x1, x + len); if (b - a > 0.03) out.push({ poly: [[a, z], [b, z], [b, Math.min(z1, z + u)], [a, Math.min(z1, z + u)]], color: color[Math.floor(r() * color.length)] }); }
  const s = new Surface(out, mat, { h: 0.02, bevel: 0.002, gap, seed, shade: 0.8 }); s.position.y = y; const w = x1 - x0, d = z1 - z0; for (const i of s.items) i.wait = ((i.x - x0) / w) * 0.6 + ((i.z - z0) / d) * 0.25 + i.k * 0.12; return s;
}
// lays the boards of a Surface: k from 0 (none) to 1 (all down)
export function layBoards(s, k, drop = 0.7) { if (s.k === k) return false; s.k = k; s.visible = k > 0.001; for (const i of s.items) { const q = clamp((k * 1.25 - i.wait) / 0.26), e = outBack(q); i.y = (1 - e) * drop; i.s = q <= 0 ? 0 : 1; i.rx = (1 - q) * (i.k - 0.5) * 0.7; i.rz = (1 - q) * (0.5 - i.k) * 0.5; } s.flush(); return true; }

export default function house(kit, state) {
  const w = world({ fov: 26, sun: [-6, 8, 3.5], reach: 9.4, power: 1.7, sky: 0.62, small: kit.small, map: 4096, color: '#aebfe0' }); w.scene.environmentIntensity = 0.3;
  const cam = orbit(w.camera, { yaw: -0.05, pitch: 0.95, dist: 27.6, look: [0, 0, 0.22], sway: 0.1, drift: 0.035 }); const k = F.mats(kit); const root = new Group(); w.scene.add(root);
  const vinyl = [surfaceMaterial(kit, 'concrete', '#b9ab8d', { scale: 0.8, bump: 0.2 }), surfaceMaterial(kit, 'concrete', '#7d6e58', { scale: 0.8, bump: 0.2 })], beige = surfaceMaterial(kit, 'concrete', '#b7a688', { scale: 1.2, bump: 0.2 }), cap = plain('#4a443b', 0.7), capBrass = plain('#b88e45', 0.35, 1);

  const terrace = surfaceMaterial(kit, 'stone', '#8a7f6d', { scale: 0.5, bump: 0.6 });
  /* The plinth, the terrace and what grows on it */
  const ground = group(B(15.2, 0.42, 11.4, k.walnut, 0, -0.66, 0, { bevel: 0.03 }), B(15.3, 0.035, 11.5, capBrass, 0, -0.26, 0), B(14.9, 0.2, 11.1, terrace, 0, -0.24, 0), B(13.1, 0.08, 9.3, surfaceMaterial(kit, 'concrete', '#8d8a84', { scale: 0.6, bump: 0.4 }), 0, -0.085, 0)); for (const x of [-2.6, -1.4]) ground.add(B(1.05, 0.03, 0.8, k.marble, x, -0.04, 5.05)); root.add(F.fuse(ground));
  const hedge = []; for (let x = -7; x < 7.1; x += 0.36) hedge.push({ x, y: 0.12, z: -5.1, r: 0.27 }); for (let x = 0.4; x < 7; x += 0.36) hedge.push({ x, y: 0.06, z: 5.12, r: 0.22 }); for (let z = -4.7; z < 4.4; z += 0.36) hedge.push({ x: 7.05, y: 0.1, z, r: 0.24 }); root.add(foliage(hedge, { seed: 5, density: kit.small ? 700 : 1500, leaf: 0.075, wide: 0.45, color: '#46563a' }));

  /* Walls, cut open at chest height. A wall between two rooms sinks once one of them is picked */
  const H = 1.12; const wall = (x0, z0, x1, z1, h = H, t = 0.14, m = k.wall) => { const L = Math.hypot(x1 - x0, z1 - z0), g = group(B(L, h - 0.03, t, m), B(L + 0.004, 0.03, t + 0.012, cap, 0, h - 0.03, 0)); return at(g, (x0 + x1) / 2, 0, (z0 + z1) / 2, x0 === x1 ? Math.PI / 2 : 0); };
  const win = (x, z, len, turn = 0) => { const g = group(B(len, 0.03, 0.2, k.black, 0, 0.62, 0), B(len, 0.03, 0.1, k.black, 0, 1.5, 0)); const n = Math.round(len / 0.6); for (let i = 0; i <= n; i += 1) g.add(B(0.03, 0.9, 0.08, k.black, -len / 2 + (len / n) * i, 0.62, 0)); const p = B(len, 0.84, 0.01, k.glass, 0, 0.66, 0); p.castShadow = false; g.add(p); return at(g, x, 0, z, turn); };
  const E = 0.09; const shell = group(); const back = -4.4 - E, front = 4.4 + E, left = -6.3 - E, right = 6.3 + E;
  // back wall: windows over the sink, in the dining room and over the tub
  for (const [a, b] of [[-6.46, -5.2], [-3.1, -1.1], [1.3, 3.4], [5.4, 6.46]]) shell.add(wall(a, back, b, back, 1.53, 0.18)); for (const [a, b] of [[-5.2, -3.1], [-1.1, 1.3], [3.4, 5.4]]) shell.add(wall(a, back, b, back, 0.62, 0.18), win((a + b) / 2, back, b - a));
  for (const [a, b] of [[-4.5, 0.2], [3.2, 4.5]]) shell.add(wall(left, a, left, b, 1.53, 0.18)); shell.add(wall(left, 0.2, left, 3.2, 0.62, 0.18), win(left, 1.7, 3, Math.PI / 2)); for (const [a, b] of [[-4.5, -0.1], [1.4, 2.6], [3.9, 4.5]]) shell.add(wall(right, a, right, b, 1.53, 0.18)); for (const [a, b] of [[-0.1, 1.4], [2.6, 3.9]]) shell.add(wall(right, a, right, b, 0.62, 0.18), win(right, (a + b) / 2, b - a, Math.PI / 2));
  for (const [a, b] of [[-6.46, -2.9], [-1.1, 6.46]]) shell.add(wall(a, front, b, front, 0.3, 0.18)); shell.add(wall(1.7, -4.4, 1.7, -0.7), wall(1.0, -0.63, 1.0, 0.3), wall(1.0, 1.2, 1.0, 2.6), wall(1.0, 3.5, 1.0, 4.4, 0.7), wall(1.7, -0.7, 3.0, -0.7), wall(3.9, -0.7, 6.3, -0.7), wall(1.0, 2, 6.3, 2)); root.add(F.fuse(shell));
  const swing = (x, z, turn) => at(group(B(0.8, 0.98, 0.04, k.walnut, 0.4, 0, 0), F.ball(0.03, k.brass, 0.72, 0.5, 0.04)), x, 0, z, turn); root.add(F.fuse(group(swing(3.02, -0.66, -1.1), swing(1.04, 0.32, -0.4), swing(1.04, 2.64, -0.5))));
  const moves = [ // [what, rooms that open it]
    [F.fuse(group(wall(-1.5, -4.4, -1.5, -2.2), wall(-1.5, -1.35, -1.5, -0.7))), ['kitchen', 'dining']], [F.fuse(group(wall(-6.3, -0.7, -4.6, -0.7), wall(-3.7, -0.7, -1.5, -0.7))), ['kitchen', 'living']], [F.fuse(group(wall(-1.5, -0.7, -0.5, -0.7), wall(0.5, -0.7, 1.7, -0.7))), ['dining', 'living']],
  ].map(([o, by]) => { root.add(o); return { o, by, k: 0 }; });
  root.add(F.fuse(group([[-1.5, -4.32], [-1.5, -0.7], [1.0, -0.7]].map(([x, z]) => B(0.17, H, 0.17, k.walnut, x, 0, z)))));

  /* What each room was, and what it becomes: [piece, x, z, turn] */
  const P = Math.PI; const was = {
    kitchen: [[F.oldRun(k, 2.2), -5.2, -4.06, 0], [F.oldRange(k), -3.7, -4.06, 0], [F.oldFridge(k), -1.98, -4.02, 0], [group(F.oldRun(k, 1.5)), -5.97, -2.9, P / 2], [F.oldTable(k, 0.48), -3.3, -1.9, 0], [F.oldChair(k), -4.05, -1.9, P / 2], [F.oldChair(k), -2.6, -2.05, -P / 2 - 0.4]],
    dining: [[F.oldTable(k, 0.58), 0.1, -2.6, 0], [F.oldChair(k), 0.1, -3.45, 0], [F.oldChair(k), 0.95, -2.5, -P / 2], [F.oldChair(k), -0.72, -2.4, P / 2 + 0.3], [B(1.1, 0.95, 0.4, k.oldOak), 0.2, -4.15, 0]],
    bathroom: [[group(B(1.7, 0.52, 0.76, k.ceramic), B(1.5, 0.01, 0.56, k.dark, 0, 0.515, 0), B(1.75, 1.15, 0.04, k.tileGreen, 0, 0.0, -0.4)), 5.4, -3.98, 0], [group(F.cyl(0.09, 0.07, 0.68, k.ceramic), F.soft(0.56, 0.16, 0.44, k.ceramic, 0, 0.66, 0, 0.06), B(0.5, 0.5, 0.05, k.mirror, 0, 0.95, -0.24)), 2.6, -4.12, 0], [F.toilet(k), 3.7, -4.0, 0], [F.rug(k.oldRug, 0.9, 0.6), 4.9, -2.9, 0]],
    living: [[F.sofa(k, 2.1, k.brown, { pillows: [k.plaid, k.oldRug] }), -3.4, 3.4, P], [F.sofa(k, 0.98, k.brown, { pillows: [] }), -5.4, 1.6, P / 2], [F.rug(k.oldRug, 2.7, 1.9), -3.3, 1.8, 0], [group(B(1.1, 0.06, 0.6, k.oldOak, 0, 0.36, 0), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => B(0.07, 0.36, 0.07, k.oldOak, a * 0.46, 0, b * 0.22))), -3.3, 1.9, 0], [group(B(1.7, 0.5, 0.46, k.oldOak), B(1.0, 0.66, 0.4, k.black, 0, 0.5, 0), B(0.86, 0.5, 0.01, k.ink, 0, 0.58, 0.205)), -3.1, -0.36, 0], [F.oldChair(k), -0.4, 3.5, P * 0.8]],
    bedroom: [[F.bed(k, 1.35, { head: k.oldOak, cover: k.plaid, throwOver: k.oldRug }), 5.1, 0.7, -P / 2], [group(B(1.5, 1.05, 0.12, k.oldWall), at(group(B(0.8, 1.05, 0.12, k.oldWall)), 0.7, 0, -0.42, P / 2), B(0.7, 0.96, 0.03, k.oldOak, -0.2, 0, 0.07)), 1.86, 1.12, P / 2], [group(B(0.9, 0.86, 0.45, k.oldOak), [0.12, 0.38, 0.62].map((y) => B(0.82, 0.2, 0.02, k.oldOak, 0, y, 0.23))), 3.1, -0.4, 0]],
    spare: [[F.box(k), 5.7, 2.5, 0.1], [F.box(k, 0.6, 0.45, 0.5), 5.0, 2.5, -0.2], [at(group(at(F.box(k, 0.44, 0.32, 0.36), 0, 0.38, 0, 0.5))), 5.68, 2.5, 0], [F.box(k), 5.75, 3.2, 0.6], [F.box(k, 0.42, 0.5, 0.42), 4.2, 2.6, 0.3], [F.oldChair(k), 2.9, 3.4, 2.2], [F.box(k, 0.5, 0.3, 0.4), 4.9, 3.6, -0.6]],
  };
  const stools = group([-0.85, 0, 0.85].map((x) => at(F.stool(k), x, 0, 0, P))); const chairs = group([-0.68, 0, 0.68].map((x) => [at(F.chair(k), x, 0, -0.78), at(F.chair(k), x, 0, 0.78, P)]));
  const now = {
    kitchen: [[group(F.cabinets(k, 3.7, { n: 6, drawers: [1, 4] }), F.sinkTop(k, -0.4, 0.9, 0.02), F.hob(k, 1.2, 0.9, 0.02), B(3.7, 0.56, 0.02, k.zellige, 0, 0.9, -0.31), at(F.sprig(k, 0.3, 3), -1.5, 0.9, 0)), -4.42, -4.08, 0], [F.fridge(k, 1.72), -2.02, -4.04, 0], [group(F.cabinets(k, 1.9, { n: 3, drawers: [0] }), at(F.bowl(k.ceramic, 0.17), 0.3, 0.9, 0)), -5.98, -2.5, P / 2], [group(F.cabinets(k, 2.75, { d: 0.95, n: 5, back: true, lip: 0.05 }), at(F.bowl(k.brass, 0.17), -0.7, 0.9, 0.05), at(F.sprig(k, 0.42, 7), 0.95, 0.9, -0.05)), -3.55, -2.35, 0], [stools, -3.55, -1.45, 0], [group([-0.8, 0, 0.8].map((x) => at(F.pendant(k, 0.5, 0.17, 0.7), x, 0, 0))), -3.55, -2.35, 0, 2.25]],
    dining: [[F.rug(k.rug, 2.7, 2.4), 0.1, -2.55, 0], [F.table(k, 2.2, 0.98, k.walnut), 0.1, -2.55, 0], [chairs, 0.1, -2.55, 0], [at(F.sprig(k, 0.5, 11)), 0.1, -2.55, 0, 0.76], [group([-0.5, 0.5].map((x) => at(F.pendant(k, 0.45, 0.24, 0.8), x, 0, 0))), 0.1, -2.55, 0, 2.2]],
    bathroom: [[F.tub(k), 4.35, -3.75, 0], [F.shower(k, 1.35, 1.35, 1.5), 5.6, -1.55, 0], [group(F.vanity(k, 1.75), [-1, 1].map((s) => at(F.mirror(k, 0.27), s * 0.44, 1.32, -0.2))), 2.05, -2.6, P / 2], [F.toilet(k), 5.85, -3.9, 0], [F.rug(k.rug, 1.4, 0.75), 4.3, -2.7, 0], [group(F.cyl(0.17, 0.15, 0.45, k.oak), F.soft(0.3, 0.05, 0.3, k.linen, 0, 0.45, 0, 0.02)), 5.45, -3.15, 0.3], [F.plant(k, 1.0, 9), 2.1, -4.05, 0]],
    living: [[F.rug(k.rug, 4.1, 3.0), -3.3, 1.75, 0], [F.sofa(k, 3.1, k.boucle, { chaise: 1 }), -3.5, 3.4, P], [F.coffee(k, 1.3, 0.75), -3.1, 1.75, 0], [F.lounge(k), -5.3, 1.0, P / 2 + 0.3], [F.lounge(k), -5.35, 2.15, P / 2 - 0.1], [F.floorLamp(k, 1.55, 0.7), -5.75, 3.7, 0], [group(F.cabinets(k, 2.3, { d: 0.42, h: 0.5, n: 4, drawers: [], kick: 0.06, top: k.walnut }), B(1.35, 0.76, 0.03, k.black, 0, 0.56, 0)), -0.85, 1.7, -P / 2 , 0], [F.plant(k, 1.5, 5), 0.45, 3.85, 0], [F.plant(k, 1.2, 8), -5.8, -0.2, 0]],
    bedroom: [[F.rug(k.rug, 2.5, 2.3), 4.0, 0.65, 0], [F.bed(k, 1.75), 5.12, 0.65, -P / 2], [F.nightstand(k), 6.02, -0.42, -P / 2], [F.nightstand(k), 6.02, 1.72, -P / 2], [F.wardrobe(k, 2.0, 1.45), 2.45, -0.34, 0], [group(F.soft(0.5, 0.1, 1.3, k.leather, 0, 0.36, 0, 0.04), [-1, 1].map((s) => B(0.4, 0.36, 0.05, k.walnut, 0, 0, s * 0.5))), 3.75, 0.65, 0]],
    spare: [[F.rug(k.rug, 2.4, 1.6), 3.7, 3.2, 0], [F.desk(k, 1.6), 5.6, 3.2, -P / 2], [F.chair(k, k.leather), 4.85, 3.2, P / 2], [F.bookcase(k, 1.9, 1.35, k.walnut, { base: 0.5, shelves: 2, seed: 6 }), 3.3, 2.28, 0], [F.sofa(k, 1.6, k.olive, { pillows: [k.linen, k.sand], d: 0.85 }), 2.6, 3.95, P], [F.floorLamp(k, 1.35, 0.5), 1.4, 3.8, 0]],
  };
  const lights = F.roomLights(ORDER.map((id) => ROOMS[id]), { tint: '#ffcb95' }); const rooms = ORDER.map((id, n) => {
    const { lo, hi } = ROOMS[id]; const g = new Group(); root.add(g); const area = [lo[0], lo[2], hi[0] - lo[0], hi[2] - lo[2]]; const set = (list) => list.map(([o, x, z, turn = 0, y = 0]) => { const q = group(o); F.fuse(q); at(q, x, y, z, turn); q.userData.y = y; g.add(q); return q; });
    const old = set(was[id]), fresh = set(now[id]); const base = new Group(), cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2, rw = area[2], rd = area[3];
    if (id === 'kitchen' || id === 'bathroom') { const u = id === 'kitchen' ? 0.46 : 0.31; for (let i = 0; i * u < rw; i += 1) for (let j = 0; j * u < rd; j += 1) { const a = Math.min(u, rw - i * u), b = Math.min(u, rd - j * u); if (a > 0.02 && b > 0.02) base.add(B(a - 0.008, 0.012, b - 0.008, id === 'kitchen' ? vinyl[(i + j) % 2] : beige, lo[0] + i * u + a / 2, 0, lo[2] + j * u + b / 2, { off: [i * 0.13, j * 0.21] })); } } else base.add(B(rw, 0.012, rd, k.carpet, cx, 0, cz));
    g.add(F.fuse(base)); const floor = id === 'bathroom' ? boards(kit, lo, hi, { u: 0.6, len: 0.9, mat: k.marble, color: ['#fff', '#f6f3ee', '#efeae2'], seed: 9, gap: 0.006 }) : boards(kit, lo, hi, { mat: surfaceMaterial(kit, 'plank', '#ffffff', { scale: 0.62, bump: 0.5 }), seed: n + 3 }); if (id !== 'bathroom') floor.material.userData.scale = 1; g.add(floor);
    const a = F.contact(kit, old, area, 0.013, { strength: 0.62 }), b = F.contact(kit, fresh.filter((q) => q.userData.y < 1), area, 0.018, { strength: 0.68 }); g.add(a, b); return { id, old, fresh, floor, a, b, k: 0, goal: 0 };
  }); lights.apply(root);

  const place = (r) => { const q = r.k; layBoards(r.floor, clamp((q - 0.16) / 0.42)); r.old.forEach((o, i) => { const e = clamp((q - i * 0.02) / 0.2); o.visible = e < 0.999; o.scale.setScalar(Math.max(0.001, 1 - e * e)); o.position.y = e * 0.5; }); r.a.material.opacity = r.a.userData.strength * (1 - smooth(0, 0.2, q)); r.a.visible = q < 0.2;
    const n = r.fresh.length; r.fresh.forEach((o, i) => { const e = clamp((q - 0.46 - (i / n) * 0.28) / 0.24), up = o.userData.y > 1; o.visible = e > 0; const s = outBack(e); o.scale.setScalar(up ? 1 : 0.7 + 0.3 * Math.min(1, s)); o.position.y = o.userData.y + (1 - s) * (up ? 0.9 : 0.75) + 0.014; }); r.b.material.opacity = r.b.userData.strength * smooth(0.6, 0.95, q); r.b.visible = q > 0.5; lights.on[ORDER.indexOf(r.id)] = smooth(0.52, 1, q) * 1.0; };
  let first = true; const home = { ...cam.to, look: [...cam.to.look] };
  const api = {
    scene: w.scene, camera: w.camera, moving: true,
    set(s, instant) { rooms.forEach((r) => { r.goal = s.on.includes(r.id) ? 1 : 0; if (instant) { r.k = r.goal; place(r); } }); const c = s.last && ROOMS[s.last]; cam.to.look = c ? [((c.lo[0] + c.hi[0]) / 2) * 0.16, 0, 0.15 + ((c.lo[2] + c.hi[2]) / 2) * 0.12] : [...home.look]; cam.to.dist = home.dist * (c ? 0.965 : 1); cam.to.yaw = home.yaw + (c ? (c.lo[0] + c.hi[0]) * 0.008 : 0); },
    size(cw, ch) { cam.fit = clamp(1.62 / (cw / ch), 0.94, 1.7); },
    update(t, dt, p, still) { cam(t, dt, p, still); let busy = first || still; first = false; for (const r of rooms) if (r.k !== r.goal) { r.k = still ? r.goal : r.goal > r.k ? Math.min(1, r.k + dt / 2.6) : Math.max(0, r.k - dt / 1.5); place(r); busy = true; }
      for (const m of moves) { const g = m.by.some((id) => rooms[ORDER.indexOf(id)].k > 0.12) ? 1 : 0; if (Math.abs(m.k - g) > 0.001) { m.k = still ? g : near(m.k, g, dt, 3.2); busy = true; } m.o.scale.y = Math.max(0.002, 1 - m.k); m.o.visible = m.k < 0.985; } api.moving = busy; },
    // the names lie at the foot of their rooms
    pins(cw, ch, el) { const house = el.parentElement; for (const id of ORDER) { const tag = house.querySelector(`[data-room="${id}"]`); if (!tag) continue; const v = F.V(...ROOMS[id].pin).project(w.camera); tag.style.setProperty('--x', `${((v.x + 1) * 50).toFixed(2)}%`); tag.style.setProperty('--y', `${((1 - v.y) * 50).toFixed(2)}%`); } },
  };
  api.set(state, true); return api;
}
