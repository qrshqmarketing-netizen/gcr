// Rooms, furniture and light for the 3D scenes of the Full Home Remodel page (owner, December 28 2026). Units are a metre, y is up, every piece
// stands at its own foot and looks toward +z. The engine and the basic shapes come from ../pavers (stage.js, kit.js).
import {
  CanvasTexture, SRGBColorSpace, BufferAttribute, BufferGeometry, CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry, DoubleSide, Group, LatheGeometry, MeshBasicMaterial, Matrix4, Mesh, MeshDepthMaterial,
  MeshPhysicalMaterial, MeshStandardMaterial, OrthographicCamera, PlaneGeometry, SphereGeometry, ShaderMaterial, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderTarget,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { block, bulb, foliage, glow, plain, seeded, surfaceMaterial } from '../pavers/kit';

export const V = (x, y, z) => new Vector3(x, y, z);
export const group = (...m) => { const g = new Group(); m.flat(9).forEach((o) => o && g.add(o)); return g; };
export const at = (o, x = 0, y = 0, z = 0, turn = 0) => { o.position.set(x, y, z); o.rotation.y = turn; return o; };

/* ---------- Materials, made once per scene ---------- */
export function mats(kit) {
  const s = (n, c, o) => surfaceMaterial(kit, n, c, o);
  return {
    oak: s('wood', '#b88a58', { scale: 0.55 }), floor: s('plank', '#c1925f', { scale: 0.62, bump: 0.7 }), walnut: s('wood', '#6d4d36', { scale: 0.5 }), walnutDark: s('wood', '#463224', { scale: 0.5 }), pine: s('wood', '#d0a468', { scale: 0.8 }),
    marble: s('marble', '#f3efe8', { scale: 0.42, bump: 0.1 }), slate: s('concrete', '#4a4a48', { scale: 0.7, bump: 0.4 }), linen: s('cloth', '#e3dacb', { scale: 1.1 }), sand: s('cloth', '#bfae93', { scale: 1.1 }), olive: s('cloth', '#6b6a4c', { scale: 1.1 }), ink: s('cloth', '#3d444a', { scale: 1.1 }),
    boucle: s('boucle', '#ece4d6', { scale: 1.3 }), rug: s('cloth', '#cfc4b0', { scale: 0.75, bump: 1.6 }), leather: s('leather', '#a4622f', { scale: 1.4 }), wall: s('plaster', '#e6dfd2', { scale: 0.4 }), zellige: s('zellige', '#e9e4d8', { scale: 1.05 }), tileGreen: s('zellige', '#6f7f68', { scale: 1.05 }),
    // what was there before
    oldWall: s('plaster', '#c2ac84', { scale: 0.4 }), oldOak: s('wood', '#b57a3e', { scale: 0.6 }), laminate: s('concrete', '#cdbf9f', { scale: 0.9, bump: 0.15 }), brown: s('leather', '#64493a', { scale: 1 }), oldRug: s('cloth', '#7c3f35', { scale: 0.7, bump: 1.6 }), carpet: s('boucle', '#a99a83', { scale: 1.1 }), card: s('paper', '#b98a56', { scale: 0.8 }), plaid: s('cloth', '#7d6a4b', { scale: 1.1 }),
    brass: plain('#cfa04c', 0.24, 1), black: plain('#1d1b19', 0.42, 0.55), steel: plain('#b9bcbd', 0.28, 0.9), white: plain('#f4f1ea', 0.16), ceramic: plain('#e8dfd0', 0.5), dark: plain('#171513', 0.8), glow: new MeshStandardMaterial({ color: '#ffe9c4', emissive: '#ffbf73', emissiveIntensity: 1, roughness: 0.6 }),
    glass: new MeshPhysicalMaterial({ color: '#dfeeee', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.17, side: DoubleSide, depthWrite: false }), water: plain('#a9c8cc', 0.04, 0.1), mirror: plain('#dfe6e6', 0.05, 1), books: ['#d8cbb2', '#a35f3a', '#3f4a50', '#c7a45c', '#7a7f66', '#efe8da', '#6b3b2c'].map((c) => plain(c, 0.8)),
  };
}

/* ---------- Shapes ---------- */
// Real-size texture coordinates from the side each face looks to
export function realUV(g, k = 1) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2), c = new Float32Array(p.count * 3).fill(1);
  for (let i = 0; i < p.count; i += 1) { const a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), d = Math.abs(n.getZ(i)); const [u, v] = a > b && a > d ? [p.getZ(i), p.getY(i)] : b > d ? [p.getX(i), p.getZ(i)] : [p.getX(i), p.getY(i)]; uv[i * 2] = u * k; uv[i * 2 + 1] = v * k; }
  g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setAttribute('color', new BufferAttribute(c, 3)); return g;
}
export const mesh = (g, m) => { const o = new Mesh(realUV(g, m.userData?.scale ?? 1), m); o.castShadow = o.receiveShadow = true; return o; };
export const B = (w, h, d, m, x = 0, y = 0, z = 0, o) => block(w, h, d, m, x, y, z, { bevel: Math.min(0.006, w / 5, d / 5), shade: 1, ...o });
export const soft = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.06) => { const o = mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), m); o.position.set(x, y + h / 2, z); return o; };
export const cyl = (r0, r1, h, m, x = 0, y = 0, z = 0, n = 28) => { const o = mesh(new CylinderGeometry(r1, r0, h, n), m); o.position.set(x, y + h / 2, z); return o; };
export const lathe = (pts, m, x = 0, y = 0, z = 0, n = 36) => { const o = mesh(new LatheGeometry(pts.map((p) => new Vector2(...p)), n), m); o.position.set(x, y, z); return o; };
export const ball = (r, m, x = 0, y = 0, z = 0) => { const o = mesh(new SphereGeometry(r, 24, 16), m); o.position.set(x, y, z); return o; };
export const bar = (a, b, r, m, n = 10) => { const A = V(...a), D = V(...b).sub(A), o = mesh(new CylinderGeometry(r, r, D.length(), n), m); o.position.copy(A).addScaledVector(D, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), D.normalize()); return o; };
export const pipe = (pts, r, m, n = 48, tension = 0) => mesh(new TubeGeometry(new CatmullRomCurve3(pts.map((p) => V(...p)), false, 'catmullrom', tension), n, r, 10), m);
// A run of straight pipe with soft elbows; grows with geometry.setDrawRange (run.userData.grow(k))
export function run(pts, r, m) {
  const c = []; const P = pts.map((p) => V(...p)); const e = r * 2.6;
  P.forEach((p, i) => { if (!i || i === P.length - 1) { c.push(p); return; } const a = P[i - 1].clone().sub(p).normalize(), b = P[i + 1].clone().sub(p).normalize(); c.push(p.clone().addScaledVector(a, e), p.clone().addScaledVector(a, e * 0.3).addScaledVector(b, e * 0.3), p.clone().addScaledVector(b, e)); });
  const long = []; c.forEach((p, i) => { long.push(p); const q = c[i + 1]; if (q && p.distanceTo(q) > 0.3) { const n = Math.floor(p.distanceTo(q) / 0.25); for (let k = 1; k < n; k += 1) long.push(p.clone().lerp(q, k / n)); } });
  const n = long.length * 5; const o = mesh(new TubeGeometry(new CatmullRomCurve3(long, false, 'centripetal'), n, r, 10), m); const all = o.geometry.index.count;
  o.userData.grow = (k) => { o.visible = k > 0.002; o.geometry.setDrawRange(0, Math.floor((all * Math.min(1, k)) / 60) * 60); }; o.userData.curve = new CatmullRomCurve3(long, false, 'centripetal'); return o;
}
// Joins everything still in a group into one mesh per material (fewer draws); anything with userData.live, and lights and sprites, stay as they are
export function fuse(g) {
  g.updateMatrixWorld(true); const inv = new Matrix4().copy(g.matrixWorld).invert(); const by = new Map(), keep = [], M = new Matrix4();
  const walk = (o) => { if (o !== g && o.userData.live) { keep.push(o); return; } if (o.isMesh && !o.isInstancedMesh && o.geometry.attributes.color && o.geometry.attributes.uv) { by.has(o.material) || by.set(o.material, []); by.get(o.material).push(o); } else if (o !== g && !o.isGroup) keep.push(o); [...o.children].forEach(walk); };
  walk(g); const kept = keep.map((o) => { M.multiplyMatrices(inv, o.matrixWorld); return [o, M.clone()]; }); g.clear();
  kept.forEach(([o, m]) => { m.decompose(o.position, o.quaternion, o.scale); g.add(o); });
  by.forEach((list, material) => {
    const parts = list.map((o) => { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; q.applyMatrix4(M.multiplyMatrices(inv, o.matrixWorld)); return q; }); const n = parts.reduce((s, q) => s + q.attributes.position.count, 0); const out = new BufferGeometry();
    for (const [name, k] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { const a = new Float32Array(n * k); let i = 0; parts.forEach((q) => { a.set(q.attributes[name].array, i); i += q.attributes[name].array.length; }); out.setAttribute(name, new BufferAttribute(a, k)); }
    parts.forEach((q) => q.dispose()); const o = new Mesh(out, material); o.castShadow = !material.transparent && list[0].castShadow; o.receiveShadow = true; o.frustumCulled = false; g.add(o);
  }); return g;
}

/* ---------- The soft dark that gathers under things: what stands on a floor, seen from below and blurred, once ---------- */
export function contact(kit, things, [x, z, w, d], y = 0, { high = 0.7, strength = 0.75, size = 256 } = {}) {
  const R = kit.renderer; const aspect = d / w; const mk = () => new WebGLRenderTarget(size, Math.max(8, Math.round(size * aspect)), { depthBuffer: true }); const a = mk(), b = mk();
  const cam = new OrthographicCamera(-w / 2, w / 2, d / 2, -d / 2, 0, high); cam.position.set(x + w / 2, y - 0.002, z + d / 2); cam.up.set(0, 0, 1); cam.lookAt(cam.position.x, y + 1, cam.position.z); cam.updateMatrixWorld(true);
  const deep = new MeshDepthMaterial({ side: DoubleSide }); deep.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1\.0 - fragCoordZ \), opacity \);/, 'gl_FragColor = vec4( 1., 1., 1., pow( 1. - fragCoordZ, 2.2 ) );'); };
  const scene = new Group(); const homes = things.map((t) => [t, t.parent]); homes.forEach(([t]) => scene.add(t));
  scene.updateMatrixWorld(true); const swap = []; scene.traverse((o) => { if (o.isMesh) { swap.push([o, o.material, o.visible]); if (o.material.transparent || o.isInstancedMesh) o.visible = false; else o.material = deep; } });
  const clear = R.getClearColor(new Color()), alpha = R.getClearAlpha(), tone = R.toneMapping, auto = R.shadowMap.enabled; R.setClearColor('#000', 0); R.toneMapping = 0; R.shadowMap.enabled = false; R.setScissorTest(false);
  R.setRenderTarget(a); R.clear(); R.render(scene, cam);
  swap.forEach(([o, m, v]) => { o.material = m; o.visible = v; }); homes.forEach(([t, p]) => (p ? p.add(t) : t.removeFromParent())); deep.dispose();
  const quad = new Mesh(new PlaneGeometry(2, 2)); quad.frustumCulled = false; const oc = new OrthographicCamera(); const u = { t: { value: null }, s: { value: new Vector2() } };
  quad.material = new ShaderMaterial({ uniforms: u, depthTest: false, blending: 0, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform vec2 s;void main(){float a=0.,k=0.;for(int i=-8;i<=8;i++){float w=exp(-float(i*i)/28.);a+=w*texture2D(t,v+s*float(i)).a;k+=w;}gl_FragColor=vec4(0.,0.,0.,a/k);}' });
  for (const m of [0.045, 0.02]) for (const [from, to, sx, sy] of [[a, b, m / w, 0], [b, a, 0, m / d]]) { u.t.value = from.texture; u.s.value.set(sx, sy); R.setRenderTarget(to); R.clear(); R.render(quad, oc); }
  R.setRenderTarget(null); R.setClearColor(clear, alpha); R.toneMapping = tone; R.shadowMap.enabled = auto; b.dispose(); quad.geometry.dispose(); quad.material.dispose();
  const m = new MeshBasicMaterial({ map: a.texture, transparent: true, depthWrite: false, opacity: strength, color: '#0d0703' }); m.addEventListener('dispose', () => a.dispose()); const o = new Mesh(new PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(x + w / 2, y + 0.004, z + d / 2); m.map.wrapS = m.map.wrapT = 1000; m.map.repeat.set(1, -1); m.map.offset.set(0, 1); o.renderOrder = 1; o.userData.strength = strength; return o;
}

/* ---------- Light that stays inside its room: each room is a box with a lamp; corners gather shade ---------- */
export function roomLights(rooms, { tint = '#ffc68a', corner = 0.5 } = {}) {
  const n = rooms.length; const u = { rLo: { value: rooms.map((r) => V(...r.lo)) }, rHi: { value: rooms.map((r) => V(...r.hi)) }, rLamp: { value: rooms.map((r) => V(...(r.lamp ?? [(r.lo[0] + r.hi[0]) / 2, 2.1, (r.lo[2] + r.hi[2]) / 2]))) }, rOn: { value: rooms.map((r) => r.on ?? 0) }, rTint: { value: new Color(tint) } };
  const patch = (m) => {
    if (m.userData.lit || !m.isMeshStandardMaterial) return; m.userData.lit = true; const before = m.onBeforeCompile, key = m.customProgramCacheKey?.bind(m);
    m.onBeforeCompile = (s, r) => {
      before?.call(m, s, r); Object.assign(s.uniforms, u);
      s.vertexShader = `varying vec3 vRoom;\n${s.vertexShader}`.replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q = vec4( transformed, 1. );\n#ifdef USE_INSTANCING\nq = instanceMatrix * q;\n#endif\nvRoom = ( modelMatrix * q ).xyz; }');
      s.fragmentShader = `varying vec3 vRoom; uniform vec3 rLo[${n}], rHi[${n}], rLamp[${n}], rTint; uniform float rOn[${n}];\n${s.fragmentShader}`.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ vec3 wn = inverseTransformDirection( normal, viewMatrix ), q = vRoom + wn * .05, add = vec3( 0. ); float occ = 1.;
for ( int i = 0; i < ${n}; i ++ ) { vec3 a = q - rLo[ i ], b = rHi[ i ] - q; float m = min( min( a.x, b.x ), min( a.z, b.z ) ), k = smoothstep( -.03, .03, m ) * step( 0., b.y ); if ( k <= 0. ) continue;
vec3 d = min( a, b ), f = smoothstep( vec3( .5 ), vec3( .95 ), abs( wn ) ); d.y = min( a.y, b.y );
vec3 e = mix( smoothstep( vec3( -.12 ), vec3( .62 ), d ), vec3( 1. ), f ); occ *= mix( 1., mix( ${corner.toFixed(2)}, 1., e.x ) * mix( ${corner.toFixed(2)}, 1., e.y ) * mix( ${corner.toFixed(2)}, 1., e.z ), k );
vec3 L = rLamp[ i ] - vRoom; float l = length( L ); add += k * rOn[ i ] * ( max( 0., dot( wn, L / l ) * .72 + .28 ) * 2.3 / ( 1. + .2 * l * l ) + .17 ); }
reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= mix( .5, 1., occ ); reflectedLight.directDiffuse = reflectedLight.directDiffuse * mix( .6, 1., occ ) + add * rTint * occ * material.diffuseColor; }`);
    }; m.customProgramCacheKey = () => `rooms${n}${corner}${key ? key() : ''}`; m.needsUpdate = true;
  };
  return { on: u.rOn.value, apply: (o) => o.traverse((q) => { if (q.material) [q.material].flat().forEach(patch); }) };
}

/* ---------- Kitchen ---------- */
const pull = (m, x, y, z, w = 0.16, up = false) => [up ? B(0.012, w, 0.012, m, x, y, z + 0.028) : B(w, 0.012, 0.012, m, x, y, z + 0.028), up ? B(0.01, 0.012, 0.03, m, x, y + 0.02, z + 0.012) : B(0.012, 0.01, 0.03, m, x - w * 0.4, y, z + 0.012), up ? B(0.01, 0.012, 0.03, m, x, y + w - 0.03, z + 0.012) : B(0.012, 0.01, 0.03, m, x + w * 0.4, y, z + 0.012)];
// Cabinets w long against a wall behind them: doors with fine gaps, drawers, brass pulls, a stone top
export function cabinets(k, w, { d = 0.62, h = 0.9, face = k.walnut, top = k.marble, metal = k.brass, n = Math.round(w / 0.6), drawers = [1], lip = 0.02, kick = 0.1, back = false } = {}) {
  const u = w / n, o = []; o.push(B(w - 0.02, h - 0.04 - kick, d - 0.03, k.dark, 0, kick, -0.012), B(w - 0.06, kick, d - 0.1, k.dark, 0, 0, -0.03), B(w + lip * 2, 0.04, d + lip * 1.4, top, 0, h - 0.04, 0.005));
  for (let i = 0; i < n; i += 1) { const x = -w / 2 + u * (i + 0.5), z = d / 2 - 0.018, H = h - 0.05 - kick; if (drawers.includes(i)) for (let j = 0; j < 3; j += 1) { const a = [0, 0.42, 0.73][j] * H, b = [0.42, 0.31, 0.27][j] * H; o.push(B(u - 0.006, b - 0.006, 0.022, face, x, kick + a, z, { off: [i * 0.3, j * 0.21] }), pull(metal, x, kick + a + b - 0.06, z, u * 0.4)); } else o.push(B(u - 0.006, H - 0.006, 0.022, face, x, kick, z, { off: [i * 0.37, 0.1] }), pull(metal, x + (i % 2 ? -1 : 1) * (u / 2 - 0.045), kick + H - 0.26, z, 0.2, true)); if (back) o.push(B(u - 0.006, H - 0.006, 0.022, face, x, kick, -z, { off: [i * 0.21, 0.5] })); }
  for (const x of [-1, 1]) o.push(B(0.018, h - 0.04, d - 0.01, face, x * (w / 2 - 0.004), 0, 0)); return group(o);
}
export const faucet = (m, h = 0.38) => group(cyl(0.022, 0.022, 0.03, m), pipe([[0, 0.02, 0], [0, h * 0.72, 0], [0, h * 0.97, 0.05], [0, h * 0.95, 0.14], [0, h * 0.72, 0.17]], 0.0105, m, 40, 0.5), B(0.012, 0.012, 0.07, m, 0.03, 0.05, 0.02));
export const sinkTop = (k, x, y, z, w = 0.6) => group(B(w, 0.004, 0.38, k.steel, x, y, z), B(w - 0.04, 0.004, 0.34, k.dark, x, y + 0.002, z), at(faucet(k.brass), x, y, z - 0.22));
export const hob = (k, x, y, z, w = 0.62) => group(B(w, 0.008, 0.46, k.black, x, y, z), [[-0.17, -0.1], [0.17, -0.1], [-0.17, 0.11], [0.17, 0.11]].map(([a, b]) => { const t = mesh(new TorusGeometry(0.075, 0.008, 8, 28).rotateX(Math.PI / 2), k.dark); t.position.set(x + a, y + 0.016, z + b); return t; }));
export const hood = (k, w = 0.8, m = k.wall) => group(soft(w, 0.34, 0.5, m, 0, 0, 0, 0.03), B(w - 0.24, 0.9, 0.34, m, 0, 0.34, -0.06), B(w + 0.02, 0.03, 0.52, k.brass, 0, -0.01, 0));
export const fridge = (k, h = 2.05, m = k.walnut) => group(B(0.92, h, 0.68, k.dark), B(0.45, h - 0.74, 0.03, m, -0.229, 0.72, 0.345), B(0.45, h - 0.74, 0.03, m, 0.229, 0.72, 0.345, { off: [0.4, 0] }), B(0.91, 0.62, 0.03, m, 0, 0.08, 0.345), pull(k.brass, -0.04, 1.05, 0.36, 0.6, true), pull(k.brass, 0.04, 1.05, 0.36, 0.6, true), pull(k.brass, 0, 0.6, 0.36, 0.5));
export function stool(k, h = 0.66) { const g = group(lathe([[0, 0], [0.17, 0], [0.19, 0.03], [0.18, 0.07], [0, 0.08]], k.leather, 0, h, 0)); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.add(bar([a * 0.17, 0, b * 0.17], [a * 0.11, h, b * 0.11], 0.011, k.brass)); const t = mesh(new TorusGeometry(0.19, 0.008, 8, 28).rotateX(Math.PI / 2), k.brass); t.position.y = 0.24; g.add(t, mesh(new TorusGeometry(0.19, 0.022, 10, 28, Math.PI).rotateX(-Math.PI / 2).translate(0, h + 0.22, 0), k.leather), bar([-0.18, h, 0.0], [-0.19, h + 0.22, 0], 0.009, k.brass), bar([0.18, h, 0], [0.19, h + 0.22, 0], 0.009, k.brass), bar([0, h, -0.18], [0, h + 0.22, -0.19], 0.009, k.brass)); return g; }
// Hangs from y = 0 down to -drop
export function pendant(k, drop = 0.9, r = 0.16, light = 0.5) { const g = group(cyl(0.05, 0.05, 0.02, k.brass, 0, -0.02, 0), bar([0, 0, 0], [0, -drop, 0], 0.004, k.black), lathe([[0.02, 0.13], [0.05, 0.12], [r * 0.8, 0.05], [r, 0], [r * 0.97, 0], [r * 0.76, 0.045], [0.03, 0.11]], k.brass, 0, -drop - 0.02, 0)); const b = ball(0.035, k.glow, 0, -drop + 0.02, 0); g.add(b, glow(r * 5, 0, -drop - 0.03, 0.02, '#ffb766', light * 0.6)); k.brass.side = DoubleSide; return g; }
export const bowl = (m, r = 0.15) => lathe([[0, 0.01], [r * 0.4, 0], [r * 0.8, r * 0.3], [r, r * 0.6], [r * 0.96, r * 0.6], [r * 0.75, r * 0.33], [0, r * 0.1]], m);
export const vase = (m, h = 0.24) => lathe([[0, 0], [h * 0.22, 0], [h * 0.36, h * 0.3], [h * 0.3, h * 0.68], [h * 0.14, h * 0.86], [h * 0.17, h], [h * 0.13, h], [h * 0.1, h * 0.86], [0, h * 0.8]], m);
export function sprig(k, h = 0.5, seed = 2, color = '#65754a') { const r = seeded(seed), cl = []; const g = group(vase(k.ceramic, 0.22)); for (let i = 0; i < 6; i += 1) { const a = r() * 6.28, l = h * (0.6 + r() * 0.5), dx = Math.cos(a) * l * 0.4, dz = Math.sin(a) * l * 0.4; g.add(pipe([[0, 0.2, 0], [dx * 0.4, 0.2 + l * 0.55, dz * 0.4], [dx, 0.2 + l, dz]], 0.003, k.walnutDark, 12, 0.5)); for (const t of [0.6, 0.8, 1]) cl.push({ x: dx * t, y: 0.2 + l * t, z: dz * t, r: 0.06 }); } g.add(foliage(cl, { seed, density: 260, leaf: 0.05, wide: 0.3, color })); return g; }
export function plant(k, h = 1.3, seed = 5) { const r = seeded(seed), cl = []; const g = group(lathe([[0, 0], [0.14, 0], [0.19, 0.3], [0.2, 0.34], [0.18, 0.34], [0.17, 0.3], [0, 0.29]], k.ceramic), bar([0, 0.28, 0], [0.03, h * 0.62, 0.01], 0.014, k.walnutDark)); for (let i = 0; i < 9; i += 1) { const a = i * 2.4, q = 0.12 + r() * 0.2; cl.push({ x: Math.cos(a) * q, y: h * (0.55 + 0.45 * (i / 9)), z: Math.sin(a) * q, r: 0.13 + r() * 0.08 }); } g.add(foliage(cl, { seed, density: 420, leaf: 0.12, wide: 0.34, color: '#4e6138' })); return g; }

/* ---------- Dining, living ---------- */
export function table(k, w = 2.1, d = 0.95, top = k.oak) { return group(soft(w, 0.045, d, top, 0, 0.71, 0, 0.02), [-1, 1].map((s) => [soft(0.09, 0.71, d * 0.62, top, s * w * 0.33, 0, 0, 0.03)]), B(w * 0.62, 0.06, 0.05, top, 0, 0.5, 0)); }
export function chair(k, m = k.linen) { const g = group(soft(0.48, 0.08, 0.46, m, 0, 0.42, 0.01, 0.035)); const back = mesh(new TorusGeometry(0.25, 0.045, 12, 26, Math.PI * 0.92).rotateX(-Math.PI / 2).rotateY(-0.125), m); back.scale.y = 2.6; back.position.set(0, 0.7, -0.0); g.add(back); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.add(bar([a * 0.21, 0, b * 0.2], [a * 0.18, b < 0 ? 0.66 : 0.43, b * 0.17 - (b < 0 ? 0.02 : 0)], 0.014, k.walnut)); return g; }
export function lounge(k, m = k.leather) { const g = group(soft(0.66, 0.15, 0.66, m, 0, 0.28, 0.02, 0.06)); const b = soft(0.66, 0.5, 0.14, m, 0, 0.36, -0.3, 0.06); b.rotation.x = -0.26; g.add(b); for (const s of [-1, 1]) g.add(bar([s * 0.37, 0, 0.3], [s * 0.37, 0.56, 0.24], 0.016, k.walnut), bar([s * 0.37, 0, -0.34], [s * 0.37, 0.56, -0.24], 0.016, k.walnut), soft(0.05, 0.03, 0.66, k.walnut, s * 0.37, 0.55, 0, 0.014)); g.add(bar([-0.37, 0.26, 0.26], [0.37, 0.26, 0.26], 0.014, k.walnut), bar([-0.37, 0.26, -0.26], [0.37, 0.26, -0.26], 0.014, k.walnut)); return g; }
export const cushion = (m, x, y, z, turn = 0, s = 0.44) => { const c = soft(s, s, 0.15, m, 0, 0, 0, 0.07); const g = group(c); g.position.set(x, y, z); g.rotation.set(-0.28, turn, 0, 'YXZ'); return g; };
export function sofa(k, w = 2.3, m = k.boucle, { d = 0.95, chaise = 0, arms = [1, 1], pillows = [k.sand, k.leather] } = {}) {
  const n = Math.max(2, Math.round(w / 0.85)), iw = w - 0.18 * (arms[0] + arms[1]), x0 = -w / 2 + 0.18 * arms[0], u = iw / n; const g = group(soft(w, 0.22, d, m, 0, 0.1, 0, 0.05), soft(w, 0.55, 0.22, m, 0, 0.14, -d / 2 + 0.11, 0.08)); if (arms[0]) g.add(soft(0.18, 0.46, d, m, -w / 2 + 0.09, 0.12, 0, 0.07)); if (arms[1]) g.add(soft(0.18, 0.46, d, m, w / 2 - 0.09, 0.12, 0, 0.07));
  for (let i = 0; i < n; i += 1) { const x = x0 + u * (i + 0.5), long = chaise && i === (chaise < 0 ? 0 : n - 1); g.add(soft(u - 0.012, 0.17, d - 0.2 + (long ? 0.75 : 0), m, x, 0.3, 0.1 + (long ? 0.375 : 0), 0.06)); const b = soft(u - 0.02, 0.42, 0.18, m, x, 0.42, -d / 2 + 0.29, 0.08); b.rotation.x = -0.16; g.add(b); if (long) g.add(soft(u, 0.22, 0.75, m, x, 0.1, d / 2 + 0.375, 0.05)); }
  pillows.forEach((p, i) => g.add(cushion(p, i ? w / 2 - 0.42 : -w / 2 + 0.44, 0.47, -d / 2 + 0.42, i ? -0.3 : 0.3))); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.add(cyl(0.02, 0.02, 0.1, k.walnutDark, a * (w / 2 - 0.12), 0, b * (d / 2 - 0.1))); return g;
}
export const coffee = (k, w = 1.15, d = 0.66) => group(soft(w, 0.05, d, k.marble, 0, 0.3, 0, 0.02), soft(w * 0.62, 0.3, d * 0.5, k.walnut, 0, 0, 0, 0.02), B(0.3, 0.03, 0.22, k.books[2], -0.24, 0.35, 0.05), B(0.27, 0.025, 0.2, k.books[0], -0.23, 0.38, 0.05), at(bowl(k.ceramic, 0.12), 0.26, 0.35, -0.04));
export const rug = (m, w, d) => { const g = soft(w, 0.022, d, m, 0, 0, 0, 0.01); g.castShadow = false; return g; };
export function floorLamp(k, h = 1.5, light = 0.5) { return group(cyl(0.15, 0.15, 0.02, k.brass), bar([0, 0, 0], [0, h - 0.1, 0], 0.01, k.brass), shade(k, 0.2, 0.26, h - 0.2), glow(1.5, 0, h - 0.05, 0.05, '#ffb766', light)); }
export const shade = (k, r, h, y) => { const o = mesh(new CylinderGeometry(r * 0.78, r, h, 32, 1, true), k.glow); o.position.y = y + h / 2; k.glow.side = DoubleSide; return o; };
export const tableLamp = (k, light = 0.4) => group(lathe([[0, 0], [0.06, 0], [0.075, 0.05], [0.06, 0.14], [0.02, 0.2], [0, 0.2]], k.ceramic), shade(k, 0.13, 0.17, 0.2), glow(0.9, 0, 0.3, 0.03, '#ffb766', light));
export function books(k, w, h = 0.24, seed = 3) { const r = seeded(seed), g = new Group(); let x = -w / 2; while (x < w / 2 - 0.05) { if (r() < 0.12) { x += 0.05 + r() * 0.12; continue; } const t = 0.02 + r() * 0.03, H = h * (0.72 + r() * 0.28); g.add(B(t, H, 0.17, k.books[Math.floor(r() * k.books.length)], x + t / 2, 0, r() * 0.02)); x += t + 0.002; } return g; }
export function bookcase(k, w = 1.3, h = 2.3, m = k.oak, { seed = 4, base = 0.72, shelves = 4, d = 0.34 } = {}) {
  const g = group(B(w, h, 0.02, m, 0, 0, -d / 2 + 0.01), [-1, 1].map((s) => B(0.035, h, d, m, s * (w / 2 - 0.018), 0, 0)), B(w + 0.04, 0.045, d + 0.03, m, 0, h, 0), B(w - 0.06, base, d - 0.02, m, 0, 0.04, 0)); const sh = (h - base) / shelves;
  for (let i = 0; i < shelves; i += 1) { const y = base + 0.02 + sh * i; g.add(B(w - 0.06, 0.028, d - 0.02, m, 0, y, 0), at(books(k, w * (i % 2 ? 0.62 : 0.8), sh * 0.72, seed + i), (i % 2 ? -1 : 1) * w * 0.07, y + 0.028, 0.02)); if (i % 2) g.add(at(vase(k.ceramic, sh * 0.5), w * 0.34, y + 0.028, 0.02)); }
  for (const s of [-1, 1]) g.add(B(w / 2 - 0.05, base - 0.08, 0.02, m, s * w * 0.244, 0.06, d / 2 - 0.004, { off: [0.3 * s, 0.2] }), ball(0.014, k.brass, s * 0.05, base * 0.6, d / 2 + 0.02)); return g;
}
export function fireplace(k, w = 2.0, h = 1.2) { const m = k.marble; return group(B(w, h, 0.3, m, 0, 0, 0), B(w * 0.52, 0.46, 0.31, k.dark, 0, 0.18, 0.004), B(w * 0.56, 0.02, 0.34, k.brass, 0, 0.64, 0.002), B(w + 0.16, 0.06, 0.4, k.walnut, 0, h, 0.02)); }

// A dust sheet thrown over a piece w x h x d: flat on top, folds deepening toward the floor
export function drape(m, w, h, d, seed = 1) {
  const N = 72, R = 22, pos = [], idx = []; const r = seeded(seed), f = [7 + Math.floor(r() * 3), 13 + Math.floor(r() * 4)], ph = r() * 6; const sq = (a) => { const c = Math.cos(a), s = Math.sin(a), q = (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** (-1 / 5); return [c * q, s * q]; };
  for (let j = 0; j <= R; j += 1) for (let i = 0; i < N; i += 1) { const v = j / R, a = (i / N) * 6.28318, [c, s] = sq(a); const top = Math.min(1, v / 0.55), down = Math.max(0, (v - 0.55) / 0.45); const wave = down ** 1.3 * (0.045 * Math.sin(a * f[0] + ph) + 0.03 * Math.sin(a * f[1])) ; const k = top + down * 0.05; pos.push(c * (w / 2) * k + c * wave, h * (1 - down) - 0.05 * h * (1 - top) * Math.cos(a * 2) * top - 0.035 * top ** 8 * (1 - down), s * (d / 2) * k + s * wave); }
  for (let j = 0; j < R; j += 1) for (let i = 0; i < N; i += 1) { const a = j * N + i, b = j * N + ((i + 1) % N), c = a + N, e = b + N; idx.push(a, b, c, b, e, c); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals(); const q = m.clone(); q.side = DoubleSide; q.userData = { ...m.userData }; q.onBeforeCompile = m.onBeforeCompile; return mesh(g, q);
}

/* ---------- Bathroom ---------- */
export function tub(k, w = 1.65, d = 0.78) { const pts = [], sh = [[0.8, 0], [0.86, 0.04], [0.93, 0.3], [1, 0.56], [1.02, 0.585], [0.97, 0.59], [0.9, 0.52], [0.82, 0.2], [0.7, 0.12], [0.001, 0.1]]; pts.push(...sh.map(([a, y]) => new Vector2(a, y))); const b = mesh(new LatheGeometry(pts, 56).scale(w / 2, 1, d / 2), k.white); k.white.side = DoubleSide; const w2 = mesh(new CylinderGeometry(1, 1, 0.004, 48).scale(w / 2 * 0.88, 1, d / 2 * 0.88), k.water); w2.position.y = 0.42; w2.castShadow = false; return group(b, w2, bar([w * 0.28, 0, -d * 0.72], [w * 0.28, 0.92, -d * 0.72], 0.014, k.brass), pipe([[w * 0.28, 0.9, -d * 0.72], [w * 0.28, 0.97, -d * 0.6], [w * 0.28, 0.94, -d * 0.4]], 0.012, k.brass, 20, 0.5)); }
export function shower(k, w = 1.3, d = 1.0, h = 1.75) { const g = group(B(w, 0.03, d, k.slate), B(w, h, 0.02, k.zellige, 0, 0.02, -d / 2 + 0.012), B(0.02, h, d, k.zellige, w / 2 - 0.012, 0.02, 0)); const p = new Mesh(new PlaneGeometry(w, h), k.glass); p.position.set(0, h / 2, d / 2); const q = new Mesh(new PlaneGeometry(d * 0.55, h), k.glass); q.rotation.y = Math.PI / 2; q.position.set(-w / 2, h / 2, -d * 0.22); p.renderOrder = q.renderOrder = 4; g.add(p, q, B(w, 0.018, 0.018, k.brass, 0, h, d / 2), B(0.018, 0.018, d, k.brass, -w / 2, h, 0), B(0.018, h, 0.018, k.brass, -w / 2, 0, d / 2), bar([w * 0.3, h - 0.02, -d / 2 + 0.03], [w * 0.3, h - 0.02, -d / 2 + 0.34], 0.01, k.brass), cyl(0.12, 0.12, 0.012, k.brass, w * 0.3, h - 0.04, -d / 2 + 0.34)); return g; }
export function vanity(k, w = 1.5, h = 0.84) { const g = group(cabinets(k, w, { d: 0.52, h, n: 4, drawers: [1, 2], kick: 0.16 })); for (const s of [-1, 1]) g.add(at(lathe([[0, 0], [0.1, 0], [0.19, 0.09], [0.2, 0.12], [0.18, 0.12], [0.15, 0.05], [0, 0.03]], k.white), s * w * 0.25, h, 0.04), at(faucet(k.brass, 0.26), s * w * 0.25, h, -0.17)); return g; }
export const mirror = (k, r = 0.32) => { const g = group(cyl(r, r, 0.02, k.brass), cyl(r - 0.014, r - 0.014, 0.022, k.mirror)); g.rotation.x = Math.PI / 2; return group(g); };
export const toilet = (k) => group(soft(0.36, 0.4, 0.5, k.white, 0, 0, 0.08, 0.13), soft(0.39, 0.05, 0.54, k.white, 0, 0.39, 0.08, 0.02), soft(0.4, 0.42, 0.19, k.white, 0, 0.36, -0.25, 0.05), B(0.06, 0.008, 0.03, k.brass, 0, 0.78, -0.25));

/* ---------- Bedrooms ---------- */
export function bed(k, w = 1.9, { head = k.sand, cover = k.linen, throwOver = k.olive } = {}) { const L = 2.05; const g = group(soft(w + 0.1, 0.24, L + 0.06, head, 0, 0.06, 0, 0.05), soft(w, 0.24, L, k.linen, 0, 0.26, 0, 0.09), soft(w + 0.06, 0.1, L * 0.72, cover, 0, 0.43, L * 0.15, 0.05), soft(w + 0.09, 0.06, L * 0.27, throwOver, 0, 0.49, L * 0.33, 0.028)); const n = 5; for (let i = 0; i < n; i += 1) g.add(soft((w + 0.5) / n - 0.008, 0.98, 0.12, head, -(w + 0.5) / 2 + ((w + 0.5) / n) * (i + 0.5), 0.05, -L / 2 - 0.07, 0.05)); for (const s of [-1, 1]) { const p = soft(w * 0.42, 0.17, 0.42, k.boucle, s * w * 0.24, 0.5, -L * 0.36, 0.08); p.rotation.x = 0.42; g.add(p, cushion(k.sand, s * w * 0.23, 0.53, -L * 0.26, 0, 0.4)); } return g; }
export const nightstand = (k, lamp = true) => group(B(0.5, 0.42, 0.4, k.walnut, 0, 0.12, 0), B(0.47, 0.18, 0.02, k.walnut, 0, 0.14, 0.2, { off: [0.2, 0.4] }), B(0.47, 0.18, 0.02, k.walnut, 0, 0.34, 0.2), ball(0.014, k.brass, 0, 0.24, 0.22), ball(0.014, k.brass, 0, 0.44, 0.22), [-1, 1].map((s) => B(0.03, 0.12, 0.3, k.black, s * 0.2, 0, 0)), lamp && at(tableLamp(k), 0, 0.54, -0.02));
export function wardrobe(k, w = 2, h = 1.9, m = k.walnut) { const n = Math.round(w / 0.5), u = w / n; const g = group(B(w, h, 0.56, k.dark)); for (let i = 0; i < n; i += 1) g.add(B(u - 0.006, h - 0.04, 0.02, m, -w / 2 + u * (i + 0.5), 0.02, 0.285, { off: [i * 0.31, 0.2] }), ...pull(k.brass, -w / 2 + u * (i + 0.5) + (i % 2 ? -1 : 1) * (u / 2 - 0.04), h * 0.4, 0.29, 0.4, true)); g.add(B(w + 0.01, 0.02, 0.6, m, 0, h, 0.01)); return g; }
export function desk(k, w = 1.5) { return group(soft(w, 0.04, 0.7, k.walnut, 0, 0.7, 0, 0.015), [-1, 1].map((s) => [bar([s * (w / 2 - 0.08), 0, 0.28], [s * (w / 2 - 0.12), 0.7, 0.22], 0.014, k.brass), bar([s * (w / 2 - 0.08), 0, -0.28], [s * (w / 2 - 0.12), 0.7, -0.22], 0.014, k.brass)]), B(0.02, 0.36, 0.62, k.dark, 0, 0.92, -0.12).rotateY(Math.PI / 2), B(0.2, 0.01, 0.16, k.black, 0, 0.74, -0.12), B(0.03, 0.2, 0.02, k.black, 0, 0.74, -0.13), B(0.42, 0.012, 0.14, k.ceramic, 0, 0.74, 0.14), at(tableLamp(k, 0.35), w * 0.38, 0.74, -0.12)); }

/* ---------- What was there before ---------- */
export const oldRun = (k, w = 2.4) => group(cabinets(k, w, { face: k.oldOak, top: k.laminate, metal: k.black, n: Math.round(w / 0.45), drawers: [] }));
export const box = (k, w = 0.5, h = 0.38, d = 0.42) => group(B(w, h, d, k.card), B(0.05, 0.003, d + 0.004, k.laminate, 0, h, 0), B(0.05, h * 0.3, d + 0.006, k.laminate, 0, h * 0.7, 0));
export const oldRange = (k) => group(B(0.74, 0.9, 0.62, k.ceramic), B(0.6, 0.44, 0.02, k.black, 0, 0.18, 0.32), B(0.74, 0.18, 0.08, k.ceramic, 0, 0.9, -0.27), hob(k, 0, 0.9, 0.03, 0.64), pull(k.steel, 0, 0.68, 0.32, 0.5));
export const oldFridge = (k) => group(soft(0.76, 1.62, 0.7, k.ceramic, 0, 0.03, 0, 0.05), B(0.74, 0.012, 0.71, k.dark, 0, 1.12, 0.002), pull(k.steel, -0.3, 0.8, 0.36, 0.26, true), pull(k.steel, -0.3, 1.18, 0.36, 0.22, true));
export function oldTable(k, r = 0.5) { return group(cyl(r, r, 0.035, k.oldOak, 0, 0.71, 0, 40), cyl(0.05, 0.035, 0.7, k.oldOak), [0, 1, 2, 3].map((i) => bar([Math.cos(i * 1.571) * 0.3, 0.02, Math.sin(i * 1.571) * 0.3], [0, 0.26, 0], 0.02, k.oldOak))); }
export function oldChair(k) { const m = k.oldOak; return group(soft(0.42, 0.04, 0.42, m, 0, 0.43, 0, 0.015), [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => bar([a * 0.18, 0, b * 0.18], [a * 0.16, b < 0 ? 0.9 : 0.43, b * 0.16 - (b < 0 ? 0.04 : 0)], 0.015, m)), [0.6, 0.74, 0.87].map((y) => B(0.33, 0.05, 0.018, m, 0, y, -0.19))); }
/* ---------- Paper, ticks and the evening outside ---------- */
export function canvas(w, h, draw, { basic = false, clear = false, rough = 0.9 } = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.textBaseline = 'middle'; draw(g, w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; const m = basic ? new MeshBasicMaterial({ map: t, transparent: clear, toneMapped: false }) : new MeshStandardMaterial({ map: t, roughness: rough, transparent: clear, side: DoubleSide }); m.userData.own = true; return m; }
export const FONT = '"Helvetica Neue", Arial, sans-serif';
// lies flat at y = 0, its corner a little lifted
export function sheet(w, h, m, lift = 0.03) { const g = new PlaneGeometry(w, h, 20, 20).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const a = Math.max(0, (p.getX(i) / w + 0.5) * 0.5 + (p.getZ(i) / h + 0.5) * 0.5 - 0.7) / 0.3; p.setY(i, a * a * lift); } g.computeVertexNormals(); const o = new Mesh(g, m); o.castShadow = o.receiveShadow = true; o.userData.live = true; return o; }
export const tick = (m, s = 0.1, flat = true) => { const g = group(bar([-s * 0.5, 0, 0], [-s * 0.1, -s * 0.42, 0], s * 0.09, m), bar([-s * 0.1, -s * 0.42, 0], [s * 0.7, s * 0.6, 0], s * 0.09, m), ball(s * 0.09, m, -s * 0.1, -s * 0.42, 0)); if (flat) g.rotation.x = -Math.PI / 2; return group(g); };
export const gold = (k = 1.5) => new MeshBasicMaterial({ color: new Color('#ffc65c').multiplyScalar(k) });
export function evening(w, h, x, y, z) { const o = new Mesh(new PlaneGeometry(w, h), canvas(64, 256, (g, a, b) => { const q = g.createLinearGradient(0, 0, 0, b); [[0, '#2b3b55'], [0.4, '#6f7183'], [0.66, '#d39a6c'], [0.8, '#e9b479'], [1, '#6d5642']].forEach(([i, c]) => q.addColorStop(i, c)); g.fillStyle = q; g.fillRect(0, 0, a, b); }, { basic: true })); o.position.set(x, y, z); o.userData.live = true; return o; }
export { bulb, plain, DoubleSide, MeshBasicMaterial, MeshStandardMaterial, CapsuleGeometry };
