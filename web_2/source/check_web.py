from pathlib import Path
import subprocess as sp,json,os,io,hashlib
import numpy as np
from serve import Serve
from PIL import Image
os.chdir(Path(__file__).resolve().parents[1])
html=Path('web/index.html').read_text()
for name in ('style.css','score.js','film.js','player.js','IDSMILE.mp4'):
 if name=='IDSMILE.mp4':
  assert 'releases/latest/download/IDSMILE.mp4' in html,name
 else:
  assert name+'?v=filmstrip16' in html,name
for path in ('web/style.css','assets/poster.svg'):
 assert 'cover.png?v=filmstrip16' in Path(path).read_text(),path
assert "'./index.html'" in Path('web/entry.html').read_text()
# Transparent padding is essential when the camera pulls back past the crown.
tree=Image.open('assets/world/cherry.png')
left,top,right,bottom=tree.getchannel('A').getbbox()
padding=(left,top,tree.width-right,tree.height-bottom)
assert min(padding)>=24,('clipped cherry layer',padding)
print('Cherry tree padding (left, top, right, bottom)',padding)
def read(*args):return sp.check_output(list(args))
for name in Path('web').glob('*.js'):read('node','--check',str(name))
lyrics,art,flux=json.loads(Path('web/score.js').read_text().partition('=')[2])
assert all(Path('assets/cels',n+'.png').exists() for n in art)
restored=('K','E','F','glance','turn','smile','shy','shyCrossing','palm','sit','grin','hush','courtyard','laugh','stop','quiet')
assert all(Path('assets/cels-hd',n+'.png').exists() for n in restored)
assert len(lyrics)==len(Path('assets/IDS.lrc').read_text().splitlines())==46
assert len([x for x in lyrics if not x[1]])==2
print(len(lyrics),'markers,',len(art),'cels')
# Exercise the HTTP handler with an in-memory byte stream.
class Request:
 def makefile(self,*args):return io.BytesIO(b'GET /assets/IDSMILE-master.flac HTTP/1.1\r\nHost: localhost\r\nRange: bytes=103424-104447\r\nConnection: close\r\n\r\n')
 def __init__(self):self.output=b''
 def sendall(self,b):self.output+=b
req=Request()
Serve(req,('127.0.0.1',80),None)
headers,data=req.output.split(b'\r\n\r\n',1)
assert b'206 Partial Content' in headers and data==Path('assets/IDSMILE-master.flac').read_bytes()[103424:104448]
for film,frames in [('review/Lock.mp4',570),('IDSMILE.mp4',10838)]:
 v,a=json.loads(read('ffprobe','-v','error','-show_streams','-of','json',film))['streams']
 print(film, v['width'],v['height'],v['r_frame_rate'],v['nb_frames'],v['duration'],a['codec_name'],a['duration'])
 assert (v['codec_name'],v['color_space'],a['codec_name'])==('h264','bt709','aac')
 assert (v['width'],v['height'])==((1280,720) if frames==570 else (1920,1080))
 assert int(v['nb_frames'])==frames and v['r_frame_rate']=='60/1'
 assert abs(float(v['duration'])-float(a['duration']))<1/60
 assert abs(float(v['duration'])-frames/60)<.001
def signal(path):
 return np.frombuffer(read('ffmpeg','-v','error','-i',path,'-vn','-ac','1','-ar','8000','-f','f32le','-'),np.float32)
x,y=signal('assets/IDSMILE-master.flac'),signal('IDSMILE.mp4')
for t in (5,39,77,115,152,174):
 sl=slice(t*8000,(t+3)*8000)
 corr=np.corrcoef(x[sl],y[sl])[0,1]
 print(t,'audio correlation',round(corr,5))
 assert corr>.98
samples=np.frombuffer(read('ffmpeg','-v','error','-xerror','-i','IDSMILE.mp4','-an','-vf','scale=64:36','-pix_fmt','gray','-f','rawvideo','-'),np.uint8).reshape(-1,36,64)
assert len(samples)==10838
delta=np.abs(np.diff(samples.astype(float),axis=0)).mean(axis=(1,2))
edges=np.flatnonzero(np.diff(np.r_[False,delta<.09,False]))
print('Longest near-static hold',max(edges[1::2]-edges[::2],default=0),'frames')
print('Dark frames',np.where(samples.max(axis=(1,2))<46)[0][:25])
print('Decoded all frames')
