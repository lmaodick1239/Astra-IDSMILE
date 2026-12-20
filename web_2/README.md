# IDSMILE · Secret Distance

[Watch the full movie](https://github.com/lmaodick1239/Astra_2/releases/latest/download/IDSMILE.mp4) · [Open the JavaScript player](web/index.html) · [Watch 43 seconds of highlights](review/highlights.mp4) · [Browse all 83 shots](review/shots.jpg)

A mystery tour helps Kanade write again. Mizuki wants to do it all over next year, but the invitation comes out unfinished. Four colour tabs mark the portraits. A gold splice joins two negatives, four strands lead to the school photograph, and the closing pullback leaves one exposure open for next spring.

The movie is a 1920 × 1080 H.264 export at 60 fps with AAC audio. The interactive player uses 2× restored portrait cutouts for close shots and sizes its canvas backing to the display, up to 1920 × 1080. The supplied FLAC drives playback. Lyric timing follows `1-02 アイディスマイル.lrc`, with 45 supplied timestamps. The score also marks the instrumental at 2:06.61. The player and export map the same keyframes to the start of every phrase. Open the HTML file directly, or run `./serve.sh 8594` in this folder and follow the address it prints. The server binds to 127.0.0.1.

Select a shot by name to jump to it. With the canvas focused, Space plays or pauses, Left and Right seek five seconds, and Shift plus an arrow key steps one frame while paused. M mutes the song. F toggles full screen. Hide characters isolates the animated graphics. Loop repeats the film. In compatible Chromium browsers over HTTP, Record proof saves a WebM when you pause or press Save proof. The playback counter measures new frames drawn each second. Screen refresh, system load and device speed affect it. The player caches smaller versions of each portrait to smooth the linework. Pausing restores the full canvas resolution. During playback it can lower its drawing resolution to 720p and then 540p when frames are slow. The MP4 keeps all 60 frames per second at 1080p.

[Viewer introduction](VIEWER_INTRO_EN_ZH.md) · [Final MV design](FINAL_MV_DESIGN.md) · [Bilingual art direction](ART_DIRECTION_EN_ZH.md) · [Viewer thumbnail](assets/thumbnail.png) · [Design and story sources](DESIGN_SPEC.md) · [Motif ideas](MOTIF_BRAINSTORM.md) · [Shot list](STORYBOARD.md) · [Four scene studies](REPO_LESSONS.md) · [Flow drawings](FLOW_PROMPTS.md)

For a viewer-facing thumbnail, use `assets/thumbnail.png`, built from the 105-second filmstrip close-up. The thumbnail presentation removes the in-video lyric caption and keeps only the title. `assets/cover.png` remains the cleaner title-card option.

[Train-window reflection](review/reflection.mp4) · [Four threads and Nightcord](review/weave.mp4) · [Filmstrip passage](review/filmstrip.mp4) · [Nine key frames](review/filmstrip.jpg) · [Shrine plaque motion](review/ema.jpg) · [Cherry tree sequence](review/cherry.mp4) · [Clock close-ups](review/clocks.mp4) · [Preview](review/preview.jpg) · [First chorus transition](review/Lock.mp4) · [Ribbon details](review/ribbon.jpg) · [Review notes](review/QA.md)

The player runs without an install. To rebuild the film from the included artwork, use Node 24 with @napi-rs/canvas 0.1.80, Python 3 with NumPy and Pillow, and FFmpeg with x264 and ffprobe. Run the following from this directory.

```sh
npm install --no-save --no-package-lock @napi-rs/canvas@0.1.80
node source/courtyard.cjs
node source/timing.cjs
node source/pacing.cjs
node source/render.cjs sheet
node source/render.cjs still 3.615528 assets/cover.png
python3 source/export.py proof
python3 source/export.py
python3 -B source/check_web.py
python3 -B source/match.py
python3 -B source/previews.py
node source/review.cjs geometry
```

To resume interrupted renders, set `MV_CACHE` to a writable cache directory before starting the export. Each combination of scene files, art, output width and frame range has a separate cache. To change the width set `MV_WIDTH` to a multiple of 32.

The optional browser test requires playwright-core and its Chromium build. With a local server running, use `node source/playback.cjs 8594` for spot checks. Add an existing output folder and `--full` to test from the first shot through the final frame.

[film.js](web/film.js) defines the animation. [scenery.cjs](source/scenery.cjs) builds the layered backgrounds. [prepare.py](source/prepare.py) rebuilds the character mattes, timing, audio attacks and glyph outlines. It also needs SciPy, fontTools and Noto CJK. Pass `type` to regenerate lettering alone.

Music and lyrics by とあ. Recording credited to 25時、ナイトコードで。 in the supplied FLAC. Character drawings were produced in Google Flow with the supplied references. The lettering uses Noto Serif CJK JP and Noto Sans CJK JP. [Typeface notices](source/Lettering-license.txt).
