// Verify the visible cut, including the frames on either side of each cue.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
process.chdir(__dirname+'/..')
for(const file of ['score','lettering','world','film'])require('../web/'+file)
const cues=fs.readFileSync('assets/1-02 アイディスマイル.lrc','utf8').trim().split(/\r?\n/).map(row=>{
 const [,m,s,words]=row.match(/^\[(\d+):([\d.]+)\](.*)$/)
 return [Math.round((60*Number(m)+Number(s))*100)/100,words.trim()]
})
assert.deepEqual(IDScore[0].filter(([time,text])=>time!==126.61||text!==''),cues)
const art=Object.fromEntries([...IDWorld,...IDScore[1]].map(k=>[k,createCanvas(4,4)]))
const mv=Mirrorline(createCanvas(160,90).getContext('2d'),art,Path2D)
const ids=[5,6,7,8,10,11,13,14,16,18,19,21,23,25,28,29,30,32,33,34,36,37,38,40,41,42,43,44,46,47,48,50,52,54,55,56,69,72,73,75,76,78,80,82,83]
assert.equal(ids.length,cues.length)
for(const [i,[time]] of cues.entries()){
 const shot=mv.shots[ids[i]],frame=Math.ceil(time*60-1e-7)
 assert.equal(shot.time,time,shot.name+' cue '+i+' at '+time+'s')
 assert.equal(mv.render(frame/60),shot.name)
 assert.notEqual(mv.render((frame-1)/60),shot.name)
}
console.log('All',ids.length,'LRC cuts match the first available frame')
