#!/usr/bin/env python3
"""Render the Window / Afterimage art-direction proof for IDSMILE.

The proof covers 00:34.24–00:45.04 of the supplied master. All graphic
elements are drawn in Pillow at 2x resolution. Character cutouts are used as
small, selectively framed inserts.
"""

from __future__ import annotations

import math
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
PROOF = ROOT / "proof"
W, H = 1280, 720
S = 2
SW, SH = W * S, H * S
FPS = 30
DURATION = 10.8
START = 34.24

INK = "#171A28"
VELLUM = "#F4EFE6"
ROSE = "#C64A70"
COBALT = "#496892"
BLUE_LIGHT = "#C5D0D9"
WARM_LIGHT = "#EEE9DE"
BRASS = "#B89A5E"
MID = "#5E6473"

FONT_PATH = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
FONT_BOLD_PATH = "/home/mizuki/.local/share/fonts/MPLUS1p-ExtraBold.ttf"


def sc(value: float) -> int:
    return round(value * S)


def mix(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def smooth(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    path = FONT_BOLD_PATH if bold and Path(FONT_BOLD_PATH).exists() else FONT_PATH
    return ImageFont.truetype(path, sc(size))


def character_cutout(name: str, dark: str, light: str) -> Image.Image:
    source = Image.open(ASSETS / name).convert("RGBA")
    alpha = source.getchannel("A")
    gray = ImageOps.grayscale(source)
    result = ImageOps.colorize(gray, black=dark, white=light).convert("RGBA")
    result.putalpha(alpha)
    return result


CAST = [
    ("kanade.png", "#273451", "#EBE9E1"),
    ("mafuyu.png", "#273451", "#EBE9E1"),
    ("ena.png", "#273451", "#EBE9E1"),
    ("mizuki-smile.png", "#762946", "#FFF0E8"),
]
FIGURES = [character_cutout(*entry) for entry in CAST]


def window_mask(box: tuple[int, int, int, int], radius: int = 66) -> Image.Image:
    mask = Image.new("L", (SW, SH), 0)
    ImageDraw.Draw(mask).rounded_rectangle(box, radius=sc(radius), fill=255)
    return mask


def place_figure(canvas: Image.Image, index: int, x: float, y: float,
                 w: float, h: float, clip: Image.Image, opacity: float) -> None:
    figure = FIGURES[index]
    max_w, max_h = sc(w), sc(h)
    scale = min(max_w / figure.width, max_h / figure.height)
    size = (max(1, round(figure.width * scale)), max(1, round(figure.height * scale)))
    figure = figure.resize(size, Image.Resampling.LANCZOS)
    alpha = figure.getchannel("A")
    alpha = alpha.point(lambda p: round(p * max(0.0, min(1.0, opacity))))
    figure.putalpha(alpha)
    xx = sc(x) + (sc(w) - figure.width) // 2
    yy = sc(y + h) - figure.height
    layer = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    layer.alpha_composite(figure, (xx, yy))
    layer.putalpha(ImageChopsMultiply(layer.getchannel("A"), clip))
    canvas.alpha_composite(layer)


def ImageChopsMultiply(a: Image.Image, b: Image.Image) -> Image.Image:
    # Kept local to avoid pulling in a separate image-processing dependency.
    from PIL import ImageChops
    return ImageChops.multiply(a, b)


def rounded_panel(canvas: Image.Image, x: float, y: float, w: float, h: float,
                  index: int, opacity: float, t: float) -> None:
    box = (sc(x), sc(y), sc(x + w), sc(y + h))
    mask = window_mask(box)
    base = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    base_draw = ImageDraw.Draw(base)
    base_draw.rounded_rectangle(box, radius=sc(66), fill=(*ImageColorGet(WARM_LIGHT), 255))
    base.putalpha(ImageChopsMultiply(base.getchannel("A"), mask))
    canvas.alpha_composite(base)

    # The reflections are hard-edged translucent shapes, like real panes.
    figure_h = 366 if index != 3 else 354
    figure_w = 184 if index != 3 else 224
    figure_y = 187 if index != 3 else 195
    place_figure(canvas, index, x + (w - figure_w) / 2, figure_y,
                 figure_w, figure_h, mask, opacity)

    reflection = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    rd = ImageDraw.Draw(reflection)
    if index == 3:
        veil = (236, 214, 222, round(40 * opacity))
    else:
        veil = (205, 216, 224, round(65 * opacity))
    # One broad reflection crosses the glass. Its angle changes as the panes open.
    angle_shift = 15 * math.sin(t * 1.1 + index * 0.35)
    rd.polygon([
        (sc(x + 18 + angle_shift), sc(y + 82)),
        (sc(x + 78 + angle_shift), sc(y + 66)),
        (sc(x + w - 22 + angle_shift), sc(y + h - 116)),
        (sc(x + w - 62 + angle_shift), sc(y + h - 100)),
    ], fill=veil)
    reflection.putalpha(ImageChopsMultiply(reflection.getchannel("A"), mask))
    canvas.alpha_composite(reflection)

    frame_layer = transparent_layer()
    draw = ImageDraw.Draw(frame_layer)
    border = round(2.2 * S)
    # A dark housing line and one fine brass inner edge define each real panel.
    draw.rounded_rectangle(box, radius=sc(66), outline=(*ImageColorGet(INK), round(220 * opacity)), width=border)
    inset = sc(8)
    inner_box = (box[0] + inset, box[1] + inset, box[2] - inset, box[3] - inset)
    draw.rounded_rectangle(inner_box, radius=sc(58), outline=(*ImageColorGet(BRASS), round(110 * opacity)), width=sc(1))
    canvas.alpha_composite(frame_layer)


def ImageColorGet(value: str) -> tuple[int, int, int]:
    h = value.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def transparent_layer() -> Image.Image:
    return Image.new("RGBA", (SW, SH), (0, 0, 0, 0))


def draw_background(image: Image.Image, t: float) -> None:
    ImageDraw.Draw(image).rectangle((0, 0, SW, SH), fill=VELLUM)
    layer = transparent_layer()
    draw = ImageDraw.Draw(layer)
    # Sparse architectural marks suggest a room seen through glass.
    for x, alpha in [(64, 38), (1210, 28)]:
        draw.line((sc(x), sc(34), sc(x), sc(686)), fill=(*ImageColorGet(COBALT), alpha), width=sc(1))
    draw.arc((sc(120), sc(-172), sc(1160), sc(865)), start=194, end=346,
             fill=(*ImageColorGet(COBALT), 42), width=sc(1))
    draw.arc((sc(250), sc(-95), sc(1030), sc(793)), start=198, end=342,
             fill=(*ImageColorGet(ROSE), 28), width=sc(1))
    # A quiet, offset horizon line gives the window frames a shared plane.
    draw.line((sc(30), sc(584), sc(1250), sc(584)), fill=(*ImageColorGet(INK), 46), width=sc(1))
    # Small brass registration marks are physical fasteners, not screen UI.
    for x, y in [(86, 75), (1194, 75), (86, 642), (1194, 642)]:
        draw.ellipse((sc(x - 3), sc(y - 3), sc(x + 3), sc(y + 3)), fill=(*ImageColorGet(BRASS), 170))
    image.alpha_composite(layer)


def lyric_for_time(t: float) -> str:
    if t < 1.78:
        return "繋いでたいから"
    if t < 4.97:
        return "外せない　秘め事"
    if t < 8.32:
        return "惹かれあって存在　映すセカイ"
    return "共鳴らせたなら"


def draw_lyric(image: Image.Image, t: float) -> None:
    text = lyric_for_time(t)
    font = load_font(30, bold=True)
    layer = transparent_layer()
    draw = ImageDraw.Draw(layer)
    # Typeset in the lower negative space, as ink belonging to the print.
    x, y = sc(92), sc(616)
    max_chars = max(1, int((t % 4.1) * 5 + 1))
    visible = text[:max_chars]
    draw.text((x, y), visible, font=font, fill=(*ImageColorGet(INK), 245), stroke_width=sc(0))
    bbox = draw.textbbox((x, y), visible, font=font)
    draw.line((bbox[0], sc(665), min(bbox[2], sc(600)), sc(665)), fill=(*ImageColorGet(ROSE), 230), width=sc(3))
    image.alpha_composite(layer)


def draw_light_path(image: Image.Image, t: float, progress: float) -> None:
    layer = transparent_layer()
    draw = ImageDraw.Draw(layer)
    # This single reflected stroke is the visual connection rule.
    left = mix(-40, 116, smooth((t - 0.6) / 0.9))
    right = mix(595, 1260, smooth((t - 4.0) / 1.2))
    if t < 4.0:
        right = mix(550, 605, smooth(t / 4.0))
    y0 = 490 + 7 * math.sin(t * 1.2)
    points = []
    steps = 28
    for k in range(steps + 1):
        f = k / steps
        xx = mix(left, right, f)
        wave = 18 * math.sin(f * math.pi * 2 + t * 1.0) * (0.2 + 0.8 * progress)
        yy = y0 + wave - 24 * math.sin(f * math.pi)
        points.append((round(xx * S), round(yy * S)))
    # A broad, refracted band reads as light on glass rather than a fine strand.
    draw.line(points, fill=(219, 226, 224, 184), width=sc(36), joint="curve")
    draw.line(points, fill=(*ImageColorGet(ROSE), 110), width=sc(18), joint="curve")
    draw.line(points, fill=(255, 251, 241, 230), width=sc(5), joint="curve")
    # One small catch of light travels along the mark at the refrain.
    if t >= 4.4:
        f = (t * 0.24) % 1.0
        px = mix(left, right, f)
        py = y0 - 24 * math.sin(f * math.pi) + 18 * math.sin(f * math.pi * 2 + t)
        draw.ellipse((sc(px - 5), sc(py - 5), sc(px + 5), sc(py + 5)), fill=(*ImageColorGet(WARM_LIGHT), 230))
    image.alpha_composite(layer)


def render_frame(t: float) -> Image.Image:
    canvas = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    draw_background(canvas, t)

    target_x = [84, 384, 684, 984]
    collapsed = [522, 530, 538, 546]
    open_amount = smooth((t - 4.04) / 0.98)
    reveal = smooth((t - 1.72) / 3.25)
    y = 82
    panel_w, panel_h = 212, 472
    # A clean fan-out at the chorus lets the portraits make one shared image.
    order = [0, 1, 2, 3]
    for i in order:
        x = mix(collapsed[i], target_x[i], open_amount)
        opacity = (0.15 + 0.3 * reveal) if i < 3 else 0.98
        if t >= 4.9:
            opacity = 1.0
        # Slight, controlled parallax keeps the window frames physically legible.
        x += 3.2 * math.sin(t * 0.7 + i * 0.6) * (0.2 + 0.8 * open_amount)
        rounded_panel(canvas, x, y + 4 * math.sin(t * 0.42 + i), panel_w, panel_h,
                      i, opacity, t)

    # A faint curved track behind the windows reveals that each pane can slide.
    track_layer = transparent_layer()
    draw = ImageDraw.Draw(track_layer)
    draw.line((sc(90), sc(576), sc(1190), sc(576)), fill=(*ImageColorGet(MID), 45), width=sc(1))
    for i, cx in enumerate([190, 490, 790, 1090]):
        draw.ellipse((sc(cx - 3), sc(571), sc(cx + 3), sc(577)), fill=(*ImageColorGet(BRASS), 115 if i < 3 else 180))
    canvas.alpha_composite(track_layer)

    draw_light_path(canvas, t, open_amount)
    draw_lyric(canvas, t)
    # Very fine print tooth, fixed to the frame so stillness remains visible.
    grain_layer = transparent_layer()
    d = ImageDraw.Draw(grain_layer)
    for n in range(11):
        x = (73 * n + 31) % W
        y0 = (131 * n + 47) % H
        d.ellipse((sc(x), sc(y0), sc(x + 1), sc(y0 + 1)), fill=(23, 26, 40, 30))
    canvas.alpha_composite(grain_layer)

    frame = canvas.convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
    return frame


def export_video() -> None:
    PROOF.mkdir(parents=True, exist_ok=True)
    silent = PROOF / "window-study-silent.mp4"
    final = PROOF / "IDSMILE-Window-Study.mp4"
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
        "-r", str(FPS), "-i", "pipe:0", "-an", "-c:v", "libx264",
        "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(silent),
    ]
    process = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    assert process.stdin is not None
    frame_count = round(DURATION * FPS)
    for frame_number in range(frame_count):
        t = frame_number / FPS
        frame = render_frame(t)
        process.stdin.write(frame.tobytes())
        if frame_number % 60 == 0:
            print(f"Rendered {frame_number}/{frame_count} frames", flush=True)
    process.stdin.close()
    status = process.wait()
    if status != 0:
        raise RuntimeError(f"silent FFmpeg render failed with exit code {status}")

    merge = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(silent), "-ss", str(START), "-t", str(DURATION),
        "-i", str(ASSETS / "IDSMILE-master.flac"),
        "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
        "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2",
        "-shortest", "-movflags", "+faststart", str(final),
    ]
    subprocess.run(merge, check=True)
    silent.unlink(missing_ok=True)
    print(f"Wrote {final} ({final.stat().st_size:,} bytes)")


def make_contact_sheet() -> None:
    times = [0.6, 2.8, 4.9, 7.0, 10.2]
    thumbs = [render_frame(t).resize((480, 270), Image.Resampling.LANCZOS) for t in times]
    sheet = Image.new("RGB", (480 * 2, 300 * 3), VELLUM)
    draw = ImageDraw.Draw(sheet)
    for idx, (time, thumb) in enumerate(zip(times, thumbs)):
        x, y = (idx % 2) * 480, (idx // 2) * 300
        sheet.paste(thumb, (x, y))
        draw.text((x + 12, y + 274), f"+{time:04.1f}s  /  master {START + time:05.2f}s",
                  font=ImageFont.truetype(FONT_PATH, 16), fill=INK)
    sheet.save(PROOF / "window-study-contact.jpg", quality=88, optimize=True)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "contact":
        make_contact_sheet()
    else:
        export_video()
        make_contact_sheet()
