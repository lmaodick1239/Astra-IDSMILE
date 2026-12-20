# IDSMILE · Secret Distance

## Final design document

### Project statement

`IDSMILE · Secret Distance` is a three-minute illustrated motion-graphics music video for 25時、ナイトコードで。 It follows Mizuki as she plans a day for four friends, revisits that day as a memory and hesitates before asking for another one.

The central question is simple. Can an ordinary outing happen again when the most important part of the invitation remains unspoken?

The answer stays open. The film ends with all four friends together, one unused film exposure still available and four undated return tickets waiting above `また来年も…`.

### Final creative thesis

Mizuki can edit a smile. She cannot edit next spring into existence.

The film uses physical editing as the main dramatic language. Tickets register a group. Portrait frames become a strip. Two negatives meet at a splice. Four coloured threads develop one photograph. A crop keeps the smile while removing its context. The next frame remains empty.

Every object has a job and every movement has a cause. A hand pulls a thread, a lyric changes a word, a train carries a reflection or the music gives a prop its response.

### Narrative progression

| Section | Audio range | Dramatic movement | Visual system |
| --- | --- | --- | --- |
| Opening and identity | 0:00–0:29 | A mystery tour becomes an identity question | Tickets, AMIA film, portrait cuts and courtyard eye lines |
| First reveal | 0:29–1:01 | The group sees the tree and imagines another day | Tunnel lamps, shrine plaques, shutters, piano keys and the unfinished invitation |
| Concealment | 1:01–1:48 | Staying and hurting overlap in Mizuki’s thoughts | `居` / `痛`, threads, reflections, classroom arrangements and the crowded crossing |
| Filmstrip bridge | 1:48–2:06 | Mizuki edits the memory and discovers what the crop removes | Splice, four satin leads, warm print stock, empty exposure and smile crop |
| Return journey | 2:06–2:23 | The day repeats while the train carries the group home | Projected sleepers, rail rhythm, photograph cards and closing train doors |
| Boundary and return | 2:23–2:49 | Ena stays at the crossing and Mizuki begins to answer | Night city, paired faces, rose-gold boundary light, crossing mask and tree return |
| Open ending | 2:49–3:00.63 | The four remain together while the future stays unresolved | Four portraits, fifth exposure, schoolyard pullback and undated tickets |

### Signature motif

The unfinished filmstrip is the hero device.

It begins as a mark beside `ID`, becomes a moving title object, joins two negatives at the desk, develops a school photograph and finally pulls back to reveal a fifth unexposed bay. The fifth bay has the same dimensions and perforations as the four portrait bays. It uses warm translucent stock, a diagonal reflection and no character colour.

The five-bay order remains stable.

| Bay | Person or state | Ink |
| --- | --- | --- |
| 1 | Kanade | `#BB6588` |
| 2 | Mafuyu | `#8889CC` |
| 3 | Ena | `#CCAA87` |
| 4 | Mizuki | `#E4A8CA` |
| 5 | Next spring, unexposed | Warm neutral stock |

### Shot choreography

#### Opening and identity

- Four ink tabs register on the tour ticket beside `ID`.
- A short strip catches a sliver of light before `SMILE` settles.
- An AMIA strip accelerates into diagonal portrait cuts.
- Two reflected bands pass behind the faces in the courtyard duet.
- A flower umbrella moves against the crowd so the audience can track the relationship rather than the crowd texture.

#### Tree, music room and invitation

- Tunnel lights and shrine plaques establish a mechanical rhythm.
- Shutters open as projector gates and a petal crosses the seam.
- Piano keys answer the melody and blossoms answer the keys.
- Four blank ticket stubs appear when the unfinished invitation recedes.
- The final stub hesitates without receiving a date.

#### Desk bridge

- A loose negative reaches the moving hand and touches the fingertip.
- Two film ends meet with a narrow gold splice on `縫い合わせて`.
- Four coloured portrait leads travel toward the print on `編み合わせて`.
- The image develops only after the last strand arrives.
- The film advances to the empty exposure, then a crop keeps the smile while a reflection restores the missing context.

#### Crossing and ending

- Train sleepers and tunnel lights carry the rhythm into the return journey.
- Two print edges nearly touch before a striped crossing mask opens the schoolyard.
- The camera pulls from Mizuki’s smile to the four intact portraits and the unused exposure.
- The schoolyard receives the same horizontal edge as the filmstrip.
- Four undated stubs remain above the final line.

### Typography and lyric treatment

Lyrics are timed from the supplied `assets/IDS.lrc` file and mapped to the audio clock. Each cue is rendered when the player reaches the first 60 fps frame at or after the measured onset. The lyric is drawn with a reveal interval so it can enter as a physical mark instead of appearing as a static subtitle.

Typography participates in the scene.

- Drafting lines carry `交わる線と線`.
- Tags and hanging marks give `アレコレソレ` a physical place.
- The `居` / `痛` change preserves the shared `たい` while the left radical changes the emotional reading.
- `縫い合わせて` and `編み合わせて` are split by the physical seam and the thread action.
- `切り取って 笑って` closes a locator around the smile.
- `滲みだした境界` sits over the crossing as the boundary softens.

### Colour and material language

The palette is built from midnight ink, warm paper, rose and carmine tension, cobalt night, brass mechanism and the four Nightcord portrait inks.

Materials are legible through action. Paper can overlap a hand, film can reflect a window, satin can tighten under pull, a ticket can remain blank and a printed image can develop after contact. Grain and texture support the drawing. They do not replace composition or acting.

### Character direction

Character art is used selectively. The main visual interest comes from authored environments, typography, props, masks and camera movement. Character portraits provide identity, eye lines, gestures and expression changes.

The crossing replacement for Mizuki was regenerated from the canonical high-side-ponytail `Mizuki.png` reference in Google Flow. The selected result keeps the high ponytail and red bow, uses closed eyes and a restrained smile, places one hand at the rose ribbon and uses a flat green background for extraction. It is isolated as `shyCrossing` so unrelated Mizuki poses remain unchanged.

The earlier green spill on the `friends` cutout was corrected by rebuilding the matte and despilling partially transparent edge pixels. Both the small and restored 2× assets were regenerated and cache-busted in the player.

### Technical stack

#### Authoring and runtime

- JavaScript with a shared `Mirrorline` renderer in `web/film.js`.
- Canvas 2D for procedural drawing, masks, transforms, typography, film geometry and motion.
- SVG path data generated into `web/lettering.js` for the custom lettering system.
- `web/player.js` for the audio-driven browser player, seeking, fullscreen, character hiding and responsive backing-canvas sizing.
- `web/world.js` for the illustrated world asset list.
- `web/score.js` for lyric markers, source art names and measured attack data.

#### Art pipeline

- Google Flow for selected character poses and reference-led regeneration.
- Green-screen extraction in `source/prepare.py` using Python, Pillow, NumPy and SciPy morphology.
- Matte cleanup with despill recovery for the corrected `friends` asset and the new `shyCrossing` asset.
- `@napi-rs/canvas` for headless Canvas 2D rendering.
- Original aspect ratios and shared landmark transforms for portraits.

#### Audio, export and review

- Supplied FLAC audio and LRC lyrics remain the source of truth.
- FFmpeg and FFprobe for audio inspection, H.264 encoding, AAC muxing, frame extraction and preview reels.
- Node scripts for timing, pacing, rendering, review geometry and player checks.
- Python scripts for previews, stream validation and renderer-to-video matching.
- Playwright Chromium for the saved browser playback run.

#### Release format

- Design coordinates are 1280 × 720.
- Browser drawing targets 60 drawings per second.
- Release movie is 1920 × 1080, H.264, BT.709, 60/1 fps with AAC audio.
- The release contains 10,838 video frames and a 180.631474-second source clock.

### Review criteria

The Hachimi design flow supplied the working review rules.

1. Listen to the phrase with its lead-in and follow-through before drawing.
2. Choose a visual rule that can change meaning.
3. Draw the last frame before, the transition moment and the first settled frame after.
4. Prove the action with the music while the sequence is still cheap to change.
5. Finish the drawing where the audience looks.
6. Review at normal speed, muted and frame by frame.

The final cut also follows the authored-motion principle. The MV must remain interesting with character art hidden, and it must remain readable when muted.

### Final verification

- All 45 supplied lyric timestamps match the first available frame.
- The final cut has 83 shot keys after removing the brief imagined-classroom interruption.
- The instrumental marker at 2:06.61 is retained.
- The full movie decodes all 10,838 frames.
- H.264, BT.709, 1920 × 1080, 60/1 fps and AAC stream checks pass.
- 249 renderer-to-video comparisons pass with a 2.499 mean absolute RGB error.
- Reference audio correlations remain above 0.99898.
- Geometry checks cover paired eyes, seat positions, hand contacts, tree visibility, plaque cords, blank exposure holds, splice joins and final holds.
- Pacing checks show zero reversals or jumps at 60, 75, 90, 120, 144 and 165 Hz.

### Decisions and limitations

The final implementation keeps the established player architecture. The brief imagined-classroom drawing was removed because it interrupted the school-gate sequence. The school-gate group image now holds into Mizuki's bus-side scene. Some early concept notes proposed a larger atelier and basting-stitch system across the whole MV. The shipped cut concentrates the physical edit metaphor in the filmstrip bridge and lets the school, train, shrine, crossing and tree carry the remaining story.

The browser server could not be restarted in the final sandbox pass because localhost socket creation was denied. The saved Chromium run, headless renderer checks, FFmpeg decode checks and frame matching remain available in `review/QA.md`.

The final Mizuki regeneration was fetched from the approved Google Flow 2K export. The loose-hair result was rejected and was not used.

### Deliverables

- Player source in `web/`
- Release movie in `IDSMILE.mp4`
- Filmstrip proof in `review/filmstrip.mp4`
- Filmstrip contact sheet in `review/filmstrip.jpg`
- 83-shot sheet in `review/shots.jpg`
- Source art and extraction pipeline in `source/flow/`, `assets/cels/` and `source/prepare.py`
