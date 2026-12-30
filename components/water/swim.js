// The planner (state { shape, on: [parts], at, night }): three shapes of pool, and what goes round it.
import { clamp, day, near, orbit, smooth } from '../garden/parts';
import poolYard from './yard';

const V = { all: { yaw: -0.36, pitch: 0.46, dist: 39.5, look: [1.0, 0.4, 0.9] }, pool: { yaw: -0.3, pitch: 0.5, dist: 22, look: [-0.2, 0, 2.2] }, spa: { yaw: -0.62, pitch: 0.36, dist: 13.5, look: [-4.2, 0.2, 2.4] }, deck: { yaw: -0.24, pitch: 0.5, dist: 18, look: [-2.4, 0.2, 0.3] }, shade: { yaw: -0.3, pitch: 0.26, dist: 14.5, look: [2.7, 1.0, -0.7] }, house: { yaw: -0.68, pitch: 0.28, dist: 15.5, look: [6.0, 1.0, 0.3] }, garden: { yaw: -0.26, pitch: 0.4, dist: 25, look: [1.6, 0.6, 1.6] } };
const PARTS = { spa: 1.6, shade: 2.8, house: 2.4, garden: 3.2 };
export default function swim(kit, state) {
  const w = day(kit, { reach: 9.6 }), y = poolYard(kit, { shape: state.shape }); w.scene.add(y.g); const cam = orbit(w.camera, { ...V[state.at], sway: 0.2, drift: 0.05 }), k = Object.fromEntries(Object.keys(PARTS).map((p) => [p, 0])); let s = state, n = 0;
  const put = () => { for (const p of Object.keys(PARTS)) y.run(p, k[p]); y.night(smooth(0, 1, n), w); };
  const api = { scene: w.scene, camera: w.camera, moving: true,
    set(q, instant) { s = q; y.shape(q.shape); Object.assign(cam.to, { ...V[q.at], look: [...V[q.at].look] }); if (instant) { Object.assign(cam.now, { ...V[q.at], look: [...V[q.at].look] }); for (const p of Object.keys(PARTS)) k[p] = q.on.includes(p) ? 1 : 0; n = q.night ? 1 : 0; put(); } },
    size(cw, ch, css) { const wide = css > 1050; cam.fit = wide ? 1.02 : clamp(1.6 / (cw / ch), 0.86, 1.3); if (wide) w.camera.setViewOffset(cw, ch, cw * -0.17, 0, cw, ch); else w.camera.clearViewOffset(); },
    update(t, dt, p, still) { cam(t, dt, p, still); y.tick(still ? 2.3 : t); if (still) return; for (const q of Object.keys(PARTS)) k[q] = clamp(k[q] + (s.on.includes(q) ? dt / PARTS[q] : -dt / 0.9)); n = near(n, s.night ? 1 : 0, dt, 1.7); put(); } };
  api.set(state, true); return api;
}
