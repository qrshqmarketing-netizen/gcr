"""Clean the grain, tone and save the pictures. python post.py wall|room|clip|house"""
import sys, os, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import uniform_filter, median_filter
from PIL import Image
from tone import load, tone
OUT=os.environ.get('OUT','/Users/qrsmarketing/Desktop/Projects/GCR/public/images/residential-remodeling'); os.makedirs(OUT,exist_ok=True)
def clean(x, h=.05, r=4, floor=0):
    m=np.stack([median_filter(x[...,c],5) for c in range(3)],-1); l=x.max(-1); ml=m.max(-1)
    hot=l>ml*1.9+.02; x=np.where(hot[...,None],m,x)
    g=np.log1p(x*8)/2.2; acc=np.zeros_like(x); w=np.full(x.shape[:2],1e-3,np.float32); acc+=x*1e-3
    # grain level per spot (robust, so edges don't count): grainier spots are smoothed harder
    gl=g.mean(-1); sig=median_filter(np.abs(gl-median_filter(gl,5)),9); hh=np.maximum(h,sig*4.5)**2
    def one(o):
        a=np.roll(g,o,(0,1)); d=uniform_filter(((a-g)**2).mean(-1),(3,3)); k=np.exp(-np.maximum(d-2*sig**2,0)/hh); return k[...,None]*np.roll(x,o,(0,1)),k
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            a,k=one((dy,dx)); acc+=a; w+=k
    return acc/w[...,None]
def save(a,name,sizes,q=86):
    im=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8'))
    for suf,W in sizes: im.resize((W,round(im.height*W/im.width)),Image.LANCZOS).save(f'{OUT}/{name}{suf}.webp',quality=q,method=5)
w=sys.argv[1]
def go(f,W,H,name,ev,h,sizes,sat=1.):
    a=tone(clean(load(f'fin/{f}.f32',W,H),h),ev); save(a,name,sizes)
if w=='wall':
    n=sys.argv[2]; go(f'wall-{n}',1440,900,f'wall-{int(n)+1}',1.12,.045,[('',1440),('-s',800)])
if w=='room':
    v=sys.argv[2]; go(f'room-{v}',1440,1080,'room-a' if v=='before' else 'room-b',1.35 if v=='before' else 1.0,.045,[('',1440),('-s',800)])
if w=='clip': go('clip-x',1056,1248,'clipboard',1.05,.035,[('',1056)])
if w=='house':
    b=clean(load('fin/house-base.f32',1600,1000),.04); tb=tone(b,1.25)
    if sys.argv[2]=='base': save(tb,'house',[('',1600),('-s',900)],88)
    else:
        r=clean(load(f'fin/house-{sys.argv[2]}.f32',1600,1000),.05); r=np.maximum(r-.0004,0)
        lit=tone(b+r*.8,1.25); s=1-(1-lit)/np.maximum(1-tb,.02); save(s,f'house-{sys.argv[2]}',[('',1600),('-s',900)],82)
