"""Clean the grain, tone and save the pictures. python post.py plan|look|move|appl|job|door <variant>  (reads fin/<scene>-<variant>.f32)"""
import sys, os, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import uniform_filter, median_filter
from PIL import Image
from tone import tone
OUT=os.environ.get('OUT','/Users/qrsmarketing/Desktop/Projects/GCR/public/images/kitchen-remodeling'); os.makedirs(OUT,exist_ok=True)
def read(f,W,H):
    """picture, plain colour, direction + part (see trace in tracer.js), top row first"""
    a=np.nan_to_num(np.fromfile(f,'<f4'),nan=0,posinf=0,neginf=0); m=W*H; r=lambda q,c:q.reshape(H,W,c)[::-1].astype(np.float32)
    return r(a[:m*3],3),r(a[m*3:m*6],3),r(a[m*6:],4)
def clean(x, al, nr, h=.05, r=5):
    """Average only spots that are the same part, facing the same way, in the same light; the plain colour is taken out first and put back,
    so wood grain, marble veins, door lines and handles stay sharp."""
    dm=al+.03; y=x/dm; l=y.max(-1); t=np.sort(np.stack([np.roll(l,(j,i),(0,1)) for j in (-1,0,1) for i in (-1,0,1) if i or j]),0)[-3]
    y=y*np.minimum(1,(t*1.25+1e-4)/(l+1e-4))[...,None]
    g=np.log1p(y*4)/1.6; gl=g.mean(-1); sig=median_filter(np.abs(gl-median_filter(gl,5)),9); hh=np.maximum(h,sig*3.2)**2
    f=np.concatenate([al*3.5,nr*np.array([3.5,3.5,3.5,5.],np.float32)],-1)
    # close neighbours first, then a wide, sparse pass for what is left (soft blotches in the sheen)
    for step,n,hh in ((1,r,hh),(4,3,np.maximum(h*.8,sig*1.6)**2)):
        g=np.log1p(y*4)/1.6; s2=2*sig**2 if step==1 else 0; acc=y*1e-3; w=np.full(x.shape[:2],1e-3,np.float32)
        for dy in range(-n,n+1):
            for dx in range(-n,n+1):
                o=(dy*step,dx*step); d=uniform_filter(((np.roll(g,o,(0,1))-g)**2).mean(-1),3); e=((np.roll(f,o,(0,1))-f)**2).sum(-1)
                k=np.exp(-np.maximum(d-s2,0)/hh-e*9); acc+=k[...,None]*np.roll(y,o,(0,1)); w+=k
        y=acc/w[...,None]
    return y*dm
def save(a,name,sizes,q=86):
    im=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
    for suf,W in sizes: im.resize((W,round(im.height*W/im.width)),Image.LANCZOS).save(f'{OUT}/{name}{suf}.webp',quality=q,method=5)
S={'plan':(1440,900,'layout',1.35,.04,[('',1440),('-s',800)]),'look':(1020,680,'look',1.12,.03,[('',1020),('-s',640)]),'move':(1600,900,'move',1.15,.032,[('',1600),('-s',800)]),
'appl':(1680,800,'appliances',1.1,.03,[('',1680),('-s',900)]),'job':(1440,810,'step',1.12,.03,[('',1440),('-s',800)]),'door':(1000,1250,'fridge',1.05,.03,[('',1000),('-s',640)])}
s,v=sys.argv[1:3]; W,H,n,ev,h,z=S[s]
if s=='job' and v=='6': ev*=1.12
save(tone(clean(*read(f'fin/{s}-{v}.f32',W,H),h),ev),n if v=='x' else f'{n}-{v}',z)
