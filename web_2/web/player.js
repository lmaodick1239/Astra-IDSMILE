'use strict'
;(async function(){
const el=id=>document.getElementById(id)
const canvas=el('screen'), audio=el('music'), viewer=el('viewer')
const ctx=canvas.getContext('2d',{alpha:false})
const art={}, play=el('play'), start=el('start'), shot=el('shot'), seek=el('seek'), fps=el('fps')
const restoredCels=new Set(['K','E','F','glance','turn','smile','shy','shyCrossing','palm','sit','grin','hush','courtyard','laugh','stop','quiet'])
const report=s=>el('message').textContent=s
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
audio.volume=+el('vol').value
audio.onerror=()=>report('Audio failed to load. Check that the assets folder is next to web.')
await Promise.all([...IDWorld,...IDScore[1]].map(async name=>{
 const im=new Image()
 const world=IDWorld.includes(name)
 im.src='../assets/'+(world?'world':restoredCels.has(name)?'cels-hd':'cels')+'/'+name+'.png'+(name==='cherry'?'?v=spring4':name==='shy'?'?v=weave8':name==='friends'?'?v=despill1':name==='shyCrossing'?'?v=mizukiCrossing1':'')
 try{await im.decode()}catch(error){
  if(world)throw error
  im.src='../assets/cels/'+name+'.png'+(name==='shy'?'?v=weave8':name==='friends'?'?v=despill1':name==='shyCrossing'?'?v=mizukiCrossing1':'')
  await im.decode()
 }
 art[name]=im
 // Decode reusable, premultiplied scenery at the size most often sampled by
 // the live camera. The character cutouts retain their full 2× detail.
 if(window.createImageBitmap&&IDWorld.includes(name)&&name!=='print'){
  const target={cherry:1920,canopy:1760,springSky:1920,school:1920,crossing:1920,forest:1920,city:1920,houses:1600}[name]
  try{
   const options=target&&target<im.naturalWidth?{resizeWidth:target,resizeHeight:Math.round(im.naturalHeight*target/im.naturalWidth),resizeQuality:'high'}:{}
   art[name]=await createImageBitmap(im,options)
  }catch{/* Decoded image is already usable. */}
 }
}))
// The school facade and the small visible strip of sky pan together. Leave a
// margin to either side so the camera can move without repainting both planes.
const campus=document.createElement('canvas')
campus.width=1920;campus.height=900
const school=campus.getContext('2d',{alpha:false})
school.drawImage(art.springSky,-5,-27,1930,993)
school.drawImage(art.school,-35,22,1933,934)
art.campus=campus
const mv=Mirrorline(ctx,art,Path2D)
let hidden=false,poster=true,raf=0,previous=-1,frames=0,last=0,recorder,stream
mv.shots.forEach(({time,name},i)=>shot.add(new Option(stamp(time)+'  ·  '+name,i)))
let lastTick=-Infinity,displayTime=0,lastControl=-Infinity
let adaptiveCap=1920,slowPeriods=0,sampleStart=0
// Match the backing canvas to the display density, capped at 1080p. A denser
// backing keeps vector lettering and restored cels clean in fullscreen while
// avoiding oversized 4K buffers on high-DPI displays. If a device cannot keep
// pace at that size, slow draws lower the backing to 720p, then 540p, preserving
// the 60 fps audio-synced draw loop.
function resizeCanvas(){
 const rect=canvas.getBoundingClientRect()
 if(rect.width<1||recorder?.state==='recording')return
 const density=Math.min(window.devicePixelRatio||1,1.5)
 // Keep a supersampled backing at compact player widths so fine cel linework
 // survives the browser's final reduction to the visible canvas.
 const target=Math.max(rect.width*density,Math.min(1280,rect.width*2))
 // Restore the full backing for paused frames, even after a slowdown.
 const limit=audio.paused?1920:adaptiveCap
 const width=Math.min(limit,Math.max(320,16*Math.round(target/16)))
 const height=Math.round(width*9/16)
 if(canvas.width===width&&canvas.height===height)return false
 canvas.width=width;canvas.height=height
 ctx.imageSmoothingEnabled=true
 // The portrait pyramid already filters small linework. Keep scenery cheap in motion.
 ctx.imageSmoothingQuality=audio.paused?'high':'low'
 previous=-1;frames=0;last=performance.now();sampleStart=audio.currentTime
 paint(true)
 return true
}
const canvasObserver=new ResizeObserver(resizeCanvas)
canvasObserver.observe(canvas)
window.addEventListener('resize',()=>{adaptiveCap=1920;slowPeriods=0;resizeCanvas()},{passive:true})
document.addEventListener('fullscreenchange',()=>{adaptiveCap=1920;slowPeriods=0;resizeCanvas()})
// The display may refresh much faster than the score. Smooth small variations
// in currentTime, but stay within half a frame and snap on seeks or long stalls.
// A repeated display refresh must never rewind a frame we already presented.
function paint(force=false,now=performance.now()){
 const time=audio.currentTime
 const advancing=!force&&!audio.paused&&!audio.seeking&&previous>=0
 const interval=now-lastTick
 const prediction=displayTime+interval/1000
 lastTick=now
 if(advancing&&Math.abs(prediction-time)<.025){
  const drift=prediction-time
  displayTime=time+Math.max(-1/120,Math.min(1/120,drift*.92))
 }else displayTime=time
 let frame=advancing?Math.round(displayTime*60):Math.floor(time*60+.0001)
 // On a 60 Hz screen, small variations in when the callback ran can
 // otherwise cause a hold followed by a two-frame jump.
 if(advancing&&Math.abs(interval-1000/60)<.65&&Math.abs(time*60-previous-1)<.9)frame=previous+1
 if(advancing&&frame<previous&&previous-frame<=2)return
 frame=Math.max(0,Math.min(Math.ceil(mv.duration*60)-1,frame))
 if(previous===frame&&!force)return
 previous=frame
 mv.render(poster?mv.poster:frame/60,hidden)
 if(force||now-lastControl>65){
  seek.value=time
  const str=stamp(time)
  if(el('time').value!==str)el('time').value=str
  lastControl=now
 }
 const index=mv.shots.findLastIndex(s=>s.time<=frame/60)
 if(shot.selectedIndex!==index&&document.activeElement!==shot)shot.selectedIndex=index
 if(!force&&!audio.paused)frames++
}
function tick(now){
 if(audio.paused)return
 paint(false,now)
 // Detect an overloaded fullscreen canvas within the first half second.
 if(audio.currentTime-sampleStart>.32&&now-last>=400&&now-last<1500&&adaptiveCap>1280&&canvas.width>1280&&frames*1000/(now-last)<49&&!document.hidden){
  adaptiveCap=1280;slowPeriods=0;resizeCanvas()
 }else if(now-last>=1000){
  const advancing=audio.currentTime-sampleStart>.8*(now-last)/1000
  sampleStart=audio.currentTime
  const rate=Math.round(1000*frames/(now-last))
  fps.value=rate+' fps';last=now;frames=0
  if(advancing&&!audio.paused&&adaptiveCap>960&&canvas.width>960&&rate<55&&!document.hidden)slowPeriods++
  else if(rate>=58)slowPeriods=0
  if(slowPeriods>=2){adaptiveCap=adaptiveCap>1280&&canvas.width>1280?1280:960;slowPeriods=0;resizeCanvas()}
 }
 raf=requestAnimationFrame(tick)
}
async function toggle(){
 if(!audio.paused){audio.pause();return}
 if(audio.ended)audio.currentTime=0
 try{await audio.play()}catch(e){report(e.message)}
}
audio.onplaying=()=>{
 poster=false;start.hidden=true;play.textContent='Pause'
 ctx.imageSmoothingQuality='low'
 resizeCanvas()
 cancelAnimationFrame(raf);frames=0;previous=-1;last=performance.now();sampleStart=audio.currentTime
 raf=requestAnimationFrame(tick)
}
audio.onpause=()=>{
 cancelAnimationFrame(raf);play.textContent='Play';fps.value='Paused'
 if(recorder?.state==='recording')recorder.stop()
 ctx.imageSmoothingQuality='high'
 if(!resizeCanvas())paint(true)
}
audio.onended=()=>{play.textContent='Replay';start.hidden=false;start.textContent='Replay'}
function jump(seconds){
 poster=false;start.hidden=true;audio.currentTime=Math.min(mv.duration,Math.max(0,seconds));paint(true)
}
audio.onseeked=()=>paint(true)
canvas.addEventListener('contextrestored',()=>paint(true))
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){frames=0;last=performance.now();paint(true)}
})
seek.oninput=()=>jump(+seek.value)
shot.onchange=()=>{jump(Math.ceil(mv.shots[+shot.value].time*60-1e-7)/60);shot.blur()}
function flag(id,b){el(id).setAttribute('aria-pressed',String(b))}
el('loop').onclick=()=>flag('loop',audio.loop=!audio.loop)
el('hide').onclick=()=>{hidden=!hidden;flag('hide',hidden);el('hide').textContent=hidden?'Show characters':'Hide characters';paint(true)}
el('vol').oninput=e=>{audio.volume=+e.target.value;audio.muted=false}
el('mute').onclick=()=>{audio.muted=!audio.muted}
audio.onvolumechange=()=>{el('mute').textContent=audio.muted?'Unmute':'Mute';flag('mute',audio.muted)}
el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await viewer.requestFullscreen();canvas.focus({preventScroll:true})}}catch(err){report(err.message)}}
if(!viewer.requestFullscreen)el('full').hidden=true
const record=el('rec')
const canRecord=window.MediaRecorder&&canvas.captureStream&&audio.captureStream&&MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')&&location.protocol!=='file:'
record.disabled=!canRecord
if(!canRecord)record.title='Use the included HTTP server in Chromium to record a proof.'
record.onclick=async()=>{
 if(recorder?.state==='recording'){recorder.stop();return}
 try{
 if(audio.paused)await toggle()
 if(audio.paused)return
 const track=audio.captureStream().getAudioTracks()[0]
 if(!track)throw Error('No audio track available for recording.')
 stream=new MediaStream([...canvas.captureStream(60).getVideoTracks(),track])
 recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8,opus',videoBitsPerSecond:10000000})
 const pieces=[]
 recorder.ondataavailable=e=>pieces.push(e.data)
 recorder.onstop=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(pieces,{type:'video/webm'}));a.download='IDSMILE-Secret-Distance.webm';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),20000)
 stream.getTracks().forEach(k=>k.stop());record.textContent='Record proof';resizeCanvas()
 }
 recorder.start(1000);record.textContent='Save proof'
 }catch(e){report(e.message)}
}
document.addEventListener('keydown',e=>{
 if(['BUTTON','INPUT','SELECT','A'].includes(e.target.tagName))return
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();jump(audio.currentTime+(e.code==='ArrowRight'?1:-1)*(e.shiftKey?1/60:5))}
 if(e.code==='KeyF'&&viewer.requestFullscreen)el('full').click()
 if(e.code==='KeyM')el('mute').click()
})
play.onclick=start.onclick=canvas.onclick=()=>{canvas.focus({preventScroll:true});toggle()}
paint(true);start.textContent='▶  Play';play.disabled=start.disabled=false
})().catch(err=>{document.getElementById('message').textContent=err.message;console.error(err)})
