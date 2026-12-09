#!/usr/bin/env bash
# Turn the half-cycle frames rendered by scene.py --mode anim (f0000.png ..
# f0384.png: alpha +100 -> -100) into the hero files:
#   Hyperboloid.mp4       home background loop, 2560 wide (it sits under the dark overlay)
#   Hyperboloid_wind.mp4  About loop, keyframe every 8 frames so scroll winding
#                         (_includes/hero-scroll-wind.html) can seek cheaply
#   Hyperboloid.jpg       first frame: poster and home fallback
# The loop is the frames forward then backward (ping-pong), so it closes on
# itself. Usage: encode.sh FRAMES_DIR [OUT_DIR]
set -euo pipefail
frames=$(realpath "$1")
out=${2:-assets/images/Pages/Home}
n=$(ls "$frames"/f*.png | wc -l)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

i=0
for f in $(seq 0 $((n - 1))) $(seq $((n - 2)) -1 1); do
  ln -s "$frames/$(printf 'f%04d.png' "$f")" "$tmp/$(printf '%04d.png' "$i")"
  i=$((i + 1))
done

ffmpeg -v error -y -framerate 24 -i "$tmp/%04d.png" -vf scale=2560:-2 -c:v libx264 -crf 25 -preset slow \
  -pix_fmt yuv420p -movflags +faststart -an "$out/Hyperboloid.mp4"
ffmpeg -v error -y -framerate 24 -i "$tmp/%04d.png" -c:v libx264 -crf 26 -preset slow \
  -g 8 -keyint_min 8 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart -an "$out/Hyperboloid_wind.mp4"
python3 -c "
from PIL import Image
Image.open('$frames/f0000.png').convert('RGB').save('$out/Hyperboloid.jpg', quality=90, optimize=True, progressive=True, subsampling=0)"
ls -la "$out"/Hyperboloid*
