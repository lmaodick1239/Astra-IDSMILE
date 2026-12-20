"""Render sequentially numbered frames into independent, lossless-in-time H.264 segments."""
import concurrent.futures, subprocess as sp, tempfile, pathlib, os, sys, hashlib, contextlib
root=pathlib.Path(__file__).resolve().parents[1]
os.chdir(root)
proof='proof' in sys.argv
first,last=(2100,2670) if proof else (0,10838)
width=int(os.environ.get('MV_WIDTH',1280 if proof else 1920))
outfile='review/Lock.mp4' if proof else 'IDSMILE.mp4'
tempout=pathlib.Path(outfile).with_suffix('.part.mp4')
def run(i):
 target=tmp/f'{i}.mp4'
 if target.is_file():
  print('Reusing',i,flush=True)
  return target
 work=target.with_suffix('.working.mp4')
 js=sp.Popen(['node','source/render.cjs','pipe',str(i),str(min(i+480,last)),str(width)],stdout=sp.PIPE)
 cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgba','-s',f'{width}x{width*9//16}','-framerate','60','-i','-','-c:v','libx264','-vf','scale=out_color_matrix=bt709','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-preset','veryfast','-crf','16','-threads','2','-g','90','-video_track_timescale','60000',str(work)]
 try:sp.run(cmd,stdin=js.stdout,check=True)
 finally:js.stdout.close()
 if js.wait()!=0:raise RuntimeError('Renderer stopped')
 work.replace(target)
 print('Completed',i,flush=True)
 return target
def signature():
 h=hashlib.sha256(str((width,first,last)).encode())
 for f in sorted([root/'source/render.cjs',root/'source/export.py',*(root/'web'/(name+'.js') for name in ('world','film','lettering','score')),*root.glob('assets/*/*.png')]):
  h.update(f.name.encode())
  h.update(f.read_bytes())
 return h.hexdigest()[:20]
key=signature()
cache=os.environ.get('MV_CACHE')
with (contextlib.nullcontext(pathlib.Path(cache)/key) if cache else tempfile.TemporaryDirectory()) as folder:
 tmp=pathlib.Path(folder)
 tmp.mkdir(parents=True,exist_ok=True)
 with concurrent.futures.ThreadPoolExecutor(3) as pool:files=list(pool.map(run,range(first,last,480)))
 if signature()!=key:raise RuntimeError('The film changed during export. Run again.')
 manifest=tmp/'files.txt'
 manifest.write_text(''.join(f"file '{p}'\n" for p in files))
 sp.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',str(manifest),'-ss',str(first/60),'-i','assets/IDSMILE-master.flac','-map','0:v','-map','1:a','-t',str((last-first)/60),'-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','title=IDSMILE · Secret Distance','-metadata','artist=25時、ナイトコードで。',str(tempout)],check=True)
 count=sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',str(tempout)])
 if int(count)!=last-first:raise ValueError(count)
 tempout.replace(outfile)
 print('Saved',outfile,width,'px',int(count),'frames',flush=True)
