"""Put the planners' models on a light table: python3 scripts/light-stage.py. Reads the dark pictures and writes <name>-light(-s).webp beside them."""
import glob, sys, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy import ndimage as nd
NEW = np.array([236, 229, 214], np.float32)   # --stage, the same color as .al-stage in app/globals.css
def go(f):
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); h, w, _ = a.shape
    # the backdrop's own color, row by row, from the darkest-varying outer columns
    side = np.concatenate([a[:, :max(4, w // 60)], a[:, -max(4, w // 60):]], 1); bg = np.median(side, 1)
    bg = np.stack([nd.median_filter(bg[:, c], h // 6, mode='nearest') for c in range(3)], 1); bg = nd.gaussian_filter1d(bg, h / 20, axis=0, mode='nearest')[:, None]
    d = np.abs(a - bg).max(-1); sat = a.max(-1) - a.min(-1)
    ok = nd.binary_opening((d < 15) & (sat < 12), iterations=1)
    lab, n = nd.label(ok); edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); reg = np.isin(lab, edge[edge > 0])
    reg = nd.binary_closing(reg, iterations=2) | reg
    solid = ~nd.binary_dilation(reg, iterations=3); ix = nd.distance_transform_edt(~solid, return_indices=True)[1]
    F = np.where(solid[..., None], a, a[ix[0], ix[1]])                       # the model's color, carried out past its dark-tinted edge
    m = nd.gaussian_filter((~reg).astype(np.float32), w / 650); al = np.clip((m - .5) / .5 + .5, 0, 1); al = nd.gaussian_filter(np.where(m > .66, 1, np.where(m < .4, 0, al)).astype(np.float32), .8)[..., None]
    out = F * al + NEW * (1 - al)
    Image.fromarray(np.clip(out + .5, 0, 255).astype('uint8')).save(f.replace('-s.webp', '-light-s.webp') if f.endswith('-s.webp') else f.replace('.webp', '-light.webp'), quality=86, method=5)
    return f, round(float(reg.mean()), 2)
if __name__ == '__main__':
    I = 'public/images/'; fs = [f for g in ('adu-garage-conversions/lot-*', 'room-additions/lot-*', 'kitchen-remodeling/layout-*', 'bathroom-remodeling/plan-*') for f in sorted(glob.glob(I + g + '.webp')) if '-light' not in f]
    with ProcessPoolExecutor(5) as ex:
        for r in ex.map(go, fs): print(*r)
