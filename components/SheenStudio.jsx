'use client';

import { useEffect, useRef } from 'react';
import { EXTERIOR } from '@/data/exterior';

// Flat, satin and semi-gloss as three painted samples under studio lights. The pictures (scripts/exterior-painting/ray.py) show first; with
// WebGL the same scene is drawn live and the lights drift, or follow the mouse, so the difference in shine is easy to see.
const ITEMS = EXTERIOR.sheen.items;
const LOOK = { flat: [1, 0, 2.6], satin: [0.4, 0.55, 1.2], gloss: [0.03, 1, 0.4] };
const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;varying vec2 v;uniform vec2 L;uniform vec3 K;uniform float px;
float s(float a,float b,float x){return smoothstep(a,b,x);}
float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bx(vec3 d,vec3 c,vec3 u,float a,float b,float k){c=normalize(c);u=normalize(u-c*dot(u,c));vec3 w=cross(c,u);float q=dot(d,c);if(q<=0.)return 0.;return (1.-s(a-k*.5,a+k,abs(dot(d,u)/q)))*(1.-s(b-k*.5,b+k,abs(dot(d,w)/q)));}
vec3 env(vec3 d,float r){float k=.03+r*.75;vec3 c=vec3(.95,.97,1.)*(.16+.22*s(-.5,1.,d.y)-.1*s(0.,.7,-d.y));
c+=vec3(1.,.97,.92)*bx(d,vec3(-.8,.45,.75),vec3(0,0,1),.42,.75,k)*3.1/(1.+r*1.6);c+=vec3(1.,.94,.84)*bx(d,vec3(1.,.25,.35),vec3(0,0,1),.12,.9,k)*2.2/(1.+r*2.);return c+bx(d,vec3(.1,1.,.1),vec3(1,0,0),.8,.35,k)*1.4/(1.+r);}
float w(vec3 a,vec3 l,float p){return clamp((dot(a,normalize(l))+p)/(1.+p),0.,1.);}
vec3 dif(vec3 a){return vec3(1.,.97,.92)*w(a,vec3(-.8,.5,.75),.25)*.92+vec3(1.,.93,.82)*w(a,vec3(1.,.25,.35),.1)*.3+.12+.13*(a.y*.5+.5);}
void main(){vec2 u=v*1.02;float r2=dot(u,u),a=1.-s(1.-px*2.,1.,sqrt(r2));if(a<=0.){gl_FragColor=vec4(0);return;}
vec3 N=vec3(u,sqrt(max(0.,1.-r2)));vec3 q=N*34.;float e=.35;N=normalize(N-K.z*.012*(vec3(n(q+vec3(e,0,0)),n(q+vec3(0,e,0)),n(q+vec3(0,0,e)))-n(q)));
vec3 R=reflect(vec3(0,0,-1),N);float cy=cos(L.x),sy=sin(L.x),cx=cos(L.y),sx=sin(L.y);mat3 M=mat3(cy,0,-sy,0,1,0,sy,0,cy)*mat3(1,0,0,0,cx,sx,0,-sx,cx);
float f=.04+.96*pow(1.-clamp(N.z,0.,1.),5.);vec3 c=pow(vec3(.184,.373,.357),vec3(2.2))*dif(M*N)*1.25+env(M*R,K.x)*(f*.8+.045)*K.y;
c*=1.05;c=pow(clamp(c*(1.+c*.1)/(1.+c*.36)*1.1,0.,1.),vec3(1./2.2));gl_FragColor=vec4(c*a,a);}`;

export default function SheenStudio() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const root = ref.current;
    const outs = [...root.querySelectorAll('canvas')];
    const size = Math.min(520, Math.round(outs[0].clientWidth * Math.min(2, window.devicePixelRatio || 1)));
    let gl, raf = 0, prog, on = false;
    const at = [0, 0], to = [0, 0];
    let mouse = 0;
    const setup = () => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      gl = c.getContext('webgl', { premultipliedAlpha: true, antialias: false });
      if (!gl) return false;
      prog = gl.createProgram();
      for (const [t, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p');
      gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(prog, 'px'), 1 / size);
      outs.forEach((o) => { o.width = o.height = size; });
      return true;
    };
    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      if (t - mouse > 2500) { to[0] = Math.sin(t / 2600) * 0.55; to[1] = Math.sin(t / 3700) * 0.16; }
      at[0] += (to[0] - at[0]) * 0.045; at[1] += (to[1] - at[1]) * 0.045;
      gl.uniform2f(gl.getUniformLocation(prog, 'L'), at[0], at[1]);
      outs.forEach((o, i) => {
        gl.uniform3fv(gl.getUniformLocation(prog, 'K'), LOOK[ITEMS[i].id]);
        gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
        const x = o.getContext('2d'); x.clearRect(0, 0, size, size); x.drawImage(gl.canvas, 0, 0);
      });
      root.dataset.live = '';
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !gl && !setup()) { io.disconnect(); return; }
      if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(frame); } else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
    }, { rootMargin: '80px' });
    io.observe(root);
    const move = (e) => { if (e.pointerType !== 'mouse') return; const b = root.getBoundingClientRect(); mouse = performance.now(); to[0] = (0.5 - (e.clientX - b.left) / b.width) * 1.7; to[1] = ((e.clientY - b.top) / b.height - 0.5) * 0.7; };
    root.addEventListener('pointermove', move);
    return () => { io.disconnect(); cancelAnimationFrame(raf); root.removeEventListener('pointermove', move); gl?.getExtension('WEBGL_lose_context')?.loseContext(); };
  }, []);
  return (
    <ul className="lx-sheens" ref={ref}>
      {ITEMS.map((s) => (
        <li key={s.id}>
          <div aria-hidden="true"><img src={`/images/exterior-painting/sheen-${s.id}.webp`} alt="" loading="lazy" decoding="async" /><canvas /></div>
          <h3>{s.name}</h3><p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
