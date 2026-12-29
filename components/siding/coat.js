// "The coat your house wears every day": a home puts its siding on, board by board from the ground up, then tries two more colors. Every pose follows from the clock.
import { Color } from 'three';
import { clamp, orbit, outBack, smooth, world } from '../pavers/kit';
import { evening } from '../remodel/parts';
import { COAT, hang, home } from './skin';

const LOOP = 19, STILL = 7;
export default function coat(kit) {
  const w = world({ fov: 28, sun: [-5.4, 5.6, 6.4], reach: 7, power: 3, small: kit.small, color: '#ffdcb0' }); w.scene.environmentIntensity = 0.6; w.scene.add(evening(90, 17, 0, 4, -13)); const h = home(kit, { colors: COAT.sage }), u = h.userData; w.scene.add(h);
  const sets = [COAT.sage, COAT.slate, COAT.clay].map((s) => s.map((c) => new Color(c))); const cam = orbit(w.camera, { yaw: 0.56, pitch: 0.2, dist: 15.6, look: [0.1, 1.7, 0], sway: 0.3, drift: 0.12 }); const rows = Math.max(...u.boards.map((b) => b.userData.rows)); const col = new Color();
  let last = -1; const busy = (c) => c < 6.4 || (c > 7.9 && c < 10.4) || (c > 12.5 && c < 15) || c > 17.3; // between these nothing moves but the view
  const api = { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.22 / (cw / ch), 0.92, 1.35); },
    update(t, dt, p, still) { cam(t, dt, p, still); const c = still ? STILL : t % LOOP, off = smooth(17.4, 18.9, c), go = still || last < 0 || busy(c) || busy(last); last = c; api.moving = go; if (!go) return;
      u.boards.forEach((b, f) => { b.items.forEach((i) => { const a = 0.5 + (i.row / rows) * 4.2 + (i.hx + 4) * 0.045 + f * 0.05, k = clamp((c - a) / 0.75), e = off > 0 ? clamp(off * 2.2 - (i.row / rows) * 1.1 - i.k * 0.1) : 0, q = 1 - outBack(k); hang(i, { out: q * 1.5 + e * e * 1.6, dy: q * -0.35 - e * 0.5, tip: q * 0.9 - e * 0.7, s: k <= 0 || e >= 1 ? 0 : Math.min(1, k * 3) * (1 - smooth(0.7, 1, e)) }); const n = i.id % 4, wv = (i.hx + i.wy * 1.4) * 0.16; const a1 = smooth(0, 0.5, c - 8.0 - wv), a2 = smooth(0, 0.5, c - 12.6 - wv); col.copy(sets[0][n]).lerp(sets[1][n], a1).lerp(sets[2][n], a2); i.now.copy(col); b.dye(i); }); b.flush(); }); } };
  return api;
}
