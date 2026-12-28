// Pavers or concrete: two plots cut out of the same ground, acting out each line of the table. 0 the look, 1 the ground shifts, 2 reaching a pipe,
// 3 looking after it. Every act plays and starts over; with reduced motion it stands at its telling moment.
import { Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { Surface, TONES, block, clamp, cut, cutRect, glow, lamp, orbit, outBack, pattern, placeRock, prism, rect, rocks, seeded, smooth, surfaceMaterial, world, foliage, mix } from './kit';
import { broom } from './layers';

const W = 1.32, D = 1.12, GAP = 1.56; // half sizes of a plot; how far each stands from the middle
const TR = [0.12, 0.66]; // the trench, front to back
const HUMP = (x, z) => Math.exp(-(((x - 0.12) / 0.62) ** 2) - (((z - 0.12) / 0.52) ** 2));

export default function versus(kit, state) {
  const w = world({ fov: 25, sun: [-3.8, 5, 4.6], reach: 3.7, power: 3, small: kit.small });
  const cam = orbit(w.camera, { yaw: 0.0, pitch: 0.54, dist: 9.3, look: [0, -0.16, 0], sway: 0.16, drift: 0.05 });
  const rnd = seeded(23);
  const L = new Group(), R = new Group(); L.position.x = -GAP; R.position.x = GAP; w.scene.add(L, R);
  const soil = surfaceMaterial(kit, 'soil', '#54443a', { scale: 0.6, bump: 1.4 });
  const solid = (g, poly, h, y, m, o = {}) => { const e = new Mesh(prism(poly, { h, bevel: 0.01, scale: m.userData.scale, shade: 0.55, ...o }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; g.add(e); return e; };
  const TOP = -0.13, BASE = -0.4; const rockCore = surfaceMaterial(kit, 'soil', '#4e4a43', { scale: 0.9 });
  const fills = [], beds = [];
  for (const g of [L, R]) {
    solid(g, rect(-W, -D, W * 2, D * 2), 0.52, BASE - 0.16, soil, { shade: 0.3 });
    solid(g, rect(-W, -D, W * 2, D + TR[0]), 0.18, BASE + 0.02, soil); solid(g, rect(-W, TR[1], W * 2, D - TR[1]), 0.18, BASE + 0.02, soil);
    const list = [], mid = [];
    for (let i = 0; i < 640; i += 1) {
      const y = BASE + 0.03 + rnd() * (TOP - BASE - 0.06), r = 0.026 + rnd() * 0.03; const side = rnd();
      const p = side < 0.55 ? [(rnd() - 0.5) * 2 * (W - 0.03), y, D - 0.025, r] : side < 0.9 ? [(rnd() > 0.5 ? 1 : -1) * (W - 0.025), y, (rnd() - 0.5) * 2 * (D - 0.03), r] : [(rnd() - 0.5) * 2 * W * 0.96, TOP - 0.04, (rnd() - 0.5) * 2 * D * 0.96, r];
      (p[2] > TR[0] && p[2] < TR[1] ? mid : list).push(p);
    }
    for (const z of TR) for (let i = 0; i < 110; i += 1) list.push([(rnd() - 0.5) * 2 * (W - 0.03), BASE + 0.03 + rnd() * (TOP - BASE - 0.05), z + (z === TR[0] ? -0.012 : 0.012), 0.024 + rnd() * 0.026]);
    g.add(rocks(kit, list, { seed: 3 }));
    solid(g, rect(-W + 0.04, -D + 0.04, W * 2 - 0.08, D + TR[0] - 0.07), TOP - BASE - 0.05, TOP - 0.04, rockCore); solid(g, rect(-W + 0.04, TR[1] + 0.03, W * 2 - 0.08, D - TR[1] - 0.07), TOP - BASE - 0.05, TOP - 0.04, rockCore);
    const f = new Group(); f.add(rocks(kit, mid, { seed: 5 })); solid(f, rect(-W + 0.04, TR[0] - 0.02, W * 2 - 0.08, TR[1] - TR[0] + 0.04), TOP - BASE - 0.03, TOP - 0.02, rockCore); g.add(f); fills.push(f);
    beds.push(solid(g, rect(-W + 0.01, -D + 0.01, W * 2 - 0.02, D * 2 - 0.02), 0.035, TOP + 0.004, surfaceMaterial(kit, 'sand', '#b99a63', { scale: 0.8 }), { bevel: 0.004, shade: 0.8 }));
    // A bed with the trench open
    const open = new Group(); const sm = surfaceMaterial(kit, 'sand', '#b99a63', { scale: 0.8 });
    for (const [z, d] of [[-D + 0.01, D + TR[0] - 0.03], [TR[1] + 0.02, D - TR[1] - 0.03]]) { const e = new Mesh(prism(rect(-W + 0.01, z, W * 2 - 0.02, d), { h: 0.035, bevel: 0.004, scale: 0.8, shade: 0.8 }), sm); e.position.y = TOP + 0.004; e.receiveShadow = true; open.add(e); }
    g.add(open); beds.push(open);
  }
  // A copper pipe through both, that glows when it has been reached
  const copper = new MeshStandardMaterial({ color: '#c77b4a', roughness: 0.28, metalness: 1, emissive: '#ff9a4a', emissiveIntensity: 0 });
  const pipes = [L, R].map((g) => { const p = new Group(); const t = new Mesh(new CylinderGeometry(0.048, 0.048, W * 2 + 0.16, 28), copper); t.rotation.z = Math.PI / 2; t.castShadow = true; p.add(t); for (const x of [-0.5, 0.55]) { const c = new Mesh(new CylinderGeometry(0.06, 0.06, 0.12, 28), copper); c.rotation.z = Math.PI / 2; c.position.x = x; p.add(c); } p.position.set(0, -0.3, (TR[0] + TR[1]) / 2); const l = lamp(0, 0.1, 0, 0, 1.6, '#ffa14f'); p.add(l); p.userData.l = l; g.add(p); return p; });

  // Left: the paving, in the three patterns it can wear
  const mat = surfaceMaterial(kit, 'stone', '#fff', { scale: 0.9 }); const kinds = ['herringbone', 'basket', 'running'], palette = ['sand', 'terracotta', 'charcoal'];
  const paves = kinds.map((k, n) => { const r = seeded(9 + n); const s = new Surface(pattern(k, -W, -D, W, D, k === 'basket' ? 0.187 : 0.19).map((p) => cutRect(p, -W, -D, W, D)).filter((p) => p.length > 2).map((poly) => { const tone = Math.floor(r() * 4); return { poly, tone, color: TONES[palette[n]][tone] }; }), mat, { h: -TOP - 0.004, bevel: 0.011, gap: 0.015, seed: 4 + n, shade: 0.7 }); s.visible = n === 0; L.add(s); return s; });
  const joints = solid(L, rect(-W + 0.01, -D + 0.01, W * 2 - 0.02, D * 2 - 0.02), 0.09, -0.02, surfaceMaterial(kit, 'sand', '#c2a36c', { scale: 0.8 }), { bevel: 0.002, shade: 0.9 });
  const trenchStone = (i) => i.hz > TR[0] - 0.12 && i.hz < TR[1] + 0.12;

  // Right: one slab; the same slab broken by the ground; the same slab cut for the pipe
  const conc = surfaceMaterial(kit, 'concrete', '#a9a59d', { scale: 0.42, bump: 0.9 }); const fresh = surfaceMaterial(kit, 'concrete', '#d3cfc5', { scale: 0.6, bump: 0.9 });
  const o = { h: -TOP - 0.004, gap: 0, seed: 1, shade: 0.7 }; const full = rect(-W, -D, W * 2, D * 2);
  const whole = new Surface([{ poly: full }], conc, { ...o, bevel: 0.014 });
  const seeds = [[-0.95, -0.7], [-0.2, -0.75], [0.75, -0.7], [-0.75, 0.05], [-0.05, 0.02], [0.45, 0.2], [1.0, 0.1], [-0.6, 0.75], [0.15, 0.7], [0.95, 0.8]];
  const jagged = seeds.map((a, i) => seeds.reduce((p, b, j) => (i === j || p.length < 3 ? p : cut(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [b[0] - a[0], b[1] - a[1]])), full));
  const broken = new Surface(jagged.map((poly) => ({ poly })), conc, { ...o, bevel: 0.004 });
  const third = (W * 2) / 3; const saw = new Surface([{ poly: rect(-W, -D, W * 2, D + TR[0]) }, { poly: rect(-W, TR[1], W * 2, D - TR[1]) }, ...[0, 1, 2].map((k) => ({ poly: rect(-W + k * third, TR[0], third, TR[1] - TR[0]), out: k + 1 }))], conc, { ...o, bevel: 0.004, gap: 0.008 });
  const patch = new Surface([{ poly: rect(-W, TR[0], W * 2, TR[1] - TR[0]) }], fresh, { ...o, bevel: 0.006, gap: 0.014 });
  R.add(whole, broken, saw, patch);
  // The crack to watch for: a thin gold line that draws itself over the slab
  const crack = new Group(); const gold = new MeshBasicMaterial({ color: new Color('#ffc65c').multiplyScalar(1.7) }); let at = [-0.9, D - 0.02]; const r2 = seeded(77);
  for (let i = 0; i < 22; i += 1) { const to = [at[0] + 0.05 + r2() * 0.05, at[1] - 0.05 - r2() * 0.055 + (i % 4 === 0 ? 0.05 : 0)]; const l = Math.hypot(to[0] - at[0], to[1] - at[1]); const s = block(l + 0.006, 0.004, 0.009, gold, (at[0] + to[0]) / 2, 0.001, (at[1] + to[1]) / 2, { bevel: 0.0005 }); s.castShadow = false; s.rotation.y = -Math.atan2(to[1] - at[1], to[0] - at[0]); crack.add(s); at = to; }
  R.add(crack); const halo = glow(0.8, 0, 0.1, 0, '#ffb84a', 0); R.add(halo);

  const br = broom(kit); br.scale.setScalar(0.95); w.scene.add(br);
  const spill = []; for (let i = 0; i < 520; i += 1) spill.push([-GAP + (rnd() - 0.5) * 2 * (W - 0.05), 0.004, (rnd() - 0.5) * 2 * (D - 0.05), 0.007 + rnd() * 0.007]);
  const grains = rocks(kit, spill, { seed: 9, colors: ['#e3c78f', '#d2b176', '#f0dcae'] }); grains.castShadow = false; w.scene.add(grains);
  const leaves = foliage([{ x: 0, y: 0, z: 0, r: 1 }], { density: 26, leaf: 0.1, wide: 0.36, color: '#b3662c' }); leaves.castShadow = true;
  const blown = Array.from({ length: leaves.count }, () => ({ x: (rnd() - 0.5) * 2 * (GAP + W - 0.1), z: (rnd() - 0.5) * 2 * (D - 0.1), a: rnd() * 6.28, k: rnd() })); const leafRoot = new Group(); w.scene.add(leafRoot);
  const leafMeshes = blown.map((b) => { const m = new Mesh(leaves.geometry, new MeshStandardMaterial({ color: ['#b3662c', '#8c4a22', '#c9913e'][Math.floor(b.k * 3)], roughness: 0.7, side: 2 })); m.castShadow = true; leafRoot.add(m); return m; });

  let act = state, t0 = 0, clock = 0;
  const LONG = [13.5, 11, 11.5, 9]; const TELL = [3.6, 6.4, 4.6, 6.9];
  const rest = () => { paves.forEach((p, n) => { p.visible = n === 0; for (const i of p.items) { i.x = i.hx; i.z = i.hz; i.y = i.rx = i.ry = i.rz = 0; i.s = 1; } p.flush(); }); whole.visible = true; broken.visible = saw.visible = patch.visible = crack.visible = false; fills.forEach((f) => { f.visible = true; }); beds.forEach((b, i) => { b.visible = i % 2 === 0; }); joints.visible = true; joints.position.y = -0.02; copper.emissiveIntensity = 0; pipes.forEach((p) => { p.userData.l.intensity = 0; }); halo.material.opacity = 0; br.visible = grains.visible = leafRoot.visible = false; };

  const acts = [
    // The look: three patterns, three colors, relaid in a wave. The slab stays the slab
    (T) => { const n = Math.floor(T / 4.5) % 3, q = T - n * 4.5; paves.forEach((p, k) => { p.visible = k === n || (k === (n + 2) % 3 && q < 1.5 && T > 1.5); }); const inn = paves[n], out = paves[(n + 2) % 3];
      const wave = (i) => (i.hx + W + i.hz + D) * 0.2;
      if (T > 1.5 || n) { for (const i of out.items) { const k = clamp((q - wave(i)) / 0.32); i.s = 1 - k; i.y = -0.05 * k; } out.flush(); for (const i of inn.items) { const k = clamp((q - 0.18 - wave(i)) / 0.55); i.s = k > 0 ? 0.7 + 0.3 * smooth(0, 0.6, k) : 0; i.y = (1 - outBack(k)) * 0.5; i.rx = (1 - k) * (i.k - 0.5) * 0.9; } inn.flush(); } },
    // The ground shifts: both rise. The stones ride it, are lifted out and set level again; the slab breaks and stays broken
    (T) => { const up = smooth(0.7, 2.6, T) * 0.17; const back = smooth(LONG[1] - 0.7, LONG[1] - 0.05, T);
      for (const i of paves[0].items) { const b = HUMP(i.hx, i.hz); const wave = 3.5 + i.k * 0.7 + (i.hx + W) * 0.16; const lift = b > 0.16 ? smooth(wave, wave + 0.8, T) * (1 - smooth(wave + 2.5, wave + 3.5, T)) : 0; const level = b > 0.16 ? 1 - smooth(wave, wave + 0.6, T) : 1 - smooth(4, 6, T); const e = 0.03; const gx = (HUMP(i.hx + e, i.hz) - HUMP(i.hx - e, i.hz)) / (2 * e), gz = (HUMP(i.hx, i.hz + e) - HUMP(i.hx, i.hz - e)) / (2 * e);
        i.y = up * b * level + lift * (0.4 + i.k * 0.05); i.rz = up * gx * level * 0.9 + lift * (i.k - 0.5) * 0.1; i.rx = -up * gz * level * 0.9 + lift * (0.5 - i.k) * 0.1; } paves[0].flush(); joints.position.y = mix(-0.02, -0.07, smooth(3.4, 4, T) * (1 - smooth(8, 9, T)));
      const cracked = up > 0.03 && back < 0.98; whole.visible = !cracked; broken.visible = cracked; const k = 1 - back;
      for (const i of broken.items) { const b = HUMP(i.hx, i.hz), e = 0.03; i.y = (up * b * 0.9 - 0.012 * i.k * smooth(1, 2.4, T)) * k; i.rz = up * ((HUMP(i.hx + e, i.hz) - HUMP(i.hx - e, i.hz)) / (2 * e)) * 0.75 * k; i.rx = -up * ((HUMP(i.hx, i.hz + e) - HUMP(i.hx, i.hz - e)) / (2 * e)) * 0.75 * k; const d = up * 0.11 * k; i.x = i.hx * (1 + d); i.z = i.hz * (1 + d); } broken.flush(); },
    // Reaching a pipe: the stones step aside and come back; the slab is sawn, lifted, and gets a patch that shows
    (T) => { const open = smooth(0.6, 2.2, T), close = smooth(6.2, 8, T); const seen = open - close; const dug = seen > 0.55;
      for (const i of paves[0].items) { if (!trenchStone(i)) continue; const d = i.k * 0.5 + (i.hx + W) * 0.18; const k = smooth(0.4 + d, 1.6 + d, T) * (1 - smooth(6.1 + d, 7.4 + d, T)); i.y = k * (0.62 + i.k * 0.04); i.z = i.hz - k * 0.72; i.rx = -k * 0.12 + k * 0.08 * (i.k - 0.5); i.ry = k * (i.k - 0.5) * 0.08; } paves[0].flush();
      fills.forEach((f) => { f.visible = !dug; }); beds.forEach((b, i) => { b.visible = dug ? i % 2 === 1 : i % 2 === 0; }); joints.visible = seen < 0.03;
      const patched = T > 7.0; whole.visible = T < 0.5; saw.visible = !whole.visible; patch.visible = patched && T < LONG[2] - 0.05;
      for (const i of saw.items) if (i.out) { const k = smooth(0.7 + i.out * 0.22, 2 + i.out * 0.22, T); i.y = k * 0.66; i.z = i.hz - k * 0.72; i.rx = -k * 0.12; i.rz = k * (i.out - 2) * 0.05; i.s = 1 - smooth(4.4, 5.4, T); if (T > LONG[2] - 0.5) { i.s = 1; i.y = i.rx = i.rz = 0; i.z = i.hz; } } saw.flush();
      const p = patch.items[0]; const f = smooth(7, 7.9, T); p.y = (1 - f) * 0.5; p.s = 1; patch.flush();
      const g = smooth(1.7, 2.8, T) * (1 - smooth(5.6, 6.6, T)); copper.emissiveIntensity = g * (0.5 + 0.18 * Math.sin(T * 3)); pipes.forEach((q) => { q.userData.l.intensity = g * 1.5; }); },
    // Looking after it: one broom over both. Sand goes into the joints, leaves go; on the slab a hairline crack shows up
    (T) => { const j = clamp((T - 0.5) / 5.6); const x = mix(-GAP - W + 0.2, GAP + W - 0.2, j); br.visible = T > 0.15 && j < 1; br.position.set(x, 0.01 + Math.max(0, Math.cos(j * 60)) * 0.04, Math.sin(j * 30) * (D - 0.34)); br.rotation.y = -Math.PI / 2 + Math.cos(j * 30) * 0.35; joints.position.y = mix(-0.052, -0.016, smooth(0.05, 0.5, j));
      grains.visible = true; grains.userData.list.forEach((q, i) => placeRock(grains, i, 0, clamp((q.x - x + 0.3) * 6) * smooth(0, 0.4, T))); grains.instanceMatrix.needsUpdate = true;
      leafRoot.visible = true; leafMeshes.forEach((m, i) => { const b = blown[i]; const gone = clamp((x - b.x) * 0.9); m.visible = gone < 1; m.position.set(b.x + gone * 1.6, 0.02 + Math.sin(gone * Math.PI) * 0.5 + gone * 0.4, b.z - gone * 0.6); m.rotation.set(Math.PI / 2 + gone * 5, gone * 3, b.a + gone * 6); m.scale.setScalar((1 - smooth(0.6, 1, gone)) * smooth(0, 0.5, T - b.k * 0.3) || 0.001); });
      const c = clamp((T - 4.9) / 1.7); crack.visible = c > 0; crack.children.forEach((s, i) => { s.visible = i / 22 < c; }); halo.material.opacity = 0.22 * smooth(5.6, 6.6, T) * (0.75 + 0.25 * Math.sin(T * 3)); halo.position.set(-0.1, 0.1, 0.35); },
  ];
  rest();
  return {
    scene: w.scene, camera: w.camera, moving: true,
    set(s) { if (s !== act) { act = s; clock = 0; rest(); } },
    size(cw, ch) { cam.fit = clamp(2.0 / (cw / ch), 0.92, 1.75); },
    update(time, dt, p, still) { cam(time, dt, p, still); clock += dt; const T = still ? TELL[act] : clock % LONG[act]; if (T < t0) rest(); t0 = T; if (still) rest(); acts[act](T); },
  };
}
