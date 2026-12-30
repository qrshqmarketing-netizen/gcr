// The planner (state { on: [parts], at: the part in view or 'all', night }): each part goes up in the yard when it is picked, and the view goes to it.
import { clamp, day, near, orbit, smooth } from './parts';
import yard from './yard';

export const VIEW = {
  all: { yaw: 0.5, pitch: 0.5, dist: 29, look: [0.5, 0.75, 0.3] }, patio: { yaw: 0.36, pitch: 0.62, dist: 17, look: [0.8, 0.2, -0.3] }, pergola: { yaw: 0.42, pitch: 0.3, dist: 14, look: [-1.5, 1.2, -0.3] }, kitchen: { yaw: 0.34, pitch: 0.28, dist: 10.5, look: [2.4, 0.8, -1.6] },
  fire: { yaw: 0.5, pitch: 0.4, dist: 11.5, look: [1.9, 0.4, 2.9] }, path: { yaw: 0.12, pitch: 0.6, dist: 18.5, look: [0.9, 0, 1.9] }, planting: { yaw: 0.2, pitch: 0.32, dist: 16.5, look: [-4.1, 1.2, 0.9] },
};
const PARTS = ['patio', 'pergola', 'kitchen', 'fire', 'path', 'planting'], TIME = { patio: 2.6, pergola: 3.2, kitchen: 2.6, fire: 3, path: 2.4, planting: 3.4 };
export default function build(kit, state) {
  const w = day(kit), y = yard(kit); w.scene.add(y.g); const cam = orbit(w.camera, { ...VIEW[state.at], sway: 0.2, drift: 0.05 }), k = Object.fromEntries(PARTS.map((p) => [p, 0])); let s = state, n = state.night ? 1 : 0;
  const put = () => { for (const p of PARTS) y.run(p, k[p]); y.run('walls', smooth(0, 0.3, k.planting)); y.night(smooth(0, 1, n), w); };
  const api = {
    scene: w.scene, camera: w.camera, moving: true,
    set(q, instant) { s = q; const v = VIEW[q.at]; Object.assign(cam.to, { ...v, look: [...v.look] }); if (instant) { Object.assign(cam.now, { ...v, look: [...v.look] }); PARTS.forEach((p) => { k[p] = q.on.includes(p) ? 1 : 0; }); n = q.night ? 1 : 0; put(); } },
    size(cw, ch, css) { const wide = css > 1050; cam.fit = wide ? 1.02 : clamp(1.6 / (cw / ch), 0.86, 1.3); if (wide) w.camera.setViewOffset(cw, ch, cw * -0.17, 0, cw, ch); else w.camera.clearViewOffset(); },
    update(t, dt, p, still) { cam(t, dt, p, still); y.tick(still ? 2.3 : t); if (still) return; for (const q of PARTS) k[q] = clamp(k[q] + (s.on.includes(q) ? dt / TIME[q] : -dt / 0.9)); n = near(n, s.night ? 1 : 0, dt, 1.7); put(); },
  };
  api.set(state, true); return api;
}
