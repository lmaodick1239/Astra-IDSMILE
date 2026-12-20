# IDSMILE · Review

The release is [IDSMILE.mp4](../IDSMILE.mp4). The [highlights reel](highlights.mp4) runs 42.97 seconds at 720p60 with sound. [Lock.mp4](Lock.mp4) is the uninterrupted 0:35.00–0:44.50 passage with sound. [Preview](preview.jpg), [chorus transition](handoff.jpg) and [repair](wing.jpg) use decoded frames from these exports. The [full 84-shot sheet](shots.jpg) uses the scene renderer directly.

| Check | Result |
| --- | --- |
| Full movie | All 10,838 frames decoded. H.264, 1920 × 1080, 60/1 fps, BT.709. |
| Duration | 180.6333 seconds of picture, 180.6310 seconds of AAC audio. |
| Reference audio | Three-second windows at 5, 39, 77, 115, 152 and 174 seconds matched the supplied FLAC with correlations from 0.99898 to 0.99980. |
| Lyrics | [timing.cjs](../source/timing.cjs) checks the frame before and the first frame at or after each of the 45 supplied timestamps. The score adds an instrumental marker at 2:06.61. |
| Player and export | [match.py](../source/match.py) compared the first, interior and final frames of all 84 shots (252 frames) to a fresh JavaScript drawing rendered at the movie's 1920 × 1080 backing and downsampled to 320 × 180. Mean absolute channel error was 2.50 levels on a 0–255 scale. The largest frame average was 3.01 levels at 2:10.82. |
| Placement | [review.cjs](../source/review.cjs) scanned the whole timeline for lettering bounds and selected physical contacts. It checked 538 paired eye lines, 193 seat positions, 1,890 thread anchors on the pink wing and two fingertip contacts. No flagged positions. Deliberately travelling prop text is excluded from the margin test. |
| Motion | The longest near-static section lasts 89 frames. The dark beats at the shutter, hide-and-seek entrance, fading smile, pre-chorus pause and end card are intentional. |
| HTTP | The server returned HTTP 206 and the requested FLAC slice. Direct file playback, the older web entry and the canonical localhost player all reached the new film. |
| Compact player | [612px capture](face-small.jpg) at a 612 × 514 browser viewport used an 880 × 495 backing. The Face to face frame at 23.30 seconds retained the relaxed Mizuki expression without visible facial aliasing. |

The [ribbon details](ribbon.jpg) show the replacements for the round red pin. The bow sits over the stitching, the cord unwinds from a flat card, and arrows mark the crossing.

The player loads 18 reference-guided drawings and nine scenery layers. Fifteen portrait cels use verified 2× transparent restorations in enlarged shots, including the softened courtyard expression used for the Face to face exchange. The group, train and spring cels keep their original transparent compositions. The two windblown close-ups and the loose-haired reach drawing remain outside the active list. The face changes are held illustrations with timed changes of pose. The ribbons, ticket, train, reflections, lighting, cuts and type are animated in JavaScript.

## Four threads and the Nightcord call

[Watch the revised passages](weave.mp4) · [See nine frames](weave.jpg)

The four portraits at 1:50 feed a braid that reaches the photograph before the picture appears. The flower at 2:06.61 stays centered as the four friends appear and the clock takes its place. The title and courtyard use an open-eyed smile. The shy pose uses a separate drawing with lowered lashes, rebuilt by [courtyard.cjs](../source/courtyard.cjs) from the same profile.

## Train-window reflection

[Watch the new scene](reflection.mp4) · [Six frames](reflection.jpg) · [The 2:01 screenshot](reflection.png)

The two separate portrait cards in “A step further” are replaced by one close-up and its train-window reflection. Japanese lyrics remain in the central pane. A loose flower thread moves down the seam.

Portrait cels are pre-filtered into cached half-size levels when they are reduced far below native size. This keeps thin lashes and hair strands legible at player scale. Chromium at the 1448px viewport width retains a 1360px backing while paused and downsizes after a frame-rate slowdown. In Chrome 159 the four one-second samples of the reflection shot measured 58, 56, 56 and 60 fps. Other portrait samples measured 58–60 fps. The 612px check uses an 880 × 495 backing.

## Cherry tree framing

[Courtyard shots](cherry.mp4) · [Six frames](cherry.jpg)

The cherry tree layer has 68 transparent pixels above the highest flower and at least 48 pixels around every edge. The placement test checked 1,805 full-tree draws across the timeline, including the camera push at the school gate. The reflected views through the bus windows and the portrait backgrounds use close framing. Chromium screenshots at 0:40.57, 1:53.81, 2:11.14, 2:20.75 and 2:55.43 show the complete crown.

## Clock revision

[Four clock shots](clocks.mp4) · [Still frames](clocks.jpg)

The night dial and school tower use separate vector drawings. The school hands settle at five before the cut, and the final map shot keeps the entire rim in view. The 1080p export, 84-shot comparison and geometry checks were rerun after the revision.

## Playback before the clock revision

The previous loop could draw a future frame and then jump back on the next display refresh. The 75 Hz run of [pacing.cjs](../source/pacing.cjs) reproduced 14 reversals in four seconds. The new player drew 240 frames with no reversals or jumps over the same four seconds on simulated 60, 75, 90, 120, 144 and 165 Hz displays. This test also holds the audio clock still and checks backwards seeking.

A full run in Chromium 151 at a 1440 × 900 viewport finished at 180.63 seconds. The 179 one-second samples averaged 59.93 completed drawings per second, with a range of 58–60. The photograph at 1:54 improved from 44 to 60 after caching. In a separate fullscreen school scene test, the first second measured 51 fps while the backing switched from 1920 × 1080 to 1280 × 720. The next three readings were 60 fps. The export remains 1080p60.

The browser test covered playback and pause, the 84 shot options, seeking, frame stepping, mute, loop and character controls, fullscreen entry and exit, and returning to the wing repair after playback. The player fit 320 × 700, 375 × 812, 812 × 375 and 1280 × 720 viewports. No console or page errors were reported. The optional WebM capture was not part of the test.
