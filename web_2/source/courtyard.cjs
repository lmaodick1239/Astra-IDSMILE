// Local expression cleanup on a copy of the restored train profile.
// Coordinates are measured on a 3× crop starting at (150,370).
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas')
const fs=require('node:fs')
process.chdir(__dirname+'/..')
async function make(){
 const portrait=await loadImage('assets/cels-hd/hush.png')
 const out=createCanvas(portrait.width,portrait.height),c=out.getContext('2d')
 c.drawImage(portrait,0,0)
 const detail=createCanvas(900,900),d=detail.getContext('2d')
 d.drawImage(portrait,150,370,300,300,0,0,900,900)
 function fill(path,color){d.fillStyle=color;d.fill(new Path2D(path))}
 function grad(x,y,X,Y,...colors){
  const g=d.createLinearGradient(x,y,X,Y)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
  return g
 }
 // Remove the downward crease, following the original fringe contours.
 fill('M91 187 L154 177 L175 221 L148 241 L95 225Z','#fff2e4')
 fill('M95 194L117 195L107 223L95 223Z','#f8dbd5')
 fill('M302 147 L334 139 L350 211 L338 216 L307 192 Z','#fee5de')
 fill('M315 130 L371 156 L383 219 L358 220 L320 190Z','#fbe0db')
 fill('M377 163 L403 142 L429 199 L402 208 Z','#fbe3db')
 fill('M401 170 L546 136 L574 163 L422 210Z',grad(404,165,552,175,'#fff0e0','#fff4e3'))
 fill('M547 130 L576 118 L602 151 L569 147Z','#fbdcd7')
 fill('M584 111 L612 112 L670 160 L606 149Z','#fff1e4')
 fill('M626 110L660 85L687 119L658 133Z','#f4d0cd')
 fill('M320 138Q360 179 402 187L370 195Z','#fbe1dc')
 fill('M360 121Q372 189 403 257L410 260Q383 197 367 120Z','#522736')
 fill('M391 86Q400 173 428 227Q402 149 398 86Z','#733b44')
 fill('M494 75Q543 155 635 220Q543 146 501 74Z','#421b2b')
 fill('M545 51Q577 160 632 218Q584 151 552 53Z','#492130')
 fill('M580 75Q674 182 799 240Q666 172 586 70Z','#4b1e30')
 // Soft arches, with the inner ends lifted away from the upper lids.
 fill('M90 180Q130 151 153 159Q160 162 156 170Q120 167 90 180Z','#844451')
 fill('M329 141Q439 95 552 113Q609 121 659 145Q517 103 367 147Q338 155 329 141Z','#824355')
 fill('M348 140Q437 109 527 115Q452 114 348 144Z','#d68d8e')
 // Catchlight, cheek warmth and a small closed smile.
 const color=d.createRadialGradient(592,537,2,592,537,172)
 color.addColorStop(0,'#ff879847');color.addColorStop(1,'#ff8c9b00')
 d.save();d.translate(0,280);d.scale(1,.48);d.fillStyle=color;d.fillRect(400,345,350,365);d.restore()
 for(let i=0;i<4;i++){
  const x=544+i*23
  fill('M'+x+' 511l-12 35 5 0 11 -34Z','#e790908c')
 }
 fill('M546 413 Q567 397 565 415 Q558 431 546 426Z','#fff5ee')
 fill('M269 757L433 749L456 820L299 836L270 793Z',grad(270,785,454,785,'#fff2e0','#fff3e1'))
 fill('M282 782 Q363 803 452 742 Q411 787 351 794 Q312 796 282 782Z','#502236')
 fill('M313 802 Q345 809 371 801 Q342 818 313 802Z','#eab0a4')
 c.imageSmoothingQuality='high'
 c.drawImage(detail,0,0,900,900,150,370,300,300)
 const full=out.toBuffer('image/png')
 fs.writeFileSync('assets/cels-hd/courtyard.png',full)
 const small=createCanvas(out.width/2,out.height/2),s=small.getContext('2d')
 function half(name){
  s.clearRect(0,0,small.width,small.height)
  s.imageSmoothingQuality='high'
  s.drawImage(out,0,0,small.width,small.height)
  fs.writeFileSync('assets/cels/'+name+'.png',small.toBuffer('image/png'))
 }
 half('courtyard')
 // A separate bashful expression. Draw lowered lashes around the bridge of
 // the nose, lift the outer cheek and tuck the smile at the far corner.
 c.save();c.translate(100,300)
 function cel(path,color){c.fillStyle=color;c.fill(new Path2D(path))}
 cel('M180 179 Q211 139 263 141 Q287 153 315 154 L315 197 Q288 269 195 242Z','#fff3e2')
 cel('M185 214 Q243 233 300 209 L289 262 Q242 285 186 271Z','#fff3e2')
 cel('M276 147 L288 146 L300 151 L302 153 L273 155Z','#fff3e2')
 cel('M313 162L317 163L317 174L312 178Z','#fff1df')
 cel('M252 134 Q274 159 312 155 Q273 151 255 132Z','#451f32')
 cel('M73 174 L84 169 L101 166 L129 177 L145 216 L125 234 L118 229 L104 198 L93 179Z','#fff2e2')
 cel('M88 180 L99 187 L113 226 L118 231 L102 227 L87 187Z','#ffede1')
 cel('M77 181 L97 175 L122 213 L117 233 L96 216Z','#f6d0cb')
 cel('M82 177 Q91 168 105 177 L129 209 L121 225 L109 225 L93 191Z','#fff2e2')
 cel('M191 181 Q233 165 278 175 Q245 162 191 181Z','#d39691')
 cel('M197 193Q250 208 294 180 Q281 183 274 179 Q250 191 197 193Z','#e9aeaa')
 cel('M194 190 Q236 199 285 176 L301 171 L291 182 L304 180 Q291 186 281 187 L287 191 L273 189 Q238 204 194 190Z','#451f32')
 cel('M208 196 Q250 202 281 184 Q255 205 208 196Z','#8c4e5a')
 cel('M73 162 Q82 207 111 228 Q85 201 73 162Z','#522736')
 cel('M79 177 Q95 192 105 218 L119 231 Q110 197 104 189Z','#f9ddd6')
 cel('M103 207Q115 222 123 231L116 232Z','#fff3e2')
 cel('M104 217Q114 226 123 232L117 231Z','#522736')
 cel('M85 179 Q98 181 119 201 Q100 189 94 189 L87 192 L90 187 L79 181 L89 183Z','#491f31')
 cel('M132 304 L207 307 L211 344 L140 341Z','#fff3e1')
 cel('M145 325 Q166 335 186 316 Q172 337 145 325Z','#522637')
 cel('M153 334 Q161 336 168 333 Q163 338 153 334Z','#eba9a3')
 const blush=c.createRadialGradient(236,235,1,236,235,56)
 blush.addColorStop(0,'#f5829150');blush.addColorStop(1,'#ff809000')
 c.fillStyle=blush;c.fillRect(179,178,114,114)
 for(let i=0;i<4;i++){
  const x=220+8*i
  cel('M'+x+' 229l-4 12 1.5 0 4 -12Z','#d97479aa')
 }
 c.restore()
 fs.writeFileSync('assets/cels-hd/shy.png',out.toBuffer('image/png'))
 half('shy')
}
make().catch(e=>{console.error(e);process.exitCode=1})
