"""Clean the grain, tone and save the pictures. python post.py prop|garage|back|lines|doors <variant>"""
import sys, os, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import uniform_filter, median_filter
from PIL import Image
from tone import load, tone
OUT=os.environ.get('OUT','/Users/qrsmarketing/Desktop/Projects/GCR/public/images/adu-garage-conversions'); os.makedirs(OUT,exist_ok=True)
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
N=sys.argv[2]
def noise(shape,sx,sy,seed):
    from scipy.ndimage import zoom
    g=np.random.default_rng(seed).normal(size=(int(shape[0]/sy)+3,int(shape[1]/sx)+3)).astype(np.float32); z=zoom(g,(sy,sx),order=3)[:shape[0],:shape[1]]; return z/z.std()
def lawn(a):
    # blades: the clean-up smooths them away, so lay them back on grass-colored ground, coarser toward the viewer
    H,W=a.shape[:2]; r,g,b=a[...,0],a[...,1],a[...,2]; m=np.clip((g-np.maximum(r*1.03,b*1.25))*14,0,1)
    from scipy.ndimage import gaussian_filter
    m=gaussian_filter(m,1.2); y=np.linspace(0,1,H)[:,None]; m=m*np.clip((y-.6)*14,0,1); near=np.clip((y-.6)/.4,0,1)
    n=(noise((H,W),1.3,2.2,1)*(1-near)+noise((H,W),2,4.5,2)*near)*.085+noise((H,W),9,6,3)*.045+noise((H,W),46,20,4)*.04
    return np.clip(a*(1+(n*m)[...,None]),0,1)
def pool(a):
    H,W=a.shape[:2]; m=np.clip((a[...,2]-a[...,0]*1.9)*9,0,1)*(a[...,1]>.3); n=np.abs(noise((H,W),26,13,5)*.6+noise((H,W),11,6,6)*.4)
    x=np.linspace(-1,1,W)[None]; y=np.linspace(0,1,H)[:,None]; k=(.62+.34*np.exp(-n*3.2)+.18*np.exp(-(((x-.46)/.14)**2+((y-.8)/.12)**2)))
    return np.clip(a*(1-m[...,None])+a*np.stack([k*.55,k*.92,k],-1)*m[...,None],0,1)
def fin(f,W,H,name,ev,h,sizes,fx): save(fx(tone(clean(load(f'fin/{f}.f32',W,H),h),ev)),name,sizes)
two=[('',1440),('-s',800)]
if w=='prop': fin(f'prop-{N}',1440,900,f'lot-{N}',1.3,.045,two,lambda a:a)
if w=='garage' and N in ('closed','open'): fin(f'garage-{N}',1200,900,f'garage-{N}',1.0,.032,[('',1200),('-s',640)],lambda a:a)
if w=='garage' and N in ('a','b'): fin(f'garage-{N}',1440,900,f'convert-{N}',1.0,.028,[('',1200)],lawn)
if w=='back': fin(f'back-{N}',1440,900,'detached-a' if N=='0' else f'plan-{N}',1.0,.028,[('',1440)] if N=='0' else two,lawn)
if w=='back' and N=='5': fin('back-5',1440,900,'detached-b',1.0,.028,[('',1440)],lawn)
if w=='lines': fin('lines-x',1600,800,'lines',1.12,.032,[('',1600),('-s',800)],lambda a:a)
if w=='doors': fin('doors-x',1200,960,'doors',1.1,.04,[('',1200),('-s',700)],lambda a:a)
