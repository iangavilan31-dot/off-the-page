"""Offline portrait treatment: archival scan -> halftone newsprint cutout/clipping.

Output: public/portraits/<name>.webp (RGBA) — paper-colored figure filled with
rotated-grid halftone ink dots, white die-cut border, transparent elsewhere.
No AI imagery is generated; this only re-screens real archival scans.
"""
import sys, math, random
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src" / "portraits"
OUT = ROOT / "public" / "portraits"
OUT.mkdir(parents=True, exist_ok=True)

PAPER = (239, 231, 210)   # aged newsprint
INK = (36, 31, 24)        # warm black
BORDER = (245, 240, 228)  # die-cut sticker edge
TARGET_H = 1400
CELL = 7                  # halftone cell px
ANGLE = 45

# name -> (source file, treatment, opts)  treatment: "cutout" (rembg head) or "clipping" (torn rect)
# opts: gamma (tone lift for low-key photos), cutoff (autocontrast percentile clip),
#   cell (halftone screen frequency — the print language AGES across the page:
#   a fine engraving screen for the classical figures coarsens to a bold
#   newsprint / Blue Note dot for the jazz era, so the treatment itself changes
#   over time instead of flattening four centuries into one effect).
FIGURES = {
    "bach": ("bach.jpg", "cutout", {"hem": True, "cell": 5}),
    "mozart": ("mozart.jpg", "cutout", {"cell": 5}),
    "clementi": ("clementi.png", "cutout", {"gamma": 0.9, "crop": (0.05, 0.0, 0.95, 0.62), "cell": 5, "smooth": True}),
    "beethoven": ("beethoven.jpg", "cutout", {"cell": 5}),
    "joachim": ("joachim.jpg", "cutout", {"cell": 6}),
    "dvorak": ("dvorak.jpg", "cutout", {"cell": 6}),
    "bolden": ("bolden.png", "clipping", {"gamma": 1.25, "cell": 8}),
    "armstrong": ("armstrong.jpg", "cutout", {"gamma": 1.3, "cell": 8}),
    "smith": ("smith.jpg", "cutout", {"equalize": 0.55, "gamma": 1.6, "cutoff": 2, "open": 31, "cell": 8, "crop": (0.08, 0.0, 0.92, 0.5)}),
    "gershwin": ("gershwin.jpg", "cutout", {"gamma": 1.2, "cell": 7}),
    "ravel": ("ravel.jpg", "cutout", {"cell": 7}),
    "parker": ("parker.jpg", "cutout", {"gamma": 1.5, "cutoff": 2, "cell": 9}),
    "gillespie": ("gillespie.jpg", "cutout", {"gamma": 1.3, "cell": 9}),
    "coltrane": ("coltrane.jpg", "cutout", {"gamma": 1.25, "cell": 9}),
    # not a portrait: the Met's Jacob Stainer viola (ca. 1660, PD) for the finale
    "viola": ("viola.jpg", "cutout", {"equalize": 0.45, "gamma": 2.1, "cutoff": 2, "cell": 6}),
}


def halftone(gray: Image.Image, cell: int = CELL) -> Image.Image:
    """Rotated-grid halftone: white L image with black dots sized by darkness.

    `cell` is the screen frequency — small = a fine engraving-era screen,
    large = a coarse newsprint/Blue Note dot. It drifts by era across the page
    so the print language itself ages from 1747 to 1964."""
    big = gray.rotate(ANGLE, expand=True, fillcolor=255, resample=Image.BICUBIC)
    w, h = big.size
    small = big.resize((max(1, w // cell), max(1, h // cell)), Image.BOX)
    canvas = Image.new("L", (w, h), 255)
    d = ImageDraw.Draw(canvas)
    px = small.load()
    max_r = cell * 0.66
    for cy in range(small.size[1]):
        for cx in range(small.size[0]):
            v = px[cx, cy]
            darkness = 1.0 - v / 255.0
            if darkness < 0.04:
                continue
            r = max_r * math.sqrt(darkness)
            x = cx * cell + cell / 2
            y = cy * cell + cell / 2
            d.ellipse((x - r, y - r, x + r, y + r), fill=0)
    back = canvas.rotate(-ANGLE, expand=True, fillcolor=255, resample=Image.BICUBIC)
    bw, bh = back.size
    gw, gh = gray.size
    return back.crop(((bw - gw) // 2, (bh - gh) // 2, (bw + gw) // 2, (bh + gh) // 2))


def torn_rect_mask(size, jitter=14, step=9, seed=7) -> Image.Image:
    """Rectangle mask with smoothly jittered (torn) edges."""
    w, h = size
    rng = random.Random(seed)
    pts = []
    peri = []
    m = jitter + 4
    for x in range(m, w - m, step): peri.append((x, m, 0))
    for y in range(m, h - m, step): peri.append((w - m, y, 1))
    for x in range(w - m, m, -step): peri.append((x, h - m, 2))
    for y in range(h - m, m, -step): peri.append((m, y, 3))
    # smooth noise
    n = len(peri)
    noise = [rng.uniform(-1, 1) for _ in range(n)]
    for _ in range(3):
        noise = [(noise[i - 1] + noise[i] + noise[(i + 1) % n]) / 3 for i in range(n)]
    for (p, off) in zip(peri, noise):
        x, y, side = p
        o = off * jitter
        if side == 0: pts.append((x, y + o))
        elif side == 1: pts.append((x + o, y))
        elif side == 2: pts.append((x, y + o))
        else: pts.append((x + o, y))
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).polygon(pts, fill=255)
    return mask


def keep_largest_component(a: Image.Image) -> Image.Image:
    import numpy as np
    from scipy import ndimage
    arr = np.array(a) > 128
    labels, n = ndimage.label(arr)
    if n <= 1:
        return a
    sizes = ndimage.sum(arr, labels, range(1, n + 1))
    keep = int(sizes.argmax()) + 1
    return Image.fromarray((labels == keep).astype("uint8") * 255)


def head_mask(src_rgb: Image.Image):
    """rembg subject mask; returns L mask or None on failure."""
    try:
        from rembg import remove
        out = remove(src_rgb.convert("RGB"))
        a = out.split()[-1]
        a = a.point(lambda v: 255 if v > 110 else 0)
        a = keep_largest_component(a)
        a = a.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
        a = a.filter(ImageFilter.GaussianBlur(1.2)).point(lambda v: 255 if v > 128 else 0)
        # coverage sanity: subject should be 12–85% of frame
        cov = sum(a.point(bool).getdata()) / (a.size[0] * a.size[1])
        if not (0.10 <= cov <= 0.88):
            return None
        return a
    except Exception as e:
        print("  rembg unavailable/failed:", e)
        return None


def process(name, fname, treatment, opts=None):
    opts = opts or {}
    src = Image.open(SRC / fname)
    src = ImageOps.exif_transpose(src)
    c = opts.get("crop")
    if c:
        w, h = src.size
        src = src.crop((round(c[0]*w), round(c[1]*h), round(c[2]*w), round(c[3]*h)))
    if src.height > TARGET_H:
        src = src.resize((round(src.width * TARGET_H / src.height), TARGET_H), Image.LANCZOS)
    gray = src.convert("L")
    eq = opts.get("equalize")
    if eq:
        gray = Image.blend(gray, ImageOps.equalize(gray), eq)
    g = opts.get("gamma")
    if g:
        gray = gray.point(lambda v: round(255 * (v / 255) ** (1 / g)))
    gray = ImageOps.autocontrast(gray, cutoff=opts.get("cutoff", 1))
    ht = halftone(gray, opts.get("cell", CELL))  # L: black dots on white

    mask = None
    if treatment == "cutout":
        mask = head_mask(src)
        if mask is None:
            print(f"  {name}: cutout FAILED -> clipping fallback")
            treatment = "clipping"
    if treatment == "clipping":
        mask = torn_rect_mask(src.size, seed=hash(name) % 1000)

    if opts.get("open") and mask is not None:
        # sever thin spurs (matting artifacts): erode, keep the main body,
        # then re-admit only original pixels near it
        k = opts["open"]
        core = mask.filter(ImageFilter.MinFilter(k))
        core = keep_largest_component(core)
        region = core.filter(ImageFilter.MaxFilter(k + 4))
        mask = Image.composite(mask, Image.new("L", mask.size, 0), region)
    if opts.get("smooth") and mask is not None:
        # close ragged knockout edges so a die-cut reads clean beside its neighbor
        mask = mask.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7))
        mask = mask.filter(ImageFilter.GaussianBlur(2.4)).point(lambda v: 255 if v > 128 else 0)
    if opts.get("hem") and mask is not None:
        # a bust crop that runs off the scan's edge gets the same torn hem
        # as a clipping instead of a flat machine cut
        mask = Image.composite(mask, Image.new("L", mask.size, 0),
                               torn_rect_mask(src.size, jitter=18, seed=hash(name) % 997))

    # paper fill + ink dots, clipped by mask
    paper = Image.new("RGBA", src.size, PAPER + (255,))
    ink_layer = Image.new("RGBA", src.size, INK + (255,))
    dots_alpha = ImageOps.invert(ht)  # dots opaque
    ink_layer.putalpha(dots_alpha)
    fig = Image.alpha_composite(paper, ink_layer)
    fig.putalpha(mask)

    # white die-cut border: dilated mask painted BORDER beneath
    border_mask = mask.filter(ImageFilter.MaxFilter(19))
    border = Image.new("RGBA", src.size, BORDER + (255,))
    border.putalpha(border_mask)
    out = Image.alpha_composite(border, fig)

    # trim to content bbox + small pad
    bbox = border_mask.getbbox()
    if bbox:
        pad = 6
        out = out.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad),
                        min(src.width, bbox[2] + pad), min(src.height, bbox[3] + pad)))
    dst = OUT / f"{name}.webp"
    out.save(dst, "WEBP", quality=88, method=6)
    kb = dst.stat().st_size // 1024
    print(f"  {name}: {treatment} {out.size} {kb}KB")


if __name__ == "__main__":
    only = sys.argv[1:] or list(FIGURES)
    for n in only:
        f, t, o = FIGURES[n]
        print(n, "...")
        process(n, f, t, o)
    print("done")
