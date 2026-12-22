"""Generate a silent VP8 WebM CRT snow loop. Requires Pillow with WebP support."""
import io
import os
import struct
from pathlib import Path
from PIL import Image, ImageChops, features

if not features.check("webp"):
    raise SystemExit("Pillow must include WebP support.")

WIDTH, HEIGHT, FPS, SECONDS = 360, 270, 20, 3.4
OUTPUT = Path(__file__).resolve().parents[1] / "public" / "crt-static.webm"

def vint(value):
    for size in range(1, 9):
        if value < (1 << (7 * size)) - 1:
            return ((1 << (7 * size)) | value).to_bytes(size, "big")
    raise ValueError("Element too large")

def element(tag, data):
    return bytes.fromhex(tag) + vint(len(data)) + data

def uint(tag, value):
    return element(tag, value.to_bytes(max(1, (value.bit_length() + 7) // 8), "big"))

def string(tag, value):
    return element(tag, value.encode("ascii"))

def vp8_frame():
    snow = Image.frombytes("L", (WIDTH, HEIGHT), os.urandom(WIDTH * HEIGHT))
    snow = ImageChops.multiply(snow, scanlines).convert("RGB")
    encoded = io.BytesIO()
    snow.save(encoded, format="WEBP", quality=16, method=2, lossless=False)
    data = encoded.getvalue()
    offset = 12
    while offset + 8 <= len(data):
        kind = data[offset:offset + 4]
        size = int.from_bytes(data[offset + 4:offset + 8], "little")
        if kind == b"VP8 ":
            return data[offset + 8:offset + 8 + size]
        offset += 8 + size + (size % 2)
    raise ValueError("No VP8 frame in WebP")

scanlines = Image.new("L", (WIDTH, HEIGHT))
scanlines.putdata([235 if y % 3 == 0 else 255 for y in range(HEIGHT) for _ in range(WIDTH)])
header = element("1A45DFA3", uint("4286", 1) + uint("42F7", 1) + uint("42F2", 4) +
    uint("42F3", 8) + string("4282", "webm") + uint("4287", 2) + uint("4285", 2))
info = element("1549A966", uint("2AD7B1", 1000000) + string("4D80", "KH TV") +
    string("5741", "KH TV") + element("4489", struct.pack(">d", SECONDS * 1000)))
video = element("E0", uint("B0", WIDTH) + uint("BA", HEIGHT))
track = element("AE", uint("D7", 1) + uint("73C5", 1) + uint("83", 1) +
    string("86", "V_VP8") + uint("23E383", round(1_000_000_000 / FPS)) + video)
tracks = element("1654AE6B", track)
clusters = []
frames = []
cluster_time = 0
for index in range(round(FPS * SECONDS)):
    timestamp = round(index * 1000 / FPS)
    if frames and timestamp - cluster_time >= 1000:
        clusters.append(element("1F43B675", uint("E7", cluster_time) + b"".join(frames)))
        frames = []
        cluster_time = timestamp
    block = bytes([0x81]) + struct.pack(">h", timestamp - cluster_time) + bytes([0x80]) + vp8_frame()
    frames.append(element("A3", block))
if frames:
    clusters.append(element("1F43B675", uint("E7", cluster_time) + b"".join(frames)))
OUTPUT.write_bytes(header + element("18538067", info + tracks + b"".join(clusters)))
print(f"Saved {OUTPUT} ({OUTPUT.stat().st_size} bytes)")
