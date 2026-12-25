#!/usr/bin/env python3
"""Generate packages/desktop_icon_pack/src/{pack,data_lucide,data_tabler,data_phosphor,data_remix}.pion.

Usage:
    # Regenerate all 4 open-source packs + pack.pion from local extracted npm packages:
    python3 scripts/gen_desktop_icons.py \\
        --out packages/desktop_icon_pack/src \\
        --map scripts/desktop_icon_map.txt \\
        --lucide <lucide-static/package/icons> \\
        --tabler <tabler-icons/package/icons> \\
        --phosphor <phosphor-icons-core/package/assets> \\
        --remix <remixicon/package/icons>

    # Build-time private Central Icons override (overwrites ONLY data_lucide.pion; never commit):
    python3 scripts/gen_desktop_icons.py \\
        --out packages/desktop_icon_pack/src \\
        --map scripts/desktop_icon_map.txt \\
        --lucide <lucide-static/package/icons> \\
        --central-outlined <central-outlined/package> \\
        --central-filled <central-filled/package>

Pinned open-source packages (permissive licenses, redistributed in public repo):
    - lucide-static@1.94.0       (ISC License; Feather-derived icons MIT)
    - @tabler/icons@3.60.0       (MIT License)
    - @phosphor-icons/core@2.1.1 (MIT License)
    - remixicon@4.8.0            (Apache-2.0; final Apache-2.0 release before 4.9.0 license change)
"""
import argparse
import json
import math
import re
import xml.etree.ElementTree as ET
from pathlib import Path

LUCIDE_VERSION = "1.94.0"
TABLER_VERSION = "3.60.0"
PHOSPHOR_VERSION = "2.1.1"
REMIX_VERSION = "4.8.0"

TOLERANCE = 0.025  # max control-point chord distance on the 24x24 grid
OPTICAL_MAX = 1.25  # max optical shift in 24-unit grid units (5.21% of glyph size)
HULL_WEIGHT = 0.80  # perceptual convex-envelope share vs 0.20 ink-mass share

# Strict [0-9A-Za-z] base-62 alphabet: zero quotes, backslashes, punctuation, '@', '.', or '_'.
ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
BASE = 62
COORD_OFFSET = 4.0
COORD_SCALE = 100.0
OPT_OFFSET = 2.0
OPT_SCALE = 900.0

TOKEN = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
NUM_RE = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
CENTRAL_ELEMENT = re.compile(r'createElement\("([a-z]+)",\{([^{}]*)\}')
CENTRAL_ATTR = re.compile(r'(\w+):(?:"([^"]*)"|([-\d.]+))')


# ---- Mapping table --------------------------------------------------------------------------------------------------

def read_map(map_path: Path):
    rows = []
    seen = set()
    for lineno, raw in enumerate(map_path.read_text().splitlines(), 1):
        parts = raw.split("#", 1)[0].split()
        if not parts:
            continue
        if len(parts) not in (5, 6):
            raise SystemExit(f"{map_path}:{lineno}: expected 5 or 6 columns, got {parts}")
        name, lucide, tabler, phosphor, remix = parts[:5]
        central = parts[5] if len(parts) == 6 else None
        if name in seen:
            raise SystemExit(f"{map_path}:{lineno}: duplicate semantic name {name}")
        if name.endswith("-filled") and name[:-7] not in seen:
            raise SystemExit(f"{map_path}:{lineno}: filled icon {name} without base {name[:-7]}")
        seen.add(name)
        rows.append((name, lucide, tabler, phosphor, remix, central))
    return rows


# ---- Base-62 encoding / decoding ------------------------------------------------------------------------------------

def enc1(v: int) -> str:
    if not (0 <= v < BASE):
        raise ValueError(f"enc1 out of range: {v}")
    return ALPHABET[v]


def enc2(v: int) -> str:
    if not (0 <= v < BASE * BASE):
        raise ValueError(f"enc2 out of range: {v}")
    return ALPHABET[v // BASE] + ALPHABET[v % BASE]


def enc3(v: int) -> str:
    if not (0 <= v < BASE * BASE * BASE):
        raise ValueError(f"enc3 out of range: {v}")
    hi, rem = divmod(v, BASE * BASE)
    mid, lo = divmod(rem, BASE)
    return ALPHABET[hi] + ALPHABET[mid] + ALPHABET[lo]


def q_coord(v: float) -> float:
    iv = int(round((v + COORD_OFFSET) * COORD_SCALE))
    if not (0 <= iv < BASE * BASE):
        raise ValueError(f"coord out of range [-4.0, 34.43]: {v} -> {iv}")
    return iv / COORD_SCALE - COORD_OFFSET


def enc_coord(v: float) -> str:
    iv = int(round((v + COORD_OFFSET) * COORD_SCALE))
    if not (0 <= iv < BASE * BASE):
        raise ValueError(f"coord out of range [-4.0, 34.43]: {v} -> {iv}")
    return enc2(iv)


def enc_opt(v: float) -> str:
    iv = int(round((v + OPT_OFFSET) * OPT_SCALE))
    if not (0 <= iv < BASE * BASE):
        raise ValueError(f"optical offset out of range: {v} -> {iv}")
    return enc2(iv)


def dec_digit(ch: str) -> int:
    o = ord(ch)
    if o >= 97:
        return o - 61
    if o >= 65:
        return o - 55
    return o - 48


def dec2(s: str, i: int) -> int:
    return dec_digit(s[i]) * BASE + dec_digit(s[i + 1])


# ---- SVG geometry -> compact vector commands ------------------------------------------------------------------------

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
        out.append(
            (
                start,
                (start[0] + k * d1[0], start[1] + k * d1[1]),
                (end[0] - k * d2[0], end[1] - k * d2[1]),
                end,
            )
        )
        start, t = end, t2
    return out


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


def element_to_path_d(el) -> str:
    tag = el.tag.split("}")[-1]
    a = el.attrib
    if tag == "path":
        return a["d"]
    if tag == "circle":
        return circle_path(float(a["cx"]), float(a["cy"]), float(a["r"]))
    if tag == "ellipse":
        return ellipse_path(float(a["cx"]), float(a["cy"]), float(a["rx"]), float(a["ry"]))
    if tag == "rect":
        x = float(a.get("x", "0"))
        y = float(a.get("y", "0"))
        w = float(a["width"])
        h = float(a["height"])
        rx = float(a["rx"]) if "rx" in a else (float(a["ry"]) if "ry" in a else 0.0)
        ry = float(a["ry"]) if "ry" in a else rx
        return rect_path(x, y, w, h, rx, ry)
    if tag == "line":
        x1, y1 = float(a.get("x1", "0")), float(a.get("y1", "0"))
        x2, y2 = float(a.get("x2", "0")), float(a.get("y2", "0"))
        return f"M{x1} {y1}L{x2} {y2}"
    if tag in ("polyline", "polygon"):
        nums = [float(v) for v in NUM_RE.findall(a["points"])]
        pts = [(nums[k], nums[k + 1]) for k in range(0, len(nums) - 1, 2)]
        if not pts:
            return ""
        d = f"M{pts[0][0]} {pts[0][1]}" + "".join(f"L{x} {y}" for x, y in pts[1:])
        if tag == "polygon":
            d += "Z"
        return d
    raise ValueError(f"unsupported SVG element <{tag}>")


def parse_path_to_cmds(d: str, scale: float = 1.0, force_close: bool = False):
    """Parse SVG path data `d` into normalized 24x24 vector commands: M/L/H/V/C/R/Q/Z."""
    toks = TOKEN.findall(d)
    i = 0
    cmd = None
    cur = (0.0, 0.0)
    start = (0.0, 0.0)
    last_ctrl = None
    last_cmd = None
    q_cur = (0.0, 0.0)
    q_last_ctrl = None
    cmds = []
    sub_has_segs = False
    sub_closed = False

    def num():
        nonlocal i
        v = float(toks[i]) * scale
        i += 1
        return v

    def raw_num():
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

    def emit_cubic(b, cc, p):
        nonlocal q_cur, q_last_ctrl, sub_has_segs
        qb = (q_coord(b[0]), q_coord(b[1]))
        qc = (q_coord(cc[0]), q_coord(cc[1]))
        qp = (q_coord(p[0]), q_coord(p[1]))
        if (
            q_last_ctrl is not None
            and abs(qb[0] - (2.0 * q_cur[0] - q_last_ctrl[0])) <= 0.015
            and abs(qb[1] - (2.0 * q_cur[1] - q_last_ctrl[1])) <= 0.015
        ):
            cmds.append(("R", qc[0], qc[1], qp[0], qp[1]))
        else:
            cmds.append(("C", qb[0], qb[1], qc[0], qc[1], qp[0], qp[1]))
        q_cur = qp
        q_last_ctrl = qc
        sub_has_segs = True

    while i < len(toks):
        if re.match(r"[A-Za-z]", toks[i]):
            cmd = toks[i]
            i += 1
            if cmd in "Zz":
                if sub_has_segs:
                    cmds.append(("Z",))
                    sub_closed = True
                    sub_has_segs = False
                cur = start
                q_cur = (q_coord(start[0]), q_coord(start[1]))
                last_ctrl = None
                q_last_ctrl = None
                last_cmd = "Z"
                continue
        rel = cmd.islower()
        c = cmd.upper()
        ox, oy = cur if rel else (0.0, 0.0)
        if c == "M":
            if force_close and sub_has_segs and not sub_closed:
                cmds.append(("Z",))
            p = (ox + num(), oy + num())
            qp = (q_coord(p[0]), q_coord(p[1]))
            cmds.append(("M", qp[0], qp[1]))
            cur = start = p
            q_cur = qp
            cmd = "l" if rel else "L"
            last_ctrl = None
            q_last_ctrl = None
            sub_has_segs = False
            sub_closed = False
        elif c == "L":
            p = (ox + num(), oy + num())
            qp = (q_coord(p[0]), q_coord(p[1]))
            if qp != q_cur:
                if qp[1] == q_cur[1]:
                    cmds.append(("H", qp[0]))
                elif qp[0] == q_cur[0]:
                    cmds.append(("V", qp[1]))
                else:
                    cmds.append(("L", qp[0], qp[1]))
                q_cur = qp
                sub_has_segs = True
            cur = p
            last_ctrl = None
            q_last_ctrl = None
        elif c == "H":
            x = (cur[0] if rel else 0.0) + num()
            qx = q_coord(x)
            if qx != q_cur[0]:
                cmds.append(("H", qx))
                q_cur = (qx, q_cur[1])
                sub_has_segs = True
            cur = (x, cur[1])
            last_ctrl = None
            q_last_ctrl = None
        elif c == "V":
            y = (cur[1] if rel else 0.0) + num()
            qy = q_coord(y)
            if qy != q_cur[1]:
                cmds.append(("V", qy))
                q_cur = (q_cur[0], qy)
                sub_has_segs = True
            cur = (cur[0], y)
            last_ctrl = None
            q_last_ctrl = None
        elif c == "C":
            b = (ox + num(), oy + num())
            cc = (ox + num(), oy + num())
            p = (ox + num(), oy + num())
            emit_cubic(b, cc, p)
            cur = p
            last_ctrl = cc
        elif c == "S":
            b = (
                (2.0 * cur[0] - last_ctrl[0], 2.0 * cur[1] - last_ctrl[1])
                if last_cmd in ("C", "S") and last_ctrl is not None
                else cur
            )
            cc = (ox + num(), oy + num())
            p = (ox + num(), oy + num())
            emit_cubic(b, cc, p)
            cur = p
            last_ctrl = cc
        elif c in ("Q", "T"):
            if c == "Q":
                q = (ox + num(), oy + num())
            else:
                q = (
                    (2.0 * cur[0] - last_ctrl[0], 2.0 * cur[1] - last_ctrl[1])
                    if last_cmd in ("Q", "T") and last_ctrl is not None
                    else cur
                )
            p = (ox + num(), oy + num())
            qq = (q_coord(q[0]), q_coord(q[1]))
            qp = (q_coord(p[0]), q_coord(p[1]))
            cmds.append(("Q", qq[0], qq[1], qp[0], qp[1]))
            cur = p
            q_cur = qp
            last_ctrl = q
            q_last_ctrl = None
            sub_has_segs = True
        elif c == "A":
            rx, ry, phi = num(), num(), raw_num()
            large, sweep = flag(), flag()
            p = (ox + num(), oy + num())
            segs = arc_to_cubics(cur, rx, ry, phi, large, sweep, p)
            for _, b, cc, pe in segs:
                emit_cubic(b, cc, pe)
                last_ctrl = cc
                last_cmd = "C"
            cur = p
            if not segs:
                last_ctrl = None
                q_last_ctrl = None
            continue
        else:
            raise ValueError(f"unsupported path command {cmd}")
        last_cmd = c
    if force_close and sub_has_segs and not sub_closed:
        cmds.append(("Z",))
    return cmds


def encode_layers(layers) -> str:
    """Encode [(cmds, kind, rel_w), ...] into a strict [0-9A-Za-z] base-62 command string."""
    chunks = []
    for cmds, kind, rel_w in layers:
        if not cmds:
            continue
        chunks.append(kind)
        if kind == "T":
            chunks.append(enc2(int(round(rel_w * 100.0))))
        for c in cmds:
            op = c[0]
            chunks.append(op)
            if op in ("M", "L"):
                chunks.append(enc_coord(c[1]))
                chunks.append(enc_coord(c[2]))
            elif op in ("H", "V"):
                chunks.append(enc_coord(c[1]))
            elif op == "C":
                for v in c[1:]:
                    chunks.append(enc_coord(v))
            elif op in ("R", "Q"):
                for v in c[1:]:
                    chunks.append(enc_coord(v))
            elif op == "Z":
                pass
            else:
                raise ValueError(f"unknown op {op}")
    return "".join(chunks)


# ---- Exact reference decoder + mathematical optical offset (mirrored 1:1 in pack.pion) ------------------------------

def dist_to_segment(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = dx * dx + dy * dy
    if n == 0.0:
        return math.hypot(p[0] - a[0], p[1] - a[1])
    t = max(0.0, min(1.0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / n))
    return math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy))


def flatten_cubic(a, b, c, d, pts, depth=0):
    if depth >= 10 or max(dist_to_segment(b, a, d), dist_to_segment(c, a, d)) <= TOLERANCE:
        if not pts or pts[-1] != d:
            pts.append(d)
        return
    ab = ((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5)
    bc = ((b[0] + c[0]) * 0.5, (b[1] + c[1]) * 0.5)
    cd = ((c[0] + d[0]) * 0.5, (c[1] + d[1]) * 0.5)
    abc = ((ab[0] + bc[0]) * 0.5, (ab[1] + bc[1]) * 0.5)
    bcd = ((bc[0] + cd[0]) * 0.5, (bc[1] + cd[1]) * 0.5)
    m = ((abc[0] + bcd[0]) * 0.5, (abc[1] + bcd[1]) * 0.5)
    flatten_cubic(a, ab, abc, m, pts, depth + 1)
    flatten_cubic(m, bcd, cd, d, pts, depth + 1)


def decode_blob_to_shapes(data: str):
    """Exact Python mirror of Pion `decode_range` at scale=1.0, width=2.0 (24x24 grid)."""
    shapes = []
    n = len(data)
    i = 0

    def rd():
        nonlocal i
        v = dec2(data, i) / COORD_SCALE - COORD_OFFSET
        i += 2
        return v

    cur_kind = None
    cur_rel = 1.0
    cur_outlines = []
    pts = []
    cur = (0.0, 0.0)
    start = (0.0, 0.0)
    last_ctrl = None
    has_ctrl = False

    def flush_sub(closed):
        nonlocal pts
        is_fill = cur_kind in ("F", "E")
        cl = True if is_fill else closed
        if cl and len(pts) > 1 and pts[-1] == pts[0]:
            pts = pts[:-1]
        if len(pts) >= (3 if cl else 2):
            cur_outlines.append((pts, cl))
        pts = []

    def flush_layer():
        nonlocal cur_outlines
        flush_sub(False)
        if cur_kind is not None and cur_outlines:
            shapes.append((cur_kind, cur_rel, cur_outlines))
        cur_outlines = []

    while i < n:
        op = data[i]
        i += 1
        if op in ("S", "T", "F", "E"):
            flush_layer()
            cur_kind = op
            if op == "T":
                cur_rel = dec2(data, i) / 100.0
                i += 2
            else:
                cur_rel = 1.0
            cur = (0.0, 0.0)
            start = (0.0, 0.0)
            has_ctrl = False
        elif op == "M":
            flush_sub(False)
            p = (rd(), rd())
            pts = [p]
            cur = start = p
            has_ctrl = False
        elif op == "L":
            p = (rd(), rd())
            if not pts or pts[-1] != p:
                pts.append(p)
            cur = p
            has_ctrl = False
        elif op == "H":
            p = (rd(), cur[1])
            if not pts or pts[-1] != p:
                pts.append(p)
            cur = p
            has_ctrl = False
        elif op == "V":
            p = (cur[0], rd())
            if not pts or pts[-1] != p:
                pts.append(p)
            cur = p
            has_ctrl = False
        elif op == "C":
            b = (rd(), rd())
            cc = (rd(), rd())
            p = (rd(), rd())
            flatten_cubic(cur, b, cc, p, pts)
            cur = p
            last_ctrl = cc
            has_ctrl = True
        elif op == "R":
            b = (2.0 * cur[0] - last_ctrl[0], 2.0 * cur[1] - last_ctrl[1]) if has_ctrl else cur
            cc = (rd(), rd())
            p = (rd(), rd())
            flatten_cubic(cur, b, cc, p, pts)
            cur = p
            last_ctrl = cc
            has_ctrl = True
        elif op == "Q":
            q = (rd(), rd())
            p = (rd(), rd())
            b = (cur[0] + (2.0 / 3.0) * (q[0] - cur[0]), cur[1] + (2.0 / 3.0) * (q[1] - cur[1]))
            cc = (p[0] + (2.0 / 3.0) * (q[0] - p[0]), p[1] + (2.0 / 3.0) * (q[1] - p[1]))
            flatten_cubic(cur, b, cc, p, pts)
            cur = p
            has_ctrl = False
        elif op == "Z":
            flush_sub(True)
            cur = start
            has_ctrl = False
        else:
            raise ValueError(f"bad op {op} at {i - 1}")
    flush_layer()
    return shapes


def pt_in_poly(x: float, y: float, pts) -> bool:
    inside = False
    n = len(pts)
    j = n - 1
    for i in range(n):
        xi, yi = pts[i]
        xj, yj = pts[j]
        if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi) + xi):
            inside = not inside
        j = i
    return inside


def convex_hull_2d(raw_pts):
    """Andrew's monotone chain 2D convex hull (mirrored 1:1 in pack.pion)."""
    if not raw_pts:
        return []
    pts = sorted(raw_pts)
    uniq = [pts[0]]
    for p in pts[1:]:
        if abs(p[0] - uniq[-1][0]) > 1e-9 or abs(p[1] - uniq[-1][1]) > 1e-9:
            uniq.append(p)
    if len(uniq) <= 2:
        return uniq

    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

    lower = []
    for p in uniq:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0.0:
            lower.pop()
        lower.append(p)
    upper = []
    for p in reversed(uniq):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0.0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]


def compute_optical_offset_24(decoded_shapes):
    """Exact perceptual optical offset (dx, dy) on 24x24 grid (mirrored 1:1 in pack.pion).

    Blends the glyph's convex-hull area centroid (80% perceptual envelope) with its ink-mass
    centroid (20% nesting-parity fill area / width-weighted stroke arc length), clamped to
    OPTICAL_MAX (1.25/24) and box margins so symmetric-span arrows stay visually balanced while
    open chevrons, play triangles, and tapered silhouettes land on their true optical centre.
    """
    total_m = 0.0
    mx = 0.0
    my = 0.0
    min_x = 1e9
    max_x = -1e9
    min_y = 1e9
    max_y = -1e9
    hull_pts = []

    for kind, rel, outlines in decoded_shapes:
        if kind in ("F", "E"):
            polys = [pts for pts, _ in outlines if len(pts) >= 3]
            moms = []
            for pts in polys:
                sa = smx = smy = 0.0
                n = len(pts)
                for idx in range(n):
                    x0, y0 = pts[idx]
                    x1, y1 = pts[(idx + 1) % n]
                    cr = x0 * y1 - x1 * y0
                    sa += cr * 0.5
                    smx += (x0 + x1) * cr / 6.0
                    smy += (y0 + y1) * cr / 6.0
                    hull_pts.append((x0, y0))
                    if x0 < min_x:
                        min_x = x0
                    if x0 > max_x:
                        max_x = x0
                    if y0 < min_y:
                        min_y = y0
                    if y0 > max_y:
                        max_y = y0
                moms.append((sa, smx, smy))
            for idx, pts in enumerate(polys):
                sa, smx, smy = moms[idx]
                if abs(sa) < 1e-9:
                    continue
                depth = 0
                px, py = pts[0]
                for jdx, opts in enumerate(polys):
                    if jdx != idx and abs(moms[jdx][0]) > abs(sa):
                        if pt_in_poly(px, py, opts):
                            depth += 1
                sign = 1.0 if (depth % 2 == 0) else -1.0
                a = abs(sa) * sign
                cx_i = smx / sa
                cy_i = smy / sa
                total_m += a
                mx += a * cx_i
                my += a * cy_i
        else:
            w = 2.0 * rel
            hw = w * 0.5
            for pts, closed in outlines:
                n = len(pts)
                if n < 2:
                    continue
                for x, y in pts:
                    hull_pts.append((x, y))
                    if x - hw < min_x:
                        min_x = x - hw
                    if x + hw > max_x:
                        max_x = x + hw
                    if y - hw < min_y:
                        min_y = y - hw
                    if y + hw > max_y:
                        max_y = y + hw
                segs = n if closed else n - 1
                for idx in range(segs):
                    x0, y0 = pts[idx]
                    x1, y1 = pts[(idx + 1) % n]
                    seg = math.hypot(x1 - x0, y1 - y0)
                    m = w * seg
                    total_m += m
                    mx += m * (x0 + x1) * 0.5
                    my += m * (y0 + y1) * 0.5

    if total_m <= 1e-9 or min_x > max_x:
        return (0.0, 0.0)
    cx = mx / total_m
    cy = my / total_m
    hx, hy = cx, cy
    hull = convex_hull_2d(hull_pts)
    if len(hull) >= 3:
        hsa = hmx = hmy = 0.0
        nh = len(hull)
        for idx in range(nh):
            x0, y0 = hull[idx]
            x1, y1 = hull[(idx + 1) % nh]
            cr = x0 * y1 - x1 * y0
            hsa += cr * 0.5
            hmx += (x0 + x1) * cr / 6.0
            hmy += (y0 + y1) * cr / 6.0
        if abs(hsa) > 1e-6:
            hx = hmx / hsa
            hy = hmy / hsa
    vx = HULL_WEIGHT * hx + (1.0 - HULL_WEIGHT) * cx
    vy = HULL_WEIGHT * hy + (1.0 - HULL_WEIGHT) * cy
    raw_dx = 12.0 - vx
    raw_dy = 12.0 - vy
    left_room = max(0.0, min_x)
    right_room = max(0.0, 24.0 - max_x)
    top_room = max(0.0, min_y)
    bottom_room = max(0.0, 24.0 - max_y)
    dx = max(-min(OPTICAL_MAX, left_room), min(min(OPTICAL_MAX, right_room), raw_dx))
    dy = max(-min(OPTICAL_MAX, top_room), min(min(OPTICAL_MAX, bottom_room), raw_dy))
    return (dx, dy)


# ---- Library readers ------------------------------------------------------------------------------------------------

def read_svg_layers(svg_path: Path, scale: float = 1.0):
    root = ET.parse(svg_path).getroot()
    root_fill = root.attrib.get("fill", "none")
    root_stroke = root.attrib.get("stroke", "none")
    stroke_cmds = []
    fill_cmds = []
    evenodd_cmds = []
    for el in root:
        tag = el.tag.split("}")[-1]
        if tag in ("title", "desc", "defs"):
            continue
        el_fill = el.attrib.get("fill", root_fill)
        el_stroke = el.attrib.get("stroke", root_stroke)
        if el_fill in ("none", "") and el_stroke in ("none", ""):
            continue
        d = element_to_path_d(el)
        if not d:
            continue
        if el_fill not in ("none", ""):
            cmds = parse_path_to_cmds(d, scale=scale, force_close=True)
            if el.attrib.get("fill-rule") == "evenodd":
                evenodd_cmds.extend(cmds)
            else:
                fill_cmds.extend(cmds)
        if el_stroke not in ("none", ""):
            stroke_cmds.extend(parse_path_to_cmds(d, scale=scale, force_close=False))
    layers = []
    if fill_cmds:
        layers.append((fill_cmds, "F", 1.0))
    if evenodd_cmds:
        layers.append((evenodd_cmds, "E", 1.0))
    if stroke_cmds:
        layers.append((stroke_cmds, "S", 1.0))
    if not layers:
        raise ValueError(f"empty SVG: {svg_path}")
    return layers


# ---- Synthesized filled builders (Lucide 34 pairs + Tabler users-filled, speakers) --------------------------------------------

# ---- Glyphs built from another of the same set's (`~<stem>` in the map) ----------------------------------------------

# Where the outer edge of `expand-corners`'s corners stands on the grid, in every set: a line 2 wide run from 5 to 19.
EXPAND_FROM, EXPAND_TO = 4.0, 20.0


def cmds_box(cmds):
    """The box of a run of commands' ends and handles."""
    x = y = 0.0
    xs, ys = [], []
    for c in cmds:
        op = c[0]
        if op == "H":
            x = c[1]
        elif op == "V":
            y = c[1]
        elif op != "Z":
            xs.extend(c[1::2])
            ys.extend(c[2::2])
            x, y = c[-2], c[-1]
        xs.append(x)
        ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def cmds_moved(cmds, dx, dy):
    out = []
    for c in cmds:
        op = c[0]
        if op == "H":
            out.append((op, q_coord(c[1] + dx)))
        elif op == "V":
            out.append((op, q_coord(c[1] + dy)))
        else:
            out.append((op, *(q_coord(v + (dy if i % 2 else dx)) for i, v in enumerate(c[1:]))))
    return out


def build_expand_corners(layers):
    """`expand-corners`: the top right and the bottom left corner of the set's own four (its `maximize`), each as the set draws
    it, line, ends and bend, moved whole so that the two reach as far in every set."""
    ((cmds, kind, rel_w),) = layers
    corners = []
    for c in cmds:
        if c[0] == "M":
            corners.append([])
        corners[-1].append(c)
    if len(corners) != 4:
        raise ValueError(f"expand-corners: expected four corners, got {len(corners)}")
    half = 1.0 if kind == "S" else 0.0
    out = []
    for corner in corners:
        x0, y0, x1, y1 = cmds_box(corner)
        right, top = x0 + x1 > 24.0, y0 + y1 < 24.0
        if right and top:
            out.extend(cmds_moved(corner, EXPAND_TO - half - x1, EXPAND_FROM + half - y0))
        elif not right and not top:
            out.extend(cmds_moved(corner, EXPAND_FROM + half - x0, EXPAND_TO - half - y1))
    return [(out, kind, rel_w)]


BUILT = {"expand-corners": build_expand_corners}


def read_or_build(name: str, stem: str, svg_of, scale: float = 1.0):
    """The layers of `name`: `stem`'s own drawing, or, where the map says `~stem`, what `BUILT` makes of it."""
    svg = svg_of(stem.removeprefix("~"))
    if svg is None or not svg.is_file():
        raise SystemExit(f"missing SVG for {name}: {svg or stem}")
    layers = read_svg_layers(svg, scale=scale)
    if not stem.startswith("~"):
        return layers
    if name not in BUILT:
        raise SystemExit(f"nothing builds {name} from {stem}")
    return BUILT[name](layers)


def arc_path_pts(cx, cy, r, start_ang, sweep_ang):
    n = max(2, int(math.ceil(abs(sweep_ang) / (math.pi / 2.0))))
    step = sweep_ang / n
    k = 4.0 / 3.0 * math.tan(step / 4.0)
    cmds = []
    t = start_ang
    x0, y0 = cx + r * math.cos(t), cy + r * math.sin(t)
    for _ in range(n):
        t2 = t + step
        x3, y3 = cx + r * math.cos(t2), cy + r * math.sin(t2)
        dx1, dy1 = -r * math.sin(t), r * math.cos(t)
        dx2, dy2 = -r * math.sin(t2), r * math.cos(t2)
        cmds.append(
            f"C{x0 + k * dx1:.4f} {y0 + k * dy1:.4f} {x3 - k * dx2:.4f} {y3 - k * dy2:.4f} {x3:.4f} {y3:.4f}"
        )
        t, x0, y0 = t2, x3, y3
    return (cx + r * math.cos(start_ang), cy + r * math.sin(start_ang)), "".join(cmds)


def tick_cutout_d(p0, p1, p2, hw):
    a01 = math.atan2(p1[1] - p0[1], p1[0] - p0[0])
    a12 = math.atan2(p2[1] - p1[1], p2[0] - p1[0])
    n0 = (math.cos(a01 - math.pi / 2.0), math.sin(a01 - math.pi / 2.0))
    n1 = (math.cos(a12 - math.pi / 2.0), math.sin(a12 - math.pi / 2.0))
    bx, by = n0[0] + n1[0], n0[1] + n1[1]
    blen = math.hypot(bx, by)
    cos_half = max(0.25, (n0[0] * bx + n0[1] * by) / blen)
    miter = (p1[0] + (bx / blen) * (hw / cos_half), p1[1] + (by / blen) * (hw / cos_half))
    s0, c0 = arc_path_pts(p0[0], p0[1], hw, a01 + math.pi / 2.0, math.pi)
    s2, c2 = arc_path_pts(p2[0], p2[1], hw, a12 - math.pi / 2.0, math.pi)
    da = (a01 + math.pi / 2.0) - (a12 + math.pi / 2.0)
    while da < 0:
        da += 2.0 * math.pi
    if da > math.pi:
        da -= 2.0 * math.pi
    s1, c1 = arc_path_pts(p1[0], p1[1], hw, a12 + math.pi / 2.0, da)
    return f"M{s0[0]:.4f} {s0[1]:.4f}{c0}L{miter[0]:.4f} {miter[1]:.4f}L{s2[0]:.4f} {s2[1]:.4f}{c2}L{s1[0]:.4f} {s1[1]:.4f}{c1}Z"


def x_cutout_d(cx, cy, arm, hw):
    c = hw * math.sqrt(2.0)
    dirs = [(1, 1), (-1, 1), (-1, -1), (1, -1)]
    crotches = [(cx + c, cy), (cx, cy + c), (cx - c, cy), (cx, cy - c)]
    parts = [f"M{crotches[0][0]:.4f} {crotches[0][1]:.4f}"]
    for idx, (dx, dy) in enumerate(dirs):
        if idx > 0:
            parts.append(f"L{crotches[idx][0]:.4f} {crotches[idx][1]:.4f}")
        tx, ty = cx + dx * arm, cy + dy * arm
        ang = math.atan2(dy, dx)
        s, seg = arc_path_pts(tx, ty, hw, ang - math.pi / 2.0, math.pi)
        parts.append(f"L{s[0]:.4f} {s[1]:.4f}{seg}")
    parts.append("Z")
    return "".join(parts)


def build_lucide_filled(name: str, svg_path: Path):
    """Build crisp filled variant from Lucide SVG geometry, aligned 1:1 with its outline."""
    root = ET.parse(svg_path).getroot()
    elems = [el for el in root if el.tag.split("}")[-1] not in ("title", "desc", "defs")]

    def el_cmds(el, close=False):
        return parse_path_to_cmds(element_to_path_d(el), force_close=close)

    if name in (
        "bookmark-filled",
        "heart-filled",
        "moon-filled",
        "star-filled",
        "chat-filled",
        "folder-filled",
        "circle-filled",
        "square-filled",
        "zap-filled",
    ):
        filled = []
        stroked = []
        for el in elems:
            filled.extend(el_cmds(el, close=True))
            stroked.extend(el_cmds(el, close=False))
        return [(filled, "F", 1.0), (stroked, "S", 1.0)]

    if name in ("play-filled", "pause-filled"):
        filled = []
        for el in elems:
            filled.extend(el_cmds(el, close=True))
        return [(filled, "F", 1.0)]

    if name == "flag-filled":
        banner = parse_path_to_cmds(
            "M4 15.528V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528Z",
            force_close=True,
        )
        stroked = el_cmds(elems[0], close=False)
        return [(banner, "F", 1.0), (stroked, "S", 1.0)]

    if name == "info-filled":
        d = (
            circle_path(12.0, 12.0, 10.5)
            + rect_path(11.0, 11.0, 2.0, 6.0, 1.0, 1.0)
            + circle_path(12.0, 8.0, 1.15)
        )
        return [(parse_path_to_cmds(d, force_close=True), "E", 1.0)]

    if name == "alert-circle-filled":
        d = (
            circle_path(12.0, 12.0, 10.5)
            + rect_path(11.0, 7.0, 2.0, 6.0, 1.0, 1.0)
            + circle_path(12.0, 16.0, 1.15)
        )
        return [(parse_path_to_cmds(d, force_close=True), "E", 1.0)]

    if name == "alert-triangle-filled":
        tri = el_cmds(elems[0], close=True)
        cut = parse_path_to_cmds(
            rect_path(11.0, 8.5, 2.0, 5.2, 1.0, 1.0) + circle_path(12.0, 16.8, 1.15),
            force_close=True,
        )
        return [(tri + cut, "E", 1.0), (tri, "S", 1.0)]

    if name == "settings-filled":
        gear = el_cmds(elems[0], close=True)
        hole = el_cmds(elems[1], close=True)
        return [(gear + hole, "E", 1.0), (gear, "S", 1.0)]

    if name == "tag-filled":
        # (the tag solid, its eyelet punched through where the outline draws its dot)
        tag = el_cmds(elems[0], close=True)
        eyelet = parse_path_to_cmds(circle_path(7.5, 7.5, 1.5), force_close=True)
        return [(tag + eyelet, "E", 1.0), (tag, "S", 1.0)]

    if name == "check-circle-filled":
        disc = parse_path_to_cmds(circle_path(12.0, 12.0, 10.5), force_close=True)
        tick = parse_path_to_cmds(tick_cutout_d((8.0, 12.0), (10.5, 14.5), (16.0, 9.0), 1.05), force_close=True)
        return [(disc + tick, "E", 1.0)]

    if name == "delete-left-filled":
        tag = el_cmds(elems[0], close=True)
        xcut = parse_path_to_cmds(x_cutout_d(15.0, 12.0, 2.75, 0.95), force_close=True)
        return [(tag + xcut, "E", 1.0)]

    if name == "search-filled":
        ring = parse_path_to_cmds(circle_path(11.0, 11.0, 9.0) + circle_path(11.0, 11.0, 5.2), force_close=True)
        handle = parse_path_to_cmds("M16.66 16.66L21 21", force_close=False)
        return [(ring, "E", 1.0), (handle, "T", 1.45)]

    if name == "inbox-filled":
        outer = el_cmds(elems[1], close=True)
        tray = parse_path_to_cmds("M2 12H8L10 15H14L16 12H22V18A2 2 0 0 1 20 20H4A2 2 0 0 1 2 18Z", force_close=True)
        return [(tray, "E", 1.0), (outer, "S", 1.0)]

    if name == "home-filled":
        house = parse_path_to_cmds(
            "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H15v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8H5a2 2 0 0 1-2-2z",
            force_close=True,
        )
        return [(house, "E", 1.0), (house, "S", 1.0)]

    if name == "calendar-filled":
        rings = el_cmds(elems[0], close=False) + el_cmds(elems[1], close=False)
        body = el_cmds(elems[2], close=True)
        cut = parse_path_to_cmds("M3 8.2H21V9.8H3Z", force_close=True)
        return [(body + cut, "E", 1.0), (body + rings, "S", 1.0)]

    if name == "mail-filled":
        env = el_cmds(elems[1], close=True)
        vcut = parse_path_to_cmds(
            "M2 6.05L11.15 11.88A1.6 1.6 0 0 0 12.85 11.88L22 6.05V7.95L12.85 13.78A1.6 1.6 0 0 1 11.15 13.78L2 7.95Z",
            force_close=True,
        )
        return [(env + vcut, "E", 1.0), (env, "S", 1.0)]

    if name == "bell-filled":
        both = el_cmds(elems[1], close=True) + el_cmds(elems[0], close=True)
        return [(both, "F", 1.0), (both, "S", 1.0)]

    if name == "user-filled":
        both = el_cmds(elems[1], close=True) + el_cmds(elems[0], close=True)
        return [(both, "F", 1.0), (both, "S", 1.0)]

    if name == "users-filled":
        front_sh = el_cmds(elems[0], close=True)
        back_head = el_cmds(elems[1], close=True)
        back_sh = parse_path_to_cmds(element_to_path_d(elems[2]) + "L19 21Z", force_close=True)
        front_head = el_cmds(elems[3], close=True)
        solid = front_head + front_sh + back_head + back_sh
        return [(solid, "F", 1.0), (solid, "S", 1.0)]

    if name == "layers-filled":
        top = el_cmds(elems[0], close=True)
        lower = el_cmds(elems[1], close=False) + el_cmds(elems[2], close=False)
        return [(top, "F", 1.0), (top + lower, "S", 1.0)]

    if name == "sparkles-filled":
        star = el_cmds(elems[0], close=True)
        cross = el_cmds(elems[1], close=False) + el_cmds(elems[2], close=False)
        dot = el_cmds(elems[3], close=True)
        return [(star + dot, "F", 1.0), (star + dot + cross, "S", 1.0)]

    if name == "sun-filled":
        core = el_cmds(elems[0], close=True)
        rays = []
        for el in elems[1:]:
            rays.extend(el_cmds(el, close=False))
        return [(core, "F", 1.0), (core + rays, "S", 1.0)]

    if name == "sliders-filled":
        rails = parse_path_to_cmds("M3 5H21M3 12H21M3 19H21", force_close=False)
        knobs = parse_path_to_cmds(
            circle_path(14.0, 5.0, 2.35) + circle_path(8.0, 12.0, 2.35) + circle_path(16.0, 19.0, 2.35),
            force_close=True,
        )
        return [(rails, "S", 1.0), (knobs, "F", 1.0)]

    if name in ("volume-filled", "volume-low-filled", "volume-mute-filled"):
        # (the speaker solid, its waves or its cross still lines)
        waves = []
        for el in elems[1:]:
            waves.extend(el_cmds(el, close=False))
        speaker = el_cmds(elems[0], close=True)
        return [(speaker, "F", 1.0), (speaker + waves, "S", 1.0)]

    raise ValueError(f"no Lucide filled builder for {name}")


def build_tabler_synthesized_filled(name: str, svg_path: Path):
    """Synthesize a solid Tabler glyph where @tabler/icons has only an outline."""
    if name == "users-filled":
        root = ET.parse(svg_path).getroot()
        elems = [
            el
            for el in root
            if el.tag.split("}")[-1] not in ("title", "desc", "defs")
            and not (el.attrib.get("fill") == "none" and el.attrib.get("stroke") == "none")
        ]
        head1 = parse_path_to_cmds(element_to_path_d(elems[0]), force_close=True)
        sh1 = parse_path_to_cmds(element_to_path_d(elems[1]), force_close=True)
        head2 = parse_path_to_cmds(element_to_path_d(elems[2]), force_close=True)
        sh2 = parse_path_to_cmds(element_to_path_d(elems[3]) + "L18 21Z", force_close=True)
        solid = head1 + sh1 + head2 + sh2
        return [(solid, "F", 1.0), (solid, "S", 1.0)]
    if name in ("volume-filled", "volume-low-filled", "volume-mute-filled"):
        # (the speaker solid, its waves or its cross still lines)
        root = ET.parse(svg_path).getroot()
        paths = [element_to_path_d(el) for el in root if el.attrib.get("d") and el.attrib.get("stroke") != "none"]
        speaker, waves = [], []
        for d in paths:
            if d.startswith("M6 15"):
                speaker.extend(parse_path_to_cmds(d, force_close=True))
            else:
                waves.extend(parse_path_to_cmds(d, force_close=False))
        if not speaker:
            raise ValueError(f"no speaker in {svg_path}")
        return [(speaker, "F", 1.0), (speaker + waves, "S", 1.0)]
    raise ValueError(f"no Tabler synthesized filled builder for {name}")


def read_central_module(module_path: Path):
    """Read one Central Icons React .mjs module into encoded vector layers."""
    src = module_path.read_text()
    at = src.rfind('maskId:"')
    if at < 0:
        raise ValueError(f"no icon body in {module_path}")
    layers = []
    for tag, body in CENTRAL_ELEMENT.findall(src[at:]):
        attrs = {k: (v if v else n) for k, v, n in CENTRAL_ATTR.findall(body)}
        if tag == "path":
            d = attrs["d"]
        elif tag == "circle":
            d = circle_path(float(attrs["cx"]), float(attrs["cy"]), float(attrs["r"]))
        elif tag in ("g", "title"):
            continue
        else:
            raise ValueError(f"unsupported Central element {tag}")
        fill = attrs.get("fill", "none") not in ("none", "")
        stroke = attrs.get("stroke", "none") not in ("none", "")
        sw = float(attrs.get("strokeWidth", "2"))
        if not fill and not stroke:
            continue
        if fill:
            kind = "E" if attrs.get("fillRule") == "evenodd" else "F"
            layers.append((parse_path_to_cmds(d, force_close=True), kind, 1.0))
        if stroke:
            rel = sw / 2.0
            kind = "S" if abs(rel - 1.0) < 0.01 else "T"
            layers.append((parse_path_to_cmds(d, force_close=False), kind, rel))
    if not layers:
        raise ValueError(f"empty Central icon: {module_path}")
    return layers


# ---- Pack emitter ---------------------------------------------------------------------------------------------------

def pack_library(encoded_blobs):
    """Concatenate glyph blobs into a single string + 3-char base-62 index + 4-char optical table."""
    offsets = [0]
    opt_chunks = []
    for blob in encoded_blobs:
        decoded = decode_blob_to_shapes(blob)
        if not decoded:
            raise ValueError("empty decoded icon")
        dx, dy = compute_optical_offset_24(decoded)
        opt_chunks.append(enc_opt(dx))
        opt_chunks.append(enc_opt(dy))
        offsets.append(offsets[-1] + len(blob))
    flat_blob = "".join(encoded_blobs)
    index_str = "".join(enc3(off) for off in offsets)
    optical_str = "".join(opt_chunks)
    return flat_blob, index_str, optical_str


def emit_data_file(
    out_path: Path,
    prefix: str,
    pack_id: str,
    stroke_ratio: float,
    header_comment: str,
    flat_blob: str,
    index_str: str,
    optical_str: str,
    is_default_slot: bool = False,
):
    if is_default_slot:
        name_fn = [
            "///| Active default icon pack identifier (`\"lucide\"` in public builds; `\"central\"` when built with",
            "///| `INVAR_DESKTOP_ICONS=central`).",
            "pub fn pack_name() -> String {",
            f"  {json.dumps(pack_id)}",
            "}",
            "",
            "///| Grid units of the default pack's stroke per unit of Invar's stroke at Medium weight.",
            "pub fn pack_stroke_ratio() -> Double {",
            f"  {stroke_ratio}",
            "}",
        ]
    else:
        name_fn = [
            f"fn {prefix}_pack_name() -> String {{",
            f"  {json.dumps(pack_id)}",
            "}",
            "",
            f"fn {prefix}_stroke_ratio() -> Double {{",
            f"  {stroke_ratio}",
            "}",
        ]
    lines = [
        header_comment,
        "",
        *name_fn,
        "",
        f"fn {prefix}_blob() -> String {{",
        f"  {json.dumps(flat_blob)}",
        "}",
        "",
        f"fn {prefix}_index() -> String {{",
        f"  {json.dumps(index_str)}",
        "}",
        "",
        f"fn {prefix}_optical() -> String {{",
        f"  {json.dumps(optical_str)}",
        "}",
        "",
    ]
    out_path.write_text("\n".join(lines))
    return out_path.stat().st_size


def emit_icon_id_body(names):
    """Emit a 2-level O(1) integer dispatch (`name[0]` -> `name.length()`) with <= 5 string checks worst case."""
    by_c0 = {}
    for idx, n in enumerate(names):
        by_c0.setdefault(ord(n[0]), {}).setdefault(len(n), []).append((n, idx))
    lines = ["  let n = name.length()", "  if n == 0 {", "    return -1", "  }", "  match name[0] {"]
    for c0 in sorted(by_c0):
        by_len = by_c0[c0]
        if len(by_len) == 1 and len(next(iter(by_len.values()))) == 1:
            (only_name, only_idx) = next(iter(by_len.values()))[0]
            lines.append(f"    {c0} => if name == {json.dumps(only_name)} {{ {only_idx} }} else {{ -1 }}")
            continue
        lines.append(f"    {c0} =>")
        lines.append("    match n {")
        for length in sorted(by_len):
            bucket = by_len[length]
            if len(bucket) == 1:
                only_name, only_idx = bucket[0]
                lines.append(f"      {length} => if name == {json.dumps(only_name)} {{ {only_idx} }} else {{ -1 }}")
            else:
                lines.append(f"      {length} =>")
                lines.append("      match name {")
                for bname, bidx in bucket:
                    lines.append(f"        {json.dumps(bname)} => {bidx}")
                lines.append("        _ => -1")
                lines.append("      }")
        lines.append("      _ => -1")
        lines.append("    }")
    lines.append("    _ => -1")
    lines.append("  }")
    return "\n".join(lines)


def emit_pack_core(out_path: Path, names):
    icon_id_body = emit_icon_id_body(names)
    name_items = "\n".join(f"    {json.dumps(n)}," for n in names)
    src = f'''// Generated by scripts/gen_desktop_icons.py from scripts/desktop_icon_map.txt. Do not edit by hand.
// Open-source libraries: Lucide ({LUCIDE_VERSION}, ISC), Tabler ({TABLER_VERSION}, MIT),
// Phosphor ({PHOSPHOR_VERSION}, MIT), Remix Icon ({REMIX_VERSION}, Apache-2.0). See THIRD_PARTY_NOTICES.md.
import "paint"
import "invar_icons"

///| Icon library rendered by `desktop_icon_pack` (`Lucide` default).
#derive(Eq)
pub enum IconStyle {{
  Lucide
  Tabler
  Phosphor
  Remix
  Invar
}}

///| Zero-allocation handle returned by `icon_pack(style, icon)`, carrying the semantic index and precomputed
///| mathematical optical offset `(optical_dx, optical_dy)` on the 24-unit grid.
#derive(Eq)
pub struct IconGlyph {{
  pub style : IconStyle
  pub id : Int
  pub optical_dx : Double
  pub optical_dy : Double
  priv icon : Option[invar_icons::Icon]
}}

///| All supported icon libraries in canonical display order.
pub fn icon_style_all() -> Array[IconStyle] {{
  [IconStyle::Lucide, IconStyle::Tabler, IconStyle::Phosphor, IconStyle::Remix, IconStyle::Invar]
}}

///| Stable lowercase slug for `style` (preset serialization & URLs).
pub fn icon_style_slug(style : IconStyle) -> String {{
  match style {{
    Lucide => "lucide"
    Tabler => "tabler"
    Phosphor => "phosphor"
    Remix => "remix"
    Invar => "invar"
  }}
}}

///| Human-readable display label for `style`.
pub fn icon_style_label(style : IconStyle) -> String {{
  match style {{
    Lucide => "Lucide"
    Tabler => "Tabler"
    Phosphor => "Phosphor"
    Remix => "Remix"
    Invar => "Invar"
  }}
}}

///| Parse a lowercase slug back into `IconStyle`.
pub fn icon_style_from_slug(slug : String) -> Option[IconStyle] {{
  match slug {{
    "lucide" => Some(IconStyle::Lucide)
    "tabler" => Some(IconStyle::Tabler)
    "phosphor" => Some(IconStyle::Phosphor)
    "remix" => Some(IconStyle::Remix)
    "invar" => Some(IconStyle::Invar)
    _ => None
  }}
}}

///| Active pack identifier for `style` (`"lucide"` in public builds; `"central"` when built with
///| `INVAR_DESKTOP_ICONS=central`).
pub fn pack_name_for(style : IconStyle) -> String {{
  match style {{
    Lucide => pack_name()
    Tabler => tabler_pack_name()
    Phosphor => phosphor_pack_name()
    Remix => remix_pack_name()
    Invar => "invar"
  }}
}}

///| Grid units of the library's stroke per unit of Invar's stroke at Medium weight.
pub fn pack_stroke_ratio_for(style : IconStyle) -> Double {{
  match style {{
    Lucide => pack_stroke_ratio()
    Tabler => tabler_stroke_ratio()
    Phosphor => phosphor_stroke_ratio()
    Remix => remix_stroke_ratio()
    Invar => 2.25 / 1.5
  }}
}}

///| Grid units of the named style's stroke per unit of Invar's stroke at Medium weight (falls back to Lucide).
pub fn pack_stroke_ratio_in(style : String) -> Double {{
  pack_stroke_ratio_for(icon_style_from_slug(style).unwrap_or(IconStyle::Lucide))
}}

///| Total number of semantic glyph names available across every `IconStyle`.
pub fn icon_count() -> Int {{
  {len(names)}
}}

///| All semantic glyph names shared across the four icon libraries.
pub fn pack_names() -> Array[String] {{
  [
{name_items}
  ]
}}

///| O(1), zero-allocation semantic name lookup (`0..<icon_count()`, or `-1` if unknown).
pub fn icon_id(name : String) -> Int {{
{icon_id_body}
}}

///| Whether `icon` exists in `style` (O(1), zero allocation).
pub fn has_icon(style : IconStyle, icon : invar_icons::Icon) -> Bool {{
  style_id(style, icon) >= 0
}}

fn dec_digit(c : Int) -> Int {{
  if c >= 97 {{
    c - 61
  }} else if c >= 65 {{
    c - 55
  }} else {{
    c - 48
  }}
}}

fn dec2(s : String, i : Int) -> Int {{
  dec_digit(s[i]) * 62 + dec_digit(s[i + 1])
}}

fn dec3(s : String, i : Int) -> Int {{
  (dec_digit(s[i]) * 62 + dec_digit(s[i + 1])) * 62 + dec_digit(s[i + 2])
}}

fn style_blob(style : IconStyle) -> String {{
  match style {{
    Lucide | Invar => lucide_blob()
    Tabler => tabler_blob()
    Phosphor => phosphor_blob()
    Remix => remix_blob()
  }}
}}

fn style_index(style : IconStyle) -> String {{
  match style {{
    Lucide | Invar => lucide_index()
    Tabler => tabler_index()
    Phosphor => phosphor_index()
    Remix => remix_index()
  }}
}}

fn style_optical(style : IconStyle) -> String {{
  match style {{
    Lucide | Invar => lucide_optical()
    Tabler => tabler_optical()
    Phosphor => phosphor_optical()
    Remix => remix_optical()
  }}
}}

fn optical_dx_for(style : IconStyle, icon : invar_icons::Icon, id : Int) -> Double {{
  if style == IconStyle::Invar {{ return invar_icons::invar_offset(icon).0 }}
  let table = style_optical(style)
  dec2(table, id * 4).to_double() / 900.0 - 2.0
}}

fn optical_dy_for(style : IconStyle, icon : invar_icons::Icon, id : Int) -> Double {{
  if style == IconStyle::Invar {{ return invar_icons::invar_offset(icon).1 }}
  let table = style_optical(style)
  dec2(table, id * 4 + 2).to_double() / 900.0 - 2.0
}}

///| O(1), zero-allocation lookup of `icon` in `style`, returning its glyph handle and precomputed 24-grid optical offset.
pub fn icon_pack(style : IconStyle, icon : invar_icons::Icon) -> Option[IconGlyph] {{
  let id = style_id(style, icon)
  if id < 0 {{
    return None
  }}
  let carried = if style == IconStyle::Invar {{ Some(icon) }} else {{ None }}
  Some(IconGlyph::{{ style: style, id: id, optical_dx: optical_dx_for(style, icon, id), optical_dy: optical_dy_for(style, icon, id), icon: carried }})
}}

///| Precomputed horizontal optical offset on the 24-unit grid (O(1), zero allocation; `0.0` if unknown).
pub fn optical_dx(style : IconStyle, icon : invar_icons::Icon) -> Double {{
  let id = style_id(style, icon)
  if id < 0 {{ 0.0 }} else {{ optical_dx_for(style, icon, id) }}
}}

///| Precomputed vertical optical offset on the 24-unit grid (O(1), zero allocation; `0.0` if unknown).
pub fn optical_dy(style : IconStyle, icon : invar_icons::Icon) -> Double {{
  let id = style_id(style, icon)
  if id < 0 {{ 0.0 }} else {{ optical_dy_for(style, icon, id) }}
}}

///| Precomputed optical centering offset `(dx, dy)` in points for a glyph rendered in a `size x size` box (O(1), zero allocation).
pub fn optical_offset(style : IconStyle, icon : invar_icons::Icon, size : Double) -> (Double, Double) {{
  let id = style_id(style, icon)
  if id < 0 {{
    return (0.0, 0.0)
  }}
  let k = size / 24.0
  (optical_dx_for(style, icon, id) * k, optical_dy_for(style, icon, id) * k)
}}

///| Precomputed optical centering offset `(dx, dy)` in points for a named style slug (`"lucide"`, `"tabler"`,
///| `"phosphor"`, `"remix"`, `"invar"`; unknown slugs fall back to Lucide). O(1), zero allocation.
pub fn optical_offset_in(style : String, icon : invar_icons::Icon, size : Double) -> (Double, Double) {{
  optical_offset(icon_style_from_slug(style).unwrap_or(IconStyle::Lucide), icon, size)
}}

fn dist_to_seg(px : Double, py : Double, ax : Double, ay : Double, bx : Double, by : Double) -> Double {{
  let dx = bx - ax
  let dy = by - ay
  let n = dx * dx + dy * dy
  if n == 0.0 {{
    let ex = px - ax
    let ey = py - ay
    return (ex * ex + ey * ey).sqrt()
  }}
  let mut t = ((px - ax) * dx + (py - ay) * dy) / n
  if t < 0.0 {{
    t = 0.0
  }} else if t > 1.0 {{
    t = 1.0
  }}
  let ex = px - (ax + t * dx)
  let ey = py - (ay + t * dy)
  (ex * ex + ey * ey).sqrt()
}}

fn push_pt(pts : Array[Double], x : Double, y : Double) -> Unit {{
  let n = pts.length()
  if n >= 2 && pts[n - 2] == x && pts[n - 1] == y {{
    return
  }}
  pts.push(x)
  pts.push(y)
}}

fn flatten_cubic(
  ax : Double,
  ay : Double,
  bx : Double,
  by : Double,
  cx : Double,
  cy : Double,
  dx : Double,
  dy : Double,
  scale : Double,
  pts : Array[Double],
  depth : Int,
) -> Unit {{
  let d1 = dist_to_seg(bx, by, ax, ay, dx, dy)
  let d2 = dist_to_seg(cx, cy, ax, ay, dx, dy)
  let err = if d1 > d2 {{ d1 }} else {{ d2 }}
  if depth >= 10 || err <= 0.025 {{
    push_pt(pts, dx * scale, dy * scale)
    return
  }}
  let abx = (ax + bx) * 0.5
  let aby = (ay + by) * 0.5
  let bcx = (bx + cx) * 0.5
  let bcy = (by + cy) * 0.5
  let cdx = (cx + dx) * 0.5
  let cdy = (cy + dy) * 0.5
  let abcx = (abx + bcx) * 0.5
  let abcy = (aby + bcy) * 0.5
  let bcdx = (bcx + cdx) * 0.5
  let bcdy = (bcy + cdy) * 0.5
  let mx = (abcx + bcdx) * 0.5
  let my = (abcy + bcdy) * 0.5
  flatten_cubic(ax, ay, abx, aby, abcx, abcy, mx, my, scale, pts, depth + 1)
  flatten_cubic(mx, my, bcdx, bcdy, cdx, cdy, dx, dy, scale, pts, depth + 1)
}}

fn flush_subpath(outlines : Array[(Array[Double], Bool)], pts : Array[Double], kind : Int, closed : Bool) -> Unit {{
  let is_fill = kind == 70 || kind == 69
  let cl = if is_fill {{ true }} else {{ closed }}
  let mut n = pts.length()
  if cl && n >= 4 && pts[n - 2] == pts[0] && pts[n - 1] == pts[1] {{
    let trimmed : Array[Double] = []
    for k in 0..<(n - 2) {{
      trimmed.push(pts[k])
    }}
    n = trimmed.length()
    if n >= 6 {{
      outlines.push((trimmed, true))
    }}
    return
  }}
  let min_len = if cl {{ 6 }} else {{ 4 }}
  if n >= min_len {{
    outlines.push((pts, cl))
  }}
}}

fn flush_layer(
  shapes : Array[paint::Shape],
  outlines : Array[(Array[Double], Bool)],
  kind : Int,
  rel : Double,
  ink : Int64,
  width : Double,
) -> Unit {{
  if outlines.length() == 0 {{
    return
  }}
  if kind == 83 || kind == 84 {{
    shapes.push(paint::shape_of(outlines, stroke=ink, width=width * rel))
  }} else if kind == 69 {{
    shapes.push(paint::shape_of(outlines, fill=ink, even_odd=true))
  }} else if kind == 70 {{
    shapes.push(paint::shape_of(outlines, fill=ink))
  }}
}}

fn decode_range(blob : String, start : Int, end : Int, scale : Double, ink : Int64, width : Double) -> Array[paint::Shape] {{
  let shapes : Array[paint::Shape] = []
  let mut i = start
  let mut kind = 0
  let mut rel = 1.0
  let mut outlines : Array[(Array[Double], Bool)] = []
  let mut pts : Array[Double] = []
  let mut cx = 0.0
  let mut cy = 0.0
  let mut sx = 0.0
  let mut sy = 0.0
  let mut lcx = 0.0
  let mut lcy = 0.0
  let mut has_ctrl = false

  while i < end {{
    let op = blob[i]
    i = i + 1
    if op == 83 || op == 84 || op == 70 || op == 69 {{
      flush_subpath(outlines, pts, kind, false)
      pts = []
      flush_layer(shapes, outlines, kind, rel, ink, width)
      outlines = []
      kind = op
      if op == 84 {{
        rel = dec2(blob, i).to_double() / 100.0
        i = i + 2
      }} else {{
        rel = 1.0
      }}
      cx = 0.0
      cy = 0.0
      sx = 0.0
      sy = 0.0
      has_ctrl = false
    }} else if op == 77 {{
      flush_subpath(outlines, pts, kind, false)
      let x = dec2(blob, i).to_double() / 100.0 - 4.0
      let y = dec2(blob, i + 2).to_double() / 100.0 - 4.0
      i = i + 4
      pts = [x * scale, y * scale]
      cx = x
      cy = y
      sx = x
      sy = y
      has_ctrl = false
    }} else if op == 76 {{
      let x = dec2(blob, i).to_double() / 100.0 - 4.0
      let y = dec2(blob, i + 2).to_double() / 100.0 - 4.0
      i = i + 4
      push_pt(pts, x * scale, y * scale)
      cx = x
      cy = y
      has_ctrl = false
    }} else if op == 72 {{
      let x = dec2(blob, i).to_double() / 100.0 - 4.0
      i = i + 2
      push_pt(pts, x * scale, cy * scale)
      cx = x
      has_ctrl = false
    }} else if op == 86 {{
      let y = dec2(blob, i).to_double() / 100.0 - 4.0
      i = i + 2
      push_pt(pts, cx * scale, y * scale)
      cy = y
      has_ctrl = false
    }} else if op == 67 {{
      let x1 = dec2(blob, i).to_double() / 100.0 - 4.0
      let y1 = dec2(blob, i + 2).to_double() / 100.0 - 4.0
      let x2 = dec2(blob, i + 4).to_double() / 100.0 - 4.0
      let y2 = dec2(blob, i + 6).to_double() / 100.0 - 4.0
      let x = dec2(blob, i + 8).to_double() / 100.0 - 4.0
      let y = dec2(blob, i + 10).to_double() / 100.0 - 4.0
      i = i + 12
      flatten_cubic(cx, cy, x1, y1, x2, y2, x, y, scale, pts, 0)
      cx = x
      cy = y
      lcx = x2
      lcy = y2
      has_ctrl = true
    }} else if op == 82 {{
      let x1 = if has_ctrl {{ 2.0 * cx - lcx }} else {{ cx }}
      let y1 = if has_ctrl {{ 2.0 * cy - lcy }} else {{ cy }}
      let x2 = dec2(blob, i).to_double() / 100.0 - 4.0
      let y2 = dec2(blob, i + 2).to_double() / 100.0 - 4.0
      let x = dec2(blob, i + 4).to_double() / 100.0 - 4.0
      let y = dec2(blob, i + 6).to_double() / 100.0 - 4.0
      i = i + 8
      flatten_cubic(cx, cy, x1, y1, x2, y2, x, y, scale, pts, 0)
      cx = x
      cy = y
      lcx = x2
      lcy = y2
      has_ctrl = true
    }} else if op == 81 {{
      let qx = dec2(blob, i).to_double() / 100.0 - 4.0
      let qy = dec2(blob, i + 2).to_double() / 100.0 - 4.0
      let x = dec2(blob, i + 4).to_double() / 100.0 - 4.0
      let y = dec2(blob, i + 6).to_double() / 100.0 - 4.0
      i = i + 8
      let x1 = cx + (2.0 / 3.0) * (qx - cx)
      let y1 = cy + (2.0 / 3.0) * (qy - cy)
      let x2 = x + (2.0 / 3.0) * (qx - x)
      let y2 = y + (2.0 / 3.0) * (qy - y)
      flatten_cubic(cx, cy, x1, y1, x2, y2, x, y, scale, pts, 0)
      cx = x
      cy = y
      has_ctrl = false
    }} else if op == 90 {{
      flush_subpath(outlines, pts, kind, true)
      pts = []
      cx = sx
      cy = sy
      has_ctrl = false
    }}
  }}
  flush_subpath(outlines, pts, kind, false)
  flush_layer(shapes, outlines, kind, rel, ink, width)
  shapes
}}

///| Decode a glyph handle returned by `icon_pack` into `paint::Shape` values at `scale` points per grid unit.
pub fn icon_glyph_shapes(glyph : IconGlyph, scale : Double, ink : Int64, width : Double) -> Array[paint::Shape] {{
  if glyph.style == IconStyle::Invar {{ return invar_shapes(glyph, scale, ink, width, false) }}
  if glyph.id < 0 || glyph.id >= {len(names)} {{
    return []
  }}
  let idx = style_index(glyph.style)
  let start = dec3(idx, glyph.id * 3)
  let end = dec3(idx, (glyph.id + 1) * 3)
  decode_range(style_blob(glyph.style), start, end, scale, ink, width)
}}

///| Decode `icon` in `style` at `scale` points per grid unit, inked `ink`, stroked `width` wide; `None` if unknown.
pub fn pack_shapes_style(style : IconStyle, icon : invar_icons::Icon, scale : Double, ink : Int64, width : Double) -> Option[Array[paint::Shape]] {{
  let id = style_id(style, icon)
  if id < 0 {{
    return None
  }}
  if style == IconStyle::Invar {{ return Some(invar_icons::invar_draw(icon, scale, ink, width, invar_icons::InvarLook::usual())) }}
  let idx = style_index(style)
  let start = dec3(idx, id * 3)
  let end = dec3(idx, (id + 1) * 3)
  Some(decode_range(style_blob(style), start, end, scale, ink, width))
}}

///| Decode `icon` in the default Lucide slot at `scale` points per grid unit, inked `ink`, stroked `width` wide; `None` if unknown.
pub fn pack_shapes(icon : invar_icons::Icon, scale : Double, ink : Int64, width : Double) -> Option[Array[paint::Shape]] {{
  pack_shapes_style(IconStyle::Lucide, icon, scale, ink, width)
}}

fn pt_in_poly(x : Double, y : Double, pts : Array[Double]) -> Bool {{
  let n = pts.length() / 2
  let mut inside = false
  let mut j = n - 1
  for i in 0..<n {{
    let xi = pts[i * 2]
    let yi = pts[i * 2 + 1]
    let xj = pts[j * 2]
    let yj = pts[j * 2 + 1]
    if (yi > y) != (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi {{
      inside = !inside
    }}
    j = i
  }}
  inside
}}

fn hull_cross(ox : Double, oy : Double, ax : Double, ay : Double, bx : Double, by : Double) -> Double {{
  (ax - ox) * (by - oy) - (ay - oy) * (bx - ox)
}}

fn convex_hull_centroid(xs : Array[Double], ys : Array[Double]) -> Option[(Double, Double)] {{
  let n = xs.length()
  if n < 3 {{
    return None
  }}
  // Shellsort indices lexicographically by (x, y)
  let ord : Array[Int] = []
  for i in 0..<n {{
    ord.push(i)
  }}
  let mut gap = n / 2
  while gap > 0 {{
    let mut i = gap
    while i < n {{
      let tmp = ord[i]
      let tx = xs[tmp]
      let ty = ys[tmp]
      let mut j = i
      while j >= gap {{
        let prev = ord[j - gap]
        let px = xs[prev]
        let py = ys[prev]
        if px > tx || (px == tx && py > ty) {{
          ord[j] = prev
          j = j - gap
        }} else {{
          break
        }}
      }}
      ord[j] = tmp
      i = i + 1
    }}
    gap = gap / 2
  }}
  // Deduplicate exact points
  let ux : Array[Double] = []
  let uy : Array[Double] = []
  for i in 0..<n {{
    let k = ord[i]
    let x = xs[k]
    let y = ys[k]
    let m = ux.length()
    if m == 0 || (x - ux[m - 1]).abs() > 1.0e-9 || (y - uy[m - 1]).abs() > 1.0e-9 {{
      ux.push(x)
      uy.push(y)
    }}
  }}
  let nu = ux.length()
  if nu < 3 {{
    return None
  }}
  let lo : Array[Int] = []
  for i in 0..<nu {{
    while lo.length() >= 2 {{
      let m = lo.length()
      let o = lo[m - 2]
      let a = lo[m - 1]
      if hull_cross(ux[o], uy[o], ux[a], uy[a], ux[i], uy[i]) <= 0.0 {{
        let _ = lo.pop()
      }} else {{
        break
      }}
    }}
    lo.push(i)
  }}
  let hi : Array[Int] = []
  let mut ri = nu - 1
  while ri >= 0 {{
    while hi.length() >= 2 {{
      let m = hi.length()
      let o = hi[m - 2]
      let a = hi[m - 1]
      if hull_cross(ux[o], uy[o], ux[a], uy[a], ux[ri], uy[ri]) <= 0.0 {{
        let _ = hi.pop()
      }} else {{
        break
      }}
    }}
    hi.push(ri)
    ri = ri - 1
  }}
  let hull : Array[Int] = []
  for i in 0..<(lo.length() - 1) {{
    hull.push(lo[i])
  }}
  for i in 0..<(hi.length() - 1) {{
    hull.push(hi[i])
  }}
  let nh = hull.length()
  if nh < 3 {{
    return None
  }}
  let mut sa = 0.0
  let mut smx = 0.0
  let mut smy = 0.0
  for i in 0..<nh {{
    let j = (i + 1) % nh
    let a = hull[i]
    let b = hull[j]
    let x0 = ux[a]
    let y0 = uy[a]
    let x1 = ux[b]
    let y1 = uy[b]
    let cr = x0 * y1 - x1 * y0
    sa = sa + cr * 0.5
    smx = smx + (x0 + x1) * cr / 6.0
    smy = smy + (y0 + y1) * cr / 6.0
  }}
  if sa.abs() <= 1.0e-6 {{
    return None
  }}
  Some((smx / sa, smy / sa))
}}

///| Compute the perceptual optical centering offset `(dx, dy)` in points for decoded `shapes` drawn in a `size x size`
///| box: 80% convex-hull area centroid (visual silhouette envelope) blended with 20% ink-mass centroid (nesting-parity
///| fill area / width-weighted stroke arc length), clamped to `1.25 / 24` of `size` and the icon's own box margins.
pub fn compute_shapes_optical_offset(shapes : Array[paint::Shape], size : Double) -> (Double, Double) {{
  let mut total_m = 0.0
  let mut mx = 0.0
  let mut my = 0.0
  let mut min_x = 1.0e9
  let mut max_x = -1.0e9
  let mut min_y = 1.0e9
  let mut max_y = -1.0e9
  let hull_xs : Array[Double] = []
  let hull_ys : Array[Double] = []
  let base_stroke = 2.0 * (size / 24.0)

  for sh in shapes {{
    if sh.fill != 0L {{
      let polys : Array[Array[Double]] = []
      let areas : Array[Double] = []
      let smxs : Array[Double] = []
      let smys : Array[Double] = []
      for o in sh.outlines {{
        let (pts, _) = o
        let n = pts.length() / 2
        if n < 3 {{
          continue
        }}
        let mut sa = 0.0
        let mut smx = 0.0
        let mut smy = 0.0
        for i in 0..<n {{
          let j = (i + 1) % n
          let x0 = pts[i * 2]
          let y0 = pts[i * 2 + 1]
          let x1 = pts[j * 2]
          let y1 = pts[j * 2 + 1]
          let cr = x0 * y1 - x1 * y0
          sa = sa + cr * 0.5
          smx = smx + (x0 + x1) * cr / 6.0
          smy = smy + (y0 + y1) * cr / 6.0
          hull_xs.push(x0)
          hull_ys.push(y0)
          if x0 < min_x {{ min_x = x0 }}
          if x0 > max_x {{ max_x = x0 }}
          if y0 < min_y {{ min_y = y0 }}
          if y0 > max_y {{ max_y = y0 }}
        }}
        polys.push(pts)
        areas.push(sa)
        smxs.push(smx)
        smys.push(smy)
      }}
      let np = polys.length()
      for i in 0..<np {{
        let sa = areas[i]
        if sa.abs() < 1.0e-9 {{
          continue
        }}
        let px = polys[i][0]
        let py = polys[i][1]
        let mut depth = 0
        for j in 0..<np {{
          if j != i && areas[j].abs() > sa.abs() && pt_in_poly(px, py, polys[j]) {{
            depth = depth + 1
          }}
        }}
        let sign = if depth % 2 == 0 {{ 1.0 }} else {{ -1.0 }}
        let a = sa.abs() * sign
        let cx_i = smxs[i] / sa
        let cy_i = smys[i] / sa
        total_m = total_m + a
        mx = mx + a * cx_i
        my = my + a * cy_i
      }}
    }}
    if sh.stroke != 0L {{
      let w = if sh.width > 0.0 {{ sh.width }} else {{ base_stroke }}
      let hw = w * 0.5
      for o in sh.outlines {{
        let (pts, closed) = o
        let n = pts.length() / 2
        if n < 2 {{
          continue
        }}
        for i in 0..<n {{
          let x = pts[i * 2]
          let y = pts[i * 2 + 1]
          hull_xs.push(x)
          hull_ys.push(y)
          if x - hw < min_x {{ min_x = x - hw }}
          if x + hw > max_x {{ max_x = x + hw }}
          if y - hw < min_y {{ min_y = y - hw }}
          if y + hw > max_y {{ max_y = y + hw }}
        }}
        let segs = if closed {{ n }} else {{ n - 1 }}
        for i in 0..<segs {{
          let j = (i + 1) % n
          let x0 = pts[i * 2]
          let y0 = pts[i * 2 + 1]
          let x1 = pts[j * 2]
          let y1 = pts[j * 2 + 1]
          let dx = x1 - x0
          let dy = y1 - y0
          let seg = (dx * dx + dy * dy).sqrt()
          let m = w * seg
          total_m = total_m + m
          mx = mx + m * (x0 + x1) * 0.5
          my = my + m * (y0 + y1) * 0.5
        }}
      }}
    }}
  }}
  if total_m <= 1.0e-9 || min_x > max_x {{
    return (0.0, 0.0)
  }}
  let half = size * 0.5
  let cx = mx / total_m
  let cy = my / total_m
  let (hx, hy) = match convex_hull_centroid(hull_xs, hull_ys) {{
    Some(p) => p
    None => (cx, cy)
  }}
  let vx = 0.80 * hx + 0.20 * cx
  let vy = 0.80 * hy + 0.20 * cy
  let raw_dx = half - vx
  let raw_dy = half - vy
  let cap = size * (1.25 / 24.0)
  let left_room = if min_x > 0.0 {{ min_x }} else {{ 0.0 }}
  let right_room = if size - max_x > 0.0 {{ size - max_x }} else {{ 0.0 }}
  let top_room = if min_y > 0.0 {{ min_y }} else {{ 0.0 }}
  let bottom_room = if size - max_y > 0.0 {{ size - max_y }} else {{ 0.0 }}
  let lo_x = -(if cap < left_room {{ cap }} else {{ left_room }})
  let hi_x = if cap < right_room {{ cap }} else {{ right_room }}
  let lo_y = -(if cap < top_room {{ cap }} else {{ top_room }})
  let hi_y = if cap < bottom_room {{ cap }} else {{ bottom_room }}
  let dx = if raw_dx < lo_x {{ lo_x }} else if raw_dx > hi_x {{ hi_x }} else {{ raw_dx }}
  let dy = if raw_dy < lo_y {{ lo_y }} else if raw_dy > hi_y {{ hi_y }} else {{ raw_dy }}
  (dx, dy)
}}
'''
    out_path.write_text(src)
    return out_path.stat().st_size


# ---- CLI ------------------------------------------------------------------------------------------------------------

def generate_lucide_blobs(rows, lucide_dir: Path):
    blobs = []
    for name, lucide_stem, _, _, _, _ in rows:
        if name.endswith("-filled"):
            svg = lucide_dir / f"{lucide_stem}.svg"
            if not svg.is_file():
                raise SystemExit(f"missing Lucide SVG for {name}: {svg}")
            layers = build_lucide_filled(name, svg)
        else:
            layers = read_or_build(name, lucide_stem, lambda stem: lucide_dir / f"{stem}.svg")
        blobs.append(encode_layers(layers))
    return blobs


def generate_tabler_blobs(rows, tabler_dir: Path):
    blobs = []
    for name, _, tabler_stem, _, _, _ in rows:
        is_filled = name.endswith("-filled")
        if is_filled and tabler_stem.startswith("~"):
            svg = tabler_dir / "outline" / f"{tabler_stem[1:]}.svg"
            if not svg.is_file():
                raise SystemExit(f"missing Tabler outline SVG for {name}: {svg}")
            layers = build_tabler_synthesized_filled(name, svg)
        else:
            sub = "filled" if is_filled else "outline"
            layers = read_or_build(name, tabler_stem, lambda stem: tabler_dir / sub / f"{stem}.svg")
        blobs.append(encode_layers(layers))
    return blobs


def generate_phosphor_blobs(rows, phosphor_dir: Path):
    blobs = []
    scale = 24.0 / 256.0
    for name, _, _, phosphor_stem, _, _ in rows:
        sub = "fill" if name.endswith("-filled") else "regular"
        layers = read_or_build(name, phosphor_stem, lambda stem: phosphor_dir / sub / f"{stem}.svg", scale)
        blobs.append(encode_layers(layers))
    return blobs


def generate_remix_blobs(rows, remix_dir: Path):
    remix_index = {p.stem: p for p in remix_dir.rglob("*.svg")}
    blobs = []
    for name, _, _, _, remix_stem, _ in rows:
        layers = read_or_build(name, remix_stem, remix_index.get)
        blobs.append(encode_layers(layers))
    return blobs


def generate_central_blobs(rows, outlined_dir: Path, filled_dir: Path, lucide_dir: Path):
    blobs = []
    hits = 0
    for name, lucide_stem, _, _, _, central_comp in rows:
        is_filled = name.endswith("-filled")
        used_central = False
        if central_comp:
            pkg_dir = filled_dir if is_filled else outlined_dir
            mod = pkg_dir / "dist" / central_comp / "index.mjs"
            if not mod.is_file():
                mod = pkg_dir / central_comp / "index.mjs"
            if mod.is_file():
                layers = read_central_module(mod)
                blobs.append(encode_layers(layers))
                hits += 1
                used_central = True
        if not used_central:
            if is_filled:
                layers = build_lucide_filled(name, lucide_dir / f"{lucide_stem}.svg")
            else:
                layers = read_or_build(name, lucide_stem, lambda stem: lucide_dir / f"{stem}.svg")
            blobs.append(encode_layers(layers))
    return blobs, hits


def recompute_optical_in_place(out_dir: Path, names):
    """Recompute `{style}_optical()` tables and `pack.pion` directly from committed `data_*.pion` blobs."""
    core_sz = emit_pack_core(out_dir / "pack.pion", names)
    for prefix, is_default in [("lucide", True), ("tabler", False), ("phosphor", False), ("remix", False)]:
        path = out_dir / f"data_{prefix}.pion"
        txt = path.read_text()

        def extract(fn):
            m = re.search(rf"fn {fn}\(\) -> String \{{(.*?)\n\}}", txt, re.S)
            if not m:
                raise SystemExit(f"{path}: missing fn {fn}()")
            return "".join(re.findall(r'"([^"]*)"', m.group(1)))

        flat = extract(f"{prefix}_blob")
        idx = extract(f"{prefix}_index")
        blobs = []
        for i in range(len(names)):
            s0 = (dec_digit(idx[i * 3]) * BASE + dec_digit(idx[i * 3 + 1])) * BASE + dec_digit(idx[i * 3 + 2])
            s1 = (dec_digit(idx[(i + 1) * 3]) * BASE + dec_digit(idx[(i + 1) * 3 + 1])) * BASE + dec_digit(idx[(i + 1) * 3 + 2])
            blobs.append(flat[s0:s1])
        flat2, idx2, opt2 = pack_library(blobs)
        assert flat2 == flat and idx2 == idx, f"{prefix}: blob/index mismatch during recompute"
        m_header = re.match(r"((?://[^\n]*\n)+)", txt)
        header = m_header.group(1).rstrip("\n") if m_header else ""
        pack_id = prefix
        ratio = 1.0
        sz = emit_data_file(path, prefix, pack_id, ratio, header, flat2, idx2, opt2, is_default_slot=is_default)
        print(f"  recomputed {path.name}: opt={len(opt2):,} B, file={sz:,} B")
    print(f"gen_desktop_icons --recompute-optical: pack.pion={core_sz:,} B ({len(names)*4} glyphs)")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--out", required=True, type=Path, help="Output src directory (packages/desktop_icon_pack/src)")
    p.add_argument("--map", required=True, type=Path, help="Semantic icon map file (scripts/desktop_icon_map.txt)")
    p.add_argument("--lucide", type=Path, help="lucide-static/package/icons directory")
    p.add_argument("--tabler", type=Path, help="@tabler/icons/package/icons directory")
    p.add_argument("--phosphor", type=Path, help="@phosphor-icons/core/package/assets directory")
    p.add_argument("--remix", type=Path, help="remixicon/package/icons directory")
    p.add_argument("--central-outlined", type=Path, help="Central Icons outlined package directory (build-time only)")
    p.add_argument("--central-filled", type=Path, help="Central Icons filled package directory (build-time only)")
    p.add_argument("--recompute-optical", action="store_true", help="Recompute pack.pion and all 4 optical tables from existing blobs")
    args = p.parse_args()

    rows = read_map(args.map)
    names = [r[0] for r in rows]
    args.out.mkdir(parents=True, exist_ok=True)

    if args.recompute_optical:
        recompute_optical_in_place(args.out, names)
        return

    if not args.lucide:
        raise SystemExit("requires --lucide (or --recompute-optical)")

    if args.central_outlined and args.central_filled:
        blobs, hits = generate_central_blobs(rows, args.central_outlined, args.central_filled, args.lucide)
        flat, idx, opt = pack_library(blobs)
        sz = emit_data_file(
            args.out / "data_lucide.pion",
            "lucide",
            "central",
            1.0,
            "// Generated by scripts/gen_desktop_icons.py (INVAR_DESKTOP_ICONS=central). Do not edit and never commit.",
            flat,
            idx,
            opt,
            is_default_slot=True,
        )
        print(f"gen_desktop_icons (central): wrote data_lucide.pion ({len(rows)} icons, {hits} Central + {len(rows)-hits} Lucide fallback, {sz:,} B)")
        return

    if not (args.tabler and args.phosphor and args.remix):
        raise SystemExit("open-source build requires --lucide, --tabler, --phosphor, and --remix")

    core_sz = emit_pack_core(args.out / "pack.pion", names)
    total_data = 0
    specs = [
        (
            "lucide",
            "lucide",
            1.0,
            f"// Generated by scripts/gen_desktop_icons.py from lucide-static@{LUCIDE_VERSION} (https://lucide.dev/, ISC License).\n// Do not edit by hand.",
            generate_lucide_blobs(rows, args.lucide),
            True,
        ),
        (
            "tabler",
            "tabler",
            1.0,
            f"// Generated by scripts/gen_desktop_icons.py from @tabler/icons@{TABLER_VERSION} (https://tabler.io/icons, MIT License).\n// Do not edit by hand.",
            generate_tabler_blobs(rows, args.tabler),
            False,
        ),
        (
            "phosphor",
            "phosphor",
            1.0,
            f"// Generated by scripts/gen_desktop_icons.py from @phosphor-icons/core@{PHOSPHOR_VERSION} (https://phosphoricons.com/, MIT License).\n// Do not edit by hand.",
            generate_phosphor_blobs(rows, args.phosphor),
            False,
        ),
        (
            "remix",
            "remix",
            1.0,
            f"// Generated by scripts/gen_desktop_icons.py from remixicon@{REMIX_VERSION} (https://remixicon.com/, Apache-2.0 License).\n// Do not edit by hand.",
            generate_remix_blobs(rows, args.remix),
            False,
        ),
    ]
    for prefix, pack_id, ratio, header, blobs, is_default in specs:
        flat, idx, opt = pack_library(blobs)
        sz = emit_data_file(args.out / f"data_{prefix}.pion", prefix, pack_id, ratio, header, flat, idx, opt, is_default_slot=is_default)
        total_data += sz
        print(f"  data_{prefix}.pion: blob={len(flat):,} B, idx={len(idx):,} B, opt={len(opt):,} B, file={sz:,} B ({sz/1024:.1f} KB)")
    print(f"gen_desktop_icons: {len(rows)} semantic icons x 4 libraries = {len(rows)*4} glyphs | pack.pion={core_sz:,} B | 4 data files={total_data:,} B ({total_data/1024:.1f} KB)")


if __name__ == "__main__":
    main()
