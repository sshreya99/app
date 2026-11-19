from PIL import Image
import numpy as np
from scipy import ndimage as ni
a=np.array(Image.open('d87f914ced4adbab.png').convert('RGB')).astype(float)
br=a.mean(-1)
m=br>120
m=ni.binary_closing(m,iterations=3)
lab,n=ni.label(m); sizes=ni.sum(m,lab,range(1,n+1)); m=lab==(np.argmax(sizes)+1)
m=ni.binary_fill_holes(m)
ys,xs=np.nonzero(m); print('bbox',xs.min(),xs.max(),ys.min(),ys.max())
inner=ni.binary_erosion(m,iterations=16)
cream=np.median(a[ni.binary_erosion(m,iterations=30)&(br>225)],axis=0); print('cream',cream)
soft=ni.gaussian_filter(inner.astype(float),5)
comp=a*soft[...,None]+cream*(1-soft[...,None])
cx,cy,R=577,492,452
S=2*R
canvas=np.tile(cream,(S,S,1))
y0,x0=cy-R,cx-R
sy0,sx0=max(0,y0),max(0,x0); sy1,sx1=min(a.shape[0],cy+R),min(a.shape[1],cx+R)
canvas[sy0-y0:sy1-y0, sx0-x0:sx1-x0]=comp[sy0:sy1,sx0:sx1]
im=Image.fromarray(canvas.clip(0,255).astype(np.uint8)).resize((1000,1000),Image.LANCZOS)
im.save('/app/frontend/public/assets/soor_logo.webp',quality=92,method=6)
im.save('newlogo.jpg',quality=90)
# circle preview
from PIL import ImageDraw
mask=Image.new('L',(1000,1000),0); ImageDraw.Draw(mask).ellipse((0,0,999,999),fill=255)
bg=Image.new('RGB',(1000,1000),(74,38,53)); bg.paste(im,(0,0),mask); bg.resize((600,600)).save('newlogo_round.jpg',quality=90)
print('cream hex','#%02x%02x%02x'%tuple(int(c) for c in cream))
