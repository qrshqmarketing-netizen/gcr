// Five steps to the front door: one garden at dusk, seen from left to right. The view travels from the tired old slab, past the samples, the quote and
// the prepared ground, to the finished walk and an open door. `state` is the step, 0 to 4.
import { CanvasTexture, Color, CylinderGeometry, DoubleSide, Fog, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, TorusGeometry } from 'three';
import { BRASS, Surface, TONES, block, clamp, cut, cutRect, glow, grass, lamp, near, orbit, pathLight, pattern, plain, rect, rocks, seeded, smooth, surfaceMaterial, world, foliage, outBack } from './kit';
import { front, ground, planting, walnut } from './yard';

const GAP = 3.9; const at = (n) => n * GAP;

function clipboard(kit) {
  const c = document.createElement('canvas'); c.width = 560; c.height = 760; const g = c.getContext('2d');
  g.fillStyle = '#f7f1e4'; g.fillRect(0, 0, 560, 760); g.fillStyle = '#8a680d'; g.fillRect(50, 92, 460, 5); g.fillStyle = '#2f2c28'; g.font = '600 46px Georgia, serif'; g.fillText('Your quote', 50, 74);
  g.font = '400 36px Georgia, serif'; ['Materials', 'Installation', 'Cleanup'].forEach((s, i) => { const y = 190 + i * 128; g.fillStyle = '#2f2c28'; g.fillText(s, 116, y); g.strokeStyle = '#8a680d'; g.lineWidth = 6; g.beginPath(); g.moveTo(56, y - 12); g.lineTo(70, y + 2); g.lineTo(94, y - 28); g.stroke(); g.fillStyle = 'rgba(60,50,30,.22)'; g.fillRect(116, y + 24, 300, 7); g.fillRect(116, y + 44, 220, 7); });
  g.strokeStyle = '#3c5164'; g.lineWidth = 4; g.beginPath(); g.moveTo(290, 668); g.bezierCurveTo(330, 600, 350, 720, 390, 650); g.bezierCurveTo(410, 620, 420, 700, 490, 640); g.stroke(); g.fillStyle = 'rgba(60,50,30,.4)'; g.fillRect(280, 700, 230, 3);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const paper = new Mesh(new PlaneGeometry(0.84, 1.14), new MeshStandardMaterial({ map: t, roughness: 0.9 })); paper.material.userData.own = true; paper.position.set(0, 0.6, 0.012); paper.receiveShadow = true;
  const b = new Group(); b.add(block(0.98, 1.34, 0.035, walnut(kit, '#7c5534'), 0, 0, -0.01), paper, block(0.32, 0.09, 0.05, BRASS(), 0, 1.2, 0.02));
  const pen = new Mesh(new CylinderGeometry(0.014, 0.014, 0.5, 12), BRASS()); pen.rotation.z = -0.9; pen.rotation.y = 0.2; pen.position.set(0.3, 0.35, 0.05); pen.castShadow = true; b.add(pen); return b;
}

export default function steps(kit, state) {
  const w = world({ fov: 28, sun: [-4, 5, 5.4], reach: 4.6, power: 2.5, small: kit.small }); w.scene.background = new Color('#12100d'); w.scene.fog = new Fog('#12100d', 8.5, 17);
  const cam = orbit(w.camera, { yaw: 0.2, pitch: 0.36, dist: 8, look: [at(state), 0.32, 0], sway: 0.1, drift: 0.04 });
  const rnd = seeded(14); const S = w.scene; const wind = { value: 0 }; const stone = surfaceMaterial(kit, 'stone', '#fff', { scale: 0.9 }); const conc = surfaceMaterial(kit, 'concrete', '#fff', { scale: 0.5 });
  S.add(ground(kit, 'soil', '#2b2c18', 34, 14, -0.06, { scale: 0.5, x: 8 }));
  const pads = [0, 1, 2, 3, 4].map((n) => ({ x: at(n), hw: n === 4 ? 0.95 : 1.12, z0: -0.95, z1: n === 4 ? 2.6 : 0.95 }));
  pads[4].z0 = -1.75; Object.assign(pads[2], { hw: 0.78, z0: -0.56, z1: 0.54 });
  // Stepping stones between the stations, lit one after another
  const hops = []; for (let n = 0; n < 4; n += 1) for (let k = 0; k < 3; k += 1) { const x = at(n) + 1.5 + k * 0.45, z = 0.12 * (k % 2 ? 1 : -1); const p = []; for (let i = 0; i < 9; i += 1) { const a = (i / 9) * 6.283, r = 0.19 + rnd() * 0.03; p.push([x + Math.cos(a) * r, z + Math.sin(a) * r * 1.3]); } hops.push({ poly: p, color: ['#b7ab97', '#a69a86', '#c6baa5'][k], n: n + (k + 1) / 4 }); }
  const hop = new Surface(hops, stone, { h: 0.1, bevel: 0.018, gap: 0, seed: 2 }); hop.items.forEach((i) => { i.base = i.now.clone(); }); S.add(hop);
  const inPad = (x, z, m) => pads.some((p) => Math.abs(x - p.x) < p.hw + m && z > p.z0 - m && z < p.z1 + m) || hops.some((h) => Math.hypot(x - h.poly[0][0] + 0.2, z - h.poly[0][1]) < 0.25);
  const lawn = grass(kit, 36000, (r) => { const x = -3.6 + r() * 23, z = -1.6 + r() * 4.6; return inPad(x, z, 0.03) ? null : [x, -0.045, z]; }, { seed: 3, tint: ['#5d6b35', '#75803f', '#4a5829', '#838749'], time: wind }); S.add(lawn);
  // A hedge and feather grass along the back, ending at the house
  const hedge = []; for (let x = -4; x < 10.7; x += 0.36) hedge.push({ x: x + rnd() * 0.1, y: 0.36 + rnd() * 0.05, z: -2.2 - rnd() * 0.12, r: 0.42, color: ['#4f6036', '#5a6b3c', '#46562f'][Math.floor(rnd() * 3)] }); S.add(foliage(hedge, { density: kit.small ? 700 : 1350, leaf: 0.06, wide: 0.42, seed: 5 }));
  const tufts = []; for (let x = -3.6; x < 17; x += 0.8) if (Math.abs(x - at(4)) > 1.3) tufts.push([x + rnd() * 0.3, -1.62 + rnd() * 0.12, 0.5 + rnd() * 0.2, rnd() > 0.35 ? 2 : 3]); S.add(planting(kit, tufts, 4));
  const house = front(kit, 'walkway', -1.9); house.position.x = at(4); house.scale.set(0.42, 0.86, 1); S.add(house); house.scale.x = 0.36;
  const lampsAt = [[-1.35, -1.05], [1.95, -1.1], [at(1) + 1.95, -1.1], [at(2) + 1.95, -1.1], [at(3) + 1.95, -1.1], [at(4) - 1.15, 0.6], [at(4) + 1.15, 0.6]]; const pl = lampsAt.map(([x, z]) => { const p = pathLight(x, z, -0.02, { light: false }); S.add(p); return p; });
  const pool = [0, 1].map(() => { const l = lamp(0, 0.7, 0, 1.3, 3.6); S.add(l); return l; });
  const stn = pads.map((p) => { const g = new Group(); g.position.x = p.x; S.add(g); return g; });

  /* 1 We visit: the old slab, cracked, with a tape across it and two marking flags */
  { const g = stn[0]; const full = rect(-1.1, -0.93, 2.2, 1.86); const seeds = [[-0.8, -0.6], [0, -0.7], [0.8, -0.5], [-0.6, 0.1], [0.2, 0.05], [0.9, 0.3], [-0.8, 0.7], [0.1, 0.75]];
    const s = new Surface(seeds.map((a, i) => ({ poly: seeds.reduce((q, b, j) => (i === j || q.length < 3 ? q : cut(q, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [b[0] - a[0], b[1] - a[1]])), full), color: '#8d8981' })), conc, { h: 0.12, bevel: 0.01, gap: 0.022, jag: 0.03, seed: 6 });
    s.items.forEach((i) => { i.y = -0.035 * i.k; i.rx = (i.k - 0.5) * 0.09; i.rz = (0.5 - i.k) * 0.08; }); s.flush(); g.add(s, grass(kit, 260, (r) => { const a = seeds[Math.floor(r() * 8)], b = seeds[Math.floor(r() * 8)]; if (a === b || Math.hypot(a[0] - b[0], a[1] - b[1]) > 1) return null; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], t = (r() - 0.5) * 0.7, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [m[0] - ((b[1] - a[1]) / l) * t, -0.05, m[1] + ((b[0] - a[0]) / l) * t]; }, { tall: 0.12, tint: ['#7b8a45', '#94964f'] }));
    const tape = new Group(); const body = new Mesh(new CylinderGeometry(0.15, 0.15, 0.08, 40), plain('#26221d', 0.4)); body.rotation.x = Math.PI / 2; body.position.y = 0.17; body.castShadow = true; const ring = new Mesh(new TorusGeometry(0.15, 0.014, 10, 40), BRASS()); ring.position.set(0, 0.17, 0.04); const hub = new Mesh(new CylinderGeometry(0.06, 0.06, 0.09, 24), BRASS()); hub.rotation.x = Math.PI / 2; hub.position.y = 0.17;
    const strip = block(1, 0.004, 0.05, plain('#f0c14a', 0.45), 0, 0.03, 0); g.userData.strip = strip; for (let i = 0; i < 24; i += 1) { const m = block(0.004, 0.0045, i % 4 ? 0.02 : 0.036, plain('#2b2418'), -0.48 + i * 0.041, 0.031, i % 4 ? -0.014 : -0.006); strip.add(m); m.position.y -= strip.position.y; }
    tape.add(body, ring, hub); tape.position.set(-0.78, 0, 0.5); g.add(tape, strip); strip.position.z = 0.5;
    for (const [x, z] of [[1.18, -0.75], [1.2, 0.86]]) { const f = new Mesh(new PlaneGeometry(0.2, 0.13), new MeshStandardMaterial({ color: '#e0a63a', side: DoubleSide, roughness: 0.7, emissive: '#7a5210', emissiveIntensity: 0.35 })); f.position.set(x + 0.1, 0.46, z); f.castShadow = true; g.add(f, block(0.01, 0.54, 0.01, BRASS(), x, 0, z)); } }

  /* 2 You choose: four laid samples on a timber board; one after another rises to be looked at */
  { const g = stn[1]; g.add(block(2.2, 0.05, 1.5, walnut(kit, '#6b4a30'), 0, -0.03, 0, { bevel: 0.015 })); g.userData.sam = [['sand', 'herringbone'], ['terracotta', 'basket'], ['gray', 'running'], ['charcoal', 'squares']].map(([tone, kind], n) => { const h = 0.42; const s = new Surface(pattern(kind, -h, -h * 1.25, h, h * 1.25, kind === 'basket' ? 0.14 : 0.12).map((p) => cutRect(p, -h, -h * 1.25, h, h * 1.25)).filter((p) => p.length > 2).map((poly) => ({ poly, color: TONES[tone][Math.floor(rnd() * 4)] })), stone, { h: 0.05, bevel: 0.007, gap: 0.009, seed: n, shade: 0.8 }); const q = new Group(); q.add(s, block(h * 2, 0.02, h * 2.5, BRASS(), 0, -0.065, 0)); q.scale.setScalar(0.62); q.position.set(-0.81 + n * 0.54, 0.09, 0); g.add(q); return q; }); }

  /* 3 We quote: the sheet, held up */
  { const g = stn[2]; g.add(block(1.5, 0.12, 1.1, conc.clone(), 0, -0.1, 0, { bevel: 0.02 })); g.children[0].material.color.set('#8f887c').multiplyScalar(2); const b = clipboard(kit); b.position.set(0, 0.05, 0.05); b.rotation.x = -0.24; b.rotation.y = 0.12; g.add(b); for (const s of [-1, 1]) { const l = block(0.03, 1.2, 0.03, walnut(kit, '#5d4028'), s * 0.3, 0.02, -0.42); l.rotation.x = 0.2; g.add(l); } g.userData.board = b;
    const st = new Surface([0, 1, 2, 3, 4].map((i) => ({ poly: rect(0, 0, 0.32, 0.16), color: TONES.sand[i % 4] })), stone, { h: 0.07, bevel: 0.009, gap: 0.006, shade: 0.8 }); const pos = [[0.62, 0.09, 0.32], [0.62, 0.09, 0.14], [0.6, 0.163, 0.23], [-0.64, 0.09, 0.3], [-0.6, 0.163, 0.31]]; st.items.forEach((i, k) => { [i.x, i.y, i.z] = pos[k]; i.ry = (k % 2 ? 0.2 : -0.12); }); st.flush(); g.add(st); }

  /* 4 We prepare: dug out, rock in, sand half drawn, a level and a tamper */
  { const g = stn[3]; const dark = surfaceMaterial(kit, 'soil', '#54443a', { scale: 0.7 }); for (const [x, z, bw, d] of [[0, -0.98, 2.3, 0.09], [0, 0.98, 2.3, 0.09], [-1.12, 0, 0.09, 1.9], [1.12, 0, 0.09, 1.9]]) g.add(block(bw, 0.16, d, walnut(kit, '#8a6540'), x, -0.12, z)); g.add(ground(kit, 'soil', '#4e4a43', 2.2, 1.9, -0.055, { scale: 0.9 }));
    const list = []; for (let i = 0; i < 900; i += 1) list.push([-1.05 + rnd() * 2.1, -0.045 + rnd() * 0.012, -0.9 + rnd() * 1.8, 0.03 + rnd() * 0.03]); g.add(rocks(kit, list, { seed: 7 })); const sand = block(1.25, 0.07, 1.82, surfaceMaterial(kit, 'sand', '#c2a36c', { scale: 0.8, bump: 1.3 }), -0.44, -0.045, 0); g.add(sand); const bar = block(0.07, 0.09, 2.0, plain('#c9ccd0', 0.28, 0.95), 0.2, 0.02, 0); g.add(bar); g.userData.bar = bar; g.userData.sand = sand;
    const lv = new Group(); lv.add(block(0.86, 0.075, 0.04, plain('#b58d3c', 0.35, 0.85)), block(0.11, 0.045, 0.045, plain('#e7f0a0', 0.1, 0, { emissive: '#c9d85a', emissiveIntensity: 0.6 }), 0, 0.02, 0)); lv.position.set(-0.52, 0.028, 0.46); lv.rotation.y = 0.24; g.add(lv);
    const tm = new Group(); tm.add(block(0.3, 0.035, 0.3, plain('#3a3734', 0.4, 0.8), 0, 0, 0), block(0.036, 1.15, 0.036, walnut(kit, '#a9784a'), 0, 0.03, 0), block(0.3, 0.036, 0.036, walnut(kit, '#a9784a'), 0, 1.14, 0)); tm.position.set(0.76, 0.02, -0.28); g.add(tm); g.userData.tamp = tm; void dark; }

  /* 5 We lay: the walk to the door, the last stones going down */
  const walk = (() => { const g = stn[4]; const p = pads[4]; const list = pattern('herringbone', -0.8, p.z0, 0.8, p.z1, 0.125).map((q) => cutRect(q, -0.8, p.z0, 0.8, p.z1)).filter((q) => q.length > 2); const kerb = []; for (let i = 0; i < 28; i += 1) { const d = (p.z1 - p.z0) / 28; for (const s of [-0.95, 0.8]) kerb.push({ poly: rect(s, p.z0 + i * d, 0.15, d), color: TONES.sand[4], edge: true }); }
    const s = new Surface([...list.map((poly) => ({ poly, color: TONES.sand[Math.floor(rnd() * 4)] })), ...kerb], stone, { h: 0.09, bevel: 0.009, gap: 0.01, seed: 5 }); s.items.forEach((i) => { i.wait = i.edge ? 0 : (i.hz - p.z0) * 0.34 + i.k * 0.2; }); g.add(s, ground(kit, 'sand', '#a88a57', 1.86, p.z1 - p.z0, -0.024, { scale: 0.9, z: (p.z0 + p.z1) / 2 })); return s; })();
  const doorGlow = glow(3.2, at(4), 1.1, -1.55, '#ffb765', 0.18); const doorLamp = lamp(at(4), 1.2, -1.1, 2.4, 4.4, '#ffba6b'); S.add(doorGlow, doorLamp);

  let on = state, clock = 9; const L4 = { t: 9 }; const tmp = new Color();
  const LOOK = [{ yaw: 0.24, pitch: 0.42, dist: 5.2, y: 0.14 }, { yaw: -0.12, pitch: 0.5, dist: 4.9, y: 0.16 }, { yaw: 0.2, pitch: 0.2, dist: 4.9, y: 0.56 }, { yaw: -0.22, pitch: 0.44, dist: 5.4, y: 0.2 }, { yaw: 0.26, pitch: 0.3, dist: 7.2, y: 0.62 }];
  const api = {
    scene: S, camera: w.camera, moving: true,
    set(s, instant) { if (s === on && !instant) return; on = s; clock = instant ? 9 : 0; L4.t = s === 4 && !instant ? -0.6 : 9; const q = LOOK[s]; Object.assign(cam.to, { yaw: q.yaw, pitch: q.pitch, dist: q.dist, look: [at(s), q.y, 0] }); if (instant) Object.assign(cam.now, cam.to, { look: [...cam.to.look] }); },
    size(cw, ch) { cam.fit = clamp(1.7 / (cw / ch), 0.92, 1.45); },
    update(t, dt, p, still) {
      wind.value = t; cam(t, dt, p, still); clock += dt; const x = cam.now.look[0];
      // The sun and two real lamps travel with the view, so a long garden costs no more than a short one
      w.key.position.set(x - 4, 5, 5.4); w.key.target.position.set(x, 0, 0); w.key.target.updateMatrixWorld(); const near2 = [...lampsAt].sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x)); pool.forEach((l, i) => { l.position.set(near2[i][0], 0.34, near2[i][1]); l.intensity = 1.1 * smooth(3.2, 1.2, Math.abs(near2[i][0] - x)); });
      const pos = x / GAP; for (const i of hop.items) { const k = smooth(i.n - 0.35, i.n + 0.05, pos); hop.tintToward(i, tmp.copy(i.base).multiplyScalar(0.8).lerp(tmp.clone().set('#f2cf86'), k * 0.75), 1); i.y = -0.02 + 0.02 * k; } hop.flush();
      const T = still ? 2 : clock;
      const s0 = stn[0].userData.strip; const len = 0.1 + 1.72 * smooth(0.4, 1.9, on === 0 ? T : 9) + (on === 0 && !still ? 0 : 0); s0.scale.x = len; s0.position.x = -0.78 + len / 2;
      stn[1].userData.sam.forEach((q, n) => { const beat = still ? 0.6 : (T * 0.62) % 4; const k = on === 1 ? Math.max(0, 1 - Math.abs(beat - n - 0.6) * 1.5) : 0; const e = smooth(0, 1, k); q.position.y = near(q.position.y, 0.09 + e * 0.42, dt || 1, 9); q.rotation.x = near(q.rotation.x, e * 0.72, dt || 1, 9); q.position.z = near(q.position.z, e * 0.18, dt || 1, 9); });
      stn[2].userData.board.rotation.y = 0.12 + Math.sin(t * 0.7) * 0.05;
      const g = stn[3].userData; const q3 = on === 3 ? smooth(0.5, 3.6, still ? 9 : T) : 0.6; g.bar.position.x = -1.0 + 1.75 * q3; g.bar.rotation.y = Math.sin(q3 * 22) * 0.03; g.sand.scale.x = Math.max(0.02, (g.bar.position.x + 1.06) / 1.25); g.sand.position.x = -1.06 + (1.25 * g.sand.scale.x) / 2; const hit = on === 3 && !still ? Math.max(0, Math.sin(T * 5)) : 0; g.tamp.position.y = 0.02 + hit * 0.16;
      L4.t += dt; if (L4.t < 4.5 || still) { for (const i of walk.items) { const k = still || i.edge ? 1 : clamp((L4.t - i.wait) / 0.5); i.y = (1 - outBack(k)) * 0.6; i.s = k > 0 ? 1 : 0; i.rx = (1 - k) * (i.k - 0.5); } walk.flush(); }
      const arrive = smooth(2.4, 4, pos); doorLamp.intensity = 0.8 + arrive * 2.4; doorGlow.material.opacity = 0.05 + arrive * 0.2; pl.forEach((l) => { l.visible = Math.abs(l.position.x - x) < 7; });
    },
  };
  api.set(state, true);
  return api;
}
