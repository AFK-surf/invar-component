(()=>{"use strict";function aa(l){const{AD_MAX:Yt,AD_PEAK_W:Jr,ATLAS:yt,BLUR_LAYERS:sa,FRAME_SNAP_ID_MAX:ds,FRAME_SNAP_ID_MIN:ms,GLASS_SLOTS:hr,H:_e,INST:F,LAYER_TEX:wt,MB_BLUR_2D_PX:vs,MB_BLUR_2D_SG:_s,MB_BLUR_7X7_SG:xs,MB_WINS:na,MB_X4_SG:yr,STREAM_TEX:mi,VEIL_MAX:Pi,VEIL_SETTLE_SEC:gs,VEIL_TAU:bs,adAdvanceCurMask:hs,adCollectAndMatch:ys,adFillUniforms:Qr,adFinalizeFrame:oa,adNextDt:Zr,bandOut:li,bareTextBox:ws,blur2dLooks:Ss,blurDownsamplePlan:el,blurParams:Di,boxHits:ca,captureKeys:ua,closeGlassParts:ks,computeDonorPlan:tl,customShaders:wr,cut:rt,damageBounds:qi,damageHits:$i,damagePinnedSlots:ji,destroyDeviceOnce:Cs,donorEligTids:fa,fallbackToWebGL2:Ht,finishPresent:il,frameBoxes:pa,frameIndex:da,freeVideoPicture:Ps,gadBox:Ls,ggb:ai,glassIdleTick:Ts,gmap:Je,grabLevels:ma,grabOf:zs,grabSame:Ms,blurLayerBounds:Rs,blurBitsShiftEq:Us,grabShiftSame:Ds,grad:va,gshape:_a,guvc:Be,images:qs,inWin:si,invalidateWgpuSurfaces:Li,isSimpleRect:ac,isWgpuActive:As,layers:Wt,liquidKindFor:rl,mbBands:lr,meshExactInt:Ai,mipCount:ll,outsideCut:Fs,plainBlurBits:Gs,progLevelPx:Os,rememberCapture:al,resetsGlassBinding:sl,rtH:xa,rtScale:Fi,rtW:ga,shiftStretched:ba,shotAt:Sr,slotGone:Es,slotsForget:kr,slotsInvalidate:Xi,slotsInvalidateLayer:Cr,streams:Is,rideNext:Ws,rideShown:Ns,takeParts:Bs,texSourceOf:vi,underSame:Vs,underShiftSame:Ks,underTake:Ys,veilAssign:ha,views:nl,webglBackend:Hs,webglGlassLightAngle:$s,webglRenderDirty:js,webglRenderScrollShift:Xs,wins:$t,withVideoPictures:Js,writeRefFrameDataUrl:Qs}=l,Dt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,zt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,vt=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,Pr=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,St=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Zs=32,en=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,st=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,Et=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Gi=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,tn=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,rn=typeof GPUMapMode<"u"?GPUMapMode.READ:1,ar=1024,ol=256,ln=65536,an=8,sn=64,nn=1024*1024,ya=16384,on=256,wa=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,cn=f=>{if(!ArrayBuffer.isView(f))return"";if(wa)return wa.call(f)||"";const h=Object.prototype.toString.call(f);return h.startsWith("[object ")?h.slice(8,-1):""},Ji=()=>_e.env("INVAR_WEB_GPU_DRIVEN")!=="0";function Qi(f){f&&(f.instShadowValid=!1,f.instShadowN=-1,f.instShadowWin=null,f.instShadowF32Ref=null,f.instShadowF32Gen=-1)}function Zi(f){f&&(f.uboShadowValid=!1,f.uboShadowLen=0,f.uboShadowWin=null)}function er(f){f&&(f.cullUboShadowValid=!1,f.cullUboShadowLen=0,f.cullUboShadowWin=null)}const un=[0,1,2,3,4,7,9,10,11,16,17,18],cl=[0,1,2,3,4,11,16],ul=new Set(cl),fn=[0,1,2,4,11,16],Sa=64,pn=new Set([5,6,13,20,21]),tr=f=>f===-1||ul.has(f),fl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),ka=8,pl=`
fn mb_smoothness(r: f32, room: f32) -> f32 {
  if (r <= 0.0) { return 0.0; }
  return clamp((room - r) / (0.25 * r), 0.0, 1.0);
}
fn mb_capsule_room(ha: f32, rr: f32) -> f32 {
  return min((ha - rr) / (0.4 * rr), 1.0);
}
fn mb_capsule_ease(u_in: f32, k: f32) -> f32 {
  let u0 = 1.0 - 0.675 * k;
  let u1 = 1.0 + 0.4 * k;
  if (k <= 0.0 || u_in <= u0 || u_in >= u1) { return 0.0; }
  let h = u1 - u0;
  let t = (u_in - u0) / h;
  let t2 = t * t;
  let t3 = t2 * t;
  let t4 = t3 * t;
  let m = 1.0 - t;
  let m2 = m * m;
  let s = sqrt(u0 * (2.0 - u0));
  let v = 1.0 - u0;
  let s3 = s * s * s;
  let c0 = 1.0 - s;
  let c1 = -v / s * h;
  let c2 = h * h / s3;
  let c3 = -3.0 * v * h * h * h / (s3 * s * s);
  let w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
  let w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
  let w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
  let w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
  let eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
  let circ = select(0.0, 1.0 - sqrt(u_in * (2.0 - u_in)), u_in < 1.0);
  return eased - circ;
}
fn mb_corner_shape(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  let q = abs(p) - hs + vec2<f32>(R);
  let m = max(q, vec2<f32>(0.0));
  let l = length(m);
  if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) {
    return l + min(max(q.x, q.y), 0.0) - R;
  }
  let hi = max(m.x, m.y);
  let t = min(m.x, m.y) / hi;
  if (s >= 1.0) {
    let A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
    let B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
    return hi * A - R * B;
  }
  let n = 2.0 + 0.8284271247461903 * s;
  let tn1 = pow(t, n - 1.0);
  let tn = tn1 * t;
  let uu = pow(1.0 + tn, 1.0 / n);
  return (hi * uu - R) * (1.0 + tn) / (uu * sqrt(1.0 + tn1 * tn1));
}
fn mb_capsule_tail(along: f32, across: f32, ha: f32, hc: f32, rr: f32) -> f32 {
  let k = mb_capsule_room(ha, rr);
  let tight = 1.0 - mb_smoothness(rr, hc);
  if (k <= 0.0 || tight <= 0.0) { return 0.0; }
  let e = mb_capsule_ease((ha - along) / rr, k);
  if (e == 0.0) { return 0.0; }
  let qa = along - ha + rr;
  let qc = across - hc + rr;
  let ma = max(qa, 0.0);
  let mc = max(qc, 0.0);
  let l = sqrt(ma * ma + mc * mc);
  let n = select(select(0.0, 1.0, qc >= qa), mc / l, l > 0.0);
  return tight * e * rr * n;
}
fn mb_sd_corner(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  if (s < 0.0) { return mb_corner_shape(p, hs, r, 0.0, band); }
  let d = mb_corner_shape(p, hs, r, s, band);
  let rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  if (s >= 1.0 || rr <= 0.0) { return d; }
  let a = abs(p);
  return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
}
fn mb_corner_of(p: vec2<f32>, r: vec4<f32>) -> f32 {
  return select(select(r.z, r.y, p.y < 0.0), select(r.w, r.x, p.y < 0.0), p.x < 0.0);
}
fn mb_clip_corner(p: vec2<f32>, k: vec2<f32>, inward: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = r * (1.0 + 0.25 * max(s, 0.0));
  let hv = max(hs, vec2<f32>(R, R));
  return mb_sd_corner(max(hv - (p - k) * inward, vec2<f32>(0.0, 0.0)), hv, r, s, band);
}
fn mb_sd_clip(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, band: f32) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  let tl = p - c.xy;
  let br = c.zw - p;
  if (r.x > 0.0) {
    let lx = r.x * select(select(1.75, 1.25, s.x >= 1.0), 1.0, s.x < 0.0);
    if (tl.x < lx && tl.y < lx) { d = max(d, mb_clip_corner(p, c.xy, vec2<f32>(1.0, 1.0), hs, r.x, s.x, band)); }
  }
  if (r.y > 0.0) {
    let ly = r.y * select(select(1.75, 1.25, s.y >= 1.0), 1.0, s.y < 0.0);
    if (br.x < ly && tl.y < ly) { d = max(d, mb_clip_corner(p, c.zy, vec2<f32>(-1.0, 1.0), hs, r.y, s.y, band)); }
  }
  if (r.z > 0.0) {
    let lz = r.z * select(select(1.75, 1.25, s.z >= 1.0), 1.0, s.z < 0.0);
    if (br.x < lz && br.y < lz) { d = max(d, mb_clip_corner(p, c.zw, vec2<f32>(-1.0, -1.0), hs, r.z, s.z, band)); }
  }
  if (r.w > 0.0) {
    let lw = r.w * select(select(1.75, 1.25, s.w >= 1.0), 1.0, s.w < 0.0);
    if (tl.x < lw && br.y < lw) { d = max(d, mb_clip_corner(p, c.xw, vec2<f32>(1.0, -1.0), hs, r.w, s.w, band)); }
  }
  return d;
}
fn mb_sd_box(p: vec2<f32>, hs: vec2<f32>, r: f32, band: f32) -> f32 {
  let room = min(hs.x, hs.y);
  if (r < 0.0) { return mb_sd_corner(p, hs, min(-r, room), -1.0, band); }
  let rr = min(r, room);
  return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
}
`,dn=`
override POST_MODE: i32 = 0;

struct PostUniforms {
  u_a: vec4<f32>,
  u_b: vec4<f32>,
  u_c: array<vec4<f32>, 9>,
};

@group(0) @binding(0) var<uniform> pu: PostUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;
@group(0) @binding(2) var u_lv1: texture_2d<f32>;
@group(0) @binding(3) var u_lv2: texture_2d<f32>;
@group(0) @binding(4) var u_lv3: texture_2d<f32>;
@group(0) @binding(5) var s_post: sampler;

${pl}

fn mb_max4(v: vec4<f32>) -> f32 { return max(max(v.x, v.y), max(v.z, v.w)); }
fn mb_contained_rect_dist(p: vec2<f32>, c: vec4<f32>) -> f32 {
  let hs = (c.zw - c.xy) * 0.5;
  let q = abs(p - c.xy - hs) - hs;
  return length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
}
fn mb_contained_clip_dist(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  if (r.x > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.x, c.y), vec2<f32>( 1.0,  1.0), hs, r.x, s.x, 1e9)); }
  if (r.y > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.z, c.y), vec2<f32>(-1.0,  1.0), hs, r.y, s.y, 1e9)); }
  if (r.z > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.z, c.w), vec2<f32>(-1.0, -1.0), hs, r.z, s.z, 1e9)); }
  if (r.w > 0.0) { d = max(d, mb_clip_corner(p, vec2<f32>(c.x, c.w), vec2<f32>( 1.0, -1.0), hs, r.w, s.w, 1e9)); }
  return d;
}
fn mb_contained_dist(p: vec2<f32>, box: vec4<f32>, rr: vec4<f32>, clip: vec4<f32>, rc: vec4<f32>, rs: vec4<f32>,
                     outer: vec4<f32>, orc: vec4<f32>, ors: vec4<f32>) -> f32 {
  let hs = (box.zw - box.xy) * 0.5;
  let q = p - box.xy - hs;
  var d = max(mb_sd_box(q, hs, mb_corner_of(q, rr), 1e9), mb_contained_clip_dist(p, clip, rc, rs));
  if (mb_max4(orc) > 0.0) { d = max(d, mb_contained_clip_dist(p, outer, orc, ors)); }
  return d;
}
fn mb_contained_corner(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, pad: f32) -> bool {
  let ar = abs(r);
  let R = ar * 2.5 + vec4<f32>(pad, pad, pad, pad);
  return (ar.x > 0.0 && p.x < c.x + R.x && p.y < c.y + R.x) ||
         (ar.y > 0.0 && p.x > c.z - R.y && p.y < c.y + R.y) ||
         (ar.z > 0.0 && p.x > c.z - R.z && p.y > c.w - R.z) ||
         (ar.w > 0.0 && p.x < c.x + R.w && p.y > c.w - R.w);
}
fn mb_contained_point(p: vec2<f32>, box: vec4<f32>, rr: vec4<f32>, clip: vec4<f32>, rc: vec4<f32>, rs: vec4<f32>,
                      outer: vec4<f32>, orc: vec4<f32>, ors: vec4<f32>, pixel: f32) -> vec2<f32> {
  let pad = 1.5 * pixel;
  if (!mb_contained_corner(p, box, rr, pad) && !mb_contained_corner(p, clip, rc, pad) &&
      !mb_contained_corner(p, outer, orc, pad)) { return p; }
  var lo = max(box.xy, clip.xy);
  var hi = min(box.zw, clip.zw);
  if (mb_max4(orc) > 0.0) { lo = max(lo, outer.xy); hi = min(hi, outer.zw); }
  var inside = (lo + hi) * 0.5;
  var outside = p;
  var id: f32 = 0.0;
  var inset: f32 = 0.0;
  for (var i = 0; i < 17; i = i + 1) {
    var probe = p;
    if (i == 1) { probe = (lo + hi) * 0.5; }
    else if (i == 2) { probe = clamp((clip.xy + clip.zw) * 0.5, lo, hi); }
    else if (i == 3) { probe = clamp((box.xy + box.zw) * 0.5, lo, hi); }
    else if (i == 4) { probe = select(inside, clamp((outer.xy + outer.zw) * 0.5, lo, hi), mb_max4(orc) > 0.0); }
    else if (i > 4) { probe = (outside + inside) * 0.5; }
    let d = mb_contained_dist(probe, box, rr, clip, rc, rs, outer, orc, ors);
    if (i == 0) {
      if (d <= -pad) { return p; }
      var straight = max(mb_contained_rect_dist(p, box), mb_contained_rect_dist(p, clip));
      if (mb_max4(orc) > 0.0) { straight = max(straight, mb_contained_rect_dist(p, outer)); }
      if (d <= straight + 0.001 * pixel) { return p; }
    } else if (i <= 4) {
      if (i == 1 || d < id) { inside = probe; id = d; }
      if (i == 4) {
        if (id >= 0.0) { return p; }
        inset = min(pad, -id * 0.5);
      }
    } else if (d > -inset) {
      outside = probe;
    } else {
      inside = probe;
    }
  }
  return inside;
}

@vertex
fn vs_post(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

// A progressive blur's look at deviation target_px (whole-size pixels) from its levels: u_src whole size, u_lv1..3
// each Gaussian to sp^(j/k); under lv1's an exact 3x3 / 7x7 Gaussian of u_src going over to lv1, above it between
// the levels by the log of the deviation, at sp or more the top level itself
fn mb_prog_pyr(fc: vec4<f32>, m0: vec4<f32>, m1: vec4<f32>, m2: vec4<f32>, m3: vec4<f32>, sp: f32, kf: f32, target_px: f32) -> vec4<f32> {
  let ki = i32(kf + 0.5);
  if (target_px >= sp) {
    if (ki <= 1) { return textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0); }
    if (ki == 2) { return textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0); }
    return textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
  }
  let sig1 = pow(sp, 1.0 / kf);
  if (target_px <= sig1 || kf <= 1.05) {
    let uv0_min = m0.xy * 0.5;
    let uv0_max = m0.zw;
    let c_uv = fc.xy * m0.xy;
    var g_small: vec4<f32>;
    if (target_px <= 0.01) {
      g_small = textureSampleLevel(u_src, s_post, clamp(c_uv, uv0_min, uv0_max), 0.0);
    } else if (target_px <= 0.55) {
      let inv2 = -0.5 / (target_px * target_px);
      let w1 = exp(inv2);
      let o1 = w1 / (0.5 + w1);
      let ox = vec2<f32>(o1, 0.0) * m0.xy;
      let oy = vec2<f32>(0.0, o1) * m0.xy;
      g_small = (textureSampleLevel(u_src, s_post, clamp(c_uv - ox - oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv + ox - oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv - ox + oy, uv0_min, uv0_max), 0.0) +
                 textureSampleLevel(u_src, s_post, clamp(c_uv + ox + oy, uv0_min, uv0_max), 0.0)) * 0.25;
    } else {
      let inv2 = -0.5 / (target_px * target_px);
      let w1 = exp(inv2);
      let w2 = exp(4.0 * inv2);
      let w3 = exp(9.0 * inv2);
      let W1 = 0.5 + w1;
      let W2 = w2 + w3;
      let o1 = w1 / W1;
      let o2 = (2.0 * w2 + 3.0 * w3) / max(W2, 1e-6);
      let inv_sum = 0.5 / (W1 + W2);
      let p1 = W1 * inv_sum;
      let p2 = W2 * inv_sum;
      var ox = array<f32, 4>(-o2, -o1, o1, o2);
      var pw = array<f32, 4>(p2, p1, p1, p2);
      g_small = vec4<f32>(0.0);
      for (var iy = 0; iy < 4; iy = iy + 1) {
        var row = vec4<f32>(0.0);
        let uy = clamp(c_uv.y + ox[iy] * m0.y, uv0_min.y, uv0_max.y);
        for (var ix = 0; ix < 4; ix = ix + 1) {
          let ux = clamp(c_uv.x + ox[ix] * m0.x, uv0_min.x, uv0_max.x);
          row = row + textureSampleLevel(u_src, s_post, vec2<f32>(ux, uy), 0.0) * pw[ix];
        }
        g_small = g_small + row * pw[iy];
      }
    }
    let blend_lo = min(1.1, sig1 * 0.45);
    let bt = clamp((target_px - blend_lo) / max(sig1 - blend_lo, 1e-4), 0.0, 1.0);
    let blend1 = select(0.0, pow(bt, 1.8), bt > 0.0);
    if (blend1 > 0.0) {
      let c_lv1 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
      return mix(g_small, c_lv1, blend1);
    }
    return g_small;
  }
  // three levels (k 3): lv2 at the soft core, 3.25 of 32 (mb_prog_level_px), between lv1 and lv3 by the log of the
  // deviation, so a core of lv2 is a level itself, never lv1 mixed in
  if (kf > 2.5) {
    let sig2 = min(pow(sp, 2.0 / 3.0), max(sig1 * 1.35, sp * 0.1015625));
    if (target_px <= sig2) {
      return mix(textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0), textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0), clamp(log(target_px / sig1) / max(log(sig2 / sig1), 1e-4), 0.0, 1.0));
    }
    return mix(textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0), textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0), clamp(log(target_px / sig2) / max(log(sp / sig2), 1e-4), 0.0, 1.0));
  }
  let lv_u = clamp(1.0 + (kf - 1.0) * log(target_px / sig1) / max(log(sp / sig1), 1e-4), 1.0, kf);
  var idx = min(i32(floor(lv_u)), ki - 1);
  if (idx < 0) { idx = 0; }
  let f = lv_u - f32(idx);
  var c0: vec4<f32>;
  var c1: vec4<f32>;
  if (idx == 0) {
    c0 = textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0);
    c1 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
  } else if (idx == 1) {
    c0 = textureSampleLevel(u_lv1, s_post, clamp(fc.xy * m1.xy, m1.xy * 1.0, m1.zw), 0.0);
    c1 = textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0);
  } else {
    c0 = textureSampleLevel(u_lv2, s_post, clamp(fc.xy * m2.xy, m2.xy * 2.0, m2.zw), 0.0);
    c1 = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
  }
  return mix(c0, c1, f);
}

@fragment
fn fs_post(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let ts = pu.u_a.xy;
  let lo = ts * 0.5;
  let hi = pu.u_b.xy;
  if (POST_MODE == 8) {
    let c = floor(fc.xy) * 4.0 + vec2<f32>(2.0);
    let o4 = vec4<f32>(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
    let w4 = vec4<f32>(0.15625, 0.34375, 0.34375, 0.15625);
    var acc = vec4<f32>(0.0);
    for (var iy = 0; iy < 4; iy = iy + 1) {
      let uy = clamp((c.y + o4[iy]) * ts.y, lo.y, hi.y);
      let row = textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.x) * ts.x, lo.x, hi.x), uy), 0.0) * w4.x +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.y) * ts.x, lo.x, hi.x), uy), 0.0) * w4.y +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.z) * ts.x, lo.x, hi.x), uy), 0.0) * w4.z +
                textureSampleLevel(u_src, s_post, vec2<f32>(clamp((c.x + o4.w) * ts.x, lo.x, hi.x), uy), 0.0) * w4.w;
      acc = acc + row * w4[iy];
    }
    return acc;
  }
  if (POST_MODE == 7) {
    let uv = fc.xy * ts;
    let m = i32(pu.u_c[4].x + 0.5);
    let flat4 = pu.u_c[4].y > 0.5;
    let taps = select(2 * m - 1, 4, flat4);
    var acc = vec4<f32>(0.0);
    var wsum: f32 = 0.0;
    for (var b = 0; b < 13; b = b + 1) {
      if (b >= taps) { break; }
      let bi = select((b + 1) / 2, b, flat4);
      let pb = pu.u_c[bi / 2];
      var oy = select(select(pb.z, pb.x, (bi & 1) == 0), pu.u_c[0][b], flat4);
      let wy = select(select(pb.w, pb.y, (bi & 1) == 0), pu.u_c[1][b], flat4);
      if (!flat4 && (b & 1) == 0 && b > 0) { oy = -oy; }
      var row = vec4<f32>(0.0);
      var rs: f32 = 0.0;
      for (var a = 0; a < 13; a = a + 1) {
        if (a >= taps) { break; }
        let ai = select((a + 1) / 2, a, flat4);
        let pa = pu.u_c[ai / 2];
        var ox = select(select(pa.z, pa.x, (ai & 1) == 0), pu.u_c[0][a], flat4);
        let wx = select(select(pa.w, pa.y, (ai & 1) == 0), pu.u_c[1][a], flat4);
        if (!flat4 && (a & 1) == 0 && a > 0) { ox = -ox; }
        row = row + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(ox, oy) * ts, lo, hi), 0.0) * wx;
        rs = rs + wx;
      }
      acc = acc + (row / rs) * wy;
      wsum = wsum + wy;
    }
    return acc / wsum;
  }
  if (POST_MODE == 6) {
    let uv = fc.xy * ts;
    let dir = pu.u_b.zw * ts;
    let sg = pu.u_a.w;
    let k = -0.5 / (sg * sg);
    let c0 = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
    var oS = c0;
    var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
    var wsum: f32 = 1.0;
    let n = i32(ceil(sg * 3.0));
    for (var i = 1; i <= 64; i = i + 2) {
      if (i > n) { break; }
      let fi = f32(i);
      let fi1 = f32(i + 1);
      let w1 = exp((fi * fi) * k);
      let w2 = exp((fi1 * fi1) * k);
      let w = w1 + w2;
      let off = (fi * w1 + fi1 * w2) / w;
      let cp = textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0);
      let cm = textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0);
      oS = oS + (cp + cm) * w;
      oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
      wsum = wsum + 2.0 * w;
    }
    let outS = oS / wsum;
    let outL = pow(max(oL / wsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
    let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
    return vec4<f32>(mix(outS.rgb, outL, bw), outS.a);
  }
  if (POST_MODE == 5) {
    var cSharp: vec4<f32>;
    let sg = pu.u_a.w;
    if (sg > 0.3) {
      let uv = fc.xy * ts;
      let dir = pu.u_b.zw * ts;
      let k = -0.5 / (sg * sg);
      var o_sum = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
      var wsum: f32 = 1.0;
      let n = i32(ceil(sg * 3.0));
      for (var i = 1; i <= 64; i = i + 2) {
        if (i > n) { break; }
        let fi = f32(i);
        let fi1 = f32(i + 1);
        let w1 = exp((fi * fi) * k);
        let w2 = exp((fi1 * fi1) * k);
        let w = w1 + w2;
        let off = (fi * w1 + fi1 * w2) / w;
        o_sum = o_sum + (textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0) +
                         textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0)) * w;
        wsum = wsum + 2.0 * w;
      }
      cSharp = o_sum / wsum;
    } else if (pu.u_c[4].w > 0.001) {
      let uv = fc.xy * ts;
      let ox = vec2<f32>(pu.u_c[4].w, 0.0) * ts;
      let oy = vec2<f32>(0.0, pu.u_c[4].w) * ts;
      cSharp = (textureSampleLevel(u_src, s_post, clamp(uv - ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv + ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv - ox + oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_post, clamp(uv + ox + oy, lo, hi), 0.0)) * 0.25;
    } else {
      cSharp = textureSampleLevel(u_src, s_post, clamp(fc.xy * ts, lo, hi), 0.0);
    }
    let cWide = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * pu.u_c[5].xy, pu.u_c[5].zw * 0.5, pu.u_c[4].xy), 0.0);
    return mix(cWide, cSharp, pu.u_c[4].z);
  }
  if (POST_MODE == 4) {
    let p = pu.u_c[0].xy + fc.xy * pu.u_c[0].zw;
    var ramp: f32 = 1.0;
    if (pu.u_c[1].y != 0.0) { ramp = ramp * clamp((p.y - pu.u_c[1].x) / abs(pu.u_c[1].y), 0.0, 1.0); }
    if (pu.u_c[1].w != 0.0) { ramp = ramp * clamp((pu.u_c[1].z - p.y) / abs(pu.u_c[1].w), 0.0, 1.0); }
    if (pu.u_c[2].y != 0.0) { ramp = ramp * clamp((p.x - pu.u_c[2].x) / abs(pu.u_c[2].y), 0.0, 1.0); }
    if (pu.u_c[2].w != 0.0) { ramp = ramp * clamp((pu.u_c[2].z - p.x) / abs(pu.u_c[2].w), 0.0, 1.0); }
    let sp = max(pu.u_c[3].x, 1.0);
    let kf = pu.u_c[3].y;
    let m0 = pu.u_c[4];
    let m1 = pu.u_c[5];
    let m2 = pu.u_c[6];
    let m3 = pu.u_c[7];
    if (kf < 0.5) { return textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0); }
    let r = clamp(ramp, 0.0, 1.0);
    if (r <= 0.0) { return textureSampleLevel(u_src, s_post, clamp(fc.xy * m0.xy, m0.xy * 0.5, m0.zw), 0.0); }
    // UIScrollEdgeEffect.soft: the mask m, easeInEaseOut (0.52 smoothstep + 0.48 smootherstep, within 1/255), drives
    // two Gaussians from the same levels, a core of 3.25/32 of the deviation (lv2 whole) under the whole deviation (lv3;
    // with fewer levels sp sqrt(m)), the halo 0.60 m of it; whole (r 1) the core still shows: no seam where the ramp tops out
    let s3 = r * r * (3.0 - 2.0 * r);
    let s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
    let m = 0.52 * s3 + 0.48 * s5;
    let core_px = sp * 0.1015625 * m;
    let w_halo = 0.60 * m;
    let c_core = mb_prog_pyr(fc, m0, m1, m2, m3, sp, kf, core_px);
    var c_halo: vec4<f32>;
    if (kf > 2.5) {
      c_halo = textureSampleLevel(u_lv3, s_post, clamp(fc.xy * m3.xy, m3.xy * 4.0, m3.zw), 0.0);
    } else {
      c_halo = mb_prog_pyr(fc, m0, m1, m2, m3, sp, kf, sp * sqrt(m));
    }
    return mix(c_core, c_halo, w_halo);
  }
  if (POST_MODE == 3) {
    var p = pu.u_c[0].xy + fc.xy * pu.u_c[0].zw;
    p = mb_contained_point(p, pu.u_c[1], pu.u_c[2], pu.u_c[3], pu.u_c[4], pu.u_c[5], pu.u_c[6], pu.u_c[7], pu.u_c[8], pu.u_c[0].z);
    return textureSampleLevel(u_src, s_post, clamp((p - pu.u_c[0].xy) / pu.u_c[0].zw * ts, lo, hi), 0.0);
  }
  if (POST_MODE == 1) {
    let uv = fc.xy * 2.0 * ts;
    var s = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0) * 4.0;
    s = s + textureSampleLevel(u_src, s_post, clamp(uv - ts, lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + ts, lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(ts.x, -ts.y), lo, hi), 0.0);
    s = s + textureSampleLevel(u_src, s_post, clamp(uv + vec2<f32>(-ts.x, ts.y), lo, hi), 0.0);
    return s / 8.0;
  }
  let uv = fc.xy * ts;
  let dir = pu.u_b.zw * ts;
  let sg = pu.u_a.w;
  let k = -0.5 / (sg * sg);
  var s = textureSampleLevel(u_src, s_post, clamp(uv, lo, hi), 0.0);
  var wsum: f32 = 1.0;
  let n = i32(ceil(sg * 3.0));
  for (var i = 1; i <= 64; i = i + 2) {
    if (i > n) { break; }
    let fi = f32(i);
    let fi1 = f32(i + 1);
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    let off = (fi * w1 + fi1 * w2) / w;
    s = s + (textureSampleLevel(u_src, s_post, clamp(uv + dir * off, lo, hi), 0.0) +
             textureSampleLevel(u_src, s_post, clamp(uv - dir * off, lo, hi), 0.0)) * w;
    wsum = wsum + 2.0 * w;
  }
  return s / wsum;
}
`,mn=`
struct BlurCsUniforms {
  dims: vec4<u32>,
  crop: vec4<f32>,
  params: vec4<f32>,
  lv3map: vec4<f32>,
  lv3lim: vec4<f32>,
};

@group(0) @binding(0) var<uniform> cu: BlurCsUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;
@group(0) @binding(2) var u_lv3: texture_2d<f32>;
@group(0) @binding(3) var s_lin: sampler;
@group(0) @binding(4) var u_dst: texture_storage_2d<rgba8unorm, write>;

var<workgroup> cs_tile: array<u32, 512>;
var<workgroup> cs_w: array<f32, 33>;
var<workgroup> cs_hw: array<f32, 16>;
var<workgroup> cs_hoff: array<f32, 16>;

@compute @workgroup_size(16, 16, 1)
fn cs_down2_crop(@builtin(global_invocation_id) gid: vec3<u32>) {
  let gx = gid.x;
  let gy = gid.y;
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(cu.dims.x), f32(cu.dims.y)) - vec2<f32>(0.5)) * inv;
  let uv = (cu.crop.xy + vec2<f32>(f32(gx) * 2.0 + 1.0, f32(gy) * 2.0 + 1.0)) * inv;
  var s = textureSampleLevel(u_src, s_lin, clamp(uv, lo, hi), 0.0) * 4.0;
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv - inv, lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + inv, lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + vec2<f32>(inv.x, -inv.y), lo, hi), 0.0);
  s = s + textureSampleLevel(u_src, s_lin, clamp(uv + vec2<f32>(-inv.x, inv.y), lo, hi), 0.0);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), s * 0.125);
}

@compute @workgroup_size(16, 16, 1)
fn cs_down4_crop(@builtin(global_invocation_id) gid: vec3<u32>) {
  let gx = gid.x;
  let gy = gid.y;
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(cu.dims.x), f32(cu.dims.y)) - vec2<f32>(0.5)) * inv;
  let c = cu.crop.xy + vec2<f32>(f32(gx) * 4.0 + 2.0, f32(gy) * 4.0 + 2.0);
  let o4 = vec4<f32>(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
  let w4 = vec4<f32>(0.15625, 0.34375, 0.34375, 0.15625);
  var acc = vec4<f32>(0.0);
  for (var iy = 0; iy < 4; iy = iy + 1) {
    let uy = clamp((c.y + o4[iy]) * inv.y, lo.y, hi.y);
    let row = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.x) * inv.x, lo.x, hi.x), uy), 0.0) * w4.x +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.y) * inv.x, lo.x, hi.x), uy), 0.0) * w4.y +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.z) * inv.x, lo.x, hi.x), uy), 0.0) * w4.z +
              textureSampleLevel(u_src, s_lin, vec2<f32>(clamp((c.x + o4.w) * inv.x, lo.x, hi.x), uy), 0.0) * w4.w;
    acc = acc + row * w4[iy];
  }
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), acc);
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let k = -0.5 / (sg * sg);
  let n = i32(ceil(sg * 3.0));
  let r = min(n + (n & 1), 32);
  let pairs = min((n + 1) >> 1, 16);
  let totalRows = 64 + 2 * r;
  if (lid.x == 0u && lid.y <= 32u) {
    let fi = f32(lid.y);
    cs_w[lid.y] = exp((fi * fi) * k);
  } else if (lid.x == 1u && lid.y < 16u) {
    let fi = f32(lid.y * 2u + 1u);
    let fi1 = fi + 1.0;
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    cs_hw[lid.y] = w;
    cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
  }
  workgroupBarrier();

  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
  let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
  let baseY = i32(wgid.y) * 64 - r;

  for (var row = i32(lid.y); row < totalRows; row = row + 64) {
    let cy = clamp(baseY + row, 0, sh - 1);
    let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
    var s = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
    var wsum: f32 = 1.0;
    for (var pi = 0; pi < pairs; pi = pi + 1) {
      let w = cs_hw[u32(pi)];
      let off = cs_hoff[u32(pi)];
      s = s + (textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0) +
               textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0)) * w;
      wsum = wsum + 2.0 * w;
    }
    cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(s / wsum);
  }
  workgroupBarrier();

  let gx = gid.x;
  let gy = gid.y;
  if (gx >= dw || gy >= dh) {
    if (cu.params.w > 0.5 && gx <= dw + 1u && gy <= dh + 1u) {
      let td = textureDimensions(u_dst);
      if (gx < td.x && gy < td.y) {
        textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(0.0));
      }
    }
    return;
  }
  let centerRow = i32(lid.y) + r;
  var vs = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
  var vwsum: f32 = 1.0;
  for (var i = 1; i <= r; i = i + 1) {
    let w = cs_w[u32(i)];
    let cp = unpack4x8unorm(cs_tile[u32(centerRow + i) * 4u + lid.x]);
    let cm = unpack4x8unorm(cs_tile[u32(centerRow - i) * 4u + lid.x]);
    vs = vs + (cp + cm) * w;
    vwsum = vwsum + 2.0 * w;
  }
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vs / vwsum);
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv_wide(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let k = -0.5 / (sg * sg);
  let n = i32(ceil(sg * 3.0));
  let r = min(n + (n & 1), 32);
  let pairs = min((n + 1) >> 1, 16);
  let totalRows = 64 + 2 * r;
  if (lid.x == 0u && lid.y < 16u) {
    let fi = f32(lid.y * 2u + 1u);
    let fi1 = fi + 1.0;
    let w1 = exp((fi * fi) * k);
    let w2 = exp((fi1 * fi1) * k);
    let w = w1 + w2;
    cs_hw[lid.y] = w;
    cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
  }
  workgroupBarrier();

  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
  let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
  let baseY = i32(wgid.y) * 64 - r;

  for (var row = i32(lid.y); row < totalRows; row = row + 64) {
    let cy = clamp(baseY + row, 0, sh - 1);
    let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
    let c0 = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
    var oS = c0;
    var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
    var wsum: f32 = 1.0;
    for (var pi = 0; pi < pairs; pi = pi + 1) {
      let w = cs_hw[u32(pi)];
      let off = cs_hoff[u32(pi)];
      let cp = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0);
      let cm = textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0);
      oS = oS + (cp + cm) * w;
      oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
      wsum = wsum + 2.0 * w;
    }
    let outS = oS / wsum;
    let outL = pow(max(oL / wsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
    let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
    cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(vec4<f32>(mix(outS.rgb, outL, bw), outS.a));
  }
  workgroupBarrier();

  let gx = gid.x;
  let gy = gid.y;
  if (gx >= dw || gy >= dh) { return; }
  let centerRow = i32(lid.y) + r;
  let c0 = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
  var oS = c0;
  var oL = pow(max(c0.rgb, vec3<f32>(0.0)), vec3<f32>(2.2));
  var vwsum: f32 = 1.0;
  for (var pi = 0; pi < pairs; pi = pi + 1) {
    let w = cs_hw[u32(pi)];
    let off = cs_hoff[u32(pi)];
    let lo_i = pi * 2 + 1;
    let f = off - f32(lo_i);
    let cp = mix(
      unpack4x8unorm(cs_tile[u32(centerRow + lo_i) * 4u + lid.x]),
      unpack4x8unorm(cs_tile[u32(centerRow + lo_i + 1) * 4u + lid.x]),
      f
    );
    let cm = mix(
      unpack4x8unorm(cs_tile[u32(centerRow - lo_i) * 4u + lid.x]),
      unpack4x8unorm(cs_tile[u32(centerRow - lo_i - 1) * 4u + lid.x]),
      f
    );
    oS = oS + (cp + cm) * w;
    oL = oL + (pow(max(cp.rgb, vec3<f32>(0.0)), vec3<f32>(2.2)) + pow(max(cm.rgb, vec3<f32>(0.0)), vec3<f32>(2.2))) * w;
    vwsum = vwsum + 2.0 * w;
  }
  let outS = oS / vwsum;
  let outL = pow(max(oL / vwsum, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2));
  let bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), vec4<f32>(mix(outS.rgb, outL, bw), outS.a));
}

@compute @workgroup_size(4, 64, 1)
fn cs_blur_hv_dual(
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>,
  @builtin(workgroup_id) wgid: vec3<u32>
) {
  let sw = i32(cu.dims.x);
  let sh = i32(cu.dims.y);
  let dw = cu.dims.z;
  let dh = cu.dims.w;
  let sg = cu.params.x;
  let inv = cu.crop.zw;
  let lo = (cu.crop.xy + vec2<f32>(0.5)) * inv;
  let hi = (cu.crop.xy + vec2<f32>(f32(sw), f32(sh)) - vec2<f32>(0.5)) * inv;
  let gx = gid.x;
  let gy = gid.y;
  var cSharp: vec4<f32> = vec4<f32>(0.0);

  if (sg > 0.3) {
    let k = -0.5 / (sg * sg);
    let n = i32(ceil(sg * 3.0));
    let r = min(n + (n & 1), 32);
    let pairs = min((n + 1) >> 1, 16);
    let totalRows = 64 + 2 * r;
    if (lid.x == 0u && lid.y <= 32u) {
      let fi = f32(lid.y);
      cs_w[lid.y] = exp((fi * fi) * k);
    } else if (lid.x == 1u && lid.y < 16u) {
      let fi = f32(lid.y * 2u + 1u);
      let fi1 = fi + 1.0;
      let w1 = exp((fi * fi) * k);
      let w2 = exp((fi1 * fi1) * k);
      let w = w1 + w2;
      cs_hw[lid.y] = w;
      cs_hoff[lid.y] = (fi * w1 + fi1 * w2) / max(w, 1e-20);
    }
    workgroupBarrier();

    let cx = clamp(i32(wgid.x) * 4 + i32(lid.x), 0, sw - 1);
    let ux = (cu.crop.x + f32(cx) + 0.5) * inv.x;
    let baseY = i32(wgid.y) * 64 - r;

    for (var row = i32(lid.y); row < totalRows; row = row + 64) {
      let cy = clamp(baseY + row, 0, sh - 1);
      let uy = (cu.crop.y + f32(cy) + 0.5) * inv.y;
      var s = textureSampleLevel(u_src, s_lin, clamp(vec2<f32>(ux, uy), lo, hi), 0.0);
      var wsum: f32 = 1.0;
      for (var pi = 0; pi < pairs; pi = pi + 1) {
        let w = cs_hw[u32(pi)];
        let off = cs_hoff[u32(pi)];
        s = s + (textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux + inv.x * off, lo.x, hi.x), uy), 0.0) +
                 textureSampleLevel(u_src, s_lin, vec2<f32>(clamp(ux - inv.x * off, lo.x, hi.x), uy), 0.0)) * w;
        wsum = wsum + 2.0 * w;
      }
      cs_tile[u32(row) * 4u + lid.x] = pack4x8unorm(s / wsum);
    }
    workgroupBarrier();

    if (gx >= dw || gy >= dh) { return; }
    let centerRow = i32(lid.y) + r;
    var vs = unpack4x8unorm(cs_tile[u32(centerRow) * 4u + lid.x]);
    var vwsum: f32 = 1.0;
    for (var i = 1; i <= r; i = i + 1) {
      let w = cs_w[u32(i)];
      let cp = unpack4x8unorm(cs_tile[u32(centerRow + i) * 4u + lid.x]);
      let cm = unpack4x8unorm(cs_tile[u32(centerRow - i) * 4u + lid.x]);
      vs = vs + (cp + cm) * w;
      vwsum = vwsum + 2.0 * w;
    }
    cSharp = vs / vwsum;
  } else {
    if (gx >= dw || gy >= dh) { return; }
    let fc = vec2<f32>(f32(gx) + 0.5, f32(gy) + 0.5);
    let uv = (cu.crop.xy + fc) * inv;
    if (cu.params.z > 0.001) {
      let ox = vec2<f32>(cu.params.z, 0.0) * inv;
      let oy = vec2<f32>(0.0, cu.params.z) * inv;
      cSharp = (textureSampleLevel(u_src, s_lin, clamp(uv - ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv + ox - oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv - ox + oy, lo, hi), 0.0) +
                textureSampleLevel(u_src, s_lin, clamp(uv + ox + oy, lo, hi), 0.0)) * 0.25;
    } else {
      cSharp = textureSampleLevel(u_src, s_lin, clamp(uv, lo, hi), 0.0);
    }
  }
  let fc = vec2<f32>(f32(gx) + 0.5, f32(gy) + 0.5);
  let cWide = textureSampleLevel(u_lv3, s_lin, clamp(fc * cu.lv3map.xy, cu.lv3map.zw * 0.5, cu.lv3lim.xy), 0.0);
  textureStore(u_dst, vec2<i32>(i32(gx), i32(gy)), mix(cWide, cSharp, cu.params.y));
}
`,vn=`
struct AdUniforms {
  u_map: vec4<f32>,
  u_uvc: vec4<f32>,
  u_box: vec4<f32>,
  u_param: vec4<f32>,
  u_ink: vec4<f32>,
};

@group(0) @binding(0) var<uniform> au: AdUniforms;
@group(0) @binding(1) var u_bd: texture_2d<f32>;
@group(0) @binding(2) var u_prev: texture_2d<f32>;
@group(0) @binding(3) var u_peak: texture_2d<f32>;
@group(0) @binding(4) var s_ad: sampler;

@vertex
fn vs_ad_quad(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

fn ad_luma(c: vec3<f32>) -> f32 { return dot(c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn ad_ink_luma(c: vec3<f32>) -> f32 { return dot(c * c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn ad_unpack16(rg: vec2<f32>) -> f32 {
  let hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
  let lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
  return (hi * 256.0 + lo) / 65535.0;
}
fn ad_pack16(v: f32) -> vec2<f32> {
  let q = floor(clamp(v, 0.0, 1.0) * 65535.0 + 0.5);
  let hi = floor(q / 256.0);
  let lo = q - hi * 256.0;
  return vec2<f32>(hi / 255.0, lo / 255.0);
}
fn ad_srgb_to_lin(c: f32) -> f32 {
  return select(pow(max((c + 0.055) / 1.055, 0.0), 2.4), c / 12.92, c <= 0.04045);
}
fn ad_wcag_luma(c: vec3<f32>) -> f32 {
  return 0.2126 * ad_srgb_to_lin(c.r) + 0.7152 * ad_srgb_to_lin(c.g) + 0.0722 * ad_srgb_to_lin(c.b);
}
fn ad_lin_to_srgb(y_in: f32) -> f32 {
  let y = clamp(y_in, 0.0, 1.0);
  return select(1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055, 12.92 * y, y <= 0.0031308);
}
fn ad_bare_ink_for(rgb: vec3<f32>, Lbg: f32) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  if (ch > 0.08) { return rgb; }
  let origL = ad_luma(rgb);
  let origY = ad_wcag_luma(rgb);
  let tgt = 4.65;
  var out_c: f32 = 0.0;
  if (Lbg >= 0.1792) {
    let pref = select(clamp(1.0 - origL, 0.02, 0.45), origL, origL < 0.5);
    let y_pref = select(ad_srgb_to_lin(pref), origY, origL < 0.5);
    let y_max = max(0.0, (Lbg + 0.05) / tgt - 0.05);
    if (origL < 0.5 && origY <= y_max) { return rgb; }
    out_c = ad_lin_to_srgb(min(y_pref, y_max));
  } else {
    let pref = select(clamp(1.06 - origL, 0.55, 0.98), origL, origL >= 0.5);
    let y_pref = select(ad_srgb_to_lin(pref), origY, origL >= 0.5);
    let y_min = min(1.0, tgt * (Lbg + 0.05) - 0.05);
    if (origL >= 0.5 && origY >= y_min) { return rgb; }
    out_c = ad_lin_to_srgb(max(y_pref, y_min));
  }
  return vec3<f32>(out_c);
}

@fragment
fn fs_ad_peak(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let lx = i32(fc.x);
  let c = au.u_box.xy;
  let h = au.u_box.zw;
  var peak: f32 = 0.0;
  if (au.u_uvc.z > au.u_uvc.x && au.u_uvc.w > au.u_uvc.y) {
    let rx = max(h.x - 4.0, 0.0);
    let ry = max(h.y - 4.0, 0.0);
    let nx = select(0, i32(clamp(ceil(rx / 8.0), 1.0, 64.0)), rx > 0.0);
    let ny = select(0, i32(clamp(ceil(ry / 8.0), 1.0, 8.0)), ry > 0.0);
    let sx = select(0.0, rx / f32(nx), nx > 0);
    let sy = select(0.0, ry / f32(ny), ny > 0);
    for (var iy = 0; iy <= 16; iy = iy + 1) {
      if (iy > ny * 2) { break; }
      let py = c.y + f32(iy - ny) * sy;
      for (var ix = lx; ix <= 128; ix = ix + 32) {
        if (ix > nx * 2) { break; }
        let px = c.x + f32(ix - nx) * sx;
        let guv = vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw;
        if (guv.x >= au.u_uvc.x && guv.x <= au.u_uvc.z && guv.y >= au.u_uvc.y && guv.y <= au.u_uvc.w) {
          let y = ad_ink_luma(clamp(textureSampleLevel(u_bd, s_ad, guv, 0.0).rgb, vec3<f32>(0.0), vec3<f32>(1.0)));
          if (y > peak) {
            peak = y;
            if (peak >= 0.08) { break; }
          }
        }
      }
      if (peak >= 0.08) { break; }
    }
  }
  return vec4<f32>(clamp(peak, 0.0, 1.0), 0.0, 0.0, 1.0);
}

@fragment
fn fs_ad(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let is_dark = au.u_param.x;
  let is_inverting = au.u_param.y > 3.5;
  let p1 = au.u_param.y - select(0.0, 4.0, is_inverting);
  let is_through = p1 > 1.5;
  let is_new = p1 - select(0.0, 2.0, is_through);
  let dt = au.u_param.z;
  let hole_y = select(1.0, 0.0, is_dark > 0.5);
  let c = au.u_box.xy;
  let h = au.u_box.zw;
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0;
  var mx2: f32 = -1.0;
  var mn1: f32 = 2.0;
  var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let uv = clamp(vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw, au.u_uvc.xy, au.u_uvc.zw);
      let smp = textureSampleLevel(u_bd, s_ad, uv, 0.0);
      let a = select(1.0, clamp(smp.a, 0.0, 1.0), is_through);
      let y = ad_ink_luma(clamp(smp.rgb + vec3<f32>((1.0 - a) * hole_y), vec3<f32>(0.0), vec3<f32>(1.0)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  let bgL = (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
  let sid = i32(au.u_param.w + 0.5);
  let prev = textureLoad(u_prev, vec2<i32>(sid, 0), 0);
  let prevT = ad_unpack16(prev.rg);
  var latch: f32 = 0.0;
  var tgt: f32 = 0.0;
  let slot_tint_a = select(max(-is_dark, 0.0), max(is_dark - select(1.0, 2.0, is_dark > 1.5), 0.0), is_dark > 0.5);
  if (is_dark > 0.5) {
    let baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
    let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    tgt = smoothstep(0.08, 0.42, bgL) * (1.0 - extra);
    latch = 64.0 / 255.0;
  } else {
    let baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
    let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    let c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
    let effBgL = c_eq * c_eq;
    let q = floor(extra * 46.0 + 0.5);
    if (is_inverting) {
      let pcode = i32(floor(clamp(prev.b, 0.0, 1.0) * 255.0 + 0.5));
      let prev_dark = (is_new <= 0.5) && (pcode > 208);
      let on = select(effBgL < 0.14, effBgL <= 0.21, prev_dark);
      tgt = select(0.0, 1.0, on);
      latch = select((160.0 + q) / 255.0, (255.0 - q) / 255.0, on);
    } else {
      tgt = (1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra);
      latch = q / 255.0;
    }
  }
  var nextT: f32 = prevT;
  if (is_new > 0.5 || dt >= 1.0 || slot_tint_a >= 0.88) {
    nextT = tgt;
  } else if (dt > 0.0) {
    nextT = mix(prevT, tgt, 1.0 - exp(-dt / 0.070));
    if (abs(nextT - tgt) < 0.003) { nextT = tgt; }
  }
  var outBgL = bgL;
  if (is_dark > 0.5) {
    outBgL = max(bgL, mx1);
    if (outBgL < 0.08 && au.u_uvc.z > au.u_uvc.x && au.u_uvc.w > au.u_uvc.y) {
      let psz = vec2<i32>(textureDimensions(u_peak, 0));
      if (psz.x >= 32 && sid < psz.y) {
        for (var lx = 0; lx < 32; lx = lx + 1) {
          let y = textureLoad(u_peak, vec2<i32>(lx, sid), 0).r;
          if (y > outBgL) {
            outBgL = y;
            if (outBgL >= 0.08) { break; }
          }
        }
      }
    }
  }
  return vec4<f32>(ad_pack16(nextT), latch, clamp(outBgL, 0.0, 1.0));
}

@fragment
fn fs_veil(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  let c = au.u_box.xy;
  let h = max(au.u_box.zw, vec2<f32>(1.0));
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0;
  var mx2: f32 = -1.0;
  var mn1: f32 = 2.0;
  var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let uv = clamp(vec2<f32>(px, py) * au.u_map.xy + au.u_map.zw, au.u_uvc.xy, au.u_uvc.zw);
      let y = ad_wcag_luma(textureSampleLevel(u_bd, s_ad, uv, 0.0).rgb);
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  let r = vec3<f32>((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
  let ink = ad_bare_ink_for(au.u_ink.rgb, r.x);
  let yi = ad_wcag_luma(ink);
  let cr = select((yi + 0.05) / (r.z + 0.05), (r.y + 0.05) / (yi + 0.05), yi < r.x);
  let want = vec2<f32>(1.0 - smoothstep(2.0, 4.5, cr), select(0.0, 1.0, ad_luma(ink) < 0.5));
  let prev = textureLoad(u_prev, vec2<i32>(i32(au.u_param.z + 0.5), 0), 0);
  let k = select(select(1.0 - exp(-au.u_param.y / au.u_param.w), 0.0, au.u_param.y <= 0.0), 1.0, au.u_param.x > 0.5 || prev.a < 0.5);
  var now = mix(prev.rg, want, k);
  if (abs(now.x - want.x) < 0.013) { now.x = want.x; }
  if (abs(now.y - want.y) < 0.013) { now.y = want.y; }
  return vec4<f32>(now, select(0.0, 1.0, now.x == want.x && now.y == want.y), 1.0);
}
`,_n=`
struct MeshUniforms {
  u_view: vec4<f32>,
  u_sel1: vec4<f32>,
  u_sel2: vec4<f32>,
  u_tint: vec4<f32>,
  u_params: vec4<f32>,
  u_flip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> mu: MeshUniforms;
@group(0) @binding(1) var u_t0: texture_2d<f32>;
@group(0) @binding(2) var u_t1: texture_2d<f32>;
@group(0) @binding(3) var s_mesh: sampler;

struct MeshIn {
  @location(0) a_pos: vec2<f32>,
  @location(1) a_uv: vec2<f32>,
};

struct MeshOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) v_uv: vec2<f32>,
  @location(1) v_ndc: vec2<f32>,
};

@vertex
fn vs_mesh(in: MeshIn) -> MeshOut {
  let p = vec2<f32>((in.a_pos.x - mu.u_view.x) * mu.u_view.z, -(in.a_pos.y - mu.u_view.y) * mu.u_view.w);
  var out: MeshOut;
  out.pos = vec4<f32>(p, 0.0, 1.0);
  out.v_uv = in.a_uv;
  out.v_ndc = p;
  return out;
}

@fragment
fn fs_mesh(in: MeshOut) -> @location(0) vec4<f32> {
  let uv0 = vec2<f32>(in.v_uv.x, select(in.v_uv.y, 1.0 - in.v_uv.y, mu.u_flip.x > 0.5));
  var c = select(vec4<f32>(1.0), textureSampleLevel(u_t0, s_mesh, uv0, 0.0), mu.u_params.y > 0.5);
  c = vec4<f32>(c.rgb * mu.u_tint.rgb, c.a);
  let mode = mu.u_params.x;
  let alpha = mu.u_tint.a;
  if (mode > 1.5) {
    let a = c.a * alpha;
    return vec4<f32>(a, a, a, a);
  }
  var f: f32 = 1.0;
  let s1 = dot(mu.u_sel1, vec4<f32>(1.0));
  let s2 = dot(mu.u_sel2, vec4<f32>(1.0));
  if (s1 > 0.5 || s2 > 0.5) {
    let scr = vec2<f32>(in.v_ndc.x * 0.5 + 0.5, select(0.5 - in.v_ndc.y * 0.5, in.v_ndc.y * 0.5 + 0.5, mu.u_flip.y > 0.5));
    let m = textureSampleLevel(u_t1, s_mesh, clamp(scr, vec2<f32>(0.0), vec2<f32>(1.0)), 0.0);
    if (s1 > 0.5) { f = f * dot(m, mu.u_sel1); }
    if (s2 > 0.5) { f = f * dot(m, mu.u_sel2); }
  }
  c = c * (alpha * f);
  if (mode > 0.5) {
    return vec4<f32>(vec3<f32>(1.0 - c.a) + c.rgb, 1.0);
  }
  return c;
}
`,xn=`
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var src_smp: sampler;

struct MipOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_mip(@builtin(vertex_index) vid: u32) -> MipOut {
  var p = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  let xy = p[vid];
  var out: MipOut;
  out.pos = vec4<f32>(xy, 0.0, 1.0);
  out.uv = vec2<f32>(xy.x * 0.5 + 0.5, 0.5 - xy.y * 0.5);
  return out;
}

@fragment
fn fs_mip(in: MipOut) -> @location(0) vec4<f32> {
  return textureSample(src_tex, src_smp, in.uv);
}
`,gn=`
struct BlitUniforms {
  offset: vec2<i32>,
  _pad: vec2<i32>,
};
@group(0) @binding(0) var<uniform> bu: BlitUniforms;
@group(0) @binding(1) var u_src: texture_2d<f32>;

@vertex
fn vs_blit(@builtin(vertex_index) vid: u32) -> @builtin(position) vec4<f32> {
  var pts = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pts[vid], 0.0, 1.0);
}

@fragment
fn fs_blit(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  return textureLoad(u_src, vec2<i32>(fc.xy) + bu.offset, 0);
}
`,bn=`
struct CullUniforms {
  first_inst: u32,
  count: u32,
  wg_count: u32,
  cull_base: u32,
  indirect_slot: u32,
  wg_base: u32,
  vp_w: f32,
  vp_h: f32,
  scale: f32,
  cut_x0: f32,
  cut_y0: f32,
  cut_x1: f32,
  cut_y1: f32,
  _pad0: u32,
  _pad1: u32,
  _pad2: u32,
};

struct CullInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: CullUniforms;
@group(0) @binding(1) var<storage, read> insts: array<CullInst>;
@group(0) @binding(2) var<storage, read_write> wg_counts: array<u32>;
@group(0) @binding(3) var<storage, read_write> wg_offsets: array<u32>;
@group(0) @binding(4) var<storage, read_write> indirect_buf: array<u32>;
@group(0) @binding(5) var<storage, read_write> cull_idx: array<u32>;

var<workgroup> wg_scan: array<u32, 256>;

fn cull_rot_pt(pt: vec2<f32>, piv: vec2<f32>, cs: f32, sn: f32) -> vec2<f32> {
  let d = pt - piv;
  return piv + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
}

fn cull_is_visible(inst: CullInst) -> bool {
  let kind = i32(floor(inst.p.y + 0.5));
  var grow: f32 = 2.0;
  if (kind == 2) {
    grow = abs(inst.p.w) * 3.0 + 4.0;
  } else if (kind != 0 && kind != 1 && kind != 3 && kind != 4 && kind != 11 && kind != 16) {
    return true;
  }
  let a_clip = inst.clip;
  if (a_clip.z < a_clip.x || a_clip.w < a_clip.y) {
    return false;
  }
  let rlo = min(inst.rect.xy, inst.rect.xy + inst.rect.zw);
  let rhi = max(inst.rect.xy, inst.rect.xy + inst.rect.zw);
  let p0 = rlo - vec2<f32>(grow);
  let p1 = rhi + vec2<f32>(grow);
  var qlo = p0;
  var qhi = p1;
  if (inst.rot.x != 0.0) {
    let cs = cos(inst.rot.x);
    let sn = sin(inst.rot.x);
    let piv = inst.rot.yz;
    let c0 = cull_rot_pt(vec2<f32>(p0.x, p0.y), piv, cs, sn);
    let c1 = cull_rot_pt(vec2<f32>(p1.x, p0.y), piv, cs, sn);
    let c2 = cull_rot_pt(vec2<f32>(p0.x, p1.y), piv, cs, sn);
    let c3 = cull_rot_pt(vec2<f32>(p1.x, p1.y), piv, cs, sn);
    qlo = min(min(c0, c1), min(c2, c3));
    qhi = max(max(c0, c1), max(c2, c3));
  }
  // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 2 points at 1/4x and up)
  let ep = max(1.5, 2.0 * u.scale + 1.0) / max(u.scale, 1.0e-6);
  let use_screen_clip = inst.rot.x != 0.0 && inst.rot.w > 0.5;
  let clip_lo = select(p0, qlo, use_screen_clip);
  let clip_hi = select(p1, qhi, use_screen_clip);
  if (clip_hi.x < a_clip.x - ep || clip_lo.x > a_clip.z + ep ||
      clip_hi.y < a_clip.y - ep || clip_lo.y > a_clip.w + ep) {
    return false;
  }
  if (qhi.x < u.cut_x0 - ep || qlo.x > u.cut_x1 + ep ||
      qhi.y < u.cut_y0 - ep || qlo.y > u.cut_y1 + ep) {
    return false;
  }
  if (inst.rot.x == 0.0) {
    let rc = inst.rc;
    if (max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0) {
      let r_hi = max(inst.rclip.zw, inst.rclip.xy);
      if (qhi.x < inst.rclip.x - ep || qlo.x > r_hi.x + ep ||
          qhi.y < inst.rclip.y - ep || qlo.y > r_hi.y + ep) {
        return false;
      }
    }
  }
  return true;
}

fn cull_wg_exclusive_scan(lid: u32, val: u32) -> u32 {
  wg_scan[lid] = val;
  workgroupBarrier();
  for (var step: u32 = 1u; step < 256u; step = step << 1u) {
    var add_val: u32 = 0u;
    if (lid >= step) {
      add_val = wg_scan[lid - step];
    }
    workgroupBarrier();
    wg_scan[lid] = wg_scan[lid] + add_val;
    workgroupBarrier();
  }
  return wg_scan[lid] - val;
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_count(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let gid = wg_id.x * 256u + lid.x;
  var vis: u32 = 0u;
  if (gid < u.count) {
    if (cull_is_visible(insts[u.first_inst + gid])) {
      vis = 1u;
    }
  }
  let _ex = cull_wg_exclusive_scan(lid.x, vis);
  if (lid.x == 255u) {
    wg_counts[u.wg_base + wg_id.x] = wg_scan[255u];
  }
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_scan(@builtin(local_invocation_id) lid: vec3<u32>) {
  var c: u32 = 0u;
  if (lid.x < u.wg_count) {
    c = wg_counts[u.wg_base + lid.x];
  }
  let ex = cull_wg_exclusive_scan(lid.x, c);
  if (lid.x < u.wg_count) {
    wg_offsets[u.wg_base + lid.x] = ex;
  }
  if (lid.x == 255u) {
    let base = u.indirect_slot * 4u;
    indirect_buf[base + 0u] = 6u;
    indirect_buf[base + 1u] = wg_scan[255u];
    indirect_buf[base + 2u] = 0u;
    indirect_buf[base + 3u] = 0u;
  }
}

@compute @workgroup_size(256, 1, 1)
fn cs_cull_scatter(
  @builtin(workgroup_id) wg_id: vec3<u32>,
  @builtin(local_invocation_id) lid: vec3<u32>
) {
  let gid = wg_id.x * 256u + lid.x;
  var vis: u32 = 0u;
  if (gid < u.count) {
    if (cull_is_visible(insts[u.first_inst + gid])) {
      vis = 1u;
    }
  }
  let local_off = cull_wg_exclusive_scan(lid.x, vis);
  if (vis != 0u) {
    let out_i = u.cull_base + wg_offsets[u.wg_base + wg_id.x] + local_off;
    cull_idx[out_i] = u.first_inst + gid;
  }
}
`,hn=`
override ONE_KIND: i32 = -1;
override SHORT_CLIP: bool = false;
override USE_CULL_IDX: bool = false;

struct FrameUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};

struct Inst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: FrameUniforms;
@group(0) @binding(1) var<storage, read> insts: array<Inst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

@group(1) @binding(0) var u_img: texture_2d<f32>;
@group(1) @binding(1) var s_img: sampler;

fn mb_luma_weights(gf: f32) -> vec3<f32> {
  return select(vec3<f32>(0.2126, 0.7152, 0.0722), vec3<f32>(0.2289746, 0.6917385, 0.0792869), (i32(gf + 0.5) & 1) != 0);
}
fn mb_srgb_to_lin_1(v: f32) -> f32 {
  return select(pow(max((v + 0.055) / 1.055, 0.0), 2.4), v / 12.92, v <= 0.04045);
}
fn mb_lin_to_srgb_1(v: f32) -> f32 {
  let x = clamp(v, 0.0, 1.0);
  return select(1.055 * pow(x, 1.0 / 2.4) - 0.055, x * 12.92, x <= 0.0031308);
}
fn mb_srgb_to_p3(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let p = vec3<f32>(
    0.8224619687 * l.r + 0.1775380313 * l.g,
    0.0331941989 * l.r + 0.9668058011 * l.g,
    0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
}
fn mb_srgb_premul_to_p3(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_srgb_to_p3(unp) * p.a, p.a);
}
fn mb_p3_to_srgb(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let s = vec3<f32>(
    1.2249401763 * l.r - 0.2249401763 * l.g,
    -0.0420569547 * l.r + 1.0420569547 * l.g,
    -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
}
fn mb_p3_premul_to_srgb(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_p3_to_srgb(unp) * p.a, p.a);
}
fn mb_convert_ext_tex(pic: vec4<f32>, gf_f: f32) -> vec4<f32> {
  let gf = i32(gf_f + 0.5);
  if ((gf & 2) != 0) { return mb_p3_premul_to_srgb(pic); }
  if ((gf & 4) != 0) { return mb_srgb_premul_to_p3(pic); }
  return pic;
}

struct VsOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rot: vec4<f32>,
  @location(1) @interpolate(flat) v_rect: vec4<f32>,
  @location(2) @interpolate(flat) v_packed: vec4<f32>,
  @location(3) @interpolate(flat) v_color: vec4<f32>,
  @location(4) @interpolate(flat) v_c2: vec4<f32>,
  @location(5) @interpolate(flat) v_clip: vec4<f32>,
  @location(6) @interpolate(flat) v_pad: vec4<f32>,
  @location(7) @interpolate(flat) v_rc: vec4<f32>,
  @location(8) @interpolate(flat) v_rr: vec4<f32>,
  @location(9) @interpolate(flat) v_oclip: vec4<f32>,
  @location(10) @interpolate(flat) v_orc: vec4<f32>,
  @location(11) @interpolate(flat) v_rs_ors: vec4<u32>,
  @location(12) @interpolate(flat) v_rclip: vec4<f32>,
  @location(13) v_ramp: vec4<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> VsOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  let corner = corners[vid];
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_p = inst.p;
  let a_color = inst.color;
  let a_c2 = inst.c2;
  let a_clip = inst.clip;
  let a_pad = inst.pad;
  let a_rc = inst.rc;
  let a_rs = inst.rs;
  let a_rot = inst.rot;
  let a_rr = inst.rr;
  let a_oclip = inst.oclip;
  let a_orc = inst.orc;
  let a_ors = inst.ors;
  let a_fade = inst.fade;
  let a_fadex = inst.fadex;
  let a_rclip = inst.rclip;

  let kind = i32(floor(a_p.y + 0.5));
  var grow: f32 = 0.0;
  if (kind == 2) {
    grow = a_p.w * 3.0 + 2.0;
  } else if (kind == 0 || kind == 4 || kind == 16) {
    grow = 1.0;
  }
  let pos = a_rect.xy - vec2<f32>(grow) + corner * (a_rect.zw + vec2<f32>(2.0 * grow));
  var at = pos;
  // The unused pivot carries the pixel origin (a 64th of a pixel, mb_qpx), rounded before fragment subtraction.
  var vrot = vec4<f32>(0.0, 0.0, mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale));
  if (a_rot.x != 0.0) {
    let cs = cos(a_rot.x);
    let sn = sin(a_rot.x);
    let d = pos - a_rot.yz;
    at = a_rot.yz + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
    let k = select(1.0, 2.0, a_rot.w > 0.5);
    vrot = vec4<f32>(cs * k, sn * k, a_rot.y, a_rot.z);
  }
  let rel = at - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var rc = a_rc;
  var orc = a_orc;
  var off_clip = false;
  if (a_rot.x == 0.0) {
    let p0 = a_rect.xy - vec2<f32>(grow);
    let p1 = a_rect.xy + a_rect.zw + vec2<f32>(grow);
    let qlo = min(p0, p1);
    let qhi = max(p0, p1);
    // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
    let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
    let rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
    let r_hi = max(a_rclip.zw, a_rclip.xy);
    if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
        qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
        qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
        (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
      off_clip = true;
    } else {
      if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
          qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
          qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
        let lim = rc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_rs)) + vec4<f32>(1.0);
        if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) { rc.x = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) { rc.y = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) { rc.z = 0.0; }
        if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) { rc.w = 0.0; }
      }
      if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
          max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
          qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
          qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
        let olim = orc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_ors)) + vec4<f32>(1.0);
        if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) { orc.x = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) { orc.y = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) { orc.z = 0.0; }
        if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) { orc.w = 0.0; }
      }
    }
  }

  var out: VsOut;
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rot = vrot;
  var vp = a_p;
  var vpad = a_pad;
  if (kind == 1) { vp.w = a_p.x; }
  if (kind == 1 || kind == 3 || kind == 11) { vp.x = a_rot.x; }
  if (kind == 4 && a_pad.z > 0.5) { vpad.x = a_rot.w; }
  let fade_mask = select(0.0, 1.0, a_fadex.y < 0.0) + select(0.0, 2.0, a_fade.y < 0.0)
                + select(0.0, 4.0, a_fadex.w < 0.0) + select(0.0, 8.0, a_fade.w < 0.0);
  vp.y = vp.y + fade_mask * 32.0;

  out.v_rect = a_rect;
  out.v_packed = vp;
  out.v_color = a_color;
  out.v_c2 = a_c2;
  out.v_clip = a_clip;
  out.v_pad = vpad;
  out.v_rc = rc;
  out.v_oclip = a_oclip;
  out.v_orc = orc;
  out.v_rs_ors = vec4<u32>(
    pack2x16snorm(vec2<f32>(a_rs.x, a_ors.x)),
    pack2x16snorm(vec2<f32>(a_rs.y, a_ors.y)),
    pack2x16snorm(vec2<f32>(a_rs.z, a_ors.z)),
    pack2x16snorm(vec2<f32>(a_rs.w, a_ors.w))
  );
  out.v_rclip = a_rclip;
  out.v_rr = a_rr;
  let cq = select(pos, at, a_rot.w > 0.5);
  out.v_ramp = vec4<f32>(
    select(2.0, (cq.x - a_fadex.x) / abs(a_fadex.y), a_fadex.y != 0.0),
    select(2.0, (cq.y - a_fade.x) / abs(a_fade.y), a_fade.y != 0.0),
    select(2.0, (a_fadex.z - cq.x) / abs(a_fadex.w), a_fadex.w != 0.0),
    select(2.0, (a_fade.z - cq.y) / abs(a_fade.w), a_fade.w != 0.0)
  );
  return out;
}

${pl}

fn clip_cover(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  let d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / sc);
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

// clip_cover of the pixel whose middle is fp (pixels), the clip cq in pixels (mb_qpx4): worked out from fp - cq.xy, the
// same to the bit for a pixel and its clip moved whole pixels together
fn clip_cover_px(fp: vec2<f32>, cq: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  return clip_cover((fp - cq.xy) / sc, vec4<f32>(0.0, 0.0, (cq.zw - cq.xy) / sc), r, s, sc);
}

fn mb_dither(px: vec2<f32>) -> f32 {
  let x = u32(i32(floor(px.x)) & 7);
  let y = u32(i32(floor(px.y)) & 7) ^ x;
  let m = ((y & 1u) << 5u) | ((x & 1u) << 4u) | ((y & 2u) << 2u) | ((x & 2u) << 1u) | ((y & 4u) >> 1u) | ((x & 4u) >> 2u);
  return f32(m) / 64.0 - 63.0 / 128.0;
}

fn mb_erf(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  var t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  t = t * t;
  return s - s / (t * t);
}

fn mb_shadow_row(x: f32, y: f32, sigma: f32, r: f32, hs: vec2<f32>) -> f32 {
  let delta = min(hs.y - r - abs(y), 0.0);
  let curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
  let k = 0.7071067811865476 / sigma;
  return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
}

fn mb_shadow(p: vec2<f32>, hs: vec2<f32>, r: f32, sigma: f32) -> f32 {
  let rr = min(abs(r), min(hs.x, hs.y));
  let lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let st = (hi - lo) / 4.0;
  var y = lo + st * 0.5;
  var v: f32 = 0.0;
  for (var i = 0; i < 4; i = i + 1) {
    let g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
    v = v + mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
    y = y + st;
  }
  return v;
}

fn notch_cut(d: f32, p: vec2<f32>, r: vec4<f32>, pad: vec4<f32>) -> f32 {
  if (pad.z <= 0.0) { return d; }
  let b = pad.z - length(p - vec2<f32>(r.x + r.z * 0.5, r.y + pad.y));
  let f = max(pad.w, 0.0);
  let uu = max(vec2<f32>(f + d, f + b), vec2<f32>(0.0));
  return min(-f, max(d, b)) + length(uu);
}

fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}

struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};

fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}

fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  let rmin = min(rate.x, rate.y);
  let mips = max(u.img_mips, 1);
  let L = select(0, min(i32(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1), mips > 1 && rmin > 2.0);
  let msz = vec2<f32>(textureDimensions(u_img, L));
  let s = vec2<f32>(length(dudx * msz), length(dudy * msz));
  if (max(s.x, s.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0));
  let cy = mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0));
  var c = vec4<f32>(0.0);
  let lv = f32(L);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), lv) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
  var v_p = in.v_packed;
  let fade_mask = select(floor(in.v_packed.y / 32.0), 0.0, SHORT_CLIP);
  if (!SHORT_CLIP) {
    v_p.y = v_p.y - fade_mask * 32.0;
  }

  let at_p = in.pos.xy / u.scale + u.origin;
  let axis_aligned = all(in.v_rot.xy == vec2<f32>(0.0));
  let screen_px = in.pos.xy + u.origin * u.scale;
  let local_px = screen_px - in.v_rot.zw;
  let size_px = in.v_rect.zw * u.scale;
  var p = at_p;
  var cp = at_p;
  var dpdx_p = vec2<f32>(1.0 / u.scale, 0.0);
  var dpdy_p = vec2<f32>(0.0, 1.0 / u.scale);
  if (!SHORT_CLIP) {
    let rl = dot(in.v_rot.xy, in.v_rot.xy);
    if (rl > 0.5) {
      let cs = select(in.v_rot.xy, in.v_rot.xy * 0.5, rl > 2.0);
      let d = at_p - in.v_rot.zw;
      p = in.v_rot.zw + vec2<f32>(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = select(p, at_p, rl > 2.0);
      dpdx_p = vec2<f32>(cs.x, -cs.y) / u.scale;
      dpdy_p = vec2<f32>(cs.y, cs.x) / u.scale;
    }
  }

  // Where cp is the pixel itself: in pixels against the clips' edges quantized (mb_qpx), so a pixel moved whole pixels
  // with them is cut and covered the same.
  let rl_c = dot(in.v_rot.xy, in.v_rot.xy);
  let px_clip = SHORT_CLIP || rl_c <= 0.5 || rl_c > 2.0;
  if (px_clip) {
    let cq = mb_qpx4(in.v_clip, u.scale);
    if (screen_px.x < cq.x || screen_px.y < cq.y || screen_px.x > cq.z || screen_px.y > cq.w) {
      discard;
    }
  } else if (cp.x < in.v_clip.x || cp.y < in.v_clip.y || cp.x > in.v_clip.z || cp.y > in.v_clip.w) {
    discard;
  }
  var cover: f32 = 1.0;
  if (!SHORT_CLIP) {
    let sm0 = unpack2x16snorm(in.v_rs_ors.x);
    let sm1 = unpack2x16snorm(in.v_rs_ors.y);
    let sm2 = unpack2x16snorm(in.v_rs_ors.z);
    let sm3 = unpack2x16snorm(in.v_rs_ors.w);
    let v_rs = vec4<f32>(sm0.x, sm1.x, sm2.x, sm3.x);
    let v_ors = vec4<f32>(sm0.y, sm1.y, sm2.y, sm3.y);
    if (max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0) {
      cover = select(clip_cover(cp, in.v_rclip, in.v_rc, v_rs, u.scale), clip_cover_px(screen_px, mb_qpx4(in.v_rclip, u.scale), in.v_rc, v_rs, u.scale), px_clip);
      if (cover <= 0.0) { discard; }
    }
    let orc_pos = max(max(in.v_orc.x, in.v_orc.y), max(in.v_orc.z, in.v_orc.w)) > 0.0;
    let orc_neg = !orc_pos && (min(min(in.v_orc.x, in.v_orc.y), min(in.v_orc.z, in.v_orc.w)) < 0.0);
    if ((ONE_KIND < 0 || ONE_KIND == 4) && orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      let oq = mb_qpx4(in.v_oclip, u.scale);
      let from_c = select(cp - 0.5 * (in.v_oclip.xy + in.v_oclip.zw), (screen_px - 0.5 * (oq.xy + oq.zw)) / u.scale, px_clip);
      let core_r = -in.v_orc.x;
      let band_w = max(core_r * (-v_ors.x), 1.0 / u.scale);
      let t = clamp((length(from_c) - core_r) / band_w, 0.0, 1.0);
      var cov = t * t * (3.0 - 2.0 * t);
      if (t > 0.0 && t < 1.0) {
        let px = at_p * u.scale;
        let guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
        cov = cov + mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
      cover = cover * cov;
      if (cover <= 0.0) { discard; }
    } else if (orc_pos || orc_neg) {
      let oc = select(clip_cover(cp, in.v_oclip, select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale),
          clip_cover_px(screen_px, mb_qpx4(in.v_oclip, u.scale), select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale), px_clip);
      cover = cover * select(1.0 - oc, oc, orc_pos);
      if (cover <= 0.0) { discard; }
    }
  }

  let kind = select(i32(floor(v_p.y + 0.5)), ONE_KIND, ONE_KIND >= 0);
  if (!SHORT_CLIP) {
    var ramp = clamp(in.v_ramp, vec4<f32>(0.0), vec4<f32>(1.0));
    let fm = i32(fade_mask);
    let eased = vec4<bool>((fm & 1) != 0, (fm & 2) != 0, (fm & 4) != 0, (fm & 8) != 0);
    var in_smooth = false;
    if (any(eased)) {
      in_smooth = any(select(vec4<f32>(1.0), ramp, eased) < vec4<f32>(1.0));
      let rq = vec4<f32>(1.0) - ramp;
      ramp = select(ramp, vec4<f32>(1.0) - rq * rq * rq * (vec4<f32>(4.0) - 3.0 * rq), eased);
    }
    var fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
    if (fade_r <= 0.0) { discard; }
    let dk = i32(floor(v_p.y + 0.5));
    if (in_smooth && (dk == 0 || dk == 4)) {
      let px = at_p * u.scale;
      let guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
      fade_r = fade_r + mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    cover = cover * fade_r;
    if (cover <= 0.0) { discard; }
  }

  let col = in.v_color;
  var o = vec4<f32>(0.0);

  if (kind == 1 || kind == 3 || kind == 11) {
    let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
    let r0 = in.v_rect.xy * u.scale;
    let r0i = floor(r0 + vec2<f32>(0.5));
    let exact = (v_p.x == 0.0) && (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
    let local_glyph = u.opt_f.y > 0.0 && axis_aligned && (kind == 1 || kind == 3);
    let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, local_glyph) * in.v_c2.zw,
        floor(select(p * u.scale, screen_px, local_glyph) - r0i) + vec2<f32>(0.5), exact);
    let layer = max(floor(in.v_c2.y / ${yt}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${yt}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${yt}.0;
    let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
    if (kind == 1 && i32(floor(v_p.y + 0.5)) == 1 && v_p.w > 0.5) {
      let gt = clamp(select((p.x - in.v_rect.x) / max(in.v_rect.z, 1e-6), local_px.x / max(size_px.x, 1e-6), local_glyph), 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      o = mix(c0, c1, gt) * t.a;
      return o * cover;
    }
    if ((kind == 11 || i32(floor(v_p.y + 0.5)) == 11) && in.v_pad.w == 0.0 && (in.v_pad.y != 0.0 || in.v_pad.z != 0.0)) {
      let guv = (p - in.v_rect.xy) / max(in.v_rect.zw, vec2<f32>(1e-6));
      let gt = clamp(in.v_pad.x + guv.x * in.v_pad.y + guv.y * in.v_pad.z, 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      var gf = mix(c0, c1, gt);
      let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
      o = vec4<f32>(gfrgb, gf.a) * t.a;
      return o * cover;
    }
    var tc = t;
    if (kind == 3 && (i32(u.opt_f.z + 0.5) & 1) != 0) {
      tc = mb_srgb_premul_to_p3(tc);
    }
    if (kind == 3 && v_p.w > 0.0) {
      tc = vec4<f32>(mix(tc.rgb, vec3<f32>(dot(tc.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), tc.a);
    }
    o = select(tc * col.a, vec4<f32>(col.rgb, 1.0) * (t.a * col.a), kind == 1 || kind == 11);
    return o * cover;
  }

  let hs = in.v_rect.zw * 0.5;
  let c = in.v_rect.xy + hs;
  let band = 1.0 + 2.0 / u.scale + select(max(v_p.z, 0.0), max(v_p.w, 0.5), kind == 2);
  let local_q = select(p - c, local_px / u.scale - hs,
      axis_aligned && (kind == 4 || (u.opt_f.y > 0.0 && (kind == 0 || kind == 2))));
  let rad = mb_corner_of(local_q, in.v_rr);
  var d = mb_sd_box(local_q, hs, rad, band);

  if (!SHORT_CLIP && kind == 0 && in.v_pad.w >= 0.0) {
    d = notch_cut(d, p, in.v_rect, in.v_pad);
  }

  if (ONE_KIND == 4) {
    let uv = in.v_c2.xy + clamp(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, axis_aligned), vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let extent = max(select(in.v_rect.zw, size_px, axis_aligned), vec2<f32>(1e-6));
    let dudx = select(dpdx_p, vec2<f32>(1.0, 0.0), axis_aligned) / extent * in.v_c2.zw;
    let dudy = select(dpdy_p, vec2<f32>(0.0, 1.0), axis_aligned) / extent * in.v_c2.zw;
    var pic = mb_sample_pic(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    if (in.v_pad.z >= -0.5) {
      pic = mb_convert_ext_tex(pic, u.opt_f.z);
    }
    var edge = clamp(0.5 - d * u.scale, 0.0, 1.0);
    if (in.v_pad.z > 0.5) {
      let size = in.v_rect.zw / in.v_c2.zw;
      let lo = in.v_rect.xy - in.v_c2.xy * size;
      let hi = lo + size;
      var a = lo - p;
      var b = p - hi;
      if (axis_aligned) {
        a = -in.v_c2.xy * size - local_px / u.scale;
        b = local_px / u.scale - (vec2<f32>(1.0) - in.v_c2.xy) * size;
      }
      if (in.v_c2.x >= 0.0) { a.x = -1e9; }
      if (in.v_c2.y >= 0.0) { a.y = -1e9; }
      if (in.v_c2.x + in.v_c2.z <= 1.0) { b.x = -1e9; }
      if (in.v_c2.y + in.v_c2.w <= 1.0) { b.y = -1e9; }
      let q = max(a, b);
      let pd = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
      pic = pic * (in.v_pad.w * clamp(0.5 - pd * u.scale, 0.0, 1.0));
      pic = pic + vec4<f32>(col.rgb * in.v_pad.y, in.v_pad.y) * (1.0 - pic.a);
      if (in.v_pad.x < 0.5 && max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) <= 0.0 &&
          max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0 &&
          select(all(in.v_rclip.xy >= in.v_rect.xy) && all(in.v_rclip.zw <= in.v_rect.xy + in.v_rect.zw),
              // (in pixels as its rect_px, the clip quantized: damage span_shift.pion span_pic_inside)
              all(mb_qpx4(in.v_rclip, u.scale).xy >= in.v_rot.zw) && all(mb_qpx4(in.v_rclip, u.scale).zw - in.v_rot.zw <= size_px),
              axis_aligned)) {
        edge = 1.0;
      }
    } else if (in.v_pad.z < -0.5) {
      pic = vec4<f32>(col.rgb * pic.a, pic.a);
    } else if (v_p.z > 0.0) {
      let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
      let bc = vec4<f32>(col.rgb, 1.0) * in.v_pad.y;
      pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
    } else {
      pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    }
    if (v_p.w > 0.0) {
      pic = vec4<f32>(mix(pic.rgb, vec3<f32>(dot(pic.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
    let p3_dither = (i32(u.opt_f.z + 0.5) & 1) != 0;
    if (in.v_c2.x < -0.5) {
      let q = local_q - in.v_c2.yz;
      let hh = max(hs - vec2<f32>(in.v_c2.w), vec2<f32>(0.0));
      let r0 = mb_corner_of(q, in.v_rr);
      let hr_abs = max(abs(r0) - in.v_c2.w, 0.0);
      let hr = select(hr_abs, -hr_abs, r0 < 0.0);
      let inb = clamp(0.5 - d * u.scale, 0.0, 1.0);
      // Branch, not select(): WGSL select() evaluates both sides, so blur 0 would run mb_shadow's Gaussian loop
      // with sigma 0 (division by zero) for nothing; the other four renderers short-circuit with ?:
      var sa: f32;
      if (v_p.w > 0.0) {
        sa = inb * (1.0 - mb_shadow(q, hh, hr, v_p.w));
      } else {
        sa = max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u.scale, 0.0, 1.0), 0.0);
      }
      var eff_a = col.a * sa;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
      o = vec4<f32>(col.rgb, 1.0) * eff_a;
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    var eff_a = col.a * a;
    if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
    o = vec4<f32>(col.rgb, 1.0) * eff_a;
    return o * cover;
  }

  let a = clamp(0.5 - d * u.scale, 0.0, 1.0);
  if (kind == 16 && i32(floor(v_p.y + 0.5)) == 16) {
    let gd = in.v_pad.yz / max(length(in.v_pad.yz), 1e-6);
    let gt = clamp(dot(p - c, gd) / max(abs(in.v_rect.z * gd.x) + abs(in.v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
    let gf = mix(vec4<f32>(col.rgb, 1.0) * col.a, vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a, gt);
    let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
    o = vec4<f32>(gfrgb, gf.a) * a;
    return o * cover;
  }

  var fill = vec4<f32>(col.rgb, 1.0) * col.a;
  if (v_p.z > 0.0) {
    let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
    if (in.v_c2.a < 0.0) {
      let ra = min(-in.v_c2.a, 1.0);
      let denom = 1.0 - a * (1.0 - inner) * cover * ra;
      if (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) {
        o = fill * min((a * inner) / denom, 1.0 / cover);
      } else {
        o = vec4<f32>(0.0);
      }
      return o * cover;
    }
    let bc = vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a;
    fill = mix(bc, fill, inner);
  }
  o = fill * a;
  return o * cover;
}
`,yn=`
override ONE_KIND: i32 = -1;
override SHORT_CLIP: bool = false;

struct FrameUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  glight: vec2<f32>,
  gb: vec4<f32>,
  map: vec4<f32>,
  uvc: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<i32>,
  shape: array<vec4<f32>, 8>,
  rad: array<vec4<f32>, 8>,
  ad_box: array<vec4<f32>, 16>,
};

struct Inst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  pad: vec4<f32>,
  rc: vec4<f32>,
  rs: vec4<f32>,
  rot: vec4<f32>,
  rr: vec4<f32>,
  oclip: vec4<f32>,
  orc: vec4<f32>,
  ors: vec4<f32>,
  fade: vec4<f32>,
  fadex: vec4<f32>,
  rclip: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: FrameUniforms;
@group(0) @binding(1) var<storage, read> insts: array<Inst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;

@group(1) @binding(0) var u_img: texture_2d<f32>;
@group(1) @binding(1) var s_img: sampler;

@group(2) @binding(0) var u_bd: texture_2d<f32>;
@group(2) @binding(1) var u_ad: texture_2d<f32>;

fn mb_luma_weights(gf: f32) -> vec3<f32> {
  return select(vec3<f32>(0.2126, 0.7152, 0.0722), vec3<f32>(0.2289746, 0.6917385, 0.0792869), (i32(gf + 0.5) & 1) != 0);
}
fn mb_srgb_to_lin_1(v: f32) -> f32 {
  return select(pow(max((v + 0.055) / 1.055, 0.0), 2.4), v / 12.92, v <= 0.04045);
}
fn mb_lin_to_srgb_1(v: f32) -> f32 {
  let x = clamp(v, 0.0, 1.0);
  return select(1.055 * pow(x, 1.0 / 2.4) - 0.055, x * 12.92, x <= 0.0031308);
}
fn mb_srgb_to_p3(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let p = vec3<f32>(
    0.8224619687 * l.r + 0.1775380313 * l.g,
    0.0331941989 * l.r + 0.9668058011 * l.g,
    0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
}
fn mb_srgb_premul_to_p3(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_srgb_to_p3(unp) * p.a, p.a);
}
fn mb_p3_to_srgb(c: vec3<f32>) -> vec3<f32> {
  let l = vec3<f32>(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
  let s = vec3<f32>(
    1.2249401763 * l.r - 0.2249401763 * l.g,
    -0.0420569547 * l.r + 1.0420569547 * l.g,
    -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b
  );
  return vec3<f32>(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
}
fn mb_p3_premul_to_srgb(p: vec4<f32>) -> vec4<f32> {
  if (p.a <= 1e-5) { return p; }
  let unp = clamp(p.rgb / p.a, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(mb_p3_to_srgb(unp) * p.a, p.a);
}
fn mb_convert_ext_tex(pic: vec4<f32>, gf_f: f32) -> vec4<f32> {
  let gf = i32(gf_f + 0.5);
  if ((gf & 2) != 0) { return mb_p3_premul_to_srgb(pic); }
  if ((gf & 4) != 0) { return mb_srgb_premul_to_p3(pic); }
  return pic;
}
@group(2) @binding(2) var u_veil: texture_2d<f32>;
@group(2) @binding(3) var s_bd: sampler;

fn backdrop4(p: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(u_bd, s_bd, clamp(p * u.map.xy + u.map.zw, u.uvc.xy, u.uvc.zw), 0.0);
}
fn backdrop(p: vec2<f32>) -> vec3<f32> { return backdrop4(p).rgb; }
fn luma(c: vec3<f32>) -> f32 { return dot(c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn mb_ink_luma(c: vec3<f32>) -> f32 { return dot(c * c, vec3<f32>(0.2126, 0.7152, 0.0722)); }
fn mb_srgb_to_lin(c: f32) -> f32 {
  return select(pow(max((c + 0.055) / 1.055, 0.0), 2.4), c / 12.92, c <= 0.04045);
}
fn mb_wcag_luma(c: vec3<f32>) -> f32 {
  return 0.2126 * mb_srgb_to_lin(c.r) + 0.7152 * mb_srgb_to_lin(c.g) + 0.0722 * mb_srgb_to_lin(c.b);
}
fn mb_lin_to_srgb(y_in: f32) -> f32 {
  let y = clamp(y_in, 0.0, 1.0);
  return select(1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055, 12.92 * y, y <= 0.0031308);
}
fn mb_bare_half(v: f32) -> vec2<f32> {
  let w = floor(v / 4096.0);
  return vec2<f32>(w, v - w * 4096.0);
}
fn mb_backdrop_wcag_range(c: vec2<f32>, h: vec2<f32>) -> vec3<f32> {
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0; var mx2: f32 = -1.0;
  var mn1: f32 = 2.0; var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let y = mb_wcag_luma(backdrop(vec2<f32>(px, py)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  return vec3<f32>((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
}
fn mb_bare_ink_for(rgb: vec3<f32>, Lbg: f32) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  if (ch > 0.08) { return rgb; }
  let origL = luma(rgb);
  let origY = mb_wcag_luma(rgb);
  let tgt = 4.65;
  var out_c: f32 = 0.0;
  if (Lbg >= 0.1792) {
    let pref = select(clamp(1.0 - origL, 0.02, 0.45), origL, origL < 0.5);
    let y_pref = select(mb_srgb_to_lin(pref), origY, origL < 0.5);
    let y_max = max(0.0, (Lbg + 0.05) / tgt - 0.05);
    if (origL < 0.5 && origY <= y_max) { return rgb; }
    out_c = mb_lin_to_srgb(min(y_pref, y_max));
  } else {
    let pref = select(clamp(1.06 - origL, 0.55, 0.98), origL, origL >= 0.5);
    let y_pref = select(mb_srgb_to_lin(pref), origY, origL >= 0.5);
    let y_min = min(1.0, tgt * (Lbg + 0.05) - 0.05);
    if (origL >= 0.5 && origY >= y_min) { return rgb; }
    out_c = mb_lin_to_srgb(max(y_pref, y_min));
  }
  return vec3<f32>(out_c);
}
fn mb_bare_adaptive_ink_at(rgb: vec3<f32>, ac: vec2<f32>, h: vec2<f32>) -> vec3<f32> {
  return mb_bare_ink_for(rgb, mb_backdrop_wcag_range(ac, max(h, vec2<f32>(1.0))).x);
}
fn mb_bare_ink_held(rgb: vec3<f32>, ac: vec2<f32>, h: vec2<f32>, st: vec4<f32>) -> vec3<f32> {
  if (st.a < 0.5) { return mb_bare_adaptive_ink_at(rgb, ac, h); }
  let bg = mb_backdrop_wcag_range(ac, max(h, vec2<f32>(1.0))).x;
  return mix(mb_bare_ink_for(rgb, min(bg, 0.1791)), mb_bare_ink_for(rgb, max(bg, 0.1792)), st.g);
}
fn mb_bare_state(pz: f32) -> vec4<f32> {
  if (pz < 0.0) { return textureLoad(u_veil, vec2<i32>(i32(-pz + 0.5) - 1, 0), 0); }
  return vec4<f32>(0.0);
}
fn mb_backdrop_luma_rect(c: vec2<f32>, h: vec2<f32>, hole_y: f32) -> f32 {
  var sum: f32 = 0.0;
  var mx1: f32 = -1.0; var mx2: f32 = -1.0;
  var mn1: f32 = 2.0; var mn2: f32 = 2.0;
  for (var iy = -1; iy <= 1; iy = iy + 1) {
    let py = c.y + f32(iy) * (h.y * 0.60);
    for (var ix = -2; ix <= 2; ix = ix + 1) {
      let px = c.x + f32(ix) * (h.x * 0.38);
      let smp = backdrop4(vec2<f32>(px, py));
      let a = select(1.0, clamp(smp.a, 0.0, 1.0), u.opt_f.x > 0.5);
      let y = mb_ink_luma(clamp(smp.rgb + vec3<f32>((1.0 - a) * hole_y), vec3<f32>(0.0), vec3<f32>(1.0)));
      sum = sum + y;
      if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
      if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
    }
  }
  return (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
}
fn mb_unpack16(rg: vec2<f32>) -> f32 {
  let hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
  let lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
  return (hi * 256.0 + lo) / 65535.0;
}
fn ad_sample_ink(ac: vec2<f32>, self_c: vec2<f32>, fallback_r: f32, prefer_dark: bool) -> vec4<f32> {
  let ad_n = u.opt_i.y;
  let ad_cur = u.opt_i.z;
  if (ad_n > 0) {
    var best: i32 = -1;
    var best_score: i32 = -1;
    var best_d: f32 = 1e9;
    var best_px = vec4<f32>(0.0);
    for (var i = 0; i < 16; i = i + 1) {
      if (i >= ad_n) { break; }
      let box = u.ad_box[i];
      let d = length(ac - box.xy);
      if (d <= 2.0) {
        let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
        let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
        let slot_dark = (code >= 48 && code <= 95);
        let in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
        let in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
        let in_cur = ((ad_cur & (1 << u32(i))) != 0);
        let score = select(select(0, 4, in_box), 8, in_strict) + select(0, 2, in_cur) + select(0, 1, slot_dark == prefer_dark);
        if (score > best_score || (score == best_score && d < best_d)) {
          best = i; best_score = score; best_d = d; best_px = px;
        }
      }
    }
    if (best < 0) {
      best_score = -1;
      best_d = 1e9;
      for (var i = 0; i < 16; i = i + 1) {
        if (i >= ad_n) { break; }
        let box = u.ad_box[i];
        let diff = abs(ac - box.xy);
        if (diff.x <= box.z + 2.0 && diff.y <= box.w + 2.0) {
          let d = length(diff);
          let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
          let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          let slot_dark = (code >= 48 && code <= 95);
          let in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
          let in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
          let in_cur = ((ad_cur & (1 << u32(i))) != 0);
          let score = select(select(0, 4, in_box), 8, in_strict) + select(0, 2, in_cur) + select(0, 1, slot_dark == prefer_dark);
          if (score > best_score || (score == best_score && d < best_d)) {
            best = i; best_score = score; best_d = d; best_px = px;
          }
        }
      }
    }
    if (best >= 0) {
      return vec4<f32>(mb_unpack16(best_px.rg), best_px.a, best_px.b, 1.0);
    }
  }
  let bgL = mb_backdrop_luma_rect(ac, vec2<f32>(max(fallback_r, 1.0)), select(1.0, 0.0, prefer_dark));
  let fbLatch = select(0.0, 64.0 / 255.0, prefer_dark);
  return vec4<f32>(1.0 - smoothstep(0.06, 0.34, bgL), bgL, fbLatch, 0.0);
}
fn mb_adaptive_ink_at(rgb: vec3<f32>, ac: vec2<f32>, fallback_r: f32, rect: vec4<f32>) -> vec3<f32> {
  let ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
  let origL = luma(rgb);
  if (ch > 0.08) { return rgb; }
  let cap = ad_sample_ink(ac, rect.xy + rect.zw * 0.5, fallback_r, origL >= 0.5);
  let capsuleDarkT = cap.x;
  let capsuleBgL = cap.y;
  let capsuleLatch = cap.z;
  let code = i32(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
  if (origL >= 0.5) {
    if (cap.w < 0.5) { return rgb; }
    if (code < 48 || code > 95) { return rgb; }
    let liftW = smoothstep(0.03, 0.08, capsuleBgL);
    return mix(rgb, max(rgb, vec3<f32>(0.95)), liftW);
  }
  if (code >= 160) {
    let inkT = smoothstep(0.0, 1.0, capsuleDarkT);
    let lightL = clamp(1.06 - origL, 0.68, 0.98);
    return mix(rgb, vec3<f32>(lightL), inkT);
  }
  if (origL > 0.16) {
    let darkT = smoothstep(0.0, 1.0, capsuleDarkT);
    return mix(rgb, min(rgb, vec3<f32>(0.20)), darkT);
  }
  return rgb;
}
fn ad_sample(ac: vec2<f32>, fallback_r: f32, is_dark_glass: bool, tint_a: f32) -> vec2<f32> {
  let ad_n = u.opt_i.y;
  if (ad_n > 0) {
    var best: i32 = -1;
    var best_d: f32 = 1e9;
    var best_px = vec4<f32>(0.0);
    for (var i = 0; i < 16; i = i + 1) {
      if (i >= ad_n) { break; }
      let d = length(ac - u.ad_box[i].xy);
      if (d <= 2.0 && d < best_d) {
        let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
        let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
        let slot_dark = (code >= 48 && code <= 95);
        if (slot_dark != is_dark_glass) { continue; }
        best = i; best_d = d; best_px = px;
      }
    }
    if (best < 0) {
      best_d = 1e9;
      for (var i = 0; i < 16; i = i + 1) {
        if (i >= ad_n) { break; }
        let diff = abs(ac - u.ad_box[i].xy);
        if (diff.x <= u.ad_box[i].z + 2.0 && diff.y <= u.ad_box[i].w + 2.0) {
          let d = length(diff);
          if (d < best_d) {
            let px = textureLoad(u_ad, vec2<i32>(i, 0), 0);
            let code = i32(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
            let slot_dark = (code >= 48 && code <= 95);
            if (slot_dark != is_dark_glass) { continue; }
            best = i; best_d = d; best_px = px;
          }
        }
      }
    }
    if (best >= 0) {
      return vec2<f32>(mb_unpack16(best_px.rg), 1.0);
    }
  }
  let bgL = mb_backdrop_luma_rect(ac, vec2<f32>(max(fallback_r, 1.0)), select(1.0, 0.0, is_dark_glass));
  let baseDens = mix(0.404, tint_a, smoothstep(0.405, 0.46, tint_a));
  let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
  if (is_dark_glass) { return vec2<f32>(smoothstep(0.08, 0.42, bgL) * (1.0 - extra), 0.0); }
  let c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
  let effBgL = c_eq * c_eq;
  return vec2<f32>((1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra), 0.0);
}

struct VsOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rot: vec4<f32>,
  @location(1) @interpolate(flat) v_rect: vec4<f32>,
  @location(2) @interpolate(flat) v_packed: vec4<f32>,
  @location(3) @interpolate(flat) v_color: vec4<f32>,
  @location(4) @interpolate(flat) v_c2: vec4<f32>,
  @location(5) @interpolate(flat) v_clip: vec4<f32>,
  @location(6) @interpolate(flat) v_pad: vec4<f32>,
  @location(7) @interpolate(flat) v_rc: vec4<f32>,
  @location(8) @interpolate(flat) v_rr: vec4<f32>,
  @location(9) @interpolate(flat) v_oclip: vec4<f32>,
  @location(10) @interpolate(flat) v_orc: vec4<f32>,
  @location(11) @interpolate(flat) v_rs_ors: vec4<u32>,
  @location(12) @interpolate(flat) v_rclip: vec4<f32>,
  @location(13) v_ramp: vec4<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> VsOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  let corner = corners[vid];
  let inst = insts[inst_i];
  let a_rect = inst.rect;
  let a_p = inst.p;
  let a_color = inst.color;
  let a_c2 = inst.c2;
  let a_clip = inst.clip;
  let a_pad = inst.pad;
  let a_rc = inst.rc;
  let a_rs = inst.rs;
  let a_rot = inst.rot;
  let a_rr = inst.rr;
  let a_oclip = inst.oclip;
  let a_orc = inst.orc;
  let a_ors = inst.ors;
  let a_fade = inst.fade;
  let a_fadex = inst.fadex;
  let a_rclip = inst.rclip;

  let kind = i32(floor(a_p.y + 0.5));
  let merged_liquid = (kind == 6) && (a_pad.w > 0.0);
  let tail_05 = (kind == 0 || kind == 5) && (a_pad.w < -0.5) && (a_pad.y == 0.0) && (a_pad.z == 0.0);
  var grow: f32 = 0.0;
  if (kind == 2) {
    grow = a_p.w * 3.0 + select(2.0, 14.0, a_pad.x <= -2.5);
  } else if (kind == 6 && a_pad.w <= 0.0) {
    grow = select(select(2.0, 9.0, a_pad.w < -0.5), 14.0, a_pad.w <= -2.5);
  } else if (tail_05) {
    grow = select(9.0, 14.0, a_pad.w <= -2.5);
  } else if (kind == 0 || kind == 4 || kind == 5 || kind == 8 || kind == 9 || kind == 16) {
    grow = 1.0;
  }
  var pos = a_rect.xy - vec2<f32>(grow) + corner * (a_rect.zw + vec2<f32>(2.0 * grow));
  if (merged_liquid) {
    pos = mix(u.gb.xy, u.gb.zw, corner);
  }
  var at = pos;
  // The unused pivot carries the pixel origin (a 64th of a pixel, mb_qpx), rounded before fragment subtraction.
  var vrot = vec4<f32>(0.0, 0.0, select(a_rect.xy * u.scale, vec2<f32>(mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale)), kind != 17 && !merged_liquid));
  var pw: f32 = 1.0;
  var pq = vec2<f32>(0.0);
  if (kind == 17) {
    if (vid == 0u) {
      at = a_rot.xy;
      pw = max(a_fade.x, 1e-4);
    } else if (vid == 1u || vid == 4u) {
      at = a_rot.zw;
      pw = max(a_fade.y, 1e-4);
    } else if (vid == 2u || vid == 3u) {
      at = a_rr.xy;
      pw = max(a_fade.z, 1e-4);
    } else {
      at = a_rr.zw;
      pw = max(a_fade.w, 1e-4);
    }
    let lpad = max(a_pad.y, 0.0);
    pq = vec2<f32>(-lpad, -lpad) + corner * (a_p.zw + vec2<f32>(2.0 * lpad));
  } else if (a_rot.x != 0.0) {
    let cs = cos(a_rot.x);
    let sn = sin(a_rot.x);
    let d = pos - a_rot.yz;
    at = a_rot.yz + vec2<f32>(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
    let k = select(1.0, 2.0, a_rot.w > 0.5);
    vrot = vec4<f32>(cs * k, sn * k, a_rot.y, a_rot.z);
  }
  let rel = at - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var rc = a_rc;
  var orc = a_orc;
  var off_clip = false;
  if (a_rot.x == 0.0 && kind != 17 && !merged_liquid) {
    let p0 = a_rect.xy - vec2<f32>(grow);
    let p1 = a_rect.xy + a_rect.zw + vec2<f32>(grow);
    let qlo = min(p0, p1);
    let qhi = max(p0, p1);
    // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
    let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
    let rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
    let r_hi = max(a_rclip.zw, a_rclip.xy);
    if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
        qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
        qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
        (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
      off_clip = true;
    } else {
      if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
          qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
          qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
        let lim = rc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_rs)) + vec4<f32>(1.0);
        if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) { rc.x = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) { rc.y = 0.0; }
        if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) { rc.z = 0.0; }
        if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) { rc.w = 0.0; }
      }
      if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
          max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
          qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
          qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
        let olim = orc * mix(vec4<f32>(1.75), vec4<f32>(1.25), step(vec4<f32>(1.0), a_ors)) + vec4<f32>(1.0);
        if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) { orc.x = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) { orc.y = 0.0; }
        if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) { orc.z = 0.0; }
        if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) { orc.w = 0.0; }
      }
    }
  }

  var out: VsOut;
  out.pos = select(vec4<f32>(ndc * pw, 0.0, pw), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rot = vrot;
  var vp = a_p;
  var vpad = a_pad;
  var vrr = a_rr;
  var vcol = a_color;
  if (kind == 1) { vp.w = a_p.x; }
  if (kind == 1 || kind == 3 || kind == 7 || kind == 11) { vp.x = a_rot.x; }
  if (kind == 4 && a_pad.z > 0.5) { vpad.x = a_rot.w; }
  if (vid == 0u || vid == 3u) {
    if ((ONE_KIND < 0 || ONE_KIND == 7) && kind == 7) {
      // Branch, not select(): both inks read the backdrop, and select() would read it for the unused one too
      var rgb7: vec3<f32>;
      if (a_pad.w < 0.0) {
        rgb7 = mb_bare_ink_held(a_color.rgb, a_pad.yz, mb_bare_half(-a_pad.w), mb_bare_state(a_p.z));
      } else {
        rgb7 = mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
      }
      vcol = vec4<f32>(rgb7, a_color.a);
    } else if ((ONE_KIND < 0 || ONE_KIND == 10 || ONE_KIND == 11 || ONE_KIND == 18) && (kind == 10 || kind == 11 || kind == 18)) {
      if (a_pad.w > 0.0) {
        vcol = vec4<f32>(mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect), a_color.a);
      } else if (a_pad.w < 0.0) {
        let off = select(vec2<f32>(0.0), a_p.zw, kind == 11 || kind == 18);
        vcol = vec4<f32>(mb_bare_adaptive_ink_at(a_color.rgb, a_rect.xy + a_rect.zw * 0.5 + off, vec2<f32>(max(-a_pad.w * 0.5, 1.0))), a_color.a);
      }
    } else if ((ONE_KIND < 0 || ONE_KIND == 0) && kind == 0 && a_pad.w < 0.0 && !tail_05) {
      var col0 = a_color;
      let ch = max(max(col0.r, col0.g), col0.b) - min(min(col0.r, col0.g), col0.b);
      let cap = ad_sample_ink(a_pad.yz, a_rect.xy + a_rect.zw * 0.5, -a_pad.w * 0.5, false);
      let code = i32(floor(clamp(cap.z, 0.0, 1.0) * 255.0 + 0.5));
      let darkT = select(0.0, cap.x, code >= 160);
      if (ch <= 0.08 && luma(col0.rgb) < 0.5) {
        col0 = vec4<f32>(mix(col0.rgb, vec3<f32>(1.0), darkT), mix(col0.a, select(min(col0.a * 1.45, 0.28), col0.a, col0.a >= 0.75), darkT));
      } else if (ch > 0.08 && luma(col0.rgb) < 0.35) {
        col0 = vec4<f32>(mix(col0.rgb, min(col0.rgb * 1.65 + vec3<f32>(0.28, 0.20, 0.18), vec3<f32>(1.0)), darkT), mix(col0.a, select(min(col0.a * 1.45, 0.36), col0.a, col0.a >= 0.75), darkT));
      }
      vcol = col0;
    } else if ((ONE_KIND < 0 || ONE_KIND == 6 || ONE_KIND == 13 || ONE_KIND == 20) && kind == 6 && a_c2.z < -0.5) {
      if (smoothstep(0.105, 0.305, a_color.a) > 0.0) {
        let is_dark_v = (luma(a_color.rgb) < 0.35);
        let merged_v = (ONE_KIND < 0 || ONE_KIND == 6) && (a_pad.w > 0.0);
        let ac = select(a_rect.xy + a_rect.zw * 0.5, (u.gb.xy + u.gb.zw) * 0.5, merged_v);
        let ar = select(max(min(a_rect.z, a_rect.w) * 0.5, 1.0), max(min(u.gb.z - u.gb.x, u.gb.w - u.gb.y) * 0.5, 1.0), merged_v) * 0.5;
        let ad = ad_sample(ac, ar, is_dark_v, a_color.a);
        vpad.x = ad.x;
        vp.y = 6.0 + ad.y * 0.25;
      }
    }
  }
  let fade_mask = select(0.0, 1.0, a_fadex.y < 0.0) + select(0.0, 2.0, a_fade.y < 0.0)
                + select(0.0, 4.0, a_fadex.w < 0.0) + select(0.0, 8.0, a_fade.w < 0.0);
  vp.y = vp.y + fade_mask * 32.0;

  out.v_rect = a_rect;
  out.v_packed = vp;
  out.v_color = vcol;
  out.v_c2 = a_c2;
  out.v_clip = a_clip;
  out.v_pad = vpad;
  out.v_rc = rc;
  out.v_oclip = a_oclip;
  out.v_orc = orc;
  out.v_rs_ors = vec4<u32>(
    pack2x16snorm(vec2<f32>(a_rs.x, a_ors.x)),
    pack2x16snorm(vec2<f32>(a_rs.y, a_ors.y)),
    pack2x16snorm(vec2<f32>(a_rs.z, a_ors.z)),
    pack2x16snorm(vec2<f32>(a_rs.w, a_ors.w))
  );
  out.v_rclip = a_rclip;
  if (kind == 17) {
    out.v_rr = a_fadex;
    out.v_ramp = vec4<f32>(pq, 0.0, 0.0);
  } else {
    out.v_rr = vrr;
    let cq = select(pos, at, a_rot.w > 0.5);
    out.v_ramp = vec4<f32>(
      select(2.0, (cq.x - a_fadex.x) / abs(a_fadex.y), a_fadex.y != 0.0),
      select(2.0, (cq.y - a_fade.x) / abs(a_fade.y), a_fade.y != 0.0),
      select(2.0, (a_fadex.z - cq.x) / abs(a_fadex.w), a_fadex.w != 0.0),
      select(2.0, (a_fade.z - cq.y) / abs(a_fade.w), a_fade.w != 0.0)
    );
  }
  return out;
}

fn mb_smoothness(r: f32, room: f32) -> f32 {
  if (r <= 0.0) { return 0.0; }
  return clamp((room - r) / (0.25 * r), 0.0, 1.0);
}

fn mb_capsule_room(ha: f32, rr: f32) -> f32 {
  return min((ha - rr) / (0.4 * rr), 1.0);
}

fn mb_capsule_ease(u_in: f32, k: f32) -> f32 {
  let u0 = 1.0 - 0.675 * k;
  let u1 = 1.0 + 0.4 * k;
  if (k <= 0.0 || u_in <= u0 || u_in >= u1) { return 0.0; }
  let h = u1 - u0;
  let t = (u_in - u0) / h;
  let t2 = t * t;
  let t3 = t2 * t;
  let t4 = t3 * t;
  let m = 1.0 - t;
  let m2 = m * m;
  let s = sqrt(u0 * (2.0 - u0));
  let v = 1.0 - u0;
  let s3 = s * s * s;
  let c0 = 1.0 - s;
  let c1 = -v / s * h;
  let c2 = h * h / s3;
  let c3 = -3.0 * v * h * h * h / (s3 * s * s);
  let w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
  let w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
  let w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
  let w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
  let eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
  let circ = select(0.0, 1.0 - sqrt(u_in * (2.0 - u_in)), u_in < 1.0);
  return eased - circ;
}

fn mb_corner_shape(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  let q = abs(p) - hs + vec2<f32>(R);
  let m = max(q, vec2<f32>(0.0));
  let l = length(m);
  if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) {
    return l + min(max(q.x, q.y), 0.0) - R;
  }
  let hi = max(m.x, m.y);
  let t = min(m.x, m.y) / hi;
  if (s >= 1.0) {
    let A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
    let B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
    return hi * A - R * B;
  }
  let n = 2.0 + 0.8284271247461903 * s;
  let tn1 = pow(t, n - 1.0);
  let tn = tn1 * t;
  let uu = pow(1.0 + tn, 1.0 / n);
  return (hi * uu - R) * (1.0 + tn) / (uu * sqrt(1.0 + tn1 * tn1));
}

fn mb_capsule_tail(along: f32, across: f32, ha: f32, hc: f32, rr: f32) -> f32 {
  let k = mb_capsule_room(ha, rr);
  let tight = 1.0 - mb_smoothness(rr, hc);
  if (k <= 0.0 || tight <= 0.0) { return 0.0; }
  let e = mb_capsule_ease((ha - along) / rr, k);
  if (e == 0.0) { return 0.0; }
  let qa = along - ha + rr;
  let qc = across - hc + rr;
  let ma = max(qa, 0.0);
  let mc = max(qc, 0.0);
  let l = sqrt(ma * ma + mc * mc);
  let n = select(select(0.0, 1.0, qc >= qa), mc / l, l > 0.0);
  return tight * e * rr * n;
}

fn mb_sd_corner(p: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  if (s < 0.0) { return mb_corner_shape(p, hs, r, 0.0, band); }
  let d = mb_corner_shape(p, hs, r, s, band);
  let rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
  if (s >= 1.0 || rr <= 0.0) { return d; }
  let a = abs(p);
  return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
}

fn mb_corner_of(p: vec2<f32>, r: vec4<f32>) -> f32 {
  return select(select(r.z, r.y, p.y < 0.0), select(r.w, r.x, p.y < 0.0), p.x < 0.0);
}

fn mb_clip_corner(p: vec2<f32>, k: vec2<f32>, inward: vec2<f32>, hs: vec2<f32>, r: f32, s: f32, band: f32) -> f32 {
  let R = r * (1.0 + 0.25 * max(s, 0.0));
  let hv = max(hs, vec2<f32>(R, R));
  return mb_sd_corner(max(hv - (p - k) * inward, vec2<f32>(0.0, 0.0)), hv, r, s, band);
}

fn mb_sd_clip(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, band: f32) -> f32 {
  let hs = max((c.zw - c.xy) * 0.5, vec2<f32>(0.0, 0.0));
  let q = abs(p - (c.xy + hs)) - hs;
  var d = length(max(q, vec2<f32>(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  let tl = p - c.xy;
  let br = c.zw - p;
  if (r.x > 0.0) {
    let lx = r.x * select(select(1.75, 1.25, s.x >= 1.0), 1.0, s.x < 0.0);
    if (tl.x < lx && tl.y < lx) { d = max(d, mb_clip_corner(p, c.xy, vec2<f32>(1.0, 1.0), hs, r.x, s.x, band)); }
  }
  if (r.y > 0.0) {
    let ly = r.y * select(select(1.75, 1.25, s.y >= 1.0), 1.0, s.y < 0.0);
    if (br.x < ly && tl.y < ly) { d = max(d, mb_clip_corner(p, c.zy, vec2<f32>(-1.0, 1.0), hs, r.y, s.y, band)); }
  }
  if (r.z > 0.0) {
    let lz = r.z * select(select(1.75, 1.25, s.z >= 1.0), 1.0, s.z < 0.0);
    if (br.x < lz && br.y < lz) { d = max(d, mb_clip_corner(p, c.zw, vec2<f32>(-1.0, -1.0), hs, r.z, s.z, band)); }
  }
  if (r.w > 0.0) {
    let lw = r.w * select(select(1.75, 1.25, s.w >= 1.0), 1.0, s.w < 0.0);
    if (tl.x < lw && br.y < lw) { d = max(d, mb_clip_corner(p, c.xw, vec2<f32>(1.0, -1.0), hs, r.w, s.w, band)); }
  }
  return d;
}

fn mb_sd_box(p: vec2<f32>, hs: vec2<f32>, r: f32, band: f32) -> f32 {
  let room = min(hs.x, hs.y);
  if (r < 0.0) { return mb_sd_corner(p, hs, min(-r, room), -1.0, band); }
  let rr = min(r, room);
  return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
}

fn clip_cover(p: vec2<f32>, c: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  let d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / sc);
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

// clip_cover of the pixel whose middle is fp (pixels), the clip cq in pixels (mb_qpx4): worked out from fp - cq.xy, the
// same to the bit for a pixel and its clip moved whole pixels together
fn clip_cover_px(fp: vec2<f32>, cq: vec4<f32>, r: vec4<f32>, s: vec4<f32>, sc: f32) -> f32 {
  return clip_cover((fp - cq.xy) / sc, vec4<f32>(0.0, 0.0, (cq.zw - cq.xy) / sc), r, s, sc);
}

fn mb_dither(px: vec2<f32>) -> f32 {
  let x = u32(i32(floor(px.x)) & 7);
  let y = u32(i32(floor(px.y)) & 7) ^ x;
  let m = ((y & 1u) << 5u) | ((x & 1u) << 4u) | ((y & 2u) << 2u) | ((x & 2u) << 1u) | ((y & 4u) >> 1u) | ((x & 4u) >> 2u);
  return f32(m) / 64.0 - 63.0 / 128.0;
}

fn mb_erf(x: f32) -> f32 {
  let s = sign(x);
  let a = abs(x);
  var t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  t = t * t;
  return s - s / (t * t);
}

fn mb_shadow_row(x: f32, y: f32, sigma: f32, r: f32, hs: vec2<f32>) -> f32 {
  let delta = min(hs.y - r - abs(y), 0.0);
  let curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
  let k = 0.7071067811865476 / sigma;
  return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
}

fn mb_shadow(p: vec2<f32>, hs: vec2<f32>, r: f32, sigma: f32) -> f32 {
  let rr = min(abs(r), min(hs.x, hs.y));
  let lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
  let st = (hi - lo) / 4.0;
  var y = lo + st * 0.5;
  var v: f32 = 0.0;
  for (var i = 0; i < 4; i = i + 1) {
    let g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
    v = v + mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
    y = y + st;
  }
  return v;
}

fn mb_quad_edge(lp: vec2<f32>, a: vec2<f32>, b: vec2<f32>, aa: i32, sc: f32) -> f32 {
  let e = b - a;
  let len = length(e);
  if (len < 1e-6) { return 1.0; }
  let p = lp - a;
  let d = dot(p, vec2<f32>(e.y, -e.x)) / len;
  if (aa == 0) { return select(0.0, 1.0, d <= 0.0); }
  if (d <= 0.0) {
    let s = dot(p, e) / len;
    var dist = -d;
    if (s < 0.0) {
      dist = length(p);
    } else if (s > len) {
      dist = length(lp - b);
    }
    return clamp(0.5 + dist * sc, 0.0, 1.0);
  }
  return clamp(0.5 - d * sc, 0.0, 1.0);
}

fn mb_quad_cover(lp: vec2<f32>, v0: vec2<f32>, v1: vec2<f32>, v2: vec2<f32>, v3: vec2<f32>, mask: i32, sc: f32) -> f32 {
  var c = mb_quad_edge(lp, v0, v1, mask & 1, sc);
  c = min(c, mb_quad_edge(lp, v1, v2, mask & 2, sc));
  c = min(c, mb_quad_edge(lp, v2, v3, mask & 4, sc));
  c = min(c, mb_quad_edge(lp, v3, v0, mask & 8, sc));
  return c;
}

fn notch_cut(d: f32, p: vec2<f32>, r: vec4<f32>, pad: vec4<f32>) -> f32 {
  if (pad.z <= 0.0) { return d; }
  let b = pad.z - length(p - vec2<f32>(r.x + r.z * 0.5, r.y + pad.y));
  let f = max(pad.w, 0.0);
  let uu = max(vec2<f32>(f + d, f + b), vec2<f32>(0.0));
  return min(-f, max(d, b)) + length(uu);
}

fn mb_cbez_dw(q: vec2<f32>, p0: vec2<f32>, p1: vec2<f32>, p2: vec2<f32>, p3: vec2<f32>, n: i32) -> vec2<f32> {
  var a = p0;
  var d2: f32 = 1e20;
  var w: f32 = 0.0;
  let inv_n = 1.0 / f32(n);
  for (var i = 1; i <= 12; i = i + 1) {
    if (i > n) { break; }
    let t = f32(i) * inv_n;
    let m = 1.0 - t;
    let m2 = m * m;
    let t2 = t * t;
    let b = (m2 * m) * p0 + (3.0 * m2 * t) * p1 + (3.0 * m * t2) * p2 + (t2 * t) * p3;
    let pa = q - a;
    let ba = b - a;
    let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
    let diff = pa - ba * h;
    d2 = min(d2, dot(diff, diff));
    if ((a.y > q.y) != (b.y > q.y)) {
      if (q.x < a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y)) { w = 1.0 - w; }
    }
    a = b;
  }
  return vec2<f32>(d2, w);
}

fn sd_bubble_shape(p: vec2<f32>, r: vec4<f32>, rad: vec4<f32>, pad_w: f32) -> f32 {
  if (r.z <= 0.0 || r.w <= 0.0) { return 1e6; }
  if (pad_w > -0.5) {
    let hs0 = r.zw * 0.5;
    return mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
  }
  if (pad_w <= -2.5) {
    let hs0 = r.zw * 0.5;
    let d_box = mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    let code = -pad_w - 3.0;
    let side = i32(floor(code / 4096.0));
    let raw_off = (code - f32(side) * 4096.0) * 0.5;
    let edge_len = select(r.w, r.z, side < 2);
    let cross_len = select(r.z, r.w, side < 2);
    let r_a = select(select(rad.y, rad.x, side == 2), select(rad.w, rad.x, side == 0), side < 2);
    let r_b = select(select(rad.z, rad.w, side == 2), select(rad.z, rad.y, side == 0), side < 2);
    let min_off = min(edge_len * 0.5, max(abs(r_a), 4.0) + 14.0);
    let max_off = max(edge_len * 0.5, edge_len - max(abs(r_b), 4.0) - 14.0);
    let off = clamp(raw_off, min_off, max_off);
    var q: vec2<f32>;
    if (side == 0) { q = vec2<f32>(p.x - (r.x + off), p.y - r.y); }
    else if (side == 1) { q = vec2<f32>(p.x - (r.x + off), (r.y + r.w) - p.y); }
    else if (side == 2) { q = vec2<f32>(p.y - (r.y + off), p.x - r.x); }
    else { q = vec2<f32>(p.y - (r.y + off), (r.x + r.z) - p.x); }
    let edge_margin = min(off, edge_len - off);
    let base_y = min(min(22.0, cross_len * 0.5), max(2.0, edge_margin - 15.0));
    let apex_y = -7.5;
    let tip_r = 2.5;
    let half_b = base_y - apex_y;
    let uv = vec2<f32>(abs(q.x), q.y);
    let v = uv - vec2<f32>(0.0, apex_y);
    let e = vec2<f32>(half_b, half_b);
    let t = clamp(dot(v, e) / max(dot(e, e), 1e-6), 0.0, 1.0);
    let w1 = v - e * t;
    let w2 = vec2<f32>(max(uv.x - half_b, 0.0), uv.y - base_y);
    let d2 = min(dot(w1, w1), dot(w2, w2));
    let s_in = max((v.x - v.y) * 0.70710678, uv.y - base_y);
    let d_tri = select(sqrt(d2), -sqrt(d2), s_in < 0.0) - tip_r;
    let h_sm = max(4.0 - abs(d_box - d_tri), 0.0) * 0.25;
    return min(d_box, d_tri) - h_sm * h_sm;
  }
  let tail_side = select(-1.0, 1.0, pad_w > -1.5);
  let w = r.z;
  let h = r.w;
  let lp = vec2<f32>(select(r.x + w - p.x, p.x - r.x, tail_side > 0.0), p.y - r.y);
  let tl = select(rad.y, rad.x, tail_side > 0.0);
  let tr = select(rad.x, rad.y, tail_side > 0.0);
  let bl = select(rad.z, rad.w, tail_side > 0.0);
  let hs = vec2<f32>(w * 0.5, h * 0.5);
  let c = lp - hs;
  var r_quad: f32 = 0.0;
  if (c.x < 0.0 && c.y < 0.0) { r_quad = tl; }
  else if (c.x >= 0.0 && c.y < 0.0) { r_quad = tr; }
  else if (c.x < 0.0 && c.y >= 0.0) { r_quad = bl; }
  let d_smooth = mb_sd_box(c, hs, r_quad, 1e9);
  let ts = clamp(min(w, h) / 36.0, 0.55, 1.0);
  let q = (lp - vec2<f32>(w, h)) / ts;
  if (q.x <= -18.0 && d_smooth > 0.0) { return d_smooth; }
  if (q.x <= -36.0 || q.y <= -30.0) { return d_smooth; }
  if (d_smooth <= 0.0 && max(-18.0 - q.x, -11.5 - q.y) * ts >= -d_smooth) { return d_smooth; }
  let r0 = mb_cbez_dw(q, vec2<f32>(0.0, -11.5), vec2<f32>(0.0, -5.6), vec2<f32>(1.7, -2.2), vec2<f32>(4.45, -1.65), 12);
  let r1 = mb_cbez_dw(q, vec2<f32>(4.45, -1.65), vec2<f32>(5.48, -1.48), vec2<f32>(5.45, -0.15), vec2<f32>(4.05, 0.0), 6);
  let r2 = mb_cbez_dw(q, vec2<f32>(4.05, 0.0), vec2<f32>(0.8, 0.0), vec2<f32>(-4.2, -0.8), vec2<f32>(-7.5, -3.5), 10);
  let r3 = mb_cbez_dw(q, vec2<f32>(-7.5, -3.5), vec2<f32>(-10.5, -1.2), vec2<f32>(-13.8, 0.0), vec2<f32>(-18.0, 0.0), 10);
  let ud_t = sqrt(min(min(r0.x, r1.x), min(r2.x, r3.x)));
  if (q.x > -18.0 && q.y > -11.5) {
    let wsum = i32(r0.y + r1.y + r2.y + r3.y + 0.5);
    let in_core = (wsum == 1 || wsum == 3);
    let d_tail = select(ud_t, -ud_t, in_core) * ts;
    return max(d_tail, max(-lp.y, -lp.x));
  }
  if (d_smooth <= 0.0) { return max(d_smooth, -ud_t * ts); }
  if (q.x > 0.0) { return min(d_smooth, ud_t * ts); }
  return d_smooth;
}

fn mb_sd_quad_bezier(pos: vec2<f32>, A: vec2<f32>, B: vec2<f32>, C: vec2<f32>) -> f32 {
  let a = B - A;
  let b = A - 2.0 * B + C;
  let c = a * 2.0;
  let d = A - pos;
  let ac = C - A;
  let bb = dot(b, b);
  let t_lin = clamp(dot(pos - A, ac) / max(dot(ac, ac), 1e-12), 0.0, 1.0);
  if (bb <= 1e-10 * max(dot(a, a), 1e-8)) {
    return length(pos - A - ac * t_lin);
  }
  let vl = d + (c + b * t_lin) * t_lin;
  var bestT = t_lin;
  var res = dot(vl, vl);
  let kk = 1.0 / bb;
  let kx = kk * dot(a, b);
  let ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
  let kz = kk * dot(d, a);
  let p = ky - kx * kx;
  let p3 = p * p * p;
  let q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
  let h = q * q + 4.0 * p3;
  if (h >= 0.0) {
    let sh = sqrt(h);
    let x = (vec2<f32>(sh, -sh) - vec2<f32>(q)) * 0.5;
    let uv = sign(x) * pow(max(abs(x), vec2<f32>(1e-20)), vec2<f32>(1.0 / 3.0));
    let t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
    let v = d + (c + b * t) * t;
    let dd = dot(v, v);
    if (dd < res) { res = dd; bestT = t; }
  } else {
    let z = sqrt(-p);
    let denom = min(p * z * 2.0, -1e-12);
    let ang = acos(clamp(q / denom, -1.0, 1.0)) / 3.0;
    let m = cos(ang);
    let n = sin(ang) * 1.732050808;
    let t0 = clamp((m + m) * z - kx, 0.0, 1.0);
    let t1 = clamp((-n - m) * z - kx, 0.0, 1.0);
    let t2 = clamp((n - m) * z - kx, 0.0, 1.0);
    let v0 = d + (c + b * t0) * t0;
    let v1 = d + (c + b * t1) * t1;
    let v2 = d + (c + b * t2) * t2;
    let d0 = dot(v0, v0);
    let d1 = dot(v1, v1);
    let d2 = dot(v2, v2);
    if (d0 < res) { res = d0; bestT = t0; }
    if (d1 < res) { res = d1; bestT = t1; }
    if (d2 < res) { res = d2; bestT = t2; }
  }
  for (var ni = 0; ni < 2; ni = ni + 1) {
    let vn = d + (c + b * bestT) * bestT;
    let dp = c + 2.0 * b * bestT;
    let fp = dot(dp, dp) + 2.0 * dot(vn, b);
    if (fp > 1e-12) {
      let nt = clamp(bestT - dot(vn, dp) / fp, 0.0, 1.0);
      let nv = d + (c + b * nt) * nt;
      let nd = dot(nv, nv);
      if (nd < res) { res = nd; bestT = nt; } else { break; }
    } else { break; }
  }
  return sqrt(res);
}

fn sd_rr(p: vec2<f32>, r: vec4<f32>, rad: vec4<f32>) -> f32 {
  let hs = r.zw * 0.5;
  let q = p - r.xy - hs;
  return mb_sd_box(q, hs, mb_corner_of(q, rad), 1e9);
}
fn smin_k(a: f32, b: f32, k: f32) -> f32 {
  if (k <= 0.0) { return min(a, b); }
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
fn sd_group(p: vec2<f32>, k: f32) -> f32 {
  var d: f32 = 1e9;
  let un = u.opt_i.x;
  for (var i = 0; i < 8; i = i + 1) {
    if (i >= un) { break; }
    d = smin_k(d, sd_rr(p, u.shape[i], u.rad[i]), k);
  }
  return d;
}
fn mb_contour_int(t: f32, w: f32) -> f32 {
  let uu = clamp(t, 0.0, w);
  return uu - uu * uu / (2.0 * w);
}
fn mb_bevel_F(t: f32, w0: f32, L: f32) -> f32 {
  if (t <= w0) { return t; }
  return w0 + L * (1.0 - exp(-(t - w0) / max(L, 0.0001)));
}
fn mb_bevel_cov(sd_px: f32, sc: f32, w0_pt: f32, L_pt: f32) -> f32 {
  let invS = 1.0 / max(sc, 1.0);
  let s0 = max(sd_px - 0.5, 0.0) * invS;
  let s1 = max(sd_px + 0.5, 0.0) * invS;
  if (s1 <= s0) { return 0.0; }
  return max(sc * (mb_bevel_F(s1, w0_pt, L_pt) - mb_bevel_F(s0, w0_pt, L_pt)), 0.0);
}
fn mb_snell_intersect(s: f32, ior: f32, H_opt: f32) -> f32 {
  let invLen = inverseSqrt(1.0 + s * s);
  let cosI = invLen;
  let sinI = abs(s) * invLen;
  let eta = 1.0 / ior;
  let sinT = sinI * eta;
  let cosT = sqrt(max(1.0 - sinT * sinT, 0.0001));
  let k = eta * cosI - cosT;
  let Tr = k * (s * invLen);
  let Tz = -eta + k * invLen;
  return H_opt * (Tr / max(-Tz, 0.0001));
}
fn mb_droplet_snell(d: f32, rawAmount: f32, halfMinor: f32, role: i32, ior: f32) -> vec2<f32> {
  let hs = clamp(halfMinor / 19.2, 0.72, 1.25);
  let refScale = clamp(rawAmount / 9.0, 0.0, 2.0);
  let medialTaper = 1.0 - smoothstep(0.68 * halfMinor, 0.96 * halfMinor, d);
  var s_lip: f32 = 0.0;
  var s_cap: f32 = 0.0;
  var H_opt: f32 = 0.0;
  if (role == 1) {
    let r_lip = 5.0 * hs;
    let L_lip = 1.15 * hs;
    s_lip = 10.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
    H_opt = 9.4 * hs * refScale;
  } else if (role == 2) {
    let r_lip = 3.8 * hs;
    let L_lip = 0.52 * hs;
    s_lip = 6.3 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 1.20 * hs, 0.0) / (2.80 * hs);
    s_cap = 1.28 * 1.847264 * uu * uu * exp(-uu) * medialTaper;
    H_opt = 10.6 * hs * refScale;
  } else if (role == 3) {
    let r_lip = 2.15 * hs;
    let L_lip = 0.42 * hs;
    s_lip = 14.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 1.95 * hs, 0.0) / (1.80 * hs);
    let capCut = 1.0 - smoothstep(7.5 * hs, 10.5 * hs, d);
    s_cap = 1.16 * 1.847264 * uu * uu * exp(-uu) * capCut * medialTaper;
    H_opt = 10.6 * hs * refScale;
  } else if (role == 5) {
    let r_lip = 12.0 * hs;
    let L_lip = 4.6 * hs;
    s_lip = 2.6 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    H_opt = 5.4 * hs * min(refScale, 1.5);
  } else {
    let r_lip = 4.4 * hs;
    let L_lip = 1.75 * hs;
    s_lip = 1.45 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
    let uu = max(d - 2.6 * hs, 0.0) / (2.4 * hs);
    let capCut = 1.0 - smoothstep(8.5 * hs, 12.0 * hs, d);
    s_cap = 0.55 * 1.847264 * uu * uu * exp(-uu) * capCut * medialTaper;
    H_opt = 3.2 * hs * min(refScale, 1.5);
  }
  return vec2<f32>(mb_snell_intersect(s_lip - s_cap, ior, H_opt), s_lip);
}

fn mb_cr(x_in: f32) -> f32 {
  let x = abs(x_in);
  if (x >= 2.0) { return 0.0; }
  if (x < 1.0) { return (1.5 * x - 2.5) * x * x + 1.0; }
  return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
}

struct Cr5 {
  u: array<f32, 5>,
  w: array<f32, 5>,
};

fn mb_cr5(tc: f32, inv_sz: f32, s: f32) -> Cr5 {
  let c = floor(tc);
  let f = tc - c;
  let inv_s = 1.0 / s;
  let k0 = mb_cr((-3.0 - f) * inv_s);
  let k1 = mb_cr((-2.0 - f) * inv_s);
  let k2 = mb_cr((-1.0 - f) * inv_s);
  let k3 = mb_cr(( 0.0 - f) * inv_s);
  let k4 = mb_cr(( 1.0 - f) * inv_s);
  let k5 = mb_cr(( 2.0 - f) * inv_s);
  let k6 = mb_cr(( 3.0 - f) * inv_s);
  let k7 = mb_cr(( 4.0 - f) * inv_s);
  let wA = k0 + k1;
  let wC = k3 + k4;
  let wE = k6 + k7;
  let sum = wA + k2 + wC + k5 + wE;
  let norm = select(1.0, 1.0 / sum, sum > 1e-6);
  var out: Cr5;
  out.u[0] = (c - 2.5 + select(0.0, k1 / wA, wA < -1e-6)) * inv_sz;
  out.u[1] = (c - 0.5) * inv_sz;
  out.u[2] = (c + 0.5 + select(0.0, k4 / wC, wC >  1e-6)) * inv_sz;
  out.u[3] = (c + 2.5) * inv_sz;
  out.u[4] = (c + 3.5 + select(0.0, k7 / wE, wE < -1e-6)) * inv_sz;
  out.w[0] = wA * norm;
  out.w[1] = k2 * norm;
  out.w[2] = wC * norm;
  out.w[3] = k5 * norm;
  out.w[4] = wE * norm;
  return out;
}

fn mb_sample_pic(uv: vec2<f32>, dudx: vec2<f32>, dudy: vec2<f32>) -> vec4<f32> {
  let sz = vec2<f32>(textureDimensions(u_img, 0));
  let rate = vec2<f32>(length(dudx * sz), length(dudy * sz));
  if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005) {
    return textureSampleLevel(u_img, s_img, uv, 0.0);
  }
  if (max(rate.x, rate.y) <= 1.005) {
    let pos = uv * sz - vec2<f32>(0.5);
    let tc = floor(pos);
    let f = pos - tc;
    let f2 = f * f;
    let f3 = f2 * f;
    let w0 = -0.5 * f3 + f2 - 0.5 * f;
    let w1 =  1.5 * f3 - 2.5 * f2 + vec2<f32>(1.0);
    let w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
    let w3 =  0.5 * f3 - 0.5 * f2;
    let w12 = w1 + w2;
    let t0 = (tc - vec2<f32>(0.5)) / sz;
    let t12 = (tc + vec2<f32>(0.5) + w2 / w12) / sz;
    let t3 = (tc + vec2<f32>(2.5)) / sz;
    var c =
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t0.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t0.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t12.y), 0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t12.y), 0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
      (textureSampleLevel(u_img, s_img, vec2<f32>(t0.x,  t3.y),  0.0) * w0.x  +
       textureSampleLevel(u_img, s_img, vec2<f32>(t12.x, t3.y),  0.0) * w12.x +
       textureSampleLevel(u_img, s_img, vec2<f32>(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
    let ca = clamp(c.a, 0.0, 1.0);
    return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
  }
  let rmin = min(rate.x, rate.y);
  let mips = max(u.img_mips, 1);
  let L = select(0, min(i32(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1), mips > 1 && rmin > 2.0);
  let msz = vec2<f32>(textureDimensions(u_img, L));
  let s = vec2<f32>(length(dudx * msz), length(dudy * msz));
  if (max(s.x, s.y) > 2.05) {
    return textureSampleGrad(u_img, s_img, uv, dudx, dudy);
  }
  let cx = mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0));
  let cy = mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0));
  var c = vec4<f32>(0.0);
  let lv = f32(L);
  for (var j = 0; j < 5; j = j + 1) {
    var row = vec4<f32>(0.0);
    for (var i = 0; i < 5; i = i + 1) {
      row = row + textureSampleLevel(u_img, s_img, vec2<f32>(cx.u[i], cy.u[j]), lv) * cx.w[i];
    }
    c = c + row * cy.w[j];
  }
  let ca = clamp(c.a, 0.0, 1.0);
  return vec4<f32>(clamp(c.rgb, vec3<f32>(0.0), vec3<f32>(ca)), ca);
}

@fragment
fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
  // Compute derivatives in uniform control flow before any discard.
  let d_lp_dx = dpdx(in.v_ramp.xy);
  let d_lp_dy = dpdy(in.v_ramp.xy);
  var ld17: f32 = 0.0;
  var fw17: f32 = 1e-4;
  if (ONE_KIND == 17) {
    let lp17 = in.v_ramp.xy;
    let sz17 = max(in.v_packed.zw, vec2<f32>(1e-6));
    let lhs17 = sz17 * 0.5;
    let lq17 = lp17 - lhs17;
    let r4_17 = select(vec4<f32>(in.v_packed.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    let kband17 = select(1e9, in.v_pad.z, in.v_pad.z > 0.0);
    ld17 = mb_sd_box(lq17, lhs17, mb_corner_of(lq17, r4_17), kband17);
    fw17 = max(length(vec2<f32>(dpdx(ld17), dpdy(ld17))), 1e-4);
  }

  var v_p = in.v_packed;
  let fade_mask = select(floor(in.v_packed.y / 32.0), 0.0, SHORT_CLIP);
  if (!SHORT_CLIP) {
    v_p.y = v_p.y - fade_mask * 32.0;
  }

  let at_p = in.pos.xy / u.scale + u.origin;
  let axis_aligned = all(in.v_rot.xy == vec2<f32>(0.0));
  let screen_px = in.pos.xy + u.origin * u.scale;
  let local_px = screen_px - in.v_rot.zw;
  let size_px = in.v_rect.zw * u.scale;
  var p = at_p;
  var cp = at_p;
  var dpdx_p = vec2<f32>(1.0 / u.scale, 0.0);
  var dpdy_p = vec2<f32>(0.0, 1.0 / u.scale);
  if (!SHORT_CLIP) {
    let rl = dot(in.v_rot.xy, in.v_rot.xy);
    if (rl > 0.5) {
      let cs = select(in.v_rot.xy, in.v_rot.xy * 0.5, rl > 2.0);
      let d = at_p - in.v_rot.zw;
      p = in.v_rot.zw + vec2<f32>(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = select(p, at_p, rl > 2.0);
      dpdx_p = vec2<f32>(cs.x, -cs.y) / u.scale;
      dpdy_p = vec2<f32>(cs.y, cs.x) / u.scale;
    }
  }

  // Where cp is the pixel itself: in pixels against the clips' edges quantized (mb_qpx), so a pixel moved whole pixels
  // with them is cut and covered the same.
  let rl_c = dot(in.v_rot.xy, in.v_rot.xy);
  let px_clip = SHORT_CLIP || rl_c <= 0.5 || rl_c > 2.0;
  if (px_clip) {
    let cq = mb_qpx4(in.v_clip, u.scale);
    if (screen_px.x < cq.x || screen_px.y < cq.y || screen_px.x > cq.z || screen_px.y > cq.w) {
      discard;
    }
  } else if (cp.x < in.v_clip.x || cp.y < in.v_clip.y || cp.x > in.v_clip.z || cp.y > in.v_clip.w) {
    discard;
  }
  var cover: f32 = 1.0;
  if (!SHORT_CLIP) {
    let sm0 = unpack2x16snorm(in.v_rs_ors.x);
    let sm1 = unpack2x16snorm(in.v_rs_ors.y);
    let sm2 = unpack2x16snorm(in.v_rs_ors.z);
    let sm3 = unpack2x16snorm(in.v_rs_ors.w);
    let v_rs = vec4<f32>(sm0.x, sm1.x, sm2.x, sm3.x);
    let v_ors = vec4<f32>(sm0.y, sm1.y, sm2.y, sm3.y);
    if (max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0) {
      cover = select(clip_cover(cp, in.v_rclip, in.v_rc, v_rs, u.scale), clip_cover_px(screen_px, mb_qpx4(in.v_rclip, u.scale), in.v_rc, v_rs, u.scale), px_clip);
      if (cover <= 0.0) { discard; }
    }
    let orc_pos = max(max(in.v_orc.x, in.v_orc.y), max(in.v_orc.z, in.v_orc.w)) > 0.0;
    let orc_neg = !orc_pos && (min(min(in.v_orc.x, in.v_orc.y), min(in.v_orc.z, in.v_orc.w)) < 0.0);
    if ((ONE_KIND < 0 || ONE_KIND == 4) && orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      let oq = mb_qpx4(in.v_oclip, u.scale);
      let from_c = select(cp - 0.5 * (in.v_oclip.xy + in.v_oclip.zw), (screen_px - 0.5 * (oq.xy + oq.zw)) / u.scale, px_clip);
      let core_r = -in.v_orc.x;
      let band_w = max(core_r * (-v_ors.x), 1.0 / u.scale);
      let t = clamp((length(from_c) - core_r) / band_w, 0.0, 1.0);
      var cov = t * t * (3.0 - 2.0 * t);
      if (t > 0.0 && t < 1.0) {
        let px = at_p * u.scale;
        let guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
        cov = cov + mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
      cover = cover * cov;
      if (cover <= 0.0) { discard; }
    } else if (orc_pos || orc_neg) {
      let oc = select(clip_cover(cp, in.v_oclip, select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale),
          clip_cover_px(screen_px, mb_qpx4(in.v_oclip, u.scale), select(-in.v_orc, in.v_orc, orc_pos), v_ors, u.scale), px_clip);
      cover = cover * select(1.0 - oc, oc, orc_pos);
      if (cover <= 0.0) { discard; }
    }
  }

  let is_single_liquid = (ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21);
  let kind = select(select(i32(floor(v_p.y + 0.5)), ONE_KIND, ONE_KIND >= 0), 6, is_single_liquid);
  let prog_glass = (!SHORT_CLIP && kind == 5 && in.v_pad.z < -0.5);
  var fade_r: f32 = 1.0;
  if (!SHORT_CLIP && kind != 17) {
    var ramp = clamp(in.v_ramp, vec4<f32>(0.0), vec4<f32>(1.0));
    let fm = i32(fade_mask);
    let eased = vec4<bool>((fm & 1) != 0, (fm & 2) != 0, (fm & 4) != 0, (fm & 8) != 0);
    var in_smooth = false;
    if (!prog_glass && any(eased)) {
      in_smooth = any(select(vec4<f32>(1.0), ramp, eased) < vec4<f32>(1.0));
      let rq = vec4<f32>(1.0) - ramp;
      ramp = select(ramp, vec4<f32>(1.0) - rq * rq * rq * (vec4<f32>(4.0) - 3.0 * rq), eased);
    }
    fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
    if (fade_r <= 0.0) { discard; }
    let dk = i32(floor(v_p.y + 0.5));
    if (in_smooth && (dk == 0 || dk == 4)) {
      let px = at_p * u.scale;
      let guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
      fade_r = fade_r + mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    if (!prog_glass) {
      cover = cover * fade_r;
      if (cover <= 0.0) { discard; }
    }
  }

  let col = in.v_color;
  var o = vec4<f32>(0.0);

  if (kind == 9) {
    let hh = in.v_rect.zw * 0.5;
    let hq = p - in.v_rect.xy - hh;
    let a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, in.v_rr), 1.0 + 2.0 / u.scale) * u.scale, 0.0, 1.0);
    if (a <= 0.0) { discard; }
    o = vec4<f32>(0.0, 0.0, 0.0, a * col.a);
    return o * cover;
  }

  if (kind == 18) {
    let lp = p - in.v_rect.xy;
    let a = mb_quad_cover(lp, in.v_c2.xy * in.v_rect.zw, in.v_c2.zw * in.v_rect.zw, in.v_rr.xy * in.v_rect.zw, in.v_rr.zw * in.v_rect.zw, i32(floor(v_p.x + 0.5)), u.scale);
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
    return o * cover;
  }

  if (kind == 10) {
    let lp = p - in.v_rect.xy;
    var d: f32 = 0.0;
    if (v_p.z > 1.5) {
      let q0 = lp - in.v_rr.xy;
      let q = vec2<f32>(abs(-q0.x * in.v_c2.y + q0.y * in.v_c2.x), q0.x * in.v_c2.x + q0.y * in.v_c2.y);
      let sc = in.v_c2.zw;
      let ra = in.v_rr.z;
      let cap = (sc.x <= 0.0 && sc.y > 0.0) || (sc.y * q.x > sc.x * q.y);
      d = select(abs(length(q) - ra), length(q - sc * ra), cap) - v_p.x;
    } else if (v_p.z > 0.5) {
      let s = max(max(in.v_rect.z, in.v_rect.w), 1.0);
      let sz = in.v_rect.zw / s;
      d = mb_sd_quad_bezier(lp / s, in.v_c2.xy * sz, in.v_rr.xy * sz, in.v_c2.zw * sz) * s - v_p.x;
    } else {
      let a = in.v_c2.xy * in.v_rect.zw;
      let c = in.v_c2.zw * in.v_rect.zw;
      let ab = c - a;
      let h = clamp(dot(lp - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      d = length(lp - a - ab * h) - v_p.x;
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * clamp(0.5 - d * u.scale, 0.0, 1.0));
    return o * cover;
  }

  if (kind == 1 || kind == 3 || kind == 7 || kind == 11) {
    let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
    let r0 = in.v_rect.xy * u.scale;
    let r0i = floor(r0 + vec2<f32>(0.5));
    let exact = (v_p.x == 0.0) && (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
    let local_glyph = u.opt_f.y > 0.0 && axis_aligned && (kind == 1 || kind == 3);
    let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, local_glyph) * in.v_c2.zw,
        floor(select(p * u.scale, screen_px, local_glyph) - r0i) + vec2<f32>(0.5), exact);
    let layer = max(floor(in.v_c2.y / ${yt}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${yt}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${yt}.0;
    let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
    if (kind == 1 && i32(floor(v_p.y + 0.5)) == 1 && v_p.w > 0.5) {
      let gt = clamp(select((p.x - in.v_rect.x) / max(in.v_rect.z, 1e-6), local_px.x / max(size_px.x, 1e-6), local_glyph), 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      o = mix(c0, c1, gt) * t.a;
      return o * cover;
    }
    if ((kind == 11 || i32(floor(v_p.y + 0.5)) == 11) && in.v_pad.w == 0.0 && (in.v_pad.y != 0.0 || in.v_pad.z != 0.0)) {
      let guv = (p - in.v_rect.xy) / max(in.v_rect.zw, vec2<f32>(1e-6));
      let gt = clamp(in.v_pad.x + guv.x * in.v_pad.y + guv.y * in.v_pad.z, 0.0, 1.0);
      let c0 = vec4<f32>(col.rgb * col.a, col.a);
      let c1 = vec4<f32>(in.v_rr.rgb * in.v_rr.a, in.v_rr.a);
      var gf = mix(c0, c1, gt);
      let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
      o = vec4<f32>(gfrgb, gf.a) * t.a;
      return o * cover;
    }
    var tc = t;
    if (kind == 3 && (i32(u.opt_f.z + 0.5) & 1) != 0) {
      tc = mb_srgb_premul_to_p3(tc);
    }
    if (kind == 3 && v_p.w > 0.0) {
      tc = vec4<f32>(mix(tc.rgb, vec3<f32>(dot(tc.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), tc.a);
    }
    o = select(tc * col.a, vec4<f32>(col.rgb, 1.0) * (t.a * col.a), kind == 1 || kind == 7 || kind == 11);
    return o * cover;
  }

  if (kind == 6) {
    let has_single_liquid = (ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21);
    let has_merged_liquid = (ONE_KIND < 0 || ONE_KIND == 6);
    let has_droplet = (ONE_KIND < 0 || ONE_KIND == 13 || ONE_KIND == 21);
    let has_bubble = (ONE_KIND < 0 || ONE_KIND == 13);
    let has_reg_liquid = (ONE_KIND != 21);
    let has_clear_liquid = (ONE_KIND != 20);
    let k = in.v_pad.w;
    let s_rr = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    var d6: f32 = 0.0;
    var halfMinor: f32 = 1e9;
    var extSpineVec = vec2<f32>(0.0, 0.0);
    var analytic_grad = false;
    var a_normal = vec2<f32>(0.0, 0.0);
    if (has_single_liquid || !has_merged_liquid || k <= 0.0) {
      let hs6 = in.v_rect.zw * 0.5;
      halfMinor = min(hs6.x, hs6.y);
      let ct = in.v_rect.xy + hs6;
      let ch = max(hs6 - vec2<f32>(halfMinor, halfMinor), vec2<f32>(0.0, 0.0));
      extSpineVec = p - clamp(p, ct - ch, ct + ch);
      if ((!has_bubble || in.v_pad.w >= -0.5) && in.v_rect.z > 0.0 && in.v_rect.w > 0.0) {
        let rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
        let reach = select(min(rmax * 1.75, halfMinor * 1.4), rmax * 1.25, rmax <= 0.8 * halfMinor) + 0.51;
        let rel = p - ct;
        let ap = abs(rel);
        let dx = ap.x - hs6.x;
        let dy = ap.y - hs6.y;
        if (ap.x <= hs6.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
          d6 = dy;
          a_normal = vec2<f32>(0.0, select(-1.0, 1.0, rel.y >= 0.0));
          analytic_grad = true;
        } else if (ap.y <= hs6.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
          d6 = dx;
          a_normal = vec2<f32>(select(-1.0, 1.0, rel.x >= 0.0), 0.0);
          analytic_grad = true;
        } else if (ap.x <= hs6.x - reach && ap.y <= hs6.y - reach) {
          d6 = max(dx, dy);
        } else if (has_bubble) {
          d6 = sd_bubble_shape(p, in.v_rect, s_rr, in.v_pad.w);
        } else {
          d6 = sd_rr(p, in.v_rect, s_rr);
        }
      } else if (has_bubble) {
        d6 = sd_bubble_shape(p, in.v_rect, s_rr, in.v_pad.w);
      } else {
        d6 = sd_rr(p, in.v_rect, s_rr);
      }
    } else {
      d6 = 1e9;
      let un = u.opt_i.x;
      for (var i = 0; i < 8; i = i + 1) {
        if (i >= un) { break; }
        let di = sd_rr(p, u.shape[i], u.rad[i]);
        let hsi = u.shape[i].zw * 0.5;
        let hi = min(hsi.x, hsi.y);
        let cti = u.shape[i].xy + hsi;
        let chi = max(hsi - vec2<f32>(hi, hi), vec2<f32>(0.0, 0.0));
        let vi = p - clamp(p, cti - chi, cti + chi);
        if (i == 0) {
          d6 = di; halfMinor = hi; extSpineVec = vi;
        } else {
          let hh = max(k - abs(d6 - di), 0.0) / k;
          let w = select(1.0 - 0.5 * hh, 0.5 * hh, d6 < di);
          d6 = min(d6, di) - hh * hh * k * 0.25;
          halfMinor = mix(halfMinor, hi, w);
          extSpineVec = mix(extSpineVec, vi, w);
        }
      }
    }
    halfMinor = max(halfMinor, 1.0);
    let sd_px = -d6 * u.scale;
    let materialAlpha = clamp(sd_px + 0.5, 0.0, 1.0);
    let edgeW = max(0.90 * u.scale, 2.6);
    let outward = -sd_px;
    let ext_cov = select(0.0, mb_contour_int(max(outward + 0.5, 0.0), edgeW) - mb_contour_int(max(outward - 0.5, 0.0), edgeW), outward > -0.5);
    if (materialAlpha < 0.01 && ext_cov < 0.01) { discard; }
    let regMix = select(smoothstep(0.105, 0.305, col.a), 0.0, !has_reg_liquid);
    let is_clear = has_clear_liquid && (regMix <= 0.0);
    let is_adaptive = has_reg_liquid && (!is_clear && in.v_c2.z < -0.5);
    let spot_raw = select(in.v_c2.z, -in.v_c2.z - 1.0, in.v_c2.z < -0.5);
    let is_dark = has_reg_liquid && (!is_clear && luma(col.rgb) < 0.35);
    let clearVeil = select(0.0, smoothstep(0.005, 0.102, col.a), is_clear);
    let droplet = select(0.0, 1.0 - clearVeil, has_droplet && is_clear);
    let is_drop = has_droplet && (droplet > 0.001) && (has_single_liquid || !has_merged_liquid || k <= 0.0);
    let inward = max(-d6, 0.0);
    let convexDome = (in.v_c2.y < 0.0);
    let rawBevel = abs(in.v_c2.y);
    let rawAmount = max(in.v_pad.y, 0.0);
    let colChroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
    let solidFade = 1.0 - smoothstep(0.88, 0.99, col.a);
    let lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
    let clearBevel = min(rawBevel * lensScale, halfMinor * 0.72);
    let clearAmount = min(rawAmount * lensScale, halfMinor * 0.58);
    let regBevel = min(rawBevel * 0.90, 0.58 * halfMinor);
    let regAmount = min(rawAmount * 0.96, 0.88 * halfMinor);
    let bevel = mix(clearBevel, regBevel, regMix);
    let amount = mix(clearAmount, regAmount, regMix);
    var surfaceNormal = vec2<f32>(0.0, 0.0);
    var shortening: f32 = 0.0;
    var disp = vec2<f32>(0.0, 0.0);
    let need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0) || is_drop;
    if (need_grad) {
      if (analytic_grad) {
        surfaceNormal = a_normal;
        shortening = 1.0;
      } else {
        let e = 0.5;
        var grad: vec2<f32>;
        if (has_single_liquid || !has_merged_liquid || k <= 0.0) {
          if (has_bubble) {
            grad = vec2<f32>(
              sd_bubble_shape(p + vec2<f32>(e, 0.0), in.v_rect, s_rr, in.v_pad.w) - sd_bubble_shape(p - vec2<f32>(e, 0.0), in.v_rect, s_rr, in.v_pad.w),
              sd_bubble_shape(p + vec2<f32>(0.0, e), in.v_rect, s_rr, in.v_pad.w) - sd_bubble_shape(p - vec2<f32>(0.0, e), in.v_rect, s_rr, in.v_pad.w)
            ) / (2.0 * e);
          } else {
            grad = vec2<f32>(
              sd_rr(p + vec2<f32>(e, 0.0), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(e, 0.0), in.v_rect, s_rr),
              sd_rr(p + vec2<f32>(0.0, e), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(0.0, e), in.v_rect, s_rr)
            ) / (2.0 * e);
          }
        } else {
          grad = vec2<f32>(
            sd_group(p + vec2<f32>(e, 0.0), k) - sd_group(p - vec2<f32>(e, 0.0), k),
            sd_group(p + vec2<f32>(0.0, e), k) - sd_group(p - vec2<f32>(0.0, e), k)
          ) / (2.0 * e);
        }
        let gradLen = length(grad);
        surfaceNormal = select(vec2<f32>(0.0, 0.0), grad / gradLen, gradLen > 0.0001);
        shortening = sqrt(clamp(gradLen, 0.0, 1.0));
      }
      if (!convexDome && inward < bevel && bevel > 0.001 && amount > 0.0) {
        let bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
        let clearVeilR = smoothstep(0.005, 0.102, col.a) * (1.0 - smoothstep(0.001, 0.008, abs(v_p.w))) * (1.0 - regMix);
        let clearBevelX = pow(bevelX, mix(1.0, 0.78, clearVeilR));
        let clearAmt = amount * mix(1.0, 2.20, clearVeilR);
        let clearMag = clearAmt * (1.0 - sqrt(max(1.0 - clearBevelX * clearBevelX, 0.0))) * shortening;
        let regMag = amount * (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0))) * shortening;
        let mag = mix(clearMag, regMag, regMix);
        disp = surfaceNormal * (-mag);
      }
    }
    if (convexDome && rawAmount > 0.0) {
      let domeR = max(halfMinor, 1.0);
      let sl = length(extSpineVec);
      let rFrac = clamp(sl / domeR, 0.0, 1.0);
      let domeDir = select(vec2<f32>(0.0, 0.0), extSpineVec / sl, sl > 0.0001);
      disp = domeDir * min(rawAmount, domeR * 0.70) * (0.35 * rFrac + 0.65 * rFrac * rFrac);
    }
    let dropRole = select(0, i32(floor((-v_p.w + 4.0) / 16.0)), v_p.w <= -8.0);
    let rawZoomDelta = select(select(0.0, -v_p.w, v_p.w < 0.0), (-v_p.w) - f32(dropRole) * 16.0, v_p.w <= -8.0);
    let lensZoom = clamp(1.0 + rawZoomDelta, 1.0, 3.0);
    var sampleBase = p;
    if (lensZoom > 1.0001) {
      let zoomC = select((u.gb.xy + u.gb.zw) * 0.5, in.v_rect.xy + in.v_rect.zw * 0.5, is_single_liquid || k <= 0.0);
      let zoomMask = select(1.0, smoothstep(0.22, 0.52, inward / halfMinor), dropRole == 4);
      let invZoom = mix(1.0, 1.0 / lensZoom, zoomMask);
      sampleBase = zoomC + (p - zoomC) * invZoom;
    }
    let isRoleSlid = (dropRole == 1);
    let isRoleSw = (dropRole == 2);
    let isRoleSeg = (dropRole == 3);
    let isRoleTab = (dropRole == 4);
    let isRoleLoupe = (dropRole == 5);
    let isModernDrop = is_drop && (dropRole >= 1) && (dropRole <= 5);
    var snellSLip: f32 = 0.0;
    var snellDmag: f32 = 0.0;
    var dropHairline: f32 = 0.0;
    var pressAmt: f32 = 0.0;
    var menAA: f32 = 0.0;
    var tabRimS: f32 = 0.0;
    if (is_drop) {
      pressAmt = clamp(in.v_c2.x, 0.0, 1.0);
      dropHairline = (1.0 - smoothstep(0.18, 0.62, inward)) * pressAmt;
      if (isModernDrop) {
        let sn = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, 1.52);
        snellSLip = sn.y;
        snellDmag = clamp(sn.x * shortening, -halfMinor, halfMinor);
        let dropDisp = surfaceNormal * snellDmag;
        if (isRoleSlid && snellSLip > 0.6 && pressAmt > 0.001) {
          menAA = 0.35 * smoothstep(0.6, 2.0, snellSLip) * pressAmt * droplet;
        }
        disp = mix(disp, dropDisp, droplet);
      } else {
        let bevelX = select(0.0, 1.0 - clamp(inward / bevel, 0.0, 1.0), bevel > 0.001);
        let paraxialDisp = -surfaceNormal * (bevelX * bevelX * 3.6 * pressAmt);
        var dropDisp = mix(paraxialDisp, surfaceNormal * 0.85, dropHairline);
        let dLen = length(dropDisp);
        if (dLen > halfMinor) { dropDisp = dropDisp * (halfMinor / dLen); }
        disp = mix(disp, dropDisp, droplet);
      }
    }
    var refractColor: vec3<f32>;
    if (isModernDrop) {
      let rimS = select(0.0, clamp((abs(in.v_pad.z) - 0.04) / 0.12, 0.0, 1.0) * droplet, isRoleTab);
      tabRimS = rimS;
      let rimW = select(0.0, 1.0 - smoothstep(-0.25, 0.25, d6), rimS > 0.0 && pressAmt > 0.001 && d6 < 0.25);
      if (rimW > 0.0) {
        let rimHs = halfMinor / 36.6;
        let rimD = inward / max(rimHs, 0.001);
        let rimLo = select(u.gb.xy, in.v_rect.xy, is_single_liquid || k <= 0.0);
        let rimHi = select(u.gb.zw, in.v_rect.xy + in.v_rect.zw, is_single_liquid || k <= 0.0);
        let rimOut = p - (rimLo + rimHi) * 0.5;
        let rimOutL = length(rimOut);
        let rimNv = select(surfaceNormal, normalize(mix(surfaceNormal, rimOut / rimOutL, 0.3)), rimOutL > 0.001);
        let rimT = vec2<f32>(rimNv.y, -rimNv.x);
        let uRim = clamp(rimD / 17.5, 0.0, 1.0);
        let magBell = select(0.0, 39.0 * pow(uRim, 1.30) * pow(1.0 - uRim, 1.60), uRim > 0.0 && uRim < 1.0);
        let rimDisp = rimNv * (magBell * rimHs * pressAmt);
        let rimM = clamp(0.115 * rimD - 0.08, 0.0, 1.0);
        let rimQ0 = p + rimDisp;
        let rimMid = backdrop(mix(sampleBase + disp, rimQ0, rimS));
        refractColor = rimMid;
        if (rimM < 1.0) {
          let sideScale = 0.20 + 0.80 * rimNv.y * rimNv.y;
          let wR0 = 0.085; let wG0 = 0.380; let wB0 = 0.085;
          var rimAcc = rimMid * vec3<f32>(wR0, wG0, wB0);
          var sumR = wR0; var sumG = wG0; var sumB = wB0;
          for (var rk = 1; rk <= 6; rk = rk + 1) {
            let uu = f32(rk) / 6.0;
            let wO = 0.05 + 0.36 * uu;
            let wG = max(0.0, 0.24 * (1.0 - uu / 0.72));
            let tOff = uu * 4.9 * sideScale * rimHs * pressAmt;
            let nOff = uu * 0.42 * sideScale * rimHs * pressAmt;
            let qA = p + rimDisp + rimNv * nOff + rimT * tOff;
            let qB = p + rimDisp - rimNv * nOff - rimT * tOff;
            let cA = backdrop(mix(sampleBase + disp, qA, rimS));
            let cB = backdrop(mix(sampleBase + disp, qB, rimS));
            rimAcc = rimAcc + vec3<f32>(cA.r * wO, (cA.g + cB.g) * wG, cB.b * wO);
            sumR = sumR + wO; sumG = sumG + 2.0 * wG; sumB = sumB + wO;
          }
          rimAcc = rimAcc / vec3<f32>(sumR, sumG, sumB);
          refractColor = mix(rimAcc, rimMid, rimM);
        }
        if (rimW < 1.0) { refractColor = mix(backdrop(sampleBase + disp), refractColor, rimW); }
      } else if (abs(in.v_pad.z) > 0.001 && snellSLip > select(0.15, 0.05, isRoleLoupe) && pressAmt > 0.001) {
        let iorR = select(1.47, 1.38, isRoleLoupe);
        let iorB = select(1.58, 1.70, isRoleLoupe);
        let dispR = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorR).x * shortening;
        let dispB = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorB).x * shortening;
        let caW = select(smoothstep(0.15, 1.20, snellSLip), smoothstep(0.05, 0.40, snellSLip), isRoleLoupe) * clamp(abs(in.v_pad.z) / 0.04, 0.0, 1.0) * droplet;
        let dR = clamp(mix(snellDmag, dispR, caW), -halfMinor, halfMinor);
        let dB = clamp(mix(snellDmag, dispB, caW), -halfMinor, halfMinor);
        let dispR2 = mix(disp, surfaceNormal * dR, droplet);
        let dispB2 = mix(disp, surfaceNormal * dB, droplet);
        refractColor = vec3<f32>(backdrop(sampleBase + dispR2).r, backdrop(sampleBase + disp).g, backdrop(sampleBase + dispB2).b);
      } else {
        refractColor = backdrop(sampleBase + disp);
      }
    } else if (inward >= bevel || abs(in.v_pad.z) * (1.0 - regMix) * amount * u.scale <= 0.25) {
      refractColor = backdrop(sampleBase + disp);
    } else {
      let ds = in.v_pad.z * 0.5 * (1.0 - regMix);
      refractColor = vec3<f32>(backdrop(sampleBase + disp * (1.0 + ds)).r, backdrop(sampleBase + disp).g, backdrop(sampleBase + disp * (1.0 - ds)).b);
    }
    if (menAA > 0.01) {
      let aaOff = select(0.35, 0.25, isModernDrop);
      let nOff = surfaceNormal * aaOff;
      let tOff = vec2<f32>(-surfaceNormal.y, surfaceNormal.x) * aaOff;
      let mc = sampleBase + disp;
      let menAvg = (backdrop(mc + nOff + tOff) + backdrop(mc + nOff - tOff) + backdrop(mc - nOff + tOff) + backdrop(mc - nOff - tOff)) * 0.25;
      refractColor = mix(refractColor, menAvg, menAA);
    }
    let bgA = select(1.0, clamp(backdrop4(sampleBase + disp).a, 0.0, 1.0), u.opt_f.x > 0.5);
    var emission = vec3<f32>(0.0);
    var transmittance: f32 = 1.0;
    var lift: f32 = 0.0;
    var chromaGain: f32 = 1.0;
    var contourStr: f32 = 0.0;
    var contourDirAmt: f32 = 0.77;
    var bevelShadowStr: f32 = 0.0;
    var glintLum: f32 = 1.35;
    var glintFaceGain: f32 = 0.25;
    var glintVib: f32 = 1.5;
    var fogT: f32 = 0.0;
    var darkAdGlareW: f32 = 0.0;
    var darkMixSaved: f32 = 0.0;
    var brightTSaved: f32 = 0.0;
    var regExtra: f32 = 0.0;
    if (is_clear) {
      emission = vec3<f32>(1.0, 1.0, 1.0) * (0.1255 * clearVeil);
      transmittance = mix(1.0, 0.95, clearVeil);
      lift = 0.0;
      chromaGain = mix(1.08, 1.06, clearVeil);
      contourStr = 0.0;
      contourDirAmt = mix(0.32, 0.77, clearVeil);
      bevelShadowStr = 0.0;
      glintLum = mix(1.85, 1.35, clearVeil);
      glintFaceGain = mix(0.14, 0.25, clearVeil);
      glintVib = mix(2.4, 1.5, clearVeil);
    } else if (is_adaptive) {
      let is_inverting = (v_p.z < 0.0);
      var val = in.v_pad.x;
      let ad_slotted = (v_p.y > 6.1);
      if (u.opt_f.x > 0.5) { val = val * bgA; }
      let baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      if (is_dark) {
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        let denseT = val * solidFade;
        fogT = denseT * 0.65;
        brightTSaved = 0.0;
        regExtra = extra;
        let darkPow = pow(extra, 1.00);
        let darkCPow = pow(extra, 1.05);
        let darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
        let darkEm = mix(vec3<f32>((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
        let darkTrans = mix(0.59, 0.0, darkPow);
        let darkLift = mix(0.55, 0.0, extra);
        let darkChroma = mix(1.05, 0.0, darkCPow);
        emission = darkEm;
        transmittance = mix(darkTrans, min(darkTrans, 0.24), denseT);
        lift = mix(darkLift, 0.10, denseT);
        chromaGain = mix(darkChroma, 0.55, denseT);
        darkAdGlareW = (1.0 - extra);
        contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else if (is_inverting && ad_slotted) {
        let darkMix = val * solidFade;
        fogT = 0.0;
        darkMixSaved = darkMix;
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        let lightPow = pow(extra, 1.35);
        let lightBaseDens = mix(0.525, 1.0, lightPow);
        let darkExtra = extra;
        regExtra = mix(extra, darkExtra, darkMix);
        let darkPow = pow(darkExtra, 1.00);
        let darkCPow = pow(darkExtra, 1.05);
        let darkBump = 3.5 * smoothstep(0.0, 0.16, darkExtra) * (1.0 - smoothstep(0.22, 0.38, darkExtra));
        let lightEm = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightBaseDens;
        let darkEm = mix(vec3<f32>((34.0 + darkBump) / 255.0), vec3<f32>(32.0 / 255.0), pow(darkExtra, 1.5));
        let lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        emission = mix(lightEm, darkEm, darkMix);
        transmittance = mix(1.0 - lightBaseDens, mix(0.59, 0.0, darkPow), darkMix);
        lift = mix(lightLift, mix(0.55, 0.0, darkExtra), darkMix);
        chromaGain = mix(mix(1.00, 0.0, lightPow), mix(1.05, 0.0, darkCPow), darkMix);
        contourStr = mix(0.43, 0.88, darkMix);
        contourDirAmt = mix(0.77, 1.0, darkMix);
        bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else {
        let denseT = val * solidFade;
        fogT = denseT * 0.60;
        darkMixSaved = 0.0;
        let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        let lightPow = pow(extra, 1.35);
        let lightBaseDens = mix(0.525, 1.0, lightPow);
        let lightDens = mix(lightBaseDens, max(lightBaseDens, 0.74), denseT);
        let lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        emission = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
        transmittance = 1.0 - lightDens;
        lift = lightLift * (1.0 - 0.5 * denseT);
        chromaGain = mix(mix(1.00, 0.0, lightPow), 0.55, denseT);
        contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      }
    } else if (is_dark) {
      let darkDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      let extra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      regExtra = extra;
      let darkPow = pow(extra, 1.00);
      let darkCPow = pow(extra, 1.05);
      let darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
      emission = mix(vec3<f32>((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
      transmittance = mix(0.59, 0.0, darkPow);
      lift = mix(0.55, 0.0, extra);
      chromaGain = mix(1.05, 0.0, darkCPow);
      contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
      glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
    } else {
      let baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
      let extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      regExtra = extra;
      let lightPow = pow(extra, 1.35);
      let lightDens = mix(0.525, 1.0, lightPow);
      emission = mix(vec3<f32>(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
      transmittance = 1.0 - lightDens;
      lift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
      chromaGain = mix(1.00, 0.0, lightPow);
      contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
      glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
    }
    if (regMix > 0.001 && fogT > 0.001) {
      let fc = sampleBase + disp;
      let rD = mix(3.2, 4.2, fogT);
      let s1 = backdrop(fc + vec2<f32>( rD,  rD));
      let s2 = backdrop(fc + vec2<f32>(-rD,  rD));
      let s3 = backdrop(fc + vec2<f32>( rD, -rD));
      let s4 = backdrop(fc + vec2<f32>(-rD, -rD));
      let lowC = (refractColor * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);
      let interior = select(1.0, smoothstep(0.30 * bevel, 0.85 * bevel, inward), bevel > 0.001);
      let dampW = interior * (fogT * 0.72) * regMix;
      refractColor = mix(refractColor, lowC, dampW);
    }
    if (regMix > 0.0 && regMix < 1.0) {
      emission = mix(vec3<f32>(0.1255, 0.1255, 0.1255), emission, regMix);
      transmittance = mix(0.95, transmittance, regMix);
      lift = mix(0.0, lift, regMix);
      chromaGain = mix(1.06, chromaGain, regMix);
      contourStr = mix(0.0, contourStr, regMix);
      contourDirAmt = mix(0.77, contourDirAmt, regMix);
      bevelShadowStr = mix(0.0, bevelShadowStr, regMix);
      glintLum = mix(1.35, glintLum, regMix);
      glintFaceGain = mix(0.25, glintFaceGain, regMix);
      glintVib = mix(1.5, glintVib, regMix);
    }
    let rawRefractColor = refractColor;
    var extRimEnv = refractColor;
    var extRimValid: f32 = 0.0;
    var extBlurT: f32 = 0.0;
    let extDensFade = 1.0 - smoothstep(0.35, 0.85, regExtra);
    let extRadLen = length(extSpineVec);
    let extRadDir = select(vec2<f32>(0.0, 1.0), extSpineVec / extRadLen, extRadLen > 0.001);
    if (regMix > 0.001 && solidFade > 0.001 && extDensFade > 0.001 && colChroma < 0.16 && inward < 76.0) {
      let extBlur = max(v_p.w, 0.0);
      let extRefrSigned = min(in.v_pad.y, in.v_pad.y * (1.0 + abs(in.v_pad.z)));
      let extRefrGate = smoothstep(-1.0, 0.0, in.v_pad.y);
      let extMaxReach = max(3.0 * extBlur + extRefrSigned - 2.0, 0.0) * extRefrGate;
      if (extMaxReach > 1.0) {
        extBlurT = smoothstep(2.0, 10.0, extBlur);
        let extBaseValid = smoothstep(1.0, 4.0, extMaxReach) * extDensFade * extRefrGate;
        let extTintGate = 1.0 - smoothstep(0.08, 0.16, colChroma);
        let diffTail = exp(-max(inward - 2.0, 0.0) / 30.0) * (1.0 - smoothstep(52.0, 76.0, inward));
        let radCenterGate = smoothstep(0.18, 0.55, extRadLen / max(halfMinor, 1.0));
        let wideGate = smoothstep(4.0, 10.0, extBlur) * smoothstep(24.0, 48.0, halfMinor) * diffTail * radCenterGate;
        if (wideGate > 0.001) {
          let rDir = extRadDir;
          let tDir = vec2<f32>(-rDir.y, rDir.x);
          let dOutNear = inward + min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.60);
          let dOutFar  = inward + min(mix(18.0, 40.0, extBlurT), extMaxReach * 0.88);
          let spread   = min(14.0 + 0.36 * inward, extMaxReach * 0.45);
          let dBack    = min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.45);
          let wNear = backdrop(p + rDir * dOutNear);
          let wFarL = backdrop(p + rDir * dOutFar - tDir * spread);
          let wFarR = backdrop(p + rDir * dOutFar + tDir * spread);
          let wBack = backdrop(p - rDir * dBack);
          let wideAmb = wNear * 0.24 + (wFarL + wFarR) * 0.32 + wBack * 0.12;
          let ambDelta = smoothstep(0.008, 0.052, length(wideAmb - refractColor));
          let ambY = luma(wideAmb);
          let ambCh = wideAmb - vec3<f32>(ambY);
          let ambChLen = length(ambCh);
          let refY = luma(refractColor);
          let refChLen = length(refractColor - vec3<f32>(refY));
          let neutralRefGate = 1.0 - smoothstep(0.06, 0.16, refChLen);
          let regDarkAmb = select(darkMixSaved, 1.0 - brightTSaved, is_dark);
          let lightHeadroom = min(refY + 0.036 * diffTail * smoothstep(0.01, 0.08, ambChLen) * neutralRefGate, mix(0.995, 0.945, smoothstep(0.015, 0.08, ambChLen)));
          let lightAmbY = clamp(lightHeadroom, 0.0, 0.995);
          let lightAmbD = ambCh * mix(1.00, 1.48, diffTail * neutralRefGate);
          var sLA: f32 = 1.0;
          if (lightAmbD.r > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.r); } else if (lightAmbD.r < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.r)); }
          if (lightAmbD.g > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.g); } else if (lightAmbD.g < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.g)); }
          if (lightAmbD.b > 0.0001) { sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.b); } else if (lightAmbD.b < -0.0001) { sLA = min(sLA, lightAmbY / (-lightAmbD.b)); }
          let lightAmbTarget = clamp(vec3<f32>(lightAmbY) + lightAmbD * clamp(sLA, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let darkAmbY = clamp(mix(refY, ambY, 0.65) + 0.024 * diffTail * smoothstep(0.01, 0.08, ambChLen), 0.0, 0.995);
          let darkAmbD = ambCh * mix(0.90, 1.12, diffTail);
          var sDA: f32 = 1.0;
          if (darkAmbD.r > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.r); } else if (darkAmbD.r < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.r)); }
          if (darkAmbD.g > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.g); } else if (darkAmbD.g < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.g)); }
          if (darkAmbD.b > 0.0001) { sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.b); } else if (darkAmbD.b < -0.0001) { sDA = min(sDA, darkAmbY / (-darkAmbD.b)); }
          let darkAmbTarget = clamp(vec3<f32>(darkAmbY) + darkAmbD * clamp(sDA, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let ambTarget = mix(lightAmbTarget, darkAmbTarget, regDarkAmb);
          let ambStr = mix(0.48, 0.30, regDarkAmb) * neutralRefGate;
          let ambW = ambStr * wideGate * extBaseValid * extTintGate * solidFade * regMix * ambDelta * bgA;
          refractColor = mix(refractColor, ambTarget, ambW);
        }
        if (need_grad && inward < 1.3) {
          let rimDirRaw = mix(surfaceNormal, extRadDir, 0.36 * extBlurT);
          let rimDirLen = length(rimDirRaw);
          let rimDir = select(surfaceNormal, rimDirRaw / rimDirLen, rimDirLen > 0.001);
          let pEdge = p + surfaceNormal * inward;
          let dRimNear = min(mix(6.5, 18.0, extBlurT), extMaxReach);
          let dRimFar  = min(mix(10.0, 38.0, extBlurT), extMaxReach);
          let rNear = backdrop(pEdge + rimDir * dRimNear);
          let rFar  = backdrop(pEdge + rimDir * dRimFar);
          extRimEnv = mix(rNear, rFar, mix(0.42, 0.72, extBlurT));
          extRimValid = extBaseValid * shortening * bgA;
        }
      }
    }
    let tintDarkEnv = (1.0 - smoothstep(0.18, 0.55, luma(refractColor))) * bgA;
    let regDarkContour = tintDarkEnv * max(select(darkMixSaved, 1.0, is_dark), smoothstep(0.08, 0.16, colChroma));
    let regExtContour = mix(0.34, 0.85, regDarkContour) * solidFade;
    contourStr = mix(contourStr, regExtContour, regMix);
    let Y = luma(refractColor);
    let regDarkOpt = select(darkMixSaved, 1.0, is_dark);
    let transLum = clamp(Y * (1.0 + lift * (1.0 - Y)), 0.0, 1.0);
    let Lt = clamp(transLum * transmittance, 0.0, 1.0);
    var baseLum = Lt;
    var kneeScale: f32 = 1.0;
    var darkKneeW: f32 = 0.0;
    let overlayKnee = smoothstep(0.09, 0.16, regExtra) * regMix * select(1.0, 0.0, is_adaptive);
    darkKneeW = overlayKnee * regDarkOpt;
    if (overlayKnee > 0.0) {
      let lightKneeW = overlayKnee * (1.0 - regDarkOpt) * bgA;
      let kt = transLum * 2.0;
      let kt2 = kt * kt;
      let kDenom = 1.0 + kt2 * kt2;
      let kInv = pow(kDenom, -0.25);
      let Lc = Lt * kInv;
      let D = max(transmittance - Lt, 0.0);
      let dt = D / 0.205;
      let dt2 = dt * dt;
      let dInv = pow(1.0 + dt2 * dt2, -0.25);
      let Dc = D * dInv;
      baseLum = Lt + (Lc - Lt) * darkKneeW + (max(transmittance - Dc, 0.0) - Lt) * lightKneeW;
      let darkKS = pow(kDenom, -0.075);
      kneeScale = 1.0 + (darkKS - 1.0) * darkKneeW + (dInv - 1.0) * lightKneeW;
    }
    var chromaVec = (refractColor - vec3<f32>(Y)) * (chromaGain * abs(v_p.z) * kneeScale);
    if (darkAdGlareW > 0.001) {
      if (baseLum > 0.18) {
        let over = baseLum - 0.18;
        let capped = 0.18 + 0.115 * (over / (over + 0.115));
        let newLum = mix(baseLum, capped, darkAdGlareW);
        chromaVec = chromaVec * (newLum / max(baseLum, 0.0001));
        baseLum = newLum;
      }
      let testRaw = emission + vec3<f32>(baseLum) + chromaVec;
      let peak = max(testRaw.r, max(testRaw.g, testRaw.b));
      if (peak > 0.44) {
        let lum0 = luma(emission) + baseLum;
        let s = clamp((0.44 - lum0) / max(peak - lum0, 0.0001), 0.0, 1.0);
        chromaVec = chromaVec * mix(1.0, s, darkAdGlareW);
      }
    }
    let transmittedColor = vec3<f32>(baseLum) + chromaVec;
    let rawBase = emission + transmittedColor;
    let maxC = max(rawBase.r, max(rawBase.g, rawBase.b));
    var legacyBase = rawBase;
    if (maxC > 1.0) {
      let lumL = clamp(luma(emission) + baseLum, 0.0, 0.999);
      let sL = clamp((1.0 - lumL) / max(maxC - lumL, 0.0001), 0.0, 1.0);
      legacyBase = vec3<f32>(lumL) + (rawBase - vec3<f32>(lumL)) * sL;
    }
    legacyBase = clamp(legacyBase, vec3<f32>(0.0), vec3<f32>(1.0));
    let clearClampW = smoothstep(0.005, 0.102, col.a);
    var baseColor = mix(legacyBase, clamp(rawBase, vec3<f32>(0.0), vec3<f32>(1.0)), clearClampW);
    if (regMix > 0.001 && (maxC > 1.0 || min(rawBase.r, min(rawBase.g, rawBase.b)) < 0.0)) {
      let lumR = clamp(luma(emission) + baseLum, 0.001, 0.999);
      let dC = rawBase - vec3<f32>(lumR);
      var s: f32 = 1.0;
      if (dC.r > 0.0001) { s = min(s, (1.0 - lumR) / dC.r); } else if (dC.r < -0.0001) { s = min(s, lumR / (-dC.r)); }
      if (dC.g > 0.0001) { s = min(s, (1.0 - lumR) / dC.g); } else if (dC.g < -0.0001) { s = min(s, lumR / (-dC.g)); }
      if (dC.b > 0.0001) { s = min(s, (1.0 - lumR) / dC.b); } else if (dC.b < -0.0001) { s = min(s, lumR / (-dC.b)); }
      let regProjected = clamp(vec3<f32>(lumR) + dC * clamp(s, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
      let projMix = mix(0.25, mix(0.08, 0.35, regDarkOpt), smoothstep(0.08, 0.16, regExtra));
      let regMapped = mix(clamp(rawBase, vec3<f32>(0.0), vec3<f32>(1.0)), regProjected, projMix);
      baseColor = mix(baseColor, regMapped, regMix);
    }
    let holeTrans = select(transmittance, min(transmittance, mix(0.295, 0.247, darkKneeW)), is_dark);
    var ga = select(1.0, 1.0 - (1.0 - bgA) * clamp(holeTrans, 0.0, 1.0), u.opt_f.x > 0.5);
    let isTailBubble = has_bubble && (in.v_pad.w < -0.5);
    let prominentT = smoothstep(0.81, 0.85, col.a);
    if (colChroma > 0.08 && col.a > 0.001) {
      let tintW = select(mix(0.46, 0.98, smoothstep(0.40, 0.58, col.a)), col.a * 1.15, col.a <= 0.40);
      let prominentBase = mix(baseColor, col.rgb, tintW);
      let prominentGa = mix(ga, 1.0, tintW);
      if (isTailBubble && prominentT < 0.999) {
        let tClear = 1.0 - smoothstep(0.54, 0.60, col.a);
        let refChroma = refractColor - vec3<f32>(Y);
        let clearGlass = clamp(col.rgb * (0.635 + 0.375 * clamp(Y, 0.0, 1.0)) + refChroma * 0.24, vec3<f32>(0.0), vec3<f32>(1.0));
        let regTintW = select(mix(0.67, 0.99, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), clamp(col.a * (0.67 / 0.65), 0.0, 0.67), col.a <= 0.65);
        let darkFrost = vec3<f32>(34.0 / 255.0) + refractColor * 0.59;
        let lightFrost = vec3<f32>(253.0 / 255.0) * 0.525 + refractColor * 0.475;
        let frostedBase = mix(darkFrost, lightFrost, smoothstep(0.20, 0.65, Y));
        let regGlass = clamp(mix(frostedBase, col.rgb, regTintW) + refChroma * mix(0.14, 0.06, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), vec3<f32>(0.0), vec3<f32>(1.0));
        let glassColor = mix(regGlass, clearGlass, tClear);
        let glassGa = mix(ga, 1.0, clamp(mix(regTintW, col.a * 1.40, tClear), 0.0, 1.0));
        baseColor = mix(glassColor, prominentBase, prominentT);
        ga = mix(glassGa, prominentGa, prominentT);
      } else {
        baseColor = prominentBase;
        ga = prominentGa;
      }
    }
    var spot: f32 = 0.0;
    if (spot_raw > 0.5) {
      let q = spot_raw - 1.0;
      let qx = floor(q * 0.000244140625);
      let qy = q - qx * 4096.0;
      let gp = in.v_rect.xy + vec2<f32>(qx * 0.5 - 256.0, qy * 0.5 - 256.0);
      let gr = max(min(in.v_rect.z, in.v_rect.w) * 1.5, 64.0);
      spot = 1.0 - smoothstep(gr * 0.1, gr, length(p - gp));
      let spotGain = select(0.08, 0.16, isTailBubble && colChroma > 0.08 && prominentT < 0.999);
      baseColor = clamp(baseColor + vec3<f32>(spotGain * spot), vec3<f32>(0.0), vec3<f32>(1.0));
    }
    var rn = vec2<f32>(0.0, 0.0);
    var tangency: f32 = 0.0;
    if (need_grad) {
      let la = u.glight;
      rn = vec2<f32>(surfaceNormal.x * la.x + surfaceNormal.y * la.y, -surfaceNormal.x * la.y + surfaceNormal.y * la.x);
      tangency = abs(rn.x);
    }
    var result = baseColor;
    if (bevelShadowStr >= 0.001 && inward < 23.0) {
      let lightFacing = -rn.y;
      let shadowShift = 6.0 * lightFacing;
      let penumbra = 2.0 * shadowShift;
      let bevelLeading = select(1.0, smoothstep(0.0, penumbra, inward), penumbra > 0.001);
      let bevelFalloff = 1.0 - smoothstep(0.0, 16.0, inward - shadowShift);
      let wrappedFacing = smoothstep(0.0, 1.0, lightFacing * 0.5 + 0.5);
      let bevelDir = mix(1.0, wrappedFacing, 0.5);
      let bevelShadow = clamp(bevelLeading * bevelFalloff * bevelDir * bevelShadowStr, 0.0, 1.0);
      result = max(result - transmittedColor * bevelShadow, vec3<f32>(0.0));
    }
    let clearVeilC = smoothstep(0.005, 0.102, col.a);
    if (in.v_c2.x > 0.01 && inward < 6.0 && regMix < 0.999) {
      let glintProfile = mix(
        clamp(1.0 - inward / 1.2, 0.0, 1.0) + 0.21 * clamp(1.0 - inward / 4.8, 0.0, 1.0),
        clamp(1.0 - inward / 1.35, 0.0, 1.0) + 0.24 * clamp(1.0 - inward / 5.5, 0.0, 1.0),
        clearVeilC
      );
      let dirLobe = pow(max(1.0 - tangency, 0.0), mix(0.85, 1.35, clearVeilC));
      let lobe = mix(mix(0.30, 0.08, clearVeilC), 1.0, dirLobe);
      let tabRimAmt = droplet * select(0.0, clamp((abs(in.v_pad.z) - 0.04) / 0.12, 0.0, 1.0), isRoleTab);
      let glintGain = max(0.58 * clearVeilC, 0.44 * tabRimAmt);
      let glint = clamp(in.v_c2.x * glintGain * lobe * glintProfile + spot * 0.08 * glintProfile, 0.0, 1.0) * (1.0 - regMix);
      let resLum = luma(result);
      let glintTarget = vec3<f32>(glintLum) + result * glintFaceGain + (result - vec3<f32>(resLum)) * glintVib;
      result = clamp(mix(result, glintTarget, glint), vec3<f32>(0.0), vec3<f32>(1.0));
      ga = mix(ga, 1.0, glint);
    }
    let clrWallW = clearVeilC * (1.0 - regMix);
    if (clrWallW > 0.001 && inward < 4.0) {
      let clrAcross = pow(max(1.0 - rn.y * rn.y, 0.0), 1.8);
      let clrInvS = 1.0 / max(u.scale, 1.0);
      let clrW0 = mix(max(0.20, 0.50 * clrInvS), max(0.28, 0.75 * clrInvS), clrAcross);
      let clrL  = mix(0.06, 0.12, clrAcross);
      let clrCov = mb_bevel_cov(sd_px, u.scale, clrW0, clrL);
      let clrHair = clamp(clrCov / max(materialAlpha, 0.001), 0.0, 1.0) * clrAcross * clrWallW;
      if (clrHair > 0.001) {
        let clrEnv = backdrop(p + surfaceNormal * 1.2);
        let clrBrightGate = smoothstep(0.55, 0.90, luma(clrEnv)) * 0.55;
        let clrWall = pow(max(clrEnv, vec3<f32>(1e-6)), vec3<f32>(1.75)) * 0.695;
        result = mix(result, clrWall, clrHair * clrBrightGate);
      }
    }
    if (regMix > 0.001) {
      let regDark = select(darkMixSaved, 1.0, is_dark);
      let regDarkRim = regDark * tintDarkEnv;
      let tintChroma = smoothstep(0.08, 0.16, colChroma);
      if (in.v_c2.x > 0.01 && inward < 12.0 && solidFade > 0.001) {
        let along = -rn.y;
        let lit = max(along, 0.0);
        let opp = max(-along, 0.0);
        let lit2 = lit * lit;
        let opp2 = opp * opp;
        let diagPos = max(rn.x * rn.y, 0.0) * 2.0;
        let diagNeg = max(-rn.x * rn.y, 0.0) * 2.0;
        let regLobe = 1.0 * (lit2 * lit2) + mix(0.96, 0.94, regDark) * (opp2 * opp2) + mix(0.22, 0.30, regDark) * (diagPos * diagPos) + mix(0.18, 0.24, regDark) * (diagNeg * diagNeg) + 0.06 * regDark;
        let regCore = exp(-max(0.0, inward - 0.15) / 0.55);
        let regTailLight = exp(-inward / 2.2);
        let regTailDark  = exp(-inward / 3.8);
        let regTail = mix(regTailLight, regTailDark, regDark);
        let resY = luma(result);
        let regEaseLight = 1.0 / max(1.0 - 0.75 * resY, 0.25);
        let regEase = mix(regEaseLight, pow(max(1.0 - resY, 0.0), 0.25), regDarkRim);
        let regRimGain = 1.0 * clamp(in.v_c2.x / 0.6, 0.0, 1.5);
        let regCoreW = mix(0.21, 0.24, regDark) * (1.0 - tintChroma);
        let regTailW = mix(0.030, 0.055, regDark) * (1.0 - tintChroma);
        var lipY = resY;
        if (inward < 3.0 && regDarkRim < 0.999 && tintChroma < 0.999) {
          let tang = vec2<f32>(-surfaceNormal.y, surfaceNormal.x) * 3.0;
          let lt1 = backdrop(sampleBase + disp + tang);
          let lt2 = backdrop(sampleBase + disp - tang);
          let avgBgY = (Y + luma(lt1) + luma(lt2)) * (1.0 / 3.0);
          lipY = clamp(luma(emission) + clamp(avgBgY * (1.0 + lift * (1.0 - avgBgY)) * transmittance, 0.0, 1.0), 0.0, 1.0);
        }
        let brightLip = smoothstep(0.77, 0.92, lipY) * (1.0 - regDarkRim) * (1.0 - tintChroma);
        let lipProfile = exp(-max(0.0, inward - 0.70) / 0.55);
        let tailShort = select(1.0, shortening, in.v_pad.w < -0.5);
        let regRim = (regRimGain * regLobe * (regEase * (regCoreW * regCore + regTailW * regTail) + 0.72 * brightLip * lipProfile) + spot * 0.10 * regCore) * solidFade * regMix * tailShort;
        let regDarkEff = select(darkMixSaved, 1.0 - brightTSaved, is_dark);
        let extRimCoreMask = 1.0 - smoothstep(0.55, 0.95, inward);
        let rimSrc = mix(refractColor, extRimEnv, extRimValid * extRimCoreMask * (1.0 - tintChroma));
        let rimSrcY = luma(rimSrc);
        let rimSrcChroma = rimSrc - vec3<f32>(rimSrcY);
        let rimPeak = max(0.0, max(rimSrcChroma.r, max(rimSrcChroma.g, rimSrcChroma.b)));
        let extRimW = extRimValid * extRimCoreMask * (1.0 - tintChroma);
        let rimTarget = clamp(vec3<f32>(1.0 - rimPeak * 0.25 * extRimW) + rimSrcChroma * mix(1.0, mix(1.12, 1.40, regDarkEff), extRimW), vec3<f32>(0.0), vec3<f32>(1.0));
        var neutralRimRes = mix(result, rimTarget, clamp(regRim, 0.0, 1.0));
        var gaRim = mix(ga, 1.0, clamp(regRim, 0.0, 1.0));
        if (extRimValid > 0.001 && inward < 1.2 && tintChroma < 0.999) {
          let extRimGate = smoothstep(0.0, 0.6, in.v_c2.x);
          let extDiff = smoothstep(0.02, 0.18, length(extRimEnv - rawRefractColor));
          let extLip = exp(-inward / 0.28) * (1.0 - smoothstep(0.65, 1.05, inward));
          let extDir = mix(0.62, 1.0, min(abs(rn.y) * 1.15, 1.0));
          let extY = luma(extRimEnv);
          let extCh = extRimEnv - vec3<f32>(extY);
          let lightLum = clamp(mix(0.985, extY, mix(0.24, 0.14, extBlurT)), 0.84, 0.985);
          let lightD = extCh * mix(0.95, 0.55, extBlurT);
          var sL: f32 = 1.0;
          if (lightD.r > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.r); } else if (lightD.r < -0.0001) { sL = min(sL, lightLum / (-lightD.r)); }
          if (lightD.g > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.g); } else if (lightD.g < -0.0001) { sL = min(sL, lightLum / (-lightD.g)); }
          if (lightD.b > 0.0001) { sL = min(sL, (1.0 - lightLum) / lightD.b); } else if (lightD.b < -0.0001) { sL = min(sL, lightLum / (-lightD.b)); }
          let extReflLight = clamp(vec3<f32>(lightLum) + lightD * clamp(sL, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let darkLum = clamp(extY * 1.28 + 0.16, 0.0, 0.90);
          let darkD = extCh * mix(2.15, 2.75, extBlurT);
          var sD: f32 = 1.0;
          if (darkD.r > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.r); } else if (darkD.r < -0.0001) { sD = min(sD, darkLum / (-darkD.r)); }
          if (darkD.g > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.g); } else if (darkD.g < -0.0001) { sD = min(sD, darkLum / (-darkD.g)); }
          if (darkD.b > 0.0001) { sD = min(sD, (1.0 - darkLum) / darkD.b); } else if (darkD.b < -0.0001) { sD = min(sD, darkLum / (-darkD.b)); }
          let extReflDark = clamp(vec3<f32>(darkLum) + darkD * clamp(sD, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
          let extRefl = mix(extReflLight, extReflDark, regDarkEff);
          let extMixW = clamp(mix(mix(0.65, 0.52, extBlurT), mix(0.88, 0.86, extBlurT), regDarkEff) * extRimGate * extDir * extLip * extDiff * extRimValid * solidFade * regMix * (1.0 - tintChroma), 0.0, 0.90);
          neutralRimRes = mix(neutralRimRes, extRefl, extMixW);
          gaRim = mix(gaRim, 1.0, extMixW);
        }
        if (tintChroma > 0.001) {
          let stainedT = select(0.0, 1.0 - smoothstep(0.81, 0.85, col.a), isTailBubble);
          let lightEnv = smoothstep(0.45, 0.85, Y) * stainedT;
          let tintCore = exp(-inward / 0.80);
          let tintTail = exp(-inward / 3.2);
          let lightRimMask = mix(1.0, smoothstep(0.38, 0.65, inward) * 0.40, lightEnv);
          let tintRimAmt = clamp(regRimGain * regLobe * (0.95 * tintCore + 0.12 * tintTail) * solidFade * regMix * tailShort * lightRimMask, 0.0, 1.0);
          let rLin = pow(max(result, vec3<f32>(0.0)), vec3<f32>(2.2));
          let brightTint = smoothstep(0.40, 0.70, resY);
          var tintLit = pow(clamp(rLin * (1.0 + mix(1.05, 0.65, brightTint) * tintRimAmt) + vec3<f32>(mix(0.007, 0.002, brightTint) * tintRimAmt), vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
          if (stainedT > 0.001) {
            let tReg = smoothstep(0.54, 0.62, col.a);
            let outerDarkW = (1.0 - smoothstep(0.28, 0.58, inward)) * lightEnv * solidFade * regMix;
            tintLit = tintLit * mix(1.0, 0.86, outerDarkW);
            let tintPeak = smoothstep(0.38, 0.62, inward) * exp(-max(0.0, inward - 0.65) / 0.55);
            let tintEdge = exp(-inward / 0.55);
            let rimProfile = mix(tintEdge, tintPeak, lightEnv);
            let rimStrength = mix(1.0, 0.82, lightEnv);
            let rimAmt = clamp(regRimGain * (regLobe * 0.68 + 0.10) * rimProfile * rimStrength * solidFade * regMix * stainedT * tailShort, 0.0, 0.68);
            let specCol = clamp(col.rgb * mix(1.65, 1.45, tReg) + vec3<f32>(mix(0.24, 0.12, tReg)), vec3<f32>(0.0), vec3<f32>(1.0));
            tintLit = mix(tintLit, specCol, rimAmt);
          }
          result = mix(neutralRimRes, tintLit, tintChroma);
          ga = mix(gaRim, mix(ga, 1.0, tintRimAmt), tintChroma);
        } else {
          result = neutralRimRes;
          ga = gaRim;
        }
      }
    }
    if (isModernDrop) {
      let backdropLuma = clamp(Y, 0.0, 1.0);
      let brightBg = smoothstep(0.35, 0.75, backdropLuma);
      let liftGain = select(select(select(0.098, 0.014, isRoleSeg), 0.025, isRoleTab), 0.020, isRoleLoupe);
      var dropRes = clamp(refractColor + vec3<f32>(liftGain * pressAmt * (1.0 - backdropLuma)), vec3<f32>(0.0), vec3<f32>(1.0));
      let domeScale = clamp(in.v_rect.w / 38.4, 0.80, 1.35);
      let sizeGate = smoothstep(28.0, 36.0, in.v_rect.w);
      let roleVol = select(select(select(1.0, mix(0.32, 0.30, brightBg), isRoleTab), 0.65, isRoleSeg), 0.0, isRoleLoupe);
      let upperFace = smoothstep(-0.15, 0.85, -surfaceNormal.y);
      let qTop = (inward - 8.5 * domeScale) / (6.2 * domeScale);
      let topEnv = exp(-qTop * qTop) * upperFace * smoothstep(0.55, 1.80, inward);
      dropRes = dropRes * (1.0 - mix(0.20, 0.082, brightBg) * roleVol * sizeGate * pressAmt * topEnv);
      let sideArc = pow(max(abs(surfaceNormal.x), 0.0), 1.6);
      let sideEnv = exp(-max(inward - 1.5, 0.0) / 4.2) * smoothstep(0.25, 1.20, inward);
      let sideVol = select(select(select(1.0, mix(0.25, 0.28, brightBg), isRoleTab), 0.55, isRoleSeg), 0.0, isRoleLoupe);
      dropRes = dropRes * (1.0 - mix(0.16, 0.065, brightBg) * sideVol * sizeGate * pressAmt * sideArc * sideEnv);
      let lowerFace = smoothstep(0.10, 0.85, surfaceNormal.y);
      let lowEnv = exp(-max(inward - 2.0, 0.0) / 5.5) * smoothstep(0.50, 1.60, inward);
      let lowVol = select(select(select(1.0, mix(0.30, 0.60, brightBg), isRoleTab), 0.45, isRoleSeg), mix(0.65, 0.45, brightBg), isRoleLoupe);
      dropRes = clamp(dropRes + vec3<f32>(mix(0.032, 0.025, brightBg) * lowerFace * lowEnv * lowVol * sizeGate * pressAmt), vec3<f32>(0.0), vec3<f32>(1.0));
      if (isRoleTab && tabRimS > 0.001 && pressAmt > 0.001 && inward < 14.0) {
        let wallBand = smoothstep(1.4, 4.2, inward) * (1.0 - smoothstep(8.2, 13.5, inward));
        let dirShade = mix(0.38, 1.0, smoothstep(-0.55, 0.75, -surfaceNormal.y) * 0.62 + 0.38 * abs(surfaceNormal.x));
        dropRes = dropRes * (1.0 - mix(0.14, 0.036, brightBg) * wallBand * dirShade * pressAmt * tabRimS);
        let botGlow = smoothstep(0.15, 0.90, surfaceNormal.y) * smoothstep(0.8, 2.6, inward) * (1.0 - smoothstep(5.0, 11.0, inward));
        dropRes = clamp(dropRes + vec3<f32>(mix(0.044, 0.026, brightBg) * botGlow * pressAmt * tabRimS), vec3<f32>(0.0), vec3<f32>(1.0));
      }
      let isThinLens = isRoleTab || isRoleLoupe;
      if (pressAmt > 0.001 && inward < 12.0) {
        let litTop = max(-surfaceNormal.y, 0.0);
        let litBot = max(surfaceNormal.y, 0.0);
        let lobeFloor = select(select(0.05, 0.14, isRoleLoupe), mix(0.10, 0.28, tabRimS), isRoleTab);
        let dirLobe = 0.96 * (litTop * litTop * litTop) + 1.00 * (litBot * litBot * litBot) + lobeFloor;
        let rimStart = select(0.45, 0.60, isRoleSw);
        let rimPeak  = select(0.75, 0.95, isRoleSw);
        let rimRise = smoothstep(rimStart, rimPeak, inward);
        let rimInset = max(inward - rimPeak, 0.0);
        let rimEnv = rimRise * (0.90 * exp(-rimInset / 0.36) + 0.12 * exp(-rimInset / 1.15));
        let tabRimBoost = select(select(0.24, 0.34, isRoleLoupe), mix(0.28, 0.52, tabRimS), isRoleTab);
        let tabRimBright = select(select(0.14, 0.34, isRoleLoupe), mix(0.34, 0.58, tabRimS), isRoleTab);
        let rimStr = mix(tabRimBoost, tabRimBright, brightBg) * dirLobe * rimEnv * pressAmt;
        dropRes = mix(dropRes, vec3<f32>(1.0), clamp(rimStr, 0.0, 1.0));
      }
      let across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.35);
      let invS = 1.0 / max(u.scale, 1.0);
      let hsWall = clamp(halfMinor / 19.2, 0.72, 1.25);
      let w0_top = select(select(0.24, mix(0.18, 0.20, brightBg), isThinLens), 0.30, isRoleSw) * hsWall;
      let w0_side = select(max(0.52 * hsWall, 1.55 * invS), max(0.24 * hsWall, 0.95 * invS), isThinLens);
      let w0_eff = mix(w0_top, w0_side, across);
      let L_eff  = select(mix(0.12, 0.42, across), mix(mix(0.08, 0.13, across), mix(0.10, 0.13, across), brightBg), isThinLens) * hsWall;
      let wallCov = mb_bevel_cov(sd_px, u.scale, w0_eff, L_eff);
      let wallRaw = clamp(wallCov / max(materialAlpha, 0.001), 0.0, 1.0);
      let wallBlend = wallRaw * select(0.94, 0.82, isThinLens) * pressAmt;
      if (wallBlend > 0.001) {
        let envBg = backdrop(p + surfaceNormal * 1.2);
        let envY = luma(envBg);
        let envChroma = max(envBg.r, max(envBg.g, envBg.b)) - min(envBg.r, min(envBg.g, envBg.b));
        let brightEnv = smoothstep(0.35, 0.75, envY);
        let satEnv = smoothstep(0.10, 0.35, envChroma);
        let wallMix = select(wallBlend, wallRaw * mix(mix(0.62, 0.56, tabRimS), mix(0.92, 0.76, tabRimS), brightEnv) * pressAmt, isThinLens);
        let tabMulDark = mix(0.50, 0.62, tabRimS);
        let tabMulBright = mix(mix(0.79, 0.72, across), mix(0.84, 0.79, across), tabRimS);
        let neutralMul = select(mix(0.26, mix(0.80, 0.72, across), brightEnv), mix(tabMulDark, tabMulBright, brightEnv), isThinLens);
        let neutralTint = envBg * neutralMul;
        let satTint = pow(max(envBg, vec3<f32>(0.0001)), vec3<f32>(1.25)) * mix(0.72, 0.84, select(0.0, tabRimS, isRoleTab));
        dropRes = mix(dropRes, mix(neutralTint, satTint, satEnv), wallMix);
      }
      if (!isRoleLoupe && pressAmt > 0.001 && inward < 12.0 && abs(in.v_pad.z) > 0.005) {
        let chromaGate = smoothstep(0.005, 0.04, abs(in.v_pad.z));
        let pBand = smoothstep(0.45, 0.75, inward) * (1.0 - smoothstep(1.35, 2.20, inward)) * pressAmt * chromaGate * (1.0 - tabRimS);
        let hw = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
        let pDark = mix(vec3<f32>(-0.025, 0.015, 0.045), vec3<f32>(0.048, 0.012, -0.032), hw);
        let pLight = mix(vec3<f32>(-0.085, 0.0, 0.0), vec3<f32>(-0.015, -0.075, -0.135), hw);
        let pAdd = mix(pDark, pLight, brightBg);
        dropRes = clamp(dropRes + pAdd * pBand, vec3<f32>(0.0), vec3<f32>(1.0));
      }
      result = mix(result, dropRes, droplet);
    } else if (is_drop) {
      let backdropLuma = clamp(Y, 0.0, 1.0);
      let brightBg = smoothstep(0.35, 0.75, backdropLuma);
      let liftGain = select(select(0.101, 0.008, isRoleSeg), 0.025, isRoleTab);
      let lensLift = liftGain * pressAmt * (1.0 - backdropLuma) * (1.0 - dropHairline);
      result = clamp(result + vec3<f32>(lensLift), vec3<f32>(0.0), vec3<f32>(1.0));
      let domeScale = clamp(in.v_rect.w / 38.0, 0.85, 1.35);
      let sizeGate = smoothstep(28.0, 36.0, in.v_rect.w);
      let upperFace = smoothstep(0.0, 0.75, -surfaceNormal.y);
      let qDome = (inward - 9.2 * domeScale) / (5.6 * domeScale);
      let domeEnv = exp(-qDome * qDome) * upperFace * smoothstep(0.65, 1.85, inward);
      let domeStr = mix(0.196, 0.086, brightBg) * sizeGate;
      result = result * (1.0 - domeStr * domeEnv * pressAmt);
      let lightSh = smoothstep(0.75, 1.80, inward) * (1.0 - smoothstep(4.5, 8.5, inward)) * upperFace * brightBg * sizeGate;
      result = result * (1.0 - 0.032 * lightSh * pressAmt);
      if (pressAmt > 0.001 && inward < 12.0) {
        let along = surfaceNormal.y;
        let lit = max(along, 0.0);
        let opp = max(-along, 0.0);
        let lobe = 1.0 * (lit * lit * lit) + 1.0 * (opp * opp * opp) + 0.14;
        let insetPt = max(0.0, inward - 0.60);
        let core = exp(-insetPt / 0.48);
        let shoulder = exp(-insetPt / 1.8);
        let ease = pow(max(1.0 - clamp(luma(result), 0.0, 1.0), 0.0), 0.30);
        let rimGain = select(select(1.0, 0.75, isRoleTab), 0.85, isRoleSeg);
        let rimLight = pressAmt * rimGain * lobe * ease * (0.205 * core + 0.025 * shoulder) * (1.0 - dropHairline);
        result = mix(result, vec3<f32>(1.0), clamp(rimLight, 0.0, 1.0));
      }
      if (isRoleSeg && pressAmt > 0.01) {
        let prismBand = smoothstep(0.40, 0.80, inward) * (1.0 - smoothstep(1.15, 1.85, inward)) * (1.0 - dropHairline) * pressAmt;
        if (prismBand > 0.001) {
          let hW = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
          let rawD = mix(vec3<f32>(-0.045, 0.015, 0.030), vec3<f32>(0.075, -0.015, -0.060), hW);
          let darkPrism = (rawD - vec3<f32>(luma(rawD))) * 0.60 * prismBand;
          let lightPrism = mix(vec3<f32>(-0.068, 0.0, 0.0), vec3<f32>(-0.055, -0.148, -0.188), hW) * prismBand;
          let pD = mix(darkPrism, lightPrism, brightBg);
          var sP: f32 = 1.0;
          if (pD.r > 0.0001) { sP = min(sP, (1.0 - result.r) / pD.r); } else if (pD.r < -0.0001) { sP = min(sP, result.r / (-pD.r)); }
          if (pD.g > 0.0001) { sP = min(sP, (1.0 - result.g) / pD.g); } else if (pD.g < -0.0001) { sP = min(sP, result.g / (-pD.g)); }
          if (pD.b > 0.0001) { sP = min(sP, (1.0 - result.b) / pD.b); } else if (pD.b < -0.0001) { sP = min(sP, result.b / (-pD.b)); }
          result = clamp(result + pD * clamp(sP, 0.0, 1.0), vec3<f32>(0.0), vec3<f32>(1.0));
        }
      }
      if (dropHairline > 0.001) {
        let across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.75);
        let shadeTB = mix(0.047, 0.161, brightBg);
        let shadeEnds = mix(0.063, 0.239, brightBg);
        let shade = mix(shadeTB, shadeEnds, across) * pressAmt;
        result = max(result - vec3<f32>(shade * dropHairline), vec3<f32>(0.0));
      }
    }
    result = clamp(result + vec3<f32>(mb_dither(p * u.scale) / 255.0), vec3<f32>(0.0), vec3<f32>(1.0));
    var extUseCov = ext_cov;
    var contourDir = mix(1.0, tangency, contourDirAmt);
    if (outward > -0.5 && regMix > 0.001 && solidFade > 0.001) {
      let extAcross = pow(max(1.0 - rn.y * rn.y, 0.0), mix(1.6, 2.2, regDarkContour));
      let extRegDir = mix(mix(0.30, 1.0, extAcross), extAcross, regDarkContour);
      let extW0 = mix(0.28, 0.36, extAcross);
      let extL  = mix(0.08, 0.14, extAcross);
      let regExtCov = mb_bevel_cov(outward, u.scale, extW0, extL);
      extUseCov = mix(ext_cov, regExtCov, regMix);
      contourDir = mix(contourDir, extRegDir, regMix);
    }
    let extTintSuppress = select(1.0, mix(1.0 - smoothstep(0.08, 0.16, colChroma), 1.0, prominentT), isTailBubble);
    let extA = extUseCov * contourStr * contourDir * extTintSuppress * in.v_c2.w;
    let visA = materialAlpha * in.v_c2.w;
    if (u.opt_f.x > 0.5) { ga = max(ga, max(result.r, max(result.g, result.b))); }
    let outA = clamp(visA * ga + extA, 0.0, 1.0) * cover;
    if (u.opt_f.x > 1.5) {
      let covA = clamp(visA + extA, 0.0, 1.0) * cover;
      var eraseK = 0.0;
      if (1.0 - outA > 1e-4) {
        eraseK = clamp((covA - outA) / (1.0 - outA), 0.0, 1.0);
      }
      return vec4<f32>(0.0, 0.0, 0.0, eraseK);
    }
    o = vec4<f32>(result * (visA * cover), outA);
    return o;
  }

  if (kind == 8) {
    let s_rr = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
    let d8 = sd_rr(p, in.v_rect, s_rr);
    let materialAlpha = clamp(0.5 - d8 * u.scale, 0.0, 1.0);
    if (materialAlpha < 0.005) { discard; }
    let halfMinor = max(min(in.v_rect.z, in.v_rect.w) * 0.5, 1.0);
    let inward = max(-d8, 0.0);
    let rawBevel = max(in.v_c2.y, 0.0);
    let rawAmount = max(in.v_c2.z, 0.0);
    let lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
    let bevel = rawBevel * lensScale;
    let amount = rawAmount * lensScale;
    var disp = vec2<f32>(0.0, 0.0);
    if (inward < bevel && bevel > 0.001 && amount > 0.001) {
      let e = 0.5;
      let grad = vec2<f32>(
        sd_rr(p + vec2<f32>(e, 0.0), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(e, 0.0), in.v_rect, s_rr),
        sd_rr(p + vec2<f32>(0.0, e), in.v_rect, s_rr) - sd_rr(p - vec2<f32>(0.0, e), in.v_rect, s_rr)
      ) / (2.0 * e);
      let gradLen = length(grad);
      let surfaceNormal = select(vec2<f32>(0.0, 0.0), grad / gradLen, gradLen > 0.0001);
      let shortening = sqrt(clamp(gradLen, 0.0, 1.0));
      let bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
      let curve = select(1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0)), bevelX * bevelX, v_p.w <= 0.05);
      let mag = amount * curve * shortening;
      disp = surfaceNormal * (-mag);
    }
    let uv = (p + disp) * u.map.xy + u.map.zw;
    var fg = vec4<f32>(0.0);
    if (uv.x >= u.uvc.x && uv.x <= u.uvc.z && uv.y >= u.uvc.y && uv.y <= u.uvc.w) {
      fg = textureSampleLevel(u_bd, s_bd, uv, 0.0);
    }
    o = fg * (materialAlpha * col.a);
    return o * cover;
  }

  if (kind == 17) {
    let lp = in.v_ramp.xy;
    let sz = max(v_p.zw, vec2<f32>(1e-6));
    let edge = clamp(0.5 - ld17 / fw17, 0.0, 1.0);
    let uv = in.v_c2.xy + clamp(lp / sz, vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let dudx = (d_lp_dx / sz) * in.v_c2.zw;
    let dudy = (d_lp_dy / sz) * in.v_c2.zw;
    var pic = textureSampleGrad(u_img, s_img, clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    pic = mb_convert_ext_tex(pic, u.opt_f.z);
    pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    o = pic * (col.a * edge);
    return o * cover;
  }

  let hs = in.v_rect.zw * 0.5;
  let c = in.v_rect.xy + hs;
  let band = 1.0 + 2.0 / u.scale + select(max(v_p.z, 0.0), max(v_p.w, 0.5), kind == 2);
  let local_q = select(p - c, local_px / u.scale - hs,
      axis_aligned && (kind == 4 || (u.opt_f.y > 0.0 && (kind == 0 || kind == 2))));
  let rad = mb_corner_of(local_q, in.v_rr);
  var d = mb_sd_box(local_q, hs, rad, band);

  let tail_05 = (!SHORT_CLIP) && (kind == 0 || kind == 5) && (in.v_pad.w < -0.5) && (in.v_pad.y == 0.0) && (in.v_pad.z == 0.0);
  let s_rr0 = select(vec4<f32>(v_p.x), in.v_rr, max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) > 0.0);
  if (!SHORT_CLIP) {
    if (tail_05) {
      d = sd_bubble_shape(p, in.v_rect, s_rr0, in.v_pad.w);
    } else if ((kind == 0 && in.v_pad.w >= 0.0) || kind == 5) {
      d = notch_cut(d, p, in.v_rect, in.v_pad);
    }
  }

  if (ONE_KIND == 4) {
    let uv = in.v_c2.xy + clamp(select((p - in.v_rect.xy) / in.v_rect.zw, local_px / size_px, axis_aligned), vec2<f32>(0.0), vec2<f32>(1.0)) * in.v_c2.zw;
    let extent = max(select(in.v_rect.zw, size_px, axis_aligned), vec2<f32>(1e-6));
    let dudx = select(dpdx_p, vec2<f32>(1.0, 0.0), axis_aligned) / extent * in.v_c2.zw;
    let dudy = select(dpdy_p, vec2<f32>(0.0, 1.0), axis_aligned) / extent * in.v_c2.zw;
    var pic = mb_sample_pic(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), dudx, dudy);
    if (in.v_pad.z >= -0.5) {
      pic = mb_convert_ext_tex(pic, u.opt_f.z);
    }
    var edge = clamp(0.5 - d * u.scale, 0.0, 1.0);
    if (in.v_pad.z > 0.5) {
      let size = in.v_rect.zw / in.v_c2.zw;
      let lo = in.v_rect.xy - in.v_c2.xy * size;
      let hi = lo + size;
      var a = lo - p;
      var b = p - hi;
      if (axis_aligned) {
        a = -in.v_c2.xy * size - local_px / u.scale;
        b = local_px / u.scale - (vec2<f32>(1.0) - in.v_c2.xy) * size;
      }
      if (in.v_c2.x >= 0.0) { a.x = -1e9; }
      if (in.v_c2.y >= 0.0) { a.y = -1e9; }
      if (in.v_c2.x + in.v_c2.z <= 1.0) { b.x = -1e9; }
      if (in.v_c2.y + in.v_c2.w <= 1.0) { b.y = -1e9; }
      let q = max(a, b);
      let pd = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
      pic = pic * (in.v_pad.w * clamp(0.5 - pd * u.scale, 0.0, 1.0));
      pic = pic + vec4<f32>(col.rgb * in.v_pad.y, in.v_pad.y) * (1.0 - pic.a);
      if (in.v_pad.x < 0.5 && max(max(abs(in.v_rr.x), abs(in.v_rr.y)), max(abs(in.v_rr.z), abs(in.v_rr.w))) <= 0.0 &&
          max(max(in.v_rc.x, in.v_rc.y), max(in.v_rc.z, in.v_rc.w)) > 0.0 &&
          select(all(in.v_rclip.xy >= in.v_rect.xy) && all(in.v_rclip.zw <= in.v_rect.xy + in.v_rect.zw),
              // (in pixels as its rect_px, the clip quantized: damage span_shift.pion span_pic_inside)
              all(mb_qpx4(in.v_rclip, u.scale).xy >= in.v_rot.zw) && all(mb_qpx4(in.v_rclip, u.scale).zw - in.v_rot.zw <= size_px),
              axis_aligned)) {
        edge = 1.0;
      }
    } else if (in.v_pad.z < -0.5) {
      pic = vec4<f32>(col.rgb * pic.a, pic.a);
    } else if (v_p.z > 0.0) {
      let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
      let bc = vec4<f32>(col.rgb, 1.0) * in.v_pad.y;
      pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
    } else {
      pic = vec4<f32>(pic.rgb * col.rgb, pic.a);
    }
    if (v_p.w > 0.0) {
      pic = vec4<f32>(mix(pic.rgb, vec3<f32>(dot(pic.rgb, mb_luma_weights(u.opt_f.z))), v_p.w), pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
    let p3_dither = (i32(u.opt_f.z + 0.5) & 1) != 0;
    if (in.v_c2.x < -0.5) {
      let q = local_q - in.v_c2.yz;
      let hh = max(hs - vec2<f32>(in.v_c2.w), vec2<f32>(0.0));
      let r0 = mb_corner_of(q, in.v_rr);
      let hr_abs = max(abs(r0) - in.v_c2.w, 0.0);
      let hr = select(hr_abs, -hr_abs, r0 < 0.0);
      let inb = clamp(0.5 - d * u.scale, 0.0, 1.0);
      // Branch, not select(): WGSL select() evaluates both sides, so blur 0 would run mb_shadow's Gaussian loop
      // with sigma 0 (division by zero) for nothing; the other four renderers short-circuit with ?:
      var sa: f32;
      if (v_p.w > 0.0) {
        sa = inb * (1.0 - mb_shadow(q, hh, hr, v_p.w));
      } else {
        sa = max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u.scale, 0.0, 1.0), 0.0);
      }
      var eff_a = col.a * sa;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
      o = vec4<f32>(col.rgb, 1.0) * eff_a;
      return o * cover;
    }
    if (!SHORT_CLIP && in.v_pad.x <= -2.5) {
      let d_sh = sd_bubble_shape(p, in.v_rect, s_rr0, in.v_pad.x);
      let sig = max(v_p.w, 0.25);
      var a_sh = 0.5 * (1.0 - mb_erf(d_sh / (sig * 1.41421356)));
      if (in.v_c2.x > 0.5) {
        let db = sd_bubble_shape(p + vec2<f32>(0.0, in.v_c2.y), in.v_rect, s_rr0, in.v_pad.x);
        a_sh = a_sh * clamp(0.5 + db * u.scale, 0.0, 1.0);
      }
      var eff_a = col.a * a_sh;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
      o = vec4<f32>(col.rgb, 1.0) * eff_a;
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    var eff_a = col.a * a;
    if (p3_dither && eff_a > 0.0 && eff_a < 1.0) { eff_a = clamp(eff_a + mb_dither(p * u.scale) / 255.0, 0.0, 1.0); }
    o = vec4<f32>(col.rgb, 1.0) * eff_a;
    return o * cover;
  }

  let a = clamp(0.5 - d * u.scale, 0.0, 1.0);
  if (kind == 5) {
    var g3 = backdrop(p);
    // UIScrollEdgeEffect.soft's veil and saturation follow its mask, Core Animation's easeInEaseOut
    // (cubic-bezier(0.42, 0, 0.58, 1)) closed form within 1/255: 0.52 smoothstep + 0.48 smootherstep, to the 0.92
    let f_clamped = clamp(fade_r, 0.0, 1.0);
    let s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
    let s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
    let m_soft = 0.52 * s3 + 0.48 * s5;
    let soft_w = pow(max(m_soft, 0.0), 0.92);
    let ps = select(1.0, soft_w, prog_glass);
    let sat = select(v_p.z, mix(1.0, v_p.z, ps), prog_glass);
    g3 = max(mix(vec3<f32>(luma(g3)), g3, sat), vec3<f32>(0.0));
    let ta = select(col.a, col.a * soft_w, prog_glass);
    g3 = g3 * (1.0 - ta) + col.rgb * ta;
    if (in.v_c2.x + in.v_c2.y + in.v_c2.z > 0.0) {
      let edge = clamp(0.5 + (d + 0.5) * u.scale, 0.0, 1.0);
      var dLit: f32 = sd_rr(p - vec2<f32>(0.5), in.v_rect, in.v_rr);
      var dBack: f32 = sd_rr(p + vec2<f32>(0.5), in.v_rect, in.v_rr);
      if (!SHORT_CLIP) {
        dLit = select(notch_cut(dLit, p - vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p - vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
        dBack = select(notch_cut(dBack, p + vec2<f32>(0.5), in.v_rect, in.v_pad), sd_bubble_shape(p + vec2<f32>(0.5), in.v_rect, s_rr0, in.v_pad.w), tail_05);
      }
      let lit = clamp(0.5 + dLit * u.scale, 0.0, 1.0);
      let back = clamp(0.5 + dBack * u.scale, 0.0, 1.0);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.x * edge);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.y * lit);
      g3 = mix(g3, vec3<f32>(1.0), in.v_c2.z * back);
    }
    g3 = g3 + vec3<f32>(mb_dither(p * u.scale) * ps / 255.0);
    let edge_a = select(1.0, smoothstep(0.0, 0.04, fade_r), prog_glass);
    o = vec4<f32>(g3, 1.0) * (a * in.v_c2.w * edge_a);
    return o * cover;
  }
  if (kind == 16 && i32(floor(v_p.y + 0.5)) == 16) {
    let gd = in.v_pad.yz / max(length(in.v_pad.yz), 1e-6);
    let gt = clamp(dot(p - c, gd) / max(abs(in.v_rect.z * gd.x) + abs(in.v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
    let gf = mix(vec4<f32>(col.rgb, 1.0) * col.a, vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a, gt);
    let gfrgb = clamp(gf.rgb + vec3<f32>(mb_dither(p * u.scale) * gf.a / 255.0), vec3<f32>(0.0), vec3<f32>(gf.a));
    o = vec4<f32>(gfrgb, gf.a) * a;
    return o * cover;
  }

  var fill = vec4<f32>(col.rgb, 1.0) * col.a;
  if (v_p.z > 0.0) {
    let inner = clamp(0.5 - (d + v_p.z) * u.scale, 0.0, 1.0);
    if (in.v_c2.a < 0.0) {
      let ra = min(-in.v_c2.a, 1.0);
      let denom = 1.0 - a * (1.0 - inner) * cover * ra;
      if (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) {
        o = fill * min((a * inner) / denom, 1.0 / cover);
      } else {
        o = vec4<f32>(0.0);
      }
      return o * cover;
    }
    let bc = vec4<f32>(in.v_c2.rgb, 1.0) * in.v_c2.a;
    fill = mix(bc, fill, inner);
  }
  o = fill * a;
  return o * cover;
}
`,wn=`
override USE_CULL_IDX: bool = false;
struct FastUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};
struct FastInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  _r0: vec4<f32>, _r1: vec4<f32>, _r2: vec4<f32>, _r3: vec4<f32>,
  rr: vec4<f32>,
  _r5: vec4<f32>, _r6: vec4<f32>, _r7: vec4<f32>, _r8: vec4<f32>,
  _r9: vec4<f32>, _r10: vec4<f32>,
};
@group(0) @binding(0) var<uniform> u: FastUniforms;
@group(0) @binding(1) var<storage, read> insts: array<FastInst>;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

${pl}

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

struct RectOut {
  @location(4) @interpolate(flat) rect_px: vec4<f32>,
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rect: vec4<f32>,
  @location(1) @interpolate(flat) v_color: vec4<f32>,
  @location(2) @interpolate(flat) v_clip: vec4<f32>,
  @location(3) @interpolate(flat) v_rr: vec4<f32>,
};

@vertex
fn vs_rect(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> RectOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_clip = inst.clip;
  let p0 = a_rect.xy - vec2<f32>(1.0);
  let p1 = a_rect.xy + a_rect.zw + vec2<f32>(1.0);
  let qlo = min(p0, p1);
  let qhi = max(p0, p1);
  // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
  let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
  let off_clip = (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
      qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
      qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep);
  let pos = p0 + corners[vid] * (a_rect.zw + vec2<f32>(2.0));
  let rel = pos - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var out: RectOut;
  out.rect_px = vec4<f32>(mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale), a_rect.zw * u.scale);
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rect = a_rect;
  out.v_color = inst.color;
  out.v_clip = a_clip;
  out.v_rr = inst.rr;
  return out;
}

@fragment
fn fs_rect(in: RectOut) -> @location(0) vec4<f32> {
  let p = in.pos.xy / u.scale + u.origin;
  let fp = in.pos.xy + u.origin * u.scale;
  let cq = mb_qpx4(in.v_clip, u.scale);
  if (fp.x < cq.x || fp.y < cq.y || fp.x > cq.z || fp.y > cq.w) {
    discard;
  }
  let hs = in.v_rect.zw * 0.5;
  let rel = select(p - (in.v_rect.xy + hs), (in.pos.xy + u.origin * u.scale - in.rect_px.xy) / u.scale - hs, u.opt_f.y > 0.0);
  let rad = mb_corner_of(rel, in.v_rr);
  var d: f32;
  if (rad == 0.0) {
    let q = abs(rel) - hs;
    d = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
  } else {
    d = mb_sd_box(rel, hs, rad, 1.0 + 2.0 / u.scale);
  }
  return (vec4<f32>(in.v_color.rgb, 1.0) * in.v_color.a) * clamp(0.5 - d * u.scale, 0.0, 1.0);
}

@fragment
fn fs_flat(in: RectOut) -> @location(0) vec4<f32> {
  return vec4<f32>(in.v_color.rgb, 1.0) * in.v_color.a;
}
`,Sn=`
override USE_CULL_IDX: bool = false;
struct FastUniforms {
  vp: vec2<f32>,
  scale: f32,
  img_mips: i32,
  origin: vec2<f32>,
  _pad: vec2<f32>,
  _pad1: vec4<f32>,
  _pad2: vec4<f32>,
  _pad3: vec4<f32>,
  opt_f: vec4<f32>,
  opt_i: vec4<u32>,
};
struct FastInst {
  rect: vec4<f32>,
  p: vec4<f32>,
  color: vec4<f32>,
  c2: vec4<f32>,
  clip: vec4<f32>,
  _r0: vec4<f32>, _r1: vec4<f32>, _r2: vec4<f32>,
  _r3: vec4<f32>, _r4: vec4<f32>, _r5: vec4<f32>, _r6: vec4<f32>,
  _r7: vec4<f32>, _r8: vec4<f32>, _r9: vec4<f32>, _r10: vec4<f32>,
};
@group(0) @binding(0) var<uniform> u: FastUniforms;
@group(0) @binding(1) var<storage, read> insts: array<FastInst>;
@group(0) @binding(2) var u_atlas: texture_2d_array<f32>;
@group(0) @binding(3) var s_atlas: sampler;
@group(0) @binding(4) var<storage, read> cull_idx: array<u32>;

// A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
// it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
// where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
fn mb_qpx(c: f32, s: f32) -> f32 {
  let p = c * s;
  if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) { return p; }
  return floor(p * 64.0 + 0.5) / 64.0;
}

fn mb_qpx4(c: vec4<f32>, s: f32) -> vec4<f32> {
  return vec4<f32>(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s));
}

struct GlyphOut {
  @location(4) @interpolate(flat) rect_px: vec4<f32>,
  @builtin(position) pos: vec4<f32>,
  @location(0) @interpolate(flat) v_rect: vec4<f32>,
  @location(1) @interpolate(flat) v_color: vec4<f32>,
  @location(2) @interpolate(flat) v_c2: vec4<f32>,
  @location(3) @interpolate(flat) v_clip: vec4<f32>,
};

@vertex
fn vs_glyph(@builtin(vertex_index) vid: u32, @builtin(instance_index) inst_i: u32) -> GlyphOut {
  var corners = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
  );
  var actual_i = inst_i;
  if (USE_CULL_IDX) {
    actual_i = cull_idx[u.opt_i.w + inst_i];
  }
  let inst = insts[actual_i];
  let a_rect = inst.rect;
  let a_clip = inst.clip;
  let qlo = min(a_rect.xy, a_rect.xy + a_rect.zw);
  let qhi = max(a_rect.xy, a_rect.xy + a_rect.zw);
  // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
  let ep = max(1.5, 0.5 * u.scale + 1.0) / max(u.scale, 1.0e-6);
  let off_clip = (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
      qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
      qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep);
  let pos = a_rect.xy + corners[vid] * a_rect.zw;
  let rel = pos - u.origin;
  let ndc = vec2<f32>(rel.x / u.vp.x * 2.0 - 1.0, 1.0 - rel.y / u.vp.y * 2.0);
  var out: GlyphOut;
  out.rect_px = vec4<f32>(mb_qpx(a_rect.x, u.scale), mb_qpx(a_rect.y, u.scale), a_rect.zw * u.scale);
  out.pos = select(vec4<f32>(ndc, 0.0, 1.0), vec4<f32>(2.0, 2.0, 2.0, 1.0), off_clip);
  out.v_rect = a_rect;
  out.v_color = inst.color;
  out.v_c2 = inst.c2;
  out.v_clip = a_clip;
  return out;
}

@fragment
fn fs_glyph(in: GlyphOut) -> @location(0) vec4<f32> {
  let p = in.pos.xy / u.scale + u.origin;
  let fp = in.pos.xy + u.origin * u.scale;
  let cq = mb_qpx4(in.v_clip, u.scale);
  if (fp.x < cq.x || fp.y < cq.y || fp.x > cq.z || fp.y > cq.w) {
    discard;
  }
  let off = abs(in.v_rect.zw * u.scale - in.v_c2.zw);
  let r0 = in.v_rect.xy * u.scale;
  let r0i = floor(r0 + vec2<f32>(0.5));
  let exact = (max(off.x, off.y) <= 0.05) && (max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05);
  let px = in.pos.xy + u.origin * u.scale;
  let tex = select(select((p - in.v_rect.xy) / in.v_rect.zw, (px - in.rect_px.xy) / in.rect_px.zw, u.opt_f.y > 0.0) * in.v_c2.zw,
      floor(select(p * u.scale, px, u.opt_f.y > 0.0) - r0i) + vec2<f32>(0.5), exact);
  let layer = max(floor(in.v_c2.y / ${yt}.0), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${yt}.0);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${yt}.0;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function dl(f){if(!f)return;if(f.destroyed=!0,f.frameScopeTimers){for(const d of f.frameScopeTimers)clearTimeout(d),f.deviceFrameScopeTimers&&f.deviceFrameScopeTimers.delete(d);f.frameScopeTimers.clear(),f.deviceFrameScopeTimers=null}const h=d=>{if(d&&d.tex)try{d.tex.destroy()}catch{}};if(h(f.cv),h(f.cv2),f.lvSets){for(const d of f.lvSets.values()){if(d.lv)for(const K of d.lv)h(K);if(d.lvTmp)for(const K of d.lvTmp)h(K)}f.lvSets.clear()}else{if(f.lv)for(const d of f.lv)h(d);if(f.lvTmp)for(const d of f.lvTmp)h(d)}if(f.lv=null,f.lvTmp=null,f.lvW=0,f.lvH=0,f.lensLv){for(const d of f.lensLv)h(d);f.lensLv=null}if(f.blTex){for(const d of f.blTex)h(d);f.blTex=null}if(f.blPy){for(const d of f.blPy)h(d);f.blPy=null}if(f.blPyW=0,f.blPyH=0,f.blPyCache=null,f.glassSlots){for(const d of f.glassSlots)h(d),d.tex=null,d.view=null,d.under=null,d.underN=0,d.refs=null,d.valid=!1;f.glassSlots=null}if(f.adTex){for(const d of f.adTex)h(d);f.adTex=null}if(h(f.adPeakTex),f.adPeakTex=null,f.veilTex){for(const d of f.veilTex)h(d);f.veilTex=null}if(f.ctx&&typeof f.ctx.unconfigure=="function")try{f.ctx.unconfigure()}catch{}f.cv=null,f.cv2=null,f.cvOk=!1,f.swapOk=!1,f.solidBundle=null,f.ctx=null}function Ti(f){if(f){if(f.prewarmTimer&&(clearTimeout(f.prewarmTimer),f.prewarmTimer=0),f.frameScopeTimers){for(const h of f.frameScopeTimers)clearTimeout(h);f.frameScopeTimers.clear()}if(f.fullCoreTimer&&(clearTimeout(f.fullCoreTimer),f.fullCoreTimer=0),f.fullCoreCancel){const h=f.fullCoreCancel;f.fullCoreCancel=null;try{h()}catch{}}if(f.pipelineJobs){for(const h of f.pipelineJobs.values())h.finished=!0,h.timer&&(clearTimeout(h.timer),h.timer=0);f.pipelineJobs.clear()}for(;f.pipelineQueue&&f.pipelineQueue.length>0;){const h=f.pipelineQueue.shift();h.finished=!0,h.timer&&(clearTimeout(h.timer),h.timer=0);try{h.resolve(null)}catch{}}if(f.pipelineWaiters){for(const h of[...f.pipelineWaiters])try{h(null)}catch{}f.pipelineWaiters.clear()}f.pipelinePromises&&f.pipelinePromises.clear(),f.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function kn(){const f=l.wgpuState;l.wgpuState=null,f?(f.lost=!0,Ti(f)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),dl(l.wgpuWin),l.wgpuWin=null;for(let h=0;h<na;h++){const d=$t[h];d&&d.wgpuWin&&(dl(d.wgpuWin),d.wgpuWin=null)}for(const h of Wt.values())if(h&&h.wgpuTex){try{h.wgpuTex.destroy()}catch{}h.wgpuTex=null,h.wgpuView=null,h.wgpuView0=null}if(wr)for(const h of wr.values())h.wgpu=null;for(const h of qs.values())if(h&&h.wgpuTex){try{h.wgpuTex.destroy()}catch{}h.wgpuTex=null,h.wgpuView=null,h.wgpuView0=null}for(const h of nl.values())h.wgpuTex&&Ps(h);for(const h of Is.values())if(h&&h.wgpuTex){try{h.wgpuTex.destroy()}catch{}h.wgpuTex=null,h.wgpuView=null}if(f){f.lost=!0;try{f.atlasTex&&f.atlasTex.destroy()}catch{}try{f.standTex&&f.standTex.destroy()}catch{}try{f.instBuf&&f.instBuf.destroy()}catch{}f.instShadowU32=null,f.instShadowI32=null,f.instShadowF32=null,Qi(f);try{f.uboBuf&&f.uboBuf.destroy()}catch{}f.uboShadowU32=null,Zi(f);try{f.postUboBuf&&f.postUboBuf.destroy()}catch{}try{f.adUboBuf&&f.adUboBuf.destroy()}catch{}try{f.meshUboBuf&&f.meshUboBuf.destroy()}catch{}try{f.blitUboBuf&&f.blitUboBuf.destroy()}catch{}try{f.blurCsUboBuf&&f.blurCsUboBuf.destroy()}catch{}f.blurCsUboBuf=null;try{f.cullDummyIdxBuf&&f.cullDummyIdxBuf.destroy()}catch{}f.cullDummyIdxBuf=null;try{f.cullIdxBuf&&f.cullIdxBuf.destroy()}catch{}f.cullIdxBuf=null;try{f.wgCountsBuf&&f.wgCountsBuf.destroy()}catch{}f.wgCountsBuf=null;try{f.wgOffsetsBuf&&f.wgOffsetsBuf.destroy()}catch{}f.wgOffsetsBuf=null;try{f.indirectBuf&&f.indirectBuf.destroy()}catch{}f.indirectBuf=null;try{f.cullUboBuf&&f.cullUboBuf.destroy()}catch{}f.cullUboBuf=null,f.cullUboShadowU32=null,er(f),f.cullBg=null;try{f.meshVbo&&f.meshVbo.destroy()}catch{}try{f.meshIbo&&f.meshIbo.destroy()}catch{}f.pendingMipmaps&&(f.pendingMipmaps.length=0),f.pendingMipTex&&f.pendingMipTex.clear(),f.mipBaseOnlyTex&&f.mipBaseOnlyTex.clear(),f.device&&Cs(f.device)}}function sr(f,h){if(!f||!h||h.length===0)return;let d=!1;for(let K=0;K<h.length;K++){const T=h[K];!T||!T.tex||(f.pendingMipTex&&f.pendingMipTex.delete(T.tex),f.mipBaseOnlyTex&&f.mipBaseOnlyTex.delete(T.tex),(T.retries||0)>0&&(d=!0))}d&&!f.lost&&!l.stopped&&(Li(!0),_e.requestFrame())}function jt(f,h){if(!f||f.lost||!h||h.length===0)return;f.pendingMipmaps||(f.pendingMipmaps=[]);let d=!1;for(let K=h.length-1;K>=0;K--){const T=h[K];if(!T||!T.tex||T.mips<=1)continue;const Y=(T.retries||0)+1;Y<=3?(T.retries=Y,f.pendingMipTex&&f.pendingMipTex.add(T.tex),f.pendingMipmaps.some(ye=>ye.tex===T.tex)||(f.pendingMipmaps.unshift(T),d=!0)):(f.pendingMipTex&&f.pendingMipTex.delete(T.tex),f.mipBaseOnlyTex&&f.mipBaseOnlyTex.add(T.tex),_e.log("invar webgpu mipmap generation dropped after 3 retries"))}d&&Lr(f)}function nr(f,h,d,K=null,T=null){if(!f||f.lost||!d||d.length===0)return!1;let Y=!1;for(let ye=0;ye<d.length;ye++){const de=d[ye];if(!de||!de.tex||de.mips<=1)continue;let et=null;try{et=f.getMipPipeline?f.getMipPipeline(de.format):null}catch(Oe){_e.log("invar webgpu mipmap pipeline error: "+Oe),et=null}if(!et){K&&K.push(de);continue}try{for(let Oe=1;Oe<de.mips;Oe++){const qt=de.tex.createView({baseMipLevel:Oe-1,mipLevelCount:1}),Nt=de.tex.createView({baseMipLevel:Oe,mipLevelCount:1}),ni=f.device.createBindGroup({layout:f.mipBgl,entries:[{binding:0,resource:qt},{binding:1,resource:f.linearClamp}]}),oi=h.beginRenderPass({colorAttachments:[{view:Nt,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});oi.setPipeline(et),oi.setBindGroup(0,ni),oi.draw(3,1,0,0),oi.end()}Y=!0,T&&T.push(de)}catch(Oe){_e.log("invar webgpu mipmap encode error: "+Oe),K&&K.push(de)}}return Y}function Lr(f){if(!f||f.lost||f.mipmapFlushScheduled||!f.pendingMipmaps||f.pendingMipmaps.length===0)return;f.mipmapFlushScheduled=!0;const h=f.gen;queueMicrotask(()=>{if(f.mipmapFlushScheduled=!1,f.lost||f.gen!==h||l.deviceGen!==h){f.pendingMipmaps&&(f.pendingMipmaps.length=0),f.pendingMipTex&&f.pendingMipTex.clear();return}if(!f.pendingMipmaps||f.pendingMipmaps.length===0)return;const d=f.pendingMipmaps.splice(0),K=[],T=[];try{const Y=f.device.createCommandEncoder();nr(f,Y,d,K,T)&&(f.queue.submit([Y.finish()]),sr(f,T)),K.length>0&&jt(f,K)}catch(Y){_e.log("invar webgpu mipmap flush error: "+Y),jt(f,d)}})}function or(f,h,d,K,T="rgba8unorm"){const Y=l.wgpuState;if(!(!Y||Y.lost||!f||K<=1)){Y.pendingMipmaps||(Y.pendingMipmaps=[]),Y.pendingMipTex&&Y.pendingMipTex.add(f),Y.mipBaseOnlyTex&&Y.mipBaseOnlyTex.delete(f);for(let ye=0;ye<Y.pendingMipmaps.length;ye++)if(Y.pendingMipmaps[ye].tex===f){Y.pendingMipmaps[ye].mips=K,Y.pendingMipmaps[ye].format=T,Y.pendingMipmaps[ye].retries=0,Lr(Y);return}Y.pendingMipmaps.push({tex:f,mips:K,format:T,retries:0}),Lr(Y)}}function Cn(f,h,d){const K=l.wgpuState;if(!K||K.lost||!(f>0&&h>0))return null;const T=ll(f,h);try{const Y=K.device.createTexture({size:[f,h,1],mipLevelCount:T,format:"rgba8unorm",usage:vt|zt|St});return K.queue.writeTexture({texture:Y,mipLevel:0},d,{bytesPerRow:f*4,rowsPerImage:h},[f,h,1]),T>1&&or(Y,f,h,T),Li(!0),{tex:Y,view:Y.createView(),w:f,h,mips:T}}catch{return null}}function Pn(f){const h=l.wgpuState;if(!h||h.lost||!f)return null;const d=f.width|0,K=f.height|0;if(!(d>0&&K>0))return null;const T=ll(d,K);try{const Y=h.device.createTexture({size:[d,K,1],mipLevelCount:T,format:"rgba8unorm",usage:vt|zt|St}),ye=!!(l.colorGamutRequested&&l.colorGamutRequested());let de=0;if(ye)try{h.queue.copyExternalImageToTexture({source:f},{texture:Y,premultipliedAlpha:!0,colorSpace:"display-p3"},[d,K]),de=1}catch{h.queue.copyExternalImageToTexture({source:f},{texture:Y,premultipliedAlpha:!0},[d,K]),de=0}else h.queue.copyExternalImageToTexture({source:f},{texture:Y,premultipliedAlpha:!0},[d,K]);return T>1&&or(Y,d,K,T),Li(!0),{tex:Y,view:Y.createView(),w:d,h:K,mips:T,gamutP3:de}}catch{return null}}function Ln(f,h=null){const d=l.wgpuState;if(!d||d.lost||!f)return!1;const K=h||f.shown;if(!K)return!1;const T=(K.videoWidth||K.displayWidth||K.codedWidth||K.width||0)|0,Y=(K.videoHeight||K.displayHeight||K.codedHeight||K.height||0)|0;if(T>0&&Y>0){if(h&&Math.max(T,Y)>d.device.limits.maxTextureDimension2D)return!1;if(!f.wgpuTex||f.wgpuW!==T||f.wgpuH!==Y){if(f.wgpuTex)try{f.wgpuTex.destroy()}catch{}f.wgpuTex=d.device.createTexture({size:[T,Y,1],format:"rgba8unorm",usage:vt|zt|St}),f.wgpuView=f.wgpuTex.createView(),f.wgpuW=T,f.wgpuH=Y}try{const ye=!!(l.colorGamutRequested&&l.colorGamutRequested());let de=0;if(ye)try{d.queue.copyExternalImageToTexture({source:K},{texture:f.wgpuTex,premultipliedAlpha:!0,colorSpace:"display-p3"},[T,Y]),de=1}catch{d.queue.copyExternalImageToTexture({source:K},{texture:f.wgpuTex,premultipliedAlpha:!0},[T,Y]),de=0}else d.queue.copyExternalImageToTexture({source:K},{texture:f.wgpuTex,premultipliedAlpha:!0},[T,Y]);return f.gamutP3=de,h||Li(!0),!0}catch(ye){if(h)throw ye;return!1}}}function Tn(f,h,d){const K=l.wgpuState;if(!K||K.lost||!K.atlasTex||!d)return!1;const T=Math.floor(h/yt),Y=d.width|0,ye=d.height|0;if(T<0||T>=l.atlasPagesN||!(Y>0&&ye>0))return!1;const de=d.data,et=new Uint8Array(Y*ye*4);for(let Oe=0;Oe<et.length;Oe+=4){const qt=de[Oe+3];qt===255?(et[Oe]=de[Oe],et[Oe+1]=de[Oe+1],et[Oe+2]=de[Oe+2],et[Oe+3]=255):qt>0&&(et[Oe]=(de[Oe]*qt+127)/255|0,et[Oe+1]=(de[Oe+1]*qt+127)/255|0,et[Oe+2]=(de[Oe+2]*qt+127)/255|0,et[Oe+3]=qt)}try{return K.queue.writeTexture({texture:K.atlasTex,origin:[f,h-T*yt,T]},et,{bytesPerRow:Y*4,rowsPerImage:ye},[Y,ye,1]),!0}catch{return!1}}function zn(f,h,d,K,T){const Y=l.wgpuState;if(!Y||Y.lost||!Y.atlasTex)return!1;const ye=Math.floor(h/yt);try{return Y.queue.writeTexture({texture:Y.atlasTex,origin:[f,h-ye*yt,ye]},T,{bytesPerRow:d*4,rowsPerImage:K},[d,K,1]),!0}catch{return!1}}function Mn(f){const h=l.wgpuState;if(!h||h.lost)return!1;const d=Math.min(f,l.atlasPagesN);try{const K=h.device.createTexture({size:[yt,yt,Math.max(1,f)],format:"rgba8unorm",usage:vt|zt|Dt});if(h.atlasTex&&d>0){const T=h.device.createCommandEncoder();for(let Y=0;Y<d;Y++)T.copyTextureToTexture({texture:h.atlasTex,origin:[0,0,Y]},{texture:K,origin:[0,0,Y]},[yt,yt,1]);h.queue.submit([T.finish()])}if(h.atlasTex)try{h.atlasTex.destroy()}catch{}return h.atlasTex=K,h.atlasView=K.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,f)}),h.frameBg=null,!0}catch{return!1}}function Rn(f){const h=f&32768?-1:1,d=f>>10&31,K=f&1023;return d===0?h*Math.pow(2,-14)*(K/1024):d===31?K?NaN:h*(1/0):h*Math.pow(2,d-15)*(1+K/1024)}async function ml(f,h,d,K,T,Y=null,ye=null){const de=l.wgpuState;if(!de||de.lost||!f||!(h>0&&d>0))return null;const et=l.deviceGen,qt=h*(T?8:4),Nt=h*4,ni=Math.ceil(qt/256)*256,oi=ni*d,ci=de.device.createBuffer({size:oi,usage:en|st});let _i=null;try{const cr=de.device.createCommandEncoder();let Tr=f;if(Y&&ye&&de.blitIntoView&&(_i=de.device.createTexture({size:[h,d,1],format:ye,usage:St|Dt}),de.blitIntoView(cr,Y,_i.createView(),ye,h,d,0,0),Tr=_i),cr.copyTextureToBuffer({texture:Tr},{buffer:ci,bytesPerRow:ni,rowsPerImage:d},[h,d,1]),de.queue.submit([cr.finish()]),await ci.mapAsync(rn),l.deviceGen!==et||!l.wgpuState||l.wgpuState.lost){try{ci.unmap()}catch{}return null}const zr=ci.getMappedRange(),xi=new Uint8Array(Nt*d);if(T){const gi=new Uint16Array(zr),zi=ni>>1;for(let It=0;It<d;It++){const ve=It*zi,Pt=It*Nt;for(let _t=0;_t<Nt;_t++){const Mi=Rn(gi[ve+_t]);xi[Pt+_t]=Mi>0?Mi>=1?255:Math.round(Mi*255):0}}}else{const gi=new Uint8Array(zr);for(let zi=0;zi<d;zi++){const It=zi*ni,ve=zi*Nt;if(K)for(let Pt=0;Pt<Nt;Pt+=4)xi[ve+Pt]=gi[It+Pt+2],xi[ve+Pt+1]=gi[It+Pt+1],xi[ve+Pt+2]=gi[It+Pt],xi[ve+Pt+3]=gi[It+Pt+3];else xi.set(gi.subarray(It,It+Nt),ve)}}return ci.unmap(),{w:h,h:d,px:xi}}catch{return null}finally{try{_i&&_i.destroy()}catch{}try{ci.destroy()}catch{}}}function Un(f){const{adapter:h,device:d,coreMod:K,surfFmt:T}=f,Y=K;let ye=null,de="idle",et=null,Oe=null,qt=null,Nt=null,ni=null,oi=null,ci=null,_i=null;const cr=()=>(_i||(_i=d.createShaderModule({label:"invar-blit",code:gn})),_i),Tr=()=>(Oe||(Oe=d.createShaderModule({label:"invar-mip",code:xn})),Oe),zr=()=>(qt||(qt=d.createShaderModule({label:"invar-post",code:dn})),qt),xi=()=>(Nt||(Nt=d.createShaderModule({label:"invar-ad",code:vn})),Nt),gi=()=>(ni||(ni=d.createShaderModule({label:"invar-mesh",code:_n})),ni),zi=()=>(oi||(oi=d.createShaderModule({label:"invar-rect",code:wn})),oi),It=()=>(ci||(ci=d.createShaderModule({label:"invar-glyph",code:Sn})),ci),ve=d.queue,Pt=d.limits||{},_t=Math.max(256,Pt.minUniformBufferOffsetAlignment||256),Mi=Math.ceil(624/_t)*_t,Ca=Mi/4,vl=Math.ceil(176/_t)*_t,Pa=vl/4,_l=Math.ceil(80/_t)*_t,La=_l/4,xl=Math.ceil(96/_t)*_t,Ta=xl/4,gl=Math.ceil(16/_t)*_t,za=gl/4,Ma=Math.ceil(80/_t)*_t,Gn=Ma/4,Ra=Math.ceil(64/_t)*_t,On=Ra/4,bl=Math.min(Pt.maxStorageBufferBindingSize||128*1024*1024,Pt.maxBufferSize||256*1024*1024),ui=d.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),hl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),Mr=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Rr=d.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),yl=d.createPipelineLayout({bindGroupLayouts:[hl,Mr,Rr]}),wl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),Ua=d.createPipelineLayout({bindGroupLayouts:[wl]}),Sl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),Da=d.createPipelineLayout({bindGroupLayouts:[Sl]}),kl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),qa=d.createPipelineLayout({bindGroupLayouts:[kl]}),Aa=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),En=d.createPipelineLayout({bindGroupLayouts:[Aa]}),Cl=new Map,Pl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),Fa=d.createPipelineLayout({bindGroupLayouts:[Pl]}),Ll=new Map,Tl=d.createTexture({size:[1,1,1],format:"rgba8unorm",usage:vt|zt});ve.writeTexture({texture:Tl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const ur=Tl.createView(),In=d.createBindGroup({layout:Mr,entries:[{binding:0,resource:ur},{binding:1,resource:ui}]}),Wn=d.createBindGroup({layout:Rr,entries:[{binding:0,resource:ur},{binding:1,resource:ur},{binding:2,resource:ur},{binding:3,resource:ui}]}),Ga=d.createTexture({size:[yt,yt,Math.max(1,l.atlasPagesN)],format:"rgba8unorm",usage:vt|zt|Dt}),Nn=Ga.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,l.atlasPagesN)});let Ur=4096*F*4;Ur>bl&&(Ur=Math.floor(bl/(F*4))*(F*4));let Bn=d.createBuffer({size:Math.max(F*4*16,Ur),usage:Gi|st});const Vn=d.createBuffer({size:16,usage:Gi|st}),Oa=Pt.maxBufferSize||256*1024*1024;let zl=Math.min(512,Math.max(16,Math.floor(Oa/Mi))),Kn=d.createBuffer({size:zl*Mi,usage:Et|st}),Ea=new Float32Array(zl*Ca),Yn=new Int32Array(Ea.buffer),Ml=256,Hn=d.createBuffer({size:Ml*vl,usage:Et|st}),$n=new Float32Array(Ml*Pa),Rl=128,jn=d.createBuffer({size:Rl*_l,usage:Et|st}),Xn=new Float32Array(Rl*La),Ul=128,Jn=d.createBuffer({size:Ul*xl,usage:Et|st}),Qn=new Float32Array(Ul*Ta),Dl=64,Zn=d.createBuffer({size:Dl*gl,usage:Et|st}),eo=new Int32Array(Dl*za);const Ia=new WeakMap,t={adapter:h,device:d,queue:ve,surfFmt:T,coreMod:K,linearClamp:ui,bglFrame:hl,bglImg:Mr,bglOpt:Rr,pipelineLayout:yl,bglPost:wl,postLayout:Ua,bglAd:Sl,adLayout:Da,bglMesh:kl,meshLayout:qa,mipBgl:Aa,mipPipelines:Cl,getMipPipeline:null,bglBlit:Pl,blitLayout:Fa,blitPipelines:Ll,blitIntoView:null,standTex:Tl,standView:ur,standImgBg:In,standOptBg:Wn,atlasTex:Ga,atlasView:Nn,instBuf:Bn,instBufBytes:Ur,maxStorageBytes:bl,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:_t,uboStride:Mi,uboFloats:Ca,uboCapSlots:zl,maxUboBufBytes:Oa,uboBuf:Kn,uboCpu:Ea,uboI32:Yn,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:vl,postUboFloats:Pa,postUboCap:Ml,postUboBuf:Hn,postUboCpu:$n,adUboStride:_l,adUboFloats:La,adUboCap:Rl,adUboBuf:jn,adUboCpu:Xn,meshUboStride:xl,meshUboFloats:Ta,meshUboCap:Ul,meshUboBuf:Jn,meshUboCpu:Qn,blitUboStride:gl,blitUboFloats:za,blitUboCap:Dl,blitUboBuf:Zn,blitUboI32:eo,blurCsUboStride:Ma,blurCsUboFloats:Gn,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:Vn,cullUboStride:Ra,cullUboFloats:On,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,glassAwaited:Lo,glassFailed:new Set,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let i=t.pendingMipmaps.length-1;i>=0;i--)t.pendingMipmaps[i].tex===e&&t.pendingMipmaps.splice(i,1)},lost:!1,gen:l.deviceGen};function ql(e){if(!e)return t.standImgBg;let i=Ia.get(e);return i||(i=d.createBindGroup({layout:Mr,entries:[{binding:0,resource:e},{binding:1,resource:ui}]}),Ia.set(e,i)),i}const to=new WeakMap,io=new WeakMap,ro=new WeakMap,lo=new WeakMap,ao=new WeakMap;function fr(e,i,r){let s=e;for(let m=0;m<i.length-1;m++){let a=s.get(i[m]);a||(a=new WeakMap,s.set(i[m],a)),s=a}const n=i[i.length-1];let o=s.get(n);return o||(o=r(),s.set(n,o)),o}function so(e,i,r){const s=e||t.standView,n=i||t.standView,o=r||t.standView;return s===t.standView&&n===t.standView&&o===t.standView?t.standOptBg:fr(to,[s,n,o],()=>d.createBindGroup({layout:Rr,entries:[{binding:0,resource:s},{binding:1,resource:n},{binding:2,resource:o},{binding:3,resource:ui}]}))}function Dr(){return t.frameBg||(t.frameBg=d.createBindGroup({layout:hl,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function Wa(e){const i=e*F*4;if(i>t.maxStorageBytes)return!1;if(i<=t.instBufBytes)return!0;let r=t.instBufBytes;for(;r<i;)r=Math.min(t.maxStorageBytes,r*2);if(r<i)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=r,t.instBuf=d.createBuffer({size:r,usage:Gi|st}),t.frameBg=null,t.cullBg=null,Qi(t),!0}function Al(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let r=t.uboCapSlots;for(;r<e;)r*=2;if(r*t.uboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.uboStride)),r<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=r,t.uboBuf=d.createBuffer({size:r*t.uboStride,usage:Et|st});const s=new Float32Array(r*t.uboFloats);return s.set(t.uboCpu),t.uboCpu=s,t.uboI32=new Int32Array(s.buffer),t.frameBg=null,Zi(t),!0}const qr=76007|1<<20|1<<21;function no(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]===0&&e[i+25]===0&&e[i+26]===0&&e[i+27]===0)return!0;const s=e[i+5],n=s===0||s===16;if(!n&&s!==1&&s!==11||e[i+20]!==0||e[i+23]!==0||s===0&&e[i+22]!==0||e[i+32]!==0||e[i+35]!==0||!(r>=.25&&r<=16))return!1;const o=e[i],m=e[i+1],a=e[i+2],c=e[i+3],p=e[i+60],v=e[i+61],u=e[i+62],y=e[i+63];if(!(a>0&&c>0&&p<u&&v<y&&o>=-32768&&m>=-32768&&o+a<=32768&&m+c<=32768&&p>=-32768&&v>=-32768&&u<=32768&&y<=32768))return!1;const _=(n?1:0)+.5/r+.125,x=o-p-_,H=m-v-_,M=u-(o+a)-_,N=y-(m+c)-_,G=1+2/r;for(let U=0;U<4;U++){const k=e[i+24+U];if(k===0)continue;const b=1.25*k;if(!(b>0&&b<=32768&&e[i+28+U]===1))return!1;const g=U===0||U===3?x:M,O=U<2?H:N;if(g>b||O>b)continue;const S=Math.max(b-g,0),B=Math.max(b-O,0);if(!(b>G&&S*S+B*B<(b-G)*(b-G)))return!1}return!0}function oo(e,i){if(!l.fastRectOn)return!1;const r=i*F;return Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0&&e[r+32]===0&&e[r+4]>=0&&e[r+36]===0&&e[r+37]===0&&e[r+38]===0&&e[r+39]===0&&e[r+44]===0&&e[r+45]===0&&e[r+46]===0&&e[r+47]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0}function Na(e,i,r,s,n,o,m){if(!(r>0&&s>0))return!1;const a=i*F;return Math.round(e[a+5])===0&&e[a+2]>0&&e[a+3]>0&&e[a+4]===0&&e[a+6]<=0&&e[a+20]===0&&e[a+21]===0&&e[a+22]===0&&e[a+23]===0&&e[a+24]<=0&&e[a+25]<=0&&e[a+26]<=0&&e[a+27]<=0&&e[a+32]===0&&e[a+36]===0&&e[a+37]===0&&e[a+38]===0&&e[a+39]===0&&e[a+44]===0&&e[a+45]===0&&e[a+46]===0&&e[a+47]===0&&e[a+53]===0&&e[a+55]===0&&e[a+57]===0&&e[a+59]===0&&e[a]<=0&&e[a+1]<=0&&e[a]+e[a+2]>=r&&e[a+1]+e[a+3]>=s&&e[a+16]<=0&&e[a+17]<=0&&e[a+18]>=r&&e[a+19]>=s&&Math.abs(e[a+11]-1)<=1e-6&&Math.abs(e[a+8]-n)<=1e-6&&Math.abs(e[a+9]-o)<=1e-6&&Math.abs(e[a+10]-m)<=1e-6}function Fl(e,i,r,s,n,o,m,a,c){let p=o,v=m,u=a,y=0,_=!1;if(i>0&&c===1&&l.fastRectOn&&r<=4096&&s<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===r&&e[3]*n===s&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&Na(e,0,r/n,s/n,e[8],e[9],e[10]))for(p=e[8],v=e[9],u=e[10],_=!0,y=1;y<i&&oo(e,y);){const x=y*F;if(e[x+8]!==p||e[x+9]!==v||e[x+10]!==u||e[x+11]!==1)break;y++}else if(c>=1&&n>0){const x=r/n,H=s/n;for(;y<i&&Na(e,y,x,H,o,m,a);)y++}return{clearR:p,clearG:v,clearB:u,start:y,usedOpaqueFillClear:_}}function Ba(e,i,r,s=!1){const n=Math.min(r-1,i+(s?sn:an)+1);for(let o=i+1;o<=n;o++){const m=o*F,a=Math.round(e[m+5]);if(a===15){if(s){for(let p=40;p<60;p++)if(e[m+p]!==0)return-1}return o}if(!(a===0||a===2||s&&(a===1||a===3||a===11||a===16))||e[m+20]!==0)return-1}return-1}function co(e,i,r,s,n){const o=e.blPyCache,m=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!o||o.gamutP3!==m||o.tw!==r||o.th!==s||o.sc!==n||o.sigma!==i.sigma||o.w!==i.w||o.h!==i.h||o.blPyW!==e.blPyW||o.blPyH!==e.blPyH||!e.blPy?.[o.k]?.view||o.k!==el(i.sigma*n,3,!1).k||o.bits.length!==i.bits.length)return!1;if(o.px0===i.px0&&o.py0===i.py0&&o.pb0===i.pb0){for(let v=0;v<o.bits.length;v++)if(o.bits[v]!==i.bits[v])return!1;return!t.lost}if(_e.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const a=i.px0-o.px0,c=i.py0-o.py0;return i.pb0-o.pb0!==-c?!1:Us(o.bits,i.bits,a,c,n)&&!t.lost}function Gl(){l.stripsOn=_e.env("INVAR_STRIPS")!=="0",l.fastRectOn=_e.env("INVAR_FAST_RECT")!=="0"}function Ar(){return _e.env("INVAR_STRIPS")==="pieces"?0:nn}function Ri(e,i,r,s){return e[i+11]===0&&e[i+6]>0?!0:e[i+11]>0&&e[i+6]<=0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&(e[i+36]!==0||e[i+37]!==0||e[i+38]!==0||e[i+39]!==0)&&e[i+2]>0&&e[i+3]>0?e[i+2]*e[i+3]*r*r>=(s>ya?s:ya):!1}function Fr(e,i,r,s,n,o,m,a){if(!l.stripsOn)return!1;const c=i*F;if((e[c+20]|0)!==0)return!1;const p=Math.round(e[c+5]);if(p!==2&&!(p===0&&Ri(e,c,s,m))||p===0&&e[c+11]>0&&e[c+6]<=0&&!a)return!1;if(l.f32===e)return lr(i,r,s,0,0,n,o,li,m)>=0;const u=l.f32;try{return l.f32=e,lr(i,r,s,0,0,n,o,li,m)>=0}finally{l.f32=u}}function Ol(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0)return!0;if(!(r>0&&no(e,i,r)))return!1;const s=Math.round(e[i+5]),n=(s===0||s===16?1:0)+1/r+.25,o=e[i],m=e[i+1],a=e[i+2],c=e[i+3];return o-n>=e[i+60]&&m-n>=e[i+61]&&o+a+n<=e[i+62]&&m+c+n<=e[i+63]}function pr(e,i,r){return l.fastRectOn?Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&Ol(e,i,r):!1}function dr(e,i,r){return Math.round(e[i+5])===1&&(e[i+20]|0)===0&&e[i+4]<=.5&&e[i+6]===0&&e[i+23]>=0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&Ol(e,i,r)}function Ui(e,i,r){return!ul.has(r)||e[i+23]<0||r===11&&e[i+23]!==0}function bi(e,i,r){return!(r!==0&&r!==1&&r!==3&&r!==11&&r!==16||e[i+23]<0||Ui(e,i,r))}function uo(e,i,r,s,n,o,m,a,c,p){const v=r*F;if(e[v+5]!==i[v+5])return!1;const u=Math.round(e[v+5]);if(e[v+20]!==i[v+20])return!1;const y=e[v+20]|0,_=e[v+23]<0,x=i[v+23]<0;return!(_!==x||x&&(u===7||u===2)&&e[v+6]!==0!=(i[v+6]!==0)||Ui(e,v,u)!==Ui(i,v,u)||bi(e,v,u)!==bi(i,v,u)||At(e,v,u,n)!==At(i,v,u,n)||u===0&&(a.fastRectReady&&pr(e,v,n)!==pr(i,v,n)||a.fastRectReady&&e[v+11]===0!=(i[v+11]===0))||y===0&&l.stripsOn&&(u===0||u===2)&&Fr(e,r,s,n,o,m,c,a.flatReady)!==Fr(i,r,s,n,o,m,c,p)||u===1&&a.fastGlyphReady&&dr(e,v,n)!==dr(i,v,n))}function El(e,i,r){let s=0;const n=r-3;for(;s<n&&e[s]===i[s]&&e[s+1]===i[s+1]&&e[s+2]===i[s+2]&&e[s+3]===i[s+3];)s+=4;for(;s<r&&e[s]===i[s];)s++;if(s>=r)return{first:r,last:-1};let o=r-1;for(;o>s+3&&e[o]===i[o]&&e[o-1]===i[o-1]&&e[o-2]===i[o-2]&&e[o-3]===i[o-3];)o-=4;for(;o>s&&e[o]===i[o];)o--;return{first:s,last:o}}function mr(e,i,r=null){if(!e||!e.wgpuView)return null;const s=e.wgpuTex;return s&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(s)&&!(r&&r.has(s))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(s))?(e.wgpuView0||(e.wgpuView0=s.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:i}}function Va(e,i=null){const r=e&&e.adTex?e.adTex[e.adCur].view:t.standView,s=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=i||t.standView;return so(n,r,s)}function Il(e,i,r,s,n,o,m,a,c){c===void 0&&(c=Ar());const p=i*F,v=e[p+20]|0,u=Math.round(e[p+5]),y=n?n[i]:0;if(v===0&&bi(e,p,u)){const N=!!(o&&u===0&&pr(e,p,s)),G=!!(m&&u===1&&dr(e,p,s));let U=!N&&!G&&At(e,p,u,s),k=u===0&&Ri(e,p,s,c)?1:0,b=i+1;for(;b<r&&(e[b*F+20]|0)===0;){const A=b*F,j=Math.round(e[A+5]);if(j!==u||n&&n[b]!==y||u===0&&o&&pr(e,A,s)!==N||u===1&&m&&dr(e,A,s)!==G||!bi(e,A,j))break;U&&!At(e,A,j,s)&&(U=!1),j===0&&Ri(e,A,s,c)&&k++,b++}const O=b<r&&(e[b*F+20]|0)===0&&(!n||n[b]===y)&&bi(e,b*F,Math.round(e[b*F+5]))&&!((N||G)&&b-i>=Sa);if(!O||!a)return{start:i,end:b,pipeKind:u,fastTag:N?"rect":G?"glyph":"",runCore:!1,multi:!1,wantMulti:O,allShort:U,bandableCount:k};(N||G)&&(U=!0);let S=b,B=-1,C=-1;for(;S<r&&(e[S*F+20]|0)===0;){const A=S*F,j=Math.round(e[A+5]);if(n&&n[S]!==y||!bi(e,A,j))break;const E=j===0&&o&&pr(e,A,s)?0:j===1&&m&&dr(e,A,s)?1:-1;if(E>=0){if(E!==B&&(B=E,C=S),S-C+1>=Sa){S=C;break}}else B=-1,C=-1;U&&!At(e,A,j,s)&&(U=!1),j===0&&Ri(e,A,s,c)&&k++,S++}return S===b?{start:i,end:b,pipeKind:u,fastTag:N?"rect":G?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:U,bandableCount:k}:{start:i,end:S,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:U,bandableCount:k}}const _=Ui(e,p,u);let x=u!==9&&At(e,p,u,s),H=v===0&&(u===2||u===0&&Ri(e,p,s,c))?1:0,M=i+1;for(;M<r&&(e[M*F+20]|0)===v;){const N=M*F,G=Math.round(e[N+5]);if(G===8||G===14||G===15||G!==u||Ui(e,N,G)!==_||n&&n[M]!==y)break;x&&!At(e,N,G,s)&&(x=!1),v===0&&(G===2||G===0&&Ri(e,N,s,c))&&H++,M++}return{start:i,end:M,pipeKind:u,fastTag:"",runCore:_,multi:!1,wantMulti:!1,allShort:x,bandableCount:H}}function Wl(e,i){de="failed",i&&_e.log(i),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(Ti(t),si(0,()=>Ht("wgpu-shader-compile-error",!0)))})}function Ka(){if(de==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!ye)try{ye=d.createShaderModule({label:"invar-core-full",code:yn})}catch(i){return Wl(e,"invar webgpu invar-core-full compile error: "+i),{mod:null,validPromise:Promise.resolve(null)}}if(!et){const i=ye;de="validating",et=(async()=>{try{if(i&&typeof i.getCompilationInfo=="function"){const r=await Promise.race([i.getCompilationInfo(),new Promise((s,n)=>{t.fullCoreCancel=()=>s({__cancelled:!0});const o=()=>{if(po()){t.fullCoreTimer=setTimeout(o,Er());return}t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))};t.fullCoreTimer=setTimeout(o,Er())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(r&&r.__cancelled)return de="failed",null;if(r&&Array.isArray(r.messages)&&r.messages.some(s=>s&&s.type==="error")){const s=r.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return Wl(e,"invar webgpu invar-core-full compile error: "+s),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(de="failed",null):(de="validated",i)}catch(r){return Wl(e,"invar webgpu invar-core-full compile error: "+r),null}})()}return{mod:ye,validPromise:et}}function fo(){return de==="validated"&&ye?Promise.resolve(ye):Ka().validPromise}function po(){if(t.fullCoreSync)return!1;let e=!1;for(const i of t.pipelineJobs.values())if(i.useCore){if(!i.late)return!1;e=!0}return e}function mo(){return t.fullCoreSync=!0,Ka().mod}function Nl(e,i){const r=e==="glyph"?It():zi();return{layout:yl,vertex:{module:r,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:r,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:i,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Gr(e,i,r,s,n=!1){const o=e===-1?31:e;if(o<0||o>31)return-1;const m=i===T?0:i==="rgba8unorm"?4:-1;return m<0?-1:(n?256:0)|o<<3|m|(r==="destout"?2:0)|(s?1:0)}function At(e,i,r,s=0){return!((qr&1<<r)===0||e[i+32]!==0||!Ol(e,i,s)||e[i+53]!==0||e[i+55]!==0||e[i+57]!==0||e[i+59]!==0||(r===0||r===5)&&(e[i+21]!==0||e[i+22]!==0||e[i+23]!==0))}function Or(e,i,r,s=!1,n=null){const o=n||Y;return{layout:yl,vertex:{module:o,entryPoint:"vs_main"},fragment:{module:o,entryPoint:"fs_main",constants:s?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:i,blend:r==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Er(){const e=Number(_e.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function Ir(e){if(e.timer||e.finished||t.lost||l.stopped)return;const i=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)){if(e.late){e.overdue=!0,e.inFlight&&(e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),_e.log("invar webgpu glass pipeline overdue ("+e.key+"): drawn without it"),Oi();return}if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const r=t.pipelineQueue.indexOf(e);r>=0&&t.pipelineQueue.splice(r,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(Ti(t),!t.lost&&!l.stopped&&t.gen===i&&l.deviceGen===i&&l.activeBackendKind==="webgpu"&&si(0,()=>Ht("wgpu-pipeline-timeout:"+e.key,!0))):Oi()}},Er())}function Oi(){if(t.lost||l.stopped||t.gen!==l.deviceGen){Ti(t);return}for(;t.pipelineInFlight<ka&&t.pipelineQueue.length>0;){const e=l.wgpuFramePipelinesPending>0?t.pipelineQueue.findIndex(n=>!n.late):0;if(e<0)break;const i=t.pipelineQueue.splice(e,1)[0];if(i.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){i.timer&&(clearTimeout(i.timer),i.timer=0),i.finished=!0,i.settle(null),Ti(t);return}i.inFlight=!0,t.pipelineInFlight++,i.late&&Ir(i);const r=t.gen;let s;try{if(i.fastTag){const n=Nl(i.fastTag,i.format);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(n):Promise.resolve(d.createRenderPipeline(n))}else if(i.useCore&&de!=="validated")s=fo().then(n=>{if(!n||i.finished||i.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const o=Or(i.kind,i.format,i.blendMode,i.shortClip,n);return typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(o):d.createRenderPipeline(o)});else{const n=i.useCore?ye:Y,o=Or(i.kind,i.format,i.blendMode,i.shortClip,n);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(o):Promise.resolve(d.createRenderPipeline(o))}}catch(n){s=Promise.reject(n)}s.then(n=>{if(i.finished||i.timedOut)return;i.finished=!0;const o=i.inFlight;if(i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),o&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){i.settle(null),Ti(t);return}if(!n){t.pipelinePromises.delete(i.key),i.settle(null),i.urgent?(Ti(t),si(0,()=>Ht("wgpu-pipeline-null:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Oi());return}i.fastTag?t.fastPipes.set(i.fastTag+":"+i.format,n):(t.pipelines.set(i.key,n),i.idx>=0&&(t.pipeArr[i.idx]=n)),t.pipelinePromises.delete(i.key),i.settle(n),Oi(),l.wgpuFramePipelinesPending===0&&_e.requestFrame()},n=>{if(i.finished||i.timedOut)return;i.finished=!0;const o=i.inFlight;i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),o&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.pipelinePromises.delete(i.key),_e.log("invar webgpu pipeline error ("+i.key+"): "+n),i.settle(null),i.urgent?(Ti(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&si(0,()=>Ht("wgpu-pipeline-error:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Oi())})}}function He(e,i,r,s=!1,n=!1,o=!1,m=!1){tr(e)||(o=!0);const a=Gr(e,i,r,n,o);if(a>=0){const y=t.pipeArr[a];if(y)return Promise.resolve(y)}const c=`${e}:${i}:${r}:${n?1:0}:${o?1:0}`,p=t.pipelines.get(c);if(p)return a>=0&&(t.pipeArr[a]=p),Promise.resolve(p);if(t.lost||l.stopped)return Promise.resolve(null);const v=t.pipelinePromises.get(c);if(v){if(s){const y=t.pipelineJobs.get(c);y&&!y.finished&&(y.urgent||(y.late=y.overdue=!1,y.urgent=!0,l.wgpuFramePipelinesPending++),Ir(y));const _=t.pipelineQueue.findIndex(x=>x.key===c);if(_>0){const[x]=t.pipelineQueue.splice(_,1);t.pipelineQueue.unshift(x)}}return v}l.wgpuPipelinesPending++,s&&l.wgpuFramePipelinesPending++;const u=new Promise(y=>{let _=!1;const x=M=>{_||(_=!0,t.pipelineWaiters.delete(x),y(M))};t.pipelineWaiters.add(x);const H={key:c,idx:a,kind:e,format:i,blendMode:r,shortClip:n,useCore:o,urgent:s,late:m,resolve:x,settle:x,timer:0,inFlight:!1,finished:!1,timedOut:!1,overdue:!1};t.pipelineJobs.set(c,H),m||Ir(H),s||m?t.pipelineQueue.unshift(H):t.pipelineQueue.push(H),Oi()});return t.pipelinePromises.set(c,u),u}function sc(e,i,r,s=!1,n=!1){tr(e)||(n=!0);const o=Gr(e,i,r,s,n);if(o>=0){const c=t.pipeArr[o];if(c)return c}const m=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(m);return a?(o>=0&&(t.pipeArr[o]=a),a):(He(e,i,r,!0,s,n),null)}function hi(e,i){const r=e+":"+i,s=t.fastPipes.get(r);if(s)return Promise.resolve(s);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+r,o=t.pipelinePromises.get(n);if(o)return o;l.wgpuPipelinesPending++;const m=new Promise(a=>{let c=!1;const p=u=>{c||(c=!0,t.pipelineWaiters.delete(p),a(u))};t.pipelineWaiters.add(p);const v={key:n,idx:-1,kind:-1,fastTag:e,format:i,blendMode:"premul",shortClip:!1,urgent:!1,resolve:p,settle:p,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),Ir(v),t.pipelineQueue.push(v),Oi()});return t.pipelinePromises.set(n,m),m}function yi(e,i,r=!1){const s=e+":"+i,n=t.fastPipes.get(s);if(n)return n;if(r)try{const o=d.createRenderPipeline(Nl(e,i));return t.fastPipes.set(s,o),o}catch{return null}return l.firstFrameSubmitted&&hi(e,i),null}function Ct(e,i,r,s=!1,n=!1){tr(e)||(n=!0);const o=Gr(e,i,r,s,n);if(o>=0&&t.pipeArr[o])return!0;const m=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(m);return a?(o>=0&&(t.pipeArr[o]=a),!0):!1}function Bl(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,i=[()=>hi("rect",T),()=>hi("flat",T),()=>hi("glyph",T),()=>He(-1,T,"premul",!1,!1,!1),()=>He(-1,T,"premul",!1,!0,!1)];for(const n of cl)i.push(()=>He(n,T,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])i.push(()=>He(n,T,"premul",!1,!0,!1));if(T!=="rgba8unorm"){i.push(()=>He(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of cl)i.push(()=>He(n,"rgba8unorm","premul",!1,!1,!1))}let r=0;const s=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;r<i.length&&n<2&&t.pipelineQueue.length<ka;)i[r++](),n++;r<i.length&&(t.prewarmTimer=setTimeout(s,32))};t.prewarmTimer=setTimeout(s,120)}async function vo({requireKind0:e=!1,minimal:i=!1}={}){const r=[];if(i&&!e){r.push(hi("rect",T)),r.push(hi("glyph",T));for(const o of fn)r.push(He(o,T,"premul",!1,!1,!1))}else{r.push(hi("rect",T)),r.push(hi("flat",T)),r.push(hi("glyph",T));const o=T==="rgba8unorm"?["rgba8unorm"]:[T,"rgba8unorm"];for(const m of o){r.push(He(-1,m,"premul",!1,!1,!1)),m===T&&r.push(He(-1,m,"premul",!1,!0,!1));for(const a of un){const c=e&&m===T&&a===0,p=!ul.has(a);r.push(He(a,m,a===9?"destout":"premul",c,!1,p)),!p&&(a===0||a===11)&&r.push(He(a,m,"premul",!1,!1,!0)),m===T&&(a===0||a===1||a===2||a===7||a===11||a===16)&&r.push(He(a,m,"premul",!1,!0,p))}}}const s=t.gen,n=d.lost&&typeof d.lost.then=="function"?d.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(r).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===s&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+T+":premul:0:0")||si(0,()=>Ht("wgpu-pipeline-error:0:"+T,!0)))}function _o(e,i,r,s){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(i>0&&r>0)||i>n||r>n)return!1;if(!e.cv||e.cv.w!==i||e.cv.h!==r){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const o=d.createTexture({size:[i,r,1],format:T,usage:St|vt});e.cv={tex:o,view:o.createView(),w:i,h:r},e.cvOk=!1}if(s&&(!e.cv2||e.cv2.w!==i||e.cv2.h!==r)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const o=d.createTexture({size:[i,r,1],format:T,usage:St|vt});e.cv2={tex:o,view:o.createView(),w:i,h:r}}return!0}function Wr(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let r=t.blitUboCap;for(;r<e;)r*=2;if(r*t.blitUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blitUboStride)),r<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=r,t.blitUboBuf=d.createBuffer({size:r*t.blitUboStride,usage:Et|st});const s=new Int32Array(r*t.blitUboFloats);return s.set(t.blitUboI32),t.blitUboI32=s,2}function Vl(e){let i=Ll.get(e);if(!i){const r=cr();i=_r("blit:"+e,{layout:Fa,vertex:{module:r,entryPoint:"vs_blit"},fragment:{module:r,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),Ll.set(e,i)}return i}function Kl(e){return fr(lo,[t.blitUboBuf,e],()=>d.createBindGroup({layout:Pl,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function Nr(e,i,r,s,n,o,m,a,c,p=null){const v=i.blitCursor++,u=Wr(i.blitCursor);if(u===0)return-1;u===2&&(i.grew=!0);const y=v*t.blitUboFloats;t.blitUboI32[y+0]=a|0,t.blitUboI32[y+1]=c|0,t.blitUboI32[y+2]=0,t.blitUboI32[y+3]=0;const _=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return _.setViewport(0,0,o,m,0,1),p?_.setScissorRect(p[0],p[1],p[2],p[3]):_.setScissorRect(0,0,o,m),_.setPipeline(Vl(n)),_.setBindGroup(0,Kl(r),[v*t.blitUboStride]),_.draw(3,1,0,0),_.end(),1}t.blitIntoView=(e,i,r,s,n,o,m,a)=>{t.blitUboI32[0]=m|0,t.blitUboI32[1]=a|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,ve.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const c=e.beginRenderPass({colorAttachments:[{view:r,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});c.setViewport(0,0,n,o,0,1),c.setScissorRect(0,0,n,o),c.setPipeline(Vl(s)),c.setBindGroup(0,Kl(i),[0]),c.draw(3,1,0,0),c.end()};function vr(e,i,r,s,n,o,m,a){let c=!0;for(;c&&s>i&&n>r;){c=!1;for(let p=0;p<a.length&&s>i&&n>r;p++){const v=a[p];v[0]<=i&&v[2]>=s&&(v[1]<=r&&v[3]>r&&(r=v[3],c=!0),v[3]>=n&&v[1]<n&&(n=v[1],c=!0)),n>r&&v[1]<=r&&v[3]>=n&&(v[0]<=i&&v[2]>i&&(i=v[2],c=!0),v[2]>=s&&v[0]<s&&(s=v[0],c=!0))}}s>i&&n>r&&e.push([i,r,s-i,n-r,o,m])}function xo(e,i,r,s,n,o,m,a){if(!(n>0&&o>0)||ba())return!1;const{bx0:c,bx1:p,dx:v}=a,u=o-a.by1Gl,y=o-a.by0Gl,_=-a.dy,x=p-c,H=y-u;if(x<=0||H<=0||Math.abs(v)>=x||Math.abs(_)>=H)return!1;const M=[];for(let B=0;B<m.length;B++){const C=m[B],A=Math.max(0,C[0]),j=Math.max(0,C[1]),E=Math.min(n,C[0]+C[2]),$=Math.min(o,C[1]+C[3]);E>A&&$>j&&M.push([A,j,E,$])}const N=[];u>0&&vr(N,0,0,n,u,0,0,M),y<o&&vr(N,0,y,n,o,0,0,M),c>0&&vr(N,0,u,c,y,0,0,M),p<n&&vr(N,p,u,n,y,0,0,M);const G=Math.max(c,c+v),U=Math.min(p,p+v),k=Math.max(u,u+_),b=Math.min(y,y+_);if(U>G&&b>k&&vr(N,G,k,U,b,-v,-_,M),N.length===0)return!0;const g=Wr(i.blitCursor+N.length);if(g===0)return!1;g===2&&(i.grew=!0);const O=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});O.setViewport(0,0,n,o,0,1),O.setPipeline(Vl(T));const S=Kl(r);for(let B=0;B<N.length;B++){const C=N[B],A=i.blitCursor++,j=A*t.blitUboFloats;t.blitUboI32[j+0]=C[4]|0,t.blitUboI32[j+1]=C[5]|0,t.blitUboI32[j+2]=0,t.blitUboI32[j+3]=0,O.setScissorRect(C[0],C[1],C[2],C[3]),O.setBindGroup(0,S,[A*t.blitUboStride]),O.draw(3,1,0,0)}return O.end(),!0}function Yl(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let r=t.postUboCap;for(;r<e;)r*=2;if(r*t.postUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.postUboStride)),r<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=r,t.postUboBuf=d.createBuffer({size:r*t.postUboStride,usage:Et|st});const s=new Float32Array(r*t.postUboFloats);return s.set(t.postUboCpu),t.postUboCpu=s,2}function Hl(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let r=Math.max(64,t.blurCsUboCap||64);for(;r<e;)r*=2;if(r*t.blurCsUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),r<e)return 0;const s=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=r,t.blurCsUboBuf=d.createBuffer({size:r*t.blurCsUboStride,usage:Et|st});const n=new Float32Array(r*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),s?2:1}function go(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:r,sampler:{type:"filtering"}},{binding:4,visibility:r,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=d.createShaderModule({label:"invar-blur-cs",code:mn})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,_e.log("invar webgpu blur compute setup failed (staying on render pass): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.blurCsFailed=!0,t.blurCsReady=!1,_e.log("invar webgpu blur compute setup scope error (staying on render pass): "+(s.message||s)))},()=>{}),!0}function bo(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!go())return;t.blurCsCompiling=!0;const e=t.gen,i=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(i.map(r=>d.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:r}}))).then(r=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:r[0],down4:r[1],blurHv:r[2],blurHvWide:r[3],blurHvDual:r[4]},t.blurCsReady=!0}},r=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,_e.log("invar webgpu blur compute compile failed (staying on render pass): "+r)})}function Ei(e){if(!(e>.3))return!0;const i=Math.ceil(e*3);return i+(i&1)<=Zs}function $l(e=!1){return _e.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||bo(),!1)}function ho(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:r,buffer:{type:"read-only-storage"}},{binding:2,visibility:r,buffer:{type:"storage"}},{binding:3,visibility:r,buffer:{type:"storage"}},{binding:4,visibility:r,buffer:{type:"storage"}},{binding:5,visibility:r,buffer:{type:"storage"}}]}),t.cullCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=d.createShaderModule({label:"invar-cull-cs",code:bn})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,_e.log("invar webgpu cull compute setup failed (staying on direct draw): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.cullCsFailed=!0,t.cullCsReady=!1,_e.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(s.message||s)))},()=>{}),!0}function yo(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!ho())return;t.cullCsCompiling=!0;const e=t.gen,i=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(i.map(async r=>d.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:r}}))).then(r=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.cullCsFailed=!0;return}t.cullCsPipes={count:r[0],scan:r[1],scatter:r[2]},t.cullCsReady=!0}},r=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,_e.log("invar webgpu cull compute compile failed (staying on direct draw): "+r)})}function wo(e=!1){return!Ji()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||yo(),!1)}function So(e,i){const r=`fast:${e}:${i}`,s=t.cullRenderPipes.get(r);if(s)return s;if(t.cullRenderFailed.has(r)||t.cullRenderPending.has(r)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(r),null;t.cullRenderPending.add(r);const n=t.gen;let o;try{const m=Nl(e,i);m.vertex={...m.vertex,constants:{USE_CULL_IDX:!0}},o=d.createRenderPipelineAsync(m)}catch(m){return t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),_e.log("invar webgpu cull fast pipeline error ("+r+"): "+m),null}return o.then(m=>{if(t.cullRenderPending.delete(r),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!m){t.cullRenderFailed.add(r);return}t.cullRenderPipes.set(r,m)}},m=>{t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),_e.log("invar webgpu cull fast pipeline compile failed ("+r+"): "+m)}),null}function ko(e,i,r,s){const n=`basic:${e}:${i}:${r}:${s?1:0}`,o=t.cullRenderPipes.get(n);if(o)return o;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const m=t.gen;let a;try{const c=Or(e,i,r,s,Y);c.vertex={...c.vertex,constants:{USE_CULL_IDX:!0}},a=d.createRenderPipelineAsync(c)}catch(c){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),_e.log("invar webgpu cull basic pipeline error ("+n+"): "+c),null}return a.then(c=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==m||l.deviceGen!==m||l.activeBackendKind!=="webgpu")){if(!c){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,c)}},c=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),_e.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+c)}),null}function jl(e,i,r){let s=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const c=!!t.cullIdxBuf;let p=Math.max(65536,t.cullIdxCap||65536);for(;p<e;)p*=2;if(p*4>t.maxStorageBytes&&(p=Math.floor(t.maxStorageBytes/4)),p<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=p,t.cullIdxBuf=d.createBuffer({size:p*4,usage:Gi|st}),t.frameBg=null,t.cullBg=null,c&&(s=!0)}if(Math.max(16,i*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||i>t.cullWgCap){const c=!!t.wgCountsBuf;let p=Math.max(512,t.cullWgCap||512);for(;p<i;)p*=2;if(p*4>t.maxStorageBytes&&(p=Math.floor(t.maxStorageBytes/4)),p<i)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=p,t.wgCountsBuf=d.createBuffer({size:p*4,usage:Gi|st}),t.wgOffsetsBuf=d.createBuffer({size:p*4,usage:Gi|st}),t.cullBg=null,c&&(s=!0)}if(Math.max(64,r*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||r>t.indirectCap){const c=!!t.indirectBuf;let p=Math.max(64,t.indirectCap||64);for(;p<r;)p*=2;if(p*16>t.maxStorageBytes&&(p=Math.floor(t.maxStorageBytes/16)),p<r)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=p,t.indirectBuf=d.createBuffer({size:p*16,usage:Gi|tn|st}),t.cullBg=null,c&&(s=!0)}if(Math.max(t.cullUboStride,r*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||r>t.cullUboCap){const c=!!t.cullUboBuf;let p=Math.max(64,t.cullUboCap||64);for(;p<r;)p*=2;if(p*t.cullUboStride>t.maxUboBufBytes&&(p=Math.floor(t.maxUboBufBytes/t.cullUboStride)),p<r)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=p,t.cullUboBuf=d.createBuffer({size:p*t.cullUboStride,usage:Et|st});const v=new Float32Array(p*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,er(t),c&&(s=!0)}return s?2:1}function Ya(){return t.cullBg||(t.cullBg=d.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function Qe(e,i,r,s,n,o,m,a,c,p,v,u,y,_=0,x=null,H=0,M=0,N=0,G=0,U=0,k=0,b=0,g=0,O=0){const S=i.blurCsCursor++,B=Hl(i.blurCsCursor);if(B===0)return-1;B===2&&(i.grew=!0);const C=S*t.blurCsUboFloats,A=t.blurCsUboCpu,j=t.blurCsUboU32;j[C+0]=c>>>0,j[C+1]=p>>>0,j[C+2]=u>>>0,j[C+3]=y>>>0,A[C+4]=m,A[C+5]=a,A[C+6]=1/n,A[C+7]=1/o,A[C+8]=_,A[C+9]=H,A[C+10]=M,A[C+11]=O,A[C+12]=N,A[C+13]=G,A[C+14]=U,A[C+15]=k,A[C+16]=b,A[C+17]=g,A[C+18]=0,A[C+19]=0;const E=x||t.standView,$=fr(ao,[t.blurCsUboBuf,s,E,v],()=>d.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:s},{binding:2,resource:E},{binding:3,resource:ui},{binding:4,resource:v}]}));e.setPipeline(r),e.setBindGroup(0,$,[S*t.blurCsUboStride]);const ae=r===t.blurCsPipes.blurHv||r===t.blurCsPipes.blurHvWide||r===t.blurCsPipes.blurHvDual,R=O?u+2:u,w=O?y+2:y,L=ae?R+3>>2:R+15>>4,D=ae?w+63>>6:w+15>>4;return e.dispatchWorkgroups(Math.max(1,L),Math.max(1,D),1),1}function Xl(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let r=t.adUboCap;for(;r<e;)r*=2;if(r*t.adUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.adUboStride)),r<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=r,t.adUboBuf=d.createBuffer({size:r*t.adUboStride,usage:Et|st});const s=new Float32Array(r*t.adUboFloats);return s.set(t.adUboCpu),t.adUboCpu=s,2}function Co(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let r=t.meshUboCap;for(;r<e;)r*=2;if(r*t.meshUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.meshUboStride)),r<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=r,t.meshUboBuf=d.createBuffer({size:r*t.meshUboStride,usage:Et|st});const s=new Float32Array(r*t.meshUboFloats);return s.set(t.meshUboCpu),t.meshUboCpu=s,!0}function Mt(e,i,r,s=!1,n=!1,o=!1){tr(e)||(o=!0);const m=Gr(e,i,r,n,o);if(m>=0){const p=t.pipeArr[m];if(p)return p}const a=`${e}:${i}:${r}:${n?1:0}:${o?1:0}`,c=t.pipelines.get(a);if(c)return m>=0&&(t.pipeArr[m]=c),c;if(s)try{const p=o?mo():Y;if(!p)return null;const v=d.createRenderPipeline(Or(e,i,r,n,p));return t.pipelines.set(a,v),m>=0&&(t.pipeArr[m]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&He(e,i,r,!1,!0,o),Mt(e,i,r,!1,!1,o)):(He(e,i,r,!0,!1,o),null)}function Jl(){return l.rendering||Sr>=0||l.refFrameName!==null}function Br(e,i,r,s,n="premul"){if(r||Jl())return Mt(e,i,n,r,s,!0);const o=m=>{t.glassFailed.has(`${e}:${i}:${n}:${m?1:0}:1`)||He(e,i,n,!1,m,!0,!0)};if(s){if(Ct(e,i,n,!0,!0))return Mt(e,i,n,!1,!0,!0);l.firstFrameSubmitted&&o(!0)}return Ct(e,i,n,!1,!0)?Mt(e,i,n,!1,!1,!0):(o(!1),null)}function Ql(e){if(e&&e.glassMissing){for(const i of e.glassMissing)if(t.pipelines.has(i))return!0}return!1}function Po(e){let i=null;if(e&&!e.destroyed&&e.glassMissing)for(const r of e.glassMissing){const s=t.pipelineJobs.get(r);s&&!s.finished&&!s.overdue&&(i||(i=[])).push(r)}return i}function Lo(){for(let e=0;e<na;e++){const i=$t[e];if(i&&(i.closed||i.closing))continue;const r=e===l.winActive?l.wgpuWin:i&&i.wgpuWin;if(r&&!r.destroyed&&(Ql(r)||Po(r)))return!0}return!1}function To(e,i){const r=i*F,s=Math.round(e[r+5]);let n=e[r+8],o=e[r+9],m=e[r+10],a=e[r+11];if(s===5){if(e[r+22]<-.5)return null}else{const p=Math.min(Math.max((a-.105)/.2,0),1),v=a<.46?0:(a-.404)/.596;if(Math.max(n,o,m)-Math.min(n,o,m)>.08)a=Math.max(a,.404);else if(.2126*n+.7152*o+.0722*m<.35){a=.41+.59*v;const u=v**1.5,y=34/255*(1-u);n=(y+n*u)/a,o=(y+o*u)/a,m=(y+m*u)/a}else{a=.525+.475*v**1.35;const u=253/255*(1-v);n=u+n*v,o=u+o*v,m=u+m*v}a*=p*p*(3-2*p)}if(a*=e[r+15],!(a>0))return null;const c=new Float32Array(e.subarray(r,r+F));return c[5]=0,c[6]=0,c[7]=0,c[8]=n,c[9]=o,c[10]=m,c[11]=Math.min(a,1),c[12]=c[13]=c[14]=c[15]=0,c[36]>0||c[37]>0||c[38]>0||c[39]>0||(c[36]=c[37]=c[38]=c[39]=c[4]),c[20]=0,(s!==5||c[23]<0)&&(c[21]=c[22]=c[23]=0),c}function _r(e,i){const r=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",s=t.gen;r&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));let n;try{n=d.createRenderPipeline(i)}catch(o){throw r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),o}return r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(o=>{if(l.stopped||t.lost||t.gen!==s||l.deviceGen!==s||l.activeBackendKind!=="webgpu")return;const m=o.find(Boolean);m&&(_e.log("invar webgpu sync pipeline scope error ("+e+"): "+(m.message||m)),si(0,()=>Ht("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function Ha(e="rgba8unorm"){let i=Cl.get(e);if(!i)try{const r=Tr();i=_r("mip:"+e,{layout:En,vertex:{module:r,entryPoint:"vs_mip"},fragment:{module:r,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),Cl.set(e,i)}catch{return e!=="rgba8unorm"?Ha("rgba8unorm"):null}return i}t.getMipPipeline=Ha;function zo(e,i){const r=`${e}:${i}`;let s=t.postPipes.get(r);if(!s){const n=zr();s=_r("post:"+r,{layout:Ua,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:i}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(r,s)}return s}function Zl(e){let i=t.adPipes.get(e);if(!i){const r=xi();i=_r("ad:"+e,{layout:Da,vertex:{module:r,entryPoint:"vs_ad_quad"},fragment:{module:r,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,i)}return i}function Mo(e){let i=t.meshPipes.get(e);if(!i){const r=gi();let s,n=15;e===0?s={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?s={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?s={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,s={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),i=_r("mesh:"+e,{layout:qa,vertex:{module:r,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:r,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:s,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,i)}return i}function nt(e,i,r,s){const n=d.createTexture({size:[e,i,1],format:r,usage:s});return{tex:n,view:n.createView(),w:e,h:i,fmt:r}}function ir(e,i){if(i)if(e&&e.deferDestroy)e.deferDestroy.push(i);else try{i.destroy()}catch{}}function wi(e,i){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const r=e.deferDestroy;if(e.deferDestroy=[],i&&typeof ve.onSubmittedWorkDone=="function")ve.onSubmittedWorkDone().then(()=>{for(const s of r)try{s.destroy()}catch{}},()=>{});else for(const s of r)try{s.destroy()}catch{}}function Ro(e,i,r,s,n,o=null){e.lvSets||(e.lvSets=new Map);const m=s+":"+n;let a=e.lvSets.get(m);if(!a||a.w<i||a.h<r){const c=Math.max(a?a.w:0,i),p=Math.max(a?a.h:0,r);if(a){if(a.lv)for(const U of a.lv)U&&U.tex&&ir(o,U.tex);if(a.lvTmp)for(const U of a.lvTmp)U&&U.tex&&ir(o,U.tex)}const v=U=>St|vt|(U==="rgba8unorm"?Pr:0)|Dt|zt,u=v(s),y=v(n),_=c+1>>1,x=p+1>>1,H=_+1>>1,M=x+1>>1,N=H+1>>1,G=M+1>>1;a={lv:[nt(c,p,s,u),nt(_,x,n,y),nt(H,M,n,y),nt(N,G,n,y),nt(c,p,n,y)],lvTmp:[null,nt(_,x,n,y),nt(H,M,n,y),nt(N,G,n,y)],w:c,h:p},e.lvSets.set(m,a)}e.lv=a.lv,e.lvTmp=a.lvTmp,e.lvW=a.w,e.lvH=a.h}function $a(e,i,r,s=null){if(e.lensLv&&e.lensW>=i&&e.lensH>=r)return;const n=Math.max(e.lensW||0,i),o=Math.max(e.lensH||0,r);if(e.lensLv)for(const u of e.lensLv)u&&u.tex&&ir(s,u.tex);const m=St|vt|Pr|Dt,a=n+1>>1,c=o+1>>1,p=a+1>>1,v=c+1>>1;e.lensLv=[nt(n,o,"rgba8unorm",m),nt(a,c,"rgba8unorm",m),nt(p,v,"rgba8unorm",m),nt(n,o,"rgba8unorm",m)],e.lensW=n,e.lensH=o}function Uo(e,i,r,s,n=null){e.blTex||(e.blTex=[null,null,null,null]);const o=e.blTex[i];if(o&&o.w===r&&o.h===s)return o;o&&o.tex&&ir(n,o.tex);const m=St|vt|Dt|zt;return e.blTex[i]=nt(r,s,"rgba8unorm",m),e.blTex[i]}function ja(e,i,r,s=null){if(e.blPy&&e.blPyW>=i&&e.blPyH>=r)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,i),o=Math.max(e.blPyH||0,r);if(e.blPy)for(const _ of e.blPy)_&&_.tex&&ir(s,_.tex);const m=St|vt|Pr|Dt|zt,a=n+1>>1,c=o+1>>1,p=a+1>>1,v=c+1>>1,u=p+1>>1,y=v+1>>1;e.blPy=[nt(n,o,"rgba8unorm",m),nt(a,c,"rgba8unorm",m),nt(p,v,"rgba8unorm",m),nt(u,y,"rgba8unorm",m),nt(n,o,"rgba8unorm",m)],e.blPyW=n,e.blPyH=o}function Xa(e){return e.glassSlots||(e.glassSlots=Array.from({length:hr},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,gamutP3:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Ja(e){if(!e.adTex){const i=St|vt|Dt|zt;e.adTex=[nt(Yt,1,"rgba8unorm",i),nt(Yt,1,"rgba8unorm",i)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=nt(Jr,Yt,"rgba8unorm",St|vt)),!e.veilTex){const i=St|vt|Dt|zt;e.veilTex=[nt(Pi,1,"rgba8unorm",i),nt(Pi,1,"rgba8unorm",i)],e.veilCur=0}}function Qa(e,i){const r=i.k>0?.55:.3;return i.dualScale&&i.sg<=r?i.k>0?e.lvTmp[i.k]:e.lv[4]:i.progressive||i.contained&&i.k===0?e.lv[4]:e.lv[i.k]}function Do(e,i,r,s){const[n,o]=ma(e),m=e.progressive?0:e.k,a=1<<m,c=Fi(),p=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)ai[v]=e.gb[v];if(_a.set(e.shape),va.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,Je[0]=c/a/r,Je[1]=c/a/s,Je[2]=-e.px0/a/r,Je[3]=-p/a/s,e.progressive){const v=e.h-(e.visY+e.visH);Be[0]=(e.visX+.5)/r,Be[1]=(v+.5)/s,Be[2]=(e.visX+e.visW-.5)/r,Be[3]=(v+e.visH-.5)/s}else Be[0]=.5/r,Be[1]=.5/s,Be[2]=(n[m]-.5)/r,Be[3]=(o[m]-.5)/s;return i}function Za(e,i,r,s){const n=Xa(e),o=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;for(let m=0;m<hr;m++){const a=n[m];if(!a.valid||!a.tex||a.gamutP3!==o||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let c=!0;for(let p=0;p<r.length;p++)if(a.key[p]!==r[p]){c=!1;break}if(!(!c||!Ms(a.grab,i))&&Vs(a.under,a.refs,s))return a}for(let m=0;m<hr;m++){const a=n[m];if(!a.valid||!a.tex||a.gamutP3!==o||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let c=!0;for(let v=0;v<r.length;v++)if(a.key[v]!==r[v]){c=!1;break}if(!c)continue;const p=Ds(a,i,s,r[2]);if(p&&Ks(a.under,a.refs,s,p[0],p[1],i,a.grab,r[2],r[0],r[1]))return a}return null}function qo(e,i,r,s,n,o=null){const m=Xa(i),a=Qa(i,r);let c=-1,p=1/0,v=-1,u=1/0;for(let G=0;G<hr;G++){if(n&&n.has(G)||ji.has(m[G]))continue;const U=m[G];if(!U.valid){c=G;break}U.lastFrame<p&&(p=U.lastFrame,c=G),U.tex&&U.bw===a.w&&U.bh===a.h&&U.fmt===a.fmt&&U.lastFrame<u&&(u=U.lastFrame,v=G)}c>=0&&m[c].valid&&v>=0&&(u===p||u<s-1)&&(c=v),c<0&&(c=0);const y=m[c],_=y.tex,x=y.view,H=y.bw,M=y.bh,N=y.fmt;if(y.tex=a.tex,y.view=a.view,y.bw=a.w,y.bh=a.h,y.fmt=a.fmt,y.valid=!1,y.refs=null,y.lastFrame=s,_&&H===a.w&&M===a.h&&N===a.fmt)a.tex=_,a.view=x;else{_&&ir(o,_);const G=St|vt|(a.fmt==="rgba8unorm"?Pr:0)|Dt|zt,U=d.createTexture({size:[a.w,a.h,1],format:a.fmt,usage:G});a.tex=U,a.view=U.createView()}return{slot:y,idx:c}}function Ao(e,i,r,s){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,F*64))&&(e.under=new Float32Array(Math.max(l.underNowN,F)));const n=e.under;let o=null,m=0;for(let c=0;c<l.underPicked;c++){const p=l.underIdx[c]*F,v=l.f32[p+20];if(v<0){const u=ua.get(v);if(!u||v===l.f32[s*F+20])return;(o??=[])[c]=u}for(let u=0;u<F;u++)n[m+u]=l.f32[p+u];m+=F}for(let c=0;c<l.underRowsN;c+=2){const p=l.underRows[c]*F,v=l.underRows[c+1]*F;n.set(l.f32.subarray(p,v),m),m+=v-p}e.underN=l.underNowN,e.picked=l.underPicked,e.key=r.slice(),e.grab={...i,shape:i.shape.slice(0,i.n*4),rad:i.rad.slice(0,i.n*4),edge:i.edge?i.edge.slice():null};const a=s*F;e.gx=l.f32[a],e.gy=l.f32[a+1],e.gw=l.f32[a+2],e.gh=l.f32[a+3],e.gkind=l.f32[a+5],e.refs=o,e.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,e.valid=!0}function Ue(e,i,r,s,n,o,m,a,c,p,v,u,y=!1,_=null,x=null,H=null,M=null,N=null){const G=i.postCursor++,U=Yl(i.postCursor);if(U===0)return-1;U===2&&(i.grew=!0);const k=G*t.postUboFloats,b=t.postUboCpu;if(b[k+0]=1/r.w,b[k+1]=1/r.h,b[k+2]=c,b[k+3]=p,b[k+4]=(s-.5)/r.w,b[k+5]=(n-.5)/r.h,b[k+6]=v,b[k+7]=u,_){const A=Math.min(36,_.length);for(let j=0;j<A;j++)b[k+8+j]=_[j];for(let j=A;j<36;j++)b[k+8+j]=0}else b.fill(0,k+8,k+44);const g=x?x.view:t.standView,O=H?H.view:t.standView,S=M?M.view:t.standView,B=fr(io,[t.postUboBuf,r.view,g,O,S],()=>d.createBindGroup({layout:wl,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:r.view},{binding:2,resource:g},{binding:3,resource:O},{binding:4,resource:S},{binding:5,resource:ui}]})),C=e.beginRenderPass({colorAttachments:[{view:o.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return C.setViewport(0,0,m,a,0,1),N?C.setScissorRect(N[0],N[1],N[2],N[3]):C.setScissorRect(0,0,m,a),C.setPipeline(zo(c,o.fmt)),C.setBindGroup(0,B,[G*t.postUboStride]),C.draw(3,1,0,0),C.end(),1}function Fo(e,i,r,s,n,o,m,a,c=!1){const p=a.w,v=a.h,u=a.k,y=a.contained,_=a.top-(a.pb0+v),x=_e.env("INVAR_WEB_BLUR_FUSED")!=="0"&&_e.env("INVAR_BLUR_FUSED")!=="0",H=!a.through&&$l(c),M=H?t.blurCsPipes:null,N=H&&!y&&!a.progressive&&(u>=1||(a.dualScale||a.sg>.3)&&Ei(a.sg)),G=a.through?n:"rgba8unorm",U=a.through?"rgb10a2unorm":"rgba8unorm";if(Ro(r,p,v,G,U,i),!N&&Nr(e,i,s,r.lv[0].view,r.lv[0].fmt,p,v,a.px0,_)<0)return-1;const[k,b]=ma(a),g=r.lv,O=r.lvTmp;let S=null;const B=()=>(S||(S=e.beginComputePass()),S),C=()=>{S&&(S.end(),S=null)};if(a.dualScale){const $=(a.dualWsp>0?a.dualWsp:14)*Fi()/8,ae=.75*(1-1/64)/3+1/6,R=Math.sqrt(Math.max($*$-ae,0)),w=H&&Ei(R);if(H){const P=B();if(N){if(Qe(P,i,M.down2,s,o,m,a.px0,_,p,v,g[1].view,k[1],b[1])<0)return C(),-1}else if(Qe(P,i,M.down2,g[0].view,g[0].w,g[0].h,0,0,k[0],b[0],g[1].view,k[1],b[1])<0)return C(),-1;const q=R>.3&&w?O[3]:g[3];if(u===1&&R>=yr&&x){if(Qe(P,i,M.down4,g[1].view,g[1].w,g[1].h,0,0,k[1],b[1],q.view,k[3],b[3])<0)return C(),-1}else if(Qe(P,i,M.down2,g[1].view,g[1].w,g[1].h,0,0,k[1],b[1],g[2].view,k[2],b[2])<0||Qe(P,i,M.down2,g[2].view,g[2].w,g[2].h,0,0,k[2],b[2],q.view,k[3],b[3])<0)return C(),-1;if(R>.3){if(w){if(Qe(P,i,M.blurHvWide,O[3].view,O[3].w,O[3].h,0,0,k[3],b[3],g[3].view,k[3],b[3],R)<0)return C(),-1}else if(C(),Ue(e,i,g[3],k[3],b[3],O[3],k[3],b[3],6,R,1,0)<0||Ue(e,i,O[3],k[3],b[3],g[3],k[3],b[3],6,R,0,1)<0)return-1}}else{if(Ue(e,i,g[0],k[0],b[0],g[1],k[1],b[1],1,0,0,0)<0)return-1;if(u===1&&R>=yr&&x){if(Ue(e,i,g[1],k[1],b[1],g[3],k[3],b[3],8,0,0,0)<0)return-1}else for(let P=2;P<=3;P++)if(Ue(e,i,g[P-1],k[P-1],b[P-1],g[P],k[P],b[P],1,0,0,0)<0)return-1;if(R>.3&&(Ue(e,i,g[3],k[3],b[3],O[3],k[3],b[3],6,R,1,0)<0||Ue(e,i,O[3],k[3],b[3],g[3],k[3],b[3],6,R,0,1)<0))return-1}const L=1<<3-u,D=g[3].w,X=g[3].h,ee=(k[3]-.5)/D,oe=(b[3]-.5)/X,ge=1-a.dualW,ce=u>0?.277:0,Z=1/(L*D),ie=1/(L*X),Ee=1/D,le=1/X,ue=u>0?.55:.3,V=u>0?O[u]:g[4];if(a.sg>ue)if(H&&Ei(a.sg)){const P=B();if(N&&u===0){if(Qe(P,i,M.blurHvDual,s,o,m,a.px0,_,p,v,g[0].view,k[0],b[0],a.sg,g[3].view,ge,ce,Z,ie,Ee,le,ee,oe)<0)return C(),-1}else{if(Qe(P,i,M.blurHvDual,g[u].view,g[u].w,g[u].h,0,0,k[u],b[u],V.view,k[u],b[u],a.sg,g[3].view,ge,ce,Z,ie,Ee,le,ee,oe)<0)return C(),-1;if(u>0){const q=g[u];g[u]=O[u],O[u]=q}else{const q=g[0];g[0]=g[4],g[4]=q}}C()}else{C();const P=Di;if(P.fill(0),P[16]=ee,P[17]=oe,P[18]=ge,P[19]=ce,P[20]=Z,P[21]=ie,P[22]=Ee,P[23]=le,Ue(e,i,g[u],k[u],b[u],V,k[u],b[u],2,a.sg,1,0)<0||Ue(e,i,V,k[u],b[u],g[u],k[u],b[u],5,a.sg,0,1,!1,P,null,null,g[3])<0)return-1}else if(H){const P=B(),q=N&&u===0?s:g[u].view,se=N&&u===0?o:g[u].w,$e=N&&u===0?m:g[u].h,je=N&&u===0?a.px0:0,tt=N&&u===0?_:0;if(Qe(P,i,M.blurHvDual,q,se,$e,je,tt,k[u],b[u],V.view,k[u],b[u],0,g[3].view,ge,ce,Z,ie,Ee,le,ee,oe)<0)return C(),-1;C()}else{C();const P=Di;if(P.fill(0),P[16]=ee,P[17]=oe,P[18]=ge,P[19]=ce,P[20]=Z,P[21]=ie,P[22]=Ee,P[23]=le,Ue(e,i,g[u],k[u],b[u],V,k[u],b[u],5,0,0,0,!1,P,null,null,g[3])<0)return-1}return 1}if(a.progressive){if(y){const w=Fi(),L=Di;if(L.set(a.edge),L[0]=a.px0/w,L[1]=_/w,L[2]=1/w,L[3]=1/w,Ue(e,i,g[0],p,v,g[4],p,v,3,0,0,0,!1,L)<0||Nr(e,i,g[4].view,g[0].view,g[0].fmt,p,v,0,0)<0)return-1}let E=0;for(let w=1;w<=u;w++){const L=Os(a.sp,w,u),D=E+.75*(1<<2*w-2),X=Math.max(L*L-D,0),ee=Math.sqrt(X)/(1<<w),oe=O[w];if(H&&(ee<=.3||Ei(ee))){const ge=B();if(ee>.3){if(Qe(ge,i,M.down2,g[w-1].view,g[w-1].w,g[w-1].h,0,0,k[w-1],b[w-1],oe.view,k[w],b[w])<0||Qe(ge,i,M.blurHv,oe.view,oe.w,oe.h,0,0,k[w],b[w],g[w].view,k[w],b[w],ee)<0)return C(),-1}else if(Qe(ge,i,M.down2,g[w-1].view,g[w-1].w,g[w-1].h,0,0,k[w-1],b[w-1],g[w].view,k[w],b[w])<0)return C(),-1}else{C();const ge=k[w]*b[w]<=vs;if(x&&ee>.3&&(ge?ee<=_s:ee<=xs)){if(Ue(e,i,g[w-1],k[w-1],b[w-1],oe,k[w],b[w],1,0,0,0)<0||(Ss(ee,!ge,Di),Ue(e,i,oe,k[w],b[w],g[w],k[w],b[w],7,ee,0,0,!1,Di)<0))return-1}else if(Ue(e,i,g[w-1],k[w-1],b[w-1],g[w],k[w],b[w],1,0,0,0)<0||ee>.3&&(Ue(e,i,g[w],k[w],b[w],oe,k[w],b[w],2,ee,1,0)<0||Ue(e,i,oe,k[w],b[w],g[w],k[w],b[w],2,ee,0,1)<0))return-1}E=Math.max(D,L*L)}C();const $=Fi(),ae=Di;ae.fill(0),ae[0]=a.px0/$,ae[1]=_/$,ae[2]=1/$,ae[3]=1/$;for(let w=0;w<4;w++)ae[4+w]=a.fade[w],ae[8+w]=a.fadex[w];ae[12]=a.sp,ae[13]=u;for(let w=0;w<4;w++){const L=1<<w,D=g[w].w,X=g[w].h;ae[16+w*4+0]=1/(L*D),ae[16+w*4+1]=1/(L*X),ae[16+w*4+2]=(k[w]-.5)/D,ae[16+w*4+3]=(b[w]-.5)/X}const R=a.h-(a.visY+a.visH);return Ue(e,i,g[0],p,v,g[4],p,v,4,0,0,0,!1,ae,g[1],g[2],g[3],[a.visX,R,a.visW,a.visH])<0?-1:1}if(y){const E=Fi(),$=Di;if($.set(a.edge),$[0]=a.px0/E,$[1]=_/E,$[2]=1/E,$[3]=1/E,Ue(e,i,g[0],p,v,g[4],p,v,3,0,0,0,!1,$)<0)return-1}const A=a.sg>.3,j=A&&H&&Ei(a.sg);if(H&&(u>=1||j)){const E=B();if(u>=2&&!y&&A&&(u>=3||a.sg>=yr)&&x){const $=u===2&&j?O[2]:g[2];if(N){if(Qe(E,i,M.down4,s,o,m,a.px0,_,p,v,$.view,k[2],b[2])<0)return C(),-1}else if(Qe(E,i,M.down4,g[0].view,g[0].w,g[0].h,0,0,k[0],b[0],$.view,k[2],b[2])<0)return C(),-1;for(let ae=3;ae<=u;ae++){const R=ae===u&&j?O[ae]:g[ae];if(Qe(E,i,M.down2,g[ae-1].view,g[ae-1].w,g[ae-1].h,0,0,k[ae-1],b[ae-1],R.view,k[ae],b[ae])<0)return C(),-1}}else for(let $=1;$<=u;$++){const ae=$===u&&j?O[$]:g[$];if($===1&&N){if(Qe(E,i,M.down2,s,o,m,a.px0,_,p,v,ae.view,k[1],b[1])<0)return C(),-1}else{const R=$===1&&y?g[4]:g[$-1];if(Qe(E,i,M.down2,R.view,R.w,R.h,0,0,k[$-1],b[$-1],ae.view,k[$],b[$])<0)return C(),-1}}if(j){if(u===0)if(N){if(Qe(E,i,M.blurHv,s,o,m,a.px0,_,p,v,g[0].view,k[0],b[0],a.sg)<0)return C(),-1}else{if(Qe(E,i,M.blurHv,g[4].view,g[4].w,g[4].h,0,0,k[0],b[0],g[0].view,k[0],b[0],a.sg)<0)return C(),-1;const $=g[4];g[4]=g[0],g[0]=$}else if(Qe(E,i,M.blurHv,O[u].view,O[u].w,O[u].h,0,0,k[u],b[u],g[u].view,k[u],b[u],a.sg)<0)return C(),-1;return C(),1}C()}else if(u>=2&&!y&&A&&(u>=3||a.sg>=yr)&&x){if(Ue(e,i,g[0],k[0],b[0],g[2],k[2],b[2],8,0,0,0)<0)return-1;for(let E=3;E<=u;E++)if(Ue(e,i,g[E-1],k[E-1],b[E-1],g[E],k[E],b[E],1,0,0,0)<0)return-1}else for(let E=1;E<=u;E++)if(Ue(e,i,E===1&&y?g[4]:g[E-1],k[E-1],b[E-1],g[E],k[E],b[E],1,0,0,0)<0)return-1;if(A){const E=Qa(r,a),$=y&&u===0?g[0]:u>0?O[u]:g[4];if(Ue(e,i,E,k[u],b[u],$,k[u],b[u],2,a.sg,1,0)<0||Ue(e,i,$,k[u],b[u],E,k[u],b[u],2,a.sg,0,1)<0)return-1}return 1}function ea(e,i,r,s,n,o,m,a,c,p){const v=i.adCursor++,u=Xl(i.adCursor);if(u===0)return-1;u===2&&(i.grew=!0);const y=v*t.adUboFloats,_=t.adUboCpu;_[y+0]=Je[0],_[y+1]=Je[1],_[y+2]=Je[2],_[y+3]=Je[3],_[y+4]=Be[0],_[y+5]=Be[1],_[y+6]=Be[2],_[y+7]=Be[3],_[y+8]=a[0],_[y+9]=a[1],_[y+10]=a[2],_[y+11]=a[3],_[y+12]=c[0],_[y+13]=c[1],_[y+14]=c[2],_[y+15]=c[3],_[y+16]=p[0],_[y+17]=p[1],_[y+18]=p[2],_[y+19]=p[3];const x=n||t.standView,H=o||t.standView,M=m||t.standView,N=fr(ro,[t.adUboBuf,x,H,M],()=>d.createBindGroup({layout:Sl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:x},{binding:2,resource:H},{binding:3,resource:M},{binding:4,resource:ui}]}));return e.setScissorRect(s[0],s[1],s[2],s[3]),e.setBindGroup(0,N,[v*t.adUboStride]),e.draw(3,1,0,0),1}function Go(e,i,r,s,n,o){if(!n.length||!s)return 1;Ja(r);const m=r.adCur,a=1-m,c=n.some(v=>v.isDark>0);if(c){const v=e.beginRenderPass({colorAttachments:[{view:r.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,Jr,Yt,0,1),v.setPipeline(Zl("fs_ad_peak"));for(const u of n)if(!(u.isDark<=0)&&ea(v,i,"fs_ad_peak",[0,u.sid,Jr,1],s,null,null,[u.cx,u.cy,u.hx,u.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:r.adTex[m].tex},{texture:r.adTex[a].tex},[Yt,1,1]);const p=e.beginRenderPass({colorAttachments:[{view:r.adTex[a].view,loadOp:"load",storeOp:"store"}]});p.setViewport(0,0,Yt,1,0,1),p.setPipeline(Zl("fs_ad"));for(const v of n)if(ea(p,i,"fs_ad",[v.sid,0,1,1],s,r.adTex[m].view,c?r.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),o,v.sid],[0,0,0,0])<0)return p.end(),-1;return p.end(),r.adCur=a,1}function Oo(e,i,r,s,n,o,m,a,c,p,v=null,u=null){if(l.adMode<=0||!s)return 1;const y=l.f32[n*F+20];let _=null,x=0,H=0,M=!1;for(let N=o;N<m;N++){const G=N*F,U=Math.round(l.f32[G+5]);if((U===5||U===6)&&l.f32[G+20]<0&&l.f32[G+20]!==y){if(!v)break;M=!0;continue}if(U!==7||l.f32[G+23]>=0||l.f32[G+6]>=0)continue;const k=v?v[N]:0;if(M?k!==(y|0):k<0)continue;const b=Math.round(-l.f32[G+6])-1;if(b<0||b>=Pi)continue;const g=l.veil.slots[b];if(g.updated===p)continue;_||(u&&u(),Ja(r),x=r.veilCur,H=1-x,e.copyTextureToTexture({texture:r.veilTex[x].tex},{texture:r.veilTex[H].tex},[Pi,1,1]),_=e.beginRenderPass({colorAttachments:[{view:r.veilTex[H].view,loadOp:"load",storeOp:"store"}]}),_.setViewport(0,0,Pi,1,0,1),_.setPipeline(Zl("fs_veil")));const[O,S,B,C]=ws(l.f32,G);if(ea(_,i,"fs_veil",[b,0,1,1],s,r.veilTex[x].view,null,[O,S,B,C],[g.isNew?1:0,c,b,bs],[l.f32[G+8],l.f32[G+9],l.f32[G+10],1])<0)return _.end(),-1;g.isNew?g.settleLeft=0:a?g.settleLeft=gs:g.settleLeft=Math.max(g.settleLeft-c,0),g.isNew=!1,g.updated=p,g.cx=O,g.cy=S,g.hx=B,g.hy=C}return _&&(_.end(),r.veilCur=H),1}function es(e,i,r,s,n,o,m,a,c,p,v,u,y,_,x,H=1,M=!1,N=!0,G=null,U=!1,k=!1,b=!1,g=!1,O=null,S=null,B=!0,C=!1){const A=(l.fastRectOn?yi("rect",o,M):null)||Mt(0,o,"premul",M);if(!A)return 0;const j=Ar(),E=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,$=(Q,pe)=>{let re=E;if(Q>0&&pe){let Xe;if(Q<=wt)Xe=pe.gamutP3?1:0;else if(pe.gamutP3!==void 0)Xe=pe.gamutP3?1:0;else return re;Xe&&!E?re|=2:!Xe&&E&&(re|=4)}return re},ae=(Q,pe,re,Xe,it,ut,Ye=0,mt=E)=>{const xt=i.uboCursor++,Me=t.uboBuf;if(!Al(i.uboCursor))return-1;t.uboBuf!==Me&&(i.grew=!0);const fe=xt*t.uboFloats,ne=t.uboCpu,Se=t.uboI32;if(ne[fe+0]=Q,ne[fe+1]=pe,ne[fe+2]=re,Se[fe+3]=Xe|0,ne[fe+4]=it,ne[fe+5]=ut,ne[fe+6]=Math.cos(l.glassLightAngle),ne[fe+7]=Math.sin(l.glassLightAngle),ne[fe+8]=ai[0],ne[fe+9]=ai[1],ne[fe+10]=ai[2],ne[fe+11]=ai[3],ne[fe+12]=Je[0],ne[fe+13]=Je[1],ne[fe+14]=Je[2],ne[fe+15]=Je[3],ne[fe+16]=Be[0],ne[fe+17]=Be[1],ne[fe+18]=Be[2],ne[fe+19]=Be[3],ne[fe+20]=l.gthrough,ne[fe+21]=L!==n?1:0,ne[fe+22]=mt,ne[fe+23]=0,Se[fe+24]=l.gn|0,Se[fe+25]=l.gadN|0,Se[fe+26]=l.adCurMask|0,Se[fe+27]=Ye|0,l.gn>0){const W=Math.min(l.gn,8)*4;for(let ft=0;ft<W;ft++)ne[fe+28+ft]=_a[ft],ne[fe+60+ft]=va[ft]}if(l.gadN>0){const W=Math.min(l.gadN,16)*4;for(let ft=0;ft<W;ft++)ne[fe+92+ft]=Ls[ft]}return xt};let R=null,w=s,L=n,D=o,X=[0,0,m,a],ee=null,oe=null,ge=null,ce=null,Z=null,ie=null,Ee=-1,le=-1,ue=-1,V=-1,P=!0;const q=()=>{oe&&(oe.end(),oe=null,ge=null,ce=null,Z=null,ie=null,Ee=-1,le=-1,ue=-1,V=-1,P=!0)},se=(Q,pe=null)=>{q();const re={view:L,loadOp:Q,storeOp:"store"};Q==="clear"&&(re.clearValue=pe||{r:0,g:0,b:0,a:0}),oe=e.beginRenderPass({colorAttachments:[re]}),oe.setViewport(0,0,m,a,0,1),oe.setScissorRect(X[0],X[1],X[2],X[3]),ie=Dr()},$e=()=>{oe||se("load")},je=()=>Va(r,ee),tt=(Q,pe,re,Xe=null,it=0,ut=E)=>{$e();let Ye=Ee,mt=!1;if(P||Ye<0||re!==le||it!==ue||ut!==V){if(Ye=ae(m/c,a/c,c,re,0,0,it,ut),Ye<0)return-1;Ee=Ye,le=re,ue=it,V=ut,P=!1,mt=!0}const xt=Dr();xt!==ie&&(i.grew=!0,ie=xt,mt=!0),Q!==ge&&(oe.setPipeline(Q),ge=Q),mt&&oe.setBindGroup(0,ie,[Ye*t.uboStride]);const Me=pe||t.standView;Me!==ce&&(oe.setBindGroup(1,ql(Me)),ce=Me);const fe=Xe||je();return fe!==Z&&(oe.setBindGroup(2,fe),Z=fe),1},Ae=(Q,pe,re,Xe,it,ut=null,Ye=E)=>tt(Q,pe,re,ut,0,Ye)<0?-1:(oe.draw(6,it,0,Xe),1),Ie=(Q,pe,re,Xe,it,ut=!1)=>{const Ye=pn.has(Q),mt=Ye?Br(Q,D,M,pe,"premul"):Mt(Q,D,"premul",M,pe,!0),xt=ut?Ye?Br(Q,D,M,pe,"destout"):Mt(Q,D,"destout",M,pe,!0):null;if(mt&&(!ut||xt)){if(!ut)return Ae(mt,t.standView,1,re,Xe);const Se=l.gthrough;try{for(let W=re;W<re+Xe;W++)if(l.gthrough=2,P=!0,Ae(xt,t.standView,1,W,1)<0||(l.gthrough=Se,P=!0,Ae(mt,t.standView,1,W,1)<0))return-1}finally{l.gthrough!==Se&&(l.gthrough=Se,P=!0)}return 1}if(!Ye||M||Jl())return 0;i.glassMissing||(i.glassMissing=new Set),mt||(i.glassMissing.add(`${Q}:${D}:premul:0:1`),pe&&i.glassMissing.add(`${Q}:${D}:premul:1:1`)),ut&&!xt&&(i.glassMissing.add(`${Q}:${D}:destout:0:1`),pe&&i.glassMissing.add(`${Q}:${D}:destout:1:1`));const Me=v+1+i.compInsts.length;for(let Se=re;Se<it;Se++){const W=To(p,Se);W&&i.compInsts.push(W)}const fe=v+1+i.compInsts.length-Me;if(fe===0)return 1;const ne=Mt(0,D,"premul");return ne?Ae(ne,t.standView,1,Me,fe):0},dt=(Q,pe,re,Xe,it)=>{const ut=X[0],Ye=X[1],mt=X[0]+X[2],xt=X[1]+X[3];let Me=null,fe=!1,ne=Xe;for(let Se=Xe;Se<it;Se++){const W=Se*F,ft=Math.round(p[W+5]);if(ft!==2&&!(ft===0&&Ri(p,W,c,j))||ft===0&&p[W+11]>0&&p[W+6]<=0&&(fe||(fe=!0,Me=yi("flat",D,M)),!Me))continue;const De=lr(Se,v,c,ut,Ye,mt,xt,li,j);if(!(De<0)){if(Se>ne&&Ae(Q,pe,re,ne,Se-ne)<0)return-1;if(De>0){let ot=null;for(let pt=0;pt<De;pt++){const Bt=pt*5,Si=li[Bt],Wi=li[Bt+1],Ni=li[Bt+2]-Si,fi=li[Bt+3]-Wi;if(Ni>0&&fi>0){const gt=li[Bt+4]===1&&Me?Me:Q;if(gt!==ot){if(tt(gt,pe,re)<0)return-1;ot=gt}oe.setScissorRect(Si,Wi,Ni,fi),oe.draw(6,1,0,Se)}}oe.setScissorRect(X[0],X[1],X[2],X[3])}ne=Se+1}}return it>ne&&Ae(Q,pe,re,ne,it-ne)<0?-1:1},Xt=++l.glassSlotsClock,Ii=(Q,pe)=>{ua.clear(),w=s,L=n,D=o,X=Q?[Q[0],Q[1],Q[2],Q[3]]:[0,0,m,a],l.cutOn=!!Q,Q&&(rt[0]=Q[0],rt[1]=a-(Q[1]+Q[3]),rt[2]=Q[2],rt[3]=Q[3]);const re=2/(c>0?c:1),Xe=Q?[Q[0]/c-re,Q[1]/c-re,(Q[0]+Q[2])/c+re,(Q[1]+Q[3])/c+re]:null;ee=null,Je.fill(0),Be.fill(0),ai.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Qr(),P=!0;const it=pe?{clearR:u,clearG:y,clearB:_,start:0,usedOpaqueFillClear:!1}:Fl(p,v,m,a,c,u,y,_,H);if(pe){if(oe?oe.setScissorRect(X[0],X[1],X[2],X[3]):se("load"),Ae(A,t.standView,1,v,1,t.standOptBg)<0)return q(),-1}else se("clear",{r:it.clearR,g:it.clearG,b:it.clearB,a:H});if(v===0)return 1;let ut=v;for(;ut>0&&Math.round(p[(ut-1)*F+5])===12;)ut--;N&&!l.donorPlanReady&&tl(v,m/c,a/c,c);const Ye=N&&v>0?l.donorOfBuf:null,mt=new Map,xt=new Set,Me=[];let fe=0,ne=0,Se=!1,W=it.start;const ft=!!(O&&S&&!M&&!N&&!U&&!k&&!g&&S.format===o&&S.sc===c&&S.minFlat===j);let Jt=0;for(;W<v;){const De=p[W*F+20]|0,ot=Math.round(p[W*F+5]);if(ot===12){W++;continue}if(sl(ot)&&(ne=0),ot===14){if(Me.length>=sa){fe++,W++;continue}const z=W*F,J=Math.abs(p[z+7]),be=J<=0&&p[z+6]>.5;if(be&&W+1<v&&Math.round(p[z+F+5])===15){W+=2;continue}const[I,Re,te,he]=Rs(p,z,J,c,m,a),we=te-I,Te=he-Re,ke=a-(Re+Te);if(we<=0||Te<=0||!be&&J<=0){Me.push({px0:I,py0:Re,pb0:ke,w:we,h:Te,sigma:be?-1:J,active:!1}),W++;continue}if(Q&&Me.length===0&&(te+2<=Q[0]||I>=Q[0]+Q[2]+2||he+2<=Q[1]||Re>=Q[1]+Q[3]+2)){const Ot=Ba(p,W,v,!0);if(Ot>=0){!be&&(!r.blPy||we>r.blPyW||Te>r.blPyH)&&ja(r,we,Te,i),W=Ot+1;continue}}const Ke=Me.length,qe={px0:I,py0:Re,pb0:ke,w:we,h:Te,sigma:be?-1:J,active:!0};if(B&&!Ke&&!be&&J>0&&Number.isFinite(J)&&we>0&&Te>0){const Ot=Ba(p,W,v);if(qe.bits=Gs(W,Ot),qe.bits&&co(r,qe,m,a,c)){qe.cachedLevel=r.blPyCache.k,Me.push(qe),W=Ot;continue}}const Ve=Uo(r,Ke,m,a,i);Me.push(qe),q(),w=Ve.tex,L=Ve.view,D="rgba8unorm",X=[I,Re,we,Te],l.cutOn=!0,rt[0]=I,rt[1]=ke,rt[2]=we,rt[3]=Te,se("clear",{r:0,g:0,b:0,a:0}),W++;continue}if(ot===15){if(fe>0){fe--,W++;continue}if(Me.length===0){W++;continue}const z=Me.pop();if(!z.active){W++;continue}const J=Me.length,be=z.sigma<0;let I=z.cachedLevel??0;if(z.cachedLevel===void 0){if(q(),!be){r.blPyCache=null,ja(r,z.w,z.h,i);const ke=el(z.sigma*c,3,!1);I=ke.k;const Ke=ke.sg,qe=[z.w,0,0,0],Ve=[z.h,0,0,0];for(let Ge=1;Ge<=3;Ge++)qe[Ge]=qe[Ge-1]+1>>1,Ve[Ge]=Ve[Ge-1]+1>>1;const Ot=$l(M),di=Ot&&Ei(Ke);if(Ot&&(I>=1||Ke>.3&&di)){const Ge=t.blurCsPipes,lt=e.beginComputePass();if(I===0){if(Qe(lt,i,Ge.blurHv,r.blTex[J].view,m,a,z.px0,z.py0,z.w,z.h,r.blPy[0].view,z.w,z.h,Ke,null,0,0,0,0,0,0,0,0,1)<0)return lt.end(),-1;lt.end()}else{for(let ct=1;ct<=I;ct++){const Bi=ct===1?r.blTex[J].view:r.blPy[ct-1].view,Vi=ct===1?m:r.blPy[ct-1].w,gr=ct===1?a:r.blPy[ct-1].h,br=ct===1?z.px0:0,Zt=ct===1?z.py0:0,ei=ct===I&&Ke>.3&&di?r.blPy[4]:r.blPy[ct],ti=ct===I&&!(Ke>.3)?1:0;if(Qe(lt,i,Ge.down2,Bi,Vi,gr,br,Zt,qe[ct-1],Ve[ct-1],ei.view,qe[ct],Ve[ct],0,null,0,0,0,0,0,0,0,0,ti)<0)return lt.end(),-1}if(Ke>.3){if(di){if(Qe(lt,i,Ge.blurHv,r.blPy[4].view,r.blPy[4].w,r.blPy[4].h,0,0,qe[I],Ve[I],r.blPy[I].view,qe[I],Ve[I],Ke,null,0,0,0,0,0,0,0,0,1)<0)return lt.end(),-1;lt.end()}else if(lt.end(),Ue(e,i,r.blPy[I],qe[I],Ve[I],r.blPy[4],qe[I],Ve[I],2,Ke,1,0,!0)<0||Ue(e,i,r.blPy[4],qe[I],Ve[I],r.blPy[I],qe[I],Ve[I],2,Ke,0,1,!0)<0)return-1}else lt.end()}}else{if(Nr(e,i,r.blTex[J].view,r.blPy[0].view,"rgba8unorm",z.w,z.h,z.px0,z.py0)<0)return-1;for(let Ge=1;Ge<=I;Ge++)if(Ue(e,i,r.blPy[Ge-1],qe[Ge-1],Ve[Ge-1],r.blPy[Ge],qe[Ge],Ve[Ge],1,0,0,0,!0)<0)return-1;if(Ke>.3&&(Ue(e,i,r.blPy[I],qe[I],Ve[I],r.blPy[4],qe[I],Ve[I],2,Ke,1,0,!0)<0||Ue(e,i,r.blPy[4],qe[I],Ve[I],r.blPy[I],qe[I],Ve[I],2,Ke,0,1,!0)<0))return-1}B&&z.bits&&r.blPy?.[I]?.view&&!t.lost&&(r.blPyCache={px0:z.px0,py0:z.py0,pb0:z.pb0,w:z.w,h:z.h,sigma:z.sigma,tw:m,th:a,sc:c,blPyW:r.blPyW,blPyH:r.blPyH,k:I,gamutP3:l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,bits:z.bits.slice()})}let Te=Me.length-1;for(;Te>=0&&!Me[Te].active;)Te--;if(Te>=0){const ke=Me[Te];w=r.blTex[Te].tex,L=r.blTex[Te].view,D="rgba8unorm",X=[ke.px0,ke.py0,ke.w,ke.h],l.cutOn=!0,rt[0]=ke.px0,rt[1]=ke.pb0,rt[2]=ke.w,rt[3]=ke.h}else w=s,L=n,D=o,X=Q?[Q[0],Q[1],Q[2],Q[3]]:[0,0,m,a],l.cutOn=!!Q,Q&&(rt[0]=Q[0],rt[1]=a-(Q[1]+Q[3]),rt[2]=Q[2],rt[3]=Q[3])}const Re=Mt(4,D,"premul",M);if(!Re)return q(),0;const te=new Float32Array(F);if(te.set(p.subarray(W*F,(W+1)*F)),te[0]=z.px0/c,te[1]=z.py0/c,te[2]=z.w/c,te[3]=z.h/c,te[4]=0,te[5]=4,te[6]=0,te[7]=0,te[8]=1,te[9]=1,te[10]=1,be)te[12]=z.px0/m,te[13]=z.py0/a,te[14]=z.w/m,te[15]=z.h/a;else{const Te=1<<I,ke=r.blPy[I].w,Ke=r.blPy[I].h;te[12]=0,te[13]=0,te[14]=z.w/(Te*ke),te[15]=z.h/(Te*Ke)}te[20]=te[21]=te[22]=te[23]=0,te.fill(0,32,40);const he=v+1+i.compInsts.length;i.compInsts.push(te);const we=be?r.blTex[J].view:r.blPy[I].view;if(Ae(Re,we,1,he,1)<0)return q(),-1;W++;continue}if(ot===8){let z=Math.round(p[W*F+12]);z<0&&(z=0),W+1+z>v&&(z=v-W-1);const J=W*F;if(z<=0||p[J+11]<=.001||p[J+2]<=0||p[J+3]<=0){W+=1+z;continue}const be=Mt(8,D,"premul",M);if(!be)return q(),0;l.glassDrawn=!0;const I=Fi(),Re=Math.max(p[J+7],0),te=Math.max(p[J+14],0),he=Re*3+te+4;let we=p[J],Te=p[J+1],ke=p[J]+p[J+2],Ke=p[J+1]+p[J+3],qe=1e9,Ve=1e9,Ot=-1e9,di=-1e9,bt=!1,Ge=!1;for(let at=W+1;at<W+1+z;at++){const Le=at*F,ze=Math.round(p[Le+5]);if(ze===12||p[Le+2]<=0||p[Le+3]<=0)continue;ze!==17&&p[Le+32]!==0&&(bt=!0);const kt=ze===0&&p[Le+23]<-.5&&p[Le+21]===0&&p[Le+22]===0,ht=ze===2?Math.abs(p[Le+7])*3+(p[Le+20]<=-2.5?14:2):kt?p[Le+23]<=-2.5?14:9:1,Ci=p[Le]-ht,Ki=p[Le+1]-ht,Yi=p[Le]+p[Le+2]+ht,Hi=p[Le+1]+p[Le+3]+ht;Ci<we&&(we=Ci),Ki<Te&&(Te=Ki),Yi>ke&&(ke=Yi),Hi>Ke&&(Ke=Hi),Ci<qe&&(qe=Ci),Ki<Ve&&(Ve=Ki),Yi>Ot&&(Ot=Yi),Hi>di&&(di=Hi),Ge=!0}if(!Ge){W+=1+z;continue}let lt=p[J]-he,ct=p[J+1]-he,Bi=p[J]+p[J+2]+he,Vi=p[J+1]+p[J+3]+he;if(!bt&&p[J+32]===0){const at=Re*3+2;if(lt=Math.max(lt,qe-at),ct=Math.max(ct,Ve-at),Bi=Math.min(Bi,Ot+at),Vi=Math.min(Vi,di+at),Bi<=lt||Vi<=ct){W+=1+z;continue}}else lt=we-he,ct=Te-he,Bi=ke+he,Vi=Ke+he;const gr=Math.floor(lt*I)/I,br=Math.floor(ct*I)/I,Zt=Math.min(Math.max(1,Math.ceil((Bi-gr)*I)),Math.max(ga(),2048)),ei=Math.min(Math.max(1,Math.ceil((Vi-br)*I)),Math.max(xa(),2048));if(Xe&&!Me.length&&!ca(R||(R=pa(da(v))),W,Xe)){for(let at=W+1;at<=W+z;at++){const Le=at*F,ze=Math.round(p[Le+5]);if(ze===5||ze===6||ze===8||ze===9||ze===12||ze===14||ze===15)continue;const kt=p[Le+20]|0;kt>0&&(kt<=mi||kt>wt)&&!vi(kt)?.wgpuView&&(l.drewMissing=!0)}(!r.lensLv||Zt>r.lensW||ei>r.lensH)&&$a(r,Zt,ei,i),W+=1+z;continue}$a(r,Zt,ei,i),q();const ti=e.beginRenderPass({colorAttachments:[{view:r.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});ti.setViewport(0,0,Zt,ei,0,1),ti.setScissorRect(0,0,Zt,ei);const ec=Dr();let ii=W+1,cs=W+1+z,us=!0;for(;ii<cs;){const at=p[ii*F+20]|0,Le=Math.round(p[ii*F+5]);if(Le===5||Le===6||Le===8||Le===9||Le===12||Le===14||Le===15||at<0){ii++;continue}let ze=ii+1;const kt=Ui(p,ii*F,Le);for(;ze<cs&&(p[ze*F+20]|0)===at&&Math.round(p[ze*F+5])===Le&&Ui(p,ze*F,Le)===kt;)ze++;let ht=(qr&1<<Le)!==0;if(ht){for(let Kt=ii;Kt<ze;Kt++)if(!At(p,Kt*F,Le)){ht=!1;break}}const Ci=Mt(Le,"rgba8unorm","premul",M,ht,kt);if(!Ci){us=!1,ii=ze;continue}let Ki=t.standView,Yi=1,Hi=!1,ps=null;if(at>0){const Kt=vi(at);ps=Kt;const la=mr(Kt,at<=mi&&Kt&&Kt.mips?Kt.mips:1,G);la?(Ki=la.view,Yi=la.mips):at>mi?(at>wt&&(l.drewMissing=!0),Hi=!0):l.drewMissing=!0}if(!Hi){const Kt=ae(Zt/I,ei/I,I,Yi,gr,br,0,$(at,ps));if(Kt<0)return ti.end(),-1;ti.setPipeline(Ci),ti.setBindGroup(0,ec,[Kt*t.uboStride]),ti.setBindGroup(1,ql(Ki)),ti.setBindGroup(2,t.standOptBg),ti.draw(6,ze-ii,0,ii)}ii=ze}if(ti.end(),!us)return 0;const Lt=[Zt,Zt+1>>1,(Zt+1>>1)+1>>1],Tt=[ei,ei+1>>1,(ei+1>>1)+1>>1],fs=Re*I;let{k:Ce,sg:ri}=el(fs,2,!0),ki=r.lensLv[0];if(fs>.25){const at=$l(M),Le=at&&Ei(ri);if(at&&(Ce>0||ri>.3)){const ze=t.blurCsPipes,kt=e.beginComputePass();for(let ht=1;ht<=Ce;ht++){const Ci=ht===Ce&&ri>.3&&Le?r.lensLv[3]:r.lensLv[ht];if(Qe(kt,i,ze.down2,r.lensLv[ht-1].view,r.lensLv[ht-1].w,r.lensLv[ht-1].h,0,0,Lt[ht-1],Tt[ht-1],Ci.view,Lt[ht],Tt[ht])<0)return kt.end(),-1}if(ri>.3)if(Le){if(Ce===0){if(Qe(kt,i,ze.blurHv,r.lensLv[0].view,r.lensLv[0].w,r.lensLv[0].h,0,0,Lt[0],Tt[0],r.lensLv[3].view,Lt[0],Tt[0],ri)<0)return kt.end(),-1;ki=r.lensLv[3]}else{if(Qe(kt,i,ze.blurHv,r.lensLv[3].view,r.lensLv[3].w,r.lensLv[3].h,0,0,Lt[Ce],Tt[Ce],r.lensLv[Ce].view,Lt[Ce],Tt[Ce],ri)<0)return kt.end(),-1;ki=r.lensLv[Ce]}kt.end()}else{if(kt.end(),Ue(e,i,r.lensLv[Ce],Lt[Ce],Tt[Ce],r.lensLv[3],Lt[Ce],Tt[Ce],2,ri,1,0)<0||Ue(e,i,r.lensLv[3],Lt[Ce],Tt[Ce],r.lensLv[Ce],Lt[Ce],Tt[Ce],2,ri,0,1)<0)return-1;ki=r.lensLv[Ce]}else kt.end(),ki=r.lensLv[Ce]}else{for(let ze=1;ze<=Ce;ze++)if(Ue(e,i,r.lensLv[ze-1],Lt[ze-1],Tt[ze-1],r.lensLv[ze],Lt[ze],Tt[ze],1,0,0,0)<0)return-1;if(ri>.3&&(Ue(e,i,r.lensLv[Ce],Lt[Ce],Tt[Ce],r.lensLv[3],Lt[Ce],Tt[Ce],2,ri,1,0)<0||Ue(e,i,r.lensLv[3],Lt[Ce],Tt[Ce],r.lensLv[Ce],Lt[Ce],Tt[Ce],2,ri,0,1)<0))return-1;ki=r.lensLv[Ce]}}else Ce=0,ki=r.lensLv[0];const tc=ee,ic=Float32Array.from(Je),rc=Float32Array.from(Be);ee=ki.view;const $r=ki.w,jr=ki.h,Xr=1<<Ce;if(Je[0]=I/Xr/$r,Je[1]=I/Xr/jr,Je[2]=-(gr*I)/Xr/$r,Je[3]=-(br*I)/Xr/jr,Be[0]=.5/$r,Be[1]=.5/jr,Be[2]=(Lt[Ce]-.5)/$r,Be[3]=(Tt[Ce]-.5)/jr,P=!0,Ae(be,t.standView,1,W,1)<0)return q(),-1;ee=tc,Je.set(ic),Be.set(rc),P=!0,W+=1+z;continue}const pt=ot===9;if(De<0){let z=W+1;for(;z<v&&(p[z*F+20]|0)===De;){const I=Math.round(p[z*F+5]);if(I===8||I===14||I===15||I!==ot)break;z++}const J=De!==ne;l.glassDrawn=!0;const be=J&&Q&&!Me.length&&qi.get(W);if(be&&be.end===z&&!fa.has(De)&&Fs(be.m,2)){al(W,null),ne=De,Se=!1,W=z;continue}if(J){const I=zs(W,z,v,Ye,!1,!!(C&&H<.999));if(!I)al(W,null),Se=!1,ne=De;else{const Re=[ga(),xa(),Fi(),u,y,_,H,B?1:0];let te=L===n?$i.get(W):null,he=te||Ys(W,v,ut,I,Ye);!te&&he&&(te=Za(r,I,Re,W));let we=!1,Te=-1;if(te)te.lastFrame=Xt,Te=r.glassSlots.indexOf(te);else{if(we=!0,q(),Fo(e,i,r,L,D,m,a,I,M)<0)return-1;const qe=qo(e,r,I,Xt,xt,i);te=qe.slot,Te=qe.idx;const Ve=!l.cutOn||I.px0>=rt[0]&&I.px0+I.w<=rt[0]+rt[2]&&I.pb0>=rt[1]&&I.pb0+I.h<=rt[1]+rt[3];he&&!l.drewMissing&&Ve&&(Ao(te,I,Re,W),te.valid||(he=!1))}al(W,te),ee=Do(I,te.view,te.bw,te.bh);const ke=we&&(he||!l.adSameAgain),Ke=ys(W,v,I,ke,te.tex,l.adCurDt,l.adFrameSerial,we&&!ke,te.valid?te.key:null);if(Ke.length&&(q(),Go(e,i,r,ee,Ke,l.adCurDt)<0)||l.adMode>0&&Oo(e,i,r,ee,W,z,v,ke,l.adCurDt,l.adFrameSerial,Ye,q)<0)return-1;Qr(),P=!0,Se=!0,ne=De,Me.length===0&&Te>=0&&fa.has(De)&&(xt.add(Te),mt.set(De,{btView:ee,map:Float32Array.from(Je),uvc:Float32Array.from(Be)}))}}if(Se){if(Me.length===0){const Re=l.adCurMask;hs(W,z,ai,l.adFrameSerial,J),l.adCurMask!==Re&&(P=!0)}const I=ot===6&&p[W*F+23]>0;if(ot===6&&!I){let Re=W;for(;Re<z;){const te=rl(Re*F);let he=Re+1;for(;he<z&&rl(he*F)===te;)he++;let we=(qr&1<<te)!==0;if(we){for(let ke=Re;ke<he;ke++)if(!At(p,ke*F,te,c)){we=!1;break}}const Te=Ie(te,we,Re,he-Re,he,l.gthrough>.5);if(Te!==1)return q(),Te;Re=he}}else{const Re=I?1:z-W;let te=(qr&1<<ot)!==0;if(te){for(let we=W;we<W+Re;we++)if(!At(p,we*F,ot,c)){te=!1;break}}const he=Ie(ot,te,W,Re,z,ot===6&&l.gthrough>.5);if(he!==1)return q(),he}}W=z;continue}const Bt=De===0&&ot===0&&l.fastRectOn?yi("rect",D,M):null,Si=De===0&&ot===1?yi("glyph",D,M):null,Wi=!!(Bt||De===0&&l.fastRectOn&&t.fastPipes.has("rect:"+D)),Ni=!!(Si||De===0&&t.fastPipes.has("glyph:"+D)),fi=Ct(-1,D,"premul",!1,!1);let gt=null;if(ft&&Me.length===0&&D===o&&(l.fastRectOn&&t.fastPipes.has("rect:"+D))===S.fastRectReady&&t.fastPipes.has("glyph:"+D)===S.fastGlyphReady&&fi===S.allowMulti){for(;Jt<O.length&&O[Jt].start<W;)Jt++;Jt<O.length&&O[Jt].start===W&&(gt=O[Jt++])}gt||(gt=Il(p,W,v,c,Ye,Wi,Ni,fi,j)),gt.wantMulti&&!fi&&l.firstFrameSubmitted&&He(-1,D,"premul",!1,!1,!1);const rr=gt.end;let Pe=W,me=gt.end;if(gt.fastTag==="rect"){for(;Pe<me&&p[Pe*F+11]===0;)Pe++;if(Pe===me){W=rr;continue}for(;p[(me-1)*F+11]===0;)me--}const Fe=Ye?Ye[W]:0;if(Xe&&Me.length===0&&!pt&&ot!==17&&(De===0||De>mi&&De<=wt||vi(De)?.wgpuView)){const z=R||(R=pa(da(v)));let J=!1;for(let be=Pe;be<me;be++)if(ca(z,be,Xe)){J=!0;break}if(!J){W=rr;continue}}let xe=!1,Vt=null,Rt=null,We=null;if(Fe<0){const z=mt.get(Fe);z&&(Vt=ee,Rt=Float32Array.from(Je),We=Float32Array.from(Be),ee=z.btView,Je.set(z.map),Be.set(z.uvc),P=!0,xe=!0)}const Ut=()=>{xe&&(ee=Vt,Je.set(Rt),Be.set(We),P=!0)},Ft=pt?"destout":"premul";let Gt=null;if(gt.fastTag==="rect")Gt=Bt;else if(gt.fastTag==="glyph")Gt=Si;else{let z=gt.pipeKind;De===0&&!gt.multi&&!gt.runCore&&!pt&&fi&&bi(p,W*F,z)&&!Ct(z,D,Ft,!1,!1)&&(l.firstFrameSubmitted&&He(z,D,Ft,!1,!1,!1),z=-1);let J=!pt&&gt.allShort;z===-1&&J&&!Ct(-1,D,Ft,!0,!1)&&(l.firstFrameSubmitted&&He(-1,D,Ft,!1,!0,!1),J=!1),Gt=Mt(z,D,Ft,M,J,gt.runCore)}if(!Gt)return Ut(),q(),0;let pi=t.standView,Qt=1,Ze=!1,Ne=null;if(!pt&&De>0){const z=vi(De);Ne=z;const J=mr(z,De<=mi&&z&&z.mips?z.mips:1,G);J?(pi=J.view,Qt=J.mips):De>mi?(De>wt&&(l.drewMissing=!0),Ze=!0):l.drewMissing=!0}if(!Ze){const z=pt?E:$(De,Ne);if((l.stripsOn&&De===0&&!pt&&gt.bandableCount>0?dt(Gt,pi,Qt,Pe,me):Ae(Gt,pi,Qt,Pe,me-Pe,null,z))<0)return Ut(),q(),-1}Ut(),W=rr}return L!==n&&q(),1};if(!x){if(Ji()&&!N&&!U&&!k&&!g&&!M){w=s,L=n,D=o,X=[0,0,m,a],l.cutOn=!1,ee=null,Je.fill(0),Be.fill(0),ai.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Qr(),P=!0;const pe=Fl(p,v,m,a,c,u,y,_,H);let re=pe.start;const Xe=re,it=l.fastRectOn?yi("rect",D,!1):null,ut=yi("glyph",D,!1),Ye=!!it,mt=!!ut,xt=Ct(-1,D,"premul",!1,!1),Me=!!(O&&S&&S.format===D&&S.sc===c&&S.fastRectReady===Ye&&S.fastGlyphReady===mt&&S.allowMulti===xt&&S.minFlat===j);let fe=0;const ne=[],Se=[],W=[];let ft=null,Jt=0,De=0,ot=!0,pt=!1;const Bt=m/c,Si=a/c;let Wi=null,Ni=!1;const fi=(Pe,me)=>{for(let Fe=Pe;Fe<me;Fe++){const xe=Fe*F,Vt=Math.round(p[xe+5]);if(Vt!==2&&!(Vt===0&&Ri(p,xe,c,j)))continue;if(Vt===0&&p[xe+11]>0&&p[xe+6]<=0){if(Ni||(Ni=!0,Wi=yi("flat",D,!1)),lr(Fe,v,c,0,0,m,a,li,j)>=0){if(Wi)return!0;pt=!0}}else if(lr(Fe,v,c,0,0,m,a,li,j)>=0)return!0}return!1};for(;re<v;){const Pe=p[re*F+20]|0,me=Math.round(p[re*F+5]);if(me===12){re++;continue}const Fe=me===9;Pe===0&&me===0&&l.fastRectOn&&!Ye&&(pt=!0),Pe===0&&me===1&&!mt&&(pt=!0);let xe=null;if(Me){for(;fe<O.length&&O[fe].start<re;)fe++;fe<O.length&&O[fe].start===re&&(xe=O[fe++])}xe||(xe=Il(p,re,v,c,null,Ye,mt,xt,j)),xe.wantMulti&&!xt&&(pt=!0,l.firstFrameSubmitted&&He(-1,D,"premul",!1,!1,!1)),xe.multi&&(l.fastRectOn&&!Ye||!mt)&&(pt=!0);const Vt=xe.end;let Rt=re,We=xe.end;if(xe.fastTag==="rect"){for(;Rt<We&&p[Rt*F+11]===0;)Rt++;if(Rt===We){re=Vt;continue}for(;p[(We-1)*F+11]===0;)We--}const Ut=Fe?"destout":"premul";let Ft=null,Gt=xe.pipeKind,pi=!1;if(xe.fastTag==="rect")Ft=it;else if(xe.fastTag==="glyph")Ft=ut;else{let J=xe.pipeKind;Pe===0&&!xe.multi&&!xe.runCore&&!Fe&&xt&&bi(p,re*F,J)&&!Ct(J,D,Ut,!1,!1)&&(pt=!0,l.firstFrameSubmitted&&He(J,D,Ut,!1,!1,!1),J=-1);let be=!Fe&&xe.allShort;J===-1&&be&&!Ct(-1,D,Ut,!0,!1)?(pt=!0,l.firstFrameSubmitted&&He(-1,D,Ut,!1,!0,!1),be=!1):be&&!Ct(J,D,Ut,!0,xe.runCore)&&(pt=!0),Gt=J,pi=be,Ft=Mt(J,D,Ut,!1,be,xe.runCore)}if(!Ft)return 0;let Qt=t.standView,Ze=1,Ne=!1,z=null;if(!Fe&&Pe>0){const J=vi(Pe);z=J;const be=mr(J,Pe<=mi&&J&&J.mips?J.mips:1,G);if(ft||(ft=new Set),!ft.has(Pe)){ft.add(Pe);const I=Pe<=wt?J&&J.gamutP3?1:0:J&&J.gamutP3!==void 0?J.gamutP3?1:0:E;W.push({tid:Pe,view:be?be.view:null,mips:be?be.mips:0,gamutP3:I})}be?(Qt=be.view,Ze=be.mips):Pe>mi?(Pe>wt&&(l.drewMissing=!0),Ne=!0):l.drewMissing=!0}if(!Ne){const J=Fe?E:$(Pe,z),be=We-Rt,I=be>=ar&&!Fe&&!xe.runCore&&(xe.fastTag==="rect"||xe.fastTag==="glyph"||tr(Gt));let Re=!1;if(I){const te=wo(!1),he=xe.fastTag?So(xe.fastTag,D):ko(Gt,D,Ut,pi);if(te&&he){let we=Rt,Te=!0;for(;we<We;){const ke=Math.min(ln,We-we),Ke=ke+ol-1>>>8,qe=jl(Jt+ke,De+Ke,i.cullCursor+1);if(qe===0){Te=!1;break}qe===2&&(i.grew=!0);const Ve=i.cullCursor++,Ot=De,di=Jt;De+=Ke,Jt+=ke;const bt=Ve*t.cullUboFloats,Ge=t.cullUboU32,lt=t.cullUboCpu;Ge[bt+0]=we>>>0,Ge[bt+1]=ke>>>0,Ge[bt+2]=Ke>>>0,Ge[bt+3]=di>>>0,Ge[bt+4]=Ve>>>0,Ge[bt+5]=Ot>>>0,lt[bt+6]=Bt,lt[bt+7]=Si,lt[bt+8]=c,lt[bt+9]=0,lt[bt+10]=0,lt[bt+11]=Bt,lt[bt+12]=Si,Ge[bt+13]=0,Ge[bt+14]=0,Ge[bt+15]=0,Se.push({uboSlot:Ve,wgCount:Ke}),ne.push({pipe:he,imgView:Qt,mips:Ze,start:0,count:0,indirectOff:Ve*16,cullBase:di,gamutFlags:J,bandable:!1,uboSlot:-1}),we+=ke}if(!Te&&we<We){const ke=l.stripsOn&&Pe===0&&!Fe&&xe.bandableCount>0&&fi(we,We);ke&&(ot=!1),ne.push({pipe:Ft,imgView:Qt,mips:Ze,start:we,count:We-we,indirectOff:-1,cullBase:0,gamutFlags:J,bandable:ke,uboSlot:-1})}Re=!0}else{const we=xe.fastTag?`fast:${xe.fastTag}:${D}`:`basic:${Gt}:${D}:${Ut}:${pi?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(we)&&(pt=!0)}}if(!Re){const te=l.stripsOn&&Pe===0&&!Fe&&xe.bandableCount>0&&fi(Rt,We);te&&(ot=!1),ne.push({pipe:Ft,imgView:Qt,mips:Ze,start:Rt,count:be,indirectOff:-1,cullBase:0,gamutFlags:J,bandable:te,uboSlot:-1})}}re=Vt}if(i.grew)return r&&(r.solidBundle=null),1;if(Se.length>0){const Pe=Ya(),me=e.beginComputePass();me.setPipeline(t.cullCsPipes.count);for(let Fe=0;Fe<Se.length;Fe++){const xe=Se[Fe];me.setBindGroup(0,Pe,[xe.uboSlot*t.cullUboStride]),me.dispatchWorkgroups(xe.wgCount,1,1)}me.setPipeline(t.cullCsPipes.scan);for(let Fe=0;Fe<Se.length;Fe++){const xe=Se[Fe];me.setBindGroup(0,Pe,[xe.uboSlot*t.cullUboStride]),me.dispatchWorkgroups(1,1,1)}me.setPipeline(t.cullCsPipes.scatter);for(let Fe=0;Fe<Se.length;Fe++){const xe=Se[Fe];me.setBindGroup(0,Pe,[xe.uboSlot*t.cullUboStride]),me.dispatchWorkgroups(xe.wgCount,1,1)}me.end()}if(ne.length===0)return r&&(r.solidBundle=null),se("clear",{r:pe.clearR,g:pe.clearG,b:pe.clearB,a:H}),q(),1;if(ot&&r&&r.firstValidated&&!b&&typeof d.createRenderBundleEncoder=="function"){let Pe=-1,me=-1,Fe=-1,xe=-1;for(let Ze=0;Ze<ne.length;Ze++){const Ne=ne[Ze];if(xe<0||Ne.mips!==Pe||Ne.cullBase!==me||Ne.gamutFlags!==Fe){if(xe=ae(Bt,Si,c,Ne.mips,0,0,Ne.cullBase,Ne.gamutFlags),xe<0)return r.solidBundle=null,-1;Pe=Ne.mips,me=Ne.cullBase,Fe=Ne.gamutFlags}Ne.uboSlot=xe}if(i.grew)return r.solidBundle=null,1;const Vt=t.cullIdxBuf||t.cullDummyIdxBuf,Rt=je(),We=r.solidBundle;let Ut=!!(We&&We.fmt===o&&We.gen===t.gen&&We.gamutP3===E&&We.instBuf===t.instBuf&&We.uboBuf===t.uboBuf&&We.atlasView===t.atlasView&&We.cullIdxBuf===Vt&&We.indirectBuf===t.indirectBuf&&We.optBg===Rt&&We.W===m&&We.Hh===a&&We.sc===c&&We.ops.length===ne.length);if(Ut)for(let Ze=0;Ze<ne.length;Ze++){const Ne=We.ops[Ze],z=ne[Ze];if(Ne.pipe!==z.pipe||Ne.imgView!==z.imgView||Ne.mips!==z.mips||Ne.start!==z.start||Ne.count!==z.count||Ne.indirectOff!==z.indirectOff||Ne.uboSlot!==z.uboSlot||Ne.cullBase!==z.cullBase||Ne.gamutFlags!==z.gamutFlags){Ut=!1;break}}const Ft=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!pt&&l.gadN===0),Gt=i.uboCursor,pi=i.cullCursor,Qt=Ze=>{const Ne=Gt*t.uboFloats,z=Ne>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Ne).slice():null,J=pi*t.cullUboFloats,be=J>0&&t.cullUboU32?t.cullUboU32.slice(0,J):null;return{bundle:Ze,fmt:o,gen:t.gen,gamutP3:E,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:Vt,indirectBuf:t.indirectBuf,cullUboBuf:Se.length>0?t.cullUboBuf:null,wgCountsBuf:Se.length>0?t.wgCountsBuf:null,wgOffsetsBuf:Se.length>0?t.wgOffsetsBuf:null,optBg:Rt,W:m,Hh:a,sc:c,n:v,cssW:l.cssW,cssH:l.cssH,r:u,g:y,b:_,clearR:pe.clearR,clearG:pe.clearG,clearB:pe.clearB,usedOpaqueFillClear:pe.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:Xe,stripsOn:l.stripsOn,minFlat:j,fastRectOn:l.fastRectOn,fastRectReady:Ye,fastGlyphReady:mt,flatReady:t.fastPipes.has("flat:"+D),allowMulti:xt,cullCsReady:t.cullCsReady,fullyUpgraded:Ft,cullJobs:Se,cullCount:pi,cullUboSnapshot:be,uboCount:Gt,uboSnapshot:z,usedTids:W,ops:ne}};if(Ut)r.solidBundle=Qt(We.bundle);else{const Ze=d.createRenderBundleEncoder({colorFormats:[o]}),Ne=Dr();let z=null,J=null,be=-1,I=!1;for(let te=0;te<ne.length;te++){const he=ne[te];he.pipe!==z&&(Ze.setPipeline(he.pipe),z=he.pipe),he.uboSlot!==be&&(Ze.setBindGroup(0,Ne,[he.uboSlot*t.uboStride]),be=he.uboSlot);const we=he.imgView||t.standView;we!==J&&(Ze.setBindGroup(1,ql(we)),J=we),I||(Ze.setBindGroup(2,Rt),I=!0),he.indirectOff>=0?Ze.drawIndirect(t.indirectBuf,he.indirectOff):Ze.draw(6,he.count,0,he.start)}const Re=Ze.finish();r.solidBundle=Qt(Re)}return se("clear",{r:pe.clearR,g:pe.clearG,b:pe.clearB,a:H}),oe.executeBundles([r.solidBundle.bundle]),q(),1}r&&(r.solidBundle=null);const rr=je();se("clear",{r:pe.clearR,g:pe.clearG,b:pe.clearB,a:H});for(let Pe=0;Pe<ne.length;Pe++){const me=ne[Pe];if(me.indirectOff>=0){if(tt(me.pipe,me.imgView,me.mips,rr,me.cullBase,me.gamutFlags)<0)return q(),-1;oe.drawIndirect(t.indirectBuf,me.indirectOff)}else if(me.bandable){if(dt(me.pipe,me.imgView,me.mips,me.start,me.start+me.count)<0)return q(),-1}else if(Ae(me.pipe,me.imgView,me.mips,me.start,me.count,rr,me.gamutFlags)<0)return q(),-1}return q(),1}r&&(r.solidBundle=null);const Q=Ii(null,!1);return q(),Q}if(r&&(r.solidBundle=null),x.length>0)for(const Q of x){const pe=Ii(Q,!0);if(pe!==1)return q(),pe}return q(),1}function Vr(e,i,r,s,n,o){return si(0,()=>Ht(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?Hs.present(i,r,s,n,o):"fallback"}function Eo(e,i,r,s=1,n=!1){let o=-1;const m=!!(n&&s<.999),a=Ar(),c=l.fastRectOn?yi("rect",r,!1):null,p=yi("glyph",r,!1),v=l.fastRectOn&&r!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:c,u=r!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:p,y=Ct(-1,r,"premul",!1,!1);let _=!!(c||Mt(0,r,"premul",!1,!1,!1)),x=0,H=0,M=0,N=0,G=0,U=0,k=0,b=!1,g=!1,O=!1,S=!1;const B=[];let C=!0,A=0,j=0,E=-1,$=0,ae=0,R=c?0:1,w=0,L=0,D=0,X=0,ee=0,oe=0,ge=0;const ce=[0,0,0,0,0,0,0,0],Z=(le,ue,V,P,q=!1)=>{tr(le)||(q=!0);const se=1<<(le===-1?30:le),$e=ue?"rgba8unorm":r;if(V==="destout"){const je=(ue?4:0)|(q?2:0)|(P?1:0);if((ce[je]&se)!==0)return;if(ce[je]|=se,P){if(Ct(le,$e,V,!0,q))return;l.firstFrameSubmitted&&He(le,$e,V,!1,!0,q),Z(le,ue,V,!1,q);return}Mt(le,$e,V,!1,!1,q)||(_=!1);return}if(P){if(ue)if(q){if((ge&se)!==0)return;ge|=se}else{if((ee&se)!==0)return;ee|=se}else if(q){if((D&se)!==0)return;D|=se}else{if((w&se)!==0)return;w|=se}if(Ct(le,$e,V,!0,q))return;l.firstFrameSubmitted&&He(le,$e,V,!1,!0,q),Z(le,ue,V,!1,q);return}if(ue)if(q){if((oe&se)!==0)return;oe|=se}else{if((X&se)!==0)return;X|=se}else if(q){if((L&se)!==0)return;L|=se}else{if((R&se)!==0)return;R|=se}Mt(le,$e,V,!1,!1,q)||(_=!1)},ie=(le,ue,V)=>{const P=le!==5&&(S||m);if(Jl())Z(le,ue,"premul",V,!0),P&&Z(le,ue,"destout",V,!0);else{const q=ue?"rgba8unorm":r;Br(le,q,!1,V,"premul"),P&&Br(le,q,!1,V,"destout"),(!Ct(le,q,"premul",!1,!0)||P&&!Ct(le,q,"destout",!1,!0))&&(M++,Z(0,ue,"premul",!1))}};for(let le=0;le<i;){const ue=le*F,V=Math.round(e[ue+5]);if(V===12){le++;continue}if(V<0||V>21||!fl.has(V)){o=V;break}const P=e[ue+20]|0;P<0?(b=!0,P!==j&&(H++,j=P)):sl(V)&&(j=0);const q=A>0;if(V===14){b=!0,g=!0,E=-1;const Ie=Math.abs(e[ue+7]),dt=Ie<=0&&e[ue+6]>.5;A<sa&&(dt||Ie>0)&&A++,le++;continue}if(V===15){b=!0,g=!0,E=-1,x++,A>0&&A--,Z(4,A>0,"premul",!1),le++;continue}if(V===8){b=!0,E=-1,N++,G++,Z(8,q,"premul",!1);let Ie=Math.round(e[ue+12]);Ie<0&&(Ie=0),le+1+Ie>i&&(Ie=i-le-1);let dt=-1,Xt=0,Ii=!1;for(let Q=le+1;Q<le+1+Ie;Q++){const pe=Q*F,re=Math.round(e[pe+5]);if(re===12){dt=-1,Xt=0,Ii=!1;continue}if(re<0||re>21||!fl.has(re)){o=re;break}const Xe=e[pe+20]|0;if(re===9&&(S=!0),re===5||re===6||re===8||re===9||re===14||re===15||Xe<0){dt=-1,Xt=0,Ii=!1;continue}const it=Ui(e,pe,re);(re!==dt||Xe!==Xt||it!==Ii)&&(G++,dt=re,Xt=Xe,Ii=it),(re===7||re===2)&&e[pe+23]<0&&e[pe+6]!==0&&(O=!0),Z(re,!0,"premul",At(e,pe,re,l.dpr),it)}if(o>=0)break;le+=1+Ie;continue}if((V===5||V===6)&&(b=!0),V===9&&(S=!0),P<0){if((V===7||V===2)&&e[ue+23]<0&&e[ue+6]!==0&&(O=!0),V===6&&e[ue+23]<=0){const Ie=rl(ue);(Ie!==E||P!==$)&&(G++,E=Ie,$=P,ae=0),ie(Ie,q,At(e,ue,Ie,l.dpr))}else(V!==E||P!==$)&&(G++,E=V,$=P,ae=0),V===5||V===6?ie(V,q,At(e,ue,V,l.dpr)):Z(V,q,V===9?"destout":"premul",V!==9&&At(e,ue,V,l.dpr),!0);le++;continue}E=-1,$=0,ae=0;const se=!!(q?v:c),$e=!!(q?u:p),je=q?"rgba8unorm":r,tt=q?Ct(-1,je,"premul",!1,!1):y,Ae=Il(e,le,i,l.dpr,null,se,$e,tt,a);if(Ae.wantMulti&&!tt&&l.firstFrameSubmitted&&He(-1,je,"premul",!1,!1,!1),G++,U+=Ae.bandableCount,!Ae.multi)for(let Ie=le;Ie<Ae.end;Ie++){const dt=Ie*F;e[dt+23]<0&&(k++,(V===7||V===2)&&e[dt+6]!==0&&(O=!0))}if(C&&(b||g||N>0||O||q?C=!1:B.push(Ae)),!Ae.fastTag){const Ie=Ae.pipeKind===9?"destout":"premul";let dt=Ae.pipeKind;P===0&&!Ae.multi&&!Ae.runCore&&dt!==9&&tt&&bi(e,le*F,dt)&&!Ct(dt,je,Ie,!1,!1)&&(l.firstFrameSubmitted&&He(dt,je,Ie,!1,!1,!1),dt=-1);let Xt=dt!==9&&Ae.allShort;dt===-1&&Xt&&!Ct(-1,je,Ie,!0,!1)&&(l.firstFrameSubmitted&&He(-1,je,Ie,!1,!0,!1),Xt=!1),Z(dt,q,Ie,Xt,Ae.runCore)}le=Ae.end}const Ee=C&&!b&&!g&&N===0&&!O&&o<0;return{unsupKind:o,ready:_,blurPops:x,glassCaptures:H,glassFills:M,lensCount:N,runCount:G,bandable:U,adaptiveNonGlass:k,hasGlass:b,hasBlurLayer:g,hasLens:N>0,hasVeil:O,runs:Ee?B:null,runsMeta:Ee?{format:r,sc:l.dpr,fastRectReady:!!c,fastGlyphReady:!!p,allowMulti:y,minFlat:a}:null}}function ts(e,i,r){let s=t.uboShadowValid&&t.uboShadowWin===r&&t.uboShadowLen===i&&t.uboShadowU32&&t.uboShadowU32.length>=i;if(s){const n=t.uboShadowU32;for(let o=0;o<i;o++)if(e[o]!==n[o]){s=!1;break}}s||((!t.uboShadowU32||t.uboShadowU32.length<i)&&(t.uboShadowU32=new Uint32Array(Math.max(i,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=i,t.uboShadowWin=r,t.uboShadowValid=!0,ve.writeBuffer(t.uboBuf,0,e,0,i))}function is(e,i,r){let s=t.cullUboShadowValid&&t.cullUboShadowWin===r&&t.cullUboShadowLen===i&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=i;if(s){const n=t.cullUboShadowU32;for(let o=0;o<i;o++)if(e[o]!==n[o]){s=!1;break}}s||((!t.cullUboShadowU32||t.cullUboShadowU32.length<i)&&(t.cullUboShadowU32=new Uint32Array(Math.max(i,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=i,t.cullUboShadowWin=r,t.cullUboShadowValid=!0,ve.writeBuffer(t.cullUboBuf,0,e,0,i))}function Io(e,i,r,s,n,o,m,a){if(o||!Ji()||!(i>0))return null;const c=cn(e),p=c==="Float32Array"&&(e.byteOffset&3)===0,v=c==="Float64Array";if(!p&&!v)return null;const u=i*F,y=u+F;if(e.length<u)return null;const _=l.wgpuWin,x=_&&_.solidBundle,H=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!x||!x.fullyUpgraded||x.n!==i||x.fmt!==T||x.gen!==t.gen||x.gamutP3!==H||x.W!==m||x.Hh!==a||x.sc!==l.dpr)return null;const M=t.cullIdxBuf||t.cullDummyIdxBuf;if(x.instBuf!==t.instBuf||x.uboBuf!==t.uboBuf||x.atlasView!==t.atlasView||x.cullIdxBuf!==M||x.indirectBuf!==t.indirectBuf)return null;const N=Ar();if(x.stripsOn!==l.stripsOn||x.minFlat!==N||x.fastRectOn!==l.fastRectOn||x.glassLightAngle!==l.glassLightAngle)return null;const G=!!(l.fastRectOn&&t.fastPipes.has("rect:"+T)),U=t.fastPipes.has("glyph:"+T),k=t.fastPipes.has("flat:"+T),b=Ct(-1,T,"premul",!1,!1);if(x.fastRectReady!==G||x.fastGlyphReady!==U||x.flatReady!==k||x.allowMulti!==b||x.cullCsReady!==t.cullCsReady||x.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||x.cullUboBuf!==t.cullUboBuf||x.wgCountsBuf!==t.wgCountsBuf||x.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const g=!_.firstValidated||_.validatedW!==m||_.validatedH!==a;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||nl.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||g||!t.instShadowValid||t.instShadowWin!==_||t.instShadowN!==i||!l.lastKept||l.lastN!==i||l.f32.length<y||!t.instShadowU32||t.instShadowU32.length<y||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||x.optBg!==Va(_,null))return null;if(x.usedTids.length>0)for(let L=0;L<x.usedTids.length;L++){const D=x.usedTids[L],X=vi(D.tid),ee=mr(X,D.tid<=mi&&X&&X.mips?X.mips:1,null),oe=ee?ee.view:null,ge=ee?ee.mips:0,ce=D.tid<=wt?X&&X.gamutP3?1:0:X&&X.gamutP3!==void 0?X.gamutP3?1:0:H;if(oe!==D.view||ge!==D.mips||ce!==(D.gamutP3?1:0))return null}let O,S;if(p){const L=new Int32Array(e.buffer,e.byteOffset,u);O=El(L,t.instShadowI32,u),S=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,u),0);const L=new Int32Array(l.f32.buffer,l.f32.byteOffset,u);O=El(L,t.instShadowI32,u),S=l.f32}const B=!Object.is(r,l.lastR)||!Object.is(s,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,x.cssW)||!Object.is(l.cssH,x.cssH),C=O.first<u,A=C?O.first/F|0:0,j=C?O.last/F|0:-1,E=C?j-A+1:0;let $=!0,ae=x.clearR,R=x.clearG,w=x.clearB;if(r!==x.r||s!==x.g||n!==x.b||C&&A<=x.firstClearSkipped){const L=Fl(S,i,m,a,l.dpr,r,s,n,1);L.start!==x.firstClearSkipped||L.usedOpaqueFillClear!==x.usedOpaqueFillClear||L.usedOpaqueFillClear&&(L.clearR!==x.clearR||L.clearG!==x.clearG||L.clearB!==x.clearB)?$=!1:(ae=L.clearR,R=L.clearG,w=L.clearB)}if($&&E>Math.min(on,i)&&($=!1),$&&C){const L=t.instShadowF32;if(l.stripsOn&&A>x.firstClearSkipped){const X=A-1,ee=X*F;(L[ee+20]|0)===0&&Math.round(L[ee+5])===2&&Fr(L,X,i,l.dpr,m,a,N,x.flatReady)!==Fr(S,X,i,l.dpr,m,a,N,k)&&($=!1)}const D=A<x.firstClearSkipped?x.firstClearSkipped:A;for(let X=D;$&&X<=j;X++)if(!uo(L,S,X,i,l.dpr,m,a,x,N,k)){$=!1;break}}if(!$)return{status:null,copiedF32:v,diff:O,sentinelDirty:B};try{const D=_.ctx.getCurrentTexture().createView(),X=d.createCommandEncoder();if(x.cullJobs.length>0){const ge=Ya(),ce=X.beginComputePass();ce.setPipeline(t.cullCsPipes.count);for(let Z=0;Z<x.cullJobs.length;Z++){const ie=x.cullJobs[Z];ce.setBindGroup(0,ge,[ie.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(ie.wgCount,1,1)}ce.setPipeline(t.cullCsPipes.scan);for(let Z=0;Z<x.cullJobs.length;Z++){const ie=x.cullJobs[Z];ce.setBindGroup(0,ge,[ie.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(1,1,1)}ce.setPipeline(t.cullCsPipes.scatter);for(let Z=0;Z<x.cullJobs.length;Z++){const ie=x.cullJobs[Z];ce.setBindGroup(0,ge,[ie.uboSlot*t.cullUboStride]),ce.dispatchWorkgroups(ie.wgCount,1,1)}ce.end()}const ee=X.beginRenderPass({colorAttachments:[{view:D,loadOp:"clear",storeOp:"store",clearValue:{r:ae,g:R,b:w,a:1}}]});ee.setViewport(0,0,m,a,0,1),ee.setScissorRect(0,0,m,a),ee.executeBundles([x.bundle]),ee.end();const oe=X.finish();if(t.instShadowF32Gen=-1,C){const ge=O.first,ce=O.last,Z=ce+1-ge;p&&l.f32.set(e.subarray(ge,ce+1),ge);const ie=new Uint32Array(S.buffer,S.byteOffset,u);Z*10<y*6?(t.instShadowU32.set(ie.subarray(ge,ce+1),ge),ve.writeBuffer(t.instBuf,ge*4,ie,ge,Z)):(t.instShadowU32.set(ie,0),ve.writeBuffer(t.instBuf,0,ie,0,u))}if(B){l.f32.fill(0,u,u+F),l.f32[u]=-16,l.f32[u+1]=-16,l.f32[u+2]=l.cssW+32,l.f32[u+3]=l.cssH+32,l.f32[u+8]=r,l.f32[u+9]=s,l.f32[u+10]=n,l.f32[u+11]=1,l.f32[u+16]=-1e9,l.f32[u+17]=-1e9,l.f32[u+18]=1e9,l.f32[u+19]=1e9;const ge=new Uint32Array(l.f32.buffer,l.f32.byteOffset+u*4,F);t.instShadowU32.set(ge,u),ve.writeBuffer(t.instBuf,u*4,ge,0,F),x.r=r,x.g=s,x.b=n,x.clearR=ae,x.clearG=R,x.clearB=w,x.cssW=l.cssW,x.cssH=l.cssH}x.uboCount>0&&x.uboSnapshot&&ts(x.uboSnapshot,x.uboCount*t.uboFloats,_),x.cullCount>0&&x.cullUboSnapshot&&t.cullUboBuf&&is(x.cullUboSnapshot,x.cullCount*t.cullUboFloats,_),ve.submit([oe])}catch(L){return Qi(t),Zi(t),er(t),_.solidBundle=null,_e.log("invar webgpu present error: "+L),{status:Vr("wgpu-present-error",e,i,r,s,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=i,l.lastR=r,l.lastG=s,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=Zr(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=m,l.curH=a,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,oa(!0,l.adFrameSerial),_.swapOk=!0,_.swapW=m,_.swapH=a,_.swapDpr=l.dpr,_.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),_.validatedW=m,_.validatedH=a,_.firstValidated=!0,l.firstFrameSubmitted&&Bl(),il(),{status:"presented"}}function rs(e,i){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===i&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===i&&l.wgpuWin.swapDpr===l.dpr}function ls(e){return e&&!l.adSettling&&!l.videoPending()&&Sr<0&&!l.rendering&&l.refFrameName===null}function Wo(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing||Ql(l.wgpuWin))return!1;const e=l.canvas.width|0,i=l.canvas.height|0,r=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=r&&i<=r&&ls(rs(e,i))}function ta(e,i,r,s,n,o,m=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";Gl();const a=l.canvas.width|0,c=l.canvas.height|0;if(!(a>0&&c>0))return"deferred";const p=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(a>p||c>p)return Vr("wgpu-canvas-oversized:"+a+"x"+c,i,r,s,n,o);const v=rs(a,c),u=Ql(l.wgpuWin);let y=null;if(e){if(!l.lastKept)return"deferred";r=l.lastN,s=l.lastR,n=l.lastG,o=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,!u&&ls(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,Zr(),Ts(),"quiet";const _=u?null:Io(i,r,s,n,o,m,a,c);if(_&&_.status!==null)return _.status;const x=r*F;if(t.instShadowF32Gen=-1,_)!_.copiedF32&&_.diff.first<x&&((_.diff.last+1-_.diff.first)*10<x*6?l.f32.set(i.subarray(_.diff.first,_.diff.last+1),_.diff.first):l.f32.set(i.subarray(0,x),0)),y={first:_.diff.first,last:_.diff.last,sentinelDirty:_.sentinelDirty};else if(l.f32.length<x+F&&(l.f32=new Float32Array(x*2+F)),typeof i.subarray=="function")l.f32.set(i.subarray(0,x),0);else for(let H=0;H<x;H++)l.f32[H]=i[H];l.f32Gen++,l.f32.fill(0,x,x+F),l.f32[x]=-16,l.f32[x+1]=-16,l.f32[x+2]=l.cssW+32,l.f32[x+3]=l.cssH+32,l.f32[x+8]=s,l.f32[x+9]=n,l.f32[x+10]=o,l.f32[x+11]=1,l.f32[x+16]=-1e9,l.f32[x+17]=-1e9,l.f32[x+18]=1e9,l.f32[x+19]=1e9,l.lastN=r,l.lastR=s,l.lastG=n,l.lastB=o,l.lastKept=!0}if(u){l.dirtyWhole=!0,Xi(),l.wgpuWin.blPyCache=null;for(const _ of l.adSlots)_.overFills&&(_.overFills=_.active=!1,_.settleLeft=0);for(const _ of l.veil.slots)_.overFills&&(_.overFills=!1,_.isNew=!0)}return Js(r,()=>No(e,i,r,s,n,o,m,a,c,v,y))}function No(e,i,r,s,n,o,m,a,c,p,v=null){Gl();const u=Eo(l.f32,r,T,1,!0);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(u.unsupKind>=0)return Vr("wgpu-unsupported-kind:"+u.unsupKind,i,r,s,n,o);if(!u.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=Zr(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,nl.size!==0&&(v=null),u.hasVeil&&(ha(r,l.adFrameSerial),v=null);let y=l.shiftHas;l.shiftHas=!1;const _=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===a&&l.wgpuWin.cv.h===c&&l.wgpuWin.cvDpr===l.dpr),x=!l.dirtyTold||l.dirtyWhole||l.missing,H=x||!_;H&&(y=!1),y&&(!_||ba())&&(y=!1,l.dirtyWhole=!0);const M=!H&&!l.dirtyWhole&&l.adSettling,N=l.dirty.length,G=M?[]:null;if(M){for(let R=0;R<Yt;R++){const w=l.adSlots[R];w.active&&w.settleLeft>0&&l.dirty.push([w.cx-w.hx-4,w.cy-w.hy-4,w.hx*2+8,w.hy*2+8])}for(const R of l.veil.slots)R.who!==0&&R.settleLeft>0&&l.dirty.push([R.cx-R.hx-2,R.cy-R.hy-2,R.hx*2+4,R.hy*2+4])}const U=H||l.dirtyWhole,b=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==a||l.wgpuWin.validatedH!==c)&&typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";let g=!1;const O=t.gen,S=l.wgpuWin,B=l.winActive,C=!m&&U&&x&&!y&&!l.rendering&&l.refFrameName===null&&!u.hasGlass;let A=null,j=U,E=null;const $=u.hasGlass||u.hasVeil?{adCur:S.adCur||0,veilCur:S.veilCur||0,adSlots:l.adSlots.map(R=>({...R})),veilSlots:l.veil.slots.map(R=>({...R}))}:null,ae=()=>{if($){S.adTex&&(S.adCur=$.adCur),S.veilTex&&(S.veilCur=$.veilCur);for(let R=0;R<l.adSlots.length;R++)Object.assign(l.adSlots[R],$.adSlots[R]);for(let R=0;R<l.veil.slots.length;R++)Object.assign(l.veil.slots[R],$.veilSlots[R])}};try{b&&(d.pushErrorScope("validation"),d.pushErrorScope("out-of-memory"),d.pushErrorScope("internal"),g=!0);let R=null,w=null;if(C)R=S.ctx.getCurrentTexture(),w=R.createView();else if(!_o(S,a,c,y||!!(S.cv&&S.cv.ride)))throw new Error("canvas texture allocation failed");l.curW=a,l.curH=c,l.curScale=l.dpr,l.donorPlanReady=!1,u.hasGlass?tl(r,a/l.dpr,c/l.dpr,l.dpr):l.donorPlanReady=!0,ji.clear(),$i.clear(),qi.clear();let L=C?null:Bs(!U&&S.cvOk,G,N),D=null;L&&(y||S.cv.ride)&&(D=Ws(S.cv.ride,y,L),L=D&&D.parts),C||(S.cv.ride=null);let X=!!D&&y&&!u.hasGlass&&!u.hasBlurLayer&&!u.hasLens&&!u.hasVeil&&!m&&Sr<0&&Ns(D,L);L&&L.length>0&&u.hasGlass&&ks(L,r,r>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,s,n,o,1,1],qi,G,(P,q,se)=>Za(S,P,q,se)),C&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let ee=L?L.map(([P,q,se,$e])=>[P,c-(q+$e),se,$e]):null,oe=Math.max(1,ee?ee.length:1);const ge=P=>{const q=r+1+(u.blurPops+u.glassFills)*P,se=(u.runCount+u.bandable*2+u.blurPops+(u.hasGlass?u.adaptiveNonGlass*2+u.glassCaptures*4:0)+16)*P,$e=(u.glassCaptures*14+u.blurPops*8+u.lensCount*6+16)*P,je=((Yt*2+Pi)*Math.max(1,u.glassCaptures)+16)*P,tt=(u.glassCaptures+u.blurPops+8)*P,Ae=t.blurCsReady?(u.glassCaptures*8+u.blurPops*6+u.lensCount*4+8)*P:0;return Wa(q)&&Al(se)&&Yl($e)&&Xl(je)&&Wr(tt)>0&&(Ae===0||Hl(Ae)>0)};if(!ge(oe)&&(oe>1&&(ee=null,oe=1,y=!1,ji.clear(),$i.clear(),qi.clear()),!ge(oe)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&Ji()&&!ee&&!u.hasGlass&&!u.hasBlurLayer&&!u.hasLens&&!u.hasVeil&&r>=ar&&jl(r,Math.ceil(r/ol)+16,Math.max(16,Math.ceil(r/ar)+16)),l.drewMissing=!1,l.glassDrawn=!1;let ce=null,Z=null,ie=!1,Ee=null,le=null;for(let P=0;P<2;P++){ce=d.createCommandEncoder(),Ee=[],le=[];let q=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(A=t.pendingMipmaps.splice(0),nr(t,ce,A,Ee,le),le.length>0)){q=new Set;for(let Ie=0;Ie<le.length;Ie++)q.add(le[Ie].tex)}Z={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},ie=!1,D&&S.cvOk&&ee&&S.cv2&&(X&&!R&&(R=S.ctx.getCurrentTexture(),w=R.createView()),xo(ce,Z,S.cv.view,X?w:S.cv2.view,a,c,ee,D)&&(ie=!0)),X=X&&ie;const se=C||X,$e=se?R:ie?S.cv2.tex:S.cv.tex,je=se?w:ie?S.cv2.view:S.cv.view,tt=!ee||D&&!ie?null:ee;j=!tt,tt||(ji.clear(),$i.clear(),qi.clear());const Ae=es(ce,Z,S,$e,je,T,a,c,l.dpr,l.f32,r,s,n,o,tt,1,!1,u.hasGlass,q,u.hasBlurLayer,u.hasLens,!!D,u.hasVeil,u.runs,u.runsMeta,!0,!0);if(Ae!==1&&(Xi(),S.blPyCache=null),Ae===0)return ae(),A&&(t.pendingMipmaps.unshift(...A),A=null,Lr(t)),wi(Z,!1),g&&(g=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,S.cvOk=!1,S.swapOk=!1,"deferred";if(Ae===-1)throw ae(),wi(Z,!1),new Error("UBO buffer limit exceeded");if(!se&&(R||(R=S.ctx.getCurrentTexture()),Nr(ce,Z,(ie?S.cv2:S.cv).view,R.createView(),T,a,c,0,0)<0))throw ae(),wi(Z,!1),new Error("UBO buffer limit exceeded");if(Z.grew){if(Xi(),S.blPyCache=null,ji.clear(),$i.clear(),qi.clear(),ae(),l.drewMissing=!1,l.glassDrawn=!1,ee&&(ee=null,y=!1,t.cullCsReady&&Ji()&&!u.hasGlass&&!u.hasBlurLayer&&!u.hasLens&&!u.hasVeil&&r>=ar&&jl(r,Math.ceil(r/ol)+16,Math.max(16,Math.ceil(r/ar)+16))),A&&(t.pendingMipmaps.unshift(...A),A=null),wi(Z,!1),P===1)throw new Error("UBO buffer limit exceeded");continue}break}if(X)S.cv.ride=D;else if(ie){const P=S.cv;S.cv=S.cv2,S.cv2=P}const ue=(r+1)*F,V=Ji();if(!V||Z.compInsts.length>0){ve.writeBuffer(t.instBuf,0,l.f32.subarray(0,ue));for(let P=0;P<Z.compInsts.length;P++)ve.writeBuffer(t.instBuf,(r+1+P)*F*4,Z.compInsts[P]);Qi(t)}else{const P=new Uint32Array(l.f32.buffer,l.f32.byteOffset,ue);if(t.instShadowValid&&t.instShadowWin===S&&t.instShadowN===r&&t.instShadowU32&&t.instShadowU32.length>=ue&&t.instShadowI32){const q=t.instShadowU32;let se,$e;if(v){const je=r*F;se=v.first,$e=v.last;for(let tt=je;tt<ue;tt++)P[tt]!==q[tt]&&($e<0&&(se=tt),$e=tt);se>=je&&$e<0&&(se=ue)}else{const je=new Int32Array(l.f32.buffer,l.f32.byteOffset,ue),tt=El(je,t.instShadowI32,ue);se=tt.first,$e=tt.last}if(se<ue){const je=$e+1-se;je*10<ue*6?(q.set(P.subarray(se,$e+1),se),ve.writeBuffer(t.instBuf,se*4,P,se,je)):(q.set(P,0),ve.writeBuffer(t.instBuf,0,P,0,ue))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<ue){let q=t.instShadowU32?t.instShadowU32.length:4096*F;for(;q<ue;)q*=2;t.instShadowU32=new Uint32Array(q),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(P,0),t.instShadowN=r,t.instShadowWin=S,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,ve.writeBuffer(t.instBuf,0,P,0,ue)}}if(Z.uboCursor>0){const P=Z.uboCursor*t.uboFloats;if(!V)ve.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,P)),Zi(t);else{const q=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,P);ts(q,P,S)}}if(Z.postCursor>0&&ve.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,Z.postCursor*t.postUboFloats)),Z.adCursor>0&&ve.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,Z.adCursor*t.adUboFloats)),Z.blitCursor>0&&ve.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,Z.blitCursor*t.blitUboFloats)),Z.blurCsCursor>0&&t.blurCsUboBuf&&ve.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,Z.blurCsCursor*t.blurCsUboFloats)),Z.cullCursor>0&&t.cullUboBuf){const P=Z.cullCursor*t.cullUboFloats,q=t.cullUboU32.subarray(0,P);V?is(q,P,S):(ve.writeBuffer(t.cullUboBuf,0,q),er(t))}ve.submit([ce.finish()]),E=Z.glassMissing||null,A=null,le&&le.length>0&&sr(t,le),Ee&&Ee.length>0&&jt(t,Ee),wi(Z,!0)}catch(R){return ae(),Qi(t),Zi(t),er(t),S&&(S.solidBundle=null,S.blPyCache=null),A&&(jt(t,A),A=null),g&&(g=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),_e.log("invar webgpu present error: "+R),Vr("wgpu-present-error",i||l.f32,r,s,n,o)}finally{ji.clear(),$i.clear(),qi.clear()}if(M&&!j){for(let R=0;R<Yt;R++){const w=l.adSlots[R];w.active&&w.settleLeft>0&&w.seenSerial!==l.adFrameSerial&&(w.active=!1,w.settleLeft=0,w.lastBd=null,w.lastKey=null)}for(const R of l.veil.slots)R.who!==0&&R.settleLeft>0&&R.updated!==l.adFrameSerial&&(R.who=0,R.settleLeft=0)}if(oa(j,l.adFrameSerial),l.missing=l.drewMissing,E){if(!j&&S.glassMissing)for(const R of S.glassMissing)E.add(R);S.glassMissing=E;for(let R=0;R<Yt;R++){const w=l.adSlots[R],L=$.adSlots[R];w.overFills=w.active&&(!L.active||!!L.overFills)}for(let R=0;R<Pi;R++){const w=l.veil.slots[R],L=$.veilSlots[R];w.overFills=L.who!==0&&(L.isNew||!!L.overFills)}}else if(j&&S.glassMissing){S.glassMissing=null;for(const R of l.adSlots)R.overFills=!1;for(const R of l.veil.slots)R.overFills=!1}if(C?(S.swapOk=!l.missing,S.swapW=a,S.swapH=c,S.swapDpr=l.dpr,S.cvOk=!1):(S.cvOk=!l.missing,S.cvDpr=l.dpr,S.swapOk=!1),B===0&&(l.firstFrameSubmitted=!0),g){g=!1;const R=l.refFrameName;R!==null&&(l.refFrameName=null);const w=Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]),L=R!==null?ml(S.cv.tex,a,c,T==="bgra8unorm",!1,S.cv.view,T):null;let D=!1;const X=()=>S.destroyed||B!==0&&(!$t[B]||$t[B].closed||$t[B].closing||$t[B].wgpuWin!==S),ee=ce=>{L&&L.catch(()=>{}),!(X()||l.stopped||t.lost||l.deviceGen!==O||l.activeBackendKind!=="webgpu")&&(R!==null&&l.refFrameName===null&&(l.refFrameName=R),si(0,()=>Ht(ce,!0)))};S.frameScopeTimers||(S.frameScopeTimers=new Set),S.deviceFrameScopeTimers=t.frameScopeTimers;let oe=setTimeout(()=>{if(t.frameScopeTimers.delete(oe),S.frameScopeTimers&&S.frameScopeTimers.delete(oe),oe=0,!D){if(D=!0,X()){L&&L.catch(()=>{});return}_e.log("invar webgpu frame scope timed out"),ee("wgpu-frame-scope-timeout")}},Er());t.frameScopeTimers.add(oe),S.frameScopeTimers.add(oe);const ge=()=>{if(oe){const ce=oe;oe=0;const Z=t.frameScopeTimers.delete(ce),ie=S.frameScopeTimers?S.frameScopeTimers.delete(ce):!1;(Z||ie)&&clearTimeout(ce)}};return w.then(ce=>{if(D){L&&L.catch(()=>{});return}if(D=!0,ge(),X()||l.stopped||t.lost||l.deviceGen!==O||l.activeBackendKind!=="webgpu"){L&&L.catch(()=>{});return}const Z=ce.find(Boolean);if(Z){_e.log("invar webgpu frame scope error: "+(Z.message||Z)),ee("wgpu-canvas-error");return}S.validatedW=a,S.validatedH=c,S.firstValidated=!0,l.firstFrameSubmitted&&Bl(),si(B,()=>{X()||l.stopped||t.lost||l.deviceGen!==O||l.activeBackendKind!=="webgpu"||(il(),L&&L.then(ie=>{!ie||l.deviceGen!==O||l.stopped||X()||Qs(R,ie)}).catch(()=>{}),B===0&&Sr>=0&&_e.requestFrame())})},ce=>{if(D){L&&L.catch(()=>{});return}if(D=!0,ge(),X()){L&&L.catch(()=>{});return}_e.log("invar webgpu frame scope rejected: "+ce),ee("wgpu-scope-rejected")}),"pending-scope"}return S.validatedW=a,S.validatedH=c,S.firstValidated=!0,l.firstFrameSubmitted&&Bl(),il(),"presented"}function Bo(e,i,r,s,n){return ta(!1,e,i,r,s,n)}function Vo(){return ta(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function Ko(e,i,r,s,n,o){if(t.lost||e<=0||i<=0||r<=0||!(s>0)||o<0)return 0;Gl();const m=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>m||r>m)return 0;const a=wt+e;let c=0,p=0,v=0,u=0;for(let V=0;V<o;V++){const P=V*F,q=Math.round(n[P+5]);if(q!==12&&!fl.has(q))return 0;const se=n[P+20]|0;if(se===a)return 0;se<0&&se!==u?(p++,u=se):se>=0&&sl(q)&&(u=0),q===15&&c++,q===8&&v++}if(!Wa(o+1+c))return 0;const y=o*2+c+16,_=p*14+c*8+v*6+16,x=(Yt*2+Pi)*Math.max(1,p)+16,H=p+c+8,M=t.blurCsReady?p*8+c*6+v*4+8:0;if(!Al(y)||!Yl(_)||!Xl(x)||Wr(H)===0||M>0&&Hl(M)===0)return 0;const N=Wt.get(e);let G=N,U=null;if(!G||G.w!==i||G.h!==r||!G.wgpuTex||G.isF16||G.mipmaps)try{U=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:St|vt|Dt|zt});const V=U.createView();G={tex:null,fb:null,wgpuTex:U,wgpuView:V,wgpuRenderView:V,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(U)try{U.destroy()}catch{}return 0}const k=o*F,b=new Float32Array(k+F);if(k>0)if(typeof n.subarray=="function")b.set(n.subarray(0,k),0);else for(let V=0;V<k;V++)b[V]=n[V];const g=l.wgpuWin||{cv:null,cv2:null},O=l.f32,S=l.f32Gen,B=l.curW,C=l.curH,A=l.curScale,j=l.cutOn,E=rt.slice(),$=l.adMode,ae=l.donorPlanReady,R=Float32Array.from(Je),w=Float32Array.from(Be),L=Float32Array.from(ai),D=l.gn,X=l.gthrough,ee=l.adCurMask,oe=l.gadN,ge=e>=ms&&e<=ds&&i===l.canvas.width&&r===l.canvas.height&&s===l.dpr;let ce=0,Z=null,ie=null,Ee=null,le=null,ue=null;try{l.f32=b,l.f32Gen++,l.curW=i,l.curH=r,l.curScale=s,l.cutOn=!1,l.adMode=ge?0:-1,ge&&ha(o,l.adFrameSerial),l.donorPlanReady=!1,tl(o,i/s,r/s,s);for(let V=0;V<2;V++){Z=d.createCommandEncoder(),le=[],ue=[];let P=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(Ee=t.pendingMipmaps.splice(0),nr(t,Z,Ee,le,ue),ue.length>0)){P=new Set;for(let q=0;q<ue.length;q++)P.add(ue[q].tex)}if(ie={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},ce=es(Z,ie,g,G.wgpuTex,G.wgpuRenderView||G.wgpuView,"rgba8unorm",i,r,s,b,o,0,0,0,null,0,!0,!0,P,!1,!1,!1,!1,null,null,!1,!1),ce===1&&ie.grew){if(Xi(),g.blPyCache=null,Ee&&(t.pendingMipmaps.unshift(...Ee),Ee=null),wi(ie,!1),V===1){ce=-1;break}continue}break}}catch(V){_e.log("invar webgpu layerRender encode error: "+V),ce=-1}finally{l.f32=O,l.f32Gen=S,l.curW=B,l.curH=C,l.curScale=A,l.cutOn=j;for(let V=0;V<4;V++)rt[V]=E[V];l.adMode=$,l.donorPlanReady=ae,Je.set(R),Be.set(w),ai.set(L),l.gn=D,l.gthrough=X,l.adCurMask=ee,l.gadN=oe}if(ce!==1){if(Ee&&(jt(t,Ee),Ee=null),Xi(),g.blPyCache=null,wi(ie,!1),U)try{U.destroy()}catch{}return 0}try{Qi(t),Zi(t),er(t),ve.writeBuffer(t.instBuf,0,b.subarray(0,(o+1)*F));for(let V=0;V<ie.compInsts.length;V++)ve.writeBuffer(t.instBuf,(o+1+V)*F*4,ie.compInsts[V]);ie.uboCursor>0&&ve.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,ie.uboCursor*t.uboFloats)),ie.postCursor>0&&ve.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,ie.postCursor*t.postUboFloats)),ie.adCursor>0&&ve.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,ie.adCursor*t.adUboFloats)),ie.blitCursor>0&&ve.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,ie.blitCursor*t.blitUboFloats)),ie.blurCsCursor>0&&t.blurCsUboBuf&&ve.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,ie.blurCsCursor*t.blurCsUboFloats)),ie.cullCursor>0&&t.cullUboBuf&&ve.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,ie.cullCursor*t.cullUboFloats)),ve.submit([Z.finish()])}catch(V){if(Ee&&(jt(t,Ee),Ee=null),Xi(),g.blPyCache=null,wi(ie,!1),U)try{U.destroy()}catch{}return _e.log("invar webgpu layerRender submit error: "+V),0}if(Ee=null,ue&&ue.length>0&&sr(t,ue),le&&le.length>0&&jt(t,le),wi(ie,!0),U){if(N&&N.wgpuTex){t.cancelPendingMipmap(N.wgpuTex);try{N.wgpuTex.destroy()}catch{}}Wt.set(e,G)}return G.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,kr(wt+e),Cr(wt+e),Li(!0),1}function Yo(e,i,r,s,n,o,m,a,c,p){if(t.lost||e<=0||i<=0||r<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>v||r>v||o<0||a<0||p<0||o>0&&(!n||n.length<o*4)||a>0&&(!m||m.length<a)||p>0&&(!c||c.length<p*24))return 0;const u=wt+e;for(let U=0;U<p;U++){const k=U*24,b=Ai(c[k]),g=Ai(c[k+1]),O=Ai(c[k+2]),S=Ai(c[k+3]),B=Ai(c[k+4]),C=Ai(c[k+5]),A=Ai(c[k+6]);if(b===null||g===null||O===null||S===null||B===null||C===null||A===null||S===u||B===u||C<0||C>6||A<0||A>2||g<3||b<0||g>a-b||O<0||O>=o)return 0;const j=o-O;for(let E=0;E<g;E++){const $=m[b+E];if($<0||$>=j)return 0}}let y=Wt.get(e),_=y;if(_&&_.isF16||p>0&&!Co(p))return 0;let x=!1;if(!_||_.w!==i||_.h!==r||!_.wgpuTex){x=!0;let U=null;try{U=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:St|vt|Dt|zt})}catch{if(U)try{U.destroy()}catch{}return 0}if(y&&y.wgpuTex){t.cancelPendingMipmap(y.wgpuTex);try{y.wgpuTex.destroy()}catch{}}const k=U.createView();_={tex:null,fb:null,wgpuTex:U,wgpuView:k,wgpuRenderView:k,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Wt.set(e,_)}const H=d.createCommandEncoder();let M=null;const N=[],G=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(M=t.pendingMipmaps.splice(0),nr(t,H,M,N,G));try{const U=H.beginRenderPass({colorAttachments:[{view:_.wgpuRenderView||_.wgpuView,loadOp:s||x?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(U.setViewport(0,0,i,r,0,1),U.setScissorRect(0,0,i,r),p>0&&o>0&&a>0&&n&&m){const k=Math.max(16,Math.ceil(o*16/4)*4);if(!t.meshVbo||t.meshVboBytes<k){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(k,4096),t.meshVbo=d.createBuffer({size:t.meshVboBytes,usage:32|st})}const b=Math.max(4,Math.ceil(a*4/4)*4);if(!t.meshIbo||t.meshIboBytes<b){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(b,4096),t.meshIbo=d.createBuffer({size:t.meshIboBytes,usage:16|st})}const g=n instanceof Float32Array?n.subarray(0,o*4):Float32Array.from(n.slice(0,o*4)),O=m instanceof Uint32Array?m.subarray(0,a):Uint32Array.from(m.slice(0,a));ve.writeBuffer(t.meshVbo,0,g),ve.writeBuffer(t.meshIbo,0,O),U.setVertexBuffer(0,t.meshVbo),U.setIndexBuffer(t.meshIbo,"uint32");let S=-1;for(let B=0;B<p;B++){const C=B*24,A=c[C]|0,j=c[C+1]|0,E=c[C+2]|0,$=c[C+3]|0,ae=c[C+4]|0,R=c[C+5]|0,w=B*t.meshUboFloats,L=t.meshUboCpu;L[w+0]=c[C+8],L[w+1]=c[C+9],L[w+2]=c[C+10],L[w+3]=c[C+11],L[w+4]=c[C+12],L[w+5]=c[C+13],L[w+6]=c[C+14],L[w+7]=c[C+15],L[w+8]=c[C+16],L[w+9]=c[C+17],L[w+10]=c[C+18],L[w+11]=c[C+19],L[w+12]=c[C+20],L[w+13]=c[C+21],L[w+14]=c[C+22],L[w+15]=c[C+7],L[w+16]=c[C+6],L[w+17]=$>0?1:0,L[w+18]=0,L[w+19]=0,L[w+20]=0,L[w+21]=0,L[w+22]=0,L[w+23]=0,R!==S&&(U.setPipeline(Mo(R)),S=R);const D=$>0?vi($):null,X=ae>0?vi(ae):null,ee=d.createBindGroup({layout:kl,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:D&&D.wgpuView?D.wgpuView:t.standView},{binding:2,resource:X&&X.wgpuView?X.wgpuView:t.standView},{binding:3,resource:ui}]});U.setBindGroup(0,ee,[B*t.meshUboStride]),U.drawIndexed(j,1,A,E,0)}ve.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,p*t.meshUboFloats))}U.end(),ve.submit([H.finish()]),M=null,G.length>0&&sr(t,G),N.length>0&&jt(t,N)}catch(U){return M&&(jt(t,M),M=null),_e.log("invar webgpu meshDrawBatch error: "+U),0}return _.mipmaps&&_.mips>1&&or(_.wgpuTex,i,r,_.mips,"rgba8unorm"),_.gamutP3=void 0,kr(wt+e),Cr(wt+e),Li(!0),1}function Ho(e,i,r,s){if(t.lost||e<=0||i<=0||r<=0||i>16384||r>16384||!s)return 0;const n=i*r*4;if(s.byteLength<n)return 0;const o=Wt.get(e);if(o&&o.isF16)return 0;const m=s.byteLength===n?s:s.subarray(0,n),a={bytesPerRow:i*4,rowsPerImage:r};let c=o;if(!c||c.w!==i||c.h!==r||!c.wgpuTex){const p=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(i>p||r>p)return 0;let v=null,u=null;try{v=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:St|vt|Dt|zt}),u=v.createView(),ve.writeTexture({texture:v,mipLevel:0},m,a,[i,r,1])}catch(y){if(_e.log("invar webgpu layerUploadRgba error: "+y),v)try{v.destroy()}catch{}return 0}if(o&&o.wgpuTex){t.cancelPendingMipmap(o.wgpuTex);try{o.wgpuTex.destroy()}catch{}}c={tex:null,fb:null,wgpuTex:v,wgpuView:u,wgpuRenderView:u,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Wt.set(e,c)}else{try{ve.writeTexture({texture:c.wgpuTex,mipLevel:0},m,a,[i,r,1])}catch(p){return _e.log("invar webgpu layerUploadRgba error: "+p),0}c.mipmaps&&c.mips>1&&or(c.wgpuTex,i,r,c.mips,"rgba8unorm")}return c.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,kr(wt+e),Cr(wt+e),Li(!0),1}const $o=`diagnostic(off, derivative_uniformity);
struct InvarShaderU { d: array<vec4<f32>, 16>, res: vec4<f32> }
@group(0) @binding(0) var<uniform> invar_ub: InvarShaderU;
@group(0) @binding(1) var invar_t0: texture_2d<f32>;
@group(0) @binding(2) var invar_t1: texture_2d<f32>;
@group(0) @binding(3) var invar_t2: texture_2d<f32>;
@group(0) @binding(4) var invar_t3: texture_2d<f32>;
@group(0) @binding(5) var invar_smp: sampler;
var<private> invar_res: vec2<f32>;
fn invar_u(i: i32) -> vec4<f32> { return invar_ub.d[clamp(i, 0, 15)]; }
fn invar_tex0(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t0, invar_smp, uv, 0.0); }
fn invar_tex0_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t0, invar_smp, uv, lod); }
fn invar_tex1(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t1, invar_smp, uv, 0.0); }
fn invar_tex1_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t1, invar_smp, uv, lod); }
fn invar_tex2(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t2, invar_smp, uv, 0.0); }
fn invar_tex2_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t2, invar_smp, uv, lod); }
fn invar_tex3(uv: vec2<f32>) -> vec4<f32> { return textureSampleLevel(invar_t3, invar_smp, uv, 0.0); }
fn invar_tex3_lod(uv: vec2<f32>, lod: f32) -> vec4<f32> { return textureSampleLevel(invar_t3, invar_smp, uv, lod); }
`,jo=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,Kr=272;let Yr=null,as=null;const xr=new Float32Array(Kr/4);function ss(e,i,r){i.failed||(i.failed=!0,!(l.stopped||t.lost||l.deviceGen!==i.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==i||wr&&wr.get(e.id)!==e||(_e.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+r),si(0,()=>Ht("wgpu-custom-shader",!0)))))}const ns=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";function ia(){ns&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"))}function Hr(e,i,r){ns&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(s=>{const n=s.find(Boolean);n&&ss(e,i,r+": "+(n.message||n))},()=>{})}function ra(e,i){let r=e.wgpu;if(!r||r.st!==t){Yr||(Yr=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:Kr}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),as=d.createPipelineLayout({bindGroupLayouts:[Yr]})),r={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=r,ia();try{r.mod=d.createShaderModule({label:"invar-custom-"+e.id,code:$o+e.wgsl+jo}),r.ubuf=d.createBuffer({size:Kr,usage:Et|st})}finally{Hr(e,r,"module")}typeof r.mod.getCompilationInfo=="function"&&r.mod.getCompilationInfo().then(n=>{const o=n&&Array.isArray(n.messages)?n.messages.filter(m=>m&&m.type==="error"):[];o.length>0&&ss(e,r,o.map(m=>`${m.lineNum}:${m.linePos} ${m.message}`).join("; "))},()=>{})}if(r.failed)return null;let s=r.pipes.get(i);if(!s){ia();try{s=d.createRenderPipeline({label:"invar-custom-"+e.id+":"+i,layout:as,vertex:{module:r.mod,entryPoint:"invar_custom_vs"},fragment:{module:r.mod,entryPoint:"invar_custom_fs",targets:[{format:i}]},primitive:{topology:"triangle-list"}})}finally{Hr(e,r,"pipeline "+i)}r.pipes.set(i,s)}return s}function Xo(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!ra(e,"rgba8unorm")}catch(i){if(_e.log("invar webgpu custom shader create error: "+i),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function Jo(e){const i=e&&e.wgpu;if(i&&(e.wgpu=null,i.ubuf&&i.st===t))try{i.ubuf.destroy()}catch{}}function Qo(e,i,r,s,n,o,m,a,c){if(t.lost||!e||!e.wgsl||i<=0||r<=0||s<=0)return 0;const p=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>p||s>p)return 0;const v=Math.min(4,Math.max(0,a|0)),u=wt+i;for(let B=0;B<v;B++){const C=m[B]|0;if(C===u)return 0;if(C>=wt){const A=Wt.get(C-wt);if(!A||!A.wgpuTex)return 0}}const y=(c&1)!==0&&t.customF16Ok!==!1,_=(c&2)!==0;let x;try{x=ra(e,y?"rgba16float":"rgba8unorm")}catch(B){return _e.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+B),Ht("wgpu-custom-shader",!0,!0)?-1:0}if(!x)return 0;const H=Wt.get(i);let M=H;if(!M||M.w!==r||M.h!==s||!M.wgpuTex||!!M.isF16!==y||!!M.mipmaps!==_){const B=_?ll(r,s):1,C=St|vt|Dt|zt;let A=null,j=y;if(j)try{A=d.createTexture({size:[r,s,1],mipLevelCount:B,format:"rgba16float",usage:C})}catch{A=null,t.customF16Ok=!1,j=!1}if(!A)try{A=d.createTexture({size:[r,s,1],mipLevelCount:B,format:"rgba8unorm",usage:C})}catch{return 0}if(H&&H.wgpuTex){t.cancelPendingMipmap(H.wgpuTex);try{H.wgpuTex.destroy()}catch{}}const E=A.createView();M={tex:null,fb:null,wgpuTex:A,wgpuView:E,wgpuRenderView:B>1?A.createView({baseMipLevel:0,mipLevelCount:1}):E,w:r,h:s,isF16:j,mipmaps:_,mips:B,layerGen:++l.wgpuLayerGen},Wt.set(i,M)}const N=M.isF16?"rgba16float":"rgba8unorm";if(N!==(y?"rgba16float":"rgba8unorm")){try{x=ra(e,N)}catch(B){return _e.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+B),Ht("wgpu-custom-shader",!0,!0)?-1:0}if(!x)return 0}const G=e.wgpu;xr.fill(0);const U=Math.min(64,Math.max(0,o|0));for(let B=0;B<U;B++)xr[B]=n[B];xr[64]=r,xr[65]=s;const k=d.createCommandEncoder();let b=null;const g=[],O=[];let S=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(b=t.pendingMipmaps.splice(0),nr(t,k,b,g,O),O.length>0&&(S=new Set(O.map(B=>B.tex)))),ia();try{const B=[t.standView,t.standView,t.standView,t.standView];for(let j=0;j<v;j++){const E=m[j]|0;if(E<=0)continue;const $=mr(vi(E),1,S);$&&$.view&&(B[j]=$.view)}const C=d.createBindGroup({layout:Yr,entries:[{binding:0,resource:{buffer:G.ubuf,offset:0,size:Kr}},{binding:1,resource:B[0]},{binding:2,resource:B[1]},{binding:3,resource:B[2]},{binding:4,resource:B[3]},{binding:5,resource:ui}]});ve.writeBuffer(G.ubuf,0,xr);const A=k.beginRenderPass({colorAttachments:[{view:M.wgpuRenderView||M.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});A.setPipeline(x),A.setBindGroup(0,C),A.draw(3,1,0,0),A.end(),ve.submit([k.finish()]),b=null}catch(B){return b&&jt(t,b),_e.log("invar webgpu custom shader run error: "+B),Hr(e,G,"run"),0}return Hr(e,G,"run"),O.length>0&&sr(t,O),g.length>0&&jt(t,g),M.mipmaps&&M.mips>1&&or(M.wgpuTex,r,s,M.mips,N),M.gamutP3=void 0,kr(u),Cr(u),Li(!0),1}function Zo(){try{const e=h&&h.info;if(e){const i=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(i.length)return"WebGPU ("+i.join(" / ")+")"}}catch{}return"WebGPU"}const os={kind:"webgpu",state:t,info:Zo,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,i=l.winActive;if(!e)return null;const r=l.canvas.width|0,s=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&!e.cv.ride&&e.cv.w===r&&e.cv.h===s&&e.cvDpr===l.dpr)&&l.lastKept&&ta(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.ride||e.cv.w!==r||e.cv.h!==s||e.cvDpr!==l.dpr)return null;const o=await ml(e.cv.tex,e.cv.w,e.cv.h,T==="bgra8unorm",!1,e.cv.view,T);return!o||i!==0&&(!$t[i]||$t[i].closed||$t[i].wgpuWin!==e)||i===0&&($t[0]?$t[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:o},drive:e=>e===11?l.contextAnew:!1,present:Bo,canPresentQuiet:Wo,presentFromCache:Vo,renderDirty:js,renderScrollShift:Xs,glassLightAngle:$s,isLost:()=>t.lost,warmCorePipelines:vo,layerRender:Ko,meshDrawBatch:Yo,layerUploadRgba:Ho,shaderCreate:Xo,shaderRun:Qo,shaderDestroy:Jo};return t.backend=os,os}function Dn(f,h,d,K,T,Y){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(f,h,d,K,T,Y):0}async function qn(f){const h=f|0,d=Wt.get(h);if(!d||!d.wgpuTex||!(d.w>0&&d.h>0))return null;const K=d.layerGen,T=await ml(d.wgpuTex,d.w,d.h,!1,!!d.isF16);if(!T)return null;const Y=Wt.get(h);return!Y||Y!==d||Y.layerGen!==K?null:T}function An(f){if(!As())return!1;const h=l.wgpuState.device,d=l.deviceGen,K=typeof h.pushErrorScope=="function"&&typeof h.popErrorScope=="function";let T=!1;try{const Y=f.canvas.getContext("webgpu");if(!Y)return!1;if(K&&(h.pushErrorScope("validation"),h.pushErrorScope("out-of-memory"),h.pushErrorScope("internal"),T=!0),Y.configure({device:h,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:St}),l.wgpuWin={ctx:Y,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},f.wgpuWin=l.wgpuWin,T){T=!1;const ye=de=>{if(!(l.stopped||l.deviceGen!==d||f.closed||f.closing)){_e.log(de),Es(f,!0);try{f.win.close()}catch{}}};Promise.all([h.popErrorScope(),h.popErrorScope(),h.popErrorScope()]).then(de=>{const et=de.find(Boolean);et&&ye("invar webgpu popup configure scope error: "+(et.message||et))},de=>{ye("invar webgpu popup configure scope rejected: "+de)})}return typeof l.applyCurrentWinColorGamut=="function"&&l.applyCurrentWinColorGamut(),!0}catch{return T&&Promise.all([h.popErrorScope(),h.popErrorScope(),h.popErrorScope()]).catch(()=>{}),!1}}async function Fn(f){try{const h=f.createShaderModule({label:"invar-basic",code:hn});if(h&&typeof h.getCompilationInfo=="function"){const d=await h.getCompilationInfo();if(d&&Array.isArray(d.messages)&&d.messages.some(K=>K&&K.type==="error")){const K=d.messages.filter(T=>T&&T.type==="error").map(T=>`${T.lineNum}:${T.linePos} ${T.message}`).join("; ");return _e.log("invar webgpu invar-basic compile error: "+K),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:h}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:Fn,createWebGPUBackend:Un,destroyWgpuWin:dl,destroyWgpuDevice:kn,wgpuUploadRgbaTexture:Cn,wgpuUploadBitmapTexture:Pn,wgpuUploadStream:Ln,wgpuPutGlyph:Tn,wgpuAtlasPut:zn,wgpuAtlasResizePages:Mn,wgpuLayerRender:Dn,wgpuLayerReadRgbaAsync:qn,wgpuSetupPopupWindow:An}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(3,aa):globalThis.__invarPendingWebGPU={abi:3,factory:aa})})();
