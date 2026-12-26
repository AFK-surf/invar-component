(()=>{"use strict";function Us(l){const{AD_MAX:ri,AD_PEAK_W:hl,ATLAS:Wr,BLUR_LAYERS:Ds,FRAME_SNAP_ID_MAX:Za,FRAME_SNAP_ID_MIN:Qa,GLASS_SLOTS:Br,H:oe,INST:Y,LAYER_TEX:lt,LAYER_DEPTH_TEX:Oi,GPU3D_TEX_BASE:Vr,GPU3D_TEX_MAX_ID:en,GPU3D_CAP_SUPPORTED:tn,GPU3D_CAP_MSAA_4X:As,GPU3D_CAP_FLOAT_TARGETS:Gs,GPU3D_CAP_FLOAT_MSAA:qs,GPU3D_CAP_DEPTH_SAMPLE:rn,GPU3D_CAP_DEPTH_RESOLVE_4X:Fs,GPU3D_TARGET_FLOAT16:ln,GPU3D_TARGET_DEPTH:sn,GPU3D_TARGET_MSAA_4X:an,GPU3D_TARGET_MIPMAPS:nn,GPU3D_PASS_WAITS:on,GPU3D_MAX_BATCH_BYTES:cn,parseGpu3dPipelineDesc:un,parseGpu3dBatchFrame:fn,parseGpu3dPass:pn,gpu3dTexFormatInfo:U0,gpu3dValidateTexArgs:dn,gpu3dBuildMipChain:mn,gpu3dFailed:vn,layerLost:_n,MB_BLUR_2D_PX:gn,MB_BLUR_2D_SG:xn,MB_BLUR_7X7_SG:bn,MB_WINS:Os,MB_X4_SG:Kr,STREAM_TEX:Ci,VEIL_MAX:Ei,VEIL_SETTLE_SEC:hn,VEIL_TAU:yn,adAdvanceCurMask:wn,adCollectAndMatch:Sn,adFillUniforms:yl,adFinalizeFrame:Es,adNextDt:wl,bandOut:gi,bareTextBox:kn,blur2dLooks:Cn,blurDownsamplePlan:Sl,blurParams:Hi,boxHits:Ns,captureKeys:Is,closeGlassParts:Pn,computeDonorPlan:kl,customShaders:Yr,cut:nt,damageBounds:$i,damageHits:cr,damagePinnedSlots:ur,destroyDeviceOnce:Tn,donorEligTids:Ws,fallbackToWebGL2:Xt,finishPresent:Cl,frameBoxes:Bs,frameIndex:Vs,freeVideoPicture:Ln,gadBox:zn,ggb:xi,glassIdleTick:Mn,gmap:et,grabLevels:Ks,grabOf:Rn,grabSame:Un,blurLayerBounds:Dn,blurBitsShiftEq:An,grabShiftSame:Gn,grad:Ys,gshape:Hs,guvc:Ke,images:qn,inWin:li,invalidateWgpuSurfaces:Pi,isSimpleRect:D0,isWgpuActive:Fn,layers:Ct,liquidKindFor:Pl,mbBands:zr,meshExactInt:ji,mipCount:Hr,outsideCut:On,plainBlurBits:En,progLevelPx:Nn,rememberCapture:Tl,resetsGlassBinding:Ll,rtH:$s,rtScale:Xi,rtW:js,shiftStretched:Xs,shotAt:fr,slotGone:In,slotsForget:pr,slotsInvalidate:dr,slotsInvalidateLayer:mr,streams:Wn,rideNext:Bn,rideShown:Vn,takeParts:Kn,texSourceOf:bi,underSame:Yn,underShiftSame:Hn,underTake:$n,veilAssign:Js,views:zl,webglBackend:jn,webglGlassLightAngle:Xn,webglRenderDirty:Jn,webglRenderScrollShift:Zn,wins:si,withVideoPictures:Qn,writeRefFrameDataUrl:eo}=l,Ft=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Lt=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,st=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,$r=typeof GPUTextureUsage<"u"?GPUTextureUsage.STORAGE_BINDING:8,ot=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,to=32,io=typeof GPUBufferUsage<"u"?GPUBufferUsage.MAP_READ:1,ct=typeof GPUBufferUsage<"u"?GPUBufferUsage.COPY_DST:8,Ot=typeof GPUBufferUsage<"u"?GPUBufferUsage.UNIFORM:64,Ji=typeof GPUBufferUsage<"u"?GPUBufferUsage.STORAGE:128,ro=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDIRECT:256,lo=typeof GPUMapMode<"u"?GPUMapMode.READ:1,Mr=1024,Ml=256,so=65536,ao=8,no=64,oo=1024*1024,Zs=16384,co=256,Qs=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag)?.get||null,uo=m=>{if(!ArrayBuffer.isView(m))return"";if(Qs)return Qs.call(m)||"";const S=Object.prototype.toString.call(m);return S.startsWith("[object ")?S.slice(8,-1):""},vr=()=>oe.env("INVAR_WEB_GPU_DRIVEN")!=="0";function _r(m){m&&(m.instShadowValid=!1,m.instShadowN=-1,m.instShadowWin=null,m.instShadowF32Ref=null,m.instShadowF32Gen=-1)}function gr(m){m&&(m.uboShadowValid=!1,m.uboShadowLen=0,m.uboShadowWin=null)}function xr(m){m&&(m.cullUboShadowValid=!1,m.cullUboShadowLen=0,m.cullUboShadowWin=null)}const fo=[0,1,2,3,4,7,9,10,11,16,17,18],Rl=[0,1,2,3,4,11,16],Ul=new Set(Rl),po=[0,1,2,4,11,16],ea=64,mo=new Set([5,6,13,20,21]),br=m=>m===-1||Ul.has(m),Dl=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18]),ta=8,Al=`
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
`,vo=`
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

${Al}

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
`,_o=`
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
`,go=`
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
`,xo=`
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
`,bo=`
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
`,ho=`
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
`,yo=`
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
`,wo=`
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

${Al}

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
    let atlas_sz = vec2<f32>(textureDimensions(u_atlas));
    let layer = max(floor(in.v_c2.y / atlas_sz.y), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * atlas_sz.y);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / atlas_sz;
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
`,So=`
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
    let atlas_sz = vec2<f32>(textureDimensions(u_atlas));
    let layer = max(floor(in.v_c2.y / atlas_sz.y), 0.0);
    let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * atlas_sz.y);
    let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / atlas_sz;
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
`,ko=`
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

${Al}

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
`,Co=`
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
  let atlas_sz = vec2<f32>(textureDimensions(u_atlas));
  let layer = max(floor(in.v_c2.y / atlas_sz.y), 0.0);
  let at = vec2<f32>(in.v_c2.x, in.v_c2.y - layer * atlas_sz.y);
  let uv = clamp(at + tex, at + vec2<f32>(0.5), at + in.v_c2.zw - vec2<f32>(0.5)) / atlas_sz;
  let t = textureSampleLevel(u_atlas, s_atlas, uv, i32(layer), 0.0);
  return vec4<f32>(in.v_color.rgb, 1.0) * (t.a * in.v_color.a);
}
`;function Gl(m){if(!m)return;if(m.destroyed=!0,m.frameScopeTimers){for(const d of m.frameScopeTimers)clearTimeout(d),m.deviceFrameScopeTimers&&m.deviceFrameScopeTimers.delete(d);m.frameScopeTimers.clear(),m.deviceFrameScopeTimers=null}const S=d=>{if(d&&d.tex)try{d.tex.destroy()}catch{}};if(S(m.cv),S(m.cv2),m.lvSets){for(const d of m.lvSets.values()){if(d.lv)for(const te of d.lv)S(te);if(d.lvTmp)for(const te of d.lvTmp)S(te)}m.lvSets.clear()}else{if(m.lv)for(const d of m.lv)S(d);if(m.lvTmp)for(const d of m.lvTmp)S(d)}if(m.lv=null,m.lvTmp=null,m.lvW=0,m.lvH=0,m.lensLv){for(const d of m.lensLv)S(d);m.lensLv=null}if(m.blTex){for(const d of m.blTex)S(d);m.blTex=null}if(m.blPy){for(const d of m.blPy)S(d);m.blPy=null}if(m.blPyW=0,m.blPyH=0,m.blPyCache=null,m.glassSlots){for(const d of m.glassSlots)S(d),d.tex=null,d.view=null,d.under=null,d.underN=0,d.refs=null,d.valid=!1;m.glassSlots=null}if(m.adTex){for(const d of m.adTex)S(d);m.adTex=null}if(S(m.adPeakTex),m.adPeakTex=null,m.veilTex){for(const d of m.veilTex)S(d);m.veilTex=null}if(m.ctx&&typeof m.ctx.unconfigure=="function")try{m.ctx.unconfigure()}catch{}m.cv=null,m.cv2=null,m.cvOk=!1,m.swapOk=!1,m.solidBundle=null,m.ctx=null}function Ni(m){if(m){if(m.prewarmTimer&&(clearTimeout(m.prewarmTimer),m.prewarmTimer=0),m.frameScopeTimers){for(const S of m.frameScopeTimers)clearTimeout(S);m.frameScopeTimers.clear()}if(m.fullCoreTimer&&(clearTimeout(m.fullCoreTimer),m.fullCoreTimer=0),m.fullCoreCancel){const S=m.fullCoreCancel;m.fullCoreCancel=null;try{S()}catch{}}if(m.pipelineJobs){for(const S of m.pipelineJobs.values())S.finished=!0,S.timer&&(clearTimeout(S.timer),S.timer=0);m.pipelineJobs.clear()}for(;m.pipelineQueue&&m.pipelineQueue.length>0;){const S=m.pipelineQueue.shift();S.finished=!0,S.timer&&(clearTimeout(S.timer),S.timer=0);try{S.resolve(null)}catch{}}if(m.pipelineWaiters){for(const S of[...m.pipelineWaiters])try{S(null)}catch{}m.pipelineWaiters.clear()}m.pipelinePromises&&m.pipelinePromises.clear(),m.pipelineInFlight=0,l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0}}function Po(){const m=l.wgpuState;l.wgpuState=null,m?(m.lost=!0,Ni(m)):(l.wgpuPipelinesPending=0,l.wgpuFramePipelinesPending=0),Gl(l.wgpuWin),l.wgpuWin=null;for(let S=0;S<Os;S++){const d=si[S];d&&d.wgpuWin&&(Gl(d.wgpuWin),d.wgpuWin=null)}for(const S of Ct.values())if(S&&S.gpu3dWgpu&&(m&&m.backend&&m.backend.gpu3dDestroyLayer?m.backend.gpu3dDestroyLayer(S):S.gpu3dWgpu=null),S&&S.wgpuTex){try{S.wgpuTex.destroy()}catch{}S.wgpuTex=null,S.wgpuView=null,S.wgpuView0=null}if(m&&m.backend&&m.backend.gpu3dReset&&m.backend.gpu3dReset(),Yr)for(const S of Yr.values())S.wgpu=null;for(const S of qn.values())if(S&&S.wgpuTex){try{S.wgpuTex.destroy()}catch{}S.wgpuTex=null,S.wgpuView=null,S.wgpuView0=null}for(const S of zl.values())S.wgpuTex&&Ln(S);for(const S of Wn.values()){if(S&&S.wgpuTex){try{S.wgpuTex.destroy()}catch{}S.wgpuTex=null,S.wgpuView=null}S&&(S.uploadedGen=0)}if(m){if(m.lost=!0,m.pendingAtlasTexes){for(const S of m.pendingAtlasTexes)try{S.destroy()}catch{}m.pendingAtlasTexes.clear()}try{m.atlasTex&&m.atlasTex.destroy()}catch{}try{m.standTex&&m.standTex.destroy()}catch{}try{m.instBuf&&m.instBuf.destroy()}catch{}m.instShadowU32=null,m.instShadowI32=null,m.instShadowF32=null,_r(m);try{m.uboBuf&&m.uboBuf.destroy()}catch{}m.uboShadowU32=null,gr(m);try{m.postUboBuf&&m.postUboBuf.destroy()}catch{}try{m.adUboBuf&&m.adUboBuf.destroy()}catch{}try{m.meshUboBuf&&m.meshUboBuf.destroy()}catch{}try{m.blitUboBuf&&m.blitUboBuf.destroy()}catch{}try{m.blurCsUboBuf&&m.blurCsUboBuf.destroy()}catch{}m.blurCsUboBuf=null;try{m.cullDummyIdxBuf&&m.cullDummyIdxBuf.destroy()}catch{}m.cullDummyIdxBuf=null;try{m.cullIdxBuf&&m.cullIdxBuf.destroy()}catch{}m.cullIdxBuf=null;try{m.wgCountsBuf&&m.wgCountsBuf.destroy()}catch{}m.wgCountsBuf=null;try{m.wgOffsetsBuf&&m.wgOffsetsBuf.destroy()}catch{}m.wgOffsetsBuf=null;try{m.indirectBuf&&m.indirectBuf.destroy()}catch{}m.indirectBuf=null;try{m.cullUboBuf&&m.cullUboBuf.destroy()}catch{}m.cullUboBuf=null,m.cullUboShadowU32=null,xr(m),m.cullBg=null;try{m.meshVbo&&m.meshVbo.destroy()}catch{}try{m.meshIbo&&m.meshIbo.destroy()}catch{}m.pendingMipmaps&&(m.pendingMipmaps.length=0),m.pendingMipTex&&m.pendingMipTex.clear(),m.mipBaseOnlyTex&&m.mipBaseOnlyTex.clear(),m.device&&Tn(m.device)}}function hr(m,S){if(!m||!S||S.length===0)return;let d=!1;for(let te=0;te<S.length;te++){const I=S[te];!I||!I.tex||(m.pendingMipTex&&m.pendingMipTex.delete(I.tex),m.mipBaseOnlyTex&&m.mipBaseOnlyTex.delete(I.tex),(I.retries||0)>0&&(d=!0))}d&&!m.lost&&!l.stopped&&(Pi(!0),oe.requestFrame())}function Kt(m,S){if(!m||m.lost||!S||S.length===0)return;m.pendingMipmaps||(m.pendingMipmaps=[]);let d=!1;for(let te=S.length-1;te>=0;te--){const I=S[te];if(!I||!I.tex||I.mips<=1)continue;const $=(I.retries||0)+1;$<=3?(I.retries=$,m.pendingMipTex&&m.pendingMipTex.add(I.tex),m.pendingMipmaps.some(we=>we.tex===I.tex)||(m.pendingMipmaps.unshift(I),d=!0)):(m.pendingMipTex&&m.pendingMipTex.delete(I.tex),m.mipBaseOnlyTex&&m.mipBaseOnlyTex.add(I.tex),oe.log("invar webgpu mipmap generation dropped after 3 retries"))}d&&jr(m)}function yr(m,S,d,te=null,I=null){if(!m||m.lost||!d||d.length===0)return!1;let $=!1;for(let we=0;we<d.length;we++){const de=d[we];if(!de||!de.tex||de.mips<=1)continue;let Ye=null;try{Ye=m.getMipPipeline?m.getMipPipeline(de.format):null}catch(Je){oe.log("invar webgpu mipmap pipeline error: "+Je),Ye=null}if(!Ye){te&&te.push(de);continue}try{for(let Je=1;Je<de.mips;Je++){const Ie=de.tex.createView({baseMipLevel:Je-1,mipLevelCount:1}),tt=de.tex.createView({baseMipLevel:Je,mipLevelCount:1}),Rt=m.device.createBindGroup({layout:m.mipBgl,entries:[{binding:0,resource:Ie},{binding:1,resource:m.linearClamp}]}),Et=S.beginRenderPass({colorAttachments:[{view:tt,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});Et.setPipeline(Ye),Et.setBindGroup(0,Rt),Et.draw(3,1,0,0),Et.end()}$=!0,I&&I.push(de)}catch(Je){oe.log("invar webgpu mipmap encode error: "+Je),te&&te.push(de)}}return $}function jr(m){if(!m||m.lost||m.mipmapFlushScheduled||!m.pendingMipmaps||m.pendingMipmaps.length===0)return;m.mipmapFlushScheduled=!0;const S=m.gen;queueMicrotask(()=>{if(m.mipmapFlushScheduled=!1,m.lost||m.gen!==S||l.deviceGen!==S){m.pendingMipmaps&&(m.pendingMipmaps.length=0),m.pendingMipTex&&m.pendingMipTex.clear();return}if(!m.pendingMipmaps||m.pendingMipmaps.length===0)return;const d=m.pendingMipmaps.splice(0),te=[],I=[];try{const $=m.device.createCommandEncoder();yr(m,$,d,te,I)&&(m.queue.submit([$.finish()]),hr(m,I)),te.length>0&&Kt(m,te)}catch($){oe.log("invar webgpu mipmap flush error: "+$),Kt(m,d)}})}function wr(m,S,d,te,I="rgba8unorm"){const $=l.wgpuState;if(!(!$||$.lost||!m||te<=1)){$.pendingMipmaps||($.pendingMipmaps=[]),$.pendingMipTex&&$.pendingMipTex.add(m),$.mipBaseOnlyTex&&$.mipBaseOnlyTex.delete(m);for(let we=0;we<$.pendingMipmaps.length;we++)if($.pendingMipmaps[we].tex===m){$.pendingMipmaps[we].mips=te,$.pendingMipmaps[we].format=I,$.pendingMipmaps[we].retries=0,jr($);return}$.pendingMipmaps.push({tex:m,mips:te,format:I,retries:0}),jr($)}}function To(m,S,d){const te=l.wgpuState;if(!te||te.lost||!(m>0&&S>0))return null;const I=Hr(m,S);try{const $=te.device.createTexture({size:[m,S,1],mipLevelCount:I,format:"rgba8unorm",usage:st|Lt|ot});return te.queue.writeTexture({texture:$,mipLevel:0},d,{bytesPerRow:m*4,rowsPerImage:S},[m,S,1]),I>1&&wr($,m,S,I),Pi(!0),{tex:$,view:$.createView(),w:m,h:S,mips:I}}catch{return null}}function Lo(m){const S=l.wgpuState;if(!S||S.lost||!m)return null;const d=m.width|0,te=m.height|0;if(!(d>0&&te>0))return null;const I=Hr(d,te);try{const $=S.device.createTexture({size:[d,te,1],mipLevelCount:I,format:"rgba8unorm",usage:st|Lt|ot}),we=!!(l.colorGamutRequested&&l.colorGamutRequested());let de=0;if(we)try{S.queue.copyExternalImageToTexture({source:m},{texture:$,premultipliedAlpha:!0,colorSpace:"display-p3"},[d,te]),de=1}catch{S.queue.copyExternalImageToTexture({source:m},{texture:$,premultipliedAlpha:!0},[d,te]),de=0}else S.queue.copyExternalImageToTexture({source:m},{texture:$,premultipliedAlpha:!0},[d,te]);return I>1&&wr($,d,te,I),Pi(!0),{tex:$,view:$.createView(),w:d,h:te,mips:I,gamutP3:de}}catch{return null}}function zo(m,S=null){const d=l.wgpuState;if(!d||d.lost||!m)return!1;const te=S||m.shown;if(!te)return!1;const I=(te.videoWidth||te.displayWidth||te.codedWidth||te.width||0)|0,$=(te.videoHeight||te.displayHeight||te.codedHeight||te.height||0)|0;if(I>0&&$>0){if(S&&Math.max(I,$)>d.device.limits.maxTextureDimension2D)return!1;if(!m.wgpuTex||m.wgpuW!==I||m.wgpuH!==$){if(m.wgpuTex)try{m.wgpuTex.destroy()}catch{}m.wgpuTex=d.device.createTexture({size:[I,$,1],format:"rgba8unorm",usage:st|Lt|ot}),m.wgpuView=m.wgpuTex.createView(),m.wgpuW=I,m.wgpuH=$}try{const we=!!(l.colorGamutRequested&&l.colorGamutRequested());let de=0;if(we)try{d.queue.copyExternalImageToTexture({source:te},{texture:m.wgpuTex,premultipliedAlpha:!0,colorSpace:"display-p3"},[I,$]),de=1}catch{d.queue.copyExternalImageToTexture({source:te},{texture:m.wgpuTex,premultipliedAlpha:!0},[I,$]),de=0}else d.queue.copyExternalImageToTexture({source:te},{texture:m.wgpuTex,premultipliedAlpha:!0},[I,$]);return m.gamutP3=de,S||Pi(!0),!0}catch(we){if(S)throw we;return!1}}}function Mo(m,S,d){const te=l.wgpuState;if(!te||te.lost||!te.atlasTex||!d)return!1;const I=te.atlasSide||l.atlasSide||Wr,$=Math.floor(S/I),we=d.width|0,de=d.height|0;if($<0||$>=l.atlasPagesN||!(we>0&&de>0))return!1;const Ye=d.data,Je=new Uint8Array(we*de*4);for(let Ie=0;Ie<Je.length;Ie+=4){const tt=Ye[Ie+3];tt===255?(Je[Ie]=Ye[Ie],Je[Ie+1]=Ye[Ie+1],Je[Ie+2]=Ye[Ie+2],Je[Ie+3]=255):tt>0&&(Je[Ie]=(Ye[Ie]*tt+127)/255|0,Je[Ie+1]=(Ye[Ie+1]*tt+127)/255|0,Je[Ie+2]=(Ye[Ie+2]*tt+127)/255|0,Je[Ie+3]=tt)}try{return te.queue.writeTexture({texture:te.atlasTex,origin:[m,S-$*I,$]},Je,{bytesPerRow:we*4,rowsPerImage:de},[we,de,1]),!0}catch{return!1}}function Ro(m,S,d,te,I){const $=l.wgpuState;if(!$||$.lost||!$.atlasTex)return!1;const we=$.atlasSide||l.atlasSide||Wr,de=Math.floor(S/we);try{return $.queue.writeTexture({texture:$.atlasTex,origin:[m,S-de*we,de]},I,{bytesPerRow:d*4,rowsPerImage:te},[d,te,1]),!0}catch{return!1}}function Uo(m){const S=l.wgpuState;if(!S||S.lost)return!1;const d=S.atlasSide||l.atlasSide||Wr,te=Math.min(m,l.atlasPagesN),I=S.atlasTex,$=S.device,we=typeof $.pushErrorScope=="function"&&typeof $.popErrorScope=="function";let de=!1,Ye=null;try{if(we&&($.pushErrorScope("validation"),$.pushErrorScope("out-of-memory"),$.pushErrorScope("internal"),de=!0),Ye=$.createTexture({size:[d,d,Math.max(1,m)],format:"rgba8unorm",usage:st|Lt|Ft}),I&&te>0){const Ie=$.createCommandEncoder();for(let tt=0;tt<te;tt++)Ie.copyTextureToTexture({texture:I,origin:[0,0,tt]},{texture:Ye,origin:[0,0,tt]},[d,d,1]);S.queue.submit([Ie.finish()])}const Je=Ye.createView({dimension:"2d-array",arrayLayerCount:Math.max(1,m)});if(de){de=!1;const Ie=S.gen,tt=Promise.all([$.popErrorScope(),$.popErrorScope(),$.popErrorScope()]);I&&(S.pendingAtlasTexes||(S.pendingAtlasTexes=new Set),S.pendingAtlasTexes.add(I)),S.atlasTex=Ye,S.atlasView=Je,S.frameBg=null;let Rt=!1;const Et=Number(oe.env("INVAR_WEBGPU_TIMEOUT_MS")),Jt=Number.isFinite(Et)&&Et>0?Et:5e3,Yt=Ht=>{l.stopped||S.lost||l.deviceGen!==Ie||l.activeBackendKind!=="webgpu"||li(0,()=>Xt(Ht,!0))};let Zt=setTimeout(()=>{S.frameScopeTimers&&S.frameScopeTimers.delete(Zt),Zt=0,!Rt&&(Rt=!0,oe.log("invar webgpu atlas resize scope timed out"),Yt("wgpu-atlas-resize-timeout"))},Jt);S.frameScopeTimers&&S.frameScopeTimers.add(Zt);const Zi=()=>{if(Zt){const Ht=Zt;Zt=0,S.frameScopeTimers&&S.frameScopeTimers.delete(Ht),clearTimeout(Ht)}};return tt.then(Ht=>{if(Rt||(Rt=!0,Zi(),l.stopped||S.lost||l.deviceGen!==Ie||l.activeBackendKind!=="webgpu"))return;const $t=Ht.find(Boolean);if($t){oe.log("invar webgpu atlas resize scope error: "+($t.message||$t)),Yt("wgpu-atlas-resize-error");return}if(I){S.pendingAtlasTexes&&S.pendingAtlasTexes.delete(I);try{I.destroy()}catch{}}},Ht=>{Rt||(Rt=!0,Zi(),oe.log("invar webgpu atlas resize scope rejected: "+Ht),Yt("wgpu-scope-rejected"))}),!0}if(I)try{I.destroy()}catch{}return S.atlasTex=Ye,S.atlasView=Je,S.frameBg=null,!0}catch{if(de&&Promise.all([$.popErrorScope(),$.popErrorScope(),$.popErrorScope()]).catch(()=>{}),Ye)try{Ye.destroy()}catch{}return!1}}function Do(m){const S=m&32768?-1:1,d=m>>10&31,te=m&1023;return d===0?S*Math.pow(2,-14)*(te/1024):d===31?te?NaN:S*(1/0):S*Math.pow(2,d-15)*(1+te/1024)}async function ql(m,S,d,te,I,$=null,we=null){const de=l.wgpuState;if(!de||de.lost||!m||!(S>0&&d>0))return null;const Ye=l.deviceGen,Ie=S*(I?8:4),tt=S*4,Rt=Math.ceil(Ie/256)*256,Et=Rt*d,Jt=de.device.createBuffer({size:Et,usage:io|ct});let Yt=null;try{const Zt=de.device.createCommandEncoder();let Zi=m;if($&&we&&de.blitIntoView&&(Yt=de.device.createTexture({size:[S,d,1],format:we,usage:ot|Ft}),de.blitIntoView(Zt,$,Yt.createView(),we,S,d,0,0),Zi=Yt),Zt.copyTextureToBuffer({texture:Zi},{buffer:Jt,bytesPerRow:Rt,rowsPerImage:d},[S,d,1]),de.queue.submit([Zt.finish()]),await Jt.mapAsync(lo),l.deviceGen!==Ye||!l.wgpuState||l.wgpuState.lost){try{Jt.unmap()}catch{}return null}const Ht=Jt.getMappedRange(),$t=new Uint8Array(tt*d);if(I){const Ti=new Uint16Array(Ht),Ii=Rt>>1;for(let jt=0;jt<d;jt++){const me=jt*Ii,Pt=jt*tt;for(let ht=0;ht<tt;ht++){const Wi=Do(Ti[me+ht]);$t[Pt+ht]=Wi>0?Wi>=1?255:Math.round(Wi*255):0}}}else{const Ti=new Uint8Array(Ht);for(let Ii=0;Ii<d;Ii++){const jt=Ii*Rt,me=Ii*tt;if(te)for(let Pt=0;Pt<tt;Pt+=4)$t[me+Pt]=Ti[jt+Pt+2],$t[me+Pt+1]=Ti[jt+Pt+1],$t[me+Pt+2]=Ti[jt+Pt],$t[me+Pt+3]=Ti[jt+Pt+3];else $t.set(Ti.subarray(jt,jt+tt),me)}}return Jt.unmap(),{w:S,h:d,px:$t}}catch{return null}finally{try{Yt&&Yt.destroy()}catch{}try{Jt.destroy()}catch{}}}function Ao(m){const{adapter:S,device:d,coreMod:te,surfFmt:I}=m,$=te;let we=null,de="idle",Ye=null,Je=null,Ie=null,tt=null,Rt=null,Et=null,Jt=null,Yt=null;const Zt=()=>(Yt||(Yt=d.createShaderModule({label:"invar-blit",code:ho})),Yt),Zi=()=>(Je||(Je=d.createShaderModule({label:"invar-mip",code:bo})),Je),Ht=()=>(Ie||(Ie=d.createShaderModule({label:"invar-post",code:vo})),Ie),$t=()=>(tt||(tt=d.createShaderModule({label:"invar-ad",code:go})),tt),Ti=()=>(Rt||(Rt=d.createShaderModule({label:"invar-mesh",code:xo})),Rt),Ii=()=>(Et||(Et=d.createShaderModule({label:"invar-rect",code:ko})),Et),jt=()=>(Jt||(Jt=d.createShaderModule({label:"invar-glyph",code:Co})),Jt),me=d.queue,Pt=d.limits||{},ht=Math.max(256,Pt.minUniformBufferOffsetAlignment||256),Wi=Math.ceil(624/ht)*ht,ia=Wi/4,Fl=Math.ceil(176/ht)*ht,ra=Fl/4,Ol=Math.ceil(80/ht)*ht,la=Ol/4,El=Math.ceil(96/ht)*ht,sa=El/4,Nl=Math.ceil(16/ht)*ht,aa=Nl/4,na=Math.ceil(80/ht)*ht,Eo=na/4,oa=Math.ceil(64/ht)*ht,No=oa/4,Il=Math.min(Pt.maxStorageBufferBindingSize||128*1024*1024,Pt.maxBufferSize||256*1024*1024),hi=d.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),Wl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:624}},{binding:1,visibility:1,buffer:{type:"read-only-storage"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:3,visibility:2,sampler:{type:"filtering"}},{binding:4,visibility:1,buffer:{type:"read-only-storage"}}]}),Xr=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Jr=d.createBindGroupLayout({entries:[{binding:0,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:3,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:3,sampler:{type:"filtering"}}]}),Bl=d.createPipelineLayout({bindGroupLayouts:[Wl,Xr,Jr]}),Vl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:176}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),ca=d.createPipelineLayout({bindGroupLayouts:[Vl]}),Kl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,sampler:{type:"filtering"}}]}),ua=d.createPipelineLayout({bindGroupLayouts:[Kl]}),Yl=d.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:96}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,sampler:{type:"filtering"}}]}),fa=d.createPipelineLayout({bindGroupLayouts:[Yl]}),pa=d.createBindGroupLayout({entries:[{binding:0,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:1,visibility:2,sampler:{type:"filtering"}}]}),Io=d.createPipelineLayout({bindGroupLayouts:[pa]}),Hl=new Map,$l=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}}]}),da=d.createPipelineLayout({bindGroupLayouts:[$l]}),jl=new Map,Xl=d.createTexture({size:[1,1,1],format:"rgba8unorm",usage:st|Lt});me.writeTexture({texture:Xl},new Uint8Array(4),{bytesPerRow:4,rowsPerImage:1},[1,1,1]);const Rr=Xl.createView(),Wo=d.createBindGroup({layout:Xr,entries:[{binding:0,resource:Rr},{binding:1,resource:hi}]}),Bo=d.createBindGroup({layout:Jr,entries:[{binding:0,resource:Rr},{binding:1,resource:Rr},{binding:2,resource:Rr},{binding:3,resource:hi}]}),Jl=Math.max(1,l.atlasPagesN),ma=Pt.maxTextureDimension3D|0;let ai=0,Ur=null;if(m.atlasTex&&m.atlasPages===Jl&&m.atlasSide>0)Ur=m.atlasTex,ai=m.atlasSide;else{if(m.atlasTex)try{m.atlasTex.destroy()}catch{}const e=m.atlasSide||l.atlasSideInitial(Wr,Pt.maxTextureDimension2D|0);ai=e;let i=null;for(;ai>0;)try{Ur=d.createTexture({size:[ai,ai,Jl],format:"rgba8unorm",usage:st|Lt|Ft});break}catch(r){i=r,ai=l.atlasSideFallback(ai,ma)}if(!Ur)throw i||new Error("WebGPU atlas allocation failed");ai!==e&&oe.log("invar webgpu atlas fallback side="+ai+" (initial="+e+" max3d="+ma+")")}l.setAtlasSide(ai);const Vo=Ur.createView({dimension:"2d-array",arrayLayerCount:Jl});let Zr=4096*Y*4;Zr>Il&&(Zr=Math.floor(Il/(Y*4))*(Y*4));let Ko=d.createBuffer({size:Math.max(Y*4*16,Zr),usage:Ji|ct});const Yo=d.createBuffer({size:16,usage:Ji|ct}),va=Pt.maxBufferSize||256*1024*1024;let Zl=Math.min(512,Math.max(16,Math.floor(va/Wi))),Ho=d.createBuffer({size:Zl*Wi,usage:Ot|ct}),_a=new Float32Array(Zl*ia),$o=new Int32Array(_a.buffer),Ql=256,jo=d.createBuffer({size:Ql*Fl,usage:Ot|ct}),Xo=new Float32Array(Ql*ra),es=128,Jo=d.createBuffer({size:es*Ol,usage:Ot|ct}),Zo=new Float32Array(es*la),ts=128,Qo=d.createBuffer({size:ts*El,usage:Ot|ct}),ec=new Float32Array(ts*sa),is=64,tc=d.createBuffer({size:is*Nl,usage:Ot|ct}),ic=new Int32Array(is*aa);const ga=new WeakMap,t={adapter:S,device:d,queue:me,surfFmt:I,coreMod:te,atlasSide:ai,linearClamp:hi,bglFrame:Wl,bglImg:Xr,bglOpt:Jr,pipelineLayout:Bl,bglPost:Vl,postLayout:ca,bglAd:Kl,adLayout:ua,bglMesh:Yl,meshLayout:fa,mipBgl:pa,mipPipelines:Hl,getMipPipeline:null,bglBlit:$l,blitLayout:da,blitPipelines:jl,blitIntoView:null,standTex:Xl,standView:Rr,standImgBg:Wo,standOptBg:Bo,atlasTex:Ur,atlasView:Vo,instBuf:Ko,instBufBytes:Zr,maxStorageBytes:Il,instShadowU32:null,instShadowI32:null,instShadowF32:null,instShadowN:-1,instShadowWin:null,instShadowValid:!1,instShadowF32Ref:null,instShadowF32Gen:-1,uboAlign:ht,uboStride:Wi,uboFloats:ia,uboCapSlots:Zl,maxUboBufBytes:va,uboBuf:Ho,uboCpu:_a,uboI32:$o,uboShadowU32:null,uboShadowLen:0,uboShadowWin:null,uboShadowValid:!1,postUboStride:Fl,postUboFloats:ra,postUboCap:Ql,postUboBuf:jo,postUboCpu:Xo,adUboStride:Ol,adUboFloats:la,adUboCap:es,adUboBuf:Jo,adUboCpu:Zo,meshUboStride:El,meshUboFloats:sa,meshUboCap:ts,meshUboBuf:Qo,meshUboCpu:ec,blitUboStride:Nl,blitUboFloats:aa,blitUboCap:is,blitUboBuf:tc,blitUboI32:ic,blurCsUboStride:na,blurCsUboFloats:Eo,blurCsUboCap:0,blurCsUboBuf:null,blurCsUboCpu:null,blurCsUboU32:null,blurCsMod:null,bglBlurCs:null,blurCsLayout:null,blurCsPipes:null,blurCsReady:!1,blurCsCompiling:!1,blurCsFailed:!1,cullDummyIdxBuf:Yo,cullUboStride:oa,cullUboFloats:No,cullUboCap:0,cullUboBuf:null,cullUboCpu:null,cullUboU32:null,cullUboShadowU32:null,cullUboShadowLen:0,cullUboShadowWin:null,cullUboShadowValid:!1,cullIdxBuf:null,cullIdxCap:0,wgCountsBuf:null,wgOffsetsBuf:null,cullWgCap:0,indirectBuf:null,indirectCap:0,cullCsMod:null,bglCullCs:null,cullCsLayout:null,cullCsPipes:null,cullCsReady:!1,cullCsCompiling:!1,cullCsFailed:!1,cullBg:null,cullRenderPipes:new Map,cullRenderPending:new Set,cullRenderFailed:new Set,meshVbo:null,meshVboBytes:0,meshIbo:null,meshIboBytes:0,frameBg:null,pipelines:new Map,pipeArr:new Array(512),fastPipes:new Map,postPipes:new Map,adPipes:new Map,meshPipes:new Map,pipelinePromises:new Map,pipelineJobs:new Map,pipelineQueue:[],pipelineWaiters:new Set,pipelineInFlight:0,glassAwaited:Lc,glassFailed:new Set,prewarmStarted:!1,prewarmTimer:0,frameScopeTimers:new Set,fullCoreTimer:0,fullCoreCancel:null,pendingMipmaps:[],pendingMipTex:new Set,mipBaseOnlyTex:new Set,mipmapFlushScheduled:!1,cancelPendingMipmap:e=>{if(e&&(t.pendingMipTex&&t.pendingMipTex.delete(e),t.mipBaseOnlyTex&&t.mipBaseOnlyTex.delete(e),!(!t.pendingMipmaps||t.pendingMipmaps.length===0)))for(let i=t.pendingMipmaps.length-1;i>=0;i--)t.pendingMipmaps[i].tex===e&&t.pendingMipmaps.splice(i,1)},lost:!1,gen:l.deviceGen};function rs(e){if(!e)return t.standImgBg;let i=ga.get(e);return i||(i=d.createBindGroup({layout:Xr,entries:[{binding:0,resource:e},{binding:1,resource:hi}]}),ga.set(e,i)),i}const rc=new WeakMap,lc=new WeakMap,sc=new WeakMap,ac=new WeakMap,nc=new WeakMap;function Dr(e,i,r){let s=e;for(let f=0;f<i.length-1;f++){let a=s.get(i[f]);a||(a=new WeakMap,s.set(i[f],a)),s=a}const n=i[i.length-1];let c=s.get(n);return c||(c=r(),s.set(n,c)),c}function oc(e,i,r){const s=e||t.standView,n=i||t.standView,c=r||t.standView;return s===t.standView&&n===t.standView&&c===t.standView?t.standOptBg:Dr(rc,[s,n,c],()=>d.createBindGroup({layout:Jr,entries:[{binding:0,resource:s},{binding:1,resource:n},{binding:2,resource:c},{binding:3,resource:hi}]}))}function Qr(){return t.frameBg||(t.frameBg=d.createBindGroup({layout:Wl,entries:[{binding:0,resource:{buffer:t.uboBuf,offset:0,size:624}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:t.atlasView},{binding:3,resource:t.linearClamp},{binding:4,resource:{buffer:t.cullIdxBuf||t.cullDummyIdxBuf}}]})),t.frameBg}function xa(e){const i=e*Y*4;if(i>t.maxStorageBytes)return!1;if(i<=t.instBufBytes)return!0;let r=t.instBufBytes;for(;r<i;)r=Math.min(t.maxStorageBytes,r*2);if(r<i)return!1;try{t.instBuf.destroy()}catch{}return t.instBufBytes=r,t.instBuf=d.createBuffer({size:r,usage:Ji|ct}),t.frameBg=null,t.cullBg=null,_r(t),!0}function ls(e){if(e<=t.uboCapSlots)return!0;if(e*t.uboStride>t.maxUboBufBytes)return!1;let r=t.uboCapSlots;for(;r<e;)r*=2;if(r*t.uboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.uboStride)),r<e)return!1;try{t.uboBuf.destroy()}catch{}t.uboCapSlots=r,t.uboBuf=d.createBuffer({size:r*t.uboStride,usage:Ot|ct});const s=new Float32Array(r*t.uboFloats);return s.set(t.uboCpu),t.uboCpu=s,t.uboI32=new Int32Array(s.buffer),t.frameBg=null,gr(t),!0}const el=76007|1<<20|1<<21;function cc(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]===0&&e[i+25]===0&&e[i+26]===0&&e[i+27]===0)return!0;const s=e[i+5],n=s===0||s===16;if(!n&&s!==1&&s!==11||e[i+20]!==0||e[i+23]!==0||s===0&&e[i+22]!==0||e[i+32]!==0||e[i+35]!==0||!(r>=.25&&r<=16))return!1;const c=e[i],f=e[i+1],a=e[i+2],o=e[i+3],u=e[i+60],v=e[i+61],p=e[i+62],k=e[i+63];if(!(a>0&&o>0&&u<p&&v<k&&c>=-32768&&f>=-32768&&c+a<=32768&&f+o<=32768&&u>=-32768&&v>=-32768&&p<=32768&&k<=32768))return!1;const y=(n?1:0)+.5/r+.125,x=c-u-y,K=f-v-y,E=p-(c+a)-y,B=k-(f+o)-y,M=1+2/r;for(let R=0;R<4;R++){const b=e[i+24+R];if(b===0)continue;const g=1.25*b;if(!(g>0&&g<=32768&&e[i+28+R]===1))return!1;const _=R===0||R===3?x:E,T=R<2?K:B;if(_>g||T>g)continue;const h=Math.max(g-_,0),G=Math.max(g-T,0);if(!(g>M&&h*h+G*G<(g-M)*(g-M)))return!1}return!0}function uc(e,i){if(!l.fastRectOn)return!1;const r=i*Y;return Math.round(e[r+5])===0&&e[r+6]<=0&&e[r+20]===0&&e[r+21]===0&&e[r+22]===0&&e[r+23]===0&&e[r+24]<=0&&e[r+25]<=0&&e[r+26]<=0&&e[r+27]<=0&&e[r+32]===0&&e[r+4]>=0&&e[r+36]===0&&e[r+37]===0&&e[r+38]===0&&e[r+39]===0&&e[r+44]===0&&e[r+45]===0&&e[r+46]===0&&e[r+47]===0&&e[r+53]===0&&e[r+55]===0&&e[r+57]===0&&e[r+59]===0}function ba(e,i,r,s,n,c,f){if(!(r>0&&s>0))return!1;const a=i*Y;return Math.round(e[a+5])===0&&e[a+2]>0&&e[a+3]>0&&e[a+4]===0&&e[a+6]<=0&&e[a+20]===0&&e[a+21]===0&&e[a+22]===0&&e[a+23]===0&&e[a+24]<=0&&e[a+25]<=0&&e[a+26]<=0&&e[a+27]<=0&&e[a+32]===0&&e[a+36]===0&&e[a+37]===0&&e[a+38]===0&&e[a+39]===0&&e[a+44]===0&&e[a+45]===0&&e[a+46]===0&&e[a+47]===0&&e[a+53]===0&&e[a+55]===0&&e[a+57]===0&&e[a+59]===0&&e[a]<=0&&e[a+1]<=0&&e[a]+e[a+2]>=r&&e[a+1]+e[a+3]>=s&&e[a+16]<=0&&e[a+17]<=0&&e[a+18]>=r&&e[a+19]>=s&&Math.abs(e[a+11]-1)<=1e-6&&Math.abs(e[a+8]-n)<=1e-6&&Math.abs(e[a+9]-c)<=1e-6&&Math.abs(e[a+10]-f)<=1e-6}function ss(e,i,r,s,n,c,f,a,o){let u=c,v=f,p=a,k=0,y=!1;if(i>0&&o===1&&l.fastRectOn&&r<=4096&&s<=4096&&Number.isInteger(n)&&n>=1&&n<=4&&e[0]===0&&e[1]===0&&e[2]*n===r&&e[3]*n===s&&e[11]===1&&(e[8]===0||e[8]===1)&&(e[9]===0||e[9]===1)&&(e[10]===0||e[10]===1)&&ba(e,0,r/n,s/n,e[8],e[9],e[10]))for(u=e[8],v=e[9],p=e[10],y=!0,k=1;k<i&&uc(e,k);){const x=k*Y;if(e[x+8]!==u||e[x+9]!==v||e[x+10]!==p||e[x+11]!==1)break;k++}else if(o>=1&&n>0){const x=r/n,K=s/n;for(;k<i&&ba(e,k,x,K,c,f,a);)k++}return{clearR:u,clearG:v,clearB:p,start:k,usedOpaqueFillClear:y}}function ha(e,i,r,s=!1){const n=Math.min(r-1,i+(s?no:ao)+1);for(let c=i+1;c<=n;c++){const f=c*Y,a=Math.round(e[f+5]);if(a===15){if(s){for(let u=40;u<60;u++)if(e[f+u]!==0)return-1}return c}if(!(a===0||a===2||s&&(a===1||a===3||a===11||a===16))||e[f+20]!==0)return-1}return-1}function fc(e,i,r,s,n){const c=e.blPyCache,f=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!c||c.gamutP3!==f||c.tw!==r||c.th!==s||c.sc!==n||c.sigma!==i.sigma||c.w!==i.w||c.h!==i.h||c.blPyW!==e.blPyW||c.blPyH!==e.blPyH||!e.blPy?.[c.k]?.view||c.k!==Sl(i.sigma*n,3,!1).k||c.bits.length!==i.bits.length)return!1;if(c.px0===i.px0&&c.py0===i.py0&&c.pb0===i.pb0){for(let v=0;v<c.bits.length;v++)if(c.bits[v]!==i.bits[v])return!1;return!t.lost}if(oe.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const a=i.px0-c.px0,o=i.py0-c.py0;return i.pb0-c.pb0!==-o?!1:An(c.bits,i.bits,a,o,n)&&!t.lost}function as(){l.stripsOn=oe.env("INVAR_STRIPS")!=="0",l.fastRectOn=oe.env("INVAR_FAST_RECT")!=="0"}function tl(){return oe.env("INVAR_STRIPS")==="pieces"?0:oo}function Bi(e,i,r,s){return e[i+11]===0&&e[i+6]>0?!0:e[i+11]>0&&e[i+6]<=0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&(e[i+36]!==0||e[i+37]!==0||e[i+38]!==0||e[i+39]!==0)&&e[i+2]>0&&e[i+3]>0?e[i+2]*e[i+3]*r*r>=(s>Zs?s:Zs):!1}function il(e,i,r,s,n,c,f,a){if(!l.stripsOn)return!1;const o=i*Y;if((e[o+20]|0)!==0)return!1;const u=Math.round(e[o+5]);if(u!==2&&!(u===0&&Bi(e,o,s,f))||u===0&&e[o+11]>0&&e[o+6]<=0&&!a)return!1;if(l.f32===e)return zr(i,r,s,0,0,n,c,gi,f)>=0;const p=l.f32;try{return l.f32=e,zr(i,r,s,0,0,n,c,gi,f)>=0}finally{l.f32=p}}function ns(e,i,r){if(e[i+44]!==0||e[i+45]!==0||e[i+46]!==0||e[i+47]!==0)return!1;if(e[i+24]<=0&&e[i+25]<=0&&e[i+26]<=0&&e[i+27]<=0)return!0;if(!(r>0&&cc(e,i,r)))return!1;const s=Math.round(e[i+5]),n=(s===0||s===16?1:0)+1/r+.25,c=e[i],f=e[i+1],a=e[i+2],o=e[i+3];return c-n>=e[i+60]&&f-n>=e[i+61]&&c+a+n<=e[i+62]&&f+o+n<=e[i+63]}function Ar(e,i,r){return l.fastRectOn?Math.round(e[i+5])===0&&e[i+6]<=0&&e[i+20]===0&&e[i+21]===0&&e[i+22]===0&&e[i+23]===0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&ns(e,i,r):!1}function Gr(e,i,r){return Math.round(e[i+5])===1&&(e[i+20]|0)===0&&e[i+4]<=.5&&e[i+6]===0&&e[i+23]>=0&&e[i+32]===0&&e[i+53]===0&&e[i+55]===0&&e[i+57]===0&&e[i+59]===0&&ns(e,i,r)}function Vi(e,i,r){return!Ul.has(r)||e[i+23]<0||r===11&&e[i+23]!==0}function Li(e,i,r){return!(r!==0&&r!==1&&r!==3&&r!==11&&r!==16||e[i+23]<0||Vi(e,i,r))}function pc(e,i,r,s,n,c,f,a,o,u){const v=r*Y;if(e[v+5]!==i[v+5])return!1;const p=Math.round(e[v+5]);if(e[v+20]!==i[v+20])return!1;const k=e[v+20]|0,y=e[v+23]<0,x=i[v+23]<0;return!(y!==x||x&&(p===7||p===2)&&e[v+6]!==0!=(i[v+6]!==0)||Vi(e,v,p)!==Vi(i,v,p)||Li(e,v,p)!==Li(i,v,p)||Nt(e,v,p,n)!==Nt(i,v,p,n)||p===0&&(a.fastRectReady&&Ar(e,v,n)!==Ar(i,v,n)||a.fastRectReady&&e[v+11]===0!=(i[v+11]===0))||k===0&&l.stripsOn&&(p===0||p===2)&&il(e,r,s,n,c,f,o,a.flatReady)!==il(i,r,s,n,c,f,o,u)||p===1&&a.fastGlyphReady&&Gr(e,v,n)!==Gr(i,v,n))}function os(e,i,r){let s=0;const n=r-3;for(;s<n&&e[s]===i[s]&&e[s+1]===i[s+1]&&e[s+2]===i[s+2]&&e[s+3]===i[s+3];)s+=4;for(;s<r&&e[s]===i[s];)s++;if(s>=r)return{first:r,last:-1};let c=r-1;for(;c>s+3&&e[c]===i[c]&&e[c-1]===i[c-1]&&e[c-2]===i[c-2]&&e[c-3]===i[c-3];)c-=4;for(;c>s&&e[c]===i[c];)c--;return{first:s,last:c}}function Sr(e,i,r=null){if(!e||!e.wgpuView)return null;const s=e.wgpuTex;return s&&(t.pendingMipTex.size>0&&t.pendingMipTex.has(s)&&!(r&&r.has(s))||t.mipBaseOnlyTex.size>0&&t.mipBaseOnlyTex.has(s))?(e.wgpuView0||(e.wgpuView0=s.createView({baseMipLevel:0,mipLevelCount:1})),{view:e.wgpuView0,mips:1}):{view:e.wgpuView,mips:i}}function ya(e,i=null){const r=e&&e.adTex?e.adTex[e.adCur].view:t.standView,s=e&&e.veilTex?e.veilTex[e.veilCur].view:t.standView,n=i||t.standView;return oc(n,r,s)}function cs(e,i,r,s,n,c,f,a,o){o===void 0&&(o=tl());const u=i*Y,v=e[u+20]|0,p=Math.round(e[u+5]),k=n?n[i]:0;if(v===0&&Li(e,u,p)){const B=!!(c&&p===0&&Ar(e,u,s)),M=!!(f&&p===1&&Gr(e,u,s));let R=!B&&!M&&Nt(e,u,p,s),b=p===0&&Bi(e,u,s,o)?1:0,g=i+1;for(;g<r&&(e[g*Y+20]|0)===0;){const L=g*Y,N=Math.round(e[L+5]);if(N!==p||n&&n[g]!==k||p===0&&c&&Ar(e,L,s)!==B||p===1&&f&&Gr(e,L,s)!==M||!Li(e,L,N))break;R&&!Nt(e,L,N,s)&&(R=!1),N===0&&Bi(e,L,s,o)&&b++,g++}const T=g<r&&(e[g*Y+20]|0)===0&&(!n||n[g]===k)&&Li(e,g*Y,Math.round(e[g*Y+5]))&&!((B||M)&&g-i>=ea);if(!T||!a)return{start:i,end:g,pipeKind:p,fastTag:B?"rect":M?"glyph":"",runCore:!1,multi:!1,wantMulti:T,allShort:R,bandableCount:b};(B||M)&&(R=!0);let h=g,G=-1,w=-1;for(;h<r&&(e[h*Y+20]|0)===0;){const L=h*Y,N=Math.round(e[L+5]);if(n&&n[h]!==k||!Li(e,L,N))break;const D=N===0&&c&&Ar(e,L,s)?0:N===1&&f&&Gr(e,L,s)?1:-1;if(D>=0){if(D!==G&&(G=D,w=h),h-w+1>=ea){h=w;break}}else G=-1,w=-1;R&&!Nt(e,L,N,s)&&(R=!1),N===0&&Bi(e,L,s,o)&&b++,h++}return h===g?{start:i,end:g,pipeKind:p,fastTag:B?"rect":M?"glyph":"",runCore:!1,multi:!1,wantMulti:!1,allShort:R,bandableCount:b}:{start:i,end:h,pipeKind:-1,fastTag:"",runCore:!1,multi:!0,wantMulti:!0,allShort:R,bandableCount:b}}const y=Vi(e,u,p);let x=p!==9&&Nt(e,u,p,s),K=v===0&&(p===2||p===0&&Bi(e,u,s,o))?1:0,E=i+1;for(;E<r&&(e[E*Y+20]|0)===v;){const B=E*Y,M=Math.round(e[B+5]);if(M===8||M===14||M===15||M!==p||Vi(e,B,M)!==y||n&&n[E]!==k)break;x&&!Nt(e,B,M,s)&&(x=!1),v===0&&(M===2||M===0&&Bi(e,B,s,o))&&K++,E++}return{start:i,end:E,pipeKind:p,fastTag:"",runCore:y,multi:!1,wantMulti:!1,allShort:x,bandableCount:K}}function us(e,i){de="failed",i&&oe.log(i),queueMicrotask(()=>{!t.lost&&!l.stopped&&t.gen===e&&l.deviceGen===e&&l.activeBackendKind==="webgpu"&&(Ni(t),li(0,()=>Xt("wgpu-shader-compile-error",!0)))})}function wa(){if(de==="failed"||t.lost||l.stopped)return{mod:null,validPromise:Promise.resolve(null)};const e=t.gen;if(!we)try{we=d.createShaderModule({label:"invar-core-full",code:So})}catch(i){return us(e,"invar webgpu invar-core-full compile error: "+i),{mod:null,validPromise:Promise.resolve(null)}}if(!Ye){const i=we;de="validating",Ye=(async()=>{try{if(i&&typeof i.getCompilationInfo=="function"){const r=await Promise.race([i.getCompilationInfo(),new Promise((s,n)=>{t.fullCoreCancel=()=>s({__cancelled:!0});const c=()=>{if(mc()){t.fullCoreTimer=setTimeout(c,sl());return}t.fullCoreTimer=0,t.fullCoreCancel=null,n(new Error("invar-core-full compile timeout"))};t.fullCoreTimer=setTimeout(c,sl())})]).finally(()=>{t.fullCoreTimer&&(clearTimeout(t.fullCoreTimer),t.fullCoreTimer=0),t.fullCoreCancel=null});if(r&&r.__cancelled)return de="failed",null;if(r&&Array.isArray(r.messages)&&r.messages.some(s=>s&&s.type==="error")){const s=r.messages.filter(n=>n&&n.type==="error").map(n=>`${n.lineNum}:${n.linePos} ${n.message}`).join("; ");return us(e,"invar webgpu invar-core-full compile error: "+s),null}}return t.lost||l.stopped||t.gen!==e||l.deviceGen!==e?(de="failed",null):(de="validated",i)}catch(r){return us(e,"invar webgpu invar-core-full compile error: "+r),null}})()}return{mod:we,validPromise:Ye}}function dc(){return de==="validated"&&we?Promise.resolve(we):wa().validPromise}function mc(){if(t.fullCoreSync)return!1;let e=!1;for(const i of t.pipelineJobs.values())if(i.useCore){if(!i.late)return!1;e=!0}return e}function vc(){return t.fullCoreSync=!0,wa().mod}function fs(e,i){const r=e==="glyph"?jt():Ii();return{layout:Bl,vertex:{module:r,entryPoint:e==="glyph"?"vs_glyph":"vs_rect"},fragment:{module:r,entryPoint:e==="flat"?"fs_flat":e==="rect"?"fs_rect":"fs_glyph",targets:[{format:i,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function rl(e,i,r,s,n=!1){const c=e===-1?31:e;if(c<0||c>31)return-1;const f=i===I?0:i==="rgba8unorm"?4:-1;return f<0?-1:(n?256:0)|c<<3|f|(r==="destout"?2:0)|(s?1:0)}function Nt(e,i,r,s=0){return!((el&1<<r)===0||e[i+32]!==0||!ns(e,i,s)||e[i+53]!==0||e[i+55]!==0||e[i+57]!==0||e[i+59]!==0||(r===0||r===5)&&(e[i+21]!==0||e[i+22]!==0||e[i+23]!==0))}function ll(e,i,r,s=!1,n=null){const c=n||$;return{layout:Bl,vertex:{module:c,entryPoint:"vs_main"},fragment:{module:c,entryPoint:"fs_main",constants:s?{ONE_KIND:e,SHORT_CLIP:!0}:{ONE_KIND:e},targets:[{format:i,blend:r==="destout"?{color:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one-minus-src-alpha",operation:"add"}}:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}}}function sl(){const e=Number(oe.env("INVAR_WEBGPU_TIMEOUT_MS"));return Number.isFinite(e)&&e>0?e:5e3}function al(e){if(e.timer||e.finished||t.lost||l.stopped)return;const i=t.gen;e.timer=setTimeout(()=>{if(e.timer=0,!(e.finished||t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)){if(e.late){e.overdue=!0,e.inFlight&&(e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),oe.log("invar webgpu glass pipeline overdue ("+e.key+"): drawn without it"),Qi();return}if(e.timedOut=!0,e.finished=!0,e.inFlight)e.inFlight=!1,t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1);else{const r=t.pipelineQueue.indexOf(e);r>=0&&t.pipelineQueue.splice(r,1)}l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,e.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(e.key),t.pipelinePromises.delete(e.key),e.settle(null),e.urgent?(Ni(t),!t.lost&&!l.stopped&&t.gen===i&&l.deviceGen===i&&l.activeBackendKind==="webgpu"&&li(0,()=>Xt("wgpu-pipeline-timeout:"+e.key,!0))):Qi()}},sl())}function Qi(){if(t.lost||l.stopped||t.gen!==l.deviceGen){Ni(t);return}for(;t.pipelineInFlight<ta&&t.pipelineQueue.length>0;){const e=l.wgpuFramePipelinesPending>0?t.pipelineQueue.findIndex(n=>!n.late):0;if(e<0)break;const i=t.pipelineQueue.splice(e,1)[0];if(i.finished)continue;if(t.lost||l.stopped||t.gen!==l.deviceGen){i.timer&&(clearTimeout(i.timer),i.timer=0),i.finished=!0,i.settle(null),Ni(t);return}i.inFlight=!0,t.pipelineInFlight++,i.late&&al(i);const r=t.gen;let s;try{if(i.fastTag){const n=fs(i.fastTag,i.format);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(n):Promise.resolve(d.createRenderPipeline(n))}else if(i.useCore&&de!=="validated")s=dc().then(n=>{if(!n||i.finished||i.timedOut||t.lost||l.stopped||t.gen!==r||l.deviceGen!==r)return null;const c=ll(i.kind,i.format,i.blendMode,i.shortClip,n);return typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(c):d.createRenderPipeline(c)});else{const n=i.useCore?we:$,c=ll(i.kind,i.format,i.blendMode,i.shortClip,n);s=typeof d.createRenderPipelineAsync=="function"?d.createRenderPipelineAsync(c):Promise.resolve(d.createRenderPipeline(c))}}catch(n){s=Promise.reject(n)}s.then(n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;if(i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.lost||l.stopped||t.gen!==r||l.deviceGen!==r){i.settle(null),Ni(t);return}if(!n){t.pipelinePromises.delete(i.key),i.settle(null),i.urgent?(Ni(t),li(0,()=>Xt("wgpu-pipeline-null:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Qi());return}i.fastTag?t.fastPipes.set(i.fastTag+":"+i.format,n):(t.pipelines.set(i.key,n),i.idx>=0&&(t.pipeArr[i.idx]=n)),t.pipelinePromises.delete(i.key),i.settle(n),Qi(),l.wgpuFramePipelinesPending===0&&oe.requestFrame()},n=>{if(i.finished||i.timedOut)return;i.finished=!0;const c=i.inFlight;i.inFlight=!1,i.timer&&(clearTimeout(i.timer),i.timer=0),c&&(t.pipelineInFlight=Math.max(0,t.pipelineInFlight-1)),l.wgpuPipelinesPending>0&&l.wgpuPipelinesPending--,i.urgent&&l.wgpuFramePipelinesPending>0&&l.wgpuFramePipelinesPending--,t.pipelineJobs.delete(i.key),t.pipelinePromises.delete(i.key),oe.log("invar webgpu pipeline error ("+i.key+"): "+n),i.settle(null),i.urgent?(Ni(t),!t.lost&&!l.stopped&&t.gen===r&&l.deviceGen===r&&l.activeBackendKind==="webgpu"&&li(0,()=>Xt("wgpu-pipeline-error:"+i.key,!0))):(i.late&&t.glassFailed.add(i.key),Qi())})}}function Ze(e,i,r,s=!1,n=!1,c=!1,f=!1){br(e)||(c=!0);const a=rl(e,i,r,n,c);if(a>=0){const k=t.pipeArr[a];if(k)return Promise.resolve(k)}const o=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,u=t.pipelines.get(o);if(u)return a>=0&&(t.pipeArr[a]=u),Promise.resolve(u);if(t.lost||l.stopped)return Promise.resolve(null);const v=t.pipelinePromises.get(o);if(v){if(s){const k=t.pipelineJobs.get(o);k&&!k.finished&&(k.urgent||(k.late=k.overdue=!1,k.urgent=!0,l.wgpuFramePipelinesPending++),al(k));const y=t.pipelineQueue.findIndex(x=>x.key===o);if(y>0){const[x]=t.pipelineQueue.splice(y,1);t.pipelineQueue.unshift(x)}}return v}l.wgpuPipelinesPending++,s&&l.wgpuFramePipelinesPending++;const p=new Promise(k=>{let y=!1;const x=E=>{y||(y=!0,t.pipelineWaiters.delete(x),k(E))};t.pipelineWaiters.add(x);const K={key:o,idx:a,kind:e,format:i,blendMode:r,shortClip:n,useCore:c,urgent:s,late:f,resolve:x,settle:x,timer:0,inFlight:!1,finished:!1,timedOut:!1,overdue:!1};t.pipelineJobs.set(o,K),f||al(K),s||f?t.pipelineQueue.unshift(K):t.pipelineQueue.push(K),Qi()});return t.pipelinePromises.set(o,p),p}function A0(e,i,r,s=!1,n=!1){br(e)||(n=!0);const c=rl(e,i,r,s,n);if(c>=0){const o=t.pipeArr[c];if(o)return o}const f=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(f);return a?(c>=0&&(t.pipeArr[c]=a),a):(Ze(e,i,r,!0,s,n),null)}function zi(e,i){const r=e+":"+i,s=t.fastPipes.get(r);if(s)return Promise.resolve(s);if(t.lost||l.stopped)return Promise.resolve(null);const n="fast:"+r,c=t.pipelinePromises.get(n);if(c)return c;l.wgpuPipelinesPending++;const f=new Promise(a=>{let o=!1;const u=p=>{o||(o=!0,t.pipelineWaiters.delete(u),a(p))};t.pipelineWaiters.add(u);const v={key:n,idx:-1,kind:-1,fastTag:e,format:i,blendMode:"premul",shortClip:!1,urgent:!1,resolve:u,settle:u,timer:0,inFlight:!1,finished:!1,timedOut:!1};t.pipelineJobs.set(n,v),al(v),t.pipelineQueue.push(v),Qi()});return t.pipelinePromises.set(n,f),f}function Mi(e,i,r=!1){const s=e+":"+i,n=t.fastPipes.get(s);if(n)return n;if(r)try{const c=d.createRenderPipeline(fs(e,i));return t.fastPipes.set(s,c),c}catch{return null}return l.firstFrameSubmitted&&zi(e,i),null}function zt(e,i,r,s=!1,n=!1){br(e)||(n=!0);const c=rl(e,i,r,s,n);if(c>=0&&t.pipeArr[c])return!0;const f=`${e}:${i}:${r}:${s?1:0}:${n?1:0}`,a=t.pipelines.get(f);return a?(c>=0&&(t.pipeArr[c]=a),!0):!1}function ps(){if(t.prewarmStarted||t.lost||l.stopped||t.gen!==l.deviceGen)return;t.prewarmStarted=!0;const e=t.gen,i=[()=>zi("rect",I),()=>zi("flat",I),()=>zi("glyph",I),()=>Ze(-1,I,"premul",!1,!1,!1),()=>Ze(-1,I,"premul",!1,!0,!1)];for(const n of Rl)i.push(()=>Ze(n,I,"premul",!1,!1,!1));for(const n of[0,1,2,11,16])i.push(()=>Ze(n,I,"premul",!1,!0,!1));if(I!=="rgba8unorm"){i.push(()=>Ze(-1,"rgba8unorm","premul",!1,!1,!1));for(const n of Rl)i.push(()=>Ze(n,"rgba8unorm","premul",!1,!1,!1))}let r=0;const s=()=>{if(t.prewarmTimer=0,t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")return;let n=0;for(;r<i.length&&n<2&&t.pipelineQueue.length<ta;)i[r++](),n++;r<i.length&&(t.prewarmTimer=setTimeout(s,32))};t.prewarmTimer=setTimeout(s,120)}async function _c({requireKind0:e=!1,minimal:i=!1}={}){const r=[];if(i&&!e){r.push(zi("rect",I)),r.push(zi("glyph",I));for(const c of po)r.push(Ze(c,I,"premul",!1,!1,!1))}else{r.push(zi("rect",I)),r.push(zi("flat",I)),r.push(zi("glyph",I));const c=I==="rgba8unorm"?["rgba8unorm"]:[I,"rgba8unorm"];for(const f of c){r.push(Ze(-1,f,"premul",!1,!1,!1)),f===I&&r.push(Ze(-1,f,"premul",!1,!0,!1));for(const a of fo){const o=e&&f===I&&a===0,u=!Ul.has(a);r.push(Ze(a,f,a===9?"destout":"premul",o,!1,u)),!u&&(a===0||a===11)&&r.push(Ze(a,f,"premul",!1,!1,!0)),f===I&&(a===0||a===1||a===2||a===7||a===11||a===16)&&r.push(Ze(a,f,"premul",!1,!0,u))}}}const s=t.gen;Ai&&r.push(Ai);const n=d.lost&&typeof d.lost.then=="function"?d.lost.then(()=>"lost"):new Promise(()=>{});await Promise.race([Promise.all(r).then(()=>"done"),n]),e&&!l.stopped&&!t.lost&&l.deviceGen===s&&l.activeBackendKind==="webgpu"&&(t.pipelines.has("0:"+I+":premul:0:0")||li(0,()=>Xt("wgpu-pipeline-error:0:"+I,!0)))}function gc(e,i,r,s){const n=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(!(i>0&&r>0)||i>n||r>n)return!1;if(!e.cv||e.cv.w!==i||e.cv.h!==r){if(e.cv&&e.cv.tex)try{e.cv.tex.destroy()}catch{}if(e.cv2&&e.cv2.tex){try{e.cv2.tex.destroy()}catch{}e.cv2=null}const c=d.createTexture({size:[i,r,1],format:I,usage:ot|st});e.cv={tex:c,view:c.createView(),w:i,h:r},e.cvOk=!1}if(s&&(!e.cv2||e.cv2.w!==i||e.cv2.h!==r)){if(e.cv2&&e.cv2.tex)try{e.cv2.tex.destroy()}catch{}const c=d.createTexture({size:[i,r,1],format:I,usage:ot|st});e.cv2={tex:c,view:c.createView(),w:i,h:r}}return!0}function nl(e){if(e<=t.blitUboCap)return 1;if(e*t.blitUboStride>t.maxUboBufBytes)return 0;let r=t.blitUboCap;for(;r<e;)r*=2;if(r*t.blitUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blitUboStride)),r<e)return 0;try{t.blitUboBuf.destroy()}catch{}t.blitUboCap=r,t.blitUboBuf=d.createBuffer({size:r*t.blitUboStride,usage:Ot|ct});const s=new Int32Array(r*t.blitUboFloats);return s.set(t.blitUboI32),t.blitUboI32=s,2}function ds(e){let i=jl.get(e);if(!i){const r=Zt();i=Fr("blit:"+e,{layout:da,vertex:{module:r,entryPoint:"vs_blit"},fragment:{module:r,entryPoint:"fs_blit",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),jl.set(e,i)}return i}function ms(e){return Dr(ac,[t.blitUboBuf,e],()=>d.createBindGroup({layout:$l,entries:[{binding:0,resource:{buffer:t.blitUboBuf,offset:0,size:16}},{binding:1,resource:e}]}))}function ol(e,i,r,s,n,c,f,a,o,u=null){const v=i.blitCursor++,p=nl(i.blitCursor);if(p===0)return-1;p===2&&(i.grew=!0);const k=v*t.blitUboFloats;t.blitUboI32[k+0]=a|0,t.blitUboI32[k+1]=o|0,t.blitUboI32[k+2]=0,t.blitUboI32[k+3]=0;const y=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return y.setViewport(0,0,c,f,0,1),u?y.setScissorRect(u[0],u[1],u[2],u[3]):y.setScissorRect(0,0,c,f),y.setPipeline(ds(n)),y.setBindGroup(0,ms(r),[v*t.blitUboStride]),y.draw(3,1,0,0),y.end(),1}t.blitIntoView=(e,i,r,s,n,c,f,a)=>{t.blitUboI32[0]=f|0,t.blitUboI32[1]=a|0,t.blitUboI32[2]=0,t.blitUboI32[3]=0,me.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,4));const o=e.beginRenderPass({colorAttachments:[{view:r,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});o.setViewport(0,0,n,c,0,1),o.setScissorRect(0,0,n,c),o.setPipeline(ds(s)),o.setBindGroup(0,ms(i),[0]),o.draw(3,1,0,0),o.end()};function qr(e,i,r,s,n,c,f,a){let o=!0;for(;o&&s>i&&n>r;){o=!1;for(let u=0;u<a.length&&s>i&&n>r;u++){const v=a[u];v[0]<=i&&v[2]>=s&&(v[1]<=r&&v[3]>r&&(r=v[3],o=!0),v[3]>=n&&v[1]<n&&(n=v[1],o=!0)),n>r&&v[1]<=r&&v[3]>=n&&(v[0]<=i&&v[2]>i&&(i=v[2],o=!0),v[2]>=s&&v[0]<s&&(s=v[0],o=!0))}}s>i&&n>r&&e.push([i,r,s-i,n-r,c,f])}function xc(e,i,r,s,n,c,f,a){if(!(n>0&&c>0)||Xs())return!1;const{bx0:o,bx1:u,dx:v}=a,p=c-a.by1Gl,k=c-a.by0Gl,y=-a.dy,x=u-o,K=k-p;if(x<=0||K<=0||Math.abs(v)>=x||Math.abs(y)>=K)return!1;const E=[];for(let G=0;G<f.length;G++){const w=f[G],L=Math.max(0,w[0]),N=Math.max(0,w[1]),D=Math.min(n,w[0]+w[2]),X=Math.min(c,w[1]+w[3]);D>L&&X>N&&E.push([L,N,D,X])}const B=[];p>0&&qr(B,0,0,n,p,0,0,E),k<c&&qr(B,0,k,n,c,0,0,E),o>0&&qr(B,0,p,o,k,0,0,E),u<n&&qr(B,u,p,n,k,0,0,E);const M=Math.max(o,o+v),R=Math.min(u,u+v),b=Math.max(p,p+y),g=Math.min(k,k+y);if(R>M&&g>b&&qr(B,M,b,R,g,-v,-y,E),B.length===0)return!0;const _=nl(i.blitCursor+B.length);if(_===0)return!1;_===2&&(i.grew=!0);const T=e.beginRenderPass({colorAttachments:[{view:s,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});T.setViewport(0,0,n,c,0,1),T.setPipeline(ds(I));const h=ms(r);for(let G=0;G<B.length;G++){const w=B[G],L=i.blitCursor++,N=L*t.blitUboFloats;t.blitUboI32[N+0]=w[4]|0,t.blitUboI32[N+1]=w[5]|0,t.blitUboI32[N+2]=0,t.blitUboI32[N+3]=0,T.setScissorRect(w[0],w[1],w[2],w[3]),T.setBindGroup(0,h,[L*t.blitUboStride]),T.draw(3,1,0,0)}return T.end(),!0}function vs(e){if(e<=t.postUboCap)return 1;if(e*t.postUboStride>t.maxUboBufBytes)return 0;let r=t.postUboCap;for(;r<e;)r*=2;if(r*t.postUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.postUboStride)),r<e)return 0;try{t.postUboBuf.destroy()}catch{}t.postUboCap=r,t.postUboBuf=d.createBuffer({size:r*t.postUboStride,usage:Ot|ct});const s=new Float32Array(r*t.postUboFloats);return s.set(t.postUboCpu),t.postUboCpu=s,2}function _s(e){if(e<=t.blurCsUboCap&&t.blurCsUboBuf)return 1;if(e*t.blurCsUboStride>t.maxUboBufBytes)return 0;let r=Math.max(64,t.blurCsUboCap||64);for(;r<e;)r*=2;if(r*t.blurCsUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.blurCsUboStride)),r<e)return 0;const s=!!t.blurCsUboBuf;try{t.blurCsUboBuf&&t.blurCsUboBuf.destroy()}catch{}t.blurCsUboCap=r,t.blurCsUboBuf=d.createBuffer({size:r*t.blurCsUboStride,usage:Ot|ct});const n=new Float32Array(r*t.blurCsUboFloats);return t.blurCsUboCpu&&n.set(t.blurCsUboCpu),t.blurCsUboCpu=n,t.blurCsUboU32=new Uint32Array(n.buffer),s?2:1}function bc(){if(t.blurCsFailed||t.lost||l.stopped)return!1;if(t.bglBlurCs&&t.blurCsLayout&&t.blurCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.blurCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglBlurCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:80}},{binding:1,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:r,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:r,sampler:{type:"filtering"}},{binding:4,visibility:r,storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}]}),t.blurCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglBlurCs]}),t.blurCsMod=d.createShaderModule({label:"invar-blur-cs",code:_o})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.blurCsFailed=!0,t.blurCsReady=!1,oe.log("invar webgpu blur compute setup failed (staying on render pass): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.blurCsFailed=!0,t.blurCsReady=!1,oe.log("invar webgpu blur compute setup scope error (staying on render pass): "+(s.message||s)))},()=>{}),!0}function hc(){if(t.blurCsReady||t.blurCsCompiling||t.blurCsFailed||t.lost||l.stopped||!bc())return;t.blurCsCompiling=!0;const e=t.gen,i=["cs_down2_crop","cs_down4_crop","cs_blur_hv","cs_blur_hv_wide","cs_blur_hv_dual"];Promise.all(i.map(r=>d.createComputePipelineAsync({layout:t.blurCsLayout,compute:{module:t.blurCsMod,entryPoint:r}}))).then(r=>{if(t.blurCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.blurCsFailed=!0;return}t.blurCsPipes={down2:r[0],down4:r[1],blurHv:r[2],blurHvWide:r[3],blurHvDual:r[4]},t.blurCsReady=!0}},r=>{t.blurCsCompiling=!1,t.blurCsFailed=!0,oe.log("invar webgpu blur compute compile failed (staying on render pass): "+r)})}function er(e){if(!(e>.3))return!0;const i=Math.ceil(e*3);return i+(i&1)<=to}function gs(e=!1){return oe.env("INVAR_WEB_COMPUTE_BLUR")==="0"||t.blurCsFailed||t.lost||l.stopped?!1:t.blurCsReady&&t.blurCsPipes?!0:(e||hc(),!1)}function yc(){if(t.cullCsFailed||t.lost||l.stopped)return!1;if(t.bglCullCs&&t.cullCsLayout&&t.cullCsMod)return!0;if(typeof d.createComputePipelineAsync!="function")return t.cullCsFailed=!0,!1;const e=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",i=t.gen;e&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));try{const r=typeof GPUShaderStage<"u"?GPUShaderStage.COMPUTE:4;t.bglCullCs=d.createBindGroupLayout({entries:[{binding:0,visibility:r,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:64}},{binding:1,visibility:r,buffer:{type:"read-only-storage"}},{binding:2,visibility:r,buffer:{type:"storage"}},{binding:3,visibility:r,buffer:{type:"storage"}},{binding:4,visibility:r,buffer:{type:"storage"}},{binding:5,visibility:r,buffer:{type:"storage"}}]}),t.cullCsLayout=d.createPipelineLayout({bindGroupLayouts:[t.bglCullCs]}),t.cullCsMod=d.createShaderModule({label:"invar-cull-cs",code:yo})}catch(r){return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),t.cullCsFailed=!0,t.cullCsReady=!1,oe.log("invar webgpu cull compute setup failed (staying on direct draw): "+r),!1}return e&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(r=>{if(t.lost||l.stopped||t.gen!==i||l.deviceGen!==i)return;const s=r&&r.find(Boolean);s&&(t.cullCsFailed=!0,t.cullCsReady=!1,oe.log("invar webgpu cull compute setup scope error (staying on direct draw): "+(s.message||s)))},()=>{}),!0}function wc(){if(t.cullCsReady||t.cullCsCompiling||t.cullCsFailed||t.lost||l.stopped||!yc())return;t.cullCsCompiling=!0;const e=t.gen,i=["cs_cull_count","cs_cull_scan","cs_cull_scatter"];Promise.all(i.map(async r=>d.createComputePipelineAsync({layout:t.cullCsLayout,compute:{module:t.cullCsMod,entryPoint:r}}))).then(r=>{if(t.cullCsCompiling=!1,!(t.lost||l.stopped||t.gen!==e||l.deviceGen!==e||l.activeBackendKind!=="webgpu")){if(!r||r.some(s=>!s)){t.cullCsFailed=!0;return}t.cullCsPipes={count:r[0],scan:r[1],scatter:r[2]},t.cullCsReady=!0}},r=>{t.cullCsCompiling=!1,t.cullCsFailed=!0,oe.log("invar webgpu cull compute compile failed (staying on direct draw): "+r)})}function Sc(e=!1){return!vr()||t.cullCsFailed||t.lost||l.stopped?!1:t.cullCsReady&&t.cullCsPipes?!0:(e||wc(),!1)}function kc(e,i){const r=`fast:${e}:${i}`,s=t.cullRenderPipes.get(r);if(s)return s;if(t.cullRenderFailed.has(r)||t.cullRenderPending.has(r)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(r),null;t.cullRenderPending.add(r);const n=t.gen;let c;try{const f=fs(e,i);f.vertex={...f.vertex,constants:{USE_CULL_IDX:!0}},c=d.createRenderPipelineAsync(f)}catch(f){return t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),oe.log("invar webgpu cull fast pipeline error ("+r+"): "+f),null}return c.then(f=>{if(t.cullRenderPending.delete(r),!(t.lost||l.stopped||t.gen!==n||l.deviceGen!==n||l.activeBackendKind!=="webgpu")){if(!f){t.cullRenderFailed.add(r);return}t.cullRenderPipes.set(r,f)}},f=>{t.cullRenderPending.delete(r),t.cullRenderFailed.add(r),oe.log("invar webgpu cull fast pipeline compile failed ("+r+"): "+f)}),null}function Cc(e,i,r,s){const n=`basic:${e}:${i}:${r}:${s?1:0}`,c=t.cullRenderPipes.get(n);if(c)return c;if(t.cullRenderFailed.has(n)||t.cullRenderPending.has(n)||t.lost||l.stopped)return null;if(typeof d.createRenderPipelineAsync!="function")return t.cullRenderFailed.add(n),null;t.cullRenderPending.add(n);const f=t.gen;let a;try{const o=ll(e,i,r,s,$);o.vertex={...o.vertex,constants:{USE_CULL_IDX:!0}},a=d.createRenderPipelineAsync(o)}catch(o){return t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),oe.log("invar webgpu cull basic pipeline error ("+n+"): "+o),null}return a.then(o=>{if(t.cullRenderPending.delete(n),!(t.lost||l.stopped||t.gen!==f||l.deviceGen!==f||l.activeBackendKind!=="webgpu")){if(!o){t.cullRenderFailed.add(n);return}t.cullRenderPipes.set(n,o)}},o=>{t.cullRenderPending.delete(n),t.cullRenderFailed.add(n),oe.log("invar webgpu cull basic pipeline compile failed ("+n+"): "+o)}),null}function xs(e,i,r){let s=!1;if(Math.max(16,e*4)>t.maxStorageBytes)return 0;if(!t.cullIdxBuf||e>t.cullIdxCap){const o=!!t.cullIdxBuf;let u=Math.max(65536,t.cullIdxCap||65536);for(;u<e;)u*=2;if(u*4>t.maxStorageBytes&&(u=Math.floor(t.maxStorageBytes/4)),u<e)return 0;if(t.cullIdxBuf)try{t.cullIdxBuf.destroy()}catch{}t.cullIdxCap=u,t.cullIdxBuf=d.createBuffer({size:u*4,usage:Ji|ct}),t.frameBg=null,t.cullBg=null,o&&(s=!0)}if(Math.max(16,i*4)>t.maxStorageBytes)return 0;if(!t.wgCountsBuf||!t.wgOffsetsBuf||i>t.cullWgCap){const o=!!t.wgCountsBuf;let u=Math.max(512,t.cullWgCap||512);for(;u<i;)u*=2;if(u*4>t.maxStorageBytes&&(u=Math.floor(t.maxStorageBytes/4)),u<i)return 0;if(t.wgCountsBuf)try{t.wgCountsBuf.destroy()}catch{}if(t.wgOffsetsBuf)try{t.wgOffsetsBuf.destroy()}catch{}t.cullWgCap=u,t.wgCountsBuf=d.createBuffer({size:u*4,usage:Ji|ct}),t.wgOffsetsBuf=d.createBuffer({size:u*4,usage:Ji|ct}),t.cullBg=null,o&&(s=!0)}if(Math.max(64,r*16)>t.maxStorageBytes)return 0;if(!t.indirectBuf||r>t.indirectCap){const o=!!t.indirectBuf;let u=Math.max(64,t.indirectCap||64);for(;u<r;)u*=2;if(u*16>t.maxStorageBytes&&(u=Math.floor(t.maxStorageBytes/16)),u<r)return 0;if(t.indirectBuf)try{t.indirectBuf.destroy()}catch{}t.indirectCap=u,t.indirectBuf=d.createBuffer({size:u*16,usage:Ji|ro|ct}),t.cullBg=null,o&&(s=!0)}if(Math.max(t.cullUboStride,r*t.cullUboStride)>t.maxUboBufBytes)return 0;if(!t.cullUboBuf||r>t.cullUboCap){const o=!!t.cullUboBuf;let u=Math.max(64,t.cullUboCap||64);for(;u<r;)u*=2;if(u*t.cullUboStride>t.maxUboBufBytes&&(u=Math.floor(t.maxUboBufBytes/t.cullUboStride)),u<r)return 0;if(t.cullUboBuf)try{t.cullUboBuf.destroy()}catch{}t.cullUboCap=u,t.cullUboBuf=d.createBuffer({size:u*t.cullUboStride,usage:Ot|ct});const v=new Float32Array(u*t.cullUboFloats);t.cullUboCpu&&v.set(t.cullUboCpu),t.cullUboCpu=v,t.cullUboU32=new Uint32Array(v.buffer),t.cullBg=null,xr(t),o&&(s=!0)}return s?2:1}function Sa(){return t.cullBg||(t.cullBg=d.createBindGroup({layout:t.bglCullCs,entries:[{binding:0,resource:{buffer:t.cullUboBuf,offset:0,size:64}},{binding:1,resource:{buffer:t.instBuf}},{binding:2,resource:{buffer:t.wgCountsBuf}},{binding:3,resource:{buffer:t.wgOffsetsBuf}},{binding:4,resource:{buffer:t.indirectBuf}},{binding:5,resource:{buffer:t.cullIdxBuf}}]})),t.cullBg}function it(e,i,r,s,n,c,f,a,o,u,v,p,k,y=0,x=null,K=0,E=0,B=0,M=0,R=0,b=0,g=0,_=0,T=0){const h=i.blurCsCursor++,G=_s(i.blurCsCursor);if(G===0)return-1;G===2&&(i.grew=!0);const w=h*t.blurCsUboFloats,L=t.blurCsUboCpu,N=t.blurCsUboU32;N[w+0]=o>>>0,N[w+1]=u>>>0,N[w+2]=p>>>0,N[w+3]=k>>>0,L[w+4]=f,L[w+5]=a,L[w+6]=1/n,L[w+7]=1/c,L[w+8]=y,L[w+9]=K,L[w+10]=E,L[w+11]=T,L[w+12]=B,L[w+13]=M,L[w+14]=R,L[w+15]=b,L[w+16]=g,L[w+17]=_,L[w+18]=0,L[w+19]=0;const D=x||t.standView,X=Dr(nc,[t.blurCsUboBuf,s,D,v],()=>d.createBindGroup({layout:t.bglBlurCs,entries:[{binding:0,resource:{buffer:t.blurCsUboBuf,offset:0,size:80}},{binding:1,resource:s},{binding:2,resource:D},{binding:3,resource:hi},{binding:4,resource:v}]}));e.setPipeline(r),e.setBindGroup(0,X,[h*t.blurCsUboStride]);const ne=r===t.blurCsPipes.blurHv||r===t.blurCsPipes.blurHvWide||r===t.blurCsPipes.blurHvDual,F=T?p+2:p,P=T?k+2:k,C=ne?F+3>>2:F+15>>4,U=ne?P+63>>6:P+15>>4;return e.dispatchWorkgroups(Math.max(1,C),Math.max(1,U),1),1}function bs(e){if(e<=t.adUboCap)return 1;if(e*t.adUboStride>t.maxUboBufBytes)return 0;let r=t.adUboCap;for(;r<e;)r*=2;if(r*t.adUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.adUboStride)),r<e)return 0;try{t.adUboBuf.destroy()}catch{}t.adUboCap=r,t.adUboBuf=d.createBuffer({size:r*t.adUboStride,usage:Ot|ct});const s=new Float32Array(r*t.adUboFloats);return s.set(t.adUboCpu),t.adUboCpu=s,2}function Pc(e){if(e<=t.meshUboCap)return!0;if(e*t.meshUboStride>t.maxUboBufBytes)return!1;let r=t.meshUboCap;for(;r<e;)r*=2;if(r*t.meshUboStride>t.maxUboBufBytes&&(r=Math.floor(t.maxUboBufBytes/t.meshUboStride)),r<e)return!1;try{t.meshUboBuf.destroy()}catch{}t.meshUboCap=r,t.meshUboBuf=d.createBuffer({size:r*t.meshUboStride,usage:Ot|ct});const s=new Float32Array(r*t.meshUboFloats);return s.set(t.meshUboCpu),t.meshUboCpu=s,!0}function At(e,i,r,s=!1,n=!1,c=!1){br(e)||(c=!0);const f=rl(e,i,r,n,c);if(f>=0){const u=t.pipeArr[f];if(u)return u}const a=`${e}:${i}:${r}:${n?1:0}:${c?1:0}`,o=t.pipelines.get(a);if(o)return f>=0&&(t.pipeArr[f]=o),o;if(s)try{const u=c?vc():$;if(!u)return null;const v=d.createRenderPipeline(ll(e,i,r,n,u));return t.pipelines.set(a,v),f>=0&&(t.pipeArr[f]=v),v}catch{return null}return n?(l.firstFrameSubmitted&&Ze(e,i,r,!1,!0,c),At(e,i,r,!1,!1,c)):(Ze(e,i,r,!0,!1,c),null)}function hs(){return l.rendering||fr>=0||l.refFrameName!==null}function cl(e,i,r,s,n="premul"){if(r||hs())return At(e,i,n,r,s,!0);const c=f=>{t.glassFailed.has(`${e}:${i}:${n}:${f?1:0}:1`)||Ze(e,i,n,!1,f,!0,!0)};if(s){if(zt(e,i,n,!0,!0))return At(e,i,n,!1,!0,!0);l.firstFrameSubmitted&&c(!0)}return zt(e,i,n,!1,!0)?At(e,i,n,!1,!1,!0):(c(!1),null)}function ys(e){if(e&&e.glassMissing){for(const i of e.glassMissing)if(t.pipelines.has(i))return!0}return!1}function Tc(e){let i=null;if(e&&!e.destroyed&&e.glassMissing)for(const r of e.glassMissing){const s=t.pipelineJobs.get(r);s&&!s.finished&&!s.overdue&&(i||(i=[])).push(r)}return i}function Lc(){for(let e=0;e<Os;e++){const i=si[e];if(i&&(i.closed||i.closing))continue;const r=e===l.winActive?l.wgpuWin:i&&i.wgpuWin;if(r&&!r.destroyed&&(ys(r)||Tc(r)))return!0}return!1}function zc(e,i){const r=i*Y,s=Math.round(e[r+5]);let n=e[r+8],c=e[r+9],f=e[r+10],a=e[r+11];if(s===5){if(e[r+22]<-.5)return null}else{const u=Math.min(Math.max((a-.105)/.2,0),1),v=a<.46?0:(a-.404)/.596;if(Math.max(n,c,f)-Math.min(n,c,f)>.08)a=Math.max(a,.404);else if(.2126*n+.7152*c+.0722*f<.35){a=.41+.59*v;const p=v**1.5,k=34/255*(1-p);n=(k+n*p)/a,c=(k+c*p)/a,f=(k+f*p)/a}else{a=.525+.475*v**1.35;const p=253/255*(1-v);n=p+n*v,c=p+c*v,f=p+f*v}a*=u*u*(3-2*u)}if(a*=e[r+15],!(a>0))return null;const o=new Float32Array(e.subarray(r,r+Y));return o[5]=0,o[6]=0,o[7]=0,o[8]=n,o[9]=c,o[10]=f,o[11]=Math.min(a,1),o[12]=o[13]=o[14]=o[15]=0,o[36]>0||o[37]>0||o[38]>0||o[39]>0||(o[36]=o[37]=o[38]=o[39]=o[4]),o[20]=0,(s!==5||o[23]<0)&&(o[21]=o[22]=o[23]=0),o}function Fr(e,i){const r=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",s=t.gen;r&&(d.pushErrorScope("validation"),d.pushErrorScope("internal"));let n;try{n=d.createRenderPipeline(i)}catch(c){throw r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).catch(()=>{}),c}return r&&Promise.all([d.popErrorScope(),d.popErrorScope()]).then(c=>{if(l.stopped||t.lost||t.gen!==s||l.deviceGen!==s||l.activeBackendKind!=="webgpu")return;const f=c.find(Boolean);f&&(oe.log("invar webgpu sync pipeline scope error ("+e+"): "+(f.message||f)),li(0,()=>Xt("wgpu-sync-pipeline-error:"+e,!0)))},()=>{}),n}function ka(e="rgba8unorm"){let i=Hl.get(e);if(!i)try{const r=Zi();i=Fr("mip:"+e,{layout:Io,vertex:{module:r,entryPoint:"vs_mip"},fragment:{module:r,entryPoint:"fs_mip",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),Hl.set(e,i)}catch{return e!=="rgba8unorm"?ka("rgba8unorm"):null}return i}t.getMipPipeline=ka;function Mc(e,i){const r=`${e}:${i}`;let s=t.postPipes.get(r);if(!s){const n=Ht();s=Fr("post:"+r,{layout:ca,vertex:{module:n,entryPoint:"vs_post"},fragment:{module:n,entryPoint:"fs_post",constants:{POST_MODE:e},targets:[{format:i}]},primitive:{topology:"triangle-list"}}),t.postPipes.set(r,s)}return s}function ws(e){let i=t.adPipes.get(e);if(!i){const r=$t();i=Fr("ad:"+e,{layout:ua,vertex:{module:r,entryPoint:"vs_ad_quad"},fragment:{module:r,entryPoint:e,targets:[{format:"rgba8unorm"}]},primitive:{topology:"triangle-list"}}),t.adPipes.set(e,i)}return i}function Rc(e){let i=t.meshPipes.get(e);if(!i){const r=Ti();let s,n=15;e===0?s={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}:e===1?s={color:{srcFactor:"dst",dstFactor:"zero",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}:e===2?s={color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one",operation:"add"}}:(n=1<<e-3,s={color:{srcFactor:"one",dstFactor:"one",operation:"max"},alpha:{srcFactor:"one",dstFactor:"one",operation:"max"}}),i=Fr("mesh:"+e,{layout:fa,vertex:{module:r,entryPoint:"vs_mesh",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:r,entryPoint:"fs_mesh",targets:[{format:"rgba8unorm",blend:s,writeMask:n}]},primitive:{topology:"triangle-list"}}),t.meshPipes.set(e,i)}return i}function dt(e,i,r,s){const n=d.createTexture({size:[e,i,1],format:r,usage:s});return{tex:n,view:n.createView(),w:e,h:i,fmt:r}}function kr(e,i){if(i)if(e&&e.deferDestroy)e.deferDestroy.push(i);else try{i.destroy()}catch{}}function Ri(e,i){if(!e||!e.deferDestroy||!e.deferDestroy.length)return;const r=e.deferDestroy;if(e.deferDestroy=[],i&&typeof me.onSubmittedWorkDone=="function")me.onSubmittedWorkDone().then(()=>{for(const s of r)try{s.destroy()}catch{}},()=>{});else for(const s of r)try{s.destroy()}catch{}}function Uc(e,i,r,s,n,c=null){e.lvSets||(e.lvSets=new Map);const f=s+":"+n;let a=e.lvSets.get(f);if(!a||a.w<i||a.h<r){const o=Math.max(a?a.w:0,i),u=Math.max(a?a.h:0,r);if(a){if(a.lv)for(const R of a.lv)R&&R.tex&&kr(c,R.tex);if(a.lvTmp)for(const R of a.lvTmp)R&&R.tex&&kr(c,R.tex)}const v=R=>ot|st|(R==="rgba8unorm"?$r:0)|Ft|Lt,p=v(s),k=v(n),y=o+1>>1,x=u+1>>1,K=y+1>>1,E=x+1>>1,B=K+1>>1,M=E+1>>1;a={lv:[dt(o,u,s,p),dt(y,x,n,k),dt(K,E,n,k),dt(B,M,n,k),dt(o,u,n,k)],lvTmp:[null,dt(y,x,n,k),dt(K,E,n,k),dt(B,M,n,k)],w:o,h:u},e.lvSets.set(f,a)}e.lv=a.lv,e.lvTmp=a.lvTmp,e.lvW=a.w,e.lvH=a.h}function Ca(e,i,r,s=null){if(e.lensLv&&e.lensW>=i&&e.lensH>=r)return;const n=Math.max(e.lensW||0,i),c=Math.max(e.lensH||0,r);if(e.lensLv)for(const p of e.lensLv)p&&p.tex&&kr(s,p.tex);const f=ot|st|$r|Ft,a=n+1>>1,o=c+1>>1,u=a+1>>1,v=o+1>>1;e.lensLv=[dt(n,c,"rgba8unorm",f),dt(a,o,"rgba8unorm",f),dt(u,v,"rgba8unorm",f),dt(n,c,"rgba8unorm",f)],e.lensW=n,e.lensH=c}function Dc(e,i,r,s,n=null){e.blTex||(e.blTex=[null,null,null,null]);const c=e.blTex[i];if(c&&c.w===r&&c.h===s)return c;c&&c.tex&&kr(n,c.tex);const f=ot|st|Ft|Lt;return e.blTex[i]=dt(r,s,"rgba8unorm",f),e.blTex[i]}function Pa(e,i,r,s=null){if(e.blPy&&e.blPyW>=i&&e.blPyH>=r)return;e.blPyCache=null;const n=Math.max(e.blPyW||0,i),c=Math.max(e.blPyH||0,r);if(e.blPy)for(const y of e.blPy)y&&y.tex&&kr(s,y.tex);const f=ot|st|$r|Ft|Lt,a=n+1>>1,o=c+1>>1,u=a+1>>1,v=o+1>>1,p=u+1>>1,k=v+1>>1;e.blPy=[dt(n,c,"rgba8unorm",f),dt(a,o,"rgba8unorm",f),dt(u,v,"rgba8unorm",f),dt(p,k,"rgba8unorm",f),dt(n,c,"rgba8unorm",f)],e.blPyW=n,e.blPyH=c}function Ta(e){return e.glassSlots||(e.glassSlots=Array.from({length:Br},()=>({tex:null,view:null,fmt:"",bw:0,bh:0,gamutP3:0,valid:!1,lastFrame:0,px0:0,pb0:0,w:0,h:0,k:0,sg:0,sp:0,contained:!1,progressive:!1,dualScale:!1,dualW:0,dualWsp:0,through:!1,key:null,under:null,underN:0,picked:0,refs:null,edge:null,fade:null,fadex:null,visX:0,visY:0,visW:0,visH:0}))),e.glassSlots}function La(e){if(!e.adTex){const i=ot|st|Ft|Lt;e.adTex=[dt(ri,1,"rgba8unorm",i),dt(ri,1,"rgba8unorm",i)],e.adCur=0}if(e.adPeakTex||(e.adPeakTex=dt(hl,ri,"rgba8unorm",ot|st)),!e.veilTex){const i=ot|st|Ft|Lt;e.veilTex=[dt(Ei,1,"rgba8unorm",i),dt(Ei,1,"rgba8unorm",i)],e.veilCur=0}}function za(e,i){const r=i.k>0?.55:.3;return i.dualScale&&i.sg<=r?i.k>0?e.lvTmp[i.k]:e.lv[4]:i.progressive||i.contained&&i.k===0?e.lv[4]:e.lv[i.k]}function Ac(e,i,r,s){const[n,c]=Ks(e),f=e.progressive?0:e.k,a=1<<f,o=Xi(),u=e.top-(e.pb0+e.h);for(let v=0;v<4;v++)xi[v]=e.gb[v];if(Hs.set(e.shape),Ys.set(e.rad),l.gn=e.n,l.gthrough=e.through?1:0,et[0]=o/a/r,et[1]=o/a/s,et[2]=-e.px0/a/r,et[3]=-u/a/s,e.progressive){const v=e.h-(e.visY+e.visH);Ke[0]=(e.visX+.5)/r,Ke[1]=(v+.5)/s,Ke[2]=(e.visX+e.visW-.5)/r,Ke[3]=(v+e.visH-.5)/s}else Ke[0]=.5/r,Ke[1]=.5/s,Ke[2]=(n[f]-.5)/r,Ke[3]=(c[f]-.5)/s;return i}function Ma(e,i,r,s){const n=Ta(e),c=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;for(let f=0;f<Br;f++){const a=n[f];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let u=0;u<r.length;u++)if(a.key[u]!==r[u]){o=!1;break}if(!(!o||!Un(a.grab,i))&&Yn(a.under,a.refs,s))return a}for(let f=0;f<Br;f++){const a=n[f];if(!a.valid||!a.tex||a.gamutP3!==c||a.underN!==l.underNowN||a.picked!==l.underPicked||!a.key||a.key.length!==r.length)continue;let o=!0;for(let v=0;v<r.length;v++)if(a.key[v]!==r[v]){o=!1;break}if(!o)continue;const u=Gn(a,i,s,r[2]);if(u&&Hn(a.under,a.refs,s,u[0],u[1],i,a.grab,r[2],r[0],r[1]))return a}return null}function Gc(e,i,r,s,n,c=null){const f=Ta(i),a=za(i,r);let o=-1,u=1/0,v=-1,p=1/0;for(let M=0;M<Br;M++){if(n&&n.has(M)||ur.has(f[M]))continue;const R=f[M];if(!R.valid){o=M;break}R.lastFrame<u&&(u=R.lastFrame,o=M),R.tex&&R.bw===a.w&&R.bh===a.h&&R.fmt===a.fmt&&R.lastFrame<p&&(p=R.lastFrame,v=M)}o>=0&&f[o].valid&&v>=0&&(p===u||p<s-1)&&(o=v),o<0&&(o=0);const k=f[o],y=k.tex,x=k.view,K=k.bw,E=k.bh,B=k.fmt;if(k.tex=a.tex,k.view=a.view,k.bw=a.w,k.bh=a.h,k.fmt=a.fmt,k.valid=!1,k.refs=null,k.lastFrame=s,y&&K===a.w&&E===a.h&&B===a.fmt)a.tex=y,a.view=x;else{y&&kr(c,y);const M=ot|st|(a.fmt==="rgba8unorm"?$r:0)|Ft|Lt,R=d.createTexture({size:[a.w,a.h,1],format:a.fmt,usage:M});a.tex=R,a.view=R.createView()}return{slot:k,idx:o}}function qc(e,i,r,s){(!e.under||e.under.length<l.underNowN||e.under.length>Math.max(l.underNowN*4,Y*64))&&(e.under=new Float32Array(Math.max(l.underNowN,Y)));const n=e.under;let c=null,f=0;for(let o=0;o<l.underPicked;o++){const u=l.underIdx[o]*Y,v=l.f32[u+20];if(v<0){const p=Is.get(v);if(!p||v===l.f32[s*Y+20])return;(c??=[])[o]=p}for(let p=0;p<Y;p++)n[f+p]=l.f32[u+p];f+=Y}for(let o=0;o<l.underRowsN;o+=2){const u=l.underRows[o]*Y,v=l.underRows[o+1]*Y;n.set(l.f32.subarray(u,v),f),f+=v-u}e.underN=l.underNowN,e.picked=l.underPicked,e.key=r.slice(),e.grab={...i,shape:i.shape.slice(0,i.n*4),rad:i.rad.slice(0,i.n*4),edge:i.edge?i.edge.slice():null};const a=s*Y;e.gx=l.f32[a],e.gy=l.f32[a+1],e.gw=l.f32[a+2],e.gh=l.f32[a+3],e.gkind=l.f32[a+5],e.refs=c,e.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,e.valid=!0}function qe(e,i,r,s,n,c,f,a,o,u,v,p,k=!1,y=null,x=null,K=null,E=null,B=null){const M=i.postCursor++,R=vs(i.postCursor);if(R===0)return-1;R===2&&(i.grew=!0);const b=M*t.postUboFloats,g=t.postUboCpu;if(g[b+0]=1/r.w,g[b+1]=1/r.h,g[b+2]=o,g[b+3]=u,g[b+4]=(s-.5)/r.w,g[b+5]=(n-.5)/r.h,g[b+6]=v,g[b+7]=p,y){const L=Math.min(36,y.length);for(let N=0;N<L;N++)g[b+8+N]=y[N];for(let N=L;N<36;N++)g[b+8+N]=0}else g.fill(0,b+8,b+44);const _=x?x.view:t.standView,T=K?K.view:t.standView,h=E?E.view:t.standView,G=Dr(lc,[t.postUboBuf,r.view,_,T,h],()=>d.createBindGroup({layout:Vl,entries:[{binding:0,resource:{buffer:t.postUboBuf,offset:0,size:176}},{binding:1,resource:r.view},{binding:2,resource:_},{binding:3,resource:T},{binding:4,resource:h},{binding:5,resource:hi}]})),w=e.beginRenderPass({colorAttachments:[{view:c.view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});return w.setViewport(0,0,f,a,0,1),B?w.setScissorRect(B[0],B[1],B[2],B[3]):w.setScissorRect(0,0,f,a),w.setPipeline(Mc(o,c.fmt)),w.setBindGroup(0,G,[M*t.postUboStride]),w.draw(3,1,0,0),w.end(),1}function Fc(e,i,r,s,n,c,f,a,o=!1){const u=a.w,v=a.h,p=a.k,k=a.contained,y=a.top-(a.pb0+v),x=oe.env("INVAR_WEB_BLUR_FUSED")!=="0"&&oe.env("INVAR_BLUR_FUSED")!=="0",K=!a.through&&gs(o),E=K?t.blurCsPipes:null,B=K&&!k&&!a.progressive&&(p>=1||(a.dualScale||a.sg>.3)&&er(a.sg)),M=a.through?n:"rgba8unorm",R=a.through&&!a.progressive?"rgb10a2unorm":"rgba8unorm";if(Uc(r,u,v,M,R,i),!B&&ol(e,i,s,r.lv[0].view,r.lv[0].fmt,u,v,a.px0,y)<0)return-1;const[b,g]=Ks(a),_=r.lv,T=r.lvTmp;let h=null;const G=()=>(h||(h=e.beginComputePass()),h),w=()=>{h&&(h.end(),h=null)};if(a.dualScale){const X=(a.dualWsp>0?a.dualWsp:14)*Xi()/8,ne=.75*(1-1/64)/3+1/6,F=Math.sqrt(Math.max(X*X-ne,0)),P=K&&er(F);if(K){const z=G();if(B){if(it(z,i,E.down2,s,c,f,a.px0,y,u,v,_[1].view,b[1],g[1])<0)return w(),-1}else if(it(z,i,E.down2,_[0].view,_[0].w,_[0].h,0,0,b[0],g[0],_[1].view,b[1],g[1])<0)return w(),-1;const A=F>.3&&P?T[3]:_[3];if(p===1&&F>=Kr&&x){if(it(z,i,E.down4,_[1].view,_[1].w,_[1].h,0,0,b[1],g[1],A.view,b[3],g[3])<0)return w(),-1}else if(it(z,i,E.down2,_[1].view,_[1].w,_[1].h,0,0,b[1],g[1],_[2].view,b[2],g[2])<0||it(z,i,E.down2,_[2].view,_[2].w,_[2].h,0,0,b[2],g[2],A.view,b[3],g[3])<0)return w(),-1;if(F>.3){if(P){if(it(z,i,E.blurHvWide,T[3].view,T[3].w,T[3].h,0,0,b[3],g[3],_[3].view,b[3],g[3],F)<0)return w(),-1}else if(w(),qe(e,i,_[3],b[3],g[3],T[3],b[3],g[3],6,F,1,0)<0||qe(e,i,T[3],b[3],g[3],_[3],b[3],g[3],6,F,0,1)<0)return-1}}else{if(qe(e,i,_[0],b[0],g[0],_[1],b[1],g[1],1,0,0,0)<0)return-1;if(p===1&&F>=Kr&&x){if(qe(e,i,_[1],b[1],g[1],_[3],b[3],g[3],8,0,0,0)<0)return-1}else for(let z=2;z<=3;z++)if(qe(e,i,_[z-1],b[z-1],g[z-1],_[z],b[z],g[z],1,0,0,0)<0)return-1;if(F>.3&&(qe(e,i,_[3],b[3],g[3],T[3],b[3],g[3],6,F,1,0)<0||qe(e,i,T[3],b[3],g[3],_[3],b[3],g[3],6,F,0,1)<0))return-1}const C=1<<3-p,U=_[3].w,V=_[3].h,re=(b[3]-.5)/U,J=(g[3]-.5)/V,Q=1-a.dualW,H=p>0?.277:0,O=1/(C*U),j=1/(C*V),xe=1/U,se=1/V,ue=p>0?.55:.3,q=p>0?T[p]:_[4];if(a.sg>ue)if(K&&er(a.sg)){const z=G();if(B&&p===0){if(it(z,i,E.blurHvDual,s,c,f,a.px0,y,u,v,_[0].view,b[0],g[0],a.sg,_[3].view,Q,H,O,j,xe,se,re,J)<0)return w(),-1}else{if(it(z,i,E.blurHvDual,_[p].view,_[p].w,_[p].h,0,0,b[p],g[p],q.view,b[p],g[p],a.sg,_[3].view,Q,H,O,j,xe,se,re,J)<0)return w(),-1;if(p>0){const A=_[p];_[p]=T[p],T[p]=A}else{const A=_[0];_[0]=_[4],_[4]=A}}w()}else{w();const z=Hi;if(z.fill(0),z[16]=re,z[17]=J,z[18]=Q,z[19]=H,z[20]=O,z[21]=j,z[22]=xe,z[23]=se,qe(e,i,_[p],b[p],g[p],q,b[p],g[p],2,a.sg,1,0)<0||qe(e,i,q,b[p],g[p],_[p],b[p],g[p],5,a.sg,0,1,!1,z,null,null,_[3])<0)return-1}else if(K){const z=G(),A=B&&p===0?s:_[p].view,ie=B&&p===0?c:_[p].w,Le=B&&p===0?f:_[p].h,$e=B&&p===0?a.px0:0,Se=B&&p===0?y:0;if(it(z,i,E.blurHvDual,A,ie,Le,$e,Se,b[p],g[p],q.view,b[p],g[p],0,_[3].view,Q,H,O,j,xe,se,re,J)<0)return w(),-1;w()}else{w();const z=Hi;if(z.fill(0),z[16]=re,z[17]=J,z[18]=Q,z[19]=H,z[20]=O,z[21]=j,z[22]=xe,z[23]=se,qe(e,i,_[p],b[p],g[p],q,b[p],g[p],5,0,0,0,!1,z,null,null,_[3])<0)return-1}return 1}if(a.progressive){if(k){const P=Xi(),C=Hi;if(C.set(a.edge),C[0]=a.px0/P,C[1]=y/P,C[2]=1/P,C[3]=1/P,qe(e,i,_[0],u,v,_[4],u,v,3,0,0,0,!1,C)<0||ol(e,i,_[4].view,_[0].view,_[0].fmt,u,v,0,0)<0)return-1}let D=0;for(let P=1;P<=p;P++){const C=Nn(a.sp,P,p),U=D+.75*(1<<2*P-2),V=Math.max(C*C-U,0),re=Math.sqrt(V)/(1<<P),J=T[P];if(K&&(re<=.3||er(re))){const Q=G();if(re>.3){if(it(Q,i,E.down2,_[P-1].view,_[P-1].w,_[P-1].h,0,0,b[P-1],g[P-1],J.view,b[P],g[P])<0||it(Q,i,E.blurHv,J.view,J.w,J.h,0,0,b[P],g[P],_[P].view,b[P],g[P],re)<0)return w(),-1}else if(it(Q,i,E.down2,_[P-1].view,_[P-1].w,_[P-1].h,0,0,b[P-1],g[P-1],_[P].view,b[P],g[P])<0)return w(),-1}else{w();const Q=b[P]*g[P]<=gn;if(x&&re>.3&&(Q?re<=xn:re<=bn)){if(qe(e,i,_[P-1],b[P-1],g[P-1],J,b[P],g[P],1,0,0,0)<0||(Cn(re,!Q,Hi),qe(e,i,J,b[P],g[P],_[P],b[P],g[P],7,re,0,0,!1,Hi)<0))return-1}else if(qe(e,i,_[P-1],b[P-1],g[P-1],_[P],b[P],g[P],1,0,0,0)<0||re>.3&&(qe(e,i,_[P],b[P],g[P],J,b[P],g[P],2,re,1,0)<0||qe(e,i,J,b[P],g[P],_[P],b[P],g[P],2,re,0,1)<0))return-1}D=Math.max(U,C*C)}w();const X=Xi(),ne=Hi;ne.fill(0),ne[0]=a.px0/X,ne[1]=y/X,ne[2]=1/X,ne[3]=1/X;for(let P=0;P<4;P++)ne[4+P]=a.fade[P],ne[8+P]=a.fadex[P];ne[12]=a.sp,ne[13]=p;for(let P=0;P<4;P++){const C=1<<P,U=_[P].w,V=_[P].h;ne[16+P*4+0]=1/(C*U),ne[16+P*4+1]=1/(C*V),ne[16+P*4+2]=(b[P]-.5)/U,ne[16+P*4+3]=(g[P]-.5)/V}const F=a.h-(a.visY+a.visH);return qe(e,i,_[0],u,v,_[4],u,v,4,0,0,0,!1,ne,_[1],_[2],_[3],[a.visX,F,a.visW,a.visH])<0?-1:1}if(k){const D=Xi(),X=Hi;if(X.set(a.edge),X[0]=a.px0/D,X[1]=y/D,X[2]=1/D,X[3]=1/D,qe(e,i,_[0],u,v,_[4],u,v,3,0,0,0,!1,X)<0)return-1}const L=a.sg>.3,N=L&&K&&er(a.sg);if(K&&(p>=1||N)){const D=G();if(p>=2&&!k&&L&&(p>=3||a.sg>=Kr)&&x){const X=p===2&&N?T[2]:_[2];if(B){if(it(D,i,E.down4,s,c,f,a.px0,y,u,v,X.view,b[2],g[2])<0)return w(),-1}else if(it(D,i,E.down4,_[0].view,_[0].w,_[0].h,0,0,b[0],g[0],X.view,b[2],g[2])<0)return w(),-1;for(let ne=3;ne<=p;ne++){const F=ne===p&&N?T[ne]:_[ne];if(it(D,i,E.down2,_[ne-1].view,_[ne-1].w,_[ne-1].h,0,0,b[ne-1],g[ne-1],F.view,b[ne],g[ne])<0)return w(),-1}}else for(let X=1;X<=p;X++){const ne=X===p&&N?T[X]:_[X];if(X===1&&B){if(it(D,i,E.down2,s,c,f,a.px0,y,u,v,ne.view,b[1],g[1])<0)return w(),-1}else{const F=X===1&&k?_[4]:_[X-1];if(it(D,i,E.down2,F.view,F.w,F.h,0,0,b[X-1],g[X-1],ne.view,b[X],g[X])<0)return w(),-1}}if(N){if(p===0)if(B){if(it(D,i,E.blurHv,s,c,f,a.px0,y,u,v,_[0].view,b[0],g[0],a.sg)<0)return w(),-1}else{if(it(D,i,E.blurHv,_[4].view,_[4].w,_[4].h,0,0,b[0],g[0],_[0].view,b[0],g[0],a.sg)<0)return w(),-1;const X=_[4];_[4]=_[0],_[0]=X}else if(it(D,i,E.blurHv,T[p].view,T[p].w,T[p].h,0,0,b[p],g[p],_[p].view,b[p],g[p],a.sg)<0)return w(),-1;return w(),1}w()}else if(p>=2&&!k&&L&&(p>=3||a.sg>=Kr)&&x){if(qe(e,i,_[0],b[0],g[0],_[2],b[2],g[2],8,0,0,0)<0)return-1;for(let D=3;D<=p;D++)if(qe(e,i,_[D-1],b[D-1],g[D-1],_[D],b[D],g[D],1,0,0,0)<0)return-1}else for(let D=1;D<=p;D++)if(qe(e,i,D===1&&k?_[4]:_[D-1],b[D-1],g[D-1],_[D],b[D],g[D],1,0,0,0)<0)return-1;if(L){const D=za(r,a),X=k&&p===0?_[0]:p>0?T[p]:_[4];if(qe(e,i,D,b[p],g[p],X,b[p],g[p],2,a.sg,1,0)<0||qe(e,i,X,b[p],g[p],D,b[p],g[p],2,a.sg,0,1)<0)return-1}return 1}function Ss(e,i,r,s,n,c,f,a,o,u){const v=i.adCursor++,p=bs(i.adCursor);if(p===0)return-1;p===2&&(i.grew=!0);const k=v*t.adUboFloats,y=t.adUboCpu;y[k+0]=et[0],y[k+1]=et[1],y[k+2]=et[2],y[k+3]=et[3],y[k+4]=Ke[0],y[k+5]=Ke[1],y[k+6]=Ke[2],y[k+7]=Ke[3],y[k+8]=a[0],y[k+9]=a[1],y[k+10]=a[2],y[k+11]=a[3],y[k+12]=o[0],y[k+13]=o[1],y[k+14]=o[2],y[k+15]=o[3],y[k+16]=u[0],y[k+17]=u[1],y[k+18]=u[2],y[k+19]=u[3];const x=n||t.standView,K=c||t.standView,E=f||t.standView,B=Dr(sc,[t.adUboBuf,x,K,E],()=>d.createBindGroup({layout:Kl,entries:[{binding:0,resource:{buffer:t.adUboBuf,offset:0,size:80}},{binding:1,resource:x},{binding:2,resource:K},{binding:3,resource:E},{binding:4,resource:hi}]}));return e.setScissorRect(s[0],s[1],s[2],s[3]),e.setBindGroup(0,B,[v*t.adUboStride]),e.draw(3,1,0,0),1}function Oc(e,i,r,s,n,c){if(!n.length||!s)return 1;La(r);const f=r.adCur,a=1-f,o=n.some(v=>v.isDark>0);if(o){const v=e.beginRenderPass({colorAttachments:[{view:r.adPeakTex.view,loadOp:"load",storeOp:"store"}]});v.setViewport(0,0,hl,ri,0,1),v.setPipeline(ws("fs_ad_peak"));for(const p of n)if(!(p.isDark<=0)&&Ss(v,i,"fs_ad_peak",[0,p.sid,hl,1],s,null,null,[p.cx,p.cy,p.hx,p.hy],[0,0,0,0],[0,0,0,0])<0)return v.end(),-1;v.end()}e.copyTextureToTexture({texture:r.adTex[f].tex},{texture:r.adTex[a].tex},[ri,1,1]);const u=e.beginRenderPass({colorAttachments:[{view:r.adTex[a].view,loadOp:"load",storeOp:"store"}]});u.setViewport(0,0,ri,1,0,1),u.setPipeline(ws("fs_ad"));for(const v of n)if(Ss(u,i,"fs_ad",[v.sid,0,1,1],s,r.adTex[f].view,o?r.adPeakTex.view:null,[v.cx,v.cy,v.hx,v.hy],[v.isDark>0?v.isDark+v.tintA:-v.tintA,v.isNew+(v.through?2:0)+(v.isInverting?4:0),c,v.sid],[0,0,0,0])<0)return u.end(),-1;return u.end(),r.adCur=a,1}function Ec(e,i,r,s,n,c,f,a,o,u,v=null,p=null){if(l.adMode<=0||!s)return 1;const k=l.f32[n*Y+20];let y=null,x=0,K=0,E=!1;for(let B=c;B<f;B++){const M=B*Y,R=Math.round(l.f32[M+5]);if((R===5||R===6)&&l.f32[M+20]<0&&l.f32[M+20]!==k){if(!v)break;E=!0;continue}if(R!==7||l.f32[M+23]>=0||l.f32[M+6]>=0)continue;const b=v?v[B]:0;if(E?b!==(k|0):b<0)continue;const g=Math.round(-l.f32[M+6])-1;if(g<0||g>=Ei)continue;const _=l.veil.slots[g];if(_.updated===u)continue;y||(p&&p(),La(r),x=r.veilCur,K=1-x,e.copyTextureToTexture({texture:r.veilTex[x].tex},{texture:r.veilTex[K].tex},[Ei,1,1]),y=e.beginRenderPass({colorAttachments:[{view:r.veilTex[K].view,loadOp:"load",storeOp:"store"}]}),y.setViewport(0,0,Ei,1,0,1),y.setPipeline(ws("fs_veil")));const[T,h,G,w]=kn(l.f32,M);if(Ss(y,i,"fs_veil",[g,0,1,1],s,r.veilTex[x].view,null,[T,h,G,w],[_.isNew?1:0,o,g,yn],[l.f32[M+8],l.f32[M+9],l.f32[M+10],1])<0)return y.end(),-1;_.isNew?_.settleLeft=0:a?_.settleLeft=hn:_.settleLeft=Math.max(_.settleLeft-o,0),_.isNew=!1,_.updated=u,_.cx=T,_.cy=h,_.hx=G,_.hy=w}return y&&(y.end(),r.veilCur=K),1}function Ra(e,i,r,s,n,c,f,a,o,u,v,p,k,y,x,K=1,E=!1,B=!0,M=null,R=!1,b=!1,g=!1,_=!1,T=null,h=null,G=!0,w=!1){const L=(l.fastRectOn?Mi("rect",c,E):null)||At(0,c,"premul",E);if(!L)return 0;const N=tl(),D=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,X=(ae,_e)=>{let fe=D;if(ae>0&&_e){let Qe;if(ae<=lt)Qe=_e.gamutP3?1:0;else if(_e.gamutP3!==void 0)Qe=_e.gamutP3?1:0;else return fe;Qe&&!D?fe|=2:!Qe&&D&&(fe|=4)}return fe},ne=(ae,_e,fe,Qe,at,vt,Xe=0,bt=D)=>{const yt=i.uboCursor++,Ae=t.uboBuf;if(!ls(i.uboCursor))return-1;t.uboBuf!==Ae&&(i.grew=!0);const ve=yt*t.uboFloats,pe=t.uboCpu,Ce=t.uboI32;if(pe[ve+0]=ae,pe[ve+1]=_e,pe[ve+2]=fe,Ce[ve+3]=Qe|0,pe[ve+4]=at,pe[ve+5]=vt,pe[ve+6]=Math.cos(l.glassLightAngle),pe[ve+7]=Math.sin(l.glassLightAngle),pe[ve+8]=xi[0],pe[ve+9]=xi[1],pe[ve+10]=xi[2],pe[ve+11]=xi[3],pe[ve+12]=et[0],pe[ve+13]=et[1],pe[ve+14]=et[2],pe[ve+15]=et[3],pe[ve+16]=Ke[0],pe[ve+17]=Ke[1],pe[ve+18]=Ke[2],pe[ve+19]=Ke[3],pe[ve+20]=l.gthrough,pe[ve+21]=C!==n?1:0,pe[ve+22]=bt,pe[ve+23]=0,Ce[ve+24]=l.gn|0,Ce[ve+25]=l.gadN|0,Ce[ve+26]=l.adCurMask|0,Ce[ve+27]=Xe|0,l.gn>0){const ee=Math.min(l.gn,8)*4;for(let _t=0;_t<ee;_t++)pe[ve+28+_t]=Hs[_t],pe[ve+60+_t]=Ys[_t]}if(l.gadN>0){const ee=Math.min(l.gadN,16)*4;for(let _t=0;_t<ee;_t++)pe[ve+92+_t]=zn[_t]}return yt};let F=null,P=s,C=n,U=c,V=[0,0,f,a],re=null,J=null,Q=null,H=null,O=null,j=null,xe=-1,se=-1,ue=-1,q=-1,z=!0;const A=()=>{J&&(J.end(),J=null,Q=null,H=null,O=null,j=null,xe=-1,se=-1,ue=-1,q=-1,z=!0)},ie=(ae,_e=null)=>{A();const fe={view:C,loadOp:ae,storeOp:"store"};ae==="clear"&&(fe.clearValue=_e||{r:0,g:0,b:0,a:0}),J=e.beginRenderPass({colorAttachments:[fe]}),J.setViewport(0,0,f,a,0,1),J.setScissorRect(V[0],V[1],V[2],V[3]),j=Qr()},Le=()=>{J||ie("load")},$e=()=>ya(r,re),Se=(ae,_e,fe,Qe=null,at=0,vt=D)=>{Le();let Xe=xe,bt=!1;if(z||Xe<0||fe!==se||at!==ue||vt!==q){if(Xe=ne(f/o,a/o,o,fe,0,0,at,vt),Xe<0)return-1;xe=Xe,se=fe,ue=at,q=vt,z=!1,bt=!0}const yt=Qr();yt!==j&&(i.grew=!0,j=yt,bt=!0),ae!==Q&&(J.setPipeline(ae),Q=ae),bt&&J.setBindGroup(0,j,[Xe*t.uboStride]);const Ae=_e||t.standView;Ae!==H&&(J.setBindGroup(1,rs(Ae)),H=Ae);const ve=Qe||$e();return ve!==O&&(J.setBindGroup(2,ve),O=ve),1},Me=(ae,_e,fe,Qe,at,vt=null,Xe=D)=>Se(ae,_e,fe,vt,0,Xe)<0?-1:(J.draw(6,at,0,Qe),1),We=(ae,_e,fe,Qe,at,vt=!1)=>{const Xe=mo.has(ae),bt=Xe?cl(ae,U,E,_e,"premul"):At(ae,U,"premul",E,_e,!0),yt=vt?Xe?cl(ae,U,E,_e,"destout"):At(ae,U,"destout",E,_e,!0):null;if(bt&&(!vt||yt)){if(!vt)return Me(bt,t.standView,1,fe,Qe);const Ce=l.gthrough;try{for(let ee=fe;ee<fe+Qe;ee++)if(l.gthrough=2,z=!0,Me(yt,t.standView,1,ee,1)<0||(l.gthrough=Ce,z=!0,Me(bt,t.standView,1,ee,1)<0))return-1}finally{l.gthrough!==Ce&&(l.gthrough=Ce,z=!0)}return 1}if(!Xe||E||hs())return 0;i.glassMissing||(i.glassMissing=new Set),bt||(i.glassMissing.add(`${ae}:${U}:premul:0:1`),_e&&i.glassMissing.add(`${ae}:${U}:premul:1:1`)),vt&&!yt&&(i.glassMissing.add(`${ae}:${U}:destout:0:1`),_e&&i.glassMissing.add(`${ae}:${U}:destout:1:1`));const Ae=v+1+i.compInsts.length;for(let Ce=fe;Ce<at;Ce++){const ee=zc(u,Ce);ee&&i.compInsts.push(ee)}const ve=v+1+i.compInsts.length-Ae;if(ve===0)return 1;const pe=At(0,U,"premul");return pe?Me(pe,t.standView,1,Ae,ve):0},xt=(ae,_e,fe,Qe,at)=>{const vt=V[0],Xe=V[1],bt=V[0]+V[2],yt=V[1]+V[3];let Ae=null,ve=!1,pe=Qe;for(let Ce=Qe;Ce<at;Ce++){const ee=Ce*Y,_t=Math.round(u[ee+5]);if(_t!==2&&!(_t===0&&Bi(u,ee,o,N))||_t===0&&u[ee+11]>0&&u[ee+6]<=0&&(ve||(ve=!0,Ae=Mi("flat",U,E)),!Ae))continue;const Fe=zr(Ce,v,o,vt,Xe,bt,yt,gi,N);if(!(Fe<0)){if(Ce>pe&&Me(ae,_e,fe,pe,Ce-pe)<0)return-1;if(Fe>0){let ut=null;for(let gt=0;gt<Fe;gt++){const ei=gt*5,Gi=gi[ei],ir=gi[ei+1],rr=gi[ei+2]-Gi,wi=gi[ei+3]-ir;if(rr>0&&wi>0){const wt=gi[ei+4]===1&&Ae?Ae:ae;if(wt!==ut){if(Se(wt,_e,fe)<0)return-1;ut=wt}J.setScissorRect(Gi,ir,rr,wi),J.draw(6,1,0,Ce)}}J.setScissorRect(V[0],V[1],V[2],V[3])}pe=Ce+1}}return at>pe&&Me(ae,_e,fe,pe,at-pe)<0?-1:1},ci=++l.glassSlotsClock,tr=(ae,_e)=>{Is.clear(),P=s,C=n,U=c,V=ae?[ae[0],ae[1],ae[2],ae[3]]:[0,0,f,a],l.cutOn=!!ae,ae&&(nt[0]=ae[0],nt[1]=a-(ae[1]+ae[3]),nt[2]=ae[2],nt[3]=ae[3]);const fe=2/(o>0?o:1),Qe=ae?[ae[0]/o-fe,ae[1]/o-fe,(ae[0]+ae[2])/o+fe,(ae[1]+ae[3])/o+fe]:null;re=null,et.fill(0),Ke.fill(0),xi.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,yl(),z=!0;const at=_e?{clearR:p,clearG:k,clearB:y,start:0,usedOpaqueFillClear:!1}:ss(u,v,f,a,o,p,k,y,K);if(_e){if(J?J.setScissorRect(V[0],V[1],V[2],V[3]):ie("load"),Me(L,t.standView,1,v,1,t.standOptBg)<0)return A(),-1}else ie("clear",{r:at.clearR,g:at.clearG,b:at.clearB,a:K});if(v===0)return 1;let vt=v;for(;vt>0&&Math.round(u[(vt-1)*Y+5])===12;)vt--;B&&!l.donorPlanReady&&kl(v,f/o,a/o,o);const Xe=B&&v>0?l.donorOfBuf:null,bt=new Map,yt=new Set,Ae=[];let ve=0,pe=0,Ce=!1,ee=at.start;const _t=!!(T&&h&&!E&&!B&&!R&&!b&&!_&&h.format===c&&h.sc===o&&h.minFlat===N);let ui=0;for(;ee<v;){const Fe=u[ee*Y+20]|0,ut=Math.round(u[ee*Y+5]);if(ut===12){ee++;continue}if(Ll(ut)&&(pe=0),ut===14){if(Ae.length>=Ds){ve++,ee++;continue}const W=ee*Y,le=Math.abs(u[W+7]),he=le<=0&&u[W+6]>.5;if(he&&ee+1<v&&Math.round(u[W+Y+5])===15){ee+=2;continue}const[Z,Ge,ce,ye]=Dn(u,W,le,o,f,a),ke=ce-Z,Ue=ye-Ge,Pe=a-(Ge+Ue);if(ke<=0||Ue<=0||!he&&le<=0){Ae.push({px0:Z,py0:Ge,pb0:Pe,w:ke,h:Ue,sigma:he?-1:le,active:!1}),ee++;continue}if(ae&&Ae.length===0&&(ce+2<=ae[0]||Z>=ae[0]+ae[2]+2||ye+2<=ae[1]||Ge>=ae[1]+ae[3]+2)){const Vt=ha(u,ee,v,!0);if(Vt>=0){!he&&(!r.blPy||ke>r.blPyW||Ue>r.blPyH)&&Pa(r,ke,Ue,i),ee=Vt+1;continue}}const je=Ae.length,Oe={px0:Z,py0:Ge,pb0:Pe,w:ke,h:Ue,sigma:he?-1:le,active:!0};if(G&&!je&&!he&&le>0&&Number.isFinite(le)&&ke>0&&Ue>0){const Vt=ha(u,ee,v);if(Oe.bits=En(ee,Vt),Oe.bits&&fc(r,Oe,f,a,o)){Oe.cachedLevel=r.blPyCache.k,Ae.push(Oe),ee=Vt;continue}}const He=Dc(r,je,f,a,i);Ae.push(Oe),A(),P=He.tex,C=He.view,U="rgba8unorm",V=[Z,Ge,ke,Ue],l.cutOn=!0,nt[0]=Z,nt[1]=Pe,nt[2]=ke,nt[3]=Ue,ie("clear",{r:0,g:0,b:0,a:0}),ee++;continue}if(ut===15){if(ve>0){ve--,ee++;continue}if(Ae.length===0){ee++;continue}const W=Ae.pop();if(!W.active){ee++;continue}const le=Ae.length,he=W.sigma<0;let Z=W.cachedLevel??0;if(W.cachedLevel===void 0){if(A(),!he){r.blPyCache=null,Pa(r,W.w,W.h,i);const Pe=Sl(W.sigma*o,3,!1);Z=Pe.k;const je=Pe.sg,Oe=[W.w,0,0,0],He=[W.h,0,0,0];for(let Ne=1;Ne<=3;Ne++)Oe[Ne]=Oe[Ne-1]+1>>1,He[Ne]=He[Ne-1]+1>>1;const Vt=gs(E),ki=Vt&&er(je);if(Vt&&(Z>=1||je>.3&&ki)){const Ne=t.blurCsPipes,ft=e.beginComputePass();if(Z===0){if(it(ft,i,Ne.blurHv,r.blTex[le].view,f,a,W.px0,W.py0,W.w,W.h,r.blPy[0].view,W.w,W.h,je,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else{for(let mt=1;mt<=Z;mt++){const lr=mt===1?r.blTex[le].view:r.blPy[mt-1].view,sr=mt===1?f:r.blPy[mt-1].w,Nr=mt===1?a:r.blPy[mt-1].h,Ir=mt===1?W.px0:0,pi=mt===1?W.py0:0,di=mt===Z&&je>.3&&ki?r.blPy[4]:r.blPy[mt],mi=mt===Z&&!(je>.3)?1:0;if(it(ft,i,Ne.down2,lr,sr,Nr,Ir,pi,Oe[mt-1],He[mt-1],di.view,Oe[mt],He[mt],0,null,0,0,0,0,0,0,0,0,mi)<0)return ft.end(),-1}if(je>.3){if(ki){if(it(ft,i,Ne.blurHv,r.blPy[4].view,r.blPy[4].w,r.blPy[4].h,0,0,Oe[Z],He[Z],r.blPy[Z].view,Oe[Z],He[Z],je,null,0,0,0,0,0,0,0,0,1)<0)return ft.end(),-1;ft.end()}else if(ft.end(),qe(e,i,r.blPy[Z],Oe[Z],He[Z],r.blPy[4],Oe[Z],He[Z],2,je,1,0,!0)<0||qe(e,i,r.blPy[4],Oe[Z],He[Z],r.blPy[Z],Oe[Z],He[Z],2,je,0,1,!0)<0)return-1}else ft.end()}}else{if(ol(e,i,r.blTex[le].view,r.blPy[0].view,"rgba8unorm",W.w,W.h,W.px0,W.py0)<0)return-1;for(let Ne=1;Ne<=Z;Ne++)if(qe(e,i,r.blPy[Ne-1],Oe[Ne-1],He[Ne-1],r.blPy[Ne],Oe[Ne],He[Ne],1,0,0,0,!0)<0)return-1;if(je>.3&&(qe(e,i,r.blPy[Z],Oe[Z],He[Z],r.blPy[4],Oe[Z],He[Z],2,je,1,0,!0)<0||qe(e,i,r.blPy[4],Oe[Z],He[Z],r.blPy[Z],Oe[Z],He[Z],2,je,0,1,!0)<0))return-1}G&&W.bits&&r.blPy?.[Z]?.view&&!t.lost&&(r.blPyCache={px0:W.px0,py0:W.py0,pb0:W.pb0,w:W.w,h:W.h,sigma:W.sigma,tw:f,th:a,sc:o,blPyW:r.blPyW,blPyH:r.blPyH,k:Z,gamutP3:l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,bits:W.bits.slice()})}let Ue=Ae.length-1;for(;Ue>=0&&!Ae[Ue].active;)Ue--;if(Ue>=0){const Pe=Ae[Ue];P=r.blTex[Ue].tex,C=r.blTex[Ue].view,U="rgba8unorm",V=[Pe.px0,Pe.py0,Pe.w,Pe.h],l.cutOn=!0,nt[0]=Pe.px0,nt[1]=Pe.pb0,nt[2]=Pe.w,nt[3]=Pe.h}else P=s,C=n,U=c,V=ae?[ae[0],ae[1],ae[2],ae[3]]:[0,0,f,a],l.cutOn=!!ae,ae&&(nt[0]=ae[0],nt[1]=a-(ae[1]+ae[3]),nt[2]=ae[2],nt[3]=ae[3])}const Ge=At(4,U,"premul",E);if(!Ge)return A(),0;const ce=new Float32Array(Y);if(ce.set(u.subarray(ee*Y,(ee+1)*Y)),ce[0]=W.px0/o,ce[1]=W.py0/o,ce[2]=W.w/o,ce[3]=W.h/o,ce[4]=0,ce[5]=4,ce[6]=0,ce[7]=0,ce[8]=1,ce[9]=1,ce[10]=1,he)ce[12]=W.px0/f,ce[13]=W.py0/a,ce[14]=W.w/f,ce[15]=W.h/a;else{const Ue=1<<Z,Pe=r.blPy[Z].w,je=r.blPy[Z].h;ce[12]=0,ce[13]=0,ce[14]=W.w/(Ue*Pe),ce[15]=W.h/(Ue*je)}ce[20]=ce[21]=ce[22]=ce[23]=0,ce.fill(0,32,40);const ye=v+1+i.compInsts.length;i.compInsts.push(ce);const ke=he?r.blTex[le].view:r.blPy[Z].view;if(Me(Ge,ke,1,ye,1)<0)return A(),-1;ee++;continue}if(ut===8){let W=Math.round(u[ee*Y+12]);W<0&&(W=0),ee+1+W>v&&(W=v-ee-1);const le=ee*Y;if(W<=0||u[le+11]<=.001||u[le+2]<=0||u[le+3]<=0){ee+=1+W;continue}const he=At(8,U,"premul",E);if(!he)return A(),0;l.glassDrawn=!0;const Z=Xi(),Ge=Math.max(u[le+7],0),ce=Math.max(u[le+14],0),ye=Ge*3+ce+4;let ke=u[le],Ue=u[le+1],Pe=u[le]+u[le+2],je=u[le+1]+u[le+3],Oe=1e9,He=1e9,Vt=-1e9,ki=-1e9,St=!1,Ne=!1;for(let pt=ee+1;pt<ee+1+W;pt++){const Re=pt*Y,De=Math.round(u[Re+5]);if(De===12||u[Re+2]<=0||u[Re+3]<=0)continue;De!==17&&u[Re+32]!==0&&(St=!0);const Tt=De===0&&u[Re+23]<-.5&&u[Re+21]===0&&u[Re+22]===0,kt=De===2?Math.abs(u[Re+7])*3+(u[Re+20]<=-2.5?14:2):Tt?u[Re+23]<=-2.5?14:9:1,Fi=u[Re]-kt,ar=u[Re+1]-kt,nr=u[Re]+u[Re+2]+kt,or=u[Re+1]+u[Re+3]+kt;Fi<ke&&(ke=Fi),ar<Ue&&(Ue=ar),nr>Pe&&(Pe=nr),or>je&&(je=or),Fi<Oe&&(Oe=Fi),ar<He&&(He=ar),nr>Vt&&(Vt=nr),or>ki&&(ki=or),Ne=!0}if(!Ne){ee+=1+W;continue}let ft=u[le]-ye,mt=u[le+1]-ye,lr=u[le]+u[le+2]+ye,sr=u[le+1]+u[le+3]+ye;if(!St&&u[le+32]===0){const pt=Ge*3+2;if(ft=Math.max(ft,Oe-pt),mt=Math.max(mt,He-pt),lr=Math.min(lr,Vt+pt),sr=Math.min(sr,ki+pt),lr<=ft||sr<=mt){ee+=1+W;continue}}else ft=ke-ye,mt=Ue-ye,lr=Pe+ye,sr=je+ye;const Nr=Math.floor(ft*Z)/Z,Ir=Math.floor(mt*Z)/Z,pi=Math.min(Math.max(1,Math.ceil((lr-Nr)*Z)),Math.max(js(),2048)),di=Math.min(Math.max(1,Math.ceil((sr-Ir)*Z)),Math.max($s(),2048));if(Qe&&!Ae.length&&!Ns(F||(F=Bs(Vs(v))),ee,Qe)){for(let pt=ee+1;pt<=ee+W;pt++){const Re=pt*Y,De=Math.round(u[Re+5]);if(De===5||De===6||De===8||De===9||De===12||De===14||De===15)continue;const Tt=u[Re+20]|0;Tt>0&&(Tt<=Ci||Tt>lt)&&!bi(Tt)?.wgpuView&&(l.drewMissing=!0)}(!r.lensLv||pi>r.lensW||di>r.lensH)&&Ca(r,pi,di,i),ee+=1+W;continue}Ca(r,pi,di,i),A();const mi=e.beginRenderPass({colorAttachments:[{view:r.lensLv[0].view,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});mi.setViewport(0,0,pi,di,0,1),mi.setScissorRect(0,0,pi,di);const T0=Qr();let vi=ee+1,$a=ee+1+W,ja=!0;for(;vi<$a;){const pt=u[vi*Y+20]|0,Re=Math.round(u[vi*Y+5]);if(Re===5||Re===6||Re===8||Re===9||Re===12||Re===14||Re===15||pt<0){vi++;continue}let De=vi+1;const Tt=Vi(u,vi*Y,Re);for(;De<$a&&(u[De*Y+20]|0)===pt&&Math.round(u[De*Y+5])===Re&&Vi(u,De*Y,Re)===Tt;)De++;let kt=(el&1<<Re)!==0;if(kt){for(let ii=vi;ii<De;ii++)if(!Nt(u,ii*Y,Re)){kt=!1;break}}const Fi=At(Re,"rgba8unorm","premul",E,kt,Tt);if(!Fi){ja=!1,vi=De;continue}let ar=t.standView,nr=1,or=!1,Ja=null;if(pt>0){const ii=bi(pt);Ja=ii;const Rs=Sr(ii,pt<=Ci&&ii&&ii.mips?ii.mips:1,M);Rs?(ar=Rs.view,nr=Rs.mips):pt>Ci?(pt>lt&&(l.drewMissing=!0),or=!0):l.drewMissing=!0}if(!or){const ii=ne(pi/Z,di/Z,Z,nr,Nr,Ir,0,X(pt,Ja));if(ii<0)return mi.end(),-1;mi.setPipeline(Fi),mi.setBindGroup(0,T0,[ii*t.uboStride]),mi.setBindGroup(1,rs(ar)),mi.setBindGroup(2,t.standOptBg),mi.draw(6,De-vi,0,vi)}vi=De}if(mi.end(),!ja)return 0;const Ut=[pi,pi+1>>1,(pi+1>>1)+1>>1],Dt=[di,di+1>>1,(di+1>>1)+1>>1],Xa=Ge*Z;let{k:Te,sg:_i}=Sl(Xa,2,!0),qi=r.lensLv[0];if(Xa>.25){const pt=gs(E),Re=pt&&er(_i);if(pt&&(Te>0||_i>.3)){const De=t.blurCsPipes,Tt=e.beginComputePass();for(let kt=1;kt<=Te;kt++){const Fi=kt===Te&&_i>.3&&Re?r.lensLv[3]:r.lensLv[kt];if(it(Tt,i,De.down2,r.lensLv[kt-1].view,r.lensLv[kt-1].w,r.lensLv[kt-1].h,0,0,Ut[kt-1],Dt[kt-1],Fi.view,Ut[kt],Dt[kt])<0)return Tt.end(),-1}if(_i>.3)if(Re){if(Te===0){if(it(Tt,i,De.blurHv,r.lensLv[0].view,r.lensLv[0].w,r.lensLv[0].h,0,0,Ut[0],Dt[0],r.lensLv[3].view,Ut[0],Dt[0],_i)<0)return Tt.end(),-1;qi=r.lensLv[3]}else{if(it(Tt,i,De.blurHv,r.lensLv[3].view,r.lensLv[3].w,r.lensLv[3].h,0,0,Ut[Te],Dt[Te],r.lensLv[Te].view,Ut[Te],Dt[Te],_i)<0)return Tt.end(),-1;qi=r.lensLv[Te]}Tt.end()}else{if(Tt.end(),qe(e,i,r.lensLv[Te],Ut[Te],Dt[Te],r.lensLv[3],Ut[Te],Dt[Te],2,_i,1,0)<0||qe(e,i,r.lensLv[3],Ut[Te],Dt[Te],r.lensLv[Te],Ut[Te],Dt[Te],2,_i,0,1)<0)return-1;qi=r.lensLv[Te]}else Tt.end(),qi=r.lensLv[Te]}else{for(let De=1;De<=Te;De++)if(qe(e,i,r.lensLv[De-1],Ut[De-1],Dt[De-1],r.lensLv[De],Ut[De],Dt[De],1,0,0,0)<0)return-1;if(_i>.3&&(qe(e,i,r.lensLv[Te],Ut[Te],Dt[Te],r.lensLv[3],Ut[Te],Dt[Te],2,_i,1,0)<0||qe(e,i,r.lensLv[3],Ut[Te],Dt[Te],r.lensLv[Te],Ut[Te],Dt[Te],2,_i,0,1)<0))return-1;qi=r.lensLv[Te]}}else Te=0,qi=r.lensLv[0];const L0=re,z0=Float32Array.from(et),M0=Float32Array.from(Ke);re=qi.view;const gl=qi.w,xl=qi.h,bl=1<<Te;if(et[0]=Z/bl/gl,et[1]=Z/bl/xl,et[2]=-(Nr*Z)/bl/gl,et[3]=-(Ir*Z)/bl/xl,Ke[0]=.5/gl,Ke[1]=.5/xl,Ke[2]=(Ut[Te]-.5)/gl,Ke[3]=(Dt[Te]-.5)/xl,z=!0,Me(he,t.standView,1,ee,1)<0)return A(),-1;re=L0,et.set(z0),Ke.set(M0),z=!0,ee+=1+W;continue}const gt=ut===9;if(Fe<0){let W=ee+1;for(;W<v&&(u[W*Y+20]|0)===Fe;){const Z=Math.round(u[W*Y+5]);if(Z===8||Z===14||Z===15||Z!==ut)break;W++}const le=Fe!==pe;l.glassDrawn=!0;const he=le&&ae&&!Ae.length&&$i.get(ee);if(he&&he.end===W&&!Ws.has(Fe)&&On(he.m,2)){Tl(ee,null),pe=Fe,Ce=!1,ee=W;continue}if(le){const Z=Rn(ee,W,v,Xe,!1,!!(w&&K<.999));if(!Z)Tl(ee,null),Ce=!1,pe=Fe;else{const Ge=[js(),$s(),Xi(),p,k,y,K,G?1:0];let ce=C===n?cr.get(ee):null,ye=ce||$n(ee,v,vt,Z,Xe);!ce&&ye&&(ce=Ma(r,Z,Ge,ee));let ke=!1,Ue=-1;if(ce)ce.lastFrame=ci,Ue=r.glassSlots.indexOf(ce);else{if(ke=!0,A(),Fc(e,i,r,C,U,f,a,Z,E)<0)return-1;const Oe=Gc(e,r,Z,ci,yt,i);ce=Oe.slot,Ue=Oe.idx;const He=!l.cutOn||Z.px0>=nt[0]&&Z.px0+Z.w<=nt[0]+nt[2]&&Z.pb0>=nt[1]&&Z.pb0+Z.h<=nt[1]+nt[3];ye&&!l.drewMissing&&He&&(qc(ce,Z,Ge,ee),ce.valid||(ye=!1))}Tl(ee,ce),re=Ac(Z,ce.view,ce.bw,ce.bh);const Pe=ke&&(ye||!l.adSameAgain),je=Sn(ee,v,Z,Pe,ce.tex,l.adCurDt,l.adFrameSerial,ke&&!Pe,ce.valid?ce.key:null);if(je.length&&(A(),Oc(e,i,r,re,je,l.adCurDt)<0)||l.adMode>0&&Ec(e,i,r,re,ee,W,v,Pe,l.adCurDt,l.adFrameSerial,Xe,A)<0)return-1;yl(),z=!0,Ce=!0,pe=Fe,Ae.length===0&&Ue>=0&&Ws.has(Fe)&&(yt.add(Ue),bt.set(Fe,{btView:re,map:Float32Array.from(et),uvc:Float32Array.from(Ke)}))}}if(Ce){if(Ae.length===0){const Ge=l.adCurMask;wn(ee,W,xi,l.adFrameSerial,le),l.adCurMask!==Ge&&(z=!0)}const Z=ut===6&&u[ee*Y+23]>0;if(ut===6&&!Z){let Ge=ee;for(;Ge<W;){const ce=Pl(Ge*Y);let ye=Ge+1;for(;ye<W&&Pl(ye*Y)===ce;)ye++;let ke=(el&1<<ce)!==0;if(ke){for(let Pe=Ge;Pe<ye;Pe++)if(!Nt(u,Pe*Y,ce,o)){ke=!1;break}}const Ue=We(ce,ke,Ge,ye-Ge,ye,l.gthrough>.5);if(Ue!==1)return A(),Ue;Ge=ye}}else{const Ge=Z?1:W-ee;let ce=(el&1<<ut)!==0;if(ce){for(let ke=ee;ke<ee+Ge;ke++)if(!Nt(u,ke*Y,ut,o)){ce=!1;break}}const ye=We(ut,ce,ee,Ge,W,(ut===6||ut===5&&u[ee*Y+22]<-.5)&&l.gthrough>.5);if(ye!==1)return A(),ye}}ee=W;continue}const ei=Fe===0&&ut===0&&l.fastRectOn?Mi("rect",U,E):null,Gi=Fe===0&&ut===1?Mi("glyph",U,E):null,ir=!!(ei||Fe===0&&l.fastRectOn&&t.fastPipes.has("rect:"+U)),rr=!!(Gi||Fe===0&&t.fastPipes.has("glyph:"+U)),wi=zt(-1,U,"premul",!1,!1);let wt=null;if(_t&&Ae.length===0&&U===c&&(l.fastRectOn&&t.fastPipes.has("rect:"+U))===h.fastRectReady&&t.fastPipes.has("glyph:"+U)===h.fastGlyphReady&&wi===h.allowMulti){for(;ui<T.length&&T[ui].start<ee;)ui++;ui<T.length&&T[ui].start===ee&&(wt=T[ui++])}wt||(wt=cs(u,ee,v,o,Xe,ir,rr,wi,N)),wt.wantMulti&&!wi&&l.firstFrameSubmitted&&Ze(-1,U,"premul",!1,!1,!1);const Lr=wt.end;let ze=ee,ge=wt.end;if(wt.fastTag==="rect"){for(;ze<ge&&u[ze*Y+11]===0;)ze++;if(ze===ge){ee=Lr;continue}for(;u[(ge-1)*Y+11]===0;)ge--}const Ee=Xe?Xe[ee]:0;if(Qe&&Ae.length===0&&!gt&&ut!==17&&(Fe===0||Fe>Ci&&Fe<=lt||bi(Fe)?.wgpuView)){const W=F||(F=Bs(Vs(v)));let le=!1;for(let he=ze;he<ge;he++)if(Ns(W,he,Qe)){le=!0;break}if(!le){ee=Lr;continue}}let be=!1,ti=null,Gt=null,Be=null;if(Ee<0){const W=bt.get(Ee);W&&(ti=re,Gt=Float32Array.from(et),Be=Float32Array.from(Ke),re=W.btView,et.set(W.map),Ke.set(W.uvc),z=!0,be=!0)}const qt=()=>{be&&(re=ti,et.set(Gt),Ke.set(Be),z=!0)},Wt=gt?"destout":"premul";let Bt=null;if(wt.fastTag==="rect")Bt=ei;else if(wt.fastTag==="glyph")Bt=Gi;else{let W=wt.pipeKind;Fe===0&&!wt.multi&&!wt.runCore&&!gt&&wi&&Li(u,ee*Y,W)&&!zt(W,U,Wt,!1,!1)&&(l.firstFrameSubmitted&&Ze(W,U,Wt,!1,!1,!1),W=-1);let le=!gt&&wt.allShort;W===-1&&le&&!zt(-1,U,Wt,!0,!1)&&(l.firstFrameSubmitted&&Ze(-1,U,Wt,!1,!0,!1),le=!1),Bt=At(W,U,Wt,E,le,wt.runCore)}if(!Bt)return qt(),A(),0;let Si=t.standView,fi=1,rt=!1,Ve=null;if(!gt&&Fe>0){const W=bi(Fe);Ve=W;const le=Sr(W,Fe<=Ci&&W&&W.mips?W.mips:1,M);le?(Si=le.view,fi=le.mips):Fe>Ci?(Fe>lt&&(l.drewMissing=!0),rt=!0):l.drewMissing=!0}if(!rt){const W=gt?D:X(Fe,Ve);if((l.stripsOn&&Fe===0&&!gt&&wt.bandableCount>0?xt(Bt,Si,fi,ze,ge):Me(Bt,Si,fi,ze,ge-ze,null,W))<0)return qt(),A(),-1}qt(),ee=Lr}return C!==n&&A(),1};if(!x){if(vr()&&!B&&!R&&!b&&!_&&!E){P=s,C=n,U=c,V=[0,0,f,a],l.cutOn=!1,re=null,et.fill(0),Ke.fill(0),xi.fill(0),l.gn=0,l.gthrough=0,l.adCurMask=0,yl(),z=!0;const _e=ss(u,v,f,a,o,p,k,y,K);let fe=_e.start;const Qe=fe,at=l.fastRectOn?Mi("rect",U,!1):null,vt=Mi("glyph",U,!1),Xe=!!at,bt=!!vt,yt=zt(-1,U,"premul",!1,!1),Ae=!!(T&&h&&h.format===U&&h.sc===o&&h.fastRectReady===Xe&&h.fastGlyphReady===bt&&h.allowMulti===yt&&h.minFlat===N);let ve=0;const pe=[],Ce=[],ee=[];let _t=null,ui=0,Fe=0,ut=!0,gt=!1;const ei=f/o,Gi=a/o;let ir=null,rr=!1;const wi=(ze,ge)=>{for(let Ee=ze;Ee<ge;Ee++){const be=Ee*Y,ti=Math.round(u[be+5]);if(ti!==2&&!(ti===0&&Bi(u,be,o,N)))continue;if(ti===0&&u[be+11]>0&&u[be+6]<=0){if(rr||(rr=!0,ir=Mi("flat",U,!1)),zr(Ee,v,o,0,0,f,a,gi,N)>=0){if(ir)return!0;gt=!0}}else if(zr(Ee,v,o,0,0,f,a,gi,N)>=0)return!0}return!1};for(;fe<v;){const ze=u[fe*Y+20]|0,ge=Math.round(u[fe*Y+5]);if(ge===12){fe++;continue}const Ee=ge===9;ze===0&&ge===0&&l.fastRectOn&&!Xe&&(gt=!0),ze===0&&ge===1&&!bt&&(gt=!0);let be=null;if(Ae){for(;ve<T.length&&T[ve].start<fe;)ve++;ve<T.length&&T[ve].start===fe&&(be=T[ve++])}be||(be=cs(u,fe,v,o,null,Xe,bt,yt,N)),be.wantMulti&&!yt&&(gt=!0,l.firstFrameSubmitted&&Ze(-1,U,"premul",!1,!1,!1)),be.multi&&(l.fastRectOn&&!Xe||!bt)&&(gt=!0);const ti=be.end;let Gt=fe,Be=be.end;if(be.fastTag==="rect"){for(;Gt<Be&&u[Gt*Y+11]===0;)Gt++;if(Gt===Be){fe=ti;continue}for(;u[(Be-1)*Y+11]===0;)Be--}const qt=Ee?"destout":"premul";let Wt=null,Bt=be.pipeKind,Si=!1;if(be.fastTag==="rect")Wt=at;else if(be.fastTag==="glyph")Wt=vt;else{let le=be.pipeKind;ze===0&&!be.multi&&!be.runCore&&!Ee&&yt&&Li(u,fe*Y,le)&&!zt(le,U,qt,!1,!1)&&(gt=!0,l.firstFrameSubmitted&&Ze(le,U,qt,!1,!1,!1),le=-1);let he=!Ee&&be.allShort;le===-1&&he&&!zt(-1,U,qt,!0,!1)?(gt=!0,l.firstFrameSubmitted&&Ze(-1,U,qt,!1,!0,!1),he=!1):he&&!zt(le,U,qt,!0,be.runCore)&&(gt=!0),Bt=le,Si=he,Wt=At(le,U,qt,!1,he,be.runCore)}if(!Wt)return 0;let fi=t.standView,rt=1,Ve=!1,W=null;if(!Ee&&ze>0){const le=bi(ze);W=le;const he=Sr(le,ze<=Ci&&le&&le.mips?le.mips:1,M);if(_t||(_t=new Set),!_t.has(ze)){_t.add(ze);const Z=ze<=lt?le&&le.gamutP3?1:0:le&&le.gamutP3!==void 0?le.gamutP3?1:0:D;ee.push({tid:ze,view:he?he.view:null,mips:he?he.mips:0,gamutP3:Z})}he?(fi=he.view,rt=he.mips):ze>Ci?(ze>lt&&(l.drewMissing=!0),Ve=!0):l.drewMissing=!0}if(!Ve){const le=Ee?D:X(ze,W),he=Be-Gt,Z=he>=Mr&&!Ee&&!be.runCore&&(be.fastTag==="rect"||be.fastTag==="glyph"||br(Bt));let Ge=!1;if(Z){const ce=Sc(!1),ye=be.fastTag?kc(be.fastTag,U):Cc(Bt,U,qt,Si);if(ce&&ye){let ke=Gt,Ue=!0;for(;ke<Be;){const Pe=Math.min(so,Be-ke),je=Pe+Ml-1>>>8,Oe=xs(ui+Pe,Fe+je,i.cullCursor+1);if(Oe===0){Ue=!1;break}Oe===2&&(i.grew=!0);const He=i.cullCursor++,Vt=Fe,ki=ui;Fe+=je,ui+=Pe;const St=He*t.cullUboFloats,Ne=t.cullUboU32,ft=t.cullUboCpu;Ne[St+0]=ke>>>0,Ne[St+1]=Pe>>>0,Ne[St+2]=je>>>0,Ne[St+3]=ki>>>0,Ne[St+4]=He>>>0,Ne[St+5]=Vt>>>0,ft[St+6]=ei,ft[St+7]=Gi,ft[St+8]=o,ft[St+9]=0,ft[St+10]=0,ft[St+11]=ei,ft[St+12]=Gi,Ne[St+13]=0,Ne[St+14]=0,Ne[St+15]=0,Ce.push({uboSlot:He,wgCount:je}),pe.push({pipe:ye,imgView:fi,mips:rt,start:0,count:0,indirectOff:He*16,cullBase:ki,gamutFlags:le,bandable:!1,uboSlot:-1}),ke+=Pe}if(!Ue&&ke<Be){const Pe=l.stripsOn&&ze===0&&!Ee&&be.bandableCount>0&&wi(ke,Be);Pe&&(ut=!1),pe.push({pipe:Wt,imgView:fi,mips:rt,start:ke,count:Be-ke,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:Pe,uboSlot:-1})}Ge=!0}else{const ke=be.fastTag?`fast:${be.fastTag}:${U}`:`basic:${Bt}:${U}:${qt}:${Si?1:0}`;!t.cullCsFailed&&!t.cullRenderFailed.has(ke)&&(gt=!0)}}if(!Ge){const ce=l.stripsOn&&ze===0&&!Ee&&be.bandableCount>0&&wi(Gt,Be);ce&&(ut=!1),pe.push({pipe:Wt,imgView:fi,mips:rt,start:Gt,count:he,indirectOff:-1,cullBase:0,gamutFlags:le,bandable:ce,uboSlot:-1})}}fe=ti}if(i.grew)return r&&(r.solidBundle=null),1;if(Ce.length>0){const ze=Sa(),ge=e.beginComputePass();ge.setPipeline(t.cullCsPipes.count);for(let Ee=0;Ee<Ce.length;Ee++){const be=Ce[Ee];ge.setBindGroup(0,ze,[be.uboSlot*t.cullUboStride]),ge.dispatchWorkgroups(be.wgCount,1,1)}ge.setPipeline(t.cullCsPipes.scan);for(let Ee=0;Ee<Ce.length;Ee++){const be=Ce[Ee];ge.setBindGroup(0,ze,[be.uboSlot*t.cullUboStride]),ge.dispatchWorkgroups(1,1,1)}ge.setPipeline(t.cullCsPipes.scatter);for(let Ee=0;Ee<Ce.length;Ee++){const be=Ce[Ee];ge.setBindGroup(0,ze,[be.uboSlot*t.cullUboStride]),ge.dispatchWorkgroups(be.wgCount,1,1)}ge.end()}if(pe.length===0)return r&&(r.solidBundle=null),ie("clear",{r:_e.clearR,g:_e.clearG,b:_e.clearB,a:K}),A(),1;if(ut&&r&&r.firstValidated&&!g&&typeof d.createRenderBundleEncoder=="function"){let ze=-1,ge=-1,Ee=-1,be=-1;for(let rt=0;rt<pe.length;rt++){const Ve=pe[rt];if(be<0||Ve.mips!==ze||Ve.cullBase!==ge||Ve.gamutFlags!==Ee){if(be=ne(ei,Gi,o,Ve.mips,0,0,Ve.cullBase,Ve.gamutFlags),be<0)return r.solidBundle=null,-1;ze=Ve.mips,ge=Ve.cullBase,Ee=Ve.gamutFlags}Ve.uboSlot=be}if(i.grew)return r.solidBundle=null,1;const ti=t.cullIdxBuf||t.cullDummyIdxBuf,Gt=$e(),Be=r.solidBundle;let qt=!!(Be&&Be.fmt===c&&Be.gen===t.gen&&Be.gamutP3===D&&Be.instBuf===t.instBuf&&Be.uboBuf===t.uboBuf&&Be.atlasView===t.atlasView&&Be.cullIdxBuf===ti&&Be.indirectBuf===t.indirectBuf&&Be.optBg===Gt&&Be.W===f&&Be.Hh===a&&Be.sc===o&&Be.ops.length===pe.length);if(qt)for(let rt=0;rt<pe.length;rt++){const Ve=Be.ops[rt],W=pe[rt];if(Ve.pipe!==W.pipe||Ve.imgView!==W.imgView||Ve.mips!==W.mips||Ve.start!==W.start||Ve.count!==W.count||Ve.indirectOff!==W.indirectOff||Ve.uboSlot!==W.uboSlot||Ve.cullBase!==W.cullBase||Ve.gamutFlags!==W.gamutFlags){qt=!1;break}}const Wt=!!(l.firstFrameSubmitted&&!l.drewMissing&&!l.missing&&!gt&&l.gadN===0),Bt=i.uboCursor,Si=i.cullCursor,fi=rt=>{const Ve=Bt*t.uboFloats,W=Ve>0?new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,Ve).slice():null,le=Si*t.cullUboFloats,he=le>0&&t.cullUboU32?t.cullUboU32.slice(0,le):null;return{bundle:rt,fmt:c,gen:t.gen,gamutP3:D,instBuf:t.instBuf,uboBuf:t.uboBuf,atlasView:t.atlasView,cullIdxBuf:ti,indirectBuf:t.indirectBuf,cullUboBuf:Ce.length>0?t.cullUboBuf:null,wgCountsBuf:Ce.length>0?t.wgCountsBuf:null,wgOffsetsBuf:Ce.length>0?t.wgOffsetsBuf:null,optBg:Gt,W:f,Hh:a,sc:o,n:v,cssW:l.cssW,cssH:l.cssH,r:p,g:k,b:y,clearR:_e.clearR,clearG:_e.clearG,clearB:_e.clearB,usedOpaqueFillClear:_e.usedOpaqueFillClear,glassLightAngle:l.glassLightAngle,firstClearSkipped:Qe,stripsOn:l.stripsOn,minFlat:N,fastRectOn:l.fastRectOn,fastRectReady:Xe,fastGlyphReady:bt,flatReady:t.fastPipes.has("flat:"+U),allowMulti:yt,cullCsReady:t.cullCsReady,fullyUpgraded:Wt,cullJobs:Ce,cullCount:Si,cullUboSnapshot:he,uboCount:Bt,uboSnapshot:W,usedTids:ee,ops:pe}};if(qt)r.solidBundle=fi(Be.bundle);else{const rt=d.createRenderBundleEncoder({colorFormats:[c]}),Ve=Qr();let W=null,le=null,he=-1,Z=!1;for(let ce=0;ce<pe.length;ce++){const ye=pe[ce];ye.pipe!==W&&(rt.setPipeline(ye.pipe),W=ye.pipe),ye.uboSlot!==he&&(rt.setBindGroup(0,Ve,[ye.uboSlot*t.uboStride]),he=ye.uboSlot);const ke=ye.imgView||t.standView;ke!==le&&(rt.setBindGroup(1,rs(ke)),le=ke),Z||(rt.setBindGroup(2,Gt),Z=!0),ye.indirectOff>=0?rt.drawIndirect(t.indirectBuf,ye.indirectOff):rt.draw(6,ye.count,0,ye.start)}const Ge=rt.finish();r.solidBundle=fi(Ge)}return ie("clear",{r:_e.clearR,g:_e.clearG,b:_e.clearB,a:K}),J.executeBundles([r.solidBundle.bundle]),A(),1}r&&(r.solidBundle=null);const Lr=$e();ie("clear",{r:_e.clearR,g:_e.clearG,b:_e.clearB,a:K});for(let ze=0;ze<pe.length;ze++){const ge=pe[ze];if(ge.indirectOff>=0){if(Se(ge.pipe,ge.imgView,ge.mips,Lr,ge.cullBase,ge.gamutFlags)<0)return A(),-1;J.drawIndirect(t.indirectBuf,ge.indirectOff)}else if(ge.bandable){if(xt(ge.pipe,ge.imgView,ge.mips,ge.start,ge.start+ge.count)<0)return A(),-1}else if(Me(ge.pipe,ge.imgView,ge.mips,ge.start,ge.count,Lr,ge.gamutFlags)<0)return A(),-1}return A(),1}r&&(r.solidBundle=null);const ae=tr(null,!1);return A(),ae}if(r&&(r.solidBundle=null),x.length>0)for(const ae of x){const _e=tr(ae,!0);if(_e!==1)return A(),_e}return A(),1}function ul(e,i,r,s,n,c){return li(0,()=>Xt(e,!0))&&l.rendering&&!l.cb&&l.activeBackendKind==="webgl2"?jn.present(i,r,s,n,c):"fallback"}function Nc(e,i,r,s=1,n=!1){let c=-1;const f=!!(n&&s<.999),a=tl(),o=l.fastRectOn?Mi("rect",r,!1):null,u=Mi("glyph",r,!1),v=l.fastRectOn&&r!=="rgba8unorm"?t.fastPipes.get("rect:rgba8unorm")||null:o,p=r!=="rgba8unorm"?t.fastPipes.get("glyph:rgba8unorm")||null:u,k=zt(-1,r,"premul",!1,!1);let y=!!(o||At(0,r,"premul",!1,!1,!1)),x=0,K=0,E=0,B=0,M=0,R=0,b=0,g=!1,_=!1,T=!1,h=!1;const G=[];let w=!0,L=0,N=0,D=-1,X=0,ne=0,F=o?0:1,P=0,C=0,U=0,V=0,re=0,J=0,Q=0;const H=[0,0,0,0,0,0,0,0],O=(se,ue,q,z,A=!1)=>{br(se)||(A=!0);const ie=1<<(se===-1?30:se),Le=ue?"rgba8unorm":r;if(q==="destout"){const $e=(ue?4:0)|(A?2:0)|(z?1:0);if((H[$e]&ie)!==0)return;if(H[$e]|=ie,z){if(zt(se,Le,q,!0,A))return;l.firstFrameSubmitted&&Ze(se,Le,q,!1,!0,A),O(se,ue,q,!1,A);return}At(se,Le,q,!1,!1,A)||(y=!1);return}if(z){if(ue)if(A){if((Q&ie)!==0)return;Q|=ie}else{if((re&ie)!==0)return;re|=ie}else if(A){if((U&ie)!==0)return;U|=ie}else{if((P&ie)!==0)return;P|=ie}if(zt(se,Le,q,!0,A))return;l.firstFrameSubmitted&&Ze(se,Le,q,!1,!0,A),O(se,ue,q,!1,A);return}if(ue)if(A){if((J&ie)!==0)return;J|=ie}else{if((V&ie)!==0)return;V|=ie}else if(A){if((C&ie)!==0)return;C|=ie}else{if((F&ie)!==0)return;F|=ie}At(se,Le,q,!1,!1,A)||(y=!1)},j=(se,ue,q,z=!1)=>{const A=(z||se!==5)&&(h||f);if(hs())O(se,ue,"premul",q,!0),A&&O(se,ue,"destout",q,!0);else{const ie=ue?"rgba8unorm":r;cl(se,ie,!1,q,"premul"),A&&cl(se,ie,!1,q,"destout"),(!zt(se,ie,"premul",!1,!0)||A&&!zt(se,ie,"destout",!1,!0))&&(E++,O(0,ue,"premul",!1))}};for(let se=0;se<i;){const ue=se*Y,q=Math.round(e[ue+5]);if(q===12){se++;continue}if(q<0||q>21||!Dl.has(q)){c=q;break}const z=e[ue+20]|0;z<0?(g=!0,z!==N&&(K++,N=z)):Ll(q)&&(N=0);const A=L>0;if(q===14){g=!0,_=!0,D=-1;const We=Math.abs(e[ue+7]),xt=We<=0&&e[ue+6]>.5;L<Ds&&(xt||We>0)&&L++,se++;continue}if(q===15){g=!0,_=!0,D=-1,x++,L>0&&L--,O(4,L>0,"premul",!1),se++;continue}if(q===8){g=!0,D=-1,B++,M++,O(8,A,"premul",!1);let We=Math.round(e[ue+12]);We<0&&(We=0),se+1+We>i&&(We=i-se-1);let xt=-1,ci=0,tr=!1;for(let ae=se+1;ae<se+1+We;ae++){const _e=ae*Y,fe=Math.round(e[_e+5]);if(fe===12){xt=-1,ci=0,tr=!1;continue}if(fe<0||fe>21||!Dl.has(fe)){c=fe;break}const Qe=e[_e+20]|0;if(fe===9&&(h=!0),fe===5||fe===6||fe===8||fe===9||fe===14||fe===15||Qe<0){xt=-1,ci=0,tr=!1;continue}const at=Vi(e,_e,fe);(fe!==xt||Qe!==ci||at!==tr)&&(M++,xt=fe,ci=Qe,tr=at),(fe===7||fe===2)&&e[_e+23]<0&&e[_e+6]!==0&&(T=!0),O(fe,!0,"premul",Nt(e,_e,fe,l.dpr),at)}if(c>=0)break;se+=1+We;continue}if((q===5||q===6)&&(g=!0),q===9&&(h=!0),z<0){if((q===7||q===2)&&e[ue+23]<0&&e[ue+6]!==0&&(T=!0),q===6&&e[ue+23]<=0){const We=Pl(ue);(We!==D||z!==X)&&(M++,D=We,X=z,ne=0),j(We,A,Nt(e,ue,We,l.dpr))}else(q!==D||z!==X)&&(M++,D=q,X=z,ne=0),q===5||q===6?j(q,A,Nt(e,ue,q,l.dpr),q===5&&e[ue+22]<-.5):O(q,A,q===9?"destout":"premul",q!==9&&Nt(e,ue,q,l.dpr),!0);se++;continue}D=-1,X=0,ne=0;const ie=!!(A?v:o),Le=!!(A?p:u),$e=A?"rgba8unorm":r,Se=A?zt(-1,$e,"premul",!1,!1):k,Me=cs(e,se,i,l.dpr,null,ie,Le,Se,a);if(Me.wantMulti&&!Se&&l.firstFrameSubmitted&&Ze(-1,$e,"premul",!1,!1,!1),M++,R+=Me.bandableCount,!Me.multi)for(let We=se;We<Me.end;We++){const xt=We*Y;e[xt+23]<0&&(b++,(q===7||q===2)&&e[xt+6]!==0&&(T=!0))}if(w&&(g||_||B>0||T||A?w=!1:G.push(Me)),!Me.fastTag){const We=Me.pipeKind===9?"destout":"premul";let xt=Me.pipeKind;z===0&&!Me.multi&&!Me.runCore&&xt!==9&&Se&&Li(e,se*Y,xt)&&!zt(xt,$e,We,!1,!1)&&(l.firstFrameSubmitted&&Ze(xt,$e,We,!1,!1,!1),xt=-1);let ci=xt!==9&&Me.allShort;xt===-1&&ci&&!zt(-1,$e,We,!0,!1)&&(l.firstFrameSubmitted&&Ze(-1,$e,We,!1,!0,!1),ci=!1),O(xt,A,We,ci,Me.runCore)}se=Me.end}const xe=w&&!g&&!_&&B===0&&!T&&c<0;return{unsupKind:c,ready:y,blurPops:x,glassCaptures:K,glassFills:E,lensCount:B,runCount:M,bandable:R,adaptiveNonGlass:b,hasGlass:g,hasBlurLayer:_,hasLens:B>0,hasVeil:T,runs:xe?G:null,runsMeta:xe?{format:r,sc:l.dpr,fastRectReady:!!o,fastGlyphReady:!!u,allowMulti:k,minFlat:a}:null}}function Ua(e,i,r){let s=t.uboShadowValid&&t.uboShadowWin===r&&t.uboShadowLen===i&&t.uboShadowU32&&t.uboShadowU32.length>=i;if(s){const n=t.uboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.uboShadowU32||t.uboShadowU32.length<i)&&(t.uboShadowU32=new Uint32Array(Math.max(i,t.uboCapSlots*t.uboFloats))),t.uboShadowU32.set(e,0),t.uboShadowLen=i,t.uboShadowWin=r,t.uboShadowValid=!0,me.writeBuffer(t.uboBuf,0,e,0,i))}function Da(e,i,r){let s=t.cullUboShadowValid&&t.cullUboShadowWin===r&&t.cullUboShadowLen===i&&t.cullUboShadowU32&&t.cullUboShadowU32.length>=i;if(s){const n=t.cullUboShadowU32;for(let c=0;c<i;c++)if(e[c]!==n[c]){s=!1;break}}s||((!t.cullUboShadowU32||t.cullUboShadowU32.length<i)&&(t.cullUboShadowU32=new Uint32Array(Math.max(i,t.cullUboCap*t.cullUboFloats))),t.cullUboShadowU32.set(e,0),t.cullUboShadowLen=i,t.cullUboShadowWin=r,t.cullUboShadowValid=!0,me.writeBuffer(t.cullUboBuf,0,e,0,i))}function Ic(e,i,r,s,n,c,f,a){if(c||!vr()||!(i>0))return null;const o=uo(e),u=o==="Float32Array"&&(e.byteOffset&3)===0,v=o==="Float64Array";if(!u&&!v)return null;const p=i*Y,k=p+Y;if(e.length<p)return null;const y=l.wgpuWin,x=y&&y.solidBundle,K=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0;if(!x||!x.fullyUpgraded||x.n!==i||x.fmt!==I||x.gen!==t.gen||x.gamutP3!==K||x.W!==f||x.Hh!==a||x.sc!==l.dpr)return null;const E=t.cullIdxBuf||t.cullDummyIdxBuf;if(x.instBuf!==t.instBuf||x.uboBuf!==t.uboBuf||x.atlasView!==t.atlasView||x.cullIdxBuf!==E||x.indirectBuf!==t.indirectBuf)return null;const B=tl();if(x.stripsOn!==l.stripsOn||x.minFlat!==B||x.fastRectOn!==l.fastRectOn||x.glassLightAngle!==l.glassLightAngle)return null;const M=!!(l.fastRectOn&&t.fastPipes.has("rect:"+I)),R=t.fastPipes.has("glyph:"+I),b=t.fastPipes.has("flat:"+I),g=zt(-1,I,"premul",!1,!1);if(x.fastRectReady!==M||x.fastGlyphReady!==R||x.flatReady!==b||x.allowMulti!==g||x.cullCsReady!==t.cullCsReady||x.cullJobs.length>0&&(!t.cullCsReady||!t.cullCsPipes||x.cullUboBuf!==t.cullUboBuf||x.wgCountsBuf!==t.wgCountsBuf||x.wgOffsetsBuf!==t.wgOffsetsBuf))return null;const _=!y.firstValidated||y.validatedW!==f||y.validatedH!==a;if(l.shiftHas||l.dirtyTold&&!l.dirtyWhole||l.missing||l.rendering||l.refFrameName!==null||zl.size!==0||l.videoPending()||l.adSettling||l.gadN!==0||t.pendingMipmaps&&t.pendingMipmaps.length>0||_||!t.instShadowValid||t.instShadowWin!==y||t.instShadowN!==i||!l.lastKept||l.lastN!==i||l.f32.length<k||!t.instShadowU32||t.instShadowU32.length<k||!t.instShadowI32||!t.instShadowF32||l.f32!==t.instShadowF32Ref||l.f32Gen!==t.instShadowF32Gen||x.optBg!==ya(y,null))return null;if(x.usedTids.length>0)for(let C=0;C<x.usedTids.length;C++){const U=x.usedTids[C],V=bi(U.tid),re=Sr(V,U.tid<=Ci&&V&&V.mips?V.mips:1,null),J=re?re.view:null,Q=re?re.mips:0,H=U.tid<=lt?V&&V.gamutP3?1:0:V&&V.gamutP3!==void 0?V.gamutP3?1:0:K;if(J!==U.view||Q!==U.mips||H!==(U.gamutP3?1:0))return null}let T,h;if(u){const C=new Int32Array(e.buffer,e.byteOffset,p);T=os(C,t.instShadowI32,p),h=e}else{t.instShadowF32Gen=-1,l.f32.set(e.subarray(0,p),0);const C=new Int32Array(l.f32.buffer,l.f32.byteOffset,p);T=os(C,t.instShadowI32,p),h=l.f32}const G=!Object.is(r,l.lastR)||!Object.is(s,l.lastG)||!Object.is(n,l.lastB)||!Object.is(l.cssW,x.cssW)||!Object.is(l.cssH,x.cssH),w=T.first<p,L=w?T.first/Y|0:0,N=w?T.last/Y|0:-1,D=w?N-L+1:0;let X=!0,ne=x.clearR,F=x.clearG,P=x.clearB;if(r!==x.r||s!==x.g||n!==x.b||w&&L<=x.firstClearSkipped){const C=ss(h,i,f,a,l.dpr,r,s,n,1);C.start!==x.firstClearSkipped||C.usedOpaqueFillClear!==x.usedOpaqueFillClear||C.usedOpaqueFillClear&&(C.clearR!==x.clearR||C.clearG!==x.clearG||C.clearB!==x.clearB)?X=!1:(ne=C.clearR,F=C.clearG,P=C.clearB)}if(X&&D>Math.min(co,i)&&(X=!1),X&&w){const C=t.instShadowF32;if(l.stripsOn&&L>x.firstClearSkipped){const V=L-1,re=V*Y;(C[re+20]|0)===0&&Math.round(C[re+5])===2&&il(C,V,i,l.dpr,f,a,B,x.flatReady)!==il(h,V,i,l.dpr,f,a,B,b)&&(X=!1)}const U=L<x.firstClearSkipped?x.firstClearSkipped:L;for(let V=U;X&&V<=N;V++)if(!pc(C,h,V,i,l.dpr,f,a,x,B,b)){X=!1;break}}if(!X)return{status:null,copiedF32:v,diff:T,sentinelDirty:G};try{const U=y.ctx.getCurrentTexture().createView(),V=d.createCommandEncoder();if(x.cullJobs.length>0){const Q=Sa(),H=V.beginComputePass();H.setPipeline(t.cullCsPipes.count);for(let O=0;O<x.cullJobs.length;O++){const j=x.cullJobs[O];H.setBindGroup(0,Q,[j.uboSlot*t.cullUboStride]),H.dispatchWorkgroups(j.wgCount,1,1)}H.setPipeline(t.cullCsPipes.scan);for(let O=0;O<x.cullJobs.length;O++){const j=x.cullJobs[O];H.setBindGroup(0,Q,[j.uboSlot*t.cullUboStride]),H.dispatchWorkgroups(1,1,1)}H.setPipeline(t.cullCsPipes.scatter);for(let O=0;O<x.cullJobs.length;O++){const j=x.cullJobs[O];H.setBindGroup(0,Q,[j.uboSlot*t.cullUboStride]),H.dispatchWorkgroups(j.wgCount,1,1)}H.end()}const re=V.beginRenderPass({colorAttachments:[{view:U,loadOp:"clear",storeOp:"store",clearValue:{r:ne,g:F,b:P,a:1}}]});re.setViewport(0,0,f,a,0,1),re.setScissorRect(0,0,f,a),re.executeBundles([x.bundle]),re.end();const J=V.finish();if(t.instShadowF32Gen=-1,w){const Q=T.first,H=T.last,O=H+1-Q;u&&l.f32.set(e.subarray(Q,H+1),Q);const j=new Uint32Array(h.buffer,h.byteOffset,p);O*10<k*6?(t.instShadowU32.set(j.subarray(Q,H+1),Q),me.writeBuffer(t.instBuf,Q*4,j,Q,O)):(t.instShadowU32.set(j,0),me.writeBuffer(t.instBuf,0,j,0,p))}if(G){l.f32.fill(0,p,p+Y),l.f32[p]=-16,l.f32[p+1]=-16,l.f32[p+2]=l.cssW+32,l.f32[p+3]=l.cssH+32,l.f32[p+8]=r,l.f32[p+9]=s,l.f32[p+10]=n,l.f32[p+11]=1,l.f32[p+16]=-1e9,l.f32[p+17]=-1e9,l.f32[p+18]=1e9,l.f32[p+19]=1e9;const Q=new Uint32Array(l.f32.buffer,l.f32.byteOffset+p*4,Y);t.instShadowU32.set(Q,p),me.writeBuffer(t.instBuf,p*4,Q,0,Y),x.r=r,x.g=s,x.b=n,x.clearR=ne,x.clearG=F,x.clearB=P,x.cssW=l.cssW,x.cssH=l.cssH}x.uboCount>0&&x.uboSnapshot&&Ua(x.uboSnapshot,x.uboCount*t.uboFloats,y),x.cullCount>0&&x.cullUboSnapshot&&t.cullUboBuf&&Da(x.cullUboSnapshot,x.cullCount*t.cullUboFloats,y),me.submit([J])}catch(C){return _r(t),gr(t),xr(t),y.solidBundle=null,oe.log("invar webgpu present error: "+C),{status:ul("wgpu-present-error",e,i,r,s,n)}}return l.f32Gen++,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,l.lastN=i,l.lastR=r,l.lastG=s,l.lastB=n,l.lastKept=!0,l.adMode=1,l.adCurDt=wl(),l.adFrameSerial++,l.adSameAgain=!1,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,l.shiftHas=!1,l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1,l.curW=f,l.curH=a,l.curScale=l.dpr,l.donorPlanReady=!0,l.drewMissing=!1,l.glassDrawn=!1,l.missing=!1,Es(!0,l.adFrameSerial),y.swapOk=!0,y.swapW=f,y.swapH=a,y.swapDpr=l.dpr,y.cvOk=!1,l.winActive===0&&(l.firstFrameSubmitted=!0),y.validatedW=f,y.validatedH=a,y.firstValidated=!0,l.firstFrameSubmitted&&ps(),Cl(),{status:"presented"}}function Aa(e,i){return l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===e&&l.wgpuWin.cv.h===i&&l.wgpuWin.cvDpr===l.dpr||l.wgpuWin.swapOk&&l.wgpuWin.swapW===e&&l.wgpuWin.swapH===i&&l.wgpuWin.swapDpr===l.dpr}function Ga(e){return e&&!l.adSettling&&!l.videoPending()&&fr<0&&!l.rendering&&l.refFrameName===null}function Wc(){if(!l.wgpuWin||!l.dirtyTold||l.dirtyWhole||l.shiftHas||l.dirty.length||l.missing||ys(l.wgpuWin))return!1;const e=l.canvas.width|0,i=l.canvas.height|0,r=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;return e<=r&&i<=r&&Ga(Aa(e,i))}function ks(e,i,r,s,n,c,f=!1){if(t.lost||!l.wgpuWin||!l.wgpuWin.ctx)return"deferred";as();const a=l.canvas.width|0,o=l.canvas.height|0;if(!(a>0&&o>0))return"deferred";const u=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(a>u||o>u)return ul("wgpu-canvas-oversized:"+a+"x"+o,i,r,s,n,c);const v=Aa(a,o),p=ys(l.wgpuWin);let k=null;if(e){if(!l.lastKept)return"deferred";r=l.lastN,s=l.lastR,n=l.lastG,c=l.lastB}else{if(l.adToldSame=l.dirtyTold&&!l.dirtyWhole&&!l.shiftHas&&l.dirty.length===0&&!l.missing&&v,!p&&Ga(l.adToldSame))return l.adToldSame=!1,l.dirtyTold=!1,wl(),Mn(),"quiet";const y=p?null:Ic(i,r,s,n,c,f,a,o);if(y&&y.status!==null)return y.status;const x=r*Y;if(t.instShadowF32Gen=-1,y)!y.copiedF32&&y.diff.first<x&&((y.diff.last+1-y.diff.first)*10<x*6?l.f32.set(i.subarray(y.diff.first,y.diff.last+1),y.diff.first):l.f32.set(i.subarray(0,x),0)),k={first:y.diff.first,last:y.diff.last,sentinelDirty:y.sentinelDirty};else if(l.f32.length<x+Y&&(l.f32=new Float32Array(x*2+Y)),typeof i.subarray=="function")l.f32.set(i.subarray(0,x),0);else for(let K=0;K<x;K++)l.f32[K]=i[K];l.f32Gen++,l.f32.fill(0,x,x+Y),l.f32[x]=-16,l.f32[x+1]=-16,l.f32[x+2]=l.cssW+32,l.f32[x+3]=l.cssH+32,l.f32[x+8]=s,l.f32[x+9]=n,l.f32[x+10]=c,l.f32[x+11]=1,l.f32[x+16]=-1e9,l.f32[x+17]=-1e9,l.f32[x+18]=1e9,l.f32[x+19]=1e9,l.lastN=r,l.lastR=s,l.lastG=n,l.lastB=c,l.lastKept=!0}if(p){l.dirtyWhole=!0,dr(),l.wgpuWin.blPyCache=null;for(const y of l.adSlots)y.overFills&&(y.overFills=y.active=!1,y.settleLeft=0);for(const y of l.veil.slots)y.overFills&&(y.overFills=!1,y.isNew=!0)}return Qn(r,()=>Bc(e,i,r,s,n,c,f,a,o,v,k))}function Bc(e,i,r,s,n,c,f,a,o,u,v=null){as();const p=Nc(l.f32,r,I,1,!0);if(t.lost||l.stopped||l.deviceGen!==t.gen||l.activeBackendKind!=="webgpu"||!l.wgpuWin)return"deferred";if(p.unsupKind>=0)return ul("wgpu-unsupported-kind:"+p.unsupKind,i,r,s,n,c);if(!p.ready)return l.dirtyWhole=!0,l.wgpuWin.cvOk=!1,l.wgpuWin.swapOk=!1,"deferred";l.adMode=1,l.adCurDt=wl(),l.adFrameSerial++,l.adSameAgain=(e||l.adToldSame)&&l.adStreamsSeen===l.streamShows,l.adToldSame=!1,l.adStreamsSeen=l.streamShows,zl.size!==0&&(v=null),p.hasVeil&&(Js(r,l.adFrameSerial),v=null);let k=l.shiftHas;l.shiftHas=!1;const y=!!(l.wgpuWin.cv&&l.wgpuWin.cvOk&&l.wgpuWin.cv.w===a&&l.wgpuWin.cv.h===o&&l.wgpuWin.cvDpr===l.dpr),x=!l.dirtyTold||l.dirtyWhole||l.missing,K=x||!y;K&&(k=!1),k&&(!y||Xs())&&(k=!1,l.dirtyWhole=!0);const E=!K&&!l.dirtyWhole&&l.adSettling,B=l.dirty.length,M=E?[]:null;if(E){for(let F=0;F<ri;F++){const P=l.adSlots[F];P.active&&P.settleLeft>0&&l.dirty.push([P.cx-P.hx-4,P.cy-P.hy-4,P.hx*2+8,P.hy*2+8])}for(const F of l.veil.slots)F.who!==0&&F.settleLeft>0&&l.dirty.push([F.cx-F.hx-2,F.cy-F.hy-2,F.hx*2+4,F.hy*2+4])}const R=K||l.dirtyWhole,g=(!l.wgpuWin.firstValidated||l.wgpuWin.validatedW!==a||l.wgpuWin.validatedH!==o)&&typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function";let _=!1;const T=t.gen,h=l.wgpuWin,G=l.winActive,w=!f&&R&&x&&!k&&!l.rendering&&l.refFrameName===null&&!p.hasGlass;let L=null,N=R,D=null;const X=p.hasGlass||p.hasVeil?{adCur:h.adCur||0,veilCur:h.veilCur||0,adSlots:l.adSlots.map(F=>({...F})),veilSlots:l.veil.slots.map(F=>({...F}))}:null,ne=()=>{if(X){h.adTex&&(h.adCur=X.adCur),h.veilTex&&(h.veilCur=X.veilCur);for(let F=0;F<l.adSlots.length;F++)Object.assign(l.adSlots[F],X.adSlots[F]);for(let F=0;F<l.veil.slots.length;F++)Object.assign(l.veil.slots[F],X.veilSlots[F])}};try{g&&(d.pushErrorScope("validation"),d.pushErrorScope("out-of-memory"),d.pushErrorScope("internal"),_=!0);let F=null,P=null;if(w)F=h.ctx.getCurrentTexture(),P=F.createView();else if(!gc(h,a,o,k||!!(h.cv&&h.cv.ride)))throw new Error("canvas texture allocation failed");l.curW=a,l.curH=o,l.curScale=l.dpr,l.donorPlanReady=!1,p.hasGlass?kl(r,a/l.dpr,o/l.dpr,l.dpr):l.donorPlanReady=!0,ur.clear(),cr.clear(),$i.clear();let C=w?null:Kn(!R&&h.cvOk,M,B),U=null;C&&(k||h.cv.ride)&&(U=Bn(h.cv.ride,k,C),C=U&&U.parts),w||(h.cv.ride=null);let V=!!U&&k&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&!f&&fr<0&&Vn(U,C);C&&C.length>0&&p.hasGlass&&Pn(C,r,r>0?l.donorOfBuf:null,[l.curW,l.curH,l.dpr,s,n,c,1,1],$i,M,(z,A,ie)=>Ma(h,z,A,ie)),w&&(l.dirty=[],l.dirtyWhole=!1,l.dirtyTold=!1);let re=C?C.map(([z,A,ie,Le])=>[z,o-(A+Le),ie,Le]):null,J=Math.max(1,re?re.length:1);const Q=z=>{const A=r+1+(p.blurPops+p.glassFills)*z,ie=(p.runCount+p.bandable*2+p.blurPops+(p.hasGlass?p.adaptiveNonGlass*2+p.glassCaptures*4:0)+16)*z,Le=(p.glassCaptures*14+p.blurPops*8+p.lensCount*6+16)*z,$e=((ri*2+Ei)*Math.max(1,p.glassCaptures)+16)*z,Se=(p.glassCaptures+p.blurPops+8)*z,Me=t.blurCsReady?(p.glassCaptures*8+p.blurPops*6+p.lensCount*4+8)*z:0;return xa(A)&&ls(ie)&&vs(Le)&&bs($e)&&nl(Se)>0&&(Me===0||_s(Me)>0)};if(!Q(J)&&(J>1&&(re=null,J=1,k=!1,ur.clear(),cr.clear(),$i.clear()),!Q(J)))throw new Error("UBO buffer limit exceeded");t.cullCsReady&&vr()&&!re&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=Mr&&xs(r,Math.ceil(r/Ml)+16,Math.max(16,Math.ceil(r/Mr)+16)),l.drewMissing=!1,l.glassDrawn=!1;let H=null,O=null,j=!1,xe=null,se=null;for(let z=0;z<2;z++){H=d.createCommandEncoder(),xe=[],se=[];let A=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),yr(t,H,L,xe,se),se.length>0)){A=new Set;for(let We=0;We<se.length;We++)A.add(se[We].tex)}O={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,cullCursor:0,grew:!1,compInsts:[],deferDestroy:[]},j=!1,U&&h.cvOk&&re&&h.cv2&&(V&&!F&&(F=h.ctx.getCurrentTexture(),P=F.createView()),xc(H,O,h.cv.view,V?P:h.cv2.view,a,o,re,U)&&(j=!0)),V=V&&j;const ie=w||V,Le=ie?F:j?h.cv2.tex:h.cv.tex,$e=ie?P:j?h.cv2.view:h.cv.view,Se=!re||U&&!j?null:re;N=!Se,Se||(ur.clear(),cr.clear(),$i.clear());const Me=Ra(H,O,h,Le,$e,I,a,o,l.dpr,l.f32,r,s,n,c,Se,1,!1,p.hasGlass,A,p.hasBlurLayer,p.hasLens,!!U,p.hasVeil,p.runs,p.runsMeta,!0,!0);if(Me!==1&&(dr(),h.blPyCache=null),Me===0)return ne(),L&&(t.pendingMipmaps.unshift(...L),L=null,jr(t)),Ri(O,!1),_&&(_=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),l.dirtyWhole=!0,h.cvOk=!1,h.swapOk=!1,"deferred";if(Me===-1)throw ne(),Ri(O,!1),new Error("UBO buffer limit exceeded");if(!ie&&(F||(F=h.ctx.getCurrentTexture()),ol(H,O,(j?h.cv2:h.cv).view,F.createView(),I,a,o,0,0)<0))throw ne(),Ri(O,!1),new Error("UBO buffer limit exceeded");if(O.grew){if(dr(),h.blPyCache=null,ur.clear(),cr.clear(),$i.clear(),ne(),l.drewMissing=!1,l.glassDrawn=!1,re&&(re=null,k=!1,t.cullCsReady&&vr()&&!p.hasGlass&&!p.hasBlurLayer&&!p.hasLens&&!p.hasVeil&&r>=Mr&&xs(r,Math.ceil(r/Ml)+16,Math.max(16,Math.ceil(r/Mr)+16))),L&&(t.pendingMipmaps.unshift(...L),L=null),Ri(O,!1),z===1)throw new Error("UBO buffer limit exceeded");continue}break}if(V)h.cv.ride=U;else if(j){const z=h.cv;h.cv=h.cv2,h.cv2=z}const ue=(r+1)*Y,q=vr();if(!q||O.compInsts.length>0){me.writeBuffer(t.instBuf,0,l.f32.subarray(0,ue));for(let z=0;z<O.compInsts.length;z++)me.writeBuffer(t.instBuf,(r+1+z)*Y*4,O.compInsts[z]);_r(t)}else{const z=new Uint32Array(l.f32.buffer,l.f32.byteOffset,ue);if(t.instShadowValid&&t.instShadowWin===h&&t.instShadowN===r&&t.instShadowU32&&t.instShadowU32.length>=ue&&t.instShadowI32){const A=t.instShadowU32;let ie,Le;if(v){const $e=r*Y;ie=v.first,Le=v.last;for(let Se=$e;Se<ue;Se++)z[Se]!==A[Se]&&(Le<0&&(ie=Se),Le=Se);ie>=$e&&Le<0&&(ie=ue)}else{const $e=new Int32Array(l.f32.buffer,l.f32.byteOffset,ue),Se=os($e,t.instShadowI32,ue);ie=Se.first,Le=Se.last}if(ie<ue){const $e=Le+1-ie;$e*10<ue*6?(A.set(z.subarray(ie,Le+1),ie),me.writeBuffer(t.instBuf,ie*4,z,ie,$e)):(A.set(z,0),me.writeBuffer(t.instBuf,0,z,0,ue))}t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen}else{if(!t.instShadowU32||t.instShadowU32.length<ue){let A=t.instShadowU32?t.instShadowU32.length:4096*Y;for(;A<ue;)A*=2;t.instShadowU32=new Uint32Array(A),t.instShadowI32=new Int32Array(t.instShadowU32.buffer),t.instShadowF32=new Float32Array(t.instShadowU32.buffer)}t.instShadowU32.set(z,0),t.instShadowN=r,t.instShadowWin=h,t.instShadowValid=!0,t.instShadowF32Ref=l.f32,t.instShadowF32Gen=l.f32Gen,me.writeBuffer(t.instBuf,0,z,0,ue)}}if(O.uboCursor>0){const z=O.uboCursor*t.uboFloats;if(!q)me.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,z)),gr(t);else{const A=new Uint32Array(t.uboCpu.buffer,t.uboCpu.byteOffset,z);Ua(A,z,h)}}if(O.postCursor>0&&me.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,O.postCursor*t.postUboFloats)),O.adCursor>0&&me.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,O.adCursor*t.adUboFloats)),O.blitCursor>0&&me.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,O.blitCursor*t.blitUboFloats)),O.blurCsCursor>0&&t.blurCsUboBuf&&me.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,O.blurCsCursor*t.blurCsUboFloats)),O.cullCursor>0&&t.cullUboBuf){const z=O.cullCursor*t.cullUboFloats,A=t.cullUboU32.subarray(0,z);q?Da(A,z,h):(me.writeBuffer(t.cullUboBuf,0,A),xr(t))}me.submit([H.finish()]),D=O.glassMissing||null,L=null,se&&se.length>0&&hr(t,se),xe&&xe.length>0&&Kt(t,xe),Ri(O,!0)}catch(F){return ne(),_r(t),gr(t),xr(t),h&&(h.solidBundle=null,h.blPyCache=null),L&&(Kt(t,L),L=null),_&&(_=!1,Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]).catch(()=>{})),oe.log("invar webgpu present error: "+F),ul("wgpu-present-error",i||l.f32,r,s,n,c)}finally{ur.clear(),cr.clear(),$i.clear()}if(E&&!N){for(let F=0;F<ri;F++){const P=l.adSlots[F];P.active&&P.settleLeft>0&&P.seenSerial!==l.adFrameSerial&&(P.active=!1,P.settleLeft=0,P.lastBd=null,P.lastKey=null)}for(const F of l.veil.slots)F.who!==0&&F.settleLeft>0&&F.updated!==l.adFrameSerial&&(F.who=0,F.settleLeft=0)}if(Es(N,l.adFrameSerial),l.missing=l.drewMissing,D){if(!N&&h.glassMissing)for(const F of h.glassMissing)D.add(F);h.glassMissing=D;for(let F=0;F<ri;F++){const P=l.adSlots[F],C=X.adSlots[F];P.overFills=P.active&&(!C.active||!!C.overFills)}for(let F=0;F<Ei;F++){const P=l.veil.slots[F],C=X.veilSlots[F];P.overFills=C.who!==0&&(C.isNew||!!C.overFills)}}else if(N&&h.glassMissing){h.glassMissing=null;for(const F of l.adSlots)F.overFills=!1;for(const F of l.veil.slots)F.overFills=!1}if(w?(h.swapOk=!l.missing,h.swapW=a,h.swapH=o,h.swapDpr=l.dpr,h.cvOk=!1):(h.cvOk=!l.missing,h.cvDpr=l.dpr,h.swapOk=!1),G===0&&(l.firstFrameSubmitted=!0),_){_=!1;const F=l.refFrameName;F!==null&&(l.refFrameName=null);const P=Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()]),C=F!==null?ql(h.cv.tex,a,o,I==="bgra8unorm",!1,h.cv.view,I):null;let U=!1;const V=()=>h.destroyed||G!==0&&(!si[G]||si[G].closed||si[G].closing||si[G].wgpuWin!==h),re=H=>{C&&C.catch(()=>{}),!(V()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu")&&(F!==null&&l.refFrameName===null&&(l.refFrameName=F),li(0,()=>Xt(H,!0)))};h.frameScopeTimers||(h.frameScopeTimers=new Set),h.deviceFrameScopeTimers=t.frameScopeTimers;let J=setTimeout(()=>{if(t.frameScopeTimers.delete(J),h.frameScopeTimers&&h.frameScopeTimers.delete(J),J=0,!U){if(U=!0,V()){C&&C.catch(()=>{});return}oe.log("invar webgpu frame scope timed out"),re("wgpu-frame-scope-timeout")}},sl());t.frameScopeTimers.add(J),h.frameScopeTimers.add(J);const Q=()=>{if(J){const H=J;J=0;const O=t.frameScopeTimers.delete(H),j=h.frameScopeTimers?h.frameScopeTimers.delete(H):!1;(O||j)&&clearTimeout(H)}};return P.then(H=>{if(U){C&&C.catch(()=>{});return}if(U=!0,Q(),V()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu"){C&&C.catch(()=>{});return}const O=H.find(Boolean);if(O){oe.log("invar webgpu frame scope error: "+(O.message||O)),re("wgpu-canvas-error");return}h.validatedW=a,h.validatedH=o,h.firstValidated=!0,l.firstFrameSubmitted&&ps(),li(G,()=>{V()||l.stopped||t.lost||l.deviceGen!==T||l.activeBackendKind!=="webgpu"||(Cl(),C&&C.then(j=>{!j||l.deviceGen!==T||l.stopped||V()||eo(F,j)}).catch(()=>{}),G===0&&fr>=0&&oe.requestFrame())})},H=>{if(U){C&&C.catch(()=>{});return}if(U=!0,Q(),V()){C&&C.catch(()=>{});return}oe.log("invar webgpu frame scope rejected: "+H),re("wgpu-scope-rejected")}),"pending-scope"}return h.validatedW=a,h.validatedH=o,h.firstValidated=!0,l.firstFrameSubmitted&&ps(),Cl(),"presented"}function Vc(e,i,r,s,n){return ks(!1,e,i,r,s,n)}function Kc(){return ks(!0,null,l.lastN,l.lastR,l.lastG,l.lastB)}function Yc(e,i,r,s,n,c){if(t.lost||e<=0||e>=Oi-lt||i<=0||r<=0||!(s>0)||c<0)return 0;as();const f=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>f||r>f)return 0;const a=lt+e;let o=0,u=0,v=0,p=0;for(let q=0;q<c;q++){const z=q*Y,A=Math.round(n[z+5]);if(A!==12&&!Dl.has(A))return 0;const ie=n[z+20]|0;if(ie===a||ie>=Oi)return 0;ie<0&&ie!==p?(u++,p=ie):ie>=0&&Ll(A)&&(p=0),A===15&&o++,A===8&&v++}if(!xa(c+1+o))return 0;const k=c*2+o+16,y=u*14+o*8+v*6+16,x=(ri*2+Ei)*Math.max(1,u)+16,K=u+o+8,E=t.blurCsReady?u*8+o*6+v*4+8:0;if(!ls(k)||!vs(y)||!bs(x)||nl(K)===0||E>0&&_s(E)===0)return 0;const B=Ct.get(e);let M=B,R=null;if(!M||M.w!==i||M.h!==r||!M.wgpuTex||M.isF16||M.mipmaps)try{R=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:ot|st|Ft|Lt});const q=R.createView();M={tex:null,fb:null,wgpuTex:R,wgpuView:q,wgpuRenderView:q,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen}}catch{if(R)try{R.destroy()}catch{}return 0}const b=c*Y,g=new Float32Array(b+Y);if(b>0)if(typeof n.subarray=="function")g.set(n.subarray(0,b),0);else for(let q=0;q<b;q++)g[q]=n[q];const _=l.wgpuWin||{cv:null,cv2:null},T=l.f32,h=l.f32Gen,G=l.curW,w=l.curH,L=l.curScale,N=l.cutOn,D=nt.slice(),X=l.adMode,ne=l.donorPlanReady,F=Float32Array.from(et),P=Float32Array.from(Ke),C=Float32Array.from(xi),U=l.gn,V=l.gthrough,re=l.adCurMask,J=l.gadN,Q=e>=Qa&&e<=Za&&i===l.canvas.width&&r===l.canvas.height&&s===l.dpr;let H=0,O=null,j=null,xe=null,se=null,ue=null;try{l.f32=g,l.f32Gen++,l.curW=i,l.curH=r,l.curScale=s,l.cutOn=!1,l.adMode=Q?0:-1,Q&&Js(c,l.adFrameSerial),l.donorPlanReady=!1,kl(c,i/s,r/s,s);for(let q=0;q<2;q++){O=d.createCommandEncoder(),se=[],ue=[];let z=null;if(t.pendingMipmaps&&t.pendingMipmaps.length>0&&(xe=t.pendingMipmaps.splice(0),yr(t,O,xe,se,ue),ue.length>0)){z=new Set;for(let A=0;A<ue.length;A++)z.add(ue[A].tex)}if(j={uboCursor:0,postCursor:0,adCursor:0,blitCursor:0,blurCsCursor:0,grew:!1,compInsts:[],deferDestroy:[]},H=Ra(O,j,_,M.wgpuTex,M.wgpuRenderView||M.wgpuView,"rgba8unorm",i,r,s,g,c,0,0,0,null,0,!0,!0,z,!1,!1,!1,!1,null,null,!1,!1),H===1&&j.grew){if(dr(),_.blPyCache=null,xe&&(t.pendingMipmaps.unshift(...xe),xe=null),Ri(j,!1),q===1){H=-1;break}continue}break}}catch(q){oe.log("invar webgpu layerRender encode error: "+q),H=-1}finally{l.f32=T,l.f32Gen=h,l.curW=G,l.curH=w,l.curScale=L,l.cutOn=N;for(let q=0;q<4;q++)nt[q]=D[q];l.adMode=X,l.donorPlanReady=ne,et.set(F),Ke.set(P),xi.set(C),l.gn=U,l.gthrough=V,l.adCurMask=re,l.gadN=J}if(H!==1){if(xe&&(Kt(t,xe),xe=null),dr(),_.blPyCache=null,Ri(j,!1),R)try{R.destroy()}catch{}return 0}try{_r(t),gr(t),xr(t),me.writeBuffer(t.instBuf,0,g.subarray(0,(c+1)*Y));for(let q=0;q<j.compInsts.length;q++)me.writeBuffer(t.instBuf,(c+1+q)*Y*4,j.compInsts[q]);j.uboCursor>0&&me.writeBuffer(t.uboBuf,0,t.uboCpu.subarray(0,j.uboCursor*t.uboFloats)),j.postCursor>0&&me.writeBuffer(t.postUboBuf,0,t.postUboCpu.subarray(0,j.postCursor*t.postUboFloats)),j.adCursor>0&&me.writeBuffer(t.adUboBuf,0,t.adUboCpu.subarray(0,j.adCursor*t.adUboFloats)),j.blitCursor>0&&me.writeBuffer(t.blitUboBuf,0,t.blitUboI32.subarray(0,j.blitCursor*t.blitUboFloats)),j.blurCsCursor>0&&t.blurCsUboBuf&&me.writeBuffer(t.blurCsUboBuf,0,t.blurCsUboCpu.subarray(0,j.blurCsCursor*t.blurCsUboFloats)),j.cullCursor>0&&t.cullUboBuf&&me.writeBuffer(t.cullUboBuf,0,t.cullUboU32.subarray(0,j.cullCursor*t.cullUboFloats)),me.submit([O.finish()])}catch(q){if(xe&&(Kt(t,xe),xe=null),dr(),_.blPyCache=null,Ri(j,!1),R)try{R.destroy()}catch{}return oe.log("invar webgpu layerRender submit error: "+q),0}if(xe=null,ue&&ue.length>0&&hr(t,ue),se&&se.length>0&&Kt(t,se),Ri(j,!0),R){if(B&&B.wgpuTex){Mt(B),t.cancelPendingMipmap(B.wgpuTex);try{B.wgpuTex.destroy()}catch{}}Ct.set(e,M)}return Mt(M),M.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,pr(lt+e),mr(lt+e),Pi(!0),1}function Hc(e,i,r,s,n,c,f,a,o,u){if(t.lost||e<=0||i<=0||r<=0)return 0;const v=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>v||r>v||c<0||a<0||u<0||c>0&&(!n||n.length<c*4)||a>0&&(!f||f.length<a)||u>0&&(!o||o.length<u*24))return 0;const p=lt+e;for(let R=0;R<u;R++){const b=R*24,g=ji(o[b]),_=ji(o[b+1]),T=ji(o[b+2]),h=ji(o[b+3]),G=ji(o[b+4]),w=ji(o[b+5]),L=ji(o[b+6]);if(g===null||_===null||T===null||h===null||G===null||w===null||L===null||h===p||G===p||h>=Oi||G>=Oi||w<0||w>6||L<0||L>2||_<3||g<0||_>a-g||T<0||T>=c)return 0;const N=c-T;for(let D=0;D<_;D++){const X=f[g+D];if(X<0||X>=N)return 0}}let k=Ct.get(e),y=k;if(y&&y.isF16||u>0&&!Pc(u))return 0;let x=!1;if(!y||y.w!==i||y.h!==r||!y.wgpuTex){x=!0;let R=null;try{R=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:ot|st|Ft|Lt})}catch{if(R)try{R.destroy()}catch{}return 0}if(k&&k.wgpuTex){Mt(k),t.cancelPendingMipmap(k.wgpuTex);try{k.wgpuTex.destroy()}catch{}}const b=R.createView();y={tex:null,fb:null,wgpuTex:R,wgpuView:b,wgpuRenderView:b,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ct.set(e,y)}const K=d.createCommandEncoder();let E=null;const B=[],M=[];t.pendingMipmaps&&t.pendingMipmaps.length>0&&(E=t.pendingMipmaps.splice(0),yr(t,K,E,B,M));try{const R=K.beginRenderPass({colorAttachments:[{view:y.wgpuRenderView||y.wgpuView,loadOp:s||x?"clear":"load",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});if(R.setViewport(0,0,i,r,0,1),R.setScissorRect(0,0,i,r),u>0&&c>0&&a>0&&n&&f){const b=Math.max(16,Math.ceil(c*16/4)*4);if(!t.meshVbo||t.meshVboBytes<b){if(t.meshVbo)try{t.meshVbo.destroy()}catch{}t.meshVboBytes=Math.max(b,4096),t.meshVbo=d.createBuffer({size:t.meshVboBytes,usage:32|ct})}const g=Math.max(4,Math.ceil(a*4/4)*4);if(!t.meshIbo||t.meshIboBytes<g){if(t.meshIbo)try{t.meshIbo.destroy()}catch{}t.meshIboBytes=Math.max(g,4096),t.meshIbo=d.createBuffer({size:t.meshIboBytes,usage:16|ct})}const _=n instanceof Float32Array?n.subarray(0,c*4):Float32Array.from(n.slice(0,c*4)),T=f instanceof Uint32Array?f.subarray(0,a):Uint32Array.from(f.slice(0,a));me.writeBuffer(t.meshVbo,0,_),me.writeBuffer(t.meshIbo,0,T),R.setVertexBuffer(0,t.meshVbo),R.setIndexBuffer(t.meshIbo,"uint32");let h=-1;for(let G=0;G<u;G++){const w=G*24,L=o[w]|0,N=o[w+1]|0,D=o[w+2]|0,X=o[w+3]|0,ne=o[w+4]|0,F=o[w+5]|0,P=G*t.meshUboFloats,C=t.meshUboCpu;C[P+0]=o[w+8],C[P+1]=o[w+9],C[P+2]=o[w+10],C[P+3]=o[w+11],C[P+4]=o[w+12],C[P+5]=o[w+13],C[P+6]=o[w+14],C[P+7]=o[w+15],C[P+8]=o[w+16],C[P+9]=o[w+17],C[P+10]=o[w+18],C[P+11]=o[w+19],C[P+12]=o[w+20],C[P+13]=o[w+21],C[P+14]=o[w+22],C[P+15]=o[w+7],C[P+16]=o[w+6],C[P+17]=X>0?1:0,C[P+18]=0,C[P+19]=0,C[P+20]=0,C[P+21]=0,C[P+22]=0,C[P+23]=0,F!==h&&(R.setPipeline(Rc(F)),h=F);const U=X>0?bi(X):null,V=ne>0?bi(ne):null,re=d.createBindGroup({layout:Yl,entries:[{binding:0,resource:{buffer:t.meshUboBuf,offset:0,size:96}},{binding:1,resource:U&&U.wgpuView?U.wgpuView:t.standView},{binding:2,resource:V&&V.wgpuView?V.wgpuView:t.standView},{binding:3,resource:hi}]});R.setBindGroup(0,re,[G*t.meshUboStride]),R.drawIndexed(N,1,L,D,0)}me.writeBuffer(t.meshUboBuf,0,t.meshUboCpu.subarray(0,u*t.meshUboFloats))}R.end(),me.submit([K.finish()]),E=null,M.length>0&&hr(t,M),B.length>0&&Kt(t,B)}catch(R){return E&&(Kt(t,E),E=null),oe.log("invar webgpu meshDrawBatch error: "+R),0}return y.mipmaps&&y.mips>1&&wr(y.wgpuTex,i,r,y.mips,"rgba8unorm"),Mt(y),y.gamutP3=void 0,pr(lt+e),mr(lt+e),Pi(!0),1}function $c(e,i,r,s){if(t.lost||e<=0||i<=0||r<=0||i>16384||r>16384||!s)return 0;const n=i*r*4;if(s.byteLength<n)return 0;const c=Ct.get(e);if(c&&c.isF16)return 0;const f=s.byteLength===n?s:s.subarray(0,n),a={bytesPerRow:i*4,rowsPerImage:r};let o=c;if(!o||o.w!==i||o.h!==r||!o.wgpuTex){const u=Math.min(16384,t.device.limits&&t.device.limits.maxTextureDimension2D||8192);if(i>u||r>u)return 0;let v=null,p=null;try{v=d.createTexture({size:[i,r,1],format:"rgba8unorm",usage:ot|st|Ft|Lt}),p=v.createView(),me.writeTexture({texture:v,mipLevel:0},f,a,[i,r,1])}catch(k){if(oe.log("invar webgpu layerUploadRgba error: "+k),v)try{v.destroy()}catch{}return 0}if(c&&c.wgpuTex){Mt(c),t.cancelPendingMipmap(c.wgpuTex);try{c.wgpuTex.destroy()}catch{}}o={tex:null,fb:null,wgpuTex:v,wgpuView:p,wgpuRenderView:p,w:i,h:r,isF16:!1,mipmaps:!1,mips:1,layerGen:++l.wgpuLayerGen},Ct.set(e,o)}else{try{me.writeTexture({texture:o.wgpuTex,mipLevel:0},f,a,[i,r,1])}catch(u){return oe.log("invar webgpu layerUploadRgba error: "+u),0}o.mipmaps&&o.mips>1&&wr(o.wgpuTex,i,r,o.mips,"rgba8unorm")}return Mt(o),o.gamutP3=l.surfaceGamutP3&&l.surfaceGamutP3()?1:0,pr(lt+e),mr(lt+e),Pi(!0),1}const jc=`diagnostic(off, derivative_uniformity);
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
`,Xc=`
@vertex fn invar_custom_vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn invar_custom_fs(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
  invar_res = invar_ub.res.xy;
  return invar_frag(fc.xy / invar_res);
}
`,fl=272;let pl=null,qa=null;const Or=new Float32Array(fl/4);function Fa(e,i,r){i.failed||(i.failed=!0,!(l.stopped||t.lost||l.deviceGen!==i.gen||l.activeBackendKind!=="webgpu")&&(e.wgpu!==i||Yr&&Yr.get(e.id)!==e||(oe.log("invar webgpu custom shader "+e.id+" failed, falling back to WebGL2: "+r),li(0,()=>Xt("wgpu-custom-shader",!0)))))}const Ui=typeof d.pushErrorScope=="function"&&typeof d.popErrorScope=="function",Oa=["out-of-memory","validation","internal"];function Di(){if(!Ui)return;let e=0;try{for(let i=0;i<Oa.length;i++)d.pushErrorScope(Oa[i]),e++}catch(i){for(let r=0;r<e;r++)try{d.popErrorScope().catch(()=>{})}catch{}throw i}}function yi(){return Promise.all([d.popErrorScope(),d.popErrorScope(),d.popErrorScope()])}function dl(e,i,r){Ui&&yi().then(s=>{const n=s.find(Boolean);n&&Fa(e,i,r+": "+(n.message||n))},()=>{})}function Cs(e,i){let r=e.wgpu;if(!r||r.st!==t){pl||(pl=d.createBindGroupLayout({entries:[{binding:0,visibility:2,buffer:{type:"uniform",minBindingSize:fl}},{binding:1,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:2,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:3,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:4,visibility:2,texture:{sampleType:"float",viewDimension:"2d"}},{binding:5,visibility:2,sampler:{type:"filtering"}}]}),qa=d.createPipelineLayout({bindGroupLayouts:[pl]})),r={st:t,gen:l.deviceGen,mod:null,ubuf:null,pipes:new Map,failed:!1},e.wgpu=r,Di();try{r.mod=d.createShaderModule({label:"invar-custom-"+e.id,code:jc+e.wgsl+Xc}),r.ubuf=d.createBuffer({size:fl,usage:Ot|ct})}finally{dl(e,r,"module")}typeof r.mod.getCompilationInfo=="function"&&r.mod.getCompilationInfo().then(n=>{const c=n&&Array.isArray(n.messages)?n.messages.filter(f=>f&&f.type==="error"):[];c.length>0&&Fa(e,r,c.map(f=>`${f.lineNum}:${f.linePos} ${f.message}`).join("; "))},()=>{})}if(r.failed)return null;let s=r.pipes.get(i);if(!s){Di();try{s=d.createRenderPipeline({label:"invar-custom-"+e.id+":"+i,layout:qa,vertex:{module:r.mod,entryPoint:"invar_custom_vs"},fragment:{module:r.mod,entryPoint:"invar_custom_fs",targets:[{format:i}]},primitive:{topology:"triangle-list"}})}finally{dl(e,r,"pipeline "+i)}r.pipes.set(i,s)}return s}function Jc(e){if(t.lost||!e||!e.wgsl)return!1;try{return!!Cs(e,"rgba8unorm")}catch(i){if(oe.log("invar webgpu custom shader create error: "+i),e.wgpu&&e.wgpu.ubuf)try{e.wgpu.ubuf.destroy()}catch{}return e.wgpu=null,!1}}function Zc(e){const i=e&&e.wgpu;if(i&&(e.wgpu=null,i.ubuf&&i.st===t))try{i.ubuf.destroy()}catch{}}function Qc(e,i,r,s,n,c,f,a,o){if(t.lost||!e||!e.wgsl||i<=0||r<=0||s<=0)return 0;const u=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(r>u||s>u)return 0;const v=Math.min(4,Math.max(0,a|0)),p=lt+i;for(let G=0;G<v;G++){const w=f[G]|0;if(w===p||w>=Oi)return 0;if(w>=lt){const L=Ct.get(w-lt);if(!L||!L.wgpuTex)return 0}}const k=(o&1)!==0&&t.customF16Ok!==!1,y=(o&2)!==0;let x;try{x=Cs(e,k?"rgba16float":"rgba8unorm")}catch(G){return oe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+G),Xt("wgpu-custom-shader",!0,!0)?-1:0}if(!x)return 0;const K=Ct.get(i);let E=K;if(!E||E.w!==r||E.h!==s||!E.wgpuTex||!!E.isF16!==k||!!E.mipmaps!==y){const G=y?Hr(r,s):1,w=ot|st|Ft|Lt;let L=null,N=k;if(N)try{L=d.createTexture({size:[r,s,1],mipLevelCount:G,format:"rgba16float",usage:w})}catch{L=null,t.customF16Ok=!1,N=!1}if(!L)try{L=d.createTexture({size:[r,s,1],mipLevelCount:G,format:"rgba8unorm",usage:w})}catch{return 0}if(K&&K.wgpuTex){Mt(K),t.cancelPendingMipmap(K.wgpuTex);try{K.wgpuTex.destroy()}catch{}}const D=L.createView();E={tex:null,fb:null,wgpuTex:L,wgpuView:D,wgpuRenderView:G>1?L.createView({baseMipLevel:0,mipLevelCount:1}):D,w:r,h:s,isF16:N,mipmaps:y,mips:G,layerGen:++l.wgpuLayerGen},Ct.set(i,E)}const B=E.isF16?"rgba16float":"rgba8unorm";if(B!==(k?"rgba16float":"rgba8unorm")){try{x=Cs(e,B)}catch(G){return oe.log("invar webgpu custom shader pipeline error, falling back to WebGL2: "+G),Xt("wgpu-custom-shader",!0,!0)?-1:0}if(!x)return 0}const M=e.wgpu;Or.fill(0);const R=Math.min(64,Math.max(0,c|0));for(let G=0;G<R;G++)Or[G]=n[G];Or[64]=r,Or[65]=s;const b=d.createCommandEncoder();let g=null;const _=[],T=[];let h=null;t.pendingMipmaps&&t.pendingMipmaps.length>0&&(g=t.pendingMipmaps.splice(0),yr(t,b,g,_,T),T.length>0&&(h=new Set(T.map(G=>G.tex)))),Di();try{const G=[t.standView,t.standView,t.standView,t.standView];for(let N=0;N<v;N++){const D=f[N]|0;if(D<=0)continue;const X=Sr(bi(D),1,h);X&&X.view&&(G[N]=X.view)}const w=d.createBindGroup({layout:pl,entries:[{binding:0,resource:{buffer:M.ubuf,offset:0,size:fl}},{binding:1,resource:G[0]},{binding:2,resource:G[1]},{binding:3,resource:G[2]},{binding:4,resource:G[3]},{binding:5,resource:hi}]});me.writeBuffer(M.ubuf,0,Or);const L=b.beginRenderPass({colorAttachments:[{view:E.wgpuRenderView||E.wgpuView,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});L.setPipeline(x),L.setBindGroup(0,w),L.draw(3,1,0,0),L.end(),me.submit([b.finish()]),g=null}catch(G){return g&&Kt(t,g),oe.log("invar webgpu custom shader run error: "+G),dl(e,M,"run"),0}return dl(e,M,"run"),T.length>0&&hr(t,T),_.length>0&&Kt(t,_),E.mipmaps&&E.mips>1&&wr(E.wgpuTex,r,s,E.mips,B),Mt(E),E.gamutP3=void 0,pr(p),mr(p),Pi(!0),1}function e0(){try{const e=S&&S.info;if(e){const i=[e.vendor,e.architecture,e.device,e.description].filter(Boolean);if(i.length)return"WebGPU ("+i.join(" / ")+")"}}catch{}return"WebGPU"}const t0=typeof GPUBufferUsage<"u"?GPUBufferUsage.VERTEX:32,i0=typeof GPUBufferUsage<"u"?GPUBufferUsage.INDEX:16,Ea=typeof GPUShaderStage<"u"?GPUShaderStage.VERTEX:1,Ps=typeof GPUShaderStage<"u"?GPUShaderStage.FRAGMENT:2,Na=["clamp-to-edge","repeat","mirror-repeat"],Ia=["always","never","less","equal","less-equal","greater","not-equal","greater-equal","always"],r0=["float32","float32x2","float32x3","float32x4","uint32"],l0=["triangle-list","line-list","point-list"],s0=["none","front","back"],ml=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha"],Wa=["add","subtract","reverse-subtract","min","max"],ni=new Map,vl=new Map,Qt=new Map,Ki=new Map,Cr=new Map,a0=!!(d&&d.features&&typeof d.features.has=="function"&&d.features.has("float32-filterable"));let Yi=0,Er=null,Pr=null,oi=null,Ai=null,It=0;function Mt(e){if(!e||(e.depthSubmitSeq=(e.depthSubmitSeq||0)+1,!e.gpu3dWgpu))return;const i=e.gpu3dWgpu;if(e.gpu3dWgpu=null,i.depthTex)try{i.depthTex.destroy()}catch{}if(i.msaaColorTex)try{i.msaaColorTex.destroy()}catch{}if(i.msaaDepthTex)try{i.msaaDepthTex.destroy()}catch{}if(i.resolvedDepthTex)try{i.resolvedDepthTex.destroy()}catch{}}function n0(){It++,Cr.clear(),Yi=0;for(const e of Ct.values())Mt(e);for(const e of ni.values())if(e.buf)try{e.buf.destroy()}catch{}ni.clear(),vl.clear(),Qt.clear();for(const e of Ki.values())if(e.tex)try{e.tex.destroy()}catch{}Ki.clear(),Er=null,Pr=null,oi=null,Ai=null,!t.lost&&!l.stopped&&l.deviceGen===t.gen&&Ts()}function Ts(){if(t.lost||l.stopped||l.deviceGen!==t.gen)return Er=null,Pr=null,oi=!1,Ai=null,Promise.resolve(!1);if(oi===!0||oi===!1)return Promise.resolve(oi);if(Ai)return Ai;if(typeof d.createBindGroupLayout!="function"||typeof d.createShaderModule!="function")return oi=!1,Promise.resolve(!1);oi="pending";const e=t.gen,i=It,r=()=>t.lost||l.stopped||l.deviceGen!==e||t.gen!==e||It!==i,s=o=>{if(l.deviceGen!==e||t.gen!==e||It!==i)return!1;oe.log("invar webgpu depth resolve 4x unavailable: "+o),Er=null,Pr=null,oi=!1,Ai=null;for(const u of Ct.values())u&&u.gpu3dWgpu&&u.gpu3dWgpu.sampleCount===4&&u.gpu3dWgpu.hasDepth&&Mt(u);return!1};let n=null,c=null,f=null;Di();try{n=d.createBindGroupLayout({entries:[{binding:0,visibility:Ps,texture:{sampleType:"depth",viewDimension:"2d",multisampled:!0}}]}),c=d.createShaderModule({label:"invar-gpu3d-depth-resolve-4x",code:`
@group(0) @binding(0) var src_depth: texture_depth_multisampled_2d;
@vertex fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4<f32> {
  return vec4<f32>(select(-1.0, 3.0, vi == 1u), select(1.0, -3.0, vi == 2u), 0.0, 1.0);
}
@fragment fn fs(@builtin(position) fc: vec4<f32>) -> @builtin(frag_depth) f32 {
  return textureLoad(src_depth, vec2<i32>(fc.xy), 0);
}
`});const o=d.createPipelineLayout({bindGroupLayouts:[n]});f=d.createRenderPipeline({label:"invar-gpu3d-depth-resolve-4x",layout:o,vertex:{module:c,entryPoint:"vs"},fragment:{module:c,entryPoint:"fs",targets:[]},primitive:{topology:"triangle-list"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"always"}})}catch(o){if(Ui)try{yi().catch(()=>{})}catch{}return Promise.resolve(s(o))}const a=[];return Ui&&a.push(yi().then(o=>{const u=o.find(Boolean);if(u)throw new Error(u.message||String(u))})),c&&typeof c.getCompilationInfo=="function"&&a.push(c.getCompilationInfo().then(o=>{const u=o&&Array.isArray(o.messages)?o.messages.filter(v=>v&&v.type==="error"):[];if(u.length>0)throw new Error(u.map(v=>`${v.lineNum}:${v.linePos} ${v.message}`).join("; "))})),a.length===0?Promise.resolve(s("no async validation API available")):(Ai=Promise.all(a).then(()=>r()?!1:(Er=n,Pr=f,oi=!0,!0),o=>r()?!1:s(o)),Ai)}function Ls(){if(t.lost)return 0;oi===null&&Ts();let e=tn|As|rn;return t.customF16Ok!==!1&&(e|=Gs|qs),oi===!0&&(e|=Fs),e}function o0(e,i,r){if(t.lost||e<=0||i<0||i>3||!r||r.byteLength<=0||r.byteLength>cn)return!1;const s=i===3?16:4,n=Math.ceil(r.byteLength/s)*s,c=(i===0?t0:i===3?Ot:i0)|ct,f=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength),a=new Uint8Array(n);a.set(f);let o=null,u=!1;try{Di(),u=Ui,o=d.createBuffer({size:n,usage:c}),me.writeBuffer(o,0,a,0,n)}catch(k){if(oe.log("invar webgpu gpu3d buffer create error: "+k),o)try{o.destroy()}catch{}if(u)try{yi().catch(()=>{})}catch{}return!1}const v=ni.get(e);if(v&&v.buf)try{v.buf.destroy()}catch{}const p={buf:o,usage:i,byteLen:r.byteLength,allocSize:n,shadow:a};return ni.set(e,p),u&&Ba("buffer",0,ni,e,p,o),!0}function Ba(e,i,r,s,n,c){const f=a=>{if(!(t.lost||r.get(s)!==n)){oe.log("invar webgpu gpu3d "+e+" scope "+a),r.delete(s);try{c.destroy()}catch{}vn(i,s)}};yi().then(a=>{const o=a.find(Boolean);o&&f("error: "+(o.message||o))},a=>f("rejected: "+a))}function c0(e,i,r){if(t.lost||e<=0||i<0||!r||r.byteLength<=0)return!1;const s=ni.get(e);if(!s||!s.buf||i>s.byteLen||r.byteLength>s.byteLen-i)return!1;const n=r instanceof Uint8Array?r:new Uint8Array(r.buffer||r,r.byteOffset||0,r.byteLength);try{if((i&3)===0&&(n.byteLength&3)===0)return s.shadow&&s.shadow.set(n,i),me.writeBuffer(s.buf,i,n),!0;if(!s.shadow)return!1;s.shadow.set(n,i);const c=i&-4,f=Math.min(s.allocSize,i+n.byteLength+3&-4);return me.writeBuffer(s.buf,c,s.shadow,c,f-c),!0}catch(c){return oe.log("invar webgpu gpu3d buffer update error: "+c),!1}}function u0(e){const i=ni.get(e);if(i&&(ni.delete(e),i.buf))try{i.buf.destroy()}catch{}}function f0(e,i,r,s,n,c){if(t.lost||e<=0||i<0||i>2||r<0||r>2||s<0||s>5||n<0||n>5||c<0||c>8)return!1;const f=s===0||s===3||s===5?"nearest":"linear",a=n===0||n===3||n===5?"nearest":"linear",o=n===2||n===5?"linear":"nearest",u={addressModeU:Na[i],addressModeV:Na[r],magFilter:f,minFilter:a,mipmapFilter:o};c!==0&&(u.compare=Ia[c]);try{const v=d.createSampler(u);return vl.set(e,{samp:v,compare:c!==0,nearest:f==="nearest"&&a==="nearest"&&o==="nearest"}),!0}catch(v){return oe.log("invar webgpu gpu3d sampler create error: "+v),!1}}function p0(e){vl.delete(e)}function d0(){return Ls()!==0?"webgpu":""}function m0(e,i,r,s,n,c){if(t.lost)return!1;const f=t.device&&t.device.limits&&t.device.limits.maxTextureDimension2D||8192,a=dn(e,i,r,s,n,c,f);if(!a)return!1;const o=mn(s,i,r,a.u8,a.wantMips);if(!o)return!1;let u=null,v=null,p=!1,k=null;try{Di(),p=Ui,u=d.createTexture({size:[i,r,1],mipLevelCount:o.length,format:a.info.wgpu,usage:st|Lt});for(let x=0;x<o.length;x++){const K=o[x];me.writeTexture({texture:u,mipLevel:x},K.data,{bytesPerRow:K.w*a.info.bpp,rowsPerImage:K.h},{width:K.w,height:K.h,depthOrArrayLayers:1})}v=u.createView(),k={tex:u,view:v,w:i,h:r,fmt:s,levels:o.length};const y=Ki.get(e);if(y&&y.tex)try{y.tex.destroy()}catch{}return Ki.set(e,k),p&&(p=!1,Ba("texture",3,Ki,e,k,u)),!0}catch(y){if(u)try{u.destroy()}catch{}return oe.log("invar webgpu gpu3d texture create error: "+y),!1}finally{if(p){p=!1;try{yi().catch(()=>{})}catch{}}}}function v0(e){const i=Ki.get(e);if(i&&(Ki.delete(e),i.tex))try{i.tex.destroy()}catch{}}function _0(e){const i=e.replace(/\r\n|[\r\u000b\u000c\u0085\u2028\u2029]/g,`
`).replace(/[\u200e\u200f]/g," ");let r="",s=0;for(let n=0;n<i.length;n++){const c=i[n],f=i[n+1];if(s>0){c==="/"&&f==="*"?(s++,n++):c==="*"&&f==="/"?(s--,n++,s===0&&(r+=" ")):c===`
`&&(r+=`
`);continue}if(c==="/"&&f==="*"){s=1,n++;continue}if(c==="/"&&f==="/"){for(;n<i.length&&i[n]!==`
`;)n++;r+=`
`;continue}r+=c}return s===0?r:null}function g0(e){if(e.indexOf("")!==-1||e.indexOf("")!==-1)return null;const i=[],r=[];let s="",n=0,c=-1;for(let v=0;v<e.length;v++){const p=e[v];if(p==="{")n===0&&(s+=" "+i.length+"",c=v+1),r.push(0),n++;else if(p==="}"){if(n--,n<0||r.pop()!==0)return null;n===0&&(i.push(e.slice(c,v)),c=-1,s+=";")}else if(n===0)s+=p;else if(p==="(")r[r.length-1]++;else if(p===")")if(r[r.length-1]>0)r[r.length-1]--;else return null}if(n!==0||r.length!==0)return null;const f=[];let a=0,o=0;for(let v=0;v<s.length;v++){const p=s[v];if(p==="(")a++;else if(p===")")if(a>0)a--;else return null;else if(p===";"&&a===0){const k=s.slice(o,v).trim();k&&f.push(k),o=v+1}}if(a!==0)return null;const u=s.slice(o).trim();return u&&f.push(u),{decls:f,bodies:i}}function Va(e){const i=[];let r=0;for(;r<e.length;){for(;r<e.length&&/\s/.test(e[r]);)r++;if(e[r]!=="@")break;r++;const s=/^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(r));if(!s)return null;const n=s[0];r+=n.length;let c=null,f=r;for(;f<e.length&&/\s/.test(e[f]);)f++;if(e[f]==="("){r=f+1;const a=r;let o=1;for(;r<e.length&&o>0;)e[r]==="("?o++:e[r]===")"&&o--,r++;if(o!==0)return null;c=e.slice(a,r-1).trim()}i.push({name:n,arg:c})}return{attrs:i,rest:e.slice(r).trim()}}function x0(e){const i=new Map,r=new Map,s=()=>({kinds:i,uniformMinSizes:new Map});try{const n=_0(e);if(n===null)return s();const c=g0(n);if(!c)return s();const f=(M,R)=>M>1?Math.ceil(R/M)*M:R,a=(M,R)=>{const b=[];let g=0,_=0,T=0;for(let h=0;h<M.length;h++){const G=M[h];G==="<"?g++:G===">"?g>0&&g--:G==="("?_++:G===")"?_>0&&_--:G===R&&g===0&&_===0&&(b.push(M.slice(T,h)),T=h+1)}return b.push(M.slice(T)),b},o=new Map,u=new Map,v=new Map,p=new Map,k=[],y=(M,R,b)=>{if(p.has(R)){const g=p.get(R);g&&g.set(R,null),M.set(R,null),p.set(R,null)}else p.set(R,M),M.set(R,b)};for(let M=0;M<c.decls.length;M++){const R=Va(c.decls[M]);if(!R){if(/\bvar\b/.test(c.decls[M]))return s();continue}const b=R.rest;let g;(g=/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::\s*[^=;]+)?=\s*([\s\S]+)$/.exec(b))?y(o,g[1],g[2].trim()):(g=/^alias\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/.exec(b))?y(u,g[1],g[2].trim()):(g=/^struct\s+([A-Za-z_][A-Za-z0-9_]*)\s*\x01(\d+)\x02$/.exec(b))?y(v,g[1],c.bodies[Number(g[2])]):/^var(?:\s*<|\s+)/.test(b)&&k.push(R)}const x=(M,R)=>{const b=String(M||"").trim();if(!b)return NaN;let g=0;const _=()=>{for(;g<b.length&&/\s/.test(b[g]);)g++},T=()=>{let L=h();if(!Number.isSafeInteger(L))return NaN;for(;;){_();const N=b[g];if(N!=="+"&&N!=="-")break;g++;const D=h();if(!Number.isSafeInteger(D))return NaN;if(L=N==="+"?L+D:L-D,!Number.isSafeInteger(L))return NaN}return L},h=()=>{let L=G();if(!Number.isSafeInteger(L))return NaN;for(;;){_();const N=b[g];if(N!=="*"&&N!=="/"&&N!=="%")break;g++;const D=G();if(!Number.isSafeInteger(D))return NaN;if((N==="/"||N==="%")&&D===0)return NaN;if(L=N==="*"?L*D:N==="/"?Math.trunc(L/D):L%D,!Number.isSafeInteger(L))return NaN}return L},G=()=>{if(_(),b[g]==="+")return g++,G();if(b[g]==="-"){g++;const D=G();return Number.isSafeInteger(D)?-D:NaN}if(b[g]==="("){g++;const D=T();return _(),b[g]!==")"?NaN:(g++,D)}const L=b.slice(g);let N;if(N=/^(0[xX][0-9a-fA-F]+)(?:[ui]\b)?/.exec(L)){if(L[N[0].length]===".")return NaN;g+=N[0].length;const D=parseInt(N[1],16);return Number.isSafeInteger(D)?D:NaN}if(N=/^(\d+)(?:[ui]\b)?/.exec(L)){if(L[N[0].length]===".")return NaN;g+=N[0].length;const D=parseInt(N[1],10);return Number.isSafeInteger(D)?D:NaN}if(N=/^([A-Za-z_][A-Za-z0-9_]*)/.exec(L)){const D=N[1];if(g+=D.length,_(),b[g]==="("||!o.has(D)||o.get(D)===null||R.has(D))return NaN;R.add(D);const X=x(o.get(D),R);return R.delete(D),X}return NaN},w=T();return _(),g===b.length&&Number.isSafeInteger(w)?w:NaN},K=new Map,E=(M,R)=>{const b=String(M||"").replace(/\s+/g,"");if(!b)return null;if(K.has(b))return K.get(b);if(u.has(b)){const _=u.get(b);if(_===null||R.has("a:"+b))return null;R.add("a:"+b);const T=E(_,R);return R.delete("a:"+b),T&&K.set(b,T),T}let g=null;if(b==="f32"||b==="i32"||b==="u32")g={align:4,size:4};else if(b==="f16")g={align:2,size:2};else{let _;if(_=/^vec([234])([fiuh])$/.exec(b)){const T=Number(_[1]),h=_[2]==="h"?2:4;g={align:(T===2?2:4)*h,size:T*h}}else if(_=/^vec([234])<([fiu]32|f16)>$/.exec(b)){const T=Number(_[1]),h=_[2]==="f16"?2:4;g={align:(T===2?2:4)*h,size:T*h}}else if(_=/^mat([234])x([234])([fh])$/.exec(b)){const T=Number(_[1]),h=Number(_[2]),G=_[3]==="h"?2:4,w=(h===2?2:4)*G;g={align:w,size:T*f(w,h*G)}}else if(_=/^mat([234])x([234])<(f32|f16)>$/.exec(b)){const T=Number(_[1]),h=Number(_[2]),G=_[3]==="f16"?2:4,w=(h===2?2:4)*G;g={align:w,size:T*f(w,h*G)}}else if(b.startsWith("array<")&&b.endsWith(">")){const T=b.slice(6,-1),h=a(T,",");if(h.length!==2)return null;const G=x(h[1],new Set);if(!(G>0))return null;const w=E(h[0],R);if(!w)return null;const L=f(w.align,w.size);g={align:w.align,size:G*L}}else if(v.has(b)){const T=v.get(b);if(T===null||R.has("s:"+b))return null;R.add("s:"+b);const h=a(T,",");let G=0,w=1,L=!0;for(let N=0;N<h.length;N++){const D=h[N].trim();if(!D)continue;const X=Va(D);if(!X){L=!1;break}let ne=null,F=null;for(let re=0;re<X.attrs.length;re++){const J=X.attrs[re];if(J.name==="align"){const Q=x(J.arg,new Set);if(!(Q>0)||(Q&Q-1)!==0||ne!==null){L=!1;break}ne=Q}else if(J.name==="size"){const Q=x(J.arg,new Set);if(!(Q>0)||F!==null){L=!1;break}F=Q}}if(!L)break;const P=/^[A-Za-z_][A-Za-z0-9_]*\s*:\s*(.+)$/.exec(X.rest);if(!P){L=!1;break}const C=E(P[1],R);if(!C){L=!1;break}const U=ne!==null?ne:C.align;if(U<C.align){L=!1;break}const V=F!==null?F:C.size;if(V<C.size){L=!1;break}G=f(U,G)+V,U>w&&(w=U)}R.delete("s:"+b),L&&G>0&&(g={align:w,size:f(w,G)})}}return g&&K.set(b,g),g},B=new Set;for(let M=0;M<k.length;M++){const{attrs:R,rest:b}=k[M],g=/^var(?:\s*<\s*([^>]+?)\s*>)?\s+[A-Za-z_][A-Za-z0-9_]*\s*:\s*([\s\S]+)$/.exec(b),_=g?!!(g[1]&&g[1].split(",")[0].trim()==="uniform"):/^var\s*<\s*uniform\b/.test(b);if(!g){if(_)return s();continue}let T=null,h=null,G=!1;for(let N=0;N<R.length;N++){const D=R[N];D.name==="group"?T?G=!0:T=D:D.name==="binding"&&(h?G=!0:h=D)}if(G||!!T!=!!h){if(_)return s();continue}if(!T)continue;const w=x(T.arg,new Set);if(!Number.isSafeInteger(w)){if(_)return s();continue}if(w!==0)continue;const L=x(h.arg,new Set);if(!Number.isSafeInteger(L)||L<0){if(_)return s();continue}if(B.has(L)||i.has(L)?(B.add(L),i.delete(L)):i.set(L,g[2].replace(/\s+/g,"")),_)if(B.has(L)||r.has(L))r.set(L,0);else{const N=E(g[2],new Set);r.set(L,N&&N.size>0?N.size:0)}else B.has(L)&&r.has(L)&&r.set(L,0)}}catch{return s()}return{kinds:i,uniformMinSizes:r}}function Ka(e){if(!(e>0))return;const i=Cr.get(e);Cr.delete(e),i&&(i.sealed=!0,i.pendingChecks<=0&&(i.settled=!0,i.failed||(i.entries=null)))}function b0(e){const i=e|0;if(i<=0){const r=Yi;Yi=0,Ka(r);return}Yi>0&&Yi!==i&&Ka(Yi),Yi=i,Cr.has(i)||Cr.set(i,Ms(!1))}function _l(e,i){if(!e||e.failed)return;if(e.failed=!0,e.sealed&&e.pendingChecks<=0&&(e.settled=!0),l.deviceGen!==e.gen||It!==e.resetGen){e.entries=null;return}const r=e.entries;if(e.entries=null,r)for(let s=r.length-1;s>=0;s--){const n=r[s];n.rec.failed=!0,n.rec.pipe=null,Qt.get(n.id)===n.rec&&(n.prev!==void 0?Qt.set(n.id,n.prev):Qt.delete(n.id))}oe.log("invar webgpu gpu3d pipeline batch rolled back: "+i),oe.requestFrame()}function Tr(e){e.pendingChecks--,e.sealed&&e.pendingChecks<=0&&(e.settled=!0,e.failed||(e.entries=null),oe.requestFrame())}function h0(e,i,r){if(!e.wgslSrc)return null;const s=t.device&&t.device.limits||{},n=s.maxVertexBufferArrayStride||2048,c=s.maxVertexAttributes||16,f=s.maxVertexBuffers||8;if(e.colorFormat===3&&t.customF16Ok===!1||e.streams.length>f||e.attrs.length>c)return null;for(let _=0;_<e.streams.length;_++){const T=e.streams[_];if(T.stride>n||T.stride%4!==0)return null;for(let h=0;h<T.attrs.length;h++)if(T.attrs[h].offset%4!==0)return null}const{kinds:a,uniformMinSizes:o}=x0(e.wgslSrc),u=new Map,v=new Map,p=new Set,k=new Set;for(const _ of e.textureBindings){const T=a.get(16+_.texSlot)||"texture_2d<f32>",h=T.startsWith("texture_depth_");u.set(_.texSlot,h?"depth":T.includes("<u32>")?"uint":T.includes("<i32>")?"sint":"float"),(a.get(32+_.sampSlot)||"sampler")==="sampler_comparison"?v.set(_.sampSlot,"comparison"):(h?p.add(_.sampSlot):k.add(_.sampSlot),v.has(_.sampSlot)||v.set(_.sampSlot,"filtering"))}for(const _ of p)!k.has(_)&&v.get(_)!=="comparison"&&v.set(_,"non-filtering");const y=[],x=Ea|Ps;let K=!1;for(const _ of e.uniformBlocks){const T=o.get(_.slot)||0;if(T>0){const h=Math.ceil(T/16)*16;y.push({binding:_.slot,visibility:x,buffer:{type:"uniform",minBindingSize:h}})}else K=!0,y.push({binding:_.slot,visibility:x,buffer:{type:"uniform"}})}for(const[_,T]of u)y.push({binding:16+_,visibility:x,texture:{sampleType:T,viewDimension:"2d"}});for(const[_,T]of v)y.push({binding:32+_,visibility:x,sampler:{type:T}});const E=e.streams.map(_=>({arrayStride:_.stride,stepMode:_.stepMode===1?"instance":"vertex",attributes:_.attrs.map(T=>({shaderLocation:T.location,format:r0[T.format],offset:T.offset}))})),B={format:e.colorFormat===3?"rgba16float":"rgba8unorm"};if(e.blendEnabled){const _=Wa[e.opRgb],T=Wa[e.opAlpha],h=_==="min"||_==="max",G=T==="min"||T==="max";B.blend={color:{operation:_,srcFactor:h?"one":ml[e.srcRgb],dstFactor:h?"one":ml[e.dstRgb]},alpha:{operation:T,srcFactor:G?"one":ml[e.srcAlpha],dstFactor:G?"one":ml[e.dstAlpha]}}}const M={label:"invar-gpu3d-"+i,vertex:{module:null,entryPoint:e.wgslVs||"vs_main",buffers:E},fragment:{module:null,entryPoint:e.wgslFs||"fs_main",targets:[B]},primitive:{topology:l0[e.topology],cullMode:s0[e.cullMode],frontFace:e.frontFace===1?"cw":"ccw"},multisample:{count:e.sampleCount}};if(e.hasDepth){const _={format:"depth32float",depthWriteEnabled:!!e.depthWrite,depthCompare:e.depthTest?Ia[e.depthCompare]:"always"};e.polygonOffsetEnabled&&e.topology===0&&(_.depthBias=Math.trunc(e.polygonOffsetUnits),_.depthBiasSlopeScale=e.polygonOffsetFactor),M.depthStencil=_}const R={id:i,gen:l.deviceGen,resetGen:It,desc:e,bgl:null,pipe:null,mod:null,pipeDescBase:null,failed:!1,texSlots:u,sampSlots:v,uniformMinSizes:o,unverifiedUniform:K,batch:r,variants:null},b=(_,T)=>{l.deviceGen!==R.gen||It!==R.resetGen||_l(r,"pipe "+R.id+" "+_+": "+T)};let g=!1;try{Di(),g=Ui;const _=d.createBindGroupLayout({entries:y}),T=d.createPipelineLayout({bindGroupLayouts:[_]}),h=d.createShaderModule({label:"invar-gpu3d-mod-"+i,code:e.wgslSrc});M.layout=T,M.vertex.module=h,M.fragment.module=h,R.bgl=_,R.mod=h,R.pipeDescBase=M;let G=Promise.resolve();typeof h.getCompilationInfo=="function"&&(r.pendingChecks++,G=h.getCompilationInfo().then(w=>{const L=w&&Array.isArray(w.messages)?w.messages.filter(N=>N&&N.type==="error"):[];L.length>0&&b("WGSL error",L.map(N=>`${N.lineNum}:${N.linePos} ${N.message}`).join("; ")),Tr(r)},w=>{t.lost||b("WGSL compilationInfo rejected",w),Tr(r)})),fr>=0||globalThis.__mbrender||typeof d.createRenderPipelineAsync!="function"?R.pipe=d.createRenderPipeline(M):(r.pendingChecks++,r.compiling=!0,d.createRenderPipelineAsync(M).then(w=>{R.pipe=w,Tr(r)},w=>G.then(()=>{b("pipeline error",w&&w.message||w),Tr(r)})))}catch(_){oe.log("invar webgpu gpu3d pipeline create error: "+_),R.failed=!0,R.pipe=null}return g&&(r.pendingChecks++,yi().then(_=>{const T=_.find(Boolean);T&&b("pipeline scope error",T.message||T),Tr(r)},_=>{t.lost||b("pipeline scope rejected",_),Tr(r)})),R.failed?null:R}function zs(e){const i=Qt.get(e);return!i||i.failed||i.gen!==l.deviceGen||i.resetGen!==It?-1:i.batch.compiling&&!i.batch.settled?0:i.pipe?1:-1}function y0(e){const i=zs(e),r=i===1?Qt.get(e).variants:null;if(r){for(const s of r.values())if(s.compiling)return 0}return i}function w0(e,i){if(t.lost||e<=0)return!1;const r=un(i);return r?Ya([e],[r],Ms(!0)):!1}function Ms(e){return{failed:!1,settled:!1,sealed:e,compiling:!1,pendingChecks:0,entries:[],gen:l.deviceGen,resetGen:It}}function S0(e,i){if(t.lost)return!1;const r=Yi,s=r>0&&Cr.get(r)||null;if(s&&(s.failed||s.gen!==l.deviceGen||s.resetGen!==It))return!1;const n=fn(e,i);return n?n.length===0?!0:Ya(e,n,s||Ms(!0)):(s&&_l(s,"invalid batch frame"),!1)}function Ya(e,i,r){const s=r.sealed?null:r;for(let c=0;c<i.length;c++){const f=e[c]|0,a=Qt.get(f);if(a&&a.batch&&a.batch!==r&&!a.batch.settled)return s&&_l(s,"overlapping pending pipeline id "+f),!1}const n=[];for(let c=0;c<i.length;c++){const f=e[c]|0,a=Qt.has(f)?Qt.get(f):void 0,o=h0(i[c],f,r);if(!o){for(let u=0;u<n.length;u++)n[u].rec.failed=!0,n[u].rec.pipe=null;return s?_l(s,"pipe "+f+" synchronous create failed"):(r.failed=!0,r.sealed&&r.pendingChecks<=0&&(r.settled=!0),r.entries=null),!1}n.push({id:f,rec:o,prev:a})}r.entries||(r.entries=[]);for(let c=0;c<n.length;c++){const f=n[c];r.entries.push(f),Qt.set(f.id,f.rec)}return r.sealed&&r.pendingChecks<=0&&!r.failed&&(r.settled=!0,r.entries=null),!0}function k0(e){Qt.delete(e)}function C0(e,i,r,s,n,c,f){if(!n&&c===1)return Mt(e),!0;const a=e.gpu3dWgpu;if(a&&a.w===i&&a.h===r&&a.format===s&&a.colorTex===e.wgpuTex&&a.hasDepth===n&&a.sampleCount===c&&(!n||c!==4||!!a.resolvedDepthTex===f))return!0;Mt(e);const o={w:i,h:r,format:s,colorTex:e.wgpuTex,mips:e.mips||1,hasDepth:n,sampleCount:c,depthTex:null,depthView:null,msaaColorTex:null,msaaColorView:null,msaaDepthTex:null,msaaDepthView:null,resolvedDepthTex:null,resolvedDepthView:null};try{c===4?(o.msaaColorTex=d.createTexture({size:[i,r,1],sampleCount:4,format:s,usage:ot}),o.msaaColorView=o.msaaColorTex.createView(),n&&(o.msaaDepthTex=d.createTexture({size:[i,r,1],sampleCount:4,format:"depth32float",usage:ot|st}),o.msaaDepthView=o.msaaDepthTex.createView({aspect:"depth-only"}),f&&(o.resolvedDepthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:ot|st}),o.resolvedDepthView=o.resolvedDepthTex.createView({aspect:"depth-only"})))):n&&(o.depthTex=d.createTexture({size:[i,r,1],sampleCount:1,format:"depth32float",usage:ot|st}),o.depthView=o.depthTex.createView({aspect:"depth-only"}))}catch(u){return oe.log("invar webgpu gpu3d attachment alloc error: "+u),e.gpu3dWgpu=o,Mt(e),!1}return e.gpu3dWgpu=o,!0}function P0(e,i,r,s,n){if(e<=0||e>=Oi-lt)return!1;const c=()=>{const C=Ct.get(e);C&&Mt(C)},f=()=>(c(),!1);if(t.lost||i<=0||r<=0)return f();const a=t.device.limits&&t.device.limits.maxTextureDimension2D||8192;if(i>a||r>a)return f();const o=(s&ln)!==0,u=(s&sn)!==0,v=(s&an)!==0?4:1,p=(s&nn)!==0,k=Ls();if(v===4&&!(k&As)||o&&!(k&Gs)||o&&v===4&&!(k&qs))return f();const y=(k&Fs)!==0,x=pn(n,i,r,e,u,v,k);if(!x)return f();const K=o?"rgba16float":"rgba8unorm",E=p?Hr(i,r):1;let B=Ct.get(e),M=B;const R=!M||!M.wgpuTex||M.w!==i||M.h!==r||!!M.isF16!==o||!!M.mipmaps!==p||(M.mips||1)!==E,b=[];let g=!1;for(let C=0;C<x.draws.length;C++){const U=x.draws[C],V=Qt.get(U.pipeId),re=zs(U.pipeId);if(re<0)return f();re===0&&(g=!0);const J=V.desc;if(J.colorFormat===3!==o||J.hasDepth!==u||J.sampleCount!==v||U.vbIds.length<J.streams.length)return f();const Q=[];for(let q=0;q<J.streams.length;q++){const z=ni.get(U.vbIds[q]);if(!z||!z.buf||z.usage!==0)return f();Q.push(z)}let H=null;if(U.ibId>0){if(H=ni.get(U.ibId),!H||!H.buf||H.usage!==(U.ibU32?2:1))return f();if(U.count>0&&U.instCount>0){const q=U.ibU32?4:2,z=U.first*q,A=U.count*q;if(z<0||A<0||z>H.byteLen||A>H.byteLen-z)return f()}}const O=new Map;for(const q of U.uniforms){const z=ni.get(q.bufId);if(!z||!z.buf||z.usage!==3||!(z.byteLen>0)||!(z.allocSize>0))return f();O.set(q.slot,z)}const j=new Map,xe=new Map,se=new Map;for(const q of U.textures){const z=vl.get(q.sid);if(!z||!z.samp||se.has(q.sslot)&&se.get(q.sslot)!==q.sid)return f();j.set(q.tslot,q),se.set(q.sslot,q.sid),xe.set(q.sslot,z)}const ue=[];if(u&&V.unverifiedUniform)return f();for(const q of J.uniformBlocks){const z=O.get(q.slot);if(!z)return f();const A=V.uniformMinSizes&&V.uniformMinSizes.get(q.slot)||0;if(A>0&&z.byteLen<A)return f();ue.push({kind:"buf",binding:q.slot,buf:z.buf})}for(const[q]of V.texSlots){const z=j.get(q);if(!z)return f();ue.push({kind:"tex",binding:16+q,tid:z.tid})}for(const[q]of V.sampSlots){const z=xe.get(q);if(!z)return f();ue.push({kind:"samp",binding:32+q,samp:z.samp})}b.push({dr:U,rec:V,vbs:Q,ib:H,bgPlan:ue,sMap:xe})}for(const C of b){let U=0,V=0;const re=C.sMap;for(const J of C.bgPlan)if(J.kind==="tex")if(J.tid>=Vr){if(J.tid===Vr||J.tid>=Vr+en+1)return f();const Q=Ki.get(J.tid-Vr);if(!Q||!Q.view)return f();if(J.view=Q.view,Q.fmt===6){const H=J.binding-16;for(const O of C.rec.desc.textureBindings){if(O.texSlot!==H)continue;const j=re.get(O.sampSlot);if(!j||j.compare||!j.nearest)return f();a0||(U|=1<<O.texSlot,V|=1<<O.sampSlot)}}}else if(J.tid>=Oi){const Q=J.tid-Oi,H=Ct.get(Q),O=H&&H.gpu3dWgpu;if(!H||!O||!O.hasDepth||O.colorTex!==H.wgpuTex||O.w!==H.w||O.h!==H.h||O.mips!==(H.mips||1))return H&&Mt(H),f();if(O.sampleCount===4){if(!y||!O.resolvedDepthView)return f();J.view=O.resolvedDepthView}else{if(!O.depthView)return f();J.view=O.depthView}const j=J.binding-16;if(C.rec.texSlots.get(j)==="float")for(const xe of C.rec.desc.textureBindings){if(xe.texSlot!==j)continue;const se=re.get(xe.sampSlot);if(!se||se.compare||!se.nearest)return f();U|=1<<xe.texSlot,V|=1<<xe.sampSlot}}else{const Q=bi(J.tid);if(!Q||!Q.wgpuView||M&&Q.wgpuTex&&Q.wgpuTex===M.wgpuTex)return f();J.src=Q}if(C.bgl=C.rec.bgl,C.pipe=C.rec.pipe,U!==0&&zs(C.dr.pipeId)===1){for(const H of C.rec.desc.textureBindings)if((V&1<<H.sampSlot)!==0){const O=re.get(H.sampSlot);if(!O||O.compare||!O.nearest)return f()}const J=U+":"+V;C.rec.variants||(C.rec.variants=new Map);let Q=C.rec.variants.get(J);if(!Q){if(!C.rec.mod||!C.rec.pipeDescBase)return f();const H=Ea|Ps,O=[];for(const A of C.rec.desc.uniformBlocks){const ie=C.rec.uniformMinSizes&&C.rec.uniformMinSizes.get(A.slot)||0;ie>0?O.push({binding:A.slot,visibility:H,buffer:{type:"uniform",minBindingSize:Math.ceil(ie/16)*16}}):O.push({binding:A.slot,visibility:H,buffer:{type:"uniform"}})}for(const[A,ie]of C.rec.texSlots){const Le=(U&1<<A)!==0?"unfilterable-float":ie;O.push({binding:16+A,visibility:H,texture:{sampleType:Le,viewDimension:"2d"}})}for(const[A,ie]of C.rec.sampSlots){const Le=(V&1<<A)!==0&&ie!=="comparison"?"non-filtering":ie;O.push({binding:32+A,visibility:H,sampler:{type:Le}})}const j=Q={bgl:null,pipe:null,failed:!1,compiling:!1,gen:l.deviceGen,resetGen:It},xe=()=>!t.lost&&l.deviceGen===j.gen&&It===j.resetGen,se=A=>{j.failed||!xe()||(j.failed=!0,j.pipe=null,oe.log("invar webgpu gpu3d unfilterable variant error: "+(A&&A.message||A)))};let ue=!1,q=null;try{Di(),ue=Ui,j.bgl=d.createBindGroupLayout({entries:O});const A=d.createPipelineLayout({bindGroupLayouts:[j.bgl]}),ie=Object.assign({},C.rec.pipeDescBase,{layout:A});fr>=0||globalThis.__mbrender||typeof d.createRenderPipelineAsync!="function"?j.pipe=d.createRenderPipeline(ie):(j.compiling=!0,q=d.createRenderPipelineAsync(ie))}catch(A){j.compiling=!1,se(A)}const z=ue?yi().then(A=>{const ie=A.find(Boolean);ie&&se(ie)},se):null;q&&Promise.all([q.then(A=>{j.pipe=A},se),z]).then(()=>{j.compiling=!1,xe()&&oe.requestFrame()}),C.rec.variants.set(J,Q)}if(Q.compiling){g=!0;continue}if(Q.failed||!Q.pipe||!Q.bgl)return f();C.bgl=Q.bgl,C.pipe=Q.pipe}}if(g)return on;let _=0;const T=l.deviceGen,h=It;let G=null,w=M,L=null;const N=[],D=[];let X=null,ne=!1,F=null,P=null;try{if(Di(),ne=Ui,R){const H=ot|st|Ft|Lt;F=d.createTexture({size:[i,r,1],mipLevelCount:E,format:K,usage:H});const O=F.createView(),j=E>1?F.createView({baseMipLevel:0,mipLevelCount:1}):O,xe={tex:null,fb:null,wgpuTex:F,wgpuView:O,wgpuRenderView:j,w:i,h:r,isF16:o,mipmaps:p,mips:E,layerGen:++l.wgpuLayerGen};if(B&&B.wgpuTex){Mt(B),t.cancelPendingMipmap(B.wgpuTex);try{B.wgpuTex.destroy()}catch{}pr(lt+e),mr(lt+e)}F=null,M=xe,w=M,Ct.set(e,M)}if(!C0(M,i,r,K,u,v,y))return f();_=M.depthSubmitSeq=(M.depthSubmitSeq||0)+1,G=M.gpu3dWgpu;const C=d.createCommandEncoder();t.pendingMipmaps&&t.pendingMipmaps.length>0&&(L=t.pendingMipmaps.splice(0),yr(t,C,L,N,D),D.length>0&&(X=new Set(D.map(H=>H.tex))));const U=M.gpu3dWgpu,V=M.wgpuRenderView||M.wgpuView,J={colorAttachments:[v===4?{view:U.msaaColorView,resolveTarget:V,loadOp:"clear",storeOp:"discard",clearValue:{r:x.cc[0],g:x.cc[1],b:x.cc[2],a:x.cc[3]}}:{view:V,loadOp:x.hasCc||R?"clear":"load",storeOp:"store",clearValue:x.hasCc?{r:x.cc[0],g:x.cc[1],b:x.cc[2],a:x.cc[3]}:{r:0,g:0,b:0,a:0}}]};u&&(J.depthStencilAttachment={view:v===4?U.msaaDepthView:U.depthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:x.cd});const Q=C.beginRenderPass(J);Q.setViewport(x.vx,x.vy,x.vw,x.vh,0,1);for(const H of b){const{dr:O,rec:j,vbs:xe,ib:se,bgPlan:ue}=H;if(O.count===0||O.instCount===0)continue;let q=x.vx,z=x.vy,A=x.vx+x.vw,ie=x.vy+x.vh;if(O.hasSc&&(q=Math.max(0,O.sx),z=Math.max(0,O.sy),A=Math.min(i,O.sx+O.sw),ie=Math.min(r,O.sy+O.sh),A<=q||ie<=z))continue;Q.setScissorRect(q,z,A-q,ie-z),Q.setPipeline(H.pipe||j.pipe);const Le=[];for(const Se of ue)if(Se.kind==="buf")Le.push({binding:Se.binding,resource:{buffer:Se.buf}});else if(Se.kind==="samp")Le.push({binding:Se.binding,resource:Se.samp});else if(Se.view)Le.push({binding:Se.binding,resource:Se.view});else{const Me=Sr(Se.src,1,X);Le.push({binding:Se.binding,resource:Me&&Me.view?Me.view:t.standView})}const $e=d.createBindGroup({layout:H.bgl||j.bgl,entries:Le});Q.setBindGroup(0,$e);for(let Se=0;Se<xe.length;Se++)Q.setVertexBuffer(Se,xe[Se].buf);se?(Q.setIndexBuffer(se.buf,O.ibU32?"uint32":"uint16"),Q.drawIndexed(O.count,O.instCount,O.first,0,0)):Q.draw(O.count,O.instCount,O.first,0)}if(Q.end(),v===4&&u&&y&&U.msaaDepthView&&U.resolvedDepthView&&Pr){const H=C.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:U.resolvedDepthView,depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:1}});H.setViewport(0,0,i,r,0,1),H.setScissorRect(0,0,i,r),H.setPipeline(Pr);const O=d.createBindGroup({layout:Er,entries:[{binding:0,resource:U.msaaDepthView}]});H.setBindGroup(0,O),H.draw(3,1,0,0),H.end()}me.submit([C.finish()]),L=null,ne&&(P=yi(),ne=!1)}catch(C){if(F){try{F.destroy()}catch{}F=null}return L&&(Kt(t,L),L=null),oe.log("invar webgpu gpu3d pass error: "+C),f()}finally{if(ne){ne=!1;try{yi().catch(()=>{})}catch{}}}if(P){const C=U=>{t.lost||l.deviceGen!==T||It!==h||(oe.log("invar webgpu gpu3d pass scope "+U),Ct.get(e)===w&&(w.gpu3dWgpu===G&&w.depthSubmitSeq===_&&Mt(w),_n(e)))};P.then(U=>{const V=U.find(Boolean);V&&C("error: "+(V.message||V))},U=>C("rejected: "+U))}return D.length>0&&hr(t,D),N.length>0&&Kt(t,N),M.mipmaps&&M.mips>1&&wr(M.wgpuTex,i,r,M.mips,K),M.gamutP3=void 0,pr(lt+e),mr(lt+e),Pi(!0),!0}const Ha={kind:"webgpu",state:t,info:e0,readCanvasRgba:()=>{throw new Error("H.renderPixels() is synchronous WebGL2-only; use await H.renderPixelsAsync() for WebGPU.")},readCanvasRgbaAsync:async()=>{const e=l.wgpuWin,i=l.winActive;if(!e)return null;const r=l.canvas.width|0,s=l.canvas.height|0;if(!!!(e.cv&&e.cvOk&&!e.cv.ride&&e.cv.w===r&&e.cv.h===s&&e.cvDpr===l.dpr)&&l.lastKept&&ks(!0,null,l.lastN,l.lastR,l.lastG,l.lastB,!0),!e.cv||!e.cvOk||e.cv.ride||e.cv.w!==r||e.cv.h!==s||e.cvDpr!==l.dpr)return null;const c=await ql(e.cv.tex,e.cv.w,e.cv.h,I==="bgra8unorm",!1,e.cv.view,I);return!c||i!==0&&(!si[i]||si[i].closed||si[i].wgpuWin!==e)||i===0&&(si[0]?si[0].wgpuWin!==e&&l.wgpuWin!==e:l.wgpuWin!==e)?null:c},drive:e=>e===11?l.contextAnew:!1,present:Vc,canPresentQuiet:Wc,presentFromCache:Kc,renderDirty:Jn,renderScrollShift:Zn,glassLightAngle:Xn,isLost:()=>t.lost,warmCorePipelines:_c,layerRender:Yc,meshDrawBatch:Hc,layerUploadRgba:$c,shaderCreate:Jc,shaderRun:Qc,shaderDestroy:Zc,gpu3dCaps:Ls,gpu3dBackendName:d0,gpu3dBufferCreate:o0,gpu3dBufferUpdate:c0,gpu3dBufferDestroy:u0,gpu3dTextureCreate:m0,gpu3dTextureDestroy:v0,gpu3dSamplerCreate:f0,gpu3dSamplerDestroy:p0,gpu3dPipelineCreate:w0,gpu3dPipelinesCreate:S0,gpu3dPipelineStatus:y0,gpu3dBatchGroupSet:b0,gpu3dPipelineDestroy:k0,gpu3dPassRun:P0,gpu3dDestroyLayer:Mt,gpu3dReset:n0};return t.backend=Ha,Ts(),Ha}function Go(m,S,d,te,I,$){return l.wgpuState&&l.wgpuState.backend?l.wgpuState.backend.layerRender(m,S,d,te,I,$):0}async function qo(m){const S=m|0,d=Ct.get(S);if(!d||!d.wgpuTex||!(d.w>0&&d.h>0))return null;const te=d.layerGen,I=await ql(d.wgpuTex,d.w,d.h,!1,!!d.isF16);if(!I)return null;const $=Ct.get(S);return!$||$!==d||$.layerGen!==te?null:I}function Fo(m){if(!Fn())return!1;const S=l.wgpuState.device,d=l.deviceGen,te=typeof S.pushErrorScope=="function"&&typeof S.popErrorScope=="function";let I=!1;try{const $=m.canvas.getContext("webgpu");if(!$)return!1;if(te&&(S.pushErrorScope("validation"),S.pushErrorScope("out-of-memory"),S.pushErrorScope("internal"),I=!0),$.configure({device:S,format:l.wgpuState.surfFmt,alphaMode:"premultiplied",usage:ot}),l.wgpuWin={ctx:$,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},m.wgpuWin=l.wgpuWin,I){I=!1;const we=de=>{if(!(l.stopped||l.deviceGen!==d||m.closed||m.closing)){oe.log(de),In(m,!0);try{m.win.close()}catch{}}};Promise.all([S.popErrorScope(),S.popErrorScope(),S.popErrorScope()]).then(de=>{const Ye=de.find(Boolean);Ye&&we("invar webgpu popup configure scope error: "+(Ye.message||Ye))},de=>{we("invar webgpu popup configure scope rejected: "+de)})}return typeof l.applyCurrentWinColorGamut=="function"&&l.applyCurrentWinColorGamut(),!0}catch{return I&&Promise.all([S.popErrorScope(),S.popErrorScope(),S.popErrorScope()]).catch(()=>{}),!1}}async function Oo(m){try{const S=m.createShaderModule({label:"invar-basic",code:wo});if(S&&typeof S.getCompilationInfo=="function"){const d=await S.getCompilationInfo();if(d&&Array.isArray(d.messages)&&d.messages.some(te=>te&&te.type==="error")){const te=d.messages.filter(I=>I&&I.type==="error").map(I=>`${I.lineNum}:${I.linePos} ${I.message}`).join("; ");return oe.log("invar webgpu invar-basic compile error: "+te),{ok:!1,reason:"wgpu-shader-compile-error"}}}return{ok:!0,mod:S}}catch{return{ok:!1,reason:"wgpu-shader-compile-error"}}}return{compileCoreShader:Oo,createWebGPUBackend:Ao,destroyWgpuWin:Gl,destroyWgpuDevice:Po,wgpuUploadRgbaTexture:To,wgpuUploadBitmapTexture:Lo,wgpuUploadStream:zo,wgpuPutGlyph:Mo,wgpuAtlasPut:Ro,wgpuAtlasResizePages:Uo,wgpuLayerRender:Go,wgpuLayerReadRgbaAsync:qo,wgpuSetupPopupWindow:Fo}}typeof globalThis<"u"&&(globalThis.__mbhost&&typeof globalThis.__mbhost._registerWebGPUFactory=="function"?globalThis.__mbhost._registerWebGPUFactory(4,Us):globalThis.__invarPendingWebGPU={abi:4,factory:Us})})();
