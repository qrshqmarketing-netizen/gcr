// A small path tracer in a WebGL2 shader: boxes, rounded boxes, cylinders, capsules and ellipsoids with procedural wood, stone, tile, fabric
// and metal, lit by soft area lights and a sky. Run by render.mjs in headless Chrome.
const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D P, G; uniform int NG, NL, frame, depth, guide; uniform vec2 res; uniform vec3 eye, cx, cy, cz; uniform float lens, focus;
uniform vec3 sky0, sky1, bg0, bg1; uniform vec3 Lc[12], Lu[12], Lv[12], Le[12]; uniform vec2 shift;
out vec4 o;
uvec4 S; uvec4 pcg(uvec4 v){v=v*1664525u+1013904223u;v.x+=v.y*v.w;v.y+=v.z*v.x;v.z+=v.x*v.y;v.w+=v.y*v.z;v^=v>>16u;v.x+=v.y*v.w;v.y+=v.z*v.x;v.z+=v.x*v.y;v.w+=v.y*v.z;return v;}
vec4 rnd(){S=pcg(S);return vec4(S)/4294967295.;}
float h3(vec3 p){uvec4 q=pcg(uvec4(ivec4(ivec3(floor(p)),7)+100000));return float(q.x)/4294967295.;}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.1;a*=.5;}return s;}
vec4 T(int i,int k){return texelFetch(P,ivec2(k,i),0);}
bool slab(vec3 ro,vec3 inv,vec3 a,vec3 b,float tm){vec3 t0=(a-ro)*inv,t1=(b-ro)*inv,mn=min(t0,t1),mx=max(t0,t1);float n=max(max(mn.x,mn.y),mn.z),f=min(min(mx.x,mx.y),mx.z);return f>=max(n,0.)&&n<tm;}
float bx(vec3 ro,vec3 rd,vec3 h,out vec3 n){vec3 m=1./rd,q=m*ro,k=abs(m)*h,t1=-q-k,t2=-q+k;float a=max(max(t1.x,t1.y),t1.z),b=min(min(t2.x,t2.y),t2.z);if(a>b||b<0.)return -1.;if(a>1e-4){n=-sign(rd)*step(t1.yzx,t1)*step(t1.zxy,t1);return a;}n=sign(rd)*step(t2,t2.yzx)*step(t2,t2.zxy);return b;}
float rb(vec3 ro,vec3 rd,vec3 size,float rad){vec3 m=1./rd,n=m*ro,k=abs(m)*(size+rad),t1=-n-k,t2=-n+k;float tN=max(max(t1.x,t1.y),t1.z),tF=min(min(t2.x,t2.y),t2.z);if(tN>tF||tF<0.)return -1.;float t=tN;vec3 pos=ro+t*rd,s=sign(pos);ro*=s;rd*=s;pos*=s;pos-=size;pos=max(pos.xyz,pos.yzx);if(min(min(pos.x,pos.y),pos.z)<0.)return t;
vec3 oc=ro-size,dd=rd*rd,oo=oc*oc,od=oc*rd;float ra2=rad*rad;t=1e20;{float b=od.x+od.y+od.z,c=oo.x+oo.y+oo.z-ra2,h=b*b-c;if(h>0.)t=-b-sqrt(h);}
{float a=dd.y+dd.z,b=od.y+od.z,c=oo.y+oo.z-ra2,h=b*b-a*c;if(h>0.){h=(-b-sqrt(h))/a;if(h>0.&&h<t&&abs(ro.x+rd.x*h)<size.x)t=h;}}
{float a=dd.z+dd.x,b=od.z+od.x,c=oo.z+oo.x-ra2,h=b*b-a*c;if(h>0.){h=(-b-sqrt(h))/a;if(h>0.&&h<t&&abs(ro.y+rd.y*h)<size.y)t=h;}}
{float a=dd.x+dd.y,b=od.x+od.y,c=oo.x+oo.y-ra2,h=b*b-a*c;if(h>0.){h=(-b-sqrt(h))/a;if(h>0.&&h<t&&abs(ro.z+rd.z*h)<size.z)t=h;}}
return t>1e19?-1.:t;}
float cap(vec3 ro,vec3 rd,vec3 pa,vec3 pb,float r,out vec3 n){vec3 ba=pb-pa,oa=ro-pa;float bb=dot(ba,ba),bd=dot(ba,rd),bo=dot(ba,oa),ro_=dot(rd,oa),oo=dot(oa,oa),a=bb-bd*bd,b=bb*ro_-bo*bd,c=bb*oo-bo*bo-r*r*bb,h=b*b-a*c;if(h>=0.){float t=(-b-sqrt(h))/a,y=bo+t*bd;if(y<=0.||y>=bb){vec3 oc=y<=0.?oa:ro-pb;b=dot(rd,oc);c=dot(oc,oc)-r*r;h=b*b-c;if(h<=0.)return -1.;t=-b-sqrt(h);}
vec3 p=ro+t*rd;float k=clamp(dot(p-pa,ba)/bb,0.,1.);n=normalize(p-pa-k*ba);return t;}return -1.;}
float cyl(vec3 ro,vec3 rd,float r,float hh,out vec3 n){float a=rd.x*rd.x+rd.z*rd.z,b=ro.x*rd.x+ro.z*rd.z,c=ro.x*ro.x+ro.z*ro.z-r*r,h=b*b-a*c;if(h<0.)return -1.;h=sqrt(h);float t=(-b-h)/a,y=ro.y+t*rd.y;if(t>1e-4&&abs(y)<hh){n=vec3(ro.x+t*rd.x,0,ro.z+t*rd.z)/r;return t;}t=((rd.y<0.?hh:-hh)-ro.y)/rd.y;if(t>1e-4&&abs(b+a*t)<h){n=vec3(0,-sign(rd.y),0);return t;}return -1.;}
struct H{float t;vec3 n,p;int i;};
float one(int i,vec3 ro,vec3 rd,out vec3 n,out vec3 lp){vec4 a=T(i,0),b=T(i,1),c=T(i,2);int ty=int(a.x);if(ty==3){float t=cap(ro,rd,b.xyz,c.xyz,b.w,n);lp=ro+rd*t;return t;}
vec3 q=ro-b.xyz,d=rd;float cs=a.z,sn=a.w;if(ty==6){q.yz=vec2(cs*q.y-sn*q.z,sn*q.y+cs*q.z);d.yz=vec2(cs*d.y-sn*d.z,sn*d.y+cs*d.z);}else if(ty==7){q.xy=vec2(cs*q.x+sn*q.y,-sn*q.x+cs*q.y);d.xy=vec2(cs*d.x+sn*d.y,-sn*d.x+cs*d.y);}else{q.xz=vec2(cs*q.x-sn*q.z,sn*q.x+cs*q.z);d.xz=vec2(cs*d.x-sn*d.z,sn*d.x+cs*d.z);}float t;
if(ty==0||ty>5){t=bx(q,d,c.xyz,n);}else if(ty==1){t=rb(q,d,c.xyz-b.w,b.w);if(t>0.){vec3 p=q+d*t;n=normalize(sign(p)*max(abs(p)-(c.xyz-b.w),0.));}}
else if(ty==5){t=cyl(q,d,c.x,c.y,n);}else{float pc=cos(b.w),ps=sin(b.w);q.yz=mat2(pc,ps,-ps,pc)*q.yz;d.yz=mat2(pc,ps,-ps,pc)*d.yz;vec3 io=q/c.xyz,id=d/c.xyz;float A=dot(id,id),B=dot(io,id),C=dot(io,io)-1.,h=B*B-A*C;if(h<0.)return -1.;t=(-B-sqrt(h))/A;n=normalize((io+t*id)/c.xyz);n.yz=mat2(pc,-ps,ps,pc)*n.yz;}
if(t>0.){lp=q+d*t;if((ty==0||ty>5)&&b.w>0.){vec3 e=max(abs(lp)-(c.xyz-b.w),0.);n=normalize(n+.75*sign(lp)*e/b.w*(1.-abs(n)));}if(ty==6)n.yz=vec2(cs*n.y+sn*n.z,-sn*n.y+cs*n.z);else if(ty==7)n.xy=vec2(cs*n.x-sn*n.y,sn*n.x+cs*n.y);else n.xz=vec2(cs*n.x+sn*n.z,-sn*n.x+cs*n.z);}return t;}
bool hit(vec3 ro,vec3 rd,float tm,bool any,out H h){h.t=tm;h.i=-1;vec3 inv=1./rd,n,lp;for(int k=0;k*8<NG;k++){vec4 ka=texelFetch(G,ivec2(2,k),0),kb=texelFetch(G,ivec2(3,k),0);if(!slab(ro,inv,ka.xyz,kb.xyz,h.t))continue;for(int g=k*8,ge=min(g+8,NG);g<ge;g++){vec4 a=texelFetch(G,ivec2(0,g),0),b=texelFetch(G,ivec2(1,g),0);if(!slab(ro,inv,a.xyz,b.xyz,h.t))continue;int s=int(a.w),e=int(b.w);for(int i=s;i<e;i++){if(any){float m=T(i,0).y;if(m==7.||m==13.||m==14.)continue;}float t=one(i,ro,rd,n,lp);if(t>1e-4&&t<h.t){if(T(i,0).y==26.){vec3 q=ro+rd*t;if(ns(q*T(i,4).x)*.62+ns(q*T(i,4).x*2.3+5.)*.38<T(i,4).y)continue;}h.t=t;h.n=n;h.p=lp;h.i=i;if(any)return true;}}}}return h.i>=0;}
vec3 cosd(vec3 n,vec2 u){float a=6.2831853*u.x,z=1.-2.*u.y;return normalize(n+vec3(sqrt(1.-z*z)*vec2(cos(a),sin(a)),z)*.9999);}
vec3 wood(vec3 p,float ax,vec3 c,float seed){vec3 q=ax<.5?p.xyz:ax<1.5?p.yxz:p.zyx;q+=seed*vec3(3.1,1.7,2.3);float w=fb(vec3(q.x*.5,q.y*3.5,q.z*3.5));float r=sin((q.y*1.1+q.z*1.3+w*1.6)*32.);float f=ns(vec3(q.x*5.,q.y*230.,q.z*230.)),k=ns(vec3(q.x*2.,q.y*45.,q.z*45.));float d=.5+.13*r+.3*(k-.5)+.34*(f-.5)+.5*(w-.5);return c*mix(vec3(.62,.55,.48),vec3(1.2,1.18,1.14),clamp(d,0.,1.));}
void mat(int m,vec3 P0,vec3 lp,vec3 n,vec4 c,vec4 e,float id,out vec3 al,out float sp,out float ro,out bool met,out vec3 nn){al=c.rgb;sp=0.;ro=.5;met=false;nn=n;
if(m==0){al*=.97+.06*ns(P0*40.);}
else if(m==1){al=wood(lp,c.w,c.rgb,fract(id*.377)*9.);sp=.04;ro=.32;}
else if(m==2){sp=.045;ro=e.x>0.?e.x:.18;}
else if(m==3){met=true;ro=e.x>0.?e.x:.2;if(e.y>0.){al*=.78+.4*ns(vec3(lp.x*3.,lp.y*50.,lp.z*160.));nn=normalize(n+.10*(vec3(ns(lp.zxy*vec3(170.,3.,60.)),.5,ns(lp.zxy*vec3(170.,3.,60.)+7.))-.5));}}
else if(m==4){vec3 q=P0*vec3(1.2,1.5,1.2)+3.;float w=fb(q*1.3)*2.4;float v=abs(sin((q.x+q.y*.9+q.z*.6+w)*2.6)),v2=abs(sin((q.x*1.9-q.y*2.1+q.z+w*1.5)*3.1));al=mix(al*vec3(.5,.47,.43),al,smoothstep(0.,.16+.2*ns(q*3.),v)*.75+.25);al*=mix(.86,1.,smoothstep(0.,.05,v2))*(.94+.1*fb(q*4.));sp=.045;ro=.12;}
else if(m==5){vec2 z=abs(n.y)>.5?P0.xz:abs(n.z)>.5?P0.xy:P0.zy;vec2 s=e.yz;float row=floor(z.y/s.y);if(e.w>.5)z.x+=.5*s.x*mod(row,2.);vec2 k=fract(z/s)*s,g=min(k,s-k);float gr=min(g.x,g.y);float t=h3(vec3(floor(z/s),3.));al*=.86+.22*t;al*=.95+.1*fb(P0*9.);if(gr<.0035){al=al*.62;ro=.9;}else{sp=.045;ro=e.x;nn=normalize(n+(vec3(h3(vec3(floor(z/s),5.)),h3(vec3(floor(z/s),6.)),h3(vec3(floor(z/s),8.)))-.5)*.035);}}
else if(m==6){float w=sin(lp.x*620.)*sin(lp.y*620.+lp.z*620.);al*=.86+.2*fb(lp*18.)+.07*w;}
else if(m==8){float row=floor(P0.z/e.y);float x=P0.x+h3(vec3(row,1,2))*7.;float pl=floor(x/e.z);float t=h3(vec3(row,pl,4));al=wood(vec3(x,P0.y,P0.z),0.,c.rgb*(.8+.38*t),t*9.);float g=min(fract(P0.z/e.y),1.-fract(P0.z/e.y))*e.y,g2=min(fract(x/e.z),1.-fract(x/e.z))*e.z;if(min(g,g2)<.0022)al*=.4;sp=.04;ro=e.x;}
else if(m==9){float f=fb(P0*5.),v=abs(sin((P0.x*1.3+P0.z*.8+P0.y+fb(P0*2.)*3.)*3.));al*=.7+.6*f;al=mix(al*2.4,al,smoothstep(0.,.03,v));sp=.04;ro=.28;}
else if(m==10){al*=.9+.16*fb(P0*vec3(3,3,3))+.03*ns(P0*160.);nn=normalize(n+.05*(vec3(ns(P0*70.),ns(P0*70.+9.),ns(P0*70.+19.))-.5));}
else if(m==11){float f=fb(lp*22.);al*=.55+.85*f;nn=normalize(n+1.1*(vec3(ns(lp*42.),ns(lp*42.+9.),ns(lp*42.+19.))-.5));}
else if(m==15){float u=(e.y<.5?lp.x:lp.z)/.42,f=abs(fract(u)-.5);al*=.9+.2*fb(P0*vec3(1.5));if(f>.462){al*=f>.48?1.9:.45;}sp=.05;ro=.34;}
else if(m==16){vec2 z=e.y<.5?lp.xz:lp.zx;float rw=floor(z.y/.15);z.x+=.13*mod(rw,2.)+.05*h3(vec3(rw,3,1));vec2 k=vec2(fract(z.x/.3),fract(z.y/.15));float t=h3(vec3(floor(z.x/.3),rw,2));al*=(.62+.6*t)*(.8+.35*ns(P0*150.));if(k.y<.1||k.x<.02)al*=.38;nn=normalize(n+.12*(vec3(ns(P0*120.),ns(P0*120.+9.),ns(P0*120.+19.))-.5));}
else if(m==17){float f=fract(P0.y/.17);al*=.96+.06*fb(P0*vec3(2.,30.,2.));if(f>.93)al*=.42;else if(f>.88)al*=.8;nn=normalize(n+vec3(0,-.10,0));sp=.03;ro=.5;}
else if(m==18){float f=fb(P0*vec3(.7,1.,.7)),g=ns(P0*vec3(70.,10.,70.));al*=.55+.5*f+.5*g;nn=normalize(n+.9*(vec3(ns(P0*60.),.5,ns(P0*60.+19.))-.5));}
else if(m==19){float f=fb(P0*6.),q=ns(P0*38.+fb(P0*11.)*9.);al*=.55+.75*f+.28*q*q;nn=normalize(n+.35*(vec3(ns(P0*30.),ns(P0*30.+9.),ns(P0*30.+19.))-.5));}
else if(m==20){al*=.93+.12*fb(P0*4.);nn=normalize(n+e.x*(vec3(ns(P0*30.),ns(P0*30.+9.),ns(P0*30.+19.))-.5)+.6*e.x*(vec3(ns(P0*85.),ns(P0*85.+9.),ns(P0*85.+19.))-.5));}
else if(m==21){vec2 z=abs(n.z)>.5?P0.xy:P0.zy;vec2 s=e.yz;float row=floor(z.y/s.y);z.x+=.5*s.x*mod(row,2.);vec2 k=fract(z/s)*s,g=min(k,s-k);float t=h3(vec3(floor(z/s),3.));if(min(g.x,g.y)<.006){al*=.66;}else{al*=(.88+.2*t)*(.93+.12*fb(P0*30.));if(s.y-k.y<.012)al*=1.1;if(k.y<.012)al*=.86;nn=normalize(n+.22*(vec3(ns(P0*60.),ns(P0*60.+9.),ns(P0*60.+19.))-.5));}}
else if(m==26){float f=ns(P0*e.x*1.3+3.),g=ns(P0*e.x*3.1);al*=.45+.75*f+.55*g*g;nn=normalize(n+1.7*(vec3(ns(P0*e.x*1.9),ns(P0*e.x*1.9+9.),ns(P0*e.x*1.9+19.))-.5));} // leaves: an ellipsoid with holes in it (see hit)
else if(m==25){al=wood(lp,c.w,c.rgb,fract(id*.377)*9.);}
else if(m==22){float f=fb(P0*2.6+4.),g=ns(P0*150.),k=ns(P0*62.+7.),k2=ns(P0*31.+3.),v=fb(P0*vec3(6.,1.0,6.));al*=(.74+.34*f+.16*v)*(.93+.14*g);float pit=smoothstep(.86,.93,k)*smoothstep(.45,.7,k2);al*=1.-.5*pit;if(e.y>0.){float s=smoothstep(.46,.66,fb(vec3(P0.x*7.,P0.y*1.1,5.))+(P0.y-e.y)*1.5);al*=mix(vec3(1),vec3(.42,.41,.39),s);}nn=normalize(n+.13*(vec3(ns(P0*110.),ns(P0*110.+9.),ns(P0*110.+19.))-.5)+.4*pit*(vec3(ns(P0*90.),ns(P0*90.+9.),ns(P0*90.+19.))-.5));}
else if(m==23){float f=fb(P0*34.),g=ns(P0*240.);al=mix(vec3(.30,.115,.035),vec3(.52,.24,.075),f)*(.55+.75*g);if(f<.40)al*=.55;nn=normalize(n+.7*(vec3(ns(P0*190.),ns(P0*190.+9.),ns(P0*190.+19.))-.5));}
else if(m==24){al=wood(lp,c.w,c.rgb,fract(id*.377)*9.);float s=smoothstep(.40,.62,fb(vec3(P0.x*3.2,P0.y*1.5,P0.z*2.)+3.)+e.y-P0.y*e.z);al*=mix(vec3(1),vec3(.25,.23,.21),s);sp=.045;ro=mix(.6,.10,s);}
else if(m==12){float a=smoothstep(.0,.02,abs(fract(lp.x/e.y+.5)-.5)*e.y-e.z);al=mix(vec3(.86,.85,.82),al,a);al*=.95+.07*fb(P0*6.);}
}
vec3 sky(vec3 d){return mix(sky0,sky1,smoothstep(-.1,.9,d.y));}
void main(){S=uvec4(uvec2(gl_FragCoord.xy),uint(frame),91u);vec4 r=rnd();vec2 j=vec2(r.x+r.y,r.z+r.w)-1.;vec2 uv=((gl_FragCoord.xy+j*.8)*2.-res)/res.y;vec3 rd=normalize(uv.x*cx+uv.y*cy+cz),ro=eye;
if(lens>0.){vec4 q=rnd();vec2 k=sqrt(q.x)*lens*vec2(cos(6.283*q.y),sin(6.283*q.y));vec3 fp=ro+rd*focus/dot(rd,normalize(cz));ro+=k.x*normalize(cx)+k.y*normalize(cy);rd=normalize(fp-ro);}
vec3 L=vec3(0),W=vec3(1);bool spec=true,dif=false;float alpha=1.;
for(int b=0;b<depth;b++){H h;bool ok=hit(ro,rd,1e4,false,h);
if(b>0&&spec){for(int i=0;i<NL;i++){vec3 n=normalize(cross(Lu[i],Lv[i]));float dn=dot(rd,n);if(dn>=0.)continue;float t=dot(Lc[i]-ro,n)/dn;if(t<1e-3||t>h.t)continue;vec3 q=ro+rd*t-Lc[i];if(abs(dot(q,Lu[i]))<dot(Lu[i],Lu[i])&&abs(dot(q,Lv[i]))<dot(Lv[i],Lv[i]))L+=W*min(Le[i],vec3(dif?1.6:5.));}}
if(!ok){if(guide>0){o=guide==1?vec4(1):vec4(0);return;}if(b==0){float y=gl_FragCoord.y/res.y;L+=mix(bg0,bg1,y);alpha=0.;}else L+=W*sky(rd);break;}
vec4 a=T(h.i,0),c=T(h.i,3),e=T(h.i,4);int m=int(a.y);vec3 p=ro+rd*h.t,n=h.n;if(dot(n,rd)>0.)n=-n;
if(m==7||m==14){if(guide>0){o=guide==1?vec4(m==7&&e.w==77.?8.:1.):vec4(n*.5+.5,h3(vec3(h.i,3,5)));return;}vec3 em=c.rgb;if(m==14){float s=smoothstep(.0,.5,(p.y-e.y)/2.6+(fb(vec3(p.x*.55,p.y*.7,3.))-.5)*1.5);float f=fb(vec3(p.x*1.6,p.y*1.6,9.));if(e.y>2.){vec2 w=vec2(p.x+p.z,p.y);s=smoothstep(.35,.62,(p.y-2.)/9.+(fb(vec3(w*.16,3.))-.5)*1.1+(fb(vec3(w*.7,5.))-.5)*.35);f=fb(vec3(w*.9,9.));em=mix(mix(vec3(.05,.075,.03),vec3(.24,.27,.10),smoothstep(.3,.75,f)),mix(vec3(1.5,1.0,.62),vec3(.5,.66,.95),clamp(p.y/20.,0.,1.)),s);}else em=mix(mix(vec3(.17,.23,.10),vec3(.62,.72,.36),smoothstep(.3,.7,f)),vec3(1.65,1.75,1.8),s)*c.r;}if(spec)L+=W*min(em,vec3(b==0?20.:dif?1.2:8.));break;}
if(m==13){float f=.04+.96*pow(1.-abs(dot(n,rd)),5.);if(guide==0&&rnd().x<f){rd=reflect(rd,n);ro=p+n*1e-3;}else{W*=c.rgb;ro=p+rd*2e-3;}continue;}
vec3 al,nn;float sp,rg;bool met;float id=e.w>90.?e.w:float(h.i);mat(m,p,e.w>90.?p:h.p,n,c,e,id,al,sp,rg,met,nn); // parts tagged e.w > 90 count as one piece
if(guide>0){o=guide==1?vec4(al,1):vec4(nn*.5+.5,h3(vec3(id,3,5)));return;}
vec4 u=rnd();float F=met?1.:sp+(1.-sp)*pow(1.-max(dot(nn,-rd),0.),5.)*(1.-rg)*.7*step(.001,sp);
if(u.w<F){vec3 hv=normalize(nn+rg*rg*(cosd(nn,u.xy)-nn)*1.2);rd=reflect(rd,hv);if(dot(rd,n)<=0.)break;if(met)W*=al;spec=rg<.75;ro=p+n*1e-3;continue;}
W*=al;ro=p+n*1e-3;spec=false;dif=true;
if(NL>0){vec4 q=rnd();int i=min(int(q.x*float(NL)),NL-1);vec3 lp=Lc[i]+Lu[i]*(2.*q.y-1.)+Lv[i]*(2.*q.z-1.),d=lp-ro;float d2=dot(d,d),dl=sqrt(d2);d/=dl;vec3 cr=cross(Lu[i],Lv[i]);float A=4.*length(cr),cl=-dot(d,normalize(cr)),cn=dot(d,nn);if(cl>0.&&cn>0.){H s;if(!hit(ro,d,dl-2e-3,true,s)){vec3 k=W*Le[i]*cn*cl*A/(d2*3.14159265)*float(NL);L+=b>0?min(k,vec3(4)):k;}}}
rd=cosd(nn,rnd().xy);if(dot(rd,n)<=0.)break;
if(b>2){float q=max(W.x,max(W.y,W.z));if(rnd().x>q)break;W/=q;}}
if(any(isnan(L))||any(isinf(L)))L=vec3(0);o=vec4(min(L,vec3(20)),alpha);}`;
window.trace = async (sc, w, h, spp, lights) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('webgl2'); g.getExtension('EXT_color_buffer_float'); g.getExtension('EXT_float_blend');
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
  const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr)); g.useProgram(pr);
  const tex = (u, W, H, d) => { const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + u); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, W, H, 0, g.RGBA, g.FLOAT, d); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); return t; };
  const n = sc.p.length, D = new Float32Array(n * 20); sc.p.forEach((q, i) => D.set(q.d, i * 20));
  const N = Math.ceil(n / 6), B = new Float32Array(N * 16); // per row: a group of six parts, then a cluster of eight groups
  for (let k = 0; k < N; k++) { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = k * 6; i < Math.min(n, k * 6 + 6); i++) for (let c = 0; c < 3; c++) { a[c] = Math.min(a[c], sc.p[i].a[c] - .002); b[c] = Math.max(b[c], sc.p[i].b[c] + .002); } B.set([...a, k * 6, ...b, Math.min(n, k * 6 + 6)], k * 16); }
  for (let k = 0; k * 8 < N; k++) for (let c = 0; c < 3; c++) { let a = 1e9, b = -1e9; for (let g = k * 8; g < Math.min(N, k * 8 + 8); g++) { a = Math.min(a, B[g * 16 + c]); b = Math.max(b, B[g * 16 + 4 + c]); } B[k * 16 + 8 + c] = a; B[k * 16 + 12 + c] = b; }
  tex(0, 5, n, D); tex(1, 4, N, B); const U = (k) => g.getUniformLocation(pr, k); g.uniform1i(U('P'), 0); g.uniform1i(U('G'), 1); g.uniform1i(U('NG'), N); g.uniform1i(U('NL'), lights.length); g.uniform1i(U('depth'), sc.depth || 6); g.uniform2f(U('res'), w, h);
  const sub = (a, b) => a.map((x, i) => x - b[i]), nm = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const f = nm(sub(sc.at, sc.eye)), rt = nm(X(f, sc.up || [0, 1, 0])), up = X(rt, f), k = Math.tan(sc.fov * Math.PI / 360);
  g.uniform3fv(U('eye'), sc.eye); g.uniform3fv(U('cx'), rt.map((v) => v * k)); g.uniform3fv(U('cy'), up.map((v) => v * k)); g.uniform3fv(U('cz'), f); g.uniform1f(U('lens'), sc.lens || 0); g.uniform1f(U('focus'), Math.hypot(...sub(sc.focus || sc.at, sc.eye)));
  for (const q of ['sky0', 'sky1', 'bg0', 'bg1']) g.uniform3fv(U(q), sc[q]);
  if (lights.length) for (const [q, i] of [['Lc', 0], ['Lu', 1], ['Lv', 2], ['Le', 3]]) g.uniform3fv(U(q), lights.flatMap((l) => l[i]));
  g.activeTexture(g.TEXTURE2); const t = tex(2, w, h, null), fbo = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fbo); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) throw new Error('fbo');
  const bf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, bf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); g.enable(g.SCISSOR_TEST);
  // The picture, then two short passes with the plain colour, the direction and the part under every pixel: post.py cleans the grain with them
  const px = new Float32Array(4), TS = 320, GS = 32;
  const pass = async (guide, spp) => { g.uniform1i(U('guide'), guide); g.disable(g.SCISSOR_TEST); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.SCISSOR_TEST); for (let s = 0; s < spp; s++) { g.uniform1i(U('frame'), s + 1); for (let y = 0; y < h; y += TS) for (let x = 0; x < w; x += TS) { g.scissor(x, y, TS, TS); g.drawArrays(g.TRIANGLES, 0, 3); } g.readPixels(0, 0, 1, 1, g.RGBA, g.FLOAT, px); if (s % 8 === 0) await new Promise((r) => setTimeout(r)); if (g.isContextLost()) throw new Error('lost'); }
    const out = new Float32Array(w * h * 4); g.readPixels(0, 0, w, h, g.RGBA, g.FLOAT, out); return out.map((v) => v / spp); };
  const m = w * h, o = new Float32Array(m * 10), c = await pass(0, spp), al = await pass(1, GS), nr = await pass(2, GS);
  for (let i = 0; i < m; i++) { for (let k = 0; k < 3; k++) { o[i * 3 + k] = c[i * 4 + k]; o[m * 3 + i * 3 + k] = al[i * 4 + k]; } for (let k = 0; k < 4; k++) o[m * 6 + i * 4 + k] = nr[i * 4 + k]; }
  g.getExtension('WEBGL_lose_context').loseContext(); const u8 = new Uint8Array(o.buffer); let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s);
};
