const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas'),fs=require('node:fs')
process.chdir(__dirname+'/..')
for(let f of ['score','lettering','world','film'])require('../web/'+f)
async function run(){
const art={}
const restoredCels=new Set(['K','E','F','glance','turn','smile','shy','palm','sit','grin','hush','courtyard','laugh','stop','quiet'])
await Promise.all([...IDScore[1],...IDWorld].map(async n=>{
 const world=IDWorld.includes(n)
 const base='assets/'+(world?'world/':'cels/')+n+'.png'
 const hires='assets/cels-hd/'+n+'.png'
 art[n]=await loadImage(!world&&restoredCels.has(n)&&fs.existsSync(hires)?hires:base)
}))
const [mode='frames',folder='review',spec='0',width='368',col='3']=process.argv.slice(2)
const W=+width,H=W*9/16,columns=+col
const surface=createCanvas(mode==='geometry'?320:1280,mode==='geometry'?180:720)
const ctx=surface.getContext('2d')
let time,errors=new Map(),pairs=0,frameCount=0,seats=0,holes=0,contacts=0,trees=0,anchor
function audit(label,points,m){
 const abs=points.map(([x,y])=>[(x*m.a+y*m.c+m.e)*1280/surface.width,(x*m.b+y*m.d+m.f)*720/surface.height])
 if(!abs.flat().every(Number.isFinite))throw new Error('invalid geometry at '+time+' '+label)
 if(['text AMIA','text ','text バス','text 17:00'].includes(label))return // decorative lettering on moving props
 if(label==='whole cherry'){
  trees++
  if(abs.some(([x,y])=>x<0||x>1280||y<0||y>720))errors.set('cropped tree '+label,[time,abs])
 }else if(label==='landing'){
  contacts++
  if(Math.hypot(abs[0][0]-abs[1][0],abs[0][1]-abs[1][1])>.25)errors.set('landing',time)
 }else if(label==='seat'){
  seats++
  if(Math.hypot(abs[0][0]-896,abs[0][1]-503)>.04||abs[0][1]<499||abs[0][1]>534)errors.set('seat',time)
 }else if(label.startsWith('hole ')){
  if(label!=='hole #e4a8ca')errors.set('wrong wing',time)
  anchor=abs[0]
 }else if(label==='thread'){
  holes++
  if(!anchor||Math.hypot(abs[0][0]-anchor[0],abs[0][1]-anchor[1])>.04)errors.set('detached thread',time)
  anchor=null
 }else if(label==='pair'){
 pairs++;if(Math.abs(abs[0][1]-abs[1][1])>1)errors.set('eye '+time,label)
 }else if(label.startsWith('text ')&&abs.some(([x,y])=>x<20||x>1260||y<13||y>707)){
 if(!errors.has(label))errors.set(label,[time,abs.map(p=>p.map(Math.round))])
 }
}
const mv=Mirrorline(ctx,art,Path2D,mode==='geometry'?audit:null,createCanvas)
function board(ts,file){
 let out=createCanvas(W*columns,Math.ceil(ts.length/columns)*(H+17)),c=out.getContext('2d')
 c.imageSmoothingQuality='high';c.fillStyle='#151225';c.fillRect(0,0,out.width,out.height)
 c.font='12px DejaVu Sans';c.fillStyle='#ffe7d2'
 ts.forEach((v,i)=>{
 time=Math.round(v*60)/60
 const name=mv.render(time)
 let x=i%columns*W,y=Math.floor(i/columns)*(H+17)
 c.drawImage(surface,x,y,W,H)
 c.fillText(time.toFixed(2)+'   '+name,x+4,y+H+13)
 })
 fs.writeFileSync(file+'.jpg',out.toBuffer('image/jpeg',94))
}
if(mode==='reference'){
 const first=t=>Math.ceil(t*60-1e-7)
 const frames=mv.shots.flatMap(({time},i)=>{
  const end=mv.shots[i+1]?.time??mv.duration
  return [first(time),Math.round(60*(time+.64*(end-time))),first(end)-1]
 })
 // Compare the encoded 1920×1080 movie against a render at the same backing
 // resolution, then downsample both sides to the small audit surface. This
 // keeps restored 2× portraits from being judged against a separately
 // rasterized 320px scene.
 const full=createCanvas(1920,1080),fullCtx=full.getContext('2d')
 const fullMv=Mirrorline(fullCtx,art,Path2D,null,createCanvas)
 // Match FFmpeg's area filter. A single bilinear sample for each 6×6
 // block made thin strokes look like missing pixels in the old audit.
 const bytes=[]
 for(let f of frames){
  fullMv.render(f/60)
  const src=full.data(),thumb=Buffer.alloc(320*180*4,255)
  for(let y=0;y<180;y++)for(let x=0;x<320;x++){
   let r=0,g=0,b=0
   for(let row=0;row<6;row++){
    let i=((y*6+row)*1920+x*6)*4
    for(let col=0;col<6;col++,i+=4){r+=src[i];g+=src[i+1];b+=src[i+2]}
   }
   const j=(y*320+x)*4
   thumb[j]=Math.round(r/36);thumb[j+1]=Math.round(g/36);thumb[j+2]=Math.round(b/36)
  }
  bytes.push(thumb)
 }
 fs.writeFileSync(folder,Buffer.concat(bytes))
 console.log(JSON.stringify(frames))
 return
}
if(mode==='frames')return board(spec.split(',').map(Number),folder)
if(mode==='geometry'){
 for(let n=0;n<Math.ceil(mv.duration*60);n+=+spec||1){
 time=n/60;mv.render(time);frameCount++
 }
 if(frameCount===10838&&(!seats||!holes||!pairs||!contacts||!trees))errors.set('unobserved geometry',true)
 console.log({frameCount,pairs,seats,holes,contacts,trees,issues:[...errors.keys()]})
 if(errors.size){console.log(JSON.stringify(Object.fromEntries(errors),null,0).slice(0,2500));process.exitCode=1}
 return
}
for(let k=0;k<mv.shots.length;k+=9){
 let ts=[]
 for(let j=k;j<Math.min(k+9,mv.shots.length);j++){
 let b=mv.shots[j].time,e=mv.shots[j+1]?.time??mv.duration
 for(let f of [.14,.52,.89])ts.push(b+(e-b)*f)
 }
 board(ts,folder+'/'+String(1+k/9).padStart(2,'0'))
}
}
run().catch(e=>{console.error(e);process.exitCode=1})
