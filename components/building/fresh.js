// "A fresh coat for a working building": an apartment building goes from faded to fresh behind a lift, while people come and go. Every pose follows from the clock.
import { clamp, orbit, smooth, world } from '../pavers/kit';
import { building, OLD, crowd, hedge, lift, painted, street, sky } from './parts';

const LOOP = 26, STILL = 11;
export default function fresh(kit) {
  const w = world({ fov: 28, sun: [-9, 9, 12], reach: 10.5, power: 2.7, small: kit.small, color: '#ffd9ab' }); w.scene.environmentIntensity = 0.55; const add = (...m) => w.scene.add(...m); sky(w.scene); add(street(kit, { w: 90, walk: 4.6 })); const b = building(kit, 'apartments', { from: OLD, to: '#a9b0b1' }), L = lift(), X = b.X; b.g.add(hedge(kit, [[-5, 0.75], [-4.1, 0.8], [-1.9, 0.75], [1.9, 0.8], [2.9, 0.75]])); add(b.g, L); const c = crowd([{ coat: '#8a3f2c', bag: '#d9b45c' }, { coat: '#44617a' }, { coat: '#6a7350' }]); add(c); const way = [[8.5, 4.3], [2, 3.8], [0, 2.4], [0, 0.1]];
  const cam = orbit(w.camera, { yaw: 0.42, pitch: 0.14, dist: 24.5, look: [0, 3.9, 0], sway: 0.24, drift: 0.09 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.22 / (cw / ch), 0.92, 1.35); },
    update(t, dt, p, still) { cam(t, dt, p, still); const q = still ? STILL : t % LOOP; const n = 5, k = clamp((q - 1) / 17) * n, i = Math.min(n - 1, Math.floor(k)), f = k >= n ? 1 : k - i, step = b.W / n, x0 = -X + i * step, y = b.H - 2.0 - smooth(0.12, 0.96, f) * (b.H - 2.9), hop = smooth(0, 0.12, f); const lx = x0 + step / 2 - (1 - hop) * (i ? step : 0); L.userData.reach(lx, k >= n ? 0.9 : y, 1.75, lx + 1.7, 3.6); L.userData.roll(k >= n ? 0 : q); L.visible = q < 23; const back = smooth(23.5, 25.8, q); if (k >= n) painted(b.wall, X + 1 - back * (b.W + 2)); else painted(b.wall, x0 - 0.0001 - (i ? 0 : 1), x0 + step, y + 1.75); b.wall.userData.paint.grime.value = 1; c.userData.run(way, still ? 4 : t); } };
}
