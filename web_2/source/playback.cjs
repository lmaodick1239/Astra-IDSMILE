// Local smoke test. Use after starting the included server. Optional Playwright dependency.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const fs=require('node:fs')
const port=Number(process.argv[2]||8000),origin='http://127.0.0.1:'+port
const folder=process.argv[3],long=process.argv.includes('--full'),hd=process.argv.includes('--hd')
const save=async(p,name)=>{if(folder)await p.screenshot({path:path.join(folder,name+'.jpg'),quality:93,fullPage:true})}
async function main(){
 const browser=await chromium.launch({headless:true,channel:process.env.MV_BROWSER||undefined})
 try{
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 console.log('Chromium',browser.version())
 const errors=[],requests=new Set()
 page.on('crash',()=>console.error('Renderer process crashed'))
 page.on('console',m=>{if(m.text().startsWith('Playback at '))console.log(m.text())})
 // The print texture is the last draw of each finished frame. Count complete
 // drawings, including consecutive seconds with exactly the same frame rate.
 await page.addInitScript(()=>{
  window.completedFrames=0
  const proto=CanvasRenderingContext2D.prototype,draw=proto.drawImage
  proto.drawImage=function(im,...args){
   const v=draw.call(this,im,...args)
   if(this.canvas.id==='screen'&&im.src?.endsWith('/world/print.png'))window.completedFrames++
   return v
  }
 })
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status());requests.add(new URL(r.url()).pathname)})
 page.setDefaultTimeout(8000)
 const info=()=>page.evaluate(()=>{const music=document.querySelector('audio');return [music.paused,music.currentTime,document.querySelector('#shot').selectedOptions[0]?.text,document.querySelector('#fps').value,document.querySelector('#message').textContent]})
 const loaded=async url=>{
  await page.goto(url,{waitUntil:'domcontentloaded'})
  await page.waitForSelector('#start:enabled')
  await page.waitForFunction(()=>document.querySelector('#music').readyState>=2)
  const n=await page.locator('#shot option').count()
  console.log(page.url(),await page.title(),n,await info())
  assert.equal(await page.title(),'IDSMILE · Secret Distance')
  assert.equal(n,84)
  return n
 }
 const direct=path.join(__dirname,'../web/index.html')
 if(fs.existsSync(direct)){
 await loaded(pathToFileURL(direct).href)
 await page.click('#mute')
 await page.click('#start')
 await page.waitForFunction(()=>document.querySelector('audio').currentTime>.21)
 await page.click('#play')
 console.log('File playback',await info())
 }
 let count=await loaded(origin+'/web/')
 assert(page.url().endsWith('/web/'))
 await save(page,'desktop')
 for(const route of ['/','/web/entry.html?review=filmstrip']){
  const altCount=await loaded(origin+route)
  assert.equal(count,altCount)
  assert(route==='/'?page.url().endsWith('/web/'):page.url().startsWith(origin+'/web/index.html'))
 }
 await page.click('#mute')
 assert(await page.locator('audio').evaluate(m=>m.muted))
 const find=async txt=>{
  const opt=page.locator('#shot option').filter({hasText:txt}).first()
  await page.selectOption('#shot',await opt.getAttribute('value'))
  await page.waitForFunction(()=>!document.querySelector('audio').seeking)
 }
 await find('Face to face')
 assert(Math.abs((await info())[1]-21.75)<.05)
 await page.locator('canvas').focus()
 await page.keyboard.press('Shift+ArrowRight')
 const stepped=(await info())[1]
 assert(Math.abs(stepped-21.75-1/60)<.01)
 await page.keyboard.press('ArrowRight')
 assert(Math.abs((await info())[1]-stepped-5)<.01)
 await page.keyboard.press('ArrowLeft')
 for(const id of ['loop','hide']){
  await page.click('#'+id);assert.equal(await page.getAttribute('#'+id,'aria-pressed'),'true')
  await page.click('#'+id);assert.equal(await page.getAttribute('#'+id,'aria-pressed'),'false')
 }
 await page.click('#full')
 await page.waitForFunction(()=>!!document.fullscreenElement)
 await page.locator('canvas').focus()
 await page.keyboard.press('f')
 await page.waitForFunction(()=>!document.fullscreenElement)
 const samples=long?['A bar of silence']:process.argv.includes('--portraits')?['IDSMILE','Across the courtyard','A step further','Almost saying it','Ena stays behind']:process.argv.includes('--weave')?['Across the courtyard','Four threads, one photograph','The unanswered call','Ena stays behind']:['Across the courtyard','The window flies open','Four at the school gate','The missing words','The image develops','The next frame']
 for(let id of samples){
  await find(id)
  const begin=(await info())[1]
  await page.locator('canvas').click({position:{x:80,y:80}})
  const result=await page.evaluate(async n=>{
   const a=document.querySelector('audio'),fps=document.querySelector('#fps')
   const rows=[]
   let started=performance.now()
   let last=started,total=window.completedFrames

   return new Promise(resolve=>{
    function measure(ms){
     if(a.ended||ms-started>=n){resolve(rows);return}
     if(ms-last>=1000){rows.push([Math.round(a.currentTime*10)/10,Math.round((window.completedFrames-total)*1000/(ms-last))]);total=window.completedFrames;last=ms
      if(n>5000&&rows.length%15===0)console.log('Playback at '+a.currentTime.toFixed(1)+'s, '+rows.at(-1)[1]+' fps')
     }
     requestAnimationFrame(measure)
    }
    requestAnimationFrame(measure)
   })
  },long?185000:4520)
  if(!long)await page.click('#play')
  let end=await info()
  assert(end[0]&&end[1]>begin+3.7)
  console.log(id,begin.toFixed(2),end[1].toFixed(2),result.length,'fps samples',long?[Math.min(...result.map(x=>x[1])),Math.max(...result.map(x=>x[1]))]:JSON.stringify(result))
  if(long&&folder)fs.writeFileSync(path.join(folder,'live.json'),JSON.stringify(result))
  if(long)assert(end[1]>180.60&&result.length>150)
 }
 if(hd){
  await page.setViewportSize({width:1920,height:1080})
  await find('Four at the school gate')
  await page.click('#full')
  await page.waitForFunction(()=>!!document.fullscreenElement)
  await page.waitForFunction(()=>document.querySelector('canvas').width===1920&&document.querySelector('canvas').height===1080)
  const buffer=await page.locator('canvas').evaluate(c=>[c.width,c.height,c.getBoundingClientRect().width,c.getBoundingClientRect().height])
  const begin=(await info())[1]
  await page.locator('canvas').click({position:{x:80,y:80}})
  const result=await page.evaluate(async n=>{
   const a=document.querySelector('audio'),rows=[]
   let started=performance.now(),last=started,total=window.completedFrames
   return new Promise(resolve=>{
    function measure(ms){
     if(a.ended||ms-started>=n){resolve(rows);return}
     if(ms-last>=1000){rows.push([Math.round(a.currentTime*10)/10,Math.round((window.completedFrames-total)*1000/(ms-last))]);total=window.completedFrames;last=ms
      if(n>5000&&rows.length%15===0)console.log('Playback at '+a.currentTime.toFixed(1)+'s, '+rows.at(-1)[1]+' fps')
     }
     requestAnimationFrame(measure)
    }
    requestAnimationFrame(measure)
   })
  },4520)
  await page.locator('canvas').click({position:{x:80,y:80}})
  const settledBuffer=await page.locator('canvas').evaluate(c=>[c.width,c.height])
  console.log('Fullscreen 1080p canvas',buffer,'adapted to',settledBuffer,'samples',JSON.stringify(result))
  assert.equal(buffer[0],1920);assert.equal(buffer[1],1080)
  if(folder)fs.writeFileSync(path.join(folder,'fullscreen-1080p.json'),JSON.stringify({buffer,settledBuffer,result,begin}))
  await page.locator('canvas').focus()
  await page.keyboard.press('f')
  await page.waitForFunction(()=>!document.fullscreenElement)
 }
 for(const t of [40.57,113.81,131.14,140.75,175.43]){
  await page.locator('#seek').evaluate((el,t)=>{el.value=String(t);el.dispatchEvent(new Event('input'))},t)
  await page.waitForFunction(()=>!document.querySelector('audio').seeking)
  assert(Math.abs((await info())[1]-t)<.01)
  await save(page,'cherry-'+t)
 }
 await find('The next frame')
 const pos=(await info())[1]
 assert(Math.abs(pos-169.16)<.04)
 await page.locator('#seek').evaluate(el=>{el.value='171.85';el.dispatchEvent(new Event('input'))})
 await page.waitForFunction(()=>!document.querySelector('audio').seeking)
 await page.waitForTimeout(80)
 const snapshot=()=>page.locator('#screen').evaluate(c=>c.toDataURL())
 const shown=await snapshot()
 await page.click('#hide')
 const hidden=await snapshot()
 assert.notEqual(hidden,shown)
 await save(page,'next-frame-hidden')
 await page.click('#hide')
 assert.equal(await snapshot(),shown)
 await save(page,'next-frame')
 assert(Math.abs((await info())[1]-171.85)<.01)
 await page.locator('#seek').evaluate(el=>{el.value='115.95';el.dispatchEvent(new Event('input'))})
 await page.waitForFunction(()=>!document.querySelector('audio').seeking)
 await page.waitForTimeout(80)
 await save(page,'blank-exposure')
 if(process.argv.includes('--portraits')){
  for(const [width,height] of [[1448,961],[612,514]]){
   await page.setViewportSize({width,height})
   for(let time of [3.6,23.3,98.7,121.3,144.5]){
    await page.locator('#seek').evaluate((el,t)=>{el.value=t;el.dispatchEvent(new Event('input'))},time)
    await page.waitForFunction(()=>!document.querySelector('audio').seeking)
    const canvas=page.locator('#screen')
    const [backing,visible]=await canvas.evaluate(c=>[c.width,c.clientWidth])
    assert(backing>=visible-8)
    if(folder)await canvas.screenshot({path:path.join(folder,'portrait-'+width+'-'+time+'.png')})
   }
  }
 }
 await page.setViewportSize({width:375,height:812})
 await page.reload()
 await page.waitForSelector('#start:enabled')
 await save(page,'mobile')
 for(const [width,height] of [[375,812],[320,700],[812,375],[1280,720]]){
  await page.setViewportSize({width,height})
  let size=await page.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,document.querySelector('canvas').getBoundingClientRect().bottom])
  console.log('layout',width,height,...size)
  assert(size[0]<=width&&size[2]<=height)
  if(width===812)await save(page,'landscape')
 }
 assert(![...requests].some(k=>/\/(wind|tear|reach)\.png$/.test(k)))
 console.log('Errors',errors)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
