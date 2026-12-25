#!/usr/bin/env python3
"""Turn a photo into a small, era-appropriate one for the About Me monitor.

    python3 tools/retro_photo.py photo.jpg            # makes me-gameboy.png and me-256.png
    python3 tools/retro_photo.py photo.jpg --zoom 1.5 --x 0.5 --y 0.4

--zoom crops in; --x and --y say where the middle of the crop is (0 to 1).
--light brightens (try 1.2) or darkens (0.8). Uses only Python and macOS's sips.
Only the small result needs to go online, so keep the original out of this folder.
"""
import argparse, pathlib, struct, subprocess, tempfile, zlib

W, H = 160, 101  # Game Boy screen width, in the shape of the monitor
GREENS = [(8, 24, 32), (52, 104, 86), (136, 192, 112), (224, 248, 208)]
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def load(path):
    """Read any image macOS understands, as rows of (r, g, b)."""
    with tempfile.TemporaryDirectory() as tmp:
        out = pathlib.Path(tmp) / "in.bmp"
        subprocess.run(["sips", "-Z", "1000", "-s", "format", "bmp", str(path), "--out", str(out)], check=True, capture_output=True)
        d = out.read_bytes()
    start, = struct.unpack_from("<I", d, 10)
    w, h = struct.unpack_from("<ii", d, 18)
    n = struct.unpack_from("<H", d, 28)[0] // 8
    stride = (w * n + 3) // 4 * 4
    rows = [[(d[o + 2], d[o + 1], d[o]) for o in range(start + y * stride, start + y * stride + w * n, n)] for y in range(abs(h))]
    return rows[::-1] if h > 0 else rows


def shrink(img, zoom, cx, cy):
    """Crop to the monitor's shape and average down to W x H."""
    h, w = len(img), len(img[0])
    cw = min(w, h * W / H) / zoom
    ch = cw * H / W
    x0 = max(0, min(w - cw, cx * w - cw / 2))
    y0 = max(0, min(h - ch, cy * h - ch / 2))
    out = []
    for y in range(H):
        ya = int(y0 + y * ch / H); yb = max(ya + 1, int(y0 + (y + 1) * ch / H))
        row = []
        for x in range(W):
            xa = int(x0 + x * cw / W); xb = max(xa + 1, int(x0 + (x + 1) * cw / W))
            px = [p for r in img[ya:yb] for p in r[xa:xb]]
            row.append(tuple(sum(p[i] for p in px) / len(px) for i in range(3)))
        out.append(row)
    return out


def gameboy(img, light):
    grey = [[0.3 * r + 0.59 * g + 0.11 * b for r, g, b in row] for row in img]
    flat = sorted(v for row in grey for v in row)
    lo, hi = flat[len(flat) // 50], flat[-len(flat) // 50]
    g = [[max(0, min(1, (v - lo) / max(1, hi - lo))) ** (1 / light) for v in row] for row in grey]
    out = []
    for y in range(H):
        row = []
        for x in range(W):
            near = [g[max(0, min(H - 1, y + dy))][max(0, min(W - 1, x + dx))] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
            v = g[y][x] + 0.7 * (g[y][x] - sum(near) / 4)  # the real camera sharpened edges too
            row.append(GREENS[max(0, min(3, int(v * 3 + (BAYER[y % 4][x % 4] + 0.5) / 16)))])
        out.append(row)
    return out


def websafe(img, light):
    """The 216 'web-safe' colours, with error diffusion like an old GIF."""
    f = [[[255 * (c / 255) ** (1 / light) for c in p] for p in row] for row in img]
    for y in range(H):
        for x in range(W):
            old = f[y][x]
            new = [max(0, min(5, round(c / 51))) * 51 for c in old]
            f[y][x] = new
            for dx, dy, k in ((1, 0, 7), (-1, 1, 3), (0, 1, 5), (1, 1, 1)):
                if 0 <= x + dx < W and y + dy < H:
                    for i in range(3):
                        f[y + dy][x + dx][i] += (old[i] - new[i]) * k / 16
    return f


def save(path, img):
    raw = b"".join(b"\0" + bytes(int(c) for p in row for c in p) for row in img)
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))
    print("wrote", path)


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("photo")
    a.add_argument("--zoom", type=float, default=1); a.add_argument("--x", type=float, default=0.5); a.add_argument("--y", type=float, default=0.5)
    a.add_argument("--light", type=float, default=1)
    a.add_argument("--out", default=str(pathlib.Path(__file__).resolve().parent.parent), help="folder for the results")
    o = a.parse_args()
    small = shrink(load(o.photo), max(1, o.zoom), o.x, o.y)
    save(pathlib.Path(o.out) / "me-gameboy.png", gameboy(small, o.light))
    save(pathlib.Path(o.out) / "me-256.png", websafe(small, o.light))
