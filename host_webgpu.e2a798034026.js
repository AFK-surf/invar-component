(()=>{"use strict";function Zl(l){const{AD_MAX:Wt,AD_PEAK_W:Vr,ATLAS:dt,BLUR_LAYERS:ea,FRAME_SNAP_ID_MAX:ns,FRAME_SNAP_ID_MIN:os,GLASS_SLOTS:vr,H:me,INST:q,LAYER_TEX:wt,MB_BLUR_2D_PX:cs,MB_BLUR_2D_SG:us,MB_BLUR_7X7_SG:fs,MB_WINS:ta,MB_X4_SG:_r,STREAM_TEX:oi,VEIL_MAX:yi,VEIL_SETTLE_SEC:ps,VEIL_TAU:ds,adAdvanceCurMask:ms,adCollectAndMatch:vs,adFillUniforms:Kr,adFinalizeFrame:ia,adNextDt:Yr,bandOut:Qt,bareTextBox:_s,blur2dLooks:xs,blurDownsamplePlan:Hr,blurParams:Ti,boxHits:ra,captureKeys:la,closeGlassParts:gs,computeDonorPlan:$r,customShaders:xr,cut:Xe,damageBounds:Mi,damageHits:Ni,damagePinnedSlots:Bi,destroyDeviceOnce:bs,donorEligTids:aa,fallbackToWebGL2:Nt,finishPresent:jr,frameBoxes:sa,frameIndex:na,freeVideoPicture:hs,gadBox:ys,ggb:Zt,glassIdleTick:ws,gmap:Ye,grabLevels:oa,grabOf:Ss,grabSame:ks,blurLayerBounds:Cs,blurBitsShiftEq:Ls,grabShiftSame:Ps,grad:ca,gshape:ua,guvc:Oe,images:Ts,inWin:ei,invalidateWgpuSurfaces:wi,isSimpleRect:Jo,isWgpuActive:Ms,layers:Ot,liquidKindFor:Xr,mbBands:Zi,meshExactInt:zi,mipCount:Jr,outsideCut:zs,plainBlurBits:Rs,progLevelPx:Us,rememberCapture:Qr,resetsGlassBinding:Zr,rtH:fa,rtScale:Ri,rtW:pa,shiftStretched:da,shotAt:el,slotGone:Ds,slotsForget:gr,slotsInvalidate:Vi,slotsInvalidateLayer:br,streams:qs,takeParts:As,texSourceOf:ci,underSame:Fs,underShiftSame:Gs,underTake:Os,veilAssign:ma,views:tl,webglBackend:Es,webglGlassLightAngle:Is,webglRenderDirty:Ws,webglRenderScrollShift:Ns,wins:Bt,withVideoPictures:Bs,writeRefFrameDataUrl:Vs}=l,Tt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,St=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,ot=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,hr=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,mt=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Ks=32,Ys=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,Qe=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,qt=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Ui=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,Hs=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,$s=typeof GPUMapMode<"u"?GPUMapMode.READ:1,er=1024,il=256,js=65536,Xs=8,Js=64,Qs=1024*1024,va=16384,Zs=256,_a=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,en=u=>{if(!ArrayBuffer.isView(u))return"";if(_a)return _a.call(u)||"";const y=Object.prototype.toString.call(u);return y.startsWith("[object ")?y.slice(8,-1):""},Ki=()=>me.env("INVAR_WEB_GPU_DRIVEN")!=="0";function Yi(u){u&&(u.instShadowValid=!1,u.instShadowN=-1,u.instShadowWin=null,u.instShadowF32Ref=null,u.instShadowF32Gen=-1)}function Hi(u){u&&(u.uboShadowValid=!1,u.uboShadowLen=0,u.uboShadowWin=null)}function $i(u){u&&(u.cullUboShadowValid=!1,u.cullUboShadowLen=0,u.cullUboShadowWin=null)}const tn=[0,1,2,3,4,7,9,10,11,16,17,18],rl=[0,1,2,3,4,11,16],ll=new Set(rl),rn=[0,1,2,4,11,16],xa=64,ln=new Set([5,6,13,20,21]),ji=u=>u===-1||ll.has(u),al=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),ga=8,sl=`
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
`,an=`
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

${sl}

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
`,sn=`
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
`,nn=`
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
`,on=`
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
`,cn=`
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
`,un=`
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
`,fn=`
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
`,pn=`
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

${sl}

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
    let layer = max(floor(in.v_c2.y / ${dt}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${dt}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${dt}.0;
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
`,dn=`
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
    let layer = max(floor(in.v_c2.y / ${dt}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${dt}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${dt}.0;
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
`,mn=`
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

${sl}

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
`,vn=`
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
  let layer = max(floor(in.v_c2.y / ${dt}.0), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${dt}.0);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${dt}.0;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function nl(u){if(!u)return;if(u.destroyed=!0,u.frameScopeTimers){for(const d of u.frameScopeTimers)clearTimeout(d),u.deviceFrameScopeTimers&&u.deviceFrameScopeTimers.delete(d);u.frameScopeTimers.clear(),u.deviceFrameScopeTimers=null}const y=d=>{if(d&&d.tex)try{d.tex.destroy()}catch{}};if(y(u.cv),y(u.cv2),u.lvSets){for(const d of u.lvSets.values()){if(d.lv)for(const N of d.lv)y(N);if(d.lvTmp)for(const N of d.lvTmp)y(N)}u.lvSets.clear()}else{if(u.lv)for(const d of u.lv)y(d);if(u.lvTmp)for(const d of u.lvTmp)y(d)}if(u.lv=null,u.lvTmp=null,u.lvW=0,u.lvH=0,u.lensLv){for(const d of u.lensLv)y(d);u.lensLv=null}if(u.blTex){for(const d of u.blTex)y(d);u.blTex=null}if(u.blPy){for(const d of u.blPy)y(d);u.blPy=null}if(u.blPyW=0,u.blPyH=0,u.blPyCache=null,u.glassSlots){for(const d of u.glassSlots)y(d),d.tex=null,d.view=null,d.under=null,d.underN=0,d.refs=null,d.valid=!1;u.glassSlots=null}if(u.adTex){for(const d of u.adTex)y(d);u.adTex=null}if(y(u.adPeakTex),u.adPeakTex=null,u.veilTex){for(const d of u.veilTex)y(d);u.veilTex=null}if(u.ctx&&typeof u.ctx.unconfigure=="function")try{u.ctx.unconfigure()}catch{}u.cv=null,u.cv2=null,u.cvOk=!1,u.swapOk=!1,u.solidBundle=null,u.ctx=null}function Si(u){if(u){if(u.prewarmTimer&&(clearTimeout(u.prewarmTimer),u.prewarmTimer=0),u.frameScopeTimers){for(const y of u.frameScopeTimers)clearTimeout(y);u.frameScopeTimers.clear()}if(u.fullCoreTimer&&(clearTimeout(u.fullCoreTimer),u.fullCoreTimer=0),u.fullCoreCancel){const y=u.fullCoreCancel;u.fullCoreCancel=null;try{y()}catch{}}if(u.pipelineJobs){for(const y of u.pipelineJobs.values())y.finished=!0,y.timer&&(clearTimeout(y.timer),y.timer=0);u.pipelineJobs.clear()}for(;u.pipelineQueue&&u.pipelineQueue.length>0;){const y=u.pipelineQueue.shift();y.finished=!0,y.timer&&(clearTimeout(y.timer),y.timer=0);try{y.resolve(null)}catch{}}if(u.pipelineWaiters){for(const y of[...u.pipelineWaiters])try{y(null)}catch{}u.pipelineWaiters.clear()}u.pipelinePromises&&u.pipelinePromises.clear(),u.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function _n(){const u=l.wgpuState;l.wgpuState=null,u?(u.lost=!0,Si(u)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),nl(l.wgpuWin),l.wgpuWin=null;for(let y=0;y<ta;y++){const d=Bt[y];d&&d.wgpuWin&&(nl(d.wgpuWin),d.wgpuWin=null)}for(const y of Ot.values())if(y&&y.wgpuTex){try{y.wgpuTex.destroy()}catch{}y.wgpuTex=null,y.wgpuView=null,y.wgpuView0=null}if(xr)for(const y of xr.values())y.wgpu=null;for(const y of Ts.values())if(y&&y.wgpuTex){try{y.wgpuTex.destroy()}catch{}y.wgpuTex=null,y.wgpuView=null,y.wgpuView0=null}for(const y of tl.values())y.wgpuTex&&hs(y);for(const y of qs.values())if(y&&y.wgpuTex){try{y.wgpuTex.destroy()}catch{}y.wgpuTex=null,y.wgpuView=null}if(u){u.lost=!0;try{u.atlasTex&&u.atlasTex.destroy()}catch{}try{u.standTex&&u.standTex.destroy()}catch{}try{u.instBuf&&u.instBuf.destroy()}catch{}u.instShadowU32=null,u.instShadowI32=null,u.instShadowF32=null,Yi(u);try{u.uboBuf&&u.uboBuf.destroy()}catch{}u.uboShadowU32=null,Hi(u);try{u.postUboBuf&&u.postUboBuf.destroy()}catch{}try{u.adUboBuf&&u.adUboBuf.destroy()}catch{}try{u.meshUboBuf&&u.meshUboBuf.destroy()}catch{}try{u.blitUboBuf&&u.blitUboBuf.destroy()}catch{}try{u.blurCsUboBuf&&u.blurCsUboBuf.destroy()}catch{}u.blurCsUboBuf=null;try{u.cullDummyIdxBuf&&u.cullDummyIdxBuf.destroy()}catch{}u.cullDummyIdxBuf=null;try{u.cullIdxBuf&&u.cullIdxBuf.destroy()}catch{}u.cullIdxBuf=null;try{u.wgCountsBuf&&u.wgCountsBuf.destroy()}catch{}u.wgCountsBuf=null;try{u.wgOffsetsBuf&&u.wgOffsetsBuf.destroy()}catch{}u.wgOffsetsBuf=null;try{u.indirectBuf&&u.indirectBuf.destroy()}catch{}u.indirectBuf=null;try{u.cullUboBuf&&u.cullUboBuf.destroy()}catch{}u.cullUboBuf=null,u.cullUboShadowU32=null,$i(u),u.cullBg=null;try{u.meshVbo&&u.meshVbo.destroy()}catch{}try{u.meshIbo&&u.meshIbo.destroy()}catch{}u.pendingMipmaps&&(u.pendingMipmaps.length=0),u.pendingMipTex&&u.pendingMipTex.clear(),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.clear(),u.device&&bs(u.device)}}function tr(u,y){if(!u||!y||y.length===0)return;let d=!1;for(let N=0;N<y.length;N++){const T=y[N];!T||!T.tex||(u.pendingMipTex&&u.pendingMipTex.delete(T.tex),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.delete(T.tex),(T.retries||0)>0&&(d=!0))}d&&!u.lost&&!l.stopped&&(wi(!0),me.requestFrame())}function Vt(u,y){if(!u||u.lost||!y||y.length===0)return;u.pendingMipmaps||(u.pendingMipmaps=[]);let d=!1;for(let N=y.length-1;N>=0;N--){const T=y[N];if(!T||!T.tex||T.mips<=1)continue;const B=(T.retries||0)+1;B<=3?(T.retries=B,u.pendingMipTex&&u.pendingMipTex.add(T.tex),u.pendingMipmaps.some(Ce=>Ce.tex===T.tex)||(u.pendingMipmaps.unshift(T),d=!0)):(u.pendingMipTex&&u.pendingMipTex.delete(T.tex),u.mipBaseOnlyTex&&u.mipBaseOnlyTex.add(T.tex),me.log("invar webgpu mipmap generation dropped after 3 retries"))}d&&yr(u)}function ir(u,y,d,N=null,T=null){if(!u||u.lost||!d||d.length===0)return!1;let B=!1;for(let Ce=0;Ce<d.length;Ce++){const ge=d[Ce];if(!ge||!ge.tex||ge.mips<=1)continue;let je=null;try{je=u.getMipPipeline?u.getMipPipeline(ge.format):null}catch(Ge){me.log("invar webgpu mipmap pipeline error: "+Ge),je=null}if(!je){N&&N.push(ge);continue}try{for(let Ge=1;Ge<ge.mips;Ge++){const Mt=ge.tex.createView({baseMipLevel:Ge-1,mipLevelCount:1}),Et=ge.tex.createView({baseMipLevel:Ge,mipLevelCount:1}),ti=u.device.createBindGroup({layout:u.mipBgl,entries:[{binding:0,resource:Mt},{binding:1,resource:u.linearClamp}]}),ii=y.beginRenderPass({colorAttachments:[{view:Et,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});ii.setPipeline(je),ii.setBindGroup(0,ti),ii.draw(3,1,0,0),ii.end()}B=!0,T&&T.push(ge)}catch(Ge){me.log("invar webgpu mipmap encode error: "+Ge),N&&N.push(ge)}}return B}function yr(u){if(!u||u.lost||u.mipmapFlushScheduled||!u.pendingMipmaps||u.pendingMipmaps.length===0)return;u.mipmapFlushScheduled=!0;const y=u.gen;queueMicrotask(()=>{if(u.mipmapFlushScheduled=!1,u.lost||u.gen!==y||l.deviceGen!==y){u.pendingMipmaps&&(u.pendingMipmaps.length=0),u.pendingMipTex&&u.pendingMipTex.clear();return}if(!u.pendingMipmaps||u.pendingMipmaps.length===0)return;const d=u.pendingMipmaps.splice(0),N=[],T=[];try{const B=u.device.createCommandEncoder();ir(u,B,d,N,T)&&(u.queue.submit([B.finish()]),tr(u,T)),N.length>0&&Vt(u,N)}catch(B){me.log("invar webgpu mipmap flush error: "+B),Vt(u,d)}})}function rr(u,y,d,N,T="rgba8unorm"){const B=l.wgpuState;if(!(!B||B.lost||!u||N<=1)){B.pendingMipmaps||(B.pendingMipmaps=[]),B.pendingMipTex&&B.pendingMipTex.add(u),B.mipBaseOnlyTex&&B.mipBaseOnlyTex.delete(u);for(let Ce=0;Ce<B.pendingMipmaps.length;Ce++)if(B.pendingMipmaps[Ce].tex===u){B.pendingMipmaps[Ce].mips=N,B.pendingMipmaps[Ce].format=T,B.pendingMipmaps[Ce].retries=0,yr(B);return}B.pendingMipmaps.push({tex:u,mips:N,format:T,retries:0}),yr(B)}}function xn(u,y,d){const N=l.wgpuState;if(!N||N.lost||!(u>0&&y>0))return null;const T=Jr(u,y);try{const B=N.device.createTexture({size:[u,y,1],mipLevelCount:T,format:"rgba8unorm",usage:ot|St|mt});return N.queue.writeTexture({texture:B,mipLevel:0},d,{bytesPerRow:u*4,rowsPerImage:y},[u,y,1]),T>1&&rr(B,u,y,T),wi(!0),{tex:B,view:B.createView(),w:u,h:y,mips:T}}catch{return null}}function gn(u){const y=l.wgpuState;if(!y||y.lost||!u)return null;const d=u.width|0,N=u.height|0;if(!(d>0&&N>0))return null;const T=Jr(d,N);try{const B=y.device.createTexture({size:[d,N,1],mipLevelCount:T,format:"rgba8unorm",usage:ot|St|mt});return y.queue.copyExternalImageToTexture({source:u},{texture:B,premultipliedAlpha:!0},[d,N]),T>1&&rr(B,d,N,T),wi(!0),{tex:B,view:B.createView(),w:d,h:N,mips:T}}catch{return null}}function bn(u,y=null){const d=l.wgpuState;if(!d||d.lost||!u)return!1;const N=y||u.shown;if(!N)return!1;const T=(N.videoWidth||N.displayWidth||N.codedWidth||N.width||0)|0,B=(N.videoHeight||N.displayHeight||N.codedHeight||N.height||0)|0;if(T>0&&B>0){if(y&&Math.max(T,B)>d.device.limits.maxTextureDimension2D)return!1;if(!u.wgpuTex||u.wgpuW!==T||u.wgpuH!==B){if(u.wgpuTex)try{u.wgpuTex.destroy()}catch{}u.wgpuTex=d.device.createTexture({size:[T,B,1],format:"rgba8unorm",usage:ot|St|mt}),u.wgpuView=u.wgpuTex.createView(),u.wgpuW=T,u.wgpuH=B}try{return d.queue.copyExternalImageToTexture({source:N},{texture:u.wgpuTex,premultipliedAlpha:!0},[T,B]),y||wi(!0),!0}catch(Ce){if(y)throw Ce;return!1}}}function hn(u,y,d){const N=l.wgpuState;if(!N||N.lost||!N.atlasTex||!d)return!1;const T=Math.floor(y/dt),B=d.width|0,Ce=d.height|0;if(T<0||T>=l.atlasPagesN||!(B>0&&Ce>0))return!1;const ge=d.data,je=new Uint8Array(B*Ce*4);for(let Ge=0;Ge<je.length;Ge+=4){const Mt=ge[Ge+3];Mt===255?(je[Ge]=ge[Ge],je[Ge+1]=ge[Ge+1],je[Ge+2]=ge[Ge+2],je[Ge+3]=255):Mt>0&&(je[Ge]=(ge[Ge]*Mt+127)/255|0,je[Ge+1]=(ge[Ge+1]*Mt+127)/255|0,je[Ge+2]=(ge[Ge+2]*Mt+127)/255|0,je[Ge+3]=Mt)}try{return N.queue.writeTexture({texture:N.atlasTex,origin:[u,y-T*dt,T]},je,{bytesPerRow:B*4,rowsPerImage:Ce},[B,Ce,1]),!0}catch{return!1}}function yn(u,y,d,N,T){const B=l.wgpuState;if(!B||B.lost||!B.atlasTex)return!1;const Ce=Math.floor(y/dt);try{return B.queue.writeTexture({texture:B.atlasTex,origin:[u,y-Ce*dt,Ce]},T,{bytesPerRow:d*4,rowsPerImage:N},[d,N,1]),!0}catch{return!1}}function wn(u){const y=l.wgpuState;if(!y||y.lost)return!1;const d=Math.min(u,l.atlasPagesN);try{const N=y.device.createTexture({size:[dt,dt,Math.max(1,u)],format:"rgba8unorm",usage:ot|St|Tt});if(y.atlasTex&&d>0){const T=y.device.createCommandEncoder();for(let B=0;B<d;B++)T.copyTextureToTexture({texture:y.atlasTex,origin:[0,0,B]},{texture:N,origin:[0,0,B]},[dt,dt,1]);y.queue.submit([T.finish()])}if(y.atlasTex)try{y.atlasTex.destroy()}catch{}return y.atlasTex=N,y.atlasView=N.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,u)}),y.frameBg=null,!0}catch{return!1}}function Sn(u){const y=u&32768?-1:1,d=u>>10&31,N=u&1023;return d===0?y*Math.pow(2,-14)*(N/1024):d===31?N?NaN:y*(1/0):y*Math.pow(2,d-15)*(1+N/1024)}async function ol(u,y,d,N,T,B=null,Ce=null){const ge=l.wgpuState;if(!ge||ge.lost||!u||!(y>0&&d>0))return null;const je=l.deviceGen,Mt=y*(T?8:4),Et=y*4,ti=Math.ceil(Mt/256)*256,ii=ti*d,ri=ge.device.createBuffer({size:ii,usage:Ys|Qe});let ui=null;try{const lr=ge.device.createCommandEncoder();let wr=u;if(B&&Ce&&ge.blitIntoView&&(ui=ge.device.createTexture({size:[y,d,1],format:Ce,usage:mt|Tt}),ge.blitIntoView(lr,B,ui.createView(),Ce,y,d,0,0),wr=ui),lr.copyTextureToBuffer({texture:wr},{buffer:ri,bytesPerRow:ti,rowsPerImage:d},[y,d,1]),ge.queue.submit([lr.finish()]),await ri.mapAsync($s),l.deviceGen!==je||!l.wgpuState||l.wgpuState.lost){try{ri.unmap()}catch{}return null}const Sr=ri.getMappedRange(),fi=new Uint8Array(Et*d);if(T){const pi=new Uint16Array(Sr),ki=ti>>1;for(let At=0;At<d;At++){const de=At*ki,bt=At*Et;for(let ct=0;ct<Et;ct++){const Ci=Sn(pi[de+ct]);fi[bt+ct]=Ci>0?Ci>=1?255:Math.round(Ci*255):0}}}else{const pi=new Uint8Array(Sr);for(let ki=0;ki<d;ki++){const At=ki*ti,de=ki*Et;if(N)for(let bt=0;bt<Et;bt+=4)fi[de+bt]=pi[At+bt+2],fi[de+bt+1]=pi[At+bt+1],fi[de+bt+2]=pi[At+bt],fi[de+bt+3]=pi[At+bt+3];else fi.set(pi.subarray(At,At+Et),de)}}return ri.unmap(),{w:y,h:d,px:fi}}catch{return null}finally{try{ui&&ui.destroy()}catch{}try{ri.destroy()}catch{}}}function kn(u){const{adapter:y,device:d,coreMod:N,surfFmt:T}=u,B=N;let Ce=null,ge="idle",je=null,Ge=null,Mt=null,Et=null,ti=null,ii=null,ri=null,ui=null;const lr=()=>(ui||(ui=d.createShaderModule({label:"invar-blit",code:un})),ui),wr=()=>(Ge||(Ge=d.createShaderModule({label:"invar-mip",code:cn})),Ge),Sr=()=>(Mt||(Mt=d.createShaderModule({label:"invar-post",code:an})),Mt),fi=()=>(Et||(Et=d.createShaderModule({label:"invar-ad",code:nn})),Et),pi=()=>(ti||(ti=d.createShaderModule({label:"invar-mesh",code:on})),ti),ki=()=>(ii||(ii=d.createShaderModule({label:"invar-rect",code:mn})),ii),At=()=>(ri||(ri=d.createShaderModule({label:"invar-glyph",code:vn})),ri),de=d.queue,bt=d.limits||{},ct=Math.max(256,bt.minUniformBufferOffsetAlignment||256),Ci=Math.ceil(624/ct)*ct,ba=Ci/4,cl=Math.ceil(176/ct)*ct,ha=cl/4,ul=Math.ceil(80/ct)*ct,ya=ul/4,fl=Math.ceil(96/ct)*ct,wa=fl/4,pl=Math.ceil(16/ct)*ct,Sa=pl/4,ka=Math.ceil(80/ct)*ct,Mn=ka/4,Ca=Math.ceil(64/ct)*ct,zn=Ca/4,dl=Math.min(bt.maxStorageBufferBindingSize||128*1024*1024,bt.maxBufferSize||256*1024*1024),li=d.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),ml=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),kr=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Cr=d.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),vl=d.createPipelineLayout({bindGroupLayouts:[ml,kr,Cr]}),_l=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),La=d.createPipelineLayout({bindGroupLayouts:[_l]}),xl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),Pa=d.createPipelineLayout({bindGroupLayouts:[xl]}),gl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),Ta=d.createPipelineLayout({bindGroupLayouts:[gl]}),Ma=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Rn=d.createPipelineLayout({bindGroupLayouts:[Ma]}),bl=new Map,hl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),za=d.createPipelineLayout({bindGroupLayouts:[hl]}),yl=new Map,wl=d.createTexture({size:[1,1,1],format:"rgba8unorm",usage:ot|St});de.writeTexture({texture:wl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const ar=wl.createView(),Un=d.createBindGroup({layout:kr,entries:[{binding:0,resource:ar},{binding:1,resource:li}]}),Dn=d.createBindGroup({layout:Cr,entries:[{binding:0,resource:ar},{binding:1,resource:ar},{binding:2,resource:ar},{binding:3,resource:li}]}),Ra=d.createTexture({size:[dt,dt,Math.max(1,l.atlasPagesN)],format:"rgba8unorm",usage:ot|St|Tt}),qn=Ra.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,l.atlasPagesN)});let Lr=4096*q*4;Lr>dl&&(Lr=Math.floor(dl/(q*4))*(q*4));let An=d.createBuffer({size:Math.max(q*4*16,Lr),usage:Ui|Qe});const Fn=d.createBuffer({size:16,usage:Ui|Qe}),Ua=bt.maxBufferSize||256*1024*1024;let Sl=Math.min(512,Math.max(16,Math.floor(Ua/Ci))),Gn=d.createBuffer({size:Sl*Ci,usage:qt|Qe}),Da=new Float32Array(Sl*ba),On=new Int32Array(Da.buffer),kl=256,En=d.createBuffer({size:kl*cl,usage:qt|Qe}),In=new Float32Array(kl*ha),Cl=128,Wn=d.createBuffer({size:Cl*ul,usage:qt|Qe}),Nn=new Float32Array(Cl*ya),Ll=128,Bn=d.createBuffer({size:Ll*fl,usage:qt|Qe}),Vn=new Float32Array(Ll*wa),Pl=64,Kn=d.createBuffer({size:Pl*pl,usage:qt|Qe}),Yn=new Int32Array(Pl*Sa);const qa=new WeakMap,t={adapter:y,device:d,queue:de,surfFmt:T,coreMod:N,linearClamp:li,bglFrame:ml,bglImg:kr,bglOpt:Cr,pipelineLayout:vl,bglPost:_l,postLayout:La,bglAd:xl,adLayout:Pa,bglMesh:gl,meshLayout:Ta,mipBgl:Ma,mipPipelines:bl,getMipPipeline:null,bglBlit:hl,blitLayout:za,blitPipelines:yl,blitIntoView:null,standTex:wl,standView:ar,standImgBg:Un,standOptBg:Dn,atlasTex:Ra,atlasView:qn,instBuf:An,instBufBytes:Lr,maxStorageBytes:dl,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:ct,uboStride:Ci,uboFloats:ba,uboCapSlots:Sl,maxUboBufBytes:Ua,uboBuf:Gn,uboCpu:Da,uboI32:On,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:cl,postUboFloats:ha,postUboCap:kl,postUboBuf:En,postUboCpu:In,adUboStride:ul,adUboFloats:ya,adUboCap:Cl,adUboBuf:Wn,adUboCpu:Nn,meshUboStride:fl,meshUboFloats:wa,meshUboCap:Ll,meshUboBuf:Bn,meshUboCpu:Vn,blitUboStride:pl,blitUboFloats:Sa,blitUboCap:Pl,blitUboBuf:Kn,blitUboI32:Yn,blurCsUboStride:ka,blurCsUboFloats:Mn,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:Fn,cullUboStride:Ca,cullUboFloats:zn,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,glassAwaited:bo,glassFailed:new Set,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let i=t.pendingMipmaps.length-1;i>=0;i--)t.pendingMipmaps[i].tex===e&&t.pendingMipmaps.splice(i,1)},lost:!1,gen:l.deviceGen};function Tl(e){if(!e)return t.standImgBg;let i=qa.get(e);return i||(i=d.createBindGroup({layout:kr,entries:[{binding:0,resource:e},{binding:1,resource:li}]}),qa.set(e,i)),i}const Hn=new WeakMap,$n=new WeakMap,jn=new WeakMap,Xn=new WeakMap,Jn=new WeakMap;function sr(e,i,r){let a=e;for(let m=0;m<i.length-1;m++){let s=a.get(i[m]);s||(s=new WeakMap,a.set(i[m],s)),a=s}const n=i[i.length-1];let o=a.get(n);return o||(o=r(),a.set(n,o)),o}function Qn(e,i,r){const a=e||t.standView,n=i||t.standView,o=r||t.standView;return a===t.standView&&n===t.standView&&o===t.standView?t.standOptBg:sr(Hn,[a,n,o],()=>d.createBindGroup({layout:Cr,entries:[{binding:0,resource:a},{binding:1,resource:n},{binding:2,resource:o},{binding:3,resource:li}]}))}function Pr(){return t.frameBg||(t.frameBg=d.createBindGroup({layout:ml,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function Aa(e){const i=e*q*4;if(i>t.maxStorageBytes)return!1;if(i<=t.instBufBytes)return!0;let r=t.instBufBytes;for(;r<i;)r=Math.min(t.maxStorageBytes,r*2);if(r<i)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=r,t.instBuf=d.createBuffer({size:r,usage:Ui|Qe}),t.frameBg=null,t.cullBg=null,Yi(t),!0}function Ml(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let r=t.uboCapSlots;for(;r<e;)r*=2;if(r*t.uboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.uboStride)),r<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=r,t.uboBuf=d.createBuffer({size:r*t.uboStride,usage:qt|Qe});const a=new Float32Array(r*t.uboFloats);return a.set(t.uboCpu),t.uboCpu=a,t.uboI32=new Int32Array(a.buffer),t.frameBg=null,Hi(t),!0}const Tr=76007|1<<20|1<<21;function Zn(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]===0&&e[i+25]===0&&e[i+26]===0&&e[i+27]===0)return!0;const a=e[i+5],n=a===0||a===16;if(!n&&a!==1&&a!==11||e[i+20]!==0||e[i+23]!==0||a===0&&e[i+22]!==0||e[i+32]!==0||e[i+35]!==0||!(r>=.25&&r<=16))return!1;const o=e[i],m=e[i+1],s=e[i+2],c=e[i+3],f=e[i+60],v=e[i+61],p=e[i+62],w=e[i+63];if(!(s>0&&c>0&&f<p&&v<w&&o>=-32768&&m>=-32768&&o+s<=32768&&m+c<=32768&&f>=-32768&&v>=-32768&&p<=32768&&w<=32768))return!1;const b=(n?1:0)+.5/r+.125,g=o-f-b,E=m-v-b,P=p-(o+s)-b,Y=w-(m+c)-b,F=1+2/r;for(let z=0;z<4;z++){const k=e[i+24+z];if(k===0)continue;const h=1.25*k;if(!(h>0&&h<=32768&&e[i+28+z]===1))return!1;const x=z===0||z===3?g:P,I=z<2?E:Y;if(x>h||I>h)continue;const C=Math.max(h-x,0),R=Math.max(h-I,0);if(!(h>F&&C*C+R*R<(h-F)*(h-F)))return!1}return!0}function eo(e,i){if(!l.fastRectOn)return!1;const r=i*q;return Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0&&e[r+32]===0&&e[r+4]>=0&&e[r+36]===0&&e[r+37]===0&&e[r+38]===0&&e[r+39]===0&&e[r+44]===0&&e[r+45]===0&&e[r+46]===0&&e[r+47]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0}function Fa(e,i,r,a,n,o,m){if(!(r>0&&a>0))return!1;const s=i*q;return Math.round(e[s+5])===0&&e[s+2]>0&&e[s+3]>0&&e[s+4]===0&&e[s+6]<=0&&e[s+20]===0&&e[s+21]===0&&e[s+22]===0&&e[s+23]===0&&e[s+24]<=0&&e[s+25]<=0&&e[s+26]<=0&&e[s+27]<=0&&e[s+32]===0&&e[s+36]===0&&e[s+37]===0&&e[s+38]===0&&e[s+39]===0&&e[s+44]===0&&e[s+45]===0&&e[s+46]===0&&e[s+47]===0&&e[s+53]===0&&e[s+55]===0&&e[s+57]===0&&e[s+59]===0&&e[s]<=0&&e[s+1]<=0&&e[s]+e[s+2]>=r&&e[s+1]+e[s+3]>=a&&e[s+16]<=0&&e[s+17]<=0&&e[s+18]>=r&&e[s+19]>=a&&Math.abs(e[s+11]-1)<=1e-6&&Math.abs(e[s+8]-n)<=1e-6&&Math.abs(e[s+9]-o)<=1e-6&&Math.abs(e[s+10]-m)<=1e-6}function zl(e,i,r,a,n,o,m,s,c){let f=o,v=m,p=s,w=0,b=!1;if(i>0&&c===1&&l.fastRectOn&&r<=4096&&a<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===r&&e[3]*n===a&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&Fa(e,0,r/n,a/n,e[8],e[9],e[10]))for(f=e[8],v=e[9],p=e[10],b=!0,w=1;w<i&&eo(e,w);){const g=w*q;if(e[g+8]!==f||e[g+9]!==v||e[g+10]!==p||e[g+11]!==1)break;w++}else if(c>=1&&n>0){const g=r/n,E=a/n;for(;w<i&&Fa(e,w,g,E,o,m,s);)w++}return{clearR:f,clearG:v,clearB:p,start:w,usedOpaqueFillClear:b}}function Ga(e,i,r,a=!1){const n=Math.min(r-1,i+(a?Js:Xs)+1);for(let o=i+1;o<=n;o++){const m=o*q,s=Math.round(e[m+5]);if(s===15){if(a){for(let f=40;f<60;f++)if(e[m+f]!==0)return-1}return o}if(!(s===0||s===2||a&&(s===1||s===3||s===11||s===16))||e[m+20]!==0)return-1}return-1}function to(e,i,r,a,n){const o=e.blPyCache;if(!o||o.tw!==r||o.th!==a||o.sc!==n||o.sigma!==i.sigma||o.w!==i.w||o.h!==i.h||o.blPyW!==e.blPyW||o.blPyH!==e.blPyH||!e.blPy?.[o.k]?.view||o.k!==Hr(i.sigma*n,3,!1).k||o.bits.length!==i.bits.length)return!1;if(o.px0===i.px0&&o.py0===i.py0&&o.pb0===i.pb0){for(let f=0;f<o.bits.length;f++)if(o.bits[f]!==i.bits[f])return!1;return!t.lost}if(me.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const m=i.px0-o.px0,s=i.py0-o.py0;return i.pb0-o.pb0!==-s?!1:Ls(o.bits,i.bits,m,s,n)&&!t.lost}function Rl(){l.stripsOn=me.env("INVAR_STRIPS")!=="0",l.fastRectOn=me.env("INVAR_FAST_RECT")!=="0"}function Mr(){return me.env("INVAR_STRIPS")==="pieces"?0:Qs}function Li(e,i,r,a){return e[i+11]===0&&e[i+6]>0?!0:e[i+11]>0&&e[i+6]<=0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&(e[i+36]!==0||e[i+37]!==0||e[i+38]!==0||e[i+39]!==0)&&e[i+2]>0&&e[i+3]>0?e[i+2]*e[i+3]*r*r>=(a>va?a:va):!1}function zr(e,i,r,a,n,o,m,s){if(!l.stripsOn)return!1;const c=i*q;if((e[c+20]|0)!==0)return!1;const f=Math.round(e[c+5]);if(f!==2&&!(f===0&&Li(e,c,a,m))||f===0&&e[c+11]>0&&e[c+6]<=0&&!s)return!1;if(l.f32===e)return Zi(i,r,a,0,0,n,o,Qt,m)>=0;const p=l.f32;try{return l.f32=e,Zi(i,r,a,0,0,n,o,Qt,m)>=0}finally{l.f32=p}}function Ul(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0)return!0;if(!(r>0&&Zn(e,i,r)))return!1;const a=Math.round(e[i+5]),n=(a===0||a===16?1:0)+1/r+.25,o=e[i],m=e[i+1],s=e[i+2],c=e[i+3];return o-n>=e[i+60]&&m-n>=e[i+61]&&o+s+n<=e[i+62]&&m+c+n<=e[i+63]}function nr(e,i,r){return l.fastRectOn?Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&Ul(e,i,r):!1}function or(e,i,r){return Math.round(e[i+5])===1&&(e[i+20]|0)===0&&e[i+4]<=.5&&e[i+6]===0&&e[i+23]>=0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&Ul(e,i,r)}function Pi(e,i,r){return!ll.has(r)||e[i+23]<0||r===11&&e[i+23]!==0}function di(e,i,r){return!(r!==0&&r!==1&&r!==3&&r!==11&&r!==16||e[i+23]<0||Pi(e,i,r))}function io(e,i,r,a,n,o,m,s,c,f){const v=r*q;if(e[v+5]!==i[v+5])return!1;const p=Math.round(e[v+5]);if(e[v+20]!==i[v+20])return!1;const w=e[v+20]|0,b=e[v+23]<0,g=i[v+23]<0;return!(b!==g||g&&(p===7||p===2)&&e[v+6]!==0!=(i[v+6]!==0)||Pi(e,v,p)!==Pi(i,v,p)||di(e,v,p)!==di(i,v,p)||zt(e,v,p,n)!==zt(i,v,p,n)||p===0&&(s.fastRectReady&&nr(e,v,n)!==nr(i,v,n)||s.fastRectReady&&e[v+11]===0!=(i[v+11]===0))||w===0&&l.stripsOn&&(p===0||p===2)&&zr(e,r,a,n,o,m,c,s.flatReady)!==zr(i,r,a,n,o,m,c,f)||p===1&&s.fastGlyphReady&&or(e,v,n)!==or(i,v,n))}function Dl(e,i,r){let a=0;const n=r-3;for(;a<n&&e[a]===i[a]&&e[a+1]===i[a+1]&&e[a+2]===i[a+2]&&e[a+3]===i[a+3];)a+=4;for(;a<r&&e[a]===i[a];)a++;if(a>=r)return{first:r,last:-1};let o=r-1;for(;o>a+3&&e[o]===i[o]&&e[o-1]===i[o-1]&&e[o-2]===i[o-2]&&e[o-3]===i[o-3];)o-=4;for(;o>a&&e[o]===i[o];)o--;return{first:a,last:o}}function cr(e,i,r=null){if(!e||!e.wgpuView)return null;const a=e.wgpuTex;return a&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(a)&&!(r&&r.has(a))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(a))?(e.wgpuView0||(e.wgpuView0=a.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:i}}function Oa(e,i=null){const r=e&&e.adTex?e.adTex[e.adCur].view:t.standView,a=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=i||t.standView;return Qn(n,r,a)}function ql(e,i,r,a,n,o,m,s,c){c===void 0&&(c=Mr());const f=i*q,v=e[f+20]|0,p=Math.round(e[f+5]),w=n?n[i]:0;if(v===0&&di(e,f,p)){const Y=!!(o&&p===0&&nr(e,f,a)),F=!!(m&&p===1&&or(e,f,a));let z=!Y&&!F&&zt(e,f,p,a),k=p===0&&Li(e,f,a,c)?1:0,h=i+1;for(;h<r&&(e[h*q+20]|0)===0;){const U=h*q,re=Math.round(e[U+5]);if(re!==p||n&&n[h]!==w||p===0&&o&&nr(e,U,a)!==Y||p===1&&m&&or(e,U,a)!==F||!di(e,U,re))break;z&&!zt(e,U,re,a)&&(z=!1),re===0&&Li(e,U,a,c)&&k++,h++}const I=h<r&&(e[h*q+20]|0)===0&&(!n||n[h]===w)&&di(e,h*q,Math.round(e[h*q+5]))&&!((Y||F)&&h-i>=xa);if(!I||!s)return{start:i,end:h,pipeKind:p,fastTag:Y?"rect":F?"glyph":"",runCore:!1,multi:!1,wantMulti:I,allShort:z,bandableCount:k};(Y||F)&&(z=!0);let C=h,R=-1,L=-1;for(;C<r&&(e[C*q+20]|0)===0;){const U=C*q,re=Math.round(e[U+5]);if(n&&n[C]!==w||!di(e,U,re))break;const W=re===0&&o&&nr(e,U,a)?0:re===1&&m&&or(e,U,a)?1:-1;if(W>=0){if(W!==R&&(R=W,L=C),C-L+1>=xa){C=L;break}}else R=-1,L=-1;z&&!zt(e,U,re,a)&&(z=!1),re===0&&Li(e,U,a,c)&&k++,C++}return C===h?{start:i,end:h,pipeKind:p,fastTag:Y?"rect":F?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:z,bandableCount:k}:{start:i,end:C,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:z,bandableCount:k}}const b=Pi(e,f,p);let g=p!==9&&zt(e,f,p,a),E=v===0&&(p===2||p===0&&Li(e,f,a,c))?1:0,P=i+1;for(;P<r&&(e[P*q+20]|0)===v;){const Y=P*q,F=Math.round(e[Y+5]);if(F===8||F===14||F===15||F!==p||Pi(e,Y,F)!==b||n&&n[P]!==w)break;g&&!zt(e,Y,F,a)&&(g=!1),v===0&&(F===2||F===0&&Li(e,Y,a,c))&&E++,P++}return{start:i,end:P,pipeKind:p,fastTag:"",runCore:b,multi:!1,wantMulti:!1,allShort:g,bandableCount:E}}function Al(e,i){ge="failed",i&&me.log(i),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(Si(t),ei(0,()=>Nt("wgpu-shader-compile-error",!0)))})}function Ea(){if(ge==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!Ce)try{Ce=d.createShaderModule({label:"invar-core-full",code:dn})}catch(i){return Al(e,"invar webgpu invar-core-full compile error: "+i),{mod:null,validPromise:Promise.resolve(null)}}if(!je){const i=Ce;ge="validating",je=(async()=>{try{if(i&&typeof i.getCompilationInfo=="function"){const r=await Promise.race([i.getCompilationInfo(),new Promise((a,n)=>{t.fullCoreCancel=()=>a({__cancelled:!0});const o=()=>{if(lo()){t.fullCoreTimer=setTimeout(o,Dr());return}t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))};t.fullCoreTimer=setTimeout(o,Dr())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(r&&r.__cancelled)return ge="failed",null;if(r&&Array.isArray(r.messages)&&r.messages.some(a=>a&&a.type==="error")){const a=r.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return Al(e,"invar webgpu invar-core-full compile error: "+a),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(ge="failed",null):(ge="validated",i)}catch(r){return Al(e,"invar webgpu invar-core-full compile error: "+r),null}})()}return{mod:Ce,validPromise:je}}function ro(){return ge==="validated"&&Ce?Promise.resolve(Ce):Ea().validPromise}function lo(){if(t.fullCoreSync)return!1;let e=!1;for(const i of t.pipelineJobs.values())if(i.useCore){if(!i.late)return!1;e=!0}return e}function ao(){return t.fullCoreSync=!0,Ea().mod}function Fl(e,i){const r=e==="glyph"?At():ki();return{layout:vl,vertex:{module:r,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:r,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:i,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Rr(e,i,r,a,n=!1){const o=e===-1?31:e;if(o<0||o>31)return-1;const m=i===T?0:i==="rgba8unorm"?4:-1;return m<0?-1:(n?256:0)|o<<3|m|(r==="destout"?2:0)|(a?1:0)}function zt(e,i,r,a=0){return!((Tr&1<<r)===0||e[i+32]!==0||!Ul(e,i,a)||e[i+53]!==0||e[i+55]!==0||e[i+57]!==0||e[i+59]!==0||(r===0||r===5)&&(e[i+21]!==0||e[i+22]!==0||e[i+23]!==0))}function Ur(e,i,r,a=!1,n=null){const o=n||B;return{layout:vl,vertex:{module:o,entryPoint:"vs_main"},fragment:{module:o,entryPoint:"fs_main",constants:a?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:i,blend:r==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function Dr(){const e=Number(me.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function qr(e){if(e.timer||e.finished||t.lost||l.stopped)return;const i=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)){if(e.late){e.overdue=!0,e.inFlight&&(e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),me.log("invar webgpu glass pipeline overdue ("+e.key+"): drawn without it"),Di();return}if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const r=t.pipelineQueue.indexOf(e);r>=0&&t.pipelineQueue.splice(r,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(Si(t),!t.lost&&!l.stopped&&t.gen===i&&l.deviceGen===i&&l.activeBackendKind==="webgpu"&&ei(0,()=>Nt("wgpu-pipeline-timeout:"+e.key,!0))):Di()}},Dr())}function Di(){if(t.lost||l.stopped||t.gen!==l.deviceGen){Si(t);return}for(;t.pipelineInFlight<ga&&t.pipelineQueue.length>0;){const e=l.wgpuFramePipelinesPending>0?t.pipelineQueue.findIndex(n=>!n.late):0;if(e<0)break;const i=t.pipelineQueue.splice(e,1)[0];if(i.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){i.timer&&(clearTimeout(i.timer),i.timer=0),i.finished=!0,i.settle(null),Si(t);return}i.inFlight=!0,t.pipelineInFlight++,i.late&&qr(i);const r=t.gen;let a;try{if(i.fastTag){const n=Fl(i.fastTag,i.format);a=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(n):Promise.resolve(d.createRenderPipeline(n))}else if(i.useCore&&ge!=="validated")a=ro().then(n=>{if(!n||i.finished||i.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const o=Ur(i.kind,i.format,i.blendMode,i.shortClip,n);return typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(o):d.createRenderPipeline(o)});else{const n=i.useCore?Ce:B,o=Ur(i.kind,i.format,i.blendMode,i.shortClip,n);a=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(o):Promise.resolve(d.createRenderPipeline(o))}}catch(n){a=Promise.reject(n)}a.then(n=>{if(i.finished||i.timedOut)return;i.finished=!0;const o=i.inFlight;if(i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),o&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){i.settle(null),Si(t);return}if(!n){t.pipelinePromises.delete(i.key),i.settle(null),i.urgent?(Si(t),ei(0,()=>Nt("wgpu-pipeline-null:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Di());return}i.fastTag?t.fastPipes.set(i.fastTag+":"+i.format,n):(t.pipelines.set(i.key,n),i.idx>=0&&(t.pipeArr[i.idx]=n)),t.pipelinePromises.delete(i.key),i.settle(n),Di(),l.wgpuFramePipelinesPending===0&&me.requestFrame()},n=>{if(i.finished||i.timedOut)return;i.finished=!0;const o=i.inFlight;i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),o&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.pipelinePromises.delete(i.key),me.log("invar webgpu pipeline error ("+i.key+"): "+n),i.settle(null),i.urgent?(Si(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&ei(0,()=>Nt("wgpu-pipeline-error:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Di())})}}function He(e,i,r,a=!1,n=!1,o=!1,m=!1){ji(e)||(o=!0);const s=Rr(e,i,r,n,o);if(s>=0){const w=t.pipeArr[s];if(w)return Promise.resolve(w)}const c=`${e}:${i}:${r}:${n?1:0}:${o?1:0}`,f=t.pipelines.get(c);if(f)return s>=0&&(t.pipeArr[s]=f),Promise.resolve(f);if(t.lost||l.stopped)return Promise.resolve(null);const v=t.pipelinePromises.get(c);if(v){if(a){const w=t.pipelineJobs.get(c);w&&!w.finished&&(w.urgent||(w.late=w.overdue=!1,w.urgent=!0,l.wgpuFramePipelinesPending++),qr(w));const b=t.pipelineQueue.findIndex(g=>g.key===c);if(b>0){const[g]=t.pipelineQueue.splice(b,1);t.pipelineQueue.unshift(g)}}return v}l.wgpuPipelinesPending++,a&&l.wgpuFramePipelinesPending++;const p=new Promise(w=>{let b=!1;const g=P=>{b||(b=!0,t.pipelineWaiters.delete(g),w(P))};t.pipelineWaiters.add(g);const E={key:c,idx:s,kind:e,format:i,blendMode:r,shortClip:n,useCore:o,urgent:a,late:m,resolve:g,settle:g,timer:0,inFlight:!1,finished:!1,timedOut:!1,overdue:!1};t.pipelineJobs.set(c,E),m||qr(E),a||m?t.pipelineQueue.unshift(E):t.pipelineQueue.push(E),Di()});return t.pipelinePromises.set(c,p),p}function Qo(e,i,r,a=!1,n=!1){ji(e)||(n=!0);const o=Rr(e,i,r,a,n);if(o>=0){const c=t.pipeArr[o];if(c)return c}const m=`${e}:${i}:${r}:${a?1:0}:${n?1:0}`,s=t.pipelines.get(m);return s?(o>=0&&(t.pipeArr[o]=s),s):(He(e,i,r,!0,a,n),null)}function mi(e,i){const r=e+":"+i,a=t.fastPipes.get(r);if(a)return Promise.resolve(a);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+r,o=t.pipelinePromises.get(n);if(o)return o;l.wgpuPipelinesPending++;const m=new Promise(s=>{let c=!1;const f=p=>{c||(c=!0,t.pipelineWaiters.delete(f),s(p))};t.pipelineWaiters.add(f);const v={key:n,idx:-1,kind:-1,fastTag:e,format:i,blendMode:"premul",shortClip:!1,urgent:!1,resolve:f,settle:f,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),qr(v),t.pipelineQueue.push(v),Di()});return t.pipelinePromises.set(n,m),m}function vi(e,i,r=!1){const a=e+":"+i,n=t.fastPipes.get(a);if(n)return n;if(r)try{const o=d.createRenderPipeline(Fl(e,i));return t.fastPipes.set(a,o),o}catch{return null}return l.firstFrameSubmitted&&mi(e,i),null}function kt(e,i,r,a=!1,n=!1){ji(e)||(n=!0);const o=Rr(e,i,r,a,n);if(o>=0&&t.pipeArr[o])return!0;const m=`${e}:${i}:${r}:${a?1:0}:${n?1:0}`,s=t.pipelines.get(m);return s?(o>=0&&(t.pipeArr[o]=s),!0):!1}function Gl(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,i=[()=>mi("rect",T),()=>mi("flat",T),()=>mi("glyph",T),()=>He(-1,T,"premul",!1,!1,!1),()=>He(-1,T,"premul",!1,!0,!1)];for(const n of rl)i.push(()=>He(n,T,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])i.push(()=>He(n,T,"premul",!1,!0,!1));if(T!=="rgba8unorm"){i.push(()=>He(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of rl)i.push(()=>He(n,"rgba8unorm","premul",!1,!1,!1))}let r=0;const a=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;r<i.length&&n<2&&t.pipelineQueue.length<ga;)i[r++](),n++;r<i.length&&(t.prewarmTimer=setTimeout(a,32))};t.prewarmTimer=setTimeout(a,120)}async function so({requireKind0:e=!1,minimal:i=!1}={}){const r=[];if(i&&!e){r.push(mi("rect",T)),r.push(mi("glyph",T));for(const o of rn)r.push(He(o,T,"premul",!1,!1,!1))}else{r.push(mi("rect",T)),r.push(mi("flat",T)),r.push(mi("glyph",T));const o=T==="rgba8unorm"?["rgba8unorm"]:[T,"rgba8unorm"];for(const m of o){r.push(He(-1,m,"premul",!1,!1,!1)),m===T&&r.push(He(-1,m,"premul",!1,!0,!1));for(const s of tn){const c=e&&m===T&&s===0,f=!ll.has(s);r.push(He(s,m,s===9?"destout":"premul",c,!1,f)),!f&&(s===0||s===11)&&r.push(He(s,m,"premul",!1,!1,!0)),m===T&&(s===0||s===1||s===2||s===7||s===11||s===16)&&r.push(He(s,m,"premul",!1,!0,f))}}}const a=t.gen,n=d.lost&&typeof d.lost.then=="function"?d.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(r).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===a&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+T+":premul:0:0")||ei(0,()=>Nt("wgpu-pipeline-error:0:"+T,!0)))}function no(e,i,r,a){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(i>0&&r>0)||i>n||r>n)return!1;if(!e.cv||e.cv.w!==i||e.cv.h!==r){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const o=d.createTexture({size:[i,r,1],format:T,usage:mt|ot});e.cv={tex:o,view:o.createView(),w:i,h:r},e.cvOk=!1}if(a&&(!e.cv2||e.cv2.w!==i||e.cv2.h!==r)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const o=d.createTexture({size:[i,r,1],format:T,usage:mt|ot});e.cv2={tex:o,view:o.createView(),w:i,h:r}}return!0}function Ar(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let r=t.blitUboCap;for(;r<e;)r*=2;if(r*t.blitUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blitUboStride)),r<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=r,t.blitUboBuf=d.createBuffer({size:r*t.blitUboStride,usage:qt|Qe});const a=new Int32Array(r*t.blitUboFloats);return a.set(t.blitUboI32),t.blitUboI32=a,2}function Ol(e){let i=yl.get(e);if(!i){const r=lr();i=fr("blit:"+e,{layout:za,vertex:{module:r,entryPoint:"vs_blit"},fragment:{module:r,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),yl.set(e,i)}return i}function El(e){return sr(Xn,[t.blitUboBuf,e],()=>d.createBindGroup({layout:hl,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function Fr(e,i,r,a,n,o,m,s,c,f=null){const v=i.blitCursor++,p=Ar(i.blitCursor);if(p===0)return-1;p===2&&(i.grew=!0);const w=v*t.blitUboFloats;t.blitUboI32[w+0]=s|0,t.blitUboI32[w+1]=c|0,t.blitUboI32[w+2]=0,t.blitUboI32[w+3]=0;const b=e.beginRenderPass({colorAttachments:[{view:a,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return b.setViewport(0,0,o,m,0,1),f?b.setScissorRect(f[0],f[1],f[2],f[3]):b.setScissorRect(0,0,o,m),b.setPipeline(Ol(n)),b.setBindGroup(0,El(r),[v*t.blitUboStride]),b.draw(3,1,0,0),b.end(),1}t.blitIntoView=(e,i,r,a,n,o,m,s)=>{t.blitUboI32[0]=m|0,t.blitUboI32[1]=s|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,de.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const c=e.beginRenderPass({colorAttachments:[{view:r,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});c.setViewport(0,0,n,o,0,1),c.setScissorRect(0,0,n,o),c.setPipeline(Ol(a)),c.setBindGroup(0,El(i),[0]),c.draw(3,1,0,0),c.end()};function ur(e,i,r,a,n,o,m,s){let c=!0;for(;c&&a>i&&n>r;){c=!1;for(let f=0;f<s.length&&a>i&&n>r;f++){const v=s[f];v[0]<=i&&v[2]>=a&&(v[1]<=r&&v[3]>r&&(r=v[3],c=!0),v[3]>=n&&v[1]<n&&(n=v[1],c=!0)),n>r&&v[1]<=r&&v[3]>=n&&(v[0]<=i&&v[2]>i&&(i=v[2],c=!0),v[2]>=a&&v[0]<a&&(a=v[0],c=!0))}}a>i&&n>r&&e.push([i,r,a-i,n-r,o,m])}function oo(e,i,r,a,n,o,m){if(!(n>0&&o>0)||da())return!1;const s=Math.max(0,Math.ceil(l.shiftCx*l.dpr-1e-6)),c=Math.max(0,Math.ceil(l.shiftCy*l.dpr-1e-6)),f=Math.min(n,Math.floor((l.shiftCx+l.shiftCw)*l.dpr+1e-6)),v=Math.min(o,Math.floor((l.shiftCy+l.shiftCh)*l.dpr+1e-6)),p=f-s,w=v-c,b=Math.abs(l.shiftDxPx),g=Math.abs(l.shiftDyPx);if(p<=0||w<=0||b===0&&g===0||b>=p||g>=w)return!1;const E=[];for(let C=0;C<m.length;C++){const R=m[C],L=Math.max(0,R[0]),U=Math.max(0,R[1]),re=Math.min(n,R[0]+R[2]),W=Math.min(o,R[1]+R[3]);re>L&&W>U&&E.push([L,U,re,W])}const P=[];c>0&&ur(P,0,0,n,c,0,0,E),v<o&&ur(P,0,v,n,o,0,0,E),s>0&&ur(P,0,c,s,v,0,0,E),f<n&&ur(P,f,c,n,v,0,0,E);const Y=Math.max(s,s+l.shiftDxPx),F=Math.min(f,f+l.shiftDxPx),z=Math.max(c,c+l.shiftDyPx),k=Math.min(v,v+l.shiftDyPx);if(F>Y&&k>z&&ur(P,Y,z,F,k,-l.shiftDxPx,-l.shiftDyPx,E),P.length===0)return!0;const h=Ar(i.blitCursor+P.length);if(h===0)return!1;h===2&&(i.grew=!0);const x=e.beginRenderPass({colorAttachments:[{view:a,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});x.setViewport(0,0,n,o,0,1),x.setPipeline(Ol(T));const I=El(r);for(let C=0;C<P.length;C++){const R=P[C],L=i.blitCursor++,U=L*t.blitUboFloats;t.blitUboI32[U+0]=R[4]|0,t.blitUboI32[U+1]=R[5]|0,t.blitUboI32[U+2]=0,t.blitUboI32[U+3]=0,x.setScissorRect(R[0],R[1],R[2],R[3]),x.setBindGroup(0,I,[L*t.blitUboStride]),x.draw(3,1,0,0)}return x.end(),!0}function Il(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let r=t.postUboCap;for(;r<e;)r*=2;if(r*t.postUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.postUboStride)),r<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=r,t.postUboBuf=d.createBuffer({size:r*t.postUboStride,usage:qt|Qe});const a=new Float32Array(r*t.postUboFloats);return a.set(t.postUboCpu),t.postUboCpu=a,2}function Wl(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let r=Math.max(64,t.blurCsUboCap||64);for(;r<e;)r*=2;if(r*t.blurCsUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),r<e)return 0;const a=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=r,t.blurCsUboBuf=d.createBuffer({size:r*t.blurCsUboStride,usage:qt|Qe});const n=new Float32Array(r*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),a?2:1}function co(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:r,sampler:{type:"filtering"}},{binding:4,visibility:r,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=d.createShaderModule({label:"invar-blur-cs",code:sn})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,me.log("invar webgpu blur compute setup failed (staying on render pass): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const a=r&&r.find(Boolean);a&&(t.blurCsFailed=!0,t.blurCsReady=!1,me.log("invar webgpu blur compute setup scope error (staying on render pass): "+(a.message||a)))},()=>{}),!0}function uo(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!co())return;t.blurCsCompiling=!0;const e=t.gen,i=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(i.map(r=>d.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:r}}))).then(r=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(a=>!a)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:r[0],down4:r[1],blurHv:r[2],blurHvWide:r[3],blurHvDual:r[4]},t.blurCsReady=!0}},r=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,me.log("invar webgpu blur compute compile failed (staying on render pass): "+r)})}function qi(e){if(!(e>.3))return!0;const i=Math.ceil(e*3);return i+(i&1)<=Ks}function Nl(e=!1){return me.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||uo(),!1)}function fo(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:r,buffer:{type:"read-only-storage"}},{binding:2,visibility:r,buffer:{type:"storage"}},{binding:3,visibility:r,buffer:{type:"storage"}},{binding:4,visibility:r,buffer:{type:"storage"}},{binding:5,visibility:r,buffer:{type:"storage"}}]}),t.cullCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=d.createShaderModule({label:"invar-cull-cs",code:fn})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,me.log("invar webgpu cull compute setup failed (staying on direct draw): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const a=r&&r.find(Boolean);a&&(t.cullCsFailed=!0,t.cullCsReady=!1,me.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(a.message||a)))},()=>{}),!0}function po(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!fo())return;t.cullCsCompiling=!0;const e=t.gen,i=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(i.map(async r=>d.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:r}}))).then(r=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(a=>!a)){t.cullCsFailed=!0;return}t.cullCsPipes={count:r[0],scan:r[1],scatter:r[2]},t.cullCsReady=!0}},r=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,me.log("invar webgpu cull compute compile failed (staying on direct draw): "+r)})}function mo(e=!1){return!Ki()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||po(),!1)}function vo(e,i){const r=`fast:${e}:${i}`,a=t.cullRenderPipes.get(r);if(a)return a;if(t.cullRenderFailed.has(r)||t.cullRenderPending.has(r)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(r),null;t.cullRenderPending.add(r);const n=t.gen;let o;try{const m=Fl(e,i);m.vertex={...m.vertex,constants:{USE_CULL_IDX:!0}},o=d.createRenderPipelineAsync(m)}catch(m){return t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),me.log("invar webgpu cull fast pipeline error ("+r+"): "+m),null}return o.then(m=>{if(t.cullRenderPending.delete(r),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!m){t.cullRenderFailed.add(r);return}t.cullRenderPipes.set(r,m)}},m=>{t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),me.log("invar webgpu cull fast pipeline compile failed ("+r+"): "+m)}),null}function _o(e,i,r,a){const n=`basic:${e}:${i}:${r}:${a?1:0}`,o=t.cullRenderPipes.get(n);if(o)return o;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const m=t.gen;let s;try{const c=Ur(e,i,r,a,B);c.vertex={...c.vertex,constants:{USE_CULL_IDX:!0}},s=d.createRenderPipelineAsync(c)}catch(c){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),me.log("invar webgpu cull basic pipeline error ("+n+"): "+c),null}return s.then(c=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==m||l.deviceGen!==m||l.activeBackendKind!=="webgpu")){if(!c){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,c)}},c=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),me.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+c)}),null}function Bl(e,i,r){let a=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const c=!!t.cullIdxBuf;let f=Math.max(65536,t.cullIdxCap||65536);for(;f<e;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=f,t.cullIdxBuf=d.createBuffer({size:f*4,usage:Ui|Qe}),t.frameBg=null,t.cullBg=null,c&&(a=!0)}if(Math.max(16,i*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||i>t.cullWgCap){const c=!!t.wgCountsBuf;let f=Math.max(512,t.cullWgCap||512);for(;f<i;)f*=2;if(f*4>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/4)),f<i)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=f,t.wgCountsBuf=d.createBuffer({size:f*4,usage:Ui|Qe}),t.wgOffsetsBuf=d.createBuffer({size:f*4,usage:Ui|Qe}),t.cullBg=null,c&&(a=!0)}if(Math.max(64,r*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||r>t.indirectCap){const c=!!t.indirectBuf;let f=Math.max(64,t.indirectCap||64);for(;f<r;)f*=2;if(f*16>t.maxStorageBytes&&(f=Math.floor(t.maxStorageBytes/16)),f<r)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=f,t.indirectBuf=d.createBuffer({size:f*16,usage:Ui|Hs|Qe}),t.cullBg=null,c&&(a=!0)}if(Math.max(t.cullUboStride,r*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||r>t.cullUboCap){const c=!!t.cullUboBuf;let f=Math.max(64,t.cullUboCap||64);for(;f<r;)f*=2;if(f*t.cullUboStride>t.maxUboBufBytes&&(f=Math.floor(t.maxUboBufBytes/t.cullUboStride)),f<r)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=f,t.cullUboBuf=d.createBuffer({size:f*t.cullUboStride,usage:qt|Qe});const v=new Float32Array(f*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,$i(t),c&&(a=!0)}return a?2:1}function Ia(){return t.cullBg||(t.cullBg=d.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function $e(e,i,r,a,n,o,m,s,c,f,v,p,w,b=0,g=null,E=0,P=0,Y=0,F=0,z=0,k=0,h=0,x=0,I=0){const C=i.blurCsCursor++,R=Wl(i.blurCsCursor);if(R===0)return-1;R===2&&(i.grew=!0);const L=C*t.blurCsUboFloats,U=t.blurCsUboCpu,re=t.blurCsUboU32;re[L+0]=c>>>0,re[L+1]=f>>>0,re[L+2]=p>>>0,re[L+3]=w>>>0,U[L+4]=m,U[L+5]=s,U[L+6]=1/n,U[L+7]=1/o,U[L+8]=b,U[L+9]=E,U[L+10]=P,U[L+11]=I,U[L+12]=Y,U[L+13]=F,U[L+14]=z,U[L+15]=k,U[L+16]=h,U[L+17]=x,U[L+18]=0,U[L+19]=0;const W=g||t.standView,$=sr(Jn,[t.blurCsUboBuf,a,W,v],()=>d.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:a},{binding:2,resource:W},{binding:3,resource:li},{binding:4,resource:v}]}));e.setPipeline(r),e.setBindGroup(0,$,[C*t.blurCsUboStride]);const ee=r===t.blurCsPipes.blurHv||r===t.blurCsPipes.blurHvWide||r===t.blurCsPipes.blurHvDual,S=I?p+2:p,_=I?w+2:w,D=ee?S+3>>2:S+15>>4,K=ee?_+63>>6:_+15>>4;return e.dispatchWorkgroups(Math.max(1,D),Math.max(1,K),1),1}function Vl(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let r=t.adUboCap;for(;r<e;)r*=2;if(r*t.adUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.adUboStride)),r<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=r,t.adUboBuf=d.createBuffer({size:r*t.adUboStride,usage:qt|Qe});const a=new Float32Array(r*t.adUboFloats);return a.set(t.adUboCpu),t.adUboCpu=a,2}function xo(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let r=t.meshUboCap;for(;r<e;)r*=2;if(r*t.meshUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.meshUboStride)),r<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=r,t.meshUboBuf=d.createBuffer({size:r*t.meshUboStride,usage:qt|Qe});const a=new Float32Array(r*t.meshUboFloats);return a.set(t.meshUboCpu),t.meshUboCpu=a,!0}function Rt(e,i,r,a=!1,n=!1,o=!1){ji(e)||(o=!0);const m=Rr(e,i,r,n,o);if(m>=0){const f=t.pipeArr[m];if(f)return f}const s=`${e}:${i}:${r}:${n?1:0}:${o?1:0}`,c=t.pipelines.get(s);if(c)return m>=0&&(t.pipeArr[m]=c),c;if(a)try{const f=o?ao():B;if(!f)return null;const v=d.createRenderPipeline(Ur(e,i,r,n,f));return t.pipelines.set(s,v),m>=0&&(t.pipeArr[m]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&He(e,i,r,!1,!0,o),Rt(e,i,r,!1,!1,o)):(He(e,i,r,!0,!1,o),null)}function Kl(){return l.rendering||el>=0||l.refFrameName!==null}function Wa(e,i,r,a){if(r||Kl())return Rt(e,i,"premul",r,a,!0);const n=o=>{t.glassFailed.has(`${e}:${i}:premul:${o?1:0}:1`)||He(e,i,"premul",!1,o,!0,!0)};if(a){if(kt(e,i,"premul",!0,!0))return Rt(e,i,"premul",!1,!0,!0);l.firstFrameSubmitted&&n(!0)}return kt(e,i,"premul",!1,!0)?Rt(e,i,"premul",!1,!1,!0):(n(!1),null)}function Yl(e){if(e&&e.glassMissing){for(const i of e.glassMissing)if(t.pipelines.has(i))return!0}return!1}function go(e){let i=null;if(e&&!e.destroyed&&e.glassMissing)for(const r of e.glassMissing){const a=t.pipelineJobs.get(r);a&&!a.finished&&!a.overdue&&(i||(i=[])).push(r)}return i}function bo(){for(let e=0;e<ta;e++){const i=Bt[e];if(i&&(i.closed||i.closing))continue;const r=e===l.winActive?l.wgpuWin:i&&i.wgpuWin;if(r&&!r.destroyed&&(Yl(r)||go(r)))return!0}return!1}function ho(e,i){const r=i*q,a=Math.round(e[r+5]);let n=e[r+8],o=e[r+9],m=e[r+10],s=e[r+11];if(a===5){if(e[r+22]<-.5)return null}else{const f=Math.min(Math.max((s-.105)/.2,0),1),v=s<.46?0:(s-.404)/.596;if(Math.max(n,o,m)-Math.min(n,o,m)>.08)s=Math.max(s,.404);else if(.2126*n+.7152*o+.0722*m<.35){s=.41+.59*v;const p=v**1.5,w=34/255*(1-p);n=(w+n*p)/s,o=(w+o*p)/s,m=(w+m*p)/s}else{s=.525+.475*v**1.35;const p=253/255*(1-v);n=p+n*v,o=p+o*v,m=p+m*v}s*=f*f*(3-2*f)}if(s*=e[r+15],!(s>0))return null;const c=new Float32Array(e.subarray(r,r+q));return c[5]=0,c[6]=0,c[7]=0,c[8]=n,c[9]=o,c[10]=m,c[11]=Math.min(s,1),c[12]=c[13]=c[14]=c[15]=0,c[36]>0||c[37]>0||c[38]>0||c[39]>0||(c[36]=c[37]=c[38]=c[39]=c[4]),c[20]=0,(a!==5||c[23]<0)&&(c[21]=c[22]=c[23]=0),c}function fr(e,i){const r=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",a=t.gen;r&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));let n;try{n=d.createRenderPipeline(i)}catch(o){throw r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),o}return r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(o=>{if(l.stopped||t.lost||t.gen!==a||l.deviceGen!==a||l.activeBackendKind!=="webgpu")return;const m=o.find(Boolean);m&&(me.log("invar webgpu sync pipeline scope error ("+e+"): "+(m.message||m)),ei(0,()=>Nt("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function Na(e="rgba8unorm"){let i=bl.get(e);if(!i)try{const r=wr();i=fr("mip:"+e,{layout:Rn,vertex:{module:r,entryPoint:"vs_mip"},fragment:{module:r,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),bl.set(e,i)}catch{return e!=="rgba8unorm"?Na("rgba8unorm"):null}return i}t.getMipPipeline=Na;function yo(e,i){const r=`${e}:${i}`;let a=t.postPipes.get(r);if(!a){const n=Sr();a=fr("post:"+r,{layout:La,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:i}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(r,a)}return a}function Hl(e){let i=t.adPipes.get(e);if(!i){const r=fi();i=fr("ad:"+e,{layout:Pa,vertex:{module:r,entryPoint:"vs_ad_quad"},fragment:{module:r,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,i)}return i}function wo(e){let i=t.meshPipes.get(e);if(!i){const r=pi();let a,n=15;e===0?a={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?a={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?a={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,a={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),i=fr("mesh:"+e,{layout:Ta,vertex:{module:r,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:r,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:a,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,i)}return i}function Ze(e,i,r,a){const n=d.createTexture({size:[e,i,1],format:r,usage:a});return{tex:n,view:n.createView(),w:e,h:i,fmt:r}}function Xi(e,i){if(i)if(e&&e.deferDestroy)e.deferDestroy.push(i);else try{i.destroy()}catch{}}function _i(e,i){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const r=e.deferDestroy;if(e.deferDestroy=[],i&&typeof de.onSubmittedWorkDone=="function")de.onSubmittedWorkDone().then(()=>{for(const a of r)try{a.destroy()}catch{}},()=>{});else for(const a of r)try{a.destroy()}catch{}}function So(e,i,r,a,n,o=null){e.lvSets||(e.lvSets=new Map);const m=a+":"+n;let s=e.lvSets.get(m);if(!s||s.w<i||s.h<r){const c=Math.max(s?s.w:0,i),f=Math.max(s?s.h:0,r);if(s){if(s.lv)for(const z of s.lv)z&&z.tex&&Xi(o,z.tex);if(s.lvTmp)for(const z of s.lvTmp)z&&z.tex&&Xi(o,z.tex)}const v=z=>mt|ot|(z==="rgba8unorm"?hr:0)|Tt|St,p=v(a),w=v(n),b=c+1>>1,g=f+1>>1,E=b+1>>1,P=g+1>>1,Y=E+1>>1,F=P+1>>1;s={lv:[Ze(c,f,a,p),Ze(b,g,n,w),Ze(E,P,n,w),Ze(Y,F,n,w),Ze(c,f,n,w)],lvTmp:[null,Ze(b,g,n,w),Ze(E,P,n,w),Ze(Y,F,n,w)],w:c,h:f},e.lvSets.set(m,s)}e.lv=s.lv,e.lvTmp=s.lvTmp,e.lvW=s.w,e.lvH=s.h}function Ba(e,i,r,a=null){if(e.lensLv&&e.lensW>=i&&e.lensH>=r)return;const n=Math.max(e.lensW||0,i),o=Math.max(e.lensH||0,r);if(e.lensLv)for(const p of e.lensLv)p&&p.tex&&Xi(a,p.tex);const m=mt|ot|hr|Tt,s=n+1>>1,c=o+1>>1,f=s+1>>1,v=c+1>>1;e.lensLv=[Ze(n,o,"rgba8unorm",m),Ze(s,c,"rgba8unorm",m),Ze(f,v,"rgba8unorm",m),Ze(n,o,"rgba8unorm",m)],e.lensW=n,e.lensH=o}function ko(e,i,r,a,n=null){e.blTex||(e.blTex=[null,null,null,null]);const o=e.blTex[i];if(o&&o.w===r&&o.h===a)return o;o&&o.tex&&Xi(n,o.tex);const m=mt|ot|Tt|St;return e.blTex[i]=Ze(r,a,"rgba8unorm",m),e.blTex[i]}function Va(e,i,r,a=null){if(e.blPy&&e.blPyW>=i&&e.blPyH>=r)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,i),o=Math.max(e.blPyH||0,r);if(e.blPy)for(const b of e.blPy)b&&b.tex&&Xi(a,b.tex);const m=mt|ot|hr|Tt|St,s=n+1>>1,c=o+1>>1,f=s+1>>1,v=c+1>>1,p=f+1>>1,w=v+1>>1;e.blPy=[Ze(n,o,"rgba8unorm",m),Ze(s,c,"rgba8unorm",m),Ze(f,v,"rgba8unorm",m),Ze(p,w,"rgba8unorm",m),Ze(n,o,"rgba8unorm",m)],e.blPyW=n,e.blPyH=o}function Ka(e){return e.glassSlots||(e.glassSlots=Array.from({length:vr},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Ya(e){if(!e.adTex){const i=mt|ot|Tt|St;e.adTex=[Ze(Wt,1,"rgba8unorm",i),Ze(Wt,1,"rgba8unorm",i)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=Ze(Vr,Wt,"rgba8unorm",mt|ot)),!e.veilTex){const i=mt|ot|Tt|St;e.veilTex=[Ze(yi,1,"rgba8unorm",i),Ze(yi,1,"rgba8unorm",i)],e.veilCur=0}}function Ha(e,i){const r=i.k>0?.55:.3;return i.dualScale&&i.sg<=r?i.k>0?e.lvTmp[i.k]:e.lv[4]:i.progressive||i.contained&&i.k===0?e.lv[4]:e.lv[i.k]}function Co(e,i,r,a){const[n,o]=oa(e),m=e.progressive?0:e.k,s=1<<m,c=Ri(),f=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)Zt[v]=e.gb[v];if(ua.set(e.shape),ca.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,Ye[0]=c/s/r,Ye[1]=c/s/a,Ye[2]=-e.px0/s/r,Ye[3]=-f/s/a,e.progressive){const v=e.h-(e.visY+e.visH);Oe[0]=(e.visX+.5)/r,Oe[1]=(v+.5)/a,Oe[2]=(e.visX+e.visW-.5)/r,Oe[3]=(v+e.visH-.5)/a}else Oe[0]=.5/r,Oe[1]=.5/a,Oe[2]=(n[m]-.5)/r,Oe[3]=(o[m]-.5)/a;return i}function $a(e,i,r,a){const n=Ka(e);for(let o=0;o<vr;o++){const m=n[o];if(!m.valid||!m.tex||m.underN!==l.underNowN||m.picked!==l.underPicked||!m.key||m.key.length!==r.length)continue;let s=!0;for(let c=0;c<r.length;c++)if(m.key[c]!==r[c]){s=!1;break}if(!(!s||!ks(m.grab,i))&&Fs(m.under,m.refs,a))return m}for(let o=0;o<vr;o++){const m=n[o];if(!m.valid||!m.tex||m.underN!==l.underNowN||m.picked!==l.underPicked||!m.key||m.key.length!==r.length)continue;let s=!0;for(let f=0;f<r.length;f++)if(m.key[f]!==r[f]){s=!1;break}if(!s)continue;const c=Ps(m,i,a,r[2]);if(c&&Gs(m.under,m.refs,a,c[0],c[1],i,m.grab,r[2],r[0],r[1]))return m}return null}function Lo(e,i,r,a,n,o=null){const m=Ka(i),s=Ha(i,r);let c=-1,f=1/0,v=-1,p=1/0;for(let F=0;F<vr;F++){if(n&&n.has(F)||Bi.has(m[F]))continue;const z=m[F];if(!z.valid){c=F;break}z.lastFrame<f&&(f=z.lastFrame,c=F),z.tex&&z.bw===s.w&&z.bh===s.h&&z.fmt===s.fmt&&z.lastFrame<p&&(p=z.lastFrame,v=F)}c>=0&&m[c].valid&&v>=0&&(p===f||p<a-1)&&(c=v),c<0&&(c=0);const w=m[c],b=w.tex,g=w.view,E=w.bw,P=w.bh,Y=w.fmt;if(w.tex=s.tex,w.view=s.view,w.bw=s.w,w.bh=s.h,w.fmt=s.fmt,w.valid=!1,w.refs=null,w.lastFrame=a,b&&E===s.w&&P===s.h&&Y===s.fmt)s.tex=b,s.view=g;else{b&&Xi(o,b);const F=mt|ot|(s.fmt==="rgba8unorm"?hr:0)|Tt|St,z=d.createTexture({size:[s.w,s.h,1],format:s.fmt,usage:F});s.tex=z,s.view=z.createView()}return{slot:w,idx:c}}function Po(e,i,r,a){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,q*64))&&(e.under=new Float32Array(Math.max(l.underNowN,q)));const n=e.under;let o=null,m=0;for(let c=0;c<l.underPicked;c++){const f=l.underIdx[c]*q,v=l.f32[f+20];if(v<0){const p=la.get(v);if(!p||v===l.f32[a*q+20])return;(o??=[])[c]=p}for(let p=0;p<q;p++)n[m+p]=l.f32[f+p];m+=q}for(let c=0;c<l.underRowsN;c+=2){const f=l.underRows[c]*q,v=l.underRows[c+1]*q;n.set(l.f32.subarray(f,v),m),m+=v-f}e.underN=l.underNowN,e.picked=l.underPicked,e.key=r.slice(),e.grab={...i,shape:i.shape.slice(0,i.n*4),rad:i.rad.slice(0,i.n*4),edge:i.edge?i.edge.slice():null};const s=a*q;e.gx=l.f32[s],e.gy=l.f32[s+1],e.gw=l.f32[s+2],e.gh=l.f32[s+3],e.gkind=l.f32[s+5],e.refs=o,e.valid=!0}function De(e,i,r,a,n,o,m,s,c,f,v,p,w=!1,b=null,g=null,E=null,P=null,Y=null){const F=i.postCursor++,z=Il(i.postCursor);if(z===0)return-1;z===2&&(i.grew=!0);const k=F*t.postUboFloats,h=t.postUboCpu;if(h[k+0]=1/r.w,h[k+1]=1/r.h,h[k+2]=c,h[k+3]=f,h[k+4]=(a-.5)/r.w,h[k+5]=(n-.5)/r.h,h[k+6]=v,h[k+7]=p,b){const U=Math.min(36,b.length);for(let re=0;re<U;re++)h[k+8+re]=b[re];for(let re=U;re<36;re++)h[k+8+re]=0}else h.fill(0,k+8,k+44);const x=g?g.view:t.standView,I=E?E.view:t.standView,C=P?P.view:t.standView,R=sr($n,[t.postUboBuf,r.view,x,I,C],()=>d.createBindGroup({layout:_l,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:r.view},{binding:2,resource:x},{binding:3,resource:I},{binding:4,resource:C},{binding:5,resource:li}]})),L=e.beginRenderPass({colorAttachments:[{view:o.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return L.setViewport(0,0,m,s,0,1),Y?L.setScissorRect(Y[0],Y[1],Y[2],Y[3]):L.setScissorRect(0,0,m,s),L.setPipeline(yo(c,o.fmt)),L.setBindGroup(0,R,[F*t.postUboStride]),L.draw(3,1,0,0),L.end(),1}function To(e,i,r,a,n,o,m,s,c=!1){const f=s.w,v=s.h,p=s.k,w=s.contained,b=s.top-(s.pb0+v),g=me.env("INVAR_WEB_BLUR_FUSED")!=="0"&&me.env("INVAR_BLUR_FUSED")!=="0",E=!s.through&&Nl(c),P=E?t.blurCsPipes:null,Y=E&&!w&&!s.progressive&&(p>=1||(s.dualScale||s.sg>.3)&&qi(s.sg)),F=s.through?n:"rgba8unorm",z=s.through?"rgb10a2unorm":"rgba8unorm";if(So(r,f,v,F,z,i),!Y&&Fr(e,i,a,r.lv[0].view,r.lv[0].fmt,f,v,s.px0,b)<0)return-1;const[k,h]=oa(s),x=r.lv,I=r.lvTmp;let C=null;const R=()=>(C||(C=e.beginComputePass()),C),L=()=>{C&&(C.end(),C=null)};if(s.dualScale){const $=(s.dualWsp>0?s.dualWsp:14)*Ri()/8,ee=.75*(1-1/64)/3+1/6,S=Math.sqrt(Math.max($*$-ee,0)),_=E&&qi(S);if(E){const V=R();if(Y){if($e(V,i,P.down2,a,o,m,s.px0,b,f,v,x[1].view,k[1],h[1])<0)return L(),-1}else if($e(V,i,P.down2,x[0].view,x[0].w,x[0].h,0,0,k[0],h[0],x[1].view,k[1],h[1])<0)return L(),-1;const pe=S>.3&&_?I[3]:x[3];if(p===1&&S>=_r&&g){if($e(V,i,P.down4,x[1].view,x[1].w,x[1].h,0,0,k[1],h[1],pe.view,k[3],h[3])<0)return L(),-1}else if($e(V,i,P.down2,x[1].view,x[1].w,x[1].h,0,0,k[1],h[1],x[2].view,k[2],h[2])<0||$e(V,i,P.down2,x[2].view,x[2].w,x[2].h,0,0,k[2],h[2],pe.view,k[3],h[3])<0)return L(),-1;if(S>.3){if(_){if($e(V,i,P.blurHvWide,I[3].view,I[3].w,I[3].h,0,0,k[3],h[3],x[3].view,k[3],h[3],S)<0)return L(),-1}else if(L(),De(e,i,x[3],k[3],h[3],I[3],k[3],h[3],6,S,1,0)<0||De(e,i,I[3],k[3],h[3],x[3],k[3],h[3],6,S,0,1)<0)return-1}}else{if(De(e,i,x[0],k[0],h[0],x[1],k[1],h[1],1,0,0,0)<0)return-1;if(p===1&&S>=_r&&g){if(De(e,i,x[1],k[1],h[1],x[3],k[3],h[3],8,0,0,0)<0)return-1}else for(let V=2;V<=3;V++)if(De(e,i,x[V-1],k[V-1],h[V-1],x[V],k[V],h[V],1,0,0,0)<0)return-1;if(S>.3&&(De(e,i,x[3],k[3],h[3],I[3],k[3],h[3],6,S,1,0)<0||De(e,i,I[3],k[3],h[3],x[3],k[3],h[3],6,S,0,1)<0))return-1}const D=1<<3-p,K=x[3].w,ue=x[3].h,ye=(k[3]-.5)/K,ne=(h[3]-.5)/ue,A=1-s.dualW,j=p>0?.277:0,H=1/(D*K),se=1/(D*ue),Z=1/K,le=1/ue,ae=p>0?.55:.3,Q=p>0?I[p]:x[4];if(s.sg>ae)if(E&&qi(s.sg)){const V=R();if(Y&&p===0){if($e(V,i,P.blurHvDual,a,o,m,s.px0,b,f,v,x[0].view,k[0],h[0],s.sg,x[3].view,A,j,H,se,Z,le,ye,ne)<0)return L(),-1}else{if($e(V,i,P.blurHvDual,x[p].view,x[p].w,x[p].h,0,0,k[p],h[p],Q.view,k[p],h[p],s.sg,x[3].view,A,j,H,se,Z,le,ye,ne)<0)return L(),-1;if(p>0){const pe=x[p];x[p]=I[p],I[p]=pe}else{const pe=x[0];x[0]=x[4],x[4]=pe}}L()}else{L();const V=Ti;if(V.fill(0),V[16]=ye,V[17]=ne,V[18]=A,V[19]=j,V[20]=H,V[21]=se,V[22]=Z,V[23]=le,De(e,i,x[p],k[p],h[p],Q,k[p],h[p],2,s.sg,1,0)<0||De(e,i,Q,k[p],h[p],x[p],k[p],h[p],5,s.sg,0,1,!1,V,null,null,x[3])<0)return-1}else if(E){const V=R(),pe=Y&&p===0?a:x[p].view,oe=Y&&p===0?o:x[p].w,we=Y&&p===0?m:x[p].h,ut=Y&&p===0?s.px0:0,xi=Y&&p===0?b:0;if($e(V,i,P.blurHvDual,pe,oe,we,ut,xi,k[p],h[p],Q.view,k[p],h[p],0,x[3].view,A,j,H,se,Z,le,ye,ne)<0)return L(),-1;L()}else{L();const V=Ti;if(V.fill(0),V[16]=ye,V[17]=ne,V[18]=A,V[19]=j,V[20]=H,V[21]=se,V[22]=Z,V[23]=le,De(e,i,x[p],k[p],h[p],Q,k[p],h[p],5,0,0,0,!1,V,null,null,x[3])<0)return-1}return 1}if(s.progressive){if(w){const _=Ri(),D=Ti;if(D.set(s.edge),D[0]=s.px0/_,D[1]=b/_,D[2]=1/_,D[3]=1/_,De(e,i,x[0],f,v,x[4],f,v,3,0,0,0,!1,D)<0||Fr(e,i,x[4].view,x[0].view,x[0].fmt,f,v,0,0)<0)return-1}let W=0;for(let _=1;_<=p;_++){const D=Us(s.sp,_,p),K=W+.75*(1<<2*_-2),ue=Math.max(D*D-K,0),ye=Math.sqrt(ue)/(1<<_),ne=I[_];if(E&&(ye<=.3||qi(ye))){const A=R();if(ye>.3){if($e(A,i,P.down2,x[_-1].view,x[_-1].w,x[_-1].h,0,0,k[_-1],h[_-1],ne.view,k[_],h[_])<0||$e(A,i,P.blurHv,ne.view,ne.w,ne.h,0,0,k[_],h[_],x[_].view,k[_],h[_],ye)<0)return L(),-1}else if($e(A,i,P.down2,x[_-1].view,x[_-1].w,x[_-1].h,0,0,k[_-1],h[_-1],x[_].view,k[_],h[_])<0)return L(),-1}else{L();const A=k[_]*h[_]<=cs;if(g&&ye>.3&&(A?ye<=us:ye<=fs)){if(De(e,i,x[_-1],k[_-1],h[_-1],ne,k[_],h[_],1,0,0,0)<0||(xs(ye,!A,Ti),De(e,i,ne,k[_],h[_],x[_],k[_],h[_],7,ye,0,0,!1,Ti)<0))return-1}else if(De(e,i,x[_-1],k[_-1],h[_-1],x[_],k[_],h[_],1,0,0,0)<0||ye>.3&&(De(e,i,x[_],k[_],h[_],ne,k[_],h[_],2,ye,1,0)<0||De(e,i,ne,k[_],h[_],x[_],k[_],h[_],2,ye,0,1)<0))return-1}W=Math.max(K,D*D)}L();const $=Ri(),ee=Ti;ee.fill(0),ee[0]=s.px0/$,ee[1]=b/$,ee[2]=1/$,ee[3]=1/$;for(let _=0;_<4;_++)ee[4+_]=s.fade[_],ee[8+_]=s.fadex[_];ee[12]=s.sp,ee[13]=p;for(let _=0;_<4;_++){const D=1<<_,K=x[_].w,ue=x[_].h;ee[16+_*4+0]=1/(D*K),ee[16+_*4+1]=1/(D*ue),ee[16+_*4+2]=(k[_]-.5)/K,ee[16+_*4+3]=(h[_]-.5)/ue}const S=s.h-(s.visY+s.visH);return De(e,i,x[0],f,v,x[4],f,v,4,0,0,0,!1,ee,x[1],x[2],x[3],[s.visX,S,s.visW,s.visH])<0?-1:1}if(w){const W=Ri(),$=Ti;if($.set(s.edge),$[0]=s.px0/W,$[1]=b/W,$[2]=1/W,$[3]=1/W,De(e,i,x[0],f,v,x[4],f,v,3,0,0,0,!1,$)<0)return-1}const U=s.sg>.3,re=U&&E&&qi(s.sg);if(E&&(p>=1||re)){const W=R();if(p>=2&&!w&&U&&(p>=3||s.sg>=_r)&&g){const $=p===2&&re?I[2]:x[2];if(Y){if($e(W,i,P.down4,a,o,m,s.px0,b,f,v,$.view,k[2],h[2])<0)return L(),-1}else if($e(W,i,P.down4,x[0].view,x[0].w,x[0].h,0,0,k[0],h[0],$.view,k[2],h[2])<0)return L(),-1;for(let ee=3;ee<=p;ee++){const S=ee===p&&re?I[ee]:x[ee];if($e(W,i,P.down2,x[ee-1].view,x[ee-1].w,x[ee-1].h,0,0,k[ee-1],h[ee-1],S.view,k[ee],h[ee])<0)return L(),-1}}else for(let $=1;$<=p;$++){const ee=$===p&&re?I[$]:x[$];if($===1&&Y){if($e(W,i,P.down2,a,o,m,s.px0,b,f,v,ee.view,k[1],h[1])<0)return L(),-1}else{const S=$===1&&w?x[4]:x[$-1];if($e(W,i,P.down2,S.view,S.w,S.h,0,0,k[$-1],h[$-1],ee.view,k[$],h[$])<0)return L(),-1}}if(re){if(p===0)if(Y){if($e(W,i,P.blurHv,a,o,m,s.px0,b,f,v,x[0].view,k[0],h[0],s.sg)<0)return L(),-1}else{if($e(W,i,P.blurHv,x[4].view,x[4].w,x[4].h,0,0,k[0],h[0],x[0].view,k[0],h[0],s.sg)<0)return L(),-1;const $=x[4];x[4]=x[0],x[0]=$}else if($e(W,i,P.blurHv,I[p].view,I[p].w,I[p].h,0,0,k[p],h[p],x[p].view,k[p],h[p],s.sg)<0)return L(),-1;return L(),1}L()}else if(p>=2&&!w&&U&&(p>=3||s.sg>=_r)&&g){if(De(e,i,x[0],k[0],h[0],x[2],k[2],h[2],8,0,0,0)<0)return-1;for(let W=3;W<=p;W++)if(De(e,i,x[W-1],k[W-1],h[W-1],x[W],k[W],h[W],1,0,0,0)<0)return-1}else for(let W=1;W<=p;W++)if(De(e,i,W===1&&w?x[4]:x[W-1],k[W-1],h[W-1],x[W],k[W],h[W],1,0,0,0)<0)return-1;if(U){const W=Ha(r,s),$=w&&p===0?x[0]:p>0?I[p]:x[4];if(De(e,i,W,k[p],h[p],$,k[p],h[p],2,s.sg,1,0)<0||De(e,i,$,k[p],h[p],W,k[p],h[p],2,s.sg,0,1)<0)return-1}return 1}function $l(e,i,r,a,n,o,m,s,c,f){const v=i.adCursor++,p=Vl(i.adCursor);if(p===0)return-1;p===2&&(i.grew=!0);const w=v*t.adUboFloats,b=t.adUboCpu;b[w+0]=Ye[0],b[w+1]=Ye[1],b[w+2]=Ye[2],b[w+3]=Ye[3],b[w+4]=Oe[0],b[w+5]=Oe[1],b[w+6]=Oe[2],b[w+7]=Oe[3],b[w+8]=s[0],b[w+9]=s[1],b[w+10]=s[2],b[w+11]=s[3],b[w+12]=c[0],b[w+13]=c[1],b[w+14]=c[2],b[w+15]=c[3],b[w+16]=f[0],b[w+17]=f[1],b[w+18]=f[2],b[w+19]=f[3];const g=n||t.standView,E=o||t.standView,P=m||t.standView,Y=sr(jn,[t.adUboBuf,g,E,P],()=>d.createBindGroup({layout:xl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:g},{binding:2,resource:E},{binding:3,resource:P},{binding:4,resource:li}]}));return e.setScissorRect(a[0],a[1],a[2],a[3]),e.setBindGroup(0,Y,[v*t.adUboStride]),e.draw(3,1,0,0),1}function Mo(e,i,r,a,n,o){if(!n.length||!a)return 1;Ya(r);const m=r.adCur,s=1-m,c=n.some(v=>v.isDark>0);if(c){const v=e.beginRenderPass({colorAttachments:[{view:r.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,Vr,Wt,0,1),v.setPipeline(Hl("fs_ad_peak"));for(const p of n)if(!(p.isDark<=0)&&$l(v,i,"fs_ad_peak",[0,p.sid,Vr,1],a,null,null,[p.cx,p.cy,p.hx,p.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:r.adTex[m].tex},{texture:r.adTex[s].tex},[Wt,1,1]);const f=e.beginRenderPass({colorAttachments:[{view:r.adTex[s].view,loadOp:"load",storeOp:"store"}]});f.setViewport(0,0,Wt,1,0,1),f.setPipeline(Hl("fs_ad"));for(const v of n)if($l(f,i,"fs_ad",[v.sid,0,1,1],a,r.adTex[m].view,c?r.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),o,v.sid],[0,0,0,0])<0)return f.end(),-1;return f.end(),r.adCur=s,1}function zo(e,i,r,a,n,o,m,s,c,f,v=null,p=null){if(l.adMode<=0||!a)return 1;const w=l.f32[n*q+20];let b=null,g=0,E=0,P=!1;for(let Y=o;Y<m;Y++){const F=Y*q,z=Math.round(l.f32[F+5]);if((z===5||z===6)&&l.f32[F+20]<0&&l.f32[F+20]!==w){if(!v)break;P=!0;continue}if(z!==7||l.f32[F+23]>=0||l.f32[F+6]>=0)continue;const k=v?v[Y]:0;if(P?k!==(w|0):k<0)continue;const h=Math.round(-l.f32[F+6])-1;if(h<0||h>=yi)continue;const x=l.veil.slots[h];if(x.updated===f)continue;b||(p&&p(),Ya(r),g=r.veilCur,E=1-g,e.copyTextureToTexture({texture:r.veilTex[g].tex},{texture:r.veilTex[E].tex},[yi,1,1]),b=e.beginRenderPass({colorAttachments:[{view:r.veilTex[E].view,loadOp:"load",storeOp:"store"}]}),b.setViewport(0,0,yi,1,0,1),b.setPipeline(Hl("fs_veil")));const[I,C,R,L]=_s(l.f32,F);if($l(b,i,"fs_veil",[h,0,1,1],a,r.veilTex[g].view,null,[I,C,R,L],[x.isNew?1:0,c,h,ds],[l.f32[F+8],l.f32[F+9],l.f32[F+10],1])<0)return b.end(),-1;x.isNew?x.settleLeft=0:s?x.settleLeft=ps:x.settleLeft=Math.max(x.settleLeft-c,0),x.isNew=!1,x.updated=f,x.cx=I,x.cy=C,x.hx=R,x.hy=L}return b&&(b.end(),r.veilCur=E),1}function ja(e,i,r,a,n,o,m,s,c,f,v,p,w,b,g,E=1,P=!1,Y=!0,F=null,z=!1,k=!1,h=!1,x=!1,I=null,C=null,R=!0){const L=(l.fastRectOn?vi("rect",o,P):null)||Rt(0,o,"premul",P);if(!L)return 0;const U=Mr(),re=(X,ce,Se,at,st,rt,et=0)=>{const vt=i.uboCursor++,_t=t.uboBuf;if(!Ml(i.uboCursor))return-1;t.uboBuf!==_t&&(i.grew=!0);const te=vt*t.uboFloats,xe=t.uboCpu,Le=t.uboI32;if(xe[te+0]=X,xe[te+1]=ce,xe[te+2]=Se,Le[te+3]=at|0,xe[te+4]=st,xe[te+5]=rt,xe[te+6]=Math.cos(l.glassLightAngle),xe[te+7]=Math.sin(l.glassLightAngle),xe[te+8]=Zt[0],xe[te+9]=Zt[1],xe[te+10]=Zt[2],xe[te+11]=Zt[3],xe[te+12]=Ye[0],xe[te+13]=Ye[1],xe[te+14]=Ye[2],xe[te+15]=Ye[3],xe[te+16]=Oe[0],xe[te+17]=Oe[1],xe[te+18]=Oe[2],xe[te+19]=Oe[3],xe[te+20]=l.gthrough,xe[te+21]=ee!==n?1:0,xe[te+22]=0,xe[te+23]=0,Le[te+24]=l.gn|0,Le[te+25]=l.gadN|0,Le[te+26]=l.adCurMask|0,Le[te+27]=et|0,l.gn>0){const Ee=Math.min(l.gn,8)*4;for(let O=0;O<Ee;O++)xe[te+28+O]=ua[O],xe[te+60+O]=ca[O]}if(l.gadN>0){const Ee=Math.min(l.gadN,16)*4;for(let O=0;O<Ee;O++)xe[te+92+O]=ys[O]}return vt};let W=null,$=a,ee=n,S=o,_=[0,0,m,s],D=null,K=null,ue=null,ye=null,ne=null,A=null,j=-1,H=-1,se=-1,Z=!0;const le=()=>{K&&(K.end(),K=null,ue=null,ye=null,ne=null,A=null,j=-1,H=-1,se=-1,Z=!0)},ae=(X,ce=null)=>{le();const Se={view:ee,loadOp:X,storeOp:"store"};X==="clear"&&(Se.clearValue=ce||{r:0,g:0,b:0,a:0}),K=e.beginRenderPass({colorAttachments:[Se]}),K.setViewport(0,0,m,s,0,1),K.setScissorRect(_[0],_[1],_[2],_[3]),A=Pr()},Q=()=>{K||ae("load")},V=()=>Oa(r,D),pe=(X,ce,Se,at=null,st=0)=>{Q();let rt=j,et=!1;if(Z||rt<0||Se!==H||st!==se){if(rt=re(m/c,s/c,c,Se,0,0,st),rt<0)return-1;j=rt,H=Se,se=st,Z=!1,et=!0}const vt=Pr();vt!==A&&(i.grew=!0,A=vt,et=!0),X!==ue&&(K.setPipeline(X),ue=X),et&&K.setBindGroup(0,A,[rt*t.uboStride]);const _t=ce||t.standView;_t!==ye&&(K.setBindGroup(1,Tl(_t)),ye=_t);const te=at||V();return te!==ne&&(K.setBindGroup(2,te),ne=te),1},oe=(X,ce,Se,at,st,rt=null)=>pe(X,ce,Se,rt)<0?-1:(K.draw(6,st,0,at),1),we=(X,ce,Se,at,st)=>{const rt=ln.has(X),et=rt?Wa(X,S,P,ce):Rt(X,S,"premul",P,ce,!0);if(et)return oe(et,t.standView,1,Se,at);if(!rt||P||Kl())return 0;i.glassMissing||(i.glassMissing=new Set),i.glassMissing.add(`${X}:${S}:premul:0:1`),ce&&i.glassMissing.add(`${X}:${S}:premul:1:1`);const vt=v+1+i.compInsts.length;for(let xe=Se;xe<st;xe++){const Le=ho(f,xe);Le&&i.compInsts.push(Le)}const _t=v+1+i.compInsts.length-vt;if(_t===0)return 1;const te=Rt(0,S,"premul");return te?oe(te,t.standView,1,vt,_t):0},ut=(X,ce,Se,at,st)=>{const rt=_[0],et=_[1],vt=_[0]+_[2],_t=_[1]+_[3];let te=null,xe=!1,Le=at;for(let Ee=at;Ee<st;Ee++){const O=Ee*q,ai=Math.round(f[O+5]);if(ai!==2&&!(ai===0&&Li(f,O,c,U))||ai===0&&f[O+11]>0&&f[O+6]<=0&&(xe||(xe=!0,te=vi("flat",S,P)),!te))continue;const Fe=Zi(Ee,v,c,rt,et,vt,_t,Qt,U);if(!(Fe<0)){if(Ee>Le&&oe(X,ce,Se,Le,Ee-Le)<0)return-1;if(Fe>0){let lt=null;for(let nt=0;nt<Fe;nt++){const It=nt*5,gi=Qt[It],Ai=Qt[It+1],Fi=Qt[It+2]-gi,si=Qt[It+3]-Ai;if(Fi>0&&si>0){const ft=Qt[It+4]===1&&te?te:X;if(ft!==lt){if(pe(ft,ce,Se)<0)return-1;lt=ft}K.setScissorRect(gi,Ai,Fi,si),K.draw(6,1,0,Ee)}}K.setScissorRect(_[0],_[1],_[2],_[3])}Le=Ee+1}}return st>Le&&oe(X,ce,Se,Le,st-Le)<0?-1:1},xi=++l.glassSlotsClock,Ji=(X,ce)=>{la.clear(),$=a,ee=n,S=o,_=X?[X[0],X[1],X[2],X[3]]:[0,0,m,s],l.cutOn=!!X,X&&(Xe[0]=X[0],Xe[1]=s-(X[1]+X[3]),Xe[2]=X[2],Xe[3]=X[3]);const Se=2/(c>0?c:1),at=X?[X[0]/c-Se,X[1]/c-Se,(X[0]+X[2])/c+Se,(X[1]+X[3])/c+Se]:null;D=null,Ye.fill(0),Oe.fill(0),Zt.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Kr(),Z=!0;const st=ce?{clearR:p,clearG:w,clearB:b,start:0,usedOpaqueFillClear:!1}:zl(f,v,m,s,c,p,w,b,E);if(ce){if(K?K.setScissorRect(_[0],_[1],_[2],_[3]):ae("load"),oe(L,t.standView,1,v,1,t.standOptBg)<0)return le(),-1}else ae("clear",{r:st.clearR,g:st.clearG,b:st.clearB,a:E});if(v===0)return 1;let rt=v;for(;rt>0&&Math.round(f[(rt-1)*q+5])===12;)rt--;Y&&!l.donorPlanReady&&$r(v,m/c,s/c,c);const et=Y&&v>0?l.donorOfBuf:null,vt=new Map,_t=new Set,te=[];let xe=0,Le=0,Ee=!1,O=st.start;const ai=!!(I&&C&&!P&&!Y&&!z&&!k&&!x&&C.format===o&&C.sc===c&&C.minFlat===U);let Kt=0;for(;O<v;){const Fe=f[O*q+20]|0,lt=Math.round(f[O*q+5]);if(lt===12){O++;continue}if(Zr(lt)&&(Le=0),lt===14){if(te.length>=ea){xe++,O++;continue}const M=O*q,J=Math.abs(f[M+7]),be=J<=0&&f[M+6]>.5;if(be&&O+1<v&&Math.round(f[M+q+5])===15){O+=2;continue}const[G,Pe,ie,fe]=Cs(f,M,J,c,m,s),Ae=ie-G,he=fe-Pe,Ue=s-(Pe+he);if(Ae<=0||he<=0||!be&&J<=0){te.push({px0:G,py0:Pe,pb0:Ue,w:Ae,h:he,sigma:be?-1:J,active:!1}),O++;continue}if(X&&te.length===0&&(ie+2<=X[0]||G>=X[0]+X[2]+2||fe+2<=X[1]||Pe>=X[1]+X[3]+2)){const Pt=Ga(f,O,v,!0);if(Pt>=0){!be&&(!r.blPy||Ae>r.blPyW||he>r.blPyH)&&Va(r,Ae,he,i),O=Pt+1;continue}}const Ve=te.length,ze={px0:G,py0:Pe,pb0:Ue,w:Ae,h:he,sigma:be?-1:J,active:!0};if(R&&!Ve&&!be&&J>0&&Number.isFinite(J)&&Ae>0&&he>0){const Pt=Ga(f,O,v);if(ze.bits=Rs(O,Pt),ze.bits&&to(r,ze,m,s,c)){ze.cachedLevel=r.blPyCache.k,te.push(ze),O=Pt;continue}}const Ke=ko(r,Ve,m,s,i);te.push(ze),le(),$=Ke.tex,ee=Ke.view,S="rgba8unorm",_=[G,Pe,Ae,he],l.cutOn=!0,Xe[0]=G,Xe[1]=Ue,Xe[2]=Ae,Xe[3]=he,ae("clear",{r:0,g:0,b:0,a:0}),O++;continue}if(lt===15){if(xe>0){xe--,O++;continue}if(te.length===0){O++;continue}const M=te.pop();if(!M.active){O++;continue}const J=te.length,be=M.sigma<0;let G=M.cachedLevel??0;if(M.cachedLevel===void 0){if(le(),!be){r.blPyCache=null,Va(r,M.w,M.h,i);const Ue=Hr(M.sigma*c,3,!1);G=Ue.k;const Ve=Ue.sg,ze=[M.w,0,0,0],Ke=[M.h,0,0,0];for(let Ie=1;Ie<=3;Ie++)ze[Ie]=ze[Ie-1]+1>>1,Ke[Ie]=Ke[Ie-1]+1>>1;const Pt=Nl(P),Je=Pt&&qi(Ve);if(Pt&&(G>=1||Ve>.3&&Je)){const Ie=t.blurCsPipes,Ct=e.beginComputePass();if(G===0){if($e(Ct,i,Ie.blurHv,r.blTex[J].view,m,s,M.px0,M.py0,M.w,M.h,r.blPy[0].view,M.w,M.h,Ve,null,0,0,0,0,0,0,0,0,1)<0)return Ct.end(),-1;Ct.end()}else{for(let tt=1;tt<=G;tt++){const Gi=tt===1?r.blTex[J].view:r.blPy[tt-1].view,Oi=tt===1?m:r.blPy[tt-1].w,dr=tt===1?s:r.blPy[tt-1].h,mr=tt===1?M.px0:0,Yt=tt===1?M.py0:0,Ht=tt===G&&Ve>.3&&Je?r.blPy[4]:r.blPy[tt],$t=tt===G&&!(Ve>.3)?1:0;if($e(Ct,i,Ie.down2,Gi,Oi,dr,mr,Yt,ze[tt-1],Ke[tt-1],Ht.view,ze[tt],Ke[tt],0,null,0,0,0,0,0,0,0,0,$t)<0)return Ct.end(),-1}if(Ve>.3){if(Je){if($e(Ct,i,Ie.blurHv,r.blPy[4].view,r.blPy[4].w,r.blPy[4].h,0,0,ze[G],Ke[G],r.blPy[G].view,ze[G],Ke[G],Ve,null,0,0,0,0,0,0,0,0,1)<0)return Ct.end(),-1;Ct.end()}else if(Ct.end(),De(e,i,r.blPy[G],ze[G],Ke[G],r.blPy[4],ze[G],Ke[G],2,Ve,1,0,!0)<0||De(e,i,r.blPy[4],ze[G],Ke[G],r.blPy[G],ze[G],Ke[G],2,Ve,0,1,!0)<0)return-1}else Ct.end()}}else{if(Fr(e,i,r.blTex[J].view,r.blPy[0].view,"rgba8unorm",M.w,M.h,M.px0,M.py0)<0)return-1;for(let Ie=1;Ie<=G;Ie++)if(De(e,i,r.blPy[Ie-1],ze[Ie-1],Ke[Ie-1],r.blPy[Ie],ze[Ie],Ke[Ie],1,0,0,0,!0)<0)return-1;if(Ve>.3&&(De(e,i,r.blPy[G],ze[G],Ke[G],r.blPy[4],ze[G],Ke[G],2,Ve,1,0,!0)<0||De(e,i,r.blPy[4],ze[G],Ke[G],r.blPy[G],ze[G],Ke[G],2,Ve,0,1,!0)<0))return-1}R&&M.bits&&r.blPy?.[G]?.view&&!t.lost&&(r.blPyCache={px0:M.px0,py0:M.py0,pb0:M.pb0,w:M.w,h:M.h,sigma:M.sigma,tw:m,th:s,sc:c,blPyW:r.blPyW,blPyH:r.blPyH,k:G,bits:M.bits.slice()})}let he=te.length-1;for(;he>=0&&!te[he].active;)he--;if(he>=0){const Ue=te[he];$=r.blTex[he].tex,ee=r.blTex[he].view,S="rgba8unorm",_=[Ue.px0,Ue.py0,Ue.w,Ue.h],l.cutOn=!0,Xe[0]=Ue.px0,Xe[1]=Ue.pb0,Xe[2]=Ue.w,Xe[3]=Ue.h}else $=a,ee=n,S=o,_=X?[X[0],X[1],X[2],X[3]]:[0,0,m,s],l.cutOn=!!X,X&&(Xe[0]=X[0],Xe[1]=s-(X[1]+X[3]),Xe[2]=X[2],Xe[3]=X[3])}const Pe=Rt(4,S,"premul",P);if(!Pe)return le(),0;const ie=new Float32Array(q);if(ie.set(f.subarray(O*q,(O+1)*q)),ie[0]=M.px0/c,ie[1]=M.py0/c,ie[2]=M.w/c,ie[3]=M.h/c,ie[4]=0,ie[5]=4,ie[6]=0,ie[7]=0,ie[8]=1,ie[9]=1,ie[10]=1,be)ie[12]=M.px0/m,ie[13]=M.py0/s,ie[14]=M.w/m,ie[15]=M.h/s;else{const he=1<<G,Ue=r.blPy[G].w,Ve=r.blPy[G].h;ie[12]=0,ie[13]=0,ie[14]=M.w/(he*Ue),ie[15]=M.h/(he*Ve)}ie[20]=ie[21]=ie[22]=ie[23]=0,ie.fill(0,32,40);const fe=v+1+i.compInsts.length;i.compInsts.push(ie);const Ae=be?r.blTex[J].view:r.blPy[G].view;if(oe(Pe,Ae,1,fe,1)<0)return le(),-1;O++;continue}if(lt===8){let M=Math.round(f[O*q+12]);M<0&&(M=0),O+1+M>v&&(M=v-O-1);const J=O*q;if(M<=0||f[J+11]<=.001||f[J+2]<=0||f[J+3]<=0){O+=1+M;continue}const be=Rt(8,S,"premul",P);if(!be)return le(),0;l.glassDrawn=!0;const G=Ri(),Pe=Math.max(f[J+7],0),ie=Math.max(f[J+14],0),fe=Pe*3+ie+4;let Ae=f[J],he=f[J+1],Ue=f[J]+f[J+2],Ve=f[J+1]+f[J+3],ze=1e9,Ke=1e9,Pt=-1e9,Je=-1e9,Gt=!1,Ie=!1;for(let it=O+1;it<O+1+M;it++){const Te=it*q,Re=Math.round(f[Te+5]);if(Re===12||f[Te+2]<=0||f[Te+3]<=0)continue;Re!==17&&f[Te+32]!==0&&(Gt=!0);const xt=Re===0&&f[Te+23]<-.5&&f[Te+21]===0&&f[Te+22]===0,pt=Re===2?Math.abs(f[Te+7])*3+(f[Te+20]<=-2.5?14:2):xt?f[Te+23]<=-2.5?14:9:1,hi=f[Te]-pt,Ei=f[Te+1]-pt,Ii=f[Te]+f[Te+2]+pt,Wi=f[Te+1]+f[Te+3]+pt;hi<Ae&&(Ae=hi),Ei<he&&(he=Ei),Ii>Ue&&(Ue=Ii),Wi>Ve&&(Ve=Wi),hi<ze&&(ze=hi),Ei<Ke&&(Ke=Ei),Ii>Pt&&(Pt=Ii),Wi>Je&&(Je=Wi),Ie=!0}if(!Ie){O+=1+M;continue}let Ct=f[J]-fe,tt=f[J+1]-fe,Gi=f[J]+f[J+2]+fe,Oi=f[J+1]+f[J+3]+fe;if(!Gt&&f[J+32]===0){const it=Pe*3+2;if(Ct=Math.max(Ct,ze-it),tt=Math.max(tt,Ke-it),Gi=Math.min(Gi,Pt+it),Oi=Math.min(Oi,Je+it),Gi<=Ct||Oi<=tt){O+=1+M;continue}}else Ct=Ae-fe,tt=he-fe,Gi=Ue+fe,Oi=Ve+fe;const dr=Math.floor(Ct*G)/G,mr=Math.floor(tt*G)/G,Yt=Math.min(Math.max(1,Math.ceil((Gi-dr)*G)),Math.max(pa(),2048)),Ht=Math.min(Math.max(1,Math.ceil((Oi-mr)*G)),Math.max(fa(),2048));if(at&&!te.length&&!ra(W||(W=sa(na(v))),O,at)){for(let it=O+1;it<=O+M;it++){const Te=it*q,Re=Math.round(f[Te+5]);if(Re===5||Re===6||Re===8||Re===9||Re===12||Re===14||Re===15)continue;const xt=f[Te+20]|0;xt>0&&(xt<=oi||xt>wt)&&!ci(xt)?.wgpuView&&(l.drewMissing=!0)}(!r.lensLv||Yt>r.lensW||Ht>r.lensH)&&Ba(r,Yt,Ht,i),O+=1+M;continue}Ba(r,Yt,Ht,i),le();const $t=e.beginRenderPass({colorAttachments:[{view:r.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});$t.setViewport(0,0,Yt,Ht,0,1),$t.setScissorRect(0,0,Yt,Ht);const Yo=Pr();let jt=O+1,ls=O+1+M,as=!0;for(;jt<ls;){const it=f[jt*q+20]|0,Te=Math.round(f[jt*q+5]);if(Te===5||Te===6||Te===8||Te===9||Te===12||Te===14||Te===15||it<0){jt++;continue}let Re=jt+1;const xt=Pi(f,jt*q,Te);for(;Re<ls&&(f[Re*q+20]|0)===it&&Math.round(f[Re*q+5])===Te&&Pi(f,Re*q,Te)===xt;)Re++;let pt=(Tr&1<<Te)!==0;if(pt){for(let Jt=jt;Jt<Re;Jt++)if(!zt(f,Jt*q,Te)){pt=!1;break}}const hi=Rt(Te,"rgba8unorm","premul",P,pt,xt);if(!hi){as=!1,jt=Re;continue}let Ei=t.standView,Ii=1,Wi=!1;if(it>0){const Jt=ci(it),Ql=cr(Jt,it<=oi&&Jt&&Jt.mips?Jt.mips:1,F);Ql?(Ei=Ql.view,Ii=Ql.mips):it>oi?(it>wt&&(l.drewMissing=!0),Wi=!0):l.drewMissing=!0}if(!Wi){const Jt=re(Yt/G,Ht/G,G,Ii,dr,mr);if(Jt<0)return $t.end(),-1;$t.setPipeline(hi),$t.setBindGroup(0,Yo,[Jt*t.uboStride]),$t.setBindGroup(1,Tl(Ei)),$t.setBindGroup(2,t.standOptBg),$t.draw(6,Re-jt,0,jt)}jt=Re}if($t.end(),!as)return 0;const ht=[Yt,Yt+1>>1,(Yt+1>>1)+1>>1],yt=[Ht,Ht+1>>1,(Ht+1>>1)+1>>1],ss=Pe*G;let{k:ke,sg:Xt}=Hr(ss,2,!0),bi=r.lensLv[0];if(ss>.25){const it=Nl(P),Te=it&&qi(Xt);if(it&&(ke>0||Xt>.3)){const Re=t.blurCsPipes,xt=e.beginComputePass();for(let pt=1;pt<=ke;pt++){const hi=pt===ke&&Xt>.3&&Te?r.lensLv[3]:r.lensLv[pt];if($e(xt,i,Re.down2,r.lensLv[pt-1].view,r.lensLv[pt-1].w,r.lensLv[pt-1].h,0,0,ht[pt-1],yt[pt-1],hi.view,ht[pt],yt[pt])<0)return xt.end(),-1}if(Xt>.3)if(Te){if(ke===0){if($e(xt,i,Re.blurHv,r.lensLv[0].view,r.lensLv[0].w,r.lensLv[0].h,0,0,ht[0],yt[0],r.lensLv[3].view,ht[0],yt[0],Xt)<0)return xt.end(),-1;bi=r.lensLv[3]}else{if($e(xt,i,Re.blurHv,r.lensLv[3].view,r.lensLv[3].w,r.lensLv[3].h,0,0,ht[ke],yt[ke],r.lensLv[ke].view,ht[ke],yt[ke],Xt)<0)return xt.end(),-1;bi=r.lensLv[ke]}xt.end()}else{if(xt.end(),De(e,i,r.lensLv[ke],ht[ke],yt[ke],r.lensLv[3],ht[ke],yt[ke],2,Xt,1,0)<0||De(e,i,r.lensLv[3],ht[ke],yt[ke],r.lensLv[ke],ht[ke],yt[ke],2,Xt,0,1)<0)return-1;bi=r.lensLv[ke]}else xt.end(),bi=r.lensLv[ke]}else{for(let Re=1;Re<=ke;Re++)if(De(e,i,r.lensLv[Re-1],ht[Re-1],yt[Re-1],r.lensLv[Re],ht[Re],yt[Re],1,0,0,0)<0)return-1;if(Xt>.3&&(De(e,i,r.lensLv[ke],ht[ke],yt[ke],r.lensLv[3],ht[ke],yt[ke],2,Xt,1,0)<0||De(e,i,r.lensLv[3],ht[ke],yt[ke],r.lensLv[ke],ht[ke],yt[ke],2,Xt,0,1)<0))return-1;bi=r.lensLv[ke]}}else ke=0,bi=r.lensLv[0];const Ho=D,$o=Float32Array.from(Ye),jo=Float32Array.from(Oe);D=bi.view;const Wr=bi.w,Nr=bi.h,Br=1<<ke;if(Ye[0]=G/Br/Wr,Ye[1]=G/Br/Nr,Ye[2]=-(dr*G)/Br/Wr,Ye[3]=-(mr*G)/Br/Nr,Oe[0]=.5/Wr,Oe[1]=.5/Nr,Oe[2]=(ht[ke]-.5)/Wr,Oe[3]=(yt[ke]-.5)/Nr,Z=!0,oe(be,t.standView,1,O,1)<0)return le(),-1;D=Ho,Ye.set($o),Oe.set(jo),Z=!0,O+=1+M;continue}const nt=lt===9;if(Fe<0){let M=O+1;for(;M<v&&(f[M*q+20]|0)===Fe;){const G=Math.round(f[M*q+5]);if(G===8||G===14||G===15||G!==lt)break;M++}const J=Fe!==Le;l.glassDrawn=!0;const be=J&&X&&!te.length&&Mi.get(O);if(be&&be.end===M&&!aa.has(Fe)&&zs(be.m,2)){Qr(O,null),Le=Fe,Ee=!1,O=M;continue}if(J){const G=Ss(O,M,v,et);if(!G)Qr(O,null),Ee=!1,Le=Fe;else{const Pe=[pa(),fa(),Ri(),p,w,b,E,R?1:0];let ie=ee===n?Ni.get(O):null,fe=ie||Os(O,v,rt,G,et);!ie&&fe&&(ie=$a(r,G,Pe,O));let Ae=!1,he=-1;if(ie)ie.lastFrame=xi,he=r.glassSlots.indexOf(ie);else{if(Ae=!0,le(),To(e,i,r,ee,S,m,s,G,P)<0)return-1;const ze=Lo(e,r,G,xi,_t,i);ie=ze.slot,he=ze.idx;const Ke=!l.cutOn||G.px0>=Xe[0]&&G.px0+G.w<=Xe[0]+Xe[2]&&G.pb0>=Xe[1]&&G.pb0+G.h<=Xe[1]+Xe[3];fe&&!l.drewMissing&&Ke&&(Po(ie,G,Pe,O),ie.valid||(fe=!1))}Qr(O,ie),D=Co(G,ie.view,ie.bw,ie.bh);const Ue=Ae&&(fe||!l.adSameAgain),Ve=vs(O,v,G,Ue,ie.tex,l.adCurDt,l.adFrameSerial,Ae&&!Ue,ie.valid?ie.key:null);if(Ve.length&&(le(),Mo(e,i,r,D,Ve,l.adCurDt)<0)||l.adMode>0&&zo(e,i,r,D,O,M,v,Ue,l.adCurDt,l.adFrameSerial,et,le)<0)return-1;Kr(),Z=!0,Ee=!0,Le=Fe,te.length===0&&he>=0&&aa.has(Fe)&&(_t.add(he),vt.set(Fe,{btView:D,map:Float32Array.from(Ye),uvc:Float32Array.from(Oe)}))}}if(Ee){if(te.length===0){const Pe=l.adCurMask;ms(O,M,Zt,l.adFrameSerial,J),l.adCurMask!==Pe&&(Z=!0)}const G=lt===6&&f[O*q+23]>0;if(lt===6&&!G){let Pe=O;for(;Pe<M;){const ie=Xr(Pe*q);let fe=Pe+1;for(;fe<M&&Xr(fe*q)===ie;)fe++;let Ae=(Tr&1<<ie)!==0;if(Ae){for(let Ue=Pe;Ue<fe;Ue++)if(!zt(f,Ue*q,ie,c)){Ae=!1;break}}const he=we(ie,Ae,Pe,fe-Pe,fe);if(he!==1)return le(),he;Pe=fe}}else{const Pe=G?1:M-O;let ie=(Tr&1<<lt)!==0;if(ie){for(let Ae=O;Ae<O+Pe;Ae++)if(!zt(f,Ae*q,lt,c)){ie=!1;break}}const fe=we(lt,ie,O,Pe,M);if(fe!==1)return le(),fe}}O=M;continue}const It=Fe===0&&lt===0&&l.fastRectOn?vi("rect",S,P):null,gi=Fe===0&&lt===1?vi("glyph",S,P):null,Ai=!!(It||Fe===0&&l.fastRectOn&&t.fastPipes.has("rect:"+S)),Fi=!!(gi||Fe===0&&t.fastPipes.has("glyph:"+S)),si=kt(-1,S,"premul",!1,!1);let ft=null;if(ai&&te.length===0&&S===o&&(l.fastRectOn&&t.fastPipes.has("rect:"+S))===C.fastRectReady&&t.fastPipes.has("glyph:"+S)===C.fastGlyphReady&&si===C.allowMulti){for(;Kt<I.length&&I[Kt].start<O;)Kt++;Kt<I.length&&I[Kt].start===O&&(ft=I[Kt++])}ft||(ft=ql(f,O,v,c,et,Ai,Fi,si,U)),ft.wantMulti&&!si&&l.firstFrameSubmitted&&He(-1,S,"premul",!1,!1,!1);const Qi=ft.end;let Me=O,ve=ft.end;if(ft.fastTag==="rect"){for(;Me<ve&&f[Me*q+11]===0;)Me++;if(Me===ve){O=Qi;continue}for(;f[(ve-1)*q+11]===0;)ve--}const qe=et?et[O]:0;if(at&&te.length===0&&!nt&&lt!==17&&(Fe===0||Fe>oi&&Fe<=wt||ci(Fe)?.wgpuView)){const M=W||(W=sa(na(v)));let J=!1;for(let be=Me;be<ve;be++)if(ra(M,be,at)){J=!0;break}if(!J){O=Qi;continue}}let _e=!1,Ft=null,Ne=null,gt=null;if(qe<0){const M=vt.get(qe);M&&(Ft=D,Ne=Float32Array.from(Ye),gt=Float32Array.from(Oe),D=M.btView,Ye.set(M.map),Oe.set(M.uvc),Z=!0,_e=!0)}const Ut=()=>{_e&&(D=Ft,Ye.set(Ne),Oe.set(gt),Z=!0)},Lt=nt?"destout":"premul";let Dt=null;if(ft.fastTag==="rect")Dt=It;else if(ft.fastTag==="glyph")Dt=gi;else{let M=ft.pipeKind;Fe===0&&!ft.multi&&!ft.runCore&&!nt&&si&&di(f,O*q,M)&&!kt(M,S,Lt,!1,!1)&&(l.firstFrameSubmitted&&He(M,S,Lt,!1,!1,!1),M=-1);let J=!nt&&ft.allShort;M===-1&&J&&!kt(-1,S,Lt,!0,!1)&&(l.firstFrameSubmitted&&He(-1,S,Lt,!1,!0,!1),J=!1),Dt=Rt(M,S,Lt,P,J,ft.runCore)}if(!Dt)return Ut(),le(),0;let ni=t.standView,Be=1,We=!1;if(!nt&&Fe>0){const M=ci(Fe),J=cr(M,Fe<=oi&&M&&M.mips?M.mips:1,F);J?(ni=J.view,Be=J.mips):Fe>oi?(Fe>wt&&(l.drewMissing=!0),We=!0):l.drewMissing=!0}if(!We&&(l.stripsOn&&Fe===0&&!nt&&ft.bandableCount>0?ut(Dt,ni,Be,Me,ve):oe(Dt,ni,Be,Me,ve-Me))<0)return Ut(),le(),-1;Ut(),O=Qi}return ee!==n&&le(),1};if(!g){if(Ki()&&!Y&&!z&&!k&&!x&&!P){$=a,ee=n,S=o,_=[0,0,m,s],l.cutOn=!1,D=null,Ye.fill(0),Oe.fill(0),Zt.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,Kr(),Z=!0;const ce=zl(f,v,m,s,c,p,w,b,E);let Se=ce.start;const at=Se,st=l.fastRectOn?vi("rect",S,!1):null,rt=vi("glyph",S,!1),et=!!st,vt=!!rt,_t=kt(-1,S,"premul",!1,!1),te=!!(I&&C&&C.format===S&&C.sc===c&&C.fastRectReady===et&&C.fastGlyphReady===vt&&C.allowMulti===_t&&C.minFlat===U);let xe=0;const Le=[],Ee=[],O=[];let ai=null,Kt=0,Fe=0,lt=!0,nt=!1;const It=m/c,gi=s/c;let Ai=null,Fi=!1;const si=(Me,ve)=>{for(let qe=Me;qe<ve;qe++){const _e=qe*q,Ft=Math.round(f[_e+5]);if(Ft!==2&&!(Ft===0&&Li(f,_e,c,U)))continue;if(Ft===0&&f[_e+11]>0&&f[_e+6]<=0){if(Fi||(Fi=!0,Ai=vi("flat",S,!1)),Zi(qe,v,c,0,0,m,s,Qt,U)>=0){if(Ai)return!0;nt=!0}}else if(Zi(qe,v,c,0,0,m,s,Qt,U)>=0)return!0}return!1};for(;Se<v;){const Me=f[Se*q+20]|0,ve=Math.round(f[Se*q+5]);if(ve===12){Se++;continue}const qe=ve===9;Me===0&&ve===0&&l.fastRectOn&&!et&&(nt=!0),Me===0&&ve===1&&!vt&&(nt=!0);let _e=null;if(te){for(;xe<I.length&&I[xe].start<Se;)xe++;xe<I.length&&I[xe].start===Se&&(_e=I[xe++])}_e||(_e=ql(f,Se,v,c,null,et,vt,_t,U)),_e.wantMulti&&!_t&&(nt=!0,l.firstFrameSubmitted&&He(-1,S,"premul",!1,!1,!1)),_e.multi&&(l.fastRectOn&&!et||!vt)&&(nt=!0);const Ft=_e.end;let Ne=Se,gt=_e.end;if(_e.fastTag==="rect"){for(;Ne<gt&&f[Ne*q+11]===0;)Ne++;if(Ne===gt){Se=Ft;continue}for(;f[(gt-1)*q+11]===0;)gt--}const Ut=qe?"destout":"premul";let Lt=null,Dt=_e.pipeKind,ni=!1;if(_e.fastTag==="rect")Lt=st;else if(_e.fastTag==="glyph")Lt=rt;else{let J=_e.pipeKind;Me===0&&!_e.multi&&!_e.runCore&&!qe&&_t&&di(f,Se*q,J)&&!kt(J,S,Ut,!1,!1)&&(nt=!0,l.firstFrameSubmitted&&He(J,S,Ut,!1,!1,!1),J=-1);let be=!qe&&_e.allShort;J===-1&&be&&!kt(-1,S,Ut,!0,!1)?(nt=!0,l.firstFrameSubmitted&&He(-1,S,Ut,!1,!0,!1),be=!1):be&&!kt(J,S,Ut,!0,_e.runCore)&&(nt=!0),Dt=J,ni=be,Lt=Rt(J,S,Ut,!1,be,_e.runCore)}if(!Lt)return 0;let Be=t.standView,We=1,M=!1;if(!qe&&Me>0){const J=ci(Me),be=cr(J,Me<=oi&&J&&J.mips?J.mips:1,F);ai||(ai=new Set),ai.has(Me)||(ai.add(Me),O.push({tid:Me,view:be?be.view:null,mips:be?be.mips:0})),be?(Be=be.view,We=be.mips):Me>oi?(Me>wt&&(l.drewMissing=!0),M=!0):l.drewMissing=!0}if(!M){const J=gt-Ne,be=J>=er&&!qe&&!_e.runCore&&(_e.fastTag==="rect"||_e.fastTag==="glyph"||ji(Dt));let G=!1;if(be){const Pe=mo(!1),ie=_e.fastTag?vo(_e.fastTag,S):_o(Dt,S,Ut,ni);if(Pe&&ie){let fe=Ne,Ae=!0;for(;fe<gt;){const he=Math.min(js,gt-fe),Ue=he+il-1>>>8,Ve=Bl(Kt+he,Fe+Ue,i.cullCursor+1);if(Ve===0){Ae=!1;break}Ve===2&&(i.grew=!0);const ze=i.cullCursor++,Ke=Fe,Pt=Kt;Fe+=Ue,Kt+=he;const Je=ze*t.cullUboFloats,Gt=t.cullUboU32,Ie=t.cullUboCpu;Gt[Je+0]=fe>>>0,Gt[Je+1]=he>>>0,Gt[Je+2]=Ue>>>0,Gt[Je+3]=Pt>>>0,Gt[Je+4]=ze>>>0,Gt[Je+5]=Ke>>>0,Ie[Je+6]=It,Ie[Je+7]=gi,Ie[Je+8]=c,Ie[Je+9]=0,Ie[Je+10]=0,Ie[Je+11]=It,Ie[Je+12]=gi,Gt[Je+13]=0,Gt[Je+14]=0,Gt[Je+15]=0,Ee.push({uboSlot:ze,wgCount:Ue}),Le.push({pipe:ie,imgView:Be,mips:We,start:0,count:0,indirectOff:ze*16,cullBase:Pt,bandable:!1,uboSlot:-1}),fe+=he}if(!Ae&&fe<gt){const he=l.stripsOn&&Me===0&&!qe&&_e.bandableCount>0&&si(fe,gt);he&&(lt=!1),Le.push({pipe:Lt,imgView:Be,mips:We,start:fe,count:gt-fe,indirectOff:-1,cullBase:0,bandable:he,uboSlot:-1})}G=!0}else{const fe=_e.fastTag?`fast:${_e.fastTag}:${S}`:`basic:${Dt}:${S}:${Ut}:${ni?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(fe)&&(nt=!0)}}if(!G){const Pe=l.stripsOn&&Me===0&&!qe&&_e.bandableCount>0&&si(Ne,gt);Pe&&(lt=!1),Le.push({pipe:Lt,imgView:Be,mips:We,start:Ne,count:J,indirectOff:-1,cullBase:0,bandable:Pe,uboSlot:-1})}}Se=Ft}if(i.grew)return r&&(r.solidBundle=null),1;if(Ee.length>0){const Me=Ia(),ve=e.beginComputePass();ve.setPipeline(t.cullCsPipes.count);for(let qe=0;qe<Ee.length;qe++){const _e=Ee[qe];ve.setBindGroup(0,Me,[_e.uboSlot*t.cullUboStride]),ve.dispatchWorkgroups(_e.wgCount,1,1)}ve.setPipeline(t.cullCsPipes.scan);for(let qe=0;qe<Ee.length;qe++){const _e=Ee[qe];ve.setBindGroup(0,Me,[_e.uboSlot*t.cullUboStride]),ve.dispatchWorkgroups(1,1,1)}ve.setPipeline(t.cullCsPipes.scatter);for(let qe=0;qe<Ee.length;qe++){const _e=Ee[qe];ve.setBindGroup(0,Me,[_e.uboSlot*t.cullUboStride]),ve.dispatchWorkgroups(_e.wgCount,1,1)}ve.end()}if(Le.length===0)return r&&(r.solidBundle=null),ae("clear",{r:ce.clearR,g:ce.clearG,b:ce.clearB,a:E}),le(),1;if(lt&&r&&r.firstValidated&&!h&&typeof d.createRenderBundleEncoder=="function"){let Me=-1,ve=-1,qe=-1;for(let Be=0;Be<Le.length;Be++){const We=Le[Be];if(qe<0||We.mips!==Me||We.cullBase!==ve){if(qe=re(It,gi,c,We.mips,0,0,We.cullBase),qe<0)return r.solidBundle=null,-1;Me=We.mips,ve=We.cullBase}We.uboSlot=qe}if(i.grew)return r.solidBundle=null,1;const _e=t.cullIdxBuf||t.cullDummyIdxBuf,Ft=V(),Ne=r.solidBundle;let gt=!!(Ne&&Ne.fmt===o&&Ne.gen===t.gen&&Ne.instBuf===t.instBuf&&Ne.uboBuf===t.uboBuf&&Ne.atlasView===t.atlasView&&Ne.cullIdxBuf===_e&&Ne.indirectBuf===t.indirectBuf&&Ne.optBg===Ft&&Ne.W===m&&Ne.Hh===s&&Ne.sc===c&&Ne.ops.length===Le.length);if(gt)for(let Be=0;Be<Le.length;Be++){const We=Ne.ops[Be],M=Le[Be];if(We.pipe!==M.pipe||We.imgView!==M.imgView||We.mips!==M.mips||We.start!==M.start||We.count!==M.count||We.indirectOff!==M.indirectOff||We.uboSlot!==M.uboSlot||We.cullBase!==M.cullBase){gt=!1;break}}const Ut=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!nt&&l.gadN===0),Lt=i.uboCursor,Dt=i.cullCursor,ni=Be=>{const We=Lt*t.uboFloats,M=We>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,We).slice():null,J=Dt*t.cullUboFloats,be=J>0&&t.cullUboU32?t.cullUboU32.slice(0,J):null;return{bundle:Be,fmt:o,gen:t.gen,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:_e,indirectBuf:t.indirectBuf,cullUboBuf:Ee.length>0?t.cullUboBuf:null,wgCountsBuf:Ee.length>0?t.wgCountsBuf:null,wgOffsetsBuf:Ee.length>0?t.wgOffsetsBuf:null,optBg:Ft,W:m,Hh:s,sc:c,n:v,cssW:l.cssW,cssH:l.cssH,r:p,g:w,b,clearR:ce.clearR,clearG:ce.clearG,clearB:ce.clearB,usedOpaqueFillClear:ce.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:at,stripsOn:l.stripsOn,minFlat:U,fastRectOn:l.fastRectOn,fastRectReady:et,fastGlyphReady:vt,flatReady:t.fastPipes.has("flat:"+S),allowMulti:_t,cullCsReady:t.cullCsReady,fullyUpgraded:Ut,cullJobs:Ee,cullCount:Dt,cullUboSnapshot:be,uboCount:Lt,uboSnapshot:M,usedTids:O,ops:Le}};if(gt)r.solidBundle=ni(Ne.bundle);else{const Be=d.createRenderBundleEncoder({colorFormats:[o]}),We=Pr();let M=null,J=null,be=-1,G=!1;for(let ie=0;ie<Le.length;ie++){const fe=Le[ie];fe.pipe!==M&&(Be.setPipeline(fe.pipe),M=fe.pipe),fe.uboSlot!==be&&(Be.setBindGroup(0,We,[fe.uboSlot*t.uboStride]),be=fe.uboSlot);const Ae=fe.imgView||t.standView;Ae!==J&&(Be.setBindGroup(1,Tl(Ae)),J=Ae),G||(Be.setBindGroup(2,Ft),G=!0),fe.indirectOff>=0?Be.drawIndirect(t.indirectBuf,fe.indirectOff):Be.draw(6,fe.count,0,fe.start)}const Pe=Be.finish();r.solidBundle=ni(Pe)}return ae("clear",{r:ce.clearR,g:ce.clearG,b:ce.clearB,a:E}),K.executeBundles([r.solidBundle.bundle]),le(),1}r&&(r.solidBundle=null);const Qi=V();ae("clear",{r:ce.clearR,g:ce.clearG,b:ce.clearB,a:E});for(let Me=0;Me<Le.length;Me++){const ve=Le[Me];if(ve.indirectOff>=0){if(pe(ve.pipe,ve.imgView,ve.mips,Qi,ve.cullBase)<0)return le(),-1;K.drawIndirect(t.indirectBuf,ve.indirectOff)}else if(ve.bandable){if(ut(ve.pipe,ve.imgView,ve.mips,ve.start,ve.start+ve.count)<0)return le(),-1}else if(oe(ve.pipe,ve.imgView,ve.mips,ve.start,ve.count,Qi)<0)return le(),-1}return le(),1}r&&(r.solidBundle=null);const X=Ji(null,!1);return le(),X}if(r&&(r.solidBundle=null),g.length>0)for(const X of g){const ce=Ji(X,!0);if(ce!==1)return le(),ce}return le(),1}function Gr(e,i,r,a,n,o){return ei(0,()=>Nt(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?Es.present(i,r,a,n,o):"fallback"}function Ro(e,i,r){let a=-1;const n=Mr(),o=l.fastRectOn?vi("rect",r,!1):null,m=vi("glyph",r,!1),s=l.fastRectOn&&r!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:o,c=r!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:m,f=kt(-1,r,"premul",!1,!1);let v=!!(o||Rt(0,r,"premul",!1,!1,!1)),p=0,w=0,b=0,g=0,E=0,P=0,Y=0,F=!1,z=!1,k=!1;const h=[];let x=!0,I=0,C=0,R=-1,L=0,U=0,re=o?0:1,W=0,$=0,ee=0,S=0,_=0,D=0,K=0;const ue=(A,j,H,se,Z=!1)=>{ji(A)||(Z=!0);const le=1<<(A===-1?30:A),ae=j?"rgba8unorm":r;if(se){if(j)if(Z){if((K&le)!==0)return;K|=le}else{if((_&le)!==0)return;_|=le}else if(Z){if((ee&le)!==0)return;ee|=le}else{if((W&le)!==0)return;W|=le}if(kt(A,ae,H,!0,Z))return;l.firstFrameSubmitted&&He(A,ae,H,!1,!0,Z),ue(A,j,H,!1,Z);return}if(j)if(Z){if((D&le)!==0)return;D|=le}else{if((S&le)!==0)return;S|=le}else if(Z){if(($&le)!==0)return;$|=le}else{if((re&le)!==0)return;re|=le}Rt(A,ae,H,!1,!1,Z)||(v=!1)},ye=(A,j,H)=>{if(Kl())ue(A,j,"premul",H,!0);else{const se=j?"rgba8unorm":r;Wa(A,se,!1,H),kt(A,se,"premul",!1,!0)||(b++,ue(0,j,"premul",!1))}};for(let A=0;A<i;){const j=A*q,H=Math.round(e[j+5]);if(H===12){A++;continue}if(H<0||H>21||!al.has(H)){a=H;break}const se=e[j+20]|0;se<0?(F=!0,se!==C&&(w++,C=se)):Zr(H)&&(C=0);const Z=I>0;if(H===14){F=!0,z=!0,R=-1;const oe=Math.abs(e[j+7]),we=oe<=0&&e[j+6]>.5;I<ea&&(we||oe>0)&&I++,A++;continue}if(H===15){F=!0,z=!0,R=-1,p++,I>0&&I--,ue(4,I>0,"premul",!1),A++;continue}if(H===8){F=!0,R=-1,g++,E++,ue(8,Z,"premul",!1);let oe=Math.round(e[j+12]);oe<0&&(oe=0),A+1+oe>i&&(oe=i-A-1);let we=-1,ut=0,xi=!1;for(let Ji=A+1;Ji<A+1+oe;Ji++){const X=Ji*q,ce=Math.round(e[X+5]);if(ce===12){we=-1,ut=0,xi=!1;continue}if(ce<0||ce>21||!al.has(ce)){a=ce;break}const Se=e[X+20]|0;if(ce===5||ce===6||ce===8||ce===9||ce===14||ce===15||Se<0){we=-1,ut=0,xi=!1;continue}const at=Pi(e,X,ce);(ce!==we||Se!==ut||at!==xi)&&(E++,we=ce,ut=Se,xi=at),(ce===7||ce===2)&&e[X+23]<0&&e[X+6]!==0&&(k=!0),ue(ce,!0,"premul",zt(e,X,ce,l.dpr),at)}if(a>=0)break;A+=1+oe;continue}if((H===5||H===6)&&(F=!0),se<0){if((H===7||H===2)&&e[j+23]<0&&e[j+6]!==0&&(k=!0),H===6&&e[j+23]<=0){const oe=Xr(j);(oe!==R||se!==L)&&(E++,R=oe,L=se,U=0),ye(oe,Z,zt(e,j,oe,l.dpr))}else(H!==R||se!==L)&&(E++,R=H,L=se,U=0),H===5||H===6?ye(H,Z,zt(e,j,H,l.dpr)):ue(H,Z,H===9?"destout":"premul",H!==9&&zt(e,j,H,l.dpr),!0);A++;continue}R=-1,L=0,U=0;const le=!!(Z?s:o),ae=!!(Z?c:m),Q=Z?"rgba8unorm":r,V=Z?kt(-1,Q,"premul",!1,!1):f,pe=ql(e,A,i,l.dpr,null,le,ae,V,n);if(pe.wantMulti&&!V&&l.firstFrameSubmitted&&He(-1,Q,"premul",!1,!1,!1),E++,P+=pe.bandableCount,!pe.multi)for(let oe=A;oe<pe.end;oe++){const we=oe*q;e[we+23]<0&&(Y++,(H===7||H===2)&&e[we+6]!==0&&(k=!0))}if(x&&(F||z||g>0||k||Z?x=!1:h.push(pe)),!pe.fastTag){const oe=pe.pipeKind===9?"destout":"premul";let we=pe.pipeKind;se===0&&!pe.multi&&!pe.runCore&&we!==9&&V&&di(e,A*q,we)&&!kt(we,Q,oe,!1,!1)&&(l.firstFrameSubmitted&&He(we,Q,oe,!1,!1,!1),we=-1);let ut=we!==9&&pe.allShort;we===-1&&ut&&!kt(-1,Q,oe,!0,!1)&&(l.firstFrameSubmitted&&He(-1,Q,oe,!1,!0,!1),ut=!1),ue(we,Z,oe,ut,pe.runCore)}A=pe.end}const ne=x&&!F&&!z&&g===0&&!k&&a<0;return{unsupKind:a,ready:v,blurPops:p,glassCaptures:w,glassFills:b,lensCount:g,runCount:E,bandable:P,adaptiveNonGlass:Y,hasGlass:F,hasBlurLayer:z,hasLens:g>0,hasVeil:k,runs:ne?h:null,runsMeta:ne?{format:r,sc:l.dpr,fastRectReady:!!o,fastGlyphReady:!!m,allowMulti:f,minFlat:n}:null}}function Xa(e,i,r){let a=t.uboShadowValid&&t.uboShadowWin===r&&t.uboShadowLen===i&&t.uboShadowU32&&t.uboShadowU32.length>=i;if(a){const n=t.uboShadowU32;for(let o=0;o<i;o++)if(e[o]!==n[o]){a=!1;break}}a||((!t.uboShadowU32||t.uboShadowU32.length<i)&&(t.uboShadowU32=new Uint32Array(Math.max(i,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=i,t.uboShadowWin=r,t.uboShadowValid=!0,de.writeBuffer(t.uboBuf,0,e,0,i))}function Ja(e,i,r){let a=t.cullUboShadowValid&&t.cullUboShadowWin===r&&t.cullUboShadowLen===i&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=i;if(a){const n=t.cullUboShadowU32;for(let o=0;o<i;o++)if(e[o]!==n[o]){a=!1;break}}a||((!t.cullUboShadowU32||t.cullUboShadowU32.length<i)&&(t.cullUboShadowU32=new Uint32Array(Math.max(i,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=i,t.cullUboShadowWin=r,t.cullUboShadowValid=!0,de.writeBuffer(t.cullUboBuf,0,e,0,i))}function Uo(e,i,r,a,n,o,m,s){if(o||!Ki()||!(i>0))return null;const c=en(e),f=c==="Float32Array"&&(e.byteOffset&3)===0,v=c==="Float64Array";if(!f&&!v)return null;const p=i*q,w=p+q;if(e.length<p)return null;const b=l.wgpuWin,g=b&&b.solidBundle;if(!g||!g.fullyUpgraded||g.n!==i||g.fmt!==T||g.gen!==t.gen||g.W!==m||g.Hh!==s||g.sc!==l.dpr)return null;const E=t.cullIdxBuf||t.cullDummyIdxBuf;if(g.instBuf!==t.instBuf||g.uboBuf!==t.uboBuf||g.atlasView!==t.atlasView||g.cullIdxBuf!==E||g.indirectBuf!==t.indirectBuf)return null;const P=Mr();if(g.stripsOn!==l.stripsOn||g.minFlat!==P||g.fastRectOn!==l.fastRectOn||g.glassLightAngle!==l.glassLightAngle)return null;const Y=!!(l.fastRectOn&&t.fastPipes.has("rect:"+T)),F=t.fastPipes.has("glyph:"+T),z=t.fastPipes.has("flat:"+T),k=kt(-1,T,"premul",!1,!1);if(g.fastRectReady!==Y||g.fastGlyphReady!==F||g.flatReady!==z||g.allowMulti!==k||g.cullCsReady!==t.cullCsReady||g.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||g.cullUboBuf!==t.cullUboBuf||g.wgCountsBuf!==t.wgCountsBuf||g.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const h=!b.firstValidated||b.validatedW!==m||b.validatedH!==s;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||tl.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||h||!t.instShadowValid||t.instShadowWin!==b||t.instShadowN!==i||!l.lastKept||l.lastN!==i||l.f32.length<w||!t.instShadowU32||t.instShadowU32.length<w||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||g.optBg!==Oa(b,null))return null;if(g.usedTids.length>0)for(let _=0;_<g.usedTids.length;_++){const D=g.usedTids[_],K=ci(D.tid),ue=cr(K,D.tid<=oi&&K&&K.mips?K.mips:1,null),ye=ue?ue.view:null,ne=ue?ue.mips:0;if(ye!==D.view||ne!==D.mips)return null}let x,I;if(f){const _=new Int32Array(e.buffer,e.byteOffset,p);x=Dl(_,t.instShadowI32,p),I=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,p),0);const _=new Int32Array(l.f32.buffer,l.f32.byteOffset,p);x=Dl(_,t.instShadowI32,p),I=l.f32}const C=!Object.is(r,l.lastR)||!Object.is(a,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,g.cssW)||!Object.is(l.cssH,g.cssH),R=x.first<p,L=R?x.first/q|0:0,U=R?x.last/q|0:-1,re=R?U-L+1:0;let W=!0,$=g.clearR,ee=g.clearG,S=g.clearB;if(r!==g.r||a!==g.g||n!==g.b||R&&L<=g.firstClearSkipped){const _=zl(I,i,m,s,l.dpr,r,a,n,1);_.start!==g.firstClearSkipped||_.usedOpaqueFillClear!==g.usedOpaqueFillClear||_.usedOpaqueFillClear&&(_.clearR!==g.clearR||_.clearG!==g.clearG||_.clearB!==g.clearB)?W=!1:($=_.clearR,ee=_.clearG,S=_.clearB)}if(W&&re>Math.min(Zs,i)&&(W=!1),W&&R){const _=t.instShadowF32;if(l.stripsOn&&L>g.firstClearSkipped){const K=L-1,ue=K*q;(_[ue+20]|0)===0&&Math.round(_[ue+5])===2&&zr(_,K,i,l.dpr,m,s,P,g.flatReady)!==zr(I,K,i,l.dpr,m,s,P,z)&&(W=!1)}const D=L<g.firstClearSkipped?g.firstClearSkipped:L;for(let K=D;W&&K<=U;K++)if(!io(_,I,K,i,l.dpr,m,s,g,P,z)){W=!1;break}}if(!W)return{status:null,copiedF32:v,diff:x,sentinelDirty:C};try{const D=b.ctx.getCurrentTexture().createView(),K=d.createCommandEncoder();if(g.cullJobs.length>0){const ne=Ia(),A=K.beginComputePass();A.setPipeline(t.cullCsPipes.count);for(let j=0;j<g.cullJobs.length;j++){const H=g.cullJobs[j];A.setBindGroup(0,ne,[H.uboSlot*t.cullUboStride]),A.dispatchWorkgroups(H.wgCount,1,1)}A.setPipeline(t.cullCsPipes.scan);for(let j=0;j<g.cullJobs.length;j++){const H=g.cullJobs[j];A.setBindGroup(0,ne,[H.uboSlot*t.cullUboStride]),A.dispatchWorkgroups(1,1,1)}A.setPipeline(t.cullCsPipes.scatter);for(let j=0;j<g.cullJobs.length;j++){const H=g.cullJobs[j];A.setBindGroup(0,ne,[H.uboSlot*t.cullUboStride]),A.dispatchWorkgroups(H.wgCount,1,1)}A.end()}const ue=K.beginRenderPass({colorAttachments:[{view:D,loadOp:"clear",storeOp:"store",clearValue:{r:$,g:ee,b:S,a:1}}]});ue.setViewport(0,0,m,s,0,1),ue.setScissorRect(0,0,m,s),ue.executeBundles([g.bundle]),ue.end();const ye=K.finish();if(t.instShadowF32Gen=-1,R){const ne=x.first,A=x.last,j=A+1-ne;f&&l.f32.set(e.subarray(ne,A+1),ne);const H=new Uint32Array(I.buffer,I.byteOffset,p);j*10<w*6?(t.instShadowU32.set(H.subarray(ne,A+1),ne),de.writeBuffer(t.instBuf,ne*4,H,ne,j)):(t.instShadowU32.set(H,0),de.writeBuffer(t.instBuf,0,H,0,p))}if(C){l.f32.fill(0,p,p+q),l.f32[p]=-16,l.f32[p+1]=-16,l.f32[p+2]=l.cssW+32,l.f32[p+3]=l.cssH+32,l.f32[p+8]=r,l.f32[p+9]=a,l.f32[p+10]=n,l.f32[p+11]=1,l.f32[p+16]=-1e9,l.f32[p+17]=-1e9,l.f32[p+18]=1e9,l.f32[p+19]=1e9;const ne=new Uint32Array(l.f32.buffer,l.f32.byteOffset+p*4,q);t.instShadowU32.set(ne,p),de.writeBuffer(t.instBuf,p*4,ne,0,q),g.r=r,g.g=a,g.b=n,g.clearR=$,g.clearG=ee,g.clearB=S,g.cssW=l.cssW,g.cssH=l.cssH}g.uboCount>0&&g.uboSnapshot&&Xa(g.uboSnapshot,g.uboCount*t.uboFloats,b),g.cullCount>0&&g.cullUboSnapshot&&t.cullUboBuf&&Ja(g.cullUboSnapshot,g.cullCount*t.cullUboFloats,b),de.submit([ye])}catch(_){return Yi(t),Hi(t),$i(t),b.solidBundle=null,me.log("invar webgpu present error: "+_),{status:Gr("wgpu-present-error",e,i,r,a,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=i,l.lastR=r,l.lastG=a,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=Yr(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=m,l.curH=s,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,ia(!0,l.adFrameSerial),b.swapOk=!0,b.swapW=m,b.swapH=s,b.swapDpr=l.dpr,b.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),b.validatedW=m,b.validatedH=s,b.firstValidated=!0,l.firstFrameSubmitted&&Gl(),jr(),{status:"presented"}}function Qa(e,i){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===i&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===i&&l.wgpuWin.swapDpr===l.dpr}function Za(e){return e&&!l.adSettling&&!l.videoPending()&&el<0&&!l.rendering&&l.refFrameName===null}function Do(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing||Yl(l.wgpuWin))return!1;const e=l.canvas.width|0,i=l.canvas.height|0,r=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=r&&i<=r&&Za(Qa(e,i))}function jl(e,i,r,a,n,o,m=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";Rl();const s=l.canvas.width|0,c=l.canvas.height|0;if(!(s>0&&c>0))return"deferred";const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(s>f||c>f)return Gr("wgpu-canvas-oversized:"+s+"x"+c,i,r,a,n,o);const v=Qa(s,c),p=Yl(l.wgpuWin);let w=null;if(e){if(!l.lastKept)return"deferred";r=l.lastN,a=l.lastR,n=l.lastG,o=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,!p&&Za(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,Yr(),ws(),"quiet";const b=p?null:Uo(i,r,a,n,o,m,s,c);if(b&&b.status!==null)return b.status;const g=r*q;if(t.instShadowF32Gen=-1,b)!b.copiedF32&&b.diff.first<g&&((b.diff.last+1-b.diff.first)*10<g*6?l.f32.set(i.subarray(b.diff.first,b.diff.last+1),b.diff.first):l.f32.set(i.subarray(0,g),0)),w={first:b.diff.first,last:b.diff.last,sentinelDirty:b.sentinelDirty};else if(l.f32.length<g+q&&(l.f32=new Float32Array(g*2+q)),typeof i.subarray=="function")l.f32.set(i.subarray(0,g),0);else for(let E=0;E<g;E++)l.f32[E]=i[E];l.f32Gen++,l.f32.fill(0,g,g+q),l.f32[g]=-16,l.f32[g+1]=-16,l.f32[g+2]=l.cssW+32,l.f32[g+3]=l.cssH+32,l.f32[g+8]=a,l.f32[g+9]=n,l.f32[g+10]=o,l.f32[g+11]=1,l.f32[g+16]=-1e9,l.f32[g+17]=-1e9,l.f32[g+18]=1e9,l.f32[g+19]=1e9,l.lastN=r,l.lastR=a,l.lastG=n,l.lastB=o,l.lastKept=!0}if(p){l.dirtyWhole=!0,Vi(),l.wgpuWin.blPyCache=null;for(const b of l.adSlots)b.overFills&&(b.overFills=b.active=!1,b.settleLeft=0);for(const b of l.veil.slots)b.overFills&&(b.overFills=!1,b.isNew=!0)}return Bs(r,()=>qo(e,i,r,a,n,o,m,s,c,v,w))}function qo(e,i,r,a,n,o,m,s,c,f,v=null){Rl();const p=Ro(l.f32,r,T);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(p.unsupKind>=0)return Gr("wgpu-unsupported-kind:"+p.unsupKind,i,r,a,n,o);if(!p.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=Yr(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,tl.size!==0&&(v=null),p.hasVeil&&(ma(r,l.adFrameSerial),v=null);let w=l.shiftHas;l.shiftHas=!1;const b=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===s&&l.wgpuWin.cv.h===c&&l.wgpuWin.cvDpr===l.dpr),g=!l.dirtyTold||l.dirtyWhole||l.missing,E=g||!b;E&&(w=!1),w&&(!b||da())&&(w=!1,l.dirtyWhole=!0);const P=!E&&!l.dirtyWhole&&l.adSettling,Y=l.dirty.length,F=P?[]:null;if(P){for(let S=0;S<Wt;S++){const _=l.adSlots[S];_.active&&_.settleLeft>0&&l.dirty.push([_.cx-_.hx-4,_.cy-_.hy-4,_.hx*2+8,_.hy*2+8])}for(const S of l.veil.slots)S.who!==0&&S.settleLeft>0&&l.dirty.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}const z=E||l.dirtyWhole,h=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==s||l.wgpuWin.validatedH!==c)&&typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";let x=!1;const I=t.gen,C=l.wgpuWin,R=l.winActive,L=!m&&z&&g&&!w&&!l.rendering&&l.refFrameName===null&&!p.hasGlass;let U=null,re=z,W=null;const $=p.hasGlass||p.hasVeil?{adCur:C.adCur||0,veilCur:C.veilCur||0,adSlots:l.adSlots.map(S=>({...S})),veilSlots:l.veil.slots.map(S=>({...S}))}:null,ee=()=>{if($){C.adTex&&(C.adCur=$.adCur),C.veilTex&&(C.veilCur=$.veilCur);for(let S=0;S<l.adSlots.length;S++)Object.assign(l.adSlots[S],$.adSlots[S]);for(let S=0;S<l.veil.slots.length;S++)Object.assign(l.veil.slots[S],$.veilSlots[S])}};try{h&&(d.pushErrorScope("validation"),d.pushErrorScope("out-of-memory"),d.pushErrorScope("internal"),x=!0);let S=null,_=null;if(L)S=C.ctx.getCurrentTexture(),_=S.createView();else if(!no(C,s,c,w))throw new Error("canvas texture allocation failed");l.curW=s,l.curH=c,l.curScale=l.dpr,l.donorPlanReady=!1,p.hasGlass?$r(r,s/l.dpr,c/l.dpr,l.dpr):l.donorPlanReady=!0,Bi.clear(),Ni.clear(),Mi.clear();const D=L?null:As(!z&&C.cvOk,F,Y);D&&D.length>0&&p.hasGlass&&gs(D,r,r>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,a,n,o,1,1],Mi,F,(ae,Q,V)=>$a(C,ae,Q,V)),L&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let K=D?D.map(([ae,Q,V,pe])=>[ae,c-(Q+pe),V,pe]):null,ue=Math.max(1,K?K.length:1);const ye=ae=>{const Q=r+1+(p.blurPops+p.glassFills)*ae,V=(p.runCount+p.bandable*2+p.blurPops+(p.hasGlass?p.adaptiveNonGlass*2+p.glassCaptures*4:0)+16)*ae,pe=(p.glassCaptures*14+p.blurPops*8+p.lensCount*6+16)*ae,oe=((Wt*2+yi)*Math.max(1,p.glassCaptures)+16)*ae,we=(p.glassCaptures+p.blurPops+8)*ae,ut=t.blurCsReady?(p.glassCaptures*8+p.blurPops*6+p.lensCount*4+8)*ae:0;return Aa(Q)&&Ml(V)&&Il(pe)&&Vl(oe)&&Ar(we)>0&&(ut===0||Wl(ut)>0)};if(!ye(ue)&&(ue>1&&(K=null,ue=1,w=!1,Bi.clear(),Ni.clear(),Mi.clear()),!ye(ue)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&Ki()&&!K&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=er&&Bl(r,Math.ceil(r/il)+16,Math.max(16,Math.ceil(r/er)+16)),l.drewMissing=!1,l.glassDrawn=!1;let ne=null,A=null,j=!1,H=null,se=null;for(let ae=0;ae<2;ae++){ne=d.createCommandEncoder(),H=[],se=[];let Q=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(U=t.pendingMipmaps.splice(0),ir(t,ne,U,H,se),se.length>0)){Q=new Set;for(let ut=0;ut<se.length;ut++)Q.add(se[ut].tex)}A={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},j=!1,!L&&w&&C.cvOk&&K&&C.cv2&&oo(ne,A,C.cv.view,C.cv2.view,s,c,K)&&(j=!0);const V=L?S:j?C.cv2.tex:C.cv.tex,pe=L?_:j?C.cv2.view:C.cv.view,oe=!K||w&&!j?null:K;re=!oe,oe||(Bi.clear(),Ni.clear(),Mi.clear());const we=ja(ne,A,C,V,pe,T,s,c,l.dpr,l.f32,r,a,n,o,oe,1,!1,p.hasGlass,Q,p.hasBlurLayer,p.hasLens,w,p.hasVeil,p.runs,p.runsMeta,!0);if(we!==1&&(Vi(),C.blPyCache=null),we===0)return ee(),U&&(t.pendingMipmaps.unshift(...U),U=null,yr(t)),_i(A,!1),x&&(x=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,C.cvOk=!1,C.swapOk=!1,"deferred";if(we===-1)throw ee(),_i(A,!1),new Error("UBO buffer limit exceeded");if(!L&&(S||(S=C.ctx.getCurrentTexture()),Fr(ne,A,(j?C.cv2:C.cv).view,S.createView(),T,s,c,0,0)<0))throw ee(),_i(A,!1),new Error("UBO buffer limit exceeded");if(A.grew){if(Vi(),C.blPyCache=null,Bi.clear(),Ni.clear(),Mi.clear(),ee(),l.drewMissing=!1,l.glassDrawn=!1,K&&(K=null,w=!1,t.cullCsReady&&Ki()&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=er&&Bl(r,Math.ceil(r/il)+16,Math.max(16,Math.ceil(r/er)+16))),U&&(t.pendingMipmaps.unshift(...U),U=null),_i(A,!1),ae===1)throw new Error("UBO buffer limit exceeded");continue}break}if(j){const ae=C.cv;C.cv=C.cv2,C.cv2=ae}const Z=(r+1)*q,le=Ki();if(!le||A.compInsts.length>0){de.writeBuffer(t.instBuf,0,l.f32.subarray(0,Z));for(let ae=0;ae<A.compInsts.length;ae++)de.writeBuffer(t.instBuf,(r+1+ae)*q*4,A.compInsts[ae]);Yi(t)}else{const ae=new Uint32Array(l.f32.buffer,l.f32.byteOffset,Z);if(t.instShadowValid&&t.instShadowWin===C&&t.instShadowN===r&&t.instShadowU32&&t.instShadowU32.length>=Z&&t.instShadowI32){const Q=t.instShadowU32;let V,pe;if(v){const oe=r*q;V=v.first,pe=v.last;for(let we=oe;we<Z;we++)ae[we]!==Q[we]&&(pe<0&&(V=we),pe=we);V>=oe&&pe<0&&(V=Z)}else{const oe=new Int32Array(l.f32.buffer,l.f32.byteOffset,Z),we=Dl(oe,t.instShadowI32,Z);V=we.first,pe=we.last}if(V<Z){const oe=pe+1-V;oe*10<Z*6?(Q.set(ae.subarray(V,pe+1),V),de.writeBuffer(t.instBuf,V*4,ae,V,oe)):(Q.set(ae,0),de.writeBuffer(t.instBuf,0,ae,0,Z))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<Z){let Q=t.instShadowU32?t.instShadowU32.length:4096*q;for(;Q<Z;)Q*=2;t.instShadowU32=new Uint32Array(Q),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(ae,0),t.instShadowN=r,t.instShadowWin=C,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,de.writeBuffer(t.instBuf,0,ae,0,Z)}}if(A.uboCursor>0){const ae=A.uboCursor*t.uboFloats;if(!le)de.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,ae)),Hi(t);else{const Q=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,ae);Xa(Q,ae,C)}}if(A.postCursor>0&&de.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,A.postCursor*t.postUboFloats)),A.adCursor>0&&de.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,A.adCursor*t.adUboFloats)),A.blitCursor>0&&de.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,A.blitCursor*t.blitUboFloats)),A.blurCsCursor>0&&t.blurCsUboBuf&&de.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,A.blurCsCursor*t.blurCsUboFloats)),A.cullCursor>0&&t.cullUboBuf){const ae=A.cullCursor*t.cullUboFloats,Q=t.cullUboU32.subarray(0,ae);le?Ja(Q,ae,C):(de.writeBuffer(t.cullUboBuf,0,Q),$i(t))}de.submit([ne.finish()]),W=A.glassMissing||null,U=null,se&&se.length>0&&tr(t,se),H&&H.length>0&&Vt(t,H),_i(A,!0)}catch(S){return ee(),Yi(t),Hi(t),$i(t),C&&(C.solidBundle=null,C.blPyCache=null),U&&(Vt(t,U),U=null),x&&(x=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),me.log("invar webgpu present error: "+S),Gr("wgpu-present-error",i||l.f32,r,a,n,o)}finally{Bi.clear(),Ni.clear(),Mi.clear()}if(P&&!re){for(let S=0;S<Wt;S++){const _=l.adSlots[S];_.active&&_.settleLeft>0&&_.seenSerial!==l.adFrameSerial&&(_.active=!1,_.settleLeft=0,_.lastBd=null,_.lastKey=null)}for(const S of l.veil.slots)S.who!==0&&S.settleLeft>0&&S.updated!==l.adFrameSerial&&(S.who=0,S.settleLeft=0)}if(ia(re,l.adFrameSerial),l.missing=l.drewMissing,W){if(!re&&C.glassMissing)for(const S of C.glassMissing)W.add(S);C.glassMissing=W;for(let S=0;S<Wt;S++){const _=l.adSlots[S],D=$.adSlots[S];_.overFills=_.active&&(!D.active||!!D.overFills)}for(let S=0;S<yi;S++){const _=l.veil.slots[S],D=$.veilSlots[S];_.overFills=D.who!==0&&(D.isNew||!!D.overFills)}}else if(re&&C.glassMissing){C.glassMissing=null;for(const S of l.adSlots)S.overFills=!1;for(const S of l.veil.slots)S.overFills=!1}if(L?(C.swapOk=!l.missing,C.swapW=s,C.swapH=c,C.swapDpr=l.dpr,C.cvOk=!1):(C.cvOk=!l.missing,C.cvDpr=l.dpr,C.swapOk=!1),R===0&&(l.firstFrameSubmitted=!0),x){x=!1;const S=l.refFrameName;S!==null&&(l.refFrameName=null);const _=Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]),D=S!==null?ol(C.cv.tex,s,c,T==="bgra8unorm",!1,C.cv.view,T):null;let K=!1;const ue=()=>C.destroyed||R!==0&&(!Bt[R]||Bt[R].closed||Bt[R].closing||Bt[R].wgpuWin!==C),ye=j=>{D&&D.catch(()=>{}),!(ue()||l.stopped||t.lost||l.deviceGen!==I||l.activeBackendKind!=="webgpu")&&(S!==null&&l.refFrameName===null&&(l.refFrameName=S),ei(0,()=>Nt(j,!0)))};C.frameScopeTimers||(C.frameScopeTimers=new Set),C.deviceFrameScopeTimers=t.frameScopeTimers;let ne=setTimeout(()=>{if(t.frameScopeTimers.delete(ne),C.frameScopeTimers&&C.frameScopeTimers.delete(ne),ne=0,!K){if(K=!0,ue()){D&&D.catch(()=>{});return}me.log("invar webgpu frame scope timed out"),ye("wgpu-frame-scope-timeout")}},Dr());t.frameScopeTimers.add(ne),C.frameScopeTimers.add(ne);const A=()=>{if(ne){const j=ne;ne=0;const H=t.frameScopeTimers.delete(j),se=C.frameScopeTimers?C.frameScopeTimers.delete(j):!1;(H||se)&&clearTimeout(j)}};return _.then(j=>{if(K){D&&D.catch(()=>{});return}if(K=!0,A(),ue()||l.stopped||t.lost||l.deviceGen!==I||l.activeBackendKind!=="webgpu"){D&&D.catch(()=>{});return}const H=j.find(Boolean);if(H){me.log("invar webgpu frame scope error: "+(H.message||H)),ye("wgpu-canvas-error");return}C.validatedW=s,C.validatedH=c,C.firstValidated=!0,l.firstFrameSubmitted&&Gl(),ei(R,()=>{ue()||l.stopped||t.lost||l.deviceGen!==I||l.activeBackendKind!=="webgpu"||(jr(),D&&D.then(se=>{!se||l.deviceGen!==I||l.stopped||ue()||Vs(S,se)}).catch(()=>{}),R===0&&el>=0&&me.requestFrame())})},j=>{if(K){D&&D.catch(()=>{});return}if(K=!0,A(),ue()){D&&D.catch(()=>{});return}me.log("invar webgpu frame scope rejected: "+j),ye("wgpu-scope-rejected")}),"pending-scope"}return C.validatedW=s,C.validatedH=c,C.firstValidated=!0,l.firstFrameSubmitted&&Gl(),jr(),"presented"}function Ao(e,i,r,a,n){return jl(!1,e,i,r,a,n)}function Fo(){return jl(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function Go(e,i,r,a,n,o){if(t.lost||e<=0||i<=0||r<=0||!(a>0)||o<0)return 0;Rl();const m=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>m||r>m)return 0;const s=wt+e;let c=0,f=0,v=0,p=0;for(let Q=0;Q<o;Q++){const V=Q*q,pe=Math.round(n[V+5]);if(pe!==12&&!al.has(pe))return 0;const oe=n[V+20]|0;if(oe===s)return 0;oe<0&&oe!==p?(f++,p=oe):oe>=0&&Zr(pe)&&(p=0),pe===15&&c++,pe===8&&v++}if(!Aa(o+1+c))return 0;const w=o*2+c+16,b=f*14+c*8+v*6+16,g=(Wt*2+yi)*Math.max(1,f)+16,E=f+c+8,P=t.blurCsReady?f*8+c*6+v*4+8:0;if(!Ml(w)||!Il(b)||!Vl(g)||Ar(E)===0||P>0&&Wl(P)===0)return 0;const Y=Ot.get(e);let F=Y,z=null;if(!F||F.w!==i||F.h!==r||!F.wgpuTex||F.isF16||F.mipmaps)try{z=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:mt|ot|Tt|St});const Q=z.createView();F={tex:null,fb:null,wgpuTex:z,wgpuView:Q,wgpuRenderView:Q,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(z)try{z.destroy()}catch{}return 0}const k=o*q,h=new Float32Array(k+q);if(k>0)if(typeof n.subarray=="function")h.set(n.subarray(0,k),0);else for(let Q=0;Q<k;Q++)h[Q]=n[Q];const x=l.wgpuWin||{cv:null,cv2:null},I=l.f32,C=l.f32Gen,R=l.curW,L=l.curH,U=l.curScale,re=l.cutOn,W=Xe.slice(),$=l.adMode,ee=l.donorPlanReady,S=Float32Array.from(Ye),_=Float32Array.from(Oe),D=Float32Array.from(Zt),K=l.gn,ue=l.gthrough,ye=l.adCurMask,ne=l.gadN,A=e>=os&&e<=ns&&i===l.canvas.width&&r===l.canvas.height&&a===l.dpr;let j=0,H=null,se=null,Z=null,le=null,ae=null;try{l.f32=h,l.f32Gen++,l.curW=i,l.curH=r,l.curScale=a,l.cutOn=!1,l.adMode=A?0:-1,A&&ma(o,l.adFrameSerial),l.donorPlanReady=!1,$r(o,i/a,r/a,a);for(let Q=0;Q<2;Q++){H=d.createCommandEncoder(),le=[],ae=[];let V=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(Z=t.pendingMipmaps.splice(0),ir(t,H,Z,le,ae),ae.length>0)){V=new Set;for(let pe=0;pe<ae.length;pe++)V.add(ae[pe].tex)}if(se={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},j=ja(H,se,x,F.wgpuTex,F.wgpuRenderView||F.wgpuView,"rgba8unorm",i,r,a,h,o,0,0,0,null,0,!0,!0,V,!1,!1,!1,!1,null,null,!1),j===1&&se.grew){if(Vi(),x.blPyCache=null,Z&&(t.pendingMipmaps.unshift(...Z),Z=null),_i(se,!1),Q===1){j=-1;break}continue}break}}catch(Q){me.log("invar webgpu layerRender encode error: "+Q),j=-1}finally{l.f32=I,l.f32Gen=C,l.curW=R,l.curH=L,l.curScale=U,l.cutOn=re;for(let Q=0;Q<4;Q++)Xe[Q]=W[Q];l.adMode=$,l.donorPlanReady=ee,Ye.set(S),Oe.set(_),Zt.set(D),l.gn=K,l.gthrough=ue,l.adCurMask=ye,l.gadN=ne}if(j!==1){if(Z&&(Vt(t,Z),Z=null),Vi(),x.blPyCache=null,_i(se,!1),z)try{z.destroy()}catch{}return 0}try{Yi(t),Hi(t),$i(t),de.writeBuffer(t.instBuf,0,h.subarray(0,(o+1)*q));for(let Q=0;Q<se.compInsts.length;Q++)de.writeBuffer(t.instBuf,(o+1+Q)*q*4,se.compInsts[Q]);se.uboCursor>0&&de.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,se.uboCursor*t.uboFloats)),se.postCursor>0&&de.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,se.postCursor*t.postUboFloats)),se.adCursor>0&&de.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,se.adCursor*t.adUboFloats)),se.blitCursor>0&&de.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,se.blitCursor*t.blitUboFloats)),se.blurCsCursor>0&&t.blurCsUboBuf&&de.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,se.blurCsCursor*t.blurCsUboFloats)),se.cullCursor>0&&t.cullUboBuf&&de.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,se.cullCursor*t.cullUboFloats)),de.submit([H.finish()])}catch(Q){if(Z&&(Vt(t,Z),Z=null),Vi(),x.blPyCache=null,_i(se,!1),z)try{z.destroy()}catch{}return me.log("invar webgpu layerRender submit error: "+Q),0}if(Z=null,ae&&ae.length>0&&tr(t,ae),le&&le.length>0&&Vt(t,le),_i(se,!0),z){if(Y&&Y.wgpuTex){t.cancelPendingMipmap(Y.wgpuTex);try{Y.wgpuTex.destroy()}catch{}}Ot.set(e,F)}return gr(wt+e),br(wt+e),wi(!0),1}function Oo(e,i,r,a,n,o,m,s,c,f){if(t.lost||e<=0||i<=0||r<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>v||r>v||o<0||s<0||f<0||o>0&&(!n||n.length<o*4)||s>0&&(!m||m.length<s)||f>0&&(!c||c.length<f*24))return 0;const p=wt+e;for(let z=0;z<f;z++){const k=z*24,h=zi(c[k]),x=zi(c[k+1]),I=zi(c[k+2]),C=zi(c[k+3]),R=zi(c[k+4]),L=zi(c[k+5]),U=zi(c[k+6]);if(h===null||x===null||I===null||C===null||R===null||L===null||U===null||C===p||R===p||L<0||L>6||U<0||U>2||x<3||h<0||x>s-h||I<0||I>=o)return 0;const re=o-I;for(let W=0;W<x;W++){const $=m[h+W];if($<0||$>=re)return 0}}let w=Ot.get(e),b=w;if(b&&b.isF16||f>0&&!xo(f))return 0;let g=!1;if(!b||b.w!==i||b.h!==r||!b.wgpuTex){g=!0;let z=null;try{z=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:mt|ot|Tt|St})}catch{if(z)try{z.destroy()}catch{}return 0}if(w&&w.wgpuTex){t.cancelPendingMipmap(w.wgpuTex);try{w.wgpuTex.destroy()}catch{}}const k=z.createView();b={tex:null,fb:null,wgpuTex:z,wgpuView:k,wgpuRenderView:k,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ot.set(e,b)}const E=d.createCommandEncoder();let P=null;const Y=[],F=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(P=t.pendingMipmaps.splice(0),ir(t,E,P,Y,F));try{const z=E.beginRenderPass({colorAttachments:[{view:b.wgpuRenderView||b.wgpuView,loadOp:a||g?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(z.setViewport(0,0,i,r,0,1),z.setScissorRect(0,0,i,r),f>0&&o>0&&s>0&&n&&m){const k=Math.max(16,Math.ceil(o*16/4)*4);if(!t.meshVbo||t.meshVboBytes<k){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(k,4096),t.meshVbo=d.createBuffer({size:t.meshVboBytes,usage:32|Qe})}const h=Math.max(4,Math.ceil(s*4/4)*4);if(!t.meshIbo||t.meshIboBytes<h){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(h,4096),t.meshIbo=d.createBuffer({size:t.meshIboBytes,usage:16|Qe})}const x=n instanceof Float32Array?n.subarray(0,o*4):Float32Array.from(n.slice(0,o*4)),I=m instanceof Uint32Array?m.subarray(0,s):Uint32Array.from(m.slice(0,s));de.writeBuffer(t.meshVbo,0,x),de.writeBuffer(t.meshIbo,0,I),z.setVertexBuffer(0,t.meshVbo),z.setIndexBuffer(t.meshIbo,"uint32");let C=-1;for(let R=0;R<f;R++){const L=R*24,U=c[L]|0,re=c[L+1]|0,W=c[L+2]|0,$=c[L+3]|0,ee=c[L+4]|0,S=c[L+5]|0,_=R*t.meshUboFloats,D=t.meshUboCpu;D[_+0]=c[L+8],D[_+1]=c[L+9],D[_+2]=c[L+10],D[_+3]=c[L+11],D[_+4]=c[L+12],D[_+5]=c[L+13],D[_+6]=c[L+14],D[_+7]=c[L+15],D[_+8]=c[L+16],D[_+9]=c[L+17],D[_+10]=c[L+18],D[_+11]=c[L+19],D[_+12]=c[L+20],D[_+13]=c[L+21],D[_+14]=c[L+22],D[_+15]=c[L+7],D[_+16]=c[L+6],D[_+17]=$>0?1:0,D[_+18]=0,D[_+19]=0,D[_+20]=0,D[_+21]=0,D[_+22]=0,D[_+23]=0,S!==C&&(z.setPipeline(wo(S)),C=S);const K=$>0?ci($):null,ue=ee>0?ci(ee):null,ye=d.createBindGroup({layout:gl,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:K&&K.wgpuView?K.wgpuView:t.standView},{binding:2,resource:ue&&ue.wgpuView?ue.wgpuView:t.standView},{binding:3,resource:li}]});z.setBindGroup(0,ye,[R*t.meshUboStride]),z.drawIndexed(re,1,U,W,0)}de.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,f*t.meshUboFloats))}z.end(),de.submit([E.finish()]),P=null,F.length>0&&tr(t,F),Y.length>0&&Vt(t,Y)}catch(z){return P&&(Vt(t,P),P=null),me.log("invar webgpu meshDrawBatch error: "+z),0}return b.mipmaps&&b.mips>1&&rr(b.wgpuTex,i,r,b.mips,"rgba8unorm"),gr(wt+e),br(wt+e),wi(!0),1}function Eo(e,i,r,a){if(t.lost||e<=0||i<=0||r<=0||i>16384||r>16384||!a)return 0;const n=i*r*4;if(a.byteLength<n)return 0;const o=Ot.get(e);if(o&&o.isF16)return 0;const m=a.byteLength===n?a:a.subarray(0,n),s={bytesPerRow:i*4,rowsPerImage:r};let c=o;if(!c||c.w!==i||c.h!==r||!c.wgpuTex){const f=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(i>f||r>f)return 0;let v=null,p=null;try{v=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:mt|ot|Tt|St}),p=v.createView(),de.writeTexture({texture:v,mipLevel:0},m,s,[i,r,1])}catch(w){if(me.log("invar webgpu layerUploadRgba error: "+w),v)try{v.destroy()}catch{}return 0}if(o&&o.wgpuTex){t.cancelPendingMipmap(o.wgpuTex);try{o.wgpuTex.destroy()}catch{}}c={tex:null,fb:null,wgpuTex:v,wgpuView:p,wgpuRenderView:p,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ot.set(e,c)}else{try{de.writeTexture({texture:c.wgpuTex,mipLevel:0},m,s,[i,r,1])}catch(f){return me.log("invar webgpu layerUploadRgba error: "+f),0}c.mipmaps&&c.mips>1&&rr(c.wgpuTex,i,r,c.mips,"rgba8unorm")}return gr(wt+e),br(wt+e),wi(!0),1}const Io=`diagnostic(off, derivative_uniformity);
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
`,Wo=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,Or=272;let Er=null,es=null;const pr=new Float32Array(Or/4);function ts(e,i,r){i.failed||(i.failed=!0,!(l.stopped||t.lost||l.deviceGen!==i.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==i||xr&&xr.get(e.id)!==e||(me.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+r),ei(0,()=>Nt("wgpu-custom-shader",!0)))))}const is=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";function Xl(){is&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"))}function Ir(e,i,r){is&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(a=>{const n=a.find(Boolean);n&&ts(e,i,r+": "+(n.message||n))},()=>{})}function Jl(e,i){let r=e.wgpu;if(!r||r.st!==t){Er||(Er=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:Or}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),es=d.createPipelineLayout({bindGroupLayouts:[Er]})),r={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=r,Xl();try{r.mod=d.createShaderModule({label:"invar-custom-"+e.id,code:Io+e.wgsl+Wo}),r.ubuf=d.createBuffer({size:Or,usage:qt|Qe})}finally{Ir(e,r,"module")}typeof r.mod.getCompilationInfo=="function"&&r.mod.getCompilationInfo().then(n=>{const o=n&&Array.isArray(n.messages)?n.messages.filter(m=>m&&m.type==="error"):[];o.length>0&&ts(e,r,o.map(m=>`${m.lineNum}:${m.linePos} ${m.message}`).join("; "))},()=>{})}if(r.failed)return null;let a=r.pipes.get(i);if(!a){Xl();try{a=d.createRenderPipeline({label:"invar-custom-"+e.id+":"+i,layout:es,vertex:{module:r.mod,entryPoint:"invar_custom_vs"},fragment:{module:r.mod,entryPoint:"invar_custom_fs",targets:[{format:i}]},primitive:{topology:"triangle-list"}})}finally{Ir(e,r,"pipeline "+i)}r.pipes.set(i,a)}return a}function No(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!Jl(e,"rgba8unorm")}catch(i){if(me.log("invar webgpu custom shader create error: "+i),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function Bo(e){const i=e&&e.wgpu;if(i&&(e.wgpu=null,i.ubuf&&i.st===t))try{i.ubuf.destroy()}catch{}}function Vo(e,i,r,a,n,o,m,s,c){if(t.lost||!e||!e.wgsl||i<=0||r<=0||a<=0)return 0;const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>f||a>f)return 0;const v=Math.min(4,Math.max(0,s|0)),p=wt+i;for(let R=0;R<v;R++){const L=m[R]|0;if(L===p)return 0;if(L>=wt){const U=Ot.get(L-wt);if(!U||!U.wgpuTex)return 0}}const w=(c&1)!==0&&t.customF16Ok!==!1,b=(c&2)!==0;let g;try{g=Jl(e,w?"rgba16float":"rgba8unorm")}catch(R){return me.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+R),Nt("wgpu-custom-shader",!0,!0)?-1:0}if(!g)return 0;const E=Ot.get(i);let P=E;if(!P||P.w!==r||P.h!==a||!P.wgpuTex||!!P.isF16!==w||!!P.mipmaps!==b){const R=b?Jr(r,a):1,L=mt|ot|Tt|St;let U=null,re=w;if(re)try{U=d.createTexture({size:[r,a,1],mipLevelCount:R,format:"rgba16float",usage:L})}catch{U=null,t.customF16Ok=!1,re=!1}if(!U)try{U=d.createTexture({size:[r,a,1],mipLevelCount:R,format:"rgba8unorm",usage:L})}catch{return 0}if(E&&E.wgpuTex){t.cancelPendingMipmap(E.wgpuTex);try{E.wgpuTex.destroy()}catch{}}const W=U.createView();P={tex:null,fb:null,wgpuTex:U,wgpuView:W,wgpuRenderView:R>1?U.createView({baseMipLevel:0,mipLevelCount:1}):W,w:r,h:a,isF16:re,mipmaps:b,mips:R,layerGen:++l.wgpuLayerGen},Ot.set(i,P)}const Y=P.isF16?"rgba16float":"rgba8unorm";if(Y!==(w?"rgba16float":"rgba8unorm")){try{g=Jl(e,Y)}catch(R){return me.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+R),Nt("wgpu-custom-shader",!0,!0)?-1:0}if(!g)return 0}const F=e.wgpu;pr.fill(0);const z=Math.min(64,Math.max(0,o|0));for(let R=0;R<z;R++)pr[R]=n[R];pr[64]=r,pr[65]=a;const k=d.createCommandEncoder();let h=null;const x=[],I=[];let C=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(h=t.pendingMipmaps.splice(0),ir(t,k,h,x,I),I.length>0&&(C=new Set(I.map(R=>R.tex)))),Xl();try{const R=[t.standView,t.standView,t.standView,t.standView];for(let re=0;re<v;re++){const W=m[re]|0;if(W<=0)continue;const $=cr(ci(W),1,C);$&&$.view&&(R[re]=$.view)}const L=d.createBindGroup({layout:Er,entries:[{binding:0,resource:{buffer:F.ubuf,offset:0,size:Or}},{binding:1,resource:R[0]},{binding:2,resource:R[1]},{binding:3,resource:R[2]},{binding:4,resource:R[3]},{binding:5,resource:li}]});de.writeBuffer(F.ubuf,0,pr);const U=k.beginRenderPass({colorAttachments:[{view:P.wgpuRenderView||P.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});U.setPipeline(g),U.setBindGroup(0,L),U.draw(3,1,0,0),U.end(),de.submit([k.finish()]),h=null}catch(R){return h&&Vt(t,h),me.log("invar webgpu custom shader run error: "+R),Ir(e,F,"run"),0}return Ir(e,F,"run"),I.length>0&&tr(t,I),x.length>0&&Vt(t,x),P.mipmaps&&P.mips>1&&rr(P.wgpuTex,r,a,P.mips,Y),gr(p),br(p),wi(!0),1}function Ko(){try{const e=y&&y.info;if(e){const i=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(i.length)return"WebGPU ("+i.join(" / ")+")"}}catch{}return"WebGPU"}const rs={kind:"webgpu",state:t,info:Ko,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,i=l.winActive;if(!e)return null;const r=l.canvas.width|0,a=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&e.cv.w===r&&e.cv.h===a&&e.cvDpr===l.dpr)&&l.lastKept&&jl(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.w!==r||e.cv.h!==a||e.cvDpr!==l.dpr)return null;const o=await ol(e.cv.tex,e.cv.w,e.cv.h,T==="bgra8unorm",!1,e.cv.view,T);return!o||i!==0&&(!Bt[i]||Bt[i].closed||Bt[i].wgpuWin!==e)||i===0&&(Bt[0]?Bt[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:o},drive:e=>e===11?l.contextAnew:!1,present:Ao,canPresentQuiet:Do,presentFromCache:Fo,renderDirty:Ws,renderScrollShift:Ns,glassLightAngle:Is,isLost:()=>t.lost,warmCorePipelines:so,layerRender:Go,meshDrawBatch:Oo,layerUploadRgba:Eo,shaderCreate:No,shaderRun:Vo,shaderDestroy:Bo};return t.backend=rs,rs}function Cn(u,y,d,N,T,B){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(u,y,d,N,T,B):0}async function Ln(u){const y=u|0,d=Ot.get(y);if(!d||!d.wgpuTex||!(d.w>0&&d.h>0))return null;const N=d.layerGen,T=await ol(d.wgpuTex,d.w,d.h,!1,!!d.isF16);if(!T)return null;const B=Ot.get(y);return!B||B!==d||B.layerGen!==N?null:T}function Pn(u){if(!Ms())return!1;const y=l.wgpuState.device,d=l.deviceGen,N=typeof y.pushErrorScope=="function"&&typeof y.popErrorScope=="function";let T=!1;try{const B=u.canvas.getContext("webgpu");if(!B)return!1;if(N&&(y.pushErrorScope("validation"),y.pushErrorScope("out-of-memory"),y.pushErrorScope("internal"),T=!0),B.configure({device:y,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:mt}),l.wgpuWin={ctx:B,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},u.wgpuWin=l.wgpuWin,T){T=!1;const Ce=ge=>{if(!(l.stopped||l.deviceGen!==d||u.closed||u.closing)){me.log(ge),Ds(u,!0);try{u.win.close()}catch{}}};Promise.all([y.popErrorScope(),y.popErrorScope(),y.popErrorScope()]).then(ge=>{const je=ge.find(Boolean);je&&Ce("invar webgpu popup configure scope error: "+(je.message||je))},ge=>{Ce("invar webgpu popup configure scope rejected: "+ge)})}return!0}catch{return T&&Promise.all([y.popErrorScope(),y.popErrorScope(),y.popErrorScope()]).catch(()=>{}),!1}}async function Tn(u){try{const y=u.createShaderModule({label:"invar-basic",code:pn});if(y&&typeof y.getCompilationInfo=="function"){const d=await y.getCompilationInfo();if(d&&Array.isArray(d.messages)&&d.messages.some(N=>N&&N.type==="error")){const N=d.messages.filter(T=>T&&T.type==="error").map(T=>`${T.lineNum}:${T.linePos} ${T.message}`).join("; ");return me.log("invar webgpu invar-basic compile error: "+N),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:y}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:Tn,createWebGPUBackend:kn,destroyWgpuWin:nl,destroyWgpuDevice:_n,wgpuUploadRgbaTexture:xn,wgpuUploadBitmapTexture:gn,wgpuUploadStream:bn,wgpuPutGlyph:hn,wgpuAtlasPut:yn,wgpuAtlasResizePages:wn,wgpuLayerRender:Cn,wgpuLayerReadRgbaAsync:Ln,wgpuSetupPopupWindow:Pn}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(3,Zl):globalThis.__invarPendingWebGPU={abi:3,factory:Zl})})();
