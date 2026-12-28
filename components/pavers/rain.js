// "Puddles after rain, stones that rock": a wet corner of paving just after a shower. Drops fall from the eave into a puddle that mirrors the dusk
// and the garden lamps; the stone under the pointer rocks.
import { Color, DataTexture, Fog, Group, Mesh, PlaneGeometry, RGBAFormat, FloatType, Raycaster, ShaderMaterial, Vector2, Vector3, Plane, SphereGeometry } from 'three';
import { Surface, TONES, clamp, foliage, orbit, pathLight, pattern, plain, seeded, spray, surfaceMaterial, world, placeRock, rocks } from './kit';
import { ground } from './yard';

const DROPS = 12;
export default function rain(kit) {
  const w = world({ fov: 30, sun: [-4, 3, -4.4], reach: 3, power: 2.4, small: kit.small, color: '#ffc58c', sky: 0.5 });
  w.scene.background = new Color('#12100e'); w.scene.fog = new Fog('#12100e', 5, 11); w.scene.environmentIntensity = 0.8;
  const cam = orbit(w.camera, { yaw: 0.35, pitch: 0.36, dist: 4.9, look: [0.05, 0, -0.1], sway: 0.16, drift: 0.07 });
  const rnd = seeded(41); const t = TONES.gray;
  const low = (x, z) => Math.exp(-(((x - 0.15) / 0.95) ** 2 + ((z - 0.25) / 0.6) ** 2)); // where the paving has sunk
  const stones = pattern('running', -3.4, -4.2, 3.4, 2.2, 0.27).map((poly) => ({ poly, color: t[Math.floor(rnd() * 4)] }));
  const wet = surfaceMaterial(kit, 'stone', '#8f8a84', { scale: 0.85, bump: 0.75, roughness: 0.42 });
  const pave = new Surface(stones, wet, { h: 0.12, bevel: 0.012, gap: 0.014, seed: 4 }); w.scene.add(pave);
  pave.items.forEach((i) => { const b = low(i.hx, i.hz); i.base = -0.075 * b; i.gx = (low(i.hx, i.hz + 0.05) - low(i.hx, i.hz - 0.05)) * -0.4 + (i.k - 0.5) * 0.02 * b; i.gz = (low(i.hx + 0.05, i.hz) - low(i.hx - 0.05, i.hz)) * 0.4; i.rock = 0; i.vel = 0; });
  w.scene.add(ground(kit, 'sand', '#54452f', 8, 8, -0.085, { x: 0, z: -1 }));
  // The puddle: flat water over the dip. It mirrors the evening sky, the grasses and the two lamps, broken up by rings
  const ring = new DataTexture(new Float32Array(DROPS * 4), DROPS, 1, RGBAFormat, FloatType);
  const u = { rings: { value: ring }, now: { value: 0 }, eye: { value: new Vector3() } };
  const water = new Mesh(new PlaneGeometry(4, 3), new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 wp;void main(){vec4 q=modelMatrix*vec4(position,1.);wp=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: `varying vec3 wp;uniform sampler2D rings;uniform float now;uniform vec3 eye;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 lampAt(vec3 o,vec3 d,vec3 l){float k=max(0.,dot(d,normalize(l-o)));return vec3(1.,.66,.32)*(pow(k,1400.)*9.+pow(k,90.)*.55);}
vec3 scene(vec3 o,vec3 d){float y=d.y;float grass=.17+.1*n(vec2(d.x*26.,1.))+.05*n(vec2(d.x*90.,4.));
vec3 c=mix(vec3(.30,.19,.105),vec3(.035,.055,.1),smoothstep(.12,.62,y));c=mix(vec3(.05,.045,.025),c,smoothstep(grass-.03,grass+.03,y));
return c+lampAt(o,d,vec3(-1.55,.36,-2.15))+lampAt(o,d,vec3(1.45,.36,-2.15))+vec3(1.,.8,.55)*pow(max(0.,dot(d,normalize(vec3(-4.,3.,-4.4)))),160.)*1.6;}
void main(){float s=exp(-(pow((wp.x-.15)/.95,2.)+pow((wp.z-.25)/.6,2.)));float edge=s+.16*(n(wp.xz*3.4)-.5)+.07*(n(wp.xz*11.)-.5);float a=smoothstep(.36,.44,edge);if(a<.004)discard;
vec2 g=vec2(n(wp.xz*5.+now*.35)-.5,n(wp.zx*5.-now*.3)-.5)*.012;for(int i=0;i<${DROPS};i++){vec4 r=texelFetch(rings,ivec2(i,0),0);float t=now-r.z;if(t<0.||t>3.4)continue;vec2 v=wp.xz-r.xy;float l=length(v),f=l-t*.42;
g+=normalize(v+1e-4)*sin(f*52.)*exp(-f*f*70.)*exp(-t*1.25)*.085*r.w;}
vec3 V=normalize(wp-eye),N=normalize(vec3(g.x,1.,g.y));vec3 R=reflect(V,N);R.y=abs(R.y);float F=.05+.95*pow(1.-max(0.,dot(-V,N)),4.);float rim=smoothstep(.44,.37,edge)*.25;
vec3 c=scene(wp,R)*(.4+F*1.5);gl_FragColor=vec4(c+rim*vec3(.5,.36,.22)*(.25+F),a*mix(.7,.94,clamp(F*1.6,0.,1.)));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }));
  water.rotation.x = -Math.PI / 2; water.position.set(0.15, -0.012, 0.25); w.scene.add(water);
  // Planting at the back, two lamps
  const g = new Group(); const spots = [], loose = [];
  for (let x = -3; x < 3.2; x += 0.42) { spots.push({ x: x + rnd() * 0.2, z: -2.6 - rnd() * 0.3, t: 0.5 + rnd() * 0.35, color: rnd() > 0.5 ? '#b39a62' : '#5d6a45' }); loose.push({ x: x + rnd() * 0.3, y: 0.2, z: -3 - rnd() * 0.3, r: 0.32, color: '#596b3c' }); }
  g.add(spray(spots, { seed: 5, count: kit.small ? 50 : 90 }), foliage(loose, { seed: 6, density: 1300 }), ground(kit, 'soil', '#33271a', 9, 1.6, 0.012, { z: -3.1 })); w.scene.add(g);
  w.scene.add(pathLight(-1.55, -2.15, 0), pathLight(1.45, -2.15, 0));
  const drop = rocks(kit, Array.from({ length: DROPS }, () => [0, 0, 0, 0.011]), { seed: 3, colors: ['#ffffff'] }); drop.material.dispose(); drop.material = plain('#dfe8f5', 0.05, 0, { emissive: '#8a6a45', emissiveIntensity: 0.5 }); drop.geometry.dispose(); drop.geometry = new SphereGeometry(1, 10, 8); drop.castShadow = false; w.scene.add(drop);
  const ray = new Raycaster(), flat = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3(), at = new Vector2();
  const fall = Array.from({ length: DROPS }, (_, i) => ({ t0: i * 0.31 - 0.6, x: 0, z: 0, n: 0 }));
  const plan = (f, i) => { const r = seeded(i * 97 + f.n * 13 + 5); const a = r() * 6.28, d = Math.sqrt(r()) * 0.8; f.x = 0.15 + Math.cos(a) * d * 0.95; f.z = 0.25 + Math.sin(a) * d * 0.55; f.n += 1; }; fall.forEach(plan);
  return {
    scene: w.scene, camera: w.camera, moving: true,
    size(cw, ch) { cam.fit = clamp(1.25 / (cw / ch), 0.92, 1.25); },
    update(time, dt, p, still) {
      cam(time, dt, p, still); const now = still ? 2.4 : time; u.now.value = now; u.eye.value.copy(w.camera.position);
      const d = ring.image.data;
      fall.forEach((f, i) => { const period = DROPS * 0.31; if (now > f.t0 + period + 0.4) { f.t0 += period; plan(f, i); } const land = f.t0 + 0.6; d.set([f.x, f.z, land, 1], i * 4); const k = clamp((now - f.t0) / 0.6); const q = drop.userData.list[i]; q.x = f.x; q.z = f.z; q.y = 0; q.s = [0.008, 0.02, 0.008]; placeRock(drop, i, 2.3 * (1 - k * k), k > 0 && k < 1 ? 1 : 0); });
      ring.needsUpdate = true; drop.instanceMatrix.needsUpdate = true;
      let hover = null;
      if (!still && (p.tx || p.ty)) { w.camera.updateMatrixWorld(); ray.setFromCamera(at.set(p.tx, -p.ty), w.camera); if (ray.ray.intersectPlane(flat, hit)) hover = hit; }
      for (const i of pave.items) {
        const on = hover && Math.abs(hover.x - i.hx) < 0.27 && Math.abs(hover.z - i.hz) < 0.135; const want = on ? clamp((hover.x - i.hx) / 0.27, -1, 1) * 0.05 : 0;
        if (!still) { i.vel += ((want - i.rock) * 90 - i.vel * 7) * dt; i.rock += i.vel * dt; }
        i.y = i.base + Math.abs(i.rock) * 0.12; i.rx = i.gx; i.rz = i.gz - i.rock;
      }
      pave.flush();
    },
  };
}
