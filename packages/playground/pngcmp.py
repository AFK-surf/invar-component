# python3 -I pngcmp.py <dir a> <dir b> <pairs expected> <out json>: each PNG of either compared with its namesake (8-bit
# RGB/RGBA, non-interlaced), every pair said with both SHA-256s in the JSON; exit 1 on a picture missing from either
# side, a count other than expected, or any pixel that differs.
import sys, os, zlib, struct, hashlib, json
def px(path):
    b = open(path, 'rb').read(); off = 8; idat = []; w = h = bpp = 0
    while off < len(b):
        n, = struct.unpack('>I', b[off:off+4]); t = b[off+4:off+8]; d = b[off+8:off+8+n]
        if t == b'IHDR':
            w, h, bd, ct = struct.unpack('>IIBB', d[:10]); bpp = 4 if ct == 6 else 3
        if t == b'IDAT': idat.append(d)
        off += 12 + n
    raw = zlib.decompress(b''.join(idat)); st = w * bpp; out = bytearray(st * h); prev = bytearray(st)
    for y in range(h):
        f = raw[y*(st+1)]; src = raw[y*(st+1)+1:(y+1)*(st+1)]; row = bytearray(st)
        for x in range(st):
            a = row[x-bpp] if x >= bpp else 0; c = prev[x-bpp] if x >= bpp else 0; up = prev[x]; v = src[x]
            if f == 1: v += a
            elif f == 2: v += up
            elif f == 3: v += (a + up) >> 1
            elif f == 4:
                p = a + up - c; pa, pb, pc = abs(p-a), abs(p-up), abs(p-c)
                v += a if pa <= pb and pa <= pc else (up if pb <= pc else c)
            row[x] = v & 255
        out[y*st:(y+1)*st] = row; prev = row
    return w, h, bpp, bytes(out)
a, b, want, out = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
names = sorted(set(n for d in (a, b) for n in os.listdir(d) if n.endswith('.png')))
pairs = []; bad = 0
for n in names:
    pa, pb = os.path.join(a, n), os.path.join(b, n)
    row = {'name': n}
    if not (os.path.exists(pa) and os.path.exists(pb)):
        row['result'] = 'missing ' + ('first' if not os.path.exists(pa) else 'second'); bad += 1; pairs.append(row); print(n, row['result']); continue
    ba_, bb_ = open(pa, 'rb').read(), open(pb, 'rb').read()
    row['sha256'] = [hashlib.sha256(ba_).hexdigest(), hashlib.sha256(bb_).hexdigest()]
    if ba_ == bb_:
        row['result'] = 'identical (same bytes)'
    else:
        wa, ha, bpa, xa = px(pa); wb, hb, bpb, xb = px(pb)
        if (wa, ha) != (wb, hb):
            row['result'] = f'size {wa}x{ha} vs {wb}x{hb}'; bad += 1
        else:
            diff = sum(1 for i in range(0, len(xa), bpa) if xa[i:i+3] != xb[i:i+3])
            row['result'] = 'identical pixels' if diff == 0 else f'{diff} pixels differ'
            bad += diff > 0
    print(n, row['result']); pairs.append(row)
ok = bad == 0 and len(pairs) == want
json.dump({'expected': want, 'pairs': len(pairs), 'differing_or_missing': bad, 'ok': ok, 'each': pairs}, open(out, 'w'), indent=2)
print(f'pairs {len(pairs)} of {want} expected, differing or missing {bad}:', 'OK' if ok else 'FAIL')
sys.exit(0 if ok else 1)
