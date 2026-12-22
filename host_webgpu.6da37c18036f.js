(()=>{"use strict";function $l(l){const{AD_MAX:Xt,AD_PEAK_W:Br,ATLAS:ot,BLUR_LAYERS:Xl,FRAME_SNAP_ID_MAX:is,FRAME_SNAP_ID_MIN:rs,GLASS_SLOTS:mr,H:fe,INST:q,LAYER_TEX:xt,MB_BLUR_2D_PX:ls,MB_BLUR_2D_SG:as,MB_BLUR_7X7_SG:ss,MB_WINS:ns,MB_X4_SG:vr,STREAM_TEX:oi,VEIL_MAX:Pi,VEIL_SETTLE_SEC:os,VEIL_TAU:cs,adAdvanceCurMask:us,adCollectAndMatch:fs,adFillUniforms:Wr,adFinalizeFrame:Jl,adNextDt:Nr,bandOut:Jt,bareTextBox:ps,blur2dLooks:ds,blurDownsamplePlan:Vr,blurParams:Ti,boxHits:Ql,captureKeys:Zl,closeGlassParts:ms,computeDonorPlan:Kr,customShaders:_r,cut:$e,damageBounds:zi,damageHits:Bi,damagePinnedSlots:Wi,destroyDeviceOnce:vs,donorEligTids:ea,fallbackToWebGL2:Et,finishPresent:Yr,frameBoxes:ta,frameIndex:ia,freeVideoPicture:_s,gadBox:xs,ggb:Qt,glassIdleTick:gs,gmap:Ke,grabLevels:ra,grabOf:bs,grabSame:hs,blurLayerBounds:ys,blurBitsShiftEq:ws,grabShiftSame:Ss,grad:la,gshape:aa,guvc:Ge,images:ks,inWin:Zt,invalidateWgpuSurfaces:hi,isSimpleRect:Wo,isWgpuActive:Cs,layers:Ft,liquidKindFor:Hr,mbBands:Ji,meshExactInt:Ri,mipCount:jr,outsideCut:Ls,plainBlurBits:Ps,progLevelPx:Ts,rememberCapture:$r,resetsGlassBinding:Xr,rtH:sa,rtScale:Mi,rtW:na,shiftStretched:oa,shotAt:ca,slotGone:zs,slotsForget:xr,slotsInvalidate:Qi,slotsInvalidateLayer:gr,streams:Rs,takeParts:Ms,texSourceOf:ci,underSame:Us,underShiftSame:Ds,underTake:qs,veilAssign:ua,views:Jr,webglBackend:As,webglGlassLightAngle:Fs,webglRenderDirty:Gs,webglRenderScrollShift:Os,wins:ei,withVideoPictures:Es,writeRefFrameDataUrl:Is}=l,Lt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,gt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,rt=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,br=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,ct=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Bs=32,Ws=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,Je=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,Rt=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Ui=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,Ns=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,Vs=typeof GPUMapMode<"u"?GPUMapMode.READ:1,Zi=1024,Qr=256,Ks=65536,Ys=8,Hs=64,js=1024*1024,fa=16384,$s=256,pa=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,Xs=o=>{if(!ArrayBuffer.isView(o))return"";if(pa)return pa.call(o)||"";const h=Object.prototype.toString.call(o);return h.startsWith("[object ")?h.slice(8,-1):""},Ni=()=>fe.env("INVAR_WEB_GPU_DRIVEN")!=="0";function Vi(o){o&&(o.instShadowValid=!1,o.instShadowN=-1,o.instShadowWin=null,o.instShadowF32Ref=null,o.instShadowF32Gen=-1)}function Ki(o){o&&(o.uboShadowValid=!1,o.uboShadowLen=0,o.uboShadowWin=null)}function Yi(o){o&&(o.cullUboShadowValid=!1,o.cullUboShadowLen=0,o.cullUboShadowWin=null)}const Js=[0,1,2,3,4,7,9,10,11,16,17,18],Zr=[0,1,2,3,4,11,16],el=new Set(Zr),Qs=[0,1,2,4,11,16],da=64,Hi=o=>o===-1||el.has(o),tl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),ma=8,il=`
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
`,Zs=`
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

${il}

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
`,en=`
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
`,tn=`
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
`,rn=`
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
`,ln=`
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
`,an=`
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
`,sn=`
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
`,nn=`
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

${il}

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
    let layer = max(floor(in.v_c2.y / ${ot}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${ot}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${ot}.0;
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
    if (kind == 3 && v_p.w > 0.0) {
      tc = vec4<f32>(mix(tc.rgb, vec3<f32>(dot(tc.rgb, vec3<f32>(0.2126, 0.7152, 0.0722))), v_p.w), tc.a);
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
      pic = vec4<f32>(mix(pic.rgb, vec3<f32>(dot(pic.rgb, vec3<f32>(0.2126, 0.7152, 0.0722))), v_p.w), pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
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
      o = vec4<f32>(col.rgb, 1.0) * (col.a * sa);
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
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
`,on=`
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
    o = vec4<f32>(0.0, 0.0, 0.0, a);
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
    let layer = max(floor(in.v_c2.y / ${ot}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${ot}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${ot}.0;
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
    if (kind == 3 && v_p.w > 0.0) {
      tc = vec4<f32>(mix(tc.rgb, vec3<f32>(dot(tc.rgb, vec3<f32>(0.2126, 0.7152, 0.0722))), v_p.w), tc.a);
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
    o = vec4<f32>(result * visA, clamp(visA * ga + extA, 0.0, 1.0));
    return o * cover;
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
      pic = vec4<f32>(mix(pic.rgb, vec3<f32>(dot(pic.rgb, vec3<f32>(0.2126, 0.7152, 0.0722))), v_p.w), pic.a);
    }
    o = pic * (col.a * edge);
    return o * cover;
  }

  if (ONE_KIND == 2) {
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
      o = vec4<f32>(col.rgb, 1.0) * (col.a * sa);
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
      o = vec4<f32>(col.rgb, 1.0) * (col.a * a_sh);
      return o * cover;
    }
    var a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
    if (in.v_c2.x > 0.5) {
      let q = local_q + vec2<f32>(0.0, in.v_c2.y);
      let db = mb_sd_box(q, hs, mb_corner_of(q, in.v_rr), band);
      a = a * clamp(0.5 + db * u.scale, 0.0, 1.0);
    }
    o = vec4<f32>(col.rgb, 1.0) * (col.a * a);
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
`,cn=`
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

${il}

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
`,un=`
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
  let layer = max(floor(in.v_c2.y / ${ot}.0), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${ot}.0);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${ot}.0;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function rl(o){if(!o)return;if(o.destroyed=!0,o.frameScopeTimers){for(const p of o.frameScopeTimers)clearTimeout(p),o.deviceFrameScopeTimers&&o.deviceFrameScopeTimers.delete(p);o.frameScopeTimers.clear(),o.deviceFrameScopeTimers=null}const h=p=>{if(p&&p.tex)try{p.tex.destroy()}catch{}};if(h(o.cv),h(o.cv2),o.lvSets){for(const p of o.lvSets.values()){if(p.lv)for(const K of p.lv)h(K);if(p.lvTmp)for(const K of p.lvTmp)h(K)}o.lvSets.clear()}else{if(o.lv)for(const p of o.lv)h(p);if(o.lvTmp)for(const p of o.lvTmp)h(p)}if(o.lv=null,o.lvTmp=null,o.lvW=0,o.lvH=0,o.lensLv){for(const p of o.lensLv)h(p);o.lensLv=null}if(o.blTex){for(const p of o.blTex)h(p);o.blTex=null}if(o.blPy){for(const p of o.blPy)h(p);o.blPy=null}if(o.blPyW=0,o.blPyH=0,o.blPyCache=null,o.glassSlots){for(const p of o.glassSlots)h(p),p.tex=null,p.view=null,p.under=null,p.underN=0,p.refs=null,p.valid=!1;o.glassSlots=null}if(o.adTex){for(const p of o.adTex)h(p);o.adTex=null}if(h(o.adPeakTex),o.adPeakTex=null,o.veilTex){for(const p of o.veilTex)h(p);o.veilTex=null}if(o.ctx&&typeof o.ctx.unconfigure=="function")try{o.ctx.unconfigure()}catch{}o.cv=null,o.cv2=null,o.cvOk=!1,o.swapOk=!1,o.solidBundle=null,o.ctx=null}function yi(o){if(o){if(o.prewarmTimer&&(clearTimeout(o.prewarmTimer),o.prewarmTimer=0),o.frameScopeTimers){for(const h of o.frameScopeTimers)clearTimeout(h);o.frameScopeTimers.clear()}if(o.fullCoreTimer&&(clearTimeout(o.fullCoreTimer),o.fullCoreTimer=0),o.fullCoreCancel){const h=o.fullCoreCancel;o.fullCoreCancel=null;try{h()}catch{}}if(o.pipelineJobs){for(const h of o.pipelineJobs.values())h.finished=!0,h.timer&&(clearTimeout(h.timer),h.timer=0);o.pipelineJobs.clear()}for(;o.pipelineQueue&&o.pipelineQueue.length>0;){const h=o.pipelineQueue.shift();h.finished=!0,h.timer&&(clearTimeout(h.timer),h.timer=0);try{h.resolve(null)}catch{}}if(o.pipelineWaiters){for(const h of[...o.pipelineWaiters])try{h(null)}catch{}o.pipelineWaiters.clear()}o.pipelinePromises&&o.pipelinePromises.clear(),o.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function fn(){const o=l.wgpuState;l.wgpuState=null,o?(o.lost=!0,yi(o)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),rl(l.wgpuWin),l.wgpuWin=null;for(let h=0;h<ns;h++){const p=ei[h];p&&p.wgpuWin&&(rl(p.wgpuWin),p.wgpuWin=null)}for(const h of Ft.values())if(h&&h.wgpuTex){try{h.wgpuTex.destroy()}catch{}h.wgpuTex=null,h.wgpuView=null,h.wgpuView0=null}if(_r)for(const h of _r.values())h.wgpu=null;for(const h of ks.values())if(h&&h.wgpuTex){try{h.wgpuTex.destroy()}catch{}h.wgpuTex=null,h.wgpuView=null,h.wgpuView0=null}for(const h of Jr.values())h.wgpuTex&&_s(h);for(const h of Rs.values())if(h&&h.wgpuTex){try{h.wgpuTex.destroy()}catch{}h.wgpuTex=null,h.wgpuView=null}if(o){o.lost=!0;try{o.atlasTex&&o.atlasTex.destroy()}catch{}try{o.standTex&&o.standTex.destroy()}catch{}try{o.instBuf&&o.instBuf.destroy()}catch{}o.instShadowU32=null,o.instShadowI32=null,o.instShadowF32=null,Vi(o);try{o.uboBuf&&o.uboBuf.destroy()}catch{}o.uboShadowU32=null,Ki(o);try{o.postUboBuf&&o.postUboBuf.destroy()}catch{}try{o.adUboBuf&&o.adUboBuf.destroy()}catch{}try{o.meshUboBuf&&o.meshUboBuf.destroy()}catch{}try{o.blitUboBuf&&o.blitUboBuf.destroy()}catch{}try{o.blurCsUboBuf&&o.blurCsUboBuf.destroy()}catch{}o.blurCsUboBuf=null;try{o.cullDummyIdxBuf&&o.cullDummyIdxBuf.destroy()}catch{}o.cullDummyIdxBuf=null;try{o.cullIdxBuf&&o.cullIdxBuf.destroy()}catch{}o.cullIdxBuf=null;try{o.wgCountsBuf&&o.wgCountsBuf.destroy()}catch{}o.wgCountsBuf=null;try{o.wgOffsetsBuf&&o.wgOffsetsBuf.destroy()}catch{}o.wgOffsetsBuf=null;try{o.indirectBuf&&o.indirectBuf.destroy()}catch{}o.indirectBuf=null;try{o.cullUboBuf&&o.cullUboBuf.destroy()}catch{}o.cullUboBuf=null,o.cullUboShadowU32=null,Yi(o),o.cullBg=null;try{o.meshVbo&&o.meshVbo.destroy()}catch{}try{o.meshIbo&&o.meshIbo.destroy()}catch{}o.pendingMipmaps&&(o.pendingMipmaps.length=0),o.pendingMipTex&&o.pendingMipTex.clear(),o.mipBaseOnlyTex&&o.mipBaseOnlyTex.clear(),o.device&&vs(o.device)}}function er(o,h){if(!o||!h||h.length===0)return;let p=!1;for(let K=0;K<h.length;K++){const L=h[K];!L||!L.tex||(o.pendingMipTex&&o.pendingMipTex.delete(L.tex),o.mipBaseOnlyTex&&o.mipBaseOnlyTex.delete(L.tex),(L.retries||0)>0&&(p=!0))}p&&!o.lost&&!l.stopped&&(hi(!0),fe.requestFrame())}function It(o,h){if(!o||o.lost||!h||h.length===0)return;o.pendingMipmaps||(o.pendingMipmaps=[]);let p=!1;for(let K=h.length-1;K>=0;K--){const L=h[K];if(!L||!L.tex||L.mips<=1)continue;const H=(L.retries||0)+1;H<=3?(L.retries=H,o.pendingMipTex&&o.pendingMipTex.add(L.tex),o.pendingMipmaps.some(we=>we.tex===L.tex)||(o.pendingMipmaps.unshift(L),p=!0)):(o.pendingMipTex&&o.pendingMipTex.delete(L.tex),o.mipBaseOnlyTex&&o.mipBaseOnlyTex.add(L.tex),fe.log("invar webgpu mipmap generation dropped after 3 retries"))}p&&hr(o)}function tr(o,h,p,K=null,L=null){if(!o||o.lost||!p||p.length===0)return!1;let H=!1;for(let we=0;we<p.length;we++){const me=p[we];if(!me||!me.tex||me.mips<=1)continue;let He=null;try{He=o.getMipPipeline?o.getMipPipeline(me.format):null}catch(Fe){fe.log("invar webgpu mipmap pipeline error: "+Fe),He=null}if(!He){K&&K.push(me);continue}try{for(let Fe=1;Fe<me.mips;Fe++){const Pt=me.tex.createView({baseMipLevel:Fe-1,mipLevelCount:1}),Gt=me.tex.createView({baseMipLevel:Fe,mipLevelCount:1}),ti=o.device.createBindGroup({layout:o.mipBgl,entries:[{binding:0,resource:Pt},{binding:1,resource:o.linearClamp}]}),ii=h.beginRenderPass({colorAttachments:[{view:Gt,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});ii.setPipeline(He),ii.setBindGroup(0,ti),ii.draw(3,1,0,0),ii.end()}H=!0,L&&L.push(me)}catch(Fe){fe.log("invar webgpu mipmap encode error: "+Fe),K&&K.push(me)}}return H}function hr(o){if(!o||o.lost||o.mipmapFlushScheduled||!o.pendingMipmaps||o.pendingMipmaps.length===0)return;o.mipmapFlushScheduled=!0;const h=o.gen;queueMicrotask(()=>{if(o.mipmapFlushScheduled=!1,o.lost||o.gen!==h||l.deviceGen!==h){o.pendingMipmaps&&(o.pendingMipmaps.length=0),o.pendingMipTex&&o.pendingMipTex.clear();return}if(!o.pendingMipmaps||o.pendingMipmaps.length===0)return;const p=o.pendingMipmaps.splice(0),K=[],L=[];try{const H=o.device.createCommandEncoder();tr(o,H,p,K,L)&&(o.queue.submit([H.finish()]),er(o,L)),K.length>0&&It(o,K)}catch(H){fe.log("invar webgpu mipmap flush error: "+H),It(o,p)}})}function ir(o,h,p,K,L="rgba8unorm"){const H=l.wgpuState;if(!(!H||H.lost||!o||K<=1)){H.pendingMipmaps||(H.pendingMipmaps=[]),H.pendingMipTex&&H.pendingMipTex.add(o),H.mipBaseOnlyTex&&H.mipBaseOnlyTex.delete(o);for(let we=0;we<H.pendingMipmaps.length;we++)if(H.pendingMipmaps[we].tex===o){H.pendingMipmaps[we].mips=K,H.pendingMipmaps[we].format=L,H.pendingMipmaps[we].retries=0,hr(H);return}H.pendingMipmaps.push({tex:o,mips:K,format:L,retries:0}),hr(H)}}function pn(o,h,p){const K=l.wgpuState;if(!K||K.lost||!(o>0&&h>0))return null;const L=jr(o,h);try{const H=K.device.createTexture({size:[o,h,1],mipLevelCount:L,format:"rgba8unorm",usage:rt|gt|ct});return K.queue.writeTexture({texture:H,mipLevel:0},p,{bytesPerRow:o*4,rowsPerImage:h},[o,h,1]),L>1&&ir(H,o,h,L),hi(!0),{tex:H,view:H.createView(),w:o,h,mips:L}}catch{return null}}function dn(o){const h=l.wgpuState;if(!h||h.lost||!o)return null;const p=o.width|0,K=o.height|0;if(!(p>0&&K>0))return null;const L=jr(p,K);try{const H=h.device.createTexture({size:[p,K,1],mipLevelCount:L,format:"rgba8unorm",usage:rt|gt|ct});return h.queue.copyExternalImageToTexture({source:o},{texture:H,premultipliedAlpha:!0},[p,K]),L>1&&ir(H,p,K,L),hi(!0),{tex:H,view:H.createView(),w:p,h:K,mips:L}}catch{return null}}function mn(o,h=null){const p=l.wgpuState;if(!p||p.lost||!o)return!1;const K=h||o.shown;if(!K)return!1;const L=(K.videoWidth||K.displayWidth||K.codedWidth||K.width||0)|0,H=(K.videoHeight||K.displayHeight||K.codedHeight||K.height||0)|0;if(L>0&&H>0){if(h&&Math.max(L,H)>p.device.limits.maxTextureDimension2D)return!1;if(!o.wgpuTex||o.wgpuW!==L||o.wgpuH!==H){if(o.wgpuTex)try{o.wgpuTex.destroy()}catch{}o.wgpuTex=p.device.createTexture({size:[L,H,1],format:"rgba8unorm",usage:rt|gt|ct}),o.wgpuView=o.wgpuTex.createView(),o.wgpuW=L,o.wgpuH=H}try{return p.queue.copyExternalImageToTexture({source:K},{texture:o.wgpuTex,premultipliedAlpha:!0},[L,H]),h||hi(!0),!0}catch(we){if(h)throw we;return!1}}}function vn(o,h,p){const K=l.wgpuState;if(!K||K.lost||!K.atlasTex||!p)return!1;const L=Math.floor(h/ot),H=p.width|0,we=p.height|0;if(L<0||L>=l.atlasPagesN||!(H>0&&we>0))return!1;const me=p.data,He=new Uint8Array(H*we*4);for(let Fe=0;Fe<He.length;Fe+=4){const Pt=me[Fe+3];Pt===255?(He[Fe]=me[Fe],He[Fe+1]=me[Fe+1],He[Fe+2]=me[Fe+2],He[Fe+3]=255):Pt>0&&(He[Fe]=(me[Fe]*Pt+127)/255|0,He[Fe+1]=(me[Fe+1]*Pt+127)/255|0,He[Fe+2]=(me[Fe+2]*Pt+127)/255|0,He[Fe+3]=Pt)}try{return K.queue.writeTexture({texture:K.atlasTex,origin:[o,h-L*ot,L]},He,{bytesPerRow:H*4,rowsPerImage:we},[H,we,1]),!0}catch{return!1}}function _n(o,h,p,K,L){const H=l.wgpuState;if(!H||H.lost||!H.atlasTex)return!1;const we=Math.floor(h/ot);try{return H.queue.writeTexture({texture:H.atlasTex,origin:[o,h-we*ot,we]},L,{bytesPerRow:p*4,rowsPerImage:K},[p,K,1]),!0}catch{return!1}}function xn(o){const h=l.wgpuState;if(!h||h.lost)return!1;const p=Math.min(o,l.atlasPagesN);try{const K=h.device.createTexture({size:[ot,ot,Math.max(1,o)],format:"rgba8unorm",usage:rt|gt|Lt});if(h.atlasTex&&p>0){const L=h.device.createCommandEncoder();for(let H=0;H<p;H++)L.copyTextureToTexture({texture:h.atlasTex,origin:[0,0,H]},{texture:K,origin:[0,0,H]},[ot,ot,1]);h.queue.submit([L.finish()])}if(h.atlasTex)try{h.atlasTex.destroy()}catch{}return h.atlasTex=K,h.atlasView=K.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,o)}),h.frameBg=null,!0}catch{return!1}}function gn(o){const h=o&32768?-1:1,p=o>>10&31,K=o&1023;return p===0?h*Math.pow(2,-14)*(K/1024):p===31?K?NaN:h*(1/0):h*Math.pow(2,p-15)*(1+K/1024)}async function ll(o,h,p,K,L,H=null,we=null){const me=l.wgpuState;if(!me||me.lost||!o||!(h>0&&p>0))return null;const He=l.deviceGen,Pt=h*(L?8:4),Gt=h*4,ti=Math.ceil(Pt/256)*256,ii=ti*p,ri=me.device.createBuffer({size:ii,usage:Ws|Je});let ui=null;try{const rr=me.device.createCommandEncoder();let yr=o;if(H&&we&&me.blitIntoView&&(ui=me.device.createTexture({size:[h,p,1],format:we,usage:ct|Lt}),me.blitIntoView(rr,H,ui.createView(),we,h,p,0,0),yr=ui),rr.copyTextureToBuffer({texture:yr},{buffer:ri,bytesPerRow:ti,rowsPerImage:p},[h,p,1]),me.queue.submit([rr.finish()]),await ri.mapAsync(Vs),l.deviceGen!==He||!l.wgpuState||l.wgpuState.lost){try{ri.unmap()}catch{}return null}const wr=ri.getMappedRange(),fi=new Uint8Array(Gt*p);if(L){const pi=new Uint16Array(wr),wi=ti>>1;for(let Mt=0;Mt<p;Mt++){const ce=Mt*wi,mt=Mt*Gt;for(let lt=0;lt<Gt;lt++){const Si=gn(pi[ce+lt]);fi[mt+lt]=Si>0?Si>=1?255:Math.round(Si*255):0}}}else{const pi=new Uint8Array(wr);for(let wi=0;wi<p;wi++){const Mt=wi*ti,ce=wi*Gt;if(K)for(let mt=0;mt<Gt;mt+=4)fi[ce+mt]=pi[Mt+mt+2],fi[ce+mt+1]=pi[Mt+mt+1],fi[ce+mt+2]=pi[Mt+mt],fi[ce+mt+3]=pi[Mt+mt+3];else fi.set(pi.subarray(Mt,Mt+Gt),ce)}}return ri.unmap(),{w:h,h:p,px:fi}}catch{return null}finally{try{ui&&ui.destroy()}catch{}try{ri.destroy()}catch{}}}function bn(o){const{adapter:h,device:p,coreMod:K,surfFmt:L}=o,H=K;let we=null,me="idle",He=null,Fe=null,Pt=null,Gt=null,ti=null,ii=null,ri=null,ui=null;const rr=()=>(ui||(ui=p.createShaderModule({label:"invar-blit",code:an})),ui),yr=()=>(Fe||(Fe=p.createShaderModule({label:"invar-mip",code:ln})),Fe),wr=()=>(Pt||(Pt=p.createShaderModule({label:"invar-post",code:Zs})),Pt),fi=()=>(Gt||(Gt=p.createShaderModule({label:"invar-ad",code:tn})),Gt),pi=()=>(ti||(ti=p.createShaderModule({label:"invar-mesh",code:rn})),ti),wi=()=>(ii||(ii=p.createShaderModule({label:"invar-rect",code:cn})),ii),Mt=()=>(ri||(ri=p.createShaderModule({label:"invar-glyph",code:un})),ri),ce=p.queue,mt=p.limits||{},lt=Math.max(256,mt.minUniformBufferOffsetAlignment||256),Si=Math.ceil(624/lt)*lt,va=Si/4,al=Math.ceil(176/lt)*lt,_a=al/4,sl=Math.ceil(80/lt)*lt,xa=sl/4,nl=Math.ceil(96/lt)*lt,ga=nl/4,ol=Math.ceil(16/lt)*lt,ba=ol/4,ha=Math.ceil(80/lt)*lt,kn=ha/4,ya=Math.ceil(64/lt)*lt,Cn=ya/4,cl=Math.min(mt.maxStorageBufferBindingSize||128*1024*1024,mt.maxBufferSize||256*1024*1024),li=p.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),ul=p.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),Sr=p.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),kr=p.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),fl=p.createPipelineLayout({bindGroupLayouts:[ul,Sr,kr]}),pl=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),wa=p.createPipelineLayout({bindGroupLayouts:[pl]}),dl=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),Sa=p.createPipelineLayout({bindGroupLayouts:[dl]}),ml=p.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),ka=p.createPipelineLayout({bindGroupLayouts:[ml]}),Ca=p.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Ln=p.createPipelineLayout({bindGroupLayouts:[Ca]}),vl=new Map,_l=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),La=p.createPipelineLayout({bindGroupLayouts:[_l]}),xl=new Map,gl=p.createTexture({size:[1,1,1],format:"rgba8unorm",usage:rt|gt});ce.writeTexture({texture:gl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const lr=gl.createView(),Pn=p.createBindGroup({layout:Sr,entries:[{binding:0,resource:lr},{binding:1,resource:li}]}),Tn=p.createBindGroup({layout:kr,entries:[{binding:0,resource:lr},{binding:1,resource:lr},{binding:2,resource:lr},{binding:3,resource:li}]}),Pa=p.createTexture({size:[ot,ot,Math.max(1,l.atlasPagesN)],format:"rgba8unorm",usage:rt|gt|Lt}),zn=Pa.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,l.atlasPagesN)});let Cr=4096*q*4;Cr>cl&&(Cr=Math.floor(cl/(q*4))*(q*4));let Rn=p.createBuffer({size:Math.max(q*4*16,Cr),usage:Ui|Je});const Mn=p.createBuffer({size:16,usage:Ui|Je}),Ta=mt.maxBufferSize||256*1024*1024;let bl=Math.min(512,Math.max(16,Math.floor(Ta/Si))),Un=p.createBuffer({size:bl*Si,usage:Rt|Je}),za=new Float32Array(bl*va),Dn=new Int32Array(za.buffer),hl=256,qn=p.createBuffer({size:hl*al,usage:Rt|Je}),An=new Float32Array(hl*_a),yl=128,Fn=p.createBuffer({size:yl*sl,usage:Rt|Je}),Gn=new Float32Array(yl*xa),wl=128,On=p.createBuffer({size:wl*nl,usage:Rt|Je}),En=new Float32Array(wl*ga),Sl=64,In=p.createBuffer({size:Sl*ol,usage:Rt|Je}),Bn=new Int32Array(Sl*ba);const Ra=new WeakMap,t={adapter:h,device:p,queue:ce,surfFmt:L,coreMod:K,linearClamp:li,bglFrame:ul,bglImg:Sr,bglOpt:kr,pipelineLayout:fl,bglPost:pl,postLayout:wa,bglAd:dl,adLayout:Sa,bglMesh:ml,meshLayout:ka,mipBgl:Ca,mipPipelines:vl,getMipPipeline:null,bglBlit:_l,blitLayout:La,blitPipelines:xl,blitIntoView:null,standTex:gl,standView:lr,standImgBg:Pn,standOptBg:Tn,atlasTex:Pa,atlasView:zn,instBuf:Rn,instBufBytes:Cr,maxStorageBytes:cl,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:lt,uboStride:Si,uboFloats:va,uboCapSlots:bl,maxUboBufBytes:Ta,uboBuf:Un,uboCpu:za,uboI32:Dn,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:al,postUboFloats:_a,postUboCap:hl,postUboBuf:qn,postUboCpu:An,adUboStride:sl,adUboFloats:xa,adUboCap:yl,adUboBuf:Fn,adUboCpu:Gn,meshUboStride:nl,meshUboFloats:ga,meshUboCap:wl,meshUboBuf:On,meshUboCpu:En,blitUboStride:ol,blitUboFloats:ba,blitUboCap:Sl,blitUboBuf:In,blitUboI32:Bn,blurCsUboStride:ha,blurCsUboFloats:kn,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:Mn,cullUboStride:ya,cullUboFloats:Cn,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let r=t.pendingMipmaps.length-1;r>=0;r--)t.pendingMipmaps[r].tex===e&&t.pendingMipmaps.splice(r,1)},lost:!1,gen:l.deviceGen};function kl(e){if(!e)return t.standImgBg;let r=Ra.get(e);return r||(r=p.createBindGroup({layout:Sr,entries:[{binding:0,resource:e},{binding:1,resource:li}]}),Ra.set(e,r)),r}const Wn=new WeakMap,Nn=new WeakMap,Vn=new WeakMap,Kn=new WeakMap,Yn=new WeakMap;function ar(e,r,i){let a=e;for(let m=0;m<r.length-1;m++){let s=a.get(r[m]);s||(s=new WeakMap,a.set(r[m],s)),a=s}const n=r[r.length-1];let c=a.get(n);return c||(c=i(),a.set(n,c)),c}function Hn(e,r,i){const a=e||t.standView,n=r||t.standView,c=i||t.standView;return a===t.standView&&n===t.standView&&c===t.standView?t.standOptBg:ar(Wn,[a,n,c],()=>p.createBindGroup({layout:kr,entries:[{binding:0,resource:a},{binding:1,resource:n},{binding:2,resource:c},{binding:3,resource:li}]}))}function Lr(){return t.frameBg||(t.frameBg=p.createBindGroup({layout:ul,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function Ma(e){const r=e*q*4;if(r>t.maxStorageBytes)return!1;if(r<=t.instBufBytes)return!0;let i=t.instBufBytes;for(;i<r;)i=Math.min(t.maxStorageBytes,i*2);if(i<r)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=i,t.instBuf=p.createBuffer({size:i,usage:Ui|Je}),t.frameBg=null,t.cullBg=null,Vi(t),!0}function Cl(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let i=t.uboCapSlots;for(;i<e;)i*=2;if(i*t.uboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.uboStride)),i<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=i,t.uboBuf=p.createBuffer({size:i*t.uboStride,usage:Rt|Je});const a=new Float32Array(i*t.uboFloats);return a.set(t.uboCpu),t.uboCpu=a,t.uboI32=new Int32Array(a.buffer),t.frameBg=null,Ki(t),!0}const Pr=76007|1<<20|1<<21;function jn(e,r,i){if(e[r+44]!==0||e[r+45]!==0||e[r+46]!==0||e[r+47]!==0)return!1;if(e[r+24]===0&&e[r+25]===0&&e[r+26]===0&&e[r+27]===0)return!0;const a=e[r+5],n=a===0||a===16;if(!n&&a!==1&&a!==11||e[r+20]!==0||e[r+23]!==0||a===0&&e[r+22]!==0||e[r+32]!==0||e[r+35]!==0||!(i>=.25&&i<=16))return!1;const c=e[r],m=e[r+1],s=e[r+2],d=e[r+3],f=e[r+60],v=e[r+61],u=e[r+62],w=e[r+63];if(!(s>0&&d>0&&f<u&&v<w&&c>=-32768&&m>=-32768&&c+s<=32768&&m+d<=32768&&f>=-32768&&v>=-32768&&u<=32768&&w<=32768))return!1;const g=(n?1:0)+.5/i+.125,y=c-f-g,X=m-v-g,P=u-(c+s)-g,Y=w-(m+d)-g,F=1+2/i;for(let R=0;R<4;R++){const S=e[r+24+R];if(S===0)continue;const b=1.25*S;if(!(b>0&&b<=32768&&e[r+28+R]===1))return!1;const x=R===0||R===3?y:P,N=R<2?X:Y;if(x>b||N>b)continue;const k=Math.max(b-x,0),D=Math.max(b-N,0);if(!(b>F&&k*k+D*D<(b-F)*(b-F)))return!1}return!0}function $n(e,r){if(!l.fastRectOn)return!1;const i=r*q;return Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0&&e[i+32]===0&&e[i+4]>=0&&e[i+36]===0&&e[i+37]===0&&e[i+38]===0&&e[i+39]===0&&e[i+44]===0&&e[i+45]===0&&e[i+46]===0&&e[i+47]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0}function Ua(e,r,i,a,n,c,m){if(!(i>0&&a>0))return!1;const s=r*q;return Math.round(e[s+5])===0&&e[s+2]>0&&e[s+3]>0&&e[s+4]===0&&e[s+6]<=0&&e[s+20]===0&&e[s+21]===0&&e[s+22]===0&&e[s+23]===0&&e[s+24]<=0&&e[s+25]<=0&&e[s+26]<=0&&e[s+27]<=0&&e[s+32]===0&&e[s+36]===0&&e[s+37]===0&&e[s+38]===0&&e[s+39]===0&&e[s+44]===0&&e[s+45]===0&&e[s+46]===0&&e[s+47]===0&&e[s+53]===0&&e[s+55]===0&&e[s+57]===0&&e[s+59]===0&&e[s]<=0&&e[s+1]<=0&&e[s]+e[s+2]>=i&&e[s+1]+e[s+3]>=a&&e[s+16]<=0&&e[s+17]<=0&&e[s+18]>=i&&e[s+19]>=a&&Math.abs(e[s+11]-1)<=1e-6&&Math.abs(e[s+8]-n)<=1e-6&&Math.abs(e[s+9]-c)<=1e-6&&Math.abs(e[s+10]-m)<=1e-6}function Ll(e,r,i,a,n,c,m,s,d){let f=c,v=m,u=s,w=0,g=!1;if(r>0&&d===1&&l.fastRectOn&&i<=4096&&a<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===i&&e[3]*n===a&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&Ua(e,0,i/n,a/n,e[8],e[9],e[10]))for(f=e[8],v=e[9],u=e[10],g=!0,w=1;w<r&&$n(e,w);){const y=w*q;if(e[y+8]!==f||e[y+9]!==v||e[y+10]!==u||e[y+11]!==1)break;w++}else if(d>=1&&n>0){const y=i/n,X=a/n;for(;w<r&&Ua(e,w,y,X,c,m,s);)w++}return{clearR:f,clearG:v,clearB:u,start:w,usedOpaqueFillClear:g}}function Da(e,r,i,a=!1){const n=Math.min(i-1,r+(a?Hs:Ys)+1);for(let c=r+1;c<=n;c++){const m=c*q,s=Math.round(e[m+5]);if(s===15){if(a){for(let f=40;f<60;f++)if(e[m+f]!==0)return-1}return c}if(!(s===0||s===2||a&&(s===1||s===3||s===11||s===16))||e[m+20]!==0)return-1}return-1}function Xn(e,r,i,a,n){const c=e.blPyCache;if(!c||c.tw!==i||c.th!==a||c.sc!==n||c.sigma!==r.sigma||c.w!==r.w||c.h!==r.h||c.blPyW!==e.blPyW||c.blPyH!==e.blPyH||!e.blPy?.[c.k]?.view||c.k!==Vr(r.sigma*n,3,!1).k||c.bits.length!==r.bits.length)return!1;if(c.px0===r.px0&&c.py0===r.py0&&c.pb0===r.pb0){for(let f=0;f<c.bits.length;f++)if(c.bits[f]!==r.bits[f])return!1;return!t.lost}if(fe.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const m=r.px0-c.px0,s=r.py0-c.py0;return r.pb0-c.pb0!==-s?!1:ws(c.bits,r.bits,m,s,n)&&!t.lost}function Pl(){l.stripsOn=fe.env("INVAR_STRIPS")!=="0",l.fastRectOn=fe.env("INVAR_FAST_RECT")!=="0"}function Tr(){return fe.env("INVAR_STRIPS")==="pieces"?0:js}function ki(e,r,i,a){return e[r+11]===0&&e[r+6]>0?!0:e[r+11]>0&&e[r+6]<=0&&e[r+22]===0&&e[r+23]===0&&e[r+32]===0&&(e[r+36]!==0||e[r+37]!==0||e[r+38]!==0||e[r+39]!==0)&&e[r+2]>0&&e[r+3]>0?e[r+2]*e[r+3]*i*i>=(a>fa?a:fa):!1}function zr(e,r,i,a,n,c,m,s){if(!l.stripsOn)return!1;const d=r*q;if((e[d+20]|0)!==0)return!1;const f=Math.round(e[d+5]);if(f!==2&&!(f===0&&ki(e,d,a,m))||f===0&&e[d+11]>0&&e[d+6]<=0&&!s)return!1;if(l.f32===e)return Ji(r,i,a,0,0,n,c,Jt,m)>=0;const u=l.f32;try{return l.f32=e,Ji(r,i,a,0,0,n,c,Jt,m)>=0}finally{l.f32=u}}function Tl(e,r,i){if(e[r+44]!==0||e[r+45]!==0||e[r+46]!==0||e[r+47]!==0)return!1;if(e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0)return!0;if(!(i>0&&jn(e,r,i)))return!1;const a=Math.round(e[r+5]),n=(a===0||a===16?1:0)+1/i+.25,c=e[r],m=e[r+1],s=e[r+2],d=e[r+3];return c-n>=e[r+60]&&m-n>=e[r+61]&&c+s+n<=e[r+62]&&m+d+n<=e[r+63]}function sr(e,r,i){return l.fastRectOn?Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+32]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0&&Tl(e,r,i):!1}function nr(e,r,i){return Math.round(e[r+5])===1&&(e[r+20]|0)===0&&e[r+4]<=.5&&e[r+6]===0&&e[r+23]>=0&&e[r+32]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0&&Tl(e,r,i)}function Ci(e,r,i){return!el.has(i)||e[r+23]<0||i===11&&e[r+23]!==0}function di(e,r,i){return!(i!==0&&i!==1&&i!==3&&i!==11&&i!==16||e[r+23]<0||Ci(e,r,i))}function Jn(e,r,i,a,n,c,m,s,d,f){const v=i*q;if(e[v+5]!==r[v+5])return!1;const u=Math.round(e[v+5]);if(e[v+20]!==r[v+20])return!1;const w=e[v+20]|0,g=e[v+23]<0,y=r[v+23]<0;return!(g!==y||y&&(u===7||u===2)&&e[v+6]!==0!=(r[v+6]!==0)||Ci(e,v,u)!==Ci(r,v,u)||di(e,v,u)!==di(r,v,u)||Ut(e,v,u,n)!==Ut(r,v,u,n)||u===0&&(s.fastRectReady&&sr(e,v,n)!==sr(r,v,n)||s.fastRectReady&&e[v+11]===0!=(r[v+11]===0))||w===0&&l.stripsOn&&(u===0||u===2)&&zr(e,i,a,n,c,m,d,s.flatReady)!==zr(r,i,a,n,c,m,d,f)||u===1&&s.fastGlyphReady&&nr(e,v,n)!==nr(r,v,n))}function zl(e,r,i){let a=0;const n=i-3;for(;a<n&&e[a]===r[a]&&e[a+1]===r[a+1]&&e[a+2]===r[a+2]&&e[a+3]===r[a+3];)a+=4;for(;a<i&&e[a]===r[a];)a++;if(a>=i)return{first:i,last:-1};let c=i-1;for(;c>a+3&&e[c]===r[c]&&e[c-1]===r[c-1]&&e[c-2]===r[c-2]&&e[c-3]===r[c-3];)c-=4;for(;c>a&&e[c]===r[c];)c--;return{first:a,last:c}}function or(e,r,i=null){if(!e||!e.wgpuView)return null;const a=e.wgpuTex;return a&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(a)&&!(i&&i.has(a))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(a))?(e.wgpuView0||(e.wgpuView0=a.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:r}}function qa(e,r=null){const i=e&&e.adTex?e.adTex[e.adCur].view:t.standView,a=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=r||t.standView;return Hn(n,i,a)}function Rl(e,r,i,a,n,c,m,s,d){d===void 0&&(d=Tr());const f=r*q,v=e[f+20]|0,u=Math.round(e[f+5]),w=n?n[r]:0;if(v===0&&di(e,f,u)){const Y=!!(c&&u===0&&sr(e,f,a)),F=!!(m&&u===1&&nr(e,f,a));let R=!Y&&!F&&Ut(e,f,u,a),S=u===0&&ki(e,f,a,d)?1:0,b=r+1;for(;b<i&&(e[b*q+20]|0)===0;){const M=b*q,re=Math.round(e[M+5]);if(re!==u||n&&n[b]!==w||u===0&&c&&sr(e,M,a)!==Y||u===1&&m&&nr(e,M,a)!==F||!di(e,M,re))break;R&&!Ut(e,M,re,a)&&(R=!1),re===0&&ki(e,M,a,d)&&S++,b++}const N=b<i&&(e[b*q+20]|0)===0&&(!n||n[b]===w)&&di(e,b*q,Math.round(e[b*q+5]))&&!((Y||F)&&b-r>=da);if(!N||!s)return{start:r,end:b,pipeKind:u,fastTag:Y?"rect":F?"glyph":"",runCore:!1,multi:!1,wantMulti:N,allShort:R,bandableCount:S};(Y||F)&&(R=!0);let k=b,D=-1,C=-1;for(;k<i&&(e[k*q+20]|0)===0;){const M=k*q,re=Math.round(e[M+5]);if(n&&n[k]!==w||!di(e,M,re))break;const I=re===0&&c&&sr(e,M,a)?0:re===1&&m&&nr(e,M,a)?1:-1;if(I>=0){if(I!==D&&(D=I,C=k),k-C+1>=da){k=C;break}}else D=-1,C=-1;R&&!Ut(e,M,re,a)&&(R=!1),re===0&&ki(e,M,a,d)&&S++,k++}return k===b?{start:r,end:b,pipeKind:u,fastTag:Y?"rect":F?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:R,bandableCount:S}:{start:r,end:k,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:R,bandableCount:S}}const g=Ci(e,f,u);let y=u!==9&&Ut(e,f,u,a),X=v===0&&(u===2||u===0&&ki(e,f,a,d))?1:0,P=r+1;for(;P<i&&(e[P*q+20]|0)===v;){const Y=P*q,F=Math.round(e[Y+5]);if(F===8||F===14||F===15||F!==u||Ci(e,Y,F)!==g||n&&n[P]!==w)break;y&&!Ut(e,Y,F,a)&&(y=!1),v===0&&(F===2||F===0&&ki(e,Y,a,d))&&X++,P++}return{start:r,end:P,pipeKind:u,fastTag:"",runCore:g,multi:!1,wantMulti:!1,allShort:y,bandableCount:X}}function Ml(e,r){me="failed",r&&fe.log(r),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(yi(t),Zt(0,()=>Et("wgpu-shader-compile-error",!0)))})}function Aa(){if(me==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!we)try{we=p.createShaderModule({label:"invar-core-full",code:on})}catch(r){return Ml(e,"invar webgpu invar-core-full compile error: "+r),{mod:null,validPromise:Promise.resolve(null)}}if(!He){const r=we;me="validating",He=(async()=>{try{if(r&&typeof r.getCompilationInfo=="function"){const i=await Promise.race([r.getCompilationInfo(),new Promise((a,n)=>{t.fullCoreCancel=()=>a({__cancelled:!0}),t.fullCoreTimer=setTimeout(()=>{t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))},Dl())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(i&&i.__cancelled)return me="failed",null;if(i&&Array.isArray(i.messages)&&i.messages.some(a=>a&&a.type==="error")){const a=i.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return Ml(e,"invar webgpu invar-core-full compile error: "+a),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(me="failed",null):(me="validated",r)}catch(i){return Ml(e,"invar webgpu invar-core-full compile error: "+i),null}})()}return{mod:we,validPromise:He}}function Qn(){return me==="validated"&&we?Promise.resolve(we):Aa().validPromise}function Zn(){return Aa().mod}function Ul(e,r){const i=e==="glyph"?Mt():wi();return{layout:fl,vertex:{module:i,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:i,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:r,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Rr(e,r,i,a,n=!1){const c=e===-1?31:e;if(c<0||c>31)return-1;const m=r===L?0:r==="rgba8unorm"?4:-1;return m<0?-1:(n?256:0)|c<<3|m|(i==="destout"?2:0)|(a?1:0)}function Ut(e,r,i,a=0){return!((Pr&1<<i)===0||e[r+32]!==0||!Tl(e,r,a)||e[r+53]!==0||e[r+55]!==0||e[r+57]!==0||e[r+59]!==0||(i===0||i===5)&&(e[r+21]!==0||e[r+22]!==0||e[r+23]!==0))}function Mr(e,r,i,a=!1,n=null){const c=n||H;return{layout:fl,vertex:{module:c,entryPoint:"vs_main"},fragment:{module:c,entryPoint:"fs_main",constants:a?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:r,blend:i==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Dl(){const e=Number(fe.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function ql(e){if(e.timer||e.finished||t.lost||l.stopped)return;const r=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)){if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const i=t.pipelineQueue.indexOf(e);i>=0&&t.pipelineQueue.splice(i,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(yi(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&Zt(0,()=>Et("wgpu-pipeline-timeout:"+e.key,!0))):ji()}},Dl())}function ji(){if(t.lost||l.stopped||t.gen!==l.deviceGen){yi(t);return}for(;t.pipelineInFlight<ma&&t.pipelineQueue.length>0;){const e=t.pipelineQueue.shift();if(e.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){e.timer&&(clearTimeout(e.timer),e.timer=0),e.finished=!0,e.settle(null),yi(t);return}e.inFlight=!0,t.pipelineInFlight++;const r=t.gen;let i;try{if(e.fastTag){const a=Ul(e.fastTag,e.format);i=typeof p.createRenderPipelineAsync=="function"?p.createRenderPipelineAsync(a):Promise.resolve(p.createRenderPipeline(a))}else if(e.useCore&&me!=="validated")i=Qn().then(a=>{if(!a||e.finished||e.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const n=Mr(e.kind,e.format,e.blendMode,e.shortClip,a);return typeof p.createRenderPipelineAsync=="function"?p.createRenderPipelineAsync(n):p.createRenderPipeline(n)});else{const a=e.useCore?we:H,n=Mr(e.kind,e.format,e.blendMode,e.shortClip,a);i=typeof p.createRenderPipelineAsync=="function"?p.createRenderPipelineAsync(n):Promise.resolve(p.createRenderPipeline(n))}}catch(a){i=Promise.reject(a)}i.then(a=>{if(!(e.finished||e.timedOut)){if(e.finished=!0,e.inFlight=!1,e.timer&&(clearTimeout(e.timer),e.timer=0),t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){e.settle(null),yi(t);return}if(!a){t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(yi(t),Zt(0,()=>Et("wgpu-pipeline-null:"+e.key,!0))):ji();return}e.fastTag?t.fastPipes.set(e.fastTag+":"+e.format,a):(t.pipelines.set(e.key,a),e.idx>=0&&(t.pipeArr[e.idx]=a)),t.pipelinePromises.delete(e.key),e.settle(a),ji(),l.wgpuFramePipelinesPending===0&&fe.requestFrame()}},a=>{e.finished||e.timedOut||(e.finished=!0,e.inFlight=!1,e.timer&&(clearTimeout(e.timer),e.timer=0),t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),fe.log("invar webgpu pipeline error ("+e.key+"): "+a),e.settle(null),e.urgent?(yi(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&Zt(0,()=>Et("wgpu-pipeline-error:"+e.key,!0))):ji())})}}function je(e,r,i,a=!1,n=!1,c=!1){Hi(e)||(c=!0);const m=Rr(e,r,i,n,c);if(m>=0){const u=t.pipeArr[m];if(u)return Promise.resolve(u)}const s=`${e}:${r}:${i}:${n?1:0}:${c?1:0}`,d=t.pipelines.get(s);if(d)return m>=0&&(t.pipeArr[m]=d),Promise.resolve(d);if(t.lost||l.stopped)return Promise.resolve(null);const f=t.pipelinePromises.get(s);if(f){if(a){const u=t.pipelineJobs.get(s);u&&!u.finished&&(u.urgent||(u.urgent=!0,l.wgpuFramePipelinesPending++),ql(u));const w=t.pipelineQueue.findIndex(g=>g.key===s);if(w>0){const[g]=t.pipelineQueue.splice(w,1);t.pipelineQueue.unshift(g)}}return f}l.wgpuPipelinesPending++,a&&l.wgpuFramePipelinesPending++;const v=new Promise(u=>{let w=!1;const g=X=>{w||(w=!0,t.pipelineWaiters.delete(g),u(X))};t.pipelineWaiters.add(g);const y={key:s,idx:m,kind:e,format:r,blendMode:i,shortClip:n,useCore:c,urgent:a,resolve:g,settle:g,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(s,y),ql(y),a?t.pipelineQueue.unshift(y):t.pipelineQueue.push(y),ji()});return t.pipelinePromises.set(s,v),v}function No(e,r,i,a=!1,n=!1){Hi(e)||(n=!0);const c=Rr(e,r,i,a,n);if(c>=0){const d=t.pipeArr[c];if(d)return d}const m=`${e}:${r}:${i}:${a?1:0}:${n?1:0}`,s=t.pipelines.get(m);return s?(c>=0&&(t.pipeArr[c]=s),s):(je(e,r,i,!0,a,n),null)}function mi(e,r){const i=e+":"+r,a=t.fastPipes.get(i);if(a)return Promise.resolve(a);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+i,c=t.pipelinePromises.get(n);if(c)return c;l.wgpuPipelinesPending++;const m=new Promise(s=>{let d=!1;const f=u=>{d||(d=!0,t.pipelineWaiters.delete(f),s(u))};t.pipelineWaiters.add(f);const v={key:n,idx:-1,kind:-1,fastTag:e,format:r,blendMode:"premul",shortClip:!1,urgent:!1,resolve:f,settle:f,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),ql(v),t.pipelineQueue.push(v),ji()});return t.pipelinePromises.set(n,m),m}function vi(e,r,i=!1){const a=e+":"+r,n=t.fastPipes.get(a);if(n)return n;if(i)try{const c=p.createRenderPipeline(Ul(e,r));return t.fastPipes.set(a,c),c}catch{return null}return l.firstFrameSubmitted&&mi(e,r),null}function Dt(e,r,i,a=!1,n=!1){Hi(e)||(n=!0);const c=Rr(e,r,i,a,n);if(c>=0&&t.pipeArr[c])return!0;const m=`${e}:${r}:${i}:${a?1:0}:${n?1:0}`,s=t.pipelines.get(m);return s?(c>=0&&(t.pipeArr[c]=s),!0):!1}function Al(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,r=[()=>mi("rect",L),()=>mi("flat",L),()=>mi("glyph",L),()=>je(-1,L,"premul",!1,!1,!1),()=>je(-1,L,"premul",!1,!0,!1)];for(const n of Zr)r.push(()=>je(n,L,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])r.push(()=>je(n,L,"premul",!1,!0,!1));if(L!=="rgba8unorm"){r.push(()=>je(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of Zr)r.push(()=>je(n,"rgba8unorm","premul",!1,!1,!1))}let i=0;const a=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;i<r.length&&n<2&&t.pipelineQueue.length<ma;)r[i++](),n++;i<r.length&&(t.prewarmTimer=setTimeout(a,32))};t.prewarmTimer=setTimeout(a,120)}async function eo({requireKind0:e=!1,minimal:r=!1}={}){const i=[];if(r&&!e){i.push(mi("rect",L)),i.push(mi("glyph",L));for(const c of Qs)i.push(je(c,L,"premul",!1,!1,!1))}else{i.push(mi("rect",L)),i.push(mi("flat",L)),i.push(mi("glyph",L));const c=L==="rgba8unorm"?["rgba8unorm"]:[L,"rgba8unorm"];for(const m of c){i.push(je(-1,m,"premul",!1,!1,!1)),m===L&&i.push(je(-1,m,"premul",!1,!0,!1));for(const s of Js){const d=e&&m===L&&s===0,f=!el.has(s);i.push(je(s,m,s===9?"destout":"premul",d,!1,f)),!f&&(s===0||s===11)&&i.push(je(s,m,"premul",!1,!1,!0)),m===L&&(s===0||s===1||s===2||s===7||s===11||s===16)&&i.push(je(s,m,"premul",!1,!0,f))}}}const a=t.gen,n=p.lost&&typeof p.lost.then=="function"?p.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(i).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===a&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+L+":premul:0:0")||Zt(0,()=>Et("wgpu-pipeline-error:0:"+L,!0)))}function to(e,r,i,a){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(r>0&&i>0)||r>n||i>n)return!1;if(!e.cv||e.cv.w!==r||e.cv.h!==i){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const c=p.createTexture({size:[r,i,1],format:L,usage:ct|rt});e.cv={tex:c,view:c.createView(),w:r,h:i},e.cvOk=!1}if(a&&(!e.cv2||e.cv2.w!==r||e.cv2.h!==i)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const c=p.createTexture({size:[r,i,1],format:L,usage:ct|rt});e.cv2={tex:c,view:c.createView(),w:r,h:i}}return!0}function Ur(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let i=t.blitUboCap;for(;i<e;)i*=2;if(i*t.blitUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.blitUboStride)),i<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=i,t.blitUboBuf=p.createBuffer({size:i*t.blitUboStride,usage:Rt|Je});const a=new Int32Array(i*t.blitUboFloats);return a.set(t.blitUboI32),t.blitUboI32=a,2}function Fl(e){let r=xl.get(e);if(!r){const i=rr();r=ur("blit:"+e,{layout:La,vertex:{module:i,entryPoint:"vs_blit"},fragment:{module:i,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),xl.set(e,r)}return r}function Gl(e){return ar(Kn,[t.blitUboBuf,e],()=>p.createBindGroup({layout:_l,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function Dr(e,r,i,a,n,c,m,s,d,f=null){const v=r.blitCursor++,u=Ur(r.blitCursor);if(u===0)return-1;u===2&&(r.grew=!0);const w=v*t.blitUboFloats;t.blitUboI32[w+0]=s|0,t.blitUboI32[w+1]=d|0,t.blitUboI32[w+2]=0,t.blitUboI32[w+3]=0;const g=e.beginRenderPass({colorAttachments:[{view:a,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return g.setViewport(0,0,c,m,0,1),f?g.setScissorRect(f[0],f[1],f[2],f[3]):g.setScissorRect(0,0,c,m),g.setPipeline(Fl(n)),g.setBindGroup(0,Gl(i),[v*t.blitUboStride]),g.draw(3,1,0,0),g.end(),1}t.blitIntoView=(e,r,i,a,n,c,m,s)=>{t.blitUboI32[0]=m|0,t.blitUboI32[1]=s|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,ce.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const d=e.beginRenderPass({colorAttachments:[{view:i,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});d.setViewport(0,0,n,c,0,1),d.setScissorRect(0,0,n,c),d.setPipeline(Fl(a)),d.setBindGroup(0,Gl(r),[0]),d.draw(3,1,0,0),d.end()};function cr(e,r,i,a,n,c,m,s){let d=!0;for(;d&&a>r&&n>i;){d=!1;for(let f=0;f<s.length&&a>r&&n>i;f++){const v=s[f];v[0]<=r&&v[2]>=a&&(v[1]<=i&&v[3]>i&&(i=v[3],d=!0),v[3]>=n&&v[1]<n&&(n=v[1],d=!0)),n>i&&v[1]<=i&&v[3]>=n&&(v[0]<=r&&v[2]>r&&(r=v[2],d=!0),v[2]>=a&&v[0]<a&&(a=v[0],d=!0))}}a>r&&n>i&&e.push([r,i,a-r,n-i,c,m])}function io(e,r,i,a,n,c,m){if(!(n>0&&c>0)||oa())return!1;const s=Math.max(0,Math.ceil(l.shiftCx*l.dpr-1e-6)),d=Math.max(0,Math.ceil(l.shiftCy*l.dpr-1e-6)),f=Math.min(n,Math.floor((l.shiftCx+l.shiftCw)*l.dpr+1e-6)),v=Math.min(c,Math.floor((l.shiftCy+l.shiftCh)*l.dpr+1e-6)),u=f-s,w=v-d,g=Math.abs(l.shiftDxPx),y=Math.abs(l.shiftDyPx);if(u<=0||w<=0||g===0&&y===0||g>=u||y>=w)return!1;const X=[];for(let k=0;k<m.length;k++){const D=m[k],C=Math.max(0,D[0]),M=Math.max(0,D[1]),re=Math.min(n,D[0]+D[2]),I=Math.min(c,D[1]+D[3]);re>C&&I>M&&X.push([C,M,re,I])}const P=[];d>0&&cr(P,0,0,n,d,0,0,X),v<c&&cr(P,0,v,n,c,0,0,X),s>0&&cr(P,0,d,s,v,0,0,X),f<n&&cr(P,f,d,n,v,0,0,X);const Y=Math.max(s,s+l.shiftDxPx),F=Math.min(f,f+l.shiftDxPx),R=Math.max(d,d+l.shiftDyPx),S=Math.min(v,v+l.shiftDyPx);if(F>Y&&S>R&&cr(P,Y,R,F,S,-l.shiftDxPx,-l.shiftDyPx,X),P.length===0)return!0;const b=Ur(r.blitCursor+P.length);if(b===0)return!1;b===2&&(r.grew=!0);const x=e.beginRenderPass({colorAttachments:[{view:a,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});x.setViewport(0,0,n,c,0,1),x.setPipeline(Fl(L));const N=Gl(i);for(let k=0;k<P.length;k++){const D=P[k],C=r.blitCursor++,M=C*t.blitUboFloats;t.blitUboI32[M+0]=D[4]|0,t.blitUboI32[M+1]=D[5]|0,t.blitUboI32[M+2]=0,t.blitUboI32[M+3]=0,x.setScissorRect(D[0],D[1],D[2],D[3]),x.setBindGroup(0,N,[C*t.blitUboStride]),x.draw(3,1,0,0)}return x.end(),!0}function Ol(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let i=t.postUboCap;for(;i<e;)i*=2;if(i*t.postUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.postUboStride)),i<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=i,t.postUboBuf=p.createBuffer({size:i*t.postUboStride,usage:Rt|Je});const a=new Float32Array(i*t.postUboFloats);return a.set(t.postUboCpu),t.postUboCpu=a,2}function El(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let i=Math.max(64,t.blurCsUboCap||64);for(;i<e;)i*=2;if(i*t.blurCsUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),i<e)return 0;const a=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=i,t.blurCsUboBuf=p.createBuffer({size:i*t.blurCsUboStride,usage:Rt|Je});const n=new Float32Array(i*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),a?2:1}function ro(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof p.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function",r=t.gen;e&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"));try{const i=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=p.createBindGroupLayout({entries:[{binding:0,visibility:i,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:i,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:i,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:i,sampler:{type:"filtering"}},{binding:4,visibility:i,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=p.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=p.createShaderModule({label:"invar-blur-cs",code:en})}catch(i){return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,fe.log("invar webgpu blur compute setup failed (staying on render pass): "+i),!1}return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(i=>{if(t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return;const a=i&&i.find(Boolean);a&&(t.blurCsFailed=!0,t.blurCsReady=!1,fe.log("invar webgpu blur compute setup scope error (staying on render pass): "+(a.message||a)))},()=>{}),!0}function lo(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!ro())return;t.blurCsCompiling=!0;const e=t.gen,r=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(r.map(i=>p.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:i}}))).then(i=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!i||i.some(a=>!a)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:i[0],down4:i[1],blurHv:i[2],blurHvWide:i[3],blurHvDual:i[4]},t.blurCsReady=!0}},i=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,fe.log("invar webgpu blur compute compile failed (staying on render pass): "+i)})}function Di(e){if(!(e>.3))return!0;const r=Math.ceil(e*3);return r+(r&1)<=Bs}function Il(e=!1){return fe.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||lo(),!1)}function ao(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof p.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function",r=t.gen;e&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"));try{const i=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=p.createBindGroupLayout({entries:[{binding:0,visibility:i,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:i,buffer:{type:"read-only-storage"}},{binding:2,visibility:i,buffer:{type:"storage"}},{binding:3,visibility:i,buffer:{type:"storage"}},{binding:4,visibility:i,buffer:{type:"storage"}},{binding:5,visibility:i,buffer:{type:"storage"}}]}),t.cullCsLayout=p.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=p.createShaderModule({label:"invar-cull-cs",code:sn})}catch(i){return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,fe.log("invar webgpu cull compute setup failed (staying on direct draw): "+i),!1}return e&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(i=>{if(t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return;const a=i&&i.find(Boolean);a&&(t.cullCsFailed=!0,t.cullCsReady=!1,fe.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(a.message||a)))},()=>{}),!0}function so(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!ao())return;t.cullCsCompiling=!0;const e=t.gen,r=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(r.map(async i=>p.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:i}}))).then(i=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!i||i.some(a=>!a)){t.cullCsFailed=!0;return}t.cullCsPipes={count:i[0],scan:i[1],scatter:i[2]},t.cullCsReady=!0}},i=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,fe.log("invar webgpu cull compute compile failed (staying on direct draw): "+i)})}function no(e=!1){return!Ni()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||so(),!1)}function oo(e,r){const i=`fast:${e}:${r}`,a=t.cullRenderPipes.get(i);if(a)return a;if(t.cullRenderFailed.has(i)||t.cullRenderPending.has(i)||t.lost||l.stopped)return null;if(typeof p.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(i),null;t.cullRenderPending.add(i);const n=t.gen;let c;try{const m=Ul(e,r);m.vertex={...m.vertex,constants:{USE_CULL_IDX:!0}},c=p.createRenderPipelineAsync(m)}catch(m){return t.cullRenderPending.delete(i),t.cullRenderFailed.add(i),fe.log("invar webgpu cull fast pipeline error ("+i+"): "+m),null}return c.then(m=>{if(t.cullRenderPending.delete(i),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!m){t.cullRenderFailed.add(i);return}t.cullRenderPipes.set(i,m)}},m=>{t.cullRenderPending.delete(i),t.cullRenderFailed.add(i),fe.log("invar webgpu cull fast pipeline compile failed ("+i+"): "+m)}),null}function co(e,r,i,a){const n=`basic:${e}:${r}:${i}:${a?1:0}`,c=t.cullRenderPipes.get(n);if(c)return c;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof p.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const m=t.gen;let s;try{const d=Mr(e,r,i,a,H);d.vertex={...d.vertex,constants:{USE_CULL_IDX:!0}},s=p.createRenderPipelineAsync(d)}catch(d){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),fe.log("invar webgpu cull basic pipeline error ("+n+"): "+d),null}return s.then(d=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==m||l.deviceGen!==m||l.activeBackendKind!=="webgpu")){if(!d){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,d)}},d=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),fe.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+d)}),null}function Bl(e,r,i){let a=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const d=!!t.cullIdxBuf;let f=Math.max(65536,t.cullIdxCap||65536);for(;f<e;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=f,t.cullIdxBuf=p.createBuffer({size:f*4,usage:Ui|Je}),t.frameBg=null,t.cullBg=null,d&&(a=!0)}if(Math.max(16,r*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||r>t.cullWgCap){const d=!!t.wgCountsBuf;let f=Math.max(512,t.cullWgCap||512);for(;f<r;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<r)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=f,t.wgCountsBuf=p.createBuffer({size:f*4,usage:Ui|Je}),t.wgOffsetsBuf=p.createBuffer({size:f*4,usage:Ui|Je}),t.cullBg=null,d&&(a=!0)}if(Math.max(64,i*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||i>t.indirectCap){const d=!!t.indirectBuf;let f=Math.max(64,t.indirectCap||64);for(;f<i;)f*=2;if(f*16>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/16)),f<i)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=f,t.indirectBuf=p.createBuffer({size:f*16,usage:Ui|Ns|Je}),t.cullBg=null,d&&(a=!0)}if(Math.max(t.cullUboStride,i*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||i>t.cullUboCap){const d=!!t.cullUboBuf;let f=Math.max(64,t.cullUboCap||64);for(;f<i;)f*=2;if(f*t.cullUboStride>t.maxUboBufBytes&&(f=Math.floor(t.maxUboBufBytes/t.cullUboStride)),f<i)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=f,t.cullUboBuf=p.createBuffer({size:f*t.cullUboStride,usage:Rt|Je});const v=new Float32Array(f*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,Yi(t),d&&(a=!0)}return a?2:1}function Fa(){return t.cullBg||(t.cullBg=p.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function Ye(e,r,i,a,n,c,m,s,d,f,v,u,w,g=0,y=null,X=0,P=0,Y=0,F=0,R=0,S=0,b=0,x=0,N=0){const k=r.blurCsCursor++,D=El(r.blurCsCursor);if(D===0)return-1;D===2&&(r.grew=!0);const C=k*t.blurCsUboFloats,M=t.blurCsUboCpu,re=t.blurCsUboU32;re[C+0]=d>>>0,re[C+1]=f>>>0,re[C+2]=u>>>0,re[C+3]=w>>>0,M[C+4]=m,M[C+5]=s,M[C+6]=1/n,M[C+7]=1/c,M[C+8]=g,M[C+9]=X,M[C+10]=P,M[C+11]=N,M[C+12]=Y,M[C+13]=F,M[C+14]=R,M[C+15]=S,M[C+16]=b,M[C+17]=x,M[C+18]=0,M[C+19]=0;const I=y||t.standView,ee=ar(Yn,[t.blurCsUboBuf,a,I,v],()=>p.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:a},{binding:2,resource:I},{binding:3,resource:li},{binding:4,resource:v}]}));e.setPipeline(i),e.setBindGroup(0,ee,[k*t.blurCsUboStride]);const T=i===t.blurCsPipes.blurHv||i===t.blurCsPipes.blurHvWide||i===t.blurCsPipes.blurHvDual,U=N?u+2:u,_=N?w+2:w,G=T?U+3>>2:U+15>>4,$=T?_+63>>6:_+15>>4;return e.dispatchWorkgroups(Math.max(1,G),Math.max(1,$),1),1}function Wl(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let i=t.adUboCap;for(;i<e;)i*=2;if(i*t.adUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.adUboStride)),i<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=i,t.adUboBuf=p.createBuffer({size:i*t.adUboStride,usage:Rt|Je});const a=new Float32Array(i*t.adUboFloats);return a.set(t.adUboCpu),t.adUboCpu=a,2}function uo(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let i=t.meshUboCap;for(;i<e;)i*=2;if(i*t.meshUboStride>t.maxUboBufBytes&&(i=Math.floor(t.maxUboBufBytes/t.meshUboStride)),i<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=i,t.meshUboBuf=p.createBuffer({size:i*t.meshUboStride,usage:Rt|Je});const a=new Float32Array(i*t.meshUboFloats);return a.set(t.meshUboCpu),t.meshUboCpu=a,!0}function Bt(e,r,i,a=!1,n=!1,c=!1){Hi(e)||(c=!0);const m=Rr(e,r,i,n,c);if(m>=0){const f=t.pipeArr[m];if(f)return f}const s=`${e}:${r}:${i}:${n?1:0}:${c?1:0}`,d=t.pipelines.get(s);if(d)return m>=0&&(t.pipeArr[m]=d),d;if(a)try{const f=c?Zn():H;if(!f)return null;const v=p.createRenderPipeline(Mr(e,r,i,n,f));return t.pipelines.set(s,v),m>=0&&(t.pipeArr[m]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&je(e,r,i,!1,!0,c),Bt(e,r,i,!1,!1,c)):(je(e,r,i,!0,!1,c),null)}function ur(e,r){const i=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function",a=t.gen;i&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"));let n;try{n=p.createRenderPipeline(r)}catch(c){throw i&&Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>{}),c}return i&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(c=>{if(l.stopped||t.lost||t.gen!==a||l.deviceGen!==a||l.activeBackendKind!=="webgpu")return;const m=c.find(Boolean);m&&(fe.log("invar webgpu sync pipeline scope error ("+e+"): "+(m.message||m)),Zt(0,()=>Et("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function Ga(e="rgba8unorm"){let r=vl.get(e);if(!r)try{const i=yr();r=ur("mip:"+e,{layout:Ln,vertex:{module:i,entryPoint:"vs_mip"},fragment:{module:i,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),vl.set(e,r)}catch{return e!=="rgba8unorm"?Ga("rgba8unorm"):null}return r}t.getMipPipeline=Ga;function fo(e,r){const i=`${e}:${r}`;let a=t.postPipes.get(i);if(!a){const n=wr();a=ur("post:"+i,{layout:wa,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:r}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(i,a)}return a}function Nl(e){let r=t.adPipes.get(e);if(!r){const i=fi();r=ur("ad:"+e,{layout:Sa,vertex:{module:i,entryPoint:"vs_ad_quad"},fragment:{module:i,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,r)}return r}function po(e){let r=t.meshPipes.get(e);if(!r){const i=pi();let a,n=15;e===0?a={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?a={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?a={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,a={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),r=ur("mesh:"+e,{layout:ka,vertex:{module:i,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:i,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:a,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,r)}return r}function Qe(e,r,i,a){const n=p.createTexture({size:[e,r,1],format:i,usage:a});return{tex:n,view:n.createView(),w:e,h:r,fmt:i}}function $i(e,r){if(r)if(e&&e.deferDestroy)e.deferDestroy.push(r);else try{r.destroy()}catch{}}function _i(e,r){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const i=e.deferDestroy;if(e.deferDestroy=[],r&&typeof ce.onSubmittedWorkDone=="function")ce.onSubmittedWorkDone().then(()=>{for(const a of i)try{a.destroy()}catch{}},()=>{});else for(const a of i)try{a.destroy()}catch{}}function mo(e,r,i,a,n,c=null){e.lvSets||(e.lvSets=new Map);const m=a+":"+n;let s=e.lvSets.get(m);if(!s||s.w<r||s.h<i){const d=Math.max(s?s.w:0,r),f=Math.max(s?s.h:0,i);if(s){if(s.lv)for(const R of s.lv)R&&R.tex&&$i(c,R.tex);if(s.lvTmp)for(const R of s.lvTmp)R&&R.tex&&$i(c,R.tex)}const v=R=>ct|rt|(R==="rgba8unorm"?br:0)|Lt|gt,u=v(a),w=v(n),g=d+1>>1,y=f+1>>1,X=g+1>>1,P=y+1>>1,Y=X+1>>1,F=P+1>>1;s={lv:[Qe(d,f,a,u),Qe(g,y,n,w),Qe(X,P,n,w),Qe(Y,F,n,w),Qe(d,f,n,w)],lvTmp:[null,Qe(g,y,n,w),Qe(X,P,n,w),Qe(Y,F,n,w)],w:d,h:f},e.lvSets.set(m,s)}e.lv=s.lv,e.lvTmp=s.lvTmp,e.lvW=s.w,e.lvH=s.h}function Oa(e,r,i,a=null){if(e.lensLv&&e.lensW>=r&&e.lensH>=i)return;const n=Math.max(e.lensW||0,r),c=Math.max(e.lensH||0,i);if(e.lensLv)for(const u of e.lensLv)u&&u.tex&&$i(a,u.tex);const m=ct|rt|br|Lt,s=n+1>>1,d=c+1>>1,f=s+1>>1,v=d+1>>1;e.lensLv=[Qe(n,c,"rgba8unorm",m),Qe(s,d,"rgba8unorm",m),Qe(f,v,"rgba8unorm",m),Qe(n,c,"rgba8unorm",m)],e.lensW=n,e.lensH=c}function vo(e,r,i,a,n=null){e.blTex||(e.blTex=[null,null,null,null]);const c=e.blTex[r];if(c&&c.w===i&&c.h===a)return c;c&&c.tex&&$i(n,c.tex);const m=ct|rt|Lt|gt;return e.blTex[r]=Qe(i,a,"rgba8unorm",m),e.blTex[r]}function Ea(e,r,i,a=null){if(e.blPy&&e.blPyW>=r&&e.blPyH>=i)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,r),c=Math.max(e.blPyH||0,i);if(e.blPy)for(const g of e.blPy)g&&g.tex&&$i(a,g.tex);const m=ct|rt|br|Lt|gt,s=n+1>>1,d=c+1>>1,f=s+1>>1,v=d+1>>1,u=f+1>>1,w=v+1>>1;e.blPy=[Qe(n,c,"rgba8unorm",m),Qe(s,d,"rgba8unorm",m),Qe(f,v,"rgba8unorm",m),Qe(u,w,"rgba8unorm",m),Qe(n,c,"rgba8unorm",m)],e.blPyW=n,e.blPyH=c}function Ia(e){return e.glassSlots||(e.glassSlots=Array.from({length:mr},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Ba(e){if(!e.adTex){const r=ct|rt|Lt|gt;e.adTex=[Qe(Xt,1,"rgba8unorm",r),Qe(Xt,1,"rgba8unorm",r)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=Qe(Br,Xt,"rgba8unorm",ct|rt)),!e.veilTex){const r=ct|rt|Lt|gt;e.veilTex=[Qe(Pi,1,"rgba8unorm",r),Qe(Pi,1,"rgba8unorm",r)],e.veilCur=0}}function Wa(e,r){const i=r.k>0?.55:.3;return r.dualScale&&r.sg<=i?r.k>0?e.lvTmp[r.k]:e.lv[4]:r.progressive||r.contained&&r.k===0?e.lv[4]:e.lv[r.k]}function _o(e,r,i,a){const[n,c]=ra(e),m=e.progressive?0:e.k,s=1<<m,d=Mi(),f=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)Qt[v]=e.gb[v];if(aa.set(e.shape),la.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,Ke[0]=d/s/i,Ke[1]=d/s/a,Ke[2]=-e.px0/s/i,Ke[3]=-f/s/a,e.progressive){const v=e.h-(e.visY+e.visH);Ge[0]=(e.visX+.5)/i,Ge[1]=(v+.5)/a,Ge[2]=(e.visX+e.visW-.5)/i,Ge[3]=(v+e.visH-.5)/a}else Ge[0]=.5/i,Ge[1]=.5/a,Ge[2]=(n[m]-.5)/i,Ge[3]=(c[m]-.5)/a;return r}function Na(e,r,i,a){const n=Ia(e);for(let c=0;c<mr;c++){const m=n[c];if(!m.valid||!m.tex||m.underN!==l.underNowN||m.picked!==l.underPicked||!m.key||m.key.length!==i.length)continue;let s=!0;for(let d=0;d<i.length;d++)if(m.key[d]!==i[d]){s=!1;break}if(!(!s||!hs(m.grab,r))&&Us(m.under,m.refs,a))return m}for(let c=0;c<mr;c++){const m=n[c];if(!m.valid||!m.tex||m.underN!==l.underNowN||m.picked!==l.underPicked||!m.key||m.key.length!==i.length)continue;let s=!0;for(let f=0;f<i.length;f++)if(m.key[f]!==i[f]){s=!1;break}if(!s)continue;const d=Ss(m,r,a,i[2]);if(d&&Ds(m.under,m.refs,a,d[0],d[1],r,m.grab,i[2],i[0],i[1]))return m}return null}function xo(e,r,i,a,n,c=null){const m=Ia(r),s=Wa(r,i);let d=-1,f=1/0,v=-1,u=1/0;for(let F=0;F<mr;F++){if(n&&n.has(F)||Wi.has(m[F]))continue;const R=m[F];if(!R.valid){d=F;break}R.lastFrame<f&&(f=R.lastFrame,d=F),R.tex&&R.bw===s.w&&R.bh===s.h&&R.fmt===s.fmt&&R.lastFrame<u&&(u=R.lastFrame,v=F)}d>=0&&m[d].valid&&v>=0&&(u===f||u<a-1)&&(d=v),d<0&&(d=0);const w=m[d],g=w.tex,y=w.view,X=w.bw,P=w.bh,Y=w.fmt;if(w.tex=s.tex,w.view=s.view,w.bw=s.w,w.bh=s.h,w.fmt=s.fmt,w.valid=!1,w.refs=null,w.lastFrame=a,g&&X===s.w&&P===s.h&&Y===s.fmt)s.tex=g,s.view=y;else{g&&$i(c,g);const F=ct|rt|(s.fmt==="rgba8unorm"?br:0)|Lt|gt,R=p.createTexture({size:[s.w,s.h,1],format:s.fmt,usage:F});s.tex=R,s.view=R.createView()}return{slot:w,idx:d}}function go(e,r,i,a){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,q*64))&&(e.under=new Float32Array(Math.max(l.underNowN,q)));const n=e.under;let c=null,m=0;for(let d=0;d<l.underPicked;d++){const f=l.underIdx[d]*q,v=l.f32[f+20];if(v<0){const u=Zl.get(v);if(!u||v===l.f32[a*q+20])return;(c??=[])[d]=u}for(let u=0;u<q;u++)n[m+u]=l.f32[f+u];m+=q}for(let d=0;d<l.underRowsN;d+=2){const f=l.underRows[d]*q,v=l.underRows[d+1]*q;n.set(l.f32.subarray(f,v),m),m+=v-f}e.underN=l.underNowN,e.picked=l.underPicked,e.key=i.slice(),e.grab={...r,shape:r.shape.slice(0,r.n*4),rad:r.rad.slice(0,r.n*4),edge:r.edge?r.edge.slice():null};const s=a*q;e.gx=l.f32[s],e.gy=l.f32[s+1],e.gw=l.f32[s+2],e.gh=l.f32[s+3],e.gkind=l.f32[s+5],e.refs=c,e.valid=!0}function Ue(e,r,i,a,n,c,m,s,d,f,v,u,w=!1,g=null,y=null,X=null,P=null,Y=null){const F=r.postCursor++,R=Ol(r.postCursor);if(R===0)return-1;R===2&&(r.grew=!0);const S=F*t.postUboFloats,b=t.postUboCpu;if(b[S+0]=1/i.w,b[S+1]=1/i.h,b[S+2]=d,b[S+3]=f,b[S+4]=(a-.5)/i.w,b[S+5]=(n-.5)/i.h,b[S+6]=v,b[S+7]=u,g){const M=Math.min(36,g.length);for(let re=0;re<M;re++)b[S+8+re]=g[re];for(let re=M;re<36;re++)b[S+8+re]=0}else b.fill(0,S+8,S+44);const x=y?y.view:t.standView,N=X?X.view:t.standView,k=P?P.view:t.standView,D=ar(Nn,[t.postUboBuf,i.view,x,N,k],()=>p.createBindGroup({layout:pl,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:i.view},{binding:2,resource:x},{binding:3,resource:N},{binding:4,resource:k},{binding:5,resource:li}]})),C=e.beginRenderPass({colorAttachments:[{view:c.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return C.setViewport(0,0,m,s,0,1),Y?C.setScissorRect(Y[0],Y[1],Y[2],Y[3]):C.setScissorRect(0,0,m,s),C.setPipeline(fo(d,c.fmt)),C.setBindGroup(0,D,[F*t.postUboStride]),C.draw(3,1,0,0),C.end(),1}function bo(e,r,i,a,n,c,m,s,d=!1){const f=s.w,v=s.h,u=s.k,w=s.contained,g=s.top-(s.pb0+v),y=fe.env("INVAR_WEB_BLUR_FUSED")!=="0"&&fe.env("INVAR_BLUR_FUSED")!=="0",X=!s.through&&Il(d),P=X?t.blurCsPipes:null,Y=X&&!w&&!s.progressive&&(u>=1||(s.dualScale||s.sg>.3)&&Di(s.sg)),F=s.through?n:"rgba8unorm",R=s.through?"rgb10a2unorm":"rgba8unorm";if(mo(i,f,v,F,R,r),!Y&&Dr(e,r,a,i.lv[0].view,i.lv[0].fmt,f,v,s.px0,g)<0)return-1;const[S,b]=ra(s),x=i.lv,N=i.lvTmp;let k=null;const D=()=>(k||(k=e.beginComputePass()),k),C=()=>{k&&(k.end(),k=null)};if(s.dualScale){const ee=(s.dualWsp>0?s.dualWsp:14)*Mi()/8,T=.75*(1-1/64)/3+1/6,U=Math.sqrt(Math.max(ee*ee-T,0)),_=X&&Di(U);if(X){const A=D();if(Y){if(Ye(A,r,P.down2,a,c,m,s.px0,g,f,v,x[1].view,S[1],b[1])<0)return C(),-1}else if(Ye(A,r,P.down2,x[0].view,x[0].w,x[0].h,0,0,S[0],b[0],x[1].view,S[1],b[1])<0)return C(),-1;const ne=U>.3&&_?N[3]:x[3];if(u===1&&U>=vr&&y){if(Ye(A,r,P.down4,x[1].view,x[1].w,x[1].h,0,0,S[1],b[1],ne.view,S[3],b[3])<0)return C(),-1}else if(Ye(A,r,P.down2,x[1].view,x[1].w,x[1].h,0,0,S[1],b[1],x[2].view,S[2],b[2])<0||Ye(A,r,P.down2,x[2].view,x[2].w,x[2].h,0,0,S[2],b[2],ne.view,S[3],b[3])<0)return C(),-1;if(U>.3){if(_){if(Ye(A,r,P.blurHvWide,N[3].view,N[3].w,N[3].h,0,0,S[3],b[3],x[3].view,S[3],b[3],U)<0)return C(),-1}else if(C(),Ue(e,r,x[3],S[3],b[3],N[3],S[3],b[3],6,U,1,0)<0||Ue(e,r,N[3],S[3],b[3],x[3],S[3],b[3],6,U,0,1)<0)return-1}}else{if(Ue(e,r,x[0],S[0],b[0],x[1],S[1],b[1],1,0,0,0)<0)return-1;if(u===1&&U>=vr&&y){if(Ue(e,r,x[1],S[1],b[1],x[3],S[3],b[3],8,0,0,0)<0)return-1}else for(let A=2;A<=3;A++)if(Ue(e,r,x[A-1],S[A-1],b[A-1],x[A],S[A],b[A],1,0,0,0)<0)return-1;if(U>.3&&(Ue(e,r,x[3],S[3],b[3],N[3],S[3],b[3],6,U,1,0)<0||Ue(e,r,N[3],S[3],b[3],x[3],S[3],b[3],6,U,0,1)<0))return-1}const G=1<<3-u,$=x[3].w,xe=x[3].h,Q=(S[3]-.5)/$,W=(b[3]-.5)/xe,V=1-s.dualW,se=u>0?.277:0,le=1/(G*$),te=1/(G*xe),be=1/$,B=1/xe,pe=u>0?.55:.3,J=u>0?N[u]:x[4];if(s.sg>pe)if(X&&Di(s.sg)){const A=D();if(Y&&u===0){if(Ye(A,r,P.blurHvDual,a,c,m,s.px0,g,f,v,x[0].view,S[0],b[0],s.sg,x[3].view,V,se,le,te,be,B,Q,W)<0)return C(),-1}else{if(Ye(A,r,P.blurHvDual,x[u].view,x[u].w,x[u].h,0,0,S[u],b[u],J.view,S[u],b[u],s.sg,x[3].view,V,se,le,te,be,B,Q,W)<0)return C(),-1;if(u>0){const ne=x[u];x[u]=N[u],N[u]=ne}else{const ne=x[0];x[0]=x[4],x[4]=ne}}C()}else{C();const A=Ti;if(A.fill(0),A[16]=Q,A[17]=W,A[18]=V,A[19]=se,A[20]=le,A[21]=te,A[22]=be,A[23]=B,Ue(e,r,x[u],S[u],b[u],J,S[u],b[u],2,s.sg,1,0)<0||Ue(e,r,J,S[u],b[u],x[u],S[u],b[u],5,s.sg,0,1,!1,A,null,null,x[3])<0)return-1}else if(X){const A=D(),ne=Y&&u===0?a:x[u].view,ve=Y&&u===0?c:x[u].w,bt=Y&&u===0?m:x[u].h,Li=Y&&u===0?s.px0:0,Wt=Y&&u===0?g:0;if(Ye(A,r,P.blurHvDual,ne,ve,bt,Li,Wt,S[u],b[u],J.view,S[u],b[u],0,x[3].view,V,se,le,te,be,B,Q,W)<0)return C(),-1;C()}else{C();const A=Ti;if(A.fill(0),A[16]=Q,A[17]=W,A[18]=V,A[19]=se,A[20]=le,A[21]=te,A[22]=be,A[23]=B,Ue(e,r,x[u],S[u],b[u],J,S[u],b[u],5,0,0,0,!1,A,null,null,x[3])<0)return-1}return 1}if(s.progressive){if(w){const _=Mi(),G=Ti;if(G.set(s.edge),G[0]=s.px0/_,G[1]=g/_,G[2]=1/_,G[3]=1/_,Ue(e,r,x[0],f,v,x[4],f,v,3,0,0,0,!1,G)<0||Dr(e,r,x[4].view,x[0].view,x[0].fmt,f,v,0,0)<0)return-1}let I=0;for(let _=1;_<=u;_++){const G=Ts(s.sp,_,u),$=I+.75*(1<<2*_-2),xe=Math.max(G*G-$,0),Q=Math.sqrt(xe)/(1<<_),W=N[_];if(X&&(Q<=.3||Di(Q))){const V=D();if(Q>.3){if(Ye(V,r,P.down2,x[_-1].view,x[_-1].w,x[_-1].h,0,0,S[_-1],b[_-1],W.view,S[_],b[_])<0||Ye(V,r,P.blurHv,W.view,W.w,W.h,0,0,S[_],b[_],x[_].view,S[_],b[_],Q)<0)return C(),-1}else if(Ye(V,r,P.down2,x[_-1].view,x[_-1].w,x[_-1].h,0,0,S[_-1],b[_-1],x[_].view,S[_],b[_])<0)return C(),-1}else{C();const V=S[_]*b[_]<=ls;if(y&&Q>.3&&(V?Q<=as:Q<=ss)){if(Ue(e,r,x[_-1],S[_-1],b[_-1],W,S[_],b[_],1,0,0,0)<0||(ds(Q,!V,Ti),Ue(e,r,W,S[_],b[_],x[_],S[_],b[_],7,Q,0,0,!1,Ti)<0))return-1}else if(Ue(e,r,x[_-1],S[_-1],b[_-1],x[_],S[_],b[_],1,0,0,0)<0||Q>.3&&(Ue(e,r,x[_],S[_],b[_],W,S[_],b[_],2,Q,1,0)<0||Ue(e,r,W,S[_],b[_],x[_],S[_],b[_],2,Q,0,1)<0))return-1}I=Math.max($,G*G)}C();const ee=Mi(),T=Ti;T.fill(0),T[0]=s.px0/ee,T[1]=g/ee,T[2]=1/ee,T[3]=1/ee;for(let _=0;_<4;_++)T[4+_]=s.fade[_],T[8+_]=s.fadex[_];T[12]=s.sp,T[13]=u;for(let _=0;_<4;_++){const G=1<<_,$=x[_].w,xe=x[_].h;T[16+_*4+0]=1/(G*$),T[16+_*4+1]=1/(G*xe),T[16+_*4+2]=(S[_]-.5)/$,T[16+_*4+3]=(b[_]-.5)/xe}const U=s.h-(s.visY+s.visH);return Ue(e,r,x[0],f,v,x[4],f,v,4,0,0,0,!1,T,x[1],x[2],x[3],[s.visX,U,s.visW,s.visH])<0?-1:1}if(w){const I=Mi(),ee=Ti;if(ee.set(s.edge),ee[0]=s.px0/I,ee[1]=g/I,ee[2]=1/I,ee[3]=1/I,Ue(e,r,x[0],f,v,x[4],f,v,3,0,0,0,!1,ee)<0)return-1}const M=s.sg>.3,re=M&&X&&Di(s.sg);if(X&&(u>=1||re)){const I=D();if(u>=2&&!w&&M&&(u>=3||s.sg>=vr)&&y){const ee=u===2&&re?N[2]:x[2];if(Y){if(Ye(I,r,P.down4,a,c,m,s.px0,g,f,v,ee.view,S[2],b[2])<0)return C(),-1}else if(Ye(I,r,P.down4,x[0].view,x[0].w,x[0].h,0,0,S[0],b[0],ee.view,S[2],b[2])<0)return C(),-1;for(let T=3;T<=u;T++){const U=T===u&&re?N[T]:x[T];if(Ye(I,r,P.down2,x[T-1].view,x[T-1].w,x[T-1].h,0,0,S[T-1],b[T-1],U.view,S[T],b[T])<0)return C(),-1}}else for(let ee=1;ee<=u;ee++){const T=ee===u&&re?N[ee]:x[ee];if(ee===1&&Y){if(Ye(I,r,P.down2,a,c,m,s.px0,g,f,v,T.view,S[1],b[1])<0)return C(),-1}else{const U=ee===1&&w?x[4]:x[ee-1];if(Ye(I,r,P.down2,U.view,U.w,U.h,0,0,S[ee-1],b[ee-1],T.view,S[ee],b[ee])<0)return C(),-1}}if(re){if(u===0)if(Y){if(Ye(I,r,P.blurHv,a,c,m,s.px0,g,f,v,x[0].view,S[0],b[0],s.sg)<0)return C(),-1}else{if(Ye(I,r,P.blurHv,x[4].view,x[4].w,x[4].h,0,0,S[0],b[0],x[0].view,S[0],b[0],s.sg)<0)return C(),-1;const ee=x[4];x[4]=x[0],x[0]=ee}else if(Ye(I,r,P.blurHv,N[u].view,N[u].w,N[u].h,0,0,S[u],b[u],x[u].view,S[u],b[u],s.sg)<0)return C(),-1;return C(),1}C()}else if(u>=2&&!w&&M&&(u>=3||s.sg>=vr)&&y){if(Ue(e,r,x[0],S[0],b[0],x[2],S[2],b[2],8,0,0,0)<0)return-1;for(let I=3;I<=u;I++)if(Ue(e,r,x[I-1],S[I-1],b[I-1],x[I],S[I],b[I],1,0,0,0)<0)return-1}else for(let I=1;I<=u;I++)if(Ue(e,r,I===1&&w?x[4]:x[I-1],S[I-1],b[I-1],x[I],S[I],b[I],1,0,0,0)<0)return-1;if(M){const I=Wa(i,s),ee=w&&u===0?x[0]:u>0?N[u]:x[4];if(Ue(e,r,I,S[u],b[u],ee,S[u],b[u],2,s.sg,1,0)<0||Ue(e,r,ee,S[u],b[u],I,S[u],b[u],2,s.sg,0,1)<0)return-1}return 1}function Vl(e,r,i,a,n,c,m,s,d,f){const v=r.adCursor++,u=Wl(r.adCursor);if(u===0)return-1;u===2&&(r.grew=!0);const w=v*t.adUboFloats,g=t.adUboCpu;g[w+0]=Ke[0],g[w+1]=Ke[1],g[w+2]=Ke[2],g[w+3]=Ke[3],g[w+4]=Ge[0],g[w+5]=Ge[1],g[w+6]=Ge[2],g[w+7]=Ge[3],g[w+8]=s[0],g[w+9]=s[1],g[w+10]=s[2],g[w+11]=s[3],g[w+12]=d[0],g[w+13]=d[1],g[w+14]=d[2],g[w+15]=d[3],g[w+16]=f[0],g[w+17]=f[1],g[w+18]=f[2],g[w+19]=f[3];const y=n||t.standView,X=c||t.standView,P=m||t.standView,Y=ar(Vn,[t.adUboBuf,y,X,P],()=>p.createBindGroup({layout:dl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:y},{binding:2,resource:X},{binding:3,resource:P},{binding:4,resource:li}]}));return e.setScissorRect(a[0],a[1],a[2],a[3]),e.setBindGroup(0,Y,[v*t.adUboStride]),e.draw(3,1,0,0),1}function ho(e,r,i,a,n,c){if(!n.length||!a)return 1;Ba(i);const m=i.adCur,s=1-m,d=n.some(v=>v.isDark>0);if(d){const v=e.beginRenderPass({colorAttachments:[{view:i.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,Br,Xt,0,1),v.setPipeline(Nl("fs_ad_peak"));for(const u of n)if(!(u.isDark<=0)&&Vl(v,r,"fs_ad_peak",[0,u.sid,Br,1],a,null,null,[u.cx,u.cy,u.hx,u.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:i.adTex[m].tex},{texture:i.adTex[s].tex},[Xt,1,1]);const f=e.beginRenderPass({colorAttachments:[{view:i.adTex[s].view,loadOp:"load",storeOp:"store"}]});f.setViewport(0,0,Xt,1,0,1),f.setPipeline(Nl("fs_ad"));for(const v of n)if(Vl(f,r,"fs_ad",[v.sid,0,1,1],a,i.adTex[m].view,d?i.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),c,v.sid],[0,0,0,0])<0)return f.end(),-1;return f.end(),i.adCur=s,1}function yo(e,r,i,a,n,c,m,s,d,f,v=null,u=null){if(l.adMode<=0||!a)return 1;const w=l.f32[n*q+20];let g=null,y=0,X=0,P=!1;for(let Y=c;Y<m;Y++){const F=Y*q,R=Math.round(l.f32[F+5]);if((R===5||R===6)&&l.f32[F+20]<0&&l.f32[F+20]!==w){if(!v)break;P=!0;continue}if(R!==7||l.f32[F+23]>=0||l.f32[F+6]>=0)continue;const S=v?v[Y]:0;if(P?S!==(w|0):S<0)continue;const b=Math.round(-l.f32[F+6])-1;if(b<0||b>=Pi)continue;const x=l.veil.slots[b];if(x.updated===f)continue;g||(u&&u(),Ba(i),y=i.veilCur,X=1-y,e.copyTextureToTexture({texture:i.veilTex[y].tex},{texture:i.veilTex[X].tex},[Pi,1,1]),g=e.beginRenderPass({colorAttachments:[{view:i.veilTex[X].view,loadOp:"load",storeOp:"store"}]}),g.setViewport(0,0,Pi,1,0,1),g.setPipeline(Nl("fs_veil")));const[N,k,D,C]=ps(l.f32,F);if(Vl(g,r,"fs_veil",[b,0,1,1],a,i.veilTex[y].view,null,[N,k,D,C],[x.isNew?1:0,d,b,cs],[l.f32[F+8],l.f32[F+9],l.f32[F+10],1])<0)return g.end(),-1;x.isNew?x.settleLeft=0:s?x.settleLeft=os:x.settleLeft=Math.max(x.settleLeft-d,0),x.isNew=!1,x.updated=f,x.cx=N,x.cy=k,x.hx=D,x.hy=C}return g&&(g.end(),i.veilCur=X),1}function Va(e,r,i,a,n,c,m,s,d,f,v,u,w,g,y,X=1,P=!1,Y=!0,F=null,R=!1,S=!1,b=!1,x=!1,N=null,k=null,D=!0){const C=(l.fastRectOn?vi("rect",c,P):null)||Bt(0,c,"premul",P);if(!C)return 0;const M=Tr(),re=(j,Se,ke,St,ut,ft,at=0)=>{const ht=r.uboCursor++,yt=t.uboBuf;if(!Cl(r.uboCursor))return-1;t.uboBuf!==yt&&(r.grew=!0);const ae=ht*t.uboFloats,he=t.uboCpu,Re=t.uboI32;if(he[ae+0]=j,he[ae+1]=Se,he[ae+2]=ke,Re[ae+3]=St|0,he[ae+4]=ut,he[ae+5]=ft,he[ae+6]=Math.cos(l.glassLightAngle),he[ae+7]=Math.sin(l.glassLightAngle),he[ae+8]=Qt[0],he[ae+9]=Qt[1],he[ae+10]=Qt[2],he[ae+11]=Qt[3],he[ae+12]=Ke[0],he[ae+13]=Ke[1],he[ae+14]=Ke[2],he[ae+15]=Ke[3],he[ae+16]=Ge[0],he[ae+17]=Ge[1],he[ae+18]=Ge[2],he[ae+19]=Ge[3],he[ae+20]=l.gthrough,he[ae+21]=T!==n?1:0,he[ae+22]=0,he[ae+23]=0,Re[ae+24]=l.gn|0,Re[ae+25]=l.gadN|0,Re[ae+26]=l.adCurMask|0,Re[ae+27]=at|0,l.gn>0){const Oe=Math.min(l.gn,8)*4;for(let E=0;E<Oe;E++)he[ae+28+E]=aa[E],he[ae+60+E]=la[E]}if(l.gadN>0){const Oe=Math.min(l.gadN,16)*4;for(let E=0;E<Oe;E++)he[ae+92+E]=xs[E]}return ht};let I=null,ee=a,T=n,U=c,_=[0,0,m,s],G=null,$=null,xe=null,Q=null,W=null,V=null,se=-1,le=-1,te=-1,be=!0;const B=()=>{$&&($.end(),$=null,xe=null,Q=null,W=null,V=null,se=-1,le=-1,te=-1,be=!0)},pe=(j,Se=null)=>{B();const ke={view:T,loadOp:j,storeOp:"store"};j==="clear"&&(ke.clearValue=Se||{r:0,g:0,b:0,a:0}),$=e.beginRenderPass({colorAttachments:[ke]}),$.setViewport(0,0,m,s,0,1),$.setScissorRect(_[0],_[1],_[2],_[3]),V=Lr()},J=()=>{$||pe("load")},A=()=>qa(i,G),ne=(j,Se,ke,St=null,ut=0)=>{J();let ft=se,at=!1;if(be||ft<0||ke!==le||ut!==te){if(ft=re(m/d,s/d,d,ke,0,0,ut),ft<0)return-1;se=ft,le=ke,te=ut,be=!1,at=!0}const ht=Lr();ht!==V&&(r.grew=!0,V=ht,at=!0),j!==xe&&($.setPipeline(j),xe=j),at&&$.setBindGroup(0,V,[ft*t.uboStride]);const yt=Se||t.standView;yt!==Q&&($.setBindGroup(1,kl(yt)),Q=yt);const ae=St||A();return ae!==W&&($.setBindGroup(2,ae),W=ae),1},ve=(j,Se,ke,St,ut,ft=null)=>ne(j,Se,ke,ft)<0?-1:($.draw(6,ut,0,St),1),bt=(j,Se,ke,St,ut)=>{const ft=_[0],at=_[1],ht=_[0]+_[2],yt=_[1]+_[3];let ae=null,he=!1,Re=St;for(let Oe=St;Oe<ut;Oe++){const E=Oe*q,ai=Math.round(f[E+5]);if(ai!==2&&!(ai===0&&ki(f,E,d,M))||ai===0&&f[E+11]>0&&f[E+6]<=0&&(he||(he=!0,ae=vi("flat",U,P)),!ae))continue;const Ae=Ji(Oe,v,d,ft,at,ht,yt,Jt,M);if(!(Ae<0)){if(Oe>Re&&ve(j,Se,ke,Re,Oe-Re)<0)return-1;if(Ae>0){let tt=null;for(let it=0;it<Ae;it++){const Ot=it*5,xi=Jt[Ot],qi=Jt[Ot+1],Ai=Jt[Ot+2]-xi,si=Jt[Ot+3]-qi;if(Ai>0&&si>0){const st=Jt[Ot+4]===1&&ae?ae:j;if(st!==tt){if(ne(st,Se,ke)<0)return-1;tt=st}$.setScissorRect(xi,qi,Ai,si),$.draw(6,1,0,Oe)}}$.setScissorRect(_[0],_[1],_[2],_[3])}Re=Oe+1}}return ut>Re&&ve(j,Se,ke,Re,ut-Re)<0?-1:1},Li=++l.glassSlotsClock,Wt=(j,Se)=>{Zl.clear(),ee=a,T=n,U=c,_=j?[j[0],j[1],j[2],j[3]]:[0,0,m,s],l.cutOn=!!j,j&&($e[0]=j[0],$e[1]=s-(j[1]+j[3]),$e[2]=j[2],$e[3]=j[3]);const ke=2/(d>0?d:1),St=j?[j[0]/d-ke,j[1]/d-ke,(j[0]+j[2])/d+ke,(j[1]+j[3])/d+ke]:null;G=null,Ke.fill(0),Ge.fill(0),Qt.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Wr(),be=!0;const ut=Se?{clearR:u,clearG:w,clearB:g,start:0,usedOpaqueFillClear:!1}:Ll(f,v,m,s,d,u,w,g,X);if(Se){if($?$.setScissorRect(_[0],_[1],_[2],_[3]):pe("load"),ve(C,t.standView,1,v,1,t.standOptBg)<0)return B(),-1}else pe("clear",{r:ut.clearR,g:ut.clearG,b:ut.clearB,a:X});if(v===0)return 1;let ft=v;for(;ft>0&&Math.round(f[(ft-1)*q+5])===12;)ft--;Y&&!l.donorPlanReady&&Kr(v,m/d,s/d,d);const at=Y&&v>0?l.donorOfBuf:null,ht=new Map,yt=new Set,ae=[];let he=0,Re=0,Oe=!1,E=ut.start;const ai=!!(N&&k&&!P&&!Y&&!R&&!S&&!x&&k.format===c&&k.sc===d&&k.minFlat===M);let Nt=0;for(;E<v;){const Ae=f[E*q+20]|0,tt=Math.round(f[E*q+5]);if(tt===12){E++;continue}if(Xr(tt)&&(Re=0),tt===14){if(ae.length>=Xl){he++,E++;continue}const z=E*q,Z=Math.abs(f[z+7]),_e=Z<=0&&f[z+6]>.5;if(_e&&E+1<v&&Math.round(f[z+q+5])===15){E+=2;continue}const[O,Ce,ie,oe]=ys(f,z,Z,d,m,s),qe=ie-O,ge=oe-Ce,Me=s-(Ce+ge);if(qe<=0||ge<=0||!_e&&Z<=0){ae.push({px0:O,py0:Ce,pb0:Me,w:qe,h:ge,sigma:_e?-1:Z,active:!1}),E++;continue}if(j&&ae.length===0&&(ie+2<=j[0]||O>=j[0]+j[2]+2||oe+2<=j[1]||Ce>=j[1]+j[3]+2)){const Ct=Da(f,E,v,!0);if(Ct>=0){!_e&&(!i.blPy||qe>i.blPyW||ge>i.blPyH)&&Ea(i,qe,ge,r),E=Ct+1;continue}}const Ne=ae.length,Te={px0:O,py0:Ce,pb0:Me,w:qe,h:ge,sigma:_e?-1:Z,active:!0};if(D&&!Ne&&!_e&&Z>0&&Number.isFinite(Z)&&qe>0&&ge>0){const Ct=Da(f,E,v);if(Te.bits=Ps(E,Ct),Te.bits&&Xn(i,Te,m,s,d)){Te.cachedLevel=i.blPyCache.k,ae.push(Te),E=Ct;continue}}const Ve=vo(i,Ne,m,s,r);ae.push(Te),B(),ee=Ve.tex,T=Ve.view,U="rgba8unorm",_=[O,Ce,qe,ge],l.cutOn=!0,$e[0]=O,$e[1]=Me,$e[2]=qe,$e[3]=ge,pe("clear",{r:0,g:0,b:0,a:0}),E++;continue}if(tt===15){if(he>0){he--,E++;continue}if(ae.length===0){E++;continue}const z=ae.pop();if(!z.active){E++;continue}const Z=ae.length,_e=z.sigma<0;let O=z.cachedLevel??0;if(z.cachedLevel===void 0){if(B(),!_e){i.blPyCache=null,Ea(i,z.w,z.h,r);const Me=Vr(z.sigma*d,3,!1);O=Me.k;const Ne=Me.sg,Te=[z.w,0,0,0],Ve=[z.h,0,0,0];for(let Ee=1;Ee<=3;Ee++)Te[Ee]=Te[Ee-1]+1>>1,Ve[Ee]=Ve[Ee-1]+1>>1;const Ct=Il(P),Xe=Ct&&Di(Ne);if(Ct&&(O>=1||Ne>.3&&Xe)){const Ee=t.blurCsPipes,wt=e.beginComputePass();if(O===0){if(Ye(wt,r,Ee.blurHv,i.blTex[Z].view,m,s,z.px0,z.py0,z.w,z.h,i.blPy[0].view,z.w,z.h,Ne,null,0,0,0,0,0,0,0,0,1)<0)return wt.end(),-1;wt.end()}else{for(let Ze=1;Ze<=O;Ze++){const Fi=Ze===1?i.blTex[Z].view:i.blPy[Ze-1].view,Gi=Ze===1?m:i.blPy[Ze-1].w,pr=Ze===1?s:i.blPy[Ze-1].h,dr=Ze===1?z.px0:0,Vt=Ze===1?z.py0:0,Kt=Ze===O&&Ne>.3&&Xe?i.blPy[4]:i.blPy[Ze],Yt=Ze===O&&!(Ne>.3)?1:0;if(Ye(wt,r,Ee.down2,Fi,Gi,pr,dr,Vt,Te[Ze-1],Ve[Ze-1],Kt.view,Te[Ze],Ve[Ze],0,null,0,0,0,0,0,0,0,0,Yt)<0)return wt.end(),-1}if(Ne>.3){if(Xe){if(Ye(wt,r,Ee.blurHv,i.blPy[4].view,i.blPy[4].w,i.blPy[4].h,0,0,Te[O],Ve[O],i.blPy[O].view,Te[O],Ve[O],Ne,null,0,0,0,0,0,0,0,0,1)<0)return wt.end(),-1;wt.end()}else if(wt.end(),Ue(e,r,i.blPy[O],Te[O],Ve[O],i.blPy[4],Te[O],Ve[O],2,Ne,1,0,!0)<0||Ue(e,r,i.blPy[4],Te[O],Ve[O],i.blPy[O],Te[O],Ve[O],2,Ne,0,1,!0)<0)return-1}else wt.end()}}else{if(Dr(e,r,i.blTex[Z].view,i.blPy[0].view,"rgba8unorm",z.w,z.h,z.px0,z.py0)<0)return-1;for(let Ee=1;Ee<=O;Ee++)if(Ue(e,r,i.blPy[Ee-1],Te[Ee-1],Ve[Ee-1],i.blPy[Ee],Te[Ee],Ve[Ee],1,0,0,0,!0)<0)return-1;if(Ne>.3&&(Ue(e,r,i.blPy[O],Te[O],Ve[O],i.blPy[4],Te[O],Ve[O],2,Ne,1,0,!0)<0||Ue(e,r,i.blPy[4],Te[O],Ve[O],i.blPy[O],Te[O],Ve[O],2,Ne,0,1,!0)<0))return-1}D&&z.bits&&i.blPy?.[O]?.view&&!t.lost&&(i.blPyCache={px0:z.px0,py0:z.py0,pb0:z.pb0,w:z.w,h:z.h,sigma:z.sigma,tw:m,th:s,sc:d,blPyW:i.blPyW,blPyH:i.blPyH,k:O,bits:z.bits.slice()})}let ge=ae.length-1;for(;ge>=0&&!ae[ge].active;)ge--;if(ge>=0){const Me=ae[ge];ee=i.blTex[ge].tex,T=i.blTex[ge].view,U="rgba8unorm",_=[Me.px0,Me.py0,Me.w,Me.h],l.cutOn=!0,$e[0]=Me.px0,$e[1]=Me.pb0,$e[2]=Me.w,$e[3]=Me.h}else ee=a,T=n,U=c,_=j?[j[0],j[1],j[2],j[3]]:[0,0,m,s],l.cutOn=!!j,j&&($e[0]=j[0],$e[1]=s-(j[1]+j[3]),$e[2]=j[2],$e[3]=j[3])}const Ce=Bt(4,U,"premul",P);if(!Ce)return B(),0;const ie=new Float32Array(q);if(ie.set(f.subarray(E*q,(E+1)*q)),ie[0]=z.px0/d,ie[1]=z.py0/d,ie[2]=z.w/d,ie[3]=z.h/d,ie[4]=0,ie[5]=4,ie[6]=0,ie[7]=0,ie[8]=1,ie[9]=1,ie[10]=1,_e)ie[12]=z.px0/m,ie[13]=z.py0/s,ie[14]=z.w/m,ie[15]=z.h/s;else{const ge=1<<O,Me=i.blPy[O].w,Ne=i.blPy[O].h;ie[12]=0,ie[13]=0,ie[14]=z.w/(ge*Me),ie[15]=z.h/(ge*Ne)}ie[20]=ie[21]=ie[22]=ie[23]=0,ie.fill(0,32,40);const oe=v+1+r.compInsts.length;r.compInsts.push(ie);const qe=_e?i.blTex[Z].view:i.blPy[O].view;if(ve(Ce,qe,1,oe,1)<0)return B(),-1;E++;continue}if(tt===8){let z=Math.round(f[E*q+12]);z<0&&(z=0),E+1+z>v&&(z=v-E-1);const Z=E*q;if(z<=0||f[Z+11]<=.001||f[Z+2]<=0||f[Z+3]<=0){E+=1+z;continue}const _e=Bt(8,U,"premul",P);if(!_e)return B(),0;l.glassDrawn=!0;const O=Mi(),Ce=Math.max(f[Z+7],0),ie=Math.max(f[Z+14],0),oe=Ce*3+ie+4;let qe=f[Z],ge=f[Z+1],Me=f[Z]+f[Z+2],Ne=f[Z+1]+f[Z+3],Te=1e9,Ve=1e9,Ct=-1e9,Xe=-1e9,At=!1,Ee=!1;for(let et=E+1;et<E+1+z;et++){const Le=et*q,ze=Math.round(f[Le+5]);if(ze===12||f[Le+2]<=0||f[Le+3]<=0)continue;ze!==17&&f[Le+32]!==0&&(At=!0);const pt=ze===0&&f[Le+23]<-.5&&f[Le+21]===0&&f[Le+22]===0,nt=ze===2?Math.abs(f[Le+7])*3+(f[Le+20]<=-2.5?14:2):pt?f[Le+23]<=-2.5?14:9:1,bi=f[Le]-nt,Oi=f[Le+1]-nt,Ei=f[Le]+f[Le+2]+nt,Ii=f[Le+1]+f[Le+3]+nt;bi<qe&&(qe=bi),Oi<ge&&(ge=Oi),Ei>Me&&(Me=Ei),Ii>Ne&&(Ne=Ii),bi<Te&&(Te=bi),Oi<Ve&&(Ve=Oi),Ei>Ct&&(Ct=Ei),Ii>Xe&&(Xe=Ii),Ee=!0}if(!Ee){E+=1+z;continue}let wt=f[Z]-oe,Ze=f[Z+1]-oe,Fi=f[Z]+f[Z+2]+oe,Gi=f[Z+1]+f[Z+3]+oe;if(!At&&f[Z+32]===0){const et=Ce*3+2;if(wt=Math.max(wt,Te-et),Ze=Math.max(Ze,Ve-et),Fi=Math.min(Fi,Ct+et),Gi=Math.min(Gi,Xe+et),Fi<=wt||Gi<=Ze){E+=1+z;continue}}else wt=qe-oe,Ze=ge-oe,Fi=Me+oe,Gi=Ne+oe;const pr=Math.floor(wt*O)/O,dr=Math.floor(Ze*O)/O,Vt=Math.min(Math.max(1,Math.ceil((Fi-pr)*O)),Math.max(na(),2048)),Kt=Math.min(Math.max(1,Math.ceil((Gi-dr)*O)),Math.max(sa(),2048));if(St&&!ae.length&&!Ql(I||(I=ta(ia(v))),E,St)){for(let et=E+1;et<=E+z;et++){const Le=et*q,ze=Math.round(f[Le+5]);if(ze===5||ze===6||ze===8||ze===9||ze===12||ze===14||ze===15)continue;const pt=f[Le+20]|0;pt>0&&(pt<=oi||pt>xt)&&!ci(pt)?.wgpuView&&(l.drewMissing=!0)}(!i.lensLv||Vt>i.lensW||Kt>i.lensH)&&Oa(i,Vt,Kt,r),E+=1+z;continue}Oa(i,Vt,Kt,r),B();const Yt=e.beginRenderPass({colorAttachments:[{view:i.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});Yt.setViewport(0,0,Vt,Kt,0,1),Yt.setScissorRect(0,0,Vt,Kt);const Go=Lr();let Ht=E+1,Za=E+1+z,es=!0;for(;Ht<Za;){const et=f[Ht*q+20]|0,Le=Math.round(f[Ht*q+5]);if(Le===5||Le===6||Le===8||Le===9||Le===12||Le===14||Le===15||et<0){Ht++;continue}let ze=Ht+1;const pt=Ci(f,Ht*q,Le);for(;ze<Za&&(f[ze*q+20]|0)===et&&Math.round(f[ze*q+5])===Le&&Ci(f,ze*q,Le)===pt;)ze++;let nt=(Pr&1<<Le)!==0;if(nt){for(let $t=Ht;$t<ze;$t++)if(!Ut(f,$t*q,Le)){nt=!1;break}}const bi=Bt(Le,"rgba8unorm","premul",P,nt,pt);if(!bi){es=!1,Ht=ze;continue}let Oi=t.standView,Ei=1,Ii=!1;if(et>0){const $t=ci(et),jl=or($t,et<=oi&&$t&&$t.mips?$t.mips:1,F);jl?(Oi=jl.view,Ei=jl.mips):et>oi?(et>xt&&(l.drewMissing=!0),Ii=!0):l.drewMissing=!0}if(!Ii){const $t=re(Vt/O,Kt/O,O,Ei,pr,dr);if($t<0)return Yt.end(),-1;Yt.setPipeline(bi),Yt.setBindGroup(0,Go,[$t*t.uboStride]),Yt.setBindGroup(1,kl(Oi)),Yt.setBindGroup(2,t.standOptBg),Yt.draw(6,ze-Ht,0,Ht)}Ht=ze}if(Yt.end(),!es)return 0;const vt=[Vt,Vt+1>>1,(Vt+1>>1)+1>>1],_t=[Kt,Kt+1>>1,(Kt+1>>1)+1>>1],ts=Ce*O;let{k:ye,sg:jt}=Vr(ts,2,!0),gi=i.lensLv[0];if(ts>.25){const et=Il(P),Le=et&&Di(jt);if(et&&(ye>0||jt>.3)){const ze=t.blurCsPipes,pt=e.beginComputePass();for(let nt=1;nt<=ye;nt++){const bi=nt===ye&&jt>.3&&Le?i.lensLv[3]:i.lensLv[nt];if(Ye(pt,r,ze.down2,i.lensLv[nt-1].view,i.lensLv[nt-1].w,i.lensLv[nt-1].h,0,0,vt[nt-1],_t[nt-1],bi.view,vt[nt],_t[nt])<0)return pt.end(),-1}if(jt>.3)if(Le){if(ye===0){if(Ye(pt,r,ze.blurHv,i.lensLv[0].view,i.lensLv[0].w,i.lensLv[0].h,0,0,vt[0],_t[0],i.lensLv[3].view,vt[0],_t[0],jt)<0)return pt.end(),-1;gi=i.lensLv[3]}else{if(Ye(pt,r,ze.blurHv,i.lensLv[3].view,i.lensLv[3].w,i.lensLv[3].h,0,0,vt[ye],_t[ye],i.lensLv[ye].view,vt[ye],_t[ye],jt)<0)return pt.end(),-1;gi=i.lensLv[ye]}pt.end()}else{if(pt.end(),Ue(e,r,i.lensLv[ye],vt[ye],_t[ye],i.lensLv[3],vt[ye],_t[ye],2,jt,1,0)<0||Ue(e,r,i.lensLv[3],vt[ye],_t[ye],i.lensLv[ye],vt[ye],_t[ye],2,jt,0,1)<0)return-1;gi=i.lensLv[ye]}else pt.end(),gi=i.lensLv[ye]}else{for(let ze=1;ze<=ye;ze++)if(Ue(e,r,i.lensLv[ze-1],vt[ze-1],_t[ze-1],i.lensLv[ze],vt[ze],_t[ze],1,0,0,0)<0)return-1;if(jt>.3&&(Ue(e,r,i.lensLv[ye],vt[ye],_t[ye],i.lensLv[3],vt[ye],_t[ye],2,jt,1,0)<0||Ue(e,r,i.lensLv[3],vt[ye],_t[ye],i.lensLv[ye],vt[ye],_t[ye],2,jt,0,1)<0))return-1;gi=i.lensLv[ye]}}else ye=0,gi=i.lensLv[0];const Oo=G,Eo=Float32Array.from(Ke),Io=Float32Array.from(Ge);G=gi.view;const Or=gi.w,Er=gi.h,Ir=1<<ye;if(Ke[0]=O/Ir/Or,Ke[1]=O/Ir/Er,Ke[2]=-(pr*O)/Ir/Or,Ke[3]=-(dr*O)/Ir/Er,Ge[0]=.5/Or,Ge[1]=.5/Er,Ge[2]=(vt[ye]-.5)/Or,Ge[3]=(_t[ye]-.5)/Er,be=!0,ve(_e,t.standView,1,E,1)<0)return B(),-1;G=Oo,Ke.set(Eo),Ge.set(Io),be=!0,E+=1+z;continue}const it=tt===9;if(Ae<0){let z=E+1;for(;z<v&&(f[z*q+20]|0)===Ae;){const O=Math.round(f[z*q+5]);if(O===8||O===14||O===15||O!==tt)break;z++}const Z=Ae!==Re;l.glassDrawn=!0;const _e=Z&&j&&!ae.length&&zi.get(E);if(_e&&_e.end===z&&!ea.has(Ae)&&Ls(_e.m,2)){$r(E,null),Re=Ae,Oe=!1,E=z;continue}if(Z){const O=bs(E,z,v,at);if(!O)$r(E,null),Oe=!1,Re=Ae;else{const Ce=[na(),sa(),Mi(),u,w,g,X,D?1:0];let ie=T===n?Bi.get(E):null,oe=ie||qs(E,v,ft,O,at);!ie&&oe&&(ie=Na(i,O,Ce,E));let qe=!1,ge=-1;if(ie)ie.lastFrame=Li,ge=i.glassSlots.indexOf(ie);else{if(qe=!0,B(),bo(e,r,i,T,U,m,s,O,P)<0)return-1;const Te=xo(e,i,O,Li,yt,r);ie=Te.slot,ge=Te.idx;const Ve=!l.cutOn||O.px0>=$e[0]&&O.px0+O.w<=$e[0]+$e[2]&&O.pb0>=$e[1]&&O.pb0+O.h<=$e[1]+$e[3];oe&&!l.drewMissing&&Ve&&(go(ie,O,Ce,E),ie.valid||(oe=!1))}$r(E,ie),G=_o(O,ie.view,ie.bw,ie.bh);const Me=qe&&(oe||!l.adSameAgain),Ne=fs(E,v,O,Me,ie.tex,l.adCurDt,l.adFrameSerial,qe&&!Me,ie.valid?ie.key:null);if(Ne.length&&(B(),ho(e,r,i,G,Ne,l.adCurDt)<0)||l.adMode>0&&yo(e,r,i,G,E,z,v,Me,l.adCurDt,l.adFrameSerial,at,B)<0)return-1;Wr(),be=!0,Oe=!0,Re=Ae,ae.length===0&&ge>=0&&ea.has(Ae)&&(yt.add(ge),ht.set(Ae,{btView:G,map:Float32Array.from(Ke),uvc:Float32Array.from(Ge)}))}}if(Oe){if(ae.length===0){const Ce=l.adCurMask;us(E,z,Qt,l.adFrameSerial,Z),l.adCurMask!==Ce&&(be=!0)}const O=tt===6&&f[E*q+23]>0;if(tt===6&&!O){let Ce=E;for(;Ce<z;){const ie=Hr(Ce*q);let oe=Ce+1;for(;oe<z&&Hr(oe*q)===ie;)oe++;let qe=(Pr&1<<ie)!==0;if(qe){for(let Me=Ce;Me<oe;Me++)if(!Ut(f,Me*q,ie)){qe=!1;break}}const ge=Bt(ie,U,"premul",P,qe,!0);if(!ge)return B(),0;if(ve(ge,t.standView,1,Ce,oe-Ce)<0)return B(),-1;Ce=oe}}else{const Ce=O?1:z-E;let ie=(Pr&1<<tt)!==0;if(ie){for(let qe=E;qe<E+Ce;qe++)if(!Ut(f,qe*q,tt)){ie=!1;break}}const oe=Bt(tt,U,"premul",P,ie,!0);if(!oe)return B(),0;if(ve(oe,t.standView,1,E,Ce)<0)return B(),-1}}E=z;continue}const Ot=Ae===0&&tt===0&&l.fastRectOn?vi("rect",U,P):null,xi=Ae===0&&tt===1?vi("glyph",U,P):null,qi=!!(Ot||Ae===0&&l.fastRectOn&&t.fastPipes.has("rect:"+U)),Ai=!!(xi||Ae===0&&t.fastPipes.has("glyph:"+U)),si=Dt(-1,U,"premul",!1,!1);let st=null;if(ai&&ae.length===0&&U===c&&(l.fastRectOn&&t.fastPipes.has("rect:"+U))===k.fastRectReady&&t.fastPipes.has("glyph:"+U)===k.fastGlyphReady&&si===k.allowMulti){for(;Nt<N.length&&N[Nt].start<E;)Nt++;Nt<N.length&&N[Nt].start===E&&(st=N[Nt++])}st||(st=Rl(f,E,v,d,at,qi,Ai,si,M)),st.wantMulti&&!si&&l.firstFrameSubmitted&&je(-1,U,"premul",!1,!1,!1);const Xi=st.end;let Pe=E,ue=st.end;if(st.fastTag==="rect"){for(;Pe<ue&&f[Pe*q+11]===0;)Pe++;if(Pe===ue){E=Xi;continue}for(;f[(ue-1)*q+11]===0;)ue--}const De=at?at[E]:0;if(St&&ae.length===0&&!it&&tt!==17&&(Ae===0||Ae>oi&&Ae<=xt||ci(Ae)?.wgpuView)){const z=I||(I=ta(ia(v)));let Z=!1;for(let _e=Pe;_e<ue;_e++)if(Ql(z,_e,St)){Z=!0;break}if(!Z){E=Xi;continue}}let de=!1,qt=null,Be=null,dt=null;if(De<0){const z=ht.get(De);z&&(qt=G,Be=Float32Array.from(Ke),dt=Float32Array.from(Ge),G=z.btView,Ke.set(z.map),Ge.set(z.uvc),be=!0,de=!0)}const Tt=()=>{de&&(G=qt,Ke.set(Be),Ge.set(dt),be=!0)},kt=it?"destout":"premul";let zt=null;if(st.fastTag==="rect")zt=Ot;else if(st.fastTag==="glyph")zt=xi;else{let z=st.pipeKind;Ae===0&&!st.multi&&!st.runCore&&!it&&si&&di(f,E*q,z)&&!Dt(z,U,kt,!1,!1)&&(l.firstFrameSubmitted&&je(z,U,kt,!1,!1,!1),z=-1);let Z=!it&&st.allShort;z===-1&&Z&&!Dt(-1,U,kt,!0,!1)&&(l.firstFrameSubmitted&&je(-1,U,kt,!1,!0,!1),Z=!1),zt=Bt(z,U,kt,P,Z,st.runCore)}if(!zt)return Tt(),B(),0;let ni=t.standView,We=1,Ie=!1;if(!it&&Ae>0){const z=ci(Ae),Z=or(z,Ae<=oi&&z&&z.mips?z.mips:1,F);Z?(ni=Z.view,We=Z.mips):Ae>oi?(Ae>xt&&(l.drewMissing=!0),Ie=!0):l.drewMissing=!0}if(!Ie&&(l.stripsOn&&Ae===0&&!it&&st.bandableCount>0?bt(zt,ni,We,Pe,ue):ve(zt,ni,We,Pe,ue-Pe))<0)return Tt(),B(),-1;Tt(),E=Xi}return T!==n&&B(),1};if(!y){if(Ni()&&!Y&&!R&&!S&&!x&&!P){ee=a,T=n,U=c,_=[0,0,m,s],l.cutOn=!1,G=null,Ke.fill(0),Ge.fill(0),Qt.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Wr(),be=!0;const Se=Ll(f,v,m,s,d,u,w,g,X);let ke=Se.start;const St=ke,ut=l.fastRectOn?vi("rect",U,!1):null,ft=vi("glyph",U,!1),at=!!ut,ht=!!ft,yt=Dt(-1,U,"premul",!1,!1),ae=!!(N&&k&&k.format===U&&k.sc===d&&k.fastRectReady===at&&k.fastGlyphReady===ht&&k.allowMulti===yt&&k.minFlat===M);let he=0;const Re=[],Oe=[],E=[];let ai=null,Nt=0,Ae=0,tt=!0,it=!1;const Ot=m/d,xi=s/d;let qi=null,Ai=!1;const si=(Pe,ue)=>{for(let De=Pe;De<ue;De++){const de=De*q,qt=Math.round(f[de+5]);if(qt!==2&&!(qt===0&&ki(f,de,d,M)))continue;if(qt===0&&f[de+11]>0&&f[de+6]<=0){if(Ai||(Ai=!0,qi=vi("flat",U,!1)),Ji(De,v,d,0,0,m,s,Jt,M)>=0){if(qi)return!0;it=!0}}else if(Ji(De,v,d,0,0,m,s,Jt,M)>=0)return!0}return!1};for(;ke<v;){const Pe=f[ke*q+20]|0,ue=Math.round(f[ke*q+5]);if(ue===12){ke++;continue}const De=ue===9;Pe===0&&ue===0&&l.fastRectOn&&!at&&(it=!0),Pe===0&&ue===1&&!ht&&(it=!0);let de=null;if(ae){for(;he<N.length&&N[he].start<ke;)he++;he<N.length&&N[he].start===ke&&(de=N[he++])}de||(de=Rl(f,ke,v,d,null,at,ht,yt,M)),de.wantMulti&&!yt&&(it=!0,l.firstFrameSubmitted&&je(-1,U,"premul",!1,!1,!1)),de.multi&&(l.fastRectOn&&!at||!ht)&&(it=!0);const qt=de.end;let Be=ke,dt=de.end;if(de.fastTag==="rect"){for(;Be<dt&&f[Be*q+11]===0;)Be++;if(Be===dt){ke=qt;continue}for(;f[(dt-1)*q+11]===0;)dt--}const Tt=De?"destout":"premul";let kt=null,zt=de.pipeKind,ni=!1;if(de.fastTag==="rect")kt=ut;else if(de.fastTag==="glyph")kt=ft;else{let Z=de.pipeKind;Pe===0&&!de.multi&&!de.runCore&&!De&&yt&&di(f,ke*q,Z)&&!Dt(Z,U,Tt,!1,!1)&&(it=!0,l.firstFrameSubmitted&&je(Z,U,Tt,!1,!1,!1),Z=-1);let _e=!De&&de.allShort;Z===-1&&_e&&!Dt(-1,U,Tt,!0,!1)?(it=!0,l.firstFrameSubmitted&&je(-1,U,Tt,!1,!0,!1),_e=!1):_e&&!Dt(Z,U,Tt,!0,de.runCore)&&(it=!0),zt=Z,ni=_e,kt=Bt(Z,U,Tt,!1,_e,de.runCore)}if(!kt)return 0;let We=t.standView,Ie=1,z=!1;if(!De&&Pe>0){const Z=ci(Pe),_e=or(Z,Pe<=oi&&Z&&Z.mips?Z.mips:1,F);ai||(ai=new Set),ai.has(Pe)||(ai.add(Pe),E.push({tid:Pe,view:_e?_e.view:null,mips:_e?_e.mips:0})),_e?(We=_e.view,Ie=_e.mips):Pe>oi?(Pe>xt&&(l.drewMissing=!0),z=!0):l.drewMissing=!0}if(!z){const Z=dt-Be,_e=Z>=Zi&&!De&&!de.runCore&&(de.fastTag==="rect"||de.fastTag==="glyph"||Hi(zt));let O=!1;if(_e){const Ce=no(!1),ie=de.fastTag?oo(de.fastTag,U):co(zt,U,Tt,ni);if(Ce&&ie){let oe=Be,qe=!0;for(;oe<dt;){const ge=Math.min(Ks,dt-oe),Me=ge+Qr-1>>>8,Ne=Bl(Nt+ge,Ae+Me,r.cullCursor+1);if(Ne===0){qe=!1;break}Ne===2&&(r.grew=!0);const Te=r.cullCursor++,Ve=Ae,Ct=Nt;Ae+=Me,Nt+=ge;const Xe=Te*t.cullUboFloats,At=t.cullUboU32,Ee=t.cullUboCpu;At[Xe+0]=oe>>>0,At[Xe+1]=ge>>>0,At[Xe+2]=Me>>>0,At[Xe+3]=Ct>>>0,At[Xe+4]=Te>>>0,At[Xe+5]=Ve>>>0,Ee[Xe+6]=Ot,Ee[Xe+7]=xi,Ee[Xe+8]=d,Ee[Xe+9]=0,Ee[Xe+10]=0,Ee[Xe+11]=Ot,Ee[Xe+12]=xi,At[Xe+13]=0,At[Xe+14]=0,At[Xe+15]=0,Oe.push({uboSlot:Te,wgCount:Me}),Re.push({pipe:ie,imgView:We,mips:Ie,start:0,count:0,indirectOff:Te*16,cullBase:Ct,bandable:!1,uboSlot:-1}),oe+=ge}if(!qe&&oe<dt){const ge=l.stripsOn&&Pe===0&&!De&&de.bandableCount>0&&si(oe,dt);ge&&(tt=!1),Re.push({pipe:kt,imgView:We,mips:Ie,start:oe,count:dt-oe,indirectOff:-1,cullBase:0,bandable:ge,uboSlot:-1})}O=!0}else{const oe=de.fastTag?`fast:${de.fastTag}:${U}`:`basic:${zt}:${U}:${Tt}:${ni?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(oe)&&(it=!0)}}if(!O){const Ce=l.stripsOn&&Pe===0&&!De&&de.bandableCount>0&&si(Be,dt);Ce&&(tt=!1),Re.push({pipe:kt,imgView:We,mips:Ie,start:Be,count:Z,indirectOff:-1,cullBase:0,bandable:Ce,uboSlot:-1})}}ke=qt}if(r.grew)return i&&(i.solidBundle=null),1;if(Oe.length>0){const Pe=Fa(),ue=e.beginComputePass();ue.setPipeline(t.cullCsPipes.count);for(let De=0;De<Oe.length;De++){const de=Oe[De];ue.setBindGroup(0,Pe,[de.uboSlot*t.cullUboStride]),ue.dispatchWorkgroups(de.wgCount,1,1)}ue.setPipeline(t.cullCsPipes.scan);for(let De=0;De<Oe.length;De++){const de=Oe[De];ue.setBindGroup(0,Pe,[de.uboSlot*t.cullUboStride]),ue.dispatchWorkgroups(1,1,1)}ue.setPipeline(t.cullCsPipes.scatter);for(let De=0;De<Oe.length;De++){const de=Oe[De];ue.setBindGroup(0,Pe,[de.uboSlot*t.cullUboStride]),ue.dispatchWorkgroups(de.wgCount,1,1)}ue.end()}if(Re.length===0)return i&&(i.solidBundle=null),pe("clear",{r:Se.clearR,g:Se.clearG,b:Se.clearB,a:X}),B(),1;if(tt&&i&&i.firstValidated&&!b&&typeof p.createRenderBundleEncoder=="function"){let Pe=-1,ue=-1,De=-1;for(let We=0;We<Re.length;We++){const Ie=Re[We];if(De<0||Ie.mips!==Pe||Ie.cullBase!==ue){if(De=re(Ot,xi,d,Ie.mips,0,0,Ie.cullBase),De<0)return i.solidBundle=null,-1;Pe=Ie.mips,ue=Ie.cullBase}Ie.uboSlot=De}if(r.grew)return i.solidBundle=null,1;const de=t.cullIdxBuf||t.cullDummyIdxBuf,qt=A(),Be=i.solidBundle;let dt=!!(Be&&Be.fmt===c&&Be.gen===t.gen&&Be.instBuf===t.instBuf&&Be.uboBuf===t.uboBuf&&Be.atlasView===t.atlasView&&Be.cullIdxBuf===de&&Be.indirectBuf===t.indirectBuf&&Be.optBg===qt&&Be.W===m&&Be.Hh===s&&Be.sc===d&&Be.ops.length===Re.length);if(dt)for(let We=0;We<Re.length;We++){const Ie=Be.ops[We],z=Re[We];if(Ie.pipe!==z.pipe||Ie.imgView!==z.imgView||Ie.mips!==z.mips||Ie.start!==z.start||Ie.count!==z.count||Ie.indirectOff!==z.indirectOff||Ie.uboSlot!==z.uboSlot||Ie.cullBase!==z.cullBase){dt=!1;break}}const Tt=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!it&&l.gadN===0),kt=r.uboCursor,zt=r.cullCursor,ni=We=>{const Ie=kt*t.uboFloats,z=Ie>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Ie).slice():null,Z=zt*t.cullUboFloats,_e=Z>0&&t.cullUboU32?t.cullUboU32.slice(0,Z):null;return{bundle:We,fmt:c,gen:t.gen,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:de,indirectBuf:t.indirectBuf,cullUboBuf:Oe.length>0?t.cullUboBuf:null,wgCountsBuf:Oe.length>0?t.wgCountsBuf:null,wgOffsetsBuf:Oe.length>0?t.wgOffsetsBuf:null,optBg:qt,W:m,Hh:s,sc:d,n:v,cssW:l.cssW,cssH:l.cssH,r:u,g:w,b:g,clearR:Se.clearR,clearG:Se.clearG,clearB:Se.clearB,usedOpaqueFillClear:Se.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:St,stripsOn:l.stripsOn,minFlat:M,fastRectOn:l.fastRectOn,fastRectReady:at,fastGlyphReady:ht,flatReady:t.fastPipes.has("flat:"+U),allowMulti:yt,cullCsReady:t.cullCsReady,fullyUpgraded:Tt,cullJobs:Oe,cullCount:zt,cullUboSnapshot:_e,uboCount:kt,uboSnapshot:z,usedTids:E,ops:Re}};if(dt)i.solidBundle=ni(Be.bundle);else{const We=p.createRenderBundleEncoder({colorFormats:[c]}),Ie=Lr();let z=null,Z=null,_e=-1,O=!1;for(let ie=0;ie<Re.length;ie++){const oe=Re[ie];oe.pipe!==z&&(We.setPipeline(oe.pipe),z=oe.pipe),oe.uboSlot!==_e&&(We.setBindGroup(0,Ie,[oe.uboSlot*t.uboStride]),_e=oe.uboSlot);const qe=oe.imgView||t.standView;qe!==Z&&(We.setBindGroup(1,kl(qe)),Z=qe),O||(We.setBindGroup(2,qt),O=!0),oe.indirectOff>=0?We.drawIndirect(t.indirectBuf,oe.indirectOff):We.draw(6,oe.count,0,oe.start)}const Ce=We.finish();i.solidBundle=ni(Ce)}return pe("clear",{r:Se.clearR,g:Se.clearG,b:Se.clearB,a:X}),$.executeBundles([i.solidBundle.bundle]),B(),1}i&&(i.solidBundle=null);const Xi=A();pe("clear",{r:Se.clearR,g:Se.clearG,b:Se.clearB,a:X});for(let Pe=0;Pe<Re.length;Pe++){const ue=Re[Pe];if(ue.indirectOff>=0){if(ne(ue.pipe,ue.imgView,ue.mips,Xi,ue.cullBase)<0)return B(),-1;$.drawIndirect(t.indirectBuf,ue.indirectOff)}else if(ue.bandable){if(bt(ue.pipe,ue.imgView,ue.mips,ue.start,ue.start+ue.count)<0)return B(),-1}else if(ve(ue.pipe,ue.imgView,ue.mips,ue.start,ue.count,Xi)<0)return B(),-1}return B(),1}i&&(i.solidBundle=null);const j=Wt(null,!1);return B(),j}if(i&&(i.solidBundle=null),y.length>0)for(const j of y){const Se=Wt(j,!0);if(Se!==1)return B(),Se}return B(),1}function qr(e,r,i,a,n,c){return Zt(0,()=>Et(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?As.present(r,i,a,n,c):"fallback"}function wo(e,r,i){let a=-1;const n=Tr(),c=l.fastRectOn?vi("rect",i,!1):null,m=vi("glyph",i,!1),s=l.fastRectOn&&i!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:c,d=i!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:m,f=Dt(-1,i,"premul",!1,!1);let v=!!(c||Bt(0,i,"premul",!1,!1,!1)),u=0,w=0,g=0,y=0,X=0,P=0,Y=!1,F=!1,R=!1;const S=[];let b=!0,x=0,N=0,k=-1,D=0,C=0,M=c?0:1,re=0,I=0,ee=0,T=0,U=0,_=0,G=0;const $=(Q,W,V,se,le=!1)=>{Hi(Q)||(le=!0);const te=1<<(Q===-1?30:Q),be=W?"rgba8unorm":i;if(se){if(W)if(le){if((G&te)!==0)return;G|=te}else{if((U&te)!==0)return;U|=te}else if(le){if((ee&te)!==0)return;ee|=te}else{if((re&te)!==0)return;re|=te}if(Dt(Q,be,V,!0,le))return;l.firstFrameSubmitted&&je(Q,be,V,!1,!0,le),$(Q,W,V,!1,le);return}if(W)if(le){if((_&te)!==0)return;_|=te}else{if((T&te)!==0)return;T|=te}else if(le){if((I&te)!==0)return;I|=te}else{if((M&te)!==0)return;M|=te}Bt(Q,be,V,!1,!1,le)||(v=!1)};for(let Q=0;Q<r;){const W=Q*q,V=Math.round(e[W+5]);if(V===12){Q++;continue}if(V<0||V>21||!tl.has(V)){a=V;break}const se=e[W+20]|0;se<0?(Y=!0,se!==N&&(w++,N=se)):Xr(V)&&(N=0);const le=x>0;if(V===14){Y=!0,F=!0,k=-1;const A=Math.abs(e[W+7]),ne=A<=0&&e[W+6]>.5;x<Xl&&(ne||A>0)&&x++,Q++;continue}if(V===15){Y=!0,F=!0,k=-1,u++,x>0&&x--,$(4,x>0,"premul",!1),Q++;continue}if(V===8){Y=!0,k=-1,g++,y++,$(8,le,"premul",!1);let A=Math.round(e[W+12]);A<0&&(A=0),Q+1+A>r&&(A=r-Q-1);let ne=-1,ve=0,bt=!1;for(let Li=Q+1;Li<Q+1+A;Li++){const Wt=Li*q,j=Math.round(e[Wt+5]);if(j===12){ne=-1,ve=0,bt=!1;continue}if(j<0||j>21||!tl.has(j)){a=j;break}const Se=e[Wt+20]|0;if(j===5||j===6||j===8||j===9||j===14||j===15||Se<0){ne=-1,ve=0,bt=!1;continue}const ke=Ci(e,Wt,j);(j!==ne||Se!==ve||ke!==bt)&&(y++,ne=j,ve=Se,bt=ke),(j===7||j===2)&&e[Wt+23]<0&&e[Wt+6]!==0&&(R=!0),$(j,!0,"premul",Ut(e,Wt,j,l.dpr),ke)}if(a>=0)break;Q+=1+A;continue}if((V===5||V===6)&&(Y=!0),se<0){if((V===7||V===2)&&e[W+23]<0&&e[W+6]!==0&&(R=!0),V===6&&e[W+23]<=0){const A=Hr(W);(A!==k||se!==D)&&(y++,k=A,D=se,C=0),$(A,le,"premul",Ut(e,W,A,l.dpr),!0)}else(V!==k||se!==D)&&(y++,k=V,D=se,C=0),$(V,le,V===9?"destout":"premul",V!==9&&Ut(e,W,V,l.dpr),!0);Q++;continue}k=-1,D=0,C=0;const te=!!(le?s:c),be=!!(le?d:m),B=le?"rgba8unorm":i,pe=le?Dt(-1,B,"premul",!1,!1):f,J=Rl(e,Q,r,l.dpr,null,te,be,pe,n);if(J.wantMulti&&!pe&&l.firstFrameSubmitted&&je(-1,B,"premul",!1,!1,!1),y++,X+=J.bandableCount,!J.multi)for(let A=Q;A<J.end;A++){const ne=A*q;e[ne+23]<0&&(P++,(V===7||V===2)&&e[ne+6]!==0&&(R=!0))}if(b&&(Y||F||g>0||R||le?b=!1:S.push(J)),!J.fastTag){const A=J.pipeKind===9?"destout":"premul";let ne=J.pipeKind;se===0&&!J.multi&&!J.runCore&&ne!==9&&pe&&di(e,Q*q,ne)&&!Dt(ne,B,A,!1,!1)&&(l.firstFrameSubmitted&&je(ne,B,A,!1,!1,!1),ne=-1);let ve=ne!==9&&J.allShort;ne===-1&&ve&&!Dt(-1,B,A,!0,!1)&&(l.firstFrameSubmitted&&je(-1,B,A,!1,!0,!1),ve=!1),$(ne,le,A,ve,J.runCore)}Q=J.end}const xe=b&&!Y&&!F&&g===0&&!R&&a<0;return{unsupKind:a,ready:v,blurPops:u,glassCaptures:w,lensCount:g,runCount:y,bandable:X,adaptiveNonGlass:P,hasGlass:Y,hasBlurLayer:F,hasLens:g>0,hasVeil:R,runs:xe?S:null,runsMeta:xe?{format:i,sc:l.dpr,fastRectReady:!!c,fastGlyphReady:!!m,allowMulti:f,minFlat:n}:null}}function Ka(e,r,i){let a=t.uboShadowValid&&t.uboShadowWin===i&&t.uboShadowLen===r&&t.uboShadowU32&&t.uboShadowU32.length>=r;if(a){const n=t.uboShadowU32;for(let c=0;c<r;c++)if(e[c]!==n[c]){a=!1;break}}a||((!t.uboShadowU32||t.uboShadowU32.length<r)&&(t.uboShadowU32=new Uint32Array(Math.max(r,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=r,t.uboShadowWin=i,t.uboShadowValid=!0,ce.writeBuffer(t.uboBuf,0,e,0,r))}function Ya(e,r,i){let a=t.cullUboShadowValid&&t.cullUboShadowWin===i&&t.cullUboShadowLen===r&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=r;if(a){const n=t.cullUboShadowU32;for(let c=0;c<r;c++)if(e[c]!==n[c]){a=!1;break}}a||((!t.cullUboShadowU32||t.cullUboShadowU32.length<r)&&(t.cullUboShadowU32=new Uint32Array(Math.max(r,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=r,t.cullUboShadowWin=i,t.cullUboShadowValid=!0,ce.writeBuffer(t.cullUboBuf,0,e,0,r))}function So(e,r,i,a,n,c,m,s){if(c||!Ni()||!(r>0))return null;const d=Xs(e),f=d==="Float32Array"&&(e.byteOffset&3)===0,v=d==="Float64Array";if(!f&&!v)return null;const u=r*q,w=u+q;if(e.length<u)return null;const g=l.wgpuWin,y=g&&g.solidBundle;if(!y||!y.fullyUpgraded||y.n!==r||y.fmt!==L||y.gen!==t.gen||y.W!==m||y.Hh!==s||y.sc!==l.dpr)return null;const X=t.cullIdxBuf||t.cullDummyIdxBuf;if(y.instBuf!==t.instBuf||y.uboBuf!==t.uboBuf||y.atlasView!==t.atlasView||y.cullIdxBuf!==X||y.indirectBuf!==t.indirectBuf)return null;const P=Tr();if(y.stripsOn!==l.stripsOn||y.minFlat!==P||y.fastRectOn!==l.fastRectOn||y.glassLightAngle!==l.glassLightAngle)return null;const Y=!!(l.fastRectOn&&t.fastPipes.has("rect:"+L)),F=t.fastPipes.has("glyph:"+L),R=t.fastPipes.has("flat:"+L),S=Dt(-1,L,"premul",!1,!1);if(y.fastRectReady!==Y||y.fastGlyphReady!==F||y.flatReady!==R||y.allowMulti!==S||y.cullCsReady!==t.cullCsReady||y.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||y.cullUboBuf!==t.cullUboBuf||y.wgCountsBuf!==t.wgCountsBuf||y.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const b=!g.firstValidated||g.validatedW!==m||g.validatedH!==s;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||Jr.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||b||!t.instShadowValid||t.instShadowWin!==g||t.instShadowN!==r||!l.lastKept||l.lastN!==r||l.f32.length<w||!t.instShadowU32||t.instShadowU32.length<w||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||y.optBg!==qa(g,null))return null;if(y.usedTids.length>0)for(let _=0;_<y.usedTids.length;_++){const G=y.usedTids[_],$=ci(G.tid),xe=or($,G.tid<=oi&&$&&$.mips?$.mips:1,null),Q=xe?xe.view:null,W=xe?xe.mips:0;if(Q!==G.view||W!==G.mips)return null}let x,N;if(f){const _=new Int32Array(e.buffer,e.byteOffset,u);x=zl(_,t.instShadowI32,u),N=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,u),0);const _=new Int32Array(l.f32.buffer,l.f32.byteOffset,u);x=zl(_,t.instShadowI32,u),N=l.f32}const k=!Object.is(i,l.lastR)||!Object.is(a,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,y.cssW)||!Object.is(l.cssH,y.cssH),D=x.first<u,C=D?x.first/q|0:0,M=D?x.last/q|0:-1,re=D?M-C+1:0;let I=!0,ee=y.clearR,T=y.clearG,U=y.clearB;if(i!==y.r||a!==y.g||n!==y.b||D&&C<=y.firstClearSkipped){const _=Ll(N,r,m,s,l.dpr,i,a,n,1);_.start!==y.firstClearSkipped||_.usedOpaqueFillClear!==y.usedOpaqueFillClear||_.usedOpaqueFillClear&&(_.clearR!==y.clearR||_.clearG!==y.clearG||_.clearB!==y.clearB)?I=!1:(ee=_.clearR,T=_.clearG,U=_.clearB)}if(I&&re>Math.min($s,r)&&(I=!1),I&&D){const _=t.instShadowF32;if(l.stripsOn&&C>y.firstClearSkipped){const $=C-1,xe=$*q;(_[xe+20]|0)===0&&Math.round(_[xe+5])===2&&zr(_,$,r,l.dpr,m,s,P,y.flatReady)!==zr(N,$,r,l.dpr,m,s,P,R)&&(I=!1)}const G=C<y.firstClearSkipped?y.firstClearSkipped:C;for(let $=G;I&&$<=M;$++)if(!Jn(_,N,$,r,l.dpr,m,s,y,P,R)){I=!1;break}}if(!I)return{status:null,copiedF32:v,diff:x,sentinelDirty:k};try{const G=g.ctx.getCurrentTexture().createView(),$=p.createCommandEncoder();if(y.cullJobs.length>0){const W=Fa(),V=$.beginComputePass();V.setPipeline(t.cullCsPipes.count);for(let se=0;se<y.cullJobs.length;se++){const le=y.cullJobs[se];V.setBindGroup(0,W,[le.uboSlot*t.cullUboStride]),V.dispatchWorkgroups(le.wgCount,1,1)}V.setPipeline(t.cullCsPipes.scan);for(let se=0;se<y.cullJobs.length;se++){const le=y.cullJobs[se];V.setBindGroup(0,W,[le.uboSlot*t.cullUboStride]),V.dispatchWorkgroups(1,1,1)}V.setPipeline(t.cullCsPipes.scatter);for(let se=0;se<y.cullJobs.length;se++){const le=y.cullJobs[se];V.setBindGroup(0,W,[le.uboSlot*t.cullUboStride]),V.dispatchWorkgroups(le.wgCount,1,1)}V.end()}const xe=$.beginRenderPass({colorAttachments:[{view:G,loadOp:"clear",storeOp:"store",clearValue:{r:ee,g:T,b:U,a:1}}]});xe.setViewport(0,0,m,s,0,1),xe.setScissorRect(0,0,m,s),xe.executeBundles([y.bundle]),xe.end();const Q=$.finish();if(t.instShadowF32Gen=-1,D){const W=x.first,V=x.last,se=V+1-W;f&&l.f32.set(e.subarray(W,V+1),W);const le=new Uint32Array(N.buffer,N.byteOffset,u);se*10<w*6?(t.instShadowU32.set(le.subarray(W,V+1),W),ce.writeBuffer(t.instBuf,W*4,le,W,se)):(t.instShadowU32.set(le,0),ce.writeBuffer(t.instBuf,0,le,0,u))}if(k){l.f32.fill(0,u,u+q),l.f32[u]=-16,l.f32[u+1]=-16,l.f32[u+2]=l.cssW+32,l.f32[u+3]=l.cssH+32,l.f32[u+8]=i,l.f32[u+9]=a,l.f32[u+10]=n,l.f32[u+11]=1,l.f32[u+16]=-1e9,l.f32[u+17]=-1e9,l.f32[u+18]=1e9,l.f32[u+19]=1e9;const W=new Uint32Array(l.f32.buffer,l.f32.byteOffset+u*4,q);t.instShadowU32.set(W,u),ce.writeBuffer(t.instBuf,u*4,W,0,q),y.r=i,y.g=a,y.b=n,y.clearR=ee,y.clearG=T,y.clearB=U,y.cssW=l.cssW,y.cssH=l.cssH}y.uboCount>0&&y.uboSnapshot&&Ka(y.uboSnapshot,y.uboCount*t.uboFloats,g),y.cullCount>0&&y.cullUboSnapshot&&t.cullUboBuf&&Ya(y.cullUboSnapshot,y.cullCount*t.cullUboFloats,g),ce.submit([Q])}catch(_){return Vi(t),Ki(t),Yi(t),g.solidBundle=null,fe.log("invar webgpu present error: "+_),{status:qr("wgpu-present-error",e,r,i,a,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=r,l.lastR=i,l.lastG=a,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=Nr(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=m,l.curH=s,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,Jl(!0,l.adFrameSerial),g.swapOk=!0,g.swapW=m,g.swapH=s,g.swapDpr=l.dpr,g.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),g.validatedW=m,g.validatedH=s,g.firstValidated=!0,l.firstFrameSubmitted&&Al(),Yr(),{status:"presented"}}function Ha(e,r){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===r&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===r&&l.wgpuWin.swapDpr===l.dpr}function ja(e){return e&&!l.adSettling&&!l.videoPending()&&ca<0&&!l.rendering&&l.refFrameName===null}function ko(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing)return!1;const e=l.canvas.width|0,r=l.canvas.height|0,i=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=i&&r<=i&&ja(Ha(e,r))}function Kl(e,r,i,a,n,c,m=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";Pl();const s=l.canvas.width|0,d=l.canvas.height|0;if(!(s>0&&d>0))return"deferred";const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(s>f||d>f)return qr("wgpu-canvas-oversized:"+s+"x"+d,r,i,a,n,c);const v=Ha(s,d);let u=null;if(e){if(!l.lastKept)return"deferred";i=l.lastN,a=l.lastR,n=l.lastG,c=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,ja(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,Nr(),gs(),"quiet";const w=So(r,i,a,n,c,m,s,d);if(w&&w.status!==null)return w.status;const g=i*q;if(t.instShadowF32Gen=-1,w)!w.copiedF32&&w.diff.first<g&&((w.diff.last+1-w.diff.first)*10<g*6?l.f32.set(r.subarray(w.diff.first,w.diff.last+1),w.diff.first):l.f32.set(r.subarray(0,g),0)),u={first:w.diff.first,last:w.diff.last,sentinelDirty:w.sentinelDirty};else if(l.f32.length<g+q&&(l.f32=new Float32Array(g*2+q)),typeof r.subarray=="function")l.f32.set(r.subarray(0,g),0);else for(let y=0;y<g;y++)l.f32[y]=r[y];l.f32Gen++,l.f32.fill(0,g,g+q),l.f32[g]=-16,l.f32[g+1]=-16,l.f32[g+2]=l.cssW+32,l.f32[g+3]=l.cssH+32,l.f32[g+8]=a,l.f32[g+9]=n,l.f32[g+10]=c,l.f32[g+11]=1,l.f32[g+16]=-1e9,l.f32[g+17]=-1e9,l.f32[g+18]=1e9,l.f32[g+19]=1e9,l.lastN=i,l.lastR=a,l.lastG=n,l.lastB=c,l.lastKept=!0}return Es(i,()=>Co(e,r,i,a,n,c,m,s,d,v,u))}function Co(e,r,i,a,n,c,m,s,d,f,v=null){Pl();const u=wo(l.f32,i,L);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(u.unsupKind>=0)return qr("wgpu-unsupported-kind:"+u.unsupKind,r,i,a,n,c);if(!u.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=Nr(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,Jr.size!==0&&(v=null),u.hasVeil&&(ua(i,l.adFrameSerial),v=null);let w=l.shiftHas;l.shiftHas=!1;const g=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===s&&l.wgpuWin.cv.h===d&&l.wgpuWin.cvDpr===l.dpr),y=!l.dirtyTold||l.dirtyWhole||l.missing,X=y||!g;X&&(w=!1),w&&(!g||oa())&&(w=!1,l.dirtyWhole=!0);const P=!X&&!l.dirtyWhole&&l.adSettling,Y=l.dirty.length,F=P?[]:null;if(P){for(let T=0;T<Xt;T++){const U=l.adSlots[T];U.active&&U.settleLeft>0&&l.dirty.push([U.cx-U.hx-4,U.cy-U.hy-4,U.hx*2+8,U.hy*2+8])}for(const T of l.veil.slots)T.who!==0&&T.settleLeft>0&&l.dirty.push([T.cx-T.hx-2,T.cy-T.hy-2,T.hx*2+4,T.hy*2+4])}const R=X||l.dirtyWhole,b=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==s||l.wgpuWin.validatedH!==d)&&typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function";let x=!1;const N=t.gen,k=l.wgpuWin,D=l.winActive,C=!m&&R&&y&&!w&&!l.rendering&&l.refFrameName===null&&!u.hasGlass;let M=null,re=R;const I=u.hasGlass||u.hasVeil?{adCur:k.adCur||0,veilCur:k.veilCur||0,adSlots:l.adSlots.map(T=>({...T})),veilSlots:l.veil.slots.map(T=>({...T}))}:null,ee=()=>{if(I){k.adTex&&(k.adCur=I.adCur),k.veilTex&&(k.veilCur=I.veilCur);for(let T=0;T<l.adSlots.length;T++)Object.assign(l.adSlots[T],I.adSlots[T]);for(let T=0;T<l.veil.slots.length;T++)Object.assign(l.veil.slots[T],I.veilSlots[T])}};try{b&&(p.pushErrorScope("validation"),p.pushErrorScope("out-of-memory"),p.pushErrorScope("internal"),x=!0);let T=null,U=null;if(C)T=k.ctx.getCurrentTexture(),U=T.createView();else if(!to(k,s,d,w))throw new Error("canvas texture allocation failed");l.curW=s,l.curH=d,l.curScale=l.dpr,l.donorPlanReady=!1,u.hasGlass?Kr(i,s/l.dpr,d/l.dpr,l.dpr):l.donorPlanReady=!0,Wi.clear(),Bi.clear(),zi.clear();const _=C?null:Ms(!R&&k.cvOk,F,Y);_&&_.length>0&&u.hasGlass&&ms(_,i,i>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,a,n,c,1,1],zi,F,(B,pe,J)=>Na(k,B,pe,J)),C&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let G=_?_.map(([B,pe,J,A])=>[B,d-(pe+A),J,A]):null,$=Math.max(1,G?G.length:1);const xe=B=>{const pe=i+1+u.blurPops*B,J=(u.runCount+u.bandable*2+u.blurPops+(u.hasGlass?u.adaptiveNonGlass*2+u.glassCaptures*4:0)+16)*B,A=(u.glassCaptures*14+u.blurPops*8+u.lensCount*6+16)*B,ne=((Xt*2+Pi)*Math.max(1,u.glassCaptures)+16)*B,ve=(u.glassCaptures+u.blurPops+8)*B,bt=t.blurCsReady?(u.glassCaptures*8+u.blurPops*6+u.lensCount*4+8)*B:0;return Ma(pe)&&Cl(J)&&Ol(A)&&Wl(ne)&&Ur(ve)>0&&(bt===0||El(bt)>0)};if(!xe($)&&($>1&&(G=null,$=1,w=!1,Wi.clear(),Bi.clear(),zi.clear()),!xe($)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&Ni()&&!G&&!u.hasGlass&&!u.hasBlurLayer&&!u.hasLens&&!u.hasVeil&&i>=Zi&&Bl(i,Math.ceil(i/Qr)+16,Math.max(16,Math.ceil(i/Zi)+16)),l.drewMissing=!1,l.glassDrawn=!1;let Q=null,W=null,V=!1,se=null,le=null;for(let B=0;B<2;B++){Q=p.createCommandEncoder(),se=[],le=[];let pe=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(M=t.pendingMipmaps.splice(0),tr(t,Q,M,se,le),le.length>0)){pe=new Set;for(let bt=0;bt<le.length;bt++)pe.add(le[bt].tex)}W={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},V=!1,!C&&w&&k.cvOk&&G&&k.cv2&&io(Q,W,k.cv.view,k.cv2.view,s,d,G)&&(V=!0);const J=C?T:V?k.cv2.tex:k.cv.tex,A=C?U:V?k.cv2.view:k.cv.view,ne=!G||w&&!V?null:G;re=!ne,ne||(Wi.clear(),Bi.clear(),zi.clear());const ve=Va(Q,W,k,J,A,L,s,d,l.dpr,l.f32,i,a,n,c,ne,1,!1,u.hasGlass,pe,u.hasBlurLayer,u.hasLens,w,u.hasVeil,u.runs,u.runsMeta,!0);if(ve!==1&&(Qi(),k.blPyCache=null),ve===0)return ee(),M&&(t.pendingMipmaps.unshift(...M),M=null,hr(t)),_i(W,!1),x&&(x=!1,Promise.all([p.popErrorScope(),p.popErrorScope(),p.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,k.cvOk=!1,k.swapOk=!1,"deferred";if(ve===-1)throw ee(),_i(W,!1),new Error("UBO buffer limit exceeded");if(!C&&(T||(T=k.ctx.getCurrentTexture()),Dr(Q,W,(V?k.cv2:k.cv).view,T.createView(),L,s,d,0,0)<0))throw ee(),_i(W,!1),new Error("UBO buffer limit exceeded");if(W.grew){if(Qi(),k.blPyCache=null,Wi.clear(),Bi.clear(),zi.clear(),ee(),l.drewMissing=!1,l.glassDrawn=!1,G&&(G=null,w=!1,t.cullCsReady&&Ni()&&!u.hasGlass&&!u.hasBlurLayer&&!u.hasLens&&!u.hasVeil&&i>=Zi&&Bl(i,Math.ceil(i/Qr)+16,Math.max(16,Math.ceil(i/Zi)+16))),M&&(t.pendingMipmaps.unshift(...M),M=null),_i(W,!1),B===1)throw new Error("UBO buffer limit exceeded");continue}break}if(V){const B=k.cv;k.cv=k.cv2,k.cv2=B}const te=(i+1)*q,be=Ni();if(!be||W.compInsts.length>0){ce.writeBuffer(t.instBuf,0,l.f32.subarray(0,te));for(let B=0;B<W.compInsts.length;B++)ce.writeBuffer(t.instBuf,(i+1+B)*q*4,W.compInsts[B]);Vi(t)}else{const B=new Uint32Array(l.f32.buffer,l.f32.byteOffset,te);if(t.instShadowValid&&t.instShadowWin===k&&t.instShadowN===i&&t.instShadowU32&&t.instShadowU32.length>=te&&t.instShadowI32){const pe=t.instShadowU32;let J,A;if(v){const ne=i*q;J=v.first,A=v.last;for(let ve=ne;ve<te;ve++)B[ve]!==pe[ve]&&(A<0&&(J=ve),A=ve);J>=ne&&A<0&&(J=te)}else{const ne=new Int32Array(l.f32.buffer,l.f32.byteOffset,te),ve=zl(ne,t.instShadowI32,te);J=ve.first,A=ve.last}if(J<te){const ne=A+1-J;ne*10<te*6?(pe.set(B.subarray(J,A+1),J),ce.writeBuffer(t.instBuf,J*4,B,J,ne)):(pe.set(B,0),ce.writeBuffer(t.instBuf,0,B,0,te))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<te){let pe=t.instShadowU32?t.instShadowU32.length:4096*q;for(;pe<te;)pe*=2;t.instShadowU32=new Uint32Array(pe),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(B,0),t.instShadowN=i,t.instShadowWin=k,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,ce.writeBuffer(t.instBuf,0,B,0,te)}}if(W.uboCursor>0){const B=W.uboCursor*t.uboFloats;if(!be)ce.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,B)),Ki(t);else{const pe=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,B);Ka(pe,B,k)}}if(W.postCursor>0&&ce.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,W.postCursor*t.postUboFloats)),W.adCursor>0&&ce.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,W.adCursor*t.adUboFloats)),W.blitCursor>0&&ce.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,W.blitCursor*t.blitUboFloats)),W.blurCsCursor>0&&t.blurCsUboBuf&&ce.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,W.blurCsCursor*t.blurCsUboFloats)),W.cullCursor>0&&t.cullUboBuf){const B=W.cullCursor*t.cullUboFloats,pe=t.cullUboU32.subarray(0,B);be?Ya(pe,B,k):(ce.writeBuffer(t.cullUboBuf,0,pe),Yi(t))}ce.submit([Q.finish()]),M=null,le&&le.length>0&&er(t,le),se&&se.length>0&&It(t,se),_i(W,!0)}catch(T){return ee(),Vi(t),Ki(t),Yi(t),k&&(k.solidBundle=null,k.blPyCache=null),M&&(It(t,M),M=null),x&&(x=!1,Promise.all([p.popErrorScope(),p.popErrorScope(),p.popErrorScope()]).catch(()=>{})),fe.log("invar webgpu present error: "+T),qr("wgpu-present-error",r||l.f32,i,a,n,c)}finally{Wi.clear(),Bi.clear(),zi.clear()}if(P&&!re){for(let T=0;T<Xt;T++){const U=l.adSlots[T];U.active&&U.settleLeft>0&&U.seenSerial!==l.adFrameSerial&&(U.active=!1,U.settleLeft=0,U.lastBd=null,U.lastKey=null)}for(const T of l.veil.slots)T.who!==0&&T.settleLeft>0&&T.updated!==l.adFrameSerial&&(T.who=0,T.settleLeft=0)}if(Jl(re,l.adFrameSerial),l.missing=l.drewMissing,C?(k.swapOk=!l.missing,k.swapW=s,k.swapH=d,k.swapDpr=l.dpr,k.cvOk=!1):(k.cvOk=!l.missing,k.cvDpr=l.dpr,k.swapOk=!1),D===0&&(l.firstFrameSubmitted=!0),x){x=!1;const T=l.refFrameName;T!==null&&(l.refFrameName=null);const U=Promise.all([p.popErrorScope(),p.popErrorScope(),p.popErrorScope()]),_=T!==null?ll(k.cv.tex,s,d,L==="bgra8unorm",!1,k.cv.view,L):null;let G=!1;const $=()=>k.destroyed||D!==0&&(!ei[D]||ei[D].closed||ei[D].closing||ei[D].wgpuWin!==k),xe=V=>{_&&_.catch(()=>{}),!($()||l.stopped||t.lost||l.deviceGen!==N||l.activeBackendKind!=="webgpu")&&(T!==null&&l.refFrameName===null&&(l.refFrameName=T),Zt(0,()=>Et(V,!0)))};k.frameScopeTimers||(k.frameScopeTimers=new Set),k.deviceFrameScopeTimers=t.frameScopeTimers;let Q=setTimeout(()=>{if(t.frameScopeTimers.delete(Q),k.frameScopeTimers&&k.frameScopeTimers.delete(Q),Q=0,!G){if(G=!0,$()){_&&_.catch(()=>{});return}fe.log("invar webgpu frame scope timed out"),xe("wgpu-frame-scope-timeout")}},Dl());t.frameScopeTimers.add(Q),k.frameScopeTimers.add(Q);const W=()=>{if(Q){const V=Q;Q=0;const se=t.frameScopeTimers.delete(V),le=k.frameScopeTimers?k.frameScopeTimers.delete(V):!1;(se||le)&&clearTimeout(V)}};return U.then(V=>{if(G){_&&_.catch(()=>{});return}if(G=!0,W(),$()||l.stopped||t.lost||l.deviceGen!==N||l.activeBackendKind!=="webgpu"){_&&_.catch(()=>{});return}const se=V.find(Boolean);if(se){fe.log("invar webgpu frame scope error: "+(se.message||se)),xe("wgpu-canvas-error");return}k.validatedW=s,k.validatedH=d,k.firstValidated=!0,l.firstFrameSubmitted&&Al(),Zt(D,()=>{$()||l.stopped||t.lost||l.deviceGen!==N||l.activeBackendKind!=="webgpu"||(Yr(),_&&_.then(le=>{!le||l.deviceGen!==N||l.stopped||$()||Is(T,le)}).catch(()=>{}),D===0&&ca>=0&&fe.requestFrame())})},V=>{if(G){_&&_.catch(()=>{});return}if(G=!0,W(),$()){_&&_.catch(()=>{});return}fe.log("invar webgpu frame scope rejected: "+V),xe("wgpu-scope-rejected")}),"pending-scope"}return k.validatedW=s,k.validatedH=d,k.firstValidated=!0,l.firstFrameSubmitted&&Al(),Yr(),"presented"}function Lo(e,r,i,a,n){return Kl(!1,e,r,i,a,n)}function Po(){return Kl(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function To(e,r,i,a,n,c){if(t.lost||e<=0||r<=0||i<=0||!(a>0)||c<0)return 0;Pl();const m=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>m||i>m)return 0;const s=xt+e;let d=0,f=0,v=0,u=0;for(let J=0;J<c;J++){const A=J*q,ne=Math.round(n[A+5]);if(ne!==12&&!tl.has(ne))return 0;const ve=n[A+20]|0;if(ve===s)return 0;ve<0&&ve!==u?(f++,u=ve):ve>=0&&Xr(ne)&&(u=0),ne===15&&d++,ne===8&&v++}if(!Ma(c+1+d))return 0;const w=c*2+d+16,g=f*14+d*8+v*6+16,y=(Xt*2+Pi)*Math.max(1,f)+16,X=f+d+8,P=t.blurCsReady?f*8+d*6+v*4+8:0;if(!Cl(w)||!Ol(g)||!Wl(y)||Ur(X)===0||P>0&&El(P)===0)return 0;const Y=Ft.get(e);let F=Y,R=null;if(!F||F.w!==r||F.h!==i||!F.wgpuTex||F.isF16||F.mipmaps)try{R=p.createTexture({size:[r,i,1],format:"rgba8unorm",usage:ct|rt|Lt|gt});const J=R.createView();F={tex:null,fb:null,wgpuTex:R,wgpuView:J,wgpuRenderView:J,w:r,h:i,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(R)try{R.destroy()}catch{}return 0}const S=c*q,b=new Float32Array(S+q);if(S>0)if(typeof n.subarray=="function")b.set(n.subarray(0,S),0);else for(let J=0;J<S;J++)b[J]=n[J];const x=l.wgpuWin||{cv:null,cv2:null},N=l.f32,k=l.f32Gen,D=l.curW,C=l.curH,M=l.curScale,re=l.cutOn,I=$e.slice(),ee=l.adMode,T=l.donorPlanReady,U=Float32Array.from(Ke),_=Float32Array.from(Ge),G=Float32Array.from(Qt),$=l.gn,xe=l.gthrough,Q=l.adCurMask,W=l.gadN,V=e>=rs&&e<=is&&r===l.canvas.width&&i===l.canvas.height&&a===l.dpr;let se=0,le=null,te=null,be=null,B=null,pe=null;try{l.f32=b,l.f32Gen++,l.curW=r,l.curH=i,l.curScale=a,l.cutOn=!1,l.adMode=V?0:-1,V&&ua(c,l.adFrameSerial),l.donorPlanReady=!1,Kr(c,r/a,i/a,a);for(let J=0;J<2;J++){le=p.createCommandEncoder(),B=[],pe=[];let A=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(be=t.pendingMipmaps.splice(0),tr(t,le,be,B,pe),pe.length>0)){A=new Set;for(let ne=0;ne<pe.length;ne++)A.add(pe[ne].tex)}if(te={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},se=Va(le,te,x,F.wgpuTex,F.wgpuRenderView||F.wgpuView,"rgba8unorm",r,i,a,b,c,0,0,0,null,0,!0,!0,A,!1,!1,!1,!1,null,null,!1),se===1&&te.grew){if(Qi(),x.blPyCache=null,be&&(t.pendingMipmaps.unshift(...be),be=null),_i(te,!1),J===1){se=-1;break}continue}break}}catch(J){fe.log("invar webgpu layerRender encode error: "+J),se=-1}finally{l.f32=N,l.f32Gen=k,l.curW=D,l.curH=C,l.curScale=M,l.cutOn=re;for(let J=0;J<4;J++)$e[J]=I[J];l.adMode=ee,l.donorPlanReady=T,Ke.set(U),Ge.set(_),Qt.set(G),l.gn=$,l.gthrough=xe,l.adCurMask=Q,l.gadN=W}if(se!==1){if(be&&(It(t,be),be=null),Qi(),x.blPyCache=null,_i(te,!1),R)try{R.destroy()}catch{}return 0}try{Vi(t),Ki(t),Yi(t),ce.writeBuffer(t.instBuf,0,b.subarray(0,(c+1)*q));for(let J=0;J<te.compInsts.length;J++)ce.writeBuffer(t.instBuf,(c+1+J)*q*4,te.compInsts[J]);te.uboCursor>0&&ce.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,te.uboCursor*t.uboFloats)),te.postCursor>0&&ce.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,te.postCursor*t.postUboFloats)),te.adCursor>0&&ce.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,te.adCursor*t.adUboFloats)),te.blitCursor>0&&ce.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,te.blitCursor*t.blitUboFloats)),te.blurCsCursor>0&&t.blurCsUboBuf&&ce.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,te.blurCsCursor*t.blurCsUboFloats)),te.cullCursor>0&&t.cullUboBuf&&ce.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,te.cullCursor*t.cullUboFloats)),ce.submit([le.finish()])}catch(J){if(be&&(It(t,be),be=null),Qi(),x.blPyCache=null,_i(te,!1),R)try{R.destroy()}catch{}return fe.log("invar webgpu layerRender submit error: "+J),0}if(be=null,pe&&pe.length>0&&er(t,pe),B&&B.length>0&&It(t,B),_i(te,!0),R){if(Y&&Y.wgpuTex){t.cancelPendingMipmap(Y.wgpuTex);try{Y.wgpuTex.destroy()}catch{}}Ft.set(e,F)}return xr(xt+e),gr(xt+e),hi(!0),1}function zo(e,r,i,a,n,c,m,s,d,f){if(t.lost||e<=0||r<=0||i<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>v||i>v||c<0||s<0||f<0||c>0&&(!n||n.length<c*4)||s>0&&(!m||m.length<s)||f>0&&(!d||d.length<f*24))return 0;const u=xt+e;for(let R=0;R<f;R++){const S=R*24,b=Ri(d[S]),x=Ri(d[S+1]),N=Ri(d[S+2]),k=Ri(d[S+3]),D=Ri(d[S+4]),C=Ri(d[S+5]),M=Ri(d[S+6]);if(b===null||x===null||N===null||k===null||D===null||C===null||M===null||k===u||D===u||C<0||C>6||M<0||M>2||x<3||b<0||x>s-b||N<0||N>=c)return 0;const re=c-N;for(let I=0;I<x;I++){const ee=m[b+I];if(ee<0||ee>=re)return 0}}let w=Ft.get(e),g=w;if(g&&g.isF16||f>0&&!uo(f))return 0;let y=!1;if(!g||g.w!==r||g.h!==i||!g.wgpuTex){y=!0;let R=null;try{R=p.createTexture({size:[r,i,1],format:"rgba8unorm",usage:ct|rt|Lt|gt})}catch{if(R)try{R.destroy()}catch{}return 0}if(w&&w.wgpuTex){t.cancelPendingMipmap(w.wgpuTex);try{w.wgpuTex.destroy()}catch{}}const S=R.createView();g={tex:null,fb:null,wgpuTex:R,wgpuView:S,wgpuRenderView:S,w:r,h:i,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ft.set(e,g)}const X=p.createCommandEncoder();let P=null;const Y=[],F=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(P=t.pendingMipmaps.splice(0),tr(t,X,P,Y,F));try{const R=X.beginRenderPass({colorAttachments:[{view:g.wgpuRenderView||g.wgpuView,loadOp:a||y?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(R.setViewport(0,0,r,i,0,1),R.setScissorRect(0,0,r,i),f>0&&c>0&&s>0&&n&&m){const S=Math.max(16,Math.ceil(c*16/4)*4);if(!t.meshVbo||t.meshVboBytes<S){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(S,4096),t.meshVbo=p.createBuffer({size:t.meshVboBytes,usage:32|Je})}const b=Math.max(4,Math.ceil(s*4/4)*4);if(!t.meshIbo||t.meshIboBytes<b){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(b,4096),t.meshIbo=p.createBuffer({size:t.meshIboBytes,usage:16|Je})}const x=n instanceof Float32Array?n.subarray(0,c*4):Float32Array.from(n.slice(0,c*4)),N=m instanceof Uint32Array?m.subarray(0,s):Uint32Array.from(m.slice(0,s));ce.writeBuffer(t.meshVbo,0,x),ce.writeBuffer(t.meshIbo,0,N),R.setVertexBuffer(0,t.meshVbo),R.setIndexBuffer(t.meshIbo,"uint32");let k=-1;for(let D=0;D<f;D++){const C=D*24,M=d[C]|0,re=d[C+1]|0,I=d[C+2]|0,ee=d[C+3]|0,T=d[C+4]|0,U=d[C+5]|0,_=D*t.meshUboFloats,G=t.meshUboCpu;G[_+0]=d[C+8],G[_+1]=d[C+9],G[_+2]=d[C+10],G[_+3]=d[C+11],G[_+4]=d[C+12],G[_+5]=d[C+13],G[_+6]=d[C+14],G[_+7]=d[C+15],G[_+8]=d[C+16],G[_+9]=d[C+17],G[_+10]=d[C+18],G[_+11]=d[C+19],G[_+12]=d[C+20],G[_+13]=d[C+21],G[_+14]=d[C+22],G[_+15]=d[C+7],G[_+16]=d[C+6],G[_+17]=ee>0?1:0,G[_+18]=0,G[_+19]=0,G[_+20]=0,G[_+21]=0,G[_+22]=0,G[_+23]=0,U!==k&&(R.setPipeline(po(U)),k=U);const $=ee>0?ci(ee):null,xe=T>0?ci(T):null,Q=p.createBindGroup({layout:ml,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:$&&$.wgpuView?$.wgpuView:t.standView},{binding:2,resource:xe&&xe.wgpuView?xe.wgpuView:t.standView},{binding:3,resource:li}]});R.setBindGroup(0,Q,[D*t.meshUboStride]),R.drawIndexed(re,1,M,I,0)}ce.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,f*t.meshUboFloats))}R.end(),ce.submit([X.finish()]),P=null,F.length>0&&er(t,F),Y.length>0&&It(t,Y)}catch(R){return P&&(It(t,P),P=null),fe.log("invar webgpu meshDrawBatch error: "+R),0}return g.mipmaps&&g.mips>1&&ir(g.wgpuTex,r,i,g.mips,"rgba8unorm"),xr(xt+e),gr(xt+e),hi(!0),1}function Ro(e,r,i,a){if(t.lost||e<=0||r<=0||i<=0||r>16384||i>16384||!a)return 0;const n=r*i*4;if(a.byteLength<n)return 0;const c=Ft.get(e);if(c&&c.isF16)return 0;const m=a.byteLength===n?a:a.subarray(0,n),s={bytesPerRow:r*4,rowsPerImage:i};let d=c;if(!d||d.w!==r||d.h!==i||!d.wgpuTex){const f=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(r>f||i>f)return 0;let v=null,u=null;try{v=p.createTexture({size:[r,i,1],format:"rgba8unorm",usage:ct|rt|Lt|gt}),u=v.createView(),ce.writeTexture({texture:v,mipLevel:0},m,s,[r,i,1])}catch(w){if(fe.log("invar webgpu layerUploadRgba error: "+w),v)try{v.destroy()}catch{}return 0}if(c&&c.wgpuTex){t.cancelPendingMipmap(c.wgpuTex);try{c.wgpuTex.destroy()}catch{}}d={tex:null,fb:null,wgpuTex:v,wgpuView:u,wgpuRenderView:u,w:r,h:i,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ft.set(e,d)}else{try{ce.writeTexture({texture:d.wgpuTex,mipLevel:0},m,s,[r,i,1])}catch(f){return fe.log("invar webgpu layerUploadRgba error: "+f),0}d.mipmaps&&d.mips>1&&ir(d.wgpuTex,r,i,d.mips,"rgba8unorm")}return xr(xt+e),gr(xt+e),hi(!0),1}const Mo=`diagnostic(off, derivative_uniformity);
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
`,Uo=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,Ar=272;let Fr=null,$a=null;const fr=new Float32Array(Ar/4);function Xa(e,r,i){r.failed||(r.failed=!0,!(l.stopped||t.lost||l.deviceGen!==r.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==r||_r&&_r.get(e.id)!==e||(fe.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+i),Zt(0,()=>Et("wgpu-custom-shader",!0)))))}const Ja=typeof p.pushErrorScope=="function"&&typeof p.popErrorScope=="function";function Yl(){Ja&&(p.pushErrorScope("validation"),p.pushErrorScope("internal"))}function Gr(e,r,i){Ja&&Promise.all([p.popErrorScope(),p.popErrorScope()]).then(a=>{const n=a.find(Boolean);n&&Xa(e,r,i+": "+(n.message||n))},()=>{})}function Hl(e,r){let i=e.wgpu;if(!i||i.st!==t){Fr||(Fr=p.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:Ar}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),$a=p.createPipelineLayout({bindGroupLayouts:[Fr]})),i={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=i,Yl();try{i.mod=p.createShaderModule({label:"invar-custom-"+e.id,code:Mo+e.wgsl+Uo}),i.ubuf=p.createBuffer({size:Ar,usage:Rt|Je})}finally{Gr(e,i,"module")}typeof i.mod.getCompilationInfo=="function"&&i.mod.getCompilationInfo().then(n=>{const c=n&&Array.isArray(n.messages)?n.messages.filter(m=>m&&m.type==="error"):[];c.length>0&&Xa(e,i,c.map(m=>`${m.lineNum}:${m.linePos} ${m.message}`).join("; "))},()=>{})}if(i.failed)return null;let a=i.pipes.get(r);if(!a){Yl();try{a=p.createRenderPipeline({label:"invar-custom-"+e.id+":"+r,layout:$a,vertex:{module:i.mod,entryPoint:"invar_custom_vs"},fragment:{module:i.mod,entryPoint:"invar_custom_fs",targets:[{format:r}]},primitive:{topology:"triangle-list"}})}finally{Gr(e,i,"pipeline "+r)}i.pipes.set(r,a)}return a}function Do(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!Hl(e,"rgba8unorm")}catch(r){if(fe.log("invar webgpu custom shader create error: "+r),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function qo(e){const r=e&&e.wgpu;if(r&&(e.wgpu=null,r.ubuf&&r.st===t))try{r.ubuf.destroy()}catch{}}function Ao(e,r,i,a,n,c,m,s,d){if(t.lost||!e||!e.wgsl||r<=0||i<=0||a<=0)return 0;const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>f||a>f)return 0;const v=Math.min(4,Math.max(0,s|0)),u=xt+r;for(let D=0;D<v;D++){const C=m[D]|0;if(C===u)return 0;if(C>=xt){const M=Ft.get(C-xt);if(!M||!M.wgpuTex)return 0}}const w=(d&1)!==0&&t.customF16Ok!==!1,g=(d&2)!==0;let y;try{y=Hl(e,w?"rgba16float":"rgba8unorm")}catch(D){return fe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+D),Et("wgpu-custom-shader",!0,!0)?-1:0}if(!y)return 0;const X=Ft.get(r);let P=X;if(!P||P.w!==i||P.h!==a||!P.wgpuTex||!!P.isF16!==w||!!P.mipmaps!==g){const D=g?jr(i,a):1,C=ct|rt|Lt|gt;let M=null,re=w;if(re)try{M=p.createTexture({size:[i,a,1],mipLevelCount:D,format:"rgba16float",usage:C})}catch{M=null,t.customF16Ok=!1,re=!1}if(!M)try{M=p.createTexture({size:[i,a,1],mipLevelCount:D,format:"rgba8unorm",usage:C})}catch{return 0}if(X&&X.wgpuTex){t.cancelPendingMipmap(X.wgpuTex);try{X.wgpuTex.destroy()}catch{}}const I=M.createView();P={tex:null,fb:null,wgpuTex:M,wgpuView:I,wgpuRenderView:D>1?M.createView({baseMipLevel:0,mipLevelCount:1}):I,w:i,h:a,isF16:re,mipmaps:g,mips:D,layerGen:++l.wgpuLayerGen},Ft.set(r,P)}const Y=P.isF16?"rgba16float":"rgba8unorm";if(Y!==(w?"rgba16float":"rgba8unorm")){try{y=Hl(e,Y)}catch(D){return fe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+D),Et("wgpu-custom-shader",!0,!0)?-1:0}if(!y)return 0}const F=e.wgpu;fr.fill(0);const R=Math.min(64,Math.max(0,c|0));for(let D=0;D<R;D++)fr[D]=n[D];fr[64]=i,fr[65]=a;const S=p.createCommandEncoder();let b=null;const x=[],N=[];let k=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(b=t.pendingMipmaps.splice(0),tr(t,S,b,x,N),N.length>0&&(k=new Set(N.map(D=>D.tex)))),Yl();try{const D=[t.standView,t.standView,t.standView,t.standView];for(let re=0;re<v;re++){const I=m[re]|0;if(I<=0)continue;const ee=or(ci(I),1,k);ee&&ee.view&&(D[re]=ee.view)}const C=p.createBindGroup({layout:Fr,entries:[{binding:0,resource:{buffer:F.ubuf,offset:0,size:Ar}},{binding:1,resource:D[0]},{binding:2,resource:D[1]},{binding:3,resource:D[2]},{binding:4,resource:D[3]},{binding:5,resource:li}]});ce.writeBuffer(F.ubuf,0,fr);const M=S.beginRenderPass({colorAttachments:[{view:P.wgpuRenderView||P.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});M.setPipeline(y),M.setBindGroup(0,C),M.draw(3,1,0,0),M.end(),ce.submit([S.finish()]),b=null}catch(D){return b&&It(t,b),fe.log("invar webgpu custom shader run error: "+D),Gr(e,F,"run"),0}return Gr(e,F,"run"),N.length>0&&er(t,N),x.length>0&&It(t,x),P.mipmaps&&P.mips>1&&ir(P.wgpuTex,i,a,P.mips,Y),xr(u),gr(u),hi(!0),1}function Fo(){try{const e=h&&h.info;if(e){const r=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(r.length)return"WebGPU ("+r.join(" / ")+")"}}catch{}return"WebGPU"}const Qa={kind:"webgpu",state:t,info:Fo,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,r=l.winActive;if(!e)return null;const i=l.canvas.width|0,a=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&e.cv.w===i&&e.cv.h===a&&e.cvDpr===l.dpr)&&l.lastKept&&Kl(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.w!==i||e.cv.h!==a||e.cvDpr!==l.dpr)return null;const c=await ll(e.cv.tex,e.cv.w,e.cv.h,L==="bgra8unorm",!1,e.cv.view,L);return!c||r!==0&&(!ei[r]||ei[r].closed||ei[r].wgpuWin!==e)||r===0&&(ei[0]?ei[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:c},drive:e=>e===11?l.contextAnew:!1,present:Lo,canPresentQuiet:ko,presentFromCache:Po,renderDirty:Gs,renderScrollShift:Os,glassLightAngle:Fs,isLost:()=>t.lost,warmCorePipelines:eo,layerRender:To,meshDrawBatch:zo,layerUploadRgba:Ro,shaderCreate:Do,shaderRun:Ao,shaderDestroy:qo};return t.backend=Qa,Qa}function hn(o,h,p,K,L,H){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(o,h,p,K,L,H):0}async function yn(o){const h=o|0,p=Ft.get(h);if(!p||!p.wgpuTex||!(p.w>0&&p.h>0))return null;const K=p.layerGen,L=await ll(p.wgpuTex,p.w,p.h,!1,!!p.isF16);if(!L)return null;const H=Ft.get(h);return!H||H!==p||H.layerGen!==K?null:L}function wn(o){if(!Cs())return!1;const h=l.wgpuState.device,p=l.deviceGen,K=typeof h.pushErrorScope=="function"&&typeof h.popErrorScope=="function";let L=!1;try{const H=o.canvas.getContext("webgpu");if(!H)return!1;if(K&&(h.pushErrorScope("validation"),h.pushErrorScope("out-of-memory"),h.pushErrorScope("internal"),L=!0),H.configure({device:h,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:ct}),l.wgpuWin={ctx:H,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},o.wgpuWin=l.wgpuWin,L){L=!1;const we=me=>{if(!(l.stopped||l.deviceGen!==p||o.closed||o.closing)){fe.log(me),zs(o,!0);try{o.win.close()}catch{}}};Promise.all([h.popErrorScope(),h.popErrorScope(),h.popErrorScope()]).then(me=>{const He=me.find(Boolean);He&&we("invar webgpu popup configure scope error: "+(He.message||He))},me=>{we("invar webgpu popup configure scope rejected: "+me)})}return!0}catch{return L&&Promise.all([h.popErrorScope(),h.popErrorScope(),h.popErrorScope()]).catch(()=>{}),!1}}async function Sn(o){try{const h=o.createShaderModule({label:"invar-basic",code:nn});if(h&&typeof h.getCompilationInfo=="function"){const p=await h.getCompilationInfo();if(p&&Array.isArray(p.messages)&&p.messages.some(K=>K&&K.type==="error")){const K=p.messages.filter(L=>L&&L.type==="error").map(L=>`${L.lineNum}:${L.linePos} ${L.message}`).join("; ");return fe.log("invar webgpu invar-basic compile error: "+K),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:h}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:Sn,createWebGPUBackend:bn,destroyWgpuWin:rl,destroyWgpuDevice:fn,wgpuUploadRgbaTexture:pn,wgpuUploadBitmapTexture:dn,wgpuUploadStream:mn,wgpuPutGlyph:vn,wgpuAtlasPut:_n,wgpuAtlasResizePages:xn,wgpuLayerRender:hn,wgpuLayerReadRgbaAsync:yn,wgpuSetupPopupWindow:wn}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(3,$l):globalThis.__invarPendingWebGPU={abi:3,factory:$l})})();
