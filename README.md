<p align="center">
  <img src="web_2/assets/thumbnail.png" alt="IDSMILE · Secret Distance — 曉山瑞希在暮色城市前展示一格小小的胶片" width="100%">
</p>

<h1 align="center">IDSMILE · Secret Distance</h1>

<p align="center">
  一部关于快乐记忆内部距离感的同人音乐短片。<br>
  四位朋友留在同一张照片里，下一格胶片仍然空着。
</p>

<p align="center">
  简体中文 · <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/lmaodick1239/Astra_2/releases/latest/download/IDSMILE.mp4">观看 1080p60 完整影片</a> ·
  <a href="web_2/web/index.html">打开交互式播放器</a> ·
  <a href="web_2/review/highlights.mp4">观看精选片段</a> ·
  <a href="web_2/review/shots.jpg">浏览 83 镜头总览</a>
</p>

---

## 影片介绍

曉山瑞希为宵崎奏、朝比奈真冬和東雲絵名安排了一次神秘旅行。这一天逐渐成为一段可以剪辑、裁切和保存的回忆。要开口邀请大家明年春天再聚一次，却没有那么容易。邀请最终没有说完，片尾也为未来留下一格尚未曝光的胶片。

当前版本长 3 分 00.63 秒，分辨率为 1920 × 1080，帧率为 60 fps，音频为 AAC。歌词节奏遵循项目内附的 LRC。交互式播放器和导出影片共用同一套 Canvas 2D 渲染器。

## 从这里开始

| 想要… | 打开… |
| --- | --- |
| 观看完整影片 | [从 GitHub Releases 下载](https://github.com/lmaodick1239/Astra_2/releases/latest/download/IDSMILE.mp4) |
| 播放、跳转或查看指定镜头 | [交互式播放器](web_2/web/index.html) |
| 了解视觉方向和母题 | [中英双语美术方向](web_2/ART_DIRECTION_EN_ZH.md) |
| 阅读完整的 MV 设计与制作记录 | [最终 MV 设计文档](web_2/FINAL_MV_DESIGN.md) |
| 查看简短观众介绍 | [中英双语观众简介](web_2/VIEWER_INTRO_EN_ZH.md) |
| 按镜头和时间浏览 | [83 镜头分镜表](web_2/STORYBOARD.md) |
| 查看导出检查和动画研究 | [QA 记录](web_2/review/QA.md) |

## 运行播放器

浏览器播放器无需构建。为了完整支持音频和媒体加载，可在当前版本目录运行本地服务器。

```sh
cd web_2
./serve.sh 8594
```

打开服务器打印出的本地地址。服务仅绑定到 `127.0.0.1`。

聚焦画布后，空格键控制播放，方向键用于跳转，暂停时按 Shift 加方向键可逐帧移动。`M` 切换静音，`F` 切换全屏。播放器还支持镜头选择、循环播放、隐藏角色，以及在兼容的 Chromium 浏览器中录制证明视频。

## 制作方式

影片以 1280 × 720 设计坐标绘制，使用 JavaScript、HTML Canvas 2D 和 `Path2D`。Python 工具负责素材处理、节奏检查和几何检查。FFmpeg 与 x264 输出 1080p60 H.264 影片。曉山瑞希、宵崎奏、朝比奈真冬和東雲絵名的角色姿势以提供的参考图为基础，通过 Google Flow 生成。近景使用恢复后的高分辨率角色抠图。

视觉母题中的物件都有明确作用。胶片格登记四位朋友，金色接片连接两段底片，四条彩色线索汇入一张照片。列车反射补回裁切后缺失的语境。第五格始终保持未曝光。

## 重新导出当前版本

依赖项包括 Node.js 24、Python 3、`@napi-rs/canvas` 0.1.80、NumPy、Pillow、支持 x264 的 FFmpeg 和 `ffprobe`。在 `web_2/` 目录安装渲染器并运行导出检查。

```sh
cd web_2
npm install --no-save --no-package-lock @napi-rs/canvas@0.1.80
node source/render.cjs sheet
python3 -B source/check_web.py
python3 -B source/match.py
python3 -B source/export.py
```

导出器会渲染 10,838 帧，并在验证完成后更新 `web_2/IDSMILE.mp4`。如需恢复中断的渲染，可在运行 `source/export.py` 前将 `MV_CACHE` 设为可写缓存目录。完整素材准备和复核流程见[详细制作说明](web_2/README.md)。

## 项目结构

```text
Astra_2/
├── assets/       共用的源素材、音频和歌词时间
├── proof/        早期动画研究和分镜证明
├── source/       早期 Python 渲染器和证明生成脚本
├── web/          早期浏览器播放器原型
├── final/        先前发布的剪辑与复核资料
└── web_2/        当前 83 镜头版本、播放器、源码、素材和 QA
```

`web_2/` 是当前版本。`final/`、`web/` 和根目录的早期设计文件保留供对照与参考。

由于 GitHub 普通 Git 文件有大小限制，两个完整 MP4 作为 [GitHub Release 附件](https://github.com/lmaodick1239/Astra_2/releases)发布。其余代码、素材、预览和制作文档保留在仓库中。下载当前影片后，可将文件放到 `web_2/IDSMILE.mp4`，以运行依赖导出文件的完整检查。

## 复核与设计资料

- [当前版本预览图](web_2/review/preview.jpg)
- [胶片条段落](web_2/review/filmstrip.mp4)
- [列车车窗反射](web_2/review/reflection.mp4)
- [四条线索与团体照片](web_2/review/weave.mp4)
- [樱花树回归段落](web_2/review/cherry.mp4)
- [复核与验证记录](web_2/review/QA.md)
- [母题和故事来源](web_2/DESIGN_SPEC.md)

0:46 的校门场景会继续停留在四位朋友身上，随后切到公交车旁的曉山瑞希。原本简短的想象教室段落被移除，因为它打断了这段情绪的连贯性。

## 灵感来源

本片参考了 RepressedAlliance 的四个开源 MV 工程，每个项目提供了不同的制作思路。

| 项目 | 对本片的启发 |
| --- | --- |
| [MeltDown](https://github.com/RepressedAlliance/Opus5.5-MeltDown) | 让视觉母题在不同场景之间改变含义。 |
| [Young Girl A](https://github.com/RepressedAlliance/CurlewCornice-YoungGirlA) | 将音乐提示与随后出现的视觉回应分开设计。 |
| [Kokoro](https://github.com/RepressedAlliance/Fable5.2-Kokoro) | 让未完成的标记保持清晰，直到故事准备好回应它。 |
| [Lost One’s Weeping](https://github.com/RepressedAlliance/CurlewCornice-LostOnesWeeping) | 先建立稳定的视觉节奏，再让偏离节奏的变化更容易被看见。 |

更多细节见[四个场景研究](web_2/REPO_LESSONS.md)。这些参考影响了设计思路，本项目拥有自己的故事、图像和构图。

## 致谢与版权

《アイディスマイル (IDSMILE)》的词曲作者为 とあ。项目使用的录音署名为 25時、ナイトコードで。角色与 Project Sekai 相关权益归各自创作者和权利人所有。本项目为独立的非商业同人作品，与 SEGA、Colorful Palette、Crypton Future Media、Toa 或演唱者均无关联。

本项目整体没有采用统一授权。歌曲、录音、角色、生成图像、字体和代码可能适用不同的权利说明。重新使用任何内容前，请查看[字体授权说明](web_2/source/Lettering-license.txt)及相关源文件文档。
