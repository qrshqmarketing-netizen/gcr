"""Clean the grain, put the garden behind the glass, tone and save. python post.py open|count|glass|sign|room|wall|label <variant> [scale]"""
import sys, os, numpy as np
from scipy.ndimage import distance_transform_edt, uniform_filter, median_filter, minimum_filter, maximum_filter, gaussian_filter
from PIL import Image
from tone import tone
ROOT='/Users/qrsmarketing/Desktop/Projects/GCR/public/images'; OUT=os.environ.get('OUT',ROOT+'/window-replacement')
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
def save(a,name,sizes,q=84):
    os.makedirs(OUT,exist_ok=True); im=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
    for suf,W in sizes: im.resize((W,round(im.height*W/im.width)),Image.LANCZOS).save(f'{OUT}/{name}{suf}.webp',quality=q,method=5)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
S={'open':(1280,800,1.15,.03,[('',1280),('-s',760)]),'count':(1000,640,1.2,.03,[('',1000)]),'glass':(1440,810,1.2,.03,[('',1440),('-s',800)]),'sign':(960,640,1.1,.03,[('',960)]),'room':(1080,810,1.15,.03,[('',1080)]),'wall':(1440,810,1.12,.03,[('',1440),('-s',800)]),'label':(1000,1250,1.05,.03,[('',1000)])}
s,v=sys.argv[1:3]; W,H,ev,h,z=S[s]; f=float(sys.argv[3]) if len(sys.argv)>3 else 1
if f<1: W,H,OUT,z=round(W*f),round(H*f),'pv',[('',round(W*f))]
x,al,nr=read(f"{'pv' if f<1 else 'fin'}/{s}-{v}.f32",W,H)
m=al.min(-1); lo=minimum_filter(np.minimum(m,1),3); m=np.where(maximum_filter(m,5)>7,np.clip((m-lo)/(8-lo),0,1),np.clip((m-1)/7,0,1)); al=np.clip(al-8*m[...,None],0,1); flat=.9*m[...,None]; tint=np.clip(x.min(-1,keepdims=True)/(flat[...,:1]+1e-3),.5,1); tint=np.where(m[...,None]>.97,gaussian_filter(tint,(1.5*f,1.5*f,0)),1); M=m>.97; tint=tint*(np.median((x/(x.min(-1,keepdims=True)+1e-4))[M],0) if M.sum()>99 else 1); x=np.clip(x-flat*tint,0,None) # m = how much of the view each pixel holds
L=clean(x,al,nr,h); a=L*(al+.03)
if m.max()>.9: # a pixel half on the frame and half on the view takes the frame's colour from beside it, so the edge is clean
    e=(m>.02)&(m<.995); i=distance_transform_edt(m>.02,return_indices=True,return_distances=False); a=np.where(e[...,None],a[i[0],i[1]]*(1-m[...,None]),a)
# the garden: one of the owner's photos, a little out of focus. Crop: x, y, width in the photo's own pixels; k = how bright, blur in pixels
VIEW={'open':(0,60,1500,1.55,3.2),'wall':(0,60,1500,1.5,3.0),'label':(60,120,760,1.35,9),'kitchen':(330,150,1180,1.6,5),'bedroom':(120,60,1250,1.5,4),'living':(0,60,1500,1.55,3.2),'fog':(100,200,900,1.35,9),'draft':(250,200,900,1.3,9),'stick':(100,250,900,1.4,8),'lock':(300,300,500,1.3,16),'hot':(200,60,1100,1.9,4),'bath':(150,60,1000,1.1,46)}
def behind(k,out=1.0):
    X,Y,w,b,blur=VIEW[k]
    im=Image.open(ROOT+'/ranch-home-deck-fire-pit.webp').convert('RGB'); q=min(1125-Y,round(w*H/W)); g=np.asarray(im.crop((X,Y,X+w,Y+q)).resize((W,H),Image.LANCZOS),np.float32)/255
    g=gaussian_filter(g,(blur*f,blur*f,0))**2.2; l=g.mean(-1,keepdims=True); g=(l+(g-l)*1.05)*np.array([1.06,1.0,.93])*b*1.35
    return np.clip(g,0,4)*tint
k=v if s in('room','sign') else s
view=behind(k) if k in VIEW else np.zeros_like(x)
if (s,v)==('sign','car'): # the street at night, far out of focus
    Y,X=np.mgrid[0:H,0:W].astype(np.float32); r=np.random.default_rng(8); view=np.array([.020,.032,.066])*(1.6-Y/H)[...,None]+np.array([.10,.05,.02])*np.exp(-((Y/H-.66)/.10)**2)[...,None]
    for i in range(9): c=r.random()*W; w=(.05+.05*r.random())*W; t=(.12+.3*r.random())*H; view=view*(1-.45*(ss(w+9*f,w-9*f,np.abs(X-c))*ss(t-9*f,t+9*f,Y)))[...,None]
    for i in range(64):
        car=i<16; cx,cy=r.random()*W,(.70+.035*r.random())*H if car else (.30+.34*r.random())*H; R=(30 if car else 15+11*r.random())*f; c=np.array([[3.2,2.7,1.9],[2.6,.22,.10]][i//2%2] if car else [[1.3,.70,.24],[.45,.62,.95],[1.2,.85,.45]][i%3])*(.55+.6*r.random()); d=np.hypot(X-cx,Y-cy)/R
        view=view+(ss(1.04,.94,d)*(.62+.38*ss(.55,1,d)))[...,None]*c*(.6 if car else .42)
if (s,v)==('room','bath'): view=view*.45+np.array([.80,.82,.80])*.62 # frosted glass
a=a+view*m[...,None]
if (s,v)==('wall','old'): # dusty old panes: the view is dull and hazy
    a=a*(1-m[...,None])+(a*.42+np.array([.30,.28,.22])*.42)*m[...,None]
if (s,v)==('sign','fog'): # damp air between the panes: white from the bottom up, with drops that have run
    r=np.random.default_rng(3); Y,X=np.mgrid[0:H,0:W].astype(np.float32); n=lambda c,sd:(lambda q:q/q.std())(gaussian_filter(np.random.default_rng(sd).normal(size=(H,W)).astype(np.float32),c*f))
    e=np.minimum(1,gaussian_filter(m,(26*f,26*f))*1.0); fog=np.clip(ss(.12,.62,Y/H+.07*n(46,1)+.03*n(14,2))+.35*(1-e),0,1)*.93; a0=gaussian_filter(a,(7*f,7*f,0)); fogc=a0*.35+np.array([.60,.62,.62])*.62
    w=fog*m; a=a*(1-w[...,None])+fogc*w[...,None]
    drop=np.zeros((H,W),np.float32); hl=drop.copy()
    for i in range(420):
        cx,cy=r.random()*W,(.35+.6*r.random()**.7)*H; R=(1.5+5.2*r.random()**3)*f; run=(R>3.0*f)*(r.random()<.45)*(60+150*r.random())*f; x0,x1,y0,y1=[int(max(0,q)) for q in (cx-3*R-6,cx+3*R+6,cy-run-3*R,cy+3*R+3)]
        if x1<=x0 or y1<=y0: continue
        yy,xx=Y[y0:y1,x0:x1],X[y0:y1,x0:x1]; wob=2.0*f*np.sin(yy/(23*f)+i); d=np.hypot(xx-cx,yy-cy)/R; drop[y0:y1,x0:x1]=np.maximum(drop[y0:y1,x0:x1],ss(1.15,.75,d)); hl[y0:y1,x0:x1]=np.maximum(hl[y0:y1,x0:x1],ss(.42,.1,np.hypot(xx-cx+.35*R,yy-cy+.4*R)/R))
        if run: t=np.clip((cy-yy)/run,0,1); drop[y0:y1,x0:x1]=np.maximum(drop[y0:y1,x0:x1],ss(.8,.35,np.abs(xx-cx-wob*t)/R/(1-.45*t))*(yy<cy)*(1-t**3)*.85)
    d=(drop*m*np.clip(fog*1.6,0,1))[...,None]; clear=a0*.80; a=a*(1-d*.8)+clear*d*.8+(hl*m*np.clip(fog*1.6,0,1))[...,None]*.35
if (s,v)==('sign','hot'): a=a*np.array([1.16,.99,.80])
save(tone(a,ev),f'{s}-{v}',z)
