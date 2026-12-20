# IDSMILE · The Unfinished Filmstrip Implementation Plan

**Status** · Implemented and reviewed in `Astra_2/web_2` on 2026-12-20. The original `Astra_2/final` remains unchanged. The checked tasks below record the completed sequence and release checks.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the butterfly with an unfinished filmstrip that lets us see Mizuki choose which parts of the day to show and leave a place for next spring.

**Architecture:** Keep the existing 84-shot Canvas 2D film and its shared browser and export renderer. Extend the negative, photograph and ribbon drawings in `web/film.js`, then use the same geometry for drawing and review. Prove the bridge and ending together before changing the opening.

**Tech Stack:** JavaScript, Canvas 2D, Node 24, `@napi-rs/canvas@0.1.80`, Python 3, NumPy, Pillow, FFmpeg with libx264, ffprobe and Chromium with `playwright-core`.

## Global Constraints

- Work in `Astra_2/web_2`. All commands and implementation paths below start there. Preserve `Astra_2/final` as the original release. No EXE, external asset requests or new runtime dependencies.
- Preserve the supplied FLAC, `assets/1-02 アイディスマイル.lrc`, the 45 supplied cues, the instrumental marker at 2:06.61, the 84 cuts and the 180.631474-second audio clock.
- Compose in 1280 × 720 design coordinates. Target 60 drawings per second on the web. Export 10,838 frames at 1920 × 1080, 60/1 fps, H.264 BT.709 with AAC audio.
- Keep the existing 2× portrait sources, filtered reductions, face landmarks, locked aspect ratios, character visibility toggle, full cherry crown and corrected clocks.
- Keep each provider request below 50 MB. The local movie can be larger. No media needs to leave this machine for this revision.
- This document records the implementation and its review. The original release remains unchanged. The filmstrip revision and its published previews are in `Astra_2/web_2`.

---

## What the audience should understand

**Mizuki can edit a smile. She can’t edit next spring into existence.**

The mystery tour is easy to propose. The next invitation catches in her throat. The school gate photograph shows why she wants another day together. At the editing desk we see her keep just the smiling part of a shot. The train window shows what the crop left out. At the end she keeps all four people in the film and leaves the next exposure open.

| First read | Second read | Last read |
| --- | --- | --- |
| Four coloured marks on the tour ticket become the edge of a filmstrip beside **ID**. | Four portrait frames feed satin strands into one developing school photograph. The film advances one exposure too far. | The camera backs away from the cropped smile. Four portraits remain together. One more length of film catches the light, still blank. |

**The empty space belongs to the future.** All four friends must be visible before the audience discovers it. Give the empty exposure plain, warm, translucent film stock with a diagonal reflection and no character colour. Keep its size and perforations identical to the neighbouring frames. Avoid a black void, central dot, eye, button, four-lobed silhouette or floating mascot.

**First visual review** · Compare **1:50.45**, **1:55.95** and **2:51.93**. Those three frames should show how four people made one memory and why the next space is still open. Review the two passages in motion before carrying the motif back to the title.

| Film order | Person | Existing ink | Visual cue |
| --- | --- | --- | --- |
| 1 | Kanade | `K` · `#BB6588` | Rose-red edge and a short note stem |
| 2 | Mafuyu | `F` · `#8889CC` | Lavender edge and parallel rules |
| 3 | Ena | `E` · `#CCAA87` | Ochre edge and a pencil slash |
| 4 | Mizuki | `M` · `#E4A8CA` | Pale pink edge and a folded corner |

Keep the existing `dyes=[K,F,E,M]` order throughout. Satin moves when a hand, a pull or a splice puts it under tension. Cherry petals move with the air. Four undated return tickets carry the question into the end card. Keep the illustrated school, city, train glass and textured desk visible. A moving shadow or a reflected edge should tell us what moved.

### Shot map

Numbers are one-based. Times are playback positions from the [shot list](../../../STORYBOARD.md). The code uses a separate choreography clock. The source has **14 calls** to `butterfly()` plus its declaration. A–N trace every call, including the shared memory drawing. The other rows carry the story across cuts.

| Audio time | Shots · source landmark | Change on screen |
| --- | --- | --- |
| 0:00.72, 0:02.63 | 02, 04 · A–B · ticket and `hero()` | Four ink tabs register along the ticket’s short edge. Match their spacing beside **ID**. One short strip catches a sliver of light before **SMILE** settles. |
| 0:13.93–0:17.14 | 09–10 · `filmstrip()`, Identity | The existing AMIA strip accelerates into the diagonal portrait cuts. Match a perforation to the first cut. Preserve the lettering. |
| 0:20.04–0:24.22 | 12–13 · C · `meet()` | Two reflected bands pass **behind** the faces. A glint crosses the canopy as their eye lines meet. Leave the air between them open for the FACE TO FACE hit. |
| 0:38.00–0:41.47 | 22–23 · D–E · `springRevelation()`, The tree outside | Window shutters double as the edges of a projector gate. They clear the picture. A petal crosses the seam into a clean wide view of the tree. Save the full colour change for shot 26. |
| 0:55.53–1:01.00 | 31–32 · F · `nextYear()` | As the unfinished invitation recedes, four ticket stubs fan out below it. Their date rules remain empty. Let the last one hesitate. |
| 1:04.23–1:11.02 | 34–36 · `pullCord()`, `tied()` | Keep the single, continuous ribbon and its changing tension. Reserve the four-colour interlace for the editing desk. |
| 1:42.65–1:47.98 | 49–50 · G · A hand reaches out | A loose negative touches the fingertip, flexes once and slips away. Its perforations line up with the next bar of notes. |
| 1:47.98–1:52.24 | 51–52 · `strip()`, `weavePrint()` | On 縫い合わせて, butt two film ends together and draw a narrow gold splice. On 編み合わせて, four coloured ribbons travel from four portraits to the print. The photo appears only after contact. |
| 1:52.24–1:58.32 | 53–55 · H · `exposeFrame()` case 5 | Develop the group photo, advance to an unexposed frame, then match its corners to the narrowing crop on 笑って. Show the loss of context in the next reflection. |
| 1:58.32–2:08.71 | 56–60 · reflection, `nightCall()` | Preserve the paired expressions and continuous flower → four friends → clock movement. Give the edit time to register. |
| 2:08.71, 2:12.21–2:18.18 | 61, 66–67 · I–J · tunnel, `railFlight()` | Tunnel lights become paired perforations. Railway sleepers carry the rhythm toward the vanishing point. The edges straighten into the existing row of photographs. |
| 2:29.14–2:33.35 | 73–74 · K–L · crossing | Two print edges nearly touch on ままじゃ. The pedestrian stripes then open in staggered bands onto the schoolyard. Petals cross the boundary before the cut to the four friends. |
| 2:49.16–2:55.71 | 81–82 · M–N · The next frame, A little room | Pull out from Mizuki’s smile to the four intact portraits and one unused exposure. Cut to the original wide schoolyard on a shared horizontal edge. Let the tree and friends hold the screen. |
| 2:55.71–3:00.63 | 83–84 · `question(true)`, Maybe next spring | Keep the 居／痛 flip. Return the four undated stubs above また来年も… with the existing credits and fade. No stamped date or spoken answer. |

Keep the three 共鳴らせたなら responses distinct. Piano keys set off blossoms, train straps answer in sequence, then the four voices sound together. Keep the pink umbrella moving against the crowd at MINORITY and Ena’s umbrella beside it on the return. Those scenes already tell the story without a film border.

## File map

| Path | Responsibility during implementation |
| --- | --- |
| `web/film.js` | All new drawing, motion, shared dimensions and audit points. Use local helpers inside `Mirrorline`. |
| `source/review.cjs` | Retire wing-specific observations. Check real strip edges, fingertip contact, the blank hold and final frame spacing. Retain existing eye, seat, text and tree checks. |
| `source/playback.cjs` | Rename shot selectors and screenshot labels. Test the new frame in motion, on seek and with characters hidden. |
| `web/index.html`, `web/style.css`, `assets/poster.svg` | Refresh the player, download and cover references together. Keep the current redirect and audio-driven player. |
| `source/previews.py`, `source/check_web.py` | Produce the new detail sheet and reel. Verify the exact release format and the current cover references. |
| `DESIGN_SPEC.md`, `MOTIF_BRAINSTORM.md`, `REPO_LESSONS.md`, `FLOW_PROMPTS.md`, `README.md`, `review/QA.md` | Align story, art usage, links and measured results with the finished cut. |
| `STORYBOARD.md`, `assets/cover.png`, `review/shots.jpg`, `review/*.mp4`, `review/*.jpg`, `IDSMILE.mp4`, `PACKAGE_SIZE.txt` | Generated outputs. Rebuild from the verified renderer and decoded movie. |

Start with [the story and design notes](../../../DESIGN_SPEC.md), [motion studies](../../../REPO_LESSONS.md), [current contact sheet](../../../review/shots.jpg) and [current QA](../../../review/QA.md). The scene anchors below refer to the original [film.js](../../../web/film.js). Use the function and shot names after line numbers shift.

## Implementation sequence

### Task 1 — Establish a baseline and make the missing photograph visible

**Files** · `web/film.js` lines 1591–1770 and `source/review.cjs` lines 14–46, geometry summary. Test with `source/timing.cjs`, `source/pacing.cjs` and `source/review.cjs`.

**Interface** · Keep `exposeFrame(x,y,w,h,index,clock)` and `strip(x,y,length,scale,angle,firstIndex)` callable as they are. Add `filmBay(cx,cy,draw)` for a centred 292 × 176 exposure with a 307-unit pitch, and `unexposed()` for an empty 600 × 362 source. All draw into the active canvas and return nothing.

- [x] **Prepare local tools and a proof directory.** Use the current Node environment if both modules resolve. Otherwise install the two build dependencies locally. Keep the same shell for later commands.

```bash
node -e "require.resolve('@napi-rs/canvas'); require.resolve('playwright-core')" ||
  npm install --no-save --no-package-lock @napi-rs/canvas@0.1.80 playwright-core
python3 -c 'import numpy, PIL'
ffmpeg -version | head -1
ffprobe -version | head -1
work=$(mktemp -d "$PWD/.filmstrip-review.XXXXXX")
export work
df -h .
mkdir "$work/before-release"
cp -a IDSMILE.mp4 PACKAGE_SIZE.txt *.md web source review "$work/before-release/"
cp -a assets/cover.png assets/poster.svg "$work/before-release/"
node source/timing.cjs
node source/pacing.cjs
node source/review.cjs frames "$work/before" 3.62,23.30,39.10,58.86,104.60,109.61,111.19,115.95,129.10,133.45,151.95,171.93 416 3
```

- [x] **Record the cut map before editing.** Use the command below once now and again after Task 4. It reads the public shot metadata without rendering or regenerating any outputs. The second run must compare equal.

```bash
node <<'JS'
require('./web/score.js')
require('./web/film.js')
const fs = require('node:fs'), assert = require('node:assert/strict')
const mv = Mirrorline(null, {}, class {})
assert.equal(mv.shots.length, 84)
assert.equal(mv.duration, 180.631474)
const data = JSON.stringify(mv.shots.map(({key,time}) => [key,time]))
const path = process.env.work + '/cuts.json'
if (fs.existsSync(path)) assert.equal(data, fs.readFileSync(path,'utf8'))
else fs.writeFileSync(path, data)
console.log(mv.shots.length, mv.poster, mv.duration)
JS
```

- [x] **Reproduce the missing-frame problem.** At 115.95 s the current strip centres image 3, the two-person portrait. In `source/review.cjs` declare `let blankFrames=0` next to the counters and add this branch inside `audit()`. Add the final assertion after the full geometry loop. Run `node source/review.cjs geometry` and expect a missing blank hold.

```js
if (label === 'blank centre' && time >= 115.65 && time < 116.32) {
  blankFrames++
  if (Math.hypot(abs[0][0]-640, abs[0][1]-337) > .25)
    errors.set('blank off centre', time)
}
// After the loop, for the full scan only
if (frameCount === 10838 && blankFrames !== 41)
  errors.set('missing blank hold', blankFrames)
```

- [x] **Draw one empty exposure.** Replace case 5 with `case 5: unexposed(); break` inside the existing crop and pose. Keep cases 0–4 intact. Use this local primitive for both the strip and the final five bays. Keep the paper border in one place per draw.

```js
const pitch=307, bayW=292, bayH=176
function filmBay(cx,cy,draw) {
  pose(cx,cy,1,()=>crop(-bayW/2,-bayH/2,bayW,bayH,draw))
  frame(cx-bayW/2,cy-bayH/2,bayW,bayH,paper,2)
}
function unexposed() {
  box(-305,-185,610,370,'#88535c')
  poly('#ffe6ba20',-275,185,-112,-185,-22,-185,-185,185)
  stroke('#f8cdad78',3,-274,150,-172,150)
  check('blank centre',[0,0])
}
```

- [x] **Land the strip on the correct image.** In “One photograph missing” replace the old `x` and `strip` call with the two lines below. Match the gold locator to the same 1.39 scale and −0.08 rotation. Let its four corners continue into `cropMarks()` on the cut to 笑って. Keep the smile anchored with `rig('grin','mouth',x,y,s)`.

```js
const advance=enter(0,1.49)
strip(640+pitch*1.39*(1-advance),337,1710,1.39,-.08,5)
```

- [x] **Separate the two actions at the desk.** In shot 51 finish the strip rotation before the gold splice starts. Use the actual inner endpoints of the two `strip()` transforms for the check below. In shot 52 keep the four portrait leads and over-under crossings, replace the round sockets with short flat tabs, and remove the flower covering their junction. Rename the shot `Four threads, one photograph`. Drive the reveal from the same travel interval as the last strand. Replace the dim, pre-exposed image under the moving mask with opaque warm stock until the ribbons arrive. Keep the existing masked call to `exposeFrame()` so the image develops across the four bands.

```js
// In shot 51, use the same centre and angle for drawing and the two seam points.
const gap=203*(1-enter(.02,.84)), turn=.09*(1-enter(0,.86))
const seam=[]
for (const j of [-1,1]) {
  const cx=640+j*(460.5+gap), angle=j*turn
  strip(cx,321,921,1,angle,j===1?4:1)
  seam.push([cx-j*460.5*cos(angle),321-j*460.5*sin(angle)])
}
if (q>=.93) check('splice',...seam)
// In weavePrint(), keep travel=ease((t-111.49)/.94).
const developed=travel===1 ? at(112.43,.73) : 0
```

- [x] **Check the join.** Increment a new `splices` counter for `label==='splice'`. Fail if the transformed endpoints differ by more than 0.25 design pixels or the full scan has zero splices. Retain the old wing checks until Task 2 replaces the finale.

```js
// In audit(), with let splices=0 next to the other counters
if (label==='splice') {
  splices++
  if (Math.hypot(abs[0][0]-abs[1][0],abs[0][1]-abs[1][1])>.25)
    errors.set('open splice',time)
}
// After the loop
if (frameCount===10838 && !splices) errors.set('missing splice',true)
```

```bash
node --check web/film.js
node source/review.cjs geometry
node source/review.cjs frames "$work/bridge" 107.99,109.12,110.45,111.18,111.45,112.52,114.08,115.65,115.95,116.31,116.35,117.60 480 3
```

**Review gate** · The first join reads as two film ends meeting. The second reads as four people making one picture. At 115.95 s the blank sits squarely in the locator, with pictures on either side. At 117.60 s the smile is a deliberate crop. The full scan reports 41 centred samples in the specified hold and no geometry issues.

### Task 2 — Prove the ending against the bridge

**Files** · `web/film.js` lines 2098–2131, `source/review.cjs` and `source/playback.cjs` lines 84 and 151–157.

**Interface** · Replace `mend()` with `nextFrame()` at choreography key 170.16. Use `filmBay(cx,cy,draw)` from Task 1. The new shot name is `The next frame`. The selector must land on frame 10150 at 60 fps.

- [x] **Set a failing test for the last strip.** Replace the `hole` and `thread` branches and the old `holes` requirement in `source/review.cjs`. Declare `const holds=new Set()`. In `audit()` collect the five centres in one observation. Check the hold at the end of the pullback.

```js
if (label==='final bays') {
  const xs=abs.map(p=>p[0])
  if (xs.length!==5 || xs.some((x,i)=>Math.abs(x-(640+(i-2)*307*.72))>.25)
      || abs.some(([,y])=>Math.abs(y-330)>.25))
    errors.set('final film alignment', time)
  if (time>=171.75 && time<172.29) holds.add(Math.round(time*60))
}
// After the loop
if (frameCount===10838 && holds.size!==33) errors.set('final hold', holds.size)
```

- [x] **Run** `node source/review.cjs geometry`. Expect `final hold` with zero samples. Replace the retired counter names in both the full-scan condition and the printed results. Keep the independent checks for `landing`, `pair`, `seat`, text and `whole cherry`.
- [x] **Build the pullback.** Begin on a close smile. Move the five exposures together on one strip. Place a soft shadow under the strip, punch rectangular perforations in both margins and give each portrait its narrow coloured edge. Keep the paper mask over the unused stock until all four portraits settle. Use this layout inside `nextFrame()`.

```js
desk()
const pull=ease((u-.04)/.60), reveal=ease((u-.64)/.17)
const s=mix(2.25,.72,pull), cx=640-pitch*s*(1-pull)
pose(cx,330,s,()=>{
  const centres=Array.from({length:5},(_,i)=>[(i-2)*pitch,0])
  const left=-2.5*pitch, width=(4+reveal)*pitch
  box(left+6,-115,width,244,'#120e244d')
  crop(left,-122,width,244,()=>{
    box(left,-122,5*pitch,244,ink)
    for (const y of [-111,101])
      for (let i=0;i<45;i++) box(left+6+i*34,y,19,10,paper)
    centres.forEach(([x,y],i)=>filmBay(x,y,()=>{
      if (i===4) return pose(0,0,bayW/600,unexposed)
      box(-146,-88,292,176,dyes[i])
      if (i===3) rig('grin','mouth',0,40*pull,mix(1.08,.68,pull)).draw()
      else face(cast[i],0,-10,.67)
      box(-146,77,292,11,dyes[i])
    }))
  })
  if (reveal===1) check('final bays',...centres)
})
caption('こうやって繋いで',170.16)
```

- [x] **Finish the cut.** Replace the flying object in “A little room” with a brief shadow of the film edge clearing the top of the schoolyard. Keep the existing courtyard pullback, group position, falling petals and いられるなら. Leave the group still visible as the shadow clears. Retain the split-flap question and end-card timing. Task 3 supplies the ticket callback.
- [x] **Update the browser test names now.** Replace both occurrences of the old shot 81 name, update the `--weave` list for shot 52 and change screenshot `patch` to `next-frame`. Test the precise seek with `assert(Math.abs(pos-10150/60)<.01)`.
- [x] **Compare the two reveals.** Run the checks and examine the last half-second of the desk shot at phone size as well as full resolution.

```bash
node source/review.cjs geometry
node source/review.cjs frames "$work/ending" 115.95,117.6,169.17,169.95,170.50,171.20,171.75,171.93,172.28,172.31,173.90,175.45 480 3
node source/render.cjs still 171.93 "$work/ending.png" 1920
node source/review.cjs frames "$work/first-read" 110.45,115.95,171.93 576 3
```

**Review gate** · Four distinct portraits are visible before the unexposed bay opens. The empty bay is clearly beyond Mizuki. The image in shot 82 reads as a memory of this spring. The 33 inspected frames keep all five centres aligned and the lyric clear.

- [x] **Watch the bridge and ending before proceeding.** Make two temporary motion proofs from the shared renderer, outside the published previews. Each should make sense with the sound muted. Check them again against the song in the player during Task 5.

```bash
for range in 6479:7100 10150:10838; do
  first=${range%:*}
  last=${range#*:}
  node source/render.cjs pipe "$first" "$last" 1280 |
    ffmpeg -v error -f rawvideo -pix_fmt rgba -s 1280x720 -framerate 60 -i - \
      -an -c:v libx264 -pix_fmt yuv420p -crf 17 "$work/proof-$first.mp4"
done
```

### Task 3 — Establish the motif without putting a strip over every scene

**Files** · `web/film.js` lines 626–656, 724–804, 1050–1084, 1214–1261 and 2124–2131. Test with `source/review.cjs` and `source/render.cjs`.

**Interface** · Add `returnStubs(x,y,scale,progress)` for four ticket faces and `edgeTabs(x,y,progress)` for four marks. Both use `dyes` and an eased progress from 0 to 1. Use `pose()` so the marks share the prop’s rotation.

- [x] **Capture the failure.** Review `$work/before.jpg` against rows A–F. The old title includes an insect, the canopy has a floating object between the faces and the first revealed tree has a dark disc over it.
- [x] **Make the ticket and title rhyme.** Draw the marks inside the ticket’s transform at local `(233,-75)`. Replace the title decoration with a slightly tilted 186 × 92 negative centred at local `(141,-131)`. A moving edge highlight must stay inside the negative. Keep the title, credits and portrait untouched.

```js
function edgeTabs(x,y,progress) {
  dyes.forEach((col,i)=>box(x,y+17*i,15*ease(4*progress-i),12,col))
}
function returnStubs(x,y,scale,progress) {
  pose(x,y,scale,()=>dyes.forEach((col,i)=>{
    const k=ease((progress-.09*i)/.73), dx=(i-1.5)*163
    pose(dx*k,9*(i%2)-27*(1-k),1,()=>{
      box(-73,-33,152,76,ink)
      box(-76,-38,152,76,paper)
      box(-76,-38,21,76,col)
      for (let j=0;j<5;j++) box(-49,-30+j*14,4,7,ink)
      stroke(plum,2,-31,14,58,14)
    },(i-1.5)*.06*k)
  }))
}
```

- [x] **Stage the two ticket appearances.** In shot 32 use `returnStubs(678,371,1.12,enter(.18,1.71))` as `nextYear()` recedes. In shot 84 use `returnStubs(640,174,.75,1)` before the title and fade. The four blank rules should remain legible without extending the end card.
- [x] **Keep the duet readable.** Align the last AMIA sprocket with the first Identity wedge. In `meet()`, after painting the backdrop and before drawing either face, sweep a pair of narrow warm bands across the canopy. Run them from the shared clock `t-21.07` so the move continues through the cut at 21.75 s. Remove C and retain the paired eye check.
- [x] **Open the window.** In `shutters(open)` add a narrow column of rectangular perforations on each moving inner edge. Remove the central disc, beading and D–E. A petal drawn in both shots from the same `t` crosses overhead, and the second shot gets a fully clear tree. Keep the existing chord and colour-development sequence.

```js
// Inside each shutter's local transform
for (let i=0;i<16;i++) box(4,13+46*i,7,23,paper2)
// After the shutters in 22 and above the group in 23
const drift=clamp((t-39.90)/2.31)
petal(316+588*drift,156-63*sin(PI*drift)+81*drift,1.08,t*2.6,petalPink)
```

- [x] **Inspect the typography and silhouettes.**

```bash
node source/review.cjs frames "$work/opening" 1.36,3.62,15.28,15.40,20.65,21.73,21.80,23.30,38.33,39.10,39.76,39.80,40.57,44.96,58.30,60.61,178.70,179.42 416 3
node source/review.cjs geometry
```

**Review gate** · Read IDSMILE and both lines of credits at thumbnail size. Both faces stay clear. The window reveal, wide tree, musical reply and school photograph each have a different focal point. The ticket stubs retain the same order in both appearances.

### Task 4 — Connect the hand, rails and crossing, then retire the old drawing

**Files** · `web/film.js` lines 1558–1573, 867–893, 1894–1940 and 1975–2026. Remove unused helpers at lines 161–177, 185 and 467–560. Use `source/review.cjs` for the contact check.

**Interface** · Keep the `palm` rig, its `point('finger')` and the existing `check('landing',finger,edge)` contract. Pass both points in camera coordinates. Use the existing projection variables `xx`, `yy` and `d` in `railFlight()`.

- [x] **Expose remaining calls.** Run `rg -nF 'butterfly(' web/film.js`. After Tasks 1–3 only G, I, J, K, L and the declaration should remain.
- [x] **Give the negative a point of contact.** Replace `z`, `size`, `flight`, `bx`, `by` and the old landing calculation in shot 49. Hold the lower left film corner on the moving finger for a visible beat. Rotate the free end as the hand takes the weight. Use four perforations per edge on this loose piece. Keep the contact flare small and confined to the landing.

```js
const arrive=enter(.78,.92), release=enter(2.18,.58)
const x=p[0]+96*(1-arrive)+151*release
const y=p[1]-90*(1-arrive)-141*release
const tilt=-.22+.18*arrive-.13*release+.09*sin(PI*arrive)
pose(x,y,.62,()=>{
  box(0,-176,242,176,ink)
  for (let i=0;i<4;i++) for (const r of [-169,-15]) box(18+i*58,r,30,8,paper)
  exposeFrame(10,-155,222,134,1,t)
},tilt)
if (q>=1.70 && q<2.18) check('landing',p,[x,y])
```

- [x] **Build a rhythm into the landscape.** Delete I and J. In the tunnel’s existing depth loop, for shot 61 only, add paired light slots at local `x=±353`. In `railFlight()` draw a warm rectangle near each visible sleeper end. Keep the same phase when shot 67 begins. Retain the existing photo sequence. Its sixth image never reaches centre during the current cut, so the audience must see the empty exposure in shots 54 and 81.
- [x] **Change how the schoolyard comes back.** Replace K with the opposing inner edges of two photographs. Ease their separation from 136 to 22 design pixels on the repeated lyric. Keep the text and blackout. Replace L and its disc, bead ring and central flare with a single striped mask made from the crossing. Draw the courtyard once through the combined mask. Lay two petals across the transition, then leave room for the caption.

```js
// In shot 74, after the crossing background
const reveal=new Path()
for (let i=0;i<8;i++) {
  const width=161*enter(i*.075,1.08)
  if (width>0) reveal.rect(160*i,0,width,720)
}
mask(reveal,()=>{courtyard(t,1.02-.14*a,-12);fall(t,69,1.64)})
```

- [x] **Remove the obsolete drawing system.** Delete the standalone vector `bow()` used only by the butterfly, `wing`, `wingColors`, `wingGlints`, `transformWing`, `renderPane`, `fixedPanes`, `pane`, `joinWings` and `butterfly`. Remove unused local variables and the old comment above `sidewalk()`. Preserve the costume bow, ribbon card, `silk()`, umbrellas, beading used elsewhere and actual train-window panes.
- [x] **Review motion at the cuts.** Repeat Task 1’s cut-map comparison, then run the following. The source search must print nothing. Inspect the fingertip, the first and last rail frames and the moment before the crossing opens.

```bash
rg -n 'butterfly|wingColors|joinWings|transformWing|fixedPanes|renderPane|pink wing|wrong wing|Braid the music' web/film.js source/{playback,review}.cjs
node source/timing.cjs
node source/pacing.cjs
node source/review.cjs geometry
node source/review.cjs frames "$work/travel" 104.20,104.45,104.60,104.80,105.28,105.35,128.69,128.85,129.32,132.23,134.55,134.65,136.50,149.8,150.8,151.7,152.5,153.34 416 3
```

**Review gate** · The loose film touches the fingertip within the existing 0.25-pixel tolerance. No drifting graphic occupies the rail vanishing point. The crossing opens differently from the school window. The full scan visits 10,838 frames, reports every required observation and has an empty issues list.

### Task 5 — Verify the actual player and release art

**Files** · `web/index.html`, `web/style.css`, `assets/poster.svg`, `assets/cover.png`, `source/playback.cjs`, `source/check_web.py`, `STORYBOARD.md` and `review/shots.jpg`.

**Interface** · Keep `Mirrorline.render(seconds,hide)`, `mv.poster`, the existing HTML redirect, the shot picker and the audio clock. Use one revision string, `filmstrip12`, for the updated resources.

- [x] **Test for stale assets.** Add these assertions in `source/check_web.py` after its working-directory setup. Run `python3 -B source/check_web.py` before updating the URLs and expect the first URL test to fail.

```python
html = Path('web/index.html').read_text()
for name in ('style.css','score.js','film.js','player.js','IDSMILE.mp4'):
    assert name + '?v=filmstrip12' in html, name
for path in ('web/style.css','assets/poster.svg'):
    assert 'cover.png?v=filmstrip12' in Path(path).read_text(), path
```

- [x] **Regenerate the cover and storyboard.** Replace `reflection11` in the HTML and `silk10` in CSS with the new revision. Reference the same cover from the SVG. Check the player’s first paint against `mv.poster` and the freshly rendered cover. Keep `web/entry.html` unchanged.

```bash
node source/render.cjs still 3.615528 assets/cover.png
node source/render.cjs sheet
rg -n 'Four threads, one photograph|The next frame' STORYBOARD.md
```

- [x] **Exercise the new ending in the live player.** In `source/playback.cjs` after capturing `next-frame` at 171.85 s, toggle Hide characters on and off, compare the canvas before and after, then seek backwards to the blank. The rim and blank must stay in the same locations, all four portraits must disappear, and restoring them must reproduce the original still.

```js
const snapshot=()=>page.locator('#screen').evaluate(c=>c.toDataURL())
const shown=await snapshot()
await page.click('#hide')
assert.notEqual(await snapshot(),shown)
await save(page,'next-frame-hidden')
await page.click('#hide')
assert.equal(await snapshot(),shown)
await find('One photograph missing')
assert(Math.abs((await info())[1]-6845/60)<.01)
```

- [x] **Measure the target on the actual browser.** Start `./serve.sh 8594` in a second terminal in `Astra_2/web_2`. Run the commands below in the original shell. Use the installed Chrome channel or omit `MV_BROWSER` if Playwright’s Chromium build is available.

```bash
mkdir -p "$work/browser"
export MV_BROWSER=chrome
node source/playback.cjs 8594 "$work/browser" --hd
node source/playback.cjs 8594 "$work/browser" --weave
node source/playback.cjs 8594 "$work/browser" --portraits
node source/playback.cjs 8594 "$work/browser" --full
```

**Review gate** · Both local entry URLs lead to the revised film. The selector has 84 entries. Check uninterrupted playback to 180.63 s, pause, frame-step, reverse seek, full screen, compact 612 px portrait detail and the four existing mobile layouts. No console failures or clipped controls. Review the recorded `live.json` around 1:50 and 2:49. Investigate sustained drops below 55 fps before export. Cache only static art, keyed by visibility and resolution. Never cache a moving highlight or a whole animated shot.

### Task 6 — Rebuild the movie, previews and review notes

**Files** · `source/previews.py`, `source/check_web.py`, generated outputs in the file map, `README.md`, `DESIGN_SPEC.md`, `MOTIF_BRAINSTORM.md`, `REPO_LESSONS.md`, `FLOW_PROMPTS.md` and `review/QA.md`.

**Interface** · Use the existing `source/export.py` proof and full modes. Preview inputs are the newly encoded `IDSMILE.mp4` and `review/Lock.mp4`. Use the existing `thumbs(path,seconds,cols,width,file)` and `excerpt(clips,output)` helpers.

- [x] **Confirm the backup.** Check `test -s "$work/before-release/IDSMILE.mp4"` and the original poster and previews from Task 1 before replacing the movie. Keep the backup outside the release inventory.
- [x] **Update preview coverage.** Replace the `wing.jpg` output with the two products below. Change the ribbon sheet to show the pull, knot and four portrait strands at 65.67, 67.55, 68.78, 69.80, 110.45 and 111.19. Keep the first chorus proof, clocks, cherry, reflection, weave, highlights and general preview. Re-capture `review/face-small.jpg` at 23.30 s using the 612 px browser check.

```python
thumbs('IDSMILE.mp4',[109.61,111.45,115.95,117.60,169.25,170.50,
                      171.93,173.90,178.70],3,480,'review/filmstrip.jpg')
excerpt([(107.98,118.32),(169.16,180.63)],'review/filmstrip.mp4')
```

- [x] **Verify the stream contract.** In the existing `for film,frames` loop in `source/check_web.py`, assert the codec, colour and dimensions alongside its frame-count and sync checks.

```python
assert (v['codec_name'],v['color_space'],a['codec_name']) == ('h264','bt709','aac')
assert (v['width'],v['height']) == ((1280,720) if frames==570 else (1920,1080))
```

- [x] **Export and compare.** Review the 9.5-second school-window proof before the full encode. Use the same renderer and default output sizes. Run the frame-match check from the project layout because its final two checks compare the shared entry and lyric files.

```bash
unset MV_WIDTH
export MV_CACHE="$work/cache"
python3 -B source/export.py proof
python3 -B source/export.py
python3 -B source/check_web.py
python3 -B source/match.py
python3 -B source/previews.py
ffmpeg -v error -xerror -i review/filmstrip.mp4 -f null -
```

- [x] **Watch the filmstrip excerpt with and without sound.** The four leads touch before the photo appears. The smile crop makes the train reflection legible. The final portrait stays pink. The empty bay and undated tickets leave the same question open. Watch the complete film once at normal speed for accidental freezes, repeated staging, abrupt exposure changes and distracting flares.
- [x] **Refresh the written record.** Replace wing placement with the four ink assignments in the design notes. Explain the unexposed frame in the motif notes and Kokoro study. Update the palm’s current use in the Flow notes without claiming a new generation. Link both new proofs in the README and QA. Replace prior performance and geometry numbers with measured results. Move the obsolete `review/wing.jpg` to the backup only after the new links work.
- [x] **Check for stale references and record sizes.** The search below should produce no matches in release material. Include the new documentation in the inventory. Keep the proof workspace and build dependencies out of the package.

```bash
rg -ni 'butterfly|\bwing(s)?\b|wing\.jpg|Braid the music|reflection11|silk10' \
  README.md DESIGN_SPEC.md MOTIF_BRAINSTORM.md REPO_LESSONS.md FLOW_PROMPTS.md \
  STORYBOARD.md review/QA.md web/{film.js,index.html,style.css} source/{previews.py,playback.cjs,review.cjs}
{
  date -u '+Updated %Y-%m-%dT%H:%M:%SZ'
  du -sh IDSMILE.mp4 web assets source review docs
  du -sb web source review assets docs IDSMILE.mp4
} > PACKAGE_SIZE.txt
```

**Release gate** · Require 45 matching lyric onsets, 84 unchanged cut times, no pacing reversals, zero geometry failures, all 10,838 frames decoded and 252 JavaScript-to-video comparisons with worst mean absolute RGB error below 5. Verify all six audio correlations exceed 0.98 and audio/video duration differs by less than one frame. Reopen the player after export and check its download, poster and final five bays against the MP4. Report measured browser performance separately from the fixed 60 fps export.

## Delivery

Share the updated web player, the full MP4, `review/filmstrip.mp4` and the nine-frame proof. Include the first visual review and the measured frame rate so the story and technical result can be judged separately.


