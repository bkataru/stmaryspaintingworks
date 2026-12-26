"""Export the curated owner-supplied photos and silent project excerpts.

Run from any directory. --photos or --clips rebuilds only that media type.
The source files in assets/originals/ are local, ignored inputs, never modified.
"""

import argparse
import io
from pathlib import Path
import subprocess

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ORIGINALS = ROOT / "assets" / "originals"
PUBLIC = ROOT / "public"
IMAGE_MAX = 150 * 1024
CLIP_MAX = 3 * 1024 * 1024

PHOTOS = (
    ("WhatsApp Image 2026-12-04 at 7.30.18 PM.jpeg", "painter-patterned-wardrobe"),
    ("WhatsApp Image 2026-12-14 at 3.11.17 PM.jpeg", "kitchen-cabinets-window"),
    ("WhatsApp Image 2026-12-14 at 3.11.17 PM (2).jpeg", "white-wall-mouldings"),
    ("WhatsApp Image 2026-12-04 at 7.32.58 PM.jpeg", "patterned-wardrobe-detail"),
    ("WhatsApp Image 2026-12-14 at 3.11.17 PM (1).jpeg", "kitchen-sink-tall-cabinet"),
    ("WhatsApp Image 2026-11-23 at 4.44.02 PM.jpeg", "white-raised-panel"),
)

# Source, public slug, start seconds, excerpt seconds, poster offset in excerpt.
# The Dec 14 3.15.32 PM upload duplicates the Dec 8 walkthrough; do not export it.
CLIPS = (
    ("WhatsApp Video 2026-12-04 at 7.34.21 PM.mp4", "wall-roller", 32, 16, 4),
    ("WhatsApp Video 2026-12-14 at 3.15.27 PM.mp4", "cabinet-detail-brushwork", 28, 20, 12),
    ("WhatsApp Video 2026-12-08 at 5.49.48 AM.mp4", "wardrobe-walkthrough", 166, 22, 18),
    ("WhatsApp Video 2026-12-04 at 7.34.06 PM.mp4", "ceiling-roller", 12, 16, 4),
)


def enforce_budget(path, maximum):
    size = path.stat().st_size
    if not 0 < size <= maximum:
        path.unlink()
        raise SystemExit(f"{path.name}: {size} bytes exceeds its {maximum}-byte budget")
    print(f"{path.relative_to(ROOT)}: {size} bytes", flush=True)


def save_image(image, destination):
    ImageOps.exif_transpose(image, in_place=True)
    if image.mode != "RGB":
        image = image.convert("RGB")
    image.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
    destination.parent.mkdir(parents=True, exist_ok=True)
    # No EXIF, location data, colour filters, crops or generated details.
    image.save(destination, "JPEG", quality=86, optimize=True, progressive=True)
    enforce_budget(destination, IMAGE_MAX)


def make_photos():
    for source, slug in PHOTOS:
        with Image.open(ORIGINALS / source) as image:
            save_image(image, PUBLIC / "gallery" / f"{slug}.jpg")


def make_clips():
    (PUBLIC / "video").mkdir(parents=True, exist_ok=True)
    for source, slug, start, seconds, poster_offset in CLIPS:
        destination = PUBLIC / "video" / f"{slug}-clip.mp4"
        subprocess.run(
            [
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-ss", str(start), "-i", str(ORIGINALS / source),
                "-t", str(seconds), "-map", "0:v:0", "-an",
                "-map_metadata", "-1", "-map_chapters", "-1",
                "-vf", "fps=24", "-c:v", "libx264", "-preset", "medium",
                "-crf", "24", "-maxrate", "900k", "-bufsize", "1800k",
                "-pix_fmt", "yuv420p", "-threads", "2",
                "-movflags", "+faststart", str(destination),
            ],
            check=True,
        )
        enforce_budget(destination, CLIP_MAX)
        frame = subprocess.check_output(
            [
                "ffmpeg", "-hide_banner", "-loglevel", "error",
                "-ss", str(poster_offset), "-i", str(destination),
                "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "pipe:1",
            ]
        )
        with Image.open(io.BytesIO(frame)) as image:
            save_image(image, PUBLIC / "posters" / f"{slug}-poster.jpg")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--photos", action="store_true")
    selection.add_argument("--clips", action="store_true")
    args = parser.parse_args()
    if not args.clips:
        make_photos()
    if not args.photos:
        make_clips()


if __name__ == "__main__":
    main()
