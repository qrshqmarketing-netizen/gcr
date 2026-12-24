"""Clean the grain, wear or paint the walls, tone and save. python post.py front|coat|sun|check|tone|job|quote <variant> [scale]  (reads fin/<scene>-<variant>.f32)
The tracer also saves every pixel's plain colour. Wear, wash, primer and new coats change that colour only, so the light on the wall stays."""
import sys, os, numpy as np
from scipy.ndimage import uniform_filter, median_filter, gaussian_filter, zoom
from PIL import Image
from tone import tone
OUT=os.environ.get('OUT','/Users/qrsmarketing/Desktop/Projects/GCR/public/images/lifetime-paint')
def read(f,W,H):
    a=np.nan_to_num(np.fromfile(f,'<f4'),nan=0,posinf=0,neginf=0); m=W*H; r=lambda q,c:q.reshape(H,W,c)[::-1].astype(np.float32)
    return r(a[:m*3],3),r(a[m*3:m*6],3),r(a[m*6:],4)
def clean(x, al, nr, h=.05, r=5):
    """light only (picture divided by plain colour); see scripts/bathroom-remodeling/post.py"""
    dm=al+.03; y=x/dm; l=y.max(-1); t=np.sort(np.stack([np.roll(l,(j,i),(0,1)) for j in (-1,0,1) for i in (-1,0,1) if i or j]),0)[-3]
    y=y*np.minimum(1,(t*1.25+1e-4)/(l+1e-4))[...,None]
    g=np.log1p(y*4)/1.6; gl=g.mean(-1); sig=median_filter(np.abs(gl-median_filter(gl,5)),9); hh=np.maximum(h,sig*3.2)**2
    f=np.concatenate([al*3.5,nr*np.array([3.5,3.5,3.5,5.],np.float32)],-1)
    for step,n,hh in ((1,r,hh),(4,3,np.maximum(h*.8,sig*1.6)**2)):
        g=np.log1p(y*4)/1.6; s2=2*sig**2 if step==1 else 0; acc=y*1e-3; w=np.full(x.shape[:2],1e-3,np.float32)
        for dy in range(-n,n+1):
            for dx in range(-n,n+1):
                o=(dy*step,dx*step); d=uniform_filter(((np.roll(g,o,(0,1))-g)**2).mean(-1),3); e=((np.roll(f,o,(0,1))-f)**2).sum(-1)
                k=np.exp(-np.maximum(d-s2,0)/hh-e*9); acc+=k[...,None]*np.roll(y,o,(0,1)); w+=k
        y=acc/w[...,None]
    return y
def save(a,name,sizes,q=86):
    os.makedirs(OUT,exist_ok=True); im=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
    for suf,W in sizes: im.resize((W,round(im.height*W/im.width)),Image.LANCZOS).save(f'{OUT}/{name}{suf}.webp',quality=q,method=5)

# ---- wear, in metres on a wall ----
class Wall:
    def __init__(s,x,y): s.x,s.y=x,y; s.px=abs(x[0,1]-x[0,0])
    def n(s,size,seed,sy=None):
        """smooth noise, about 0 +- 1, with spots `size` metres wide"""
        sy=sy or size; g=np.random.default_rng(seed).normal(size=(int(np.ptp(s.y)/sy)+5,int(np.ptp(s.x)/size)+5)).astype(np.float32)
        from scipy.ndimage import map_coordinates
        return map_coordinates(g,[(s.y-s.y.min())/sy+1,(s.x-s.x.min())/size+1],order=3,mode='nearest')*1.5
    def f(s,size,seed): return sum(s.n(size/2**i,seed+i)*.55**i for i in range(5))/1.6
    def spot(s,cx,cy,rx,ry,seed=1,rough=.35): return np.clip(1.25-np.hypot((s.x-cx)/rx,(s.y-cy)/ry)+s.f(min(rx,ry),seed)*rough,0,1)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mix=lambda a,b,m:a*(1-m[...,None])+np.asarray(b,np.float32)*m[...,None]
def fade(al,w,m,to=(.56,.575,.52)): # sun-bleached: paler and flatter, blotchy, with rain streaks
    m=np.clip(m*(.80+.20*w.f(.7,3)+.10*w.n(.05,8,.9)),0,1); g=al.mean(-1,keepdims=True); return mix(al,np.asarray(to)*(g/.263),m*.86)
def chalk(al,w,m): # powder, thickest low down, running in fine streaks
    d=np.clip(m*(.75+.35*w.n(.03,21,.5)+.25*w.f(.12,22)),0,1); return mix(al,(.78,.775,.73),d*.72)
def hand(w,cx,cy,s=1,tilt=.12): # 1 inside a hand's print
    c,q=np.cos(tilt),np.sin(tilt); x,y=((w.x-cx)*c+(w.y-cy)*q)/s,(-(w.x-cx)*q+(w.y-cy)*c)/s; d=np.full(x.shape,9.,np.float32)
    def cap(ax,ay,bx,by,r):
        px,py,ux,uy=x-ax,y-ay,bx-ax,by-ay; h=np.clip((px*ux+py*uy)/(ux*ux+uy*uy),0,1); return np.hypot(px-ux*h,py-uy*h)-r
    for a in ((-.031,.045,-.044,.108,.0098),(-.010,.05,-.013,.125,.0104),(.012,.05,.017,.118,.0102),(.033,.042,.045,.096,.0088),(-.035,-.012,-.082,.034,.0112)): d=np.minimum(d,cap(*a))
    d=np.minimum(d,np.minimum(cap(-.022,.018,.024,.02,.024),cap(-.012,-.03,.02,-.028,.026))); return ss(.004,-.002,d+w.n(.012*max(1,s/1.75),31)*.0016)
def crack(al,w,paths,width=.006,depth=.86): # paths: starts (x, y, direction, length)
    sc=np.full(w.x.shape,9.,np.float32); wd=np.full(w.x.shape,1.,np.float32); rng=np.random.default_rng(5)
    def walk(x,y,a,L,r,lv=0):
        nonlocal sc,wd
        n=max(3,int(L/.045)); b=a
        for i in range(n):
            b+=rng.normal()*.55; b=a+(b-a)*.72; X,Y=x+np.cos(b)*L/n,y+np.sin(b)*L/n; k=r*(1-i/n*.75)
            x0,x1,y0,y1=min(x,X)-.05,max(x,X)+.05,min(y,Y)-.05,max(y,Y)+.05; m=(w.x>x0)&(w.x<x1)&(w.y>y0)&(w.y<y1)
            if m.any():
                px,py=w.x[m]-x,w.y[m]-y; ux,uy=X-x,Y-y; h=np.clip((px*ux+py*uy)/(ux*ux+uy*uy+1e-9),0,1); d=np.hypot(px-ux*h,py-uy*h)/k; q=d<sc[m]; t=sc[m]; t[q]=d[q]; sc[m]=t
            if lv<2 and rng.random()<.16: walk(X,Y,b+rng.choice([-1,1])*(.6+rng.random()*.5),L*.35,k*.6,lv+1)
            x,y=X,Y
    for q in paths: walk(*q,width)
    e=max(1.,w.px*.7/width); a=ss(e+.35,max(.2,e-.6),sc)*min(1,width/w.px*1.1); al=mix(al,al*1.35,np.clip(ss(3.2,1.4,sc)*.5,0,1)); return al*(1-depth*a)[...,None]
def peel(al,w,m,under=(.70,.665,.60),seed=41,size=.16,light=(-.7,.7)): # flakes gone, the old layer shows, a lip of paint casts a thin shadow
    v=w.f(size,seed)*.8+m*2.3-1.42-3*(m<.12); sh=ss(0,.05,v); k=max(1,.011/w.px); s=np.roll(sh,(round(k*light[1]),round(-k*light[0])),(0,1)); lip=np.clip(sh-s,0,1); out=np.clip(s-sh,0,1)
    u=np.asarray(under)*(1+.10*w.f(.06,seed+9))[...,None]; al=al*(1-sh[...,None])+u*sh[...,None]; return al*(1-.62*lip-.0*out)[...,None]*(1+.12*out)[...,None]
def patch(al,w,rects,c=(.80,.79,.75)): # brushed primer
    for i,(cx,cy,rx,ry) in enumerate(rects):
        d=np.maximum(np.abs(w.x-cx)/rx,np.abs(w.y-cy)/ry)+w.n(.05,60+i,.02)*.10+w.n(.4,70+i,.012)*.07; m=ss(1.04,.93,d)*(.93+.07*w.n(.5,80+i,.01)); al=mix(al,c,np.clip(m,0,1))
    return al
SAGE=np.array([.255,.30,.235]); IVORY=np.array([.80,.745,.645])
S={'front':(1440,900,'front',1.05,.03,[('',1440),('-s',800)]),'coat':(1200,900,'coat',1.05,.03,[('',1200),('-s',720)]),'sun':(1280,860,'sun',1.25,.035,[('',1280),('-s',760)]),'check':(960,720,'check',1.05,.03,[('',960)]),
'tone':(960,720,'tone',1.05,.03,[('',960)]),'job':(1440,810,'step',1.05,.03,[('',1440),('-s',800)]),'quote':(1000,1250,'quote',1.05,.03,[('',1000)])}
s,v=sys.argv[1:3]; W,H,n,ev,h,z=S[s]; f=float(sys.argv[3]) if len(sys.argv)>3 else 1
if f<1: W,H,OUT,z=round(W*f),round(H*f),'pv',[('',round(W*f))]
x,al,nr=read(f"{'pv' if f<1 else 'fin'}/{s}-{v}.f32",W,H); L=clean(x,al,nr,h); out=lambda a,name=None:save(tone(L*(a+.03),ev),name or (n if v=='x' else f'{n}-{v}'),z)
def wall(fov,D,cx=0,cy=0): # metres on the wall z = 0 for a camera that looks straight at it
    k=2*D*np.tan(np.radians(fov/2))/H; Y,X=np.mgrid[0:H,0:W].astype(np.float32); return Wall(cx+(X-W/2+.5)*k,cy-(Y-H/2+.5)*k)
def part(px,py): # everything that belongs to the same part as this pixel
    i=np.median(nr[max(0,py-2):py+3,max(0,px-2):px+3,3]); return np.clip(1.15-np.abs(nr[...,3]-i)*22,0,1)
def on(a,b,m): return a*(1-m[...,None])+b*m[...,None]
def plaster(m,sig=6,grain=.05): # even the light on flat plaster (render noise shows there as blotches), keep shadow edges, add a fine crisp grain
    global L
    m=(m>.5).astype(np.float32); sig*=f; bl=lambda q:gaussian_filter(q,(sig,sig,0)[:q.ndim])
    B=bl(L*m[...,None])/(bl(m)+1e-4)[...,None]; d=np.abs(gaussian_filter(L,(1.5*f,1.5*f,0)).mean(-1)/(B.mean(-1)+1e-4)-1); k=gaussian_filter(ss(.34,.14,d),2*f)*m; L=L*(1-k[...,None])+B*k[...,None]
    q=np.random.default_rng(7).normal(size=(H,W)).astype(np.float32); u=lambda z:(lambda t:t/t.std())(gaussian_filter(q,z)); t=u(.8)*.6+u(1.9*f)*.8; L=L*(1+np.clip((t-np.roll(t,(1,1),(0,1)))*grain,-.16,.16)*m)[...,None]
if s in('front','job'):
    w=wall(24.1,15,0,1.95); k=lambda X,Y:(int(W/2+X/w.px),int(H/2-(Y-1.95)/w.px)); M=part(*k(-1.45,2.2))*(w.y<2.9)*(w.y>.24)
    if v not in('wood','brick'): plaster(M)
    CR=[(-3.82,2.45,2.3,.5),(-1.68,.9,-.75,.75),(-1.72,2.42,.65,.45),(-3.8,.88,-2.2,.62)]
    CF=[(-3.8,2.42,2.4,.6),(-3.8,.88,-2.2,.7),(-2.4,.88,-1.9,.6),(-3.1,2.5,1.2,.45)] # the planner's stay left of the powder, so each sign can be shown alone
    def worn(a,kind,on_=('fade','chalk','crack','peel')):
        b=a.copy()
        if 'fade' in on_: b=fade(b,w,np.clip(ss(1.0,3.6,w.x+.3*w.f(.8,4)),0,1)*(.45+.55*ss(2.75,2.2,w.y+.08*w.f(.5,6))))
        if 'chalk' in on_: b0=b; b=chalk(b,w,w.spot(-1.32,1.12,.42,.8,11)); b=on(b,b0*.93,hand(w,-1.33,1.4,1.75))
        if 'crack' in on_: b=crack(b,w,CF,.0085 if kind!='wood' else .007)
        if 'peel' in on_: b=peel(b,w,np.clip(ss(2.32,2.9,w.y+.12*w.f(.4,14))*ss(1.5,.9,np.abs(w.x-.1)),0,1),size=.2)
        return b
if s=='front': out(al); out(on(al,worn(al,v),M),f'front-{v}-worn')
elif s=='job':
    n_=int(v); b=al; full=np.ones_like(w.x)
    old=lambda a:fade(a,w,full*(.72+.2*ss(-1,4,w.x))*(.5+.5*ss(2.75,2.2,w.y)))
    if n_<=2: b=peel(crack(on(chalk(old(al),w,w.spot(-1.32,1.12,.42,.8,11)),old(al)*.93,hand(w,-1.33,1.4,1.75)),w,CR,.0085),w,np.clip(ss(2.3,2.9,w.y+.12*w.f(.4,14))*ss(1.7,1.0,np.abs(w.x-.1)),0,1)*full,size=.2)
    if n_==3: # washed on the left: the dust and loose paint are off, the wall is dark with water
        wet=ss(.15,-.25,w.x+.12*w.f(.4,90)+.05*w.n(.05,91,.6)); d=peel(crack(chalk(old(al),w,w.spot(3.9,.9,.5,.9,12)),w,CR,.0085),w,np.clip(ss(2.3,2.9,w.y+.12*w.f(.4,14))*ss(1.7,1.0,np.abs(w.x-.1)),0,1),size=.2); b=on(d,d*.52*(1+.10*w.n(.04,92,.9))[...,None],wet)
    if n_==4: b=patch(old(al),w,[(-3.95,2.6,.26,.2),(-1.5,.66,.24,.3),(-1.5,2.55,.26,.2),(-4.05,.66,.26,.28),(-.35,2.76,.5,.12),(.75,2.76,.4,.12),(1.45,1.35,.2,.3),(4.2,1.7,.2,.36)])
    if n_==5: # the coat goes on from the left
        e=w.x-1.75+.12*w.n(.5,95,.09)+.05*w.n(.2,96,.02); b=on(al,patch(old(np.broadcast_to(SAGE,al.shape)*(al/IVORY).mean(-1,keepdims=True)),w,[(1.45,1.35,.2,.3),(4.2,1.7,.2,.36),(1.7,2.7,.4,.14)]),ss(-.03,.03,e))
    out(on(al,b,M),f'step-{v}')
elif s=='check':
    if v=='rub': w=wall(20,5); plaster(part(W//2,H//2),9,.06); dust=np.clip(.80+.10*w.f(.7,12)+.07*w.n(.05,21,.8)+.05*w.f(.05,23),0,1); a=mix(al,(.77,.765,.72),dust*.86); a=on(a,al*.97,np.clip(hand(w,.02,-.08,4.9,.16)*(.90+.08*w.f(.09,33)),0,1)); a=on(a,al*.98,np.clip(ss(.17,.1,np.abs(w.x-.62-.05*w.n(.3,35)))*ss(-.5,-.3,w.y)*ss(.55,.3,w.y)*(.5+.35*w.n(.02,34,.5)),0,1)*.0); out(on(al,a,part(W//2,H//2)))
    if v=='compare':
        w=wall(21.5,5); q=part(int(W*.62),int(H*.93)); plaster(q,9,.06); m=1-ss(.0,.02,np.minimum(np.minimum(w.x+.62,.93-w.x),w.y+.76)+.0); out(on(al,fade(al,w,np.clip(m,0,1)*1.05),q))
    if v=='press':
        w=wall(17,5,.02,-.3); sill=part(int(W*.60),int(H*.52)); post=part(int(W*.645),int(H*.2)); low=part(int(W*.5),int(H*.70)); T=np.clip(sill+post+low,0,1)*((w.y<-.2)|(w.x>.5)); c=np.clip(w.spot(.42,-.36,.62,.34,51,.5),0,1); a=peel(al,w,c*.95,(.36,.25,.155),52,.10); rot=np.clip(w.spot(.5,-.36,.26,.17,55,.6),0,1); a=a*(1-.72*rot*(.75+.3*w.n(.16,56,.012)))[...,None]; a=crack(a,w,[(.1,-.33,.03,.5),(.2,-.41,-.03,.6),(.55,-.28,.02,.35)],.0045); out(on(al,a,T))
    if v=='up': # the boards under the eave slope, so find where each pixel lands on them
        E,A=np.array([.42,-2.7,2.75]),np.array([0,-.03,.66]); F=(A-E)/np.linalg.norm(A-E); R=np.cross(F,[0,1,0]); R/=np.linalg.norm(R); U=np.cross(R,F); k=np.tan(np.radians(13.5)); Y,X=np.mgrid[0:H,0:W].astype(np.float32)
        d=F+((X-W/2+.5)*2/H*k)[...,None]*R+(-(Y-H/2+.5)*2/H*k)[...,None]*U; N=np.array([0,1.8,.62]); t=((np.array([0,.30,-.1])-E)@N)/(d@N); P=E+t[...,None]*d; w=Wall(P[...,0].astype(np.float32),P[...,2].astype(np.float32)); w.x0=0
        c=np.clip(1.2-np.hypot(w.x/.62,(w.y-.72)/.62)+.3*w.f(.3,71),0,1); q=part(W//2,int(H*.46)); out(on(al,peel(al,w,c*.95,(.40,.29,.19),72,.13),q))
else:
    if s=='tone':
        for a,b in {'corner':((.3,.12),(.72,.12)),'family':((.56,.3),(.93,.1))}.get(v,((.5,.08),(.18,.45),(.42,.45),(.75,.45))): # one side of a corner at a time
            i,j=int(H*b),int(W*a); plaster(part(j,i)*((nr[...,:3]*nr[i,j,:3]).sum(-1)>.8),6,.045)
    out(al)
