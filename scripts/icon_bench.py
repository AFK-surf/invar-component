#!/usr/bin/env python3
"""How the icons hold up from the smallest size to the largest, next to a reference set.

    icon_bench.py overview-light.png --reference tiles.npy [--csv out.csv] [--names a b c]

Both sets go through one pipe: the picture is reduced to the pixels a 16 pt icon
has in the reference screenshots, and from there to every smaller size, at four
offsets against the pixel grid. What is measured is therefore the drawing, not
the renderer. The bar at every size is the weakest tenth of the reference, so a
set as good as the reference scores 90.

    detail      how much of the drawing can be read back from so few pixels
    vision      how dark its ink stays: hairlines and slits turn grey first
    proportion  long side, ink on the square and the widest white lie where the reference has them
    identity    how far it stays from the most similar of 67 other icons

The reference pictures are someone else's work. They stay outside the checkout;
without them the bars in BARS are used, which are numbers alone.
"""
import argparse
import csv
import json
from pathlib import Path
import sys

import cv2 as cv
import numpy as np

SIZES = 10, 12, 14, 16, 20
TILE = 32           # pixels of a tile, 25.2 units wide
UNIT = 1.27        # pixels per unit: the reference was captured 1512 points wide and saved 1920
OFFSETS = (0, 0), (.5, 0), (0, .5), (.5, .5)
CROWD = 68          # icons in the reference; a larger set has nearer neighbours
TENTH = 10
BARS = {
    "detail 10": [0.761], "detail 12": [0.835], "detail 14": [0.879], "detail 16": [0.908], "detail 20": [0.942],
    "vision 10": [0.475], "vision 12": [0.505], "vision 14": [0.526], "vision 16": [0.542], "vision 20": [0.561],
    "identity 10": [0.1], "identity 12": [0.113], "identity 14": [0.116], "identity 16": [0.121], "identity 20": [0.126],
    "long 0": [11.811, 15.472], "ink 0": [24.824, 102.35], "white 0": [3.15, 12.165],
}


def tiles(path, count, pitch=192, edge=80, columns=20):
    """One tile per icon of an overview sheet, TILE pixels wide, ink 1 on 0."""
    sheet = 1-cv.imread(str(path), cv.IMREAD_GRAYSCALE).astype(np.float32)/255
    sheet /= sheet.max()
    out = []
    half = round(3*TILE/UNIT)
    for i in range(count):
        x, y = edge+i % columns*pitch, edge+i//columns*pitch
        cell = sheet[y+pitch//2-half:y+pitch//2+half, x+pitch//2-half:x+pitch//2+half]
        out.append(shrink(cell, TILE))
    return np.stack(out)


def shrink(image, size, offset=(0, 0)):
    """The mean of each new pixel's square, whatever the ratio."""
    fine = 8
    side = size*fine
    ratio = image.shape[0]/side
    grid = np.float32([[ratio, 0, (offset[0]+.5/fine)*ratio*fine-.5], [0, ratio, (offset[1]+.5/fine)*ratio*fine-.5]])
    large = cv.warpAffine(image.astype(np.float32), grid, (side, side), flags=cv.INTER_LINEAR | cv.WARP_INVERSE_MAP) if ratio < fine \
        else cv.resize(image.astype(np.float32), (side, side), interpolation=cv.INTER_AREA)
    return large.reshape(size, fine, size, fine).mean((1, 3))


def read_back(small, offset):
    size = small.shape[0]
    ratio = size/TILE
    grid = np.float32([[ratio, 0, .5*ratio-.5-offset[0]], [0, ratio, .5*ratio-.5-offset[1]]])
    return cv.warpAffine(small, grid, (TILE, TILE), flags=cv.INTER_CUBIC | cv.WARP_INVERSE_MAP)


def measure(art, seed=1):
    """Rows of numbers per icon: {(what, size): one value per icon}."""
    out = {}
    power = ((art-art.mean((1, 2), keepdims=True))**2).sum((1, 2))
    rng = np.random.default_rng(seed)
    crowds = [rng.permutation(len(art))[:CROWD] for _ in range(max(1, 40*CROWD//len(art)//4))] if len(art) > CROWD else [np.arange(len(art))]
    for size in SIZES:
        cells = round(size/16*TILE/UNIT)
        detail, dark, views = 0, 0, []
        for offset in OFFSETS:
            small = np.stack([shrink(t, cells, offset) for t in art])
            back = np.stack([read_back(s, offset) for s in small])
            detail = detail+(1-((art-back)**2).sum((1, 2))/power)/len(OFFSETS)
            dark = dark+(small**2).sum((1, 2))/small.sum((1, 2))/len(OFFSETS)
            views.append(small.reshape(len(art), -1))
        out["detail", size], out["vision", size] = detail, dark
        flat = views[0]-views[0].mean(1, keepdims=True)
        flat /= np.linalg.norm(flat, axis=1, keepdims=True)
        like = flat@flat.T
        np.fill_diagonal(like, -1)
        near = np.stack([like[:, c].max(1) for c in crowds]).mean(0)
        out["identity", size] = 1-near
    long, ink, white = [], [], []
    for t in art:
        ys, xs = np.where(t > .5)
        long.append((max(np.ptp(xs), np.ptp(ys))+1)/UNIT)
        ink.append(t.sum()/UNIT**2)
        room = cv.distanceTransform((t < .5).astype(np.uint8), cv.DIST_L2, 5)
        inside = room[ys.min():ys.max()+1, xs.min():xs.max()+1]
        white.append(2*inside.max()/UNIT)
    out["long", 0], out["ink", 0], out["white", 0] = map(np.array, (long, ink, white))
    return out


def bars(reference):
    seen = measure(reference)
    return {f"{what} {size}": [float(np.percentile(v, p)) for p in ((TENTH,) if size else (TENTH/2, 100-TENTH/2))] for (what, size), v in seen.items()}


def passed(seen, bar):
    """One yes or no per icon, dimension and size."""
    out = {}
    for (what, size), values in seen.items():
        limit = bar[f"{what} {size}"]
        out[what, size] = values >= limit[0]-.001 if size else (values >= limit[0]-.001) & (values <= limit[1]+.001)  # the bars are rounded
    out["proportion", 0] = out.pop(("long", 0)) & out.pop(("ink", 0)) & out.pop(("white", 0))
    return out


def panel(folder, art, names, reference, chosen, seed, sizes=(12, 16, 20)):
    """Sheets for a reader who does not know which icon is whose, smallest size first.

    Every size shows the same icons in another order, so what is only named at
    the larger size is what the smaller one lost. Returns the key per sheet."""
    folder.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(seed)
    show = [("reference", str(i), t) for i, t in enumerate(reference)]+[("own", n, art[names.index(n)]) for n in chosen]
    key = {}
    columns, rows, cell = 8, 6, 150
    for size in sizes:
        order = rng.permutation(len(show))
        cells = round(size/16*TILE/UNIT)
        for sheet in range(0, len(order), columns*rows):
            page = np.full((rows*cell, columns*cell), 255, np.uint8)
            label = f"{size:02}px-{sheet//(columns*rows)+1}"
            for j, k in enumerate(order[sheet:sheet+columns*rows]):
                whose, name, tile = show[k]
                small = np.clip(shrink(tile, cells), 0, 1)
                # Enlarged without hiding the pixels, and through the same noise as a screenshot.
                gray = np.clip(255-small*225, 0, 255).astype(np.uint8)
                gray = cv.imdecode(cv.imencode(".jpg", gray, [cv.IMWRITE_JPEG_QUALITY, 88])[1], 0)
                large = cv.resize(gray, (cell-30, cell-30), interpolation=cv.INTER_LINEAR)
                y, x = j//columns*cell, j % columns*cell
                page[y+20:y+cell-10, x+15:x+cell-15] = large
                cv.putText(page, str(j+1), (x+5, y+16), 0, .45, 90, 1, cv.LINE_AA)
                key.setdefault(label, []).append([whose, name])
            cv.imwrite(str(folder/f"{label}.png"), page)
    return key


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("sheet", type=Path, nargs="+", help="overview-light.png of the shot suite, one per version")
    parser.add_argument("--reference", type=Path, help="tiles of the reference set as an array, 32 x 32, ink 1 on 0")
    parser.add_argument("--csv", type=Path)
    parser.add_argument("--names", nargs="*")
    parser.add_argument("--panel", type=Path, help="write blind sheets of the first version mixed with the reference here, the key beside the folder")
    parser.add_argument("--count", type=int, default=124)
    parser.add_argument("--seed", type=int, default=1)
    parser.add_argument("--sizes", type=int, nargs="*", default=(12, 16, 20))
    parser.add_argument("--most", type=int, help="how many of the reference to mix in")
    args = parser.parse_args()
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import gen_invar_icons as gen
    names = list(gen.MASTER_ORDER)
    bar = bars(np.load(args.reference)) if args.reference else BARS
    if args.panel:
        rng = np.random.default_rng(args.seed)
        reference = np.load(args.reference)[:args.most]
        chosen = args.names or rng.choice(names, args.count, replace=False).tolist()
        key = panel(args.panel, tiles(args.sheet[0], len(names)), names, reference, chosen, args.seed, args.sizes)
        args.panel.with_suffix(".key.json").write_text(json.dumps(key))
        return
    if args.reference:
        print("BARS =", json.dumps({k: [round(x, 3) for x in v] for k, v in bar.items()}))
        own = passed(measure(np.load(args.reference)), bar)
        print("reference   ", *(f"{k[0]} {k[1] or ''} {v.mean():.0%}" for k, v in own.items() if k[1] in (0, 12, 16)))
    for sheet in args.sheet:
        seen = measure(tiles(sheet, len(names)))
        ok = passed(seen, bar)
        print(f"\n{sheet}\n{'size':12}"+"".join(f"{s:>7}" for s in SIZES))
        for what in ("detail", "vision", "identity"):
            print(f"{what:12}"+"".join(f"{ok[what, s].mean():7.0%}" for s in SIZES))
        print(f"{'proportion':12}{ok['proportion', 0].mean():7.0%}")
        order = np.argsort([sum(v[i] for v in ok.values()) for i in range(len(names))])
        print("weakest:", *(names[i] for i in order[:60]))
        for name in args.names or ():
            i = names.index(name)
            print(name, *(f"{w}{s or ''}={v[i]:.2f}" for (w, s), v in seen.items()))
        if args.csv:
            with args.csv.open("w", newline="") as f:
                rows = csv.writer(f)
                rows.writerow(["name", *(f"{w} {s}" for w, s in seen), "fails"])
                for i, name in enumerate(names):
                    rows.writerow([name, *(f"{v[i]:.3f}" for v in seen.values()), " ".join(f"{w}{s or ''}" for (w, s), v in ok.items() if not v[i])])


if __name__ == "__main__":
    main()
