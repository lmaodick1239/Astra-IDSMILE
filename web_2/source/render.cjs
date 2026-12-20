const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas')
const fs=require('node:fs')
const restoredCels=new Set(['K','E','F','glance','turn','smile','shy','shyCrossing','palm','sit','grin','hush','courtyard','laugh','stop','quiet'])
process.chdir(__dirname+'/..')
require('../web/score.js')
require('../web/lettering.js')
require('../web/film.js')
require('../web/world.js')
async function run(){
 let art={}
 await Promise.all([...IDScore[1],...IDWorld].map(async n=>{
  const world=IDWorld.includes(n)
  const base='assets/'+(world?'world/':'cels/')+n+'.png'
  const hires='assets/cels-hd/'+n+'.png'
  art[n]=await loadImage(!world&&restoredCels.has(n)&&fs.existsSync(hires)?hires:base)
 }))
 let [mode='sheet',start='0',end='10838',width='1280']=process.argv.slice(2)
 let W=mode==='sheet'?640:+width,H=W*9/16
 const canvas=createCanvas(W,H),c=canvas.getContext('2d')
 const mv=Mirrorline(c,art,Path2D,null,createCanvas)
 if(mode==='sheet'){
 let sheet=createCanvas(1280,Math.ceil(mv.shots.length/4)*180),ctx=sheet.getContext('2d')
 let list=['# IDSMILE · Secret Distance shot list','', '| Time | Shot | Lyric at entry |','| --- | --- | --- |']
 mv.shots.forEach(({time,name},i)=>{
 let next=mv.shots[i+1]?.time||mv.duration
 mv.render(time+(next-time)*.64)
 ctx.drawImage(canvas,i%4*320,Math.floor(i/4)*180,320,180)
 list.push('| '+Math.floor(time/60)+':'+(time%60).toFixed(2).padStart(5,'0')+' | '+name+' | '+(IDScore[0].findLast(l=>l[0]<=time)?.[1]||'')+' |')
 })
 fs.writeFileSync('review/shots.jpg',sheet.toBuffer('image/jpeg',93))
 fs.writeFileSync('STORYBOARD.md',list.join('\n')+'\n')
 console.log(mv.shots.length+' shots');return
 }
 if(mode==='still'){mv.render(+start);fs.writeFileSync(end,canvas.toBuffer('image/png'));return}
 for(let i=+start;i<+end;i++){
 mv.render(i/60)
 if(!process.stdout.write(canvas.data()))await new Promise(r=>process.stdout.once('drain',r))
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
