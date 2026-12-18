#!/usr/bin/env python3
"""Generate the committed Lucide icon pack at packages/mobile_icon_pack/src/pack.pion.

    python3 scripts/gen_lucide_pack.py OUT_FILE LUCIDE_ICONS_DIR

Pinned source: lucide-static@1.94.0 (https://lucide.dev/, ISC License).
Names and mappings live in scripts/lucide_map.txt.
"""
import json
import math
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LUCIDE_VERSION = "1.94.0"
TOLERANCE = 0.025  # largest control-point distance from chord in 24-unit grid (matches invar gen_icons.py)

# Compact base-62 fixed-point encoding using only [0-9A-Za-z]: no quotes, backslashes, punctuation, '@', '.' or '_'.
ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
BASE = 62
COORD_OFFSET = 4.0
COORD_SCALE = 100.0


def read_map():
    rows = []
    seen = set()
    for lineno, raw in enumerate((ROOT / "scripts/lucide_map.txt").read_text().splitlines(), 1):
        parts = raw.split("#", 1)[0].split()
        if not parts:
            continue
        if len(parts) != 3:
            raise SystemExit(f"scripts/lucide_map.txt:{lineno}: expected 3 columns, got {parts}")
        name, stem, style = parts
        if style not in ("outlined", "filled"):
            raise SystemExit(f"scripts/lucide_map.txt:{lineno}: style must be outlined or filled")
        if name in seen:
            raise SystemExit(f"scripts/lucide_map.txt:{lineno}: duplicate name {name}")
        seen.add(name)
        rows.append((name, stem, style))
    return rows


# ---- SVG geometry discretization (TOLERANCE = 0.025 on 24x24 grid) --------------------------------------------------

def dist_to_segment(p, a, b):
    ax, ay = a
    bx, by = b
    px, py = p
    dx, dy = bx - ax, by - ay
    n = dx * dx + dy * dy
    if n == 0:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / n))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def split_cubic(a, b, c, d):
    def mid(p, q):
        return ((p[0] + q[0]) / 2.0, (p[1] + q[1]) / 2.0)

    ab, bc, cd = mid(a, b), mid(b, c), mid(c, d)
    abc, bcd = mid(ab, bc), mid(bc, cd)
    m = mid(abc, bcd)
    return (a, ab, abc, m), (m, bcd, cd, d)


class Outlines:
    def __init__(self):
        self.done = []
        self.points = []

    def move(self, p):
        self.end(False)
        self.points = [(round(p[0], 4), round(p[1], 4))]

    def line(self, p):
        p = (round(p[0], 4), round(p[1], 4))
        if not self.points or p != self.points[-1]:
            self.points.append(p)

    def cubic(self, a, b, c, d):
        if max(dist_to_segment(b, a, d), dist_to_segment(c, a, d)) <= TOLERANCE:
            self.line(d)
        else:
            h1, h2 = split_cubic(a, b, c, d)
            self.cubic(*h1)
            self.cubic(*h2)

    def end(self, closed):
        pts = self.points
        if closed and len(pts) > 1 and pts[-1] == pts[0]:
            pts = pts[:-1]
        if len(pts) >= (3 if closed else 2):
            self.done.append((pts, closed))
        self.points = []


def arc_to_cubics(p0, rx, ry, phi, large, sweep, p1):
    """SVG elliptical arc (endpoint form) as cubic Beziers (SVG 1.1 appendix F.6)."""
    if p0 == p1:
        return []
    if rx == 0 or ry == 0:
        return [(p0, p0, p1, p1)]
    rx, ry = abs(rx), abs(ry)
    cphi, sphi = math.cos(math.radians(phi)), math.sin(math.radians(phi))
    dx, dy = (p0[0] - p1[0]) / 2.0, (p0[1] - p1[1]) / 2.0
    x1p, y1p = cphi * dx + sphi * dy, -sphi * dx + cphi * dy
    lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry)
    if lam > 1.0:
        s = math.sqrt(lam)
        rx, ry = rx * s, ry * s
    num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p
    den = rx * rx * y1p * y1p + ry * ry * x1p * x1p
    coef = math.sqrt(max(0.0, num / den)) if den else 0.0
    if large == sweep:
        coef = -coef
    cxp, cyp = coef * rx * y1p / ry, -coef * ry * x1p / rx
    cx = cphi * cxp - sphi * cyp + (p0[0] + p1[0]) / 2.0
    cy = sphi * cxp + cphi * cyp + (p0[1] + p1[1]) / 2.0

    def ang(ux, uy, vx, vy):
        return math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)

    t1 = ang(1.0, 0.0, (x1p - cxp) / rx, (y1p - cyp) / ry)
    dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry)
    if not sweep and dt > 0:
        dt -= 2.0 * math.pi
    elif sweep and dt < 0:
        dt += 2.0 * math.pi
    n = max(1, int(math.ceil(abs(dt) / (math.pi / 2.0) - 1e-9)))
    step = dt / n
    k = 4.0 / 3.0 * math.tan(step / 4.0)
    out = []

    def pt(t):
        x, y = rx * math.cos(t), ry * math.sin(t)
        return (cphi * x - sphi * y + cx, sphi * x + cphi * y + cy)

    def deriv(t):
        x, y = -rx * math.sin(t), ry * math.cos(t)
        return (cphi * x - sphi * y, sphi * x + cphi * y)

    t = t1
    start = p0
    for i in range(n):
        t2 = t + step
        end = p1 if i == n - 1 else pt(t2)
        d1, d2 = deriv(t), deriv(t2)
        out.append((start, (start[0] + k * d1[0], start[1] + k * d1[1]), (end[0] - k * d2[0], end[1] - k * d2[1]), end))
        start, t = end, t2
    return out


TOKEN = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
NUM_RE = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")


def parse_path(d, pen=None):
    if pen is None:
        pen = Outlines()
    toks = TOKEN.findall(d)
    i = 0
    cmd = None
    cur = (0.0, 0.0)
    start = (0.0, 0.0)
    last_ctrl = None
    last_cmd = None

    def num():
        nonlocal i
        v = float(toks[i])
        i += 1
        return v

    def flag():
        nonlocal i
        t = toks[i]
        if len(t) > 1 and t[0] in "01":
            toks[i] = t[1:]
            return t[0] == "1"
        i += 1
        return float(t) != 0

    while i < len(toks):
        if re.match(r"[A-Za-z]", toks[i]):
            cmd = toks[i]
            i += 1
            if cmd in "Zz":
                pen.end(True)
                cur = start
                last_ctrl, last_cmd = None, "Z"
                continue
        rel = cmd.islower()
        c = cmd.upper()
        ox, oy = cur if rel else (0.0, 0.0)
        if c == "M":
            p = (ox + num(), oy + num())
            pen.move(p)
            cur = start = p
            cmd = "l" if rel else "L"
            last_ctrl = None
        elif c == "L":
            p = (ox + num(), oy + num())
            pen.line(p)
            cur, last_ctrl = p, None
        elif c == "H":
            p = ((cur[0] if rel else 0.0) + num(), cur[1])
            pen.line(p)
            cur, last_ctrl = p, None
        elif c == "V":
            p = (cur[0], (cur[1] if rel else 0.0) + num())
            pen.line(p)
            cur, last_ctrl = p, None
        elif c == "C":
            b = (ox + num(), oy + num())
            cc = (ox + num(), oy + num())
            p = (ox + num(), oy + num())
            pen.cubic(cur, b, cc, p)
            cur, last_ctrl = p, cc
        elif c == "S":
            b = (2 * cur[0] - last_ctrl[0], 2 * cur[1] - last_ctrl[1]) if last_cmd in ("C", "S") and last_ctrl else cur
            cc = (ox + num(), oy + num())
            p = (ox + num(), oy + num())
            pen.cubic(cur, b, cc, p)
            cur, last_ctrl = p, cc
        elif c in ("Q", "T"):
            if c == "Q":
                q = (ox + num(), oy + num())
            else:
                q = (2 * cur[0] - last_ctrl[0], 2 * cur[1] - last_ctrl[1]) if last_cmd in ("Q", "T") and last_ctrl else cur
            p = (ox + num(), oy + num())
            b = (cur[0] + 2.0 / 3.0 * (q[0] - cur[0]), cur[1] + 2.0 / 3.0 * (q[1] - cur[1]))
            cc = (p[0] + 2.0 / 3.0 * (q[0] - p[0]), p[1] + 2.0 / 3.0 * (q[1] - p[1]))
            pen.cubic(cur, b, cc, p)
            cur, last_ctrl = p, q
        elif c == "A":
            rx, ry, phi = num(), num(), num()
            large, sweep = flag(), flag()
            p = (ox + num(), oy + num())
            for seg in arc_to_cubics(cur, rx, ry, phi, large, sweep, p):
                pen.cubic(*seg)
            cur, last_ctrl = p, None
        else:
            raise ValueError(f"unsupported path command {cmd}")
        last_cmd = c
    pen.end(False)
    return pen.done


def circle_path(cx, cy, r):
    return f"M{cx - r} {cy}A{r} {r} 0 1 0 {cx + r} {cy}A{r} {r} 0 1 0 {cx - r} {cy}Z"


def ellipse_path(cx, cy, rx, ry):
    return f"M{cx - rx} {cy}A{rx} {ry} 0 1 0 {cx + rx} {cy}A{rx} {ry} 0 1 0 {cx - rx} {cy}Z"


def rect_path(x, y, w, h, rx=0.0, ry=0.0):
    rx = min(rx, w / 2.0)
    ry = min(ry, h / 2.0)
    if rx == 0.0 and ry == 0.0:
        return f"M{x} {y}H{x + w}V{y + h}H{x}Z"
    return (
        f"M{x + rx} {y}H{x + w - rx}"
        f"A{rx} {ry} 0 0 1 {x + w} {y + ry}"
        f"V{y + h - ry}"
        f"A{rx} {ry} 0 0 1 {x + w - rx} {y + h}"
        f"H{x + rx}"
        f"A{rx} {ry} 0 0 1 {x} {y + h - ry}"
        f"V{y + ry}"
        f"A{rx} {ry} 0 0 1 {x + rx} {y}Z"
    )


def element_to_outlines(el):
    """Convert any of the 7 SVG geometry elements into [(pts, closed), ...]."""
    tag = el.tag.split("}")[-1]
    a = el.attrib
    if tag == "path":
        return parse_path(a["d"])
    if tag == "circle":
        return parse_path(circle_path(float(a["cx"]), float(a["cy"]), float(a["r"])))
    if tag == "ellipse":
        return parse_path(ellipse_path(float(a["cx"]), float(a["cy"]), float(a["rx"]), float(a["ry"])))
    if tag == "rect":
        x = float(a.get("x", "0"))
        y = float(a.get("y", "0"))
        w = float(a["width"])
        h = float(a["height"])
        rx = float(a["rx"]) if "rx" in a else (float(a["ry"]) if "ry" in a else 0.0)
        ry = float(a["ry"]) if "ry" in a else rx
        return parse_path(rect_path(x, y, w, h, rx, ry))
    if tag == "line":
        x1, y1 = float(a.get("x1", "0")), float(a.get("y1", "0"))
        x2, y2 = float(a.get("x2", "0")), float(a.get("y2", "0"))
        return [([(round(x1, 4), round(y1, 4)), (round(x2, 4), round(y2, 4))], False)]
    if tag in ("polyline", "polygon"):
        nums = [float(v) for v in NUM_RE.findall(a["points"])]
        pts = [(round(nums[k], 4), round(nums[k + 1], 4)) for k in range(0, len(nums) - 1, 2)]
        closed = tag == "polygon"
        if closed and len(pts) > 1 and pts[-1] == pts[0]:
            pts = pts[:-1]
        return [(pts, closed)] if len(pts) >= (3 if closed else 2) else []
    raise ValueError(f"unsupported SVG element <{tag}>")


def read_lucide_outlined(svg_path):
    """Read a Lucide SVG into layers: list of (outlines, kind, rel_w)."""
    root = ET.parse(svg_path).getroot()
    stroke_outlines = []
    fill_outlines = []
    for el in root:
        tag = el.tag.split("}")[-1]
        if tag in ("title", "desc", "defs"):
            continue
        outlines = element_to_outlines(el)
        if not outlines:
            continue
        el_fill = el.attrib.get("fill", "none")
        el_stroke = el.attrib.get("stroke", "currentColor")
        if el_fill not in ("none", ""):
            for pts, _ in outlines:
                if len(pts) >= 3:
                    fill_outlines.append((pts, True))
        if el_stroke not in ("none", ""):
            stroke_outlines.extend(outlines)
    layers = []
    if stroke_outlines:
        layers.append((stroke_outlines, "S", 1.0))
    if fill_outlines:
        layers.append((fill_outlines, "F", 1.0))
    if not layers:
        raise ValueError(f"empty SVG: {svg_path}")
    return layers


# ---- High-craft filled variant builders (derived directly from Lucide SVG geometry) ----------------------------------

def arc_points(cx, cy, r, start_ang, sweep_ang):
    """Discretize a circular arc within TOLERANCE."""
    n = max(2, int(math.ceil(abs(sweep_ang) / (2.0 * math.acos(max(-1.0, 1.0 - TOLERANCE / max(r, 0.1)))))))
    return [(round(cx + r * math.cos(start_ang + sweep_ang * i / n), 4),
             round(cy + r * math.sin(start_ang + sweep_ang * i / n), 4)) for i in range(n + 1)]


def stroke_polyline_to_cap_poly(pts, hw):
    """Build a rounded-cap, rounded-join closed polygon around a 2-segment polyline (p0 -> p1 -> p2)."""
    p0, p1, p2 = pts
    a01 = math.atan2(p1[1] - p0[1], p1[0] - p0[0])
    a12 = math.atan2(p2[1] - p1[1], p2[0] - p1[0])
    # For a V/tick shape (p0 -> p1 -> p2) where p1 is the bend:
    # Left/right normals
    out = []
    # Cap around p0
    out.extend(arc_points(p0[0], p0[1], hw, a01 + math.pi / 2.0, math.pi))
    # Outer join at p1 (if turn is CCW or CW)
    cross = (p1[0] - p0[0]) * (p2[1] - p1[1]) - (p1[1] - p0[1]) * (p2[0] - p1[0])
    if cross < 0:
        # Left turn (tick going down-right then up-right in Y-down coords: cross < 0)
        # Inner corner on top (a01 - pi/2 -> a12 - pi/2), outer round join on bottom (a01 + pi/2 -> a12 + pi/2)
        n0 = (math.cos(a01 - math.pi / 2.0), math.sin(a01 - math.pi / 2.0))
        n1 = (math.cos(a12 - math.pi / 2.0), math.sin(a12 - math.pi / 2.0))
        # Bisector intersection for inner miter
        bx, by = n0[0] + n1[0], n0[1] + n1[1]
        blen = math.hypot(bx, by)
        cos_half = max(0.25, (n0[0] * bx + n0[1] * by) / blen)
        miter = (round(p1[0] + (bx / blen) * (hw / cos_half), 4), round(p1[1] + (by / blen) * (hw / cos_half), 4))
        out.append(miter)
        # Cap at p2
        out.extend(arc_points(p2[0], p2[1], hw, a12 - math.pi / 2.0, math.pi))
        # Outer round join at p1
        da = (a01 + math.pi / 2.0) - (a12 + math.pi / 2.0)
        while da < 0:
            da += 2.0 * math.pi
        if da > math.pi:
            da -= 2.0 * math.pi
        out.extend(arc_points(p1[0], p1[1], hw, a12 + math.pi / 2.0, da))
    else:
        raise ValueError("unexpected turn orientation")
    return out


def x_cutout_polygon(cx, cy, arm, hw):
    """Single non-self-intersecting 12-corner X polygon (for even-odd cutout without center overlap)."""
    # 4 diagonal arms at angles 45, 135, 225, 315 deg, each extending `arm` from (cx, cy), half-width `hw`
    s2 = math.sqrt(2.0)
    # Inner crotch distance from center along cardinal axes = hw * sqrt(2)
    c = hw * s2
    pts = []
    # Walk CCW around the X starting at the +x crotch (cx + c, cy)
    dirs = [(1, 1), (-1, 1), (-1, -1), (1, -1)]
    crotches = [(cx + c, cy), (cx, cy + c), (cx - c, cy), (cx, cy - c)]
    for idx, (dx, dy) in enumerate(dirs):
        pts.append((round(crotches[idx][0], 4), round(crotches[idx][1], 4)))
        # Tip center at (cx + dx*arm, cy + dy*arm), unit dir u = (dx/s2, dy/s2), left normal n = (-dy/s2, dx/s2)
        tx, ty = cx + dx * arm, cy + dy * arm
        ang = math.atan2(dy, dx)
        # Rounded tip cap from ang - pi/2 to ang + pi/2
        pts.extend(arc_points(tx, ty, hw, ang - math.pi / 2.0, math.pi))
    return pts


def build_lucide_filled(name, svg_path):
    """Build a crisp filled variant from the Lucide SVG, aligned 1:1 with its outline."""
    root = ET.parse(svg_path).getroot()
    elems = [el for el in root if el.tag.split("}")[-1] not in ("title", "desc", "defs")]

    # Simple closed silhouette fill + matching outline stroke
    if name in ("bookmark-filled", "heart-filled", "moon-filled", "star-filled", "chat-filled", "folder-filled"):
        outs = []
        for el in elems:
            for pts, _ in element_to_outlines(el):
                outs.append((pts, True))
        return [(outs, "F", 1.0), (outs, "S", 1.0)]

    if name == "play-filled":
        outs = [(pts, True) for el in elems for pts, _ in element_to_outlines(el)]
        return [(outs, "F", 1.0)]

    if name == "pause-filled":
        outs = [(pts, True) for el in elems for pts, _ in element_to_outlines(el)]
        return [(outs, "F", 1.0)]

    if name == "settings-filled":
        # Gear outer path + center circle r=3 punched out via even-odd, plus outer stroke
        gear = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        hole = [(pts, True) for pts, _ in element_to_outlines(elems[1])]
        return [(gear + hole, "E", 1.0), (gear, "S", 1.0)]

    if name == "check-circle-filled":
        # Lucide circle-check: <circle cx="12" cy="12" r="10" /> + <path d="m16 9-5.5 5.5L8 12" />
        # Outer disc slightly expanded (+0.5) to match stroked circle visual weight; tick punched out via even-odd
        disc = parse_path(circle_path(12.0, 12.0, 10.5))
        tick = stroke_polyline_to_cap_poly([(8.0, 12.0), (10.5, 14.5), (16.0, 9.0)], 1.05)
        return [(disc + [(tick, True)], "E", 1.0)]

    if name == "delete-left-filled":
        # Lucide delete: outer tag path + X at (15, 12) arms 3x3 punched out as one even-odd contour
        tag = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        xcut = x_cutout_polygon(15.0, 12.0, 2.75, 0.95)
        return [(tag + [(xcut, True)], "E", 1.0)]

    if name == "search-filled":
        # Lucide search: circle (11, 11, r=8) + handle (16.66, 16.66 -> 21, 21)
        # Thick filled lens ring with clear negative-space center + bold handle
        outer = parse_path(circle_path(11.0, 11.0, 9.0))
        inner = parse_path(circle_path(11.0, 11.0, 5.2))
        handle = [([(16.66, 16.66), (21.0, 21.0)], False)]
        return [(outer + inner, "E", 1.0), (handle, "T", 1.45)]

    if name == "inbox-filled":
        # Lucide inbox: upper funnel stroked, lower tray filled solid
        outer = [(pts, True) for pts, _ in element_to_outlines(elems[1])]
        tray = parse_path("M2 12H8L10 15H14L16 12H22V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18Z")
        return [(tray, "E", 1.0), (outer, "S", 1.0)]

    if name == "home-filled":
        # Lucide house with door cleanly notched out of the bottom edge (single closed contour, never blocked)
        house_notched = parse_path(
            "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H15v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8H5a2 2 0 0 1-2-2z"
        )
        return [(house_notched, "E", 1.0), (house_notched, "S", 1.0)]

    if name == "calendar-filled":
        # Lucide calendar: body rect filled with horizontal cut at y=9, plus top rings + body stroked
        rings = element_to_outlines(elems[0]) + element_to_outlines(elems[1])
        body = [(pts, True) for pts, _ in element_to_outlines(elems[2])]
        cut = parse_path("M3 8.2H21V9.8H3Z")
        return [(body + cut, "E", 1.0), (body + rings, "S", 1.0)]

    if name == "mail-filled":
        # Lucide mail: envelope rect filled with V-flap band punched out via even-odd, plus envelope rim stroked
        env = [(pts, True) for pts, _ in element_to_outlines(elems[1])]
        # V-flap cutout ribbon along (2, 7) -> (12, 13.35) -> (22, 7), half-width ~0.95
        vcut = parse_path(
            "M2 6.05L11.15 11.88A1.6 1.6 0 0 0 12.85 11.88L22 6.05V7.95L12.85 13.78A1.6 1.6 0 0 1 11.15 13.78L2 7.95Z"
        )
        return [(env + vcut, "E", 1.0), (env, "S", 1.0)]

    if name == "bell-filled":
        # Lucide bell: body + clapper both closed solid + stroked
        clapper = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        body = [(pts, True) for pts, _ in element_to_outlines(elems[1])]
        both = body + clapper
        return [(both, "F", 1.0), (both, "S", 1.0)]

    if name == "user-filled":
        # Lucide user: shoulders closed at bottom + head circle solid + stroked
        shoulders = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        head = [(pts, True) for pts, _ in element_to_outlines(elems[1])]
        both = head + shoulders
        return [(both, "F", 1.0), (both, "S", 1.0)]

    if name == "users-filled":
        # Lucide users: front person (head + shoulders) + back person (half head + right shoulder) solid + stroked
        front_sh = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        back_head = [(pts, True) for pts, _ in element_to_outlines(elems[1])]
        back_sh_pts = element_to_outlines(elems[2])[0][0]
        # Close back shoulder cleanly down to y=21 on the left edge (x=19)
        back_sh = [(back_sh_pts + [(19.0, 21.0)], True)]
        front_head = [(pts, True) for pts, _ in element_to_outlines(elems[3])]
        all_solid = front_head + front_sh + back_head + back_sh
        return [(all_solid, "F", 1.0), (all_solid, "S", 1.0)]

    if name == "layers-filled":
        # Lucide layers: top diamond filled + stroked, lower two chevrons stroked
        top = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        lower = element_to_outlines(elems[1]) + element_to_outlines(elems[2])
        return [(top, "F", 1.0), (top + lower, "S", 1.0)]

    if name == "sparkles-filled":
        # Lucide sparkles: main 4-point star + small dot filled + stroked, top-right cross stroked
        star = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        cross = element_to_outlines(elems[1]) + element_to_outlines(elems[2])
        dot = [(pts, True) for pts, _ in element_to_outlines(elems[3])]
        return [(star + dot, "F", 1.0), (star + dot + cross, "S", 1.0)]

    if name == "sun-filled":
        # Lucide sun: center circle filled + stroked, 8 rays stroked
        core = [(pts, True) for pts, _ in element_to_outlines(elems[0])]
        rays = []
        for el in elems[1:]:
            rays.extend(element_to_outlines(el))
        return [(core, "F", 1.0), (core + rays, "S", 1.0)]

    if name == "sliders-filled":
        # Lucide sliders-horizontal: 3 horizontal rails stroked + 3 solid circular knobs at (14,5), (8,12), (16,19)
        rails = [
            ([(3.0, 5.0), (21.0, 5.0)], False),
            ([(3.0, 12.0), (21.0, 12.0)], False),
            ([(3.0, 19.0), (21.0, 19.0)], False),
        ]
        knobs = (
            parse_path(circle_path(14.0, 5.0, 2.35))
            + parse_path(circle_path(8.0, 12.0, 2.35))
            + parse_path(circle_path(16.0, 19.0, 2.35))
        )
        return [(rails, "S", 1.0), (knobs, "F", 1.0)]

    raise ValueError(f"no filled builder for {name}")


# ---- Compact base-80 fixed-point string encoder ---------------------------------------------------------------------

def enc1(v):
    if not (0 <= v < BASE):
        raise ValueError(f"enc1 out of range: {v}")
    return ALPHABET[v]


def enc2(v):
    if not (0 <= v < BASE * BASE):
        raise ValueError(f"enc2 out of range: {v}")
    return ALPHABET[v // BASE] + ALPHABET[v % BASE]


def enc_coord(v):
    iv = int(round((v + COORD_OFFSET) * COORD_SCALE))
    if not (0 <= iv < BASE * BASE):
        raise ValueError(f"coord out of range: {v} -> {iv}")
    return enc2(iv)


def encode_layers(layers):
    chunks = []
    for outlines, kind, rel_w in layers:
        chunks.append(kind)
        if kind == "T":
            chunks.append(enc2(int(round(rel_w * 100.0))))
        chunks.append(enc1(len(outlines)))
        for pts, closed in outlines:
            chunks.append("C" if closed else "O")
            chunks.append(enc2(len(pts)))
            for x, y in pts:
                chunks.append(enc_coord(x))
                chunks.append(enc_coord(y))
    return "".join(chunks)


# ---- Emit packages/mobile_icon_pack/src/pack.pion -------------------------------------------------------------------

HEADER = f"""\
// Generated by scripts/gen_lucide_pack.py from lucide-static@{LUCIDE_VERSION} (https://lucide.dev/, ISC License).
// Icons from Lucide (https://lucide.dev/), ISC License.
// Mapping table: scripts/lucide_map.txt. Do not edit by hand.
import "paint"

///| Which pack this is: `"lucide"` as committed (open-source Lucide, ISC License).
pub fn pack_name() -> String {{
  "lucide"
}}

///| Grid units of the pack's stroke per unit of Invar's stroke at the same weight (Lucide's 24-unit grid uses stroke 2.0,
///| matching Invar's Medium weight directly).
pub fn pack_stroke_ratio() -> Double {{
  1.0
}}
"""

DECODER = """\
fn dec_digit(c : Int) -> Int {
  if c >= 97 {
    c - 61
  } else if c >= 65 {
    c - 55
  } else {
    c - 48
  }
}

fn dec1(s : String, i : Int) -> Int {
  dec_digit(s[i])
}

fn dec2(s : String, i : Int) -> Int {
  dec_digit(s[i]) * 62 + dec_digit(s[i + 1])
}

fn decode_pack(data : String, scale : Double, ink : Int64, width : Double) -> Array[paint::Shape] {
  let shapes : Array[paint::Shape] = []
  let n = data.length()
  let mut i = 0
  while i < n {
    let kind = data[i]
    i = i + 1
    let mut rel = 1.0
    if kind == 84 {
      rel = dec2(data, i).to_double() / 100.0
      i = i + 2
    }
    let count = dec1(data, i)
    i = i + 1
    let outlines : Array[(Array[Double], Bool)] = []
    for _ in 0..<count {
      let closed = data[i] == 67
      i = i + 1
      let npts = dec2(data, i)
      i = i + 2
      let pts : Array[Double] = []
      for _ in 0..<npts {
        let x = (dec2(data, i).to_double() / 100.0 - 4.0) * scale
        let y = (dec2(data, i + 2).to_double() / 100.0 - 4.0) * scale
        i = i + 4
        pts.push(x)
        pts.push(y)
      }
      outlines.push((pts, closed))
    }
    if kind == 83 || kind == 84 {
      shapes.push(paint::shape_of(outlines, stroke=ink, width=width * rel))
    } else if kind == 69 {
      shapes.push(paint::shape_of(outlines, fill=ink, even_odd=true))
    } else {
      shapes.push(paint::shape_of(outlines, fill=ink))
    }
  }
  shapes
}
"""


def generate(out_file, icons_dir):
    rows = read_map()
    encoded = []
    outlined_count = 0
    filled_count = 0
    for name, stem, style in rows:
        svg_path = icons_dir / f"{stem}.svg"
        if not svg_path.is_file():
            raise SystemExit(f"missing Lucide SVG for {name}: {svg_path}")
        if style == "outlined":
            layers = read_lucide_outlined(svg_path)
            outlined_count += 1
        else:
            layers = build_lucide_filled(name, svg_path)
            filled_count += 1
        encoded.append((name, encode_layers(layers)))

    lines = [
        HEADER,
        DECODER,
        "///| The names the Lucide pack draws.",
        "pub fn pack_names() -> Array[String] {",
        "  [",
        *[f"    {json.dumps(n)}," for n, _ in encoded],
        "  ]",
        "}",
        "",
        "fn pack_data(name : String) -> Option[String] {",
        "  match name {",
        *[f"    {json.dumps(n)} => Some({json.dumps(blob)})" for n, blob in encoded],
        "    _ => None",
        "  }",
        "}",
        "",
        "///| `name`'s shapes at `scale` points a grid unit, inked `ink`, its strokes `width` wide; `None` where the pack does not",
        "///| draw `name`.",
        "pub fn pack_shapes(name : String, scale : Double, ink : Int64, width : Double) -> Option[Array[paint::Shape]] {",
        "  match pack_data(name) {",
        "    Some(data) => Some(decode_pack(data, scale, ink, width))",
        "    None => None",
        "  }",
        "}",
        "",
    ]
    out_file.write_text("\n".join(lines))
    print(f"gen_lucide_pack: wrote {out_file} ({len(encoded)} icons: {outlined_count} outlined, {filled_count} filled, {out_file.stat().st_size} bytes)")


if __name__ == "__main__":
    if len(sys.argv) == 3:
        generate(Path(sys.argv[1]), Path(sys.argv[2]))
    else:
        raise SystemExit(__doc__)
