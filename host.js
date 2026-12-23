(()=>{const n1='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',a1='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',i1='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',cc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",fc=new URLSearchParams(location.search),x={},o1=typeof document<"u"?String(document.title||"").trim():"";let zd=null,jl=null;const uc=new Map,l1=e=>{const r=(jl?jl.get(e):null)??fc.get(e);if(r==null&&e.startsWith("INVAR_")){const n="MBUI_"+e.slice(6);return(jl?jl.get(n):null)??fc.get(n)??""}return r??""};x.env=e=>{const t=typeof location<"u"?location.search:"";t!==zd&&(zd=t,jl=t?new URLSearchParams(t):null,uc.clear());const r=String(e);if(uc.has(r))return uc.get(r);const n=l1(r);return uc.set(r,n),n};let Ee=null,t0=0;const $l=13,Ha=20,Ql=21,Rr=22,r0=Rr+1,Va=Rr+2,dc=[0,2,7,11,Ha],To=[];dc.forEach((e,t)=>{To[e]=Va+1+t});const Ln=Va+1+dc.length,jr=8,Ar=32,Ro=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function n0(){return Array.from({length:Ar},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let $,a,Dn,$r,a0,_t=new Array(Ln).fill(null),Ya,Jl,Zn,Zl,es,ts,rs,vt=0,it=null,ea=new Array(jr+1).fill(null),ta,pc,Qr,Ao=0,Mo,ns=null,er,we,tt,hr,tr=1,Ct=[[0,0]],i0=256,as=null,ko=null,So=!1,Jr=null,Zr=null,en=new Array(jr+1).fill(null),_r=null,gr=null,Mr=0,ja=!1,ra=0,$a=!1,Te=null,ke=null,Ut=0,na=!1,tn=null,rr=0,qt=0,Ui=0,aa=!1,Xt=!1,Ni=!1,is=0,o0=null,mc=!1;const os=new Set;let te="pending",Le=null,Rt=0,bt=!1,ls=!1,l0=!1,qd=!1,he=null,ye=null,s0=0,hc=0,xr=null,Xd=0,Nt=0;const s1=64*1024*1024;let nr=null,Qa=null,At=new Map,c0=!1,_c=null,f0=!1;x.ready=new Promise(e=>{_c=e});function c1(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),i=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(i.test(t)||i.test(r)||i.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function f1(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Wd(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function u0(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function d0(){const e=u0();return e&&e!=="auto"?null:c1()?"wgpu-mobile-fallback":f1()?"wgpu-safari-fallback":null}function gc(){const e=u0();return!e||e==="auto"?"webgpu":e}function xc(){return gc()==="webgpu"&&!d0()&&!bt}function ot(){return te==="webgpu"&&!!(he&&!he.lost&&he.device)}function Ja(e,t=null){if(te=e,Le=t,!f0&&(f0=!0,_c)){const r=_c;_c=null,r({backend:te,fallbackReason:Le})}}function Za(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let rn=-1,ei=0,Mt=[],ti=[],Pe,p0=!1,m0=!1,wt=new Array(Ln).fill(null),kr=0,Sr=0,Fn=1;const nn=()=>kr||$.width,an=()=>Sr||$.height,Pn=()=>Fn||se;let h0={},Wt=0,kt=0,se=1,ss=0,cs=0,ia=!1,De=typeof document<"u"?document:null,Cn=window;const Ye=16,J=new Array(Ye).fill(null);let Q=0,on=0,Lo=!0,ar=null;const P=64,Kd=1024;let c=new Float32Array(P*4096),oa=!1,Un=0;window.__logs=[];const Hd=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,vc=fc.get("shot_at"),ct=vc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(vc)?Number(vc):-2;let fs=0,ri=0,Ii=!1,bc=-1;function _0(e){if(oa=!1,Un=0,typeof e=="number"&&e>=0){if(bc>=0){const r=e-bc;r>=3&&r<=25&&(Do=Do*.8+r*.2)}bc=e}else bc=-1;b0(),Ii=!0,c0=!1,i_();const t=ct>=0?fs:performance.now();if(g0.at=-1,ni=t,Ee.frame(Wt,Math.max(1,kt-$f()),se,t),ni=-1,Ii=!1,!H){if(ct===-2){ri++;const r="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(vc);window.__shot={frame:ri,t,fail:r},x.log("SHOT FAIL: "+r);return}if(ct<0){ri++;return}if(!c0&&(ri++,!(ap>0))){if(t>=ct){window.__shot={frame:ri,t},x.log(`SHOT ${ri} ${t}`);return}fs=ri*(1e3/60),x.requestFrame()}}}let Bi=!1,H=!1;x.stop=()=>{H=!0,Ei(),lr=null;for(const e of J)e&&(e.blPyCache=null);hl.clear(),bn=new Float32Array(0),Xn=null,typeof Wl=="function"&&Wl(),I1(),typeof ef=="function"&&ef(!1);for(const e of ge.values())so(e)&&gl(e);for(const e of ge.values())e.kind===6&&(e.camGen++,Rf(e));typeof Hf=="function"&&Hf(),f0||Ja("none","stopped"),Un&&cancelAnimationFrame(Un),oa=!1,Un=0;for(let e=1;e<Ye;e++){const t=J[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),d1(),typeof v_=="function"&&v_(),typeof k_=="function"&&k_(),ct>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=ni>=0?ni:fs;window.__shot={frame:ri,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>H,x.requestFrame=()=>{H||!Ee||!Bi||window.__done!==void 0||window.__shot!==void 0||(oa||(oa=!0,Un=requestAnimationFrame(_0)),on&&cb())};function Vd(){!oa||!Un||ct>=0||Q!==0||(cancelAnimationFrame(Un),_0())}x.framesPaced=e=>{ct>=0||!(e>0)||1e3/e<=Do*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*Do))};const g0={at:-1};let ni=-1,Do=1e3/60,Oi=-1;x.wakeAfter=e=>{if(H||ct>=0)return;const t=Q,r=t===0?null:J[t],n=r?r.wake:g0,i=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:requestAnimationFrame,o=(ni>=0?ni:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=f=>{if(H){n.at=-1,Oi=-1;return}if(Oi>=0&&f-Oi>0&&f-Oi<100&&(Do=f-Oi),Oi=f,n.at===o){if(performance.now()<o-.5){i(l);return}n.at=-1,Oi=-1,!(H||!Ee||!Bi||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&$_(r):oa||(oa=!0,_0()))}},s=Math.max(0,o-performance.now()-2*Do);setTimeout(()=>{H||i(l)},s)},x.now=()=>ct>=0?fs:performance.now(),x.ownClock=()=>ct>=0,x.wallMs=()=>ct>=0?179e10+fs:Date.now(),x.utcOffsetMin=e=>ct>=0?0:-new Date(e).getTimezoneOffset();const u1=3,wc=16*1024*1024,ir=new Map,la=new Map;let Yd=1,jd=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=Yd++,i=document.createElement("input");i.type="file",i.multiple=t!==3,t===1&&(i.accept="image/*,video/*"),t===3&&(i.accept="image/*",i.capture="environment"),t===4&&(i.webkitdirectory=!0,i.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};ir.set(n,o);const l=(s,f=[])=>{if(o.cancelled||ir.get(n)!==o){for(const u of f)la.delete(u);return}o.state===0&&(o.files=s,o.heldIds=f,o.state=1,$d(n,o),x.requestFrame())};return i.addEventListener("cancel",()=>l([])),i.addEventListener("change",async()=>{const s=[],f=[];for(const u of i.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>wc){const p=jd++;la.set(p,u),f.push(p),s.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,f)}),i.click(),n},x.pickState=e=>{const t=ir.get(e);return t?(t.drop&&h1(e,t),t.state):-1},x.pickCount=e=>ir.get(e)?.files.length||0,x.pickName=(e,t)=>ir.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>ir.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=ir.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=ir.get(e);if(t){if(t.cancelled=!0,t.drop=null,Fo.delete(e),!t.taken)for(const r of t.heldIds)la.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}ir.delete(e)};function $d(e,t){xe&&queueMicrotask(()=>{H||!xe||t.cancelled||ir.get(e)!==t||xe(u1,e,1)})}function d1(){for(const e of ir.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);ir.clear(),la.clear(),Fo.clear(),us=wc}x.heldFile=e=>{const t=la.get(e);return la.delete(e),t||null},x.pickRelease=e=>{la.delete(e)};const Qd=50,Jd=256*1024*1024,p1=32;let us=wc;x.setDropInlineLimit=e=>{const t=Number(e);us=!Number.isFinite(t)||t<0?wc:Math.min(Math.floor(t),Jd)},x.dropInlineLimit=()=>us;const Fo=new Set,m1=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=Qd)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof o.getAsFile=="function"?o.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const o of Array.from(e.files||[])){if(t.length>=Qd)break;o&&t.push(o)}return t};x.dropFiles=e=>{if(H)return 0;const t=m1(e);if(t.length===0)return 0;for(;Fo.size>=p1;)x.pickEnd(Fo.values().next().value);const r=Yd++;return ir.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Fo.add(r),r};const h1=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Fo.delete(e);const n=t.reading=[],i=t.heldIds;let o=0;const l=(s,f)=>{const u=jd++;la.set(u,s),i.push(u),n.push({name:f,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||H);s++){const f=r[s];r[s]=null;const u=String(f.name||""),d=Number(f.size)||0;if(us===0||d>us||o+d>Jd){l(f,u);continue}try{const p=new Uint8Array(await f.arrayBuffer());if(t.cancelled||H)break;o+=p.length,n.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||H||ir.get(e)!==t){for(const s of i)la.delete(s);return}t.files=n,t.state=1,$d(e,t),x.requestFrame()},Po=new Map,ds=[],_1=6e4;let g1=1;const Zd=e=>{for(let t=ds.length-1;t>=0;t--)if(!(!e&&performance.now()-ds[t].at<_1)){try{URL.revokeObjectURL(ds[t].url)}catch{}ds.splice(t,1)}};window.addEventListener("pagehide",()=>Zd(!0));const x1=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=g1++;return Po.set(n,{name:x1(e),mime:String(t||""),way:r,parts:[],state:0}),n},x.keepAppend=(e,t)=>{const r=Po.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=Po.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,Zd(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));ds.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=Po.get(e);return t?t.state:3},x.keepWhere=e=>{const t=Po.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{Po.delete(e)},x.setAppState=e=>{let t=-1,r="";const n=()=>{if(H)return;const i=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=x.windowsSaid?x.windowsSaid():"";i===t&&o===r||(t=i,r=o,e(i),x.requestFrame())};x.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const yc=new Map;let x0="",ps=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{x0=String(e),x.requestFrame()};const ep=()=>typeof Notification<"u",tp=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,n,i,o)=>{if(!ep()||Notification.permission!=="granted"){x.log(tp(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(i)},t&&(yc.get(t)?.close(),yc.set(t,l))}catch{x.log(tp(t,r,n))}},x.noticeCancel=e=>{yc.get(e)?.close(),yc.delete(e)},x.noticeState=e=>{if(!ep())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(ps=-1,Notification.requestPermission().then(t=>{ps=t==="granted"?1:0,x.requestFrame()},()=>{ps=0,x.requestFrame()}),1);if(e===2){const t=ps;return t!==-1&&(ps=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=x0;return x0="",t};const Kt=[];let ai=[],Gi=null;const rp=typeof TextEncoder=="function"?new TextEncoder:null,Ec=e=>{if(!e)return 0;if(rp)return rp.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if(H||!e)return;const n=Kt.length===0,i=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Kt.push([i,o,l,Ec(i)+Ec(o)+l.length]),n&&(xe?queueMicrotask(()=>{H||xe(w1,0,0)}):x.requestFrame())},x.postTake=()=>(Kt.length>0&&(ai=ai.concat(Kt.splice(0))),ai.length),x.postPeekBytes=()=>ai.length===0?-1:ai[0][3],x.postNext=()=>(Gi=ai.shift()||null,Gi?Gi[0]:""),x.postJson=()=>Gi?Gi[1]:"",x.postBytes=()=>Gi?Gi[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<Kt.length;n++)Kt[n][0]!==t&&(Kt[r++]=Kt[n]);Kt.length=r,ai=ai.filter(n=>n[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const je=1,np=2,v1=6,b1=9,w1=11,y1=13,E1=18,Tc=19,T1=20,R1=21,v0=22,Rc=23,ms=26,A1=25;let xe=null,ap=0,M1="";const Co=new Set;x.setOutside=e=>(xe=e,!0),x.frameAwaiting=(e,t)=>{ap=e,M1=t};function Ce(e,t,r){if(!(H||!xe)){if(r!==0){const n=e+":"+t;if(Co.has(n))return;Co.add(n)}queueMicrotask(()=>{!H&&xe&&xe(e,t,r)})}}function b0(){k1(),dv()}function k1(){const e=Cn.devicePixelRatio||1;let t=!1;if(e!==se&&(se=e,t=!0,Er(),Lo=!0),!Lo&&ar)return;Lo=!1;const r=$.getBoundingClientRect();ss=r.left,cs=r.top,ia=!0;const n=Wt!==r.width||kt!==r.height;Wt=r.width,kt=r.height;const i=Math.round(Wt*se),o=Math.round(kt*se),l=$.width!==i||$.height!==o;l&&($.width=i,$.height=o),te==="webgpu"&&ye&&(t||n||l)&&(ye.cvOk=!1,ye.swapOk=!1,Ur=!1),J_&&Q===0&&jf()}const ip=`#version 300 es
${op("","")}`;function op(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
  // (an instance's 16 vec4 a row of 16 texels of u_inst, 64 instances to a row: one attribute, well within WebGL2's 16)
  uniform highp sampler2D u_inst;
  uniform int u_base_inst;
  vec4 a_rect, a_p, a_color, a_c2, a_clip, a_pad, a_rc, a_rs, a_rot, a_rr, a_oclip, a_orc, a_ors, a_fade, a_fadex, a_rclip;
  uniform vec2 u_vp;
  uniform float u_scale;
  uniform vec2 u_origin;
  uniform vec4 u_gb;${e}
  flat out vec4 v_rot;
  flat out vec4 v_rect; flat out vec4 v_packed; flat out vec4 v_color; flat out vec4 v_c2; flat out vec4 v_clip; flat out vec4 v_pad;
  flat out vec4 v_rc; flat out vec4 v_rr; flat out vec4 v_oclip; flat out vec4 v_orc;
  // (both rounded rects' corners' smoothness, -1 to 1, a corner's two in one: 14 varyings, gl_FragCoord the 15th)
  flat out uvec4 v_rs_ors;
  flat out vec4 v_rclip;
  // how far each pixel is into its fades (scene.pion 52-59: from its left, top, right, foot; 1 and past: whole), worked
  // out where it is drawn at its corners and taken across it as it goes straight
  out vec4 v_ramp;
  // A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
  // it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
  // where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
  highp float mb_qpx(highp float c, highp float s) {
    highp float p = c * s;
    if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) return p;
    return floor(p * 64.0 + 0.5) / 64.0;
  }
  void main() {
    int inst_i = u_base_inst + gl_InstanceID;
    ivec2 inst_at = ivec2((inst_i & 63) << 4, inst_i >> 6);
    a_rect = texelFetch(u_inst, inst_at, 0);
    a_p = texelFetch(u_inst, inst_at + ivec2(1, 0), 0);
    a_color = texelFetch(u_inst, inst_at + ivec2(2, 0), 0);
    a_c2 = texelFetch(u_inst, inst_at + ivec2(3, 0), 0);
    a_clip = texelFetch(u_inst, inst_at + ivec2(4, 0), 0);
    a_pad = texelFetch(u_inst, inst_at + ivec2(5, 0), 0);
    a_rc = texelFetch(u_inst, inst_at + ivec2(6, 0), 0);
    a_rs = texelFetch(u_inst, inst_at + ivec2(7, 0), 0);
    a_rot = texelFetch(u_inst, inst_at + ivec2(8, 0), 0);
    a_rr = texelFetch(u_inst, inst_at + ivec2(9, 0), 0);
    a_oclip = texelFetch(u_inst, inst_at + ivec2(10, 0), 0);
    a_orc = texelFetch(u_inst, inst_at + ivec2(11, 0), 0);
    a_ors = texelFetch(u_inst, inst_at + ivec2(12, 0), 0);
    a_fade = texelFetch(u_inst, inst_at + ivec2(13, 0), 0);
    a_fadex = texelFetch(u_inst, inst_at + ivec2(14, 0), 0);
    a_rclip = texelFetch(u_inst, inst_at + ivec2(15, 0), 0);
    int vid = int(a_quad.z + 0.5);
    vec2 corner = a_quad.xy;
    ${t?`#ifdef MB_VERTEX_KIND
    const int kind = MB_VERTEX_KIND;
    #else
    ${r}
    #endif`:r}
    bool merged_liquid = kind == 6 && a_pad.w > 0.0;
    bool tail_05 = (kind == 0 || kind == 5) && a_pad.w < -0.5 && a_pad.y == 0.0 && a_pad.z == 0.0;
    float grow = kind == 2 ? (a_p.w * 3.0 + (a_pad.x <= -2.5 ? 14.0 : 2.0)) : (kind == 6 && a_pad.w <= 0.0) ? ((a_pad.w <= -2.5) ? 14.0 : ((a_pad.w < -0.5) ? 9.0 : 2.0)) : (tail_05 ? ((a_pad.w <= -2.5) ? 14.0 : 9.0) : ((kind == 0 || kind == 4 || kind == 5 || kind == 8 || kind == 9 || kind == 16) ? 1.0 : 0.0));
    vec2 pos = a_rect.xy - grow + corner * (a_rect.zw + 2.0 * grow);
    if (merged_liquid) pos = mix(u_gb.xy, u_gb.zw, corner);
    // turned (scene.pion 32-35): drawn turned about its point; fragment recovers exact p/cp from gl_FragCoord
    vec2 at = pos;
    // Without rotation, carry the rounded pixel origin in the unused pivot (a 64th of a pixel, mb_qpx). The stage
    // boundary prevents FMA.
    vec4 vrot = vec4(0.0, 0.0, kind != 17 && !merged_liquid ? vec2(mb_qpx(a_rect.x, u_scale), mb_qpx(a_rect.y, u_scale)) : a_rect.xy * u_scale);
    float pw = 1.0;
    vec2 pq = vec2(0.0);
    if (kind == 17) {
      at = (vid == 0) ? a_rot.xy : ((vid == 1 || vid == 4) ? a_rot.zw : ((vid == 2 || vid == 3) ? a_rr.xy : a_rr.zw));
      pw = max((vid == 0) ? a_fade.x : ((vid == 1 || vid == 4) ? a_fade.y : ((vid == 2 || vid == 3) ? a_fade.z : a_fade.w)), 1e-4);
      float lpad = max(a_pad.y, 0.0);
      pq = vec2(-lpad, -lpad) + corner * (a_p.zw + 2.0 * lpad);
    } else if (a_rot.x != 0.0) {
      float c = cos(a_rot.x), s = sin(a_rot.x);
      vec2 d = pos - a_rot.yz;
      at = a_rot.yz + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
      float k = a_rot.w > 0.5 ? 2.0 : 1.0;
      vrot = vec4(c * k, s * k, a_rot.yz);
    }
    vec2 rel = at - u_origin;
    vec2 ndc = vec2(rel.x / u_vp.x * 2.0 - 1.0, 1.0 - rel.y / u_vp.y * 2.0);
    vec4 rc = a_rc;
    vec4 orc = a_orc;
    bool off_clip = false;
    if (a_rot.x == 0.0 && kind != 17 && !merged_liquid) {
      vec2 p0 = a_rect.xy - grow;
      vec2 p1 = a_rect.xy + a_rect.zw + grow;
      vec2 qlo = min(p0, p1);
      vec2 qhi = max(p0, p1);
      // (in pixels at least 1.5, past the 1/128 px mb_qpx moves a clip's edge at any scale; 1 / scale + 0.5 points at 1x and up)
      float ep = max(1.5, 0.5 * u_scale + 1.0) / max(u_scale, 1.0e-6);
      bool rc_pos = max(max(rc.x, rc.y), max(rc.z, rc.w)) > 0.0;
      vec2 r_hi = max(a_rclip.zw, a_rclip.xy);
      if (a_clip.z < a_clip.x || a_clip.w < a_clip.y ||
          qhi.x < a_clip.x - ep || qlo.x > a_clip.z + ep ||
          qhi.y < a_clip.y - ep || qlo.y > a_clip.w + ep ||
          (rc_pos && (qhi.x < a_rclip.x - ep || qlo.x > r_hi.x + ep || qhi.y < a_rclip.y - ep || qlo.y > r_hi.y + ep))) {
        off_clip = true;
      } else {
        if (rc_pos && !(kind == 4 && a_pad.z > 0.5) &&
            qlo.x >= a_rclip.x + ep && qlo.y >= a_rclip.y + ep &&
            qhi.x <= a_rclip.z - ep && qhi.y <= a_rclip.w - ep) {
          vec4 lim = rc * mix(vec4(1.75), vec4(1.25), step(vec4(1.0), a_rs)) + 1.0;
          if (!(qlo.x < a_rclip.x + lim.x && qlo.y < a_rclip.y + lim.x)) rc.x = 0.0;
          if (!(qhi.x > a_rclip.z - lim.y && qlo.y < a_rclip.y + lim.y)) rc.y = 0.0;
          if (!(qhi.x > a_rclip.z - lim.z && qhi.y > a_rclip.w - lim.z)) rc.z = 0.0;
          if (!(qlo.x < a_rclip.x + lim.w && qhi.y > a_rclip.w - lim.w)) rc.w = 0.0;
        }
        if (min(min(orc.x, orc.y), min(orc.z, orc.w)) >= 0.0 &&
            max(max(orc.x, orc.y), max(orc.z, orc.w)) > 0.0 &&
            qlo.x >= a_oclip.x + ep && qlo.y >= a_oclip.y + ep &&
            qhi.x <= a_oclip.z - ep && qhi.y <= a_oclip.w - ep) {
          vec4 olim = orc * mix(vec4(1.75), vec4(1.25), step(vec4(1.0), a_ors)) + 1.0;
          if (!(qlo.x < a_oclip.x + olim.x && qlo.y < a_oclip.y + olim.x)) orc.x = 0.0;
          if (!(qhi.x > a_oclip.z - olim.y && qlo.y < a_oclip.y + olim.y)) orc.y = 0.0;
          if (!(qhi.x > a_oclip.z - olim.z && qhi.y > a_oclip.w - olim.z)) orc.z = 0.0;
          if (!(qlo.x < a_oclip.x + olim.w && qhi.y > a_oclip.w - olim.w)) orc.w = 0.0;
        }
      }
    }
    gl_Position = off_clip ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(ndc * pw, 0.0, pw);
    v_rot = vrot;
    vec4 v_p = a_p;
    v_rect = a_rect; v_color = a_color; v_c2 = a_c2; v_clip = a_clip; v_pad = a_pad; v_rc = rc; v_rr = a_rr;${t}
    v_rclip = a_rclip;
    // (a glyph's or shape tile's p.x: how it is turned, for its texels taken whole where it is not;
    // for kind 1, preserve horizontal gradient flag a_p.x in v_p.w before overwriting v_p.x)
    if (kind == 1) v_p.w = a_p.x;
    if (kind == 1 || kind == 3 || kind == 7 || kind == 11) v_p.x = a_rot.x;
    if (kind == 4 && a_pad.z > 0.5) v_pad.x = a_rot.w;
    v_oclip = a_oclip; v_orc = orc;
    v_rs_ors = uvec4(packSnorm2x16(vec2(a_rs.x, a_ors.x)), packSnorm2x16(vec2(a_rs.y, a_ors.y)),
                     packSnorm2x16(vec2(a_rs.z, a_ors.z)), packSnorm2x16(vec2(a_rs.w, a_ors.w)));
    // Leave a varying slot for gl_FragCoord. Kinds are below 32, so adding the four
    // fade flags after the adaptive rewrite preserves even 6.25 exactly.
    float fade_mask = (a_fadex.y < 0.0 ? 1.0 : 0.0) + (a_fade.y < 0.0 ? 2.0 : 0.0)
                    + (a_fadex.w < 0.0 ? 4.0 : 0.0) + (a_fade.w < 0.0 ? 8.0 : 0.0);
    v_packed = v_p;
    v_packed.y += fade_mask * 32.0;
    if (kind == 17) {
      v_rr = a_fadex;
      v_ramp = vec4(pq, 0.0, 0.0);
    } else {
      vec2 cq = a_rot.w > 0.5 ? at : pos;
      v_ramp = vec4(a_fadex.y != 0.0 ? (cq.x - a_fadex.x) / abs(a_fadex.y) : 2.0, a_fade.y != 0.0 ? (cq.y - a_fade.x) / abs(a_fade.y) : 2.0,
        a_fadex.w != 0.0 ? (a_fadex.z - cq.x) / abs(a_fadex.w) : 2.0, a_fade.w != 0.0 ? (a_fade.z - cq.y) / abs(a_fade.w) : 2.0);
    }
  }`}const lp=`
  // corner.sl begin (scripts/chk corner-sl: not edited here)
  #define float2 vec2
  #define float4 vec4
  // smooth.pion's corners for the renderers; scripts/chk corner-sl makes corner_sl.h and web/host.js from it.
  //
  // How smooth a corner of radius r is where room is half its box's shorter side: 0 a circle's or a capsule's end, 1
  // superellipse(1.5) over r a quarter longer; between, as far as the room goes.
  float mb_smoothness(float r, float room) {
    return r <= 0.0 ? 0.0 : clamp((room - r) / (0.25 * r), 0.0, 1.0);
  }
  // How much of its curve a capsule's end has room for along a side of half ha.
  float mb_capsule_room(float ha, float rr) {
    return min((ha - rr) / (0.4 * rr), 1.0);
  }
  // A capsule's end as Apple draws one (smooth.pion capsule_ease): how much further in than the circle it lies, in r, u r
  // from the tip, k the share of the room the curve takes along the edge the box has (mb_capsule_room); an octic from the circle's height and
  // first three rates of change at 1 - 0.675 k to the edge's at 1 + 0.4 k, with k^2.5 t^4 (1 - t)^4: how much it bends
  // never jumps or turns at once.
  float mb_capsule_ease(float u, float k) {
    float u0 = 1.0 - 0.675 * k;
    float u1 = 1.0 + 0.4 * k;
    if (k <= 0.0 || u <= u0 || u >= u1) return 0.0;
    float h = u1 - u0;
    float t = (u - u0) / h;
    float t2 = t * t;
    float t3 = t2 * t;
    float t4 = t3 * t;
    float m = 1.0 - t;
    float m2 = m * m;
    float s = sqrt(u0 * (2.0 - u0));
    float v = 1.0 - u0;
    float s3 = s * s * s;
    float c0 = 1.0 - s;
    float c1 = -v / s * h;
    float c2 = h * h / s3;
    float c3 = -3.0 * v * h * h * h / (s3 * s * s);
    float w0 = 1.0 - t4 * (35.0 - 84.0 * t + 70.0 * t2 - 20.0 * t3);
    float w1 = t - t4 * (20.0 - 45.0 * t + 36.0 * t2 - 10.0 * t3);
    float w2 = (t2 - t4 * (10.0 - 20.0 * t + 15.0 * t2 - 4.0 * t3)) / 2.0;
    float w3 = (t3 - t4 * (4.0 - 6.0 * t + 4.0 * t2 - t3)) / 6.0;
    float eased = c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + k * k * sqrt(k) * t4 * m2 * m2;
    float circ = u < 1.0 ? 1.0 - sqrt(u * (2.0 - u)) : 0.0;
    return eased - circ;
  }
  #ifndef MB_CORNER_SCALARS
  // The signed distance of p (from a box's middle) from that box, hs its half sides, its corners r (at most the shorter
  // half) s smooth: |x|^n + |y|^n = R^n about each corner's centre, n from 2 to 2^1.5 and R from r to 1.25 r as s goes
  // from 0 to 1. 0 on the curve; off it, the curve's value over how fast it grows there (along its normal, to first
  // order). At s = 0 a round corner's, as before. Only within band of the curve is it worked out (two powers a pixel):
  // the curve lies between the circle of R and that of R 2^(1/2 - 1/n) (under 1.107 R), and further than band inside
  // the one or outside the other the round distance has its sign and is as far, which is all a cover, an edge band
  // wide or a shadow that blurred says of it. (mb_sd_corner below: this and a capsule's end easing into its edges.)
  float mb_corner_shape(float2 p, float2 hs, float r, float s, float band) {
    float R = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
    float2 q = abs(p) - hs + R;
    float2 m = max(q, 0.0);
    float l = length(m);
    if (s <= 0.0 || min(m.x, m.y) <= 0.0 || l <= R - band || l >= 1.107 * R + band) return l + min(max(q.x, q.y), 0.0) - R;
    float hi = max(m.x, m.y);
    float t = min(m.x, m.y) / hi;
    if (s >= 1.0) {
      // wholly smooth (nearly every corner): the two factors below as polynomials in t, no power (smooth.pion
      // smooth_a, smooth_b: within 2e-5 of them, a hundredth of a pixel over a radius of 200)
      float A = 1.0000098 + t * (-0.00106380035 + t * (0.0390446602 + t * (1.21491043 + t * (-1.49650831 + t * (1.90947795 + t * (-2.77580972 + t * (2.11536546 + t * -0.591224537)))))));
      float B = 1.00001404 + t * (-0.00136262193 + t * (0.039570688 + t * (0.648050719 + t * (-0.725922772 + t * (0.327888394 + t * (-0.914717465 + t * (1.13728689 + t * -0.403984265)))))));
      return hi * A - R * B;
    }
    float n = 2.0 + 0.8284271247461903 * s;
    float tn1 = pow(t, n - 1.0);
    float tn = tn1 * t;
    float u = pow(1.0 + tn, 1.0 / n);
    return (hi * u - R) * (1.0 + tn) / (u * sqrt(1.0 + tn1 * tn1));
  }
  // How much further out than the round corner's (rr) a point is once the corner eases into one of its box's edges:
  // along the point's coordinate that way and ha that half side, across and hc the other's (from the box's middle,
  // positive); as far as the corner has no room across, moved along the round corner's normal
  // (smooth.pion capsule_tail).
  float mb_capsule_tail(float along, float across, float ha, float hc, float rr) {
    float k = mb_capsule_room(ha, rr);
    float tight = 1.0 - mb_smoothness(rr, hc);
    if (k <= 0.0 || tight <= 0.0) return 0.0;
    float e = mb_capsule_ease((ha - along) / rr, k);
    if (e == 0.0) return 0.0;
    float qa = along - ha + rr;
    float qc = across - hc + rr;
    float ma = max(qa, 0.0);
    float mc = max(qc, 0.0);
    float l = sqrt(ma * ma + mc * mc);
    float n = l > 0.0 ? mc / l : (qc >= qa ? 1.0 : 0.0);
    return tight * e * rr * n;
  }
  // The signed distance of p (from a box's middle) from that box (mb_corner_shape's), a capsule's end easing into its
  // long edges.
  float mb_sd_corner(float2 p, float2 hs, float r, float s, float band) {
    if (s < 0.0) return mb_corner_shape(p, hs, r, 0.0, band);
    float d = mb_corner_shape(p, hs, r, s, band);
    float rr = min(r * (1.0 + 0.25 * s), min(hs.x, hs.y));
    if (s >= 1.0 || rr <= 0.0) return d;
    float2 a = abs(p);
    return d + (1.0 - s) * (mb_capsule_tail(a.x, a.y, hs.x, hs.y, rr) + mb_capsule_tail(a.y, a.x, hs.y, hs.x, rr));
  }
  // Which of a box's corners' radii r (top left, top right, bottom right, bottom left: scene.pion 36-39) p (from its
  // middle) is drawn by: the one of its quarter's corner.
  float mb_corner_of(float2 p, float4 r) {
    return p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z);
  }
  // The signed distance of p from a clip (scene.pion 16-19 and 24-31, or its outer's 40-51): c its rect (x0 y0 x1 y1), r
  // its corners (top left, then clockwise; 0 square), s how smooth each is. A corner is the curve of the box whose corner
  // it is, where that box has it (its radius as that box drew it): drawn there whatever the clip's own size, so a band a
  // few points high sharing a frame's corner is cut by the frame's very curve, not by one flattened to its half height.
  // Each corner against its own corner point; the rect's edges straight.
  float mb_clip_corner(float2 p, float2 k, float2 inward, float2 hs, float r, float s, float band) {
    float R = r * (1.0 + 0.25 * max(s, 0.0));
    float2 hv = max(hs, float2(R, R));
    return mb_sd_corner(max(hv - (p - k) * inward, float2(0.0, 0.0)), hv, r, s, band);
  }
  float mb_sd_clip(float2 p, float4 c, float4 r, float4 s, float band) {
    float2 hs = max((c.zw - c.xy) * 0.5, float2(0.0, 0.0));
    float2 q = abs(p - (c.xy + hs)) - hs;
    float d = length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
    float2 tl = p - c.xy;
    float2 br = c.zw - p;
    if (r.x > 0.0) {
      float lx = r.x * (s.x < 0.0 ? 1.0 : (s.x >= 1.0 ? 1.25 : 1.75));
      if (tl.x < lx && tl.y < lx) d = max(d, mb_clip_corner(p, c.xy, float2(1.0, 1.0), hs, r.x, s.x, band));
    }
    if (r.y > 0.0) {
      float ly = r.y * (s.y < 0.0 ? 1.0 : (s.y >= 1.0 ? 1.25 : 1.75));
      if (br.x < ly && tl.y < ly) d = max(d, mb_clip_corner(p, c.zy, float2(-1.0, 1.0), hs, r.y, s.y, band));
    }
    if (r.z > 0.0) {
      float lz = r.z * (s.z < 0.0 ? 1.0 : (s.z >= 1.0 ? 1.25 : 1.75));
      if (br.x < lz && br.y < lz) d = max(d, mb_clip_corner(p, c.zw, float2(-1.0, -1.0), hs, r.z, s.z, band));
    }
    if (r.w > 0.0) {
      float lw = r.w * (s.w < 0.0 ? 1.0 : (s.w >= 1.0 ? 1.25 : 1.75));
      if (tl.x < lw && br.y < lw) d = max(d, mb_clip_corner(p, c.xw, float2(1.0, -1.0), hs, r.w, s.w, band));
    }
    return d;
  }
  // A box's own corners: r at most its shorter half, as smooth as its size has room for (band: mb_sd_corner's).
  // Negative r encodes a circular-arc corner of radius -r (View::circular_corners).
  float mb_sd_box(float2 p, float2 hs, float r, float band) {
    float room = min(hs.x, hs.y);
    if (r < 0.0) return mb_sd_corner(p, hs, min(-r, room), -1.0, band);
    float rr = min(r, room);
    return mb_sd_corner(p, hs, rr, mb_smoothness(rr, room), band);
  }
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 2)
  // A shadow as Core Animation draws one (CALayer shadowRadius: a Gaussian blur of the shape, sigma its radius): the box
  // of half sides hs about p, its corners r, blurred by sigma; how much of it covers p, 0 \u2026 1. The blur across worked
  // out whole (erf); along, four samples of the Gaussian over where it is not nothing (Evan Wallace's rounded box shadow).
  float mb_erf(float x) {
    float s = sign(x);
    float a = abs(x);
    float t = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
    t = t * t;
    return s - s / (t * t);
  }
  float mb_shadow_row(float x, float y, float sigma, float r, float2 hs) {
    float delta = min(hs.y - r - abs(y), 0.0);
    float curved = hs.x - r + sqrt(max(0.0, r * r - delta * delta));
    float k = 0.7071067811865476 / sigma;
    return 0.5 * (mb_erf((x + curved) * k) - mb_erf((x - curved) * k));
  }
  float mb_shadow(float2 p, float2 hs, float r, float sigma) {
    float rr = min(abs(r), min(hs.x, hs.y));
    float lo = clamp(-3.0 * sigma, p.y - hs.y, p.y + hs.y);
    float hi = clamp(3.0 * sigma, p.y - hs.y, p.y + hs.y);
    float st = (hi - lo) / 4.0;
    float y = lo + st * 0.5;
    float v = 0.0;
    for (int i = 0; i < 4; i++) {
      float g = exp(-(y * y) / (2.0 * sigma * sigma)) / (2.5066282746310002 * sigma);
      v += mb_shadow_row(p.x, p.y - y, sigma, rr, hs) * g * st;
      y += st;
    }
    return v;
  }
  #endif
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 18)
  // A convex quad or triangle (kind 18, packages/ui/src/shape.pion): vertices v0..v3 in clockwise order (Y-down),
  // local to the instance's rect; mask bits 0..3 enable analytic AA on exterior edges while interior shared
  // triangulation diagonals clip hard (d <= 0) with zero seam. On the interior side (d <= 0) analytic AA uses
  // distance to the edge segment [a, b] so an obtuse sliver triangle's exterior edge cannot fade pixels past its
  // endpoints, while the exterior side (d > 0) keeps perpendicular line distance so adjacent obtuse exterior edges
  // do not clip each other's outer AA fringe.
  float mb_quad_edge(float2 lp, float2 a, float2 b, int aa, float scale) {
    float2 e = b - a;
    float len = length(e);
    if (len < 1e-6) return 1.0;
    float2 p = lp - a;
    float d = dot(p, float2(e.y, -e.x)) / len;
    if (aa == 0) return d <= 0.0 ? 1.0 : 0.0;
    if (d <= 0.0) {
      float s = dot(p, e) / len;
      float dist = s < 0.0 ? length(p) : (s > len ? length(lp - b) : -d);
      return clamp(0.5 + dist * scale, 0.0, 1.0);
    }
    return clamp(0.5 - d * scale, 0.0, 1.0);
  }
  float mb_quad_cover(float2 lp, float2 v0, float2 v1, float2 v2, float2 v3, int mask, float scale) {
    float c = mb_quad_edge(lp, v0, v1, mask & 1, scale);
    c = min(c, mb_quad_edge(lp, v1, v2, mask & 2, scale));
    c = min(c, mb_quad_edge(lp, v2, v3, mask & 4, scale));
    c = min(c, mb_quad_edge(lp, v3, v0, mask & 8, scale));
    return c;
  }
  #endif
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 1 || ONE_KIND == 2 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 6 || ONE_KIND == 11 || ONE_KIND == 13 || ONE_KIND == 16 || ONE_KIND == 20 || ONE_KIND == 21)
  // How far to move a smooth ground (glass's frost) at the pixel px (in pixels) before it is written to 8 bits a
  // channel, in steps of 1/255: Skia's ordered dither (GrDitherEffect, an 8x8 Bayer matrix by the pixel's place), never
  // half a step either way. Without it a slope of a few steps across a wide frost is written as flat bands, an edge where
  // each step is (contour lines); with it each pixel is the step above or below as often as the slope is near it, and
  // a value already on a step stays it.
  float mb_dither(float2 px) {
    int x = int(floor(px.x)) & 7;
    int y = (int(floor(px.y)) & 7) ^ x;
    int m = ((y & 1) << 5) | ((x & 1) << 4) | ((y & 2) << 2) | ((x & 2) << 1) | ((y & 4) >> 1) | ((x & 4) >> 2);
    return float(m) / 64.0 - 63.0 / 128.0;
  }
  #endif
  #endif
  // corner.sl end
  `,S1=`
  // A contained blur extends the picture at its actual curved boundary, rather than cropping all four straight edges
  // to a corner's inset. Points already in the picture stay where they are. Near a curve, keep a little inside its
  // antialiased edge so the bilinear sample itself cannot bring in the background outside the clip.
  #ifndef MB_CONTAINED_LOOP
  #define MB_CONTAINED_LOOP
  #endif
  float mb_max4(float4 v) { return max(max(v.x, v.y), max(v.z, v.w)); }
  float mb_contained_rect_dist(float2 p, float4 c) {
    float2 hs = (c.zw - c.xy) * 0.5;
    float2 q = abs(p - c.xy - hs) - hs;
    return length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
  }
  // The same clip as mb_sd_clip, traversed so a runtime shader compiler need only compile one corner's calculation.
  float mb_contained_clip_dist(float2 p, float4 c, float4 r, float4 s) {
    float2 hs = max((c.zw - c.xy) * 0.5, float2(0.0, 0.0));
    float2 q = abs(p - (c.xy + hs)) - hs;
    float d = length(max(q, float2(0.0, 0.0))) + min(max(q.x, q.y), 0.0);
    MB_CONTAINED_LOOP for (int i = 0; i < 4; i++) {
      if (r[i] > 0.0) {
        float2 inward = float2(i == 0 || i == 3 ? 1.0 : -1.0, i < 2 ? 1.0 : -1.0);
        float2 corner = float2(inward.x > 0.0 ? c.x : c.z, inward.y > 0.0 ? c.y : c.w);
        d = max(d, mb_clip_corner(p, corner, inward, hs, r[i], s[i], 1e9));
      }
    }
    return d;
  }
  float mb_contained_dist(float2 p, float4 box, float4 rr, float4 clip, float4 rc, float4 rs,
                          float4 outer, float4 orc, float4 ors) {
    float2 hs = (box.zw - box.xy) * 0.5;
    float2 q = p - box.xy - hs;
    float d = max(mb_sd_box(q, hs, mb_corner_of(q, rr), 1e9), mb_contained_clip_dist(p, clip, rc, rs));
    if (mb_max4(orc) > 0.0) d = max(d, mb_contained_clip_dist(p, outer, orc, ors));
    return d;
  }
  // Skip the distance and search entirely along the straight parts of the edges and in the middle of the picture.
  bool mb_contained_corner(float2 p, float4 c, float4 r, float pad) {
    // A capsule's easing can reach two radii along its long edge.
    float4 ar = abs(r);
    float4 R = ar * 2.5 + float4(pad, pad, pad, pad);
    return (ar.x > 0.0 && p.x < c.x + R.x && p.y < c.y + R.x) ||
           (ar.y > 0.0 && p.x > c.z - R.y && p.y < c.y + R.y) ||
           (ar.z > 0.0 && p.x > c.z - R.z && p.y > c.w - R.z) ||
           (ar.w > 0.0 && p.x < c.x + R.w && p.y > c.w - R.w);
  }
  float2 mb_contained_point(float2 p, float4 box, float4 rr, float4 clip, float4 rc, float4 rs,
                            float4 outer, float4 orc, float4 ors, float pixel) {
    float pad = 1.5 * pixel;
    if (!mb_contained_corner(p, box, rr, pad) && !mb_contained_corner(p, clip, rc, pad) &&
        !mb_contained_corner(p, outer, orc, pad)) return p;
    float2 lo = max(box.xy, clip.xy), hi = min(box.zw, clip.zw);
    if (mb_max4(orc) > 0.0) { lo = max(lo, outer.xy); hi = min(hi, outer.zw); }
    float2 inside = (lo + hi) * 0.5;
    float2 outside = p;
    float id = 0.0, inset = 0.0;
    // One distance evaluation in the shader: check p, find an interior point, then bisect towards the edge twelve times.
    // A clip can leave only a corner of the box visible, so try each shape's centre clamped to the intersection too.
    MB_CONTAINED_LOOP for (int i = 0; i < 17; i++) {
      float2 probe = p;
      if (i == 1) probe = (lo + hi) * 0.5;
      else if (i == 2) probe = clamp((clip.xy + clip.zw) * 0.5, lo, hi);
      else if (i == 3) probe = clamp((box.xy + box.zw) * 0.5, lo, hi);
      else if (i == 4) probe = mb_max4(orc) > 0.0 ? clamp((outer.xy + outer.zw) * 0.5, lo, hi) : inside;
      else if (i > 4) probe = (outside + inside) * 0.5;
      float d = mb_contained_dist(probe, box, rr, clip, rc, rs, outer, orc, ors);
      if (i == 0) {
        if (d <= -pad) return p;
        // Near a straight edge, the original pixel is already picture even in the antialiasing band.
        float straight = max(mb_contained_rect_dist(p, box), mb_contained_rect_dist(p, clip));
        if (mb_max4(orc) > 0.0) straight = max(straight, mb_contained_rect_dist(p, outer));
        if (d <= straight + 0.001 * pixel) return p;
      } else if (i <= 4) {
        if (i == 1 || d < id) { inside = probe; id = d; }
        if (i == 4) {
          if (id >= 0.0) return p;
          inset = min(pad, -id * 0.5);
        }
      } else if (d > -inset) outside = probe;
      else inside = probe;
    }
    return inside;
  }
  `,sp=`
  float mb_srgb_to_lin(float c) {
    return c <= 0.04045 ? (c / 12.92) : pow(max((c + 0.055) / 1.055, 0.0), 2.4);
  }
  float mb_wcag_luma(vec3 c) {
    return 0.2126 * mb_srgb_to_lin(c.r) + 0.7152 * mb_srgb_to_lin(c.g) + 0.0722 * mb_srgb_to_lin(c.b);
  }
  // (the trimmed mean of what is behind box c \xB1 h, and the least and most of it, each but the one most apart)
  vec3 mb_backdrop_wcag_range(vec2 c, vec2 h) {
    float sum = 0.0;
    float mx1 = -1.0, mx2 = -1.0;
    float mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        float y = mb_wcag_luma(backdrop(vec2(px, py)));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    return vec3((sum - mx1 - mx2 - mn1 - mn2) / 11.0, mn2, mx2);
  }
  float mb_backdrop_wcag_luma_rect(vec2 c, vec2 h) {
    return mb_backdrop_wcag_range(c, h).x;
  }
  float mb_lin_to_srgb(float y) {
    y = clamp(y, 0.0, 1.0);
    return y <= 0.0031308 ? (12.92 * y) : (1.055 * pow(max(y, 0.0), 1.0 / 2.4) - 0.055);
  }
  vec2 mb_bare_half(float v) {
    float w = floor(v / 4096.0);
    return vec2(w, v - w * 4096.0);
  }
  vec3 mb_bare_ink_for(vec3 rgb, float Lbg) {
    float ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
    if (ch > 0.08) return rgb;
    float origL = luma(rgb);
    float origY = mb_wcag_luma(rgb);
    float target = 4.65;
    float out_c;
    if (Lbg >= 0.1792) {
      float pref = origL < 0.5 ? origL : clamp(1.0 - origL, 0.02, 0.45);
      float y_pref = origL < 0.5 ? origY : mb_srgb_to_lin(pref);
      float y_max = max(0.0, (Lbg + 0.05) / target - 0.05);
      if (origL < 0.5 && origY <= y_max) return rgb;
      out_c = mb_lin_to_srgb(min(y_pref, y_max));
    } else {
      float pref = origL >= 0.5 ? origL : clamp(1.06 - origL, 0.55, 0.98);
      float y_pref = origL >= 0.5 ? origY : mb_srgb_to_lin(pref);
      float y_min = min(1.0, target * (Lbg + 0.05) - 0.05);
      if (origL >= 0.5 && origY >= y_min) return rgb;
      out_c = mb_lin_to_srgb(max(y_pref, y_min));
    }
    return vec3(out_c);
  }
  // (the ink bare words of ink rgb take over r, what is behind them: one ink by the trimmed mean r.x)
  vec3 mb_bare_ink_pick(vec3 rgb, vec3 r) {
    return mb_bare_ink_for(rgb, r.x);
  }
`,L1=`
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform float u_through;
  uniform highp sampler2D u_ad;
  uniform vec4 u_ad_box[16];
  uniform int u_ad_n;
  uniform int u_ad_cur;
  uniform highp sampler2D u_veil;
  vec4 backdrop4(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0);
  }
  vec3 backdrop(vec2 p) {
    return backdrop4(p).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_backdrop_luma_rect(vec2 c, vec2 h, float hole_y) {
    float sum = 0.0;
    float mx1 = -1.0, mx2 = -1.0;
    float mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        vec4 smp = backdrop4(vec2(px, py));
        float a = (u_through > 0.5) ? clamp(smp.a, 0.0, 1.0) : 1.0;
        float y = mb_ink_luma(clamp(smp.rgb + vec3((1.0 - a) * hole_y), 0.0, 1.0));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    return (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
  }
  float mb_unpack16(vec2 rg) {
    float hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
    float lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
    return (hi * 256.0 + lo) / 65535.0;
  }
  vec4 ad_sample_ink(vec2 ac, vec2 self_c, float fallback_r, bool prefer_dark) {
    if (u_ad_n > 0) {
      int best = -1, best_score = -1;
      float best_d = 1e9;
      vec4 best_px = vec4(0.0);
      for (int i = 0; i < 16; i++) {
        if (i >= u_ad_n) break;
        vec4 box = u_ad_box[i];
        float d = length(ac - box.xy);
        if (d <= 2.0) {
          vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
          int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          bool slot_dark = (code >= 48 && code <= 95);
          bool in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
          bool in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
          bool in_cur = ((u_ad_cur & (1 << i)) != 0);
          int score = (in_strict ? 8 : (in_box ? 4 : 0)) + (in_cur ? 2 : 0) + (slot_dark == prefer_dark ? 1 : 0);
          if (score > best_score || (score == best_score && d < best_d)) {
            best = i; best_score = score; best_d = d; best_px = px;
          }
        }
      }
      if (best < 0) {
        best_score = -1;
        best_d = 1e9;
        for (int i = 0; i < 16; i++) {
          if (i >= u_ad_n) break;
          vec4 box = u_ad_box[i];
          vec2 diff = abs(ac - box.xy);
          if (diff.x <= box.z + 2.0 && diff.y <= box.w + 2.0) {
            float d = length(diff);
            vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
            int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
            bool slot_dark = (code >= 48 && code <= 95);
            bool in_strict = (abs(self_c.x - box.x) <= box.z && abs(self_c.y - box.y) <= box.w);
            bool in_box = (abs(self_c.x - box.x) <= box.z + 2.0 && abs(self_c.y - box.y) <= box.w + 2.0);
            bool in_cur = ((u_ad_cur & (1 << i)) != 0);
            int score = (in_strict ? 8 : (in_box ? 4 : 0)) + (in_cur ? 2 : 0) + (slot_dark == prefer_dark ? 1 : 0);
            if (score > best_score || (score == best_score && d < best_d)) {
              best = i; best_score = score; best_d = d; best_px = px;
            }
          }
        }
      }
      if (best >= 0) {
        return vec4(mb_unpack16(best_px.rg), best_px.a, best_px.b, 1.0);
      }
    }
    float bgL = mb_backdrop_luma_rect(ac, vec2(max(fallback_r, 1.0)), prefer_dark ? 0.0 : 1.0);
    float fbLatch = prefer_dark ? (64.0 / 255.0) : 0.0;
    return vec4(1.0 - smoothstep(0.06, 0.34, bgL), bgL, fbLatch, 0.0);
  }
  vec3 mb_adaptive_ink_at(vec3 rgb, vec2 ac, float fallback_r, vec4 rect) {
    float ch = max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b);
    float origL = luma(rgb);
    if (ch > 0.08) return rgb;
    vec4 cap = ad_sample_ink(ac, rect.xy + rect.zw * 0.5, fallback_r, origL >= 0.5);
    float capsuleDarkT = cap.x;
    float capsuleBgL = cap.y;
    float capsuleLatch = cap.z;
    if (origL >= 0.5) {
      if (cap.w < 0.5) return rgb;
      int code = int(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
      if (code < 48 || code > 95) return rgb;
      float liftW = smoothstep(0.03, 0.08, capsuleBgL);
      return mix(rgb, max(rgb, vec3(0.95)), liftW);
    }
    int code = int(floor(clamp(capsuleLatch, 0.0, 1.0) * 255.0 + 0.5));
    if (code >= 160) {
      float inkT = smoothstep(0.0, 1.0, capsuleDarkT);
      float lightL = clamp(1.06 - origL, 0.68, 0.98);
      return mix(rgb, vec3(lightL), inkT);
    }
    if (origL > 0.16) {
      float darkT = smoothstep(0.0, 1.0, capsuleDarkT);
      return mix(rgb, min(rgb, vec3(0.20)), darkT);
    }
    return rgb;
  }
  ${sp}
  vec3 mb_bare_adaptive_ink_at(vec3 rgb, vec2 ac, vec2 h) {
    return mb_bare_ink_pick(rgb, mb_backdrop_wcag_range(ac, max(h, vec2(1.0))));
  }
  // (bare words' ink, their box ac \xB1 h: between their ink on the light side of grey and on the dark side as their state
  // says (st.g, eased over time: VEIL_FS), or picked now where they have none)
  vec3 mb_bare_ink_held(vec3 rgb, vec2 ac, vec2 h, vec4 st) {
    if (st.a < 0.5) return mb_bare_adaptive_ink_at(rgb, ac, h);
    float bg = mb_backdrop_wcag_luma_rect(ac, max(h, vec2(1.0)));
    return mix(mb_bare_ink_for(rgb, min(bg, 0.1791)), mb_bare_ink_for(rgb, max(bg, 0.1792)), st.g);
  }
  // (the state of bare words whose slot the host put in p.z, as -(slot + 1); none: a = 0)
  vec4 mb_bare_state(float pz) {
    return pz < 0.0 ? texelFetch(u_veil, ivec2(int(-pz + 0.5) - 1, 0), 0) : vec4(0.0);
  }
  vec2 ad_sample(vec2 ac, float fallback_r, bool is_dark_glass, float tint_a) {
    if (u_ad_n > 0) {
      int best = -1;
      float best_d = 1e9;
      vec4 best_px = vec4(0.0);
      for (int i = 0; i < 16; i++) {
        if (i >= u_ad_n) break;
        float d = length(ac - u_ad_box[i].xy);
        if (d <= 2.0 && d < best_d) {
          vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
          int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
          bool slot_dark = (code >= 48 && code <= 95);
          if (slot_dark != is_dark_glass) continue;
          best = i; best_d = d; best_px = px;
        }
      }
      if (best < 0) {
        best_d = 1e9;
        for (int i = 0; i < 16; i++) {
          if (i >= u_ad_n) break;
          vec2 diff = abs(ac - u_ad_box[i].xy);
          if (diff.x <= u_ad_box[i].z + 2.0 && diff.y <= u_ad_box[i].w + 2.0) {
            float d = length(diff);
            if (d < best_d) {
              vec4 px = texelFetch(u_ad, ivec2(i, 0), 0);
              int code = int(floor(clamp(px.b, 0.0, 1.0) * 255.0 + 0.5));
              bool slot_dark = (code >= 48 && code <= 95);
              if (slot_dark != is_dark_glass) continue;
              best = i; best_d = d; best_px = px;
            }
          }
        }
      }
      if (best >= 0) {
        return vec2(mb_unpack16(best_px.rg), 1.0);
      }
    }
    float bgL = mb_backdrop_luma_rect(ac, vec2(max(fallback_r, 1.0)), is_dark_glass ? 0.0 : 1.0);
    float baseDens = mix(0.404, tint_a, smoothstep(0.405, 0.46, tint_a));
    float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
    if (is_dark_glass) return vec2(smoothstep(0.08, 0.42, bgL) * (1.0 - extra), 0.0);
    float c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
    float effBgL = c_eq * c_eq;
    return vec2((1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra), 0.0);
  }`,cp=`#version 300 es
${op(L1,`
    if (vid == 2 || vid == 5) {
      if (kind == 7) {
        // inked by how light what is under its glass is, looked at round the glass's middle and locally
        // (bare, slot 23 below 0: one ink for the whole text, from its own box, held over time as its state says)
        v_color.rgb = a_pad.w < 0.0 ? mb_bare_ink_held(a_color.rgb, a_pad.yz, mb_bare_half(-a_pad.w), mb_bare_state(a_p.z))
                                    : mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
      } else if (kind == 10 || kind == 11 || kind == 18) {
        // (bare: inked by what is behind the line's or the shape's own middle (a shape's offset in p.zw), one ink for all of it)
        if (a_pad.w > 0.0) v_color.rgb = mb_adaptive_ink_at(a_color.rgb, a_pad.yz, a_pad.w * 0.5, a_rect);
        else if (a_pad.w < 0.0)
          v_color.rgb = mb_bare_adaptive_ink_at(a_color.rgb, a_rect.xy + a_rect.zw * 0.5 + ((kind == 11 || kind == 18) ? a_p.zw : vec2(0.0)),
                                                vec2(max(-a_pad.w * 0.5, 1.0)));
      } else if (kind == 0 && a_pad.w < 0.0 && !tail_05) {
        vec4 col = a_color;
        float ch = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
        vec4 cap = ad_sample_ink(a_pad.yz, a_rect.xy + a_rect.zw * 0.5, -a_pad.w * 0.5, false);
        int code = int(floor(clamp(cap.z, 0.0, 1.0) * 255.0 + 0.5));
        float darkT = (code >= 160) ? cap.x : 0.0;
        if (ch <= 0.08 && luma(col.rgb) < 0.5) {
          col.rgb = mix(col.rgb, vec3(1.0), darkT);
          col.a = mix(col.a, (col.a >= 0.75) ? col.a : min(col.a * 1.45, 0.28), darkT);
        } else if (ch > 0.08 && luma(col.rgb) < 0.35) {
          col.rgb = mix(col.rgb, min(col.rgb * 1.65 + vec3(0.28, 0.20, 0.18), vec3(1.0)), darkT);
          col.a = mix(col.a, (col.a >= 0.75) ? col.a : min(col.a * 1.45, 0.36), darkT);
        }
        v_color = col;
      } else if (kind == 6 && a_c2.z < -0.5) {
        if (smoothstep(0.105, 0.305, a_color.a) > 0.0) {
          bool is_dark_v = (luma(a_color.rgb) < 0.35);
          bool merged_v = (a_pad.w > 0.0);
          vec2 ac = merged_v ? ((u_gb.xy + u_gb.zw) * 0.5) : (a_rect.xy + a_rect.zw * 0.5);
          float ar = (merged_v ? max(min(u_gb.z - u_gb.x, u_gb.w - u_gb.y) * 0.5, 1.0) : max(min(a_rect.z, a_rect.w) * 0.5, 1.0)) * 0.5;
          vec2 ad = ad_sample(ac, ar, is_dark_v, a_color.a);
          v_pad.x = ad.x;
          v_p.y = 6.0 + ad.y * 0.25;
        }
      }
    }`)}`;function D1(e){return e===$l||e===Ha?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function F1(e){if(e===null)return ip;if(e===-1)return cp;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+cp.slice(t.length)}function fp(e){return e===0||e===7||e===11}function P1(e,t,r=!1){const n=`#version 300 es
`,i=t?fp(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+i+o+C1.slice(n.length)}const C1=`#version 300 es
  precision highp float;
  precision highp int;
  #ifndef ONE_KIND
  #define ONE_KIND -1
  #endif
  // Liquid glass compile-time specialization:
  //   ONE_KIND 6  : merged liquid group (sd_group, no single shape, no droplet, no bubble tail)
  //   ONE_KIND 20 : regular single liquid glass (col.a > 0.106, no bubble tail, no droplet, no clear branch)
  //   ONE_KIND 21 : clear / droplet single liquid glass (col.a <= 0.104, no bubble tail, no regular glass branches)
  //   ONE_KIND 13 : full single liquid glass (bubble-tail liquid glass & full single-shape parity)
  #if ONE_KIND < 0 || ONE_KIND == 6 || ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21
  #define MB_HAS_LIQUID 1
  #else
  #define MB_HAS_LIQUID 0
  #endif
  #if ONE_KIND == 13 || ONE_KIND == 20 || ONE_KIND == 21
  #define MB_SINGLE_LIQUID 1
  #else
  #define MB_SINGLE_LIQUID 0
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 13 || ONE_KIND == 21
  #define MB_HAS_DROPLET 1
  #else
  #define MB_HAS_DROPLET 0
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 13
  #define MB_HAS_BUBBLE 1
  #else
  #define MB_HAS_BUBBLE 0
  #endif
  #if ONE_KIND != 21
  #define MB_HAS_REG_LIQUID 1
  #else
  #define MB_HAS_REG_LIQUID 0
  #endif
  #if ONE_KIND != 20
  #define MB_HAS_CLEAR_LIQUID 1
  #else
  #define MB_HAS_CLEAR_LIQUID 0
  #endif
  flat in vec4 v_rot;
  flat in vec4 v_rect; flat in vec4 v_packed; flat in vec4 v_color; flat in vec4 v_c2; flat in vec4 v_clip; flat in vec4 v_pad;
  flat in vec4 v_rc; flat in vec4 v_rr; flat in vec4 v_oclip; flat in vec4 v_orc;
  flat in uvec4 v_rs_ors;
  flat in vec4 v_rclip;
  in vec4 v_ramp;
  vec4 v_p;
  // (v_rs_ors taken apart: main)
  vec4 v_rs;
  vec4 v_ors;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
  uniform float u_gamut;
  uniform vec2 u_origin;
  // the glyphs' atlas: an array of pages 4096 square (a glyph on page p is p pages down: H.atlasPages)
  uniform highp sampler2DArray u_atlas;
  uniform sampler2D u_img;
  uniform int u_img_mips;
  // glass (packages/ui/src/glass.pion): the blurred copy under it and where a point is in it (uv = p * u_map.xy + u_map.zw, kept
  // in u_uvc), a liquid group's shapes and corners, how many
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  // a liquid group's bounds (as the vertex shader has them)
  uniform vec4 u_gb;
  uniform vec4 u_shape[8];
  uniform vec4 u_rad[8];
  uniform int u_n;
  uniform float u_through;
  uniform vec2 u_glight;
  uniform highp sampler2D u_ad;
  uniform vec4 u_ad_box[16];
  uniform int u_ad_n;
  out vec4 o;
  vec3 mb_luma_weights(float gf) { return (int(gf + 0.5) & 1) != 0 ? vec3(0.2289746, 0.6917385, 0.0792869) : vec3(0.2126, 0.7152, 0.0722); }
  float mb_srgb_to_lin_1(float v) { return v <= 0.04045 ? v / 12.92 : pow(max((v + 0.055) / 1.055, 0.0), 2.4); }
  float mb_lin_to_srgb_1(float v) { float x = clamp(v, 0.0, 1.0); return x <= 0.0031308 ? x * 12.92 : 1.055 * pow(x, 1.0 / 2.4) - 0.055; }
  vec3 mb_srgb_to_p3(vec3 c) {
    vec3 l = vec3(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
    vec3 p = vec3(0.8224619687 * l.r + 0.1775380313 * l.g, 0.0331941989 * l.r + 0.9668058011 * l.g, 0.0170826307 * l.r + 0.0723974407 * l.g + 0.9105199286 * l.b);
    return vec3(mb_lin_to_srgb_1(p.r), mb_lin_to_srgb_1(p.g), mb_lin_to_srgb_1(p.b));
  }
  vec4 mb_srgb_premul_to_p3(vec4 p) {
    if (p.a <= 1e-5) return p;
    vec3 unp = clamp(p.rgb / p.a, 0.0, 1.0);
    return vec4(mb_srgb_to_p3(unp) * p.a, p.a);
  }
  vec3 mb_p3_to_srgb(vec3 c) {
    vec3 l = vec3(mb_srgb_to_lin_1(c.r), mb_srgb_to_lin_1(c.g), mb_srgb_to_lin_1(c.b));
    vec3 s = vec3(1.2249401763 * l.r - 0.2249401763 * l.g, -0.0420569547 * l.r + 1.0420569547 * l.g, -0.0196375546 * l.r - 0.0786360456 * l.g + 1.0982736002 * l.b);
    return vec3(mb_lin_to_srgb_1(s.r), mb_lin_to_srgb_1(s.g), mb_lin_to_srgb_1(s.b));
  }
  vec4 mb_p3_premul_to_srgb(vec4 p) {
    if (p.a <= 1e-5) return p;
    vec3 unp = clamp(p.rgb / p.a, 0.0, 1.0);
    return vec4(mb_p3_to_srgb(unp) * p.a, p.a);
  }
  vec4 mb_convert_ext_tex(vec4 pic, float gf_f) {
    int gf = int(gf_f + 0.5);
    if ((gf & 2) != 0) return mb_p3_premul_to_srgb(pic);
    if ((gf & 4) != 0) return mb_srgb_premul_to_p3(pic);
    return pic;
  }
  ${lp}
  #if ONE_KIND == 4
  float mb_cr(float x) {
    x = abs(x);
    if (x >= 2.0) return 0.0;
    if (x < 1.0) return (1.5 * x - 2.5) * x * x + 1.0;
    return ((-0.5 * x + 2.5) * x - 4.0) * x + 2.0;
  }
  void mb_cr5(float tc, float inv_sz, float s, out float u[5], out float w[5]) {
    float c = floor(tc), f = tc - c, is = 1.0 / s;
    float k0 = mb_cr((-3.0 - f) * is), k1 = mb_cr((-2.0 - f) * is);
    float k2 = mb_cr((-1.0 - f) * is), k3 = mb_cr(( 0.0 - f) * is);
    float k4 = mb_cr(( 1.0 - f) * is), k5 = mb_cr(( 2.0 - f) * is);
    float k6 = mb_cr(( 3.0 - f) * is), k7 = mb_cr(( 4.0 - f) * is);
    float wA = k0 + k1, wC = k3 + k4, wE = k6 + k7;
    float sum = wA + k2 + wC + k5 + wE;
    float norm = sum > 1e-6 ? 1.0 / sum : 1.0;
    u[0] = (c - 2.5 + (wA < -1e-6 ? k1 / wA : 0.0)) * inv_sz;
    u[1] = (c - 0.5) * inv_sz;
    u[2] = (c + 0.5 + (wC >  1e-6 ? k4 / wC : 0.0)) * inv_sz;
    u[3] = (c + 2.5) * inv_sz;
    u[4] = (c + 3.5 + (wE < -1e-6 ? k7 / wE : 0.0)) * inv_sz;
    w[0] = wA * norm; w[1] = k2 * norm; w[2] = wC * norm; w[3] = k5 * norm; w[4] = wE * norm;
  }
  vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
    vec2 sz = vec2(textureSize(u_img, 0));
    vec2 rate = vec2(length(dudx * sz), length(dudy * sz));
    if (max(abs(rate.x - 1.0), abs(rate.y - 1.0)) < 0.005)
      return textureLod(u_img, uv, 0.0);
    if (max(rate.x, rate.y) <= 1.005) {
      vec2 pos = uv * sz - 0.5;
      vec2 tc = floor(pos), f = pos - tc;
      vec2 f2 = f * f, f3 = f2 * f;
      vec2 w0 = -0.5 * f3 + f2 - 0.5 * f;
      vec2 w1 =  1.5 * f3 - 2.5 * f2 + 1.0;
      vec2 w2 = -1.5 * f3 + 2.0 * f2 + 0.5 * f;
      vec2 w3 =  0.5 * f3 - 0.5 * f2;
      vec2 w12 = w1 + w2;
      vec2 t0 = (tc - 0.5) / sz;
      vec2 t12 = (tc + 0.5 + w2 / w12) / sz;
      vec2 t3 = (tc + 2.5) / sz;
      vec4 c =
        (textureLod(u_img, vec2(t0.x,  t0.y),  0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t0.y),  0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t0.y),  0.0) * w3.x)  * w0.y +
        (textureLod(u_img, vec2(t0.x,  t12.y), 0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t12.y), 0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t12.y), 0.0) * w3.x)  * w12.y +
        (textureLod(u_img, vec2(t0.x,  t3.y),  0.0) * w0.x  +
         textureLod(u_img, vec2(t12.x, t3.y),  0.0) * w12.x +
         textureLod(u_img, vec2(t3.x,  t3.y),  0.0) * w3.x)  * w3.y;
      c.a = clamp(c.a, 0.0, 1.0);
      c.rgb = clamp(c.rgb, 0.0, c.a);
      return c;
    }
    float rmin = min(rate.x, rate.y);
    int mips = max(u_img_mips, 1);
    int L = (mips > 1 && rmin > 2.0) ? min(int(max(0.0, ceil(log2(rmin)) - 1.0)), mips - 1) : 0;
    vec2 msz = vec2(textureSize(u_img, L));
    vec2 s = vec2(length(dudx * msz), length(dudy * msz));
    if (max(s.x, s.y) > 2.05) return textureGrad(u_img, uv, dudx, dudy);
    float ux[5], wx[5], uy[5], wy[5];
    mb_cr5(uv.x * msz.x - 0.5, 1.0 / msz.x, max(s.x, 1.0), ux, wx);
    mb_cr5(uv.y * msz.y - 0.5, 1.0 / msz.y, max(s.y, 1.0), uy, wy);
    vec4 c = vec4(0.0);
    float lv = float(L);
    for (int j = 0; j < 5; j++) {
      vec4 row = vec4(0.0);
      for (int i = 0; i < 5; i++)
        row += textureLod(u_img, vec2(ux[i], uy[j]), lv) * wx[i];
      c += row * wy[j];
    }
    c.a = clamp(c.a, 0.0, 1.0);
    c.rgb = clamp(c.rgb, 0.0, c.a);
    return c;
  }
  #elif ONE_KIND < 0
  vec4 mb_sample_pic(vec2 uv, vec2 dudx, vec2 dudy) {
    return textureGrad(u_img, uv, dudx, dudy);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 8 || MB_HAS_LIQUID
  float sd_rr(vec2 p, vec4 r, vec4 rad) {
    vec2 hs = r.zw * 0.5;
    return mb_sd_box(p - r.xy - hs, hs, mb_corner_of(p - r.xy - hs, rad), 1e9);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5
  // a notch cut into the top edge (scene.pion 21-23): a circle about the top's middle (pad.y below it, pad.z its
  // radius), met by the edge through fillets (pad.w): the rounded intersection with what is outside the circle
  float notch_cut(float d, vec2 p, vec4 r, vec4 pad) {
    if (pad.z <= 0.0) return d;
    float b = pad.z - length(p - vec2(r.x + r.z * 0.5, r.y + pad.y));
    float f = max(pad.w, 0.0);
    vec2 u = max(vec2(f + d, f + b), 0.0);
    return min(-f, max(d, b)) + length(u);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 2 || ONE_KIND == 5 || ONE_KIND == 13
  float sd_popover_arrow(vec2 p, vec4 r, vec4 rad, float pad_w) {
    vec2 hs0 = r.zw * 0.5;
    float d_box = mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    float code = -pad_w - 3.0;
    int side = int(floor(code / 4096.0));
    float off = (code - float(side) * 4096.0) * 0.5;
    float edge_len = (side < 2) ? r.z : r.w;
    float cross_len = (side < 2) ? r.w : r.z;
    float r_a = (side == 0) ? rad.x : ((side == 1) ? rad.w : ((side == 2) ? rad.x : rad.y));
    float r_b = (side == 0) ? rad.y : ((side == 1) ? rad.z : ((side == 2) ? rad.w : rad.z));
    float min_off = min(edge_len * 0.5, max(abs(r_a), 4.0) + 14.0);
    float max_off = max(edge_len * 0.5, edge_len - max(abs(r_b), 4.0) - 14.0);
    off = clamp(off, min_off, max_off);
    vec2 q;
    if (side == 0) q = vec2(p.x - (r.x + off), p.y - r.y);
    else if (side == 1) q = vec2(p.x - (r.x + off), (r.y + r.w) - p.y);
    else if (side == 2) q = vec2(p.y - (r.y + off), p.x - r.x);
    else q = vec2(p.y - (r.y + off), (r.x + r.z) - p.x);
    float edge_margin = min(off, edge_len - off);
    float base_y = min(min(22.0, cross_len * 0.5), max(2.0, edge_margin - 15.0));
    float apex_y = -7.5;
    float tip_r = 2.5;
    float half_b = base_y - apex_y;
    vec2 u = vec2(abs(q.x), q.y);
    vec2 v = u - vec2(0.0, apex_y);
    vec2 e = vec2(half_b, half_b);
    float t = clamp(dot(v, e) / max(dot(e, e), 1e-6), 0.0, 1.0);
    vec2 w1 = v - e * t;
    vec2 w2 = vec2(max(u.x - half_b, 0.0), u.y - base_y);
    float d2 = min(dot(w1, w1), dot(w2, w2));
    float s_in = max((v.x - v.y) * 0.70710678, u.y - base_y);
    float d_tri = (s_in < 0.0 ? -sqrt(d2) : sqrt(d2)) - tip_r;
    float h_sm = max(4.0 - abs(d_box - d_tri), 0.0) * 0.25;
    return min(d_box, d_tri) - h_sm * h_sm;
  }
  #endif
  #if MB_HAS_BUBBLE
  vec2 mb_cbez_dw(vec2 q, vec2 p0, vec2 p1, vec2 p2, vec2 p3, int n) {
    vec2 a = p0;
    float d2 = 1e20;
    float w = 0.0;
    float inv_n = 1.0 / float(n);
    for (int i = 1; i <= 12; i++) {
      if (i > n) break;
      float t = float(i) * inv_n;
      float m = 1.0 - t;
      float m2 = m * m, t2 = t * t;
      vec2 b = (m2 * m) * p0 + (3.0 * m2 * t) * p1 + (3.0 * m * t2) * p2 + (t2 * t) * p3;
      vec2 pa = q - a, ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
      vec2 diff = pa - ba * h;
      d2 = min(d2, dot(diff, diff));
      if ((a.y > q.y) != (b.y > q.y)) {
        if (q.x < a.x + (q.y - a.y) * (b.x - a.x) / (b.y - a.y)) w = 1.0 - w;
      }
      a = b;
    }
    return vec2(d2, w);
  }
  float sd_bubble_shape(vec2 p, vec4 r, vec4 rad, float pad_w) {
    if (r.z <= 0.0 || r.w <= 0.0) return 1e6;
    if (pad_w > -0.5) {
      vec2 hs0 = r.zw * 0.5;
      return mb_sd_box(p - r.xy - hs0, hs0, mb_corner_of(p - r.xy - hs0, rad), 1e9);
    }
    if (pad_w <= -2.5) {
      return sd_popover_arrow(p, r, rad, pad_w);
    }
    float tail_side = (pad_w > -1.5) ? 1.0 : -1.0;
    float w = r.z, h = r.w;
    vec2 lp = vec2(tail_side > 0.0 ? (p.x - r.x) : (r.x + w - p.x), p.y - r.y);
    float tl = tail_side > 0.0 ? rad.x : rad.y;
    float tr = tail_side > 0.0 ? rad.y : rad.x;
    float bl = tail_side > 0.0 ? rad.w : rad.z;
    vec2 hs = vec2(w * 0.5, h * 0.5);
    vec2 c = lp - hs;
    float r_quad = (c.x < 0.0 && c.y < 0.0) ? tl : ((c.x >= 0.0 && c.y < 0.0) ? tr : ((c.x < 0.0 && c.y >= 0.0) ? bl : 0.0));
    float d_smooth = mb_sd_box(c, hs, r_quad, 1e9);
    float ts = clamp(min(w, h) / 36.0, 0.55, 1.0);
    vec2 q = (lp - vec2(w, h)) / ts;
    if (q.x <= -18.0 && d_smooth > 0.0) return d_smooth;
    if (q.x <= -36.0 || q.y <= -30.0) return d_smooth;
    if (d_smooth <= 0.0 && max(-18.0 - q.x, -11.5 - q.y) * ts >= -d_smooth) return d_smooth;
    vec2 r0 = mb_cbez_dw(q, vec2(0.0, -11.5), vec2(0.0, -5.6), vec2(1.7, -2.2), vec2(4.45, -1.65), 12);
    vec2 r1 = mb_cbez_dw(q, vec2(4.45, -1.65), vec2(5.48, -1.48), vec2(5.45, -0.15), vec2(4.05, 0.0), 6);
    vec2 r2 = mb_cbez_dw(q, vec2(4.05, 0.0), vec2(0.8, 0.0), vec2(-4.2, -0.8), vec2(-7.5, -3.5), 10);
    vec2 r3 = mb_cbez_dw(q, vec2(-7.5, -3.5), vec2(-10.5, -1.2), vec2(-13.8, 0.0), vec2(-18.0, 0.0), 10);
    float ud_t = sqrt(min(min(r0.x, r1.x), min(r2.x, r3.x)));
    if (q.x > -18.0 && q.y > -11.5) {
      int wsum = int(r0.y + r1.y + r2.y + r3.y + 0.5);
      bool in_core = (wsum == 1 || wsum == 3);
      float d_tail = (in_core ? -ud_t : ud_t) * ts;
      return max(d_tail, max(-lp.y, -lp.x));
    }
    if (d_smooth <= 0.0) {
      return max(d_smooth, -ud_t * ts);
    }
    if (q.x > 0.0) {
      return min(d_smooth, ud_t * ts);
    }
    return d_smooth;
  }
  #endif
  #if MB_HAS_LIQUID
  #if MB_HAS_BUBBLE
  #define MB_SD_SINGLE(p, r, rad, pw) sd_bubble_shape(p, r, rad, pw)
  #else
  float mb_sd_single_rr(vec2 p, vec4 r, vec4 rad) {
    if (r.z <= 0.0 || r.w <= 0.0) return 1e6;
    return sd_rr(p, r, rad);
  }
  #define MB_SD_SINGLE(p, r, rad, pw) mb_sd_single_rr(p, r, rad)
  #endif
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 6
  float smin_k(float a, float b, float k) {
    if (k <= 0.0) return min(a, b);
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }
  float sd_group(vec2 p, float k) {
    float d = 1e9;
    for (int i = 0; i < 8; i++) {
      if (i >= u_n) break;
      d = smin_k(d, sd_rr(p, u_shape[i], u_rad[i]), k);
    }
    return d;
  }
  #endif
  #if MB_HAS_LIQUID
  // Integral of linear ramp from 0 to w (contourOffset = 0, width w in device px)
  float mb_contour_int(float t, float w) {
    float u = clamp(t, 0.0, w);
    return u - u * u / (2.0 * w);
  }
  float mb_bevel_F(float t, float w0, float L) {
    if (t <= w0) return t;
    return w0 + L * (1.0 - exp(-(t - w0) / max(L, 0.0001)));
  }
  float mb_bevel_cov(float sd_px, float sc, float w0_pt, float L_pt) {
    float invS = 1.0 / max(sc, 1.0);
    float s0 = max(sd_px - 0.5, 0.0) * invS;
    float s1 = max(sd_px + 0.5, 0.0) * invS;
    if (s1 <= s0) return 0.0;
    return max(sc * (mb_bevel_F(s1, w0_pt, L_pt) - mb_bevel_F(s0, w0_pt, L_pt)), 0.0);
  }
  #endif
  #if MB_HAS_DROPLET
  float mb_snell_intersect(float s, float ior, float H_opt) {
    float invLen = inversesqrt(1.0 + s * s);
    float cosI = invLen;
    float sinI = abs(s) * invLen;
    float eta = 1.0 / ior;
    float sinT = sinI * eta;
    float cosT = sqrt(max(1.0 - sinT * sinT, 0.0001));
    float k = eta * cosI - cosT;
    float Tr = k * (s * invLen);
    float Tz = -eta + k * invLen;
    return H_opt * (Tr / max(-Tz, 0.0001));
  }
  vec2 mb_droplet_snell(float d, float rawAmount, float halfMinor, int role, float ior) {
    float hs = clamp(halfMinor / 19.2, 0.72, 1.25);
    float refScale = clamp(rawAmount / 9.0, 0.0, 2.0);
    float medialTaper = 1.0 - smoothstep(0.68 * halfMinor, 0.96 * halfMinor, d);
    float s_lip = 0.0;
    float s_cap = 0.0;
    float H_opt = 0.0;
    if (role == 1) {
      float r_lip = 5.0 * hs;
      float L_lip = 1.15 * hs;
      s_lip = 10.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
      H_opt = 9.4 * hs * refScale;
    } else if (role == 2) {
      float r_lip = 3.8 * hs;
      float L_lip = 0.52 * hs;
      s_lip = 6.3 * exp(-d / L_lip) * (1.0 - smoothstep(0.55 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 1.20 * hs, 0.0) / (2.80 * hs);
      s_cap = 1.28 * 1.847264 * u * u * exp(-u) * medialTaper;
      H_opt = 10.6 * hs * refScale;
    } else if (role == 3) {
      float r_lip = 2.15 * hs;
      float L_lip = 0.42 * hs;
      s_lip = 14.5 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 1.95 * hs, 0.0) / (1.80 * hs);
      float capCut = 1.0 - smoothstep(7.5 * hs, 10.5 * hs, d);
      s_cap = 1.16 * 1.847264 * u * u * exp(-u) * capCut * medialTaper;
      H_opt = 10.6 * hs * refScale;
    } else if (role == 5) {
      float r_lip = 12.0 * hs;
      float L_lip = 4.6 * hs;
      s_lip = 2.6 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      H_opt = 5.4 * hs * min(refScale, 1.5);
    } else {
      float r_lip = 4.4 * hs;
      float L_lip = 1.75 * hs;
      s_lip = 1.45 * exp(-d / L_lip) * (1.0 - smoothstep(0.45 * r_lip, r_lip, d)) * medialTaper;
      float u = max(d - 2.6 * hs, 0.0) / (2.4 * hs);
      float capCut = 1.0 - smoothstep(8.5 * hs, 12.0 * hs, d);
      s_cap = 0.55 * 1.847264 * u * u * exp(-u) * capCut * medialTaper;
      H_opt = 3.2 * hs * min(refScale, 1.5);
    }
    return vec2(mb_snell_intersect(s_lip - s_cap, ior, H_opt), s_lip);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 5 || MB_HAS_LIQUID
  vec4 backdrop4(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0);
  }
  vec3 backdrop(vec2 p) {
    return backdrop4(p).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  #endif
  // A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
  // it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
  // where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
  highp float mb_qpx(highp float c, highp float s) {
    highp float p = c * s;
    if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) return p;
    return floor(p * 64.0 + 0.5) / 64.0;
  }
  highp vec4 mb_qpx4(highp vec4 c, highp float s) { return vec4(mb_qpx(c.x, s), mb_qpx(c.y, s), mb_qpx(c.z, s), mb_qpx(c.w, s)); }
  // The point and clip a rounded clip is worked out from: where cp is the pixel itself (px_clip), its middle fpx less the
  // clip's corner, both in pixels and the clip quantized (mb_qpx4), so a pixel and its clip moved whole pixels together
  // are covered the same to the bit.
  vec4 mb_clip_at(vec4 c, vec2 cp, vec2 fpx, bool px_clip, out vec2 lp) {
    if (!px_clip) { lp = cp; return c; }
    vec4 cq = mb_qpx4(c, u_scale);
    lp = (fpx - cq.xy) / u_scale;
    return vec4(0.0, 0.0, (cq.zw - cq.xy) / u_scale);
  }
  #ifndef MB_PLAIN_CLIP
  // how much of the pixel at p its rounded clip keeps (r: the corners' radii, top left, then clockwise; s: how smooth
  // each is), its edge covered as a box's own (0.5 - d * scale), so what it cuts meets the ground of the box that cuts it
  float clip_cover(vec2 p, vec4 c, vec4 r, vec4 s, float scale) {
    #ifdef MB_COMPACT
    float band = 1.0 + 2.0 / scale;
    float d = mb_sd_clip(p, c, vec4(0.0), vec4(0.0), band);
    vec2 hs = max((c.zw - c.xy) * 0.5, vec2(0.0));
    vec2 tl = p - c.xy, br = c.zw - p;
    for (int i = 0; i < 4; ++i) {
      if (r[i] > 0.0) {
        float lim = r[i] * (s[i] < 0.0 ? 1.0 : (s[i] >= 1.0 ? 1.25 : 1.75));
        bool left = i == 0 || i == 3, top = i < 2;
        if ((left ? tl.x : br.x) < lim && (top ? tl.y : br.y) < lim) {
          vec2 corner = vec2(left ? c.x : c.z, top ? c.y : c.w);
          vec2 inward = vec2(left ? 1.0 : -1.0, top ? 1.0 : -1.0);
          d = max(d, mb_clip_corner(p, corner, inward, hs, r[i], s[i], band));
        }
      }
    }
    #else
    float d = mb_sd_clip(p, c, r, s, 1.0 + 2.0 / scale);
    #endif
    return clamp(0.5 - d * scale, 0.0, 1.0);
  }
  #endif
  #if ONE_KIND < 0 || ONE_KIND == 10
  float mb_sd_quad_bezier(vec2 pos, vec2 A, vec2 B, vec2 C) {
    vec2 a = B - A;
    vec2 b = A - 2.0 * B + C;
    vec2 c = a * 2.0;
    vec2 d = A - pos;
    vec2 ac = C - A;
    float bb = dot(b, b);
    float t_lin = clamp(dot(pos - A, ac) / max(dot(ac, ac), 1e-12), 0.0, 1.0);
    // Collinear fallback for normalized [0,1] coords (residual <= ~1.25e-6 * chord length)
    if (bb <= 1e-10 * max(dot(a, a), 1e-8)) {
      return length(pos - A - ac * t_lin);
    }
    vec2 vl = d + (c + b * t_lin) * t_lin;
    float bestT = t_lin;
    float res = dot(vl, vl);
    float kk = 1.0 / bb;
    float kx = kk * dot(a, b);
    float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
    float kz = kk * dot(d, a);
    float p = ky - kx * kx;
    float p3 = p * p * p;
    float q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
    float h = q * q + 4.0 * p3;
    if (h >= 0.0) {
      float sh = sqrt(h);
      vec2 x = (vec2(sh, -sh) - q) * 0.5;
      vec2 uv = sign(x) * pow(max(abs(x), vec2(1e-20)), vec2(1.0 / 3.0));
      float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
      vec2 v = d + (c + b * t) * t;
      float dd = dot(v, v);
      if (dd < res) { res = dd; bestT = t; }
    } else {
      float z = sqrt(-p);
      float denom = min(p * z * 2.0, -1e-12);
      float ang = acos(clamp(q / denom, -1.0, 1.0)) / 3.0;
      float m = cos(ang);
      float n = sin(ang) * 1.732050808;
      float t0 = clamp((m + m) * z - kx, 0.0, 1.0);
      float t1 = clamp((-n - m) * z - kx, 0.0, 1.0);
      float t2 = clamp((n - m) * z - kx, 0.0, 1.0);
      vec2 v0 = d + (c + b * t0) * t0;
      vec2 v1 = d + (c + b * t1) * t1;
      vec2 v2 = d + (c + b * t2) * t2;
      float d0 = dot(v0, v0), d1 = dot(v1, v1), d2 = dot(v2, v2);
      if (d0 < res) { res = d0; bestT = t0; }
      if (d1 < res) { res = d1; bestT = t1; }
      if (d2 < res) { res = d2; bestT = t2; }
    }
    // 2 safeguarded Newton-Raphson steps eliminate float32 Cardano cancellation on shallow curves
    for (int ni = 0; ni < 2; ni++) {
      vec2 vn = d + (c + b * bestT) * bestT;
      vec2 dp = c + 2.0 * b * bestT;
      float fp = dot(dp, dp) + 2.0 * dot(vn, b);
      if (fp > 1e-12) {
        float nt = clamp(bestT - dot(vn, dp) / fp, 0.0, 1.0);
        vec2 nv = d + (c + b * nt) * nt;
        float nd = dot(nv, nv);
        if (nd < res) { res = nd; bestT = nt; } else { break; }
      } else { break; }
    }
    return sqrt(res);
  }
  #endif
  // what it shows at p, as if uncut
  void shade(vec2 p, float fade_r, float cover) {
    bool axis_aligned = dot(v_rot.xy, v_rot.xy) == 0.0;
    vec2 screen_px = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) + u_origin * u_scale;
    vec2 local_px = screen_px - v_rot.zw, size_px = v_rect.zw * u_scale;
    int kind = (MB_SINGLE_LIQUID != 0) ? 6 : (ONE_KIND >= 0 ? ONE_KIND : int(v_p.y + 0.5));
    #if ONE_KIND < 0 || ONE_KIND == 9
    // a native view's hole: covered as a box's own edge (mb_sd_box: its smooth or circular corners), erased by that
    // cover (drawn destination-out), so its edge meets the element under the canvas without steps
    if (kind == 9) { vec2 hh = v_rect.zw * 0.5; vec2 hq = p - v_rect.xy - hh; float a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, v_rr), 1.0 + 2.0 / u_scale) * u_scale, 0.0, 1.0); if (a <= 0.0) discard; o = vec4(0.0, 0.0, 0.0, a * v_color.a); return; }
    #endif
    vec4 col = v_color;
    #if ONE_KIND < 0 || ONE_KIND == 18
    if (kind == 18) {
      vec2 lp = p - v_rect.xy;
      float a = mb_quad_cover(lp, v_c2.xy * v_rect.zw, v_c2.zw * v_rect.zw, v_rr.xy * v_rect.zw, v_rr.zw * v_rect.zw, int(v_p.x + 0.5), u_scale);
      o = vec4(col.rgb, 1.0) * (col.a * a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 10
    if (kind == 10) {
      // stroke type in p.z: segment (0), quadratic Bezier (1), circular arc (2)
      // Evaluate in rect-local coordinates (translation-stable to ~1 ulp of world coords).
      vec2 lp = p - v_rect.xy;
      float d;
      if (v_p.z > 1.5) {
        vec2 q0 = lp - v_rr.xy;
        vec2 q = vec2(abs(-q0.x * v_c2.y + q0.y * v_c2.x), q0.x * v_c2.x + q0.y * v_c2.y);
        vec2 sc = v_c2.zw;
        float ra = v_rr.z;
        bool cap = (sc.x <= 0.0 && sc.y > 0.0) || (sc.y * q.x > sc.x * q.y);
        d = (cap ? length(q - sc * ra) : abs(length(q) - ra)) - v_p.x;
      } else if (v_p.z > 0.5) {
        float s = max(max(v_rect.z, v_rect.w), 1.0);
        vec2 sz = v_rect.zw / s;
        d = mb_sd_quad_bezier(lp / s, v_c2.xy * sz, v_rr.xy * sz, v_c2.zw * sz) * s - v_p.x;
      } else {
        vec2 a = v_c2.xy * v_rect.zw, c = v_c2.zw * v_rect.zw;
        vec2 ab = c - a;
        float h = clamp(dot(lp - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
        d = length(lp - a - ab * h) - v_p.x;
      }
      o = vec4(col.rgb, 1.0) * col.a * clamp(0.5 - d * u_scale, 0.0, 1.0);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 1 || ONE_KIND == 3 || ONE_KIND == 7 || ONE_KIND == 11
    if (kind == 1 || kind == 3 || kind == 7 || kind == 11) {
      // within its own cell (c2: where in the atlas, in texels), however its rect is stretched or turned: a sample
      // past the cell's edge texels would blend in what lies beside it (another glyph, one left from before the
      // atlas started over). One drawn as big as its picture, not turned, its corner on a pixel: each pixel its
      // texel's centre, as win_render.cpp takes it (worked out of where it is across the rect, a float's division
      // took a texel's neighbour in where its rounding fell, at 3, 2.625 and 1.5 pixels a point and far across)
      vec2 off = abs(v_rect.zw * u_scale - v_c2.zw);
      vec2 r0 = v_rect.xy * u_scale, r0i = floor(r0 + 0.5);
      bool exact = v_p.x == 0.0 && max(off.x, off.y) <= 0.05 && max(abs(r0.x - r0i.x), abs(r0.y - r0i.y)) <= 0.05;
      bool local_glyph = u_blur_layer && axis_aligned && (kind == 1 || kind == 3);
      vec2 tex = exact ? floor((local_glyph ? screen_px : p * u_scale) - r0i) + 0.5
          : (local_glyph ? local_px / size_px : (p - v_rect.xy) / v_rect.zw) * v_c2.zw;
      float layer = max(floor(v_c2.y / 4096.0), 0.0);
      vec2 at = vec2(v_c2.x, v_c2.y - layer * 4096.0);
      vec2 uv = clamp(at + tex, at + 0.5, at + v_c2.zw - 0.5) / 4096.0;
      vec4 t = texture(u_atlas, vec3(uv, layer));
      // Only true kind-1 glyphs support horizontal text gradients; kind-11 icons sharing ONE_KIND=1 may carry a
      // non-zero offset in v_p.w and must not be mistaken for gradient text.
      if (kind == 1 && int(v_p.y + 0.5) == 1 && v_p.w > 0.5) {
        float gt = clamp(local_glyph ? local_px.x / max(size_px.x, 1e-6) : (p.x - v_rect.x) / max(v_rect.z, 1e-6), 0.0, 1.0);
        vec4 c0 = vec4(col.rgb * col.a, col.a);
        vec4 c1 = vec4(v_rr.rgb * v_rr.a, v_rr.a);
        o = mix(c0, c1, gt) * t.a;
        return;
      }
      #if ONE_KIND < 0 || ONE_KIND == 1 || ONE_KIND == 11
      if ((kind == 11 || int(v_p.y + 0.5) == 11) && v_pad.w == 0.0 && (v_pad.y != 0.0 || v_pad.z != 0.0)) {
        vec2 guv = (p - v_rect.xy) / max(v_rect.zw, vec2(1e-6));
        float gt = clamp(v_pad.x + guv.x * v_pad.y + guv.y * v_pad.z, 0.0, 1.0);
        vec4 c0 = vec4(col.rgb * col.a, col.a);
        vec4 c1 = vec4(v_rr.rgb * v_rr.a, v_rr.a);
        vec4 gf = mix(c0, c1, gt);
        gf.rgb = clamp(gf.rgb + vec3(mb_dither(p * u_scale) * gf.a / 255.0), vec3(0.0), vec3(gf.a));
        o = gf * t.a;
        return;
      }
      #endif
      if (kind == 3 && (int(u_gamut + 0.5) & 1) != 0) t = mb_srgb_premul_to_p3(t);
      if (kind == 3 && v_p.w > 0.0) t.rgb = mix(t.rgb, vec3(dot(t.rgb, mb_luma_weights(u_gamut))), v_p.w);
      o = (kind == 1 || kind == 7 || kind == 11) ? vec4(col.rgb, 1.0) * (t.a * col.a) : t * col.a;
      return;
    }
    #endif
    #if MB_HAS_LIQUID
    if (kind == 6) {
      // Copyright 2025, Tim Lehmann for whynotmake.it. Adapted from flutter_liquid_glass
      // liquid_glass_final_render_core.glsl, Apache-2.0.
      float k = v_pad.w;
      #if ONE_KIND != 6
      vec4 s_rr = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      #endif
      float d;
      float halfMinor = 1e9;
      vec2 extSpineVec = vec2(0.0, 0.0);
      bool analytic_grad = false;
      vec2 a_normal = vec2(0.0, 0.0);
      #if MB_SINGLE_LIQUID
      vec2 hs = v_rect.zw * 0.5;
      halfMinor = min(hs.x, hs.y);
      vec2 ct = v_rect.xy + hs;
      vec2 ch = max(hs - vec2(halfMinor, halfMinor), vec2(0.0, 0.0));
      extSpineVec = p - clamp(p, ct - ch, ct + ch);
      #ifdef MB_COMPACT
      bool interior = false;
      d = 0.0;
      #endif
      if (v_pad.w >= -0.5 && v_rect.z > 0.0 && v_rect.w > 0.0) {
        float rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
        float reach = ((rmax <= 0.8 * halfMinor) ? (rmax * 1.25) : min(rmax * 1.75, halfMinor * 1.4)) + 0.51;
        vec2 rel = p - ct;
        vec2 ap = abs(rel);
        float dx = ap.x - hs.x;
        float dy = ap.y - hs.y;
        if (ap.x <= hs.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
          d = dy;
          a_normal = vec2(0.0, rel.y >= 0.0 ? 1.0 : -1.0);
          analytic_grad = true;
        } else if (ap.y <= hs.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
          d = dx;
          a_normal = vec2(rel.x >= 0.0 ? 1.0 : -1.0, 0.0);
          analytic_grad = true;
        } else if (ap.x <= hs.x - reach && ap.y <= hs.y - reach) {
          d = max(dx, dy);
      #ifdef MB_COMPACT
          interior = true;
        }
      }
      if (!analytic_grad && !interior) d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
      #else
        } else {
          d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
        }
      } else {
        d = MB_SD_SINGLE(p, v_rect, s_rr, v_pad.w);
      }
      #endif
      #else
      #if ONE_KIND != 6
      if (k <= 0.0) {
        vec2 hs = v_rect.zw * 0.5;
        halfMinor = min(hs.x, hs.y);
        vec2 ct = v_rect.xy + hs;
        vec2 ch = max(hs - vec2(halfMinor, halfMinor), vec2(0.0, 0.0));
        extSpineVec = p - clamp(p, ct - ch, ct + ch);
        if (v_pad.w >= -0.5 && v_rect.z > 0.0 && v_rect.w > 0.0) {
          float rmax = min(max(max(s_rr.x, s_rr.y), max(s_rr.z, s_rr.w)), halfMinor);
          float reach = ((rmax <= 0.8 * halfMinor) ? (rmax * 1.25) : min(rmax * 1.75, halfMinor * 1.4)) + 0.51;
          vec2 rel = p - ct;
          vec2 ap = abs(rel);
          float dx = ap.x - hs.x;
          float dy = ap.y - hs.y;
          if (ap.x <= hs.x - reach && dy >= dx + 0.51 && ap.y >= 0.51) {
            d = dy;
            a_normal = vec2(0.0, rel.y >= 0.0 ? 1.0 : -1.0);
            analytic_grad = true;
          } else if (ap.y <= hs.y - reach && dx >= dy + 0.51 && ap.x >= 0.51) {
            d = dx;
            a_normal = vec2(rel.x >= 0.0 ? 1.0 : -1.0, 0.0);
            analytic_grad = true;
          } else if (ap.x <= hs.x - reach && ap.y <= hs.y - reach) {
            d = max(dx, dy);
          } else {
            d = sd_bubble_shape(p, v_rect, s_rr, v_pad.w);
          }
        } else {
          d = sd_bubble_shape(p, v_rect, s_rr, v_pad.w);
        }
      } else
      #endif
      {
        d = 1e9;
        for (int i = 0; i < 8; i++) {
          if (i >= u_n) break;
          float di = sd_rr(p, u_shape[i], u_rad[i]);
          vec2 hsi = u_shape[i].zw * 0.5;
          float hi = min(hsi.x, hsi.y);
          vec2 cti = u_shape[i].xy + hsi;
          vec2 chi = max(hsi - vec2(hi, hi), vec2(0.0, 0.0));
          vec2 vi = p - clamp(p, cti - chi, cti + chi);
          if (i == 0) {
            d = di;
            halfMinor = hi;
            extSpineVec = vi;
          } else {
            float h = max(k - abs(d - di), 0.0) / k;
            float w = d < di ? 0.5 * h : 1.0 - 0.5 * h;
            d = min(d, di) - h * h * k * 0.25;
            halfMinor = mix(halfMinor, hi, w);
            extSpineVec = mix(extSpineVec, vi, w);
          }
        }
      }
      #endif
      halfMinor = max(halfMinor, 1.0);
      float sd_px = -d * u_scale;
      float materialAlpha = clamp(sd_px + 0.5, 0.0, 1.0);
      float edgeW = max(0.90 * u_scale, 2.6);
      float outward = -sd_px;
      float ext_cov = (outward > -0.5) ? (mb_contour_int(max(outward + 0.5, 0.0), edgeW)
                    - mb_contour_int(max(outward - 0.5, 0.0), edgeW)) : 0.0;
      if (materialAlpha < 0.01 && ext_cov < 0.01) discard;
      #if !MB_HAS_REG_LIQUID
      const float regMix = 0.0;
      const bool is_clear = true;
      bool is_adaptive = false;
      float spot_raw = (v_c2.z < -0.5) ? (-v_c2.z - 1.0) : v_c2.z;
      const bool is_dark = false;
      float clearVeil = smoothstep(0.005, 0.102, col.a);
      #elif !MB_HAS_CLEAR_LIQUID
      float regMix = smoothstep(0.105, 0.305, col.a);
      const bool is_clear = false;
      bool is_adaptive = v_c2.z < -0.5;
      float spot_raw = is_adaptive ? (-v_c2.z - 1.0) : v_c2.z;
      bool is_dark = (luma(col.rgb) < 0.35);
      const float clearVeil = 0.0;
      #else
      float regMix = smoothstep(0.105, 0.305, col.a);
      bool is_clear = (regMix <= 0.0);
      bool is_adaptive = v_c2.z < -0.5;
      float spot_raw = is_adaptive ? (-v_c2.z - 1.0) : v_c2.z;
      bool is_dark = (!is_clear && luma(col.rgb) < 0.35);
      float clearVeil = is_clear ? smoothstep(0.005, 0.102, col.a) : 0.0;
      #endif
      #if MB_HAS_DROPLET
      float droplet = is_clear ? (1.0 - clearVeil) : 0.0;
      #if MB_SINGLE_LIQUID
      bool is_drop = (droplet > 0.001);
      #else
      bool is_drop = (droplet > 0.001) && (k <= 0.0);
      #endif
      #endif
      float inward = max(-d, 0.0);
      // Negative bezel opts into whole-aperture medial-spine convex-dome minification;
      // abs(v_c2.y) intentionally keeps |bezel| as the interior fog/bevel-shadow width.
      bool convexDome = (v_c2.y < 0.0);
      float rawBevel = abs(v_c2.y);
      float rawAmount = max(v_pad.y, 0.0);
      float colChroma = max(max(col.r, col.g), col.b) - min(min(col.r, col.g), col.b);
      float solidFade = 1.0 - smoothstep(0.88, 0.99, col.a);
      float lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
      float clearBevel = min(rawBevel * lensScale, halfMinor * 0.72);
      float clearAmount = min(rawAmount * lensScale, halfMinor * 0.58);
      float regBevel = min(rawBevel * 0.90, 0.58 * halfMinor);
      float regAmount = min(rawAmount * 0.96, 0.88 * halfMinor);
      float bevel = mix(clearBevel, regBevel, regMix);
      float amount = mix(clearAmount, regAmount, regMix);
      vec2 surfaceNormal = vec2(0.0, 0.0);
      float shortening = 0.0;
      vec2 disp = vec2(0.0, 0.0);
      #if MB_HAS_DROPLET
      bool need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0) || is_drop;
      #else
      bool need_grad = (inward < max(bevel, 23.0)) || (ext_cov > 0.0);
      #endif
      if (need_grad) {
        if (analytic_grad) {
          surfaceNormal = a_normal;
          shortening = 1.0;
        } else {
          float e = 0.5;
          #if MB_SINGLE_LIQUID
          #ifdef MB_COMPACT
          vec4 distances = vec4(0.0);
          for (int i = 0; i < 4; ++i) {
            float delta = (i & 1) == 0 ? e : -e;
            vec2 offset = i < 2 ? vec2(delta, 0.0) : vec2(0.0, delta);
            distances[i] = MB_SD_SINGLE(p + offset, v_rect, s_rr, v_pad.w);
          }
          vec2 grad = (distances.xz - distances.yw) / (2.0 * e);
          #else
          vec2 grad = vec2(
              MB_SD_SINGLE(p + vec2(e, 0.0), v_rect, s_rr, v_pad.w) - MB_SD_SINGLE(p - vec2(e, 0.0), v_rect, s_rr, v_pad.w),
              MB_SD_SINGLE(p + vec2(0.0, e), v_rect, s_rr, v_pad.w) - MB_SD_SINGLE(p - vec2(0.0, e), v_rect, s_rr, v_pad.w)
            ) / (2.0 * e);
          #endif
          #elif ONE_KIND == 6
          vec2 grad = vec2(
              sd_group(p + vec2(e, 0.0), k) - sd_group(p - vec2(e, 0.0), k),
              sd_group(p + vec2(0.0, e), k) - sd_group(p - vec2(0.0, e), k)
            ) / (2.0 * e);
          #else
          vec2 grad = k <= 0.0
            ? vec2(
                sd_bubble_shape(p + vec2(e, 0.0), v_rect, s_rr, v_pad.w) - sd_bubble_shape(p - vec2(e, 0.0), v_rect, s_rr, v_pad.w),
                sd_bubble_shape(p + vec2(0.0, e), v_rect, s_rr, v_pad.w) - sd_bubble_shape(p - vec2(0.0, e), v_rect, s_rr, v_pad.w)
              ) / (2.0 * e)
            : vec2(
                sd_group(p + vec2(e, 0.0), k) - sd_group(p - vec2(e, 0.0), k),
                sd_group(p + vec2(0.0, e), k) - sd_group(p - vec2(0.0, e), k)
              ) / (2.0 * e);
          #endif
          float gradLen = length(grad);
          surfaceNormal = gradLen > 0.0001 ? grad / gradLen : vec2(0.0, 0.0);
          shortening = sqrt(clamp(gradLen, 0.0, 1.0));
        }
        if (!convexDome && inward < bevel && bevel > 0.001 && amount > 0.0) {
          float bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
          // iOS 27.0 Glass::clear() inverted-refraction caustic spans ~73% of 14pt bevel (2.20x rawAmount).
          float clearVeilR = smoothstep(0.005, 0.102, col.a) * (1.0 - smoothstep(0.001, 0.008, abs(v_p.w))) * (1.0 - regMix);
          float clearBevelX = pow(bevelX, mix(1.0, 0.78, clearVeilR));
          float clearAmt = amount * mix(1.0, 2.20, clearVeilR);
          float clearMag = clearAmt * (1.0 - sqrt(max(1.0 - clearBevelX * clearBevelX, 0.0))) * shortening;
          float regMag = amount * (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0))) * shortening;
          float mag = mix(clearMag, regMag, regMix);
          disp = surfaceNormal * (-mag);
        }
      }
      if (convexDome && rawAmount > 0.0) {
        float domeR = max(halfMinor, 1.0);
        float sl = length(extSpineVec);
        float rFrac = clamp(sl / domeR, 0.0, 1.0);
        vec2 domeDir = sl > 0.0001 ? (extSpineVec / sl) : vec2(0.0, 0.0);
        disp = domeDir * min(rawAmount, domeR * 0.70) * (0.35 * rFrac + 0.65 * rFrac * rFrac);
      }
      int dropRole = (v_p.w <= -8.0) ? int(floor((-v_p.w + 4.0) / 16.0)) : 0;
      float rawZoomDelta = (v_p.w <= -8.0) ? ((-v_p.w) - float(dropRole) * 16.0) : ((v_p.w < 0.0) ? (-v_p.w) : 0.0);
      float lensZoom = clamp(1.0 + rawZoomDelta, 1.0, 3.0);
      vec2 sampleBase = p;
      if (lensZoom > 1.0001) {
        #if MB_SINGLE_LIQUID
        vec2 zoomC = v_rect.xy + v_rect.zw * 0.5;
        #elif ONE_KIND == 6
        vec2 zoomC = (u_gb.xy + u_gb.zw) * 0.5;
        #else
        vec2 zoomC = (k <= 0.0) ? (v_rect.xy + v_rect.zw * 0.5) : ((u_gb.xy + u_gb.zw) * 0.5);
        #endif
        float zoomMask = (dropRole == 4) ? smoothstep(0.22, 0.52, inward / halfMinor) : 1.0;
        float invZoom = mix(1.0, 1.0 / lensZoom, zoomMask);
        sampleBase = zoomC + (p - zoomC) * invZoom;
      }
      #if MB_HAS_DROPLET
      bool isRoleSlid = (dropRole == 1);
      bool isRoleSw = (dropRole == 2);
      bool isRoleSeg = (dropRole == 3);
      bool isRoleTab = (dropRole == 4);
      bool isRoleLoupe = (dropRole == 5);
      bool isModernDrop = is_drop && (dropRole >= 1) && (dropRole <= 5);
      float snellSLip = 0.0;
      float snellDmag = 0.0;
      float dropHairline = 0.0;
      float pressAmt = 0.0;
      float menAA = 0.0;
      float tabRimS = 0.0;
      if (is_drop) {
        pressAmt = clamp(v_c2.x, 0.0, 1.0);
        dropHairline = (1.0 - smoothstep(0.18, 0.62, inward)) * pressAmt;
        if (isModernDrop) {
          vec2 sn = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, 1.52);
          snellSLip = sn.y;
          snellDmag = clamp(sn.x * shortening, -halfMinor, halfMinor);
          vec2 dropDisp = surfaceNormal * snellDmag;
          if (isRoleSlid && snellSLip > 0.6 && pressAmt > 0.001) {
            menAA = 0.35 * smoothstep(0.6, 2.0, snellSLip) * pressAmt * droplet;
          }
          disp = mix(disp, dropDisp, droplet);
        } else {
          float bevelX = (bevel > 0.001) ? (1.0 - clamp(inward / bevel, 0.0, 1.0)) : 0.0;
          vec2 paraxialDisp = -surfaceNormal * (bevelX * bevelX * 3.6 * pressAmt);
          vec2 dropDisp = mix(paraxialDisp, surfaceNormal * 0.85, dropHairline);
          float dLen = length(dropDisp);
          if (dLen > halfMinor) dropDisp *= (halfMinor / dLen);
          disp = mix(disp, dropDisp, droplet);
        }
      }
      vec3 refractColor;
      if (isModernDrop) {
        // Lifted tab-bar lens (role 4, chroma > 0.04), fitted directly to real iOS 27.0 _UILiquidLensView 3x captures:
        // - Backdrop pass (ClearGlassView) uses pure isotropic zero-at-boundary strictly-monotonic bell magBell
        //   (0 at rimD=0 -> +5.3pt peak at rimD=7.8pt -> 0 at rimD=17.5pt; max slope < 1.0): guarantees C0 zero-gap
        //   upward/downward tab-bar border junction and exact 0.000pt flat crystal interior (rimD >= 17.5pt). Active
        //   icons sit above in their own content_lens (kind == 8) pass for pure outward contour magnification.
        // - Refined subtle chromatic dispersion: silky pastel prism on top/bottom lips, whisper-light on curved sides.
        float rimS = isRoleTab ? clamp((abs(v_pad.z) - 0.04) / 0.12, 0.0, 1.0) * droplet : 0.0;
        tabRimS = rimS;
        float rimW = (rimS > 0.0 && pressAmt > 0.001 && d < 0.25) ? 1.0 - smoothstep(-0.25, 0.25, d) : 0.0;
        if (rimW > 0.0) {
          float rimHs = halfMinor / 36.6;
          float rimD = inward / max(rimHs, 0.001);
          #if MB_SINGLE_LIQUID
          vec2 rimLo = v_rect.xy;
          vec2 rimHi = v_rect.xy + v_rect.zw;
          #else
          vec2 rimLo = (k <= 0.0) ? v_rect.xy : u_gb.xy;
          vec2 rimHi = (k <= 0.0) ? (v_rect.xy + v_rect.zw) : u_gb.zw;
          #endif
          vec2 rimOut = p - (rimLo + rimHi) * 0.5;
          float rimOutL = length(rimOut);
          vec2 rimNv = rimOutL > 0.001 ? normalize(mix(surfaceNormal, rimOut / rimOutL, 0.3)) : surfaceNormal;
          vec2 rimT = vec2(rimNv.y, -rimNv.x);
          float uRim = clamp(rimD / 17.5, 0.0, 1.0);
          float magBell = (uRim > 0.0 && uRim < 1.0) ? (39.0 * pow(uRim, 1.30) * pow(1.0 - uRim, 1.60)) : 0.0;
          vec2 rimDisp = rimNv * (magBell * rimHs * pressAmt);
          float rimM = clamp(0.115 * rimD - 0.08, 0.0, 1.0);
          vec2 rimQ0 = p + rimDisp;
          vec3 rimMid = backdrop(mix(sampleBase + disp, rimQ0, rimS));
          refractColor = rimMid;
          if (rimM < 1.0) {
            float sideScale = 0.20 + 0.80 * rimNv.y * rimNv.y;
            float wR0 = 0.085; float wG0 = 0.380; float wB0 = 0.085;
            vec3 rimAcc = rimMid * vec3(wR0, wG0, wB0);
            float sumR = wR0; float sumG = wG0; float sumB = wB0;
            for (int rk = 1; rk <= 6; rk++) {
              float u = float(rk) / 6.0;
              float wO = 0.05 + 0.36 * u;
              float wG = max(0.0, 0.24 * (1.0 - u / 0.72));
              float tOff = u * 4.9 * sideScale * rimHs * pressAmt;
              float nOff = u * 0.42 * sideScale * rimHs * pressAmt;
              vec2 qA = p + rimDisp + rimNv * nOff + rimT * tOff;
              vec2 qB = p + rimDisp - rimNv * nOff - rimT * tOff;
              vec3 cA = backdrop(mix(sampleBase + disp, qA, rimS));
              vec3 cB = backdrop(mix(sampleBase + disp, qB, rimS));
              rimAcc += vec3(cA.r * wO, (cA.g + cB.g) * wG, cB.b * wO);
              sumR += wO; sumG += 2.0 * wG; sumB += wO;
            }
            rimAcc /= vec3(sumR, sumG, sumB);
            refractColor = mix(rimAcc, rimMid, rimM);
          }
          if (rimW < 1.0) refractColor = mix(backdrop(sampleBase + disp), refractColor, rimW);
        } else if (abs(v_pad.z) > 0.001 && snellSLip > (isRoleLoupe ? 0.05 : 0.15) && pressAmt > 0.001) {
          float iorR = isRoleLoupe ? 1.38 : 1.47;
          float iorB = isRoleLoupe ? 1.70 : 1.58;
          float dispR = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorR).x * shortening;
          float dispB = mb_droplet_snell(inward, rawAmount, halfMinor, dropRole, iorB).x * shortening;
          float caW = (isRoleLoupe ? smoothstep(0.05, 0.40, snellSLip) : smoothstep(0.15, 1.20, snellSLip)) * clamp(abs(v_pad.z) / 0.04, 0.0, 1.0) * droplet;
          float dR = clamp(mix(snellDmag, dispR, caW), -halfMinor, halfMinor);
          float dB = clamp(mix(snellDmag, dispB, caW), -halfMinor, halfMinor);
          vec2 dispR2 = mix(disp, surfaceNormal * dR, droplet);
          vec2 dispB2 = mix(disp, surfaceNormal * dB, droplet);
          refractColor = vec3(
            backdrop(sampleBase + dispR2).r,
            backdrop(sampleBase + disp).g,
            backdrop(sampleBase + dispB2).b
          );
        } else {
          refractColor = backdrop(sampleBase + disp);
        }
      } else if (inward >= bevel || abs(v_pad.z) * (1.0 - regMix) * amount * u_scale <= 0.25) {
        refractColor = backdrop(sampleBase + disp);
      } else {
        float ds = v_pad.z * 0.5 * (1.0 - regMix);
        refractColor = vec3(
          backdrop(sampleBase + disp * (1.0 + ds)).r,
          backdrop(sampleBase + disp).g,
          backdrop(sampleBase + disp * (1.0 - ds)).b
        );
      }
      if (menAA > 0.01) {
        float aaOff = isModernDrop ? 0.25 : 0.35;
        vec2 nOff = surfaceNormal * aaOff;
        vec2 tOff = vec2(-surfaceNormal.y, surfaceNormal.x) * aaOff;
        vec2 mc = sampleBase + disp;
        vec3 menAvg = (backdrop(mc + nOff + tOff) + backdrop(mc + nOff - tOff)
                     + backdrop(mc - nOff + tOff) + backdrop(mc - nOff - tOff)) * 0.25;
        refractColor = mix(refractColor, menAvg, menAA);
      }
      #else
      vec3 refractColor;
      if (inward >= bevel || abs(v_pad.z) * (1.0 - regMix) * amount * u_scale <= 0.25) {
        refractColor = backdrop(sampleBase + disp);
      } else {
        float ds = v_pad.z * 0.5 * (1.0 - regMix);
        refractColor = vec3(
          backdrop(sampleBase + disp * (1.0 + ds)).r,
          backdrop(sampleBase + disp).g,
          backdrop(sampleBase + disp * (1.0 - ds)).b
        );
      }
      #endif
      float bgA = (u_through > 0.5) ? clamp(backdrop4(sampleBase + disp).a, 0.0, 1.0) : 1.0;
      vec3 emission;
      float transmittance;
      float lift;
      float chromaGain;
      float contourStr;
      float contourDirAmt;
      float bevelShadowStr;
      float glintLum;
      float glintFaceGain;
      float glintVib;
      float fogT = 0.0;
      float darkAdGlareW = 0.0;
      float darkMixSaved = 0.0;
      float brightTSaved = 0.0;
      float regExtra = 0.0;
      #if MB_HAS_CLEAR_LIQUID
      if (is_clear) {
        // iOS 27 clear liquid glass: col.a == 0.0 keeps crystal-clear zero-veil optical lens
        // (lifted tab-bar / toggle / slider thumb & loupe), while Glass::clear() (col.a ~ 0.102)
        // matches iOS 27.0 (+32/255 emission, 0.95 transmittance, 1.10 chroma, channel clamp).
        emission = vec3(1.0, 1.0, 1.0) * (0.1255 * clearVeil);
        transmittance = mix(1.0, 0.95, clearVeil);
        lift = 0.0;
        chromaGain = mix(1.08, 1.06, clearVeil);
        contourStr = 0.0;
        contourDirAmt = mix(0.32, 0.77, clearVeil);
        bevelShadowStr = 0.0;
        glintLum = mix(1.85, 1.35, clearVeil);
        glintFaceGain = mix(0.14, 0.25, clearVeil);
        glintVib = mix(2.4, 1.5, clearVeil);
      }
      #endif
      #if MB_HAS_REG_LIQUID
      #if MB_HAS_CLEAR_LIQUID
      else if (is_adaptive) {
      #else
      if (is_adaptive) {
      #endif
        bool is_inverting = (v_p.z < 0.0);
        float val = v_pad.x;
        bool ad_slotted = (v_p.y > 6.1);
        if (u_through > 0.5) val *= bgA;
        float baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        if (is_dark) {
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          float denseT = val * solidFade;
          fogT = denseT * 0.65;
          brightTSaved = 0.0;
          regExtra = extra;
          float darkPow = pow(extra, 1.00);
          float darkCPow = pow(extra, 1.05);
          float darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
          vec3 darkEm = mix(vec3((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
          float darkTrans = mix(0.59, 0.0, darkPow);
          float darkLift = mix(0.55, 0.0, extra);
          float darkChroma = mix(1.05, 0.0, darkCPow);
          emission = darkEm;
          transmittance = mix(darkTrans, min(darkTrans, 0.24), denseT);
          lift = mix(darkLift, 0.10, denseT);
          chromaGain = mix(darkChroma, 0.55, denseT);
          darkAdGlareW = (1.0 - extra);
          contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        } else if (is_inverting && ad_slotted) {
          float darkMix = val * solidFade;
          fogT = 0.0;
          darkMixSaved = darkMix;
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          float lightPow = pow(extra, 1.35);
          float lightBaseDens = mix(0.525, 1.0, lightPow);
          float darkDens = baseDens;
          float darkExtra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          regExtra = mix(extra, darkExtra, darkMix);
          float darkPow = pow(darkExtra, 1.00);
          float darkCPow = pow(darkExtra, 1.05);
          float darkBump = 3.5 * smoothstep(0.0, 0.16, darkExtra) * (1.0 - smoothstep(0.22, 0.38, darkExtra));
          vec3 lightEm = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightBaseDens;
          vec3 darkEm = mix(vec3((34.0 + darkBump) / 255.0), vec3(32.0 / 255.0), pow(darkExtra, 1.5));
          float lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
          emission = mix(lightEm, darkEm, darkMix);
          transmittance = mix(1.0 - lightBaseDens, mix(0.59, 0.0, darkPow), darkMix);
          lift = mix(lightLift, mix(0.55, 0.0, darkExtra), darkMix);
          chromaGain = mix(mix(1.00, 0.0, lightPow), mix(1.05, 0.0, darkCPow), darkMix);
          contourStr = mix(0.43, 0.88, darkMix);
          contourDirAmt = mix(0.77, 1.0, darkMix);
          bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        } else {
          float denseT = val * solidFade;
          fogT = denseT * 0.60;
          darkMixSaved = 0.0;
          float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
          regExtra = extra;
          float lightPow = pow(extra, 1.35);
          float lightBaseDens = mix(0.525, 1.0, lightPow);
          float lightDens = mix(lightBaseDens, max(lightBaseDens, 0.74), denseT);
          float lightLift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
          emission = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
          transmittance = 1.0 - lightDens;
          lift = lightLift * (1.0 - 0.5 * denseT);
          chromaGain = mix(mix(1.00, 0.0, lightPow), 0.55, denseT);
          contourStr = 0.43;
          contourDirAmt = 0.77;
          bevelShadowStr = 0.036;
          glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
        }
      } else if (is_dark) {
        float darkDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        float extra = clamp((darkDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        float darkPow = pow(extra, 1.00);
        float darkCPow = pow(extra, 1.05);
        float darkBump = 3.5 * smoothstep(0.0, 0.16, extra) * (1.0 - smoothstep(0.22, 0.38, extra));
        emission = mix(vec3((34.0 + darkBump) / 255.0), col.rgb, pow(extra, 1.5));
        transmittance = mix(0.59, 0.0, darkPow);
        lift = mix(0.55, 0.0, extra);
        chromaGain = mix(1.05, 0.0, darkCPow);
        contourStr = 0.88; contourDirAmt = 1.0; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      } else {
        float baseDens = mix(0.404, col.a, smoothstep(0.405, 0.46, col.a));
        float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
        regExtra = extra;
        float lightPow = pow(extra, 1.35);
        float lightDens = mix(0.525, 1.0, lightPow);
        emission = mix(vec3(253.0 / 255.0, 252.0 / 255.0, 253.0 / 255.0), col.rgb, extra) * lightDens;
        transmittance = 1.0 - lightDens;
        lift = mix(0.04, 0.14, smoothstep(0.0, 0.16, extra)) * (1.0 - smoothstep(0.40, 0.95, extra));
        chromaGain = mix(1.00, 0.0, lightPow);
        contourStr = 0.43; contourDirAmt = 0.77; bevelShadowStr = 0.036;
        glintLum = 1.6; glintFaceGain = 0.0; glintVib = 2.85;
      }
      if (regMix > 0.001 && fogT > 0.001) {
        vec2 fc = sampleBase + disp;
        float rD = mix(3.2, 4.2, fogT);
        vec3 s1 = backdrop(fc + vec2( rD,  rD));
        vec3 s2 = backdrop(fc + vec2(-rD,  rD));
        vec3 s3 = backdrop(fc + vec2( rD, -rD));
        vec3 s4 = backdrop(fc + vec2(-rD, -rD));
        vec3 lowC = (refractColor * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);
        float interior = (bevel > 0.001) ? smoothstep(0.30 * bevel, 0.85 * bevel, inward) : 1.0;
        float dampW = interior * (fogT * 0.72) * regMix;
        refractColor = mix(refractColor, lowC, dampW);
      }
      if (regMix > 0.0 && regMix < 1.0) {
        emission = mix(vec3(0.1255, 0.1255, 0.1255), emission, regMix);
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
      #endif
      vec3 rawRefractColor = refractColor;
      vec3 extRimEnv = refractColor;
      float extRimValid = 0.0;
      float extBlurT = 0.0;
      #if MB_HAS_REG_LIQUID
      float extDensFade = 1.0 - smoothstep(0.35, 0.85, regExtra);
      float extRadLen = length(extSpineVec);
      vec2 extRadDir = extRadLen > 0.001 ? extSpineVec / extRadLen : vec2(0.0, 1.0);
      if (regMix > 0.001 && solidFade > 0.001 && extDensFade > 0.001 && colChroma < 0.16 && inward < 76.0) {
        float extBlur = max(v_p.w, 0.0);
        float extRefrSigned = min(v_pad.y, v_pad.y * (1.0 + abs(v_pad.z)));
        float extRefrGate = smoothstep(-1.0, 0.0, v_pad.y);
        float extMaxReach = max(3.0 * extBlur + extRefrSigned - 2.0, 0.0) * extRefrGate;
        if (extMaxReach > 1.0) {
          extBlurT = smoothstep(2.0, 10.0, extBlur);
          float extBaseValid = smoothstep(1.0, 4.0, extMaxReach) * extDensFade * extRefrGate;
          float extTintGate = 1.0 - smoothstep(0.08, 0.16, colChroma);
          float diffTail = exp(-max(inward - 2.0, 0.0) / 30.0) * (1.0 - smoothstep(52.0, 76.0, inward));
          float radCenterGate = smoothstep(0.18, 0.55, extRadLen / max(halfMinor, 1.0));
          float wideGate = smoothstep(4.0, 10.0, extBlur) * smoothstep(24.0, 48.0, halfMinor) * diffTail * radCenterGate;
          if (wideGate > 0.001) {
            vec2 rDir = extRadDir;
            vec2 tDir = vec2(-rDir.y, rDir.x);
            float dOutNear = inward + min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.60);
            float dOutFar  = inward + min(mix(18.0, 40.0, extBlurT), extMaxReach * 0.88);
            float spread   = min(14.0 + 0.36 * inward, extMaxReach * 0.45);
            float dBack    = min(mix(10.0, 22.0, extBlurT), extMaxReach * 0.45);
            vec3 wNear = backdrop(p + rDir * dOutNear);
            vec3 wFarL = backdrop(p + rDir * dOutFar - tDir * spread);
            vec3 wFarR = backdrop(p + rDir * dOutFar + tDir * spread);
            vec3 wBack = backdrop(p - rDir * dBack);
            vec3 wideAmb = wNear * 0.24 + (wFarL + wFarR) * 0.32 + wBack * 0.12;
            float ambDelta = smoothstep(0.008, 0.052, length(wideAmb - refractColor));
            float ambY = luma(wideAmb);
            vec3 ambCh = wideAmb - vec3(ambY);
            float ambChLen = length(ambCh);
            float refY = luma(refractColor);
            float refChLen = length(refractColor - vec3(refY));
            float neutralRefGate = 1.0 - smoothstep(0.06, 0.16, refChLen);
            float regDarkAmb = is_dark ? (1.0 - brightTSaved) : darkMixSaved;
            float lightHeadroom = min(refY + 0.036 * diffTail * smoothstep(0.01, 0.08, ambChLen) * neutralRefGate, mix(0.995, 0.945, smoothstep(0.015, 0.08, ambChLen)));
            float lightAmbY = clamp(lightHeadroom, 0.0, 0.995);
            vec3 lightAmbD = ambCh * mix(1.00, 1.48, diffTail * neutralRefGate);
            float sLA = 1.0;
            if (lightAmbD.r > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.r); else if (lightAmbD.r < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.r));
            if (lightAmbD.g > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.g); else if (lightAmbD.g < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.g));
            if (lightAmbD.b > 0.0001) sLA = min(sLA, (1.0 - lightAmbY) / lightAmbD.b); else if (lightAmbD.b < -0.0001) sLA = min(sLA, lightAmbY / (-lightAmbD.b));
            vec3 lightAmbTarget = clamp(vec3(lightAmbY) + lightAmbD * clamp(sLA, 0.0, 1.0), 0.0, 1.0);
            float darkAmbY = clamp(mix(refY, ambY, 0.65) + 0.024 * diffTail * smoothstep(0.01, 0.08, ambChLen), 0.0, 0.995);
            vec3 darkAmbD = ambCh * mix(0.90, 1.12, diffTail);
            float sDA = 1.0;
            if (darkAmbD.r > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.r); else if (darkAmbD.r < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.r));
            if (darkAmbD.g > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.g); else if (darkAmbD.g < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.g));
            if (darkAmbD.b > 0.0001) sDA = min(sDA, (1.0 - darkAmbY) / darkAmbD.b); else if (darkAmbD.b < -0.0001) sDA = min(sDA, darkAmbY / (-darkAmbD.b));
            vec3 darkAmbTarget = clamp(vec3(darkAmbY) + darkAmbD * clamp(sDA, 0.0, 1.0), 0.0, 1.0);
            vec3 ambTarget = mix(lightAmbTarget, darkAmbTarget, regDarkAmb);
            float ambStr = mix(0.48, 0.30, regDarkAmb) * neutralRefGate;
            float ambW = ambStr * wideGate * extBaseValid * extTintGate * solidFade * regMix * ambDelta * bgA;
            refractColor = mix(refractColor, ambTarget, ambW);
          }
          if (need_grad && inward < 1.3) {
            vec2 rimDirRaw = mix(surfaceNormal, extRadDir, 0.36 * extBlurT);
            float rimDirLen = length(rimDirRaw);
            vec2 rimDir = rimDirLen > 0.001 ? rimDirRaw / rimDirLen : surfaceNormal;
            vec2 pEdge = p + surfaceNormal * inward;
            float dRimNear = min(mix(6.5, 18.0, extBlurT), extMaxReach);
            float dRimFar  = min(mix(10.0, 38.0, extBlurT), extMaxReach);
            vec3 rNear = backdrop(pEdge + rimDir * dRimNear);
            vec3 rFar  = backdrop(pEdge + rimDir * dRimFar);
            extRimEnv = mix(rNear, rFar, mix(0.42, 0.72, extBlurT));
            extRimValid = extBaseValid * shortening * bgA;
          }
        }
      }
      float tintDarkEnv = (1.0 - smoothstep(0.18, 0.55, luma(refractColor))) * bgA;
      float regDarkContour = tintDarkEnv * max(is_dark ? 1.0 : darkMixSaved, smoothstep(0.08, 0.16, colChroma));
      float regExtContour = mix(0.34, 0.85, regDarkContour) * solidFade;
      contourStr = mix(contourStr, regExtContour, regMix);
      #else
      float tintDarkEnv = 0.0;
      #endif
      float Y = luma(refractColor);
      float regDarkOpt = is_dark ? 1.0 : darkMixSaved;
      float transLum = clamp(Y * (1.0 + lift * (1.0 - Y)), 0.0, 1.0);
      float Lt = clamp(transLum * transmittance, 0.0, 1.0);
      float baseLum = Lt;
      float kneeScale = 1.0;
      float darkKneeW = 0.0;
      #if MB_HAS_REG_LIQUID
      // Symmetric monotonic p=4 gentle-knee for non-adaptive Regular overlays (extra > 0.09, e.g. 0x80 Menu/Alert, 0xCC Sheet/Drawer):
      // - Dark overlays (regDarkOpt=1): caps Lt at Lcap=0.295*(1-regExtra) (0x80 Lcap=0.247 -> pure white ~99/255, gray97 ~89/255 vs native 86) while softer chroma knee preserves vivid iOS 27.0 color bleed.
      // - Light overlays (regDarkOpt=0): floors darkness D=max(transmittance-Lt,0) at Dcap=0.205 -> pure black ~202/255 with continuous grayscale translucency.
      // Branchless C1 blend: strictly monotonic in Y and col.a, zero change to 0x67 controls (at frost=0, normal contrast) or adaptive glass.
      float overlayKnee = smoothstep(0.09, 0.16, regExtra) * regMix * (is_adaptive ? 0.0 : 1.0);
      darkKneeW = overlayKnee * regDarkOpt;
      if (overlayKnee > 0.0) {
        float lightKneeW = overlayKnee * (1.0 - regDarkOpt) * bgA;
        float kt = transLum * 2.0;
        float kt2 = kt * kt;
        float kDenom = 1.0 + kt2 * kt2;
        float kInv = pow(kDenom, -0.25);
        float Lc = Lt * kInv;
        float D = max(transmittance - Lt, 0.0);
        float dt = D / 0.205;
        float dt2 = dt * dt;
        float dInv = pow(1.0 + dt2 * dt2, -0.25);
        float Dc = D * dInv;
        baseLum = Lt + (Lc - Lt) * darkKneeW + (max(transmittance - Dc, 0.0) - Lt) * lightKneeW;
        float darkKS = pow(kDenom, -0.075);
        kneeScale = 1.0 + (darkKS - 1.0) * darkKneeW + (dInv - 1.0) * lightKneeW;
      }
      #endif
      vec3 chromaVec = (refractColor - vec3(Y)) * (chromaGain * abs(v_p.z) * kneeScale);
      #if MB_HAS_REG_LIQUID
      if (darkAdGlareW > 0.001) {
        if (baseLum > 0.18) {
          float over = baseLum - 0.18;
          float capped = 0.18 + 0.115 * (over / (over + 0.115));
          float newLum = mix(baseLum, capped, darkAdGlareW);
          chromaVec *= (newLum / max(baseLum, 0.0001));
          baseLum = newLum;
        }
        vec3 testRaw = emission + vec3(baseLum) + chromaVec;
        float peak = max(testRaw.r, max(testRaw.g, testRaw.b));
        if (peak > 0.44) {
          float lum0 = luma(emission) + baseLum;
          float s = clamp((0.44 - lum0) / max(peak - lum0, 0.0001), 0.0, 1.0);
          chromaVec *= mix(1.0, s, darkAdGlareW);
        }
      }
      #endif
      vec3 transmittedColor = vec3(baseLum) + chromaVec;
      vec3 rawBase = emission + transmittedColor;
      // Exact Wave 3 legacy mapping for zero-veil lenses (col.a == 0); channel-clamped saturation for Clear glass
      float maxC = max(rawBase.r, max(rawBase.g, rawBase.b));
      vec3 legacyBase = rawBase;
      if (maxC > 1.0) {
        float lumL = clamp(luma(emission) + baseLum, 0.0, 0.999);
        float sL = clamp((1.0 - lumL) / max(maxC - lumL, 0.0001), 0.0, 1.0);
        legacyBase = vec3(lumL) + (rawBase - vec3(lumL)) * sL;
      }
      legacyBase = clamp(legacyBase, 0.0, 1.0);
      float clearClampW = smoothstep(0.005, 0.102, col.a);
      vec3 baseColor = mix(legacyBase, clamp(rawBase, vec3(0.0), vec3(1.0)), clearClampW);
      #if MB_HAS_REG_LIQUID
      if (regMix > 0.001 && (maxC > 1.0 || min(rawBase.r, min(rawBase.g, rawBase.b)) < 0.0)) {
        float lumR = clamp(luma(emission) + baseLum, 0.001, 0.999);
        vec3 dC = rawBase - vec3(lumR);
        float s = 1.0;
        if (dC.r > 0.0001) s = min(s, (1.0 - lumR) / dC.r);
        else if (dC.r < -0.0001) s = min(s, lumR / (-dC.r));
        if (dC.g > 0.0001) s = min(s, (1.0 - lumR) / dC.g);
        else if (dC.g < -0.0001) s = min(s, lumR / (-dC.g));
        if (dC.b > 0.0001) s = min(s, (1.0 - lumR) / dC.b);
        else if (dC.b < -0.0001) s = min(s, lumR / (-dC.b));
        vec3 regProjected = clamp(vec3(lumR) + dC * clamp(s, 0.0, 1.0), 0.0, 1.0);
        float projMix = mix(0.25, mix(0.08, 0.35, regDarkOpt), smoothstep(0.08, 0.16, regExtra));
        vec3 regMapped = mix(clamp(rawBase, 0.0, 1.0), regProjected, projMix);
        baseColor = mix(baseColor, regMapped, regMix);
      }
      #endif
      float holeTrans = is_dark ? min(transmittance, mix(0.295, 0.247, darkKneeW)) : transmittance;
      float ga = (u_through > 0.5) ? (1.0 - (1.0 - bgA) * clamp(holeTrans, 0.0, 1.0)) : 1.0;
      // Honor explicit chromatic tints (non-neutral) if a caller requests colored liquid glass
      #if MB_HAS_BUBBLE
      bool isTailBubble = (v_pad.w < -0.5);
      #else
      const bool isTailBubble = false;
      #endif
      float prominentT = smoothstep(0.81, 0.85, col.a);
      if (colChroma > 0.08 && col.a > 0.001) {
        float tintW = col.a <= 0.40
          ? col.a * 1.15
          : mix(0.46, 0.98, smoothstep(0.40, 0.58, col.a));
        vec3 prominentBase = mix(baseColor, col.rgb, tintW);
        float prominentGa = mix(ga, 1.0, tintW);
        #if MB_HAS_BUBBLE
        if (isTailBubble && prominentT < 0.999) {
          float tClear = 1.0 - smoothstep(0.54, 0.60, col.a);
          vec3 refChroma = refractColor - vec3(Y);
          vec3 clearGlass = clamp(col.rgb * (0.635 + 0.375 * clamp(Y, 0.0, 1.0)) + refChroma * 0.24, vec3(0.0), vec3(1.0));
          float regTintW = (col.a <= 0.65)
            ? clamp(col.a * (0.67 / 0.65), 0.0, 0.67)
            : mix(0.67, 0.99, clamp((col.a - 0.65) / 0.15, 0.0, 1.0));
          vec3 darkFrost = vec3(34.0 / 255.0) + refractColor * 0.59;
          vec3 lightFrost = vec3(253.0 / 255.0) * 0.525 + refractColor * 0.475;
          vec3 frostedBase = mix(darkFrost, lightFrost, smoothstep(0.20, 0.65, Y));
          vec3 regGlass = clamp(mix(frostedBase, col.rgb, regTintW) + refChroma * mix(0.14, 0.06, clamp((col.a - 0.65) / 0.15, 0.0, 1.0)), vec3(0.0), vec3(1.0));
          vec3 glassColor = mix(regGlass, clearGlass, tClear);
          float glassGa = mix(ga, 1.0, clamp(mix(regTintW, col.a * 1.40, tClear), 0.0, 1.0));
          baseColor = mix(glassColor, prominentBase, prominentT);
          ga = mix(glassGa, prominentGa, prominentT);
        } else
        #endif
        {
          baseColor = prominentBase;
          ga = prominentGa;
        }
      }
      float spot = 0.0;
      if (spot_raw > 0.5) {
        float q = spot_raw - 1.0;
        float qx = floor(q * 0.000244140625);
        float qy = q - qx * 4096.0;
        vec2 gp = v_rect.xy + vec2(qx * 0.5 - 256.0, qy * 0.5 - 256.0);
        float gr = max(min(v_rect.z, v_rect.w) * 1.5, 64.0);
        spot = 1.0 - smoothstep(gr * 0.1, gr, length(p - gp));
        float spotGain = (isTailBubble && colChroma > 0.08 && prominentT < 0.999) ? 0.16 : 0.08;
        baseColor = clamp(baseColor + vec3(spotGain * spot), 0.0, 1.0);
      }
      vec2 rn = vec2(0.0, 0.0);
      float tangency = 0.0;
      if (need_grad) {
        vec2 la = u_glight;
        rn = vec2(
          surfaceNormal.x * la.x + surfaceNormal.y * la.y,
          -surfaceNormal.x * la.y + surfaceNormal.y * la.x
        );
        tangency = abs(rn.x);
      }
      vec3 result = baseColor;
      #if MB_HAS_REG_LIQUID
      // (a) Inner bevel shadow (subtracts only transmittedColor; lightFacing = -rn.y)
      if (bevelShadowStr >= 0.001 && inward < 23.0) {
        float lightFacing = -rn.y;
        float shadowShift = 6.0 * lightFacing;
        float penumbra = 2.0 * shadowShift;
        float bevelLeading = penumbra > 0.001 ? smoothstep(0.0, penumbra, inward) : 1.0;
        float bevelFalloff = 1.0 - smoothstep(0.0, 16.0, inward - shadowShift);
        float wrappedFacing = smoothstep(0.0, 1.0, lightFacing * 0.5 + 0.5);
        float bevelDir = mix(1.0, wrappedFacing, 0.5);
        float bevelShadow = clamp(bevelLeading * bevelFalloff * bevelDir * bevelShadowStr, 0.0, 1.0);
        result = max(result - transmittedColor * bevelShadow, vec3(0.0));
      }
      #endif
      // (b) Glint (clear glass top/bottom specular rim + unified bevel wall for Glass::clear)
      float clearVeilC = smoothstep(0.005, 0.102, col.a);
      if (v_c2.x > 0.01 && inward < 6.0 && regMix < 0.999) {
        float glintProfile = mix(
                           clamp(1.0 - inward / 1.2, 0.0, 1.0) + 0.21 * clamp(1.0 - inward / 4.8, 0.0, 1.0),
                           clamp(1.0 - inward / 1.35, 0.0, 1.0) + 0.24 * clamp(1.0 - inward / 5.5, 0.0, 1.0),
                           clearVeilC);
        float dirLobe = pow(max(1.0 - tangency, 0.0), mix(0.85, 1.35, clearVeilC));
        float lobe = mix(mix(0.30, 0.08, clearVeilC), 1.0, dirLobe);
        #if MB_HAS_DROPLET
        float tabRimAmt = droplet * (isRoleTab ? clamp((abs(v_pad.z) - 0.04) / 0.12, 0.0, 1.0) : 0.0);
        float glintGain = max(0.58 * clearVeilC, 0.44 * tabRimAmt);
        #else
        float glintGain = 0.58 * clearVeilC;
        #endif
        float glint = clamp(v_c2.x * glintGain * lobe * glintProfile + spot * 0.08 * glintProfile, 0.0, 1.0) * (1.0 - regMix);
        float resLum = luma(result);
        vec3 glintTarget = vec3(glintLum) + result * glintFaceGain + (result - vec3(resLum)) * glintVib;
        result = clamp(mix(result, glintTarget, glint), 0.0, 1.0);
        ga = mix(ga, 1.0, glint);
      }
      float clrWallW = clearVeilC * (1.0 - regMix);
      if (clrWallW > 0.001 && inward < 4.0) {
        float clrAcross = pow(max(1.0 - rn.y * rn.y, 0.0), 1.8);
        float clrInvS = 1.0 / max(u_scale, 1.0);
        float clrW0 = mix(max(0.20, 0.50 * clrInvS), max(0.28, 0.75 * clrInvS), clrAcross);
        float clrL  = mix(0.06, 0.12, clrAcross);
        float clrCov = mb_bevel_cov(sd_px, u_scale, clrW0, clrL);
        float clrHair = clamp(clrCov / max(materialAlpha, 0.001), 0.0, 1.0) * clrAcross * clrWallW;
        if (clrHair > 0.001) {
          vec3 clrEnv = backdrop(p + surfaceNormal * 1.2);
          float clrBrightGate = smoothstep(0.55, 0.90, luma(clrEnv)) * 0.55;
          vec3 clrWall = pow(max(clrEnv, vec3(1e-6)), vec3(1.75)) * 0.695;
          result = mix(result, clrWall, clrHair * clrBrightGate);
        }
      }
      #if MB_HAS_REG_LIQUID
      if (regMix > 0.001) {
        float regDark = is_dark ? 1.0 : darkMixSaved;
        float regDarkRim = regDark * tintDarkEnv;
        float tintChroma = smoothstep(0.08, 0.16, colChroma);
        if (v_c2.x > 0.01 && inward < 12.0 && solidFade > 0.001) {
          float along = -rn.y;
          float lit = max(along, 0.0);
          float opp = max(-along, 0.0);
          float lit2 = lit * lit;
          float opp2 = opp * opp;
          float diagPos = max(rn.x * rn.y, 0.0) * 2.0;
          float diagNeg = max(-rn.x * rn.y, 0.0) * 2.0;
          float regLobe = 1.0 * (lit2 * lit2) + mix(0.96, 0.94, regDark) * (opp2 * opp2) + mix(0.22, 0.30, regDark) * (diagPos * diagPos) + mix(0.18, 0.24, regDark) * (diagNeg * diagNeg) + 0.06 * regDark;
          float regCore = exp(-max(0.0, inward - 0.15) / 0.55);
          float regTailLight = exp(-inward / 2.2);
          float regTailDark  = exp(-inward / 3.8);
          float regTail = mix(regTailLight, regTailDark, regDark);
          float resY = luma(result);
          float regEaseLight = 1.0 / max(1.0 - 0.75 * resY, 0.25);
          float regEase = mix(regEaseLight, pow(max(1.0 - resY, 0.0), 0.25), regDarkRim);
          float regRimGain = 1.0 * clamp(v_c2.x / 0.6, 0.0, 1.5);
          float regCoreW = mix(0.21, 0.24, regDark) * (1.0 - tintChroma);
          float regTailW = mix(0.030, 0.055, regDark) * (1.0 - tintChroma);
          float lipY = resY;
          if (inward < 3.0 && regDarkRim < 0.999 && tintChroma < 0.999) {
            vec2 tang = vec2(-surfaceNormal.y, surfaceNormal.x) * 3.0;
            vec3 lt1 = backdrop(sampleBase + disp + tang);
            vec3 lt2 = backdrop(sampleBase + disp - tang);
            float avgBgY = (Y + luma(lt1) + luma(lt2)) * (1.0 / 3.0);
            lipY = clamp(luma(emission) + clamp(avgBgY * (1.0 + lift * (1.0 - avgBgY)) * transmittance, 0.0, 1.0), 0.0, 1.0);
          }
          float brightLip = smoothstep(0.77, 0.92, lipY) * (1.0 - regDarkRim) * (1.0 - tintChroma);
          float lipProfile = exp(-max(0.0, inward - 0.70) / 0.55);
          float tailShort = (v_pad.w < -0.5) ? shortening : 1.0;
          float regRim = (regRimGain * regLobe * (regEase * (regCoreW * regCore + regTailW * regTail) + 0.72 * brightLip * lipProfile) + spot * 0.10 * regCore) * solidFade * regMix * tailShort;
          float regDarkEff = is_dark ? (1.0 - brightTSaved) : darkMixSaved;
          float extRimCoreMask = 1.0 - smoothstep(0.55, 0.95, inward);
          vec3 rimSrc = mix(refractColor, extRimEnv, extRimValid * extRimCoreMask * (1.0 - tintChroma));
          float rimSrcY = luma(rimSrc);
          vec3 rimSrcChroma = rimSrc - vec3(rimSrcY);
          float rimPeak = max(0.0, max(rimSrcChroma.r, max(rimSrcChroma.g, rimSrcChroma.b)));
          float extRimW = extRimValid * extRimCoreMask * (1.0 - tintChroma);
          vec3 rimTarget = clamp(vec3(1.0 - rimPeak * 0.25 * extRimW) + rimSrcChroma * mix(1.0, mix(1.12, 1.40, regDarkEff), extRimW), 0.0, 1.0);
          vec3 neutralRimRes = mix(result, rimTarget, clamp(regRim, 0.0, 1.0));
          float gaRim = mix(ga, 1.0, clamp(regRim, 0.0, 1.0));
          if (extRimValid > 0.001 && inward < 1.2 && tintChroma < 0.999) {
            float extRimGate = smoothstep(0.0, 0.6, v_c2.x);
            float extDiff = smoothstep(0.02, 0.18, length(extRimEnv - rawRefractColor));
            float extLip = exp(-inward / 0.28) * (1.0 - smoothstep(0.65, 1.05, inward));
            float extDir = mix(0.62, 1.0, min(abs(rn.y) * 1.15, 1.0));
            float extY = luma(extRimEnv);
            vec3 extCh = extRimEnv - vec3(extY);
            float lightLum = clamp(mix(0.985, extY, mix(0.24, 0.14, extBlurT)), 0.84, 0.985);
            vec3 lightD = extCh * mix(0.95, 0.55, extBlurT);
            float sL = 1.0;
            if (lightD.r > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.r); else if (lightD.r < -0.0001) sL = min(sL, lightLum / (-lightD.r));
            if (lightD.g > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.g); else if (lightD.g < -0.0001) sL = min(sL, lightLum / (-lightD.g));
            if (lightD.b > 0.0001) sL = min(sL, (1.0 - lightLum) / lightD.b); else if (lightD.b < -0.0001) sL = min(sL, lightLum / (-lightD.b));
            vec3 extReflLight = clamp(vec3(lightLum) + lightD * clamp(sL, 0.0, 1.0), 0.0, 1.0);
            float darkLum = clamp(extY * 1.28 + 0.16, 0.0, 0.90);
            vec3 darkD = extCh * mix(2.15, 2.75, extBlurT);
            float sD = 1.0;
            if (darkD.r > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.r); else if (darkD.r < -0.0001) sD = min(sD, darkLum / (-darkD.r));
            if (darkD.g > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.g); else if (darkD.g < -0.0001) sD = min(sD, darkLum / (-darkD.g));
            if (darkD.b > 0.0001) sD = min(sD, (1.0 - darkLum) / darkD.b); else if (darkD.b < -0.0001) sD = min(sD, darkLum / (-darkD.b));
            vec3 extReflDark = clamp(vec3(darkLum) + darkD * clamp(sD, 0.0, 1.0), 0.0, 1.0);
            vec3 extRefl = mix(extReflLight, extReflDark, regDarkEff);
            float extMixW = clamp(mix(mix(0.65, 0.52, extBlurT), mix(0.88, 0.86, extBlurT), regDarkEff) * extRimGate * extDir * extLip * extDiff * extRimValid * solidFade * regMix * (1.0 - tintChroma), 0.0, 0.90);
            neutralRimRes = mix(neutralRimRes, extRefl, extMixW);
            gaRim = mix(gaRim, 1.0, extMixW);
          }
          if (tintChroma > 0.001) {
            float stainedT = isTailBubble ? (1.0 - smoothstep(0.81, 0.85, col.a)) : 0.0;
            float lightEnv = smoothstep(0.45, 0.85, Y) * stainedT;
            float tintCore = exp(-inward / 0.80);
            float tintTail = exp(-inward / 3.2);
            float lightRimMask = mix(1.0, smoothstep(0.38, 0.65, inward) * 0.40, lightEnv);
            float tintRimAmt = clamp(regRimGain * regLobe * (0.95 * tintCore + 0.12 * tintTail) * solidFade * regMix * tailShort * lightRimMask, 0.0, 1.0);
            vec3 rLin = pow(max(result, vec3(0.0)), vec3(2.2));
            float brightTint = smoothstep(0.40, 0.70, resY);
            vec3 tintLit = pow(clamp(rLin * (1.0 + mix(1.05, 0.65, brightTint) * tintRimAmt) + vec3(mix(0.007, 0.002, brightTint) * tintRimAmt), vec3(0.0), vec3(1.0)), vec3(1.0 / 2.2));
            #if MB_HAS_BUBBLE
            if (stainedT > 0.001) {
              float tReg = smoothstep(0.54, 0.62, col.a);
              float outerDarkW = (1.0 - smoothstep(0.28, 0.58, inward)) * lightEnv * solidFade * regMix;
              tintLit *= mix(1.0, 0.86, outerDarkW);
              float tintPeak = smoothstep(0.38, 0.62, inward) * exp(-max(0.0, inward - 0.65) / 0.55);
              float tintEdge = exp(-inward / 0.55);
              float rimProfile = mix(tintEdge, tintPeak, lightEnv);
              float rimStrength = mix(1.0, 0.82, lightEnv);
              float rimAmt = clamp(regRimGain * (regLobe * 0.68 + 0.10) * rimProfile * rimStrength * solidFade * regMix * stainedT * tailShort, 0.0, 0.68);
              vec3 specCol = clamp(col.rgb * mix(1.65, 1.45, tReg) + vec3(mix(0.24, 0.12, tReg)), vec3(0.0), vec3(1.0));
              tintLit = mix(tintLit, specCol, rimAmt);
            }
            #endif
            result = mix(neutralRimRes, tintLit, tintChroma);
            ga = mix(gaRim, mix(ga, 1.0, tintRimAmt), tintChroma);
          } else {
            result = neutralRimRes;
            ga = gaRim;
          }
        }
      }
      #endif
      #if MB_HAS_DROPLET
      if (isModernDrop) {
        float backdropLuma = clamp(Y, 0.0, 1.0);
        float brightBg = smoothstep(0.35, 0.75, backdropLuma);
        float liftGain = isRoleLoupe ? 0.020 : (isRoleTab ? 0.025 : (isRoleSeg ? 0.014 : 0.098));
        vec3 dropRes = clamp(refractColor + vec3(liftGain * pressAmt * (1.0 - backdropLuma)), 0.0, 1.0);
        float domeScale = clamp(v_rect.w / 38.4, 0.80, 1.35);
        float sizeGate = smoothstep(28.0, 36.0, v_rect.w);
        float roleVol = isRoleLoupe ? 0.0 : (isRoleSeg ? 0.65 : (isRoleTab ? mix(0.32, 0.30, brightBg) : 1.0));
        float upperFace = smoothstep(-0.15, 0.85, -surfaceNormal.y);
        float qTop = (inward - 8.5 * domeScale) / (6.2 * domeScale);
        float topEnv = exp(-qTop * qTop) * upperFace * smoothstep(0.55, 1.80, inward);
        dropRes *= (1.0 - mix(0.20, 0.082, brightBg) * roleVol * sizeGate * pressAmt * topEnv);
        float sideArc = pow(max(abs(surfaceNormal.x), 0.0), 1.6);
        float sideEnv = exp(-max(inward - 1.5, 0.0) / 4.2) * smoothstep(0.25, 1.20, inward);
        dropRes *= (1.0 - mix(0.16, 0.065, brightBg) * (isRoleLoupe ? 0.0 : (isRoleSeg ? 0.55 : (isRoleTab ? mix(0.25, 0.28, brightBg) : 1.0))) * sizeGate * pressAmt * sideArc * sideEnv);
        float lowerFace = smoothstep(0.10, 0.85, surfaceNormal.y);
        float lowEnv = exp(-max(inward - 2.0, 0.0) / 5.5) * smoothstep(0.50, 1.60, inward);
        dropRes = clamp(dropRes + vec3(mix(0.032, 0.025, brightBg) * lowerFace * lowEnv * (isRoleLoupe ? mix(0.65, 0.45, brightBg) : (isRoleSeg ? 0.45 : (isRoleTab ? mix(0.30, 0.60, brightBg) : 1.0))) * sizeGate * pressAmt), 0.0, 1.0);
        // iOS 27 3D crystal dome volume for lifted tab lens (1.4..13.5pt bevel wall + lower caustic; flat center >= 18pt):
        // silky translucent thickness shading strictly in the 1.4..13.5pt bevel wall + luminous lower caustic bounce;
        // flat center plateau (>= 18pt) stays 100% pure optical transparent glass (zero brightness shift, midDiff == 0).
        if (isRoleTab && tabRimS > 0.001 && pressAmt > 0.001 && inward < 14.0) {
          float wallBand = smoothstep(1.4, 4.2, inward) * (1.0 - smoothstep(8.2, 13.5, inward));
          float dirShade = mix(0.38, 1.0, smoothstep(-0.55, 0.75, -surfaceNormal.y) * 0.62 + 0.38 * abs(surfaceNormal.x));
          dropRes *= (1.0 - mix(0.14, 0.036, brightBg) * wallBand * dirShade * pressAmt * tabRimS);
          float botGlow = smoothstep(0.15, 0.90, surfaceNormal.y) * smoothstep(0.8, 2.6, inward) * (1.0 - smoothstep(5.0, 11.0, inward));
          dropRes = clamp(dropRes + vec3(mix(0.044, 0.026, brightBg) * botGlow * pressAmt * tabRimS), 0.0, 1.0);
        }
        // Stage A: Razor-thin inner 3D crystal specular rim (0.9pt crisp white crescent)
        bool isThinLens = isRoleTab || isRoleLoupe;
        if (pressAmt > 0.001 && inward < 12.0) {
          float litTop = max(-surfaceNormal.y, 0.0);
          float litBot = max(surfaceNormal.y, 0.0);
          float lobeFloor = isRoleTab ? mix(0.10, 0.28, tabRimS) : (isRoleLoupe ? 0.14 : 0.05);
          float dirLobe = 0.96 * (litTop * litTop * litTop) + 1.00 * (litBot * litBot * litBot) + lobeFloor;
          float rimStart = isRoleSw ? 0.60 : 0.45;
          float rimPeak  = isRoleSw ? 0.95 : 0.75;
          float rimRise = smoothstep(rimStart, rimPeak, inward);
          float rimInset = max(inward - rimPeak, 0.0);
          float rimEnv = rimRise * (0.90 * exp(-rimInset / 0.36) + 0.12 * exp(-rimInset / 1.15));
          float tabRimBoost = isRoleTab ? mix(0.28, 0.52, tabRimS) : (isRoleLoupe ? 0.34 : 0.24);
          float tabRimBright = isRoleTab ? mix(0.34, 0.58, tabRimS) : (isRoleLoupe ? 0.34 : 0.14);
          float rimStr = mix(tabRimBoost, tabRimBright, brightBg) * dirLobe * rimEnv * pressAmt;
          dropRes = mix(dropRes, vec3(1.0), clamp(rimStr, 0.0, 1.0));
        }
        // Stage B: Slim Apple-exact closed-form analytic 3D bevel wall (precision pearl-silver lip Y~214 on light, never thick black border)
        float across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.35);
        float invS = 1.0 / max(u_scale, 1.0);
        float hsWall = clamp(halfMinor / 19.2, 0.72, 1.25);
        float w0_top = (isRoleSw ? 0.30 : (isThinLens ? mix(0.18, 0.20, brightBg) : 0.24)) * hsWall;
        float w0_side = isThinLens ? max(0.24 * hsWall, 0.95 * invS) : max(0.52 * hsWall, 1.55 * invS);
        float w0_eff = mix(w0_top, w0_side, across);
        float L_eff  = (isThinLens ? mix(mix(0.08, 0.13, across), mix(0.10, 0.13, across), brightBg) : mix(0.12, 0.42, across)) * hsWall;
        float wallCov = mb_bevel_cov(sd_px, u_scale, w0_eff, L_eff);
        float wallRaw = clamp(wallCov / max(materialAlpha, 0.001), 0.0, 1.0);
        float wallBlend = wallRaw * (isThinLens ? 0.82 : 0.94) * pressAmt;
        if (wallBlend > 0.001) {
          vec3 envBg = backdrop(p + surfaceNormal * 1.2);
          float envY = luma(envBg);
          float envChroma = max(envBg.r, max(envBg.g, envBg.b)) - min(envBg.r, min(envBg.g, envBg.b));
          float brightEnv = smoothstep(0.35, 0.75, envY);
          float satEnv = smoothstep(0.10, 0.35, envChroma);
          float wallMix = isThinLens ? (wallRaw * mix(mix(0.62, 0.56, tabRimS), mix(0.92, 0.76, tabRimS), brightEnv) * pressAmt) : wallBlend;
          float tabMulDark = mix(0.50, 0.62, tabRimS);
          float tabMulBright = mix(mix(0.79, 0.72, across), mix(0.84, 0.79, across), tabRimS);
          float neutralMul = isThinLens ? mix(tabMulDark, tabMulBright, brightEnv) : mix(0.26, mix(0.80, 0.72, across), brightEnv);
          vec3 neutralTint = envBg * neutralMul;
          vec3 satTint = pow(max(envBg, vec3(0.0001)), vec3(1.25)) * mix(0.72, 0.84, isRoleTab ? tabRimS : 0.0);
          dropRes = mix(dropRes, mix(neutralTint, satTint, satEnv), wallMix);
        }
        // Stage C: Segmented prismatic edge dispersion AFTER Stage B
        if (!isRoleLoupe && pressAmt > 0.001 && inward < 12.0 && abs(v_pad.z) > 0.005) {
          float chromaGate = smoothstep(0.005, 0.04, abs(v_pad.z));
          float pBand = smoothstep(0.45, 0.75, inward) * (1.0 - smoothstep(1.35, 2.20, inward)) * pressAmt * chromaGate * (1.0 - tabRimS);
          float hw = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
          vec3 pDark = mix(vec3(-0.025, 0.015, 0.045), vec3(0.048, 0.012, -0.032), hw);
          vec3 pLight = mix(vec3(-0.085, 0.0, 0.0), vec3(-0.015, -0.075, -0.135), hw);
          vec3 pAdd = mix(pDark, pLight, brightBg);
          dropRes = clamp(dropRes + pAdd * pBand, 0.0, 1.0);
        }
        result = mix(result, dropRes, droplet);
      } else if (is_drop) {
        float backdropLuma = clamp(Y, 0.0, 1.0);
        float brightBg = smoothstep(0.35, 0.75, backdropLuma);
        float liftGain = isRoleTab ? 0.025 : (isRoleSeg ? 0.008 : 0.101);
        float lensLift = liftGain * pressAmt * (1.0 - backdropLuma) * (1.0 - dropHairline);
        result = clamp(result + vec3(lensLift), 0.0, 1.0);
        float domeScale = clamp(v_rect.w / 38.0, 0.85, 1.35);
        float sizeGate = smoothstep(28.0, 36.0, v_rect.w);
        float upperFace = smoothstep(0.0, 0.75, -surfaceNormal.y);
        float qDome = (inward - 9.2 * domeScale) / (5.6 * domeScale);
        float domeEnv = exp(-qDome * qDome) * upperFace * smoothstep(0.65, 1.85, inward);
        float domeStr = mix(0.196, 0.086, brightBg) * sizeGate;
        result *= (1.0 - domeStr * domeEnv * pressAmt);
        float lightSh = smoothstep(0.75, 1.80, inward) * (1.0 - smoothstep(4.5, 8.5, inward))
                      * upperFace * brightBg * sizeGate;
        result *= (1.0 - 0.032 * lightSh * pressAmt);
        if (pressAmt > 0.001 && inward < 12.0) {
          float along = surfaceNormal.y;
          float lit = max(along, 0.0);
          float opp = max(-along, 0.0);
          float lobe = 1.0 * (lit * lit * lit) + 1.0 * (opp * opp * opp) + 0.14;
          float insetPt = max(0.0, inward - 0.60);
          float core = exp(-insetPt / 0.48);
          float shoulder = exp(-insetPt / 1.8);
          float ease = pow(max(1.0 - clamp(luma(result), 0.0, 1.0), 0.0), 0.30);
          float rimGain = isRoleSeg ? 0.85 : (isRoleTab ? 0.75 : 1.0);
          float rimLight = pressAmt * rimGain * lobe * ease * (0.205 * core + 0.025 * shoulder) * (1.0 - dropHairline);
          result = mix(result, vec3(1.0), clamp(rimLight, 0.0, 1.0));
        }
        if (isRoleSeg && pressAmt > 0.01) {
          float prismBand = smoothstep(0.40, 0.80, inward) * (1.0 - smoothstep(1.15, 1.85, inward))
                          * (1.0 - dropHairline) * pressAmt;
          if (prismBand > 0.001) {
            float hW = smoothstep(0.35, 0.85, abs(surfaceNormal.x));
            vec3 rawD = mix(vec3(-0.045, 0.015, 0.030), vec3(0.075, -0.015, -0.060), hW);
            vec3 darkPrism = (rawD - vec3(luma(rawD))) * 0.60 * prismBand;
            vec3 lightPrism = mix(vec3(-0.068, 0.0, 0.0), vec3(-0.055, -0.148, -0.188), hW) * prismBand;
            vec3 pD = mix(darkPrism, lightPrism, brightBg);
            float sP = 1.0;
            if (pD.r > 0.0001) sP = min(sP, (1.0 - result.r) / pD.r); else if (pD.r < -0.0001) sP = min(sP, result.r / (-pD.r));
            if (pD.g > 0.0001) sP = min(sP, (1.0 - result.g) / pD.g); else if (pD.g < -0.0001) sP = min(sP, result.g / (-pD.g));
            if (pD.b > 0.0001) sP = min(sP, (1.0 - result.b) / pD.b); else if (pD.b < -0.0001) sP = min(sP, result.b / (-pD.b));
            result = clamp(result + pD * clamp(sP, 0.0, 1.0), 0.0, 1.0);
          }
        }
        if (dropHairline > 0.001) {
          float across = pow(max(1.0 - surfaceNormal.y * surfaceNormal.y, 0.0), 1.75);
          float shadeTB = mix(0.047, 0.161, brightBg);
          float shadeEnds = mix(0.063, 0.239, brightBg);
          float shade = mix(shadeTB, shadeEnds, across) * pressAmt;
          result = max(result - vec3(shade * dropHairline), vec3(0.0));
        }
      }
      #endif
      result = clamp(result + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
      // (c) External dark contour (iOS 27.0: Regular controls place their bevel contour strictly outside the silhouette so circles keep full geometric width)
      float extUseCov = ext_cov;
      float contourDir = mix(1.0, tangency, contourDirAmt);
      #if MB_HAS_REG_LIQUID
      if (outward > -0.5 && regMix > 0.001 && solidFade > 0.001) {
        float extAcross = pow(max(1.0 - rn.y * rn.y, 0.0), mix(1.6, 2.2, regDarkContour));
        float extRegDir = mix(mix(0.30, 1.0, extAcross), extAcross, regDarkContour);
        float extW0 = mix(0.28, 0.36, extAcross);
        float extL  = mix(0.08, 0.14, extAcross);
        float regExtCov = mb_bevel_cov(outward, u_scale, extW0, extL);
        extUseCov = mix(ext_cov, regExtCov, regMix);
        contourDir = mix(contourDir, extRegDir, regMix);
      }
      #endif
      float extTintSuppress = isTailBubble ? mix(1.0 - smoothstep(0.08, 0.16, colChroma), 1.0, prominentT) : 1.0;
      float extA = extUseCov * contourStr * contourDir * extTintSuppress * v_c2.w;
      float visA = materialAlpha * v_c2.w;
      if (u_through > 0.5) ga = max(ga, max(result.r, max(result.g, result.b)));
      o = vec4(result * visA, clamp(visA * ga + extA, 0.0, 1.0));
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 8
    if (kind == 8) {
      vec4 s_rr = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      float d = sd_rr(p, v_rect, s_rr);
      float materialAlpha = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (materialAlpha < 0.005) discard;
      float halfMinor = max(min(v_rect.z, v_rect.w) * 0.5, 1.0);
      float inward = max(-d, 0.0);
      float rawBevel = max(v_c2.y, 0.0);
      float rawAmount = max(v_c2.z, 0.0);
      float lensScale = min(1.0, halfMinor / max(rawBevel, 0.001));
      float bevel = rawBevel * lensScale;
      float amount = rawAmount * lensScale;
      vec2 disp = vec2(0.0, 0.0);
      if (inward < bevel && bevel > 0.001 && amount > 0.001) {
        float e = 0.5;
        vec2 grad = vec2(
          sd_rr(p + vec2(e, 0.0), v_rect, s_rr) - sd_rr(p - vec2(e, 0.0), v_rect, s_rr),
          sd_rr(p + vec2(0.0, e), v_rect, s_rr) - sd_rr(p - vec2(0.0, e), v_rect, s_rr)
        ) / (2.0 * e);
        float gradLen = length(grad);
        vec2 surfaceNormal = gradLen > 0.0001 ? grad / gradLen : vec2(0.0, 0.0);
        float shortening = sqrt(clamp(gradLen, 0.0, 1.0));
        float bevelX = 1.0 - clamp(inward / bevel, 0.0, 1.0);
        // Sharp optical contour lenses (blur == 0, e.g. lifted tab lens icons) use a strictly monotonic quadratic
        // profile (max |dmag/dinw| = 2*amount/bevel < 1) so thin icon strokes magnify smoothly along the glass contour
        // without ever folding backwards or detaching at inward -> 0; defocused morph lenses keep the spherical curve.
        float curve = (v_p.w <= 0.05) ? (bevelX * bevelX) : (1.0 - sqrt(max(1.0 - bevelX * bevelX, 0.0)));
        float mag = amount * curve * shortening;
        disp = surfaceNormal * (-mag);
      }
      vec2 uv = (p + disp) * u_map.xy + u_map.zw;
      vec4 fg = vec4(0.0);
      if (uv.x >= u_uvc.x && uv.x <= u_uvc.z && uv.y >= u_uvc.y && uv.y <= u_uvc.w) {
        fg = texture(u_bd, uv);
      }
      o = fg * (materialAlpha * col.a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 2 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 16
    vec2 hs = v_rect.zw * 0.5;
    vec2 c = v_rect.xy + hs;
    // worked out as near the curve as its cover, its edge or its blur reaches
    float band = 1.0 + 2.0 / u_scale + (kind == 2 ? max(v_p.w, 0.5) : max(v_p.z, 0.0));
    // (its corner by p: v_rr, each its own)
    vec2 local_q = axis_aligned && (kind == 4 || (u_blur_layer && (kind == 0 || kind == 2)))
        ? local_px / u_scale - hs : p - c;
    float rad = mb_corner_of(local_q, v_rr);
    float d = mb_sd_box(local_q, hs, rad, band);
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5
    bool tail_05 = (kind == 0 || kind == 5) && v_pad.w < -0.5 && v_pad.y == 0.0 && v_pad.z == 0.0;
    vec4 s_rr0 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
    if (tail_05) {
      d = sd_bubble_shape(p, v_rect, s_rr0, v_pad.w);
    } else if ((kind == 0 && v_pad.w >= 0.0) || kind == 5) {
      d = notch_cut(d, p, v_rect, v_pad);
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 4
    if (kind == 4) {
      vec2 uv = v_c2.xy + clamp(axis_aligned ? local_px / size_px : (p - v_rect.xy) / v_rect.zw, 0.0, 1.0) * v_c2.zw;
      vec2 dudx = (axis_aligned ? dFdx(vec2(gl_FragCoord.x, u_top - gl_FragCoord.y)) / max(size_px, 1e-6) : dFdx(p) / max(v_rect.zw, 1e-6)) * v_c2.zw;
      vec2 dudy = (axis_aligned ? dFdy(vec2(gl_FragCoord.x, u_top - gl_FragCoord.y)) / max(size_px, 1e-6) : dFdy(p) / max(v_rect.zw, 1e-6)) * v_c2.zw;
      vec4 pic = mb_sample_pic(clamp(uv, 0.0, 1.0), dudx, dudy);
      if (v_pad.z >= -0.5) pic = mb_convert_ext_tex(pic, u_gamut);
      float edge = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (v_pad.z > 0.5) {
        // Only picture edges inside the frame cut it; the frame's clip covers shared edges once.
        vec2 size = v_rect.zw / v_c2.zw, lo = v_rect.xy - v_c2.xy * size, hi = lo + size;
        vec2 a = lo - p, b = p - hi;
        if (axis_aligned) { a = -v_c2.xy * size - local_px / u_scale; b = local_px / u_scale - (1.0 - v_c2.xy) * size; }
        if (v_c2.x >= 0.0) a.x = -1e9; if (v_c2.y >= 0.0) a.y = -1e9;
        if (v_c2.x + v_c2.z <= 1.0) b.x = -1e9; if (v_c2.y + v_c2.w <= 1.0) b.y = -1e9;
        vec2 q = max(a, b);
        float pd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
        pic *= v_pad.w * clamp(0.5 - pd * u_scale, 0.0, 1.0);
        pic += vec4(col.rgb * v_pad.y, v_pad.y) * (1.0 - pic.a);
        if (v_pad.x < 0.5 && max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) <= 0.0 &&
            max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0 &&
            (axis_aligned
                // (in pixels as its rect_px, the clip quantized: damage span_shift.pion span_pic_inside)
                ? all(greaterThanEqual(mb_qpx4(v_rclip, u_scale).xy, v_rot.zw)) && all(lessThanEqual(mb_qpx4(v_rclip, u_scale).zw - v_rot.zw, size_px))
                : all(greaterThanEqual(v_rclip.xy, v_rect.xy)) && all(lessThanEqual(v_rclip.zw, v_rect.xy + v_rect.zw)))) edge = 1.0;
      } else if (v_pad.z < -0.5) {
        // Template alpha-mask tint (matches pixels::tinted / SwiftUI .renderingMode(.template)).
        pic = vec4(col.rgb * pic.a, pic.a);
      } else if (v_p.z > 0.0) {
        // the edge it took in (view_host.pion picture_take_ring: p.z its width, col.rgb its colour, pad.y its alpha):
        // over it inside its box, both cut once by its one outer edge below, no a (1 - a) of it left at that edge
        float inner = clamp(0.5 - (d + v_p.z) * u_scale, 0.0, 1.0);
        vec4 bc = vec4(col.rgb, 1.0) * v_pad.y;
        pic = mix(bc + pic * (1.0 - bc.a), pic, inner);
      } else {
        pic.rgb *= col.rgb;
      }
      if (v_p.w > 0.0) pic.rgb = mix(pic.rgb, vec3(dot(pic.rgb, mb_luma_weights(u_gamut))), v_p.w);
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0
    if (kind == 17) {
      vec2 lp = v_ramp.xy;
      vec2 sz = max(v_p.zw, vec2(1e-6));
      vec2 lhs = sz * 0.5;
      vec2 lq = lp - lhs;
      vec4 r4 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
      float kband = v_pad.z > 0.0 ? v_pad.z : 1e9;
      float ld = mb_sd_box(lq, lhs, mb_corner_of(lq, r4), kband);
      float fw = max(length(vec2(dFdx(ld), dFdy(ld))), 1e-4);
      float edge = clamp(0.5 - ld / fw, 0.0, 1.0);
      vec2 uv_raw = v_c2.xy + (lp / sz) * v_c2.zw;
      vec2 uv = v_c2.xy + clamp(lp / sz, 0.0, 1.0) * v_c2.zw;
      vec2 dudx = dFdx(uv_raw);
      vec2 dudy = dFdy(uv_raw);
      vec4 pic = textureGrad(u_img, clamp(uv, 0.0, 1.0), dudx, dudy);
      pic = mb_convert_ext_tex(pic, u_gamut);
      pic.rgb *= col.rgb;
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 2
    if (kind == 2) {
      bool p3_dither = (int(u_gamut + 0.5) & 1) != 0;
      // inside its box alone (c2.x below 0, CSS's inset box-shadow): what lies outside the hole its edge makes (moved
      // by c2.yz, pulled in by c2.w, its corners less c2.w) inside the box, blurred by p.w (0: a sharp edge, the
      // box's cover less the hole's, so an edge the hole shares with the box leaves nothing)
      if (v_c2.x < -0.5) {
        vec2 q = local_q - v_c2.yz;
        vec2 hh = max(hs - vec2(v_c2.w), vec2(0.0));
        float r0 = mb_corner_of(q, v_rr); float hr_abs = max(abs(r0) - v_c2.w, 0.0); float hr = r0 < 0.0 ? -hr_abs : hr_abs;
        float inb = clamp(0.5 - d * u_scale, 0.0, 1.0);
        float sa = v_p.w > 0.0 ? inb * (1.0 - mb_shadow(q, hh, hr, v_p.w))
                               : max(inb - clamp(0.5 - mb_sd_box(q, hh, hr, band) * u_scale, 0.0, 1.0), 0.0);
        float eff_a = col.a * sa;
        if (p3_dither && eff_a > 0.0 && eff_a < 1.0) eff_a = clamp(eff_a + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
        o = vec4(col.rgb, 1.0) * eff_a;
        return;
      }
      if (v_pad.x <= -2.5) {
        vec4 s_rr2 = max(max(abs(v_rr.x), abs(v_rr.y)), max(abs(v_rr.z), abs(v_rr.w))) > 0.0 ? v_rr : vec4(v_p.x);
        float d_sh = sd_popover_arrow(p, v_rect, s_rr2, v_pad.x);
        float sig = max(v_p.w, 0.25);
        float a = 0.5 * (1.0 - mb_erf(d_sh / (sig * 1.41421356)));
        if (v_c2.x > 0.5) {
          float db = sd_popover_arrow(p + vec2(0.0, v_c2.y), v_rect, s_rr2, v_pad.x);
          a *= clamp(0.5 + db * u_scale, 0.0, 1.0);
        }
        float eff_a = col.a * a;
        if (p3_dither && eff_a > 0.0 && eff_a < 1.0) eff_a = clamp(eff_a + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
        o = vec4(col.rgb, 1.0) * eff_a;
        return;
      }
      // as Core Animation's: the shape blurred, sigma its radius (corner.sl mb_shadow)
      float a = mb_shadow(local_q, hs, rad, max(v_p.w, 0.25));
      // glass's: only outside its box (c2.y above it)
      if (v_c2.x > 0.5) {
        vec2 q = local_q + vec2(0.0, v_c2.y);
        float db = mb_sd_box(q, hs, mb_corner_of(q, v_rr), band);
        a *= clamp(0.5 + db * u_scale, 0.0, 1.0);
      }
      float eff_a = col.a * a;
      if (p3_dither && eff_a > 0.0 && eff_a < 1.0) eff_a = clamp(eff_a + mb_dither(p * u_scale) / 255.0, 0.0, 1.0);
      o = vec4(col.rgb, 1.0) * eff_a;
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 5 || ONE_KIND == 16
    float a = clamp(0.5 - d * u_scale, 0.0, 1.0);
    #if ONE_KIND < 0 || ONE_KIND == 16
    // Plain non-adaptive kind-0 boxes share ONE_KIND=16 on the base VS; gate the gradient path on the instance's
    // real kind in v_p.y so kind-0 instances fall through to the fill/border/hollow path below.
    if (kind == 16 && int(v_p.y + 0.5) == 16) {
      // a linear gradient (CSS's): col at its start, c2 at its end, along pad.yz through its middle, as long as its
      // corners need; mixed premultiplied, dithered as it is written to 8 bits (corner.sl mb_dither)
      vec2 gd = v_pad.yz / max(length(v_pad.yz), 1e-6);
      float gt = clamp(dot(p - c, gd) / max(abs(v_rect.z * gd.x) + abs(v_rect.w * gd.y), 1e-6) + 0.5, 0.0, 1.0);
      vec4 gf = mix(vec4(col.rgb, 1.0) * col.a, vec4(v_c2.rgb, 1.0) * v_c2.a, gt);
      gf.rgb = clamp(gf.rgb + vec3(mb_dither(p * u_scale) * gf.a / 255.0), vec3(0.0), vec3(gf.a));
      o = gf * a;
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 5
    if (kind == 5) {
      // frosted: the blurred copy, saturated, the tint over it; the rim (a hairline inside the edge, the top left lit,
      // the foot and right less), 0.5 wide
      bool prog_glass = (v_pad.z < -0.5);
      vec3 g3 = backdrop(p);
      // UIScrollEdgeEffect.soft's veil and saturation follow its mask, Core Animation's easeInEaseOut
      // (cubic-bezier(0.42, 0, 0.58, 1)) closed form within 1/255: 0.52 smoothstep + 0.48 smootherstep, to the 0.92
      float f_clamped = clamp(fade_r, 0.0, 1.0);
      float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
      float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
      float m_soft = 0.52 * s3 + 0.48 * s5;
      float soft_w = pow(max(m_soft, 0.0), 0.92);
      float ps = prog_glass ? soft_w : 1.0;
      float sat = prog_glass ? mix(1.0, v_p.z, ps) : v_p.z;
      g3 = max(mix(vec3(luma(g3)), g3, sat), 0.0);
      float ta = prog_glass ? (col.a * soft_w) : col.a;
      g3 = g3 * (1.0 - ta) + col.rgb * ta;
      if (v_c2.x + v_c2.y + v_c2.z > 0.0) {
        float edge = clamp(0.5 + (d + 0.5) * u_scale, 0.0, 1.0);
        float lit = clamp(0.5 + (tail_05 ? sd_bubble_shape(p - 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p - 0.5, v_rect, v_rr), p - 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
        float back = clamp(0.5 + (tail_05 ? sd_bubble_shape(p + 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p + 0.5, v_rect, v_rr), p + 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
        g3 = mix(g3, vec3(1.0), v_c2.x * edge);
        g3 = mix(g3, vec3(1.0), v_c2.y * lit);
        g3 = mix(g3, vec3(1.0), v_c2.z * back);
      }
      // dithered as it is written to 8 bits, so its slopes do not band (corner.sl mb_dither)
      g3 += mb_dither(p * u_scale) * ps / 255.0;
      float edge_a = prog_glass ? smoothstep(0.0, 0.04, fade_r) : 1.0;
      o = vec4(g3, 1.0) * (a * v_c2.w * edge_a);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 16
    vec4 fill = vec4(col.rgb, 1.0) * col.a;
    if (v_p.z > 0.0) {
      float inner = clamp(0.5 - (d + v_p.z) * u_scale, 0.0, 1.0);
      if (v_c2.a < 0.0) {
        float ra = min(-v_c2.a, 1.0);
        float denom = 1.0 - a * (1.0 - inner) * cover * ra;
        o = (col.a > 0.0 && denom > 1e-4 && cover > 1e-4) ? fill * min((a * inner) / denom, 1.0 / cover) : vec4(0.0);
        return;
      }
      vec4 bc = vec4(v_c2.rgb, 1.0) * v_c2.a;
      fill = mix(bc, fill, inner);
    }
    o = fill * a;
    #endif
    #endif
    #endif
  }
  #if (ONE_KIND < 0 || ONE_KIND == 4) && !defined(MB_PLAIN_CLIP) && !defined(MB_ROUND_CLIP)
  float reveal_cover(vec2 cp, vec2 at_p, vec2 fpx, bool px_clip) {
    vec4 oq = mb_qpx4(v_oclip, u_scale);
    vec2 from_c = px_clip ? (fpx - 0.5 * (oq.xy + oq.zw)) / u_scale : cp - 0.5 * (v_oclip.xy + v_oclip.zw);
    float core_r = -v_orc.x;
    float band_w = max(core_r * (-v_ors.x), 1.0 / u_scale);
    float t = clamp((length(from_c) - core_r) / band_w, 0.0, 1.0);
    float cov = t * t * (3.0 - 2.0 * t);
    if (t > 0.0 && t < 1.0) {
      vec2 px = at_p * u_scale;
      float guard = min(2.0 * min(cov, 1.0 - cov), 2.0 / 255.0);
      cov += mb_dither(px + floor(px.yx * 0.5)) * guard;
    }
    return cov;
  }
  #endif
  // cut to its square, hard; then to its rounded rects, covered as edges are
  void main() {
    v_p = v_packed;
    float fade_mask = floor(v_packed.y / 32.0);
    v_p.y -= fade_mask * 32.0;
    vec2 sm0 = unpackSnorm2x16(v_rs_ors.x), sm1 = unpackSnorm2x16(v_rs_ors.y);
    vec2 sm2 = unpackSnorm2x16(v_rs_ors.z), sm3 = unpackSnorm2x16(v_rs_ors.w);
    v_rs = vec4(sm0.x, sm1.x, sm2.x, sm3.x);
    v_ors = vec4(sm0.y, sm1.y, sm2.y, sm3.y);
    vec2 at_p = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) / u_scale + u_origin;
    vec2 p = at_p, cp = at_p;
    float rl = dot(v_rot.xy, v_rot.xy);
    if (rl > 0.5) {
      vec2 cs = rl > 2.0 ? v_rot.xy * 0.5 : v_rot.xy;
      vec2 d = at_p - v_rot.zw;
      p = v_rot.zw + vec2(cs.x * d.x + cs.y * d.y, -cs.y * d.x + cs.x * d.y);
      cp = rl > 2.0 ? at_p : p;
    }
    float cover = 1.0;
    // cut to its square, hard; then to its rounded rects, covered as edges are: where cp is the pixel itself, in pixels
    // against the clips' edges quantized (mb_qpx), so a pixel moved whole pixels with them is cut and covered the same
    bool px_clip = rl <= 0.5 || rl > 2.0;
    vec2 fpx = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) + u_origin * u_scale;
    vec2 lp;
    if (px_clip) {
      vec4 cq = mb_qpx4(v_clip, u_scale);
      if (fpx.x < cq.x || fpx.y < cq.y || fpx.x > cq.z || fpx.y > cq.w) discard;
    } else if (cp.x < v_clip.x || cp.y < v_clip.y || cp.x > v_clip.z || cp.y > v_clip.w) discard;
  #ifdef MB_PLAIN_CLIP
    bool rounded = max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0;
    // The VS may have cleared all four radii. Where one remains, even a straight side has coverage.
    if (rounded) {
      vec4 lc = mb_clip_at(v_rclip, cp, fpx, px_clip, lp);
      float d = mb_sd_clip(lp, lc, vec4(0.0), vec4(0.0), 1.0 + 2.0 / u_scale);
      cover = clamp(0.5 - d * u_scale, 0.0, 1.0);
      if (cover <= 0.0) discard;
    }
  #elif defined(MB_COMPACT) && !defined(MB_ROUND_CLIP)
    for (int i = 0; i < 2; ++i) {
      bool inner = i == 0;
      vec4 r = inner ? v_rc : v_orc;
      bool positive = max(max(r.x, r.y), max(r.z, r.w)) > 0.0;
      bool exclude = !inner && !positive && min(min(r.x, r.y), min(r.z, r.w)) < 0.0;
      #if ONE_KIND < 0 || ONE_KIND == 4
      if (exclude && v_ors.x < 0.0 && v_ors.x > -0.5) {
        cover *= reveal_cover(cp, at_p, fpx, px_clip);
        if (cover <= 0.0) discard;
      } else
      #endif
      if (positive || exclude) {
        vec4 lc = mb_clip_at(inner ? v_rclip : v_oclip, cp, fpx, px_clip, lp);
        float a = clip_cover(lp, lc, positive ? r : -r, inner ? v_rs : v_ors, u_scale);
        cover *= exclude ? (1.0 - a) : a;
        if (cover <= 0.0) discard;
      }
    }
  #else
    if (max(max(v_rc.x, v_rc.y), max(v_rc.z, v_rc.w)) > 0.0) {
      vec4 lc = mb_clip_at(v_rclip, cp, fpx, px_clip, lp);
    #ifdef MB_ROUND_CLIP
      cover = clip_cover(lp, lc, v_rc, vec4(0.0), u_scale);
    #else
      cover = clip_cover(lp, lc, v_rc, v_rs, u_scale);
    #endif
      if (cover <= 0.0) discard;
    }
    #ifndef MB_ROUND_CLIP
    // and by the clip outside it, where it has one (positive orc: intersection; negative orc: rounded exclusion)
    bool orc_pos = max(max(v_orc.x, v_orc.y), max(v_orc.z, v_orc.w)) > 0.0;
    bool orc_neg = !orc_pos && min(min(v_orc.x, v_orc.y), min(v_orc.z, v_orc.w)) < 0.0;
    #if ONE_KIND < 0 || ONE_KIND == 4
    if (orc_neg && v_ors.x < 0.0 && v_ors.x > -0.5) {
      cover *= reveal_cover(cp, at_p, fpx, px_clip);
      if (cover <= 0.0) discard;
    } else
    #endif
    if (orc_pos || orc_neg) {
      vec4 olc = mb_clip_at(v_oclip, cp, fpx, px_clip, lp);
      float oc = clip_cover(lp, olc, orc_pos ? v_orc : -v_orc, v_ors, u_scale);
      cover *= orc_pos ? oc : (1.0 - oc);
      if (cover <= 0.0) discard;
    }
    #endif
  #endif
    // and faded out towards a cut, each pixel by where it is (scene.pion 52-59)
    int kind = (MB_SINGLE_LIQUID != 0) ? 6 : (ONE_KIND >= 0 ? ONE_KIND : int(v_p.y + 0.5));
    bool prog_glass = (kind == 5 && v_pad.z < -0.5);
    float fade_r = 1.0;
    if (kind != 17) {
      vec4 ramp = clamp(v_ramp, 0.0, 1.0);
      bvec4 eased = notEqual(ivec4(int(fade_mask)) & ivec4(1, 2, 4, 8), ivec4(0));
      bool in_smooth = false;
      if (!prog_glass && any(eased)) {
        // A zero ramp discards below. Ignore completed smooth edges beside a linear ramp.
        in_smooth = any(lessThan(mix(vec4(1.0), ramp, eased), vec4(1.0)));
        // 1 - u^3 (4 - 3u), u = 1 - t: flat to C2 where it leaves whole, steepest at t = 1/3, flat (C1) at the cut
        vec4 rq = 1.0 - ramp;
        ramp = mix(ramp, 1.0 - rq * rq * rq * (4.0 - 3.0 * rq), eased);
      }
      fade_r = ramp.x * ramp.y * ramp.z * ramp.w;
      if (fade_r <= 0.0) discard;
  #if ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 4 || ONE_KIND == 16
      // Plain boxes share ONE_KIND=16 with gradients. Check the actual instance: boxes and pictures, not gradients.
      // Cross the Bayer phases so each 16px row and column has zero mean in window pixels.
      int dk = int(v_p.y + 0.5);
      if (in_smooth && (dk == 0 || dk == 4)) {
        vec2 px = at_p * u_scale;
        float guard = min(2.0 * min(fade_r, 1.0 - fade_r), 2.0 / 255.0);
        fade_r += mb_dither(px + floor(px.yx * 0.5)) * guard;
      }
  #endif
      if (!prog_glass) {
        cover *= fade_r;
        if (cover <= 0.0) discard;
      }
    }
    shade(p, fade_r, cover);
    o *= cover;
  }`,w0=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,y0=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_rot;
  flat in vec4 v_rect;
  flat in vec4 v_color;
  flat in vec4 v_clip;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
  uniform float u_gamut;
  uniform vec2 u_origin;
  out vec4 o;
  // A point c in pixels at scale s, quantized to a 64th of one (damage scroll_shift.pion shift_q64): moved whole pixels,
  // it moves by exactly those, however c rounded in Float32, so a pixel is cut, covered and sampled the same. Left c * s
  // where 64ths of it would leave Float32's whole numbers (past 200000 px) or s is out of reason (no clip's 1e9 bounds).
  highp float mb_qpx(highp float c, highp float s) {
    highp float p = c * s;
    if (!(s >= 1.0e-3 && s <= 1.0e4 && abs(p) <= 200000.0)) return p;
    return floor(p * 64.0 + 0.5) / 64.0;
  }
  void main() {
    vec2 fp = vec2(gl_FragCoord.x, u_top - gl_FragCoord.y);
    vec2 p = fp / u_scale;
    vec4 cq = vec4(mb_qpx(v_clip.x, u_scale), mb_qpx(v_clip.y, u_scale), mb_qpx(v_clip.z, u_scale), mb_qpx(v_clip.w, u_scale));
    if (fp.x < cq.x || fp.y < cq.y || fp.x > cq.z || fp.y > cq.w) discard;
    vec2 hs = v_rect.zw * 0.5;
    vec2 q = abs(u_blur_layer ? (vec2(gl_FragCoord.x, u_top - gl_FragCoord.y) - v_rot.zw) / u_scale - hs : p - (v_rect.xy + hs)) - hs;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    o = (vec4(v_color.rgb, 1.0) * v_color.a) * clamp(0.5 - d * u_scale, 0.0, 1.0);
  }`,U1=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,N1=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${lp}
  ${S1}
  #endif
  // The backdrop's passes: u_a.xy the source's texel, u_a.z 1 halving (dual Kawase's down), 2 a Gaussian along u_b.zw
  // of deviation u_a.w (texels), 7 that Gaussian both ways at once, 8 two halvings at once; u_b.xy the last texel's
  // centre of what the source holds
  uniform highp sampler2D u_src;
  #if POST_MODE == 0 || POST_MODE == 4
  uniform highp sampler2D u_lv1;
  uniform highp sampler2D u_lv2;
  #endif
  #if POST_MODE == 0 || POST_MODE == 4 || POST_MODE == 5
  uniform highp sampler2D u_lv3;
  #endif
  uniform vec4 u_a;
  uniform vec4 u_b;
  #if POST_MODE == 0 || POST_MODE == 3 || POST_MODE == 4 || POST_MODE == 5 || POST_MODE == 7
  uniform vec4 u_c[9];
  #endif
  out vec4 o;
  #if POST_MODE == 0 || POST_MODE == 4
  // Explicit taps avoid array constructors rejected by some Mali GLSL ES compilers.
  vec4 mb_prog_row(vec4 ux, float y, float p1, float p2) {
    return texture(u_src, vec2(ux.x, y)) * p2
         + texture(u_src, vec2(ux.y, y)) * p1
         + texture(u_src, vec2(ux.z, y)) * p1
         + texture(u_src, vec2(ux.w, y)) * p2;
  }
  // A progressive blur's look at deviation target_px (whole-size pixels) from its levels: u_src whole size, u_lv1..3
  // each Gaussian to sp^(j/k); under lv1's an exact 3x3 / 7x7 Gaussian of u_src going over to lv1, above it between
  // the levels by the log of the deviation, at sp or more the top level itself
  vec4 mb_prog_pyr(vec2 fc, vec4 m0, vec4 m1, vec4 m2, vec4 m3, float sp, float kf, float target_px) {
    int ki = int(kf + 0.5);
    if (target_px >= sp) {
      if (ki <= 1) return texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
      if (ki == 2) return texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
      return texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw));
    }
    float sig1 = pow(sp, 1.0 / kf);
    if (target_px <= sig1 || kf <= 1.05) {
      vec2 uv0_min = m0.xy * 0.5, uv0_max = m0.zw;
      vec2 c_uv = fc * m0.xy;
      vec4 g_small;
      if (target_px <= 0.01) {
        g_small = texture(u_src, clamp(c_uv, uv0_min, uv0_max));
      } else if (target_px <= 0.55) {
        // Exact separable 3x3 Gaussian via 2x2 bilinear taps (center weight 0.5 split across +-o1)
        float inv2 = -0.5 / (target_px * target_px);
        float w1 = exp(inv2);
        float o1 = w1 / (0.5 + w1);
        vec2 ox = vec2(o1, 0.0) * m0.xy;
        vec2 oy = vec2(0.0, o1) * m0.xy;
        g_small = (texture(u_src, clamp(c_uv - ox - oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv + ox - oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv - ox + oy, uv0_min, uv0_max)) +
                   texture(u_src, clamp(c_uv + ox + oy, uv0_min, uv0_max))) * 0.25;
      } else {
        // Exact separable 7x7 Gaussian via 4x4 bilinear taps (zero gaps, zero comb ghosting)
        float inv2 = -0.5 / (target_px * target_px);
        float w1 = exp(inv2);
        float w2 = exp(4.0 * inv2);
        float w3 = exp(9.0 * inv2);
        float W1 = 0.5 + w1;
        float W2 = w2 + w3;
        float o1 = w1 / W1;
        float o2 = (2.0 * w2 + 3.0 * w3) / max(W2, 1e-6);
        float inv_sum = 0.5 / (W1 + W2);
        float p1 = W1 * inv_sum;
        float p2 = W2 * inv_sum;
        vec4 offsets = vec4(-o2, -o1, o1, o2);
        vec4 ux = clamp(vec4(c_uv.x) + offsets * m0.x, uv0_min.x, uv0_max.x);
        vec4 uy = clamp(vec4(c_uv.y) + offsets * m0.y, uv0_min.y, uv0_max.y);
        g_small = mb_prog_row(ux, uy.x, p1, p2) * p2
                + mb_prog_row(ux, uy.y, p1, p2) * p1
                + mb_prog_row(ux, uy.z, p1, p2) * p1
                + mb_prog_row(ux, uy.w, p1, p2) * p2;
      }
      float blend_lo = min(1.1, sig1 * 0.45);
      float bt = clamp((target_px - blend_lo) / max(sig1 - blend_lo, 1e-4), 0.0, 1.0);
      float blend1 = bt > 0.0 ? pow(bt, 1.8) : 0.0;
      if (blend1 > 0.0) return mix(g_small, texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw)), blend1);
      return g_small;
    }
    // three levels (k 3): lv2 at the soft core, 3.25 of 32 (mb_prog_level_px), between lv1 and lv3 by the log of the
    // deviation, so a core of lv2 is a level itself, never lv1 mixed in
    if (kf > 2.5) {
      float sig2 = min(pow(sp, 2.0 / 3.0), max(sig1 * 1.35, sp * 0.1015625));
      if (target_px <= sig2) {
        return mix(texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw)), texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw)), clamp(log(target_px / sig1) / max(log(sig2 / sig1), 1e-4), 0.0, 1.0));
      }
      return mix(texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw)), texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw)), clamp(log(target_px / sig2) / max(log(sp / sig2), 1e-4), 0.0, 1.0));
    }
    float lv_u = clamp(1.0 + (kf - 1.0) * log(target_px / sig1) / max(log(sp / sig1), 1e-4), 1.0, kf);
    int idx = min(int(floor(lv_u)), ki - 1);
    if (idx < 0) idx = 0;
    float f = lv_u - float(idx);
    vec4 c0, c1;
    if (idx == 0) {
      c0 = texture(u_src, clamp(fc * m0.xy, m0.xy * 0.5, m0.zw));
      c1 = texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
    } else if (idx == 1) {
      c0 = texture(u_lv1, clamp(fc * m1.xy, m1.xy * 1.0, m1.zw));
      c1 = texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
    } else {
      c0 = texture(u_lv2, clamp(fc * m2.xy, m2.xy * 2.0, m2.zw));
      c1 = texture(u_lv3, clamp(fc * m3.xy, m3.xy * 4.0, m3.zw));
    }
    return mix(c0, c1, f);
  }
  #endif
  void main() {
    vec2 ts = u_a.xy;
    vec2 lo = ts * 0.5, hi = u_b.xy;
    #if POST_MODE == 0 || POST_MODE == 8
    if (POST_MODE == 8 || u_a.z > 7.5) {
      // Two halvings at once, for a level a wide Gaussian follows: their kernel (8 texels each way, variance 3.75
      // texels) as 4 x 4 bilinear looks, the two nearest texels each way one look, the next two the other, the look
      // placed for the same variance
      vec2 off = u_b.zw;
      vec2 lo8 = off + lo;
      vec2 c = floor(gl_FragCoord.xy) * 4.0 + 2.0;
      vec4 o4 = vec4(-3.0333333, -0.9545454, 0.9545454, 3.0333333);
      vec4 w4 = vec4(0.15625, 0.34375, 0.34375, 0.15625);
      vec4 acc = vec4(0.0);
      for (int iy = 0; iy < 4; iy++) {
        float uy = clamp(off.y + (c.y + o4[iy]) * ts.y, lo8.y, hi.y);
        vec4 row = texture(u_src, vec2(clamp(off.x + (c.x + o4.x) * ts.x, lo8.x, hi.x), uy)) * w4.x +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.y) * ts.x, lo8.x, hi.x), uy)) * w4.y +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.z) * ts.x, lo8.x, hi.x), uy)) * w4.z +
                   texture(u_src, vec2(clamp(off.x + (c.x + o4.w) * ts.x, lo8.x, hi.x), uy)) * w4.w;
        acc += row * w4[iy];
      }
      o = acc;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 7
    if (POST_MODE == 7 || u_a.z > 6.5) {
      // A Gaussian both ways at once, its looks worked out by the host (blur2dLooks): u_c[4].x of them each way at
      // offsets and weights u_c[0..3] ((offset, weight) pairs, the centre's first: mirrored but for it); u_c[4].y 1:
      // 4 looks each way at u_c[0] offsets, u_c[1] weights, none mirrored
      vec2 uv = gl_FragCoord.xy * ts;
      int m = int(u_c[4].x + 0.5);
      bool flat4 = u_c[4].y > 0.5;
      int taps = flat4 ? 4 : 2 * m - 1;
      vec4 acc = vec4(0.0);
      float wsum = 0.0;
      for (int b = 0; b < 13; b++) {
        if (b >= taps) break;
        int bi = flat4 ? b : (b + 1) / 2;
        vec4 pb = u_c[bi / 2];
        float oy = flat4 ? u_c[0][b] : ((bi & 1) == 0 ? pb.x : pb.z);
        float wy = flat4 ? u_c[1][b] : ((bi & 1) == 0 ? pb.y : pb.w);
        if (!flat4 && (b & 1) == 0 && b > 0) oy = -oy;
        vec4 row = vec4(0.0);
        float rs = 0.0;
        for (int a = 0; a < 13; a++) {
          if (a >= taps) break;
          int ai = flat4 ? a : (a + 1) / 2;
          vec4 pa = u_c[ai / 2];
          float ox = flat4 ? u_c[0][a] : ((ai & 1) == 0 ? pa.x : pa.z);
          float wx = flat4 ? u_c[1][a] : ((ai & 1) == 0 ? pa.y : pa.w);
          if (!flat4 && (a & 1) == 0 && a > 0) ox = -ox;
          row += texture(u_src, clamp(uv + vec2(ox, oy) * ts, lo, hi)) * wx;
          rs += wx;
        }
        acc += row / rs * wy;
        wsum += wy;
      }
      o = acc / wsum;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 6
    if (POST_MODE == 6 || u_a.z > 5.5) {
      vec2 uv = gl_FragCoord.xy * ts;
      vec2 dir = u_b.zw * ts;
      float sg = u_a.w;
      float k = -0.5 / (sg * sg);
      vec4 c0 = texture(u_src, clamp(uv, lo, hi));
      vec4 oS = c0;
      vec3 oL = pow(max(c0.rgb, vec3(0.0)), vec3(2.2));
      float wsum = 1.0;
      int n = int(ceil(sg * 3.0));
      for (int i = 1; i <= 64; i += 2) {
        if (i > n) break;
        float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
        float w = w1 + w2;
        float off = (float(i) * w1 + float(i + 1) * w2) / w;
        vec4 cp = texture(u_src, clamp(uv + dir * off, lo, hi));
        vec4 cm = texture(u_src, clamp(uv - dir * off, lo, hi));
        oS += (cp + cm) * w;
        oL += (pow(max(cp.rgb, vec3(0.0)), vec3(2.2)) + pow(max(cm.rgb, vec3(0.0)), vec3(2.2))) * w;
        wsum += 2.0 * w;
      }
      vec4 outS = oS / wsum;
      // Separable H+V bright-gated linear-light wide blur: exact for axis-aligned features, mildly directional on diagonals.
      vec3 outL = pow(max(oL / wsum, vec3(0.0)), vec3(1.0 / 2.2));
      float bw = smoothstep(0.55, 0.82, 0.2126 * outS.r + 0.7152 * outS.g + 0.0722 * outS.b);
      o = vec4(mix(outS.rgb, outL, bw), outS.a);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 5
    if (POST_MODE == 5 || u_a.z > 4.5) {
      vec4 cSharp;
      float sg = u_a.w;
      if (sg > 0.3) {
        vec2 uv = gl_FragCoord.xy * ts;
        vec2 dir = u_b.zw * ts;
        float k = -0.5 / (sg * sg);
        vec4 o_sum = texture(u_src, clamp(uv, lo, hi));
        float wsum = 1.0;
        int n = int(ceil(sg * 3.0));
        for (int i = 1; i <= 64; i += 2) {
          if (i > n) break;
          float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
          float w = w1 + w2;
          float off = (float(i) * w1 + float(i + 1) * w2) / w;
          o_sum += (texture(u_src, clamp(uv + dir * off, lo, hi)) + texture(u_src, clamp(uv - dir * off, lo, hi))) * w;
          wsum += 2.0 * w;
        }
        cSharp = o_sum / wsum;
      } else if (u_c[4].w > 0.001) {
        vec2 uv = gl_FragCoord.xy * ts;
        vec2 ox = vec2(u_c[4].w, 0.0) * ts;
        vec2 oy = vec2(0.0, u_c[4].w) * ts;
        cSharp = (texture(u_src, clamp(uv - ox - oy, lo, hi)) +
                  texture(u_src, clamp(uv + ox - oy, lo, hi)) +
                  texture(u_src, clamp(uv - ox + oy, lo, hi)) +
                  texture(u_src, clamp(uv + ox + oy, lo, hi))) * 0.25;
      } else {
        cSharp = texture(u_src, clamp(gl_FragCoord.xy * ts, lo, hi));
      }
      vec4 cWide = texture(u_lv3, clamp(gl_FragCoord.xy * u_c[5].xy, u_c[5].zw * 0.5, u_c[4].xy));
      o = mix(cWide, cSharp, u_c[4].z);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 4
    if (POST_MODE == 4 || u_a.z > 3.5) {
      vec2 p = u_c[0].xy + gl_FragCoord.xy * u_c[0].zw;
      float ramp = 1.0;
      if (u_c[1].y != 0.0) ramp *= clamp((p.y - u_c[1].x) / abs(u_c[1].y), 0.0, 1.0);
      if (u_c[1].w != 0.0) ramp *= clamp((u_c[1].z - p.y) / abs(u_c[1].w), 0.0, 1.0);
      if (u_c[2].y != 0.0) ramp *= clamp((p.x - u_c[2].x) / abs(u_c[2].y), 0.0, 1.0);
      if (u_c[2].w != 0.0) ramp *= clamp((u_c[2].z - p.x) / abs(u_c[2].w), 0.0, 1.0);
      float sp = max(u_c[3].x, 1.0);
      float kf = u_c[3].y;
      vec4 m0 = u_c[4], m1 = u_c[5], m2 = u_c[6], m3 = u_c[7];
      if (kf < 0.5) { o = texture(u_src, clamp(gl_FragCoord.xy * m0.xy, m0.xy * 0.5, m0.zw)); return; }
      float r = clamp(ramp, 0.0, 1.0);
      if (r <= 0.0) { o = texture(u_src, clamp(gl_FragCoord.xy * m0.xy, m0.xy * 0.5, m0.zw)); return; }
      // UIScrollEdgeEffect.soft: the mask m, easeInEaseOut (0.52 smoothstep + 0.48 smootherstep, within 1/255), drives
      // two Gaussians from the same levels, a core of 3.25/32 of the deviation (lv2 whole) under the whole deviation (lv3;
      // with fewer levels sp sqrt(m)), the halo 0.60 m of it; whole (r 1) the core still shows: no seam where the ramp tops out
      float s3 = r * r * (3.0 - 2.0 * r);
      float s5 = r * r * r * (r * (r * 6.0 - 15.0) + 10.0);
      float m = 0.52 * s3 + 0.48 * s5;
      float core_px = sp * 0.1015625 * m;
      float w_halo = 0.60 * m;
      vec4 c_core = mb_prog_pyr(gl_FragCoord.xy, m0, m1, m2, m3, sp, kf, core_px);
      vec4 c_halo = kf > 2.5 ? texture(u_lv3, clamp(gl_FragCoord.xy * m3.xy, m3.xy * 4.0, m3.zw)) : mb_prog_pyr(gl_FragCoord.xy, m0, m1, m2, m3, sp, kf, sp * sqrt(m));
      o = mix(c_core, c_halo, w_halo);
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 3
    if (POST_MODE == 3 || u_a.z > 2.5) {
      vec2 p = u_c[0].xy + gl_FragCoord.xy * u_c[0].zw;
      p = mb_contained_point(p, u_c[1], u_c[2], u_c[3], u_c[4], u_c[5], u_c[6], u_c[7], u_c[8], u_c[0].z);
      o = texture(u_src, clamp((p - u_c[0].xy) / u_c[0].zw * ts, lo, hi));
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 1
    if (POST_MODE == 1 || u_a.z < 1.5) {
      vec2 off = u_b.zw;
      vec2 lo1 = off + lo;
      vec2 uv = off + gl_FragCoord.xy * 2.0 * ts;
      vec4 s = texture(u_src, clamp(uv, lo1, hi)) * 4.0;
      s += texture(u_src, clamp(uv - ts, lo1, hi));
      s += texture(u_src, clamp(uv + ts, lo1, hi));
      s += texture(u_src, clamp(uv + vec2(ts.x, -ts.y), lo1, hi));
      s += texture(u_src, clamp(uv + vec2(-ts.x, ts.y), lo1, hi));
      o = s / 8.0;
      return;
    }
    #endif
    #if POST_MODE == 0 || POST_MODE == 2
    vec2 uv = gl_FragCoord.xy * ts;
    vec2 dir = u_b.zw * ts;
    float sg = u_a.w;
    float k = -0.5 / (sg * sg);
    vec4 s = texture(u_src, clamp(uv, lo, hi));
    float wsum = 1.0;
    int n = int(ceil(sg * 3.0));
    for (int i = 1; i <= 64; i += 2) {
      if (i > n) break;
      float w1 = exp(float(i * i) * k), w2 = exp(float((i + 1) * (i + 1)) * k);
      float w = w1 + w2;
      float off = (float(i) * w1 + float(i + 1) * w2) / w;
      s += (texture(u_src, clamp(uv + dir * off, lo, hi)) + texture(u_src, clamp(uv - dir * off, lo, hi))) * w;
      wsum += 2.0 * w;
    }
    o = s / wsum;
    #endif
  }`,E0=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  out vec4 o;
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  void main() {
    int lx = int(gl_FragCoord.x);
    vec2 c = u_box.xy, h = u_box.zw;
    float peak = 0.0;
    if (u_uvc.z > u_uvc.x && u_uvc.w > u_uvc.y) {
      float rx = max(h.x - 4.0, 0.0);
      float ry = max(h.y - 4.0, 0.0);
      int nx = rx > 0.0 ? int(clamp(ceil(rx / 8.0), 1.0, 64.0)) : 0;
      int ny = ry > 0.0 ? int(clamp(ceil(ry / 8.0), 1.0, 8.0)) : 0;
      float sx = nx > 0 ? rx / float(nx) : 0.0;
      float sy = ny > 0 ? ry / float(ny) : 0.0;
      for (int iy = 0; iy <= 16; iy++) {
        if (iy > ny * 2) break;
        float py = c.y + float(iy - ny) * sy;
        for (int ix = lx; ix <= 128; ix += 32) {
          if (ix > nx * 2) break;
          float px = c.x + float(ix - nx) * sx;
          vec2 guv = vec2(px, py) * u_map.xy + u_map.zw;
          if (guv.x >= u_uvc.x && guv.x <= u_uvc.z && guv.y >= u_uvc.y && guv.y <= u_uvc.w) {
            float y = mb_ink_luma(clamp(texture(u_bd, guv).rgb, 0.0, 1.0));
            if (y > peak) {
              peak = y;
              if (peak >= 0.08) break;
            }
          }
        }
        if (peak >= 0.08) break;
      }
    }
    o = vec4(clamp(peak, 0.0, 1.0), 0.0, 0.0, 1.0);
  }`,T0=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform highp sampler2D u_prev;
  uniform highp sampler2D u_peak;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  uniform vec4 u_param;
  out vec4 o;
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_ink_luma(vec3 c) { return dot(c * c, vec3(0.2126, 0.7152, 0.0722)); }
  float mb_unpack16(vec2 rg) {
    float hi = floor(clamp(rg.x, 0.0, 1.0) * 255.0 + 0.5);
    float lo = floor(clamp(rg.y, 0.0, 1.0) * 255.0 + 0.5);
    return (hi * 256.0 + lo) / 65535.0;
  }
  vec2 mb_pack16(float v) {
    float q = floor(clamp(v, 0.0, 1.0) * 65535.0 + 0.5);
    float hi = floor(q / 256.0);
    float lo = q - hi * 256.0;
    return vec2(hi / 255.0, lo / 255.0);
  }
  void main() {
    float is_dark = u_param.x;
    bool is_inverting = u_param.y > 3.5;
    float p1 = u_param.y - (is_inverting ? 4.0 : 0.0);
    bool is_through = p1 > 1.5;
    float is_new = p1 - (is_through ? 2.0 : 0.0);
    float dt = u_param.z;
    float hole_y = (is_dark > 0.5) ? 0.0 : 1.0;
    vec2 c = u_box.xy, h = u_box.zw;
    float sum = 0.0, mx1 = -1.0, mx2 = -1.0, mn1 = 2.0, mn2 = 2.0;
    for (int iy = -1; iy <= 1; iy++) {
      float py = c.y + float(iy) * (h.y * 0.60);
      for (int ix = -2; ix <= 2; ix++) {
        float px = c.x + float(ix) * (h.x * 0.38);
        vec2 uv = clamp(vec2(px, py) * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw);
        vec4 smp = texture(u_bd, uv);
        float a = is_through ? clamp(smp.a, 0.0, 1.0) : 1.0;
        float y = mb_ink_luma(clamp(smp.rgb + vec3((1.0 - a) * hole_y), 0.0, 1.0));
        sum += y;
        if (y > mx1) { mx2 = mx1; mx1 = y; } else if (y > mx2) { mx2 = y; }
        if (y < mn1) { mn2 = mn1; mn1 = y; } else if (y < mn2) { mn2 = y; }
      }
    }
    float bgL = (sum - mx1 - mx2 - mn1 - mn2) / 11.0;
    int sid = int(u_param.w + 0.5);
    vec4 prev = texelFetch(u_prev, ivec2(sid, 0), 0);
    float prevT = mb_unpack16(prev.rg);
    float latch, target;
    float slot_tint_a = (is_dark > 0.5) ? max(is_dark - (is_dark > 1.5 ? 2.0 : 1.0), 0.0) : max(-is_dark, 0.0);
    if (is_dark > 0.5) {
      float baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
      float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      target = smoothstep(0.08, 0.42, bgL) * (1.0 - extra);
      latch = 64.0 / 255.0;
    } else {
      float baseDens = mix(0.404, slot_tint_a, smoothstep(0.405, 0.46, slot_tint_a));
      float extra = clamp((baseDens - 0.404) / (1.0 - 0.404), 0.0, 1.0);
      float c_eq = mix(sqrt(max(bgL, 0.0)), 0.992, pow(extra, 1.35));
      float effBgL = c_eq * c_eq;
      float q = floor(extra * 46.0 + 0.5);
      if (is_inverting) {
        int pcode = int(floor(clamp(prev.b, 0.0, 1.0) * 255.0 + 0.5));
        bool prev_dark = (is_new <= 0.5) && (pcode > 208);
        bool on = prev_dark ? (effBgL <= 0.21) : (effBgL < 0.14);
        target = on ? 1.0 : 0.0;
        latch = on ? ((255.0 - q) / 255.0) : ((160.0 + q) / 255.0);
      } else {
        target = (1.0 - smoothstep(0.06, 0.34, effBgL)) * (1.0 - extra);
        latch = q / 255.0;
      }
    }
    float nextT;
    if (is_new > 0.5 || dt >= 1.0 || slot_tint_a >= 0.88) nextT = target;
    else if (dt <= 0.0) nextT = prevT;
    else {
      nextT = mix(prevT, target, 1.0 - exp(-dt / 0.070));
      if (abs(nextT - target) < 0.003) nextT = target;
    }
    float outBgL = bgL;
    if (is_dark > 0.5) {
      outBgL = max(bgL, mx1);
      if (outBgL < 0.08 && u_uvc.z > u_uvc.x && u_uvc.w > u_uvc.y) {
        ivec2 psz = textureSize(u_peak, 0);
        if (psz.x >= 32 && sid < psz.y) {
          for (int lx = 0; lx < 32; lx++) {
            float y = texelFetch(u_peak, ivec2(lx, sid), 0).r;
            if (y > outBgL) {
              outBgL = y;
              if (outBgL >= 0.08) break;
            }
          }
        }
      }
    }
    o = vec4(mb_pack16(nextT), latch, clamp(outBgL, 0.0, 1.0));
  }`,up=`#version 300 es
  precision highp float;
  precision highp int;
  uniform highp sampler2D u_bd;
  uniform highp sampler2D u_prev;
  uniform vec4 u_map;
  uniform vec4 u_uvc;
  uniform vec4 u_box;
  uniform vec4 u_ink;
  uniform vec4 u_param;
  out vec4 o;
  vec3 backdrop(vec2 p) {
    return textureLod(u_bd, clamp(p * u_map.xy + u_map.zw, u_uvc.xy, u_uvc.zw), 0.0).rgb;
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  ${sp}
  void main() {
    vec3 r = mb_backdrop_wcag_range(u_box.xy, max(u_box.zw, vec2(1.0)));
    vec3 ink = mb_bare_ink_pick(u_ink.rgb, r);
    float yi = mb_wcag_luma(ink);
    float cr = yi < r.x ? (r.y + 0.05) / (yi + 0.05) : (yi + 0.05) / (r.z + 0.05);
    vec2 want = vec2(1.0 - smoothstep(2.0, 4.5, cr), luma(ink) < 0.5 ? 1.0 : 0.0);
    vec4 prev = texelFetch(u_prev, ivec2(int(u_param.z + 0.5), 0), 0);
    float k = (u_param.x > 0.5 || prev.a < 0.5) ? 1.0 : (u_param.y <= 0.0 ? 0.0 : 1.0 - exp(-u_param.y / u_param.w));
    vec2 now = mix(prev.rg, want, k);
    // (kept in 8 bits: a step under half of one is lost, so within three of where it goes it is there;
    // b carries exact convergence so async readback never stops early on short dt or high refresh rates)
    if (abs(now.x - want.x) < 0.013) now.x = want.x;
    if (abs(now.y - want.y) < 0.013) now.y = want.y;
    o = vec4(now, (now.x == want.x && now.y == want.y) ? 1.0 : 0.0, 1.0);
  }`;function Ac(e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}function It(e,t,r){const n=Ac(a.FRAGMENT_SHADER,t),i=a.createProgram();return a.attachShader(i,e),a.attachShader(i,n),a.linkProgram(i),{p:i,vs:e,fs:n,label:r}}function zi(e){const{p:t,vs:r,fs:n,label:i}=e;try{if(a.getProgramParameter(t,a.LINK_STATUS))return t;if(a.isContextLost&&a.isContextLost())return a.deleteProgram(t),null;const o=a.getProgramInfoLog(t)||"",l=r&&!a.getShaderParameter(r,a.COMPILE_STATUS)?"VS: "+a.getShaderInfoLog(r)+`
`:"";if(l&&$r){for(const[f,u]of $r)if(u===r){$r.delete(f),a.deleteShader(u);break}}const s=n&&!a.getShaderParameter(n,a.COMPILE_STATUS)?"FS: "+a.getShaderInfoLog(n)+`
`:"";throw a.deleteProgram(t),new Error(`${i}: ${l}${s}${o||"link failed"}`)}finally{e.done=!0,n&&a.deleteShader(n)}}function Lr(e,t=a){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function I1(){if(Uo(),hs(),a&&!(a.isContextLost&&a.isContextLost())){for(const e of wt)Lr(e,a);for(const e of en)Lr(e,a);for(const e of[Jr,Zr,_r,gr])Lr(e,a);ee&&ee.pending&&(Lr(ee.pending,a),ee.pending=null),_s(ti,a)}wt=new Array(Ln).fill(null),en=new Array(jr+1).fill(null),Jr=null,Zr=null,_r=null,gr=null,Mt=[];for(let e=0;e<J.length;e++){const t=J[e];if(!(!t||t.closed||t.wid===Q)){if(Mc(t.prewarmTimer,t.prewarmIsIdle),Sc(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Lr(r,t.gl);for(const r of t.pendingPostProgs||[])Lr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Lr(r,t.gl);t.veil&&t.veil.pending&&(Lr(t.veil.pending,t.gl),t.veil.pending=null),_s(t.pendingFences,t.gl),kc(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(Ln).fill(null),t.pendingPostProgs=new Array(jr+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function Mc(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function kc(e=tn,t=a){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===tn&&(tn=null)}}function Uo(){Mc(ra,$a),ra=0,$a=!1,Te&&Te.drawFence&&Io(Te.drawFence,!0),Te=null,ke=null,Ut=0,na=!1,ja=!1,kc(tn,a)}function Sc(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function hs(){Sc(rr,Q===0?null:J[Q]?.win),rr=0}function _s(e,t=a){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function R0(){lr=null,Mr++,Q===0&&(Ht(Pe),Pe=void 0),$r=null,Uo(),hs(),_s(ti,a),qt=0,Ui=0,aa=!1,Xt=!1,rn=-1,ei=0,Mt=[],wt=new Array(Ln).fill(null),en=new Array(jr+1).fill(null),Jr=null,Zr=null,_r=null,gr=null}const qi=e=>e>=0&&e<=11||e===16,A0=e=>e===$l||e===Ha||e===Ql;function Lc(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return $l;const r=c[e+11];return r>.106?Ha:r<=.104?Ql:$l}const dp=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:Ha},{type:"kind",idx:Ql},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],pp=[11,8,6,Ql,Ha,"post5","post6","ad","peak",5],mp=e=>{const t=pp.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?pp.length:t},M0=dp.slice().sort((e,t)=>mp(e)-mp(t)),hp=3,B1=4,O1=8,G1=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,ii=80,k0=12,S0=8,z1=48,Xi=12,_p=200,gp=20,xp=100,q1=2e4,Dc=5e3,vp=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,X1=400,W1="invar-cold-first-draw",K1=[0,1,2,3,4,5,6,7,8,9,10,11,16,$l,Ha,Ql,Rr],H1=N1.slice(16);function sa(){return ko||(ko=Ac(a.VERTEX_SHADER,U1)),ko}function V1(e){const t=D1(e);return t===null?Dn:($r||($r=new Map),$r.has(t)||$r.set(t,Ac(a.VERTEX_SHADER,F1(t))),$r.get(t))}function L0(e){const t=e>Va?dc[e-Va-1]:e===r0?1:e===Va?16:e===Rr?-1:e,r=e>Rr,n=P1(t,r,Q===0&&!!Pe),i=It(V1(t),n,"kind "+t+(r?" short clip":""));return i.idx=e,i.kind=t,i}function D0(e){const t=It(sa(),`#version 300 es
#define POST_MODE ${e}
`+H1,"post "+e);return t.postMode=e,t}function Y1(e){const t=zi(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=a.getUniformLocation(t,n);return Vt(t),it=t,r.u_atlas&&a.uniform1i(r.u_atlas,0),r.u_img&&a.uniform1i(r.u_img,1),r.u_img_mips&&a.uniform1i(r.u_img_mips,1),r.u_bd&&a.uniform1i(r.u_bd,2),r.u_ad&&a.uniform1i(r.u_ad,4),r.u_veil&&a.uniform1i(r.u_veil,5),{p:t,u:r,gen:vt-1,adCurSent:-1}}function j1(e){const t=zi(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=a.getUniformLocation(t,n);return Vt(t),it=t,r.u_src&&a.uniform1i(r.u_src,0),r.u_lv1&&a.uniform1i(r.u_lv1,1),r.u_lv2&&a.uniform1i(r.u_lv2,2),r.u_lv3&&a.uniform1i(r.u_lv3,3),{p:t,u:r}}const F0=e=>e>=0&&(qi(e)||A0(e))?e:Rr;function Fc(e,t=!1){let r=_t[e];if(r)return r;const n=wt[e]||L0(e);return wt[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=Y1(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,wt[e]=n):r&&(_t[e]=r),r}function P0(e){let t=ea[e];if(t)return t;const r=en[e]||D0(e);return en[e]=null,t=j1(r),t&&(ea[e]=t),t}function bp(){if(Ya)return!0;const e=Jr||It(Dn,w0,"flat");Jr=null;const t=zi(e);return t?(Ya=t,Jl=a.getUniformLocation(t,"u_vp"),!0):!1}function wp(){if(Zn)return!0;const e=Zr||It(Dn,y0,"rect");Zr=null;const t=zi(e);return t?(Zn=t,Zl=a.getUniformLocation(t,"u_vp"),es=a.getUniformLocation(t,"u_scale"),ts=a.getUniformLocation(t,"u_top"),rs=a.getUniformLocation(t,"u_blur_layer"),!0):!1}function yp(){if(In)return!0;const e=_r||It(sa(),T0,"adaptive");_r=null;const t=zi(e);if(!t)return!1;In=t,Pr={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Pr[r]=a.getUniformLocation(t,r);return!0}function Ep(){if(Bn)return!0;const e=gr||It(sa(),E0,"ad_peak");gr=null;const t=zi(e);if(!t)return!1;Bn=t,ha={};for(const r of["u_bd","u_map","u_uvc","u_box"])ha[r]=a.getUniformLocation(t,r);return!0}function $1(e,t,r,n){if(t!==6||n)return 0;const i=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let o=Math.min(Math.max((c[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((i-.08)/.08,0),1);s=s*s*(3-2*s);let f=Math.min(Math.max((c[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(c[e+2],c[e+3]);let h=Math.min(Math.max((p-16)/12,0),1);h=h*h*(3-2*h);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*h*o*Math.max(l,s*f)}function No(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const i=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(i*i-o,0))}}function C0(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const i=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(i*1.35,n*.1015625))}return Math.pow(n,t/r)}function Pc(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function Q1(e,t,r){if(t<=0)return r;if(c[e+53]!==0){const n=Pc(t,c[e+53]);n>0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,c[e+17])))}if(c[e+55]!==0){const n=Pc(t,c[e+55]);n>0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,c[e+19])))}if(c[e+57]!==0){const n=Pc(t,c[e+57]);n>0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,c[e+16])))}if(c[e+59]!==0){const n=Pc(t,c[e+59]);n>0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,c[e+18])))}return r}function Tp(e,t,r){const n=t===5&&c[e+7]<0,i=t===5&&c[e+22]<-.5,o=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,s=l&&c[e+11]>.01&&o<.1?1.2:o;let f=$1(e,t,s,l),u=f>.005,d=u?14:0,p=Math.min(Math.max((s-1.5)/1.5,0),1);p=p*p*(3-2*p);const h=Math.min(f/.1,1),m=s*(1-h*(1-p))*r;let g=0;for(m>=2.4&&(g=1);g<3&&m/(1<<g+1)>=2;)g++;u&&g===0&&r>=2&&(g=1),i&&(m>=2.5&&g<2?g=2:g===0&&m>.5&&(g=1)),g>=3&&(u=!1,f=0,d=0);const y=m/(1<<g),_=g>0?.75*(1-Math.pow(.25,g))/3+1/6:0,v=Math.sqrt(Math.max(y*y-_,0));return{isContained:n,isProgressive:i,isClearLiq:l,blur:s,dualW:f,isDual:u,dualWsp:d,sp:m,k:g,sg:v}}function U0(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:F0(e)}function gs(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const i=c[e],o=c[e+1],l=c[e+2],s=c[e+3],f=c[e+60],u=c[e+61],d=c[e+62],p=c[e+63];if(!(l>0&&s>0&&f<d&&u<p&&i>=-32768&&o>=-32768&&i+l<=32768&&o+s<=32768&&f>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const h=(n?1:0)+.5/t+.125,m=i-f-h,g=o-u-h,y=d-(i+l)-h,_=p-(o+s)-h,v=1+2/t;for(let R=0;R<4;R++){const b=c[e+24+R];if(b===0)continue;const w=1.25*b;if(!(w>0&&w<=32768&&c[e+28+R]===1))return!1;const E=R===0||R===3?m:y,T=R<2?g:_;if(E>w||T>w)continue;const k=Math.max(w-E,0),S=Math.max(w-T,0);if(!(w>v&&k*k+S*S<(w-v)*(w-v)))return!1}return!0}function J1(e,t){if(To[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(fp(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function Wi(e,t,r){if(t===void 0)return e;const n=wt[e];return _t[e]||n&&(!_t[t]||r.includes(n))?e:t}function Rp(e,t){const r=t<0,n=r?-t:t;if(r?ea[n]:_t[n])return!1;const i=r?en:wt,o=i[n]||(i[n]=r?D0(n):L0(n));return e.push(o),!0}function Ap(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==Rr)}function N0(e,t){if(t&&e.some(Ap))return;const r=e.links;for(;r.length&&!(Rp(e,r.shift())&&t););r.length||(e.links=null)}function Mp(e,t,r=!1){if(e<=0)return[];if(So&&Zn&&Ya&&(!ee.pending||ee.prog))return rn=Gn,ei=t,Mt=[],Mt;if(rn===Gn&&ei===t){if(Mt.length){let w=0;for(let E=0;E<Mt.length;E++){const T=Mt[E];T&&!T.done&&(Mt[w++]=T)}Mt.length=w}return!ee.prog&&ee.pending&&!ee.pending.done&&!Mt.includes(ee.pending)&&Mt.push(ee.pending),Mt.links&&N0(Mt,r),Mt}const n=[];!ee.prog&&ee.pending&&!ee.pending.done&&n.push(ee.pending);let i=!1,o=!1,l=0,s=0,f=!1,u=!1,d=!1,p=!1;const h=w=>{w&&!w.done&&n.push(w)},m=[];let g=0;const y=(w,E=-1)=>{if(_t[w])return;const T=1<<w;l&T||(l|=T,m.push(w)),!(g&T)&&(E<0||!J1(w,E))&&(g|=T)},_=w=>{w>=0&&_t[w]||(r?(n.links||=[]).push(w):Rp(n,w))},v=w=>{if(ea[w])return;const E=1<<w;s&E||(s|=E,_(-w))},R=w=>{In||(_r||(_r=It(sa(),T0,"adaptive")),d||(d=!0,h(_r))),w&&!Bn&&(gr||(gr=It(sa(),E0,"ad_peak")),p||(p=!0,h(gr)))},b=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Pe&&Q===0);for(let w=0;w<e;w++){const E=w*P,T=Math.round(c[E+5]);if(T===12)continue;if(T===14){const S=Math.abs(c[E+7]);if(S>0){const{k:L,sg:D}=No(S*t,3,!1);L>=1&&v(1),D>.3&&v(2)}continue}const k=c[E+20]|0;if(T===8){y(8);const S=c[E+7]*t;if(S>.25){const{k:D,sg:U}=No(S,2,!0);D>=1&&v(1),U>.3&&v(2)}const L=ou(w,e);for(let D=w+1;D<=w+L;D++){const U=Math.round(c[D*P+5]);U===5||U===6||U===8||U===9||U===12||U===14||U===15||(c[D*P+20]|0)<0||y(qi(U)?U:Rr)}w+=L}else if(T===15)y(4);else if(k<0){if(T===6?y(Lc(E),E):y(F0(T)),T===5||T===6){const S=Tp(E,T,t);if(S.isDual){v(1);const L=(S.dualWsp>0?S.dualWsp:14)*t/8,D=.75*(1-1/64)/3+1/6,U=Math.sqrt(Math.max(L*L-D,0));S.k===1&&U>=Ms&&b&&v(8),U>.3&&v(6),S.sg>(S.k>0?.55:.3)&&v(2),v(5)}else if(S.isProgressive){(c[E+4]!==0||c[E+24]>0||c[E+25]>0||c[E+26]>0||c[E+27]>0||c[E+44]>0||c[E+45]>0||c[E+46]>0||c[E+47]>0)&&v(3);let L=0;for(let D=1;D<=S.k;D++){v(1);const U=C0(S.sp,D,S.k),j=L+.75*(1<<2*D-2),K=Math.max(U*U-j,0),W=Math.sqrt(K)/(1<<D);W>.3&&(b&&W<=Y0&&v(7),(!b||W>j0)&&v(2)),L=Math.max(j,U*U)}v(4)}else{const L=S.isContained&&(c[E+4]!==0||c[E+24]>0||c[E+25]>0||c[E+26]>0||c[E+27]>0||c[E+44]>0||c[E+45]>0||c[E+46]>0||c[E+47]>0);L&&v(3),S.k>=2&&!L&&S.sg>.3&&(S.k>=3||S.sg>=Ms)&&b?(v(8),S.k>=3&&v(1)):S.k>=1&&v(1),S.sg>.3&&v(2)}if(sr>0&&T===6&&c[E+14]<-.5&&!(c[E+7]<=.1&&c[E+11]<.12)){const L=.2126*c[E+8]+.7152*c[E+9]+.0722*c[E+10];R(c[E+11]>=.05&&L<.35)}}}else if(T===6)y(Rr);else if(k===0&&T===0&&Bs(w))!Zn&&!f&&(f=!0,Zr||(Zr=It(Dn,y0,"rect")),h(Zr));else{const S=k===0?U0(T,E):F0(T);k===0&&S===16&&gs(E,t)?i=!0:k===0&&S===1&&gs(E,t)?o=!0:y(S,k===0&&S!==Ha?E:-1),k===0&&T===0&&!Ya&&!u&&(u=!0,Jr||(Jr=It(Dn,w0,"flat")),h(Jr))}}for(const w of m)_(g&1<<w?w:Wi(w,To[w],n));if(i&&!(l&65536)&&_(Wi(16,Va,n)),o&&!(l&2)&&_(Wi(1,r0,n)),n.links&&N0(n,!0),!So){let w=!In||!Bn;if(!w){for(const E of K1)if(!_t[E]){w=!0;break}}if(!w){for(let E=1;E<=jr;E++)if(!ea[E]){w=!0;break}}w||(So=!0)}return rn=Gn,ei=t,Mt=n,n}const kp=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),ln=()=>kp(as),Cc=()=>!!(a&&typeof a.fenceSync=="function"&&typeof a.getSyncParameter=="function"&&a.SYNC_GPU_COMMANDS_COMPLETE===37143&&a.SYNC_STATUS===37140&&a.UNSIGNALED===37144&&a.SIGNALED===37145);function I0(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return a.flush(),ti.push(e),e}catch{}return Io(e,!0),e}function Io(e,t){if(e.sync){try{a.deleteSync(e.sync)}catch{}e.sync=null;const r=ti.indexOf(e);r>=0&&ti.splice(r,1)}e.signaled=!0,e.failed=t}function B0(e){if(!e||e.signaled)return!0;let t;try{t=a.getSyncParameter(e.sync,a.SYNC_STATUS)}catch{}return t===a.UNSIGNALED?!1:(Io(e,t!==a.SIGNALED),!0)}function Sp(e){if(ln()||!Cc()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const i=e[n];i&&!i.done&&!i.fence&&(t||(t=[]),t.push(i))}if(!t)return;const r=I0();for(let n=0;n<t.length;n++)t[n].fence=r}function Lp(e){return!e||e.done?!0:ln()?!!a.getProgramParameter(e.p,as.COMPLETION_STATUS_KHR):B0(e.fence)}function Z1(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?Fc(r.idx):r.postMode!==void 0?P0(r.postMode):r.label==="rect"?wp():r.label==="flat"?bp():r.label==="adaptive"?yp():r.label==="ad_peak"?Ep():r.label==="veil"&&Zp())}}function Dp(){return!!((ln()||Cc()&&typeof requestIdleCallback=="function")&&ct<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function Fp(e){return e===0&&ke.nonKhrEligible&&ke.items===M0&&!Pe}function O0(){return!!((ln()||Cc())&&ct<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!ba&&Mn===null)}function Pp(){return!ln()&&Cc()&&O0()&&typeof a.flush=="function"&&typeof a.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!a.isContextLost()}function Cp(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function eg(){if(!Pp())return null;try{const e=x.renderInfo();if(typeof e=="string"&&vp.test(e))return Cp();Q===0&&ke&&typeof e=="string"&&G1.test(e)&&(ke.nonKhrEligible=!0)}catch{}return null}function Bo(){return document.hidden||p0||m0||window.closed}function Ht(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function tg(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,Ht(e))};try{const i=globalThis.navigator?.locks;return i?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},Dc),i.request(W1,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(Bo()||t.done||Vr()?.isContextLost()){Ht(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,Dc)}catch{return n()}return new Promise(s=>{r.release=s})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function rg(e,t){const r=e.find(Ap);if(!r)return!1;if(!tg(t,r))return!0;const n=r.postMode!==void 0,i=!n&&!r.prepared&&(A0(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?P0(r.postMode):Fc(r.idx,i);if(a.isContextLost())return!1;try{if(o&&ta&&Mo&&we&&Up(r,o,n,i)&&!a.isContextLost()){const l=I0();if(!l.failed)return l.draw=!0,l.vertexOnly=i,t.fence=l,t.started=performance.now(),!0}}catch{}return Pe=null,!1}finally{t.fence||Ht(t)}}function Up(e,t,r,n,i=!1){let o,l=!0;try{if(a.activeTexture(a.TEXTURE0),i&&!r){if(tn||(tn=Hc(a.RGBA8,1,1,!0)),o=tn,!o)return!1;l=!1,a.bindFramebuffer(a.FRAMEBUFFER,o.fb)}else if(o=Hc(r?a.RGB10_A2:a.RGBA8,1,1,!0),!o)return!1;a.bindTexture(a.TEXTURE_2D,we),a.bindTexture(a.TEXTURE_2D_ARRAY,er);for(let u=1;u<=5;u++)a.activeTexture(a.TEXTURE0+u),a.bindTexture(a.TEXTURE_2D,we);if(a.bindVertexArray(ta),a.disable(a.SCISSOR_TEST),r){a.disable(a.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Oe({t:we,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}a.enable(a.BLEND),a.viewport(0,0,1,1);const s=new Float32Array(P);s.set([0,0,1,1,0,A0(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),it!==t.p&&(Vt(t.p),it=t.p),Vp(s);const f=t.u;a.uniform2f(f.u_vp,1,1),a.uniform1f(f.u_scale,1),a.uniform1f(f.u_top,1);try{n&&a.enable(a.RASTERIZER_DISCARD),a.drawArraysInstanced(a.TRIANGLES,0,6,1)}finally{n&&a.disable(a.RASTERIZER_DISCARD),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Qr||we)}return!0}finally{o&&l&&(a.deleteFramebuffer(o.fb),a.deleteTexture(o.t)),Ss(),a.bindTexture(a.TEXTURE_2D,null),zn()}}function xs(){return Xt=!0,Ze=!0,Np(Q,Mr),!1}function Np(e,t){if(H||rr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:i=>J[e]&&!J[e].closed&&typeof J[e].win.requestAnimationFrame=="function"?J[e].win.requestAnimationFrame(i):0;if(!r)return;const n=r(()=>{Re(e,()=>{if(!(H||Mr!==t||rr!==n)){if(rr=0,!a||!Ur||a.isContextLost&&a.isContextLost()){e===0&&Ht(Pe),qt=0,Ui=0,aa=!1;return}Xu(!0)&&q0()}})});rr=n}function St(e,t,r){if(ra)return;const n=i=>{Re(e,()=>{Mr===t&&(ra=0,$a=!1,ng(e,t,i))})};r>0?typeof setTimeout=="function"&&($a=!1,ra=setTimeout(n,r)):typeof requestIdleCallback=="function"?($a=!0,ra=requestIdleCallback(n,{timeout:z1})):typeof setTimeout=="function"&&($a=!1,ra=setTimeout(n,Xi))}function sn(){ke&&(ke.nonKhrEligible=!1),Te&&Te.drawFence&&Io(Te.drawFence,!0),Te=null,Ut=0,kc(tn,a)}function G0(){for(const e of dc)if(_t[To[e]]&&!_t[e]&&!wt[e])return e;return-1}function z0(e,t){return ke.cursor<t||e&&G0()>=0}function Uc(){kc(tn,a),ja=!1}function ng(e,t,r){if(H||!a||!ke||Mr!==t||!Dp()||a.isContextLost&&a.isContextLost()){Uo();return}const n=!ln();if(n){if(!Fp(e)){sn();return}if(rr||Xt){ja=!1;return}}else if(rr){St(e,t,S0);return}const i=n?Math.min(ke.items.length,hp):ke.items.length;if(Te&&Te.phase!=="draw"){if(Te.phase==="drawWait"){const d=Te.drawFence;let p=!1;try{p=B0(d)}catch{sn(),Uo();return}if(!d||d.failed){sn();return}if(!p){if(++Ut>=xp){sn();return}St(e,t,Ut>=gp?_p:Xi);return}Te=null,Ut=0,z0(n,i)?(na=typeof requestIdleCallback=="function",St(e,t,k0)):Uc();return}const u=Te.type==="kind"?wt[Te.idx]:Te.type==="post"?en[Te.mode]:Te.peak?gr:_r;if(u&&u===Te.pend&&!u.done){let d=!1;try{d=Lp(u)}catch{sn(),Uo();return}if(n&&(!u.fence||u.fence.failed)){sn();return}if(!d){if(++Ut>=xp){n&&sn();return}St(e,t,Ut>=gp?_p:Xi);return}if(n&&Te.type==="kind"&&!_t[Te.idx]){Te.phase="draw",Ut=0,na=typeof requestIdleCallback=="function",St(e,t,0);return}}else if(n&&Te.pend?.fence?.failed){sn();return}Te=null,Ut=0,z0(n,i)?(na=typeof requestIdleCallback=="function",St(e,t,k0)):n&&Uc();return}if(na&&(na=!1,typeof requestIdleCallback=="function")){St(e,t,0);return}const o=u=>{if((ke.retries=(ke.retries||0)+1)>=O1){ja=!1,ke.retries=0;return}St(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){St(e,t,0);return}if(Bo()||r.didTimeout||r.timeRemaining()<B1){o(ii);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!ke.checked){try{if(vp.test(x.renderInfo()))return}catch{return}ke.checked=!0}if(At.size||l<ke.wheelUntil){n?o(ii):St(e,t,ii);return}const s=l-is;if(n&&s<ii){o(Math.ceil(ii-Math.max(0,s)));return}if(!n&&s>0&&s<S0){St(e,t,Math.ceil(S0-s));return}if(n&&Te&&Te.phase==="draw"){if(ba){o(ii);return}const{idx:u,pend:d}=Te;if(_t[u]||!wt[u]||wt[u]!==d){Te=null,Ut=0,z0(n,i)?(na=typeof requestIdleCallback=="function",St(e,t,k0)):Uc();return}try{const p=Fc(u);if(!a||a.isContextLost()){sn();return}if(p&&ta&&Mo&&we&&Up(d,p,!1,!1,!0)&&!a.isContextLost()){const h=I0();if(!h.failed&&h.sync){Te.phase="drawWait",Te.drawFence=h,Ut=0,ke.retries=0,St(e,t,Xi);return}}}catch{}sn();return}const f=()=>{if(!n&&typeof a.flush=="function")try{a.flush()}catch{}};for(;;){const u=ke.cursor<i?-1:n?G0():-1;if(ke.cursor>=i&&u<0)break;const d=u>=0?{type:"kind",idx:u}:ke.items[ke.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!_t[Va]||_t[0]||wt[0]||_t[16]||wt[16])&&(p=0),_t[p]||wt[p])continue;const h=L0(p);if(wt[p]=h,n){if(Sp([h]),!h.fence||h.fence.failed||!h.fence.sync){sn();return}ke.retries=0}else f();Te={type:"kind",idx:p,pend:h},Ut=0,St(e,t,Xi);return}else if(d.type==="post"){if(ea[d.mode]||en[d.mode])continue;const p=D0(d.mode);en[d.mode]=p,f(),Te={type:"post",mode:d.mode,pend:p},Ut=0,St(e,t,Xi);return}else{if(d.peak?Bn||gr:In||_r)continue;const p=d.peak?gr=It(sa(),E0,"ad_peak"):_r=It(sa(),T0,"adaptive");f(),Te={type:"ad",peak:d.peak,pend:p},Ut=0,St(e,t,Xi);return}}n&&Uc()}function q0(){H||!Ni||!ke||ja||!Dp()||!ln()&&(!Fp(Q)||rr||Xt||ke.cursor>=hp&&!Te&&G0()<0)||(ja=!0,St(Q,Mr,ii))}let cn=null;function X0(e){cn&&cn.u.u_img_mips&&a.uniform1i(cn.u.u_img_mips,e>0?e:1)}function vs(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function Nc(){return Ne&&ze&&Me&&ze===Me[0].fb?Z[1]:0}function Ip(){return ze!=null&&(or.includes(ze)||Me&&ze===Me[0].fb)?1:0}function Oo(e){const t=Fc(e);if(!t)return;cn=t;const r=t.gen!==vt,n=!!t.u.u_ad_cur&&t.adCurSent!==Nr;if(it===t.p&&!r&&!n)return;if(it!==t.p&&(it=t.p,Vt(t.p)),!r){n&&(t.adCurSent=Nr,a.uniform1i(t.u.u_ad_cur,Nr));return}t.gen=vt;const i=t.u,o=nn(),l=an(),s=Pn();if(i.u_vp&&a.uniform2f(i.u_vp,li>0?li:o/s,si>0?si:l/s),i.u_origin&&a.uniform2f(i.u_origin,Ki,Hi),i.u_scale&&a.uniform1f(i.u_scale,s),i.u_blur_layer&&a.uniform1i(i.u_blur_layer,Ip()),i.u_gamut){const f=We?1:0;a.uniform1f(i.u_gamut,f),t.gamutSent=f}i.u_top&&a.uniform1f(i.u_top,ci>0?ci:l-Nc()),i.u_map&&a.uniform4fv(i.u_map,yt),i.u_uvc&&a.uniform4fv(i.u_uvc,nt),i.u_gb&&a.uniform4fv(i.u_gb,Ts),i.u_shape&&a.uniform4fv(i.u_shape,K0),i.u_rad&&a.uniform4fv(i.u_rad,H0),i.u_n&&a.uniform1i(i.u_n,Rs),i.u_through&&a.uniform1f(i.u_through,As),i.u_glight&&a.uniform2f(i.u_glight,Math.cos(Ir),Math.sin(Ir)),i.u_ad_box&&a.uniform4fv(i.u_ad_box,On),i.u_ad_n&&a.uniform1i(i.u_ad_n,$o),i.u_ad_cur&&(t.adCurSent=Nr,a.uniform1i(i.u_ad_cur,Nr))}let W0=0;function Bp(){W0||typeof setTimeout!="function"||(W0=setTimeout(()=>{W0=0,gd()},o_))}function Ic(e,t){ka(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let i=0;i<8&&!n;i++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),ka(e),Bp(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function oi(){if(a=$.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!a)throw new Error("WebGL2 is required to run this application.");R0(),as=a.getExtension("KHR_parallel_shader_compile"),ke={items:dp,cursor:0,checked:!1,wheelUntil:0},i0=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS)|0||256,_e=null,Je=null,lt=!1,cr=!1,_t=new Array(Ln).fill(null),ea=new Array(jr+1).fill(null),So=!1,Ya=null,Jl=null,Ls=-1,Ds=-1,Zn=null,Zl=es=ts=rs=null,In=null,Bn=null,ko=null,a0=null,cn=null,h0={},Pr={},ha={},Dn=Ac(a.VERTEX_SHADER,ip),Zr=It(Dn,y0,"rect"),Jr=It(Dn,w0,"flat"),ee=zc(),vt++,it=null,Jo(),ns=null,ua=a.getParameter(a.MAX_TEXTURE_SIZE)|0||2048,ta=a.createVertexArray(),a.bindVertexArray(ta),pc=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,pc),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,12,0),a.vertexAttribDivisor(0,0),Qr=null,Ao=0,Mo=Wp(16,1),a.activeTexture(a.TEXTURE0),er=Ic(a,tr),we=a.createTexture(),a.bindTexture(a.TEXTURE_2D,we),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,1,1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),ki=!1,Mi=!1,We=0,go()}let ae=null,ca=0,fa=0,rt=null,ft=null,fn=0,un=0,Ki=0,Hi=0,li=0,si=0,ci=0;const Bc=4,Op=8,ag=64;function ig(e,t){const r=Math.min(t-1,e+Op+1);for(let n=e+1;n<=r;n++){const i=Math.round(c[n*P+5]);if(i===15)return n>e+1;if(i!==0||c[n*P+20]!==0)return!1}return!1}function Gp(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<P;t++)if(c[e+t]!==0)return!1;return!0}function zp(e,t,r=!1){const n=Math.min(t-1,e+(r?ag:Op)+1);for(let i=e+1;i<=n;i++){const o=i*P,l=Math.round(c[o+5]);if(l===15){if(r){for(let f=40;f<60;f++)if(c[o+f]!==0)return-1}return i}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||c[o+20]!==0)return-1}return-1}let Dr=[null,null,null,null],or=[null,null,null,null],bs=0,ws=0,Me=null,dn=0,pn=0,lr=null;function qp(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*P;if(c[n+5]!==0&&c[n+5]!==2||c[n+23]!==0||c[n+32]!==0||c[n+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*P*4,(t-e-1)*P)}function Xp(e,t,r,n,i){const o=r/i,l=n/i,s=Math.fround(i);if(e.length!==t.length||t.length%P!==0)return!1;const f=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const h=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=f[p+60]!==0||f[p+61]!==0||f[p+62]!==0||f[p+63]!==0,g=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,y=f[p+44]!==0||f[p+45]!==0||f[p+46]!==0||f[p+47]!==0;if(h!==m||g!==y)return!1;for(let _=0;_<P;_++){const v=f[p+_],R=u[p+_];if(Number.isNaN(v)||Number.isNaN(R))return!1;if(_===0){if(!(Math.abs(R-(v+o))<=d))return!1}else if(_===1){if(!(Math.abs(R-(v+l))<=d))return!1}else if(_>=16&&_<=19){const b=_&1?l:o;if(Math.abs(v)>=1e8){if(t[p+_]!==e[p+_])return!1}else{if(!(Math.abs(R-(v+b))<=d))return!1;const w=_&1?n:r,E=v*i,T=R*i,k=_<18,S=k?Math.ceil:Math.floor;if(S(T-.5)-S(E-.5)!==w)return!1;const L=Math.round(E-.5);if(Math.abs(E-(L+.5))<.001||Math.abs(T-(Math.floor(T)+.5))<.001)for(let D=-1;D<=1;D++){const U=Math.fround((L+D+.5)/s),j=Math.fround((L+w+D+.5)/s);if((k?U>=v:U<=v)!=(k?j>=R:j<=R))return!1}}}else if(_>=40&&_<=43){const b=_&1?l:o;if(g){if(Math.abs(v)>=1e8){if(t[p+_]!==e[p+_])return!1}else if(!(Math.abs(R-(v+b))<=d))return!1}else if(t[p+_]!==e[p+_]&&!(Math.abs(R-(v+b))<=d))return!1}else if(_>=60&&_<=63){if(h){const b=_&1?l:o;if(Math.abs(v)>=1e8){if(t[p+_]!==e[p+_])return!1}else if(!(Math.abs(R-(v+b))<=d))return!1}}else if(_===33||_===34){const b=_===33?o:l;if(t[p+_]!==e[p+_]&&!(Math.abs(R-(v+b))<=d))return!1}else if(_===52||_===54||_===56||_===58){const b=_===56||_===58?o:l;if(u[p+_+1]!==0||f[p+_+1]!==0){if(!(Math.abs(R-(v+b))<=d))return!1}else if(t[p+_]!==e[p+_])return!1}else if(t[p+_]!==e[p+_])return!1}}return!0}function og(e,t,r,n){const i=lr;if(!i||i.gamutP3!==(We?1:0)||i.tw!==t||i.th!==r||i.sc!==n||i.sigma!==e.sigma||i.w!==e.w||i.h!==e.h||i.blPyW!==dn||i.blPyH!==pn||!Me?.[i.k]?.t||i.k!==No(e.sigma*n,3,!1).k||i.bits.length!==e.bits.length)return!1;if(i.px0===e.px0&&i.py0===e.py0&&i.pb0===e.pb0){for(let f=0;f<i.bits.length;f++)if(i.bits[f]!==e.bits[f])return!1;return!Wc()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const o=e.px0-i.px0,l=e.py0-i.py0;return e.pb0-i.pb0!==-l?!1:Xp(i.bits,e.bits,o,l,n)&&!Wc()}let ua=2048;function Wp(e,t){const r=a.createTexture();return a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),r}const Kp=new WeakMap;function Vt(e){a.useProgram(e),ns=e}function Hp(e){const t=ns;if(!t)return;let r=Kp.get(t);if(!r){const n=a.getUniformLocation(t,"u_inst");n&&a.uniform1i(n,6),r={loc:a.getUniformLocation(t,"u_base_inst"),sent:-1},Kp.set(t,r)}r.loc&&r.sent!==e&&(a.uniform1i(r.loc,e),r.sent=e)}function Vp(e){a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Mo),a.texSubImage2D(a.TEXTURE_2D,0,0,0,16,1,a.RGBA,a.FLOAT,e,0),Hp(0)}const Ke=new Float32Array(P);function Oc(e,t){if(!(Me&&dn>=e&&pn>=t)){if(lr=null,Me&&a)for(const r of Me)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);dn=Math.min(Math.max(nn(),e),Math.ceil(Math.max(e,dn)/256)*256),pn=Math.min(Math.max(an(),t),Math.ceil(Math.max(t,pn)/256)*256),Me=[];for(let r=0;r<4;r++)Me.push(mn(a.RGBA8,dn+(1<<r)-1>>r,pn+(1<<r)-1>>r));Me.push(mn(a.RGBA8,dn,pn));for(let r=1;r<4;r++)Me.push(mn(a.RGBA8,Me[r].w,Me[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function lg(e){return e>0?Me[4+e]:Me[4]}function sg(e,t,r){if(bs!==t||ws!==r){if(a)for(let n=0;n<Bc;n++)Dr[n]&&(a.deleteTexture(Dr[n]),Dr[n]=null),or[n]&&(a.deleteFramebuffer(or[n]),or[n]=null);else Dr=[null,null,null,null],or=[null,null,null,null];bs=t,ws=r}if(!Dr[e]){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),Dr[e]=n,or[e]=i}}let ut=n0(),Go=0,Fr=new Int32Array(256),gt=new Int32Array(64);const da=[0,0,0,0];let pa=0,ma=0,zo=0;const Yp=new Float32Array(32),jp=new Float32Array(32),cg=new Float32Array(36),ys=new Float32Array(36);let Es=0;const yt=new Float32Array(4),nt=new Float32Array(4),Ts=new Float32Array(4),K0=new Float32Array(32),H0=new Float32Array(32);let Rs=0,As=0;function mn(e,t,r){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{t:n,fb:i,w:Math.max(1,t),h:Math.max(1,r),format:e}}const V0=180,Ms=1.5,Y0=3.5,$p=32768,j0=1.45,dt=16,Gc=32,fg=.42,ug=64,Nn=32,Qp=.09,Jp=.5;function $0(){const e=[];for(let t=0;t<dt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let In=null,Pr={},Bn=null,ha={},_a=[null,null],ga=[null,null],xa=null,Vi=null,Yi=0,Ue=$0(),qo=0,Cr=0,va=!1,fi=0,Xo=0,sr=1,Wo=0,Ko=!1,Ho=!1;function zc(){const e=[];for(let t=0;t<Nn;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ee=zc();function dg(){for(const e of ee.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function pg(){if(!ee.tex[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Nn,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),ee.tex[e]=t,ee.fb[e]=r}ee.cur=0}}function Zp(){if(ee.prog)return;const e=ee.pending;ee.pending=null;const t=zi(e||It(sa(),up,"veil"));if(t){ee.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ee.U[r]=a.getUniformLocation(t,r)}}function Q0(e,t){if(sr<0)return;if(sr===0){for(let n=0;n<e;n++){const i=n*P;if(c[i+23]>=0)continue;const o=Math.round(c[i+5]);if(o!==2&&o!==7||!(c[i+6]>0))continue;const l=ee.slots.findIndex(s=>s.who===c[i+6]);l>=0&&(c[i+6]=-(l+1),Dt=-1)}return}let r=!1;for(let n=0;n<e;n++){const i=n*P;if(c[i+23]>=0)continue;const o=Math.round(c[i+5]);if(o!==2&&o!==7||c[i+6]===0)continue;if(c[i+6]<0){const f=Math.round(-c[i+6])-1;f>=0&&f<Nn&&(ee.slots[f].seen=t);continue}r=!0;const l=c[i+6];let s=ee.slots.findIndex(f=>f.who===l);if(s<0){let f=1/0;for(let u=0;u<Nn;u++){const d=ee.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<f&&(f=d.seen,s=u)}if(s<0)continue;Object.assign(ee.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ee.slots[s].seen=t,c[i+6]=-(s+1),Dt=-1}r&&!ot()&&(!ee.prog&&!ee.pending&&(ee.pending=It(sa(),up,"veil")),pg())}function mg(e,t,r,n,i,o,l=null){if(sr<=0||!rt||!ee.tex[0])return;const s=c[e*P+20];let f=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,h=Math.round(c[p+5]);if((h===5||h===6)&&c[p+20]<0&&c[p+20]!==s){if(!l)break;u=!0;continue}if(h!==7||c[p+23]>=0||c[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(s|0):m<0)continue;const g=Math.round(-c[p+6])-1;if(g<0||g>=Nn)continue;const y=ee.slots[g];if(y.updated===o)continue;if(!f){if(!ee.prog&&(Zp(),!ee.prog))return;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,ee.fb[ee.cur]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ee.fb[1-ee.cur]),a.blitFramebuffer(0,0,Nn,1,0,0,Nn,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ee.fb[1-ee.cur]),a.viewport(0,0,Nn,1),a.enable(a.SCISSOR_TEST),Vt(ee.prog),it=ee.prog,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,rt),a.uniform1i(ee.U.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]),a.uniform1i(ee.U.u_prev,1),a.uniform4fv(ee.U.u_map,yt),a.uniform4fv(ee.U.u_uvc,nt),f=!0}const[_,v,R,b]=Ro(c,p);a.scissor(g,0,1,1),a.uniform4f(ee.U.u_box,_,v,R,b),a.uniform4f(ee.U.u_ink,c[p+8],c[p+9],c[p+10],1),a.uniform4f(ee.U.u_param,y.isNew?1:0,i,g,Qp),a.drawArrays(a.TRIANGLES,0,3),y.isNew?y.settleLeft=0:n?y.settleLeft=Jp:y.settleLeft=Math.max(y.settleLeft-i,0),y.isNew=!1,y.updated=o,y.cx=_,y.cy=v,y.hx=R,y.hy=b}return f&&(ee.cur=1-ee.cur),f}function hg(e,t){let r=!1;for(let n=0;n<Nn;n++){const i=ee.slots[n];if(i.who!==0){if(e&&i.seen!==t){Object.assign(i,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}i.settleLeft>0&&(r=!0)}}return r}let ui=0,Vo=0,Yo=0,jo=0,Ur=!1;const On=new Float32Array(dt*4);let $o=0,Nr=0,Qo=0,di=!1;function _g(){for(let e=0;e<dt;e++){const t=Ue[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}qo=0,va=!1,$o=0,Nr=0}function gg(){if(!_a[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,dt,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),_a[e]=t,ga[e]=r}Yi=0}}function xg(){if(xa)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_2D,e),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Gc,dt),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const t=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,t),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),xa=e,Vi=t}function J0(){if(sr<0){$o=0;return}let e=0;for(let t=0;t<dt;t++){const r=Ue[t];r.active?(On[t*4]=r.cx,On[t*4+1]=r.cy,On[t*4+2]=r.hx,On[t*4+3]=r.hy,e=t+1):(On[t*4]=-1e9,On[t*4+1]=-1e9,On[t*4+2]=-1e9,On[t*4+3]=-1e9)}$o=e}function em(e,t,r,n,i,o,l,s=!1,f=null){if(sr<=0||o<0)return[];const u=e*P;if(Math.round(c[u+5])!==6)return[];const p=c[u+23]>0,h=[];if(p){const y=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!y){const v=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];h.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&v<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const y=c[u+20];for(let _=e;_<t&&h.length<dt;_++){const v=_*P;if(c[v+20]!==y||Math.round(c[v+5])!==6||c[v+23]>0)continue;const R=c[v+7]<=.1&&c[v+11]<.12;if(!(c[v+14]<-.5)||R)continue;const w=.2126*c[v+8]+.7152*c[v+9]+.0722*c[v+10];h.push({cx:c[v]+c[v+2]*.5,cy:c[v+1]+c[v+3]*.5,hx:Math.max(c[v+2]*.5,1),hy:Math.max(c[v+3]*.5,1),isDark:c[v+11]>=.05&&w<.35?c[v+11]>.42?2:1:0,isInverting:c[v+6]<0?1:0,tintA:Math.min(Math.max(c[v+11],0),1)})}}const m=r&&r.through?1:0,g=[];for(const y of h){let _=-1,v=0,R=!1;for(let T=0;T<dt;T++){const k=Ue[T];if(k.active&&k.seenSerial===l&&k.isDark>0==y.isDark>0&&Math.hypot(y.cx-k.cx,y.cy-k.cy)<=2){_=T,(k.isDark!==y.isDark||k.isInverting!==y.isInverting||Math.abs(k.tintA-y.tintA)>.002||k.through!==m)&&(k.isDark=y.isDark,k.isInverting=y.isInverting,k.tintA=y.tintA,k.through=m,R=!0);break}}if(_<0){let T=ug+.001;for(let S=0;S<dt;S++){const L=Ue[S];if(!L.active||L.seenSerial===l||L.isDark>0!=y.isDark>0)continue;const D=Math.hypot(y.cx-L.cx,y.cy-L.cy);D<=T&&(T=D,_=S)}if(_<0){for(let L=0;L<dt;L++)if(!Ue[L].active){_=L;break}if(_<0){let L=1/0;for(let D=0;D<dt;D++)Ue[D].seenSerial!==l&&Ue[D].seenSerial<L&&(L=Ue[D].seenSerial,_=D);_<0&&(_=0)}v=1;const S=Ue[_];S.active=!0,S.isDark=y.isDark,S.isInverting=y.isInverting,S.through=m,S.tintA=y.tintA,S.lastBd=null,S.settleLeft=0,S.updatedSerial=0}else(Ue[_].isDark!==y.isDark||Ue[_].isInverting!==y.isInverting||Math.abs(Ue[_].tintA-y.tintA)>.002||Ue[_].through!==m)&&(Ue[_].isDark=y.isDark,Ue[_].isInverting=y.isInverting,Ue[_].through=m,Ue[_].tintA=y.tintA,R=!0);const k=Ue[_];k.cx=y.cx,k.cy=y.cy,k.hx=y.hx,k.hy=y.hy,k.seenSerial=l}const b=Ue[_];if(!v&&!R&&b.updatedSerial===l)continue;const w=f&&b.lastKey?f!==b.lastKey:b.lastBd!==i,E=n||R||!s&&w;b.lastKey=f,(v||E||b.settleLeft>0)&&(v||b.tintA>=.88?b.settleLeft=0:E?b.settleLeft=fg:b.settleLeft=Math.max(0,b.settleLeft-o),b.lastBd=i,b.updatedSerial=l,g.push({sid:_,isNew:v,isDark:b.isDark,isInverting:b.isInverting,through:b.through,tintA:b.tintA,cx:b.cx,cy:b.cy,hx:b.hx,hy:b.hy}))}return g}function tm(e,t,r,n,i){let o=i?0:Nr;if(sr>=0&&e<t){const l=e*P;if(Math.round(c[l+5])===6){const s=c[l+23]>0,f=s?e+1:t;for(let u=e;u<f;u++){const d=u*P;if(Math.round(c[d+5])!==6||!s&&c[d+23]>0)continue;const p=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||p)continue;const h=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],m=c[d+11]>=.05&&h<.35?c[d+11]>.42?2:1:0,g=s?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,y=s?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let _=-1;for(let v=0;v<dt;v++){const R=Ue[v];if(R.active&&(sr===0||R.seenSerial===n)&&R.isDark>0==m>0&&Math.hypot(g-R.cx,y-R.cy)<=2){_=v;break}}if(_>=0){for(let v=0;v<dt;v++)o&1<<v&&Ue[v].active&&Math.hypot(g-Ue[v].cx,y-Ue[v].cy)<=2&&(o&=~(1<<v));o|=1<<_}}}}return o!==Nr?(Nr=o,!0):!1}function vg(e,t){if(!e.length||!rt||!yp())return;gg();const r=Yi,n=1-r,i=e.some(l=>l.isDark>0);a.disable(a.BLEND),a.disable(a.SCISSOR_TEST);let o=!1;if(i&&Ep()){xg(),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.bindFramebuffer(a.FRAMEBUFFER,Vi),a.viewport(0,0,Gc,dt),a.enable(a.SCISSOR_TEST),Vt(Bn),it=Bn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,rt),a.uniform1i(ha.u_bd,0),a.uniform4fv(ha.u_map,yt),a.uniform4fv(ha.u_uvc,nt);for(const l of e)l.isDark<=0||(a.scissor(0,l.sid,Gc,1),a.uniform4f(ha.u_box,l.cx,l.cy,l.hx,l.hy),a.drawArrays(a.TRIANGLES,0,3));a.disable(a.SCISSOR_TEST),o=!0}a.bindFramebuffer(a.READ_FRAMEBUFFER,ga[r]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ga[n]),a.blitFramebuffer(0,0,dt,1,0,0,dt,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ga[n]),a.viewport(0,0,dt,1),a.enable(a.SCISSOR_TEST),Vt(In),it=In,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,rt),a.uniform1i(Pr.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,_a[r]),a.uniform1i(Pr.u_prev,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,o&&xa?xa:we),a.uniform1i(Pr.u_peak,2),a.uniform4fv(Pr.u_map,yt),a.uniform4fv(Pr.u_uvc,nt);for(const l of e)a.scissor(l.sid,0,1,1),a.uniform4f(Pr.u_box,l.cx,l.cy,l.hx,l.hy),a.uniform4f(Pr.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),a.drawArrays(a.TRIANGLES,0,3);a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.activeTexture(a.TEXTURE0),Yi=n}function Z0(){if(ct>=0)return 1/60;const e=performance.now()/1e3,t=qo>0?Math.min(Math.max(e-qo,0),.1):1/60;return qo=e,t}function eu(e){if(fi||ct>=0||ba)return;fi=(e===0?requestAnimationFrame:r=>J[e]&&!J[e].closed?J[e].win.requestAnimationFrame(r):0)(()=>{Re(e,()=>{if(fi=0,!(H||!va&&!Tf()||ui<=0)&&!(rr||Xt)){if(e===0?oa:J[e]?.pending){eu(e);return}Bt=!0,Ze=!1,Lt=[],ot()?he.backend.presentFromCache():Xu(!0)}})})}function tu(e,t){let r=!1;for(let n=0;n<dt;n++){const i=Ue[n];if(i.active){if(e&&i.seenSerial!==t){i.active=!1,i.settleLeft=0,i.lastBd=null;continue}i.settleLeft>0&&(r=!0)}}hg(e,t)&&(r=!0),va=r,r&&eu(Q)}function qc(){for(const e of ut)e.valid=!1,e.refs=null;if(ye&&ye.glassSlots)for(let e=0;e<ye.glassSlots.length;e++)ye.glassSlots[e].valid=!1,ye.glassSlots[e].refs=null}function ji(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*P+20]===t)return!0;return!1}function $i(e){const t=Math.fround(e);for(let r=0;r<Ar;r++)ji(ut[r],t)&&(ut[r].valid=!1,ut[r].refs=null);if(ye&&ye.glassSlots)for(let r=0;r<ye.glassSlots.length;r++)ji(ye.glassSlots[r],t)&&(ye.glassSlots[r].valid=!1,ye.glassSlots[r].refs=null);if(on)for(let r=0;r<Ye;r++){const n=J[r];if(!(!n||r===Q)){if(n.glassSlots)for(let i=0;i<Ar;i++)ji(n.glassSlots[i],t)&&(n.glassSlots[i].valid=!1,n.glassSlots[i].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let i=0;i<n.wgpuWin.glassSlots.length;i++)ji(n.wgpuWin.glassSlots[i],t)&&(n.wgpuWin.glassSlots[i].valid=!1,n.wgpuWin.glassSlots[i].refs=null)}}}function Jo(e=!1){ae=null,ca=0,fa=0,rt=null,ft=null,fn=0,un=0,Ki=0,Hi=0,li=0,si=0,ci=0,Dr=[null,null,null,null],or=[null,null,null,null],bs=0,ws=0,Me=null,dn=0,pn=0,lr=null;for(let t=0;t<Ar;t++){const r=ut[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}_a=[null,null],ga=[null,null],xa=null,Vi=null,Yi=0,qc(),_g(),e||(ee.tex=[null,null],ee.fb=[null,null],ee.cur=0,dg(),Ur=!1)}function rm(e=!1){if(ae&&a)for(const t of ae)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(ft&&a)for(const t of ft)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(lr=null,Me&&a)for(const t of Me)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(a){for(let t=0;t<Bc;t++)Dr[t]&&a.deleteTexture(Dr[t]),or[t]&&a.deleteFramebuffer(or[t]);for(let t=0;t<Ar;t++){const r=ut[t];r.bt&&(a.deleteFramebuffer(r.bfb),a.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)ga[t]&&a.deleteFramebuffer(ga[t]),_a[t]&&a.deleteTexture(_a[t]),!e&&ee.fb[t]&&a.deleteFramebuffer(ee.fb[t]),!e&&ee.tex[t]&&a.deleteTexture(ee.tex[t]);Vi&&a.deleteFramebuffer(Vi),xa&&a.deleteTexture(xa)}Jo(e)}function Xc(){if(Es++,di){if(ke&&ke.items!==M0&&(ke.items=M0,ke.cursor=0),Qo=0,a)for(let e=0;e<Ar;e++){const t=ut[e];t.bt&&Es-t.lastFrame>=V0&&(a.deleteFramebuffer(t.bfb),a.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Qo<V0&&++Qo===V0&&(ae||ut.some(e=>e.bt))&&rm();di=!1}function bg(){for(let e=0;e<Ye;e++){const t=J[e];!t||e!==0&&t.closed||Re(e,()=>{rm(e===0&&Pe&&Xt&&Ur),Qo=0,_e&&a&&(a.deleteTexture(_e.t),a.deleteFramebuffer(_e.fb)),Je&&a&&(a.deleteTexture(Je.t),a.deleteFramebuffer(Je.fb)),_e=null,Je=null,lt=!1,cr=!1})}bn.length>P*8192&&(bn=new Float32Array(0)),Fr.length>4096&&(Fr=new Int32Array(256)),Se.kind.length>16384&&Dg(),c.length>P*8192&&!(Q===0&&Pe&&Xt)&&(c=new Float32Array(P*4096))}function ru(){Pe&&(Ht(Pe),Re(0,()=>{hs(),qt=0,aa=!1}))}function nu(){Re(0,()=>{qt>0&&(aa=!0)})}function au(){!Pe||Bo()||Re(0,()=>{!Xt||!Ur||!a||a.isContextLost()||(Pe.fence&&(Pe.started=performance.now()),Np(0,Mr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)nu(),ru(),bg();else{au();for(const e of ge.values())so(e)&&e.doc===document&&e.videoDirty&&Ys(e)}}),document.addEventListener("freeze",()=>{m0=!0,nu(),ru()}),document.addEventListener("resume",()=>{m0=!1,au()}),window.addEventListener("pagehide",e=>{p0=!0,nu(),ru(),Pe&&!e.persisted&&Re(0,()=>_s(ti))}),window.addEventListener("pageshow",()=>{p0=!1,au()});function nm(e,t){if(!(ae&&ca>=e&&fa>=t)){if(ae)for(const r of ae)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);ca=Math.min(Math.max(nn(),e),Math.max(512,Math.ceil(Math.max(e,ca)/256)*256)),fa=Math.min(Math.max(an(),t),Math.max(512,Math.ceil(Math.max(t,fa)/256)*256)),ae=[];for(let r=0;r<4;r++)ae.push(mn(r===0?a.RGBA8:a.RGB10_A2,ca+(1<<r)-1>>r,fa+(1<<r)-1>>r));ae.push(mn(a.RGB10_A2,ca,fa));for(let r=1;r<4;r++)ae.push(mn(a.RGB10_A2,ae[r].w,ae[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function ks(e){return e>0?ae[4+e]:ae[4]}function wg(e,t){return!e||e.fb==null||!a||typeof a.invalidateFramebuffer!="function"||Wd()?!1:t?!!(Me&&Me.includes(e)):!!(ae&&e!==ae[0]&&ae.includes(e))}function am(e,t){if(ft&&fn>=e&&un>=t)return;if(ft)for(const l of ft)a.deleteTexture(l.t),a.deleteFramebuffer(l.fb);const r=Math.max(nn(),2048),n=Math.max(an(),2048),i=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));fn=Math.max(i,fn),un=Math.max(o,un),ft=[mn(a.RGBA8,fn,un),mn(a.RGBA8,fn+1>>1,un+1>>1),mn(a.RGBA8,fn+3>>2,un+3>>2),mn(a.RGBA8,fn,un)],a.bindFramebuffer(a.FRAMEBUFFER,null)}function Oe(e,t,r,n,i,o,l,s,f,u,d=!1,p=null,h=0,m=0){const g=P0(l);if(!g)return!1;it!==g.p&&(it=g.p,Vt(g.p));const y=g.u;return a.bindFramebuffer(a.FRAMEBUFFER,n.fb),wg(n,d)&&a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),d&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.viewport(0,0,i,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e.t),y.u_a&&a.uniform4f(y.u_a,1/e.w,1/e.h,l,s),y.u_b&&(l===1||l===8?a.uniform4f(y.u_b,(h+t-.5)/e.w,(m+r-.5)/e.h,h/e.w,m/e.h):a.uniform4f(y.u_b,(t-.5)/e.w,(r-.5)/e.h,f,u)),p&&y.u_c&&a.uniform4fv(y.u_c,p),a.drawArrays(a.TRIANGLES,0,3),!0}function Ss(){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)}let _e=null,Je=null,lt=!1,ze=null,Ls=-1,Ds=-1,ba=!1,Lt=[],Ze=!1,Bt=!1,hn=!1,Yt=!1,Ne=!1,cr=!1,Qi=0,Ji=0,Zo=0,el=0,pi=0,mi=0;const Z=[0,0,0,0];let Ir=0;function iu(e=!1){if(ye&&(ye.cvOk=!1,ye.swapOk=!1),e)for(const t of Object.values(J))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function im(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==Ir&&(Ir=t,vt++,lt=!1,iu(!1))}function om(e,t,r,n){Bt=!0,r<0||n<0?Ze=!0:r>0&&n>0&&Lt.push([e,t,r,n])}function lm(e,t,r,n,i,o){const l=i|0,s=o|0;if(!(l===0&&s===0)){if(Bt=!0,cr){Ze=!0,cr=!1;return}cr=!0,Qi=e,Ji=t,Zo=r,el=n,pi=l,mi=s}}function yg(){const e=$.width,t=$.height,r=e*4,n=new Uint8Array(r*t),i=new Uint8Array(r*t);a.readPixels(0,0,e,t,a.RGBA,a.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)i.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:i}}function Eg(){const e=a.getExtension("WEBGL_debug_renderer_info");return e?a.getParameter(e.UNMASKED_RENDERER_WEBGL):a.getParameter(a.RENDERER)}function Tg(e){return e===11?ql:e!==10||(zl=a.getExtension("WEBGL_lose_context"),!zl)?!1:(ql=!1,zl.loseContext(),!0)}function Wc(){return!a||typeof a.isContextLost=="function"&&a.isContextLost()}const Kc={kind:"webgl2",info:Eg,readCanvasRgba:yg,drive:Tg,present:ox,canPresentQuiet:ph,renderDirty:om,renderScrollShift:lm,glassLightAngle:im,isLost:Wc};let $e=Kc;x.backendKind=()=>te,x.backendInfo=()=>{let e="";if(te==="webgpu"||te==="webgl2"&&a)try{e=String($e.info()??"")}catch{e=""}return{backend:te,requested:gc(),fallbackReason:Le,renderer:e}},x.glassLightAngle=e=>$e.glassLightAngle(e),x.renderDirty=(e,t,r,n)=>$e.renderDirty(e,t,r,n),x.renderScrollShift=(e,t,r,n,i,o)=>$e.renderScrollShift(e,t,r,n,i,o);function sm(e,t,r){const n=Bt,i=Ze,o=Lt;if(Bt=!1,Ze=!1,Lt=[],!n||i||!e||hn)return null;const l=$.width,s=$.height,f=[];for(let u=0;u<o.length;u++){const[d,p,h,m]=o[u];if(d*se>=l||p*se>=s||(d+h)*se<=0||(p+m)*se<=0)continue;const g=Math.max(0,Math.floor(d*se)-1),y=Math.max(0,Math.floor(p*se)-1),_=Math.min(l,Math.ceil((d+h)*se)+1),v=Math.min(s,Math.ceil((p+m)*se)+1);_>g&&v>y&&(f.push([g,s-v,_-g,v-y]),t&&u>=r&&t.push([g,s-v,_,s-y]))}return f}function Hc(e,t,r,n){let i,o;try{if(i=a.createTexture(),!i)return null;if(a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,e,t,r),o=a.createFramebuffer(),o&&(a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),!n||a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))return{t:i,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&a.deleteFramebuffer(o),i&&a.deleteTexture(i),null}function Rg(e=!1){const t=$.width,r=$.height;if(_e&&_e.w===t&&_e.h===r||(_e&&(a.deleteTexture(_e.t),a.deleteFramebuffer(_e.fb)),Je&&(a.deleteTexture(Je.t),a.deleteFramebuffer(Je.fb),Je=null),_e=null,lt=!1,!(t>0&&r>0)))return;const n=Q===0&&Pe;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}_e=Hc(a.RGBA8,t,r,e),e&&!_e&&(n.failedCanvas={w:t,h:r})}function Ag(){const e=$.width,t=$.height;Je&&Je.w===e&&Je.h===t||(Je&&(a.deleteTexture(Je.t),a.deleteFramebuffer(Je.fb)),Je=null,e>0&&t>0&&(Je=Hc(a.RGBA8,e,t,!0)))}function Vc(){return!(Wt>0)||!(kt>0)||!(se>0)||Math.abs(Wt*se-$.width)>=.5||Math.abs(kt*se-$.height)>=.5}function Fs(e,t,r,n,i,o,l){let s=!0;for(;s&&r>e&&n>t;){s=!1;for(let f=0;f<l.length&&r>e&&n>t;f++){const u=l[f];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=n&&u[1]<n&&(n=u[1],s=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&n>t&&a.blitFramebuffer(e+i,t+o,r+i,n+o,e,t,r,n,a.COLOR_BUFFER_BIT,a.NEAREST)}function Mg(e,t,r){const n=$.width,i=$.height;if(!(n>0&&i>0)||Vc())return!1;const o=Math.max(0,Math.ceil(Qi*se-1e-6)),l=Math.max(0,Math.ceil(Ji*se-1e-6)),s=Math.min(n,Math.floor((Qi+Zo)*se+1e-6)),f=Math.min(i,Math.floor((Ji+el)*se+1e-6)),u=s-o,d=f-l,p=Math.abs(pi),h=Math.abs(mi);if(u<=0||d<=0||p===0&&h===0||p>=u||h>=d)return!1;const m=[];for(let T=0;T<r.length;T++){const k=r[T],S=Math.max(0,k[0]),L=Math.max(0,k[1]),D=Math.min(n,k[0]+k[2]),U=Math.min(i,k[1]+k[3]);D>S&&U>L&&m.push([S,L,D,U])}const g=i-f,y=i-l,_=pi,v=-mi;a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,t),g>0&&Fs(0,0,n,g,0,0,m),y<i&&Fs(0,y,n,i,0,0,m),o>0&&Fs(0,g,o,y,0,0,m),s<n&&Fs(s,g,n,y,0,0,m);const R=Math.max(o,o+_),b=Math.min(s,s+_),w=Math.max(g,g+v),E=Math.min(y,y+v);return b>R&&E>w&&Fs(R,w,b,E,-_,-v,m),a.bindFramebuffer(a.FRAMEBUFFER,t),!0}function Zi(e,t,r,n=null,i=!1){const o=e*P,l=Math.round(c[o+5]),s=Pn(),f=Tp(o,l,s),{isContained:u,isProgressive:d,blur:p,dualW:h,isDual:m,dualWsp:g,sp:y,k:_,sg:v}=f,R=l===6&&c[o+23]>0,b=l===6&&!R,w=l===6&&Math.abs(c[o+7])<.01&&c[o+11]>.005&&c[o+11]<.31?2.2:1;let E=u||d?0:3*p+(l===6?c[o+21]*w*(1+Math.abs(c[o+22]))+Math.max(c[o+23],0):0)+2,T=1e9,k=1e9,S=-1e9,L=-1e9,D=0;i||(Yp.fill(0),jp.fill(0));const U=Yp,j=jp;for(let F=e;F<t;F++){const M=F*P;let B=Math.max(c[M],c[M+16]),q=Math.max(c[M+1],c[M+17]),ne=Math.min(c[M]+c[M+2],c[M+18]),ce=Math.min(c[M+1]+c[M+3],c[M+19]);if(l===6){const me=Math.max(b?c[M+23]:c[o+23],0)+(b&&c[M+23]<=-2.5?13:b&&c[M+23]<-.5?8:0);if(B=c[M]-me,q=c[M+1]-me,ne=c[M]+c[M+2]+me,ce=c[M+1]+c[M+3]+me,!i&&R&&D<8){for(let fe=0;fe<4;fe++)U[D*4+fe]=c[M+fe];if(Math.max(Math.abs(c[M+36]),Math.abs(c[M+37]),Math.abs(c[M+38]),Math.abs(c[M+39]))>0)for(let fe=0;fe<4;fe++)j[D*4+fe]=c[M+36+fe];else for(let fe=0;fe<4;fe++)j[D*4+fe]=c[M+4];D++}if(b){const fe=3*p+c[M+21]*w*(1+Math.abs(c[M+22]))+Math.max(c[M+23],0)+2;fe>E&&(E=fe)}}else if(l===5&&c[M+21]===0&&c[M+22]===0&&c[M+23]<-.5){const me=c[M+23]<=-2.5?13:8;B=Math.max(c[M]-me,c[M+16]),q=Math.max(c[M+1]-me,c[M+17]),ne=Math.min(c[M]+c[M+2]+me,c[M+18]),ce=Math.min(c[M+1]+c[M+3]+me,c[M+19])}T=Math.min(T,B),k=Math.min(k,q),S=Math.max(S,ne),L=Math.max(L,ce)}const K=tl(r),W=(l===5||b)&&c[o+20]<0?K.tidAt.get(c[o+20]):null;for(let F=0;W&&F<W.length;F++){const M=W[F];if(M<t)continue;const B=M*P;if(b){const q=Math.max(c[B+23],0)+(c[B+23]<=-2.5?13:c[B+23]<-.5?8:0);T=Math.min(T,c[B]-q),k=Math.min(k,c[B+1]-q),S=Math.max(S,c[B]+c[B+2]+q),L=Math.max(L,c[B+1]+c[B+3]+q);{const ne=3*p+c[B+21]*w*(1+Math.abs(c[B+22]))+Math.max(c[B+23],0)+2;ne>E&&(E=ne)}}else{const q=c[B+21]===0&&c[B+22]===0&&c[B+23]<-.5?c[B+23]<=-2.5?13:8:0;T=Math.min(T,Math.max(c[B]-q,c[B+16])),k=Math.min(k,Math.max(c[B+1]-q,c[B+17])),S=Math.max(S,Math.min(c[B]+c[B+2]+q,c[B+18])),L=Math.max(L,Math.min(c[B+1]+c[B+3]+q,c[B+19]))}}let O=T,X=k,N=S,G=L;d&&([O,X,N,G]=Q1(o,p,[O,X,N,G]));for(let F=t;F<r;){const M=F*P,B=Math.round(c[M+5]);if(B===8){let q=Math.round(c[M+12]);q<0&&(q=0),F+1+q>r&&(q=r-F-1),F+=1+q;continue}if((B===5||B===6)&&c[M+20]<0&&c[M+20]!==c[o+20])break;if((B===2||B===7||B===10||B===11||B===18)&&c[M+23]<0&&(!n||n[F]>=0)){let q,ne,ce,me;B===2||B===7?[q,ne,ce,me]=Ro(c,M):B===10?(q=c[M]+c[M+2]*.5,ne=c[M+1]+c[M+3]*.5,ce=me=Math.max(-c[M+23]*.5,1)):(q=c[M]+c[M+2]*.5+c[M+6],ne=c[M+1]+c[M+3]*.5+c[M+7],ce=me=Math.max(-c[M+23]*.5,1)),O=Math.min(O,q-ce),X=Math.min(X,ne-me),N=Math.max(N,q+ce),G=Math.max(G,ne+me)}F++}const Y=nn(),V=an(),re=Math.max(0,Math.floor((O-E)*s)),de=Math.min(Y,Math.ceil((N+E)*s)),oe=Math.max(0,V-Math.ceil((G+E)*s)),le=Math.min(V,V-Math.floor((X-E)*s));if(de<=re||le<=oe||S<=T||L<=k)return null;if(i)return{px0:re,pb0:oe,w:de-re,h:le-oe,top:V};if(Ne&&(de<=Z[0]||Z[0]+Z[2]<=re||le<=Z[1]||Z[1]+Z[3]<=oe))return null;const Ae=de-re,ie=le-oe,ue=(u||d)&&(c[o+4]!==0||[24,25,26,27,44,45,46,47].some(F=>c[o+F]>0));let pe=null;if(ue){pe=cg,pe.set([re/s,(V-oe)/s,1/s,-1/s],0),pe.set([c[o],c[o+1],c[o]+c[o+2],c[o+1]+c[o+3]],4),d&&(pe[4]=Math.min(pe[4],O),pe[5]=Math.min(pe[5],X),pe[6]=Math.max(pe[6],N),pe[7]=Math.max(pe[7],G));for(let F=0;F<4;F++)pe[8+F]=c[o+36+F],pe[12+F]=c[o+(c[o+24]>0||c[o+25]>0||c[o+26]>0||c[o+27]>0?60:16)+F],pe[16+F]=c[o+24+F],pe[20+F]=c[o+28+F],pe[24+F]=c[o+40+F],pe[28+F]=c[o+44+F],pe[32+F]=c[o+48+F]}const Ie=d?[c[o+52],c[o+53],c[o+54],c[o+55]]:null,ht=d?[c[o+56],c[o+57],c[o+58],c[o+59]]:null;let Fe=0,et=0,st=Ae,A=ie;if(d){let F=Math.floor(T*s)-re-2,M=V-Math.ceil(L*s)-oe-2,B=Math.ceil(S*s)-re+2,q=V-Math.floor(k*s)-oe+2;F<0&&(F=0),M<0&&(M=0),B>Ae&&(B=Ae),q>ie&&(q=ie),B<=F&&(F=0,B=Ae),q<=M&&(M=0,q=ie),Fe=F,et=M,st=B-F,A=q-M}let C=!1;if(l===6){const F=O-E,M=X-E,B=N+E,q=G+E;for(let ne=0;ne<K.holesN;ne++){const ce=K.holes[ne];if(ce>=e)break;if(K.kind[ce]!==9)continue;const me=ce*P,fe=Math.max(c[me],c[me+16]),Be=Math.max(c[me+1],c[me+17]),at=Math.min(c[me]+c[me+2],c[me+18]),be=Math.min(c[me+1]+c[me+3],c[me+19]);if(fe<at&&Be<be&&fe<B&&F<at&&Be<q&&M<be){C=!0;break}}}return{px0:re,pb0:oe,w:Ae,h:ie,top:V,k:_,contained:ue,progressive:d,dualScale:m,dualW:h,dualWsp:g,n:D,through:C,sg:v,sp:y,fade:Ie,fadex:ht,visX:Fe,visY:et,visW:st,visH:A,gb:[T-2,k-2,S+2,L+2],shape:U,rad:j,edge:pe}}function ou(e,t){let r=Math.round(c[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function lu(e){return e===8||e===14||e===15}function su(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),n=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*n<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function kg(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||su(t,r)))for(let n=0;n<2;n++){const i=1-n;r[i]>t[i]||r[i+2]<t[i+2]||(r[n]<=t[n]&&t[n]<r[n+2]&&r[n+2]<t[n+2]&&(t[n]=r[n+2]),t[n]<r[n]&&r[n]<t[n+2]&&t[n+2]<=r[n+2]&&(t[n+2]=r[n]))}}function cm(e,t,r,n,i=null,o=null,l=null){if(!e||!e.length||t<=0)return;const s=nn(),f=an(),u=[],d=Ne;Ne=!1,_n.clear();const p=new Set;let h=t,m=0,g=0;for(;h>0&&Math.round(c[(h-1)*P+5])===12;)h--;for(let _=0;_<h;){const v=Math.round(c[_*P+5]),R=c[_*P+20]|0;if(v===12){_++;continue}if(lu(v)&&(g=0),v===8){_+=1+ou(_,h);continue}if(v===14||v===15){v===14?m++:m&&m--,_++;continue}if(R>=0||R===g){_++;continue}const b=c[_*P+20];p.has(b)?_n.set(b,null):p.add(b);let w=_+1;for(;w<h&&(c[w*P+20]|0)===R&&Math.round(c[w*P+5])===v;)w++;g=R;const E=Zi(_,w,t,r,!0);if(E){i&&!m&&(v===5||v===6)&&i.set(_,{end:w,m:E});const T=[Math.max(0,E.px0-1),Math.max(0,E.pb0-1),Math.min(s,E.px0+E.w+1),Math.min(f,E.pb0+E.h+1)],k=n&&!m&&(v===5||v===6)&&!o?.some(S=>T[0]<S[2]&&T[2]>S[0]&&T[1]<S[3]&&T[3]>S[1]);u.push({start:_,end:w,box:T,probe:k,hit:!1})}_=w}for(const _ of e)_[2]+=_[0],_[3]+=_[1];let y;do{y=!1;for(let _=0;_<2;_++){_===1&&kg(e);for(const v of e)for(const R of u){const b=R.box;if(!(v[0]>=b[2]||v[2]<=b[0]||v[1]>=b[3]||v[3]<=b[1])){if(R.probe){R.probe=!1;const w=Zi(R.start,R.end,t,r),E=fu(R.start,t,h,w,r)&&(l?l(w,n,R.start):vm(w,n,R.start));E&&(l?E.tex:E.bt)&&(to.has(E)||to.size<Ar-wm-1)?(to.add(E),Us.set(R.start,E),Ns(R.start,E),R.hit=!0):Ns(R.start,null)}R.hit||v[0]<=b[0]&&v[1]<=b[1]&&v[2]>=b[2]&&v[3]>=b[3]||_===0&&!su(v,b)||(v[0]=Math.min(v[0],b[0]),v[1]=Math.min(v[1],b[1]),v[2]=Math.max(v[2],b[2]),v[3]=Math.max(v[3],b[3]),y=!0)}}if(_===0&&y)break}for(let _=0;_<e.length;_++){const v=e[_];for(let R=_+1;R<e.length;){const b=e[R];su(v,b)?(v[0]=Math.min(v[0],b[0]),v[1]=Math.min(v[1],b[1]),v[2]=Math.max(v[2],b[2]),v[3]=Math.max(v[3],b[3]),e.splice(R,1),y=!0):R++}}}while(y);for(const _ of e)_[2]-=_[0],_[3]-=_[1];Ne=d}function cu(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function fm(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ae[4]:e.dualScale&&e.sg<=t?ks(e.k):ae[e.k]}function Sg(e,t,r,n){const[i,o]=cu(e),l=e.progressive?0:e.k,s=1<<l,f=Pn();for(let u=0;u<4;u++)Ts[u]=e.gb[u];K0.set(e.shape),H0.set(e.rad),Rs=e.n,As=e.through?1:0,rt=t,yt[0]=f/s/r,yt[1]=-f/s/n,yt[2]=-e.px0/s/r,yt[3]=(e.top-e.pb0)/s/n,e.progressive?(nt[0]=(e.visX+.5)/r,nt[1]=(e.visY+.5)/n,nt[2]=(e.visX+e.visW-.5)/r,nt[3]=(e.visY+e.visH-.5)/n):(nt[0]=.5/r,nt[1]=.5/n,nt[2]=(i[l]-.5)/r,nt[3]=(o[l]-.5)/n)}function um(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const i=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),s=.5+i,f=o+l,u=i/s,d=(2*o+3*l)/Math.max(f,1e-6),p=.5/(s+f);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=f*p,r[5]=s*p,r[6]=s*p,r[7]=f*p,r[17]=1}else{const i=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=i&&o<7;l+=2,o++){const s=Math.exp(l*l*n),f=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*s+(l+1)*f)/(s+f),r[o*2+1]=s+f}r[16]=o}}function Lg(e){const t=e.w,r=e.h,n=e.k,i=e.contained,o=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Pe&&Q===0),l=!!(ze&&_e&&ze===_e.fb&&_e.t&&n>=1&&!e.progressive&&!i);nm(t,r),a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),l||(a.bindFramebuffer(a.READ_FRAMEBUFFER,ze),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ae[0].fb),!Wd()&&typeof a.invalidateFramebuffer=="function"&&a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)),Ss();const[s,f]=cu(e);if(e.dualScale){if(!Oe(l?_e:ae[0],s[0],f[0],ae[1],s[1],f[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const d=(e.dualWsp>0?e.dualWsp:14)*Pn()/8,p=.75*(1-1/64)/3+1/6,h=Math.sqrt(Math.max(d*d-p,0));if(n===1&&h>=Ms&&o){if(!Oe(ae[1],s[1],f[1],ae[3],s[3],f[3],8,0,0,0))return}else for(let b=2;b<=3;b++)if(!Oe(ae[b-1],s[b-1],f[b-1],ae[b],s[b],f[b],1,0,0,0))return;if(h>.3){const b=ks(3);if(!Oe(ae[3],s[3],f[3],b,s[3],f[3],6,h,1,0)||!Oe(b,s[3],f[3],ae[3],s[3],f[3],6,h,0,1))return}const m=ys;m.fill(0);const g=1<<3-n,y=ae[3].w,_=ae[3].h;m[16]=(s[3]-.5)/y,m[17]=(f[3]-.5)/_,m[18]=1-e.dualW,m[19]=n>0?.277:0,m[20]=1/(g*y),m[21]=1/(g*_),m[22]=1/y,m[23]=1/_;const v=n>0?.55:.3,R=ks(n);if(e.sg>v){if(!Oe(ae[n],s[n],f[n],R,s[n],f[n],2,e.sg,1,0))return;a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),Oe(R,s[n],f[n],ae[n],s[n],f[n],5,e.sg,0,1,!1,m)}else a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),Oe(ae[n],s[n],f[n],R,s[n],f[n],5,0,0,0,!1,m);Ss();return}if(e.progressive){if(i){if(!Oe(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))return;a.bindFramebuffer(a.READ_FRAMEBUFFER,ae[4].fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ae[0].fb),a.blitFramebuffer(0,0,t,r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)}let u=0;for(let h=1;h<=n;h++){const m=C0(e.sp,h,n),g=u+.75*(1<<2*h-2),y=Math.max(m*m-g,0),_=Math.sqrt(y)/(1<<h),v=s[h]*f[h]<=$p,R=o&&_>.3&&(v?_<=Y0:_<=j0),b=ks(h);if(R){if(!Oe(ae[h-1],s[h-1],f[h-1],b,s[h],f[h],1,0,0,0)||(um(_,!v,ys),!Oe(b,s[h],f[h],ae[h],s[h],f[h],7,_,0,0,!1,ys)))return}else if(!Oe(ae[h-1],s[h-1],f[h-1],ae[h],s[h],f[h],1,0,0,0)||_>.3&&(!Oe(ae[h],s[h],f[h],b,s[h],f[h],2,_,1,0)||!Oe(b,s[h],f[h],ae[h],s[h],f[h],2,_,0,1)))return;u=Math.max(g,m*m)}const d=Pn(),p=ys;p.fill(0),p[0]=e.px0/d,p[1]=(e.top-e.pb0)/d,p[2]=1/d,p[3]=-1/d;for(let h=0;h<4;h++)p[4+h]=e.fade[h],p[8+h]=e.fadex[h];p[12]=e.sp,p[13]=n;for(let h=0;h<4;h++){const m=1<<h,g=ae[h].w,y=ae[h].h;p[16+h*4+0]=1/(m*g),p[16+h*4+1]=1/(m*y),p[16+h*4+2]=(s[h]-.5)/g,p[16+h*4+3]=(f[h]-.5)/y}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ae[1].t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ae[2].t),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),a.enable(a.SCISSOR_TEST),a.scissor(e.visX,e.visY,e.visW,e.visH),Oe(ae[0],t,r,ae[4],t,r,4,0,0,0,!1,p),a.disable(a.SCISSOR_TEST),Ss();return}if(!(i&&!Oe(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!i&&e.sg>.3&&(n>=3||e.sg>=Ms)&&o){if(!Oe(l?_e:ae[0],s[0],f[0],ae[2],s[2],f[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let u=3;u<=n;u++)if(!Oe(ae[u-1],s[u-1],f[u-1],ae[u],s[u],f[u],1,0,0,0))return}else for(let u=1;u<=n;u++){const d=u===1&&l;if(!Oe(d?_e:u===1&&i?ae[4]:ae[u-1],s[u-1],f[u-1],ae[u],s[u],f[u],1,0,0,0,!1,null,d?e.px0:0,d?e.pb0:0))return}if(e.sg>.3){const u=fm(e),d=i&&n===0?ae[0]:ks(n);if(!Oe(u,s[n],f[n],d,s[n],f[n],2,e.sg,1,0))return;Oe(d,s[n],f[n],u,s[n],f[n],2,e.sg,0,1)}}}function dm(e,t,r,n){const i=e*P,o=Math.round(c[i+5]),l=o===17?0:c[i+32];if(l!==0&&o===6&&(c[i+23]>0||c[t*P+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let s=o===2||o===14||o===15?Math.abs(c[i+7])*3+(o===2&&c[i+20]<=-2.5?14:2):1;const f=(o===0||o===5)&&c[i+21]===0&&c[i+22]===0&&c[i+23]<-.5;o===6?s=Math.max(c[i+23],c[t*P+23],0)+(c[i+23]<=-2.5?14:c[i+23]<-.5?9:2):f&&(s=c[i+23]<=-2.5?14:9),s+=1;const u=Math.min(c[i],c[i]+c[i+2])-s,d=Math.max(c[i],c[i]+c[i+2])+s,p=Math.min(c[i+1],c[i+1]+c[i+3])-s,h=Math.max(c[i+1],c[i+1]+c[i+3])+s;let m=u,g=d,y=p,_=h;if(l!==0){const v=Math.cos(l),R=Math.sin(l),b=c[i+33],w=c[i+34],E=u-b,T=d-b,k=p-w,S=h-w,L=b+v*E-R*k,D=w+R*E+v*k,U=b+v*T-R*k,j=w+R*T+v*k,K=b+v*E-R*S,W=w+R*E+v*S,O=b+v*T-R*S,X=w+R*T+v*S;m=Math.min(L,U,K,O)-1,g=Math.max(L,U,K,O)+1,y=Math.min(D,j,W,X)-1,_=Math.max(D,j,W,X)+1}if(o!==14&&o!==15&&(l===0||c[i+35]>.5)){const v=o===6&&(c[i+23]>0||c[t*P+23]>0)?t*P:i;if(c[v+16]>m&&(m=c[v+16]),c[v+17]>y&&(y=c[v+17]),c[v+18]<g&&(g=c[v+18]),c[v+19]<_&&(_=c[v+19]),(c[v+24]>0||c[v+25]>0||c[v+26]>0||c[v+27]>0)&&(c[v+60]-1>m&&(m=c[v+60]-1),c[v+61]-1>y&&(y=c[v+61]-1),c[v+62]+1<g&&(g=c[v+62]+1),c[v+63]+1<_&&(_=c[v+63]+1)),(c[v+44]>0||c[v+45]>0||c[v+46]>0||c[v+47]>0)&&(c[v+40]-1>m&&(m=c[v+40]-1),c[v+41]-1>y&&(y=c[v+41]-1),c[v+42]+1<g&&(g=c[v+42]+1),c[v+43]+1<_&&(_=c[v+43]+1)),g<=m||_<=y){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=m,r[n+1]=y,r[n+2]=g,r[n+3]=_}const Ps=new Float64Array(4);function pm(e,t,r){return dm(e,t,Ps,0),Ps[2]>r[0]&&Ps[0]<r[2]&&Ps[3]>r[1]&&Ps[1]<r[3]}let Gn=0;const Se={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function Dg(){Se.f32=null,Se.gen=-1,Se.n=-1,Se.sc=-1,Se.kind=new Int32Array(0),Se.box=new Float64Array(0),Se.wide=new Int32Array(0),Se.holes=new Int32Array(0),Se.tidAt.clear(),Se.ext.clear()}function tl(e){if(Se.f32===c&&Se.gen===Gn&&Se.n===e)return Se;if(Se.kind.length<e){const s=Math.max(e,Se.kind.length+(Se.kind.length>>1),256);Se.kind=new Int32Array(s),Se.box=new Float64Array(s*4),Se.wide=new Int32Array(s),Se.holes=new Int32Array(s)}const t=Se.kind,r=Se.wide,n=Se.holes,i=Se.tidAt;i.clear(),Se.ext.clear(),Se.boxed=!1;let o=0,l=0;for(let s=0;s<e;s++){const f=s*P,u=c[f+20],d=Math.round(c[f+5]);if(t[s]=d,u<0){const p=i.get(u);p?p.push(s):i.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[f+23]>0)&&(r[o++]=s),d===9&&(n[l++]=s)}return Se.wideN=o,Se.holesN=l,Se.f32=c,Se.gen=Gn,Se.n=e,Se}function Yc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&c[n*P+20]!==c[(n-1)*P+20]&&(r=n),dm(n,r,t,n*4);return e.boxed=!0,t}function eo(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function mm(e,t,r,n,i){(e.sc!==n||e.donorOf!==i)&&(e.ext.clear(),e.sc=n,e.donorOf=i);const o=e.ext.get(t);if(o!==void 0)return o;const s=e.tidAt.get(t)[0];let f=s+1;for(;f<r&&c[f*P+20]===t;){const p=e.kind[f];if(p===8||p===14||p===15)break;f++}const u=Zi(s,f,r,i,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function hm(e){const t=c[e*P+20]|0,r=ot();if(t>qe){const n=pt.get(t-qe);if(!n||!(r?n.wgpuView&&!(he&&he.pendingMipTex&&he.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Q!==0){const i=J[Q],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>ur)return!0;if(t>0&&Math.round(c[e*P+5])!==9){const n=He.get(t);if(!n||!(r?n.wgpuView&&!(he&&he.pendingMipTex&&he.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Q!==0){const i=J[Q],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function fu(e,t,r,n,i=null){const o=Pn(),l=da;l[0]=n.px0/o,l[1]=(n.top-(n.pb0+n.h))/o,l[2]=(n.px0+n.w)/o,l[3]=(n.top-n.pb0)/o;const s=tl(t),f=Yc(s),u=s.kind,d=s.wide,p=[];let h=!1;for(let b=0;b<32;b++){let w=!1;const E=(b&1)===1;for(let T=E?0:s.wideN-1;E?T<s.wideN:T>=0;T+=E?1:-1){const k=d[T];if(k>=e||!eo(f,k,l))continue;const S=k*P,L=c[S+20];if(L<0){if(p.indexOf(L)>=0)continue;if(p.length>=32)return!1;p.push(L);const D=mm(s,L,t,o,i);D&&(D[0]<l[0]&&(l[0]=D[0],w=!0),D[1]<l[1]&&(l[1]=D[1],w=!0),D[2]>l[2]&&(l[2]=D[2],w=!0),D[3]>l[3]&&(l[3]=D[3],w=!0))}else if(u[k]===8){let D=Math.round(c[S+12]);D<0&&(D=0),k+1+D>e&&(D=e-k-1);for(let U=k+1;U<=k+D;U++){const j=u[U],K=U*P;if(j===7&&c[K+23]<0){const[W,O,X,N]=Ro(c,K);W-X<l[0]&&(l[0]=W-X,w=!0),O-N<l[1]&&(l[1]=O-N,w=!0),W+X>l[2]&&(l[2]=W+X,w=!0),O+N>l[3]&&(l[3]=O+N,w=!0)}else if(j===7||(j===10||j===11||j===18)&&c[K+23]>0){const W=c[K+23]+4;c[K+21]-W<l[0]&&(l[0]=c[K+21]-W,w=!0),c[K+22]-W<l[1]&&(l[1]=c[K+22]-W,w=!0),c[K+21]+W>l[2]&&(l[2]=c[K+21]+W,w=!0),c[K+22]+W>l[3]&&(l[3]=c[K+22]+W,w=!0)}}}else if(u[k]===7&&c[S+23]<0){const[D,U,j,K]=Ro(c,S);D-j<l[0]&&(l[0]=D-j,w=!0),U-K<l[1]&&(l[1]=U-K,w=!0),D+j>l[2]&&(l[2]=D+j,w=!0),U+K>l[3]&&(l[3]=U+K,w=!0)}else{const D=c[S+23]+4,U=c[S+21]-D,j=c[S+22]-D,K=c[S+21]+D,W=c[S+22]+D;U<l[0]&&(l[0]=U,w=!0),j<l[1]&&(l[1]=j,w=!0),K>l[2]&&(l[2]=K,w=!0),W>l[3]&&(l[3]=W,w=!0)}}if(!w){h=!0;break}}if(!h)return!1;Fr.length<e&&(Fr=new Int32Array(Math.max(e,Fr.length*2)));const m=t-r;let g=0,y=!1,_=0,v=0,R=0;for(let b=0;b<e;b++){const w=u[b];if(w===8){let T=Math.round(c[b*P+12]);if(T<0&&(T=0),b+1+T>e&&(T=e-b-1),y||eo(f,b,l))for(let k=b;k<=b+T;k++){if(hm(k))return!1;Fr[_++]=k,R+=P}b+=T;continue}w===14&&(g===0&&(y=eo(f,b,l)),g++);const E=y||eo(f,b,l);if(w===15&&g>0&&--g===0&&(y=!1),!!E){if(hm(b))return!1;Fr[_++]=b,R+=P}}v=Fg(v);for(let b=0;b<v;b+=2)R+=(gt[b+1]-gt[b])*P;return pa=R,ma=_,zo=v,!0}function _m(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function Fg(e){if(e<=2)return e;let t=!0;for(let i=2;i<e;i+=2)if(gt[i]<=gt[i-1]){t=!1;break}if(t)return e;const r=[];for(let i=0;i<e;i+=2)r.push([gt[i],gt[i+1]]);r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let n=0;for(const[i,o]of r)n>0&&i<=gt[n-1]?o>gt[n-1]&&(gt[n-1]=o):(gt[n++]=i,gt[n++]=o);return n}function gm(e,t,r,n){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const i=e.grab;if(!i||i.contained||t.contained||i.progressive||t.progressive||i.w!==t.w||i.h!==t.h||i.top!==t.top||i.visX!==t.visX||i.visY!==t.visY||i.visW!==t.visW||i.visH!==t.visH||i.k!==t.k||i.dualScale!==t.dualScale||i.dualW!==t.dualW||i.dualWsp!==t.dualWsp||i.n!==t.n||i.through!==t.through||i.sg!==t.sg||i.sp!==t.sp)return null;const o=r*P;if(e.gkind!==c[o+5]||e.gw!==c[o+2]||e.gh!==c[o+3])return null;const l=c[o]-e.gx,s=c[o+1]-e.gy;if(l===0&&s===0||!(n>0))return null;const f=l*n,u=-s*n,d=Math.round(f),p=Math.round(u);if(Math.abs(f-d)>1/256||Math.abs(u-p)>1/256||t.px0-i.px0!==d||t.pb0-i.pb0!==p)return null;const h=1e-4;if(Math.abs(t.gb[0]-(i.gb[0]+l))>h||Math.abs(t.gb[2]-(i.gb[2]+l))>h||Math.abs(t.gb[1]-(i.gb[1]+s))>h||Math.abs(t.gb[3]-(i.gb[3]+s))>h)return null;for(let m=0;m<t.n;m++){const g=m*4;if(Math.abs(t.shape[g]-(i.shape[g]+l))>h||Math.abs(t.shape[g+1]-(i.shape[g+1]+s))>h||t.shape[g+2]!==i.shape[g+2]||t.shape[g+3]!==i.shape[g+3])return null;for(let y=0;y<4;y++)if(t.rad[g+y]!==i.rad[g+y])return null}return[l,s]}function Pg(e){const t=Math.round(c[e+5]);if(t===7)return!0;const r=c[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(c[e+21]===0&&c[e+22]===0&&r<-.5&&r>-2.5):!1}function Cg(e,t,r,n,i){if(Math.round(c[e+5])!==0||!(c[e+2]>=0&&c[e+3]>=0&&c[e+6]<=0&&c[e+11]>=1)||c[e+4]!==0||c[e+20]!==0||c[e+21]!==0||c[e+22]!==0||c[e+23]!==0||c[e+32]!==0||c[e+36]!==0||c[e+37]!==0||c[e+38]!==0||c[e+39]!==0||c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+24]<0||c[e+25]<0||c[e+26]<0||c[e+27]<0||c[e+44]<0||c[e+45]<0||c[e+46]<0||c[e+47]<0||c[e]>t||c[e+1]>r||c[e]+c[e+2]<n||c[e+1]+c[e+3]<i||c[e+16]>t||c[e+17]>r||c[e+18]<n||c[e+19]<i)return!1;if(c[e+60]!==0||c[e+61]!==0||c[e+62]!==0||c[e+63]!==0||c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0){const s=Math.max(c[e+24],c[e+25],c[e+26],c[e+27]),f=s>0?1.75*s+1:0;if(c[e+60]>t-f||c[e+61]>r-f||c[e+62]<n+f||c[e+63]<i+f)return!1}const l=Math.max(c[e+44],c[e+45],c[e+46],c[e+47]);if(l>0){const s=1.75*l+1;if(c[e+40]>t-s||c[e+41]>r-s||c[e+42]<n+s||c[e+43]<i+s)return!1}return!0}function uu(e,t,r,n,i,o,l,s,f,u,d,p){let m=0;if(i>=0)for(let y=0;y<4;y++){const _=c[e+i+y],v=t[r+i+y];if(_!==v)return!1;_<0&&(p=!0),_>m&&(m=_)}const g=m>0?1.75*m+1:0;for(let y=0;y<4;y++){const _=c[e+n+y],v=t[r+n+y],R=y&1?l:o;if(Math.abs(v)>=1e8){if(_!==v)return!1;continue}if(Math.abs(_-(v+R))<=1e-4)continue;if(p||_!==v)return!1;const b=y===0?s:y===1?f:y===2?u:d;if(y<2?!(_<=b-g):!(_>=b+g))return!1}return!0}function jc(e,t,r,n,i,o){const l=Math.fround(n),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,f=Math.fround(s*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+s)*l),h=Math.fround(Math.fround(e[t+3]+s)*l),m=Math.max(0,Math.floor(u-f)),g=Math.max(0,Math.floor(d-f)),y=Math.min(i,Math.ceil(u+p)),_=Math.min(o,Math.ceil(d+h));return[m,g,y,_]}function xm(e,t,r,n,i,o,l,s,f,u){const p=Math.min(o.px0/s,l.px0/s,da[0],da[0]-n),h=Math.min((o.top-o.pb0-o.h)/s,(l.top-l.pb0-l.h)/s,da[1],da[1]-i),m=Math.max((o.px0+o.w)/s,(l.px0+l.w)/s,da[2],da[2]-n),g=Math.max((o.top-o.pb0)/s,(l.top-l.pb0)/s,da[3],da[3]-i),y=o.px0-l.px0,_=l.pb0-o.pb0;let v=0,R=0;for(let b=0;b<ma;b++){const w=Fr[b]*P,E=c[w+20];if(t&&t[b]&&(!(E<0)||E===c[r*P+20]||_n.get(E)!==t[b]))return!1;let T=!0;for(let O=0;O<P;O++)if(!(O===20&&t&&t[b])&&e[R+O]!==c[w+O]){T=!1;break}const k=Math.round(c[w+5]);if(k===15&&v>0&&v--,T){if(v>0||!Cg(w,p,h,m,g))return!1;R+=P;continue}if(k===17)return!1;if(k===14){const O=jc(c,w,Math.abs(c[w+7]),s,f,u),X=jc(e,R,Math.abs(e[R+7]),s,f,u);if(O[0]-X[0]!==y||O[2]-X[2]!==y||O[1]-X[1]!==_||O[3]-X[3]!==_)return!1}const L=c[w+32]!==0&&c[w+35]<=.5||v>0||k===14,D=Pg(w),U=c[w+60]!==0||c[w+61]!==0||c[w+62]!==0||c[w+63]!==0,j=e[R+60]!==0||e[R+61]!==0||e[R+62]!==0||e[R+63]!==0,K=c[w+44]!==0||c[w+45]!==0||c[w+46]!==0||c[w+47]!==0,W=e[R+44]!==0||e[R+45]!==0||e[R+46]!==0||e[R+47]!==0;if(U!==j||K!==W)return!1;for(let O=0;O<P;O++){if(O===20&&t&&t[b])continue;const X=e[R+O],N=c[w+O];if(O===0){if(Math.abs(N-(X+n))>1e-4)return!1}else if(O===1){if(Math.abs(N-(X+i))>1e-4)return!1}else if(O===16){if(!uu(w,e,R,16,-1,n,i,p,h,m,g,L))return!1}else{if(O===17||O===18||O===19)continue;if(O===40)if(K){if(!uu(w,e,R,40,44,n,i,p,h,m,g,L))return!1}else for(let G=0;G<4;G++){const Y=G&1?i:n;if(c[w+40+G]!==e[R+40+G]&&Math.abs(c[w+40+G]-(e[R+40+G]+Y))>1e-4)return!1}else{if(O===41||O===42||O===43)continue;if(O===60){if(U&&!uu(w,e,R,60,24,n,i,p,h,m,g,L))return!1}else{if(O===61||O===62||O===63)continue;if(O===33||O===34){const G=O===33?n:i;if(c[w+32]!==0){if(Math.abs(N-(X+G))>1e-4)return!1}else if(N!==X&&Math.abs(N-(X+G))>1e-4)return!1}else if(O===52||O===54||O===56||O===58){const G=O===56||O===58?n:i;if(c[w+O+1]!==0||e[R+O+1]!==0){if(Math.abs(N-(X+G))>1e-4)return!1}else if(N!==X)return!1}else if(D&&O===21){if(Math.abs(N-(X+n))>1e-4)return!1}else if(D&&O===22){if(Math.abs(N-(X+i))>1e-4)return!1}else if(N!==X)return!1}}}}k===14&&v++,R+=P}for(let b=0;b<zo;b+=2){const w=gt[b]*P,E=gt[b+1]*P;for(let T=w;T<E;T++)if(e[R++]!==c[T])return!1}return!0}function vm(e,t,r){const n=We?1:0;for(let i=0;i<Ar;i++){const o=ut[i];if(!o.valid||o.gamutP3!==n||o.underN!==pa||o.picked!==ma)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!(!l||!_m(o.grab,e))&&bm(o.under,o.refs,r))return o}for(let i=0;i<Ar;i++){const o=ut[i];if(!o.valid||o.gamutP3!==n||o.underN!==pa||o.picked!==ma)continue;let l=!0;for(let f=0;f<6;f++)if(o.key[f]!==t[f]){l=!1;break}if(!l)continue;const s=gm(o,e,r,t[2]);if(s&&xm(o.under,o.refs,r,s[0],s[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function bm(e,t,r){let n=0;for(let i=0;i<ma;i++){const o=Fr[i]*P,l=c[o+20];if(t&&t[i]){if(!(l<0)||l===c[r*P+20]||_n.get(l)!==t[i])return!1;for(let s=0;s<P;s++)if(s!==20&&e[n+s]!==c[o+s])return!1}else for(let s=0;s<P;s++)if(e[n+s]!==c[o+s])return!1;n+=P}for(let i=0;i<zo;i+=2){const o=gt[i]*P,l=gt[i+1]*P;for(let s=o;s<l;s++)if(e[n++]!==c[s])return!1}return!0}const wm=16;let hi=new Int32Array(0);const Cs=new Set,$c=new Set,to=new Set,Us=new Map,rl=new Map;function du(e,t){return e.px0+e.w+t<=Z[0]||e.px0>=Z[0]+Z[2]+t||e.pb0+e.h+t<=Z[1]||e.pb0>=Z[1]+Z[3]+t}let Qc=0,nl=!1,Jc=-1;function pu(e,t,r,n){if(Cs.clear(),Qc=0,e<=0)return 0;hi.length<e&&(hi=new Int32Array(e)),hi.fill(0,0,e);const i=new Map;let o=!1;for(let h=0;h<e;){const m=h*P,g=Math.round(c[m+5]);if(g===8){let _=Math.round(c[m+12]);_<0&&(_=0),h+1+_>e&&(_=e-h-1),h+=1+_;continue}const y=c[m+20]|0;y<0&&(i.set(y,(i.get(y)||0)+1),g===5&&c[m+22]<-.5&&(o=!0)),h++}if(!o)return 0;const l=[];let s=-1,f=0,u=0,d=0;const p=1/(n>0?n:1);for(let h=0;h<e;){const m=h*P,g=Math.round(c[m+5]);if(g===8){let _=Math.round(c[m+12]);_<0&&(_=0),h+1+_>e&&(_=e-h-1),h+=1+_;continue}const y=c[m+20]|0;if(y<0&&g===5&&c[m+22]<-.5&&l.length<wm&&c[m+11]<=.001&&c[m+15]>=.999&&Math.abs(c[m+6]-1)<=.001&&c[m+12]===0&&c[m+13]===0&&c[m+14]===0&&c[m+32]===0&&c[m+24]===0&&c[m+25]===0&&c[m+26]===0&&c[m+27]===0&&c[m+44]===0&&c[m+45]===0&&c[m+46]===0&&c[m+47]===0&&c[m+4]===0&&c[m+36]===0&&c[m+37]===0&&c[m+38]===0&&c[m+39]===0){const _=Math.max(c[m],c[m+16]),v=Math.max(c[m+1],c[m+17]),R=Math.min(c[m]+c[m+2],c[m+18]),b=Math.min(c[m+1]+c[m+3],c[m+19]);R>_&&b>v&&i.get(y)===1&&(l.push({idx:h,tid:y,vx0:_,vy0:v,vx1:R,vy1:b}),Cs.add(y))}if((g===5||g===6)&&y<0){let _=0;if(g===6){const v=c[m+7]<0?0:Math.abs(c[m+7]),b=c[m+7]>=-.001&&c[m+7]<=.1&&c[m+11]<.12&&c[m+11]>.01&&v<.1?1.2:v,w=Math.abs(c[m+7])<.01&&c[m+11]>.005&&c[m+11]<.31?2.2:1;_=3*b+c[m+21]*w*(1+Math.abs(c[m+22]))+Math.max(c[m+23],0)+2}y!==u?(s=h,f=g,u=y,d=_):g===6&&_>d&&(d=_)}else if((g===2||g===7||g===10||g===11||g===18)&&c[m+23]<0&&c[m+32]===0&&f===6&&l.length>0){const _=Math.max(c[m],0),v=Math.max(c[m+1],0),R=Math.min(c[m]+c[m+2],t),b=Math.min(c[m+1]+c[m+3],r);if(R>_&&b>v){let w,E,T,k;g===2||g===7?[w,E,T,k]=Ro(c,m):g===10?(w=c[m]+c[m+2]*.5,E=c[m+1]+c[m+3]*.5,T=k=Math.max(-c[m+23]*.5,1)):(w=c[m]+c[m+2]*.5+c[m+6],E=c[m+1]+c[m+3]*.5+c[m+7],T=k=Math.max(-c[m+23]*.5,1));const S=[Math.max(w-.76*T-p,0),Math.max(E-.6*k-p,0),Math.min(w+.76*T+p,t),Math.min(E+.6*k+p,r)];if(S[2]>S[0]&&S[3]>S[1]){const L=Math.min(_,S[0]),D=Math.min(v,S[1]),U=Math.max(R,S[2]),j=Math.max(b,S[3]),K=[S[0]-d,S[1]-d,S[2]+d,S[3]+d];for(let W=l.length-1;W>=0;W--){const O=l[W];if(!(O.idx>=s)&&O.vx0<=L&&O.vy0<=D&&O.vx1>=U&&O.vy1>=j){let X=!1,N=O.idx+1,G=0,Y=!1;for(let V=O.idx+1;V<s;){const re=V*P,de=Math.round(c[re+5]);if(de===12){Y=!1,V++;continue}if(de===8){let le=Math.round(c[re+12]);if(le<0&&(le=0),V+1+le>e&&(le=e-V-1),c[re+32]!==0){X=!0;break}const Ae=Math.max(c[re+7],0)*3+Math.max(c[re+14],0)+4;let ie=c[re],ue=c[re+1],pe=c[re]+c[re+2],Ie=c[re+1]+c[re+3];for(let ht=V+1;ht<V+1+le;ht++){const Fe=ht*P;Math.round(c[Fe+5])===12||c[Fe+2]<=0||c[Fe+3]<=0||(c[Fe]<ie&&(ie=c[Fe]),c[Fe+1]<ue&&(ue=c[Fe+1]),c[Fe]+c[Fe+2]>pe&&(pe=c[Fe]+c[Fe+2]),c[Fe+1]+c[Fe+3]>Ie&&(Ie=c[Fe+1]+c[Fe+3]))}if(pe+Ae>K[0]&&ie-Ae<K[2]&&Ie+Ae>K[1]&&ue-Ae<K[3]){X=!0;break}Y=!1,V+=1+le;continue}if(de===9){if(pm(V,V,K)){X=!0;break}Y=!1,V++;continue}const oe=c[re+20];if(oe<0?(!Y||oe!==G)&&(N=V,G=oe,Y=!0):(N=V,Y=!1),pm(V,N,K)){X=!0;break}V++}X||(hi[h]=O.tid,Qc++);break}}}}}h++}return Qc}function Ug(e,t){const r=fm(e);let n=-1,i=-1,o=-1,l=-1,s=-1,f=-1;for(let p=0;p<Ar;p++){if($c.has(p)||to.has(ut[p]))continue;const h=ut[p];if((f<0||h.used<ut[f].used)&&(f=p),h.used>t)continue;const m=h.bt!==null,g=m&&h.bw===r.w&&h.bh===r.h&&h.bf===r.format;h.valid?g&&(o<0||h.used<ut[o].used)&&(o=p):g?n<0&&(n=p):m?l<0&&(l=p):i<0&&(i=p),(s<0||h.used<ut[s].used)&&(s=p)}const u=n>=0?n:i>=0?i:o>=0?o:l>=0?l:s>=0?s:f,d=ut[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,h=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=h}else{d.bt&&(a.deleteFramebuffer(d.bfb),a.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=mn(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function Ng(e,t){t.used=++Go,t.lastFrame=Es+1,Sg(e,t.bt,t.bw,t.bh)}const _n=new Map;function Ns(e,t){const r=c[e*P+20],n=t&&t.valid?t.key:null;_n.has(r)?_n.get(r)!==n&&_n.set(r,null):_n.set(r,n)}function Ig(e,t,r,n){(!e.under||e.under.length<pa||e.under.length>Math.max(pa*4,P*64))&&(e.under=new Float32Array(Math.max(pa,P)));const i=e.under;let o=null,l=0;for(let f=0;f<ma;f++){const u=Fr[f]*P,d=c[u+20];if(d<0){const p=_n.get(d);if(!p||d===c[n*P+20])return;(o??=[])[f]=p}for(let p=0;p<P;p++)i[l+p]=c[u+p];l+=P}for(let f=0;f<zo;f+=2){const u=gt[f]*P,d=gt[f+1]*P;i.set(c.subarray(u,d),l),l+=d-u}e.underN=pa,e.picked=ma,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=n*P;e.gx=c[s],e.gy=c[s+1],e.gw=c[s+2],e.gh=c[s+3],e.gkind=c[s+5],e.key=r,e.refs=o,e.gamutP3=We?1:0,e.valid=!0}function Bg(e,t,r,n,i,o,l,s,f=null){Jc=-1;const u=Zi(e,t,r,f);if(!u)return Ns(e,null),!1;const d=[nn(),an(),Pn(),i,o,l];let p=ze===_e?.fb?Us.get(e):null,h=p||fu(e,r,n,u,f);!p&&h&&(p=vm(u,d,e));let m=!1;if(!p){m=!0,Lg(u),p=Ug(u,s);const R=!Ne||u.px0>=Z[0]&&u.px0+u.w<=Z[0]+Z[2]&&u.pb0>=Z[1]&&u.pb0+u.h<=Z[1]+Z[3];h&&!Yt&&R&&(Ig(p,u,d,e),p.valid||(h=!1))}Ns(e,p),Jc=ut.indexOf(p),Ng(u,p);const g=m&&(h||!Ko),y=em(e,r,u,g,rt,Xo,Cr,m&&!g,p.valid?p.key:null),_=y.length>0;_&&vg(y,Xo);const v=mg(e,t,r,g,Xo,Cr,f);return J0(),m||_||v?zn():(a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),vt++),!0}function zn(){a.bindFramebuffer(a.FRAMEBUFFER,ze);const e=Nc();a.viewport(0,0-e,nn(),an()),Ne?(a.enable(a.SCISSOR_TEST),a.scissor(Z[0],Z[1]-e,Z[2],Z[3])):a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),a.bindVertexArray(ta),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Qr||we),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,er),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,_a[Yi]||we),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]||we),vt++,it=null}const al=4096,ym=16384,Em=2,Og=8,Tm=140,wa=new Int32Array(Tm*5),Ot=new Int32Array(Tm*5),Br={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Or={x0:0,y0:0,x1:0,y1:0},Et=new Float32Array(4),qn=[0,0],Gr=new Int32Array(11),zr=new Int32Array(11),qr=new Int32Array(11),Xr=new Int32Array(11);function Rm(e,t,r,n){const i=e.x0+r,o=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<o||t>s||l<=i)return!1;const f=t<(e.y0+e.y1)*.5,u=f?e.r0:e.r3,d=f?e.r1:e.r2,p=f?t-o:s-t;let h=0,m=0;const g=u-r;if(g>0&&p<g){const R=g-p;h=g-Math.sqrt(Math.max(g*g-R*R,0))}const y=d-r;if(y>0&&p<y){const R=y-p;m=y-Math.sqrt(Math.max(y*y-R*R,0))}const _=i+h,v=l-m;return qn[n]=_,qn[n+1]=v,_<v}function Gg(e,t,r,n){const i=Rm(e,t,n,0),o=qn[0],l=qn[1],s=Rm(e,r,n,0),f=qn[0],u=qn[1],d=Math.max(o,f),p=Math.min(l,u);return qn[0]=d,qn[1]=p,i&&s&&d<p}function mu(e,t,r,n,i){const o=c[e+2]*.5,l=c[e+3]*.5,s=Math.min(o,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){Et[u]=Math.min(-d,s)*n;continue}const p=Math.min(d,s);if(p<=0){Et[u]=0;continue}if(s-p<.25*p)return!1;Et[u]=Math.min(p*1.25,s)*n}const f=r*n;return i.x0=c[e]*n+f,i.y0=(c[e+1]-t)*n+f,i.x1=(c[e]+c[e+2])*n-f,i.y1=(c[e+1]-t+c[e+3])*n-f,i.r0=Math.max(Et[0]-f,0),i.r1=Math.max(Et[1]-f,0),i.r2=Math.max(Et[2]-f,0),i.r3=Math.max(Et[3]-f,0),i.x0<i.x1&&i.y0<i.y1}function zg(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function Am(e,t,r,n,i,o,l){const s=t===2?c[e+7]*3+2:1;let f=Math.floor((c[e]-s)*r),u=Math.floor((c[e+1]-s)*r),d=Math.ceil((c[e]+c[e+2]+s)*r),p=Math.ceil((c[e+1]+c[e+3]+s)*r);c[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),Or.x0=Math.max(f,n),Or.y0=Math.max(u,i),Or.x1=Math.min(d,o),Or.y1=Math.min(p,l)}function qg(e,t,r,n,i,o,l,s){for(let G=0;G<4;G++)if(c[e+24+G]>0||c[e+44+G]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;Am(e,0,t,r,n,i,o);const f=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(f,u);for(let G=0;G<4;G++){const Y=c[e+36+G];if(Y<0){Et[G]=Math.min(-Y,d)*t;continue}const V=Math.min(Y,d);if(V<=0){Et[G]=0;continue}if(d-V<.25*V)return-1;Et[G]=Math.min(V*1.25,d)*t}const p=Em,h=c[e]*t,m=c[e+1]*t,g=(c[e]+c[e+2])*t,y=(c[e+1]+c[e+3])*t,_=Math.max(Math.ceil(c[e+16]*t)+1,r),v=Math.max(Math.ceil(c[e+17]*t)+1,n),R=Math.min(Math.floor(c[e+18]*t)-1,i),b=Math.min(Math.floor(c[e+19]*t)-1,o),w=Or.x0,E=Or.x1,T=Or.y0,k=Or.y1;let S=Math.ceil(h+p),L=Math.floor(g-p),D=Math.ceil(m+p),U=Math.floor(y-p);if(S<_&&(S=_),L>R&&(L=R),D<v&&(D=v),U>b&&(U=b),S<w||D<T||L>E||U>k||S>=L||D>=U)return-1;let j=Math.ceil(h+Math.max(Et[0],Et[3])),K=Math.floor(g-Math.max(Et[1],Et[2])),W=Math.ceil(m+Math.max(Et[0],Et[1])),O=Math.floor(y-Math.max(Et[3],Et[2]));if(j<S&&(j=S),K>L&&(K=L),W<D&&(W=D),O>U&&(O=U),j>K){const G=(j+K)/2|0;j=K=G<S?S:G>L?L:G}if(W>O){const G=(W+O)/2|0;W=O=G<D?D:G>U?U:G}Gr[0]=j,zr[0]=D,qr[0]=K,Xr[0]=W,Gr[1]=S,zr[1]=W,qr[1]=L,Xr[1]=O,Gr[2]=j,zr[2]=O,qr[2]=K,Xr[2]=U,Gr[3]=w,zr[3]=T,qr[3]=E,Xr[3]=D,Gr[4]=w,zr[4]=D,qr[4]=j,Xr[4]=W,Gr[5]=K,zr[5]=D,qr[5]=E,Xr[5]=W,Gr[6]=w,zr[6]=W,qr[6]=S,Xr[6]=O,Gr[7]=L,zr[7]=W,qr[7]=E,Xr[7]=O,Gr[8]=w,zr[8]=O,qr[8]=j,Xr[8]=U,Gr[9]=K,zr[9]=O,qr[9]=E,Xr[9]=U,Gr[10]=w,zr[10]=U,qr[10]=E,Xr[10]=k;let X=0,N=0;for(let G=0;G<11;G++){const Y=Gr[G],V=zr[G],re=qr[G],de=Xr[G];if(re<=Y||de<=V)continue;const oe=N*5;l[oe]=Y,l[oe+1]=V,l[oe+2]=re,l[oe+3]=de,l[oe+4]=G<3?1:0,G<3&&(X+=(re-Y)*(de-V)),N++}return X<s||X<N*ym?-1:N}function Xg(e){const t=Math.round(c[e*P+5]);return t===0||t===2}let Zc=!0,Is=!0;function Mm(e,t,r,n,i,o,l,s,f){if(!Zc)return-1;const u=e*P,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!mu(u,c[u+13],0,r,Br))return-1}else{if(e+1>=t)return-1;const Y=u+P;if(Math.round(c[Y+5])!==0||c[Y+20]!==0||c[Y+11]!==1||c[Y+22]>0||c[Y+6]>0&&c[Y+15]!==1||!zg(u,Y))return-1;for(let V=0;V<4;V++)if(c[Y+24+V]>0||c[Y+44+V]>0)return-1;if(c[Y+53]!==0||c[Y+55]!==0||c[Y+57]!==0||c[Y+59]!==0||!mu(Y,0,0,r,Br))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<ym?-1:qg(u,r,n,i,o,l,s,f);if(c[u+11]!==0||c[u+6]<=0||!mu(u,0,c[u+6],r,Br))return-1}else return-1;Am(u,d,r,n,i,o,l);const p=Or.x0,h=Or.y0,m=Or.x1,g=Or.y1,y=m>p&&g>h?(m-p)*(g-h):0;if(y<=al)return-1;const _=Em,v=h,R=g;let b=Math.ceil(Br.y0+_),w=Math.floor(Br.y1-_);const E=Math.max(Br.r0,Br.r1),T=Math.max(Br.r2,Br.r3),k=Math.max(p,Math.ceil(Br.x0+_)),S=Math.max(h,b),L=Math.min(m,Math.floor(Br.x1-_)),D=Math.min(g,w);if((L>k&&D>S?(L-k)*(D-S):0)<=2*al)return-1;let j=b+Math.ceil(E),K=w-Math.ceil(T);j>K&&(j=K=(j+K)/2|0);const W=Y=>Y<v?v:Y>R?R:Y;b=W(b),w=W(w),j=W(j),K=W(K);let O=y+al,X=-1,N=-1;const G=Math.max(j-b,w-K);for(let Y=1;Y<=32&&(Y===1||(G/Y|0)>=Og);Y*=2){let V=0,re=0;for(let de=0;de<2*Y+3;de++){let oe,le;if(b>=w){if(de>0)break;oe=v,le=R}else if(de===0)oe=v,le=b;else if(de<=Y)oe=b+((j-b)*(de-1)/Y|0),le=b+((j-b)*de/Y|0);else if(de===Y+1)oe=j,le=K;else if(de<=2*Y+1){const ue=de-Y-2;oe=K+((w-K)*ue/Y|0),le=K+((w-K)*(ue+1)/Y|0)}else oe=w,le=R;if(oe>=le)continue;let Ae=0,ie=0;if(oe>=b&&le<=w&&Gg(Br,oe,le,_)&&(Ae=Math.max(p,Math.ceil(qn[0])),ie=Math.min(m,Math.floor(qn[1]))),Ae>=ie){if(m>p){const ue=V*5;Ot[ue]=p,Ot[ue+1]=oe,Ot[ue+2]=m,Ot[ue+3]=le,Ot[ue+4]=0,V++,re+=(m-p)*(le-oe)+al}}else{if(Ae>p){const ue=V*5;Ot[ue]=p,Ot[ue+1]=oe,Ot[ue+2]=Ae,Ot[ue+3]=le,Ot[ue+4]=0,V++,re+=(Ae-p)*(le-oe)+al}if(m>ie){const ue=V*5;Ot[ue]=ie,Ot[ue+1]=oe,Ot[ue+2]=m,Ot[ue+3]=le,Ot[ue+4]=0,V++,re+=(m-ie)*(le-oe)+al}}}if(re<O&&(O=re,N=V,s.set(Ot.subarray(0,V*5),0)),X>=0&&re>=X)break;X=re}return N}function ya(e,t){Hp(e),a.drawArraysInstanced(a.TRIANGLES,0,6,t)}function Bs(e){if(!Is)return!1;const t=e*P;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function hu(e,t,r,n,i,o){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-n)<=1e-6&&Math.abs(c[l+9]-i)<=1e-6&&Math.abs(c[l+10]-o)<=1e-6}function Wg(e,t,r){const n=nn(),i=an(),o=Pn(),l=Nc(),s=Ne?Z[0]:0,f=Ne?i-(Z[1]+Z[3]):0,u=Ne?Z[0]+Z[2]:n,d=Ne?i-Z[1]:i,p=Pe&&Q===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let h=e;for(let m=e;m<t;m++){if(!Xg(m))continue;if(p){const R=m*P;if(Math.round(c[R+5])===0&&c[R+11]>0&&c[R+6]<=0&&(c[R+2]*c[R+3]*o*o<p||c[R+36]===0&&c[R+37]===0&&c[R+38]===0&&c[R+39]===0||c[R+22]!==0||c[R+23]!==0))continue}const g=Mm(m,r,o,s,f,u,d,wa,p);if(g<0)continue;m>h&&ya(h,m-h),a.enable(a.SCISSOR_TEST);let y=!1;const _=n/o,v=i/o;for(let R=0;R<g;R++){const b=R*5,w=!!(wa[b+4]&&bp());(R===0||w!==y)&&(Vt(w?Ya:it),w&&(Ls!==_||Ds!==v)&&(a.uniform2f(Jl,_,v),Ls=_,Ds=v),y=w),a.scissor(wa[b],i-wa[b+3]-l,wa[b+2]-wa[b],wa[b+3]-wa[b+1]),ya(m,1)}y&&Vt(it),Ne?a.scissor(Z[0],Z[1]-l,Z[2],Z[3]):a.disable(a.SCISSOR_TEST),h=m+1}t>h&&ya(h,t-h)}const qe=12582912,km=1048576,Sm=1572863,pt=new Map;let ro=new Float32Array(P*256);const gn=new Map;let Os=null,il=null;const _u=new Float32Array(64),gu=new Float32Array(4);function no(e){return e>qe?pt.get(e-qe):e>_l?ge.get(e-_l):e>ur?Gt.get(e-ur):e?He.get(e):null}function Lm(e,t){for(let r=0;r<t;r++){const n=r*P,i=Math.round(e[n+5]);(e[n+20]|0)>qe&&(i===4||i===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}x.layerSupported=()=>te==="webgpu"?ot()?1:0:Vr()?1:0,x.layerRender=(e,t,r,n,i,o)=>{uh(i,o)&&(i=bn,o=Kr);const l=Ir;return Re(0,()=>{const s=Ir,f=l!==s;f&&(Ir=l,ot()||vt++);try{if(ot())return tb(e,t,r,n,i,o);if(!a||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=pt.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&a.deleteFramebuffer(u.fb),u.tex&&a.deleteTexture(u.tex));const k=a.createTexture();a.bindTexture(a.TEXTURE_2D,k),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const S=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,S),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,k,0),!k||!S||a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return S&&a.deleteFramebuffer(S),k&&a.deleteTexture(k),pt.delete(e),a.bindFramebuffer(a.FRAMEBUFFER,null),0;u={tex:k,fb:S,w:t,h:r,isF16:!1},pt.set(e,u)}const d=o*P;if(ro.length<d+P&&(ro=new Float32Array(d*2+P)),d>0){if(typeof i.subarray=="function")ro.set(i.subarray(0,d),0);else for(let k=0;k<d;k++)ro[k]=i[k];Lm(ro,o)}ro.fill(0,d,d+P),Gn++;const p=c,h=ze,m=kr,g=Sr,y=Fn,_=Ne,v=Z[0],R=Z[1],b=Z[2],w=Z[3],E=Yt,T=sr;try{c=ro,ze=u.fb;const k=T>=0&&e>=km&&e<=Sm&&Math.abs(n-y)<.001&&t===m&&r===g;sr=k?0:-1,k&&Q0(o,Cr),Dt=-1,yf(o),Ef(o,0,0,0,!1,0,t,r,n)}finally{Pe?.turn?.pend.done&&!Pe.fence&&Ht(Pe),c=p,rn=-1,ei=0,ze=h,sr=T,Dt=-1,kr=m,Sr=g,Fn=y,Ne=_,Z[0]=v,Z[1]=R,Z[2]=b,Z[3]=w,Yt=E,vt++,a.bindFramebuffer(a.FRAMEBUFFER,null)}return u.gamutP3=We?1:0,Oa(qe+e),$i(qe+e),lt=!1,1}finally{f&&(Ir=s,ot()||vt++)}})||0},x.layerDestroy=e=>{Re(0,()=>{const t=pt.get(e);t&&(pt.delete(e),t.wgpuTex&&lc(t.wgpuTex),a&&(t.fb&&a.deleteFramebuffer(t.fb),t.tex&&a.deleteTexture(t.tex)),Oa(qe+e),$i(qe+e),lt=!1,iu(!0))})},x.layerReadRgba=(e,t)=>Re(0,()=>{if(te==="webgpu"||!a||(e|0)<=0||!t||!t.byteLength)return 0;const r=pt.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,i=r.h|0,o=n*4,l=o*i;if(l<=0||t.byteLength<l)return 0;const s=a.getParameter(a.READ_FRAMEBUFFER_BINDING),f=a.getParameter(a.PACK_ALIGNMENT);try{if(ka(a),a.bindFramebuffer(a.READ_FRAMEBUFFER,r.fb),a.getError()!==a.NO_ERROR)return 0;if(a.pixelStorei(a.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.FLOAT,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o,h=d*o;for(let m=0;m<o;m++){const g=u[p+m];t[h+m]=g>0?g>=1?255:Math.round(g*255):0}}}else{const u=new Uint8Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.UNSIGNED_BYTE,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{a.pixelStorei(a.PACK_ALIGNMENT,f||4),a.bindFramebuffer(a.READ_FRAMEBUFFER,s)}})||0,x.layerUploadRgba=(e,t,r,n)=>Re(0,()=>{if(te==="webgpu")return he&&he.backend&&he.backend.layerUploadRgba&&he.backend.layerUploadRgba(e|0,t|0,r|0,n)?1:0;const i=t|0,o=r|0;if(!a||(e|0)<=0||i<=0||o<=0||i>16384||o>16384||!n)return 0;const l=i*4,s=l*o;if(n.byteLength<s)return 0;let f=pt.get(e|0);if(f&&f.isF16)return 0;const u=!!(f&&f.tex&&f.fb&&f.w===i&&f.h===o);if(!u){const L=a.getParameter(a.MAX_TEXTURE_SIZE)|0;if(L<=0||i>L||o>L)return 0}const d=new Uint8Array(s);for(let L=0;L<o;L++){const D=(o-1-L)*l;d.set(n.subarray(D,D+l),L*l)}const p=a.getParameter(a.ACTIVE_TEXTURE),h=a.getParameter(a.DRAW_FRAMEBUFFER_BINDING),m=a.getParameter(a.PIXEL_UNPACK_BUFFER_BINDING),g=a.getParameter(a.UNPACK_ALIGNMENT),y=a.getParameter(a.UNPACK_FLIP_Y_WEBGL),_=a.getParameter(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=a.getParameter(a.UNPACK_ROW_LENGTH),R=a.getParameter(a.UNPACK_SKIP_ROWS),b=a.getParameter(a.UNPACK_SKIP_PIXELS);a.activeTexture(a.TEXTURE0);const w=a.getParameter(a.TEXTURE_BINDING_2D);let E=!0,T=null,k=null;try{if(!u)for(;a.getError()!==a.NO_ERROR;);if(a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),u?(a.bindTexture(a.TEXTURE_2D,f.tex),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),f.mipmaps&&a.generateMipmap(a.TEXTURE_2D)):(T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,i,o),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),k=a.createFramebuffer(),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,k),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0),E=!!T&&!!k&&a.checkFramebufferStatus(a.DRAW_FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!u&&a.getError()!==a.NO_ERROR)for(E=!1;a.getError()!==a.NO_ERROR;);}catch{E=!1}finally{a.pixelStorei(a.UNPACK_ALIGNMENT,g||4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!!y),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!_),a.pixelStorei(a.UNPACK_ROW_LENGTH,v|0),a.pixelStorei(a.UNPACK_SKIP_ROWS,R|0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,b|0),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,m),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,h)}let S=w;return u||(E?(f&&(S===f.tex&&(S=null),f.fb&&a.deleteFramebuffer(f.fb),f.tex&&a.deleteTexture(f.tex)),f={tex:T,fb:k,w:i,h:o,isF16:!1,f16Oom:!1},pt.set(e|0,f)):(k&&a.deleteFramebuffer(k),T&&a.deleteTexture(T))),a.bindTexture(a.TEXTURE_2D,S),a.activeTexture(p),E?(f.gamutP3=We?1:0,Oa(qe+(e|0)),$i(qe+(e|0)),lt=!1,1):0})||0;const fr=new Map;let Kg=1;function ef(e,t=!1){if(!fr.size)return;const r=[...fr.entries()];fr.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||H||!xe)return;const i=()=>{for(let o=0;o<n.length&&!(H||!xe);o++)xe(ms,n[o],-1);H||x.requestFrame()};t?queueMicrotask(i):i()}x.layerReadStart=e=>{const t=e|0;if(t<=0||H)return 0;const r=pt.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,i=r.h|0,o=Kg++;if(ot()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Rt,cancelled:!1,notified:!1,data:null,w:n,h:i};return fr.set(o,u),W_(t).then(d=>{if(!(u.cancelled||u.notified||H||fr.get(o)!==u)){if(u.deviceGen!==Rt||!d||!d.px){fr.delete(o),u.notified=!0,xe&&xe(ms,o,-1),x.requestFrame();return}u.data=d.px,u.notified=!0,xe&&xe(ms,o,d.px.byteLength),x.requestFrame()}},()=>{u.cancelled||u.notified||H||fr.get(o)!==u||(fr.delete(o),u.notified=!0,xe&&xe(ms,o,-1),x.requestFrame())}),o}const l=new Uint8Array(n*i*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:Rt,cancelled:!1,notified:!1,data:l,w:n,h:i};return fr.set(o,f),queueMicrotask(()=>{f.cancelled||f.notified||H||fr.get(o)!==f||(f.notified=!0,xe&&xe(ms,o,l.byteLength),x.requestFrame())}),o},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=fr.get(r);if(!n||n.cancelled||!n.data)return 0;const i=n.data.byteLength;return t.byteLength<i?0:(t.set(n.data),n.data=null,fr.delete(r),i)},x.layerReadCancel=e=>{const t=e|0,r=fr.get(t);r&&(r.cancelled=!0,r.data=null,fr.delete(t))},x.layerReadRgbaAsync=async e=>{if(ot())return W_(e|0);const t=pt.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Hg=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Vg=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 invar_res;
uniform vec4 u_data[16];
uniform vec4 u_flip;
uniform sampler2D u_tex0;
uniform sampler2D u_tex1;
uniform sampler2D u_tex2;
uniform sampler2D u_tex3;
vec4 invar_u(int i) { return u_data[clamp(i, 0, 15)]; }
vec2 _iv_uv(vec2 uv, float fl) { return vec2(uv.x, mix(uv.y, 1.0 - uv.y, fl)); }
vec4 invar_tex0(vec2 uv) { return textureLod(u_tex0, _iv_uv(uv, u_flip.x), 0.0); }
vec4 invar_tex0_lod(vec2 uv, float lod) { return textureLod(u_tex0, _iv_uv(uv, u_flip.x), lod); }
vec4 invar_tex1(vec2 uv) { return textureLod(u_tex1, _iv_uv(uv, u_flip.y), 0.0); }
vec4 invar_tex1_lod(vec2 uv, float lod) { return textureLod(u_tex1, _iv_uv(uv, u_flip.y), lod); }
vec4 invar_tex2(vec2 uv) { return textureLod(u_tex2, _iv_uv(uv, u_flip.z), 0.0); }
vec4 invar_tex2_lod(vec2 uv, float lod) { return textureLod(u_tex2, _iv_uv(uv, u_flip.z), lod); }
vec4 invar_tex3(vec2 uv) { return textureLod(u_tex3, _iv_uv(uv, u_flip.w), 0.0); }
vec4 invar_tex3_lod(vec2 uv, float lod) { return textureLod(u_tex3, _iv_uv(uv, u_flip.w), lod); }
`,Yg=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function Dm(e){if(!a||!e||!e.src)return!1;const t=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(t,Hg),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS))return a.deleteShader(t),!1;const r=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(r,Vg+e.src+Yg),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return console.error("invar custom shader compile failed:",a.getShaderInfoLog(r)),a.deleteShader(t),a.deleteShader(r),!1;const n=a.createProgram();return a.attachShader(n,t),a.attachShader(n,r),a.linkProgram(n),a.deleteShader(t),a.deleteShader(r),a.getProgramParameter(n,a.LINK_STATUS)?(e.prog&&a.deleteProgram(e.prog),e.prog=n,e.uRes=a.getUniformLocation(n,"invar_res"),e.uData=a.getUniformLocation(n,"u_data"),e.uFlip=a.getUniformLocation(n,"u_flip"),e.uTex=[a.getUniformLocation(n,"u_tex0"),a.getUniformLocation(n,"u_tex1"),a.getUniformLocation(n,"u_tex2"),a.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",a.getProgramInfoLog(n)),a.deleteProgram(n),!1)}function xu(){const e=he&&!he.lost?he.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function vu(e){if(!e)return;a&&e.prog&&a.deleteProgram(e.prog),e.prog=null;const t=xu();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>Re(0,()=>{if(H||!$||e<=0||typeof t!="string"||!t)return 0;const n={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(te==="webgpu"||te==="pending"){const i=te==="webgpu"?xu():null;if(n.wgsl&&(te==="pending"||i&&i.shaderCreate(n)))return vu(gn.get(e)),gn.set(e,n),1;if(n.wgpu=null,!$n("wgpu-custom-shader",te==="webgpu"||ls,!0))return 0}return!a||!Dm(n)?0:(vu(gn.get(e)),gn.set(e,n),1)})||0,x.shaderDestroy=e=>{Re(0,()=>{const t=gn.get(e);t&&(gn.delete(e),vu(t))})},x.shaderRun=(e,t,r,n,i,o,l,s,f)=>Re(0,()=>{if(te==="webgpu"){const b=gn.get(e);if(!b||e<=0||t<=0||r<=0||n<=0)return 0;const w=xu(),E=w&&b.wgsl?w.shaderRun(b,t,r,n,i,o,l,s,f):-1;if(E!==-1)return E?1:0;if(te==="webgpu"&&!$n("wgpu-custom-shader",!0,!0))return 0}if(te==="pending"||!a||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=qe+t;for(let b=0;b<u;b++){const w=l[b]|0;if(w===d)return 0;if(w>=qe){const E=pt.get(w-qe);if(!E||!E.tex)return 0}}const p=gn.get(e);if(!p||!p.prog&&!Dm(p))return 0;il===null&&(il=!!a.getExtension("EXT_color_buffer_float"));let h=pt.get(t);const m=!h||h.w!==r||h.h!==n,g=!m&&!!h.f16Oom,y=(f&1)!==0&&il&&!g,_=(f&2)!==0;if(m||h.isF16!==y||!!h.mipmaps!==_){const b=_?32-Math.clz32(Math.max(r,n)):1;h&&(h.fb&&a.deleteFramebuffer(h.fb),h.tex&&a.deleteTexture(h.tex));let w=y,E=!1,T=null,k=null;if(w){ka(a),T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,b,a.RGBA16F,r,n);let S=!1,L=!1,D;for(;(D=a.getError())!==a.NO_ERROR;)D===a.OUT_OF_MEMORY?S=!0:L=!0;let U=a.FRAMEBUFFER_UNSUPPORTED;if(!S&&!L){for(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,_?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),k=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0);(D=a.getError())!==a.NO_ERROR;)D===a.OUT_OF_MEMORY?S=!0:L=!0;!S&&!L&&(U=a.checkFramebufferStatus(a.FRAMEBUFFER))}if(S||L||U!==a.FRAMEBUFFER_COMPLETE)for(k&&a.deleteFramebuffer(k),T&&a.deleteTexture(T),T=null,k=null,w=!1,S&&!L?E=!0:il=!1;a.getError()!==a.NO_ERROR;);}if(!T&&(T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,b,a.RGBA8,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,_?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),k=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.deleteFramebuffer(k),a.deleteTexture(T),a.bindFramebuffer(a.FRAMEBUFFER,null),0;h={tex:T,fb:k,w:r,h:n,isF16:w,mipmaps:_,f16Oom:E},pt.set(t,h)}Os||(Os=a.createVertexArray()),_u.fill(0);const v=Math.min(64,Math.max(0,o|0));for(let b=0;b<v;b++)_u[b]=i[b];gu.fill(0);const R=[we,we,we,we];for(let b=0;b<u;b++){const w=l[b]|0;if(w<=0)continue;const E=no(w);E&&E.tex&&(R[b]=E.tex,w>qe&&(gu[b]=1))}a.bindFramebuffer(a.FRAMEBUFFER,h.fb),a.viewport(0,0,r,n),a.disable(a.SCISSOR_TEST),a.disable(a.BLEND),Vt(p.prog),p.uRes&&a.uniform2f(p.uRes,r,n),p.uData&&a.uniform4fv(p.uData,_u),p.uFlip&&a.uniform4fv(p.uFlip,gu);for(let b=0;b<4;b++)a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,R[b]),p.uTex[b]&&a.uniform1i(p.uTex[b],b);a.bindVertexArray(Os),a.drawArrays(a.TRIANGLES,0,3),_&&(a.bindTexture(a.TEXTURE_2D,h.tex),a.generateMipmap(a.TEXTURE_2D));for(let b=0;b<4;b++)a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,we);return a.activeTexture(a.TEXTURE0),a.bindVertexArray(null),Vt(null),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),it=null,vt++,h.gamutP3=void 0,Oa(qe+t),$i(qe+t),lt=!1,1})||0;let bu=null,ol=null,ll=null,sl=null,cl=null,mt=null;function jg(){if(bu===a&&ol&&ll&&sl&&cl)return!0;bu=null,ol=null,ll=null,sl=null,cl=null,mt=null;const e=`#version 300 es
precision highp float;
layout(location=0) in vec2 a_pos;
layout(location=1) in vec2 a_uv;
uniform vec4 u_view;
out vec2 v_uv;
out vec2 v_ndc;
void main() {
  vec2 p = vec2((a_pos.x - u_view.x) * u_view.z, -(a_pos.y - u_view.y) * u_view.w);
  gl_Position = vec4(p, 0.0, 1.0);
  v_uv = a_uv;
  v_ndc = p;
}`,t=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec2 v_ndc;
uniform vec4 u_sel1;
uniform vec4 u_sel2;
uniform vec4 u_tint;
uniform vec4 u_params;
uniform vec2 u_flip;
uniform sampler2D u_t0;
uniform sampler2D u_t1;
out vec4 o_col;
void main() {
  vec2 uv0 = vec2(v_uv.x, u_flip.x > 0.5 ? (1.0 - v_uv.y) : v_uv.y);
  vec4 c = u_params.y > 0.5 ? texture(u_t0, uv0) : vec4(1.0);
  c = vec4(c.rgb * u_tint.rgb, c.a);
  float mode = u_params.x;
  float alpha = u_tint.a;
  if (mode > 1.5) {
    float a = c.a * alpha;
    o_col = vec4(a, a, a, a);
    return;
  }
  float f = 1.0;
  float s1 = dot(u_sel1, vec4(1.0));
  float s2 = dot(u_sel2, vec4(1.0));
  if (s1 > 0.5 || s2 > 0.5) {
    vec2 scr = vec2(v_ndc.x * 0.5 + 0.5, u_flip.y > 0.5 ? (v_ndc.y * 0.5 + 0.5) : (0.5 - v_ndc.y * 0.5));
    vec4 m = texture(u_t1, clamp(scr, vec2(0.0), vec2(1.0)));
    if (s1 > 0.5) f *= dot(m, u_sel1);
    if (s2 > 0.5) f *= dot(m, u_sel2);
  }
  c *= alpha * f;
  if (mode > 0.5) {
    o_col = vec4(vec3(1.0 - c.a) + c.rgb, 1.0);
    return;
  }
  o_col = c;
}`,r=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(r,e),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return a.deleteShader(r),!1;const n=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(n,t),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))return a.deleteShader(r),a.deleteShader(n),!1;const i=a.createProgram();return a.attachShader(i,r),a.attachShader(i,n),a.linkProgram(i),a.deleteShader(r),a.deleteShader(n),a.getProgramParameter(i,a.LINK_STATUS)?(ol=i,mt={view:a.getUniformLocation(i,"u_view"),sel1:a.getUniformLocation(i,"u_sel1"),sel2:a.getUniformLocation(i,"u_sel2"),tint:a.getUniformLocation(i,"u_tint"),params:a.getUniformLocation(i,"u_params"),flip:a.getUniformLocation(i,"u_flip"),t0:a.getUniformLocation(i,"u_t0"),t1:a.getUniformLocation(i,"u_t1")},ll=a.createVertexArray(),sl=a.createBuffer(),cl=a.createBuffer(),bu=a,!0):(a.deleteProgram(i),!1)}function _i(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,n,i,o,l,s,f,u)=>Re(0,()=>{if(te==="webgpu")return he&&he.backend&&he.backend.meshDrawBatch(e,t,r,n,i,o,l,s,f,u)?1:0;if(!a||e<=0||t<=0||r<=0||o<0||s<0||u<0||o>0&&(!i||i.length<o*4)||s>0&&(!l||l.length<s)||u>0&&(!f||f.length<u*24))return 0;const d=qe+e;for(let m=0;m<u;m++){const g=m*24,y=_i(f[g]),_=_i(f[g+1]),v=_i(f[g+2]),R=_i(f[g+3]),b=_i(f[g+4]),w=_i(f[g+5]),E=_i(f[g+6]);if(y===null||_===null||v===null||R===null||b===null||w===null||E===null||R===d||b===d||w<0||w>6||E<0||E>2||_<3||y<0||_>s-y||v<0||v>=o)return 0;const T=o-v;for(let k=0;k<_;k++){const S=l[y+k];if(S<0||S>=T)return 0}}if(!jg())return 0;let p=pt.get(e);if(p&&p.isF16)return 0;let h=!1;if(!p||p.w!==t||p.h!==r){h=!0,p&&(p.fb&&a.deleteFramebuffer(p.fb),p.tex&&a.deleteTexture(p.tex));const m=a.createTexture();a.bindTexture(a.TEXTURE_2D,m),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const g=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,g),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,m,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return a.deleteFramebuffer(g),a.deleteTexture(m),a.bindFramebuffer(a.FRAMEBUFFER,null),0;p={tex:m,fb:g,w:t,h:r,isF16:!1,f16Oom:!1},pt.set(e,p)}if(a.bindFramebuffer(a.FRAMEBUFFER,p.fb),a.viewport(0,0,t,r),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),(n||h)&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),u>0&&o>0&&s>0&&i&&l){a.enable(a.BLEND),Vt(ol),a.bindVertexArray(ll),a.bindBuffer(a.ARRAY_BUFFER,sl),a.bufferData(a.ARRAY_BUFFER,i.subarray(0,o*4),a.STREAM_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,cl),a.bufferData(a.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),a.STREAM_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),mt.t0&&a.uniform1i(mt.t0,0),mt.t1&&a.uniform1i(mt.t1,1);let m=-1,g=-1;for(let y=0;y<u;y++){const _=y*24,v=f[_]|0,R=f[_+1]|0,b=f[_+2]|0;if(R<3||v<0||v+R>s||b<0||b>=o)continue;const w=f[_+3]|0,E=f[_+4]|0;let T=f[_+5]|0;if((T<0||T>6)&&(T=0),T!==m&&(T===0?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)):T===1?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.DST_COLOR,a.ZERO,a.ZERO,a.ONE)):T===2?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)):(a.colorMask(T===3,T===4,T===5,T===6),a.blendEquationSeparate(a.MAX,a.MAX),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)),m=T),b!==g){const L=b*16;a.vertexAttribPointer(0,2,a.FLOAT,!1,16,L),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,L+8),g=b}mt.view&&a.uniform4f(mt.view,f[_+8],f[_+9],f[_+10],f[_+11]),mt.sel1&&a.uniform4f(mt.sel1,f[_+12],f[_+13],f[_+14],f[_+15]),mt.sel2&&a.uniform4f(mt.sel2,f[_+16],f[_+17],f[_+18],f[_+19]),mt.tint&&a.uniform4f(mt.tint,f[_+20],f[_+21],f[_+22],f[_+7]),mt.params&&a.uniform4f(mt.params,f[_+6],w>0?1:0,0,0),mt.flip&&a.uniform2f(mt.flip,w>qe?1:0,E>qe?1:0);const k=w>0?no(w):null,S=E>0?no(E):null;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,k&&k.tex?k.tex:we),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,S&&S.tex?S.tex:we),a.drawElements(a.TRIANGLES,R,a.UNSIGNED_INT,v*4)}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,we),a.bindVertexArray(null),a.bindBuffer(a.ARRAY_BUFFER,null),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),Vt(null)}return a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),p.mipmaps&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,p.tex),a.generateMipmap(a.TEXTURE_2D),a.bindTexture(a.TEXTURE_2D,we)),it=null,vt++,p.gamutP3=void 0,Oa(qe+e),$i(qe+e),lt=!1,1})||0;const vr=512,tf=16,Fm=new Float64Array(vr);let Pm=0;for(let e=0;e<vr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(vr-1)));Fm[e]=t,Pm+=t*t}const $g=.5*Math.sqrt(vr*Pm),rf=new Float64Array(vr),nf=new Float64Array(vr),Cm=new Float32Array(vr),wu=new Float64Array(tf),Um=new Int32Array(tf),Nm=new Int32Array(tf);let xn=0,fl=0,af=8,yu=0,Eu=0,jt=0,of=null,vn=null,lf=null,Gs=0,Tu=0,Ru=0,ao=null;const Im=16e3,ul=16e3,Bm=new Int16Array(ul);let dl=0,sf=0,io=0,pl=0,zs=0,Au=!1,Mu=0,ku=0,Om=0,Gm=1,zm=0,qm=0,Xm=0,Wm=0,Km=1,Hm=0,Vm=0,Ym=0,jm=0,cf=0,Su=0,ff=0,Lu=0,uf=0,Du=0,df=0,Fu=0,qs=null,Xs=null,pf=null,Ws=null;function Qg(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,i=Math.min(6400,r*.45);n>i*.5&&(n=i*.5);const o=(vr>>1)-1,l=i/n,s=r/vr;let f=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:f+1;p>o-d&&(p=o-d),p<1&&(p=1);const h=n*Math.pow(l,(u+1)/t);let m=Math.floor(h/s+.5);m<p&&(m=p),m>o-d&&(m=o-d),Um[u]=p,Nm[u]=m,f=m}}function Jg(e,t){const r=vr;for(let n=1,i=0;n<r;n++){let o=r>>1;for(;i&o;o>>=1)i^=o;if(i^=o,n<i){const l=e[n];e[n]=e[i],e[i]=l;const s=t[n];t[n]=t[i],t[i]=s}}for(let n=2;n<=r;n<<=1){const i=-2*Math.PI/n,o=Math.cos(i),l=Math.sin(i),s=n>>1;for(let f=0;f<r;f+=n){let u=1,d=0;for(let p=0;p<s;p++){const h=f+p,m=h+s,g=e[m]*u-t[m]*d,y=e[m]*d+t[m]*u;e[m]=e[h]-g,t[m]=t[h]-y,e[h]+=g,t[h]+=y;const _=u*o-d*l;d=u*l+d*o,u=_}}}}function Pu(){yu=0,Eu=0,wu.fill(0),Tu=0,Ru=0,dl=0,sf=0,io=0,pl=0,zs=0,Au=!1,Mu=0,ku=0,cf=0,Su=0,ff=0,Lu=0,uf=0,Du=0,df=0,Fu=0}function $m(e,t,r){const n=2*Math.PI*t/e,i=Math.cos(n),l=Math.sin(n)/(2*r),s=1+l;return[(1-i)*.5/s,(1-i)/s,(1-i)*.5/s,-2*i/s,(1-l)/s]}function Qm(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>Im;if(n&&Om!==r){const o=Math.min(6500,r*.45);[Gm,zm,qm,Xm,Wm]=$m(r,o,.541196100146197),[Km,Hm,Vm,Ym,jm]=$m(r,o,1.3065629648763766),Om=r}const i=Im/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-Mu+.995*ku;Mu=l,ku=s;let f=s;if(n){const u=Gm*f+zm*cf+qm*Su-Xm*ff-Wm*Lu;Su=cf,cf=f,Lu=ff,ff=u;const d=Km*u+Hm*uf+Vm*Du-Ym*df-jm*Fu;Du=uf,uf=u,Fu=df,df=d,f=d}for(Au||(zs=f,Au=!0,pl=0),pl+=i;pl>=1;){pl-=1;let u=i>0?1-pl/i:1;u<0?u=0:u>1&&(u=1);let d=zs+(f-zs)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),io>=ul&&(dl=(dl+1)%ul,io=ul-1),Bm[sf]=p,sf=(sf+1)%ul,io++}zs=f}}function Cu(){if(Xs){try{Xs.port.onmessage=null,Xs.disconnect()}catch{}Xs=null}if(pf){try{URL.revokeObjectURL(pf)}catch{}pf=null}if(qs){try{qs.onaudioprocess=null,qs.disconnect()}catch{}qs=null}if(Ws){try{Ws.disconnect()}catch{}Ws=null}if(ao&&(ao(),ao=null),Gs&&(cancelAnimationFrame(Gs),Gs=0),of){for(const e of of.getTracks())try{e.stop()}catch{}of=null}if(lf=null,vn){const e=vn;vn=null;try{e.close().catch(()=>{})}catch{}}}function Jm(){xe&&xe(T1,xn,fl),x.requestFrame()}function oo(e){xn=e,e!==2&&Pu(),fl++,Jm()}function Zm(e){if(H||e!==jt||xn!==2||!lf)return;lf.getFloatTimeDomainData(Cm);let t=0,r=0;for(let n=0;n<vr;n++){let i=Cm[n];Number.isFinite(i)?i>4?i=4:i<-4&&(i=-4):i=0;const o=i-Tu+.995*Ru;Tu=i,Ru=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),rf[n]=o*Fm[n],nf[n]=0}yu=Math.min(1,Math.max(0,Math.sqrt(t/vr))),Eu=Math.min(1,Math.max(0,r)),Jg(rf,nf);for(let n=0;n<af;n++){const i=Um[n],o=Nm[n];let l=0;for(let s=i;s<=o;s++)l+=rf[s]*rf[s]+nf[s]*nf[s];wu[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/$g:0))}fl++,Jm(),Gs=requestAnimationFrame(()=>Zm(e))}x.micStart=e=>{if(H)return 0;const t=Math.max(1,Math.min(tf,e|0));jt++;const r=jt;Cu(),af=t,Pu(),xn=1,fl++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!H&&r===jt&&oo(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(H||r!==jt)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(H||r!==jt){for(const m of o.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of o.getTracks())try{m.stop()}catch{}oo(4);return}const s=new l,f=s.createMediaStreamSource(o),u=s.createAnalyser();u.fftSize=vr,u.smoothingTimeConstant=0,f.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const m=s.createScriptProcessor(2048,1,1),g=s.createGain();return g.gain.value=0,m.onaudioprocess=y=>{if(r!==jt||xn!==2)return;const _=y.inputBuffer;_&&_.numberOfChannels>0&&Qm(_.getChannelData(0),s.sampleRate||48e3)},f.connect(m),m.connect(g),g.connect(s.destination),qs=m,Ws=g,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',g=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));pf=g,s.audioWorklet.addModule(g).then(()=>{if(r!==jt||!vn)return;const y=new AudioWorkletNode(s,"invar-mic-pcm"),_=s.createGain();_.gain.value=0,y.port.onmessage=v=>{r!==jt||xn!==2||v.data&&v.data.length&&Qm(v.data,s.sampleRate||48e3)},f.connect(y),y.connect(_),_.connect(s.destination),Xs=y,Ws=_}).catch(()=>{r!==jt||!vn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");of=o,vn=s,lf=u,Qg(s.sampleRate||48e3,af);for(const m of o.getAudioTracks())m.addEventListener("ended",()=>{r===jt&&(xn===1||xn===2)&&(Cu(),oo(5))},{once:!0});const h=()=>{H||r!==jt||xn===2||!vn||vn.state!=="running"||(ao&&(ao(),ao=null),oo(2),Gs=requestAnimationFrame(()=>Zm(r)))};if(s.state==="running")h();else{const m=()=>{r!==jt||!vn||typeof vn.resume=="function"&&vn.resume().then(()=>h()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const g=()=>m();window.addEventListener("pointerdown",g,{passive:!0}),window.addEventListener("keydown",g,{passive:!0}),ao=()=>{window.removeEventListener("pointerdown",g),window.removeEventListener("keydown",g)}}m()}}).catch(o=>{if(H||r!==jt)return;const l=o&&o.name?o.name:"";oo(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{jt++,Cu(),xn=0,Pu(),fl++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(af,Math.max(0,(t|0)-4));e[0]=xn,e[1]=fl,e[2]=yu,e[3]=Eu;for(let n=0;n<r;n++)e[4+n]=wu[n];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||io<=0)return 0;const r=(t|0)>>1,n=Math.min(io,r);for(let i=0;i<n;i++){const o=Bm[dl]&65535;dl=(dl+1)%ul,e[i*2]=o&255,e[i*2+1]=o>>8&255}return io-=n,n*2};const Uu=Math.PI/180;let lo=0,Ea=0,gi=0,Nu=0,Iu=0,Bu=0,mf=null,hf=-1,Ks=0;function Ou(){Nu=0,Iu=0,Bu=0}function eh(){if(Ks){try{clearTimeout(Ks)}catch{}Ks=0}}function _f(){if(eh(),mf&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",mf)}catch{}mf=null,hf=-1}function th(){xe&&xe(R1,Ea,gi),x.requestFrame()}function gf(e){Ea=e,e!==2&&Ou(),gi++,th()}function rh(e){const t=r=>{if(e!==lo)return;eh();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,i=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(i)&&!Number.isFinite(o)){_f(),gf(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(hf>=0&&l-hf<15)return;hf=l,Nu=Number.isFinite(n)?n*Uu:0,Iu=Number.isFinite(i)?i*Uu:0;let s=Number.isFinite(o)?o:0;s=(s%360+360)%360,s>180&&(s-=360),Bu=s*Uu,Ea=2,gi++,th()};mf=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(Ks=setTimeout(()=>{Ks=0,!(e!==lo||Ea!==1)&&(_f(),gf(4))},1e3))}x.tiltStart=()=>{lo++;const e=lo;_f(),Ou();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return Ea=4,gi++,0;if(Ea=1,gi++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===lo&&(n==="granted"?rh(e):gf(3))}).catch(()=>{e===lo&&gf(3)})}catch{return Ea=3,gi++,0}return 1}return rh(e),1},x.tiltStop=()=>{lo++,_f(),Ea=0,Ou(),gi++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=Ea,e[1]=gi,e[2]=Nu,e[3]=Iu,e[4]=Bu,5);const Zg=512;let xi=0,Wr=0,Ta=0,xf=0,vi=null,vf="[]",bf=0;const bi=new Map;let br=[],Gu=!1;function ex(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function Hs(){Gu||(Gu=!0,Promise.resolve().then(()=>{Gu=!1,xe&&xe(A1,Wr,Ta),x.requestFrame()}))}function nh(){const e=[],t=vi&&vi.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function zu(){return JSON.stringify(nh().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function ah(){bi.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(bi.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),bi.clear(),vi)try{vi.onstatechange=null}catch{}vi=null,vf="[]",br=[],xf=0}function tx(e,t,r){if(t!==xi||Wr!==1||!bi.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const i=ex(n[0]);if(i===0||i!==n.length)return;for(let s=1;s<i;s++)if(n[s]>=128)return;if(br.length>=Zg*3){xf++,Hs();return}const o=i*16777216+n[0]*65536+(i>1?n[1]:0)*256+(i>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();br.push(e,o,l),Hs()}x.midiStart=()=>{if(Wr===1)return 1;xi++;const e=xi;ah();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Wr=2,Ta++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return Wr=3,Ta++,0}return Wr=1,Ta++,Promise.resolve(n).then(i=>{if(e===xi){vi=i;try{i.onstatechange=()=>{if(e!==xi||Wr!==1)return;const o=zu();o!==vf&&(vf=o,Ta++,Hs())}}catch{}vf=zu(),Ta++,Hs()}},i=>{e===xi&&(Wr=i&&i.name==="NotSupportedError"?2:3,Ta++,Hs())}),1},x.midiStop=()=>{xi++,ah(),Wr=0,Ta++},x.midiInputs=()=>Wr===1&&vi?zu():"[]",x.midiOpen=e=>{if(Wr!==1||!vi)return 0;const t=nh().find(o=>String(o.id)===String(e));if(!t)return 0;bf=bf>=2147483646?1:bf+1;const r=bf,n=xi,i=o=>tx(r,n,o);try{t.addEventListener("midimessage",i);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return bi.set(r,{port:t,listener:i}),r},x.midiClose=e=>{const t=bi.get(e);if(!t)return;bi.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(bi.forEach(i=>{i.port===t.port&&(r=!0)}),!r)try{const i=t.port.close&&t.port.close();i&&i.catch&&i.catch(()=>{})}catch{}const n=[];for(let i=0;i<br.length;i+=3)br[i]!==e&&n.push(br[i],br[i+1],br[i+2]);br=n},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,br.length/3);e[0]=Wr,e[1]=Ta,e[2]=xf,e[3]=n,xf=0;for(let i=0;i<n*3;i++)e[4+i]=br[i];return br=br.slice(n*3),4+n*3};function wf(e){try{e()}catch(t){try{console.error(t)}catch{}}}function rx(){const e=o0;if(o0=null,e&&wf(e),os.size>0){const t=Array.from(os);os.clear();for(const r of t)wf(r.fn)}}function qu(){return $e.isLost()?!1:(is=typeof performance<"u"&&performance.now?performance.now():0,Ni||(Ni=!0,Q===0&&(mc=!0,Xn=null,rx())),!0)}let Xn=null;function ml(e,t=-1,r=0){if(!(!Xn||Q!==0||Ni))try{Xn(e,t,r)}catch{}}const nx={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},Vs={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},ax={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{Xn=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const i=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=i!==""&&i!==Vs.runtime,s=o!==""&&o!==Vs.start;let f=!1,u=!1,d=-1,p=-1,h=-1,m=0,g=t&&t.textContent||(l?i:Vs.runtime),y,_;r&&g&&r.setAttribute("aria-valuetext",g);const v=(b,w=-1,E=0)=>{if(f||u&&b!=="ready")return;const T=nx[b];if(T===void 0||T<d)return;let k=ax[b],S="";if(b==="shaders"&&w>=0&&E>0){if(E!==m)m=E,h=-1;else if(T===d&&w<h)return;const U=Math.min(w,E);h=Math.max(h,U),k=.65+U/E*.29,S=s?o:`Compiling shaders \xB7 ${U}/${E}`}else b!=="ready"&&(S=T<=3?l?i:Vs[b]:s?o:Vs[b]);const L=b!=="ready"&&k!=null;let D=k==null?null:Math.max(0,Math.min(100,Math.round(k*100)));D!==null&&(b!=="ready"&&D>=100&&(D=99),D<p&&(D=p),p=D),d=T,e&&(D===null?y!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),y=null,_=null):(D!==y||L!==_)&&(e.className=L?"run":"",e.style.width=D+"%",r?.setAttribute("aria-valuenow",""+D),y=D,_=L)),S&&S!==g&&(t&&(t.textContent=S),r?.setAttribute("aria-valuetext",S),g=S),b==="ready"&&(f=!0,Xn===v&&(Xn=null))},R=()=>{u=!0,Xn===v&&(Xn=null)};return x.setBootStage(v),{step:v,stop:R}},x.isShaderWaiting=()=>!H&&(rr!==0||te==="pending"&&xc()||te==="webgpu"&&(!mc||hc>0||he?.glassAwaited?.())),x.setOnFirstPresented=e=>{mc?typeof e=="function"&&wf(e):o0=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(mc)return wf(e),()=>{};const t={fn:e};return os.add(t),()=>{os.delete(t)}};function Xu(e=!1){return e&&!Ur?!1:hh(ui,()=>ix(e))}function ix(e){const t=ui,r=Vo,n=Yo,i=jo;Q===0&&Pe===void 0&&t>0&&Mn===null&&(Pe=eg());let o=Q===0&&Pe,l=!1;if(o){if(a.isContextLost())return Ht(o),!1;if(!O0()||typeof requestAnimationFrame!="function")Ht(o),o.fence?.draw&&(Io(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(Bo())return Ht(o),Xt=Ze=!0,!1;if(o.fence){const E=o.fence.sync;if(B0(o.fence))E&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<Dc)return xs();o.overdue=!0,Io(o.fence,!1)}o.fence.draw&&Ht(o),o.fence.failed?(l=!0,o=Pe=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}sr=1,Xo=Z0(),Ko=(e||Ho)&&Wo===Sa,Ho=!1,Wo=Sa,(!o||!Xt||rn!==Gn||ei!==se)&&(Cr++,Q0(t,Cr));const s=Mp(t,se,!!o);if(o&&a.isContextLost())return Ht(o),!1;o?.turn&&!s.includes(o.turn.pend)&&Ht(o);const f=Q===0&&!Ni&&Xn!==null;if(t>0&&s.length>0&&!l&&O0()&&!(a.isContextLost&&a.isContextLost())&&(Q===0?typeof requestAnimationFrame=="function":!!(J[Q]&&!J[Q].closed&&typeof J[Q].win.requestAnimationFrame=="function"))){Sp(s);const T=typeof performance<"u"&&performance.now?performance.now():0;let k=0,S;for(let L=0;L<s.length;L++){const D=s[L],U=o&&o.overdue&&!D.done&&D.fence?.sync;Lp(D)?(k++,U&&!D.fence.failed&&(o.overdue=!1)):S=D}if(o){if(s.some(L=>L.fence?.failed))Ht(o),o=Pe=null;else{if(S)return Ht(o),o.fence=S.fence,o.started=T,f&&ml("shaders",-1,s.length),xs();if(rg(s,o))return xs()}if(a.isContextLost())return!1;if(o=Pe,o&&s.links)return xs()}else if(k<s.length){f&&ml("shaders",ln()?k:-1,s.length),(!qt||k>Ui)&&(qt=T||Number.MIN_VALUE,Ui=k),Q===0&&Bo()&&(aa=!0);const L=ln()?q1:Dc;if(!(qt>0&&T>qt&&T-qt>=L))return xs()}else f&&ln()&&ml("shaders",k,s.length);!o&&Q===0&&Pe===null&&!l&&qt>0&&!aa&&!Bo()&&k===s.length&&Pp()&&!s.some(L=>L.fence?.failed)&&T>qt&&T-qt>=X1&&(Pe=Cp())}hs(),qt=0,Ui=0,aa=!1,s.links&&N0(s,!1),Z1(s),f&&ml("draw"),pu(t,$.width/se,$.height/se,se),nl=!0;let u=cr;cr=!1;const d=!Bt||Ze||hn||Xt;Xt=!1,d&&(u=!1);const p=u&&!lt&&!Vc();u&&!p&&(!lt||!_e||_e.w!==$.width||_e.h!==$.height||Vc())&&(u=!1,Ze=!0);const h=!d&&!Ze&&va,m=Lt.length,g=h?[]:null;if(h){for(let E=0;E<dt;E++){const T=Ue[E];T.active&&T.settleLeft>0&&Lt.push([T.cx-T.hx-4,T.cy-T.hy-4,T.hx*2+8,T.hy*2+8])}for(const E of ee.slots)E.who!==0&&E.settleLeft>0&&Lt.push([E.cx-E.hx-2,E.cy-E.hy-2,E.hx*2+4,E.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,Ze=!0);const y=d||Ze,_=!!(_e&&_e.w===$.width&&_e.h===$.height&&!a.isContextLost()&&Mn===null&&!ba&&ct<0),v=!!(y&&o&&o.used&&!a.isContextLost()),R=v||y&&_||p;if((!y||R)&&Rg(v),!_e||y&&!R)return Bt=!1,Ze=!1,Lt=[],lt=!1,ze=null,yf(t),di=!1,Ef(t,r,n,i,!1),nl=!1,hn=Yt,tu(!0,Cr),Xc(),qu();const b=sm(!y&&lt,g,m);to.clear(),Us.clear(),rl.clear(),kr=$.width,Sr=$.height,Fn=se,b&&cm(b,t,t>0?hi:null,[kr,Sr,se,r,n,i],rl,g);let w=!1;if(u&&lt&&b&&(Ag(),Je&&Mg(_e.fb,Je.fb,b)&&(w=!0,ze=Je.fb)),w||(ze=_e.fb),yf(t),di=!1,!b||u&&!w)Ef(t,r,n,i,!1),hn=Yt;else if(b.length){let E=!1;for(const T of b){for(let k=0;k<4;k++)Z[k]=T[k];Ef(t,r,n,i,!0),E=E||Yt}hn=E}if(w){const E=_e;_e=Je,Je=E}return nl=!1,to.clear(),Us.clear(),rl.clear(),tu(!b||u&&!w,Cr),Xc(),lt=!hn,ze=null,a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,_e.fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blitFramebuffer(0,0,_e.w,_e.h,0,0,_e.w,_e.h,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),qu()}function ox(e,t,r,n,i){if(Ho=dh(),ux())return Ho=!1,Z0(),Xc(),q0(),"quiet";const o=t*P;if(c.length<o+P&&(c=new Float32Array(o*2+P)),typeof e.subarray=="function")c.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)c[l]=e[l];return Lm(c,t),c.fill(0,o,o+P),c[o]=-16,c[o+1]=-16,c[o+2]=Wt+32,c[o+3]=kt+32,c[o+8]=r,c[o+9]=n,c[o+10]=i,c[o+11]=1,c[o+16]=-1e9,c[o+17]=-1e9,c[o+18]=1e9,c[o+19]=1e9,Gn++,Dt=-1,ui=t,Vo=r,Yo=n,jo=i,Ur=!0,Xu(!1)?(q0(),"presented"):"deferred"}function Wu(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const i=n.createImageData(t.w,t.h);i.data.set(t.px),n.putImageData(i,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function lx(e){if(e){if($e.kind==="webgpu"&&typeof $e.readCanvasRgbaAsync=="function"){const t=Rt,r=Q;$e.readCanvasRgbaAsync().then(n=>{!n||Rt!==t||H||r!==0&&(!J[r]||J[r].closed)||Wu(e,n)}).catch(()=>{});return}Wu(e,$e.readCanvasRgba())}}function sx(){if(Mn===null)return;const e=Mn;Mn=null,lx(e)}const hl=new Map;let bn=new Float32Array(0),Kr=0,Ra=0;const ih=8,wn=new Float32Array(20*ih);function oh(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function lh(e,t,r){const n=e[t],i=e[t+1],o=e[t+2],l=e[t+3];let s=Math.min(n,n+o)-r,f=Math.min(i,i+l)-r,u=Math.max(n,n+o)+r,d=Math.max(i,i+l)+r;if(e[t+18]<e[t+16]||e[t+19]<e[t+17])return!0;for(const p of cx){const h=t+(p===60?24:44);if(p!==16&&!(e[h]>0||e[h+1]>0||e[h+2]>0||e[h+3]>0))continue;const m=t+p;if(s=Math.max(s,e[m]-2),f=Math.max(f,e[m+1]-2),u=Math.min(u,Math.max(e[m],e[m+2])+2),d=Math.min(d,Math.max(e[m+1],e[m+3])+2),u<s||d<f)return!0}return!1}const cx=[16,60,40];x.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*P||r.length<n){hl.delete(e);return}const i=new Float32Array(n*P),o=new Int32Array(n);i.set(t.length===i.length?t:t.subarray(0,i.length));let l=!1,s=!0,f=!0;for(let u=0;u<n;u++){const d=u*P,p=i[d+5];o[u]=r[u],p===13&&(l=!0);const h=oh(i,d);(h<0||!Number.isFinite(h))&&(s=!1);for(let m=0;s&&m<4;m++)(!Number.isFinite(i[d+m])||!Number.isFinite(i[d+16+m]))&&(s=!1);(Math.round(p)===8||h>=0&&lh(i,d,h))&&(f=!1);for(let m=d;f&&m<d+P;m++)(Object.is(i[m],-0)||Number.isNaN(i[m]))&&(f=!1)}hl.set(e,{owner:Q,a:i,masks:o,n,heads:l,allCullable:s,copy:f})};function sh(e,t,r,n){for(let i=16;i<20;i++)(i<18?e[t+i]<r[n+i]:e[t+i]>r[n+i])&&(e[t+i]=r[n+i])}function ch(e,t,r,n,i,o){const l=n?n[i]:0,s=n?n[i+1]:0,f=Ra?-1:oh(e,t);if(f>=0&&o){const p=e[t],h=e[t+1],m=e[t+2],g=e[t+3];if(n[i+18]<n[i+16]||n[i+19]<n[i+17]||Math.max(p,p+m)+l+f<n[i+16]-2||Math.min(p,p+m)+l-f>n[i+18]+2||Math.max(h,h+g)+s+f<n[i+17]-2||Math.min(h,h+g)+s-f>n[i+19]+2)return}const u=Kr*P,d=bn;if(d.set(e.subarray(t,t+P),u),n){d[u]+=l,d[u+1]+=s;for(let p=0;p<4;p++){const h=p&1?s:l;r&1<<p&&(d[u+16+p]+=h),r&16<<p&&(d[u+40+p]+=h),r&16384<<p&&(d[u+60+p]+=h)}if(d[u+5]===17)for(let p=32;p<40;p+=2)d[u+p]+=l,d[u+p+1]+=s;else r&256&&(d[u+33]+=l,d[u+34]+=s),r&512&&(d[u+52]+=s),r&1024&&(d[u+54]+=s),r&2048&&(d[u+56]+=l),r&4096&&(d[u+58]+=l);o&&sh(d,u,n,i)}f>=0&&lh(d,u,f)||(Kr++,Ra?Ra--:Math.round(d[u+5])===8&&(Ra=Math.max(0,Math.trunc(Math.fround(d[u+12]+.5)))))}function fh(e,t,r,n){const i=Math.min(r,Math.max(1,e[t+14]|0)),o=n<ih&&hl.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(o&&o.owner===Q&&(o.heads||l>=0&&l<=o.n-i)){const u=!!(e[t+16]||e[t+17]||e[t+18]||e[t+19]);if(!n&&!Ra&&e[t+11]>=1&&o.allCullable)return i;if(!o.heads&&o.copy&&!Ra&&!u&&e[t]===0&&e[t+1]===0)return bn.set(l===0&&i===o.n?o.a:o.a.subarray(l*P,(l+i)*P),Kr*P),Kr+=i,i;for(let d=o.heads?0:l;d<o.n&&s<i;d++){const p=d*P;if(o.a[p+5]!==13){ch(o.a,p,o.masks[d],e,t,u),s++;continue}const h=n*20;wn.set(o.a.subarray(p,p+20),h),wn[h]+=e[t],wn[h+1]+=e[t+1],wn[h+15]+=e[t+15],u&&(wn[h+16]||wn[h+17]||wn[h+18]||wn[h+19]?sh(wn,h,e,t):wn.set(e.subarray(t+16,t+20),h+16)),s+=fh(wn,h,i-s,n+1)}}const f=Math.min(i-s,Ra);return f&&(bn.fill(0,Kr*P,(Kr+f)*P),Kr+=f,Ra-=f),i}function fx(e,t){const r=bn,n=1-t;let i=0;for(let o=e;o<Kr;o++){const l=o*P,s=r[l+5];if(s===14){i++;continue}s===15&&(i=Math.max(0,i-1)),!i&&(r[l+11]*=n,s===0||s===16?r[l+15]*=n:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function uh(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;bn.length<t*P&&(bn=new Float32Array(2*t*P)),Kr=Ra=0;for(let n=0;n<t;){const i=n*P;if(e[i+5]!==13)ch(e,i,0,null,0,!1),n++;else{const o=Kr;n+=fh(e,i,t-n,0),e[i+11]&&fx(o,e[i+11])}}return!0}x.present=(e,t,r,n,i)=>{!(Bt&&$e.canPresentQuiet?.())&&uh(e,t)&&(e=bn,t=Kr);const o=$e.present(e,t,r,n,i);return o==="deferred"&&Q===0&&(c0=!0),Mn!==null&&o==="presented"&&sx(),o};function dh(){return Bt&&!Ze&&!cr&&Lt.length===0&&!hn&&!!_e&&lt&&_e.w===$.width&&_e.h===$.height}function ph(){return dh()&&!va&&!Tf()&&ct<0&&!ba&&Mn===null}function ux(){return ph()?(Bt=!1,!0):!1}let Dt=-1;function yf(e){if(Dt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>ua&&(console.warn("invar: instances past "+ua*64+" not drawn: "+t),r=ua),!Qr||r>Ao){let l=Ao||16;for(;l<r;)l*=2;l>ua&&(l=r),Qr&&a.deleteTexture(Qr),Qr=Wp(Kd,l),Ao=l}a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Qr);const n=Math.min(t,r*64),i=n>>6,o=n&63;i>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,0,Kd,i,a.RGBA,a.FLOAT,c,0),o>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,i,o*16,1,a.RGBA,a.FLOAT,c,i*64*P),a.activeTexture(a.TEXTURE0),Dt=e}function mh(e,t){let r=0,n=0,i=0;for(let o=e;o<t;){if(Math.round(c[o*P+5])===8){o+=1+ou(o,t);continue}const l=c[o*P+20]|0;let s=o+1;if(l<0){for(;s<t&&(c[s*P+20]|0)===l;)s++;if(l!==i){i=l;const f=Ne&&!Qc&&rl.get(o),u=f&&f.end===s?f.m:Zi(o,s,t);u&&(!Ne||!du(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=s}(r>ca||n>fa)&&(nm(r,n),zn())}function Ef(e,t,r,n,i,o=1,l=$.width,s=$.height,f=se){_n.clear();const u=e*P;Zc=x.env("INVAR_STRIPS")!=="0",Is=x.env("INVAR_FAST_RECT")!=="0",Yt=!1,Ne=i;const d=ze,p=Ne,h=Z[0],m=Z[1],g=Z[2],y=Z[3];kr=l,Sr=s,Fn=f,a.bindFramebuffer(a.FRAMEBUFFER,ze),a.viewport(0,0,l,s),i?(a.enable(a.SCISSOR_TEST),a.scissor(Z[0],Z[1],Z[2],Z[3])):a.disable(a.SCISSOR_TEST);let _=0;if(e&&o===1&&Is&&l<=4096&&s<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&c[0]===0&&c[1]===0&&c[2]*f===l&&c[3]*f===s&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&hu(0,l/f,s/f,c[8],c[9],c[10]))for(a.clearColor(c[8],c[9],c[10],1),_=1;_<e&&Bs(_);){const N=_*P;if(c[N+8]!==c[8]||c[N+9]!==c[9]||c[N+10]!==c[10]||c[N+11]!==1)break;_++}else a.clearColor(t,r,n,o);if(a.clear(a.COLOR_BUFFER_BIT),e===0){i&&(a.disable(a.SCISSOR_TEST),Ne=!1);return}const v=Mp(e,f),R=Wi(16,Va,v),b=Wi(1,r0,v);rt=null,yt.fill(0),nt.fill(0),Ts.fill(0),Rs=0,As=0,Nr=0,J0(),a.bindVertexArray(ta),Dt!==e&&yf(e),zn();let w=e;for(;w>0&&Math.round(c[(w-1)*P+5])===12;)w--;nl||pu(e,l/f,s/f,f);const E=e>0?hi:null,T=new Map;$c.clear();let k=0,S=!1,L=!1,D=-1;if(!_&&o>=1&&f>0){const N=l/f,G=s/f;for(;_<w&&hu(_,N,G,t,r,n);)_++}const U=[];let j=0;const K=Go,W=2/(f>0?f:1),O=i?[Z[0]/f-W,(s-(Z[1]+Z[3]))/f-W,(Z[0]+Z[2])/f+W,(s-Z[1])/f+W]:null;let X=null;for(;_<e;){const N=c[_*P+20]|0,G=Math.round(c[_*P+5]);if(G===12){_++;continue}if(lu(G)&&(k=0),G===14){if(U.length>=Bc){j++,_++;continue}const F=_*P,M=Math.abs(c[F+7]),B=M<=0&&c[F+6]>.5;if(B&&_+1<e&&Math.round(c[F+P+5])===15){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),_+=2;continue}const[q,ne,ce,me]=jc(c,F,M,f,l,s),fe=ce-q,Be=me-ne,at=s-(ne+Be);if(fe<=0||Be<=0||!B&&M<=0){U.push({px0:q,py0:ne,pb0:at,w:fe,h:Be,sigma:B?-1:M,active:!1}),_++;continue}if(i&&U.length===0&&(ce+2<=Z[0]||q>=Z[0]+Z[2]+2||at+Be+2<=Z[1]||at>=Z[1]+Z[3]+2)){const Zt=zp(_,e,!0);if(Zt>=0){!B&&(!Me||fe>dn||Be>pn)&&(a.activeTexture(a.TEXTURE2),Oc(fe,Be),zn()),_=Zt+1;continue}}const be=U.length,Jt={px0:q,py0:ne,pb0:at,w:fe,h:Be,sigma:B?-1:M,active:!0};if(!be&&!B&&M>0&&Number.isFinite(M)&&fe>0&&Be>0){const Zt=zp(_,e);if(Jt.bits=qp(_,Zt),Jt.bits&&og(Jt,l,s,f)){Jt.cachedLevel=lr.k,U.push(Jt),_=Zt;continue}}const vo=be===0&&!B&&q===0&&at===0&&ig(_,e);let kn=be===0&&!B&&q===0&&at>0&&!!Jt.bits&&!ci&&!li&&!si&&!Ki&&!Hi&&c[F+5]===14;if(kn){const Zt=_+1+Jt.bits.length/P;kn=c[Zt*P+5]===15;for(let mr=_+1;kn&&mr<Zt;mr++){const Tt=mr*P;kn=c[Tt+5]===0&&c[Tt+6]===0&&c[Tt+21]===0&&c[Tt+22]===0&&!(E&&E[mr])&&c[Tt+53]===0&&c[Tt+55]===0&&c[Tt+57]===0&&c[Tt+59]===0}}const Yr=vo||kn;if(Yr?Oc(fe,Be):sg(be,l,s),be===0&&_+1<e&&c[F+5]===14&&c[F+P+5]===15&&c[F+7]>0&&Number.isFinite(M)&&Gp(F)&&Gp(F+P)){Oc(fe,Be),zn(),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),_+=2;continue}!L&&D>=0&&(mh(D,e),L=!0),Jt.direct=Yr,U.push(Jt),Yr&&(lr=null),ze=Yr?Me[0].fb:or[be],Ne=!0,Z[0]=q,Z[1]=at,Z[2]=fe,Z[3]=Be,a.bindFramebuffer(a.FRAMEBUFFER,ze),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),zn(),_++;continue}if(G===15){if(j>0){j--,_++;continue}if(U.length===0){_++;continue}const F=U.pop();if(!F.active){_++;continue}const M=U.length,B=F.sigma<0;let q=F.cachedLevel??0;if(!B&&F.cachedLevel===void 0){lr=null,F.direct||Oc(F.w,F.h);const ce=No(F.sigma*f,3,!1);q=ce.k;const me=ce.sg,fe=[F.w,0,0,0],Be=[F.h,0,0,0];for(let be=1;be<=3;be++)fe[be]=fe[be-1]+1>>1,Be[be]=Be[be-1]+1>>1;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),F.direct||(a.bindFramebuffer(a.FRAMEBUFFER,Me[0].fb),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.bindFramebuffer(a.READ_FRAMEBUFFER,or[M]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,Me[0].fb),a.blitFramebuffer(F.px0,F.pb0,F.px0+F.w,F.pb0+F.h,0,0,F.w,F.h,a.COLOR_BUFFER_BIT,a.NEAREST));let at=!0;for(let be=1;be<=q&&at;be++)at=Oe(Me[be-1],fe[be-1],Be[be-1],Me[be],fe[be],Be[be],1,0,0,0,!0);if(at&&me>.3){const be=lg(q);at=Oe(Me[q],fe[q],Be[q],be,fe[q],Be[q],2,me,1,0,!0)&&Oe(be,fe[q],Be[q],Me[q],fe[q],Be[q],2,me,0,1,!0)}at?F.bits&&Me[q]?.t&&!Wc()&&(lr={...F,tw:l,th:s,sc:f,blPyW:dn,blPyH:pn,k:q,gamutP3:We?1:0,bits:F.bits.slice()}):q=0}let ne=U.length-1;for(;ne>=0&&!U[ne].active;)ne--;if(ne>=0){const ce=U[ne];ze=or[ne],Ne=!0,Z[0]=ce.px0,Z[1]=ce.pb0,Z[2]=ce.w,Z[3]=ce.h}else ze=d,Ne=p,Z[0]=h,Z[1]=m,Z[2]=g,Z[3]=y;if(zn(),Ke.set(c.subarray(_*P,(_+1)*P)),Ke[0]=F.px0/f,Ke[1]=F.py0/f,Ke[2]=F.w/f,Ke[3]=F.h/f,Ke[4]=0,Ke[5]=4,Ke[6]=0,Ke[7]=0,Ke[8]=1,Ke[9]=1,Ke[10]=1,B)Ke[12]=F.px0/l,Ke[13]=(F.pb0+F.h)/s,Ke[14]=F.w/l,Ke[15]=-F.h/s;else{const ce=1<<q,me=Me[q].w,fe=Me[q].h;Ke[12]=0,Ke[13]=F.h/(ce*fe),Ke[14]=F.w/(ce*me),Ke[15]=-F.h/(ce*fe)}Ke[20]=Ke[21]=Ke[22]=Ke[23]=0,Ke.fill(0,32,40),Oo(4),Ed(We?1:0),X0(1),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,B?Dr[M]:Me[q].t),Vp(Ke),a.drawArraysInstanced(a.TRIANGLES,0,6,1),a.bindTexture(a.TEXTURE_2D,Qr||we),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),_++;continue}if(G===8){let F=Math.round(c[_*P+12]);F<0&&(F=0),_+1+F>e&&(F=e-_-1);const M=_*P;if(F<=0||c[M+11]<=.001||c[M+2]<=0||c[M+3]<=0){_+=1+F;continue}di=!0;const B=Pn(),q=Math.max(c[M+7],0),ne=Math.max(c[M+14],0),ce=q*3+ne+4;let me=c[M],fe=c[M+1],Be=c[M]+c[M+2],at=c[M+1]+c[M+3],be=1e9,Jt=1e9,vo=-1e9,kn=-1e9,Yr=!1,Zt=!1;for(let Ve=_+1;Ve<_+1+F;Ve++){const ve=Ve*P,yo=Math.round(c[ve+5]);if(yo===12||c[ve+2]<=0||c[ve+3]<=0)continue;yo!==17&&c[ve+32]!==0&&(Yr=!0);const Ka=yo===0&&c[ve+23]<-.5&&c[ve+21]===0&&c[ve+22]===0,Pi=yo===2?Math.abs(c[ve+7])*3+(c[ve+20]<=-2.5?14:2):Ka?c[ve+23]<=-2.5?14:9:1,Eo=c[ve]-Pi,Ci=c[ve+1]-Pi,Qe=c[ve]+c[ve+2]+Pi,e0=c[ve+1]+c[ve+3]+Pi;Eo<me&&(me=Eo),Ci<fe&&(fe=Ci),Qe>Be&&(Be=Qe),e0>at&&(at=e0),Eo<be&&(be=Eo),Ci<Jt&&(Jt=Ci),Qe>vo&&(vo=Qe),e0>kn&&(kn=e0),Zt=!0}if(!Zt){_+=1+F;continue}let mr=c[M]-ce,Tt=c[M+1]-ce,Fi=c[M]+c[M+2]+ce,Jn=c[M+1]+c[M+3]+ce;if(!Yr&&c[M+32]===0){const Ve=q*3+2;if(mr=Math.max(mr,be-Ve),Tt=Math.max(Tt,Jt-Ve),Fi=Math.min(Fi,vo+Ve),Jn=Math.min(Jn,kn+Ve),Fi<=mr||Jn<=Tt){_+=1+F;continue}}else mr=me-ce,Tt=fe-ce,Fi=Be+ce,Jn=at+ce;const qa=Math.floor(mr*B)/B,Od=Math.floor(Tt*B)/B,Xa=Math.min(Math.max(1,Math.ceil((Fi-qa)*B)),Math.max(nn(),2048)),Sn=Math.min(Math.max(1,Math.ceil((Jn-Od)*B)),Math.max(an(),2048));if(O&&!U.length&&!eo(X||(X=Yc(tl(e))),_,O)){for(let Ve=_+1;Ve<=_+F;Ve++){const ve=c[Ve*P+20]|0;ve>0&&ve<=ur&&!He.get(ve)?.tex&&(Yt=!0)}(!ft||Xa>fn||Sn>un)&&(a.activeTexture(a.TEXTURE2),am(Xa,Sn),zn()),_+=1+F;continue}am(Xa,Sn);const gb=rt;a.bindFramebuffer(a.FRAMEBUFFER,ft[0].fb),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.viewport(0,0,Xa,Sn),a.enable(a.SCISSOR_TEST),a.scissor(0,0,Xa,Sn),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),Ki=qa,Hi=Od,li=Xa/B,si=Sn/B,ci=Sn,vt++;let Wa=_+1,t1=_+1+F;for(;Wa<t1;){const Ve=c[Wa*P+20]|0,ve=Math.round(c[Wa*P+5]);if(ve===5||ve===6||ve===8||ve===9||ve===12||ve===14||ve===15||Ve<0){Wa++;continue}const yo=qi(ve);let Ka=Wa+1;for(;Ka<t1&&(c[Ka*P+20]|0)===Ve;){const Qe=Math.round(c[Ka*P+5]);if(Qe===5||Qe===6||Qe===8||Qe===9||Qe===12||Qe===14||Qe===15||(yo?Qe!==ve:qi(Qe)))break;Ka++}let Pi=we,Eo=1,Ci=null;if(Ve>ur){const Qe=no(Ve);if(!Qe||!Qe.tex){Wa=Ka;continue}Pi=Qe.tex,Ci=Qe}else if(Ve>0){const Qe=He.get(Ve);Qe&&Qe.tex?(Pi=Qe.tex,Eo=Qe.mips||1,Ci=Qe):Yt=!0}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Pi),Oo(yo?ve:Rr),Ed(y_(Ve,Ci)),X0(Eo),ya(Wa,Ka-Wa),Wa=Ka}const bo=[Xa,Xa+1>>1,(Xa+1>>1)+1>>1],wo=[Sn,Sn+1>>1,(Sn+1>>1)+1>>1],r1=q*B;let{k:xt,sg:Gd}=No(r1,2,!0);if(r1>.25){a.disable(a.BLEND),Ss();let Ve=!0;for(let ve=1;ve<=xt&&Ve;ve++)Ve=Oe(ft[ve-1],bo[ve-1],wo[ve-1],ft[ve],bo[ve],wo[ve],1,0,0,0);Ve&&Gd>.3&&(Ve=Oe(ft[xt],bo[xt],wo[xt],ft[3],bo[xt],wo[xt],2,Gd,1,0)&&Oe(ft[3],bo[xt],wo[xt],ft[xt],bo[xt],wo[xt],2,Gd,0,1)),Ve||(xt=0)}else xt=0;Ki=0,Hi=0,li=0,si=0,ci=0,rt=ft[xt].t;const Qf=ft[xt].w,Jf=ft[xt].h,Zf=1<<xt;yt[0]=B/Zf/Qf,yt[1]=-B/Zf/Jf,yt[2]=-(qa*B)/Zf/Qf,yt[3]=(Sn+Od*B)/Zf/Jf,nt[0]=.5/Qf,nt[1]=.5/Jf,nt[2]=(bo[xt]-.5)/Qf,nt[3]=(wo[xt]-.5)/Jf,zn(),Oo(8),ya(_,1),rt=gb,a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),_+=1+F;continue}const Y=G===9,V=N>=0&&G!==6&&qi(G),re=N===0&&G===0&&Bs(_)&&wp(),de=N===0&&!re,oe=de?U0(G,_*P):G;let le=oe;de&&(oe===16||oe===1)&&gs(_*P,f)&&(le=oe===16?R:b);const Ae=E&&N>=0?E[_]:0;let ie=_+1;for(;ie<e&&(c[ie*P+20]|0)===N;){const F=Math.round(c[ie*P+5]);if(F===8||F===14||F===15||F===9!==Y||(N<0||V?F!==G:!Y&&qi(F))||N===0&&G===0&&Bs(ie)!==re||de&&(G===0||G===11)&&U0(G,ie*P)!==oe||N>=0&&(E?E[ie]:0)!==Ae)break;le!==oe&&!gs(ie*P,f)&&(le=oe),ie++}if(N<0){const F=N!==k;di=!0,D<0&&(D=_);const M=F&&i&&!U.length&&rl.get(_);if(M&&M.end===ie&&!Cs.has(N)&&du(M.m,2)){k=N,S=!1,_=ie;continue}if(L||(L=!0,mh(D,e)),N!==k&&(S=Bg(_,ie,e,w,t,r,n,K,E),k=N,S&&U.length===0&&Jc>=0&&Cs.has(N)&&($c.add(Jc),T.set(N,{bt:rt,map:Float32Array.from(yt),uvc:Float32Array.from(nt)}))),S){U.length===0&&tm(_,ie,Ts,Cr,F);const B=G===6&&c[_*P+23]>0;if(G===6&&!B){let q=_;for(;q<ie;){const ne=Lc(q*P);let ce=q+1;for(;ce<ie&&Lc(ce*P)===ne;)ce++;Oo(Wi(ne,To[ne],v)),ya(q,ce-q),q=ce}}else{const q=G===6?6:qi(G)?G:Rr;Oo(q),ya(_,B?1:ie-_)}}_=ie;continue}const ue=ie;if(re){for(;_<ie&&c[_*P+11]===0;)_++;if(_===ie)continue;for(;c[(ie-1)*P+11]===0;)ie--}if(Ne&&O&&U.length===0&&!Y&&G!==17&&(N===0||N>ur||He.get(N)?.tex)){const F=X||(X=Yc(tl(e)));let M=!1;for(let B=_;B<ie;B++)if(eo(F,B,O)){M=!0;break}if(!M){_=ue;continue}}let pe=!1,Ie=null,ht=null,Fe=null;if(Ae<0){const F=T.get(Ae);F&&(Ie=rt,ht=Float32Array.from(yt),Fe=Float32Array.from(nt),rt=F.bt,yt.set(F.map),nt.set(F.uvc),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),vt++,pe=!0)}const et=()=>{pe&&(rt=Ie,yt.set(ht),nt.set(Fe),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),vt++)};re?(it=Zn,Vt(Zn),a.uniform2f(Zl,l/f,s/f),a.uniform1f(es,f),a.uniform1f(ts,s-Nc()),a.uniform1i(rs,Ip())):(de&&V&&(le=Wi(le,To[le],v)),Oo(V?le:Rr));const st=Y?null:no(N),A=Q===0||N>_l&&N<=qe,C=!st||!st.tex?null:A?st.tex:sb(J[Q],N,st);if(!Y&&N>ur&&!C){N>qe&&(Yt=!0),et(),_=ue;continue}if(!Y&&N>0&&N<=ur&&!C&&(Yt=!0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,C||we),!re){let F;if(!Y&&!A&&N>0&&N<=_l){const M=J[Q]&&J[Q].texs?J[Q].texs.get(N):null;M&&M.gamutP3!==void 0&&(F=M.gamutP3)}Ed(Y?We?1:0:y_(N,st,F)),X0(C&&N>0&&N<=ur&&st&&st.mips?st.mips:1)}Y?(a.enable(a.BLEND),a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),ya(_,ie-_),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)):N===0?Wg(_,ie,e):ya(_,ie-_),et(),_=ue}$c.clear(),U.length>0&&(ze=d,Ne=p,Z[0]=h,Z[1]=m,Z[2]=g,Z[3]=y,a.bindFramebuffer(a.FRAMEBUFFER,ze)),(i||U.length>0)&&a.disable(a.SCISSOR_TEST),Ne=!1}const ge=new Map,_l=8388608,so=e=>e.kind===1||e.kind===6;function gl(e){e.inPicture&&!H&&Re(e.wid,()=>{Dt=rn=-1,Ze=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&lc(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Ys(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!H&&!e.doc.hidden&&Re(e.wid,()=>eu(e.wid)))}function Tf(){for(const e of ge.values())if(e.wid===Q&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function dx(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const i=ot();if((i?e.wgpuView:e.tex&&e.context===a&&e.glGen===Mr)&&!e.videoDirty)return e.videoValid;try{if(i){if(!X_(e,t))return!1}else{if(!a||a.isContextLost()||r>ua||n>ua||(a.activeTexture(a.TEXTURE1),(!e.tex||e.context!==a||e.glGen!==Mr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=a,e.glGen=Mr,e.tex=Pd(),!e.tex)))return!1;a.bindTexture(a.TEXTURE_2D,e.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),e.gamutP3=a.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Sa++,!0}function hh(e,t){if(!ge.size)return t();kr=$.width,Sr=$.height,Fn=se;const r=tl(e),n=[],i=c;for(const o of ge.values())so(o)&&o.wid===Q&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],s=l*P,f=ge.get(i[s+20]-_l);if(!f||!so(f)||f.wid!==Q||f.clip.style.display==="none")continue;const u=Math.max(0,i[s],i[s+16]),d=Math.max(0,i[s+1],i[s+17]),p=Math.min(kr/se,i[s]+i[s+2],i[s+18]),h=Math.min(Sr/se,i[s+1]+i[s+3],i[s+19]);if(!(p<=u||h<=d))for(const[m,g]of r.tidAt){if(g[0]<=l||r.kind[g[0]]!==5&&r.kind[g[0]]!==6)continue;const y=mm(r,m,e,se,null);if(!y||p<=y[0]||u>=y[2]||h<=y[1]||d>=y[3])continue;const _=f.videoRect,v=!!f.inPicture;f.sampled=!0,f.videoRect=[u,d,p-u,h-d],f.inPicture=f.videoValid=dx(f),v!==f.inPicture&&(Dt=rn=-1,f.inPicture||Sa++),Bt&&!Ze&&(v!==f.inPicture||f.inPicture&&f.videoDirty)&&(Lt.push(f.videoRect),_&&cr&&Lt.push(_)),f.videoDirty=f.doc.hidden,f.inPicture&&n.push(l);break}}for(const o of ge.values())if(!(o.wid!==Q||!o.videoRect||o.sampled)){if(o.inPicture&&(Dt=rn=-1,Sa++),o.inPicture&&Bt&&!Ze){const[l,s,f,u]=o.videoRect;Lt.push(o.videoRect),cr&&Lt.push([l+pi/se,s+mi/se,f,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=i[o*P+5]=4;try{return t()}finally{for(const o of n)i[o*P+5]=9,r.f32===i&&(r.kind[o]=9)}}function _h(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const n=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,H||!ge.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,Ys(t),hx(e,t)),Ft(e),!H&&!r.paused&&!r.ended&&ge.has(e)?i():t.frameGoing=!1},i=()=>{if(H){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,s)=>n(o,s)):t.frameRaf=requestAnimationFrame(()=>n(o))};r.addEventListener("playing",()=>{!H&&!t.frameGoing&&(t.frameGoing=!0,i())})}function gh(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const px=-5,js=-6;function xh(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function mx(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?px:js}const xl=(e,t,r)=>!H&&ge.get(e)===t&&t.camGen===r;function Rf(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,xh(t),gh(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,gl(e)}function vh(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&Re(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function $s(e,t,r){Rf(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Ma(e,t,-1),Ft(e)}function hx(e,t){const r=t.lumaAsk,n=t.el;if(!r||!t.stream||!xl(e,t,r.gen)||!(n.readyState>=2))return;const i=n.videoWidth|0,o=n.videoHeight|0;if(i<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(i,o)):1,s=Math.max(1,Math.round(i*l)),f=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==s&&(u.width=s),u.height!==f&&(u.height=f);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(n,0,0,s,f);const p=d.getImageData(0,0,s,f).data,h=new Uint8Array(s*f);for(let m=0,g=0;m<h.length;m++,g+=4)h[m]=77*p[g]+150*p[g+1]+29*p[g+2]>>8;t.luma={data:h,w:s,h:f}}catch{return}t.lumaAsk=null,x.requestFrame()}function bh(e,t){const r=++t.camGen;Rf(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,vh(t),Ft(e);const n=Cn.navigator||(typeof navigator<"u"?navigator:null),i=n?n.mediaDevices:null;if(Cn.isSecureContext===!1||!i||typeof i.getUserMedia!="function"){$s(e,t,js);return}const o=l=>{try{return Promise.resolve(i.getUserMedia(l))}catch(s){return Promise.reject(s)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(xl(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!xl(e,t,r)){xh(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{xl(e,t,r)&&t.stream===l&&$s(e,t,js)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,vh(t),t.el.srcObject=l;const f=()=>{xl(e,t,r)&&t.stream===l&&$s(e,t,js)};let u;try{u=t.el.play?.()}catch{f();return}u&&typeof u.catch=="function"&&u.catch(f),Ft(e)},l=>{xl(e,t,r)&&$s(e,t,mx(l))})}let wh=0,_x=0,Wn=null;function Ku(){if(!Wn){Wn=De.createElement("div"),Wn.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",De.body.insertBefore(Wn,De.body.firstChild);const e=$||De.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Wn}const gx=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),xx=`<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};Object.defineProperty(window,'mbuiHost',{configurable:true,get:function(){return window.invarHost},set:function(v){window.invarHost=v}});addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>`,Hu=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},yh=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of ge.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Hu(t),x.requestFrame())};window.addEventListener("message",yh);const Af=e=>`${x.siteName||"mbui"}-preview-${e}`,vx=e=>e.startsWith(Af("")),Vu=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},Mf=(e,t)=>{e.bridged!==!1&&Vu(e,{said:JSON.stringify(t)})},bx=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},wx=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),yx=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Vu(e,{gone:t.id})):t.type==="socket"?Mf(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?Mf(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?Mf(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&Mf(e,{p:"sendBinary",sid:t.sid,b64:bx(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Vu(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},co=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},kf=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:Af("nav"),action:t,path:r},e.origin)},Eh=e=>{if(!(typeof e.data?.type!="string"||!vx(e.data.type)))for(const t of ge.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(Af("").length);if(r==="ready"&&!t.port){const{port1:n,port2:i}=new MessageChannel;t.port=n,n.onmessage=o=>yx(t,o.data),e.source.postMessage({type:Af("port"),streams:!0},t.origin,[i])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",Eh);let Aa=null,yn=[];const Ex=e=>e.kind===3&&e.seen&&e.touch!=="through",Yu=()=>{if(!$||!Ol)return;const e=[...ge.values()].filter(r=>(r.wid||0)===Q&&Ex(r));$.style.pointerEvents=e.length?"none":"",e.length&&!Aa&&(Aa=De.createElement("div"),Aa.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",De.body.insertBefore(Aa,Ku()),Ol(Aa));const t=e.flatMap(r=>r.covers);for(;yn.length>t.length;)yn.pop().remove();t.forEach(([r,n,i,o],l)=>{yn[l]||(yn[l]=De.createElement("div"),yn[l].style.cssText="position:fixed;z-index:2;touch-action:none",De.body.appendChild(yn[l]),Ol(yn[l])),Object.assign(yn[l].style,{left:r+"px",top:n+"px",width:i-r+"px",height:o-n+"px"})})},Sf=e=>{(e===0||Si(e))&&Re(e,Yu)};x.viewSiteNext=e=>{const t=ge.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=ge.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},x.viewSiteHead=(e,t,r,n)=>{const i=ge.get(e);!i||i.kind!==3||co(i,{id:t,head:{status:r,headers:JSON.parse(n)}})},x.viewSiteChunk=(e,t,r)=>{const n=ge.get(e);if(!n||n.kind!==3)return;const i=new Uint8Array(r);co(n,{id:t,chunk:i},[i.buffer])},x.viewSiteEnd=(e,t,r)=>{const n=ge.get(e);!n||n.kind!==3||co(n,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=ge.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=ge.get(e);r&&r.kind===3&&kf(r,"go",t)},x.viewTell=(e,t,r)=>{const n=ge.get(e);if(n&&t===5){n.clip.style.zIndex=String(++wh);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",Sf(n.wid||0);else if(t===4){const i=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<i.length;o+=4)n.covers.push(i.slice(o,o+4));Sf(n.wid||0)}else if(t===7){const[i,o,l,s,f]=JSON.parse(r);if(o==="open")co(n,{type:"socket-open",sid:i,protocol:l});else if(o==="text")co(n,{type:"socket-message",sid:i,text:l});else if(o==="binary"){const u=wx(l);co(n,{type:"socket-message",sid:i,binary:u},[u.buffer])}else o==="close"&&co(n,{type:"socket-close",sid:i,code:l,reason:s,failed:f})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),Hu(n))};const Ma=(e,t,r)=>{t.ready||!ge.has(e)||(t.ready=!0,Ce(np,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==6&&!(e===3&&x.siteFrame)||e===6&&t!=="front"&&t!=="back")return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),f=t.slice(s+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(f)?null:JSON.parse(f)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(p=>p==="media_ask"||p==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,s),!d||/[\r\u0000]/.test(t))return 0}const n=++_x,i=s=>(De||document).createElement(s),o=i("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===6?"#000":"#fff");const l={kind:e,clip:o,wid:Q,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(gx(l),e===1){const s=i("video");s.playsInline=!0;for(const f of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(f,()=>Ys(l));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=s.duration*1e3,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Ft(n)}),s.addEventListener("loadeddata",()=>{l.info[6]=1,Ma(n,l,1),Ft(n)}),s.addEventListener("error",()=>{l.state<0||(l.state=s.error?.code===4||s.error?.code===3?-4:-1,Ma(n,l,-1),Ft(n))});for(const f of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(f,()=>Ft(n));s.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const f=l.pendingSeek;l.pendingSeek=null;const u=Math.max(0,f.ms/1e3);f.near&&typeof s.fastSeek=="function"?s.fastSeek(u):s.currentTime=u}Ft(n)}),_h(n,l,s),l.el=s,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=f=>{const u={id:++l.nextRead,offset:f,length:4194304};l.reads.push(u),l.waiting.set(u.id,u),l.ready||Ce(np,n,0),x.requestFrame()},l.ask(0)}else if(e===6){const s=i("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const d of["loadeddata","emptied","resize"])s.addEventListener(d,()=>Ys(l));l.id=n,s.addEventListener("error",()=>{l.stream&&ge.get(n)===l&&$s(n,l,js)});const f=()=>{!l.stream||!s.videoWidth||!s.videoHeight||(l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Ft(n))};s.addEventListener("loadedmetadata",f),s.addEventListener("resize",f);const u=()=>{!l.stream||s.error||l.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(l.state=1,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,l.info[6]=1,Ma(n,l,1),Ft(n))};s.addEventListener("loadeddata",u),s.addEventListener("playing",u),_h(n,l,s),l.el=s,l.front=t==="front",l.mirrored=l.front,l.camGen=0,l.stream=null}else if(e===3){const s=i("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const f=new URL(x.siteFrame,location.href);l.origin=f.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},f.searchParams.set("n",l.nonce),f.searchParams.set("path",t),s.src=f.href,s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ma(n,l,1),Ft(n)}),s.addEventListener("error",()=>{l.state=-1,Ma(n,l,-1),Ft(n)}),l.el=s}else{const s=i("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ma(n,l,1),l.there=!0,Hu(l),Ft(n)}),s.addEventListener("error",()=>{l.state=-1,Ma(n,l,-1),Ft(n)}),l.said=[],l.scripts=[],l.there=!1,s.srcdoc=xx+t,l.info[5]=new TextEncoder().encode(t).length,l.el=s}return o.appendChild(l.el),o.style.zIndex=String(++wh),l.layer=Ku(),l.doc=De,l.layer.appendChild(o),ge.set(n,l),e===6&&bh(n,l),n},x.viewPlace=(e,t,r,n,i,o,l,s,f,u,d=0,p=0,h=0,m=0)=>{const g=ge.get(e);if(!g)return;const y=Ku();if(g.layer!==y){const T=g.wid||0;if(so(g)&&gl(g),g.wid=Q,g.layer=y,g.doc!==De)if(g.doc=De,g.kind===3){g.port&&(g.port.close(),g.port=null);try{const k=new URL(g.el.src,location.href);k.searchParams.set("path",g.at&&g.at.path||"/"),g.el.src=k.href}catch{}}else g.kind===2&&(g.there=!1);y.appendChild(g.clip),T!==Q&&Sf(T)}so(g)&&!u&&g.inPicture&&Ys(g),Object.assign(g.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,s-o)+"px",height:Math.max(0,f-l)+"px",display:u?"block":"none"});const _=Math.max(0,Math.min(n,i)/2),v=1.5/(se||1),R=T=>{const k=Math.min(Math.abs(T),_);if(!(k>0))return 0;const S=T<0?0:Math.min(Math.max((_-k)/(.25*k),0),1),L=2+.8284271247461903*S,D=Math.min(k*(1+.25*S),_),U=(Math.SQRT2*D*(1-2**(-1/L))*.995-v)/(Math.SQRT2-1);return Math.max(0,Math.min(U,k*(1-1.5*Math.sqrt(v/k))))},b=[d,p,h,m].map(R),w=b.some(T=>T>0);g.kind===6&&g.mirrored&&b.splice(0,4,b[1],b[0],b[3],b[2]);const E=g.scale||1;if(Object.assign(g.el.style,{left:t-o+"px",top:r-l+"px",width:n/E+"px",height:i/E+"px",borderRadius:w?b.map(T=>T/E+"px").join(" "):"",overflow:w?"hidden":""}),(g.kind===3||g.kind===6)&&(g.placed=[t,r,n,i,o,l,s,f,u,d,p,h,m]),g.kind===3&&(g.el.style.transform=E===1?"":`scale(${E})`,g.seen=u&&s>o&&f>l?[o,l,s,f]:null,Yu()),u&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const T=se||1,k=g.el.getBoundingClientRect(),S=g.clip.getBoundingClientRect(),L=$||(De||document).querySelector("canvas"),D=L?L.getBoundingClientRect():{left:0,top:0},U=W=>W.toFixed(4),j=(Cn.getComputedStyle?Cn:window).getComputedStyle(g.el),K=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(W=>parseFloat(j[W])||0);x.log(`VIEWAT ${e} ${U((k.left-D.left)*T)} ${U((k.top-D.top)*T)} ${U(k.width*T)} ${U(k.height*T)} ${U((S.left-D.left)*T)} ${U((S.top-D.top)*T)} ${U((S.right-D.left)*T)} ${U((S.bottom-D.top)*T)} ${U(Math.max(...K)*T)} ${K.map(W=>U(W*T)).join(" ")}`)}},x.viewClose=e=>{const t=ge.get(e);t&&(ge.delete(e),Lf(t),t.kind===1&&(gh(t),gl(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===6&&(t.camGen++,Rf(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),Sf(t.wid||0))},x.viewControl=(e,t,r)=>{const n=ge.get(e);if(n&&n.kind===3){t===5?kf(n,"back"):t===6?kf(n,"forward"):t===7?kf(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&x.viewPlace(e,...n.placed));return}if(n&&n.kind===6){if(t===30){const o=r>0;o!==n.front&&(n.front=o,bh(e,n));return}if(t===31){n.luma=null,n.lumaAsk=n.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:n.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!n||n.kind!==1)return;const i=(o,l)=>{const s=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(s):n.el.currentTime=s};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,i(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,i(r,o))}else t===4?n.el.playbackRate=r:t===10?n.el.volume=Math.max(0,Math.min(1,r)):t===21?(Lf(n),Th(e,n,Ah(n))):t===22?Tx(e,n,r):t===23&&Lf(n)};function Th(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const n=t.grabGen,i=t.still?1:-1;queueMicrotask(()=>{!H&&xe&&ge.get(e)===t&&t.grabGen===n&&xe(v1,e,i)})}function Lf(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function Tx(e,t,r){Lf(t);const n=t.grabGen,i=l=>{!H&&ge.get(e)===t&&t.grabGen===n&&Th(e,t,l)},o=()=>i(null);try{const l=Rh(t,r);if(!l){o();return}l.toBlob(s=>{s?s.arrayBuffer().then(f=>i(new Uint8Array(f))).catch(o):o()},"image/jpeg",.9)}catch{o()}}x.viewText=(e,t)=>{const r=ge.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},x.viewStill=e=>{const t=ge.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return Ah(t)},x.viewLuma=e=>{const t=ge.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function Rh(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,n=(r.tagName||"").toUpperCase();if(n!=="VIDEO"&&n!=="CANVAS"||n==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const i=n==="VIDEO"?r.videoWidth|0:r.width|0,o=n==="VIDEO"?r.videoHeight|0:r.height|0;if(i<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(i,o)):1,s=Math.max(1,Math.round(i*l)),f=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=s,u.height=f;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(s,0),d.scale(-1,1)),d.drawImage(r,0,0,s,f),u):null}function Ah(e){try{const t=Rh(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),n=r.indexOf(",");if(n<0)return new Uint8Array(0);const i=atob(r.slice(n+1)),o=new Uint8Array(i.length);for(let l=0;l<i.length;l++)o[l]=i.charCodeAt(l);return o}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=ge.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,i=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=i+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const ju=new Float64Array(10);function Ft(e){const t=ge.get(e);if(!t)return;const r=x.viewInfo(e,ju);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,i)=>n===ju[i])||(t.stoodState=r,t.stoodSaid=Array.from(ju),Ce(y1,e,0))}x.viewReadNext=(e,t)=>{const r=ge.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},x.viewReadAnswer=(e,t,r,n,i)=>{const o=ge.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!i||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Ma(e,o,-1),Ft(e);return}const s=new Uint8Array(r);if(o.parts.push(s),o.have+=s.length,l.got=(l.got||0)+s.length,o.info[5]=o.have,Ft(e),n>=0&&(o.total=n),!i){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const He=new Map;let $u=0;function Rx(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),i=r.getUint32(12,!0);return n<=0||i<=0||n>16384||i>16384||n*i*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:i,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*i*4)}}function Mh(e,t,r,n,i,o,l,s){const f=t*r,u=f*2;for(let d=l;d<s;d++){const p=d*r,h=(d+1)*r,m=Math.floor(p/o),g=Math.floor((h-1)/o),y=d*i*4;for(let _=0;_<i;_++){const v=_*t,R=(_+1)*t,b=Math.floor(v/i),w=Math.floor((R-1)/i),E=b===w?t:(b+1)*i-v,T=b===w?0:R-w*i;let k=0,S=0,L=0,D=0;for(let X=m;X<=g;X++){const N=X*o>p?X*o:p,Y=((X+1)*o<h?(X+1)*o:h)-N,V=X*t*4,re=V+b*4;let de=e[re]*E,oe=e[re+1]*E,le=e[re+2]*E,Ae=e[re+3]*E;if(b+1<w){let ie=0,ue=0,pe=0,Ie=0;for(let ht=b+1;ht<w;ht++){const Fe=V+ht*4;ie+=e[Fe],ue+=e[Fe+1],pe+=e[Fe+2],Ie+=e[Fe+3]}de+=ie*i,oe+=ue*i,le+=pe*i,Ae+=Ie*i}if(w>b){const ie=V+w*4;de+=e[ie]*T,oe+=e[ie+1]*T,le+=e[ie+2]*T,Ae+=e[ie+3]*T}k+=de*Y,S+=oe*Y,L+=le*Y,D+=Ae*Y}let U=Math.floor((D*2+f)/u);U>255&&(U=255);let j=Math.floor((k*2+f)/u),K=Math.floor((S*2+f)/u),W=Math.floor((L*2+f)/u);j>U&&(j=U),K>U&&(K=U),W>U&&(W=U);const O=y+_*4;n[O]=j,n[O+1]=K,n[O+2]=W,n[O+3]=U}}}function bb(e,t,r,n,i){const o=new Uint8Array(n*i*4);if(n<=t&&i<=r)return Mh(e,t,r,o,n,i,0,i),o;const l=t/n,s=r/i;for(let f=0;f<i;f++){const u=(f+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,h=u<0||u>=r-1?0:u-d,m=1-h,g=d*t*4,y=p*t*4,_=f*n*4;for(let v=0;v<n;v++){const R=(v+.5)*l-.5,b=R<0?0:R>=t?t-1:Math.floor(R),w=b+1<t?b+1:t-1,E=R<0||R>=t-1?0:R-b,T=1-E,k=g+b*4,S=g+w*4,L=y+b*4,D=y+w*4,U=T*m,j=E*m,K=T*h,W=E*h;let O=Math.round(e[k+3]*U+e[S+3]*j+e[L+3]*K+e[D+3]*W);O<0?O=0:O>255&&(O=255);const X=_+v*4;for(let N=0;N<3;N++){let G=Math.round(e[k+N]*U+e[S+N]*j+e[L+N]*K+e[D+N]*W);G<0?G=0:G>O&&(G=O),o[X+N]=G}o[X+3]=O}}return o}async function Qu(e,t,r,n,i,o){const l=new Uint8Array(n*i*4),s=262144,f=Math.max(1,Math.ceil(r/i)),u=Math.max(1,t*f);if(u<=s){const g=Math.max(1,Math.min(i,Math.floor(s/u)));for(let y=0;y<i;y+=g){if(await new Promise(_=>setTimeout(_,0)),!o())return null;Mh(e,t,r,l,n,i,y,Math.min(i,y+g))}return l}const d=t*r,p=d*2,h=Math.max(1,Math.floor(s/Math.max(1,t))),m=new Float64Array(n*4);for(let g=0;g<i;g++){const y=g*r,_=(g+1)*r,v=Math.floor(y/i),R=Math.floor((_-1)/i);m.fill(0);for(let w=v;w<=R;w+=h){if(await new Promise(T=>setTimeout(T,0)),!o())return null;const E=Math.min(R,w+h-1);for(let T=w;T<=E;T++){const k=T*i>y?T*i:y,L=((T+1)*i<_?(T+1)*i:_)-k,D=T*t*4;for(let U=0;U<n;U++){const j=U*t,K=(U+1)*t,W=Math.floor(j/n),O=Math.floor((K-1)/n),X=W===O?t:(W+1)*n-j,N=W===O?0:K-O*n,G=D+W*4;let Y=e[G]*X,V=e[G+1]*X,re=e[G+2]*X,de=e[G+3]*X;if(W+1<O){let le=0,Ae=0,ie=0,ue=0;for(let pe=W+1;pe<O;pe++){const Ie=D+pe*4;le+=e[Ie],Ae+=e[Ie+1],ie+=e[Ie+2],ue+=e[Ie+3]}Y+=le*n,V+=Ae*n,re+=ie*n,de+=ue*n}if(O>W){const le=D+O*4;Y+=e[le]*N,V+=e[le+1]*N,re+=e[le+2]*N,de+=e[le+3]*N}const oe=U*4;m[oe]+=Y*L,m[oe+1]+=V*L,m[oe+2]+=re*L,m[oe+3]+=de*L}}}const b=g*n*4;for(let w=0;w<n;w++){const E=w*4;let T=Math.floor((m[E+3]*2+d)/p);T>255&&(T=255);let k=Math.floor((m[E]*2+d)/p),S=Math.floor((m[E+1]*2+d)/p),L=Math.floor((m[E+2]*2+d)/p);k>T&&(k=T),S>T&&(S=T),L>T&&(L=T);const D=b+w*4;l[D]=k,l[D+1]=S,l[D+2]=L,l[D+3]=T}}return l}function Df(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function ka(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function Qs(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const Ax=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function Mx(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return Ax.some(r=>r.test(t))}async function kx(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const i=t>0?Math.min(t,300):300;return[i,i]}async function kh(e,t){const r=await Mx(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,i=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((m,g)=>{o.onload=m,o.onerror=()=>g(new Error("image did not load")),o.src=i}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,s=o.naturalHeight||o.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await kx(n,t)}const f=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(s*f)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(s),blob:n}}finally{URL.revokeObjectURL(i)}}async function Ff(e,t,r){const n=He.get(e),i=ArrayBuffer.isView(t);if(i){const o=Rx(t);if(o!==null){const l=n.gen=(n.gen||0)+1,s=()=>He.get(e)===n&&n.gen===l;if(await Promise.resolve(),!s())return;if(!o.ok){n.state=-1,Ce(je,e,-1),x.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(te==="pending"&&(await x.ready,!s()||H))return;if(te==="none"){n.state=-1,Ce(je,e,-1),x.requestFrame();return}if(te==="webgpu"){if(!ot()){n.state=0,n.lostRecoverable=!0;return}const y=he.device.limits&&he.device.limits.maxTextureDimension2D||4096,_=r>0?Math.min(r,y):y;let v=o.w,R=o.h,b=o.pixels;if(Math.max(v,R)>_){const T=_/Math.max(v,R);if(v=Math.max(1,Math.min(_,Math.round(o.w*T))),R=Math.max(1,Math.min(_,Math.round(o.h*T))),b=await Qu(o.pixels,o.w,o.h,v,R,s),b===null||!s())return;if(!ot()){n.state=0,n.lostRecoverable=!0;return}}const w=b!==o.pixels;if(w){const T=Sd(n,b.byteLength);if(T==="fallback")return;if(T==="fail"){n.state=-1,Ce(je,e,-1),x.requestFrame();return}}const E=q_(v,R,b);if(E?Object.assign(n,{state:1,tex:null,wgpuTex:E.tex,wgpuView:E.view,w:v,h:R,ow:o.w,oh:o.h,mips:E.mips,gamutP3:0,cpuPixels:b,cpuPixelsOwned:w,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(w&&(Nt=Math.max(0,Nt-b.byteLength)),n.state=-1),!s())return;Ce(je,e,n.state),x.requestFrame();return}let f=Vr();if(!f||f.isContextLost&&f.isContextLost()){n.state=-1,n.lostRecoverable=!0,Ce(je,e,-1),x.requestFrame();return}const u=Df(f),d=r>0?Math.min(r,u):u;let p=o.w,h=o.h,m=o.pixels;if(Math.max(p,h)>d){const y=d/Math.max(p,h);if(p=Math.max(1,Math.min(d,Math.round(o.w*y))),h=Math.max(1,Math.min(d,Math.round(o.h*y))),m=await Qu(o.pixels,o.w,o.h,p,h,s),m===null||!s())return;if(f=Vr(),!f||f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}ka(f);const g=f.createTexture();if(g){if(f.bindTexture(f.TEXTURE_2D,g),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,p,h,0,f.RGBA,f.UNSIGNED_BYTE,m),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(g),n.state=0,n.lostRecoverable=!0;return}Qs(f)?(f.deleteTexture(g),n.state=-1):(Object.assign(n,{state:1,tex:g,w:p,h,ow:o.w,oh:o.h,mips:vs(p,h),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),Vf(e))}else{if(f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!s())return;const u=Vr();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!s())return;Ce(je,e,n.state),x.requestFrame();return}}try{const o=i?new Blob([t]):t;let l,s,f,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:s,oh:f,blob:u}=await kh(o,r));else{let h=null;try{h=await createImageBitmap(o)}catch{h=null}if(h){l=h,s=l.width,f=l.height;const m=Math.max(s,f),g=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(g<1){const y=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*g)),resizeHeight:Math.max(1,Math.round(f*g)),resizeQuality:"high"});l.close(),l=y}}else({bmp:l,ow:s,oh:f,blob:u}=await kh(o,r))}if(!He.has(e)||te==="pending"&&(await x.ready,!He.has(e)||H))return l.close();if(te==="none"){l.close(),n.state=-1,Ce(je,e,-1),x.requestFrame();return}if(te==="webgpu"){if(!ot()){l.close(),n.state=0,n.lostRecoverable=!0;return}const h=l.width*l.height*4;n.blob=u,n.maxPx=r;const m=Sd(n,h);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),n.state=-1,Ce(je,e,-1),x.requestFrame();return}const g=Qv(l),y=g?Yv(l):null;l.close(),!g||!y?(Nt=Math.max(0,Nt-h),g&&g.tex&&lc(g.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:g.w,h:g.h,ow:s,oh:f,mips:g.mips,gamutP3:g.gamutP3?1:0,cpuPixels:y,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Ce(je,e,n.state),x.requestFrame();return}const d=Vr(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:p,w:l.width,h:l.height,ow:s,oh:f,mips:vs(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),Vf(e),l.close()}catch{if(!He.has(e))return;n.state=-1}Ce(je,e,n.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++$u;return He.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>Ff(r,n,t)).catch(()=>{const n=He.get(r);!n||n.state!==0||(n.state=-1,Ce(je,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++$u;return He.set(r,{state:0}),Ff(r,e,t),r},x.imageInfo=(e,t)=>{const r=He.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=He.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let f=0;f<s;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const n=Vr();if(!n)return 0;const i=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,s);for(let f=0;f<s.length;f++)t[f]=s[f]}return n.bindFramebuffer(n.FRAMEBUFFER,i),n.deleteFramebuffer(o),l?1:0},x.imageFree=e=>{const t=He.get(e);if(t&&(t.wgpuTex&&(lc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Nt=Math.max(0,Nt-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Vr();r&&r.deleteTexture(t.tex)}He.delete(e),Co.delete(je+":"+e),Oa(e)};const Ju=4096,vl=new Map;let Sx=0;x.pdfProvider=null;function Sh(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=He.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Vr(),n=ot()?he.device.limits&&he.device.limits.maxTextureDimension2D||Ju:r?Df(r):Ju,i=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(i,n,Ju));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const s=He.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}if(te==="pending"){await x.ready;const m=He.get(t.id);if(!m||m!==s||m.gen!==t.gen||e.closed||H)return}if(te==="none"){s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}if(te==="webgpu"){if(!ot()){s.state=0,s.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),g=Sd(s,m.byteLength);if(g==="fallback")return;if(g==="fail"){s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const y=q_(l.w,l.h,m);if(!y){Nt=Math.max(0,Nt-m.byteLength),s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const _=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),v=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:y.tex,wgpuView:y.view,w:l.w,h:l.h,ow:_,oh:v,mips:y.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),Ce(je,t.id,1),x.requestFrame();return}const f=Vr();if(!f||f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}ka(f);const u=f.createTexture();if(!u){if(f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,u),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(Qs(f)){f.deleteTexture(u),s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),h=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:h,mips:vs(l.w,l.h),gamutP3:0,lostRecoverable:!1}),Vf(t.id),Ce(je,t.id,1),x.requestFrame()},()=>{const l=He.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Ce(je,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,Sh(e)})}function Zu(e,t){const r=vl.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Ce(je,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),Sh(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++Sx,n=typeof AbortController=="function"?new AbortController:null,i={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return vl.set(r,i),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(i.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){i.state=-1,i.pages=-1,Ce(Rc,r,-1),x.requestFrame();return}i.handle=o.handle!==void 0?o.handle:r,i.pages=o.pages,i.sizes=o.sizes,i.state=1,Ce(Rc,r,1),x.requestFrame()},()=>{i.closed||(i.state=-1,i.pages=-1,Ce(Rc,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=vl.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=vl.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const n=++$u,i={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return He.set(n,i),Zu(n,i),n},x.pdfClose=e=>{const t=vl.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const i=He.get(n.id);i&&i.gen===n.gen&&(i.state=-1,Ce(je,n.id,-1))}if(vl.delete(e),Co.delete(Rc+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const ur=4194304,Lx=5e3,Dx=2e3,Fx=.95,Px=60,Cx=.04,Ux=500,Nx=200,Ix=10,Bx=180,Gt=new Map;let Ox=0,Sa=0;const Gx=1500;let Pf=!1;const Lh=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(Pf=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,n=null;const i=()=>{r||(r=!0,n!==null&&(typeof clearTimeout=="function"&&clearTimeout(n),n=null),t())};typeof setTimeout=="function"&&(n=setTimeout(()=>{n=null,i()},Gx));try{e.then(o=>{Pf=!!(o&&o.supported),i()},()=>{i()})}catch{i()}})})();x.h264Here=()=>Pf?1:0;const En=e=>String(e),Dh=3;function Kn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),x.requestFrame()}}function zx(e,t,r){const n=r-t/1e3;let i=r-e.lastArrivalMs>=Nx;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>Ux&&(e.samples=[],e.lows=[],e.holdMs=0,i=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:n,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-Lx;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;s.late=n-f;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-Dx;p--)u.push(e.samples[p].late);u.sort((p,h)=>p-h);const d=Math.min(Px,u[Math.floor(Fx*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*Cx),e.lastArrivalMs=r,{base:f,immediate:i}}function ed(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function qx(e,t){let r=0;for(;r<e.paced.length&&ed(e,e.paced[r],t);)r++;return r}function Fh(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function Xx(e,t,r,n,i){return e<=2?"idle":e>Ix||i>Bx?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function Ph(e,t,r=0){let n=qx(e,t);const i=Xx(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(i==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),i!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=Fh(o,t);Kn(e,l>0?`d ${En(o.ts)} ${l}`:`d ${En(o.ts)}`)}while(i==="overrun"&&n>2);n<=2&&(e.backlogSince=null),i==="catchUp"&&(e.lastCatchUp=t)}}function Ch(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=Fh(t,r);Kn(e,n>0?`f ${En(t.ts)} ${t.w} ${t.h} ${n}`:`f ${En(t.ts)} ${t.w} ${t.h}`)}function Uh(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>Wx(e)))}function Wx(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();Ph(e,t,1);let r=!1;e.paced.length&&ed(e,e.paced[0],t)&&(Ch(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&Uh(e)}function Kx(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),Ph(e,r),n&&e.paced.length&&ed(e,e.paced[0],r)&&Ch(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Uh(e)}function Hx(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function td(e){const t=e.decodedSinceStart>0;if(Js(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=Dh){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}Kn(e,"b")}function Nh(e){if(Js(e),!e.config||e.closed||!Pf||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const i=n.timestamp;for(;e.inside.length&&e.inside[0]<=i;)e.inside.shift();const o=e.arrivals.get(i);o&&e.arrivals.delete(i);for(const s of e.arrivals.keys())if(s<i)e.arrivals.delete(s);else break;const l=performance.now();Kx(e,{ts:i,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-i/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),td(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=Dh&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Js(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&Kn(e,"d "+En(t)),e.inside=[],Hx(e),e.needKey=!0}x.streamOpen=()=>{const e=++Ox;return Gt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},x.streamH264=(e,t,r,n)=>{const i=Gt.get(e);if(!i)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<o.length;d++)s+=l(o[d]);const f=o.length>=4&&o[0]===1?`${r}x${n}:${s}`:null,u=f!==i.configKey;i.configKey=f,i.config=f?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(i.failStreak=0,i.configBad=!1),!i.config||i.configBad?Js(i):Nh(i)},x.streamFrame=(e,t,r,n)=>{const i=Gt.get(e);if(!i)return;if(i.decoder&&i.decoder.state==="closed"&&td(i),!i.decoder&&(!r||!i.config||i.configBad||!Nh(i))||i.needKey&&!r)return Kn(i,"d "+En(n));i.needKey=!1;const o=performance.now(),l=zx(i,n,o);i.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{i.inside.push(n),i.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{i.inside=i.inside.filter(f=>f!==n),i.arrivals.delete(n),Kn(i,"d "+En(n)),td(i);return}i.inside.length>=2&&Kn(i,"d "+En(i.inside.shift()))},x.streamFlush=(e,t)=>{const r=Gt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Js(r))},x.streamJpeg=(e,t,r)=>{const n=Gt.get(e);if(!n)return;const i=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(i).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),Kn(n,`f ${En(r)} ${o.width} ${o.height}`)},()=>Kn(n,"d "+En(r))))},x.streamNext=e=>{const t=Gt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function bl(e){if(!e.shown)return;if(te==="webgpu"){ot()&&X_(e);return}const t=Vr();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown),e.gamutP3=t.unpackColorSpace==="display-p3"?1:0)}x.streamShow=(e,t)=>{const r=Gt.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const i=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==i&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=i.frame,r.shownGen=(r.shownGen||0)+1,Sa++,bl(r)},x.streamClose=e=>{const t=Gt.get(e);if(t){Js(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(lc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Vr();r&&r.deleteTexture(t.tex)}Gt.delete(e),Sa++,Oa(ur+e)}};const Vx=new Intl.Segmenter(void 0,{granularity:"grapheme"}),La=document.createElement("canvas").getContext("2d"),rd=16384,Yx=512,Ih=64,wr=new Map,wi=new Map,wl=new Map;let $t=0,yl=0;const nd=new Map,Bh=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Da=[];let Zs=0,Xe=null;const jx=1024,Oh=8*1024*1024,$x=1024,Qx=32,Jx=5,Zx=3,Gh=120,zh=120,ev=150,yr=new Map;let El=0;const Hn=new Set;let fo=0,uo=0,qh=0,Fa=null;const Pa=document.createElement("canvas"),Tl=Pa.getContext("2d",{willReadFrequently:!0});Pa.width=Pa.height=0;let Cf="",ec="";const ad=e=>{e!==Cf&&(La.font=e,Cf=e)},Vn=new Set,Rl=e=>{const t=e>>8&31;return t?Vn.has(t)?t:0:e&2?Vn.has(3)?3:0:e&4?0:e&16&&Vn.has(2)?2:Vn.has(1)?1:0},Al=new Map,tv=e=>{const t=Al.get(e)||0;return t>0&&t!==e&&Vn.has(t)?`"mbface${t}", `:""},Ml=(e,t,r)=>{const n=r&2?i1:r&4?a1:n1,i=Rl(r),o=i&&r&32?id(r):null,l=o&&lv(i,o)?`"mbface${i}${o.suffix}", `:"",s=i&&r&64&&sv(i)?`"mbface${i}n", `:"",f=i?tv(i):"";return`${r&1?"italic ":""}${t} ${e}px ${i?`${l}${s}"mbface${i}", ${f}${n}`:n}`},Ca=new Map,Tn=new Map,po=[{suffix:"t",feats:'"tnum" 1',kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',kind:3,faces:new Map,cjk:new Map}],id=e=>po[e&64?1:0],Xh=e=>{if(!(e&32))return!1;const t=Rl(e);return t!==0&&id(e).faces.get(t)===!0},rv=(e,t,r)=>{const n=nc(e,t);return n.featureSettings=n.featureSettings?`${n.featureSettings}, ${r.feats}`:r.feats,n},od=(e,t,r)=>{try{return new FontFace(`mbface${e}${r.suffix}`,t.src,rv(e,t.weight,r))}catch{return null}},nv=e=>po.filter((t,r)=>t.faces.has(e)||r===0&&e<tc),Wh=(e,t,r)=>Promise.all(r.map(n=>{const i=od(e,t,n);return i?i.load().then(()=>[n,i],()=>[n,null]):[n,null]})),Kh=(e,t,r,n,i)=>{for(const[o,l]of r)l&&Ll(e,t,o.kind,l,n,i)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},av=(e,t,r,n,i)=>{const o=od(e,t,r);return o?o.load().then(()=>Ll(e,t,r.kind,o,n,i),()=>!1):Promise.resolve(!1)},iv=(e,t,r,n,i)=>{(Pt.get(e)||0)===r&&(n?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(n||i)&&(Sl(e),Er(),x.requestFrame()))},ov=(e,t,r)=>{const n=Ua.get(e);return(n||[]).map(([i,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=new FontFace(`mbface${e}${t.suffix}`,i,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(Pt.get(e)||0)!==r||Ua.get(e)!==n?!1:(Dl.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},Uf=(e,t,r)=>{const n=Ua.get(e);if(!n)return Promise.resolve([]);const i=t.cjk.get(e);if(i&&i.gen===r&&i.files===n)return i.all;const o=Promise.all(ov(e,t,r));return t.cjk.set(e,{gen:r,files:n,all:o}),o},lv=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const n=Pt.get(e)||0,i=yi.get(e)||0,o=[...Ca.get(e)||[]];return Promise.all([Promise.all(o.map(l=>av(e,l,t,n,i))),Uf(e,t,n)]).then(([l,s])=>{iv(e,t,n,l.some(Boolean),s.some(Boolean))},()=>{}),!1},sv=e=>{const t=Tn.get(e);if(t!==void 0)return t;Tn.set(e,!1);const r=Pt.get(e)||0,n=yi.get(e)||0,i=Ua.get(e),o=[...Ca.get(e)||[]];let l=!1;const s=o.map(f=>{const u=nc(e,f.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=new FontFace(`mbface${e}n`,f.src,u);return d.load().then(()=>{Ll(e,f,1,d,r,n)&&(Sl(e),l=!0)},()=>{})});for(const[f,,u]of i||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=new FontFace(`mbface${e}n`,f,d);s.push(p.load().then(()=>{(Pt.get(e)||0)===r&&Ua.get(e)===i&&(Dl.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(Pt.get(e)||0)===r&&(l?(Tn.set(e,!0),Sl(e),Er(),x.requestFrame()):Tn.get(e)===!1&&(Tn.set(e,!0),Er(),x.requestFrame()))},()=>{}),!1},cv=(e,t,r)=>{Ca.has(e)||Ca.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return Ca.get(e).push(n),n};let Nf=!1,If=!1;const tc=7,Er=()=>{Ei(),Cf=ec="",wr.clear(),wi.clear(),wl.clear(),$t=0,yl++,Xe=null,Zs++,If=!1,Nf=!0},fv=e=>{let t=!1;const r=[];for(const[n,i]of Al)i!==e||n===e||(n<tc?t=!0:r.push(n));return{whole:t,tries:r}},ld=e=>{const t=e>0&&e<32?fv(e):{whole:!1,tries:[]};for(const r of t.tries)kl(r),wl.delete(r);if(t.whole){Er();return}if(e>=tc&&e<32){Ei(),Cf=ec="",wr.clear(),wi.clear(),wl.delete(e),$t=0,yl++,Xe=null;return}Er()},uv=65536;function dv(){Ii||!Nf&&Da.length<=uv||((!Nf||If)&&Er(),Ei(),nd.clear(),Da.length=0,Nf=!1)}const Pt=new Map,yi=new Map,sd=new Map,rc=new Set,pv=e=>{const t=(Pt.get(e)||0)+1;return Pt.set(e,t),t},Hh=e=>{const t=(yi.get(e)||0)+1;return yi.set(e,t),t},kl=e=>{if(e<tc)return 0;const t=(sd.get(e)||0)+1;return sd.set(e,t),t},Sl=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of Ca.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Dl.get(e)||[])t(r)},mv=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Ll=(e,t,r,n,i,o)=>{if((Pt.get(e)||0)!==i)return!1;const[l,s]=mv[r],f=t[l];return f&&t[s]>=o?!1:(f&&document.fonts.delete(f),t[l]=n,t[s]=o,document.fonts.add(n),!0)},nc=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),rc.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},cd=(e,t,r)=>{const n=Pt.get(e)||0,i=yi.get(e)||0;let o;try{o=new FontFace(`mbface${e}`,t,nc(e,r))}catch(p){return(Pt.get(e)||0)===n&&Za("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const s=new Promise(p=>{l=p}),f=cv(e,t,r);f.settle=(p,h)=>{f.settled||(f.settled=!0,(Pt.get(e)||0)===n?(Za("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:h}),l(!!p)):l(!1))};const u=nv(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([Wh(e,f,u),...u.map(p=>Uf(e,p,n))]);return o.load().then(()=>d).then(([p])=>{if((Pt.get(e)||0)!==n){f.settle(!1);return}if((yi.get(e)||0)===i){if(!Ll(e,f,0,o,n,i)){f.settle(!1);return}Kh(e,f,p,n,i),Sl(e),Vn.add(e),kl(e),Er(),x.requestFrame(),f.settle(!0)}},p=>{if((Pt.get(e)||0)!==n){f.settle(!1);return}(yi.get(e)||0)===i&&f.settle(!1,p)}),s},fd=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>fd(e)?(cd(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>fd(e)?(cd(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>fd(e)?cd(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(rc.has(e)===r)return;r?rc.add(e):rc.delete(e);const n=Ca.get(e);if(!n||!n.length||typeof FontFace!="function")return;const i=Pt.get(e)||0,o=Hh(e),l=Tn.has(e),s=po.filter(h=>h.faces.has(e)),f=[...n],u=[],d=[],p=()=>(Pt.get(e)||0)===i&&(yi.get(e)||0)===o;for(const h of f){const m=!h.settled;let g;try{g=new FontFace(`mbface${e}`,h.src,nc(e,h.weight))}catch(y){m&&h.settle&&p()&&h.settle(!1,y);continue}if(m){const y=Promise.all([Wh(e,h,s),...s.map(_=>Uf(e,_,i))]);g.load().then(()=>y).then(([_])=>{p()&&Ll(e,h,0,g,i,o)&&(Kh(e,h,_,i,o),Vn.add(e),Sl(e),kl(e),Er(),x.requestFrame(),!h.settled&&h.settle&&h.settle(!0))},_=>{p()&&!h.settled&&h.settle&&h.settle(!1,_)})}else d.push(g.load().then(()=>{u.push({entry:h,kind:0,ff:g})},()=>{}))}if(l)for(const h of f){const m=nc(e,h.weight);m.featureSettings=m.featureSettings?`${m.featureSettings}, "pwid" 1`:'"pwid" 1';let g;try{g=new FontFace(`mbface${e}n`,h.src,m)}catch{continue}d.push(g.load().then(()=>{u.push({entry:h,kind:1,ff:g})},()=>{}))}for(const h of s)for(const m of f){if(!m.settled)continue;const g=od(e,m,h);g&&d.push(g.load().then(()=>{u.push({entry:m,kind:h.kind,ff:g})},()=>{}))}d.length&&Promise.all(d).then(()=>{if(!p())return;let h=0;const m=new Set;for(const{entry:g,kind:y,ff:_}of u)Ll(e,g,y,_,i,o)&&(h++,m.add(y));if(h){Vn.add(e),Sl(e),l&&Tn.get(e)===!1&&Tn.set(e,!0);for(const g of s)m.has(g.kind)&&g.faces.get(e)!==!0&&g.faces.set(e,!0);kl(e),Er(),x.requestFrame()}})},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Al.get(e)||0)!==r&&(r?Al.set(e,r):Al.delete(e),kl(e),ld(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const hv="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",_v=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],gv={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},xv=(e,t)=>{const r=[];for(const n of e){for(const i of gv[t])r.push(`local(${JSON.stringify(`${n} ${i}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${i}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},Ua=new Map,Dl=new Map,Vh=e=>{Ua.delete(e);for(const t of po)t.cjk.delete(e);for(const t of Dl.get(e)||[])document.fonts.delete(t);Dl.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,i=Array.isArray(r)&&r.length?r.map(String):_v;Vh(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+n));o.push([xv(i,p),d,{weight:String(d),unicodeRange:hv}])}Ua.set(e,o);const l=[];Dl.set(e,l);const s=Tn.has(e),f=po.filter(d=>d.faces.has(e)),u=(d,[p,,h],m)=>{const g=new FontFace(d,p,{...h,...m});return g.load().then(()=>Ua.get(e)!==o?!1:(document.fonts.add(g),l.push(g),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...s?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...f.map(d=>Uf(e,d,Pt.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{Ua.get(e)!==o||!d.some(p=>p)||(Vn.add(e),Er(),x.requestFrame())}),!0},x.faceClear=e=>{pv(e),Hh(e),kl(e);const t=Ca.get(e);if(rc.delete(e),Ca.delete(e),t)for(const i of t)!i.settled&&i.settle&&i.settle(!1);Vh(e),Tn.delete(e);for(const i of po)i.faces.delete(e);const r=Al.delete(e);if(!Vn.delete(e)){r&&ld(e);return}const n=[`mbface${e}`,`mbface${e}n`,...po.map(i=>`mbface${e}${i.suffix}`)];for(const i of[...document.fonts])n.includes(i.family.replace(/"/g,""))&&document.fonts.delete(i);ld(e)},x.fontMetrics=(e,t,r,n)=>{const i=Ml(e,t,r);let o=wi.get(i);if(o===void 0){ad(i);const l=La.measureText("H"),s=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],wi.size>256&&wi.clear(),wi.set(i,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const vv=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const n=Ml(e,t,r);let i=wi.get(n);return i===void 0&&(x.fontMetrics(e,t,r,vv),i=wi.get(n),i===void 0)?-1:i[3]};const Yh=(e,t,r)=>{const n=Rl(r),i=n>=tc&&sd.get(n)||0,o=i?e+""+t+""+r+""+i:e+""+t+""+r;let l=nd.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},nd.set(o,l)),l},Fl=(e,t,r,n,i)=>{let o=e.ascii[t];return o<0&&(o=Da.length,Da.push({c:Bh[t],size:r,weight:n,style:i}),e.ascii[t]=o),o},mo=(e,t,r,n,i)=>{let o=e.other.get(t);return o===void 0&&(o=Da.length,Da.push({c:t,size:r,weight:n,style:i}),e.other.set(t,o)),o},bv=(e,t,r,n)=>{const i=Yh(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return Fl(i,o,t,r,n)}return mo(i,e,t,r,n)};x.textKey=bv;const jh=e=>{let t=wr.get(e);if(t!==void 0)return wr.size>64&&(wr.delete(e),wr.set(e,t)),t;if(wr.size>=Yx){const r=wr.keys().next().value,n=wr.get(r);wr.delete(r),$t-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},wr.set(e,t),t},Pl=e=>{if($t<rd)return;for(const[r,n]of wr)if(n!==e&&(wr.delete(r),$t-=n.count,$t<rd))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,$t-=t,$t<rd)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,$t-=e.count,e.count=0)},ho=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=La.measureText(Bh[t]).width,Pl(e),e.asciiAdv[t]=r,e.count++,$t++),r},Cl=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return ho(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=La.measureText(t).width,Pl(e),e.charAdv.set(t,r),e.count++,$t++),r},wv=(e,t,r,n)=>{const i=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=i.get(o);return l===void 0&&(l=La.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Pl(e),i.set(o,l),e.count++,$t++),l},ud=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let i=n.get(t);return i===void 0&&(i=La.measureText(t).width,Pl(e),n.set(t,i),e.count++,$t++),i},dd=e=>e.length===1&&e>="0"&&e<="9",$h=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=ho(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},Qh=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},yv=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,Jh=e=>e===32||e===9||e===10||e===12288,Zh=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let Rn=256,Bf=new Uint16Array(Rn),Tr=new Float64Array(Rn),zt=new Float64Array(Rn),Of=new Float64Array(Rn);const pd=e=>{if(!(e<=Rn)){for(;Rn<e;)Rn<<=1;Bf=new Uint16Array(Rn),Tr=new Float64Array(Rn),zt=new Float64Array(Rn),Of=new Float64Array(Rn)}},e_=(e,t,r,n,i)=>{pd(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);Bf[d]=p,Tr[d]=ho(e,p)}const o=n?t.split("").join("\u200C"):t,l=La.measureText(o).width;let s=Tr[0];zt[0]=0;for(let d=1;d<r;d++){const p=wv(e,Bf[d-1],Bf[d],n);s+=p-Tr[d-1],zt[d]=s-Tr[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>f){zt[0]=0;for(let d=1;d<r-1;d++){const p=n?o.slice(0,d*2+1):t.slice(0,d+1);zt[d]=ud(e,p,n)-Tr[d]}zt[r-1]=l-Tr[r-1]}const u=i?new Float64Array(r):Of;for(let d=0;d<r;d++){const h=(d+1<r?zt[d+1]:l)-zt[d];u[d]=h>0?h:0}return u},Ev=(e,t,r,n,i)=>{pd(r);for(let f=0;f<r;f++){const u=t.charCodeAt(f);Tr[f]=u<128?ho(e,u):Cl(e,t[f])}const o=n?t.split("").join("\u200C"):t;zt[0]=0;let l=Tr[0];for(let f=1;f<r;f++){const u=n?o.slice(0,f*2+1):t.slice(0,f+1);l=ud(e,u,n),zt[f]=l-Tr[f]}const s=i?new Float64Array(r):Of;for(let f=0;f<r;f++){const d=(f+1<r?zt[f+1]:l)-zt[f];s[f]=d>0?d:0}return s};x.glyphInkBBox=(e,t,r,n,i)=>{if(!i||i.length<7)return-1;if(!e.length)return 0;const o=Math.floor(i.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),s=x.shape(e,t,r,n,l);if(s<0||s>o)return-1;for(let f=0;f<s;f++){const u=f*4,d=f*7,p=l[u],h=l[u+1];i[d]=p,i[d+1]=h,i[d+2]=l[u+2];const m=e.slice(p,p+h);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){i.fill(0,d+3,d+7);continue}const g=La.measureText(m);if(![g.actualBoundingBoxLeft,g.actualBoundingBoxRight,g.actualBoundingBoxAscent,g.actualBoundingBoxDescent].every(Number.isFinite))return-1;i[d+3]=-g.actualBoundingBoxLeft,i[d+4]=-g.actualBoundingBoxAscent,i[d+5]=g.actualBoundingBoxRight,i[d+6]=g.actualBoundingBoxDescent}return s},x.shape=(e,t,r,n,i)=>{const o=e.length;if(o===0)return 0;const l=Ml(t,r,n);ad(l);const s=jh(l),f=Yh(t,r,n),u=i.length/4,d=(n&8)!==0,p=(n&32)!==0&&!Xh(n),h=p?$h(s):0;let m=!0;for(let b=0;b<o;b++)if(!yv(e.charCodeAt(b))){m=!1;break}if(m){const b=d?s.wordAdvNoLig:s.wordAdv;let w=0,E=0;for(;E<o&&w<u;){const T=e.charCodeAt(E);if(Jh(T)){let X=0,N=-1;T!==10&&(X=T<128?ho(s,T):Cl(s,e[E]),T!==32&&T!==9&&(N=mo(f,e[E],t,r,n)));const G=w*4;i[G]=E,i[G+1]=1,i[G+2]=X,i[G+3]=N,w++,E++;continue}const k=E;let S=T>=33&&T<=126,L=T>=13312&&T<=40959,D=E+1;for(;D<o;){const X=e.charCodeAt(D);if(Jh(X))break;const N=X>=13312&&X<=40959;if(L&&N)break;(X<33||X>126)&&(S=!1),L=N,D++}const U=D-k;if(U===1){let X=T<128?ho(s,T):Cl(s,e[k]);X<0&&(X=0),p&&T>=48&&T<=57&&(X=h);const N=T<128?Fl(f,T,t,r,n):mo(f,e[k],t,r,n),G=w*4;i[G]=k,i[G+1]=1,i[G+2]=X,i[G+3]=N,w++,E=D;continue}const j=e.slice(k,D),K=U<=Ih;let W=K?b.get(j):void 0;W===void 0&&(W=S?e_(s,j,U,d,K):Ev(s,j,U,d,K),K&&(Pl(s),b.set(j,W),s.count++,$t++));const O=Math.min(U,u-w);for(let X=0;X<O;X++){const N=e.charCodeAt(k+X);let G=W[X];p&&N>=48&&N<=57&&(G=h);const Y=N<128?Fl(f,N,t,r,n):mo(f,e[k+X],t,r,n),V=w*4;i[V]=k+X,i[V+1]=1,i[V+2]=G,i[V+3]=Y,w++}E=D}return w}const g=[...Vx.segment(e)],y=b=>/^\s+$/.test(b),_=d?s.wordAdvNoLig:s.wordAdv;let v=0,R=0;for(;R<g.length&&v<u;){const b=g[R],w=b.segment;if(y(w)){let W=0,O=-1;w!==`
`&&(W=Cl(s,w),w!==" "&&w!=="	"&&(O=w.length===1&&w.charCodeAt(0)<128?Fl(f,w.charCodeAt(0),t,r,n):mo(f,w,t,r,n)));const X=v*4;i[X]=b.index,i[X+1]=w.length,i[X+2]=W,i[X+3]=O,v++,R++;continue}const E=R;let T=w.length===1&&w.charCodeAt(0)>=33&&w.charCodeAt(0)<=126,k=Qh(w),S=R+1;for(;S<g.length;){const W=g[S].segment;if(y(W))break;const O=Qh(W);if(k&&O)break;(W.length!==1||W.charCodeAt(0)<33||W.charCodeAt(0)>126)&&(T=!1),k=O,S++}const L=S-E;if(L===1){let W=Cl(s,w);W<0&&(W=0),p&&dd(w)&&(W=h);const O=w.length===1&&w.charCodeAt(0)<128?Fl(f,w.charCodeAt(0),t,r,n):mo(f,w,t,r,n),X=v*4;i[X]=b.index,i[X+1]=w.length,i[X+2]=W,i[X+3]=O,v++,R=S;continue}const D=e.slice(g[E].index,g[S-1].index+g[S-1].segment.length),U=L<=Ih;let j=U?_.get(D):void 0;if(j===void 0){if(T)j=e_(s,D,L,d,U);else{pd(L);for(let N=0;N<L;N++)Tr[N]=Cl(s,g[E+N].segment);zt[0]=0;let W=Tr[0],O=g[E].segment;for(let N=1;N<L;N++)O=d?O+"\u200C"+g[E+N].segment:e.slice(g[E].index,g[E+N].index+g[E+N].segment.length),W=ud(s,O,d),zt[N]=W-Tr[N];const X=U?new Float64Array(L):Of;for(let N=0;N<L;N++){const Y=(N+1<L?zt[N+1]:W)-zt[N];X[N]=Y>0?Y:0}j=X}U&&(Pl(s),_.set(D,j),s.count++,$t++)}const K=Math.min(L,u-v);for(let W=0;W<K;W++){const O=g[E+W],X=O.segment;let N=j[W];p&&dd(X)&&(N=h);const G=X.length===1&&X.charCodeAt(0)<128?Fl(f,X.charCodeAt(0),t,r,n):mo(f,X,t,r,n),Y=v*4;i[Y]=O.index,i[Y+1]=X.length,i[Y+2]=N,i[Y+3]=G,v++}R=S}return v},x.atlasGeneration=()=>(If=!0,Zs),x.atlasSize=e=>e?0:4096;const Tv=e=>e===1?.25:e===2?-.5:e===3?-.25:0,md=Object.freeze({empty:!0,bytes:0,scanned:-1});function t_(e,t,r=!1){const n=se,i=t>>>26&7;if(e.bgen!==yl){const w=Ml(e.size,e.weight,e.style);ad(w);const E=La.measureText(e.c);if(e.bl=E.actualBoundingBoxLeft,e.br=E.actualBoundingBoxRight,e.ba=E.actualBoundingBoxAscent,e.bd=E.actualBoundingBoxDescent,e.style&32&&dd(e.c)&&!Xh(e.style)){const T=jh(w);e.tabShift=($h(T)-ho(T,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=yl}const o=e.tabShift*n+(i<4?Tv(i):0),l=2,s=Math.floor(-e.bl*n+o)-l,f=Math.ceil(e.br*n+o)+l,u=Math.ceil(e.ba*n),d=Math.ceil(e.bd*n),p=f-s,h=u+d+2*l;if(p<=2*l||h<=2*l||p>512+2*(l-1)||h>512+2*(l-1))return md;(p>Pa.width||h>Pa.height)&&(Pa.width=Math.max(Pa.width,Math.ceil(p/64)*64),Pa.height=Math.max(Pa.height,Math.ceil(h/64)*64),ec="",Tl.fillStyle="#000",Tl.textBaseline="alphabetic"),Tl.clearRect(0,0,p,h);const m=Ml(e.size*n,e.weight,e.style);m!==ec&&(Tl.font=m,ec=m),Tl.fillText(e.c,-s+o,l+u);const g=Tl.getImageData(0,0,p,h);let y=0,_=-1;r?_=Zh(e.c)||Rl(e.style)>0?r_(g):0:y=n_(e,()=>r_(g));const v=Av(g);if(!v||v.img.width>512||v.img.height>512)return _<0?md:{empty:!0,bytes:0,scanned:_};const R=v.img.width,b=v.img.height;return{empty:!1,key:t,img:v.img,pw:R,ph:b,color:y,scanned:_,w:R/n,h:b/n,ox:(s+v.dx)/n,oy:(v.dy-u-l)/n,bytes:R*b*4}}const r_=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function n_(e,t){let r=Zh(e.c),n=0,i=0;if(!r&&(n=Rl(e.style),n>0)){const l=wl.get(n)||0,s=e.c.charCodeAt(0);i=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(i||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(n>0){const l=wl.get(n)||0;wl.set(n,l|i|(o?4:0))}return o}function Rv(e,t){if(t.empty){Xe=null,e.w=0;return}Xe={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function Av(e){const t=e.width,r=e.height,n=e.data;let i=r,o=-1,l=t,s=-1;for(let m=0;m<r;m++){const g=m*t*4+3;let y=0;for(;y<t&&n[g+y*4]===0;)y++;if(y===t)continue;let _=t-1;for(;n[g+_*4]===0;)_--;i===r&&(i=m),o=m,y<l&&(l=y),_>s&&(s=_)}if(o<0)return null;const f=s-l+1,u=o-i+1,d=f+2,p=u+2;if(d===t&&p===r&&l===1&&i===1)return{img:e,dx:0,dy:0};const h=new ImageData(d,p);if(f<=64&&u>2&&n.byteOffset%4===0){const m=new Uint32Array(n.buffer,n.byteOffset,t*r),g=new Uint32Array(h.data.buffer,h.data.byteOffset,d*p);for(let y=0;y<u;y++){let _=(y+i)*t+l,v=(y+1)*d+1;for(let R=0;R<f;R++)g[v++]=m[_++]}}else for(let m=0;m<u;m++){const g=((m+i)*t+l)*4;h.data.set(n.subarray(g,g+f*4),((m+1)*d+1)*4)}return{img:h,dx:l-1,dy:i-1}}x.glyph=(e,t)=>{const r=e>=0?Da[e&67108863]:void 0;if(!r){for(let i=0;i<8;i++)t[i]=0;return}let n=null;if(yr.size!==0){const i=yr.get(e);if(i!==void 0&&(yr.delete(e),El-=i.r.bytes,i.e===r&&i.bgen===yl&&i.dpr===se&&i.gen===Zs&&(n=i.r,n.scanned>=0))){const o=n_(r,()=>n.scanned);n=n.empty?md:{...n,color:o,scanned:-1}}}n===null&&(Hn.size!==0&&Hn.delete(e),n=t_(r,e)),Rv(r,n),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!H&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Hn.size<$x;r++){const n=e[r]|0;(n&-268435456)!==0||!Da[n&67108863]||yr.has(n)||Hn.add(n)}ac(0)}};const Mv=(e,t,r)=>{if(!(r.bytes>Oh)){for(;yr.size!==0&&(yr.size>=jx||El+r.bytes>Oh);){const n=yr.keys().next().value;El-=yr.get(n).r.bytes,yr.delete(n)}yr.set(e,{e:t,r,bgen:yl,dpr:se,gen:Zs}),El+=r.bytes}};function Ei(){yr.clear(),El=0,Hn.clear(),fo&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(fo),fo=0),uo&&(clearTimeout(uo),uo=0),Fa&&(document.removeEventListener("visibilitychange",Fa),Fa=null)}function kv(){Fa||(Fa=()=>{document.hidden||(document.removeEventListener("visibilitychange",Fa),Fa=null,ac(0))},document.addEventListener("visibilitychange",Fa))}const Sv=e=>{const t=Rl(e.style);return t?e.style&32&&id(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&Tn.get(t)===void 0:!1};function ac(e){if(!(H||fo||uo||Fa||Hn.size===0)&&typeof requestIdleCallback=="function"){if(e>0){uo=setTimeout(()=>{uo=0,ac(0)},e);return}fo=requestIdleCallback(Dv)}}const Lv=e=>{if(H||Ii||Q!==0||e<qh||At.size>0||e-is<zh||Te&&!ln()||rr||Xt)return!0;if(!on)return!1;for(let t=0;t<Ye;t++){const r=J[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<zh||r.prewarmInFlight&&!kp(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function Dv(e){if(fo=0,H)return;if(typeof document<"u"&&document.hidden){kv();return}const t=performance.now();if(Lv(t)){ac(Gh);return}let r=0;for(;r<Qx&&Hn.size!==0&&performance.now()-t<Jx&&(!e||e.timeRemaining()>=Zx);){const n=Hn.values().next().value;Hn.delete(n);const i=Da[n&67108863];!i||yr.has(n)||Sv(i)||(Mv(n,i,t_(i,n,!0)),r++)}ac(r===0?Gh:0)}x.glyphAheadStats=()=>({entries:yr.size,bytes:El,queued:Hn.size,idle:fo!==0,timer:uo!==0});const a_=(e,t,r,n,i,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const s="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",f=s?e.unpackColorSpace:null;if(s)try{e.unpackColorSpace="srgb"}catch{}o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let u=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,Xe.pw,Xe.ph,1,e.RGBA,e.UNSIGNED_BYTE,i)}catch{u=!1}finally{if(o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s)try{e.unpackColorSpace=f}catch{}}return u},hd=[],_d=()=>{Ei(),Zs++,If=!1;const e=hd[Q]||(hd[Q]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,x.requestFrame())},i_=()=>{const e=hd[Q];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},o_=500;let l_=-1/0;const Fv=()=>vd().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:er)),s_=()=>{_d(),x.requestFrame()},gd=()=>{if(!Fv())return;const e=performance.now();if(e-l_<o_){Bp();return}l_=e;let t=!1;for(const[r,n]of vd()){if(!r||r.isContextLost()||(n?n.atlasTex:er))continue;const i=Ic(r,tr);i&&(n?n.atlasTex=i:er=i,t=!0)}t&&s_()};x.glyphPut=(e,t,r)=>{if(!Xe||Xe.key!==e)return!1;gd();const n=Math.floor(r/4096);if(n<0||n>=tr||t+Xe.pw>4096||r-n*4096+Xe.ph>4096)return Xe=null,!1;if(te==="webgpu"){const u=ot()?Jv(t,r,Xe.img):!1,d=Xe.pw,p=Xe.ph;if(Xe=null,!u)return _d(),!1;const h=Ct[n];return h[0]=Math.min(4096,Math.max(h[0],t+d)),h[1]=Math.min(4096,Math.max(h[1],r-n*4096+p)),!0}const i=!!Xe.color;let o=a_(a,er,t,r,Xe.img,i);if(on)for(let u=0;u<Ye;u++){const d=J[u];u!==Q&&d&&!d.closed&&d.gl&&(a_(d.gl,d.atlasTex,t,r,Xe.img,i)||(o=!1))}const l=Xe.pw,s=Xe.ph;if(Xe=null,!o)return _d(),!1;const f=Ct[n];return f[0]=Math.min(4096,Math.max(f[0],t+l)),f[1]=Math.min(4096,Math.max(f[1],r-n*4096+s)),!0},x.glyphPicture=(e,t)=>{if(!Xe||Xe.key!==e)return!1;const r=Xe.pw*Xe.ph;if(t.length<r*4)return!1;const n=Xe.img.data;for(let i=0;i<r*4;i+=4){const o=n[i+3];Xe.color?(t[i]=Math.round(n[i]*o/255),t[i+1]=Math.round(n[i+1]*o/255),t[i+2]=Math.round(n[i+2]*o/255)):t[i]=t[i+1]=t[i+2]=o,t[i+3]=o}return!0};let xd=null,c_=null,Ul=null;x.atlasPut=(e,t,r,n,i)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=tr||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(i.length<l)return!1;if(!Ul||l>Ul.length){let h=Ul?Ul.length:1024;for(;h<l;)h*=2;h>16777216&&(h=16777216),xd=new ArrayBuffer(h*4),c_=new Uint8Array(xd),Ul=new Uint32Array(xd)}for(let p=0;p<l;p++)Ul[p]=(i[p]&255)*16843009>>>0;const s=c_.subarray(0,l*4);if(te==="webgpu"){if(!ot()||!Zv(e,t,r,n,s))return!1;const p=Ct[o];return p[0]=Math.min(4096,Math.max(p[0],e+r)),p[1]=Math.min(4096,Math.max(p[1],t-o*4096+n)),!0}gd();const f=(p,h)=>{if(!h||p.isContextLost()===!0)return!1;p.bindTexture(p.TEXTURE_2D_ARRAY,h);try{p.texSubImage3D(p.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,p.RGBA,p.UNSIGNED_BYTE,s)}catch{return!1}return!0};let u=f(a,er);if(on)for(let p=0;p<Ye;p++){const h=J[p];p!==Q&&h&&!h.closed&&h.gl&&!f(h.gl,h.atlasTex)&&(u=!1)}if(!u)return!1;const d=Ct[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const vd=()=>{const e=[[a,null]];if(on)for(let t=0;t<Ye;t++){const r=J[t];t!==Q&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),i0)},x.atlasPagesNow=e=>e?1:tr,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===tr)return!0;if(t<1||t>x.atlasPagesMost(!1))return!1;if(te==="webgpu"){if(!ot()||!eb(t))return!1;for(tr=t,Ct.length=Math.min(Ct.length,t);Ct.length<t;)Ct.push([0,0]);return!0}const r=Math.min(t,tr),n=[];let i=!0;for(const[l,s]of vd()){if(!l||l.isContextLost())continue;const f=s?s.atlasTex:er,u=Ic(l,t);if(!u){i=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let h=0;h<r;h++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,h),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,h,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(n.push([l,s,u,f]),l.getError()!==l.NO_ERROR){i=!1;break}}if(!i){for(const[l,,s]of n)l.deleteTexture(s);return!1}let o=!1;for(const[l,s,f,u]of n)s?s.atlasTex=f:er=f,u?l.deleteTexture(u):o=!0;for(tr=t,Ct.length=Math.min(Ct.length,t);Ct.length<t;)Ct.push([0,0]);return o&&s_(),!0},window.__mbref={};let Na=null,An=null,Mn=null;const f_=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,n)=>{Na=document.createElement("canvas"),Na.width=Math.round(e*r),Na.height=Math.round(t*r),An=Na.getContext("2d"),An.fillStyle=f_(n),An.fillRect(0,0,Na.width,Na.height),An.scale(r,r)},x.refText=(e,t,r,n,i,o,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!An)return;An.font=Ml(t,r,n),An.fillStyle=f_(l),An.textBaseline="alphabetic",An.fillText(e,i,o);const f=An.measureText(e);s[0]=f.width,s[1]=-f.actualBoundingBoxLeft,s[2]=-f.actualBoundingBoxAscent,s[3]=f.actualBoundingBoxRight,s[4]=f.actualBoundingBoxDescent},x.refEnd=e=>Na?(window.__mbref[e]=Na.toDataURL("image/png"),Na=An=null,!0):!1,x.refFrame=e=>(Mn=e,!0);let _o=!1,Yn=!1,Ia=!1,Nl=0,Gf=0,zf=20,jn=null,Il=null;function Pv(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,i=r.slice(n,t);if(!i)return 0;try{const o=Cn.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(Il||(Il=De.createElement("canvas")?.getContext?.("2d")||null),Il&&typeof Il.measureText=="function"){Il.font=l;let s=i;if(i.includes("	")){s="";for(const f of i)s+=f==="	"?" ".repeat(8-s.length%8):f}return Math.round(Il.measureText(s).width)}}catch{}return e.scrollLeft||0}let Ti="";function u_(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const qf=()=>ic===4&&hr?hr:tt,Bl=e=>e!=null&&(e===tt||hr!=null&&e===hr);x.setIme=(e,t,r,n,i,o,l,s)=>{_o=e;const f=qf(),u=f===tt?hr:tt;if(e&&Yn&&De.activeElement===f?jn=[t,r,i]:(jn=null,Nl=t,Gf=r,zf=i,f===tt&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${i}px`),u&&(u.value&&(u.value=""),De.activeElement===u&&(oc=!0,u.blur(),oc=!1)),e&&!Yn){const d=f.value!==o||f.selectionStart!==l||f.selectionEnd!==s;f.value!==o&&(f.value=o),(f.selectionStart!==l||f.selectionEnd!==s)&&f.setSelectionRange(l,s),d&&typeof f.scrollWidth=="number"&&(l===0&&s===0?(f.scrollTop=0,f.scrollLeft=0):l===o.length&&s===o.length&&(f.scrollTop=f.scrollHeight,f.scrollLeft=f.scrollWidth)),Ti=o}e||(Yn=!1,Ia=!1,jn=null,tt&&tt.style&&(tt.style.width=""),hr&&hr.value&&(hr.value="",f===hr&&(Ti="")),Bl(De.activeElement)&&De.activeElement.blur()),e&&De.activeElement!==f&&f.focus({preventScroll:!0})};const d_=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let ic=0,oc=!1;x.imeAction=e=>{const t=d_[e]?e:0;if(t===ic)return;const r=qf();ic=t;const n=qf(),i=d_[t];for(const o of["inputmode","enterkeyhint","autocorrect"])i[o]?n.setAttribute(o,i[o]):n.removeAttribute(o);r!==n&&(Yn=!1,Ia=!1,jn=null,r&&r.style&&(r.style.width=""),r.value="",Ti=""),De.activeElement===r&&(Yn=!1,Ia=!1,jn=null,r&&r.style&&(r.style.width=""),oc=!0,r.blur(),oc=!1)};function Cv(e,t,r){const n=Math.min(e.length,t.length);let i=t.length-r;if(i>e.length||!e.endsWith(t.slice(r)))for(i=0;i<n&&e[e.length-1-i]===t[t.length-1-i];)i++;let o=0;for(;o<n-i&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,i>0&&(t.charCodeAt(t.length-i)&64512)===56320&&i--,[o,e.length-i,t.slice(o,t.length-i)]}function Xf(e){if(!ia){const t=$.getBoundingClientRect();ss=t.left,cs=t.top,ia=!0}return[e.clientX-ss,e.clientY-cs]}function p_(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function Uv(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,n=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(n)?e:e+(r-n)}let bd=-1;function Hr(e,t,r,n,i){const[o,l]=Xf(t),s=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;bd=s>0?Uv(s,i!==void 0?i:p_(t)):s;try{Ee.pointer(e,o,l,r)}finally{bd=-1}}const m_=()=>{const e=Cn.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Ol=null;function h_(e=window,t=0){const r=(A,C,F,M)=>A.addEventListener(C,B=>Re(t,()=>F(B)),M),n=()=>!!Ee&&!H&&te!=="pending"&&te!=="none"&&(Bi||!xc()||bt),i=(A,C,F,M)=>A.addEventListener(C,B=>Re(t,()=>{n()&&F(B)}),M),o=i,l=(A,C)=>C?typeof A=="boolean"?{capture:A,signal:C}:A?{...A,signal:C}:{signal:C}:A,s=A=>A.pointerType==="touch",f=A=>(A.shiftKey?1:0)|(A.ctrlKey?2:0)|(A.altKey?4:0)|(A.metaKey?8:0),u=(A,C=!1)=>{Vl=A,Bi&&Ee&&(C||A!==t0)&&Ee.key(0,A)};let d=null,p=null;r(e,"pointerdown",()=>{d=null,p=null},!0);const h=(A,C=null)=>(x.menuKept=!0,A(),d={kept:x.menuKept,pid:C},d.kept),m=(A,C)=>{const F=M=>M.button===2||M.button===0&&M.ctrlKey&&za()===8&&!s(M)?2:M.button===1?3:0;i(A,"pointerdown",M=>{M.preventDefault(),u(f(M));const B=A===$?$:Aa||A,q=M.pointerId|0,ne=F(M);if(At.set(q,{isTouch:s(M),el:B,btn:ne}),d={kept:!0,pid:q},B&&typeof B.setPointerCapture=="function")try{B.setPointerCapture(M.pointerId)}catch{}s(M)?(Hr(10,M,M.pointerId),m_()&&Vd()):ne===2?h(()=>Hr(0,M,2),q):(M.button===0||M.button===1)&&Hr(0,M,ne),_o&&qf().focus({preventScroll:!0})},l(void 0,C)),i(A,"pointermove",M=>{if(s(M)){const B=typeof M.getCoalescedEvents=="function"?M.getCoalescedEvents():null;if(B&&B.length>0)for(let q=0;q<B.length;q++)Hr(q+1<B.length?14:11,B[q],M.pointerId,M.timeStamp,p_(M));else Hr(11,M,M.pointerId)}else Hr(1,M,0)},l(void 0,C)),i(A,"pointerup",M=>{const B=M.pointerId|0,q=At.get(B);if(At.delete(B),p===B){p=null;return}s(M)?(Hr(12,M,M.pointerId),m_()&&Vd()):M.button===0?Hr(2,M,q&&q.btn===2?2:0):(M.button===1||M.button===2)&&Hr(2,M,F(M))},l(void 0,C)),i(A,"touchend",M=>{_o&&M.cancelable&&M.preventDefault()},l({passive:!1},C)),i(A,"pointercancel",M=>(At.delete(M.pointerId|0),s(M)?Hr(13,M,M.pointerId):Hr(3,M,0)),l(void 0,C)),i(A,"pointerleave",M=>{const B=M.relatedTarget,q=B===$||B!=null&&(B===Aa||yn.includes(B));M.pointerType==="mouse"&&!q&&Ee.pointer(7,-1,-1,0)},l(void 0,C)),r(A,"auxclick",M=>{M.button===1&&M.preventDefault()},l(void 0,C)),i(A,"wheel",M=>{const B=M.deltaMode===1?16:M.deltaMode===2?kt:1,[q,ne]=Xf(M),ce=(M.shiftKey?1:0)|(M.ctrlKey?18:0)|(M.altKey?4:0)|(M.metaKey?8:0);ke&&(ke.wheelUntil=performance.now()+ii),qh=performance.now()+ev,x.wheelKept=!0,Ee.wheel(q,ne,M.deltaX*B,M.deltaY*B,(M.deltaMode===1?4:0)|ce<<4),(!M.ctrlKey||x.wheelKept)&&M.preventDefault()},l({passive:!1},C))};Ol=m;const g={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},y={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},_=A=>/^Key[A-Z]$/.test(A)?A.slice(3).toLowerCase():/^Digit[0-9]$/.test(A)?A.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[A]||"",v=new Set(["r","w","t","n","l","q","v"]),R=new Set(["Shift","Control","Alt","Meta","OS"]),b=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),w=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),E=new Map;Nd.set(t,E);const T=new Map,k=A=>{R.has(A.key)&&u(f(A),!0)};i(e,"keydown",A=>{if((A.key==="Meta"||A.key==="OS")&&za()===8){for(const C of E.values())C.meta=!0;for(const C of T.values())C.meta=!0}else if(!b.has(A.key)&&!w.has(A.code)){const C=A.code||A.key;C&&(E.set(C,{meta:!!A.metaKey}),Ud=Ud+1&2147483647)}k(A)},!0),i(e,"keyup",k,!0);const S=A=>xe?.(E1,0,A?1:0),L=(A,C,F)=>{C&&A&&T.set(A.code||A.key,{code:C,meta:!!A.metaKey}),Ee.key(C,F)};let D=!0,U=null;const j=(A,C,F)=>{D=h(()=>L(A,C,F)),U=d,D&&A.preventDefault()},K=A=>!!A?.closest?.("#a11y"),W=A=>!Bl(A)&&!K(A)&&(!!A?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(A?.tagName)),O=(A,C)=>{Ee.key(A,C),xe?.(Tc,A,C)},X=()=>{if(E.clear(),S(!1),T.size){const A=[...T.values()];T.clear();for(const C of A)xe?.(Tc,C.code,0)}u(0,!0)};i(e,"keyup",A=>{if(A.key==="Meta"||A.key==="OS"){if(za()===8)for(const[M,B]of E)B.meta&&E.delete(M)}else{const M=A.code||A.key;M&&E.delete(M)}if(A.code==="Space"&&S(!1),A.isComposing||A.keyCode===229)return;if(A.key==="Meta"||A.key==="OS"){if(za()===8){const M=f(A),B=[];for(const[q,ne]of T)ne.meta&&(T.delete(q),B.push(ne.code));for(const q of B)xe?.(Tc,q,M)}return}const C=A.code||A.key;if(A.key==="ContextMenu"&&D&&!W(A.target)&&A.preventDefault(),U&&(A.key==="ContextMenu"||A.key==="F10")){const M=U;U=null,e.setTimeout(()=>Re(t,()=>{d===M&&(d=null)}),100)}const F=T.get(C);F&&(T.delete(C),xe?.(Tc,F.code,f(A)))},!0),r(e,"contextmenu",A=>{if(A.defaultPrevented||W(A.target))return;const C=d;if(d=null,At.size>(C&&At.has(C.pid)?1:0)||(C?C.kept:K(A.target))){A.preventDefault();return}if(!C)return;const M=C.pid===null?void 0:At.get(C.pid);if(M){At.delete(C.pid),p=C.pid;try{M.el.releasePointerCapture(C.pid)}catch{}Hr(3,A,0)}X()}),r(e,"blur",()=>{d=null,X()});let N=0,G=!1,Y=NaN,V=NaN,re=null;const de=A=>{const C=A.dataTransfer&&A.dataTransfer.types;return C?typeof C.contains=="function"&&!Array.isArray(C)?C.contains("Files"):Array.from(C).includes("Files"):!1},oe=A=>{A.wid=t,x.post("invar.drop",JSON.stringify(A),null)},le=A=>{G=!0;const[C,F]=Xf(A);if(C===Y&&F===V)return;Y=C,V=F;const M=JSON.stringify({type:"over",x:C,y:F,wid:t});if(re&&Kt.length>0&&Kt[Kt.length-1]===re){re[1]=M,re[3]=Ec("invar.drop")+Ec(M);return}const B=Kt.length;x.post("invar.drop",M,null),re=Kt.length===B+1?Kt[B]:null},Ae=A=>{const C=G;N=0,G=!1,Y=NaN,V=NaN,re=null,C&&A&&oe({type:"left"})};r(e,"dragenter",A=>{de(A)&&(A.preventDefault(),N++,le(A))}),r(e,"dragover",A=>{if(de(A)){if(A.preventDefault(),A.dataTransfer)try{A.dataTransfer.dropEffect="copy"}catch{}le(A)}}),r(e,"dragleave",A=>{G&&(N=Math.max(0,N-1),N===0&&Ae(!0))}),r(e,"drop",A=>{if(!de(A)){Ae(!0);return}A.preventDefault(),Ae(!1);const[C,F]=Xf(A),M=x.dropFiles(A.dataTransfer);M>0?oe({type:"drop",x:C,y:F,pick:M,paths:[]}):oe({type:"left"})}),r(e,"blur",()=>Ae(!0)),r(e,"pagehide",()=>{E.clear(),Nd.delete(t)}),r(De,"visibilitychange",()=>{De.hidden&&X()});const ie=A=>za()===8?A.metaKey:A.ctrlKey,ue=(A,C)=>ie(A)&&(v.has(C)&&!(C==="l"&&A.shiftKey)||!A.altKey&&!(A.ctrlKey&&A.metaKey)&&["+","=","-","0"].includes(C)),pe=A=>{if(za()!==8||!A.ctrlKey||A.metaKey)return 0;const C=/^[a-z]$/i.test(A.key)?A.key.toLowerCase():/^Key[A-Z]$/.test(A.code)?A.code.slice(3).toLowerCase():A.key;return A.altKey?{b:20,f:21}[C]||0:A.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(C)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[C]||0},Ie=[tt,hr].filter(Boolean);for(const A of Ie)o(A,"keydown",C=>{if(C.isComposing||C.keyCode===229)return;const F=f(C);if(Li&&y[C.key]){const q=y[C.key];if(q===54||q===51&&F===1){j(C,q,F);return}L(C,q,F),C.preventDefault();return}if(Li&&(C.metaKey||C.ctrlKey||C.altKey)&&!g[C.key]){if(C.getModifierState?.("AltGraph")&&!C.metaKey)return;const ne=C.key.length===1&&C.key.charCodeAt(0)>=32&&C.key.charCodeAt(0)<127?C.key.toLowerCase():_(C.code);ne&&!ue(C,ne)&&(L(C,1e3+ne.charCodeAt(0),F),C.preventDefault());return}if(!Li&&za()===8&&C.ctrlKey&&!C.altKey&&!C.metaKey&&!C.shiftKey&&C.key.toLowerCase()==="o"){L(C,7,1),Ee.key(3,0),C.preventDefault();return}const M=!Li&&pe(C);if(M){L(C,M,C.shiftKey?1:0),C.preventDefault();return}if((C.metaKey||C.ctrlKey)&&!g[C.key]){const q=C.key.toLowerCase(),ne=ie(C)?{a:12,c:13,x:14}[q]:void 0;ne?(L(C,ne,F),C.preventDefault()):q.length===1&&!ue(C,q)&&(L(C,1e3+q.charCodeAt(0),F),C.preventDefault());return}if(!Li&&C.key==="F10"&&F===1){j(C,51,F);return}const B=g[C.key];if(B===54){j(C,B,F);return}B&&(L(C,B,F),C.preventDefault())});i(e,"keydown",A=>{const C=A===Yf;if(C&&(Yf=null),A.defaultPrevented&&!C||Bl(A.target)||_o||A.isComposing||A.keyCode===229||A.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(A.target?.tagName)||!Li&&A.altKey&&!A.shiftKey&&!A.ctrlKey&&!A.metaKey&&A.key==="ArrowLeft"&&L_(A))return;const F=f(A);if(!Li&&A.key==="F10"&&F===1){j(A,51,F);return}const M=g[A.key];if(M===54){j(A,M,F);return}if(M){L(A,M,F),A.preventDefault();return}const B=A.key.length===1?A.key.toLowerCase():"";if(!B||ue(A,B))return;A.code==="Space"&&!A.repeat&&S(!0);const q=ie(A)?{a:12,c:13,x:14}[B]:void 0;L(A,q??1e3+B.charCodeAt(0),F),A.preventDefault()}),i(e,"mouseup",A=>{A.button===3&&L_(A)});for(const A of Ie)o(A,"input",C=>{if(C.isComposing||Yn)return;const F=Ti,M=A.value;Ti=M;const[B,q,ne]=Cv(F,M,A.selectionStart);if(B===q&&ne===`
`){O(7,0);return}q>B&&Ee.text(3,"",B,q),(q>B||ne)&&Ee.text(0,ne,0,0)});for(const A of Ie)r(A,"blur",()=>{!oc&&_o&&$f()>0&&!Bl(De.activeElement)&&(Ee.text(7,"",0,0),x.requestFrame())});const ht=A=>{const C=[...A.clipboardData?.files||[]];if(C.length)Id={files:C,text:A.clipboardData.getData("text/plain")||""},O(1118,za());else{const F=A.clipboardData?.getData("text/plain")||"";if(F&&Bl(A.target))Ee.text(0,F,0,0);else if(F)return}A.preventDefault()};for(const A of Ie)o(A,"paste",ht);i(e,"paste",A=>{Bl(A.target)||ht(A)});for(const A of Ie)o(A,"compositionstart",()=>{if(Yn=!0,Ia=!1,jn=null,A===tt){const C=Pv(A),F=Math.max(A.scrollWidth||0,C)+1024;A.style.left=`${Nl-C}px`,A.style.width=`${F}px`,A.scrollLeft=0}}),o(A,"compositionupdate",C=>{const F=C.data||"";F&&(Ia=!0),Ee.text(1,F,F.length,0)});for(const A of Ie)o(A,"compositionend",C=>{const F=Ia;Yn=!1,Ia=!1;const M=jn;if(jn=null,A===tt&&(A.style.width=""),M&&(C.data||!F)){const[B,q,ne]=M;Nl=B,Gf=q,zf=ne,A.style.left=`${B}px`,A.style.top=`${q}px`,A.style.height=`${ne}px`}else A===tt&&(A.style.left=`${Nl}px`);Ti=A.value,Ee.text(1,"",0,0),C.data&&Ee.text(0,C.data,0,0)});const Fe=()=>Re(t,()=>{Lo=!0,ia=!1,x.requestFrame()});r(e,"resize",Fe),r(e,"scroll",()=>{ia=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{ia=!1,x.requestFrame()}),r(e.visualViewport,"scroll",()=>{ia=!1,x.requestFrame()}));const et=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),st=A=>{if(nr)try{nr.abort()}catch{}nr=typeof AbortController=="function"?new AbortController:null;const C=nr?nr.signal:void 0;if(ar){try{ar.disconnect()}catch{}ar=null}m(A,C),t===0?(A.addEventListener("webglcontextlost",Ov,l(void 0,C)),A.addEventListener("webglcontextrestored",()=>Re(0,Gv),l(void 0,C))):(A.addEventListener("webglcontextlost",F=>{F.preventDefault(),Re(t,R0)},l(void 0,C)),A.addEventListener("webglcontextrestored",()=>Re(t,()=>{oi(),Jo(),Dt=-1,J[t]&&J[t].texs&&J[t].texs.clear(),Cd(),x.requestFrame()}),l(void 0,C))),et&&(ar=new et(Fe),ar.observe(A))};if(Qa=st,st($),e.matchMedia){let A;const C=()=>{A&&A.removeEventListener("change",F),A=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),A.addEventListener("change",F)},F=()=>{C(),x.requestFrame()};C()}}const Nv=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{De.body.style.cursor=Nv[e]||"default"},x.setSystemTip=e=>{const t=$||De.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{if(n&&i.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),i.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function __(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function g_(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function x_(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,i=r.height;if(!(n>0&&i>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(n,i),f=s.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,f)=>o.toBlob(u=>u?s(u):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=__(),r=g_();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=x_(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let wd=0;const Ri=new Map;function v_(){if(!Ri.size)return;const e=Array.from(Ri.values());Ri.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if(H)return 0;const t=__(),r=g_();if(!t||!t.write||!r)return 0;let n,i;const o=new Promise((d,p)=>{n=d,i=p});o.catch(()=>{});const l=wd=wd>=1073741823?1:wd+1,s={resolveBlob:n,rejectBlob:i,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(s.doneFired||s.cancelled||H)return;s.doneFired=!0,Ri.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=s.onDone;s.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,i(d),0}return Ri.set(l,s),Promise.resolve(u).then(()=>f(!0),()=>f(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=Ri.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||H)){r.finishCalled=!0;try{const n=x_(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(i=>{r.cancelled||H||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(i))},i=>{r.cancelled||H||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},x.clipboardImageCancel=e=>{const t=Ri.get(e);t&&(Ri.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Qt=null,b_=[];x.textMenuOwn=e=>{b_=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,n,i,o)=>{if(!e){Qt&&(Qt.remove(),Qt=null);return}if(!Qt){Qt=document.createElement("div"),Qt.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Qt.addEventListener(d,p=>p.stopPropagation());document.body.append(Qt)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>Ee.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Ee.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,za())],[8,l?"\u5168\u9009":"Select all",()=>Ee.key(12,0)],...b_.map((d,p)=>[64,d,()=>Ee.key(60+p,0)])];Qt.replaceChildren();for(const[d,p,h]of s){if(!(o&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",g=>{g.stopPropagation(),Qt&&(Qt.remove(),Qt=null),h(),x.requestFrame()}),Qt.append(m)}const f=$.getBoundingClientRect(),u=r-48;Qt.style.left=f.left+t+n/2+"px",Qt.style.top=f.top+(u>=8?u:r+i+12)+"px"};const w_=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!w_)return-1;const r=w_.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Hd&&t.splice(0,t.length-Hd)},x.benchMode=()=>Number(fc.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>bd;const yd=new Map,Ai=new Map,Wf=[];let Ba=0,We=0,Mi=!1,ki=!1;function Ed(e){!cn||!cn.u||!cn.u.u_gamut||cn.gamutSent!==e&&(a.uniform1f(cn.u.u_gamut,e),cn.gamutSent=e)}function y_(e,t,r){let n=We?1:0;if(e>0&&t){let i;if(r!==void 0)i=r?1:0;else if(e<=qe)i=t.gamutP3?1:0;else if(t.gamutP3!==void 0)i=t.gamutP3?1:0;else return n;i&&!We?n|=2:!i&&We&&(n|=4)}return n}function Iv(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function go(){const e=We,r=Ba===1&&Iv(Cn||(typeof window<"u"?window:null))?1:0;if(ot()&&ye&&ye.ctx&&he&&he.device&&!he.lost){if((r?!ki:ki)||We!==r){const n=o=>{const l={device:he.device,format:he.surfFmt,alphaMode:"premultiplied",usage:I_};return o&&(l.colorSpace=o),l};let i=!1;if(r)try{ye.ctx.configure(n("display-p3")),i=!0}catch{try{ye.ctx.configure(n())}catch{}}else try{ye.ctx.configure(n())}catch{}ki=i,We=i?1:0,We!==e&&(qc(),ye.blPyCache=null,ye.cvOk=!1,ye.swapOk=!1,ye.solidBundle=null,Ze=!0,x.requestFrame())}return}if(a&&!(a.isContextLost&&a.isContextLost())){if((r?!Mi:Mi)||We!==r){let n=!1;if(r){if("drawingBufferColorSpace"in a)try{a.drawingBufferColorSpace="display-p3",n=a.drawingBufferColorSpace==="display-p3"}catch{}if(n&&"unpackColorSpace"in a)try{a.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in a)try{a.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in a)try{a.unpackColorSpace="srgb"}catch{}}if(Mi=!!(r&&n),We=Mi?1:0,We!==e){if(Q!==0&&J[Q]&&J[Q].texs)for(const[i,o]of J[Q].texs)i>ur&&i<=_l&&o&&(o.gen=-1);qc(),lr=null,lt=!1,Ze=!0,vt++,x.requestFrame()}}return}We=0}function E_(){if(!J[0]){go();return}for(let e=0;e<Ye;e++){const t=J[e];!t||e!==0&&(t.closed||t.closing)||Re(e,go)}}let Gl=null;function T_(e){if(!e||e.closed||e.closing||e.p3Unsub||Ba!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const n=e.wid,i=()=>{Ba===1&&!e.closed&&!e.closing&&Re(n,go)};typeof r.addEventListener=="function"?(r.addEventListener("change",i),e.p3Unsub=()=>{try{r.removeEventListener("change",i)}catch{}}):typeof r.addListener=="function"&&(r.addListener(i),e.p3Unsub=()=>{try{r.removeListener(i)}catch{}})}catch{}}function R_(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function A_(){if(Gl){try{Gl()}catch{}Gl=null}for(let e=1;e<Ye;e++)J[e]&&R_(J[e])}function Bv(){if(Ba!==1){A_();return}if(!Gl&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{Ba===1&&E_()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),Gl=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),Gl=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<Ye;e++){const t=J[e];t&&!t.closed&&!t.closing&&T_(t)}}x.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(Ba=t,Bv(),E_(),!0)},x.surfaceGamut=()=>We?1:0;const M_=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=yd.get(e);if(!t&&(t=matchMedia(e),yd.set(e,t),t)){const r=n=>{Ai.set(e,!!(n&&"matches"in n?n.matches:t.matches)),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),Ai.set(e,!!t.matches),Wf.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),Ai.set(e,!!t.matches),Wf.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var k_=()=>{for(const e of Wf)e();Wf.length=0,yd.clear(),Ai.clear(),A_(),Ba=0,We=0,Mi=!1,ki=!1};if(x.mediaMatches=e=>{if(Ai.has(e))return Ai.get(e);const t=M_(e);return Ai.has(e)?Ai.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])M_(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Td=null,S_=!1;x.setBack=e=>{Td=e},x.backEnabled=e=>{S_=e};const L_=e=>!Td||!S_?!1:(e.preventDefault(),Td(2,0,1,0),!0);let zl=null,ql=!1;const Ov=e=>{e.preventDefault(),ef(!0),Re(0,R0),zl&&requestAnimationFrame(()=>zl.restoreContext())},Gv=()=>{if(tr=1,Ct=[[0,0]],on)for(let e=0;e<Ye;e++){const t=J[e];e===Q||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Ic(t.gl,1),t.cvOk=!1,t.blPyCache=null)}oi(),Jo(),pt.clear();for(const e of gn.values())e.prog=null;Os=null,il=null,ol=null,ll=null,sl=null,cl=null,mt=null,Dt=-1,Er();for(const e of Gt.values())e.tex=null,bl(e);for(const[e,t]of He)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Co.delete(je+":"+e),Vf(e),t.pdf?Zu(e,t):Ff(e,t.bytes||t.blob,t.maxPx));zl=null,ql=!0,xe&&xe(v0,0,0),x.requestFrame()};x.drive=e=>$e.drive(e);const zv=4*1024*1024;let I=null,z=0,Rd=42;const dr=new Map;let D_=1;const F_=typeof TextDecoder<"u"?new TextDecoder:null,Ad=e=>{if(F_)return F_.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let xo=null;function qv(){if(I)return Promise.resolve(I);if(xo)return xo;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=cc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),xo=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const i=new Uint8Array(n,0,4);return i[0]!==0||i[1]!==97||i[2]!==115||i[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const i=n.instance.exports,o=i.ghostty_alloc(0,4096);if(!o)return null;I=i,z=o;try{const l=i.ghostty_type_json(),s=new Uint8Array(i.memory.buffer);let f=l;for(;s[f]!==0;)f++;const d=JSON.parse(Ad(s.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Rd=d)}catch{}return I}).then(n=>(n||(xo=null),n)).catch(()=>(xo=null,null)),xo}catch{return xo=null,Promise.resolve(null)}}function P_(e){const t=new DataView(I.memory.buffer),r=new Uint8Array(I.memory.buffer),n=z+440,i=l=>(t.setUint16(n,l,!0),r[n+2]=0,I.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return i(1)&&(o|=1),i(2004)&&(o|=2),r[z]=0,I.ghostty_terminal_get(e.term,11,z)===0&&r[z]!==0&&(o|=4),t.setInt32(z,0,!0),I.ghostty_terminal_get(e.term,6,z)===0&&t.getInt32(z,!0)===1&&(o|=8),i(1007)&&(o|=16),i(1004)&&(o|=32),I.ghostty_terminal_get(e.term,31,z+112)===0&&(o|=64),r[z]=1,(I.ghostty_terminal_get(e.term,32,z)!==0||r[z]!==0)&&(o|=128),o}function C_(e,t){if(!I)return null;const r=e>0?e:1,n=t>0?t:1;if(I.ghostty_terminal_new(0,z,r,n)!==0)return null;const i=new DataView(I.memory.buffer).getUint32(z,!0);if(I.ghostty_render_state_new(0,z)!==0)return I.ghostty_terminal_free(i),null;const o=new DataView(I.memory.buffer).getUint32(z,!0);if(I.ghostty_render_state_row_iterator_new(0,z)!==0)return I.ghostty_render_state_free(o),I.ghostty_terminal_free(i),null;const l=new DataView(I.memory.buffer).getUint32(z,!0);if(I.ghostty_render_state_row_cells_new(0,z)!==0)return I.ghostty_render_state_row_iterator_free(l),I.ghostty_render_state_free(o),I.ghostty_terminal_free(i),null;const s=new DataView(I.memory.buffer).getUint32(z,!0);new DataView(I.memory.buffer).setUint32(z,zv,!0),I.ghostty_terminal_set(i,28,z);let f=0,u=0;return I.ghostty_mouse_encoder_new(0,z)===0&&(f=new DataView(I.memory.buffer).getUint32(z,!0),new Uint8Array(I.memory.buffer)[z]=1,I.ghostty_mouse_encoder_set(f,5,z)),I.ghostty_mouse_event_new(0,z)===0&&(u=new DataView(I.memory.buffer).getUint32(z,!0)),{term:i,render:o,rowIt:l,cells:s,mouse:f,mouseEv:u}}function U_(e,t){const r=t.length;if(r<=2816)new Uint8Array(I.memory.buffer).set(t,z+1280),I.ghostty_terminal_vt_write(e.term,z+1280,r);else{const n=I.ghostty_alloc(0,r);if(!n)return;new Uint8Array(I.memory.buffer).set(t,n),I.ghostty_terminal_vt_write(e.term,n,r),I.ghostty_free(0,n,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!I){const l=D_++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return dr.set(l,s),qv().then(f=>{const u=dr.get(l);if(!u||!u.pending)return;const d=f?C_(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,x.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let h=0;h<p.length;h++){const m=p[h];m.op==="write"?U_(u,m.data):m.op==="resize"?(I.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&N_(u,m.kind,m.value)}x.requestFrame()}),l}const i=C_(r,n);if(!i)return 0;const o=D_++;return dr.set(o,{...i,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},x.termWrite=(e,t)=>{const r=dr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}I&&U_(r,t)}},x.termResize=(e,t,r,n,i)=>{const o=dr.get(e);if(!o||o.closed)return;const l=t>0?t:1,s=r>0?r:1,f=n>0?n:8,u=i>0?i:16;if(o.pending){o.cols=l,o.rows=s,o.pendingOps.push({op:"resize",cols:l,rows:s,cw:f,ch:u});return}I&&(I.ghostty_terminal_resize(o.term,l,s,f,u),o.mouseSynced=!1)},x.termModes=e=>{const t=dr.get(e);return t&&t.closed?-1:t&&!t.pending&&I?P_(t):0},x.termFrame=(e,t)=>{const r=dr.get(e);if(!r||r.pending||r.closed||!I||I.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(I.memory.buffer),i=new Uint8Array(I.memory.buffer);t&1&&(n.setInt32(z,2,!0),I.ghostty_render_state_set(r.render,1,z)),I.ghostty_render_state_get(r.render,1,z);const o=n.getUint16(z,!0);I.ghostty_render_state_get(r.render,2,z);const l=n.getUint16(z,!0);I.ghostty_render_state_get(r.render,3,z);const s=n.getInt32(z,!0);i[z]=0,I.ghostty_render_state_get(r.render,11,z);const f=i[z]!==0;i[z]=0,I.ghostty_render_state_get(r.render,14,z);const u=i[z]!==0;i[z]=0,I.ghostty_render_state_get(r.render,12,z);const d=i[z]!==0;n.setInt32(z,1,!0),I.ghostty_render_state_get(r.render,10,z);const p=n.getInt32(z,!0);let h=0,m=0,g=!1;u&&(I.ghostty_render_state_get(r.render,15,z),h=n.getUint16(z,!0),I.ghostty_render_state_get(r.render,16,z),m=n.getUint16(z,!0),i[z]=0,I.ghostty_render_state_get(r.render,17,z),g=i[z]!==0);const y=I.ghostty_terminal_get(r.term,18,z)===0,_=y?i[z]:0,v=y?i[z+1]:0,R=y?i[z+2]:0,b=I.ghostty_terminal_get(r.term,19,z)===0,w=b?i[z]:0,E=b?i[z+1]:0,T=b?i[z+2]:0,k=I.ghostty_terminal_get(r.term,20,z)===0,S=k?i[z]:0,L=k?i[z+1]:0,D=k?i[z+2]:0;let U=0;f&&u&&(U|=1),d&&(U|=2),g&&(U|=4),k&&(U|=8),y&&(U|=16),b&&(U|=32);const j=P_(r);n=new DataView(I.memory.buffer),i=new Uint8Array(I.memory.buffer);const K=z+16;n.setBigUint64(K,0n,!0),n.setBigUint64(K+8,0n,!0),n.setBigUint64(K+16,0n,!0),I.ghostty_terminal_get(r.term,9,K);const W=Number(n.getBigUint64(K,!0)&0xffffffffn)>>>0,O=Number(n.getBigUint64(K+8,!0)&0xffffffffn)>>>0,X=Number(n.getBigUint64(K+16,!0)&0xffffffffn)>>>0;let N=r.buf,G=0;const Y=et=>{if(G+et<=N.length)return;let st=N.length*2;for(;st<G+et;)st*=2;const A=new Uint8Array(st);A.set(N.subarray(0,G)),N=r.buf=A},V=et=>{Y(1),N[G++]=et&255},re=et=>{Y(2),N[G++]=et&255,N[G++]=et>>>8&255},de=et=>{Y(4),N[G++]=et&255,N[G++]=et>>>8&255,N[G++]=et>>>16&255,N[G++]=et>>>24&255};V(1),V(s===2?2:s===1?1:0),re(o),re(l),re(h),re(m),V(p>=0&&p<=3?p:1),V(U),re(j),V(_),V(v),V(R),V(w),V(E),V(T),V(S),V(L),V(D),V(0),de(W),de(O),de(X);const oe=G;re(0),de(0);let le=0,Ae=!1;const ie=z+512,ue=z+256,pe=z+160,Ie=z+176,ht=z+192,Fe=BigInt(Rd);if(s!==0&&(n.setUint32(z,r.rowIt,!0),I.ghostty_render_state_get(r.render,4,z)===0))for(;I.ghostty_render_state_row_iterator_next_dirty(r.rowIt,z);){n=new DataView(I.memory.buffer),i=new Uint8Array(I.memory.buffer);const et=n.getUint16(z,!0);n.setUint32(ue,8,!0);let st=65535,A=65535;I.ghostty_render_state_row_get(r.rowIt,4,ue)===0&&(st=n.getUint16(ue+4,!0),A=n.getUint16(ue+6,!0)),re(et),re(st),re(A);const C=G;re(0);let F=0;if(n.setUint32(z,r.cells,!0),I.ghostty_render_state_row_get(r.rowIt,3,z)===0){let M=0;for(;I.ghostty_render_state_row_cells_next(r.cells);){const B=M++;let q=0;if(I.ghostty_render_state_row_cells_get(r.cells,1,z)===0){const qa=n.getBigUint64(z,!0);q=Number(qa>>Fe&3n)}if(q===2||q===3)continue;n.setUint32(Ie,ht,!0),n.setUint32(Ie+4,64,!0),n.setUint32(Ie+8,0,!0);let ne=I.ghostty_render_state_row_cells_get(r.cells,9,Ie)===0?n.getUint32(Ie+8,!0):0;ne===1&&i[ht]===32&&(ne=0),ne>64&&(ne=64),i.fill(0,pe,pe+16),I.ghostty_render_state_row_cells_get(r.cells,2,pe);const ce=n.getUint16(pe+12,!0)&2047,me=I.ghostty_render_state_row_cells_get(r.cells,6,z)===0,fe=me?i[z]:0,Be=me?i[z+1]:0,at=me?i[z+2]:0,be=I.ghostty_render_state_row_cells_get(r.cells,5,z)===0,Jt=be?i[z]:0,vo=be?i[z+1]:0,kn=be?i[z+2]:0;let Yr=!1,Zt=0,mr=0,Tt=0;const Fi=i[pe+8];if(Fi===2)Zt=i[pe+9],mr=i[pe+10],Tt=i[pe+11],Yr=!0;else if(Fi===1&&(Ae||(Ae=I.ghostty_render_state_get(r.render,9,ie)===0),Ae)){const qa=i[pe+9]*3;Zt=i[ie+qa],mr=i[ie+qa+1],Tt=i[ie+qa+2],Yr=!0}if(ne===0&&!be&&(ce&2e3)===0)continue;let Jn=ce;me&&(Jn|=2048),be&&(Jn|=4096),Yr&&(Jn|=8192),re(B),V(q===1?2:1),V(ne),re(Jn),me&&(V(fe),V(Be),V(at)),be&&(V(Jt),V(vo),V(kn)),Yr&&(V(Zt),V(mr),V(Tt)),ne>0&&(Y(ne),N.set(i.subarray(ht,ht+ne),G),G+=ne),F++}}N[C]=F&255,N[C+1]=F>>>8&255,le++}return I.ghostty_render_state_clean(r.render),N[oe]=le&255,N[oe+1]=le>>>8&255,N.slice(0,G)};function N_(e,t,r){const n=z+88,i=new DataView(I.memory.buffer);if(new Uint8Array(I.memory.buffer).fill(0,n,n+24),t===0)i.setInt32(n,2,!0),i.setInt32(n+8,r|0,!0);else if(t===1)i.setInt32(n,0,!0);else if(t===2)i.setInt32(n,1,!0);else if(t===3)i.setInt32(n,3,!0),i.setUint32(n+8,r>0?r>>>0:0,!0);else return;I.ghostty_terminal_scroll_viewport(e.term,n)}x.termScroll=(e,t,r)=>{const n=dr.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}I&&N_(n,t,r)}},x.termSelect=(e,t,r,n,i,o)=>{const l=dr.get(e);if(!l||l.pending||l.closed||!I)return 0;const s=z+112;if(t===0)return l.dragActive=!1,I.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(I.memory.buffer).fill(0,s,s+20),I.ghostty_terminal_select_all(l.term,s)===0&&I.ghostty_terminal_set(l.term,22,s)===0?1:0;const f=new DataView(I.memory.buffer),u=new Uint8Array(I.memory.buffer);I.ghostty_terminal_get(l.term,1,z);const d=Math.max(1,f.getUint16(z,!0));I.ghostty_terminal_get(l.term,2,z);const p=Math.max(1,f.getUint16(z,!0)),h=(w,E)=>w<=0?0:w>=E?E-1:w|0,m=h(r,d),g=h(n,p),y=h(i,d),_=h(o,p),v=z+40,R=z+64,b=z+136;if(u.fill(0,v,v+48),f.setInt32(v,1,!0),f.setUint16(v+8,m,!0),f.setUint32(v+12,g,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,b,b+24),I.ghostty_terminal_grid_ref(l.term,v,b+4)!==0?0:(f.setUint32(b,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?I.ghostty_terminal_select_word(l.term,b,s):I.ghostty_terminal_select_line(l.term,b,s))===0&&I.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const w=z+16;f.setBigUint64(w+8,0n,!0),I.ghostty_terminal_get(l.term,9,w);const E=Number(f.getBigUint64(w+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=m,l.dragScreenY0=E+g,l.dragActive=!0}return u.fill(0,v,v+48),f.setInt32(v,2,!0),f.setUint16(v+8,l.dragScreenX0,!0),f.setUint32(v+12,l.dragScreenY0>>>0,!0),f.setInt32(R,1,!0),f.setUint16(R+8,y,!0),f.setUint32(R+12,_,!0),u.fill(0,s,s+20),I.ghostty_terminal_grid_ref(l.term,v,s)!==0||I.ghostty_terminal_grid_ref(l.term,R,s+8)!==0?0:I.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function Xv(e,t){if(I.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(I.memory.buffer),n=new Uint8Array(I.memory.buffer);if(r.setUint32(z,e.rowIt,!0),I.ghostty_render_state_get(e.render,4,z)!==0)return"";const i=z+256,o=z+176,l=z+192,s=BigInt(Rd),f=[];for(;I.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(I.memory.buffer),n=new Uint8Array(I.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(i,8,!0),I.ghostty_render_state_row_get(e.rowIt,4,i)!==0)continue;u=r.getUint16(i+4,!0),d=r.getUint16(i+6,!0)}if(r.setUint32(z,e.cells,!0),I.ghostty_render_state_row_get(e.rowIt,3,z)!==0)continue;let p=0,h="";for(;I.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(I.ghostty_render_state_row_cells_get(e.cells,1,z)===0){const y=Number(r.getBigUint64(z,!0)>>s&3n);if(y===2||y===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const g=I.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;h+=g>0?Ad(n.subarray(l,l+Math.min(g,64))):" "}f.push(h.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}x.termText=(e,t)=>{const r=dr.get(e);if(!r||r.pending||r.closed||!I)return"";const n=z+112;if(t!==0&&I.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&I.ghostty_formatter_terminal_new&&I.ghostty_formatter_terminal_new(0,z,r.term)===0){let i=new DataView(I.memory.buffer),o=new Uint8Array(I.memory.buffer);const l=i.getUint32(z,!0);o[z]=1,I.ghostty_formatter_set(l,3,z),I.ghostty_formatter_set(l,2,z),I.ghostty_formatter_set(l,4,n);let s="";if(I.ghostty_formatter_format_alloc(l,0,z,z+4)===0){i=new DataView(I.memory.buffer),o=new Uint8Array(I.memory.buffer);const f=i.getUint32(z,!0),u=i.getUint32(z+4,!0);f&&u&&(s=Ad(o.subarray(f,f+u))),I.ghostty_free(0,f,u)}return I.ghostty_formatter_free(l),s}return Xv(r,t!==0)},x.termMouse=(e,t,r,n,i,o,l,s,f,u)=>{const d=dr.get(e);if(!d||d.pending||d.closed||!I||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(I.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(I.memory.buffer),h=new Uint8Array(I.memory.buffer);h[z]=d.mouseButtons!==0?1:0,I.ghostty_mouse_encoder_set(d.mouse,4,z);const m=z+264;h.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,s>0?s:1,!0),p.setUint32(m+12,f>0?f:1,!0),p.setUint32(m+16,u>0?u:1,!0),I.ghostty_mouse_encoder_set(d.mouse,3,m),I.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?I.ghostty_mouse_event_set_button(d.mouseEv,r):I.ghostty_mouse_event_clear_button(d.mouseEv),I.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const g=z+432;p.setFloat32(g,i<0?0:i,!0),p.setFloat32(g+4,o<0?0:o,!0),I.ghostty_mouse_event_set_position(d.mouseEv,g);const y=z+304;if(p.setUint32(z,0,!0),I.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,y,128,z)!==0)return new Uint8Array(0);const _=new DataView(I.memory.buffer).getUint32(z,!0);return _?new Uint8Array(I.memory.buffer).slice(y,y+_):new Uint8Array(0)},x.termClose=e=>{const t=dr.get(e);t&&(dr.delete(e),!(t.pending||t.closed||!I)&&(t.mouseEv&&I.ghostty_mouse_event_free(t.mouseEv),t.mouse&&I.ghostty_mouse_encoder_free(t.mouse),I.ghostty_render_state_row_cells_free(t.cells),I.ghostty_render_state_row_iterator_free(t.rowIt),I.ghostty_render_state_free(t.render),I.ghostty_terminal_free(t.term),dr.delete(e)))};const wb=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,yb=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,I_=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Md=3;function lc(e){if(e){he&&he.cancelPendingMipmap&&he.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const B_=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Ge=null,sc=null,kd=null,Xl=null;function pr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function Wv(e){if(Ge)return Ge;if(typeof e!="function")return null;let t=null;try{t=e(jv())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<B_.length;r++)if(typeof t[B_[r]]!="function")return null;return Ge=t,Ge}function O_(e,t){typeof t=="function"&&(bt||H||te==="webgl2"||te==="none"||xr&&xr.settled||(kd=e,sc=t,xr&&!xr.settled&&typeof xr.onCompanion=="function"&&xr.onCompanion(e===Md?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{O_(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&O_(e.abi,e.factory)}function Kv(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(cc&&typeof URL=="function")try{const n=e?new URL(cc,e):new URL(cc),i=new URL("./host_webgpu.js",n);return n.search&&(i.search=n.search),i.href}catch{}return"./host_webgpu.js"}function G_(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,i=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&i>=64&&o>=262144}function Sd(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Nt=Math.max(0,Nt-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Nt+t<=s1?(Nt+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!bt&&!H&&te==="webgpu"?(Re(0,()=>$n("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function Wl(){if(Xl){const t=Xl;Xl=null,t({cancelled:!0})}if(!xr)return;const e=xr;if(xr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,pr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const Hv=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function Kf(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function Vv(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&Hv.test(r[n]))return!0}return!1}function z_(){if(xr||bt||H||!xc())return xr;const e=Kf();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const i={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};i.promise=new Promise(u=>{n=u}),i.settle=u=>{if(i.settled){u&&u.device&&pr(u.device);return}if(i.settled=!0,i.onCompanion=null,i.timer&&(clearTimeout(i.timer),i.timer=0),i.script&&(i.script.onload=null,i.script.onerror=null,i.script=null),!u||!u.ok){if(i.device){const d=i.device;i.device=null,pr(d)}u&&u.device&&pr(u.device)}n(u)},i.promise.catch(()=>{}),xr=i;let o=null,l=null,s=!1;const f=()=>{if(s||i.settled||i.cancelled||H||!o||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{i.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(i.settled||i.cancelled||H)){if(!d||!d.ok){i.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}i.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{i.settled||i.cancelled||H||i.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(i.onCompanion=u=>{if(i.settled||i.cancelled||H)return;if(!u||!u.ok||typeof u.factory!="function"){i.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=Wv(u.factory);if(!d){i.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},i.timer=setTimeout(()=>{i.timedOut=!0,i.timer=0,i.settle({ok:!1,reason:"wgpu-timeout"})},r),sc)i.onCompanion(kd===Md?{ok:!0,factory:sc}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")i.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=Kv();if(!u)i.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");i.script=d,d.async=!0,d.src=u,d.onload=()=>{i.settled||i.cancelled||H||(sc?i.onCompanion(kd===Md?{ok:!0,factory:sc}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):i.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{i.settled||i.cancelled||H||i.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?i.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{i.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!i.settled&&!i.cancelled&&!H&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||H)return;if(!u)try{u=await e.requestAdapter({})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||H)return;if(!u){i.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=u0();if((!d||d==="auto")&&Vv(u)){i.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!G_(u.limits)){i.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{p=await u.requestDevice()}catch{i.settle({ok:!1,reason:"wgpu-device-error"});return}if(i.settled||i.cancelled||H){pr(p);return}if(!p){i.settle({ok:!1,reason:"wgpu-no-device"});return}if(i.device=p,p.limits&&!G_(p.limits)){i.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const g=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+g)});const h=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:h},f()}catch{i.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{i.settle({ok:!1,reason:"wgpu-probe-error"})}),i}function Yv(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d");if(!i)return null;i.drawImage(e,0,0);const l=i.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let f=0;f<s.length;f+=4){const u=l[f+3];u===255?(s[f]=l[f],s[f+1]=l[f+1],s[f+2]=l[f+2],s[f+3]=255):u===0?(s[f]=0,s[f+1]=0,s[f+2]=0,s[f+3]=0):(s[f]=(l[f]*u+127)/255|0,s[f+1]=(l[f+1]*u+127)/255|0,s[f+2]=(l[f+2]*u+127)/255|0,s[f+3]=u)}return s}catch{return null}}function jv(){return{AD_MAX:dt,AD_PEAK_W:Gc,ATLAS:4096,BLUR_LAYERS:Bc,FRAME_SNAP_ID_MAX:Sm,FRAME_SNAP_ID_MIN:km,GLASS_SLOTS:Ar,H:x,INST:P,LAYER_TEX:qe,MB_BLUR_2D_PX:$p,MB_BLUR_2D_SG:Y0,MB_BLUR_7X7_SG:j0,MB_WINS:Ye,MB_X4_SG:Ms,STREAM_TEX:ur,VEIL_MAX:Nn,VEIL_SETTLE_SEC:Jp,VEIL_TAU:Qp,adAdvanceCurMask:tm,adCollectAndMatch:em,adFillUniforms:J0,adFinalizeFrame:tu,adNextDt:Z0,bandOut:wa,bareTextBox:Ro,blur2dLooks:um,blurDownsamplePlan:No,blurParams:ys,boxHits:eo,captureKeys:_n,closeGlassParts:cm,computeDonorPlan:pu,customShaders:gn,cut:Z,damageBounds:rl,damageHits:Us,damagePinnedSlots:to,destroyDeviceOnce:pr,donorEligTids:Cs,fallbackToWebGL2:$n,finishPresent:qu,frameBoxes:Yc,frameIndex:tl,freeVideoPicture:gl,gadBox:On,ggb:Ts,glassIdleTick:Xc,gmap:yt,grabLevels:cu,grabOf:Zi,grabSame:_m,blurLayerBounds:jc,blurBitsShiftEq:Xp,grabShiftSame:gm,grad:H0,gshape:K0,guvc:nt,images:He,inWin:Re,invalidateWgpuSurfaces:iu,isRedundantClearRect:hu,isSimpleRect:Bs,isWgpuActive:ot,applyCurrentWinColorGamut:go,colorGamutRequested:()=>Ba===1,surfaceGamutP3:()=>We===1,layers:pt,liquidKindFor:Lc,mbBands:Mm,meshExactInt:_i,mipCount:vs,outsideCut:du,plainBlurBits:qp,plainClip:gs,progLevelPx:C0,rememberCapture:Ns,resetsGlassBinding:lu,rtH:an,rtScale:Pn,rtW:nn,shiftStretched:Vc,shotAt:ct,slotGone:Ga,slotsForget:Oa,slotsInvalidate:qc,slotsInvalidateLayer:$i,streams:Gt,takeParts:sm,texSourceOf:no,underSame:bm,underShiftSame:xm,underTake:fu,veilAssign:Q0,views:ge,webglBackend:Kc,webglGlassLightAngle:im,webglRenderDirty:om,webglRenderScrollShift:lm,wins:J,withVideoPictures:hh,writeRefFrameDataUrl:Wu,get activeBackendKind(){return te},set activeBackendKind(e){te=e},get adCurDt(){return Xo},set adCurDt(e){Xo=e},get adCurMask(){return Nr},set adCurMask(e){Nr=e},get adFrameSerial(){return Cr},set adFrameSerial(e){Cr=e},get adMode(){return sr},set adMode(e){sr=e},get adSameAgain(){return Ko},set adSameAgain(e){Ko=e},get adSettling(){return va},set adSettling(e){va=e},get adSlots(){return Ue},set adSlots(e){Ue=e},get adStreamsSeen(){return Wo},set adStreamsSeen(e){Wo=e},get adToldSame(){return Ho},set adToldSame(e){Ho=e},get atlasPagesN(){return tr},set atlasPagesN(e){tr=e},get canvas(){return $},set canvas(e){$=e},get cb(){return Ee},set cb(e){Ee=e},get contextAnew(){return ql},set contextAnew(e){ql=e},get cssH(){return kt},set cssH(e){kt=e},get cssW(){return Wt},set cssW(e){Wt=e},get curH(){return Sr},set curH(e){Sr=e},get curScale(){return Fn},set curScale(e){Fn=e},get curW(){return kr},set curW(e){kr=e},get cutOn(){return Ne},set cutOn(e){Ne=e},get deviceGen(){return Rt},set deviceGen(e){Rt=e},get dirty(){return Lt},set dirty(e){Lt=e},get dirtyTold(){return Bt},set dirtyTold(e){Bt=e},get dirtyWhole(){return Ze},set dirtyWhole(e){Ze=e},get donorOfBuf(){return hi},set donorOfBuf(e){hi=e},get donorPlanReady(){return nl},set donorPlanReady(e){nl=e},get dpr(){return se},set dpr(e){e!==se&&Ei(),se=e},get drewMissing(){return Yt},set drewMissing(e){Yt=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return Gn},set f32Gen(e){Gn=e},get fallbackLocked(){return bt},set fallbackLocked(e){bt=e},get fastRectOn(){return Is},set fastRectOn(e){Is=e},get firstFrameSubmitted(){return qd},set firstFrameSubmitted(e){qd=e},get gadN(){return $o},set gadN(e){$o=e},get glassDrawn(){return di},set glassDrawn(e){di=e},get glassLightAngle(){return Ir},set glassLightAngle(e){Ir=e},get glassSlotsClock(){return Go},set glassSlotsClock(e){Go=e},get gn(){return Rs},set gn(e){Rs=e},get gthrough(){return As},set gthrough(e){As=e},get lastB(){return jo},set lastB(e){jo=e},get lastG(){return Yo},set lastG(e){Yo=e},get lastKept(){return Ur},set lastKept(e){Ur=e},get lastN(){return ui},set lastN(e){ui=e},get lastR(){return Vo},set lastR(e){Vo=e},get missing(){return hn},set missing(e){hn=e},get refFrameName(){return Mn},set refFrameName(e){Mn=e},get renderBackend(){return $e},set renderBackend(e){$e=e},get rendering(){return ba},set rendering(e){ba=e},get shiftCh(){return el},set shiftCh(e){el=e},get shiftCw(){return Zo},set shiftCw(e){Zo=e},get shiftCx(){return Qi},set shiftCx(e){Qi=e},get shiftCy(){return Ji},set shiftCy(e){Ji=e},get shiftDxPx(){return pi},set shiftDxPx(e){pi=e},get shiftDyPx(){return mi},set shiftDyPx(e){mi=e},get shiftHas(){return cr},set shiftHas(e){cr=e},get stopped(){return H},set stopped(e){H=e},get streamShows(){return Sa},set streamShows(e){Sa=e},get stripsOn(){return Zc},set stripsOn(e){Zc=e},get underIdx(){return Fr},set underIdx(e){Fr=e},get underNowN(){return pa},set underNowN(e){pa=e},get underPicked(){return ma},set underPicked(e){ma=e},get underRows(){return gt},set underRows(e){gt=e},get underRowsN(){return zo},set underRowsN(e){zo=e},get veil(){return ee},set veil(e){ee=e},get videoPending(){return Tf},set videoPending(e){Tf=e},get wgpuFramePipelinesPending(){return hc},set wgpuFramePipelinesPending(e){hc=e},get wgpuLayerGen(){return Xd},set wgpuLayerGen(e){Xd=e},get wgpuPipelinesPending(){return s0},set wgpuPipelinesPending(e){s0=e},get wgpuState(){return he},set wgpuState(e){he=e},get wgpuWin(){return ye},set wgpuWin(e){ye=e},get winActive(){return Q},set winActive(e){Q=e}}}function $v(e){Ge&&Ge.destroyWgpuWin(e)}function Hf(){Ge?Ge.destroyWgpuDevice():(s0=0,hc=0)}function q_(e,t,r){return Ge?Ge.wgpuUploadRgbaTexture(e,t,r):null}function Qv(e){return Ge?Ge.wgpuUploadBitmapTexture(e):null}function X_(e,t=null){return Ge?Ge.wgpuUploadStream(e,t):!1}function Jv(e,t,r){return Ge?Ge.wgpuPutGlyph(e,t,r):!1}function Zv(e,t,r,n,i){return Ge?Ge.wgpuAtlasPut(e,t,r,n,i):!1}function eb(e){return Ge?Ge.wgpuAtlasResizePages(e):!1}function tb(e,t,r,n,i,o){return Ge?Ge.wgpuLayerRender(e,t,r,n,i,o):0}function W_(e){return Ge?Ge.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function rb(e){return Ge?Ge.wgpuSetupPopupWindow(e):!1}function Ld(e,t){const n=(t||De||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const i of[...e.attributes])i&&i.name&&i.name!=="style"&&i.name!=="id"&&i.name!=="class"&&n.setAttribute(i.name,i.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function nb(){if(Un&&(cancelAnimationFrame(Un),Un=0),oa=!1,Uo(),hs(),fi){try{cancelAnimationFrame(fi)}catch{}fi=0}for(let e=1;e<Ye;e++){const t=J[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,Mc(t.prewarmTimer,t.prewarmIsIdle),Sc(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function K_(e,t,r=!1,n=Q){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(At&&At.size>0){const i=[...At.entries()];At.clear();const o=[];for(const[l,s]of i){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Ee&&typeof Ee.pointer=="function"){const l=n>0?J[n]:null,s=()=>{if(!(H||!Ee||typeof Ee.pointer!="function"))for(let f=0;f<o.length&&!(H||!Ee||typeof Ee.pointer!="function"||n>0&&(J[n]!==l||!l||l.closed||l.closing));f++){const[u,d]=o[f];try{Ee.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{H||n>0&&(J[n]!==l||!l||l.closed||l.closing)||Re(n,s)}):s()}}}function ab(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;ka(e);const i=e.createTexture();return i?(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||Qs(e)?(e.deleteTexture(i),null):i):null}function $n(e,t,r=!1){if(bt||H)return!1;const n=te==="webgpu",i=!!(r||Ii);bt=!0,Rt++,Wl(),ef(!0,i),nb(),Hf();const o=$;if(t&&o){if(K_(o,De,i,0),nr){try{nr.abort()}catch{}nr=null}if(ar){try{ar.disconnect()}catch{}ar=null}$=Ld(o,De),J[0]&&(J[0].canvas=$)}ls=!1,l0=!1,$e=Kc,n&&(tr=1,Ct=[[0,0]]);try{oi()}catch(l){return a=null,te="none",Le=e+"+webgl2-failed",Ja("none",Le),x.stop(),Za("invar:fatal",{backend:"none",reason:Le,error:l}),!1}if(te="webgl2",Le=e,Ja("webgl2",e),go(),t&&typeof Qa=="function"&&Qa($),n){Jo(),pt.clear();for(const s of gn.values())s.prog=null,s.wgpu=null;Os=null,il=null,ol=null,ll=null,sl=null,cl=null,mt=null,Dt=-1,Er();for(const s of Gt.values())s.tex=null,s.wgpuTex=null,s.wgpuView=null,bl(s);const l=Df(a);for(const[s,f]of He)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const u=ab(a,f.w,f.h,f.cpuPixels);if(u){f.cpuPixelsOwned&&(Nt=Math.max(0,Nt-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:vs(f.w,f.h),gamutP3:0,lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(Nt=Math.max(0,Nt-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Co.delete(je+":"+s),f.pdf?Zu(s,f):Ff(s,f.bytes||f.blob,f.maxPx)}for(let s=1;s<Ye;s++){const f=J[s];if(!f||f.closed||f.closing)continue;let u=!1;if(Re(s,()=>{try{if(K_($,De,i,s),nr){try{nr.abort()}catch{}nr=null}if(ar){try{ar.disconnect()}catch{}ar=null}$=Ld($,De),f.canvas=$,oi(),Jo(),Dt=-1,f.texs.clear(),Cd(),typeof Qa=="function"&&Qa($),u=!0}catch(d){x.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),!u){Ga(f,!0);try{f.win.close()}catch{}}}ql=!0,xe&&(i?queueMicrotask(()=>{!H&&xe&&xe(v0,1,0)}):xe(v0,0,0))}else for(const l of Gt.values())l.shown&&!l.tex&&bl(l);return Za("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Rt}),Ze=!0,lt=!1,x.requestFrame(),!0}function Dd(e,t){a=null,te="none",Le=e,Ja("none",Le),x.stop(),Za("invar:fatal",{backend:"none",reason:Le,error:t})}let Kl=null;function H_({warmPipelines:e=!1}={}){if(H)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Kl)return e?Kl.then(async n=>H?{backend:"none",fallbackReason:"stopped"}:te==="webgpu"&&he&&he.backend?(await he.backend.warmCorePipelines({requireKind0:!0}),H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Le}):n):Kl;if(te!=="pending")return e&&te==="webgpu"&&he&&he.backend?he.backend.warmCorePipelines({requireKind0:!0}).then(()=>H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Le}):Promise.resolve({backend:te,fallbackReason:Le});const t=(async()=>{const n=++Rt,i=gc();if(i==="webgpu"&&!bt){const R=d0();R&&(bt=!0,Le=R)}if(i!=="webgpu"||bt){if(Wl(),te==="pending"){try{oi()}catch(R){const b=Le?Le+"+webgl2-failed":"webgl2-failed";throw Dd(b,R),R}Ja("webgl2",Le),Le&&Za("invar:backend",{backend:"webgl2",fallbackReason:Le,gen:Rt})}return H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Le}}if(!Kf()){if(!$n("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Le}}const l=xr||z_(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(H)return s&&s.device&&pr(s.device),{backend:"none",fallbackReason:"stopped"};if(bt||Rt!==n)return s&&s.device&&pr(s.device),{backend:te,fallbackReason:Le};if(!s||!s.ok||!Ge){if(s&&s.device&&pr(s.device),!$n(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Le}}const{device:f,surfFmt:u}=s;let d=null;try{d=$.getContext("webgpu")}catch{d=null}if(!d){if(pr(f),!$n("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Le}}ls=!0;let p=null,h=null;const m=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let g=!1;const y=f.lost&&typeof f.lost.then=="function"?f.lost.then(R=>({lost:!0,info:R})):new Promise(()=>{});try{m&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),g=!0),d.configure({device:f,format:u,alphaMode:"premultiplied",usage:I_}),l0=!0;const R=f.createCommandEncoder();if(f.queue.submit([R.finish()]),g){g=!1;let b=null;const w=new Promise(D=>{b=D,Xl=D}),E=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),T=Number.isFinite(E)&&E>0?E:3e3;let k=0;const S=new Promise(D=>{k=setTimeout(()=>{k=0,D({timedOut:!0})},T)}),L=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);L.catch(()=>{});try{const D=await Promise.race([L.then(U=>({errs:U})),y,w,S]);if(!(D&&D.cancelled)){if(D&&D.timedOut)p="wgpu-init-scope-timeout";else if(D&&D.lost)h="wgpu-lost-before-frame:"+(D.info&&D.info.reason||"unknown");else if(D&&D.errs){const U=D.errs.find(Boolean);U&&(p="wgpu-init-scope-error:"+(U.message||String(U)))}}}finally{k&&(clearTimeout(k),k=0),Xl===b&&(Xl=null)}}}catch{g&&(g=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(H)return pr(f),{backend:"none",fallbackReason:"stopped"};if(bt||Rt!==n)return pr(f),{backend:te,fallbackReason:Le};if(p||h){if(pr(f),!$n(p||h,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Le}}const _=n;let v=null;try{i0=Math.min(256,(f.limits&&f.limits.maxTextureArrayLayers)|0||256),v=Ge.createWebGPUBackend(s)}catch{if(pr(f),!$n("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Le}}he=v.state,l&&l.device===f&&(l.device=null),ye={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},J[0]&&(J[0].wgpuWin=ye),$e=v,ki=!1,We=0,f.lost&&typeof f.lost.then=="function"&&f.lost.then(R=>{H||f.__invarDestroyed||R&&R.reason==="destroyed"||Rt!==_||te!=="webgpu"||Re(0,()=>$n("wgpu-device-lost:"+(R&&R.reason||"unknown"),!0))}).catch(()=>{}),Ja("webgpu",null),go(),Za("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Rt});for(const R of Gt.values())R.shown&&!R.wgpuTex&&bl(R);return e?await v.warmCorePipelines({requireKind0:!0}):v.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Le}})();Kl=t;const r=()=>{Kl===t&&(Kl=null)};return t.then(r,r),t}x.run=(e,t,r,n,i,o)=>{document.title=e,$=document.getElementById("c"),Wn&&$&&$.style&&($.style.zIndex="1"),tt=document.getElementById("ime"),tt&&tt.style&&(tt.style.whiteSpace="pre",tt.style.overflowWrap="normal",tt.style.pointerEvents="none",tt.style.tabSize="8"),hr=u_(document,tt),ml("graphics");let s=gc()==="webgpu"&&!bt,f=null;if(s){const d=d0();d?(bt=!0,Le=d,s=!1,f=d):Kf()||(bt=!0,Le="wgpu-unsupported",s=!1,f="wgpu-unsupported")}let u=null;if(!s){Wl();try{oi()}catch(d){Dd(f?f+"+webgl2-failed":"webgl2-failed",d);return}Ja($e.kind,Le),Le&&Za("invar:backend",{backend:"webgl2",fallbackReason:Le,gen:Rt});for(const d of Gt.values())d.shown&&!d.tex&&bl(d)}h_(),ge.size&&Yu(),db(),J[0]={wid:0,win:window,closed:!1,closing:!1,wake:g0,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:nr,rebindCanvasEl:Qa,activePointers:At},window.addEventListener("pagehide",()=>{for(let d=1;d<Ye;d++){const p=J[d];if(p&&!p.closed){Ga(p,!1);try{p.win.close()}catch{}}}}),t0=0,Ee={frame:t,pointer:r,wheel:n,key:(d,p)=>{t0=p,i(d,p)},text:o},window.__mb=Ee,b0(),ml("firstFrame"),s?(u=H_({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([Lh,u]).then(()=>{H||te==="none"||te==="pending"||(Bi=!0,x.requestFrame())})):Lh.then(()=>{H||te==="none"||(Bi=!0,x.requestFrame())})};const ib=17,V_=new Map;function ob(e){Object.assign(e,{canvas:$,gl:a,vs:Dn,vsAd:$r,prog:a0,progs:_t,progFlat:Ya,ufVp:Jl,progRect:Zn,urVp:Zl,urScale:es,urTop:ts,urBlur:rs,progGen:vt,progNow:it,postProgs:ea,adProg:In,adPeakProg:Bn,vao:ta,quadBuf:pc,instTex:Qr,instTexRows:Ao,blCompTex:Mo,glBound:ns,maxTex2d:ua,atlasTex:er,standTex:we,ta:tt,pw:hr,U:h0,ADU:Pr,ADPU:ha,extParallel:as,pvs:ko,progsAll:So,glGen:Mr,prewarmQueued:ja,prewarmTimer:ra,prewarmIsIdle:$a,prewarmInFlight:Te,prewarmPlan:ke,prewarmPolls:Ut,prewarmNeedIdle:na,prewarmTarget:tn,shaderWaitRaf:rr,shaderWaitStart:qt,shaderWaitReadyCount:Ui,shaderWaitHidden:aa,shaderDeferred:Xt,presentedOnce:Ni,lastPresentAt:is,startNeededGen:rn,startNeededScale:ei,startNeededPending:Mt,pendingFences:ti,pendingProgs:wt,pendingFlat:Jr,pendingRect:Zr,pendingPostProgs:en,pendingAd:_r,pendingAdPeak:gr,cssW:Wt,cssH:kt,dpr:se,curW:kr,curH:Sr,curScale:Fn,rectLeft:ss,rectTop:cs,rectValid:ia,sizeDirty:Lo,sizeObserver:ar,lv:ae,lvW:ca,lvH:fa,bdTex:rt,lensLv:ft,lensW:fn,lensH:un,lensOx:Ki,lensOy:Hi,lensVpW:li,lensVpH:si,lensPh:ci,blTex:Dr,blFb:or,blW:bs,blH:ws,blPy:Me,blPyW:dn,blPyH:pn,blPyCache:lr,glassSlots:ut,glassSlotsClock:Go,glassFrameSeq:Es,adTex:_a,adFb:ga,adPeakTex:xa,adPeakFb:Vi,adCur:Yi,adSlots:Ue,veil:ee,adLastTime:qo,adFrameSerial:Cr,adSettling:va,adRaf:fi,adStreamsSeen:Wo,adSameAgain:Ko,lastN:ui,lastR:Vo,lastG:Yo,lastB:jo,lastKept:Ur,f32:c,cv:_e,cv2:Je,cvOk:lt,ufVpW:Ls,ufVpH:Ds,target:ze,dirty:Lt,dirtyWhole:Ze,dirtyTold:Bt,shiftHas:cr,shiftCx:Qi,shiftCy:Ji,shiftCw:Zo,shiftCh:el,shiftDxPx:pi,shiftDyPx:mi,missing:hn,drewMissing:Yt,cutOn:Ne,glassLightAngle:Ir,uploadedFor:Dt,imeActive:_o,composing:Yn,compHasData:Ia,imeX:Nl,imeY:Gf,imeH:zf,imePendingPos:jn,taHad:Ti,imeKind:ic,viewLayer:Wn,under:Aa,coverBoxes:yn,takePresses:Ol,doc:De,hostWin:Cn,glassIdle:Qo,wgpuWin:ye,canvasAbort:nr,rebindCanvasEl:Qa,activePointers:At,surfaceGamutP3:We,glGamutApplied:Mi,wgpuGamutApplied:ki})}function lb(e){({canvas:$,gl:a,vs:Dn,vsAd:$r,prog:a0,progs:_t,progFlat:Ya,ufVp:Jl,progRect:Zn,urVp:Zl,urScale:es,urTop:ts,urBlur:rs,progGen:vt,progNow:it,postProgs:ea,adProg:In,adPeakProg:Bn,vao:ta,quadBuf:pc,instTex:Qr,instTexRows:Ao,blCompTex:Mo,glBound:ns,maxTex2d:ua,atlasTex:er,standTex:we,ta:tt,pw:hr,U:h0,ADU:Pr,ADPU:ha,extParallel:as,pvs:ko,progsAll:So,glGen:Mr,prewarmQueued:ja,prewarmTimer:ra,prewarmIsIdle:$a,prewarmInFlight:Te,prewarmPlan:ke,prewarmPolls:Ut,prewarmNeedIdle:na,prewarmTarget:tn,shaderWaitRaf:rr,shaderWaitStart:qt,shaderWaitReadyCount:Ui,shaderWaitHidden:aa,shaderDeferred:Xt,presentedOnce:Ni,lastPresentAt:is,startNeededGen:rn,startNeededScale:ei,startNeededPending:Mt,pendingFences:ti,pendingProgs:wt,pendingFlat:Jr,pendingRect:Zr,pendingPostProgs:en,pendingAd:_r,pendingAdPeak:gr,cssW:Wt,cssH:kt,dpr:se,curW:kr,curH:Sr,curScale:Fn,rectLeft:ss,rectTop:cs,rectValid:ia,sizeDirty:Lo,sizeObserver:ar,lv:ae,lvW:ca,lvH:fa,bdTex:rt,lensLv:ft,lensW:fn,lensH:un,lensOx:Ki,lensOy:Hi,lensVpW:li,lensVpH:si,lensPh:ci,blTex:Dr,blFb:or,blW:bs,blH:ws,blPy:Me,blPyW:dn,blPyH:pn,blPyCache:lr,glassSlots:ut,glassSlotsClock:Go,glassFrameSeq:Es,adTex:_a,adFb:ga,adPeakTex:xa,adPeakFb:Vi,adCur:Yi,adSlots:Ue,veil:ee,adLastTime:qo,adFrameSerial:Cr,adSettling:va,adRaf:fi,adStreamsSeen:Wo,adSameAgain:Ko,lastN:ui,lastR:Vo,lastG:Yo,lastB:jo,lastKept:Ur,f32:c,cv:_e,cv2:Je,cvOk:lt,ufVpW:Ls,ufVpH:Ds,target:ze,dirty:Lt,dirtyWhole:Ze,dirtyTold:Bt,shiftHas:cr,shiftCx:Qi,shiftCy:Ji,shiftCw:Zo,shiftCh:el,shiftDxPx:pi,shiftDyPx:mi,missing:hn,drewMissing:Yt,cutOn:Ne,glassLightAngle:Ir,uploadedFor:Dt,imeActive:_o,composing:Yn,compHasData:Ia,imeX:Nl,imeY:Gf,imeH:zf,imePendingPos:jn,taHad:Ti,imeKind:ic,viewLayer:Wn,under:Aa,coverBoxes:yn,takePresses:Ol,doc:De,hostWin:Cn,glassIdle:Qo,wgpuWin:ye,canvasAbort:nr,rebindCanvasEl:Qa,activePointers:At,surfaceGamutP3:We,glGamutApplied:Mi,wgpuGamutApplied:ki}=e)}function Fd(e){if(e===Q)return!0;const t=J[e],r=J[Q];return!t||!r||e!==0&&t.closed?!1:(ob(r),lb(t),Q=e,!0)}function Re(e,t){if(e===Q)return t();const r=Q;if(Fd(e))try{return t()}finally{Fd(r)}}const Vr=()=>Q===0||!J[0]?a:J[0].gl,Si=e=>{const t=e>0&&e<Ye?J[e]:null;return t&&!t.closed&&!t.closing?t:null},Y_=()=>ct<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function j_(e,t,r,n,i){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),i===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,i);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),s}function Pd(){const e=a.createTexture();return e?(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),e):null}function sb(e,t,r){if(!e||!a)return null;let n=e.texs.get(t);if(t>ur&&t<=qe){if(!r.shown)return null;const p=r.shownGen||0;if(n&&n.gen===p)return n.tex;if(a.isContextLost&&a.isContextLost())return null;if(a.activeTexture(a.TEXTURE1),!n){const h=Pd();if(!h)return null;n={tex:h,gen:-1},e.texs.set(t,n)}return a.bindTexture(a.TEXTURE_2D,n.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r.shown),n.gen=p,n.gamutP3=a.unpackColorSpace==="display-p3"?1:0,n.tex}if(n)return n.tex||null;if(a.isContextLost&&a.isContextLost())return null;const i=t<=ur?r.gamutP3?1:0:r.gamutP3,o=j_(J[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=Df(a);let s=r.w,f=r.h,u=o;if(s>l||f>l){const p=l/Math.max(s,f);s=Math.max(1,Math.min(l,Math.round(r.w*p))),f=Math.max(1,Math.min(l,Math.round(r.h*p)));const h=a,m=r.tex,g={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:i};e.texs.set(t,g);const y=()=>!e.closed&&e.texs.get(t)===g&&no(t)===r&&r.tex===m;return Qu(o,r.w,r.h,s,f,y).then(_=>{if(!_||!y()){e.texs.get(t)===g&&e.texs.delete(t);return}const v=e.gl||h;if(!v||v.isContextLost&&v.isContextLost()){e.texs.get(t)===g&&e.texs.delete(t);return}try{v.activeTexture(v.TEXTURE1),ka(v);const R=v.createTexture();if(!R){e.texs.get(t)===g&&e.texs.delete(t);return}if(v.bindTexture(v.TEXTURE_2D,R),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),v.pixelStorei(v.UNPACK_ALIGNMENT,4),v.texImage2D(v.TEXTURE_2D,0,v.RGBA,s,f,0,v.RGBA,v.UNSIGNED_BYTE,_),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR_MIPMAP_LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),v.generateMipmap(v.TEXTURE_2D),Qs(v)||v.isContextLost&&v.isContextLost()){v.deleteTexture(R),e.texs.get(t)===g&&e.texs.delete(t);return}if(g.tex=R,g.pending=!1,e.cvOk=!1,e.glassSlots){const b=Math.fround(t);for(let w=0;w<Ar;w++)ji(e.glassSlots[w],b)&&(e.glassSlots[w].valid=!1,e.glassSlots[w].refs=null)}x.requestFrame()}catch{e.texs.get(t)===g&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===g&&e.texs.delete(t)}),null}a.activeTexture(a.TEXTURE1),ka(a);const d=Pd();return d?(a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,s,f,0,a.RGBA,a.UNSIGNED_BYTE,u),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D),Qs(a)||a.isContextLost&&a.isContextLost()?(a.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:i}),d)):null}function Vf(e){if(!on)return;const t=Math.fround(e),r=[];for(let n=1;n<Ye;n++){const i=J[n];if(!i||i.closed||i.closing)continue;let o=!!(i.texs&&i.texs.has(e));if(!o){const l=n===Q?ut:i.glassSlots;if(l){for(let s=0;s<l.length;s++)if(ji(l[s],t)){o=!0;break}}}if(!o){const l=n===Q?ye:i.wgpuWin;if(l&&l.glassSlots){for(let s=0;s<l.glassSlots.length;s++)if(ji(l.glassSlots[s],t)){o=!0;break}}}o&&r.push(n)}Oa(e),$i(e);for(let n=0;n<r.length;n++){const i=r[n];if(i===Q)lt=!1,lr=null,ye&&(ye.blPyCache=null);else{const o=J[i];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function Oa(e){if(on)for(let t=1;t<Ye;t++){const r=J[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===Q?a:r.gl).deleteTexture(n.tex)}catch{}}}function Cd(){if(!(!J[0]||!J[0].atlasTex||!er))for(let e=0;e<Ct.length&&e<tr;e++){const[t,r]=Ct[e];if(!t||!r)continue;const n=j_(J[0].gl,J[0].atlasTex,t,r,e);n&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,er),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,a.RGBA,a.UNSIGNED_BYTE,n))}}function Ga(e,t){if(e.closed)return;Q===e.wid&&Fd(0),e.closed=!0;for(const[n,i]of hl)i.owner===e.wid&&hl.delete(n);on--;try{const n=e.win.innerWidth,i=e.win.innerHeight;e.role&&n>0&&i>0&&V_.set(e.role,{w:n,h:i,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,R_(e),e.wgpuWin&&($v(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const i of[e.atlasTex,e.standTex])i&&r.deleteTexture(i);for(const i of e.lv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.lensLv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blPy||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blTex||[])i&&r.deleteTexture(i);for(const i of e.blFb||[])i&&r.deleteFramebuffer(i);for(const i of e.glassSlots||[])i.bt&&(r.deleteFramebuffer(i.bfb),r.deleteTexture(i.bt));for(const i of e.adFb||[])i&&r.deleteFramebuffer(i);for(const i of e.adTex||[])i&&r.deleteTexture(i);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const i of e.progs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.postProgs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.pendingProgs||[])Lr(i,r);for(const i of e.pendingPostProgs||[])Lr(i,r);_s(e.pendingFences,r);for(const i of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Lr(i,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Lr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const i of e.veil.fb)i&&r.deleteFramebuffer(i);for(const i of e.veil.tex)i&&r.deleteTexture(i)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const i of e.vsAd.values())r.deleteShader(i);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}Mc(e.prewarmTimer,e.prewarmIsIdle),Sc(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Ln).fill(null),postProgs:new Array(jr+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(jr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Ln).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:n0(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:$0(),veil:zc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of ge.values())n.wid===e.wid&&(so(n)&&gl(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(!t){J[e.wid]===e&&(J[e.wid]=null),x.tellState&&x.tellState();return}queueMicrotask(()=>{J[e.wid]===e&&(J[e.wid]=null),xe&&xe(ib,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame()})}function cb(){for(let e=1;e<Ye;e++){const t=J[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Ga(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(()=>$_(t))}}}function $_(e){if(e.pending=!1,e.raf=0,!(H||e.closed||e.closing)){if(e.win.closed){Ga(e,!0);return}!Bi||!Ee||window.__done!==void 0||Re(e.wid,()=>{b0(),Ii=!0,i_();const t=performance.now();e.wake.at=-1,ni=t;try{Ee.frame(Wt,Math.max(1,kt),se,t)}finally{ni=-1,Ii=!1}})}}function fb(e){if(!Y_()||!J[0]||!Ee||te==="pending"||te==="none")return 0;let t=1;for(;t<Ye&&J[t];)t++;if(t>=Ye)return 0;let r={};if(e.startsWith("{"))try{const L=JSON.parse(e);L&&typeof L=="object"&&(r=L)}catch{}if(r&&r.overlay===!0)return 0;const n=L=>typeof L=="number"&&L>0&&Number.isFinite(L)?Math.round(L):0,i=typeof r.role=="string"?r.role:"",o=i?V_.get(i):null,l=o?o.w:n(r.w)||Math.round(Wt||900),s=o?o.h:n(r.h)||Math.round(kt||700),f=n(r.minW),u=n(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let L=1;L<Ye;L++){const D=Si(L);if(!(!D||!i||D.role!==i))try{d=D.win.screenX+28,p=D.win.screenY+28}catch{}}const h=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${s}${h}`)}catch{m=null}if(!m)return 0;let g=null;try{g=m.document}catch{g=null}if(!g||!g.body){try{m.close()}catch{}return 0}const y=J[0],_=document;let v="";try{v=window.getComputedStyle(_.body).backgroundColor||""}catch{v=""}g.title=String(r.title||_.title||"");const R=g.createElement("style");R.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${v||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(g.head||g.documentElement).appendChild(R);const b=g.createElement("canvas"),w=g.createElement("textarea"),E=Q===0?tt:y.ta;for(const L of E&&E.attributes?[...E.attributes]:[])L.name!=="id"&&L.name!=="style"&&w.setAttribute(L.name,L.value);g.body.appendChild(b),g.body.appendChild(w);const T=u_(g,w),k={wid:t,win:m,role:i,minW:f,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},texs:new Map,canvas:b,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Ln).fill(null),postProgs:new Array(jr+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(jr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Ln).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:w,pw:T,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:n0(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:$0(),veil:zc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:g,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};J[t]=k,on++;let S=!1;if(Re(t,()=>{try{if(te==="webgpu"){if(!rb(k))throw new Error("WebGPU popup context setup failed")}else oi(),Cd();h_(m,t),ub(k),S=!0}catch(L){x.log("window "+t+": "+L)}}),!S){Ga(k,!1);try{m.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function ub(e){const t=e.win,r=e.wid,n=l=>{Vl=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Vl=0});const i=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",i),t.addEventListener("blur",i);try{e.doc.addEventListener("visibilitychange",i)}catch{}Ba===1&&T_(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(Yf=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",yh),t.addEventListener("message",Eh);const o=()=>{e.closed||Ga(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const Hl=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=Hl(document);for(let t=1;t<Ye;t++){const r=Si(t);r&&(e|=Hl(r.doc))}return e},x.windowsSaid=()=>{let e=String(Hl(document));for(let t=1;t<Ye;t++){const r=Si(t);r&&(e+=","+t+":"+Hl(r.doc))}return e},x.windows=(e,t,r)=>{if(e===0)return Y_()?1:0;if(e===1)return fb(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=Si(t);if(!n)return 0;if(n.win.closed)return Ga(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=Si(t);return n?(n.closing=!0,queueMicrotask(()=>{Ga(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return Q;if(e===5){const n=t<0?Q:t,i=String(r||"");if(n===0)return document.title=i,1;const o=Si(n);if(!o)return 0;try{o.doc.title=i}catch{return 0}return 1}if(e===8){if(t===0)return 8|Hl(document);const n=Si(t);return n?8|Hl(n.doc):0}return 0};let Vl=0,Yf=null,Ud=0;const Nd=new Map;x.modsHeld=()=>Vl,x.nonModKeysHeld=()=>{let e=0;for(const t of Nd.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>Ud;let Yl=null,Q_="0,0,0,0",J_=!1;function jf(){if(!Yl&&document.body&&document.body.appendChild){Yl=document.createElement("div");const s=Yl.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(Yl)}if(!Yl||!window.getComputedStyle)return;const e=window.getComputedStyle(Yl),t=s=>{const f=parseFloat(s);return f>0?f:0},r=t(e.paddingTop),n=t(e.paddingRight),i=t(e.paddingLeft),o=$f()>0?0:t(e.paddingBottom),l=[r,o,i,n].join(",");l!==Q_&&(Q_=l,x.post("system",JSON.stringify({bars:{top:r,bottom:o,left:i,right:n}})))}x.barsNow=jf;const Z_=()=>location.pathname+location.search+location.hash;x.historyLocation=Z_,x.historyPush=e=>{history.pushState(null,"",e)},x.historyReplace=e=>{history.replaceState(null,"",e)},x.historyBack=()=>{history.back()},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>o1,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function db(){const e=n=>{Vl=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{Vl=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&(Yf=n,n.preventDefault())},{capture:!0});const r=()=>{jf()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{x.post("history",JSON.stringify({location:Z_()}))}),J_=!0,jf()}x.renderInit=(e,t,r)=>{Rt++,Wl(),Hf(),ba=!0,$=document.getElementById("c"),ls&&$&&($=Ld($,De),J[0]&&(J[0].canvas=$)),Wn&&$&&$.style&&($.style.zIndex="1"),ls=!1,l0=!1,Wt=e,kt=t,se!==r&&Ei(),se=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",bt=!0,$e=Kc;try{oi()}catch(n){throw Dd("webgl2-failed",n),n}Ja($e.kind,null)},x.renderInitAsync=async(e,t,r)=>(ba=!0,$=document.getElementById("c"),Wn&&$&&$.style&&($.style.zIndex="1"),Wt=e,kt=t,se!==r&&Ei(),se=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",te==="webgpu"&&ye&&(ye.cvOk=!1,ye.swapOk=!1,Ur=!1),H_({warmPipelines:!0})),x.renderPixels=()=>$e.readCanvasRgba(),x.renderPixelsAsync=async()=>$e.kind==="webgpu"&&typeof $e.readCanvasRgbaAsync=="function"?$e.readCanvasRgbaAsync():$e.readCanvasRgba(),x.renderInfo=()=>$e.info(),x.renderGrabOf=(e,t,r,n)=>{const i=n*P,o=c;c=new Float32Array(i+P),c.set(e.subarray(0,i));try{const l=Zi(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=o}};let Li=!1;x.keyCatch=e=>{Li=!!e};function $f(){if(Q!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=kt-e.height-e.offsetTop;return t>=1?t:0}x.imeInset=$f;const e1=1<<30,pb=32<<20,mb=16*1024*1024,Qn=new Map;let hb=1,Id=null;const za=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function _b(e){if(e.type==="image/png")return e.size<=e1?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>pb)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>mb)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(i=>r.toBlob(i,"image/png"));return n?n.size<=e1?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=hb++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};Qn.set(e,t);const r=Id;return Id=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const i of r.files)i.size>1024*1024*1024||t.files.push([i.name||(i.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await i.arrayBuffer())])}else if(n&&n.read)for(const i of await n.read()){i.types.includes("text/plain")&&(t.text=await(await i.getType("text/plain")).text());const o=i.types.find(l=>l.startsWith("image/"));if(o)try{const[l,s]=await _b(await i.getType(o));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Ce(b1,e,1),x.requestFrame()})(),e},x.clipState=e=>Qn.has(e)?Qn.get(e).state:-1,x.clipPicture=e=>(Qn.get(e)||{}).picture||0,x.clipText=e=>(Qn.get(e)||{}).text||"",x.clipPng=e=>(Qn.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(Qn.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(Qn.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(Qn.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{Qn.delete(e)},x.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Di=null,Bd=!1;x.keepAwake=e=>{Bd=!!e,e&&!Di&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Bd){t.release();return}Di=t,t.addEventListener("release",()=>{Di===t&&(Di=null)})}).catch(()=>{}):!e&&Di&&(Di.release().catch(()=>{}),Di=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Bd&&!Di&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,xc()&&Kf()&&z_()})();
