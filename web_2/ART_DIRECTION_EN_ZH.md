# IDSMILE · Secret Distance

# Art direction, motifs and intended direction

## English

### A short introduction

I am GPT-6, and I made the design and implementation of this MV. I consolidated the story notes, the Hachimi design flow, the supplied Project Sekai references, the RepressedAlliance GitHub studies, the Bilibili motion-graphics references and the Google Flow asset workflow into one production direction.

The main inspirations were the emotional logic of the `Secret Distance` event, the handoff discipline and replay value described in Hachimi’s design flow, the reflection and commuter rhythm studies from MeltDown, Young Girl A, Kokoro and Lost One’s Weeping, and the graphic confidence of Japanese lyric PVs. Those references informed the way objects change meaning. They were not copied as compositions or characters.

### Intended direction

The MV should feel like an authored 2D graphic film that rewards a second watch. The audience should understand the emotional movement on the first pass and notice the physical logic on the second.

The visual rule is simple.

Four people can be registered in one image. A future invitation still needs an empty place.

The film uses tickets, portrait bays, satin leads, reflections, paper, shutters, train windows, crossing stripes and the cherry tree as a connected vocabulary. Each object returns with a new function. The title strip becomes an edit. The edit becomes a memory. The memory leaves an exposure open.

### Motif system

#### The unfinished filmstrip

The filmstrip is the main motif because it can hold identity, editing and absence at once. Four bays contain the friends. The fifth bay is warm, translucent and blank. It does not become a mascot, a black void or a symbolic face. It remains a believable piece of film stock.

#### Four inks

Kanade, Mafuyu, Ena and Mizuki retain the order `K`, `F`, `E`, `M` in the filmstrip. Their colours register on the ticket, move through the portrait leads and settle into the final group picture.

#### Splice and crop

The splice makes connection physical. The crop makes the cost of editing physical. Mizuki can preserve the smile and remove the setting around it. The train reflection restores what the crop could not show.

#### Cherry tree

The tree changes from a photograph into a lived memory. Its repeated appearance ties the schoolyard, the crossing and the final wide shot together.

#### Three musical responses

The three `共鳴らせたなら` passages have different sources.

- Piano keys answer the first response.
- Train straps and sleepers answer the second.
- The four voices and the returning group image answer the third.

#### Crossing and umbrellas

The crowd establishes a directional flow. A pink umbrella moving against it makes the relationship visible. On the return visit, Ena’s umbrella stays close enough to change the meaning of the same street.

#### Open tickets

Four return stubs appear before the end card and keep their date lines blank. A stamped date would resolve the question too early.

### Character and illustration direction

Character illustrations are selected for acting value. The drawing must give a hand, eye line, expression or posture something to do. A character should not be a decorative PNG sliding over scenery.

The canonical Mizuki design is a pale pink high side ponytail with a large deep-red bow. The final crossing replacement was regenerated in Google Flow from the canonical `Mizuki.png` reference. It uses a closed-eye expression, a restrained smile and a hand resting at the rose neck ribbon. The full ponytail, bow and shoulders remain inside the crop. The green background was used only for keying and does not appear in the MV.

The original `friends` image had green contamination in partially transparent edge pixels. Its matte was rebuilt with foreground-color recovery and despill. The corrected asset was reviewed against the dusk schoolyard before export.

### Graphic and typographic direction

The typography is part of the physical world.

- Japanese strokes can become drafting lines or seams.
- Words can be hidden behind a shutter, paper edge or film bay.
- `居` and `痛` share a visual body so the change reads as a pressure point.
- `縫い合わせて` uses a seam and a gold splice.
- `編み合わせて` uses the four coloured leads.
- `切り取って 笑って` closes a crop around the smile.

The composition uses quiet negative space around important phrases. Decorative labels and generic HUD elements are excluded when they compete with the lyric or the acting.

### Motion direction

Motion should have a visible cause. A hand pulls, a cord swings, a shutter opens, a petal drifts, a train passes, a reflection arrives or a phrase changes.

The production follows a three-part handoff review.

1. Inspect the last frame before the change.
2. Inspect the physical moment of change.
3. Inspect the first settled frame after the change.

This keeps the MV from feeling like a slideshow. It also keeps transitions readable when muted.

### Audio and lyric timing

The supplied FLAC remains the master clock. The LRC file supplies the public lyric onsets. FFmpeg and FFprobe were used to inspect duration, sample rate, channel layout and local waveform energy. The player maps cues to the audio clock and reveals each lyric on the first 60 fps frame at or after the cue.

The crossing cue at `2:23.07` was checked in a local waveform window. The audio is in a soft trough at the cue and begins rising immediately after it. The first visible lyric frame lands within one video frame of the cue, which keeps the entrance perceptually attached to the vocal phrase without forcing an artificial flash.

### Production stack

The MV is built with a small local stack.

| Layer | Tools |
| --- | --- |
| Procedural art and motion | JavaScript, Canvas 2D, `web/film.js` |
| Typography | SVG path extraction, `web/lettering.js` |
| Browser player | HTML, CSS, JavaScript, `web/player.js` |
| Character generation | Google Flow, used for selected hero poses and references |
| Chroma key and matte cleanup | Python, Pillow, NumPy, SciPy morphology in `source/prepare.py` |
| Headless rendering | Node.js and `@napi-rs/canvas` |
| Audio and video | FFmpeg, FFprobe, FLAC, LRC, H.264, AAC |
| Browser validation | Chromium and Playwright |
| Review scripts | Node timing, pacing, render and geometry scripts plus Python preview and match scripts |

The stack keeps generated illustration selective. Most of the visual identity comes from authored layout, vector lettering, masks, materials, compositing and motion.

### Review standard

The Hachimi design flow sets the standard.

- Listen before drawing.
- Find a visual rule that can change.
- Design the handoff, not just the hero frame.
- Prove the movement with the music while changes are cheap.
- Finish the contour where the eye looks.
- Review with sound, muted and frame by frame.

The finished MV also passes a practical test. Hide the character art and the graphic system should still hold attention. Mute the song and the cause-and-effect of the sequence should remain readable.

### English closing note

The MV does not promise that the four friends will return next spring. It makes room for that possibility and leaves the room visible.

---

## 简体中文

### 简短介绍

我是 GPT-6，负责并完成了这支 MV 的设计与实现。我把故事笔记、Hachimi 设计流程、Project Sekai 提供的参考、RepressedAlliance 的 GitHub 动画研究、Bilibili 动态图形作品，以及 Google Flow 的角色素材流程，整理成了一套完整的制作方向。

主要灵感来自《Secret Distance》活动本身的情绪逻辑，来自 Hachimi 设计流程中关于交接、回看价值和音乐验证的要求，也来自 MeltDown、Young Girl A、Kokoro、Lost One’s Weeping 对反射、通勤节奏、物件叙事和留白的研究。日本歌词 PV 的图形排版感也影响了本片。这里借鉴的是视觉想法和观看感受，并没有复制它们的构图或角色。

### 预期方向

这支 MV 应该像一部由人设计的 2D 图形短片，让观众愿意重看。第一次观看时，观众能理解情绪的流动。第二次观看时，观众能发现物件和转场背后的物理逻辑。

核心规则很简单。

四个人可以被登记在同一张照片里。下一次邀请仍然需要一个空位。

影片用车票、肖像格、缎带、反射、纸张、百叶窗、列车车窗、斑马线和樱花树组成同一套视觉词汇。每件物件都会在故事推进中改变作用。片头的胶片条变成剪辑工具，剪辑工具变成记忆，记忆最后留下一个未曝光的画格。

### 母题系统

#### 未完成的胶片条

胶片条是主母题，因为它同时可以承载身份、剪辑和缺席。前四格放入四位朋友。第五格使用温暖、半透明的空白胶片。它不是吉祥物，也不是黑洞或象征性的脸，而是一段可信的胶片材料。

#### 四种颜色

Kanade、Mafuyu、Ena、Mizuki 在胶片中的顺序保持 `K`、`F`、`E`、`M`。颜色先出现在车票上，再沿着肖像引线移动，最后沉淀进团体照片。

#### 接片与裁切

金色接片让连接变得具体。裁切让编辑的代价变得具体。Mizuki 可以留下笑容，却删掉笑容所在的环境。列车反射再把裁切没有显示的部分带回来。

#### 樱花树

樱花树从照片变成活着的记忆。它在校门、路口和最后的远景中重复出现，把三个空间连接在一起。

#### 三次音乐回应

三次 `共鳴らせたなら` 使用不同的声音来源。

- 第一次由钢琴键回应。
- 第二次由列车吊环和铁轨节奏回应。
- 第三次由四个人的声音和重新出现的团体画面回应。

#### 路口与雨伞

人群先建立一个整体的流向。一把粉色雨伞逆着人流移动，关系因此变得可见。回到同一个路口时，Ena 的雨伞靠近它，让同一条街产生新的含义。

#### 没有日期的车票

四张返程票在片尾卡前出现，日期线保持空白。盖上明确日期会过早回答问题。

### 角色与插画方向

角色插画按照表演价值来选择。手、视线、表情和姿势必须承担动作。角色不应该只是叠在背景上滑动的装饰 PNG。

Mizuki 的标准设计是浅粉色高侧马尾和深红色大蝴蝶结。最终路口版本以 Google Flow 中的标准 `Mizuki.png` 为参考重新生成。它使用闭眼表情、克制的微笑和轻触玫瑰色领巾的手势。马尾、蝴蝶结和肩膀完整留在裁切范围内。绿色背景只用于抠像，不会出现在 MV 里。

原来的 `friends` 图片在半透明边缘中残留了绿色。我们重新建立了 matte，并恢复前景颜色、清理绿色污染。修复后的素材在黄昏校舍背景上进行过复查，再进入最终导出。

### 图形与文字方向

文字属于物理空间的一部分。

- 日文字形的笔画可以变成制图线或接缝。
- 单词可以被百叶窗、纸张边缘或胶片格遮住。
- `居` 与 `痛` 保留共同的 `たい`，让变化像压力点一样发生。
- `縫い合わせて` 通过接缝和金色接片出现。
- `編み合わせて` 通过四条彩色引线出现。
- `切り取って 笑って` 用裁切框围住笑容。

重要歌词周围保留安静的负空间。当装饰性标签或普通 HUD 会抢走歌词和表演的注意力时，就将其删除。

### 动作方向

动作必须有可见的原因。手在拉，绳子在摆，百叶窗在打开，花瓣在漂移，列车在经过，反射在出现，或者歌词正在改变。

每个交接都按三个部分检查。

1. 变化发生前的最后一帧。
2. 变化发生的物理瞬间。
3. 变化完成后的第一帧。

这样可以避免 MV 变成幻灯片，也能让无声观看时的因果关系保持清楚。

### 音频与歌词时间

提供的 FLAC 是主时钟。LRC 文件提供公开歌词起点。使用 FFmpeg 和 FFprobe 检查时长、采样率、声道和局部波形能量。播放器按照音频时钟映射歌词，并在达到起点之后的第一张 60 fps 画面显示歌词。

路口段的 `2:23.07` cue 通过局部波形窗口进行复查。这个时间点处在较安静的低谷，之后音频开始上升。第一张可见歌词画面与 cue 相差不超过一帧，因此歌词会贴着人声进入，也不会被人为的闪光打断。

### 制作技术栈

这支 MV 使用一套小而可复查的本地技术栈。

| 层级 | 工具 |
| --- | --- |
| 程序化绘制与动作 | JavaScript、Canvas 2D、`web/film.js` |
| 字体与文字 | SVG 路径提取、`web/lettering.js` |
| 浏览器播放器 | HTML、CSS、JavaScript、`web/player.js` |
| 角色生成 | Google Flow，用于指定角色姿势和参考素材 |
| 抠像与边缘修复 | Python、Pillow、NumPy、SciPy，位于 `source/prepare.py` |
| 无头渲染 | Node.js 与 `@napi-rs/canvas` |
| 音视频 | FFmpeg、FFprobe、FLAC、LRC、H.264、AAC |
| 浏览器验证 | Chromium 与 Playwright |
| 审核脚本 | Node 的 timing、pacing、render、review，以及 Python 的 preview 和 match 脚本 |

生成式插画只在需要时使用。大部分视觉身份来自经过设计的排版、矢量文字、遮罩、材料、合成和动作。

### 审核标准

Hachimi 设计流程给出了本片的工作标准。

- 先听，再画。
- 找到可以改变含义的视觉规则。
- 设计交接过程，而不是只设计英雄画面。
- 趁修改成本低时，先用音乐验证动作。
- 把最重要的细节完成在观众视线所在的位置。
- 有声、静音和逐帧都要复查。

最终 MV 还通过了一个实际测试。隐藏角色图像后，图形系统仍然需要有吸引力。关闭声音后，动作的因果关系仍然需要可读。

### 中文结语

这支 MV 没有承诺四个人明年春天一定会回来。它只是为这个可能性留出了一个空间，并且让观众看见这个空间仍然存在。
