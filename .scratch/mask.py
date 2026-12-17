from PIL import Image
import numpy as np
from scipy import ndimage as ni
A='/app/frontend/public/assets/events/'
# Per-scene keep regions (normalised x0,y0,x1,y1): [solid subjects], [story surroundings kept softer]
S={
 'tilak':[(0.04,0.40,0.99,1.0),(0.0,0.20,1.0,1.0)],
 'devi-poojan':[(0.22,0.38,0.88,1.0),(0.0,0.24,0.95,1.0)],
 'tel-poojan':[(0.08,0.36,0.97,1.0),(0.0,0.22,1.0,1.0)],
 'lucknow-mehndi':[(0.08,0.36,0.94,1.0),(0.02,0.18,0.98,1.0)],
 'ganesh-sthapana':[(0.0,0.34,1.0,1.0),(0.0,0.20,1.0,1.0)],
 'mosadu':[(0.0,0.44,1.0,1.0),(0.0,0.14,1.0,1.0)],
 'vadodara-haldi':[(0.0,0.38,1.0,1.0),(0.0,0.24,1.0,1.0)],
 'lunch':[(0.0,0.52,1.0,1.0),(0.0,0.22,1.0,1.0)],
 'garba':[(0.04,0.38,1.0,1.0),(0.0,0.26,1.0,1.0)],
 'carnival':[(0.12,0.46,0.92,1.0),(0.0,0.26,1.0,1.0)],
 'ring-sangeet':[(0.04,0.38,0.99,1.0),(0.0,0.16,1.0,1.0)],
 'wedding-ceremony':[(0.08,0.40,0.92,1.0),(0.0,0.16,1.0,1.0)],
 'vadodara-reception':[(0.08,0.38,0.97,1.0),(0.0,0.20,1.0,1.0)],
 'rajahmundry-reception':[(0.10,0.42,0.97,1.0),(0.0,0.24,1.0,1.0)],
}
W,H=848,1060
yy,xx=np.mgrid[0:H,0:W]; nx=xx/W; ny=yy/H
def box(b,r=0.12):
    x0,y0,x1,y1=b; cx,cy=(x0+x1)/2,(y0+y1)/2; hx,hy=(x1-x0)/2,(y1-y0)/2
    # rounded-rectangle signed distance (normalised), positive inside
    dx=np.abs(nx-cx)-(hx-r); dy=(np.abs(ny-cy)-(hy-r))*1.25
    d=np.hypot(np.maximum(dx,0),np.maximum(dy,0))+np.minimum(np.maximum(dx,dy),0)-r
    return -d
def ss(x): x=np.clip(x,0,1); return x*x*(3-2*x)
prev=[]
for k,(name,(sub,keep)) in enumerate(S.items()):
    rng=np.random.default_rng(100+k)
    n=ni.gaussian_filter(rng.standard_normal((H,W)),38); n/=np.abs(n).max()
    n2=ni.gaussian_filter(rng.standard_normal((H,W)),11); n2/=np.abs(n2).max()
    wob=0.075*n+0.02*n2                       # hand-shaped, irregular edge
    solid=ss((box(sub,0.10)+0.035+wob*0.5)/0.07)      # subjects: fully opaque
    soft=ss((box(keep,0.16)+0.01+wob)/0.20)           # surroundings: long dissolve
    a=np.maximum(solid,soft*0.96)
    # page edges always reach true transparency; narrower where people touch the edge
    def ramp(d,w): return ss(d/np.maximum(w,1e-3))
    top=ramp(ny+wob*0.6,0.16); bot=ramp(1-ny+wob*0.3,0.045)
    lw=0.03 if sub[0]<=0.03 else 0.09; rw=0.03 if sub[2]>=0.98 else 0.09
    a*=top*bot*ramp(nx+wob*0.4,lw)*ramp(1-nx+wob*0.4,rw)
    im=Image.open(A+name+'.webp').convert('RGB')
    out=np.dstack([np.array(im),(a*255).astype(np.uint8)])
    Image.fromarray(out).save(A+name+'.webp',quality=86,method=6)
    bg=Image.new('RGBA',(W,H),(233,205,186,255)); bg.alpha_composite(Image.fromarray(out)); prev.append(bg.convert('RGB').resize((212,265)))
sheet=Image.new('RGB',(7*212,530))
for i,p in enumerate(prev): sheet.paste(p,((i%7)*212,(i//7)*265))
sheet.save('masks.jpg',quality=82)
