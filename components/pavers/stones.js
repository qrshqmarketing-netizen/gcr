// Five Angelus favorites as small models on a turntable, after how each is really laid: Bishops Hat's five-sided stones around little diamonds,
// Symetry's long pointed stones around squares, Turfstone's open grid with grass, Rustic Wall Stone as a fire pit, Planter Wall holding a raised bed.
// Drawn by us as a guide to the shapes, not the maker's pictures. `state` is which one.
import { CylinderGeometry, ExtrudeGeometry, Group, Mesh, Path, Shape, BoxGeometry, DoubleSide, Vector3 } from 'three';
import { BRASS, Surface, clamp, cutRect, foliage, glow, grass, lamp, orbit, plain, rect, seeded, spray, surfaceMaterial, world } from './kit';
import { flame } from './planner';
import { ground } from './yard';

// A wall block with a split, uneven face
function split(w, h, d, seed) {
  const g = new BoxGeometry(w, h, d, 9, 5, 7); const p = g.attributes.position, v = new Vector3(); const s = seed * 1.7;
  const wob = (x, y, z) => Math.sin(x * 23 + s) * 0.5 + Math.sin(y * 31 + s * 2.1) * 0.5 + Math.sin(z * 27 + s * 0.7) * 0.5 + Math.sin((x + y) * 61 + s) * 0.3 + Math.sin((z - y) * 53 + s * 3) * 0.3;
  for (let i = 0; i < p.count; i += 1) { v.fromBufferAttribute(p, i); const e = [Math.abs(v.x) / (w / 2), Math.abs(v.y) / (h / 2), Math.abs(v.z) / (d / 2)]; const edge = Math.max(0, e[0] + e[1] + e[2] - 1.9 - Math.min(...e)) * 0.009; const k = wob(v.x, v.y, v.z) * 0.0055; const top = e[1] > 0.99;
    p.setXYZ(i, v.x - Math.sign(v.x) * (edge + (e[0] > 0.9 ? 0.004 : 0)) + (e[0] > 0.99 ? k : 0), v.y - Math.sign(v.y) * edge * 0.6 + (top ? k * 0.15 : 0), v.z - Math.sign(v.z) * edge + (e[2] > 0.99 ? k * 1.5 : 0)); }
  g.computeVertexNormals(); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * w * 1.6 + seed * 0.37, uv.getY(i) * h * 1.6 + seed * 0.21);
  return g;
}

export default function stones(kit, id) {
  const w = world({ fov: 24, sun: [-3, 4.2, 3.4], reach: 1.5, power: 3.1, small: kit.small, map: 1024 }); w.key.shadow.radius = 2.4;
  const flat = id < 3;
  const cam = orbit(w.camera, { yaw: 0.6, pitch: flat ? 0.62 : 0.4, dist: flat ? 4.7 : 4.9, look: [0, flat ? -0.05 : 0.27, 0], sway: 0.35, drift: 0 });
  const root = new Group(); w.scene.add(root); const rnd = seeded(id * 9 + 4); const mat = surfaceMaterial(kit, 'stone', '#fff', { scale: 1.1, bump: 1.1 });
  const R = 0.8; const parts = { tick() {} };
  // Every model stands on a dark round base with a brass rim
  const base = new Mesh(new CylinderGeometry(1.2, 1.2, 0.05, 96), plain('#1d1a17', 0.55, 0.3)); base.position.y = -0.15; base.receiveShadow = true; const rim = new Mesh(new CylinderGeometry(1.212, 1.212, 0.014, 96, 1, true), BRASS()); rim.material.side = DoubleSide; rim.material.emissive.set('#8a6420'); rim.material.emissiveIntensity = 0.7; rim.position.y = -0.135; root.add(base, rim);
  const tray = (polys, tones, u, opt = {}) => { const s = new Surface(polys.map(({ poly, t }) => ({ poly: cutRect(poly, -R, -R, R, R), t })).filter((p) => p.poly.length > 2).map((p) => ({ ...p, color: tones[p.t][Math.floor(rnd() * tones[p.t].length)] })), mat, { h: 0.11, bevel: 0.01, gap: 0.012, seed: 3, shade: 0.62, ...opt }); root.add(s, ground(kit, 'sand', '#a78c5c', R * 2 - 0.02, R * 2 - 0.02, -0.022, { scale: 1 })); return s; };
  if (id === 0) {
    const c = 0.4, a = 0.115, list = [];
    for (let i = -2; i < 3; i += 1) for (let j = -2; j < 3; j += 1) { const [x, z] = [i * c * 2 / 1.0 * 0.5 * 2 / 2 * 2, j * c * 2 / 2 * 2]; const cx = x * 0.5, cz = z * 0.5, h = c / 2; list.push({ poly: [[cx + a, cz], [cx, cz + a], [cx - a, cz], [cx, cz - a]], t: 0 }); for (const [p, q] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) list.push({ poly: [[cx + p * a, cz], [cx + p * h, cz], [cx + p * h, cz + q * h], [cx, cz + q * h], [cx, cz + q * a]], t: 1 + (Math.abs(i + j + (p > 0) + (q > 0)) % 2) }); }
    tray(list, [['#e0cfae', '#d8c4a0'], ['#8f6a4c', '#7d5b41', '#a07a58'], ['#55524f', '#625c56', '#6d5a4c']], c);
  } else if (id === 1) {
    const c = 0.42, b = 0.092, list = []; const n = 3;
    for (let i = -n; i < n; i += 1) for (let j = -n; j < n; j += 1) { const x = i * c + c / 2, z = j * c + c / 2; list.push({ poly: [[x, z], [x + b, z - b], [x + c - b, z - b], [x + c, z], [x + c - b, z + b], [x + b, z + b]], t: 0 }, { poly: [[x, z], [x + b, z + b], [x + b, z + c - b], [x, z + c], [x - b, z + c - b], [x - b, z + b]], t: 0 }, { poly: rect(x + b, z + b, c - 2 * b, c - 2 * b), t: 1 }); }
    tray(list, [['#8c5440', '#7a4a3a', '#6b4a40', '#9a6248'], ['#c08a63', '#cc9a72']], c);
  } else if (id === 2) {
    const s = new Shape(); s.moveTo(-R, -R); s.lineTo(R, -R); s.lineTo(R, R); s.lineTo(-R, R); const n = 7, cell = (R * 2) / n, h = cell * 0.31, k = cell * 0.1; const cells = [];
    for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) { const x = -R + cell * (i + 0.5), y = -R + cell * (j + 0.5); cells.push([x, y]); const p = new Path(); p.moveTo(x - h + k, y - h); p.lineTo(x + h - k, y - h); p.lineTo(x + h, y - h + k); p.lineTo(x + h, y + h - k); p.lineTo(x + h - k, y + h); p.lineTo(x - h + k, y + h); p.lineTo(x - h, y + h - k); p.lineTo(x - h, y - h + k); p.closePath(); s.holes.push(p); }
    const g = new ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelOffset: -0.012, bevelSegments: 3 }); g.rotateX(-Math.PI / 2); const m = new Mesh(g, surfaceMaterial(kit, 'concrete', '#c9c1b0', { vertex: false, scale: 1, bump: 1.2 })); m.position.y = -0.102; m.castShadow = m.receiveShadow = true; root.add(m, ground(kit, 'soil', '#4a3a2a', R * 2 - 0.03, R * 2 - 0.03, -0.05, { scale: 1 }));
    const g2 = grass(kit, 1500, (r) => { const [x, z] = cells[Math.floor(r() * cells.length)]; return [x + (r() - 0.5) * h * 1.05, -0.05, z + (r() - 0.5) * h * 1.05]; }, { tall: 0.062, tint: ['#64803a', '#7b9444', '#536b30'] }); root.add(g2); parts.tick = (t) => { g2.userData.wind.value = t; };
  } else if (id === 3) {
    const tones = ['#8a7a68', '#766657', '#9c8b76', '#6a5d52', '#a59177']; const H = 0.13, half = 0.62; let q = 1;
    for (let c = 0; c < 4; c += 1) for (let side = 0; side < 4; side += 1) { const g = new Group(); g.rotation.y = (side * Math.PI) / 2; let x = -half + (c % 2 ? 0.2 : 0); const end = half + (c % 2 ? 0 : -0.2) + (c % 2 ? 0 : 0); while (x < end - 0.02) { const l = Math.min(end - x, 0.24 + rnd() * 0.16); const lw = end - x - l < 0.12 ? end - x : l; const b = new Mesh(split(lw - 0.008, H - 0.006, 0.2, q += 1), surfaceMaterial(kit, 'stone', tones[Math.floor(rnd() * 5)], { vertex: false, bump: 1.5 })); b.position.set(x + lw / 2, -0.125 + H * (c + 0.5), half - 0.1); b.castShadow = b.receiveShadow = true; g.add(b); x += lw; } root.add(g); }
    const cap = new Surface([rect(-0.69, -0.69, 0.98, 0.3), rect(0.29 - 0.0, -0.69, 0.4, 0.98 - 0.0), rect(-0.29, 0.39, 0.98, 0.3), rect(-0.69, -0.39, 0.3, 1.08)].map((poly, i) => ({ poly: i === 1 ? rect(0.39, -0.69, 0.3, 1.08) : i === 0 ? rect(-0.69, -0.69, 1.08, 0.3) : i === 2 ? rect(-0.39, 0.39, 1.08, 0.3) : poly, color: '#c4b69c' })), mat, { h: 0.06, bevel: 0.012, gap: 0.01, shade: 0.8 }); cap.items.forEach((i) => { i.y = -0.125 + H * 4 + 0.06; }); cap.flush(); root.add(cap);
    const pit = ground(kit, 'soil', '#1d1916', 0.8, 0.8, 0.28); root.add(pit); const f = flame(0.52); f.position.set(0, 0.62, 0); const f2 = flame(0.36); f2.position.set(0.12, 0.54, 0.08); const l = lamp(0, 0.72, 0, 3, 3.4, '#ff8a38'); root.add(f, f2, l, glow(1.7, 0, 0.6, 0, '#ff8a3a', 0.28)); parts.tick = (t) => { f.userData.tick(t); f2.userData.tick(t * 1.13 + 4); l.intensity = 2.7 + Math.sin(t * 11) * 0.35 + Math.sin(t * 17) * 0.35; };
  } else {
    const tones = ['#c3a57c', '#b08f66', '#cfb48c', '#a3835d']; const H = 0.135; let q = 40;
    for (let c = 0; c < 4; c += 1) { const rad = 1.5 - c * 0.022, n = 9, step = 0.142; for (let i = 0; i < n + (c % 2); i += 1) { const a = (i - (n - 1 + (c % 2)) / 2) * step; if (Math.abs(a) > 0.63) continue; const b = new Mesh(split(0.208, H - 0.005, 0.2, q += 1), surfaceMaterial(kit, 'stone', tones[Math.floor(rnd() * 4)], { vertex: false, bump: 1.6 })); b.position.set(Math.sin(a) * rad, -0.125 + H * (c + 0.5), Math.cos(a) * rad - 1.02); b.rotation.y = a; b.castShadow = b.receiveShadow = true; root.add(b); } }
    const s = new Shape(); s.moveTo(-0.84, 0.1); for (let i = 0; i <= 16; i += 1) { const a = -0.62 + (i / 16) * 1.24; s.lineTo(Math.sin(a) * 1.36, -(Math.cos(a) * 1.36 - 1.02)); } s.lineTo(0.84, 0.1); s.lineTo(0.5, 0.7); s.lineTo(-0.5, 0.7);
    const g = new ExtrudeGeometry(s, { depth: 0.52, bevelEnabled: false }); g.rotateX(-Math.PI / 2); const m = new Mesh(g, surfaceMaterial(kit, 'soil', '#4d3a2a', { vertex: false, bump: 1.6 })); m.position.y = -0.125; m.castShadow = m.receiveShadow = true; root.add(m);
    const y = 0.4; root.add(foliage([{ x: -0.5, y: y + 0.1, z: 0.02, r: 0.17, color: '#5b7040' }, { x: 0.52, y: y + 0.1, z: 0, r: 0.18, color: '#5b7040' }, { x: 0.05, y: y + 0.12, z: -0.25, r: 0.22, color: '#4c5f38' }, { x: -0.2, y: y + 0.05, z: 0.16, r: 0.1, color: '#7f8c4c' }, { x: 0.24, y: y + 0.05, z: 0.17, r: 0.1, color: '#7f8c4c' }], { density: 1500, leaf: 0.05, wide: 0.34 }), foliage([{ x: -0.5, y: y + 0.14, z: 0.04, r: 0.19, color: '#b86a92' }, { x: 0.52, y: y + 0.14, z: 0.02, r: 0.2, color: '#d6a03c' }], { density: 260, leaf: 0.036, wide: 0.6, seed: 9 }), spray([{ x: 0.02, y, z: -0.08, t: 0.46, color: '#b99e62' }, { x: -0.26, y, z: -0.22, t: 0.4, color: '#7d8a52' }, { x: 0.3, y, z: -0.24, t: 0.42, color: '#7d8a52' }], { count: 70 }));
  }
  let spin = 0;
  return {
    scene: w.scene, camera: w.camera, moving: true,
    size(cw, ch) { cam.fit = clamp(1.36 / (cw / ch), 0.95, 1.35); },
    // It turns slowly, more slowly under the pointer; the wall turns only to and fro, so its back stays out of sight
    update(t, dt, p, still) { cam(t, dt, p, still); spin += dt * (p.tx || p.ty ? 0.08 : 0.2); root.rotation.y = id === 4 ? -0.35 + Math.sin(spin * 1.6) * 0.42 : spin; parts.tick(still ? 1.7 : t); },
  };
}
