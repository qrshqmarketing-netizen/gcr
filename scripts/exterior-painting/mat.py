import sys,numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter as G, map_coordinates
O='/Users/qrsmarketing/Desktop/Projects/GCR/public/images/exterior-painting/'
import os;os.makedirs(O,exist_ok=True)
def hx(h):return (np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255)**2.2
def ss(x,l,h):t=np.clip((x-l)/(h-l),0,1);return t*t*(3-2*t)
class R:
  def __init__(s,W,H,seed):s.W,s.H=W,H;s.r=np.random.default_rng(seed);s.y,s.x=np.mgrid[0:H,0:W].astype(np.float32)
  def n(s,sx,sy=None):
    sy=sy or sx;q=max(1,int(min(sx,sy)/3));h,w=s.H//q+3,s.W//q+3
    a=G(s.r.standard_normal((h,w)).astype(np.float32),(sy/q,sx/q),mode='wrap')
    if q>1:a=map_coordinates(a,[s.y/q,s.x/q],order=1)
    a=a[:s.H,:s.W]
    return (a-a.mean())/a.std()
  def fbm(s,b,o=4,g=.5):return sum(s.n(max(b/2**i,.6))*g**i for i in range(o))/1.3
  def grain(s,scale=1.):
    warp=s.n(260*scale,60*scale)*26*scale+s.n(90*scale,30*scale)*7*scale
    v=(s.y+warp)/(9*scale);l=(np.sin(v+1.4*np.sin(v*.37))*.5+.5)**1.6
    f=s.n(60*scale,.8);return np.clip(.62*l+.25*(f*.35+.5)+.13*(s.n(220*scale,3)*.3+.5),0,1)
def shade(h,col,rough,spec,light=(-.55,-.62,.56),amb=.42,warm=(1,.95,.87),cool=(.80,.9,1.06),bump=1.,shadow=26,sh=.75,ao=14):
  gy,gx=np.gradient(h);nx,ny=-gx*bump,-gy*bump;nz=1/np.sqrt(nx*nx+ny*ny+1);nx*=nz;ny*=nz
  L=np.array(light,np.float32);L/=np.linalg.norm(L)
  d=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1)
  S=np.ones_like(h);H_,W_=h.shape;sl=L[2]/np.hypot(L[0],L[1])
  if shadow:
    for t in np.geomspace(1.2,shadow,12):
      ox,oy=L[0]/np.hypot(L[0],L[1])*t,L[1]/np.hypot(L[0],L[1])*t
      hs=np.roll(h,(-int(round(oy)),-int(round(ox))),(0,1));S=np.minimum(S,1-ss(hs-h-t*sl,0,.9+t*.10))
    S=G(S,.9)
  A=np.clip(1-(G(h,ao)-h)*.09,.35,1.08)
  hv=np.array([L[0],L[1],L[2]+1]);hv/=np.linalg.norm(hv)
  nh=np.clip(nx*hv[0]+ny*hv[1]+nz*hv[2],0,1);a2=np.maximum(rough,.05)**4
  ggx=a2/(np.pi*((nh*nh*(a2-1)+1)**2))
  lit=(d*(1-sh+sh*S))[...,None]*np.array(warm)*1.42+(amb*A*(.8+.2*nz))[...,None]*np.array(cool)
  o=col*lit+(np.minimum(ggx,6)*spec*S)[...,None]*np.array(warm)*.22
  return o
def save(o,n,q=84,w=None,vig=.16):
  H,W=o.shape[:2];y,x=np.mgrid[0:H,0:W];v=1-vig*(((x/W-.5)*2)**2+((y/H-.5)*2)**2)
  o=o*v[...,None];o=o*(1+o*.12)/(1+o*.42)*1.18
  im=Image.fromarray((np.clip(o,0,1)**(1/2.2)*255).astype(np.uint8))
  if w:im=im.resize((w,round(w*H/W)),Image.LANCZOS)
  im.save(O+n+'.webp',quality=q,method=5)
TEAL='#2f5a57'
def lap(r,n,off=0,depth=15):
  bh=r.H/n;t=((r.y+off)/bh)%1;h=t*depth;return h-ss(t,.985,1.)*0,t,np.floor((r.y+off)/bh)
def stroke(pts,W,H,w,k=2):
  m=Image.new('L',(W*k,H*k));d=ImageDraw.Draw(m);d.line([(x*k,y*k) for x,y in pts],fill=255,width=int(w*k),joint='curve');return np.asarray(m.resize((W,H),Image.BOX)).astype(np.float32)/255
def crackpts(r,x,y0,y1,am=16,st=11):
  p=[(x,y0)];y=y0;dx=0
  while y<y1:y+=r.r.uniform(.5,1.4)*st;dx=dx*.6+r.r.normal()*am*.5;x+=dx;p.append((x,y))
  return p
def boards():
  W,H=1600,1000;r=R(W,H,11);h0,t,b=lap(r,4,off=20)
  g=r.grain(1.25);f1=r.fbm(120,5);f2=r.fbm(46,5,.6);fine=r.n(1.1);br=r.n(110,1.1)
  blob=lambda cx,cy,sx,sy:np.exp(-(((r.x-cx)/sx)**2+((r.y-cy)/sy)**2))
  field=1.5*blob(430,350,230,95)+1.35*blob(1190,590,210,100)+1.0*blob(700,840,190,60)+.8*blob(1420,190,130,60)+.34*f2+.16*f1
  peel=ss(field,.80,.83);edge=ss(field,.55,.80)*(1-peel)
  cp=[(x,y) for x,y in crackpts(r,905,-10,1010,13)];ck=G(stroke(cp,W,H,5),.8)*(.6+.4*ss(r.n(40),-1,.4));ckw=G(stroke(cp,W,H,16),4)
  dirt=np.clip(.34+.26*r.fbm(150,5)+.3*r.n(14,170)*.5+.38*ss(t,.5,1.)+.12*fine*.6,0,1)
  wood_old=hx('#8d8174')*(.42+.78*g[...,None]);wood_new=hx('#c4ad90')*(.72+.34*g[...,None])
  col_old=hx('#8fa39b')*(1+.07*f1[...,None]);hp=h0+3.0+.10*fine+.26*br
  hw=h0+g*1.7
  def mix(a,b,m):m=m[...,None] if a.ndim==3 else m;return a*(1-m)+b*m
  hold=mix(hp+edge**3*3.6,hw,peel)-ck*7
  c=mix(col_old,wood_old,peel);c=mix(c,hx('#20201d')*np.ones_like(c),ck*.8);chalk=1+.05*f2[...,None]
  cd=mix(c,hx('#5b5142')*np.ones_like(c),dirt*.72)
  A=dict(shadow=34)
  save(shade(hold,cd*.9,.85,.02,**A),'board-1',80)
  w=c*chalk*1.04;save(shade(hold,w,np.full_like(t,.42),.16,**A),'board-2',80)
  circ=np.zeros((H,W),np.float32)
  for cx,cy,rx,ry,ph in((545,348,245,122,.3),(1245,580,178,186,2),(828,480,70,150,4),(842,868,135,86,1)):
    th=np.linspace(ph,ph+2*np.pi+.5,90);k=1+.05*np.sin(th*1.5+ph)+np.linspace(0,.05,90)
    circ=np.maximum(circ,stroke(list(zip(cx+rx*k*np.cos(th),cy+ry*k*np.sin(th))),W,H,7))
  ch=G(circ,.7)*np.clip(.72+.34*r.n(1.4)+.1*g,0,1)
  save(shade(hold,mix(c,hx('#f6f3ea')*np.ones_like(c),ch*.95),.7,.03,**A),'board-3',80)
  fs=G(field,9);pat=ss(fs,.50,.84)
  hr=mix(hp,h0+2.4+g*.35,pat)-G(ck,1)*.4;cr=mix(col_old*.98+.02,wood_new,pat)
  halo=(ss(fs,.34,.52)*(1-ss(fs,.52,.72)))[...,None];cr=cr*(1-halo*.45)+hx('#d3d6cb')*halo*.45
  fil=np.clip(G(ck,3.4)*2.6,0,1);cr=mix(cr,hx('#ebe4d5')*(1+.03*fine[...,None]),fil)
  save(shade(hr,cr,.9,.01,**A),'board-4',80)
  br2=r.n(170,1.6);hpr=h0+3+.55*br2*.8+.08*fine+pat*.25*(g-.5)
  prim=hx('#eeece5')*(1+.018*br2[...,None]-.05*(pat*(g))[...,None]);save(shade(hpr,prim*.86,.8,.02,amb=.46,**A),'board-5',82)
  hf=h0+3.2+.20*br2+.05*fine;fin=hx(TEAL)*(1+.03*br2[...,None])
  sun=lambda k:1+k*np.exp(-(((r.x-360)/760)**2+((r.y-260)/520)**2))[...,None]*np.array([1.06,1,.9])
  save(shade(hf,fin*.98,np.full_like(t,.40),.16,**A)*sun(.35),'board-6',84)
  # the last one: late sun through leaves
  leaf=np.zeros((H//2,W//2),np.float32);im=Image.new('L',(W//2,H//2));d=ImageDraw.Draw(im)
  for _ in range(520):
    x,y=r.r.uniform(-60,W//2+60),r.r.uniform(-60,H//2+60)
    if (x/(W/2)*.9+ (1-y/(H/2))*.7)<.62+r.r.uniform(-.2,.2):continue
    an=r.r.normal(.7,.5);l=r.r.uniform(30,74);wd=l*.2;ca,sa=np.cos(an),np.sin(an);u=np.linspace(0,1,14)
    q=[(u_*l,wd*np.sin(np.pi*u_)) for u_ in u]+[(u_*l,-wd*np.sin(np.pi*u_)) for u_ in u[::-1]]
    d.polygon([(x+ca*p-sa*s_,y+sa*p+ca*s_) for p,s_ in q],fill=255)
  leaf=G(np.asarray(im.resize((W,H))).astype(np.float32)/255,13)
  o=shade(hf,fin*1.02,np.full_like(t,.36),.22,warm=(1.12,1.0,.86),**A)*(1-.40*leaf[...,None])
  o*=1+.35*np.exp(-(((r.x-380)/620)**2+((r.y-420)/420)**2))[...,None]*np.array([1.05,.98,.84]);save(o,'board-7',84)
def macro():
  W,H=1000,750
  def mix(a,b,m):m=m[...,None] if a.ndim==3 else m;return a*(1-m)+b*m
  # split wood
  r=R(W,H,5);h0,t,_=lap(r,2,off=30,depth=18);g=r.grain(1.8);fine=r.n(1.2);f=r.fbm(60,5)
  sp=np.zeros((H,W),np.float32)
  for y0,x0,x1,w in((205,-10,760,8),(236,300,1010,5),(172,120,520,3),(560,420,1010,5)):
    n=40;xs=np.linspace(x0,x1,n);ys=y0+np.cumsum(r.r.normal(0,2.1,n));sp=np.maximum(sp,stroke(list(zip(xs,ys)),W,H,w)*.999)
  sp=G(sp,1.1)*ss(r.n(70,8),-1.6,.2)
  rot=ss(np.exp(-(((r.x-620)/260)**2+((r.y-235)/85)**2))+.22*f,.5,.75)
  hb=h0+g*3.4-sp*16-rot*(4+3*f);c=hx('#93826d')*(.32+.86*g[...,None]);c=mix(c,hx('#3a2d20')*(.6+.6*g[...,None]),rot*.75);c=mix(c,hx('#15100b')*np.ones_like(c),sp*.9)
  save(shade(hb,c,.9,.01,shadow=30),'fix-wood-a',80)
  save(shade(h0+g*.4,hx('#cdb18b')*(.72+.36*g[...,None]),.75,.03,shadow=30),'fix-wood-b',80)
  # stucco crack
  r=R(W,H,8);sand=r.n(1.5)*.55+r.n(3.2)*.75+r.n(9)*.5;tr=r.n(60)*1.2+np.abs(r.n(34,16))*.8
  pts=crackpts(r,470,-10,760,20,13);ck=G(stroke(pts,W,H,6),.8)*(.55+.45*ss(r.n(30),-1,.6))
  i=len(pts)//2;bx,by=pts[i];p2=[(bx,by)];ang=.35
  for _ in range(26):bx+=r.r.uniform(8,20);by+=r.r.normal(5,8);p2.append((bx,by))
  ck=np.maximum(ck,G(stroke(p2,W,H,4),.8)*.85);hs=sand*1.05+tr;c=hx('#d9cbb4')*(1+.05*r.fbm(130,4)[...,None]);st=ss(G(ck,14),.02,.16)*.30
  save(shade(hs-ck*13,mix(mix(c,hx('#a08c70')*np.ones_like(c),st),hx('#1d1712')*np.ones_like(c),ck*.85),.95,.0,shadow=16),'fix-crack-a',78)
  save(shade(hs,c*1.03,.95,.0,shadow=16),'fix-crack-b',78)
  # the gap beside a window casing
  r=R(W,H,9);h0,t,_=lap(r,3,off=60,depth=14);g=r.grain(1.4);fine=r.n(1.2);b=r.n(1.4,150)
  ex=430+r.n(4,60)*1.4;cas=ss(r.x,ex-2,ex+1.5);ei=742;gl=ss(r.x,ei,ei+3);lip=ss(r.x,ei-46,ei-42)
  gw=np.clip(15+r.n(6,46)*2.4,9,24);gap=ss(r.x-(ex-gw),0,3)*(1-cas)
  hh=np.where(cas>.5,26+b*.25-lip*7-gl*26,h0+3+r.n(130,1.4)*.35)
  side=hx('#8fa39b')*(1+.04*r.fbm(100,4)[...,None]);cc=hx('#e9e5da')*np.ones((H,W,3),np.float32)
  sky=(hx('#33444c')*(1-r.y/H)[...,None]+hx('#8aa0a6')*(r.y/H)[...,None])*(1+.5*np.exp(-((r.x-850-(r.y-300)*.35)/60)**2)[...,None])
  col=np.where(cas[...,None]>.5,cc,side);ca=mix(col,hx('#0d0c0b')*np.ones_like(col),gap);crk=np.zeros((H,W),np.float32)
  oa=shade(hh-gap*22,ca*(1-.7*crk[...,None]),.8,.02,shadow=30);oa=mix(oa,sky*.95,gl);save(oa,'fix-gap-a',80)
  u=np.clip((r.x-(ex-24))/26,0,1);bead=np.sin(np.pi*u)*(r.x<ex+2)*(r.x>ex-24);hb2=np.where(cas>.5,26+b*.25-lip*7-gl*26,h0+3+r.n(130,1.4)*.3);hb2=np.where(bead>0,np.maximum(hb2,8+18*u+bead*5),hb2)
  cb=mix(col,hx('#efece3')*np.ones_like(col),(bead>0).astype(np.float32));ob=shade(G(hb2,1.0),cb,np.where(bead>0,.38,.8),.05,shadow=30);ob=mix(ob,sky*.95,gl);save(ob,'fix-gap-b',80)
  # paint letting go
  r=R(W,H,21);h0,t,_=lap(r,2,off=190,depth=16);g=r.grain(1.7);f2=r.fbm(70,6,.58);br=r.n(130,1.2);fine=r.n(1.1)
  fl=.9*np.exp(-(((r.x-520)/390)**2+((r.y-370)/210)**2))+.42*f2;pe=ss(fl,.62,.645);ed=ss(fl,.36,.62)*(1-pe)
  cell=np.abs(r.fbm(34,3));cr=(1-ss(cell,.015,.06))*ss(fl,.2,.5)*(1-pe)
  hp=h0+4+.3*br+ed**2.4*9-cr*5;hw=h0+g*2.4;c=mix(hx('#a9b7ae')*(1+.05*f2[...,None]),hx('#94806a')*(.42+.76*g[...,None]),pe);c=mix(c,hx('#2b2823')*np.ones_like(c),cr*.7)
  save(shade(mix(hp,hw,pe),c,.8,.02,shadow=30),'fix-peel-a',80)
  fl=G(fl,9);fe=ss(fl,.26,.60);ring=(ss(fl,.16,.32)*(1-ss(fl,.36,.56)))[...,None];c=mix(hx('#a9b7ae')*(1+.03*f2[...,None]),hx('#c4ad90')*(.72+.36*g[...,None]),fe);c=c*(1-ring*.42)+hx('#dfe0d6')*ring*.42
  save(shade(h0+3+g*.35*fe+.2*br*(1-fe),c,.85,.01,shadow=30),'fix-peel-b',80)
def door():
  W,H=1200,1400;r=R(W,H,3)
  def panel(x0,y0,x1,y1):
    d=np.minimum(np.minimum(r.x-x0,x1-r.x),np.minimum(r.y-y0,y1-r.y))
    return -14*ss(d,0,12)+8*ss(d,12,20)-10*ss(d,24,40)+15*ss(d,62,130)
  h=np.zeros((H,W),np.float32)
  for p in((-180,-160,520,560),(680,-160,1380,560),(-180,840,520,1560),(680,840,1380,1560)):h+=panel(*p)
  b=np.where(np.abs(r.y-700)<140,r.n(170,1.6),r.n(1.6,170));h+=b*.09;h=G(h,1.2)
  o=shade(h,hx('#234b49')*1.15*(1+.02*b[...,None]),np.full((H,W),.46),.12,shadow=30,amb=.36);o*=1+.5*np.exp(-(((r.x-250)/700)**2+((r.y-120)/600)**2))[...,None]*np.array([1.1,1,.85]);save(o,'door',84,vig=.3)
if __name__=='__main__':globals()[sys.argv[1]]()
