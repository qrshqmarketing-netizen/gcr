import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
O='/Users/qrsmarketing/Desktop/Projects/GCR/public/images/exterior-painting/'
def hx(h):return (np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255)**2.2
def ss(x,l,h):t=np.clip((x-l)/(h-l),0,1);return t*t*(3-2*t)
def nrm(v):return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def env(d,r):  # studio: big softbox left, strip right, overhead, dark floor; r widens the edges
  x,y,z=d[...,0],d[...,1],d[...,2];k=.03+r*.75
  def boxl(c,u,v,a,b):
    c=np.array(c,float);c/=np.linalg.norm(c);u=np.array(u,float);u-=c*(u@c);u/=np.linalg.norm(u);v=np.cross(c,u);t=np.maximum(d@c,1e-3);p=d@u/t;q=d@v/t
    return (d@c>0)*(1-ss(np.abs(p),a-k*.5,a+k))*(1-ss(np.abs(q),b-k*.5,b+k))
  L=.16+.22*ss(y,-.5,1);L=L-.10*ss(-y,.0,.7)
  c=L[...,None]*np.array([.95,.97,1.0])
  c=c+(boxl((-.8,.45,.75),(0,0,1),(0,1,0),.42,.75)*3.1/(1+r*1.6))[...,None]*np.array([1,.97,.92])
  c=c+(boxl((1,.25,.35),(0,0,1),(0,1,0),.12,.9)*2.2/(1+r*2))[...,None]*np.array([1,.94,.84])
  return c+(boxl((.1,1,.1),(1,0,0),(0,0,1),.8,.35)*1.4/(1+r))[...,None]
def diff(n):
  k=lambda l,p:np.clip((n@(np.array(l)/np.linalg.norm(l))+p)/(1+p),0,1)
  return (k((-.8,.5,.75),.25)*.92)[...,None]*np.array([1,.97,.92])+(k((1,.25,.35),.1)*.30)[...,None]*np.array([1,.93,.82])+(.12+.13*(n[...,1]*.5+.5))[...,None]
def tone(c):c=c*1.05;return np.clip(c*(1+c*.10)/(1+c*.36)*1.1,0,1)**(1/2.2)
def march(sdf,W,H,ro,ta,f,ss_=2,n=110,far=12):
  W*=ss_;H*=ss_;y,x=np.mgrid[0:H,0:W];u=(x-W/2+.5)/H*2;v=-(y-H/2+.5)/H*2
  w=nrm(np.array(ta)-np.array(ro));rt=nrm(np.cross(w,[0,1,0]));up=np.cross(rt,w)
  rd=nrm(u[...,None]*rt+v[...,None]*up+f*w).reshape(-1,3).astype(np.float32);ro=np.array(ro,np.float32);t=np.full(len(rd),2.,np.float32);act=np.arange(len(rd));hit=np.zeros(len(rd),bool)
  for _ in range(n):
    d=sdf(ro+rd[act]*t[act,None])[0];h=d<.0012*t[act]*.3;hit[act[h]]=True;t[act]+=np.where(h,0,d*.9);act=act[(~h)&(t[act]<far)]
    if not len(act):break
  P=ro+rd*t[:,None];i=np.where(hit)[0];p=P[i];e=.0012;N=np.stack([sdf(p+np.eye(3,dtype=np.float32)[k]*e)[0]-sdf(p-np.eye(3,dtype=np.float32)[k]*e)[0] for k in range(3)],-1);return W,H,i,p,nrm(N),rd[i],sdf(p)[1]
def out(name,W,H,i,c,s=2,extra=None,q=88):
  im=np.zeros((W*H,4),np.float32);im[i,:3]=c;im[i,3]=1;im=im.reshape(H,W,4)
  if extra is not None:im=extra(im)
  im=im.reshape(H//s,s,W//s,s,4);a=im[...,3:];rgb=(im[...,:3]*a).sum((1,3))/np.maximum(a.sum((1,3)),1e-6);a=a.mean((1,3));r=np.dstack([tone(rgb),a]);Image.fromarray((r*255).astype(np.uint8),'RGBA').save(O+name+'.webp',quality=q,alpha_quality=95,method=5)
def can(name,label,paint):
  R,Hh=1.0,1.12
  def tor(p,y,R_,r_):q=np.hypot(p[:,0],p[:,2])-R_;return np.hypot(q,p[:,1]-y)-r_
  ang=np.radians(28);ca,sa=np.cos(ang),np.sin(ang)
  def sdf(p):
    r=np.hypot(p[:,0],p[:,2]);bead=.012*np.exp(-((np.abs(p[:,1])-.93)/.02)**2)
    q0=r-R-bead;q1=np.abs(p[:,1])-Hh;body=np.minimum(np.maximum(q0,q1),0)+np.hypot(np.maximum(q0,0),np.maximum(q1,0))
    top=np.maximum(r-.90,-(p[:,1]-(Hh-.075)));body=np.maximum(body,-top)
    pool=np.maximum(r-.905,np.abs(p[:,1]-(Hh-.12))-.06)
    rim=np.minimum(tor(p,Hh,.985,.05),tor(p,-Hh,1.0,.042));rim=np.minimum(rim,tor(p,Hh-.01,.905,.022))
    # the wire handle, leaning back from two ears
    y=p[:,1]-.80;z=p[:,2];yy=y*ca-z*sa;zz=y*sa+z*ca;rr=np.hypot(p[:,0]/1.075,np.maximum(yy,0)/1.18)
    han=np.hypot((rr-1)*1.1,zz)-.021;han=np.where(yy<0,np.hypot(np.hypot(np.abs(p[:,0])-1.075,yy),zz)-.021,han)
    ear=np.hypot(np.hypot(np.maximum(np.abs(np.abs(p[:,0])-1.03)-.04,0),p[:,1]-.80),p[:,2])-.075
    D=np.stack([body,pool,rim,han*.8,ear]);return D.min(0),D.argmin(0)
  s=2;W,H,i,p,n,rd,m=march(sdf,720,900,(0,2.55,7.4),(0,.25,0),4.0,s)
  rfl=rd-2*(rd*n).sum(-1,keepdims=True)*n;fr=.04+.96*(1-np.clip(-(rd*n).sum(-1),0,1))**5
  c=np.zeros_like(p);D=diff(n)
  lab=(m==0)&(np.abs(p[:,1])<.905);met=(m==2)|(m==3)|(m==4)|((m==0)&~lab)
  gold=lab&(np.abs(np.abs(p[:,1])-.80)<.011)
  col=np.where(gold[:,None],hx('#b98d2e'),hx(label));e3=env(rfl,.42)
  c=np.where(lab[:,None],col*D*1.05+e3*(fr*.55+.035)[:,None],c);c=np.where(gold[:,None],hx('#e2bb5c')*env(rfl,.22)*1.1+col*D*.25,c)
  c=np.where(met[:,None],np.array([.80,.80,.79])*env(rfl,.13)*.95+.02,c)
  pl=m==1;c=np.where(pl[:,None],hx(paint)*D*1.12+env(rfl,.02)*(fr*.9+.03)[:,None],c)
  ao=np.clip(.55+.45*ss(np.hypot(p[:,0],p[:,2]),.93,.6),0,1);c=np.where(pl[:,None],c*ao[:,None],c)
  c*= (1-.30*ss(-p[:,1],.75,1.16))[:,None]
  out(name,W,H,i,c,s)
def knob():
  def sdf(p):
    ball=np.linalg.norm(p-np.array([0,0,.95]),axis=1)-.62;r=np.hypot(p[:,0],p[:,1])
    neck=np.maximum(r-(.17+.10*np.abs(p[:,2]-.3)),np.abs(p[:,2]-.35)-.4);q=np.abs(p[:,2])-.05;ro=np.hypot(np.maximum(r-.86,0),np.maximum(q,0))-.05;ro=np.minimum(ro,np.hypot(r-.70,p[:,2]-.09)-.03)
    D=np.stack([ball,neck*.7,ro]);return D.min(0),D.argmin(0)
  s=3;W,H,i,p,n,rd,m=march(sdf,320,320,(0,.5,9),(0,.02,0),8.4,s);rfl=rd-2*(rd*n).sum(-1,keepdims=True)*n
  c=np.array([.94,.66,.26])*env(rfl,.05)*1.05+np.array([.5,.3,.09])*diff(n)*.22;occ=np.exp(-((np.hypot(p[:,0],p[:,1]+.10)-.45)/.32)**2)*(m==2);out('knob',W,H,i,c*(1-.55*occ)[:,None],s)
def sheen():
  for name,rg,sp in(('flat',1.,.0),('satin',.40,.55),('gloss',.03,1.)):
    s=2;W=H=520*s;y,x=np.mgrid[0:H,0:W];u=(x-W/2+.5)/(W/2)*1.02;v=-(y-H/2+.5)/(H/2)*1.02;i=np.where((u*u+v*v<1).ravel())[0];u,v=u.ravel()[i],v.ravel()[i]
    n=np.stack([u,v,np.sqrt(1-u*u-v*v)],-1);g=np.random.default_rng(4).standard_normal((H,W));bmp=G(g,2.2*s)*2.2*s*.012+(G(g[::-1],.8*s)*s*.03 if name=='flat' else 0);by,bx=np.gradient(bmp);k={'flat':3.2,'satin':1.5,'gloss':.5}[name]
    n=nrm(n-np.stack([bx.ravel()[i],-by.ravel()[i],0*u],-1)*k);rd=np.array([0,0,-1.]);rfl=rd-2*(n@rd)[:,None]*n;fr=.04+.96*(1-np.clip(n[:,2],0,1))**5
    c=hx('#2f5f5b')*diff(n)*1.25+env(rfl,rg)*(fr*.8+.045)[:,None]*sp;out('sheen-'+name,W,H,i,c,s)
if __name__=='__main__':
  {'can1':lambda:can('can-cool-life','#f3eee2','#e9e1cf'),'can2':lambda:can('can-dunn-edwards','#2f5552','#2f5f5b'),'knob':knob,'sheen':sheen}[sys.argv[1]]()
