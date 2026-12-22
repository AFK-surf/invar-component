(()=>{const G_='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',z_='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',q_='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',tc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",rc=new URLSearchParams(location.search),x={},X_=typeof document<"u"?String(document.title||"").trim():"";let Fd=null,Ol=null;const nc=new Map,W_=e=>{const r=(Ol?Ol.get(e):null)??rc.get(e);if(r==null&&e.startsWith("INVAR_")){const n="MBUI_"+e.slice(6);return(Ol?Ol.get(n):null)??rc.get(n)??""}return r??""};x.env=e=>{const t=typeof location<"u"?location.search:"";t!==Fd&&(Fd=t,Ol=t?new URLSearchParams(t):null,nc.clear());const r=String(e);if(nc.has(r))return nc.get(r);const n=W_(r);return nc.set(r,n),n};let we=null,Hf=0;const Gl=13,qa=20,zl=21,yr=22,Vf=yr+1,Xa=yr+2,ac=[0,2,7,11,qa],_o=[];ac.forEach((e,t)=>{_o[e]=Xa+1+t});const An=Xa+1+ac.length,Yr=8,Er=32,go=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function Yf(){return Array.from({length:Er},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let $,a,Mn,jr,jf,pt=new Array(An).fill(null),Wa,ql,$n,Xl,Wl,Kl,Hl,Et=0,nt=null,Qn=new Array(Yr+1).fill(null),Jn,ic,$r,xo=0,vo,Vl=null,Zt,be,Qe,dr,er=1,Pt=[[0,0]],$f=256,bo=null,wo=null,yo=!1,Qr=null,Jr=null,Zr=new Array(Yr+1).fill(null),pr=null,mr=null,Tr=0,Ka=!1,Zn=0,Ha=!1,ye=null,Me=null,Ct=0,ea=!1,en=null,tr=0,zt=0,Si=0,ta=!1,qt=!1,Di=!1,Yl=0,Qf=null,oc=!1;const jl=new Set;let ee="pending",Se=null,Tt=0,xt=!1,$l=!1,Jf=!1,Ld=!1,Ee=null,qe=null,Zf=0,lc=0,hr=null,Pd=0,Ut=0;const K_=64*1024*1024;let rr=null,Va=null,Rt=new Map,e0=!1,sc=null,t0=!1;x.ready=new Promise(e=>{sc=e});function H_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),i=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(i.test(t)||i.test(r)||i.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function V_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Cd(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function r0(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function n0(){const e=r0();return e&&e!=="auto"?null:H_()?"wgpu-mobile-fallback":V_()?"wgpu-safari-fallback":null}function cc(){const e=r0();return!e||e==="auto"?"webgpu":e}function fc(){return cc()==="webgpu"&&!n0()&&!xt}function it(){return ee==="webgpu"&&!!(Ee&&!Ee.lost&&Ee.device)}function Ya(e,t=null){if(ee=e,Se=t,!t0&&(t0=!0,sc)){const r=sc;sc=null,r({backend:ee,fallbackReason:Se})}}function ja(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let tn=-1,$a=0,At=[],Qa=[],Pe,a0=!1,i0=!1,vt=new Array(An).fill(null),Rr=0,Ar=0,kn=1;const rn=()=>Rr||$.width,nn=()=>Ar||$.height,Sn=()=>kn||se;let o0={},Xt=0,Mt=0,se=1,Ql=0,Jl=0,ra=!1,De=typeof document<"u"?document:null,na=window;const at=16,ne=new Array(at).fill(null);let Z=0,Dn=0,Eo=!0,nr=null;const P=64,Ud=1024;let s=new Float32Array(P*4096),aa=!1,Fn=0;window.__logs=[];const Nd=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,uc=rc.get("shot_at"),ot=uc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(uc)?Number(uc):-2;let Zl=0,Ja=0,Fi=!1,dc=-1;function l0(e){if(aa=!1,Fn=0,typeof e=="number"&&e>=0){if(dc>=0){const r=e-dc;r>=3&&r<=25&&(To=To*.8+r*.2)}dc=e}else dc=-1;u0(),Fi=!0,e0=!1,Yh();const t=ot>=0?Zl:performance.now();if(s0.at=-1,Za=t,we.frame(Xt,Math.max(1,Mt-Gf()),se,t),Za=-1,Fi=!1,!V){if(ot===-2){Ja++;const r="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(uc);window.__shot={frame:Ja,t,fail:r},x.log("SHOT FAIL: "+r);return}if(ot<0){Ja++;return}if(!e0&&(Ja++,!(jd>0))){if(t>=ot){window.__shot={frame:Ja,t},x.log(`SHOT ${Ja} ${t}`);return}Zl=Ja*(1e3/60),x.requestFrame()}}}let Li=!1,V=!1;x.stop=()=>{V=!0,vi(),Sr=null;for(const e of ne)e&&(e.blPyCache=null);sl.clear(),_n=new Float32Array(0),Gn=null,typeof Cl=="function"&&Cl(),v1(),typeof Kc=="function"&&Kc(!1);for(const e of xe.values())to(e)&&cl(e);for(const e of xe.values())e.kind===6&&(e.camGen++,gf(e));typeof If=="function"&&If(),t0||Ya("none","stopped"),Fn&&cancelAnimationFrame(Fn),aa=!1,Fn=0;for(let e=1;e<at;e++){const t=ne[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),j_(),typeof s_=="function"&&s_(),typeof d_=="function"&&d_(),ot>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Za>=0?Za:Zl;window.__shot={frame:Ja,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>V,x.requestFrame=()=>{V||!we||!Li||window.__done!==void 0||window.__shot!==void 0||(aa||(aa=!0,Fn=requestAnimationFrame(l0)),Dn&&qv())};function Id(){!aa||!Fn||ot>=0||Z!==0||(cancelAnimationFrame(Fn),l0())}x.framesPaced=e=>{ot>=0||!(e>0)||1e3/e<=To*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*To))};const s0={at:-1};let Za=-1,To=1e3/60,Pi=-1;x.wakeAfter=e=>{if(V||ot>=0)return;const t=Z,r=t===0?null:ne[t],n=r?r.wake:s0,i=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:requestAnimationFrame,o=(Za>=0?Za:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=f=>{if(V){n.at=-1,Pi=-1;return}if(Pi>=0&&f-Pi>0&&f-Pi<100&&(To=f-Pi),Pi=f,n.at===o){if(performance.now()<o-.5){i(l);return}n.at=-1,Pi=-1,!(V||!we||!Li||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&P_(r):aa||(aa=!0,l0()))}},c=Math.max(0,o-performance.now()-2*To);setTimeout(()=>{V||i(l)},c)},x.now=()=>ot>=0?Zl:performance.now(),x.ownClock=()=>ot>=0,x.wallMs=()=>ot>=0?179e10+Zl:Date.now(),x.utcOffsetMin=e=>ot>=0?0:-new Date(e).getTimezoneOffset();const Y_=3,pc=16*1024*1024,ar=new Map,ia=new Map;let Bd=1,Od=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=Bd++,i=document.createElement("input");i.type="file",i.multiple=t!==3,t===1&&(i.accept="image/*,video/*"),t===3&&(i.accept="image/*",i.capture="environment"),t===4&&(i.webkitdirectory=!0,i.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};ar.set(n,o);const l=(c,f=[])=>{if(o.cancelled||ar.get(n)!==o){for(const u of f)ia.delete(u);return}o.state===0&&(o.files=c,o.heldIds=f,o.state=1,Gd(n,o),x.requestFrame())};return i.addEventListener("cancel",()=>l([])),i.addEventListener("change",async()=>{const c=[],f=[];for(const u of i.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>pc){const p=Od++;ia.set(p,u),f.push(p),c.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{c.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(c,f)}),i.click(),n},x.pickState=e=>{const t=ar.get(e);return t?(t.drop&&J_(e,t),t.state):-1},x.pickCount=e=>ar.get(e)?.files.length||0,x.pickName=(e,t)=>ar.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>ar.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=ar.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=ar.get(e);if(t){if(t.cancelled=!0,t.drop=null,Ro.delete(e),!t.taken)for(const r of t.heldIds)ia.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}ar.delete(e)};function Gd(e,t){ge&&queueMicrotask(()=>{V||!ge||t.cancelled||ar.get(e)!==t||ge(Y_,e,1)})}function j_(){for(const e of ar.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);ar.clear(),ia.clear(),Ro.clear(),es=pc}x.heldFile=e=>{const t=ia.get(e);return ia.delete(e),t||null},x.pickRelease=e=>{ia.delete(e)};const zd=50,qd=256*1024*1024,$_=32;let es=pc;x.setDropInlineLimit=e=>{const t=Number(e);es=!Number.isFinite(t)||t<0?pc:Math.min(Math.floor(t),qd)},x.dropInlineLimit=()=>es;const Ro=new Set,Q_=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=zd)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let c=null;try{c=typeof o.getAsFile=="function"?o.getAsFile():null}catch{c=null}c&&t.push(c)}return t}for(const o of Array.from(e.files||[])){if(t.length>=zd)break;o&&t.push(o)}return t};x.dropFiles=e=>{if(V)return 0;const t=Q_(e);if(t.length===0)return 0;for(;Ro.size>=$_;)x.pickEnd(Ro.values().next().value);const r=Bd++;return ar.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Ro.add(r),r};const J_=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Ro.delete(e);const n=t.reading=[],i=t.heldIds;let o=0;const l=(c,f)=>{const u=Od++;ia.set(u,c),i.push(u),n.push({name:f,bytes:new Uint8Array(0),info:`${u}	${c.size}	`})};for(let c=0;c<r.length&&!(t.cancelled||V);c++){const f=r[c];r[c]=null;const u=String(f.name||""),d=Number(f.size)||0;if(es===0||d>es||o+d>qd){l(f,u);continue}try{const p=new Uint8Array(await f.arrayBuffer());if(t.cancelled||V)break;o+=p.length,n.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||V||ar.get(e)!==t){for(const c of i)ia.delete(c);return}t.files=n,t.state=1,Gd(e,t),x.requestFrame()},Ao=new Map,ts=[],Z_=6e4;let e1=1;const Xd=e=>{for(let t=ts.length-1;t>=0;t--)if(!(!e&&performance.now()-ts[t].at<Z_)){try{URL.revokeObjectURL(ts[t].url)}catch{}ts.splice(t,1)}};window.addEventListener("pagehide",()=>Xd(!0));const t1=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=e1++;return Ao.set(n,{name:t1(e),mime:String(t||""),way:r,parts:[],state:0}),n},x.keepAppend=(e,t)=>{const r=Ao.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=Ao.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,Xd(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));ts.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=Ao.get(e);return t?t.state:3},x.keepWhere=e=>{const t=Ao.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{Ao.delete(e)},x.setAppState=e=>{let t=-1,r="";const n=()=>{if(V)return;const i=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=x.windowsSaid?x.windowsSaid():"";i===t&&o===r||(t=i,r=o,e(i),x.requestFrame())};x.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const mc=new Map;let c0="",rs=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{c0=String(e),x.requestFrame()};const Wd=()=>typeof Notification<"u",Kd=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,n,i,o)=>{if(!Wd()||Notification.permission!=="granted"){x.log(Kd(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(i)},t&&(mc.get(t)?.close(),mc.set(t,l))}catch{x.log(Kd(t,r,n))}},x.noticeCancel=e=>{mc.get(e)?.close(),mc.delete(e)},x.noticeState=e=>{if(!Wd())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(rs=-1,Notification.requestPermission().then(t=>{rs=t==="granted"?1:0,x.requestFrame()},()=>{rs=0,x.requestFrame()}),1);if(e===2){const t=rs;return t!==-1&&(rs=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=c0;return c0="",t};const Wt=[];let ei=[],Ci=null;const Hd=typeof TextEncoder=="function"?new TextEncoder:null,hc=e=>{if(!e)return 0;if(Hd)return Hd.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if(V||!e)return;const n=Wt.length===0,i=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Wt.push([i,o,l,hc(i)+hc(o)+l.length]),n&&(ge?queueMicrotask(()=>{V||ge(n1,0,0)}):x.requestFrame())},x.postTake=()=>(Wt.length>0&&(ei=ei.concat(Wt.splice(0))),ei.length),x.postPeekBytes=()=>ei.length===0?-1:ei[0][3],x.postNext=()=>(Ci=ei.shift()||null,Ci?Ci[0]:""),x.postJson=()=>Ci?Ci[1]:"",x.postBytes=()=>Ci?Ci[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<Wt.length;n++)Wt[n][0]!==t&&(Wt[r++]=Wt[n]);Wt.length=r,ei=ei.filter(n=>n[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const He=1,Vd=2,Yd=6,r1=9,n1=11,a1=13,i1=18,_c=19,o1=20,l1=21,f0=22,gc=23,ns=26,s1=25;let ge=null,jd=0,c1="";const Ui=new Set;x.setOutside=e=>(ge=e,!0),x.frameAwaiting=(e,t)=>{jd=e,c1=t};function Le(e,t,r){if(!(V||!ge)){if(r!==0){const n=e+":"+t;if(Ui.has(n))return;Ui.add(n)}queueMicrotask(()=>{!V&&ge&&ge(e,t,r)})}}function u0(){f1(),Hx()}function f1(){const e=na.devicePixelRatio||1;let t=!1;if(e!==se&&(se=e,t=!0,br(),Eo=!0),!Eo&&nr)return;Eo=!1;const r=$.getBoundingClientRect();Ql=r.left,Jl=r.top,ra=!0;const n=Xt!==r.width||Mt!==r.height;Xt=r.width,Mt=r.height;const i=Math.round(Xt*se),o=Math.round(Mt*se),l=$.width!==i||$.height!==o;l&&($.width=i,$.height=o),ee==="webgpu"&&qe&&(t||n||l)&&(qe.cvOk=!1,qe.swapOk=!1,Pr=!1),U_&&Z===0&&Of()}const $d=`#version 300 es
${Qd("","")}`;function Qd(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const Jd=`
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
  #if defined(ONE_KIND) && (ONE_KIND < 0 || ONE_KIND == 0 || ONE_KIND == 1 || ONE_KIND == 4 || ONE_KIND == 5 || ONE_KIND == 6 || ONE_KIND == 11 || ONE_KIND == 13 || ONE_KIND == 16 || ONE_KIND == 20 || ONE_KIND == 21)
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
  `,u1=`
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
  `,Zd=`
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
`,d1=`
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
  ${Zd}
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
  }`,ep=`#version 300 es
${Qd(d1,`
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
    }`)}`;function p1(e){return e===Gl||e===qa?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function m1(e){if(e===null)return $d;if(e===-1)return ep;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+ep.slice(t.length)}function tp(e){return e===0||e===7||e===11}function h1(e,t,r=!1){const n=`#version 300 es
`,i=t?tp(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+i+o+_1.slice(n.length)}const _1=`#version 300 es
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
  ${Jd}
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
    if (kind == 9) { vec2 hh = v_rect.zw * 0.5; vec2 hq = p - v_rect.xy - hh; float a = clamp(0.5 - mb_sd_box(hq, hh, mb_corner_of(hq, v_rr), 1.0 + 2.0 / u_scale) * u_scale, 0.0, 1.0); if (a <= 0.0) discard; o = vec4(0.0, 0.0, 0.0, a); return; }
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
      if (kind == 3 && v_p.w > 0.0) t.rgb = mix(t.rgb, vec3(dot(t.rgb, vec3(0.2126, 0.7152, 0.0722))), v_p.w);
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
      if (v_p.w > 0.0) pic.rgb = mix(pic.rgb, vec3(dot(pic.rgb, vec3(0.2126, 0.7152, 0.0722))), v_p.w);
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
      pic.rgb *= col.rgb;
      o = pic * (col.a * edge);
      return;
    }
    #endif
    #if ONE_KIND < 0 || ONE_KIND == 2
    if (kind == 2) {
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
        o = vec4(col.rgb, 1.0) * col.a * sa;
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
        o = vec4(col.rgb, 1.0) * col.a * a;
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
      o = vec4(col.rgb, 1.0) * col.a * a;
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
  }`,d0=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,p0=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_rot;
  flat in vec4 v_rect;
  flat in vec4 v_color;
  flat in vec4 v_clip;
  uniform float u_scale;
  uniform float u_top;
  uniform bool u_blur_layer;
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
  }`,g1=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,x1=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${Jd}
  ${u1}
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
  }`,m0=`#version 300 es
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
  }`,h0=`#version 300 es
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
  }`,rp=`#version 300 es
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
  ${Zd}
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
  }`;function xc(e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}function Nt(e,t,r){const n=xc(a.FRAGMENT_SHADER,t),i=a.createProgram();return a.attachShader(i,e),a.attachShader(i,n),a.linkProgram(i),{p:i,vs:e,fs:n,label:r}}function Ni(e){const{p:t,vs:r,fs:n,label:i}=e;try{if(a.getProgramParameter(t,a.LINK_STATUS))return t;if(a.isContextLost&&a.isContextLost())return a.deleteProgram(t),null;const o=a.getProgramInfoLog(t)||"",l=r&&!a.getShaderParameter(r,a.COMPILE_STATUS)?"VS: "+a.getShaderInfoLog(r)+`
`:"";if(l&&jr){for(const[f,u]of jr)if(u===r){jr.delete(f),a.deleteShader(u);break}}const c=n&&!a.getShaderParameter(n,a.COMPILE_STATUS)?"FS: "+a.getShaderInfoLog(n)+`
`:"";throw a.deleteProgram(t),new Error(`${i}: ${l}${c}${o||"link failed"}`)}finally{e.done=!0,n&&a.deleteShader(n)}}function Mr(e,t=a){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function v1(){if(Mo(),as(),a&&!(a.isContextLost&&a.isContextLost())){for(const e of vt)Mr(e,a);for(const e of Zr)Mr(e,a);for(const e of[Qr,Jr,pr,mr])Mr(e,a);J&&J.pending&&(Mr(J.pending,a),J.pending=null),is(Qa,a)}vt=new Array(An).fill(null),Zr=new Array(Yr+1).fill(null),Qr=null,Jr=null,pr=null,mr=null,At=[];for(let e=0;e<ne.length;e++){const t=ne[e];if(!(!t||t.closed||t.wid===Z)){if(vc(t.prewarmTimer,t.prewarmIsIdle),wc(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Mr(r,t.gl);for(const r of t.pendingPostProgs||[])Mr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Mr(r,t.gl);t.veil&&t.veil.pending&&(Mr(t.veil.pending,t.gl),t.veil.pending=null),is(t.pendingFences,t.gl),bc(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(An).fill(null),t.pendingPostProgs=new Array(Yr+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function vc(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function bc(e=en,t=a){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===en&&(en=null)}}function Mo(){vc(Zn,Ha),Zn=0,Ha=!1,ye&&ye.drawFence&&So(ye.drawFence,!0),ye=null,Me=null,Ct=0,ea=!1,Ka=!1,bc(en,a)}function wc(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function as(){wc(tr,Z===0?null:ne[Z]?.win),tr=0}function is(e,t=a){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function _0(){Sr=null,Tr++,Z===0&&(Kt(Pe),Pe=void 0),jr=null,Mo(),as(),is(Qa,a),zt=0,Si=0,ta=!1,qt=!1,tn=-1,$a=0,At=[],vt=new Array(An).fill(null),Zr=new Array(Yr+1).fill(null),Qr=null,Jr=null,pr=null,mr=null}const Ii=e=>e>=0&&e<=11||e===16,g0=e=>e===Gl||e===qa||e===zl;function yc(e){const t=s[e+23];if(t>0)return 6;if(t<-.5)return Gl;const r=s[e+11];return r>.106?qa:r<=.104?zl:Gl}const np=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:qa},{type:"kind",idx:zl},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],ap=[11,8,6,zl,qa,"post5","post6","ad","peak",5],ip=e=>{const t=ap.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?ap.length:t},x0=np.slice().sort((e,t)=>ip(e)-ip(t)),op=3,b1=4,w1=8,y1=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,ti=80,v0=12,b0=8,E1=48,Bi=12,lp=200,sp=20,cp=100,T1=2e4,Ec=5e3,fp=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,R1=400,A1="invar-cold-first-draw",M1=[0,1,2,3,4,5,6,7,8,9,10,11,16,Gl,qa,zl,yr],k1=x1.slice(16);function oa(){return wo||(wo=xc(a.VERTEX_SHADER,g1)),wo}function S1(e){const t=p1(e);return t===null?Mn:(jr||(jr=new Map),jr.has(t)||jr.set(t,xc(a.VERTEX_SHADER,m1(t))),jr.get(t))}function w0(e){const t=e>Xa?ac[e-Xa-1]:e===Vf?1:e===Xa?16:e===yr?-1:e,r=e>yr,n=h1(t,r,Z===0&&!!Pe),i=Nt(S1(t),n,"kind "+t+(r?" short clip":""));return i.idx=e,i.kind=t,i}function y0(e){const t=Nt(oa(),`#version 300 es
#define POST_MODE ${e}
`+k1,"post "+e);return t.postMode=e,t}function D1(e){const t=Ni(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=a.getUniformLocation(t,n);return Ht(t),nt=t,r.u_atlas&&a.uniform1i(r.u_atlas,0),r.u_img&&a.uniform1i(r.u_img,1),r.u_img_mips&&a.uniform1i(r.u_img_mips,1),r.u_bd&&a.uniform1i(r.u_bd,2),r.u_ad&&a.uniform1i(r.u_ad,4),r.u_veil&&a.uniform1i(r.u_veil,5),{p:t,u:r,gen:Et-1,adCurSent:-1}}function F1(e){const t=Ni(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=a.getUniformLocation(t,n);return Ht(t),nt=t,r.u_src&&a.uniform1i(r.u_src,0),r.u_lv1&&a.uniform1i(r.u_lv1,1),r.u_lv2&&a.uniform1i(r.u_lv2,2),r.u_lv3&&a.uniform1i(r.u_lv3,3),{p:t,u:r}}const E0=e=>e>=0&&(Ii(e)||g0(e))?e:yr;function Tc(e,t=!1){let r=pt[e];if(r)return r;const n=vt[e]||w0(e);return vt[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=D1(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,vt[e]=n):r&&(pt[e]=r),r}function T0(e){let t=Qn[e];if(t)return t;const r=Zr[e]||y0(e);return Zr[e]=null,t=F1(r),t&&(Qn[e]=t),t}function up(){if(Wa)return!0;const e=Qr||Nt(Mn,d0,"flat");Qr=null;const t=Ni(e);return t?(Wa=t,ql=a.getUniformLocation(t,"u_vp"),!0):!1}function dp(){if($n)return!0;const e=Jr||Nt(Mn,p0,"rect");Jr=null;const t=Ni(e);return t?($n=t,Xl=a.getUniformLocation(t,"u_vp"),Wl=a.getUniformLocation(t,"u_scale"),Kl=a.getUniformLocation(t,"u_top"),Hl=a.getUniformLocation(t,"u_blur_layer"),!0):!1}function pp(){if(Cn)return!0;const e=pr||Nt(oa(),h0,"adaptive");pr=null;const t=Ni(e);if(!t)return!1;Cn=t,Fr={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Fr[r]=a.getUniformLocation(t,r);return!0}function mp(){if(Un)return!0;const e=mr||Nt(oa(),m0,"ad_peak");mr=null;const t=Ni(e);if(!t)return!1;Un=t,pa={};for(const r of["u_bd","u_map","u_uvc","u_box"])pa[r]=a.getUniformLocation(t,r);return!0}function L1(e,t,r,n){if(t!==6||n)return 0;const i=Math.max(s[e+8],s[e+9],s[e+10])-Math.min(s[e+8],s[e+9],s[e+10]);let o=Math.min(Math.max((s[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((s[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let c=Math.min(Math.max((i-.08)/.08,0),1);c=c*c*(3-2*c);let f=Math.min(Math.max((s[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(s[e+2],s[e+3]);let _=Math.min(Math.max((p-16)/12,0),1);_=_*_*(3-2*_);let h=Math.min(Math.max((p-44)/18,0),1);return h=h*h*(3-2*h),(.68+.18*h)*u*d*_*o*Math.max(l,c*f)}function ko(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const i=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(i*i-o,0))}}function R0(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const i=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(i*1.35,n*.1015625))}return Math.pow(n,t/r)}function Rc(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function P1(e,t,r){if(t<=0)return r;if(s[e+53]!==0){const n=Rc(t,s[e+53]);n>0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,s[e+17])))}if(s[e+55]!==0){const n=Rc(t,s[e+55]);n>0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,s[e+19])))}if(s[e+57]!==0){const n=Rc(t,s[e+57]);n>0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,s[e+16])))}if(s[e+59]!==0){const n=Rc(t,s[e+59]);n>0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,s[e+18])))}return r}function hp(e,t,r){const n=t===5&&s[e+7]<0,i=t===5&&s[e+22]<-.5,o=t===6&&s[e+7]<0?0:Math.abs(s[e+7]),l=t===6&&s[e+7]>=-.001&&s[e+7]<=.1&&s[e+11]<.12,c=l&&s[e+11]>.01&&o<.1?1.2:o;let f=L1(e,t,c,l),u=f>.005,d=u?14:0,p=Math.min(Math.max((c-1.5)/1.5,0),1);p=p*p*(3-2*p);const _=Math.min(f/.1,1),h=c*(1-_*(1-p))*r;let g=0;for(h>=2.4&&(g=1);g<3&&h/(1<<g+1)>=2;)g++;u&&g===0&&r>=2&&(g=1),i&&(h>=2.5&&g<2?g=2:g===0&&h>.5&&(g=1)),g>=3&&(u=!1,f=0,d=0);const w=h/(1<<g),m=g>0?.75*(1-Math.pow(.25,g))/3+1/6:0,v=Math.sqrt(Math.max(w*w-m,0));return{isContained:n,isProgressive:i,isClearLiq:l,blur:c,dualW:f,isDual:u,dualWsp:d,sp:h,k:g,sg:v}}function A0(e,t){return e===11&&s[t+23]===0?1:e===0&&s[t+23]===0&&s[t+22]===0?16:E0(e)}function os(e,t){if(s[e+44]!==0||s[e+45]!==0||s[e+46]!==0||s[e+47]!==0)return!1;if(s[e+24]===0&&s[e+25]===0&&s[e+26]===0&&s[e+27]===0)return!0;const r=s[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||s[e+20]!==0||s[e+23]!==0||r===0&&s[e+22]!==0||s[e+32]!==0||s[e+35]!==0||!(t>=.25&&t<=16))return!1;const i=s[e],o=s[e+1],l=s[e+2],c=s[e+3],f=s[e+60],u=s[e+61],d=s[e+62],p=s[e+63];if(!(l>0&&c>0&&f<d&&u<p&&i>=-32768&&o>=-32768&&i+l<=32768&&o+c<=32768&&f>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const _=(n?1:0)+.5/t+.125,h=i-f-_,g=o-u-_,w=d-(i+l)-_,m=p-(o+c)-_,v=1+2/t;for(let R=0;R<4;R++){const b=s[e+24+R];if(b===0)continue;const y=1.25*b;if(!(y>0&&y<=32768&&s[e+28+R]===1))return!1;const E=R===0||R===3?h:w,T=R<2?g:m;if(E>y||T>y)continue;const k=Math.max(y-E,0),S=Math.max(y-T,0);if(!(y>v&&k*k+S*S<(y-v)*(y-v)))return!1}return!0}function C1(e,t){if(_o[e]===void 0||s[t+44]!==0||s[t+45]!==0||s[t+46]!==0||s[t+47]!==0)return!1;const r=t+(tp(e)?28:24);return s[r]===0&&s[r+1]===0&&s[r+2]===0&&s[r+3]===0}function Oi(e,t,r){if(t===void 0)return e;const n=vt[e];return pt[e]||n&&(!pt[t]||r.includes(n))?e:t}function _p(e,t){const r=t<0,n=r?-t:t;if(r?Qn[n]:pt[n])return!1;const i=r?Zr:vt,o=i[n]||(i[n]=r?y0(n):w0(n));return e.push(o),!0}function gp(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==yr)}function M0(e,t){if(t&&e.some(gp))return;const r=e.links;for(;r.length&&!(_p(e,r.shift())&&t););r.length||(e.links=null)}function xp(e,t,r=!1){if(e<=0)return[];if(yo&&$n&&Wa&&(!J.pending||J.prog))return tn=In,$a=t,At=[],At;if(tn===In&&$a===t){if(At.length){let y=0;for(let E=0;E<At.length;E++){const T=At[E];T&&!T.done&&(At[y++]=T)}At.length=y}return!J.prog&&J.pending&&!J.pending.done&&!At.includes(J.pending)&&At.push(J.pending),At.links&&M0(At,r),At}const n=[];!J.prog&&J.pending&&!J.pending.done&&n.push(J.pending);let i=!1,o=!1,l=0,c=0,f=!1,u=!1,d=!1,p=!1;const _=y=>{y&&!y.done&&n.push(y)},h=[];let g=0;const w=(y,E=-1)=>{if(pt[y])return;const T=1<<y;l&T||(l|=T,h.push(y)),!(g&T)&&(E<0||!C1(y,E))&&(g|=T)},m=y=>{y>=0&&pt[y]||(r?(n.links||=[]).push(y):_p(n,y))},v=y=>{if(Qn[y])return;const E=1<<y;c&E||(c|=E,m(-y))},R=y=>{Cn||(pr||(pr=Nt(oa(),h0,"adaptive")),d||(d=!0,_(pr))),y&&!Un&&(mr||(mr=Nt(oa(),m0,"ad_peak")),p||(p=!0,_(mr)))},b=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Pe&&Z===0);for(let y=0;y<e;y++){const E=y*P,T=Math.round(s[E+5]);if(T===12)continue;if(T===14){const S=Math.abs(s[E+7]);if(S>0){const{k:D,sg:F}=ko(S*t,3,!1);D>=1&&v(1),F>.3&&v(2)}continue}const k=s[E+20]|0;if(T===8){w(8);const S=s[E+7]*t;if(S>.25){const{k:F,sg:U}=ko(S,2,!0);F>=1&&v(1),U>.3&&v(2)}const D=Q0(y,e);for(let F=y+1;F<=y+D;F++){const U=Math.round(s[F*P+5]);U===5||U===6||U===8||U===9||U===12||U===14||U===15||(s[F*P+20]|0)<0||w(Ii(U)?U:yr)}y+=D}else if(T===15)w(4);else if(k<0){if(T===6?w(yc(E),E):w(E0(T)),T===5||T===6){const S=hp(E,T,t);if(S.isDual){v(1);const D=(S.dualWsp>0?S.dualWsp:14)*t/8,F=.75*(1-1/64)/3+1/6,U=Math.sqrt(Math.max(D*D-F,0));S.k===1&&U>=gs&&b&&v(8),U>.3&&v(6),S.sg>(S.k>0?.55:.3)&&v(2),v(5)}else if(S.isProgressive){(s[E+4]!==0||s[E+24]>0||s[E+25]>0||s[E+26]>0||s[E+27]>0||s[E+44]>0||s[E+45]>0||s[E+46]>0||s[E+47]>0)&&v(3);let D=0;for(let F=1;F<=S.k;F++){v(1);const U=R0(S.sp,F,S.k),j=D+.75*(1<<2*F-2),K=Math.max(U*U-j,0),W=Math.sqrt(K)/(1<<F);W>.3&&(b&&W<=O0&&v(7),(!b||W>G0)&&v(2)),D=Math.max(j,U*U)}v(4)}else{const D=S.isContained&&(s[E+4]!==0||s[E+24]>0||s[E+25]>0||s[E+26]>0||s[E+27]>0||s[E+44]>0||s[E+45]>0||s[E+46]>0||s[E+47]>0);D&&v(3),S.k>=2&&!D&&S.sg>.3&&(S.k>=3||S.sg>=gs)&&b?(v(8),S.k>=3&&v(1)):S.k>=1&&v(1),S.sg>.3&&v(2)}if(or>0&&T===6&&s[E+14]<-.5&&!(s[E+7]<=.1&&s[E+11]<.12)){const D=.2126*s[E+8]+.7152*s[E+9]+.0722*s[E+10];R(s[E+11]>=.05&&D<.35)}}}else if(T===6)w(yr);else if(k===0&&T===0&&Ss(y))!$n&&!f&&(f=!0,Jr||(Jr=Nt(Mn,p0,"rect")),_(Jr));else{const S=k===0?A0(T,E):E0(T);k===0&&S===16&&os(E,t)?i=!0:k===0&&S===1&&os(E,t)?o=!0:w(S,k===0&&S!==qa?E:-1),k===0&&T===0&&!Wa&&!u&&(u=!0,Qr||(Qr=Nt(Mn,d0,"flat")),_(Qr))}}for(const y of h)m(g&1<<y?y:Oi(y,_o[y],n));if(i&&!(l&65536)&&m(Oi(16,Xa,n)),o&&!(l&2)&&m(Oi(1,Vf,n)),n.links&&M0(n,!0),!yo){let y=!Cn||!Un;if(!y){for(const E of M1)if(!pt[E]){y=!0;break}}if(!y){for(let E=1;E<=Yr;E++)if(!Qn[E]){y=!0;break}}y||(yo=!0)}return tn=In,$a=t,At=n,n}const Ln=()=>!!(bo&&typeof bo.COMPLETION_STATUS_KHR=="number"),Ac=()=>!!(a&&typeof a.fenceSync=="function"&&typeof a.getSyncParameter=="function"&&a.SYNC_GPU_COMMANDS_COMPLETE===37143&&a.SYNC_STATUS===37140&&a.UNSIGNALED===37144&&a.SIGNALED===37145);function k0(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return a.flush(),Qa.push(e),e}catch{}return So(e,!0),e}function So(e,t){if(e.sync){try{a.deleteSync(e.sync)}catch{}e.sync=null;const r=Qa.indexOf(e);r>=0&&Qa.splice(r,1)}e.signaled=!0,e.failed=t}function S0(e){if(!e||e.signaled)return!0;let t;try{t=a.getSyncParameter(e.sync,a.SYNC_STATUS)}catch{}return t===a.UNSIGNALED?!1:(So(e,t!==a.SIGNALED),!0)}function vp(e){if(Ln()||!Ac()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const i=e[n];i&&!i.done&&!i.fence&&(t||(t=[]),t.push(i))}if(!t)return;const r=k0();for(let n=0;n<t.length;n++)t[n].fence=r}function bp(e){return!e||e.done?!0:Ln()?!!a.getProgramParameter(e.p,bo.COMPLETION_STATUS_KHR):S0(e.fence)}function U1(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?Tc(r.idx):r.postMode!==void 0?T0(r.postMode):r.label==="rect"?dp():r.label==="flat"?up():r.label==="adaptive"?pp():r.label==="ad_peak"?mp():r.label==="veil"&&Xp())}}function wp(){return!!((Ln()||Ac()&&typeof requestIdleCallback=="function")&&ot<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function yp(e){return e===0&&Me.nonKhrEligible&&Me.items===x0&&!Pe}function D0(){return!!((Ln()||Ac())&&ot<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!xa&&En===null)}function Ep(){return!Ln()&&Ac()&&D0()&&typeof a.flush=="function"&&typeof a.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!a.isContextLost()}function Tp(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function N1(){if(!Ep())return null;try{const e=x.renderInfo();if(typeof e=="string"&&fp.test(e))return Tp();Z===0&&Me&&typeof e=="string"&&y1.test(e)&&(Me.nonKhrEligible=!0)}catch{}return null}function Do(){return document.hidden||a0||i0||window.closed}function Kt(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function I1(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,Kt(e))};try{const i=globalThis.navigator?.locks;return i?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},Ec),i.request(A1,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(Do()||t.done||Hr()?.isContextLost()){Kt(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,Ec)}catch{return n()}return new Promise(c=>{r.release=c})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function B1(e,t){const r=e.find(gp);if(!r)return!1;if(!I1(t,r))return!0;const n=r.postMode!==void 0,i=!n&&!r.prepared&&(g0(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?T0(r.postMode):Tc(r.idx,i);if(a.isContextLost())return!1;try{if(o&&Jn&&vo&&be&&Rp(r,o,n,i)&&!a.isContextLost()){const l=k0();if(!l.failed)return l.draw=!0,l.vertexOnly=i,t.fence=l,t.started=performance.now(),!0}}catch{}return Pe=null,!1}finally{t.fence||Kt(t)}}function Rp(e,t,r,n,i=!1){let o,l=!0;try{if(a.activeTexture(a.TEXTURE0),i&&!r){if(en||(en=Ic(a.RGBA8,1,1,!0)),o=en,!o)return!1;l=!1,a.bindFramebuffer(a.FRAMEBUFFER,o.fb)}else if(o=Ic(r?a.RGB10_A2:a.RGBA8,1,1,!0),!o)return!1;a.bindTexture(a.TEXTURE_2D,be),a.bindTexture(a.TEXTURE_2D_ARRAY,Zt);for(let u=1;u<=5;u++)a.activeTexture(a.TEXTURE0+u),a.bindTexture(a.TEXTURE_2D,be);if(a.bindVertexArray(Jn),a.disable(a.SCISSOR_TEST),r){a.disable(a.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Be({t:be,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}a.enable(a.BLEND),a.viewport(0,0,1,1);const c=new Float32Array(P);c.set([0,0,1,1,0,g0(e.kind)?6:e.kind,0,1,1,1,1,1]),c.set([0,0,1,1],16),nt!==t.p&&(Ht(t.p),nt=t.p),Ip(c);const f=t.u;a.uniform2f(f.u_vp,1,1),a.uniform1f(f.u_scale,1),a.uniform1f(f.u_top,1);try{n&&a.enable(a.RASTERIZER_DISCARD),a.drawArraysInstanced(a.TRIANGLES,0,6,1)}finally{n&&a.disable(a.RASTERIZER_DISCARD),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,$r||be)}return!0}finally{o&&l&&(a.deleteFramebuffer(o.fb),a.deleteTexture(o.t)),bs(),a.bindTexture(a.TEXTURE_2D,null),Bn()}}function ls(){return qt=!0,tt=!0,Ap(Z,Tr),!1}function Ap(e,t){if(V||tr)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:i=>ne[e]&&!ne[e].closed&&typeof ne[e].win.requestAnimationFrame=="function"?ne[e].win.requestAnimationFrame(i):0;if(!r)return;const n=r(()=>{Ae(e,()=>{if(!(V||Tr!==t||tr!==n)){if(tr=0,!a||!Pr||a.isContextLost&&a.isContextLost()){e===0&&Kt(Pe),zt=0,Si=0,ta=!1;return}Cu(!0)&&P0()}})});tr=n}function kt(e,t,r){if(Zn)return;const n=i=>{Ae(e,()=>{Tr===t&&(Zn=0,Ha=!1,O1(e,t,i))})};r>0?typeof setTimeout=="function"&&(Ha=!1,Zn=setTimeout(n,r)):typeof requestIdleCallback=="function"?(Ha=!0,Zn=requestIdleCallback(n,{timeout:E1})):typeof setTimeout=="function"&&(Ha=!1,Zn=setTimeout(n,Bi))}function an(){Me&&(Me.nonKhrEligible=!1),ye&&ye.drawFence&&So(ye.drawFence,!0),ye=null,Ct=0,bc(en,a)}function F0(){for(const e of ac)if(pt[_o[e]]&&!pt[e]&&!vt[e])return e;return-1}function L0(e,t){return Me.cursor<t||e&&F0()>=0}function Mc(){bc(en,a),Ka=!1}function O1(e,t,r){if(V||!a||!Me||Tr!==t||!wp()||a.isContextLost&&a.isContextLost()){Mo();return}const n=!Ln();if(n){if(!yp(e)){an();return}if(tr||qt){Ka=!1;return}}else if(tr){kt(e,t,b0);return}const i=n?Math.min(Me.items.length,op):Me.items.length;if(ye&&ye.phase!=="draw"){if(ye.phase==="drawWait"){const d=ye.drawFence;let p=!1;try{p=S0(d)}catch{an(),Mo();return}if(!d||d.failed){an();return}if(!p){if(++Ct>=cp){an();return}kt(e,t,Ct>=sp?lp:Bi);return}ye=null,Ct=0,L0(n,i)?(ea=typeof requestIdleCallback=="function",kt(e,t,v0)):Mc();return}const u=ye.type==="kind"?vt[ye.idx]:ye.type==="post"?Zr[ye.mode]:ye.peak?mr:pr;if(u&&u===ye.pend&&!u.done){let d=!1;try{d=bp(u)}catch{an(),Mo();return}if(n&&(!u.fence||u.fence.failed)){an();return}if(!d){if(++Ct>=cp){n&&an();return}kt(e,t,Ct>=sp?lp:Bi);return}if(n&&ye.type==="kind"&&!pt[ye.idx]){ye.phase="draw",Ct=0,ea=typeof requestIdleCallback=="function",kt(e,t,0);return}}else if(n&&ye.pend?.fence?.failed){an();return}ye=null,Ct=0,L0(n,i)?(ea=typeof requestIdleCallback=="function",kt(e,t,v0)):n&&Mc();return}if(ea&&(ea=!1,typeof requestIdleCallback=="function")){kt(e,t,0);return}const o=u=>{if((Me.retries=(Me.retries||0)+1)>=w1){Ka=!1,Me.retries=0;return}kt(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){kt(e,t,0);return}if(Do()||r.didTimeout||r.timeRemaining()<b1){o(ti);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!Me.checked){try{if(fp.test(x.renderInfo()))return}catch{return}Me.checked=!0}if(Rt.size||l<Me.wheelUntil){n?o(ti):kt(e,t,ti);return}const c=l-Yl;if(n&&c<ti){o(Math.ceil(ti-Math.max(0,c)));return}if(!n&&c>0&&c<b0){kt(e,t,Math.ceil(b0-c));return}if(n&&ye&&ye.phase==="draw"){if(xa){o(ti);return}const{idx:u,pend:d}=ye;if(pt[u]||!vt[u]||vt[u]!==d){ye=null,Ct=0,L0(n,i)?(ea=typeof requestIdleCallback=="function",kt(e,t,v0)):Mc();return}try{const p=Tc(u);if(!a||a.isContextLost()){an();return}if(p&&Jn&&vo&&be&&Rp(d,p,!1,!1,!0)&&!a.isContextLost()){const _=k0();if(!_.failed&&_.sync){ye.phase="drawWait",ye.drawFence=_,Ct=0,Me.retries=0,kt(e,t,Bi);return}}}catch{}an();return}const f=()=>{if(!n&&typeof a.flush=="function")try{a.flush()}catch{}};for(;;){const u=Me.cursor<i?-1:n?F0():-1;if(Me.cursor>=i&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Me.items[Me.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!pt[Xa]||pt[0]||vt[0]||pt[16]||vt[16])&&(p=0),pt[p]||vt[p])continue;const _=w0(p);if(vt[p]=_,n){if(vp([_]),!_.fence||_.fence.failed||!_.fence.sync){an();return}Me.retries=0}else f();ye={type:"kind",idx:p,pend:_},Ct=0,kt(e,t,Bi);return}else if(d.type==="post"){if(Qn[d.mode]||Zr[d.mode])continue;const p=y0(d.mode);Zr[d.mode]=p,f(),ye={type:"post",mode:d.mode,pend:p},Ct=0,kt(e,t,Bi);return}else{if(d.peak?Un||mr:Cn||pr)continue;const p=d.peak?mr=Nt(oa(),m0,"ad_peak"):pr=Nt(oa(),h0,"adaptive");f(),ye={type:"ad",peak:d.peak,pend:p},Ct=0,kt(e,t,Bi);return}}n&&Mc()}function P0(){V||!Di||!Me||Ka||!wp()||!Ln()&&(!yp(Z)||tr||qt||Me.cursor>=op&&!ye&&F0()<0)||(Ka=!0,kt(Z,Tr,ti))}let ss=null;function C0(e){ss&&ss.u.u_img_mips&&a.uniform1i(ss.u.u_img_mips,e>0?e:1)}function cs(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function kc(){return Ue&&Ge&&Re&&Ge===Re[0].fb?Q[1]:0}function Mp(){return Ge!=null&&(ir.includes(Ge)||Re&&Ge===Re[0].fb)?1:0}function Fo(e){const t=Tc(e);if(!t)return;ss=t;const r=t.gen!==Et,n=!!t.u.u_ad_cur&&t.adCurSent!==Cr;if(nt===t.p&&!r&&!n)return;if(nt!==t.p&&(nt=t.p,Ht(t.p)),!r){n&&(t.adCurSent=Cr,a.uniform1i(t.u.u_ad_cur,Cr));return}t.gen=Et;const i=t.u,o=rn(),l=nn(),c=Sn();i.u_vp&&a.uniform2f(i.u_vp,ni>0?ni:o/c,ai>0?ai:l/c),i.u_origin&&a.uniform2f(i.u_origin,Gi,zi),i.u_scale&&a.uniform1f(i.u_scale,c),i.u_blur_layer&&a.uniform1i(i.u_blur_layer,Mp()),i.u_top&&a.uniform1f(i.u_top,ii>0?ii:l-kc()),i.u_map&&a.uniform4fv(i.u_map,bt),i.u_uvc&&a.uniform4fv(i.u_uvc,et),i.u_gb&&a.uniform4fv(i.u_gb,ms),i.u_shape&&a.uniform4fv(i.u_shape,N0),i.u_rad&&a.uniform4fv(i.u_rad,I0),i.u_n&&a.uniform1i(i.u_n,hs),i.u_through&&a.uniform1f(i.u_through,_s),i.u_glight&&a.uniform2f(i.u_glight,Math.cos(Ur),Math.sin(Ur)),i.u_ad_box&&a.uniform4fv(i.u_ad_box,Nn),i.u_ad_n&&a.uniform1i(i.u_ad_n,qo),i.u_ad_cur&&(t.adCurSent=Cr,a.uniform1i(i.u_ad_cur,Cr))}let U0=0;function kp(){U0||typeof setTimeout!="function"||(U0=setTimeout(()=>{U0=0,sd()},jh))}function Sc(e,t){Aa(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let i=0;i<8&&!n;i++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),Aa(e),kp(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function ri(){if(a=$.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!a)throw new Error("WebGL2 is required to run this application.");_0(),bo=a.getExtension("KHR_parallel_shader_compile"),Me={items:np,cursor:0,checked:!1,wheelUntil:0},$f=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS)|0||256,he=null,je=null,_t=!1,lr=!1,pt=new Array(An).fill(null),Qn=new Array(Yr+1).fill(null),yo=!1,Wa=null,ql=null,ws=-1,ys=-1,$n=null,Xl=Wl=Kl=Hl=null,Cn=null,Un=null,wo=null,jf=null,ss=null,o0={},Fr={},pa={},Mn=xc(a.VERTEX_SHADER,$d),Jr=Nt(Mn,p0,"rect"),Qr=Nt(Mn,d0,"flat"),J=Pc(),Et++,nt=null,Ko(),Vl=null,ca=a.getParameter(a.MAX_TEXTURE_SIZE)|0||2048,Jn=a.createVertexArray(),a.bindVertexArray(Jn),ic=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,ic),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,12,0),a.vertexAttribDivisor(0,0),$r=null,xo=0,vo=Cp(16,1),a.activeTexture(a.TEXTURE0),Zt=Sc(a,er),be=a.createTexture(),a.bindTexture(a.TEXTURE_2D,be),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,1,1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)}let ae=null,la=0,sa=0,Je=null,lt=null,on=0,ln=0,Gi=0,zi=0,ni=0,ai=0,ii=0;const Dc=4,Sp=8,G1=64;function z1(e,t){const r=Math.min(t-1,e+Sp+1);for(let n=e+1;n<=r;n++){const i=Math.round(s[n*P+5]);if(i===15)return n>e+1;if(i!==0||s[n*P+20]!==0)return!1}return!1}function Dp(e){if(!(s[e+18]<s[e+16]||s[e+19]<s[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(s[e+t]))return!1;for(let t=40;t<P;t++)if(s[e+t]!==0)return!1;return!0}function Fp(e,t,r=!1){const n=Math.min(t-1,e+(r?G1:Sp)+1);for(let i=e+1;i<=n;i++){const o=i*P,l=Math.round(s[o+5]);if(l===15){if(r){for(let f=40;f<60;f++)if(s[o+f]!==0)return-1}return i}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||s[o+20]!==0)return-1}return-1}let kr=[null,null,null,null],ir=[null,null,null,null],fs=0,us=0,Re=null,sn=0,cn=0,Sr=null;function Lp(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*P;if(s[n+5]!==0&&s[n+5]!==2||s[n+23]!==0||s[n+32]!==0||s[n+35]!==0)return null}return new Uint32Array(s.buffer,s.byteOffset+(e+1)*P*4,(t-e-1)*P)}function Pp(e,t,r,n,i){const o=r/i,l=n/i,c=Math.fround(i);if(e.length!==t.length||t.length%P!==0)return!1;const f=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const _=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,h=f[p+60]!==0||f[p+61]!==0||f[p+62]!==0||f[p+63]!==0,g=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,w=f[p+44]!==0||f[p+45]!==0||f[p+46]!==0||f[p+47]!==0;if(_!==h||g!==w)return!1;for(let m=0;m<P;m++){const v=f[p+m],R=u[p+m];if(Number.isNaN(v)||Number.isNaN(R))return!1;if(m===0){if(!(Math.abs(R-(v+o))<=d))return!1}else if(m===1){if(!(Math.abs(R-(v+l))<=d))return!1}else if(m>=16&&m<=19){const b=m&1?l:o;if(Math.abs(v)>=1e8){if(t[p+m]!==e[p+m])return!1}else{if(!(Math.abs(R-(v+b))<=d))return!1;const y=m&1?n:r,E=v*i,T=R*i,k=m<18,S=k?Math.ceil:Math.floor;if(S(T-.5)-S(E-.5)!==y)return!1;const D=Math.round(E-.5);if(Math.abs(E-(D+.5))<.001||Math.abs(T-(Math.floor(T)+.5))<.001)for(let F=-1;F<=1;F++){const U=Math.fround((D+F+.5)/c),j=Math.fround((D+y+F+.5)/c);if((k?U>=v:U<=v)!=(k?j>=R:j<=R))return!1}}}else if(m>=40&&m<=43){const b=m&1?l:o;if(g){if(Math.abs(v)>=1e8){if(t[p+m]!==e[p+m])return!1}else if(!(Math.abs(R-(v+b))<=d))return!1}else if(t[p+m]!==e[p+m]&&!(Math.abs(R-(v+b))<=d))return!1}else if(m>=60&&m<=63){if(_){const b=m&1?l:o;if(Math.abs(v)>=1e8){if(t[p+m]!==e[p+m])return!1}else if(!(Math.abs(R-(v+b))<=d))return!1}}else if(m===33||m===34){const b=m===33?o:l;if(t[p+m]!==e[p+m]&&!(Math.abs(R-(v+b))<=d))return!1}else if(m===52||m===54||m===56||m===58){const b=m===56||m===58?o:l;if(u[p+m+1]!==0||f[p+m+1]!==0){if(!(Math.abs(R-(v+b))<=d))return!1}else if(t[p+m]!==e[p+m])return!1}else if(t[p+m]!==e[p+m])return!1}}return!0}function q1(e,t,r,n){const i=Sr;if(!i||i.tw!==t||i.th!==r||i.sc!==n||i.sigma!==e.sigma||i.w!==e.w||i.h!==e.h||i.blPyW!==sn||i.blPyH!==cn||!Re?.[i.k]?.t||i.k!==ko(e.sigma*n,3,!1).k||i.bits.length!==e.bits.length)return!1;if(i.px0===e.px0&&i.py0===e.py0&&i.pb0===e.pb0){for(let f=0;f<i.bits.length;f++)if(i.bits[f]!==e.bits[f])return!1;return!Uc()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const o=e.px0-i.px0,l=e.py0-i.py0;return e.pb0-i.pb0!==-l?!1:Pp(i.bits,e.bits,o,l,n)&&!Uc()}let ca=2048;function Cp(e,t){const r=a.createTexture();return a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),r}const Up=new WeakMap;function Ht(e){a.useProgram(e),Vl=e}function Np(e){const t=Vl;if(!t)return;let r=Up.get(t);if(!r){const n=a.getUniformLocation(t,"u_inst");n&&a.uniform1i(n,6),r={loc:a.getUniformLocation(t,"u_base_inst"),sent:-1},Up.set(t,r)}r.loc&&r.sent!==e&&(a.uniform1i(r.loc,e),r.sent=e)}function Ip(e){a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,vo),a.texSubImage2D(a.TEXTURE_2D,0,0,0,16,1,a.RGBA,a.FLOAT,e,0),Np(0)}const Xe=new Float32Array(P);function Fc(e,t){if(!(Re&&sn>=e&&cn>=t)){if(Sr=null,Re&&a)for(const r of Re)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);sn=Math.min(Math.max(rn(),e),Math.ceil(Math.max(e,sn)/256)*256),cn=Math.min(Math.max(nn(),t),Math.ceil(Math.max(t,cn)/256)*256),Re=[];for(let r=0;r<4;r++)Re.push(fn(a.RGBA8,sn+(1<<r)-1>>r,cn+(1<<r)-1>>r));Re.push(fn(a.RGBA8,sn,cn));for(let r=1;r<4;r++)Re.push(fn(a.RGBA8,Re[r].w,Re[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function X1(e){return e>0?Re[4+e]:Re[4]}function W1(e,t,r){if(fs!==t||us!==r){if(a)for(let n=0;n<Dc;n++)kr[n]&&(a.deleteTexture(kr[n]),kr[n]=null),ir[n]&&(a.deleteFramebuffer(ir[n]),ir[n]=null);else kr=[null,null,null,null],ir=[null,null,null,null];fs=t,us=r}if(!kr[e]){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),kr[e]=n,ir[e]=i}}let mt=Yf(),Lo=0,Dr=new Int32Array(256),ht=new Int32Array(64);const fa=[0,0,0,0];let ua=0,da=0,Po=0;const Bp=new Float32Array(32),Op=new Float32Array(32),K1=new Float32Array(36),ds=new Float32Array(36);let ps=0;const bt=new Float32Array(4),et=new Float32Array(4),ms=new Float32Array(4),N0=new Float32Array(32),I0=new Float32Array(32);let hs=0,_s=0;function fn(e,t,r){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{t:n,fb:i,w:Math.max(1,t),h:Math.max(1,r),format:e}}const B0=180,gs=1.5,O0=3.5,Gp=32768,G0=1.45,st=16,Lc=32,H1=.42,V1=64,Pn=32,zp=.09,qp=.5;function z0(){const e=[];for(let t=0;t<st;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Cn=null,Fr={},Un=null,pa={},ma=[null,null],ha=[null,null],_a=null,qi=null,Xi=0,Ce=z0(),Co=0,Lr=0,ga=!1,oi=0,Uo=0,or=1,No=0,Io=!1,Bo=!1;function Pc(){const e=[];for(let t=0;t<Pn;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let J=Pc();function Y1(){for(const e of J.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function j1(){if(!J.tex[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Pn,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),J.tex[e]=t,J.fb[e]=r}J.cur=0}}function Xp(){if(J.prog)return;const e=J.pending;J.pending=null;const t=Ni(e||Nt(oa(),rp,"veil"));if(t){J.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])J.U[r]=a.getUniformLocation(t,r)}}function q0(e,t){if(or<0)return;if(or===0){for(let n=0;n<e;n++){const i=n*P;if(s[i+23]>=0)continue;const o=Math.round(s[i+5]);if(o!==2&&o!==7||!(s[i+6]>0))continue;const l=J.slots.findIndex(c=>c.who===s[i+6]);l>=0&&(s[i+6]=-(l+1),Dt=-1)}return}let r=!1;for(let n=0;n<e;n++){const i=n*P;if(s[i+23]>=0)continue;const o=Math.round(s[i+5]);if(o!==2&&o!==7||s[i+6]===0)continue;if(s[i+6]<0){const f=Math.round(-s[i+6])-1;f>=0&&f<Pn&&(J.slots[f].seen=t);continue}r=!0;const l=s[i+6];let c=J.slots.findIndex(f=>f.who===l);if(c<0){let f=1/0;for(let u=0;u<Pn;u++){const d=J.slots[u];if(d.who===0){c=u;break}d.seen!==t&&d.seen<f&&(f=d.seen,c=u)}if(c<0)continue;Object.assign(J.slots[c],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}J.slots[c].seen=t,s[i+6]=-(c+1),Dt=-1}r&&!it()&&(!J.prog&&!J.pending&&(J.pending=Nt(oa(),rp,"veil")),j1())}function $1(e,t,r,n,i,o,l=null){if(or<=0||!Je||!J.tex[0])return;const c=s[e*P+20];let f=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,_=Math.round(s[p+5]);if((_===5||_===6)&&s[p+20]<0&&s[p+20]!==c){if(!l)break;u=!0;continue}if(_!==7||s[p+23]>=0||s[p+6]>=0)continue;const h=l?l[d]:0;if(u?h!==(c|0):h<0)continue;const g=Math.round(-s[p+6])-1;if(g<0||g>=Pn)continue;const w=J.slots[g];if(w.updated===o)continue;if(!f){if(!J.prog&&(Xp(),!J.prog))return;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,J.fb[J.cur]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,J.fb[1-J.cur]),a.blitFramebuffer(0,0,Pn,1,0,0,Pn,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,J.fb[1-J.cur]),a.viewport(0,0,Pn,1),a.enable(a.SCISSOR_TEST),Ht(J.prog),nt=J.prog,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Je),a.uniform1i(J.U.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,J.tex[J.cur]),a.uniform1i(J.U.u_prev,1),a.uniform4fv(J.U.u_map,bt),a.uniform4fv(J.U.u_uvc,et),f=!0}const[m,v,R,b]=go(s,p);a.scissor(g,0,1,1),a.uniform4f(J.U.u_box,m,v,R,b),a.uniform4f(J.U.u_ink,s[p+8],s[p+9],s[p+10],1),a.uniform4f(J.U.u_param,w.isNew?1:0,i,g,zp),a.drawArrays(a.TRIANGLES,0,3),w.isNew?w.settleLeft=0:n?w.settleLeft=qp:w.settleLeft=Math.max(w.settleLeft-i,0),w.isNew=!1,w.updated=o,w.cx=m,w.cy=v,w.hx=R,w.hy=b}return f&&(J.cur=1-J.cur),f}function Q1(e,t){let r=!1;for(let n=0;n<Pn;n++){const i=J.slots[n];if(i.who!==0){if(e&&i.seen!==t){Object.assign(i,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}i.settleLeft>0&&(r=!0)}}return r}let li=0,Oo=0,Go=0,zo=0,Pr=!1;const Nn=new Float32Array(st*4);let qo=0,Cr=0,Xo=0,si=!1;function J1(){for(let e=0;e<st;e++){const t=Ce[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}Co=0,ga=!1,qo=0,Cr=0}function Z1(){if(!ma[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,st,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),ma[e]=t,ha[e]=r}Xi=0}}function eg(){if(_a)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_2D,e),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Lc,st),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const t=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,t),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),_a=e,qi=t}function X0(){if(or<0){qo=0;return}let e=0;for(let t=0;t<st;t++){const r=Ce[t];r.active?(Nn[t*4]=r.cx,Nn[t*4+1]=r.cy,Nn[t*4+2]=r.hx,Nn[t*4+3]=r.hy,e=t+1):(Nn[t*4]=-1e9,Nn[t*4+1]=-1e9,Nn[t*4+2]=-1e9,Nn[t*4+3]=-1e9)}qo=e}function Wp(e,t,r,n,i,o,l,c=!1,f=null){if(or<=0||o<0)return[];const u=e*P;if(Math.round(s[u+5])!==6)return[];const p=s[u+23]>0,_=[];if(p){const w=s[u+7]<=.1&&s[u+11]<.12;if(s[u+14]<-.5&&!w){const v=.2126*s[u+8]+.7152*s[u+9]+.0722*s[u+10];_.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:s[u+11]>=.05&&v<.35?s[u+11]>.42?2:1:0,isInverting:s[u+6]<0?1:0,tintA:Math.min(Math.max(s[u+11],0),1)})}}else{const w=s[u+20];for(let m=e;m<t&&_.length<st;m++){const v=m*P;if(s[v+20]!==w||Math.round(s[v+5])!==6||s[v+23]>0)continue;const R=s[v+7]<=.1&&s[v+11]<.12;if(!(s[v+14]<-.5)||R)continue;const y=.2126*s[v+8]+.7152*s[v+9]+.0722*s[v+10];_.push({cx:s[v]+s[v+2]*.5,cy:s[v+1]+s[v+3]*.5,hx:Math.max(s[v+2]*.5,1),hy:Math.max(s[v+3]*.5,1),isDark:s[v+11]>=.05&&y<.35?s[v+11]>.42?2:1:0,isInverting:s[v+6]<0?1:0,tintA:Math.min(Math.max(s[v+11],0),1)})}}const h=r&&r.through?1:0,g=[];for(const w of _){let m=-1,v=0,R=!1;for(let T=0;T<st;T++){const k=Ce[T];if(k.active&&k.seenSerial===l&&k.isDark>0==w.isDark>0&&Math.hypot(w.cx-k.cx,w.cy-k.cy)<=2){m=T,(k.isDark!==w.isDark||k.isInverting!==w.isInverting||Math.abs(k.tintA-w.tintA)>.002||k.through!==h)&&(k.isDark=w.isDark,k.isInverting=w.isInverting,k.tintA=w.tintA,k.through=h,R=!0);break}}if(m<0){let T=V1+.001;for(let S=0;S<st;S++){const D=Ce[S];if(!D.active||D.seenSerial===l||D.isDark>0!=w.isDark>0)continue;const F=Math.hypot(w.cx-D.cx,w.cy-D.cy);F<=T&&(T=F,m=S)}if(m<0){for(let D=0;D<st;D++)if(!Ce[D].active){m=D;break}if(m<0){let D=1/0;for(let F=0;F<st;F++)Ce[F].seenSerial!==l&&Ce[F].seenSerial<D&&(D=Ce[F].seenSerial,m=F);m<0&&(m=0)}v=1;const S=Ce[m];S.active=!0,S.isDark=w.isDark,S.isInverting=w.isInverting,S.through=h,S.tintA=w.tintA,S.lastBd=null,S.settleLeft=0,S.updatedSerial=0}else(Ce[m].isDark!==w.isDark||Ce[m].isInverting!==w.isInverting||Math.abs(Ce[m].tintA-w.tintA)>.002||Ce[m].through!==h)&&(Ce[m].isDark=w.isDark,Ce[m].isInverting=w.isInverting,Ce[m].through=h,Ce[m].tintA=w.tintA,R=!0);const k=Ce[m];k.cx=w.cx,k.cy=w.cy,k.hx=w.hx,k.hy=w.hy,k.seenSerial=l}const b=Ce[m];if(!v&&!R&&b.updatedSerial===l)continue;const y=f&&b.lastKey?f!==b.lastKey:b.lastBd!==i,E=n||R||!c&&y;b.lastKey=f,(v||E||b.settleLeft>0)&&(v||b.tintA>=.88?b.settleLeft=0:E?b.settleLeft=H1:b.settleLeft=Math.max(0,b.settleLeft-o),b.lastBd=i,b.updatedSerial=l,g.push({sid:m,isNew:v,isDark:b.isDark,isInverting:b.isInverting,through:b.through,tintA:b.tintA,cx:b.cx,cy:b.cy,hx:b.hx,hy:b.hy}))}return g}function Kp(e,t,r,n,i){let o=i?0:Cr;if(or>=0&&e<t){const l=e*P;if(Math.round(s[l+5])===6){const c=s[l+23]>0,f=c?e+1:t;for(let u=e;u<f;u++){const d=u*P;if(Math.round(s[d+5])!==6||!c&&s[d+23]>0)continue;const p=s[d+7]<=.1&&s[d+11]<.12;if(s[d+14]>=-.5||p)continue;const _=.2126*s[d+8]+.7152*s[d+9]+.0722*s[d+10],h=s[d+11]>=.05&&_<.35?s[d+11]>.42?2:1:0,g=c?(r[0]+r[2])*.5:s[d]+s[d+2]*.5,w=c?(r[1]+r[3])*.5:s[d+1]+s[d+3]*.5;let m=-1;for(let v=0;v<st;v++){const R=Ce[v];if(R.active&&(or===0||R.seenSerial===n)&&R.isDark>0==h>0&&Math.hypot(g-R.cx,w-R.cy)<=2){m=v;break}}if(m>=0){for(let v=0;v<st;v++)o&1<<v&&Ce[v].active&&Math.hypot(g-Ce[v].cx,w-Ce[v].cy)<=2&&(o&=~(1<<v));o|=1<<m}}}}return o!==Cr?(Cr=o,!0):!1}function tg(e,t){if(!e.length||!Je||!pp())return;Z1();const r=Xi,n=1-r,i=e.some(l=>l.isDark>0);a.disable(a.BLEND),a.disable(a.SCISSOR_TEST);let o=!1;if(i&&mp()){eg(),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,be),a.bindFramebuffer(a.FRAMEBUFFER,qi),a.viewport(0,0,Lc,st),a.enable(a.SCISSOR_TEST),Ht(Un),nt=Un,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Je),a.uniform1i(pa.u_bd,0),a.uniform4fv(pa.u_map,bt),a.uniform4fv(pa.u_uvc,et);for(const l of e)l.isDark<=0||(a.scissor(0,l.sid,Lc,1),a.uniform4f(pa.u_box,l.cx,l.cy,l.hx,l.hy),a.drawArrays(a.TRIANGLES,0,3));a.disable(a.SCISSOR_TEST),o=!0}a.bindFramebuffer(a.READ_FRAMEBUFFER,ha[r]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ha[n]),a.blitFramebuffer(0,0,st,1,0,0,st,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ha[n]),a.viewport(0,0,st,1),a.enable(a.SCISSOR_TEST),Ht(Cn),nt=Cn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Je),a.uniform1i(Fr.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ma[r]),a.uniform1i(Fr.u_prev,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,o&&_a?_a:be),a.uniform1i(Fr.u_peak,2),a.uniform4fv(Fr.u_map,bt),a.uniform4fv(Fr.u_uvc,et);for(const l of e)a.scissor(l.sid,0,1,1),a.uniform4f(Fr.u_box,l.cx,l.cy,l.hx,l.hy),a.uniform4f(Fr.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),a.drawArrays(a.TRIANGLES,0,3);a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,be),a.activeTexture(a.TEXTURE0),Xi=n}function W0(){if(ot>=0)return 1/60;const e=performance.now()/1e3,t=Co>0?Math.min(Math.max(e-Co,0),.1):1/60;return Co=e,t}function K0(e){if(oi||ot>=0||xa)return;oi=(e===0?requestAnimationFrame:r=>ne[e]&&!ne[e].closed?ne[e].win.requestAnimationFrame(r):0)(()=>{Ae(e,()=>{if(oi=0,!(V||!ga&&!_f()||li<=0)&&!(tr||qt)){if(e===0?aa:ne[e]?.pending){K0(e);return}It=!0,tt=!1,St=[],it()?Ee.backend.presentFromCache():Cu(!0)}})})}function H0(e,t){let r=!1;for(let n=0;n<st;n++){const i=Ce[n];if(i.active){if(e&&i.seenSerial!==t){i.active=!1,i.settleLeft=0,i.lastBd=null;continue}i.settleLeft>0&&(r=!0)}}Q1(e,t)&&(r=!0),ga=r,r&&K0(Z)}function Hp(){for(const e of mt)e.valid=!1,e.refs=null;if(qe&&qe.glassSlots)for(let e=0;e<qe.glassSlots.length;e++)qe.glassSlots[e].valid=!1,qe.glassSlots[e].refs=null}function xs(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*P+20]===t)return!0;return!1}function Wo(e){const t=Math.fround(e);for(let r=0;r<Er;r++)xs(mt[r],t)&&(mt[r].valid=!1,mt[r].refs=null);if(qe&&qe.glassSlots)for(let r=0;r<qe.glassSlots.length;r++)xs(qe.glassSlots[r],t)&&(qe.glassSlots[r].valid=!1,qe.glassSlots[r].refs=null);if(Dn)for(let r=0;r<at;r++){const n=ne[r];if(!(!n||r===Z)){if(n.glassSlots)for(let i=0;i<Er;i++)xs(n.glassSlots[i],t)&&(n.glassSlots[i].valid=!1,n.glassSlots[i].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let i=0;i<n.wgpuWin.glassSlots.length;i++)xs(n.wgpuWin.glassSlots[i],t)&&(n.wgpuWin.glassSlots[i].valid=!1,n.wgpuWin.glassSlots[i].refs=null)}}}function Ko(e=!1){ae=null,la=0,sa=0,Je=null,lt=null,on=0,ln=0,Gi=0,zi=0,ni=0,ai=0,ii=0,kr=[null,null,null,null],ir=[null,null,null,null],fs=0,us=0,Re=null,sn=0,cn=0,Sr=null;for(let t=0;t<Er;t++){const r=mt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}ma=[null,null],ha=[null,null],_a=null,qi=null,Xi=0,Hp(),J1(),e||(J.tex=[null,null],J.fb=[null,null],J.cur=0,Y1(),Pr=!1)}function Vp(e=!1){if(ae&&a)for(const t of ae)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(lt&&a)for(const t of lt)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(Sr=null,Re&&a)for(const t of Re)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(a){for(let t=0;t<Dc;t++)kr[t]&&a.deleteTexture(kr[t]),ir[t]&&a.deleteFramebuffer(ir[t]);for(let t=0;t<Er;t++){const r=mt[t];r.bt&&(a.deleteFramebuffer(r.bfb),a.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)ha[t]&&a.deleteFramebuffer(ha[t]),ma[t]&&a.deleteTexture(ma[t]),!e&&J.fb[t]&&a.deleteFramebuffer(J.fb[t]),!e&&J.tex[t]&&a.deleteTexture(J.tex[t]);qi&&a.deleteFramebuffer(qi),_a&&a.deleteTexture(_a)}Ko(e)}function Cc(){if(ps++,si){if(Me&&Me.items!==x0&&(Me.items=x0,Me.cursor=0),Xo=0,a)for(let e=0;e<Er;e++){const t=mt[e];t.bt&&ps-t.lastFrame>=B0&&(a.deleteFramebuffer(t.bfb),a.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Xo<B0&&++Xo===B0&&(ae||mt.some(e=>e.bt))&&Vp();si=!1}function rg(){for(let e=0;e<at;e++){const t=ne[e];!t||e!==0&&t.closed||Ae(e,()=>{Vp(e===0&&Pe&&qt&&Pr),Xo=0,he&&a&&(a.deleteTexture(he.t),a.deleteFramebuffer(he.fb)),je&&a&&(a.deleteTexture(je.t),a.deleteFramebuffer(je.fb)),he=null,je=null,_t=!1,lr=!1})}_n.length>P*8192&&(_n=new Float32Array(0)),Dr.length>4096&&(Dr=new Int32Array(256)),ke.kind.length>16384&&pg(),s.length>P*8192&&!(Z===0&&Pe&&qt)&&(s=new Float32Array(P*4096))}function V0(){Pe&&(Kt(Pe),Ae(0,()=>{as(),zt=0,ta=!1}))}function Y0(){Ae(0,()=>{zt>0&&(ta=!0)})}function j0(){!Pe||Do()||Ae(0,()=>{!qt||!Pr||!a||a.isContextLost()||(Pe.fence&&(Pe.started=performance.now()),Ap(0,Tr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)Y0(),V0(),rg();else{j0();for(const e of xe.values())to(e)&&e.doc===document&&e.videoDirty&&Os(e)}}),document.addEventListener("freeze",()=>{i0=!0,Y0(),V0()}),document.addEventListener("resume",()=>{i0=!1,j0()}),window.addEventListener("pagehide",e=>{a0=!0,Y0(),V0(),Pe&&!e.persisted&&Ae(0,()=>is(Qa))}),window.addEventListener("pageshow",()=>{a0=!1,j0()});function Yp(e,t){if(!(ae&&la>=e&&sa>=t)){if(ae)for(const r of ae)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);la=Math.min(Math.max(rn(),e),Math.max(512,Math.ceil(Math.max(e,la)/256)*256)),sa=Math.min(Math.max(nn(),t),Math.max(512,Math.ceil(Math.max(t,sa)/256)*256)),ae=[];for(let r=0;r<4;r++)ae.push(fn(r===0?a.RGBA8:a.RGB10_A2,la+(1<<r)-1>>r,sa+(1<<r)-1>>r));ae.push(fn(a.RGB10_A2,la,sa));for(let r=1;r<4;r++)ae.push(fn(a.RGB10_A2,ae[r].w,ae[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function vs(e){return e>0?ae[4+e]:ae[4]}function ng(e,t){return!e||e.fb==null||!a||typeof a.invalidateFramebuffer!="function"||Cd()?!1:t?!!(Re&&Re.includes(e)):!!(ae&&e!==ae[0]&&ae.includes(e))}function jp(e,t){if(lt&&on>=e&&ln>=t)return;if(lt)for(const l of lt)a.deleteTexture(l.t),a.deleteFramebuffer(l.fb);const r=Math.max(rn(),2048),n=Math.max(nn(),2048),i=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));on=Math.max(i,on),ln=Math.max(o,ln),lt=[fn(a.RGBA8,on,ln),fn(a.RGBA8,on+1>>1,ln+1>>1),fn(a.RGBA8,on+3>>2,ln+3>>2),fn(a.RGBA8,on,ln)],a.bindFramebuffer(a.FRAMEBUFFER,null)}function Be(e,t,r,n,i,o,l,c,f,u,d=!1,p=null,_=0,h=0){const g=T0(l);if(!g)return!1;nt!==g.p&&(nt=g.p,Ht(g.p));const w=g.u;return a.bindFramebuffer(a.FRAMEBUFFER,n.fb),ng(n,d)&&a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),d&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.viewport(0,0,i,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e.t),w.u_a&&a.uniform4f(w.u_a,1/e.w,1/e.h,l,c),w.u_b&&(l===1||l===8?a.uniform4f(w.u_b,(_+t-.5)/e.w,(h+r-.5)/e.h,_/e.w,h/e.h):a.uniform4f(w.u_b,(t-.5)/e.w,(r-.5)/e.h,f,u)),p&&w.u_c&&a.uniform4fv(w.u_c,p),a.drawArrays(a.TRIANGLES,0,3),!0}function bs(){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)}let he=null,je=null,_t=!1,Ge=null,ws=-1,ys=-1,xa=!1,St=[],tt=!1,It=!1,un=!1,Vt=!1,Ue=!1,lr=!1,Wi=0,Ki=0,Ho=0,Vo=0,ci=0,fi=0;const Q=[0,0,0,0];let Ur=0;function $0(e=!1){if(qe&&(qe.cvOk=!1,qe.swapOk=!1),e)for(const t of Object.values(ne))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function $p(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==Ur&&(Ur=t,Et++,_t=!1,$0(!1))}function Qp(e,t,r,n){It=!0,r<0||n<0?tt=!0:r>0&&n>0&&St.push([e,t,r,n])}function Jp(e,t,r,n,i,o){const l=i|0,c=o|0;if(!(l===0&&c===0)){if(It=!0,lr){tt=!0,lr=!1;return}lr=!0,Wi=e,Ki=t,Ho=r,Vo=n,ci=l,fi=c}}function ag(){const e=$.width,t=$.height,r=e*4,n=new Uint8Array(r*t),i=new Uint8Array(r*t);a.readPixels(0,0,e,t,a.RGBA,a.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)i.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:i}}function ig(){const e=a.getExtension("WEBGL_debug_renderer_info");return e?a.getParameter(e.UNMASKED_RENDERER_WEBGL):a.getParameter(a.RENDERER)}function og(e){return e===11?Ll:e!==10||(Fl=a.getExtension("WEBGL_lose_context"),!Fl)?!1:(Ll=!1,Fl.loseContext(),!0)}function Uc(){return!a||typeof a.isContextLost=="function"&&a.isContextLost()}const Nc={kind:"webgl2",info:ig,readCanvasRgba:ag,drive:og,present:qg,canPresentQuiet:ah,renderDirty:Qp,renderScrollShift:Jp,glassLightAngle:$p,isLost:Uc};let Ve=Nc;x.backendKind=()=>ee,x.backendInfo=()=>{let e="";if(ee==="webgpu"||ee==="webgl2"&&a)try{e=String(Ve.info()??"")}catch{e=""}return{backend:ee,requested:cc(),fallbackReason:Se,renderer:e}},x.glassLightAngle=e=>Ve.glassLightAngle(e),x.renderDirty=(e,t,r,n)=>Ve.renderDirty(e,t,r,n),x.renderScrollShift=(e,t,r,n,i,o)=>Ve.renderScrollShift(e,t,r,n,i,o);function Zp(e,t,r){const n=It,i=tt,o=St;if(It=!1,tt=!1,St=[],!n||i||!e||un)return null;const l=$.width,c=$.height,f=[];for(let u=0;u<o.length;u++){const[d,p,_,h]=o[u];if(d*se>=l||p*se>=c||(d+_)*se<=0||(p+h)*se<=0)continue;const g=Math.max(0,Math.floor(d*se)-1),w=Math.max(0,Math.floor(p*se)-1),m=Math.min(l,Math.ceil((d+_)*se)+1),v=Math.min(c,Math.ceil((p+h)*se)+1);m>g&&v>w&&(f.push([g,c-v,m-g,v-w]),t&&u>=r&&t.push([g,c-v,m,c-w]))}return f}function Ic(e,t,r,n){let i,o;try{if(i=a.createTexture(),!i)return null;if(a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,e,t,r),o=a.createFramebuffer(),o&&(a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),!n||a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))return{t:i,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&a.deleteFramebuffer(o),i&&a.deleteTexture(i),null}function lg(e=!1){const t=$.width,r=$.height;if(he&&he.w===t&&he.h===r||(he&&(a.deleteTexture(he.t),a.deleteFramebuffer(he.fb)),je&&(a.deleteTexture(je.t),a.deleteFramebuffer(je.fb),je=null),he=null,_t=!1,!(t>0&&r>0)))return;const n=Z===0&&Pe;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}he=Ic(a.RGBA8,t,r,e),e&&!he&&(n.failedCanvas={w:t,h:r})}function sg(){const e=$.width,t=$.height;je&&je.w===e&&je.h===t||(je&&(a.deleteTexture(je.t),a.deleteFramebuffer(je.fb)),je=null,e>0&&t>0&&(je=Ic(a.RGBA8,e,t,!0)))}function Bc(){return!(Xt>0)||!(Mt>0)||!(se>0)||Math.abs(Xt*se-$.width)>=.5||Math.abs(Mt*se-$.height)>=.5}function Es(e,t,r,n,i,o,l){let c=!0;for(;c&&r>e&&n>t;){c=!1;for(let f=0;f<l.length&&r>e&&n>t;f++){const u=l[f];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],c=!0),u[3]>=n&&u[1]<n&&(n=u[1],c=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],c=!0),u[2]>=r&&u[0]<r&&(r=u[0],c=!0))}}r>e&&n>t&&a.blitFramebuffer(e+i,t+o,r+i,n+o,e,t,r,n,a.COLOR_BUFFER_BIT,a.NEAREST)}function cg(e,t,r){const n=$.width,i=$.height;if(!(n>0&&i>0)||Bc())return!1;const o=Math.max(0,Math.ceil(Wi*se-1e-6)),l=Math.max(0,Math.ceil(Ki*se-1e-6)),c=Math.min(n,Math.floor((Wi+Ho)*se+1e-6)),f=Math.min(i,Math.floor((Ki+Vo)*se+1e-6)),u=c-o,d=f-l,p=Math.abs(ci),_=Math.abs(fi);if(u<=0||d<=0||p===0&&_===0||p>=u||_>=d)return!1;const h=[];for(let T=0;T<r.length;T++){const k=r[T],S=Math.max(0,k[0]),D=Math.max(0,k[1]),F=Math.min(n,k[0]+k[2]),U=Math.min(i,k[1]+k[3]);F>S&&U>D&&h.push([S,D,F,U])}const g=i-f,w=i-l,m=ci,v=-fi;a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,t),g>0&&Es(0,0,n,g,0,0,h),w<i&&Es(0,w,n,i,0,0,h),o>0&&Es(0,g,o,w,0,0,h),c<n&&Es(c,g,n,w,0,0,h);const R=Math.max(o,o+m),b=Math.min(c,c+m),y=Math.max(g,g+v),E=Math.min(w,w+v);return b>R&&E>y&&Es(R,y,b,E,-m,-v,h),a.bindFramebuffer(a.FRAMEBUFFER,t),!0}function Hi(e,t,r,n=null,i=!1){const o=e*P,l=Math.round(s[o+5]),c=Sn(),f=hp(o,l,c),{isContained:u,isProgressive:d,blur:p,dualW:_,isDual:h,dualWsp:g,sp:w,k:m,sg:v}=f,R=l===6&&s[o+23]>0,b=l===6&&!R,y=l===6&&Math.abs(s[o+7])<.01&&s[o+11]>.005&&s[o+11]<.31?2.2:1;let E=u||d?0:3*p+(l===6?s[o+21]*y*(1+Math.abs(s[o+22]))+Math.max(s[o+23],0):0)+2,T=1e9,k=1e9,S=-1e9,D=-1e9,F=0;i||(Bp.fill(0),Op.fill(0));const U=Bp,j=Op;for(let L=e;L<t;L++){const M=L*P;let B=Math.max(s[M],s[M+16]),q=Math.max(s[M+1],s[M+17]),re=Math.min(s[M]+s[M+2],s[M+18]),ce=Math.min(s[M+1]+s[M+3],s[M+19]);if(l===6){const me=Math.max(b?s[M+23]:s[o+23],0)+(b&&s[M+23]<=-2.5?13:b&&s[M+23]<-.5?8:0);if(B=s[M]-me,q=s[M+1]-me,re=s[M]+s[M+2]+me,ce=s[M+1]+s[M+3]+me,!i&&R&&F<8){for(let fe=0;fe<4;fe++)U[F*4+fe]=s[M+fe];if(Math.max(Math.abs(s[M+36]),Math.abs(s[M+37]),Math.abs(s[M+38]),Math.abs(s[M+39]))>0)for(let fe=0;fe<4;fe++)j[F*4+fe]=s[M+36+fe];else for(let fe=0;fe<4;fe++)j[F*4+fe]=s[M+4];F++}if(b){const fe=3*p+s[M+21]*y*(1+Math.abs(s[M+22]))+Math.max(s[M+23],0)+2;fe>E&&(E=fe)}}else if(l===5&&s[M+21]===0&&s[M+22]===0&&s[M+23]<-.5){const me=s[M+23]<=-2.5?13:8;B=Math.max(s[M]-me,s[M+16]),q=Math.max(s[M+1]-me,s[M+17]),re=Math.min(s[M]+s[M+2]+me,s[M+18]),ce=Math.min(s[M+1]+s[M+3]+me,s[M+19])}T=Math.min(T,B),k=Math.min(k,q),S=Math.max(S,re),D=Math.max(D,ce)}const K=Yo(r),W=(l===5||b)&&s[o+20]<0?K.tidAt.get(s[o+20]):null;for(let L=0;W&&L<W.length;L++){const M=W[L];if(M<t)continue;const B=M*P;if(b){const q=Math.max(s[B+23],0)+(s[B+23]<=-2.5?13:s[B+23]<-.5?8:0);T=Math.min(T,s[B]-q),k=Math.min(k,s[B+1]-q),S=Math.max(S,s[B]+s[B+2]+q),D=Math.max(D,s[B+1]+s[B+3]+q);{const re=3*p+s[B+21]*y*(1+Math.abs(s[B+22]))+Math.max(s[B+23],0)+2;re>E&&(E=re)}}else{const q=s[B+21]===0&&s[B+22]===0&&s[B+23]<-.5?s[B+23]<=-2.5?13:8:0;T=Math.min(T,Math.max(s[B]-q,s[B+16])),k=Math.min(k,Math.max(s[B+1]-q,s[B+17])),S=Math.max(S,Math.min(s[B]+s[B+2]+q,s[B+18])),D=Math.max(D,Math.min(s[B+1]+s[B+3]+q,s[B+19]))}}let O=T,X=k,I=S,G=D;d&&([O,X,I,G]=P1(o,p,[O,X,I,G]));for(let L=t;L<r;){const M=L*P,B=Math.round(s[M+5]);if(B===8){let q=Math.round(s[M+12]);q<0&&(q=0),L+1+q>r&&(q=r-L-1),L+=1+q;continue}if((B===5||B===6)&&s[M+20]<0&&s[M+20]!==s[o+20])break;if((B===2||B===7||B===10||B===11||B===18)&&s[M+23]<0&&(!n||n[L]>=0)){let q,re,ce,me;B===2||B===7?[q,re,ce,me]=go(s,M):B===10?(q=s[M]+s[M+2]*.5,re=s[M+1]+s[M+3]*.5,ce=me=Math.max(-s[M+23]*.5,1)):(q=s[M]+s[M+2]*.5+s[M+6],re=s[M+1]+s[M+3]*.5+s[M+7],ce=me=Math.max(-s[M+23]*.5,1)),O=Math.min(O,q-ce),X=Math.min(X,re-me),I=Math.max(I,q+ce),G=Math.max(G,re+me)}L++}const Y=rn(),H=nn(),te=Math.max(0,Math.floor((O-E)*c)),de=Math.min(Y,Math.ceil((I+E)*c)),oe=Math.max(0,H-Math.ceil((G+E)*c)),le=Math.min(H,H-Math.floor((X-E)*c));if(de<=te||le<=oe||S<=T||D<=k)return null;if(i)return{px0:te,pb0:oe,w:de-te,h:le-oe,top:H};if(Ue&&(de<=Q[0]||Q[0]+Q[2]<=te||le<=Q[1]||Q[1]+Q[3]<=oe))return null;const Te=de-te,ie=le-oe,ue=(u||d)&&(s[o+4]!==0||[24,25,26,27,44,45,46,47].some(L=>s[o+L]>0));let pe=null;if(ue){pe=K1,pe.set([te/c,(H-oe)/c,1/c,-1/c],0),pe.set([s[o],s[o+1],s[o]+s[o+2],s[o+1]+s[o+3]],4),d&&(pe[4]=Math.min(pe[4],O),pe[5]=Math.min(pe[5],X),pe[6]=Math.max(pe[6],I),pe[7]=Math.max(pe[7],G));for(let L=0;L<4;L++)pe[8+L]=s[o+36+L],pe[12+L]=s[o+(s[o+24]>0||s[o+25]>0||s[o+26]>0||s[o+27]>0?60:16)+L],pe[16+L]=s[o+24+L],pe[20+L]=s[o+28+L],pe[24+L]=s[o+40+L],pe[28+L]=s[o+44+L],pe[32+L]=s[o+48+L]}const Ne=d?[s[o+52],s[o+53],s[o+54],s[o+55]]:null,ut=d?[s[o+56],s[o+57],s[o+58],s[o+59]]:null;let Fe=0,$e=0,dt=Te,A=ie;if(d){let L=Math.floor(T*c)-te-2,M=H-Math.ceil(D*c)-oe-2,B=Math.ceil(S*c)-te+2,q=H-Math.floor(k*c)-oe+2;L<0&&(L=0),M<0&&(M=0),B>Te&&(B=Te),q>ie&&(q=ie),B<=L&&(L=0,B=Te),q<=M&&(M=0,q=ie),Fe=L,$e=M,dt=B-L,A=q-M}let C=!1;if(l===6){const L=O-E,M=X-E,B=I+E,q=G+E;for(let re=0;re<K.holesN;re++){const ce=K.holes[re];if(ce>=e)break;if(K.kind[ce]!==9)continue;const me=ce*P,fe=Math.max(s[me],s[me+16]),Ie=Math.max(s[me+1],s[me+17]),rt=Math.min(s[me]+s[me+2],s[me+18]),ve=Math.min(s[me+1]+s[me+3],s[me+19]);if(fe<rt&&Ie<ve&&fe<B&&L<rt&&Ie<q&&M<ve){C=!0;break}}}return{px0:te,pb0:oe,w:Te,h:ie,top:H,k:m,contained:ue,progressive:d,dualScale:h,dualW:_,dualWsp:g,n:F,through:C,sg:v,sp:w,fade:Ne,fadex:ut,visX:Fe,visY:$e,visW:dt,visH:A,gb:[T-2,k-2,S+2,D+2],shape:U,rad:j,edge:pe}}function Q0(e,t){let r=Math.round(s[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function J0(e){return e===8||e===14||e===15}function Z0(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),n=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*n<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function fg(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||Z0(t,r)))for(let n=0;n<2;n++){const i=1-n;r[i]>t[i]||r[i+2]<t[i+2]||(r[n]<=t[n]&&t[n]<r[n+2]&&r[n+2]<t[n+2]&&(t[n]=r[n+2]),t[n]<r[n]&&r[n]<t[n+2]&&t[n+2]<=r[n+2]&&(t[n+2]=r[n]))}}function em(e,t,r,n,i=null,o=null,l=null){if(!e||!e.length||t<=0)return;const c=rn(),f=nn(),u=[],d=Ue;Ue=!1,dn.clear();const p=new Set;let _=t,h=0,g=0;for(;_>0&&Math.round(s[(_-1)*P+5])===12;)_--;for(let m=0;m<_;){const v=Math.round(s[m*P+5]),R=s[m*P+20]|0;if(v===12){m++;continue}if(J0(v)&&(g=0),v===8){m+=1+Q0(m,_);continue}if(v===14||v===15){v===14?h++:h&&h--,m++;continue}if(R>=0||R===g){m++;continue}const b=s[m*P+20];p.has(b)?dn.set(b,null):p.add(b);let y=m+1;for(;y<_&&(s[y*P+20]|0)===R&&Math.round(s[y*P+5])===v;)y++;g=R;const E=Hi(m,y,t,r,!0);if(E){i&&!h&&(v===5||v===6)&&i.set(m,{end:y,m:E});const T=[Math.max(0,E.px0-1),Math.max(0,E.pb0-1),Math.min(c,E.px0+E.w+1),Math.min(f,E.pb0+E.h+1)],k=n&&!h&&(v===5||v===6)&&!o?.some(S=>T[0]<S[2]&&T[2]>S[0]&&T[1]<S[3]&&T[3]>S[1]);u.push({start:m,end:y,box:T,probe:k,hit:!1})}m=y}for(const m of e)m[2]+=m[0],m[3]+=m[1];let w;do{w=!1;for(let m=0;m<2;m++){m===1&&fg(e);for(const v of e)for(const R of u){const b=R.box;if(!(v[0]>=b[2]||v[2]<=b[0]||v[1]>=b[3]||v[3]<=b[1])){if(R.probe){R.probe=!1;const y=Hi(R.start,R.end,t,r),E=tu(R.start,t,_,y,r)&&(l?l(y,n,R.start):fm(y,n,R.start));E&&(l?E.tex:E.bt)&&(Yi.has(E)||Yi.size<Er-dm-1)?(Yi.add(E),As.set(R.start,E),Ms(R.start,E),R.hit=!0):Ms(R.start,null)}R.hit||v[0]<=b[0]&&v[1]<=b[1]&&v[2]>=b[2]&&v[3]>=b[3]||m===0&&!Z0(v,b)||(v[0]=Math.min(v[0],b[0]),v[1]=Math.min(v[1],b[1]),v[2]=Math.max(v[2],b[2]),v[3]=Math.max(v[3],b[3]),w=!0)}}if(m===0&&w)break}for(let m=0;m<e.length;m++){const v=e[m];for(let R=m+1;R<e.length;){const b=e[R];Z0(v,b)?(v[0]=Math.min(v[0],b[0]),v[1]=Math.min(v[1],b[1]),v[2]=Math.max(v[2],b[2]),v[3]=Math.max(v[3],b[3]),e.splice(R,1),w=!0):R++}}}while(w);for(const m of e)m[2]-=m[0],m[3]-=m[1];Ue=d}function eu(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function tm(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ae[4]:e.dualScale&&e.sg<=t?vs(e.k):ae[e.k]}function ug(e,t,r,n){const[i,o]=eu(e),l=e.progressive?0:e.k,c=1<<l,f=Sn();for(let u=0;u<4;u++)ms[u]=e.gb[u];N0.set(e.shape),I0.set(e.rad),hs=e.n,_s=e.through?1:0,Je=t,bt[0]=f/c/r,bt[1]=-f/c/n,bt[2]=-e.px0/c/r,bt[3]=(e.top-e.pb0)/c/n,e.progressive?(et[0]=(e.visX+.5)/r,et[1]=(e.visY+.5)/n,et[2]=(e.visX+e.visW-.5)/r,et[3]=(e.visY+e.visH-.5)/n):(et[0]=.5/r,et[1]=.5/n,et[2]=(i[l]-.5)/r,et[3]=(o[l]-.5)/n)}function rm(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const i=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),c=.5+i,f=o+l,u=i/c,d=(2*o+3*l)/Math.max(f,1e-6),p=.5/(c+f);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=f*p,r[5]=c*p,r[6]=c*p,r[7]=f*p,r[17]=1}else{const i=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=i&&o<7;l+=2,o++){const c=Math.exp(l*l*n),f=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*c+(l+1)*f)/(c+f),r[o*2+1]=c+f}r[16]=o}}function dg(e){const t=e.w,r=e.h,n=e.k,i=e.contained,o=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Pe&&Z===0),l=!!(Ge&&he&&Ge===he.fb&&he.t&&n>=1&&!e.progressive&&!i);Yp(t,r),a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),l||(a.bindFramebuffer(a.READ_FRAMEBUFFER,Ge),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ae[0].fb),!Cd()&&typeof a.invalidateFramebuffer=="function"&&a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)),bs();const[c,f]=eu(e);if(e.dualScale){if(!Be(l?he:ae[0],c[0],f[0],ae[1],c[1],f[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const d=(e.dualWsp>0?e.dualWsp:14)*Sn()/8,p=.75*(1-1/64)/3+1/6,_=Math.sqrt(Math.max(d*d-p,0));if(n===1&&_>=gs&&o){if(!Be(ae[1],c[1],f[1],ae[3],c[3],f[3],8,0,0,0))return}else for(let b=2;b<=3;b++)if(!Be(ae[b-1],c[b-1],f[b-1],ae[b],c[b],f[b],1,0,0,0))return;if(_>.3){const b=vs(3);if(!Be(ae[3],c[3],f[3],b,c[3],f[3],6,_,1,0)||!Be(b,c[3],f[3],ae[3],c[3],f[3],6,_,0,1))return}const h=ds;h.fill(0);const g=1<<3-n,w=ae[3].w,m=ae[3].h;h[16]=(c[3]-.5)/w,h[17]=(f[3]-.5)/m,h[18]=1-e.dualW,h[19]=n>0?.277:0,h[20]=1/(g*w),h[21]=1/(g*m),h[22]=1/w,h[23]=1/m;const v=n>0?.55:.3,R=vs(n);if(e.sg>v){if(!Be(ae[n],c[n],f[n],R,c[n],f[n],2,e.sg,1,0))return;a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),Be(R,c[n],f[n],ae[n],c[n],f[n],5,e.sg,0,1,!1,h)}else a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),Be(ae[n],c[n],f[n],R,c[n],f[n],5,0,0,0,!1,h);bs();return}if(e.progressive){if(i){if(!Be(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))return;a.bindFramebuffer(a.READ_FRAMEBUFFER,ae[4].fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ae[0].fb),a.blitFramebuffer(0,0,t,r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)}let u=0;for(let _=1;_<=n;_++){const h=R0(e.sp,_,n),g=u+.75*(1<<2*_-2),w=Math.max(h*h-g,0),m=Math.sqrt(w)/(1<<_),v=c[_]*f[_]<=Gp,R=o&&m>.3&&(v?m<=O0:m<=G0),b=vs(_);if(R){if(!Be(ae[_-1],c[_-1],f[_-1],b,c[_],f[_],1,0,0,0)||(rm(m,!v,ds),!Be(b,c[_],f[_],ae[_],c[_],f[_],7,m,0,0,!1,ds)))return}else if(!Be(ae[_-1],c[_-1],f[_-1],ae[_],c[_],f[_],1,0,0,0)||m>.3&&(!Be(ae[_],c[_],f[_],b,c[_],f[_],2,m,1,0)||!Be(b,c[_],f[_],ae[_],c[_],f[_],2,m,0,1)))return;u=Math.max(g,h*h)}const d=Sn(),p=ds;p.fill(0),p[0]=e.px0/d,p[1]=(e.top-e.pb0)/d,p[2]=1/d,p[3]=-1/d;for(let _=0;_<4;_++)p[4+_]=e.fade[_],p[8+_]=e.fadex[_];p[12]=e.sp,p[13]=n;for(let _=0;_<4;_++){const h=1<<_,g=ae[_].w,w=ae[_].h;p[16+_*4+0]=1/(h*g),p[16+_*4+1]=1/(h*w),p[16+_*4+2]=(c[_]-.5)/g,p[16+_*4+3]=(f[_]-.5)/w}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ae[1].t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ae[2].t),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ae[3].t),a.enable(a.SCISSOR_TEST),a.scissor(e.visX,e.visY,e.visW,e.visH),Be(ae[0],t,r,ae[4],t,r,4,0,0,0,!1,p),a.disable(a.SCISSOR_TEST),bs();return}if(!(i&&!Be(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!i&&e.sg>.3&&(n>=3||e.sg>=gs)&&o){if(!Be(l?he:ae[0],c[0],f[0],ae[2],c[2],f[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let u=3;u<=n;u++)if(!Be(ae[u-1],c[u-1],f[u-1],ae[u],c[u],f[u],1,0,0,0))return}else for(let u=1;u<=n;u++){const d=u===1&&l;if(!Be(d?he:u===1&&i?ae[4]:ae[u-1],c[u-1],f[u-1],ae[u],c[u],f[u],1,0,0,0,!1,null,d?e.px0:0,d?e.pb0:0))return}if(e.sg>.3){const u=tm(e),d=i&&n===0?ae[0]:vs(n);if(!Be(u,c[n],f[n],d,c[n],f[n],2,e.sg,1,0))return;Be(d,c[n],f[n],u,c[n],f[n],2,e.sg,0,1)}}}function nm(e,t,r,n){const i=e*P,o=Math.round(s[i+5]),l=o===17?0:s[i+32];if(l!==0&&o===6&&(s[i+23]>0||s[t*P+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let c=o===2||o===14||o===15?Math.abs(s[i+7])*3+(o===2&&s[i+20]<=-2.5?14:2):1;const f=(o===0||o===5)&&s[i+21]===0&&s[i+22]===0&&s[i+23]<-.5;o===6?c=Math.max(s[i+23],s[t*P+23],0)+(s[i+23]<=-2.5?14:s[i+23]<-.5?9:2):f&&(c=s[i+23]<=-2.5?14:9),c+=1;const u=Math.min(s[i],s[i]+s[i+2])-c,d=Math.max(s[i],s[i]+s[i+2])+c,p=Math.min(s[i+1],s[i+1]+s[i+3])-c,_=Math.max(s[i+1],s[i+1]+s[i+3])+c;let h=u,g=d,w=p,m=_;if(l!==0){const v=Math.cos(l),R=Math.sin(l),b=s[i+33],y=s[i+34],E=u-b,T=d-b,k=p-y,S=_-y,D=b+v*E-R*k,F=y+R*E+v*k,U=b+v*T-R*k,j=y+R*T+v*k,K=b+v*E-R*S,W=y+R*E+v*S,O=b+v*T-R*S,X=y+R*T+v*S;h=Math.min(D,U,K,O)-1,g=Math.max(D,U,K,O)+1,w=Math.min(F,j,W,X)-1,m=Math.max(F,j,W,X)+1}if(o!==14&&o!==15&&(l===0||s[i+35]>.5)){const v=o===6&&(s[i+23]>0||s[t*P+23]>0)?t*P:i;if(s[v+16]>h&&(h=s[v+16]),s[v+17]>w&&(w=s[v+17]),s[v+18]<g&&(g=s[v+18]),s[v+19]<m&&(m=s[v+19]),(s[v+24]>0||s[v+25]>0||s[v+26]>0||s[v+27]>0)&&(s[v+60]-1>h&&(h=s[v+60]-1),s[v+61]-1>w&&(w=s[v+61]-1),s[v+62]+1<g&&(g=s[v+62]+1),s[v+63]+1<m&&(m=s[v+63]+1)),(s[v+44]>0||s[v+45]>0||s[v+46]>0||s[v+47]>0)&&(s[v+40]-1>h&&(h=s[v+40]-1),s[v+41]-1>w&&(w=s[v+41]-1),s[v+42]+1<g&&(g=s[v+42]+1),s[v+43]+1<m&&(m=s[v+43]+1)),g<=h||m<=w){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=h,r[n+1]=w,r[n+2]=g,r[n+3]=m}const Ts=new Float64Array(4);function am(e,t,r){return nm(e,t,Ts,0),Ts[2]>r[0]&&Ts[0]<r[2]&&Ts[3]>r[1]&&Ts[1]<r[3]}let In=0;const ke={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function pg(){ke.f32=null,ke.gen=-1,ke.n=-1,ke.sc=-1,ke.kind=new Int32Array(0),ke.box=new Float64Array(0),ke.wide=new Int32Array(0),ke.holes=new Int32Array(0),ke.tidAt.clear(),ke.ext.clear()}function Yo(e){if(ke.f32===s&&ke.gen===In&&ke.n===e)return ke;if(ke.kind.length<e){const c=Math.max(e,ke.kind.length+(ke.kind.length>>1),256);ke.kind=new Int32Array(c),ke.box=new Float64Array(c*4),ke.wide=new Int32Array(c),ke.holes=new Int32Array(c)}const t=ke.kind,r=ke.wide,n=ke.holes,i=ke.tidAt;i.clear(),ke.ext.clear(),ke.boxed=!1;let o=0,l=0;for(let c=0;c<e;c++){const f=c*P,u=s[f+20],d=Math.round(s[f+5]);if(t[c]=d,u<0){const p=i.get(u);p?p.push(c):i.set(u,[c])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&s[f+23]>0)&&(r[o++]=c),d===9&&(n[l++]=c)}return ke.wideN=o,ke.holesN=l,ke.f32=s,ke.gen=In,ke.n=e,ke}function Oc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&s[n*P+20]!==s[(n-1)*P+20]&&(r=n),nm(n,r,t,n*4);return e.boxed=!0,t}function Vi(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function im(e,t,r,n,i){(e.sc!==n||e.donorOf!==i)&&(e.ext.clear(),e.sc=n,e.donorOf=i);const o=e.ext.get(t);if(o!==void 0)return o;const c=e.tidAt.get(t)[0];let f=c+1;for(;f<r&&s[f*P+20]===t;){const p=e.kind[f];if(p===8||p===14||p===15)break;f++}const u=Hi(c,f,r,i,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function om(e){const t=s[e*P+20]|0,r=it();if(t>We){const n=ct.get(t-We);if(!n||!(r?n.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Z!==0){const i=ne[Z],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>Wr)return!0;if(t>0&&Math.round(s[e*P+5])!==9){const n=Ke.get(t);if(!n||!(r?n.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Z!==0){const i=ne[Z],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function tu(e,t,r,n,i=null){const o=Sn(),l=fa;l[0]=n.px0/o,l[1]=(n.top-(n.pb0+n.h))/o,l[2]=(n.px0+n.w)/o,l[3]=(n.top-n.pb0)/o;const c=Yo(t),f=Oc(c),u=c.kind,d=c.wide,p=[];let _=!1;for(let b=0;b<32;b++){let y=!1;const E=(b&1)===1;for(let T=E?0:c.wideN-1;E?T<c.wideN:T>=0;T+=E?1:-1){const k=d[T];if(k>=e||!Vi(f,k,l))continue;const S=k*P,D=s[S+20];if(D<0){if(p.indexOf(D)>=0)continue;if(p.length>=32)return!1;p.push(D);const F=im(c,D,t,o,i);F&&(F[0]<l[0]&&(l[0]=F[0],y=!0),F[1]<l[1]&&(l[1]=F[1],y=!0),F[2]>l[2]&&(l[2]=F[2],y=!0),F[3]>l[3]&&(l[3]=F[3],y=!0))}else if(u[k]===8){let F=Math.round(s[S+12]);F<0&&(F=0),k+1+F>e&&(F=e-k-1);for(let U=k+1;U<=k+F;U++){const j=u[U],K=U*P;if(j===7&&s[K+23]<0){const[W,O,X,I]=go(s,K);W-X<l[0]&&(l[0]=W-X,y=!0),O-I<l[1]&&(l[1]=O-I,y=!0),W+X>l[2]&&(l[2]=W+X,y=!0),O+I>l[3]&&(l[3]=O+I,y=!0)}else if(j===7||(j===10||j===11||j===18)&&s[K+23]>0){const W=s[K+23]+4;s[K+21]-W<l[0]&&(l[0]=s[K+21]-W,y=!0),s[K+22]-W<l[1]&&(l[1]=s[K+22]-W,y=!0),s[K+21]+W>l[2]&&(l[2]=s[K+21]+W,y=!0),s[K+22]+W>l[3]&&(l[3]=s[K+22]+W,y=!0)}}}else if(u[k]===7&&s[S+23]<0){const[F,U,j,K]=go(s,S);F-j<l[0]&&(l[0]=F-j,y=!0),U-K<l[1]&&(l[1]=U-K,y=!0),F+j>l[2]&&(l[2]=F+j,y=!0),U+K>l[3]&&(l[3]=U+K,y=!0)}else{const F=s[S+23]+4,U=s[S+21]-F,j=s[S+22]-F,K=s[S+21]+F,W=s[S+22]+F;U<l[0]&&(l[0]=U,y=!0),j<l[1]&&(l[1]=j,y=!0),K>l[2]&&(l[2]=K,y=!0),W>l[3]&&(l[3]=W,y=!0)}}if(!y){_=!0;break}}if(!_)return!1;Dr.length<e&&(Dr=new Int32Array(Math.max(e,Dr.length*2)));const h=t-r;let g=0,w=!1,m=0,v=0,R=0;for(let b=0;b<e;b++){const y=u[b];if(y===8){let T=Math.round(s[b*P+12]);if(T<0&&(T=0),b+1+T>e&&(T=e-b-1),w||Vi(f,b,l))for(let k=b;k<=b+T;k++){if(om(k))return!1;Dr[m++]=k,R+=P}b+=T;continue}y===14&&(g===0&&(w=Vi(f,b,l)),g++);const E=w||Vi(f,b,l);if(y===15&&g>0&&--g===0&&(w=!1),!!E){if(om(b))return!1;Dr[m++]=b,R+=P}}v=mg(v);for(let b=0;b<v;b+=2)R+=(ht[b+1]-ht[b])*P;return ua=R,da=m,Po=v,!0}function lm(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function mg(e){if(e<=2)return e;let t=!0;for(let i=2;i<e;i+=2)if(ht[i]<=ht[i-1]){t=!1;break}if(t)return e;const r=[];for(let i=0;i<e;i+=2)r.push([ht[i],ht[i+1]]);r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let n=0;for(const[i,o]of r)n>0&&i<=ht[n-1]?o>ht[n-1]&&(ht[n-1]=o):(ht[n++]=i,ht[n++]=o);return n}function sm(e,t,r,n){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const i=e.grab;if(!i||i.contained||t.contained||i.progressive||t.progressive||i.w!==t.w||i.h!==t.h||i.top!==t.top||i.visX!==t.visX||i.visY!==t.visY||i.visW!==t.visW||i.visH!==t.visH||i.k!==t.k||i.dualScale!==t.dualScale||i.dualW!==t.dualW||i.dualWsp!==t.dualWsp||i.n!==t.n||i.through!==t.through||i.sg!==t.sg||i.sp!==t.sp)return null;const o=r*P;if(e.gkind!==s[o+5]||e.gw!==s[o+2]||e.gh!==s[o+3])return null;const l=s[o]-e.gx,c=s[o+1]-e.gy;if(l===0&&c===0||!(n>0))return null;const f=l*n,u=-c*n,d=Math.round(f),p=Math.round(u);if(Math.abs(f-d)>1/256||Math.abs(u-p)>1/256||t.px0-i.px0!==d||t.pb0-i.pb0!==p)return null;const _=1e-4;if(Math.abs(t.gb[0]-(i.gb[0]+l))>_||Math.abs(t.gb[2]-(i.gb[2]+l))>_||Math.abs(t.gb[1]-(i.gb[1]+c))>_||Math.abs(t.gb[3]-(i.gb[3]+c))>_)return null;for(let h=0;h<t.n;h++){const g=h*4;if(Math.abs(t.shape[g]-(i.shape[g]+l))>_||Math.abs(t.shape[g+1]-(i.shape[g+1]+c))>_||t.shape[g+2]!==i.shape[g+2]||t.shape[g+3]!==i.shape[g+3])return null;for(let w=0;w<4;w++)if(t.rad[g+w]!==i.rad[g+w])return null}return[l,c]}function hg(e){const t=Math.round(s[e+5]);if(t===7)return!0;const r=s[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(s[e+21]===0&&s[e+22]===0&&r<-.5&&r>-2.5):!1}function _g(e,t,r,n,i){if(Math.round(s[e+5])!==0||!(s[e+2]>=0&&s[e+3]>=0&&s[e+6]<=0&&s[e+11]>=1)||s[e+4]!==0||s[e+20]!==0||s[e+21]!==0||s[e+22]!==0||s[e+23]!==0||s[e+32]!==0||s[e+36]!==0||s[e+37]!==0||s[e+38]!==0||s[e+39]!==0||s[e+53]!==0||s[e+55]!==0||s[e+57]!==0||s[e+59]!==0||s[e+24]<0||s[e+25]<0||s[e+26]<0||s[e+27]<0||s[e+44]<0||s[e+45]<0||s[e+46]<0||s[e+47]<0||s[e]>t||s[e+1]>r||s[e]+s[e+2]<n||s[e+1]+s[e+3]<i||s[e+16]>t||s[e+17]>r||s[e+18]<n||s[e+19]<i)return!1;if(s[e+60]!==0||s[e+61]!==0||s[e+62]!==0||s[e+63]!==0||s[e+24]>0||s[e+25]>0||s[e+26]>0||s[e+27]>0){const c=Math.max(s[e+24],s[e+25],s[e+26],s[e+27]),f=c>0?1.75*c+1:0;if(s[e+60]>t-f||s[e+61]>r-f||s[e+62]<n+f||s[e+63]<i+f)return!1}const l=Math.max(s[e+44],s[e+45],s[e+46],s[e+47]);if(l>0){const c=1.75*l+1;if(s[e+40]>t-c||s[e+41]>r-c||s[e+42]<n+c||s[e+43]<i+c)return!1}return!0}function ru(e,t,r,n,i,o,l,c,f,u,d,p){let h=0;if(i>=0)for(let w=0;w<4;w++){const m=s[e+i+w],v=t[r+i+w];if(m!==v)return!1;m<0&&(p=!0),m>h&&(h=m)}const g=h>0?1.75*h+1:0;for(let w=0;w<4;w++){const m=s[e+n+w],v=t[r+n+w],R=w&1?l:o;if(Math.abs(v)>=1e8){if(m!==v)return!1;continue}if(Math.abs(m-(v+R))<=1e-4)continue;if(p||m!==v)return!1;const b=w===0?c:w===1?f:w===2?u:d;if(w<2?!(m<=b-g):!(m>=b+g))return!1}return!0}function Gc(e,t,r,n,i,o){const l=Math.fround(n),c=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,f=Math.fround(c*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+c)*l),_=Math.fround(Math.fround(e[t+3]+c)*l),h=Math.max(0,Math.floor(u-f)),g=Math.max(0,Math.floor(d-f)),w=Math.min(i,Math.ceil(u+p)),m=Math.min(o,Math.ceil(d+_));return[h,g,w,m]}function cm(e,t,r,n,i,o,l,c,f,u){const p=Math.min(o.px0/c,l.px0/c,fa[0],fa[0]-n),_=Math.min((o.top-o.pb0-o.h)/c,(l.top-l.pb0-l.h)/c,fa[1],fa[1]-i),h=Math.max((o.px0+o.w)/c,(l.px0+l.w)/c,fa[2],fa[2]-n),g=Math.max((o.top-o.pb0)/c,(l.top-l.pb0)/c,fa[3],fa[3]-i),w=o.px0-l.px0,m=l.pb0-o.pb0;let v=0,R=0;for(let b=0;b<da;b++){const y=Dr[b]*P,E=s[y+20];if(t&&t[b]&&(!(E<0)||E===s[r*P+20]||dn.get(E)!==t[b]))return!1;let T=!0;for(let O=0;O<P;O++)if(!(O===20&&t&&t[b])&&e[R+O]!==s[y+O]){T=!1;break}const k=Math.round(s[y+5]);if(k===15&&v>0&&v--,T){if(v>0||!_g(y,p,_,h,g))return!1;R+=P;continue}if(k===17)return!1;if(k===14){const O=Gc(s,y,Math.abs(s[y+7]),c,f,u),X=Gc(e,R,Math.abs(e[R+7]),c,f,u);if(O[0]-X[0]!==w||O[2]-X[2]!==w||O[1]-X[1]!==m||O[3]-X[3]!==m)return!1}const D=s[y+32]!==0&&s[y+35]<=.5||v>0||k===14,F=hg(y),U=s[y+60]!==0||s[y+61]!==0||s[y+62]!==0||s[y+63]!==0,j=e[R+60]!==0||e[R+61]!==0||e[R+62]!==0||e[R+63]!==0,K=s[y+44]!==0||s[y+45]!==0||s[y+46]!==0||s[y+47]!==0,W=e[R+44]!==0||e[R+45]!==0||e[R+46]!==0||e[R+47]!==0;if(U!==j||K!==W)return!1;for(let O=0;O<P;O++){if(O===20&&t&&t[b])continue;const X=e[R+O],I=s[y+O];if(O===0){if(Math.abs(I-(X+n))>1e-4)return!1}else if(O===1){if(Math.abs(I-(X+i))>1e-4)return!1}else if(O===16){if(!ru(y,e,R,16,-1,n,i,p,_,h,g,D))return!1}else{if(O===17||O===18||O===19)continue;if(O===40)if(K){if(!ru(y,e,R,40,44,n,i,p,_,h,g,D))return!1}else for(let G=0;G<4;G++){const Y=G&1?i:n;if(s[y+40+G]!==e[R+40+G]&&Math.abs(s[y+40+G]-(e[R+40+G]+Y))>1e-4)return!1}else{if(O===41||O===42||O===43)continue;if(O===60){if(U&&!ru(y,e,R,60,24,n,i,p,_,h,g,D))return!1}else{if(O===61||O===62||O===63)continue;if(O===33||O===34){const G=O===33?n:i;if(s[y+32]!==0){if(Math.abs(I-(X+G))>1e-4)return!1}else if(I!==X&&Math.abs(I-(X+G))>1e-4)return!1}else if(O===52||O===54||O===56||O===58){const G=O===56||O===58?n:i;if(s[y+O+1]!==0||e[R+O+1]!==0){if(Math.abs(I-(X+G))>1e-4)return!1}else if(I!==X)return!1}else if(F&&O===21){if(Math.abs(I-(X+n))>1e-4)return!1}else if(F&&O===22){if(Math.abs(I-(X+i))>1e-4)return!1}else if(I!==X)return!1}}}}k===14&&v++,R+=P}for(let b=0;b<Po;b+=2){const y=ht[b]*P,E=ht[b+1]*P;for(let T=y;T<E;T++)if(e[R++]!==s[T])return!1}return!0}function fm(e,t,r){for(let n=0;n<Er;n++){const i=mt[n];if(!i.valid||i.underN!==ua||i.picked!==da)continue;let o=!0;for(let l=0;l<6;l++)if(i.key[l]!==t[l]){o=!1;break}if(!(!o||!lm(i.grab,e))&&um(i.under,i.refs,r))return i}for(let n=0;n<Er;n++){const i=mt[n];if(!i.valid||i.underN!==ua||i.picked!==da)continue;let o=!0;for(let c=0;c<6;c++)if(i.key[c]!==t[c]){o=!1;break}if(!o)continue;const l=sm(i,e,r,t[2]);if(l&&cm(i.under,i.refs,r,l[0],l[1],e,i.grab,t[2],t[0],t[1]))return i}return null}function um(e,t,r){let n=0;for(let i=0;i<da;i++){const o=Dr[i]*P,l=s[o+20];if(t&&t[i]){if(!(l<0)||l===s[r*P+20]||dn.get(l)!==t[i])return!1;for(let c=0;c<P;c++)if(c!==20&&e[n+c]!==s[o+c])return!1}else for(let c=0;c<P;c++)if(e[n+c]!==s[o+c])return!1;n+=P}for(let i=0;i<Po;i+=2){const o=ht[i]*P,l=ht[i+1]*P;for(let c=o;c<l;c++)if(e[n++]!==s[c])return!1}return!0}const dm=16;let ui=new Int32Array(0);const Rs=new Set,zc=new Set,Yi=new Set,As=new Map,jo=new Map;function nu(e,t){return e.px0+e.w+t<=Q[0]||e.px0>=Q[0]+Q[2]+t||e.pb0+e.h+t<=Q[1]||e.pb0>=Q[1]+Q[3]+t}let qc=0,$o=!1,Xc=-1;function au(e,t,r,n){if(Rs.clear(),qc=0,e<=0)return 0;ui.length<e&&(ui=new Int32Array(e)),ui.fill(0,0,e);const i=new Map;let o=!1;for(let _=0;_<e;){const h=_*P,g=Math.round(s[h+5]);if(g===8){let m=Math.round(s[h+12]);m<0&&(m=0),_+1+m>e&&(m=e-_-1),_+=1+m;continue}const w=s[h+20]|0;w<0&&(i.set(w,(i.get(w)||0)+1),g===5&&s[h+22]<-.5&&(o=!0)),_++}if(!o)return 0;const l=[];let c=-1,f=0,u=0,d=0;const p=1/(n>0?n:1);for(let _=0;_<e;){const h=_*P,g=Math.round(s[h+5]);if(g===8){let m=Math.round(s[h+12]);m<0&&(m=0),_+1+m>e&&(m=e-_-1),_+=1+m;continue}const w=s[h+20]|0;if(w<0&&g===5&&s[h+22]<-.5&&l.length<dm&&s[h+11]<=.001&&s[h+15]>=.999&&Math.abs(s[h+6]-1)<=.001&&s[h+12]===0&&s[h+13]===0&&s[h+14]===0&&s[h+32]===0&&s[h+24]===0&&s[h+25]===0&&s[h+26]===0&&s[h+27]===0&&s[h+44]===0&&s[h+45]===0&&s[h+46]===0&&s[h+47]===0&&s[h+4]===0&&s[h+36]===0&&s[h+37]===0&&s[h+38]===0&&s[h+39]===0){const m=Math.max(s[h],s[h+16]),v=Math.max(s[h+1],s[h+17]),R=Math.min(s[h]+s[h+2],s[h+18]),b=Math.min(s[h+1]+s[h+3],s[h+19]);R>m&&b>v&&i.get(w)===1&&(l.push({idx:_,tid:w,vx0:m,vy0:v,vx1:R,vy1:b}),Rs.add(w))}if((g===5||g===6)&&w<0){let m=0;if(g===6){const v=s[h+7]<0?0:Math.abs(s[h+7]),b=s[h+7]>=-.001&&s[h+7]<=.1&&s[h+11]<.12&&s[h+11]>.01&&v<.1?1.2:v,y=Math.abs(s[h+7])<.01&&s[h+11]>.005&&s[h+11]<.31?2.2:1;m=3*b+s[h+21]*y*(1+Math.abs(s[h+22]))+Math.max(s[h+23],0)+2}w!==u?(c=_,f=g,u=w,d=m):g===6&&m>d&&(d=m)}else if((g===2||g===7||g===10||g===11||g===18)&&s[h+23]<0&&s[h+32]===0&&f===6&&l.length>0){const m=Math.max(s[h],0),v=Math.max(s[h+1],0),R=Math.min(s[h]+s[h+2],t),b=Math.min(s[h+1]+s[h+3],r);if(R>m&&b>v){let y,E,T,k;g===2||g===7?[y,E,T,k]=go(s,h):g===10?(y=s[h]+s[h+2]*.5,E=s[h+1]+s[h+3]*.5,T=k=Math.max(-s[h+23]*.5,1)):(y=s[h]+s[h+2]*.5+s[h+6],E=s[h+1]+s[h+3]*.5+s[h+7],T=k=Math.max(-s[h+23]*.5,1));const S=[Math.max(y-.76*T-p,0),Math.max(E-.6*k-p,0),Math.min(y+.76*T+p,t),Math.min(E+.6*k+p,r)];if(S[2]>S[0]&&S[3]>S[1]){const D=Math.min(m,S[0]),F=Math.min(v,S[1]),U=Math.max(R,S[2]),j=Math.max(b,S[3]),K=[S[0]-d,S[1]-d,S[2]+d,S[3]+d];for(let W=l.length-1;W>=0;W--){const O=l[W];if(!(O.idx>=c)&&O.vx0<=D&&O.vy0<=F&&O.vx1>=U&&O.vy1>=j){let X=!1,I=O.idx+1,G=0,Y=!1;for(let H=O.idx+1;H<c;){const te=H*P,de=Math.round(s[te+5]);if(de===12){Y=!1,H++;continue}if(de===8){let le=Math.round(s[te+12]);if(le<0&&(le=0),H+1+le>e&&(le=e-H-1),s[te+32]!==0){X=!0;break}const Te=Math.max(s[te+7],0)*3+Math.max(s[te+14],0)+4;let ie=s[te],ue=s[te+1],pe=s[te]+s[te+2],Ne=s[te+1]+s[te+3];for(let ut=H+1;ut<H+1+le;ut++){const Fe=ut*P;Math.round(s[Fe+5])===12||s[Fe+2]<=0||s[Fe+3]<=0||(s[Fe]<ie&&(ie=s[Fe]),s[Fe+1]<ue&&(ue=s[Fe+1]),s[Fe]+s[Fe+2]>pe&&(pe=s[Fe]+s[Fe+2]),s[Fe+1]+s[Fe+3]>Ne&&(Ne=s[Fe+1]+s[Fe+3]))}if(pe+Te>K[0]&&ie-Te<K[2]&&Ne+Te>K[1]&&ue-Te<K[3]){X=!0;break}Y=!1,H+=1+le;continue}if(de===9){if(am(H,H,K)){X=!0;break}Y=!1,H++;continue}const oe=s[te+20];if(oe<0?(!Y||oe!==G)&&(I=H,G=oe,Y=!0):(I=H,Y=!1),am(H,I,K)){X=!0;break}H++}X||(ui[_]=O.tid,qc++);break}}}}}_++}return qc}function gg(e,t){const r=tm(e);let n=-1,i=-1,o=-1,l=-1,c=-1,f=-1;for(let p=0;p<Er;p++){if(zc.has(p)||Yi.has(mt[p]))continue;const _=mt[p];if((f<0||_.used<mt[f].used)&&(f=p),_.used>t)continue;const h=_.bt!==null,g=h&&_.bw===r.w&&_.bh===r.h&&_.bf===r.format;_.valid?g&&(o<0||_.used<mt[o].used)&&(o=p):g?n<0&&(n=p):h?l<0&&(l=p):i<0&&(i=p),(c<0||_.used<mt[c].used)&&(c=p)}const u=n>=0?n:i>=0?i:o>=0?o:l>=0?l:c>=0?c:f,d=mt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,_=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=_}else{d.bt&&(a.deleteFramebuffer(d.bfb),a.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=fn(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function xg(e,t){t.used=++Lo,t.lastFrame=ps+1,ug(e,t.bt,t.bw,t.bh)}const dn=new Map;function Ms(e,t){const r=s[e*P+20],n=t&&t.valid?t.key:null;dn.has(r)?dn.get(r)!==n&&dn.set(r,null):dn.set(r,n)}function vg(e,t,r,n){(!e.under||e.under.length<ua||e.under.length>Math.max(ua*4,P*64))&&(e.under=new Float32Array(Math.max(ua,P)));const i=e.under;let o=null,l=0;for(let f=0;f<da;f++){const u=Dr[f]*P,d=s[u+20];if(d<0){const p=dn.get(d);if(!p||d===s[n*P+20])return;(o??=[])[f]=p}for(let p=0;p<P;p++)i[l+p]=s[u+p];l+=P}for(let f=0;f<Po;f+=2){const u=ht[f]*P,d=ht[f+1]*P;i.set(s.subarray(u,d),l),l+=d-u}e.underN=ua,e.picked=da,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const c=n*P;e.gx=s[c],e.gy=s[c+1],e.gw=s[c+2],e.gh=s[c+3],e.gkind=s[c+5],e.key=r,e.refs=o,e.valid=!0}function bg(e,t,r,n,i,o,l,c,f=null){Xc=-1;const u=Hi(e,t,r,f);if(!u)return Ms(e,null),!1;const d=[rn(),nn(),Sn(),i,o,l];let p=Ge===he?.fb?As.get(e):null,_=p||tu(e,r,n,u,f);!p&&_&&(p=fm(u,d,e));let h=!1;if(!p){h=!0,dg(u),p=gg(u,c);const R=!Ue||u.px0>=Q[0]&&u.px0+u.w<=Q[0]+Q[2]&&u.pb0>=Q[1]&&u.pb0+u.h<=Q[1]+Q[3];_&&!Vt&&R&&(vg(p,u,d,e),p.valid||(_=!1))}Ms(e,p),Xc=mt.indexOf(p),xg(u,p);const g=h&&(_||!Io),w=Wp(e,r,u,g,Je,Uo,Lr,h&&!g,p.valid?p.key:null),m=w.length>0;m&&tg(w,Uo);const v=$1(e,t,r,g,Uo,Lr,f);return X0(),h||m||v?Bn():(a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Je||be),Et++),!0}function Bn(){a.bindFramebuffer(a.FRAMEBUFFER,Ge);const e=kc();a.viewport(0,0-e,rn(),nn()),Ue?(a.enable(a.SCISSOR_TEST),a.scissor(Q[0],Q[1]-e,Q[2],Q[3])):a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),a.bindVertexArray(Jn),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,$r||be),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,Zt),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Je||be),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,ma[Xi]||be),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,J.tex[J.cur]||be),Et++,nt=null}const Qo=4096,pm=16384,mm=2,wg=8,hm=140,va=new Int32Array(hm*5),Bt=new Int32Array(hm*5),Nr={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Ir={x0:0,y0:0,x1:0,y1:0},wt=new Float32Array(4),On=[0,0],Br=new Int32Array(11),Or=new Int32Array(11),Gr=new Int32Array(11),zr=new Int32Array(11);function _m(e,t,r,n){const i=e.x0+r,o=e.y0+r,l=e.x1-r,c=e.y1-r;if(t<o||t>c||l<=i)return!1;const f=t<(e.y0+e.y1)*.5,u=f?e.r0:e.r3,d=f?e.r1:e.r2,p=f?t-o:c-t;let _=0,h=0;const g=u-r;if(g>0&&p<g){const R=g-p;_=g-Math.sqrt(Math.max(g*g-R*R,0))}const w=d-r;if(w>0&&p<w){const R=w-p;h=w-Math.sqrt(Math.max(w*w-R*R,0))}const m=i+_,v=l-h;return On[n]=m,On[n+1]=v,m<v}function yg(e,t,r,n){const i=_m(e,t,n,0),o=On[0],l=On[1],c=_m(e,r,n,0),f=On[0],u=On[1],d=Math.max(o,f),p=Math.min(l,u);return On[0]=d,On[1]=p,i&&c&&d<p}function iu(e,t,r,n,i){const o=s[e+2]*.5,l=s[e+3]*.5,c=Math.min(o,l);if(c<=r)return!1;for(let u=0;u<4;u++){const d=s[e+36+u];if(d<0){wt[u]=Math.min(-d,c)*n;continue}const p=Math.min(d,c);if(p<=0){wt[u]=0;continue}if(c-p<.25*p)return!1;wt[u]=Math.min(p*1.25,c)*n}const f=r*n;return i.x0=s[e]*n+f,i.y0=(s[e+1]-t)*n+f,i.x1=(s[e]+s[e+2])*n-f,i.y1=(s[e+1]-t+s[e+3])*n-f,i.r0=Math.max(wt[0]-f,0),i.r1=Math.max(wt[1]-f,0),i.r2=Math.max(wt[2]-f,0),i.r3=Math.max(wt[3]-f,0),i.x0<i.x1&&i.y0<i.y1}function Eg(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&s[e+r]!==s[t+r])return!1;return!0}function gm(e,t,r,n,i,o,l){const c=t===2?s[e+7]*3+2:1;let f=Math.floor((s[e]-c)*r),u=Math.floor((s[e+1]-c)*r),d=Math.ceil((s[e]+s[e+2]+c)*r),p=Math.ceil((s[e+1]+s[e+3]+c)*r);s[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(s[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(s[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(s[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(s[e+19]*r,1e8))),(s[e+24]>0||s[e+25]>0||s[e+26]>0||s[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(s[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(s[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(s[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(s[e+63]*r,1e8))+1))),Ir.x0=Math.max(f,n),Ir.y0=Math.max(u,i),Ir.x1=Math.min(d,o),Ir.y1=Math.min(p,l)}function Tg(e,t,r,n,i,o,l,c){for(let G=0;G<4;G++)if(s[e+24+G]>0||s[e+44+G]!==0)return-1;if(s[e+53]!==0||s[e+55]!==0||s[e+57]!==0||s[e+59]!==0||s[e+35]>.5)return-1;gm(e,0,t,r,n,i,o);const f=s[e+2]*.5,u=s[e+3]*.5,d=Math.min(f,u);for(let G=0;G<4;G++){const Y=s[e+36+G];if(Y<0){wt[G]=Math.min(-Y,d)*t;continue}const H=Math.min(Y,d);if(H<=0){wt[G]=0;continue}if(d-H<.25*H)return-1;wt[G]=Math.min(H*1.25,d)*t}const p=mm,_=s[e]*t,h=s[e+1]*t,g=(s[e]+s[e+2])*t,w=(s[e+1]+s[e+3])*t,m=Math.max(Math.ceil(s[e+16]*t)+1,r),v=Math.max(Math.ceil(s[e+17]*t)+1,n),R=Math.min(Math.floor(s[e+18]*t)-1,i),b=Math.min(Math.floor(s[e+19]*t)-1,o),y=Ir.x0,E=Ir.x1,T=Ir.y0,k=Ir.y1;let S=Math.ceil(_+p),D=Math.floor(g-p),F=Math.ceil(h+p),U=Math.floor(w-p);if(S<m&&(S=m),D>R&&(D=R),F<v&&(F=v),U>b&&(U=b),S<y||F<T||D>E||U>k||S>=D||F>=U)return-1;let j=Math.ceil(_+Math.max(wt[0],wt[3])),K=Math.floor(g-Math.max(wt[1],wt[2])),W=Math.ceil(h+Math.max(wt[0],wt[1])),O=Math.floor(w-Math.max(wt[3],wt[2]));if(j<S&&(j=S),K>D&&(K=D),W<F&&(W=F),O>U&&(O=U),j>K){const G=(j+K)/2|0;j=K=G<S?S:G>D?D:G}if(W>O){const G=(W+O)/2|0;W=O=G<F?F:G>U?U:G}Br[0]=j,Or[0]=F,Gr[0]=K,zr[0]=W,Br[1]=S,Or[1]=W,Gr[1]=D,zr[1]=O,Br[2]=j,Or[2]=O,Gr[2]=K,zr[2]=U,Br[3]=y,Or[3]=T,Gr[3]=E,zr[3]=F,Br[4]=y,Or[4]=F,Gr[4]=j,zr[4]=W,Br[5]=K,Or[5]=F,Gr[5]=E,zr[5]=W,Br[6]=y,Or[6]=W,Gr[6]=S,zr[6]=O,Br[7]=D,Or[7]=W,Gr[7]=E,zr[7]=O,Br[8]=y,Or[8]=O,Gr[8]=j,zr[8]=U,Br[9]=K,Or[9]=O,Gr[9]=E,zr[9]=U,Br[10]=y,Or[10]=U,Gr[10]=E,zr[10]=k;let X=0,I=0;for(let G=0;G<11;G++){const Y=Br[G],H=Or[G],te=Gr[G],de=zr[G];if(te<=Y||de<=H)continue;const oe=I*5;l[oe]=Y,l[oe+1]=H,l[oe+2]=te,l[oe+3]=de,l[oe+4]=G<3?1:0,G<3&&(X+=(te-Y)*(de-H)),I++}return X<c||X<I*pm?-1:I}function Rg(e){const t=Math.round(s[e*P+5]);return t===0||t===2}let Wc=!0,ks=!0;function xm(e,t,r,n,i,o,l,c,f){if(!Wc)return-1;const u=e*P,d=Math.round(s[u+5]);if(s[u+32]!==0||s[u+20]!==0||s[u+23]<0)return-1;if(d===2){if(s[u+12]<-.5)return-1;if(s[u+12]>.5){if(!iu(u,s[u+13],0,r,Nr))return-1}else{if(e+1>=t)return-1;const Y=u+P;if(Math.round(s[Y+5])!==0||s[Y+20]!==0||s[Y+11]!==1||s[Y+22]>0||s[Y+6]>0&&s[Y+15]!==1||!Eg(u,Y))return-1;for(let H=0;H<4;H++)if(s[Y+24+H]>0||s[Y+44+H]>0)return-1;if(s[Y+53]!==0||s[Y+55]!==0||s[Y+57]!==0||s[Y+59]!==0||!iu(Y,0,0,r,Nr))return-1}}else if(d===0){if(s[u+22]>0)return-1;if(s[u+11]>0&&s[u+6]<=0)return Math.abs(s[u+2])*Math.abs(s[u+3])*r*r<pm?-1:Tg(u,r,n,i,o,l,c,f);if(s[u+11]!==0||s[u+6]<=0||!iu(u,0,s[u+6],r,Nr))return-1}else return-1;gm(u,d,r,n,i,o,l);const p=Ir.x0,_=Ir.y0,h=Ir.x1,g=Ir.y1,w=h>p&&g>_?(h-p)*(g-_):0;if(w<=Qo)return-1;const m=mm,v=_,R=g;let b=Math.ceil(Nr.y0+m),y=Math.floor(Nr.y1-m);const E=Math.max(Nr.r0,Nr.r1),T=Math.max(Nr.r2,Nr.r3),k=Math.max(p,Math.ceil(Nr.x0+m)),S=Math.max(_,b),D=Math.min(h,Math.floor(Nr.x1-m)),F=Math.min(g,y);if((D>k&&F>S?(D-k)*(F-S):0)<=2*Qo)return-1;let j=b+Math.ceil(E),K=y-Math.ceil(T);j>K&&(j=K=(j+K)/2|0);const W=Y=>Y<v?v:Y>R?R:Y;b=W(b),y=W(y),j=W(j),K=W(K);let O=w+Qo,X=-1,I=-1;const G=Math.max(j-b,y-K);for(let Y=1;Y<=32&&(Y===1||(G/Y|0)>=wg);Y*=2){let H=0,te=0;for(let de=0;de<2*Y+3;de++){let oe,le;if(b>=y){if(de>0)break;oe=v,le=R}else if(de===0)oe=v,le=b;else if(de<=Y)oe=b+((j-b)*(de-1)/Y|0),le=b+((j-b)*de/Y|0);else if(de===Y+1)oe=j,le=K;else if(de<=2*Y+1){const ue=de-Y-2;oe=K+((y-K)*ue/Y|0),le=K+((y-K)*(ue+1)/Y|0)}else oe=y,le=R;if(oe>=le)continue;let Te=0,ie=0;if(oe>=b&&le<=y&&yg(Nr,oe,le,m)&&(Te=Math.max(p,Math.ceil(On[0])),ie=Math.min(h,Math.floor(On[1]))),Te>=ie){if(h>p){const ue=H*5;Bt[ue]=p,Bt[ue+1]=oe,Bt[ue+2]=h,Bt[ue+3]=le,Bt[ue+4]=0,H++,te+=(h-p)*(le-oe)+Qo}}else{if(Te>p){const ue=H*5;Bt[ue]=p,Bt[ue+1]=oe,Bt[ue+2]=Te,Bt[ue+3]=le,Bt[ue+4]=0,H++,te+=(Te-p)*(le-oe)+Qo}if(h>ie){const ue=H*5;Bt[ue]=ie,Bt[ue+1]=oe,Bt[ue+2]=h,Bt[ue+3]=le,Bt[ue+4]=0,H++,te+=(h-ie)*(le-oe)+Qo}}}if(te<O&&(O=te,I=H,c.set(Bt.subarray(0,H*5),0)),X>=0&&te>=X)break;X=te}return I}function ba(e,t){Np(e),a.drawArraysInstanced(a.TRIANGLES,0,6,t)}function Ss(e){if(!ks)return!1;const t=e*P;return Math.round(s[t+5])===0&&s[t+6]<=0&&s[t+20]===0&&s[t+21]===0&&s[t+22]===0&&s[t+23]===0&&s[t+24]<=0&&s[t+25]<=0&&s[t+26]<=0&&s[t+27]<=0&&s[t+32]===0&&s[t+4]>=0&&s[t+36]===0&&s[t+37]===0&&s[t+38]===0&&s[t+39]===0&&s[t+44]===0&&s[t+45]===0&&s[t+46]===0&&s[t+47]===0&&s[t+53]===0&&s[t+55]===0&&s[t+57]===0&&s[t+59]===0}function ou(e,t,r,n,i,o){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(s[l+5])===0&&s[l+2]>0&&s[l+3]>0&&s[l+4]===0&&s[l+6]<=0&&s[l+20]===0&&s[l+21]===0&&s[l+22]===0&&s[l+23]===0&&s[l+24]<=0&&s[l+25]<=0&&s[l+26]<=0&&s[l+27]<=0&&s[l+32]===0&&s[l+36]===0&&s[l+37]===0&&s[l+38]===0&&s[l+39]===0&&s[l+44]===0&&s[l+45]===0&&s[l+46]===0&&s[l+47]===0&&s[l+53]===0&&s[l+55]===0&&s[l+57]===0&&s[l+59]===0&&s[l]<=0&&s[l+1]<=0&&s[l]+s[l+2]>=t&&s[l+1]+s[l+3]>=r&&s[l+16]<=0&&s[l+17]<=0&&s[l+18]>=t&&s[l+19]>=r&&Math.abs(s[l+11]-1)<=1e-6&&Math.abs(s[l+8]-n)<=1e-6&&Math.abs(s[l+9]-i)<=1e-6&&Math.abs(s[l+10]-o)<=1e-6}function Ag(e,t,r){const n=rn(),i=nn(),o=Sn(),l=kc(),c=Ue?Q[0]:0,f=Ue?i-(Q[1]+Q[3]):0,u=Ue?Q[0]+Q[2]:n,d=Ue?i-Q[1]:i,p=Pe&&Z===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let _=e;for(let h=e;h<t;h++){if(!Rg(h))continue;if(p){const R=h*P;if(Math.round(s[R+5])===0&&s[R+11]>0&&s[R+6]<=0&&(s[R+2]*s[R+3]*o*o<p||s[R+36]===0&&s[R+37]===0&&s[R+38]===0&&s[R+39]===0||s[R+22]!==0||s[R+23]!==0))continue}const g=xm(h,r,o,c,f,u,d,va,p);if(g<0)continue;h>_&&ba(_,h-_),a.enable(a.SCISSOR_TEST);let w=!1;const m=n/o,v=i/o;for(let R=0;R<g;R++){const b=R*5,y=!!(va[b+4]&&up());(R===0||y!==w)&&(Ht(y?Wa:nt),y&&(ws!==m||ys!==v)&&(a.uniform2f(ql,m,v),ws=m,ys=v),w=y),a.scissor(va[b],i-va[b+3]-l,va[b+2]-va[b],va[b+3]-va[b+1]),ba(h,1)}w&&Ht(nt),Ue?a.scissor(Q[0],Q[1]-l,Q[2],Q[3]):a.disable(a.SCISSOR_TEST),_=h+1}t>_&&ba(_,t-_)}const We=12582912,vm=1048576,bm=1572863,ct=new Map;let ji=new Float32Array(P*256);const pn=new Map;let Ds=null,Jo=null;const lu=new Float32Array(64),su=new Float32Array(4);function $i(e){return e>We?ct.get(e-We):e>hf?xe.get(e-hf):e>Wr?Ot.get(e-Wr):e?Ke.get(e):null}function wm(e,t){for(let r=0;r<t;r++){const n=r*P,i=Math.round(e[n+5]);(e[n+20]|0)>We&&(i===4||i===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}x.layerSupported=()=>ee==="webgpu"?it()?1:0:Hr()?1:0,x.layerRender=(e,t,r,n,i,o)=>{rh(i,o)&&(i=_n,o=Xr);const l=Ur;return Ae(0,()=>{const c=Ur,f=l!==c;f&&(Ur=l,it()||Et++);try{if(it())return Cv(e,t,r,n,i,o);if(!a||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=ct.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&a.deleteFramebuffer(u.fb),u.tex&&a.deleteTexture(u.tex));const k=a.createTexture();a.bindTexture(a.TEXTURE_2D,k),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const S=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,S),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,k,0),!k||!S||a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return S&&a.deleteFramebuffer(S),k&&a.deleteTexture(k),ct.delete(e),a.bindFramebuffer(a.FRAMEBUFFER,null),0;u={tex:k,fb:S,w:t,h:r,isF16:!1},ct.set(e,u)}const d=o*P;if(ji.length<d+P&&(ji=new Float32Array(d*2+P)),d>0){if(typeof i.subarray=="function")ji.set(i.subarray(0,d),0);else for(let k=0;k<d;k++)ji[k]=i[k];wm(ji,o)}ji.fill(0,d,d+P),In++;const p=s,_=Ge,h=Rr,g=Ar,w=kn,m=Ue,v=Q[0],R=Q[1],b=Q[2],y=Q[3],E=Vt,T=or;try{s=ji,Ge=u.fb;const k=T>=0&&e>=vm&&e<=bm&&Math.abs(n-w)<.001&&t===h&&r===g;or=k?0:-1,k&&q0(o,Lr),Dt=-1,pf(o),mf(o,0,0,0,!1,0,t,r,n)}finally{Pe?.turn?.pend.done&&!Pe.fence&&Kt(Pe),s=p,tn=-1,$a=0,Ge=_,or=T,Dt=-1,Rr=h,Ar=g,kn=w,Ue=m,Q[0]=v,Q[1]=R,Q[2]=b,Q[3]=y,Vt=E,Et++,a.bindFramebuffer(a.FRAMEBUFFER,null)}return Ti(We+e),Wo(We+e),_t=!1,1}finally{f&&(Ur=c,it()||Et++)}})||0},x.layerDestroy=e=>{Ae(0,()=>{const t=ct.get(e);t&&(ct.delete(e),t.wgpuTex&&Zs(t.wgpuTex),a&&(t.fb&&a.deleteFramebuffer(t.fb),t.tex&&a.deleteTexture(t.tex)),Ti(We+e),Wo(We+e),_t=!1,$0(!0))})},x.layerReadRgba=(e,t)=>Ae(0,()=>{if(ee==="webgpu"||!a||(e|0)<=0||!t||!t.byteLength)return 0;const r=ct.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,i=r.h|0,o=n*4,l=o*i;if(l<=0||t.byteLength<l)return 0;const c=a.getParameter(a.READ_FRAMEBUFFER_BINDING),f=a.getParameter(a.PACK_ALIGNMENT);try{if(Aa(a),a.bindFramebuffer(a.READ_FRAMEBUFFER,r.fb),a.getError()!==a.NO_ERROR)return 0;if(a.pixelStorei(a.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.FLOAT,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o,_=d*o;for(let h=0;h<o;h++){const g=u[p+h];t[_+h]=g>0?g>=1?255:Math.round(g*255):0}}}else{const u=new Uint8Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.UNSIGNED_BYTE,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{a.pixelStorei(a.PACK_ALIGNMENT,f||4),a.bindFramebuffer(a.READ_FRAMEBUFFER,c)}})||0,x.layerUploadRgba=(e,t,r,n)=>Ae(0,()=>{if(ee==="webgpu")return Ee&&Ee.backend&&Ee.backend.layerUploadRgba&&Ee.backend.layerUploadRgba(e|0,t|0,r|0,n)?1:0;const i=t|0,o=r|0;if(!a||(e|0)<=0||i<=0||o<=0||i>16384||o>16384||!n)return 0;const l=i*4,c=l*o;if(n.byteLength<c)return 0;let f=ct.get(e|0);if(f&&f.isF16)return 0;const u=!!(f&&f.tex&&f.fb&&f.w===i&&f.h===o);if(!u){const D=a.getParameter(a.MAX_TEXTURE_SIZE)|0;if(D<=0||i>D||o>D)return 0}const d=new Uint8Array(c);for(let D=0;D<o;D++){const F=(o-1-D)*l;d.set(n.subarray(F,F+l),D*l)}const p=a.getParameter(a.ACTIVE_TEXTURE),_=a.getParameter(a.DRAW_FRAMEBUFFER_BINDING),h=a.getParameter(a.PIXEL_UNPACK_BUFFER_BINDING),g=a.getParameter(a.UNPACK_ALIGNMENT),w=a.getParameter(a.UNPACK_FLIP_Y_WEBGL),m=a.getParameter(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=a.getParameter(a.UNPACK_ROW_LENGTH),R=a.getParameter(a.UNPACK_SKIP_ROWS),b=a.getParameter(a.UNPACK_SKIP_PIXELS);a.activeTexture(a.TEXTURE0);const y=a.getParameter(a.TEXTURE_BINDING_2D);let E=!0,T=null,k=null;try{if(!u)for(;a.getError()!==a.NO_ERROR;);if(a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),u?(a.bindTexture(a.TEXTURE_2D,f.tex),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),f.mipmaps&&a.generateMipmap(a.TEXTURE_2D)):(T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,i,o),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),k=a.createFramebuffer(),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,k),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0),E=!!T&&!!k&&a.checkFramebufferStatus(a.DRAW_FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!u&&a.getError()!==a.NO_ERROR)for(E=!1;a.getError()!==a.NO_ERROR;);}catch{E=!1}finally{a.pixelStorei(a.UNPACK_ALIGNMENT,g||4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!!w),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!m),a.pixelStorei(a.UNPACK_ROW_LENGTH,v|0),a.pixelStorei(a.UNPACK_SKIP_ROWS,R|0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,b|0),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,h),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,_)}let S=y;return u||(E?(f&&(S===f.tex&&(S=null),f.fb&&a.deleteFramebuffer(f.fb),f.tex&&a.deleteTexture(f.tex)),f={tex:T,fb:k,w:i,h:o,isF16:!1,f16Oom:!1},ct.set(e|0,f)):(k&&a.deleteFramebuffer(k),T&&a.deleteTexture(T))),a.bindTexture(a.TEXTURE_2D,S),a.activeTexture(p),E?(Ti(We+(e|0)),Wo(We+(e|0)),_t=!1,1):0})||0;const sr=new Map;let Mg=1;function Kc(e,t=!1){if(!sr.size)return;const r=[...sr.entries()];sr.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||V||!ge)return;const i=()=>{for(let o=0;o<n.length&&!(V||!ge);o++)ge(ns,n[o],-1);V||x.requestFrame()};t?queueMicrotask(i):i()}x.layerReadStart=e=>{const t=e|0;if(t<=0||V)return 0;const r=ct.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,i=r.h|0,o=Mg++;if(it()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Tt,cancelled:!1,notified:!1,data:null,w:n,h:i};return sr.set(o,u),M_(t).then(d=>{if(!(u.cancelled||u.notified||V||sr.get(o)!==u)){if(u.deviceGen!==Tt||!d||!d.px){sr.delete(o),u.notified=!0,ge&&ge(ns,o,-1),x.requestFrame();return}u.data=d.px,u.notified=!0,ge&&ge(ns,o,d.px.byteLength),x.requestFrame()}},()=>{u.cancelled||u.notified||V||sr.get(o)!==u||(sr.delete(o),u.notified=!0,ge&&ge(ns,o,-1),x.requestFrame())}),o}const l=new Uint8Array(n*i*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:Tt,cancelled:!1,notified:!1,data:l,w:n,h:i};return sr.set(o,f),queueMicrotask(()=>{f.cancelled||f.notified||V||sr.get(o)!==f||(f.notified=!0,ge&&ge(ns,o,l.byteLength),x.requestFrame())}),o},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=sr.get(r);if(!n||n.cancelled||!n.data)return 0;const i=n.data.byteLength;return t.byteLength<i?0:(t.set(n.data),n.data=null,sr.delete(r),i)},x.layerReadCancel=e=>{const t=e|0,r=sr.get(t);r&&(r.cancelled=!0,r.data=null,sr.delete(t))},x.layerReadRgbaAsync=async e=>{if(it())return M_(e|0);const t=ct.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const kg=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Sg=`#version 300 es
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
`,Dg=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function ym(e){if(!a||!e||!e.src)return!1;const t=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(t,kg),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS))return a.deleteShader(t),!1;const r=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(r,Sg+e.src+Dg),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return console.error("invar custom shader compile failed:",a.getShaderInfoLog(r)),a.deleteShader(t),a.deleteShader(r),!1;const n=a.createProgram();return a.attachShader(n,t),a.attachShader(n,r),a.linkProgram(n),a.deleteShader(t),a.deleteShader(r),a.getProgramParameter(n,a.LINK_STATUS)?(e.prog&&a.deleteProgram(e.prog),e.prog=n,e.uRes=a.getUniformLocation(n,"invar_res"),e.uData=a.getUniformLocation(n,"u_data"),e.uFlip=a.getUniformLocation(n,"u_flip"),e.uTex=[a.getUniformLocation(n,"u_tex0"),a.getUniformLocation(n,"u_tex1"),a.getUniformLocation(n,"u_tex2"),a.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",a.getProgramInfoLog(n)),a.deleteProgram(n),!1)}function cu(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function fu(e){if(!e)return;a&&e.prog&&a.deleteProgram(e.prog),e.prog=null;const t=cu();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>Ae(0,()=>{if(V||!$||e<=0||typeof t!="string"||!t)return 0;const n={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(ee==="webgpu"||ee==="pending"){const i=ee==="webgpu"?cu():null;if(n.wgsl&&(ee==="pending"||i&&i.shaderCreate(n)))return fu(pn.get(e)),pn.set(e,n),1;if(n.wgpu=null,!Vn("wgpu-custom-shader",ee==="webgpu"||$l,!0))return 0}return!a||!ym(n)?0:(fu(pn.get(e)),pn.set(e,n),1)})||0,x.shaderDestroy=e=>{Ae(0,()=>{const t=pn.get(e);t&&(pn.delete(e),fu(t))})},x.shaderRun=(e,t,r,n,i,o,l,c,f)=>Ae(0,()=>{if(ee==="webgpu"){const b=pn.get(e);if(!b||e<=0||t<=0||r<=0||n<=0)return 0;const y=cu(),E=y&&b.wgsl?y.shaderRun(b,t,r,n,i,o,l,c,f):-1;if(E!==-1)return E?1:0;if(ee==="webgpu"&&!Vn("wgpu-custom-shader",!0,!0))return 0}if(ee==="pending"||!a||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,c|0)),d=We+t;for(let b=0;b<u;b++){const y=l[b]|0;if(y===d)return 0;if(y>=We){const E=ct.get(y-We);if(!E||!E.tex)return 0}}const p=pn.get(e);if(!p||!p.prog&&!ym(p))return 0;Jo===null&&(Jo=!!a.getExtension("EXT_color_buffer_float"));let _=ct.get(t);const h=!_||_.w!==r||_.h!==n,g=!h&&!!_.f16Oom,w=(f&1)!==0&&Jo&&!g,m=(f&2)!==0;if(h||_.isF16!==w||!!_.mipmaps!==m){const b=m?32-Math.clz32(Math.max(r,n)):1;_&&(_.fb&&a.deleteFramebuffer(_.fb),_.tex&&a.deleteTexture(_.tex));let y=w,E=!1,T=null,k=null;if(y){Aa(a),T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,b,a.RGBA16F,r,n);let S=!1,D=!1,F;for(;(F=a.getError())!==a.NO_ERROR;)F===a.OUT_OF_MEMORY?S=!0:D=!0;let U=a.FRAMEBUFFER_UNSUPPORTED;if(!S&&!D){for(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,m?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),k=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0);(F=a.getError())!==a.NO_ERROR;)F===a.OUT_OF_MEMORY?S=!0:D=!0;!S&&!D&&(U=a.checkFramebufferStatus(a.FRAMEBUFFER))}if(S||D||U!==a.FRAMEBUFFER_COMPLETE)for(k&&a.deleteFramebuffer(k),T&&a.deleteTexture(T),T=null,k=null,y=!1,S&&!D?E=!0:Jo=!1;a.getError()!==a.NO_ERROR;);}if(!T&&(T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,b,a.RGBA8,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,m?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),k=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.deleteFramebuffer(k),a.deleteTexture(T),a.bindFramebuffer(a.FRAMEBUFFER,null),0;_={tex:T,fb:k,w:r,h:n,isF16:y,mipmaps:m,f16Oom:E},ct.set(t,_)}Ds||(Ds=a.createVertexArray()),lu.fill(0);const v=Math.min(64,Math.max(0,o|0));for(let b=0;b<v;b++)lu[b]=i[b];su.fill(0);const R=[be,be,be,be];for(let b=0;b<u;b++){const y=l[b]|0;if(y<=0)continue;const E=$i(y);E&&E.tex&&(R[b]=E.tex,y>We&&(su[b]=1))}a.bindFramebuffer(a.FRAMEBUFFER,_.fb),a.viewport(0,0,r,n),a.disable(a.SCISSOR_TEST),a.disable(a.BLEND),Ht(p.prog),p.uRes&&a.uniform2f(p.uRes,r,n),p.uData&&a.uniform4fv(p.uData,lu),p.uFlip&&a.uniform4fv(p.uFlip,su);for(let b=0;b<4;b++)a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,R[b]),p.uTex[b]&&a.uniform1i(p.uTex[b],b);a.bindVertexArray(Ds),a.drawArrays(a.TRIANGLES,0,3),m&&(a.bindTexture(a.TEXTURE_2D,_.tex),a.generateMipmap(a.TEXTURE_2D));for(let b=0;b<4;b++)a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,be);return a.activeTexture(a.TEXTURE0),a.bindVertexArray(null),Ht(null),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),nt=null,Et++,Ti(We+t),Wo(We+t),_t=!1,1})||0;let uu=null,Zo=null,el=null,tl=null,rl=null,ft=null;function Fg(){if(uu===a&&Zo&&el&&tl&&rl)return!0;uu=null,Zo=null,el=null,tl=null,rl=null,ft=null;const e=`#version 300 es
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
}`,r=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(r,e),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return a.deleteShader(r),!1;const n=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(n,t),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))return a.deleteShader(r),a.deleteShader(n),!1;const i=a.createProgram();return a.attachShader(i,r),a.attachShader(i,n),a.linkProgram(i),a.deleteShader(r),a.deleteShader(n),a.getProgramParameter(i,a.LINK_STATUS)?(Zo=i,ft={view:a.getUniformLocation(i,"u_view"),sel1:a.getUniformLocation(i,"u_sel1"),sel2:a.getUniformLocation(i,"u_sel2"),tint:a.getUniformLocation(i,"u_tint"),params:a.getUniformLocation(i,"u_params"),flip:a.getUniformLocation(i,"u_flip"),t0:a.getUniformLocation(i,"u_t0"),t1:a.getUniformLocation(i,"u_t1")},el=a.createVertexArray(),tl=a.createBuffer(),rl=a.createBuffer(),uu=a,!0):(a.deleteProgram(i),!1)}function di(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,n,i,o,l,c,f,u)=>Ae(0,()=>{if(ee==="webgpu")return Ee&&Ee.backend&&Ee.backend.meshDrawBatch(e,t,r,n,i,o,l,c,f,u)?1:0;if(!a||e<=0||t<=0||r<=0||o<0||c<0||u<0||o>0&&(!i||i.length<o*4)||c>0&&(!l||l.length<c)||u>0&&(!f||f.length<u*24))return 0;const d=We+e;for(let h=0;h<u;h++){const g=h*24,w=di(f[g]),m=di(f[g+1]),v=di(f[g+2]),R=di(f[g+3]),b=di(f[g+4]),y=di(f[g+5]),E=di(f[g+6]);if(w===null||m===null||v===null||R===null||b===null||y===null||E===null||R===d||b===d||y<0||y>6||E<0||E>2||m<3||w<0||m>c-w||v<0||v>=o)return 0;const T=o-v;for(let k=0;k<m;k++){const S=l[w+k];if(S<0||S>=T)return 0}}if(!Fg())return 0;let p=ct.get(e);if(p&&p.isF16)return 0;let _=!1;if(!p||p.w!==t||p.h!==r){_=!0,p&&(p.fb&&a.deleteFramebuffer(p.fb),p.tex&&a.deleteTexture(p.tex));const h=a.createTexture();a.bindTexture(a.TEXTURE_2D,h),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const g=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,g),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,h,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return a.deleteFramebuffer(g),a.deleteTexture(h),a.bindFramebuffer(a.FRAMEBUFFER,null),0;p={tex:h,fb:g,w:t,h:r,isF16:!1,f16Oom:!1},ct.set(e,p)}if(a.bindFramebuffer(a.FRAMEBUFFER,p.fb),a.viewport(0,0,t,r),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),(n||_)&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),u>0&&o>0&&c>0&&i&&l){a.enable(a.BLEND),Ht(Zo),a.bindVertexArray(el),a.bindBuffer(a.ARRAY_BUFFER,tl),a.bufferData(a.ARRAY_BUFFER,i.subarray(0,o*4),a.STREAM_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,rl),a.bufferData(a.ELEMENT_ARRAY_BUFFER,l.subarray(0,c),a.STREAM_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),ft.t0&&a.uniform1i(ft.t0,0),ft.t1&&a.uniform1i(ft.t1,1);let h=-1,g=-1;for(let w=0;w<u;w++){const m=w*24,v=f[m]|0,R=f[m+1]|0,b=f[m+2]|0;if(R<3||v<0||v+R>c||b<0||b>=o)continue;const y=f[m+3]|0,E=f[m+4]|0;let T=f[m+5]|0;if((T<0||T>6)&&(T=0),T!==h&&(T===0?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)):T===1?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.DST_COLOR,a.ZERO,a.ZERO,a.ONE)):T===2?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)):(a.colorMask(T===3,T===4,T===5,T===6),a.blendEquationSeparate(a.MAX,a.MAX),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)),h=T),b!==g){const D=b*16;a.vertexAttribPointer(0,2,a.FLOAT,!1,16,D),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,D+8),g=b}ft.view&&a.uniform4f(ft.view,f[m+8],f[m+9],f[m+10],f[m+11]),ft.sel1&&a.uniform4f(ft.sel1,f[m+12],f[m+13],f[m+14],f[m+15]),ft.sel2&&a.uniform4f(ft.sel2,f[m+16],f[m+17],f[m+18],f[m+19]),ft.tint&&a.uniform4f(ft.tint,f[m+20],f[m+21],f[m+22],f[m+7]),ft.params&&a.uniform4f(ft.params,f[m+6],y>0?1:0,0,0),ft.flip&&a.uniform2f(ft.flip,y>We?1:0,E>We?1:0);const k=y>0?$i(y):null,S=E>0?$i(E):null;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,k&&k.tex?k.tex:be),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,S&&S.tex?S.tex:be),a.drawElements(a.TRIANGLES,R,a.UNSIGNED_INT,v*4)}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,be),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,be),a.bindVertexArray(null),a.bindBuffer(a.ARRAY_BUFFER,null),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),Ht(null)}return a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),p.mipmaps&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,p.tex),a.generateMipmap(a.TEXTURE_2D),a.bindTexture(a.TEXTURE_2D,be)),nt=null,Et++,Ti(We+e),Wo(We+e),_t=!1,1})||0;const _r=512,Hc=16,Em=new Float64Array(_r);let Tm=0;for(let e=0;e<_r;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(_r-1)));Em[e]=t,Tm+=t*t}const Lg=.5*Math.sqrt(_r*Tm),Vc=new Float64Array(_r),Yc=new Float64Array(_r),Rm=new Float32Array(_r),du=new Float64Array(Hc),Am=new Int32Array(Hc),Mm=new Int32Array(Hc);let mn=0,nl=0,jc=8,pu=0,mu=0,Yt=0,$c=null,hn=null,Qc=null,Fs=0,hu=0,_u=0,Qi=null;const km=16e3,al=16e3,Sm=new Int16Array(al);let il=0,Jc=0,Ji=0,ol=0,Ls=0,gu=!1,xu=0,vu=0,Dm=0,Fm=1,Lm=0,Pm=0,Cm=0,Um=0,Nm=1,Im=0,Bm=0,Om=0,Gm=0,Zc=0,bu=0,ef=0,wu=0,tf=0,yu=0,rf=0,Eu=0,Ps=null,Cs=null,nf=null,Us=null;function Pg(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,i=Math.min(6400,r*.45);n>i*.5&&(n=i*.5);const o=(_r>>1)-1,l=i/n,c=r/_r;let f=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:f+1;p>o-d&&(p=o-d),p<1&&(p=1);const _=n*Math.pow(l,(u+1)/t);let h=Math.floor(_/c+.5);h<p&&(h=p),h>o-d&&(h=o-d),Am[u]=p,Mm[u]=h,f=h}}function Cg(e,t){const r=_r;for(let n=1,i=0;n<r;n++){let o=r>>1;for(;i&o;o>>=1)i^=o;if(i^=o,n<i){const l=e[n];e[n]=e[i],e[i]=l;const c=t[n];t[n]=t[i],t[i]=c}}for(let n=2;n<=r;n<<=1){const i=-2*Math.PI/n,o=Math.cos(i),l=Math.sin(i),c=n>>1;for(let f=0;f<r;f+=n){let u=1,d=0;for(let p=0;p<c;p++){const _=f+p,h=_+c,g=e[h]*u-t[h]*d,w=e[h]*d+t[h]*u;e[h]=e[_]-g,t[h]=t[_]-w,e[_]+=g,t[_]+=w;const m=u*o-d*l;d=u*l+d*o,u=m}}}}function Tu(){pu=0,mu=0,du.fill(0),hu=0,_u=0,il=0,Jc=0,Ji=0,ol=0,Ls=0,gu=!1,xu=0,vu=0,Zc=0,bu=0,ef=0,wu=0,tf=0,yu=0,rf=0,Eu=0}function zm(e,t,r){const n=2*Math.PI*t/e,i=Math.cos(n),l=Math.sin(n)/(2*r),c=1+l;return[(1-i)*.5/c,(1-i)/c,(1-i)*.5/c,-2*i/c,(1-l)/c]}function qm(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>km;if(n&&Dm!==r){const o=Math.min(6500,r*.45);[Fm,Lm,Pm,Cm,Um]=zm(r,o,.541196100146197),[Nm,Im,Bm,Om,Gm]=zm(r,o,1.3065629648763766),Dm=r}const i=km/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const c=l-xu+.995*vu;xu=l,vu=c;let f=c;if(n){const u=Fm*f+Lm*Zc+Pm*bu-Cm*ef-Um*wu;bu=Zc,Zc=f,wu=ef,ef=u;const d=Nm*u+Im*tf+Bm*yu-Om*rf-Gm*Eu;yu=tf,tf=u,Eu=rf,rf=d,f=d}for(gu||(Ls=f,gu=!0,ol=0),ol+=i;ol>=1;){ol-=1;let u=i>0?1-ol/i:1;u<0?u=0:u>1&&(u=1);let d=Ls+(f-Ls)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),Ji>=al&&(il=(il+1)%al,Ji=al-1),Sm[Jc]=p,Jc=(Jc+1)%al,Ji++}Ls=f}}function Ru(){if(Cs){try{Cs.port.onmessage=null,Cs.disconnect()}catch{}Cs=null}if(nf){try{URL.revokeObjectURL(nf)}catch{}nf=null}if(Ps){try{Ps.onaudioprocess=null,Ps.disconnect()}catch{}Ps=null}if(Us){try{Us.disconnect()}catch{}Us=null}if(Qi&&(Qi(),Qi=null),Fs&&(cancelAnimationFrame(Fs),Fs=0),$c){for(const e of $c.getTracks())try{e.stop()}catch{}$c=null}if(Qc=null,hn){const e=hn;hn=null;try{e.close().catch(()=>{})}catch{}}}function Xm(){ge&&ge(o1,mn,nl),x.requestFrame()}function Zi(e){mn=e,e!==2&&Tu(),nl++,Xm()}function Wm(e){if(V||e!==Yt||mn!==2||!Qc)return;Qc.getFloatTimeDomainData(Rm);let t=0,r=0;for(let n=0;n<_r;n++){let i=Rm[n];Number.isFinite(i)?i>4?i=4:i<-4&&(i=-4):i=0;const o=i-hu+.995*_u;hu=i,_u=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),Vc[n]=o*Em[n],Yc[n]=0}pu=Math.min(1,Math.max(0,Math.sqrt(t/_r))),mu=Math.min(1,Math.max(0,r)),Cg(Vc,Yc);for(let n=0;n<jc;n++){const i=Am[n],o=Mm[n];let l=0;for(let c=i;c<=o;c++)l+=Vc[c]*Vc[c]+Yc[c]*Yc[c];du[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/Lg:0))}nl++,Xm(),Fs=requestAnimationFrame(()=>Wm(e))}x.micStart=e=>{if(V)return 0;const t=Math.max(1,Math.min(Hc,e|0));Yt++;const r=Yt;Ru(),jc=t,Tu(),mn=1,nl++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!V&&r===Yt&&Zi(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(V||r!==Yt)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(V||r!==Yt){for(const h of o.getTracks())try{h.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const h of o.getTracks())try{h.stop()}catch{}Zi(4);return}const c=new l,f=c.createMediaStreamSource(o),u=c.createAnalyser();u.fftSize=_r,u.smoothingTimeConstant=0,f.connect(u);const d=()=>{if(typeof c.createScriptProcessor!="function")return!1;try{const h=c.createScriptProcessor(2048,1,1),g=c.createGain();return g.gain.value=0,h.onaudioprocess=w=>{if(r!==Yt||mn!==2)return;const m=w.inputBuffer;m&&m.numberOfChannels>0&&qm(m.getChannelData(0),c.sampleRate||48e3)},f.connect(h),h.connect(g),g.connect(c.destination),Ps=h,Us=g,!0}catch(h){return console.warn("invar: mic ScriptProcessor PCM capture failed",h),!1}};if(!!(c.audioWorklet&&typeof c.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const h='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',g=URL.createObjectURL(new Blob([h],{type:"application/javascript"}));nf=g,c.audioWorklet.addModule(g).then(()=>{if(r!==Yt||!hn)return;const w=new AudioWorkletNode(c,"invar-mic-pcm"),m=c.createGain();m.gain.value=0,w.port.onmessage=v=>{r!==Yt||mn!==2||v.data&&v.data.length&&qm(v.data,c.sampleRate||48e3)},f.connect(w),w.connect(m),m.connect(c.destination),Cs=w,Us=m}).catch(()=>{r!==Yt||!hn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");$c=o,hn=c,Qc=u,Pg(c.sampleRate||48e3,jc);for(const h of o.getAudioTracks())h.addEventListener("ended",()=>{r===Yt&&(mn===1||mn===2)&&(Ru(),Zi(5))},{once:!0});const _=()=>{V||r!==Yt||mn===2||!hn||hn.state!=="running"||(Qi&&(Qi(),Qi=null),Zi(2),Fs=requestAnimationFrame(()=>Wm(r)))};if(c.state==="running")_();else{const h=()=>{r!==Yt||!hn||typeof hn.resume=="function"&&hn.resume().then(()=>_()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const g=()=>h();window.addEventListener("pointerdown",g,{passive:!0}),window.addEventListener("keydown",g,{passive:!0}),Qi=()=>{window.removeEventListener("pointerdown",g),window.removeEventListener("keydown",g)}}h()}}).catch(o=>{if(V||r!==Yt)return;const l=o&&o.name?o.name:"";Zi(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{Yt++,Ru(),mn=0,Tu(),nl++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(jc,Math.max(0,(t|0)-4));e[0]=mn,e[1]=nl,e[2]=pu,e[3]=mu;for(let n=0;n<r;n++)e[4+n]=du[n];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||Ji<=0)return 0;const r=(t|0)>>1,n=Math.min(Ji,r);for(let i=0;i<n;i++){const o=Sm[il]&65535;il=(il+1)%al,e[i*2]=o&255,e[i*2+1]=o>>8&255}return Ji-=n,n*2};const Au=Math.PI/180;let eo=0,wa=0,pi=0,Mu=0,ku=0,Su=0,af=null,of=-1,Ns=0;function Du(){Mu=0,ku=0,Su=0}function Km(){if(Ns){try{clearTimeout(Ns)}catch{}Ns=0}}function lf(){if(Km(),af&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",af)}catch{}af=null,of=-1}function Hm(){ge&&ge(l1,wa,pi),x.requestFrame()}function sf(e){wa=e,e!==2&&Du(),pi++,Hm()}function Vm(e){const t=r=>{if(e!==eo)return;Km();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,i=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(i)&&!Number.isFinite(o)){lf(),sf(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(of>=0&&l-of<15)return;of=l,Mu=Number.isFinite(n)?n*Au:0,ku=Number.isFinite(i)?i*Au:0;let c=Number.isFinite(o)?o:0;c=(c%360+360)%360,c>180&&(c-=360),Su=c*Au,wa=2,pi++,Hm()};af=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(Ns=setTimeout(()=>{Ns=0,!(e!==eo||wa!==1)&&(lf(),sf(4))},1e3))}x.tiltStart=()=>{eo++;const e=eo;lf(),Du();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return wa=4,pi++,0;if(wa=1,pi++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===eo&&(n==="granted"?Vm(e):sf(3))}).catch(()=>{e===eo&&sf(3)})}catch{return wa=3,pi++,0}return 1}return Vm(e),1},x.tiltStop=()=>{eo++,lf(),wa=0,Du(),pi++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=wa,e[1]=pi,e[2]=Mu,e[3]=ku,e[4]=Su,5);const Ug=512;let mi=0,qr=0,ya=0,cf=0,hi=null,ff="[]",uf=0;const _i=new Map;let gr=[],Fu=!1;function Ng(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function Is(){Fu||(Fu=!0,Promise.resolve().then(()=>{Fu=!1,ge&&ge(s1,qr,ya),x.requestFrame()}))}function Ym(){const e=[],t=hi&&hi.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Lu(){return JSON.stringify(Ym().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function jm(){_i.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(_i.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),_i.clear(),hi)try{hi.onstatechange=null}catch{}hi=null,ff="[]",gr=[],cf=0}function Ig(e,t,r){if(t!==mi||qr!==1||!_i.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const i=Ng(n[0]);if(i===0||i!==n.length)return;for(let c=1;c<i;c++)if(n[c]>=128)return;if(gr.length>=Ug*3){cf++,Is();return}const o=i*16777216+n[0]*65536+(i>1?n[1]:0)*256+(i>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();gr.push(e,o,l),Is()}x.midiStart=()=>{if(qr===1)return 1;mi++;const e=mi;jm();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return qr=2,ya++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return qr=3,ya++,0}return qr=1,ya++,Promise.resolve(n).then(i=>{if(e===mi){hi=i;try{i.onstatechange=()=>{if(e!==mi||qr!==1)return;const o=Lu();o!==ff&&(ff=o,ya++,Is())}}catch{}ff=Lu(),ya++,Is()}},i=>{e===mi&&(qr=i&&i.name==="NotSupportedError"?2:3,ya++,Is())}),1},x.midiStop=()=>{mi++,jm(),qr=0,ya++},x.midiInputs=()=>qr===1&&hi?Lu():"[]",x.midiOpen=e=>{if(qr!==1||!hi)return 0;const t=Ym().find(o=>String(o.id)===String(e));if(!t)return 0;uf=uf>=2147483646?1:uf+1;const r=uf,n=mi,i=o=>Ig(r,n,o);try{t.addEventListener("midimessage",i);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return _i.set(r,{port:t,listener:i}),r},x.midiClose=e=>{const t=_i.get(e);if(!t)return;_i.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(_i.forEach(i=>{i.port===t.port&&(r=!0)}),!r)try{const i=t.port.close&&t.port.close();i&&i.catch&&i.catch(()=>{})}catch{}const n=[];for(let i=0;i<gr.length;i+=3)gr[i]!==e&&n.push(gr[i],gr[i+1],gr[i+2]);gr=n},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,gr.length/3);e[0]=qr,e[1]=ya,e[2]=cf,e[3]=n,cf=0;for(let i=0;i<n*3;i++)e[4+i]=gr[i];return gr=gr.slice(n*3),4+n*3};function df(e){try{e()}catch(t){try{console.error(t)}catch{}}}function Bg(){const e=Qf;if(Qf=null,e&&df(e),jl.size>0){const t=Array.from(jl);jl.clear();for(const r of t)df(r.fn)}}function Pu(){return Ve.isLost()?!1:(Yl=typeof performance<"u"&&performance.now?performance.now():0,Di||(Di=!0,Z===0&&(oc=!0,Gn=null,Bg())),!0)}let Gn=null;function ll(e,t=-1,r=0){if(!(!Gn||Z!==0||Di))try{Gn(e,t,r)}catch{}}const Og={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},Bs={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},Gg={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{Gn=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const i=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=i!==""&&i!==Bs.runtime,c=o!==""&&o!==Bs.start;let f=!1,u=!1,d=-1,p=-1,_=-1,h=0,g=t&&t.textContent||(l?i:Bs.runtime),w,m;r&&g&&r.setAttribute("aria-valuetext",g);const v=(b,y=-1,E=0)=>{if(f||u&&b!=="ready")return;const T=Og[b];if(T===void 0||T<d)return;let k=Gg[b],S="";if(b==="shaders"&&y>=0&&E>0){if(E!==h)h=E,_=-1;else if(T===d&&y<_)return;const U=Math.min(y,E);_=Math.max(_,U),k=.65+U/E*.29,S=c?o:`Compiling shaders \xB7 ${U}/${E}`}else b!=="ready"&&(S=T<=3?l?i:Bs[b]:c?o:Bs[b]);const D=b!=="ready"&&k!=null;let F=k==null?null:Math.max(0,Math.min(100,Math.round(k*100)));F!==null&&(b!=="ready"&&F>=100&&(F=99),F<p&&(F=p),p=F),d=T,e&&(F===null?w!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),w=null,m=null):(F!==w||D!==m)&&(e.className=D?"run":"",e.style.width=F+"%",r?.setAttribute("aria-valuenow",""+F),w=F,m=D)),S&&S!==g&&(t&&(t.textContent=S),r?.setAttribute("aria-valuetext",S),g=S),b==="ready"&&(f=!0,Gn===v&&(Gn=null))},R=()=>{u=!0,Gn===v&&(Gn=null)};return x.setBootStage(v),{step:v,stop:R}},x.isShaderWaiting=()=>!V&&(tr!==0||ee==="pending"&&fc()||ee==="webgpu"&&(!oc||lc>0||Ee?.glassAwaited?.())),x.setOnFirstPresented=e=>{oc?typeof e=="function"&&df(e):Qf=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(oc)return df(e),()=>{};const t={fn:e};return jl.add(t),()=>{jl.delete(t)}};function Cu(e=!1){return e&&!Pr?!1:oh(li,()=>zg(e))}function zg(e){const t=li,r=Oo,n=Go,i=zo;Z===0&&Pe===void 0&&t>0&&En===null&&(Pe=N1());let o=Z===0&&Pe,l=!1;if(o){if(a.isContextLost())return Kt(o),!1;if(!D0()||typeof requestAnimationFrame!="function")Kt(o),o.fence?.draw&&(So(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(Do())return Kt(o),qt=tt=!0,!1;if(o.fence){const E=o.fence.sync;if(S0(o.fence))E&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<Ec)return ls();o.overdue=!0,So(o.fence,!1)}o.fence.draw&&Kt(o),o.fence.failed?(l=!0,o=Pe=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}or=1,Uo=W0(),Io=(e||Bo)&&No===Ma,Bo=!1,No=Ma,(!o||!qt||tn!==In||$a!==se)&&(Lr++,q0(t,Lr));const c=xp(t,se,!!o);if(o&&a.isContextLost())return Kt(o),!1;o?.turn&&!c.includes(o.turn.pend)&&Kt(o);const f=Z===0&&!Di&&Gn!==null;if(t>0&&c.length>0&&!l&&D0()&&!(a.isContextLost&&a.isContextLost())&&(Z===0?typeof requestAnimationFrame=="function":!!(ne[Z]&&!ne[Z].closed&&typeof ne[Z].win.requestAnimationFrame=="function"))){vp(c);const T=typeof performance<"u"&&performance.now?performance.now():0;let k=0,S;for(let D=0;D<c.length;D++){const F=c[D],U=o&&o.overdue&&!F.done&&F.fence?.sync;bp(F)?(k++,U&&!F.fence.failed&&(o.overdue=!1)):S=F}if(o){if(c.some(D=>D.fence?.failed))Kt(o),o=Pe=null;else{if(S)return Kt(o),o.fence=S.fence,o.started=T,f&&ll("shaders",-1,c.length),ls();if(B1(c,o))return ls()}if(a.isContextLost())return!1;if(o=Pe,o&&c.links)return ls()}else if(k<c.length){f&&ll("shaders",Ln()?k:-1,c.length),(!zt||k>Si)&&(zt=T||Number.MIN_VALUE,Si=k),Z===0&&Do()&&(ta=!0);const D=Ln()?T1:Ec;if(!(zt>0&&T>zt&&T-zt>=D))return ls()}else f&&Ln()&&ll("shaders",k,c.length);!o&&Z===0&&Pe===null&&!l&&zt>0&&!ta&&!Do()&&k===c.length&&Ep()&&!c.some(D=>D.fence?.failed)&&T>zt&&T-zt>=R1&&(Pe=Tp())}as(),zt=0,Si=0,ta=!1,c.links&&M0(c,!1),U1(c),f&&ll("draw"),au(t,$.width/se,$.height/se,se),$o=!0;let u=lr;lr=!1;const d=!It||tt||un||qt;qt=!1,d&&(u=!1);const p=u&&!_t&&!Bc();u&&!p&&(!_t||!he||he.w!==$.width||he.h!==$.height||Bc())&&(u=!1,tt=!0);const _=!d&&!tt&&ga,h=St.length,g=_?[]:null;if(_){for(let E=0;E<st;E++){const T=Ce[E];T.active&&T.settleLeft>0&&St.push([T.cx-T.hx-4,T.cy-T.hy-4,T.hx*2+8,T.hy*2+8])}for(const E of J.slots)E.who!==0&&E.settleLeft>0&&St.push([E.cx-E.hx-2,E.cy-E.hy-2,E.hx*2+4,E.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,tt=!0);const w=d||tt,m=!!(he&&he.w===$.width&&he.h===$.height&&!a.isContextLost()&&En===null&&!xa&&ot<0),v=!!(w&&o&&o.used&&!a.isContextLost()),R=v||w&&m||p;if((!w||R)&&lg(v),!he||w&&!R)return It=!1,tt=!1,St=[],_t=!1,Ge=null,pf(t),si=!1,mf(t,r,n,i,!1),$o=!1,un=Vt,H0(!0,Lr),Cc(),Pu();const b=Zp(!w&&_t,g,h);Yi.clear(),As.clear(),jo.clear(),Rr=$.width,Ar=$.height,kn=se,b&&em(b,t,t>0?ui:null,[Rr,Ar,se,r,n,i],jo,g);let y=!1;if(u&&_t&&b&&(sg(),je&&cg(he.fb,je.fb,b)&&(y=!0,Ge=je.fb)),y||(Ge=he.fb),pf(t),si=!1,!b||u&&!y)mf(t,r,n,i,!1),un=Vt;else if(b.length){let E=!1;for(const T of b){for(let k=0;k<4;k++)Q[k]=T[k];mf(t,r,n,i,!0),E=E||Vt}un=E}if(y){const E=he;he=je,je=E}return $o=!1,Yi.clear(),As.clear(),jo.clear(),H0(!b||u&&!y,Lr),Cc(),_t=!un,Ge=null,a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,he.fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blitFramebuffer(0,0,he.w,he.h,0,0,he.w,he.h,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),Pu()}function qg(e,t,r,n,i){if(Bo=nh(),Vg())return Bo=!1,W0(),Cc(),P0(),"quiet";const o=t*P;if(s.length<o+P&&(s=new Float32Array(o*2+P)),typeof e.subarray=="function")s.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)s[l]=e[l];return wm(s,t),s.fill(0,o,o+P),s[o]=-16,s[o+1]=-16,s[o+2]=Xt+32,s[o+3]=Mt+32,s[o+8]=r,s[o+9]=n,s[o+10]=i,s[o+11]=1,s[o+16]=-1e9,s[o+17]=-1e9,s[o+18]=1e9,s[o+19]=1e9,In++,Dt=-1,li=t,Oo=r,Go=n,zo=i,Pr=!0,Cu(!1)?(P0(),"presented"):"deferred"}function Uu(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const i=n.createImageData(t.w,t.h);i.data.set(t.px),n.putImageData(i,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function Xg(e){if(e){if(Ve.kind==="webgpu"&&typeof Ve.readCanvasRgbaAsync=="function"){const t=Tt,r=Z;Ve.readCanvasRgbaAsync().then(n=>{!n||Tt!==t||V||r!==0&&(!ne[r]||ne[r].closed)||Uu(e,n)}).catch(()=>{});return}Uu(e,Ve.readCanvasRgba())}}function Wg(){if(En===null)return;const e=En;En=null,Xg(e)}const sl=new Map;let _n=new Float32Array(0),Xr=0,Ea=0;const $m=8,gn=new Float32Array(20*$m);function Qm(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Jm(e,t,r){const n=e[t],i=e[t+1],o=e[t+2],l=e[t+3];let c=Math.min(n,n+o)-r,f=Math.min(i,i+l)-r,u=Math.max(n,n+o)+r,d=Math.max(i,i+l)+r;if(e[t+18]<e[t+16]||e[t+19]<e[t+17])return!0;for(const p of Kg){const _=t+(p===60?24:44);if(p!==16&&!(e[_]>0||e[_+1]>0||e[_+2]>0||e[_+3]>0))continue;const h=t+p;if(c=Math.max(c,e[h]-2),f=Math.max(f,e[h+1]-2),u=Math.min(u,Math.max(e[h],e[h+2])+2),d=Math.min(d,Math.max(e[h+1],e[h+3])+2),u<c||d<f)return!0}return!1}const Kg=[16,60,40];x.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*P||r.length<n){sl.delete(e);return}const i=new Float32Array(n*P),o=new Int32Array(n);i.set(t.length===i.length?t:t.subarray(0,i.length));let l=!1,c=!0,f=!0;for(let u=0;u<n;u++){const d=u*P,p=i[d+5];o[u]=r[u],p===13&&(l=!0);const _=Qm(i,d);(_<0||!Number.isFinite(_))&&(c=!1);for(let h=0;c&&h<4;h++)(!Number.isFinite(i[d+h])||!Number.isFinite(i[d+16+h]))&&(c=!1);(Math.round(p)===8||_>=0&&Jm(i,d,_))&&(f=!1);for(let h=d;f&&h<d+P;h++)(Object.is(i[h],-0)||Number.isNaN(i[h]))&&(f=!1)}sl.set(e,{owner:Z,a:i,masks:o,n,heads:l,allCullable:c,copy:f})};function Zm(e,t,r,n){for(let i=16;i<20;i++)(i<18?e[t+i]<r[n+i]:e[t+i]>r[n+i])&&(e[t+i]=r[n+i])}function eh(e,t,r,n,i,o){const l=n?n[i]:0,c=n?n[i+1]:0,f=Ea?-1:Qm(e,t);if(f>=0&&o){const p=e[t],_=e[t+1],h=e[t+2],g=e[t+3];if(n[i+18]<n[i+16]||n[i+19]<n[i+17]||Math.max(p,p+h)+l+f<n[i+16]-2||Math.min(p,p+h)+l-f>n[i+18]+2||Math.max(_,_+g)+c+f<n[i+17]-2||Math.min(_,_+g)+c-f>n[i+19]+2)return}const u=Xr*P,d=_n;if(d.set(e.subarray(t,t+P),u),n){d[u]+=l,d[u+1]+=c;for(let p=0;p<4;p++){const _=p&1?c:l;r&1<<p&&(d[u+16+p]+=_),r&16<<p&&(d[u+40+p]+=_),r&16384<<p&&(d[u+60+p]+=_)}if(d[u+5]===17)for(let p=32;p<40;p+=2)d[u+p]+=l,d[u+p+1]+=c;else r&256&&(d[u+33]+=l,d[u+34]+=c),r&512&&(d[u+52]+=c),r&1024&&(d[u+54]+=c),r&2048&&(d[u+56]+=l),r&4096&&(d[u+58]+=l);o&&Zm(d,u,n,i)}f>=0&&Jm(d,u,f)||(Xr++,Ea?Ea--:Math.round(d[u+5])===8&&(Ea=Math.max(0,Math.trunc(Math.fround(d[u+12]+.5)))))}function th(e,t,r,n){const i=Math.min(r,Math.max(1,e[t+14]|0)),o=n<$m&&sl.get(e[t+12]|0),l=e[t+13]|0;let c=0;if(o&&o.owner===Z&&(o.heads||l>=0&&l<=o.n-i)){const u=!!(e[t+16]||e[t+17]||e[t+18]||e[t+19]);if(!n&&!Ea&&e[t+11]>=1&&o.allCullable)return i;if(!o.heads&&o.copy&&!Ea&&!u&&e[t]===0&&e[t+1]===0)return _n.set(l===0&&i===o.n?o.a:o.a.subarray(l*P,(l+i)*P),Xr*P),Xr+=i,i;for(let d=o.heads?0:l;d<o.n&&c<i;d++){const p=d*P;if(o.a[p+5]!==13){eh(o.a,p,o.masks[d],e,t,u),c++;continue}const _=n*20;gn.set(o.a.subarray(p,p+20),_),gn[_]+=e[t],gn[_+1]+=e[t+1],gn[_+15]+=e[t+15],u&&(gn[_+16]||gn[_+17]||gn[_+18]||gn[_+19]?Zm(gn,_,e,t):gn.set(e.subarray(t+16,t+20),_+16)),c+=th(gn,_,i-c,n+1)}}const f=Math.min(i-c,Ea);return f&&(_n.fill(0,Xr*P,(Xr+f)*P),Xr+=f,Ea-=f),i}function Hg(e,t){const r=_n,n=1-t;let i=0;for(let o=e;o<Xr;o++){const l=o*P,c=r[l+5];if(c===14){i++;continue}c===15&&(i=Math.max(0,i-1)),!i&&(r[l+11]*=n,c===0||c===16?r[l+15]*=n:(c===1&&r[l+4]>.5||c===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function rh(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;_n.length<t*P&&(_n=new Float32Array(2*t*P)),Xr=Ea=0;for(let n=0;n<t;){const i=n*P;if(e[i+5]!==13)eh(e,i,0,null,0,!1),n++;else{const o=Xr;n+=th(e,i,t-n,0),e[i+11]&&Hg(o,e[i+11])}}return!0}x.present=(e,t,r,n,i)=>{!(It&&Ve.canPresentQuiet?.())&&rh(e,t)&&(e=_n,t=Xr);const o=Ve.present(e,t,r,n,i);return o==="deferred"&&Z===0&&(e0=!0),En!==null&&o==="presented"&&Wg(),o};function nh(){return It&&!tt&&!lr&&St.length===0&&!un&&!!he&&_t&&he.w===$.width&&he.h===$.height}function ah(){return nh()&&!ga&&!_f()&&ot<0&&!xa&&En===null}function Vg(){return ah()?(It=!1,!0):!1}let Dt=-1;function pf(e){if(Dt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>ca&&(console.warn("invar: instances past "+ca*64+" not drawn: "+t),r=ca),!$r||r>xo){let l=xo||16;for(;l<r;)l*=2;l>ca&&(l=r),$r&&a.deleteTexture($r),$r=Cp(Ud,l),xo=l}a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,$r);const n=Math.min(t,r*64),i=n>>6,o=n&63;i>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,0,Ud,i,a.RGBA,a.FLOAT,s,0),o>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,i,o*16,1,a.RGBA,a.FLOAT,s,i*64*P),a.activeTexture(a.TEXTURE0),Dt=e}function ih(e,t){let r=0,n=0,i=0;for(let o=e;o<t;){if(Math.round(s[o*P+5])===8){o+=1+Q0(o,t);continue}const l=s[o*P+20]|0;let c=o+1;if(l<0){for(;c<t&&(s[c*P+20]|0)===l;)c++;if(l!==i){i=l;const f=Ue&&!qc&&jo.get(o),u=f&&f.end===c?f.m:Hi(o,c,t);u&&(!Ue||!nu(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=c}(r>la||n>sa)&&(Yp(r,n),Bn())}function mf(e,t,r,n,i,o=1,l=$.width,c=$.height,f=se){dn.clear();const u=e*P;Wc=x.env("INVAR_STRIPS")!=="0",ks=x.env("INVAR_FAST_RECT")!=="0",Vt=!1,Ue=i;const d=Ge,p=Ue,_=Q[0],h=Q[1],g=Q[2],w=Q[3];Rr=l,Ar=c,kn=f,a.bindFramebuffer(a.FRAMEBUFFER,Ge),a.viewport(0,0,l,c),i?(a.enable(a.SCISSOR_TEST),a.scissor(Q[0],Q[1],Q[2],Q[3])):a.disable(a.SCISSOR_TEST);let m=0;if(e&&o===1&&ks&&l<=4096&&c<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&s[0]===0&&s[1]===0&&s[2]*f===l&&s[3]*f===c&&s[11]===1&&(s[8]===0||s[8]===1)&&(s[9]===0||s[9]===1)&&(s[10]===0||s[10]===1)&&ou(0,l/f,c/f,s[8],s[9],s[10]))for(a.clearColor(s[8],s[9],s[10],1),m=1;m<e&&Ss(m);){const I=m*P;if(s[I+8]!==s[8]||s[I+9]!==s[9]||s[I+10]!==s[10]||s[I+11]!==1)break;m++}else a.clearColor(t,r,n,o);if(a.clear(a.COLOR_BUFFER_BIT),e===0){i&&(a.disable(a.SCISSOR_TEST),Ue=!1);return}const v=xp(e,f),R=Oi(16,Xa,v),b=Oi(1,Vf,v);Je=null,bt.fill(0),et.fill(0),ms.fill(0),hs=0,_s=0,Cr=0,X0(),a.bindVertexArray(Jn),Dt!==e&&pf(e),Bn();let y=e;for(;y>0&&Math.round(s[(y-1)*P+5])===12;)y--;$o||au(e,l/f,c/f,f);const E=e>0?ui:null,T=new Map;zc.clear();let k=0,S=!1,D=!1,F=-1;if(!m&&o>=1&&f>0){const I=l/f,G=c/f;for(;m<y&&ou(m,I,G,t,r,n);)m++}const U=[];let j=0;const K=Lo,W=2/(f>0?f:1),O=i?[Q[0]/f-W,(c-(Q[1]+Q[3]))/f-W,(Q[0]+Q[2])/f+W,(c-Q[1])/f+W]:null;let X=null;for(;m<e;){const I=s[m*P+20]|0,G=Math.round(s[m*P+5]);if(G===12){m++;continue}if(J0(G)&&(k=0),G===14){if(U.length>=Dc){j++,m++;continue}const L=m*P,M=Math.abs(s[L+7]),B=M<=0&&s[L+6]>.5;if(B&&m+1<e&&Math.round(s[L+P+5])===15){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,be),m+=2;continue}const[q,re,ce,me]=Gc(s,L,M,f,l,c),fe=ce-q,Ie=me-re,rt=c-(re+Ie);if(fe<=0||Ie<=0||!B&&M<=0){U.push({px0:q,py0:re,pb0:rt,w:fe,h:Ie,sigma:B?-1:M,active:!1}),m++;continue}if(i&&U.length===0&&(ce+2<=Q[0]||q>=Q[0]+Q[2]+2||rt+Ie+2<=Q[1]||rt>=Q[1]+Q[3]+2)){const Jt=Fp(m,e,!0);if(Jt>=0){!B&&(!Re||fe>sn||Ie>cn)&&(a.activeTexture(a.TEXTURE2),Fc(fe,Ie),Bn()),m=Jt+1;continue}}const ve=U.length,Qt={px0:q,py0:re,pb0:rt,w:fe,h:Ie,sigma:B?-1:M,active:!0};if(!ve&&!B&&M>0&&Number.isFinite(M)&&fe>0&&Ie>0){const Jt=Fp(m,e);if(Qt.bits=Lp(m,Jt),Qt.bits&&q1(Qt,l,c,f)){Qt.cachedLevel=Sr.k,U.push(Qt),m=Jt;continue}}const fo=ve===0&&!B&&q===0&&rt===0&&z1(m,e);let Tn=ve===0&&!B&&q===0&&rt>0&&!!Qt.bits&&!ii&&!ni&&!ai&&!Gi&&!zi&&s[L+5]===14;if(Tn){const Jt=m+1+Qt.bits.length/P;Tn=s[Jt*P+5]===15;for(let ur=m+1;Tn&&ur<Jt;ur++){const yt=ur*P;Tn=s[yt+5]===0&&s[yt+6]===0&&s[yt+21]===0&&s[yt+22]===0&&!(E&&E[ur])&&s[yt+53]===0&&s[yt+55]===0&&s[yt+57]===0&&s[yt+59]===0}}const Vr=fo||Tn;if(Vr?Fc(fe,Ie):W1(ve,l,c),ve===0&&m+1<e&&s[L+5]===14&&s[L+P+5]===15&&s[L+7]>0&&Number.isFinite(M)&&Dp(L)&&Dp(L+P)){Fc(fe,Ie),Bn(),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,be),m+=2;continue}!D&&F>=0&&(ih(F,e),D=!0),Qt.direct=Vr,U.push(Qt),Vr&&(Sr=null),Ge=Vr?Re[0].fb:ir[ve],Ue=!0,Q[0]=q,Q[1]=rt,Q[2]=fe,Q[3]=Ie,a.bindFramebuffer(a.FRAMEBUFFER,Ge),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),Bn(),m++;continue}if(G===15){if(j>0){j--,m++;continue}if(U.length===0){m++;continue}const L=U.pop();if(!L.active){m++;continue}const M=U.length,B=L.sigma<0;let q=L.cachedLevel??0;if(!B&&L.cachedLevel===void 0){Sr=null,L.direct||Fc(L.w,L.h);const ce=ko(L.sigma*f,3,!1);q=ce.k;const me=ce.sg,fe=[L.w,0,0,0],Ie=[L.h,0,0,0];for(let ve=1;ve<=3;ve++)fe[ve]=fe[ve-1]+1>>1,Ie[ve]=Ie[ve-1]+1>>1;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),L.direct||(a.bindFramebuffer(a.FRAMEBUFFER,Re[0].fb),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.bindFramebuffer(a.READ_FRAMEBUFFER,ir[M]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,Re[0].fb),a.blitFramebuffer(L.px0,L.pb0,L.px0+L.w,L.pb0+L.h,0,0,L.w,L.h,a.COLOR_BUFFER_BIT,a.NEAREST));let rt=!0;for(let ve=1;ve<=q&&rt;ve++)rt=Be(Re[ve-1],fe[ve-1],Ie[ve-1],Re[ve],fe[ve],Ie[ve],1,0,0,0,!0);if(rt&&me>.3){const ve=X1(q);rt=Be(Re[q],fe[q],Ie[q],ve,fe[q],Ie[q],2,me,1,0,!0)&&Be(ve,fe[q],Ie[q],Re[q],fe[q],Ie[q],2,me,0,1,!0)}rt?L.bits&&Re[q]?.t&&!Uc()&&(Sr={...L,tw:l,th:c,sc:f,blPyW:sn,blPyH:cn,k:q,bits:L.bits.slice()}):q=0}let re=U.length-1;for(;re>=0&&!U[re].active;)re--;if(re>=0){const ce=U[re];Ge=ir[re],Ue=!0,Q[0]=ce.px0,Q[1]=ce.pb0,Q[2]=ce.w,Q[3]=ce.h}else Ge=d,Ue=p,Q[0]=_,Q[1]=h,Q[2]=g,Q[3]=w;if(Bn(),Xe.set(s.subarray(m*P,(m+1)*P)),Xe[0]=L.px0/f,Xe[1]=L.py0/f,Xe[2]=L.w/f,Xe[3]=L.h/f,Xe[4]=0,Xe[5]=4,Xe[6]=0,Xe[7]=0,Xe[8]=1,Xe[9]=1,Xe[10]=1,B)Xe[12]=L.px0/l,Xe[13]=(L.pb0+L.h)/c,Xe[14]=L.w/l,Xe[15]=-L.h/c;else{const ce=1<<q,me=Re[q].w,fe=Re[q].h;Xe[12]=0,Xe[13]=L.h/(ce*fe),Xe[14]=L.w/(ce*me),Xe[15]=-L.h/(ce*fe)}Xe[20]=Xe[21]=Xe[22]=Xe[23]=0,Xe.fill(0,32,40),Fo(4),C0(1),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,B?kr[M]:Re[q].t),Ip(Xe),a.drawArraysInstanced(a.TRIANGLES,0,6,1),a.bindTexture(a.TEXTURE_2D,$r||be),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,be),m++;continue}if(G===8){let L=Math.round(s[m*P+12]);L<0&&(L=0),m+1+L>e&&(L=e-m-1);const M=m*P;if(L<=0||s[M+11]<=.001||s[M+2]<=0||s[M+3]<=0){m+=1+L;continue}si=!0;const B=Sn(),q=Math.max(s[M+7],0),re=Math.max(s[M+14],0),ce=q*3+re+4;let me=s[M],fe=s[M+1],Ie=s[M]+s[M+2],rt=s[M+1]+s[M+3],ve=1e9,Qt=1e9,fo=-1e9,Tn=-1e9,Vr=!1,Jt=!1;for(let Ye=m+1;Ye<m+1+L;Ye++){const _e=Ye*P,mo=Math.round(s[_e+5]);if(mo===12||s[_e+2]<=0||s[_e+3]<=0)continue;mo!==17&&s[_e+32]!==0&&(Vr=!0);const za=mo===0&&s[_e+23]<-.5&&s[_e+21]===0&&s[_e+22]===0,ki=mo===2?Math.abs(s[_e+7])*3+(s[_e+20]<=-2.5?14:2):za?s[_e+23]<=-2.5?14:9:1,ho=s[_e]-ki,Ze=s[_e+1]-ki,Wf=s[_e]+s[_e+2]+ki,Kf=s[_e+1]+s[_e+3]+ki;ho<me&&(me=ho),Ze<fe&&(fe=Ze),Wf>Ie&&(Ie=Wf),Kf>rt&&(rt=Kf),ho<ve&&(ve=ho),Ze<Qt&&(Qt=Ze),Wf>fo&&(fo=Wf),Kf>Tn&&(Tn=Kf),Jt=!0}if(!Jt){m+=1+L;continue}let ur=s[M]-ce,yt=s[M+1]-ce,Mi=s[M]+s[M+2]+ce,jn=s[M+1]+s[M+3]+ce;if(!Vr&&s[M+32]===0){const Ye=q*3+2;if(ur=Math.max(ur,ve-Ye),yt=Math.max(yt,Qt-Ye),Mi=Math.min(Mi,fo+Ye),jn=Math.min(jn,Tn+Ye),Mi<=ur||jn<=yt){m+=1+L;continue}}else ur=me-ce,yt=fe-ce,Mi=Ie+ce,jn=rt+ce;const Ba=Math.floor(ur*B)/B,Sd=Math.floor(yt*B)/B,Oa=Math.min(Math.max(1,Math.ceil((Mi-Ba)*B)),Math.max(rn(),2048)),Rn=Math.min(Math.max(1,Math.ceil((jn-Sd)*B)),Math.max(nn(),2048));if(O&&!U.length&&!Vi(X||(X=Oc(Yo(e))),m,O)){for(let Ye=m+1;Ye<=m+L;Ye++){const _e=s[Ye*P+20]|0;_e>0&&_e<=Wr&&!Ke.get(_e)?.tex&&(Vt=!0)}(!lt||Oa>on||Rn>ln)&&(a.activeTexture(a.TEXTURE2),jp(Oa,Rn),Bn()),m+=1+L;continue}jp(Oa,Rn);const $v=Je;a.bindFramebuffer(a.FRAMEBUFFER,lt[0].fb),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,be),a.viewport(0,0,Oa,Rn),a.enable(a.SCISSOR_TEST),a.scissor(0,0,Oa,Rn),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),Gi=Ba,zi=Sd,ni=Oa/B,ai=Rn/B,ii=Rn,Et++;let Ga=m+1,B_=m+1+L;for(;Ga<B_;){const Ye=s[Ga*P+20]|0,_e=Math.round(s[Ga*P+5]);if(_e===5||_e===6||_e===8||_e===9||_e===12||_e===14||_e===15||Ye<0){Ga++;continue}const mo=Ii(_e);let za=Ga+1;for(;za<B_&&(s[za*P+20]|0)===Ye;){const Ze=Math.round(s[za*P+5]);if(Ze===5||Ze===6||Ze===8||Ze===9||Ze===12||Ze===14||Ze===15||(mo?Ze!==_e:Ii(Ze)))break;za++}let ki=be,ho=1;if(Ye>Wr){const Ze=$i(Ye);if(!Ze||!Ze.tex){Ga=za;continue}ki=Ze.tex}else if(Ye>0){const Ze=Ke.get(Ye);Ze&&Ze.tex?(ki=Ze.tex,ho=Ze.mips||1):Vt=!0}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ki),Fo(mo?_e:yr),C0(ho),ba(Ga,za-Ga),Ga=za}const uo=[Oa,Oa+1>>1,(Oa+1>>1)+1>>1],po=[Rn,Rn+1>>1,(Rn+1>>1)+1>>1],O_=q*B;let{k:gt,sg:Dd}=ko(O_,2,!0);if(O_>.25){a.disable(a.BLEND),bs();let Ye=!0;for(let _e=1;_e<=gt&&Ye;_e++)Ye=Be(lt[_e-1],uo[_e-1],po[_e-1],lt[_e],uo[_e],po[_e],1,0,0,0);Ye&&Dd>.3&&(Ye=Be(lt[gt],uo[gt],po[gt],lt[3],uo[gt],po[gt],2,Dd,1,0)&&Be(lt[3],uo[gt],po[gt],lt[gt],uo[gt],po[gt],2,Dd,0,1)),Ye||(gt=0)}else gt=0;Gi=0,zi=0,ni=0,ai=0,ii=0,Je=lt[gt].t;const zf=lt[gt].w,qf=lt[gt].h,Xf=1<<gt;bt[0]=B/Xf/zf,bt[1]=-B/Xf/qf,bt[2]=-(Ba*B)/Xf/zf,bt[3]=(Rn+Sd*B)/Xf/qf,et[0]=.5/zf,et[1]=.5/qf,et[2]=(uo[gt]-.5)/zf,et[3]=(po[gt]-.5)/qf,Bn(),Fo(8),ba(m,1),Je=$v,a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Je||be),m+=1+L;continue}const Y=G===9,H=I>=0&&G!==6&&Ii(G),te=I===0&&G===0&&Ss(m)&&dp(),de=I===0&&!te,oe=de?A0(G,m*P):G;let le=oe;de&&(oe===16||oe===1)&&os(m*P,f)&&(le=oe===16?R:b);const Te=E&&I>=0?E[m]:0;let ie=m+1;for(;ie<e&&(s[ie*P+20]|0)===I;){const L=Math.round(s[ie*P+5]);if(L===8||L===14||L===15||L===9!==Y||(I<0||H?L!==G:!Y&&Ii(L))||I===0&&G===0&&Ss(ie)!==te||de&&(G===0||G===11)&&A0(G,ie*P)!==oe||I>=0&&(E?E[ie]:0)!==Te)break;le!==oe&&!os(ie*P,f)&&(le=oe),ie++}if(I<0){const L=I!==k;si=!0,F<0&&(F=m);const M=L&&i&&!U.length&&jo.get(m);if(M&&M.end===ie&&!Rs.has(I)&&nu(M.m,2)){k=I,S=!1,m=ie;continue}if(D||(D=!0,ih(F,e)),I!==k&&(S=bg(m,ie,e,y,t,r,n,K,E),k=I,S&&U.length===0&&Xc>=0&&Rs.has(I)&&(zc.add(Xc),T.set(I,{bt:Je,map:Float32Array.from(bt),uvc:Float32Array.from(et)}))),S){U.length===0&&Kp(m,ie,ms,Lr,L);const B=G===6&&s[m*P+23]>0;if(G===6&&!B){let q=m;for(;q<ie;){const re=yc(q*P);let ce=q+1;for(;ce<ie&&yc(ce*P)===re;)ce++;Fo(Oi(re,_o[re],v)),ba(q,ce-q),q=ce}}else{const q=G===6?6:Ii(G)?G:yr;Fo(q),ba(m,B?1:ie-m)}}m=ie;continue}const ue=ie;if(te){for(;m<ie&&s[m*P+11]===0;)m++;if(m===ie)continue;for(;s[(ie-1)*P+11]===0;)ie--}if(Ue&&O&&U.length===0&&!Y&&G!==17&&(I===0||I>Wr||Ke.get(I)?.tex)){const L=X||(X=Oc(Yo(e)));let M=!1;for(let B=m;B<ie;B++)if(Vi(L,B,O)){M=!0;break}if(!M){m=ue;continue}}let pe=!1,Ne=null,ut=null,Fe=null;if(Te<0){const L=T.get(Te);L&&(Ne=Je,ut=Float32Array.from(bt),Fe=Float32Array.from(et),Je=L.bt,bt.set(L.map),et.set(L.uvc),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Je||be),Et++,pe=!0)}const $e=()=>{pe&&(Je=Ne,bt.set(ut),et.set(Fe),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Je||be),Et++)};te?(nt=$n,Ht($n),a.uniform2f(Xl,l/f,c/f),a.uniform1f(Wl,f),a.uniform1f(Kl,c-kc()),a.uniform1i(Hl,Mp())):(de&&H&&(le=Oi(le,_o[le],v)),Fo(H?le:yr));const dt=Y?null:$i(I),A=Z===0||I>hf&&I<=We,C=!dt||!dt.tex?null:A?dt.tex:zv(ne[Z],I,dt);if(!Y&&I>Wr&&!C){I>We&&(Vt=!0),$e(),m=ue;continue}!Y&&I>0&&I<=Wr&&!C&&(Vt=!0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,C||be),te||C0(C&&I>0&&I<=Wr&&dt&&dt.mips?dt.mips:1),Y?(a.enable(a.BLEND),a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),ba(m,ie-m),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)):I===0?Ag(m,ie,e):ba(m,ie-m),$e(),m=ue}zc.clear(),U.length>0&&(Ge=d,Ue=p,Q[0]=_,Q[1]=h,Q[2]=g,Q[3]=w,a.bindFramebuffer(a.FRAMEBUFFER,Ge)),(i||U.length>0)&&a.disable(a.SCISSOR_TEST),Ue=!1}const xe=new Map,hf=8388608,to=e=>e.kind===1||e.kind===6;function cl(e){e.inPicture&&!V&&Ae(e.wid,()=>{Dt=tn=-1,tt=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Zs(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Os(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!V&&!e.doc.hidden&&Ae(e.wid,()=>K0(e.wid)))}function _f(){for(const e of xe.values())if(e.wid===Z&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function Yg(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const i=it();if((i?e.wgpuView:e.tex&&e.context===a&&e.glGen===Tr)&&!e.videoDirty)return e.videoValid;try{if(i){if(!A_(e,t))return!1}else{if(!a||a.isContextLost()||r>ca||n>ca||(a.activeTexture(a.TEXTURE1),(!e.tex||e.context!==a||e.glGen!==Tr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=a,e.glGen=Tr,e.tex=Ed(),!e.tex)))return!1;a.bindTexture(a.TEXTURE_2D,e.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t)}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Ma++,!0}function oh(e,t){if(!xe.size)return t();Rr=$.width,Ar=$.height,kn=se;const r=Yo(e),n=[],i=s;for(const o of xe.values())to(o)&&o.wid===Z&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],c=l*P,f=xe.get(i[c+20]-hf);if(!f||!to(f)||f.wid!==Z||f.clip.style.display==="none")continue;const u=Math.max(0,i[c],i[c+16]),d=Math.max(0,i[c+1],i[c+17]),p=Math.min(Rr/se,i[c]+i[c+2],i[c+18]),_=Math.min(Ar/se,i[c+1]+i[c+3],i[c+19]);if(!(p<=u||_<=d))for(const[h,g]of r.tidAt){if(g[0]<=l||r.kind[g[0]]!==5&&r.kind[g[0]]!==6)continue;const w=im(r,h,e,se,null);if(!w||p<=w[0]||u>=w[2]||_<=w[1]||d>=w[3])continue;const m=f.videoRect,v=!!f.inPicture;f.sampled=!0,f.videoRect=[u,d,p-u,_-d],f.inPicture=f.videoValid=Yg(f),v!==f.inPicture&&(Dt=tn=-1,f.inPicture||Ma++),It&&!tt&&(v!==f.inPicture||f.inPicture&&f.videoDirty)&&(St.push(f.videoRect),m&&lr&&St.push(m)),f.videoDirty=f.doc.hidden,f.inPicture&&n.push(l);break}}for(const o of xe.values())if(!(o.wid!==Z||!o.videoRect||o.sampled)){if(o.inPicture&&(Dt=tn=-1,Ma++),o.inPicture&&It&&!tt){const[l,c,f,u]=o.videoRect;St.push(o.videoRect),lr&&St.push([l+ci/se,c+fi/se,f,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=i[o*P+5]=4;try{return t()}finally{for(const o of n)i[o*P+5]=9,r.f32===i&&(r.kind[o]=9)}}function lh(e,t,r){t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null;const n=(o,l)=>{if(t.frameRequest=null,t.frameRaf=null,V||!xe.has(e)){t.frameGoing=!1;return}const c=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;c!==t.frameStamp&&(t.frameStamp=c,Os(t)),Ft(e),!V&&!r.paused&&!r.ended&&xe.has(e)?i():t.frameGoing=!1},i=()=>{if(V){t.frameGoing=!1;return}r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback(n):t.frameRaf=requestAnimationFrame(n)};r.addEventListener("playing",()=>{!V&&!t.frameGoing&&(t.frameGoing=!0,i())})}function sh(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=null,e.frameGoing=!1}const jg=-5,Gs=-6;function ch(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function $g(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?jg:Gs}const zs=(e,t,r)=>!V&&xe.get(e)===t&&t.camGen===r;function gf(e){const t=e.stream;e.stream=null,ch(t),sh(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,cl(e)}function fh(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&Ae(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function qs(e,t,r){gf(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Ra(e,t,-1),Ft(e)}function uh(e,t){const r=++t.camGen;gf(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,fh(t),Ft(e);const n=na.navigator||(typeof navigator<"u"?navigator:null),i=n?n.mediaDevices:null;if(na.isSecureContext===!1||!i||typeof i.getUserMedia!="function"){qs(e,t,Gs);return}const o=l=>{try{return Promise.resolve(i.getUserMedia(l))}catch(c){return Promise.reject(c)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(zs(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!zs(e,t,r)){ch(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{zs(e,t,r)&&t.stream===l&&qs(e,t,Gs)})}catch{}let c;try{c=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{c=void 0}t.mirrored=c==="user"?!0:c==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,fh(t),t.el.srcObject=l;const f=()=>{zs(e,t,r)&&t.stream===l&&qs(e,t,Gs)};let u;try{u=t.el.play?.()}catch{f();return}u&&typeof u.catch=="function"&&u.catch(f),Ft(e)},l=>{zs(e,t,r)&&qs(e,t,$g(l))})}let dh=0,Qg=0,zn=null;function Nu(){if(!zn){zn=De.createElement("div"),zn.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",De.body.insertBefore(zn,De.body.firstChild);const e=$||De.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return zn}const Jg=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),Zg=`<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};Object.defineProperty(window,'mbuiHost',{configurable:true,get:function(){return window.invarHost},set:function(v){window.invarHost=v}});addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>`,Iu=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},ph=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of xe.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Iu(t),x.requestFrame())};window.addEventListener("message",ph);const xf=e=>`${x.siteName||"mbui"}-preview-${e}`,ex=e=>e.startsWith(xf("")),Bu=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},vf=(e,t)=>{e.bridged!==!1&&Bu(e,{said:JSON.stringify(t)})},tx=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},rx=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),nx=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Bu(e,{gone:t.id})):t.type==="socket"?vf(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?vf(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?vf(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&vf(e,{p:"sendBinary",sid:t.sid,b64:tx(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Bu(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},ro=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},bf=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:xf("nav"),action:t,path:r},e.origin)},mh=e=>{if(!(typeof e.data?.type!="string"||!ex(e.data.type)))for(const t of xe.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(xf("").length);if(r==="ready"&&!t.port){const{port1:n,port2:i}=new MessageChannel;t.port=n,n.onmessage=o=>nx(t,o.data),e.source.postMessage({type:xf("port"),streams:!0},t.origin,[i])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",mh);let Ta=null,xn=[];const ax=e=>e.kind===3&&e.seen&&e.touch!=="through",Ou=()=>{if(!$||!Dl)return;const e=[...xe.values()].filter(r=>(r.wid||0)===Z&&ax(r));$.style.pointerEvents=e.length?"none":"",e.length&&!Ta&&(Ta=De.createElement("div"),Ta.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",De.body.insertBefore(Ta,Nu()),Dl(Ta));const t=e.flatMap(r=>r.covers);for(;xn.length>t.length;)xn.pop().remove();t.forEach(([r,n,i,o],l)=>{xn[l]||(xn[l]=De.createElement("div"),xn[l].style.cssText="position:fixed;z-index:2;touch-action:none",De.body.appendChild(xn[l]),Dl(xn[l])),Object.assign(xn[l].style,{left:r+"px",top:n+"px",width:i-r+"px",height:o-n+"px"})})},wf=e=>{(e===0||Ei(e))&&Ae(e,Ou)};x.viewSiteNext=e=>{const t=xe.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=xe.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},x.viewSiteHead=(e,t,r,n)=>{const i=xe.get(e);!i||i.kind!==3||ro(i,{id:t,head:{status:r,headers:JSON.parse(n)}})},x.viewSiteChunk=(e,t,r)=>{const n=xe.get(e);if(!n||n.kind!==3)return;const i=new Uint8Array(r);ro(n,{id:t,chunk:i},[i.buffer])},x.viewSiteEnd=(e,t,r)=>{const n=xe.get(e);!n||n.kind!==3||ro(n,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=xe.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=xe.get(e);r&&r.kind===3&&bf(r,"go",t)},x.viewTell=(e,t,r)=>{const n=xe.get(e);if(n&&t===5){n.clip.style.zIndex=String(++dh);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",wf(n.wid||0);else if(t===4){const i=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<i.length;o+=4)n.covers.push(i.slice(o,o+4));wf(n.wid||0)}else if(t===7){const[i,o,l,c,f]=JSON.parse(r);if(o==="open")ro(n,{type:"socket-open",sid:i,protocol:l});else if(o==="text")ro(n,{type:"socket-message",sid:i,text:l});else if(o==="binary"){const u=rx(l);ro(n,{type:"socket-message",sid:i,binary:u},[u.buffer])}else o==="close"&&ro(n,{type:"socket-close",sid:i,code:l,reason:c,failed:f})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),Iu(n))};const Ra=(e,t,r)=>{t.ready||!xe.has(e)||(t.ready=!0,Le(Vd,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==6&&!(e===3&&x.siteFrame)||e===6&&t!=="front"&&t!=="back")return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const c=t.indexOf(`
`),f=t.slice(c+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(f)?null:JSON.parse(f)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(p=>p==="media_ask"||p==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,c),!d||/[\r\u0000]/.test(t))return 0}const n=++Qg,i=c=>(De||document).createElement(c),o=i("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===6?"#000":"#fff");const l={kind:e,clip:o,wid:Z,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(Jg(l),e===1){const c=i("video");c.playsInline=!0;for(const f of["loadeddata","seeked","emptied","error","resize"])c.addEventListener(f,()=>Os(l));c.style.cssText="position:absolute;object-fit:fill",c.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=c.duration*1e3,l.info[3]=c.videoWidth,l.info[4]=c.videoHeight,Ft(n)}),c.addEventListener("loadeddata",()=>{l.info[6]=1,Ra(n,l,1),Ft(n)}),c.addEventListener("error",()=>{l.state<0||(l.state=c.error?.code===4||c.error?.code===3?-4:-1,Ra(n,l,-1),Ft(n))});for(const f of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])c.addEventListener(f,()=>Ft(n));c.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const f=l.pendingSeek;l.pendingSeek=null;const u=Math.max(0,f.ms/1e3);f.near&&typeof c.fastSeek=="function"?c.fastSeek(u):c.currentTime=u}Ft(n)}),lh(n,l,c),l.el=c,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=f=>{const u={id:++l.nextRead,offset:f,length:4194304};l.reads.push(u),l.waiting.set(u.id,u),l.ready||Le(Vd,n,0),x.requestFrame()},l.ask(0)}else if(e===6){const c=i("video");c.muted=!0,c.playsInline=!0,c.autoplay=!0,c.setAttribute("muted",""),c.setAttribute("playsinline",""),c.style.cssText="position:absolute;object-fit:cover";for(const d of["loadeddata","emptied","resize"])c.addEventListener(d,()=>Os(l));l.id=n,c.addEventListener("error",()=>{l.stream&&xe.get(n)===l&&qs(n,l,Gs)});const f=()=>{!l.stream||!c.videoWidth||!c.videoHeight||(l.info[3]=c.videoWidth,l.info[4]=c.videoHeight,Ft(n))};c.addEventListener("loadedmetadata",f),c.addEventListener("resize",f);const u=()=>{!l.stream||c.error||l.state===1||!(c.readyState>=2)||!(c.videoWidth>0)||!(c.videoHeight>0)||(l.state=1,l.info[3]=c.videoWidth,l.info[4]=c.videoHeight,l.info[6]=1,Ra(n,l,1),Ft(n))};c.addEventListener("loadeddata",u),c.addEventListener("playing",u),lh(n,l,c),l.el=c,l.front=t==="front",l.mirrored=l.front,l.camGen=0,l.stream=null}else if(e===3){const c=i("iframe");c.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const f=new URL(x.siteFrame,location.href);l.origin=f.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},f.searchParams.set("n",l.nonce),f.searchParams.set("path",t),c.src=f.href,c.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ra(n,l,1),Ft(n)}),c.addEventListener("error",()=>{l.state=-1,Ra(n,l,-1),Ft(n)}),l.el=c}else{const c=i("iframe");c.setAttribute("sandbox","allow-scripts"),c.style.cssText="position:absolute;border:0;background:#fff",c.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ra(n,l,1),l.there=!0,Iu(l),Ft(n)}),c.addEventListener("error",()=>{l.state=-1,Ra(n,l,-1),Ft(n)}),l.said=[],l.scripts=[],l.there=!1,c.srcdoc=Zg+t,l.info[5]=new TextEncoder().encode(t).length,l.el=c}return o.appendChild(l.el),o.style.zIndex=String(++dh),l.layer=Nu(),l.doc=De,l.layer.appendChild(o),xe.set(n,l),e===6&&uh(n,l),n},x.viewPlace=(e,t,r,n,i,o,l,c,f,u,d=0,p=0,_=0,h=0)=>{const g=xe.get(e);if(!g)return;const w=Nu();if(g.layer!==w){const T=g.wid||0;if(to(g)&&cl(g),g.wid=Z,g.layer=w,g.doc!==De)if(g.doc=De,g.kind===3){g.port&&(g.port.close(),g.port=null);try{const k=new URL(g.el.src,location.href);k.searchParams.set("path",g.at&&g.at.path||"/"),g.el.src=k.href}catch{}}else g.kind===2&&(g.there=!1);w.appendChild(g.clip),T!==Z&&wf(T)}to(g)&&!u&&g.inPicture&&Os(g),Object.assign(g.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,c-o)+"px",height:Math.max(0,f-l)+"px",display:u?"block":"none"});const m=Math.max(0,Math.min(n,i)/2),v=1.5/(se||1),R=T=>{const k=Math.min(Math.abs(T),m);if(!(k>0))return 0;const S=T<0?0:Math.min(Math.max((m-k)/(.25*k),0),1),D=2+.8284271247461903*S,F=Math.min(k*(1+.25*S),m),U=(Math.SQRT2*F*(1-2**(-1/D))*.995-v)/(Math.SQRT2-1);return Math.max(0,Math.min(U,k*(1-1.5*Math.sqrt(v/k))))},b=[d,p,_,h].map(R),y=b.some(T=>T>0);g.kind===6&&g.mirrored&&b.splice(0,4,b[1],b[0],b[3],b[2]);const E=g.scale||1;if(Object.assign(g.el.style,{left:t-o+"px",top:r-l+"px",width:n/E+"px",height:i/E+"px",borderRadius:y?b.map(T=>T/E+"px").join(" "):"",overflow:y?"hidden":""}),(g.kind===3||g.kind===6)&&(g.placed=[t,r,n,i,o,l,c,f,u,d,p,_,h]),g.kind===3&&(g.el.style.transform=E===1?"":`scale(${E})`,g.seen=u&&c>o&&f>l?[o,l,c,f]:null,Ou()),u&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const T=se||1,k=g.el.getBoundingClientRect(),S=g.clip.getBoundingClientRect(),D=$||(De||document).querySelector("canvas"),F=D?D.getBoundingClientRect():{left:0,top:0},U=W=>W.toFixed(4),j=(na.getComputedStyle?na:window).getComputedStyle(g.el),K=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(W=>parseFloat(j[W])||0);x.log(`VIEWAT ${e} ${U((k.left-F.left)*T)} ${U((k.top-F.top)*T)} ${U(k.width*T)} ${U(k.height*T)} ${U((S.left-F.left)*T)} ${U((S.top-F.top)*T)} ${U((S.right-F.left)*T)} ${U((S.bottom-F.top)*T)} ${U(Math.max(...K)*T)} ${K.map(W=>U(W*T)).join(" ")}`)}},x.viewClose=e=>{const t=xe.get(e);t&&(xe.delete(e),t.still=null,t.grab=void 0,t.kind===1&&(sh(t),cl(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===6&&(t.camGen++,gf(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),wf(t.wid||0))},x.viewControl=(e,t,r)=>{const n=xe.get(e);if(n&&n.kind===3){t===5?bf(n,"back"):t===6?bf(n,"forward"):t===7?bf(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&x.viewPlace(e,...n.placed));return}if(n&&n.kind===6){if(t===30){const o=r>0;o!==n.front&&(n.front=o,uh(e,n));return}if(t!==21&&t!==22&&t!==23)return}else if(!n||n.kind!==1)return;const i=(o,l)=>{const c=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(c):n.el.currentTime=c};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,i(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,i(r,o))}else if(t===4)n.el.playbackRate=r;else if(t===10)n.el.volume=Math.max(0,Math.min(1,r));else if(t===21||t===22){const o=t===21?hh(n):null;n.still=o&&o.length?o:null,n.grab=n.still?"2":"-1",Le(Yd,e,n.still?1:-1),Ui.delete(Yd+":"+e)}else t===23&&(n.grab=void 0,n.still=null)},x.viewText=(e,t)=>{const r=xe.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},x.viewStill=e=>{const t=xe.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return hh(t)};function hh(e){if(!e||!e.el||typeof document>"u")return new Uint8Array(0);const t=e.el,r=(t.tagName||"").toUpperCase();if(r!=="VIDEO"&&r!=="CANVAS")return new Uint8Array(0);if(r==="VIDEO"&&typeof t.readyState=="number"&&t.readyState<2)return new Uint8Array(0);const n=r==="VIDEO"?t.videoWidth|0:t.width|0,i=r==="VIDEO"?t.videoHeight|0:t.height|0;if(n<=0||i<=0)return new Uint8Array(0);try{const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)return new Uint8Array(0);e.kind===6&&e.mirrored&&(l.translate(n,0),l.scale(-1,1)),l.drawImage(t,0,0,n,i);const c=o.toDataURL("image/png"),f=c.indexOf(",");if(f<0)return new Uint8Array(0);const u=atob(c.slice(f+1)),d=new Uint8Array(u.length);for(let p=0;p<u.length;p++)d[p]=u.charCodeAt(p);return d}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=xe.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,i=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=i+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const Gu=new Float64Array(10);function Ft(e){const t=xe.get(e);if(!t)return;const r=x.viewInfo(e,Gu);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,i)=>n===Gu[i])||(t.stoodState=r,t.stoodSaid=Array.from(Gu),Le(a1,e,0))}x.viewReadNext=(e,t)=>{const r=xe.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},x.viewReadAnswer=(e,t,r,n,i)=>{const o=xe.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!i||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Ra(e,o,-1),Ft(e);return}const c=new Uint8Array(r);if(o.parts.push(c),o.have+=c.length,l.got=(l.got||0)+c.length,o.info[5]=o.have,Ft(e),n>=0&&(o.total=n),!i){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const Ke=new Map;let zu=0;function ix(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),i=r.getUint32(12,!0);return n<=0||i<=0||n>16384||i>16384||n*i*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:i,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*i*4)}}function _h(e,t,r,n,i,o,l,c){const f=t*r,u=f*2;for(let d=l;d<c;d++){const p=d*r,_=(d+1)*r,h=Math.floor(p/o),g=Math.floor((_-1)/o),w=d*i*4;for(let m=0;m<i;m++){const v=m*t,R=(m+1)*t,b=Math.floor(v/i),y=Math.floor((R-1)/i),E=b===y?t:(b+1)*i-v,T=b===y?0:R-y*i;let k=0,S=0,D=0,F=0;for(let X=h;X<=g;X++){const I=X*o>p?X*o:p,Y=((X+1)*o<_?(X+1)*o:_)-I,H=X*t*4,te=H+b*4;let de=e[te]*E,oe=e[te+1]*E,le=e[te+2]*E,Te=e[te+3]*E;if(b+1<y){let ie=0,ue=0,pe=0,Ne=0;for(let ut=b+1;ut<y;ut++){const Fe=H+ut*4;ie+=e[Fe],ue+=e[Fe+1],pe+=e[Fe+2],Ne+=e[Fe+3]}de+=ie*i,oe+=ue*i,le+=pe*i,Te+=Ne*i}if(y>b){const ie=H+y*4;de+=e[ie]*T,oe+=e[ie+1]*T,le+=e[ie+2]*T,Te+=e[ie+3]*T}k+=de*Y,S+=oe*Y,D+=le*Y,F+=Te*Y}let U=Math.floor((F*2+f)/u);U>255&&(U=255);let j=Math.floor((k*2+f)/u),K=Math.floor((S*2+f)/u),W=Math.floor((D*2+f)/u);j>U&&(j=U),K>U&&(K=U),W>U&&(W=U);const O=w+m*4;n[O]=j,n[O+1]=K,n[O+2]=W,n[O+3]=U}}}function Zv(e,t,r,n,i){const o=new Uint8Array(n*i*4);if(n<=t&&i<=r)return _h(e,t,r,o,n,i,0,i),o;const l=t/n,c=r/i;for(let f=0;f<i;f++){const u=(f+.5)*c-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,_=u<0||u>=r-1?0:u-d,h=1-_,g=d*t*4,w=p*t*4,m=f*n*4;for(let v=0;v<n;v++){const R=(v+.5)*l-.5,b=R<0?0:R>=t?t-1:Math.floor(R),y=b+1<t?b+1:t-1,E=R<0||R>=t-1?0:R-b,T=1-E,k=g+b*4,S=g+y*4,D=w+b*4,F=w+y*4,U=T*h,j=E*h,K=T*_,W=E*_;let O=Math.round(e[k+3]*U+e[S+3]*j+e[D+3]*K+e[F+3]*W);O<0?O=0:O>255&&(O=255);const X=m+v*4;for(let I=0;I<3;I++){let G=Math.round(e[k+I]*U+e[S+I]*j+e[D+I]*K+e[F+I]*W);G<0?G=0:G>O&&(G=O),o[X+I]=G}o[X+3]=O}}return o}async function qu(e,t,r,n,i,o){const l=new Uint8Array(n*i*4),c=262144,f=Math.max(1,Math.ceil(r/i)),u=Math.max(1,t*f);if(u<=c){const g=Math.max(1,Math.min(i,Math.floor(c/u)));for(let w=0;w<i;w+=g){if(await new Promise(m=>setTimeout(m,0)),!o())return null;_h(e,t,r,l,n,i,w,Math.min(i,w+g))}return l}const d=t*r,p=d*2,_=Math.max(1,Math.floor(c/Math.max(1,t))),h=new Float64Array(n*4);for(let g=0;g<i;g++){const w=g*r,m=(g+1)*r,v=Math.floor(w/i),R=Math.floor((m-1)/i);h.fill(0);for(let y=v;y<=R;y+=_){if(await new Promise(T=>setTimeout(T,0)),!o())return null;const E=Math.min(R,y+_-1);for(let T=y;T<=E;T++){const k=T*i>w?T*i:w,D=((T+1)*i<m?(T+1)*i:m)-k,F=T*t*4;for(let U=0;U<n;U++){const j=U*t,K=(U+1)*t,W=Math.floor(j/n),O=Math.floor((K-1)/n),X=W===O?t:(W+1)*n-j,I=W===O?0:K-O*n,G=F+W*4;let Y=e[G]*X,H=e[G+1]*X,te=e[G+2]*X,de=e[G+3]*X;if(W+1<O){let le=0,Te=0,ie=0,ue=0;for(let pe=W+1;pe<O;pe++){const Ne=F+pe*4;le+=e[Ne],Te+=e[Ne+1],ie+=e[Ne+2],ue+=e[Ne+3]}Y+=le*n,H+=Te*n,te+=ie*n,de+=ue*n}if(O>W){const le=F+O*4;Y+=e[le]*I,H+=e[le+1]*I,te+=e[le+2]*I,de+=e[le+3]*I}const oe=U*4;h[oe]+=Y*D,h[oe+1]+=H*D,h[oe+2]+=te*D,h[oe+3]+=de*D}}}const b=g*n*4;for(let y=0;y<n;y++){const E=y*4;let T=Math.floor((h[E+3]*2+d)/p);T>255&&(T=255);let k=Math.floor((h[E]*2+d)/p),S=Math.floor((h[E+1]*2+d)/p),D=Math.floor((h[E+2]*2+d)/p);k>T&&(k=T),S>T&&(S=T),D>T&&(D=T);const F=b+y*4;l[F]=k,l[F+1]=S,l[F+2]=D,l[F+3]=T}}return l}function yf(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Aa(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function Xs(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const ox=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function lx(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return ox.some(r=>r.test(t))}async function sx(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const i=t>0?Math.min(t,300):300;return[i,i]}async function gh(e,t){const r=await lx(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,i=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((h,g)=>{o.onload=h,o.onerror=()=>g(new Error("image did not load")),o.src=i}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,c=o.naturalHeight||o.height||0;if(!(l>0&&c>0)){if(!r)throw new Error("image has no size");[l,c]=await sx(n,t)}const f=t>0?Math.min(1,t/Math.max(l,c)):1,u=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(c*f)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(c),blob:n}}finally{URL.revokeObjectURL(i)}}async function Ef(e,t,r){const n=Ke.get(e),i=ArrayBuffer.isView(t);if(i){const o=ix(t);if(o!==null){const l=n.gen=(n.gen||0)+1,c=()=>Ke.get(e)===n&&n.gen===l;if(await Promise.resolve(),!c())return;if(!o.ok){n.state=-1,Le(He,e,-1),x.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(ee==="pending"&&(await x.ready,!c()||V))return;if(ee==="none"){n.state=-1,Le(He,e,-1),x.requestFrame();return}if(ee==="webgpu"){if(!it()){n.state=0,n.lostRecoverable=!0;return}const w=Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||4096,m=r>0?Math.min(r,w):w;let v=o.w,R=o.h,b=o.pixels;if(Math.max(v,R)>m){const T=m/Math.max(v,R);if(v=Math.max(1,Math.min(m,Math.round(o.w*T))),R=Math.max(1,Math.min(m,Math.round(o.h*T))),b=await qu(o.pixels,o.w,o.h,v,R,c),b===null||!c())return;if(!it()){n.state=0,n.lostRecoverable=!0;return}}const y=b!==o.pixels;if(y){const T=vd(n,b.byteLength);if(T==="fallback")return;if(T==="fail"){n.state=-1,Le(He,e,-1),x.requestFrame();return}}const E=R_(v,R,b);if(E?Object.assign(n,{state:1,tex:null,wgpuTex:E.tex,wgpuView:E.view,w:v,h:R,ow:o.w,oh:o.h,mips:E.mips,cpuPixels:b,cpuPixelsOwned:y,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(y&&(Ut=Math.max(0,Ut-b.byteLength)),n.state=-1),!c())return;Le(He,e,n.state),x.requestFrame();return}let f=Hr();if(!f||f.isContextLost&&f.isContextLost()){n.state=-1,n.lostRecoverable=!0,Le(He,e,-1),x.requestFrame();return}const u=yf(f),d=r>0?Math.min(r,u):u;let p=o.w,_=o.h,h=o.pixels;if(Math.max(p,_)>d){const w=d/Math.max(p,_);if(p=Math.max(1,Math.min(d,Math.round(o.w*w))),_=Math.max(1,Math.min(d,Math.round(o.h*w))),h=await qu(o.pixels,o.w,o.h,p,_,c),h===null||!c())return;if(f=Hr(),!f||f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}Aa(f);const g=f.createTexture();if(g){if(f.bindTexture(f.TEXTURE_2D,g),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,p,_,0,f.RGBA,f.UNSIGNED_BYTE,h),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(g),n.state=0,n.lostRecoverable=!0;return}Xs(f)?(f.deleteTexture(g),n.state=-1):Object.assign(n,{state:1,tex:g,w:p,h:_,ow:o.w,oh:o.h,mips:cs(p,_),bytes:t,blob:null,maxPx:r,lostRecoverable:!1})}else{if(f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!c())return;const u=Hr();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!c())return;Le(He,e,n.state),x.requestFrame();return}}try{const o=i?new Blob([t]):t;let l,c,f,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:c,oh:f,blob:u}=await gh(o,r));else{let _=null;try{_=await createImageBitmap(o)}catch{_=null}if(_){l=_,c=l.width,f=l.height;const h=Math.max(c,f),g=h<=4096&&r>0&&h<=r*2?1:r>0?Math.min(1,r/h):1;if(g<1){const w=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(c*g)),resizeHeight:Math.max(1,Math.round(f*g)),resizeQuality:"high"});l.close(),l=w}}else({bmp:l,ow:c,oh:f,blob:u}=await gh(o,r))}if(!Ke.has(e)||ee==="pending"&&(await x.ready,!Ke.has(e)||V))return l.close();if(ee==="none"){l.close(),n.state=-1,Le(He,e,-1),x.requestFrame();return}if(ee==="webgpu"){if(!it()){l.close(),n.state=0,n.lostRecoverable=!0;return}const _=l.width*l.height*4;n.blob=u,n.maxPx=r;const h=vd(n,_);if(h==="fallback"){l.close();return}if(h==="fail"){l.close(),n.state=-1,Le(He,e,-1),x.requestFrame();return}const g=Dv(l),w=g?Mv(l):null;l.close(),!g||!w?(Ut=Math.max(0,Ut-_),g&&g.tex&&Zs(g.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:g.w,h:g.h,ow:c,oh:f,mips:g.mips,cpuPixels:w,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Le(He,e,n.state),x.requestFrame();return}const d=Hr(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:p,w:l.width,h:l.height,ow:c,oh:f,mips:cs(l.width,l.height),blob:u,maxPx:r}),l.close()}catch{if(!Ke.has(e))return;n.state=-1}Le(He,e,n.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++zu;return Ke.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>Ef(r,n,t)).catch(()=>{const n=Ke.get(r);!n||n.state!==0||(n.state=-1,Le(He,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++zu;return Ke.set(r,{state:0}),Ef(r,e,t),r},x.imageInfo=(e,t)=>{const r=Ke.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=Ke.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const c=r.w*r.h*4;if(r.cpuPixels.length<c)return 0;for(let f=0;f<c;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const n=Hr();if(!n)return 0;const i=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const c=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,c);for(let f=0;f<c.length;f++)t[f]=c[f]}return n.bindFramebuffer(n.FRAMEBUFFER,i),n.deleteFramebuffer(o),l?1:0},x.imageFree=e=>{const t=Ke.get(e);if(t&&(t.wgpuTex&&(Zs(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Ut=Math.max(0,Ut-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Hr();r&&r.deleteTexture(t.tex)}Ke.delete(e),Ui.delete(He+":"+e),Ti(e)};const Xu=4096,fl=new Map;let cx=0;x.pdfProvider=null;function xh(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),c=Ke.get(l.id);if(c&&c.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Hr(),n=it()?Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||Xu:r?yf(r):Xu,i=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(i,n,Xu));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const c=Ke.get(t.id);if(!c||c.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){c.state=-1,Le(He,t.id,-1),x.requestFrame();return}if(ee==="pending"){await x.ready;const h=Ke.get(t.id);if(!h||h!==c||h.gen!==t.gen||e.closed||V)return}if(ee==="none"){c.state=-1,Le(He,t.id,-1),x.requestFrame();return}if(ee==="webgpu"){if(!it()){c.state=0,c.lostRecoverable=!0;return}const h=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),g=vd(c,h.byteLength);if(g==="fallback")return;if(g==="fail"){c.state=-1,Le(He,t.id,-1),x.requestFrame();return}const w=R_(l.w,l.h,h);if(!w){Ut=Math.max(0,Ut-h.byteLength),c.state=-1,Le(He,t.id,-1),x.requestFrame();return}const m=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),v=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(c,{state:1,tex:null,wgpuTex:w.tex,wgpuView:w.view,w:l.w,h:l.h,ow:m,oh:v,mips:w.mips,cpuPixels:h,cpuPixelsOwned:!0,lostRecoverable:!1}),Le(He,t.id,1),x.requestFrame();return}const f=Hr();if(!f||f.isContextLost&&f.isContextLost()){c.state=0,c.lostRecoverable=!0;return}Aa(f);const u=f.createTexture();if(!u){if(f.isContextLost&&f.isContextLost()){c.state=0,c.lostRecoverable=!0;return}c.state=-1,Le(He,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,u),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(u),c.state=0,c.lostRecoverable=!0;return}if(Xs(f)){f.deleteTexture(u),c.state=-1,Le(He,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),_=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(c,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:_,mips:cs(l.w,l.h),lostRecoverable:!1}),Le(He,t.id,1),x.requestFrame()},()=>{const l=Ke.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Le(He,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,xh(e)})}function Wu(e,t){const r=fl.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Le(He,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),xh(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++cx,n=typeof AbortController=="function"?new AbortController:null,i={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return fl.set(r,i),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(i.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){i.state=-1,i.pages=-1,Le(gc,r,-1),x.requestFrame();return}i.handle=o.handle!==void 0?o.handle:r,i.pages=o.pages,i.sizes=o.sizes,i.state=1,Le(gc,r,1),x.requestFrame()},()=>{i.closed||(i.state=-1,i.pages=-1,Le(gc,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=fl.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=fl.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const n=++zu,i={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return Ke.set(n,i),Wu(n,i),n},x.pdfClose=e=>{const t=fl.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const i=Ke.get(n.id);i&&i.gen===n.gen&&(i.state=-1,Le(He,n.id,-1))}if(fl.delete(e),Ui.delete(gc+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const Wr=4194304,fx=5e3,ux=2e3,dx=.95,px=60,mx=.04,hx=500,_x=200,gx=10,xx=180,Ot=new Map;let vx=0,Ma=0;const bx=1500;let Tf=!1;const vh=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(Tf=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,n=null;const i=()=>{r||(r=!0,n!==null&&(typeof clearTimeout=="function"&&clearTimeout(n),n=null),t())};typeof setTimeout=="function"&&(n=setTimeout(()=>{n=null,i()},bx));try{e.then(o=>{Tf=!!(o&&o.supported),i()},()=>{i()})}catch{i()}})})();x.h264Here=()=>Tf?1:0;const vn=e=>String(e),bh=3;function qn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),x.requestFrame()}}function wx(e,t,r){const n=r-t/1e3;let i=r-e.lastArrivalMs>=_x;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>hx&&(e.samples=[],e.lows=[],e.holdMs=0,i=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,c={time:r,offset:n,late:0};for(e.samples.push(c);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(c);e.samples[0].time<r-fx;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;c.late=n-f;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-ux;p--)u.push(e.samples[p].late);u.sort((p,_)=>p-_);const d=Math.min(px,u[Math.floor(dx*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*mx),e.lastArrivalMs=r,{base:f,immediate:i}}function Ku(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function yx(e,t){let r=0;for(;r<e.paced.length&&Ku(e,e.paced[r],t);)r++;return r}function wh(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function Ex(e,t,r,n,i){return e<=2?"idle":e>gx||i>xx?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function yh(e,t,r=0){let n=yx(e,t);const i=Ex(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(i==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),i!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=wh(o,t);qn(e,l>0?`d ${vn(o.ts)} ${l}`:`d ${vn(o.ts)}`)}while(i==="overrun"&&n>2);n<=2&&(e.backlogSince=null),i==="catchUp"&&(e.lastCatchUp=t)}}function Eh(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=wh(t,r);qn(e,n>0?`f ${vn(t.ts)} ${t.w} ${t.h} ${n}`:`f ${vn(t.ts)} ${t.w} ${t.h}`)}function Th(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>Tx(e)))}function Tx(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();yh(e,t,1);let r=!1;e.paced.length&&Ku(e,e.paced[0],t)&&(Eh(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&Th(e)}function Rx(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),yh(e,r),n&&e.paced.length&&Ku(e,e.paced[0],r)&&Eh(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Th(e)}function Ax(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Hu(e){const t=e.decodedSinceStart>0;if(Ws(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=bh){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}qn(e,"b")}function Rh(e){if(Ws(e),!e.config||e.closed||!Tf||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const i=n.timestamp;for(;e.inside.length&&e.inside[0]<=i;)e.inside.shift();const o=e.arrivals.get(i);o&&e.arrivals.delete(i);for(const c of e.arrivals.keys())if(c<i)e.arrivals.delete(c);else break;const l=performance.now();Rx(e,{ts:i,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-i/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),Hu(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=bh&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Ws(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&qn(e,"d "+vn(t)),e.inside=[],Ax(e),e.needKey=!0}x.streamOpen=()=>{const e=++vx;return Ot.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},x.streamH264=(e,t,r,n)=>{const i=Ot.get(e);if(!i)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let c="";for(let d=0;d<o.length;d++)c+=l(o[d]);const f=o.length>=4&&o[0]===1?`${r}x${n}:${c}`:null,u=f!==i.configKey;i.configKey=f,i.config=f?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(i.failStreak=0,i.configBad=!1),!i.config||i.configBad?Ws(i):Rh(i)},x.streamFrame=(e,t,r,n)=>{const i=Ot.get(e);if(!i)return;if(i.decoder&&i.decoder.state==="closed"&&Hu(i),!i.decoder&&(!r||!i.config||i.configBad||!Rh(i))||i.needKey&&!r)return qn(i,"d "+vn(n));i.needKey=!1;const o=performance.now(),l=wx(i,n,o);i.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{i.inside.push(n),i.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{i.inside=i.inside.filter(f=>f!==n),i.arrivals.delete(n),qn(i,"d "+vn(n)),Hu(i);return}i.inside.length>=2&&qn(i,"d "+vn(i.inside.shift()))},x.streamFlush=(e,t)=>{const r=Ot.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Ws(r))},x.streamJpeg=(e,t,r)=>{const n=Ot.get(e);if(!n)return;const i=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(i).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),qn(n,`f ${vn(r)} ${o.width} ${o.height}`)},()=>qn(n,"d "+vn(r))))},x.streamNext=e=>{const t=Ot.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function ul(e){if(!e.shown)return;if(ee==="webgpu"){it()&&A_(e);return}const t=Hr();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown))}x.streamShow=(e,t)=>{const r=Ot.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const i=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==i&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=i.frame,r.shownGen=(r.shownGen||0)+1,Ma++,ul(r)},x.streamClose=e=>{const t=Ot.get(e);if(t){Ws(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(Zs(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Hr();r&&r.deleteTexture(t.tex)}Ot.delete(e),Ma++,Ti(Wr+e)}};const Mx=new Intl.Segmenter(void 0,{granularity:"grapheme"}),ka=document.createElement("canvas").getContext("2d"),Vu=16384,kx=512,Ah=64,xr=new Map,gi=new Map,dl=new Map;let jt=0,pl=0;const Yu=new Map,Mh=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Sa=[];let Ks=0,ze=null;const Sx=512,kh=4*1024*1024,Dx=512,Fx=32,Lx=5,Px=3,Sh=120,Dh=120,Cx=150,vr=new Map;let ml=0;const Xn=new Set;let no=0,ao=0,Fh=0,Da=null;const Fa=document.createElement("canvas"),hl=Fa.getContext("2d",{willReadFrequently:!0});Fa.width=Fa.height=0;let Rf="",Hs="";const ju=e=>{e!==Rf&&(ka.font=e,Rf=e)},Wn=new Set,_l=e=>{const t=e>>8&31;return t?Wn.has(t)?t:0:e&2?Wn.has(3)?3:0:e&4?0:e&16&&Wn.has(2)?2:Wn.has(1)?1:0},gl=new Map,Ux=e=>{const t=gl.get(e)||0;return t>0&&t!==e&&Wn.has(t)?`"mbface${t}", `:""},xl=(e,t,r)=>{const n=r&2?q_:r&4?z_:G_,i=_l(r),o=i&&r&32?$u(r):null,l=o&&zx(i,o)?`"mbface${i}${o.suffix}", `:"",c=i&&r&64&&qx(i)?`"mbface${i}n", `:"",f=i?Ux(i):"";return`${r&1?"italic ":""}${t} ${e}px ${i?`${l}${c}"mbface${i}", ${f}${n}`:n}`},La=new Map,bn=new Map,io=[{suffix:"t",feats:'"tnum" 1',kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',kind:3,faces:new Map,cjk:new Map}],$u=e=>io[e&64?1:0],Lh=e=>{if(!(e&32))return!1;const t=_l(e);return t!==0&&$u(e).faces.get(t)===!0},Nx=(e,t,r)=>{const n=js(e,t);return n.featureSettings=n.featureSettings?`${n.featureSettings}, ${r.feats}`:r.feats,n},Qu=(e,t,r)=>{try{return new FontFace(`mbface${e}${r.suffix}`,t.src,Nx(e,t.weight,r))}catch{return null}},Ix=e=>io.filter((t,r)=>t.faces.has(e)||r===0&&e<Vs),Ph=(e,t,r)=>Promise.all(r.map(n=>{const i=Qu(e,t,n);return i?i.load().then(()=>[n,i],()=>[n,null]):[n,null]})),Ch=(e,t,r,n,i)=>{for(const[o,l]of r)l&&wl(e,t,o.kind,l,n,i)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},Bx=(e,t,r,n,i)=>{const o=Qu(e,t,r);return o?o.load().then(()=>wl(e,t,r.kind,o,n,i),()=>!1):Promise.resolve(!1)},Ox=(e,t,r,n,i)=>{(Lt.get(e)||0)===r&&(n?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(n||i)&&(bl(e),br(),x.requestFrame()))},Gx=(e,t,r)=>{const n=Pa.get(e);return(n||[]).map(([i,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let c;try{c=new FontFace(`mbface${e}${t.suffix}`,i,l)}catch{return Promise.resolve(!1)}return c.load().then(()=>(Lt.get(e)||0)!==r||Pa.get(e)!==n?!1:(yl.get(e).push(c),document.fonts.add(c),!0),()=>!1)})},Af=(e,t,r)=>{const n=Pa.get(e);if(!n)return Promise.resolve([]);const i=t.cjk.get(e);if(i&&i.gen===r&&i.files===n)return i.all;const o=Promise.all(Gx(e,t,r));return t.cjk.set(e,{gen:r,files:n,all:o}),o},zx=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const n=Lt.get(e)||0,i=xi.get(e)||0,o=[...La.get(e)||[]];return Promise.all([Promise.all(o.map(l=>Bx(e,l,t,n,i))),Af(e,t,n)]).then(([l,c])=>{Ox(e,t,n,l.some(Boolean),c.some(Boolean))},()=>{}),!1},qx=e=>{const t=bn.get(e);if(t!==void 0)return t;bn.set(e,!1);const r=Lt.get(e)||0,n=xi.get(e)||0,i=Pa.get(e),o=[...La.get(e)||[]];let l=!1;const c=o.map(f=>{const u=js(e,f.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=new FontFace(`mbface${e}n`,f.src,u);return d.load().then(()=>{wl(e,f,1,d,r,n)&&(bl(e),l=!0)},()=>{})});for(const[f,,u]of i||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=new FontFace(`mbface${e}n`,f,d);c.push(p.load().then(()=>{(Lt.get(e)||0)===r&&Pa.get(e)===i&&(yl.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(c).then(()=>{(Lt.get(e)||0)===r&&(l?(bn.set(e,!0),bl(e),br(),x.requestFrame()):bn.get(e)===!1&&(bn.set(e,!0),br(),x.requestFrame()))},()=>{}),!1},Xx=(e,t,r)=>{La.has(e)||La.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return La.get(e).push(n),n};let Mf=!1,kf=!1;const Vs=7,br=()=>{vi(),Rf=Hs="",xr.clear(),gi.clear(),dl.clear(),jt=0,pl++,ze=null,Ks++,kf=!1,Mf=!0},Wx=e=>{let t=!1;const r=[];for(const[n,i]of gl)i!==e||n===e||(n<Vs?t=!0:r.push(n));return{whole:t,tries:r}},Ju=e=>{const t=e>0&&e<32?Wx(e):{whole:!1,tries:[]};for(const r of t.tries)vl(r),dl.delete(r);if(t.whole){br();return}if(e>=Vs&&e<32){vi(),Rf=Hs="",xr.clear(),gi.clear(),dl.delete(e),jt=0,pl++,ze=null;return}br()},Kx=65536;function Hx(){Fi||!Mf&&Sa.length<=Kx||((!Mf||kf)&&br(),vi(),Yu.clear(),Sa.length=0,Mf=!1)}const Lt=new Map,xi=new Map,Zu=new Map,Ys=new Set,Vx=e=>{const t=(Lt.get(e)||0)+1;return Lt.set(e,t),t},Uh=e=>{const t=(xi.get(e)||0)+1;return xi.set(e,t),t},vl=e=>{if(e<Vs)return 0;const t=(Zu.get(e)||0)+1;return Zu.set(e,t),t},bl=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of La.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of yl.get(e)||[])t(r)},Yx=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],wl=(e,t,r,n,i,o)=>{if((Lt.get(e)||0)!==i)return!1;const[l,c]=Yx[r],f=t[l];return f&&t[c]>=o?!1:(f&&document.fonts.delete(f),t[l]=n,t[c]=o,document.fonts.add(n),!0)},js=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),Ys.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},ed=(e,t,r)=>{const n=Lt.get(e)||0,i=xi.get(e)||0;let o;try{o=new FontFace(`mbface${e}`,t,js(e,r))}catch(p){return(Lt.get(e)||0)===n&&ja("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const c=new Promise(p=>{l=p}),f=Xx(e,t,r);f.settle=(p,_)=>{f.settled||(f.settled=!0,(Lt.get(e)||0)===n?(ja("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:_}),l(!!p)):l(!1))};const u=Ix(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([Ph(e,f,u),...u.map(p=>Af(e,p,n))]);return o.load().then(()=>d).then(([p])=>{if((Lt.get(e)||0)!==n){f.settle(!1);return}if((xi.get(e)||0)===i){if(!wl(e,f,0,o,n,i)){f.settle(!1);return}Ch(e,f,p,n,i),bl(e),Wn.add(e),vl(e),br(),x.requestFrame(),f.settle(!0)}},p=>{if((Lt.get(e)||0)!==n){f.settle(!1);return}(xi.get(e)||0)===i&&f.settle(!1,p)}),c},td=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>td(e)?(ed(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>td(e)?(ed(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>td(e)?ed(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(Ys.has(e)===r)return;r?Ys.add(e):Ys.delete(e);const n=La.get(e);if(!n||!n.length||typeof FontFace!="function")return;const i=Lt.get(e)||0,o=Uh(e),l=bn.has(e),c=io.filter(_=>_.faces.has(e)),f=[...n],u=[],d=[],p=()=>(Lt.get(e)||0)===i&&(xi.get(e)||0)===o;for(const _ of f){const h=!_.settled;let g;try{g=new FontFace(`mbface${e}`,_.src,js(e,_.weight))}catch(w){h&&_.settle&&p()&&_.settle(!1,w);continue}if(h){const w=Promise.all([Ph(e,_,c),...c.map(m=>Af(e,m,i))]);g.load().then(()=>w).then(([m])=>{p()&&wl(e,_,0,g,i,o)&&(Ch(e,_,m,i,o),Wn.add(e),bl(e),vl(e),br(),x.requestFrame(),!_.settled&&_.settle&&_.settle(!0))},m=>{p()&&!_.settled&&_.settle&&_.settle(!1,m)})}else d.push(g.load().then(()=>{u.push({entry:_,kind:0,ff:g})},()=>{}))}if(l)for(const _ of f){const h=js(e,_.weight);h.featureSettings=h.featureSettings?`${h.featureSettings}, "pwid" 1`:'"pwid" 1';let g;try{g=new FontFace(`mbface${e}n`,_.src,h)}catch{continue}d.push(g.load().then(()=>{u.push({entry:_,kind:1,ff:g})},()=>{}))}for(const _ of c)for(const h of f){if(!h.settled)continue;const g=Qu(e,h,_);g&&d.push(g.load().then(()=>{u.push({entry:h,kind:_.kind,ff:g})},()=>{}))}d.length&&Promise.all(d).then(()=>{if(!p())return;let _=0;const h=new Set;for(const{entry:g,kind:w,ff:m}of u)wl(e,g,w,m,i,o)&&(_++,h.add(w));if(_){Wn.add(e),bl(e),l&&bn.get(e)===!1&&bn.set(e,!0);for(const g of c)h.has(g.kind)&&g.faces.get(e)!==!0&&g.faces.set(e,!0);vl(e),br(),x.requestFrame()}})},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(gl.get(e)||0)!==r&&(r?gl.set(e,r):gl.delete(e),vl(e),Ju(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const jx="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",$x=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],Qx={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},Jx=(e,t)=>{const r=[];for(const n of e){for(const i of Qx[t])r.push(`local(${JSON.stringify(`${n} ${i}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${i}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},Pa=new Map,yl=new Map,Nh=e=>{Pa.delete(e);for(const t of io)t.cjk.delete(e);for(const t of yl.get(e)||[])document.fonts.delete(t);yl.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,i=Array.isArray(r)&&r.length?r.map(String):$x;Nh(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+n));o.push([Jx(i,p),d,{weight:String(d),unicodeRange:jx}])}Pa.set(e,o);const l=[];yl.set(e,l);const c=bn.has(e),f=io.filter(d=>d.faces.has(e)),u=(d,[p,,_],h)=>{const g=new FontFace(d,p,{..._,...h});return g.load().then(()=>Pa.get(e)!==o?!1:(document.fonts.add(g),l.push(g),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...c?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...f.map(d=>Af(e,d,Lt.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{Pa.get(e)!==o||!d.some(p=>p)||(Wn.add(e),br(),x.requestFrame())}),!0},x.faceClear=e=>{Vx(e),Uh(e),vl(e);const t=La.get(e);if(Ys.delete(e),La.delete(e),t)for(const i of t)!i.settled&&i.settle&&i.settle(!1);Nh(e),bn.delete(e);for(const i of io)i.faces.delete(e);const r=gl.delete(e);if(!Wn.delete(e)){r&&Ju(e);return}const n=[`mbface${e}`,`mbface${e}n`,...io.map(i=>`mbface${e}${i.suffix}`)];for(const i of[...document.fonts])n.includes(i.family.replace(/"/g,""))&&document.fonts.delete(i);Ju(e)},x.fontMetrics=(e,t,r,n)=>{const i=xl(e,t,r);let o=gi.get(i);if(o===void 0){ju(i);const l=ka.measureText("H"),c=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(c)&&c>0?c:-1],gi.size>256&&gi.clear(),gi.set(i,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const Zx=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const n=xl(e,t,r);let i=gi.get(n);return i===void 0&&(x.fontMetrics(e,t,r,Zx),i=gi.get(n),i===void 0)?-1:i[3]};const Ih=(e,t,r)=>{const n=_l(r),i=n>=Vs&&Zu.get(n)||0,o=i?e+""+t+""+r+""+i:e+""+t+""+r;let l=Yu.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},Yu.set(o,l)),l},El=(e,t,r,n,i)=>{let o=e.ascii[t];return o<0&&(o=Sa.length,Sa.push({c:Mh[t],size:r,weight:n,style:i}),e.ascii[t]=o),o},oo=(e,t,r,n,i)=>{let o=e.other.get(t);return o===void 0&&(o=Sa.length,Sa.push({c:t,size:r,weight:n,style:i}),e.other.set(t,o)),o},ev=(e,t,r,n)=>{const i=Ih(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return El(i,o,t,r,n)}return oo(i,e,t,r,n)};x.textKey=ev;const Bh=e=>{let t=xr.get(e);if(t!==void 0)return xr.size>64&&(xr.delete(e),xr.set(e,t)),t;if(xr.size>=kx){const r=xr.keys().next().value,n=xr.get(r);xr.delete(r),jt-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},xr.set(e,t),t},Tl=e=>{if(jt<Vu)return;for(const[r,n]of xr)if(n!==e&&(xr.delete(r),jt-=n.count,jt<Vu))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,jt-=t,jt<Vu)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,jt-=e.count,e.count=0)},lo=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=ka.measureText(Mh[t]).width,Tl(e),e.asciiAdv[t]=r,e.count++,jt++),r},Rl=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return lo(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=ka.measureText(t).width,Tl(e),e.charAdv.set(t,r),e.count++,jt++),r},tv=(e,t,r,n)=>{const i=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=i.get(o);return l===void 0&&(l=ka.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Tl(e),i.set(o,l),e.count++,jt++),l},rd=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let i=n.get(t);return i===void 0&&(i=ka.measureText(t).width,Tl(e),n.set(t,i),e.count++,jt++),i},nd=e=>e.length===1&&e>="0"&&e<="9",Oh=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=lo(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},Gh=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},rv=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,zh=e=>e===32||e===9||e===10||e===12288,qh=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let wn=256,Sf=new Uint16Array(wn),wr=new Float64Array(wn),Gt=new Float64Array(wn),Df=new Float64Array(wn);const ad=e=>{if(!(e<=wn)){for(;wn<e;)wn<<=1;Sf=new Uint16Array(wn),wr=new Float64Array(wn),Gt=new Float64Array(wn),Df=new Float64Array(wn)}},Xh=(e,t,r,n,i)=>{ad(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);Sf[d]=p,wr[d]=lo(e,p)}const o=n?t.split("").join("\u200C"):t,l=ka.measureText(o).width;let c=wr[0];Gt[0]=0;for(let d=1;d<r;d++){const p=tv(e,Sf[d-1],Sf[d],n);c+=p-wr[d-1],Gt[d]=c-wr[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-c)>f){Gt[0]=0;for(let d=1;d<r-1;d++){const p=n?o.slice(0,d*2+1):t.slice(0,d+1);Gt[d]=rd(e,p,n)-wr[d]}Gt[r-1]=l-wr[r-1]}const u=i?new Float64Array(r):Df;for(let d=0;d<r;d++){const _=(d+1<r?Gt[d+1]:l)-Gt[d];u[d]=_>0?_:0}return u},nv=(e,t,r,n,i)=>{ad(r);for(let f=0;f<r;f++){const u=t.charCodeAt(f);wr[f]=u<128?lo(e,u):Rl(e,t[f])}const o=n?t.split("").join("\u200C"):t;Gt[0]=0;let l=wr[0];for(let f=1;f<r;f++){const u=n?o.slice(0,f*2+1):t.slice(0,f+1);l=rd(e,u,n),Gt[f]=l-wr[f]}const c=i?new Float64Array(r):Df;for(let f=0;f<r;f++){const d=(f+1<r?Gt[f+1]:l)-Gt[f];c[f]=d>0?d:0}return c};x.glyphInkBBox=(e,t,r,n,i)=>{if(!i||i.length<7)return-1;if(!e.length)return 0;const o=Math.floor(i.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),c=x.shape(e,t,r,n,l);if(c<0||c>o)return-1;for(let f=0;f<c;f++){const u=f*4,d=f*7,p=l[u],_=l[u+1];i[d]=p,i[d+1]=_,i[d+2]=l[u+2];const h=e.slice(p,p+_);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(h)){i.fill(0,d+3,d+7);continue}const g=ka.measureText(h);if(![g.actualBoundingBoxLeft,g.actualBoundingBoxRight,g.actualBoundingBoxAscent,g.actualBoundingBoxDescent].every(Number.isFinite))return-1;i[d+3]=-g.actualBoundingBoxLeft,i[d+4]=-g.actualBoundingBoxAscent,i[d+5]=g.actualBoundingBoxRight,i[d+6]=g.actualBoundingBoxDescent}return c},x.shape=(e,t,r,n,i)=>{const o=e.length;if(o===0)return 0;const l=xl(t,r,n);ju(l);const c=Bh(l),f=Ih(t,r,n),u=i.length/4,d=(n&8)!==0,p=(n&32)!==0&&!Lh(n),_=p?Oh(c):0;let h=!0;for(let b=0;b<o;b++)if(!rv(e.charCodeAt(b))){h=!1;break}if(h){const b=d?c.wordAdvNoLig:c.wordAdv;let y=0,E=0;for(;E<o&&y<u;){const T=e.charCodeAt(E);if(zh(T)){let X=0,I=-1;T!==10&&(X=T<128?lo(c,T):Rl(c,e[E]),T!==32&&T!==9&&(I=oo(f,e[E],t,r,n)));const G=y*4;i[G]=E,i[G+1]=1,i[G+2]=X,i[G+3]=I,y++,E++;continue}const k=E;let S=T>=33&&T<=126,D=T>=13312&&T<=40959,F=E+1;for(;F<o;){const X=e.charCodeAt(F);if(zh(X))break;const I=X>=13312&&X<=40959;if(D&&I)break;(X<33||X>126)&&(S=!1),D=I,F++}const U=F-k;if(U===1){let X=T<128?lo(c,T):Rl(c,e[k]);X<0&&(X=0),p&&T>=48&&T<=57&&(X=_);const I=T<128?El(f,T,t,r,n):oo(f,e[k],t,r,n),G=y*4;i[G]=k,i[G+1]=1,i[G+2]=X,i[G+3]=I,y++,E=F;continue}const j=e.slice(k,F),K=U<=Ah;let W=K?b.get(j):void 0;W===void 0&&(W=S?Xh(c,j,U,d,K):nv(c,j,U,d,K),K&&(Tl(c),b.set(j,W),c.count++,jt++));const O=Math.min(U,u-y);for(let X=0;X<O;X++){const I=e.charCodeAt(k+X);let G=W[X];p&&I>=48&&I<=57&&(G=_);const Y=I<128?El(f,I,t,r,n):oo(f,e[k+X],t,r,n),H=y*4;i[H]=k+X,i[H+1]=1,i[H+2]=G,i[H+3]=Y,y++}E=F}return y}const g=[...Mx.segment(e)],w=b=>/^\s+$/.test(b),m=d?c.wordAdvNoLig:c.wordAdv;let v=0,R=0;for(;R<g.length&&v<u;){const b=g[R],y=b.segment;if(w(y)){let W=0,O=-1;y!==`
`&&(W=Rl(c,y),y!==" "&&y!=="	"&&(O=y.length===1&&y.charCodeAt(0)<128?El(f,y.charCodeAt(0),t,r,n):oo(f,y,t,r,n)));const X=v*4;i[X]=b.index,i[X+1]=y.length,i[X+2]=W,i[X+3]=O,v++,R++;continue}const E=R;let T=y.length===1&&y.charCodeAt(0)>=33&&y.charCodeAt(0)<=126,k=Gh(y),S=R+1;for(;S<g.length;){const W=g[S].segment;if(w(W))break;const O=Gh(W);if(k&&O)break;(W.length!==1||W.charCodeAt(0)<33||W.charCodeAt(0)>126)&&(T=!1),k=O,S++}const D=S-E;if(D===1){let W=Rl(c,y);W<0&&(W=0),p&&nd(y)&&(W=_);const O=y.length===1&&y.charCodeAt(0)<128?El(f,y.charCodeAt(0),t,r,n):oo(f,y,t,r,n),X=v*4;i[X]=b.index,i[X+1]=y.length,i[X+2]=W,i[X+3]=O,v++,R=S;continue}const F=e.slice(g[E].index,g[S-1].index+g[S-1].segment.length),U=D<=Ah;let j=U?m.get(F):void 0;if(j===void 0){if(T)j=Xh(c,F,D,d,U);else{ad(D);for(let I=0;I<D;I++)wr[I]=Rl(c,g[E+I].segment);Gt[0]=0;let W=wr[0],O=g[E].segment;for(let I=1;I<D;I++)O=d?O+"\u200C"+g[E+I].segment:e.slice(g[E].index,g[E+I].index+g[E+I].segment.length),W=rd(c,O,d),Gt[I]=W-wr[I];const X=U?new Float64Array(D):Df;for(let I=0;I<D;I++){const Y=(I+1<D?Gt[I+1]:W)-Gt[I];X[I]=Y>0?Y:0}j=X}U&&(Tl(c),m.set(F,j),c.count++,jt++)}const K=Math.min(D,u-v);for(let W=0;W<K;W++){const O=g[E+W],X=O.segment;let I=j[W];p&&nd(X)&&(I=_);const G=X.length===1&&X.charCodeAt(0)<128?El(f,X.charCodeAt(0),t,r,n):oo(f,X,t,r,n),Y=v*4;i[Y]=O.index,i[Y+1]=X.length,i[Y+2]=I,i[Y+3]=G,v++}R=S}return v},x.atlasGeneration=()=>(kf=!0,Ks),x.atlasSize=e=>e?0:4096;const av=e=>e===1?.25:e===2?-.5:e===3?-.25:0,id=Object.freeze({empty:!0,bytes:0,scanned:-1});function Wh(e,t,r=!1){const n=se,i=t>>>26&7;if(e.bgen!==pl){const y=xl(e.size,e.weight,e.style);ju(y);const E=ka.measureText(e.c);if(e.bl=E.actualBoundingBoxLeft,e.br=E.actualBoundingBoxRight,e.ba=E.actualBoundingBoxAscent,e.bd=E.actualBoundingBoxDescent,e.style&32&&nd(e.c)&&!Lh(e.style)){const T=Bh(y);e.tabShift=(Oh(T)-lo(T,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=pl}const o=e.tabShift*n+(i<4?av(i):0),l=2,c=Math.floor(-e.bl*n+o)-l,f=Math.ceil(e.br*n+o)+l,u=Math.ceil(e.ba*n),d=Math.ceil(e.bd*n),p=f-c,_=u+d+2*l;if(p<=2*l||_<=2*l||p>512+2*(l-1)||_>512+2*(l-1))return id;(p>Fa.width||_>Fa.height)&&(Fa.width=Math.max(Fa.width,Math.ceil(p/64)*64),Fa.height=Math.max(Fa.height,Math.ceil(_/64)*64),Hs="",hl.fillStyle="#000",hl.textBaseline="alphabetic"),hl.clearRect(0,0,p,_);const h=xl(e.size*n,e.weight,e.style);h!==Hs&&(hl.font=h,Hs=h),hl.fillText(e.c,-c+o,l+u);const g=hl.getImageData(0,0,p,_);let w=0,m=-1;r?m=qh(e.c)||_l(e.style)>0?Kh(g):0:w=Hh(e,()=>Kh(g));const v=ov(g);if(!v||v.img.width>512||v.img.height>512)return m<0?id:{empty:!0,bytes:0,scanned:m};const R=v.img.width,b=v.img.height;return{empty:!1,key:t,img:v.img,pw:R,ph:b,color:w,scanned:m,w:R/n,h:b/n,ox:(c+v.dx)/n,oy:(v.dy-u-l)/n,bytes:R*b*4}}const Kh=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function Hh(e,t){let r=qh(e.c),n=0,i=0;if(!r&&(n=_l(e.style),n>0)){const l=dl.get(n)||0,c=e.c.charCodeAt(0);i=c>=48&&c<=57||c>=65&&c<=90||c>=97&&c<=122?1:c>=33&&c<=126?0:2,((l&4)!==0||(l&(i||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(n>0){const l=dl.get(n)||0;dl.set(n,l|i|(o?4:0))}return o}function iv(e,t){if(t.empty){ze=null,e.w=0;return}ze={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function ov(e){const t=e.width,r=e.height,n=e.data;let i=r,o=-1,l=t,c=-1;for(let h=0;h<r;h++){const g=h*t*4+3;let w=0;for(;w<t&&n[g+w*4]===0;)w++;if(w===t)continue;let m=t-1;for(;n[g+m*4]===0;)m--;i===r&&(i=h),o=h,w<l&&(l=w),m>c&&(c=m)}if(o<0)return null;const f=c-l+1,u=o-i+1,d=f+2,p=u+2;if(d===t&&p===r&&l===1&&i===1)return{img:e,dx:0,dy:0};const _=new ImageData(d,p);if(f<=64&&u>2&&n.byteOffset%4===0){const h=new Uint32Array(n.buffer,n.byteOffset,t*r),g=new Uint32Array(_.data.buffer,_.data.byteOffset,d*p);for(let w=0;w<u;w++){let m=(w+i)*t+l,v=(w+1)*d+1;for(let R=0;R<f;R++)g[v++]=h[m++]}}else for(let h=0;h<u;h++){const g=((h+i)*t+l)*4;_.data.set(n.subarray(g,g+f*4),((h+1)*d+1)*4)}return{img:_,dx:l-1,dy:i-1}}x.glyph=(e,t)=>{const r=e>=0?Sa[e&67108863]:void 0;if(!r){for(let i=0;i<8;i++)t[i]=0;return}let n=null;if(vr.size!==0){const i=vr.get(e);if(i!==void 0&&(vr.delete(e),ml-=i.r.bytes,i.e===r&&i.bgen===pl&&i.dpr===se&&i.gen===Ks&&(n=i.r,n.scanned>=0))){const o=Hh(r,()=>n.scanned);n=n.empty?id:{...n,color:o,scanned:-1}}}n===null&&(Xn.size!==0&&Xn.delete(e),n=Wh(r,e)),iv(r,n),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!V&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Xn.size<Dx;r++){const n=e[r]|0;(n&-268435456)!==0||!Sa[n&67108863]||vr.has(n)||Xn.add(n)}$s(0)}};const lv=(e,t,r)=>{if(!(r.bytes>kh)){for(;vr.size!==0&&(vr.size>=Sx||ml+r.bytes>kh);){const n=vr.keys().next().value;ml-=vr.get(n).r.bytes,vr.delete(n)}vr.set(e,{e:t,r,bgen:pl,dpr:se,gen:Ks}),ml+=r.bytes}};function vi(){vr.clear(),ml=0,Xn.clear(),no&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(no),no=0),ao&&(clearTimeout(ao),ao=0),Da&&(document.removeEventListener("visibilitychange",Da),Da=null)}function sv(){Da||(Da=()=>{document.hidden||(document.removeEventListener("visibilitychange",Da),Da=null,$s(0))},document.addEventListener("visibilitychange",Da))}const cv=e=>{const t=_l(e.style);return t?e.style&32&&$u(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&bn.get(t)===void 0:!1};function $s(e){if(!(V||no||ao||Da||Xn.size===0)&&typeof requestIdleCallback=="function"){if(e>0){ao=setTimeout(()=>{ao=0,$s(0)},e);return}no=requestIdleCallback(uv)}}const fv=e=>{if(V||Fi||Z!==0||e<Fh||Rt.size>0||e-Yl<Dh||ye||tr||qt)return!0;if(!Dn)return!1;for(let t=0;t<at;t++){const r=ne[t];if(!(t===Z||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<Dh||r.prewarmInFlight||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function uv(e){if(no=0,V)return;if(typeof document<"u"&&document.hidden){sv();return}const t=performance.now();if(fv(t)){$s(Sh);return}let r=0;for(;r<Fx&&Xn.size!==0&&performance.now()-t<Lx&&(!e||e.timeRemaining()>=Px);){const n=Xn.values().next().value;Xn.delete(n);const i=Sa[n&67108863];!i||vr.has(n)||cv(i)||(lv(n,i,Wh(i,n,!0)),r++)}$s(r===0?Sh:0)}x.glyphAheadStats=()=>({entries:vr.size,bytes:ml,queued:Xn.size,idle:no!==0,timer:ao!==0});const Vh=(e,t,r,n,i,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t),o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let c=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,ze.pw,ze.ph,1,e.RGBA,e.UNSIGNED_BYTE,i)}catch{c=!1}finally{o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}return c},od=[],ld=()=>{vi(),Ks++,kf=!1;const e=od[Z]||(od[Z]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,x.requestFrame())},Yh=()=>{const e=od[Z];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},jh=500;let $h=-1/0;const dv=()=>fd().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:Zt)),Qh=()=>{ld(),x.requestFrame()},sd=()=>{if(!dv())return;const e=performance.now();if(e-$h<jh){kp();return}$h=e;let t=!1;for(const[r,n]of fd()){if(!r||r.isContextLost()||(n?n.atlasTex:Zt))continue;const i=Sc(r,er);i&&(n?n.atlasTex=i:Zt=i,t=!0)}t&&Qh()};x.glyphPut=(e,t,r)=>{if(!ze||ze.key!==e)return!1;sd();const n=Math.floor(r/4096);if(n<0||n>=er||t+ze.pw>4096||r-n*4096+ze.ph>4096)return ze=null,!1;if(ee==="webgpu"){const u=it()?Fv(t,r,ze.img):!1,d=ze.pw,p=ze.ph;if(ze=null,!u)return ld(),!1;const _=Pt[n];return _[0]=Math.min(4096,Math.max(_[0],t+d)),_[1]=Math.min(4096,Math.max(_[1],r-n*4096+p)),!0}const i=!!ze.color;let o=Vh(a,Zt,t,r,ze.img,i);if(Dn)for(let u=0;u<at;u++){const d=ne[u];u!==Z&&d&&!d.closed&&d.gl&&(Vh(d.gl,d.atlasTex,t,r,ze.img,i)||(o=!1))}const l=ze.pw,c=ze.ph;if(ze=null,!o)return ld(),!1;const f=Pt[n];return f[0]=Math.min(4096,Math.max(f[0],t+l)),f[1]=Math.min(4096,Math.max(f[1],r-n*4096+c)),!0},x.glyphPicture=(e,t)=>{if(!ze||ze.key!==e)return!1;const r=ze.pw*ze.ph;if(t.length<r*4)return!1;const n=ze.img.data;for(let i=0;i<r*4;i+=4){const o=n[i+3];ze.color?(t[i]=Math.round(n[i]*o/255),t[i+1]=Math.round(n[i+1]*o/255),t[i+2]=Math.round(n[i+2]*o/255)):t[i]=t[i+1]=t[i+2]=o,t[i+3]=o}return!0};let cd=null,Jh=null,Al=null;x.atlasPut=(e,t,r,n,i)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=er||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(i.length<l)return!1;if(!Al||l>Al.length){let _=Al?Al.length:1024;for(;_<l;)_*=2;_>16777216&&(_=16777216),cd=new ArrayBuffer(_*4),Jh=new Uint8Array(cd),Al=new Uint32Array(cd)}for(let p=0;p<l;p++)Al[p]=(i[p]&255)*16843009>>>0;const c=Jh.subarray(0,l*4);if(ee==="webgpu"){if(!it()||!Lv(e,t,r,n,c))return!1;const p=Pt[o];return p[0]=Math.min(4096,Math.max(p[0],e+r)),p[1]=Math.min(4096,Math.max(p[1],t-o*4096+n)),!0}sd();const f=(p,_)=>{if(!_||p.isContextLost()===!0)return!1;p.bindTexture(p.TEXTURE_2D_ARRAY,_);try{p.texSubImage3D(p.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,p.RGBA,p.UNSIGNED_BYTE,c)}catch{return!1}return!0};let u=f(a,Zt);if(Dn)for(let p=0;p<at;p++){const _=ne[p];p!==Z&&_&&!_.closed&&_.gl&&!f(_.gl,_.atlasTex)&&(u=!1)}if(!u)return!1;const d=Pt[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const fd=()=>{const e=[[a,null]];if(Dn)for(let t=0;t<at;t++){const r=ne[t];t!==Z&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),$f)},x.atlasPagesNow=e=>e?1:er,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===er)return!0;if(t<1||t>x.atlasPagesMost(!1))return!1;if(ee==="webgpu"){if(!it()||!Pv(t))return!1;for(er=t,Pt.length=Math.min(Pt.length,t);Pt.length<t;)Pt.push([0,0]);return!0}const r=Math.min(t,er),n=[];let i=!0;for(const[l,c]of fd()){if(!l||l.isContextLost())continue;const f=c?c.atlasTex:Zt,u=Sc(l,t);if(!u){i=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let _=0;_<r;_++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,_),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,_,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(n.push([l,c,u,f]),l.getError()!==l.NO_ERROR){i=!1;break}}if(!i){for(const[l,,c]of n)l.deleteTexture(c);return!1}let o=!1;for(const[l,c,f,u]of n)c?c.atlasTex=f:Zt=f,u?l.deleteTexture(u):o=!0;for(er=t,Pt.length=Math.min(Pt.length,t);Pt.length<t;)Pt.push([0,0]);return o&&Qh(),!0},window.__mbref={};let Ca=null,yn=null,En=null;const Zh=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,n)=>{Ca=document.createElement("canvas"),Ca.width=Math.round(e*r),Ca.height=Math.round(t*r),yn=Ca.getContext("2d"),yn.fillStyle=Zh(n),yn.fillRect(0,0,Ca.width,Ca.height),yn.scale(r,r)},x.refText=(e,t,r,n,i,o,l,c)=>{for(let u=0;u<5;u++)c[u]=0;if(!yn)return;yn.font=xl(t,r,n),yn.fillStyle=Zh(l),yn.textBaseline="alphabetic",yn.fillText(e,i,o);const f=yn.measureText(e);c[0]=f.width,c[1]=-f.actualBoundingBoxLeft,c[2]=-f.actualBoundingBoxAscent,c[3]=f.actualBoundingBoxRight,c[4]=f.actualBoundingBoxDescent},x.refEnd=e=>Ca?(window.__mbref[e]=Ca.toDataURL("image/png"),Ca=yn=null,!0):!1,x.refFrame=e=>(En=e,!0);let so=!1,Kn=!1,Ua=!1,Ml=0,Ff=0,Lf=20,Hn=null,kl=null;function pv(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,i=r.slice(n,t);if(!i)return 0;try{const o=na.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(kl||(kl=De.createElement("canvas")?.getContext?.("2d")||null),kl&&typeof kl.measureText=="function"){kl.font=l;let c=i;if(i.includes("	")){c="";for(const f of i)c+=f==="	"?" ".repeat(8-c.length%8):f}return Math.round(kl.measureText(c).width)}}catch{}return e.scrollLeft||0}let bi="";function e_(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const Pf=()=>Qs===4&&dr?dr:Qe,Sl=e=>e!=null&&(e===Qe||dr!=null&&e===dr);x.setIme=(e,t,r,n,i,o,l,c)=>{so=e;const f=Pf(),u=f===Qe?dr:Qe;if(e&&Kn&&De.activeElement===f?Hn=[t,r,i]:(Hn=null,Ml=t,Ff=r,Lf=i,f===Qe&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${i}px`),u&&(u.value&&(u.value=""),De.activeElement===u&&(Js=!0,u.blur(),Js=!1)),e&&!Kn){const d=f.value!==o||f.selectionStart!==l||f.selectionEnd!==c;f.value!==o&&(f.value=o),(f.selectionStart!==l||f.selectionEnd!==c)&&f.setSelectionRange(l,c),d&&typeof f.scrollWidth=="number"&&(l===0&&c===0?(f.scrollTop=0,f.scrollLeft=0):l===o.length&&c===o.length&&(f.scrollTop=f.scrollHeight,f.scrollLeft=f.scrollWidth)),bi=o}e||(Kn=!1,Ua=!1,Hn=null,Qe&&Qe.style&&(Qe.style.width=""),dr&&dr.value&&(dr.value="",f===dr&&(bi="")),Sl(De.activeElement)&&De.activeElement.blur()),e&&De.activeElement!==f&&f.focus({preventScroll:!0})};const t_=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let Qs=0,Js=!1;x.imeAction=e=>{const t=t_[e]?e:0;if(t===Qs)return;const r=Pf();Qs=t;const n=Pf(),i=t_[t];for(const o of["inputmode","enterkeyhint","autocorrect"])i[o]?n.setAttribute(o,i[o]):n.removeAttribute(o);r!==n&&(Kn=!1,Ua=!1,Hn=null,r&&r.style&&(r.style.width=""),r.value="",bi=""),De.activeElement===r&&(Kn=!1,Ua=!1,Hn=null,r&&r.style&&(r.style.width=""),Js=!0,r.blur(),Js=!1)};function mv(e,t,r){const n=Math.min(e.length,t.length);let i=t.length-r;if(i>e.length||!e.endsWith(t.slice(r)))for(i=0;i<n&&e[e.length-1-i]===t[t.length-1-i];)i++;let o=0;for(;o<n-i&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,i>0&&(t.charCodeAt(t.length-i)&64512)===56320&&i--,[o,e.length-i,t.slice(o,t.length-i)]}function Cf(e){if(!ra){const t=$.getBoundingClientRect();Ql=t.left,Jl=t.top,ra=!0}return[e.clientX-Ql,e.clientY-Jl]}function r_(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function hv(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,n=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(n)?e:e+(r-n)}let ud=-1;function Kr(e,t,r,n,i){const[o,l]=Cf(t),c=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;ud=c>0?hv(c,i!==void 0?i:r_(t)):c;try{we.pointer(e,o,l,r)}finally{ud=-1}}const n_=()=>{const e=na.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Dl=null;function a_(e=window,t=0){const r=(A,C,L,M)=>A.addEventListener(C,B=>Ae(t,()=>L(B)),M),n=()=>!!we&&!V&&ee!=="pending"&&ee!=="none"&&(Li||!fc()||xt),i=(A,C,L,M)=>A.addEventListener(C,B=>Ae(t,()=>{n()&&L(B)}),M),o=i,l=(A,C)=>C?typeof A=="boolean"?{capture:A,signal:C}:A?{...A,signal:C}:{signal:C}:A,c=A=>A.pointerType==="touch",f=A=>(A.shiftKey?1:0)|(A.ctrlKey?2:0)|(A.altKey?4:0)|(A.metaKey?8:0),u=(A,C=!1)=>{Il=A,Li&&we&&(C||A!==Hf)&&we.key(0,A)};let d=null,p=null;r(e,"pointerdown",()=>{d=null,p=null},!0);const _=(A,C=null)=>(x.menuKept=!0,A(),d={kept:x.menuKept,pid:C},d.kept),h=(A,C)=>{const L=M=>M.button===2||M.button===0&&M.ctrlKey&&Ia()===8&&!c(M)?2:M.button===1?3:0;i(A,"pointerdown",M=>{M.preventDefault(),u(f(M));const B=A===$?$:Ta||A,q=M.pointerId|0,re=L(M);if(Rt.set(q,{isTouch:c(M),el:B,btn:re}),d={kept:!0,pid:q},B&&typeof B.setPointerCapture=="function")try{B.setPointerCapture(M.pointerId)}catch{}c(M)?(Kr(10,M,M.pointerId),n_()&&Id()):re===2?_(()=>Kr(0,M,2),q):(M.button===0||M.button===1)&&Kr(0,M,re),so&&Pf().focus({preventScroll:!0})},l(void 0,C)),i(A,"pointermove",M=>{if(c(M)){const B=typeof M.getCoalescedEvents=="function"?M.getCoalescedEvents():null;if(B&&B.length>0)for(let q=0;q<B.length;q++)Kr(q+1<B.length?14:11,B[q],M.pointerId,M.timeStamp,r_(M));else Kr(11,M,M.pointerId)}else Kr(1,M,0)},l(void 0,C)),i(A,"pointerup",M=>{const B=M.pointerId|0,q=Rt.get(B);if(Rt.delete(B),p===B){p=null;return}c(M)?(Kr(12,M,M.pointerId),n_()&&Id()):M.button===0?Kr(2,M,q&&q.btn===2?2:0):(M.button===1||M.button===2)&&Kr(2,M,L(M))},l(void 0,C)),i(A,"touchend",M=>{so&&M.cancelable&&M.preventDefault()},l({passive:!1},C)),i(A,"pointercancel",M=>(Rt.delete(M.pointerId|0),c(M)?Kr(13,M,M.pointerId):Kr(3,M,0)),l(void 0,C)),i(A,"pointerleave",M=>{const B=M.relatedTarget,q=B===$||B!=null&&(B===Ta||xn.includes(B));M.pointerType==="mouse"&&!q&&we.pointer(7,-1,-1,0)},l(void 0,C)),r(A,"auxclick",M=>{M.button===1&&M.preventDefault()},l(void 0,C)),i(A,"wheel",M=>{const B=M.deltaMode===1?16:M.deltaMode===2?Mt:1,[q,re]=Cf(M),ce=(M.shiftKey?1:0)|(M.ctrlKey?18:0)|(M.altKey?4:0)|(M.metaKey?8:0);Me&&(Me.wheelUntil=performance.now()+ti),Fh=performance.now()+Cx,x.wheelKept=!0,we.wheel(q,re,M.deltaX*B,M.deltaY*B,(M.deltaMode===1?4:0)|ce<<4),(!M.ctrlKey||x.wheelKept)&&M.preventDefault()},l({passive:!1},C))};Dl=h;const g={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},w={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},m=A=>/^Key[A-Z]$/.test(A)?A.slice(3).toLowerCase():/^Digit[0-9]$/.test(A)?A.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[A]||"",v=new Set(["r","w","t","n","l","q","v"]),R=new Set(["Shift","Control","Alt","Meta","OS"]),b=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),y=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),E=new Map;Ad.set(t,E);const T=new Map,k=A=>{R.has(A.key)&&u(f(A),!0)};i(e,"keydown",A=>{if((A.key==="Meta"||A.key==="OS")&&Ia()===8){for(const C of E.values())C.meta=!0;for(const C of T.values())C.meta=!0}else if(!b.has(A.key)&&!y.has(A.code)){const C=A.code||A.key;C&&(E.set(C,{meta:!!A.metaKey}),Rd=Rd+1&2147483647)}k(A)},!0),i(e,"keyup",k,!0);const S=A=>ge?.(i1,0,A?1:0),D=(A,C,L)=>{C&&A&&T.set(A.code||A.key,{code:C,meta:!!A.metaKey}),we.key(C,L)};let F=!0,U=null;const j=(A,C,L)=>{F=_(()=>D(A,C,L)),U=d,F&&A.preventDefault()},K=A=>!!A?.closest?.("#a11y"),W=A=>!Sl(A)&&!K(A)&&(!!A?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(A?.tagName)),O=(A,C)=>{we.key(A,C),ge?.(_c,A,C)},X=()=>{if(E.clear(),S(!1),T.size){const A=[...T.values()];T.clear();for(const C of A)ge?.(_c,C.code,0)}u(0,!0)};i(e,"keyup",A=>{if(A.key==="Meta"||A.key==="OS"){if(Ia()===8)for(const[M,B]of E)B.meta&&E.delete(M)}else{const M=A.code||A.key;M&&E.delete(M)}if(A.code==="Space"&&S(!1),A.isComposing||A.keyCode===229)return;if(A.key==="Meta"||A.key==="OS"){if(Ia()===8){const M=f(A),B=[];for(const[q,re]of T)re.meta&&(T.delete(q),B.push(re.code));for(const q of B)ge?.(_c,q,M)}return}const C=A.code||A.key;if(A.key==="ContextMenu"&&F&&!W(A.target)&&A.preventDefault(),U&&(A.key==="ContextMenu"||A.key==="F10")){const M=U;U=null,e.setTimeout(()=>Ae(t,()=>{d===M&&(d=null)}),100)}const L=T.get(C);L&&(T.delete(C),ge?.(_c,L.code,f(A)))},!0),r(e,"contextmenu",A=>{if(A.defaultPrevented||W(A.target))return;const C=d;if(d=null,Rt.size>(C&&Rt.has(C.pid)?1:0)||(C?C.kept:K(A.target))){A.preventDefault();return}if(!C)return;const M=C.pid===null?void 0:Rt.get(C.pid);if(M){Rt.delete(C.pid),p=C.pid;try{M.el.releasePointerCapture(C.pid)}catch{}Kr(3,A,0)}X()}),r(e,"blur",()=>{d=null,X()});let I=0,G=!1,Y=NaN,H=NaN,te=null;const de=A=>{const C=A.dataTransfer&&A.dataTransfer.types;return C?typeof C.contains=="function"&&!Array.isArray(C)?C.contains("Files"):Array.from(C).includes("Files"):!1},oe=A=>{A.wid=t,x.post("invar.drop",JSON.stringify(A),null)},le=A=>{G=!0;const[C,L]=Cf(A);if(C===Y&&L===H)return;Y=C,H=L;const M=JSON.stringify({type:"over",x:C,y:L,wid:t});if(te&&Wt.length>0&&Wt[Wt.length-1]===te){te[1]=M,te[3]=hc("invar.drop")+hc(M);return}const B=Wt.length;x.post("invar.drop",M,null),te=Wt.length===B+1?Wt[B]:null},Te=A=>{const C=G;I=0,G=!1,Y=NaN,H=NaN,te=null,C&&A&&oe({type:"left"})};r(e,"dragenter",A=>{de(A)&&(A.preventDefault(),I++,le(A))}),r(e,"dragover",A=>{if(de(A)){if(A.preventDefault(),A.dataTransfer)try{A.dataTransfer.dropEffect="copy"}catch{}le(A)}}),r(e,"dragleave",A=>{G&&(I=Math.max(0,I-1),I===0&&Te(!0))}),r(e,"drop",A=>{if(!de(A)){Te(!0);return}A.preventDefault(),Te(!1);const[C,L]=Cf(A),M=x.dropFiles(A.dataTransfer);M>0?oe({type:"drop",x:C,y:L,pick:M,paths:[]}):oe({type:"left"})}),r(e,"blur",()=>Te(!0)),r(e,"pagehide",()=>{E.clear(),Ad.delete(t)}),r(De,"visibilitychange",()=>{De.hidden&&X()});const ie=A=>Ia()===8?A.metaKey:A.ctrlKey,ue=(A,C)=>ie(A)&&(v.has(C)&&!(C==="l"&&A.shiftKey)||!A.altKey&&!(A.ctrlKey&&A.metaKey)&&["+","=","-","0"].includes(C)),pe=A=>{if(Ia()!==8||!A.ctrlKey||A.metaKey)return 0;const C=/^[a-z]$/i.test(A.key)?A.key.toLowerCase():/^Key[A-Z]$/.test(A.code)?A.code.slice(3).toLowerCase():A.key;return A.altKey?{b:20,f:21}[C]||0:A.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(C)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[C]||0},Ne=[Qe,dr].filter(Boolean);for(const A of Ne)o(A,"keydown",C=>{if(C.isComposing||C.keyCode===229)return;const L=f(C);if(Ri&&w[C.key]){const q=w[C.key];if(q===54||q===51&&L===1){j(C,q,L);return}D(C,q,L),C.preventDefault();return}if(Ri&&(C.metaKey||C.ctrlKey||C.altKey)&&!g[C.key]){if(C.getModifierState?.("AltGraph")&&!C.metaKey)return;const re=C.key.length===1&&C.key.charCodeAt(0)>=32&&C.key.charCodeAt(0)<127?C.key.toLowerCase():m(C.code);re&&!ue(C,re)&&(D(C,1e3+re.charCodeAt(0),L),C.preventDefault());return}if(!Ri&&Ia()===8&&C.ctrlKey&&!C.altKey&&!C.metaKey&&!C.shiftKey&&C.key.toLowerCase()==="o"){D(C,7,1),we.key(3,0),C.preventDefault();return}const M=!Ri&&pe(C);if(M){D(C,M,C.shiftKey?1:0),C.preventDefault();return}if((C.metaKey||C.ctrlKey)&&!g[C.key]){const q=C.key.toLowerCase(),re=ie(C)?{a:12,c:13,x:14}[q]:void 0;re?(D(C,re,L),C.preventDefault()):q.length===1&&!ue(C,q)&&(D(C,1e3+q.charCodeAt(0),L),C.preventDefault());return}if(!Ri&&C.key==="F10"&&L===1){j(C,51,L);return}const B=g[C.key];if(B===54){j(C,B,L);return}B&&(D(C,B,L),C.preventDefault())});i(e,"keydown",A=>{const C=A===Bf;if(C&&(Bf=null),A.defaultPrevented&&!C||Sl(A.target)||so||A.isComposing||A.keyCode===229||A.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(A.target?.tagName)||!Ri&&A.altKey&&!A.shiftKey&&!A.ctrlKey&&!A.metaKey&&A.key==="ArrowLeft"&&m_(A))return;const L=f(A);if(!Ri&&A.key==="F10"&&L===1){j(A,51,L);return}const M=g[A.key];if(M===54){j(A,M,L);return}if(M){D(A,M,L),A.preventDefault();return}const B=A.key.length===1?A.key.toLowerCase():"";if(!B||ue(A,B))return;A.code==="Space"&&!A.repeat&&S(!0);const q=ie(A)?{a:12,c:13,x:14}[B]:void 0;D(A,q??1e3+B.charCodeAt(0),L),A.preventDefault()}),i(e,"mouseup",A=>{A.button===3&&m_(A)});for(const A of Ne)o(A,"input",C=>{if(C.isComposing||Kn)return;const L=bi,M=A.value;bi=M;const[B,q,re]=mv(L,M,A.selectionStart);if(B===q&&re===`
`){O(7,0);return}q>B&&we.text(3,"",B,q),(q>B||re)&&we.text(0,re,0,0)});for(const A of Ne)r(A,"blur",()=>{!Js&&so&&Gf()>0&&!Sl(De.activeElement)&&(we.text(7,"",0,0),x.requestFrame())});const ut=A=>{const C=[...A.clipboardData?.files||[]];if(C.length)Md={files:C,text:A.clipboardData.getData("text/plain")||""},O(1118,Ia());else{const L=A.clipboardData?.getData("text/plain")||"";if(L&&Sl(A.target))we.text(0,L,0,0);else if(L)return}A.preventDefault()};for(const A of Ne)o(A,"paste",ut);i(e,"paste",A=>{Sl(A.target)||ut(A)});for(const A of Ne)o(A,"compositionstart",()=>{if(Kn=!0,Ua=!1,Hn=null,A===Qe){const C=pv(A),L=Math.max(A.scrollWidth||0,C)+1024;A.style.left=`${Ml-C}px`,A.style.width=`${L}px`,A.scrollLeft=0}}),o(A,"compositionupdate",C=>{const L=C.data||"";L&&(Ua=!0),we.text(1,L,L.length,0)});for(const A of Ne)o(A,"compositionend",C=>{const L=Ua;Kn=!1,Ua=!1;const M=Hn;if(Hn=null,A===Qe&&(A.style.width=""),M&&(C.data||!L)){const[B,q,re]=M;Ml=B,Ff=q,Lf=re,A.style.left=`${B}px`,A.style.top=`${q}px`,A.style.height=`${re}px`}else A===Qe&&(A.style.left=`${Ml}px`);bi=A.value,we.text(1,"",0,0),C.data&&we.text(0,C.data,0,0)});const Fe=()=>Ae(t,()=>{Eo=!0,ra=!1,x.requestFrame()});r(e,"resize",Fe),r(e,"scroll",()=>{ra=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{ra=!1,x.requestFrame()}),r(e.visualViewport,"scroll",()=>{ra=!1,x.requestFrame()}));const $e=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),dt=A=>{if(rr)try{rr.abort()}catch{}rr=typeof AbortController=="function"?new AbortController:null;const C=rr?rr.signal:void 0;if(nr){try{nr.disconnect()}catch{}nr=null}h(A,C),t===0?(A.addEventListener("webglcontextlost",gv,l(void 0,C)),A.addEventListener("webglcontextrestored",()=>Ae(0,xv),l(void 0,C))):(A.addEventListener("webglcontextlost",L=>{L.preventDefault(),Ae(t,_0)},l(void 0,C)),A.addEventListener("webglcontextrestored",()=>Ae(t,()=>{ri(),Ko(),Dt=-1,ne[t]&&ne[t].texs&&ne[t].texs.clear(),Td(),x.requestFrame()}),l(void 0,C))),$e&&(nr=new $e(Fe),nr.observe(A))};if(Va=dt,dt($),e.matchMedia){let A;const C=()=>{A&&A.removeEventListener("change",L),A=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),A.addEventListener("change",L)},L=()=>{C(),x.requestFrame()};C()}}const _v=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{De.body.style.cursor=_v[e]||"default"},x.setSystemTip=e=>{const t=$||De.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{if(n&&i.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),i.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function i_(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function o_(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function l_(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,i=r.height;if(!(n>0&&i>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const c=new OffscreenCanvas(n,i),f=c.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),c.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((c,f)=>o.toBlob(u=>u?c(u):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=i_(),r=o_();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=l_(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let dd=0;const wi=new Map;function s_(){if(!wi.size)return;const e=Array.from(wi.values());wi.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if(V)return 0;const t=i_(),r=o_();if(!t||!t.write||!r)return 0;let n,i;const o=new Promise((d,p)=>{n=d,i=p});o.catch(()=>{});const l=dd=dd>=1073741823?1:dd+1,c={resolveBlob:n,rejectBlob:i,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(c.doneFired||c.cancelled||V)return;c.doneFired=!0,wi.delete(l),c.blobSettled||(c.blobSettled=!0,c.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=c.onDone;c.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return c.cancelled=!0,c.blobSettled=!0,c.onDone=null,i(d),0}return wi.set(l,c),Promise.resolve(u).then(()=>f(!0),()=>f(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=wi.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||V)){r.finishCalled=!0;try{const n=l_(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(i=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(i))},i=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},x.clipboardImageCancel=e=>{const t=wi.get(e);t&&(wi.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let $t=null,c_=[];x.textMenuOwn=e=>{c_=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,n,i,o)=>{if(!e){$t&&($t.remove(),$t=null);return}if(!$t){$t=document.createElement("div"),$t.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])$t.addEventListener(d,p=>p.stopPropagation());document.body.append($t)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),c=[[1,l?"\u526A\u5207":"Cut",()=>we.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>we.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,Ia())],[8,l?"\u5168\u9009":"Select all",()=>we.key(12,0)],...c_.map((d,p)=>[64,d,()=>we.key(60+p,0)])];$t.replaceChildren();for(const[d,p,_]of c){if(!(o&d)||!p)continue;const h=document.createElement("button");h.textContent=p,h.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",h.addEventListener("click",g=>{g.stopPropagation(),$t&&($t.remove(),$t=null),_(),x.requestFrame()}),$t.append(h)}const f=$.getBoundingClientRect(),u=r-48;$t.style.left=f.left+t+n/2+"px",$t.style.top=f.top+(u>=8?u:r+i+12)+"px"};const f_=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!f_)return-1;const r=f_.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Nd&&t.splice(0,t.length-Nd)},x.benchMode=()=>Number(rc.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>ud;const pd=new Map,yi=new Map,Uf=[],u_=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=pd.get(e);if(!t&&(t=matchMedia(e),pd.set(e,t),t)){const r=n=>{yi.set(e,!!(n&&"matches"in n?n.matches:t.matches)),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),yi.set(e,!!t.matches),Uf.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),yi.set(e,!!t.matches),Uf.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var d_=()=>{for(const e of Uf)e();Uf.length=0,pd.clear(),yi.clear()};if(x.mediaMatches=e=>{if(yi.has(e))return yi.get(e);const t=u_(e);return yi.has(e)?yi.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])u_(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let md=null,p_=!1;x.setBack=e=>{md=e},x.backEnabled=e=>{p_=e};const m_=e=>!md||!p_?!1:(e.preventDefault(),md(2,0,1,0),!0);let Fl=null,Ll=!1;const gv=e=>{e.preventDefault(),Kc(!0),Ae(0,_0),Fl&&requestAnimationFrame(()=>Fl.restoreContext())},xv=()=>{if(er=1,Pt=[[0,0]],Dn)for(let e=0;e<at;e++){const t=ne[e];e===Z||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Sc(t.gl,1))}ri(),Ko(),ct.clear();for(const e of pn.values())e.prog=null;Ds=null,Jo=null,Zo=null,el=null,tl=null,rl=null,ft=null,Dt=-1,br();for(const e of Ot.values())e.tex=null,ul(e);for(const[e,t]of Ke)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Ui.delete(He+":"+e),t.pdf?Wu(e,t):Ef(e,t.bytes||t.blob,t.maxPx));Fl=null,Ll=!0,ge&&ge(f0,0,0),x.requestFrame()};x.drive=e=>Ve.drive(e);const vv=4*1024*1024;let N=null,z=0,hd=42;const cr=new Map;let h_=1;const __=typeof TextDecoder<"u"?new TextDecoder:null,_d=e=>{if(__)return __.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let co=null;function bv(){if(N)return Promise.resolve(N);if(co)return co;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=tc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),co=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const i=new Uint8Array(n,0,4);return i[0]!==0||i[1]!==97||i[2]!==115||i[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const i=n.instance.exports,o=i.ghostty_alloc(0,4096);if(!o)return null;N=i,z=o;try{const l=i.ghostty_type_json(),c=new Uint8Array(i.memory.buffer);let f=l;for(;c[f]!==0;)f++;const d=JSON.parse(_d(c.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(hd=d)}catch{}return N}).then(n=>(n||(co=null),n)).catch(()=>(co=null,null)),co}catch{return co=null,Promise.resolve(null)}}function g_(e){const t=new DataView(N.memory.buffer),r=new Uint8Array(N.memory.buffer),n=z+440,i=l=>(t.setUint16(n,l,!0),r[n+2]=0,N.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return i(1)&&(o|=1),i(2004)&&(o|=2),r[z]=0,N.ghostty_terminal_get(e.term,11,z)===0&&r[z]!==0&&(o|=4),t.setInt32(z,0,!0),N.ghostty_terminal_get(e.term,6,z)===0&&t.getInt32(z,!0)===1&&(o|=8),i(1007)&&(o|=16),i(1004)&&(o|=32),N.ghostty_terminal_get(e.term,31,z+112)===0&&(o|=64),r[z]=1,(N.ghostty_terminal_get(e.term,32,z)!==0||r[z]!==0)&&(o|=128),o}function x_(e,t){if(!N)return null;const r=e>0?e:1,n=t>0?t:1;if(N.ghostty_terminal_new(0,z,r,n)!==0)return null;const i=new DataView(N.memory.buffer).getUint32(z,!0);if(N.ghostty_render_state_new(0,z)!==0)return N.ghostty_terminal_free(i),null;const o=new DataView(N.memory.buffer).getUint32(z,!0);if(N.ghostty_render_state_row_iterator_new(0,z)!==0)return N.ghostty_render_state_free(o),N.ghostty_terminal_free(i),null;const l=new DataView(N.memory.buffer).getUint32(z,!0);if(N.ghostty_render_state_row_cells_new(0,z)!==0)return N.ghostty_render_state_row_iterator_free(l),N.ghostty_render_state_free(o),N.ghostty_terminal_free(i),null;const c=new DataView(N.memory.buffer).getUint32(z,!0);new DataView(N.memory.buffer).setUint32(z,vv,!0),N.ghostty_terminal_set(i,28,z);let f=0,u=0;return N.ghostty_mouse_encoder_new(0,z)===0&&(f=new DataView(N.memory.buffer).getUint32(z,!0),new Uint8Array(N.memory.buffer)[z]=1,N.ghostty_mouse_encoder_set(f,5,z)),N.ghostty_mouse_event_new(0,z)===0&&(u=new DataView(N.memory.buffer).getUint32(z,!0)),{term:i,render:o,rowIt:l,cells:c,mouse:f,mouseEv:u}}function v_(e,t){const r=t.length;if(r<=2816)new Uint8Array(N.memory.buffer).set(t,z+1280),N.ghostty_terminal_vt_write(e.term,z+1280,r);else{const n=N.ghostty_alloc(0,r);if(!n)return;new Uint8Array(N.memory.buffer).set(t,n),N.ghostty_terminal_vt_write(e.term,n,r),N.ghostty_free(0,n,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!N){const l=h_++,c={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return cr.set(l,c),bv().then(f=>{const u=cr.get(l);if(!u||!u.pending)return;const d=f?x_(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,x.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let _=0;_<p.length;_++){const h=p[_];h.op==="write"?v_(u,h.data):h.op==="resize"?(N.ghostty_terminal_resize(u.term,h.cols,h.rows,h.cw,h.ch),u.mouseSynced=!1):h.op==="scroll"&&b_(u,h.kind,h.value)}x.requestFrame()}),l}const i=x_(r,n);if(!i)return 0;const o=h_++;return cr.set(o,{...i,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},x.termWrite=(e,t)=>{const r=cr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}N&&v_(r,t)}},x.termResize=(e,t,r,n,i)=>{const o=cr.get(e);if(!o||o.closed)return;const l=t>0?t:1,c=r>0?r:1,f=n>0?n:8,u=i>0?i:16;if(o.pending){o.cols=l,o.rows=c,o.pendingOps.push({op:"resize",cols:l,rows:c,cw:f,ch:u});return}N&&(N.ghostty_terminal_resize(o.term,l,c,f,u),o.mouseSynced=!1)},x.termModes=e=>{const t=cr.get(e);return t&&t.closed?-1:t&&!t.pending&&N?g_(t):0},x.termFrame=(e,t)=>{const r=cr.get(e);if(!r||r.pending||r.closed||!N||N.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(N.memory.buffer),i=new Uint8Array(N.memory.buffer);t&1&&(n.setInt32(z,2,!0),N.ghostty_render_state_set(r.render,1,z)),N.ghostty_render_state_get(r.render,1,z);const o=n.getUint16(z,!0);N.ghostty_render_state_get(r.render,2,z);const l=n.getUint16(z,!0);N.ghostty_render_state_get(r.render,3,z);const c=n.getInt32(z,!0);i[z]=0,N.ghostty_render_state_get(r.render,11,z);const f=i[z]!==0;i[z]=0,N.ghostty_render_state_get(r.render,14,z);const u=i[z]!==0;i[z]=0,N.ghostty_render_state_get(r.render,12,z);const d=i[z]!==0;n.setInt32(z,1,!0),N.ghostty_render_state_get(r.render,10,z);const p=n.getInt32(z,!0);let _=0,h=0,g=!1;u&&(N.ghostty_render_state_get(r.render,15,z),_=n.getUint16(z,!0),N.ghostty_render_state_get(r.render,16,z),h=n.getUint16(z,!0),i[z]=0,N.ghostty_render_state_get(r.render,17,z),g=i[z]!==0);const w=N.ghostty_terminal_get(r.term,18,z)===0,m=w?i[z]:0,v=w?i[z+1]:0,R=w?i[z+2]:0,b=N.ghostty_terminal_get(r.term,19,z)===0,y=b?i[z]:0,E=b?i[z+1]:0,T=b?i[z+2]:0,k=N.ghostty_terminal_get(r.term,20,z)===0,S=k?i[z]:0,D=k?i[z+1]:0,F=k?i[z+2]:0;let U=0;f&&u&&(U|=1),d&&(U|=2),g&&(U|=4),k&&(U|=8),w&&(U|=16),b&&(U|=32);const j=g_(r);n=new DataView(N.memory.buffer),i=new Uint8Array(N.memory.buffer);const K=z+16;n.setBigUint64(K,0n,!0),n.setBigUint64(K+8,0n,!0),n.setBigUint64(K+16,0n,!0),N.ghostty_terminal_get(r.term,9,K);const W=Number(n.getBigUint64(K,!0)&0xffffffffn)>>>0,O=Number(n.getBigUint64(K+8,!0)&0xffffffffn)>>>0,X=Number(n.getBigUint64(K+16,!0)&0xffffffffn)>>>0;let I=r.buf,G=0;const Y=$e=>{if(G+$e<=I.length)return;let dt=I.length*2;for(;dt<G+$e;)dt*=2;const A=new Uint8Array(dt);A.set(I.subarray(0,G)),I=r.buf=A},H=$e=>{Y(1),I[G++]=$e&255},te=$e=>{Y(2),I[G++]=$e&255,I[G++]=$e>>>8&255},de=$e=>{Y(4),I[G++]=$e&255,I[G++]=$e>>>8&255,I[G++]=$e>>>16&255,I[G++]=$e>>>24&255};H(1),H(c===2?2:c===1?1:0),te(o),te(l),te(_),te(h),H(p>=0&&p<=3?p:1),H(U),te(j),H(m),H(v),H(R),H(y),H(E),H(T),H(S),H(D),H(F),H(0),de(W),de(O),de(X);const oe=G;te(0),de(0);let le=0,Te=!1;const ie=z+512,ue=z+256,pe=z+160,Ne=z+176,ut=z+192,Fe=BigInt(hd);if(c!==0&&(n.setUint32(z,r.rowIt,!0),N.ghostty_render_state_get(r.render,4,z)===0))for(;N.ghostty_render_state_row_iterator_next_dirty(r.rowIt,z);){n=new DataView(N.memory.buffer),i=new Uint8Array(N.memory.buffer);const $e=n.getUint16(z,!0);n.setUint32(ue,8,!0);let dt=65535,A=65535;N.ghostty_render_state_row_get(r.rowIt,4,ue)===0&&(dt=n.getUint16(ue+4,!0),A=n.getUint16(ue+6,!0)),te($e),te(dt),te(A);const C=G;te(0);let L=0;if(n.setUint32(z,r.cells,!0),N.ghostty_render_state_row_get(r.rowIt,3,z)===0){let M=0;for(;N.ghostty_render_state_row_cells_next(r.cells);){const B=M++;let q=0;if(N.ghostty_render_state_row_cells_get(r.cells,1,z)===0){const Ba=n.getBigUint64(z,!0);q=Number(Ba>>Fe&3n)}if(q===2||q===3)continue;n.setUint32(Ne,ut,!0),n.setUint32(Ne+4,64,!0),n.setUint32(Ne+8,0,!0);let re=N.ghostty_render_state_row_cells_get(r.cells,9,Ne)===0?n.getUint32(Ne+8,!0):0;re===1&&i[ut]===32&&(re=0),re>64&&(re=64),i.fill(0,pe,pe+16),N.ghostty_render_state_row_cells_get(r.cells,2,pe);const ce=n.getUint16(pe+12,!0)&2047,me=N.ghostty_render_state_row_cells_get(r.cells,6,z)===0,fe=me?i[z]:0,Ie=me?i[z+1]:0,rt=me?i[z+2]:0,ve=N.ghostty_render_state_row_cells_get(r.cells,5,z)===0,Qt=ve?i[z]:0,fo=ve?i[z+1]:0,Tn=ve?i[z+2]:0;let Vr=!1,Jt=0,ur=0,yt=0;const Mi=i[pe+8];if(Mi===2)Jt=i[pe+9],ur=i[pe+10],yt=i[pe+11],Vr=!0;else if(Mi===1&&(Te||(Te=N.ghostty_render_state_get(r.render,9,ie)===0),Te)){const Ba=i[pe+9]*3;Jt=i[ie+Ba],ur=i[ie+Ba+1],yt=i[ie+Ba+2],Vr=!0}if(re===0&&!ve&&(ce&2e3)===0)continue;let jn=ce;me&&(jn|=2048),ve&&(jn|=4096),Vr&&(jn|=8192),te(B),H(q===1?2:1),H(re),te(jn),me&&(H(fe),H(Ie),H(rt)),ve&&(H(Qt),H(fo),H(Tn)),Vr&&(H(Jt),H(ur),H(yt)),re>0&&(Y(re),I.set(i.subarray(ut,ut+re),G),G+=re),L++}}I[C]=L&255,I[C+1]=L>>>8&255,le++}return N.ghostty_render_state_clean(r.render),I[oe]=le&255,I[oe+1]=le>>>8&255,I.slice(0,G)};function b_(e,t,r){const n=z+88,i=new DataView(N.memory.buffer);if(new Uint8Array(N.memory.buffer).fill(0,n,n+24),t===0)i.setInt32(n,2,!0),i.setInt32(n+8,r|0,!0);else if(t===1)i.setInt32(n,0,!0);else if(t===2)i.setInt32(n,1,!0);else if(t===3)i.setInt32(n,3,!0),i.setUint32(n+8,r>0?r>>>0:0,!0);else return;N.ghostty_terminal_scroll_viewport(e.term,n)}x.termScroll=(e,t,r)=>{const n=cr.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}N&&b_(n,t,r)}},x.termSelect=(e,t,r,n,i,o)=>{const l=cr.get(e);if(!l||l.pending||l.closed||!N)return 0;const c=z+112;if(t===0)return l.dragActive=!1,N.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(N.memory.buffer).fill(0,c,c+20),N.ghostty_terminal_select_all(l.term,c)===0&&N.ghostty_terminal_set(l.term,22,c)===0?1:0;const f=new DataView(N.memory.buffer),u=new Uint8Array(N.memory.buffer);N.ghostty_terminal_get(l.term,1,z);const d=Math.max(1,f.getUint16(z,!0));N.ghostty_terminal_get(l.term,2,z);const p=Math.max(1,f.getUint16(z,!0)),_=(y,E)=>y<=0?0:y>=E?E-1:y|0,h=_(r,d),g=_(n,p),w=_(i,d),m=_(o,p),v=z+40,R=z+64,b=z+136;if(u.fill(0,v,v+48),f.setInt32(v,1,!0),f.setUint16(v+8,h,!0),f.setUint32(v+12,g,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,b,b+24),N.ghostty_terminal_grid_ref(l.term,v,b+4)!==0?0:(f.setUint32(b,t===2?20:24,!0),u.fill(0,c,c+20),(t===2?N.ghostty_terminal_select_word(l.term,b,c):N.ghostty_terminal_select_line(l.term,b,c))===0&&N.ghostty_terminal_set(l.term,22,c)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const y=z+16;f.setBigUint64(y+8,0n,!0),N.ghostty_terminal_get(l.term,9,y);const E=Number(f.getBigUint64(y+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=h,l.dragScreenY0=E+g,l.dragActive=!0}return u.fill(0,v,v+48),f.setInt32(v,2,!0),f.setUint16(v+8,l.dragScreenX0,!0),f.setUint32(v+12,l.dragScreenY0>>>0,!0),f.setInt32(R,1,!0),f.setUint16(R+8,w,!0),f.setUint32(R+12,m,!0),u.fill(0,c,c+20),N.ghostty_terminal_grid_ref(l.term,v,c)!==0||N.ghostty_terminal_grid_ref(l.term,R,c+8)!==0?0:N.ghostty_terminal_set(l.term,22,c)===0?1:0}return 0};function wv(e,t){if(N.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(N.memory.buffer),n=new Uint8Array(N.memory.buffer);if(r.setUint32(z,e.rowIt,!0),N.ghostty_render_state_get(e.render,4,z)!==0)return"";const i=z+256,o=z+176,l=z+192,c=BigInt(hd),f=[];for(;N.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(N.memory.buffer),n=new Uint8Array(N.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(i,8,!0),N.ghostty_render_state_row_get(e.rowIt,4,i)!==0)continue;u=r.getUint16(i+4,!0),d=r.getUint16(i+6,!0)}if(r.setUint32(z,e.cells,!0),N.ghostty_render_state_row_get(e.rowIt,3,z)!==0)continue;let p=0,_="";for(;N.ghostty_render_state_row_cells_next(e.cells);){const h=p++;if(h<u||h>d)continue;if(N.ghostty_render_state_row_cells_get(e.cells,1,z)===0){const w=Number(r.getBigUint64(z,!0)>>c&3n);if(w===2||w===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const g=N.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;_+=g>0?_d(n.subarray(l,l+Math.min(g,64))):" "}f.push(_.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}x.termText=(e,t)=>{const r=cr.get(e);if(!r||r.pending||r.closed||!N)return"";const n=z+112;if(t!==0&&N.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&N.ghostty_formatter_terminal_new&&N.ghostty_formatter_terminal_new(0,z,r.term)===0){let i=new DataView(N.memory.buffer),o=new Uint8Array(N.memory.buffer);const l=i.getUint32(z,!0);o[z]=1,N.ghostty_formatter_set(l,3,z),N.ghostty_formatter_set(l,2,z),N.ghostty_formatter_set(l,4,n);let c="";if(N.ghostty_formatter_format_alloc(l,0,z,z+4)===0){i=new DataView(N.memory.buffer),o=new Uint8Array(N.memory.buffer);const f=i.getUint32(z,!0),u=i.getUint32(z+4,!0);f&&u&&(c=_d(o.subarray(f,f+u))),N.ghostty_free(0,f,u)}return N.ghostty_formatter_free(l),c}return wv(r,t!==0)},x.termMouse=(e,t,r,n,i,o,l,c,f,u)=>{const d=cr.get(e);if(!d||d.pending||d.closed||!N||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(N.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(N.memory.buffer),_=new Uint8Array(N.memory.buffer);_[z]=d.mouseButtons!==0?1:0,N.ghostty_mouse_encoder_set(d.mouse,4,z);const h=z+264;_.fill(0,h,h+36),p.setUint32(h,36,!0),p.setUint32(h+4,l>0?l:1,!0),p.setUint32(h+8,c>0?c:1,!0),p.setUint32(h+12,f>0?f:1,!0),p.setUint32(h+16,u>0?u:1,!0),N.ghostty_mouse_encoder_set(d.mouse,3,h),N.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?N.ghostty_mouse_event_set_button(d.mouseEv,r):N.ghostty_mouse_event_clear_button(d.mouseEv),N.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const g=z+432;p.setFloat32(g,i<0?0:i,!0),p.setFloat32(g+4,o<0?0:o,!0),N.ghostty_mouse_event_set_position(d.mouseEv,g);const w=z+304;if(p.setUint32(z,0,!0),N.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,w,128,z)!==0)return new Uint8Array(0);const m=new DataView(N.memory.buffer).getUint32(z,!0);return m?new Uint8Array(N.memory.buffer).slice(w,w+m):new Uint8Array(0)},x.termClose=e=>{const t=cr.get(e);t&&(cr.delete(e),!(t.pending||t.closed||!N)&&(t.mouseEv&&N.ghostty_mouse_event_free(t.mouseEv),t.mouse&&N.ghostty_mouse_encoder_free(t.mouse),N.ghostty_render_state_row_cells_free(t.cells),N.ghostty_render_state_row_iterator_free(t.rowIt),N.ghostty_render_state_free(t.render),N.ghostty_terminal_free(t.term),cr.delete(e)))};const e2=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,t2=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,yv=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,gd=3;function Zs(e){if(e){Ee&&Ee.cancelPendingMipmap&&Ee.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const w_=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Oe=null,ec=null,xd=null,Pl=null;function fr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function Ev(e){if(Oe)return Oe;if(typeof e!="function")return null;let t=null;try{t=e(kv())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<w_.length;r++)if(typeof t[w_[r]]!="function")return null;return Oe=t,Oe}function y_(e,t){typeof t=="function"&&(xt||V||ee==="webgl2"||ee==="none"||hr&&hr.settled||(xd=e,ec=t,hr&&!hr.settled&&typeof hr.onCompanion=="function"&&hr.onCompanion(e===gd?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{y_(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&y_(e.abi,e.factory)}function Tv(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(tc&&typeof URL=="function")try{const n=e?new URL(tc,e):new URL(tc),i=new URL("./host_webgpu.js",n);return n.search&&(i.search=n.search),i.href}catch{}return"./host_webgpu.js"}function E_(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,i=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&i>=64&&o>=262144}function vd(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Ut=Math.max(0,Ut-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Ut+t<=K_?(Ut+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!xt&&!V&&ee==="webgpu"?(Ae(0,()=>Vn("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function Cl(){if(Pl){const t=Pl;Pl=null,t({cancelled:!0})}if(!hr)return;const e=hr;if(hr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,fr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const Rv=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function Nf(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function Av(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&Rv.test(r[n]))return!0}return!1}function T_(){if(hr||xt||V||!fc())return hr;const e=Nf();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const i={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};i.promise=new Promise(u=>{n=u}),i.settle=u=>{if(i.settled){u&&u.device&&fr(u.device);return}if(i.settled=!0,i.onCompanion=null,i.timer&&(clearTimeout(i.timer),i.timer=0),i.script&&(i.script.onload=null,i.script.onerror=null,i.script=null),!u||!u.ok){if(i.device){const d=i.device;i.device=null,fr(d)}u&&u.device&&fr(u.device)}n(u)},i.promise.catch(()=>{}),hr=i;let o=null,l=null,c=!1;const f=()=>{if(c||i.settled||i.cancelled||V||!o||!l)return;c=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{i.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(i.settled||i.cancelled||V)){if(!d||!d.ok){i.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}i.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{i.settled||i.cancelled||V||i.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(i.onCompanion=u=>{if(i.settled||i.cancelled||V)return;if(!u||!u.ok||typeof u.factory!="function"){i.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=Ev(u.factory);if(!d){i.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},i.timer=setTimeout(()=>{i.timedOut=!0,i.timer=0,i.settle({ok:!1,reason:"wgpu-timeout"})},r),ec)i.onCompanion(xd===gd?{ok:!0,factory:ec}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")i.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=Tv();if(!u)i.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");i.script=d,d.async=!0,d.src=u,d.onload=()=>{i.settled||i.cancelled||V||(ec?i.onCompanion(xd===gd?{ok:!0,factory:ec}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):i.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{i.settled||i.cancelled||V||i.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?i.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{i.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!i.settled&&!i.cancelled&&!V&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||V)return;if(!u)try{u=await e.requestAdapter({})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||V)return;if(!u){i.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=r0();if((!d||d==="auto")&&Av(u)){i.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!E_(u.limits)){i.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{p=await u.requestDevice()}catch{i.settle({ok:!1,reason:"wgpu-device-error"});return}if(i.settled||i.cancelled||V){fr(p);return}if(!p){i.settle({ok:!1,reason:"wgpu-no-device"});return}if(i.device=p,p.limits&&!E_(p.limits)){i.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",h=>{const g=h&&h.error?String(h.error.message||h.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+g)});const _=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:_},f()}catch{i.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{i.settle({ok:!1,reason:"wgpu-probe-error"})}),i}function Mv(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d");if(!i)return null;i.drawImage(e,0,0);const l=i.getImageData(0,0,t,r).data,c=new Uint8Array(t*r*4);for(let f=0;f<c.length;f+=4){const u=l[f+3];u===255?(c[f]=l[f],c[f+1]=l[f+1],c[f+2]=l[f+2],c[f+3]=255):u===0?(c[f]=0,c[f+1]=0,c[f+2]=0,c[f+3]=0):(c[f]=(l[f]*u+127)/255|0,c[f+1]=(l[f+1]*u+127)/255|0,c[f+2]=(l[f+2]*u+127)/255|0,c[f+3]=u)}return c}catch{return null}}function kv(){return{AD_MAX:st,AD_PEAK_W:Lc,ATLAS:4096,BLUR_LAYERS:Dc,FRAME_SNAP_ID_MAX:bm,FRAME_SNAP_ID_MIN:vm,GLASS_SLOTS:Er,H:x,INST:P,LAYER_TEX:We,MB_BLUR_2D_PX:Gp,MB_BLUR_2D_SG:O0,MB_BLUR_7X7_SG:G0,MB_WINS:at,MB_X4_SG:gs,STREAM_TEX:Wr,VEIL_MAX:Pn,VEIL_SETTLE_SEC:qp,VEIL_TAU:zp,adAdvanceCurMask:Kp,adCollectAndMatch:Wp,adFillUniforms:X0,adFinalizeFrame:H0,adNextDt:W0,bandOut:va,bareTextBox:go,blur2dLooks:rm,blurDownsamplePlan:ko,blurParams:ds,boxHits:Vi,captureKeys:dn,closeGlassParts:em,computeDonorPlan:au,customShaders:pn,cut:Q,damageBounds:jo,damageHits:As,damagePinnedSlots:Yi,destroyDeviceOnce:fr,donorEligTids:Rs,fallbackToWebGL2:Vn,finishPresent:Pu,frameBoxes:Oc,frameIndex:Yo,freeVideoPicture:cl,gadBox:Nn,ggb:ms,glassIdleTick:Cc,gmap:bt,grabLevels:eu,grabOf:Hi,grabSame:lm,blurLayerBounds:Gc,blurBitsShiftEq:Pp,grabShiftSame:sm,grad:I0,gshape:N0,guvc:et,images:Ke,inWin:Ae,invalidateWgpuSurfaces:$0,isRedundantClearRect:ou,isSimpleRect:Ss,isWgpuActive:it,layers:ct,liquidKindFor:yc,mbBands:xm,meshExactInt:di,mipCount:cs,outsideCut:nu,plainBlurBits:Lp,plainClip:os,progLevelPx:R0,rememberCapture:Ms,resetsGlassBinding:J0,rtH:nn,rtScale:Sn,rtW:rn,shiftStretched:Bc,shotAt:ot,slotGone:Na,slotsForget:Ti,slotsInvalidate:Hp,slotsInvalidateLayer:Wo,streams:Ot,takeParts:Zp,texSourceOf:$i,underSame:um,underShiftSame:cm,underTake:tu,veilAssign:q0,views:xe,webglBackend:Nc,webglGlassLightAngle:$p,webglRenderDirty:Qp,webglRenderScrollShift:Jp,wins:ne,withVideoPictures:oh,writeRefFrameDataUrl:Uu,get activeBackendKind(){return ee},set activeBackendKind(e){ee=e},get adCurDt(){return Uo},set adCurDt(e){Uo=e},get adCurMask(){return Cr},set adCurMask(e){Cr=e},get adFrameSerial(){return Lr},set adFrameSerial(e){Lr=e},get adMode(){return or},set adMode(e){or=e},get adSameAgain(){return Io},set adSameAgain(e){Io=e},get adSettling(){return ga},set adSettling(e){ga=e},get adSlots(){return Ce},set adSlots(e){Ce=e},get adStreamsSeen(){return No},set adStreamsSeen(e){No=e},get adToldSame(){return Bo},set adToldSame(e){Bo=e},get atlasPagesN(){return er},set atlasPagesN(e){er=e},get canvas(){return $},set canvas(e){$=e},get cb(){return we},set cb(e){we=e},get contextAnew(){return Ll},set contextAnew(e){Ll=e},get cssH(){return Mt},set cssH(e){Mt=e},get cssW(){return Xt},set cssW(e){Xt=e},get curH(){return Ar},set curH(e){Ar=e},get curScale(){return kn},set curScale(e){kn=e},get curW(){return Rr},set curW(e){Rr=e},get cutOn(){return Ue},set cutOn(e){Ue=e},get deviceGen(){return Tt},set deviceGen(e){Tt=e},get dirty(){return St},set dirty(e){St=e},get dirtyTold(){return It},set dirtyTold(e){It=e},get dirtyWhole(){return tt},set dirtyWhole(e){tt=e},get donorOfBuf(){return ui},set donorOfBuf(e){ui=e},get donorPlanReady(){return $o},set donorPlanReady(e){$o=e},get dpr(){return se},set dpr(e){e!==se&&vi(),se=e},get drewMissing(){return Vt},set drewMissing(e){Vt=e},get f32(){return s},set f32(e){s=e},get f32Gen(){return In},set f32Gen(e){In=e},get fallbackLocked(){return xt},set fallbackLocked(e){xt=e},get fastRectOn(){return ks},set fastRectOn(e){ks=e},get firstFrameSubmitted(){return Ld},set firstFrameSubmitted(e){Ld=e},get gadN(){return qo},set gadN(e){qo=e},get glassDrawn(){return si},set glassDrawn(e){si=e},get glassLightAngle(){return Ur},set glassLightAngle(e){Ur=e},get glassSlotsClock(){return Lo},set glassSlotsClock(e){Lo=e},get gn(){return hs},set gn(e){hs=e},get gthrough(){return _s},set gthrough(e){_s=e},get lastB(){return zo},set lastB(e){zo=e},get lastG(){return Go},set lastG(e){Go=e},get lastKept(){return Pr},set lastKept(e){Pr=e},get lastN(){return li},set lastN(e){li=e},get lastR(){return Oo},set lastR(e){Oo=e},get missing(){return un},set missing(e){un=e},get refFrameName(){return En},set refFrameName(e){En=e},get renderBackend(){return Ve},set renderBackend(e){Ve=e},get rendering(){return xa},set rendering(e){xa=e},get shiftCh(){return Vo},set shiftCh(e){Vo=e},get shiftCw(){return Ho},set shiftCw(e){Ho=e},get shiftCx(){return Wi},set shiftCx(e){Wi=e},get shiftCy(){return Ki},set shiftCy(e){Ki=e},get shiftDxPx(){return ci},set shiftDxPx(e){ci=e},get shiftDyPx(){return fi},set shiftDyPx(e){fi=e},get shiftHas(){return lr},set shiftHas(e){lr=e},get stopped(){return V},set stopped(e){V=e},get streamShows(){return Ma},set streamShows(e){Ma=e},get stripsOn(){return Wc},set stripsOn(e){Wc=e},get underIdx(){return Dr},set underIdx(e){Dr=e},get underNowN(){return ua},set underNowN(e){ua=e},get underPicked(){return da},set underPicked(e){da=e},get underRows(){return ht},set underRows(e){ht=e},get underRowsN(){return Po},set underRowsN(e){Po=e},get veil(){return J},set veil(e){J=e},get videoPending(){return _f},set videoPending(e){_f=e},get wgpuFramePipelinesPending(){return lc},set wgpuFramePipelinesPending(e){lc=e},get wgpuLayerGen(){return Pd},set wgpuLayerGen(e){Pd=e},get wgpuPipelinesPending(){return Zf},set wgpuPipelinesPending(e){Zf=e},get wgpuState(){return Ee},set wgpuState(e){Ee=e},get wgpuWin(){return qe},set wgpuWin(e){qe=e},get winActive(){return Z},set winActive(e){Z=e}}}function Sv(e){Oe&&Oe.destroyWgpuWin(e)}function If(){Oe?Oe.destroyWgpuDevice():(Zf=0,lc=0)}function R_(e,t,r){return Oe?Oe.wgpuUploadRgbaTexture(e,t,r):null}function Dv(e){return Oe?Oe.wgpuUploadBitmapTexture(e):null}function A_(e,t=null){return Oe?Oe.wgpuUploadStream(e,t):!1}function Fv(e,t,r){return Oe?Oe.wgpuPutGlyph(e,t,r):!1}function Lv(e,t,r,n,i){return Oe?Oe.wgpuAtlasPut(e,t,r,n,i):!1}function Pv(e){return Oe?Oe.wgpuAtlasResizePages(e):!1}function Cv(e,t,r,n,i,o){return Oe?Oe.wgpuLayerRender(e,t,r,n,i,o):0}function M_(e){return Oe?Oe.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function Uv(e){return Oe?Oe.wgpuSetupPopupWindow(e):!1}function bd(e,t){const n=(t||De||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const i of[...e.attributes])i&&i.name&&i.name!=="style"&&i.name!=="id"&&i.name!=="class"&&n.setAttribute(i.name,i.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function Nv(){if(Fn&&(cancelAnimationFrame(Fn),Fn=0),aa=!1,Mo(),as(),oi){try{cancelAnimationFrame(oi)}catch{}oi=0}for(let e=1;e<at;e++){const t=ne[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,vc(t.prewarmTimer,t.prewarmIsIdle),wc(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function k_(e,t,r=!1,n=Z){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(Rt&&Rt.size>0){const i=[...Rt.entries()];Rt.clear();const o=[];for(const[l,c]of i){if(c&&c.el&&typeof c.el.releasePointerCapture=="function")try{c.el.releasePointerCapture(l)}catch{}c&&c.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&we&&typeof we.pointer=="function"){const l=n>0?ne[n]:null,c=()=>{if(!(V||!we||typeof we.pointer!="function"))for(let f=0;f<o.length&&!(V||!we||typeof we.pointer!="function"||n>0&&(ne[n]!==l||!l||l.closed||l.closing));f++){const[u,d]=o[f];try{we.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{V||n>0&&(ne[n]!==l||!l||l.closed||l.closing)||Ae(n,c)}):c()}}}function Iv(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;Aa(e);const i=e.createTexture();return i?(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||Xs(e)?(e.deleteTexture(i),null):i):null}function Vn(e,t,r=!1){if(xt||V)return!1;const n=ee==="webgpu",i=!!(r||Fi);xt=!0,Tt++,Cl(),Kc(!0,i),Nv(),If();const o=$;if(t&&o){if(k_(o,De,i,0),rr){try{rr.abort()}catch{}rr=null}if(nr){try{nr.disconnect()}catch{}nr=null}$=bd(o,De),ne[0]&&(ne[0].canvas=$)}$l=!1,Jf=!1,Ve=Nc,n&&(er=1,Pt=[[0,0]]);try{ri()}catch(l){return a=null,ee="none",Se=e+"+webgl2-failed",Ya("none",Se),x.stop(),ja("invar:fatal",{backend:"none",reason:Se,error:l}),!1}if(ee="webgl2",Se=e,Ya("webgl2",e),t&&typeof Va=="function"&&Va($),n){Ko(),ct.clear();for(const c of pn.values())c.prog=null,c.wgpu=null;Ds=null,Jo=null,Zo=null,el=null,tl=null,rl=null,ft=null,Dt=-1,br();for(const c of Ot.values())c.tex=null,c.wgpuTex=null,c.wgpuView=null,ul(c);const l=yf(a);for(const[c,f]of Ke)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const u=Iv(a,f.w,f.h,f.cpuPixels);if(u){f.cpuPixelsOwned&&(Ut=Math.max(0,Ut-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:cs(f.w,f.h),lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(Ut=Math.max(0,Ut-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Ui.delete(He+":"+c),f.pdf?Wu(c,f):Ef(c,f.bytes||f.blob,f.maxPx)}for(let c=1;c<at;c++){const f=ne[c];if(!f||f.closed||f.closing)continue;let u=!1;if(Ae(c,()=>{try{if(k_($,De,i,c),rr){try{rr.abort()}catch{}rr=null}if(nr){try{nr.disconnect()}catch{}nr=null}$=bd($,De),f.canvas=$,ri(),Ko(),Dt=-1,f.texs.clear(),Td(),typeof Va=="function"&&Va($),u=!0}catch(d){x.log("invar popup fallback rebuild failed ("+c+"): "+d)}}),!u){Na(f,!0);try{f.win.close()}catch{}}}Ll=!0,ge&&(i?queueMicrotask(()=>{!V&&ge&&ge(f0,1,0)}):ge(f0,0,0))}else for(const l of Ot.values())l.shown&&!l.tex&&ul(l);return ja("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Tt}),tt=!0,_t=!1,x.requestFrame(),!0}function wd(e,t){a=null,ee="none",Se=e,Ya("none",Se),x.stop(),ja("invar:fatal",{backend:"none",reason:Se,error:t})}let Ul=null;function S_({warmPipelines:e=!1}={}){if(V)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Ul)return e?Ul.then(async n=>V?{backend:"none",fallbackReason:"stopped"}:ee==="webgpu"&&Ee&&Ee.backend?(await Ee.backend.warmCorePipelines({requireKind0:!0}),V?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Se}):n):Ul;if(ee!=="pending")return e&&ee==="webgpu"&&Ee&&Ee.backend?Ee.backend.warmCorePipelines({requireKind0:!0}).then(()=>V?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Se}):Promise.resolve({backend:ee,fallbackReason:Se});const t=(async()=>{const n=++Tt,i=cc();if(i==="webgpu"&&!xt){const R=n0();R&&(xt=!0,Se=R)}if(i!=="webgpu"||xt){if(Cl(),ee==="pending"){try{ri()}catch(R){const b=Se?Se+"+webgl2-failed":"webgl2-failed";throw wd(b,R),R}Ya("webgl2",Se),Se&&ja("invar:backend",{backend:"webgl2",fallbackReason:Se,gen:Tt})}return V?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Se}}if(!Nf()){if(!Vn("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Se}}const l=hr||T_(),c=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(V)return c&&c.device&&fr(c.device),{backend:"none",fallbackReason:"stopped"};if(xt||Tt!==n)return c&&c.device&&fr(c.device),{backend:ee,fallbackReason:Se};if(!c||!c.ok||!Oe){if(c&&c.device&&fr(c.device),!Vn(c&&c.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Se}}const{device:f,surfFmt:u}=c;let d=null;try{d=$.getContext("webgpu")}catch{d=null}if(!d){if(fr(f),!Vn("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Se}}$l=!0;let p=null,_=null;const h=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let g=!1;const w=f.lost&&typeof f.lost.then=="function"?f.lost.then(R=>({lost:!0,info:R})):new Promise(()=>{});try{h&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),g=!0),d.configure({device:f,format:u,alphaMode:"premultiplied",usage:yv}),Jf=!0;const R=f.createCommandEncoder();if(f.queue.submit([R.finish()]),g){g=!1;let b=null;const y=new Promise(F=>{b=F,Pl=F}),E=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),T=Number.isFinite(E)&&E>0?E:3e3;let k=0;const S=new Promise(F=>{k=setTimeout(()=>{k=0,F({timedOut:!0})},T)}),D=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);D.catch(()=>{});try{const F=await Promise.race([D.then(U=>({errs:U})),w,y,S]);if(!(F&&F.cancelled)){if(F&&F.timedOut)p="wgpu-init-scope-timeout";else if(F&&F.lost)_="wgpu-lost-before-frame:"+(F.info&&F.info.reason||"unknown");else if(F&&F.errs){const U=F.errs.find(Boolean);U&&(p="wgpu-init-scope-error:"+(U.message||String(U)))}}}finally{k&&(clearTimeout(k),k=0),Pl===b&&(Pl=null)}}}catch{g&&(g=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(V)return fr(f),{backend:"none",fallbackReason:"stopped"};if(xt||Tt!==n)return fr(f),{backend:ee,fallbackReason:Se};if(p||_){if(fr(f),!Vn(p||_,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Se}}const m=n;let v=null;try{$f=Math.min(256,(f.limits&&f.limits.maxTextureArrayLayers)|0||256),v=Oe.createWebGPUBackend(c)}catch{if(fr(f),!Vn("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Se}}Ee=v.state,l&&l.device===f&&(l.device=null),qe={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ne[0]&&(ne[0].wgpuWin=qe),Ve=v,f.lost&&typeof f.lost.then=="function"&&f.lost.then(R=>{V||f.__invarDestroyed||R&&R.reason==="destroyed"||Tt!==m||ee!=="webgpu"||Ae(0,()=>Vn("wgpu-device-lost:"+(R&&R.reason||"unknown"),!0))}).catch(()=>{}),Ya("webgpu",null),ja("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Tt});for(const R of Ot.values())R.shown&&!R.wgpuTex&&ul(R);return e?await v.warmCorePipelines({requireKind0:!0}):v.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),V?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Se}})();Ul=t;const r=()=>{Ul===t&&(Ul=null)};return t.then(r,r),t}x.run=(e,t,r,n,i,o)=>{document.title=e,$=document.getElementById("c"),zn&&$&&$.style&&($.style.zIndex="1"),Qe=document.getElementById("ime"),Qe&&Qe.style&&(Qe.style.whiteSpace="pre",Qe.style.overflowWrap="normal",Qe.style.pointerEvents="none",Qe.style.tabSize="8"),dr=e_(document,Qe),ll("graphics");let c=cc()==="webgpu"&&!xt,f=null;if(c){const d=n0();d?(xt=!0,Se=d,c=!1,f=d):Nf()||(xt=!0,Se="wgpu-unsupported",c=!1,f="wgpu-unsupported")}let u=null;if(!c){Cl();try{ri()}catch(d){wd(f?f+"+webgl2-failed":"webgl2-failed",d);return}Ya(Ve.kind,Se),Se&&ja("invar:backend",{backend:"webgl2",fallbackReason:Se,gen:Tt});for(const d of Ot.values())d.shown&&!d.tex&&ul(d)}a_(),xe.size&&Ou(),Kv(),ne[0]={wid:0,win:window,closed:!1,closing:!1,wake:s0,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:rr,rebindCanvasEl:Va,activePointers:Rt},window.addEventListener("pagehide",()=>{for(let d=1;d<at;d++){const p=ne[d];if(p&&!p.closed){Na(p,!1);try{p.win.close()}catch{}}}}),Hf=0,we={frame:t,pointer:r,wheel:n,key:(d,p)=>{Hf=p,i(d,p)},text:o},window.__mb=we,u0(),ll("firstFrame"),c?(u=S_({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([vh,u]).then(()=>{V||ee==="none"||ee==="pending"||(Li=!0,x.requestFrame())})):vh.then(()=>{V||ee==="none"||(Li=!0,x.requestFrame())})};const Bv=17,D_=new Map;function Ov(e){Object.assign(e,{canvas:$,gl:a,vs:Mn,vsAd:jr,prog:jf,progs:pt,progFlat:Wa,ufVp:ql,progRect:$n,urVp:Xl,urScale:Wl,urTop:Kl,urBlur:Hl,progGen:Et,progNow:nt,postProgs:Qn,adProg:Cn,adPeakProg:Un,vao:Jn,quadBuf:ic,instTex:$r,instTexRows:xo,blCompTex:vo,glBound:Vl,maxTex2d:ca,atlasTex:Zt,standTex:be,ta:Qe,pw:dr,U:o0,ADU:Fr,ADPU:pa,extParallel:bo,pvs:wo,progsAll:yo,glGen:Tr,prewarmQueued:Ka,prewarmTimer:Zn,prewarmIsIdle:Ha,prewarmInFlight:ye,prewarmPlan:Me,prewarmPolls:Ct,prewarmNeedIdle:ea,prewarmTarget:en,shaderWaitRaf:tr,shaderWaitStart:zt,shaderWaitReadyCount:Si,shaderWaitHidden:ta,shaderDeferred:qt,presentedOnce:Di,lastPresentAt:Yl,startNeededGen:tn,startNeededScale:$a,startNeededPending:At,pendingFences:Qa,pendingProgs:vt,pendingFlat:Qr,pendingRect:Jr,pendingPostProgs:Zr,pendingAd:pr,pendingAdPeak:mr,cssW:Xt,cssH:Mt,dpr:se,curW:Rr,curH:Ar,curScale:kn,rectLeft:Ql,rectTop:Jl,rectValid:ra,sizeDirty:Eo,sizeObserver:nr,lv:ae,lvW:la,lvH:sa,bdTex:Je,lensLv:lt,lensW:on,lensH:ln,lensOx:Gi,lensOy:zi,lensVpW:ni,lensVpH:ai,lensPh:ii,blTex:kr,blFb:ir,blW:fs,blH:us,blPy:Re,blPyW:sn,blPyH:cn,blPyCache:Sr,glassSlots:mt,glassSlotsClock:Lo,glassFrameSeq:ps,adTex:ma,adFb:ha,adPeakTex:_a,adPeakFb:qi,adCur:Xi,adSlots:Ce,veil:J,adLastTime:Co,adFrameSerial:Lr,adSettling:ga,adRaf:oi,adStreamsSeen:No,adSameAgain:Io,lastN:li,lastR:Oo,lastG:Go,lastB:zo,lastKept:Pr,f32:s,cv:he,cv2:je,cvOk:_t,ufVpW:ws,ufVpH:ys,target:Ge,dirty:St,dirtyWhole:tt,dirtyTold:It,shiftHas:lr,shiftCx:Wi,shiftCy:Ki,shiftCw:Ho,shiftCh:Vo,shiftDxPx:ci,shiftDyPx:fi,missing:un,drewMissing:Vt,cutOn:Ue,glassLightAngle:Ur,uploadedFor:Dt,imeActive:so,composing:Kn,compHasData:Ua,imeX:Ml,imeY:Ff,imeH:Lf,imePendingPos:Hn,taHad:bi,imeKind:Qs,viewLayer:zn,under:Ta,coverBoxes:xn,takePresses:Dl,doc:De,hostWin:na,glassIdle:Xo,wgpuWin:qe,canvasAbort:rr,rebindCanvasEl:Va,activePointers:Rt})}function Gv(e){({canvas:$,gl:a,vs:Mn,vsAd:jr,prog:jf,progs:pt,progFlat:Wa,ufVp:ql,progRect:$n,urVp:Xl,urScale:Wl,urTop:Kl,urBlur:Hl,progGen:Et,progNow:nt,postProgs:Qn,adProg:Cn,adPeakProg:Un,vao:Jn,quadBuf:ic,instTex:$r,instTexRows:xo,blCompTex:vo,glBound:Vl,maxTex2d:ca,atlasTex:Zt,standTex:be,ta:Qe,pw:dr,U:o0,ADU:Fr,ADPU:pa,extParallel:bo,pvs:wo,progsAll:yo,glGen:Tr,prewarmQueued:Ka,prewarmTimer:Zn,prewarmIsIdle:Ha,prewarmInFlight:ye,prewarmPlan:Me,prewarmPolls:Ct,prewarmNeedIdle:ea,prewarmTarget:en,shaderWaitRaf:tr,shaderWaitStart:zt,shaderWaitReadyCount:Si,shaderWaitHidden:ta,shaderDeferred:qt,presentedOnce:Di,lastPresentAt:Yl,startNeededGen:tn,startNeededScale:$a,startNeededPending:At,pendingFences:Qa,pendingProgs:vt,pendingFlat:Qr,pendingRect:Jr,pendingPostProgs:Zr,pendingAd:pr,pendingAdPeak:mr,cssW:Xt,cssH:Mt,dpr:se,curW:Rr,curH:Ar,curScale:kn,rectLeft:Ql,rectTop:Jl,rectValid:ra,sizeDirty:Eo,sizeObserver:nr,lv:ae,lvW:la,lvH:sa,bdTex:Je,lensLv:lt,lensW:on,lensH:ln,lensOx:Gi,lensOy:zi,lensVpW:ni,lensVpH:ai,lensPh:ii,blTex:kr,blFb:ir,blW:fs,blH:us,blPy:Re,blPyW:sn,blPyH:cn,blPyCache:Sr,glassSlots:mt,glassSlotsClock:Lo,glassFrameSeq:ps,adTex:ma,adFb:ha,adPeakTex:_a,adPeakFb:qi,adCur:Xi,adSlots:Ce,veil:J,adLastTime:Co,adFrameSerial:Lr,adSettling:ga,adRaf:oi,adStreamsSeen:No,adSameAgain:Io,lastN:li,lastR:Oo,lastG:Go,lastB:zo,lastKept:Pr,f32:s,cv:he,cv2:je,cvOk:_t,ufVpW:ws,ufVpH:ys,target:Ge,dirty:St,dirtyWhole:tt,dirtyTold:It,shiftHas:lr,shiftCx:Wi,shiftCy:Ki,shiftCw:Ho,shiftCh:Vo,shiftDxPx:ci,shiftDyPx:fi,missing:un,drewMissing:Vt,cutOn:Ue,glassLightAngle:Ur,uploadedFor:Dt,imeActive:so,composing:Kn,compHasData:Ua,imeX:Ml,imeY:Ff,imeH:Lf,imePendingPos:Hn,taHad:bi,imeKind:Qs,viewLayer:zn,under:Ta,coverBoxes:xn,takePresses:Dl,doc:De,hostWin:na,glassIdle:Xo,wgpuWin:qe,canvasAbort:rr,rebindCanvasEl:Va,activePointers:Rt}=e)}function yd(e){if(e===Z)return!0;const t=ne[e],r=ne[Z];return!t||!r||e!==0&&t.closed?!1:(Ov(r),Gv(t),Z=e,!0)}function Ae(e,t){if(e===Z)return t();const r=Z;if(yd(e))try{return t()}finally{yd(r)}}const Hr=()=>Z===0||!ne[0]?a:ne[0].gl,Ei=e=>{const t=e>0&&e<at?ne[e]:null;return t&&!t.closed&&!t.closing?t:null},F_=()=>ot<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function L_(e,t,r,n,i){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),i===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,i);let c=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(c=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,c)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),c}function Ed(){const e=a.createTexture();return e?(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),e):null}function zv(e,t,r){if(!e||!a)return null;let n=e.texs.get(t);if(t>Wr&&t<=We){if(!r.shown)return null;const d=r.shownGen||0;if(n&&n.gen===d)return n.tex;if(a.isContextLost&&a.isContextLost())return null;if(a.activeTexture(a.TEXTURE1),!n){const p=Ed();if(!p)return null;n={tex:p,gen:-1},e.texs.set(t,n)}return a.bindTexture(a.TEXTURE_2D,n.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r.shown),n.gen=d,n.tex}if(n)return n.tex||null;if(a.isContextLost&&a.isContextLost())return null;const i=L_(ne[0].gl,r.tex,r.w,r.h);if(!i)return null;const o=yf(a);let l=r.w,c=r.h,f=i;if(l>o||c>o){const d=o/Math.max(l,c);l=Math.max(1,Math.min(o,Math.round(r.w*d))),c=Math.max(1,Math.min(o,Math.round(r.h*d)));const p=a,_=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1};e.texs.set(t,h);const g=()=>!e.closed&&e.texs.get(t)===h&&$i(t)===r&&r.tex===_;return qu(i,r.w,r.h,l,c,g).then(w=>{if(!w||!g()){e.texs.get(t)===h&&e.texs.delete(t);return}const m=e.gl||p;if(!m||m.isContextLost&&m.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{m.activeTexture(m.TEXTURE1),Aa(m);const v=m.createTexture();if(!v){e.texs.get(t)===h&&e.texs.delete(t);return}if(m.bindTexture(m.TEXTURE_2D,v),m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),m.pixelStorei(m.UNPACK_ALIGNMENT,4),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,l,c,0,m.RGBA,m.UNSIGNED_BYTE,w),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAG_FILTER,m.LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),m.generateMipmap(m.TEXTURE_2D),Xs(m)||m.isContextLost&&m.isContextLost()){m.deleteTexture(v),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=v,h.pending=!1,e.cvOk=!1,e.glassSlots){const R=Math.fround(t);for(let b=0;b<Er;b++)xs(e.glassSlots[b],R)&&(e.glassSlots[b].valid=!1,e.glassSlots[b].refs=null)}x.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}a.activeTexture(a.TEXTURE1),Aa(a);const u=Ed();return u?(a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,l,c,0,a.RGBA,a.UNSIGNED_BYTE,f),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D),Xs(a)||a.isContextLost&&a.isContextLost()?(a.deleteTexture(u),null):(e.texs.set(t,{tex:u,gen:0}),u)):null}function Ti(e){if(Dn)for(let t=1;t<at;t++){const r=ne[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===Z?a:r.gl).deleteTexture(n.tex)}catch{}}}function Td(){if(!(!ne[0]||!ne[0].atlasTex||!Zt))for(let e=0;e<Pt.length&&e<er;e++){const[t,r]=Pt[e];if(!t||!r)continue;const n=L_(ne[0].gl,ne[0].atlasTex,t,r,e);n&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,Zt),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,a.RGBA,a.UNSIGNED_BYTE,n))}}function Na(e,t){if(e.closed)return;Z===e.wid&&yd(0),e.closed=!0;for(const[n,i]of sl)i.owner===e.wid&&sl.delete(n);Dn--;try{const n=e.win.innerWidth,i=e.win.innerHeight;e.role&&n>0&&i>0&&D_.set(e.role,{w:n,h:i,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,e.wgpuWin&&(Sv(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const i of[e.atlasTex,e.standTex])i&&r.deleteTexture(i);for(const i of e.lv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.lensLv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blPy||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blTex||[])i&&r.deleteTexture(i);for(const i of e.blFb||[])i&&r.deleteFramebuffer(i);for(const i of e.glassSlots||[])i.bt&&(r.deleteFramebuffer(i.bfb),r.deleteTexture(i.bt));for(const i of e.adFb||[])i&&r.deleteFramebuffer(i);for(const i of e.adTex||[])i&&r.deleteTexture(i);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const i of e.progs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.postProgs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.pendingProgs||[])Mr(i,r);for(const i of e.pendingPostProgs||[])Mr(i,r);is(e.pendingFences,r);for(const i of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Mr(i,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Mr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const i of e.veil.fb)i&&r.deleteFramebuffer(i);for(const i of e.veil.tex)i&&r.deleteTexture(i)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const i of e.vsAd.values())r.deleteShader(i);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}vc(e.prewarmTimer,e.prewarmIsIdle),wc(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(An).fill(null),postProgs:new Array(Yr+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Yr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(An).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Yf(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:z0(),veil:Pc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of xe.values())n.wid===e.wid&&(to(n)&&cl(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(!t){ne[e.wid]===e&&(ne[e.wid]=null),x.tellState&&x.tellState();return}queueMicrotask(()=>{ne[e.wid]===e&&(ne[e.wid]=null),ge&&ge(Bv,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame()})}function qv(){for(let e=1;e<at;e++){const t=ne[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Na(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(()=>P_(t))}}}function P_(e){if(e.pending=!1,e.raf=0,!(V||e.closed||e.closing)){if(e.win.closed){Na(e,!0);return}!Li||!we||window.__done!==void 0||Ae(e.wid,()=>{u0(),Fi=!0,Yh();const t=performance.now();e.wake.at=-1,Za=t;try{we.frame(Xt,Math.max(1,Mt),se,t)}finally{Za=-1,Fi=!1}})}}function Xv(e){if(!F_()||!ne[0]||!we||ee==="pending"||ee==="none")return 0;let t=1;for(;t<at&&ne[t];)t++;if(t>=at)return 0;let r={};if(e.startsWith("{"))try{const D=JSON.parse(e);D&&typeof D=="object"&&(r=D)}catch{}if(r&&r.overlay===!0)return 0;const n=D=>typeof D=="number"&&D>0&&Number.isFinite(D)?Math.round(D):0,i=typeof r.role=="string"?r.role:"",o=i?D_.get(i):null,l=o?o.w:n(r.w)||Math.round(Xt||900),c=o?o.h:n(r.h)||Math.round(Mt||700),f=n(r.minW),u=n(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let D=1;D<at;D++){const F=Ei(D);if(!(!F||!i||F.role!==i))try{d=F.win.screenX+28,p=F.win.screenY+28}catch{}}const _=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let h=null;try{h=window.open("about:blank","",`popup=yes,width=${l},height=${c}${_}`)}catch{h=null}if(!h)return 0;let g=null;try{g=h.document}catch{g=null}if(!g||!g.body){try{h.close()}catch{}return 0}const w=ne[0],m=document;let v="";try{v=window.getComputedStyle(m.body).backgroundColor||""}catch{v=""}g.title=String(r.title||m.title||"");const R=g.createElement("style");R.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${v||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(g.head||g.documentElement).appendChild(R);const b=g.createElement("canvas"),y=g.createElement("textarea"),E=Z===0?Qe:w.ta;for(const D of E&&E.attributes?[...E.attributes]:[])D.name!=="id"&&D.name!=="style"&&y.setAttribute(D.name,D.value);g.body.appendChild(b),g.body.appendChild(y);const T=e_(g,y),k={wid:t,win:h,role:i,minW:f,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},texs:new Map,canvas:b,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(An).fill(null),postProgs:new Array(Yr+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Yr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(An).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:y,pw:T,U:{},cssW:0,cssH:0,dpr:h.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Yf(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:z0(),veil:Pc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:g,hostWin:h,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map};ne[t]=k,Dn++;let S=!1;if(Ae(t,()=>{try{if(ee==="webgpu"){if(!Uv(k))throw new Error("WebGPU popup context setup failed")}else ri(),Td();a_(h,t),Wv(k),S=!0}catch(D){x.log("window "+t+": "+D)}}),!S){Na(k,!1);try{h.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function Wv(e){const t=e.win,r=e.wid,n=l=>{Il=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Il=0});const i=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",i),t.addEventListener("blur",i);try{e.doc.addEventListener("visibilitychange",i)}catch{}t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(Bf=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),c=Math.max(0,e.minH-t.innerHeight);if(l||c)try{t.resizeBy(l,c)}catch{}}),t.addEventListener("message",ph),t.addEventListener("message",mh);const o=()=>{e.closed||Na(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const Nl=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=Nl(document);for(let t=1;t<at;t++){const r=Ei(t);r&&(e|=Nl(r.doc))}return e},x.windowsSaid=()=>{let e=String(Nl(document));for(let t=1;t<at;t++){const r=Ei(t);r&&(e+=","+t+":"+Nl(r.doc))}return e},x.windows=(e,t,r)=>{if(e===0)return F_()?1:0;if(e===1)return Xv(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=Ei(t);if(!n)return 0;if(n.win.closed)return Na(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=Ei(t);return n?(n.closing=!0,queueMicrotask(()=>{Na(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return Z;if(e===5){const n=t<0?Z:t,i=String(r||"");if(n===0)return document.title=i,1;const o=Ei(n);if(!o)return 0;try{o.doc.title=i}catch{return 0}return 1}if(e===8){if(t===0)return 8|Nl(document);const n=Ei(t);return n?8|Nl(n.doc):0}return 0};let Il=0,Bf=null,Rd=0;const Ad=new Map;x.modsHeld=()=>Il,x.nonModKeysHeld=()=>{let e=0;for(const t of Ad.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>Rd;let Bl=null,C_="0,0,0,0",U_=!1;function Of(){if(!Bl&&document.body&&document.body.appendChild){Bl=document.createElement("div");const c=Bl.style;c.position="fixed",c.left=c.top="0",c.width=c.height="0",c.visibility="hidden",c.pointerEvents="none",c.paddingTop="env(safe-area-inset-top, 0px)",c.paddingRight="env(safe-area-inset-right, 0px)",c.paddingBottom="env(safe-area-inset-bottom, 0px)",c.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(Bl)}if(!Bl||!window.getComputedStyle)return;const e=window.getComputedStyle(Bl),t=c=>{const f=parseFloat(c);return f>0?f:0},r=t(e.paddingTop),n=t(e.paddingRight),i=t(e.paddingLeft),o=Gf()>0?0:t(e.paddingBottom),l=[r,o,i,n].join(",");l!==C_&&(C_=l,x.post("system",JSON.stringify({bars:{top:r,bottom:o,left:i,right:n}})))}x.barsNow=Of;const N_=()=>location.pathname+location.search+location.hash;x.historyLocation=N_,x.historyPush=e=>{history.pushState(null,"",e)},x.historyReplace=e=>{history.replaceState(null,"",e)},x.historyBack=()=>{history.back()},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>X_,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function Kv(){const e=n=>{Il=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{Il=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&(Bf=n,n.preventDefault())},{capture:!0});const r=()=>{Of()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{x.post("history",JSON.stringify({location:N_()}))}),U_=!0,Of()}x.renderInit=(e,t,r)=>{Tt++,Cl(),If(),xa=!0,$=document.getElementById("c"),$l&&$&&($=bd($,De),ne[0]&&(ne[0].canvas=$)),zn&&$&&$.style&&($.style.zIndex="1"),$l=!1,Jf=!1,Xt=e,Mt=t,se!==r&&vi(),se=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",xt=!0,Ve=Nc;try{ri()}catch(n){throw wd("webgl2-failed",n),n}Ya(Ve.kind,null)},x.renderInitAsync=async(e,t,r)=>(xa=!0,$=document.getElementById("c"),zn&&$&&$.style&&($.style.zIndex="1"),Xt=e,Mt=t,se!==r&&vi(),se=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",ee==="webgpu"&&qe&&(qe.cvOk=!1,qe.swapOk=!1,Pr=!1),S_({warmPipelines:!0})),x.renderPixels=()=>Ve.readCanvasRgba(),x.renderPixelsAsync=async()=>Ve.kind==="webgpu"&&typeof Ve.readCanvasRgbaAsync=="function"?Ve.readCanvasRgbaAsync():Ve.readCanvasRgba(),x.renderInfo=()=>Ve.info(),x.renderGrabOf=(e,t,r,n)=>{const i=n*P,o=s;s=new Float32Array(i+P),s.set(e.subarray(0,i));try{const l=Hi(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{s=o}};let Ri=!1;x.keyCatch=e=>{Ri=!!e};function Gf(){if(Z!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Mt-e.height-e.offsetTop;return t>=1?t:0}x.imeInset=Gf;const I_=1<<30,Hv=32<<20,Vv=16*1024*1024,Yn=new Map;let Yv=1,Md=null;const Ia=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function jv(e){if(e.type==="image/png")return e.size<=I_?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Hv)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>Vv)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(i=>r.toBlob(i,"image/png"));return n?n.size<=I_?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=Yv++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};Yn.set(e,t);const r=Md;return Md=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const i of r.files)i.size>1024*1024*1024||t.files.push([i.name||(i.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await i.arrayBuffer())])}else if(n&&n.read)for(const i of await n.read()){i.types.includes("text/plain")&&(t.text=await(await i.getType("text/plain")).text());const o=i.types.find(l=>l.startsWith("image/"));if(o)try{const[l,c]=await jv(await i.getType(o));t.picture=l,c&&(t.png=c)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Le(r1,e,1),x.requestFrame()})(),e},x.clipState=e=>Yn.has(e)?Yn.get(e).state:-1,x.clipPicture=e=>(Yn.get(e)||{}).picture||0,x.clipText=e=>(Yn.get(e)||{}).text||"",x.clipPng=e=>(Yn.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(Yn.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(Yn.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(Yn.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{Yn.delete(e)},x.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Ai=null,kd=!1;x.keepAwake=e=>{kd=!!e,e&&!Ai&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!kd){t.release();return}Ai=t,t.addEventListener("release",()=>{Ai===t&&(Ai=null)})}).catch(()=>{}):!e&&Ai&&(Ai.release().catch(()=>{}),Ai=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&kd&&!Ai&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,fc()&&Nf()&&T_()})();
