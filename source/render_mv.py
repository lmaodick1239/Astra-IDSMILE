#!/usr/bin/env python3
"""Build a complete vector-led IDSMILE MV cut from the Windowworld brief."""

from __future__ import annotations

import math
import re
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

import render_proof as art


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
OUTPUT = ROOT / "proof" / "IDSMILE-Room-for-the-Reflection.mp4"
FPS = 30
W, H, S = 1280, 720, 2
SW, SH = W * S, H * S
DURATION = 180.631474
FRAMES = math.ceil(DURATION * FPS)

INK = "#171A28"
VELLUM = "#F4EFE6"
ROSE = "#C64A70"
COBALT = "#496892"
BRASS = "#B89A5E"
FOG = "#D7DFE0"

SEGMENTS = [
    (0.00, 6.35), (6.35, 16.50), (16.50, 35.75), (35.75, 38.75),
    (38.75, 61.50), (61.50, 64.75), (64.75, 82.75), (82.75, 85.75),
    (85.75, 108.50), (108.50, 116.00), (116.00, 125.50), (125.50, 143.25),
    (143.25, 152.25), (152.25, 176.25), (176.25, 180.631474),
]


def sc(value: float) -> int:
    return round(value * S)


def smooth(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def mix(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def rgb(value: str) -> tuple[int, int, int]:
    return art.ImageColorGet(value)


def transparent_layer() -> Image.Image:
    return Image.new("RGBA", (SW, SH), (0, 0, 0, 0))


def figure_from(name: str, dark: str, light: str) -> Image.Image:
    source = Image.open(ASSETS / name).convert("RGBA")
    alpha = source.getchannel("A")
    gray = ImageOps.grayscale(source)
    result = ImageOps.colorize(gray, black=dark, white=light).convert("RGBA")
    result.putalpha(alpha)
    return result


KAN = figure_from("kanade.png", "#273451", "#EBE9E1")
MAF = figure_from("mafuyu.png", "#273451", "#EBE9E1")
ENA = figure_from("ena.png", "#273451", "#EBE9E1")
MIZU = figure_from("mizuki-smile.png", "#762946", "#FFF0E8")
REACH = figure_from("mizuki-reach.png", "#762946", "#FFF0E8") if (ASSETS / "mizuki-reach.png").exists() else MIZU
CALM = figure_from("mizuki-calm.png", "#542941", "#FFF0E8") if (ASSETS / "mizuki-calm.png").exists() else MIZU
UNMASKED = figure_from("mizuki-unmasked.png", "#542941", "#FFF0E8") if (ASSETS / "mizuki-unmasked.png").exists() else MIZU
FIGURES = [KAN, MAF, ENA, MIZU]


def parse_lyrics() -> list[tuple[float, str]]:
    out: list[tuple[float, str]] = []
    pattern = re.compile(r"^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$")
    for line in (ASSETS / "IDS.lrc").read_text(encoding="utf-8").splitlines():
        match = pattern.match(line.strip())
        if match:
            minute, second, text = match.groups()
            out.append((int(minute) * 60 + float(second), text.strip()))
    return out


LYRICS = parse_lyrics()


def active_lyric(t: float) -> str:
    result = ""
    for stamp, text in LYRICS:
        if stamp > t:
            break
        result = text
    return result


def frame_background(canvas: Image.Image, t: float, dark: bool = False) -> None:
    base = INK if dark else VELLUM
    ImageDraw.Draw(canvas).rectangle((0, 0, SW, SH), fill=base)
    layer = transparent_layer()
    d = ImageDraw.Draw(layer)
    if dark:
        for x in [74, 1205]:
            d.line((sc(x), sc(30), sc(x), sc(690)), fill=(244, 239, 230, 50), width=sc(1))
        d.arc((sc(100), sc(-140), sc(1190), sc(880)), 190, 350,
              fill=(198, 74, 112, 105), width=sc(2))
    else:
        d.arc((sc(120), sc(-180), sc(1160), sc(880)), 194, 346,
              fill=(*rgb(COBALT), 46), width=sc(1))
        d.arc((sc(250), sc(-80), sc(1030), sc(790)), 195, 345,
              fill=(*rgb(ROSE), 28), width=sc(1))
        d.line((sc(40), sc(585), sc(1240), sc(585)), fill=(*rgb(INK), 42), width=sc(1))
        for x in [65, 1215]:
            d.line((sc(x), sc(35), sc(x), sc(685)), fill=(*rgb(COBALT), 36), width=sc(1))
    canvas.alpha_composite(layer)


def draw_pane(canvas: Image.Image, index: int, x: float, y: float, w: float, h: float,
              t: float, opacity: float = 1.0, figure: Image.Image | None = None,
              glass: str = "#F0ECE3", reflection: bool = True, crop_top: float = 0.0) -> None:
    box = (sc(x), sc(y), sc(x + w), sc(y + h))
    mask = Image.new("L", (SW, SH), 0)
    ImageDraw.Draw(mask).rounded_rectangle(box, radius=sc(min(62, w * 0.25)), fill=255)
    pane = transparent_layer()
    ImageDraw.Draw(pane).rounded_rectangle(box, radius=sc(min(62, w * 0.25)),
        fill=(*rgb(glass), round(255 * opacity)))
    pane.putalpha(art.ImageChopsMultiply(pane.getchannel("A"), mask))
    canvas.alpha_composite(pane)

    subject = figure if figure is not None else FIGURES[index]
    max_w = w * 0.76
    max_h = h * (0.78 - crop_top * 0.18)
    scale = min(sc(max_w) / subject.width, sc(max_h) / subject.height)
    resized = subject.resize((max(1, round(subject.width * scale)), max(1, round(subject.height * scale))), Image.Resampling.LANCZOS)
    alpha = resized.getchannel("A").point(lambda p: round(p * max(0.0, min(1.0, opacity))))
    resized.putalpha(alpha)
    xx = sc(x + (w - resized.width / S) / 2)
    yy = sc(y + h) - resized.height
    character_layer = transparent_layer()
    character_layer.alpha_composite(resized, (xx, yy))
    character_layer.putalpha(art.ImageChopsMultiply(character_layer.getchannel("A"), mask))
    canvas.alpha_composite(character_layer)

    if reflection:
        glass_layer = transparent_layer()
        gd = ImageDraw.Draw(glass_layer)
        drift = 12 * math.sin(t * 0.55 + index * 0.8)
        gd.polygon([(sc(x + 18 + drift), sc(y + 84)), (sc(x + 60 + drift), sc(y + 69)),
                    (sc(x + w - 18 + drift), sc(y + h - 145)), (sc(x + w - 52 + drift), sc(y + h - 129))],
                   fill=(206, 216, 224, round(39 * opacity)))
        glass_layer.putalpha(art.ImageChopsMultiply(glass_layer.getchannel("A"), mask))
        canvas.alpha_composite(glass_layer)

    edge_layer = transparent_layer()
    ed = ImageDraw.Draw(edge_layer)
    ed.rounded_rectangle(box, radius=sc(min(62, w * 0.25)), outline=(*rgb(INK), round(220 * opacity)), width=sc(2))
    inset = sc(7)
    ed.rounded_rectangle((box[0] + inset, box[1] + inset, box[2] - inset, box[3] - inset),
                         radius=sc(min(54, w * 0.22)), outline=(*rgb(BRASS), round(100 * opacity)), width=sc(1))
    canvas.alpha_composite(edge_layer)


def draw_light_band(canvas: Image.Image, t: float, start_x: float = 40, end_x: float = 1240,
                    base_y: float = 428, progress: float = 1.0, offset: float = 0.0,
                    broken: bool = False) -> None:
    layer = transparent_layer()
    d = ImageDraw.Draw(layer)
    pts = []
    n = 50
    for k in range(n + 1):
        f = k / n
        x = mix(start_x, end_x, f)
        y = base_y + 15 * math.sin(f * math.pi * 2 + t * 0.7) * (0.25 + 0.75 * progress)
        y -= 21 * math.sin(f * math.pi)
        # Glass boundaries refract the band. Each segment carries a slight new angle.
        for boundary in (0.25, 0.5, 0.75):
            y += (9 if boundary == 0.5 else -6) * smooth((f - boundary) / 0.025)
        y += offset
        if broken and 0.70 < f < 0.75:
            y += 14
        pts.append((round(sc(x)), round(sc(y))))
    d.line(pts, fill=(207, 219, 223, 175), width=sc(36), joint="curve")
    d.line(pts, fill=(*rgb(ROSE), 92), width=sc(18), joint="curve")
    d.line(pts, fill=(255, 250, 240, 225), width=sc(5), joint="curve")
    canvas.alpha_composite(layer)


def draw_lyric(canvas: Image.Image, t: float, dark: bool = False) -> None:
    text = active_lyric(t)
    if not text:
        return
    layer = transparent_layer()
    d = ImageDraw.Draw(layer)
    font_size = 28 if len(text) < 16 else 24
    font = art.load_font(font_size, bold=True)
    fill = (244, 239, 230, 245) if dark else (23, 26, 40, 245)
    x, y = sc(92), sc(627)
    d.text((x, y), text, font=font, fill=fill, stroke_width=0)
    box = d.textbbox((x, y), text, font=font)
    accent = (*rgb(ROSE), 230)
    d.line((box[0], sc(675), min(box[2], sc(780)), sc(675)), fill=accent, width=sc(3))
    canvas.alpha_composite(layer)


def draw_solo(canvas: Image.Image, t: float, p: float, figure: Image.Image = MIZU,
              glass: str = "#F0ECE3", x: float = 475, y: float = 72,
              w: float = 330, h: float = 520, opacity: float = 1.0) -> None:
    draw_pane(canvas, 3, x, y, w, h, t, opacity, figure, glass=glass)


def draw_group(canvas: Image.Image, t: float, p: float, mode: str = "meet") -> None:
    xs = [84, 384, 684, 984]
    ys = [84, 84, 84, 84]
    widths = [212, 212, 212, 212]
    heights = [474, 474, 474, 474]
    if mode == "meet":
        gather = smooth(p / 0.065)
        spread = [492, 500, 508, 516]
        for i in range(4):
            x = mix(spread[i], xs[i], gather)
            if p > 0.48:
                x += (i - 1.5) * 5 * smooth((p - 0.48) / 0.32)
            draw_pane(canvas, i, x, ys[i], widths[i], heights[i], t,
                      1.0, glass=("#F2EDE2" if i != 3 else "#F7E7E9"))
        draw_light_band(canvas, t, progress=smooth(p / 0.35), offset=0)
    elif mode == "lost":
        # The repeated entrance drifts out of phase as each pane tries to correct the last.
        offsets = [-17, 10, -12, 30]
        opening = smooth(p / 0.065)
        for i in range(4):
            target = xs[i] + offsets[i] * smooth(p / 0.55)
            echo_x = mix(516 + i * 8, target, opening)
            echo_y = ys[i] + (i % 2) * 10 * smooth(p / 0.7)
            draw_pane(canvas, i, echo_x, echo_y, widths[i], heights[i], t,
                      1.0, glass=("#E8E9E8" if i != 3 else "#F4E4E7"))
            if p > 0.35:
                # One offset contour records the previous viewing angle.
                edge = transparent_layer()
                ed = ImageDraw.Draw(edge)
                ed.rounded_rectangle((sc(echo_x + 9), sc(echo_y + 7), sc(echo_x + widths[i] - 6), sc(echo_y + heights[i] - 5)),
                                     radius=sc(52), outline=(*rgb(COBALT), 95), width=sc(1))
                canvas.alpha_composite(edge)
        draw_light_band(canvas, t, progress=0.85, offset=10 * math.sin(p * math.pi), broken=True)
    elif mode == "gap":
        # The last pane is intentionally short of its mark.
        offsets = [0, 0, 0, 46]
        y_offsets = [0, 0, 0, -14]
        opening = smooth(p / 0.065)
        for i in range(4):
            x = mix(516 + i * 8, xs[i] + offsets[i], opening)
            y = ys[i] + y_offsets[i]
            figure = REACH if i == 3 else FIGURES[i]
            draw_pane(canvas, i, x, y, widths[i], heights[i], t, 1.0, figure,
                      glass=("#F0ECE3" if i != 3 else "#F7E8E9"))
        draw_light_band(canvas, t, progress=1.0, offset=-4, broken=False)


def draw_train(canvas: Image.Image, t: float, p: float) -> None:
    layer = transparent_layer()
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle((sc(70), sc(105), sc(1210), sc(490)), radius=sc(52),
                        fill=(224, 230, 231, 255), outline=(*rgb(INK), 220), width=sc(3))
    d.rectangle((sc(82), sc(402), sc(1198), sc(489)), fill=(23, 26, 40, 255))
    # The horizon outside the train slips by. The empty seat-width stays fixed.
    drift = (p * 260) % 300
    for i in range(7):
        x = 110 + i * 190 - drift
        d.rectangle((sc(x), sc(130), sc(x + 95), sc(366)), fill=(192, 208, 215, 150))
    d.line((sc(86), sc(414), sc(1190), sc(414)), fill=(*rgb(BRASS), 230), width=sc(4))
    canvas.alpha_composite(layer)
    placements = [(KAN, 175), (MAF, 395), (ENA, 615), (CALM, 1000)]
    for figure, x in placements:
        draw_pane(canvas, 0, x, 136, 165, 360, t, 0.94, figure,
                  glass="#E4E9E7", reflection=False)
    band_layer = transparent_layer()
    bd = ImageDraw.Draw(band_layer)
    for k in range(5):
        x = (k * 280 + 120 + p * 360) % 1320 - 60
        bd.polygon([(sc(x), sc(120)), (sc(x + 32), sc(120)), (sc(x + 210), sc(392)),
                    (sc(x + 166), sc(392))], fill=(244, 239, 230, 55))
    canvas.alpha_composite(band_layer)
    draw_light_band(canvas, t, start_x=140, end_x=1130, base_y=445, progress=p, offset=0)


def draw_corridor(canvas: Image.Image, t: float, p: float) -> None:
    layer = transparent_layer()
    d = ImageDraw.Draw(layer)
    # A depth reveal from four panes to a long station gallery.
    for i in range(8):
        depth = i / 7
        w = mix(76, 208, depth)
        h = mix(230, 490, depth)
        x = mix(612, 75 + i * 155, depth)
        y = mix(200, 92, depth)
        d.rounded_rectangle((sc(x), sc(y), sc(x + w), sc(y + h)), radius=sc(30),
                            outline=(23, 26, 40, round(200 * (0.35 + 0.65 * depth))), width=sc(2))
    canvas.alpha_composite(layer)
    for i in range(4):
        x = [82, 360, 654, 960][i] + 13 * math.sin(p * 2.0 + i)
        draw_pane(canvas, i, x, 108, 190, 430, t, 0.68, glass="#E9E8E5")
    draw_light_band(canvas, t, progress=0.8, offset=20 * math.sin(p * math.pi), broken=True)


def draw_empty_hall(canvas: Image.Image, t: float, p: float) -> None:
    layer = transparent_layer()
    d = ImageDraw.Draw(layer)
    d.rectangle((0, 0, SW, SH), fill=(23, 26, 40, 255))
    horizon = 390 + 25 * math.sin(p * math.pi)
    d.polygon([(0, sc(horizon)), (sc(1280), sc(horizon - 45)), (sc(1280), sc(720)), (0, sc(720))],
              fill=(29, 36, 55, 255))
    # The four reflections have outlasted the people who made them.
    for i in range(9):
        x = 115 + i * 136
        top = 80 + (i % 3) * 22
        d.rounded_rectangle((sc(x), sc(top), sc(x + 90), sc(535 - (i % 2) * 22)), radius=sc(34),
                            outline=(227, 223, 212, 100), width=sc(2))
        if i in (1, 3, 5, 7):
            d.polygon([(sc(x + 16), sc(top + 70)), (sc(x + 39), sc(top + 60)),
                       (sc(x + 83), sc(490)), (sc(x + 54), sc(495))], fill=(198, 74, 112, 60))
    d.line((sc(50), sc(596), sc(1230), sc(535)), fill=(198, 74, 112, 165), width=sc(11))
    canvas.alpha_composite(layer)
    # Pull away slowly while the reflections remain in their original positions.
    layer = transparent_layer()
    d2 = ImageDraw.Draw(layer)
    d2.line((sc(20), sc(536 + 28 * math.sin(p * 3)), sc(1220), sc(536 - 20 * math.sin(p * 2))),
            fill=(*rgb(VELLUM), 80), width=sc(2))
    canvas.alpha_composite(layer)


def draw_scene(t: float) -> Image.Image:
    for i, (start, end) in enumerate(SEGMENTS):
        if start <= t < end or (i == len(SEGMENTS) - 1 and t >= start):
            seg, local = i, max(0.0, t - start)
            p = min(1.0, local / max(0.01, end - start))
            break
    else:
        seg, local, p = 14, 0.0, 1.0

    dark = seg in (12,)
    canvas = Image.new("RGBA", (SW, SH), (0, 0, 0, 0))
    frame_background(canvas, t, dark=dark)

    if seg == 0:
        draw_solo(canvas, t, p, MIZU, x=462, y=70, w=356, h=520)
        # The bead's ring grows into the first full window contour.
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        radius = 14 + 76 * smooth(p)
        cx, cy = 640, 253
        d.ellipse((sc(cx - radius), sc(cy - radius), sc(cx + radius), sc(cy + radius)),
                  outline=(*rgb(ROSE), 200), width=sc(2))
        d.ellipse((sc(cx - 6), sc(cy - 6), sc(cx + 6), sc(cy + 6)), fill=(*rgb(BRASS), 210))
        canvas.alpha_composite(layer)
        if t > 4.25:
            d = ImageDraw.Draw(canvas)
            d.text((sc(404), sc(598)), "アイディスマイル", font=art.load_font(46, bold=True), fill=INK)
    elif seg == 1:
        # Accessory choices pass across the mirror while the protagonist stays in control of the frame.
        for i, x in enumerate([94, 374, 654]):
            alpha = 0.28 + 0.18 * math.sin(p * math.pi + i)
            draw_pane(canvas, i, x, 150, 182, 410, t, alpha, figure=FIGURES[i], glass="#E5E6E3")
        draw_pane(canvas, 3, 906, 92, 270, 485, t, 1.0, figure=MIZU, glass="#F6E9E9")
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        for i, (x, color) in enumerate([(180, COBALT), (252, BRASS), (324, ROSE)]):
            y = 183 + 18 * math.sin(p * math.pi * 2 + i)
            d.ellipse((sc(x - 18), sc(y - 18), sc(x + 18), sc(y + 18)), fill=(*rgb(color), 170))
        canvas.alpha_composite(layer)
    elif seg == 2:
        draw_group(canvas, t, p, mode="meet")
        if p > 0.70:
            layer = transparent_layer()
            d = ImageDraw.Draw(layer)
            # A frame edge creates the dead end, then Mizuki angles her pane toward the others.
            x = 1015 + 25 * math.sin(p * math.pi)
            d.rectangle((sc(x), sc(85), sc(x + 20), sc(570)), fill=(*rgb(INK), 150))
            canvas.alpha_composite(layer)
    elif seg == 3:
        draw_solo(canvas, t, p, MIZU, x=500, y=54, w=280, h=550, glass="#EDF0EB")
        # Breath clouds the pane. The cleared circle remains small until the chorus.
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        d.rounded_rectangle((sc(501), sc(55), sc(779), sc(604)), radius=sc(52), fill=(225, 231, 230, 94))
        cx, cy = 637, 260
        radius = 18 + 20 * smooth(p)
        d.ellipse((sc(cx - radius), sc(cy - radius), sc(cx + radius), sc(cy + radius)), fill=(244, 239, 230, 40))
        canvas.alpha_composite(layer)
        draw_light_band(canvas, t, start_x=420, end_x=870, base_y=455, progress=0.4)
    elif seg == 4:
        draw_group(canvas, t, p, mode="meet")
        # A frame catches on the repeated image and changes the sightline, not the people.
        if t >= 51.05:
            layer = transparent_layer()
            d = ImageDraw.Draw(layer)
            amount = smooth((t - 51.05) / 1.2)
            x = 672 + 42 * amount
            d.rectangle((sc(x), sc(65), sc(x + 21), sc(574)), fill=(*rgb(INK), 160))
            canvas.alpha_composite(layer)
        if t >= 53.61:
            layer = transparent_layer()
            ImageDraw.Draw(layer).rectangle((sc(978), sc(83), sc(1198), sc(562)), fill=(23, 26, 40, 40))
            canvas.alpha_composite(layer)
    elif seg == 5:
        draw_pane(canvas, 0, 180, 103, 400, 466, t, 1.0, figure=KAN, glass="#EDF0EB")
        draw_pane(canvas, 3, 700, 103, 400, 466, t, 0.94, figure=MIZU, glass="#F7E8E9")
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        d.text((sc(292), sc(285)), "いたい", font=art.load_font(40, bold=True), fill=INK)
        d.text((sc(820), sc(285)), "いたい", font=art.load_font(40, bold=True), fill=ROSE)
        d.line((sc(620), sc(155), sc(620), sc(538)), fill=(*rgb(BRASS), 160), width=sc(2))
        canvas.alpha_composite(layer)
        if p < 0.6:
            draw_light_band(canvas, t, start_x=320, end_x=930, base_y=486, progress=1 - p)
    elif seg == 6:
        draw_train(canvas, t, p)
        # The train keeps the one-seat gap constant while station light crosses it.
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        gap_x = 880
        d.rectangle((sc(gap_x), sc(185), sc(gap_x + 72), sc(417)), fill=(23, 26, 40, 28))
        canvas.alpha_composite(layer)
    elif seg == 7:
        draw_solo(canvas, t, p, MIZU, x=500, y=54, w=280, h=550, glass="#EDF0EB")
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        d.ellipse((sc(605), sc(218), sc(669), sc(282)), fill=(244, 239, 230, 85))
        d.ellipse((sc(605), sc(218), sc(669), sc(282)), outline=(*rgb(ROSE), 210), width=sc(3))
        canvas.alpha_composite(layer)
    elif seg == 8:
        draw_group(canvas, t, p, mode="lost")
        if p > 0.35:
            # The repeated smile is hidden behind a moving window edge.
            layer = transparent_layer()
            d = ImageDraw.Draw(layer)
            shutter_x = 785 + 170 * math.sin(p * math.pi * 2)
            d.rectangle((sc(shutter_x), sc(88), sc(shutter_x + 70), sc(566)), fill=(23, 26, 40, 46))
            canvas.alpha_composite(layer)
    elif seg == 9:
        draw_group(canvas, t, p, mode="meet")
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        # Several clearings are made by fingertips, each beginning where another surface ends.
        for i in range(3):
            x = 220 + i * 330 + 26 * math.sin(p * math.pi * 2 + i)
            d.ellipse((sc(x - 22), sc(202 + i * 62), sc(x + 22), sc(246 + i * 62)), fill=(244, 239, 230, 70))
        canvas.alpha_composite(layer)
        draw_light_band(canvas, t, progress=0.6 + 0.3 * p, offset=-18 + 32 * p)
    elif seg == 10:
        draw_pane(canvas, 3, 490, 75, 300, 515, t, 0.82, figure=MIZU, glass="#F6E9E9")
        lag = 18 * (1 - smooth((p - 0.62) / 0.24))
        draw_pane(canvas, 3, 490 - lag, 75, 300, 515, t, 0.28, figure=MIZU, glass="#F6E9E9", reflection=False)
        draw_light_band(canvas, t, start_x=300, end_x=980, base_y=428, progress=0.55, offset=12)
    elif seg == 11:
        draw_empty_hall(canvas, t, p)
        if p > 0.72:
            layer = transparent_layer()
            d = ImageDraw.Draw(layer)
            cx = 640 + 200 * math.sin(p * math.pi)
            d.ellipse((sc(cx - 24), sc(270), sc(cx + 24), sc(318)), fill=(198, 74, 112, 150))
            canvas.alpha_composite(layer)
    elif seg == 12:
        draw_solo(canvas, t, p, UNMASKED, x=500, y=62, w=280, h=522, glass="#30374A")
        draw_pane(canvas, 2, 930, 132, 210, 414, t, 0.55, figure=ENA,
                  glass="#30374A", reflection=False)
        # Condensation connects the room and its reflection for one held look.
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        radius = 14 + 88 * smooth(p)
        d.ellipse((sc(640 - radius), sc(260 - radius), sc(640 + radius), sc(260 + radius)),
                  fill=(244, 239, 230, 18), outline=(244, 239, 230, 120), width=sc(2))
        d.ellipse((sc(938), sc(300), sc(1138), sc(550)), outline=(198, 74, 112, 175), width=sc(3))
        d.ellipse((sc(964), sc(327), sc(1112), sc(525)), fill=(244, 239, 230, 24))
        canvas.alpha_composite(layer)
    elif seg == 13:
        draw_group(canvas, t, p, mode="gap")
        # Let Ena's reflection turn toward Mizuki without correcting the panel.
        draw_light_band(canvas, t, progress=1.0, offset=-14, broken=False)
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        d.arc((sc(920), sc(160), sc(1215), sc(495)), 55, 290, fill=(*rgb(BRASS), 150), width=sc(2))
        canvas.alpha_composite(layer)
    else:
        draw_group(canvas, t, p, mode="gap")
        # The two readings stay in kana, separated by focus rather than explanation.
        layer = transparent_layer()
        d = ImageDraw.Draw(layer)
        if p > 0.22:
            d.text((sc(190), sc(245)), "いたい", font=art.load_font(26, bold=True), fill=INK)
            d.text((sc(870), sc(245)), "いたい", font=art.load_font(26, bold=True), fill=ROSE)
        if p > 0.55:
            y = mix(312, 438, smooth((p - 0.55) / 0.45))
            d.ellipse((sc(762), sc(y - 8), sc(778), sc(y + 8)), fill=(255, 250, 240, 220))
        canvas.alpha_composite(layer)
        if p > 0.75:
            # End on the open registration, without a final alignment or fade-to-black.
            hold = transparent_layer()
            hd = ImageDraw.Draw(hold)
            hd.line((sc(978), sc(86), sc(978), sc(561)), fill=(*rgb(INK), 100), width=sc(1))
            canvas.alpha_composite(hold)

    draw_lyric(canvas, t, dark=dark)
    return canvas.convert("RGB").resize((W, H), Image.Resampling.LANCZOS)


def render() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    silent = OUTPUT.with_name(".windowworld-silent.mp4")
    ffmpeg = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "pipe:0", "-an", "-c:v", "libx264", "-preset", "medium",
        "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(silent),
    ]
    process = subprocess.Popen(ffmpeg, stdin=subprocess.PIPE)
    assert process.stdin is not None
    for frame_no in range(FRAMES):
        time = frame_no / FPS
        process.stdin.write(draw_scene(time).tobytes())
        if frame_no % 600 == 0:
            print(f"Rendered {frame_no}/{FRAMES} frames ({time:06.2f}s)", flush=True)
    process.stdin.close()
    status = process.wait()
    if status != 0:
        raise RuntimeError(f"video render failed with exit code {status}")
    merge = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(silent), "-i", str(ASSETS / "IDSMILE-master.flac"),
        "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac",
        "-b:a", "160k", "-ar", "44100", "-ac", "2", "-shortest",
        "-movflags", "+faststart", str(OUTPUT),
    ]
    subprocess.run(merge, check=True)
    silent.unlink(missing_ok=True)
    print(f"Wrote {OUTPUT} ({OUTPUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    render()
