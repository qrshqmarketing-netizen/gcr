// "See the yard before we build it": the same yard as a white drawing left of the line and finished after dark right of it. `state` is { split: 0 to 1, stone }.
import { EdgesGeometry, LineBasicMaterial, LineSegments, MeshStandardMaterial, PerspectiveCamera } from 'three';
import { Color, clamp, day, near, orbit, trail } from './parts';
import yard, { FIRE, PATIO } from './yard';

export default function draft(kit, state) {
  const A = day(kit), Z = day(kit), camera = new PerspectiveCamera(26, 1.8, 0.1, 80), cam = orbit(camera, { yaw: 0.42, pitch: 0.56, dist: 24, look: [0, 0.5, 0.3], sway: 0.16, drift: 0.04 });
  A.scene.background = new Color('#f4ecdc'); Z.scene.background = new Color('#18222f');
  /* The drawing: everything in white card with ink on its edges */
  const paper = yard(kit, { clay: true, small: true }); A.scene.add(paper.g); A.key.intensity = 2.5; A.sky.intensity = 1.25; A.scene.environmentIntensity = 0.45;
  const card = new MeshStandardMaterial({ color: '#f3ecdf', roughness: 0.95, vertexColors: true }), bare = new MeshStandardMaterial({ color: '#f3ecdf', roughness: 0.95 }), ink = new LineBasicMaterial({ color: '#77694f', transparent: true, opacity: 0.55 }), add = [];
  paper.g.updateMatrixWorld(true); paper.g.traverse((o) => { if (o.isPointLight) o.visible = false; if (o.isSprite) o.visible = false; if (!o.isMesh) return;
    if (o.items) { o.items.forEach((i) => o.tint(i, '#ffffff')); Object.assign(o.material, { map: null, normalMap: null, roughnessMap: null }); o.material.color.set('#f3ecdf'); o.material.needsUpdate = true; return; }
    if (o.isInstancedMesh) { o.instanceColor = null; o.material = new MeshStandardMaterial({ color: '#dcd8c4', roughness: 1, side: 2 }); return; }
    if (o.material.isMeshBasicMaterial) { o.material.map = null; o.material.color.set('#e4e8e4'); o.material.opacity = 1; o.material.needsUpdate = true; return; } if (o.material.isShaderMaterial) { o.visible = false; return; }
    o.material = o.geometry.attributes.color ? card : bare; const n = o.geometry.attributes.position.count; if (n < 60000) { const l = new LineSegments(new EdgesGeometry(o.geometry, 42), ink); l.userData.live = true; add.push([o, l]); } });
  add.forEach(([o, l]) => o.add(l));
  // Gold dimension lines, as on a plan
  const y = 0.05, tickAt = (x, z, v) => trail([[x - (v ? 0.12 : 0.0), y, z - (v ? 0 : 0.12)], [x + (v ? 0.12 : 0), y, z + (v ? 0 : 0.12)]], 0.014, '#b98317', { n: 4 }), [a, , c, d] = PATIO, ring = Array.from({ length: 49 }, (_, i) => [FIRE[0] + Math.cos((i / 48) * 6.283) * (FIRE[2] + 0.22), y, FIRE[1] + Math.sin((i / 48) * 6.283) * (FIRE[2] + 0.22)]);
  A.scene.add(trail([[a, y, d + 0.26], [0.3, y, d + 0.26]], 0.014, '#b98317', { n: 4 }), tickAt(a, d + 0.26), trail(ring, 0.014, '#b98317', { n: 96 }), trail([[c + 0.3, y, PATIO[1]], [c + 0.3, y, d]], 0.014, '#b98317', { n: 4 }), tickAt(c + 0.3, PATIO[1], true), tickAt(c + 0.3, d, true));
  const real = yard(kit, { stone: state.stone }); Z.scene.add(real.g); real.night(1, Z); Z.key.intensity = 1.25;
  let stone = state.stone, wash = 9;
  return { scene: A.scene, worlds: [A.scene, Z.scene], split: state.split, goal: state.split, camera, moving: true,
    set(s, instant) { this.goal = s.split; if (instant) this.split = s.split; if (s.stone !== stone || instant) { stone = s.stone; wash = 0; if (instant) { real.dye(stone, 1); wash = 9; } } },
    size(cw, ch) { cam.fit = clamp(1.75 / (cw / ch), 0.95, 1.36); },
    update(t, dt, p, still) { cam(t, dt, p, still); real.tick(still ? 2.3 : t); if (wash < 1.6) { wash += dt; real.dye(stone, 1 - Math.exp(-dt * 4)); } this.split = still ? this.goal : near(this.split, this.goal, dt, 12); },
    pins(w, h, el) { el.style.setProperty('--lx-x', `${this.split * 100}%`); } };
}
