// "Look at the water before we dig": the same yard by day left of the line and with the lights on right of it. `state` is { split: 0 to 1, tile }.
import { PerspectiveCamera } from 'three';
import { Color, clamp, day, near, orbit } from '../garden/parts';
import poolYard from './yard';

export default function glow(kit, state) {
  const A = day(kit, { reach: 9.4 }), Z = day(kit, { reach: 9.4 }), camera = new PerspectiveCamera(26, 1.8, 0.1, 90), cam = orbit(camera, { yaw: -0.3, pitch: 0.36, dist: 26.5, look: [0.7, 0.35, 1.0], sway: 0.16, drift: 0.04 }), a = poolYard(kit, { tile: state.tile, small: true }), z = poolYard(kit, { tile: state.tile, small: true });
  A.scene.background = new Color('#f1e8d6'); Z.scene.background = new Color('#18222f'); A.scene.add(a.g); Z.scene.add(z.g); z.night(1, Z); let tile = state.tile, wash = 9;
  return { scene: A.scene, worlds: [A.scene, Z.scene], split: state.split, goal: state.split, camera, moving: true,
    set(s, instant) { this.goal = s.split; if (instant) this.split = s.split; if (s.tile !== tile || instant) { tile = s.tile; wash = 0; if (instant) { a.tile(tile); z.tile(tile); wash = 9; } } },
    size(cw, ch) { cam.fit = clamp(1.75 / (cw / ch), 0.95, 1.4); },
    update(t, dt, p, still) { cam(t, dt, p, still); const q = still ? 2.3 : t; a.tick(q); z.tick(q); if (wash < 2) { wash += dt; const k = 1 - Math.exp(-dt * 3); a.tile(tile, k); z.tile(tile, k); } this.split = still ? this.goal : near(this.split, this.goal, dt, 12); },
    pins(w, h, el) { el.style.setProperty('--lx-x', `${this.split * 100}%`); } };
}
