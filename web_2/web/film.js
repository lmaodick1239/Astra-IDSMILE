// IDSMILE · Secret Distance | all coordinates are in a 1280 x 720 camera.
globalThis.Mirrorline=function(c,art,Path,observe=null,makeCanvas=null){
const [lyrics,,attacks]=IDScore
const {sin,cos,PI,abs,pow,min,max,floor,sqrt,exp}=Math, tau=PI*2
const ink='#171426',black='#0e0e1c',plum='#562345',blue='#253777',ice='#98d6ea',paper='#fff3df',rose='#ff4272',red='#ce174e',gold='#ffc983',pink='#fca5c6',white='#fffdf8'
const K='#bb6588',F='#8889cc',E='#ccaa87',M='#e4a8ca',dyes=[K,F,E,M],cast=['K','F','E','smile']
const clamp=v=>min(1,max(0,v)), ease=v=>clamp(v)**2*(3-2*clamp(v)), mix=(a,b,f)=>a+(b-a)*f
const rnd=i=>{let r=sin(i*2467.52+3.73)*42311;return r-floor(r)}
let t,u,q,hit,off,line,age,idx
const at=(a,d=.32)=>ease((t-a)/d),enter=(a=0,d=.35)=>ease((q-a)/d)
function place(x,y,rot,sx,sy,paint){c.save();c.translate(x,y);c.rotate(rot);c.scale(sx,sy);paint();c.restore()}
const pose=(x,y,s,paint,a=0)=>place(x,y,a,s,s,paint)
function alpha(a,paint){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);paint();c.restore()}
function linear(x,y,X,Y,...cols){let g=c.createLinearGradient(x,y,X,Y);cols.forEach((co,i)=>g.addColorStop(i/(cols.length-1),co));return g}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
const bg=(...cols)=>box(0,0,1280,720,cols.length>1?linear(0,0,0,720,...cols):cols[0])
function light(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,r*2,r*2,g)}
function paint(p,f,s,w=1){if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
const staticShapes=new Map()
function path(d,f,s,w){
 if(typeof d!=='string'){paint(d,f,s,w);return}
 let p=staticShapes.get(d)
 if(!p){
  p=new Path(d)
  if(staticShapes.size<220)staticShapes.set(d,p)
 }
 paint(p,f,s,w)
}
function oval(x,y,a,b,f,s,w){let p=new Path();p.ellipse(x,y,max(.001,a),max(.001,b),0,0,tau);paint(p,f,s,w)}
const dot=(x,y,r,...a)=>oval(x,y,r,r,...a)
function stroke(col,w,...v){let p=new Path();p.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)p.lineTo(v[i],v[i+1]);paint(p,null,col,w)}
function mask(p,fn){c.save();c.clip(p);fn();c.restore()}
function crop(x,y,w,h,fn){let p=new Path();p.rect(x,y,w,h);mask(p,fn)}
function disc(x,y,r,fn){let p=new Path();p.arc(x,y,r,0,tau);mask(p,fn)}
function dash(l,fn,speed=0){c.save();c.setLineDash([l,l*.74]);c.lineDashOffset=-t*speed;fn();c.restore()}
// Pre-filter a portrait before reducing it to a fraction of its original size.
// Exact 2:1 draws average four premultiplied pixels. Cache each level once,
// keeping the full-size artwork for close-ups and landmark coordinates.
const reductions=new Map()
function drawCel(im,x,y,w,h){
 const m=c.getTransform()
 let footprint=Math.max(Math.hypot(m.a,m.b)*w/im.width,Math.hypot(m.c,m.d)*h/im.height)
 let src=im
 while(footprint<.69&&src.width>=64&&src.height>=64){
  if(!reductions.has(src)){
   const W=Math.ceil(src.width/2),H=Math.ceil(src.height/2)
   if(!makeCanvas&&typeof document==='undefined')break
   const layer=makeCanvas?makeCanvas(W,H):document.createElement('canvas')
   layer.width=W;layer.height=H
   const g=layer.getContext('2d')
   g.imageSmoothingEnabled=true
   g.imageSmoothingQuality='medium'
   g.drawImage(src,0,0,W,H)
   reductions.set(src,layer)
  }
  src=reductions.get(src)
  footprint*=2
 }
 c.drawImage(src,x,y,w,h)
}
function cel(name,x,y,h,flip=1,a=1,rot=0){
 if(off||a<=0)return
 let im=art[name],w=h*im.width/im.height
 alpha(a,()=>place(x,y,rot,flip,1,()=>drawCel(im,-w/2,0,w,h)))
}
// Native pixel landmarks, measured on the trimmed transparent cels.
// Left eye, right eye, mouth centre, then optional contact points.
// Use the centre of the two eyes even when one is foreshortened in profile.
const features={
 E:[[202,169],[280,167],[253,232],{finger:[445,208]}],
 F:[[227,217],[306,226],[263,284]],
 K:[[221,168],[318,181],[259,235]],
 glance:[[391,231],[474,241],[431,298]],
 turn:[[174,172],[255,194],[214,249],{finger:[363,310]}],
 sing:[[185,188],[298,198],[232,256]],
 palm:[[264,258],[355,267],[311,339],{finger:[502,386],thumb:[527,488],cuff:[362,560]}],
 smile:[[139,296],[250,275],[206,351],{finger:[161,346]}],
 grin:[[106,270],[207,251],[169,326],{finger:[124,317]}],
 shy:[[107,253],[166,244],[136,316]],
 shyCrossing:[[212,383],[335,374],[330,470]],
 hush:[[107,253],[166,244],[136,316]],
 courtyard:[[107,253],[166,244],[136,316]],
 sit:[[227,120],[227,120],[240,151],{seat:[141,493],shoe:[299,745]}],
 alone:[[159,130],[198,137],[186,169]],
 jump:[[228,118],[265,113],[251,146],{finger:[5,179]}],
 fly:[[461,126],[461,126],[467,165],{finger:[707,146]}],
 laugh:[[170,212],[266,212],[218,278]],
 stop:[[170,212],[266,212],[218,278]],
 quiet:[[170,217],[266,217],[218,282]]
}
// Landmark coordinates are measured on the original Flow cutouts. The player
// may load a 2× restoration for finer close-ups, so scale attachment points
// with the decoded artwork while keeping their original reference values.
const nativeCelSize={
 K:[518,718],E:[505,717],F:[403,756],glance:[554,805],turn:[385,777],
 smile:[471,878],shy:[439,736],shyCrossing:[711,1149],palm:[536,864],sit:[460,749],grin:[398,747],
 hush:[439,736],courtyard:[439,736],laugh:[436,803],stop:[435,803],quiet:[435,797],
 spring:[1007,812],train:[1197,865],friends:[911,768]
}
function landmark(name,key){
 const [left,right,mouth,other]=features[name]
 const sx=nativeCelSize[name]?art[name].width/nativeCelSize[name][0]:1
 const sy=nativeCelSize[name]?art[name].height/nativeCelSize[name][1]:1
 const scaled=p=>[p[0]*sx,p[1]*sy]
 if(key==='eyes'){const a=scaled(left),b=scaled(right);return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
 if(key==='left')return scaled(left)
 if(key==='right')return scaled(right)
 if(key==='mouth')return scaled(mouth)
 if(key==='center')return [art[name].width*.5,art[name].height*.5]
 return scaled(other[key])
}
// A transform is shared by the drawing, masks and anything attached to it.
function rig(name,key,x,y,scale,flip=1,angle=0){
 const [ox,oy]=landmark(name,key),cs=cos(angle),sn=sin(angle)
 const source=nativeCelSize[name]
 const sx=source?art[name].width/source[0]:1,sy=source?art[name].height/source[1]:1
 const drawX=scale/sx,drawY=scale/sy
 function point(mark){
  const [mx,my]=Array.isArray(mark)?mark:landmark(name,mark)
  const dx=(mx-ox)*drawX*flip,dy=(my-oy)*drawY
  return [x+dx*cs-dy*sn,y+dx*sn+dy*cs]
 }
 function draw(opacity=1){
  if(off||opacity<=0)return
  const im=art[name]
  alpha(opacity,()=>place(x,y,angle,drawX*flip,drawY,()=>drawCel(im,-ox,-oy,im.width,im.height)))
 }
 return {point,draw}
}
function face(name,x,y,scale,flip=1,angle=0){
 let model=rig(name,'eyes',x,y,scale,flip,angle)
 model.draw()
 return model
}
function check(label,...points){if(observe)observe(label,points,c.getTransform())}
const cache=new Map()
function type(s,x,y,size,col=paper,heavy=0,tracking=.065,reveal=10,vert=false,outline=0){
 let letters=[...s].map(ch=>{let k=heavy+ch;if(!cache.has(k)){let [width,d]=IDType[heavy][ch]||[350,''];cache.set(k,[width*.001,d?new Path(d):null])}return cache.get(k)})
 let advance=([w])=>size*((vert?1:w)+tracking),start=-(letters.reduce((a,b)=>a+advance(b),0)-tracking*size)/2
 if(observe&&reveal>.05){
  let w=vert?size*.5:-start,h=vert?-start:size*.5
  check('text '+s,[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h])
 }
 letters.forEach(([w,p],i)=>{
 let f=ease((reveal-i*min(.07,.45/letters.length))/.149)
 if(p&&f>0)alpha(f,()=>place(x+(vert?-w*size/2:start),y+(vert?start+size*.5:0)+size*(.38+.24*(1-f)),0,size/1000,-size/1000,()=>paint(p,outline?null:col,outline?col:null,outline)))
 start+=advance([w])
 })
}
const words=(s,x,y,size,col=paper,b=0,tr=.065)=>type(s,x,y,size,col,b,tr,age)
function vertical(s,x,y,size,col=paper,b=0){type(s,x,y,size,col,b,.1,age,true)}
function flare(x,y,s=1,col=paper){
 pose(x,y,s,()=>{light(0,0,96,col+'66');path('M-130 0 Q-3 -2 0 -49 Q3 -2 130 0 Q3 2 0 49 Q-3 2 -130 0',col)})
}
function gleam(x,w=110,a=.25){
 alpha(a,()=>pose(x,360,1,()=>{box(-w,-750,w*2,1500,linear(-w,0,w,0,'#ffffff00',white,'#ffffff00'));box(-w*1.3,-750,3,1500,white)},.39))
}
function rays(x,y,n,r,col,a=0){
 for(let i=0;i<n;i++){let b=tau*i/n+a,l=r*(.7+rnd(i)*.3);stroke(col,i%6?1:3,x+l*cos(b),y+l*sin(b),x+r*2.9*cos(b),y+r*2.9*sin(b))}
}

function flag(x,y,s,dir=1){
 place(x,y,0,s*dir,s,()=>{
  path('M-3 -53L-3 0',null,ink,5)
  path('M-2 -51L51 -51L33 -34L51 -16H-2Z',red,ink,3)
  stroke(paper,3,5,-43,29,-43)
 })
}

function circlework(x,y,r,col,ang=0){
 dot(x,y,r,null,col,2);dot(x,y,r*.94,null,col,1)
 for(let j=0;j<60;j++){let a=tau*j/60+ang,b=r-(j%5?9:26);stroke(col,j%5?1:3,x+r*cos(a),y+r*sin(a),x+b*cos(a),y+b*sin(a))}
}
function plate(s,x,y,size,col=ink,fill=paper,angle=0){
 let w=([...s].reduce((v,ch)=>v+IDType[0][ch][0]/1000+.065,0)+.79)*size
 pose(x,y,1,()=>{box(-w/2+6,-size*.78+6,w,size*1.56,'#1a0e253f');box(-w/2,-size*.78,w,size*1.56,fill);words(s,0,0,size,col)},angle)
}

function frame(x,y,w,h,col,sw=2){stroke(col,sw,x,y,x+w,y,x+w,y+h,x,y+h,x,y)}

function wedge(x,w,fn,k=152){let p=new Path();p.moveTo(x+k/2,0);p.lineTo(x+w+k/2,0);p.lineTo(x+w-k/2,720);p.lineTo(x-k/2,720);p.closePath();mask(p,fn)}
const shots=[]
function shot(time,name,draw){shots.push({time,name,draw})}

// Camera and motion. The places are made from independently moving planes.
const paper2='#ffe3cc',petalPink='#ffbdce',wine='#721c41',dusk='#383062',ruby='#b63760',pale='#fff5df',aqua='#81c7c2'
const out=v=>1-pow(1-clamp(v),3)
const mod=(x,n)=>((x%n)+n)%n
function enterAt(time,d=.5){return out((t-time)/d)}
function press(time,d=.4){return sin(PI*clamp((t-time)/d))}
function camera(x,y,s,fn,a=0){pose(640,360,s,()=>{c.translate(-x,-y);fn()},a)}
function stamp(name,x=0,y=0,w=1280,h=720,a=1){
 if(a>=1)c.drawImage(art[name],x,y,w,h)
 else alpha(a,()=>c.drawImage(art[name],x,y,w,h))
}
function poly(f,...vs){
 let p=new Path();p.moveTo(vs[0],vs[1]);for(let i=2;i<vs.length;i+=2)p.lineTo(vs[i],vs[i+1]);p.closePath()
 paint(p,f)
}
function cubic(a,b,d,e,v){
 const m=1-v
 return [0,1].map(i=>m*m*m*a[i]+3*v*m*m*b[i]+3*v*v*m*d[i]+v*v*v*e[i])
}
function curve(a,b,d,e,col,w=3,f=1){
 let p=new Path();p.moveTo(...a)
 if(f>=1)p.bezierCurveTo(...b,...d,...e)
 else if(f>0){let lerp=(l,r)=>l.map((z,i)=>mix(z,r[i],f))
 let ab=lerp(a,b),bc=lerp(b,d),cd=lerp(d,e),abc=lerp(ab,bc)
 p.bezierCurveTo(...ab,...abc,...lerp(abc,lerp(bc,cd)))}
 paint(p,null,col,w)
}
const petalPath=new Path('M0 15 C-4 10 -17 -7 -3 -16 L0 -11 L3 -17 Q18 -6 0 15Z')
function petal(x,y,s,a=0,color=paper,squash=1){
 place(x,y,a,s*squash,s,()=>{paint(petalPath,color);if(s>.59)path('M0 15 Q-9 -2 -3 -16Q-13 -2 0 15','#a42d5d35')})
}
function flower(x,y,s,a,col=paper){
 pose(x,y,s,()=>{
  for(let i=0;i<5;i++){
   c.rotate(tau/5);petal(0,-15,1,0,col,1.34)
   stroke('#bb5579',1.2,0,-1,0,-13);dot(0,-11,1.9,gold)
  }
  dot(0,0,5,'#dc6885');dot(0,0,2,paper)
 },a)
}
function fall(clock,count=38,wind=1,near=1){
 for(let i=0;i<count;i++){
 let k=1+i*21,depth=.28+1.3*rnd(k),p=clock*depth
 let x=mod(1600*rnd(k+3)+p*94*wind+44*sin(p*1.6+i),1500)-110
 let y=mod(910*rnd(k+5)+p*98-33*cos(p*1.63+i),871)-71
 petal(x,y,(.16+depth**2*.22)*near,p*2.2+i,i%3?paper:petalPink,.25+.75*abs(sin(p*2.5+i)))
 }
}
function shadeBottom(y=415,opacity=.9){
 alpha(opacity,()=>box(0,y,1280,720-y,linear(0,y,0,717,'#17142600','#191225bb',ink)))
}
function caption(s,when,size=58,y=607,x=640){
 shadeBottom(y-159,.91)
 type(s,x,y+2,size,ink,0,.107,t-when,false,42)
 type(s,x,y,size,paper,0,.107,t-when)
}
function verticalInk(s,x,y,size,when=0,color=paper,b=0){
 type(s,x,y+2,size,ink,b,.10,t-when,true,54)
 type(s,x,y,size,color,b,.10,t-when,true)
}
function skyline(clock){
 stamp('city',-200-108*sin(.032*clock),0,1920,720)
 let x=-mod(clock*235,1600)
 stamp('houses',x,0,1600,720)
 if(x< -319)stamp('houses',x+1599,0,1600,720)
 for(let j=0;j<3;j++)stroke(ink,2.7,-3,108+j*23,1283,165+j*23)
 let base=1460-mod(clock*899,1720)
 box(base,0,39,720,ink);box(base+30,0,5,720,plum);box(base-46,97,121,15,ink)
 for(let i=0;i<3;i++)box(base-20+i*28,84,9,13,dusk)
}
// Keep the tree rooted in the ground as its scale changes. The source
// includes sky above both boughs and a strip of fallen petals at the base.
function cherry(x,y,scale){
 stamp('cherry',x-816*scale,y-1032*scale,1664*scale,1104*scale)
}
function courtyard(clock,zoom=1,pan=0,withTree=true){
 let dx=pan+24*sin(clock*.53)
 if(art.campus&&withTree)stamp('campus',-130+dx*.35,0,1540,720)
 else{
  stamp('springSky',-106+dx*.1,-22,1460,797)
  stamp('school',-158+dx*.35,18,1550,749)
 }
 if(withTree){
  // Carry the five o'clock tower into the wider view. The pale atmospheric
  // wash separates the school from the foreground blossom silhouettes.
  if(!art.campus)schoolClock(-158+dx*.35+1175*1550/1600,18+186*749/900)
  box(0,0,1280,632,linear(0,72,0,632,'#ffeecb16','#ffc5ae36','#ffc5ae00'))
  const scale=.6*zoom,x=640+dx,y=662
  if(zoom<=1.04)check('whole cherry',[x-816*scale,y-1032*scale],[x+848*scale,y+72*scale])
  oval(x,y-4,260*scale,17*scale,'#34172f72')
  cherry(x,y,scale)
 }
}
function oldRoom(lightOn=true){
 if(lightOn)courtyard(t,1.62,38);else skyline(t*.22)
 box(0,0,1280,720,lightOn?'#e4626b22':'#29204e45')
 for(let j=-1;j<6;j++){
 let x=91+j*281;box(x,-90,24,860,ink);box(x+3,-90,3,860,'#ae6266')
 box(x+236,363,35,8,plum)
 }
 for(let y of [82,137,491,593]){box(0,y,1280,y===137?11:22,ink);box(0,y,1280,3,gold)}
 box(0,610,1280,110,ink)
 for(let i=0;i<21;i++)stroke('#9e5a5938',2,i*74,615,i*98-184,720)
}
function filterLight(a=.5){
 alpha(a,()=>{poly('#ffebc136',286,0,624,0,205,720,-130,720);poly('#ffe9ab24',696,0,763,0,344,720,278,720);light(244,82,300,'#fff7bd7f')})
}
function ticket(x,y,s,a,title,sub,fill=paper,width=545){
 pose(x,y,s,()=>{
 let w=width/2
 box(-w+8,-104,width,228,'#180c2d47')
 box(-w,-113,width,226,fill)
 frame(-w+14,-99,width-28,198,ink,2);stroke(ink,1.5,-w+24,46,w-24,46)
 for(let j of [-1,1]){dot(w*j,0,10,ink);for(let k=0;k<11;k++)dot(j*(w-7),-102+k*20,2.5,ink)}
 type(title,0,-21,52,ink,1,.058)
 type(sub,0,73,22,wine,0,.19)
 },a)
}
function edgeTabs(x,y,progress){
 dyes.forEach((col,i)=>box(x,y+17*i,15*ease(4*progress-i),12,col))
}
// The four proof marks also identify each ticket when the cast is hidden.
function proofMark(i,x,y,scale,color){
 pose(x,y,scale,()=>{
  if(i===0)note(-4,9,.42,color,.08)
  if(i===1)for(const x of [-5,5])stroke(color,3,x,-11,x,11)
  if(i===2)path('M-11 12L-7 3L7 -11L12 -6L-2 8ZM-7 8L-4 6L-6 4Z',color)
  if(i===3)path('M-11 -12H0L12 0V12H-11ZM0 -11V0H11',null,color,2.9)
 })
}
function returnStubs(x,y,scale,progress){
 pose(x,y,scale,()=>dyes.forEach((col,i)=>{
  const k=ease((progress-[0,.08,.16,.34][i])/.66),dx=(i-1.5)*168
  pose(dx*k,8*(i%2)-42*(1-k),1,()=>{
   box(-72,-32,152,76,'#130e2163')
   box(-76,-38,152,76,paper)
   box(-76,-38,30,76,col)
   proofMark(i,-61,0,.77,ink)
   for(let j=0;j<5;j++)box(-41,-30+j*14,3.5,7,ink)
   frame(-32,-30,100,60,'#89465c80',1.4)
   stroke(plum,2,-20,14,56,14)
   stroke(wine,2,-20,-13,4,-13)
   stroke(wine,2,36,-13,56,-13)
   dot(20,-13,3,col)
  },(i-1.5)*.066*k)
 }))
}
function titleNegative(x,y){
 pose(x,y,1,()=>{
  box(-93,-46,186,92,ink)
  for(const y of [-39,30])for(let i=0;i<7;i++)box(-84+i*25,y,17,9,paper)
  dyes.forEach((col,i)=>{
   box(-84+43*i,-22,39,44,col)
   proofMark(i,-64.5+43*i,0,.91,ink)
  })
  const xg=-132+264*at(3.32,1.21)
  crop(-93,-46,186,92,()=>pose(xg,0,1,()=>{
   box(-21,-85,42,170,linear(-21,0,21,0,'#ffffff00','#fff9de9e','#ffffff00'))
   box(22,-85,3,170,'#fff8dc69')
  },.4))
 },-.075)
}
// A railway dial. The small ruby index orbits the chapter ring so it can
// cross twelve without obscuring the numerals or the minute hand.
function dial(hours,night=false,school=false,orbit=hours*60,glint=true){
 const brass=linear(-104,-100,100,111,'#b16447','#ffe5ac','#bd7246','#fff1b4','#a55244')
 const faceInk=night?'#ffebbf':'#352031'
 const trim=night?'#f3ba7b':'#994c47'
 const accent=night?'#ff9baf':'#bd2850'
 const bevel=night?'#48223e':'#692944'
 dot(2,6,136,'#160f2285')
 dot(0,0,136,brass,ink,3.5)
 dot(0,0,129,linear(-50,-130,40,120,'#512e47',ink,bevel,ink))
 dot(0,0,123,null,brass,1.2)
 dot(0,0,116,brass)
 const wash=c.createRadialGradient(-33,-38,8,0,0,114)
 const colors=night?['#4d466c','#2a2447','#171732']:['#fffaf0','#ffedcc','#e6aa79']
 colors.forEach((col,i)=>wash.addColorStop([0,.79,1][i],col))
 dot(0,0,112,wash,ink,1.4)
 for(let i=0;i<60;i++){
  const a=tau*i/60,dx=sin(a),dy=-cos(a)
  if(i%5===0){
   if(i%15===0){
    pose(0,0,1,()=>path('M0 -109 L4 -102 L0 -95 L-4 -102Z',accent),a)
   }else stroke(faceInk,3.2,dx*98,dy*98,dx*106,dy*106)
  }else if(!school)stroke(trim,1.18,dx*103,dy*103,dx*106,dy*106)
 }
 if(!school)dot(0,0,94,null,trim,.72)
 // Numerals have their own band. The hand tips stay inside it.
 for(let i=1;i<=12;i++){
  if(school&&i%3)continue
  const a=tau*i/12,r=school?78:79,size=school?28:i%3?20:25
  const x=r*sin(a),y=-r*cos(a)
  type(String(i),x,y,size,faceInk,school?1:0,-.025)
  if(!school)type(String(i),x,y,size,faceInk,0,-.025,10,false,21)
 }
 if(!school){
  dot(0,0,60,null,night?'#ecac834c':'#a554483f',.8)
  // Two engraved sprays frame the blossom at six.
  for(const dir of [-1,1])place(0,0,0,dir,1,()=>{
   path('M10 44 Q40 38 49 6',null,trim,1)
   for(let i=0;i<5;i++){
    const a=.34+.21*i
    pose(47*sin(a),45*cos(a),1,()=>{
     path('M0 0Q1 -6 10 -5Q7 0 0 0M0 0Q4 6 10 4Q7 0 0 0',trim)
    },-a)
   }
  })
  flower(0,44,.30,.09,night?'#f8b1c6':'#cb5476')
 }
 const hourAngle=hours*tau/12,minuteAngle=hours*tau
 function hands(shadow){
  pose(0,0,1,()=>{
   path('M-3 3L-4 -24L-8 -34L0 -51L8 -34L4 -24L3 3Z',shadow?'#150d2a55':faceInk)
   if(!shadow)path('M0 -44L3 -34L0 -27L-3 -34Z',night?bevel:gold)
  },hourAngle)
  pose(0,0,1,()=>{
   path('M-2 4L-3 -40L-5 -46L0 -61L5 -46L3 -40L2 4Z',shadow?'#150d2a55':accent)
  },minuteAngle)
 }
 pose(1.7,2.4,1,()=>hands(true))
 hands(false)
 dot(0,0,8,brass,ink,1.4);dot(0,0,4,bevel);dot(-1,-1,1.5,paper)
 if(!school){
  // One sweep during a time lapse, even when the hands skip several minutes.
  const a=orbit*tau
  pose(0,0,1,()=>{
   path('M0 -130L5 -122L0 -114L-5 -122Z',rose,paper,1.2)
   light(0,-122,18,'#ff537f8c')
  },a)
 }
 // A soft streak moves across the glass, with a hard glint only on the rim.
 disc(0,0,111,()=>{
  const x=glint?-99+173*u:-12
  pose(x,0,1,()=>{
   box(-35,-200,70,400,linear(-35,0,35,0,'#ffffff00','#fff5da1c','#ffffff05'))
   box(41,-190,4,380,'#ffe5bc23')
  },.59)
 })
 if(glint){
  const a=-1.13+.75*u
  flare(133*sin(a),-133*cos(a),.23+.13*sin(u*PI),paper)
 }
}
function platformClock(x,y,s,hours,night=false,orbit){
 if(night)light(x,y,s*186,'#ef9d7a83')
 pose(x,y,s,()=>{
  if(night){
   for(const side of [-1,1])place(0,0,0,side,1,()=>{
    box(41,-244,9,154,ink);box(43,-244,1.5,155,gold)
    path('M46 -156Q101 -151 114 -89Q117 -67 138 -72Q155 -77 147 -93Q142 -102 133 -95Q127 -87 136 -83',null,ink,8)
    path('M46 -156Q101 -151 114 -89Q117 -67 138 -72Q155 -77 147 -93Q142 -102 133 -95Q127 -87 136 -83',null,gold,1.5)
    path('M109 -108Q104 -129 116 -140Q121 -118 109 -108',gold,null)
    box(39,-136,13,15,ink);box(40,-135,11,4,gold)
    box(36,-155,19,5,ink);box(37,-155,17,2,gold)
   })
  }
  dial(hours,night,false,orbit)
 })
}
// A sunlit clock tower with its own circular dial and a recessed wooden panel.
function schoolClock(x,y,close=false){
 pose(x,y,1,()=>{
  box(-99,-49,198,104,linear(0,-49,0,55,'#6a3345','#d48367','#77344b'))
  for(let j of [-1,1])place(0,0,0,j,1,()=>{
   box(54,-48,36,91,ink);box(57,-44,30,82,linear(50,-44,84,35,'#36253f','#b2635e'))
   for(let i=0;i<9;i++){
    box(57,-41+i*9,30,4,'#442337')
    box(57,-41+i*9,30,1.23,'#ffba87')
   }
   box(94,-49,6,100,'#612b40');box(94,-48,1.5,99,gold)
   box(47,-48,2,91,'#923947')
  })
  box(-119,-60,238,13,ink);box(-119,-61,238,2,'#ffd3a3')
  box(-116,-57,232,1.5,'#99495b')
  box(-105,-49,210,4,'#ffa97a')
  box(-110,43,220,11,ink);box(-110,43,220,2.8,'#ffca85')
  box(-101,54,202,7,'#622c42');box(-101,54,202,1.6,'#d47d6e')
  // The long hand reaches twelve on the cut to the classroom.
  pose(0,-1,.29,()=>dial(5-(close?(1-ease(u))*.06667:0),false,true,0,close))
 },0)
}
function musicLines(y,start,count=5,rise=0,color='#ffd0af86'){
 for(let l=0;l<count;l++)curve([-24,y+l*17],[384,y+rise+l*17],[826,y-rise+l*17],[1320,y+l*17],color,2,clamp((t-start-l*.03)/.5))
}
function note(x,y,s,col=ink,angle=-.25){
 pose(x,y,s,()=>{oval(0,0,14,9,col);stroke(col,4,12,-1,12,-57);path('M11 -58 Q41 -36 30 -19 Q28 -32 11 -40Z',col)},angle)
}
function sprockets(y,clock,col=paper){
 for(let i=-1;i<31;i++)box(47*i-mod(clock*186,47),y,28,11,col)
}
function rail(y=22){
 box(0,0,1280,y+9,ink);box(0,y,1280,6,gold)
 for(let j=0;j<8;j++){
 let x=61+j*164
 pose(x,y,1,()=>{
 stroke(ink,12,0,0,0,62);stroke(paper,4,0,0,0,62)
 const d='M-5 56 Q0 51 6 56 L32 100 Q36 112 23 112 H-24 Q-36 112 -32 100Z'
 path(d,null,ink,15);path(d,null,paper,7);box(-9,-2,18,11,gold)
 },.117*sin(t*4+j*.17))
 }
}
function beading(x,y,r,n,clock,color=paper){
 for(let j=0;j<n;j++){
 let a=tau*j/n+clock
 if(j%4)dot(x+r*cos(a),y+r*sin(a),2.1,color)
 else pose(x+r*cos(a),y+r*sin(a),1,()=>path('M0 -10L4 0 0 10 -4 0Z',color),a)
 }
}
function stage(clock,day=false){
 if(day)courtyard(clock,1.26,124*sin(clock*.4))
 else{stamp('crossing',-83+34*sin(clock*.27),-26,1450,809);box(0,0,1280,720,'#141329ad')}
}
function album(x,y,s,angle,fn){
 pose(x,y,s,()=>{box(-306,-196,636,443,'#0f0c2466');box(-316,-208,632,432,paper);crop(-300,-192,600,362,fn);frame(-300,-192,600,362,ink,1.5)},angle)
}


// 01. A trip proposed at one in the morning.
function playerPiano(clock,y,w,lit=[0],length=17){
 const step=w/length,x0=(1280-w)*.5
 box(x0-15,y-13,w+30,262,black)
 for(let i=0;i<length;i++){
 let x=x0+i*step,a=lit.indexOf(i),d=a===-1?0:11
 box(x+1,y+d,step-2,213-d,a===-1?paper:dyes[({3:0,7:1,10:2,13:3})[i]??a%4])
 box(x+1,y+199,step-2,17,a===-1?'#cd968a':plum)
 box(x+1,y+196,step-2,4,white)
 }
 for(let i=0;i<length-1;i++)if(![2,6].includes(i%7)){
 let x=x0+(i+.73)*step
 box(x,y,.54*step,138,black);box(x+3,y+4,.46*step,113,'#383047');box(x+6,y+6,2,101,'#655578')
 }
}
function manuscript(y,col=plum){
 for(let j=0;j<5;j++)stroke(col,1.6,-557,y+19*j,1395,y+19*j)
}
function desk(){
 bg('#352638')
 for(let j=0;j<60;j++){let y=rnd(j)*717;stroke('#eb987b18',.5+rnd(j+7)*2,0,y,1360,y-22)}
 light(582,242,512,'#ffbc8244')
}
shot(0,'A bar of silence',()=>{
 desk()
 pose(630,293,1.28-u*.28,()=>{
 box(-457,-238,931,536,paper);frame(-438,-219,895,498,plum,2)
 crop(-419,-203,857,450,()=>{
  for(let j=0;j<3;j++)manuscript(j*133-159)
  for(let j=0;j<7;j++)note(-320+j*72,-95-12*(j%4),.94)
  box(174+4*u,-180,4,111,red);stroke(ink,4,288,-118,320,-118)
  type('K',-364,-97,48,plum)
 })
 },-.083)
 playerPiano(t,550+41*u,1293,[5+floor(2*u)])
 platformClock(1103,156,.78,1-(122-t)/3600)
 petal(873-85*u,135+239*u,1.34,4*u,pink)
})
function mapBackdrop(v){
 bg(paper2)
 for(let j=-4;j<29;j++){
  let y=j*42
  stroke('#e4af9f',1.7,0,y,369,y,704,y-134,1320,y-134)
  stroke('#eed0bb',4,y,0,y+117,200,y+107,720)
 }
 curve([-62,625],[388,155],[767,809],[1320,174],'#84b9cc',73)
 curve([-62,625],[388,155],[767,809],[1320,174],paper,3)
 const route=[[12,444],[281,101],[818,602],[1288,158]]
 curve(...route,ink,14)
 dash(10,()=>curve(...route,paper,5))
 curve(...route,red,6,v)
 for(let f of [.08,.35,.66,.93]){
  let loc=cubic(...route,f);pose(...loc,1,()=>box(-13,-13,26,26,v>f?red:ink),PI/4)
 }
 let point=cubic(...route,v);flag(...point,1.05,v<.91?1:-1)
}
shot(.87,'A ticket for four',()=>{
 mapBackdrop(enter(0,1.23));let a=enterAt(.89,.58)
 const ty=365+(1-a)*112,angle=-.13+.16*(1-a)
 ticket(640,ty,1.29,angle,'ミステリーツアー','春　・　４名　・　往復')
 pose(640,ty,1.29,()=>edgeTabs(233,-75,a),angle)
})
shot(2.05,'Departure stamp',()=>{
 mapBackdrop(1)
 for(let j=0;j<4;j++){
 let v=enter(j*.153,.25)
 pose(187+299*j,358,2-v,()=>alpha(v,()=>{
 dot(0,0,131,ink);circlework(0,0,123,dyes[j],j*.4)
 disc(0,0,103,()=>{box(-120,-120,240,240,dyes[j]);face(cast[j],0,1,.78)})
 }),.17*(1-v))
 }
 fall(t,12)
})
function hero(){
 courtyard(t,1.6,66)
 stamp('canopy',-69+u*13,-135,1481,473)
 poly(paper,-1,-1,766,-1,558,721,-1,721)
 poly(red,699,0,765,0,557,720,492,720)
 pose(344,321,.93+.029*enterAt(3.16,.83),()=>{
 type('ID',-86,-139,215,ink,0,-.048);titleNegative(141,-131)
 type('SMILE',-19,36,183,ink,0,-.067)
 box(-283,147,550,49,ink);type('アイディスマイル',-8,170,30,paper,1,.44)
 type('とあ   ×   25時、ナイトコードで。',-22,242,22,ink,0,.092)
 },-.086)
 face('courtyard',854,301+5*cos(t*1.84),1.06+.092*u,1,-.04)
 fall(t,28);gleam(1440*u-183,87,.23)
}
shot(3.16,'IDSMILE',hero)
shot(5.42,'An idea',()=>{
 oldRoom();filterLight()
 face('laugh',640,290,2.67-.31*u)
 fall(t,27,2,1.62)
})
shot(6.35,'The crossing',()=>{
 let v=enter(.25,1.89)
 mapBackdrop(v)
 pose(640,360,1,()=>{
 box(-822,-398,1644,796,'#fff3dfb8')
 for(let j of [-1,1]){
 let points=[[-914,j*309],[-236,j*80],[236,-j*80],[914,-j*309]]
 curve(...points,j<0?red:ink,7)
 let [xx,yy]=cubic(...points,j<0?.24+.167*v:.76-.167*v)
 pose(xx,yy,1,()=>path('M-19 -18 L12 0 -19 18 0 18 31 0 0 -18Z',j<0?red:ink,paper,2),j<0?.329:2.814)
 }
 box(-157,-106,314,214,ink);frame(-148,-97,296,196,gold,2)
 for(let j of [-1,1])dash(12,()=>stroke(red,3,-152,125*j,152,125*j),71)
 type('交わる',0,-38,64,paper,0,.07,age)
 type('と',0,58,70,pink,0,0,age-.46)
 for(let j of [-1,1]){
  let x=j*(436-42*v)
  type('線',x,j*117,212,paper,1,0,age-(j+1)*.42,false,63)
  type('線',x,j*117,212,j===-1?ink:red,1,0,age-(j+1)*.42)
 }
 },-.14)
})
function charm(x,y,k,a,n){
 pose(x,y,k,()=>{
 const d='M-78 43L-37 -24H37L78 43V183H-78Z'
 path(d,n===1?ink:red,plum,3)
 frame(-67,42,134,128,gold,1)
 dot(0,0,10,ink,gold,3)
 type(['アレ','コレ','ソレ'][n],0,108,53,paper,1,0)
 flower(0,37,.47,-a,gold)
 },a)
}
shot(9.15,'Souvenirs',()=>{
 oldRoom()
 poly(paper,520,0,1280,0,1280,720,494,720)
 for(let i=0;i<4;i++)stroke(dyes[i],2,550+i*16,0,524+i*16,720)
 let hand=rig('palm','eyes',270,239,1.09,1,-.036*enter(.8,2.1))
 let root=hand.point('finger')
 words('着飾る',896,121,95,ink,0,.16);type('大好きな',898,233,48,wine,0,.24,q-.38)
 let tags=[]
 for(let i=0;i<3;i++){
 let v=q-1.06-.645*i,k=out(v/.49)
 if(!k)continue
 let bounce=sin(v*6.1)*Math.exp(-v*.76)
 let x=mix(root[0],674+i*203,k)+21*bounce,y=mix(root[1],359+i*33,k)-33*bounce
 curve(root,[root[0]+126*k,root[1]-77*k],[x-51*k,y-101*k],[x,y],ink,2.6)
 tags.push([x,y,k,.22*bounce+(i-1)*.06,i])
 }
 hand.draw()
 for(let tag of tags)charm(...tag)
 if(tags.length)flare(...root,.4+.2*hit)
})
shot(13.40,'One in the morning',()=>{
 stage(q);box(0,0,1280,720,'#120e23a5')
 for(let i=0;i<21;i++){
  let x=20+1220*rnd(i),y=mod(785*rnd(i+7)-q*36,815)-47
  light(x,y,7+31*rnd(i+21),i%2?'#ffa77e37':'#f4839c5e')
 }
 platformClock(837,362,1.71+.29*ease(u),1-(59*(1-ease(u)))/3600,true)
 verticalInk('そう',429,287,52,13.4);verticalInk('いつだって',339,381,55,13.68)
 fall(t,11,-1)
})
function filmstrip(y,direction){
 box(0,y,1280,103,ink)
 // The upper perforation arrives at x=552, the top of the central wedge.
 // Keep the ink and both rows of holes locked to the same transport.
 const moving=141*q+166*max(0,q-.71)**2
 const end=141*1.33+166*(1.33-.71)**2
 const offset=direction*(end-moving)+(direction===1?552:336)-14
 for(let i=-2;i<33;i++){
  const left=mod(offset,41)+i*41
  for(const r of [9,83])box(left,y+r,28,11,paper)
 }
 for(let i=-5;i<9;i++){
 let x=i*205+offset
 box(x,y+28,193,46,dyes[mod(i,4)])
 type('AMIA',x+96,y+51,35,ink,1,.29)
 }
}
shot(15.16,'The name I chose',()=>{
 bg(red);let pull=enter(.07,.86)
 filmstrip(0,1);filmstrip(617,-1)
 for(let j=0;j<7;j++){
 let x=114+j*188,y=336+28*sin(t*5+j*.85)
 path('M'+(x-50)+' '+y+'l44 -123 57 94 -51 128Z',null,'#fee5e16b',2)
 }
 circlework(639,356,250,gold,t*.29)
 let scale=1.11+.14*pull
 face(q<.73?'stop':'laugh',640,281,scale)
 for(let j of [-1,1]){
 let x=640+j*(426-32*pull)
 type(['I','D'][j>0?1:0],x,311,391,paper,0,0,age)
 }
 plate('譲れない',640,539,59,ink,paper,-.05)
})
shot(16.49,'Identity',()=>{
 bg(ink);let r=enterAt(16.49,.48)
 for(let j of [-1,1]){
 let x=640+j*(450-61*r)
 wedge(x-166,332,()=>{stamp('crossing',-20,-12,1320,761);box(0,0,1280,720,'#74234d84');face(j<0?'hush':'quiet',x,267,1.17,-1);gleam(x-158+u*397,55,.41)},216)
 }
 wedge(444,391,()=>{bg(red);beading(640,277,174,80,q*.71);face('palm',641,257,1.18)},216)
 pose(640,549,1,()=>{
 box(-821,-88,1642,176,paper)
 type('アイデンティティ',0,-3,113,red,1,.071,q)
 },-.059)
 for(let i=0;i<7;i++)petal(120+i*173,645+15*cos(i+q*5),.6,q*2+i,pink)
})
shot(18.21,'Two orbits',()=>{
 let d=345-208*enter(.21,2.13)
 mapBackdrop(u);box(0,0,1280,720,'#fff4dedd')
 for(let j of [-1,1]){
 let x=640+d*j
 dot(x,360,247,j===1?'#bc3668d2':'#453975e3');circlework(x,360,260,ink,j*q*.67)
 beading(x,360,230,48,j*q*.61)
 }
 for(let j of [-1,1])type('円',640+j*(d+69),356,171,paper,0,0,age-.43)
 plate('重なる',640,94,47,paper,ink)
 dot(640,360,44,ink,gold,2);words('と',640,360,49,paper)
})
function meet(){
 const a=at(21.07,1.5),b=enterAt(22.77,.82),eyeY=282-26*b
 courtyard(t,1.68,-79);stamp('canopy',-111-73*b,-193,1598,540)
 const sweep=ease((t-21.07)/1.42)
 const glintFade=1-ease((t-22.27)/.48)
 for(let i=0;i<2;i++){
  const x=-180+1450*clamp(sweep-i*.13)
  alpha(.27*glintFade,()=>pose(x,319,1,()=>{
   poly('#fff0d03a',-31,-520,31,-520,31,520,-31,520)
   box(-2,-520,4,1040,'#fff3d46b')
  },-.21))
 }
 for(let j of [-1,1]){
 let d=328-64*a-7*b
 let x=640+d*j
 let orbit=222-21*b
 dot(x,eyeY+52,orbit,ink,gold,4)
 disc(x,eyeY+52,orbit-8,()=>{stamp(j<0?'forest':'springSky',x-620,-48,1360,786);box(x-264,0,530,720,j<0?'#95415c73':'#5433776b')})
 beading(x,eyeY+52,orbit+14,60,j*t*.42)
 }
 const x1=640-(310-52*a+26*b),x2=1280-x1
 const left=face('E',x1,eyeY,1.42+.22*b),right=face('courtyard',x2,eyeY,1.17+.16*b)
 check('pair',left.point('eyes'),right.point('eyes'))
 fall(t,39,1.6)
}
shot(21.07,'Across the courtyard',()=>{meet();caption('深まる多分もっと',21.07)})
shot(22.77,'Face to face',()=>{
 meet()
 let burst=enterAt(22.77,.53)
 pose(640,548,1,()=>{
  box(-820,-100,1630,200,ink);stroke(gold,2,-780,-91,780,-91);stroke(gold,2,-780,91,780,91)
  for(let j of [-1,1]){
   let x=j*(393-84*burst)
   type('FACE',x,0,147,paper,0,.038,q-.01)
   flower(j*555,0,.91,q*j,gold)
  }
  dot(0,0,80,red,gold,3);type('TO',0,0,77,paper,0,0,q-.23)
 },-.043)
 gleam(u*1860-245,80,.23)
 fall(t*1.61,11,-1,1.79)
})
shot(25.23,'The one who notices',()=>{
 oldRoom(false)
 box(0,0,1280,720,'#200f33a1')
 face('turn',805,312,1.54+.27*enter(0,1.92))
 verticalInk('ねぇいつだっけ',268,362,57,25.23)
 gleam(1256-751*u,110,.3)
})

// 02. The mystery tour. Passing feet, a tunnel, the shrine and the music room.
function umbrella(x,y,s,a,fill,highlight=false){
 pose(x,y,s,()=>{
 dot(10,17,67,'#0e0a204f')
 for(let i=0;i<8;i++){
  c.rotate(PI/4)
  path('M0 0L-27 -65Q0 -58 27 -65Z',i%2?fill:highlight?'#ffd2e2':'#5c5079',ink,1.6)
  stroke('#fff3df77',1,0,0,-26,-64)
 }
 dot(0,0,5,ink,gold,1.5)
 if(highlight)flower(0,0,.45,a,paper)
 },a)
}
function crosswalk(){
 bg(darkStone)
 pose(640,360,1,()=>{
 for(let i=-5;i<=5;i++){
 box(i*169-52,-580,98,1160,'#645675')
 for(let j=0;j<4;j++)box(i*169-52+28*j,-580,1,1160,'#746880')
 }
 },-.39)
 for(let i=0;i<22;i++){
 let x=mod(1280*rnd(i)+t*8,1330),y=720*rnd(i+170)
 oval(x,y,32+20*sin(i+t*4),7,null,'#d0b1bf44',1.7)
 }
}
const darkStone='#292439'
function crowd(){
 const a=t-27.18
 crosswalk()
 for(let j=0;j<9;j++){
 let x=18+j*157-10*sin(j+a)
 if(j===4)continue
 for(let n=0;n<6;n++){
 let y=mod(209*n+215*a+j*81,1254)-232
 umbrella(x+17*sin(t*3+j+n),y,.96+.14*rnd(n+j),a*.37+.1*j,denim2)
 }
 }
 let y=603-396*ease(a/3.21)
 light(640,y,228,'#fc527d80')
 umbrella(640,y,1.36,1.7*a,M,true)
}
const denim2='#342c52'
shot(27.18,'Against the crowd',()=>{crowd();plate('飛び越えられない',640,158,69,ink,paper,-.055)})
shot(28.65,'Minority',()=>{
 crowd()
 const gap=90+23*enter(0,.77)
 for(let j of [-1,1])pose(640+j*gap,399+j*45,1,()=>{
  box(j<0?-520:0,-116,520,232,red)
  type(j<0?'マイノ':'リティ',j*255,0,144,paper,1,.067,q)
 },-.079)
})
function tunnel(z,glowOn=1,slots=false){
 bg(black)
 let x=640+35*sin(.81*z),y=349
 light(x,y,470,'#564267')
 for(let i=18;i>=0;i--){
  let id=mod(i,3),h=mod(i-z,19)
  let k=Math.pow(1.42,3.5-h)
  if(k>3.55||k<.026)continue
  pose(x,y,k,()=>{
   const d='M-395 416L-395 -10A395 336 0 0 1 395 -10V416'
   path(d,null,'#382d51',43);path(d,null,'#6c5073',2.5)
   path('M-365 416V-10A365 306 0 0 1 365 -10V416',null,'#73516c',3)
   box(-48,-329,96,15,id%3?paper:gold);light(0,-318,127,'#fdc17855')
   for(let j of [-1,1]){
    box(j*379-6,26,12,65,gold)
    box(j*369-2,81,4,184,plum)
    if(slots){
     box(j*353-12,31,24,18,paper)
     box(j*353-9,34,18,12,'#ffd797')
    }
   }
  })
 }
 poly('#251e39',0,720,x-19,y+19,x+19,y+19,1280,720)
 for(let j of [-1,1]){
 stroke('#ba7497',3,x,y+11,640+j*516,720);stroke(gold,2,x,y+10,640+j*625,474)
 }
 for(let i=0;i<8;i++){
 let v=mod(z*.24+i/8,1),a=v**2,b=(v+.04)**2
 stroke(paper,1+7*a,mix(x,640,a),y+22+a*370,mix(x,640,b),y+22+b*370)
 }
 let r=25+57*glowOn
 light(x,y,r*3,'#ffd0c5aa');dot(x,y,r,'#ffe7ce')
}
shot(30.41,'Old tunnel',()=>{
 tunnel(q*2.9,1-u)
 caption(q<1.57?'進めない':'行き止まりでも',q<1.57?30.41:31.98,67)
})
shot(32.91,'A voice behind Ena',()=>{
 tunnel(7.25+.3*q,.18)
 face('turn',360,316,1.49+.17*enter(0,.6),-1)
 verticalInk('行き止まりでも',946,358,62,32.7)
})
function gate(x,y,s){
 pose(x,y,s,()=>{
 for(let j of [-1,1]){
  poly(wine,170*j,-98,205*j,-98,229*j,416,185*j,416)
  stroke('#ff916a',4,174*j,-95,190*j,416);box(201*j-28,321,57,111,ink)
 }
 box(-255,0,510,26,red);box(-32,-96,64,99,ink);frame(-26,-83,52,71,gold,2)
 path('M-328 -139 Q0 -77 328 -139 L303 -91 Q0 -45 -303 -91Z',red,ink,4)
 path('M-344 -166 Q0 -102 344 -166 L330 -137 Q0 -75 -330 -137Z',ink)
 path('M-196 49 Q0 125 196 49',null,gold,6)
 for(let j=-3;j<=3;j++){
  pose(j*48,86-j*j*2.2,.68,()=>path('M0 0L-22 31 -9 33 -24 52 -9 59 9 31 -4 29 16 3Z',paper),sin(t*4+j*.4)*.22)
 }
 },-.018)
}
shot(34.24,'The shrine',()=>{
 stamp('forest',-89,-95,1458,895)
 gate(640,228,1.06+.38*u)
 filterLight(.43);fall(t,22)
 caption('繋いでたいから',34.24)
})
// In design pixels, a small-angle pendulum has frequency sqrt(g/L).
// Each cord stays taut while its plaque pivots gently at the eyelet and settles.
function ema(x,y,s,railY,phase,amplitude,txt){
 const restY=y-73*s,length=restY-railY
 const elapsed=max(0,t-36.02),gravity=900,dampingRate=.42
 const omega=sqrt(gravity/length),damping=exp(-dampingRate*elapsed)
 const theta=amplitude*damping*cos(omega*elapsed+phase)
 const anchor=[x,railY]
 const hole=[x+length*sin(theta),railY+length*cos(theta)]
 const rest=[x,railY+length]
 const boardAngle=theta*.82
 stroke('#231525',5,anchor[0],anchor[1],hole[0],hole[1])
 stroke('#d1a16e',2,anchor[0],anchor[1],hole[0],hole[1])
 dot(anchor[0],anchor[1],4,'#211421','#d1a16e',2)
 check('plaque suspension',anchor,hole,rest,hole)
 pose(hole[0],hole[1],s,()=>{
  c.translate(0,73)
  path('M-145 -49 L0 -120L145 -49V121H-145Z',paper2,wine,6)
  path('M-130 -39L0 -102 130 -39V103H-130Z',null,wine,2)
  stroke(rose,3,0,-120,0,-73)
  dot(0,-73,9,ink,gold,3)
  dot(0,-73,2.3,rose)
  type(txt,0,21,48,ink,0,.08,age)
  flower(-89,71,.63,.2,rose);flower(97,-39,.52,.8,rose)
 },boardAngle)
}
shot(36.02,'A wish kept quiet',()=>{
 stamp('forest',-175,-108,1571,913);box(0,0,1280,720,'#160f2a85')
 gate(652,212,.89)
 for(let j=0;j<3;j++){
  stroke('#1c1423',23,0,65+103*j,1280,47+103*j)
  stroke('#845467',3,0,60+103*j,1280,42+103*j)
  stroke('#c18b73',1,0,57+103*j,1280,39+103*j)
 }
 for(let j=0;j<8;j++){
  const x=41+j*181,railY=56-18*x/1280
  const y=190+13*sin(j*1.7),phase=j*.74
  ema(x,y,.46,railY,phase,.085,'')
 }
 ema(383,393,1.33,159-18*383/1280,.32,.05,'外せない')
 ema(845,424,1.48,159-18*845/1280,1.82,.05,'秘め事')
 fall(t,29);gleam(1480*u-302,143,.39)
})
shot(38.55,'School bell',()=>{
 const x=-158+(238+24*sin(t*.53))*.35+1175*1550/1600
 const y=18+186*749/900
 camera(x,y,2.58+2.54*u*u,()=>{
  courtyard(t,.96,238,false)
  schoolClock(x,y,true)
 })
 fall(t,14,2,1.51)
})
// Two bars. The melody grows out of four struck keys, then answers on a shared staff.
function chord(){
 let v=t-42.56
 const keys=[3,7,10,13],onsets=[0,.344,.698,1.05]
 oldRoom();box(0,0,1280,720,'#20102aa2')
 let z=at(43.79,.66)
 const active=keys.filter((key,i)=>v>=onsets[i]&&v<1.49+.15*i)
 const approach=at(42.56,.9)
 let ky=488+252*z
 let xx=267-91*z

 let staffY=109+50*z
 musicLines(staffY,42.56,5,77*(1-z),paper+'a8')
 let notes=[]
 for(let i=0;i<4;i++){
  let p=clamp((v-onsets[i])/.81)
  if(p<=0)continue
  const x=-24+(keys[i]+.5)*1328/17
  const dest=[535+i*187,staffY+55-[0,2,1,3][i]*12]
  const route=[[x,491],[x,339],[dest[0]-41,294],dest]
  let color=dyes[i],point=cubic(...route,p)
  alpha((1-z)*.81,()=>curve(...route,color,4,p))
  notes.push([i,p,color,point])
 }
 crop(0,0,632,ky,()=>face('K',xx,229,1.19+.104*approach+.09*z))
 playerPiano(v,ky,1328,active)
 for(let [i,p,color,pos] of notes){
  if(p<.69)flare(-24+(keys[i]+.5)*1328/17,ky+20,1.05*(1-p))
  let pulse=press(43.41+.342*i,.499)
  if(pulse>0)dot(...pos,35+42*pulse,null,paper+'7a',2)
  if(pos[0]>413||pos[1]>430)light(...pos,82+47*pulse,color+'88')
  if(pos[0]>413||pos[1]>430)note(...pos,1.38+pulse*.31,paper,p*.45-.46)
 }
 const tx=868-37*z
 pose(tx,315+26*z,1,()=>{
  box(-307,-61,614,122,ink)
  type('共鳴らせたなら',0,0,72,paper,1,.055,v)
 })
 if(z>0){
  let amp=1.2-.36*z
  for(let i=0;i<4;i++){
   let a=enterAt(43.80+.096*i,.63),x=458+209*i
   alpha(a,()=>{flower(x,620-49*a,1+.26*hit,i*.29+v,dyes[i]);beading(x,571,58*a,16,-v,dyes[i])})
  }
  pose(tx,459,amp,()=>{
   box(-306,-49,612,98,wine)
   type('（ならせたなら）',0,0,49,paper,0,.12,v-1.23)
  })
 }
}
// Each hand strap becomes a bell. The first ripple travels down the car.
// The four echoes expand back the other way as the carriage turns into a classroom.
function answer(){
 let v=t-89.62,expand=at(90.83,1.16)
 skyline(t-70.77)
 box(0,0,1280,720,'#120c2db0')
 for(let j=0;j<5;j++){let x=29+306*j;box(x,0,16,720,ink);box(x,0,2,720,gold)}
 box(0,0,1280,31,ink);box(0,19,1280,5,gold)
 for(let i=0;i<4;i++){
  let age=v-.342*i
  let x=182+i*304,len=184+31*sin(i*1.93)
  let impulse=age<0?0:.39*Math.exp(-1.93*age)*sin(8.3*age)
  let a=.07*sin(t*4+i*.18)+impulse
  let end=[x-len*sin(a),23+len*cos(a)]
  let second=v-1.245-(3-i)*.177
  let col=age<0?'#655675':dyes[i]
  place(x,23,a,1,1,()=>{
   stroke(ink,22,0,1,0,len-44);stroke(paper,9,0,0,0,len-44)
   box(-17,-7,34,14,gold)
   pose(0,len,1,()=>{
    path('M-12 -49Q0 -68 12 -49L56 22Q65 44 44 44H-44Q-65 44 -56 22Z',ink,ink,21)
    path('M-12 -49Q0 -68 12 -49L56 22Q65 44 44 44H-44Q-65 44 -56 22Z',null,col,12)
    note(-4,24,.57,paper,.01)
   })
  })
  for(let phase of [age,second]){
   if(phase<0||phase>.86)continue
   const r=70+128*out(phase/.86)
   alpha(1-phase/.86,()=>{
    light(...end,r,col+'a9')
    dot(...end,r,null,col,4);dot(...end,r-16,null,paper,1.5)
    if(phase<.22)flare(...end,(1-phase/.22)*.92)
   })
  }
 }
 box(0,359,1280,361,ink);box(0,359,1280,5,gold)
 for(let j=0;j<4;j++){
  let h=628+j*13
  let amp=43*sin(7*v+j*.3)*(1-expand)
  curve([0,h],[392,h-amp*3],[888,h+3*amp],[1280,h],dyes[j],3,clamp((v-.16*j)/.92))
 }
 type('共鳴らせたなら',640,450,94,paper,1,.105,v)
 type('（ならせたなら）',640,555,52,pink,0,.24,v-1.11)
}
function shutters(open){
 for(let j of [-1,1]){
 let x=640+j*777*open
 place(x,0,0,j,1,()=>{
  box(0,-20,719,760,ink);box(26,42,628,638,plum);frame(36,53,606,613,gold,2)
  for(let i=0;i<4;i++)for(let k=0;k<2;k++){
   let X=73+k*268,Y=84+i*142
   box(X,Y,240,116,dusk)
   poly('#f7b79930',X,Y+83,X+119,Y,X+163,Y,X+27,Y+116,X,Y+116)
  }
  box(13,0,6,720,gold);box(28,306,9,110,paper)
  for(let i=0;i<16;i++)box(4,13+46*i,7,23,paper2)
 })
 }
}
function springRevelation(){
 let zoom=1.02-.09*ease((t-39.21)/3.35)
 courtyard(t,zoom,-16)
 fall(t,63,1.16)
 shutters(enter(.04,.75))
}
shot(39.21,'The window flies open',()=>{
 springRevelation()
 const drift=clamp((t-39.90)/2.31)
 petal(316+588*drift,156-63*sin(PI*drift)+81*drift,1.08,t*2.6,petalPink)
 caption('惹かれあって存在',39.21,61)
})
shot(40.92,'The tree outside',()=>{
 courtyard(t,.975-.06*u,-48)
 cel('spring',640,664-(282+17*u),282+17*u)
 const drift=clamp((t-39.90)/2.31)
 petal(316+588*drift,156-63*sin(PI*drift)+81*drift,1.08,t*2.6,petalPink)
 box(1045,102,110,471,ink);verticalInk('映すセカイ',1101,334,72,40.92)
 fall(t,64,1.15)
})
shot(42.56,'A chord for Kanade',chord)
shot(43.80,'Flowers answer the chord',chord)
// An almost monochrome print gains colour in a petal-shaped exposure.
shot(45.06,'Four at the school gate',()=>{
 // Let the group image hold as one continuous shot. A compound petal mask
 // here rasterized as repeated strips during the reveal around 46 seconds.
 courtyard(t,.88,-66)
 oval(632,689,374,46,'#61244259')
 cel('friends',626,136,544)
 fall(t,48,1.3)
 caption('ねぇ このままで',45.06,56,617)
})
// The bus arrives behind Mizuki, crossing the path of the petals.
function lastBus(){
 courtyard(t,.92,-144)
 const f=at(49.44,2.58)
 let x=1341-1312*f
 pose(x,346,1,()=>{
  path('M0 183 V-143Q0 -229 89 -229H1521V234H37Q0 229 0 183Z',paper,wine,8)
  box(0,38,1531,88,ruby);box(1,142,1530,10,ruby)
  box(0,-143,1540,9,ink)
  box(339,-203,265,50,ink)
  if(x<670)alpha(at(51.24,.28),()=>type('駅 前',472,-178,30,gold,1,.33))
  for(let i=0;i<7;i++){
   let xx=27+i*220
   if(x+xx>1280)break
   box(xx,-123,197,142,ink)
   crop(xx+7,-116,183,127,()=>{
    cherry(586+f*176,502,1.105)
    box(xx,-126,203,166,'#151a34ad')
    poly('#aeb4d140',xx,-46,xx+175,-128,xx+202,-123,xx+13,-10)
   })
   box(xx+83,-116,6,134,ink)
  }
  for(let i of [236,1254]){
   place(i,220,-f*3.8,1,1,()=>{
    dot(0,0,83,'#171521','#0d0b17',4)
    dot(0,0,70,'#382f40','#baa0a0',3)
    dot(0,0,55,'#241d30','#171426',4)
    dot(0,0,43,'#8e7184','#fff0ca',3)
    for(let j=0;j<8;j++){
     const a=tau*j/8
     stroke(j%2?'#eee0c8':'#66566c',j%2?7:5,13*cos(a),13*sin(a),39*cos(a),39*sin(a))
     dot(36*cos(a),36*sin(a),2.7,ink,'#fff0ca',1)
    }
    dot(0,0,15,'#f2d5af','#30233a',3)
    dot(0,0,5,ruby)
    for(let j=0;j<24;j++){
     const a=tau*j/24
     place(77*cos(a),77*sin(a),a,1,1,()=>box(-2,-6,4,12,'#8c7781'))
    }
   })
  }
  for(let k=0;k<2;k++)box(452+k*93,-121,90,338,ink)
  for(let k=0;k<2;k++)box(461+k*93,-111,70,307,dusk)
  dot(38,171,21,gold,ink,5);light(38,171,174,'#ffda8099')
 })
}
shot(48.09,'Before the last bus',()=>{
 lastBus()
 face('laugh',878,283,1.11+.08*u)
 box(224,85,104,540,ink);verticalInk('居られるかな',276,355,71,48.09)
 fall(t,25)
})
function busSign(x,y,s){
 pose(x,y,s,()=>{
 box(-10,0,20,722,ink)
 dot(0,0,112,paper,red,14)
 box(-100,-27,200,54,red);type('バス',0,0,36,paper,1,.16)
 type('17:00',0,57,27,ink,1,.045)
 box(-86,138,172,167,paper);frame(-80,144,160,155,red)
 for(let j=0;j<8;j++)stroke(wine,1,-71,162+j*17,71,162+j*17)
 for(let j=0;j<7;j++)box(-61+j*19,149,1,143,plum)
 })
}
shot(51.05,'The timetable',()=>{
 lastBus()
 face(t<51.93?'laugh':'stop',869,305,1.11+.052*u)
 busSign(269,214,1.24)
 fall(t,30)
 caption('淡い期待にとうせんぼ',51.05,59)
})
// A second ticket, this time without a date. The last three spaces never fill.
function nextYear(v,fly=0){
 const x=640-319*fly,y=324-161*fly-55*sin(PI*fly)
 pose(x,y,1-fly*.68,()=>{
  box(-495,-127,1010,300,'#19122654')
  box(-505,-145,1010,290,paper)
  frame(-493,-133,986,266,wine,2)
  box(-481,-121,962,242,ink)
  for(let j of [-1,1]){
   dot(j*504,0,13,wine)
   for(let i=0;i<11;i++)dot(j*489,i*21-103,2,gold)
  }
  let txt='また来年も'
  for(let j=0;j<8;j++){
   let xx=(j-3.5)*110
   let k=out((v-[0,.2,.66,.86,1.19,1.5,1.85,2.2][j])/.22)
   stroke(j<5?M:'#946678',2,xx-46,68,xx+46,68)
   if(j<5){
    if(k>0)alpha(k,()=>type(txt[j],xx,-9+(1-k)*32,88,paper,0,0))
   }else if(k>0)dot(xx,-5,7*k,gold)
  }
  flower(0,-120,.6,.24,petalPink)
 },-.056-fly*.46)
}
shot(53.61,'The missing words',()=>{
 courtyard(t,1.93,-70)
 box(0,0,1280,720,'#3a183f94')
 face(q<1.39?'stop':'grin',674,315,q<1.39?1.56:1.47)
 verticalInk('塞いで曖昧',183,367,62,53.61);verticalInk('知らん顔',1086,370,67,54.78)
 fall(t,31);gleam(1441*u,98,.24)
})
shot(56.77,'An invitation',()=>{
 oldRoom();filterLight(.54)
 nextYear(q)
 // The timetable fence gives way to the same courtyard seen through the window.
 filterLight(.48)
 caption('こうやって繋いで',56.77,59)
 fall(t,26,1.41)
})
shot(59.36,'An unfinished promise',()=>{
 courtyard(t,.98,38)
 let v=enter(0,2.31)
 returnStubs(678,371,1.12,enter(.18,1.71))
 nextYear(t-56.77,v)
 fall(t,52,2.55)
 caption('いられたなら',59.36)
})
function question(final=false){
 let base=final?176.85:62.12
 if(!final)tunnel(8+(t-base)*.62,.54)
 else {stamp('crossing',-115,-42,1525,850);box(0,0,1280,720,'#110b20c3')}
 let a=at(base+.59,.212)
 let x=455
 let p=1-abs(a*2-1)
 pose(637,325,1,()=>{
 box(-374,-138,748,276,final?black:ink);frame(-363,-127,726,254,gold,2)
 for(let j of [-1,1])dot(328*j,0,8,pink)
 })
 place(x,326,0,1,.08+.92*(1-p),()=>type(a>.5?'痛':'居',0,0,165,a>.5?pink:paper,1,0,age))
 type('たい',730,326,163,paper,0,.035,age)
 if(p>0)stroke(rose,6,324,326,552,326)
 type('のどっちだ',640,528,55,paper,0,.21,age-1.12)
 if(final)fall(t,23,-1)
}
shot(62.12,'The echo in the tunnel',()=>question())


// 03. A single ribbon held by a moving hand, knot and pull.
// One continuous cord. Catmull-Rom tangents keep it smooth when the loops cross.
// Drawing successive lengths over the dry ink gives the crossings depth.
function lengthOfCord(knots){
 let chords=[],d=0
 for(let i=0;i<knots.length-1;i++){
  let a=knots[max(0,i-1)],b=knots[i],e=knots[i+1],f=knots[min(i+2,knots.length-1)]
  let points=[b,b.map((n,k)=>n+(e[k]-a[k])/6),e.map((n,k)=>n-(f[k]-b[k])/6),e]
  let last=b
  for(let k=1;k<=12;k++){
   let here=cubic(...points,k/12)
   d+=Math.hypot(here[0]-last[0],here[1]-last[1])
   chords.push([d,last,here]);last=here
  }
 }
 return {chords,d}
}
function silk(knots,width,clock){
 const {chords,d}=lengthOfCord(knots)
 // Backlight the weave, then cross the middle twice with clean, rounded highlights.
 let cuts=[0,48,96,chords.length]
 for(let j=0;j<3;j++){
  const p=new Path()
  p.moveTo(...chords[cuts[j]][1])
  for(let k=cuts[j];k<cuts[j+1];k++)p.lineTo(...chords[k][2])

  paint(p,null,ink,width+7);paint(p,null,wine,width+2)
  paint(p,null,j===1?M:rose,width);paint(p,null,paper2,1.7)
 }
 let count=0
 for(let dist=mod(clock*192,167);dist<d;dist+=167){
  while(chords[count][0]<dist)count++
  let [end,a,b]=chords[count],start=chords[count-1]?.[0]||0
  let pos=a.map((n,k)=>mix(n,b[k],(dist-start)/(end-start||1)))
  dot(...pos,2.7,gold)
 }
}
function tied(){
 const v=t-68.23
 const t1=at(68.22,1.25),t2=at(68.78,1.21),draw=at(70.34,1.52)
 const pull=press(70.91,.79)
 const scale=1-.53*draw+.073*pull
 const k=dec=>t1*(1-dec)+t2*dec
 let center=653+47*sin(v*2.6)*(1-draw)
 const local=[[-819,-103],[-483,-81],[-130,39],[132,139],[289,27],[187,-166],[45,-112],[-68,48],[-203,145],[-294,12],[-180,-142],[23,-13],[338,43],[832,106]]
 let knots=local.map(([x,y],i)=>{
  const z=k(ease((i-4)/5))
  let ax=-145+i*1772/13
  let ay=349-17*i/13+27*sin(i*.52+max(0,v)*3.12)+15*sin(i*.85-1)*at(68.23,.39)
  let drag=i===0||i===13?1:i===1||i===12?.42:0
  return [mix(ax,center+x*mix(scale,1,drag),z),mix(ay,348+y*mix(scale,1,drag)+drag*pull*(i<5?1:-1)*59,z)]
 })
 desk()
 for(let i=0;i<5;i++){
  let p=43+23*i
  curve([-4,340+p],[347,174-p],[870,467+p],[1284,298+p],'#d5998233',1.4)
 }
 silk(knots,13+6*t1-4*pull,t-65.39)
 if(t2>.89)flare(center,350,.14+.21*hit+.44*pull)
 type('繰り返し',640,82,65,paper,0,.15,v)
 type('絡まるの気持ちの糸',640,616,64,paper,0,.11,v-.88)
}
function pullCord(){
 let a=t-65.39,p=at(65.48,1.94),reach=at(67.31,.92)
 desk()
 let x=625+28*press(65.39,1.81)-14*p-24*reach,y=385+24*sin(PI*p)+18*reach
 let hand=rig('palm','finger',x,y,.94+.07*reach,1,-.037-.12*p)
 const cardX=1019-199*reach,cardY=340+54*reach
 const angle=-.16+.12*sin(4.87*a)*Math.exp(-a*.92)+.42*reach
 const edge=92-29*p
 const spoolX=cardX-94*cos(angle)+edge*sin(angle),spoolY=cardY-94*sin(angle)-edge*cos(angle)
 pose(cardX,cardY,1,()=>{
  const cut='M-126 -175H126V-126L97 -105V105L126 126V175H-126V126L-97 105V-105L-126 -126Z'
  pose(11,12,1,()=>path(cut,'#11092088'))
  path(cut,paper,wine,4)
  for(let j of [-1,1]){
   stroke(wine,2,-116,j*165,116,j*165)
   flower(0,j*139,.62,j*.5,rose)
   for(let k of [-1,1])stroke(wine,2,29*k,139*j,94*k,j*139)
  }
  box(-101,-edge,202,edge+101,'#b04971')
  for(let j=0;j<17;j++){
   let yy=mix(-edge,96,j/16)
   curve([-99,yy],[-57,yy-3],[65,yy+6],[99,yy-2],j%3?M:'#ffbbce',10)
   curve([-99,yy+5],[-46,yy+1],[68,yy+11],[99,yy+4],wine,1.3)
  }
  path('M-104 -42L101 9V46L-104 -5Z',rose,wine,2)
  dash(7,()=>stroke(paper,2,-102,-34,98,16))
  dash(7,()=>stroke(paper,2,-102,-12,98,38))
 },angle)
 let knots=[]
 for(let j=0;j<14;j++){
  const f=j/13
  // The last point follows the top wrap as the card tilts and the ribbon unwinds.
  const wave=125*sin(PI*f)*sin(4.87*a-5.8*f)*(1-.67*p)
  const clear=at(67.91,.32)
  const xx=mix(x,spoolX,f),yy=mix(y,spoolY,f)+wave*(1-reach)+27*reach*sin(j*.52)*sin(PI*f)
  const tautX=mix(x,spoolX,f),tautY=mix(y,spoolY,f)
  knots.push([mix(xx,tautX,clear),mix(yy,tautY,clear)])
 }
 silk(knots,11+2*reach,a)
 hand.draw();flare(x,y,.44+.12*hit)
 type('手探り',716,102,77,paper,0,.21,age)
 type('手繰り寄せても',777,595,59,paper,0,.16,age-.99)
}
shot(65.39,'The other end',pullCord)
shot(68.23,'Tangled feelings',tied)
shot(70.34,'One more pull',tied)
shot(72.22,'The carriage window',()=>{
 skyline(t-74.27+3.5);box(0,0,1280,720,'#11123499')
 rail();face('hush',843,337,1.32+.29*u)
 box(544,0,37,720,ink);box(546,0,3,720,gold)
 verticalInk('ねぇいつだって',304,367,55,72.22)
 gleam(1280-1092*u,100,.36)
})
function trainShell(){
 skyline(t-70.77)
 for(let j=0;j<5;j++){let x=50+j*362;box(x,0,21,421,ink);box(x+1,0,3,421,gold)}
 box(0,384,1280,336,ink);box(0,397,1280,121,plum);box(0,499,1280,39,'#9e4662')
 for(let j=0;j<11;j++){let x=57+j*126;stroke('#ec99744b',2,x,405,x,523)}
 box(0,534,1280,6,pink);rail()
}
shot(74.27,'Last train home',()=>{
 trainShell()
 let figure=rig('sit','seat',896,503,.73)
 oval(902,504,128,13,'#1714268f')
 figure.draw()
 let [cx,cy]=figure.point('seat')
 check('seat',[cx,cy],[896,503])
 gleam(1513-1801*u,77,.32)
 plate('諦めたままの',380,280,50,paper,ink)
 plate('ディスタンス',348,389,68,ink,paper)
 // The gap shown by the empty seat is measured from its seam, never across the skirt.
 let stop=702+72*enter(.04,2.2)
 stroke(gold,3,91,591,stop,591)
 for(let j=0;91+19*j<stop;j++)box(91+j*19,591,2,j%5?12:23,gold)
 stroke(gold,5,stop,577,stop,616);poly(pink,stop-10,569,stop+10,569,stop,583);type(Math.round((stop-91)/8)+' cm',420,664,30,paper,0,.13)
})
shot(77.39,'Everyone fell asleep',()=>{
 trainShell()
 cel('train',654,121,750)
 shadeBottom(501,.48)
 gleam(1280-943*u,84,.3)
 caption('キリのない振りはしても',77.39,52,629)
})
shot(79.01,'Her reflection knows',()=>{
 skyline(t-70.77)
 box(0,0,1280,720,'#161631ab')
 let px=332,py=298,k=1.34+.093*u
 crop(0,0,640,720,()=>{
 for(let j=2;j>=0;j--)rig('hush','eyes',px-j*69,py+j*4,k,-1).draw(j?.13:.75)
 gleam(754-931*u,75,.28)
 })
 crop(640,0,640,720,()=>{
 stamp('city',-619,0,2078,733)
 box(635,0,658,720,'#913152a6')
 face('smile',1280-px,py,k)
 })
 box(621,0,38,720,ink);box(650,0,5,720,gold)
 stroke('#fff5db91',1.5,px+57,py,1280-px-57,py);flare(640,py,.58)
 check('pair',[px,py],[1280-px,py])
 caption('キリのない振りはしても',77.39,52,629)
})
shot(81.10,'The last connection',()=>{
 skyline(t-70.77)
 box(0,0,1280,720,'#100e3091')
 // A lit route map echoes the four stamps at the start.
 let route=[[94,475],[424,85],[817,603],[1186,195]]
 curve(...route,ink,21);curve(...route,paper,4)
 let p=enter(0,1.62)
 curve(...route,rose,8,p)
 for(let j=0;j<4;j++){
  const f=[.034,.289,.68,.972][j],point=cubic(...route,f)
  const active=p>f
  let x=point[0],y=point[1]
  if(active)light(x,y,135,dyes[j]+'da')
  dot(x,y,65,active?dyes[j]:ink,paper,3)
  beading(x,y,75,24,q*.66,active?gold:plum)
  note(x-5,y+25,1.08,active?ink:paper)
 }
 flare(...cubic(...route,p),.46+.45*hit)
 pose(640,562,1,()=>{box(-337,-62,674,124,paper);type(line,0,0,72,ink,1,.16,q)})
})
shot(82.91,'The thought she holds back',()=>{
 skyline(t-70.77)
 box(0,0,1280,720,'#1811258d')
 let x=640-51*u
 face(q<1.42?'stop':'quiet',x,309,1.61+.48*enter(0,3.36))
 for(let a of [194,1086])box(a-50,126,100,463,'#100e22d8')
 verticalInk('外さない',194,358,62,82.91);verticalInk('秘め事',1086,358,69,84.35)
 gleam(1452-1920*enter(1.19,1.6),140,.5)
 // Passing power pole masks the cut into her memory.
 box(1460-1847*enter(3.25,.39),0,209,720,ink)
})
// 04. Reflections on the return trip recall the group, the classroom and the missed words.
function trainWindows(progress){
 skyline(t-70.77);box(0,0,1280,720,'#0a0d2866')
 let d=progress*173
 for(let j=0;j<4;j++){
 let x=j*309-d+257
 crop(x-145,117,290,461,()=>{
  box(x-145,117,290,461,dyes[j%4]+'96')
  face(['K','F','E',progress<.71?'palm':'quiet'][j],x,310,[1,1,1.02,1.04][j])
  gleam(x-190+376*progress,62,.3)
 })
 frame(x-148,113,296,467,gold,3)
 }
 rail();box(0,579,1280,141,ink);box(0,587,1280,4,gold)
}
shot(86.42,'The train beside us',()=>{
 trainWindows(u)
 type('巡り会って 存在 繋ぐセカイ',640,650,53,paper,0,.125,age)
})
shot(89.62,'An answering phrase',answer)
function classroom(x,y,s,rotation,inked=false){
 pose(x,y,s,()=>{
  box(-59,-33,118,96,'#120f2b52')
  for(let j of [-1,1]){stroke(ink,4,j*42,8,j*42,62);stroke(ink,4,j*38,82,j*38,43)}
  box(-47,38,94,45,ink);box(-43,37,86,35,inked?K:'#bc6a70')
  box(-65,-41,130,82,ink);box(-65,-48,130,81,inked?M:'#f5ba91')
  box(-57,-39,113,64,inked?paper:'#f7caa1')
  for(let j=0;j<4;j++)stroke('#a3565c77',1,-48,-29+j*11,3,-29+j*11)
  pose(34,0,.41,()=>{note(0,0,1,ink)},-.2)
 },rotation)
}
shot(92.10,'Imaginary classroom',()=>{
 bg('#bc766f')
 for(let j=0;j<14;j++){box(0,j*59,1280,4,'#46244780');box(0,j*59+3,1280,1,paper2)}
 for(let j=0;j<4;j++)poly('#ffe6b84a',-30,j*219,0,j*219+164,1280,j*219-190,1280,j*219-371)
 let move=enter(.32,2.43)
 for(let i=0;i<4;i++)for(let j=0;j<7;j++){
 let active=(i===1||i===2)&&(j===2||j===3)
 if(active)continue
 classroom(66+j*195+333*move*(j<3?-1:1),59+i*172,.97,0)
 }
 for(let i=0;i<4;i++){
 let side=i%2?1:-1,row=i<2?-1:1
 let x=mix(456+i%2*195,640+side*133,move)
 let y=mix(231+floor(i/2)*172,308+row*109,move)
classroom(x,y,1+.29*move,(row===-1?PI:0)*move+side*row*.07*move,true)
 }
 caption('ねぇこのままで',92.10)
})
shot(94.31,'Four desks, one question',()=>{
 oldRoom();box(0,0,1280,720,'#24193575')
 face('grin',646,313,1.36+.18*u)
 for(let j of [-1,1]){
 let x=640+j*(544-389*enter(.3,2.88))
 box(x,0,j*714,720,ink);box(x,0,j*8,720,gold)
 }
 verticalInk('ままで',233,342,69,94.31,gold);verticalInk('いられるかな',1037,349,58,95.18)
})
shot(98.09,'Hide and seek',()=>{
 stage(t);box(0,0,1280,720,'#0a0e24ad')
 let s='隠れんぼ'
 for(let i=0;i<4;i++){
  let x=184+i*304,g=IDType[1][s[i]],a=enter(.18+i*.221,.39)
  pose(x,368+615*(1-a),1,()=>{
   let p=new Path();p.addPath(new Path(g[1]),{a:.275,b:0,c:0,d:-.275,e:-137.5,f:104.5})
   paint(p,pink,paper,6)
   mask(p,()=>{box(-160,-160,320,320,dyes[i]);face(['hush','turn','glance','smile'][i],6+18*sin(3*q+i),-20,1.01)})
  },(i%2?1:-1)*.27*(1-a))
 }
 type('思い余って',640,124,57,paper,0,.22,q)
 musicLines(579,98.81,4,77)
})
shot(100.86,'Melancholy',()=>{
 stamp('crossing',-102-140*u,-90,1693,960)
 poly(wine,-10,0,815,0,453,720,-30,720)
 let x=851
 face('quiet',x,347,1.91+.22*u)
 type('迷って',256,151,87,paper,0,.22,age)
 type('混在',286,316,138,pink,1,.08,q-.52)
 pose(641,587,1,()=>{box(-795,-87,1554,177,ink);type('メランコリー',0,1,106,paper,1,.22,q-.9)},-.076)
 gleam(1721*u-196,105,.29)
})
shot(103.76,'A hand reaches out',()=>{
 stage(t)
 let f=enter(.04,2.41)
 let figure=rig('palm','finger',783+117*f,420-12*f,.96+.04*f,1,-.035-.06*f)
 let p=figure.point('finger')
 figure.draw()
 const arrive=enter(.78,.92),release=enter(2.18,.58)
 const tilt=-.22+.18*arrive-.13*release+.09*sin(PI*arrive)+.09*press(105.46,.48)
 const contact=[.72*(10*cos(tilt)+21*sin(tilt)),.72*(10*sin(tilt)-21*cos(tilt))]
 const x=p[0]+96*(1-arrive)+151*release-contact[0]
 const y=p[1]-90*(1-arrive)-141*release-contact[1]
 pose(x,y,.72,()=>{
  box(4,-170,242,176,'#120e245c')
  box(0,-176,242,176,ink)
  for(let i=0;i<4;i++)for(const r of [-169,-15])box(18+i*58,r,30,8,paper)
  exposeFrame(10,-155,222,134,1,t)
  const glass=-36+321*enter(1.60,.64)
  crop(0,-176,242,176,()=>pose(glass,-88,1,()=>box(-15,-150,30,300,linear(-15,0,15,0,'#ffffff00','#fff1b98a','#ffffff00')),.24))
 },tilt)
 if(q>=1.70&&q<2.18)check('landing',p,[x+contact[0],y+contact[1]])
 if(q>=1.70&&q<2.18)flare(...p,.18+.13*hit)
 fall(t,29)
 caption('こうやって繋いで',103.76)
})
shot(106.54,'The four notes return',()=>{
 desk()
 pose(640,354,1.05,()=>{
 box(-571,-311,1142,622,paper)
 crop(-549,-283,1098,580,()=>{
 for(let i=0;i<3;i++)manuscript(-215+171*i,wine)
 for(let j=0;j<25;j++){
 let x=-456+(j%9)*110,y=-152+floor(j/9)*171-sin(1.63*j)*34
 let v=enter(j*.074,.25)
 if(v>0)note(x,y+56*(1-v),1.08*v,dyes[j%4])
 }
 })
 },-.078)
 plate('いられたなら',640,341,76,paper,ink,-.083)
})


// 05. Edit the day's negatives and the new music together.
// Only the scenery and the figures are static. The ribbons, mask and moving
// reflection stay live even when the small photograph is reused.
const photos=[]
function schoolPhoto(){
 function draw(){
  stamp('springSky',-381,-220,781,460);stamp('school',-361,-251,759,502);cherry(0,144,.303);cel('spring',12,15,147)
 }
 if(!art.campus)return draw()
 const slot=Number(off)
 if(!photos[slot]){
  const layer=document.createElement('canvas')
  layer.width=1200;layer.height=724
  const main=c
  c=layer.getContext('2d')
  try{c.scale(2,2);c.translate(300,181);draw()}finally{c=main}
  photos[slot]=layer
 }
 c.drawImage(photos[slot],-300,-181,600,362)
}
const pitch=307,bayW=292,bayH=176
function filmBay(cx,cy,draw){
 pose(cx,cy,1,()=>crop(-bayW/2,-bayH/2,bayW,bayH,draw))
 frame(cx-bayW/2,cy-bayH/2,bayW,bayH,paper,2)
}
function unexposed(){
 box(-305,-185,610,370,linear(-305,-185,305,185,'#eadcc9ed','#f8f1e3f4','#e9dac8ed'))
 const shift=t>170 ? 194*(at(172.13,.75)-1) : 46*(at(115.3,1.65)-1)
 pose(shift,0,1,()=>{
  poly('#fff8e19c',-263,185,-100,-185,-13,-185,-176,185)
  poly('#fffef97a',-160,185,3,-185,10,-185,-153,185)
 })
 check('blank centre',[0,0])
}
function exposure(index,clock){
 switch(index%6){
  case 0:stamp('forest',-367,-250,788,503);gate(0,-80,.47);break
  case 1:schoolPhoto();break
  case 2:stamp('city',-853,-276,1255,619);cel('train',25,-171,444);break
  case 3:stamp('crossing',-431,-250,923,520);face('turn',-91,-13,.88);face('shyCrossing',121,-13,.78);break
  case 4:box(-360,-251,742,504,dusk);face('grin',0,4,1.29);break
  case 5:unexposed();break
 }
}
function exposeFrame(x,y,w,h,index,clock){
 crop(x,y,w,h,()=>pose(x+w/2,y+h/2,w/600,()=>exposure(index,clock)))
 frame(x,y,w,h,paper,2)
}
// Holes are registered to a bay, so a cut between frames never slices one.
function stock(left,width,draw){
 box(left+7,-112,width,244,'#0d071c44')
 box(left+3,-117,width,244,'#10091b57')
 crop(left,-122,width,244,()=>{
  box(left,-122,width,244,linear(0,-122,0,122,'#282032',ink,'#21192c'))
  box(left,-122,width,1.5,'#fae5ce63')
  for(let i=0;i<width/pitch;i++){
   for(let j=0;j<9;j++){
    const x=left+i*pitch+(j+.5)*pitch/9-9.5
    for(const y of [-111,101])box(x,y,19,10,paper)
   }
  }
  draw()
 })
}
function strip(x,y,l,s,angle=0,k=0){
 pose(x,y,s,()=>{
  const radius=Math.ceil((l/pitch-1)/2)
  stock(-l/2,l,()=>{
   for(let i=-radius;i<=radius;i++)filmBay(i*pitch,0,()=>pose(0,0,bayW/600,()=>exposure(mod(i+k,6),t)))
  })
 },angle)
}
shot(109.34,'Join the negatives',()=>{
 desk()
 const gap=203*(1-enter(.02,.84)),turn=.09*(1-enter(0,.86)),seam=[]
 for(let j of [-1,1]){
  const cx=640+j*(460.5+gap),angle=j*turn
  strip(cx,321,921,1,angle,j===1?4:1)
  seam.push([cx-j*460.5*cos(angle),321-j*460.5*sin(angle)])
 }
 if(q>=.93){
  const sx=(seam[0][0]+seam[1][0])*.5,sy=(seam[0][1]+seam[1][1])*.5
  pose(sx,sy,1,()=>{
   const p=enter(.93,.91),end=-122+244*p
   box(-9,-122,18,244*p,linear(-9,0,9,0,'#bb7455','#ffdc97','#fff6d1','#d89356'))
   for(let i=0;i<7;i++){
    const v=clamp(p*7-i),y=-113+i*34,x=(i%2?1:-1)*18
    if(v<=0)break
    stroke(ink,7,x,y,x*(1-2*v),y+18*v)
    stroke(gold,3.5,x,y,x*(1-2*v),y+18*v)
    if(v===1)dot(-x,y+18,2.3,paper)
   }
   if(p<1)flare(0,end,.54*sin(PI*p))
  })
  check('splice',...seam)
 }
 words('縫い合わせて',640,576,75,paper,0,.18)
})
// One sheet for both shots. Ink travels along the ribbons and exposes four
// bands. As the print settles, its pale developer clears under a raking light.
function schoolPrint(x,y,size,angle,develop,tabs){
 pose(x,y,size,()=>{
  box(-306,-196,636,443,'#0f0c2470')
  box(-316,-208,632,432,paper)
  box(-300,-192,600,362,'#f0deca')
  const bands=Array.from({length:4},(_,i)=>ease((develop-.055*i)/.835))
  const reveal=new Path()
  for(let i=0;i<4;i++)reveal.rect(-300,-192+i*90.5,600*bands[i],90.5)
  if(develop>0)mask(reveal,()=>{
   exposeFrame(-300,-192,600,362,1,t)
   const fix=at(113.41,1.27)
   alpha(.27*(1-fix),()=>box(-300,-192,600,362,'#fbe3c7'))
   if(fix>0&&fix<1)pose(-455+910*fix,-11,1,()=>{
    box(-66,-310,132,620,linear(-66,0,66,0,'#fffada00','#fffada4a','#fffada00'))
    box(78,-310,4,620,'#fff8da39')
   },.41)
  })
  for(let i=0;i<4;i++){
   const k=bands[i],top=-192+i*90.5
   if(k>0&&k<1){
    stroke(dyes[i],5,600*k-300,top,600*k-300,top+90)
    flare(600*k-300,top+45,.22*sin(k*PI))
   }
   alpha(tabs,()=>{
    box(-316,(i-1.5)*29-13,12,26,ink)
    box(-314,(i-1.5)*29-10,8,20,dyes[i])
   })
  }
  frame(-300,-192,600,362,'#48303e70',1.6)
  check('print',[-300,-192],[300,170],[600*bands[3]-300,170])
 },angle)
}
function weavePrint(){
 desk()
 const zoom=at(112.82,.59),travel=ease((t-111.49)/.94)
 const X=mix(944,438,zoom),Y=mix(313,339,zoom),size=mix(.83,1.1,zoom)
 const angle=mix(.078,-.12,zoom)
 const socket=[X-310*size*cos(angle),Y-310*size*sin(angle)]
 const faded=1-zoom
 alpha(faded,()=>{
  for(let i=0;i<3;i++)manuscript(160+i*129,'#ffcfaa23')
  for(let i=0;i<4;i++){
   const y=103+i*138, x=131-510*zoom
   const tilt=.035*sin(i*5+t*2)
   const root=[x+79*cos(tilt),y+79*sin(tilt)],end=[339-510*zoom,313+(i-1.5)*24]
   const lead=[root,[x+175,y],[end[0]-99,end[1]],end]
   curve(...lead,ink,22);curve(...lead,dyes[i],16)
   dash(6,()=>curve(...lead,paper,1.6))
   const a=clamp((t-111.32-.02*i)/.24)
   if(a>0&&a<1)flare(...cubic(...lead,a),.25)
   pose(x,y,1,()=>{
    box(-85,-60,178,127,black);box(-90,-64,178,126,paper)
    crop(-83,-57,164,109,()=>{
     box(-83,-57,164,109,dyes[i])
     face(['K','F','E','shyCrossing'][i],0,-4,i===3?.31:.45)
    })
    box(74,-11,12,22,ink);box(76,-8,8,16,dyes[i])
   },tilt)
  }
  // Swap adjacent strands at alternating crossings, with a different overpass each row.
  const start=339-510*zoom,span=(socket[0]-start)/8,lanes=[0,1,2,3]
  const point=(j,l)=>{
   const dy=(l-1.5)*29*size
   if(j===8)return [socket[0]-dy*sin(angle),socket[1]+dy*cos(angle)]
   return [start+span*j,mix(313,socket[1],j/8)+(l-1.5)*24+6*sin(j*1.14+t*6)*sin(PI*j/8)]
  }
  for(let j=0;j<8;j++){
   const v=clamp((travel*8-j)*1.1)
   if(v<=0)break
   const next=lanes.slice()
   for(let h=j%2;h<3;h+=2)[next[h],next[h+1]]=[next[h+1],next[h]]
   for(let h of (j%2?[0,2,1,3]:[1,3,0,2])){
    const id=lanes[h],A=point(j,h),B=point(j+1,next.indexOf(id))
    const arc=[A,[A[0]+span*.45,A[1]],[B[0]-span*.45,B[1]],B]
    curve(...arc,ink,23,v);curve(...arc,dyes[id],18,v)
    dash(5,()=>curve(...arc,paper,1.5,v))
    if(v<1)flare(...cubic(...arc,v),.21)
   }
   lanes.splice(0,4,...next)
  }
  alpha(1-at(112.81,.37),()=>words('編み合わせて',691,604,72,paper,0,.18))
 })
 const developed=travel===1?at(112.43,.73):0
 schoolPrint(X,Y,size,angle,developed,faded)
 fall(t,12)
}
shot(111.39,'Four threads, one photograph',weavePrint)
shot(113.41,'The image develops',()=>{
 desk()
 musicLines(332,113.41,5,381)
 schoolPrint(438,339,1.1,-.12,1,0)
 verticalInk('繕ってさ',977,341,79,113.41)
 fall(t,12)
})
shot(115.19,'One photograph missing',()=>{
 desk()
 // Travel on the stock's own axis. Both the smile and the empty frame
 // therefore register under the very same four brass corners.
 const advance=enter(.21,1.27),distance=pitch*1.39*(1-advance)
 strip(640+distance*cos(-.08),337+distance*sin(-.08),5*pitch,1.39,-.08,5)
 pose(640,337,1,()=>{
  const unlock=enter(1.89,.29)
  alpha(1-unlock,()=>{
   frame(-213,-159,426,318,gold,2.4)
   frame(-208,-149,416,298,paper,1.4)
  })
  cropMarks(0,0,426,318,gold)
 },-.08)
 words('何が出来るだろう',640,614,63,paper,0,.154)
})
function cropMarks(x,y,w,h,color=paper){
 check('crop corners',[x-w/2,y-h/2],[x+w/2,y+h/2])
 for(let j of [-1,1])for(let k of [-1,1]){
 let a=x+w*j/2,b=y+h*k/2
 stroke(color,4,a-42*j,b,a,b,a,b-43*k)
 }
}
shot(117.37,'The cropped smile',()=>{
 // Open the locator onto the full portrait. The top and bottom cut away,
 // leaving the same mouth and hand the camera returns to in the last verse.
 const open=enter(.05,.42),trim=enter(.59,.65),s=2.08+.18*trim
 const y=mix(337,372,open),w=mix(426,1064,open)-325*trim,h=mix(318,563,open)-300*trim
 const portrait=rig('grin','mouth',640,y,s)
 bg('#30172e',ink)
 portrait.draw(.23)
 pose(640,y,1,()=>{
  crop(-w/2,-h/2,w,h,()=>{
   box(-w/2,-h/2,w,h,ruby)
   rig('grin','mouth',0,0,s).draw()
  })
  if(trim>0&&trim<1){
   for(const j of [-1,1]){
    const x=(trim-.5)*w*j
    stroke(gold,2,-w*j/2,j*h/2,x,j*h/2)
    flare(x,j*h/2,.32*sin(PI*trim))
   }
  }
  cropMarks(0,0,w,h,open<.5?gold:paper)
 },-.08*(1-open))
 plate('切り取って',308,98,54,ink,paper,-.036)
 alpha(enter(.94),()=>plate('笑って',968,596,61,paper,red,.035))
})
// The smile in the near pane and its quieter reflection drift apart.
// The line between the lyrics follows the split in the train window.
shot(119.51,'A step further',()=>{
 const part=enter(0,3.88),gap=76+83*part,slide=enter(.95,2.88)
 const tilt=36,dist=266+107*part
 stamp('crossing',-194+97*u,-114,1620,911)
 bg('#19122ce6')
 for(const side of [-1,1]){
  const right=side>0,edge=640+side*gap
  const top=edge+tilt,base=edge-tilt
  const p=new Path()
  p.moveTo(top,0);p.lineTo(edge+side*800,0);p.lineTo(edge+side*800,720);p.lineTo(base,720);p.closePath()
  mask(p,()=>{
   if(right)skyline(t-70.77)
   else stamp('crossing',-285+141*u,-135,1840,1035)
   bg(right?'#18133a85':'#84254661')
   const x=640+side*dist,y=right?334-12*slide:350-10*slide
   light(x,213,433,right?'#acaaff87':'#ffd197aa')
   const who=right?'quiet':'smile'
   const model=rig(who,'eyes',x,y,(right?1.43:1.11)-.065*part,right?1:-1,side*(.036-.056*slide))
   model.draw()
   if(right)bg('#3632703f')
   box(0,458,1280,262,linear(0,458,0,720,'#160d2500',right?'#16132caf':'#44112b98'))
   // Light from a passing platform moves across the glass, behind the near petals.
   const sun=x+side*(633-1280*u)
   gleam(sun,53,right?.19:.12)
   for(let i=0;i<16;i++){
    const r=3+14*rnd(531+i),px=mod(989*rnd(401+i)-u*(149+13*i),700)
    const py=546+198*rnd(i+61)-44*u
    dot(edge+px*side,py,r,right?'#d6e4ff2b':'#fff0bc43')
   }
  })
  stroke(ink,13,top,0,base,720)
  stroke(right?'#b7caff':'#ffd4cc',2,top,0,base,720)
  stroke('#ffefcf85',1,top+side*8,0,base+side*8,720)
  const yy=right?735-812*u:-15+812*u
  flare(edge+tilt-yy/10,yy,.38,right?'#cce2ff':'#ffe8ba')
 }
 // Keep drifting petals out of the eyes and the lyric column.
 for(let i=0;i<35;i++){
  const px=mod(1337*rnd(i+19)+94*q,1370)-45,py=mod(810*rnd(i+82)+(70+65*rnd(i))*q,810)-45
  const fade=ease((abs(px-640)-gap)/60)*ease((Math.hypot(abs(px-640)-dist,py-347)-151)/90)
  alpha(fade,()=>petal(px,py,.25+.34*rnd(i+83),2*q+i,i%2?paper:petalPink,.45+.42*sin(3*t+i)))
 }
 // A short length of slack thread uncoils as the reflections separate.
 const x=640+gap*.42,y=640-gap*.42
 type('距離とって',x,288,53,paper,0,.17,q,true)
 type('笑えるけど',y,429,53,'#ffd4e3',0,.17,q-1.54,true)
 const f=enter(.33,1.76)
 const cord=[[661,50],[605+37*part,267],[675-37*part,454],[619,670]]
 curve(...cord,M,1.9,f)
 if(f>0){
  const [px,py]=cubic(...cord,f)
  flower(px,py,.56+.13*sin(t*3),1.2+q,pink)
  flare(px,py,.18+.11*hit)
 }
})
function breakingSmile(){
 const a=t-123.82
 let x=639+12*ease(a/1.4),y=299-9*ease(a/2)
 let f=enterAt(123.82,2.77)
 let eyeHeight=y+3*enter(1.42,.32)
 let scale=1.96+.35*f
 let n=a<.78?'laugh':a<1.56?'stop':'quiet'
 let anchor=rig(n,'eyes',x,eyeHeight,scale)
 let mouth=anchor.point('mouth')
 skyline(t-70.77);box(0,0,1280,720,'#16143170')
 anchor.draw()
 if(n==='quiet'){
  let [tx,ty]=anchor.point('right');let len=57*enter(1.69,.67)
  stroke('#fff3df99',2.6,tx+29,ty+25,tx+27,ty+25+len)
  dot(tx+27,ty+25+len,4,paper)
 }
 let slide=enter(1.62,.69)
 for(let j of [-1,1]){
 let X=mouth[0]+(52+713*slide)*j
 curve([X,mouth[1]+j*116*slide],[X+j*94,mouth[1]+41*(1-slide)],[X+j*147,mouth[1]-56],[640+j*774,393],M,5)
 }
 caption('笑えてるけど',123.82,60,616)
 alpha(enter(2.49,.31),()=>bg(black))
}
shot(123.82,'Almost saying it',breakingSmile)
// 06. Eight quick memories, then a continuous descent along the railway.
// One continuous shot across three beats. The flower stays pinned to the clock axis.
function nightCall(){
 const v=t-126.61,open=ease(v/.65),clock=ease((v-1.05)/.65)
 const spread=open*(1-.4*clock)
 bg(black)
 alpha(.57*open,()=>{skyline(t-70.77);bg('#18112a87')})
 alpha(clock,()=>mapBackdrop(max(0,(v-1.4)/.7)))
 alpha(1-ease((v-1.04)/.42),()=>{
  for(let i=0;i<4;i++){
   const side=i<2?-1:1,dy=i===0||i===3?1:-1
   const a=ease((v-.08-.065*i)/.47)
   const x=640+side*(i===0||i===3?451:164)*spread,y=360+dy*86*spread
   const cord=[[640,360],[640+42*side*spread,360+dy*209*spread],[x-41*side*spread,y-dy*160*spread],[x,y]]
   curve(...cord,dyes[i],4,a)
   if(a>0&&a<1)flare(...cubic(...cord,a),.45)
   const show=ease((v-.23-.065*i)/.45)
   if(show<=0)continue
   alpha(show,()=>pose(x,y,show*(1-clock*.62),()=>{
    dot(0,0,126,ink,dyes[i],4)
    disc(0,0,117,()=>{
     box(-120,-120,240,240,dyes[i])
     face(['K','F','E','shyCrossing'][i],0,-11,(.9+.07*a)*(i===3?.68:1))
    })
    beading(0,0,135,40,side*v*.49,dyes[i])
   }))
  }
  alpha(ease((v-.27)/.39),()=>words('25:00',640,581,48,paper,0,.19))
 })
 if(clock>0)alpha(ease((v-1.16)/.39),()=>platformClock(640,360,1.78*clock+.58*ease((v-1.4)/.7),1-(9/60)*(1-ease((v-1.4)/.7)),false,ease((v-1.4)/.7)))
 const bloom=out(v/.4)*(1-ease((v-1.15)/.42))
 if(bloom>0){
  light(640,360,156*bloom,'#f593ab65')
  flower(640,360,(3.7-1.5*open)*bloom,.91+v*.86,petalPink)
  flare(640,360,.54*bloom)
 }
 alpha(open,()=>fall(t,19))
}
shot(126.61,'The unanswered call',nightCall)
shot(127.31,'25:00',nightCall)
shot(128.01,'Clock hands',nightCall)
shot(128.71,'In the tunnel',()=>{tunnel(q*6,.4,true)})
shot(129.41,'Last stop',()=>{skyline(3*q);rail();busSign(1242-1401*u,286,1.09);gleam(1485*u,99,.39)})
shot(130.11,'A shrine wish',()=>{stamp('forest',-76,-41,1450,831);gate(635,239,1.4+.67*u);fall(t,29,3)})
shot(130.81,'Spring wind',()=>{courtyard(t,1.02-.18*u);fall(t,102,3,1.81)})
shot(131.51,'The music room',()=>{oldRoom();playerPiano(t,414-158*u,1595,[3,6,10,14]);filterLight()})
function railFlight(clock,apex=0){
 // A vanishing point and actual projected sleepers replace a turntable of cutouts.
 let phase=clock*1.65
 let x=635+137*sin(clock*.68),y=292-55*apex
 stamp('city',-317+103*sin(clock*.46),-65+16*apex,1850,796)
 poly('#201a35',-310,740,x-9,y,x+9,y,1600,740)
 for(let i=20;i>=0;i--){
 let a=mod(i-phase,21),d=1/(.92+a*.62)
 let xx=mix(x,640,d),yy=mix(y,792,d)
 if(d>.03){
 stroke('#825c72',22*d,xx-570*d,yy,xx+570*d,yy)
  for(let j of [-1,1]){
   box(xx+j*570*d-8*d,yy-6*d,16*d,12*d,'#ffd59a')
   box(xx+j*570*d-3*d,yy-3*d,6*d,6*d,'#fff1c8')
  }
 for(let j of [-1,1]){
 let pole=xx+j*799*d
 stroke(ink,22*d,pole,yy+10*d,pole,yy-1208*d)
 stroke(ink,13*d,pole,yy-925*d,xx,yy-925*d)
 stroke(gold,4*d,pole,yy-932*d,xx,yy-932*d)
 }
 }
 }
 for(let j of [-1,1]){
 stroke(ink,21,x+j*31,y+11,640+j*486,770)
 stroke(gold,5,x+j*31,y+11,640+j*486,770)
 for(let i=0;i<3;i++)stroke(ink,2,x,y,640+j*(274+i*185),-48)
 }
 light(x,y,232,'#ffc292d4');flare(x,y,.96+.36*hit)
}
shot(132.21,'Rails into dusk',()=>{
 railFlight(q,u)
})
shot(135.02,'A row of memories',()=>{
 railFlight(t-132.21,1)
 let sc=(t-135.02)*.68
 // Negatives pass through an enlarger. Each picture gets a readable hold.
 for(let j=0;j<6;j++){
 let x=640+844*(j-sc+.36)
 if(x< -550||x>1820)continue
 let f=Math.exp(-(((640-x)/412)**2))
 album(x,326+53*(1-f),.76+.45*f,.106*sin(j*5+q),()=>exposeFrame(-300,-192,600,362,j,t))
 }
 sprockets(25,q);sprockets(677,q)
})
shot(139.24,'Last light on the tree',()=>{
 const pull=ease(u)
 courtyard(t,1.02-.265*pull,16)
 const h=315-119*pull
 oval(641,663,190-72*pull,16,'#3816318a')
 cel('spring',641,668-h,h)
 fall(t,74,1.26)
})
function doors(open=null){
 if(open===null)skyline(t-70.77)
 let a=open===null?at(142.11,2.12):1-open
 for(let j of [-1,1]){
  let x=640+j*(640-638*a)
  place(x,0,0,j,1,()=>{
   box(0,0,671,720,ink)
   box(8,0,640,720,'#2d243e')
   box(14,0,640,720,'#1c182e')
   stroke(gold,3,0,0,0,720)
   frame(74,72,458,433,plum,12)
   crop(74,72,458,433,()=>{
    // Finally it is just Mizuki and Ena in the glass.
    stamp('city',-129-94*a,0,1473,640)
    box(32,14,620,610,'#210d29a0')
    rig(j<0?'turn':'quiet','eyes',289,257,1.13,j).draw(.43+.22*a)
    gleam(598-a*469,64,.24)
   })
   for(let k of [558,677])box(8,k,649,3,gold)
   box(8,572,649,91,wine);box(8,574,649,4,ruby)
   frame(58,530,46,14,gold,2)
   for(let k=0;k<5;k++)stroke('#ffdda93f',2,411,524+k*6,532,524+k*6)
  })
 }
}
shot(142.05,'The station closes',doors)
// 07. Scramble crossing. The paired expressions still share one eye line.
function sidewalk(distance){
 let clock=t-144.34
 stamp('crossing',-124+44*sin(clock*.4),-59,1516,852)
 box(0,0,1280,720,'#1a103654')
 let eyeY=298-.012*distance
 let left=face('turn',640-distance,eyeY,1.28)
 let right=face('shyCrossing',640+distance,eyeY,.86)
 check('pair',left.point('eyes'),right.point('eyes'))
 light(640,364,141,'#f38d8278')
}
shot(144.34,'Ena stays behind',()=>{
 let a=enter(.11,3.29)
 sidewalk(351-44*a)
 if(q<1.24)doors(enter(0,1.24))
 let w=2+108*a
 box(640-w,0,2*w,720,linear(640-w,0,640+w,0,'#ffae9400','#fff0b599','#ffae9400'))
 alpha(1-a,()=>stroke(gold,3,640,0,640,720))
 caption('滲みだした境界',144.34)
})
shot(146.83,'Are you all right',()=>{
 stamp('crossing',-171,-88,1619,929)
 box(0,0,1280,720,'#18112c84')
 face('turn',470,286,1.74+.37*u)
 verticalInk('揺らぐ未来',1032,351,67,146.83)
 gleam(1203-863*u,103,.29)
})
shot(148.27,'If I told you',()=>{
 stamp('crossing',-338,-120,1819,1024)
 box(0,0,1280,720,'#2116358a')
 face('stop',807,279,1.68+.23*u)
 verticalInk('伝えたなら',283,349,67,148.27)
})
shot(149.94,'An unspoken answer',()=>{
 stage(t)
 let a=enter(1.11,.76)
 musicLines(309,149.94,5,105*(1-a))
 const gap=136-114*a,edge=110+gap/2
 for(let side of [-1,1]){
  const angle=side*.026*(1-a),index=side<0?3:1
  album(640+side*edge,348,.36,angle,()=>exposeFrame(-300,-192,600,362,index,t))
 }
 type('もうこのままじゃ',640,122,62,paper,0,.16,age)
 type('ままじゃ',640,565,67,gold,0,.22,age-1.21)
 alpha(enter(2.27,.5),()=>bg(black))
})
shot(152.71,'Blossoms in the crossing',()=>{
 const a=enter(.01,1.82)
 stamp('crossing',-128,-68,1536,862)
 const reveal=new Path()
 for(let i=0;i<8;i++){
  const width=161*enter(i*.075,1.08)
  if(width>0)reveal.rect(160*i,0,width,720)
 }
 mask(reveal,()=>{courtyard(t,1.02-.14*a,-12);fall(t,69,1.64)})
 petal(522+96*enter(.24,.86),369-19*sin(q*1.5),.94,t*2.1,petalPink)
 petal(764-84*enter(.47,.91),402+16*sin(q*1.3),.77,t*2.35,paper2)
 caption('想いあって 存在',152.71)
})
shot(154.63,'Looking back',()=>{
 courtyard(t,.95,87)
 cel('friends',619,129,566)
 fall(t,61,1.5);caption('映すセカイ',154.63)
})
shot(155.95,'All four voices',()=>{
 courtyard(t,1.02,37);box(0,0,1280,720,'#2a103876')
 let v=q
 musicLines(321,155.95,5,76)
 for(let i=0;i<4;i++){
 let x=178+308*i,y=223-37*press(155.95+i*.259,.69)
 dot(x,y,139,dyes[i],gold,2)
 disc(x,y,128,()=>{face(['K','glance','E','laugh'][i],x,y,[1,1.03,1.14,1.11][i])})
 if(v>.25*i){
 let z=enter(.25*i,.68)
 note(x+62*sin(PI*z),451-30*z,1.01,dyes[i],-.16)
 }
 }
 box(0,454,1280,266,ink)
 type('共鳴らせたなら',640,523,77,paper,1,.12,q)
 type('（ならせたなら）',640,626,48,pink,0,.24,q-.79)
 fall(t,25)
})
shot(158.49,'Through the music room',()=>{
 let a=enter(.06,2.42)
 courtyard(t,.98)
 cel('spring',640,270-186*a,421+151*a)
 fall(t,63,1.54)
 for(let j of [-1,1]){
 let x=640+j*(331+503*a)
 box(x-13,0,26,720,ink);box(x-7,0,3,720,gold)
 }
 box(0,0,1280,87-84*a,ink)
 filterLight(1-a)
 caption('ねぇ このままで',158.49)
})
shot(160.58,'A smile for Ena',()=>{
 stamp('crossing',-156+41*u,-73,1571,898)
 box(0,0,1280,720,'#160e2b5c')
 let a=enter(.11,2.83)
 let n=q<.91?'stop':'laugh'
 face(n,640,293,1.79+.26*a)
 box(106,175,102,312,ink);box(1074,101,101,511,ink)
 verticalInk('ままで',157,327,66,160.58)
 verticalInk('居られるかな',1125,357,58,161.39)
 fall(t,32,-1)
})
shot(164.33,'The lights change',()=>{
 crosswalk()
 for(let j=0;j<8;j++){
 let x=j*157+127
 for(let i=0;i<5;i++){
 let y=mod(i*209-304*q+j*74,1045)-143
 if(x>411&&x<824)continue
 umbrella(x+23*cos(j+q),y,.92,-q,denim2)
 }
 }
 let r=196*enter(.13,2.27)
 umbrella(640-r,337,1.28,q*.7,E)
 umbrella(640+r,337,1.28,-q*.7,M,true)
 caption('淡い期待にとうせんぼ',164.33,57)
})
shot(167.14,'Looking away again',()=>{
 stamp('crossing',-183,-54,1586,900)
 let a=enter(.11,2.58)
 face('turn',344-157*a,293,1.27,1)
 face(q<.956?'smile':'shyCrossing',911+133*a,293,q<.956?1.13:.84,q<.956?1:-1)
 let x=1415-1762*enter(.76,.57)
 box(x,0,319,720,ink);box(x+4,0,4,720,gold)
 caption('塞いで曖昧 知らん顔',167.14)
})
function nextFrame(){
 desk()
 const pull=ease((u-.04)/.60),reveal=ease((u-.64)/.17)
 const s=mix(2.25,.72,pull),cx=640-pitch*s*(1-pull)
 pose(cx,330,s,()=>{
  const centres=Array.from({length:5},(_,i)=>[(i-2)*pitch,0])
  const left=-2.5*pitch,width=(4+reveal)*pitch
  stock(left,width,()=>{
   centres.forEach(([x,y],i)=>filmBay(x,y,()=>{
    if(i===4)return pose(0,0,bayW/600,unexposed)
    box(-146,-88,292,176,off?paper:dyes[i])
    if(!off){
     if(i===3)rig('grin','mouth',0,mix(42/2.25,40,pull),mix(2.26/2.25,.68,pull)).draw()
     else face(cast[i],0,-10,.67)
    }
    box(-146,77,292,11,dyes[i])
    box(-146,77,292,1.5,'#ffecd680')
    alpha(pull,()=>{
     box(-145,49,29,29,dyes[i])
     proofMark(i,-130,63,.78,ink)
    })
   }))
  })
  if(reveal===1)check('final bays',...centres)
 })
 fall(t,16)
 caption('こうやって繋いで',170.16)
}
shot(170.16,'The next frame',nextFrame)
shot(173.36,'A little room',()=>{
 let a=enter(0,3.35)
 courtyard(t,1.02-.155*a,-74*a)
 let dh=356-134*a
 cel('spring',640,662-dh,dh)
 const lift=enterAt(173.36,.72),edgeY=330-122*.72-300*lift
 alpha(1-lift,()=>{
  box(0,edgeY-26,1280,52,linear(0,edgeY-26,0,edgeY+26,'#17112100','#1711213a','#17112100'))
  for(let i=0;i<45;i++)box(92+i*pitch*.72/9,edgeY+8,14,7,'#fff0db72')
 })
 fall(t,72,1.35)
 caption('いられるなら',173.36,59)
})
shot(176.85,'Stay or hurt',()=>question(true))
shot(179.19,'Maybe next spring',()=>{
 bg(black)
 returnStubs(640,174,.75,1)
 let drift=24*u
 flower(424,296+drift,1.52,t*.62,petalPink)
 type('また来年も…',697,300+drift,51,paper,0,.18)
 type('とあ  ×  25時、ナイトコードで。',640,442,23,paper,0,.19)
 alpha(enter(.97,.44),()=>bg(black))
})

// The background clock stays still. Bake it onto the live school layer once.
if(art.campus){
 const main=c
 c=art.campus.getContext('2d')
 c.save()
 try{
  c.scale(1920/1540,900/720)
  c.lineJoin='round';c.lineCap='round'
  schoolClock(130-158+1175*1550/1600,18+186*749/900)
 }finally{c.restore();c=main}
}

// CAMERA OUTPUT
const duration=180.631474
// Keyframes within each phrase share a choreography clock. Bind each phrase
// to the recorded onset, then interpolate the intervening cuts. Both the player
// and export use the public shot times in seconds of audio.
const phraseStarts=[
 6.35,9.15,13.40,15.16,18.21,21.07,25.23,27.18,30.41,34.24,
 36.02,39.21,42.56,45.06,51.05,53.61,56.77,62.12,65.39,68.23,
 72.22,74.27,77.39,81.10,82.91,86.42,89.62,92.10,98.09,100.86,
 103.76,109.34,113.41,117.37,119.51,123.82,126.61,144.34,149.94,
 152.71,155.95,158.49,164.33,170.16,176.85,179.19
]
if(phraseStarts.length!==lyrics.length)throw Error('Lyric count has changed. Check scene cues.')
const anchors=phraseStarts.map((key,i)=>[key,lyrics[i][0]])
// Hold the instrumental montage on its eight original drum hits.
anchors.splice(37,0,[132.21,132.21],[139.24,138.18])
anchors.unshift([0,0])
anchors.push([duration,duration])
function audioTime(key){
 const i=anchors.findLastIndex(([a])=>a<=key)
 const [a,start]=anchors[i], [b,end]=anchors[i+1]
 return mix(start,end,(key-a)/(b-a))
}
for(const shot of shots){
 shot.key=shot.time
 shot.time=audioTime(shot.key)
}
function render(time,hide=false){
 const seconds=Math.min(duration,Math.max(0,time))
 off=hide
 idx=shots.findLastIndex(s=>s.time<=seconds)
 const shot=shots[idx],next=shots[idx+1]
 u=clamp((seconds-shot.time)/((next?.time??duration)-shot.time))
 q=u*((next?.key??duration)-shot.key)
 t=shot.key+q
 // Transients and lettering follow the actual audio, even during retimed shots.
 const i=floor(seconds*60+1e-6)
 hit=0;for(let n=0;n<8;n++)hit=max(hit,(attacks[i-n]||0)*.01*(1-n/8))
 const key=lyrics.findLast(l=>l[0]<=seconds)||[0,'']
 line=key[1];age=seconds-key[0]
 c.save();c.lineJoin='round';c.lineCap='round';c.scale(c.canvas.width/1280,c.canvas.height/720)
 bg(ink);shot.draw()
 stamp('print')
 c.restore()
 return shot.name
}
return {render,shots,duration,poster:audioTime(4.34)}
}
