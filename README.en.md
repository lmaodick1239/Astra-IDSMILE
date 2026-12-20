<p align="center">
  <img src="web_2/assets/thumbnail.png" alt="IDSMILE · Secret Distance — Mizuki holds a small film frame against the evening city" width="100%">
</p>

<h1 align="center">IDSMILE · Secret Distance</h1>

<p align="center">
  An illustrated fan music video about the distance inside a happy memory.<br>
  Four friends share one photograph. The next exposure stays open.
</p>

<p align="center">
  <a href="README.md">简体中文</a> · English
</p>

<p align="center">
  <a href="https://github.com/lmaodick1239/Astra_2/releases/latest/download/IDSMILE.mp4">Watch the 1080p60 film</a> ·
  <a href="web_2/web/index.html">Open the interactive player</a> ·
  <a href="web_2/review/highlights.mp4">Watch the highlights</a> ·
  <a href="web_2/review/shots.jpg">Browse the 83-shot sheet</a>
</p>

---

## The film

Mizuki plans a mystery tour for Kanade, Mafuyu and Ena. The day becomes a memory she can edit, crop and keep. Asking for another day next spring is harder. The invitation remains unfinished, and the ending leaves one film exposure unused.

The current cut runs 3:00.63 at 1920 × 1080 and 60 fps, with AAC audio. Its lyrics follow the supplied LRC timing. The player and exported film share the same Canvas 2D renderer.

## Start here

| You want to… | Open… |
| --- | --- |
| Watch the complete film | [Download from GitHub Releases](https://github.com/lmaodick1239/Astra_2/releases/latest/download/IDSMILE.mp4) |
| Play, seek or inspect a shot | [Interactive player](web_2/web/index.html) |
| See the visual language and motifs | [Bilingual art direction](web_2/ART_DIRECTION_EN_ZH.md) |
| Read the complete design and production record | [Final MV design](web_2/FINAL_MV_DESIGN.md) |
| Get a short introduction to the piece | [Bilingual viewer introduction](web_2/VIEWER_INTRO_EN_ZH.md) |
| Read the shot-by-shot timing | [83-shot storyboard](web_2/STORYBOARD.md) |
| Review export checks and motion studies | [QA notes](web_2/review/QA.md) |

## Run the player

The browser player does not need a build step. For complete audio and media-loading support, run the included local server from the current release folder.

```sh
cd web_2
./serve.sh 8594
```

Open the local address printed by the server. The server binds to `127.0.0.1`.

With the canvas focused, Space toggles playback, the arrow keys seek, and Shift plus an arrow steps one frame while paused. `M` toggles mute and `F` toggles fullscreen. The player also includes shot selection, looping, character hiding and proof recording in compatible Chromium browsers.

## How it is made

The film is drawn from a 1280 × 720 design space in JavaScript with HTML Canvas 2D and `Path2D`. Python tools prepare art, inspect timing and run geometry checks. FFmpeg and x264 produce the 1080p60 H.264 export. Google Flow was used to generate character poses from supplied references. The release uses restored high-resolution portrait cutouts for close shots.

The visual system gives recurring objects physical work to do. Film frames register the four portraits. A gold splice joins two negatives. Four coloured strands lead to a photograph. Reflections restore context after a crop. A fifth exposure stays unexposed.

## Rebuild the current release

Requirements are Node.js 24, Python 3, `@napi-rs/canvas` 0.1.80, NumPy, Pillow, FFmpeg with x264 and `ffprobe`. From `web_2/`, install the renderer package and run the export checks.

```sh
cd web_2
npm install --no-save --no-package-lock @napi-rs/canvas@0.1.80
node source/render.cjs sheet
python3 -B source/check_web.py
python3 -B source/match.py
python3 -B source/export.py
```

The export renders 10,838 frames and replaces `web_2/IDSMILE.mp4` after validation. To resume an interrupted render, set `MV_CACHE` to a writable cache directory before running `source/export.py`. See [the detailed build notes](web_2/README.md) for the full art-preparation and review pipeline.

## Project layout

```text
Astra_2/
├── assets/       Shared source art, audio and lyric timing
├── proof/        Earlier motion studies and storyboard proofs
├── source/       Earlier Python renderer and proof-generation scripts
├── web/          Earlier browser-player prototype
├── final/        Previous released cut and its review material
└── web_2/        Current 83-shot release, player, source, art and QA
```

`web_2/` is the current version. `final/`, `web/` and the top-level design files preserve an earlier iteration for comparison and reference.

GitHub's regular Git file-size limit prevents committing the two complete MP4 exports as ordinary files. Both films are published as [GitHub Release assets](https://github.com/lmaodick1239/Astra_2/releases). The remaining code, art, previews and production notes stay in the repository. Download the current export to `web_2/IDSMILE.mp4` before running checks that inspect the existing movie.

## Review and design notes

- [Current review preview](web_2/review/preview.jpg)
- [Filmstrip sequence](web_2/review/filmstrip.mp4)
- [Train-window reflection](web_2/review/reflection.mp4)
- [Four strands and the group photograph](web_2/review/weave.mp4)
- [Cherry-tree return](web_2/review/cherry.mp4)
- [Review and validation notes](web_2/review/QA.md)
- [Motive and story sources](web_2/DESIGN_SPEC.md)

The 0:46 school-gate passage holds on the four friends before moving to Mizuki at the bus. The brief imagined-classroom insert was removed because it broke that emotional continuity.

## Inspirations

The production studies four open MV projects by RepressedAlliance. Each offered a distinct lesson that informed this film's approach.

| Project | Production idea that informed this MV |
| --- | --- |
| [MeltDown](https://github.com/RepressedAlliance/Opus5.5-MeltDown) | Let a visual motif change meaning as it passes between scenes. |
| [Young Girl A](https://github.com/RepressedAlliance/CurlewCornice-YoungGirlA) | Separate a musical cue from the visible response that follows it. |
| [Kokoro](https://github.com/RepressedAlliance/Fable5.2-Kokoro) | Keep an unfinished mark legible until the story is ready to resolve it. |
| [Lost One’s Weeping](https://github.com/RepressedAlliance/CurlewCornice-LostOnesWeeping) | Establish a steady visual rhythm so one deviation becomes easy to read. |

More detail is in [the four scene studies](web_2/REPO_LESSONS.md). These references informed design choices. This project uses its own story, imagery and composition.

## Credits and rights

Music and lyrics for “アイディスマイル (IDSMILE)” are by とあ. The supplied recording is credited to 25時、ナイトコードで。 Character and Project Sekai rights belong to their respective creators and rights holders. This is an independent, non-commercial fan work and is not affiliated with SEGA, Colorful Palette, Crypton Future Media, Toa or the performers.

No blanket license is applied to the complete project. The song, recording, characters, generated artwork, fonts and code may have different rights or notices. See [the typeface notices](web_2/source/Lettering-license.txt) and relevant source documentation before reusing any part.
