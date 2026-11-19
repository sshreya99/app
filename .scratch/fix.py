from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage as ni
A='/app/frontend/public/assets/'

def checker_fix(name, veil=False):
    a=np.array(Image.open('orig/%s.webp'%name).convert('RGBA')).astype(float)
    rgb=a[...,:3]; al=a[...,3]
    if veil:
        H,W=al.shape
        R,G,B=rgb[...,0],rgb[...,1],rgb[...,2]; br=rgb.mean(-1)
        pm=Image.new('L',(W,H),0); d=ImageDraw.Draw(pm)
        d.polygon([(596,380),(602,480),(610,600),(620,700),(636,780),(650,830),(660,872),(640,886),(640,920),(716,914),(716,380)],fill=255)
        polyA=np.array(pm)>0
        boxB=np.zeros_like(polyA); boxB[465:655,520:570]=True
        nongold=(G-B)<26
        selA=polyA&nongold&(al>0)&(br>120)
        selB=boxB&nongold&(br>160)&((R-B)<58)&(al>0)
        for sel,sig in ((selA,13),(selB,13)):
            sel=ni.binary_opening(sel,iterations=1)
            w=ni.gaussian_filter(sel.astype(float),sig)+1e-6
            soft=ni.gaussian_filter(sel.astype(float),1.2)
            for c in range(3):
                sm=ni.gaussian_filter(rgb[...,c]*sel,sig)/w
                rgb[...,c]=rgb[...,c]*(1-soft)+sm*soft
    sat=rgb.max(-1)-rgb.min(-1); br=rgb.mean(-1)
    m=(sat<14)&(br>185)&(al>40)
    lab,n=ni.label(m)
    kill=np.zeros(m.shape,bool)
    for i in range(1,n+1):
        comp=lab==i; s=comp.sum()
        if s<40: continue
        v=br[comp]; white=(v>240).mean(); grey=((v>190)&(v<228)).mean()
        cy,cx=ni.center_of_mass(comp)
        ok = cy>300
        print(name,'comp',int(s),'at',int(cx),int(cy),'white %.2f grey %.2f'%(white,grey),'REMOVE' if ok else 'keep')
        if ok: kill|=comp
    # grow into the light anti-aliased fringe only
    grow=ni.binary_dilation(kill,iterations=3)&(sat<45)&(br>150)
    kill=ni.binary_dilation(kill|grow,iterations=1)
    al2=al*(1-ni.gaussian_filter(kill.astype(float),0.7).clip(0,1))
    al2[kill]=0
    out=np.dstack([rgb,al2]).clip(0,255).astype(np.uint8)
    Image.fromarray(out).save(A+name+'.webp',quality=92,method=6)
    bg=Image.new('RGBA',(out.shape[1],out.shape[0]),(255,0,255,255)); bg.alpha_composite(Image.fromarray(out)); bg.convert('RGB').save(name+'_fixed.jpg',quality=88)

checker_fix('groom_casual'); checker_fix('bride_casual'); checker_fix('couple_wedding',veil=True)
