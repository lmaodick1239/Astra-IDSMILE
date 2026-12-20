from pathlib import Path
import numpy as np, scipy.ndimage as nd, json, re, subprocess
from PIL import Image
from shutil import copyfile
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.misc.roundTools import otRound
root=Path(__file__).resolve().parents[1]
assets=root/'assets'
names=['K E F','wind','tear','glance sing turn','smile originalProfile palm','jump sit','fly alone','grin reach hush']
def bake():
 for i,row in enumerate(names):
  file=root/'source/flow'/f'{i}.webp'
  if not file.exists():raise FileNotFoundError(file)
  a=np.array(Image.open(file).convert('RGB'),dtype=float)
  r,g,b=a.transpose(2,0,1)
  diff=g-np.maximum(r,b)
  mask,n=nd.label(diff<65)
  parts=[j for j,s in enumerate(nd.find_objects(mask),1) if s[0].stop-s[0].start>100]
  if i==0: parts=[2,3,1]
  rgb=np.dstack([r,np.minimum(g,np.maximum(r,b)+3),b])
  for j,name in zip(parts,row.split()):
   matte=nd.binary_dilation(mask==j,iterations=2)&((mask==0)|(mask==j))
   alpha=nd.gaussian_filter(matte*np.clip((120-diff)/99,0,1),.55)
   im=Image.fromarray(np.dstack([rgb,alpha*255]).astype('uint8'),'RGBA')
   im.crop(im.getbbox()).save(assets/'cels'/f'{name}.png')
def revision():
 # Key the additional character drawings separately, retaining tiny ribbons between curls.
 def extract(file,parts):
  src=np.asarray(Image.open(root/'source/flow'/(file+'.webp')).convert('RGB'),dtype=float)
  for name,x,x2 in parts:
   r,g,b=src[:,x:x2,:].transpose(2,0,1)
   green=g-np.maximum(r,b)
   labels,n=nd.label(green<80)
   keep=np.bincount(labels.ravel())>44
   keep[0]=False
   mask=nd.binary_dilation(keep[labels],iterations=2)
   a=nd.gaussian_filter(np.clip((136-green)/103,0,1)*mask,.58)
   if name=='friends':
    # Remove green-screen color from antialiased pixels before storing the
    # straight-alpha PNG. The matte keeps the edge shape, while this recovers
    # the foreground color that was mixed with the #01ff01 backing.
    key=np.array([1.,255.,1.])[:,None,None]
    rgb=np.clip((np.stack([r,g,b])-(1-a[None,:,:])*key)/np.maximum(a[None,:,:],.08),0,255)
    rgb[:,a<.08]=0
    rgb[1]=np.minimum(rgb[1],np.maximum(rgb[0],rgb[2])+1.5)
   else:
    rgb=np.stack([r,np.minimum(g,np.maximum(r,b)+1.5),b])
   im=Image.fromarray(np.dstack([rgb.transpose(1,2,0),a*255]).astype('uint8'))
   trim=im.crop(im.getbbox())
   print(name,im.getbbox(),trim.size)
   trim.save(assets/'cels'/(name+'.png'))
   if name=='friends':
    hires=trim.resize((trim.width*2,trim.height*2),Image.Resampling.LANCZOS)
    hires.save(assets/'cels-hd'/(name+'.png'))
 extract('expressions',[('laugh',0,533),('stop',533,1066),('quiet',1066,1600)])
 for name in ['spring','train','friends','rest']:extract(name,[(name,0,1600)])
 # Dedicated front-facing crossing portrait, generated from the canonical
 # high-ponytail Mizuki reference. Keep it separate from the existing profile
 # cel so the scene does not change Mizuki in unrelated cuts.
 src=np.asarray(Image.open(root/'source/flow/mizuki_crossing.jpg').convert('RGB'),dtype=float)
 r,g,b=src.transpose(2,0,1)
 green=g-np.maximum(r,b)
 labels,n=nd.label(green<80)
 keep=np.bincount(labels.ravel())>44
 keep[0]=False
 mask=nd.binary_dilation(keep[labels],iterations=2)
 a=nd.gaussian_filter(np.clip((136-green)/103,0,1)*mask,.58)
 key=np.array([0.,255.,0.])[:,None,None]
 rgb=np.clip((np.stack([r,g,b])-(1-a[None,:,:])*key)/np.maximum(a[None,:,:],.08),0,255)
 rgb[:,a<.08]=0
 rgb[1]=np.minimum(rgb[1],np.maximum(rgb[0],rgb[2])+1.5)
 full=Image.fromarray(np.dstack([rgb.transpose(1,2,0),a*255]).astype('uint8'),'RGBA')
 trim=full.crop(full.getbbox())
 hd=trim.resize((trim.width//2*2,trim.height//2*2),Image.Resampling.LANCZOS)
 base=hd.resize((hd.width//2,hd.height//2),Image.Resampling.LANCZOS)
 base.save(assets/'cels'/'shyCrossing.png')
 hd.save(assets/'cels-hd'/'shyCrossing.png')
 print('shyCrossing',trim.size,'base',base.size,'hd',hd.size)
def music():
 lyrics=[]
 for line in (assets/'IDS.lrc').read_text().splitlines():
  m,s,l=re.match(r'\[(\d+):([\d.]+)\](.*)',line).groups()
  lyrics.append([round(int(m)*60+float(s),2),l.strip()])
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(assets/'IDSMILE-master.flac'),'-ac','1','-ar','12000','-f','f32le','-']),np.float32)
 spec=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x,600)[::200]*np.hanning(600)))
 flux=np.maximum(0,np.diff(np.sqrt(spec),axis=0)).sum(axis=1)
 energy=np.round(np.clip((flux-np.median(flux))/np.percentile(flux,97),0,1)*100).astype(int)
 print('Strong attacks',[round(i/60,3) for i in range(len(energy)) if energy[i]>75 and energy[i]==max(energy[max(0,i-8):i+9])][:55])
 (root/'web/score.js').write_text('globalThis.IDScore='+json.dumps([lyrics,'K E F glance turn smile shy palm sit grin hush courtyard laugh stop quiet spring train friends shyCrossing'.split(),energy.tolist()],ensure_ascii=False))
def glyphs():
 chars=set((root/'web/score.js').read_text()+(root/'web/film.js').read_text()+'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 /.-+&!?')
 out=[]
 for family in ['Serif-Regular','Sans-Bold']:
  font=TTFont('/usr/share/fonts/opentype/noto/Noto%s.ttc'%family.replace('-','CJK-'),fontNumber=0)
  glyphset=font.getGlyphSet();cmap=font.getBestCmap(); d={}
  for ch in sorted(chars):
   if ord(ch) not in cmap: continue
   g=glyphset[cmap[ord(ch)]]
   pen=SVGPathPen(glyphset,ntos=lambda n:str(round(n,1)).removesuffix('.0'))
   g.draw(pen)
   d[ch]=[g.width,pen.getCommands()]
  out.append(d)
 (root/'web/lettering.js').write_text('globalThis.IDType='+json.dumps(out,ensure_ascii=False))
if __name__=='__main__':
 import sys
 if 'type' not in sys.argv:
  if 'revision' not in sys.argv:bake()
  revision();music()
 if (root/'web/film.js').exists():glyphs()
