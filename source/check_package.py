#!/usr/bin/env python3
"""Validate the rendered videos and the handoff size cap."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CAP = 50_000_000
VIDEOS = [
    ROOT / "proof" / "IDSMILE-Room-for-the-Reflection.mp4",
    ROOT / "proof" / "IDSMILE-Window-Study.mp4",
]


def inspect_video(path: Path) -> dict:
    result = subprocess.run([
        "ffprobe", "-v", "error", "-show_entries",
        "format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels",
        "-of", "json", str(path),
    ], check=True, capture_output=True, text=True)
    data = json.loads(result.stdout)
    streams = data.get("streams", [])
    if not any(stream.get("codec_name") == "h264" for stream in streams):
        raise SystemExit(f"Missing H.264 video in {path.name}")
    if not any(stream.get("codec_name") == "aac" for stream in streams):
        raise SystemExit(f"Missing AAC audio in {path.name}")
    subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-xerror", "-i", str(path),
                    "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-"], check=True)
    return data


def main() -> None:
    missing = [p.name for p in VIDEOS if not p.exists()]
    if missing:
        raise SystemExit(f"Missing video output(s): {', '.join(missing)}")
    details = {p.name: inspect_video(p) for p in VIDEOS}
    size = sum(p.stat().st_size for p in ROOT.rglob("*") if p.is_file())
    if size > CAP:
        raise SystemExit(f"Package is over the cap: {size:,} > {CAP:,} bytes")
    print(f"Package total: {size:,} bytes ({size / 1_000_000:.2f} MB)")
    for name, data in details.items():
        fmt = data.get("format", {})
        print(f"{name}: {float(fmt.get('duration', 0)):.3f}s, {int(fmt.get('size', 0)):,} bytes")
        for stream in data.get("streams", []):
            if stream.get("codec_name") == "h264":
                print(f"  video {stream.get('width')}x{stream.get('height')} @ {stream.get('r_frame_rate')}")
            else:
                print(f"  audio {stream.get('sample_rate')} Hz, {stream.get('channels')} channels")


if __name__ == "__main__":
    main()
