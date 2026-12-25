(()=>{"use strict";function Ms(l){const{AD_MAX:Xt,AD_PEAK_W:xl,ATLAS:St,BLUR_LAYERS:zs,FRAME_SNAP_ID_MAX:ja,FRAME_SNAP_ID_MIN:Xa,GLASS_SLOTS:Er,H:ue,INST:Y,LAYER_TEX:tt,LAYER_DEPTH_TEX:qi,GPU3D_TEX_BASE:Nr,GPU3D_TEX_MAX_ID:Ja,GPU3D_CAP_SUPPORTED:Za,GPU3D_CAP_MSAA_4X:Rs,GPU3D_CAP_FLOAT_TARGETS:Us,GPU3D_CAP_FLOAT_MSAA:Ds,GPU3D_CAP_DEPTH_SAMPLE:Qa,GPU3D_CAP_DEPTH_RESOLVE_4X:Gs,GPU3D_TARGET_FLOAT16:en,GPU3D_TARGET_DEPTH:tn,GPU3D_TARGET_MSAA_4X:rn,GPU3D_TARGET_MIPMAPS:ln,GPU3D_PASS_WAITS:sn,GPU3D_MAX_BATCH_BYTES:an,parseGpu3dPipelineDesc:nn,parseGpu3dBatchFrame:on,parseGpu3dPass:cn,gpu3dTexFormatInfo:M0,gpu3dValidateTexArgs:un,gpu3dBuildMipChain:fn,gpu3dFailed:pn,layerLost:dn,MB_BLUR_2D_PX:mn,MB_BLUR_2D_SG:vn,MB_BLUR_7X7_SG:_n,MB_WINS:As,MB_X4_SG:Ir,STREAM_TEX:yi,VEIL_MAX:Fi,VEIL_SETTLE_SEC:gn,VEIL_TAU:xn,adAdvanceCurMask:bn,adCollectAndMatch:hn,adFillUniforms:bl,adFinalizeFrame:qs,adNextDt:hl,bandOut:ci,bareTextBox:yn,blur2dLooks:wn,blurDownsamplePlan:yl,blurParams:Ki,boxHits:Fs,captureKeys:Os,closeGlassParts:Sn,computeDonorPlan:wl,customShaders:Br,cut:st,damageBounds:Yi,damageHits:ar,damagePinnedSlots:nr,destroyDeviceOnce:kn,donorEligTids:Es,fallbackToWebGL2:Jt,finishPresent:Sl,frameBoxes:Ns,frameIndex:Is,freeVideoPicture:Cn,gadBox:Pn,ggb:ui,glassIdleTick:Tn,gmap:Ze,grabLevels:Bs,grabOf:Ln,grabSame:Mn,blurLayerBounds:zn,blurBitsShiftEq:Rn,grabShiftSame:Un,grad:Ws,gshape:Vs,guvc:Ke,images:Dn,inWin:fi,invalidateWgpuSurfaces:wi,isSimpleRect:z0,isWgpuActive:Gn,layers:kt,liquidKindFor:kl,mbBands:Pr,meshExactInt:$i,mipCount:Wr,outsideCut:An,plainBlurBits:qn,progLevelPx:Fn,rememberCapture:Cl,resetsGlassBinding:Pl,rtH:Ks,rtScale:Hi,rtW:Ys,shiftStretched:$s,shotAt:or,slotGone:On,slotsForget:cr,slotsInvalidate:ur,slotsInvalidateLayer:fr,streams:En,rideNext:Nn,rideShown:In,takeParts:Bn,texSourceOf:pi,underSame:Wn,underShiftSame:Vn,underTake:Kn,veilAssign:Hs,views:Tl,webglBackend:Yn,webglGlassLightAngle:$n,webglRenderDirty:Hn,webglRenderScrollShift:jn,wins:Zt,withVideoPictures:Xn,writeRefFrameDataUrl:Jn}=l,At=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Pt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,it=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,Vr=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,at=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Zn=32,Qn=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,nt=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,qt=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,ji=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,eo=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,to=typeof GPUMapMode<"u"?GPUMapMode.READ:1,Tr=1024,Ll=256,io=65536,ro=8,lo=64,so=1024*1024,js=16384,ao=256,Xs=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,no=m=>{if(!ArrayBuffer.isView(m))return"";if(Xs)return Xs.call(m)||"";const C=Object.prototype.toString.call(m);return C.startsWith("[object ")?C.slice(8,-1):""},pr=()=>ue.env("INVAR_WEB_GPU_DRIVEN")!=="0";function dr(m){m&&(m.instShadowValid=!1,m.instShadowN=-1,m.instShadowWin=null,m.instShadowF32Ref=null,m.instShadowF32Gen=-1)}function mr(m){m&&(m.uboShadowValid=!1,m.uboShadowLen=0,m.uboShadowWin=null)}function vr(m){m&&(m.cullUboShadowValid=!1,m.cullUboShadowLen=0,m.cullUboShadowWin=null)}const oo=[0,1,2,3,4,7,9,10,11,16,17,18],Ml=[0,1,2,3,4,11,16],zl=new Set(Ml),co=[0,1,2,4,11,16],Js=64,uo=new Set([5,6,13,20,21]),_r=m=>m===-1||zl.has(m),Rl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),Zs=8,Ul=`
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
`,fo=`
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

${Ul}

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
`,po=`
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
`,mo=`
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
`,vo=`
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
`,_o=`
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
`,go=`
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
`,xo=`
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
`,bo=`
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

${Ul}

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
    let layer = max(floor(in.v_c2.y / ${St}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${St}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${St}.0;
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
`,ho=`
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
    let layer = max(floor(in.v_c2.y / ${St}.0), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${St}.0);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${St}.0;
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
    if (prog_glass && u.opt_f.x > 0.5) {
      let b4 = backdrop4(p);
      var g3 = b4.rgb;
      var ga = b4.a;
      let f_clamped = clamp(fade_r, 0.0, 1.0);
      let s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
      let s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
      let m_soft = 0.52 * s3 + 0.48 * s5;
      let soft_w = pow(max(m_soft, 0.0), 0.92);
      let ps = soft_w;
      let sat = mix(1.0, v_p.z, ps);
      g3 = max(mix(vec3<f32>(luma(g3)), g3, sat), vec3<f32>(0.0));
      ga = min(max(ga, max(g3.r, max(g3.g, g3.b))), 1.0);
      let ta = col.a * soft_w;
      g3 = g3 * (1.0 - ta) + col.rgb * ta;
      ga = ga * (1.0 - ta) + ta;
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
        var w4 = vec4<f32>(g3, ga);
        w4 = mix(w4, vec4<f32>(1.0), in.v_c2.x * edge);
        w4 = mix(w4, vec4<f32>(1.0), in.v_c2.y * lit);
        w4 = mix(w4, vec4<f32>(1.0), in.v_c2.z * back);
        g3 = w4.rgb;
        ga = w4.a;
      }
      let dn = mb_dither(p * u.scale) * ps / 255.0;
      if (ga > 0.0 && ga < 1.0) {
        ga = clamp(ga + dn, 0.0, 1.0);
      }
      g3 = clamp(g3 + vec3<f32>(dn), vec3<f32>(0.0), vec3<f32>(ga));
      let edge_a = smoothstep(0.0, 0.04, fade_r);
      let visA = a * in.v_c2.w * edge_a;
      if (u.opt_f.x > 1.5) {
        let outA = clamp(visA * ga, 0.0, 1.0) * cover;
        let covA = clamp(visA, 0.0, 1.0) * cover;
        var eraseK = 0.0;
        if (1.0 - outA > 1e-4) {
          eraseK = clamp((covA - outA) / (1.0 - outA), 0.0, 1.0);
        }
        return vec4<f32>(0.0, 0.0, 0.0, eraseK);
      }
      o = vec4<f32>(g3, ga) * visA;
      return o * cover;
    }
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
`,yo=`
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

${Ul}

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
`,wo=`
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
  let layer = max(floor(in.v_c2.y / ${St}.0), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * ${St}.0);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / ${St}.0;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function Dl(m){if(!m)return;if(m.destroyed=!0,m.frameScopeTimers){for(const d of m.frameScopeTimers)clearTimeout(d),m.deviceFrameScopeTimers&&m.deviceFrameScopeTimers.delete(d);m.frameScopeTimers.clear(),m.deviceFrameScopeTimers=null}const C=d=>{if(d&&d.tex)try{d.tex.destroy()}catch{}};if(C(m.cv),C(m.cv2),m.lvSets){for(const d of m.lvSets.values()){if(d.lv)for(const ee of d.lv)C(ee);if(d.lvTmp)for(const ee of d.lvTmp)C(ee)}m.lvSets.clear()}else{if(m.lv)for(const d of m.lv)C(d);if(m.lvTmp)for(const d of m.lvTmp)C(d)}if(m.lv=null,m.lvTmp=null,m.lvW=0,m.lvH=0,m.lensLv){for(const d of m.lensLv)C(d);m.lensLv=null}if(m.blTex){for(const d of m.blTex)C(d);m.blTex=null}if(m.blPy){for(const d of m.blPy)C(d);m.blPy=null}if(m.blPyW=0,m.blPyH=0,m.blPyCache=null,m.glassSlots){for(const d of m.glassSlots)C(d),d.tex=null,d.view=null,d.under=null,d.underN=0,d.refs=null,d.valid=!1;m.glassSlots=null}if(m.adTex){for(const d of m.adTex)C(d);m.adTex=null}if(C(m.adPeakTex),m.adPeakTex=null,m.veilTex){for(const d of m.veilTex)C(d);m.veilTex=null}if(m.ctx&&typeof m.ctx.unconfigure=="function")try{m.ctx.unconfigure()}catch{}m.cv=null,m.cv2=null,m.cvOk=!1,m.swapOk=!1,m.solidBundle=null,m.ctx=null}function Oi(m){if(m){if(m.prewarmTimer&&(clearTimeout(m.prewarmTimer),m.prewarmTimer=0),m.frameScopeTimers){for(const C of m.frameScopeTimers)clearTimeout(C);m.frameScopeTimers.clear()}if(m.fullCoreTimer&&(clearTimeout(m.fullCoreTimer),m.fullCoreTimer=0),m.fullCoreCancel){const C=m.fullCoreCancel;m.fullCoreCancel=null;try{C()}catch{}}if(m.pipelineJobs){for(const C of m.pipelineJobs.values())C.finished=!0,C.timer&&(clearTimeout(C.timer),C.timer=0);m.pipelineJobs.clear()}for(;m.pipelineQueue&&m.pipelineQueue.length>0;){const C=m.pipelineQueue.shift();C.finished=!0,C.timer&&(clearTimeout(C.timer),C.timer=0);try{C.resolve(null)}catch{}}if(m.pipelineWaiters){for(const C of[...m.pipelineWaiters])try{C(null)}catch{}m.pipelineWaiters.clear()}m.pipelinePromises&&m.pipelinePromises.clear(),m.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function So(){const m=l.wgpuState;l.wgpuState=null,m?(m.lost=!0,Oi(m)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),Dl(l.wgpuWin),l.wgpuWin=null;for(let C=0;C<As;C++){const d=Zt[C];d&&d.wgpuWin&&(Dl(d.wgpuWin),d.wgpuWin=null)}for(const C of kt.values())if(C&&C.gpu3dWgpu&&(m&&m.backend&&m.backend.gpu3dDestroyLayer?m.backend.gpu3dDestroyLayer(C):C.gpu3dWgpu=null),C&&C.wgpuTex){try{C.wgpuTex.destroy()}catch{}C.wgpuTex=null,C.wgpuView=null,C.wgpuView0=null}if(m&&m.backend&&m.backend.gpu3dReset&&m.backend.gpu3dReset(),Br)for(const C of Br.values())C.wgpu=null;for(const C of Dn.values())if(C&&C.wgpuTex){try{C.wgpuTex.destroy()}catch{}C.wgpuTex=null,C.wgpuView=null,C.wgpuView0=null}for(const C of Tl.values())C.wgpuTex&&Cn(C);for(const C of En.values()){if(C&&C.wgpuTex){try{C.wgpuTex.destroy()}catch{}C.wgpuTex=null,C.wgpuView=null}C&&(C.uploadedGen=0)}if(m){m.lost=!0;try{m.atlasTex&&m.atlasTex.destroy()}catch{}try{m.standTex&&m.standTex.destroy()}catch{}try{m.instBuf&&m.instBuf.destroy()}catch{}m.instShadowU32=null,m.instShadowI32=null,m.instShadowF32=null,dr(m);try{m.uboBuf&&m.uboBuf.destroy()}catch{}m.uboShadowU32=null,mr(m);try{m.postUboBuf&&m.postUboBuf.destroy()}catch{}try{m.adUboBuf&&m.adUboBuf.destroy()}catch{}try{m.meshUboBuf&&m.meshUboBuf.destroy()}catch{}try{m.blitUboBuf&&m.blitUboBuf.destroy()}catch{}try{m.blurCsUboBuf&&m.blurCsUboBuf.destroy()}catch{}m.blurCsUboBuf=null;try{m.cullDummyIdxBuf&&m.cullDummyIdxBuf.destroy()}catch{}m.cullDummyIdxBuf=null;try{m.cullIdxBuf&&m.cullIdxBuf.destroy()}catch{}m.cullIdxBuf=null;try{m.wgCountsBuf&&m.wgCountsBuf.destroy()}catch{}m.wgCountsBuf=null;try{m.wgOffsetsBuf&&m.wgOffsetsBuf.destroy()}catch{}m.wgOffsetsBuf=null;try{m.indirectBuf&&m.indirectBuf.destroy()}catch{}m.indirectBuf=null;try{m.cullUboBuf&&m.cullUboBuf.destroy()}catch{}m.cullUboBuf=null,m.cullUboShadowU32=null,vr(m),m.cullBg=null;try{m.meshVbo&&m.meshVbo.destroy()}catch{}try{m.meshIbo&&m.meshIbo.destroy()}catch{}m.pendingMipmaps&&(m.pendingMipmaps.length=0),m.pendingMipTex&&m.pendingMipTex.clear(),m.mipBaseOnlyTex&&m.mipBaseOnlyTex.clear(),m.device&&kn(m.device)}}function gr(m,C){if(!m||!C||C.length===0)return;let d=!1;for(let ee=0;ee<C.length;ee++){const I=C[ee];!I||!I.tex||(m.pendingMipTex&&m.pendingMipTex.delete(I.tex),m.mipBaseOnlyTex&&m.mipBaseOnlyTex.delete(I.tex),(I.retries||0)>0&&(d=!0))}d&&!m.lost&&!l.stopped&&(wi(!0),ue.requestFrame())}function Wt(m,C){if(!m||m.lost||!C||C.length===0)return;m.pendingMipmaps||(m.pendingMipmaps=[]);let d=!1;for(let ee=C.length-1;ee>=0;ee--){const I=C[ee];if(!I||!I.tex||I.mips<=1)continue;const te=(I.retries||0)+1;te<=3?(I.retries=te,m.pendingMipTex&&m.pendingMipTex.add(I.tex),m.pendingMipmaps.some(Se=>Se.tex===I.tex)||(m.pendingMipmaps.unshift(I),d=!0)):(m.pendingMipTex&&m.pendingMipTex.delete(I.tex),m.mipBaseOnlyTex&&m.mipBaseOnlyTex.add(I.tex),ue.log("invar webgpu mipmap generation dropped after 3 retries"))}d&&Kr(m)}function xr(m,C,d,ee=null,I=null){if(!m||m.lost||!d||d.length===0)return!1;let te=!1;for(let Se=0;Se<d.length;Se++){const _e=d[Se];if(!_e||!_e.tex||_e.mips<=1)continue;let rt=null;try{rt=m.getMipPipeline?m.getMipPipeline(_e.format):null}catch(Ie){ue.log("invar webgpu mipmap pipeline error: "+Ie),rt=null}if(!rt){ee&&ee.push(_e);continue}try{for(let Ie=1;Ie<_e.mips;Ie++){const Ft=_e.tex.createView({baseMipLevel:Ie-1,mipLevelCount:1}),Kt=_e.tex.createView({baseMipLevel:Ie,mipLevelCount:1}),di=m.device.createBindGroup({layout:m.mipBgl,entries:[{binding:0,resource:Ft},{binding:1,resource:m.linearClamp}]}),mi=C.beginRenderPass({colorAttachments:[{view:Kt,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});mi.setPipeline(rt),mi.setBindGroup(0,di),mi.draw(3,1,0,0),mi.end()}te=!0,I&&I.push(_e)}catch(Ie){ue.log("invar webgpu mipmap encode error: "+Ie),ee&&ee.push(_e)}}return te}function Kr(m){if(!m||m.lost||m.mipmapFlushScheduled||!m.pendingMipmaps||m.pendingMipmaps.length===0)return;m.mipmapFlushScheduled=!0;const C=m.gen;queueMicrotask(()=>{if(m.mipmapFlushScheduled=!1,m.lost||m.gen!==C||l.deviceGen!==C){m.pendingMipmaps&&(m.pendingMipmaps.length=0),m.pendingMipTex&&m.pendingMipTex.clear();return}if(!m.pendingMipmaps||m.pendingMipmaps.length===0)return;const d=m.pendingMipmaps.splice(0),ee=[],I=[];try{const te=m.device.createCommandEncoder();xr(m,te,d,ee,I)&&(m.queue.submit([te.finish()]),gr(m,I)),ee.length>0&&Wt(m,ee)}catch(te){ue.log("invar webgpu mipmap flush error: "+te),Wt(m,d)}})}function br(m,C,d,ee,I="rgba8unorm"){const te=l.wgpuState;if(!(!te||te.lost||!m||ee<=1)){te.pendingMipmaps||(te.pendingMipmaps=[]),te.pendingMipTex&&te.pendingMipTex.add(m),te.mipBaseOnlyTex&&te.mipBaseOnlyTex.delete(m);for(let Se=0;Se<te.pendingMipmaps.length;Se++)if(te.pendingMipmaps[Se].tex===m){te.pendingMipmaps[Se].mips=ee,te.pendingMipmaps[Se].format=I,te.pendingMipmaps[Se].retries=0,Kr(te);return}te.pendingMipmaps.push({tex:m,mips:ee,format:I,retries:0}),Kr(te)}}function ko(m,C,d){const ee=l.wgpuState;if(!ee||ee.lost||!(m>0&&C>0))return null;const I=Wr(m,C);try{const te=ee.device.createTexture({size:[m,C,1],mipLevelCount:I,format:"rgba8unorm",usage:it|Pt|at});return ee.queue.writeTexture({texture:te,mipLevel:0},d,{bytesPerRow:m*4,rowsPerImage:C},[m,C,1]),I>1&&br(te,m,C,I),wi(!0),{tex:te,view:te.createView(),w:m,h:C,mips:I}}catch{return null}}function Co(m){const C=l.wgpuState;if(!C||C.lost||!m)return null;const d=m.width|0,ee=m.height|0;if(!(d>0&&ee>0))return null;const I=Wr(d,ee);try{const te=C.device.createTexture({size:[d,ee,1],mipLevelCount:I,format:"rgba8unorm",usage:it|Pt|at}),Se=!!(l.colorGamutRequested&&l.colorGamutRequested());let _e=0;if(Se)try{C.queue.copyExternalImageToTexture({source:m},{texture:te,premultipliedAlpha:!0,colorSpace:"display-p3"},[d,ee]),_e=1}catch{C.queue.copyExternalImageToTexture({source:m},{texture:te,premultipliedAlpha:!0},[d,ee]),_e=0}else C.queue.copyExternalImageToTexture({source:m},{texture:te,premultipliedAlpha:!0},[d,ee]);return I>1&&br(te,d,ee,I),wi(!0),{tex:te,view:te.createView(),w:d,h:ee,mips:I,gamutP3:_e}}catch{return null}}function Po(m,C=null){const d=l.wgpuState;if(!d||d.lost||!m)return!1;const ee=C||m.shown;if(!ee)return!1;const I=(ee.videoWidth||ee.displayWidth||ee.codedWidth||ee.width||0)|0,te=(ee.videoHeight||ee.displayHeight||ee.codedHeight||ee.height||0)|0;if(I>0&&te>0){if(C&&Math.max(I,te)>d.device.limits.maxTextureDimension2D)return!1;if(!m.wgpuTex||m.wgpuW!==I||m.wgpuH!==te){if(m.wgpuTex)try{m.wgpuTex.destroy()}catch{}m.wgpuTex=d.device.createTexture({size:[I,te,1],format:"rgba8unorm",usage:it|Pt|at}),m.wgpuView=m.wgpuTex.createView(),m.wgpuW=I,m.wgpuH=te}try{const Se=!!(l.colorGamutRequested&&l.colorGamutRequested());let _e=0;if(Se)try{d.queue.copyExternalImageToTexture({source:ee},{texture:m.wgpuTex,premultipliedAlpha:!0,colorSpace:"display-p3"},[I,te]),_e=1}catch{d.queue.copyExternalImageToTexture({source:ee},{texture:m.wgpuTex,premultipliedAlpha:!0},[I,te]),_e=0}else d.queue.copyExternalImageToTexture({source:ee},{texture:m.wgpuTex,premultipliedAlpha:!0},[I,te]);return m.gamutP3=_e,C||wi(!0),!0}catch(Se){if(C)throw Se;return!1}}}function To(m,C,d){const ee=l.wgpuState;if(!ee||ee.lost||!ee.atlasTex||!d)return!1;const I=Math.floor(C/St),te=d.width|0,Se=d.height|0;if(I<0||I>=l.atlasPagesN||!(te>0&&Se>0))return!1;const _e=d.data,rt=new Uint8Array(te*Se*4);for(let Ie=0;Ie<rt.length;Ie+=4){const Ft=_e[Ie+3];Ft===255?(rt[Ie]=_e[Ie],rt[Ie+1]=_e[Ie+1],rt[Ie+2]=_e[Ie+2],rt[Ie+3]=255):Ft>0&&(rt[Ie]=(_e[Ie]*Ft+127)/255|0,rt[Ie+1]=(_e[Ie+1]*Ft+127)/255|0,rt[Ie+2]=(_e[Ie+2]*Ft+127)/255|0,rt[Ie+3]=Ft)}try{return ee.queue.writeTexture({texture:ee.atlasTex,origin:[m,C-I*St,I]},rt,{bytesPerRow:te*4,rowsPerImage:Se},[te,Se,1]),!0}catch{return!1}}function Lo(m,C,d,ee,I){const te=l.wgpuState;if(!te||te.lost||!te.atlasTex)return!1;const Se=Math.floor(C/St);try{return te.queue.writeTexture({texture:te.atlasTex,origin:[m,C-Se*St,Se]},I,{bytesPerRow:d*4,rowsPerImage:ee},[d,ee,1]),!0}catch{return!1}}function Mo(m){const C=l.wgpuState;if(!C||C.lost)return!1;const d=Math.min(m,l.atlasPagesN);try{const ee=C.device.createTexture({size:[St,St,Math.max(1,m)],format:"rgba8unorm",usage:it|Pt|At});if(C.atlasTex&&d>0){const I=C.device.createCommandEncoder();for(let te=0;te<d;te++)I.copyTextureToTexture({texture:C.atlasTex,origin:[0,0,te]},{texture:ee,origin:[0,0,te]},[St,St,1]);C.queue.submit([I.finish()])}if(C.atlasTex)try{C.atlasTex.destroy()}catch{}return C.atlasTex=ee,C.atlasView=ee.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,m)}),C.frameBg=null,!0}catch{return!1}}function zo(m){const C=m&32768?-1:1,d=m>>10&31,ee=m&1023;return d===0?C*Math.pow(2,-14)*(ee/1024):d===31?ee?NaN:C*(1/0):C*Math.pow(2,d-15)*(1+ee/1024)}async function Gl(m,C,d,ee,I,te=null,Se=null){const _e=l.wgpuState;if(!_e||_e.lost||!m||!(C>0&&d>0))return null;const rt=l.deviceGen,Ft=C*(I?8:4),Kt=C*4,di=Math.ceil(Ft/256)*256,mi=di*d,vi=_e.device.createBuffer({size:mi,usage:Qn|nt});let Si=null;try{const Lr=_e.device.createCommandEncoder();let Yr=m;if(te&&Se&&_e.blitIntoView&&(Si=_e.device.createTexture({size:[C,d,1],format:Se,usage:at|At}),_e.blitIntoView(Lr,te,Si.createView(),Se,C,d,0,0),Yr=Si),Lr.copyTextureToBuffer({texture:Yr},{buffer:vi,bytesPerRow:di,rowsPerImage:d},[C,d,1]),_e.queue.submit([Lr.finish()]),await vi.mapAsync(to),l.deviceGen!==rt||!l.wgpuState||l.wgpuState.lost){try{vi.unmap()}catch{}return null}const $r=vi.getMappedRange(),ki=new Uint8Array(Kt*d);if(I){const Ci=new Uint16Array($r),Ei=di>>1;for(let Vt=0;Vt<d;Vt++){const de=Vt*Ei,Mt=Vt*Kt;for(let xt=0;xt<Kt;xt++){const Ni=zo(Ci[de+xt]);ki[Mt+xt]=Ni>0?Ni>=1?255:Math.round(Ni*255):0}}}else{const Ci=new Uint8Array($r);for(let Ei=0;Ei<d;Ei++){const Vt=Ei*di,de=Ei*Kt;if(ee)for(let Mt=0;Mt<Kt;Mt+=4)ki[de+Mt]=Ci[Vt+Mt+2],ki[de+Mt+1]=Ci[Vt+Mt+1],ki[de+Mt+2]=Ci[Vt+Mt],ki[de+Mt+3]=Ci[Vt+Mt+3];else ki.set(Ci.subarray(Vt,Vt+Kt),de)}}return vi.unmap(),{w:C,h:d,px:ki}}catch{return null}finally{try{Si&&Si.destroy()}catch{}try{vi.destroy()}catch{}}}function Ro(m){const{adapter:C,device:d,coreMod:ee,surfFmt:I}=m,te=ee;let Se=null,_e="idle",rt=null,Ie=null,Ft=null,Kt=null,di=null,mi=null,vi=null,Si=null;const Lr=()=>(Si||(Si=d.createShaderModule({label:"invar-blit",code:go})),Si),Yr=()=>(Ie||(Ie=d.createShaderModule({label:"invar-mip",code:_o})),Ie),$r=()=>(Ft||(Ft=d.createShaderModule({label:"invar-post",code:fo})),Ft),ki=()=>(Kt||(Kt=d.createShaderModule({label:"invar-ad",code:mo})),Kt),Ci=()=>(di||(di=d.createShaderModule({label:"invar-mesh",code:vo})),di),Ei=()=>(mi||(mi=d.createShaderModule({label:"invar-rect",code:yo})),mi),Vt=()=>(vi||(vi=d.createShaderModule({label:"invar-glyph",code:wo})),vi),de=d.queue,Mt=d.limits||{},xt=Math.max(256,Mt.minUniformBufferOffsetAlignment||256),Ni=Math.ceil(624/xt)*xt,Qs=Ni/4,Al=Math.ceil(176/xt)*xt,ea=Al/4,ql=Math.ceil(80/xt)*xt,ta=ql/4,Fl=Math.ceil(96/xt)*xt,ia=Fl/4,Ol=Math.ceil(16/xt)*xt,ra=Ol/4,la=Math.ceil(80/xt)*xt,qo=la/4,sa=Math.ceil(64/xt)*xt,Fo=sa/4,El=Math.min(Mt.maxStorageBufferBindingSize||128*1024*1024,Mt.maxBufferSize||256*1024*1024),_i=d.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),Nl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),Hr=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),jr=d.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),Il=d.createPipelineLayout({bindGroupLayouts:[Nl,Hr,jr]}),Bl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),aa=d.createPipelineLayout({bindGroupLayouts:[Bl]}),Wl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),na=d.createPipelineLayout({bindGroupLayouts:[Wl]}),Vl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),oa=d.createPipelineLayout({bindGroupLayouts:[Vl]}),ca=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Oo=d.createPipelineLayout({bindGroupLayouts:[ca]}),Kl=new Map,Yl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),ua=d.createPipelineLayout({bindGroupLayouts:[Yl]}),$l=new Map,Hl=d.createTexture({size:[1,1,1],format:"rgba8unorm",usage:it|Pt});de.writeTexture({texture:Hl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const Mr=Hl.createView(),Eo=d.createBindGroup({layout:Hr,entries:[{binding:0,resource:Mr},{binding:1,resource:_i}]}),No=d.createBindGroup({layout:jr,entries:[{binding:0,resource:Mr},{binding:1,resource:Mr},{binding:2,resource:Mr},{binding:3,resource:_i}]}),fa=d.createTexture({size:[St,St,Math.max(1,l.atlasPagesN)],format:"rgba8unorm",usage:it|Pt|At}),Io=fa.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,l.atlasPagesN)});let Xr=4096*Y*4;Xr>El&&(Xr=Math.floor(El/(Y*4))*(Y*4));let Bo=d.createBuffer({size:Math.max(Y*4*16,Xr),usage:ji|nt});const Wo=d.createBuffer({size:16,usage:ji|nt}),pa=Mt.maxBufferSize||256*1024*1024;let jl=Math.min(512,Math.max(16,Math.floor(pa/Ni))),Vo=d.createBuffer({size:jl*Ni,usage:qt|nt}),da=new Float32Array(jl*Qs),Ko=new Int32Array(da.buffer),Xl=256,Yo=d.createBuffer({size:Xl*Al,usage:qt|nt}),$o=new Float32Array(Xl*ea),Jl=128,Ho=d.createBuffer({size:Jl*ql,usage:qt|nt}),jo=new Float32Array(Jl*ta),Zl=128,Xo=d.createBuffer({size:Zl*Fl,usage:qt|nt}),Jo=new Float32Array(Zl*ia),Ql=64,Zo=d.createBuffer({size:Ql*Ol,usage:qt|nt}),Qo=new Int32Array(Ql*ra);const ma=new WeakMap,t={adapter:C,device:d,queue:de,surfFmt:I,coreMod:ee,linearClamp:_i,bglFrame:Nl,bglImg:Hr,bglOpt:jr,pipelineLayout:Il,bglPost:Bl,postLayout:aa,bglAd:Wl,adLayout:na,bglMesh:Vl,meshLayout:oa,mipBgl:ca,mipPipelines:Kl,getMipPipeline:null,bglBlit:Yl,blitLayout:ua,blitPipelines:$l,blitIntoView:null,standTex:Hl,standView:Mr,standImgBg:Eo,standOptBg:No,atlasTex:fa,atlasView:Io,instBuf:Bo,instBufBytes:Xr,maxStorageBytes:El,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:xt,uboStride:Ni,uboFloats:Qs,uboCapSlots:jl,maxUboBufBytes:pa,uboBuf:Vo,uboCpu:da,uboI32:Ko,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:Al,postUboFloats:ea,postUboCap:Xl,postUboBuf:Yo,postUboCpu:$o,adUboStride:ql,adUboFloats:ta,adUboCap:Jl,adUboBuf:Ho,adUboCpu:jo,meshUboStride:Fl,meshUboFloats:ia,meshUboCap:Zl,meshUboBuf:Xo,meshUboCpu:Jo,blitUboStride:Ol,blitUboFloats:ra,blitUboCap:Ql,blitUboBuf:Zo,blitUboI32:Qo,blurCsUboStride:la,blurCsUboFloats:qo,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:Wo,cullUboStride:sa,cullUboFloats:Fo,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,glassAwaited:Cc,glassFailed:new Set,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let i=t.pendingMipmaps.length-1;i>=0;i--)t.pendingMipmaps[i].tex===e&&t.pendingMipmaps.splice(i,1)},lost:!1,gen:l.deviceGen};function es(e){if(!e)return t.standImgBg;let i=ma.get(e);return i||(i=d.createBindGroup({layout:Hr,entries:[{binding:0,resource:e},{binding:1,resource:_i}]}),ma.set(e,i)),i}const ec=new WeakMap,tc=new WeakMap,ic=new WeakMap,rc=new WeakMap,lc=new WeakMap;function zr(e,i,r){let s=e;for(let f=0;f<i.length-1;f++){let a=s.get(i[f]);a||(a=new WeakMap,s.set(i[f],a)),s=a}const n=i[i.length-1];let c=s.get(n);return c||(c=r(),s.set(n,c)),c}function sc(e,i,r){const s=e||t.standView,n=i||t.standView,c=r||t.standView;return s===t.standView&&n===t.standView&&c===t.standView?t.standOptBg:zr(ec,[s,n,c],()=>d.createBindGroup({layout:jr,entries:[{binding:0,resource:s},{binding:1,resource:n},{binding:2,resource:c},{binding:3,resource:_i}]}))}function Jr(){return t.frameBg||(t.frameBg=d.createBindGroup({layout:Nl,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function va(e){const i=e*Y*4;if(i>t.maxStorageBytes)return!1;if(i<=t.instBufBytes)return!0;let r=t.instBufBytes;for(;r<i;)r=Math.min(t.maxStorageBytes,r*2);if(r<i)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=r,t.instBuf=d.createBuffer({size:r,usage:ji|nt}),t.frameBg=null,t.cullBg=null,dr(t),!0}function ts(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let r=t.uboCapSlots;for(;r<e;)r*=2;if(r*t.uboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.uboStride)),r<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=r,t.uboBuf=d.createBuffer({size:r*t.uboStride,usage:qt|nt});const s=new Float32Array(r*t.uboFloats);return s.set(t.uboCpu),t.uboCpu=s,t.uboI32=new Int32Array(s.buffer),t.frameBg=null,mr(t),!0}const Zr=76007|1<<20|1<<21;function ac(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]===0&&e[i+25]===0&&e[i+26]===0&&e[i+27]===0)return!0;const s=e[i+5],n=s===0||s===16;if(!n&&s!==1&&s!==11||e[i+20]!==0||e[i+23]!==0||s===0&&e[i+22]!==0||e[i+32]!==0||e[i+35]!==0||!(r>=.25&&r<=16))return!1;const c=e[i],f=e[i+1],a=e[i+2],o=e[i+3],u=e[i+60],v=e[i+61],p=e[i+62],S=e[i+63];if(!(a>0&&o>0&&u<p&&v<S&&c>=-32768&&f>=-32768&&c+a<=32768&&f+o<=32768&&u>=-32768&&v>=-32768&&p<=32768&&S<=32768))return!1;const y=(n?1:0)+.5/r+.125,x=c-u-y,K=f-v-y,E=p-(c+a)-y,W=S-(f+o)-y,z=1+2/r;for(let R=0;R<4;R++){const b=e[i+24+R];if(b===0)continue;const g=1.25*b;if(!(g>0&&g<=32768&&e[i+28+R]===1))return!1;const _=R===0||R===3?x:E,T=R<2?K:W;if(_>g||T>g)continue;const h=Math.max(g-_,0),A=Math.max(g-T,0);if(!(g>z&&h*h+A*A<(g-z)*(g-z)))return!1}return!0}function nc(e,i){if(!l.fastRectOn)return!1;const r=i*Y;return Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0&&e[r+32]===0&&e[r+4]>=0&&e[r+36]===0&&e[r+37]===0&&e[r+38]===0&&e[r+39]===0&&e[r+44]===0&&e[r+45]===0&&e[r+46]===0&&e[r+47]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0}function _a(e,i,r,s,n,c,f){if(!(r>0&&s>0))return!1;const a=i*Y;return Math.round(e[a+5])===0&&e[a+2]>0&&e[a+3]>0&&e[a+4]===0&&e[a+6]<=0&&e[a+20]===0&&e[a+21]===0&&e[a+22]===0&&e[a+23]===0&&e[a+24]<=0&&e[a+25]<=0&&e[a+26]<=0&&e[a+27]<=0&&e[a+32]===0&&e[a+36]===0&&e[a+37]===0&&e[a+38]===0&&e[a+39]===0&&e[a+44]===0&&e[a+45]===0&&e[a+46]===0&&e[a+47]===0&&e[a+53]===0&&e[a+55]===0&&e[a+57]===0&&e[a+59]===0&&e[a]<=0&&e[a+1]<=0&&e[a]+e[a+2]>=r&&e[a+1]+e[a+3]>=s&&e[a+16]<=0&&e[a+17]<=0&&e[a+18]>=r&&e[a+19]>=s&&Math.abs(e[a+11]-1)<=1e-6&&Math.abs(e[a+8]-n)<=1e-6&&Math.abs(e[a+9]-c)<=1e-6&&Math.abs(e[a+10]-f)<=1e-6}function is(e,i,r,s,n,c,f,a,o){let u=c,v=f,p=a,S=0,y=!1;if(i>0&&o===1&&l.fastRectOn&&r<=4096&&s<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===r&&e[3]*n===s&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&_a(e,0,r/n,s/n,e[8],e[9],e[10]))for(u=e[8],v=e[9],p=e[10],y=!0,S=1;S<i&&nc(e,S);){const x=S*Y;if(e[x+8]!==u||e[x+9]!==v||e[x+10]!==p||e[x+11]!==1)break;S++}else if(o>=1&&n>0){const x=r/n,K=s/n;for(;S<i&&_a(e,S,x,K,c,f,a);)S++}return{clearR:u,clearG:v,clearB:p,start:S,usedOpaqueFillClear:y}}function ga(e,i,r,s=!1){const n=Math.min(r-1,i+(s?lo:ro)+1);for(let c=i+1;c<=n;c++){const f=c*Y,a=Math.round(e[f+5]);if(a===15){if(s){for(let u=40;u<60;u++)if(e[f+u]!==0)return-1}return c}if(!(a===0||a===2||s&&(a===1||a===3||a===11||a===16))||e[f+20]!==0)return-1}return-1}function oc(e,i,r,s,n){const c=e.blPyCache,f=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!c||c.gamutP3!==f||c.tw!==r||c.th!==s||c.sc!==n||c.sigma!==i.sigma||c.w!==i.w||c.h!==i.h||c.blPyW!==e.blPyW||c.blPyH!==e.blPyH||!e.blPy?.[c.k]?.view||c.k!==yl(i.sigma*n,3,!1).k||c.bits.length!==i.bits.length)return!1;if(c.px0===i.px0&&c.py0===i.py0&&c.pb0===i.pb0){for(let v=0;v<c.bits.length;v++)if(c.bits[v]!==i.bits[v])return!1;return!t.lost}if(ue.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const a=i.px0-c.px0,o=i.py0-c.py0;return i.pb0-c.pb0!==-o?!1:Rn(c.bits,i.bits,a,o,n)&&!t.lost}function rs(){l.stripsOn=ue.env("INVAR_STRIPS")!=="0",l.fastRectOn=ue.env("INVAR_FAST_RECT")!=="0"}function Qr(){return ue.env("INVAR_STRIPS")==="pieces"?0:so}function Ii(e,i,r,s){return e[i+11]===0&&e[i+6]>0?!0:e[i+11]>0&&e[i+6]<=0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&(e[i+36]!==0||e[i+37]!==0||e[i+38]!==0||e[i+39]!==0)&&e[i+2]>0&&e[i+3]>0?e[i+2]*e[i+3]*r*r>=(s>js?s:js):!1}function el(e,i,r,s,n,c,f,a){if(!l.stripsOn)return!1;const o=i*Y;if((e[o+20]|0)!==0)return!1;const u=Math.round(e[o+5]);if(u!==2&&!(u===0&&Ii(e,o,s,f))||u===0&&e[o+11]>0&&e[o+6]<=0&&!a)return!1;if(l.f32===e)return Pr(i,r,s,0,0,n,c,ci,f)>=0;const p=l.f32;try{return l.f32=e,Pr(i,r,s,0,0,n,c,ci,f)>=0}finally{l.f32=p}}function ls(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0)return!0;if(!(r>0&&ac(e,i,r)))return!1;const s=Math.round(e[i+5]),n=(s===0||s===16?1:0)+1/r+.25,c=e[i],f=e[i+1],a=e[i+2],o=e[i+3];return c-n>=e[i+60]&&f-n>=e[i+61]&&c+a+n<=e[i+62]&&f+o+n<=e[i+63]}function Rr(e,i,r){return l.fastRectOn?Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&ls(e,i,r):!1}function Ur(e,i,r){return Math.round(e[i+5])===1&&(e[i+20]|0)===0&&e[i+4]<=.5&&e[i+6]===0&&e[i+23]>=0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&ls(e,i,r)}function Bi(e,i,r){return!zl.has(r)||e[i+23]<0||r===11&&e[i+23]!==0}function Pi(e,i,r){return!(r!==0&&r!==1&&r!==3&&r!==11&&r!==16||e[i+23]<0||Bi(e,i,r))}function cc(e,i,r,s,n,c,f,a,o,u){const v=r*Y;if(e[v+5]!==i[v+5])return!1;const p=Math.round(e[v+5]);if(e[v+20]!==i[v+20])return!1;const S=e[v+20]|0,y=e[v+23]<0,x=i[v+23]<0;return!(y!==x||x&&(p===7||p===2)&&e[v+6]!==0!=(i[v+6]!==0)||Bi(e,v,p)!==Bi(i,v,p)||Pi(e,v,p)!==Pi(i,v,p)||Ot(e,v,p,n)!==Ot(i,v,p,n)||p===0&&(a.fastRectReady&&Rr(e,v,n)!==Rr(i,v,n)||a.fastRectReady&&e[v+11]===0!=(i[v+11]===0))||S===0&&l.stripsOn&&(p===0||p===2)&&el(e,r,s,n,c,f,o,a.flatReady)!==el(i,r,s,n,c,f,o,u)||p===1&&a.fastGlyphReady&&Ur(e,v,n)!==Ur(i,v,n))}function ss(e,i,r){let s=0;const n=r-3;for(;s<n&&e[s]===i[s]&&e[s+1]===i[s+1]&&e[s+2]===i[s+2]&&e[s+3]===i[s+3];)s+=4;for(;s<r&&e[s]===i[s];)s++;if(s>=r)return{first:r,last:-1};let c=r-1;for(;c>s+3&&e[c]===i[c]&&e[c-1]===i[c-1]&&e[c-2]===i[c-2]&&e[c-3]===i[c-3];)c-=4;for(;c>s&&e[c]===i[c];)c--;return{first:s,last:c}}function hr(e,i,r=null){if(!e||!e.wgpuView)return null;const s=e.wgpuTex;return s&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(s)&&!(r&&r.has(s))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(s))?(e.wgpuView0||(e.wgpuView0=s.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:i}}function xa(e,i=null){const r=e&&e.adTex?e.adTex[e.adCur].view:t.standView,s=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=i||t.standView;return sc(n,r,s)}function as(e,i,r,s,n,c,f,a,o){o===void 0&&(o=Qr());const u=i*Y,v=e[u+20]|0,p=Math.round(e[u+5]),S=n?n[i]:0;if(v===0&&Pi(e,u,p)){const W=!!(c&&p===0&&Rr(e,u,s)),z=!!(f&&p===1&&Ur(e,u,s));let R=!W&&!z&&Ot(e,u,p,s),b=p===0&&Ii(e,u,s,o)?1:0,g=i+1;for(;g<r&&(e[g*Y+20]|0)===0;){const L=g*Y,N=Math.round(e[L+5]);if(N!==p||n&&n[g]!==S||p===0&&c&&Rr(e,L,s)!==W||p===1&&f&&Ur(e,L,s)!==z||!Pi(e,L,N))break;R&&!Ot(e,L,N,s)&&(R=!1),N===0&&Ii(e,L,s,o)&&b++,g++}const T=g<r&&(e[g*Y+20]|0)===0&&(!n||n[g]===S)&&Pi(e,g*Y,Math.round(e[g*Y+5]))&&!((W||z)&&g-i>=Js);if(!T||!a)return{start:i,end:g,pipeKind:p,fastTag:W?"rect":z?"glyph":"",runCore:!1,multi:!1,wantMulti:T,allShort:R,bandableCount:b};(W||z)&&(R=!0);let h=g,A=-1,w=-1;for(;h<r&&(e[h*Y+20]|0)===0;){const L=h*Y,N=Math.round(e[L+5]);if(n&&n[h]!==S||!Pi(e,L,N))break;const D=N===0&&c&&Rr(e,L,s)?0:N===1&&f&&Ur(e,L,s)?1:-1;if(D>=0){if(D!==A&&(A=D,w=h),h-w+1>=Js){h=w;break}}else A=-1,w=-1;R&&!Ot(e,L,N,s)&&(R=!1),N===0&&Ii(e,L,s,o)&&b++,h++}return h===g?{start:i,end:g,pipeKind:p,fastTag:W?"rect":z?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:R,bandableCount:b}:{start:i,end:h,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:R,bandableCount:b}}const y=Bi(e,u,p);let x=p!==9&&Ot(e,u,p,s),K=v===0&&(p===2||p===0&&Ii(e,u,s,o))?1:0,E=i+1;for(;E<r&&(e[E*Y+20]|0)===v;){const W=E*Y,z=Math.round(e[W+5]);if(z===8||z===14||z===15||z!==p||Bi(e,W,z)!==y||n&&n[E]!==S)break;x&&!Ot(e,W,z,s)&&(x=!1),v===0&&(z===2||z===0&&Ii(e,W,s,o))&&K++,E++}return{start:i,end:E,pipeKind:p,fastTag:"",runCore:y,multi:!1,wantMulti:!1,allShort:x,bandableCount:K}}function ns(e,i){_e="failed",i&&ue.log(i),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(Oi(t),fi(0,()=>Jt("wgpu-shader-compile-error",!0)))})}function ba(){if(_e==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!Se)try{Se=d.createShaderModule({label:"invar-core-full",code:ho})}catch(i){return ns(e,"invar webgpu invar-core-full compile error: "+i),{mod:null,validPromise:Promise.resolve(null)}}if(!rt){const i=Se;_e="validating",rt=(async()=>{try{if(i&&typeof i.getCompilationInfo=="function"){const r=await Promise.race([i.getCompilationInfo(),new Promise((s,n)=>{t.fullCoreCancel=()=>s({__cancelled:!0});const c=()=>{if(fc()){t.fullCoreTimer=setTimeout(c,rl());return}t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))};t.fullCoreTimer=setTimeout(c,rl())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(r&&r.__cancelled)return _e="failed",null;if(r&&Array.isArray(r.messages)&&r.messages.some(s=>s&&s.type==="error")){const s=r.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return ns(e,"invar webgpu invar-core-full compile error: "+s),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(_e="failed",null):(_e="validated",i)}catch(r){return ns(e,"invar webgpu invar-core-full compile error: "+r),null}})()}return{mod:Se,validPromise:rt}}function uc(){return _e==="validated"&&Se?Promise.resolve(Se):ba().validPromise}function fc(){if(t.fullCoreSync)return!1;let e=!1;for(const i of t.pipelineJobs.values())if(i.useCore){if(!i.late)return!1;e=!0}return e}function pc(){return t.fullCoreSync=!0,ba().mod}function os(e,i){const r=e==="glyph"?Vt():Ei();return{layout:Il,vertex:{module:r,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:r,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:i,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function tl(e,i,r,s,n=!1){const c=e===-1?31:e;if(c<0||c>31)return-1;const f=i===I?0:i==="rgba8unorm"?4:-1;return f<0?-1:(n?256:0)|c<<3|f|(r==="destout"?2:0)|(s?1:0)}function Ot(e,i,r,s=0){return!((Zr&1<<r)===0||e[i+32]!==0||!ls(e,i,s)||e[i+53]!==0||e[i+55]!==0||e[i+57]!==0||e[i+59]!==0||(r===0||r===5)&&(e[i+21]!==0||e[i+22]!==0||e[i+23]!==0))}function il(e,i,r,s=!1,n=null){const c=n||te;return{layout:Il,vertex:{module:c,entryPoint:"vs_main"},fragment:{module:c,entryPoint:"fs_main",constants:s?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:i,blend:r==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function rl(){const e=Number(ue.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function ll(e){if(e.timer||e.finished||t.lost||l.stopped)return;const i=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)){if(e.late){e.overdue=!0,e.inFlight&&(e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),ue.log("invar webgpu glass pipeline overdue ("+e.key+"): drawn without it"),Xi();return}if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const r=t.pipelineQueue.indexOf(e);r>=0&&t.pipelineQueue.splice(r,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(Oi(t),!t.lost&&!l.stopped&&t.gen===i&&l.deviceGen===i&&l.activeBackendKind==="webgpu"&&fi(0,()=>Jt("wgpu-pipeline-timeout:"+e.key,!0))):Xi()}},rl())}function Xi(){if(t.lost||l.stopped||t.gen!==l.deviceGen){Oi(t);return}for(;t.pipelineInFlight<Zs&&t.pipelineQueue.length>0;){const e=l.wgpuFramePipelinesPending>0?t.pipelineQueue.findIndex(n=>!n.late):0;if(e<0)break;const i=t.pipelineQueue.splice(e,1)[0];if(i.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){i.timer&&(clearTimeout(i.timer),i.timer=0),i.finished=!0,i.settle(null),Oi(t);return}i.inFlight=!0,t.pipelineInFlight++,i.late&&ll(i);const r=t.gen;let s;try{if(i.fastTag){const n=os(i.fastTag,i.format);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(n):Promise.resolve(d.createRenderPipeline(n))}else if(i.useCore&&_e!=="validated")s=uc().then(n=>{if(!n||i.finished||i.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const c=il(i.kind,i.format,i.blendMode,i.shortClip,n);return typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(c):d.createRenderPipeline(c)});else{const n=i.useCore?Se:te,c=il(i.kind,i.format,i.blendMode,i.shortClip,n);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(c):Promise.resolve(d.createRenderPipeline(c))}}catch(n){s=Promise.reject(n)}s.then(n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;if(i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){i.settle(null),Oi(t);return}if(!n){t.pipelinePromises.delete(i.key),i.settle(null),i.urgent?(Oi(t),fi(0,()=>Jt("wgpu-pipeline-null:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Xi());return}i.fastTag?t.fastPipes.set(i.fastTag+":"+i.format,n):(t.pipelines.set(i.key,n),i.idx>=0&&(t.pipeArr[i.idx]=n)),t.pipelinePromises.delete(i.key),i.settle(n),Xi(),l.wgpuFramePipelinesPending===0&&ue.requestFrame()},n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.pipelinePromises.delete(i.key),ue.log("invar webgpu pipeline error ("+i.key+"): "+n),i.settle(null),i.urgent?(Oi(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&fi(0,()=>Jt("wgpu-pipeline-error:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Xi())})}}function Xe(e,i,r,s=!1,n=!1,c=!1,f=!1){_r(e)||(c=!0);const a=tl(e,i,r,n,c);if(a>=0){const S=t.pipeArr[a];if(S)return Promise.resolve(S)}const o=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,u=t.pipelines.get(o);if(u)return a>=0&&(t.pipeArr[a]=u),Promise.resolve(u);if(t.lost||l.stopped)return Promise.resolve(null);const v=t.pipelinePromises.get(o);if(v){if(s){const S=t.pipelineJobs.get(o);S&&!S.finished&&(S.urgent||(S.late=S.overdue=!1,S.urgent=!0,l.wgpuFramePipelinesPending++),ll(S));const y=t.pipelineQueue.findIndex(x=>x.key===o);if(y>0){const[x]=t.pipelineQueue.splice(y,1);t.pipelineQueue.unshift(x)}}return v}l.wgpuPipelinesPending++,s&&l.wgpuFramePipelinesPending++;const p=new Promise(S=>{let y=!1;const x=E=>{y||(y=!0,t.pipelineWaiters.delete(x),S(E))};t.pipelineWaiters.add(x);const K={key:o,idx:a,kind:e,format:i,blendMode:r,shortClip:n,useCore:c,urgent:s,late:f,resolve:x,settle:x,timer:0,inFlight:!1,finished:!1,timedOut:!1,overdue:!1};t.pipelineJobs.set(o,K),f||ll(K),s||f?t.pipelineQueue.unshift(K):t.pipelineQueue.push(K),Xi()});return t.pipelinePromises.set(o,p),p}function R0(e,i,r,s=!1,n=!1){_r(e)||(n=!0);const c=tl(e,i,r,s,n);if(c>=0){const o=t.pipeArr[c];if(o)return o}const f=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(f);return a?(c>=0&&(t.pipeArr[c]=a),a):(Xe(e,i,r,!0,s,n),null)}function Ti(e,i){const r=e+":"+i,s=t.fastPipes.get(r);if(s)return Promise.resolve(s);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+r,c=t.pipelinePromises.get(n);if(c)return c;l.wgpuPipelinesPending++;const f=new Promise(a=>{let o=!1;const u=p=>{o||(o=!0,t.pipelineWaiters.delete(u),a(p))};t.pipelineWaiters.add(u);const v={key:n,idx:-1,kind:-1,fastTag:e,format:i,blendMode:"premul",shortClip:!1,urgent:!1,resolve:u,settle:u,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),ll(v),t.pipelineQueue.push(v),Xi()});return t.pipelinePromises.set(n,f),f}function Li(e,i,r=!1){const s=e+":"+i,n=t.fastPipes.get(s);if(n)return n;if(r)try{const c=d.createRenderPipeline(os(e,i));return t.fastPipes.set(s,c),c}catch{return null}return l.firstFrameSubmitted&&Ti(e,i),null}function Tt(e,i,r,s=!1,n=!1){_r(e)||(n=!0);const c=tl(e,i,r,s,n);if(c>=0&&t.pipeArr[c])return!0;const f=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(f);return a?(c>=0&&(t.pipeArr[c]=a),!0):!1}function cs(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,i=[()=>Ti("rect",I),()=>Ti("flat",I),()=>Ti("glyph",I),()=>Xe(-1,I,"premul",!1,!1,!1),()=>Xe(-1,I,"premul",!1,!0,!1)];for(const n of Ml)i.push(()=>Xe(n,I,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])i.push(()=>Xe(n,I,"premul",!1,!0,!1));if(I!=="rgba8unorm"){i.push(()=>Xe(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of Ml)i.push(()=>Xe(n,"rgba8unorm","premul",!1,!1,!1))}let r=0;const s=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;r<i.length&&n<2&&t.pipelineQueue.length<Zs;)i[r++](),n++;r<i.length&&(t.prewarmTimer=setTimeout(s,32))};t.prewarmTimer=setTimeout(s,120)}async function dc({requireKind0:e=!1,minimal:i=!1}={}){const r=[];if(i&&!e){r.push(Ti("rect",I)),r.push(Ti("glyph",I));for(const c of co)r.push(Xe(c,I,"premul",!1,!1,!1))}else{r.push(Ti("rect",I)),r.push(Ti("flat",I)),r.push(Ti("glyph",I));const c=I==="rgba8unorm"?["rgba8unorm"]:[I,"rgba8unorm"];for(const f of c){r.push(Xe(-1,f,"premul",!1,!1,!1)),f===I&&r.push(Xe(-1,f,"premul",!1,!0,!1));for(const a of oo){const o=e&&f===I&&a===0,u=!zl.has(a);r.push(Xe(a,f,a===9?"destout":"premul",o,!1,u)),!u&&(a===0||a===11)&&r.push(Xe(a,f,"premul",!1,!1,!0)),f===I&&(a===0||a===1||a===2||a===7||a===11||a===16)&&r.push(Xe(a,f,"premul",!1,!0,u))}}}const s=t.gen;Ui&&r.push(Ui);const n=d.lost&&typeof d.lost.then=="function"?d.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(r).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===s&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+I+":premul:0:0")||fi(0,()=>Jt("wgpu-pipeline-error:0:"+I,!0)))}function mc(e,i,r,s){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(i>0&&r>0)||i>n||r>n)return!1;if(!e.cv||e.cv.w!==i||e.cv.h!==r){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const c=d.createTexture({size:[i,r,1],format:I,usage:at|it});e.cv={tex:c,view:c.createView(),w:i,h:r},e.cvOk=!1}if(s&&(!e.cv2||e.cv2.w!==i||e.cv2.h!==r)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const c=d.createTexture({size:[i,r,1],format:I,usage:at|it});e.cv2={tex:c,view:c.createView(),w:i,h:r}}return!0}function sl(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let r=t.blitUboCap;for(;r<e;)r*=2;if(r*t.blitUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blitUboStride)),r<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=r,t.blitUboBuf=d.createBuffer({size:r*t.blitUboStride,usage:qt|nt});const s=new Int32Array(r*t.blitUboFloats);return s.set(t.blitUboI32),t.blitUboI32=s,2}function us(e){let i=$l.get(e);if(!i){const r=Lr();i=Gr("blit:"+e,{layout:ua,vertex:{module:r,entryPoint:"vs_blit"},fragment:{module:r,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),$l.set(e,i)}return i}function fs(e){return zr(rc,[t.blitUboBuf,e],()=>d.createBindGroup({layout:Yl,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function al(e,i,r,s,n,c,f,a,o,u=null){const v=i.blitCursor++,p=sl(i.blitCursor);if(p===0)return-1;p===2&&(i.grew=!0);const S=v*t.blitUboFloats;t.blitUboI32[S+0]=a|0,t.blitUboI32[S+1]=o|0,t.blitUboI32[S+2]=0,t.blitUboI32[S+3]=0;const y=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return y.setViewport(0,0,c,f,0,1),u?y.setScissorRect(u[0],u[1],u[2],u[3]):y.setScissorRect(0,0,c,f),y.setPipeline(us(n)),y.setBindGroup(0,fs(r),[v*t.blitUboStride]),y.draw(3,1,0,0),y.end(),1}t.blitIntoView=(e,i,r,s,n,c,f,a)=>{t.blitUboI32[0]=f|0,t.blitUboI32[1]=a|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,de.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const o=e.beginRenderPass({colorAttachments:[{view:r,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});o.setViewport(0,0,n,c,0,1),o.setScissorRect(0,0,n,c),o.setPipeline(us(s)),o.setBindGroup(0,fs(i),[0]),o.draw(3,1,0,0),o.end()};function Dr(e,i,r,s,n,c,f,a){let o=!0;for(;o&&s>i&&n>r;){o=!1;for(let u=0;u<a.length&&s>i&&n>r;u++){const v=a[u];v[0]<=i&&v[2]>=s&&(v[1]<=r&&v[3]>r&&(r=v[3],o=!0),v[3]>=n&&v[1]<n&&(n=v[1],o=!0)),n>r&&v[1]<=r&&v[3]>=n&&(v[0]<=i&&v[2]>i&&(i=v[2],o=!0),v[2]>=s&&v[0]<s&&(s=v[0],o=!0))}}s>i&&n>r&&e.push([i,r,s-i,n-r,c,f])}function vc(e,i,r,s,n,c,f,a){if(!(n>0&&c>0)||$s())return!1;const{bx0:o,bx1:u,dx:v}=a,p=c-a.by1Gl,S=c-a.by0Gl,y=-a.dy,x=u-o,K=S-p;if(x<=0||K<=0||Math.abs(v)>=x||Math.abs(y)>=K)return!1;const E=[];for(let A=0;A<f.length;A++){const w=f[A],L=Math.max(0,w[0]),N=Math.max(0,w[1]),D=Math.min(n,w[0]+w[2]),j=Math.min(c,w[1]+w[3]);D>L&&j>N&&E.push([L,N,D,j])}const W=[];p>0&&Dr(W,0,0,n,p,0,0,E),S<c&&Dr(W,0,S,n,c,0,0,E),o>0&&Dr(W,0,p,o,S,0,0,E),u<n&&Dr(W,u,p,n,S,0,0,E);const z=Math.max(o,o+v),R=Math.min(u,u+v),b=Math.max(p,p+y),g=Math.min(S,S+y);if(R>z&&g>b&&Dr(W,z,b,R,g,-v,-y,E),W.length===0)return!0;const _=sl(i.blitCursor+W.length);if(_===0)return!1;_===2&&(i.grew=!0);const T=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});T.setViewport(0,0,n,c,0,1),T.setPipeline(us(I));const h=fs(r);for(let A=0;A<W.length;A++){const w=W[A],L=i.blitCursor++,N=L*t.blitUboFloats;t.blitUboI32[N+0]=w[4]|0,t.blitUboI32[N+1]=w[5]|0,t.blitUboI32[N+2]=0,t.blitUboI32[N+3]=0,T.setScissorRect(w[0],w[1],w[2],w[3]),T.setBindGroup(0,h,[L*t.blitUboStride]),T.draw(3,1,0,0)}return T.end(),!0}function ps(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let r=t.postUboCap;for(;r<e;)r*=2;if(r*t.postUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.postUboStride)),r<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=r,t.postUboBuf=d.createBuffer({size:r*t.postUboStride,usage:qt|nt});const s=new Float32Array(r*t.postUboFloats);return s.set(t.postUboCpu),t.postUboCpu=s,2}function ds(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let r=Math.max(64,t.blurCsUboCap||64);for(;r<e;)r*=2;if(r*t.blurCsUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),r<e)return 0;const s=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=r,t.blurCsUboBuf=d.createBuffer({size:r*t.blurCsUboStride,usage:qt|nt});const n=new Float32Array(r*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),s?2:1}function _c(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:r,sampler:{type:"filtering"}},{binding:4,visibility:r,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=d.createShaderModule({label:"invar-blur-cs",code:po})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,ue.log("invar webgpu blur compute setup failed (staying on render pass): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.blurCsFailed=!0,t.blurCsReady=!1,ue.log("invar webgpu blur compute setup scope error (staying on render pass): "+(s.message||s)))},()=>{}),!0}function gc(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!_c())return;t.blurCsCompiling=!0;const e=t.gen,i=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(i.map(r=>d.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:r}}))).then(r=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:r[0],down4:r[1],blurHv:r[2],blurHvWide:r[3],blurHvDual:r[4]},t.blurCsReady=!0}},r=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,ue.log("invar webgpu blur compute compile failed (staying on render pass): "+r)})}function Ji(e){if(!(e>.3))return!0;const i=Math.ceil(e*3);return i+(i&1)<=Zn}function ms(e=!1){return ue.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||gc(),!1)}function xc(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:r,buffer:{type:"read-only-storage"}},{binding:2,visibility:r,buffer:{type:"storage"}},{binding:3,visibility:r,buffer:{type:"storage"}},{binding:4,visibility:r,buffer:{type:"storage"}},{binding:5,visibility:r,buffer:{type:"storage"}}]}),t.cullCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=d.createShaderModule({label:"invar-cull-cs",code:xo})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,ue.log("invar webgpu cull compute setup failed (staying on direct draw): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.cullCsFailed=!0,t.cullCsReady=!1,ue.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(s.message||s)))},()=>{}),!0}function bc(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!xc())return;t.cullCsCompiling=!0;const e=t.gen,i=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(i.map(async r=>d.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:r}}))).then(r=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.cullCsFailed=!0;return}t.cullCsPipes={count:r[0],scan:r[1],scatter:r[2]},t.cullCsReady=!0}},r=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,ue.log("invar webgpu cull compute compile failed (staying on direct draw): "+r)})}function hc(e=!1){return!pr()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||bc(),!1)}function yc(e,i){const r=`fast:${e}:${i}`,s=t.cullRenderPipes.get(r);if(s)return s;if(t.cullRenderFailed.has(r)||t.cullRenderPending.has(r)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(r),null;t.cullRenderPending.add(r);const n=t.gen;let c;try{const f=os(e,i);f.vertex={...f.vertex,constants:{USE_CULL_IDX:!0}},c=d.createRenderPipelineAsync(f)}catch(f){return t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),ue.log("invar webgpu cull fast pipeline error ("+r+"): "+f),null}return c.then(f=>{if(t.cullRenderPending.delete(r),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!f){t.cullRenderFailed.add(r);return}t.cullRenderPipes.set(r,f)}},f=>{t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),ue.log("invar webgpu cull fast pipeline compile failed ("+r+"): "+f)}),null}function wc(e,i,r,s){const n=`basic:${e}:${i}:${r}:${s?1:0}`,c=t.cullRenderPipes.get(n);if(c)return c;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const f=t.gen;let a;try{const o=il(e,i,r,s,te);o.vertex={...o.vertex,constants:{USE_CULL_IDX:!0}},a=d.createRenderPipelineAsync(o)}catch(o){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),ue.log("invar webgpu cull basic pipeline error ("+n+"): "+o),null}return a.then(o=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==f||l.deviceGen!==f||l.activeBackendKind!=="webgpu")){if(!o){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,o)}},o=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),ue.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+o)}),null}function vs(e,i,r){let s=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const o=!!t.cullIdxBuf;let u=Math.max(65536,t.cullIdxCap||65536);for(;u<e;)u*=2;if(u*4>t.maxStorageBytes&&(u=Math.floor(t.maxStorageBytes/4)),u<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=u,t.cullIdxBuf=d.createBuffer({size:u*4,usage:ji|nt}),t.frameBg=null,t.cullBg=null,o&&(s=!0)}if(Math.max(16,i*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||i>t.cullWgCap){const o=!!t.wgCountsBuf;let u=Math.max(512,t.cullWgCap||512);for(;u<i;)u*=2;if(u*4>t.maxStorageBytes&&(u=Math.floor(t.maxStorageBytes/4)),u<i)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=u,t.wgCountsBuf=d.createBuffer({size:u*4,usage:ji|nt}),t.wgOffsetsBuf=d.createBuffer({size:u*4,usage:ji|nt}),t.cullBg=null,o&&(s=!0)}if(Math.max(64,r*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||r>t.indirectCap){const o=!!t.indirectBuf;let u=Math.max(64,t.indirectCap||64);for(;u<r;)u*=2;if(u*16>t.maxStorageBytes&&(u=Math.floor(t.maxStorageBytes/16)),u<r)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=u,t.indirectBuf=d.createBuffer({size:u*16,usage:ji|eo|nt}),t.cullBg=null,o&&(s=!0)}if(Math.max(t.cullUboStride,r*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||r>t.cullUboCap){const o=!!t.cullUboBuf;let u=Math.max(64,t.cullUboCap||64);for(;u<r;)u*=2;if(u*t.cullUboStride>t.maxUboBufBytes&&(u=Math.floor(t.maxUboBufBytes/t.cullUboStride)),u<r)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=u,t.cullUboBuf=d.createBuffer({size:u*t.cullUboStride,usage:qt|nt});const v=new Float32Array(u*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,vr(t),o&&(s=!0)}return s?2:1}function ha(){return t.cullBg||(t.cullBg=d.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function Qe(e,i,r,s,n,c,f,a,o,u,v,p,S,y=0,x=null,K=0,E=0,W=0,z=0,R=0,b=0,g=0,_=0,T=0){const h=i.blurCsCursor++,A=ds(i.blurCsCursor);if(A===0)return-1;A===2&&(i.grew=!0);const w=h*t.blurCsUboFloats,L=t.blurCsUboCpu,N=t.blurCsUboU32;N[w+0]=o>>>0,N[w+1]=u>>>0,N[w+2]=p>>>0,N[w+3]=S>>>0,L[w+4]=f,L[w+5]=a,L[w+6]=1/n,L[w+7]=1/c,L[w+8]=y,L[w+9]=K,L[w+10]=E,L[w+11]=T,L[w+12]=W,L[w+13]=z,L[w+14]=R,L[w+15]=b,L[w+16]=g,L[w+17]=_,L[w+18]=0,L[w+19]=0;const D=x||t.standView,j=zr(lc,[t.blurCsUboBuf,s,D,v],()=>d.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:s},{binding:2,resource:D},{binding:3,resource:_i},{binding:4,resource:v}]}));e.setPipeline(r),e.setBindGroup(0,j,[h*t.blurCsUboStride]);const ne=r===t.blurCsPipes.blurHv||r===t.blurCsPipes.blurHvWide||r===t.blurCsPipes.blurHvDual,F=T?p+2:p,P=T?S+2:S,k=ne?F+3>>2:F+15>>4,U=ne?P+63>>6:P+15>>4;return e.dispatchWorkgroups(Math.max(1,k),Math.max(1,U),1),1}function _s(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let r=t.adUboCap;for(;r<e;)r*=2;if(r*t.adUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.adUboStride)),r<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=r,t.adUboBuf=d.createBuffer({size:r*t.adUboStride,usage:qt|nt});const s=new Float32Array(r*t.adUboFloats);return s.set(t.adUboCpu),t.adUboCpu=s,2}function Sc(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let r=t.meshUboCap;for(;r<e;)r*=2;if(r*t.meshUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.meshUboStride)),r<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=r,t.meshUboBuf=d.createBuffer({size:r*t.meshUboStride,usage:qt|nt});const s=new Float32Array(r*t.meshUboFloats);return s.set(t.meshUboCpu),t.meshUboCpu=s,!0}function Ut(e,i,r,s=!1,n=!1,c=!1){_r(e)||(c=!0);const f=tl(e,i,r,n,c);if(f>=0){const u=t.pipeArr[f];if(u)return u}const a=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,o=t.pipelines.get(a);if(o)return f>=0&&(t.pipeArr[f]=o),o;if(s)try{const u=c?pc():te;if(!u)return null;const v=d.createRenderPipeline(il(e,i,r,n,u));return t.pipelines.set(a,v),f>=0&&(t.pipeArr[f]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&Xe(e,i,r,!1,!0,c),Ut(e,i,r,!1,!1,c)):(Xe(e,i,r,!0,!1,c),null)}function gs(){return l.rendering||or>=0||l.refFrameName!==null}function nl(e,i,r,s,n="premul"){if(r||gs())return Ut(e,i,n,r,s,!0);const c=f=>{t.glassFailed.has(`${e}:${i}:${n}:${f?1:0}:1`)||Xe(e,i,n,!1,f,!0,!0)};if(s){if(Tt(e,i,n,!0,!0))return Ut(e,i,n,!1,!0,!0);l.firstFrameSubmitted&&c(!0)}return Tt(e,i,n,!1,!0)?Ut(e,i,n,!1,!1,!0):(c(!1),null)}function xs(e){if(e&&e.glassMissing){for(const i of e.glassMissing)if(t.pipelines.has(i))return!0}return!1}function kc(e){let i=null;if(e&&!e.destroyed&&e.glassMissing)for(const r of e.glassMissing){const s=t.pipelineJobs.get(r);s&&!s.finished&&!s.overdue&&(i||(i=[])).push(r)}return i}function Cc(){for(let e=0;e<As;e++){const i=Zt[e];if(i&&(i.closed||i.closing))continue;const r=e===l.winActive?l.wgpuWin:i&&i.wgpuWin;if(r&&!r.destroyed&&(xs(r)||kc(r)))return!0}return!1}function Pc(e,i){const r=i*Y,s=Math.round(e[r+5]);let n=e[r+8],c=e[r+9],f=e[r+10],a=e[r+11];if(s===5){if(e[r+22]<-.5)return null}else{const u=Math.min(Math.max((a-.105)/.2,0),1),v=a<.46?0:(a-.404)/.596;if(Math.max(n,c,f)-Math.min(n,c,f)>.08)a=Math.max(a,.404);else if(.2126*n+.7152*c+.0722*f<.35){a=.41+.59*v;const p=v**1.5,S=34/255*(1-p);n=(S+n*p)/a,c=(S+c*p)/a,f=(S+f*p)/a}else{a=.525+.475*v**1.35;const p=253/255*(1-v);n=p+n*v,c=p+c*v,f=p+f*v}a*=u*u*(3-2*u)}if(a*=e[r+15],!(a>0))return null;const o=new Float32Array(e.subarray(r,r+Y));return o[5]=0,o[6]=0,o[7]=0,o[8]=n,o[9]=c,o[10]=f,o[11]=Math.min(a,1),o[12]=o[13]=o[14]=o[15]=0,o[36]>0||o[37]>0||o[38]>0||o[39]>0||(o[36]=o[37]=o[38]=o[39]=o[4]),o[20]=0,(s!==5||o[23]<0)&&(o[21]=o[22]=o[23]=0),o}function Gr(e,i){const r=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",s=t.gen;r&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));let n;try{n=d.createRenderPipeline(i)}catch(c){throw r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),c}return r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(c=>{if(l.stopped||t.lost||t.gen!==s||l.deviceGen!==s||l.activeBackendKind!=="webgpu")return;const f=c.find(Boolean);f&&(ue.log("invar webgpu sync pipeline scope error ("+e+"): "+(f.message||f)),fi(0,()=>Jt("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function ya(e="rgba8unorm"){let i=Kl.get(e);if(!i)try{const r=Yr();i=Gr("mip:"+e,{layout:Oo,vertex:{module:r,entryPoint:"vs_mip"},fragment:{module:r,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),Kl.set(e,i)}catch{return e!=="rgba8unorm"?ya("rgba8unorm"):null}return i}t.getMipPipeline=ya;function Tc(e,i){const r=`${e}:${i}`;let s=t.postPipes.get(r);if(!s){const n=$r();s=Gr("post:"+r,{layout:aa,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:i}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(r,s)}return s}function bs(e){let i=t.adPipes.get(e);if(!i){const r=ki();i=Gr("ad:"+e,{layout:na,vertex:{module:r,entryPoint:"vs_ad_quad"},fragment:{module:r,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,i)}return i}function Lc(e){let i=t.meshPipes.get(e);if(!i){const r=Ci();let s,n=15;e===0?s={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?s={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?s={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,s={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),i=Gr("mesh:"+e,{layout:oa,vertex:{module:r,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:r,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:s,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,i)}return i}function ft(e,i,r,s){const n=d.createTexture({size:[e,i,1],format:r,usage:s});return{tex:n,view:n.createView(),w:e,h:i,fmt:r}}function yr(e,i){if(i)if(e&&e.deferDestroy)e.deferDestroy.push(i);else try{i.destroy()}catch{}}function Mi(e,i){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const r=e.deferDestroy;if(e.deferDestroy=[],i&&typeof de.onSubmittedWorkDone=="function")de.onSubmittedWorkDone().then(()=>{for(const s of r)try{s.destroy()}catch{}},()=>{});else for(const s of r)try{s.destroy()}catch{}}function Mc(e,i,r,s,n,c=null){e.lvSets||(e.lvSets=new Map);const f=s+":"+n;let a=e.lvSets.get(f);if(!a||a.w<i||a.h<r){const o=Math.max(a?a.w:0,i),u=Math.max(a?a.h:0,r);if(a){if(a.lv)for(const R of a.lv)R&&R.tex&&yr(c,R.tex);if(a.lvTmp)for(const R of a.lvTmp)R&&R.tex&&yr(c,R.tex)}const v=R=>at|it|(R==="rgba8unorm"?Vr:0)|At|Pt,p=v(s),S=v(n),y=o+1>>1,x=u+1>>1,K=y+1>>1,E=x+1>>1,W=K+1>>1,z=E+1>>1;a={lv:[ft(o,u,s,p),ft(y,x,n,S),ft(K,E,n,S),ft(W,z,n,S),ft(o,u,n,S)],lvTmp:[null,ft(y,x,n,S),ft(K,E,n,S),ft(W,z,n,S)],w:o,h:u},e.lvSets.set(f,a)}e.lv=a.lv,e.lvTmp=a.lvTmp,e.lvW=a.w,e.lvH=a.h}function wa(e,i,r,s=null){if(e.lensLv&&e.lensW>=i&&e.lensH>=r)return;const n=Math.max(e.lensW||0,i),c=Math.max(e.lensH||0,r);if(e.lensLv)for(const p of e.lensLv)p&&p.tex&&yr(s,p.tex);const f=at|it|Vr|At,a=n+1>>1,o=c+1>>1,u=a+1>>1,v=o+1>>1;e.lensLv=[ft(n,c,"rgba8unorm",f),ft(a,o,"rgba8unorm",f),ft(u,v,"rgba8unorm",f),ft(n,c,"rgba8unorm",f)],e.lensW=n,e.lensH=c}function zc(e,i,r,s,n=null){e.blTex||(e.blTex=[null,null,null,null]);const c=e.blTex[i];if(c&&c.w===r&&c.h===s)return c;c&&c.tex&&yr(n,c.tex);const f=at|it|At|Pt;return e.blTex[i]=ft(r,s,"rgba8unorm",f),e.blTex[i]}function Sa(e,i,r,s=null){if(e.blPy&&e.blPyW>=i&&e.blPyH>=r)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,i),c=Math.max(e.blPyH||0,r);if(e.blPy)for(const y of e.blPy)y&&y.tex&&yr(s,y.tex);const f=at|it|Vr|At|Pt,a=n+1>>1,o=c+1>>1,u=a+1>>1,v=o+1>>1,p=u+1>>1,S=v+1>>1;e.blPy=[ft(n,c,"rgba8unorm",f),ft(a,o,"rgba8unorm",f),ft(u,v,"rgba8unorm",f),ft(p,S,"rgba8unorm",f),ft(n,c,"rgba8unorm",f)],e.blPyW=n,e.blPyH=c}function ka(e){return e.glassSlots||(e.glassSlots=Array.from({length:Er},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,gamutP3:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function Ca(e){if(!e.adTex){const i=at|it|At|Pt;e.adTex=[ft(Xt,1,"rgba8unorm",i),ft(Xt,1,"rgba8unorm",i)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=ft(xl,Xt,"rgba8unorm",at|it)),!e.veilTex){const i=at|it|At|Pt;e.veilTex=[ft(Fi,1,"rgba8unorm",i),ft(Fi,1,"rgba8unorm",i)],e.veilCur=0}}function Pa(e,i){const r=i.k>0?.55:.3;return i.dualScale&&i.sg<=r?i.k>0?e.lvTmp[i.k]:e.lv[4]:i.progressive||i.contained&&i.k===0?e.lv[4]:e.lv[i.k]}function Rc(e,i,r,s){const[n,c]=Bs(e),f=e.progressive?0:e.k,a=1<<f,o=Hi(),u=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)ui[v]=e.gb[v];if(Vs.set(e.shape),Ws.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,Ze[0]=o/a/r,Ze[1]=o/a/s,Ze[2]=-e.px0/a/r,Ze[3]=-u/a/s,e.progressive){const v=e.h-(e.visY+e.visH);Ke[0]=(e.visX+.5)/r,Ke[1]=(v+.5)/s,Ke[2]=(e.visX+e.visW-.5)/r,Ke[3]=(v+e.visH-.5)/s}else Ke[0]=.5/r,Ke[1]=.5/s,Ke[2]=(n[f]-.5)/r,Ke[3]=(c[f]-.5)/s;return i}function Ta(e,i,r,s){const n=ka(e),c=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;for(let f=0;f<Er;f++){const a=n[f];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let u=0;u<r.length;u++)if(a.key[u]!==r[u]){o=!1;break}if(!(!o||!Mn(a.grab,i))&&Wn(a.under,a.refs,s))return a}for(let f=0;f<Er;f++){const a=n[f];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let v=0;v<r.length;v++)if(a.key[v]!==r[v]){o=!1;break}if(!o)continue;const u=Un(a,i,s,r[2]);if(u&&Vn(a.under,a.refs,s,u[0],u[1],i,a.grab,r[2],r[0],r[1]))return a}return null}function Uc(e,i,r,s,n,c=null){const f=ka(i),a=Pa(i,r);let o=-1,u=1/0,v=-1,p=1/0;for(let z=0;z<Er;z++){if(n&&n.has(z)||nr.has(f[z]))continue;const R=f[z];if(!R.valid){o=z;break}R.lastFrame<u&&(u=R.lastFrame,o=z),R.tex&&R.bw===a.w&&R.bh===a.h&&R.fmt===a.fmt&&R.lastFrame<p&&(p=R.lastFrame,v=z)}o>=0&&f[o].valid&&v>=0&&(p===u||p<s-1)&&(o=v),o<0&&(o=0);const S=f[o],y=S.tex,x=S.view,K=S.bw,E=S.bh,W=S.fmt;if(S.tex=a.tex,S.view=a.view,S.bw=a.w,S.bh=a.h,S.fmt=a.fmt,S.valid=!1,S.refs=null,S.lastFrame=s,y&&K===a.w&&E===a.h&&W===a.fmt)a.tex=y,a.view=x;else{y&&yr(c,y);const z=at|it|(a.fmt==="rgba8unorm"?Vr:0)|At|Pt,R=d.createTexture({size:[a.w,a.h,1],format:a.fmt,usage:z});a.tex=R,a.view=R.createView()}return{slot:S,idx:o}}function Dc(e,i,r,s){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,Y*64))&&(e.under=new Float32Array(Math.max(l.underNowN,Y)));const n=e.under;let c=null,f=0;for(let o=0;o<l.underPicked;o++){const u=l.underIdx[o]*Y,v=l.f32[u+20];if(v<0){const p=Os.get(v);if(!p||v===l.f32[s*Y+20])return;(c??=[])[o]=p}for(let p=0;p<Y;p++)n[f+p]=l.f32[u+p];f+=Y}for(let o=0;o<l.underRowsN;o+=2){const u=l.underRows[o]*Y,v=l.underRows[o+1]*Y;n.set(l.f32.subarray(u,v),f),f+=v-u}e.underN=l.underNowN,e.picked=l.underPicked,e.key=r.slice(),e.grab={...i,shape:i.shape.slice(0,i.n*4),rad:i.rad.slice(0,i.n*4),edge:i.edge?i.edge.slice():null};const a=s*Y;e.gx=l.f32[a],e.gy=l.f32[a+1],e.gw=l.f32[a+2],e.gh=l.f32[a+3],e.gkind=l.f32[a+5],e.refs=c,e.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,e.valid=!0}function qe(e,i,r,s,n,c,f,a,o,u,v,p,S=!1,y=null,x=null,K=null,E=null,W=null){const z=i.postCursor++,R=ps(i.postCursor);if(R===0)return-1;R===2&&(i.grew=!0);const b=z*t.postUboFloats,g=t.postUboCpu;if(g[b+0]=1/r.w,g[b+1]=1/r.h,g[b+2]=o,g[b+3]=u,g[b+4]=(s-.5)/r.w,g[b+5]=(n-.5)/r.h,g[b+6]=v,g[b+7]=p,y){const L=Math.min(36,y.length);for(let N=0;N<L;N++)g[b+8+N]=y[N];for(let N=L;N<36;N++)g[b+8+N]=0}else g.fill(0,b+8,b+44);const _=x?x.view:t.standView,T=K?K.view:t.standView,h=E?E.view:t.standView,A=zr(tc,[t.postUboBuf,r.view,_,T,h],()=>d.createBindGroup({layout:Bl,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:r.view},{binding:2,resource:_},{binding:3,resource:T},{binding:4,resource:h},{binding:5,resource:_i}]})),w=e.beginRenderPass({colorAttachments:[{view:c.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return w.setViewport(0,0,f,a,0,1),W?w.setScissorRect(W[0],W[1],W[2],W[3]):w.setScissorRect(0,0,f,a),w.setPipeline(Tc(o,c.fmt)),w.setBindGroup(0,A,[z*t.postUboStride]),w.draw(3,1,0,0),w.end(),1}function Gc(e,i,r,s,n,c,f,a,o=!1){const u=a.w,v=a.h,p=a.k,S=a.contained,y=a.top-(a.pb0+v),x=ue.env("INVAR_WEB_BLUR_FUSED")!=="0"&&ue.env("INVAR_BLUR_FUSED")!=="0",K=!a.through&&ms(o),E=K?t.blurCsPipes:null,W=K&&!S&&!a.progressive&&(p>=1||(a.dualScale||a.sg>.3)&&Ji(a.sg)),z=a.through?n:"rgba8unorm",R=a.through&&!a.progressive?"rgb10a2unorm":"rgba8unorm";if(Mc(r,u,v,z,R,i),!W&&al(e,i,s,r.lv[0].view,r.lv[0].fmt,u,v,a.px0,y)<0)return-1;const[b,g]=Bs(a),_=r.lv,T=r.lvTmp;let h=null;const A=()=>(h||(h=e.beginComputePass()),h),w=()=>{h&&(h.end(),h=null)};if(a.dualScale){const j=(a.dualWsp>0?a.dualWsp:14)*Hi()/8,ne=.75*(1-1/64)/3+1/6,F=Math.sqrt(Math.max(j*j-ne,0)),P=K&&Ji(F);if(K){const M=A();if(W){if(Qe(M,i,E.down2,s,c,f,a.px0,y,u,v,_[1].view,b[1],g[1])<0)return w(),-1}else if(Qe(M,i,E.down2,_[0].view,_[0].w,_[0].h,0,0,b[0],g[0],_[1].view,b[1],g[1])<0)return w(),-1;const G=F>.3&&P?T[3]:_[3];if(p===1&&F>=Ir&&x){if(Qe(M,i,E.down4,_[1].view,_[1].w,_[1].h,0,0,b[1],g[1],G.view,b[3],g[3])<0)return w(),-1}else if(Qe(M,i,E.down2,_[1].view,_[1].w,_[1].h,0,0,b[1],g[1],_[2].view,b[2],g[2])<0||Qe(M,i,E.down2,_[2].view,_[2].w,_[2].h,0,0,b[2],g[2],G.view,b[3],g[3])<0)return w(),-1;if(F>.3){if(P){if(Qe(M,i,E.blurHvWide,T[3].view,T[3].w,T[3].h,0,0,b[3],g[3],_[3].view,b[3],g[3],F)<0)return w(),-1}else if(w(),qe(e,i,_[3],b[3],g[3],T[3],b[3],g[3],6,F,1,0)<0||qe(e,i,T[3],b[3],g[3],_[3],b[3],g[3],6,F,0,1)<0)return-1}}else{if(qe(e,i,_[0],b[0],g[0],_[1],b[1],g[1],1,0,0,0)<0)return-1;if(p===1&&F>=Ir&&x){if(qe(e,i,_[1],b[1],g[1],_[3],b[3],g[3],8,0,0,0)<0)return-1}else for(let M=2;M<=3;M++)if(qe(e,i,_[M-1],b[M-1],g[M-1],_[M],b[M],g[M],1,0,0,0)<0)return-1;if(F>.3&&(qe(e,i,_[3],b[3],g[3],T[3],b[3],g[3],6,F,1,0)<0||qe(e,i,T[3],b[3],g[3],_[3],b[3],g[3],6,F,0,1)<0))return-1}const k=1<<3-p,U=_[3].w,V=_[3].h,re=(b[3]-.5)/U,X=(g[3]-.5)/V,Z=1-a.dualW,$=p>0?.277:0,O=1/(k*U),H=1/(k*V),xe=1/U,se=1/V,ce=p>0?.55:.3,q=p>0?T[p]:_[4];if(a.sg>ce)if(K&&Ji(a.sg)){const M=A();if(W&&p===0){if(Qe(M,i,E.blurHvDual,s,c,f,a.px0,y,u,v,_[0].view,b[0],g[0],a.sg,_[3].view,Z,$,O,H,xe,se,re,X)<0)return w(),-1}else{if(Qe(M,i,E.blurHvDual,_[p].view,_[p].w,_[p].h,0,0,b[p],g[p],q.view,b[p],g[p],a.sg,_[3].view,Z,$,O,H,xe,se,re,X)<0)return w(),-1;if(p>0){const G=_[p];_[p]=T[p],T[p]=G}else{const G=_[0];_[0]=_[4],_[4]=G}}w()}else{w();const M=Ki;if(M.fill(0),M[16]=re,M[17]=X,M[18]=Z,M[19]=$,M[20]=O,M[21]=H,M[22]=xe,M[23]=se,qe(e,i,_[p],b[p],g[p],q,b[p],g[p],2,a.sg,1,0)<0||qe(e,i,q,b[p],g[p],_[p],b[p],g[p],5,a.sg,0,1,!1,M,null,null,_[3])<0)return-1}else if(K){const M=A(),G=W&&p===0?s:_[p].view,ie=W&&p===0?c:_[p].w,Le=W&&p===0?f:_[p].h,$e=W&&p===0?a.px0:0,we=W&&p===0?y:0;if(Qe(M,i,E.blurHvDual,G,ie,Le,$e,we,b[p],g[p],q.view,b[p],g[p],0,_[3].view,Z,$,O,H,xe,se,re,X)<0)return w(),-1;w()}else{w();const M=Ki;if(M.fill(0),M[16]=re,M[17]=X,M[18]=Z,M[19]=$,M[20]=O,M[21]=H,M[22]=xe,M[23]=se,qe(e,i,_[p],b[p],g[p],q,b[p],g[p],5,0,0,0,!1,M,null,null,_[3])<0)return-1}return 1}if(a.progressive){if(S){const P=Hi(),k=Ki;if(k.set(a.edge),k[0]=a.px0/P,k[1]=y/P,k[2]=1/P,k[3]=1/P,qe(e,i,_[0],u,v,_[4],u,v,3,0,0,0,!1,k)<0||al(e,i,_[4].view,_[0].view,_[0].fmt,u,v,0,0)<0)return-1}let D=0;for(let P=1;P<=p;P++){const k=Fn(a.sp,P,p),U=D+.75*(1<<2*P-2),V=Math.max(k*k-U,0),re=Math.sqrt(V)/(1<<P),X=T[P];if(K&&(re<=.3||Ji(re))){const Z=A();if(re>.3){if(Qe(Z,i,E.down2,_[P-1].view,_[P-1].w,_[P-1].h,0,0,b[P-1],g[P-1],X.view,b[P],g[P])<0||Qe(Z,i,E.blurHv,X.view,X.w,X.h,0,0,b[P],g[P],_[P].view,b[P],g[P],re)<0)return w(),-1}else if(Qe(Z,i,E.down2,_[P-1].view,_[P-1].w,_[P-1].h,0,0,b[P-1],g[P-1],_[P].view,b[P],g[P])<0)return w(),-1}else{w();const Z=b[P]*g[P]<=mn;if(x&&re>.3&&(Z?re<=vn:re<=_n)){if(qe(e,i,_[P-1],b[P-1],g[P-1],X,b[P],g[P],1,0,0,0)<0||(wn(re,!Z,Ki),qe(e,i,X,b[P],g[P],_[P],b[P],g[P],7,re,0,0,!1,Ki)<0))return-1}else if(qe(e,i,_[P-1],b[P-1],g[P-1],_[P],b[P],g[P],1,0,0,0)<0||re>.3&&(qe(e,i,_[P],b[P],g[P],X,b[P],g[P],2,re,1,0)<0||qe(e,i,X,b[P],g[P],_[P],b[P],g[P],2,re,0,1)<0))return-1}D=Math.max(U,k*k)}w();const j=Hi(),ne=Ki;ne.fill(0),ne[0]=a.px0/j,ne[1]=y/j,ne[2]=1/j,ne[3]=1/j;for(let P=0;P<4;P++)ne[4+P]=a.fade[P],ne[8+P]=a.fadex[P];ne[12]=a.sp,ne[13]=p;for(let P=0;P<4;P++){const k=1<<P,U=_[P].w,V=_[P].h;ne[16+P*4+0]=1/(k*U),ne[16+P*4+1]=1/(k*V),ne[16+P*4+2]=(b[P]-.5)/U,ne[16+P*4+3]=(g[P]-.5)/V}const F=a.h-(a.visY+a.visH);return qe(e,i,_[0],u,v,_[4],u,v,4,0,0,0,!1,ne,_[1],_[2],_[3],[a.visX,F,a.visW,a.visH])<0?-1:1}if(S){const D=Hi(),j=Ki;if(j.set(a.edge),j[0]=a.px0/D,j[1]=y/D,j[2]=1/D,j[3]=1/D,qe(e,i,_[0],u,v,_[4],u,v,3,0,0,0,!1,j)<0)return-1}const L=a.sg>.3,N=L&&K&&Ji(a.sg);if(K&&(p>=1||N)){const D=A();if(p>=2&&!S&&L&&(p>=3||a.sg>=Ir)&&x){const j=p===2&&N?T[2]:_[2];if(W){if(Qe(D,i,E.down4,s,c,f,a.px0,y,u,v,j.view,b[2],g[2])<0)return w(),-1}else if(Qe(D,i,E.down4,_[0].view,_[0].w,_[0].h,0,0,b[0],g[0],j.view,b[2],g[2])<0)return w(),-1;for(let ne=3;ne<=p;ne++){const F=ne===p&&N?T[ne]:_[ne];if(Qe(D,i,E.down2,_[ne-1].view,_[ne-1].w,_[ne-1].h,0,0,b[ne-1],g[ne-1],F.view,b[ne],g[ne])<0)return w(),-1}}else for(let j=1;j<=p;j++){const ne=j===p&&N?T[j]:_[j];if(j===1&&W){if(Qe(D,i,E.down2,s,c,f,a.px0,y,u,v,ne.view,b[1],g[1])<0)return w(),-1}else{const F=j===1&&S?_[4]:_[j-1];if(Qe(D,i,E.down2,F.view,F.w,F.h,0,0,b[j-1],g[j-1],ne.view,b[j],g[j])<0)return w(),-1}}if(N){if(p===0)if(W){if(Qe(D,i,E.blurHv,s,c,f,a.px0,y,u,v,_[0].view,b[0],g[0],a.sg)<0)return w(),-1}else{if(Qe(D,i,E.blurHv,_[4].view,_[4].w,_[4].h,0,0,b[0],g[0],_[0].view,b[0],g[0],a.sg)<0)return w(),-1;const j=_[4];_[4]=_[0],_[0]=j}else if(Qe(D,i,E.blurHv,T[p].view,T[p].w,T[p].h,0,0,b[p],g[p],_[p].view,b[p],g[p],a.sg)<0)return w(),-1;return w(),1}w()}else if(p>=2&&!S&&L&&(p>=3||a.sg>=Ir)&&x){if(qe(e,i,_[0],b[0],g[0],_[2],b[2],g[2],8,0,0,0)<0)return-1;for(let D=3;D<=p;D++)if(qe(e,i,_[D-1],b[D-1],g[D-1],_[D],b[D],g[D],1,0,0,0)<0)return-1}else for(let D=1;D<=p;D++)if(qe(e,i,D===1&&S?_[4]:_[D-1],b[D-1],g[D-1],_[D],b[D],g[D],1,0,0,0)<0)return-1;if(L){const D=Pa(r,a),j=S&&p===0?_[0]:p>0?T[p]:_[4];if(qe(e,i,D,b[p],g[p],j,b[p],g[p],2,a.sg,1,0)<0||qe(e,i,j,b[p],g[p],D,b[p],g[p],2,a.sg,0,1)<0)return-1}return 1}function hs(e,i,r,s,n,c,f,a,o,u){const v=i.adCursor++,p=_s(i.adCursor);if(p===0)return-1;p===2&&(i.grew=!0);const S=v*t.adUboFloats,y=t.adUboCpu;y[S+0]=Ze[0],y[S+1]=Ze[1],y[S+2]=Ze[2],y[S+3]=Ze[3],y[S+4]=Ke[0],y[S+5]=Ke[1],y[S+6]=Ke[2],y[S+7]=Ke[3],y[S+8]=a[0],y[S+9]=a[1],y[S+10]=a[2],y[S+11]=a[3],y[S+12]=o[0],y[S+13]=o[1],y[S+14]=o[2],y[S+15]=o[3],y[S+16]=u[0],y[S+17]=u[1],y[S+18]=u[2],y[S+19]=u[3];const x=n||t.standView,K=c||t.standView,E=f||t.standView,W=zr(ic,[t.adUboBuf,x,K,E],()=>d.createBindGroup({layout:Wl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:x},{binding:2,resource:K},{binding:3,resource:E},{binding:4,resource:_i}]}));return e.setScissorRect(s[0],s[1],s[2],s[3]),e.setBindGroup(0,W,[v*t.adUboStride]),e.draw(3,1,0,0),1}function Ac(e,i,r,s,n,c){if(!n.length||!s)return 1;Ca(r);const f=r.adCur,a=1-f,o=n.some(v=>v.isDark>0);if(o){const v=e.beginRenderPass({colorAttachments:[{view:r.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,xl,Xt,0,1),v.setPipeline(bs("fs_ad_peak"));for(const p of n)if(!(p.isDark<=0)&&hs(v,i,"fs_ad_peak",[0,p.sid,xl,1],s,null,null,[p.cx,p.cy,p.hx,p.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:r.adTex[f].tex},{texture:r.adTex[a].tex},[Xt,1,1]);const u=e.beginRenderPass({colorAttachments:[{view:r.adTex[a].view,loadOp:"load",storeOp:"store"}]});u.setViewport(0,0,Xt,1,0,1),u.setPipeline(bs("fs_ad"));for(const v of n)if(hs(u,i,"fs_ad",[v.sid,0,1,1],s,r.adTex[f].view,o?r.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),c,v.sid],[0,0,0,0])<0)return u.end(),-1;return u.end(),r.adCur=a,1}function qc(e,i,r,s,n,c,f,a,o,u,v=null,p=null){if(l.adMode<=0||!s)return 1;const S=l.f32[n*Y+20];let y=null,x=0,K=0,E=!1;for(let W=c;W<f;W++){const z=W*Y,R=Math.round(l.f32[z+5]);if((R===5||R===6)&&l.f32[z+20]<0&&l.f32[z+20]!==S){if(!v)break;E=!0;continue}if(R!==7||l.f32[z+23]>=0||l.f32[z+6]>=0)continue;const b=v?v[W]:0;if(E?b!==(S|0):b<0)continue;const g=Math.round(-l.f32[z+6])-1;if(g<0||g>=Fi)continue;const _=l.veil.slots[g];if(_.updated===u)continue;y||(p&&p(),Ca(r),x=r.veilCur,K=1-x,e.copyTextureToTexture({texture:r.veilTex[x].tex},{texture:r.veilTex[K].tex},[Fi,1,1]),y=e.beginRenderPass({colorAttachments:[{view:r.veilTex[K].view,loadOp:"load",storeOp:"store"}]}),y.setViewport(0,0,Fi,1,0,1),y.setPipeline(bs("fs_veil")));const[T,h,A,w]=yn(l.f32,z);if(hs(y,i,"fs_veil",[g,0,1,1],s,r.veilTex[x].view,null,[T,h,A,w],[_.isNew?1:0,o,g,xn],[l.f32[z+8],l.f32[z+9],l.f32[z+10],1])<0)return y.end(),-1;_.isNew?_.settleLeft=0:a?_.settleLeft=gn:_.settleLeft=Math.max(_.settleLeft-o,0),_.isNew=!1,_.updated=u,_.cx=T,_.cy=h,_.hx=A,_.hy=w}return y&&(y.end(),r.veilCur=K),1}function La(e,i,r,s,n,c,f,a,o,u,v,p,S,y,x,K=1,E=!1,W=!0,z=null,R=!1,b=!1,g=!1,_=!1,T=null,h=null,A=!0,w=!1){const L=(l.fastRectOn?Li("rect",c,E):null)||Ut(0,c,"premul",E);if(!L)return 0;const N=Qr(),D=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,j=(ae,ve)=>{let fe=D;if(ae>0&&ve){let Je;if(ae<=tt)Je=ve.gamutP3?1:0;else if(ve.gamutP3!==void 0)Je=ve.gamutP3?1:0;else return fe;Je&&!D?fe|=2:!Je&&D&&(fe|=4)}return fe},ne=(ae,ve,fe,Je,lt,dt,je=0,gt=D)=>{const bt=i.uboCursor++,Ge=t.uboBuf;if(!ts(i.uboCursor))return-1;t.uboBuf!==Ge&&(i.grew=!0);const me=bt*t.uboFloats,pe=t.uboCpu,Ce=t.uboI32;if(pe[me+0]=ae,pe[me+1]=ve,pe[me+2]=fe,Ce[me+3]=Je|0,pe[me+4]=lt,pe[me+5]=dt,pe[me+6]=Math.cos(l.glassLightAngle),pe[me+7]=Math.sin(l.glassLightAngle),pe[me+8]=ui[0],pe[me+9]=ui[1],pe[me+10]=ui[2],pe[me+11]=ui[3],pe[me+12]=Ze[0],pe[me+13]=Ze[1],pe[me+14]=Ze[2],pe[me+15]=Ze[3],pe[me+16]=Ke[0],pe[me+17]=Ke[1],pe[me+18]=Ke[2],pe[me+19]=Ke[3],pe[me+20]=l.gthrough,pe[me+21]=k!==n?1:0,pe[me+22]=gt,pe[me+23]=0,Ce[me+24]=l.gn|0,Ce[me+25]=l.gadN|0,Ce[me+26]=l.adCurMask|0,Ce[me+27]=je|0,l.gn>0){const Q=Math.min(l.gn,8)*4;for(let mt=0;mt<Q;mt++)pe[me+28+mt]=Vs[mt],pe[me+60+mt]=Ws[mt]}if(l.gadN>0){const Q=Math.min(l.gadN,16)*4;for(let mt=0;mt<Q;mt++)pe[me+92+mt]=Pn[mt]}return bt};let F=null,P=s,k=n,U=c,V=[0,0,f,a],re=null,X=null,Z=null,$=null,O=null,H=null,xe=-1,se=-1,ce=-1,q=-1,M=!0;const G=()=>{X&&(X.end(),X=null,Z=null,$=null,O=null,H=null,xe=-1,se=-1,ce=-1,q=-1,M=!0)},ie=(ae,ve=null)=>{G();const fe={view:k,loadOp:ae,storeOp:"store"};ae==="clear"&&(fe.clearValue=ve||{r:0,g:0,b:0,a:0}),X=e.beginRenderPass({colorAttachments:[fe]}),X.setViewport(0,0,f,a,0,1),X.setScissorRect(V[0],V[1],V[2],V[3]),H=Jr()},Le=()=>{X||ie("load")},$e=()=>xa(r,re),we=(ae,ve,fe,Je=null,lt=0,dt=D)=>{Le();let je=xe,gt=!1;if(M||je<0||fe!==se||lt!==ce||dt!==q){if(je=ne(f/o,a/o,o,fe,0,0,lt,dt),je<0)return-1;xe=je,se=fe,ce=lt,q=dt,M=!1,gt=!0}const bt=Jr();bt!==H&&(i.grew=!0,H=bt,gt=!0),ae!==Z&&(X.setPipeline(ae),Z=ae),gt&&X.setBindGroup(0,H,[je*t.uboStride]);const Ge=ve||t.standView;Ge!==$&&(X.setBindGroup(1,es(Ge)),$=Ge);const me=Je||$e();return me!==O&&(X.setBindGroup(2,me),O=me),1},ze=(ae,ve,fe,Je,lt,dt=null,je=D)=>we(ae,ve,fe,dt,0,je)<0?-1:(X.draw(6,lt,0,Je),1),Be=(ae,ve,fe,Je,lt,dt=!1)=>{const je=uo.has(ae),gt=je?nl(ae,U,E,ve,"premul"):Ut(ae,U,"premul",E,ve,!0),bt=dt?je?nl(ae,U,E,ve,"destout"):Ut(ae,U,"destout",E,ve,!0):null;if(gt&&(!dt||bt)){if(!dt)return ze(gt,t.standView,1,fe,Je);const Ce=l.gthrough;try{for(let Q=fe;Q<fe+Je;Q++)if(l.gthrough=2,M=!0,ze(bt,t.standView,1,Q,1)<0||(l.gthrough=Ce,M=!0,ze(gt,t.standView,1,Q,1)<0))return-1}finally{l.gthrough!==Ce&&(l.gthrough=Ce,M=!0)}return 1}if(!je||E||gs())return 0;i.glassMissing||(i.glassMissing=new Set),gt||(i.glassMissing.add(`${ae}:${U}:premul:0:1`),ve&&i.glassMissing.add(`${ae}:${U}:premul:1:1`)),dt&&!bt&&(i.glassMissing.add(`${ae}:${U}:destout:0:1`),ve&&i.glassMissing.add(`${ae}:${U}:destout:1:1`));const Ge=v+1+i.compInsts.length;for(let Ce=fe;Ce<lt;Ce++){const Q=Pc(u,Ce);Q&&i.compInsts.push(Q)}const me=v+1+i.compInsts.length-Ge;if(me===0)return 1;const pe=Ut(0,U,"premul");return pe?ze(pe,t.standView,1,Ge,me):0},_t=(ae,ve,fe,Je,lt)=>{const dt=V[0],je=V[1],gt=V[0]+V[2],bt=V[1]+V[3];let Ge=null,me=!1,pe=Je;for(let Ce=Je;Ce<lt;Ce++){const Q=Ce*Y,mt=Math.round(u[Q+5]);if(mt!==2&&!(mt===0&&Ii(u,Q,o,N))||mt===0&&u[Q+11]>0&&u[Q+6]<=0&&(me||(me=!0,Ge=Li("flat",U,E)),!Ge))continue;const Fe=Pr(Ce,v,o,dt,je,gt,bt,ci,N);if(!(Fe<0)){if(Ce>pe&&ze(ae,ve,fe,pe,Ce-pe)<0)return-1;if(Fe>0){let ot=null;for(let vt=0;vt<Fe;vt++){const $t=vt*5,Di=ci[$t],Qi=ci[$t+1],er=ci[$t+2]-Di,xi=ci[$t+3]-Qi;if(er>0&&xi>0){const ht=ci[$t+4]===1&&Ge?Ge:ae;if(ht!==ot){if(we(ht,ve,fe)<0)return-1;ot=ht}X.setScissorRect(Di,Qi,er,xi),X.draw(6,1,0,Ce)}}X.setScissorRect(V[0],V[1],V[2],V[3])}pe=Ce+1}}return lt>pe&&ze(ae,ve,fe,pe,lt-pe)<0?-1:1},ti=++l.glassSlotsClock,Zi=(ae,ve)=>{Os.clear(),P=s,k=n,U=c,V=ae?[ae[0],ae[1],ae[2],ae[3]]:[0,0,f,a],l.cutOn=!!ae,ae&&(st[0]=ae[0],st[1]=a-(ae[1]+ae[3]),st[2]=ae[2],st[3]=ae[3]);const fe=2/(o>0?o:1),Je=ae?[ae[0]/o-fe,ae[1]/o-fe,(ae[0]+ae[2])/o+fe,(ae[1]+ae[3])/o+fe]:null;re=null,Ze.fill(0),Ke.fill(0),ui.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,bl(),M=!0;const lt=ve?{clearR:p,clearG:S,clearB:y,start:0,usedOpaqueFillClear:!1}:is(u,v,f,a,o,p,S,y,K);if(ve){if(X?X.setScissorRect(V[0],V[1],V[2],V[3]):ie("load"),ze(L,t.standView,1,v,1,t.standOptBg)<0)return G(),-1}else ie("clear",{r:lt.clearR,g:lt.clearG,b:lt.clearB,a:K});if(v===0)return 1;let dt=v;for(;dt>0&&Math.round(u[(dt-1)*Y+5])===12;)dt--;W&&!l.donorPlanReady&&wl(v,f/o,a/o,o);const je=W&&v>0?l.donorOfBuf:null,gt=new Map,bt=new Set,Ge=[];let me=0,pe=0,Ce=!1,Q=lt.start;const mt=!!(T&&h&&!E&&!W&&!R&&!b&&!_&&h.format===c&&h.sc===o&&h.minFlat===N);let ii=0;for(;Q<v;){const Fe=u[Q*Y+20]|0,ot=Math.round(u[Q*Y+5]);if(ot===12){Q++;continue}if(Pl(ot)&&(pe=0),ot===14){if(Ge.length>=zs){me++,Q++;continue}const B=Q*Y,le=Math.abs(u[B+7]),he=le<=0&&u[B+6]>.5;if(he&&Q+1<v&&Math.round(u[B+Y+5])===15){Q+=2;continue}const[J,Ae,oe,ye]=zn(u,B,le,o,f,a),ke=oe-J,Ue=ye-Ae,Pe=a-(Ae+Ue);if(ke<=0||Ue<=0||!he&&le<=0){Ge.push({px0:J,py0:Ae,pb0:Pe,w:ke,h:Ue,sigma:he?-1:le,active:!1}),Q++;continue}if(ae&&Ge.length===0&&(oe+2<=ae[0]||J>=ae[0]+ae[2]+2||ye+2<=ae[1]||Ae>=ae[1]+ae[3]+2)){const Bt=ga(u,Q,v,!0);if(Bt>=0){!he&&(!r.blPy||ke>r.blPyW||Ue>r.blPyH)&&Sa(r,ke,Ue,i),Q=Bt+1;continue}}const He=Ge.length,Oe={px0:J,py0:Ae,pb0:Pe,w:ke,h:Ue,sigma:he?-1:le,active:!0};if(A&&!He&&!he&&le>0&&Number.isFinite(le)&&ke>0&&Ue>0){const Bt=ga(u,Q,v);if(Oe.bits=qn(Q,Bt),Oe.bits&&oc(r,Oe,f,a,o)){Oe.cachedLevel=r.blPyCache.k,Ge.push(Oe),Q=Bt;continue}}const Ye=zc(r,He,f,a,i);Ge.push(Oe),G(),P=Ye.tex,k=Ye.view,U="rgba8unorm",V=[J,Ae,ke,Ue],l.cutOn=!0,st[0]=J,st[1]=Pe,st[2]=ke,st[3]=Ue,ie("clear",{r:0,g:0,b:0,a:0}),Q++;continue}if(ot===15){if(me>0){me--,Q++;continue}if(Ge.length===0){Q++;continue}const B=Ge.pop();if(!B.active){Q++;continue}const le=Ge.length,he=B.sigma<0;let J=B.cachedLevel??0;if(B.cachedLevel===void 0){if(G(),!he){r.blPyCache=null,Sa(r,B.w,B.h,i);const Pe=yl(B.sigma*o,3,!1);J=Pe.k;const He=Pe.sg,Oe=[B.w,0,0,0],Ye=[B.h,0,0,0];for(let Ne=1;Ne<=3;Ne++)Oe[Ne]=Oe[Ne-1]+1>>1,Ye[Ne]=Ye[Ne-1]+1>>1;const Bt=ms(E),hi=Bt&&Ji(He);if(Bt&&(J>=1||He>.3&&hi)){const Ne=t.blurCsPipes,ct=e.beginComputePass();if(J===0){if(Qe(ct,i,Ne.blurHv,r.blTex[le].view,f,a,B.px0,B.py0,B.w,B.h,r.blPy[0].view,B.w,B.h,He,null,0,0,0,0,0,0,0,0,1)<0)return ct.end(),-1;ct.end()}else{for(let pt=1;pt<=J;pt++){const tr=pt===1?r.blTex[le].view:r.blPy[pt-1].view,ir=pt===1?f:r.blPy[pt-1].w,Fr=pt===1?a:r.blPy[pt-1].h,Or=pt===1?B.px0:0,li=pt===1?B.py0:0,si=pt===J&&He>.3&&hi?r.blPy[4]:r.blPy[pt],ai=pt===J&&!(He>.3)?1:0;if(Qe(ct,i,Ne.down2,tr,ir,Fr,Or,li,Oe[pt-1],Ye[pt-1],si.view,Oe[pt],Ye[pt],0,null,0,0,0,0,0,0,0,0,ai)<0)return ct.end(),-1}if(He>.3){if(hi){if(Qe(ct,i,Ne.blurHv,r.blPy[4].view,r.blPy[4].w,r.blPy[4].h,0,0,Oe[J],Ye[J],r.blPy[J].view,Oe[J],Ye[J],He,null,0,0,0,0,0,0,0,0,1)<0)return ct.end(),-1;ct.end()}else if(ct.end(),qe(e,i,r.blPy[J],Oe[J],Ye[J],r.blPy[4],Oe[J],Ye[J],2,He,1,0,!0)<0||qe(e,i,r.blPy[4],Oe[J],Ye[J],r.blPy[J],Oe[J],Ye[J],2,He,0,1,!0)<0)return-1}else ct.end()}}else{if(al(e,i,r.blTex[le].view,r.blPy[0].view,"rgba8unorm",B.w,B.h,B.px0,B.py0)<0)return-1;for(let Ne=1;Ne<=J;Ne++)if(qe(e,i,r.blPy[Ne-1],Oe[Ne-1],Ye[Ne-1],r.blPy[Ne],Oe[Ne],Ye[Ne],1,0,0,0,!0)<0)return-1;if(He>.3&&(qe(e,i,r.blPy[J],Oe[J],Ye[J],r.blPy[4],Oe[J],Ye[J],2,He,1,0,!0)<0||qe(e,i,r.blPy[4],Oe[J],Ye[J],r.blPy[J],Oe[J],Ye[J],2,He,0,1,!0)<0))return-1}A&&B.bits&&r.blPy?.[J]?.view&&!t.lost&&(r.blPyCache={px0:B.px0,py0:B.py0,pb0:B.pb0,w:B.w,h:B.h,sigma:B.sigma,tw:f,th:a,sc:o,blPyW:r.blPyW,blPyH:r.blPyH,k:J,gamutP3:l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,bits:B.bits.slice()})}let Ue=Ge.length-1;for(;Ue>=0&&!Ge[Ue].active;)Ue--;if(Ue>=0){const Pe=Ge[Ue];P=r.blTex[Ue].tex,k=r.blTex[Ue].view,U="rgba8unorm",V=[Pe.px0,Pe.py0,Pe.w,Pe.h],l.cutOn=!0,st[0]=Pe.px0,st[1]=Pe.pb0,st[2]=Pe.w,st[3]=Pe.h}else P=s,k=n,U=c,V=ae?[ae[0],ae[1],ae[2],ae[3]]:[0,0,f,a],l.cutOn=!!ae,ae&&(st[0]=ae[0],st[1]=a-(ae[1]+ae[3]),st[2]=ae[2],st[3]=ae[3])}const Ae=Ut(4,U,"premul",E);if(!Ae)return G(),0;const oe=new Float32Array(Y);if(oe.set(u.subarray(Q*Y,(Q+1)*Y)),oe[0]=B.px0/o,oe[1]=B.py0/o,oe[2]=B.w/o,oe[3]=B.h/o,oe[4]=0,oe[5]=4,oe[6]=0,oe[7]=0,oe[8]=1,oe[9]=1,oe[10]=1,he)oe[12]=B.px0/f,oe[13]=B.py0/a,oe[14]=B.w/f,oe[15]=B.h/a;else{const Ue=1<<J,Pe=r.blPy[J].w,He=r.blPy[J].h;oe[12]=0,oe[13]=0,oe[14]=B.w/(Ue*Pe),oe[15]=B.h/(Ue*He)}oe[20]=oe[21]=oe[22]=oe[23]=0,oe.fill(0,32,40);const ye=v+1+i.compInsts.length;i.compInsts.push(oe);const ke=he?r.blTex[le].view:r.blPy[J].view;if(ze(Ae,ke,1,ye,1)<0)return G(),-1;Q++;continue}if(ot===8){let B=Math.round(u[Q*Y+12]);B<0&&(B=0),Q+1+B>v&&(B=v-Q-1);const le=Q*Y;if(B<=0||u[le+11]<=.001||u[le+2]<=0||u[le+3]<=0){Q+=1+B;continue}const he=Ut(8,U,"premul",E);if(!he)return G(),0;l.glassDrawn=!0;const J=Hi(),Ae=Math.max(u[le+7],0),oe=Math.max(u[le+14],0),ye=Ae*3+oe+4;let ke=u[le],Ue=u[le+1],Pe=u[le]+u[le+2],He=u[le+1]+u[le+3],Oe=1e9,Ye=1e9,Bt=-1e9,hi=-1e9,yt=!1,Ne=!1;for(let ut=Q+1;ut<Q+1+B;ut++){const Re=ut*Y,De=Math.round(u[Re+5]);if(De===12||u[Re+2]<=0||u[Re+3]<=0)continue;De!==17&&u[Re+32]!==0&&(yt=!0);const Ct=De===0&&u[Re+23]<-.5&&u[Re+21]===0&&u[Re+22]===0,wt=De===2?Math.abs(u[Re+7])*3+(u[Re+20]<=-2.5?14:2):Ct?u[Re+23]<=-2.5?14:9:1,Ai=u[Re]-wt,rr=u[Re+1]-wt,lr=u[Re]+u[Re+2]+wt,sr=u[Re+1]+u[Re+3]+wt;Ai<ke&&(ke=Ai),rr<Ue&&(Ue=rr),lr>Pe&&(Pe=lr),sr>He&&(He=sr),Ai<Oe&&(Oe=Ai),rr<Ye&&(Ye=rr),lr>Bt&&(Bt=lr),sr>hi&&(hi=sr),Ne=!0}if(!Ne){Q+=1+B;continue}let ct=u[le]-ye,pt=u[le+1]-ye,tr=u[le]+u[le+2]+ye,ir=u[le+1]+u[le+3]+ye;if(!yt&&u[le+32]===0){const ut=Ae*3+2;if(ct=Math.max(ct,Oe-ut),pt=Math.max(pt,Ye-ut),tr=Math.min(tr,Bt+ut),ir=Math.min(ir,hi+ut),tr<=ct||ir<=pt){Q+=1+B;continue}}else ct=ke-ye,pt=Ue-ye,tr=Pe+ye,ir=He+ye;const Fr=Math.floor(ct*J)/J,Or=Math.floor(pt*J)/J,li=Math.min(Math.max(1,Math.ceil((tr-Fr)*J)),Math.max(Ys(),2048)),si=Math.min(Math.max(1,Math.ceil((ir-Or)*J)),Math.max(Ks(),2048));if(Je&&!Ge.length&&!Fs(F||(F=Ns(Is(v))),Q,Je)){for(let ut=Q+1;ut<=Q+B;ut++){const Re=ut*Y,De=Math.round(u[Re+5]);if(De===5||De===6||De===8||De===9||De===12||De===14||De===15)continue;const Ct=u[Re+20]|0;Ct>0&&(Ct<=yi||Ct>tt)&&!pi(Ct)?.wgpuView&&(l.drewMissing=!0)}(!r.lensLv||li>r.lensW||si>r.lensH)&&wa(r,li,si,i),Q+=1+B;continue}wa(r,li,si,i),G();const ai=e.beginRenderPass({colorAttachments:[{view:r.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});ai.setViewport(0,0,li,si,0,1),ai.setScissorRect(0,0,li,si);const k0=Jr();let ni=Q+1,Ka=Q+1+B,Ya=!0;for(;ni<Ka;){const ut=u[ni*Y+20]|0,Re=Math.round(u[ni*Y+5]);if(Re===5||Re===6||Re===8||Re===9||Re===12||Re===14||Re===15||ut<0){ni++;continue}let De=ni+1;const Ct=Bi(u,ni*Y,Re);for(;De<Ka&&(u[De*Y+20]|0)===ut&&Math.round(u[De*Y+5])===Re&&Bi(u,De*Y,Re)===Ct;)De++;let wt=(Zr&1<<Re)!==0;if(wt){for(let jt=ni;jt<De;jt++)if(!Ot(u,jt*Y,Re)){wt=!1;break}}const Ai=Ut(Re,"rgba8unorm","premul",E,wt,Ct);if(!Ai){Ya=!1,ni=De;continue}let rr=t.standView,lr=1,sr=!1,Ha=null;if(ut>0){const jt=pi(ut);Ha=jt;const Ls=hr(jt,ut<=yi&&jt&&jt.mips?jt.mips:1,z);Ls?(rr=Ls.view,lr=Ls.mips):ut>yi?(ut>tt&&(l.drewMissing=!0),sr=!0):l.drewMissing=!0}if(!sr){const jt=ne(li/J,si/J,J,lr,Fr,Or,0,j(ut,Ha));if(jt<0)return ai.end(),-1;ai.setPipeline(Ai),ai.setBindGroup(0,k0,[jt*t.uboStride]),ai.setBindGroup(1,es(rr)),ai.setBindGroup(2,t.standOptBg),ai.draw(6,De-ni,0,ni)}ni=De}if(ai.end(),!Ya)return 0;const zt=[li,li+1>>1,(li+1>>1)+1>>1],Rt=[si,si+1>>1,(si+1>>1)+1>>1],$a=Ae*J;let{k:Te,sg:oi}=yl($a,2,!0),Gi=r.lensLv[0];if($a>.25){const ut=ms(E),Re=ut&&Ji(oi);if(ut&&(Te>0||oi>.3)){const De=t.blurCsPipes,Ct=e.beginComputePass();for(let wt=1;wt<=Te;wt++){const Ai=wt===Te&&oi>.3&&Re?r.lensLv[3]:r.lensLv[wt];if(Qe(Ct,i,De.down2,r.lensLv[wt-1].view,r.lensLv[wt-1].w,r.lensLv[wt-1].h,0,0,zt[wt-1],Rt[wt-1],Ai.view,zt[wt],Rt[wt])<0)return Ct.end(),-1}if(oi>.3)if(Re){if(Te===0){if(Qe(Ct,i,De.blurHv,r.lensLv[0].view,r.lensLv[0].w,r.lensLv[0].h,0,0,zt[0],Rt[0],r.lensLv[3].view,zt[0],Rt[0],oi)<0)return Ct.end(),-1;Gi=r.lensLv[3]}else{if(Qe(Ct,i,De.blurHv,r.lensLv[3].view,r.lensLv[3].w,r.lensLv[3].h,0,0,zt[Te],Rt[Te],r.lensLv[Te].view,zt[Te],Rt[Te],oi)<0)return Ct.end(),-1;Gi=r.lensLv[Te]}Ct.end()}else{if(Ct.end(),qe(e,i,r.lensLv[Te],zt[Te],Rt[Te],r.lensLv[3],zt[Te],Rt[Te],2,oi,1,0)<0||qe(e,i,r.lensLv[3],zt[Te],Rt[Te],r.lensLv[Te],zt[Te],Rt[Te],2,oi,0,1)<0)return-1;Gi=r.lensLv[Te]}else Ct.end(),Gi=r.lensLv[Te]}else{for(let De=1;De<=Te;De++)if(qe(e,i,r.lensLv[De-1],zt[De-1],Rt[De-1],r.lensLv[De],zt[De],Rt[De],1,0,0,0)<0)return-1;if(oi>.3&&(qe(e,i,r.lensLv[Te],zt[Te],Rt[Te],r.lensLv[3],zt[Te],Rt[Te],2,oi,1,0)<0||qe(e,i,r.lensLv[3],zt[Te],Rt[Te],r.lensLv[Te],zt[Te],Rt[Te],2,oi,0,1)<0))return-1;Gi=r.lensLv[Te]}}else Te=0,Gi=r.lensLv[0];const C0=re,P0=Float32Array.from(Ze),T0=Float32Array.from(Ke);re=Gi.view;const vl=Gi.w,_l=Gi.h,gl=1<<Te;if(Ze[0]=J/gl/vl,Ze[1]=J/gl/_l,Ze[2]=-(Fr*J)/gl/vl,Ze[3]=-(Or*J)/gl/_l,Ke[0]=.5/vl,Ke[1]=.5/_l,Ke[2]=(zt[Te]-.5)/vl,Ke[3]=(Rt[Te]-.5)/_l,M=!0,ze(he,t.standView,1,Q,1)<0)return G(),-1;re=C0,Ze.set(P0),Ke.set(T0),M=!0,Q+=1+B;continue}const vt=ot===9;if(Fe<0){let B=Q+1;for(;B<v&&(u[B*Y+20]|0)===Fe;){const J=Math.round(u[B*Y+5]);if(J===8||J===14||J===15||J!==ot)break;B++}const le=Fe!==pe;l.glassDrawn=!0;const he=le&&ae&&!Ge.length&&Yi.get(Q);if(he&&he.end===B&&!Es.has(Fe)&&An(he.m,2)){Cl(Q,null),pe=Fe,Ce=!1,Q=B;continue}if(le){const J=Ln(Q,B,v,je,!1,!!(w&&K<.999));if(!J)Cl(Q,null),Ce=!1,pe=Fe;else{const Ae=[Ys(),Ks(),Hi(),p,S,y,K,A?1:0];let oe=k===n?ar.get(Q):null,ye=oe||Kn(Q,v,dt,J,je);!oe&&ye&&(oe=Ta(r,J,Ae,Q));let ke=!1,Ue=-1;if(oe)oe.lastFrame=ti,Ue=r.glassSlots.indexOf(oe);else{if(ke=!0,G(),Gc(e,i,r,k,U,f,a,J,E)<0)return-1;const Oe=Uc(e,r,J,ti,bt,i);oe=Oe.slot,Ue=Oe.idx;const Ye=!l.cutOn||J.px0>=st[0]&&J.px0+J.w<=st[0]+st[2]&&J.pb0>=st[1]&&J.pb0+J.h<=st[1]+st[3];ye&&!l.drewMissing&&Ye&&(Dc(oe,J,Ae,Q),oe.valid||(ye=!1))}Cl(Q,oe),re=Rc(J,oe.view,oe.bw,oe.bh);const Pe=ke&&(ye||!l.adSameAgain),He=hn(Q,v,J,Pe,oe.tex,l.adCurDt,l.adFrameSerial,ke&&!Pe,oe.valid?oe.key:null);if(He.length&&(G(),Ac(e,i,r,re,He,l.adCurDt)<0)||l.adMode>0&&qc(e,i,r,re,Q,B,v,Pe,l.adCurDt,l.adFrameSerial,je,G)<0)return-1;bl(),M=!0,Ce=!0,pe=Fe,Ge.length===0&&Ue>=0&&Es.has(Fe)&&(bt.add(Ue),gt.set(Fe,{btView:re,map:Float32Array.from(Ze),uvc:Float32Array.from(Ke)}))}}if(Ce){if(Ge.length===0){const Ae=l.adCurMask;bn(Q,B,ui,l.adFrameSerial,le),l.adCurMask!==Ae&&(M=!0)}const J=ot===6&&u[Q*Y+23]>0;if(ot===6&&!J){let Ae=Q;for(;Ae<B;){const oe=kl(Ae*Y);let ye=Ae+1;for(;ye<B&&kl(ye*Y)===oe;)ye++;let ke=(Zr&1<<oe)!==0;if(ke){for(let Pe=Ae;Pe<ye;Pe++)if(!Ot(u,Pe*Y,oe,o)){ke=!1;break}}const Ue=Be(oe,ke,Ae,ye-Ae,ye,l.gthrough>.5);if(Ue!==1)return G(),Ue;Ae=ye}}else{const Ae=J?1:B-Q;let oe=(Zr&1<<ot)!==0;if(oe){for(let ke=Q;ke<Q+Ae;ke++)if(!Ot(u,ke*Y,ot,o)){oe=!1;break}}const ye=Be(ot,oe,Q,Ae,B,(ot===6||ot===5&&u[Q*Y+22]<-.5)&&l.gthrough>.5);if(ye!==1)return G(),ye}}Q=B;continue}const $t=Fe===0&&ot===0&&l.fastRectOn?Li("rect",U,E):null,Di=Fe===0&&ot===1?Li("glyph",U,E):null,Qi=!!($t||Fe===0&&l.fastRectOn&&t.fastPipes.has("rect:"+U)),er=!!(Di||Fe===0&&t.fastPipes.has("glyph:"+U)),xi=Tt(-1,U,"premul",!1,!1);let ht=null;if(mt&&Ge.length===0&&U===c&&(l.fastRectOn&&t.fastPipes.has("rect:"+U))===h.fastRectReady&&t.fastPipes.has("glyph:"+U)===h.fastGlyphReady&&xi===h.allowMulti){for(;ii<T.length&&T[ii].start<Q;)ii++;ii<T.length&&T[ii].start===Q&&(ht=T[ii++])}ht||(ht=as(u,Q,v,o,je,Qi,er,xi,N)),ht.wantMulti&&!xi&&l.firstFrameSubmitted&&Xe(-1,U,"premul",!1,!1,!1);const Cr=ht.end;let Me=Q,ge=ht.end;if(ht.fastTag==="rect"){for(;Me<ge&&u[Me*Y+11]===0;)Me++;if(Me===ge){Q=Cr;continue}for(;u[(ge-1)*Y+11]===0;)ge--}const Ee=je?je[Q]:0;if(Je&&Ge.length===0&&!vt&&ot!==17&&(Fe===0||Fe>yi&&Fe<=tt||pi(Fe)?.wgpuView)){const B=F||(F=Ns(Is(v)));let le=!1;for(let he=Me;he<ge;he++)if(Fs(B,he,Je)){le=!0;break}if(!le){Q=Cr;continue}}let be=!1,Ht=null,Dt=null,We=null;if(Ee<0){const B=gt.get(Ee);B&&(Ht=re,Dt=Float32Array.from(Ze),We=Float32Array.from(Ke),re=B.btView,Ze.set(B.map),Ke.set(B.uvc),M=!0,be=!0)}const Gt=()=>{be&&(re=Ht,Ze.set(Dt),Ke.set(We),M=!0)},Nt=vt?"destout":"premul";let It=null;if(ht.fastTag==="rect")It=$t;else if(ht.fastTag==="glyph")It=Di;else{let B=ht.pipeKind;Fe===0&&!ht.multi&&!ht.runCore&&!vt&&xi&&Pi(u,Q*Y,B)&&!Tt(B,U,Nt,!1,!1)&&(l.firstFrameSubmitted&&Xe(B,U,Nt,!1,!1,!1),B=-1);let le=!vt&&ht.allShort;B===-1&&le&&!Tt(-1,U,Nt,!0,!1)&&(l.firstFrameSubmitted&&Xe(-1,U,Nt,!1,!0,!1),le=!1),It=Ut(B,U,Nt,E,le,ht.runCore)}if(!It)return Gt(),G(),0;let bi=t.standView,ri=1,et=!1,Ve=null;if(!vt&&Fe>0){const B=pi(Fe);Ve=B;const le=hr(B,Fe<=yi&&B&&B.mips?B.mips:1,z);le?(bi=le.view,ri=le.mips):Fe>yi?(Fe>tt&&(l.drewMissing=!0),et=!0):l.drewMissing=!0}if(!et){const B=vt?D:j(Fe,Ve);if((l.stripsOn&&Fe===0&&!vt&&ht.bandableCount>0?_t(It,bi,ri,Me,ge):ze(It,bi,ri,Me,ge-Me,null,B))<0)return Gt(),G(),-1}Gt(),Q=Cr}return k!==n&&G(),1};if(!x){if(pr()&&!W&&!R&&!b&&!_&&!E){P=s,k=n,U=c,V=[0,0,f,a],l.cutOn=!1,re=null,Ze.fill(0),Ke.fill(0),ui.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,bl(),M=!0;const ve=is(u,v,f,a,o,p,S,y,K);let fe=ve.start;const Je=fe,lt=l.fastRectOn?Li("rect",U,!1):null,dt=Li("glyph",U,!1),je=!!lt,gt=!!dt,bt=Tt(-1,U,"premul",!1,!1),Ge=!!(T&&h&&h.format===U&&h.sc===o&&h.fastRectReady===je&&h.fastGlyphReady===gt&&h.allowMulti===bt&&h.minFlat===N);let me=0;const pe=[],Ce=[],Q=[];let mt=null,ii=0,Fe=0,ot=!0,vt=!1;const $t=f/o,Di=a/o;let Qi=null,er=!1;const xi=(Me,ge)=>{for(let Ee=Me;Ee<ge;Ee++){const be=Ee*Y,Ht=Math.round(u[be+5]);if(Ht!==2&&!(Ht===0&&Ii(u,be,o,N)))continue;if(Ht===0&&u[be+11]>0&&u[be+6]<=0){if(er||(er=!0,Qi=Li("flat",U,!1)),Pr(Ee,v,o,0,0,f,a,ci,N)>=0){if(Qi)return!0;vt=!0}}else if(Pr(Ee,v,o,0,0,f,a,ci,N)>=0)return!0}return!1};for(;fe<v;){const Me=u[fe*Y+20]|0,ge=Math.round(u[fe*Y+5]);if(ge===12){fe++;continue}const Ee=ge===9;Me===0&&ge===0&&l.fastRectOn&&!je&&(vt=!0),Me===0&&ge===1&&!gt&&(vt=!0);let be=null;if(Ge){for(;me<T.length&&T[me].start<fe;)me++;me<T.length&&T[me].start===fe&&(be=T[me++])}be||(be=as(u,fe,v,o,null,je,gt,bt,N)),be.wantMulti&&!bt&&(vt=!0,l.firstFrameSubmitted&&Xe(-1,U,"premul",!1,!1,!1)),be.multi&&(l.fastRectOn&&!je||!gt)&&(vt=!0);const Ht=be.end;let Dt=fe,We=be.end;if(be.fastTag==="rect"){for(;Dt<We&&u[Dt*Y+11]===0;)Dt++;if(Dt===We){fe=Ht;continue}for(;u[(We-1)*Y+11]===0;)We--}const Gt=Ee?"destout":"premul";let Nt=null,It=be.pipeKind,bi=!1;if(be.fastTag==="rect")Nt=lt;else if(be.fastTag==="glyph")Nt=dt;else{let le=be.pipeKind;Me===0&&!be.multi&&!be.runCore&&!Ee&&bt&&Pi(u,fe*Y,le)&&!Tt(le,U,Gt,!1,!1)&&(vt=!0,l.firstFrameSubmitted&&Xe(le,U,Gt,!1,!1,!1),le=-1);let he=!Ee&&be.allShort;le===-1&&he&&!Tt(-1,U,Gt,!0,!1)?(vt=!0,l.firstFrameSubmitted&&Xe(-1,U,Gt,!1,!0,!1),he=!1):he&&!Tt(le,U,Gt,!0,be.runCore)&&(vt=!0),It=le,bi=he,Nt=Ut(le,U,Gt,!1,he,be.runCore)}if(!Nt)return 0;let ri=t.standView,et=1,Ve=!1,B=null;if(!Ee&&Me>0){const le=pi(Me);B=le;const he=hr(le,Me<=yi&&le&&le.mips?le.mips:1,z);if(mt||(mt=new Set),!mt.has(Me)){mt.add(Me);const J=Me<=tt?le&&le.gamutP3?1:0:le&&le.gamutP3!==void 0?le.gamutP3?1:0:D;Q.push({tid:Me,view:he?he.view:null,mips:he?he.mips:0,gamutP3:J})}he?(ri=he.view,et=he.mips):Me>yi?(Me>tt&&(l.drewMissing=!0),Ve=!0):l.drewMissing=!0}if(!Ve){const le=Ee?D:j(Me,B),he=We-Dt,J=he>=Tr&&!Ee&&!be.runCore&&(be.fastTag==="rect"||be.fastTag==="glyph"||_r(It));let Ae=!1;if(J){const oe=hc(!1),ye=be.fastTag?yc(be.fastTag,U):wc(It,U,Gt,bi);if(oe&&ye){let ke=Dt,Ue=!0;for(;ke<We;){const Pe=Math.min(io,We-ke),He=Pe+Ll-1>>>8,Oe=vs(ii+Pe,Fe+He,i.cullCursor+1);if(Oe===0){Ue=!1;break}Oe===2&&(i.grew=!0);const Ye=i.cullCursor++,Bt=Fe,hi=ii;Fe+=He,ii+=Pe;const yt=Ye*t.cullUboFloats,Ne=t.cullUboU32,ct=t.cullUboCpu;Ne[yt+0]=ke>>>0,Ne[yt+1]=Pe>>>0,Ne[yt+2]=He>>>0,Ne[yt+3]=hi>>>0,Ne[yt+4]=Ye>>>0,Ne[yt+5]=Bt>>>0,ct[yt+6]=$t,ct[yt+7]=Di,ct[yt+8]=o,ct[yt+9]=0,ct[yt+10]=0,ct[yt+11]=$t,ct[yt+12]=Di,Ne[yt+13]=0,Ne[yt+14]=0,Ne[yt+15]=0,Ce.push({uboSlot:Ye,wgCount:He}),pe.push({pipe:ye,imgView:ri,mips:et,start:0,count:0,indirectOff:Ye*16,cullBase:hi,gamutFlags:le,bandable:!1,uboSlot:-1}),ke+=Pe}if(!Ue&&ke<We){const Pe=l.stripsOn&&Me===0&&!Ee&&be.bandableCount>0&&xi(ke,We);Pe&&(ot=!1),pe.push({pipe:Nt,imgView:ri,mips:et,start:ke,count:We-ke,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:Pe,uboSlot:-1})}Ae=!0}else{const ke=be.fastTag?`fast:${be.fastTag}:${U}`:`basic:${It}:${U}:${Gt}:${bi?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(ke)&&(vt=!0)}}if(!Ae){const oe=l.stripsOn&&Me===0&&!Ee&&be.bandableCount>0&&xi(Dt,We);oe&&(ot=!1),pe.push({pipe:Nt,imgView:ri,mips:et,start:Dt,count:he,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:oe,uboSlot:-1})}}fe=Ht}if(i.grew)return r&&(r.solidBundle=null),1;if(Ce.length>0){const Me=ha(),ge=e.beginComputePass();ge.setPipeline(t.cullCsPipes.count);for(let Ee=0;Ee<Ce.length;Ee++){const be=Ce[Ee];ge.setBindGroup(0,Me,[be.uboSlot*t.cullUboStride]),ge.dispatchWorkgroups(be.wgCount,1,1)}ge.setPipeline(t.cullCsPipes.scan);for(let Ee=0;Ee<Ce.length;Ee++){const be=Ce[Ee];ge.setBindGroup(0,Me,[be.uboSlot*t.cullUboStride]),ge.dispatchWorkgroups(1,1,1)}ge.setPipeline(t.cullCsPipes.scatter);for(let Ee=0;Ee<Ce.length;Ee++){const be=Ce[Ee];ge.setBindGroup(0,Me,[be.uboSlot*t.cullUboStride]),ge.dispatchWorkgroups(be.wgCount,1,1)}ge.end()}if(pe.length===0)return r&&(r.solidBundle=null),ie("clear",{r:ve.clearR,g:ve.clearG,b:ve.clearB,a:K}),G(),1;if(ot&&r&&r.firstValidated&&!g&&typeof d.createRenderBundleEncoder=="function"){let Me=-1,ge=-1,Ee=-1,be=-1;for(let et=0;et<pe.length;et++){const Ve=pe[et];if(be<0||Ve.mips!==Me||Ve.cullBase!==ge||Ve.gamutFlags!==Ee){if(be=ne($t,Di,o,Ve.mips,0,0,Ve.cullBase,Ve.gamutFlags),be<0)return r.solidBundle=null,-1;Me=Ve.mips,ge=Ve.cullBase,Ee=Ve.gamutFlags}Ve.uboSlot=be}if(i.grew)return r.solidBundle=null,1;const Ht=t.cullIdxBuf||t.cullDummyIdxBuf,Dt=$e(),We=r.solidBundle;let Gt=!!(We&&We.fmt===c&&We.gen===t.gen&&We.gamutP3===D&&We.instBuf===t.instBuf&&We.uboBuf===t.uboBuf&&We.atlasView===t.atlasView&&We.cullIdxBuf===Ht&&We.indirectBuf===t.indirectBuf&&We.optBg===Dt&&We.W===f&&We.Hh===a&&We.sc===o&&We.ops.length===pe.length);if(Gt)for(let et=0;et<pe.length;et++){const Ve=We.ops[et],B=pe[et];if(Ve.pipe!==B.pipe||Ve.imgView!==B.imgView||Ve.mips!==B.mips||Ve.start!==B.start||Ve.count!==B.count||Ve.indirectOff!==B.indirectOff||Ve.uboSlot!==B.uboSlot||Ve.cullBase!==B.cullBase||Ve.gamutFlags!==B.gamutFlags){Gt=!1;break}}const Nt=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!vt&&l.gadN===0),It=i.uboCursor,bi=i.cullCursor,ri=et=>{const Ve=It*t.uboFloats,B=Ve>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Ve).slice():null,le=bi*t.cullUboFloats,he=le>0&&t.cullUboU32?t.cullUboU32.slice(0,le):null;return{bundle:et,fmt:c,gen:t.gen,gamutP3:D,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:Ht,indirectBuf:t.indirectBuf,cullUboBuf:Ce.length>0?t.cullUboBuf:null,wgCountsBuf:Ce.length>0?t.wgCountsBuf:null,wgOffsetsBuf:Ce.length>0?t.wgOffsetsBuf:null,optBg:Dt,W:f,Hh:a,sc:o,n:v,cssW:l.cssW,cssH:l.cssH,r:p,g:S,b:y,clearR:ve.clearR,clearG:ve.clearG,clearB:ve.clearB,usedOpaqueFillClear:ve.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:Je,stripsOn:l.stripsOn,minFlat:N,fastRectOn:l.fastRectOn,fastRectReady:je,fastGlyphReady:gt,flatReady:t.fastPipes.has("flat:"+U),allowMulti:bt,cullCsReady:t.cullCsReady,fullyUpgraded:Nt,cullJobs:Ce,cullCount:bi,cullUboSnapshot:he,uboCount:It,uboSnapshot:B,usedTids:Q,ops:pe}};if(Gt)r.solidBundle=ri(We.bundle);else{const et=d.createRenderBundleEncoder({colorFormats:[c]}),Ve=Jr();let B=null,le=null,he=-1,J=!1;for(let oe=0;oe<pe.length;oe++){const ye=pe[oe];ye.pipe!==B&&(et.setPipeline(ye.pipe),B=ye.pipe),ye.uboSlot!==he&&(et.setBindGroup(0,Ve,[ye.uboSlot*t.uboStride]),he=ye.uboSlot);const ke=ye.imgView||t.standView;ke!==le&&(et.setBindGroup(1,es(ke)),le=ke),J||(et.setBindGroup(2,Dt),J=!0),ye.indirectOff>=0?et.drawIndirect(t.indirectBuf,ye.indirectOff):et.draw(6,ye.count,0,ye.start)}const Ae=et.finish();r.solidBundle=ri(Ae)}return ie("clear",{r:ve.clearR,g:ve.clearG,b:ve.clearB,a:K}),X.executeBundles([r.solidBundle.bundle]),G(),1}r&&(r.solidBundle=null);const Cr=$e();ie("clear",{r:ve.clearR,g:ve.clearG,b:ve.clearB,a:K});for(let Me=0;Me<pe.length;Me++){const ge=pe[Me];if(ge.indirectOff>=0){if(we(ge.pipe,ge.imgView,ge.mips,Cr,ge.cullBase,ge.gamutFlags)<0)return G(),-1;X.drawIndirect(t.indirectBuf,ge.indirectOff)}else if(ge.bandable){if(_t(ge.pipe,ge.imgView,ge.mips,ge.start,ge.start+ge.count)<0)return G(),-1}else if(ze(ge.pipe,ge.imgView,ge.mips,ge.start,ge.count,Cr,ge.gamutFlags)<0)return G(),-1}return G(),1}r&&(r.solidBundle=null);const ae=Zi(null,!1);return G(),ae}if(r&&(r.solidBundle=null),x.length>0)for(const ae of x){const ve=Zi(ae,!0);if(ve!==1)return G(),ve}return G(),1}function ol(e,i,r,s,n,c){return fi(0,()=>Jt(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?Yn.present(i,r,s,n,c):"fallback"}function Fc(e,i,r,s=1,n=!1){let c=-1;const f=!!(n&&s<.999),a=Qr(),o=l.fastRectOn?Li("rect",r,!1):null,u=Li("glyph",r,!1),v=l.fastRectOn&&r!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:o,p=r!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:u,S=Tt(-1,r,"premul",!1,!1);let y=!!(o||Ut(0,r,"premul",!1,!1,!1)),x=0,K=0,E=0,W=0,z=0,R=0,b=0,g=!1,_=!1,T=!1,h=!1;const A=[];let w=!0,L=0,N=0,D=-1,j=0,ne=0,F=o?0:1,P=0,k=0,U=0,V=0,re=0,X=0,Z=0;const $=[0,0,0,0,0,0,0,0],O=(se,ce,q,M,G=!1)=>{_r(se)||(G=!0);const ie=1<<(se===-1?30:se),Le=ce?"rgba8unorm":r;if(q==="destout"){const $e=(ce?4:0)|(G?2:0)|(M?1:0);if(($[$e]&ie)!==0)return;if($[$e]|=ie,M){if(Tt(se,Le,q,!0,G))return;l.firstFrameSubmitted&&Xe(se,Le,q,!1,!0,G),O(se,ce,q,!1,G);return}Ut(se,Le,q,!1,!1,G)||(y=!1);return}if(M){if(ce)if(G){if((Z&ie)!==0)return;Z|=ie}else{if((re&ie)!==0)return;re|=ie}else if(G){if((U&ie)!==0)return;U|=ie}else{if((P&ie)!==0)return;P|=ie}if(Tt(se,Le,q,!0,G))return;l.firstFrameSubmitted&&Xe(se,Le,q,!1,!0,G),O(se,ce,q,!1,G);return}if(ce)if(G){if((X&ie)!==0)return;X|=ie}else{if((V&ie)!==0)return;V|=ie}else if(G){if((k&ie)!==0)return;k|=ie}else{if((F&ie)!==0)return;F|=ie}Ut(se,Le,q,!1,!1,G)||(y=!1)},H=(se,ce,q,M=!1)=>{const G=(M||se!==5)&&(h||f);if(gs())O(se,ce,"premul",q,!0),G&&O(se,ce,"destout",q,!0);else{const ie=ce?"rgba8unorm":r;nl(se,ie,!1,q,"premul"),G&&nl(se,ie,!1,q,"destout"),(!Tt(se,ie,"premul",!1,!0)||G&&!Tt(se,ie,"destout",!1,!0))&&(E++,O(0,ce,"premul",!1))}};for(let se=0;se<i;){const ce=se*Y,q=Math.round(e[ce+5]);if(q===12){se++;continue}if(q<0||q>21||!Rl.has(q)){c=q;break}const M=e[ce+20]|0;M<0?(g=!0,M!==N&&(K++,N=M)):Pl(q)&&(N=0);const G=L>0;if(q===14){g=!0,_=!0,D=-1;const Be=Math.abs(e[ce+7]),_t=Be<=0&&e[ce+6]>.5;L<zs&&(_t||Be>0)&&L++,se++;continue}if(q===15){g=!0,_=!0,D=-1,x++,L>0&&L--,O(4,L>0,"premul",!1),se++;continue}if(q===8){g=!0,D=-1,W++,z++,O(8,G,"premul",!1);let Be=Math.round(e[ce+12]);Be<0&&(Be=0),se+1+Be>i&&(Be=i-se-1);let _t=-1,ti=0,Zi=!1;for(let ae=se+1;ae<se+1+Be;ae++){const ve=ae*Y,fe=Math.round(e[ve+5]);if(fe===12){_t=-1,ti=0,Zi=!1;continue}if(fe<0||fe>21||!Rl.has(fe)){c=fe;break}const Je=e[ve+20]|0;if(fe===9&&(h=!0),fe===5||fe===6||fe===8||fe===9||fe===14||fe===15||Je<0){_t=-1,ti=0,Zi=!1;continue}const lt=Bi(e,ve,fe);(fe!==_t||Je!==ti||lt!==Zi)&&(z++,_t=fe,ti=Je,Zi=lt),(fe===7||fe===2)&&e[ve+23]<0&&e[ve+6]!==0&&(T=!0),O(fe,!0,"premul",Ot(e,ve,fe,l.dpr),lt)}if(c>=0)break;se+=1+Be;continue}if((q===5||q===6)&&(g=!0),q===9&&(h=!0),M<0){if((q===7||q===2)&&e[ce+23]<0&&e[ce+6]!==0&&(T=!0),q===6&&e[ce+23]<=0){const Be=kl(ce);(Be!==D||M!==j)&&(z++,D=Be,j=M,ne=0),H(Be,G,Ot(e,ce,Be,l.dpr))}else(q!==D||M!==j)&&(z++,D=q,j=M,ne=0),q===5||q===6?H(q,G,Ot(e,ce,q,l.dpr),q===5&&e[ce+22]<-.5):O(q,G,q===9?"destout":"premul",q!==9&&Ot(e,ce,q,l.dpr),!0);se++;continue}D=-1,j=0,ne=0;const ie=!!(G?v:o),Le=!!(G?p:u),$e=G?"rgba8unorm":r,we=G?Tt(-1,$e,"premul",!1,!1):S,ze=as(e,se,i,l.dpr,null,ie,Le,we,a);if(ze.wantMulti&&!we&&l.firstFrameSubmitted&&Xe(-1,$e,"premul",!1,!1,!1),z++,R+=ze.bandableCount,!ze.multi)for(let Be=se;Be<ze.end;Be++){const _t=Be*Y;e[_t+23]<0&&(b++,(q===7||q===2)&&e[_t+6]!==0&&(T=!0))}if(w&&(g||_||W>0||T||G?w=!1:A.push(ze)),!ze.fastTag){const Be=ze.pipeKind===9?"destout":"premul";let _t=ze.pipeKind;M===0&&!ze.multi&&!ze.runCore&&_t!==9&&we&&Pi(e,se*Y,_t)&&!Tt(_t,$e,Be,!1,!1)&&(l.firstFrameSubmitted&&Xe(_t,$e,Be,!1,!1,!1),_t=-1);let ti=_t!==9&&ze.allShort;_t===-1&&ti&&!Tt(-1,$e,Be,!0,!1)&&(l.firstFrameSubmitted&&Xe(-1,$e,Be,!1,!0,!1),ti=!1),O(_t,G,Be,ti,ze.runCore)}se=ze.end}const xe=w&&!g&&!_&&W===0&&!T&&c<0;return{unsupKind:c,ready:y,blurPops:x,glassCaptures:K,glassFills:E,lensCount:W,runCount:z,bandable:R,adaptiveNonGlass:b,hasGlass:g,hasBlurLayer:_,hasLens:W>0,hasVeil:T,runs:xe?A:null,runsMeta:xe?{format:r,sc:l.dpr,fastRectReady:!!o,fastGlyphReady:!!u,allowMulti:S,minFlat:a}:null}}function Ma(e,i,r){let s=t.uboShadowValid&&t.uboShadowWin===r&&t.uboShadowLen===i&&t.uboShadowU32&&t.uboShadowU32.length>=i;if(s){const n=t.uboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.uboShadowU32||t.uboShadowU32.length<i)&&(t.uboShadowU32=new Uint32Array(Math.max(i,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=i,t.uboShadowWin=r,t.uboShadowValid=!0,de.writeBuffer(t.uboBuf,0,e,0,i))}function za(e,i,r){let s=t.cullUboShadowValid&&t.cullUboShadowWin===r&&t.cullUboShadowLen===i&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=i;if(s){const n=t.cullUboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.cullUboShadowU32||t.cullUboShadowU32.length<i)&&(t.cullUboShadowU32=new Uint32Array(Math.max(i,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=i,t.cullUboShadowWin=r,t.cullUboShadowValid=!0,de.writeBuffer(t.cullUboBuf,0,e,0,i))}function Oc(e,i,r,s,n,c,f,a){if(c||!pr()||!(i>0))return null;const o=no(e),u=o==="Float32Array"&&(e.byteOffset&3)===0,v=o==="Float64Array";if(!u&&!v)return null;const p=i*Y,S=p+Y;if(e.length<p)return null;const y=l.wgpuWin,x=y&&y.solidBundle,K=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!x||!x.fullyUpgraded||x.n!==i||x.fmt!==I||x.gen!==t.gen||x.gamutP3!==K||x.W!==f||x.Hh!==a||x.sc!==l.dpr)return null;const E=t.cullIdxBuf||t.cullDummyIdxBuf;if(x.instBuf!==t.instBuf||x.uboBuf!==t.uboBuf||x.atlasView!==t.atlasView||x.cullIdxBuf!==E||x.indirectBuf!==t.indirectBuf)return null;const W=Qr();if(x.stripsOn!==l.stripsOn||x.minFlat!==W||x.fastRectOn!==l.fastRectOn||x.glassLightAngle!==l.glassLightAngle)return null;const z=!!(l.fastRectOn&&t.fastPipes.has("rect:"+I)),R=t.fastPipes.has("glyph:"+I),b=t.fastPipes.has("flat:"+I),g=Tt(-1,I,"premul",!1,!1);if(x.fastRectReady!==z||x.fastGlyphReady!==R||x.flatReady!==b||x.allowMulti!==g||x.cullCsReady!==t.cullCsReady||x.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||x.cullUboBuf!==t.cullUboBuf||x.wgCountsBuf!==t.wgCountsBuf||x.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const _=!y.firstValidated||y.validatedW!==f||y.validatedH!==a;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||Tl.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||_||!t.instShadowValid||t.instShadowWin!==y||t.instShadowN!==i||!l.lastKept||l.lastN!==i||l.f32.length<S||!t.instShadowU32||t.instShadowU32.length<S||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||x.optBg!==xa(y,null))return null;if(x.usedTids.length>0)for(let k=0;k<x.usedTids.length;k++){const U=x.usedTids[k],V=pi(U.tid),re=hr(V,U.tid<=yi&&V&&V.mips?V.mips:1,null),X=re?re.view:null,Z=re?re.mips:0,$=U.tid<=tt?V&&V.gamutP3?1:0:V&&V.gamutP3!==void 0?V.gamutP3?1:0:K;if(X!==U.view||Z!==U.mips||$!==(U.gamutP3?1:0))return null}let T,h;if(u){const k=new Int32Array(e.buffer,e.byteOffset,p);T=ss(k,t.instShadowI32,p),h=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,p),0);const k=new Int32Array(l.f32.buffer,l.f32.byteOffset,p);T=ss(k,t.instShadowI32,p),h=l.f32}const A=!Object.is(r,l.lastR)||!Object.is(s,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,x.cssW)||!Object.is(l.cssH,x.cssH),w=T.first<p,L=w?T.first/Y|0:0,N=w?T.last/Y|0:-1,D=w?N-L+1:0;let j=!0,ne=x.clearR,F=x.clearG,P=x.clearB;if(r!==x.r||s!==x.g||n!==x.b||w&&L<=x.firstClearSkipped){const k=is(h,i,f,a,l.dpr,r,s,n,1);k.start!==x.firstClearSkipped||k.usedOpaqueFillClear!==x.usedOpaqueFillClear||k.usedOpaqueFillClear&&(k.clearR!==x.clearR||k.clearG!==x.clearG||k.clearB!==x.clearB)?j=!1:(ne=k.clearR,F=k.clearG,P=k.clearB)}if(j&&D>Math.min(ao,i)&&(j=!1),j&&w){const k=t.instShadowF32;if(l.stripsOn&&L>x.firstClearSkipped){const V=L-1,re=V*Y;(k[re+20]|0)===0&&Math.round(k[re+5])===2&&el(k,V,i,l.dpr,f,a,W,x.flatReady)!==el(h,V,i,l.dpr,f,a,W,b)&&(j=!1)}const U=L<x.firstClearSkipped?x.firstClearSkipped:L;for(let V=U;j&&V<=N;V++)if(!cc(k,h,V,i,l.dpr,f,a,x,W,b)){j=!1;break}}if(!j)return{status:null,copiedF32:v,diff:T,sentinelDirty:A};try{const U=y.ctx.getCurrentTexture().createView(),V=d.createCommandEncoder();if(x.cullJobs.length>0){const Z=ha(),$=V.beginComputePass();$.setPipeline(t.cullCsPipes.count);for(let O=0;O<x.cullJobs.length;O++){const H=x.cullJobs[O];$.setBindGroup(0,Z,[H.uboSlot*t.cullUboStride]),$.dispatchWorkgroups(H.wgCount,1,1)}$.setPipeline(t.cullCsPipes.scan);for(let O=0;O<x.cullJobs.length;O++){const H=x.cullJobs[O];$.setBindGroup(0,Z,[H.uboSlot*t.cullUboStride]),$.dispatchWorkgroups(1,1,1)}$.setPipeline(t.cullCsPipes.scatter);for(let O=0;O<x.cullJobs.length;O++){const H=x.cullJobs[O];$.setBindGroup(0,Z,[H.uboSlot*t.cullUboStride]),$.dispatchWorkgroups(H.wgCount,1,1)}$.end()}const re=V.beginRenderPass({colorAttachments:[{view:U,loadOp:"clear",storeOp:"store",clearValue:{r:ne,g:F,b:P,a:1}}]});re.setViewport(0,0,f,a,0,1),re.setScissorRect(0,0,f,a),re.executeBundles([x.bundle]),re.end();const X=V.finish();if(t.instShadowF32Gen=-1,w){const Z=T.first,$=T.last,O=$+1-Z;u&&l.f32.set(e.subarray(Z,$+1),Z);const H=new Uint32Array(h.buffer,h.byteOffset,p);O*10<S*6?(t.instShadowU32.set(H.subarray(Z,$+1),Z),de.writeBuffer(t.instBuf,Z*4,H,Z,O)):(t.instShadowU32.set(H,0),de.writeBuffer(t.instBuf,0,H,0,p))}if(A){l.f32.fill(0,p,p+Y),l.f32[p]=-16,l.f32[p+1]=-16,l.f32[p+2]=l.cssW+32,l.f32[p+3]=l.cssH+32,l.f32[p+8]=r,l.f32[p+9]=s,l.f32[p+10]=n,l.f32[p+11]=1,l.f32[p+16]=-1e9,l.f32[p+17]=-1e9,l.f32[p+18]=1e9,l.f32[p+19]=1e9;const Z=new Uint32Array(l.f32.buffer,l.f32.byteOffset+p*4,Y);t.instShadowU32.set(Z,p),de.writeBuffer(t.instBuf,p*4,Z,0,Y),x.r=r,x.g=s,x.b=n,x.clearR=ne,x.clearG=F,x.clearB=P,x.cssW=l.cssW,x.cssH=l.cssH}x.uboCount>0&&x.uboSnapshot&&Ma(x.uboSnapshot,x.uboCount*t.uboFloats,y),x.cullCount>0&&x.cullUboSnapshot&&t.cullUboBuf&&za(x.cullUboSnapshot,x.cullCount*t.cullUboFloats,y),de.submit([X])}catch(k){return dr(t),mr(t),vr(t),y.solidBundle=null,ue.log("invar webgpu present error: "+k),{status:ol("wgpu-present-error",e,i,r,s,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=i,l.lastR=r,l.lastG=s,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=hl(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=f,l.curH=a,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,qs(!0,l.adFrameSerial),y.swapOk=!0,y.swapW=f,y.swapH=a,y.swapDpr=l.dpr,y.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),y.validatedW=f,y.validatedH=a,y.firstValidated=!0,l.firstFrameSubmitted&&cs(),Sl(),{status:"presented"}}function Ra(e,i){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===i&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===i&&l.wgpuWin.swapDpr===l.dpr}function Ua(e){return e&&!l.adSettling&&!l.videoPending()&&or<0&&!l.rendering&&l.refFrameName===null}function Ec(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing||xs(l.wgpuWin))return!1;const e=l.canvas.width|0,i=l.canvas.height|0,r=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=r&&i<=r&&Ua(Ra(e,i))}function ys(e,i,r,s,n,c,f=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";rs();const a=l.canvas.width|0,o=l.canvas.height|0;if(!(a>0&&o>0))return"deferred";const u=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(a>u||o>u)return ol("wgpu-canvas-oversized:"+a+"x"+o,i,r,s,n,c);const v=Ra(a,o),p=xs(l.wgpuWin);let S=null;if(e){if(!l.lastKept)return"deferred";r=l.lastN,s=l.lastR,n=l.lastG,c=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,!p&&Ua(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,hl(),Tn(),"quiet";const y=p?null:Oc(i,r,s,n,c,f,a,o);if(y&&y.status!==null)return y.status;const x=r*Y;if(t.instShadowF32Gen=-1,y)!y.copiedF32&&y.diff.first<x&&((y.diff.last+1-y.diff.first)*10<x*6?l.f32.set(i.subarray(y.diff.first,y.diff.last+1),y.diff.first):l.f32.set(i.subarray(0,x),0)),S={first:y.diff.first,last:y.diff.last,sentinelDirty:y.sentinelDirty};else if(l.f32.length<x+Y&&(l.f32=new Float32Array(x*2+Y)),typeof i.subarray=="function")l.f32.set(i.subarray(0,x),0);else for(let K=0;K<x;K++)l.f32[K]=i[K];l.f32Gen++,l.f32.fill(0,x,x+Y),l.f32[x]=-16,l.f32[x+1]=-16,l.f32[x+2]=l.cssW+32,l.f32[x+3]=l.cssH+32,l.f32[x+8]=s,l.f32[x+9]=n,l.f32[x+10]=c,l.f32[x+11]=1,l.f32[x+16]=-1e9,l.f32[x+17]=-1e9,l.f32[x+18]=1e9,l.f32[x+19]=1e9,l.lastN=r,l.lastR=s,l.lastG=n,l.lastB=c,l.lastKept=!0}if(p){l.dirtyWhole=!0,ur(),l.wgpuWin.blPyCache=null;for(const y of l.adSlots)y.overFills&&(y.overFills=y.active=!1,y.settleLeft=0);for(const y of l.veil.slots)y.overFills&&(y.overFills=!1,y.isNew=!0)}return Xn(r,()=>Nc(e,i,r,s,n,c,f,a,o,v,S))}function Nc(e,i,r,s,n,c,f,a,o,u,v=null){rs();const p=Fc(l.f32,r,I,1,!0);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(p.unsupKind>=0)return ol("wgpu-unsupported-kind:"+p.unsupKind,i,r,s,n,c);if(!p.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=hl(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,Tl.size!==0&&(v=null),p.hasVeil&&(Hs(r,l.adFrameSerial),v=null);let S=l.shiftHas;l.shiftHas=!1;const y=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===a&&l.wgpuWin.cv.h===o&&l.wgpuWin.cvDpr===l.dpr),x=!l.dirtyTold||l.dirtyWhole||l.missing,K=x||!y;K&&(S=!1),S&&(!y||$s())&&(S=!1,l.dirtyWhole=!0);const E=!K&&!l.dirtyWhole&&l.adSettling,W=l.dirty.length,z=E?[]:null;if(E){for(let F=0;F<Xt;F++){const P=l.adSlots[F];P.active&&P.settleLeft>0&&l.dirty.push([P.cx-P.hx-4,P.cy-P.hy-4,P.hx*2+8,P.hy*2+8])}for(const F of l.veil.slots)F.who!==0&&F.settleLeft>0&&l.dirty.push([F.cx-F.hx-2,F.cy-F.hy-2,F.hx*2+4,F.hy*2+4])}const R=K||l.dirtyWhole,g=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==a||l.wgpuWin.validatedH!==o)&&typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";let _=!1;const T=t.gen,h=l.wgpuWin,A=l.winActive,w=!f&&R&&x&&!S&&!l.rendering&&l.refFrameName===null&&!p.hasGlass;let L=null,N=R,D=null;const j=p.hasGlass||p.hasVeil?{adCur:h.adCur||0,veilCur:h.veilCur||0,adSlots:l.adSlots.map(F=>({...F})),veilSlots:l.veil.slots.map(F=>({...F}))}:null,ne=()=>{if(j){h.adTex&&(h.adCur=j.adCur),h.veilTex&&(h.veilCur=j.veilCur);for(let F=0;F<l.adSlots.length;F++)Object.assign(l.adSlots[F],j.adSlots[F]);for(let F=0;F<l.veil.slots.length;F++)Object.assign(l.veil.slots[F],j.veilSlots[F])}};try{g&&(d.pushErrorScope("validation"),d.pushErrorScope("out-of-memory"),d.pushErrorScope("internal"),_=!0);let F=null,P=null;if(w)F=h.ctx.getCurrentTexture(),P=F.createView();else if(!mc(h,a,o,S||!!(h.cv&&h.cv.ride)))throw new Error("canvas texture allocation failed");l.curW=a,l.curH=o,l.curScale=l.dpr,l.donorPlanReady=!1,p.hasGlass?wl(r,a/l.dpr,o/l.dpr,l.dpr):l.donorPlanReady=!0,nr.clear(),ar.clear(),Yi.clear();let k=w?null:Bn(!R&&h.cvOk,z,W),U=null;k&&(S||h.cv.ride)&&(U=Nn(h.cv.ride,S,k),k=U&&U.parts),w||(h.cv.ride=null);let V=!!U&&S&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&!f&&or<0&&In(U,k);k&&k.length>0&&p.hasGlass&&Sn(k,r,r>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,s,n,c,1,1],Yi,z,(M,G,ie)=>Ta(h,M,G,ie)),w&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let re=k?k.map(([M,G,ie,Le])=>[M,o-(G+Le),ie,Le]):null,X=Math.max(1,re?re.length:1);const Z=M=>{const G=r+1+(p.blurPops+p.glassFills)*M,ie=(p.runCount+p.bandable*2+p.blurPops+(p.hasGlass?p.adaptiveNonGlass*2+p.glassCaptures*4:0)+16)*M,Le=(p.glassCaptures*14+p.blurPops*8+p.lensCount*6+16)*M,$e=((Xt*2+Fi)*Math.max(1,p.glassCaptures)+16)*M,we=(p.glassCaptures+p.blurPops+8)*M,ze=t.blurCsReady?(p.glassCaptures*8+p.blurPops*6+p.lensCount*4+8)*M:0;return va(G)&&ts(ie)&&ps(Le)&&_s($e)&&sl(we)>0&&(ze===0||ds(ze)>0)};if(!Z(X)&&(X>1&&(re=null,X=1,S=!1,nr.clear(),ar.clear(),Yi.clear()),!Z(X)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&pr()&&!re&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=Tr&&vs(r,Math.ceil(r/Ll)+16,Math.max(16,Math.ceil(r/Tr)+16)),l.drewMissing=!1,l.glassDrawn=!1;let $=null,O=null,H=!1,xe=null,se=null;for(let M=0;M<2;M++){$=d.createCommandEncoder(),xe=[],se=[];let G=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),xr(t,$,L,xe,se),se.length>0)){G=new Set;for(let Be=0;Be<se.length;Be++)G.add(se[Be].tex)}O={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},H=!1,U&&h.cvOk&&re&&h.cv2&&(V&&!F&&(F=h.ctx.getCurrentTexture(),P=F.createView()),vc($,O,h.cv.view,V?P:h.cv2.view,a,o,re,U)&&(H=!0)),V=V&&H;const ie=w||V,Le=ie?F:H?h.cv2.tex:h.cv.tex,$e=ie?P:H?h.cv2.view:h.cv.view,we=!re||U&&!H?null:re;N=!we,we||(nr.clear(),ar.clear(),Yi.clear());const ze=La($,O,h,Le,$e,I,a,o,l.dpr,l.f32,r,s,n,c,we,1,!1,p.hasGlass,G,p.hasBlurLayer,p.hasLens,!!U,p.hasVeil,p.runs,p.runsMeta,!0,!0);if(ze!==1&&(ur(),h.blPyCache=null),ze===0)return ne(),L&&(t.pendingMipmaps.unshift(...L),L=null,Kr(t)),Mi(O,!1),_&&(_=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,h.cvOk=!1,h.swapOk=!1,"deferred";if(ze===-1)throw ne(),Mi(O,!1),new Error("UBO buffer limit exceeded");if(!ie&&(F||(F=h.ctx.getCurrentTexture()),al($,O,(H?h.cv2:h.cv).view,F.createView(),I,a,o,0,0)<0))throw ne(),Mi(O,!1),new Error("UBO buffer limit exceeded");if(O.grew){if(ur(),h.blPyCache=null,nr.clear(),ar.clear(),Yi.clear(),ne(),l.drewMissing=!1,l.glassDrawn=!1,re&&(re=null,S=!1,t.cullCsReady&&pr()&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=Tr&&vs(r,Math.ceil(r/Ll)+16,Math.max(16,Math.ceil(r/Tr)+16))),L&&(t.pendingMipmaps.unshift(...L),L=null),Mi(O,!1),M===1)throw new Error("UBO buffer limit exceeded");continue}break}if(V)h.cv.ride=U;else if(H){const M=h.cv;h.cv=h.cv2,h.cv2=M}const ce=(r+1)*Y,q=pr();if(!q||O.compInsts.length>0){de.writeBuffer(t.instBuf,0,l.f32.subarray(0,ce));for(let M=0;M<O.compInsts.length;M++)de.writeBuffer(t.instBuf,(r+1+M)*Y*4,O.compInsts[M]);dr(t)}else{const M=new Uint32Array(l.f32.buffer,l.f32.byteOffset,ce);if(t.instShadowValid&&t.instShadowWin===h&&t.instShadowN===r&&t.instShadowU32&&t.instShadowU32.length>=ce&&t.instShadowI32){const G=t.instShadowU32;let ie,Le;if(v){const $e=r*Y;ie=v.first,Le=v.last;for(let we=$e;we<ce;we++)M[we]!==G[we]&&(Le<0&&(ie=we),Le=we);ie>=$e&&Le<0&&(ie=ce)}else{const $e=new Int32Array(l.f32.buffer,l.f32.byteOffset,ce),we=ss($e,t.instShadowI32,ce);ie=we.first,Le=we.last}if(ie<ce){const $e=Le+1-ie;$e*10<ce*6?(G.set(M.subarray(ie,Le+1),ie),de.writeBuffer(t.instBuf,ie*4,M,ie,$e)):(G.set(M,0),de.writeBuffer(t.instBuf,0,M,0,ce))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<ce){let G=t.instShadowU32?t.instShadowU32.length:4096*Y;for(;G<ce;)G*=2;t.instShadowU32=new Uint32Array(G),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(M,0),t.instShadowN=r,t.instShadowWin=h,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,de.writeBuffer(t.instBuf,0,M,0,ce)}}if(O.uboCursor>0){const M=O.uboCursor*t.uboFloats;if(!q)de.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,M)),mr(t);else{const G=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,M);Ma(G,M,h)}}if(O.postCursor>0&&de.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,O.postCursor*t.postUboFloats)),O.adCursor>0&&de.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,O.adCursor*t.adUboFloats)),O.blitCursor>0&&de.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,O.blitCursor*t.blitUboFloats)),O.blurCsCursor>0&&t.blurCsUboBuf&&de.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,O.blurCsCursor*t.blurCsUboFloats)),O.cullCursor>0&&t.cullUboBuf){const M=O.cullCursor*t.cullUboFloats,G=t.cullUboU32.subarray(0,M);q?za(G,M,h):(de.writeBuffer(t.cullUboBuf,0,G),vr(t))}de.submit([$.finish()]),D=O.glassMissing||null,L=null,se&&se.length>0&&gr(t,se),xe&&xe.length>0&&Wt(t,xe),Mi(O,!0)}catch(F){return ne(),dr(t),mr(t),vr(t),h&&(h.solidBundle=null,h.blPyCache=null),L&&(Wt(t,L),L=null),_&&(_=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),ue.log("invar webgpu present error: "+F),ol("wgpu-present-error",i||l.f32,r,s,n,c)}finally{nr.clear(),ar.clear(),Yi.clear()}if(E&&!N){for(let F=0;F<Xt;F++){const P=l.adSlots[F];P.active&&P.settleLeft>0&&P.seenSerial!==l.adFrameSerial&&(P.active=!1,P.settleLeft=0,P.lastBd=null,P.lastKey=null)}for(const F of l.veil.slots)F.who!==0&&F.settleLeft>0&&F.updated!==l.adFrameSerial&&(F.who=0,F.settleLeft=0)}if(qs(N,l.adFrameSerial),l.missing=l.drewMissing,D){if(!N&&h.glassMissing)for(const F of h.glassMissing)D.add(F);h.glassMissing=D;for(let F=0;F<Xt;F++){const P=l.adSlots[F],k=j.adSlots[F];P.overFills=P.active&&(!k.active||!!k.overFills)}for(let F=0;F<Fi;F++){const P=l.veil.slots[F],k=j.veilSlots[F];P.overFills=k.who!==0&&(k.isNew||!!k.overFills)}}else if(N&&h.glassMissing){h.glassMissing=null;for(const F of l.adSlots)F.overFills=!1;for(const F of l.veil.slots)F.overFills=!1}if(w?(h.swapOk=!l.missing,h.swapW=a,h.swapH=o,h.swapDpr=l.dpr,h.cvOk=!1):(h.cvOk=!l.missing,h.cvDpr=l.dpr,h.swapOk=!1),A===0&&(l.firstFrameSubmitted=!0),_){_=!1;const F=l.refFrameName;F!==null&&(l.refFrameName=null);const P=Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]),k=F!==null?Gl(h.cv.tex,a,o,I==="bgra8unorm",!1,h.cv.view,I):null;let U=!1;const V=()=>h.destroyed||A!==0&&(!Zt[A]||Zt[A].closed||Zt[A].closing||Zt[A].wgpuWin!==h),re=$=>{k&&k.catch(()=>{}),!(V()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu")&&(F!==null&&l.refFrameName===null&&(l.refFrameName=F),fi(0,()=>Jt($,!0)))};h.frameScopeTimers||(h.frameScopeTimers=new Set),h.deviceFrameScopeTimers=t.frameScopeTimers;let X=setTimeout(()=>{if(t.frameScopeTimers.delete(X),h.frameScopeTimers&&h.frameScopeTimers.delete(X),X=0,!U){if(U=!0,V()){k&&k.catch(()=>{});return}ue.log("invar webgpu frame scope timed out"),re("wgpu-frame-scope-timeout")}},rl());t.frameScopeTimers.add(X),h.frameScopeTimers.add(X);const Z=()=>{if(X){const $=X;X=0;const O=t.frameScopeTimers.delete($),H=h.frameScopeTimers?h.frameScopeTimers.delete($):!1;(O||H)&&clearTimeout($)}};return P.then($=>{if(U){k&&k.catch(()=>{});return}if(U=!0,Z(),V()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu"){k&&k.catch(()=>{});return}const O=$.find(Boolean);if(O){ue.log("invar webgpu frame scope error: "+(O.message||O)),re("wgpu-canvas-error");return}h.validatedW=a,h.validatedH=o,h.firstValidated=!0,l.firstFrameSubmitted&&cs(),fi(A,()=>{V()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu"||(Sl(),k&&k.then(H=>{!H||l.deviceGen!==T||l.stopped||V()||Jn(F,H)}).catch(()=>{}),A===0&&or>=0&&ue.requestFrame())})},$=>{if(U){k&&k.catch(()=>{});return}if(U=!0,Z(),V()){k&&k.catch(()=>{});return}ue.log("invar webgpu frame scope rejected: "+$),re("wgpu-scope-rejected")}),"pending-scope"}return h.validatedW=a,h.validatedH=o,h.firstValidated=!0,l.firstFrameSubmitted&&cs(),Sl(),"presented"}function Ic(e,i,r,s,n){return ys(!1,e,i,r,s,n)}function Bc(){return ys(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function Wc(e,i,r,s,n,c){if(t.lost||e<=0||e>=qi-tt||i<=0||r<=0||!(s>0)||c<0)return 0;rs();const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>f||r>f)return 0;const a=tt+e;let o=0,u=0,v=0,p=0;for(let q=0;q<c;q++){const M=q*Y,G=Math.round(n[M+5]);if(G!==12&&!Rl.has(G))return 0;const ie=n[M+20]|0;if(ie===a||ie>=qi)return 0;ie<0&&ie!==p?(u++,p=ie):ie>=0&&Pl(G)&&(p=0),G===15&&o++,G===8&&v++}if(!va(c+1+o))return 0;const S=c*2+o+16,y=u*14+o*8+v*6+16,x=(Xt*2+Fi)*Math.max(1,u)+16,K=u+o+8,E=t.blurCsReady?u*8+o*6+v*4+8:0;if(!ts(S)||!ps(y)||!_s(x)||sl(K)===0||E>0&&ds(E)===0)return 0;const W=kt.get(e);let z=W,R=null;if(!z||z.w!==i||z.h!==r||!z.wgpuTex||z.isF16||z.mipmaps)try{R=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:at|it|At|Pt});const q=R.createView();z={tex:null,fb:null,wgpuTex:R,wgpuView:q,wgpuRenderView:q,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(R)try{R.destroy()}catch{}return 0}const b=c*Y,g=new Float32Array(b+Y);if(b>0)if(typeof n.subarray=="function")g.set(n.subarray(0,b),0);else for(let q=0;q<b;q++)g[q]=n[q];const _=l.wgpuWin||{cv:null,cv2:null},T=l.f32,h=l.f32Gen,A=l.curW,w=l.curH,L=l.curScale,N=l.cutOn,D=st.slice(),j=l.adMode,ne=l.donorPlanReady,F=Float32Array.from(Ze),P=Float32Array.from(Ke),k=Float32Array.from(ui),U=l.gn,V=l.gthrough,re=l.adCurMask,X=l.gadN,Z=e>=Xa&&e<=ja&&i===l.canvas.width&&r===l.canvas.height&&s===l.dpr;let $=0,O=null,H=null,xe=null,se=null,ce=null;try{l.f32=g,l.f32Gen++,l.curW=i,l.curH=r,l.curScale=s,l.cutOn=!1,l.adMode=Z?0:-1,Z&&Hs(c,l.adFrameSerial),l.donorPlanReady=!1,wl(c,i/s,r/s,s);for(let q=0;q<2;q++){O=d.createCommandEncoder(),se=[],ce=[];let M=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(xe=t.pendingMipmaps.splice(0),xr(t,O,xe,se,ce),ce.length>0)){M=new Set;for(let G=0;G<ce.length;G++)M.add(ce[G].tex)}if(H={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},$=La(O,H,_,z.wgpuTex,z.wgpuRenderView||z.wgpuView,"rgba8unorm",i,r,s,g,c,0,0,0,null,0,!0,!0,M,!1,!1,!1,!1,null,null,!1,!1),$===1&&H.grew){if(ur(),_.blPyCache=null,xe&&(t.pendingMipmaps.unshift(...xe),xe=null),Mi(H,!1),q===1){$=-1;break}continue}break}}catch(q){ue.log("invar webgpu layerRender encode error: "+q),$=-1}finally{l.f32=T,l.f32Gen=h,l.curW=A,l.curH=w,l.curScale=L,l.cutOn=N;for(let q=0;q<4;q++)st[q]=D[q];l.adMode=j,l.donorPlanReady=ne,Ze.set(F),Ke.set(P),ui.set(k),l.gn=U,l.gthrough=V,l.adCurMask=re,l.gadN=X}if($!==1){if(xe&&(Wt(t,xe),xe=null),ur(),_.blPyCache=null,Mi(H,!1),R)try{R.destroy()}catch{}return 0}try{dr(t),mr(t),vr(t),de.writeBuffer(t.instBuf,0,g.subarray(0,(c+1)*Y));for(let q=0;q<H.compInsts.length;q++)de.writeBuffer(t.instBuf,(c+1+q)*Y*4,H.compInsts[q]);H.uboCursor>0&&de.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,H.uboCursor*t.uboFloats)),H.postCursor>0&&de.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,H.postCursor*t.postUboFloats)),H.adCursor>0&&de.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,H.adCursor*t.adUboFloats)),H.blitCursor>0&&de.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,H.blitCursor*t.blitUboFloats)),H.blurCsCursor>0&&t.blurCsUboBuf&&de.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,H.blurCsCursor*t.blurCsUboFloats)),H.cullCursor>0&&t.cullUboBuf&&de.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,H.cullCursor*t.cullUboFloats)),de.submit([O.finish()])}catch(q){if(xe&&(Wt(t,xe),xe=null),ur(),_.blPyCache=null,Mi(H,!1),R)try{R.destroy()}catch{}return ue.log("invar webgpu layerRender submit error: "+q),0}if(xe=null,ce&&ce.length>0&&gr(t,ce),se&&se.length>0&&Wt(t,se),Mi(H,!0),R){if(W&&W.wgpuTex){Lt(W),t.cancelPendingMipmap(W.wgpuTex);try{W.wgpuTex.destroy()}catch{}}kt.set(e,z)}return Lt(z),z.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,cr(tt+e),fr(tt+e),wi(!0),1}function Vc(e,i,r,s,n,c,f,a,o,u){if(t.lost||e<=0||i<=0||r<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>v||r>v||c<0||a<0||u<0||c>0&&(!n||n.length<c*4)||a>0&&(!f||f.length<a)||u>0&&(!o||o.length<u*24))return 0;const p=tt+e;for(let R=0;R<u;R++){const b=R*24,g=$i(o[b]),_=$i(o[b+1]),T=$i(o[b+2]),h=$i(o[b+3]),A=$i(o[b+4]),w=$i(o[b+5]),L=$i(o[b+6]);if(g===null||_===null||T===null||h===null||A===null||w===null||L===null||h===p||A===p||h>=qi||A>=qi||w<0||w>6||L<0||L>2||_<3||g<0||_>a-g||T<0||T>=c)return 0;const N=c-T;for(let D=0;D<_;D++){const j=f[g+D];if(j<0||j>=N)return 0}}let S=kt.get(e),y=S;if(y&&y.isF16||u>0&&!Sc(u))return 0;let x=!1;if(!y||y.w!==i||y.h!==r||!y.wgpuTex){x=!0;let R=null;try{R=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:at|it|At|Pt})}catch{if(R)try{R.destroy()}catch{}return 0}if(S&&S.wgpuTex){Lt(S),t.cancelPendingMipmap(S.wgpuTex);try{S.wgpuTex.destroy()}catch{}}const b=R.createView();y={tex:null,fb:null,wgpuTex:R,wgpuView:b,wgpuRenderView:b,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},kt.set(e,y)}const K=d.createCommandEncoder();let E=null;const W=[],z=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(E=t.pendingMipmaps.splice(0),xr(t,K,E,W,z));try{const R=K.beginRenderPass({colorAttachments:[{view:y.wgpuRenderView||y.wgpuView,loadOp:s||x?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(R.setViewport(0,0,i,r,0,1),R.setScissorRect(0,0,i,r),u>0&&c>0&&a>0&&n&&f){const b=Math.max(16,Math.ceil(c*16/4)*4);if(!t.meshVbo||t.meshVboBytes<b){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(b,4096),t.meshVbo=d.createBuffer({size:t.meshVboBytes,usage:32|nt})}const g=Math.max(4,Math.ceil(a*4/4)*4);if(!t.meshIbo||t.meshIboBytes<g){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(g,4096),t.meshIbo=d.createBuffer({size:t.meshIboBytes,usage:16|nt})}const _=n instanceof Float32Array?n.subarray(0,c*4):Float32Array.from(n.slice(0,c*4)),T=f instanceof Uint32Array?f.subarray(0,a):Uint32Array.from(f.slice(0,a));de.writeBuffer(t.meshVbo,0,_),de.writeBuffer(t.meshIbo,0,T),R.setVertexBuffer(0,t.meshVbo),R.setIndexBuffer(t.meshIbo,"uint32");let h=-1;for(let A=0;A<u;A++){const w=A*24,L=o[w]|0,N=o[w+1]|0,D=o[w+2]|0,j=o[w+3]|0,ne=o[w+4]|0,F=o[w+5]|0,P=A*t.meshUboFloats,k=t.meshUboCpu;k[P+0]=o[w+8],k[P+1]=o[w+9],k[P+2]=o[w+10],k[P+3]=o[w+11],k[P+4]=o[w+12],k[P+5]=o[w+13],k[P+6]=o[w+14],k[P+7]=o[w+15],k[P+8]=o[w+16],k[P+9]=o[w+17],k[P+10]=o[w+18],k[P+11]=o[w+19],k[P+12]=o[w+20],k[P+13]=o[w+21],k[P+14]=o[w+22],k[P+15]=o[w+7],k[P+16]=o[w+6],k[P+17]=j>0?1:0,k[P+18]=0,k[P+19]=0,k[P+20]=0,k[P+21]=0,k[P+22]=0,k[P+23]=0,F!==h&&(R.setPipeline(Lc(F)),h=F);const U=j>0?pi(j):null,V=ne>0?pi(ne):null,re=d.createBindGroup({layout:Vl,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:U&&U.wgpuView?U.wgpuView:t.standView},{binding:2,resource:V&&V.wgpuView?V.wgpuView:t.standView},{binding:3,resource:_i}]});R.setBindGroup(0,re,[A*t.meshUboStride]),R.drawIndexed(N,1,L,D,0)}de.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,u*t.meshUboFloats))}R.end(),de.submit([K.finish()]),E=null,z.length>0&&gr(t,z),W.length>0&&Wt(t,W)}catch(R){return E&&(Wt(t,E),E=null),ue.log("invar webgpu meshDrawBatch error: "+R),0}return y.mipmaps&&y.mips>1&&br(y.wgpuTex,i,r,y.mips,"rgba8unorm"),Lt(y),y.gamutP3=void 0,cr(tt+e),fr(tt+e),wi(!0),1}function Kc(e,i,r,s){if(t.lost||e<=0||i<=0||r<=0||i>16384||r>16384||!s)return 0;const n=i*r*4;if(s.byteLength<n)return 0;const c=kt.get(e);if(c&&c.isF16)return 0;const f=s.byteLength===n?s:s.subarray(0,n),a={bytesPerRow:i*4,rowsPerImage:r};let o=c;if(!o||o.w!==i||o.h!==r||!o.wgpuTex){const u=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(i>u||r>u)return 0;let v=null,p=null;try{v=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:at|it|At|Pt}),p=v.createView(),de.writeTexture({texture:v,mipLevel:0},f,a,[i,r,1])}catch(S){if(ue.log("invar webgpu layerUploadRgba error: "+S),v)try{v.destroy()}catch{}return 0}if(c&&c.wgpuTex){Lt(c),t.cancelPendingMipmap(c.wgpuTex);try{c.wgpuTex.destroy()}catch{}}o={tex:null,fb:null,wgpuTex:v,wgpuView:p,wgpuRenderView:p,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},kt.set(e,o)}else{try{de.writeTexture({texture:o.wgpuTex,mipLevel:0},f,a,[i,r,1])}catch(u){return ue.log("invar webgpu layerUploadRgba error: "+u),0}o.mipmaps&&o.mips>1&&br(o.wgpuTex,i,r,o.mips,"rgba8unorm")}return Lt(o),o.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,cr(tt+e),fr(tt+e),wi(!0),1}const Yc=`diagnostic(off, derivative_uniformity);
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
`,$c=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,cl=272;let ul=null,Da=null;const Ar=new Float32Array(cl/4);function Ga(e,i,r){i.failed||(i.failed=!0,!(l.stopped||t.lost||l.deviceGen!==i.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==i||Br&&Br.get(e.id)!==e||(ue.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+r),fi(0,()=>Jt("wgpu-custom-shader",!0)))))}const zi=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",Aa=["out-of-memory","validation","internal"];function Ri(){if(!zi)return;let e=0;try{for(let i=0;i<Aa.length;i++)d.pushErrorScope(Aa[i]),e++}catch(i){for(let r=0;r<e;r++)try{d.popErrorScope().catch(()=>{})}catch{}throw i}}function gi(){return Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()])}function fl(e,i,r){zi&&gi().then(s=>{const n=s.find(Boolean);n&&Ga(e,i,r+": "+(n.message||n))},()=>{})}function ws(e,i){let r=e.wgpu;if(!r||r.st!==t){ul||(ul=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:cl}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),Da=d.createPipelineLayout({bindGroupLayouts:[ul]})),r={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=r,Ri();try{r.mod=d.createShaderModule({label:"invar-custom-"+e.id,code:Yc+e.wgsl+$c}),r.ubuf=d.createBuffer({size:cl,usage:qt|nt})}finally{fl(e,r,"module")}typeof r.mod.getCompilationInfo=="function"&&r.mod.getCompilationInfo().then(n=>{const c=n&&Array.isArray(n.messages)?n.messages.filter(f=>f&&f.type==="error"):[];c.length>0&&Ga(e,r,c.map(f=>`${f.lineNum}:${f.linePos} ${f.message}`).join("; "))},()=>{})}if(r.failed)return null;let s=r.pipes.get(i);if(!s){Ri();try{s=d.createRenderPipeline({label:"invar-custom-"+e.id+":"+i,layout:Da,vertex:{module:r.mod,entryPoint:"invar_custom_vs"},fragment:{module:r.mod,entryPoint:"invar_custom_fs",targets:[{format:i}]},primitive:{topology:"triangle-list"}})}finally{fl(e,r,"pipeline "+i)}r.pipes.set(i,s)}return s}function Hc(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!ws(e,"rgba8unorm")}catch(i){if(ue.log("invar webgpu custom shader create error: "+i),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function jc(e){const i=e&&e.wgpu;if(i&&(e.wgpu=null,i.ubuf&&i.st===t))try{i.ubuf.destroy()}catch{}}function Xc(e,i,r,s,n,c,f,a,o){if(t.lost||!e||!e.wgsl||i<=0||r<=0||s<=0)return 0;const u=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>u||s>u)return 0;const v=Math.min(4,Math.max(0,a|0)),p=tt+i;for(let A=0;A<v;A++){const w=f[A]|0;if(w===p||w>=qi)return 0;if(w>=tt){const L=kt.get(w-tt);if(!L||!L.wgpuTex)return 0}}const S=(o&1)!==0&&t.customF16Ok!==!1,y=(o&2)!==0;let x;try{x=ws(e,S?"rgba16float":"rgba8unorm")}catch(A){return ue.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+A),Jt("wgpu-custom-shader",!0,!0)?-1:0}if(!x)return 0;const K=kt.get(i);let E=K;if(!E||E.w!==r||E.h!==s||!E.wgpuTex||!!E.isF16!==S||!!E.mipmaps!==y){const A=y?Wr(r,s):1,w=at|it|At|Pt;let L=null,N=S;if(N)try{L=d.createTexture({size:[r,s,1],mipLevelCount:A,format:"rgba16float",usage:w})}catch{L=null,t.customF16Ok=!1,N=!1}if(!L)try{L=d.createTexture({size:[r,s,1],mipLevelCount:A,format:"rgba8unorm",usage:w})}catch{return 0}if(K&&K.wgpuTex){Lt(K),t.cancelPendingMipmap(K.wgpuTex);try{K.wgpuTex.destroy()}catch{}}const D=L.createView();E={tex:null,fb:null,wgpuTex:L,wgpuView:D,wgpuRenderView:A>1?L.createView({baseMipLevel:0,mipLevelCount:1}):D,w:r,h:s,isF16:N,mipmaps:y,mips:A,layerGen:++l.wgpuLayerGen},kt.set(i,E)}const W=E.isF16?"rgba16float":"rgba8unorm";if(W!==(S?"rgba16float":"rgba8unorm")){try{x=ws(e,W)}catch(A){return ue.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+A),Jt("wgpu-custom-shader",!0,!0)?-1:0}if(!x)return 0}const z=e.wgpu;Ar.fill(0);const R=Math.min(64,Math.max(0,c|0));for(let A=0;A<R;A++)Ar[A]=n[A];Ar[64]=r,Ar[65]=s;const b=d.createCommandEncoder();let g=null;const _=[],T=[];let h=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(g=t.pendingMipmaps.splice(0),xr(t,b,g,_,T),T.length>0&&(h=new Set(T.map(A=>A.tex)))),Ri();try{const A=[t.standView,t.standView,t.standView,t.standView];for(let N=0;N<v;N++){const D=f[N]|0;if(D<=0)continue;const j=hr(pi(D),1,h);j&&j.view&&(A[N]=j.view)}const w=d.createBindGroup({layout:ul,entries:[{binding:0,resource:{buffer:z.ubuf,offset:0,size:cl}},{binding:1,resource:A[0]},{binding:2,resource:A[1]},{binding:3,resource:A[2]},{binding:4,resource:A[3]},{binding:5,resource:_i}]});de.writeBuffer(z.ubuf,0,Ar);const L=b.beginRenderPass({colorAttachments:[{view:E.wgpuRenderView||E.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});L.setPipeline(x),L.setBindGroup(0,w),L.draw(3,1,0,0),L.end(),de.submit([b.finish()]),g=null}catch(A){return g&&Wt(t,g),ue.log("invar webgpu custom shader run error: "+A),fl(e,z,"run"),0}return fl(e,z,"run"),T.length>0&&gr(t,T),_.length>0&&Wt(t,_),E.mipmaps&&E.mips>1&&br(E.wgpuTex,r,s,E.mips,W),Lt(E),E.gamutP3=void 0,cr(p),fr(p),wi(!0),1}function Jc(){try{const e=C&&C.info;if(e){const i=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(i.length)return"WebGPU ("+i.join(" / ")+")"}}catch{}return"WebGPU"}const Zc=typeof GPUBufferUsage<"u"?GPUBufferUsage.VERTEX:32,Qc=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDEX:16,qa=typeof GPUShaderStage<"u"?GPUShaderStage.VERTEX:1,Ss=typeof GPUShaderStage<"u"?GPUShaderStage.FRAGMENT:2,Fa=["clamp-to-edge","repeat","mirror-repeat"],Oa=["always","never","less","equal","less-equal","greater","not-equal","greater-equal","always"],e0=["float32","float32x2","float32x3","float32x4","uint32"],t0=["triangle-list","line-list","point-list"],i0=["none","front","back"],pl=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha"],Ea=["add","subtract","reverse-subtract","min","max"],Qt=new Map,dl=new Map,Yt=new Map,Wi=new Map,wr=new Map,r0=!!(d&&d.features&&typeof d.features.has=="function"&&d.features.has("float32-filterable"));let Vi=0,qr=null,Sr=null,ei=null,Ui=null,Et=0;function Lt(e){if(!e||(e.depthSubmitSeq=(e.depthSubmitSeq||0)+1,!e.gpu3dWgpu))return;const i=e.gpu3dWgpu;if(e.gpu3dWgpu=null,i.depthTex)try{i.depthTex.destroy()}catch{}if(i.msaaColorTex)try{i.msaaColorTex.destroy()}catch{}if(i.msaaDepthTex)try{i.msaaDepthTex.destroy()}catch{}if(i.resolvedDepthTex)try{i.resolvedDepthTex.destroy()}catch{}}function l0(){Et++,wr.clear(),Vi=0;for(const e of kt.values())Lt(e);for(const e of Qt.values())if(e.buf)try{e.buf.destroy()}catch{}Qt.clear(),dl.clear(),Yt.clear();for(const e of Wi.values())if(e.tex)try{e.tex.destroy()}catch{}Wi.clear(),qr=null,Sr=null,ei=null,Ui=null,!t.lost&&!l.stopped&&l.deviceGen===t.gen&&ks()}function ks(){if(t.lost||l.stopped||l.deviceGen!==t.gen)return qr=null,Sr=null,ei=!1,Ui=null,Promise.resolve(!1);if(ei===!0||ei===!1)return Promise.resolve(ei);if(Ui)return Ui;if(typeof d.createBindGroupLayout!="function"||typeof d.createShaderModule!="function")return ei=!1,Promise.resolve(!1);ei="pending";const e=t.gen,i=Et,r=()=>t.lost||l.stopped||l.deviceGen!==e||t.gen!==e||Et!==i,s=o=>{if(l.deviceGen!==e||t.gen!==e||Et!==i)return!1;ue.log("invar webgpu depth resolve 4x unavailable: "+o),qr=null,Sr=null,ei=!1,Ui=null;for(const u of kt.values())u&&u.gpu3dWgpu&&u.gpu3dWgpu.sampleCount===4&&u.gpu3dWgpu.hasDepth&&Lt(u);return!1};let n=null,c=null,f=null;Ri();try{n=d.createBindGroupLayout({entries:[{binding:0,visibility:Ss,texture:{sampleType:"depth",viewDimension:"2d",multisampled:!0}}]}),c=d.createShaderModule({label:"invar-gpu3d-depth-resolve-4x",code:`
@group(0) @binding(0) var src_depth: texture_depth_multisampled_2d;
@vertex fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn fs(@builtin(position) fc: vec4<f32>) -> @builtin(frag_depth) f32 {
  return textureLoad(src_depth, vec2<i32>(fc.xy), 0);
}
`});const o=d.createPipelineLayout({bindGroupLayouts:[n]});f=d.createRenderPipeline({label:"invar-gpu3d-depth-resolve-4x",layout:o,vertex:{module:c,entryPoint:"vs"},fragment:{module:c,entryPoint:"fs",targets:[]},primitive:{topology:"triangle-list"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"always"}})}catch(o){if(zi)try{gi().catch(()=>{})}catch{}return Promise.resolve(s(o))}const a=[];return zi&&a.push(gi().then(o=>{const u=o.find(Boolean);if(u)throw new Error(u.message||String(u))})),c&&typeof c.getCompilationInfo=="function"&&a.push(c.getCompilationInfo().then(o=>{const u=o&&Array.isArray(o.messages)?o.messages.filter(v=>v&&v.type==="error"):[];if(u.length>0)throw new Error(u.map(v=>`${v.lineNum}:${v.linePos} ${v.message}`).join("; "))})),a.length===0?Promise.resolve(s("no async validation API available")):(Ui=Promise.all(a).then(()=>r()?!1:(qr=n,Sr=f,ei=!0,!0),o=>r()?!1:s(o)),Ui)}function Cs(){if(t.lost)return 0;ei===null&&ks();let e=Za|Rs|Qa;return t.customF16Ok!==!1&&(e|=Us|Ds),ei===!0&&(e|=Gs),e}function s0(e,i,r){if(t.lost||e<=0||i<0||i>3||!r||r.byteLength<=0||r.byteLength>an)return!1;const s=i===3?16:4,n=Math.ceil(r.byteLength/s)*s,c=(i===0?Zc:i===3?qt:Qc)|nt,f=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength),a=new Uint8Array(n);a.set(f);let o=null,u=!1;try{Ri(),u=zi,o=d.createBuffer({size:n,usage:c}),de.writeBuffer(o,0,a,0,n)}catch(S){if(ue.log("invar webgpu gpu3d buffer create error: "+S),o)try{o.destroy()}catch{}if(u)try{gi().catch(()=>{})}catch{}return!1}const v=Qt.get(e);if(v&&v.buf)try{v.buf.destroy()}catch{}const p={buf:o,usage:i,byteLen:r.byteLength,allocSize:n,shadow:a};return Qt.set(e,p),u&&Na("buffer",0,Qt,e,p,o),!0}function Na(e,i,r,s,n,c){const f=a=>{if(!(t.lost||r.get(s)!==n)){ue.log("invar webgpu gpu3d "+e+" scope "+a),r.delete(s);try{c.destroy()}catch{}pn(i,s)}};gi().then(a=>{const o=a.find(Boolean);o&&f("error: "+(o.message||o))},a=>f("rejected: "+a))}function a0(e,i,r){if(t.lost||e<=0||i<0||!r||r.byteLength<=0)return!1;const s=Qt.get(e);if(!s||!s.buf||i>s.byteLen||r.byteLength>s.byteLen-i)return!1;const n=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength);try{if((i&3)===0&&(n.byteLength&3)===0)return s.shadow&&s.shadow.set(n,i),de.writeBuffer(s.buf,i,n),!0;if(!s.shadow)return!1;s.shadow.set(n,i);const c=i&-4,f=Math.min(s.allocSize,i+n.byteLength+3&-4);return de.writeBuffer(s.buf,c,s.shadow,c,f-c),!0}catch(c){return ue.log("invar webgpu gpu3d buffer update error: "+c),!1}}function n0(e){const i=Qt.get(e);if(i&&(Qt.delete(e),i.buf))try{i.buf.destroy()}catch{}}function o0(e,i,r,s,n,c){if(t.lost||e<=0||i<0||i>2||r<0||r>2||s<0||s>5||n<0||n>5||c<0||c>8)return!1;const f=s===0||s===3||s===5?"nearest":"linear",a=n===0||n===3||n===5?"nearest":"linear",o=n===2||n===5?"linear":"nearest",u={addressModeU:Fa[i],addressModeV:Fa[r],magFilter:f,minFilter:a,mipmapFilter:o};c!==0&&(u.compare=Oa[c]);try{const v=d.createSampler(u);return dl.set(e,{samp:v,compare:c!==0,nearest:f==="nearest"&&a==="nearest"&&o==="nearest"}),!0}catch(v){return ue.log("invar webgpu gpu3d sampler create error: "+v),!1}}function c0(e){dl.delete(e)}function u0(){return Cs()!==0?"webgpu":""}function f0(e,i,r,s,n,c){if(t.lost)return!1;const f=t.device&&t.device.limits&&t.device.limits.maxTextureDimension2D||8192,a=un(e,i,r,s,n,c,f);if(!a)return!1;const o=fn(s,i,r,a.u8,a.wantMips);if(!o)return!1;let u=null,v=null,p=!1,S=null;try{Ri(),p=zi,u=d.createTexture({size:[i,r,1],mipLevelCount:o.length,format:a.info.wgpu,usage:it|Pt});for(let x=0;x<o.length;x++){const K=o[x];de.writeTexture({texture:u,mipLevel:x},K.data,{bytesPerRow:K.w*a.info.bpp,rowsPerImage:K.h},{width:K.w,height:K.h,depthOrArrayLayers:1})}v=u.createView(),S={tex:u,view:v,w:i,h:r,fmt:s,levels:o.length};const y=Wi.get(e);if(y&&y.tex)try{y.tex.destroy()}catch{}return Wi.set(e,S),p&&(p=!1,Na("texture",3,Wi,e,S,u)),!0}catch(y){if(u)try{u.destroy()}catch{}return ue.log("invar webgpu gpu3d texture create error: "+y),!1}finally{if(p){p=!1;try{gi().catch(()=>{})}catch{}}}}function p0(e){const i=Wi.get(e);if(i&&(Wi.delete(e),i.tex))try{i.tex.destroy()}catch{}}function d0(e){const i=e.replace(/\r\n|[\r\u000b\u000c\u0085\u2028\u2029]/g,`
`).replace(/[\u200e\u200f]/g," ");let r="",s=0;for(let n=0;n<i.length;n++){const c=i[n],f=i[n+1];if(s>0){c==="/"&&f==="*"?(s++,n++):c==="*"&&f==="/"?(s--,n++,s===0&&(r+=" ")):c===`
`&&(r+=`
`);continue}if(c==="/"&&f==="*"){s=1,n++;continue}if(c==="/"&&f==="/"){for(;n<i.length&&i[n]!==`
`;)n++;r+=`
`;continue}r+=c}return s===0?r:null}function m0(e){if(e.indexOf("")!==-1||e.indexOf("")!==-1)return null;const i=[],r=[];let s="",n=0,c=-1;for(let v=0;v<e.length;v++){const p=e[v];if(p==="{")n===0&&(s+=" "+i.length+"",c=v+1),r.push(0),n++;else if(p==="}"){if(n--,n<0||r.pop()!==0)return null;n===0&&(i.push(e.slice(c,v)),c=-1,s+=";")}else if(n===0)s+=p;else if(p==="(")r[r.length-1]++;else if(p===")")if(r[r.length-1]>0)r[r.length-1]--;else return null}if(n!==0||r.length!==0)return null;const f=[];let a=0,o=0;for(let v=0;v<s.length;v++){const p=s[v];if(p==="(")a++;else if(p===")")if(a>0)a--;else return null;else if(p===";"&&a===0){const S=s.slice(o,v).trim();S&&f.push(S),o=v+1}}if(a!==0)return null;const u=s.slice(o).trim();return u&&f.push(u),{decls:f,bodies:i}}function Ia(e){const i=[];let r=0;for(;r<e.length;){for(;r<e.length&&/\s/.test(e[r]);)r++;if(e[r]!=="@")break;r++;const s=/^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(r));if(!s)return null;const n=s[0];r+=n.length;let c=null,f=r;for(;f<e.length&&/\s/.test(e[f]);)f++;if(e[f]==="("){r=f+1;const a=r;let o=1;for(;r<e.length&&o>0;)e[r]==="("?o++:e[r]===")"&&o--,r++;if(o!==0)return null;c=e.slice(a,r-1).trim()}i.push({name:n,arg:c})}return{attrs:i,rest:e.slice(r).trim()}}function v0(e){const i=new Map,r=new Map,s=()=>({kinds:i,uniformMinSizes:new Map});try{const n=d0(e);if(n===null)return s();const c=m0(n);if(!c)return s();const f=(z,R)=>z>1?Math.ceil(R/z)*z:R,a=(z,R)=>{const b=[];let g=0,_=0,T=0;for(let h=0;h<z.length;h++){const A=z[h];A==="<"?g++:A===">"?g>0&&g--:A==="("?_++:A===")"?_>0&&_--:A===R&&g===0&&_===0&&(b.push(z.slice(T,h)),T=h+1)}return b.push(z.slice(T)),b},o=new Map,u=new Map,v=new Map,p=new Map,S=[],y=(z,R,b)=>{if(p.has(R)){const g=p.get(R);g&&g.set(R,null),z.set(R,null),p.set(R,null)}else p.set(R,z),z.set(R,b)};for(let z=0;z<c.decls.length;z++){const R=Ia(c.decls[z]);if(!R){if(/\bvar\b/.test(c.decls[z]))return s();continue}const b=R.rest;let g;(g=/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*[^=;]+)?=\s*([\s\S]+)$/.exec(b))?y(o,g[1],g[2].trim()):(g=/^alias\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/.exec(b))?y(u,g[1],g[2].trim()):(g=/^struct\s+([A-Za-z_][A-Za-z0-9_]*)\s*\x01(\d+)\x02$/.exec(b))?y(v,g[1],c.bodies[Number(g[2])]):/^var(?:\s*<|\s+)/.test(b)&&S.push(R)}const x=(z,R)=>{const b=String(z||"").trim();if(!b)return NaN;let g=0;const _=()=>{for(;g<b.length&&/\s/.test(b[g]);)g++},T=()=>{let L=h();if(!Number.isSafeInteger(L))return NaN;for(;;){_();const N=b[g];if(N!=="+"&&N!=="-")break;g++;const D=h();if(!Number.isSafeInteger(D))return NaN;if(L=N==="+"?L+D:L-D,!Number.isSafeInteger(L))return NaN}return L},h=()=>{let L=A();if(!Number.isSafeInteger(L))return NaN;for(;;){_();const N=b[g];if(N!=="*"&&N!=="/"&&N!=="%")break;g++;const D=A();if(!Number.isSafeInteger(D))return NaN;if((N==="/"||N==="%")&&D===0)return NaN;if(L=N==="*"?L*D:N==="/"?Math.trunc(L/D):L%D,!Number.isSafeInteger(L))return NaN}return L},A=()=>{if(_(),b[g]==="+")return g++,A();if(b[g]==="-"){g++;const D=A();return Number.isSafeInteger(D)?-D:NaN}if(b[g]==="("){g++;const D=T();return _(),b[g]!==")"?NaN:(g++,D)}const L=b.slice(g);let N;if(N=/^(0[xX][0-9a-fA-F]+)(?:[ui]\b)?/.exec(L)){if(L[N[0].length]===".")return NaN;g+=N[0].length;const D=parseInt(N[1],16);return Number.isSafeInteger(D)?D:NaN}if(N=/^(\d+)(?:[ui]\b)?/.exec(L)){if(L[N[0].length]===".")return NaN;g+=N[0].length;const D=parseInt(N[1],10);return Number.isSafeInteger(D)?D:NaN}if(N=/^([A-Za-z_][A-Za-z0-9_]*)/.exec(L)){const D=N[1];if(g+=D.length,_(),b[g]==="("||!o.has(D)||o.get(D)===null||R.has(D))return NaN;R.add(D);const j=x(o.get(D),R);return R.delete(D),j}return NaN},w=T();return _(),g===b.length&&Number.isSafeInteger(w)?w:NaN},K=new Map,E=(z,R)=>{const b=String(z||"").replace(/\s+/g,"");if(!b)return null;if(K.has(b))return K.get(b);if(u.has(b)){const _=u.get(b);if(_===null||R.has("a:"+b))return null;R.add("a:"+b);const T=E(_,R);return R.delete("a:"+b),T&&K.set(b,T),T}let g=null;if(b==="f32"||b==="i32"||b==="u32")g={align:4,size:4};else if(b==="f16")g={align:2,size:2};else{let _;if(_=/^vec([234])([fiuh])$/.exec(b)){const T=Number(_[1]),h=_[2]==="h"?2:4;g={align:(T===2?2:4)*h,size:T*h}}else if(_=/^vec([234])<([fiu]32|f16)>$/.exec(b)){const T=Number(_[1]),h=_[2]==="f16"?2:4;g={align:(T===2?2:4)*h,size:T*h}}else if(_=/^mat([234])x([234])([fh])$/.exec(b)){const T=Number(_[1]),h=Number(_[2]),A=_[3]==="h"?2:4,w=(h===2?2:4)*A;g={align:w,size:T*f(w,h*A)}}else if(_=/^mat([234])x([234])<(f32|f16)>$/.exec(b)){const T=Number(_[1]),h=Number(_[2]),A=_[3]==="f16"?2:4,w=(h===2?2:4)*A;g={align:w,size:T*f(w,h*A)}}else if(b.startsWith("array<")&&b.endsWith(">")){const T=b.slice(6,-1),h=a(T,",");if(h.length!==2)return null;const A=x(h[1],new Set);if(!(A>0))return null;const w=E(h[0],R);if(!w)return null;const L=f(w.align,w.size);g={align:w.align,size:A*L}}else if(v.has(b)){const T=v.get(b);if(T===null||R.has("s:"+b))return null;R.add("s:"+b);const h=a(T,",");let A=0,w=1,L=!0;for(let N=0;N<h.length;N++){const D=h[N].trim();if(!D)continue;const j=Ia(D);if(!j){L=!1;break}let ne=null,F=null;for(let re=0;re<j.attrs.length;re++){const X=j.attrs[re];if(X.name==="align"){const Z=x(X.arg,new Set);if(!(Z>0)||(Z&Z-1)!==0||ne!==null){L=!1;break}ne=Z}else if(X.name==="size"){const Z=x(X.arg,new Set);if(!(Z>0)||F!==null){L=!1;break}F=Z}}if(!L)break;const P=/^[A-Za-z_][A-Za-z0-9_]*\s*:\s*(.+)$/.exec(j.rest);if(!P){L=!1;break}const k=E(P[1],R);if(!k){L=!1;break}const U=ne!==null?ne:k.align;if(U<k.align){L=!1;break}const V=F!==null?F:k.size;if(V<k.size){L=!1;break}A=f(U,A)+V,U>w&&(w=U)}R.delete("s:"+b),L&&A>0&&(g={align:w,size:f(w,A)})}}return g&&K.set(b,g),g},W=new Set;for(let z=0;z<S.length;z++){const{attrs:R,rest:b}=S[z],g=/^var(?:\s*<\s*([^>]+?)\s*>)?\s+[A-Za-z_][A-Za-z0-9_]*\s*:\s*([\s\S]+)$/.exec(b),_=g?!!(g[1]&&g[1].split(",")[0].trim()==="uniform"):/^var\s*<\s*uniform\b/.test(b);if(!g){if(_)return s();continue}let T=null,h=null,A=!1;for(let N=0;N<R.length;N++){const D=R[N];D.name==="group"?T?A=!0:T=D:D.name==="binding"&&(h?A=!0:h=D)}if(A||!!T!=!!h){if(_)return s();continue}if(!T)continue;const w=x(T.arg,new Set);if(!Number.isSafeInteger(w)){if(_)return s();continue}if(w!==0)continue;const L=x(h.arg,new Set);if(!Number.isSafeInteger(L)||L<0){if(_)return s();continue}if(W.has(L)||i.has(L)?(W.add(L),i.delete(L)):i.set(L,g[2].replace(/\s+/g,"")),_)if(W.has(L)||r.has(L))r.set(L,0);else{const N=E(g[2],new Set);r.set(L,N&&N.size>0?N.size:0)}else W.has(L)&&r.has(L)&&r.set(L,0)}}catch{return s()}return{kinds:i,uniformMinSizes:r}}function Ba(e){if(!(e>0))return;const i=wr.get(e);wr.delete(e),i&&(i.sealed=!0,i.pendingChecks<=0&&(i.settled=!0,i.failed||(i.entries=null)))}function _0(e){const i=e|0;if(i<=0){const r=Vi;Vi=0,Ba(r);return}Vi>0&&Vi!==i&&Ba(Vi),Vi=i,wr.has(i)||wr.set(i,Ts(!1))}function ml(e,i){if(!e||e.failed)return;if(e.failed=!0,e.sealed&&e.pendingChecks<=0&&(e.settled=!0),l.deviceGen!==e.gen||Et!==e.resetGen){e.entries=null;return}const r=e.entries;if(e.entries=null,r)for(let s=r.length-1;s>=0;s--){const n=r[s];n.rec.failed=!0,n.rec.pipe=null,Yt.get(n.id)===n.rec&&(n.prev!==void 0?Yt.set(n.id,n.prev):Yt.delete(n.id))}ue.log("invar webgpu gpu3d pipeline batch rolled back: "+i),ue.requestFrame()}function kr(e){e.pendingChecks--,e.sealed&&e.pendingChecks<=0&&(e.settled=!0,e.failed||(e.entries=null),ue.requestFrame())}function g0(e,i,r){if(!e.wgslSrc)return null;const s=t.device&&t.device.limits||{},n=s.maxVertexBufferArrayStride||2048,c=s.maxVertexAttributes||16,f=s.maxVertexBuffers||8;if(e.colorFormat===3&&t.customF16Ok===!1||e.streams.length>f||e.attrs.length>c)return null;for(let _=0;_<e.streams.length;_++){const T=e.streams[_];if(T.stride>n||T.stride%4!==0)return null;for(let h=0;h<T.attrs.length;h++)if(T.attrs[h].offset%4!==0)return null}const{kinds:a,uniformMinSizes:o}=v0(e.wgslSrc),u=new Map,v=new Map,p=new Set,S=new Set;for(const _ of e.textureBindings){const T=a.get(16+_.texSlot)||"texture_2d<f32>",h=T.startsWith("texture_depth_");u.set(_.texSlot,h?"depth":T.includes("<u32>")?"uint":T.includes("<i32>")?"sint":"float"),(a.get(32+_.sampSlot)||"sampler")==="sampler_comparison"?v.set(_.sampSlot,"comparison"):(h?p.add(_.sampSlot):S.add(_.sampSlot),v.has(_.sampSlot)||v.set(_.sampSlot,"filtering"))}for(const _ of p)!S.has(_)&&v.get(_)!=="comparison"&&v.set(_,"non-filtering");const y=[],x=qa|Ss;let K=!1;for(const _ of e.uniformBlocks){const T=o.get(_.slot)||0;if(T>0){const h=Math.ceil(T/16)*16;y.push({binding:_.slot,visibility:x,buffer:{type:"uniform",minBindingSize:h}})}else K=!0,y.push({binding:_.slot,visibility:x,buffer:{type:"uniform"}})}for(const[_,T]of u)y.push({binding:16+_,visibility:x,texture:{sampleType:T,viewDimension:"2d"}});for(const[_,T]of v)y.push({binding:32+_,visibility:x,sampler:{type:T}});const E=e.streams.map(_=>({arrayStride:_.stride,stepMode:_.stepMode===1?"instance":"vertex",attributes:_.attrs.map(T=>({shaderLocation:T.location,format:e0[T.format],offset:T.offset}))})),W={format:e.colorFormat===3?"rgba16float":"rgba8unorm"};if(e.blendEnabled){const _=Ea[e.opRgb],T=Ea[e.opAlpha],h=_==="min"||_==="max",A=T==="min"||T==="max";W.blend={color:{operation:_,srcFactor:h?"one":pl[e.srcRgb],dstFactor:h?"one":pl[e.dstRgb]},alpha:{operation:T,srcFactor:A?"one":pl[e.srcAlpha],dstFactor:A?"one":pl[e.dstAlpha]}}}const z={label:"invar-gpu3d-"+i,vertex:{module:null,entryPoint:e.wgslVs||"vs_main",buffers:E},fragment:{module:null,entryPoint:e.wgslFs||"fs_main",targets:[W]},primitive:{topology:t0[e.topology],cullMode:i0[e.cullMode],frontFace:e.frontFace===1?"cw":"ccw"},multisample:{count:e.sampleCount}};if(e.hasDepth){const _={format:"depth32float",depthWriteEnabled:!!e.depthWrite,depthCompare:e.depthTest?Oa[e.depthCompare]:"always"};e.polygonOffsetEnabled&&e.topology===0&&(_.depthBias=Math.trunc(e.polygonOffsetUnits),_.depthBiasSlopeScale=e.polygonOffsetFactor),z.depthStencil=_}const R={id:i,gen:l.deviceGen,resetGen:Et,desc:e,bgl:null,pipe:null,mod:null,pipeDescBase:null,failed:!1,texSlots:u,sampSlots:v,uniformMinSizes:o,unverifiedUniform:K,batch:r,variants:null},b=(_,T)=>{l.deviceGen!==R.gen||Et!==R.resetGen||ml(r,"pipe "+R.id+" "+_+": "+T)};let g=!1;try{Ri(),g=zi;const _=d.createBindGroupLayout({entries:y}),T=d.createPipelineLayout({bindGroupLayouts:[_]}),h=d.createShaderModule({label:"invar-gpu3d-mod-"+i,code:e.wgslSrc});z.layout=T,z.vertex.module=h,z.fragment.module=h,R.bgl=_,R.mod=h,R.pipeDescBase=z;let A=Promise.resolve();typeof h.getCompilationInfo=="function"&&(r.pendingChecks++,A=h.getCompilationInfo().then(w=>{const L=w&&Array.isArray(w.messages)?w.messages.filter(N=>N&&N.type==="error"):[];L.length>0&&b("WGSL error",L.map(N=>`${N.lineNum}:${N.linePos} ${N.message}`).join("; ")),kr(r)},w=>{t.lost||b("WGSL compilationInfo rejected",w),kr(r)})),or>=0||globalThis.__mbrender||typeof d.createRenderPipelineAsync!="function"?R.pipe=d.createRenderPipeline(z):(r.pendingChecks++,r.compiling=!0,d.createRenderPipelineAsync(z).then(w=>{R.pipe=w,kr(r)},w=>A.then(()=>{b("pipeline error",w&&w.message||w),kr(r)})))}catch(_){ue.log("invar webgpu gpu3d pipeline create error: "+_),R.failed=!0,R.pipe=null}return g&&(r.pendingChecks++,gi().then(_=>{const T=_.find(Boolean);T&&b("pipeline scope error",T.message||T),kr(r)},_=>{t.lost||b("pipeline scope rejected",_),kr(r)})),R.failed?null:R}function Ps(e){const i=Yt.get(e);return!i||i.failed||i.gen!==l.deviceGen||i.resetGen!==Et?-1:i.batch.compiling&&!i.batch.settled?0:i.pipe?1:-1}function x0(e){const i=Ps(e),r=i===1?Yt.get(e).variants:null;if(r){for(const s of r.values())if(s.compiling)return 0}return i}function b0(e,i){if(t.lost||e<=0)return!1;const r=nn(i);return r?Wa([e],[r],Ts(!0)):!1}function Ts(e){return{failed:!1,settled:!1,sealed:e,compiling:!1,pendingChecks:0,entries:[],gen:l.deviceGen,resetGen:Et}}function h0(e,i){if(t.lost)return!1;const r=Vi,s=r>0&&wr.get(r)||null;if(s&&(s.failed||s.gen!==l.deviceGen||s.resetGen!==Et))return!1;const n=on(e,i);return n?n.length===0?!0:Wa(e,n,s||Ts(!0)):(s&&ml(s,"invalid batch frame"),!1)}function Wa(e,i,r){const s=r.sealed?null:r;for(let c=0;c<i.length;c++){const f=e[c]|0,a=Yt.get(f);if(a&&a.batch&&a.batch!==r&&!a.batch.settled)return s&&ml(s,"overlapping pending pipeline id "+f),!1}const n=[];for(let c=0;c<i.length;c++){const f=e[c]|0,a=Yt.has(f)?Yt.get(f):void 0,o=g0(i[c],f,r);if(!o){for(let u=0;u<n.length;u++)n[u].rec.failed=!0,n[u].rec.pipe=null;return s?ml(s,"pipe "+f+" synchronous create failed"):(r.failed=!0,r.sealed&&r.pendingChecks<=0&&(r.settled=!0),r.entries=null),!1}n.push({id:f,rec:o,prev:a})}r.entries||(r.entries=[]);for(let c=0;c<n.length;c++){const f=n[c];r.entries.push(f),Yt.set(f.id,f.rec)}return r.sealed&&r.pendingChecks<=0&&!r.failed&&(r.settled=!0,r.entries=null),!0}function y0(e){Yt.delete(e)}function w0(e,i,r,s,n,c,f){if(!n&&c===1)return Lt(e),!0;const a=e.gpu3dWgpu;if(a&&a.w===i&&a.h===r&&a.format===s&&a.colorTex===e.wgpuTex&&a.hasDepth===n&&a.sampleCount===c&&(!n||c!==4||!!a.resolvedDepthTex===f))return!0;Lt(e);const o={w:i,h:r,format:s,colorTex:e.wgpuTex,mips:e.mips||1,hasDepth:n,sampleCount:c,depthTex:null,depthView:null,msaaColorTex:null,msaaColorView:null,msaaDepthTex:null,msaaDepthView:null,resolvedDepthTex:null,resolvedDepthView:null};try{c===4?(o.msaaColorTex=d.createTexture({size:[i,r,1],sampleCount:4,format:s,usage:at}),o.msaaColorView=o.msaaColorTex.createView(),n&&(o.msaaDepthTex=d.createTexture({size:[i,r,1],sampleCount:4,format:"depth32float",usage:at|it}),o.msaaDepthView=o.msaaDepthTex.createView({aspect:"depth-only"}),f&&(o.resolvedDepthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:at|it}),o.resolvedDepthView=o.resolvedDepthTex.createView({aspect:"depth-only"})))):n&&(o.depthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:at|it}),o.depthView=o.depthTex.createView({aspect:"depth-only"}))}catch(u){return ue.log("invar webgpu gpu3d attachment alloc error: "+u),e.gpu3dWgpu=o,Lt(e),!1}return e.gpu3dWgpu=o,!0}function S0(e,i,r,s,n){if(e<=0||e>=qi-tt)return!1;const c=()=>{const k=kt.get(e);k&&Lt(k)},f=()=>(c(),!1);if(t.lost||i<=0||r<=0)return f();const a=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>a||r>a)return f();const o=(s&en)!==0,u=(s&tn)!==0,v=(s&rn)!==0?4:1,p=(s&ln)!==0,S=Cs();if(v===4&&!(S&Rs)||o&&!(S&Us)||o&&v===4&&!(S&Ds))return f();const y=(S&Gs)!==0,x=cn(n,i,r,e,u,v,S);if(!x)return f();const K=o?"rgba16float":"rgba8unorm",E=p?Wr(i,r):1;let W=kt.get(e),z=W;const R=!z||!z.wgpuTex||z.w!==i||z.h!==r||!!z.isF16!==o||!!z.mipmaps!==p||(z.mips||1)!==E,b=[];let g=!1;for(let k=0;k<x.draws.length;k++){const U=x.draws[k],V=Yt.get(U.pipeId),re=Ps(U.pipeId);if(re<0)return f();re===0&&(g=!0);const X=V.desc;if(X.colorFormat===3!==o||X.hasDepth!==u||X.sampleCount!==v||U.vbIds.length<X.streams.length)return f();const Z=[];for(let q=0;q<X.streams.length;q++){const M=Qt.get(U.vbIds[q]);if(!M||!M.buf||M.usage!==0)return f();Z.push(M)}let $=null;if(U.ibId>0){if($=Qt.get(U.ibId),!$||!$.buf||$.usage!==(U.ibU32?2:1))return f();if(U.count>0&&U.instCount>0){const q=U.ibU32?4:2,M=U.first*q,G=U.count*q;if(M<0||G<0||M>$.byteLen||G>$.byteLen-M)return f()}}const O=new Map;for(const q of U.uniforms){const M=Qt.get(q.bufId);if(!M||!M.buf||M.usage!==3||!(M.byteLen>0)||!(M.allocSize>0))return f();O.set(q.slot,M)}const H=new Map,xe=new Map,se=new Map;for(const q of U.textures){const M=dl.get(q.sid);if(!M||!M.samp||se.has(q.sslot)&&se.get(q.sslot)!==q.sid)return f();H.set(q.tslot,q),se.set(q.sslot,q.sid),xe.set(q.sslot,M)}const ce=[];if(u&&V.unverifiedUniform)return f();for(const q of X.uniformBlocks){const M=O.get(q.slot);if(!M)return f();const G=V.uniformMinSizes&&V.uniformMinSizes.get(q.slot)||0;if(G>0&&M.byteLen<G)return f();ce.push({kind:"buf",binding:q.slot,buf:M.buf})}for(const[q]of V.texSlots){const M=H.get(q);if(!M)return f();ce.push({kind:"tex",binding:16+q,tid:M.tid})}for(const[q]of V.sampSlots){const M=xe.get(q);if(!M)return f();ce.push({kind:"samp",binding:32+q,samp:M.samp})}b.push({dr:U,rec:V,vbs:Z,ib:$,bgPlan:ce,sMap:xe})}for(const k of b){let U=0,V=0;const re=k.sMap;for(const X of k.bgPlan)if(X.kind==="tex")if(X.tid>=Nr){if(X.tid===Nr||X.tid>=Nr+Ja+1)return f();const Z=Wi.get(X.tid-Nr);if(!Z||!Z.view)return f();if(X.view=Z.view,Z.fmt===6){const $=X.binding-16;for(const O of k.rec.desc.textureBindings){if(O.texSlot!==$)continue;const H=re.get(O.sampSlot);if(!H||H.compare||!H.nearest)return f();r0||(U|=1<<O.texSlot,V|=1<<O.sampSlot)}}}else if(X.tid>=qi){const Z=X.tid-qi,$=kt.get(Z),O=$&&$.gpu3dWgpu;if(!$||!O||!O.hasDepth||O.colorTex!==$.wgpuTex||O.w!==$.w||O.h!==$.h||O.mips!==($.mips||1))return $&&Lt($),f();if(O.sampleCount===4){if(!y||!O.resolvedDepthView)return f();X.view=O.resolvedDepthView}else{if(!O.depthView)return f();X.view=O.depthView}const H=X.binding-16;if(k.rec.texSlots.get(H)==="float")for(const xe of k.rec.desc.textureBindings){if(xe.texSlot!==H)continue;const se=re.get(xe.sampSlot);if(!se||se.compare||!se.nearest)return f();U|=1<<xe.texSlot,V|=1<<xe.sampSlot}}else{const Z=pi(X.tid);if(!Z||!Z.wgpuView||z&&Z.wgpuTex&&Z.wgpuTex===z.wgpuTex)return f();X.src=Z}if(k.bgl=k.rec.bgl,k.pipe=k.rec.pipe,U!==0&&Ps(k.dr.pipeId)===1){for(const $ of k.rec.desc.textureBindings)if((V&1<<$.sampSlot)!==0){const O=re.get($.sampSlot);if(!O||O.compare||!O.nearest)return f()}const X=U+":"+V;k.rec.variants||(k.rec.variants=new Map);let Z=k.rec.variants.get(X);if(!Z){if(!k.rec.mod||!k.rec.pipeDescBase)return f();const $=qa|Ss,O=[];for(const G of k.rec.desc.uniformBlocks){const ie=k.rec.uniformMinSizes&&k.rec.uniformMinSizes.get(G.slot)||0;ie>0?O.push({binding:G.slot,visibility:$,buffer:{type:"uniform",minBindingSize:Math.ceil(ie/16)*16}}):O.push({binding:G.slot,visibility:$,buffer:{type:"uniform"}})}for(const[G,ie]of k.rec.texSlots){const Le=(U&1<<G)!==0?"unfilterable-float":ie;O.push({binding:16+G,visibility:$,texture:{sampleType:Le,viewDimension:"2d"}})}for(const[G,ie]of k.rec.sampSlots){const Le=(V&1<<G)!==0&&ie!=="comparison"?"non-filtering":ie;O.push({binding:32+G,visibility:$,sampler:{type:Le}})}const H=Z={bgl:null,pipe:null,failed:!1,compiling:!1,gen:l.deviceGen,resetGen:Et},xe=()=>!t.lost&&l.deviceGen===H.gen&&Et===H.resetGen,se=G=>{H.failed||!xe()||(H.failed=!0,H.pipe=null,ue.log("invar webgpu gpu3d unfilterable variant error: "+(G&&G.message||G)))};let ce=!1,q=null;try{Ri(),ce=zi,H.bgl=d.createBindGroupLayout({entries:O});const G=d.createPipelineLayout({bindGroupLayouts:[H.bgl]}),ie=Object.assign({},k.rec.pipeDescBase,{layout:G});or>=0||globalThis.__mbrender||typeof d.createRenderPipelineAsync!="function"?H.pipe=d.createRenderPipeline(ie):(H.compiling=!0,q=d.createRenderPipelineAsync(ie))}catch(G){H.compiling=!1,se(G)}const M=ce?gi().then(G=>{const ie=G.find(Boolean);ie&&se(ie)},se):null;q&&Promise.all([q.then(G=>{H.pipe=G},se),M]).then(()=>{H.compiling=!1,xe()&&ue.requestFrame()}),k.rec.variants.set(X,Z)}if(Z.compiling){g=!0;continue}if(Z.failed||!Z.pipe||!Z.bgl)return f();k.bgl=Z.bgl,k.pipe=Z.pipe}}if(g)return sn;let _=0;const T=l.deviceGen,h=Et;let A=null,w=z,L=null;const N=[],D=[];let j=null,ne=!1,F=null,P=null;try{if(Ri(),ne=zi,R){const $=at|it|At|Pt;F=d.createTexture({size:[i,r,1],mipLevelCount:E,format:K,usage:$});const O=F.createView(),H=E>1?F.createView({baseMipLevel:0,mipLevelCount:1}):O,xe={tex:null,fb:null,wgpuTex:F,wgpuView:O,wgpuRenderView:H,w:i,h:r,isF16:o,mipmaps:p,mips:E,layerGen:++l.wgpuLayerGen};if(W&&W.wgpuTex){Lt(W),t.cancelPendingMipmap(W.wgpuTex);try{W.wgpuTex.destroy()}catch{}cr(tt+e),fr(tt+e)}F=null,z=xe,w=z,kt.set(e,z)}if(!w0(z,i,r,K,u,v,y))return f();_=z.depthSubmitSeq=(z.depthSubmitSeq||0)+1,A=z.gpu3dWgpu;const k=d.createCommandEncoder();t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),xr(t,k,L,N,D),D.length>0&&(j=new Set(D.map($=>$.tex))));const U=z.gpu3dWgpu,V=z.wgpuRenderView||z.wgpuView,X={colorAttachments:[v===4?{view:U.msaaColorView,resolveTarget:V,loadOp:"clear",storeOp:"discard",clearValue:{r:x.cc[0],g:x.cc[1],b:x.cc[2],a:x.cc[3]}}:{view:V,loadOp:x.hasCc||R?"clear":"load",storeOp:"store",clearValue:x.hasCc?{r:x.cc[0],g:x.cc[1],b:x.cc[2],a:x.cc[3]}:{r:0,g:0,b:0,a:0}}]};u&&(X.depthStencilAttachment={view:v===4?U.msaaDepthView:U.depthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:x.cd});const Z=k.beginRenderPass(X);Z.setViewport(x.vx,x.vy,x.vw,x.vh,0,1);for(const $ of b){const{dr:O,rec:H,vbs:xe,ib:se,bgPlan:ce}=$;if(O.count===0||O.instCount===0)continue;let q=x.vx,M=x.vy,G=x.vx+x.vw,ie=x.vy+x.vh;if(O.hasSc&&(q=Math.max(0,O.sx),M=Math.max(0,O.sy),G=Math.min(i,O.sx+O.sw),ie=Math.min(r,O.sy+O.sh),G<=q||ie<=M))continue;Z.setScissorRect(q,M,G-q,ie-M),Z.setPipeline($.pipe||H.pipe);const Le=[];for(const we of ce)if(we.kind==="buf")Le.push({binding:we.binding,resource:{buffer:we.buf}});else if(we.kind==="samp")Le.push({binding:we.binding,resource:we.samp});else if(we.view)Le.push({binding:we.binding,resource:we.view});else{const ze=hr(we.src,1,j);Le.push({binding:we.binding,resource:ze&&ze.view?ze.view:t.standView})}const $e=d.createBindGroup({layout:$.bgl||H.bgl,entries:Le});Z.setBindGroup(0,$e);for(let we=0;we<xe.length;we++)Z.setVertexBuffer(we,xe[we].buf);se?(Z.setIndexBuffer(se.buf,O.ibU32?"uint32":"uint16"),Z.drawIndexed(O.count,O.instCount,O.first,0,0)):Z.draw(O.count,O.instCount,O.first,0)}if(Z.end(),v===4&&u&&y&&U.msaaDepthView&&U.resolvedDepthView&&Sr){const $=k.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:U.resolvedDepthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:1}});$.setViewport(0,0,i,r,0,1),$.setScissorRect(0,0,i,r),$.setPipeline(Sr);const O=d.createBindGroup({layout:qr,entries:[{binding:0,resource:U.msaaDepthView}]});$.setBindGroup(0,O),$.draw(3,1,0,0),$.end()}de.submit([k.finish()]),L=null,ne&&(P=gi(),ne=!1)}catch(k){if(F){try{F.destroy()}catch{}F=null}return L&&(Wt(t,L),L=null),ue.log("invar webgpu gpu3d pass error: "+k),f()}finally{if(ne){ne=!1;try{gi().catch(()=>{})}catch{}}}if(P){const k=U=>{t.lost||l.deviceGen!==T||Et!==h||(ue.log("invar webgpu gpu3d pass scope "+U),kt.get(e)===w&&(w.gpu3dWgpu===A&&w.depthSubmitSeq===_&&Lt(w),dn(e)))};P.then(U=>{const V=U.find(Boolean);V&&k("error: "+(V.message||V))},U=>k("rejected: "+U))}return D.length>0&&gr(t,D),N.length>0&&Wt(t,N),z.mipmaps&&z.mips>1&&br(z.wgpuTex,i,r,z.mips,K),z.gamutP3=void 0,cr(tt+e),fr(tt+e),wi(!0),!0}const Va={kind:"webgpu",state:t,info:Jc,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,i=l.winActive;if(!e)return null;const r=l.canvas.width|0,s=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&!e.cv.ride&&e.cv.w===r&&e.cv.h===s&&e.cvDpr===l.dpr)&&l.lastKept&&ys(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.ride||e.cv.w!==r||e.cv.h!==s||e.cvDpr!==l.dpr)return null;const c=await Gl(e.cv.tex,e.cv.w,e.cv.h,I==="bgra8unorm",!1,e.cv.view,I);return!c||i!==0&&(!Zt[i]||Zt[i].closed||Zt[i].wgpuWin!==e)||i===0&&(Zt[0]?Zt[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:c},drive:e=>e===11?l.contextAnew:!1,present:Ic,canPresentQuiet:Ec,presentFromCache:Bc,renderDirty:Hn,renderScrollShift:jn,glassLightAngle:$n,isLost:()=>t.lost,warmCorePipelines:dc,layerRender:Wc,meshDrawBatch:Vc,layerUploadRgba:Kc,shaderCreate:Hc,shaderRun:Xc,shaderDestroy:jc,gpu3dCaps:Cs,gpu3dBackendName:u0,gpu3dBufferCreate:s0,gpu3dBufferUpdate:a0,gpu3dBufferDestroy:n0,gpu3dTextureCreate:f0,gpu3dTextureDestroy:p0,gpu3dSamplerCreate:o0,gpu3dSamplerDestroy:c0,gpu3dPipelineCreate:b0,gpu3dPipelinesCreate:h0,gpu3dPipelineStatus:x0,gpu3dBatchGroupSet:_0,gpu3dPipelineDestroy:y0,gpu3dPassRun:S0,gpu3dDestroyLayer:Lt,gpu3dReset:l0};return t.backend=Va,ks(),Va}function Uo(m,C,d,ee,I,te){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(m,C,d,ee,I,te):0}async function Do(m){const C=m|0,d=kt.get(C);if(!d||!d.wgpuTex||!(d.w>0&&d.h>0))return null;const ee=d.layerGen,I=await Gl(d.wgpuTex,d.w,d.h,!1,!!d.isF16);if(!I)return null;const te=kt.get(C);return!te||te!==d||te.layerGen!==ee?null:I}function Go(m){if(!Gn())return!1;const C=l.wgpuState.device,d=l.deviceGen,ee=typeof C.pushErrorScope=="function"&&typeof C.popErrorScope=="function";let I=!1;try{const te=m.canvas.getContext("webgpu");if(!te)return!1;if(ee&&(C.pushErrorScope("validation"),C.pushErrorScope("out-of-memory"),C.pushErrorScope("internal"),I=!0),te.configure({device:C,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:at}),l.wgpuWin={ctx:te,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},m.wgpuWin=l.wgpuWin,I){I=!1;const Se=_e=>{if(!(l.stopped||l.deviceGen!==d||m.closed||m.closing)){ue.log(_e),On(m,!0);try{m.win.close()}catch{}}};Promise.all([C.popErrorScope(),C.popErrorScope(),C.popErrorScope()]).then(_e=>{const rt=_e.find(Boolean);rt&&Se("invar webgpu popup configure scope error: "+(rt.message||rt))},_e=>{Se("invar webgpu popup configure scope rejected: "+_e)})}return typeof l.applyCurrentWinColorGamut=="function"&&l.applyCurrentWinColorGamut(),!0}catch{return I&&Promise.all([C.popErrorScope(),C.popErrorScope(),C.popErrorScope()]).catch(()=>{}),!1}}async function Ao(m){try{const C=m.createShaderModule({label:"invar-basic",code:bo});if(C&&typeof C.getCompilationInfo=="function"){const d=await C.getCompilationInfo();if(d&&Array.isArray(d.messages)&&d.messages.some(ee=>ee&&ee.type==="error")){const ee=d.messages.filter(I=>I&&I.type==="error").map(I=>`${I.lineNum}:${I.linePos} ${I.message}`).join("; ");return ue.log("invar webgpu invar-basic compile error: "+ee),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:C}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:Ao,createWebGPUBackend:Ro,destroyWgpuWin:Dl,destroyWgpuDevice:So,wgpuUploadRgbaTexture:ko,wgpuUploadBitmapTexture:Co,wgpuUploadStream:Po,wgpuPutGlyph:To,wgpuAtlasPut:Lo,wgpuAtlasResizePages:Mo,wgpuLayerRender:Uo,wgpuLayerReadRgbaAsync:Do,wgpuSetupPopupWindow:Go}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(3,Ms):globalThis.__invarPendingWebGPU={abi:3,factory:Ms})})();
