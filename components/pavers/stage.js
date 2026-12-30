// The 3D engine of the Pavers and Cement page and the Full Home Remodel page (owner, December 28 2026: "make the images into three js or webgl … represent the section
// instead of the images"). Fetched by Scene.jsx only when a scene is about to scroll into view. One WebGL context draws every scene and copies
// it onto that scene's own canvas, so the page never holds more than one; textures and light are made once and shared. Only scenes on screen
// are drawn, and the resolution steps down by itself on a slow device. No pictures are downloaded: every surface is made here on the GPU.
import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, Color, LinearFilter, LinearMipmapLinearFilter, Mesh,
  MeshBasicMaterial, NoColorSpace, OrthographicCamera, PCFShadowMap, PMREMGenerator, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, BackSide,
  UnsignedByteType, WebGLRenderTarget, WebGLRenderer,
} from 'three';

const NOISE = `
float hh(vec2 p,float s){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+s*.137);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 u,float f,float s){vec2 p=u*f,i=floor(p),t=fract(p);t=t*t*t*(t*(t*6.-15.)+10.);
return mix(mix(hh(mod(i,f),s),hh(mod(i+vec2(1,0),f),s),t.x),mix(hh(mod(i+vec2(0,1),f),s),hh(mod(i+1.,f),s),t.x),t.y);}
float fb(vec2 u,float f,float s){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(u,f,s+float(i));f*=2.;a*=.5;}return r;}
float vg(vec2 u,vec2 f,float s){vec2 p=u*f,i=floor(p),t=fract(p);t=t*t*(3.-2.*t);return mix(mix(hh(mod(i,f),s),hh(mod(i+vec2(1,0),f),s),t.x),mix(hh(mod(i+vec2(0,1),f),s),hh(mod(i+1.,f),s),t.x),t.y);}
vec3 wo(vec2 u,float f,float s){vec2 p=u*f,i=floor(p),t=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,f);
vec2 o=vec2(hh(c,s),hh(c,s+7.));float d=length(g+o-t);if(d<a){b=a;a=d;id=hh(c,s+3.);}else if(d<b)b=d;}return vec3(a,b,id);}`;

// Height and colour (a multiplier near 1) of every surface; tiles without a seam
const SURFACES = {
  stone: `h=.55*fb(u,6.,1.)+.3*vn(u,90.,2.)+.25*vn(u,190.,5.);vec3 g=wo(u,46.,3.);float pit=smoothstep(.3,.08,g.x)*step(.72,g.z);h-=pit*.55;
vec3 k=wo(u,120.,9.);float ag=smoothstep(.42,.2,k.x)*step(.6,k.z);float v=.8+.34*(fb(u,4.,11.)-.5)+.16*(vn(u,150.,4.)-.5);c=vec3(v);c=mix(c,vec3(k.z>.84?1.14:.52),ag*.42);c*=1.-pit*.4;c*=mix(vec3(1.05,1.,.93),vec3(.95,1.,1.06),vn(u,5.,21.));r=.86-.12*ag+.1*vn(u,60.,8.);`,
  concrete: `float br=fb(vec2(u.x*1.,u.y),3.,1.);h=.35*br+.22*vn(vec2(u.x*.5+.5,u.y),110.,2.)+.18*vn(u,200.,6.);vec3 g=wo(u,40.,3.);float pit=smoothstep(.16,.04,g.x)*step(.8,g.z);h-=pit*.5;
float v=.86+.26*(fb(u,3.,14.)-.5)+.07*(vn(u,180.,4.)-.5);c=vec3(v)*mix(vec3(1.02,1.,.96),vec3(.97,1.,1.03),vn(u,4.,8.));c*=1.-pit*.25;r=.82+.12*br;`,
  soil: `h=.7*fb(u,8.,1.)+.35*fb(u,40.,3.);vec3 g=wo(u,26.,3.);float p=smoothstep(.36,.2,g.x)*step(.7,g.z);h+=p*.4;float v=.62+.8*(fb(u,14.,9.)-.35);c=vec3(v,v*.97,v*.92);c=mix(c,vec3(1.25,1.2,1.1),p*.5);r=.97;`,
  sand: `h=.35*fb(u,5.,1.)+.5*vn(u,220.,2.)+.2*vn(u,120.,7.);float v=.9+.22*(vn(u,230.,4.)-.5)+.12*(fb(u,5.,9.)-.5);c=vec3(v);r=.95;`,
  stucco: `h=.5*fb(u,30.,1.)+.35*fb(u,70.,4.);float v=.95+.08*(fb(u,4.,9.)-.5);c=vec3(v);r=.94;`,
  wood: `float w=fb(vec2(u.x,u.y),4.,2.);float g=vn(vec2(u.x*.04+.5,u.y),200.,3.)*.6+vn(vec2(u.x*.02+.5,u.y),90.,5.)*.6;float ring=.5+.5*sin((u.y*8.+w*1.4+.15*sin(u.x*6.2831))*6.2831*2.);
h=.3*g+.12*ring;float v=.66+.34*g+.2*ring*w;c=vec3(v,v*.95,v*.88);r=.52+.2*g;`,
  rock: `h=.8*fb(u,5.,1.)+.3*fb(u,30.,3.);float v=.75+.6*(fb(u,6.,9.)-.4);c=vec3(v);r=.9;`,
};
// Indoors (components/remodel/)
Object.assign(SURFACES, {
  // oak boards, two long and eight wide in a tile, their joints staggered
  plank: `float row=floor(u.y*8.);float q=u.x*2.+hh(vec2(row,1.),2.)*2.;float id=hh(vec2(row,mod(floor(q),2.)),5.);float fx=fract(q),fy=fract(u.y*8.);vec2 g=vec2(u.x,u.y+id*.37);
float grain=vg(g,vec2(6.,260.),3.)*.6+vg(g,vec2(3.,90.),5.)*.5;float w=fb(vec2(u.x,u.y+id),4.,2.);float ring=.5+.5*sin((u.y*26.+w*3.+id*9.)*6.2831);float seam=min(smoothstep(0.,.03,fy)*smoothstep(1.,.97,fy),smoothstep(0.,.004,fx)*smoothstep(1.,.996,fx));
h=.16*grain+.9*seam;float v=(.74+.34*(id-.5)+.2*grain+.12*ring*w)*mix(.42,1.,seam);c=vec3(v,v*(.985-.03*id),v*(.95-.07*id));r=.44+.14*grain;`,
  // Calacatta: soft clouds, a few long gray veins, a little gold beside them
  marble: `vec2 q=u+.16*vec2(fb(u,3.,1.),fb(u,3.,5.));float a=abs(fb(q,2.,9.)-.47),b=abs(fb(q+.31,4.,17.)-.46);float v1=smoothstep(.05,.0,a)*smoothstep(.35,.6,fb(u,3.,41.)+.12),v2=smoothstep(.018,0.,b)*.5;float cl=fb(u,3.,23.);
h=0.;c=vec3(1.)-.09*cl;c=mix(c,vec3(.5,.49,.49),v1*.72);c=mix(c,vec3(.68,.62,.52),smoothstep(.1,.03,a)*.2+v2*.55);r=.17+.05*cl;`,
  cloth: `vec2 k=u*120.;float w=mod(floor(k.x)+floor(k.y),2.);vec2 f=fract(k)-.5;float t=w>.5?.25-f.x*f.x:.25-f.y*f.y;h=t*2.4+.3*vn(u,90.,2.)+.3*fb(u,5.,8.);float v=.84+.2*t+.16*(vn(u,120.,4.)-.5)+.1*(fb(u,6.,9.)-.5);c=vec3(v);r=.95;`,
  boucle: `vec3 g=wo(u,60.,3.);float d=smoothstep(.75,.05,g.x);h=d+.4*fb(u,8.,1.);float v=.7+.34*d+.08*(g.z-.5);c=vec3(v);r=.97;`,
  leather: `vec3 g=wo(u,70.,3.);float d=smoothstep(0.,.2,g.y-g.x);h=d*.5+.4*fb(u,5.,2.);float v=.82+.12*d+.3*(fb(u,4.,9.)-.5);c=vec3(v);r=.46+.16*fb(u,8.,3.);`,
  plaster: `h=.3*fb(u,9.,1.)+.12*vn(u,120.,2.);float v=.97+.05*(fb(u,3.,9.)-.5);c=vec3(v);r=.9;`,
  // handmade glazed tile, upright, each one its own tone and lean
  zellige: `vec2 k=u*vec2(12.,6.);vec2 i=floor(k),f=fract(k);float id=hh(i,3.);float e=min(smoothstep(0.,.05,f.x)*smoothstep(1.,.95,f.x),smoothstep(0.,.025,f.y)*smoothstep(1.,.975,f.y));h=e*.8+(f.x-.5)*(id-.5)*.4+(f.y-.5)*(hh(i,8.)-.5)*.5+.2*fb(u,14.,2.);float v=mix(.62,.9+.16*(id-.5)+.1*(fb(u,20.,5.)-.5),e);c=vec3(v);r=mix(.9,.14+.12*vn(u,30.,4.),e);`,
  batt: `h=.8*fb(u,12.,1.)+.5*vg(u+.02*fb(u,8.,3.),vec2(30.,140.),4.);float v=.78+.5*(fb(u,18.,9.)-.45);c=vec3(v);r=1.;`,
  paper: `h=.3*vn(u,160.,2.)+.5*fb(u,3.,1.);float v=.95+.05*(vn(u,190.,4.)-.5)+.06*(fb(u,4.,9.)-.5);c=vec3(v);r=.93;`,
});
const BUMP = { plank: 1.6, marble: 0.2, cloth: 2.4, boucle: 4, leather: 1.6, plaster: 0.7, zellige: 2.6, batt: 5, paper: 0.8, stone: 2.6, concrete: 1.5, soil: 6, sand: 1.8, stucco: 2.4, wood: 1.4, rock: 5 };

const FLAT = 'varying vec2 vu;void main(){vu=uv;gl_Position=vec4(position.xy,0.,1.);}';

function bake(renderer, name, size) {
  const quad = new Mesh(new BufferGeometry());
  quad.geometry.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  quad.geometry.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  quad.frustumCulled = false;
  const scene = new Scene(); scene.add(quad);
  const cam = new OrthographicCamera();
  const body = `precision highp float;varying vec2 vu;${NOISE}void surf(vec2 u,out float h,out vec3 c,out float r){${SURFACES[name]}}`;
  const pass = (main) => {
    const t = new WebGLRenderTarget(size, size, { type: UnsignedByteType, wrapS: RepeatWrapping, wrapT: RepeatWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false, colorSpace: NoColorSpace });
    t.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    quad.material = new ShaderMaterial({ vertexShader: FLAT, fragmentShader: body + main, depthTest: false });
    renderer.setRenderTarget(t); renderer.render(scene, cam);
    quad.material.dispose();
    return t;
  };
  const e = (1 / size).toFixed(6);
  // Colour is kept at half strength so grains brighter than 1 survive 8 bits; materials multiply it back
  const map = pass('void main(){float h,r;vec3 c;surf(vu,h,c,r);gl_FragColor=vec4(clamp(c*.5,0.,1.),1.);}');
  const nrm = pass(`void main(){float a,b,d,r;vec3 c;surf(vu,a,c,r);surf(vu+vec2(${e},0.),b,c,r);surf(vu+vec2(0.,${e}),d,c,r);gl_FragColor=vec4(normalize(vec3(a-b,a-d,${(1 / (BUMP[name] * 1.6)).toFixed(4)}))*.5+.5,1.);}`);
  const rgh = pass('void main(){float h,r;vec3 c;surf(vu,h,c,r);gl_FragColor=vec4(1.,clamp(r,0.,1.),0.,1.);}');
  quad.geometry.dispose();
  return { map: map.texture, normalMap: nrm.texture, roughnessMap: rgh.texture, targets: [map, nrm, rgh] };
}

// The light everything stands in: a cool evening sky, a low warm sun behind soft clouds, a warm bounce from the ground
function environment(renderer) {
  const s = new Scene();
  const dome = new Mesh(new SphereGeometry(20, 32, 16), new ShaderMaterial({ side: BackSide, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(vec3(.62,.42,.27),vec3(.17,.21,.3),smoothstep(0.,.55,y));c=mix(c,vec3(.13,.1,.075),smoothstep(.02,-.2,y));
float s=max(0.,dot(n,normalize(vec3(-.75,.34,.5))));c+=vec3(1.,.62,.3)*(pow(s,6.)*1.3+pow(s,60.)*9.);gl_FragColor=vec4(c,1.);}` }));
  s.add(dome);
  const box = (x, y, z, w, h, d, col, k) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(col).multiplyScalar(k) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(2, 11, -3, 9, 5, 0.2, '#cfd9ec', 2.2); // the sky's brightest part overhead
  box(12, 3.4, -5, 2, 5, 0.2, '#ffc98a', 4); // a lit window
  s.add(new AmbientLight('#fff', 0));
  const g = new PMREMGenerator(renderer);
  const t = g.fromScene(s, 0.02);
  g.dispose();
  s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return t;
}

const clampSplit = (x) => Math.min(1, Math.max(0, x ?? 0.5));
let shared = null; let none = null;

function create() {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, depth: true, premultipliedAlpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
  if (!context) throw new Error('no WebGL');
  const renderer = new WebGLRenderer({ canvas, context });
  const small = window.matchMedia('(max-width: 809px)').matches;
  renderer.setPixelRatio(1);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.autoClear = false;
  renderer.setClearColor(0, 0);
  const size = small ? 512 : 1024;
  const textures = {};
  const tex = (name) => { if (!textures[name]) { textures[name] = bake(renderer, name, size); renderer.setRenderTarget(null); } return textures[name]; };
  const env = environment(renderer);
  renderer.setRenderTarget(null);
  const views = new Set();
  let raf = 0; let last = 0; let W = 0; let H = 0; let slow = 0; let quality = 1; let dead = false;
  let calm = 0; let fast = 0; let drops = 0; // no judging of speed before `calm`: building a scene stalls a few frames
  const cap = small ? 1.75 : 2;

  const fit = (v) => {
    const b = v.canvas.getBoundingClientRect();
    const k = Math.min(cap, window.devicePixelRatio || 1) * quality;
    const w = Math.max(2, Math.round(b.width * k)); const h = Math.max(2, Math.round(b.height * k));
    if (v.w === w && v.h === h) return;
    v.w = w; v.h = h; v.canvas.width = w; v.canvas.height = h;
    if (w > W || h > H) { W = Math.max(W, w); H = Math.max(H, h); renderer.setSize(W, H, false); }
    v.scene.size?.(w, h, b.width);
    const c = v.scene.camera; c.aspect = w / h; c.updateProjectionMatrix();
    v.dirty = true;
  };
  const draw = (v) => {
    renderer.shadowMap.needsUpdate = v.scene.moving !== false || v.fresh !== v.scene; v.fresh = v.scene; // shadows are drawn again only while something casts a new one
    renderer.setViewport(0, 0, v.w, v.h); renderer.setScissor(0, 0, v.w, v.h); renderer.setScissorTest(true);
    renderer.setClearColor(0, 0); renderer.clear(); // a scene with its own background leaves its color behind
    // `worlds`: two scenes seen from one spot, the first left of `split` (0 to 1), the second right of it (the before and after room)
    if (v.scene.worlds) v.scene.worlds.forEach((s, i) => { const x = Math.round(v.w * clampSplit(v.scene.split)); const [a, b] = i ? [x, v.w - x] : [0, x]; if (b < 1) return; renderer.shadowMap.needsUpdate = renderer.shadowMap.needsUpdate || v.freshWorld !== v.scene || v.scene.moving !== false; renderer.setScissor(a, 0, b, v.h); renderer.render(s, v.scene.camera); if (i) v.freshWorld = v.scene; });
    else renderer.render(v.scene.scene, v.scene.camera);
    v.ctx.clearRect(0, 0, v.w, v.h);
    v.ctx.drawImage(canvas, 0, H - v.h, v.w, v.h, 0, 0, v.w, v.h);
    v.dirty = false;
    if (!v.live) { v.live = true; v.onLive?.(); }
    v.after?.(v.scene, v.w, v.h);
  };
  // A canvas goes blank when its size changes, so it is drawn again at once, not a frame later (that showed as a flicker)
  const refit = (v) => { fit(v); if (v.dirty && v.on && v.ready && v.live) draw(v); };
  const frame = (now) => {
    raf = 0;
    if (dead) return;
    const gap = now - last; const dt = gap > 0 ? Math.min(0.05, gap / 1000) : 0.001; last = now;
    let any = false;
    for (const v of views) {
      if (!v.on || !v.ready || (v.held && !v.dirty)) continue;
      if (v.still) { if (v.dirty) { v.scene.update(0, 0, v.pointer, true); draw(v); } continue; }
      any = true;
      v.t += dt;
      v.pointer.x += (v.pointer.tx - v.pointer.x) * Math.min(1, dt * 4); v.pointer.y += (v.pointer.ty - v.pointer.y) * Math.min(1, dt * 4);
      v.scene.update(v.t, dt, v.pointer, false);
      draw(v);
    }
    // Slow frames one after another: draw fewer pixels. Four smooth seconds: back up again, unless it was slow twice
    if (any && now > calm) {
      if (gap > 30 && gap < 400) { slow += 1; fast = 0; } else { slow = Math.max(0, slow - 0.5); fast += 1; }
      if (slow > 18 && quality > 0.65) { quality *= 0.8; slow = 0; fast = 0; drops += 1; calm = now + 600; views.forEach(refit); }
      else if (fast > 240 && quality < 1 && drops < 3) { quality = Math.min(1, quality / 0.8); fast = 0; calm = now + 600; views.forEach(refit); }
    }
    if (any && [...views].some((v) => v.on && !v.still && !v.held)) wake();
  };
  const wake = () => { if (!raf && !dead && !document.hidden) raf = requestAnimationFrame(frame); };
  const seen = () => { last = performance.now(); calm = Math.max(calm, last + 500); wake(); };
  document.addEventListener('visibilitychange', seen);

  const api = {
    renderer, env, tex, small,
    async add(target, build, { still = false, state, onLive, onLost, after } = {}) {
      const v = { canvas: target, ctx: target.getContext('2d'), still, t: 0, on: false, held: false, ready: false, dirty: true, live: false, pointer: { x: 0, y: 0, tx: 0, ty: 0 }, onLive, onLost, after, w: 0, h: 0 };
      views.add(v);
      calm = performance.now() + 4000;
      v.scene = build(api, state);
      const worlds = v.scene.worlds ?? [v.scene.scene];
      worlds.forEach((s) => { s.environment = env.texture; });
      fit(v);
      if (state !== undefined) v.scene.set?.(state, true);
      try { for (const s of worlds) await renderer.compileAsync(s, v.scene.camera); } catch { /* the first frame compiles it instead */ }
      if (dead) return null;
      v.ready = true; calm = performance.now() + 1500; slow = 0; wake();
      return {
        view: v,
        show(on) { if (v.on === on) return; v.on = on; if (on) { refit(v); seen(); } },
        set(s) { v.scene.set?.(s, still); v.dirty = true; wake(); },
        hold(h) { v.held = h; if (!h) seen(); },
        resize() { refit(v); wake(); },
        point(x, y) { v.pointer.tx = x; v.pointer.ty = y; },
        // Keeps the last frame for a dissolve
        copy(to) { to.width = v.w; to.height = v.h; to.getContext('2d').drawImage(target, 0, 0); },
        remove() { views.delete(v); worlds.forEach(clean); if (!views.size) destroy(); },
      };
    },
  };
  const clean = (s) => s.traverse((o) => { o.geometry?.dispose(); o.dispose?.(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (!m) return; if (m.userData.own) m.map?.dispose(); m.dispose(); }); });
  const destroy = () => {
    if (dead) return;
    dead = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', seen);
    Object.values(textures).forEach((t) => t.targets.forEach((x) => x.dispose())); env.dispose();
    renderer.dispose(); renderer.forceContextLoss();
    if (shared === api) shared = null;
  };
  canvas.addEventListener('webglcontextlost', (e) => {
    if (dead) return;
    e.preventDefault(); dead = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', seen);
    if (shared === api) shared = null;
    views.forEach((v) => v.onLost?.());
  });
  return api;
}

export function stage() {
  // Throws without WebGL, and doesn't try again: the still pictures stay
  if (none) throw none;
  if (!shared) { try { shared = create(); } catch (e) { none = e; throw e; } }
  return shared;
}
