"""Where a drawing stands on its square.

The eye reads two centres at once: the middle of the box an object fills, and
the middle of its silhouette. A mug's handle pulls the first, a tent's broad
foot the second. A drawing stands where the mean of the two lies on the centre
of the square, as far as the margin of one unit lets it move.
"""
import math

from icon_quality import outline

STEP = .5  # a whole pixel at 2x, so an edge that was sharp stays sharp
MARGIN = 1.
SLACK = .3  # nearer than this the eye sees no difference
SWAY = .5


def silhouette(drawing):
    """Box and centre of the tightest band around the ink, or None for a kind that is measured on the render."""
    if any(op not in "BVPCKLGSUQAE" for op,*_ in drawing["parts"]):
        return None
    pts = sorted({p for op,part,_,run in drawing["parts"] if part not in drawing.get("hidden",()) for p in outline(op,run)})
    band = []
    for sweep in (pts,pts[::-1]):
        side = []
        for p in sweep:
            while len(side) > 1 and (side[-1][0]-side[-2][0])*(p[1]-side[-2][1])-(side[-1][1]-side[-2][1])*(p[0]-side[-2][0]) <= 0:
                side.pop()
            side.append(p)
        band += side[:-1]
    area = x = y = 0
    for (a,b),(c,d) in zip(band,band[1:]+band[:1]):
        w = a*d-c*b
        area,x,y = area+w,x+(a+c)*w,y+(b+d)*w
    xs,ys = zip(*band)
    return (min(xs),min(ys),max(xs),max(ys)),((x/area/3,y/area/3) if abs(area) > 1e-6 else ((min(xs)+max(xs))/2,(min(ys)+max(ys))/2))


def offset(drawing):
    """How far the eye finds the drawing from the centre, and the step that brings it nearest.

    A step never takes the box itself more than SWAY off the centre, so a tent
    rises a little and still stands on its ground."""
    seen = silhouette(drawing)
    if not seen:
        return None
    (x0,y0,x1,y1),centre = seen
    away,move = [],[]
    for lo,hi,mid in ((x0,x1,centre[0]),(y0,y1,centre[1])):
        box = (lo+hi)/2-8
        seat = (box+mid-8)/2
        best = 0.
        for k in range(1,9):
            step = -math.copysign(k*STEP,seat)
            out = lo+step < MARGIN-.02 if step < 0 else hi+step > 16-MARGIN+.02  # the edge it moves towards
            if (abs(seat) <= SLACK or out
                    or abs(box+step) > max(SWAY,abs(box))+.02 or abs(seat+step) > abs(seat+best)-.01):
                break
            best = step
        away.append(seat)
        move.append(best)
    return tuple(away),tuple(move)


def moved(rows, dx, dy):
    """The same runs a step away. A circle keeps its radius, a ring its radius and its angles."""
    return [(op,part,side,[(x+dx,y+dy) if op not in "CKDHE" or not i else (x,y) for i,(x,y) in enumerate(pts)]) for op,part,side,pts in rows]


def placed(drawing):
    """The drawing on its seat."""
    found = offset(drawing)
    if not found or not any(found[1]):
        return drawing
    dx,dy = found[1]
    return dict(drawing,parts=moved(drawing["parts"],dx,dy),solid=moved(drawing["solid"],dx,dy),
                pivots=[(x+dx,y+dy) for x,y in drawing["pivots"]])
