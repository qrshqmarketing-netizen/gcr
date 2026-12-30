// What the Landscape & Hardscape page's scenes are built from (owner, December 30 2026): planting, stonework, a pergola, an outdoor kitchen, a fire pit and the back of a house.
// Units are about a metre, y is up, everything stands at its own foot. The engine and the basic shapes come from ../pavers, furniture from ../remodel.
import { AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, ShaderMaterial, SphereGeometry, SRGBColorSpace, Vector3 } from 'three';
import { BRASS, Surface, block, bulb, clamp, cut, foliage, glow, grass, lamp, mix, near, orbit, outBack, plain, prism, rect, rocks, seeded, smooth, spray, surfaceMaterial, world } from '../pavers/kit';
import * as F from '../remodel/parts';

export { AdditiveBlending, BRASS, Color, F, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Surface, Vector3, block, bulb, clamp, cut, foliage, glow, grass, lamp, mix, near, orbit, outBack, plain, prism, rect, rocks, seeded, smooth, spray, surfaceMaterial, world };
export const STONES = { limestone: ['#d9cdb6', '#cfc2a9', '#e0d5c0', '#c8baa0'], slate: ['#6f7a80', '#7c868b', '#646e74', '#889195'], terracotta: ['#b9785a', '#c58668', '#ab6c50', '#cf9478'] };
export const GREEN = ['#64793a', '#76893f', '#55692f', '#869548'];
const { B, group, at, cyl, bar, pipe, soft, lathe, V } = F;
const P = new Vector3(), Q = new Quaternion(), S = new Vector3(), M = new Matrix4(), E = new Euler(), C = new Color();
export const live = (o) => { o.userData.live = true; return o; };
export const round = (x0, z0, x1, z1, r, n = 6) => { const p = []; for (const [cx, cz, a] of [[x1 - r, z0 + r, -Math.PI / 2], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, Math.PI / 2], [x0 + r, z0 + r, Math.PI]]) for (let i = 0; i <= n; i += 1) { const b = a + (i / n) * Math.PI / 2; p.push([cx + Math.cos(b) * r, cz + Math.sin(b) * r]); } return p; };
export const slab = (poly, h, m, y = 0, o = {}) => { const s = new Mesh(prism(poly, { h, bevel: 0.012, scale: m.userData?.scale ?? 1, bottom: true, shade: 0.85, ...o }), m); s.position.y = y; s.castShadow = s.receiveShadow = true; return s; };
export const day = (kit, { fov = 26, sun = [-6.5, 8.2, 5.2], reach = 8.4, power = 3.5 } = {}) => { const w = world({ fov, sun, reach, power, sky: 1.05, small: kit.small, map: 4096, color: '#fff0d2' }); w.scene.environmentIntensity = 0.6; w.key.shadow.intensity = 0.84; w.key.shadow.radius = 2.4; w.sky = w.scene.children.find((o) => o.isHemisphereLight); return w; };

/* ---------- Planting ---------- */
const inst = (g, m, n, shadow = true) => { const o = new InstancedMesh(g, m, n); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const geo = (pos, nor) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); if (nor) g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); else g.computeVertexNormals(); return g; };
const leafMat = (r = 0.62) => new MeshStandardMaterial({ color: '#fff', roughness: r, side: DoubleSide });
const bark = (kit, c) => surfaceMaterial(kit, 'wood', c, { scale: 1.6, bump: 2.2, roughness: 1 });

// An olive: a few leaning trunks, airy heads of small gray-green leaves
export function olive(kit, h = 2.7, seed = 3, { color = '#94a07a', leaf = 0.085, full = 1 } = {}) {
  const r = seeded(seed), g = new Group(), m = bark(kit, '#7d6a56'), wood = new Group(), heads = [];
  const n = 3; for (let i = 0; i < n; i += 1) { const a = (i / n) * 6.28 + r(), l = 0.2 + r() * 0.14, top = [Math.cos(a) * h * l, h * 0.56, Math.sin(a) * h * l];
    wood.add(pipe([[Math.cos(a) * 0.05, -0.05, Math.sin(a) * 0.05], [Math.cos(a) * 0.1, h * 0.18, Math.sin(a) * 0.13], [top[0] * 0.55, h * 0.36, top[2] * 0.7], top], 0.05 * (h / 2.7), m, 20, 0.5));
    for (let k = 0; k < 6; k += 1) { const b = a + (r() - 0.5) * 2.6, d = h * (0.12 + r() * 0.22), y = h * (0.6 + r() * 0.36), q = [top[0] * 0.6 + Math.cos(b) * d, y, top[2] * 0.6 + Math.sin(b) * d]; if (k < 4) wood.add(bar([top[0] * 0.75, h * 0.44, top[2] * 0.8], q, 0.014, m, 6)); heads.push({ x: q[0], y: q[1], z: q[2], r: h * (0.1 + r() * 0.055), flat: 0.8, color: [color, '#86936c', '#a3ad88', '#7b8a62'][Math.floor(r() * 4)] }); } }
  g.add(F.fuse(wood), foliage(heads, { seed, density: (kit.small ? 420 : 760) * full, leaf, wide: 0.17, roughness: 0.55 })); return live(g);
}
// A date palm: ringed trunk, long feathered fronds
function frond(L = 1.5) {
  const pos = [], at3 = (t) => [0, L * (0.42 * t - 0.78 * t * t), L * t * (1 - 0.14 * t)], n = 24;
  for (let i = 0; i < n; i += 1) { const t = 0.1 + (0.9 * i) / n, p = at3(t), p2 = at3(t + 0.03), l = L * (0.07 + 0.26 * Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.06)) ** 0.8), w = 0.02 * L;
    for (const s of [-1, 1]) { const tip = [s * l * 0.86, p[1] + l * (0.12 - 0.5 * t), p[2] + l * 0.62], mid = [s * l * 0.42, p[1] + l * 0.16, p[2] + l * 0.26 + w]; pos.push(...p, ...mid, ...tip, ...p, ...p2, ...mid); } }
  for (let i = 0; i < 10; i += 1) { const a = at3(i / 10), b = at3((i + 1) / 10), w = 0.016 * L * (1.1 - i / 10); pos.push(-w, a[1], a[2], w, a[1], a[2], 0, b[1], b[2]); }
  return geo(pos);
}
export function palm(kit, h = 4.2, seed = 4) {
  const r = seeded(seed), g = new Group(), trunk = new Group(), m = bark(kit, '#9a7d5d'), n = Math.round(h * 8), X = (y) => 0.18 * (y / h) ** 2;
  for (let i = 0; i < n; i += 1) { const y = (i / n) * h; trunk.add(cyl(0.105 - 0.025 * (y / h), 0.125 - 0.025 * (y / h), h / n + 0.012, m, X(y), y, 0, 12)); }
  trunk.add(F.ball(0.17, bark(kit, '#7f6a3f'), X(h), h, 0)); g.add(F.fuse(trunk));
  const k = 46, f = inst(frond(), leafMat(0.5), k);
  for (let i = 0; i < k; i += 1) { const u = i / k, a = i * 2.39996; f.setMatrixAt(i, M.compose(P.set(X(h), h + 0.1 - u * 0.12, 0), Q.setFromEuler(E.set(-1.15 + u * 1.75 + (r() - 0.5) * 0.12, a, (r() - 0.5) * 0.3, 'YXZ')), S.setScalar(0.82 + r() * 0.3 - (u < 0.15 ? 0.25 : 0)))); f.setColorAt(i, C.set(u > 0.88 ? '#a39a5a' : ['#66803f', '#75904a', '#587238'][i % 3]).multiplyScalar(0.8 + r() * 0.4)); }
  E.order = 'XYZ'; g.add(f); return live(g);
}
export function cypress(kit, h = 3.2, seed = 6) { const r = seeded(seed), l = [], n = Math.round(h * 5); for (let i = 0; i < n; i += 1) { const t = i / n, w = 0.3 * Math.sin(Math.PI * (0.16 + 0.82 * t)) ** 0.75; l.push({ x: (r() - 0.5) * 0.06, y: 0.18 + t * h * 0.95, z: (r() - 0.5) * 0.06, r: 0.07 + w, color: ['#6d8a52', '#7b985c', '#5f7c47'][i % 3] }); } const core = cyl(0.05, 0.2, h * 0.88, plain('#33452a', 1), 0, 0.05, 0, 10); return live(group(core, foliage(l, { seed, density: kit.small ? 500 : 900, leaf: 0.075, wide: 0.2 }))); }
// Clipped balls, loose shrubs, a hedge: [{ x, z, s, kind, color }]
export function shrubs(kit, list, seed = 3) {
  const r = seeded(seed), l = [], core = new Group(), dark = plain('#3a4d26', 1), bloom = [];
  for (const { x, z, s, kind = 'ball', color, flower } of list) {
    if (kind === 'ball') { l.push({ x, y: s * 0.86, z, r: s, n: 1.9, s: 0.72, color: color ?? '#8fa95c' }); core.add(F.ball(s * 0.86, dark, x, s * 0.86, z)); }
    else for (let i = 0; i < 6; i += 1) { const q = { x: x + (r() - 0.5) * s * 1.5, y: s * (0.4 + r() * 0.7), z: z + (r() - 0.5) * s * 1.5, r: s * (0.36 + r() * 0.24), color: color ?? ['#86a058', '#94ad62', '#76914b'][i % 3] }; l.push(q); if (flower) bloom.push({ ...q, r: q.r * 1.16, color: flower, n: 0.9, s: 0.8 }); }
  }
  const g = new Group(); g.add(foliage(l, { seed, density: kit.small ? 700 : 1250, leaf: 0.06, wide: 0.42 })); if (bloom.length) g.add(foliage(bloom, { seed: seed + 5, density: kit.small ? 700 : 1100, leaf: 0.05, wide: 0.7, roughness: 0.75 })); if (core.children.length) g.add(F.fuse(core)); return live(g);
}
// Agaves: thick blue-green blades in a spiral
export function agaves(list, seed = 5) {
  const r = seeded(seed), pos = [], n = 7, w = (t) => 0.105 * Math.sin(Math.PI * Math.min(1, 0.22 + 0.78 * t)) ** 0.8, c = (t) => [t * (0.55 + 0.25 * t), t]; for (let i = 0; i < n; i += 1) { const a = i / n, b = (i + 1) / n, [ya, za] = c(a), [yb, zb] = c(b), wa = w(a), wb = i === n - 1 ? 0 : w(b); for (const s of [-1, 1]) pos.push(0, ya - 0.03, za, s * wa, ya + 0.02, za, s * wb, yb + 0.02, zb, 0, ya - 0.03, za, s * wb, yb + 0.02, zb, 0, yb - 0.03, zb); }
  const k = 30, m = inst(geo(pos), leafMat(0.42), list.length * k); list.forEach(({ x, z, s, y = 0 }, j) => { for (let i = 0; i < k; i += 1) { const u = i / k, q = s * (0.55 + 0.5 * u); m.setMatrixAt(j * k + i, M.compose(P.set(x, y + 0.03, z), Q.setFromEuler(E.set(-0.95 + u * 1.12, i * 2.39996 + j, 0, 'YXZ')), S.set(q, q, q))); m.setColorAt(j * k + i, C.set('#8fae9f').multiplyScalar(0.62 + u * 0.35 + r() * 0.12)); } }); E.order = 'XYZ'; return live(group(m));
}
// Lavender: gray-green stems with violet heads
export function lavender(kit, list, seed = 8) {
  const r = seeded(seed), k = kit.small ? 34 : 60, heads = inst(new SphereGeometry(1, 6, 5), leafMat(0.8), list.length * k), stems = spray(list.map((q) => ({ ...q, t: (q.s ?? 0.34) * 0.95, color: '#8b9874' })), { seed, count: k });
  list.forEach(({ x, z, y = 0, s = 0.34 }, j) => { for (let i = 0; i < k; i += 1) { const a = r() * 6.28, d = Math.sqrt(r()) * s * 0.85, h = s * (1.12 - (d / s) ** 2 * 0.5) * (0.85 + r() * 0.25); heads.setMatrixAt(j * k + i, M.compose(P.set(x + Math.cos(a) * d, y + h, z + Math.sin(a) * d), Q.setFromEuler(E.set(Math.sin(a) * d * 0.9, 0, -Math.cos(a) * d * 0.9)), S.set(0.013, 0.05 + r() * 0.025, 0.013))); heads.setColorAt(j * k + i, C.set(['#8b72bd', '#7a61ad', '#a58bd0'][i % 3]).multiplyScalar(0.85 + r() * 0.4)); } });
  return live(group(stems, heads));
}
export const feather = (kit, list, seed = 4) => live(group(spray(list.map((q) => ({ ...q, t: q.s, color: q.color ?? '#cdb37c' })), { seed, count: kit.small ? 60 : 110 })));

/* ---------- Stone ---------- */
// Dry-stacked ledge stone over a w × h face, its foot at y = 0, facing +z
export function ledge(kit, w, h, { seed = 4, colors = ['#b3a48c', '#9d8f7a', '#c4b69e', '#8c8172', '#a89a84'], d = 0.1, cap } = {}) {
  const r = seeded(seed), g = new Group(), mats = colors.map((c) => surfaceMaterial(kit, 'rock', c, { scale: 1.3, bump: 0.7 })); let y = 0;
  while (y < h - 0.02) { const q = Math.min(h - y, 0.06 + r() * 0.055); let x = -w / 2; while (x < w / 2 - 0.01) { const l = Math.min(w / 2 - x, 0.16 + r() * 0.34); g.add(block(l - 0.006, q - 0.005, d + r() * 0.035, mats[Math.floor(r() * mats.length)], x + l / 2, y, 0, { off: [r(), r()], bevel: 0.008 })); x += l; } y += q; }
  if (cap) g.add(block(w + 0.05, 0.05, d + 0.14, cap, 0, h, 0, { bevel: 0.01 })); return F.fuse(g);
}
// Stones that fall into place one after another: run(k) for k from 0 to 1. `order` gives each a time from 0 to 1
export function laid(list, mat, opt, order, drop = 0.7) {
  const m = new Surface(list, mat, opt); let lo = Infinity, hi = -Infinity; m.items.forEach((i) => { i.wait = order(i); lo = Math.min(lo, i.wait); hi = Math.max(hi, i.wait); i.top = i.lift ?? 0; }); m.items.forEach((i) => { i.wait = (i.wait - lo) / (hi - lo || 1); }); let was = -1;
  m.userData.run = (k) => { if (k === was) return; was = k; const q = k * 1.35; for (const i of m.items) { const e = clamp((q - i.wait) / 0.3), b = outBack(e); i.y = i.top + (1 - b) * drop; i.s = e <= 0 ? 0 : 0.7 + 0.3 * smooth(0, 0.6, e); i.rx = (1 - smooth(0, 0.9, e)) * (i.k - 0.5) * 0.8; i.rz = (1 - smooth(0, 0.9, e)) * (0.5 - i.k) * 0.7; } m.visible = k > 0; m.flush(); };
  m.userData.dye = (tones, kk) => { for (const i of m.items) m.tintToward(i, C.set(tones[i.tone % tones.length]), kk); }; m.userData.live = true; return m;
}

/* ---------- Fire and water ---------- */
export function flame(size = 0.5) {
  const u = { t: { value: 0 }, a: { value: 1 } };
  const m = new Mesh(new PlaneGeometry(size, size * 1.5), new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: 'varying vec2 v;void main(){v=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 r=normalize(cross(up,vec3(0.,0.,1.)));gl_Position=projectionMatrix*(c+vec4(r*position.x+up*(position.y),0.));}',
    fragmentShader: `varying vec2 v;uniform float t,a;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}void main(){vec2 p=vec2((v.x-.5)*2.,v.y);p.x+=(f(vec2(p.x*2.,p.y*2.-t*1.9))-.5)*.75*p.y;float w=mix(.78,.06,pow(p.y,.7));float k=1.-smoothstep(w*.25,w,abs(p.x));
k*=smoothstep(.0,.08,p.y)*(1.-smoothstep(.35,1.,p.y+(f(vec2(p.x*3.,p.y*3.-t*2.6))-.5)*.7));vec3 c=mix(vec3(1.,.26,.04),vec3(1.,.78,.34),k);gl_FragColor=vec4(c*k*1.7*a,k*a);}` }));
  m.renderOrder = 5; m.userData = { tick: (t, a = 1) => { u.t.value = t; u.a.value = a; }, live: true }; return m;
}
// A bright line along a path that can draw itself (run(k)) and carry pulses (tick(t))
export function trail(pts, r = 0.02, color = '#ffc65c', { pulse = 0, n = 120, tension = 0.3, top = false } = {}) {
  const g = F.pipe(pts, r, plain(color), n, tension), u = { k: { value: 1 }, t: { value: 0 }, a: { value: 1 }, c: { value: new Color(color) }, p: { value: pulse } };
  g.material.dispose(); g.geometry.setAttribute('along', new BufferAttribute(new Float32Array(g.geometry.attributes.position.count).map((_, i) => Math.floor(i / 11) / n), 1));
  g.material = new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: !top, vertexShader: 'attribute float along;varying float s;void main(){s=along;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float s;uniform float k,t,a,p;uniform vec3 c;void main(){if(s>k)discard;float q=p>0.?pow(.5+.5*cos(6.2832*(t*.35*p-s*p)),2.):0.;gl_FragColor=vec4(c*(1.+q*1.4),a*(p>0.?.35+.65*q:1.));\n#include <colorspace_fragment>\n}' });
  g.castShadow = g.receiveShadow = false; g.renderOrder = top ? 8 : 3; g.userData = { live: true, run: (k, a = 1) => { u.k.value = k; u.a.value = a; g.visible = k > 0.002 && a > 0.01; }, tick: (t) => { u.t.value = t; } }; return g;
}

/* ---------- The house's back wall with its glass doors; night(k) lights the rooms ---------- */
function interior(w, h) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round((1024 * h) / w); const g = c.getContext('2d'), H = c.height, W = 1024, q = g.createLinearGradient(0, 0, 0, H); [[0, '#c08a4d'], [0.2, '#e2ad68'], [0.62, '#cf9656'], [0.8, '#8a5a30'], [1, '#6d4526']].forEach(([a, b]) => q.addColorStop(a, b)); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.fillStyle = '#7d5330'; g.fillRect(0, H * 0.8, W, H * 0.2); for (let i = 0; i < 9; i += 1) { g.fillStyle = `rgba(255,214,150,${0.05 + (i % 3) * 0.03})`; g.fillRect(i * 118, H * 0.8, 3, H * 0.2); }
  g.fillStyle = '#6a4529'; g.fillRect(40, H * 0.2, 230, H * 0.6); g.fillStyle = '#f7d79d'; for (let i = 0; i < 4; i += 1) g.fillRect(54, H * (0.24 + i * 0.135), 202, H * 0.1); ['#7d3f2c', '#3f4f55', '#b98a4a', '#5c5a3c', '#8d5a3a'].forEach((k, i) => { for (let s = 0; s < 4; s += 1) { g.fillStyle = k; g.fillRect(62 + i * 36 + s * 9, H * (0.27 + s * 0.135), 13 + i, H * 0.07); } });
  g.fillStyle = '#efe2c9'; g.beginPath(); g.roundRect(360, H * 0.6, 330, H * 0.22, 22); g.fill(); g.fillStyle = '#d9c6a4'; g.beginPath(); g.roundRect(350, H * 0.68, 350, H * 0.15, 18); g.fill(); g.fillStyle = '#5b3d26'; g.fillRect(760, H * 0.6, 220, H * 0.05); g.fillRect(780, H * 0.64, 10, H * 0.18); g.fillRect(950, H * 0.64, 10, H * 0.18);
  g.fillStyle = '#3e3227'; g.fillRect(440, H * 0.26, 170, H * 0.2); g.fillStyle = '#b8894f'; g.fillRect(452, H * 0.28, 146, H * 0.16); for (const [x, y, s] of [[870, 0.3, 90], [320, 0.44, 60], [820, 0.32, 46]]) { const l = g.createRadialGradient(x, H * y, 2, x, H * y, s * 2.6); l.addColorStop(0, 'rgba(255,246,218,.95)'); l.addColorStop(0.25, 'rgba(255,222,160,.5)'); l.addColorStop(1, 'rgba(255,205,130,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}
function skyGlass(w, h) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round((512 * h) / w); const g = c.getContext('2d'), H = c.height, q = g.createLinearGradient(0, 0, 0, H); [[0, '#8fb4cf'], [0.5, '#cfe0e8'], [0.76, '#eef0e6'], [0.8, '#a9b88c'], [1, '#8b9c6c']].forEach(([a, b]) => q.addColorStop(a, b)); g.fillStyle = q; g.fillRect(0, 0, 512, H); const r = seeded(7); g.filter = 'blur(3px)'; for (let i = 0; i < 26; i += 1) { g.fillStyle = `rgba(${120 + r() * 40},${146 + r() * 36},${100 + r() * 20},.8)`; g.beginPath(); g.arc(r() * 512, H * (0.79 + r() * 0.04), 10 + r() * 17, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.34)'; for (let i = 0; i < 5; i += 1) { g.beginPath(); g.ellipse(r() * 512, H * (0.12 + r() * 0.24), 70, 9, 0, 0, 7); g.fill(); } const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
export function house(kit, { x0 = -4.3, x1 = 4.5, d = 2.3, H = 2.85, glass = [-1.7, 2.6] } = {}) {
  const g = new Group(), still = new Group(), white = surfaceMaterial(kit, 'stucco', '#eee6d8', { scale: 0.6, bump: 0.7 }), dark = plain('#2b2723', 0.45, 0.6), wood = surfaceMaterial(kit, 'wood', '#a87a50', { scale: 0.6 }), roof = surfaceMaterial(kit, 'concrete', '#d9d3c7', { scale: 0.5, bump: 0.4 }), [a, b] = glass, h = 2.42, w = b - a;
  const wall = (l, r, y0, y1, m = white, dep = d) => still.add(block(r - l, y1 - y0, dep, m, (l + r) / 2, y0, -dep / 2, { bevel: 0.004 }));
  wall(x0, a - 0.95, 0, H); wall(b, x1, 0, H); wall(a, b, h, H); wall(a, b, 0, h, dark, 0.02); still.children.at(-1).position.z = -0.62; still.add(block(w, 0.03, 0.6, wood, (a + b) / 2, 0, -0.32));
  for (let i = 0; i < 10; i += 1) still.add(block(0.09, H, d - 0.02, wood, a - 0.9 + i * 0.0945, 0, -d / 2 - 0.02 + (i % 2) * 0.015, { off: [i * 0.37, i * 0.13], bevel: 0.006 })); // a bay of upright cedar beside the glass
  // the roof: a thin plane reaching out over the doors, cedar underneath
  still.add(block(x1 - x0 + 0.5, 0.05, d + 1.0, wood, (x0 + x1) / 2, H, -d / 2 + 0.32), block(x1 - x0 + 0.56, 0.17, d + 1.06, dark, (x0 + x1) / 2, H + 0.05, -d / 2 + 0.32, { bevel: 0.01 }), block(x1 - x0 + 0.4, 0.02, d + 0.9, roof, (x0 + x1) / 2, H + 0.215, -d / 2 + 0.32));
  const inside = new MeshBasicMaterial({ map: interior(w, h) }); inside.userData.own = true; const back = new Mesh(new PlaneGeometry(w, h), inside); back.position.set((a + b) / 2, h / 2, -0.4); const sky = new MeshBasicMaterial({ map: skyGlass(w, h), transparent: true, opacity: 0.84, depthWrite: false }); sky.userData.own = true; const pane = new Mesh(new PlaneGeometry(w, h), sky); pane.position.set((a + b) / 2, h / 2, -0.06); pane.renderOrder = 2;
  for (let i = 0; i <= 4; i += 1) still.add(block(i % 4 ? 0.055 : 0.08, h, 0.09, dark, a + (w * i) / 4, 0, -0.04)); still.add(block(w, 0.07, 0.1, dark, (a + b) / 2, h - 0.07, -0.04), block(w, 0.04, 0.12, dark, (a + b) / 2, 0, -0.03));
  // a long low window in the white wall
  const wx = (b + x1) / 2, win = back.clone(); win.scale.set(0.24, 0.34, 1); win.position.set(wx, 1.52, 0.012); const wsky = pane.clone(); wsky.scale.copy(win.scale); wsky.position.set(wx, 1.52, 0.02); still.add(block(w * 0.24 + 0.1, h * 0.34 + 0.1, 0.04, dark, wx, 1.52 - h * 0.17 - 0.05, -0.012), block(0.04, h * 0.34, 0.06, dark, wx, 1.52 - h * 0.17, 0.02));
  const lights = [[a - 1.35, 1.75], [b + 0.32, 1.75]].map(([x, y]) => { const s = group(cyl(0.045, 0.045, 0.26, dark, 0, -0.13, 0.07), F.ball(0.03, bulb('#ffd9a0', 3), 0, -0.14, 0.07), F.ball(0.03, bulb('#ffd9a0', 3), 0, 0.14, 0.07)), q = glow(1.0, x, y - 0.18, 0.12, '#ffb765', 0.4); still.add(at(s, x, y, 0)); return q; });
  F.fuse(still); g.add(still, back, pane, win, wsky, ...lights); const warm = lamp((a + b) / 2, 1.3, 1.1, 0, 6.5, '#ffba70'); g.add(warm);
  g.userData.night = (k) => { inside.color.setScalar(0.5 + k * 0.62); sky.opacity = 0.84 - 0.74 * k; warm.intensity = k * 9; lights.forEach((l) => { l.material.opacity = k * 0.55; }); }; g.userData.night(0); return g;
}
