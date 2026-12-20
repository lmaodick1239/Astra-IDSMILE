// Replay real player callbacks against deterministic audio and display clocks.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../web/player.js','utf8')
async function check(hz){
 let clock=0,tick,frames=[]
 const empty=()=>{},els={},el=id=>els[id]??={add:empty,addEventListener:empty,getBoundingClientRect:()=>({width:1360}),getContext:()=>({drawImage:empty})}
 const audio=el('music')
 Object.assign(audio,{currentTime:0,paused:true,playbackRate:1})
 const context={
  performance:{now:()=>clock},requestAnimationFrame:f=>{tick=f;return 1},cancelAnimationFrame:empty,
  document:{getElementById:el,createElement:el,addEventListener:empty},window:{addEventListener:empty},
  IDWorld:[],IDScore:[[],[]],Path2D:class{},Option:class{},ResizeObserver:class{observe(){}},
  Mirrorline:()=>({duration:180.631474,poster:3.616,shots:[{time:0,name:'Opening'}],render:t=>frames.push(Math.round(t*60))})
 }
 await vm.runInNewContext(src,context)
 el("screen").width=1360;el("screen").height=765
 frames=[];audio.paused=false;audio.onplaying()
 for(let i=0;i<hz*4;i++){
  clock=1000*i/hz
  audio.currentTime=Math.floor((clock+2*Math.sin(i*.63))/5)*.005
  tick(clock)
 }
 const reverse=frames.filter((n,i)=>i&&n<frames[i-1]).length
 const jumps=frames.filter((n,i)=>i&&n>frames[i-1]+1).length
 console.log(hz+' Hz:',frames.length,'draws,',reverse,'reversals,',jumps,'jumps')
 assert.equal(reverse,0)
 assert(Math.abs(frames.length-240)<=1&&jumps<2)
 const count=frames.length
 for(let i=0;i<hz;i++)tick(clock+=1000/hz)
 assert(frames.length-count<=1,'stalled audio must hold the picture')
 audio.currentTime=1;audio.onseeked()
 assert.equal(frames.at(-1),60)
 audio.currentTime=6.3;tick(clock+=5300)
 assert.equal(frames.at(-1),378)
}
;(async()=>{for(const hz of [75,60,90,120,144,165])await check(hz)})()
