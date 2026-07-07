"""Trim verified-PD source audio into ~12s web clips with fades.

python subprocess only (never measure media through bash pipes — RTK gotcha).
Outputs public/audio/<name>.mp3 (~96kbps) + duration report.
"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src" / "audio"
OUT = ROOT / "public" / "audio"
OUT.mkdir(parents=True, exist_ok=True)

# name -> (source, start_sec, dur_sec)
CLIPS = {
    "bach": ("bach-wtc-prelude1.ogg", 0.0, 13),
    "mozart": ("mozart-k545-allegro.ogg", 0.0, 12),
    "beethoven": ("beethoven-pathetique-1.ogg", 0.0, 13),
    "livery": ("livery-stable-blues-1917.ogg", 42.0, 12),   # barnyard horn breaks
    "dippermouth": ("dippermouth-blues-1923.flac", 60.0, 13),
    "armstrong": ("st-louis-blues-1925.mp3", 14.0, 13),
    "bessie": ("downhearted-blues-1923.ogg", 34.0, 13),
    "dvorak": ("dvorak-new-world-largo.ogg", 52.0, 14),     # cor anglais theme
    "rhapsody": ("rhapsody-in-blue-1924.ogg", 0.0, 14),     # the glissando
}


def duration(path):
    r = subprocess.run(["ffprobe", "-v", "quiet", "-print_format", "json",
                        "-show_format", str(path)], capture_output=True, text=True)
    return float(json.loads(r.stdout)["format"]["duration"])


def main():
    for name, (src, start, dur) in CLIPS.items():
        p = SRC / src
        total = duration(p)
        start = min(start, max(0, total - dur - 1))
        dst = OUT / f"{name}.mp3"
        cmd = ["ffmpeg", "-y", "-v", "error", "-ss", str(start), "-t", str(dur), "-i", str(p),
               "-af", f"afade=t=in:d=0.6,afade=t=out:st={dur-1.2}:d=1.2,loudnorm=I=-17:TP=-1.5",
               "-ac", "1", "-b:a", "96k", str(dst)]
        subprocess.run(cmd, check=True)
        print(f"{name}: src {total:.0f}s -> clip {duration(dst):.1f}s  {dst.stat().st_size//1024}KB")


if __name__ == "__main__":
    main()
