import numpy as np,sys
from PIL import Image
def load(f,w,h):return np.fromfile(f,np.float32).reshape(h,w,3)[::-1]
def aces(x):return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)
def tone(x,ev=1.):return aces(x*ev*.8)**(1/2.2)
if __name__=='__main__':
  f,w,h,o=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];ev=float(sys.argv[5]) if len(sys.argv)>5 else 1
  Image.fromarray((tone(load(f,w,h),ev)*255+.5).astype('uint8')).save(o,quality=92)
