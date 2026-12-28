// Under the stones: a corner of the job cut open. The slider builds it up: packed soil, crushed rock tipping in, sand drawn level with a screed bar,
// stones set one by one, sand swept into the joints. A gold line marks the layer the slider is at. Not to scale (data/pavers.js says so).
import { Group, Mesh, MeshBasicMaterial } from 'three';
import { Surface, TONES, block, clamp, cutRect, grass, near, orbit, pattern, placeRock, plain, prism, rect, rocks, seeded, smooth, surfaceMaterial, world } from './kit';
import { ground, walnut } from './yard';

export function broom(kit) {
  const g = new Group(); const wood = walnut(kit, '#a9784a'); const h = plain('#b89455', 0.9);
  const handle = block(0.035, 1.7, 0.035, wood, 0, 0, 0); handle.rotation.x = 0.62; handle.position.set(0, 0.16 + 1.7 * Math.cos(0.62), 1.7 * Math.sin(0.62));
  g.add(handle, block(0.62, 0.05, 0.1, wood, 0, 0.13, 0));
  for (let i = 0; i < 30; i += 1) for (let j = 0; j < 3; j += 1) { const b = block(0.012, 0.14, 0.012, h, -0.29 + i * 0.02, 0, -0.03 + j * 0.03, { bevel: 0.002 }); b.rotation.x = (j - 1) * 0.12; g.add(b); }
  return g;
}

const S = 1.7, A = -1.12; // the block's half width; where the dug-out part begins
const Y = { ground: -0.95, rock: -0.36, sand: -0.17 };

export default function layers(kit, state) {
  const w = world({ fov: 26, sun: [-3.6, 5.4, 5.6], reach: 3.6, power: 3.3, small: kit.small });
  const cam = orbit(w.camera, { yaw: 0.72, pitch: 0.46, dist: 10.6, look: [0.02, -0.72, 0.02], sway: 0.2, drift: 0.07 });
  const root = new Group(); w.scene.add(root);
  const rnd = seeded(12);
  const soil = surfaceMaterial(kit, 'soil', '#54443a', { scale: 0.55, bump: 1.5 }); const deep = surfaceMaterial(kit, 'soil', '#453a33', { scale: 0.42, bump: 1.6 });
  const solid = (poly, h, y, m, o = {}) => { const e = new Mesh(prism(poly, { h, bevel: 0.012, scale: m.userData.scale, shade: 0.8, ...o }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; root.add(e); return e; };
  solid(rect(-S, -S, S * 2, S * 2), 0.5, Y.ground, soil); solid(rect(-S, -S, S * 2, S * 2), 0.42, Y.ground - 0.5, deep, { shade: 0.35 });
  solid(rect(-S, -S, A + S, S * 2), -Y.ground - 0.04, -0.04, soil); solid(rect(A, -S, S - A, A + S), -Y.ground - 0.04, -0.04, soil);
  // Pebbles in the cut soil
  const peb = []; for (let i = 0; i < 90; i += 1) { const y = Y.ground - 0.05 - rnd() * 0.8, a = (rnd() - 0.5) * 2 * S, r = 0.018 + rnd() * 0.035; peb.push(i % 2 ? [S - 0.004, y, a, r] : [a, y, S - 0.004, r]); }
  root.add(rocks(kit, peb, { seed: 4, colors: ['#8d7a63', '#6d5d4c', '#a39079'] }));
  root.add(grass(kit, 3000, (r) => { const back = r() > 0.5; const a = -S + 0.03 + r() * (S * 2 - 0.06), b = -S + 0.03 + r() * (A + S - 0.1); return back ? [a, -0.05, b] : [b, -0.05, a]; }, { seed: 2, tint: ['#5d6b35', '#75803f', '#4a5829', '#838749'], tall: 0.09 }));
  // Rock: only where it can be seen, the cut faces and the top
  const list = []; const spanY = Y.rock - Y.ground;
  for (let i = 0; i < 620; i += 1) { const a = A + 0.05 + rnd() * (S - A - 0.1), y = Y.ground + 0.04 + rnd() * (spanY - 0.08), r = 0.035 + rnd() * 0.045; list.push(i % 2 ? [S - 0.03, y, a, r] : [a, y, S - 0.03, r]); }
  for (let i = 0; i < (kit.small ? 700 : 1100); i += 1) list.push([A + 0.05 + rnd() * (S - A - 0.1), Y.rock - 0.05 - rnd() * 0.02, A + 0.05 + rnd() * (S - A - 0.1), 0.04 + rnd() * 0.035]);
  const stones = rocks(kit, list, { seed: 7 }); root.add(stones);
  const core = solid(rect(A + 0.02, A + 0.02, S - A - 0.09, S - A - 0.09), spanY - 0.06, Y.rock - 0.06, surfaceMaterial(kit, 'soil', '#4e4a43', { scale: 0.9 }));
  const sand = new Mesh(prism(rect(0, 0, S - A, S - A), { h: Y.sand - Y.rock + 0.03, bevel: 0.01, scale: 0.7, shade: 0.75 }), surfaceMaterial(kit, 'sand', '#cfae74', { scale: 0.7, bump: 1.3 }));
  sand.position.set(A, Y.sand, A); sand.castShadow = sand.receiveShadow = true; root.add(sand);
  const screed = block(0.07, 0.11, S - A + 0.5, plain('#c9ccd0', 0.28, 0.95), 0, 0, (S + A) / 2 + 0.05); root.add(screed);
  // Paving: a border at the two far edges, herringbone cut to the rest
  const u = 0.215, b0 = A + 0.2; const mat = surfaceMaterial(kit, 'stone', '#fff', { scale: 0.75 }); const t = TONES.sand;
  const kerb = []; for (let i = 0; i < 13; i += 1) { const d = (S - A) / 13; kerb.push(rect(A + 0.01, A + i * d, 0.19, d)); if (i) kerb.push(rect(A + i * d, A + 0.01, d, 0.19)); }
  const pave = new Surface([...kerb.map((poly) => ({ poly, color: '#7a644b', first: true })), ...pattern('herringbone', b0, b0, S, S, u).map((p) => cutRect(p, b0, b0, S, S)).filter((p) => p.length > 2).map((poly) => ({ poly, color: t[Math.floor(rnd() * 4)] }))], mat, { h: -Y.sand - 0.004, bevel: 0.013, gap: 0.024, seed: 6, shade: 0.72 });
  for (const i of pave.items) i.wait = i.first ? i.k * 0.35 : 0.35 + (i.x + i.z - A * 2) * 0.24 + i.k * 0.16;
  root.add(pave);
  const joint = ground(kit, 'sand', '#e3c78f', S - A - 0.02, S - A - 0.02, -0.02, { scale: 0.7, x: (S + A) / 2, z: (S + A) / 2 }); root.add(joint);
  const gl = new MeshBasicMaterial({ color: '#f0c869' }); gl.color.multiplyScalar(1.6);
  const line = new Group(); line.add(block(0.014, 0.014, S * 2, gl, S + 0.012, 0, 0), block(S * 2 + 0.03, 0.014, 0.014, gl, 0.008, 0, S + 0.012)); root.add(line);
  const br = broom(kit); root.add(br);
  const spill = []; for (let i = 0; i < 420; i += 1) spill.push([A + 0.2 + rnd() * (S - A - 0.3), 0.004, A + 0.2 + rnd() * (S - A - 0.3), 0.008 + rnd() * 0.008]);
  const grains = rocks(kit, spill, { seed: 9, colors: ['#e3c78f', '#d2b176', '#f0dcae'] }); grains.castShadow = false; root.add(grains);

  // How far each layer has come, 0 to 1, moving toward what the slider asks for
  const at = [1, 0, 0, 0, 0]; let n = state; let clock = 0;
  const api = {
    scene: w.scene, camera: w.camera, moving: true,
    set(s, instant) { if (s !== n) clock = 0; n = s; if (instant) at.forEach((_, i) => { at[i] = i <= n ? 1 : 0; }); },
    size(cw, ch) { cam.fit = clamp(1.32 / (cw / ch), 0.95, 1.4); },
    update(time, dt, p, still) {
      cam(time, dt, p, still); clock += dt;
      let busy = still;
      const speed = [1, 0.85, 0.75, 0.6, 0.42];
      for (let i = 1; i < 5; i += 1) {
        const want = i <= n ? 1 : 0; const was = at[i];
        // Each layer waits for the one under it; taking away goes from the top down
        const ready = want ? at[i - 1] > 0.82 || i === 1 : at.slice(i + 1).every((v) => v < 0.25);
        if (still) at[i] = want; else if (ready) at[i] = want ? Math.min(1, was + dt * speed[i]) : Math.max(0, was - dt * 2.4);
        if (at[i] !== was) busy = true;
      }
      api.moving = busy;
      if (busy) {
        const r = at[1];
        stones.visible = r > 0.01; core.visible = r > 0.7; core.scale.y = 1;
        if (stones.visible) { stones.userData.list.forEach((q, i) => { const k = clamp((r * 1.6 - q.k * 0.6) / 1); placeRock(stones, i, (1 - k * k) * 1.7, k > 0 ? 1 : 0); }); stones.instanceMatrix.needsUpdate = true; }
        const s = smooth(0, 1, at[2]); sand.visible = s > 0.004; sand.scale.x = Math.max(0.004, s); screed.visible = at[2] > 0.004 && at[2] < 0.995; screed.position.set(A + (S - A) * s, Y.sand + 0.1, screed.position.z); screed.rotation.y = Math.sin(at[2] * 26) * 0.035;
        pave.visible = at[3] > 0.004;
        if (pave.visible) { const T = at[3] * 2.55; for (const i of pave.items) { const k = clamp((T - i.wait) / 0.5); const e = 1 - (1 - k) ** 3; i.y = (1 - e) * 0.9; i.s = k > 0 ? 1 : 0; i.rx = (1 - e) * (i.k - 0.5) * 0.8; i.rz = (1 - e) * (0.5 - i.k) * 0.8; } pave.flush(); }
        const j = at[4]; joint.visible = at[3] > 0.99; joint.position.y = -0.1 + 0.082 * smooth(0.1, 0.9, j); joint.scale.setScalar(1);
        br.visible = j > 0.01 && j < 0.99 && !still; const z = A + 0.1 + (S - A) * j; br.position.set((S + A) / 2 + Math.sin(j * 19) * 0.85, 0.012 + Math.max(0, Math.cos(j * 38)) * 0.03, z); br.rotation.y = Math.cos(j * 19) * 0.3;
        grains.visible = br.visible; if (grains.visible) { grains.userData.list.forEach((q, i) => placeRock(grains, i, 0, clamp((q.z - z + 0.25) * 5) * smooth(0, 0.08, j))); grains.instanceMatrix.needsUpdate = true; }
      }
      const y = [Y.ground, Y.rock, Y.sand, 0, 0][n]; line.position.y = still ? y - 0.007 : near(line.position.y, y - 0.007, dt, 5);
    },
  };
  return api;
}
