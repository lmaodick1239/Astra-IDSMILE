// Engraved backgrounds for Secret Distance. All silhouettes, veins, windows and blossoms
// are authored here. Render the dense line work once, then move the planes independently.
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const fs=require('node:fs')
process.chdir(__dirname+'/..')
let c,canvas,S=1.4,seed=61
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const range=(a,b)=>a+(b-a)*random()
const {PI,sin,cos,abs}=Math
const ink='#221a32',plum='#462441',rose='#ec6183',dark='#19172f',amber='#fabc74',sun='#fff0ca',gold='#efbe89',denim='#403a67',lilac='#8981ac'
const exported=[]
function make(name,w,h,fn,scale=S){
 exported.push(name)
 if(process.argv[2]&&process.argv[2]!==name)return
 seed=6123
 canvas=createCanvas(Math.round(w*scale),Math.round(h*scale));c=canvas.getContext('2d')
 c.scale(scale,scale);c.lineJoin='round';c.lineCap='round'
 fn(w,h);fs.writeFileSync('assets/world/'+name+'.png',canvas.toBuffer('image/png'))
}
function apply(p,f,s,d=1){if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=d;c.stroke(p)}}
const shape=(d,...a)=>apply(new Path2D(d),...a)
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(col,d,...v){let p=new Path2D();p.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)p.lineTo(v[i],v[i+1]);apply(p,null,col,d)}
function pt(x,y,r,k,col){let p=new Path2D();p.ellipse(x,y,r,k,0,0,PI*2);apply(p,col)}
function tr(x,y,s,a,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()}
const stops=(g,cols)=>{cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
const shade=(y,h,...cols)=>stops(c.createLinearGradient(0,y,0,h),cols)
function glow(x,y,r,col){
 let g=stops(c.createRadialGradient(x,y,0,x,y,r),[col,col.slice(0,7)+'00']);box(x-r,y-r,r*2,r*2,g)
}
function blossom(x,y,s,col,core,detail){
 tr(x,y,s,random()*6,()=>{
 for(let j=0;j<5;j++){
 c.rotate(2*PI/5)
 shape('M0 0 Q-11 -9 -3 -16L0 -14 2 -17Q12 -10 0 0',col)
 if(detail)line(core,.5,0,0,0,-8)
 }
 pt(0,0,2.4,2.4,core)
 if(detail)for(let i=0;i<7;i++)pt(4*sin(i*.9),4*cos(i*.9),.8,.8,sun)
 })
}
function bough(x,y,s,a,far=false){
 const bark=far?'#824361':ink
 tr(x,y,s,a,()=>{
 shape('M-36 43 C51 1 105 -5 155 -4 Q245 -15 305 -63 Q333 -91 385 -92 Q460 -89 523 -161 Q468 -77 390 -80 Q333 -72 314 -42 Q200 16 158 14 Q30 15 -9 75Z',bark)
 shape('M0 51 Q80 3 163 2 Q265 -16 321 -62 Q259 -11 144 9Z','#e880794d')
 for(let i=0;i<14;i++){
 let X=39+i*29,Y=(X<140?21-X*.19:5-(X-140)*.36)
 let dx=range(43,143),dy=range(-158,64)
 line(bark,range(1.2,6),X,Y,X+dx*.43,Y+dy*.26,X+dx*.75,Y+dy*.91,X+dx,Y+dy)
 for(let k=0;k<4;k++){
 let bx=X+dx*.66+range(-50,83),by=Y+dy+range(-49,33)
 line(bark,1.5,X+dx*.72,Y+dy*.79,bx,by)
 let r=range(12,48)
 for(let m=0;m<22;m++){
 let px=bx+range(-r,r),py=by+range(-r*.64,r*.64)
 let tone=m<8?'#b24b70':m<15?'#ed84a1':'#ffc5ca'
 if(far)tone=['#df7190','#e895a9','#ffcbc9'][m%3]
 pt(px,py,range(5,19),range(3,12),tone)
 }
 for(let m=0;m<14;m++)blossom(bx+range(-r,r),by+range(-r,r*.32),range(.27,.88),m%3?'#ffe1d6':'#fff0d5',rose,!far)
 }
 }
 })
}
make('cherry',1664,1104,()=>{
 // Boughs extend above the design origin. Keep transparent margins around
 // the entire tree and use the root at (816, 1032) as the camera anchor.
 c.translate(32,184)
 for(let i=0;i<11;i++){
 let l=i%2?1:-1
 c.save();c.translate(762,478-i*17);c.scale(l,1)
 bough(0,0,range(.71,1.39),range(-.62,.26),true)
 c.restore()
 }
 shape('M597 848 Q733 799 729 709 C715 616 764 555 693 445 Q664 402 537 313 L485 197 Q548 312 688 341 Q649 259 661 144 Q684 289 778 357 Q833 262 941 234 L1019 104 Q966 241 892 288 Q837 331 816 411 Q885 381 1012 373 L1156 255 Q1096 354 1012 394 Q884 440 835 511 Q808 552 824 602 C841 673 762 750 898 824 L1022 848 Q856 840 783 815 L696 846Z',ink)
 shape('M760 813 Q785 736 775 681 Q817 590 772 498 Q889 431 976 408 Q769 513 817 624 Q780 760 885 825Z','#793653')
 shape('M636 843 Q746 792 738 727 C728 632 767 550 701 450 L563 329 Q750 418 761 540 L767 645 746 762Z','#d46571')
 for(let i=0;i<40;i++){let x=range(743,820),y=range(410,792);line('#ffd1a734',range(.5,2.5),x,y,x-6,y+24,x-3,y+46)}
 c.save();c.translate(780,415);c.scale(-1,1);bough(0,0,1.32,.03);c.restore()
 bough(760,390,1.2,-.17)
 bough(692,338,.86,-.59)
 for(let j=0;j<250;j++){let x=range(0,1590);pt(x,range(838,866),range(1,5),range(1,2),'#ffe5d6')}
},1.5)
make('canopy',1600,550,()=>{
 for(let j=0;j<6;j++)bough(j*301-200,range(94,177),range(.88,1.41),range(.18,.6))
 for(let j=0;j<4;j++)bough(9+j*389,range(122,236),.74,range(.14,.37))
})
function mountain(y,amp,fill){
 let p=new Path2D();p.moveTo(-10,900)
 for(let x=-5;x<1670;x+=6)p.lineTo(x,y+amp*(sin(x*.004)+.28*cos(x*.017)) +range(-9,7))
 p.lineTo(1700,900);apply(p,fill)
}
function clouds(h,col){
 for(let i=0;i<42;i++){
 let x=range(-200,1600),y=range(0,h)
 for(let j=0;j<15;j++)pt(x+range(-160,120),y+range(-7,7),range(12,88),range(1,8),col)
 }
}
make('springSky',1600,900,()=>{
 box(0,0,1600,900,shade(0,740,'#5a669e','#ffa5a0','#fff0bb'))
 glow(1130,339,511,'#ffe794a4');pt(1130,339,128,128,'#fff3c9')
 clouds(433,'#ffefd321')
 mountain(463,84,'#c87d86');mountain(528,49,'#985577');mountain(583,36,'#67355d')
 box(0,696,1600,212,shade(696,900,'#e58e89','#77385b','#38203f'))
 for(let i=0;i<510;i++){let x=range(0,1600),y=range(713,898);pt(x,y,range(1,16),range(.4,2.1),i%3?pinkish():'#ffc5a977')}
 function pinkish(){return '#ffdcda87'}
})
function schoolBlock(x,y,w,floors){
 box(x,y,w,136*floors,shade(y,y+136*floors,'#995065','#e38c78','#693851'))
 box(x-16,y-9,w+32,16,plum)
 for(let i=0;i<floors;i++){
 let Y=y+i*136+15
 for(let z=x+14;z<x+w-68;z+=79){
 box(z,Y,68,89,ink);box(z+4,Y+4,60,80,shade(Y,Y+89,denim,'#b5697f'))
 box(z+4,Y+4,60,16,random()>.52?'#eba278':'#c28790')
 box(z+32,Y,4,87,plum);box(z,Y+19,68,4,plum)
 if(random()>.36)line('#ffeed960',4,z+5,Y+80,z+57,Y+27)
 box(z-3,Y+89,75,5,'#f7bb8c')
 }
 box(x-9,Y+106,w+18,8,plum);box(x-9,Y+106,w+18,2,amber)
 }
}
make('school',1600,900,()=>{
 schoolBlock(810,283,820,3);schoolBlock(-57,378,903,2)
 schoolBlock(1069,123,210,1)
 for(let j=0;j<47;j++){box(808+j*18,235,3,45,ink);box(-6+j*18,331,3,40,ink)}
 box(796,237,853,4,ink);box(-6,328,848,5,ink)
 pt(1175,186,43,43,ink);pt(1175,186,37,37,sun)
 for(let j=0;j<12;j++){let a=j*PI/6;line(ink,2,1175+29*cos(a),186+29*sin(a),1175+34*cos(a),186+34*sin(a))}
 line(plum,4,1149,186,1175,186,1190,203)
 for(let j=0;j<520;j++)pt(range(-10,1600),range(636,694),range(8,32),range(18,49),['#452044','#683657','#87435e'][j%3])
 box(0,687,1600,15,plum);box(0,701,1600,4,amber)
})

make('city',1920,720,()=>{
 box(0,0,1920,720,shade(0,655,'#272c59','#6f4984','#e97783','#ffc291'))
 clouds(423,'#ffe4db14')
 glow(1326,267,430,'#ffb28795');pt(1326,267,97,97,'#ffe1aa')
 for(let j=0;j<3;j++){
 let x=-22
 while(x<1920){
 let y=range(250,475)+66*j,w=range(19,88),f=['#925384','#65406f','#422b56'][j]
 box(x,y,w,730-y,f);box(x-1,y,w+2,3,'#ffada1')
 if(random()>.65)line(f,1,x+12,y,x+12,y-62)
 for(let k=0;k<23;k++)if(random()<.5)box(x+3,y+8+13*k,w*.73,3,random()>.7?amber:'#ffc78338')
 x+=w+range(.5,3)
 }
 }
})
make('houses',1600,720,()=>{
 for(let x=-1;x<1600;x+=100){
 let y=range(272,512)
 box(x,y,101,725-y,dark)
 box(x-2,y-12,104,11,plum)
 box(x+12,y-29,35,19,ink)
 for(let j=0;j<20;j++){
 let Y=y+26*j+4
 for(let k=0;k<5;k++)box(x+4+19*k,Y,14,13,[sun,amber,'#6e4970',denim,ink,ink,ink][Math.floor(random()*7)])
 line('#63415c',1,x,Y+17,x+102,Y+17)
 }
 for(let j=0;j<6;j++)line(ink,2,x+j*20,y-11,x+j*20,y-30)
 line(ink,2,x,y-29,x+100,y-29)
 }
},1)
make('crossing',1600,900,()=>{
 box(0,0,1600,900,shade(0,760,dark,denim,'#964766'))
 for(let j=0;j<3;j++){
 for(let i=0;i<16;i++){
 let x=i*112-60+j*33,y=range(-46,335)+j*101
 if(j>0&&x>517&&x<1000)continue
 box(x,y,116,600,[denim,plum,dark][j]);box(x+3,y+6,4,577,'#916887')
 for(let k=0;k<24;k++){
 for(let l=0;l<5;l++){
 let X=x+l*20+13,Y=y+23*k+12
 box(X,Y,13,16,random()>.67?[amber,'#acbce2','#f38099'][j]:'#382848')
 box(X+8,Y,1,16,ink)
 }}
 if(j>0){
 let col=[rose,'#8b9bdd',amber][i%3],h=range(70,136)
 box(x+4,y-9,47,h,col);glow(x+33,y+45,104,col+'70')
 for(let n=1;n<4;n++)line(sun,2,x+14,y+25*n,x+36,y+25*n)
 }
 }
 }
 box(0,563,1600,337,shade(563,900,ink,denim,plum))
 for(let j=0;j<18;j++){
 let x=j*113-108,xx=(x-800)*1.72+800
 shape('M'+x+' 584 h64 L'+(xx+111)+' 942 h-111Z','#a7839a')
 }
 for(let j=0;j<680;j++){
 let x=range(0,1600),y=range(598,899)
 line(j%2?'#ffc1b343':'#47264949',range(1,7),x,y,x+range(7,64),y)
 }
 for(let j=0;j<123;j++){
 let x=range(3,1597),y=range(527,591),r=range(1,6)
 glow(x,y,r*7,j%2?'#ff9e9280':'#b7b3fc92');pt(x,y,r,r*.85,sun)
 }
})
make('forest',1600,900,()=>{
 box(0,0,1600,900,shade(0,900,'#456080','#fba29c','#60385b'))
 glow(866,442,635,'#ffe6a3ab')
 for(let j=0;j<4;j++){
 for(let i=0;i<54;i++){
 let x=range(-100,1660),y=range(460,825),dx=range(-88,88)
 if(abs(x-815)<j*98)continue
 let col=['#ac7384','#754362','#432944',dark][j],w=range(4,13)*(.9+j*.52)
 shape('M'+x+' '+y+' l'+dx+' -890 h'+(w*.61)+' L'+(x+w)+' '+y+'Z',col)
 line('#ffb9946a',1.6,x+w,y,x+dx+w*.61,y-890)
 for(let k=0;k<7;k++){
 let d=range(10,764),X=x+dx*d/890,Y=y-d
 let ex=X+range(-84,84),ey=Y-range(30,98)
 line(col,3,X,Y,ex,ey)
 for(let n=0;n<12;n++)pt(ex+range(-36,36),ey+range(-26,26),range(4,21),range(3,12),col)
 }
 }
 }
 for(let i=0;i<16;i++){
 let y=593+i*i*1.19,w=153+i*i*2.07
 box(800-w,y,w*2,6+i*3,ink);box(800-w,y,w*2,1+i*.43,'#ce8083')
 }
})
make('print',1280,720,()=>{
 let pixels=c.createImageData(1280,720)
 for(let i=0;i<pixels.data.length;i+=4){
 let k=random()>.51?255:0
 pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=k
 pixels.data[i+3]=Math.floor(random()*11)
 }
 c.putImageData(pixels,0,0)
 for(let i=0;i<2000;i++){
 let x=random()*1280,y=random()*720
 line('#ffefdc12',.6,x,y,x+range(1,9),y+range(-4,4))
 }
},1)
fs.writeFileSync('web/world.js','globalThis.IDWorld='+JSON.stringify(exported))

