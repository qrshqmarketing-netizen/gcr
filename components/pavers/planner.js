// The pattern planner: a house front at dusk with the picked paving in front of it. A new pattern is laid stone by stone, from the house out; a new
// color washes over the stones that are there. Three places: a driveway to a garage, a walk to the front door, a patio with a fire table.
import { AdditiveBlending, Color, Fog, Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three';
import { Surface, TONES, block, clamp, glow, grass, lamp, near, orbit, outBack, pathLight, seeded, smooth, surfaceMaterial, world } from './kit';
import { front, ground, patioSet, planting, pot, strip } from './yard';

export function flame(size = 0.5) {
  const u = { t: { value: 0 } };
  const m = new Mesh(new PlaneGeometry(size, size * 1.5), new ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: 'varying vec2 v;void main(){v=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 r=normalize(cross(up,vec3(0.,0.,1.)));gl_Position=projectionMatrix*(c+vec4(r*position.x+up*(position.y),0.));}',
    fragmentShader: `varying vec2 v;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}void main(){vec2 p=vec2((v.x-.5)*2.,v.y);p.x+=(f(vec2(p.x*2.,p.y*2.-t*1.9))-.5)*.75*p.y;float w=mix(.78,.06,pow(p.y,.7));float k=1.-smoothstep(w*.25,w,abs(p.x));
k*=smoothstep(.0,.08,p.y)*(1.-smoothstep(.35,1.,p.y+(f(vec2(p.x*3.,p.y*3.-t*2.6))-.5)*.7));vec3 c=mix(vec3(1.,.26,.04),vec3(1.,.78,.34),k);gl_FragColor=vec4(c*k*1.7,k);}`,
  }));
  m.position.y = size * 0.72; m.geometry.translate(0, 0, 0); m.renderOrder = 5;
  m.userData.tick = (t) => { u.t.value = t; };
  return m;
}

const bend = (z) => 1.35 * smooth(-2.4, 3.2, z);
const PLACES = {
  driveway: { strip: { half: 2.5, z0: -3.1, z1: 3.7 }, u: 0.21, view: { yaw: 0.42, pitch: 0.36, dist: 10.2, look: [0, 0.42, -0.5] } },
  walkway: { strip: { half: 0.92, z0: -3.1, z1: 3.9, cx: bend }, u: 0.16, view: { yaw: -0.36, pitch: 0.4, dist: 8.2, look: [0.35, 0.45, -0.7] } },
  patio: { strip: { half: 3.05, z0: -3.1, z1: 2.1 }, u: 0.2, view: { yaw: -0.5, pitch: 0.4, dist: 9.4, look: [0.1, 0.4, -0.8] } },
};
const LAWN = ['#5d6b35', '#75803f', '#4a5829', '#838749'];

export default function planner(kit, state) {
  const w = world({ fov: 30, sun: [-6.5, 4.6, 5.2], reach: 7.2, power: 3.1, small: kit.small, map: 2048 });
  w.scene.background = new Color('#0f0d0b'); w.scene.fog = new Fog('#0f0d0b', 10, 21);
  const cam = orbit(w.camera, { ...PLACES[state.place].view, sway: 0.13, drift: 0.035 });
  const sets = {}; let now = null; let laid = null; let since = 0; let color = state.color; let shift = 0; const wind = { value: 0 };
  const stoneMat = surfaceMaterial(kit, 'stone', '#fff', { scale: 0.75, bump: 1 }); const slabMat = surfaceMaterial(kit, 'concrete', '#fff', { scale: 0.42, bump: 0.8 });

  const make = (id) => {
    const p = PLACES[id]; const g = new Group(); const s = strip(p.strip); const rnd = seeded(id.length * 7);
    g.add(front(kit, id, -3.1), ground(kit, 'soil', '#2b2c18', 30, 22, -0.06, { scale: 0.5 }), s.bed(kit, '#8d7650'));
    const bed = 0.62;
    const kerb = new Surface(s.kerb(p.u).map((poly) => ({ poly, color: TONES[color][4], edge: true })), stoneMat, { h: 0.12, seed: 3 });
    g.add(kerb);
    const lawn = grass(kit, 26000, (r) => { const z = -3 + bed + Math.pow(r(), 0.8) * 7.4, x = (r() - 0.5) * (15 - z * 1.1); return s.inside(x, z, 0.035) ? null : [x, -0.045, z]; }, { seed: 5, tint: LAWN, time: wind });
    g.add(lawn);
    const spots = [];
    for (let x = -6.8; x < 6.9; x += 0.42) { if (s.inside(x, -2.7, 0.35)) continue; const k = Math.floor(rnd() * 4); spots.push([x + (rnd() - 0.5) * 0.2, -2.72 + rnd() * 0.24, k === 0 ? 0.24 + rnd() * 0.1 : k === 1 ? 0.3 : 0.5 + rnd() * 0.25, k]); }
    if (id === 'walkway') for (let z = -1.7; z < 3.6; z += 0.62) for (const side of [-1, 1]) { const e = s.edge(z, side, s.half + 0.3 + rnd() * 0.12); spots.push([e[0], e[1], ...(rnd() > 0.45 ? [0.44, 2] : [0.15, 0])]); }
    if (id === 'patio') for (let x = -3.4; x < 3.6; x += 0.55) spots.push([x, 2.45 + rnd() * 0.15, 0.36, rnd() > 0.35 ? 2 : 3]);
    g.add(planting(kit, spots, id.length));
    const lamps = { driveway: [[-2.85, 2.7], [-2.85, 0.4], [2.85, 2.7], [2.85, 0.4]], walkway: [[-1.02, -0.9], [2.5, 1.5], [0.06, 1.95], [1.55, -0.6]], patio: [[-3.4, 1.6], [3.4, 1.6], [-3.4, -0.6], [3.4, -0.6]] }[id];
    lamps.forEach(([x, z], i) => g.add(pathLight(x, z, 0, { light: i < (kit.small ? 2 : 4) })));
    let fire = null; let fireLight = null;
    if (id === 'patio') { g.add(patioSet(kit)); fire = flame(0.46); fire.position.set(0.2, 0.66, 0.5); fireLight = lamp(0.2, 0.8, 0.5, 4, 4.4, '#ff8d3c'); g.add(fire, fireLight, glow(1.9, 0.2, 0.6, 0.5, '#ff8a3a', 0.3)); }
    if (id === 'walkway') for (const x of [-1.02]) { g.add(pot(x, -2.45, 0.24, 0.5), planting(kit, [], 1)); const t = planting(kit, [[0, 0, 0.27, 0]], 8); t.position.set(x, 0.44, -2.45); g.add(t, block(1.9, 0.09, 0.62, slabMat, 0, -0.02, -2.78, { bevel: 0.015 })); }
    g.visible = false; w.scene.add(g);
    return { g, s, p, kerb, fire, fireLight };
  };
  const lay = (set, kind, instant) => {
    if (laid) { laid.parent.remove(laid); laid.dispose(); }
    const rnd = seeded(17); const flat = kind === 'concrete';
    const stones = set.s.lay(kind, set.p.u).map((poly) => ({ poly, color: TONES[color][flat ? 0 : Math.floor(rnd() * 4)], t: flat ? 0 : Math.floor(rnd() * 4), min: set.p.u * set.p.u * 0.12 }));
    laid = new Surface(stones, flat ? slabMat : stoneMat, { h: 0.12, bevel: flat ? 0.014 : 0.012, gap: flat ? 0.018 : 0.013, seed: 8 });
    stones.length = 0; let k = 0;
    for (const i of laid.items) { i.tone = i.t; i.wait = (i.z - set.s.z0) * 0.3 + Math.abs(i.x - set.s.cx(i.z)) * 0.12 + i.k * 0.22; if (flat) i.wait = i.z * 0.05 + 0.2; k = Math.max(k, i.wait); }
    laid.end = k + 0.8; laid.flat = flat; since = instant ? 99 : 0;
    set.g.add(laid);
  };
  let have = {};
  const set = (s, instant) => {
    const place = s.place !== have.place; const kind = s.pattern !== have.pattern;
    color = s.color;
    if (place) { if (now) now.g.visible = false; now = sets[s.place] ??= make(s.place); now.g.visible = true; Object.assign(cam.to, PLACES[s.place].view, { look: [...PLACES[s.place].view.look] }); Object.assign(cam.now, { ...PLACES[s.place].view, look: [...PLACES[s.place].view.look], dist: PLACES[s.place].view.dist * (instant ? 1 : 1.12) }); aim(); }
    if (place || kind) lay(now, s.pattern, instant);
    if (instant) paint(1);
    wash = 0; have = { ...s };
  };
  let wash = 9; const tone = new Color();
  const paint = (all, dt = 0) => {
    for (const i of laid.items) { const k = all ? 1 : clamp((wash - (i.z - now.s.z0) * 0.09) * 6 * dt); if (k > 0) laid.tintToward(i, tone.set(TONES[color][i.tone]), k); }
    for (const i of now.kerb.items) { const k = all ? 1 : clamp((wash - (i.z - now.s.z0) * 0.09) * 6 * dt); if (k > 0) now.kerb.tintToward(i, tone.set(TONES[color][4]), k); }
  };
  const aim = () => { for (const o of [cam.to, cam.now]) o.look[0] = PLACES[have.place ?? state.place].view.look[0]; };
  const api = {
    scene: w.scene, camera: w.camera, set, moving: true,
    // On a wide stage the controls lie over the left side, so the view moves the house to the right of them
    size(cw, ch, css) { const wide = css > 1050; shift = wide ? -0.17 : 0; cam.fit = wide ? 1.04 : clamp(1.45 / (cw / ch), 0.98, 1.5); if (shift) w.camera.setViewOffset(cw, ch, cw * shift, 0, cw, ch); else w.camera.clearViewOffset(); },
    update(t, dt, p, still) {
      wind.value = t; cam(t, dt, p, still);
      wash += dt; if (wash < 3.2) paint(false, dt);
      api.moving = still || since <= laid.end;
      if (since <= laid.end || still) {
        since += dt; const done = still || since > laid.end;
        for (const i of laid.items) { const k = done ? 1 : clamp((since - i.wait) / 0.55); const e = outBack(k); i.y = (1 - e) * (laid.flat ? 0.16 : 0.62); i.s = k <= 0 ? 0 : laid.flat ? 1 : 0.72 + 0.28 * smooth(0, 0.6, k); i.rx = (1 - smooth(0, 0.9, k)) * (i.k - 0.5) * 0.9; i.rz = (1 - smooth(0, 0.9, k)) * (0.5 - i.k) * 0.7; }
        laid.flush();
      }
      if (now.fire) { now.fire.userData.tick(t); now.fireLight.intensity = near(now.fireLight.intensity, 3.6 + Math.sin(t * 11) * 0.5 + Math.sin(t * 17.3) * 0.45, dt || 1, 12); }
    },
  };
  set(state, true);
  return api;
}
