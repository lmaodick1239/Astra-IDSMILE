# IDSMILE · Review

The release is [IDSMILE.mp4](../IDSMILE.mp4). The [highlights reel](highlights.mp4) runs 42.97 seconds at 720p60 with sound. [Lock.mp4](Lock.mp4) is the uninterrupted 0:35.00–0:44.50 passage with sound. The [general preview](preview.jpg) and [83-shot sheet](shots.jpg) cover the full film. The [filmstrip passage](filmstrip.mp4) and its [nine-frame sheet](filmstrip.jpg) focus on the new bridge and ending.

## Release checks

| Check | Result |
| --- | --- |
| Export | All 10,838 frames decode. The movie is H.264 at 1920 × 1080, 60/1 fps, BT.709. Picture duration is 180.633333 seconds and AAC audio is 180.630998 seconds. |
| Lyrics and cuts | All 45 supplied lyric timestamps match the first available frame. The score retains the instrumental marker at 2:06.61. The final cut has 83 shot keys after removing the imagined-classroom interruption. |
| Reference audio | Three-second windows at 5, 39, 77, 115, 152 and 174 seconds match the supplied FLAC with correlations of 0.99956, 0.99902, 0.99953, 0.99980, 0.99898 and 0.99948. |
| Player and export | `match.py` compared 249 frames across all 83 shots. Mean absolute RGB error is 2.499 levels on a 0–255 scale. The largest frame average is 3.152 at 2:31.47. |
| Placement | The full scan checked 538 paired eye lines, 193 seat positions, 27 fingertip contacts, 1,805 full-tree draws, 1,410 plaque-cord lengths and eyelet contacts, 41 centred blank-frame samples, 70 splice joins and 33 final-hold samples. It reported no geometry issues. |
| Playback timing | The pacing check drew 240 frames with zero reversals or jumps at simulated 60, 75, 90, 120, 144 and 165 Hz. The longest near-static hold is 89 frames. The hide-and-seek entrance, fading smile, pre-chorus pause and end card remain intentional. The school-gate scene has no shutter overlay. |
| Browser | The saved Chromium 159 run completed the full 180.63-second playback before the plaque-motion follow-up. Its 178 one-second samples averaged 59.80 drawings per second, with a range of 53–61. Three samples were below 55. Two consecutive slow samples near 120–121 seconds triggered the existing resolution adaptation. A new live run could not be made because automatic review rejected restarting the local preview server. |
| Fullscreen | In that recorded run the fullscreen canvas began at 1920 × 1080 and adapted to 1280 × 720 after a slowdown. The current exported movie remains 1080p60. |
| Layout and controls | The saved Chromium run covered 320 × 700, 375 × 812, 812 × 375 and 1280 × 720 viewports and all listed controls with the earlier 84-shot selector. The current export and renderer use 83 shots. A new browser playback run was not captured after this final shot reduction. |
| HTTP and streams | The local routes lead to the revised player. `check_web.py` confirmed the 9.5-second 720p60 H.264/AAC `Lock.mp4`, the full movie, the poster references and the requested FLAC range. |

## Filmstrip review

The [motion proof](filmstrip.mp4) includes the desk sequence, the train reflection and the final pullback. The [nine-frame proof](filmstrip.jpg) gives a quick comparison of the important moments.

| Time | Read |
| --- | --- |
| 1:50.45 | Four portraits feed the satin strands toward a warm, still-blank print. The developing image waits for the last strand to arrive. |
| 1:55.95 | The locator holds on one unexposed bay between a cropped smile and the school gate. Its warm translucence and diagonal reflection keep it part of the same strip. |
| 2:51.93 | All four portraits are visible beside the open fifth exposure. The following pullback carries the same film edge into the schoolyard. |

Four ink marks recur in Kanade, Mafuyu, Ena and Mizuki order. The title negative, ticket marks, spliced strip, developing photograph and undated return stubs give the motif distinct jobs as the story moves. The [ribbon sheet](ribbon.jpg) shows the earlier pull and knot. The [train-window proof](reflection.mp4) keeps Mizuki's smile and its quieter reflection in one view. The [cherry sequence](cherry.mp4) and [clock study](clocks.mp4) show the later return through the tree and the clock handoff.

## Shrine plaque motion

The [six-frame ema review](ema.jpg) shows the hanging plaques at 0:36.20–0:37.35. Their cords connect to visible rack rails, keep a fixed length during each swing, and meet the plaque at its eyelet. Shorter cords swing faster, and the motion settles through the shot.

## Small-screen review

The [compact Face to face frame](face-small.jpg) was captured at 23.30 seconds from the 612-pixel portrait-browser check. On narrow screens the artwork spans the available width, and the controls remain visible beneath it. The desktop canvas keeps the 16:9 frame and uses the same drawing as the export.

The cover uses the same title negative as the opening. The [cover image](../assets/cover.png) and current player poster stay in sync.
