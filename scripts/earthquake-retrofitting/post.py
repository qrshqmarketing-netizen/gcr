"""Clean the grain, tone and save. python post.py house|shake|paper|step|look|folder <variant> [scale]"""
import sys, os, numpy as np
from scipy.ndimage import uniform_filter, median_filter, gaussian_filter
from PIL import Image
from tone import tone
ROOT='/Users/qrsmarketing/Desktop/Projects/GCR/public/images'; OUT=os.environ.get('OUT',ROOT+'/earthquake-retrofitting')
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
S={'house':(1440,900,1.2,.03,[('',1440),('-s',800)]),'shake':(1440,720,1.15,.03,[('',1440),('-s',800)]),'paper':(1600,560,1.05,.03,[('',1600)]),'step':(1440,810,1.4,.03,[('',1440),('-s',800)]),'look':(960,640,1.55,.03,[('',960)]),'folder':(960,840,1.05,.03,[('',960)])}
s,v=sys.argv[1:3]; W,H,ev,h,z=S[s]; f=float(sys.argv[3]) if len(sys.argv)>3 else 1
if f<1: W,H,OUT,z=round(W*f),round(H*f),'pv',[('',round(W*f))]
x,al,nr=read(f"{'pv' if f<1 else 'fin'}/{s}-{v}.f32",W,H)
L=clean(x,al,nr,h); a=L*(al+.03)
if s=='look': # the beam of a flashlight: bright in the middle, dark at the edges
    Y,X=np.mgrid[0:H,0:W].astype(np.float32); d=np.hypot((X/W-.5)*1.12,(Y/H-.52)*.86)/.5; a=a*(.13+1.0*ss(1.12,.30,d))[...,None]*np.array([1.04,1.0,.93])
save(tone(a,ev),f'{s}-{v}',z)
