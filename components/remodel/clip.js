// The clipboard for our first visit. The words on the paper are the page's own (HTML), so the board is built to the size of its box and seen from
// straight above, at `UNIT` pixels a unit; the pen goes to every check box as it stands on the page and ticks it. Plays once.
import { CylinderGeometry, Group } from 'three';
import { clamp, plain, smooth, surfaceMaterial, world, mix, outBack } from '../pavers/kit';
import * as F from './parts';

const { B, at, group } = F; const UNIT = 220, P = Math.PI, FAR = 9;
export default function clip(kit) {
  const w = world({ fov: 30, sun: [-3, 5.4, -2.2], reach: 3.6, power: 2.3, sky: 0.55, small: kit.small, color: '#ffe6c6' }); w.scene.environmentIntensity = 0.62; const k = F.mats(kit); const root = new Group(); w.scene.add(root); const fixed = new Group(); w.scene.add(fixed);
  const slab = surfaceMaterial(kit, 'marble', '#5c544a', { scale: 0.3 }), sheetM = surfaceMaterial(kit, 'paper', '#f6f0e1', { scale: 1.6, bump: 0.35 }), edge = plain('#e2d8c0', 0.9), tickM = plain('#a8741c', 0.38, 0.35);
  const pen = group(); { const body = F.mesh(new CylinderGeometry(0.045, 0.036, 0.95, 28), plain('#1d2a33', 0.18, 0.4)); body.position.y = 0.67; const nib = F.mesh(new CylinderGeometry(0.034, 0.004, 0.2, 24), k.brass); nib.position.y = 0.1; const ring = F.mesh(new CylinderGeometry(0.047, 0.047, 0.045, 28), k.brass); ring.position.y = 0.52; const top = F.mesh(new CylinderGeometry(0.03, 0.045, 0.06, 28), k.brass); top.position.y = 1.17; pen.add(body, nib, ring, top, B(0.018, 0.36, 0.022, k.brass, 0.053, 0.78, 0)); } const holder = group(pen); pen.rotation.set(0.72, 0, -0.75); fixed.add(holder); const ticks = [];
  let W = 0, D = 0, boxes = [], clock = 0, rest = [0, 0]; const api = {
    scene: w.scene, camera: w.camera, moving: true, set() {},
    size(cw, ch, css) {
      const nw = css / UNIT, nd = (css * ch) / cw / UNIT; w.camera.fov = (2 * Math.atan(nd / 2 / FAR) * 180) / P; w.camera.position.set(0, FAR, 0.0001); w.camera.up.set(0, 0, -1); w.camera.lookAt(0, 0, 0); w.camera.updateProjectionMatrix(); if (Math.abs(nw - W) < 0.004 && Math.abs(nd - D) < 0.004) return; W = nw; D = nd; const lit = root.children.slice(); lit.forEach((o) => { o.traverse((q) => q.geometry?.dispose()); o.removeFromParent(); });
      const m = Math.min(0.24, W * 0.055), bw = W - m * 2, bd = D - m * 2, pw = bw - 0.24, pd = bd - 0.62; root.add(B(W + 2, 0.1, D + 2, slab, 0, -0.3, 0), F.soft(bw, 0.07, bd, k.walnut, 0, -0.085, 0, 0.034)); for (let i = 3; i > 0; i -= 1) root.add(at(group(B(pw, 0.004, pd, edge, 0, 0, 0, { bevel: 0.001 })), i * 0.006, -0.014 + (3 - i) * 0.004, 0.2 + i * 0.005, i * 0.003)); root.add(B(pw, 0.005, pd, sheetM, 0, -0.005, 0.2, { bevel: 0.001 }));
      const zt = -bd / 2 + 0.24; root.add(F.fuse(at(group(F.soft(1.05, 0.05, 0.3, k.brass, 0, 0, 0.05, 0.022), F.soft(0.46, 0.08, 0.2, k.brass, 0, 0, -0.1, 0.034), F.bar([-0.5, 0.075, 0.0], [0.5, 0.075, 0.0], 0.036, k.brass, 24), F.ball(0.044, k.brass, -0.5, 0.075, 0), F.ball(0.044, k.brass, 0.5, 0.075, 0), F.cyl(0.05, 0.05, 0.02, k.black, 0, 0.07, -0.13)), 0, 0, zt))); rest = [bw / 2 - 0.42, bd / 2 - 0.2];
      boxes = [];
    },
    // the check boxes, where the page has put them
    pins(cw, ch, el) { if (boxes.length) return; const b = el.getBoundingClientRect(); boxes = [...el.parentElement.querySelectorAll('[data-tick]')].map((q) => { const r = q.getBoundingClientRect(); return [(r.left + r.width / 2 - b.left - b.width / 2) / UNIT, (r.top + r.height / 2 - b.top - b.height / 2) / UNIT]; }); },
    update(t, dt, p, still) {
      while (ticks.length < boxes.length) { const o = F.tick(tickM, 0.1); fixed.add(o); ticks.push(o); } if (boxes.length) clock += dt; const c = still ? 99 : clock - 0.7, each = 1.15; let x = rest[0], z = rest[1], y = 0.02;
      ticks.forEach((o, i) => { const b = boxes[i]; if (!b) { o.visible = false; return; } o.position.set(b[0] - 0.005, 0.016, b[1]); const u = (c - i * each) / each; o.visible = u > 0.62; o.scale.setScalar(Math.max(0.001, 0.4 + 0.6 * outBack((u - 0.62) / 0.2))); }); const n = boxes.length;
      if (n && c > 0 && c < (n + 1) * each) { const i = Math.min(n, Math.floor(c / each)), u = c / each - i; const from = i ? boxes[i - 1] : rest, to = i < n ? boxes[i] : rest; const q = smooth(0, i < n ? 0.55 : 1, u); x = mix(from[0], to[0], q); z = mix(from[1], to[1], q); y = 0.02 + Math.sin(q * P) * 0.34; if (i < n && u > 0.55) { const s = clamp((u - 0.55) / 0.33); x += s < 0.35 ? mix(-0.05, -0.01, s / 0.35) : mix(-0.01, 0.07, (s - 0.35) / 0.65); z += s < 0.35 ? mix(-0.005, 0.042, s / 0.35) : mix(0.042, -0.06, (s - 0.35) / 0.65); } }
      const lie = n && c > 0 && c < (n + 1) * each ? 0 : 1; holder.userData.lie = holder.userData.lie === undefined || still ? lie : mix(holder.userData.lie, lie, 1 - Math.exp(-dt * 5)); const q = holder.userData.lie; holder.position.set(x, y + q * 0.03, z); pen.rotation.set(mix(0.72, 0.0, q), 0, mix(-0.75, -1.5, q)); holder.rotation.y = q * 0.95; api.moving = still || clock < 9 || q < 0.999;
    },
  }; return api;
}
