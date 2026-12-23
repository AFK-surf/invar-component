(()=>{const c1='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',f1='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',u1='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',cc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",fc=new URLSearchParams(location.search),x={},d1=typeof document<"u"?String(document.title||"").trim():"";let qd=null,jl=null;const uc=new Map,p1=e=>{const r=(jl?jl.get(e):null)??fc.get(e);if(r==null&&e.startsWith("INVAR_")){const n="MBUI_"+e.slice(6);return(jl?jl.get(n):null)??fc.get(n)??""}return r??""};x.env=e=>{const t=typeof location<"u"?location.search:"";t!==qd&&(qd=t,jl=t?new URLSearchParams(t):null,uc.clear());const r=String(e);if(uc.has(r))return uc.get(r);const n=p1(r);return uc.set(r,n),n};let Te=null,n0=0;const $l=13,Ha=20,Ql=21,Rr=22,a0=Rr+1,Va=Rr+2,dc=[0,2,7,11,Ha],To=[];dc.forEach((e,t)=>{To[e]=Va+1+t});const Dn=Va+1+dc.length,Zr=8,Ar=32,Ro=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function i0(){return Array.from({length:Ar},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let $,a,Ln,en,o0,_t=new Array(Dn).fill(null),Ya,Jl,ea,Zl,es,ts,rs,bt=0,it=null,ta=new Array(Zr+1).fill(null),ra,pc,tn,Ao=0,Mo,ns=null,tr,we,tt,hr,rr=1,Ct=[[0,0]],l0=256,as=null,ko=null,So=!1,rn=null,nn=null,an=new Array(Zr+1).fill(null),_r=null,gr=null,Mr=0,ja=!1,na=0,$a=!1,ye=null,ke=null,Ut=0,aa=!1,on=null,Xt=0,Wt=0,Pi=0,ia=!1,Nt=!1,Ci=!1,is=0,s0=null,mc=!1;const os=new Set;let te="pending",Fe=null,Rt=0,vt=!1,ls=!1,c0=!1,Xd=!1,_e=null,Ee=null,f0=0,hc=0,xr=null,Wd=0,It=0;const m1=64*1024*1024;let nr=null,Qa=null,At=new Map,u0=!1,_c=null,d0=!1;x.ready=new Promise(e=>{_c=e});function h1(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),i=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(i.test(t)||i.test(r)||i.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function _1(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Kd(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function p0(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function m0(){const e=p0();return e&&e!=="auto"?null:h1()?"wgpu-mobile-fallback":_1()?"wgpu-safari-fallback":null}function gc(){const e=p0();return!e||e==="auto"?"webgpu":e}function xc(){return gc()==="webgpu"&&!m0()&&!vt}function ot(){return te==="webgpu"&&!!(_e&&!_e.lost&&_e.device)}function Ja(e,t=null){if(te=e,Fe=t,!d0&&(d0=!0,_c)){const r=_c;_c=null,r({backend:te,fallbackReason:Fe})}}function Za(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let ln=-1,ei=0,Mt=[],ti=[],Pe,h0=!1,_0=!1,wt=new Array(Dn).fill(null),kr=0,Sr=0,Pn=1;const sn=()=>kr||$.width,cn=()=>Sr||$.height,Cn=()=>Pn||se;let g0={},Kt=0,kt=0,se=1,ss=0,cs=0,oa=!1,De=typeof document<"u"?document:null,Un=window;const Ye=16,J=new Array(Ye).fill(null);let Q=0,Fr=0,Fo=!0,ar=null;const P=64,Hd=1024;let f=new Float32Array(P*4096),la=!1,Nn=0;window.__logs=[];const Vd=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,bc=fc.get("shot_at"),lt=bc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(bc)?Number(bc):-2;let fs=0,ri=0,Ui=!1,vc=-1,wc=1e3/60;function x0(e){const t=performance.now();if(la=!1,Nn=0,typeof e=="number"&&e>=0){if(vc>=0){const n=e-vc;n>=3&&n<=25&&(Do=Do*.8+n*.2,wc+=(n-wc)*(n<wc?.5:.02))}vc=e}else vc=-1;y0(),Ui=!0,u0=!1,u_();const r=lt>=0?fs:performance.now();if(b0.at=-1,ni=r,Te.frame(Kt,Math.max(1,kt-Jf()),se,r),ni=-1,Ui=!1,!H){if(lt===-2){ri++;const n="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(bc);window.__shot={frame:ri,t:r,fail:n},x.log("SHOT FAIL: "+n);return}if(lt<0){ri++,zb(t);return}if(!u0&&(ri++,!(ip>0))){if(r>=lt){window.__shot={frame:ri,t:r},x.log(`SHOT ${ri} ${r}`);return}fs=ri*(1e3/60),x.requestFrame()}}}let Ni=!1,H=!1;x.stop=()=>{H=!0,wi(),lr=null;for(const e of J)e&&(e.blPyCache=null);hl.clear(),yn=new Float32Array(0),Kn=null,typeof Wl=="function"&&Wl(),X1(),typeof tf=="function"&&tf(!1);for(const e of ge.values())so(e)&&gl(e);for(const e of ge.values())e.kind===6&&(e.camGen++,Mf(e));typeof Yf=="function"&&Yf(),d0||Ja("none","stopped"),Nn&&cancelAnimationFrame(Nn),la=!1,Nn=0;for(let e=1;e<Ye;e++){const t=J[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),x1(),typeof R_=="function"&&R_(),typeof C_=="function"&&C_(),lt>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=ni>=0?ni:fs;window.__shot={frame:ri,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>H,x.requestFrame=()=>{H||!Te||!Ni||window.__done!==void 0||window.__shot!==void 0||(la||(la=!0,Nn=requestAnimationFrame(x0)),Fr&&vv())};function Yd(){!la||!Nn||lt>=0||Q!==0||(cancelAnimationFrame(Nn),x0())}x.framesPaced=e=>{lt>=0||!(e>0)||1e3/e<=Do*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*Do))};const b0={at:-1};let ni=-1,Do=1e3/60,Ii=-1;x.wakeAfter=e=>{if(H||lt>=0)return;const t=Q,r=t===0?null:J[t],n=r?r.wake:b0,i=r?c=>{r.closed||r.win.requestAnimationFrame(c)}:requestAnimationFrame,o=(ni>=0?ni:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=c=>{if(H){n.at=-1,Ii=-1;return}if(Ii>=0&&c-Ii>0&&c-Ii<100&&(Do=c-Ii),Ii=c,n.at===o){if(performance.now()<o-.5){i(l);return}n.at=-1,Ii=-1,!(H||!Te||!Ni||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&r1(r):la||(la=!0,x0()))}},s=Math.max(0,o-performance.now()-2*Do);setTimeout(()=>{H||i(l)},s)},x.now=()=>lt>=0?fs:performance.now(),x.ownClock=()=>lt>=0,x.wallMs=()=>lt>=0?179e10+fs:Date.now(),x.utcOffsetMin=e=>lt>=0?0:-new Date(e).getTimezoneOffset();const g1=3,yc=16*1024*1024,ir=new Map,sa=new Map;let jd=1,$d=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=jd++,i=document.createElement("input");i.type="file",i.multiple=t!==3,t===1&&(i.accept="image/*,video/*"),t===3&&(i.accept="image/*",i.capture="environment"),t===4&&(i.webkitdirectory=!0,i.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};ir.set(n,o);const l=(s,c=[])=>{if(o.cancelled||ir.get(n)!==o){for(const u of c)sa.delete(u);return}o.state===0&&(o.files=s,o.heldIds=c,o.state=1,Qd(n,o),x.requestFrame())};return i.addEventListener("cancel",()=>l([])),i.addEventListener("change",async()=>{const s=[],c=[];for(const u of i.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>yc){const p=$d++;sa.set(p,u),c.push(p),s.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,c)}),i.click(),n},x.pickState=e=>{const t=ir.get(e);return t?(t.drop&&w1(e,t),t.state):-1},x.pickCount=e=>ir.get(e)?.files.length||0,x.pickName=(e,t)=>ir.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>ir.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=ir.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=ir.get(e);if(t){if(t.cancelled=!0,t.drop=null,Lo.delete(e),!t.taken)for(const r of t.heldIds)sa.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}ir.delete(e)};function Qd(e,t){xe&&queueMicrotask(()=>{H||!xe||t.cancelled||ir.get(e)!==t||xe(g1,e,1)})}function x1(){for(const e of ir.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);ir.clear(),sa.clear(),Lo.clear(),us=yc}x.heldFile=e=>{const t=sa.get(e);return sa.delete(e),t||null},x.pickRelease=e=>{sa.delete(e)};const Jd=50,Zd=256*1024*1024,b1=32;let us=yc;x.setDropInlineLimit=e=>{const t=Number(e);us=!Number.isFinite(t)||t<0?yc:Math.min(Math.floor(t),Zd)},x.dropInlineLimit=()=>us;const Lo=new Set,v1=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=Jd)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof o.getAsFile=="function"?o.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const o of Array.from(e.files||[])){if(t.length>=Jd)break;o&&t.push(o)}return t};x.dropFiles=e=>{if(H)return 0;const t=v1(e);if(t.length===0)return 0;for(;Lo.size>=b1;)x.pickEnd(Lo.values().next().value);const r=jd++;return ir.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Lo.add(r),r};const w1=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Lo.delete(e);const n=t.reading=[],i=t.heldIds;let o=0;const l=(s,c)=>{const u=$d++;sa.set(u,s),i.push(u),n.push({name:c,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||H);s++){const c=r[s];r[s]=null;const u=String(c.name||""),d=Number(c.size)||0;if(us===0||d>us||o+d>Zd){l(c,u);continue}try{const p=new Uint8Array(await c.arrayBuffer());if(t.cancelled||H)break;o+=p.length,n.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||H||ir.get(e)!==t){for(const s of i)sa.delete(s);return}t.files=n,t.state=1,Qd(e,t),x.requestFrame()},Po=new Map,ds=[],y1=6e4;let E1=1;const ep=e=>{for(let t=ds.length-1;t>=0;t--)if(!(!e&&performance.now()-ds[t].at<y1)){try{URL.revokeObjectURL(ds[t].url)}catch{}ds.splice(t,1)}};window.addEventListener("pagehide",()=>ep(!0));const T1=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=E1++;return Po.set(n,{name:T1(e),mime:String(t||""),way:r,parts:[],state:0}),n},x.keepAppend=(e,t)=>{const r=Po.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=Po.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,ep(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));ds.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=Po.get(e);return t?t.state:3},x.keepWhere=e=>{const t=Po.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{Po.delete(e)},x.setAppState=e=>{let t=-1,r="";const n=()=>{if(H)return;const i=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=x.windowsSaid?x.windowsSaid():"";i===t&&o===r||(t=i,r=o,e(i),x.requestFrame())};x.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const Ec=new Map;let v0="",ps=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{v0=String(e),x.requestFrame()};const tp=()=>typeof Notification<"u",rp=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,n,i,o)=>{if(!tp()||Notification.permission!=="granted"){x.log(rp(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(i)},t&&(Ec.get(t)?.close(),Ec.set(t,l))}catch{x.log(rp(t,r,n))}},x.noticeCancel=e=>{Ec.get(e)?.close(),Ec.delete(e)},x.noticeState=e=>{if(!tp())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(ps=-1,Notification.requestPermission().then(t=>{ps=t==="granted"?1:0,x.requestFrame()},()=>{ps=0,x.requestFrame()}),1);if(e===2){const t=ps;return t!==-1&&(ps=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=v0;return v0="",t};const Ht=[];let ai=[],Bi=null;const np=typeof TextEncoder=="function"?new TextEncoder:null,Tc=e=>{if(!e)return 0;if(np)return np.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if(H||!e)return;const n=Ht.length===0,i=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Ht.push([i,o,l,Tc(i)+Tc(o)+l.length]),n&&(xe?queueMicrotask(()=>{H||xe(M1,0,0)}):x.requestFrame())},x.postTake=()=>(Ht.length>0&&(ai=ai.concat(Ht.splice(0))),ai.length),x.postPeekBytes=()=>ai.length===0?-1:ai[0][3],x.postNext=()=>(Bi=ai.shift()||null,Bi?Bi[0]:""),x.postJson=()=>Bi?Bi[1]:"",x.postBytes=()=>Bi?Bi[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<Ht.length;n++)Ht[n][0]!==t&&(Ht[r++]=Ht[n]);Ht.length=r,ai=ai.filter(n=>n[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const je=1,ap=2,R1=6,A1=9,M1=11,k1=13,S1=18,Rc=19,F1=20,D1=21,w0=22,Ac=23,ms=26,L1=25;let xe=null,ip=0,P1="";const Co=new Set;x.setOutside=e=>(xe=e,!0),x.frameAwaiting=(e,t)=>{ip=e,P1=t};function Ce(e,t,r){if(!(H||!xe)){if(r!==0){const n=e+":"+t;if(Co.has(n))return;Co.add(n)}queueMicrotask(()=>{!H&&xe&&xe(e,t,r)})}}function y0(){C1(),yb()}function C1(){const e=Un.devicePixelRatio||1;let t=!1;if(e!==se&&(se=e,t=!0,Er(),Fo=!0),!Fo&&ar)return;Fo=!1;const r=$.getBoundingClientRect();ss=r.left,cs=r.top,oa=!0;const n=Kt!==r.width||kt!==r.height;Kt=r.width,kt=r.height;const i=Math.round(Kt*se),o=Math.round(kt*se),l=$.width!==i||$.height!==o;l&&($.width=i,$.height=o),te==="webgpu"&&Ee&&(t||n||l)?(Ee.cvOk=!1,Ee.swapOk=!1,Ir=!1):(t||n||l)&&(st=!1),a1&&Q===0&&Qf()}const op=`#version 300 es
${lp("","")}`;function lp(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const sp=`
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
  `,U1=`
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
  `,cp=`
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
`,N1=`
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
  ${cp}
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
  }`,fp=`#version 300 es
${lp(N1,`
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
    }`)}`;function I1(e){return e===$l||e===Ha?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function B1(e){if(e===null)return op;if(e===-1)return fp;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+fp.slice(t.length)}function up(e){return e===0||e===7||e===11}function O1(e,t,r=!1){const n=`#version 300 es
`,i=t?up(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+i+o+G1.slice(n.length)}const G1=`#version 300 es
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
  ${sp}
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
  }`,E0=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,T0=`#version 300 es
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
  }`,z1=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,q1=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${sp}
  ${U1}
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
  }`,R0=`#version 300 es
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
  }`,A0=`#version 300 es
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
  }`,dp=`#version 300 es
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
  ${cp}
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
  }`;function Mc(e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}function Bt(e,t,r){const n=Mc(a.FRAGMENT_SHADER,t),i=a.createProgram();return a.attachShader(i,e),a.attachShader(i,n),a.linkProgram(i),{p:i,vs:e,fs:n,label:r}}function Oi(e){const{p:t,vs:r,fs:n,label:i}=e;try{if(a.getProgramParameter(t,a.LINK_STATUS))return t;if(a.isContextLost&&a.isContextLost())return a.deleteProgram(t),null;const o=a.getProgramInfoLog(t)||"",l=r&&!a.getShaderParameter(r,a.COMPILE_STATUS)?"VS: "+a.getShaderInfoLog(r)+`
`:"";if(l&&en){for(const[c,u]of en)if(u===r){en.delete(c),a.deleteShader(u);break}}const s=n&&!a.getShaderParameter(n,a.COMPILE_STATUS)?"FS: "+a.getShaderInfoLog(n)+`
`:"";throw a.deleteProgram(t),new Error(`${i}: ${l}${s}${o||"link failed"}`)}finally{e.done=!0,n&&a.deleteShader(n)}}function Dr(e,t=a){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function X1(){if(Uo(),hs(),a&&!(a.isContextLost&&a.isContextLost())){for(const e of wt)Dr(e,a);for(const e of an)Dr(e,a);for(const e of[rn,nn,_r,gr])Dr(e,a);ee&&ee.pending&&(Dr(ee.pending,a),ee.pending=null),_s(ti,a)}wt=new Array(Dn).fill(null),an=new Array(Zr+1).fill(null),rn=null,nn=null,_r=null,gr=null,Mt=[];for(let e=0;e<J.length;e++){const t=J[e];if(!(!t||t.closed||t.wid===Q)){if(kc(t.prewarmTimer,t.prewarmIsIdle),Fc(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Dr(r,t.gl);for(const r of t.pendingPostProgs||[])Dr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Dr(r,t.gl);t.veil&&t.veil.pending&&(Dr(t.veil.pending,t.gl),t.veil.pending=null),_s(t.pendingFences,t.gl),Sc(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(Dn).fill(null),t.pendingPostProgs=new Array(Zr+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function kc(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function Sc(e=on,t=a){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===on&&(on=null)}}function Uo(){kc(na,$a),na=0,$a=!1,ye&&ye.drawFence&&Io(ye.drawFence,!0),ye=null,ke=null,Ut=0,aa=!1,ja=!1,Sc(on,a)}function Fc(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function hs(){Fc(Xt,Q===0?null:J[Q]?.win),Xt=0}function _s(e,t=a){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function M0(){lr=null,Mr++,Q===0&&(Vt(Pe),Pe=void 0),en=null,Uo(),hs(),_s(ti,a),Wt=0,Pi=0,ia=!1,Nt=!1,ln=-1,ei=0,Mt=[],wt=new Array(Dn).fill(null),an=new Array(Zr+1).fill(null),rn=null,nn=null,_r=null,gr=null}const Gi=e=>e>=0&&e<=11||e===16,k0=e=>e===$l||e===Ha||e===Ql;function Dc(e){const t=f[e+23];if(t>0)return 6;if(t<-.5)return $l;const r=f[e+11];return r>.106?Ha:r<=.104?Ql:$l}const pp=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:Ha},{type:"kind",idx:Ql},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],mp=[11,8,6,Ql,Ha,"post5","post6","ad","peak",5],hp=e=>{const t=mp.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?mp.length:t},S0=pp.slice().sort((e,t)=>hp(e)-hp(t)),_p=3,W1=4,K1=8,H1=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,ii=80,F0=12,D0=8,V1=48,zi=12,gp=200,xp=20,bp=100,Y1=2e4,Lc=5e3,vp=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,j1=400,$1="invar-cold-first-draw",Q1=[0,1,2,3,4,5,6,7,8,9,10,11,16,$l,Ha,Ql,Rr],J1=q1.slice(16);function ca(){return ko||(ko=Mc(a.VERTEX_SHADER,z1)),ko}function Z1(e){const t=I1(e);return t===null?Ln:(en||(en=new Map),en.has(t)||en.set(t,Mc(a.VERTEX_SHADER,B1(t))),en.get(t))}function L0(e){const t=e>Va?dc[e-Va-1]:e===a0?1:e===Va?16:e===Rr?-1:e,r=e>Rr,n=O1(t,r,Q===0&&!!Pe),i=Bt(Z1(t),n,"kind "+t+(r?" short clip":""));return i.idx=e,i.kind=t,i}function P0(e){const t=Bt(ca(),`#version 300 es
#define POST_MODE ${e}
`+J1,"post "+e);return t.postMode=e,t}function eg(e){const t=Oi(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=a.getUniformLocation(t,n);return Yt(t),it=t,r.u_atlas&&a.uniform1i(r.u_atlas,0),r.u_img&&a.uniform1i(r.u_img,1),r.u_img_mips&&a.uniform1i(r.u_img_mips,1),r.u_bd&&a.uniform1i(r.u_bd,2),r.u_ad&&a.uniform1i(r.u_ad,4),r.u_veil&&a.uniform1i(r.u_veil,5),{p:t,u:r,gen:bt-1,adCurSent:-1}}function tg(e){const t=Oi(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=a.getUniformLocation(t,n);return Yt(t),it=t,r.u_src&&a.uniform1i(r.u_src,0),r.u_lv1&&a.uniform1i(r.u_lv1,1),r.u_lv2&&a.uniform1i(r.u_lv2,2),r.u_lv3&&a.uniform1i(r.u_lv3,3),{p:t,u:r}}const C0=e=>e>=0&&(Gi(e)||k0(e))?e:Rr;function Pc(e,t=!1){let r=_t[e];if(r)return r;const n=wt[e]||L0(e);return wt[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=eg(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,wt[e]=n):r&&(_t[e]=r),r}function U0(e){let t=ta[e];if(t)return t;const r=an[e]||P0(e);return an[e]=null,t=tg(r),t&&(ta[e]=t),t}function wp(){if(Ya)return!0;const e=rn||Bt(Ln,E0,"flat");rn=null;const t=Oi(e);return t?(Ya=t,Jl=a.getUniformLocation(t,"u_vp"),!0):!1}function yp(){if(ea)return!0;const e=nn||Bt(Ln,T0,"rect");nn=null;const t=Oi(e);return t?(ea=t,Zl=a.getUniformLocation(t,"u_vp"),es=a.getUniformLocation(t,"u_scale"),ts=a.getUniformLocation(t,"u_top"),rs=a.getUniformLocation(t,"u_blur_layer"),!0):!1}function Ep(){if(Bn)return!0;const e=_r||Bt(ca(),A0,"adaptive");_r=null;const t=Oi(e);if(!t)return!1;Bn=t,Ur={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Ur[r]=a.getUniformLocation(t,r);return!0}function Tp(){if(On)return!0;const e=gr||Bt(ca(),R0,"ad_peak");gr=null;const t=Oi(e);if(!t)return!1;On=t,_a={};for(const r of["u_bd","u_map","u_uvc","u_box"])_a[r]=a.getUniformLocation(t,r);return!0}function rg(e,t,r,n){if(t!==6||n)return 0;const i=Math.max(f[e+8],f[e+9],f[e+10])-Math.min(f[e+8],f[e+9],f[e+10]);let o=Math.min(Math.max((f[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((f[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((i-.08)/.08,0),1);s=s*s*(3-2*s);let c=Math.min(Math.max((f[e+11]-.72)/.08,0),1);c=1-c*c*(3-2*c);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(f[e+2],f[e+3]);let h=Math.min(Math.max((p-16)/12,0),1);h=h*h*(3-2*h);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*h*o*Math.max(l,s*c)}function No(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const i=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(i*i-o,0))}}function N0(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const i=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(i*1.35,n*.1015625))}return Math.pow(n,t/r)}function Cc(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function ng(e,t,r){if(t<=0)return r;if(f[e+53]!==0){const n=Cc(t,f[e+53]);n>0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,f[e+17])))}if(f[e+55]!==0){const n=Cc(t,f[e+55]);n>0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,f[e+19])))}if(f[e+57]!==0){const n=Cc(t,f[e+57]);n>0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,f[e+16])))}if(f[e+59]!==0){const n=Cc(t,f[e+59]);n>0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,f[e+18])))}return r}function Rp(e,t,r){const n=t===5&&f[e+7]<0,i=t===5&&f[e+22]<-.5,o=t===6&&f[e+7]<0?0:Math.abs(f[e+7]),l=t===6&&f[e+7]>=-.001&&f[e+7]<=.1&&f[e+11]<.12,s=l&&f[e+11]>.01&&o<.1?1.2:o;let c=rg(e,t,s,l),u=c>.005,d=u?14:0,p=Math.min(Math.max((s-1.5)/1.5,0),1);p=p*p*(3-2*p);const h=Math.min(c/.1,1),m=s*(1-h*(1-p))*r;let g=0;for(m>=2.4&&(g=1);g<3&&m/(1<<g+1)>=2;)g++;u&&g===0&&r>=2&&(g=1),i&&(m>=2.5&&g<2?g=2:g===0&&m>.5&&(g=1)),g>=3&&(u=!1,c=0,d=0);const y=m/(1<<g),_=g>0?.75*(1-Math.pow(.25,g))/3+1/6:0,b=Math.sqrt(Math.max(y*y-_,0));return{isContained:n,isProgressive:i,isClearLiq:l,blur:s,dualW:c,isDual:u,dualWsp:d,sp:m,k:g,sg:b}}function I0(e,t){return e===11&&f[t+23]===0?1:e===0&&f[t+23]===0&&f[t+22]===0?16:C0(e)}function gs(e,t){if(f[e+44]!==0||f[e+45]!==0||f[e+46]!==0||f[e+47]!==0)return!1;if(f[e+24]===0&&f[e+25]===0&&f[e+26]===0&&f[e+27]===0)return!0;const r=f[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||f[e+20]!==0||f[e+23]!==0||r===0&&f[e+22]!==0||f[e+32]!==0||f[e+35]!==0||!(t>=.25&&t<=16))return!1;const i=f[e],o=f[e+1],l=f[e+2],s=f[e+3],c=f[e+60],u=f[e+61],d=f[e+62],p=f[e+63];if(!(l>0&&s>0&&c<d&&u<p&&i>=-32768&&o>=-32768&&i+l<=32768&&o+s<=32768&&c>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const h=(n?1:0)+.5/t+.125,m=i-c-h,g=o-u-h,y=d-(i+l)-h,_=p-(o+s)-h,b=1+2/t;for(let T=0;T<4;T++){const v=f[e+24+T];if(v===0)continue;const w=1.25*v;if(!(w>0&&w<=32768&&f[e+28+T]===1))return!1;const E=T===0||T===3?m:y,R=T<2?g:_;if(E>w||R>w)continue;const S=Math.max(w-E,0),k=Math.max(w-R,0);if(!(w>b&&S*S+k*k<(w-b)*(w-b)))return!1}return!0}function ag(e,t){if(To[e]===void 0||f[t+44]!==0||f[t+45]!==0||f[t+46]!==0||f[t+47]!==0)return!1;const r=t+(up(e)?28:24);return f[r]===0&&f[r+1]===0&&f[r+2]===0&&f[r+3]===0}function qi(e,t,r){if(t===void 0)return e;const n=wt[e];return _t[e]||n&&(!_t[t]||r.includes(n))?e:t}function Ap(e,t){const r=t<0,n=r?-t:t;if(r?ta[n]:_t[n])return!1;const i=r?an:wt,o=i[n]||(i[n]=r?P0(n):L0(n));return e.push(o),!0}function Mp(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==Rr)}function B0(e,t){if(t&&e.some(Mp))return;const r=e.links;for(;r.length&&!(Ap(e,r.shift())&&t););r.length||(e.links=null)}function kp(e,t,r=!1){if(e<=0)return[];if(So&&ea&&Ya&&(!ee.pending||ee.prog))return ln=qn,ei=t,Mt=[],Mt;if(ln===qn&&ei===t){if(Mt.length){let w=0;for(let E=0;E<Mt.length;E++){const R=Mt[E];R&&!R.done&&(Mt[w++]=R)}Mt.length=w}return!ee.prog&&ee.pending&&!ee.pending.done&&!Mt.includes(ee.pending)&&Mt.push(ee.pending),Mt.links&&B0(Mt,r),Mt}const n=[];!ee.prog&&ee.pending&&!ee.pending.done&&n.push(ee.pending);let i=!1,o=!1,l=0,s=0,c=!1,u=!1,d=!1,p=!1;const h=w=>{w&&!w.done&&n.push(w)},m=[];let g=0;const y=(w,E=-1)=>{if(_t[w])return;const R=1<<w;l&R||(l|=R,m.push(w)),!(g&R)&&(E<0||!ag(w,E))&&(g|=R)},_=w=>{w>=0&&_t[w]||(r?(n.links||=[]).push(w):Ap(n,w))},b=w=>{if(ta[w])return;const E=1<<w;s&E||(s|=E,_(-w))},T=w=>{Bn||(_r||(_r=Bt(ca(),A0,"adaptive")),d||(d=!0,h(_r))),w&&!On&&(gr||(gr=Bt(ca(),R0,"ad_peak")),p||(p=!0,h(gr)))},v=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Pe&&Q===0);for(let w=0;w<e;w++){const E=w*P,R=Math.round(f[E+5]);if(R===12)continue;if(R===14){const k=Math.abs(f[E+7]);if(k>0){const{k:F,sg:D}=No(k*t,3,!1);F>=1&&b(1),D>.3&&b(2)}continue}const S=f[E+20]|0;if(R===8){y(8);const k=f[E+7]*t;if(k>.25){const{k:D,sg:U}=No(k,2,!0);D>=1&&b(1),U>.3&&b(2)}const F=su(w,e);for(let D=w+1;D<=w+F;D++){const U=Math.round(f[D*P+5]);U===5||U===6||U===8||U===9||U===12||U===14||U===15||(f[D*P+20]|0)<0||y(Gi(U)?U:Rr)}w+=F}else if(R===15)y(4);else if(S<0){if(R===6?y(Dc(E),E):y(C0(R)),R===5||R===6){const k=Rp(E,R,t);if(k.isDual){b(1);const F=(k.dualWsp>0?k.dualWsp:14)*t/8,D=.75*(1-1/64)/3+1/6,U=Math.sqrt(Math.max(F*F-D,0));k.k===1&&U>=Ms&&v&&b(8),U>.3&&b(6),k.sg>(k.k>0?.55:.3)&&b(2),b(5)}else if(k.isProgressive){(f[E+4]!==0||f[E+24]>0||f[E+25]>0||f[E+26]>0||f[E+27]>0||f[E+44]>0||f[E+45]>0||f[E+46]>0||f[E+47]>0)&&b(3);let F=0;for(let D=1;D<=k.k;D++){b(1);const U=N0(k.sp,D,k.k),V=F+.75*(1<<2*D-2),K=Math.max(U*U-V,0),W=Math.sqrt(K)/(1<<D);W>.3&&(v&&W<=$0&&b(7),(!v||W>Q0)&&b(2)),F=Math.max(V,U*U)}b(4)}else{const F=k.isContained&&(f[E+4]!==0||f[E+24]>0||f[E+25]>0||f[E+26]>0||f[E+27]>0||f[E+44]>0||f[E+45]>0||f[E+46]>0||f[E+47]>0);F&&b(3),k.k>=2&&!F&&k.sg>.3&&(k.k>=3||k.sg>=Ms)&&v?(b(8),k.k>=3&&b(1)):k.k>=1&&b(1),k.sg>.3&&b(2)}if(sr>0&&R===6&&f[E+14]<-.5&&!(f[E+7]<=.1&&f[E+11]<.12)){const F=.2126*f[E+8]+.7152*f[E+9]+.0722*f[E+10];T(f[E+11]>=.05&&F<.35)}}}else if(R===6)y(Rr);else if(S===0&&R===0&&Bs(w))!ea&&!c&&(c=!0,nn||(nn=Bt(Ln,T0,"rect")),h(nn));else{const k=S===0?I0(R,E):C0(R);S===0&&k===16&&gs(E,t)?i=!0:S===0&&k===1&&gs(E,t)?o=!0:y(k,S===0&&k!==Ha?E:-1),S===0&&R===0&&!Ya&&!u&&(u=!0,rn||(rn=Bt(Ln,E0,"flat")),h(rn))}}for(const w of m)_(g&1<<w?w:qi(w,To[w],n));if(i&&!(l&65536)&&_(qi(16,Va,n)),o&&!(l&2)&&_(qi(1,a0,n)),n.links&&B0(n,!0),!So){let w=!Bn||!On;if(!w){for(const E of Q1)if(!_t[E]){w=!0;break}}if(!w){for(let E=1;E<=Zr;E++)if(!ta[E]){w=!0;break}}w||(So=!0)}return ln=qn,ei=t,Mt=n,n}const Sp=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),Lr=()=>Sp(as),Uc=()=>!!(a&&typeof a.fenceSync=="function"&&typeof a.getSyncParameter=="function"&&a.SYNC_GPU_COMMANDS_COMPLETE===37143&&a.SYNC_STATUS===37140&&a.UNSIGNALED===37144&&a.SIGNALED===37145);function O0(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return a.flush(),ti.push(e),e}catch{}return Io(e,!0),e}function Io(e,t){if(e.sync){try{a.deleteSync(e.sync)}catch{}e.sync=null;const r=ti.indexOf(e);r>=0&&ti.splice(r,1)}e.signaled=!0,e.failed=t}function G0(e){if(!e||e.signaled)return!0;let t;try{t=a.getSyncParameter(e.sync,a.SYNC_STATUS)}catch{}return t===a.UNSIGNALED?!1:(Io(e,t!==a.SIGNALED),!0)}function Fp(e){if(Lr()||!Uc()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const i=e[n];i&&!i.done&&!i.fence&&(t||(t=[]),t.push(i))}if(!t)return;const r=O0();for(let n=0;n<t.length;n++)t[n].fence=r}function Dp(e){return!e||e.done?!0:Lr()?!!a.getProgramParameter(e.p,as.COMPLETION_STATUS_KHR):G0(e.fence)}function ig(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?Pc(r.idx):r.postMode!==void 0?U0(r.postMode):r.label==="rect"?yp():r.label==="flat"?wp():r.label==="adaptive"?Ep():r.label==="ad_peak"?Tp():r.label==="veil"&&em())}}function Lp(){return!!((Lr()||Uc()&&typeof requestIdleCallback=="function")&&lt<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function Pp(e){return e===0&&ke.nonKhrEligible&&ke.items===S0&&!Pe}function z0(){return!!((Lr()||Uc())&&lt<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!zn&&jr===null)}function Cp(){return!Lr()&&Uc()&&z0()&&typeof a.flush=="function"&&typeof a.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!a.isContextLost()}function Up(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function og(){if(!Cp())return null;try{const e=x.renderInfo();if(typeof e=="string"&&vp.test(e))return Up();Q===0&&ke&&typeof e=="string"&&H1.test(e)&&(ke.nonKhrEligible=!0)}catch{}return null}function Bo(){return document.hidden||h0||_0||window.closed}function Vt(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function lg(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,Vt(e))};try{const i=globalThis.navigator?.locks;return i?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},Lc),i.request($1,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(Bo()||t.done||Qr()?.isContextLost()){Vt(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,Lc)}catch{return n()}return new Promise(s=>{r.release=s})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function sg(e,t){const r=e.find(Mp);if(!r)return!1;if(!lg(t,r))return!0;const n=r.postMode!==void 0,i=!n&&!r.prepared&&(k0(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?U0(r.postMode):Pc(r.idx,i);if(a.isContextLost())return!1;try{if(o&&ra&&Mo&&we&&Np(r,o,n,i)&&!a.isContextLost()){const l=O0();if(!l.failed)return l.draw=!0,l.vertexOnly=i,t.fence=l,t.started=performance.now(),!0}}catch{}return Pe=null,!1}finally{t.fence||Vt(t)}}function Np(e,t,r,n,i=!1){let o,l=!0;try{if(a.activeTexture(a.TEXTURE0),i&&!r){if(on||(on=Vc(a.RGBA8,1,1,!0)),o=on,!o)return!1;l=!1,a.bindFramebuffer(a.FRAMEBUFFER,o.fb)}else if(o=Vc(r?a.RGB10_A2:a.RGBA8,1,1,!0),!o)return!1;a.bindTexture(a.TEXTURE_2D,we),a.bindTexture(a.TEXTURE_2D_ARRAY,tr);for(let u=1;u<=5;u++)a.activeTexture(a.TEXTURE0+u),a.bindTexture(a.TEXTURE_2D,we);if(a.bindVertexArray(ra),a.disable(a.SCISSOR_TEST),r){a.disable(a.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Oe({t:we,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}a.enable(a.BLEND),a.viewport(0,0,1,1);const s=new Float32Array(P);s.set([0,0,1,1,0,k0(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),it!==t.p&&(Yt(t.p),it=t.p),Yp(s);const c=t.u;a.uniform2f(c.u_vp,1,1),a.uniform1f(c.u_scale,1),a.uniform1f(c.u_top,1);try{n&&a.enable(a.RASTERIZER_DISCARD),a.drawArraysInstanced(a.TRIANGLES,0,6,1)}finally{n&&a.disable(a.RASTERIZER_DISCARD),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,tn||we)}return!0}finally{o&&l&&(a.deleteFramebuffer(o.fb),a.deleteTexture(o.t)),Ss(),a.bindTexture(a.TEXTURE_2D,null),Xn()}}function xs(){return Nt=!0,Ze=!0,Ip(Q,Mr),!1}function Ip(e,t){if(H||Xt)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:i=>J[e]&&!J[e].closed&&typeof J[e].win.requestAnimationFrame=="function"?J[e].win.requestAnimationFrame(i):0;if(!r)return;const n=r(()=>{Re(e,()=>{if(!(H||Mr!==t||Xt!==n)){if(Xt=0,!a||!Ir||a.isContextLost&&a.isContextLost()){e===0&&Vt(Pe),Wt=0,Pi=0,ia=!1;return}Wu(!0)&&W0()}})});Xt=n}function St(e,t,r){if(na)return;const n=i=>{Re(e,()=>{Mr===t&&(na=0,$a=!1,cg(e,t,i))})};r>0?typeof setTimeout=="function"&&($a=!1,na=setTimeout(n,r)):typeof requestIdleCallback=="function"?($a=!0,na=requestIdleCallback(n,{timeout:V1})):typeof setTimeout=="function"&&($a=!1,na=setTimeout(n,zi))}function fn(){ke&&(ke.nonKhrEligible=!1),ye&&ye.drawFence&&Io(ye.drawFence,!0),ye=null,Ut=0,Sc(on,a)}function q0(){for(const e of dc)if(_t[To[e]]&&!_t[e]&&!wt[e])return e;return-1}function X0(e,t){return ke.cursor<t||e&&q0()>=0}function Nc(){Sc(on,a),ja=!1}function cg(e,t,r){if(H||!a||!ke||Mr!==t||!Lp()||a.isContextLost&&a.isContextLost()){Uo();return}const n=!Lr();if(n){if(!Pp(e)){fn();return}if(Xt||Nt){ja=!1;return}}else if(Xt){St(e,t,D0);return}const i=n?Math.min(ke.items.length,_p):ke.items.length;if(ye&&ye.phase!=="draw"){if(ye.phase==="drawWait"){const d=ye.drawFence;let p=!1;try{p=G0(d)}catch{fn(),Uo();return}if(!d||d.failed){fn();return}if(!p){if(++Ut>=bp){fn();return}St(e,t,Ut>=xp?gp:zi);return}ye=null,Ut=0,X0(n,i)?(aa=typeof requestIdleCallback=="function",St(e,t,F0)):Nc();return}const u=ye.type==="kind"?wt[ye.idx]:ye.type==="post"?an[ye.mode]:ye.peak?gr:_r;if(u&&u===ye.pend&&!u.done){let d=!1;try{d=Dp(u)}catch{fn(),Uo();return}if(n&&(!u.fence||u.fence.failed)){fn();return}if(!d){if(++Ut>=bp){n&&fn();return}St(e,t,Ut>=xp?gp:zi);return}if(n&&ye.type==="kind"&&!_t[ye.idx]){ye.phase="draw",Ut=0,aa=typeof requestIdleCallback=="function",St(e,t,0);return}}else if(n&&ye.pend?.fence?.failed){fn();return}ye=null,Ut=0,X0(n,i)?(aa=typeof requestIdleCallback=="function",St(e,t,F0)):n&&Nc();return}if(aa&&(aa=!1,typeof requestIdleCallback=="function")){St(e,t,0);return}const o=u=>{if((ke.retries=(ke.retries||0)+1)>=K1){ja=!1,ke.retries=0;return}St(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){St(e,t,0);return}if(Bo()||r.didTimeout||r.timeRemaining()<W1){o(ii);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!ke.checked){try{if(vp.test(x.renderInfo()))return}catch{return}ke.checked=!0}if(At.size||l<ke.wheelUntil){n?o(ii):St(e,t,ii);return}const s=l-is;if(n&&s<ii){o(Math.ceil(ii-Math.max(0,s)));return}if(!n&&s>0&&s<D0){St(e,t,Math.ceil(D0-s));return}if(n&&ye&&ye.phase==="draw"){if(zn){o(ii);return}const{idx:u,pend:d}=ye;if(_t[u]||!wt[u]||wt[u]!==d){ye=null,Ut=0,X0(n,i)?(aa=typeof requestIdleCallback=="function",St(e,t,F0)):Nc();return}try{const p=Pc(u);if(!a||a.isContextLost()){fn();return}if(p&&ra&&Mo&&we&&Np(d,p,!1,!1,!0)&&!a.isContextLost()){const h=O0();if(!h.failed&&h.sync){ye.phase="drawWait",ye.drawFence=h,Ut=0,ke.retries=0,St(e,t,zi);return}}}catch{}fn();return}const c=()=>{if(!n&&typeof a.flush=="function")try{a.flush()}catch{}};for(;;){const u=ke.cursor<i?-1:n?q0():-1;if(ke.cursor>=i&&u<0)break;const d=u>=0?{type:"kind",idx:u}:ke.items[ke.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!_t[Va]||_t[0]||wt[0]||_t[16]||wt[16])&&(p=0),_t[p]||wt[p])continue;const h=L0(p);if(wt[p]=h,n){if(Fp([h]),!h.fence||h.fence.failed||!h.fence.sync){fn();return}ke.retries=0}else c();ye={type:"kind",idx:p,pend:h},Ut=0,St(e,t,zi);return}else if(d.type==="post"){if(ta[d.mode]||an[d.mode])continue;const p=P0(d.mode);an[d.mode]=p,c(),ye={type:"post",mode:d.mode,pend:p},Ut=0,St(e,t,zi);return}else{if(d.peak?On||gr:Bn||_r)continue;const p=d.peak?gr=Bt(ca(),R0,"ad_peak"):_r=Bt(ca(),A0,"adaptive");c(),ye={type:"ad",peak:d.peak,pend:p},Ut=0,St(e,t,zi);return}}n&&Nc()}function W0(){H||!Ci||!ke||ja||!Lp()||!Lr()&&(!Pp(Q)||Xt||Nt||ke.cursor>=_p&&!ye&&q0()<0)||(ja=!0,St(Q,Mr,ii))}let un=null;function K0(e){un&&un.u.u_img_mips&&a.uniform1i(un.u.u_img_mips,e>0?e:1)}function bs(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function Ic(){return Ne&&Ke&&Me&&Ke===Me[0].fb?Z[1]:0}function Bp(){return Ke!=null&&(or.includes(Ke)||Me&&Ke===Me[0].fb)?1:0}function Oo(e){const t=Pc(e);if(!t)return;un=t;const r=t.gen!==bt,n=!!t.u.u_ad_cur&&t.adCurSent!==Br;if(it===t.p&&!r&&!n)return;if(it!==t.p&&(it=t.p,Yt(t.p)),!r){n&&(t.adCurSent=Br,a.uniform1i(t.u.u_ad_cur,Br));return}t.gen=bt;const i=t.u,o=sn(),l=cn(),s=Cn();if(i.u_vp&&a.uniform2f(i.u_vp,li>0?li:o/s,si>0?si:l/s),i.u_origin&&a.uniform2f(i.u_origin,Xi,Wi),i.u_scale&&a.uniform1f(i.u_scale,s),i.u_blur_layer&&a.uniform1i(i.u_blur_layer,Bp()),i.u_gamut){const c=Xe?1:0;a.uniform1f(i.u_gamut,c),t.gamutSent=c}i.u_top&&a.uniform1f(i.u_top,ci>0?ci:l-Ic()),i.u_map&&a.uniform4fv(i.u_map,yt),i.u_uvc&&a.uniform4fv(i.u_uvc,nt),i.u_gb&&a.uniform4fv(i.u_gb,Ts),i.u_shape&&a.uniform4fv(i.u_shape,V0),i.u_rad&&a.uniform4fv(i.u_rad,Y0),i.u_n&&a.uniform1i(i.u_n,Rs),i.u_through&&a.uniform1f(i.u_through,As),i.u_glight&&a.uniform2f(i.u_glight,Math.cos(Or),Math.sin(Or)),i.u_ad_box&&a.uniform4fv(i.u_ad_box,Gn),i.u_ad_n&&a.uniform1i(i.u_ad_n,$o),i.u_ad_cur&&(t.adCurSent=Br,a.uniform1i(i.u_ad_cur,Br))}let H0=0;function Op(){H0||typeof setTimeout!="function"||(H0=setTimeout(()=>{H0=0,xd()},d_))}function Bc(e,t){ka(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let i=0;i<8&&!n;i++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),ka(e),Op(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function oi(){if(a=$.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!a)throw new Error("WebGL2 is required to run this application.");M0(),as=a.getExtension("KHR_parallel_shader_compile"),ke={items:pp,cursor:0,checked:!1,wheelUntil:0},l0=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS)|0||256,ue=null,Je=null,st=!1,cr=!1,_t=new Array(Dn).fill(null),ta=new Array(Zr+1).fill(null),So=!1,Ya=null,Jl=null,Fs=-1,Ds=-1,ea=null,Zl=es=ts=rs=null,Bn=null,On=null,ko=null,o0=null,un=null,g0={},Ur={},_a={},Ln=Mc(a.VERTEX_SHADER,op),nn=Bt(Ln,T0,"rect"),rn=Bt(Ln,E0,"flat"),ee=qc(),bt++,it=null,Jo(),ns=null,da=a.getParameter(a.MAX_TEXTURE_SIZE)|0||2048,ra=a.createVertexArray(),a.bindVertexArray(ra),pc=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,pc),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,12,0),a.vertexAttribDivisor(0,0),tn=null,Ao=0,Mo=Kp(16,1),a.activeTexture(a.TEXTURE0),tr=Bc(a,rr),we=a.createTexture(),a.bindTexture(a.TEXTURE_2D,we),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,1,1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),Ai=!1,Ri=!1,Xe=0,go()}let ae=null,fa=0,ua=0,rt=null,ft=null,dn=0,pn=0,Xi=0,Wi=0,li=0,si=0,ci=0;const Oc=4,Gp=8,fg=64;function ug(e,t){const r=Math.min(t-1,e+Gp+1);for(let n=e+1;n<=r;n++){const i=Math.round(f[n*P+5]);if(i===15)return n>e+1;if(i!==0||f[n*P+20]!==0)return!1}return!1}function zp(e){if(!(f[e+18]<f[e+16]||f[e+19]<f[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(f[e+t]))return!1;for(let t=40;t<P;t++)if(f[e+t]!==0)return!1;return!0}function qp(e,t,r=!1){const n=Math.min(t-1,e+(r?fg:Gp)+1);for(let i=e+1;i<=n;i++){const o=i*P,l=Math.round(f[o+5]);if(l===15){if(r){for(let c=40;c<60;c++)if(f[o+c]!==0)return-1}return i}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||f[o+20]!==0)return-1}return-1}let Pr=[null,null,null,null],or=[null,null,null,null],vs=0,ws=0,Me=null,mn=0,hn=0,lr=null;function Xp(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*P;if(f[n+5]!==0&&f[n+5]!==2||f[n+23]!==0||f[n+32]!==0||f[n+35]!==0)return null}return new Uint32Array(f.buffer,f.byteOffset+(e+1)*P*4,(t-e-1)*P)}function Wp(e,t,r,n,i){const o=r/i,l=n/i,s=Math.fround(i);if(e.length!==t.length||t.length%P!==0)return!1;const c=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const h=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=c[p+60]!==0||c[p+61]!==0||c[p+62]!==0||c[p+63]!==0,g=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,y=c[p+44]!==0||c[p+45]!==0||c[p+46]!==0||c[p+47]!==0;if(h!==m||g!==y)return!1;for(let _=0;_<P;_++){const b=c[p+_],T=u[p+_];if(Number.isNaN(b)||Number.isNaN(T))return!1;if(_===0){if(!(Math.abs(T-(b+o))<=d))return!1}else if(_===1){if(!(Math.abs(T-(b+l))<=d))return!1}else if(_>=16&&_<=19){const v=_&1?l:o;if(Math.abs(b)>=1e8){if(t[p+_]!==e[p+_])return!1}else{if(!(Math.abs(T-(b+v))<=d))return!1;const w=_&1?n:r,E=b*i,R=T*i,S=_<18,k=S?Math.ceil:Math.floor;if(k(R-.5)-k(E-.5)!==w)return!1;const F=Math.round(E-.5);if(Math.abs(E-(F+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let D=-1;D<=1;D++){const U=Math.fround((F+D+.5)/s),V=Math.fround((F+w+D+.5)/s);if((S?U>=b:U<=b)!=(S?V>=T:V<=T))return!1}}}else if(_>=40&&_<=43){const v=_&1?l:o;if(g){if(Math.abs(b)>=1e8){if(t[p+_]!==e[p+_])return!1}else if(!(Math.abs(T-(b+v))<=d))return!1}else if(t[p+_]!==e[p+_]&&!(Math.abs(T-(b+v))<=d))return!1}else if(_>=60&&_<=63){if(h){const v=_&1?l:o;if(Math.abs(b)>=1e8){if(t[p+_]!==e[p+_])return!1}else if(!(Math.abs(T-(b+v))<=d))return!1}}else if(_===33||_===34){const v=_===33?o:l;if(t[p+_]!==e[p+_]&&!(Math.abs(T-(b+v))<=d))return!1}else if(_===52||_===54||_===56||_===58){const v=_===56||_===58?o:l;if(u[p+_+1]!==0||c[p+_+1]!==0){if(!(Math.abs(T-(b+v))<=d))return!1}else if(t[p+_]!==e[p+_])return!1}else if(t[p+_]!==e[p+_])return!1}}return!0}function dg(e,t,r,n){const i=lr;if(!i||i.gamutP3!==(Xe?1:0)||i.tw!==t||i.th!==r||i.sc!==n||i.sigma!==e.sigma||i.w!==e.w||i.h!==e.h||i.blPyW!==mn||i.blPyH!==hn||!Me?.[i.k]?.t||i.k!==No(e.sigma*n,3,!1).k||i.bits.length!==e.bits.length)return!1;if(i.px0===e.px0&&i.py0===e.py0&&i.pb0===e.pb0){for(let c=0;c<i.bits.length;c++)if(i.bits[c]!==e.bits[c])return!1;return!Kc()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const o=e.px0-i.px0,l=e.py0-i.py0;return e.pb0-i.pb0!==-l?!1:Wp(i.bits,e.bits,o,l,n)&&!Kc()}let da=2048;function Kp(e,t){const r=a.createTexture();return a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),r}const Hp=new WeakMap;function Yt(e){a.useProgram(e),ns=e}function Vp(e){const t=ns;if(!t)return;let r=Hp.get(t);if(!r){const n=a.getUniformLocation(t,"u_inst");n&&a.uniform1i(n,6),r={loc:a.getUniformLocation(t,"u_base_inst"),sent:-1},Hp.set(t,r)}r.loc&&r.sent!==e&&(a.uniform1i(r.loc,e),r.sent=e)}function Yp(e){a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Mo),a.texSubImage2D(a.TEXTURE_2D,0,0,0,16,1,a.RGBA,a.FLOAT,e,0),Vp(0)}const We=new Float32Array(P);function Gc(e,t){if(!(Me&&mn>=e&&hn>=t)){if(lr=null,Me&&a)for(const r of Me)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);mn=Math.min(Math.max(sn(),e),Math.ceil(Math.max(e,mn)/256)*256),hn=Math.min(Math.max(cn(),t),Math.ceil(Math.max(t,hn)/256)*256),Me=[];for(let r=0;r<4;r++)Me.push(_n(a.RGBA8,mn+(1<<r)-1>>r,hn+(1<<r)-1>>r));Me.push(_n(a.RGBA8,mn,hn));for(let r=1;r<4;r++)Me.push(_n(a.RGBA8,Me[r].w,Me[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function pg(e){return e>0?Me[4+e]:Me[4]}function mg(e,t,r){if(vs!==t||ws!==r){if(a)for(let n=0;n<Oc;n++)Pr[n]&&(a.deleteTexture(Pr[n]),Pr[n]=null),or[n]&&(a.deleteFramebuffer(or[n]),or[n]=null);else Pr=[null,null,null,null],or=[null,null,null,null];vs=t,ws=r}if(!Pr[e]){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),Pr[e]=n,or[e]=i}}let ut=i0(),Go=0,Cr=new Int32Array(256),gt=new Int32Array(64);const pa=[0,0,0,0];let ma=0,ha=0,zo=0;const jp=new Float32Array(32),$p=new Float32Array(32),hg=new Float32Array(36),ys=new Float32Array(36);let Es=0;const yt=new Float32Array(4),nt=new Float32Array(4),Ts=new Float32Array(4),V0=new Float32Array(32),Y0=new Float32Array(32);let Rs=0,As=0;function _n(e,t,r){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{t:n,fb:i,w:Math.max(1,t),h:Math.max(1,r),format:e}}const j0=180,Ms=1.5,$0=3.5,Qp=32768,Q0=1.45,dt=16,zc=32,_g=.42,gg=64,In=32,Jp=.09,Zp=.5;function J0(){const e=[];for(let t=0;t<dt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Bn=null,Ur={},On=null,_a={},ga=[null,null],xa=[null,null],ba=null,Ki=null,Hi=0,Ue=J0(),qo=0,Nr=0,va=!1,fi=0,Xo=0,sr=1,Wo=0,Ko=!1,Ho=!1;function qc(){const e=[];for(let t=0;t<In;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ee=qc();function xg(){for(const e of ee.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function bg(){if(!ee.tex[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,In,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),ee.tex[e]=t,ee.fb[e]=r}ee.cur=0}}function em(){if(ee.prog)return;const e=ee.pending;ee.pending=null;const t=Oi(e||Bt(ca(),dp,"veil"));if(t){ee.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ee.U[r]=a.getUniformLocation(t,r)}}function Z0(e,t){if(sr<0)return;if(sr===0){for(let n=0;n<e;n++){const i=n*P;if(f[i+23]>=0)continue;const o=Math.round(f[i+5]);if(o!==2&&o!==7||!(f[i+6]>0))continue;const l=ee.slots.findIndex(s=>s.who===f[i+6]);l>=0&&(f[i+6]=-(l+1),Dt=-1)}return}let r=!1;for(let n=0;n<e;n++){const i=n*P;if(f[i+23]>=0)continue;const o=Math.round(f[i+5]);if(o!==2&&o!==7||f[i+6]===0)continue;if(f[i+6]<0){const c=Math.round(-f[i+6])-1;c>=0&&c<In&&(ee.slots[c].seen=t);continue}r=!0;const l=f[i+6];let s=ee.slots.findIndex(c=>c.who===l);if(s<0){let c=1/0;for(let u=0;u<In;u++){const d=ee.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<c&&(c=d.seen,s=u)}if(s<0)continue;Object.assign(ee.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ee.slots[s].seen=t,f[i+6]=-(s+1),Dt=-1}r&&!ot()&&(!ee.prog&&!ee.pending&&(ee.pending=Bt(ca(),dp,"veil")),bg())}function vg(e,t,r,n,i,o,l=null){if(sr<=0||!rt||!ee.tex[0])return;const s=f[e*P+20];let c=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,h=Math.round(f[p+5]);if((h===5||h===6)&&f[p+20]<0&&f[p+20]!==s){if(!l)break;u=!0;continue}if(h!==7||f[p+23]>=0||f[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(s|0):m<0)continue;const g=Math.round(-f[p+6])-1;if(g<0||g>=In)continue;const y=ee.slots[g];if(y.updated===o)continue;if(!c){if(!ee.prog&&(em(),!ee.prog))return;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,ee.fb[ee.cur]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ee.fb[1-ee.cur]),a.blitFramebuffer(0,0,In,1,0,0,In,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ee.fb[1-ee.cur]),a.viewport(0,0,In,1),a.enable(a.SCISSOR_TEST),Yt(ee.prog),it=ee.prog,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,rt),a.uniform1i(ee.U.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]),a.uniform1i(ee.U.u_prev,1),a.uniform4fv(ee.U.u_map,yt),a.uniform4fv(ee.U.u_uvc,nt),c=!0}const[_,b,T,v]=Ro(f,p);a.scissor(g,0,1,1),a.uniform4f(ee.U.u_box,_,b,T,v),a.uniform4f(ee.U.u_ink,f[p+8],f[p+9],f[p+10],1),a.uniform4f(ee.U.u_param,y.isNew?1:0,i,g,Jp),a.drawArrays(a.TRIANGLES,0,3),y.isNew?y.settleLeft=0:n?y.settleLeft=Zp:y.settleLeft=Math.max(y.settleLeft-i,0),y.isNew=!1,y.updated=o,y.cx=_,y.cy=b,y.hx=T,y.hy=v}return c&&(ee.cur=1-ee.cur),c}function wg(e,t){let r=!1;for(let n=0;n<In;n++){const i=ee.slots[n];if(i.who!==0){if(e&&i.seen!==t){Object.assign(i,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}i.settleLeft>0&&(r=!0)}}return r}let ui=0,Vo=0,Yo=0,jo=0,Ir=!1;const Gn=new Float32Array(dt*4);let $o=0,Br=0,Qo=0,di=!1;function yg(){for(let e=0;e<dt;e++){const t=Ue[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}qo=0,va=!1,$o=0,Br=0}function Eg(){if(!ga[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,dt,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),ga[e]=t,xa[e]=r}Hi=0}}function Tg(){if(ba)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_2D,e),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,zc,dt),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const t=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,t),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),ba=e,Ki=t}function eu(){if(sr<0){$o=0;return}let e=0;for(let t=0;t<dt;t++){const r=Ue[t];r.active?(Gn[t*4]=r.cx,Gn[t*4+1]=r.cy,Gn[t*4+2]=r.hx,Gn[t*4+3]=r.hy,e=t+1):(Gn[t*4]=-1e9,Gn[t*4+1]=-1e9,Gn[t*4+2]=-1e9,Gn[t*4+3]=-1e9)}$o=e}function tm(e,t,r,n,i,o,l,s=!1,c=null){if(sr<=0||o<0)return[];const u=e*P;if(Math.round(f[u+5])!==6)return[];const p=f[u+23]>0,h=[];if(p){const y=f[u+7]<=.1&&f[u+11]<.12;if(f[u+14]<-.5&&!y){const b=.2126*f[u+8]+.7152*f[u+9]+.0722*f[u+10];h.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:f[u+11]>=.05&&b<.35?f[u+11]>.42?2:1:0,isInverting:f[u+6]<0?1:0,tintA:Math.min(Math.max(f[u+11],0),1)})}}else{const y=f[u+20];for(let _=e;_<t&&h.length<dt;_++){const b=_*P;if(f[b+20]!==y||Math.round(f[b+5])!==6||f[b+23]>0)continue;const T=f[b+7]<=.1&&f[b+11]<.12;if(!(f[b+14]<-.5)||T)continue;const w=.2126*f[b+8]+.7152*f[b+9]+.0722*f[b+10];h.push({cx:f[b]+f[b+2]*.5,cy:f[b+1]+f[b+3]*.5,hx:Math.max(f[b+2]*.5,1),hy:Math.max(f[b+3]*.5,1),isDark:f[b+11]>=.05&&w<.35?f[b+11]>.42?2:1:0,isInverting:f[b+6]<0?1:0,tintA:Math.min(Math.max(f[b+11],0),1)})}}const m=r&&r.through?1:0,g=[];for(const y of h){let _=-1,b=0,T=!1;for(let R=0;R<dt;R++){const S=Ue[R];if(S.active&&S.seenSerial===l&&S.isDark>0==y.isDark>0&&Math.hypot(y.cx-S.cx,y.cy-S.cy)<=2){_=R,(S.isDark!==y.isDark||S.isInverting!==y.isInverting||Math.abs(S.tintA-y.tintA)>.002||S.through!==m)&&(S.isDark=y.isDark,S.isInverting=y.isInverting,S.tintA=y.tintA,S.through=m,T=!0);break}}if(_<0){let R=gg+.001;for(let k=0;k<dt;k++){const F=Ue[k];if(!F.active||F.seenSerial===l||F.isDark>0!=y.isDark>0)continue;const D=Math.hypot(y.cx-F.cx,y.cy-F.cy);D<=R&&(R=D,_=k)}if(_<0){for(let F=0;F<dt;F++)if(!Ue[F].active){_=F;break}if(_<0){let F=1/0;for(let D=0;D<dt;D++)Ue[D].seenSerial!==l&&Ue[D].seenSerial<F&&(F=Ue[D].seenSerial,_=D);_<0&&(_=0)}b=1;const k=Ue[_];k.active=!0,k.isDark=y.isDark,k.isInverting=y.isInverting,k.through=m,k.tintA=y.tintA,k.lastBd=null,k.settleLeft=0,k.updatedSerial=0}else(Ue[_].isDark!==y.isDark||Ue[_].isInverting!==y.isInverting||Math.abs(Ue[_].tintA-y.tintA)>.002||Ue[_].through!==m)&&(Ue[_].isDark=y.isDark,Ue[_].isInverting=y.isInverting,Ue[_].through=m,Ue[_].tintA=y.tintA,T=!0);const S=Ue[_];S.cx=y.cx,S.cy=y.cy,S.hx=y.hx,S.hy=y.hy,S.seenSerial=l}const v=Ue[_];if(!b&&!T&&v.updatedSerial===l)continue;const w=c&&v.lastKey?c!==v.lastKey:v.lastBd!==i,E=n||T||!s&&w;v.lastKey=c,(b||E||v.settleLeft>0)&&(b||v.tintA>=.88?v.settleLeft=0:E?v.settleLeft=_g:v.settleLeft=Math.max(0,v.settleLeft-o),v.lastBd=i,v.updatedSerial=l,g.push({sid:_,isNew:b,isDark:v.isDark,isInverting:v.isInverting,through:v.through,tintA:v.tintA,cx:v.cx,cy:v.cy,hx:v.hx,hy:v.hy}))}return g}function rm(e,t,r,n,i){let o=i?0:Br;if(sr>=0&&e<t){const l=e*P;if(Math.round(f[l+5])===6){const s=f[l+23]>0,c=s?e+1:t;for(let u=e;u<c;u++){const d=u*P;if(Math.round(f[d+5])!==6||!s&&f[d+23]>0)continue;const p=f[d+7]<=.1&&f[d+11]<.12;if(f[d+14]>=-.5||p)continue;const h=.2126*f[d+8]+.7152*f[d+9]+.0722*f[d+10],m=f[d+11]>=.05&&h<.35?f[d+11]>.42?2:1:0,g=s?(r[0]+r[2])*.5:f[d]+f[d+2]*.5,y=s?(r[1]+r[3])*.5:f[d+1]+f[d+3]*.5;let _=-1;for(let b=0;b<dt;b++){const T=Ue[b];if(T.active&&(sr===0||T.seenSerial===n)&&T.isDark>0==m>0&&Math.hypot(g-T.cx,y-T.cy)<=2){_=b;break}}if(_>=0){for(let b=0;b<dt;b++)o&1<<b&&Ue[b].active&&Math.hypot(g-Ue[b].cx,y-Ue[b].cy)<=2&&(o&=~(1<<b));o|=1<<_}}}}return o!==Br?(Br=o,!0):!1}function Rg(e,t){if(!e.length||!rt||!Ep())return;Eg();const r=Hi,n=1-r,i=e.some(l=>l.isDark>0);a.disable(a.BLEND),a.disable(a.SCISSOR_TEST);let o=!1;if(i&&Tp()){Tg(),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.bindFramebuffer(a.FRAMEBUFFER,Ki),a.viewport(0,0,zc,dt),a.enable(a.SCISSOR_TEST),Yt(On),it=On,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,rt),a.uniform1i(_a.u_bd,0),a.uniform4fv(_a.u_map,yt),a.uniform4fv(_a.u_uvc,nt);for(const l of e)l.isDark<=0||(a.scissor(0,l.sid,zc,1),a.uniform4f(_a.u_box,l.cx,l.cy,l.hx,l.hy),a.drawArrays(a.TRIANGLES,0,3));a.disable(a.SCISSOR_TEST),o=!0}a.bindFramebuffer(a.READ_FRAMEBUFFER,xa[r]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,xa[n]),a.blitFramebuffer(0,0,dt,1,0,0,dt,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,xa[n]),a.viewport(0,0,dt,1),a.enable(a.SCISSOR_TEST),Yt(Bn),it=Bn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,rt),a.uniform1i(Ur.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ga[r]),a.uniform1i(Ur.u_prev,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,o&&ba?ba:we),a.uniform1i(Ur.u_peak,2),a.uniform4fv(Ur.u_map,yt),a.uniform4fv(Ur.u_uvc,nt);for(const l of e)a.scissor(l.sid,0,1,1),a.uniform4f(Ur.u_box,l.cx,l.cy,l.hx,l.hy),a.uniform4f(Ur.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),a.drawArrays(a.TRIANGLES,0,3);a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.activeTexture(a.TEXTURE0),Hi=n}function tu(){if(lt>=0)return 1/60;const e=performance.now()/1e3,t=qo>0?Math.min(Math.max(e-qo,0),.1):1/60;return qo=e,t}function ru(e){if(fi||lt>=0||zn)return;fi=(e===0?requestAnimationFrame:r=>J[e]&&!J[e].closed?J[e].win.requestAnimationFrame(r):0)(()=>{Re(e,()=>{if(fi=0,!(H||!va&&!Af()||ui<=0)&&!(Xt||Nt)){if(e===0?la:J[e]?.pending){ru(e);return}Ot=!0,Ze=!1,Ft=[],ot()?_e.backend.presentFromCache():Wu(!0)}})})}function nu(e,t){let r=!1;for(let n=0;n<dt;n++){const i=Ue[n];if(i.active){if(e&&i.seenSerial!==t){i.active=!1,i.settleLeft=0,i.lastBd=null;continue}i.settleLeft>0&&(r=!0)}}wg(e,t)&&(r=!0),va=r,r&&ru(Q)}function Xc(){for(const e of ut)e.valid=!1,e.refs=null;if(Ee&&Ee.glassSlots)for(let e=0;e<Ee.glassSlots.length;e++)Ee.glassSlots[e].valid=!1,Ee.glassSlots[e].refs=null}function Vi(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*P+20]===t)return!0;return!1}function Yi(e){const t=Math.fround(e);for(let r=0;r<Ar;r++)Vi(ut[r],t)&&(ut[r].valid=!1,ut[r].refs=null);if(Ee&&Ee.glassSlots)for(let r=0;r<Ee.glassSlots.length;r++)Vi(Ee.glassSlots[r],t)&&(Ee.glassSlots[r].valid=!1,Ee.glassSlots[r].refs=null);if(Fr)for(let r=0;r<Ye;r++){const n=J[r];if(!(!n||r===Q)){if(n.glassSlots)for(let i=0;i<Ar;i++)Vi(n.glassSlots[i],t)&&(n.glassSlots[i].valid=!1,n.glassSlots[i].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let i=0;i<n.wgpuWin.glassSlots.length;i++)Vi(n.wgpuWin.glassSlots[i],t)&&(n.wgpuWin.glassSlots[i].valid=!1,n.wgpuWin.glassSlots[i].refs=null)}}}function Jo(e=!1){ae=null,fa=0,ua=0,rt=null,ft=null,dn=0,pn=0,Xi=0,Wi=0,li=0,si=0,ci=0,Pr=[null,null,null,null],or=[null,null,null,null],vs=0,ws=0,Me=null,mn=0,hn=0,lr=null;for(let t=0;t<Ar;t++){const r=ut[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}ga=[null,null],xa=[null,null],ba=null,Ki=null,Hi=0,Xc(),yg(),e||(ee.tex=[null,null],ee.fb=[null,null],ee.cur=0,xg(),Ir=!1)}function nm(e=!1){if(ae&&a)for(const t of ae)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(ft&&a)for(const t of ft)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(lr=null,Me&&a)for(const t of Me)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(a){for(let t=0;t<Oc;t++)Pr[t]&&a.deleteTexture(Pr[t]),or[t]&&a.deleteFramebuffer(or[t]);for(let t=0;t<Ar;t++){const r=ut[t];r.bt&&(a.deleteFramebuffer(r.bfb),a.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)xa[t]&&a.deleteFramebuffer(xa[t]),ga[t]&&a.deleteTexture(ga[t]),!e&&ee.fb[t]&&a.deleteFramebuffer(ee.fb[t]),!e&&ee.tex[t]&&a.deleteTexture(ee.tex[t]);Ki&&a.deleteFramebuffer(Ki),ba&&a.deleteTexture(ba)}Jo(e)}function Wc(){if(Es++,di){if(ke&&ke.items!==S0&&(ke.items=S0,ke.cursor=0),Qo=0,a)for(let e=0;e<Ar;e++){const t=ut[e];t.bt&&Es-t.lastFrame>=j0&&(a.deleteFramebuffer(t.bfb),a.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Qo<j0&&++Qo===j0&&(ae||ut.some(e=>e.bt))&&nm();di=!1}function Ag(){for(let e=0;e<Ye;e++){const t=J[e];!t||e!==0&&t.closed||Re(e,()=>{nm(e===0&&Pe&&Nt&&Ir),Qo=0,ue&&a&&(a.deleteTexture(ue.t),a.deleteFramebuffer(ue.fb)),Je&&a&&(a.deleteTexture(Je.t),a.deleteFramebuffer(Je.fb)),ue=null,Je=null,st=!1,cr=!1})}yn.length>P*8192&&(yn=new Float32Array(0)),Cr.length>4096&&(Cr=new Int32Array(256)),Se.kind.length>16384&&Gg(),f.length>P*8192&&!(Q===0&&Pe&&Nt)&&(f=new Float32Array(P*4096))}function au(){Pe&&(Vt(Pe),Re(0,()=>{hs(),Wt=0,ia=!1}))}function iu(){Re(0,()=>{Wt>0&&(ia=!0)})}function ou(){!Pe||Bo()||Re(0,()=>{!Nt||!Ir||!a||a.isContextLost()||(Pe.fence&&(Pe.started=performance.now()),Ip(0,Mr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)iu(),au(),Ag();else{ou();for(const e of ge.values())so(e)&&e.doc===document&&e.videoDirty&&Ys(e)}}),document.addEventListener("freeze",()=>{_0=!0,iu(),au()}),document.addEventListener("resume",()=>{_0=!1,ou()}),window.addEventListener("pagehide",e=>{h0=!0,iu(),au(),Pe&&!e.persisted&&Re(0,()=>_s(ti))}),window.addEventListener("pageshow",()=>{h0=!1,ou()});function am(e,t){if(!(ae&&fa>=e&&ua>=t)){if(ae)for(const r of ae)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);fa=Math.min(Math.max(sn(),e),Math.max(512,Math.ceil(Math.max(e,fa)/256)*256)),ua=Math.min(Math.max(cn(),t),Math.max(512,Math.ceil(Math.max(t,ua)/256)*256)),ae=[];for(let r=0;r<4;r++)ae.push(_n(r===0?a.RGBA8:a.RGB10_A2,fa+(1<<r)-1>>r,ua+(1<<r)-1>>r));ae.push(_n(a.RGB10_A2,fa,ua));for(let r=1;r<4;r++)ae.push(_n(a.RGB10_A2,ae[r].w,ae[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function ks(e){return e>0?ae[4+e]:ae[4]}function Mg(e,t){return!e||e.fb==null||!a||typeof a.invalidateFramebuffer!="function"||Kd()?!1:t?!!(Me&&Me.includes(e)):!!(ae&&e!==ae[0]&&ae.includes(e))}function im(e,t){if(ft&&dn>=e&&pn>=t)return;if(ft)for(const l of ft)a.deleteTexture(l.t),a.deleteFramebuffer(l.fb);const r=Math.max(sn(),2048),n=Math.max(cn(),2048),i=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));dn=Math.max(i,dn),pn=Math.max(o,pn),ft=[_n(a.RGBA8,dn,pn),_n(a.RGBA8,dn+1>>1,pn+1>>1),_n(a.RGBA8,dn+3>>2,pn+3>>2),_n(a.RGBA8,dn,pn)],a.bindFramebuffer(a.FRAMEBUFFER,null)}function Oe(e,t,r,n,i,o,l,s,c,u,d=!1,p=null,h=0,m=0){const g=U0(l);if(!g)return!1;it!==g.p&&(it=g.p,Yt(g.p));const y=g.u;return a.bindFramebuffer(a.FRAMEBUFFER,n.fb),Mg(n,d)&&a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),d&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.viewport(0,0,i,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e.t),y.u_a&&a.uniform4f(y.u_a,1/e.w,1/e.h,l,s),y.u_b&&(l===1||l===8?a.uniform4f(y.u_b,(h+t-.5)/e.w,(m+r-.5)/e.h,h/e.w,m/e.h):a.uniform4f(y.u_b,(t-.5)/e.w,(r-.5)/e.h,c,u)),p&&y.u_c&&a.uniform4fv(y.u_c,p),a.drawArrays(a.TRIANGLES,0,3),!0}function Ss(){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)}let ue=null,Je=null,st=!1,Ke=null,Fs=-1,Ds=-1,zn=!1,Ft=[],Ze=!1,Ot=!1,gn=!1,jt=!1,Ne=!1,cr=!1,ji=0,$i=0,Zo=0,el=0,Qi=0,Ji=0;const Z=[0,0,0,0];let Or=0;function lu(e=!1){if(Ee&&(Ee.cvOk=!1,Ee.swapOk=!1),e)for(const t of Object.values(J))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function om(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==Or&&(Or=t,bt++,st=!1,lu(!1))}function lm(e,t,r,n){Ot=!0,r<0||n<0?Ze=!0:r>0&&n>0&&Ft.push([e,t,r,n])}function sm(e,t,r,n,i,o){const l=i|0,s=o|0;if(!(l===0&&s===0)){if(Ot=!0,cr){Ze=!0,cr=!1;return}cr=!0,ji=e,$i=t,Zo=r,el=n,Qi=l,Ji=s}}function kg(){const e=$.width,t=$.height,r=e*4,n=new Uint8Array(r*t),i=new Uint8Array(r*t);a.readPixels(0,0,e,t,a.RGBA,a.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)i.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:i}}function Sg(){const e=a.getExtension("WEBGL_debug_renderer_info");return e?a.getParameter(e.UNMASKED_RENDERER_WEBGL):a.getParameter(a.RENDERER)}function Fg(e){return e===11?ql:e!==10||(zl=a.getExtension("WEBGL_lose_context"),!zl)?!1:(ql=!1,zl.loseContext(),!0)}function Kc(){return!a||typeof a.isContextLost=="function"&&a.isContextLost()}const Hc={kind:"webgl2",info:Sg,readCanvasRgba:kg,drive:Fg,present:hx,canPresentQuiet:xh,renderDirty:lm,renderScrollShift:sm,glassLightAngle:om,isLost:Kc};let $e=Hc;x.backendKind=()=>te,x.backendInfo=()=>{let e="";if(te==="webgpu"||te==="webgl2"&&a)try{e=String($e.info()??"")}catch{e=""}return{backend:te,requested:gc(),fallbackReason:Fe,renderer:e}},x.glassLightAngle=e=>$e.glassLightAngle(e),x.renderDirty=(e,t,r,n)=>$e.renderDirty(e,t,r,n),x.renderScrollShift=(e,t,r,n,i,o)=>$e.renderScrollShift(e,t,r,n,i,o);function cm(e,t,r){const n=Ot,i=Ze,o=Ft;if(Ot=!1,Ze=!1,Ft=[],!n||i||!e||gn)return null;const l=$.width,s=$.height,c=[];for(let u=0;u<o.length;u++){const[d,p,h,m]=o[u];if(d*se>=l||p*se>=s||(d+h)*se<=0||(p+m)*se<=0)continue;const g=Math.max(0,Math.floor(d*se)-1),y=Math.max(0,Math.floor(p*se)-1),_=Math.min(l,Math.ceil((d+h)*se)+1),b=Math.min(s,Math.ceil((p+m)*se)+1);_>g&&b>y&&(c.push([g,s-b,_-g,b-y]),t&&u>=r&&t.push([g,s-b,_,s-y]))}return c}function Vc(e,t,r,n){let i,o;try{if(i=a.createTexture(),!i)return null;if(a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,e,t,r),o=a.createFramebuffer(),o&&(a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),!n||a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))return{t:i,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&a.deleteFramebuffer(o),i&&a.deleteTexture(i),null}function Dg(e=!1){const t=$.width,r=$.height;if(ue&&ue.w===t&&ue.h===r||(ue&&(a.deleteTexture(ue.t),a.deleteFramebuffer(ue.fb)),Je&&(a.deleteTexture(Je.t),a.deleteFramebuffer(Je.fb),Je=null),ue=null,st=!1,!(t>0&&r>0)))return;const n=Q===0&&Pe;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}ue=Vc(a.RGBA8,t,r,e),e&&!ue&&(n.failedCanvas={w:t,h:r})}function Lg(){const e=$.width,t=$.height;Je&&Je.w===e&&Je.h===t||(Je&&(a.deleteTexture(Je.t),a.deleteFramebuffer(Je.fb)),Je=null,e>0&&t>0&&(Je=Vc(a.RGBA8,e,t,!0)))}function Yc(){return!(Kt>0)||!(kt>0)||!(se>0)||Math.abs(Kt*se-$.width)>=.5||Math.abs(kt*se-$.height)>=.5}function Ls(e,t,r,n,i,o,l){let s=!0;for(;s&&r>e&&n>t;){s=!1;for(let c=0;c<l.length&&r>e&&n>t;c++){const u=l[c];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=n&&u[1]<n&&(n=u[1],s=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&n>t&&a.blitFramebuffer(e+i,t+o,r+i,n+o,e,t,r,n,a.COLOR_BUFFER_BIT,a.NEAREST)}const Pg=3,Cg=8,Ug=32;function fm(e,t,r){if(!t)return e&&{...e,parts:um(e.parts.concat(r))};const n=$.width,i=$.height,o=Math.max(0,Math.ceil(ji*se-1e-6)),l=Math.min(n,Math.floor((ji+Zo)*se+1e-6)),s=i-Math.max(0,Math.ceil($i*se-1e-6)),c=i-Math.min(i,Math.floor(($i+el)*se+1e-6)),u=Qi,d=-Ji;if(!e)return{bx0:o,by0Gl:c,bx1:l,by1Gl:s,dx:u,dy:d,parts:r,spent:0};const p=dm(r);if(e.bx0!==o||e.bx1!==l||e.by0Gl!==c||e.by1Gl!==s)return null;const h=[],m=(y,_,b,T)=>{b>y&&T>_&&h.push([y,_,b-y,T-_])};for(const[y,_,b,T]of e.parts){const v=y+b,w=_+T,E=Math.max(y,o),R=Math.max(_,c),S=Math.min(v,l),k=Math.min(w,s);if(S<=E||k<=R){m(y,_,v,w);continue}m(Math.max(o,E+u),Math.max(c,R+d),Math.min(l,S+u),Math.min(s,k+d)),m(y,_,v,R),m(y,k,v,w),m(y,R,E,k),m(S,R,v,k)}const g=um(h.concat(r));return{bx0:o,by0Gl:c,bx1:l,by1Gl:s,dx:e.dx+u,dy:e.dy+d,parts:g,spent:e.spent+Pg*Math.max(0,dm(g)-p)}}function um(e){if(e.length>Ug)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const n=e[t],i=e[r],o=Math.min(n[0],i[0]),l=Math.min(n[1],i[1]),s=Math.max(n[0]+n[2],i[0]+i[2])-o,c=Math.max(n[1]+n[3],i[1]+i[3])-l;if(!(s*c>n[2]*n[3]+i[2]*i[3]+4096)){e[t]=[o,l,s,c],e.splice(r,1),t=-1;break}}return e}const dm=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function pm(e,t){return t.length<=Cg&&e.spent<=$.width*$.height&&jr===null&&!zn&&lt<0}function Ng(e,t,r,n){const i=$.width,o=$.height;if(!(i>0&&o>0)||Yc())return!1;const{bx0:l,by0Gl:s,bx1:c,by1Gl:u,dx:d,dy:p}=n,h=c-l,m=u-s;if(h<=0||m<=0||Math.abs(d)>=h||Math.abs(p)>=m)return!1;const g=[];for(let v=0;v<r.length;v++){const w=r[v],E=Math.max(0,w[0]),R=Math.max(0,w[1]),S=Math.min(i,w[0]+w[2]),k=Math.min(o,w[1]+w[3]);S>E&&k>R&&g.push([E,R,S,k])}a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,t),s>0&&Ls(0,0,i,s,0,0,g),u<o&&Ls(0,u,i,o,0,0,g),l>0&&Ls(0,s,l,u,0,0,g),c<i&&Ls(c,s,i,u,0,0,g);const y=Math.max(l,l+d),_=Math.min(c,c+d),b=Math.max(s,s+p),T=Math.min(u,u+p);return _>y&&T>b&&Ls(y,b,_,T,-d,-p,g),a.bindFramebuffer(a.FRAMEBUFFER,t),!0}function Zi(e,t,r,n=null,i=!1){const o=e*P,l=Math.round(f[o+5]),s=Cn(),c=Rp(o,l,s),{isContained:u,isProgressive:d,blur:p,dualW:h,isDual:m,dualWsp:g,sp:y,k:_,sg:b}=c,T=l===6&&f[o+23]>0,v=l===6&&!T,w=l===6&&Math.abs(f[o+7])<.01&&f[o+11]>.005&&f[o+11]<.31?2.2:1;let E=u||d?0:3*p+(l===6?f[o+21]*w*(1+Math.abs(f[o+22]))+Math.max(f[o+23],0):0)+2,R=1e9,S=1e9,k=-1e9,F=-1e9,D=0;i||(jp.fill(0),$p.fill(0));const U=jp,V=$p;for(let L=e;L<t;L++){const M=L*P;let B=Math.max(f[M],f[M+16]),q=Math.max(f[M+1],f[M+17]),ne=Math.min(f[M]+f[M+2],f[M+18]),ce=Math.min(f[M+1]+f[M+3],f[M+19]);if(l===6){const he=Math.max(v?f[M+23]:f[o+23],0)+(v&&f[M+23]<=-2.5?13:v&&f[M+23]<-.5?8:0);if(B=f[M]-he,q=f[M+1]-he,ne=f[M]+f[M+2]+he,ce=f[M+1]+f[M+3]+he,!i&&T&&D<8){for(let fe=0;fe<4;fe++)U[D*4+fe]=f[M+fe];if(Math.max(Math.abs(f[M+36]),Math.abs(f[M+37]),Math.abs(f[M+38]),Math.abs(f[M+39]))>0)for(let fe=0;fe<4;fe++)V[D*4+fe]=f[M+36+fe];else for(let fe=0;fe<4;fe++)V[D*4+fe]=f[M+4];D++}if(v){const fe=3*p+f[M+21]*w*(1+Math.abs(f[M+22]))+Math.max(f[M+23],0)+2;fe>E&&(E=fe)}}else if(l===5&&f[M+21]===0&&f[M+22]===0&&f[M+23]<-.5){const he=f[M+23]<=-2.5?13:8;B=Math.max(f[M]-he,f[M+16]),q=Math.max(f[M+1]-he,f[M+17]),ne=Math.min(f[M]+f[M+2]+he,f[M+18]),ce=Math.min(f[M+1]+f[M+3]+he,f[M+19])}R=Math.min(R,B),S=Math.min(S,q),k=Math.max(k,ne),F=Math.max(F,ce)}const K=tl(r),W=(l===5||v)&&f[o+20]<0?K.tidAt.get(f[o+20]):null;for(let L=0;W&&L<W.length;L++){const M=W[L];if(M<t)continue;const B=M*P;if(v){const q=Math.max(f[B+23],0)+(f[B+23]<=-2.5?13:f[B+23]<-.5?8:0);R=Math.min(R,f[B]-q),S=Math.min(S,f[B+1]-q),k=Math.max(k,f[B]+f[B+2]+q),F=Math.max(F,f[B+1]+f[B+3]+q);{const ne=3*p+f[B+21]*w*(1+Math.abs(f[B+22]))+Math.max(f[B+23],0)+2;ne>E&&(E=ne)}}else{const q=f[B+21]===0&&f[B+22]===0&&f[B+23]<-.5?f[B+23]<=-2.5?13:8:0;R=Math.min(R,Math.max(f[B]-q,f[B+16])),S=Math.min(S,Math.max(f[B+1]-q,f[B+17])),k=Math.max(k,Math.min(f[B]+f[B+2]+q,f[B+18])),F=Math.max(F,Math.min(f[B+1]+f[B+3]+q,f[B+19]))}}let O=R,X=S,N=k,G=F;d&&([O,X,N,G]=ng(o,p,[O,X,N,G]));for(let L=t;L<r;){const M=L*P,B=Math.round(f[M+5]);if(B===8){let q=Math.round(f[M+12]);q<0&&(q=0),L+1+q>r&&(q=r-L-1),L+=1+q;continue}if((B===5||B===6)&&f[M+20]<0&&f[M+20]!==f[o+20])break;if((B===2||B===7||B===10||B===11||B===18)&&f[M+23]<0&&(!n||n[L]>=0)){let q,ne,ce,he;B===2||B===7?[q,ne,ce,he]=Ro(f,M):B===10?(q=f[M]+f[M+2]*.5,ne=f[M+1]+f[M+3]*.5,ce=he=Math.max(-f[M+23]*.5,1)):(q=f[M]+f[M+2]*.5+f[M+6],ne=f[M+1]+f[M+3]*.5+f[M+7],ce=he=Math.max(-f[M+23]*.5,1)),O=Math.min(O,q-ce),X=Math.min(X,ne-he),N=Math.max(N,q+ce),G=Math.max(G,ne+he)}L++}const j=sn(),Y=cn(),re=Math.max(0,Math.floor((O-E)*s)),pe=Math.min(j,Math.ceil((N+E)*s)),oe=Math.max(0,Y-Math.ceil((G+E)*s)),le=Math.min(Y,Y-Math.floor((X-E)*s));if(pe<=re||le<=oe||k<=R||F<=S)return null;if(i)return{px0:re,pb0:oe,w:pe-re,h:le-oe,top:Y};if(Ne&&(pe<=Z[0]||Z[0]+Z[2]<=re||le<=Z[1]||Z[1]+Z[3]<=oe))return null;const Ae=pe-re,ie=le-oe,de=(u||d)&&(f[o+4]!==0||[24,25,26,27,44,45,46,47].some(L=>f[o+L]>0));let me=null;if(de){me=hg,me.set([re/s,(Y-oe)/s,1/s,-1/s],0),me.set([f[o],f[o+1],f[o]+f[o+2],f[o+1]+f[o+3]],4),d&&(me[4]=Math.min(me[4],O),me[5]=Math.min(me[5],X),me[6]=Math.max(me[6],N),me[7]=Math.max(me[7],G));for(let L=0;L<4;L++)me[8+L]=f[o+36+L],me[12+L]=f[o+(f[o+24]>0||f[o+25]>0||f[o+26]>0||f[o+27]>0?60:16)+L],me[16+L]=f[o+24+L],me[20+L]=f[o+28+L],me[24+L]=f[o+40+L],me[28+L]=f[o+44+L],me[32+L]=f[o+48+L]}const Ie=d?[f[o+52],f[o+53],f[o+54],f[o+55]]:null,ht=d?[f[o+56],f[o+57],f[o+58],f[o+59]]:null;let Le=0,et=0,ct=Ae,A=ie;if(d){let L=Math.floor(R*s)-re-2,M=Y-Math.ceil(F*s)-oe-2,B=Math.ceil(k*s)-re+2,q=Y-Math.floor(S*s)-oe+2;L<0&&(L=0),M<0&&(M=0),B>Ae&&(B=Ae),q>ie&&(q=ie),B<=L&&(L=0,B=Ae),q<=M&&(M=0,q=ie),Le=L,et=M,ct=B-L,A=q-M}let C=!1;if(l===6){const L=O-E,M=X-E,B=N+E,q=G+E;for(let ne=0;ne<K.holesN;ne++){const ce=K.holes[ne];if(ce>=e)break;if(K.kind[ce]!==9)continue;const he=ce*P,fe=Math.max(f[he],f[he+16]),Be=Math.max(f[he+1],f[he+17]),at=Math.min(f[he]+f[he+2],f[he+18]),ve=Math.min(f[he+1]+f[he+3],f[he+19]);if(fe<at&&Be<ve&&fe<B&&L<at&&Be<q&&M<ve){C=!0;break}}}return{px0:re,pb0:oe,w:Ae,h:ie,top:Y,k:_,contained:de,progressive:d,dualScale:m,dualW:h,dualWsp:g,n:D,through:C,sg:b,sp:y,fade:Ie,fadex:ht,visX:Le,visY:et,visW:ct,visH:A,gb:[R-2,S-2,k+2,F+2],shape:U,rad:V,edge:me}}function su(e,t){let r=Math.round(f[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function cu(e){return e===8||e===14||e===15}function fu(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),n=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*n<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function Ig(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||fu(t,r)))for(let n=0;n<2;n++){const i=1-n;r[i]>t[i]||r[i+2]<t[i+2]||(r[n]<=t[n]&&t[n]<r[n+2]&&r[n+2]<t[n+2]&&(t[n]=r[n+2]),t[n]<r[n]&&r[n]<t[n+2]&&t[n+2]<=r[n+2]&&(t[n+2]=r[n]))}}function mm(e,t,r,n,i=null,o=null,l=null){if(!e||!e.length||t<=0)return;const s=sn(),c=cn(),u=[],d=Ne;Ne=!1,xn.clear();const p=new Set;let h=t,m=0,g=0;for(;h>0&&Math.round(f[(h-1)*P+5])===12;)h--;for(let _=0;_<h;){const b=Math.round(f[_*P+5]),T=f[_*P+20]|0;if(b===12){_++;continue}if(cu(b)&&(g=0),b===8){_+=1+su(_,h);continue}if(b===14||b===15){b===14?m++:m&&m--,_++;continue}if(T>=0||T===g){_++;continue}const v=f[_*P+20];p.has(v)?xn.set(v,null):p.add(v);let w=_+1;for(;w<h&&(f[w*P+20]|0)===T&&Math.round(f[w*P+5])===b;)w++;g=T;const E=Zi(_,w,t,r,!0);if(E){i&&!m&&(b===5||b===6)&&i.set(_,{end:w,m:E});const R=[Math.max(0,E.px0-1),Math.max(0,E.pb0-1),Math.min(s,E.px0+E.w+1),Math.min(c,E.pb0+E.h+1)],S=n&&!m&&(b===5||b===6)&&!o?.some(k=>R[0]<k[2]&&R[2]>k[0]&&R[1]<k[3]&&R[3]>k[1]);u.push({start:_,end:w,box:R,probe:S,hit:!1})}_=w}for(const _ of e)_[2]+=_[0],_[3]+=_[1];let y;do{y=!1;for(let _=0;_<2;_++){_===1&&Ig(e);for(const b of e)for(const T of u){const v=T.box;if(!(b[0]>=v[2]||b[2]<=v[0]||b[1]>=v[3]||b[3]<=v[1])){if(T.probe){T.probe=!1;const w=Zi(T.start,T.end,t,r),E=du(T.start,t,h,w,r)&&(l?l(w,n,T.start):Tm(w,n,T.start));E&&(l?E.tex:E.bt)&&(to.has(E)||to.size<Ar-Am-1)?(to.add(E),Us.set(T.start,E),Ns(T.start,E),T.hit=!0):Ns(T.start,null)}T.hit||b[0]<=v[0]&&b[1]<=v[1]&&b[2]>=v[2]&&b[3]>=v[3]||_===0&&!fu(b,v)||(b[0]=Math.min(b[0],v[0]),b[1]=Math.min(b[1],v[1]),b[2]=Math.max(b[2],v[2]),b[3]=Math.max(b[3],v[3]),y=!0)}}if(_===0&&y)break}for(let _=0;_<e.length;_++){const b=e[_];for(let T=_+1;T<e.length;){const v=e[T];fu(b,v)?(b[0]=Math.min(b[0],v[0]),b[1]=Math.min(b[1],v[1]),b[2]=Math.max(b[2],v[2]),b[3]=Math.max(b[3],v[3]),e.splice(T,1),y=!0):T++}}}while(y);for(const _ of e)_[2]-=_[0],_[3]-=_[1];Ne=d}function uu(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function hm(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ae[4]:e.dualScale&&e.sg<=t?ks(e.k):ae[e.k]}function Bg(e,t,r,n){const[i,o]=uu(e),l=e.progressive?0:e.k,s=1<<l,c=Cn();for(let u=0;u<4;u++)Ts[u]=e.gb[u];V0.set(e.shape),Y0.set(e.rad),Rs=e.n,As=e.through?1:0,rt=t,yt[0]=c/s/r,yt[1]=-c/s/n,yt[2]=-e.px0/s/r,yt[3]=(e.top-e.pb0)/s/n,e.progressive?(nt[0]=(e.visX+.5)/r,nt[1]=(e.visY+.5)/n,nt[2]=(e.visX+e.visW-.5)/r,nt[3]=(e.visY+e.visH-.5)/n):(nt[0]=.5/r,nt[1]=.5/n,nt[2]=(i[l]-.5)/r,nt[3]=(o[l]-.5)/n)}function _m(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const i=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),s=.5+i,c=o+l,u=i/s,d=(2*o+3*l)/Math.max(c,1e-6),p=.5/(s+c);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=c*p,r[5]=s*p,r[6]=s*p,r[7]=c*p,r[17]=1}else{const i=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=i&&o<7;l+=2,o++){const s=Math.exp(l*l*n),c=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*s+(l+1)*c)/(s+c),r[o*2+1]=s+c}r[16]=o}}function Og(e){const t=e.w,r=e.h,n=e.k,i=e.contained,o=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Pe&&Q===0),l=!!(Ke&&ue&&Ke===ue.fb&&ue.t&&n>=1&&!e.progressive&&!i);am(t,r),a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),l||(a.bindFramebuffer(a.READ_FRAMEBUFFER,Ke),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ae[0].fb),!Kd()&&typeof a.invalidateFramebuffer=="function"&&a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)),Ss();const[s,c]=uu(e);if(e.dualScale){if(!Oe(l?ue:ae[0],s[0],c[0],ae[1],s[1],c[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const d=(e.dualWsp>0?e.dualWsp:14)*Cn()/8,p=.75*(1-1/64)/3+1/6,h=Math.sqrt(Math.max(d*d-p,0));if(n===1&&h>=Ms&&o){if(!Oe(ae[1],s[1],c[1],ae[3],s[3],c[3],8,0,0,0))return}else for(let v=2;v<=3;v++)if(!Oe(ae[v-1],s[v-1],c[v-1],ae[v],s[v],c[v],1,0,0,0))return;if(h>.3){const v=ks(3);if(!Oe(ae[3],s[3],c[3],v,s[3],c[3],6,h,1,0)||!Oe(v,s[3],c[3],ae[3],s[3],c[3],6,h,0,1))return}const m=ys;m.fill(0);const g=1<<3-n,y=ae[3].w,_=ae[3].h;m[16]=(s[3]-.5)/y,m[17]=(c[3]-.5)/_,m[18]=1-e.dualW,m[19]=n>0?.277:0,m[20]=1/(g*y),m[21]=1/(g*_),m[22]=1/y,m[23]=1/_;const b=n>0?.55:.3,T=ks(n);if(e.sg>b){if(!Oe(ae[n],s[n],c[n],T,s[n],c[n],2,e.sg,1,0))return;a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),Oe(T,s[n],c[n],ae[n],s[n],c[n],5,e.sg,0,1,!1,m)}else a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),Oe(ae[n],s[n],c[n],T,s[n],c[n],5,0,0,0,!1,m);Ss();return}if(e.progressive){if(i){if(!Oe(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))return;a.bindFramebuffer(a.READ_FRAMEBUFFER,ae[4].fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ae[0].fb),a.blitFramebuffer(0,0,t,r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)}let u=0;for(let h=1;h<=n;h++){const m=N0(e.sp,h,n),g=u+.75*(1<<2*h-2),y=Math.max(m*m-g,0),_=Math.sqrt(y)/(1<<h),b=s[h]*c[h]<=Qp,T=o&&_>.3&&(b?_<=$0:_<=Q0),v=ks(h);if(T){if(!Oe(ae[h-1],s[h-1],c[h-1],v,s[h],c[h],1,0,0,0)||(_m(_,!b,ys),!Oe(v,s[h],c[h],ae[h],s[h],c[h],7,_,0,0,!1,ys)))return}else if(!Oe(ae[h-1],s[h-1],c[h-1],ae[h],s[h],c[h],1,0,0,0)||_>.3&&(!Oe(ae[h],s[h],c[h],v,s[h],c[h],2,_,1,0)||!Oe(v,s[h],c[h],ae[h],s[h],c[h],2,_,0,1)))return;u=Math.max(g,m*m)}const d=Cn(),p=ys;p.fill(0),p[0]=e.px0/d,p[1]=(e.top-e.pb0)/d,p[2]=1/d,p[3]=-1/d;for(let h=0;h<4;h++)p[4+h]=e.fade[h],p[8+h]=e.fadex[h];p[12]=e.sp,p[13]=n;for(let h=0;h<4;h++){const m=1<<h,g=ae[h].w,y=ae[h].h;p[16+h*4+0]=1/(m*g),p[16+h*4+1]=1/(m*y),p[16+h*4+2]=(s[h]-.5)/g,p[16+h*4+3]=(c[h]-.5)/y}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ae[1].t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ae[2].t),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),a.enable(a.SCISSOR_TEST),a.scissor(e.visX,e.visY,e.visW,e.visH),Oe(ae[0],t,r,ae[4],t,r,4,0,0,0,!1,p),a.disable(a.SCISSOR_TEST),Ss();return}if(!(i&&!Oe(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!i&&e.sg>.3&&(n>=3||e.sg>=Ms)&&o){if(!Oe(l?ue:ae[0],s[0],c[0],ae[2],s[2],c[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let u=3;u<=n;u++)if(!Oe(ae[u-1],s[u-1],c[u-1],ae[u],s[u],c[u],1,0,0,0))return}else for(let u=1;u<=n;u++){const d=u===1&&l;if(!Oe(d?ue:u===1&&i?ae[4]:ae[u-1],s[u-1],c[u-1],ae[u],s[u],c[u],1,0,0,0,!1,null,d?e.px0:0,d?e.pb0:0))return}if(e.sg>.3){const u=hm(e),d=i&&n===0?ae[0]:ks(n);if(!Oe(u,s[n],c[n],d,s[n],c[n],2,e.sg,1,0))return;Oe(d,s[n],c[n],u,s[n],c[n],2,e.sg,0,1)}}}function gm(e,t,r,n){const i=e*P,o=Math.round(f[i+5]),l=o===17?0:f[i+32];if(l!==0&&o===6&&(f[i+23]>0||f[t*P+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let s=o===2||o===14||o===15?Math.abs(f[i+7])*3+(o===2&&f[i+20]<=-2.5?14:2):1;const c=(o===0||o===5)&&f[i+21]===0&&f[i+22]===0&&f[i+23]<-.5;o===6?s=Math.max(f[i+23],f[t*P+23],0)+(f[i+23]<=-2.5?14:f[i+23]<-.5?9:2):c&&(s=f[i+23]<=-2.5?14:9),s+=1;const u=Math.min(f[i],f[i]+f[i+2])-s,d=Math.max(f[i],f[i]+f[i+2])+s,p=Math.min(f[i+1],f[i+1]+f[i+3])-s,h=Math.max(f[i+1],f[i+1]+f[i+3])+s;let m=u,g=d,y=p,_=h;if(l!==0){const b=Math.cos(l),T=Math.sin(l),v=f[i+33],w=f[i+34],E=u-v,R=d-v,S=p-w,k=h-w,F=v+b*E-T*S,D=w+T*E+b*S,U=v+b*R-T*S,V=w+T*R+b*S,K=v+b*E-T*k,W=w+T*E+b*k,O=v+b*R-T*k,X=w+T*R+b*k;m=Math.min(F,U,K,O)-1,g=Math.max(F,U,K,O)+1,y=Math.min(D,V,W,X)-1,_=Math.max(D,V,W,X)+1}if(o!==14&&o!==15&&(l===0||f[i+35]>.5)){const b=o===6&&(f[i+23]>0||f[t*P+23]>0)?t*P:i;if(f[b+16]>m&&(m=f[b+16]),f[b+17]>y&&(y=f[b+17]),f[b+18]<g&&(g=f[b+18]),f[b+19]<_&&(_=f[b+19]),(f[b+24]>0||f[b+25]>0||f[b+26]>0||f[b+27]>0)&&(f[b+60]-1>m&&(m=f[b+60]-1),f[b+61]-1>y&&(y=f[b+61]-1),f[b+62]+1<g&&(g=f[b+62]+1),f[b+63]+1<_&&(_=f[b+63]+1)),(f[b+44]>0||f[b+45]>0||f[b+46]>0||f[b+47]>0)&&(f[b+40]-1>m&&(m=f[b+40]-1),f[b+41]-1>y&&(y=f[b+41]-1),f[b+42]+1<g&&(g=f[b+42]+1),f[b+43]+1<_&&(_=f[b+43]+1)),g<=m||_<=y){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=m,r[n+1]=y,r[n+2]=g,r[n+3]=_}const Ps=new Float64Array(4);function xm(e,t,r){return gm(e,t,Ps,0),Ps[2]>r[0]&&Ps[0]<r[2]&&Ps[3]>r[1]&&Ps[1]<r[3]}let qn=0;const Se={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function Gg(){Se.f32=null,Se.gen=-1,Se.n=-1,Se.sc=-1,Se.kind=new Int32Array(0),Se.box=new Float64Array(0),Se.wide=new Int32Array(0),Se.holes=new Int32Array(0),Se.tidAt.clear(),Se.ext.clear()}function tl(e){if(Se.f32===f&&Se.gen===qn&&Se.n===e)return Se;if(Se.kind.length<e){const s=Math.max(e,Se.kind.length+(Se.kind.length>>1),256);Se.kind=new Int32Array(s),Se.box=new Float64Array(s*4),Se.wide=new Int32Array(s),Se.holes=new Int32Array(s)}const t=Se.kind,r=Se.wide,n=Se.holes,i=Se.tidAt;i.clear(),Se.ext.clear(),Se.boxed=!1;let o=0,l=0;for(let s=0;s<e;s++){const c=s*P,u=f[c+20],d=Math.round(f[c+5]);if(t[s]=d,u<0){const p=i.get(u);p?p.push(s):i.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&f[c+23]>0)&&(r[o++]=s),d===9&&(n[l++]=s)}return Se.wideN=o,Se.holesN=l,Se.f32=f,Se.gen=qn,Se.n=e,Se}function jc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&f[n*P+20]!==f[(n-1)*P+20]&&(r=n),gm(n,r,t,n*4);return e.boxed=!0,t}function eo(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function bm(e,t,r,n,i){(e.sc!==n||e.donorOf!==i)&&(e.ext.clear(),e.sc=n,e.donorOf=i);const o=e.ext.get(t);if(o!==void 0)return o;const s=e.tidAt.get(t)[0];let c=s+1;for(;c<r&&f[c*P+20]===t;){const p=e.kind[c];if(p===8||p===14||p===15)break;c++}const u=Zi(s,c,r,i,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function vm(e){const t=f[e*P+20]|0,r=ot();if(t>ze){const n=pt.get(t-ze);if(!n||!(r?n.wgpuView&&!(_e&&_e.pendingMipTex&&_e.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Q!==0){const i=J[Q],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>ur)return!0;if(t>0&&Math.round(f[e*P+5])!==9){const n=He.get(t);if(!n||!(r?n.wgpuView&&!(_e&&_e.pendingMipTex&&_e.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Q!==0){const i=J[Q],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function du(e,t,r,n,i=null){const o=Cn(),l=pa;l[0]=n.px0/o,l[1]=(n.top-(n.pb0+n.h))/o,l[2]=(n.px0+n.w)/o,l[3]=(n.top-n.pb0)/o;const s=tl(t),c=jc(s),u=s.kind,d=s.wide,p=[];let h=!1;for(let v=0;v<32;v++){let w=!1;const E=(v&1)===1;for(let R=E?0:s.wideN-1;E?R<s.wideN:R>=0;R+=E?1:-1){const S=d[R];if(S>=e||!eo(c,S,l))continue;const k=S*P,F=f[k+20];if(F<0){if(p.indexOf(F)>=0)continue;if(p.length>=32)return!1;p.push(F);const D=bm(s,F,t,o,i);D&&(D[0]<l[0]&&(l[0]=D[0],w=!0),D[1]<l[1]&&(l[1]=D[1],w=!0),D[2]>l[2]&&(l[2]=D[2],w=!0),D[3]>l[3]&&(l[3]=D[3],w=!0))}else if(u[S]===8){let D=Math.round(f[k+12]);D<0&&(D=0),S+1+D>e&&(D=e-S-1);for(let U=S+1;U<=S+D;U++){const V=u[U],K=U*P;if(V===7&&f[K+23]<0){const[W,O,X,N]=Ro(f,K);W-X<l[0]&&(l[0]=W-X,w=!0),O-N<l[1]&&(l[1]=O-N,w=!0),W+X>l[2]&&(l[2]=W+X,w=!0),O+N>l[3]&&(l[3]=O+N,w=!0)}else if(V===7||(V===10||V===11||V===18)&&f[K+23]>0){const W=f[K+23]+4;f[K+21]-W<l[0]&&(l[0]=f[K+21]-W,w=!0),f[K+22]-W<l[1]&&(l[1]=f[K+22]-W,w=!0),f[K+21]+W>l[2]&&(l[2]=f[K+21]+W,w=!0),f[K+22]+W>l[3]&&(l[3]=f[K+22]+W,w=!0)}}}else if(u[S]===7&&f[k+23]<0){const[D,U,V,K]=Ro(f,k);D-V<l[0]&&(l[0]=D-V,w=!0),U-K<l[1]&&(l[1]=U-K,w=!0),D+V>l[2]&&(l[2]=D+V,w=!0),U+K>l[3]&&(l[3]=U+K,w=!0)}else{const D=f[k+23]+4,U=f[k+21]-D,V=f[k+22]-D,K=f[k+21]+D,W=f[k+22]+D;U<l[0]&&(l[0]=U,w=!0),V<l[1]&&(l[1]=V,w=!0),K>l[2]&&(l[2]=K,w=!0),W>l[3]&&(l[3]=W,w=!0)}}if(!w){h=!0;break}}if(!h)return!1;Cr.length<e&&(Cr=new Int32Array(Math.max(e,Cr.length*2)));const m=t-r;let g=0,y=!1,_=0,b=0,T=0;for(let v=0;v<e;v++){const w=u[v];if(w===8){let R=Math.round(f[v*P+12]);if(R<0&&(R=0),v+1+R>e&&(R=e-v-1),y||eo(c,v,l))for(let S=v;S<=v+R;S++){if(vm(S))return!1;Cr[_++]=S,T+=P}v+=R;continue}w===14&&(g===0&&(y=eo(c,v,l)),g++);const E=y||eo(c,v,l);if(w===15&&g>0&&--g===0&&(y=!1),!!E){if(vm(v))return!1;Cr[_++]=v,T+=P}}b=zg(b);for(let v=0;v<b;v+=2)T+=(gt[v+1]-gt[v])*P;return ma=T,ha=_,zo=b,!0}function wm(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function zg(e){if(e<=2)return e;let t=!0;for(let i=2;i<e;i+=2)if(gt[i]<=gt[i-1]){t=!1;break}if(t)return e;const r=[];for(let i=0;i<e;i+=2)r.push([gt[i],gt[i+1]]);r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let n=0;for(const[i,o]of r)n>0&&i<=gt[n-1]?o>gt[n-1]&&(gt[n-1]=o):(gt[n++]=i,gt[n++]=o);return n}function ym(e,t,r,n){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const i=e.grab;if(!i||i.contained||t.contained||i.progressive||t.progressive||i.w!==t.w||i.h!==t.h||i.top!==t.top||i.visX!==t.visX||i.visY!==t.visY||i.visW!==t.visW||i.visH!==t.visH||i.k!==t.k||i.dualScale!==t.dualScale||i.dualW!==t.dualW||i.dualWsp!==t.dualWsp||i.n!==t.n||i.through!==t.through||i.sg!==t.sg||i.sp!==t.sp)return null;const o=r*P;if(e.gkind!==f[o+5]||e.gw!==f[o+2]||e.gh!==f[o+3])return null;const l=f[o]-e.gx,s=f[o+1]-e.gy;if(l===0&&s===0||!(n>0))return null;const c=l*n,u=-s*n,d=Math.round(c),p=Math.round(u);if(Math.abs(c-d)>1/256||Math.abs(u-p)>1/256||t.px0-i.px0!==d||t.pb0-i.pb0!==p)return null;const h=1e-4;if(Math.abs(t.gb[0]-(i.gb[0]+l))>h||Math.abs(t.gb[2]-(i.gb[2]+l))>h||Math.abs(t.gb[1]-(i.gb[1]+s))>h||Math.abs(t.gb[3]-(i.gb[3]+s))>h)return null;for(let m=0;m<t.n;m++){const g=m*4;if(Math.abs(t.shape[g]-(i.shape[g]+l))>h||Math.abs(t.shape[g+1]-(i.shape[g+1]+s))>h||t.shape[g+2]!==i.shape[g+2]||t.shape[g+3]!==i.shape[g+3])return null;for(let y=0;y<4;y++)if(t.rad[g+y]!==i.rad[g+y])return null}return[l,s]}function qg(e){const t=Math.round(f[e+5]);if(t===7)return!0;const r=f[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(f[e+21]===0&&f[e+22]===0&&r<-.5&&r>-2.5):!1}function Xg(e,t,r,n,i){if(Math.round(f[e+5])!==0||!(f[e+2]>=0&&f[e+3]>=0&&f[e+6]<=0&&f[e+11]>=1)||f[e+4]!==0||f[e+20]!==0||f[e+21]!==0||f[e+22]!==0||f[e+23]!==0||f[e+32]!==0||f[e+36]!==0||f[e+37]!==0||f[e+38]!==0||f[e+39]!==0||f[e+53]!==0||f[e+55]!==0||f[e+57]!==0||f[e+59]!==0||f[e+24]<0||f[e+25]<0||f[e+26]<0||f[e+27]<0||f[e+44]<0||f[e+45]<0||f[e+46]<0||f[e+47]<0||f[e]>t||f[e+1]>r||f[e]+f[e+2]<n||f[e+1]+f[e+3]<i||f[e+16]>t||f[e+17]>r||f[e+18]<n||f[e+19]<i)return!1;if(f[e+60]!==0||f[e+61]!==0||f[e+62]!==0||f[e+63]!==0||f[e+24]>0||f[e+25]>0||f[e+26]>0||f[e+27]>0){const s=Math.max(f[e+24],f[e+25],f[e+26],f[e+27]),c=s>0?1.75*s+1:0;if(f[e+60]>t-c||f[e+61]>r-c||f[e+62]<n+c||f[e+63]<i+c)return!1}const l=Math.max(f[e+44],f[e+45],f[e+46],f[e+47]);if(l>0){const s=1.75*l+1;if(f[e+40]>t-s||f[e+41]>r-s||f[e+42]<n+s||f[e+43]<i+s)return!1}return!0}function pu(e,t,r,n,i,o,l,s,c,u,d,p){let m=0;if(i>=0)for(let y=0;y<4;y++){const _=f[e+i+y],b=t[r+i+y];if(_!==b)return!1;_<0&&(p=!0),_>m&&(m=_)}const g=m>0?1.75*m+1:0;for(let y=0;y<4;y++){const _=f[e+n+y],b=t[r+n+y],T=y&1?l:o;if(Math.abs(b)>=1e8){if(_!==b)return!1;continue}if(Math.abs(_-(b+T))<=1e-4)continue;if(p||_!==b)return!1;const v=y===0?s:y===1?c:y===2?u:d;if(y<2?!(_<=v-g):!(_>=v+g))return!1}return!0}function $c(e,t,r,n,i,o){const l=Math.fround(n),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,c=Math.fround(s*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+s)*l),h=Math.fround(Math.fround(e[t+3]+s)*l),m=Math.max(0,Math.floor(u-c)),g=Math.max(0,Math.floor(d-c)),y=Math.min(i,Math.ceil(u+p)),_=Math.min(o,Math.ceil(d+h));return[m,g,y,_]}function Em(e,t,r,n,i,o,l,s,c,u){const p=Math.min(o.px0/s,l.px0/s,pa[0],pa[0]-n),h=Math.min((o.top-o.pb0-o.h)/s,(l.top-l.pb0-l.h)/s,pa[1],pa[1]-i),m=Math.max((o.px0+o.w)/s,(l.px0+l.w)/s,pa[2],pa[2]-n),g=Math.max((o.top-o.pb0)/s,(l.top-l.pb0)/s,pa[3],pa[3]-i),y=o.px0-l.px0,_=l.pb0-o.pb0;let b=0,T=0;for(let v=0;v<ha;v++){const w=Cr[v]*P,E=f[w+20];if(t&&t[v]&&(!(E<0)||E===f[r*P+20]||xn.get(E)!==t[v]))return!1;let R=!0;for(let O=0;O<P;O++)if(!(O===20&&t&&t[v])&&e[T+O]!==f[w+O]){R=!1;break}const S=Math.round(f[w+5]);if(S===15&&b>0&&b--,R){if(b>0||!Xg(w,p,h,m,g))return!1;T+=P;continue}if(S===17)return!1;if(S===14){const O=$c(f,w,Math.abs(f[w+7]),s,c,u),X=$c(e,T,Math.abs(e[T+7]),s,c,u);if(O[0]-X[0]!==y||O[2]-X[2]!==y||O[1]-X[1]!==_||O[3]-X[3]!==_)return!1}const F=f[w+32]!==0&&f[w+35]<=.5||b>0||S===14,D=qg(w),U=f[w+60]!==0||f[w+61]!==0||f[w+62]!==0||f[w+63]!==0,V=e[T+60]!==0||e[T+61]!==0||e[T+62]!==0||e[T+63]!==0,K=f[w+44]!==0||f[w+45]!==0||f[w+46]!==0||f[w+47]!==0,W=e[T+44]!==0||e[T+45]!==0||e[T+46]!==0||e[T+47]!==0;if(U!==V||K!==W)return!1;for(let O=0;O<P;O++){if(O===20&&t&&t[v])continue;const X=e[T+O],N=f[w+O];if(O===0){if(Math.abs(N-(X+n))>1e-4)return!1}else if(O===1){if(Math.abs(N-(X+i))>1e-4)return!1}else if(O===16){if(!pu(w,e,T,16,-1,n,i,p,h,m,g,F))return!1}else{if(O===17||O===18||O===19)continue;if(O===40)if(K){if(!pu(w,e,T,40,44,n,i,p,h,m,g,F))return!1}else for(let G=0;G<4;G++){const j=G&1?i:n;if(f[w+40+G]!==e[T+40+G]&&Math.abs(f[w+40+G]-(e[T+40+G]+j))>1e-4)return!1}else{if(O===41||O===42||O===43)continue;if(O===60){if(U&&!pu(w,e,T,60,24,n,i,p,h,m,g,F))return!1}else{if(O===61||O===62||O===63)continue;if(O===33||O===34){const G=O===33?n:i;if(f[w+32]!==0){if(Math.abs(N-(X+G))>1e-4)return!1}else if(N!==X&&Math.abs(N-(X+G))>1e-4)return!1}else if(O===52||O===54||O===56||O===58){const G=O===56||O===58?n:i;if(f[w+O+1]!==0||e[T+O+1]!==0){if(Math.abs(N-(X+G))>1e-4)return!1}else if(N!==X)return!1}else if(D&&O===21){if(Math.abs(N-(X+n))>1e-4)return!1}else if(D&&O===22){if(Math.abs(N-(X+i))>1e-4)return!1}else if(N!==X)return!1}}}}S===14&&b++,T+=P}for(let v=0;v<zo;v+=2){const w=gt[v]*P,E=gt[v+1]*P;for(let R=w;R<E;R++)if(e[T++]!==f[R])return!1}return!0}function Tm(e,t,r){const n=Xe?1:0;for(let i=0;i<Ar;i++){const o=ut[i];if(!o.valid||o.gamutP3!==n||o.underN!==ma||o.picked!==ha)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!(!l||!wm(o.grab,e))&&Rm(o.under,o.refs,r))return o}for(let i=0;i<Ar;i++){const o=ut[i];if(!o.valid||o.gamutP3!==n||o.underN!==ma||o.picked!==ha)continue;let l=!0;for(let c=0;c<6;c++)if(o.key[c]!==t[c]){l=!1;break}if(!l)continue;const s=ym(o,e,r,t[2]);if(s&&Em(o.under,o.refs,r,s[0],s[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function Rm(e,t,r){let n=0;for(let i=0;i<ha;i++){const o=Cr[i]*P,l=f[o+20];if(t&&t[i]){if(!(l<0)||l===f[r*P+20]||xn.get(l)!==t[i])return!1;for(let s=0;s<P;s++)if(s!==20&&e[n+s]!==f[o+s])return!1}else for(let s=0;s<P;s++)if(e[n+s]!==f[o+s])return!1;n+=P}for(let i=0;i<zo;i+=2){const o=gt[i]*P,l=gt[i+1]*P;for(let s=o;s<l;s++)if(e[n++]!==f[s])return!1}return!0}const Am=16;let pi=new Int32Array(0);const Cs=new Set,Qc=new Set,to=new Set,Us=new Map,rl=new Map;function mu(e,t){return e.px0+e.w+t<=Z[0]||e.px0>=Z[0]+Z[2]+t||e.pb0+e.h+t<=Z[1]||e.pb0>=Z[1]+Z[3]+t}let Jc=0,nl=!1,Zc=-1;function hu(e,t,r,n){if(Cs.clear(),Jc=0,e<=0)return 0;pi.length<e&&(pi=new Int32Array(e)),pi.fill(0,0,e);const i=new Map;let o=!1;for(let h=0;h<e;){const m=h*P,g=Math.round(f[m+5]);if(g===8){let _=Math.round(f[m+12]);_<0&&(_=0),h+1+_>e&&(_=e-h-1),h+=1+_;continue}const y=f[m+20]|0;y<0&&(i.set(y,(i.get(y)||0)+1),g===5&&f[m+22]<-.5&&(o=!0)),h++}if(!o)return 0;const l=[];let s=-1,c=0,u=0,d=0;const p=1/(n>0?n:1);for(let h=0;h<e;){const m=h*P,g=Math.round(f[m+5]);if(g===8){let _=Math.round(f[m+12]);_<0&&(_=0),h+1+_>e&&(_=e-h-1),h+=1+_;continue}const y=f[m+20]|0;if(y<0&&g===5&&f[m+22]<-.5&&l.length<Am&&f[m+11]<=.001&&f[m+15]>=.999&&Math.abs(f[m+6]-1)<=.001&&f[m+12]===0&&f[m+13]===0&&f[m+14]===0&&f[m+32]===0&&f[m+24]===0&&f[m+25]===0&&f[m+26]===0&&f[m+27]===0&&f[m+44]===0&&f[m+45]===0&&f[m+46]===0&&f[m+47]===0&&f[m+4]===0&&f[m+36]===0&&f[m+37]===0&&f[m+38]===0&&f[m+39]===0){const _=Math.max(f[m],f[m+16]),b=Math.max(f[m+1],f[m+17]),T=Math.min(f[m]+f[m+2],f[m+18]),v=Math.min(f[m+1]+f[m+3],f[m+19]);T>_&&v>b&&i.get(y)===1&&(l.push({idx:h,tid:y,vx0:_,vy0:b,vx1:T,vy1:v}),Cs.add(y))}if((g===5||g===6)&&y<0){let _=0;if(g===6){const b=f[m+7]<0?0:Math.abs(f[m+7]),v=f[m+7]>=-.001&&f[m+7]<=.1&&f[m+11]<.12&&f[m+11]>.01&&b<.1?1.2:b,w=Math.abs(f[m+7])<.01&&f[m+11]>.005&&f[m+11]<.31?2.2:1;_=3*v+f[m+21]*w*(1+Math.abs(f[m+22]))+Math.max(f[m+23],0)+2}y!==u?(s=h,c=g,u=y,d=_):g===6&&_>d&&(d=_)}else if((g===2||g===7||g===10||g===11||g===18)&&f[m+23]<0&&f[m+32]===0&&c===6&&l.length>0){const _=Math.max(f[m],0),b=Math.max(f[m+1],0),T=Math.min(f[m]+f[m+2],t),v=Math.min(f[m+1]+f[m+3],r);if(T>_&&v>b){let w,E,R,S;g===2||g===7?[w,E,R,S]=Ro(f,m):g===10?(w=f[m]+f[m+2]*.5,E=f[m+1]+f[m+3]*.5,R=S=Math.max(-f[m+23]*.5,1)):(w=f[m]+f[m+2]*.5+f[m+6],E=f[m+1]+f[m+3]*.5+f[m+7],R=S=Math.max(-f[m+23]*.5,1));const k=[Math.max(w-.76*R-p,0),Math.max(E-.6*S-p,0),Math.min(w+.76*R+p,t),Math.min(E+.6*S+p,r)];if(k[2]>k[0]&&k[3]>k[1]){const F=Math.min(_,k[0]),D=Math.min(b,k[1]),U=Math.max(T,k[2]),V=Math.max(v,k[3]),K=[k[0]-d,k[1]-d,k[2]+d,k[3]+d];for(let W=l.length-1;W>=0;W--){const O=l[W];if(!(O.idx>=s)&&O.vx0<=F&&O.vy0<=D&&O.vx1>=U&&O.vy1>=V){let X=!1,N=O.idx+1,G=0,j=!1;for(let Y=O.idx+1;Y<s;){const re=Y*P,pe=Math.round(f[re+5]);if(pe===12){j=!1,Y++;continue}if(pe===8){let le=Math.round(f[re+12]);if(le<0&&(le=0),Y+1+le>e&&(le=e-Y-1),f[re+32]!==0){X=!0;break}const Ae=Math.max(f[re+7],0)*3+Math.max(f[re+14],0)+4;let ie=f[re],de=f[re+1],me=f[re]+f[re+2],Ie=f[re+1]+f[re+3];for(let ht=Y+1;ht<Y+1+le;ht++){const Le=ht*P;Math.round(f[Le+5])===12||f[Le+2]<=0||f[Le+3]<=0||(f[Le]<ie&&(ie=f[Le]),f[Le+1]<de&&(de=f[Le+1]),f[Le]+f[Le+2]>me&&(me=f[Le]+f[Le+2]),f[Le+1]+f[Le+3]>Ie&&(Ie=f[Le+1]+f[Le+3]))}if(me+Ae>K[0]&&ie-Ae<K[2]&&Ie+Ae>K[1]&&de-Ae<K[3]){X=!0;break}j=!1,Y+=1+le;continue}if(pe===9){if(xm(Y,Y,K)){X=!0;break}j=!1,Y++;continue}const oe=f[re+20];if(oe<0?(!j||oe!==G)&&(N=Y,G=oe,j=!0):(N=Y,j=!1),xm(Y,N,K)){X=!0;break}Y++}X||(pi[h]=O.tid,Jc++);break}}}}}h++}return Jc}function Wg(e,t){const r=hm(e);let n=-1,i=-1,o=-1,l=-1,s=-1,c=-1;for(let p=0;p<Ar;p++){if(Qc.has(p)||to.has(ut[p]))continue;const h=ut[p];if((c<0||h.used<ut[c].used)&&(c=p),h.used>t)continue;const m=h.bt!==null,g=m&&h.bw===r.w&&h.bh===r.h&&h.bf===r.format;h.valid?g&&(o<0||h.used<ut[o].used)&&(o=p):g?n<0&&(n=p):m?l<0&&(l=p):i<0&&(i=p),(s<0||h.used<ut[s].used)&&(s=p)}const u=n>=0?n:i>=0?i:o>=0?o:l>=0?l:s>=0?s:c,d=ut[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,h=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=h}else{d.bt&&(a.deleteFramebuffer(d.bfb),a.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=_n(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function Kg(e,t){t.used=++Go,t.lastFrame=Es+1,Bg(e,t.bt,t.bw,t.bh)}const xn=new Map;function Ns(e,t){const r=f[e*P+20],n=t&&t.valid?t.key:null;xn.has(r)?xn.get(r)!==n&&xn.set(r,null):xn.set(r,n)}function Hg(e,t,r,n){(!e.under||e.under.length<ma||e.under.length>Math.max(ma*4,P*64))&&(e.under=new Float32Array(Math.max(ma,P)));const i=e.under;let o=null,l=0;for(let c=0;c<ha;c++){const u=Cr[c]*P,d=f[u+20];if(d<0){const p=xn.get(d);if(!p||d===f[n*P+20])return;(o??=[])[c]=p}for(let p=0;p<P;p++)i[l+p]=f[u+p];l+=P}for(let c=0;c<zo;c+=2){const u=gt[c]*P,d=gt[c+1]*P;i.set(f.subarray(u,d),l),l+=d-u}e.underN=ma,e.picked=ha,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=n*P;e.gx=f[s],e.gy=f[s+1],e.gw=f[s+2],e.gh=f[s+3],e.gkind=f[s+5],e.key=r,e.refs=o,e.gamutP3=Xe?1:0,e.valid=!0}function Vg(e,t,r,n,i,o,l,s,c=null){Zc=-1;const u=Zi(e,t,r,c);if(!u)return Ns(e,null),!1;const d=[sn(),cn(),Cn(),i,o,l];let p=Ke===ue?.fb?Us.get(e):null,h=p||du(e,r,n,u,c);!p&&h&&(p=Tm(u,d,e));let m=!1;if(!p){m=!0,Og(u),p=Wg(u,s);const T=!Ne||u.px0>=Z[0]&&u.px0+u.w<=Z[0]+Z[2]&&u.pb0>=Z[1]&&u.pb0+u.h<=Z[1]+Z[3];h&&!jt&&T&&(Hg(p,u,d,e),p.valid||(h=!1))}Ns(e,p),Zc=ut.indexOf(p),Kg(u,p);const g=m&&(h||!Ko),y=tm(e,r,u,g,rt,Xo,Nr,m&&!g,p.valid?p.key:null),_=y.length>0;_&&Rg(y,Xo);const b=vg(e,t,r,g,Xo,Nr,c);return eu(),m||_||b?Xn():(a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),bt++),!0}function Xn(){a.bindFramebuffer(a.FRAMEBUFFER,Ke);const e=Ic();a.viewport(0,0-e,sn(),cn()),Ne?(a.enable(a.SCISSOR_TEST),a.scissor(Z[0],Z[1]-e,Z[2],Z[3])):a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),a.bindVertexArray(ra),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,tn||we),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,tr),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,ga[Hi]||we),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]||we),bt++,it=null}const al=4096,Mm=16384,km=2,Yg=8,Sm=140,wa=new Int32Array(Sm*5),Gt=new Int32Array(Sm*5),Gr={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},zr={x0:0,y0:0,x1:0,y1:0},Et=new Float32Array(4),Wn=[0,0],qr=new Int32Array(11),Xr=new Int32Array(11),Wr=new Int32Array(11),Kr=new Int32Array(11);function Fm(e,t,r,n){const i=e.x0+r,o=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<o||t>s||l<=i)return!1;const c=t<(e.y0+e.y1)*.5,u=c?e.r0:e.r3,d=c?e.r1:e.r2,p=c?t-o:s-t;let h=0,m=0;const g=u-r;if(g>0&&p<g){const T=g-p;h=g-Math.sqrt(Math.max(g*g-T*T,0))}const y=d-r;if(y>0&&p<y){const T=y-p;m=y-Math.sqrt(Math.max(y*y-T*T,0))}const _=i+h,b=l-m;return Wn[n]=_,Wn[n+1]=b,_<b}function jg(e,t,r,n){const i=Fm(e,t,n,0),o=Wn[0],l=Wn[1],s=Fm(e,r,n,0),c=Wn[0],u=Wn[1],d=Math.max(o,c),p=Math.min(l,u);return Wn[0]=d,Wn[1]=p,i&&s&&d<p}function _u(e,t,r,n,i){const o=f[e+2]*.5,l=f[e+3]*.5,s=Math.min(o,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=f[e+36+u];if(d<0){Et[u]=Math.min(-d,s)*n;continue}const p=Math.min(d,s);if(p<=0){Et[u]=0;continue}if(s-p<.25*p)return!1;Et[u]=Math.min(p*1.25,s)*n}const c=r*n;return i.x0=f[e]*n+c,i.y0=(f[e+1]-t)*n+c,i.x1=(f[e]+f[e+2])*n-c,i.y1=(f[e+1]-t+f[e+3])*n-c,i.r0=Math.max(Et[0]-c,0),i.r1=Math.max(Et[1]-c,0),i.r2=Math.max(Et[2]-c,0),i.r3=Math.max(Et[3]-c,0),i.x0<i.x1&&i.y0<i.y1}function $g(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&f[e+r]!==f[t+r])return!1;return!0}function Dm(e,t,r,n,i,o,l){const s=t===2?f[e+7]*3+2:1;let c=Math.floor((f[e]-s)*r),u=Math.floor((f[e+1]-s)*r),d=Math.ceil((f[e]+f[e+2]+s)*r),p=Math.ceil((f[e+1]+f[e+3]+s)*r);f[e+35]<.5&&(c=Math.max(c,Math.floor(Math.max(f[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(f[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(f[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(f[e+19]*r,1e8))),(f[e+24]>0||f[e+25]>0||f[e+26]>0||f[e+27]>0)&&(c=Math.max(c,Math.floor(Math.max(f[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(f[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(f[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(f[e+63]*r,1e8))+1))),zr.x0=Math.max(c,n),zr.y0=Math.max(u,i),zr.x1=Math.min(d,o),zr.y1=Math.min(p,l)}function Qg(e,t,r,n,i,o,l,s){for(let G=0;G<4;G++)if(f[e+24+G]>0||f[e+44+G]!==0)return-1;if(f[e+53]!==0||f[e+55]!==0||f[e+57]!==0||f[e+59]!==0||f[e+35]>.5)return-1;Dm(e,0,t,r,n,i,o);const c=f[e+2]*.5,u=f[e+3]*.5,d=Math.min(c,u);for(let G=0;G<4;G++){const j=f[e+36+G];if(j<0){Et[G]=Math.min(-j,d)*t;continue}const Y=Math.min(j,d);if(Y<=0){Et[G]=0;continue}if(d-Y<.25*Y)return-1;Et[G]=Math.min(Y*1.25,d)*t}const p=km,h=f[e]*t,m=f[e+1]*t,g=(f[e]+f[e+2])*t,y=(f[e+1]+f[e+3])*t,_=Math.max(Math.ceil(f[e+16]*t)+1,r),b=Math.max(Math.ceil(f[e+17]*t)+1,n),T=Math.min(Math.floor(f[e+18]*t)-1,i),v=Math.min(Math.floor(f[e+19]*t)-1,o),w=zr.x0,E=zr.x1,R=zr.y0,S=zr.y1;let k=Math.ceil(h+p),F=Math.floor(g-p),D=Math.ceil(m+p),U=Math.floor(y-p);if(k<_&&(k=_),F>T&&(F=T),D<b&&(D=b),U>v&&(U=v),k<w||D<R||F>E||U>S||k>=F||D>=U)return-1;let V=Math.ceil(h+Math.max(Et[0],Et[3])),K=Math.floor(g-Math.max(Et[1],Et[2])),W=Math.ceil(m+Math.max(Et[0],Et[1])),O=Math.floor(y-Math.max(Et[3],Et[2]));if(V<k&&(V=k),K>F&&(K=F),W<D&&(W=D),O>U&&(O=U),V>K){const G=(V+K)/2|0;V=K=G<k?k:G>F?F:G}if(W>O){const G=(W+O)/2|0;W=O=G<D?D:G>U?U:G}qr[0]=V,Xr[0]=D,Wr[0]=K,Kr[0]=W,qr[1]=k,Xr[1]=W,Wr[1]=F,Kr[1]=O,qr[2]=V,Xr[2]=O,Wr[2]=K,Kr[2]=U,qr[3]=w,Xr[3]=R,Wr[3]=E,Kr[3]=D,qr[4]=w,Xr[4]=D,Wr[4]=V,Kr[4]=W,qr[5]=K,Xr[5]=D,Wr[5]=E,Kr[5]=W,qr[6]=w,Xr[6]=W,Wr[6]=k,Kr[6]=O,qr[7]=F,Xr[7]=W,Wr[7]=E,Kr[7]=O,qr[8]=w,Xr[8]=O,Wr[8]=V,Kr[8]=U,qr[9]=K,Xr[9]=O,Wr[9]=E,Kr[9]=U,qr[10]=w,Xr[10]=U,Wr[10]=E,Kr[10]=S;let X=0,N=0;for(let G=0;G<11;G++){const j=qr[G],Y=Xr[G],re=Wr[G],pe=Kr[G];if(re<=j||pe<=Y)continue;const oe=N*5;l[oe]=j,l[oe+1]=Y,l[oe+2]=re,l[oe+3]=pe,l[oe+4]=G<3?1:0,G<3&&(X+=(re-j)*(pe-Y)),N++}return X<s||X<N*Mm?-1:N}function Jg(e){const t=Math.round(f[e*P+5]);return t===0||t===2}let ef=!0,Is=!0;function Lm(e,t,r,n,i,o,l,s,c){if(!ef)return-1;const u=e*P,d=Math.round(f[u+5]);if(f[u+32]!==0||f[u+20]!==0||f[u+23]<0)return-1;if(d===2){if(f[u+12]<-.5)return-1;if(f[u+12]>.5){if(!_u(u,f[u+13],0,r,Gr))return-1}else{if(e+1>=t)return-1;const j=u+P;if(Math.round(f[j+5])!==0||f[j+20]!==0||f[j+11]!==1||f[j+22]>0||f[j+6]>0&&f[j+15]!==1||!$g(u,j))return-1;for(let Y=0;Y<4;Y++)if(f[j+24+Y]>0||f[j+44+Y]>0)return-1;if(f[j+53]!==0||f[j+55]!==0||f[j+57]!==0||f[j+59]!==0||!_u(j,0,0,r,Gr))return-1}}else if(d===0){if(f[u+22]>0)return-1;if(f[u+11]>0&&f[u+6]<=0)return Math.abs(f[u+2])*Math.abs(f[u+3])*r*r<Mm?-1:Qg(u,r,n,i,o,l,s,c);if(f[u+11]!==0||f[u+6]<=0||!_u(u,0,f[u+6],r,Gr))return-1}else return-1;Dm(u,d,r,n,i,o,l);const p=zr.x0,h=zr.y0,m=zr.x1,g=zr.y1,y=m>p&&g>h?(m-p)*(g-h):0;if(y<=al)return-1;const _=km,b=h,T=g;let v=Math.ceil(Gr.y0+_),w=Math.floor(Gr.y1-_);const E=Math.max(Gr.r0,Gr.r1),R=Math.max(Gr.r2,Gr.r3),S=Math.max(p,Math.ceil(Gr.x0+_)),k=Math.max(h,v),F=Math.min(m,Math.floor(Gr.x1-_)),D=Math.min(g,w);if((F>S&&D>k?(F-S)*(D-k):0)<=2*al)return-1;let V=v+Math.ceil(E),K=w-Math.ceil(R);V>K&&(V=K=(V+K)/2|0);const W=j=>j<b?b:j>T?T:j;v=W(v),w=W(w),V=W(V),K=W(K);let O=y+al,X=-1,N=-1;const G=Math.max(V-v,w-K);for(let j=1;j<=32&&(j===1||(G/j|0)>=Yg);j*=2){let Y=0,re=0;for(let pe=0;pe<2*j+3;pe++){let oe,le;if(v>=w){if(pe>0)break;oe=b,le=T}else if(pe===0)oe=b,le=v;else if(pe<=j)oe=v+((V-v)*(pe-1)/j|0),le=v+((V-v)*pe/j|0);else if(pe===j+1)oe=V,le=K;else if(pe<=2*j+1){const de=pe-j-2;oe=K+((w-K)*de/j|0),le=K+((w-K)*(de+1)/j|0)}else oe=w,le=T;if(oe>=le)continue;let Ae=0,ie=0;if(oe>=v&&le<=w&&jg(Gr,oe,le,_)&&(Ae=Math.max(p,Math.ceil(Wn[0])),ie=Math.min(m,Math.floor(Wn[1]))),Ae>=ie){if(m>p){const de=Y*5;Gt[de]=p,Gt[de+1]=oe,Gt[de+2]=m,Gt[de+3]=le,Gt[de+4]=0,Y++,re+=(m-p)*(le-oe)+al}}else{if(Ae>p){const de=Y*5;Gt[de]=p,Gt[de+1]=oe,Gt[de+2]=Ae,Gt[de+3]=le,Gt[de+4]=0,Y++,re+=(Ae-p)*(le-oe)+al}if(m>ie){const de=Y*5;Gt[de]=ie,Gt[de+1]=oe,Gt[de+2]=m,Gt[de+3]=le,Gt[de+4]=0,Y++,re+=(m-ie)*(le-oe)+al}}}if(re<O&&(O=re,N=Y,s.set(Gt.subarray(0,Y*5),0)),X>=0&&re>=X)break;X=re}return N}function ya(e,t){Vp(e),a.drawArraysInstanced(a.TRIANGLES,0,6,t)}function Bs(e){if(!Is)return!1;const t=e*P;return Math.round(f[t+5])===0&&f[t+6]<=0&&f[t+20]===0&&f[t+21]===0&&f[t+22]===0&&f[t+23]===0&&f[t+24]<=0&&f[t+25]<=0&&f[t+26]<=0&&f[t+27]<=0&&f[t+32]===0&&f[t+4]>=0&&f[t+36]===0&&f[t+37]===0&&f[t+38]===0&&f[t+39]===0&&f[t+44]===0&&f[t+45]===0&&f[t+46]===0&&f[t+47]===0&&f[t+53]===0&&f[t+55]===0&&f[t+57]===0&&f[t+59]===0}function gu(e,t,r,n,i,o){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(f[l+5])===0&&f[l+2]>0&&f[l+3]>0&&f[l+4]===0&&f[l+6]<=0&&f[l+20]===0&&f[l+21]===0&&f[l+22]===0&&f[l+23]===0&&f[l+24]<=0&&f[l+25]<=0&&f[l+26]<=0&&f[l+27]<=0&&f[l+32]===0&&f[l+36]===0&&f[l+37]===0&&f[l+38]===0&&f[l+39]===0&&f[l+44]===0&&f[l+45]===0&&f[l+46]===0&&f[l+47]===0&&f[l+53]===0&&f[l+55]===0&&f[l+57]===0&&f[l+59]===0&&f[l]<=0&&f[l+1]<=0&&f[l]+f[l+2]>=t&&f[l+1]+f[l+3]>=r&&f[l+16]<=0&&f[l+17]<=0&&f[l+18]>=t&&f[l+19]>=r&&Math.abs(f[l+11]-1)<=1e-6&&Math.abs(f[l+8]-n)<=1e-6&&Math.abs(f[l+9]-i)<=1e-6&&Math.abs(f[l+10]-o)<=1e-6}function Zg(e,t,r){const n=sn(),i=cn(),o=Cn(),l=Ic(),s=Ne?Z[0]:0,c=Ne?i-(Z[1]+Z[3]):0,u=Ne?Z[0]+Z[2]:n,d=Ne?i-Z[1]:i,p=Pe&&Q===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let h=e;for(let m=e;m<t;m++){if(!Jg(m))continue;if(p){const T=m*P;if(Math.round(f[T+5])===0&&f[T+11]>0&&f[T+6]<=0&&(f[T+2]*f[T+3]*o*o<p||f[T+36]===0&&f[T+37]===0&&f[T+38]===0&&f[T+39]===0||f[T+22]!==0||f[T+23]!==0))continue}const g=Lm(m,r,o,s,c,u,d,wa,p);if(g<0)continue;m>h&&ya(h,m-h),a.enable(a.SCISSOR_TEST);let y=!1;const _=n/o,b=i/o;for(let T=0;T<g;T++){const v=T*5,w=!!(wa[v+4]&&wp());(T===0||w!==y)&&(Yt(w?Ya:it),w&&(Fs!==_||Ds!==b)&&(a.uniform2f(Jl,_,b),Fs=_,Ds=b),y=w),a.scissor(wa[v],i-wa[v+3]-l,wa[v+2]-wa[v],wa[v+3]-wa[v+1]),ya(m,1)}y&&Yt(it),Ne?a.scissor(Z[0],Z[1]-l,Z[2],Z[3]):a.disable(a.SCISSOR_TEST),h=m+1}t>h&&ya(h,t-h)}const ze=12582912,Pm=1048576,Cm=1572863,pt=new Map;let ro=new Float32Array(P*256);const bn=new Map;let Os=null,il=null;const xu=new Float32Array(64),bu=new Float32Array(4);function no(e){return e>ze?pt.get(e-ze):e>_l?ge.get(e-_l):e>ur?zt.get(e-ur):e?He.get(e):null}function Um(e,t){for(let r=0;r<t;r++){const n=r*P,i=Math.round(e[n+5]);(e[n+20]|0)>ze&&(i===4||i===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}x.layerSupported=()=>te==="webgpu"?ot()?1:0:Qr()?1:0,x.layerRender=(e,t,r,n,i,o)=>{_h(i,o)&&(i=yn,o=Vr);const l=Or;return Re(0,()=>{const s=Or,c=l!==s;c&&(Or=l,ot()||bt++);try{if(ot())return dv(e,t,r,n,i,o);if(!a||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=pt.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&a.deleteFramebuffer(u.fb),u.tex&&a.deleteTexture(u.tex));const S=a.createTexture();a.bindTexture(a.TEXTURE_2D,S),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const k=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,S,0),!S||!k||a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return k&&a.deleteFramebuffer(k),S&&a.deleteTexture(S),pt.delete(e),a.bindFramebuffer(a.FRAMEBUFFER,null),0;u={tex:S,fb:k,w:t,h:r,isF16:!1},pt.set(e,u)}const d=o*P;if(ro.length<d+P&&(ro=new Float32Array(d*2+P)),d>0){if(typeof i.subarray=="function")ro.set(i.subarray(0,d),0);else for(let S=0;S<d;S++)ro[S]=i[S];Um(ro,o)}ro.fill(0,d,d+P),qn++;const p=f,h=Ke,m=kr,g=Sr,y=Pn,_=Ne,b=Z[0],T=Z[1],v=Z[2],w=Z[3],E=jt,R=sr;try{f=ro,Ke=u.fb;const S=R>=0&&e>=Pm&&e<=Cm&&Math.abs(n-y)<.001&&t===m&&r===g;sr=S?0:-1,S&&Z0(o,Nr),Dt=-1,Tf(o),Rf(o,0,0,0,!1,0,t,r,n)}finally{Pe?.turn?.pend.done&&!Pe.fence&&Vt(Pe),f=p,ln=-1,ei=0,Ke=h,sr=R,Dt=-1,kr=m,Sr=g,Pn=y,Ne=_,Z[0]=b,Z[1]=T,Z[2]=v,Z[3]=w,jt=E,bt++,a.bindFramebuffer(a.FRAMEBUFFER,null)}return u.gamutP3=Xe?1:0,Oa(ze+e),Yi(ze+e),st=!1,1}finally{c&&(Or=s,ot()||bt++)}})||0},x.layerDestroy=e=>{Re(0,()=>{const t=pt.get(e);t&&(pt.delete(e),t.wgpuTex&&lc(t.wgpuTex),a&&(t.fb&&a.deleteFramebuffer(t.fb),t.tex&&a.deleteTexture(t.tex)),Oa(ze+e),Yi(ze+e),st=!1,lu(!0))})},x.layerReadRgba=(e,t)=>Re(0,()=>{if(te==="webgpu"||!a||(e|0)<=0||!t||!t.byteLength)return 0;const r=pt.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,i=r.h|0,o=n*4,l=o*i;if(l<=0||t.byteLength<l)return 0;const s=a.getParameter(a.READ_FRAMEBUFFER_BINDING),c=a.getParameter(a.PACK_ALIGNMENT);try{if(ka(a),a.bindFramebuffer(a.READ_FRAMEBUFFER,r.fb),a.getError()!==a.NO_ERROR)return 0;if(a.pixelStorei(a.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.FLOAT,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o,h=d*o;for(let m=0;m<o;m++){const g=u[p+m];t[h+m]=g>0?g>=1?255:Math.round(g*255):0}}}else{const u=new Uint8Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.UNSIGNED_BYTE,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{a.pixelStorei(a.PACK_ALIGNMENT,c||4),a.bindFramebuffer(a.READ_FRAMEBUFFER,s)}})||0,x.layerUploadRgba=(e,t,r,n)=>Re(0,()=>{if(te==="webgpu")return _e&&_e.backend&&_e.backend.layerUploadRgba&&_e.backend.layerUploadRgba(e|0,t|0,r|0,n)?1:0;const i=t|0,o=r|0;if(!a||(e|0)<=0||i<=0||o<=0||i>16384||o>16384||!n)return 0;const l=i*4,s=l*o;if(n.byteLength<s)return 0;let c=pt.get(e|0);if(c&&c.isF16)return 0;const u=!!(c&&c.tex&&c.fb&&c.w===i&&c.h===o);if(!u){const F=a.getParameter(a.MAX_TEXTURE_SIZE)|0;if(F<=0||i>F||o>F)return 0}const d=new Uint8Array(s);for(let F=0;F<o;F++){const D=(o-1-F)*l;d.set(n.subarray(D,D+l),F*l)}const p=a.getParameter(a.ACTIVE_TEXTURE),h=a.getParameter(a.DRAW_FRAMEBUFFER_BINDING),m=a.getParameter(a.PIXEL_UNPACK_BUFFER_BINDING),g=a.getParameter(a.UNPACK_ALIGNMENT),y=a.getParameter(a.UNPACK_FLIP_Y_WEBGL),_=a.getParameter(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL),b=a.getParameter(a.UNPACK_ROW_LENGTH),T=a.getParameter(a.UNPACK_SKIP_ROWS),v=a.getParameter(a.UNPACK_SKIP_PIXELS);a.activeTexture(a.TEXTURE0);const w=a.getParameter(a.TEXTURE_BINDING_2D);let E=!0,R=null,S=null;try{if(!u)for(;a.getError()!==a.NO_ERROR;);if(a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),u?(a.bindTexture(a.TEXTURE_2D,c.tex),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),c.mipmaps&&a.generateMipmap(a.TEXTURE_2D)):(R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,i,o),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),S=a.createFramebuffer(),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,S),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0),E=!!R&&!!S&&a.checkFramebufferStatus(a.DRAW_FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!u&&a.getError()!==a.NO_ERROR)for(E=!1;a.getError()!==a.NO_ERROR;);}catch{E=!1}finally{a.pixelStorei(a.UNPACK_ALIGNMENT,g||4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!!y),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!_),a.pixelStorei(a.UNPACK_ROW_LENGTH,b|0),a.pixelStorei(a.UNPACK_SKIP_ROWS,T|0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,v|0),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,m),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,h)}let k=w;return u||(E?(c&&(k===c.tex&&(k=null),c.fb&&a.deleteFramebuffer(c.fb),c.tex&&a.deleteTexture(c.tex)),c={tex:R,fb:S,w:i,h:o,isF16:!1,f16Oom:!1},pt.set(e|0,c)):(S&&a.deleteFramebuffer(S),R&&a.deleteTexture(R))),a.bindTexture(a.TEXTURE_2D,k),a.activeTexture(p),E?(c.gamutP3=Xe?1:0,Oa(ze+(e|0)),Yi(ze+(e|0)),st=!1,1):0})||0;const fr=new Map;let ex=1;function tf(e,t=!1){if(!fr.size)return;const r=[...fr.entries()];fr.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||H||!xe)return;const i=()=>{for(let o=0;o<n.length&&!(H||!xe);o++)xe(ms,n[o],-1);H||x.requestFrame()};t?queueMicrotask(i):i()}x.layerReadStart=e=>{const t=e|0;if(t<=0||H)return 0;const r=pt.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,i=r.h|0,o=ex++;if(ot()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Rt,cancelled:!1,notified:!1,data:null,w:n,h:i};return fr.set(o,u),$_(t).then(d=>{if(!(u.cancelled||u.notified||H||fr.get(o)!==u)){if(u.deviceGen!==Rt||!d||!d.px){fr.delete(o),u.notified=!0,xe&&xe(ms,o,-1),x.requestFrame();return}u.data=d.px,u.notified=!0,xe&&xe(ms,o,d.px.byteLength),x.requestFrame()}},()=>{u.cancelled||u.notified||H||fr.get(o)!==u||(fr.delete(o),u.notified=!0,xe&&xe(ms,o,-1),x.requestFrame())}),o}const l=new Uint8Array(n*i*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const c={layerId:t,layerGen:0,deviceGen:Rt,cancelled:!1,notified:!1,data:l,w:n,h:i};return fr.set(o,c),queueMicrotask(()=>{c.cancelled||c.notified||H||fr.get(o)!==c||(c.notified=!0,xe&&xe(ms,o,l.byteLength),x.requestFrame())}),o},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=fr.get(r);if(!n||n.cancelled||!n.data)return 0;const i=n.data.byteLength;return t.byteLength<i?0:(t.set(n.data),n.data=null,fr.delete(r),i)},x.layerReadCancel=e=>{const t=e|0,r=fr.get(t);r&&(r.cancelled=!0,r.data=null,fr.delete(t))},x.layerReadRgbaAsync=async e=>{if(ot())return $_(e|0);const t=pt.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const tx=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,rx=`#version 300 es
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
`,nx=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function Nm(e){if(!a||!e||!e.src)return!1;const t=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(t,tx),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS))return a.deleteShader(t),!1;const r=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(r,rx+e.src+nx),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return console.error("invar custom shader compile failed:",a.getShaderInfoLog(r)),a.deleteShader(t),a.deleteShader(r),!1;const n=a.createProgram();return a.attachShader(n,t),a.attachShader(n,r),a.linkProgram(n),a.deleteShader(t),a.deleteShader(r),a.getProgramParameter(n,a.LINK_STATUS)?(e.prog&&a.deleteProgram(e.prog),e.prog=n,e.uRes=a.getUniformLocation(n,"invar_res"),e.uData=a.getUniformLocation(n,"u_data"),e.uFlip=a.getUniformLocation(n,"u_flip"),e.uTex=[a.getUniformLocation(n,"u_tex0"),a.getUniformLocation(n,"u_tex1"),a.getUniformLocation(n,"u_tex2"),a.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",a.getProgramInfoLog(n)),a.deleteProgram(n),!1)}function vu(){const e=_e&&!_e.lost?_e.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function wu(e){if(!e)return;a&&e.prog&&a.deleteProgram(e.prog),e.prog=null;const t=vu();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>Re(0,()=>{if(H||!$||e<=0||typeof t!="string"||!t)return 0;const n={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(te==="webgpu"||te==="pending"){const i=te==="webgpu"?vu():null;if(n.wgsl&&(te==="pending"||i&&i.shaderCreate(n)))return wu(bn.get(e)),bn.set(e,n),1;if(n.wgpu=null,!Qn("wgpu-custom-shader",te==="webgpu"||ls,!0))return 0}return!a||!Nm(n)?0:(wu(bn.get(e)),bn.set(e,n),1)})||0,x.shaderDestroy=e=>{Re(0,()=>{const t=bn.get(e);t&&(bn.delete(e),wu(t))})},x.shaderRun=(e,t,r,n,i,o,l,s,c)=>Re(0,()=>{if(te==="webgpu"){const v=bn.get(e);if(!v||e<=0||t<=0||r<=0||n<=0)return 0;const w=vu(),E=w&&v.wgsl?w.shaderRun(v,t,r,n,i,o,l,s,c):-1;if(E!==-1)return E?1:0;if(te==="webgpu"&&!Qn("wgpu-custom-shader",!0,!0))return 0}if(te==="pending"||!a||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=ze+t;for(let v=0;v<u;v++){const w=l[v]|0;if(w===d)return 0;if(w>=ze){const E=pt.get(w-ze);if(!E||!E.tex)return 0}}const p=bn.get(e);if(!p||!p.prog&&!Nm(p))return 0;il===null&&(il=!!a.getExtension("EXT_color_buffer_float"));let h=pt.get(t);const m=!h||h.w!==r||h.h!==n,g=!m&&!!h.f16Oom,y=(c&1)!==0&&il&&!g,_=(c&2)!==0;if(m||h.isF16!==y||!!h.mipmaps!==_){const v=_?32-Math.clz32(Math.max(r,n)):1;h&&(h.fb&&a.deleteFramebuffer(h.fb),h.tex&&a.deleteTexture(h.tex));let w=y,E=!1,R=null,S=null;if(w){ka(a),R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,v,a.RGBA16F,r,n);let k=!1,F=!1,D;for(;(D=a.getError())!==a.NO_ERROR;)D===a.OUT_OF_MEMORY?k=!0:F=!0;let U=a.FRAMEBUFFER_UNSUPPORTED;if(!k&&!F){for(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,_?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),S=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,S),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0);(D=a.getError())!==a.NO_ERROR;)D===a.OUT_OF_MEMORY?k=!0:F=!0;!k&&!F&&(U=a.checkFramebufferStatus(a.FRAMEBUFFER))}if(k||F||U!==a.FRAMEBUFFER_COMPLETE)for(S&&a.deleteFramebuffer(S),R&&a.deleteTexture(R),R=null,S=null,w=!1,k&&!F?E=!0:il=!1;a.getError()!==a.NO_ERROR;);}if(!R&&(R=a.createTexture(),a.bindTexture(a.TEXTURE_2D,R),a.texStorage2D(a.TEXTURE_2D,v,a.RGBA8,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,_?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),S=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,S),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.deleteFramebuffer(S),a.deleteTexture(R),a.bindFramebuffer(a.FRAMEBUFFER,null),0;h={tex:R,fb:S,w:r,h:n,isF16:w,mipmaps:_,f16Oom:E},pt.set(t,h)}Os||(Os=a.createVertexArray()),xu.fill(0);const b=Math.min(64,Math.max(0,o|0));for(let v=0;v<b;v++)xu[v]=i[v];bu.fill(0);const T=[we,we,we,we];for(let v=0;v<u;v++){const w=l[v]|0;if(w<=0)continue;const E=no(w);E&&E.tex&&(T[v]=E.tex,w>ze&&(bu[v]=1))}a.bindFramebuffer(a.FRAMEBUFFER,h.fb),a.viewport(0,0,r,n),a.disable(a.SCISSOR_TEST),a.disable(a.BLEND),Yt(p.prog),p.uRes&&a.uniform2f(p.uRes,r,n),p.uData&&a.uniform4fv(p.uData,xu),p.uFlip&&a.uniform4fv(p.uFlip,bu);for(let v=0;v<4;v++)a.activeTexture(a.TEXTURE0+v),a.bindTexture(a.TEXTURE_2D,T[v]),p.uTex[v]&&a.uniform1i(p.uTex[v],v);a.bindVertexArray(Os),a.drawArrays(a.TRIANGLES,0,3),_&&(a.bindTexture(a.TEXTURE_2D,h.tex),a.generateMipmap(a.TEXTURE_2D));for(let v=0;v<4;v++)a.activeTexture(a.TEXTURE0+v),a.bindTexture(a.TEXTURE_2D,we);return a.activeTexture(a.TEXTURE0),a.bindVertexArray(null),Yt(null),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),it=null,bt++,h.gamutP3=void 0,Oa(ze+t),Yi(ze+t),st=!1,1})||0;let yu=null,ol=null,ll=null,sl=null,cl=null,mt=null;function ax(){if(yu===a&&ol&&ll&&sl&&cl)return!0;yu=null,ol=null,ll=null,sl=null,cl=null,mt=null;const e=`#version 300 es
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
}`,r=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(r,e),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return a.deleteShader(r),!1;const n=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(n,t),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))return a.deleteShader(r),a.deleteShader(n),!1;const i=a.createProgram();return a.attachShader(i,r),a.attachShader(i,n),a.linkProgram(i),a.deleteShader(r),a.deleteShader(n),a.getProgramParameter(i,a.LINK_STATUS)?(ol=i,mt={view:a.getUniformLocation(i,"u_view"),sel1:a.getUniformLocation(i,"u_sel1"),sel2:a.getUniformLocation(i,"u_sel2"),tint:a.getUniformLocation(i,"u_tint"),params:a.getUniformLocation(i,"u_params"),flip:a.getUniformLocation(i,"u_flip"),t0:a.getUniformLocation(i,"u_t0"),t1:a.getUniformLocation(i,"u_t1")},ll=a.createVertexArray(),sl=a.createBuffer(),cl=a.createBuffer(),yu=a,!0):(a.deleteProgram(i),!1)}function mi(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,n,i,o,l,s,c,u)=>Re(0,()=>{if(te==="webgpu")return _e&&_e.backend&&_e.backend.meshDrawBatch(e,t,r,n,i,o,l,s,c,u)?1:0;if(!a||e<=0||t<=0||r<=0||o<0||s<0||u<0||o>0&&(!i||i.length<o*4)||s>0&&(!l||l.length<s)||u>0&&(!c||c.length<u*24))return 0;const d=ze+e;for(let m=0;m<u;m++){const g=m*24,y=mi(c[g]),_=mi(c[g+1]),b=mi(c[g+2]),T=mi(c[g+3]),v=mi(c[g+4]),w=mi(c[g+5]),E=mi(c[g+6]);if(y===null||_===null||b===null||T===null||v===null||w===null||E===null||T===d||v===d||w<0||w>6||E<0||E>2||_<3||y<0||_>s-y||b<0||b>=o)return 0;const R=o-b;for(let S=0;S<_;S++){const k=l[y+S];if(k<0||k>=R)return 0}}if(!ax())return 0;let p=pt.get(e);if(p&&p.isF16)return 0;let h=!1;if(!p||p.w!==t||p.h!==r){h=!0,p&&(p.fb&&a.deleteFramebuffer(p.fb),p.tex&&a.deleteTexture(p.tex));const m=a.createTexture();a.bindTexture(a.TEXTURE_2D,m),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const g=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,g),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,m,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return a.deleteFramebuffer(g),a.deleteTexture(m),a.bindFramebuffer(a.FRAMEBUFFER,null),0;p={tex:m,fb:g,w:t,h:r,isF16:!1,f16Oom:!1},pt.set(e,p)}if(a.bindFramebuffer(a.FRAMEBUFFER,p.fb),a.viewport(0,0,t,r),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),(n||h)&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),u>0&&o>0&&s>0&&i&&l){a.enable(a.BLEND),Yt(ol),a.bindVertexArray(ll),a.bindBuffer(a.ARRAY_BUFFER,sl),a.bufferData(a.ARRAY_BUFFER,i.subarray(0,o*4),a.STREAM_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,cl),a.bufferData(a.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),a.STREAM_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),mt.t0&&a.uniform1i(mt.t0,0),mt.t1&&a.uniform1i(mt.t1,1);let m=-1,g=-1;for(let y=0;y<u;y++){const _=y*24,b=c[_]|0,T=c[_+1]|0,v=c[_+2]|0;if(T<3||b<0||b+T>s||v<0||v>=o)continue;const w=c[_+3]|0,E=c[_+4]|0;let R=c[_+5]|0;if((R<0||R>6)&&(R=0),R!==m&&(R===0?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)):R===1?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.DST_COLOR,a.ZERO,a.ZERO,a.ONE)):R===2?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)):(a.colorMask(R===3,R===4,R===5,R===6),a.blendEquationSeparate(a.MAX,a.MAX),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)),m=R),v!==g){const F=v*16;a.vertexAttribPointer(0,2,a.FLOAT,!1,16,F),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,F+8),g=v}mt.view&&a.uniform4f(mt.view,c[_+8],c[_+9],c[_+10],c[_+11]),mt.sel1&&a.uniform4f(mt.sel1,c[_+12],c[_+13],c[_+14],c[_+15]),mt.sel2&&a.uniform4f(mt.sel2,c[_+16],c[_+17],c[_+18],c[_+19]),mt.tint&&a.uniform4f(mt.tint,c[_+20],c[_+21],c[_+22],c[_+7]),mt.params&&a.uniform4f(mt.params,c[_+6],w>0?1:0,0,0),mt.flip&&a.uniform2f(mt.flip,w>ze?1:0,E>ze?1:0);const S=w>0?no(w):null,k=E>0?no(E):null;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,S&&S.tex?S.tex:we),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,k&&k.tex?k.tex:we),a.drawElements(a.TRIANGLES,T,a.UNSIGNED_INT,b*4)}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,we),a.bindVertexArray(null),a.bindBuffer(a.ARRAY_BUFFER,null),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),Yt(null)}return a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),p.mipmaps&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,p.tex),a.generateMipmap(a.TEXTURE_2D),a.bindTexture(a.TEXTURE_2D,we)),it=null,bt++,p.gamutP3=void 0,Oa(ze+e),Yi(ze+e),st=!1,1})||0;const br=512,rf=16,Im=new Float64Array(br);let Bm=0;for(let e=0;e<br;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(br-1)));Im[e]=t,Bm+=t*t}const ix=.5*Math.sqrt(br*Bm),nf=new Float64Array(br),af=new Float64Array(br),Om=new Float32Array(br),Eu=new Float64Array(rf),Gm=new Int32Array(rf),zm=new Int32Array(rf);let vn=0,fl=0,of=8,Tu=0,Ru=0,$t=0,lf=null,wn=null,sf=null,Gs=0,Au=0,Mu=0,ao=null;const qm=16e3,ul=16e3,Xm=new Int16Array(ul);let dl=0,cf=0,io=0,pl=0,zs=0,ku=!1,Su=0,Fu=0,Wm=0,Km=1,Hm=0,Vm=0,Ym=0,jm=0,$m=1,Qm=0,Jm=0,Zm=0,eh=0,ff=0,Du=0,uf=0,Lu=0,df=0,Pu=0,pf=0,Cu=0,qs=null,Xs=null,mf=null,Ws=null;function ox(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,i=Math.min(6400,r*.45);n>i*.5&&(n=i*.5);const o=(br>>1)-1,l=i/n,s=r/br;let c=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:c+1;p>o-d&&(p=o-d),p<1&&(p=1);const h=n*Math.pow(l,(u+1)/t);let m=Math.floor(h/s+.5);m<p&&(m=p),m>o-d&&(m=o-d),Gm[u]=p,zm[u]=m,c=m}}function lx(e,t){const r=br;for(let n=1,i=0;n<r;n++){let o=r>>1;for(;i&o;o>>=1)i^=o;if(i^=o,n<i){const l=e[n];e[n]=e[i],e[i]=l;const s=t[n];t[n]=t[i],t[i]=s}}for(let n=2;n<=r;n<<=1){const i=-2*Math.PI/n,o=Math.cos(i),l=Math.sin(i),s=n>>1;for(let c=0;c<r;c+=n){let u=1,d=0;for(let p=0;p<s;p++){const h=c+p,m=h+s,g=e[m]*u-t[m]*d,y=e[m]*d+t[m]*u;e[m]=e[h]-g,t[m]=t[h]-y,e[h]+=g,t[h]+=y;const _=u*o-d*l;d=u*l+d*o,u=_}}}}function Uu(){Tu=0,Ru=0,Eu.fill(0),Au=0,Mu=0,dl=0,cf=0,io=0,pl=0,zs=0,ku=!1,Su=0,Fu=0,ff=0,Du=0,uf=0,Lu=0,df=0,Pu=0,pf=0,Cu=0}function th(e,t,r){const n=2*Math.PI*t/e,i=Math.cos(n),l=Math.sin(n)/(2*r),s=1+l;return[(1-i)*.5/s,(1-i)/s,(1-i)*.5/s,-2*i/s,(1-l)/s]}function rh(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>qm;if(n&&Wm!==r){const o=Math.min(6500,r*.45);[Km,Hm,Vm,Ym,jm]=th(r,o,.541196100146197),[$m,Qm,Jm,Zm,eh]=th(r,o,1.3065629648763766),Wm=r}const i=qm/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-Su+.995*Fu;Su=l,Fu=s;let c=s;if(n){const u=Km*c+Hm*ff+Vm*Du-Ym*uf-jm*Lu;Du=ff,ff=c,Lu=uf,uf=u;const d=$m*u+Qm*df+Jm*Pu-Zm*pf-eh*Cu;Pu=df,df=u,Cu=pf,pf=d,c=d}for(ku||(zs=c,ku=!0,pl=0),pl+=i;pl>=1;){pl-=1;let u=i>0?1-pl/i:1;u<0?u=0:u>1&&(u=1);let d=zs+(c-zs)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),io>=ul&&(dl=(dl+1)%ul,io=ul-1),Xm[cf]=p,cf=(cf+1)%ul,io++}zs=c}}function Nu(){if(Xs){try{Xs.port.onmessage=null,Xs.disconnect()}catch{}Xs=null}if(mf){try{URL.revokeObjectURL(mf)}catch{}mf=null}if(qs){try{qs.onaudioprocess=null,qs.disconnect()}catch{}qs=null}if(Ws){try{Ws.disconnect()}catch{}Ws=null}if(ao&&(ao(),ao=null),Gs&&(cancelAnimationFrame(Gs),Gs=0),lf){for(const e of lf.getTracks())try{e.stop()}catch{}lf=null}if(sf=null,wn){const e=wn;wn=null;try{e.close().catch(()=>{})}catch{}}}function nh(){xe&&xe(F1,vn,fl),x.requestFrame()}function oo(e){vn=e,e!==2&&Uu(),fl++,nh()}function ah(e){if(H||e!==$t||vn!==2||!sf)return;sf.getFloatTimeDomainData(Om);let t=0,r=0;for(let n=0;n<br;n++){let i=Om[n];Number.isFinite(i)?i>4?i=4:i<-4&&(i=-4):i=0;const o=i-Au+.995*Mu;Au=i,Mu=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),nf[n]=o*Im[n],af[n]=0}Tu=Math.min(1,Math.max(0,Math.sqrt(t/br))),Ru=Math.min(1,Math.max(0,r)),lx(nf,af);for(let n=0;n<of;n++){const i=Gm[n],o=zm[n];let l=0;for(let s=i;s<=o;s++)l+=nf[s]*nf[s]+af[s]*af[s];Eu[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/ix:0))}fl++,nh(),Gs=requestAnimationFrame(()=>ah(e))}x.micStart=e=>{if(H)return 0;const t=Math.max(1,Math.min(rf,e|0));$t++;const r=$t;Nu(),of=t,Uu(),vn=1,fl++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!H&&r===$t&&oo(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(H||r!==$t)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(H||r!==$t){for(const m of o.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of o.getTracks())try{m.stop()}catch{}oo(4);return}const s=new l,c=s.createMediaStreamSource(o),u=s.createAnalyser();u.fftSize=br,u.smoothingTimeConstant=0,c.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const m=s.createScriptProcessor(2048,1,1),g=s.createGain();return g.gain.value=0,m.onaudioprocess=y=>{if(r!==$t||vn!==2)return;const _=y.inputBuffer;_&&_.numberOfChannels>0&&rh(_.getChannelData(0),s.sampleRate||48e3)},c.connect(m),m.connect(g),g.connect(s.destination),qs=m,Ws=g,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',g=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));mf=g,s.audioWorklet.addModule(g).then(()=>{if(r!==$t||!wn)return;const y=new AudioWorkletNode(s,"invar-mic-pcm"),_=s.createGain();_.gain.value=0,y.port.onmessage=b=>{r!==$t||vn!==2||b.data&&b.data.length&&rh(b.data,s.sampleRate||48e3)},c.connect(y),y.connect(_),_.connect(s.destination),Xs=y,Ws=_}).catch(()=>{r!==$t||!wn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");lf=o,wn=s,sf=u,ox(s.sampleRate||48e3,of);for(const m of o.getAudioTracks())m.addEventListener("ended",()=>{r===$t&&(vn===1||vn===2)&&(Nu(),oo(5))},{once:!0});const h=()=>{H||r!==$t||vn===2||!wn||wn.state!=="running"||(ao&&(ao(),ao=null),oo(2),Gs=requestAnimationFrame(()=>ah(r)))};if(s.state==="running")h();else{const m=()=>{r!==$t||!wn||typeof wn.resume=="function"&&wn.resume().then(()=>h()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const g=()=>m();window.addEventListener("pointerdown",g,{passive:!0}),window.addEventListener("keydown",g,{passive:!0}),ao=()=>{window.removeEventListener("pointerdown",g),window.removeEventListener("keydown",g)}}m()}}).catch(o=>{if(H||r!==$t)return;const l=o&&o.name?o.name:"";oo(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{$t++,Nu(),vn=0,Uu(),fl++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(of,Math.max(0,(t|0)-4));e[0]=vn,e[1]=fl,e[2]=Tu,e[3]=Ru;for(let n=0;n<r;n++)e[4+n]=Eu[n];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||io<=0)return 0;const r=(t|0)>>1,n=Math.min(io,r);for(let i=0;i<n;i++){const o=Xm[dl]&65535;dl=(dl+1)%ul,e[i*2]=o&255,e[i*2+1]=o>>8&255}return io-=n,n*2};const Iu=Math.PI/180;let lo=0,Ea=0,hi=0,Bu=0,Ou=0,Gu=0,hf=null,_f=-1,Ks=0;function zu(){Bu=0,Ou=0,Gu=0}function ih(){if(Ks){try{clearTimeout(Ks)}catch{}Ks=0}}function gf(){if(ih(),hf&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",hf)}catch{}hf=null,_f=-1}function oh(){xe&&xe(D1,Ea,hi),x.requestFrame()}function xf(e){Ea=e,e!==2&&zu(),hi++,oh()}function lh(e){const t=r=>{if(e!==lo)return;ih();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,i=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(i)&&!Number.isFinite(o)){gf(),xf(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(_f>=0&&l-_f<15)return;_f=l,Bu=Number.isFinite(n)?n*Iu:0,Ou=Number.isFinite(i)?i*Iu:0;let s=Number.isFinite(o)?o:0;s=(s%360+360)%360,s>180&&(s-=360),Gu=s*Iu,Ea=2,hi++,oh()};hf=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(Ks=setTimeout(()=>{Ks=0,!(e!==lo||Ea!==1)&&(gf(),xf(4))},1e3))}x.tiltStart=()=>{lo++;const e=lo;gf(),zu();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return Ea=4,hi++,0;if(Ea=1,hi++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===lo&&(n==="granted"?lh(e):xf(3))}).catch(()=>{e===lo&&xf(3)})}catch{return Ea=3,hi++,0}return 1}return lh(e),1},x.tiltStop=()=>{lo++,gf(),Ea=0,zu(),hi++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=Ea,e[1]=hi,e[2]=Bu,e[3]=Ou,e[4]=Gu,5);const sx=512;let _i=0,Hr=0,Ta=0,bf=0,gi=null,vf="[]",wf=0;const xi=new Map;let vr=[],qu=!1;function cx(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function Hs(){qu||(qu=!0,Promise.resolve().then(()=>{qu=!1,xe&&xe(L1,Hr,Ta),x.requestFrame()}))}function sh(){const e=[],t=gi&&gi.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Xu(){return JSON.stringify(sh().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function ch(){xi.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(xi.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),xi.clear(),gi)try{gi.onstatechange=null}catch{}gi=null,vf="[]",vr=[],bf=0}function fx(e,t,r){if(t!==_i||Hr!==1||!xi.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const i=cx(n[0]);if(i===0||i!==n.length)return;for(let s=1;s<i;s++)if(n[s]>=128)return;if(vr.length>=sx*3){bf++,Hs();return}const o=i*16777216+n[0]*65536+(i>1?n[1]:0)*256+(i>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();vr.push(e,o,l),Hs()}x.midiStart=()=>{if(Hr===1)return 1;_i++;const e=_i;ch();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Hr=2,Ta++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return Hr=3,Ta++,0}return Hr=1,Ta++,Promise.resolve(n).then(i=>{if(e===_i){gi=i;try{i.onstatechange=()=>{if(e!==_i||Hr!==1)return;const o=Xu();o!==vf&&(vf=o,Ta++,Hs())}}catch{}vf=Xu(),Ta++,Hs()}},i=>{e===_i&&(Hr=i&&i.name==="NotSupportedError"?2:3,Ta++,Hs())}),1},x.midiStop=()=>{_i++,ch(),Hr=0,Ta++},x.midiInputs=()=>Hr===1&&gi?Xu():"[]",x.midiOpen=e=>{if(Hr!==1||!gi)return 0;const t=sh().find(o=>String(o.id)===String(e));if(!t)return 0;wf=wf>=2147483646?1:wf+1;const r=wf,n=_i,i=o=>fx(r,n,o);try{t.addEventListener("midimessage",i);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return xi.set(r,{port:t,listener:i}),r},x.midiClose=e=>{const t=xi.get(e);if(!t)return;xi.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(xi.forEach(i=>{i.port===t.port&&(r=!0)}),!r)try{const i=t.port.close&&t.port.close();i&&i.catch&&i.catch(()=>{})}catch{}const n=[];for(let i=0;i<vr.length;i+=3)vr[i]!==e&&n.push(vr[i],vr[i+1],vr[i+2]);vr=n},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,vr.length/3);e[0]=Hr,e[1]=Ta,e[2]=bf,e[3]=n,bf=0;for(let i=0;i<n*3;i++)e[4+i]=vr[i];return vr=vr.slice(n*3),4+n*3};function yf(e){try{e()}catch(t){try{console.error(t)}catch{}}}function ux(){const e=s0;if(s0=null,e&&yf(e),os.size>0){const t=Array.from(os);os.clear();for(const r of t)yf(r.fn)}}function Ef(){return $e.isLost()?!1:(is=typeof performance<"u"&&performance.now?performance.now():0,Ci||(Ci=!0,Q===0&&(mc=!0,Kn=null,ux())),!0)}let Kn=null;function ml(e,t=-1,r=0){if(!(!Kn||Q!==0||Ci))try{Kn(e,t,r)}catch{}}const dx={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},Vs={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},px={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{Kn=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const i=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=i!==""&&i!==Vs.runtime,s=o!==""&&o!==Vs.start;let c=!1,u=!1,d=-1,p=-1,h=-1,m=0,g=t&&t.textContent||(l?i:Vs.runtime),y,_;r&&g&&r.setAttribute("aria-valuetext",g);const b=(v,w=-1,E=0)=>{if(c||u&&v!=="ready")return;const R=dx[v];if(R===void 0||R<d)return;let S=px[v],k="";if(v==="shaders"&&w>=0&&E>0){if(E!==m)m=E,h=-1;else if(R===d&&w<h)return;const U=Math.min(w,E);h=Math.max(h,U),S=.65+U/E*.29,k=s?o:`Compiling shaders \xB7 ${U}/${E}`}else v!=="ready"&&(k=R<=3?l?i:Vs[v]:s?o:Vs[v]);const F=v!=="ready"&&S!=null;let D=S==null?null:Math.max(0,Math.min(100,Math.round(S*100)));D!==null&&(v!=="ready"&&D>=100&&(D=99),D<p&&(D=p),p=D),d=R,e&&(D===null?y!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),y=null,_=null):(D!==y||F!==_)&&(e.className=F?"run":"",e.style.width=D+"%",r?.setAttribute("aria-valuenow",""+D),y=D,_=F)),k&&k!==g&&(t&&(t.textContent=k),r?.setAttribute("aria-valuetext",k),g=k),v==="ready"&&(c=!0,Kn===b&&(Kn=null))},T=()=>{u=!0,Kn===b&&(Kn=null)};return x.setBootStage(b),{step:b,stop:T}},x.isShaderWaiting=()=>!H&&(Xt!==0||te==="pending"&&xc()||te==="webgpu"&&(!mc||hc>0||_e?.glassAwaited?.())),x.setOnFirstPresented=e=>{mc?typeof e=="function"&&yf(e):s0=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(mc)return yf(e),()=>{};const t={fn:e};return os.add(t),()=>{os.delete(t)}};function Wu(e=!1){return e&&!Ir?!1:vh(ui,()=>mx(e))}function mx(e){const t=ui,r=Vo,n=Yo,i=jo;Q===0&&Pe===void 0&&t>0&&jr===null&&(Pe=og());let o=Q===0&&Pe,l=!1;if(o){if(a.isContextLost())return Vt(o),!1;if(!z0()||typeof requestAnimationFrame!="function")Vt(o),o.fence?.draw&&(Io(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(Bo())return Vt(o),Nt=Ze=!0,!1;if(o.fence){const k=o.fence.sync;if(G0(o.fence))k&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<Lc)return xs();o.overdue=!0,Io(o.fence,!1)}o.fence.draw&&Vt(o),o.fence.failed?(l=!0,o=Pe=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}sr=1,Xo=tu(),Ko=(e||Ho)&&Wo===Sa,Ho=!1,Wo=Sa,(!o||!Nt||ln!==qn||ei!==se)&&(Nr++,Z0(t,Nr));const s=kp(t,se,!!o);if(o&&a.isContextLost())return Vt(o),!1;o?.turn&&!s.includes(o.turn.pend)&&Vt(o);const c=Q===0&&!Ci&&Kn!==null;if(t>0&&s.length>0&&!l&&z0()&&!(a.isContextLost&&a.isContextLost())&&(Q===0?typeof requestAnimationFrame=="function":!!(J[Q]&&!J[Q].closed&&typeof J[Q].win.requestAnimationFrame=="function"))){Fp(s);const F=typeof performance<"u"&&performance.now?performance.now():0;let D=0,U;for(let V=0;V<s.length;V++){const K=s[V],W=o&&o.overdue&&!K.done&&K.fence?.sync;Dp(K)?(D++,W&&!K.fence.failed&&(o.overdue=!1)):U=K}if(o){if(s.some(V=>V.fence?.failed))Vt(o),o=Pe=null;else{if(U)return Vt(o),o.fence=U.fence,o.started=F,c&&ml("shaders",-1,s.length),xs();if(sg(s,o))return xs()}if(a.isContextLost())return!1;if(o=Pe,o&&s.links)return xs()}else if(D<s.length){c&&ml("shaders",Lr()?D:-1,s.length),(!Wt||D>Pi)&&(Wt=F||Number.MIN_VALUE,Pi=D),Q===0&&Bo()&&(ia=!0);const V=Lr()?Y1:Lc;if(!(Wt>0&&F>Wt&&F-Wt>=V))return xs()}else c&&Lr()&&ml("shaders",D,s.length);!o&&Q===0&&Pe===null&&!l&&Wt>0&&!ia&&!Bo()&&D===s.length&&Cp()&&!s.some(V=>V.fence?.failed)&&F>Wt&&F-Wt>=j1&&(Pe=Up())}hs(),Wt=0,Pi=0,ia=!1,s.links&&B0(s,!1),ig(s),c&&ml("draw"),hu(t,$.width/se,$.height/se,se),nl=!0;let u=cr;cr=!1;const d=!Ot||Ze||gn||Nt;Nt=!1,d&&(u=!1);const p=u&&!st&&!Yc();u&&!p&&(!st||!ue||ue.w!==$.width||ue.h!==$.height||Yc())&&(u=!1,Ze=!0);const h=!d&&!Ze&&va,m=Ft.length,g=h?[]:null;if(h){for(let k=0;k<dt;k++){const F=Ue[k];F.active&&F.settleLeft>0&&Ft.push([F.cx-F.hx-4,F.cy-F.hy-4,F.hx*2+8,F.hy*2+8])}for(const k of ee.slots)k.who!==0&&k.settleLeft>0&&Ft.push([k.cx-k.hx-2,k.cy-k.hy-2,k.hx*2+4,k.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,Ze=!0);const y=d||Ze,_=!!(ue&&ue.w===$.width&&ue.h===$.height&&!a.isContextLost()&&jr===null&&!zn&&lt<0),b=!!(y&&o&&o.used&&!a.isContextLost()),T=b||y&&_||p;if((!y||T)&&Dg(b),!ue||y&&!T)return Ot=!1,Ze=!1,Ft=[],st=!1,Ke=null,Tf(t),di=!1,Rf(t,r,n,i,!1),nl=!1,gn=jt,nu(!0,Nr),Wc(),Ef();let v=cm(!y&&st,g,m),w=null,E=!1;v&&(u||ue.ride)&&(w=fm(ue.ride,u,v),v=w&&w.parts),ue.ride=null,to.clear(),Us.clear(),rl.clear(),kr=$.width,Sr=$.height,Pn=se,v&&mm(v,t,t>0?pi:null,[kr,Sr,se,r,n,i],rl,g);let R=!1;w&&(E=u&&!(o&&o.used)&&pm(w,v),E?(a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)):Lg(),R=(E||!!Je)&&Ng(ue.fb,E?null:Je.fb,v,w),E=E&&R),Ke=E?null:R?Je.fb:ue.fb;const S=R||!w;if(Tf(t),di=!1,!v||!S)Rf(t,r,n,i,!1),gn=jt;else if(v.length){let k=!1;for(const F of v){for(let D=0;D<4;D++)Z[D]=F[D];Rf(t,r,n,i,!0),k=k||jt}gn=k}if(E)ue.ride=w;else if(R){const k=ue;ue=Je,Je=k}return nl=!1,to.clear(),Us.clear(),rl.clear(),nu(!v||!S,Nr),Wc(),st=!gn,Ke=null,E?(a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.FRAMEBUFFER,null),Ef()):(a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,ue.fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blitFramebuffer(0,0,ue.w,ue.h,0,0,ue.w,ue.h,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),Ef())}function hx(e,t,r,n,i){if(Ho=gh(),vx())return Ho=!1,tu(),Wc(),W0(),"quiet";const o=t*P;if(f.length<o+P&&(f=new Float32Array(o*2+P)),typeof e.subarray=="function")f.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)f[l]=e[l];return Um(f,t),f.fill(0,o,o+P),f[o]=-16,f[o+1]=-16,f[o+2]=Kt+32,f[o+3]=kt+32,f[o+8]=r,f[o+9]=n,f[o+10]=i,f[o+11]=1,f[o+16]=-1e9,f[o+17]=-1e9,f[o+18]=1e9,f[o+19]=1e9,qn++,Dt=-1,ui=t,Vo=r,Yo=n,jo=i,Ir=!0,Wu(!1)?(W0(),"presented"):"deferred"}function Ku(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const i=n.createImageData(t.w,t.h);i.data.set(t.px),n.putImageData(i,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function _x(e){if(e){if($e.kind==="webgpu"&&typeof $e.readCanvasRgbaAsync=="function"){const t=Rt,r=Q;$e.readCanvasRgbaAsync().then(n=>{!n||Rt!==t||H||r!==0&&(!J[r]||J[r].closed)||Ku(e,n)}).catch(()=>{});return}Ku(e,$e.readCanvasRgba())}}function gx(){if(jr===null)return;const e=jr;jr=null,_x(e)}const hl=new Map;let yn=new Float32Array(0),Vr=0,Ra=0;const fh=8,En=new Float32Array(20*fh);function uh(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function dh(e,t,r){const n=e[t],i=e[t+1],o=e[t+2],l=e[t+3];let s=Math.min(n,n+o)-r,c=Math.min(i,i+l)-r,u=Math.max(n,n+o)+r,d=Math.max(i,i+l)+r;if(e[t+18]<e[t+16]||e[t+19]<e[t+17])return!0;for(const p of xx){const h=t+(p===60?24:44);if(p!==16&&!(e[h]>0||e[h+1]>0||e[h+2]>0||e[h+3]>0))continue;const m=t+p;if(s=Math.max(s,e[m]-2),c=Math.max(c,e[m+1]-2),u=Math.min(u,Math.max(e[m],e[m+2])+2),d=Math.min(d,Math.max(e[m+1],e[m+3])+2),u<s||d<c)return!0}return!1}const xx=[16,60,40];x.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*P||r.length<n){hl.delete(e);return}const i=new Float32Array(n*P),o=new Int32Array(n);i.set(t.length===i.length?t:t.subarray(0,i.length));let l=!1,s=!0,c=!0;for(let u=0;u<n;u++){const d=u*P,p=i[d+5];o[u]=r[u],p===13&&(l=!0);const h=uh(i,d);(h<0||!Number.isFinite(h))&&(s=!1);for(let m=0;s&&m<4;m++)(!Number.isFinite(i[d+m])||!Number.isFinite(i[d+16+m]))&&(s=!1);(Math.round(p)===8||h>=0&&dh(i,d,h))&&(c=!1);for(let m=d;c&&m<d+P;m++)(Object.is(i[m],-0)||Number.isNaN(i[m]))&&(c=!1)}hl.set(e,{owner:Q,a:i,masks:o,n,heads:l,allCullable:s,copy:c})};function ph(e,t,r,n){for(let i=16;i<20;i++)(i<18?e[t+i]<r[n+i]:e[t+i]>r[n+i])&&(e[t+i]=r[n+i])}function mh(e,t,r,n,i,o){const l=n?n[i]:0,s=n?n[i+1]:0,c=Ra?-1:uh(e,t);if(c>=0&&o){const p=e[t],h=e[t+1],m=e[t+2],g=e[t+3];if(n[i+18]<n[i+16]||n[i+19]<n[i+17]||Math.max(p,p+m)+l+c<n[i+16]-2||Math.min(p,p+m)+l-c>n[i+18]+2||Math.max(h,h+g)+s+c<n[i+17]-2||Math.min(h,h+g)+s-c>n[i+19]+2)return}const u=Vr*P,d=yn;if(d.set(e.subarray(t,t+P),u),n){d[u]+=l,d[u+1]+=s;for(let p=0;p<4;p++){const h=p&1?s:l;r&1<<p&&(d[u+16+p]+=h),r&16<<p&&(d[u+40+p]+=h),r&16384<<p&&(d[u+60+p]+=h)}if(d[u+5]===17)for(let p=32;p<40;p+=2)d[u+p]+=l,d[u+p+1]+=s;else r&256&&(d[u+33]+=l,d[u+34]+=s),r&512&&(d[u+52]+=s),r&1024&&(d[u+54]+=s),r&2048&&(d[u+56]+=l),r&4096&&(d[u+58]+=l);o&&ph(d,u,n,i)}c>=0&&dh(d,u,c)||(Vr++,Ra?Ra--:Math.round(d[u+5])===8&&(Ra=Math.max(0,Math.trunc(Math.fround(d[u+12]+.5)))))}function hh(e,t,r,n){const i=Math.min(r,Math.max(1,e[t+14]|0)),o=n<fh&&hl.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(o&&o.owner===Q&&(o.heads||l>=0&&l<=o.n-i)){const u=!!(e[t+16]||e[t+17]||e[t+18]||e[t+19]);if(!n&&!Ra&&e[t+11]>=1&&o.allCullable)return i;if(!o.heads&&o.copy&&!Ra&&!u&&e[t]===0&&e[t+1]===0)return yn.set(l===0&&i===o.n?o.a:o.a.subarray(l*P,(l+i)*P),Vr*P),Vr+=i,i;for(let d=o.heads?0:l;d<o.n&&s<i;d++){const p=d*P;if(o.a[p+5]!==13){mh(o.a,p,o.masks[d],e,t,u),s++;continue}const h=n*20;En.set(o.a.subarray(p,p+20),h),En[h]+=e[t],En[h+1]+=e[t+1],En[h+15]+=e[t+15],u&&(En[h+16]||En[h+17]||En[h+18]||En[h+19]?ph(En,h,e,t):En.set(e.subarray(t+16,t+20),h+16)),s+=hh(En,h,i-s,n+1)}}const c=Math.min(i-s,Ra);return c&&(yn.fill(0,Vr*P,(Vr+c)*P),Vr+=c,Ra-=c),i}function bx(e,t){const r=yn,n=1-t;let i=0;for(let o=e;o<Vr;o++){const l=o*P,s=r[l+5];if(s===14){i++;continue}s===15&&(i=Math.max(0,i-1)),!i&&(r[l+11]*=n,s===0||s===16?r[l+15]*=n:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function _h(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;yn.length<t*P&&(yn=new Float32Array(2*t*P)),Vr=Ra=0;for(let n=0;n<t;){const i=n*P;if(e[i+5]!==13)mh(e,i,0,null,0,!1),n++;else{const o=Vr;n+=hh(e,i,t-n,0),e[i+11]&&bx(o,e[i+11])}}return!0}x.present=(e,t,r,n,i)=>{!(Ot&&$e.canPresentQuiet?.())&&_h(e,t)&&(e=yn,t=Vr);const o=$e.present(e,t,r,n,i);return o==="deferred"&&Q===0&&(u0=!0),jr!==null&&o==="presented"&&gx(),o};function gh(){return Ot&&!Ze&&!cr&&Ft.length===0&&!gn&&!!ue&&st&&ue.w===$.width&&ue.h===$.height}function xh(){return gh()&&!va&&!Af()&&lt<0&&!zn&&jr===null}function vx(){return xh()?(Ot=!1,!0):!1}let Dt=-1;function Tf(e){if(Dt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>da&&(console.warn("invar: instances past "+da*64+" not drawn: "+t),r=da),!tn||r>Ao){let l=Ao||16;for(;l<r;)l*=2;l>da&&(l=r),tn&&a.deleteTexture(tn),tn=Kp(Hd,l),Ao=l}a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,tn);const n=Math.min(t,r*64),i=n>>6,o=n&63;i>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,0,Hd,i,a.RGBA,a.FLOAT,f,0),o>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,i,o*16,1,a.RGBA,a.FLOAT,f,i*64*P),a.activeTexture(a.TEXTURE0),Dt=e}function bh(e,t){let r=0,n=0,i=0;for(let o=e;o<t;){if(Math.round(f[o*P+5])===8){o+=1+su(o,t);continue}const l=f[o*P+20]|0;let s=o+1;if(l<0){for(;s<t&&(f[s*P+20]|0)===l;)s++;if(l!==i){i=l;const c=Ne&&!Jc&&rl.get(o),u=c&&c.end===s?c.m:Zi(o,s,t);u&&(!Ne||!mu(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=s}(r>fa||n>ua)&&(am(r,n),Xn())}function Rf(e,t,r,n,i,o=1,l=$.width,s=$.height,c=se){xn.clear();const u=e*P;ef=x.env("INVAR_STRIPS")!=="0",Is=x.env("INVAR_FAST_RECT")!=="0",jt=!1,Ne=i;const d=Ke,p=Ne,h=Z[0],m=Z[1],g=Z[2],y=Z[3];kr=l,Sr=s,Pn=c,a.bindFramebuffer(a.FRAMEBUFFER,Ke),a.viewport(0,0,l,s),i?(a.enable(a.SCISSOR_TEST),a.scissor(Z[0],Z[1],Z[2],Z[3])):a.disable(a.SCISSOR_TEST);let _=0;if(e&&o===1&&Is&&l<=4096&&s<=4096&&Number.isInteger(c)&&c>=1&&c<=4&&f[0]===0&&f[1]===0&&f[2]*c===l&&f[3]*c===s&&f[11]===1&&(f[8]===0||f[8]===1)&&(f[9]===0||f[9]===1)&&(f[10]===0||f[10]===1)&&gu(0,l/c,s/c,f[8],f[9],f[10]))for(a.clearColor(f[8],f[9],f[10],1),_=1;_<e&&Bs(_);){const N=_*P;if(f[N+8]!==f[8]||f[N+9]!==f[9]||f[N+10]!==f[10]||f[N+11]!==1)break;_++}else a.clearColor(t,r,n,o);if(a.clear(a.COLOR_BUFFER_BIT),e===0){i&&(a.disable(a.SCISSOR_TEST),Ne=!1);return}const b=kp(e,c),T=qi(16,Va,b),v=qi(1,a0,b);rt=null,yt.fill(0),nt.fill(0),Ts.fill(0),Rs=0,As=0,Br=0,eu(),a.bindVertexArray(ra),Dt!==e&&Tf(e),Xn();let w=e;for(;w>0&&Math.round(f[(w-1)*P+5])===12;)w--;nl||hu(e,l/c,s/c,c);const E=e>0?pi:null,R=new Map;Qc.clear();let S=0,k=!1,F=!1,D=-1;if(!_&&o>=1&&c>0){const N=l/c,G=s/c;for(;_<w&&gu(_,N,G,t,r,n);)_++}const U=[];let V=0;const K=Go,W=2/(c>0?c:1),O=i?[Z[0]/c-W,(s-(Z[1]+Z[3]))/c-W,(Z[0]+Z[2])/c+W,(s-Z[1])/c+W]:null;let X=null;for(;_<e;){const N=f[_*P+20]|0,G=Math.round(f[_*P+5]);if(G===12){_++;continue}if(cu(G)&&(S=0),G===14){if(U.length>=Oc){V++,_++;continue}const L=_*P,M=Math.abs(f[L+7]),B=M<=0&&f[L+6]>.5;if(B&&_+1<e&&Math.round(f[L+P+5])===15){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),_+=2;continue}const[q,ne,ce,he]=$c(f,L,M,c,l,s),fe=ce-q,Be=he-ne,at=s-(ne+Be);if(fe<=0||Be<=0||!B&&M<=0){U.push({px0:q,py0:ne,pb0:at,w:fe,h:Be,sigma:B?-1:M,active:!1}),_++;continue}if(i&&U.length===0&&(ce+2<=Z[0]||q>=Z[0]+Z[2]+2||at+Be+2<=Z[1]||at>=Z[1]+Z[3]+2)){const er=qp(_,e,!0);if(er>=0){!B&&(!Me||fe>mn||Be>hn)&&(a.activeTexture(a.TEXTURE2),Gc(fe,Be),Xn()),_=er+1;continue}}const ve=U.length,Zt={px0:q,py0:ne,pb0:at,w:fe,h:Be,sigma:B?-1:M,active:!0};if(!ve&&!B&&M>0&&Number.isFinite(M)&&fe>0&&Be>0){const er=qp(_,e);if(Zt.bits=Xp(_,er),Zt.bits&&dg(Zt,l,s,c)){Zt.cachedLevel=lr.k,U.push(Zt),_=er;continue}}const bo=ve===0&&!B&&q===0&&at===0&&ug(_,e);let Sn=ve===0&&!B&&q===0&&at>0&&!!Zt.bits&&!ci&&!li&&!si&&!Xi&&!Wi&&f[L+5]===14;if(Sn){const er=_+1+Zt.bits.length/P;Sn=f[er*P+5]===15;for(let mr=_+1;Sn&&mr<er;mr++){const Tt=mr*P;Sn=f[Tt+5]===0&&f[Tt+6]===0&&f[Tt+21]===0&&f[Tt+22]===0&&!(E&&E[mr])&&f[Tt+53]===0&&f[Tt+55]===0&&f[Tt+57]===0&&f[Tt+59]===0}}const Jr=bo||Sn;if(Jr?Gc(fe,Be):mg(ve,l,s),ve===0&&_+1<e&&f[L+5]===14&&f[L+P+5]===15&&f[L+7]>0&&Number.isFinite(M)&&zp(L)&&zp(L+P)){Gc(fe,Be),Xn(),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),_+=2;continue}!F&&D>=0&&(bh(D,e),F=!0),Zt.direct=Jr,U.push(Zt),Jr&&(lr=null),Ke=Jr?Me[0].fb:or[ve],Ne=!0,Z[0]=q,Z[1]=at,Z[2]=fe,Z[3]=Be,a.bindFramebuffer(a.FRAMEBUFFER,Ke),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),Xn(),_++;continue}if(G===15){if(V>0){V--,_++;continue}if(U.length===0){_++;continue}const L=U.pop();if(!L.active){_++;continue}const M=U.length,B=L.sigma<0;let q=L.cachedLevel??0;if(!B&&L.cachedLevel===void 0){lr=null,L.direct||Gc(L.w,L.h);const ce=No(L.sigma*c,3,!1);q=ce.k;const he=ce.sg,fe=[L.w,0,0,0],Be=[L.h,0,0,0];for(let ve=1;ve<=3;ve++)fe[ve]=fe[ve-1]+1>>1,Be[ve]=Be[ve-1]+1>>1;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),L.direct||(a.bindFramebuffer(a.FRAMEBUFFER,Me[0].fb),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.bindFramebuffer(a.READ_FRAMEBUFFER,or[M]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,Me[0].fb),a.blitFramebuffer(L.px0,L.pb0,L.px0+L.w,L.pb0+L.h,0,0,L.w,L.h,a.COLOR_BUFFER_BIT,a.NEAREST));let at=!0;for(let ve=1;ve<=q&&at;ve++)at=Oe(Me[ve-1],fe[ve-1],Be[ve-1],Me[ve],fe[ve],Be[ve],1,0,0,0,!0);if(at&&he>.3){const ve=pg(q);at=Oe(Me[q],fe[q],Be[q],ve,fe[q],Be[q],2,he,1,0,!0)&&Oe(ve,fe[q],Be[q],Me[q],fe[q],Be[q],2,he,0,1,!0)}at?L.bits&&Me[q]?.t&&!Kc()&&(lr={...L,tw:l,th:s,sc:c,blPyW:mn,blPyH:hn,k:q,gamutP3:Xe?1:0,bits:L.bits.slice()}):q=0}let ne=U.length-1;for(;ne>=0&&!U[ne].active;)ne--;if(ne>=0){const ce=U[ne];Ke=or[ne],Ne=!0,Z[0]=ce.px0,Z[1]=ce.pb0,Z[2]=ce.w,Z[3]=ce.h}else Ke=d,Ne=p,Z[0]=h,Z[1]=m,Z[2]=g,Z[3]=y;if(Xn(),We.set(f.subarray(_*P,(_+1)*P)),We[0]=L.px0/c,We[1]=L.py0/c,We[2]=L.w/c,We[3]=L.h/c,We[4]=0,We[5]=4,We[6]=0,We[7]=0,We[8]=1,We[9]=1,We[10]=1,B)We[12]=L.px0/l,We[13]=(L.pb0+L.h)/s,We[14]=L.w/l,We[15]=-L.h/s;else{const ce=1<<q,he=Me[q].w,fe=Me[q].h;We[12]=0,We[13]=L.h/(ce*fe),We[14]=L.w/(ce*he),We[15]=-L.h/(ce*fe)}We[20]=We[21]=We[22]=We[23]=0,We.fill(0,32,40),Oo(4),Td(Xe?1:0),K0(1),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,B?Pr[M]:Me[q].t),Yp(We),a.drawArraysInstanced(a.TRIANGLES,0,6,1),a.bindTexture(a.TEXTURE_2D,tn||we),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,we),_++;continue}if(G===8){let L=Math.round(f[_*P+12]);L<0&&(L=0),_+1+L>e&&(L=e-_-1);const M=_*P;if(L<=0||f[M+11]<=.001||f[M+2]<=0||f[M+3]<=0){_+=1+L;continue}di=!0;const B=Cn(),q=Math.max(f[M+7],0),ne=Math.max(f[M+14],0),ce=q*3+ne+4;let he=f[M],fe=f[M+1],Be=f[M]+f[M+2],at=f[M+1]+f[M+3],ve=1e9,Zt=1e9,bo=-1e9,Sn=-1e9,Jr=!1,er=!1;for(let Ve=_+1;Ve<_+1+L;Ve++){const be=Ve*P,yo=Math.round(f[be+5]);if(yo===12||f[be+2]<=0||f[be+3]<=0)continue;yo!==17&&f[be+32]!==0&&(Jr=!0);const Ka=yo===0&&f[be+23]<-.5&&f[be+21]===0&&f[be+22]===0,Di=yo===2?Math.abs(f[be+7])*3+(f[be+20]<=-2.5?14:2):Ka?f[be+23]<=-2.5?14:9:1,Eo=f[be]-Di,Li=f[be+1]-Di,Qe=f[be]+f[be+2]+Di,r0=f[be+1]+f[be+3]+Di;Eo<he&&(he=Eo),Li<fe&&(fe=Li),Qe>Be&&(Be=Qe),r0>at&&(at=r0),Eo<ve&&(ve=Eo),Li<Zt&&(Zt=Li),Qe>bo&&(bo=Qe),r0>Sn&&(Sn=r0),er=!0}if(!er){_+=1+L;continue}let mr=f[M]-ce,Tt=f[M+1]-ce,Fi=f[M]+f[M+2]+ce,Zn=f[M+1]+f[M+3]+ce;if(!Jr&&f[M+32]===0){const Ve=q*3+2;if(mr=Math.max(mr,ve-Ve),Tt=Math.max(Tt,Zt-Ve),Fi=Math.min(Fi,bo+Ve),Zn=Math.min(Zn,Sn+Ve),Fi<=mr||Zn<=Tt){_+=1+L;continue}}else mr=he-ce,Tt=fe-ce,Fi=Be+ce,Zn=at+ce;const qa=Math.floor(mr*B)/B,Gd=Math.floor(Tt*B)/B,Xa=Math.min(Math.max(1,Math.ceil((Fi-qa)*B)),Math.max(sn(),2048)),Fn=Math.min(Math.max(1,Math.ceil((Zn-Gd)*B)),Math.max(cn(),2048));if(O&&!U.length&&!eo(X||(X=jc(tl(e))),_,O)){for(let Ve=_+1;Ve<=_+L;Ve++){const be=f[Ve*P+20]|0;be>0&&be<=ur&&!He.get(be)?.tex&&(jt=!0)}(!ft||Xa>dn||Fn>pn)&&(a.activeTexture(a.TEXTURE2),im(Xa,Fn),Xn()),_+=1+L;continue}im(Xa,Fn);const kv=rt;a.bindFramebuffer(a.FRAMEBUFFER,ft[0].fb),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,we),a.viewport(0,0,Xa,Fn),a.enable(a.SCISSOR_TEST),a.scissor(0,0,Xa,Fn),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),Xi=qa,Wi=Gd,li=Xa/B,si=Fn/B,ci=Fn,bt++;let Wa=_+1,l1=_+1+L;for(;Wa<l1;){const Ve=f[Wa*P+20]|0,be=Math.round(f[Wa*P+5]);if(be===5||be===6||be===8||be===9||be===12||be===14||be===15||Ve<0){Wa++;continue}const yo=Gi(be);let Ka=Wa+1;for(;Ka<l1&&(f[Ka*P+20]|0)===Ve;){const Qe=Math.round(f[Ka*P+5]);if(Qe===5||Qe===6||Qe===8||Qe===9||Qe===12||Qe===14||Qe===15||(yo?Qe!==be:Gi(Qe)))break;Ka++}let Di=we,Eo=1,Li=null;if(Ve>ur){const Qe=no(Ve);if(!Qe||!Qe.tex){Wa=Ka;continue}Di=Qe.tex,Li=Qe}else if(Ve>0){const Qe=He.get(Ve);Qe&&Qe.tex?(Di=Qe.tex,Eo=Qe.mips||1,Li=Qe):jt=!0}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Di),Oo(yo?be:Rr),Td(k_(Ve,Li)),K0(Eo),ya(Wa,Ka-Wa),Wa=Ka}const vo=[Xa,Xa+1>>1,(Xa+1>>1)+1>>1],wo=[Fn,Fn+1>>1,(Fn+1>>1)+1>>1],s1=q*B;let{k:xt,sg:zd}=No(s1,2,!0);if(s1>.25){a.disable(a.BLEND),Ss();let Ve=!0;for(let be=1;be<=xt&&Ve;be++)Ve=Oe(ft[be-1],vo[be-1],wo[be-1],ft[be],vo[be],wo[be],1,0,0,0);Ve&&zd>.3&&(Ve=Oe(ft[xt],vo[xt],wo[xt],ft[3],vo[xt],wo[xt],2,zd,1,0)&&Oe(ft[3],vo[xt],wo[xt],ft[xt],vo[xt],wo[xt],2,zd,0,1)),Ve||(xt=0)}else xt=0;Xi=0,Wi=0,li=0,si=0,ci=0,rt=ft[xt].t;const Zf=ft[xt].w,e0=ft[xt].h,t0=1<<xt;yt[0]=B/t0/Zf,yt[1]=-B/t0/e0,yt[2]=-(qa*B)/t0/Zf,yt[3]=(Fn+Gd*B)/t0/e0,nt[0]=.5/Zf,nt[1]=.5/e0,nt[2]=(vo[xt]-.5)/Zf,nt[3]=(wo[xt]-.5)/e0,Xn(),Oo(8),ya(_,1),rt=kv,a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),_+=1+L;continue}const j=G===9,Y=N>=0&&G!==6&&Gi(G),re=N===0&&G===0&&Bs(_)&&yp(),pe=N===0&&!re,oe=pe?I0(G,_*P):G;let le=oe;pe&&(oe===16||oe===1)&&gs(_*P,c)&&(le=oe===16?T:v);const Ae=E&&N>=0?E[_]:0;let ie=_+1;for(;ie<e&&(f[ie*P+20]|0)===N;){const L=Math.round(f[ie*P+5]);if(L===8||L===14||L===15||L===9!==j||(N<0||Y?L!==G:!j&&Gi(L))||N===0&&G===0&&Bs(ie)!==re||pe&&(G===0||G===11)&&I0(G,ie*P)!==oe||N>=0&&(E?E[ie]:0)!==Ae)break;le!==oe&&!gs(ie*P,c)&&(le=oe),ie++}if(N<0){const L=N!==S;di=!0,D<0&&(D=_);const M=L&&i&&!U.length&&rl.get(_);if(M&&M.end===ie&&!Cs.has(N)&&mu(M.m,2)){S=N,k=!1,_=ie;continue}if(F||(F=!0,bh(D,e)),N!==S&&(k=Vg(_,ie,e,w,t,r,n,K,E),S=N,k&&U.length===0&&Zc>=0&&Cs.has(N)&&(Qc.add(Zc),R.set(N,{bt:rt,map:Float32Array.from(yt),uvc:Float32Array.from(nt)}))),k){U.length===0&&rm(_,ie,Ts,Nr,L);const B=G===6&&f[_*P+23]>0;if(G===6&&!B){let q=_;for(;q<ie;){const ne=Dc(q*P);let ce=q+1;for(;ce<ie&&Dc(ce*P)===ne;)ce++;Oo(qi(ne,To[ne],b)),ya(q,ce-q),q=ce}}else{const q=G===6?6:Gi(G)?G:Rr;Oo(q),ya(_,B?1:ie-_)}}_=ie;continue}const de=ie;if(re){for(;_<ie&&f[_*P+11]===0;)_++;if(_===ie)continue;for(;f[(ie-1)*P+11]===0;)ie--}if(Ne&&O&&U.length===0&&!j&&G!==17&&(N===0||N>ur||He.get(N)?.tex)){const L=X||(X=jc(tl(e)));let M=!1;for(let B=_;B<ie;B++)if(eo(L,B,O)){M=!0;break}if(!M){_=de;continue}}let me=!1,Ie=null,ht=null,Le=null;if(Ae<0){const L=R.get(Ae);L&&(Ie=rt,ht=Float32Array.from(yt),Le=Float32Array.from(nt),rt=L.bt,yt.set(L.map),nt.set(L.uvc),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),bt++,me=!0)}const et=()=>{me&&(rt=Ie,yt.set(ht),nt.set(Le),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,rt||we),bt++)};re?(it=ea,Yt(ea),a.uniform2f(Zl,l/c,s/c),a.uniform1f(es,c),a.uniform1f(ts,s-Ic()),a.uniform1i(rs,Bp())):(pe&&Y&&(le=qi(le,To[le],b)),Oo(Y?le:Rr));const ct=j?null:no(N),A=Q===0||N>_l&&N<=ze,C=!ct||!ct.tex?null:A?ct.tex:bv(J[Q],N,ct);if(!j&&N>ur&&!C){N>ze&&(jt=!0),et(),_=de;continue}if(!j&&N>0&&N<=ur&&!C&&(jt=!0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,C||we),!re){let L;if(!j&&!A&&N>0&&N<=_l){const M=J[Q]&&J[Q].texs?J[Q].texs.get(N):null;M&&M.gamutP3!==void 0&&(L=M.gamutP3)}Td(j?Xe?1:0:k_(N,ct,L)),K0(C&&N>0&&N<=ur&&ct&&ct.mips?ct.mips:1)}j?(a.enable(a.BLEND),a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),ya(_,ie-_),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)):N===0?Zg(_,ie,e):ya(_,ie-_),et(),_=de}Qc.clear(),U.length>0&&(Ke=d,Ne=p,Z[0]=h,Z[1]=m,Z[2]=g,Z[3]=y,a.bindFramebuffer(a.FRAMEBUFFER,Ke)),(i||U.length>0)&&a.disable(a.SCISSOR_TEST),Ne=!1}const ge=new Map,_l=8388608,so=e=>e.kind===1||e.kind===6;function gl(e){e.inPicture&&!H&&Re(e.wid,()=>{Dt=ln=-1,Ze=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&lc(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Ys(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!H&&!e.doc.hidden&&Re(e.wid,()=>ru(e.wid)))}function Af(){for(const e of ge.values())if(e.wid===Q&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function wx(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const i=ot();if((i?e.wgpuView:e.tex&&e.context===a&&e.glGen===Mr)&&!e.videoDirty)return e.videoValid;try{if(i){if(!j_(e,t))return!1}else{if(!a||a.isContextLost()||r>da||n>da||(a.activeTexture(a.TEXTURE1),(!e.tex||e.context!==a||e.glGen!==Mr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=a,e.glGen=Mr,e.tex=Cd(),!e.tex)))return!1;a.bindTexture(a.TEXTURE_2D,e.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),e.gamutP3=a.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Sa++,!0}function vh(e,t){if(!ge.size)return t();kr=$.width,Sr=$.height,Pn=se;const r=tl(e),n=[],i=f;for(const o of ge.values())so(o)&&o.wid===Q&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],s=l*P,c=ge.get(i[s+20]-_l);if(!c||!so(c)||c.wid!==Q||c.clip.style.display==="none")continue;const u=Math.max(0,i[s],i[s+16]),d=Math.max(0,i[s+1],i[s+17]),p=Math.min(kr/se,i[s]+i[s+2],i[s+18]),h=Math.min(Sr/se,i[s+1]+i[s+3],i[s+19]);if(!(p<=u||h<=d))for(const[m,g]of r.tidAt){if(g[0]<=l||r.kind[g[0]]!==5&&r.kind[g[0]]!==6)continue;const y=bm(r,m,e,se,null);if(!y||p<=y[0]||u>=y[2]||h<=y[1]||d>=y[3])continue;const _=c.videoRect,b=!!c.inPicture;c.sampled=!0,c.videoRect=[u,d,p-u,h-d],c.inPicture=c.videoValid=wx(c),b!==c.inPicture&&(Dt=ln=-1,c.inPicture||Sa++),Ot&&!Ze&&(b!==c.inPicture||c.inPicture&&c.videoDirty)&&(Ft.push(c.videoRect),_&&cr&&Ft.push(_)),c.videoDirty=c.doc.hidden,c.inPicture&&n.push(l);break}}for(const o of ge.values())if(!(o.wid!==Q||!o.videoRect||o.sampled)){if(o.inPicture&&(Dt=ln=-1,Sa++),o.inPicture&&Ot&&!Ze){const[l,s,c,u]=o.videoRect;Ft.push(o.videoRect),cr&&Ft.push([l+Qi/se,s+Ji/se,c,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=i[o*P+5]=4;try{return t()}finally{for(const o of n)i[o*P+5]=9,r.f32===i&&(r.kind[o]=9)}}function wh(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const n=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,H||!ge.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,Ys(t),Tx(e,t)),Lt(e),!H&&!r.paused&&!r.ended&&ge.has(e)?i():t.frameGoing=!1},i=()=>{if(H){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,s)=>n(o,s)):t.frameRaf=requestAnimationFrame(()=>n(o))};r.addEventListener("playing",()=>{!H&&!t.frameGoing&&(t.frameGoing=!0,i())})}function yh(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const yx=-5,js=-6;function Eh(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function Ex(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?yx:js}const xl=(e,t,r)=>!H&&ge.get(e)===t&&t.camGen===r;function Mf(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,Eh(t),yh(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,gl(e)}function Th(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&Re(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function $s(e,t,r){Mf(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Ma(e,t,-1),Lt(e)}function Tx(e,t){const r=t.lumaAsk,n=t.el;if(!r||!t.stream||!xl(e,t,r.gen)||!(n.readyState>=2))return;const i=n.videoWidth|0,o=n.videoHeight|0;if(i<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(i,o)):1,s=Math.max(1,Math.round(i*l)),c=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==s&&(u.width=s),u.height!==c&&(u.height=c);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(n,0,0,s,c);const p=d.getImageData(0,0,s,c).data,h=new Uint8Array(s*c);for(let m=0,g=0;m<h.length;m++,g+=4)h[m]=77*p[g]+150*p[g+1]+29*p[g+2]>>8;t.luma={data:h,w:s,h:c}}catch{return}t.lumaAsk=null,x.requestFrame()}function Rh(e,t){const r=++t.camGen;Mf(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,Th(t),Lt(e);const n=Un.navigator||(typeof navigator<"u"?navigator:null),i=n?n.mediaDevices:null;if(Un.isSecureContext===!1||!i||typeof i.getUserMedia!="function"){$s(e,t,js);return}const o=l=>{try{return Promise.resolve(i.getUserMedia(l))}catch(s){return Promise.reject(s)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(xl(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!xl(e,t,r)){Eh(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{xl(e,t,r)&&t.stream===l&&$s(e,t,js)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,Th(t),t.el.srcObject=l;const c=()=>{xl(e,t,r)&&t.stream===l&&$s(e,t,js)};let u;try{u=t.el.play?.()}catch{c();return}u&&typeof u.catch=="function"&&u.catch(c),Lt(e)},l=>{xl(e,t,r)&&$s(e,t,Ex(l))})}let Ah=0,Rx=0,Hn=null;function Hu(){if(!Hn){Hn=De.createElement("div"),Hn.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",De.body.insertBefore(Hn,De.body.firstChild);const e=$||De.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Hn}const Ax=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),Mx=`<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};Object.defineProperty(window,'mbuiHost',{configurable:true,get:function(){return window.invarHost},set:function(v){window.invarHost=v}});addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>`,Vu=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},Mh=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of ge.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Vu(t),x.requestFrame())};window.addEventListener("message",Mh);const kf=e=>`${x.siteName||"mbui"}-preview-${e}`,kx=e=>e.startsWith(kf("")),Yu=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},Sf=(e,t)=>{e.bridged!==!1&&Yu(e,{said:JSON.stringify(t)})},Sx=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},Fx=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),Dx=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Yu(e,{gone:t.id})):t.type==="socket"?Sf(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?Sf(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?Sf(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&Sf(e,{p:"sendBinary",sid:t.sid,b64:Sx(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Yu(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},co=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},Ff=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:kf("nav"),action:t,path:r},e.origin)},kh=e=>{if(!(typeof e.data?.type!="string"||!kx(e.data.type)))for(const t of ge.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(kf("").length);if(r==="ready"&&!t.port){const{port1:n,port2:i}=new MessageChannel;t.port=n,n.onmessage=o=>Dx(t,o.data),e.source.postMessage({type:kf("port"),streams:!0},t.origin,[i])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",kh);let Aa=null,Tn=[];const Lx=e=>e.kind===3&&e.seen&&e.touch!=="through",ju=()=>{if(!$||!Ol)return;const e=[...ge.values()].filter(r=>(r.wid||0)===Q&&Lx(r));$.style.pointerEvents=e.length?"none":"",e.length&&!Aa&&(Aa=De.createElement("div"),Aa.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",De.body.insertBefore(Aa,Hu()),Ol(Aa));const t=e.flatMap(r=>r.covers);for(;Tn.length>t.length;)Tn.pop().remove();t.forEach(([r,n,i,o],l)=>{Tn[l]||(Tn[l]=De.createElement("div"),Tn[l].style.cssText="position:fixed;z-index:2;touch-action:none",De.body.appendChild(Tn[l]),Ol(Tn[l])),Object.assign(Tn[l].style,{left:r+"px",top:n+"px",width:i-r+"px",height:o-n+"px"})})},Df=e=>{(e===0||Mi(e))&&Re(e,ju)};x.viewSiteNext=e=>{const t=ge.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=ge.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},x.viewSiteHead=(e,t,r,n)=>{const i=ge.get(e);!i||i.kind!==3||co(i,{id:t,head:{status:r,headers:JSON.parse(n)}})},x.viewSiteChunk=(e,t,r)=>{const n=ge.get(e);if(!n||n.kind!==3)return;const i=new Uint8Array(r);co(n,{id:t,chunk:i},[i.buffer])},x.viewSiteEnd=(e,t,r)=>{const n=ge.get(e);!n||n.kind!==3||co(n,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=ge.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=ge.get(e);r&&r.kind===3&&Ff(r,"go",t)},x.viewTell=(e,t,r)=>{const n=ge.get(e);if(n&&t===5){n.clip.style.zIndex=String(++Ah);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",Df(n.wid||0);else if(t===4){const i=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<i.length;o+=4)n.covers.push(i.slice(o,o+4));Df(n.wid||0)}else if(t===7){const[i,o,l,s,c]=JSON.parse(r);if(o==="open")co(n,{type:"socket-open",sid:i,protocol:l});else if(o==="text")co(n,{type:"socket-message",sid:i,text:l});else if(o==="binary"){const u=Fx(l);co(n,{type:"socket-message",sid:i,binary:u},[u.buffer])}else o==="close"&&co(n,{type:"socket-close",sid:i,code:l,reason:s,failed:c})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),Vu(n))};const Ma=(e,t,r)=>{t.ready||!ge.has(e)||(t.ready=!0,Ce(ap,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==6&&!(e===3&&x.siteFrame)||e===6&&t!=="front"&&t!=="back")return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),c=t.slice(s+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(c)?null:JSON.parse(c)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(p=>p==="media_ask"||p==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,s),!d||/[\r\u0000]/.test(t))return 0}const n=++Rx,i=s=>(De||document).createElement(s),o=i("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===6?"#000":"#fff");const l={kind:e,clip:o,wid:Q,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(Ax(l),e===1){const s=i("video");s.playsInline=!0;for(const c of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(c,()=>Ys(l));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=s.duration*1e3,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Lt(n)}),s.addEventListener("loadeddata",()=>{l.info[6]=1,Ma(n,l,1),Lt(n)}),s.addEventListener("error",()=>{l.state<0||(l.state=s.error?.code===4||s.error?.code===3?-4:-1,Ma(n,l,-1),Lt(n))});for(const c of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(c,()=>Lt(n));s.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const c=l.pendingSeek;l.pendingSeek=null;const u=Math.max(0,c.ms/1e3);c.near&&typeof s.fastSeek=="function"?s.fastSeek(u):s.currentTime=u}Lt(n)}),wh(n,l,s),l.el=s,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=c=>{const u={id:++l.nextRead,offset:c,length:4194304};l.reads.push(u),l.waiting.set(u.id,u),l.ready||Ce(ap,n,0),x.requestFrame()},l.ask(0)}else if(e===6){const s=i("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const d of["loadeddata","emptied","resize"])s.addEventListener(d,()=>Ys(l));l.id=n,s.addEventListener("error",()=>{l.stream&&ge.get(n)===l&&$s(n,l,js)});const c=()=>{!l.stream||!s.videoWidth||!s.videoHeight||(l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Lt(n))};s.addEventListener("loadedmetadata",c),s.addEventListener("resize",c);const u=()=>{!l.stream||s.error||l.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(l.state=1,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,l.info[6]=1,Ma(n,l,1),Lt(n))};s.addEventListener("loadeddata",u),s.addEventListener("playing",u),wh(n,l,s),l.el=s,l.front=t==="front",l.mirrored=l.front,l.camGen=0,l.stream=null}else if(e===3){const s=i("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const c=new URL(x.siteFrame,location.href);l.origin=c.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},c.searchParams.set("n",l.nonce),c.searchParams.set("path",t),s.src=c.href,s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ma(n,l,1),Lt(n)}),s.addEventListener("error",()=>{l.state=-1,Ma(n,l,-1),Lt(n)}),l.el=s}else{const s=i("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ma(n,l,1),l.there=!0,Vu(l),Lt(n)}),s.addEventListener("error",()=>{l.state=-1,Ma(n,l,-1),Lt(n)}),l.said=[],l.scripts=[],l.there=!1,s.srcdoc=Mx+t,l.info[5]=new TextEncoder().encode(t).length,l.el=s}return o.appendChild(l.el),o.style.zIndex=String(++Ah),l.layer=Hu(),l.doc=De,l.layer.appendChild(o),ge.set(n,l),e===6&&Rh(n,l),n},x.viewPlace=(e,t,r,n,i,o,l,s,c,u,d=0,p=0,h=0,m=0)=>{const g=ge.get(e);if(!g)return;const y=Hu();if(g.layer!==y){const R=g.wid||0;if(so(g)&&gl(g),g.wid=Q,g.layer=y,g.doc!==De)if(g.doc=De,g.kind===3){g.port&&(g.port.close(),g.port=null);try{const S=new URL(g.el.src,location.href);S.searchParams.set("path",g.at&&g.at.path||"/"),g.el.src=S.href}catch{}}else g.kind===2&&(g.there=!1);y.appendChild(g.clip),R!==Q&&Df(R)}so(g)&&!u&&g.inPicture&&Ys(g),Object.assign(g.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,s-o)+"px",height:Math.max(0,c-l)+"px",display:u?"block":"none"});const _=Math.max(0,Math.min(n,i)/2),b=1.5/(se||1),T=R=>{const S=Math.min(Math.abs(R),_);if(!(S>0))return 0;const k=R<0?0:Math.min(Math.max((_-S)/(.25*S),0),1),F=2+.8284271247461903*k,D=Math.min(S*(1+.25*k),_),U=(Math.SQRT2*D*(1-2**(-1/F))*.995-b)/(Math.SQRT2-1);return Math.max(0,Math.min(U,S*(1-1.5*Math.sqrt(b/S))))},v=[d,p,h,m].map(T),w=v.some(R=>R>0);g.kind===6&&g.mirrored&&v.splice(0,4,v[1],v[0],v[3],v[2]);const E=g.scale||1;if(Object.assign(g.el.style,{left:t-o+"px",top:r-l+"px",width:n/E+"px",height:i/E+"px",borderRadius:w?v.map(R=>R/E+"px").join(" "):"",overflow:w?"hidden":""}),(g.kind===3||g.kind===6)&&(g.placed=[t,r,n,i,o,l,s,c,u,d,p,h,m]),g.kind===3&&(g.el.style.transform=E===1?"":`scale(${E})`,g.seen=u&&s>o&&c>l?[o,l,s,c]:null,ju()),u&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const R=se||1,S=g.el.getBoundingClientRect(),k=g.clip.getBoundingClientRect(),F=$||(De||document).querySelector("canvas"),D=F?F.getBoundingClientRect():{left:0,top:0},U=W=>W.toFixed(4),V=(Un.getComputedStyle?Un:window).getComputedStyle(g.el),K=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(W=>parseFloat(V[W])||0);x.log(`VIEWAT ${e} ${U((S.left-D.left)*R)} ${U((S.top-D.top)*R)} ${U(S.width*R)} ${U(S.height*R)} ${U((k.left-D.left)*R)} ${U((k.top-D.top)*R)} ${U((k.right-D.left)*R)} ${U((k.bottom-D.top)*R)} ${U(Math.max(...K)*R)} ${K.map(W=>U(W*R)).join(" ")}`)}},x.viewClose=e=>{const t=ge.get(e);t&&(ge.delete(e),Lf(t),t.kind===1&&(yh(t),gl(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===6&&(t.camGen++,Mf(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),Df(t.wid||0))},x.viewControl=(e,t,r)=>{const n=ge.get(e);if(n&&n.kind===3){t===5?Ff(n,"back"):t===6?Ff(n,"forward"):t===7?Ff(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&x.viewPlace(e,...n.placed));return}if(n&&n.kind===6){if(t===30){const o=r>0;o!==n.front&&(n.front=o,Rh(e,n));return}if(t===31){n.luma=null,n.lumaAsk=n.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:n.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!n||n.kind!==1)return;const i=(o,l)=>{const s=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(s):n.el.currentTime=s};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,i(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,i(r,o))}else t===4?n.el.playbackRate=r:t===10?n.el.volume=Math.max(0,Math.min(1,r)):t===21?(Lf(n),Sh(e,n,Dh(n))):t===22?Px(e,n,r):t===23&&Lf(n)};function Sh(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const n=t.grabGen,i=t.still?1:-1;queueMicrotask(()=>{!H&&xe&&ge.get(e)===t&&t.grabGen===n&&xe(R1,e,i)})}function Lf(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function Px(e,t,r){Lf(t);const n=t.grabGen,i=l=>{!H&&ge.get(e)===t&&t.grabGen===n&&Sh(e,t,l)},o=()=>i(null);try{const l=Fh(t,r);if(!l){o();return}l.toBlob(s=>{s?s.arrayBuffer().then(c=>i(new Uint8Array(c))).catch(o):o()},"image/jpeg",.9)}catch{o()}}x.viewText=(e,t)=>{const r=ge.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},x.viewStill=e=>{const t=ge.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return Dh(t)},x.viewLuma=e=>{const t=ge.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function Fh(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,n=(r.tagName||"").toUpperCase();if(n!=="VIDEO"&&n!=="CANVAS"||n==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const i=n==="VIDEO"?r.videoWidth|0:r.width|0,o=n==="VIDEO"?r.videoHeight|0:r.height|0;if(i<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(i,o)):1,s=Math.max(1,Math.round(i*l)),c=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=s,u.height=c;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(s,0),d.scale(-1,1)),d.drawImage(r,0,0,s,c),u):null}function Dh(e){try{const t=Fh(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),n=r.indexOf(",");if(n<0)return new Uint8Array(0);const i=atob(r.slice(n+1)),o=new Uint8Array(i.length);for(let l=0;l<i.length;l++)o[l]=i.charCodeAt(l);return o}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=ge.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,i=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=i+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const $u=new Float64Array(10);function Lt(e){const t=ge.get(e);if(!t)return;const r=x.viewInfo(e,$u);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,i)=>n===$u[i])||(t.stoodState=r,t.stoodSaid=Array.from($u),Ce(k1,e,0))}x.viewReadNext=(e,t)=>{const r=ge.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},x.viewReadAnswer=(e,t,r,n,i)=>{const o=ge.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!i||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Ma(e,o,-1),Lt(e);return}const s=new Uint8Array(r);if(o.parts.push(s),o.have+=s.length,l.got=(l.got||0)+s.length,o.info[5]=o.have,Lt(e),n>=0&&(o.total=n),!i){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const He=new Map;let Qu=0;function Cx(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),i=r.getUint32(12,!0);return n<=0||i<=0||n>16384||i>16384||n*i*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:i,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*i*4)}}function Lh(e,t,r,n,i,o,l,s){const c=t*r,u=c*2;for(let d=l;d<s;d++){const p=d*r,h=(d+1)*r,m=Math.floor(p/o),g=Math.floor((h-1)/o),y=d*i*4;for(let _=0;_<i;_++){const b=_*t,T=(_+1)*t,v=Math.floor(b/i),w=Math.floor((T-1)/i),E=v===w?t:(v+1)*i-b,R=v===w?0:T-w*i;let S=0,k=0,F=0,D=0;for(let X=m;X<=g;X++){const N=X*o>p?X*o:p,j=((X+1)*o<h?(X+1)*o:h)-N,Y=X*t*4,re=Y+v*4;let pe=e[re]*E,oe=e[re+1]*E,le=e[re+2]*E,Ae=e[re+3]*E;if(v+1<w){let ie=0,de=0,me=0,Ie=0;for(let ht=v+1;ht<w;ht++){const Le=Y+ht*4;ie+=e[Le],de+=e[Le+1],me+=e[Le+2],Ie+=e[Le+3]}pe+=ie*i,oe+=de*i,le+=me*i,Ae+=Ie*i}if(w>v){const ie=Y+w*4;pe+=e[ie]*R,oe+=e[ie+1]*R,le+=e[ie+2]*R,Ae+=e[ie+3]*R}S+=pe*j,k+=oe*j,F+=le*j,D+=Ae*j}let U=Math.floor((D*2+c)/u);U>255&&(U=255);let V=Math.floor((S*2+c)/u),K=Math.floor((k*2+c)/u),W=Math.floor((F*2+c)/u);V>U&&(V=U),K>U&&(K=U),W>U&&(W=U);const O=y+_*4;n[O]=V,n[O+1]=K,n[O+2]=W,n[O+3]=U}}}function Dv(e,t,r,n,i){const o=new Uint8Array(n*i*4);if(n<=t&&i<=r)return Lh(e,t,r,o,n,i,0,i),o;const l=t/n,s=r/i;for(let c=0;c<i;c++){const u=(c+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,h=u<0||u>=r-1?0:u-d,m=1-h,g=d*t*4,y=p*t*4,_=c*n*4;for(let b=0;b<n;b++){const T=(b+.5)*l-.5,v=T<0?0:T>=t?t-1:Math.floor(T),w=v+1<t?v+1:t-1,E=T<0||T>=t-1?0:T-v,R=1-E,S=g+v*4,k=g+w*4,F=y+v*4,D=y+w*4,U=R*m,V=E*m,K=R*h,W=E*h;let O=Math.round(e[S+3]*U+e[k+3]*V+e[F+3]*K+e[D+3]*W);O<0?O=0:O>255&&(O=255);const X=_+b*4;for(let N=0;N<3;N++){let G=Math.round(e[S+N]*U+e[k+N]*V+e[F+N]*K+e[D+N]*W);G<0?G=0:G>O&&(G=O),o[X+N]=G}o[X+3]=O}}return o}async function Ju(e,t,r,n,i,o){const l=new Uint8Array(n*i*4),s=262144,c=Math.max(1,Math.ceil(r/i)),u=Math.max(1,t*c);if(u<=s){const g=Math.max(1,Math.min(i,Math.floor(s/u)));for(let y=0;y<i;y+=g){if(await new Promise(_=>setTimeout(_,0)),!o())return null;Lh(e,t,r,l,n,i,y,Math.min(i,y+g))}return l}const d=t*r,p=d*2,h=Math.max(1,Math.floor(s/Math.max(1,t))),m=new Float64Array(n*4);for(let g=0;g<i;g++){const y=g*r,_=(g+1)*r,b=Math.floor(y/i),T=Math.floor((_-1)/i);m.fill(0);for(let w=b;w<=T;w+=h){if(await new Promise(R=>setTimeout(R,0)),!o())return null;const E=Math.min(T,w+h-1);for(let R=w;R<=E;R++){const S=R*i>y?R*i:y,F=((R+1)*i<_?(R+1)*i:_)-S,D=R*t*4;for(let U=0;U<n;U++){const V=U*t,K=(U+1)*t,W=Math.floor(V/n),O=Math.floor((K-1)/n),X=W===O?t:(W+1)*n-V,N=W===O?0:K-O*n,G=D+W*4;let j=e[G]*X,Y=e[G+1]*X,re=e[G+2]*X,pe=e[G+3]*X;if(W+1<O){let le=0,Ae=0,ie=0,de=0;for(let me=W+1;me<O;me++){const Ie=D+me*4;le+=e[Ie],Ae+=e[Ie+1],ie+=e[Ie+2],de+=e[Ie+3]}j+=le*n,Y+=Ae*n,re+=ie*n,pe+=de*n}if(O>W){const le=D+O*4;j+=e[le]*N,Y+=e[le+1]*N,re+=e[le+2]*N,pe+=e[le+3]*N}const oe=U*4;m[oe]+=j*F,m[oe+1]+=Y*F,m[oe+2]+=re*F,m[oe+3]+=pe*F}}}const v=g*n*4;for(let w=0;w<n;w++){const E=w*4;let R=Math.floor((m[E+3]*2+d)/p);R>255&&(R=255);let S=Math.floor((m[E]*2+d)/p),k=Math.floor((m[E+1]*2+d)/p),F=Math.floor((m[E+2]*2+d)/p);S>R&&(S=R),k>R&&(k=R),F>R&&(F=R);const D=v+w*4;l[D]=S,l[D+1]=k,l[D+2]=F,l[D+3]=R}}return l}function Pf(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function ka(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function Qs(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const Ux=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function Nx(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return Ux.some(r=>r.test(t))}async function Ix(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const i=t>0?Math.min(t,300):300;return[i,i]}async function Ph(e,t){const r=await Nx(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,i=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((m,g)=>{o.onload=m,o.onerror=()=>g(new Error("image did not load")),o.src=i}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,s=o.naturalHeight||o.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await Ix(n,t)}const c=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*c)),d=Math.max(1,Math.round(s*c)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(s),blob:n}}finally{URL.revokeObjectURL(i)}}async function Cf(e,t,r){const n=He.get(e),i=ArrayBuffer.isView(t);if(i){const o=Cx(t);if(o!==null){const l=n.gen=(n.gen||0)+1,s=()=>He.get(e)===n&&n.gen===l;if(await Promise.resolve(),!s())return;if(!o.ok){n.state=-1,Ce(je,e,-1),x.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(te==="pending"&&(await x.ready,!s()||H))return;if(te==="none"){n.state=-1,Ce(je,e,-1),x.requestFrame();return}if(te==="webgpu"){if(!ot()){n.state=0,n.lostRecoverable=!0;return}const y=_e.device.limits&&_e.device.limits.maxTextureDimension2D||4096,_=r>0?Math.min(r,y):y;let b=o.w,T=o.h,v=o.pixels;if(Math.max(b,T)>_){const R=_/Math.max(b,T);if(b=Math.max(1,Math.min(_,Math.round(o.w*R))),T=Math.max(1,Math.min(_,Math.round(o.h*R))),v=await Ju(o.pixels,o.w,o.h,b,T,s),v===null||!s())return;if(!ot()){n.state=0,n.lostRecoverable=!0;return}}const w=v!==o.pixels;if(w){const R=Fd(n,v.byteLength);if(R==="fallback")return;if(R==="fail"){n.state=-1,Ce(je,e,-1),x.requestFrame();return}}const E=Y_(b,T,v);if(E?Object.assign(n,{state:1,tex:null,wgpuTex:E.tex,wgpuView:E.view,w:b,h:T,ow:o.w,oh:o.h,mips:E.mips,gamutP3:0,cpuPixels:v,cpuPixelsOwned:w,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(w&&(It=Math.max(0,It-v.byteLength)),n.state=-1),!s())return;Ce(je,e,n.state),x.requestFrame();return}let c=Qr();if(!c||c.isContextLost&&c.isContextLost()){n.state=-1,n.lostRecoverable=!0,Ce(je,e,-1),x.requestFrame();return}const u=Pf(c),d=r>0?Math.min(r,u):u;let p=o.w,h=o.h,m=o.pixels;if(Math.max(p,h)>d){const y=d/Math.max(p,h);if(p=Math.max(1,Math.min(d,Math.round(o.w*y))),h=Math.max(1,Math.min(d,Math.round(o.h*y))),m=await Ju(o.pixels,o.w,o.h,p,h,s),m===null||!s())return;if(c=Qr(),!c||c.isContextLost&&c.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}ka(c);const g=c.createTexture();if(g){if(c.bindTexture(c.TEXTURE_2D,g),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,p,h,0,c.RGBA,c.UNSIGNED_BYTE,m),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.generateMipmap(c.TEXTURE_2D),!!(c.isContextLost&&c.isContextLost())){c.deleteTexture(g),n.state=0,n.lostRecoverable=!0;return}Qs(c)?(c.deleteTexture(g),n.state=-1):(Object.assign(n,{state:1,tex:g,w:p,h,ow:o.w,oh:o.h,mips:bs(p,h),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),jf(e))}else{if(c.isContextLost&&c.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!s())return;const u=Qr();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!s())return;Ce(je,e,n.state),x.requestFrame();return}}try{const o=i?new Blob([t]):t;let l,s,c,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:s,oh:c,blob:u}=await Ph(o,r));else{let h=null;try{h=await createImageBitmap(o)}catch{h=null}if(h){l=h,s=l.width,c=l.height;const m=Math.max(s,c),g=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(g<1){const y=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*g)),resizeHeight:Math.max(1,Math.round(c*g)),resizeQuality:"high"});l.close(),l=y}}else({bmp:l,ow:s,oh:c,blob:u}=await Ph(o,r))}if(!He.has(e)||te==="pending"&&(await x.ready,!He.has(e)||H))return l.close();if(te==="none"){l.close(),n.state=-1,Ce(je,e,-1),x.requestFrame();return}if(te==="webgpu"){if(!ot()){l.close(),n.state=0,n.lostRecoverable=!0;return}const h=l.width*l.height*4;n.blob=u,n.maxPx=r;const m=Fd(n,h);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),n.state=-1,Ce(je,e,-1),x.requestFrame();return}const g=sv(l),y=g?iv(l):null;l.close(),!g||!y?(It=Math.max(0,It-h),g&&g.tex&&lc(g.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:g.w,h:g.h,ow:s,oh:c,mips:g.mips,gamutP3:g.gamutP3?1:0,cpuPixels:y,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Ce(je,e,n.state),x.requestFrame();return}const d=Qr(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:p,w:l.width,h:l.height,ow:s,oh:c,mips:bs(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),jf(e),l.close()}catch{if(!He.has(e))return;n.state=-1}Ce(je,e,n.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++Qu;return He.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>Cf(r,n,t)).catch(()=>{const n=He.get(r);!n||n.state!==0||(n.state=-1,Ce(je,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++Qu;return He.set(r,{state:0}),Cf(r,e,t),r},x.imageInfo=(e,t)=>{const r=He.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=He.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let c=0;c<s;c++)t[c]=r.cpuPixels[c];return 1}if(!r.tex)return 0;const n=Qr();if(!n)return 0;const i=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,s);for(let c=0;c<s.length;c++)t[c]=s[c]}return n.bindFramebuffer(n.FRAMEBUFFER,i),n.deleteFramebuffer(o),l?1:0},x.imageFree=e=>{const t=He.get(e);if(t&&(t.wgpuTex&&(lc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(It=Math.max(0,It-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Qr();r&&r.deleteTexture(t.tex)}He.delete(e),Co.delete(je+":"+e),Oa(e)};const Zu=4096,bl=new Map;let Bx=0;x.pdfProvider=null;function Ch(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=He.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Qr(),n=ot()?_e.device.limits&&_e.device.limits.maxTextureDimension2D||Zu:r?Pf(r):Zu,i=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(i,n,Zu));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const s=He.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}if(te==="pending"){await x.ready;const m=He.get(t.id);if(!m||m!==s||m.gen!==t.gen||e.closed||H)return}if(te==="none"){s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}if(te==="webgpu"){if(!ot()){s.state=0,s.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),g=Fd(s,m.byteLength);if(g==="fallback")return;if(g==="fail"){s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const y=Y_(l.w,l.h,m);if(!y){It=Math.max(0,It-m.byteLength),s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const _=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),b=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:y.tex,wgpuView:y.view,w:l.w,h:l.h,ow:_,oh:b,mips:y.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),Ce(je,t.id,1),x.requestFrame();return}const c=Qr();if(!c||c.isContextLost&&c.isContextLost()){s.state=0,s.lostRecoverable=!0;return}ka(c);const u=c.createTexture();if(!u){if(c.isContextLost&&c.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(c.bindTexture(c.TEXTURE_2D,u),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,l.w,l.h,0,c.RGBA,c.UNSIGNED_BYTE,d),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.generateMipmap(c.TEXTURE_2D),c.isContextLost&&c.isContextLost()){c.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(Qs(c)){c.deleteTexture(u),s.state=-1,Ce(je,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),h=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:h,mips:bs(l.w,l.h),gamutP3:0,lostRecoverable:!1}),jf(t.id),Ce(je,t.id,1),x.requestFrame()},()=>{const l=He.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Ce(je,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,Ch(e)})}function ed(e,t){const r=bl.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Ce(je,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),Ch(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++Bx,n=typeof AbortController=="function"?new AbortController:null,i={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return bl.set(r,i),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(i.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){i.state=-1,i.pages=-1,Ce(Ac,r,-1),x.requestFrame();return}i.handle=o.handle!==void 0?o.handle:r,i.pages=o.pages,i.sizes=o.sizes,i.state=1,Ce(Ac,r,1),x.requestFrame()},()=>{i.closed||(i.state=-1,i.pages=-1,Ce(Ac,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=bl.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=bl.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const n=++Qu,i={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return He.set(n,i),ed(n,i),n},x.pdfClose=e=>{const t=bl.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const i=He.get(n.id);i&&i.gen===n.gen&&(i.state=-1,Ce(je,n.id,-1))}if(bl.delete(e),Co.delete(Ac+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const ur=4194304,Ox=5e3,Gx=2e3,zx=.95,qx=60,Xx=.04,Wx=500,Kx=200,Hx=10,Vx=180,zt=new Map;let Yx=0,Sa=0;const jx=1500;let Uf=!1;const Uh=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(Uf=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,n=null;const i=()=>{r||(r=!0,n!==null&&(typeof clearTimeout=="function"&&clearTimeout(n),n=null),t())};typeof setTimeout=="function"&&(n=setTimeout(()=>{n=null,i()},jx));try{e.then(o=>{Uf=!!(o&&o.supported),i()},()=>{i()})}catch{i()}})})();x.h264Here=()=>Uf?1:0;const Rn=e=>String(e),Nh=3;function Vn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),x.requestFrame()}}function $x(e,t,r){const n=r-t/1e3;let i=r-e.lastArrivalMs>=Kx;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>Wx&&(e.samples=[],e.lows=[],e.holdMs=0,i=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:n,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-Ox;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const c=e.lows[0].offset;s.late=n-c;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-Gx;p--)u.push(e.samples[p].late);u.sort((p,h)=>p-h);const d=Math.min(qx,u[Math.floor(zx*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*Xx),e.lastArrivalMs=r,{base:c,immediate:i}}function td(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function Qx(e,t){let r=0;for(;r<e.paced.length&&td(e,e.paced[r],t);)r++;return r}function Ih(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function Jx(e,t,r,n,i){return e<=2?"idle":e>Hx||i>Vx?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function Bh(e,t,r=0){let n=Qx(e,t);const i=Jx(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(i==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),i!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=Ih(o,t);Vn(e,l>0?`d ${Rn(o.ts)} ${l}`:`d ${Rn(o.ts)}`)}while(i==="overrun"&&n>2);n<=2&&(e.backlogSince=null),i==="catchUp"&&(e.lastCatchUp=t)}}function Oh(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=Ih(t,r);Vn(e,n>0?`f ${Rn(t.ts)} ${t.w} ${t.h} ${n}`:`f ${Rn(t.ts)} ${t.w} ${t.h}`)}function Gh(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>Zx(e)))}function Zx(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();Bh(e,t,1);let r=!1;e.paced.length&&td(e,e.paced[0],t)&&(Oh(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&Gh(e)}function eb(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),Bh(e,r),n&&e.paced.length&&td(e,e.paced[0],r)&&Oh(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Gh(e)}function tb(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function rd(e){const t=e.decodedSinceStart>0;if(Js(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=Nh){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}Vn(e,"b")}function zh(e){if(Js(e),!e.config||e.closed||!Uf||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const i=n.timestamp;for(;e.inside.length&&e.inside[0]<=i;)e.inside.shift();const o=e.arrivals.get(i);o&&e.arrivals.delete(i);for(const s of e.arrivals.keys())if(s<i)e.arrivals.delete(s);else break;const l=performance.now();eb(e,{ts:i,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-i/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),rd(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=Nh&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Js(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&Vn(e,"d "+Rn(t)),e.inside=[],tb(e),e.needKey=!0}x.streamOpen=()=>{const e=++Yx;return zt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},x.streamH264=(e,t,r,n)=>{const i=zt.get(e);if(!i)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<o.length;d++)s+=l(o[d]);const c=o.length>=4&&o[0]===1?`${r}x${n}:${s}`:null,u=c!==i.configKey;i.configKey=c,i.config=c?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(i.failStreak=0,i.configBad=!1),!i.config||i.configBad?Js(i):zh(i)},x.streamFrame=(e,t,r,n)=>{const i=zt.get(e);if(!i)return;if(i.decoder&&i.decoder.state==="closed"&&rd(i),!i.decoder&&(!r||!i.config||i.configBad||!zh(i))||i.needKey&&!r)return Vn(i,"d "+Rn(n));i.needKey=!1;const o=performance.now(),l=$x(i,n,o);i.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{i.inside.push(n),i.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{i.inside=i.inside.filter(c=>c!==n),i.arrivals.delete(n),Vn(i,"d "+Rn(n)),rd(i);return}i.inside.length>=2&&Vn(i,"d "+Rn(i.inside.shift()))},x.streamFlush=(e,t)=>{const r=zt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Js(r))},x.streamJpeg=(e,t,r)=>{const n=zt.get(e);if(!n)return;const i=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(i).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),Vn(n,`f ${Rn(r)} ${o.width} ${o.height}`)},()=>Vn(n,"d "+Rn(r))))},x.streamNext=e=>{const t=zt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function vl(e){if(!e.shown)return;if(te==="webgpu"){ot()&&j_(e);return}const t=Qr();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown),e.gamutP3=t.unpackColorSpace==="display-p3"?1:0)}x.streamShow=(e,t)=>{const r=zt.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const i=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==i&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=i.frame,r.shownGen=(r.shownGen||0)+1,Sa++,vl(r)},x.streamClose=e=>{const t=zt.get(e);if(t){Js(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(lc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Qr();r&&r.deleteTexture(t.tex)}zt.delete(e),Sa++,Oa(ur+e)}};const rb=new Intl.Segmenter(void 0,{granularity:"grapheme"}),Fa=document.createElement("canvas").getContext("2d"),nd=16384,nb=512,qh=64,wr=new Map,bi=new Map,wl=new Map;let Qt=0,yl=0;const ad=new Map,Xh=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Da=[];let Zs=0,qe=null;const ab=1024,Wh=8*1024*1024,ib=1024,ob=32,lb=5,sb=3,Kh=120,cb=.5,Hh=120,fb=150,yr=new Map;let El=0;const Yr=new Set;let fo=0,uo=0,Vh=0,La=null;const Pa=document.createElement("canvas"),Tl=Pa.getContext("2d",{willReadFrequently:!0});Pa.width=Pa.height=0;let Nf="",ec="";const id=e=>{e!==Nf&&(Fa.font=e,Nf=e)},Yn=new Set,Rl=e=>{const t=e>>8&31;return t?Yn.has(t)?t:0:e&2?Yn.has(3)?3:0:e&4?0:e&16&&Yn.has(2)?2:Yn.has(1)?1:0},Al=new Map,ub=e=>{const t=Al.get(e)||0;return t>0&&t!==e&&Yn.has(t)?`"mbface${t}", `:""},Ml=(e,t,r)=>{const n=r&2?u1:r&4?f1:c1,i=Rl(r),o=i&&r&32?od(r):null,l=o&&gb(i,o)?`"mbface${i}${o.suffix}", `:"",s=i&&r&64&&xb(i)?`"mbface${i}n", `:"",c=i?ub(i):"";return`${r&1?"italic ":""}${t} ${e}px ${i?`${l}${s}"mbface${i}", ${c}${n}`:n}`},Ca=new Map,An=new Map,po=[{suffix:"t",feats:'"tnum" 1',kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',kind:3,faces:new Map,cjk:new Map}],od=e=>po[e&64?1:0],Yh=e=>{if(!(e&32))return!1;const t=Rl(e);return t!==0&&od(e).faces.get(t)===!0},db=(e,t,r)=>{const n=nc(e,t);return n.featureSettings=n.featureSettings?`${n.featureSettings}, ${r.feats}`:r.feats,n},ld=(e,t,r)=>{try{return new FontFace(`mbface${e}${r.suffix}`,t.src,db(e,t.weight,r))}catch{return null}},pb=e=>po.filter((t,r)=>t.faces.has(e)||r===0&&e<tc),jh=(e,t,r)=>Promise.all(r.map(n=>{const i=ld(e,t,n);return i?i.load().then(()=>[n,i],()=>[n,null]):[n,null]})),$h=(e,t,r,n,i)=>{for(const[o,l]of r)l&&Fl(e,t,o.kind,l,n,i)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},mb=(e,t,r,n,i)=>{const o=ld(e,t,r);return o?o.load().then(()=>Fl(e,t,r.kind,o,n,i),()=>!1):Promise.resolve(!1)},hb=(e,t,r,n,i)=>{(Pt.get(e)||0)===r&&(n?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(n||i)&&(Sl(e),Er(),x.requestFrame()))},_b=(e,t,r)=>{const n=Ua.get(e);return(n||[]).map(([i,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=new FontFace(`mbface${e}${t.suffix}`,i,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(Pt.get(e)||0)!==r||Ua.get(e)!==n?!1:(Dl.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},If=(e,t,r)=>{const n=Ua.get(e);if(!n)return Promise.resolve([]);const i=t.cjk.get(e);if(i&&i.gen===r&&i.files===n)return i.all;const o=Promise.all(_b(e,t,r));return t.cjk.set(e,{gen:r,files:n,all:o}),o},gb=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const n=Pt.get(e)||0,i=vi.get(e)||0,o=[...Ca.get(e)||[]];return Promise.all([Promise.all(o.map(l=>mb(e,l,t,n,i))),If(e,t,n)]).then(([l,s])=>{hb(e,t,n,l.some(Boolean),s.some(Boolean))},()=>{}),!1},xb=e=>{const t=An.get(e);if(t!==void 0)return t;An.set(e,!1);const r=Pt.get(e)||0,n=vi.get(e)||0,i=Ua.get(e),o=[...Ca.get(e)||[]];let l=!1;const s=o.map(c=>{const u=nc(e,c.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=new FontFace(`mbface${e}n`,c.src,u);return d.load().then(()=>{Fl(e,c,1,d,r,n)&&(Sl(e),l=!0)},()=>{})});for(const[c,,u]of i||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=new FontFace(`mbface${e}n`,c,d);s.push(p.load().then(()=>{(Pt.get(e)||0)===r&&Ua.get(e)===i&&(Dl.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(Pt.get(e)||0)===r&&(l?(An.set(e,!0),Sl(e),Er(),x.requestFrame()):An.get(e)===!1&&(An.set(e,!0),Er(),x.requestFrame()))},()=>{}),!1},bb=(e,t,r)=>{Ca.has(e)||Ca.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return Ca.get(e).push(n),n};let Bf=!1,Of=!1;const tc=7,Er=()=>{wi(),Nf=ec="",wr.clear(),bi.clear(),wl.clear(),Qt=0,yl++,qe=null,Zs++,Of=!1,Bf=!0},vb=e=>{let t=!1;const r=[];for(const[n,i]of Al)i!==e||n===e||(n<tc?t=!0:r.push(n));return{whole:t,tries:r}},sd=e=>{const t=e>0&&e<32?vb(e):{whole:!1,tries:[]};for(const r of t.tries)kl(r),wl.delete(r);if(t.whole){Er();return}if(e>=tc&&e<32){wi(),Nf=ec="",wr.clear(),bi.clear(),wl.delete(e),Qt=0,yl++,qe=null;return}Er()},wb=65536;function yb(){Ui||!Bf&&Da.length<=wb||((!Bf||Of)&&Er(),wi(),ad.clear(),Da.length=0,Bf=!1)}const Pt=new Map,vi=new Map,cd=new Map,rc=new Set,Eb=e=>{const t=(Pt.get(e)||0)+1;return Pt.set(e,t),t},Qh=e=>{const t=(vi.get(e)||0)+1;return vi.set(e,t),t},kl=e=>{if(e<tc)return 0;const t=(cd.get(e)||0)+1;return cd.set(e,t),t},Sl=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of Ca.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Dl.get(e)||[])t(r)},Tb=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Fl=(e,t,r,n,i,o)=>{if((Pt.get(e)||0)!==i)return!1;const[l,s]=Tb[r],c=t[l];return c&&t[s]>=o?!1:(c&&document.fonts.delete(c),t[l]=n,t[s]=o,document.fonts.add(n),!0)},nc=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),rc.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},fd=(e,t,r)=>{const n=Pt.get(e)||0,i=vi.get(e)||0;let o;try{o=new FontFace(`mbface${e}`,t,nc(e,r))}catch(p){return(Pt.get(e)||0)===n&&Za("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const s=new Promise(p=>{l=p}),c=bb(e,t,r);c.settle=(p,h)=>{c.settled||(c.settled=!0,(Pt.get(e)||0)===n?(Za("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:h}),l(!!p)):l(!1))};const u=pb(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([jh(e,c,u),...u.map(p=>If(e,p,n))]);return o.load().then(()=>d).then(([p])=>{if((Pt.get(e)||0)!==n){c.settle(!1);return}if((vi.get(e)||0)===i){if(!Fl(e,c,0,o,n,i)){c.settle(!1);return}$h(e,c,p,n,i),Sl(e),Yn.add(e),kl(e),Er(),x.requestFrame(),c.settle(!0)}},p=>{if((Pt.get(e)||0)!==n){c.settle(!1);return}(vi.get(e)||0)===i&&c.settle(!1,p)}),s},ud=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>ud(e)?(fd(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>ud(e)?(fd(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>ud(e)?fd(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(rc.has(e)===r)return;r?rc.add(e):rc.delete(e);const n=Ca.get(e);if(!n||!n.length||typeof FontFace!="function")return;const i=Pt.get(e)||0,o=Qh(e),l=An.has(e),s=po.filter(h=>h.faces.has(e)),c=[...n],u=[],d=[],p=()=>(Pt.get(e)||0)===i&&(vi.get(e)||0)===o;for(const h of c){const m=!h.settled;let g;try{g=new FontFace(`mbface${e}`,h.src,nc(e,h.weight))}catch(y){m&&h.settle&&p()&&h.settle(!1,y);continue}if(m){const y=Promise.all([jh(e,h,s),...s.map(_=>If(e,_,i))]);g.load().then(()=>y).then(([_])=>{p()&&Fl(e,h,0,g,i,o)&&($h(e,h,_,i,o),Yn.add(e),Sl(e),kl(e),Er(),x.requestFrame(),!h.settled&&h.settle&&h.settle(!0))},_=>{p()&&!h.settled&&h.settle&&h.settle(!1,_)})}else d.push(g.load().then(()=>{u.push({entry:h,kind:0,ff:g})},()=>{}))}if(l)for(const h of c){const m=nc(e,h.weight);m.featureSettings=m.featureSettings?`${m.featureSettings}, "pwid" 1`:'"pwid" 1';let g;try{g=new FontFace(`mbface${e}n`,h.src,m)}catch{continue}d.push(g.load().then(()=>{u.push({entry:h,kind:1,ff:g})},()=>{}))}for(const h of s)for(const m of c){if(!m.settled)continue;const g=ld(e,m,h);g&&d.push(g.load().then(()=>{u.push({entry:m,kind:h.kind,ff:g})},()=>{}))}d.length&&Promise.all(d).then(()=>{if(!p())return;let h=0;const m=new Set;for(const{entry:g,kind:y,ff:_}of u)Fl(e,g,y,_,i,o)&&(h++,m.add(y));if(h){Yn.add(e),Sl(e),l&&An.get(e)===!1&&An.set(e,!0);for(const g of s)m.has(g.kind)&&g.faces.get(e)!==!0&&g.faces.set(e,!0);kl(e),Er(),x.requestFrame()}})},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Al.get(e)||0)!==r&&(r?Al.set(e,r):Al.delete(e),kl(e),sd(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const Rb="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",Ab=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],Mb={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},kb=(e,t)=>{const r=[];for(const n of e){for(const i of Mb[t])r.push(`local(${JSON.stringify(`${n} ${i}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${i}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},Ua=new Map,Dl=new Map,Jh=e=>{Ua.delete(e);for(const t of po)t.cjk.delete(e);for(const t of Dl.get(e)||[])document.fonts.delete(t);Dl.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,i=Array.isArray(r)&&r.length?r.map(String):Ab;Jh(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+n));o.push([kb(i,p),d,{weight:String(d),unicodeRange:Rb}])}Ua.set(e,o);const l=[];Dl.set(e,l);const s=An.has(e),c=po.filter(d=>d.faces.has(e)),u=(d,[p,,h],m)=>{const g=new FontFace(d,p,{...h,...m});return g.load().then(()=>Ua.get(e)!==o?!1:(document.fonts.add(g),l.push(g),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...s?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...c.map(d=>If(e,d,Pt.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{Ua.get(e)!==o||!d.some(p=>p)||(Yn.add(e),Er(),x.requestFrame())}),!0},x.faceClear=e=>{Eb(e),Qh(e),kl(e);const t=Ca.get(e);if(rc.delete(e),Ca.delete(e),t)for(const i of t)!i.settled&&i.settle&&i.settle(!1);Jh(e),An.delete(e);for(const i of po)i.faces.delete(e);const r=Al.delete(e);if(!Yn.delete(e)){r&&sd(e);return}const n=[`mbface${e}`,`mbface${e}n`,...po.map(i=>`mbface${e}${i.suffix}`)];for(const i of[...document.fonts])n.includes(i.family.replace(/"/g,""))&&document.fonts.delete(i);sd(e)},x.fontMetrics=(e,t,r,n)=>{const i=Ml(e,t,r);let o=bi.get(i);if(o===void 0){id(i);const l=Fa.measureText("H"),s=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],bi.size>256&&bi.clear(),bi.set(i,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const Sb=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const n=Ml(e,t,r);let i=bi.get(n);return i===void 0&&(x.fontMetrics(e,t,r,Sb),i=bi.get(n),i===void 0)?-1:i[3]};const Zh=(e,t,r)=>{const n=Rl(r),i=n>=tc&&cd.get(n)||0,o=i?e+""+t+""+r+""+i:e+""+t+""+r;let l=ad.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},ad.set(o,l)),l},Ll=(e,t,r,n,i)=>{let o=e.ascii[t];return o<0&&(o=Da.length,Da.push({c:Xh[t],size:r,weight:n,style:i}),e.ascii[t]=o),o},mo=(e,t,r,n,i)=>{let o=e.other.get(t);return o===void 0&&(o=Da.length,Da.push({c:t,size:r,weight:n,style:i}),e.other.set(t,o)),o},Fb=(e,t,r,n)=>{const i=Zh(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return Ll(i,o,t,r,n)}return mo(i,e,t,r,n)};x.textKey=Fb;const e_=e=>{let t=wr.get(e);if(t!==void 0)return wr.size>64&&(wr.delete(e),wr.set(e,t)),t;if(wr.size>=nb){const r=wr.keys().next().value,n=wr.get(r);wr.delete(r),Qt-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},wr.set(e,t),t},Pl=e=>{if(Qt<nd)return;for(const[r,n]of wr)if(n!==e&&(wr.delete(r),Qt-=n.count,Qt<nd))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Qt-=t,Qt<nd)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Qt-=e.count,e.count=0)},ho=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=Fa.measureText(Xh[t]).width,Pl(e),e.asciiAdv[t]=r,e.count++,Qt++),r},Cl=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return ho(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=Fa.measureText(t).width,Pl(e),e.charAdv.set(t,r),e.count++,Qt++),r},Db=(e,t,r,n)=>{const i=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=i.get(o);return l===void 0&&(l=Fa.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Pl(e),i.set(o,l),e.count++,Qt++),l},dd=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let i=n.get(t);return i===void 0&&(i=Fa.measureText(t).width,Pl(e),n.set(t,i),e.count++,Qt++),i},pd=e=>e.length===1&&e>="0"&&e<="9",t_=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=ho(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},r_=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},Lb=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,n_=e=>e===32||e===9||e===10||e===12288,a_=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let Mn=256,Gf=new Uint16Array(Mn),Tr=new Float64Array(Mn),qt=new Float64Array(Mn),zf=new Float64Array(Mn);const md=e=>{if(!(e<=Mn)){for(;Mn<e;)Mn<<=1;Gf=new Uint16Array(Mn),Tr=new Float64Array(Mn),qt=new Float64Array(Mn),zf=new Float64Array(Mn)}},i_=(e,t,r,n,i)=>{md(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);Gf[d]=p,Tr[d]=ho(e,p)}const o=n?t.split("").join("\u200C"):t,l=Fa.measureText(o).width;let s=Tr[0];qt[0]=0;for(let d=1;d<r;d++){const p=Db(e,Gf[d-1],Gf[d],n);s+=p-Tr[d-1],qt[d]=s-Tr[d]}const c=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>c){qt[0]=0;for(let d=1;d<r-1;d++){const p=n?o.slice(0,d*2+1):t.slice(0,d+1);qt[d]=dd(e,p,n)-Tr[d]}qt[r-1]=l-Tr[r-1]}const u=i?new Float64Array(r):zf;for(let d=0;d<r;d++){const h=(d+1<r?qt[d+1]:l)-qt[d];u[d]=h>0?h:0}return u},Pb=(e,t,r,n,i)=>{md(r);for(let c=0;c<r;c++){const u=t.charCodeAt(c);Tr[c]=u<128?ho(e,u):Cl(e,t[c])}const o=n?t.split("").join("\u200C"):t;qt[0]=0;let l=Tr[0];for(let c=1;c<r;c++){const u=n?o.slice(0,c*2+1):t.slice(0,c+1);l=dd(e,u,n),qt[c]=l-Tr[c]}const s=i?new Float64Array(r):zf;for(let c=0;c<r;c++){const d=(c+1<r?qt[c+1]:l)-qt[c];s[c]=d>0?d:0}return s};x.glyphInkBBox=(e,t,r,n,i)=>{if(!i||i.length<7)return-1;if(!e.length)return 0;const o=Math.floor(i.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),s=x.shape(e,t,r,n,l);if(s<0||s>o)return-1;for(let c=0;c<s;c++){const u=c*4,d=c*7,p=l[u],h=l[u+1];i[d]=p,i[d+1]=h,i[d+2]=l[u+2];const m=e.slice(p,p+h);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){i.fill(0,d+3,d+7);continue}const g=Fa.measureText(m);if(![g.actualBoundingBoxLeft,g.actualBoundingBoxRight,g.actualBoundingBoxAscent,g.actualBoundingBoxDescent].every(Number.isFinite))return-1;i[d+3]=-g.actualBoundingBoxLeft,i[d+4]=-g.actualBoundingBoxAscent,i[d+5]=g.actualBoundingBoxRight,i[d+6]=g.actualBoundingBoxDescent}return s},x.shape=(e,t,r,n,i)=>{const o=e.length;if(o===0)return 0;const l=Ml(t,r,n);id(l);const s=e_(l),c=Zh(t,r,n),u=i.length/4,d=(n&8)!==0,p=(n&32)!==0&&!Yh(n),h=p?t_(s):0;let m=!0;for(let v=0;v<o;v++)if(!Lb(e.charCodeAt(v))){m=!1;break}if(m){const v=d?s.wordAdvNoLig:s.wordAdv;let w=0,E=0;for(;E<o&&w<u;){const R=e.charCodeAt(E);if(n_(R)){let X=0,N=-1;R!==10&&(X=R<128?ho(s,R):Cl(s,e[E]),R!==32&&R!==9&&(N=mo(c,e[E],t,r,n)));const G=w*4;i[G]=E,i[G+1]=1,i[G+2]=X,i[G+3]=N,w++,E++;continue}const S=E;let k=R>=33&&R<=126,F=R>=13312&&R<=40959,D=E+1;for(;D<o;){const X=e.charCodeAt(D);if(n_(X))break;const N=X>=13312&&X<=40959;if(F&&N)break;(X<33||X>126)&&(k=!1),F=N,D++}const U=D-S;if(U===1){let X=R<128?ho(s,R):Cl(s,e[S]);X<0&&(X=0),p&&R>=48&&R<=57&&(X=h);const N=R<128?Ll(c,R,t,r,n):mo(c,e[S],t,r,n),G=w*4;i[G]=S,i[G+1]=1,i[G+2]=X,i[G+3]=N,w++,E=D;continue}const V=e.slice(S,D),K=U<=qh;let W=K?v.get(V):void 0;W===void 0&&(W=k?i_(s,V,U,d,K):Pb(s,V,U,d,K),K&&(Pl(s),v.set(V,W),s.count++,Qt++));const O=Math.min(U,u-w);for(let X=0;X<O;X++){const N=e.charCodeAt(S+X);let G=W[X];p&&N>=48&&N<=57&&(G=h);const j=N<128?Ll(c,N,t,r,n):mo(c,e[S+X],t,r,n),Y=w*4;i[Y]=S+X,i[Y+1]=1,i[Y+2]=G,i[Y+3]=j,w++}E=D}return w}const g=[...rb.segment(e)],y=v=>/^\s+$/.test(v),_=d?s.wordAdvNoLig:s.wordAdv;let b=0,T=0;for(;T<g.length&&b<u;){const v=g[T],w=v.segment;if(y(w)){let W=0,O=-1;w!==`
`&&(W=Cl(s,w),w!==" "&&w!=="	"&&(O=w.length===1&&w.charCodeAt(0)<128?Ll(c,w.charCodeAt(0),t,r,n):mo(c,w,t,r,n)));const X=b*4;i[X]=v.index,i[X+1]=w.length,i[X+2]=W,i[X+3]=O,b++,T++;continue}const E=T;let R=w.length===1&&w.charCodeAt(0)>=33&&w.charCodeAt(0)<=126,S=r_(w),k=T+1;for(;k<g.length;){const W=g[k].segment;if(y(W))break;const O=r_(W);if(S&&O)break;(W.length!==1||W.charCodeAt(0)<33||W.charCodeAt(0)>126)&&(R=!1),S=O,k++}const F=k-E;if(F===1){let W=Cl(s,w);W<0&&(W=0),p&&pd(w)&&(W=h);const O=w.length===1&&w.charCodeAt(0)<128?Ll(c,w.charCodeAt(0),t,r,n):mo(c,w,t,r,n),X=b*4;i[X]=v.index,i[X+1]=w.length,i[X+2]=W,i[X+3]=O,b++,T=k;continue}const D=e.slice(g[E].index,g[k-1].index+g[k-1].segment.length),U=F<=qh;let V=U?_.get(D):void 0;if(V===void 0){if(R)V=i_(s,D,F,d,U);else{md(F);for(let N=0;N<F;N++)Tr[N]=Cl(s,g[E+N].segment);qt[0]=0;let W=Tr[0],O=g[E].segment;for(let N=1;N<F;N++)O=d?O+"\u200C"+g[E+N].segment:e.slice(g[E].index,g[E+N].index+g[E+N].segment.length),W=dd(s,O,d),qt[N]=W-Tr[N];const X=U?new Float64Array(F):zf;for(let N=0;N<F;N++){const j=(N+1<F?qt[N+1]:W)-qt[N];X[N]=j>0?j:0}V=X}U&&(Pl(s),_.set(D,V),s.count++,Qt++)}const K=Math.min(F,u-b);for(let W=0;W<K;W++){const O=g[E+W],X=O.segment;let N=V[W];p&&pd(X)&&(N=h);const G=X.length===1&&X.charCodeAt(0)<128?Ll(c,X.charCodeAt(0),t,r,n):mo(c,X,t,r,n),j=b*4;i[j]=O.index,i[j+1]=X.length,i[j+2]=N,i[j+3]=G,b++}T=k}return b},x.atlasGeneration=()=>(Of=!0,Zs),x.atlasSize=e=>e?0:4096;const Cb=e=>e===1?.25:e===2?-.5:e===3?-.25:0,hd=Object.freeze({empty:!0,bytes:0,scanned:-1});function o_(e,t,r=!1){const n=se,i=t>>>26&7;if(e.bgen!==yl){const w=Ml(e.size,e.weight,e.style);id(w);const E=Fa.measureText(e.c);if(e.bl=E.actualBoundingBoxLeft,e.br=E.actualBoundingBoxRight,e.ba=E.actualBoundingBoxAscent,e.bd=E.actualBoundingBoxDescent,e.style&32&&pd(e.c)&&!Yh(e.style)){const R=e_(w);e.tabShift=(t_(R)-ho(R,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=yl}const o=e.tabShift*n+(i<4?Cb(i):0),l=2,s=Math.floor(-e.bl*n+o)-l,c=Math.ceil(e.br*n+o)+l,u=Math.ceil(e.ba*n),d=Math.ceil(e.bd*n),p=c-s,h=u+d+2*l;if(p<=2*l||h<=2*l||p>512+2*(l-1)||h>512+2*(l-1))return hd;(p>Pa.width||h>Pa.height)&&(Pa.width=Math.max(Pa.width,Math.ceil(p/64)*64),Pa.height=Math.max(Pa.height,Math.ceil(h/64)*64),ec="",Tl.fillStyle="#000",Tl.textBaseline="alphabetic"),Tl.clearRect(0,0,p,h);const m=Ml(e.size*n,e.weight,e.style);m!==ec&&(Tl.font=m,ec=m),Tl.fillText(e.c,-s+o,l+u);const g=Tl.getImageData(0,0,p,h);let y=0,_=-1;r?_=a_(e.c)||Rl(e.style)>0?l_(g):0:y=s_(e,()=>l_(g));const b=Nb(g);if(!b||b.img.width>512||b.img.height>512)return _<0?hd:{empty:!0,bytes:0,scanned:_};const T=b.img.width,v=b.img.height;return{empty:!1,key:t,img:b.img,pw:T,ph:v,color:y,scanned:_,w:T/n,h:v/n,ox:(s+b.dx)/n,oy:(b.dy-u-l)/n,bytes:T*v*4}}const l_=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function s_(e,t){let r=a_(e.c),n=0,i=0;if(!r&&(n=Rl(e.style),n>0)){const l=wl.get(n)||0,s=e.c.charCodeAt(0);i=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(i||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(n>0){const l=wl.get(n)||0;wl.set(n,l|i|(o?4:0))}return o}function Ub(e,t){if(t.empty){qe=null,e.w=0;return}qe={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function Nb(e){const t=e.width,r=e.height,n=e.data;let i=r,o=-1,l=t,s=-1;for(let m=0;m<r;m++){const g=m*t*4+3;let y=0;for(;y<t&&n[g+y*4]===0;)y++;if(y===t)continue;let _=t-1;for(;n[g+_*4]===0;)_--;i===r&&(i=m),o=m,y<l&&(l=y),_>s&&(s=_)}if(o<0)return null;const c=s-l+1,u=o-i+1,d=c+2,p=u+2;if(d===t&&p===r&&l===1&&i===1)return{img:e,dx:0,dy:0};const h=new ImageData(d,p);if(c<=64&&u>2&&n.byteOffset%4===0){const m=new Uint32Array(n.buffer,n.byteOffset,t*r),g=new Uint32Array(h.data.buffer,h.data.byteOffset,d*p);for(let y=0;y<u;y++){let _=(y+i)*t+l,b=(y+1)*d+1;for(let T=0;T<c;T++)g[b++]=m[_++]}}else for(let m=0;m<u;m++){const g=((m+i)*t+l)*4;h.data.set(n.subarray(g,g+c*4),((m+1)*d+1)*4)}return{img:h,dx:l-1,dy:i-1}}x.glyph=(e,t)=>{const r=e>=0?Da[e&67108863]:void 0;if(!r){for(let i=0;i<8;i++)t[i]=0;return}let n=null;if(yr.size!==0){const i=yr.get(e);if(i!==void 0&&(yr.delete(e),El-=i.r.bytes,i.e===r&&i.bgen===yl&&i.dpr===se&&i.gen===Zs&&(n=i.r,n.scanned>=0))){const o=s_(r,()=>n.scanned);n=n.empty?hd:{...n,color:o,scanned:-1}}}n===null&&(Yr.size!==0&&Yr.delete(e),n=o_(r,e)),Ub(r,n),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!H&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Yr.size<ib;r++){const n=e[r]|0;(n&-268435456)!==0||!Da[n&67108863]||yr.has(n)||Yr.add(n)}ac(0)}};const Ib=(e,t,r)=>{if(!(r.bytes>Wh)){for(;yr.size!==0&&(yr.size>=ab||El+r.bytes>Wh);){const n=yr.keys().next().value;El-=yr.get(n).r.bytes,yr.delete(n)}yr.set(e,{e:t,r,bgen:yl,dpr:se,gen:Zs}),El+=r.bytes}};function wi(){yr.clear(),El=0,Yr.clear(),fo&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(fo),fo=0),uo&&(clearTimeout(uo),uo=0),La&&(document.removeEventListener("visibilitychange",La),La=null)}function Bb(){La||(La=()=>{document.hidden||(document.removeEventListener("visibilitychange",La),La=null,ac(0))},document.addEventListener("visibilitychange",La))}const Ob=e=>{const t=Rl(e.style);return t?e.style&32&&od(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&An.get(t)===void 0:!1};function ac(e){if(!(H||fo||uo||La||Yr.size===0)&&typeof requestIdleCallback=="function"){if(e>0){uo=setTimeout(()=>{uo=0,ac(0)},e);return}fo=requestIdleCallback(qb)}}const Gb=e=>{if(H||Ui||Q!==0||e<Vh||At.size>0||e-is<Hh||ye&&!Lr()||Xt||Nt)return!0;if(!Fr)return!1;for(let t=0;t<Ye;t++){const r=J[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<Hh||r.prewarmInFlight&&!Sp(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function c_(){const e=Yr.values().next().value;Yr.delete(e);const t=Da[e&67108863];return!t||yr.has(e)||Ob(t)?!1:(Ib(e,t,o_(t,e,!0)),!0)}function zb(e){if(Yr.size===0||H||Q!==0||Fr||Xt||Nt||ye&&!Lr())return;const t=e+wc*cb;for(;Yr.size!==0&&performance.now()<t;)c_()}function qb(e){if(fo=0,H)return;if(typeof document<"u"&&document.hidden){Bb();return}const t=performance.now();if(Gb(t)){ac(Kh);return}let r=0;for(;r<ob&&Yr.size!==0&&performance.now()-t<lb&&(!e||e.timeRemaining()>=sb);)c_()&&r++;ac(r===0?Kh:0)}x.glyphAheadStats=()=>({entries:yr.size,bytes:El,queued:Yr.size,idle:fo!==0,timer:uo!==0});const f_=(e,t,r,n,i,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const s="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",c=s?e.unpackColorSpace:null;if(s)try{e.unpackColorSpace="srgb"}catch{}o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let u=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,qe.pw,qe.ph,1,e.RGBA,e.UNSIGNED_BYTE,i)}catch{u=!1}finally{if(o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s)try{e.unpackColorSpace=c}catch{}}return u},_d=[],gd=()=>{wi(),Zs++,Of=!1;const e=_d[Q]||(_d[Q]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,x.requestFrame())},u_=()=>{const e=_d[Q];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},d_=500;let p_=-1/0;const Xb=()=>vd().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:tr)),m_=()=>{gd(),x.requestFrame()},xd=()=>{if(!Xb())return;const e=performance.now();if(e-p_<d_){Op();return}p_=e;let t=!1;for(const[r,n]of vd()){if(!r||r.isContextLost()||(n?n.atlasTex:tr))continue;const i=Bc(r,rr);i&&(n?n.atlasTex=i:tr=i,t=!0)}t&&m_()};x.glyphPut=(e,t,r)=>{if(!qe||qe.key!==e)return!1;xd();const n=Math.floor(r/4096);if(n<0||n>=rr||t+qe.pw>4096||r-n*4096+qe.ph>4096)return qe=null,!1;if(te==="webgpu"){const u=ot()?cv(t,r,qe.img):!1,d=qe.pw,p=qe.ph;if(qe=null,!u)return gd(),!1;const h=Ct[n];return h[0]=Math.min(4096,Math.max(h[0],t+d)),h[1]=Math.min(4096,Math.max(h[1],r-n*4096+p)),!0}const i=!!qe.color;let o=f_(a,tr,t,r,qe.img,i);if(Fr)for(let u=0;u<Ye;u++){const d=J[u];u!==Q&&d&&!d.closed&&d.gl&&(f_(d.gl,d.atlasTex,t,r,qe.img,i)||(o=!1))}const l=qe.pw,s=qe.ph;if(qe=null,!o)return gd(),!1;const c=Ct[n];return c[0]=Math.min(4096,Math.max(c[0],t+l)),c[1]=Math.min(4096,Math.max(c[1],r-n*4096+s)),!0},x.glyphPicture=(e,t)=>{if(!qe||qe.key!==e)return!1;const r=qe.pw*qe.ph;if(t.length<r*4)return!1;const n=qe.img.data;for(let i=0;i<r*4;i+=4){const o=n[i+3];qe.color?(t[i]=Math.round(n[i]*o/255),t[i+1]=Math.round(n[i+1]*o/255),t[i+2]=Math.round(n[i+2]*o/255)):t[i]=t[i+1]=t[i+2]=o,t[i+3]=o}return!0};let bd=null,h_=null,Ul=null;x.atlasPut=(e,t,r,n,i)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=rr||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(i.length<l)return!1;if(!Ul||l>Ul.length){let h=Ul?Ul.length:1024;for(;h<l;)h*=2;h>16777216&&(h=16777216),bd=new ArrayBuffer(h*4),h_=new Uint8Array(bd),Ul=new Uint32Array(bd)}for(let p=0;p<l;p++)Ul[p]=(i[p]&255)*16843009>>>0;const s=h_.subarray(0,l*4);if(te==="webgpu"){if(!ot()||!fv(e,t,r,n,s))return!1;const p=Ct[o];return p[0]=Math.min(4096,Math.max(p[0],e+r)),p[1]=Math.min(4096,Math.max(p[1],t-o*4096+n)),!0}xd();const c=(p,h)=>{if(!h||p.isContextLost()===!0)return!1;p.bindTexture(p.TEXTURE_2D_ARRAY,h);try{p.texSubImage3D(p.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,p.RGBA,p.UNSIGNED_BYTE,s)}catch{return!1}return!0};let u=c(a,tr);if(Fr)for(let p=0;p<Ye;p++){const h=J[p];p!==Q&&h&&!h.closed&&h.gl&&!c(h.gl,h.atlasTex)&&(u=!1)}if(!u)return!1;const d=Ct[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const vd=()=>{const e=[[a,null]];if(Fr)for(let t=0;t<Ye;t++){const r=J[t];t!==Q&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),l0)},x.atlasPagesNow=e=>e?1:rr,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===rr)return!0;if(t<1||t>x.atlasPagesMost(!1))return!1;if(te==="webgpu"){if(!ot()||!uv(t))return!1;for(rr=t,Ct.length=Math.min(Ct.length,t);Ct.length<t;)Ct.push([0,0]);return!0}const r=Math.min(t,rr),n=[];let i=!0;for(const[l,s]of vd()){if(!l||l.isContextLost())continue;const c=s?s.atlasTex:tr,u=Bc(l,t);if(!u){i=!1;break}if(c&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let h=0;h<r;h++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,c,0,h),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,h,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(n.push([l,s,u,c]),l.getError()!==l.NO_ERROR){i=!1;break}}if(!i){for(const[l,,s]of n)l.deleteTexture(s);return!1}let o=!1;for(const[l,s,c,u]of n)s?s.atlasTex=c:tr=c,u?l.deleteTexture(u):o=!0;for(rr=t,Ct.length=Math.min(Ct.length,t);Ct.length<t;)Ct.push([0,0]);return o&&m_(),!0},window.__mbref={};let Na=null,kn=null,jr=null;const __=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,n)=>{Na=document.createElement("canvas"),Na.width=Math.round(e*r),Na.height=Math.round(t*r),kn=Na.getContext("2d"),kn.fillStyle=__(n),kn.fillRect(0,0,Na.width,Na.height),kn.scale(r,r)},x.refText=(e,t,r,n,i,o,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!kn)return;kn.font=Ml(t,r,n),kn.fillStyle=__(l),kn.textBaseline="alphabetic",kn.fillText(e,i,o);const c=kn.measureText(e);s[0]=c.width,s[1]=-c.actualBoundingBoxLeft,s[2]=-c.actualBoundingBoxAscent,s[3]=c.actualBoundingBoxRight,s[4]=c.actualBoundingBoxDescent},x.refEnd=e=>Na?(window.__mbref[e]=Na.toDataURL("image/png"),Na=kn=null,!0):!1,x.refFrame=e=>(jr=e,!0);let _o=!1,jn=!1,Ia=!1,Nl=0,qf=0,Xf=20,$n=null,Il=null;function Wb(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,i=r.slice(n,t);if(!i)return 0;try{const o=Un.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(Il||(Il=De.createElement("canvas")?.getContext?.("2d")||null),Il&&typeof Il.measureText=="function"){Il.font=l;let s=i;if(i.includes("	")){s="";for(const c of i)s+=c==="	"?" ".repeat(8-s.length%8):c}return Math.round(Il.measureText(s).width)}}catch{}return e.scrollLeft||0}let yi="";function g_(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const Wf=()=>ic===4&&hr?hr:tt,Bl=e=>e!=null&&(e===tt||hr!=null&&e===hr);x.setIme=(e,t,r,n,i,o,l,s)=>{_o=e;const c=Wf(),u=c===tt?hr:tt;if(e&&jn&&De.activeElement===c?$n=[t,r,i]:($n=null,Nl=t,qf=r,Xf=i,c===tt&&c.style.width&&(c.style.width=""),c.style.left=`${t}px`,c.style.top=`${r}px`,c.style.height=`${i}px`),u&&(u.value&&(u.value=""),De.activeElement===u&&(oc=!0,u.blur(),oc=!1)),e&&!jn){const d=c.value!==o||c.selectionStart!==l||c.selectionEnd!==s;c.value!==o&&(c.value=o),(c.selectionStart!==l||c.selectionEnd!==s)&&c.setSelectionRange(l,s),d&&typeof c.scrollWidth=="number"&&(l===0&&s===0?(c.scrollTop=0,c.scrollLeft=0):l===o.length&&s===o.length&&(c.scrollTop=c.scrollHeight,c.scrollLeft=c.scrollWidth)),yi=o}e||(jn=!1,Ia=!1,$n=null,tt&&tt.style&&(tt.style.width=""),hr&&hr.value&&(hr.value="",c===hr&&(yi="")),Bl(De.activeElement)&&De.activeElement.blur()),e&&De.activeElement!==c&&c.focus({preventScroll:!0})};const x_=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let ic=0,oc=!1;x.imeAction=e=>{const t=x_[e]?e:0;if(t===ic)return;const r=Wf();ic=t;const n=Wf(),i=x_[t];for(const o of["inputmode","enterkeyhint","autocorrect"])i[o]?n.setAttribute(o,i[o]):n.removeAttribute(o);r!==n&&(jn=!1,Ia=!1,$n=null,r&&r.style&&(r.style.width=""),r.value="",yi=""),De.activeElement===r&&(jn=!1,Ia=!1,$n=null,r&&r.style&&(r.style.width=""),oc=!0,r.blur(),oc=!1)};function Kb(e,t,r){const n=Math.min(e.length,t.length);let i=t.length-r;if(i>e.length||!e.endsWith(t.slice(r)))for(i=0;i<n&&e[e.length-1-i]===t[t.length-1-i];)i++;let o=0;for(;o<n-i&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,i>0&&(t.charCodeAt(t.length-i)&64512)===56320&&i--,[o,e.length-i,t.slice(o,t.length-i)]}function Kf(e){if(!oa){const t=$.getBoundingClientRect();ss=t.left,cs=t.top,oa=!0}return[e.clientX-ss,e.clientY-cs]}function b_(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function Hb(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,n=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(n)?e:e+(r-n)}let wd=-1;function $r(e,t,r,n,i){const[o,l]=Kf(t),s=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;wd=s>0?Hb(s,i!==void 0?i:b_(t)):s;try{Te.pointer(e,o,l,r)}finally{wd=-1}}const v_=()=>{const e=Un.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Ol=null;function w_(e=window,t=0){const r=(A,C,L,M)=>A.addEventListener(C,B=>Re(t,()=>L(B)),M),n=()=>!!Te&&!H&&te!=="pending"&&te!=="none"&&(Ni||!xc()||vt),i=(A,C,L,M)=>A.addEventListener(C,B=>Re(t,()=>{n()&&L(B)}),M),o=i,l=(A,C)=>C?typeof A=="boolean"?{capture:A,signal:C}:A?{...A,signal:C}:{signal:C}:A,s=A=>A.pointerType==="touch",c=A=>(A.shiftKey?1:0)|(A.ctrlKey?2:0)|(A.altKey?4:0)|(A.metaKey?8:0),u=(A,C=!1)=>{Vl=A,Ni&&Te&&(C||A!==n0)&&Te.key(0,A)};let d=null,p=null;r(e,"pointerdown",()=>{d=null,p=null},!0);const h=(A,C=null)=>(x.menuKept=!0,A(),d={kept:x.menuKept,pid:C},d.kept),m=(A,C)=>{const L=M=>M.button===2||M.button===0&&M.ctrlKey&&za()===8&&!s(M)?2:M.button===1?3:0;i(A,"pointerdown",M=>{M.preventDefault(),u(c(M));const B=A===$?$:Aa||A,q=M.pointerId|0,ne=L(M);if(At.set(q,{isTouch:s(M),el:B,btn:ne}),d={kept:!0,pid:q},B&&typeof B.setPointerCapture=="function")try{B.setPointerCapture(M.pointerId)}catch{}s(M)?($r(10,M,M.pointerId),v_()&&Yd()):ne===2?h(()=>$r(0,M,2),q):(M.button===0||M.button===1)&&$r(0,M,ne),_o&&Wf().focus({preventScroll:!0})},l(void 0,C)),i(A,"pointermove",M=>{if(s(M)){const B=typeof M.getCoalescedEvents=="function"?M.getCoalescedEvents():null;if(B&&B.length>0)for(let q=0;q<B.length;q++)$r(q+1<B.length?14:11,B[q],M.pointerId,M.timeStamp,b_(M));else $r(11,M,M.pointerId)}else $r(1,M,0)},l(void 0,C)),i(A,"pointerup",M=>{const B=M.pointerId|0,q=At.get(B);if(At.delete(B),p===B){p=null;return}s(M)?($r(12,M,M.pointerId),v_()&&Yd()):M.button===0?$r(2,M,q&&q.btn===2?2:0):(M.button===1||M.button===2)&&$r(2,M,L(M))},l(void 0,C)),i(A,"touchend",M=>{_o&&M.cancelable&&M.preventDefault()},l({passive:!1},C)),i(A,"pointercancel",M=>(At.delete(M.pointerId|0),s(M)?$r(13,M,M.pointerId):$r(3,M,0)),l(void 0,C)),i(A,"pointerleave",M=>{const B=M.relatedTarget,q=B===$||B!=null&&(B===Aa||Tn.includes(B));M.pointerType==="mouse"&&!q&&Te.pointer(7,-1,-1,0)},l(void 0,C)),r(A,"auxclick",M=>{M.button===1&&M.preventDefault()},l(void 0,C)),i(A,"wheel",M=>{const B=M.deltaMode===1?16:M.deltaMode===2?kt:1,[q,ne]=Kf(M),ce=(M.shiftKey?1:0)|(M.ctrlKey?18:0)|(M.altKey?4:0)|(M.metaKey?8:0);ke&&(ke.wheelUntil=performance.now()+ii),Vh=performance.now()+fb,x.wheelKept=!0,Te.wheel(q,ne,M.deltaX*B,M.deltaY*B,(M.deltaMode===1?4:0)|ce<<4),(!M.ctrlKey||x.wheelKept)&&M.preventDefault()},l({passive:!1},C))};Ol=m;const g={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},y={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},_=A=>/^Key[A-Z]$/.test(A)?A.slice(3).toLowerCase():/^Digit[0-9]$/.test(A)?A.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[A]||"",b=new Set(["r","w","t","n","l","q","v"]),T=new Set(["Shift","Control","Alt","Meta","OS"]),v=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),w=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),E=new Map;Id.set(t,E);const R=new Map,S=A=>{T.has(A.key)&&u(c(A),!0)};i(e,"keydown",A=>{if((A.key==="Meta"||A.key==="OS")&&za()===8){for(const C of E.values())C.meta=!0;for(const C of R.values())C.meta=!0}else if(!v.has(A.key)&&!w.has(A.code)){const C=A.code||A.key;C&&(E.set(C,{meta:!!A.metaKey}),Nd=Nd+1&2147483647)}S(A)},!0),i(e,"keyup",S,!0);const k=A=>xe?.(S1,0,A?1:0),F=(A,C,L)=>{C&&A&&R.set(A.code||A.key,{code:C,meta:!!A.metaKey}),Te.key(C,L)};let D=!0,U=null;const V=(A,C,L)=>{D=h(()=>F(A,C,L)),U=d,D&&A.preventDefault()},K=A=>!!A?.closest?.("#a11y"),W=A=>!Bl(A)&&!K(A)&&(!!A?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(A?.tagName)),O=(A,C)=>{Te.key(A,C),xe?.(Rc,A,C)},X=()=>{if(E.clear(),k(!1),R.size){const A=[...R.values()];R.clear();for(const C of A)xe?.(Rc,C.code,0)}u(0,!0)};i(e,"keyup",A=>{if(A.key==="Meta"||A.key==="OS"){if(za()===8)for(const[M,B]of E)B.meta&&E.delete(M)}else{const M=A.code||A.key;M&&E.delete(M)}if(A.code==="Space"&&k(!1),A.isComposing||A.keyCode===229)return;if(A.key==="Meta"||A.key==="OS"){if(za()===8){const M=c(A),B=[];for(const[q,ne]of R)ne.meta&&(R.delete(q),B.push(ne.code));for(const q of B)xe?.(Rc,q,M)}return}const C=A.code||A.key;if(A.key==="ContextMenu"&&D&&!W(A.target)&&A.preventDefault(),U&&(A.key==="ContextMenu"||A.key==="F10")){const M=U;U=null,e.setTimeout(()=>Re(t,()=>{d===M&&(d=null)}),100)}const L=R.get(C);L&&(R.delete(C),xe?.(Rc,L.code,c(A)))},!0),r(e,"contextmenu",A=>{if(A.defaultPrevented||W(A.target))return;const C=d;if(d=null,At.size>(C&&At.has(C.pid)?1:0)||(C?C.kept:K(A.target))){A.preventDefault();return}if(!C)return;const M=C.pid===null?void 0:At.get(C.pid);if(M){At.delete(C.pid),p=C.pid;try{M.el.releasePointerCapture(C.pid)}catch{}$r(3,A,0)}X()}),r(e,"blur",()=>{d=null,X()});let N=0,G=!1,j=NaN,Y=NaN,re=null;const pe=A=>{const C=A.dataTransfer&&A.dataTransfer.types;return C?typeof C.contains=="function"&&!Array.isArray(C)?C.contains("Files"):Array.from(C).includes("Files"):!1},oe=A=>{A.wid=t,x.post("invar.drop",JSON.stringify(A),null)},le=A=>{G=!0;const[C,L]=Kf(A);if(C===j&&L===Y)return;j=C,Y=L;const M=JSON.stringify({type:"over",x:C,y:L,wid:t});if(re&&Ht.length>0&&Ht[Ht.length-1]===re){re[1]=M,re[3]=Tc("invar.drop")+Tc(M);return}const B=Ht.length;x.post("invar.drop",M,null),re=Ht.length===B+1?Ht[B]:null},Ae=A=>{const C=G;N=0,G=!1,j=NaN,Y=NaN,re=null,C&&A&&oe({type:"left"})};r(e,"dragenter",A=>{pe(A)&&(A.preventDefault(),N++,le(A))}),r(e,"dragover",A=>{if(pe(A)){if(A.preventDefault(),A.dataTransfer)try{A.dataTransfer.dropEffect="copy"}catch{}le(A)}}),r(e,"dragleave",A=>{G&&(N=Math.max(0,N-1),N===0&&Ae(!0))}),r(e,"drop",A=>{if(!pe(A)){Ae(!0);return}A.preventDefault(),Ae(!1);const[C,L]=Kf(A),M=x.dropFiles(A.dataTransfer);M>0?oe({type:"drop",x:C,y:L,pick:M,paths:[]}):oe({type:"left"})}),r(e,"blur",()=>Ae(!0)),r(e,"pagehide",()=>{E.clear(),Id.delete(t)}),r(De,"visibilitychange",()=>{De.hidden&&X()});const ie=A=>za()===8?A.metaKey:A.ctrlKey,de=(A,C)=>ie(A)&&(b.has(C)&&!(C==="l"&&A.shiftKey)||!A.altKey&&!(A.ctrlKey&&A.metaKey)&&["+","=","-","0"].includes(C)),me=A=>{if(za()!==8||!A.ctrlKey||A.metaKey)return 0;const C=/^[a-z]$/i.test(A.key)?A.key.toLowerCase():/^Key[A-Z]$/.test(A.code)?A.code.slice(3).toLowerCase():A.key;return A.altKey?{b:20,f:21}[C]||0:A.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(C)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[C]||0},Ie=[tt,hr].filter(Boolean);for(const A of Ie)o(A,"keydown",C=>{if(C.isComposing||C.keyCode===229)return;const L=c(C);if(ki&&y[C.key]){const q=y[C.key];if(q===54||q===51&&L===1){V(C,q,L);return}F(C,q,L),C.preventDefault();return}if(ki&&(C.metaKey||C.ctrlKey||C.altKey)&&!g[C.key]){if(C.getModifierState?.("AltGraph")&&!C.metaKey)return;const ne=C.key.length===1&&C.key.charCodeAt(0)>=32&&C.key.charCodeAt(0)<127?C.key.toLowerCase():_(C.code);ne&&!de(C,ne)&&(F(C,1e3+ne.charCodeAt(0),L),C.preventDefault());return}if(!ki&&za()===8&&C.ctrlKey&&!C.altKey&&!C.metaKey&&!C.shiftKey&&C.key.toLowerCase()==="o"){F(C,7,1),Te.key(3,0),C.preventDefault();return}const M=!ki&&me(C);if(M){F(C,M,C.shiftKey?1:0),C.preventDefault();return}if((C.metaKey||C.ctrlKey)&&!g[C.key]){const q=C.key.toLowerCase(),ne=ie(C)?{a:12,c:13,x:14}[q]:void 0;ne?(F(C,ne,L),C.preventDefault()):q.length===1&&!de(C,q)&&(F(C,1e3+q.charCodeAt(0),L),C.preventDefault());return}if(!ki&&C.key==="F10"&&L===1){V(C,51,L);return}const B=g[C.key];if(B===54){V(C,B,L);return}B&&(F(C,B,L),C.preventDefault())});i(e,"keydown",A=>{const C=A===$f;if(C&&($f=null),A.defaultPrevented&&!C||Bl(A.target)||_o||A.isComposing||A.keyCode===229||A.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(A.target?.tagName)||!ki&&A.altKey&&!A.shiftKey&&!A.ctrlKey&&!A.metaKey&&A.key==="ArrowLeft"&&N_(A))return;const L=c(A);if(!ki&&A.key==="F10"&&L===1){V(A,51,L);return}const M=g[A.key];if(M===54){V(A,M,L);return}if(M){F(A,M,L),A.preventDefault();return}const B=A.key.length===1?A.key.toLowerCase():"";if(!B||de(A,B))return;A.code==="Space"&&!A.repeat&&k(!0);const q=ie(A)?{a:12,c:13,x:14}[B]:void 0;F(A,q??1e3+B.charCodeAt(0),L),A.preventDefault()}),i(e,"mouseup",A=>{A.button===3&&N_(A)});for(const A of Ie)o(A,"input",C=>{if(C.isComposing||jn)return;const L=yi,M=A.value;yi=M;const[B,q,ne]=Kb(L,M,A.selectionStart);if(B===q&&ne===`
`){O(7,0);return}q>B&&Te.text(3,"",B,q),(q>B||ne)&&Te.text(0,ne,0,0)});for(const A of Ie)r(A,"blur",()=>{!oc&&_o&&Jf()>0&&!Bl(De.activeElement)&&(Te.text(7,"",0,0),x.requestFrame())});const ht=A=>{const C=[...A.clipboardData?.files||[]];if(C.length)Bd={files:C,text:A.clipboardData.getData("text/plain")||""},O(1118,za());else{const L=A.clipboardData?.getData("text/plain")||"";if(L&&Bl(A.target))Te.text(0,L,0,0);else if(L)return}A.preventDefault()};for(const A of Ie)o(A,"paste",ht);i(e,"paste",A=>{Bl(A.target)||ht(A)});for(const A of Ie)o(A,"compositionstart",()=>{if(jn=!0,Ia=!1,$n=null,A===tt){const C=Wb(A),L=Math.max(A.scrollWidth||0,C)+1024;A.style.left=`${Nl-C}px`,A.style.width=`${L}px`,A.scrollLeft=0}}),o(A,"compositionupdate",C=>{const L=C.data||"";L&&(Ia=!0),Te.text(1,L,L.length,0)});for(const A of Ie)o(A,"compositionend",C=>{const L=Ia;jn=!1,Ia=!1;const M=$n;if($n=null,A===tt&&(A.style.width=""),M&&(C.data||!L)){const[B,q,ne]=M;Nl=B,qf=q,Xf=ne,A.style.left=`${B}px`,A.style.top=`${q}px`,A.style.height=`${ne}px`}else A===tt&&(A.style.left=`${Nl}px`);yi=A.value,Te.text(1,"",0,0),C.data&&Te.text(0,C.data,0,0)});const Le=()=>Re(t,()=>{Fo=!0,oa=!1,x.requestFrame()});r(e,"resize",Le),r(e,"scroll",()=>{oa=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{oa=!1,x.requestFrame()}),r(e.visualViewport,"scroll",()=>{oa=!1,x.requestFrame()}));const et=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),ct=A=>{if(nr)try{nr.abort()}catch{}nr=typeof AbortController=="function"?new AbortController:null;const C=nr?nr.signal:void 0;if(ar){try{ar.disconnect()}catch{}ar=null}m(A,C),t===0?(A.addEventListener("webglcontextlost",$b,l(void 0,C)),A.addEventListener("webglcontextrestored",()=>Re(0,Qb),l(void 0,C))):(A.addEventListener("webglcontextlost",L=>{L.preventDefault(),Re(t,M0)},l(void 0,C)),A.addEventListener("webglcontextrestored",()=>Re(t,()=>{oi(),Jo(),Dt=-1,J[t]&&J[t].texs&&J[t].texs.clear(),Ud(),x.requestFrame()}),l(void 0,C))),et&&(ar=new et(Le),ar.observe(A))};if(Qa=ct,ct($),e.matchMedia){let A;const C=()=>{A&&A.removeEventListener("change",L),A=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),A.addEventListener("change",L)},L=()=>{C(),x.requestFrame()};C()}}const Vb=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{De.body.style.cursor=Vb[e]||"default"},x.setSystemTip=e=>{const t=$||De.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{if(n&&i.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),i.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function y_(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function E_(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function T_(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,i=r.height;if(!(n>0&&i>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(n,i),c=s.getContext("2d");if(!c)throw new Error("no 2d context");return c.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,c)=>o.toBlob(u=>u?s(u):c(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=y_(),r=E_();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=T_(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let yd=0;const Ei=new Map;function R_(){if(!Ei.size)return;const e=Array.from(Ei.values());Ei.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if(H)return 0;const t=y_(),r=E_();if(!t||!t.write||!r)return 0;let n,i;const o=new Promise((d,p)=>{n=d,i=p});o.catch(()=>{});const l=yd=yd>=1073741823?1:yd+1,s={resolveBlob:n,rejectBlob:i,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},c=d=>{if(s.doneFired||s.cancelled||H)return;s.doneFired=!0,Ei.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=s.onDone;s.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,i(d),0}return Ei.set(l,s),Promise.resolve(u).then(()=>c(!0),()=>c(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=Ei.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||H)){r.finishCalled=!0;try{const n=T_(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(i=>{r.cancelled||H||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(i))},i=>{r.cancelled||H||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},x.clipboardImageCancel=e=>{const t=Ei.get(e);t&&(Ei.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Jt=null,A_=[];x.textMenuOwn=e=>{A_=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,n,i,o)=>{if(!e){Jt&&(Jt.remove(),Jt=null);return}if(!Jt){Jt=document.createElement("div"),Jt.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Jt.addEventListener(d,p=>p.stopPropagation());document.body.append(Jt)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>Te.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Te.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,za())],[8,l?"\u5168\u9009":"Select all",()=>Te.key(12,0)],...A_.map((d,p)=>[64,d,()=>Te.key(60+p,0)])];Jt.replaceChildren();for(const[d,p,h]of s){if(!(o&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",g=>{g.stopPropagation(),Jt&&(Jt.remove(),Jt=null),h(),x.requestFrame()}),Jt.append(m)}const c=$.getBoundingClientRect(),u=r-48;Jt.style.left=c.left+t+n/2+"px",Jt.style.top=c.top+(u>=8?u:r+i+12)+"px"};const M_=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!M_)return-1;const r=M_.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Vd&&t.splice(0,t.length-Vd)},x.benchMode=()=>Number(fc.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>wd;const Ed=new Map,Ti=new Map,Hf=[];let Ba=0,Xe=0,Ri=!1,Ai=!1;function Td(e){!un||!un.u||!un.u.u_gamut||un.gamutSent!==e&&(a.uniform1f(un.u.u_gamut,e),un.gamutSent=e)}function k_(e,t,r){let n=Xe?1:0;if(e>0&&t){let i;if(r!==void 0)i=r?1:0;else if(e<=ze)i=t.gamutP3?1:0;else if(t.gamutP3!==void 0)i=t.gamutP3?1:0;else return n;i&&!Xe?n|=2:!i&&Xe&&(n|=4)}return n}function Yb(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function go(){const e=Xe,r=Ba===1&&Yb(Un||(typeof window<"u"?window:null))?1:0;if(ot()&&Ee&&Ee.ctx&&_e&&_e.device&&!_e.lost){if((r?!Ai:Ai)||Xe!==r){const n=o=>{const l={device:_e.device,format:_e.surfFmt,alphaMode:"premultiplied",usage:X_};return o&&(l.colorSpace=o),l};let i=!1;if(r)try{Ee.ctx.configure(n("display-p3")),i=!0}catch{try{Ee.ctx.configure(n())}catch{}}else try{Ee.ctx.configure(n())}catch{}Ai=i,Xe=i?1:0,Xe!==e&&(Xc(),Ee.blPyCache=null,Ee.cvOk=!1,Ee.swapOk=!1,Ee.solidBundle=null,Ze=!0,x.requestFrame())}return}if(a&&!(a.isContextLost&&a.isContextLost())){if((r?!Ri:Ri)||Xe!==r){let n=!1;if(r){if("drawingBufferColorSpace"in a)try{a.drawingBufferColorSpace="display-p3",n=a.drawingBufferColorSpace==="display-p3"}catch{}if(n&&"unpackColorSpace"in a)try{a.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in a)try{a.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in a)try{a.unpackColorSpace="srgb"}catch{}}if(Ri=!!(r&&n),Xe=Ri?1:0,Xe!==e){if(Q!==0&&J[Q]&&J[Q].texs)for(const[i,o]of J[Q].texs)i>ur&&i<=_l&&o&&(o.gen=-1);Xc(),lr=null,st=!1,Ze=!0,bt++,x.requestFrame()}}return}Xe=0}function S_(){if(!J[0]){go();return}for(let e=0;e<Ye;e++){const t=J[e];!t||e!==0&&(t.closed||t.closing)||Re(e,go)}}let Gl=null;function F_(e){if(!e||e.closed||e.closing||e.p3Unsub||Ba!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const n=e.wid,i=()=>{Ba===1&&!e.closed&&!e.closing&&Re(n,go)};typeof r.addEventListener=="function"?(r.addEventListener("change",i),e.p3Unsub=()=>{try{r.removeEventListener("change",i)}catch{}}):typeof r.addListener=="function"&&(r.addListener(i),e.p3Unsub=()=>{try{r.removeListener(i)}catch{}})}catch{}}function D_(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function L_(){if(Gl){try{Gl()}catch{}Gl=null}for(let e=1;e<Ye;e++)J[e]&&D_(J[e])}function jb(){if(Ba!==1){L_();return}if(!Gl&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{Ba===1&&S_()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),Gl=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),Gl=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<Ye;e++){const t=J[e];t&&!t.closed&&!t.closing&&F_(t)}}x.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(Ba=t,jb(),S_(),!0)},x.surfaceGamut=()=>Xe?1:0;const P_=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Ed.get(e);if(!t&&(t=matchMedia(e),Ed.set(e,t),t)){const r=n=>{Ti.set(e,!!(n&&"matches"in n?n.matches:t.matches)),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),Ti.set(e,!!t.matches),Hf.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),Ti.set(e,!!t.matches),Hf.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var C_=()=>{for(const e of Hf)e();Hf.length=0,Ed.clear(),Ti.clear(),L_(),Ba=0,Xe=0,Ri=!1,Ai=!1};if(x.mediaMatches=e=>{if(Ti.has(e))return Ti.get(e);const t=P_(e);return Ti.has(e)?Ti.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])P_(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Rd=null,U_=!1;x.setBack=e=>{Rd=e},x.backEnabled=e=>{U_=e};const N_=e=>!Rd||!U_?!1:(e.preventDefault(),Rd(2,0,1,0),!0);let zl=null,ql=!1;const $b=e=>{e.preventDefault(),tf(!0),Re(0,M0),zl&&requestAnimationFrame(()=>zl.restoreContext())},Qb=()=>{if(rr=1,Ct=[[0,0]],Fr)for(let e=0;e<Ye;e++){const t=J[e];e===Q||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Bc(t.gl,1),t.cvOk=!1,t.blPyCache=null)}oi(),Jo(),pt.clear();for(const e of bn.values())e.prog=null;Os=null,il=null,ol=null,ll=null,sl=null,cl=null,mt=null,Dt=-1,Er();for(const e of zt.values())e.tex=null,vl(e);for(const[e,t]of He)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Co.delete(je+":"+e),jf(e),t.pdf?ed(e,t):Cf(e,t.bytes||t.blob,t.maxPx));zl=null,ql=!0,xe&&xe(w0,0,0),x.requestFrame()};x.drive=e=>$e.drive(e);const Jb=4*1024*1024;let I=null,z=0,Ad=42;const dr=new Map;let I_=1;const B_=typeof TextDecoder<"u"?new TextDecoder:null,Md=e=>{if(B_)return B_.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let xo=null;function Zb(){if(I)return Promise.resolve(I);if(xo)return xo;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=cc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),xo=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const i=new Uint8Array(n,0,4);return i[0]!==0||i[1]!==97||i[2]!==115||i[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const i=n.instance.exports,o=i.ghostty_alloc(0,4096);if(!o)return null;I=i,z=o;try{const l=i.ghostty_type_json(),s=new Uint8Array(i.memory.buffer);let c=l;for(;s[c]!==0;)c++;const d=JSON.parse(Md(s.subarray(l,c)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Ad=d)}catch{}return I}).then(n=>(n||(xo=null),n)).catch(()=>(xo=null,null)),xo}catch{return xo=null,Promise.resolve(null)}}function O_(e){const t=new DataView(I.memory.buffer),r=new Uint8Array(I.memory.buffer),n=z+440,i=l=>(t.setUint16(n,l,!0),r[n+2]=0,I.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return i(1)&&(o|=1),i(2004)&&(o|=2),r[z]=0,I.ghostty_terminal_get(e.term,11,z)===0&&r[z]!==0&&(o|=4),t.setInt32(z,0,!0),I.ghostty_terminal_get(e.term,6,z)===0&&t.getInt32(z,!0)===1&&(o|=8),i(1007)&&(o|=16),i(1004)&&(o|=32),I.ghostty_terminal_get(e.term,31,z+112)===0&&(o|=64),r[z]=1,(I.ghostty_terminal_get(e.term,32,z)!==0||r[z]!==0)&&(o|=128),o}function G_(e,t){if(!I)return null;const r=e>0?e:1,n=t>0?t:1;if(I.ghostty_terminal_new(0,z,r,n)!==0)return null;const i=new DataView(I.memory.buffer).getUint32(z,!0);if(I.ghostty_render_state_new(0,z)!==0)return I.ghostty_terminal_free(i),null;const o=new DataView(I.memory.buffer).getUint32(z,!0);if(I.ghostty_render_state_row_iterator_new(0,z)!==0)return I.ghostty_render_state_free(o),I.ghostty_terminal_free(i),null;const l=new DataView(I.memory.buffer).getUint32(z,!0);if(I.ghostty_render_state_row_cells_new(0,z)!==0)return I.ghostty_render_state_row_iterator_free(l),I.ghostty_render_state_free(o),I.ghostty_terminal_free(i),null;const s=new DataView(I.memory.buffer).getUint32(z,!0);new DataView(I.memory.buffer).setUint32(z,Jb,!0),I.ghostty_terminal_set(i,28,z);let c=0,u=0;return I.ghostty_mouse_encoder_new(0,z)===0&&(c=new DataView(I.memory.buffer).getUint32(z,!0),new Uint8Array(I.memory.buffer)[z]=1,I.ghostty_mouse_encoder_set(c,5,z)),I.ghostty_mouse_event_new(0,z)===0&&(u=new DataView(I.memory.buffer).getUint32(z,!0)),{term:i,render:o,rowIt:l,cells:s,mouse:c,mouseEv:u}}function z_(e,t){const r=t.length;if(r<=2816)new Uint8Array(I.memory.buffer).set(t,z+1280),I.ghostty_terminal_vt_write(e.term,z+1280,r);else{const n=I.ghostty_alloc(0,r);if(!n)return;new Uint8Array(I.memory.buffer).set(t,n),I.ghostty_terminal_vt_write(e.term,n,r),I.ghostty_free(0,n,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!I){const l=I_++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return dr.set(l,s),Zb().then(c=>{const u=dr.get(l);if(!u||!u.pending)return;const d=c?G_(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,x.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let h=0;h<p.length;h++){const m=p[h];m.op==="write"?z_(u,m.data):m.op==="resize"?(I.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&q_(u,m.kind,m.value)}x.requestFrame()}),l}const i=G_(r,n);if(!i)return 0;const o=I_++;return dr.set(o,{...i,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},x.termWrite=(e,t)=>{const r=dr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}I&&z_(r,t)}},x.termResize=(e,t,r,n,i)=>{const o=dr.get(e);if(!o||o.closed)return;const l=t>0?t:1,s=r>0?r:1,c=n>0?n:8,u=i>0?i:16;if(o.pending){o.cols=l,o.rows=s,o.pendingOps.push({op:"resize",cols:l,rows:s,cw:c,ch:u});return}I&&(I.ghostty_terminal_resize(o.term,l,s,c,u),o.mouseSynced=!1)},x.termModes=e=>{const t=dr.get(e);return t&&t.closed?-1:t&&!t.pending&&I?O_(t):0},x.termFrame=(e,t)=>{const r=dr.get(e);if(!r||r.pending||r.closed||!I||I.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(I.memory.buffer),i=new Uint8Array(I.memory.buffer);t&1&&(n.setInt32(z,2,!0),I.ghostty_render_state_set(r.render,1,z)),I.ghostty_render_state_get(r.render,1,z);const o=n.getUint16(z,!0);I.ghostty_render_state_get(r.render,2,z);const l=n.getUint16(z,!0);I.ghostty_render_state_get(r.render,3,z);const s=n.getInt32(z,!0);i[z]=0,I.ghostty_render_state_get(r.render,11,z);const c=i[z]!==0;i[z]=0,I.ghostty_render_state_get(r.render,14,z);const u=i[z]!==0;i[z]=0,I.ghostty_render_state_get(r.render,12,z);const d=i[z]!==0;n.setInt32(z,1,!0),I.ghostty_render_state_get(r.render,10,z);const p=n.getInt32(z,!0);let h=0,m=0,g=!1;u&&(I.ghostty_render_state_get(r.render,15,z),h=n.getUint16(z,!0),I.ghostty_render_state_get(r.render,16,z),m=n.getUint16(z,!0),i[z]=0,I.ghostty_render_state_get(r.render,17,z),g=i[z]!==0);const y=I.ghostty_terminal_get(r.term,18,z)===0,_=y?i[z]:0,b=y?i[z+1]:0,T=y?i[z+2]:0,v=I.ghostty_terminal_get(r.term,19,z)===0,w=v?i[z]:0,E=v?i[z+1]:0,R=v?i[z+2]:0,S=I.ghostty_terminal_get(r.term,20,z)===0,k=S?i[z]:0,F=S?i[z+1]:0,D=S?i[z+2]:0;let U=0;c&&u&&(U|=1),d&&(U|=2),g&&(U|=4),S&&(U|=8),y&&(U|=16),v&&(U|=32);const V=O_(r);n=new DataView(I.memory.buffer),i=new Uint8Array(I.memory.buffer);const K=z+16;n.setBigUint64(K,0n,!0),n.setBigUint64(K+8,0n,!0),n.setBigUint64(K+16,0n,!0),I.ghostty_terminal_get(r.term,9,K);const W=Number(n.getBigUint64(K,!0)&0xffffffffn)>>>0,O=Number(n.getBigUint64(K+8,!0)&0xffffffffn)>>>0,X=Number(n.getBigUint64(K+16,!0)&0xffffffffn)>>>0;let N=r.buf,G=0;const j=et=>{if(G+et<=N.length)return;let ct=N.length*2;for(;ct<G+et;)ct*=2;const A=new Uint8Array(ct);A.set(N.subarray(0,G)),N=r.buf=A},Y=et=>{j(1),N[G++]=et&255},re=et=>{j(2),N[G++]=et&255,N[G++]=et>>>8&255},pe=et=>{j(4),N[G++]=et&255,N[G++]=et>>>8&255,N[G++]=et>>>16&255,N[G++]=et>>>24&255};Y(1),Y(s===2?2:s===1?1:0),re(o),re(l),re(h),re(m),Y(p>=0&&p<=3?p:1),Y(U),re(V),Y(_),Y(b),Y(T),Y(w),Y(E),Y(R),Y(k),Y(F),Y(D),Y(0),pe(W),pe(O),pe(X);const oe=G;re(0),pe(0);let le=0,Ae=!1;const ie=z+512,de=z+256,me=z+160,Ie=z+176,ht=z+192,Le=BigInt(Ad);if(s!==0&&(n.setUint32(z,r.rowIt,!0),I.ghostty_render_state_get(r.render,4,z)===0))for(;I.ghostty_render_state_row_iterator_next_dirty(r.rowIt,z);){n=new DataView(I.memory.buffer),i=new Uint8Array(I.memory.buffer);const et=n.getUint16(z,!0);n.setUint32(de,8,!0);let ct=65535,A=65535;I.ghostty_render_state_row_get(r.rowIt,4,de)===0&&(ct=n.getUint16(de+4,!0),A=n.getUint16(de+6,!0)),re(et),re(ct),re(A);const C=G;re(0);let L=0;if(n.setUint32(z,r.cells,!0),I.ghostty_render_state_row_get(r.rowIt,3,z)===0){let M=0;for(;I.ghostty_render_state_row_cells_next(r.cells);){const B=M++;let q=0;if(I.ghostty_render_state_row_cells_get(r.cells,1,z)===0){const qa=n.getBigUint64(z,!0);q=Number(qa>>Le&3n)}if(q===2||q===3)continue;n.setUint32(Ie,ht,!0),n.setUint32(Ie+4,64,!0),n.setUint32(Ie+8,0,!0);let ne=I.ghostty_render_state_row_cells_get(r.cells,9,Ie)===0?n.getUint32(Ie+8,!0):0;ne===1&&i[ht]===32&&(ne=0),ne>64&&(ne=64),i.fill(0,me,me+16),I.ghostty_render_state_row_cells_get(r.cells,2,me);const ce=n.getUint16(me+12,!0)&2047,he=I.ghostty_render_state_row_cells_get(r.cells,6,z)===0,fe=he?i[z]:0,Be=he?i[z+1]:0,at=he?i[z+2]:0,ve=I.ghostty_render_state_row_cells_get(r.cells,5,z)===0,Zt=ve?i[z]:0,bo=ve?i[z+1]:0,Sn=ve?i[z+2]:0;let Jr=!1,er=0,mr=0,Tt=0;const Fi=i[me+8];if(Fi===2)er=i[me+9],mr=i[me+10],Tt=i[me+11],Jr=!0;else if(Fi===1&&(Ae||(Ae=I.ghostty_render_state_get(r.render,9,ie)===0),Ae)){const qa=i[me+9]*3;er=i[ie+qa],mr=i[ie+qa+1],Tt=i[ie+qa+2],Jr=!0}if(ne===0&&!ve&&(ce&2e3)===0)continue;let Zn=ce;he&&(Zn|=2048),ve&&(Zn|=4096),Jr&&(Zn|=8192),re(B),Y(q===1?2:1),Y(ne),re(Zn),he&&(Y(fe),Y(Be),Y(at)),ve&&(Y(Zt),Y(bo),Y(Sn)),Jr&&(Y(er),Y(mr),Y(Tt)),ne>0&&(j(ne),N.set(i.subarray(ht,ht+ne),G),G+=ne),L++}}N[C]=L&255,N[C+1]=L>>>8&255,le++}return I.ghostty_render_state_clean(r.render),N[oe]=le&255,N[oe+1]=le>>>8&255,N.slice(0,G)};function q_(e,t,r){const n=z+88,i=new DataView(I.memory.buffer);if(new Uint8Array(I.memory.buffer).fill(0,n,n+24),t===0)i.setInt32(n,2,!0),i.setInt32(n+8,r|0,!0);else if(t===1)i.setInt32(n,0,!0);else if(t===2)i.setInt32(n,1,!0);else if(t===3)i.setInt32(n,3,!0),i.setUint32(n+8,r>0?r>>>0:0,!0);else return;I.ghostty_terminal_scroll_viewport(e.term,n)}x.termScroll=(e,t,r)=>{const n=dr.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}I&&q_(n,t,r)}},x.termSelect=(e,t,r,n,i,o)=>{const l=dr.get(e);if(!l||l.pending||l.closed||!I)return 0;const s=z+112;if(t===0)return l.dragActive=!1,I.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(I.memory.buffer).fill(0,s,s+20),I.ghostty_terminal_select_all(l.term,s)===0&&I.ghostty_terminal_set(l.term,22,s)===0?1:0;const c=new DataView(I.memory.buffer),u=new Uint8Array(I.memory.buffer);I.ghostty_terminal_get(l.term,1,z);const d=Math.max(1,c.getUint16(z,!0));I.ghostty_terminal_get(l.term,2,z);const p=Math.max(1,c.getUint16(z,!0)),h=(w,E)=>w<=0?0:w>=E?E-1:w|0,m=h(r,d),g=h(n,p),y=h(i,d),_=h(o,p),b=z+40,T=z+64,v=z+136;if(u.fill(0,b,b+48),c.setInt32(b,1,!0),c.setUint16(b+8,m,!0),c.setUint32(b+12,g,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,v,v+24),I.ghostty_terminal_grid_ref(l.term,b,v+4)!==0?0:(c.setUint32(v,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?I.ghostty_terminal_select_word(l.term,v,s):I.ghostty_terminal_select_line(l.term,v,s))===0&&I.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const w=z+16;c.setBigUint64(w+8,0n,!0),I.ghostty_terminal_get(l.term,9,w);const E=Number(c.getBigUint64(w+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=m,l.dragScreenY0=E+g,l.dragActive=!0}return u.fill(0,b,b+48),c.setInt32(b,2,!0),c.setUint16(b+8,l.dragScreenX0,!0),c.setUint32(b+12,l.dragScreenY0>>>0,!0),c.setInt32(T,1,!0),c.setUint16(T+8,y,!0),c.setUint32(T+12,_,!0),u.fill(0,s,s+20),I.ghostty_terminal_grid_ref(l.term,b,s)!==0||I.ghostty_terminal_grid_ref(l.term,T,s+8)!==0?0:I.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function ev(e,t){if(I.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(I.memory.buffer),n=new Uint8Array(I.memory.buffer);if(r.setUint32(z,e.rowIt,!0),I.ghostty_render_state_get(e.render,4,z)!==0)return"";const i=z+256,o=z+176,l=z+192,s=BigInt(Ad),c=[];for(;I.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(I.memory.buffer),n=new Uint8Array(I.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(i,8,!0),I.ghostty_render_state_row_get(e.rowIt,4,i)!==0)continue;u=r.getUint16(i+4,!0),d=r.getUint16(i+6,!0)}if(r.setUint32(z,e.cells,!0),I.ghostty_render_state_row_get(e.rowIt,3,z)!==0)continue;let p=0,h="";for(;I.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(I.ghostty_render_state_row_cells_get(e.cells,1,z)===0){const y=Number(r.getBigUint64(z,!0)>>s&3n);if(y===2||y===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const g=I.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;h+=g>0?Md(n.subarray(l,l+Math.min(g,64))):" "}c.push(h.replace(/ +$/,""))}for(;!t&&c.length>0&&c[c.length-1]==="";)c.pop();return c.join(`
`)}x.termText=(e,t)=>{const r=dr.get(e);if(!r||r.pending||r.closed||!I)return"";const n=z+112;if(t!==0&&I.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&I.ghostty_formatter_terminal_new&&I.ghostty_formatter_terminal_new(0,z,r.term)===0){let i=new DataView(I.memory.buffer),o=new Uint8Array(I.memory.buffer);const l=i.getUint32(z,!0);o[z]=1,I.ghostty_formatter_set(l,3,z),I.ghostty_formatter_set(l,2,z),I.ghostty_formatter_set(l,4,n);let s="";if(I.ghostty_formatter_format_alloc(l,0,z,z+4)===0){i=new DataView(I.memory.buffer),o=new Uint8Array(I.memory.buffer);const c=i.getUint32(z,!0),u=i.getUint32(z+4,!0);c&&u&&(s=Md(o.subarray(c,c+u))),I.ghostty_free(0,c,u)}return I.ghostty_formatter_free(l),s}return ev(r,t!==0)},x.termMouse=(e,t,r,n,i,o,l,s,c,u)=>{const d=dr.get(e);if(!d||d.pending||d.closed||!I||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(I.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(I.memory.buffer),h=new Uint8Array(I.memory.buffer);h[z]=d.mouseButtons!==0?1:0,I.ghostty_mouse_encoder_set(d.mouse,4,z);const m=z+264;h.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,s>0?s:1,!0),p.setUint32(m+12,c>0?c:1,!0),p.setUint32(m+16,u>0?u:1,!0),I.ghostty_mouse_encoder_set(d.mouse,3,m),I.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?I.ghostty_mouse_event_set_button(d.mouseEv,r):I.ghostty_mouse_event_clear_button(d.mouseEv),I.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const g=z+432;p.setFloat32(g,i<0?0:i,!0),p.setFloat32(g+4,o<0?0:o,!0),I.ghostty_mouse_event_set_position(d.mouseEv,g);const y=z+304;if(p.setUint32(z,0,!0),I.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,y,128,z)!==0)return new Uint8Array(0);const _=new DataView(I.memory.buffer).getUint32(z,!0);return _?new Uint8Array(I.memory.buffer).slice(y,y+_):new Uint8Array(0)},x.termClose=e=>{const t=dr.get(e);t&&(dr.delete(e),!(t.pending||t.closed||!I)&&(t.mouseEv&&I.ghostty_mouse_event_free(t.mouseEv),t.mouse&&I.ghostty_mouse_encoder_free(t.mouse),I.ghostty_render_state_row_cells_free(t.cells),I.ghostty_render_state_row_iterator_free(t.rowIt),I.ghostty_render_state_free(t.render),I.ghostty_terminal_free(t.term),dr.delete(e)))};const Lv=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Pv=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,X_=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,kd=3;function lc(e){if(e){_e&&_e.cancelPendingMipmap&&_e.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const W_=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Ge=null,sc=null,Sd=null,Xl=null;function pr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function tv(e){if(Ge)return Ge;if(typeof e!="function")return null;let t=null;try{t=e(ov())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<W_.length;r++)if(typeof t[W_[r]]!="function")return null;return Ge=t,Ge}function K_(e,t){typeof t=="function"&&(vt||H||te==="webgl2"||te==="none"||xr&&xr.settled||(Sd=e,sc=t,xr&&!xr.settled&&typeof xr.onCompanion=="function"&&xr.onCompanion(e===kd?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{K_(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&K_(e.abi,e.factory)}function rv(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(cc&&typeof URL=="function")try{const n=e?new URL(cc,e):new URL(cc),i=new URL("./host_webgpu.js",n);return n.search&&(i.search=n.search),i.href}catch{}return"./host_webgpu.js"}function H_(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,i=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&i>=64&&o>=262144}function Fd(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(It=Math.max(0,It-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),It+t<=m1?(It+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!vt&&!H&&te==="webgpu"?(Re(0,()=>Qn("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function Wl(){if(Xl){const t=Xl;Xl=null,t({cancelled:!0})}if(!xr)return;const e=xr;if(xr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,pr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const nv=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function Vf(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function av(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&nv.test(r[n]))return!0}return!1}function V_(){if(xr||vt||H||!xc())return xr;const e=Vf();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const i={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};i.promise=new Promise(u=>{n=u}),i.settle=u=>{if(i.settled){u&&u.device&&pr(u.device);return}if(i.settled=!0,i.onCompanion=null,i.timer&&(clearTimeout(i.timer),i.timer=0),i.script&&(i.script.onload=null,i.script.onerror=null,i.script=null),!u||!u.ok){if(i.device){const d=i.device;i.device=null,pr(d)}u&&u.device&&pr(u.device)}n(u)},i.promise.catch(()=>{}),xr=i;let o=null,l=null,s=!1;const c=()=>{if(s||i.settled||i.cancelled||H||!o||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{i.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(i.settled||i.cancelled||H)){if(!d||!d.ok){i.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}i.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{i.settled||i.cancelled||H||i.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(i.onCompanion=u=>{if(i.settled||i.cancelled||H)return;if(!u||!u.ok||typeof u.factory!="function"){i.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=tv(u.factory);if(!d){i.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,c()},i.timer=setTimeout(()=>{i.timedOut=!0,i.timer=0,i.settle({ok:!1,reason:"wgpu-timeout"})},r),sc)i.onCompanion(Sd===kd?{ok:!0,factory:sc}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")i.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=rv();if(!u)i.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");i.script=d,d.async=!0,d.src=u,d.onload=()=>{i.settled||i.cancelled||H||(sc?i.onCompanion(Sd===kd?{ok:!0,factory:sc}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):i.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{i.settled||i.cancelled||H||i.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?i.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{i.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!i.settled&&!i.cancelled&&!H&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||H)return;if(!u)try{u=await e.requestAdapter({})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||H)return;if(!u){i.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=p0();if((!d||d==="auto")&&av(u)){i.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!H_(u.limits)){i.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{p=await u.requestDevice()}catch{i.settle({ok:!1,reason:"wgpu-device-error"});return}if(i.settled||i.cancelled||H){pr(p);return}if(!p){i.settle({ok:!1,reason:"wgpu-no-device"});return}if(i.device=p,p.limits&&!H_(p.limits)){i.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const g=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+g)});const h=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:h},c()}catch{i.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{i.settle({ok:!1,reason:"wgpu-probe-error"})}),i}function iv(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d");if(!i)return null;i.drawImage(e,0,0);const l=i.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let c=0;c<s.length;c+=4){const u=l[c+3];u===255?(s[c]=l[c],s[c+1]=l[c+1],s[c+2]=l[c+2],s[c+3]=255):u===0?(s[c]=0,s[c+1]=0,s[c+2]=0,s[c+3]=0):(s[c]=(l[c]*u+127)/255|0,s[c+1]=(l[c+1]*u+127)/255|0,s[c+2]=(l[c+2]*u+127)/255|0,s[c+3]=u)}return s}catch{return null}}function ov(){return{AD_MAX:dt,AD_PEAK_W:zc,ATLAS:4096,BLUR_LAYERS:Oc,FRAME_SNAP_ID_MAX:Cm,FRAME_SNAP_ID_MIN:Pm,GLASS_SLOTS:Ar,H:x,INST:P,LAYER_TEX:ze,MB_BLUR_2D_PX:Qp,MB_BLUR_2D_SG:$0,MB_BLUR_7X7_SG:Q0,MB_WINS:Ye,MB_X4_SG:Ms,STREAM_TEX:ur,VEIL_MAX:In,VEIL_SETTLE_SEC:Zp,VEIL_TAU:Jp,adAdvanceCurMask:rm,adCollectAndMatch:tm,adFillUniforms:eu,adFinalizeFrame:nu,adNextDt:tu,bandOut:wa,bareTextBox:Ro,blur2dLooks:_m,blurDownsamplePlan:No,blurParams:ys,boxHits:eo,captureKeys:xn,closeGlassParts:mm,computeDonorPlan:hu,customShaders:bn,cut:Z,damageBounds:rl,damageHits:Us,damagePinnedSlots:to,destroyDeviceOnce:pr,donorEligTids:Cs,fallbackToWebGL2:Qn,finishPresent:Ef,frameBoxes:jc,frameIndex:tl,freeVideoPicture:gl,gadBox:Gn,ggb:Ts,glassIdleTick:Wc,gmap:yt,grabLevels:uu,grabOf:Zi,grabSame:wm,blurLayerBounds:$c,blurBitsShiftEq:Wp,grabShiftSame:ym,grad:Y0,gshape:V0,guvc:nt,images:He,inWin:Re,invalidateWgpuSurfaces:lu,isRedundantClearRect:gu,isSimpleRect:Bs,isWgpuActive:ot,applyCurrentWinColorGamut:go,colorGamutRequested:()=>Ba===1,surfaceGamutP3:()=>Xe===1,layers:pt,liquidKindFor:Dc,mbBands:Lm,meshExactInt:mi,mipCount:bs,outsideCut:mu,plainBlurBits:Xp,plainClip:gs,progLevelPx:N0,rememberCapture:Ns,resetsGlassBinding:cu,rtH:cn,rtScale:Cn,rtW:sn,shiftStretched:Yc,shotAt:lt,slotGone:Ga,slotsForget:Oa,slotsInvalidate:Xc,slotsInvalidateLayer:Yi,streams:zt,rideNext:fm,rideShown:pm,takeParts:cm,texSourceOf:no,underSame:Rm,underShiftSame:Em,underTake:du,veilAssign:Z0,views:ge,webglBackend:Hc,webglGlassLightAngle:om,webglRenderDirty:lm,webglRenderScrollShift:sm,wins:J,withVideoPictures:vh,writeRefFrameDataUrl:Ku,get activeBackendKind(){return te},set activeBackendKind(e){te=e},get adCurDt(){return Xo},set adCurDt(e){Xo=e},get adCurMask(){return Br},set adCurMask(e){Br=e},get adFrameSerial(){return Nr},set adFrameSerial(e){Nr=e},get adMode(){return sr},set adMode(e){sr=e},get adSameAgain(){return Ko},set adSameAgain(e){Ko=e},get adSettling(){return va},set adSettling(e){va=e},get adSlots(){return Ue},set adSlots(e){Ue=e},get adStreamsSeen(){return Wo},set adStreamsSeen(e){Wo=e},get adToldSame(){return Ho},set adToldSame(e){Ho=e},get atlasPagesN(){return rr},set atlasPagesN(e){rr=e},get canvas(){return $},set canvas(e){$=e},get cb(){return Te},set cb(e){Te=e},get contextAnew(){return ql},set contextAnew(e){ql=e},get cssH(){return kt},set cssH(e){kt=e},get cssW(){return Kt},set cssW(e){Kt=e},get curH(){return Sr},set curH(e){Sr=e},get curScale(){return Pn},set curScale(e){Pn=e},get curW(){return kr},set curW(e){kr=e},get cutOn(){return Ne},set cutOn(e){Ne=e},get deviceGen(){return Rt},set deviceGen(e){Rt=e},get dirty(){return Ft},set dirty(e){Ft=e},get dirtyTold(){return Ot},set dirtyTold(e){Ot=e},get dirtyWhole(){return Ze},set dirtyWhole(e){Ze=e},get donorOfBuf(){return pi},set donorOfBuf(e){pi=e},get donorPlanReady(){return nl},set donorPlanReady(e){nl=e},get dpr(){return se},set dpr(e){e!==se&&wi(),se=e},get drewMissing(){return jt},set drewMissing(e){jt=e},get f32(){return f},set f32(e){f=e},get f32Gen(){return qn},set f32Gen(e){qn=e},get fallbackLocked(){return vt},set fallbackLocked(e){vt=e},get fastRectOn(){return Is},set fastRectOn(e){Is=e},get firstFrameSubmitted(){return Xd},set firstFrameSubmitted(e){Xd=e},get gadN(){return $o},set gadN(e){$o=e},get glassDrawn(){return di},set glassDrawn(e){di=e},get glassLightAngle(){return Or},set glassLightAngle(e){Or=e},get glassSlotsClock(){return Go},set glassSlotsClock(e){Go=e},get gn(){return Rs},set gn(e){Rs=e},get gthrough(){return As},set gthrough(e){As=e},get lastB(){return jo},set lastB(e){jo=e},get lastG(){return Yo},set lastG(e){Yo=e},get lastKept(){return Ir},set lastKept(e){Ir=e},get lastN(){return ui},set lastN(e){ui=e},get lastR(){return Vo},set lastR(e){Vo=e},get missing(){return gn},set missing(e){gn=e},get refFrameName(){return jr},set refFrameName(e){jr=e},get renderBackend(){return $e},set renderBackend(e){$e=e},get rendering(){return zn},set rendering(e){zn=e},get shiftCh(){return el},set shiftCh(e){el=e},get shiftCw(){return Zo},set shiftCw(e){Zo=e},get shiftCx(){return ji},set shiftCx(e){ji=e},get shiftCy(){return $i},set shiftCy(e){$i=e},get shiftDxPx(){return Qi},set shiftDxPx(e){Qi=e},get shiftDyPx(){return Ji},set shiftDyPx(e){Ji=e},get shiftHas(){return cr},set shiftHas(e){cr=e},get stopped(){return H},set stopped(e){H=e},get streamShows(){return Sa},set streamShows(e){Sa=e},get stripsOn(){return ef},set stripsOn(e){ef=e},get underIdx(){return Cr},set underIdx(e){Cr=e},get underNowN(){return ma},set underNowN(e){ma=e},get underPicked(){return ha},set underPicked(e){ha=e},get underRows(){return gt},set underRows(e){gt=e},get underRowsN(){return zo},set underRowsN(e){zo=e},get veil(){return ee},set veil(e){ee=e},get videoPending(){return Af},set videoPending(e){Af=e},get wgpuFramePipelinesPending(){return hc},set wgpuFramePipelinesPending(e){hc=e},get wgpuLayerGen(){return Wd},set wgpuLayerGen(e){Wd=e},get wgpuPipelinesPending(){return f0},set wgpuPipelinesPending(e){f0=e},get wgpuState(){return _e},set wgpuState(e){_e=e},get wgpuWin(){return Ee},set wgpuWin(e){Ee=e},get winActive(){return Q},set winActive(e){Q=e}}}function lv(e){Ge&&Ge.destroyWgpuWin(e)}function Yf(){Ge?Ge.destroyWgpuDevice():(f0=0,hc=0)}function Y_(e,t,r){return Ge?Ge.wgpuUploadRgbaTexture(e,t,r):null}function sv(e){return Ge?Ge.wgpuUploadBitmapTexture(e):null}function j_(e,t=null){return Ge?Ge.wgpuUploadStream(e,t):!1}function cv(e,t,r){return Ge?Ge.wgpuPutGlyph(e,t,r):!1}function fv(e,t,r,n,i){return Ge?Ge.wgpuAtlasPut(e,t,r,n,i):!1}function uv(e){return Ge?Ge.wgpuAtlasResizePages(e):!1}function dv(e,t,r,n,i,o){return Ge?Ge.wgpuLayerRender(e,t,r,n,i,o):0}function $_(e){return Ge?Ge.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function pv(e){return Ge?Ge.wgpuSetupPopupWindow(e):!1}function Dd(e,t){const n=(t||De||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const i of[...e.attributes])i&&i.name&&i.name!=="style"&&i.name!=="id"&&i.name!=="class"&&n.setAttribute(i.name,i.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function mv(){if(Nn&&(cancelAnimationFrame(Nn),Nn=0),la=!1,Uo(),hs(),fi){try{cancelAnimationFrame(fi)}catch{}fi=0}for(let e=1;e<Ye;e++){const t=J[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,kc(t.prewarmTimer,t.prewarmIsIdle),Fc(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function Q_(e,t,r=!1,n=Q){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(At&&At.size>0){const i=[...At.entries()];At.clear();const o=[];for(const[l,s]of i){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Te&&typeof Te.pointer=="function"){const l=n>0?J[n]:null,s=()=>{if(!(H||!Te||typeof Te.pointer!="function"))for(let c=0;c<o.length&&!(H||!Te||typeof Te.pointer!="function"||n>0&&(J[n]!==l||!l||l.closed||l.closing));c++){const[u,d]=o[c];try{Te.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{H||n>0&&(J[n]!==l||!l||l.closed||l.closing)||Re(n,s)}):s()}}}function hv(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;ka(e);const i=e.createTexture();return i?(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||Qs(e)?(e.deleteTexture(i),null):i):null}function Qn(e,t,r=!1){if(vt||H)return!1;const n=te==="webgpu",i=!!(r||Ui);vt=!0,Rt++,Wl(),tf(!0,i),mv(),Yf();const o=$;if(t&&o){if(Q_(o,De,i,0),nr){try{nr.abort()}catch{}nr=null}if(ar){try{ar.disconnect()}catch{}ar=null}$=Dd(o,De),J[0]&&(J[0].canvas=$)}ls=!1,c0=!1,$e=Hc,n&&(rr=1,Ct=[[0,0]]);try{oi()}catch(l){return a=null,te="none",Fe=e+"+webgl2-failed",Ja("none",Fe),x.stop(),Za("invar:fatal",{backend:"none",reason:Fe,error:l}),!1}if(te="webgl2",Fe=e,Ja("webgl2",e),go(),t&&typeof Qa=="function"&&Qa($),n){Jo(),pt.clear();for(const s of bn.values())s.prog=null,s.wgpu=null;Os=null,il=null,ol=null,ll=null,sl=null,cl=null,mt=null,Dt=-1,Er();for(const s of zt.values())s.tex=null,s.wgpuTex=null,s.wgpuView=null,vl(s);const l=Pf(a);for(const[s,c]of He)if(!(c.state!==1&&!c.lostRecoverable&&!(c.state===0&&(c.bytes||c.blob||c.pdf)))){if(c.state===1&&c.cpuPixels&&c.w>0&&c.h>0&&c.w<=l&&c.h<=l&&c.cpuPixels.byteLength>=c.w*c.h*4){const u=hv(a,c.w,c.h,c.cpuPixels);if(u){c.cpuPixelsOwned&&(It=Math.max(0,It-c.cpuPixels.byteLength)),Object.assign(c,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:bs(c.w,c.h),gamutP3:0,lostRecoverable:!1});continue}}c.gen=(c.gen||0)+1,c.cpuPixelsOwned&&c.cpuPixels&&(It=Math.max(0,It-c.cpuPixels.byteLength)),Object.assign(c,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Co.delete(je+":"+s),c.pdf?ed(s,c):Cf(s,c.bytes||c.blob,c.maxPx)}for(let s=1;s<Ye;s++){const c=J[s];if(!c||c.closed||c.closing)continue;let u=!1;if(Re(s,()=>{try{if(Q_($,De,i,s),nr){try{nr.abort()}catch{}nr=null}if(ar){try{ar.disconnect()}catch{}ar=null}$=Dd($,De),c.canvas=$,oi(),Jo(),Dt=-1,c.texs.clear(),Ud(),typeof Qa=="function"&&Qa($),u=!0}catch(d){x.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),!u){Ga(c,!0);try{c.win.close()}catch{}}}ql=!0,xe&&(i?queueMicrotask(()=>{!H&&xe&&xe(w0,1,0)}):xe(w0,0,0))}else for(const l of zt.values())l.shown&&!l.tex&&vl(l);return Za("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Rt}),Ze=!0,st=!1,x.requestFrame(),!0}function Ld(e,t){a=null,te="none",Fe=e,Ja("none",Fe),x.stop(),Za("invar:fatal",{backend:"none",reason:Fe,error:t})}let Kl=null;function J_({warmPipelines:e=!1}={}){if(H)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Kl)return e?Kl.then(async n=>H?{backend:"none",fallbackReason:"stopped"}:te==="webgpu"&&_e&&_e.backend?(await _e.backend.warmCorePipelines({requireKind0:!0}),H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Fe}):n):Kl;if(te!=="pending")return e&&te==="webgpu"&&_e&&_e.backend?_e.backend.warmCorePipelines({requireKind0:!0}).then(()=>H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Fe}):Promise.resolve({backend:te,fallbackReason:Fe});const t=(async()=>{const n=++Rt,i=gc();if(i==="webgpu"&&!vt){const T=m0();T&&(vt=!0,Fe=T)}if(i!=="webgpu"||vt){if(Wl(),te==="pending"){try{oi()}catch(T){const v=Fe?Fe+"+webgl2-failed":"webgl2-failed";throw Ld(v,T),T}Ja("webgl2",Fe),Fe&&Za("invar:backend",{backend:"webgl2",fallbackReason:Fe,gen:Rt})}return H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Fe}}if(!Vf()){if(!Qn("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Fe}}const l=xr||V_(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(H)return s&&s.device&&pr(s.device),{backend:"none",fallbackReason:"stopped"};if(vt||Rt!==n)return s&&s.device&&pr(s.device),{backend:te,fallbackReason:Fe};if(!s||!s.ok||!Ge){if(s&&s.device&&pr(s.device),!Qn(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Fe}}const{device:c,surfFmt:u}=s;let d=null;try{d=$.getContext("webgpu")}catch{d=null}if(!d){if(pr(c),!Qn("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Fe}}ls=!0;let p=null,h=null;const m=typeof c.pushErrorScope=="function"&&typeof c.popErrorScope=="function";let g=!1;const y=c.lost&&typeof c.lost.then=="function"?c.lost.then(T=>({lost:!0,info:T})):new Promise(()=>{});try{m&&(c.pushErrorScope("validation"),c.pushErrorScope("out-of-memory"),c.pushErrorScope("internal"),g=!0),d.configure({device:c,format:u,alphaMode:"premultiplied",usage:X_}),c0=!0;const T=c.createCommandEncoder();if(c.queue.submit([T.finish()]),g){g=!1;let v=null;const w=new Promise(D=>{v=D,Xl=D}),E=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),R=Number.isFinite(E)&&E>0?E:3e3;let S=0;const k=new Promise(D=>{S=setTimeout(()=>{S=0,D({timedOut:!0})},R)}),F=Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]);F.catch(()=>{});try{const D=await Promise.race([F.then(U=>({errs:U})),y,w,k]);if(!(D&&D.cancelled)){if(D&&D.timedOut)p="wgpu-init-scope-timeout";else if(D&&D.lost)h="wgpu-lost-before-frame:"+(D.info&&D.info.reason||"unknown");else if(D&&D.errs){const U=D.errs.find(Boolean);U&&(p="wgpu-init-scope-error:"+(U.message||String(U)))}}}finally{S&&(clearTimeout(S),S=0),Xl===v&&(Xl=null)}}}catch{g&&(g=!1,Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(H)return pr(c),{backend:"none",fallbackReason:"stopped"};if(vt||Rt!==n)return pr(c),{backend:te,fallbackReason:Fe};if(p||h){if(pr(c),!Qn(p||h,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Fe}}const _=n;let b=null;try{l0=Math.min(256,(c.limits&&c.limits.maxTextureArrayLayers)|0||256),b=Ge.createWebGPUBackend(s)}catch{if(pr(c),!Qn("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Fe}}_e=b.state,l&&l.device===c&&(l.device=null),Ee={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},J[0]&&(J[0].wgpuWin=Ee),$e=b,Ai=!1,Xe=0,c.lost&&typeof c.lost.then=="function"&&c.lost.then(T=>{H||c.__invarDestroyed||T&&T.reason==="destroyed"||Rt!==_||te!=="webgpu"||Re(0,()=>Qn("wgpu-device-lost:"+(T&&T.reason||"unknown"),!0))}).catch(()=>{}),Ja("webgpu",null),go(),Za("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Rt});for(const T of zt.values())T.shown&&!T.wgpuTex&&vl(T);return e?await b.warmCorePipelines({requireKind0:!0}):b.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),H?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Fe}})();Kl=t;const r=()=>{Kl===t&&(Kl=null)};return t.then(r,r),t}x.run=(e,t,r,n,i,o)=>{document.title=e,$=document.getElementById("c"),Hn&&$&&$.style&&($.style.zIndex="1"),tt=document.getElementById("ime"),tt&&tt.style&&(tt.style.whiteSpace="pre",tt.style.overflowWrap="normal",tt.style.pointerEvents="none",tt.style.tabSize="8"),hr=g_(document,tt),ml("graphics");let s=gc()==="webgpu"&&!vt,c=null;if(s){const d=m0();d?(vt=!0,Fe=d,s=!1,c=d):Vf()||(vt=!0,Fe="wgpu-unsupported",s=!1,c="wgpu-unsupported")}let u=null;if(!s){Wl();try{oi()}catch(d){Ld(c?c+"+webgl2-failed":"webgl2-failed",d);return}Ja($e.kind,Fe),Fe&&Za("invar:backend",{backend:"webgl2",fallbackReason:Fe,gen:Rt});for(const d of zt.values())d.shown&&!d.tex&&vl(d)}w_(),ge.size&&ju(),Ev(),J[0]={wid:0,win:window,closed:!1,closing:!1,wake:b0,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:nr,rebindCanvasEl:Qa,activePointers:At},window.addEventListener("pagehide",()=>{for(let d=1;d<Ye;d++){const p=J[d];if(p&&!p.closed){Ga(p,!1);try{p.win.close()}catch{}}}}),n0=0,Te={frame:t,pointer:r,wheel:n,key:(d,p)=>{n0=p,i(d,p)},text:o},window.__mb=Te,y0(),ml("firstFrame"),s?(u=J_({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([Uh,u]).then(()=>{H||te==="none"||te==="pending"||(Ni=!0,x.requestFrame())})):Uh.then(()=>{H||te==="none"||(Ni=!0,x.requestFrame())})};const _v=17,Z_=new Map;function gv(e){Object.assign(e,{canvas:$,gl:a,vs:Ln,vsAd:en,prog:o0,progs:_t,progFlat:Ya,ufVp:Jl,progRect:ea,urVp:Zl,urScale:es,urTop:ts,urBlur:rs,progGen:bt,progNow:it,postProgs:ta,adProg:Bn,adPeakProg:On,vao:ra,quadBuf:pc,instTex:tn,instTexRows:Ao,blCompTex:Mo,glBound:ns,maxTex2d:da,atlasTex:tr,standTex:we,ta:tt,pw:hr,U:g0,ADU:Ur,ADPU:_a,extParallel:as,pvs:ko,progsAll:So,glGen:Mr,prewarmQueued:ja,prewarmTimer:na,prewarmIsIdle:$a,prewarmInFlight:ye,prewarmPlan:ke,prewarmPolls:Ut,prewarmNeedIdle:aa,prewarmTarget:on,shaderWaitRaf:Xt,shaderWaitStart:Wt,shaderWaitReadyCount:Pi,shaderWaitHidden:ia,shaderDeferred:Nt,presentedOnce:Ci,lastPresentAt:is,startNeededGen:ln,startNeededScale:ei,startNeededPending:Mt,pendingFences:ti,pendingProgs:wt,pendingFlat:rn,pendingRect:nn,pendingPostProgs:an,pendingAd:_r,pendingAdPeak:gr,cssW:Kt,cssH:kt,dpr:se,curW:kr,curH:Sr,curScale:Pn,rectLeft:ss,rectTop:cs,rectValid:oa,sizeDirty:Fo,sizeObserver:ar,lv:ae,lvW:fa,lvH:ua,bdTex:rt,lensLv:ft,lensW:dn,lensH:pn,lensOx:Xi,lensOy:Wi,lensVpW:li,lensVpH:si,lensPh:ci,blTex:Pr,blFb:or,blW:vs,blH:ws,blPy:Me,blPyW:mn,blPyH:hn,blPyCache:lr,glassSlots:ut,glassSlotsClock:Go,glassFrameSeq:Es,adTex:ga,adFb:xa,adPeakTex:ba,adPeakFb:Ki,adCur:Hi,adSlots:Ue,veil:ee,adLastTime:qo,adFrameSerial:Nr,adSettling:va,adRaf:fi,adStreamsSeen:Wo,adSameAgain:Ko,lastN:ui,lastR:Vo,lastG:Yo,lastB:jo,lastKept:Ir,f32:f,cv:ue,cv2:Je,cvOk:st,ufVpW:Fs,ufVpH:Ds,target:Ke,dirty:Ft,dirtyWhole:Ze,dirtyTold:Ot,shiftHas:cr,shiftCx:ji,shiftCy:$i,shiftCw:Zo,shiftCh:el,shiftDxPx:Qi,shiftDyPx:Ji,missing:gn,drewMissing:jt,cutOn:Ne,glassLightAngle:Or,uploadedFor:Dt,imeActive:_o,composing:jn,compHasData:Ia,imeX:Nl,imeY:qf,imeH:Xf,imePendingPos:$n,taHad:yi,imeKind:ic,viewLayer:Hn,under:Aa,coverBoxes:Tn,takePresses:Ol,doc:De,hostWin:Un,glassIdle:Qo,wgpuWin:Ee,canvasAbort:nr,rebindCanvasEl:Qa,activePointers:At,surfaceGamutP3:Xe,glGamutApplied:Ri,wgpuGamutApplied:Ai})}function xv(e){({canvas:$,gl:a,vs:Ln,vsAd:en,prog:o0,progs:_t,progFlat:Ya,ufVp:Jl,progRect:ea,urVp:Zl,urScale:es,urTop:ts,urBlur:rs,progGen:bt,progNow:it,postProgs:ta,adProg:Bn,adPeakProg:On,vao:ra,quadBuf:pc,instTex:tn,instTexRows:Ao,blCompTex:Mo,glBound:ns,maxTex2d:da,atlasTex:tr,standTex:we,ta:tt,pw:hr,U:g0,ADU:Ur,ADPU:_a,extParallel:as,pvs:ko,progsAll:So,glGen:Mr,prewarmQueued:ja,prewarmTimer:na,prewarmIsIdle:$a,prewarmInFlight:ye,prewarmPlan:ke,prewarmPolls:Ut,prewarmNeedIdle:aa,prewarmTarget:on,shaderWaitRaf:Xt,shaderWaitStart:Wt,shaderWaitReadyCount:Pi,shaderWaitHidden:ia,shaderDeferred:Nt,presentedOnce:Ci,lastPresentAt:is,startNeededGen:ln,startNeededScale:ei,startNeededPending:Mt,pendingFences:ti,pendingProgs:wt,pendingFlat:rn,pendingRect:nn,pendingPostProgs:an,pendingAd:_r,pendingAdPeak:gr,cssW:Kt,cssH:kt,dpr:se,curW:kr,curH:Sr,curScale:Pn,rectLeft:ss,rectTop:cs,rectValid:oa,sizeDirty:Fo,sizeObserver:ar,lv:ae,lvW:fa,lvH:ua,bdTex:rt,lensLv:ft,lensW:dn,lensH:pn,lensOx:Xi,lensOy:Wi,lensVpW:li,lensVpH:si,lensPh:ci,blTex:Pr,blFb:or,blW:vs,blH:ws,blPy:Me,blPyW:mn,blPyH:hn,blPyCache:lr,glassSlots:ut,glassSlotsClock:Go,glassFrameSeq:Es,adTex:ga,adFb:xa,adPeakTex:ba,adPeakFb:Ki,adCur:Hi,adSlots:Ue,veil:ee,adLastTime:qo,adFrameSerial:Nr,adSettling:va,adRaf:fi,adStreamsSeen:Wo,adSameAgain:Ko,lastN:ui,lastR:Vo,lastG:Yo,lastB:jo,lastKept:Ir,f32:f,cv:ue,cv2:Je,cvOk:st,ufVpW:Fs,ufVpH:Ds,target:Ke,dirty:Ft,dirtyWhole:Ze,dirtyTold:Ot,shiftHas:cr,shiftCx:ji,shiftCy:$i,shiftCw:Zo,shiftCh:el,shiftDxPx:Qi,shiftDyPx:Ji,missing:gn,drewMissing:jt,cutOn:Ne,glassLightAngle:Or,uploadedFor:Dt,imeActive:_o,composing:jn,compHasData:Ia,imeX:Nl,imeY:qf,imeH:Xf,imePendingPos:$n,taHad:yi,imeKind:ic,viewLayer:Hn,under:Aa,coverBoxes:Tn,takePresses:Ol,doc:De,hostWin:Un,glassIdle:Qo,wgpuWin:Ee,canvasAbort:nr,rebindCanvasEl:Qa,activePointers:At,surfaceGamutP3:Xe,glGamutApplied:Ri,wgpuGamutApplied:Ai}=e)}function Pd(e){if(e===Q)return!0;const t=J[e],r=J[Q];return!t||!r||e!==0&&t.closed?!1:(gv(r),xv(t),Q=e,!0)}function Re(e,t){if(e===Q)return t();const r=Q;if(Pd(e))try{return t()}finally{Pd(r)}}const Qr=()=>Q===0||!J[0]?a:J[0].gl,Mi=e=>{const t=e>0&&e<Ye?J[e]:null;return t&&!t.closed&&!t.closing?t:null},e1=()=>lt<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function t1(e,t,r,n,i){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),i===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,i);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),s}function Cd(){const e=a.createTexture();return e?(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),e):null}function bv(e,t,r){if(!e||!a)return null;let n=e.texs.get(t);if(t>ur&&t<=ze){if(!r.shown)return null;const p=r.shownGen||0;if(n&&n.gen===p)return n.tex;if(a.isContextLost&&a.isContextLost())return null;if(a.activeTexture(a.TEXTURE1),!n){const h=Cd();if(!h)return null;n={tex:h,gen:-1},e.texs.set(t,n)}return a.bindTexture(a.TEXTURE_2D,n.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r.shown),n.gen=p,n.gamutP3=a.unpackColorSpace==="display-p3"?1:0,n.tex}if(n)return n.tex||null;if(a.isContextLost&&a.isContextLost())return null;const i=t<=ur?r.gamutP3?1:0:r.gamutP3,o=t1(J[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=Pf(a);let s=r.w,c=r.h,u=o;if(s>l||c>l){const p=l/Math.max(s,c);s=Math.max(1,Math.min(l,Math.round(r.w*p))),c=Math.max(1,Math.min(l,Math.round(r.h*p)));const h=a,m=r.tex,g={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:i};e.texs.set(t,g);const y=()=>!e.closed&&e.texs.get(t)===g&&no(t)===r&&r.tex===m;return Ju(o,r.w,r.h,s,c,y).then(_=>{if(!_||!y()){e.texs.get(t)===g&&e.texs.delete(t);return}const b=e.gl||h;if(!b||b.isContextLost&&b.isContextLost()){e.texs.get(t)===g&&e.texs.delete(t);return}try{b.activeTexture(b.TEXTURE1),ka(b);const T=b.createTexture();if(!T){e.texs.get(t)===g&&e.texs.delete(t);return}if(b.bindTexture(b.TEXTURE_2D,T),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),b.pixelStorei(b.UNPACK_ALIGNMENT,4),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,s,c,0,b.RGBA,b.UNSIGNED_BYTE,_),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR_MIPMAP_LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.generateMipmap(b.TEXTURE_2D),Qs(b)||b.isContextLost&&b.isContextLost()){b.deleteTexture(T),e.texs.get(t)===g&&e.texs.delete(t);return}if(g.tex=T,g.pending=!1,e.cvOk=!1,e.glassSlots){const v=Math.fround(t);for(let w=0;w<Ar;w++)Vi(e.glassSlots[w],v)&&(e.glassSlots[w].valid=!1,e.glassSlots[w].refs=null)}x.requestFrame()}catch{e.texs.get(t)===g&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===g&&e.texs.delete(t)}),null}a.activeTexture(a.TEXTURE1),ka(a);const d=Cd();return d?(a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,s,c,0,a.RGBA,a.UNSIGNED_BYTE,u),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D),Qs(a)||a.isContextLost&&a.isContextLost()?(a.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:i}),d)):null}function jf(e){if(!Fr)return;const t=Math.fround(e),r=[];for(let n=1;n<Ye;n++){const i=J[n];if(!i||i.closed||i.closing)continue;let o=!!(i.texs&&i.texs.has(e));if(!o){const l=n===Q?ut:i.glassSlots;if(l){for(let s=0;s<l.length;s++)if(Vi(l[s],t)){o=!0;break}}}if(!o){const l=n===Q?Ee:i.wgpuWin;if(l&&l.glassSlots){for(let s=0;s<l.glassSlots.length;s++)if(Vi(l.glassSlots[s],t)){o=!0;break}}}o&&r.push(n)}Oa(e),Yi(e);for(let n=0;n<r.length;n++){const i=r[n];if(i===Q)st=!1,lr=null,Ee&&(Ee.blPyCache=null);else{const o=J[i];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function Oa(e){if(Fr)for(let t=1;t<Ye;t++){const r=J[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===Q?a:r.gl).deleteTexture(n.tex)}catch{}}}function Ud(){if(!(!J[0]||!J[0].atlasTex||!tr))for(let e=0;e<Ct.length&&e<rr;e++){const[t,r]=Ct[e];if(!t||!r)continue;const n=t1(J[0].gl,J[0].atlasTex,t,r,e);n&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,tr),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,a.RGBA,a.UNSIGNED_BYTE,n))}}function Ga(e,t){if(e.closed)return;Q===e.wid&&Pd(0),e.closed=!0;for(const[n,i]of hl)i.owner===e.wid&&hl.delete(n);Fr--;try{const n=e.win.innerWidth,i=e.win.innerHeight;e.role&&n>0&&i>0&&Z_.set(e.role,{w:n,h:i,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,D_(e),e.wgpuWin&&(lv(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const i of[e.atlasTex,e.standTex])i&&r.deleteTexture(i);for(const i of e.lv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.lensLv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blPy||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blTex||[])i&&r.deleteTexture(i);for(const i of e.blFb||[])i&&r.deleteFramebuffer(i);for(const i of e.glassSlots||[])i.bt&&(r.deleteFramebuffer(i.bfb),r.deleteTexture(i.bt));for(const i of e.adFb||[])i&&r.deleteFramebuffer(i);for(const i of e.adTex||[])i&&r.deleteTexture(i);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const i of e.progs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.postProgs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.pendingProgs||[])Dr(i,r);for(const i of e.pendingPostProgs||[])Dr(i,r);_s(e.pendingFences,r);for(const i of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Dr(i,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Dr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const i of e.veil.fb)i&&r.deleteFramebuffer(i);for(const i of e.veil.tex)i&&r.deleteTexture(i)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const i of e.vsAd.values())r.deleteShader(i);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}kc(e.prewarmTimer,e.prewarmIsIdle),Fc(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Dn).fill(null),postProgs:new Array(Zr+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Zr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Dn).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:i0(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:J0(),veil:qc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of ge.values())n.wid===e.wid&&(so(n)&&gl(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(!t){J[e.wid]===e&&(J[e.wid]=null),x.tellState&&x.tellState();return}queueMicrotask(()=>{J[e.wid]===e&&(J[e.wid]=null),xe&&xe(_v,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame()})}function vv(){for(let e=1;e<Ye;e++){const t=J[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Ga(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(()=>r1(t))}}}function r1(e){if(e.pending=!1,e.raf=0,!(H||e.closed||e.closing)){if(e.win.closed){Ga(e,!0);return}!Ni||!Te||window.__done!==void 0||Re(e.wid,()=>{y0(),Ui=!0,u_();const t=performance.now();e.wake.at=-1,ni=t;try{Te.frame(Kt,Math.max(1,kt),se,t)}finally{ni=-1,Ui=!1}})}}function wv(e){if(!e1()||!J[0]||!Te||te==="pending"||te==="none")return 0;let t=1;for(;t<Ye&&J[t];)t++;if(t>=Ye)return 0;let r={};if(e.startsWith("{"))try{const F=JSON.parse(e);F&&typeof F=="object"&&(r=F)}catch{}if(r&&r.overlay===!0)return 0;const n=F=>typeof F=="number"&&F>0&&Number.isFinite(F)?Math.round(F):0,i=typeof r.role=="string"?r.role:"",o=i?Z_.get(i):null,l=o?o.w:n(r.w)||Math.round(Kt||900),s=o?o.h:n(r.h)||Math.round(kt||700),c=n(r.minW),u=n(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let F=1;F<Ye;F++){const D=Mi(F);if(!(!D||!i||D.role!==i))try{d=D.win.screenX+28,p=D.win.screenY+28}catch{}}const h=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${s}${h}`)}catch{m=null}if(!m)return 0;let g=null;try{g=m.document}catch{g=null}if(!g||!g.body){try{m.close()}catch{}return 0}const y=J[0],_=document;let b="";try{b=window.getComputedStyle(_.body).backgroundColor||""}catch{b=""}g.title=String(r.title||_.title||"");const T=g.createElement("style");T.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${b||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(g.head||g.documentElement).appendChild(T);const v=g.createElement("canvas"),w=g.createElement("textarea"),E=Q===0?tt:y.ta;for(const F of E&&E.attributes?[...E.attributes]:[])F.name!=="id"&&F.name!=="style"&&w.setAttribute(F.name,F.value);g.body.appendChild(v),g.body.appendChild(w);const R=g_(g,w),S={wid:t,win:m,role:i,minW:c,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},texs:new Map,canvas:v,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Dn).fill(null),postProgs:new Array(Zr+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Zr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Dn).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:w,pw:R,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:i0(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:J0(),veil:qc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:g,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};J[t]=S,Fr++;let k=!1;if(Re(t,()=>{try{if(te==="webgpu"){if(!pv(S))throw new Error("WebGPU popup context setup failed")}else oi(),Ud();w_(m,t),yv(S),k=!0}catch(F){x.log("window "+t+": "+F)}}),!k){Ga(S,!1);try{m.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function yv(e){const t=e.win,r=e.wid,n=l=>{Vl=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Vl=0});const i=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",i),t.addEventListener("blur",i);try{e.doc.addEventListener("visibilitychange",i)}catch{}Ba===1&&F_(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&($f=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",Mh),t.addEventListener("message",kh);const o=()=>{e.closed||Ga(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const Hl=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=Hl(document);for(let t=1;t<Ye;t++){const r=Mi(t);r&&(e|=Hl(r.doc))}return e},x.windowsSaid=()=>{let e=String(Hl(document));for(let t=1;t<Ye;t++){const r=Mi(t);r&&(e+=","+t+":"+Hl(r.doc))}return e},x.windows=(e,t,r)=>{if(e===0)return e1()?1:0;if(e===1)return wv(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=Mi(t);if(!n)return 0;if(n.win.closed)return Ga(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=Mi(t);return n?(n.closing=!0,queueMicrotask(()=>{Ga(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return Q;if(e===5){const n=t<0?Q:t,i=String(r||"");if(n===0)return document.title=i,1;const o=Mi(n);if(!o)return 0;try{o.doc.title=i}catch{return 0}return 1}if(e===8){if(t===0)return 8|Hl(document);const n=Mi(t);return n?8|Hl(n.doc):0}return 0};let Vl=0,$f=null,Nd=0;const Id=new Map;x.modsHeld=()=>Vl,x.nonModKeysHeld=()=>{let e=0;for(const t of Id.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>Nd;let Yl=null,n1="0,0,0,0",a1=!1;function Qf(){if(!Yl&&document.body&&document.body.appendChild){Yl=document.createElement("div");const s=Yl.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(Yl)}if(!Yl||!window.getComputedStyle)return;const e=window.getComputedStyle(Yl),t=s=>{const c=parseFloat(s);return c>0?c:0},r=t(e.paddingTop),n=t(e.paddingRight),i=t(e.paddingLeft),o=Jf()>0?0:t(e.paddingBottom),l=[r,o,i,n].join(",");l!==n1&&(n1=l,x.post("system",JSON.stringify({bars:{top:r,bottom:o,left:i,right:n}})))}x.barsNow=Qf;const i1=()=>location.pathname+location.search+location.hash;x.historyLocation=i1,x.historyPush=e=>{history.pushState(null,"",e)},x.historyReplace=e=>{history.replaceState(null,"",e)},x.historyBack=()=>{history.back()},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>d1,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function Ev(){const e=n=>{Vl=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{Vl=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&($f=n,n.preventDefault())},{capture:!0});const r=()=>{Qf()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{x.post("history",JSON.stringify({location:i1()}))}),a1=!0,Qf()}x.renderInit=(e,t,r)=>{Rt++,Wl(),Yf(),zn=!0,$=document.getElementById("c"),ls&&$&&($=Dd($,De),J[0]&&(J[0].canvas=$)),Hn&&$&&$.style&&($.style.zIndex="1"),ls=!1,c0=!1,Kt=e,kt=t,se!==r&&wi(),se=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",vt=!0,$e=Hc;try{oi()}catch(n){throw Ld("webgl2-failed",n),n}Ja($e.kind,null)},x.renderInitAsync=async(e,t,r)=>(zn=!0,$=document.getElementById("c"),Hn&&$&&$.style&&($.style.zIndex="1"),Kt=e,kt=t,se!==r&&wi(),se=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",te==="webgpu"&&Ee&&(Ee.cvOk=!1,Ee.swapOk=!1,Ir=!1),J_({warmPipelines:!0})),x.renderPixels=()=>$e.readCanvasRgba(),x.renderPixelsAsync=async()=>$e.kind==="webgpu"&&typeof $e.readCanvasRgbaAsync=="function"?$e.readCanvasRgbaAsync():$e.readCanvasRgba(),x.renderInfo=()=>$e.info(),x.renderGrabOf=(e,t,r,n)=>{const i=n*P,o=f;f=new Float32Array(i+P),f.set(e.subarray(0,i));try{const l=Zi(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{f=o}};let ki=!1;x.keyCatch=e=>{ki=!!e};function Jf(){if(Q!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=kt-e.height-e.offsetTop;return t>=1?t:0}x.imeInset=Jf;const o1=1<<30,Tv=32<<20,Rv=16*1024*1024,Jn=new Map;let Av=1,Bd=null;const za=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function Mv(e){if(e.type==="image/png")return e.size<=o1?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Tv)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>Rv)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(i=>r.toBlob(i,"image/png"));return n?n.size<=o1?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=Av++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};Jn.set(e,t);const r=Bd;return Bd=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const i of r.files)i.size>1024*1024*1024||t.files.push([i.name||(i.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await i.arrayBuffer())])}else if(n&&n.read)for(const i of await n.read()){i.types.includes("text/plain")&&(t.text=await(await i.getType("text/plain")).text());const o=i.types.find(l=>l.startsWith("image/"));if(o)try{const[l,s]=await Mv(await i.getType(o));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Ce(A1,e,1),x.requestFrame()})(),e},x.clipState=e=>Jn.has(e)?Jn.get(e).state:-1,x.clipPicture=e=>(Jn.get(e)||{}).picture||0,x.clipText=e=>(Jn.get(e)||{}).text||"",x.clipPng=e=>(Jn.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(Jn.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(Jn.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(Jn.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{Jn.delete(e)},x.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Si=null,Od=!1;x.keepAwake=e=>{Od=!!e,e&&!Si&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Od){t.release();return}Si=t,t.addEventListener("release",()=>{Si===t&&(Si=null)})}).catch(()=>{}):!e&&Si&&(Si.release().catch(()=>{}),Si=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Od&&!Si&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,xc()&&Vf()&&V_()})();
