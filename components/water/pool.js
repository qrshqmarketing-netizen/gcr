// The Pools page's water and pools (owner, December 30 2026). A pool is one or two rectangles [x0, z0, x1, z1]; its shell is tiled in the shader, carries the moving light of the water
// by day and its own lamps after dark, and the water mirrors the sky and the house behind it. Units are about a metre, the deck is y = 0.
import { Color, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector3 } from 'three';
import { F, STONES, clamp, cut, laid, plain, rect, seeded, surfaceMaterial } from '../garden/parts';

const { B, group } = F;
export const SHAPES = { lap: [[-4.5, 1.35, 4.3, 3.45]], family: [[-3.3, 0.55, 3.1, 4.15]], between: [[-4.1, 1.55, 3.4, 3.95], [0.6, 0.35, 3.4, 1.55]] };
// Finishes: the tile, and what the water looks like over it
export const TILES = { pearl: { tile: '#d9e2dc', water: '#2ba4b8' }, blue: { tile: '#5fa3bf', water: '#1f86b4' }, slate: { tile: '#4d5f66', water: '#1d525e' } };
export const DEPTH = 1.35, LEVEL = -0.09;
export const grow = ([a, b, c, d], m) => [a - m, b - m, c + m, d + m];
export const inside = (rs, x, z, m = 0) => rs.some(([a, b, c, d]) => x > a - m && x < c + m && z > b - m && z < d + m);
// What is left of convex outlines outside a rectangle
export const minus = (polys, [x0, z0, x1, z1]) => polys.flatMap((p) => { const mid = cut(cut(p, [x0, 0], [-1, 0]), [x1, 0], [1, 0]), l = cut(p, [x0, 0], [1, 0]), r = cut(p, [x1, 0], [-1, 0]); return [l, r, ...(mid.length > 2 ? [cut(mid, [0, z0], [0, 1]), cut(mid, [0, z1], [0, -1])] : [])].filter((q) => { if (q.length < 3) return false; let s = 0; q.forEach(([x, z], i) => { const [u, v] = q[(i + 1) % q.length]; s += x * v - u * z; }); return Math.abs(s) > 0.006; }); });
export const without = (polys, rects) => rects.reduce(minus, polys);
const tiles = ([x0, z0, x1, z1], w, d) => { const out = [], n = Math.max(1, Math.round((z1 - z0) / d)), dz = (z1 - z0) / n; for (let j = 0; j < n; j += 1) { let x = x0 - (j % 3) * (w / 3); while (x < x1) { const a = Math.max(x, x0), b = Math.min(x + w, x1); x += w; if (b - a > 0.04) out.push(rect(a, z0 + j * dz, b - a, dz)); } } return out; };

const NOISE = 'float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}';
/* ---------- The shell's surface: small glass tile, moving light, lamps ---------- */
export function shellMaterial(u) {
  const m = plain('#ffffff', 0.35); m.side = 2;
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = `varying vec3 wP,wN;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;wN=normalize(mat3(modelMatrix)*normal);');
    s.fragmentShader = `varying vec3 wP,wN;uniform float uT,uNight,uFill,uRaw;uniform vec3 uTile,uRawC;uniform vec3 uLamp[4];${NOISE}
float ca(vec2 p,float t){p+=.35*vec2(vn(p*1.3+t*.5),vn(p*1.3-t*.43+7.));float a=1.-abs(2.*vn(p*2.1+vec2(t*.6,-t*.35))-1.),b=1.-abs(2.*vn(p*2.7-vec2(t*.45,t*.5)+3.)-1.);return pow(a*b,5.);}\n${s.fragmentShader}`
      .replace('#include <color_fragment>', `#include <color_fragment>
vec2 q=abs(wN.y)>.5?wP.xz:(abs(wN.x)>.5?wP.zy:wP.xy);vec2 g=q/.115;vec2 id=floor(g),f=abs(fract(g)-.5);float grout=smoothstep(.44,.49,max(f.x,f.y));float far=clamp(length(fwidth(g))*1.6,0.,1.);
vec3 tc=uTile*(.86+.28*hh(id)*(1.-far)+.14*far);tc=mix(tc,tc*1.25+.05,grout*(1.-far)*.6);float band=smoothstep(-.3,-.28,wP.y)*(1.-smoothstep(.02,.03,wP.y));tc=mix(tc,tc*.62,band);
diffuseColor.rgb=mix(tc,uRawC*(.85+.3*vn(q*9.)),uRaw);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float wet=smoothstep(uFill+.02,uFill-.02,wP.y)*(1.-uRaw);float c0=ca(wP.xz*1.15+wP.y*.6,uT);totalEmissiveRadiance+=diffuseColor.rgb*c0*wet*mix(1.5,.35,uNight)*(.45+.55*max(wN.y,0.));
float gl=0.;for(int i=0;i<4;i++){float d=distance(wP,uLamp[i]);gl+=1./(1.+d*d*1.5);}totalEmissiveRadiance+=mix(vec3(.25,.85,.95),diffuseColor.rgb*1.6,.45)*gl*wet*uNight*(.75+c0*1.1);diffuseColor.rgb*=mix(1.,.86,wet);`); };
  m.customProgramCacheKey = () => 'poolshell'; return m;
}
export const uniforms = (tile = 'pearl') => ({ uT: { value: 0 }, uNight: { value: 0 }, uFill: { value: LEVEL }, uRaw: { value: 0 }, uTile: { value: new Color(TILES[tile].tile) }, uRawC: { value: new Color('#8d6d4d') }, uWater: { value: new Color(TILES[tile].water) }, uLamp: { value: [0, 1, 2, 3].map(() => new Vector3(0, -99, 0)) }, uSun: { value: new Vector3(-6.5, 8.2, 5.2).normalize() }, uClear: { value: 1 }, uHouse: { value: 1 } });
/* ---------- The water: ripples, the sky, the house and its lit doors, a sun glint ---------- */
export function waterMaterial(u) {
  return new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: 2,
    vertexShader: 'varying vec3 wp;void main(){vec4 q=modelMatrix*vec4(position,1.);wp=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: `varying vec3 wp;uniform float uT,uNight,uClear,uHouse;uniform vec3 uWater,uSun;uniform vec3 uLamp[4];${NOISE}
float hgt(vec2 p){return vn(p*1.5+vec2(uT*.35,uT*.22))+.5*vn(p*3.4-vec2(uT*.5,-uT*.31))+.22*vn(p*8.+uT*.8);}
void main(){vec2 p=wp.xz;float e=.04,h=hgt(p);vec2 g=vec2(hgt(p+vec2(e,0.))-h,hgt(p+vec2(0.,e))-h)/e;vec3 N=normalize(vec3(-g.x*.05,1.,-g.y*.05)),V=normalize(wp-cameraPosition),R=reflect(V,N);R.y=abs(R.y)+.01;float F=.035+.965*pow(1.-max(0.,dot(-V,N)),4.2);
vec3 day=mix(vec3(.93,.93,.9),vec3(.36,.6,.82),smoothstep(0.,.7,R.y));day+=vec3(.35)*smoothstep(.5,.72,vn(R.xz/(R.y+.25)*1.6))*.5;vec3 night=mix(vec3(.2,.21,.31),vec3(.025,.045,.1),smoothstep(0.,.55,R.y));vec3 c=mix(day,night,uNight);
float k=(-2.4-wp.z)/R.z;if(uHouse>.5&&R.z<0.){vec3 q=wp+R*k;float in1=smoothstep(-4.8,-4.6,q.x)*smoothstep(4.6,4.4,q.x)*smoothstep(3.15,3.05,q.y);vec3 w=mix(vec3(.86,.82,.75),vec3(.34,.24,.17),uNight);w=mix(w,vec3(.13,.11,.1),smoothstep(2.82,2.88,q.y));
float gl=smoothstep(-3.35,-3.25,q.x)*smoothstep(.95,.85,q.x)*smoothstep(2.45,2.38,q.y);float bar=smoothstep(.03,.05,abs(fract((q.x+3.3)/1.05+.5)-.5));w=mix(w,mix(vec3(.62,.74,.8),vec3(1.5,.92,.42),uNight)*mix(.2,1.,bar),gl);c=mix(c,w,in1);}
c+=vec3(1.,.93,.8)*pow(max(0.,dot(R,uSun)),420.)*5.*(1.-uNight);float gw=0.;for(int i=0;i<4;i++){float d=distance(wp.xz,uLamp[i].xz);gw+=1./(1.+d*d*1.1);}
vec3 body=uWater*mix(.95,.16+gw*.75,uNight);float b=mix(.58,.4,uNight)*uClear,a=b+(1.-b)*F;gl_FragColor=vec4((body*b*(1.-F)+c*F)/a,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
}
const floorQuad = ([x0, z0, x1, z1], y, m) => { const o = new Mesh(new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), m); o.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); o.receiveShadow = true; return o; };
export const surface = (rects, u, y = LEVEL) => { const m = waterMaterial(u), g = new Group(); rects.forEach((r) => { const o = floorQuad(r, 0, m); o.receiveShadow = false; o.renderOrder = 3; g.add(o); }); g.position.y = y; return g; };

/* ---------- One pool with its coping and the deck round it ---------- */
export default function pool(kit, name, u, { deck = [-5.7, -2.35, 5.3, 5.0], stone = 'limestone', holes = [], steps: withSteps = true } = {}) {
  const rects = SHAPES[name], g = new Group(), mat = shellMaterial(u), shell = new Group(), W = 0.34, r = seeded(name.length * 5); g.add(shell);
  const [A, S] = rects, wall = (x0, z0, x1, z1, d) => { const l = Math.hypot(x1 - x0, z1 - z0), o = new Mesh(new PlaneGeometry(l, d), mat); o.position.set((x0 + x1) / 2, -d / 2, (z0 + z1) / 2); o.rotation.y = x0 === x1 ? Math.PI / 2 : 0; o.receiveShadow = true; shell.add(o); };
  shell.add(floorQuad(A, -DEPTH, mat)); wall(A[0], A[1], A[0], A[3], DEPTH); wall(A[2], A[1], A[2], A[3], DEPTH); wall(A[0], A[3], A[2], A[3], DEPTH);
  if (S) { const sd = 0.42; shell.add(floorQuad(S, -sd, mat)); wall(S[0], S[1], S[0], S[3], sd); wall(S[2], S[1], S[2], S[3], sd); wall(S[0], S[1], S[2], S[1], sd); wall(A[0], A[1], S[0], A[1], DEPTH); const f = new Mesh(new PlaneGeometry(S[2] - S[0], DEPTH - sd), mat); f.position.set((S[0] + S[2]) / 2, -(DEPTH + sd) / 2, A[1]); f.receiveShadow = true; shell.add(f); } else wall(A[0], A[1], A[2], A[1], DEPTH);
  if (withSteps) for (let i = 0; i < 3; i += 1) { const w = 0.36 * (i + 1), y = 0.36 + i * 0.33, d = A[3] - A[1]; shell.add(floorQuad([A[2] - w, A[1], A[2], A[3]], -y, mat)); const q = new Mesh(new PlaneGeometry(d, 0.33), mat); q.rotation.y = -Math.PI / 2; q.position.set(A[2] - w, -y - 0.165, (A[1] + A[3]) / 2); shell.add(q); }
  shell.traverse((o) => { o.userData.live = true; });
  const lamps = [[A[0] + 1.1, A[3] - 0.02], [A[2] - 1.5, A[3] - 0.02], [(A[0] + A[2]) / 2 - 0.7, A[1] + 0.02], [A[2] - 0.6, (A[1] + A[3]) / 2]].map(([x, z]) => new Vector3(x, -0.62, z)); const bulbs = new Group(), bm = new F.MeshBasicMaterial({ color: '#dffcff' }); lamps.slice(0, 3).forEach((l) => { const o = new Mesh(new F.CapsuleGeometry(0.075, 0.001, 6, 18).scale(1, 1, 0.3), bm); o.position.copy(l); bulbs.add(o); }); g.add(bulbs);
  const water = surface(rects, u); g.add(water);
  // Coping: long pale stones round the edge, then the deck's pavers cut to it
  const wide = rects.map((q) => grow(q, W)), ring = []; wide.forEach(([a, b, c, d], i) => { const bits = [rect(a, b, c - a, W), rect(a, d - W, c - a, W), rect(a, b + W, W, d - b - 2 * W), rect(c - W, b + W, W, d - b - 2 * W)].flatMap((p) => { const [x, z] = p[0], w = p[1][0] - x, dd = p[2][1] - z; if (w > dd) { const n = Math.round(w / 0.82); return Array.from({ length: n }, (_, k) => rect(x + (k * w) / n, z, w / n, dd)); } const n = Math.max(1, Math.round(dd / 0.82)); return Array.from({ length: n }, (_, k) => rect(x, z + (k * dd) / n, w, dd / n)); }); ring.push(...without(bits, [...rects, ...holes, ...wide.slice(0, i)])); });
  const tone = () => Math.floor(r() * 4), T = STONES[stone], C = ['#ece4d5', '#e4dac8', '#f1eadd'], coping = laid(ring.map((poly, i) => ({ poly, color: C[i % 3] })), surfaceMaterial(kit, 'stone', '#fff', { scale: 0.9, bump: 0.45 }), { h: 0.1, bevel: 0.022, gap: 0.01, seed: 3 }, (i) => Math.atan2(i.hz - 2.4, i.hx), 0.5);
  const field = without(tiles(deck, 1.2, 0.6), [...wide, ...holes]).map((poly) => { const t = tone(); return { poly, color: T[t], tone: t }; }), paving = laid(field, surfaceMaterial(kit, 'stone', '#fff', { scale: 0.7, bump: 0.55 }), { h: 0.1, bevel: 0.008, gap: 0.011, seed: 6 }, (i) => Math.hypot(i.hx, i.hz - 2.4) + i.k * 0.8); coping.items.forEach((i) => { i.top = 0.012; }); g.add(coping, paving);
  return { g, rects, fill(y) { water.position.y = y; u.uFill.value = y; water.visible = y > -DEPTH + 0.02; }, water, shell, lamps, bulbs, coping, paving, aim() { u.uLamp.value = lamps; }, deck(k) { paving.userData.run(clamp(k * 1.25)); coping.userData.run(clamp((k - 0.2) / 0.8)); } };
}

/* ---------- The raised spa: stone sides, tile, water that spills into the pool ---------- */
export function spa(kit, u, [x0, z0, x1, z1], wallOf, { high = 0.36, spill = 1 } = {}) {
  const g = new Group(), mat = shellMaterial(u), t = 0.16, cap = surfaceMaterial(kit, 'stone', '#ece4d5', { scale: 0.9, bump: 0.4 }), w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, still = new Group();
  still.add(F.at(wallOf(w, high, 3), cx, 0, z1 - 0.06), F.at(wallOf(w, high, 4), cx, 0, z0 + 0.06, Math.PI), F.at(wallOf(d - 0.2, high, 5), x0 + 0.06, 0, cz, -Math.PI / 2)); for (const q of [[x0 - 0.04, z0 - 0.04, x1, z0 + 0.26], [x0 - 0.04, z1 - 0.26, x1, z1 + 0.04], [x0 - 0.04, z0 + 0.26, x0 + 0.26, z1 - 0.26]]) still.add(B(q[2] - q[0], 0.06, q[3] - q[1], cap, (q[0] + q[2]) / 2, high, (q[1] + q[3]) / 2)); g.add(F.fuse(still));
  const I = [x0 + 0.22, z0 + 0.22, x1 - t, z1 - 0.22], box = (a, y, h) => { const add = (ww, hh, x, yy, z, ry) => { const o = new Mesh(new PlaneGeometry(ww, hh), mat); o.position.set(x, yy, z); o.rotation.y = ry; o.userData.live = true; g.add(o); }; add(a[2] - a[0], h, (a[0] + a[2]) / 2, y - h / 2, a[1], 0); add(a[2] - a[0], h, (a[0] + a[2]) / 2, y - h / 2, a[3], 0); add(a[3] - a[1], h, a[0], y - h / 2, (a[1] + a[3]) / 2, Math.PI / 2); add(a[3] - a[1], h, a[2], y - h / 2, (a[1] + a[3]) / 2, Math.PI / 2); const f = floorQuad(a, y - h, mat); f.userData.live = true; g.add(f); };
  box(I, high, 0.4); box([I[0] + 0.3, I[1] + 0.3, I[2] - 0.3, I[3] - 0.3], high - 0.4, 0.4); { const f = new Mesh(new PlaneGeometry(d - 0.1, high + 0.5), mat); f.rotation.y = Math.PI / 2; f.position.set(x1 + 0.014, high / 2 - 0.27, cz); f.userData.live = true; g.add(f); const l = floorQuad([I[2], I[1], x1, I[3]], high - 0.03, mat); g.add(l); }
  const top = surface([[I[0], I[1], x1, I[3]]], u, high - 0.015); g.add(top);
  // the sheet of water over the low edge
  const su = { uT: u.uT, uNight: u.uNight }, sheet = new Mesh(new PlaneGeometry(I[3] - I[1], high + 0.1, 1, 1), new ShaderMaterial({ uniforms: su, transparent: true, depthWrite: false, side: 2, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float uT,uNight;${NOISE}void main(){float s=vn(vec2(v.x*34.,v.y*2.2+uT*3.2))*.6+vn(vec2(v.x*80.,v.y*3.+uT*4.4))*.4;float a=.22+.62*smoothstep(.42,.8,s);vec3 c=mix(vec3(.88,.96,.98),vec3(.45,.82,.9),uNight);gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}` })); sheet.rotation.y = Math.PI / 2; sheet.position.set(x1 + 0.034, high / 2 - 0.05, cz); sheet.renderOrder = 4; sheet.visible = !!spill; g.add(sheet);
  g.userData = { live: true, sheet, top }; return g;
}

/* ---------- Small things that belong round a pool ---------- */
export function chaise(k3, cloth) { const w = 0.68, g = group(F.soft(w, 0.06, 1.25, k3.oak, 0, 0.24, 0.28, 0.015), F.soft(w - 0.06, 0.1, 1.2, cloth, 0, 0.3, 0.29, 0.04), [[-1, -0.2], [1, -0.2], [-1, 0.8], [1, 0.8]].map(([a, z]) => B(0.05, 0.25, 0.05, k3.oak, a * (w / 2 - 0.05), 0, z))), b = group(F.soft(w, 0.05, 0.78, k3.oak, 0, 0, -0.39, 0.015), F.soft(w - 0.06, 0.1, 0.76, cloth, 0, 0.05, -0.39, 0.04), F.soft(0.42, 0.09, 0.2, k3.sand, 0, 0.15, -0.62, 0.04)); b.position.set(0, 0.25, -0.33); b.rotation.x = 0.62; g.add(b); return g; }
export function parasol(k3, r0 = 1.35) { const n = 8, g = new Group(), top = F.lathe([[0.02, 0.42], [r0 * 0.5, 0.25], [r0, 0], [r0, -0.1], [r0 - 0.01, -0.1], [r0 - 0.012, -0.004], [r0 * 0.5, 0.235], [0.02, 0.4]], k3.linen, 0, 2.15, 0, n); g.add(top, F.cyl(0.028, 0.028, 2.6, k3.oak), F.cyl(0.26, 0.28, 0.09, k3.slate), F.ball(0.04, k3.brass, 0, 2.6, 0)); return g; }
// A clear barrier along [x0, z0, x1, z1] with brass clamps and a gate gap on the house side
export function barrier([x0, z0, x1, z1]) { const g = new Group(), glass = plain('#cfe6ea', 0.06, 0, { transparent: true, opacity: 0.2, depthWrite: false }), rail = plain('#c39a45', 0.35, 0.8), run = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 1.35), turn = ax === bx; for (let i = 0; i < n; i += 1) { const u = (i + 0.5) / n, x = ax + (bx - ax) * u, z = az + (bz - az) * u, p = new Mesh(new PlaneGeometry(l / n - 0.07, 1.12), glass); p.material.side = 2; p.position.set(x, 0.66, z); p.rotation.y = turn ? Math.PI / 2 : 0; p.renderOrder = 4; p.userData = { live: true }; g.add(p); const s = group([-0.3, 0.3].map((k) => B(0.055, 0.17, 0.055, rail, turn ? 0 : k * (l / n), 0, turn ? k * (l / n) : 0)), B(turn ? 0.03 : l / n - 0.02, 0.035, turn ? l / n - 0.02 : 0.03, rail, 0, 1.21, 0)); s.position.set(x, 0, z); g.add(s); } }; run(x0, z0, x1, z0); run(x0, z1, x1, z1); run(x0, z0, x0, z1); run(x1, z0, x1, z1); return g; }
