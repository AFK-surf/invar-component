"""Audit the mounted icons at every 240 Hz step through the longest one-shot gesture."""
import argparse
import csv
import os
from pathlib import Path
import subprocess

import cv2 as cv
import numpy as np

from gen_invar_icons import names

COLUMNS = 18
SCALE = 4
SIDE = 32 * SCALE
STEPS = 202


def capture(binary, out):
    env = dict(os.environ, DESKTOP_SHOTS_ONLY="icons", DESKTOP_SHOTS_OUT=str(out))
    for mode in ("motions", "frames"):
        with (out / f"{mode}.log").open("w") as log:
            subprocess.run([binary.resolve()], env=dict(env, INVAR_AUDIT=mode),
                           stdout=log, stderr=subprocess.STDOUT, check=True)


def measure(out):
    parts = {}
    with (out / "motions.log").open() as f:
        for row in csv.reader(f):
            if row and row[0] == "part":
                _, name, index, motion = row
                actions = parts.setdefault(name, [])
                if len(actions) != int(index):
                    raise ValueError(f"Missing or duplicate part for {name}")
                actions.append(motion)
    if list(parts) != names():
        raise ValueError("Motion samples do not match the current catalog order")
    n = len(parts)
    rows = (n + COLUMNS - 1) // COLUMNS

    def cells(image):
        blocks = image.reshape(rows, SIDE, COLUMNS, SIDE).transpose(0, 2, 1, 3)
        return blocks.reshape(rows * COLUMNS, -1)[:n]

    ink, changes, distance = [], [], []
    peak = np.zeros(n)
    for step in range(STEPS + 1):
        image = cv.imread(str(out / f"step-{step}.png"), cv.IMREAD_GRAYSCALE)
        if image is None or image.shape != (rows * SIDE, COLUMNS * SIDE):
            raise ValueError(f"Missing or invalid grid at frame {step}")
        image = 255 - image
        mass = cells(image).sum(axis=1)
        ink.append(mass / (255 * SCALE ** 2))
        mask = image >= 128
        # Binary support is diagnostic. A fading ray can fall below the
        # threshold without moving. Gate the continuous coverage change.
        dist = cv.distanceTransform((~mask).astype("uint8"), cv.DIST_L2, 5)
        if step == 0:
            start = image
        else:
            delta = cells(cv.absdiff(image, previous)).sum(axis=1)
            changes.append(delta / np.maximum(1, mass + last_mass))
            distance.append(cells(np.maximum(dist * last_mask, last_dist * mask)).max(axis=1) / SCALE)
        peak = np.maximum(peak, cells(cv.absdiff(image, start)).sum(axis=1))
        previous, last_mass, last_mask, last_dist = image, mass, mask, dist

    ink, changes, distance = map(np.asarray, (ink, changes, distance))
    end_lsb = cells(cv.absdiff(image,start)).max(axis=1)
    for j, (name, actions) in enumerate(parts.items()):
        active = set(actions) != {"Still"}
        ratio = ink[:, j].min() / max(1e-9, min(ink[0, j], ink[-1, j]))
        delta = changes[:, j].max()
        moved = peak[j] > 0
        # Departures can have two nearly transparent consecutive frames.
        # Measure absolute change against resting ink for these scripts.
        scripted = set(actions) == {"Script"}
        # A shot must land on the drawing. One grey level is the renderer's own
        # rounding: a settled icon can shift by it when a neighbour stops.
        astray = scripted and end_lsb[j] > 1
        jumps = changes[:,j] * (ink[:-1,j]+ink[1:,j]) / (2*max(1e-9, ink[0,j]))
        transient = scripted and name in {"send","send-filled","activity","upload","download",
                                         "cloud-upload","external-link","mic","volume","volume-low","volume-high","zap",
                                         # Strokes that are wiped and drawn again.
                                         "check-double","doc-checklist"}
        missing = not transient and ratio < 0.6
        abrupt = jumps.max() > 0.25 if transient else delta > 0.25
        yield dict(name=name, parts="|".join(actions), active=active,
                   script_return_lsb=int(end_lsb[j]) if scripted else None,
                   ink_start=ink[0, j], ink_end=ink[-1, j], ink_min=ink[:, j].min(),
                   ink_fraction=ratio, max_changed_area=peak[j] / (255 * SCALE ** 2),
                   adjacent_delta=delta, delta_frame=1 + changes[:, j].argmax(),
                   threshold_distance=distance[:, j].max(), distance_frame=1 + distance[:, j].argmax(),
                   peak_relative_to_rest=jumps.max(), raw_screen=bool(ratio < 0.6 or delta > 0.25),
                   failed=bool(missing or abrupt or astray or active != moved or min(ink[0,j],ink[-1,j]) <= 0))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--shots", type=Path)
    args = parser.parse_args()
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    if args.shots:
        capture(args.shots, out)
    cv.setNumThreads(2)
    rows = list(measure(out))
    with (out / "motion-audit.csv").open("w", newline="") as stream:
        writer = csv.DictWriter(stream, list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    print(f'{len(rows)} names, {sum(r["active"] for r in rows)} moving, {len(rows)*(STEPS+1)} samples')
    print(f'Minimum ink {min(r["ink_fraction"] for r in rows):.2%}, '
          f'maximum adjacent change {max(r["adjacent_delta"] for r in rows):.2%}')
    failed = [r["name"] for r in rows if r["failed"]]
    if failed:
        raise SystemExit("Motion regression in " + ", ".join(failed))


if __name__ == "__main__":
    main()
