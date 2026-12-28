// Follow the pavers from the street in: an architect's model of a home on its lot at dusk. The picked place lights up along its edges, a wave runs
// through its stones from the street side, and the view goes round the house to it. `state` is 0 driveway, 1 walkway, 2 patio.
import { Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, SphereGeometry, Vector3 } from 'three';
import { BRASS, BRONZE, Surface, TONES, block, clamp, foliage, glow, grass, lamp, near, orbit, plain, prism, rect, seeded, smooth, surfaceMaterial, windowPane, world } from './kit';
import { strip, walnut } from './yard';

export default function lot(kit, state) {
  const w = world({ fov: 26, sun: [-4.6, 4.4, 4.2], reach: 4.2, power: 2.5, small: kit.small }); w.scene.environmentIntensity = 0.55;
  const VIEW = [{ yaw: 0.62, pitch: 0.5, dist: 10.7, look: [0.2, 0, 0.1] }, { yaw: -0.42, pitch: 0.46, dist: 10.4, look: [-0.1, 0, 0.2] }, { yaw: -2.65, pitch: 0.56, dist: 10.5, look: [0, 0, -0.1] }];
  const cam = orbit(w.camera, { ...VIEW[state], sway: 0.16, drift: 0.06 });
  const root = new Group(); w.scene.add(root); const rnd = seeded(8);
  const X = 2.7, Z0 = -2.35, Z1 = 2.05; // the lot; the street runs along z = 2.05 to 2.6
  const solid = (poly, h, y, m, o = {}) => { const e = new Mesh(prism(poly, { h, bevel: 0.012, scale: m.userData.scale ?? 1, shade: 0.5, ...o }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; root.add(e); return e; };
  const base = walnut(kit, '#4a3322'); solid(rect(-X - 0.14, Z0 - 0.14, X * 2 + 0.28, Z1 + 0.55 - Z0 + 0.28), 0.2, -0.1, base, { bevel: 0.02, shade: 0.8 });
  const rim = BRASS(); for (const [bw, bd, x, z] of [[X * 2 + 0.3, 0.016, 0, Z0 - 0.145], [X * 2 + 0.3, 0.016, 0, Z1 + 0.695], [0.016, Z1 - Z0 + 0.84, -X - 0.145, (Z0 + Z1 + 0.55) / 2], [0.016, Z1 - Z0 + 0.84, X + 0.145, (Z0 + Z1 + 0.55) / 2]]) root.add(block(bw, 0.03, bd, rim, x, -0.14, z));
  solid(rect(-X, Z0, X * 2, Z1 - Z0), 0.1, -0.02, surfaceMaterial(kit, 'soil', '#2d3018', { scale: 0.9 }));
  solid(rect(-X, Z1 + 0.07, X * 2, 0.48), 0.08, -0.035, surfaceMaterial(kit, 'rock', '#3b3d40', { scale: 1.4, bump: 0.8 })); solid(rect(-X, Z1, X * 2, 0.07), 0.1, 0, surfaceMaterial(kit, 'concrete', '#a9a49a', { scale: 0.8 }));
  const dash = plain('#d8d2c2', 0.8); for (let x = -2.5; x < 2.6; x += 0.46) root.add(block(0.24, 0.004, 0.022, dash, x, -0.036, Z1 + 0.32));

  // Three pavings, each with its own stone
  const mat = surfaceMaterial(kit, 'stone', '#fff', { scale: 1.6, bump: 0.8 }); const bend = (z) => -0.98 + 0.34 * smooth(1.0, 2.0, z) * -1;
  const spec = [
    { s: strip({ cx: () => 1.42, half: 0.78, z0: 0.92, z1: Z1, border: 0.07 }), kind: 'herringbone', tone: 'sand', u: 0.07, pin: [1.42, 0.1, 1.5] },
    { s: strip({ cx: bend, half: 0.25, z0: 1.02, z1: Z1, border: 0.05 }), kind: 'running', tone: 'sand', u: 0.06, pin: [-1.02, 0.1, 1.5] },
    { s: strip({ cx: () => -0.35, half: 1.6, z0: Z0 + 0.22, z1: -1.02, border: 0.07, back: true }), kind: 'basket', tone: 'sand', u: 0.075, pin: [-0.35, 0.1, -1.6] },
  ];
  const lit = new Color('#f0c869'); const paves = spec.map((p, n) => {
    const r = seeded(20 + n); const list = p.s.lay(p.kind, p.u).map((poly) => ({ poly, tone: Math.floor(r() * 4) }));
    const f = new Surface([...list.map((q) => ({ ...q, color: TONES[p.tone][q.tone], min: 0.0009 })), ...p.s.kerb(p.u * 1.4).map((poly) => ({ poly, color: '#6b5540', edge: true, min: 0.0003 }))], mat, { h: 0.05, bevel: 0.0045, gap: 0.006, seed: n + 2 });
    f.items.forEach((i) => { i.base = i.now.clone(); i.d = n === 2 ? (i.hz - Z0) * 0.7 + Math.abs(i.hx + 0.35) * 0.3 : (Z1 - i.hz) * 0.8 + i.k * 0.05; });
    root.add(f, p.s.bed(kit, '#8d7650', -0.011));
    // The light along both edges
    const m = new MeshBasicMaterial({ color: lit.clone(), transparent: true, opacity: 0 }); const g = new Group();
    for (const side of [-1, 1]) for (let i = 0; i < 26; i += 1) { const a = p.s.z0 + ((p.s.z1 - p.s.z0) * i) / 26, b = p.s.z0 + ((p.s.z1 - p.s.z0) * (i + 1)) / 26; const A = p.s.edge(a, side, p.s.half + 0.022), B = p.s.edge(b, side, p.s.half + 0.022); const l = Math.hypot(B[0] - A[0], B[1] - A[1]); const e = block(0.016, 0.014, l + 0.002, m, (A[0] + B[0]) / 2, 0, (A[1] + B[1]) / 2, { bevel: 0.002 }); e.castShadow = false; e.rotation.y = Math.atan2(B[0] - A[0], B[1] - A[1]); g.add(e); }
    if (n === 2) { const e = block(3.28, 0.014, 0.016, m, -0.35, 0, p.s.z0 - 0.022, { bevel: 0.002 }); e.castShadow = false; g.add(e); }
    root.add(g); const zs = n === 2 ? [[-1.3, -1.55], [0.6, -1.55]] : [[p.s.cx(1.3), 1.3], [p.s.cx(1.8), 1.8]]; const ls = zs.map(([x, z]) => { const l = lamp(x, 0.34, z, 0, 1.7, '#ffbd68'); root.add(l); return l; });
    return { f, m, ls, on: n === state ? 1 : 0, t: 9 };
  });
  const free = (x, z, pad) => !spec.some((p) => p.s.inside(x, z, pad)) && !(x > -2.05 && x < 2.35 && z > -1.05 && z < 0.98);
  const lawn = grass(kit, 15000, (r) => { const x = (r() - 0.5) * 2 * (X - 0.03), z = Z0 + 0.03 + r() * (Z1 - Z0 - 0.05); return free(x, z, 0.035) ? [x, -0.025, z] : null; }, { tall: 0.034, tint: ['#5d6b35', '#75803f', '#4a5829', '#838749'], seed: 4 }); lawn.geometry.scale(0.62, 1, 0.62); root.add(lawn);

  /* The house: a long low front room, a taller middle, a garage; flat roofs with deep timber eaves */
  const st = surfaceMaterial(kit, 'stucco', '#d6ccba', { scale: 1.4, bump: 0.4 }); const dark = BRONZE(); const wood = walnut(kit, '#7a5638', { roughness: 0.8 }); wood.userData.scale = 1.6; const stone = surfaceMaterial(kit, 'rock', '#6f665b', { scale: 1.6 });
  const roof = (x, z, rw, rd, y) => { root.add(block(rw, 0.022, rd, wood, x, y, z), block(rw + 0.02, 0.06, rd + 0.02, dark, x, y + 0.022, z), block(rw - 0.08, 0.012, rd - 0.08, surfaceMaterial(kit, 'rock', '#77716a', { scale: 2.2 }), x, y + 0.08, z)); };
  const box = (x0, x1, z0, z1, h, m = st) => root.add(block(x1 - x0, h, z1 - z0, m, (x0 + x1) / 2, 0, (z0 + z1) / 2));
  box(-2, 0.5, -1.0, 0.72, 0.86); box(0.5, 2.3, -0.8, 0.86, 0.8); box(-0.55, 0.5, -0.9, 0.86, 1.16, stone);
  roof(-1.0, -0.12, 2.55, 2.12, 0.86); roof(1.42, 0.05, 1.98, 1.98, 0.8); roof(-0.02, 0, 1.32, 2.0, 1.16);
  const pane = (x, y, z, pw, ph, turn, cols, seed) => { const g = new Group(); const p = windowPane(pw, ph, { seed, warm: 1.15 }); p.position.set(0, ph / 2, 0.006); g.add(p); for (let i = 0; i <= cols; i += 1) g.add(block(0.016, ph, 0.022, dark, -pw / 2 + (pw * i) / cols, 0, 0.012)); for (const q of [0, ph]) g.add(block(pw + 0.016, 0.016, 0.022, dark, 0, q - 0.008, 0.012)); g.position.set(x, y, z); g.rotation.y = turn; root.add(g); };
  pane(-1.52, 0.08, 0.721, 0.6, 0.62, 0, 2, 3); pane(-0.02, 0.2, 0.861, 0.7, 0.72, 0, 2, 5); pane(-2.001, 0.24, -0.1, 0.9, 0.42, -Math.PI / 2, 3, 6); pane(-0.92, 0.04, -1.001, 1.9, 0.68, Math.PI, 4, 8); pane(1.35, 0.26, -0.801, 0.9, 0.36, Math.PI, 2, 9);
  // Garage and front doors, lights beside them
  for (let i = 0; i < 6; i += 1) root.add(block(1.36, 0.098, 0.03, wood, 1.42, i * 0.102, 0.868, { off: [i * 0.3, i * 0.2] })); root.add(block(0.03, 0.63, 0.05, dark, 0.73, 0, 0.87), block(0.03, 0.63, 0.05, dark, 2.11, 0, 0.87), block(1.42, 0.03, 0.05, dark, 1.42, 0.61, 0.87));
  root.add(block(0.27, 0.62, 0.03, wood, -0.94, 0.02, 0.73), block(0.34, 0.65, 0.02, dark, -0.94, 0.01, 0.722), block(0.008, 0.3, 0.012, BRASS(), -0.85, 0.18, 0.755), block(0.62, 0.03, 0.28, surfaceMaterial(kit, 'concrete', '#b9b3a7', { scale: 1.2 }), -0.96, -0.01, 0.88));
  for (const [x, z] of [[0.62, 0.9], [2.21, 0.9], [-0.7, 0.76]]) { const b = new Mesh(new CylinderGeometry(0.014, 0.014, 0.08, 12), new MeshBasicMaterial({ color: new Color('#ffcf8f').multiplyScalar(2.6) })); b.position.set(x, 0.5, z); root.add(b, glow(0.42, x, 0.47, z + 0.04, '#ffb05a', 0.42)); }
  root.add(lamp(1.42, 0.55, 1.25, 0.7, 1.8), lamp(-0.94, 0.5, 1.05, 0.5, 1.3), lamp(-0.9, 0.5, -1.3, 0.8, 1.9));
  // Patio furniture and a little fire
  const cloth = plain('#d9cdb8', 0.95); const sofa = (x, z, r) => { const g = new Group(); g.add(block(0.52, 0.07, 0.2, wood, 0, 0, 0), block(0.5, 0.05, 0.19, cloth, 0, 0.07, 0, { bevel: 0.012 }), block(0.5, 0.12, 0.05, cloth, 0, 0.09, -0.08, { bevel: 0.012 })); g.position.set(x, 0, z); g.rotation.y = r; root.add(g); };
  sofa(-1.1, -1.66, Math.PI / 2); sofa(-0.72, -1.98, 0); sofa(-0.34, -1.66, -Math.PI / 2); root.add(block(0.24, 0.09, 0.24, surfaceMaterial(kit, 'concrete', '#6d6962'), -0.72, 0, -1.64)); const ember = new Mesh(new SphereGeometry(0.035, 12, 8), new MeshBasicMaterial({ color: new Color('#ff8a3a').multiplyScalar(3) })); ember.scale.y = 1.5; ember.position.set(-0.72, 0.12, -1.64); root.add(ember, glow(0.5, -0.72, 0.15, -1.64, '#ff8a3a', 0.5));
  root.add(block(0.62, 0.02, 0.3, wood, 0.62, 0.17, -1.6), block(0.03, 0.17, 0.03, dark, 0.38, 0, -1.6), block(0.03, 0.17, 0.03, dark, 0.86, 0, -1.6)); for (const x of [0.42, 0.62, 0.82]) for (const z of [-1.84, -1.36]) root.add(block(0.11, 0.1, 0.11, cloth, x, 0, z), block(0.11, 0.1, 0.02, cloth, x, 0.1, z + (z < -1.6 ? -0.045 : 0.045)));
  // Trees and hedges
  const clumps = []; const trunk = plain('#4b3a2b', 0.95); const tree = (x, z, h, r) => { const t = new Mesh(new CylinderGeometry(0.022, 0.04, h, 8), trunk); t.position.set(x, h / 2, z); t.castShadow = true; root.add(t); for (let i = 0; i < 6; i += 1) { const a = i * 1.05 + x, d = i ? r * 0.55 : 0; clumps.push({ x: x + Math.cos(a) * d, y: h + (i % 3) * r * 0.32, z: z + Math.sin(a) * d, r: r * (0.62 + rnd() * 0.22), color: ['#66743f', '#58673a', '#77824a'][i % 3] }); } };
  tree(-2.32, 1.35, 0.85, 0.42); tree(2.45, -1.5, 0.95, 0.44); tree(-2.35, -1.75, 0.8, 0.4); tree(0.18, 1.62, 0.5, 0.24);
  for (let x = -1.95; x < -1.25; x += 0.17) clumps.push({ x, y: 0.07, z: 0.86, r: 0.09, color: '#5d6f3d' }); for (let z = -0.9; z < 0.7; z += 0.2) clumps.push({ x: -2.16, y: 0.07, z, r: 0.1, color: '#5d6f3d' }); for (let x = -0.45; x < 0.5; x += 0.17) clumps.push({ x, y: 0.06, z: 0.98, r: 0.085, color: '#5d6f3d' }); for (let x = 1.45; x < 2.5; x += 0.2) clumps.push({ x, y: 0.09, z: -1.02, r: 0.11, color: '#5d6f3d' }); for (let z = -2.1; z < 1.9; z += 0.21) clumps.push({ x: 2.58, y: 0.1, z, r: 0.12, color: '#4f6036' });
  root.add(foliage(clumps, { density: kit.small ? 900 : 1700, leaf: 0.034, wide: 0.42, seed: 6 }));

  let on = state, clock = 9; const v = new Vector3(); const dim = new Color();
  const api = {
    scene: w.scene, camera: w.camera, moving: true, anchors: spec.map((p) => p.pin),
    set(s, instant) { if (s === on && !instant) return; on = s; clock = instant ? 9 : 0; const go = VIEW[s]; Object.assign(cam.to, go, { look: [...go.look] }); if (instant) Object.assign(cam.now, go, { look: [...go.look] }); },
    size(cw, ch) { cam.fit = clamp(1.56 / (cw / ch), 1, 1.7); },
    // Moves the numbered buttons over their pavings; one behind the house fades
    pins(cw, ch, el) { el.querySelectorAll('[data-pin]').forEach((b, i) => { const q = spec[i].pin; v.set(q[0], q[1], q[2]).project(w.camera); b.style.translate = `calc(${(v.x * 0.5 + 0.5) * el.clientWidth}px - 50%) calc(${(-v.y * 0.5 + 0.5) * el.clientHeight}px - 50%)`; const front = Math.cos(cam.now.yaw) > 0; b.style.opacity = (i === 2) === !front || i === on ? 1 : 0.45; }); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); clock += dt; lawn.userData.wind.value = t;
      let busy = still;
      paves.forEach((q, n) => {
        const was = q.on; q.on = still ? +(n === on) : near(q.on, n === on ? 1 : 0, dt, 2.6); if (Math.abs(q.on - was) > 0.0004) busy = true;
        q.m.opacity = 0.12 + q.on * 0.88 * (still ? 1 : 0.86 + 0.14 * Math.sin(t * 2)); q.m.color.copy(lit).multiplyScalar(0.55 + q.on * 1.5); q.ls.forEach((l) => { l.intensity = q.on * 0.85; });
        // Every few seconds the wave runs again through the lit one
        const T = (clock % 5.5) * 1.15; const active = n === on && !still; if (active && T < 4) busy = true;
        if (active || busy) { for (const i of q.f.items) { const a = active ? T - i.d - 0.25 : -1; const k = a > 0 && a < 0.7 ? Math.sin((a / 0.7) * Math.PI) : 0; i.y = k * 0.055; q.f.tintToward(i, dim.copy(i.base).multiplyScalar(0.72 + q.on * 0.34).lerp(lit, k * 0.45), 1); } q.f.flush(); }
      });
      api.moving = busy;
    },
  };
  return api;
}
