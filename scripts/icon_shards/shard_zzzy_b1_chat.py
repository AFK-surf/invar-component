"""Batch 1: chat-* marked family (32 icons, matching chat-code/lock/clock/up/down)."""
from functools import partial

from icon_bodies import CHAT, arrow, ban, crest, lightning, loupe, note, play_mark, small_cog, small_refresh
from icon_cut import apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell
from icon_geom import arrowhead, circle_arc, fillet_chain, polar
from icon_parts import bead, bend, yielding
from icon_shards.shard_o_dates_talk import zed
from icon_shards.shard_zzzy_b1_home_doc import _dollar_mark, _medical_cross, _pushpin_mark


def _thumbs(cx, cy, down=False, part=1):
    """Compact thumb-up (or flipped thumb-down) mark for `chat-like` / `chat-dislike`."""
    s = -1 if down else 1
    cuff = pen((cx - 2.75, cy - .25 if not down else cy - 1.75),
               (cx - 2.75, cy + 1.75 if not down else cy + .25), part=part)
    hand = poly([
        (cx - 1.0, cy - .5 * s),
        (cx + .5, cy - 2.5 * s),
        (cx + 1.5, cy - 2.25 * s),
        (cx + 1.25, cy - .75 * s),
        (cx + 2.75, cy - .75 * s),
        (cx + 2.25, cy + 2.0 * s),
        (cx - 1.0, cy + 2.0 * s),
    ], [.25, .75, .5, .25, .75, .75, .5])
    return [cuff, *plates(part, ease(hand, .25))]


def draw(add):
    x, y = CHAT.middle  # (8, 6.875)
    hold = partial(CHAT.holds, add, seated=False)
    yld = partial(CHAT.yields, add, seated=False)

    # Directional / navigation inside bubble (matching chat-up / chat-down)
    hold('chat-back', *arrow(x, y, 180, 2.25, 2.25))
    hold('chat-forward', *arrow(x, y, 0, 2.25, 2.25))

    # Home / chart / trend / dollar / play
    h_roof = bend([(x - 2.75, y + .25), (x, y - 2.25), (x + 2.75, y + .25)], [0, .5, 0], 1)
    h_base = bend([(x - 2.0, y + .25), (x - 2.0, y + 2.25), (x + 2.0, y + 2.25), (x + 2.0, y + .25)], [0, .5, .5, 0], 1)
    hold('chat-home', h_roof, h_base)

    hold('chat-chart',
         pen((x - 2.5, y + 2.25), (x - 2.5, y + .25), part=1),
         pen((x, y + 2.25), (x, y - 2.25), part=1),
         pen((x + 2.5, y + 2.25), (x + 2.5, y - .75), part=1))

    t_tip = (x + 2.75, y - 2.0)
    t_line = ('U', 1, 0, fillet_chain([(x - 2.75, y + 1.75), (x - 1.0, y), (x - .25, y + .75), polar(*t_tip, -1.5, -45)], [0, .5, .5, 0]))
    hold('chat-trend', t_line, ('S', 1, 0, arrowhead(t_tip, -45, 2.75)))

    hold('chat-dollar', *_dollar_mark(x, y, r=1.0, stub=0.5))
    hold('chat-play', *plates(1, play_mark(x - 1.5, y, 3.75, 4.25)))

    # Refresh (shared small_refresh(x, y) with full AIR) / music / zap / mic / video
    yld('chat-refresh', *small_refresh(11.0, 11.0), turn=(11.0, 11.0), room=[disc(11.0, 11.0, 4.0)])
    hold('chat-music', *note(x + .25, y + 1.25, 4.0, 1.75))
    hold('chat-zap', *lightning(x, y, .7))


    vid_body = box(x - 3.0, y - 1.75, x + .75, y + 1.75, .75)
    vid_lens = poly([(x + 1.5, y - .75), (x + 3.25, y - 1.75), (x + 3.25, y + 1.75), (x + 1.5, y + .75)], .5)
    hold('chat-video', *plates(1, vid_body, vid_lens))

    # Like / dislike / trash / filter / flame / gift
    hold('chat-like', *_thumbs(x, y, down=False))
    hold('chat-dislike', *_thumbs(x, y, down=True))

    # Trash: lid + handle + tapered bin so it reads as trash, not a flowerpot
    tr_hdl = pen((x - 1.0, y - 2.5), (x + 1.0, y - 2.5), part=1)
    tr_lid = pen((x - 2.75, y - 1.25), (x + 2.75, y - 1.25), part=1)
    tr_bin = bend([(x - 2.0, y - 1.25), (x - 1.5, y + 2.5), (x + 1.5, y + 2.5), (x + 2.0, y - 1.25)], [0, .5, .5, 0], 1)
    hold('chat-trash', tr_hdl, tr_lid, tr_bin)

    hold('chat-filter',
         pen((x - 2.5, y - 2.25), (x + 2.5, y - 2.25), part=1),
         pen((x - 1.5, y), (x + 1.5, y), part=1),
         pen((x - .5, y + 2.25), (x + .5, y + 2.25), part=1))

    # Flame: reuse `flame` shard silhouette scaled into CHAT bubble (all radii on 0.25 ladder)
    def _fp(px, py, r):
        return (x + (px - 8.0) * 0.42, y + (py - 8.25) * 0.42, r)
    flame = round_(_fp(8.75, 1.5, .5), _fp(8, 9.5, 2.25), _fp(3.5, 5, .5), _fp(6.25, 5.5, -.5))
    hold('chat-flame', *plates(1, flame))

    gf_box = box(x - 2.5, y - .5, x + 2.5, y + 2.5, .75)
    gf_v = bar((x, y - 2.0), (x, y + 3.5), .75)
    gf_lid = pen((x - 2.75, y - 1.0), (x + 2.75, y - 1.0), part=1)
    gf_bow, = plates(1, ease(join(disc(x - 1, y - 2, 1.5), disc(x + 1, y - 2, 1.5)), .25))
    hold('chat-gift', *plates(1, *apart(ease(cut(gf_box, gf_v), .25))), gf_lid, gf_bow)

    # Hash / pin / send / sleep / percent / medical / smile / swap / wifi
    hold('chat-hash',
         pen((x - 2.25, y - 1.0), (x + 2.25, y - 1.0), part=1),
         pen((x - 2.25, y + 1.0), (x + 2.25, y + 1.0), part=1),
         pen((x - 1.0, y - 2.25), (x - 1.0, y + 2.25), part=1),
         pen((x + 1.0, y - 2.25), (x + 1.0, y + 2.25), part=1))

    hold('chat-pin', *_pushpin_mark(x + .25, y))

    # Send: larger paper plane matching chat-play's visual weight
    s_plane = poly([(x - 3.25, y - .25), (x + 3.25, y - 2.75), (x + .75, y + 3.25), (x - .5, y + .75)], [.5, .5, .5, .25])
    hold('chat-send', *plates(1, s_plane))

    hold('chat-sleep', zed('Q', 1, x, y, 1.75, 2.0))

    hold('chat-percent',
         ('L', 1, 0, [(x + 2.0, y - 2.0), (x - 2.0, y + 2.0)]),
         bead(x - 1.75, y - 1.75, 1.0, 1),
         bead(x + 1.75, y + 1.75, 1.0, 1))

    hold('chat-medical', *_medical_cross(x, y))

    hold('chat-smile',
         bead(x - 1.75, y - 1.0, .75, 1),
         bead(x + 1.75, y - 1.0, .75, 1),
         ('U', 1, 0, circle_arc(x, y + .25, 2.0, 30, 150)))

    hold('chat-wifi',
         ('U', 1, 0, circle_arc(x, y + 2.0, 4.5, 226, 314)),
         ('U', 1, 0, circle_arc(x, y + 2.0, 2.25, 224, 316)),
         bead(x, y + 2.0, .75, 1))

    # Corner-badge variants (`chat-lock` / `chat-clock` pattern)
    yld('chat-search', *loupe(11.0, 11.0, 2.25, hold=(14.25, 14.25)),
        turn=(14.25, 14.25), room=[disc(11.0, 11.0, 3.25)])
    yld('chat-settings', *small_cog(11.25, 11.25), turn=(11.25, 11.25),
        room=[disc(11.25, 11.25, 4.0)])
    shield = crest(12.0, 7.5, half=3)
    yld('chat-shield', *shell(1, shield), turn=(12.0, 11.25), room=[box(8.75, 7.25, 20, 20, 1.5)])

    at = 11.25, 11.25
    ring, full = ban(*at)
    add('chat-block', CHAT.family, *rails(0, yielding(CHAT.shape(), disc(*at, 3.75))), *ring,
        pivots=[CHAT.pivot, at], seated=False,
        solid=(*plates(0, ease(cut(CHAT.shape(), grow(disc(*at, 4.25))), .5)), *full))
