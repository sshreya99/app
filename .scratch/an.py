from PIL import Image
import numpy as np
from scipy import ndimage as ni
for f in ['groom_casual','bride_casual','couple_wedding']:
    im=Image.open('/app/frontend/public/assets/%s.webp'%f).convert('RGBA'); a=np.array(im).astype(int)
    rgb=a[...,:3]; al=a[...,3]
    sat=rgb.max(-1)-rgb.min(-1); br=rgb.mean(-1)
    m=(sat<14)&(br>185)&(al>40)
    lab,n=ni.label(m)
    sizes=ni.sum(m,lab,range(1,n+1))
    big=[i+1 for i,s in enumerate(sizes) if s>60]
    print(f, n, sorted([int(s) for s in sizes if s>60], reverse=True)[:30])
    out=a.copy().astype(np.uint8)
    keep=np.isin(lab,big)
    out[keep]=[0,255,0,255]
    bg=Image.new('RGBA', im.size, (255,0,255,255)); bg.alpha_composite(Image.fromarray(out))
    bg.convert('RGB').save(f+'_mask.jpg', quality=85)
# veil crop
im=Image.open('/app/frontend/public/assets/couple_wedding.webp')
bg=Image.new('RGBA', im.size, (255,0,255,255)); bg.alpha_composite(im)
bg.crop((480,380,716,980)).resize((472,1200)).convert('RGB').save('veil.jpg',quality=90)
bg.crop((0,480,360,1000)).resize((720,1040)).convert('RGB').save('groomw.jpg',quality=90)
