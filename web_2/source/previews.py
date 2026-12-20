"""Make contact sheets and a short review reel from the released videos."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import io, subprocess as sp, os
os.chdir(Path(__file__).resolve().parents[1])
def read(*cmd):return sp.check_output(cmd)
def thumbs(path,seconds,cols,width,file,offset=0):
    gap=6
    height=width*9//16
    count=(len(seconds)+cols-1)//cols
    page=Image.new('RGB',(cols*(width+gap)+gap,count*(height+gap)+gap),'#140f20')
    font=ImageFont.truetype('DejaVuSans.ttf',max(12,width//28))
    for i,v in enumerate(seconds):
        raw=read('ffmpeg','-v','error','-ss',str(v-offset),'-i',path,'-frames:v','1','-vf',f'scale={width}:{height}:flags=lanczos','-f','image2pipe','-vcodec','png','-')
        im=Image.open(io.BytesIO(raw)).convert('RGB')
        d=ImageDraw.Draw(im,'RGBA')
        label=f'{int(v//60)}:{v%60:05.2f}'
        w=font.getlength(label)
        d.rectangle((0,height-24,w+14,height),fill=(17,10,29,210))
        d.text((7,height-22),label,font=font,fill='#fff2df')
        page.paste(im,(gap+i%cols*(width+gap),gap+i//cols*(height+gap)))
    page.save(file,quality=94,subsampling=0)
def excerpt(clips,output):
    # Keep excerpt audio on the exact frames. Short fades suppress cuts at nonzero amplitude.
    args=['ffmpeg','-v','error','-y']
    chains=[]
    for i,(start,end) in enumerate(clips):
        n=round((end-start)*60)
        args+=['-ss',str(start),'-t',str(n/60),'-i','IDSMILE.mp4']
        chains.append(f'[{i}:v]scale=1280:720:flags=lanczos,setpts=PTS-STARTPTS[v{i}]')
        chains.append(f'[{i}:a]asetpts=PTS-STARTPTS,afade=t=in:d=0.035,afade=t=out:st={n/60-.055}:d=.05[a{i}]'.replace('d=.05','d=0.05'))
    chains.append(''.join(f'[v{i}][a{i}]' for i in range(len(clips)))+f'concat=n={len(clips)}:v=1:a=1[out][song]')
    sp.run(args+['-filter_complex',';'.join(chains),'-map','[out]','-map','[song]','-c:v','libx264','-r','60','-crf','17','-threads','5','-preset','veryfast','-c:a','aac','-b:a','224k','-movflags','+faststart',output],check=True)
if __name__=='__main__':
    excerpt([(116.32,126.61)],'review/reflection.mp4')
    thumbs('IDSMILE.mp4',[118.9,120.36,121.3,122.37,123.5,125.4],2,576,'review/reflection.jpg')
    excerpt([(107.8,114.45),(123.8,129.1),(143.18,146.08)],'review/weave.mp4')
    thumbs('IDSMILE.mp4',[110.45,111.08,111.7,112.51,126.9,127.32,127.7,128.19,144.6],3,448,'review/weave.jpg')
    thumbs('IDSMILE.mp4',[3.62,11.35,16.21,23.07,28.33,33.22,39.1,43.67,47.61,51.56,58.86,68.78,77.36,90.31,109.61,111.19,125.76,143.96,156.99,171.93],4,416,'review/preview.jpg')
    thumbs('IDSMILE.mp4',[36.20,36.45,36.70,36.95,37.20,37.35],3,480,'review/ema.jpg')
    thumbs('review/Lock.mp4',[35.74,37.78,38.27,38.79,39.57,40.72,41.86,42.57,43.65],3,416,'review/handoff.jpg',35)
    thumbs('IDSMILE.mp4',[109.61,111.45,115.95,117.60,169.25,170.50,171.93,173.90,178.70],3,480,'review/filmstrip.jpg')
    excerpt([(107.98,118.32),(169.16,180.63)],'review/filmstrip.mp4')
    thumbs('IDSMILE.mp4',[6.72,39.09,65.67,67.55,68.78,69.80,110.45,111.19],4,480,'review/ribbon.jpg')
    thumbs('IDSMILE.mp4',[40.52,113.7,130.97,138.23,140.74,175.45],2,592,'review/cherry.jpg')
    excerpt([(39.78,41.46),(130.81,131.5),(138.19,140.86),(172.3,175.7)],'review/cherry.mp4')
    thumbs('IDSMILE.mp4',[.48,13.53,37.91,128.54],2,608,'review/clocks.jpg')
    excerpt([(0,.85),(12.2,14.1),(37.2,38.35),(127.8,128.95)],'review/clocks.mp4')
    excerpt([(13.93,17.13),(20.5,24.2),(25.87,29.27),(38,44.05),(49.87,52.65),(55.53,58.83),(64.23,71.02),(88.38,91.35),(107.98,112.23),(169.16,175.70)],'review/highlights.mp4')
