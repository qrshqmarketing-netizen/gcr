// What the Commercial Remodeling scenes share: open rooms with two walls, bars, reception and kitchen pieces, laptops, bottles and numbered marks. Units are a metre, y is up,
// every piece stands at its own foot and looks toward +z. Furniture comes from ../remodel/parts, people and paths from ../siding and ../building (owner, December 29 2026).
import { CanvasTexture, Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, Sprite, SpriteMaterial } from 'three';
import * as F from '../remodel/parts';
import { block, clamp, glow, lamp, near, orbit, outBack, plain, seeded, smooth, surfaceMaterial, world } from '../pavers/kit';
import { V, box, light, person, ring } from '../siding/skin';
import { cone, crowd, letters, paint, painted, trail } from '../building/parts';

export { F, V, box, block, clamp, cone, crowd, glow, lamp, letters, light, near, orbit, outBack, paint, painted, person, plain, ring, seeded, smooth, surfaceMaterial, trail, world };
export const { B, at, group, soft, cyl, ball, bar, fuse } = F;

// A room without its front and right walls. The walls take two coats (paint.js): from faded to fresh as `edge` moves
export function room(kit, k, { w = 9, d = 6, h = 2.9, floor = k.floor, from = '#b9a27c', to = '#ddd9cd', base = true, left = true } = {}) {
  const g = new Group(), wall = paint(kit, from, to, { grime: 0, name: 'plaster', scale: 0.5 }), t = 0.12; g.add(B(w + t, 0.16, d + t, floor, -t / 2, -0.16, -t / 2, { bevel: 0.004 }), box(-w / 2 - t, w / 2, -0.16, h, -d / 2 - t, -d / 2, wall)); if (left) g.add(box(-w / 2 - t, -w / 2, -0.16, h, -d / 2, d / 2, wall));
  g.add(box(-w / 2 - t, w / 2, h, h + 0.05, -d / 2 - t, -d / 2, k.walnutDark), left && box(-w / 2 - t, -w / 2, h, h + 0.05, -d / 2, d / 2, k.walnutDark)); if (base) g.add(box(-w / 2, w / 2, 0, 0.1, -d / 2, -d / 2 + 0.025, k.white), left && box(-w / 2, -w / 2 + 0.025, 0, 0.1, -d / 2, d / 2, k.white)); g.children.slice().forEach((o) => !o && g.remove(o)); g.userData.wall = wall; return g;
}
// The plinth a room model stands on
export const plinth = (w, d, y = -0.16, x = 0, z = 0) => F.group(block(w, 0.16, d, plain('#25211c', 0.5, 0.3), x, y - 0.17, z), block(w + 0.02, 0.016, d + 0.02, plain('#cfa04c', 0.3, 1), x, y - 0.012, z));
export const setting = (kit, { fov = 28, sun = [-5, 8, 7], reach = 6.5, power = 2.1, sky = 0.42, env = 0.42, map = 2048, color = '#ffdcb4' } = {}) => { const w = world({ fov, sun, reach, power, sky, small: kit.small, map, color }); w.scene.environmentIntensity = env; return w; };

/* ---------- Pieces for work ---------- */
export function laptop(k, on = true) { const g = group(soft(0.34, 0.016, 0.24, k.steel, 0, 0, 0, 0.007)), s = soft(0.34, 0.22, 0.012, k.steel, 0, 0, 0, 0.005); const p = new Mesh(new PlaneGeometry(0.31, 0.19), new MeshBasicMaterial({ color: new Color(on ? '#bcd6e2' : '#1b2226').multiplyScalar(0.95) })); p.position.set(0, 0.11, 0.008); const h = group(s, p); h.position.set(0, 0.012, -0.12); h.rotation.x = -0.28; g.add(h); return g; }
export function workDesk(k, w = 1.35, seat = k.ink) { const d = group(soft(w, 0.035, 0.68, k.oak, 0, 0.71, 0, 0.012), [-1, 1].map((s) => [bar([s * (w / 2 - 0.05), 0, 0.28], [s * (w / 2 - 0.05), 0.71, 0.28], 0.016, k.black), bar([s * (w / 2 - 0.05), 0, -0.28], [s * (w / 2 - 0.05), 0.71, -0.28], 0.016, k.black)]), at(laptop(k), 0, 0.746, -0.02, Math.PI), at(chairOffice(k, seat), 0, 0, -0.62), cyl(0.03, 0.035, 0.09, k.ceramic, w * 0.34, 0.746, 0.1)); return d; }
export function chairOffice(k, m = k.ink) { const g = group(soft(0.5, 0.08, 0.48, m, 0, 0.44, 0, 0.035), cyl(0.025, 0.025, 0.36, k.steel, 0, 0.08, 0), [0, 1, 2, 3, 4].map((i) => bar([0, 0.09, 0], [Math.cos(i * 1.257) * 0.26, 0.04, Math.sin(i * 1.257) * 0.26], 0.014, k.black))); const b = soft(0.46, 0.5, 0.06, m, 0, 0.56, -0.23, 0.03); b.rotation.x = -0.12; g.add(b); return g; }
export function bottles(k, n = 9, w = 1.2, seed = 3) { const r = seeded(seed), g = new Group(), C = ['#5b3a1c', '#2f4a34', '#8a6a2c', '#7b2f24', '#c7a45c', '#33464f'].map((c) => plain(c, 0.12, 0.1)); for (let i = 0; i < n; i += 1) { const h = 0.2 + r() * 0.1, m = C[Math.floor(r() * 6)]; g.add(F.lathe([[0, 0], [0.036, 0], [0.036, h * 0.62], [0.014, h * 0.8], [0.014, h], [0, h]], m, -w / 2 + (w * (i + 0.5)) / n, 0, (r() - 0.5) * 0.04, 12)); } return g; }
// A bar with its back shelves; the front looks to +z
export function barCounter(k, w = 3.4) { const g = group(B(w, 1.02, 0.5, k.walnut), B(w + 0.12, 0.05, 0.7, k.marble, 0, 1.02, 0.04), B(w, 0.02, 0.02, k.brass, 0, 0.2, 0.3), [...Array(Math.round(w / 0.28))].map((_, i) => B(0.03, 0.96, 0.03, k.walnutDark, -w / 2 + 0.14 + i * 0.28, 0.03, 0.26))); return g; }
export const backBar = (k, w = 3) => group(B(w, 0.86, 0.4, k.walnutDark), B(w + 0.04, 0.04, 0.44, k.marble, 0, 0.86, 0), [1.25, 1.65, 2.05].map((y, i) => [B(w, 0.035, 0.24, k.oak, 0, y, -0.08), at(bottles(k, Math.round(w * 5), w * 0.94, i + 2), 0, y + 0.035, -0.08), B(w, 0.012, 0.012, k.glow, 0, y - 0.014, 0.03)]));
export const roundTable = (k, r = 0.42) => group(cyl(r, r, 0.035, k.marble, 0, 0.72, 0, 40), cyl(0.03, 0.03, 0.7, k.brass, 0, 0.02, 0), cyl(0.24, 0.2, 0.02, k.brass), at(F.sprig(k, 0.16, 4), 0, 0.755, 0));
export const tableSet = (k, n = 2, seat = k.leather, r = 0.42) => group(roundTable(k, r), [...Array(n)].map((_, i) => { const a = (i / n) * Math.PI * 2 + 0.5; return at(F.chair(k, seat), Math.sin(a) * (r + 0.32), 0, Math.cos(a) * (r + 0.32), a + Math.PI); }));
export function reception(k, w = 2.6) { return group(soft(w, 1.06, 0.62, k.walnut, 0, 0, 0, 0.05), B(w + 0.1, 0.05, 0.74, k.marble, 0, 1.06, 0), B(w - 0.3, 0.014, 0.014, k.glow, 0, 0.1, 0.32), [...Array(Math.round(w / 0.16) - 2)].map((_, i) => B(0.03, 0.86, 0.02, k.walnutDark, -w / 2 + 0.22 + i * 0.16, 0.12, 0.316)), at(F.tableLamp(k, 0.4), w * 0.36, 1.11, -0.05), at(laptop(k), -w * 0.18, 1.11, -0.05, Math.PI)); }
export const suitcase = (c = '#8a4a2c') => group(soft(0.42, 0.6, 0.24, plain(c, 0.5), 0, 0.06, 0, 0.05), bar([-0.12, 0.66, 0], [-0.12, 0.98, 0], 0.008, plain('#b9bcbd', 0.3, 0.9)), bar([0.12, 0.66, 0], [0.12, 0.98, 0], 0.008, plain('#b9bcbd', 0.3, 0.9)), bar([-0.12, 0.98, 0], [0.12, 0.98, 0], 0.012, plain('#1d1b19', 0.6)), [-0.15, 0.15].map((x) => cyl(0.03, 0.03, 0.05, plain('#1d1b19', 0.6), x, 0, 0)));

/* ---------- A restaurant's stations, all in steel ---------- */
const legs = (k, w, d, h) => [-1, 1].flatMap((a) => [-1, 1].map((b) => bar([a * (w / 2 - 0.05), 0, b * (d / 2 - 0.05)], [a * (w / 2 - 0.05), h, b * (d / 2 - 0.05)], 0.02, k.steel)));
export const steelTable = (k, w = 1.7, d = 0.75) => group(B(w, 0.04, d, k.steel, 0, 0.88, 0), B(w - 0.1, 0.02, d - 0.1, k.steel, 0, 0.24, 0), legs(k, w, d, 0.88));
export const station = [
  (k) => group(soft(1.35, 2.05, 0.8, k.steel, 0, 0.06, 0, 0.03), B(0.012, 1.9, 0.01, k.dark, 0, 0.12, 0.402), [-0.07, 0.07].map((x) => bar([x, 0.9, 0.44], [x, 1.45, 0.44], 0.014, k.black)), B(0.3, 0.12, 0.01, k.dark, 0.4, 1.86, 0.403)),
  (k) => group(steelTable(k), soft(0.6, 0.035, 0.4, k.oak, -0.32, 0.92, 0.05, 0.012), [['#7f9a4a', -0.45, 0.02], ['#a8c05a', -0.36, 0.12], ['#c9472c', -0.18, 0.0], ['#c9472c', -0.24, 0.14]].map(([c, x, z]) => ball(0.055, plain(c, 0.6), x, 0.995, z)), B(0.02, 0.004, 0.3, k.steel, -0.08, 0.957, 0.05), [0, 1, 2].map((i) => at(F.bowl([k.ceramic, k.white, k.steel][i], 0.12), 0.3 + i * 0.22, 0.92, -0.12 + (i % 2) * 0.2))),
  (k) => group(B(1.7, 0.9, 0.78, k.steel), [-0.42, 0.42].map((x) => [B(0.7, 0.42, 0.02, k.dark, x, 0.22, 0.392), bar([x - 0.3, 0.7, 0.43], [x + 0.3, 0.7, 0.43], 0.014, k.steel)]), B(1.66, 0.02, 0.66, k.black, 0, 0.9, 0.02), [-0.55, 0, 0.55].map((x, i) => [cyl(0.15, 0.17, i === 1 ? 0.22 : 0.07, i === 1 ? k.steel : k.black, x, 0.93, 0.05), bar([x, 0.96, 0.2], [x, 0.98, 0.48], 0.012, k.black)]), B(1.9, 0.4, 0.9, k.steel, 0, 2.05, 0), B(1.7, 0.02, 0.7, k.glow, 0, 2.04, 0)),
  (k) => group(steelTable(k), [-0.5, -0.1, 0.3].map((x) => [cyl(0.15, 0.1, 0.018, k.white, x, 0.92, 0.02), ball(0.045, plain('#b5532c', 0.6), x, 0.955, 0.02), ball(0.03, plain('#7f9a4a', 0.6), x + 0.05, 0.95, 0.05)]), cyl(0.14, 0.14, 0.14, k.white, 0.65, 0.92, -0.1)),
  (k) => group(steelTable(k, 1.7, 0.6), B(1.7, 0.03, 0.4, k.steel, 0, 1.42, 0), [-0.8, 0.8].map((x) => bar([x, 0.9, 0], [x, 1.42, 0], 0.018, k.steel)), [-0.45, 0, 0.45].map((x) => [F.lathe([[0.02, 0.1], [0.09, 0], [0.085, 0], [0.015, 0.09]], k.brass, x, 1.3, 0), ball(0.03, k.glow, x, 1.31, 0)]), cyl(0.03, 0.06, 0.05, k.brass, 0.7, 0.92, 0.1)),
];
// A number that always faces the camera
export function mark(n, s = 0.52) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#221d16'; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#e6c26a'; g.stroke(); g.fillStyle = '#ffe6ab'; g.font = `600 66px ${F.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 64, 68); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; const m = new SpriteMaterial({ map: t, depthTest: false, transparent: true, toneMapped: false }); m.userData.own = true; const o = new Sprite(m); o.scale.setScalar(s); o.renderOrder = 20; return o; }
export const show = (o, k) => { o.visible = k > 0.01; if (o.visible) o.scale.setScalar(Math.max(0.01, k)); };
// Puts a person somewhere, standing or walking
export const stand = (p, x, z, turn = 0, t = 0, go = 0) => { p.visible = true; p.position.set(x, p.userData.y ?? 0, z); p.rotation.y = turn; p.userData.walk(t, go); return p; };
export const sit = (p) => { p.userData.legs.forEach((l) => { l.rotation.x = -1.45; }); p.userData.arms.forEach((l) => { l.rotation.x = -0.85; }); p.userData.y = -0.36; p.position.y = -0.36; return p; };
