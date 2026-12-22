(()=>{const O_='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',G_='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',z_='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',tc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",rc=new URLSearchParams(location.search),x={},q_=typeof document<"u"?String(document.title||"").trim():"";let Dd=null,Ol=null;const nc=new Map,X_=e=>{const r=(Ol?Ol.get(e):null)??rc.get(e);if(r==null&&e.startsWith("INVAR_")){const n="MBUI_"+e.slice(6);return(Ol?Ol.get(n):null)??rc.get(n)??""}return r??""};x.env=e=>{const t=typeof location<"u"?location.search:"";t!==Dd&&(Dd=t,Ol=t?new URLSearchParams(t):null,nc.clear());const r=String(e);if(nc.has(r))return nc.get(r);const n=X_(r);return nc.set(r,n),n};let ye=null,Hf=0;const Gl=13,za=20,zl=21,vr=22,Vf=vr+1,qa=vr+2,ac=[0,2,7,11,za],_o=[];ac.forEach((e,t)=>{_o[e]=qa+1+t});const En=qa+1+ac.length,Kr=8,br=32,go=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function Yf(){return Array.from({length:br},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let $,a,Tn,Hr,jf,ft=new Array(En).fill(null),Xa,ql,jn,Xl,Wl,Kl,Hl,wt=0,rt=null,$n=new Array(Kr+1).fill(null),Qn,ic,Vr,xo=0,vo,Vl=null,$t,Ee,$e,cr,Qt=1,Dt=[[0,0]],$f=256,bo=null,wo=null,yo=!1,Yr=null,jr=null,$r=new Array(Kr+1).fill(null),fr=null,ur=null,wr=0,Wa=!1,Jn=0,Ka=!1,Te=null,Me=null,Ft=0,Zn=!1,Qr=null,Jt=0,Bt=0,Si=0,ea=!1,Ot=!1,Di=!1,Yl=0,Qf=null,oc=!1;const jl=new Set;let re="pending",Fe=null,yt=0,_t=!1,$l=!1,Jf=!1,Fd=!1,Re=null,qe=null,Zf=0,lc=0,dr=null,Ld=0,Lt=0;const W_=64*1024*1024;let Zt=null,Ha=null,yr=new Map,e0=!1,sc=null,t0=!1;x.ready=new Promise(e=>{sc=e});function K_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),i=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(i.test(t)||i.test(r)||i.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function H_(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Pd(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function r0(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function n0(){const e=r0();return e&&e!=="auto"?null:K_()?"wgpu-mobile-fallback":H_()?"wgpu-safari-fallback":null}function cc(){const e=r0();return!e||e==="auto"?"webgpu":e}function fc(){return cc()==="webgpu"&&!n0()&&!_t}function at(){return re==="webgpu"&&!!(Re&&!Re.lost&&Re.device)}function Va(e,t=null){if(re=e,Fe=t,!t0&&(t0=!0,sc)){const r=sc;sc=null,r({backend:re,fallbackReason:Fe})}}function Ya(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let Jr=-1,ja=0,Et=[],$a=[],Ce,a0=!1,i0=!1,gt=new Array(En).fill(null),Er=0,Tr=0,Rn=1;const Zr=()=>Er||$.width,en=()=>Tr||$.height,An=()=>Rn||fe;let o0={},Gt=0,Tt=0,fe=1,Ql=0,Jl=0,ta=!1,Le=typeof document<"u"?document:null,ra=window;const nt=16,ae=new Array(nt).fill(null);let te=0,Mn=0,Eo=!0,er=null;const L=64,Cd=1024;let c=new Float32Array(L*4096),na=!1,kn=0;window.__logs=[];const Ud=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,uc=rc.get("shot_at"),it=uc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(uc)?Number(uc):-2;let Zl=0,Qa=0,Fi=!1,dc=-1;function l0(e){if(na=!1,kn=0,typeof e=="number"&&e>=0){if(dc>=0){const r=e-dc;r>=3&&r<=25&&(To=To*.8+r*.2)}dc=e}else dc=-1;u0(),Fi=!0,e0=!1,Vh();const t=it>=0?Zl:performance.now();if(s0.at=-1,Ja=t,ye.frame(Gt,Math.max(1,Tt-Gf()),fe,t),Ja=-1,Fi=!1,!H){if(it===-2){Qa++;const r="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(uc);window.__shot={frame:Qa,t,fail:r},x.log("SHOT FAIL: "+r);return}if(it<0){Qa++;return}if(!e0&&(Qa++,!(Yd>0))){if(t>=it){window.__shot={frame:Qa,t},x.log(`SHOT ${Qa} ${t}`);return}Zl=Qa*(1e3/60),x.requestFrame()}}}let Li=!1,H=!1;x.stop=()=>{H=!0,xi(),Mr=null;for(const e of ae)e&&(e.blPyCache=null);sl.clear(),pn=new Float32Array(0),In=null,typeof Cl=="function"&&Cl(),x1(),typeof Kc=="function"&&Kc(!1);for(const e of be.values())to(e)&&cl(e);for(const e of be.values())e.kind===6&&(e.camGen++,gf(e));typeof If=="function"&&If(),t0||Va("none","stopped"),kn&&cancelAnimationFrame(kn),na=!1,kn=0;for(let e=1;e<nt;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),Y_(),typeof l_=="function"&&l_(),typeof u_=="function"&&u_(),it>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Ja>=0?Ja:Zl;window.__shot={frame:Qa,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>H,x.requestFrame=()=>{H||!ye||!Li||window.__done!==void 0||window.__shot!==void 0||(na||(na=!0,kn=requestAnimationFrame(l0)),Mn&&Ov())};function Nd(){!na||!kn||it>=0||te!==0||(cancelAnimationFrame(kn),l0())}x.framesPaced=e=>{it>=0||!(e>0)||1e3/e<=To*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*To))};const s0={at:-1};let Ja=-1,To=1e3/60,Pi=-1;x.wakeAfter=e=>{if(H||it>=0)return;const t=te,r=t===0?null:ae[t],n=r?r.wake:s0,i=r?f=>{r.closed||r.win.requestAnimationFrame(f)}:requestAnimationFrame,o=(Ja>=0?Ja:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=f=>{if(H){n.at=-1,Pi=-1;return}if(Pi>=0&&f-Pi>0&&f-Pi<100&&(To=f-Pi),Pi=f,n.at===o){if(performance.now()<o-.5){i(l);return}n.at=-1,Pi=-1,!(H||!ye||!Li||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&L_(r):na||(na=!0,l0()))}},s=Math.max(0,o-performance.now()-2*To);setTimeout(()=>{H||i(l)},s)},x.now=()=>it>=0?Zl:performance.now(),x.ownClock=()=>it>=0,x.wallMs=()=>it>=0?179e10+Zl:Date.now(),x.utcOffsetMin=e=>it>=0?0:-new Date(e).getTimezoneOffset();const V_=3,pc=16*1024*1024,tr=new Map,aa=new Map;let Id=1,Bd=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=Id++,i=document.createElement("input");i.type="file",i.multiple=t!==3,t===1&&(i.accept="image/*,video/*"),t===3&&(i.accept="image/*",i.capture="environment"),t===4&&(i.webkitdirectory=!0,i.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};tr.set(n,o);const l=(s,f=[])=>{if(o.cancelled||tr.get(n)!==o){for(const u of f)aa.delete(u);return}o.state===0&&(o.files=s,o.heldIds=f,o.state=1,Od(n,o),x.requestFrame())};return i.addEventListener("cancel",()=>l([])),i.addEventListener("change",async()=>{const s=[],f=[];for(const u of i.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>pc){const p=Bd++;aa.set(p,u),f.push(p),s.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,f)}),i.click(),n},x.pickState=e=>{const t=tr.get(e);return t?(t.drop&&Q_(e,t),t.state):-1},x.pickCount=e=>tr.get(e)?.files.length||0,x.pickName=(e,t)=>tr.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>tr.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=tr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=tr.get(e);if(t){if(t.cancelled=!0,t.drop=null,Ro.delete(e),!t.taken)for(const r of t.heldIds)aa.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}tr.delete(e)};function Od(e,t){ve&&queueMicrotask(()=>{H||!ve||t.cancelled||tr.get(e)!==t||ve(V_,e,1)})}function Y_(){for(const e of tr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);tr.clear(),aa.clear(),Ro.clear(),es=pc}x.heldFile=e=>{const t=aa.get(e);return aa.delete(e),t||null},x.pickRelease=e=>{aa.delete(e)};const Gd=50,zd=256*1024*1024,j_=32;let es=pc;x.setDropInlineLimit=e=>{const t=Number(e);es=!Number.isFinite(t)||t<0?pc:Math.min(Math.floor(t),zd)},x.dropInlineLimit=()=>es;const Ro=new Set,$_=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=Gd)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof o.getAsFile=="function"?o.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const o of Array.from(e.files||[])){if(t.length>=Gd)break;o&&t.push(o)}return t};x.dropFiles=e=>{if(H)return 0;const t=$_(e);if(t.length===0)return 0;for(;Ro.size>=j_;)x.pickEnd(Ro.values().next().value);const r=Id++;return tr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Ro.add(r),r};const Q_=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Ro.delete(e);const n=t.reading=[],i=t.heldIds;let o=0;const l=(s,f)=>{const u=Bd++;aa.set(u,s),i.push(u),n.push({name:f,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||H);s++){const f=r[s];r[s]=null;const u=String(f.name||""),d=Number(f.size)||0;if(es===0||d>es||o+d>zd){l(f,u);continue}try{const p=new Uint8Array(await f.arrayBuffer());if(t.cancelled||H)break;o+=p.length,n.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||H||tr.get(e)!==t){for(const s of i)aa.delete(s);return}t.files=n,t.state=1,Od(e,t),x.requestFrame()},Ao=new Map,ts=[],J_=6e4;let Z_=1;const qd=e=>{for(let t=ts.length-1;t>=0;t--)if(!(!e&&performance.now()-ts[t].at<J_)){try{URL.revokeObjectURL(ts[t].url)}catch{}ts.splice(t,1)}};window.addEventListener("pagehide",()=>qd(!0));const e1=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=Z_++;return Ao.set(n,{name:e1(e),mime:String(t||""),way:r,parts:[],state:0}),n},x.keepAppend=(e,t)=>{const r=Ao.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=Ao.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,qd(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));ts.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=Ao.get(e);return t?t.state:3},x.keepWhere=e=>{const t=Ao.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{Ao.delete(e)},x.setAppState=e=>{let t=-1,r="";const n=()=>{if(H)return;const i=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=x.windowsSaid?x.windowsSaid():"";i===t&&o===r||(t=i,r=o,e(i),x.requestFrame())};x.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const mc=new Map;let c0="",rs=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{c0=String(e),x.requestFrame()};const Xd=()=>typeof Notification<"u",Wd=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,n,i,o)=>{if(!Xd()||Notification.permission!=="granted"){x.log(Wd(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(i)},t&&(mc.get(t)?.close(),mc.set(t,l))}catch{x.log(Wd(t,r,n))}},x.noticeCancel=e=>{mc.get(e)?.close(),mc.delete(e)},x.noticeState=e=>{if(!Xd())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(rs=-1,Notification.requestPermission().then(t=>{rs=t==="granted"?1:0,x.requestFrame()},()=>{rs=0,x.requestFrame()}),1);if(e===2){const t=rs;return t!==-1&&(rs=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=c0;return c0="",t};const zt=[];let Za=[],Ci=null;const Kd=typeof TextEncoder=="function"?new TextEncoder:null,hc=e=>{if(!e)return 0;if(Kd)return Kd.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if(H||!e)return;const n=zt.length===0,i=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);zt.push([i,o,l,hc(i)+hc(o)+l.length]),n&&(ve?queueMicrotask(()=>{H||ve(r1,0,0)}):x.requestFrame())},x.postTake=()=>(zt.length>0&&(Za=Za.concat(zt.splice(0))),Za.length),x.postPeekBytes=()=>Za.length===0?-1:Za[0][3],x.postNext=()=>(Ci=Za.shift()||null,Ci?Ci[0]:""),x.postJson=()=>Ci?Ci[1]:"",x.postBytes=()=>Ci?Ci[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<zt.length;n++)zt[n][0]!==t&&(zt[r++]=zt[n]);zt.length=r,Za=Za.filter(n=>n[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const He=1,Hd=2,Vd=6,t1=9,r1=11,n1=13,a1=18,_c=19,i1=20,o1=21,f0=22,gc=23,ns=26,l1=25;let ve=null,Yd=0,s1="";const Ui=new Set;x.setOutside=e=>(ve=e,!0),x.frameAwaiting=(e,t)=>{Yd=e,s1=t};function Pe(e,t,r){if(!(H||!ve)){if(r!==0){const n=e+":"+t;if(Ui.has(n))return;Ui.add(n)}queueMicrotask(()=>{!H&&ve&&ve(e,t,r)})}}function u0(){c1(),Xx()}function c1(){const e=ra.devicePixelRatio||1;let t=!1;if(e!==fe&&(fe=e,t=!0,gr(),Eo=!0),!Eo&&er)return;Eo=!1;const r=$.getBoundingClientRect();Ql=r.left,Jl=r.top,ta=!0;const n=Gt!==r.width||Tt!==r.height;Gt=r.width,Tt=r.height;const i=Math.round(Gt*fe),o=Math.round(Tt*fe),l=$.width!==i||$.height!==o;l&&($.width=i,$.height=o),re==="webgpu"&&qe&&(t||n||l)&&(qe.cvOk=!1,qe.swapOk=!1,Fr=!1),C_&&te===0&&Of()}const jd=`#version 300 es
${$d("","")}`;function $d(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const Qd=`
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
  `,f1=`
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
  `,Jd=`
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
`,u1=`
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
  ${Jd}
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
  }`,Zd=`#version 300 es
${$d(u1,`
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
    }`)}`;function d1(e){return e===Gl||e===za?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function p1(e){if(e===null)return jd;if(e===-1)return Zd;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+Zd.slice(t.length)}function ep(e){return e===0||e===7||e===11}function m1(e,t,r=!1){const n=`#version 300 es
`,i=t?ep(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+i+o+h1.slice(n.length)}const h1=`#version 300 es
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
  ${Qd}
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
  }`,_1=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,g1=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${Qd}
  ${f1}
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
  }`,tp=`#version 300 es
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
  ${Jd}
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
  }`;function xc(e,t){const r=a.createShader(e);return a.shaderSource(r,t),a.compileShader(r),r}function Pt(e,t,r){const n=xc(a.FRAGMENT_SHADER,t),i=a.createProgram();return a.attachShader(i,e),a.attachShader(i,n),a.linkProgram(i),{p:i,vs:e,fs:n,label:r}}function Ni(e){const{p:t,vs:r,fs:n,label:i}=e;try{if(a.getProgramParameter(t,a.LINK_STATUS))return t;if(a.isContextLost&&a.isContextLost())return a.deleteProgram(t),null;const o=a.getProgramInfoLog(t)||"",l=r&&!a.getShaderParameter(r,a.COMPILE_STATUS)?"VS: "+a.getShaderInfoLog(r)+`
`:"";if(l&&Hr){for(const[f,u]of Hr)if(u===r){Hr.delete(f),a.deleteShader(u);break}}const s=n&&!a.getShaderParameter(n,a.COMPILE_STATUS)?"FS: "+a.getShaderInfoLog(n)+`
`:"";throw a.deleteProgram(t),new Error(`${i}: ${l}${s}${o||"link failed"}`)}finally{e.done=!0,n&&a.deleteShader(n)}}function Rr(e,t=a){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function x1(){if(Mo(),as(),a&&!(a.isContextLost&&a.isContextLost())){for(const e of gt)Rr(e,a);for(const e of $r)Rr(e,a);for(const e of[Yr,jr,fr,ur])Rr(e,a);ee&&ee.pending&&(Rr(ee.pending,a),ee.pending=null),is($a,a)}gt=new Array(En).fill(null),$r=new Array(Kr+1).fill(null),Yr=null,jr=null,fr=null,ur=null,Et=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===te)){if(vc(t.prewarmTimer,t.prewarmIsIdle),wc(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Rr(r,t.gl);for(const r of t.pendingPostProgs||[])Rr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Rr(r,t.gl);t.veil&&t.veil.pending&&(Rr(t.veil.pending,t.gl),t.veil.pending=null),is(t.pendingFences,t.gl),bc(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(En).fill(null),t.pendingPostProgs=new Array(Kr+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function vc(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function bc(e=Qr,t=a){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===Qr&&(Qr=null)}}function Mo(){vc(Jn,Ka),Jn=0,Ka=!1,Te&&Te.drawFence&&So(Te.drawFence,!0),Te=null,Me=null,Ft=0,Zn=!1,Wa=!1,bc(Qr,a)}function wc(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function as(){wc(Jt,te===0?null:ae[te]?.win),Jt=0}function is(e,t=a){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function _0(){Mr=null,wr++,te===0&&(qt(Ce),Ce=void 0),Hr=null,Mo(),as(),is($a,a),Bt=0,Si=0,ea=!1,Ot=!1,Jr=-1,ja=0,Et=[],gt=new Array(En).fill(null),$r=new Array(Kr+1).fill(null),Yr=null,jr=null,fr=null,ur=null}const Ii=e=>e>=0&&e<=11||e===16,g0=e=>e===Gl||e===za||e===zl;function yc(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return Gl;const r=c[e+11];return r>.106?za:r<=.104?zl:Gl}const rp=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:za},{type:"kind",idx:zl},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],np=[11,8,6,zl,za,"post5","post6","ad","peak",5],ap=e=>{const t=np.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?np.length:t},x0=rp.slice().sort((e,t)=>ap(e)-ap(t)),ip=3,v1=4,b1=8,w1=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,ei=80,v0=12,b0=8,y1=48,Bi=12,op=200,lp=20,sp=100,E1=2e4,Ec=5e3,cp=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,T1=400,R1="invar-cold-first-draw",A1=[0,1,2,3,4,5,6,7,8,9,10,11,16,Gl,za,zl,vr],M1=g1.slice(16);function ia(){return wo||(wo=xc(a.VERTEX_SHADER,_1)),wo}function k1(e){const t=d1(e);return t===null?Tn:(Hr||(Hr=new Map),Hr.has(t)||Hr.set(t,xc(a.VERTEX_SHADER,p1(t))),Hr.get(t))}function w0(e){const t=e>qa?ac[e-qa-1]:e===Vf?1:e===qa?16:e===vr?-1:e,r=e>vr,n=m1(t,r,te===0&&!!Ce),i=Pt(k1(t),n,"kind "+t+(r?" short clip":""));return i.idx=e,i.kind=t,i}function y0(e){const t=Pt(ia(),`#version 300 es
#define POST_MODE ${e}
`+M1,"post "+e);return t.postMode=e,t}function S1(e){const t=Ni(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=a.getUniformLocation(t,n);return Xt(t),rt=t,r.u_atlas&&a.uniform1i(r.u_atlas,0),r.u_img&&a.uniform1i(r.u_img,1),r.u_img_mips&&a.uniform1i(r.u_img_mips,1),r.u_bd&&a.uniform1i(r.u_bd,2),r.u_ad&&a.uniform1i(r.u_ad,4),r.u_veil&&a.uniform1i(r.u_veil,5),{p:t,u:r,gen:wt-1,adCurSent:-1}}function D1(e){const t=Ni(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=a.getUniformLocation(t,n);return Xt(t),rt=t,r.u_src&&a.uniform1i(r.u_src,0),r.u_lv1&&a.uniform1i(r.u_lv1,1),r.u_lv2&&a.uniform1i(r.u_lv2,2),r.u_lv3&&a.uniform1i(r.u_lv3,3),{p:t,u:r}}const E0=e=>e>=0&&(Ii(e)||g0(e))?e:vr;function Tc(e,t=!1){let r=ft[e];if(r)return r;const n=gt[e]||w0(e);return gt[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=S1(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,gt[e]=n):r&&(ft[e]=r),r}function T0(e){let t=$n[e];if(t)return t;const r=$r[e]||y0(e);return $r[e]=null,t=D1(r),t&&($n[e]=t),t}function fp(){if(Xa)return!0;const e=Yr||Pt(Tn,d0,"flat");Yr=null;const t=Ni(e);return t?(Xa=t,ql=a.getUniformLocation(t,"u_vp"),!0):!1}function up(){if(jn)return!0;const e=jr||Pt(Tn,p0,"rect");jr=null;const t=Ni(e);return t?(jn=t,Xl=a.getUniformLocation(t,"u_vp"),Wl=a.getUniformLocation(t,"u_scale"),Kl=a.getUniformLocation(t,"u_top"),Hl=a.getUniformLocation(t,"u_blur_layer"),!0):!1}function dp(){if(Fn)return!0;const e=fr||Pt(ia(),h0,"adaptive");fr=null;const t=Ni(e);if(!t)return!1;Fn=t,Sr={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])Sr[r]=a.getUniformLocation(t,r);return!0}function pp(){if(Ln)return!0;const e=ur||Pt(ia(),m0,"ad_peak");ur=null;const t=Ni(e);if(!t)return!1;Ln=t,da={};for(const r of["u_bd","u_map","u_uvc","u_box"])da[r]=a.getUniformLocation(t,r);return!0}function F1(e,t,r,n){if(t!==6||n)return 0;const i=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let o=Math.min(Math.max((c[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((i-.08)/.08,0),1);s=s*s*(3-2*s);let f=Math.min(Math.max((c[e+11]-.72)/.08,0),1);f=1-f*f*(3-2*f);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(c[e+2],c[e+3]);let _=Math.min(Math.max((p-16)/12,0),1);_=_*_*(3-2*_);let h=Math.min(Math.max((p-44)/18,0),1);return h=h*h*(3-2*h),(.68+.18*h)*u*d*_*o*Math.max(l,s*f)}function ko(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const i=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(i*i-o,0))}}function R0(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const i=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(i*1.35,n*.1015625))}return Math.pow(n,t/r)}function Rc(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function L1(e,t,r){if(t<=0)return r;if(c[e+53]!==0){const n=Rc(t,c[e+53]);n>0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,c[e+17])))}if(c[e+55]!==0){const n=Rc(t,c[e+55]);n>0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,c[e+19])))}if(c[e+57]!==0){const n=Rc(t,c[e+57]);n>0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,c[e+16])))}if(c[e+59]!==0){const n=Rc(t,c[e+59]);n>0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,c[e+18])))}return r}function mp(e,t,r){const n=t===5&&c[e+7]<0,i=t===5&&c[e+22]<-.5,o=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,s=l&&c[e+11]>.01&&o<.1?1.2:o;let f=F1(e,t,s,l),u=f>.005,d=u?14:0,p=Math.min(Math.max((s-1.5)/1.5,0),1);p=p*p*(3-2*p);const _=Math.min(f/.1,1),h=s*(1-_*(1-p))*r;let g=0;for(h>=2.4&&(g=1);g<3&&h/(1<<g+1)>=2;)g++;u&&g===0&&r>=2&&(g=1),i&&(h>=2.5&&g<2?g=2:g===0&&h>.5&&(g=1)),g>=3&&(u=!1,f=0,d=0);const y=h/(1<<g),m=g>0?.75*(1-Math.pow(.25,g))/3+1/6:0,v=Math.sqrt(Math.max(y*y-m,0));return{isContained:n,isProgressive:i,isClearLiq:l,blur:s,dualW:f,isDual:u,dualWsp:d,sp:h,k:g,sg:v}}function A0(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:E0(e)}function os(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const i=c[e],o=c[e+1],l=c[e+2],s=c[e+3],f=c[e+60],u=c[e+61],d=c[e+62],p=c[e+63];if(!(l>0&&s>0&&f<d&&u<p&&i>=-32768&&o>=-32768&&i+l<=32768&&o+s<=32768&&f>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const _=(n?1:0)+.5/t+.125,h=i-f-_,g=o-u-_,y=d-(i+l)-_,m=p-(o+s)-_,v=1+2/t;for(let A=0;A<4;A++){const b=c[e+24+A];if(b===0)continue;const w=1.25*b;if(!(w>0&&w<=32768&&c[e+28+A]===1))return!1;const E=A===0||A===3?h:y,T=A<2?g:m;if(E>w||T>w)continue;const M=Math.max(w-E,0),k=Math.max(w-T,0);if(!(w>v&&M*M+k*k<(w-v)*(w-v)))return!1}return!0}function P1(e,t){if(_o[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(ep(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function Oi(e,t,r){if(t===void 0)return e;const n=gt[e];return ft[e]||n&&(!ft[t]||r.includes(n))?e:t}function hp(e,t){const r=t<0,n=r?-t:t;if(r?$n[n]:ft[n])return!1;const i=r?$r:gt,o=i[n]||(i[n]=r?y0(n):w0(n));return e.push(o),!0}function _p(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==vr)}function M0(e,t){if(t&&e.some(_p))return;const r=e.links;for(;r.length&&!(hp(e,r.shift())&&t););r.length||(e.links=null)}function gp(e,t,r=!1){if(e<=0)return[];if(yo&&jn&&Xa&&(!ee.pending||ee.prog))return Jr=Cn,ja=t,Et=[],Et;if(Jr===Cn&&ja===t){if(Et.length){let w=0;for(let E=0;E<Et.length;E++){const T=Et[E];T&&!T.done&&(Et[w++]=T)}Et.length=w}return!ee.prog&&ee.pending&&!ee.pending.done&&!Et.includes(ee.pending)&&Et.push(ee.pending),Et.links&&M0(Et,r),Et}const n=[];!ee.prog&&ee.pending&&!ee.pending.done&&n.push(ee.pending);let i=!1,o=!1,l=0,s=0,f=!1,u=!1,d=!1,p=!1;const _=w=>{w&&!w.done&&n.push(w)},h=[];let g=0;const y=(w,E=-1)=>{if(ft[w])return;const T=1<<w;l&T||(l|=T,h.push(w)),!(g&T)&&(E<0||!P1(w,E))&&(g|=T)},m=w=>{w>=0&&ft[w]||(r?(n.links||=[]).push(w):hp(n,w))},v=w=>{if($n[w])return;const E=1<<w;s&E||(s|=E,m(-w))},A=w=>{Fn||(fr||(fr=Pt(ia(),h0,"adaptive")),d||(d=!0,_(fr))),w&&!Ln&&(ur||(ur=Pt(ia(),m0,"ad_peak")),p||(p=!0,_(ur)))},b=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Ce&&te===0);for(let w=0;w<e;w++){const E=w*L,T=Math.round(c[E+5]);if(T===12)continue;if(T===14){const k=Math.abs(c[E+7]);if(k>0){const{k:D,sg:S}=ko(k*t,3,!1);D>=1&&v(1),S>.3&&v(2)}continue}const M=c[E+20]|0;if(T===8){y(8);const k=c[E+7]*t;if(k>.25){const{k:S,sg:P}=ko(k,2,!0);S>=1&&v(1),P>.3&&v(2)}const D=Q0(w,e);for(let S=w+1;S<=w+D;S++){const P=Math.round(c[S*L+5]);P===5||P===6||P===8||P===9||P===12||P===14||P===15||(c[S*L+20]|0)<0||y(Ii(P)?P:vr)}w+=D}else if(T===15)y(4);else if(M<0){if(T===6?y(yc(E),E):y(E0(T)),T===5||T===6){const k=mp(E,T,t);if(k.isDual){v(1);const D=(k.dualWsp>0?k.dualWsp:14)*t/8,S=.75*(1-1/64)/3+1/6,P=Math.sqrt(Math.max(D*D-S,0));k.k===1&&P>=gs&&b&&v(8),P>.3&&v(6),k.sg>(k.k>0?.55:.3)&&v(2),v(5)}else if(k.isProgressive){(c[E+4]!==0||c[E+24]>0||c[E+25]>0||c[E+26]>0||c[E+27]>0||c[E+44]>0||c[E+45]>0||c[E+46]>0||c[E+47]>0)&&v(3);let D=0;for(let S=1;S<=k.k;S++){v(1);const P=R0(k.sp,S,k.k),Q=D+.75*(1<<2*S-2),W=Math.max(P*P-Q,0),X=Math.sqrt(W)/(1<<S);X>.3&&(b&&X<=O0&&v(7),(!b||X>G0)&&v(2)),D=Math.max(Q,P*P)}v(4)}else{const D=k.isContained&&(c[E+4]!==0||c[E+24]>0||c[E+25]>0||c[E+26]>0||c[E+27]>0||c[E+44]>0||c[E+45]>0||c[E+46]>0||c[E+47]>0);D&&v(3),k.k>=2&&!D&&k.sg>.3&&(k.k>=3||k.sg>=gs)&&b?(v(8),k.k>=3&&v(1)):k.k>=1&&v(1),k.sg>.3&&v(2)}if(nr>0&&T===6&&c[E+14]<-.5&&!(c[E+7]<=.1&&c[E+11]<.12)){const D=.2126*c[E+8]+.7152*c[E+9]+.0722*c[E+10];A(c[E+11]>=.05&&D<.35)}}}else if(T===6)y(vr);else if(M===0&&T===0&&Ss(w))!jn&&!f&&(f=!0,jr||(jr=Pt(Tn,p0,"rect")),_(jr));else{const k=M===0?A0(T,E):E0(T);M===0&&k===16&&os(E,t)?i=!0:M===0&&k===1&&os(E,t)?o=!0:y(k,M===0&&k!==za?E:-1),M===0&&T===0&&!Xa&&!u&&(u=!0,Yr||(Yr=Pt(Tn,d0,"flat")),_(Yr))}}for(const w of h)m(g&1<<w?w:Oi(w,_o[w],n));if(i&&!(l&65536)&&m(Oi(16,qa,n)),o&&!(l&2)&&m(Oi(1,Vf,n)),n.links&&M0(n,!0),!yo){let w=!Fn||!Ln;if(!w){for(const E of A1)if(!ft[E]){w=!0;break}}if(!w){for(let E=1;E<=Kr;E++)if(!$n[E]){w=!0;break}}w||(yo=!0)}return Jr=Cn,ja=t,Et=n,n}const Sn=()=>!!(bo&&typeof bo.COMPLETION_STATUS_KHR=="number"),Ac=()=>!!(a&&typeof a.fenceSync=="function"&&typeof a.getSyncParameter=="function"&&a.SYNC_GPU_COMMANDS_COMPLETE===37143&&a.SYNC_STATUS===37140&&a.UNSIGNALED===37144&&a.SIGNALED===37145);function k0(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return a.flush(),$a.push(e),e}catch{}return So(e,!0),e}function So(e,t){if(e.sync){try{a.deleteSync(e.sync)}catch{}e.sync=null;const r=$a.indexOf(e);r>=0&&$a.splice(r,1)}e.signaled=!0,e.failed=t}function S0(e){if(!e||e.signaled)return!0;let t;try{t=a.getSyncParameter(e.sync,a.SYNC_STATUS)}catch{}return t===a.UNSIGNALED?!1:(So(e,t!==a.SIGNALED),!0)}function xp(e){if(Sn()||!Ac()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const i=e[n];i&&!i.done&&!i.fence&&(t||(t=[]),t.push(i))}if(!t)return;const r=k0();for(let n=0;n<t.length;n++)t[n].fence=r}function vp(e){return!e||e.done?!0:Sn()?!!a.getProgramParameter(e.p,bo.COMPLETION_STATUS_KHR):S0(e.fence)}function C1(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?Tc(r.idx):r.postMode!==void 0?T0(r.postMode):r.label==="rect"?up():r.label==="flat"?fp():r.label==="adaptive"?dp():r.label==="ad_peak"?pp():r.label==="veil"&&qp())}}function bp(){return!!((Sn()||Ac()&&typeof requestIdleCallback=="function")&&it<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function wp(e){return e===0&&Me.nonKhrEligible&&Me.items===x0&&!Ce}function D0(){return!!((Sn()||Ac())&&it<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!ga&&bn===null)}function yp(){return!Sn()&&Ac()&&D0()&&typeof a.flush=="function"&&typeof a.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!a.isContextLost()}function Ep(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function U1(){if(!yp())return null;try{const e=x.renderInfo();if(typeof e=="string"&&cp.test(e))return Ep();te===0&&Me&&typeof e=="string"&&w1.test(e)&&(Me.nonKhrEligible=!0)}catch{}return null}function Do(){return document.hidden||a0||i0||window.closed}function qt(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function N1(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,qt(e))};try{const i=globalThis.navigator?.locks;return i?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},Ec),i.request(R1,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(Do()||t.done||Xr()?.isContextLost()){qt(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,Ec)}catch{return n()}return new Promise(s=>{r.release=s})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function I1(e,t){const r=e.find(_p);if(!r)return!1;if(!N1(t,r))return!0;const n=r.postMode!==void 0,i=!n&&!r.prepared&&(g0(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?T0(r.postMode):Tc(r.idx,i);if(a.isContextLost())return!1;try{if(o&&Qn&&vo&&Ee&&Tp(r,o,n,i)&&!a.isContextLost()){const l=k0();if(!l.failed)return l.draw=!0,l.vertexOnly=i,t.fence=l,t.started=performance.now(),!0}}catch{}return Ce=null,!1}finally{t.fence||qt(t)}}function Tp(e,t,r,n,i=!1){let o,l=!0;try{if(a.activeTexture(a.TEXTURE0),i&&!r){if(Qr||(Qr=Ic(a.RGBA8,1,1,!0)),o=Qr,!o)return!1;l=!1,a.bindFramebuffer(a.FRAMEBUFFER,o.fb)}else if(o=Ic(r?a.RGB10_A2:a.RGBA8,1,1,!0),!o)return!1;a.bindTexture(a.TEXTURE_2D,Ee),a.bindTexture(a.TEXTURE_2D_ARRAY,$t);for(let u=1;u<=5;u++)a.activeTexture(a.TEXTURE0+u),a.bindTexture(a.TEXTURE_2D,Ee);if(a.bindVertexArray(Qn),a.disable(a.SCISSOR_TEST),r){a.disable(a.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Be({t:Ee,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}a.enable(a.BLEND),a.viewport(0,0,1,1);const s=new Float32Array(L);s.set([0,0,1,1,0,g0(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),rt!==t.p&&(Xt(t.p),rt=t.p),Np(s);const f=t.u;a.uniform2f(f.u_vp,1,1),a.uniform1f(f.u_scale,1),a.uniform1f(f.u_top,1);try{n&&a.enable(a.RASTERIZER_DISCARD),a.drawArraysInstanced(a.TRIANGLES,0,6,1)}finally{n&&a.disable(a.RASTERIZER_DISCARD),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Vr||Ee)}return!0}finally{o&&l&&(a.deleteFramebuffer(o.fb),a.deleteTexture(o.t)),bs(),a.bindTexture(a.TEXTURE_2D,null),Un()}}function ls(){return Ot=!0,et=!0,Rp(te,wr),!1}function Rp(e,t){if(H||Jt)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:i=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(i):0;if(!r)return;const n=r(()=>{Se(e,()=>{if(!(H||wr!==t||Jt!==n)){if(Jt=0,!a||!Fr||a.isContextLost&&a.isContextLost()){e===0&&qt(Ce),Bt=0,Si=0,ea=!1;return}Pu(!0)&&P0()}})});Jt=n}function Rt(e,t,r){if(Jn)return;const n=i=>{Se(e,()=>{wr===t&&(Jn=0,Ka=!1,B1(e,t,i))})};r>0?typeof setTimeout=="function"&&(Ka=!1,Jn=setTimeout(n,r)):typeof requestIdleCallback=="function"?(Ka=!0,Jn=requestIdleCallback(n,{timeout:y1})):typeof setTimeout=="function"&&(Ka=!1,Jn=setTimeout(n,Bi))}function tn(){Me&&(Me.nonKhrEligible=!1),Te&&Te.drawFence&&So(Te.drawFence,!0),Te=null,Ft=0,bc(Qr,a)}function F0(){for(const e of ac)if(ft[_o[e]]&&!ft[e]&&!gt[e])return e;return-1}function L0(e,t){return Me.cursor<t||e&&F0()>=0}function Mc(){bc(Qr,a),Wa=!1}function B1(e,t,r){if(H||!a||!Me||wr!==t||!bp()||a.isContextLost&&a.isContextLost()){Mo();return}const n=!Sn();if(n){if(!wp(e)){tn();return}if(Jt||Ot){Wa=!1;return}}else if(Jt){Rt(e,t,b0);return}const i=n?Math.min(Me.items.length,ip):Me.items.length;if(Te&&Te.phase!=="draw"){if(Te.phase==="drawWait"){const d=Te.drawFence;let p=!1;try{p=S0(d)}catch{tn(),Mo();return}if(!d||d.failed){tn();return}if(!p){if(++Ft>=sp){tn();return}Rt(e,t,Ft>=lp?op:Bi);return}Te=null,Ft=0,L0(n,i)?(Zn=typeof requestIdleCallback=="function",Rt(e,t,v0)):Mc();return}const u=Te.type==="kind"?gt[Te.idx]:Te.type==="post"?$r[Te.mode]:Te.peak?ur:fr;if(u&&u===Te.pend&&!u.done){let d=!1;try{d=vp(u)}catch{tn(),Mo();return}if(n&&(!u.fence||u.fence.failed)){tn();return}if(!d){if(++Ft>=sp){n&&tn();return}Rt(e,t,Ft>=lp?op:Bi);return}if(n&&Te.type==="kind"&&!ft[Te.idx]){Te.phase="draw",Ft=0,Zn=typeof requestIdleCallback=="function",Rt(e,t,0);return}}else if(n&&Te.pend?.fence?.failed){tn();return}Te=null,Ft=0,L0(n,i)?(Zn=typeof requestIdleCallback=="function",Rt(e,t,v0)):n&&Mc();return}if(Zn&&(Zn=!1,typeof requestIdleCallback=="function")){Rt(e,t,0);return}const o=u=>{if((Me.retries=(Me.retries||0)+1)>=b1){Wa=!1,Me.retries=0;return}Rt(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){Rt(e,t,0);return}if(Do()||r.didTimeout||r.timeRemaining()<v1){o(ei);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!Me.checked){try{if(cp.test(x.renderInfo()))return}catch{return}Me.checked=!0}if(yr.size||l<Me.wheelUntil){n?o(ei):Rt(e,t,ei);return}const s=l-Yl;if(n&&s<ei){o(Math.ceil(ei-Math.max(0,s)));return}if(!n&&s>0&&s<b0){Rt(e,t,Math.ceil(b0-s));return}if(n&&Te&&Te.phase==="draw"){if(ga){o(ei);return}const{idx:u,pend:d}=Te;if(ft[u]||!gt[u]||gt[u]!==d){Te=null,Ft=0,L0(n,i)?(Zn=typeof requestIdleCallback=="function",Rt(e,t,v0)):Mc();return}try{const p=Tc(u);if(!a||a.isContextLost()){tn();return}if(p&&Qn&&vo&&Ee&&Tp(d,p,!1,!1,!0)&&!a.isContextLost()){const _=k0();if(!_.failed&&_.sync){Te.phase="drawWait",Te.drawFence=_,Ft=0,Me.retries=0,Rt(e,t,Bi);return}}}catch{}tn();return}const f=()=>{if(!n&&typeof a.flush=="function")try{a.flush()}catch{}};for(;;){const u=Me.cursor<i?-1:n?F0():-1;if(Me.cursor>=i&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Me.items[Me.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!ft[qa]||ft[0]||gt[0]||ft[16]||gt[16])&&(p=0),ft[p]||gt[p])continue;const _=w0(p);if(gt[p]=_,n){if(xp([_]),!_.fence||_.fence.failed||!_.fence.sync){tn();return}Me.retries=0}else f();Te={type:"kind",idx:p,pend:_},Ft=0,Rt(e,t,Bi);return}else if(d.type==="post"){if($n[d.mode]||$r[d.mode])continue;const p=y0(d.mode);$r[d.mode]=p,f(),Te={type:"post",mode:d.mode,pend:p},Ft=0,Rt(e,t,Bi);return}else{if(d.peak?Ln||ur:Fn||fr)continue;const p=d.peak?ur=Pt(ia(),m0,"ad_peak"):fr=Pt(ia(),h0,"adaptive");f(),Te={type:"ad",peak:d.peak,pend:p},Ft=0,Rt(e,t,Bi);return}}n&&Mc()}function P0(){H||!Di||!Me||Wa||!bp()||!Sn()&&(!wp(te)||Jt||Ot||Me.cursor>=ip&&!Te&&F0()<0)||(Wa=!0,Rt(te,wr,ei))}let ss=null;function C0(e){ss&&ss.u.u_img_mips&&a.uniform1i(ss.u.u_img_mips,e>0?e:1)}function cs(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function kc(){return Ne&&Ge&&Ae&&Ge===Ae[0].fb?Z[1]:0}function Ap(){return Ge!=null&&(rr.includes(Ge)||Ae&&Ge===Ae[0].fb)?1:0}function Fo(e){const t=Tc(e);if(!t)return;ss=t;const r=t.gen!==wt,n=!!t.u.u_ad_cur&&t.adCurSent!==Lr;if(rt===t.p&&!r&&!n)return;if(rt!==t.p&&(rt=t.p,Xt(t.p)),!r){n&&(t.adCurSent=Lr,a.uniform1i(t.u.u_ad_cur,Lr));return}t.gen=wt;const i=t.u,o=Zr(),l=en(),s=An();i.u_vp&&a.uniform2f(i.u_vp,ri>0?ri:o/s,ni>0?ni:l/s),i.u_origin&&a.uniform2f(i.u_origin,Gi,zi),i.u_scale&&a.uniform1f(i.u_scale,s),i.u_blur_layer&&a.uniform1i(i.u_blur_layer,Ap()),i.u_top&&a.uniform1f(i.u_top,ai>0?ai:l-kc()),i.u_map&&a.uniform4fv(i.u_map,xt),i.u_uvc&&a.uniform4fv(i.u_uvc,Ze),i.u_gb&&a.uniform4fv(i.u_gb,ms),i.u_shape&&a.uniform4fv(i.u_shape,N0),i.u_rad&&a.uniform4fv(i.u_rad,I0),i.u_n&&a.uniform1i(i.u_n,hs),i.u_through&&a.uniform1f(i.u_through,_s),i.u_glight&&a.uniform2f(i.u_glight,Math.cos(Pr),Math.sin(Pr)),i.u_ad_box&&a.uniform4fv(i.u_ad_box,Pn),i.u_ad_n&&a.uniform1i(i.u_ad_n,qo),i.u_ad_cur&&(t.adCurSent=Lr,a.uniform1i(i.u_ad_cur,Lr))}let U0=0;function Mp(){U0||typeof setTimeout!="function"||(U0=setTimeout(()=>{U0=0,ld()},Yh))}function Sc(e,t){Ra(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let i=0;i<8&&!n;i++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),Ra(e),Mp(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function ti(){if(a=$.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!a)throw new Error("WebGL2 is required to run this application.");_0(),bo=a.getExtension("KHR_parallel_shader_compile"),Me={items:rp,cursor:0,checked:!1,wheelUntil:0},$f=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS)|0||256,_e=null,je=null,pt=!1,ar=!1,ft=new Array(En).fill(null),$n=new Array(Kr+1).fill(null),yo=!1,Xa=null,ql=null,ws=-1,ys=-1,jn=null,Xl=Wl=Kl=Hl=null,Fn=null,Ln=null,wo=null,jf=null,ss=null,o0={},Sr={},da={},Tn=xc(a.VERTEX_SHADER,jd),jr=Pt(Tn,p0,"rect"),Yr=Pt(Tn,d0,"flat"),ee=Pc(),wt++,rt=null,Ko(),Vl=null,sa=a.getParameter(a.MAX_TEXTURE_SIZE)|0||2048,Qn=a.createVertexArray(),a.bindVertexArray(Qn),ic=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,ic),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,3,a.FLOAT,!1,12,0),a.vertexAttribDivisor(0,0),Vr=null,xo=0,vo=Pp(16,1),a.activeTexture(a.TEXTURE0),$t=Sc(a,Qt),Ee=a.createTexture(),a.bindTexture(a.TEXTURE_2D,Ee),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,1,1),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)}let ie=null,oa=0,la=0,Qe=null,ot=null,rn=0,nn=0,Gi=0,zi=0,ri=0,ni=0,ai=0;const Dc=4,kp=8;function O1(e,t){const r=Math.min(t-1,e+kp+1);for(let n=e+1;n<=r;n++){const i=Math.round(c[n*L+5]);if(i===15)return n>e+1;if(i!==0||c[n*L+20]!==0)return!1}return!1}function Sp(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<L;t++)if(c[e+t]!==0)return!1;return!0}function Dp(e,t,r=!1){const n=Math.min(t-1,e+kp+1);for(let i=e+1;i<=n;i++){const o=i*L,l=Math.round(c[o+5]);if(l===15){if(r){for(let s=40;s<L;s++)if(c[o+s]!==0)return-1}return i}if(l!==0&&l!==2||c[o+20]!==0)return-1}return-1}let Ar=[null,null,null,null],rr=[null,null,null,null],fs=0,us=0,Ae=null,an=0,on=0,Mr=null;function Fp(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*L;if(c[n+5]!==0&&c[n+5]!==2||c[n+23]!==0||c[n+32]!==0||c[n+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*L*4,(t-e-1)*L)}function Lp(e,t,r,n,i){const o=r/i,l=n/i,s=Math.fround(i);if(e.length!==t.length||t.length%L!==0)return!1;const f=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=L){const _=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,h=f[p+60]!==0||f[p+61]!==0||f[p+62]!==0||f[p+63]!==0,g=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,y=f[p+44]!==0||f[p+45]!==0||f[p+46]!==0||f[p+47]!==0;if(_!==h||g!==y)return!1;for(let m=0;m<L;m++){const v=f[p+m],A=u[p+m];if(Number.isNaN(v)||Number.isNaN(A))return!1;if(m===0){if(!(Math.abs(A-(v+o))<=d))return!1}else if(m===1){if(!(Math.abs(A-(v+l))<=d))return!1}else if(m>=16&&m<=19){const b=m&1?l:o;if(Math.abs(v)>=1e8){if(t[p+m]!==e[p+m])return!1}else{if(!(Math.abs(A-(v+b))<=d))return!1;const w=m&1?n:r,E=v*i,T=A*i,M=m<18,k=M?Math.ceil:Math.floor;if(k(T-.5)-k(E-.5)!==w)return!1;const D=Math.round(E-.5);if(Math.abs(E-(D+.5))<.001||Math.abs(T-(Math.floor(T)+.5))<.001)for(let S=-1;S<=1;S++){const P=Math.fround((D+S+.5)/s),Q=Math.fround((D+w+S+.5)/s);if((M?P>=v:P<=v)!=(M?Q>=A:Q<=A))return!1}}}else if(m>=40&&m<=43){const b=m&1?l:o;if(g){if(Math.abs(v)>=1e8){if(t[p+m]!==e[p+m])return!1}else if(!(Math.abs(A-(v+b))<=d))return!1}else if(t[p+m]!==e[p+m]&&!(Math.abs(A-(v+b))<=d))return!1}else if(m>=60&&m<=63){if(_){const b=m&1?l:o;if(Math.abs(v)>=1e8){if(t[p+m]!==e[p+m])return!1}else if(!(Math.abs(A-(v+b))<=d))return!1}}else if(m===33||m===34){const b=m===33?o:l;if(t[p+m]!==e[p+m]&&!(Math.abs(A-(v+b))<=d))return!1}else if(m===52||m===54||m===56||m===58){const b=m===56||m===58?o:l;if(u[p+m+1]!==0||f[p+m+1]!==0){if(!(Math.abs(A-(v+b))<=d))return!1}else if(t[p+m]!==e[p+m])return!1}else if(t[p+m]!==e[p+m])return!1}}return!0}function G1(e,t,r,n){const i=Mr;if(!i||i.tw!==t||i.th!==r||i.sc!==n||i.sigma!==e.sigma||i.w!==e.w||i.h!==e.h||i.blPyW!==an||i.blPyH!==on||!Ae?.[i.k]?.t||i.k!==ko(e.sigma*n,3,!1).k||i.bits.length!==e.bits.length)return!1;if(i.px0===e.px0&&i.py0===e.py0&&i.pb0===e.pb0){for(let f=0;f<i.bits.length;f++)if(i.bits[f]!==e.bits[f])return!1;return!Uc()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const o=e.px0-i.px0,l=e.py0-i.py0;return e.pb0-i.pb0!==-l?!1:Lp(i.bits,e.bits,o,l,n)&&!Uc()}let sa=2048;function Pp(e,t){const r=a.createTexture();return a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),r}const Cp=new WeakMap;function Xt(e){a.useProgram(e),Vl=e}function Up(e){const t=Vl;if(!t)return;let r=Cp.get(t);if(!r){const n=a.getUniformLocation(t,"u_inst");n&&a.uniform1i(n,6),r={loc:a.getUniformLocation(t,"u_base_inst"),sent:-1},Cp.set(t,r)}r.loc&&r.sent!==e&&(a.uniform1i(r.loc,e),r.sent=e)}function Np(e){a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,vo),a.texSubImage2D(a.TEXTURE_2D,0,0,0,16,1,a.RGBA,a.FLOAT,e,0),Up(0)}const Xe=new Float32Array(L);function Fc(e,t){if(!(Ae&&an>=e&&on>=t)){if(Mr=null,Ae&&a)for(const r of Ae)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);an=Math.min(Math.max(Zr(),e),Math.ceil(Math.max(e,an)/256)*256),on=Math.min(Math.max(en(),t),Math.ceil(Math.max(t,on)/256)*256),Ae=[];for(let r=0;r<4;r++)Ae.push(ln(a.RGBA8,an+(1<<r)-1>>r,on+(1<<r)-1>>r));Ae.push(ln(a.RGBA8,an,on));for(let r=1;r<4;r++)Ae.push(ln(a.RGBA8,Ae[r].w,Ae[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function z1(e){return e>0?Ae[4+e]:Ae[4]}function q1(e,t,r){if(fs!==t||us!==r){if(a)for(let n=0;n<Dc;n++)Ar[n]&&(a.deleteTexture(Ar[n]),Ar[n]=null),rr[n]&&(a.deleteFramebuffer(rr[n]),rr[n]=null);else Ar=[null,null,null,null],rr=[null,null,null,null];fs=t,us=r}if(!Ar[e]){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),Ar[e]=n,rr[e]=i}}let ut=Yf(),Lo=0,kr=new Int32Array(256),dt=new Int32Array(64);const ca=[0,0,0,0];let fa=0,ua=0,Po=0;const Ip=new Float32Array(32),Bp=new Float32Array(32),X1=new Float32Array(36),ds=new Float32Array(36);let ps=0;const xt=new Float32Array(4),Ze=new Float32Array(4),ms=new Float32Array(4),N0=new Float32Array(32),I0=new Float32Array(32);let hs=0,_s=0;function ln(e,t,r){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texStorage2D(a.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const i=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{t:n,fb:i,w:Math.max(1,t),h:Math.max(1,r),format:e}}const B0=180,gs=1.5,O0=3.5,Op=32768,G0=1.45,lt=16,Lc=32,W1=.42,K1=64,Dn=32,Gp=.09,zp=.5;function z0(){const e=[];for(let t=0;t<lt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Fn=null,Sr={},Ln=null,da={},pa=[null,null],ma=[null,null],ha=null,qi=null,Xi=0,Ue=z0(),Co=0,Dr=0,_a=!1,ii=0,Uo=0,nr=1,No=0,Io=!1,Bo=!1;function Pc(){const e=[];for(let t=0;t<Dn;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ee=Pc();function H1(){for(const e of ee.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function V1(){if(!ee.tex[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Dn,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),ee.tex[e]=t,ee.fb[e]=r}ee.cur=0}}function qp(){if(ee.prog)return;const e=ee.pending;ee.pending=null;const t=Ni(e||Pt(ia(),tp,"veil"));if(t){ee.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ee.U[r]=a.getUniformLocation(t,r)}}function q0(e,t){if(nr<0)return;if(nr===0){for(let n=0;n<e;n++){const i=n*L;if(c[i+23]>=0)continue;const o=Math.round(c[i+5]);if(o!==2&&o!==7||!(c[i+6]>0))continue;const l=ee.slots.findIndex(s=>s.who===c[i+6]);l>=0&&(c[i+6]=-(l+1),Mt=-1)}return}let r=!1;for(let n=0;n<e;n++){const i=n*L;if(c[i+23]>=0)continue;const o=Math.round(c[i+5]);if(o!==2&&o!==7||c[i+6]===0)continue;if(c[i+6]<0){const f=Math.round(-c[i+6])-1;f>=0&&f<Dn&&(ee.slots[f].seen=t);continue}r=!0;const l=c[i+6];let s=ee.slots.findIndex(f=>f.who===l);if(s<0){let f=1/0;for(let u=0;u<Dn;u++){const d=ee.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<f&&(f=d.seen,s=u)}if(s<0)continue;Object.assign(ee.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ee.slots[s].seen=t,c[i+6]=-(s+1),Mt=-1}r&&!at()&&(!ee.prog&&!ee.pending&&(ee.pending=Pt(ia(),tp,"veil")),V1())}function Y1(e,t,r,n,i,o,l=null){if(nr<=0||!Qe||!ee.tex[0])return;const s=c[e*L+20];let f=!1,u=!1;for(let d=t;d<r;d++){const p=d*L,_=Math.round(c[p+5]);if((_===5||_===6)&&c[p+20]<0&&c[p+20]!==s){if(!l)break;u=!0;continue}if(_!==7||c[p+23]>=0||c[p+6]>=0)continue;const h=l?l[d]:0;if(u?h!==(s|0):h<0)continue;const g=Math.round(-c[p+6])-1;if(g<0||g>=Dn)continue;const y=ee.slots[g];if(y.updated===o)continue;if(!f){if(!ee.prog&&(qp(),!ee.prog))return;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,ee.fb[ee.cur]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ee.fb[1-ee.cur]),a.blitFramebuffer(0,0,Dn,1,0,0,Dn,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ee.fb[1-ee.cur]),a.viewport(0,0,Dn,1),a.enable(a.SCISSOR_TEST),Xt(ee.prog),rt=ee.prog,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Qe),a.uniform1i(ee.U.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]),a.uniform1i(ee.U.u_prev,1),a.uniform4fv(ee.U.u_map,xt),a.uniform4fv(ee.U.u_uvc,Ze),f=!0}const[m,v,A,b]=go(c,p);a.scissor(g,0,1,1),a.uniform4f(ee.U.u_box,m,v,A,b),a.uniform4f(ee.U.u_ink,c[p+8],c[p+9],c[p+10],1),a.uniform4f(ee.U.u_param,y.isNew?1:0,i,g,Gp),a.drawArrays(a.TRIANGLES,0,3),y.isNew?y.settleLeft=0:n?y.settleLeft=zp:y.settleLeft=Math.max(y.settleLeft-i,0),y.isNew=!1,y.updated=o,y.cx=m,y.cy=v,y.hx=A,y.hy=b}return f&&(ee.cur=1-ee.cur),f}function j1(e,t){let r=!1;for(let n=0;n<Dn;n++){const i=ee.slots[n];if(i.who!==0){if(e&&i.seen!==t){Object.assign(i,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}i.settleLeft>0&&(r=!0)}}return r}let oi=0,Oo=0,Go=0,zo=0,Fr=!1;const Pn=new Float32Array(lt*4);let qo=0,Lr=0,Xo=0,li=!1;function $1(){for(let e=0;e<lt;e++){const t=Ue[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}Co=0,_a=!1,qo=0,Lr=0}function Q1(){if(!pa[0]){for(let e=0;e<2;e++){const t=a.createTexture();a.bindTexture(a.TEXTURE_2D,t),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,lt,1),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const r=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t,0),pa[e]=t,ma[e]=r}Xi=0}}function J1(){if(ha)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_2D,e),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,Lc,lt),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const t=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,t),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),ha=e,qi=t}function X0(){if(nr<0){qo=0;return}let e=0;for(let t=0;t<lt;t++){const r=Ue[t];r.active?(Pn[t*4]=r.cx,Pn[t*4+1]=r.cy,Pn[t*4+2]=r.hx,Pn[t*4+3]=r.hy,e=t+1):(Pn[t*4]=-1e9,Pn[t*4+1]=-1e9,Pn[t*4+2]=-1e9,Pn[t*4+3]=-1e9)}qo=e}function Xp(e,t,r,n,i,o,l,s=!1,f=null){if(nr<=0||o<0)return[];const u=e*L;if(Math.round(c[u+5])!==6)return[];const p=c[u+23]>0,_=[];if(p){const y=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!y){const v=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];_.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&v<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const y=c[u+20];for(let m=e;m<t&&_.length<lt;m++){const v=m*L;if(c[v+20]!==y||Math.round(c[v+5])!==6||c[v+23]>0)continue;const A=c[v+7]<=.1&&c[v+11]<.12;if(!(c[v+14]<-.5)||A)continue;const w=.2126*c[v+8]+.7152*c[v+9]+.0722*c[v+10];_.push({cx:c[v]+c[v+2]*.5,cy:c[v+1]+c[v+3]*.5,hx:Math.max(c[v+2]*.5,1),hy:Math.max(c[v+3]*.5,1),isDark:c[v+11]>=.05&&w<.35?c[v+11]>.42?2:1:0,isInverting:c[v+6]<0?1:0,tintA:Math.min(Math.max(c[v+11],0),1)})}}const h=r&&r.through?1:0,g=[];for(const y of _){let m=-1,v=0,A=!1;for(let T=0;T<lt;T++){const M=Ue[T];if(M.active&&M.seenSerial===l&&M.isDark>0==y.isDark>0&&Math.hypot(y.cx-M.cx,y.cy-M.cy)<=2){m=T,(M.isDark!==y.isDark||M.isInverting!==y.isInverting||Math.abs(M.tintA-y.tintA)>.002||M.through!==h)&&(M.isDark=y.isDark,M.isInverting=y.isInverting,M.tintA=y.tintA,M.through=h,A=!0);break}}if(m<0){let T=K1+.001;for(let k=0;k<lt;k++){const D=Ue[k];if(!D.active||D.seenSerial===l||D.isDark>0!=y.isDark>0)continue;const S=Math.hypot(y.cx-D.cx,y.cy-D.cy);S<=T&&(T=S,m=k)}if(m<0){for(let D=0;D<lt;D++)if(!Ue[D].active){m=D;break}if(m<0){let D=1/0;for(let S=0;S<lt;S++)Ue[S].seenSerial!==l&&Ue[S].seenSerial<D&&(D=Ue[S].seenSerial,m=S);m<0&&(m=0)}v=1;const k=Ue[m];k.active=!0,k.isDark=y.isDark,k.isInverting=y.isInverting,k.through=h,k.tintA=y.tintA,k.lastBd=null,k.settleLeft=0,k.updatedSerial=0}else(Ue[m].isDark!==y.isDark||Ue[m].isInverting!==y.isInverting||Math.abs(Ue[m].tintA-y.tintA)>.002||Ue[m].through!==h)&&(Ue[m].isDark=y.isDark,Ue[m].isInverting=y.isInverting,Ue[m].through=h,Ue[m].tintA=y.tintA,A=!0);const M=Ue[m];M.cx=y.cx,M.cy=y.cy,M.hx=y.hx,M.hy=y.hy,M.seenSerial=l}const b=Ue[m];if(!v&&!A&&b.updatedSerial===l)continue;const w=f&&b.lastKey?f!==b.lastKey:b.lastBd!==i,E=n||A||!s&&w;b.lastKey=f,(v||E||b.settleLeft>0)&&(v||b.tintA>=.88?b.settleLeft=0:E?b.settleLeft=W1:b.settleLeft=Math.max(0,b.settleLeft-o),b.lastBd=i,b.updatedSerial=l,g.push({sid:m,isNew:v,isDark:b.isDark,isInverting:b.isInverting,through:b.through,tintA:b.tintA,cx:b.cx,cy:b.cy,hx:b.hx,hy:b.hy}))}return g}function Wp(e,t,r,n,i){let o=i?0:Lr;if(nr>=0&&e<t){const l=e*L;if(Math.round(c[l+5])===6){const s=c[l+23]>0,f=s?e+1:t;for(let u=e;u<f;u++){const d=u*L;if(Math.round(c[d+5])!==6||!s&&c[d+23]>0)continue;const p=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||p)continue;const _=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],h=c[d+11]>=.05&&_<.35?c[d+11]>.42?2:1:0,g=s?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,y=s?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let m=-1;for(let v=0;v<lt;v++){const A=Ue[v];if(A.active&&(nr===0||A.seenSerial===n)&&A.isDark>0==h>0&&Math.hypot(g-A.cx,y-A.cy)<=2){m=v;break}}if(m>=0){for(let v=0;v<lt;v++)o&1<<v&&Ue[v].active&&Math.hypot(g-Ue[v].cx,y-Ue[v].cy)<=2&&(o&=~(1<<v));o|=1<<m}}}}return o!==Lr?(Lr=o,!0):!1}function Z1(e,t){if(!e.length||!Qe||!dp())return;Q1();const r=Xi,n=1-r,i=e.some(l=>l.isDark>0);a.disable(a.BLEND),a.disable(a.SCISSOR_TEST);let o=!1;if(i&&pp()){J1(),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Ee),a.bindFramebuffer(a.FRAMEBUFFER,qi),a.viewport(0,0,Lc,lt),a.enable(a.SCISSOR_TEST),Xt(Ln),rt=Ln,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Qe),a.uniform1i(da.u_bd,0),a.uniform4fv(da.u_map,xt),a.uniform4fv(da.u_uvc,Ze);for(const l of e)l.isDark<=0||(a.scissor(0,l.sid,Lc,1),a.uniform4f(da.u_box,l.cx,l.cy,l.hx,l.hy),a.drawArrays(a.TRIANGLES,0,3));a.disable(a.SCISSOR_TEST),o=!0}a.bindFramebuffer(a.READ_FRAMEBUFFER,ma[r]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ma[n]),a.blitFramebuffer(0,0,lt,1,0,0,lt,1,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,ma[n]),a.viewport(0,0,lt,1),a.enable(a.SCISSOR_TEST),Xt(Fn),rt=Fn,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Qe),a.uniform1i(Sr.u_bd,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,pa[r]),a.uniform1i(Sr.u_prev,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,o&&ha?ha:Ee),a.uniform1i(Sr.u_peak,2),a.uniform4fv(Sr.u_map,xt),a.uniform4fv(Sr.u_uvc,Ze);for(const l of e)a.scissor(l.sid,0,1,1),a.uniform4f(Sr.u_box,l.cx,l.cy,l.hx,l.hy),a.uniform4f(Sr.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),a.drawArrays(a.TRIANGLES,0,3);a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Ee),a.activeTexture(a.TEXTURE0),Xi=n}function W0(){if(it>=0)return 1/60;const e=performance.now()/1e3,t=Co>0?Math.min(Math.max(e-Co,0),.1):1/60;return Co=e,t}function K0(e){if(ii||it>=0||ga)return;ii=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{Se(e,()=>{if(ii=0,!(H||!_a&&!_f()||oi<=0)&&!(Jt||Ot)){if(e===0?na:ae[e]?.pending){K0(e);return}Ct=!0,et=!1,At=[],at()?Re.backend.presentFromCache():Pu(!0)}})})}function H0(e,t){let r=!1;for(let n=0;n<lt;n++){const i=Ue[n];if(i.active){if(e&&i.seenSerial!==t){i.active=!1,i.settleLeft=0,i.lastBd=null;continue}i.settleLeft>0&&(r=!0)}}j1(e,t)&&(r=!0),_a=r,r&&K0(te)}function Kp(){for(const e of ut)e.valid=!1,e.refs=null;if(qe&&qe.glassSlots)for(let e=0;e<qe.glassSlots.length;e++)qe.glassSlots[e].valid=!1,qe.glassSlots[e].refs=null}function xs(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*L+20]===t)return!0;return!1}function Wo(e){const t=Math.fround(e);for(let r=0;r<br;r++)xs(ut[r],t)&&(ut[r].valid=!1,ut[r].refs=null);if(qe&&qe.glassSlots)for(let r=0;r<qe.glassSlots.length;r++)xs(qe.glassSlots[r],t)&&(qe.glassSlots[r].valid=!1,qe.glassSlots[r].refs=null);if(Mn)for(let r=0;r<nt;r++){const n=ae[r];if(!(!n||r===te)){if(n.glassSlots)for(let i=0;i<br;i++)xs(n.glassSlots[i],t)&&(n.glassSlots[i].valid=!1,n.glassSlots[i].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let i=0;i<n.wgpuWin.glassSlots.length;i++)xs(n.wgpuWin.glassSlots[i],t)&&(n.wgpuWin.glassSlots[i].valid=!1,n.wgpuWin.glassSlots[i].refs=null)}}}function Ko(e=!1){ie=null,oa=0,la=0,Qe=null,ot=null,rn=0,nn=0,Gi=0,zi=0,ri=0,ni=0,ai=0,Ar=[null,null,null,null],rr=[null,null,null,null],fs=0,us=0,Ae=null,an=0,on=0,Mr=null;for(let t=0;t<br;t++){const r=ut[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}pa=[null,null],ma=[null,null],ha=null,qi=null,Xi=0,Kp(),$1(),e||(ee.tex=[null,null],ee.fb=[null,null],ee.cur=0,H1(),Fr=!1)}function Hp(e=!1){if(ie&&a)for(const t of ie)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(ot&&a)for(const t of ot)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(Mr=null,Ae&&a)for(const t of Ae)a.deleteTexture(t.t),a.deleteFramebuffer(t.fb);if(a){for(let t=0;t<Dc;t++)Ar[t]&&a.deleteTexture(Ar[t]),rr[t]&&a.deleteFramebuffer(rr[t]);for(let t=0;t<br;t++){const r=ut[t];r.bt&&(a.deleteFramebuffer(r.bfb),a.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)ma[t]&&a.deleteFramebuffer(ma[t]),pa[t]&&a.deleteTexture(pa[t]),!e&&ee.fb[t]&&a.deleteFramebuffer(ee.fb[t]),!e&&ee.tex[t]&&a.deleteTexture(ee.tex[t]);qi&&a.deleteFramebuffer(qi),ha&&a.deleteTexture(ha)}Ko(e)}function Cc(){if(ps++,li){if(Me&&Me.items!==x0&&(Me.items=x0,Me.cursor=0),Xo=0,a)for(let e=0;e<br;e++){const t=ut[e];t.bt&&ps-t.lastFrame>=B0&&(a.deleteFramebuffer(t.bfb),a.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else Xo<B0&&++Xo===B0&&(ie||ut.some(e=>e.bt))&&Hp();li=!1}function eg(){for(let e=0;e<nt;e++){const t=ae[e];!t||e!==0&&t.closed||Se(e,()=>{Hp(e===0&&Ce&&Ot&&Fr),Xo=0,_e&&a&&(a.deleteTexture(_e.t),a.deleteFramebuffer(_e.fb)),je&&a&&(a.deleteTexture(je.t),a.deleteFramebuffer(je.fb)),_e=null,je=null,pt=!1,ar=!1})}pn.length>L*8192&&(pn=new Float32Array(0)),kr.length>4096&&(kr=new Int32Array(256)),ke.kind.length>16384&&fg(),c.length>L*8192&&!(te===0&&Ce&&Ot)&&(c=new Float32Array(L*4096))}function V0(){Ce&&(qt(Ce),Se(0,()=>{as(),Bt=0,ea=!1}))}function Y0(){Se(0,()=>{Bt>0&&(ea=!0)})}function j0(){!Ce||Do()||Se(0,()=>{!Ot||!Fr||!a||a.isContextLost()||(Ce.fence&&(Ce.started=performance.now()),Rp(0,wr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)Y0(),V0(),eg();else{j0();for(const e of be.values())to(e)&&e.doc===document&&e.videoDirty&&Os(e)}}),document.addEventListener("freeze",()=>{i0=!0,Y0(),V0()}),document.addEventListener("resume",()=>{i0=!1,j0()}),window.addEventListener("pagehide",e=>{a0=!0,Y0(),V0(),Ce&&!e.persisted&&Se(0,()=>is($a))}),window.addEventListener("pageshow",()=>{a0=!1,j0()});function Vp(e,t){if(!(ie&&oa>=e&&la>=t)){if(ie)for(const r of ie)a.deleteTexture(r.t),a.deleteFramebuffer(r.fb);oa=Math.min(Math.max(Zr(),e),Math.max(512,Math.ceil(Math.max(e,oa)/256)*256)),la=Math.min(Math.max(en(),t),Math.max(512,Math.ceil(Math.max(t,la)/256)*256)),ie=[];for(let r=0;r<4;r++)ie.push(ln(r===0?a.RGBA8:a.RGB10_A2,oa+(1<<r)-1>>r,la+(1<<r)-1>>r));ie.push(ln(a.RGB10_A2,oa,la));for(let r=1;r<4;r++)ie.push(ln(a.RGB10_A2,ie[r].w,ie[r].h));a.bindFramebuffer(a.FRAMEBUFFER,null)}}function vs(e){return e>0?ie[4+e]:ie[4]}function tg(e,t){return!e||e.fb==null||!a||typeof a.invalidateFramebuffer!="function"||Pd()?!1:t?!!(Ae&&Ae.includes(e)):!!(ie&&e!==ie[0]&&ie.includes(e))}function Yp(e,t){if(ot&&rn>=e&&nn>=t)return;if(ot)for(const l of ot)a.deleteTexture(l.t),a.deleteFramebuffer(l.fb);const r=Math.max(Zr(),2048),n=Math.max(en(),2048),i=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));rn=Math.max(i,rn),nn=Math.max(o,nn),ot=[ln(a.RGBA8,rn,nn),ln(a.RGBA8,rn+1>>1,nn+1>>1),ln(a.RGBA8,rn+3>>2,nn+3>>2),ln(a.RGBA8,rn,nn)],a.bindFramebuffer(a.FRAMEBUFFER,null)}function Be(e,t,r,n,i,o,l,s,f,u,d=!1,p=null,_=0,h=0){const g=T0(l);if(!g)return!1;rt!==g.p&&(rt=g.p,Xt(g.p));const y=g.u;return a.bindFramebuffer(a.FRAMEBUFFER,n.fb),tg(n,d)&&a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),d&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.viewport(0,0,i,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e.t),y.u_a&&a.uniform4f(y.u_a,1/e.w,1/e.h,l,s),y.u_b&&(l===1||l===8?a.uniform4f(y.u_b,(_+t-.5)/e.w,(h+r-.5)/e.h,_/e.w,h/e.h):a.uniform4f(y.u_b,(t-.5)/e.w,(r-.5)/e.h,f,u)),p&&y.u_c&&a.uniform4fv(y.u_c,p),a.drawArrays(a.TRIANGLES,0,3),!0}function bs(){a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)}let _e=null,je=null,pt=!1,Ge=null,ws=-1,ys=-1,ga=!1,At=[],et=!1,Ct=!1,sn=!1,Wt=!1,Ne=!1,ar=!1,Wi=0,Ki=0,Ho=0,Vo=0,si=0,ci=0;const Z=[0,0,0,0];let Pr=0;function $0(e=!1){if(qe&&(qe.cvOk=!1,qe.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function jp(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==Pr&&(Pr=t,wt++,pt=!1,$0(!1))}function $p(e,t,r,n){Ct=!0,r<0||n<0?et=!0:r>0&&n>0&&At.push([e,t,r,n])}function Qp(e,t,r,n,i,o){const l=i|0,s=o|0;if(!(l===0&&s===0)){if(Ct=!0,ar){et=!0,ar=!1;return}ar=!0,Wi=e,Ki=t,Ho=r,Vo=n,si=l,ci=s}}function rg(){const e=$.width,t=$.height,r=e*4,n=new Uint8Array(r*t),i=new Uint8Array(r*t);a.readPixels(0,0,e,t,a.RGBA,a.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)i.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:i}}function ng(){const e=a.getExtension("WEBGL_debug_renderer_info");return e?a.getParameter(e.UNMASKED_RENDERER_WEBGL):a.getParameter(a.RENDERER)}function ag(e){return e===11?Ll:e!==10||(Fl=a.getExtension("WEBGL_lose_context"),!Fl)?!1:(Ll=!1,Fl.loseContext(),!0)}function Uc(){return!a||typeof a.isContextLost=="function"&&a.isContextLost()}const Nc={kind:"webgl2",info:ng,readCanvasRgba:rg,drive:ag,present:Og,canPresentQuiet:nh,renderDirty:$p,renderScrollShift:Qp,glassLightAngle:jp,isLost:Uc};let Ve=Nc;x.backendKind=()=>re,x.backendInfo=()=>{let e="";if(re==="webgpu"||re==="webgl2"&&a)try{e=String(Ve.info()??"")}catch{e=""}return{backend:re,requested:cc(),fallbackReason:Fe,renderer:e}},x.glassLightAngle=e=>Ve.glassLightAngle(e),x.renderDirty=(e,t,r,n)=>Ve.renderDirty(e,t,r,n),x.renderScrollShift=(e,t,r,n,i,o)=>Ve.renderScrollShift(e,t,r,n,i,o);function Jp(e,t,r){const n=Ct,i=et,o=At;if(Ct=!1,et=!1,At=[],!n||i||!e||sn)return null;const l=$.width,s=$.height,f=[];for(let u=0;u<o.length;u++){const[d,p,_,h]=o[u];if(d*fe>=l||p*fe>=s||(d+_)*fe<=0||(p+h)*fe<=0)continue;const g=Math.max(0,Math.floor(d*fe)-1),y=Math.max(0,Math.floor(p*fe)-1),m=Math.min(l,Math.ceil((d+_)*fe)+1),v=Math.min(s,Math.ceil((p+h)*fe)+1);m>g&&v>y&&(f.push([g,s-v,m-g,v-y]),t&&u>=r&&t.push([g,s-v,m,s-y]))}return f}function Ic(e,t,r,n){let i,o;try{if(i=a.createTexture(),!i)return null;if(a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texStorage2D(a.TEXTURE_2D,1,e,t,r),o=a.createFramebuffer(),o&&(a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),!n||a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))return{t:i,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&a.deleteFramebuffer(o),i&&a.deleteTexture(i),null}function ig(e=!1){const t=$.width,r=$.height;if(_e&&_e.w===t&&_e.h===r||(_e&&(a.deleteTexture(_e.t),a.deleteFramebuffer(_e.fb)),je&&(a.deleteTexture(je.t),a.deleteFramebuffer(je.fb),je=null),_e=null,pt=!1,!(t>0&&r>0)))return;const n=te===0&&Ce;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}_e=Ic(a.RGBA8,t,r,e),e&&!_e&&(n.failedCanvas={w:t,h:r})}function og(){const e=$.width,t=$.height;je&&je.w===e&&je.h===t||(je&&(a.deleteTexture(je.t),a.deleteFramebuffer(je.fb)),je=null,e>0&&t>0&&(je=Ic(a.RGBA8,e,t,!0)))}function Bc(){return!(Gt>0)||!(Tt>0)||!(fe>0)||Math.abs(Gt*fe-$.width)>=.5||Math.abs(Tt*fe-$.height)>=.5}function Es(e,t,r,n,i,o,l){let s=!0;for(;s&&r>e&&n>t;){s=!1;for(let f=0;f<l.length&&r>e&&n>t;f++){const u=l[f];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=n&&u[1]<n&&(n=u[1],s=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&n>t&&a.blitFramebuffer(e+i,t+o,r+i,n+o,e,t,r,n,a.COLOR_BUFFER_BIT,a.NEAREST)}function lg(e,t,r){const n=$.width,i=$.height;if(!(n>0&&i>0)||Bc())return!1;const o=Math.max(0,Math.ceil(Wi*fe-1e-6)),l=Math.max(0,Math.ceil(Ki*fe-1e-6)),s=Math.min(n,Math.floor((Wi+Ho)*fe+1e-6)),f=Math.min(i,Math.floor((Ki+Vo)*fe+1e-6)),u=s-o,d=f-l,p=Math.abs(si),_=Math.abs(ci);if(u<=0||d<=0||p===0&&_===0||p>=u||_>=d)return!1;const h=[];for(let T=0;T<r.length;T++){const M=r[T],k=Math.max(0,M[0]),D=Math.max(0,M[1]),S=Math.min(n,M[0]+M[2]),P=Math.min(i,M[1]+M[3]);S>k&&P>D&&h.push([k,D,S,P])}const g=i-f,y=i-l,m=si,v=-ci;a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,t),g>0&&Es(0,0,n,g,0,0,h),y<i&&Es(0,y,n,i,0,0,h),o>0&&Es(0,g,o,y,0,0,h),s<n&&Es(s,g,n,y,0,0,h);const A=Math.max(o,o+m),b=Math.min(s,s+m),w=Math.max(g,g+v),E=Math.min(y,y+v);return b>A&&E>w&&Es(A,w,b,E,-m,-v,h),a.bindFramebuffer(a.FRAMEBUFFER,t),!0}function Hi(e,t,r,n=null,i=!1){const o=e*L,l=Math.round(c[o+5]),s=An(),f=mp(o,l,s),{isContained:u,isProgressive:d,blur:p,dualW:_,isDual:h,dualWsp:g,sp:y,k:m,sg:v}=f,A=l===6&&c[o+23]>0,b=l===6&&!A,w=l===6&&Math.abs(c[o+7])<.01&&c[o+11]>.005&&c[o+11]<.31?2.2:1;let E=u||d?0:3*p+(l===6?c[o+21]*w*(1+Math.abs(c[o+22]))+Math.max(c[o+23],0):0)+2,T=1e9,M=1e9,k=-1e9,D=-1e9,S=0;i||(Ip.fill(0),Bp.fill(0));const P=Ip,Q=Bp;for(let O=e;O<t;O++){const z=O*L;let j=Math.max(c[z],c[z+16]),J=Math.max(c[z+1],c[z+17]),pe=Math.min(c[z]+c[z+2],c[z+18]),de=Math.min(c[z+1]+c[z+3],c[z+19]);if(l===6){const he=Math.max(b?c[z+23]:c[o+23],0)+(b&&c[z+23]<=-2.5?13:b&&c[z+23]<-.5?8:0);if(j=c[z]-he,J=c[z+1]-he,pe=c[z]+c[z+2]+he,de=c[z+1]+c[z+3]+he,!i&&A&&S<8){for(let ue=0;ue<4;ue++)P[S*4+ue]=c[z+ue];if(Math.max(Math.abs(c[z+36]),Math.abs(c[z+37]),Math.abs(c[z+38]),Math.abs(c[z+39]))>0)for(let ue=0;ue<4;ue++)Q[S*4+ue]=c[z+36+ue];else for(let ue=0;ue<4;ue++)Q[S*4+ue]=c[z+4];S++}if(b){const ue=3*p+c[z+21]*w*(1+Math.abs(c[z+22]))+Math.max(c[z+23],0)+2;ue>E&&(E=ue)}}else if(l===5&&c[z+21]===0&&c[z+22]===0&&c[z+23]<-.5){const he=c[z+23]<=-2.5?13:8;j=Math.max(c[z]-he,c[z+16]),J=Math.max(c[z+1]-he,c[z+17]),pe=Math.min(c[z]+c[z+2]+he,c[z+18]),de=Math.min(c[z+1]+c[z+3]+he,c[z+19])}T=Math.min(T,j),M=Math.min(M,J),k=Math.max(k,pe),D=Math.max(D,de)}const W=Yo(r),X=(l===5||b)&&c[o+20]<0?W.tidAt.get(c[o+20]):null;for(let O=0;X&&O<X.length;O++){const z=X[O];if(z<t)continue;const j=z*L;if(b){const J=Math.max(c[j+23],0)+(c[j+23]<=-2.5?13:c[j+23]<-.5?8:0);T=Math.min(T,c[j]-J),M=Math.min(M,c[j+1]-J),k=Math.max(k,c[j]+c[j+2]+J),D=Math.max(D,c[j+1]+c[j+3]+J);{const pe=3*p+c[j+21]*w*(1+Math.abs(c[j+22]))+Math.max(c[j+23],0)+2;pe>E&&(E=pe)}}else{const J=c[j+21]===0&&c[j+22]===0&&c[j+23]<-.5?c[j+23]<=-2.5?13:8:0;T=Math.min(T,Math.max(c[j]-J,c[j+16])),M=Math.min(M,Math.max(c[j+1]-J,c[j+17])),k=Math.max(k,Math.min(c[j]+c[j+2]+J,c[j+18])),D=Math.max(D,Math.min(c[j+1]+c[j+3]+J,c[j+19]))}}let N=T,q=M,U=k,B=D;d&&([N,q,U,B]=L1(o,p,[N,q,U,B]));for(let O=t;O<r;){const z=O*L,j=Math.round(c[z+5]);if(j===8){let J=Math.round(c[z+12]);J<0&&(J=0),O+1+J>r&&(J=r-O-1),O+=1+J;continue}if((j===5||j===6)&&c[z+20]<0&&c[z+20]!==c[o+20])break;if((j===2||j===7||j===10||j===11||j===18)&&c[z+23]<0&&(!n||n[O]>=0)){let J,pe,de,he;j===2||j===7?[J,pe,de,he]=go(c,z):j===10?(J=c[z]+c[z+2]*.5,pe=c[z+1]+c[z+3]*.5,de=he=Math.max(-c[z+23]*.5,1)):(J=c[z]+c[z+2]*.5+c[z+6],pe=c[z+1]+c[z+3]*.5+c[z+7],de=he=Math.max(-c[z+23]*.5,1)),N=Math.min(N,J-de),q=Math.min(q,pe-he),U=Math.max(U,J+de),B=Math.max(B,pe+he)}O++}const Y=Zr(),V=en(),ne=Math.max(0,Math.floor((N-E)*s)),me=Math.min(Y,Math.ceil((U+E)*s)),se=Math.max(0,V-Math.ceil((B+E)*s)),ce=Math.min(V,V-Math.floor((q-E)*s));if(me<=ne||ce<=se||k<=T||D<=M)return null;if(i)return{px0:ne,pb0:se,w:me-ne,h:ce-se,top:V};if(Ne&&(me<=Z[0]||Z[0]+Z[2]<=ne||ce<=Z[1]||Z[1]+Z[3]<=se))return null;const De=me-ne,R=ce-se,F=(u||d)&&(c[o+4]!==0||[24,25,26,27,44,45,46,47].some(O=>c[o+O]>0));let K=null;if(F){K=X1,K.set([ne/s,(V-se)/s,1/s,-1/s],0),K.set([c[o],c[o+1],c[o]+c[o+2],c[o+1]+c[o+3]],4),d&&(K[4]=Math.min(K[4],N),K[5]=Math.min(K[5],q),K[6]=Math.max(K[6],U),K[7]=Math.max(K[7],B));for(let O=0;O<4;O++)K[8+O]=c[o+36+O],K[12+O]=c[o+(c[o+24]>0||c[o+25]>0||c[o+26]>0||c[o+27]>0?60:16)+O],K[16+O]=c[o+24+O],K[20+O]=c[o+28+O],K[24+O]=c[o+40+O],K[28+O]=c[o+44+O],K[32+O]=c[o+48+O]}const G=d?[c[o+52],c[o+53],c[o+54],c[o+55]]:null,oe=d?[c[o+56],c[o+57],c[o+58],c[o+59]]:null;let le=0,ge=0,mt=De,Hn=R;if(d){let O=Math.floor(T*s)-ne-2,z=V-Math.ceil(D*s)-se-2,j=Math.ceil(k*s)-ne+2,J=V-Math.floor(M*s)-se+2;O<0&&(O=0),z<0&&(z=0),j>De&&(j=De),J>R&&(J=R),j<=O&&(O=0,j=De),J<=z&&(z=0,J=R),le=O,ge=z,mt=j-O,Hn=J-z}let Vn=!1;if(l===6){const O=N-E,z=q-E,j=U+E,J=B+E;for(let pe=0;pe<W.holesN;pe++){const de=W.holes[pe];if(de>=e)break;if(W.kind[de]!==9)continue;const he=de*L,ue=Math.max(c[he],c[he+16]),Ie=Math.max(c[he+1],c[he+17]),tt=Math.min(c[he]+c[he+2],c[he+18]),we=Math.min(c[he+1]+c[he+3],c[he+19]);if(ue<tt&&Ie<we&&ue<j&&O<tt&&Ie<J&&z<we){Vn=!0;break}}}return{px0:ne,pb0:se,w:De,h:R,top:V,k:m,contained:F,progressive:d,dualScale:h,dualW:_,dualWsp:g,n:S,through:Vn,sg:v,sp:y,fade:G,fadex:oe,visX:le,visY:ge,visW:mt,visH:Hn,gb:[T-2,M-2,k+2,D+2],shape:P,rad:Q,edge:K}}function Q0(e,t){let r=Math.round(c[e*L+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function J0(e){return e===8||e===14||e===15}function Zp(e,t,r,n,i=null,o=null,l=null){if(!e||!e.length||t<=0)return;const s=Zr(),f=en(),u=[],d=Ne;Ne=!1,cn.clear();const p=new Set;let _=t,h=0,g=0;for(;_>0&&Math.round(c[(_-1)*L+5])===12;)_--;for(let m=0;m<_;){const v=Math.round(c[m*L+5]),A=c[m*L+20]|0;if(v===12){m++;continue}if(J0(v)&&(g=0),v===8){m+=1+Q0(m,_);continue}if(v===14||v===15){v===14?h++:h&&h--,m++;continue}if(A>=0||A===g){m++;continue}const b=c[m*L+20];p.has(b)?cn.set(b,null):p.add(b);let w=m+1;for(;w<_&&(c[w*L+20]|0)===A&&Math.round(c[w*L+5])===v;)w++;g=A;const E=Hi(m,w,t,r,!0);if(E){i&&!h&&(v===5||v===6)&&i.set(m,{end:w,m:E});const T=[Math.max(0,E.px0-1),Math.max(0,E.pb0-1),Math.min(s,E.px0+E.w+1),Math.min(f,E.pb0+E.h+1)],M=n&&!h&&(v===5||v===6)&&!o?.some(k=>T[0]<k[2]&&T[2]>k[0]&&T[1]<k[3]&&T[3]>k[1]);u.push({start:m,end:w,box:T,probe:M,hit:!1})}m=w}let y;do{y=!1;for(const m of e){let v=m[0],A=m[1],b=v+m[2],w=A+m[3];for(const E of u){const T=E.box;if(!(v>=T[2]||b<=T[0]||A>=T[3]||w<=T[1])){if(E.probe){E.probe=!1;const M=Hi(E.start,E.end,t,r),k=eu(E.start,t,_,M,r)&&(l?l(M,n,E.start):cm(M,n,E.start));k&&(l?k.tex:k.bt)&&(Yi.has(k)||Yi.size<br-um-1)?(Yi.add(k),As.set(E.start,k),Ms(E.start,k),E.hit=!0):Ms(E.start,null)}E.hit||(v>T[0]||A>T[1]||b<T[2]||w<T[3])&&(v=Math.min(v,T[0]),A=Math.min(A,T[1]),b=Math.max(b,T[2]),w=Math.max(w,T[3]),y=!0)}}m[0]=v,m[1]=A,m[2]=b-v,m[3]=w-A}for(let m=0;m<e.length;m++){const v=e[m];let A=v[0],b=v[1],w=A+v[2],E=b+v[3];for(let T=m+1;T<e.length;){const M=e[T],k=M[0],D=M[1],S=k+M[2],P=D+M[3];A<=S&&k<=w&&b<=P&&D<=E?(A=Math.min(A,k),b=Math.min(b,D),w=Math.max(w,S),E=Math.max(E,P),v[0]=A,v[1]=b,v[2]=w-A,v[3]=E-b,e.splice(T,1),y=!0):T++}}}while(y);Ne=d}function Z0(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function em(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ie[4]:e.dualScale&&e.sg<=t?vs(e.k):ie[e.k]}function sg(e,t,r,n){const[i,o]=Z0(e),l=e.progressive?0:e.k,s=1<<l,f=An();for(let u=0;u<4;u++)ms[u]=e.gb[u];N0.set(e.shape),I0.set(e.rad),hs=e.n,_s=e.through?1:0,Qe=t,xt[0]=f/s/r,xt[1]=-f/s/n,xt[2]=-e.px0/s/r,xt[3]=(e.top-e.pb0)/s/n,e.progressive?(Ze[0]=(e.visX+.5)/r,Ze[1]=(e.visY+.5)/n,Ze[2]=(e.visX+e.visW-.5)/r,Ze[3]=(e.visY+e.visH-.5)/n):(Ze[0]=.5/r,Ze[1]=.5/n,Ze[2]=(i[l]-.5)/r,Ze[3]=(o[l]-.5)/n)}function tm(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const i=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),s=.5+i,f=o+l,u=i/s,d=(2*o+3*l)/Math.max(f,1e-6),p=.5/(s+f);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=f*p,r[5]=s*p,r[6]=s*p,r[7]=f*p,r[17]=1}else{const i=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=i&&o<7;l+=2,o++){const s=Math.exp(l*l*n),f=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*s+(l+1)*f)/(s+f),r[o*2+1]=s+f}r[16]=o}}function cg(e){const t=e.w,r=e.h,n=e.k,i=e.contained,o=x.env("INVAR_BLUR_FUSED")!=="0"&&!(Ce&&te===0),l=!!(Ge&&_e&&Ge===_e.fb&&_e.t&&n>=1&&!e.progressive&&!i);Vp(t,r),a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),l||(a.bindFramebuffer(a.READ_FRAMEBUFFER,Ge),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ie[0].fb),!Pd()&&typeof a.invalidateFramebuffer=="function"&&a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)),bs();const[s,f]=Z0(e);if(e.dualScale){if(!Be(l?_e:ie[0],s[0],f[0],ie[1],s[1],f[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const d=(e.dualWsp>0?e.dualWsp:14)*An()/8,p=.75*(1-1/64)/3+1/6,_=Math.sqrt(Math.max(d*d-p,0));if(n===1&&_>=gs&&o){if(!Be(ie[1],s[1],f[1],ie[3],s[3],f[3],8,0,0,0))return}else for(let b=2;b<=3;b++)if(!Be(ie[b-1],s[b-1],f[b-1],ie[b],s[b],f[b],1,0,0,0))return;if(_>.3){const b=vs(3);if(!Be(ie[3],s[3],f[3],b,s[3],f[3],6,_,1,0)||!Be(b,s[3],f[3],ie[3],s[3],f[3],6,_,0,1))return}const h=ds;h.fill(0);const g=1<<3-n,y=ie[3].w,m=ie[3].h;h[16]=(s[3]-.5)/y,h[17]=(f[3]-.5)/m,h[18]=1-e.dualW,h[19]=n>0?.277:0,h[20]=1/(g*y),h[21]=1/(g*m),h[22]=1/y,h[23]=1/m;const v=n>0?.55:.3,A=vs(n);if(e.sg>v){if(!Be(ie[n],s[n],f[n],A,s[n],f[n],2,e.sg,1,0))return;a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),Be(A,s[n],f[n],ie[n],s[n],f[n],5,e.sg,0,1,!1,h)}else a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),Be(ie[n],s[n],f[n],A,s[n],f[n],5,0,0,0,!1,h);bs();return}if(e.progressive){if(i){if(!Be(ie[0],t,r,ie[4],t,r,3,0,0,0,!1,e.edge))return;a.bindFramebuffer(a.READ_FRAMEBUFFER,ie[4].fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,ie[0].fb),a.blitFramebuffer(0,0,t,r,0,0,t,r,a.COLOR_BUFFER_BIT,a.NEAREST)}let u=0;for(let _=1;_<=n;_++){const h=R0(e.sp,_,n),g=u+.75*(1<<2*_-2),y=Math.max(h*h-g,0),m=Math.sqrt(y)/(1<<_),v=s[_]*f[_]<=Op,A=o&&m>.3&&(v?m<=O0:m<=G0),b=vs(_);if(A){if(!Be(ie[_-1],s[_-1],f[_-1],b,s[_],f[_],1,0,0,0)||(tm(m,!v,ds),!Be(b,s[_],f[_],ie[_],s[_],f[_],7,m,0,0,!1,ds)))return}else if(!Be(ie[_-1],s[_-1],f[_-1],ie[_],s[_],f[_],1,0,0,0)||m>.3&&(!Be(ie[_],s[_],f[_],b,s[_],f[_],2,m,1,0)||!Be(b,s[_],f[_],ie[_],s[_],f[_],2,m,0,1)))return;u=Math.max(g,h*h)}const d=An(),p=ds;p.fill(0),p[0]=e.px0/d,p[1]=(e.top-e.pb0)/d,p[2]=1/d,p[3]=-1/d;for(let _=0;_<4;_++)p[4+_]=e.fade[_],p[8+_]=e.fadex[_];p[12]=e.sp,p[13]=n;for(let _=0;_<4;_++){const h=1<<_,g=ie[_].w,y=ie[_].h;p[16+_*4+0]=1/(h*g),p[16+_*4+1]=1/(h*y),p[16+_*4+2]=(s[_]-.5)/g,p[16+_*4+3]=(f[_]-.5)/y}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ie[1].t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,ie[2].t),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,ie[3].t),a.enable(a.SCISSOR_TEST),a.scissor(e.visX,e.visY,e.visW,e.visH),Be(ie[0],t,r,ie[4],t,r,4,0,0,0,!1,p),a.disable(a.SCISSOR_TEST),bs();return}if(!(i&&!Be(ie[0],t,r,ie[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!i&&e.sg>.3&&(n>=3||e.sg>=gs)&&o){if(!Be(l?_e:ie[0],s[0],f[0],ie[2],s[2],f[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let u=3;u<=n;u++)if(!Be(ie[u-1],s[u-1],f[u-1],ie[u],s[u],f[u],1,0,0,0))return}else for(let u=1;u<=n;u++){const d=u===1&&l;if(!Be(d?_e:u===1&&i?ie[4]:ie[u-1],s[u-1],f[u-1],ie[u],s[u],f[u],1,0,0,0,!1,null,d?e.px0:0,d?e.pb0:0))return}if(e.sg>.3){const u=em(e),d=i&&n===0?ie[0]:vs(n);if(!Be(u,s[n],f[n],d,s[n],f[n],2,e.sg,1,0))return;Be(d,s[n],f[n],u,s[n],f[n],2,e.sg,0,1)}}}function rm(e,t,r,n){const i=e*L,o=Math.round(c[i+5]),l=o===17?0:c[i+32];if(l!==0&&o===6&&(c[i+23]>0||c[t*L+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let s=o===2||o===14||o===15?Math.abs(c[i+7])*3+(o===2&&c[i+20]<=-2.5?14:2):1;const f=(o===0||o===5)&&c[i+21]===0&&c[i+22]===0&&c[i+23]<-.5;o===6?s=Math.max(c[i+23],c[t*L+23],0)+(c[i+23]<=-2.5?14:c[i+23]<-.5?9:2):f&&(s=c[i+23]<=-2.5?14:9),s+=1;const u=Math.min(c[i],c[i]+c[i+2])-s,d=Math.max(c[i],c[i]+c[i+2])+s,p=Math.min(c[i+1],c[i+1]+c[i+3])-s,_=Math.max(c[i+1],c[i+1]+c[i+3])+s;let h=u,g=d,y=p,m=_;if(l!==0){const v=Math.cos(l),A=Math.sin(l),b=c[i+33],w=c[i+34],E=u-b,T=d-b,M=p-w,k=_-w,D=b+v*E-A*M,S=w+A*E+v*M,P=b+v*T-A*M,Q=w+A*T+v*M,W=b+v*E-A*k,X=w+A*E+v*k,N=b+v*T-A*k,q=w+A*T+v*k;h=Math.min(D,P,W,N)-1,g=Math.max(D,P,W,N)+1,y=Math.min(S,Q,X,q)-1,m=Math.max(S,Q,X,q)+1}if(o!==14&&o!==15&&(l===0||c[i+35]>.5)){const v=o===6&&(c[i+23]>0||c[t*L+23]>0)?t*L:i;if(c[v+16]>h&&(h=c[v+16]),c[v+17]>y&&(y=c[v+17]),c[v+18]<g&&(g=c[v+18]),c[v+19]<m&&(m=c[v+19]),(c[v+24]>0||c[v+25]>0||c[v+26]>0||c[v+27]>0)&&(c[v+60]-1>h&&(h=c[v+60]-1),c[v+61]-1>y&&(y=c[v+61]-1),c[v+62]+1<g&&(g=c[v+62]+1),c[v+63]+1<m&&(m=c[v+63]+1)),(c[v+44]>0||c[v+45]>0||c[v+46]>0||c[v+47]>0)&&(c[v+40]-1>h&&(h=c[v+40]-1),c[v+41]-1>y&&(y=c[v+41]-1),c[v+42]+1<g&&(g=c[v+42]+1),c[v+43]+1<m&&(m=c[v+43]+1)),g<=h||m<=y){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=h,r[n+1]=y,r[n+2]=g,r[n+3]=m}const Ts=new Float64Array(4);function nm(e,t,r){return rm(e,t,Ts,0),Ts[2]>r[0]&&Ts[0]<r[2]&&Ts[3]>r[1]&&Ts[1]<r[3]}let Cn=0;const ke={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function fg(){ke.f32=null,ke.gen=-1,ke.n=-1,ke.sc=-1,ke.kind=new Int32Array(0),ke.box=new Float64Array(0),ke.wide=new Int32Array(0),ke.holes=new Int32Array(0),ke.tidAt.clear(),ke.ext.clear()}function Yo(e){if(ke.f32===c&&ke.gen===Cn&&ke.n===e)return ke;if(ke.kind.length<e){const s=Math.max(e,ke.kind.length+(ke.kind.length>>1),256);ke.kind=new Int32Array(s),ke.box=new Float64Array(s*4),ke.wide=new Int32Array(s),ke.holes=new Int32Array(s)}const t=ke.kind,r=ke.wide,n=ke.holes,i=ke.tidAt;i.clear(),ke.ext.clear(),ke.boxed=!1;let o=0,l=0;for(let s=0;s<e;s++){const f=s*L,u=c[f+20],d=Math.round(c[f+5]);if(t[s]=d,u<0){const p=i.get(u);p?p.push(s):i.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[f+23]>0)&&(r[o++]=s),d===9&&(n[l++]=s)}return ke.wideN=o,ke.holesN=l,ke.f32=c,ke.gen=Cn,ke.n=e,ke}function Oc(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&c[n*L+20]!==c[(n-1)*L+20]&&(r=n),rm(n,r,t,n*4);return e.boxed=!0,t}function Vi(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function am(e,t,r,n,i){(e.sc!==n||e.donorOf!==i)&&(e.ext.clear(),e.sc=n,e.donorOf=i);const o=e.ext.get(t);if(o!==void 0)return o;const s=e.tidAt.get(t)[0];let f=s+1;for(;f<r&&c[f*L+20]===t;){const p=e.kind[f];if(p===8||p===14||p===15)break;f++}const u=Hi(s,f,r,i,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function im(e){const t=c[e*L+20]|0,r=at();if(t>We){const n=st.get(t-We);if(!n||!(r?n.wgpuView&&!(Re&&Re.pendingMipTex&&Re.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&te!==0){const i=ae[te],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>qr)return!0;if(t>0&&Math.round(c[e*L+5])!==9){const n=Ke.get(t);if(!n||!(r?n.wgpuView&&!(Re&&Re.pendingMipTex&&Re.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&te!==0){const i=ae[te],o=i&&i.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function eu(e,t,r,n,i=null){const o=An(),l=ca;l[0]=n.px0/o,l[1]=(n.top-(n.pb0+n.h))/o,l[2]=(n.px0+n.w)/o,l[3]=(n.top-n.pb0)/o;const s=Yo(t),f=Oc(s),u=s.kind,d=s.wide,p=[];let _=!1;for(let b=0;b<32;b++){let w=!1;const E=(b&1)===1;for(let T=E?0:s.wideN-1;E?T<s.wideN:T>=0;T+=E?1:-1){const M=d[T];if(M>=e||!Vi(f,M,l))continue;const k=M*L,D=c[k+20];if(D<0){if(p.indexOf(D)>=0)continue;if(p.length>=32)return!1;p.push(D);const S=am(s,D,t,o,i);S&&(S[0]<l[0]&&(l[0]=S[0],w=!0),S[1]<l[1]&&(l[1]=S[1],w=!0),S[2]>l[2]&&(l[2]=S[2],w=!0),S[3]>l[3]&&(l[3]=S[3],w=!0))}else if(u[M]===8){let S=Math.round(c[k+12]);S<0&&(S=0),M+1+S>e&&(S=e-M-1);for(let P=M+1;P<=M+S;P++){const Q=u[P],W=P*L;if(Q===7&&c[W+23]<0){const[X,N,q,U]=go(c,W);X-q<l[0]&&(l[0]=X-q,w=!0),N-U<l[1]&&(l[1]=N-U,w=!0),X+q>l[2]&&(l[2]=X+q,w=!0),N+U>l[3]&&(l[3]=N+U,w=!0)}else if(Q===7||(Q===10||Q===11||Q===18)&&c[W+23]>0){const X=c[W+23]+4;c[W+21]-X<l[0]&&(l[0]=c[W+21]-X,w=!0),c[W+22]-X<l[1]&&(l[1]=c[W+22]-X,w=!0),c[W+21]+X>l[2]&&(l[2]=c[W+21]+X,w=!0),c[W+22]+X>l[3]&&(l[3]=c[W+22]+X,w=!0)}}}else if(u[M]===7&&c[k+23]<0){const[S,P,Q,W]=go(c,k);S-Q<l[0]&&(l[0]=S-Q,w=!0),P-W<l[1]&&(l[1]=P-W,w=!0),S+Q>l[2]&&(l[2]=S+Q,w=!0),P+W>l[3]&&(l[3]=P+W,w=!0)}else{const S=c[k+23]+4,P=c[k+21]-S,Q=c[k+22]-S,W=c[k+21]+S,X=c[k+22]+S;P<l[0]&&(l[0]=P,w=!0),Q<l[1]&&(l[1]=Q,w=!0),W>l[2]&&(l[2]=W,w=!0),X>l[3]&&(l[3]=X,w=!0)}}if(!w){_=!0;break}}if(!_)return!1;kr.length<e&&(kr=new Int32Array(Math.max(e,kr.length*2)));const h=t-r;let g=0,y=!1,m=0,v=0,A=0;for(let b=0;b<e;b++){const w=u[b];if(w===8){let T=Math.round(c[b*L+12]);if(T<0&&(T=0),b+1+T>e&&(T=e-b-1),y||Vi(f,b,l))for(let M=b;M<=b+T;M++){if(im(M))return!1;kr[m++]=M,A+=L}b+=T;continue}w===14&&(g===0&&(y=Vi(f,b,l)),g++);const E=y||Vi(f,b,l);if(w===15&&g>0&&--g===0&&(y=!1),!!E){if(im(b))return!1;kr[m++]=b,A+=L}}v=ug(v);for(let b=0;b<v;b+=2)A+=(dt[b+1]-dt[b])*L;return fa=A,ua=m,Po=v,!0}function om(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function ug(e){if(e<=2)return e;let t=!0;for(let i=2;i<e;i+=2)if(dt[i]<=dt[i-1]){t=!1;break}if(t)return e;const r=[];for(let i=0;i<e;i+=2)r.push([dt[i],dt[i+1]]);r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let n=0;for(const[i,o]of r)n>0&&i<=dt[n-1]?o>dt[n-1]&&(dt[n-1]=o):(dt[n++]=i,dt[n++]=o);return n}function lm(e,t,r,n){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const i=e.grab;if(!i||i.contained||t.contained||i.progressive||t.progressive||i.w!==t.w||i.h!==t.h||i.top!==t.top||i.visX!==t.visX||i.visY!==t.visY||i.visW!==t.visW||i.visH!==t.visH||i.k!==t.k||i.dualScale!==t.dualScale||i.dualW!==t.dualW||i.dualWsp!==t.dualWsp||i.n!==t.n||i.through!==t.through||i.sg!==t.sg||i.sp!==t.sp)return null;const o=r*L;if(e.gkind!==c[o+5]||e.gw!==c[o+2]||e.gh!==c[o+3])return null;const l=c[o]-e.gx,s=c[o+1]-e.gy;if(l===0&&s===0||!(n>0))return null;const f=l*n,u=-s*n,d=Math.round(f),p=Math.round(u);if(Math.abs(f-d)>1/256||Math.abs(u-p)>1/256||t.px0-i.px0!==d||t.pb0-i.pb0!==p)return null;const _=1e-4;if(Math.abs(t.gb[0]-(i.gb[0]+l))>_||Math.abs(t.gb[2]-(i.gb[2]+l))>_||Math.abs(t.gb[1]-(i.gb[1]+s))>_||Math.abs(t.gb[3]-(i.gb[3]+s))>_)return null;for(let h=0;h<t.n;h++){const g=h*4;if(Math.abs(t.shape[g]-(i.shape[g]+l))>_||Math.abs(t.shape[g+1]-(i.shape[g+1]+s))>_||t.shape[g+2]!==i.shape[g+2]||t.shape[g+3]!==i.shape[g+3])return null;for(let y=0;y<4;y++)if(t.rad[g+y]!==i.rad[g+y])return null}return[l,s]}function dg(e){const t=Math.round(c[e+5]);if(t===7)return!0;const r=c[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(c[e+21]===0&&c[e+22]===0&&r<-.5&&r>-2.5):!1}function pg(e,t,r,n,i){if(Math.round(c[e+5])!==0||!(c[e+2]>=0&&c[e+3]>=0&&c[e+6]<=0&&c[e+11]>=1)||c[e+4]!==0||c[e+20]!==0||c[e+21]!==0||c[e+22]!==0||c[e+23]!==0||c[e+32]!==0||c[e+36]!==0||c[e+37]!==0||c[e+38]!==0||c[e+39]!==0||c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+24]<0||c[e+25]<0||c[e+26]<0||c[e+27]<0||c[e+44]<0||c[e+45]<0||c[e+46]<0||c[e+47]<0||c[e]>t||c[e+1]>r||c[e]+c[e+2]<n||c[e+1]+c[e+3]<i||c[e+16]>t||c[e+17]>r||c[e+18]<n||c[e+19]<i)return!1;if(c[e+60]!==0||c[e+61]!==0||c[e+62]!==0||c[e+63]!==0||c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0){const s=Math.max(c[e+24],c[e+25],c[e+26],c[e+27]),f=s>0?1.75*s+1:0;if(c[e+60]>t-f||c[e+61]>r-f||c[e+62]<n+f||c[e+63]<i+f)return!1}const l=Math.max(c[e+44],c[e+45],c[e+46],c[e+47]);if(l>0){const s=1.75*l+1;if(c[e+40]>t-s||c[e+41]>r-s||c[e+42]<n+s||c[e+43]<i+s)return!1}return!0}function tu(e,t,r,n,i,o,l,s,f,u,d,p){let h=0;if(i>=0)for(let y=0;y<4;y++){const m=c[e+i+y],v=t[r+i+y];if(m!==v)return!1;m<0&&(p=!0),m>h&&(h=m)}const g=h>0?1.75*h+1:0;for(let y=0;y<4;y++){const m=c[e+n+y],v=t[r+n+y],A=y&1?l:o;if(Math.abs(v)>=1e8){if(m!==v)return!1;continue}if(Math.abs(m-(v+A))<=1e-4)continue;if(p||m!==v)return!1;const b=y===0?s:y===1?f:y===2?u:d;if(y<2?!(m<=b-g):!(m>=b+g))return!1}return!0}function Gc(e,t,r,n,i,o){const l=Math.fround(n),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,f=Math.fround(s*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+s)*l),_=Math.fround(Math.fround(e[t+3]+s)*l),h=Math.max(0,Math.floor(u-f)),g=Math.max(0,Math.floor(d-f)),y=Math.min(i,Math.ceil(u+p)),m=Math.min(o,Math.ceil(d+_));return[h,g,y,m]}function sm(e,t,r,n,i,o,l,s,f,u){const p=Math.min(o.px0/s,l.px0/s,ca[0],ca[0]-n),_=Math.min((o.top-o.pb0-o.h)/s,(l.top-l.pb0-l.h)/s,ca[1],ca[1]-i),h=Math.max((o.px0+o.w)/s,(l.px0+l.w)/s,ca[2],ca[2]-n),g=Math.max((o.top-o.pb0)/s,(l.top-l.pb0)/s,ca[3],ca[3]-i),y=o.px0-l.px0,m=l.pb0-o.pb0;let v=0,A=0;for(let b=0;b<ua;b++){const w=kr[b]*L,E=c[w+20];if(t&&t[b]&&(!(E<0)||E===c[r*L+20]||cn.get(E)!==t[b]))return!1;let T=!0;for(let N=0;N<L;N++)if(!(N===20&&t&&t[b])&&e[A+N]!==c[w+N]){T=!1;break}const M=Math.round(c[w+5]);if(M===15&&v>0&&v--,T){if(v>0||!pg(w,p,_,h,g))return!1;A+=L;continue}if(M===17)return!1;if(M===14){const N=Gc(c,w,Math.abs(c[w+7]),s,f,u),q=Gc(e,A,Math.abs(e[A+7]),s,f,u);if(N[0]-q[0]!==y||N[2]-q[2]!==y||N[1]-q[1]!==m||N[3]-q[3]!==m)return!1}const D=c[w+32]!==0&&c[w+35]<=.5||v>0||M===14,S=dg(w),P=c[w+60]!==0||c[w+61]!==0||c[w+62]!==0||c[w+63]!==0,Q=e[A+60]!==0||e[A+61]!==0||e[A+62]!==0||e[A+63]!==0,W=c[w+44]!==0||c[w+45]!==0||c[w+46]!==0||c[w+47]!==0,X=e[A+44]!==0||e[A+45]!==0||e[A+46]!==0||e[A+47]!==0;if(P!==Q||W!==X)return!1;for(let N=0;N<L;N++){if(N===20&&t&&t[b])continue;const q=e[A+N],U=c[w+N];if(N===0){if(Math.abs(U-(q+n))>1e-4)return!1}else if(N===1){if(Math.abs(U-(q+i))>1e-4)return!1}else if(N===16){if(!tu(w,e,A,16,-1,n,i,p,_,h,g,D))return!1}else{if(N===17||N===18||N===19)continue;if(N===40)if(W){if(!tu(w,e,A,40,44,n,i,p,_,h,g,D))return!1}else for(let B=0;B<4;B++){const Y=B&1?i:n;if(c[w+40+B]!==e[A+40+B]&&Math.abs(c[w+40+B]-(e[A+40+B]+Y))>1e-4)return!1}else{if(N===41||N===42||N===43)continue;if(N===60){if(P&&!tu(w,e,A,60,24,n,i,p,_,h,g,D))return!1}else{if(N===61||N===62||N===63)continue;if(N===33||N===34){const B=N===33?n:i;if(c[w+32]!==0){if(Math.abs(U-(q+B))>1e-4)return!1}else if(U!==q&&Math.abs(U-(q+B))>1e-4)return!1}else if(N===52||N===54||N===56||N===58){const B=N===56||N===58?n:i;if(c[w+N+1]!==0||e[A+N+1]!==0){if(Math.abs(U-(q+B))>1e-4)return!1}else if(U!==q)return!1}else if(S&&N===21){if(Math.abs(U-(q+n))>1e-4)return!1}else if(S&&N===22){if(Math.abs(U-(q+i))>1e-4)return!1}else if(U!==q)return!1}}}}M===14&&v++,A+=L}for(let b=0;b<Po;b+=2){const w=dt[b]*L,E=dt[b+1]*L;for(let T=w;T<E;T++)if(e[A++]!==c[T])return!1}return!0}function cm(e,t,r){for(let n=0;n<br;n++){const i=ut[n];if(!i.valid||i.underN!==fa||i.picked!==ua)continue;let o=!0;for(let l=0;l<6;l++)if(i.key[l]!==t[l]){o=!1;break}if(!(!o||!om(i.grab,e))&&fm(i.under,i.refs,r))return i}for(let n=0;n<br;n++){const i=ut[n];if(!i.valid||i.underN!==fa||i.picked!==ua)continue;let o=!0;for(let s=0;s<6;s++)if(i.key[s]!==t[s]){o=!1;break}if(!o)continue;const l=lm(i,e,r,t[2]);if(l&&sm(i.under,i.refs,r,l[0],l[1],e,i.grab,t[2],t[0],t[1]))return i}return null}function fm(e,t,r){let n=0;for(let i=0;i<ua;i++){const o=kr[i]*L,l=c[o+20];if(t&&t[i]){if(!(l<0)||l===c[r*L+20]||cn.get(l)!==t[i])return!1;for(let s=0;s<L;s++)if(s!==20&&e[n+s]!==c[o+s])return!1}else for(let s=0;s<L;s++)if(e[n+s]!==c[o+s])return!1;n+=L}for(let i=0;i<Po;i+=2){const o=dt[i]*L,l=dt[i+1]*L;for(let s=o;s<l;s++)if(e[n++]!==c[s])return!1}return!0}const um=16;let fi=new Int32Array(0);const Rs=new Set,zc=new Set,Yi=new Set,As=new Map,jo=new Map;function ru(e,t){return e.px0+e.w+t<=Z[0]||e.px0>=Z[0]+Z[2]+t||e.pb0+e.h+t<=Z[1]||e.pb0>=Z[1]+Z[3]+t}let qc=0,$o=!1,Xc=-1;function nu(e,t,r,n){if(Rs.clear(),qc=0,e<=0)return 0;fi.length<e&&(fi=new Int32Array(e)),fi.fill(0,0,e);const i=new Map;let o=!1;for(let _=0;_<e;){const h=_*L,g=Math.round(c[h+5]);if(g===8){let m=Math.round(c[h+12]);m<0&&(m=0),_+1+m>e&&(m=e-_-1),_+=1+m;continue}const y=c[h+20]|0;y<0&&(i.set(y,(i.get(y)||0)+1),g===5&&c[h+22]<-.5&&(o=!0)),_++}if(!o)return 0;const l=[];let s=-1,f=0,u=0,d=0;const p=1/(n>0?n:1);for(let _=0;_<e;){const h=_*L,g=Math.round(c[h+5]);if(g===8){let m=Math.round(c[h+12]);m<0&&(m=0),_+1+m>e&&(m=e-_-1),_+=1+m;continue}const y=c[h+20]|0;if(y<0&&g===5&&c[h+22]<-.5&&l.length<um&&c[h+11]<=.001&&c[h+15]>=.999&&Math.abs(c[h+6]-1)<=.001&&c[h+12]===0&&c[h+13]===0&&c[h+14]===0&&c[h+32]===0&&c[h+24]===0&&c[h+25]===0&&c[h+26]===0&&c[h+27]===0&&c[h+44]===0&&c[h+45]===0&&c[h+46]===0&&c[h+47]===0&&c[h+4]===0&&c[h+36]===0&&c[h+37]===0&&c[h+38]===0&&c[h+39]===0){const m=Math.max(c[h],c[h+16]),v=Math.max(c[h+1],c[h+17]),A=Math.min(c[h]+c[h+2],c[h+18]),b=Math.min(c[h+1]+c[h+3],c[h+19]);A>m&&b>v&&i.get(y)===1&&(l.push({idx:_,tid:y,vx0:m,vy0:v,vx1:A,vy1:b}),Rs.add(y))}if((g===5||g===6)&&y<0){let m=0;if(g===6){const v=c[h+7]<0?0:Math.abs(c[h+7]),b=c[h+7]>=-.001&&c[h+7]<=.1&&c[h+11]<.12&&c[h+11]>.01&&v<.1?1.2:v,w=Math.abs(c[h+7])<.01&&c[h+11]>.005&&c[h+11]<.31?2.2:1;m=3*b+c[h+21]*w*(1+Math.abs(c[h+22]))+Math.max(c[h+23],0)+2}y!==u?(s=_,f=g,u=y,d=m):g===6&&m>d&&(d=m)}else if((g===2||g===7||g===10||g===11||g===18)&&c[h+23]<0&&c[h+32]===0&&f===6&&l.length>0){const m=Math.max(c[h],0),v=Math.max(c[h+1],0),A=Math.min(c[h]+c[h+2],t),b=Math.min(c[h+1]+c[h+3],r);if(A>m&&b>v){let w,E,T,M;g===2||g===7?[w,E,T,M]=go(c,h):g===10?(w=c[h]+c[h+2]*.5,E=c[h+1]+c[h+3]*.5,T=M=Math.max(-c[h+23]*.5,1)):(w=c[h]+c[h+2]*.5+c[h+6],E=c[h+1]+c[h+3]*.5+c[h+7],T=M=Math.max(-c[h+23]*.5,1));const k=[Math.max(w-.76*T-p,0),Math.max(E-.6*M-p,0),Math.min(w+.76*T+p,t),Math.min(E+.6*M+p,r)];if(k[2]>k[0]&&k[3]>k[1]){const D=Math.min(m,k[0]),S=Math.min(v,k[1]),P=Math.max(A,k[2]),Q=Math.max(b,k[3]),W=[k[0]-d,k[1]-d,k[2]+d,k[3]+d];for(let X=l.length-1;X>=0;X--){const N=l[X];if(!(N.idx>=s)&&N.vx0<=D&&N.vy0<=S&&N.vx1>=P&&N.vy1>=Q){let q=!1,U=N.idx+1,B=0,Y=!1;for(let V=N.idx+1;V<s;){const ne=V*L,me=Math.round(c[ne+5]);if(me===12){Y=!1,V++;continue}if(me===8){let ce=Math.round(c[ne+12]);if(ce<0&&(ce=0),V+1+ce>e&&(ce=e-V-1),c[ne+32]!==0){q=!0;break}const De=Math.max(c[ne+7],0)*3+Math.max(c[ne+14],0)+4;let R=c[ne],F=c[ne+1],K=c[ne]+c[ne+2],G=c[ne+1]+c[ne+3];for(let oe=V+1;oe<V+1+ce;oe++){const le=oe*L;Math.round(c[le+5])===12||c[le+2]<=0||c[le+3]<=0||(c[le]<R&&(R=c[le]),c[le+1]<F&&(F=c[le+1]),c[le]+c[le+2]>K&&(K=c[le]+c[le+2]),c[le+1]+c[le+3]>G&&(G=c[le+1]+c[le+3]))}if(K+De>W[0]&&R-De<W[2]&&G+De>W[1]&&F-De<W[3]){q=!0;break}Y=!1,V+=1+ce;continue}if(me===9){if(nm(V,V,W)){q=!0;break}Y=!1,V++;continue}const se=c[ne+20];if(se<0?(!Y||se!==B)&&(U=V,B=se,Y=!0):(U=V,Y=!1),nm(V,U,W)){q=!0;break}V++}q||(fi[_]=N.tid,qc++);break}}}}}_++}return qc}function mg(e,t){const r=em(e);let n=-1,i=-1,o=-1,l=-1,s=-1,f=-1;for(let p=0;p<br;p++){if(zc.has(p)||Yi.has(ut[p]))continue;const _=ut[p];if((f<0||_.used<ut[f].used)&&(f=p),_.used>t)continue;const h=_.bt!==null,g=h&&_.bw===r.w&&_.bh===r.h&&_.bf===r.format;_.valid?g&&(o<0||_.used<ut[o].used)&&(o=p):g?n<0&&(n=p):h?l<0&&(l=p):i<0&&(i=p),(s<0||_.used<ut[s].used)&&(s=p)}const u=n>=0?n:i>=0?i:o>=0?o:l>=0?l:s>=0?s:f,d=ut[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,_=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=_}else{d.bt&&(a.deleteFramebuffer(d.bfb),a.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=ln(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function hg(e,t){t.used=++Lo,t.lastFrame=ps+1,sg(e,t.bt,t.bw,t.bh)}const cn=new Map;function Ms(e,t){const r=c[e*L+20],n=t&&t.valid?t.key:null;cn.has(r)?cn.get(r)!==n&&cn.set(r,null):cn.set(r,n)}function _g(e,t,r,n){(!e.under||e.under.length<fa||e.under.length>Math.max(fa*4,L*64))&&(e.under=new Float32Array(Math.max(fa,L)));const i=e.under;let o=null,l=0;for(let f=0;f<ua;f++){const u=kr[f]*L,d=c[u+20];if(d<0){const p=cn.get(d);if(!p||d===c[n*L+20])return;(o??=[])[f]=p}for(let p=0;p<L;p++)i[l+p]=c[u+p];l+=L}for(let f=0;f<Po;f+=2){const u=dt[f]*L,d=dt[f+1]*L;i.set(c.subarray(u,d),l),l+=d-u}e.underN=fa,e.picked=ua,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=n*L;e.gx=c[s],e.gy=c[s+1],e.gw=c[s+2],e.gh=c[s+3],e.gkind=c[s+5],e.key=r,e.refs=o,e.valid=!0}function gg(e,t,r,n,i,o,l,s,f=null){Xc=-1;const u=Hi(e,t,r,f);if(!u)return Ms(e,null),!1;const d=[Zr(),en(),An(),i,o,l];let p=Ge===_e?.fb?As.get(e):null,_=p||eu(e,r,n,u,f);!p&&_&&(p=cm(u,d,e));let h=!1;if(!p){h=!0,cg(u),p=mg(u,s);const A=!Ne||u.px0>=Z[0]&&u.px0+u.w<=Z[0]+Z[2]&&u.pb0>=Z[1]&&u.pb0+u.h<=Z[1]+Z[3];_&&!Wt&&A&&(_g(p,u,d,e),p.valid||(_=!1))}Ms(e,p),Xc=ut.indexOf(p),hg(u,p);const g=h&&(_||!Io),y=Xp(e,r,u,g,Qe,Uo,Dr,h&&!g,p.valid?p.key:null),m=y.length>0;m&&Z1(y,Uo);const v=Y1(e,t,r,g,Uo,Dr,f);return X0(),h||m||v?Un():(a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||Ee),wt++),!0}function Un(){a.bindFramebuffer(a.FRAMEBUFFER,Ge);const e=kc();a.viewport(0,0-e,Zr(),en()),Ne?(a.enable(a.SCISSOR_TEST),a.scissor(Z[0],Z[1]-e,Z[2],Z[3])):a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),a.bindVertexArray(Qn),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Vr||Ee),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,$t),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||Ee),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,pa[Xi]||Ee),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,ee.tex[ee.cur]||Ee),wt++,rt=null}const Qo=4096,dm=16384,pm=2,xg=8,mm=140,xa=new Int32Array(mm*5),Ut=new Int32Array(mm*5),Cr={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},Ur={x0:0,y0:0,x1:0,y1:0},vt=new Float32Array(4),Nn=[0,0],Nr=new Int32Array(11),Ir=new Int32Array(11),Br=new Int32Array(11),Or=new Int32Array(11);function hm(e,t,r,n){const i=e.x0+r,o=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<o||t>s||l<=i)return!1;const f=t<(e.y0+e.y1)*.5,u=f?e.r0:e.r3,d=f?e.r1:e.r2,p=f?t-o:s-t;let _=0,h=0;const g=u-r;if(g>0&&p<g){const A=g-p;_=g-Math.sqrt(Math.max(g*g-A*A,0))}const y=d-r;if(y>0&&p<y){const A=y-p;h=y-Math.sqrt(Math.max(y*y-A*A,0))}const m=i+_,v=l-h;return Nn[n]=m,Nn[n+1]=v,m<v}function vg(e,t,r,n){const i=hm(e,t,n,0),o=Nn[0],l=Nn[1],s=hm(e,r,n,0),f=Nn[0],u=Nn[1],d=Math.max(o,f),p=Math.min(l,u);return Nn[0]=d,Nn[1]=p,i&&s&&d<p}function au(e,t,r,n,i){const o=c[e+2]*.5,l=c[e+3]*.5,s=Math.min(o,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){vt[u]=Math.min(-d,s)*n;continue}const p=Math.min(d,s);if(p<=0){vt[u]=0;continue}if(s-p<.25*p)return!1;vt[u]=Math.min(p*1.25,s)*n}const f=r*n;return i.x0=c[e]*n+f,i.y0=(c[e+1]-t)*n+f,i.x1=(c[e]+c[e+2])*n-f,i.y1=(c[e+1]-t+c[e+3])*n-f,i.r0=Math.max(vt[0]-f,0),i.r1=Math.max(vt[1]-f,0),i.r2=Math.max(vt[2]-f,0),i.r3=Math.max(vt[3]-f,0),i.x0<i.x1&&i.y0<i.y1}function bg(e,t){for(let r=16;r<L;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function _m(e,t,r,n,i,o,l){const s=t===2?c[e+7]*3+2:1;let f=Math.floor((c[e]-s)*r),u=Math.floor((c[e+1]-s)*r),d=Math.ceil((c[e]+c[e+2]+s)*r),p=Math.ceil((c[e+1]+c[e+3]+s)*r);c[e+35]<.5&&(f=Math.max(f,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(f=Math.max(f,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),Ur.x0=Math.max(f,n),Ur.y0=Math.max(u,i),Ur.x1=Math.min(d,o),Ur.y1=Math.min(p,l)}function wg(e,t,r,n,i,o,l,s){for(let B=0;B<4;B++)if(c[e+24+B]>0||c[e+44+B]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;_m(e,0,t,r,n,i,o);const f=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(f,u);for(let B=0;B<4;B++){const Y=c[e+36+B];if(Y<0){vt[B]=Math.min(-Y,d)*t;continue}const V=Math.min(Y,d);if(V<=0){vt[B]=0;continue}if(d-V<.25*V)return-1;vt[B]=Math.min(V*1.25,d)*t}const p=pm,_=c[e]*t,h=c[e+1]*t,g=(c[e]+c[e+2])*t,y=(c[e+1]+c[e+3])*t,m=Math.max(Math.ceil(c[e+16]*t)+1,r),v=Math.max(Math.ceil(c[e+17]*t)+1,n),A=Math.min(Math.floor(c[e+18]*t)-1,i),b=Math.min(Math.floor(c[e+19]*t)-1,o),w=Ur.x0,E=Ur.x1,T=Ur.y0,M=Ur.y1;let k=Math.ceil(_+p),D=Math.floor(g-p),S=Math.ceil(h+p),P=Math.floor(y-p);if(k<m&&(k=m),D>A&&(D=A),S<v&&(S=v),P>b&&(P=b),k<w||S<T||D>E||P>M||k>=D||S>=P)return-1;let Q=Math.ceil(_+Math.max(vt[0],vt[3])),W=Math.floor(g-Math.max(vt[1],vt[2])),X=Math.ceil(h+Math.max(vt[0],vt[1])),N=Math.floor(y-Math.max(vt[3],vt[2]));if(Q<k&&(Q=k),W>D&&(W=D),X<S&&(X=S),N>P&&(N=P),Q>W){const B=(Q+W)/2|0;Q=W=B<k?k:B>D?D:B}if(X>N){const B=(X+N)/2|0;X=N=B<S?S:B>P?P:B}Nr[0]=Q,Ir[0]=S,Br[0]=W,Or[0]=X,Nr[1]=k,Ir[1]=X,Br[1]=D,Or[1]=N,Nr[2]=Q,Ir[2]=N,Br[2]=W,Or[2]=P,Nr[3]=w,Ir[3]=T,Br[3]=E,Or[3]=S,Nr[4]=w,Ir[4]=S,Br[4]=Q,Or[4]=X,Nr[5]=W,Ir[5]=S,Br[5]=E,Or[5]=X,Nr[6]=w,Ir[6]=X,Br[6]=k,Or[6]=N,Nr[7]=D,Ir[7]=X,Br[7]=E,Or[7]=N,Nr[8]=w,Ir[8]=N,Br[8]=Q,Or[8]=P,Nr[9]=W,Ir[9]=N,Br[9]=E,Or[9]=P,Nr[10]=w,Ir[10]=P,Br[10]=E,Or[10]=M;let q=0,U=0;for(let B=0;B<11;B++){const Y=Nr[B],V=Ir[B],ne=Br[B],me=Or[B];if(ne<=Y||me<=V)continue;const se=U*5;l[se]=Y,l[se+1]=V,l[se+2]=ne,l[se+3]=me,l[se+4]=B<3?1:0,B<3&&(q+=(ne-Y)*(me-V)),U++}return q<s||q<U*dm?-1:U}function yg(e){const t=Math.round(c[e*L+5]);return t===0||t===2}let Wc=!0,ks=!0;function gm(e,t,r,n,i,o,l,s,f){if(!Wc)return-1;const u=e*L,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!au(u,c[u+13],0,r,Cr))return-1}else{if(e+1>=t)return-1;const Y=u+L;if(Math.round(c[Y+5])!==0||c[Y+20]!==0||c[Y+11]!==1||c[Y+22]>0||c[Y+6]>0&&c[Y+15]!==1||!bg(u,Y))return-1;for(let V=0;V<4;V++)if(c[Y+24+V]>0||c[Y+44+V]>0)return-1;if(c[Y+53]!==0||c[Y+55]!==0||c[Y+57]!==0||c[Y+59]!==0||!au(Y,0,0,r,Cr))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<dm?-1:wg(u,r,n,i,o,l,s,f);if(c[u+11]!==0||c[u+6]<=0||!au(u,0,c[u+6],r,Cr))return-1}else return-1;_m(u,d,r,n,i,o,l);const p=Ur.x0,_=Ur.y0,h=Ur.x1,g=Ur.y1,y=h>p&&g>_?(h-p)*(g-_):0;if(y<=Qo)return-1;const m=pm,v=_,A=g;let b=Math.ceil(Cr.y0+m),w=Math.floor(Cr.y1-m);const E=Math.max(Cr.r0,Cr.r1),T=Math.max(Cr.r2,Cr.r3),M=Math.max(p,Math.ceil(Cr.x0+m)),k=Math.max(_,b),D=Math.min(h,Math.floor(Cr.x1-m)),S=Math.min(g,w);if((D>M&&S>k?(D-M)*(S-k):0)<=2*Qo)return-1;let Q=b+Math.ceil(E),W=w-Math.ceil(T);Q>W&&(Q=W=(Q+W)/2|0);const X=Y=>Y<v?v:Y>A?A:Y;b=X(b),w=X(w),Q=X(Q),W=X(W);let N=y+Qo,q=-1,U=-1;const B=Math.max(Q-b,w-W);for(let Y=1;Y<=32&&(Y===1||(B/Y|0)>=xg);Y*=2){let V=0,ne=0;for(let me=0;me<2*Y+3;me++){let se,ce;if(b>=w){if(me>0)break;se=v,ce=A}else if(me===0)se=v,ce=b;else if(me<=Y)se=b+((Q-b)*(me-1)/Y|0),ce=b+((Q-b)*me/Y|0);else if(me===Y+1)se=Q,ce=W;else if(me<=2*Y+1){const F=me-Y-2;se=W+((w-W)*F/Y|0),ce=W+((w-W)*(F+1)/Y|0)}else se=w,ce=A;if(se>=ce)continue;let De=0,R=0;if(se>=b&&ce<=w&&vg(Cr,se,ce,m)&&(De=Math.max(p,Math.ceil(Nn[0])),R=Math.min(h,Math.floor(Nn[1]))),De>=R){if(h>p){const F=V*5;Ut[F]=p,Ut[F+1]=se,Ut[F+2]=h,Ut[F+3]=ce,Ut[F+4]=0,V++,ne+=(h-p)*(ce-se)+Qo}}else{if(De>p){const F=V*5;Ut[F]=p,Ut[F+1]=se,Ut[F+2]=De,Ut[F+3]=ce,Ut[F+4]=0,V++,ne+=(De-p)*(ce-se)+Qo}if(h>R){const F=V*5;Ut[F]=R,Ut[F+1]=se,Ut[F+2]=h,Ut[F+3]=ce,Ut[F+4]=0,V++,ne+=(h-R)*(ce-se)+Qo}}}if(ne<N&&(N=ne,U=V,s.set(Ut.subarray(0,V*5),0)),q>=0&&ne>=q)break;q=ne}return U}function va(e,t){Up(e),a.drawArraysInstanced(a.TRIANGLES,0,6,t)}function Ss(e){if(!ks)return!1;const t=e*L;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function iu(e,t,r,n,i,o){if(!(t>0&&r>0))return!1;const l=e*L;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-n)<=1e-6&&Math.abs(c[l+9]-i)<=1e-6&&Math.abs(c[l+10]-o)<=1e-6}function Eg(e,t,r){const n=Zr(),i=en(),o=An(),l=kc(),s=Ne?Z[0]:0,f=Ne?i-(Z[1]+Z[3]):0,u=Ne?Z[0]+Z[2]:n,d=Ne?i-Z[1]:i,p=Ce&&te===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let _=e;for(let h=e;h<t;h++){if(!yg(h))continue;if(p){const A=h*L;if(Math.round(c[A+5])===0&&c[A+11]>0&&c[A+6]<=0&&(c[A+2]*c[A+3]*o*o<p||c[A+36]===0&&c[A+37]===0&&c[A+38]===0&&c[A+39]===0||c[A+22]!==0||c[A+23]!==0))continue}const g=gm(h,r,o,s,f,u,d,xa,p);if(g<0)continue;h>_&&va(_,h-_),a.enable(a.SCISSOR_TEST);let y=!1;const m=n/o,v=i/o;for(let A=0;A<g;A++){const b=A*5,w=!!(xa[b+4]&&fp());(A===0||w!==y)&&(Xt(w?Xa:rt),w&&(ws!==m||ys!==v)&&(a.uniform2f(ql,m,v),ws=m,ys=v),y=w),a.scissor(xa[b],i-xa[b+3]-l,xa[b+2]-xa[b],xa[b+3]-xa[b+1]),va(h,1)}y&&Xt(rt),Ne?a.scissor(Z[0],Z[1]-l,Z[2],Z[3]):a.disable(a.SCISSOR_TEST),_=h+1}t>_&&va(_,t-_)}const We=12582912,xm=1048576,vm=1572863,st=new Map;let ji=new Float32Array(L*256);const fn=new Map;let Ds=null,Jo=null;const ou=new Float32Array(64),lu=new Float32Array(4);function $i(e){return e>We?st.get(e-We):e>hf?be.get(e-hf):e>qr?Nt.get(e-qr):e?Ke.get(e):null}function bm(e,t){for(let r=0;r<t;r++){const n=r*L,i=Math.round(e[n+5]);(e[n+20]|0)>We&&(i===4||i===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}x.layerSupported=()=>re==="webgpu"?at()?1:0:Xr()?1:0,x.layerRender=(e,t,r,n,i,o)=>{th(i,o)&&(i=pn,o=zr);const l=Pr;return Se(0,()=>{const s=Pr,f=l!==s;f&&(Pr=l,at()||wt++);try{if(at())return Fv(e,t,r,n,i,o);if(!a||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=st.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&a.deleteFramebuffer(u.fb),u.tex&&a.deleteTexture(u.tex));const M=a.createTexture();a.bindTexture(a.TEXTURE_2D,M),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const k=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,M,0),!M||!k||a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return k&&a.deleteFramebuffer(k),M&&a.deleteTexture(M),st.delete(e),a.bindFramebuffer(a.FRAMEBUFFER,null),0;u={tex:M,fb:k,w:t,h:r,isF16:!1},st.set(e,u)}const d=o*L;if(ji.length<d+L&&(ji=new Float32Array(d*2+L)),d>0){if(typeof i.subarray=="function")ji.set(i.subarray(0,d),0);else for(let M=0;M<d;M++)ji[M]=i[M];bm(ji,o)}ji.fill(0,d,d+L),Cn++;const p=c,_=Ge,h=Er,g=Tr,y=Rn,m=Ne,v=Z[0],A=Z[1],b=Z[2],w=Z[3],E=Wt,T=nr;try{c=ji,Ge=u.fb;const M=T>=0&&e>=xm&&e<=vm&&Math.abs(n-y)<.001&&t===h&&r===g;nr=M?0:-1,M&&q0(o,Dr),Mt=-1,pf(o),mf(o,0,0,0,!1,0,t,r,n)}finally{Ce?.turn?.pend.done&&!Ce.fence&&qt(Ce),c=p,Jr=-1,ja=0,Ge=_,nr=T,Mt=-1,Er=h,Tr=g,Rn=y,Ne=m,Z[0]=v,Z[1]=A,Z[2]=b,Z[3]=w,Wt=E,wt++,a.bindFramebuffer(a.FRAMEBUFFER,null)}return Ei(We+e),Wo(We+e),pt=!1,1}finally{f&&(Pr=s,at()||wt++)}})||0},x.layerDestroy=e=>{Se(0,()=>{const t=st.get(e);t&&(st.delete(e),t.wgpuTex&&Zs(t.wgpuTex),a&&(t.fb&&a.deleteFramebuffer(t.fb),t.tex&&a.deleteTexture(t.tex)),Ei(We+e),Wo(We+e),pt=!1,$0(!0))})},x.layerReadRgba=(e,t)=>Se(0,()=>{if(re==="webgpu"||!a||(e|0)<=0||!t||!t.byteLength)return 0;const r=st.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,i=r.h|0,o=n*4,l=o*i;if(l<=0||t.byteLength<l)return 0;const s=a.getParameter(a.READ_FRAMEBUFFER_BINDING),f=a.getParameter(a.PACK_ALIGNMENT);try{if(Ra(a),a.bindFramebuffer(a.READ_FRAMEBUFFER,r.fb),a.getError()!==a.NO_ERROR)return 0;if(a.pixelStorei(a.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.FLOAT,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o,_=d*o;for(let h=0;h<o;h++){const g=u[p+h];t[_+h]=g>0?g>=1?255:Math.round(g*255):0}}}else{const u=new Uint8Array(l);if(a.readPixels(0,0,n,i,a.RGBA,a.UNSIGNED_BYTE,u),a.getError()!==a.NO_ERROR)return 0;for(let d=0;d<i;d++){const p=(i-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{a.pixelStorei(a.PACK_ALIGNMENT,f||4),a.bindFramebuffer(a.READ_FRAMEBUFFER,s)}})||0,x.layerUploadRgba=(e,t,r,n)=>Se(0,()=>{if(re==="webgpu")return Re&&Re.backend&&Re.backend.layerUploadRgba&&Re.backend.layerUploadRgba(e|0,t|0,r|0,n)?1:0;const i=t|0,o=r|0;if(!a||(e|0)<=0||i<=0||o<=0||i>16384||o>16384||!n)return 0;const l=i*4,s=l*o;if(n.byteLength<s)return 0;let f=st.get(e|0);if(f&&f.isF16)return 0;const u=!!(f&&f.tex&&f.fb&&f.w===i&&f.h===o);if(!u){const D=a.getParameter(a.MAX_TEXTURE_SIZE)|0;if(D<=0||i>D||o>D)return 0}const d=new Uint8Array(s);for(let D=0;D<o;D++){const S=(o-1-D)*l;d.set(n.subarray(S,S+l),D*l)}const p=a.getParameter(a.ACTIVE_TEXTURE),_=a.getParameter(a.DRAW_FRAMEBUFFER_BINDING),h=a.getParameter(a.PIXEL_UNPACK_BUFFER_BINDING),g=a.getParameter(a.UNPACK_ALIGNMENT),y=a.getParameter(a.UNPACK_FLIP_Y_WEBGL),m=a.getParameter(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=a.getParameter(a.UNPACK_ROW_LENGTH),A=a.getParameter(a.UNPACK_SKIP_ROWS),b=a.getParameter(a.UNPACK_SKIP_PIXELS);a.activeTexture(a.TEXTURE0);const w=a.getParameter(a.TEXTURE_BINDING_2D);let E=!0,T=null,M=null;try{if(!u)for(;a.getError()!==a.NO_ERROR;);if(a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),u?(a.bindTexture(a.TEXTURE_2D,f.tex),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),f.mipmaps&&a.generateMipmap(a.TEXTURE_2D)):(T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,i,o),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,o,a.RGBA,a.UNSIGNED_BYTE,d),M=a.createFramebuffer(),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,M),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0),E=!!T&&!!M&&a.checkFramebufferStatus(a.DRAW_FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),!u&&a.getError()!==a.NO_ERROR)for(E=!1;a.getError()!==a.NO_ERROR;);}catch{E=!1}finally{a.pixelStorei(a.UNPACK_ALIGNMENT,g||4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!!y),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!m),a.pixelStorei(a.UNPACK_ROW_LENGTH,v|0),a.pixelStorei(a.UNPACK_SKIP_ROWS,A|0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,b|0),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,h),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,_)}let k=w;return u||(E?(f&&(k===f.tex&&(k=null),f.fb&&a.deleteFramebuffer(f.fb),f.tex&&a.deleteTexture(f.tex)),f={tex:T,fb:M,w:i,h:o,isF16:!1,f16Oom:!1},st.set(e|0,f)):(M&&a.deleteFramebuffer(M),T&&a.deleteTexture(T))),a.bindTexture(a.TEXTURE_2D,k),a.activeTexture(p),E?(Ei(We+(e|0)),Wo(We+(e|0)),pt=!1,1):0})||0;const ir=new Map;let Tg=1;function Kc(e,t=!1){if(!ir.size)return;const r=[...ir.entries()];ir.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||H||!ve)return;const i=()=>{for(let o=0;o<n.length&&!(H||!ve);o++)ve(ns,n[o],-1);H||x.requestFrame()};t?queueMicrotask(i):i()}x.layerReadStart=e=>{const t=e|0;if(t<=0||H)return 0;const r=st.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,i=r.h|0,o=Tg++;if(at()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:yt,cancelled:!1,notified:!1,data:null,w:n,h:i};return ir.set(o,u),A_(t).then(d=>{if(!(u.cancelled||u.notified||H||ir.get(o)!==u)){if(u.deviceGen!==yt||!d||!d.px){ir.delete(o),u.notified=!0,ve&&ve(ns,o,-1),x.requestFrame();return}u.data=d.px,u.notified=!0,ve&&ve(ns,o,d.px.byteLength),x.requestFrame()}},()=>{u.cancelled||u.notified||H||ir.get(o)!==u||(ir.delete(o),u.notified=!0,ve&&ve(ns,o,-1),x.requestFrame())}),o}const l=new Uint8Array(n*i*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const f={layerId:t,layerGen:0,deviceGen:yt,cancelled:!1,notified:!1,data:l,w:n,h:i};return ir.set(o,f),queueMicrotask(()=>{f.cancelled||f.notified||H||ir.get(o)!==f||(f.notified=!0,ve&&ve(ns,o,l.byteLength),x.requestFrame())}),o},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=ir.get(r);if(!n||n.cancelled||!n.data)return 0;const i=n.data.byteLength;return t.byteLength<i?0:(t.set(n.data),n.data=null,ir.delete(r),i)},x.layerReadCancel=e=>{const t=e|0,r=ir.get(t);r&&(r.cancelled=!0,r.data=null,ir.delete(t))},x.layerReadRgbaAsync=async e=>{if(at())return A_(e|0);const t=st.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Rg=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Ag=`#version 300 es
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
`,Mg=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function wm(e){if(!a||!e||!e.src)return!1;const t=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(t,Rg),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS))return a.deleteShader(t),!1;const r=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(r,Ag+e.src+Mg),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return console.error("invar custom shader compile failed:",a.getShaderInfoLog(r)),a.deleteShader(t),a.deleteShader(r),!1;const n=a.createProgram();return a.attachShader(n,t),a.attachShader(n,r),a.linkProgram(n),a.deleteShader(t),a.deleteShader(r),a.getProgramParameter(n,a.LINK_STATUS)?(e.prog&&a.deleteProgram(e.prog),e.prog=n,e.uRes=a.getUniformLocation(n,"invar_res"),e.uData=a.getUniformLocation(n,"u_data"),e.uFlip=a.getUniformLocation(n,"u_flip"),e.uTex=[a.getUniformLocation(n,"u_tex0"),a.getUniformLocation(n,"u_tex1"),a.getUniformLocation(n,"u_tex2"),a.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",a.getProgramInfoLog(n)),a.deleteProgram(n),!1)}function su(){const e=Re&&!Re.lost?Re.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function cu(e){if(!e)return;a&&e.prog&&a.deleteProgram(e.prog),e.prog=null;const t=su();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>Se(0,()=>{if(H||!$||e<=0||typeof t!="string"||!t)return 0;const n={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(re==="webgpu"||re==="pending"){const i=re==="webgpu"?su():null;if(n.wgsl&&(re==="pending"||i&&i.shaderCreate(n)))return cu(fn.get(e)),fn.set(e,n),1;if(n.wgpu=null,!Wn("wgpu-custom-shader",re==="webgpu"||$l,!0))return 0}return!a||!wm(n)?0:(cu(fn.get(e)),fn.set(e,n),1)})||0,x.shaderDestroy=e=>{Se(0,()=>{const t=fn.get(e);t&&(fn.delete(e),cu(t))})},x.shaderRun=(e,t,r,n,i,o,l,s,f)=>Se(0,()=>{if(re==="webgpu"){const b=fn.get(e);if(!b||e<=0||t<=0||r<=0||n<=0)return 0;const w=su(),E=w&&b.wgsl?w.shaderRun(b,t,r,n,i,o,l,s,f):-1;if(E!==-1)return E?1:0;if(re==="webgpu"&&!Wn("wgpu-custom-shader",!0,!0))return 0}if(re==="pending"||!a||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=We+t;for(let b=0;b<u;b++){const w=l[b]|0;if(w===d)return 0;if(w>=We){const E=st.get(w-We);if(!E||!E.tex)return 0}}const p=fn.get(e);if(!p||!p.prog&&!wm(p))return 0;Jo===null&&(Jo=!!a.getExtension("EXT_color_buffer_float"));let _=st.get(t);const h=!_||_.w!==r||_.h!==n,g=!h&&!!_.f16Oom,y=(f&1)!==0&&Jo&&!g,m=(f&2)!==0;if(h||_.isF16!==y||!!_.mipmaps!==m){const b=m?32-Math.clz32(Math.max(r,n)):1;_&&(_.fb&&a.deleteFramebuffer(_.fb),_.tex&&a.deleteTexture(_.tex));let w=y,E=!1,T=null,M=null;if(w){Ra(a),T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,b,a.RGBA16F,r,n);let k=!1,D=!1,S;for(;(S=a.getError())!==a.NO_ERROR;)S===a.OUT_OF_MEMORY?k=!0:D=!0;let P=a.FRAMEBUFFER_UNSUPPORTED;if(!k&&!D){for(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,m?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0);(S=a.getError())!==a.NO_ERROR;)S===a.OUT_OF_MEMORY?k=!0:D=!0;!k&&!D&&(P=a.checkFramebufferStatus(a.FRAMEBUFFER))}if(k||D||P!==a.FRAMEBUFFER_COMPLETE)for(M&&a.deleteFramebuffer(M),T&&a.deleteTexture(T),T=null,M=null,w=!1,k&&!D?E=!0:Jo=!1;a.getError()!==a.NO_ERROR;);}if(!T&&(T=a.createTexture(),a.bindTexture(a.TEXTURE_2D,T),a.texStorage2D(a.TEXTURE_2D,b,a.RGBA8,r,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,m?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),M=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))return a.deleteFramebuffer(M),a.deleteTexture(T),a.bindFramebuffer(a.FRAMEBUFFER,null),0;_={tex:T,fb:M,w:r,h:n,isF16:w,mipmaps:m,f16Oom:E},st.set(t,_)}Ds||(Ds=a.createVertexArray()),ou.fill(0);const v=Math.min(64,Math.max(0,o|0));for(let b=0;b<v;b++)ou[b]=i[b];lu.fill(0);const A=[Ee,Ee,Ee,Ee];for(let b=0;b<u;b++){const w=l[b]|0;if(w<=0)continue;const E=$i(w);E&&E.tex&&(A[b]=E.tex,w>We&&(lu[b]=1))}a.bindFramebuffer(a.FRAMEBUFFER,_.fb),a.viewport(0,0,r,n),a.disable(a.SCISSOR_TEST),a.disable(a.BLEND),Xt(p.prog),p.uRes&&a.uniform2f(p.uRes,r,n),p.uData&&a.uniform4fv(p.uData,ou),p.uFlip&&a.uniform4fv(p.uFlip,lu);for(let b=0;b<4;b++)a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,A[b]),p.uTex[b]&&a.uniform1i(p.uTex[b],b);a.bindVertexArray(Ds),a.drawArrays(a.TRIANGLES,0,3),m&&(a.bindTexture(a.TEXTURE_2D,_.tex),a.generateMipmap(a.TEXTURE_2D));for(let b=0;b<4;b++)a.activeTexture(a.TEXTURE0+b),a.bindTexture(a.TEXTURE_2D,Ee);return a.activeTexture(a.TEXTURE0),a.bindVertexArray(null),Xt(null),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),rt=null,wt++,Ei(We+t),Wo(We+t),pt=!1,1})||0;let fu=null,Zo=null,el=null,tl=null,rl=null,ct=null;function kg(){if(fu===a&&Zo&&el&&tl&&rl)return!0;fu=null,Zo=null,el=null,tl=null,rl=null,ct=null;const e=`#version 300 es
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
}`,r=a.createShader(a.VERTEX_SHADER);if(a.shaderSource(r,e),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))return a.deleteShader(r),!1;const n=a.createShader(a.FRAGMENT_SHADER);if(a.shaderSource(n,t),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))return a.deleteShader(r),a.deleteShader(n),!1;const i=a.createProgram();return a.attachShader(i,r),a.attachShader(i,n),a.linkProgram(i),a.deleteShader(r),a.deleteShader(n),a.getProgramParameter(i,a.LINK_STATUS)?(Zo=i,ct={view:a.getUniformLocation(i,"u_view"),sel1:a.getUniformLocation(i,"u_sel1"),sel2:a.getUniformLocation(i,"u_sel2"),tint:a.getUniformLocation(i,"u_tint"),params:a.getUniformLocation(i,"u_params"),flip:a.getUniformLocation(i,"u_flip"),t0:a.getUniformLocation(i,"u_t0"),t1:a.getUniformLocation(i,"u_t1")},el=a.createVertexArray(),tl=a.createBuffer(),rl=a.createBuffer(),fu=a,!0):(a.deleteProgram(i),!1)}function ui(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,n,i,o,l,s,f,u)=>Se(0,()=>{if(re==="webgpu")return Re&&Re.backend&&Re.backend.meshDrawBatch(e,t,r,n,i,o,l,s,f,u)?1:0;if(!a||e<=0||t<=0||r<=0||o<0||s<0||u<0||o>0&&(!i||i.length<o*4)||s>0&&(!l||l.length<s)||u>0&&(!f||f.length<u*24))return 0;const d=We+e;for(let h=0;h<u;h++){const g=h*24,y=ui(f[g]),m=ui(f[g+1]),v=ui(f[g+2]),A=ui(f[g+3]),b=ui(f[g+4]),w=ui(f[g+5]),E=ui(f[g+6]);if(y===null||m===null||v===null||A===null||b===null||w===null||E===null||A===d||b===d||w<0||w>6||E<0||E>2||m<3||y<0||m>s-y||v<0||v>=o)return 0;const T=o-v;for(let M=0;M<m;M++){const k=l[y+M];if(k<0||k>=T)return 0}}if(!kg())return 0;let p=st.get(e);if(p&&p.isF16)return 0;let _=!1;if(!p||p.w!==t||p.h!==r){_=!0,p&&(p.fb&&a.deleteFramebuffer(p.fb),p.tex&&a.deleteTexture(p.tex));const h=a.createTexture();a.bindTexture(a.TEXTURE_2D,h),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);const g=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,g),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,h,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)return a.deleteFramebuffer(g),a.deleteTexture(h),a.bindFramebuffer(a.FRAMEBUFFER,null),0;p={tex:h,fb:g,w:t,h:r,isF16:!1,f16Oom:!1},st.set(e,p)}if(a.bindFramebuffer(a.FRAMEBUFFER,p.fb),a.viewport(0,0,t,r),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),(n||_)&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),u>0&&o>0&&s>0&&i&&l){a.enable(a.BLEND),Xt(Zo),a.bindVertexArray(el),a.bindBuffer(a.ARRAY_BUFFER,tl),a.bufferData(a.ARRAY_BUFFER,i.subarray(0,o*4),a.STREAM_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,rl),a.bufferData(a.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),a.STREAM_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),ct.t0&&a.uniform1i(ct.t0,0),ct.t1&&a.uniform1i(ct.t1,1);let h=-1,g=-1;for(let y=0;y<u;y++){const m=y*24,v=f[m]|0,A=f[m+1]|0,b=f[m+2]|0;if(A<3||v<0||v+A>s||b<0||b>=o)continue;const w=f[m+3]|0,E=f[m+4]|0;let T=f[m+5]|0;if((T<0||T>6)&&(T=0),T!==h&&(T===0?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)):T===1?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.DST_COLOR,a.ZERO,a.ZERO,a.ONE)):T===2?(a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)):(a.colorMask(T===3,T===4,T===5,T===6),a.blendEquationSeparate(a.MAX,a.MAX),a.blendFuncSeparate(a.ONE,a.ONE,a.ONE,a.ONE)),h=T),b!==g){const D=b*16;a.vertexAttribPointer(0,2,a.FLOAT,!1,16,D),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,D+8),g=b}ct.view&&a.uniform4f(ct.view,f[m+8],f[m+9],f[m+10],f[m+11]),ct.sel1&&a.uniform4f(ct.sel1,f[m+12],f[m+13],f[m+14],f[m+15]),ct.sel2&&a.uniform4f(ct.sel2,f[m+16],f[m+17],f[m+18],f[m+19]),ct.tint&&a.uniform4f(ct.tint,f[m+20],f[m+21],f[m+22],f[m+7]),ct.params&&a.uniform4f(ct.params,f[m+6],w>0?1:0,0,0),ct.flip&&a.uniform2f(ct.flip,w>We?1:0,E>We?1:0);const M=w>0?$i(w):null,k=E>0?$i(E):null;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,M&&M.tex?M.tex:Ee),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,k&&k.tex?k.tex:Ee),a.drawElements(a.TRIANGLES,A,a.UNSIGNED_INT,v*4)}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Ee),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Ee),a.bindVertexArray(null),a.bindBuffer(a.ARRAY_BUFFER,null),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,null),Xt(null)}return a.colorMask(!0,!0,!0,!0),a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),p.mipmaps&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,p.tex),a.generateMipmap(a.TEXTURE_2D),a.bindTexture(a.TEXTURE_2D,Ee)),rt=null,wt++,Ei(We+e),Wo(We+e),pt=!1,1})||0;const pr=512,Hc=16,ym=new Float64Array(pr);let Em=0;for(let e=0;e<pr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(pr-1)));ym[e]=t,Em+=t*t}const Sg=.5*Math.sqrt(pr*Em),Vc=new Float64Array(pr),Yc=new Float64Array(pr),Tm=new Float32Array(pr),uu=new Float64Array(Hc),Rm=new Int32Array(Hc),Am=new Int32Array(Hc);let un=0,nl=0,jc=8,du=0,pu=0,Kt=0,$c=null,dn=null,Qc=null,Fs=0,mu=0,hu=0,Qi=null;const Mm=16e3,al=16e3,km=new Int16Array(al);let il=0,Jc=0,Ji=0,ol=0,Ls=0,_u=!1,gu=0,xu=0,Sm=0,Dm=1,Fm=0,Lm=0,Pm=0,Cm=0,Um=1,Nm=0,Im=0,Bm=0,Om=0,Zc=0,vu=0,ef=0,bu=0,tf=0,wu=0,rf=0,yu=0,Ps=null,Cs=null,nf=null,Us=null;function Dg(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,i=Math.min(6400,r*.45);n>i*.5&&(n=i*.5);const o=(pr>>1)-1,l=i/n,s=r/pr;let f=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:f+1;p>o-d&&(p=o-d),p<1&&(p=1);const _=n*Math.pow(l,(u+1)/t);let h=Math.floor(_/s+.5);h<p&&(h=p),h>o-d&&(h=o-d),Rm[u]=p,Am[u]=h,f=h}}function Fg(e,t){const r=pr;for(let n=1,i=0;n<r;n++){let o=r>>1;for(;i&o;o>>=1)i^=o;if(i^=o,n<i){const l=e[n];e[n]=e[i],e[i]=l;const s=t[n];t[n]=t[i],t[i]=s}}for(let n=2;n<=r;n<<=1){const i=-2*Math.PI/n,o=Math.cos(i),l=Math.sin(i),s=n>>1;for(let f=0;f<r;f+=n){let u=1,d=0;for(let p=0;p<s;p++){const _=f+p,h=_+s,g=e[h]*u-t[h]*d,y=e[h]*d+t[h]*u;e[h]=e[_]-g,t[h]=t[_]-y,e[_]+=g,t[_]+=y;const m=u*o-d*l;d=u*l+d*o,u=m}}}}function Eu(){du=0,pu=0,uu.fill(0),mu=0,hu=0,il=0,Jc=0,Ji=0,ol=0,Ls=0,_u=!1,gu=0,xu=0,Zc=0,vu=0,ef=0,bu=0,tf=0,wu=0,rf=0,yu=0}function Gm(e,t,r){const n=2*Math.PI*t/e,i=Math.cos(n),l=Math.sin(n)/(2*r),s=1+l;return[(1-i)*.5/s,(1-i)/s,(1-i)*.5/s,-2*i/s,(1-l)/s]}function zm(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>Mm;if(n&&Sm!==r){const o=Math.min(6500,r*.45);[Dm,Fm,Lm,Pm,Cm]=Gm(r,o,.541196100146197),[Um,Nm,Im,Bm,Om]=Gm(r,o,1.3065629648763766),Sm=r}const i=Mm/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-gu+.995*xu;gu=l,xu=s;let f=s;if(n){const u=Dm*f+Fm*Zc+Lm*vu-Pm*ef-Cm*bu;vu=Zc,Zc=f,bu=ef,ef=u;const d=Um*u+Nm*tf+Im*wu-Bm*rf-Om*yu;wu=tf,tf=u,yu=rf,rf=d,f=d}for(_u||(Ls=f,_u=!0,ol=0),ol+=i;ol>=1;){ol-=1;let u=i>0?1-ol/i:1;u<0?u=0:u>1&&(u=1);let d=Ls+(f-Ls)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),Ji>=al&&(il=(il+1)%al,Ji=al-1),km[Jc]=p,Jc=(Jc+1)%al,Ji++}Ls=f}}function Tu(){if(Cs){try{Cs.port.onmessage=null,Cs.disconnect()}catch{}Cs=null}if(nf){try{URL.revokeObjectURL(nf)}catch{}nf=null}if(Ps){try{Ps.onaudioprocess=null,Ps.disconnect()}catch{}Ps=null}if(Us){try{Us.disconnect()}catch{}Us=null}if(Qi&&(Qi(),Qi=null),Fs&&(cancelAnimationFrame(Fs),Fs=0),$c){for(const e of $c.getTracks())try{e.stop()}catch{}$c=null}if(Qc=null,dn){const e=dn;dn=null;try{e.close().catch(()=>{})}catch{}}}function qm(){ve&&ve(i1,un,nl),x.requestFrame()}function Zi(e){un=e,e!==2&&Eu(),nl++,qm()}function Xm(e){if(H||e!==Kt||un!==2||!Qc)return;Qc.getFloatTimeDomainData(Tm);let t=0,r=0;for(let n=0;n<pr;n++){let i=Tm[n];Number.isFinite(i)?i>4?i=4:i<-4&&(i=-4):i=0;const o=i-mu+.995*hu;mu=i,hu=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),Vc[n]=o*ym[n],Yc[n]=0}du=Math.min(1,Math.max(0,Math.sqrt(t/pr))),pu=Math.min(1,Math.max(0,r)),Fg(Vc,Yc);for(let n=0;n<jc;n++){const i=Rm[n],o=Am[n];let l=0;for(let s=i;s<=o;s++)l+=Vc[s]*Vc[s]+Yc[s]*Yc[s];uu[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/Sg:0))}nl++,qm(),Fs=requestAnimationFrame(()=>Xm(e))}x.micStart=e=>{if(H)return 0;const t=Math.max(1,Math.min(Hc,e|0));Kt++;const r=Kt;Tu(),jc=t,Eu(),un=1,nl++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!H&&r===Kt&&Zi(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(H||r!==Kt)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(H||r!==Kt){for(const h of o.getTracks())try{h.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const h of o.getTracks())try{h.stop()}catch{}Zi(4);return}const s=new l,f=s.createMediaStreamSource(o),u=s.createAnalyser();u.fftSize=pr,u.smoothingTimeConstant=0,f.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const h=s.createScriptProcessor(2048,1,1),g=s.createGain();return g.gain.value=0,h.onaudioprocess=y=>{if(r!==Kt||un!==2)return;const m=y.inputBuffer;m&&m.numberOfChannels>0&&zm(m.getChannelData(0),s.sampleRate||48e3)},f.connect(h),h.connect(g),g.connect(s.destination),Ps=h,Us=g,!0}catch(h){return console.warn("invar: mic ScriptProcessor PCM capture failed",h),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const h='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',g=URL.createObjectURL(new Blob([h],{type:"application/javascript"}));nf=g,s.audioWorklet.addModule(g).then(()=>{if(r!==Kt||!dn)return;const y=new AudioWorkletNode(s,"invar-mic-pcm"),m=s.createGain();m.gain.value=0,y.port.onmessage=v=>{r!==Kt||un!==2||v.data&&v.data.length&&zm(v.data,s.sampleRate||48e3)},f.connect(y),y.connect(m),m.connect(s.destination),Cs=y,Us=m}).catch(()=>{r!==Kt||!dn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");$c=o,dn=s,Qc=u,Dg(s.sampleRate||48e3,jc);for(const h of o.getAudioTracks())h.addEventListener("ended",()=>{r===Kt&&(un===1||un===2)&&(Tu(),Zi(5))},{once:!0});const _=()=>{H||r!==Kt||un===2||!dn||dn.state!=="running"||(Qi&&(Qi(),Qi=null),Zi(2),Fs=requestAnimationFrame(()=>Xm(r)))};if(s.state==="running")_();else{const h=()=>{r!==Kt||!dn||typeof dn.resume=="function"&&dn.resume().then(()=>_()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const g=()=>h();window.addEventListener("pointerdown",g,{passive:!0}),window.addEventListener("keydown",g,{passive:!0}),Qi=()=>{window.removeEventListener("pointerdown",g),window.removeEventListener("keydown",g)}}h()}}).catch(o=>{if(H||r!==Kt)return;const l=o&&o.name?o.name:"";Zi(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{Kt++,Tu(),un=0,Eu(),nl++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(jc,Math.max(0,(t|0)-4));e[0]=un,e[1]=nl,e[2]=du,e[3]=pu;for(let n=0;n<r;n++)e[4+n]=uu[n];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||Ji<=0)return 0;const r=(t|0)>>1,n=Math.min(Ji,r);for(let i=0;i<n;i++){const o=km[il]&65535;il=(il+1)%al,e[i*2]=o&255,e[i*2+1]=o>>8&255}return Ji-=n,n*2};const Ru=Math.PI/180;let eo=0,ba=0,di=0,Au=0,Mu=0,ku=0,af=null,of=-1,Ns=0;function Su(){Au=0,Mu=0,ku=0}function Wm(){if(Ns){try{clearTimeout(Ns)}catch{}Ns=0}}function lf(){if(Wm(),af&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",af)}catch{}af=null,of=-1}function Km(){ve&&ve(o1,ba,di),x.requestFrame()}function sf(e){ba=e,e!==2&&Su(),di++,Km()}function Hm(e){const t=r=>{if(e!==eo)return;Wm();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,i=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(i)&&!Number.isFinite(o)){lf(),sf(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(of>=0&&l-of<15)return;of=l,Au=Number.isFinite(n)?n*Ru:0,Mu=Number.isFinite(i)?i*Ru:0;let s=Number.isFinite(o)?o:0;s=(s%360+360)%360,s>180&&(s-=360),ku=s*Ru,ba=2,di++,Km()};af=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(Ns=setTimeout(()=>{Ns=0,!(e!==eo||ba!==1)&&(lf(),sf(4))},1e3))}x.tiltStart=()=>{eo++;const e=eo;lf(),Su();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return ba=4,di++,0;if(ba=1,di++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===eo&&(n==="granted"?Hm(e):sf(3))}).catch(()=>{e===eo&&sf(3)})}catch{return ba=3,di++,0}return 1}return Hm(e),1},x.tiltStop=()=>{eo++,lf(),ba=0,Su(),di++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=ba,e[1]=di,e[2]=Au,e[3]=Mu,e[4]=ku,5);const Lg=512;let pi=0,Gr=0,wa=0,cf=0,mi=null,ff="[]",uf=0;const hi=new Map;let mr=[],Du=!1;function Pg(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function Is(){Du||(Du=!0,Promise.resolve().then(()=>{Du=!1,ve&&ve(l1,Gr,wa),x.requestFrame()}))}function Vm(){const e=[],t=mi&&mi.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Fu(){return JSON.stringify(Vm().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function Ym(){hi.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(hi.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),hi.clear(),mi)try{mi.onstatechange=null}catch{}mi=null,ff="[]",mr=[],cf=0}function Cg(e,t,r){if(t!==pi||Gr!==1||!hi.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const i=Pg(n[0]);if(i===0||i!==n.length)return;for(let s=1;s<i;s++)if(n[s]>=128)return;if(mr.length>=Lg*3){cf++,Is();return}const o=i*16777216+n[0]*65536+(i>1?n[1]:0)*256+(i>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();mr.push(e,o,l),Is()}x.midiStart=()=>{if(Gr===1)return 1;pi++;const e=pi;Ym();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return Gr=2,wa++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return Gr=3,wa++,0}return Gr=1,wa++,Promise.resolve(n).then(i=>{if(e===pi){mi=i;try{i.onstatechange=()=>{if(e!==pi||Gr!==1)return;const o=Fu();o!==ff&&(ff=o,wa++,Is())}}catch{}ff=Fu(),wa++,Is()}},i=>{e===pi&&(Gr=i&&i.name==="NotSupportedError"?2:3,wa++,Is())}),1},x.midiStop=()=>{pi++,Ym(),Gr=0,wa++},x.midiInputs=()=>Gr===1&&mi?Fu():"[]",x.midiOpen=e=>{if(Gr!==1||!mi)return 0;const t=Vm().find(o=>String(o.id)===String(e));if(!t)return 0;uf=uf>=2147483646?1:uf+1;const r=uf,n=pi,i=o=>Cg(r,n,o);try{t.addEventListener("midimessage",i);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return hi.set(r,{port:t,listener:i}),r},x.midiClose=e=>{const t=hi.get(e);if(!t)return;hi.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(hi.forEach(i=>{i.port===t.port&&(r=!0)}),!r)try{const i=t.port.close&&t.port.close();i&&i.catch&&i.catch(()=>{})}catch{}const n=[];for(let i=0;i<mr.length;i+=3)mr[i]!==e&&n.push(mr[i],mr[i+1],mr[i+2]);mr=n},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,mr.length/3);e[0]=Gr,e[1]=wa,e[2]=cf,e[3]=n,cf=0;for(let i=0;i<n*3;i++)e[4+i]=mr[i];return mr=mr.slice(n*3),4+n*3};function df(e){try{e()}catch(t){try{console.error(t)}catch{}}}function Ug(){const e=Qf;if(Qf=null,e&&df(e),jl.size>0){const t=Array.from(jl);jl.clear();for(const r of t)df(r.fn)}}function Lu(){return Ve.isLost()?!1:(Yl=typeof performance<"u"&&performance.now?performance.now():0,Di||(Di=!0,te===0&&(oc=!0,In=null,Ug())),!0)}let In=null;function ll(e,t=-1,r=0){if(!(!In||te!==0||Di))try{In(e,t,r)}catch{}}const Ng={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},Bs={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},Ig={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{In=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const i=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=i!==""&&i!==Bs.runtime,s=o!==""&&o!==Bs.start;let f=!1,u=!1,d=-1,p=-1,_=-1,h=0,g=t&&t.textContent||(l?i:Bs.runtime),y,m;r&&g&&r.setAttribute("aria-valuetext",g);const v=(b,w=-1,E=0)=>{if(f||u&&b!=="ready")return;const T=Ng[b];if(T===void 0||T<d)return;let M=Ig[b],k="";if(b==="shaders"&&w>=0&&E>0){if(E!==h)h=E,_=-1;else if(T===d&&w<_)return;const P=Math.min(w,E);_=Math.max(_,P),M=.65+P/E*.29,k=s?o:`Compiling shaders \xB7 ${P}/${E}`}else b!=="ready"&&(k=T<=3?l?i:Bs[b]:s?o:Bs[b]);const D=b!=="ready"&&M!=null;let S=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));S!==null&&(b!=="ready"&&S>=100&&(S=99),S<p&&(S=p),p=S),d=T,e&&(S===null?y!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),y=null,m=null):(S!==y||D!==m)&&(e.className=D?"run":"",e.style.width=S+"%",r?.setAttribute("aria-valuenow",""+S),y=S,m=D)),k&&k!==g&&(t&&(t.textContent=k),r?.setAttribute("aria-valuetext",k),g=k),b==="ready"&&(f=!0,In===v&&(In=null))},A=()=>{u=!0,In===v&&(In=null)};return x.setBootStage(v),{step:v,stop:A}},x.isShaderWaiting=()=>!H&&(Jt!==0||re==="pending"&&fc()||re==="webgpu"&&(!oc||lc>0)),x.setOnFirstPresented=e=>{oc?typeof e=="function"&&df(e):Qf=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(oc)return df(e),()=>{};const t={fn:e};return jl.add(t),()=>{jl.delete(t)}};function Pu(e=!1){return e&&!Fr?!1:ih(oi,()=>Bg(e))}function Bg(e){const t=oi,r=Oo,n=Go,i=zo;te===0&&Ce===void 0&&t>0&&bn===null&&(Ce=U1());let o=te===0&&Ce,l=!1;if(o){if(a.isContextLost())return qt(o),!1;if(!D0()||typeof requestAnimationFrame!="function")qt(o),o.fence?.draw&&(So(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(Do())return qt(o),Ot=et=!0,!1;if(o.fence){const E=o.fence.sync;if(S0(o.fence))E&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<Ec)return ls();o.overdue=!0,So(o.fence,!1)}o.fence.draw&&qt(o),o.fence.failed?(l=!0,o=Ce=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}nr=1,Uo=W0(),Io=(e||Bo)&&No===Aa,Bo=!1,No=Aa,(!o||!Ot||Jr!==Cn||ja!==fe)&&(Dr++,q0(t,Dr));const s=gp(t,fe,!!o);if(o&&a.isContextLost())return qt(o),!1;o?.turn&&!s.includes(o.turn.pend)&&qt(o);const f=te===0&&!Di&&In!==null;if(t>0&&s.length>0&&!l&&D0()&&!(a.isContextLost&&a.isContextLost())&&(te===0?typeof requestAnimationFrame=="function":!!(ae[te]&&!ae[te].closed&&typeof ae[te].win.requestAnimationFrame=="function"))){xp(s);const T=typeof performance<"u"&&performance.now?performance.now():0;let M=0,k;for(let D=0;D<s.length;D++){const S=s[D],P=o&&o.overdue&&!S.done&&S.fence?.sync;vp(S)?(M++,P&&!S.fence.failed&&(o.overdue=!1)):k=S}if(o){if(s.some(D=>D.fence?.failed))qt(o),o=Ce=null;else{if(k)return qt(o),o.fence=k.fence,o.started=T,f&&ll("shaders",-1,s.length),ls();if(I1(s,o))return ls()}if(a.isContextLost())return!1;if(o=Ce,o&&s.links)return ls()}else if(M<s.length){f&&ll("shaders",Sn()?M:-1,s.length),(!Bt||M>Si)&&(Bt=T||Number.MIN_VALUE,Si=M),te===0&&Do()&&(ea=!0);const D=Sn()?E1:Ec;if(!(Bt>0&&T>Bt&&T-Bt>=D))return ls()}else f&&Sn()&&ll("shaders",M,s.length);!o&&te===0&&Ce===null&&!l&&Bt>0&&!ea&&!Do()&&M===s.length&&yp()&&!s.some(D=>D.fence?.failed)&&T>Bt&&T-Bt>=T1&&(Ce=Ep())}as(),Bt=0,Si=0,ea=!1,s.links&&M0(s,!1),C1(s),f&&ll("draw"),nu(t,$.width/fe,$.height/fe,fe),$o=!0;let u=ar;ar=!1;const d=!Ct||et||sn||Ot;Ot=!1,d&&(u=!1);const p=u&&!pt&&!Bc();u&&!p&&(!pt||!_e||_e.w!==$.width||_e.h!==$.height||Bc())&&(u=!1,et=!0);const _=!d&&!et&&_a,h=At.length,g=_?[]:null;if(_){for(let E=0;E<lt;E++){const T=Ue[E];T.active&&T.settleLeft>0&&At.push([T.cx-T.hx-4,T.cy-T.hy-4,T.hx*2+8,T.hy*2+8])}for(const E of ee.slots)E.who!==0&&E.settleLeft>0&&At.push([E.cx-E.hx-2,E.cy-E.hy-2,E.hx*2+4,E.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,et=!0);const y=d||et,m=!!(_e&&_e.w===$.width&&_e.h===$.height&&!a.isContextLost()&&bn===null&&!ga&&it<0),v=!!(y&&o&&o.used&&!a.isContextLost()),A=v||y&&m||p;if((!y||A)&&ig(v),!_e||y&&!A)return Ct=!1,et=!1,At=[],pt=!1,Ge=null,pf(t),li=!1,mf(t,r,n,i,!1),$o=!1,sn=Wt,H0(!0,Dr),Cc(),Lu();const b=Jp(!y&&pt,g,h);Yi.clear(),As.clear(),jo.clear(),Er=$.width,Tr=$.height,Rn=fe,b&&Zp(b,t,t>0?fi:null,[Er,Tr,fe,r,n,i],jo,g);let w=!1;if(u&&pt&&b&&(og(),je&&lg(_e.fb,je.fb,b)&&(w=!0,Ge=je.fb)),w||(Ge=_e.fb),pf(t),li=!1,!b||u&&!w)mf(t,r,n,i,!1),sn=Wt;else if(b.length){let E=!1;for(const T of b){for(let M=0;M<4;M++)Z[M]=T[M];mf(t,r,n,i,!0),E=E||Wt}sn=E}if(w){const E=_e;_e=je,je=E}return $o=!1,Yi.clear(),As.clear(),jo.clear(),H0(!b||u&&!w,Dr),Cc(),pt=!sn,Ge=null,a.disable(a.SCISSOR_TEST),a.bindFramebuffer(a.READ_FRAMEBUFFER,_e.fb),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blitFramebuffer(0,0,_e.w,_e.h,0,0,_e.w,_e.h,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),Lu()}function Og(e,t,r,n,i){if(Bo=rh(),Wg())return Bo=!1,W0(),Cc(),P0(),"quiet";const o=t*L;if(c.length<o+L&&(c=new Float32Array(o*2+L)),typeof e.subarray=="function")c.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)c[l]=e[l];return bm(c,t),c.fill(0,o,o+L),c[o]=-16,c[o+1]=-16,c[o+2]=Gt+32,c[o+3]=Tt+32,c[o+8]=r,c[o+9]=n,c[o+10]=i,c[o+11]=1,c[o+16]=-1e9,c[o+17]=-1e9,c[o+18]=1e9,c[o+19]=1e9,Cn++,Mt=-1,oi=t,Oo=r,Go=n,zo=i,Fr=!0,Pu(!1)?(P0(),"presented"):"deferred"}function Cu(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const i=n.createImageData(t.w,t.h);i.data.set(t.px),n.putImageData(i,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function Gg(e){if(e){if(Ve.kind==="webgpu"&&typeof Ve.readCanvasRgbaAsync=="function"){const t=yt,r=te;Ve.readCanvasRgbaAsync().then(n=>{!n||yt!==t||H||r!==0&&(!ae[r]||ae[r].closed)||Cu(e,n)}).catch(()=>{});return}Cu(e,Ve.readCanvasRgba())}}function zg(){if(bn===null)return;const e=bn;bn=null,Gg(e)}const sl=new Map;let pn=new Float32Array(0),zr=0,ya=0;const jm=8,mn=new Float32Array(20*jm);function $m(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Qm(e,t,r){const n=e[t],i=e[t+1],o=e[t+2],l=e[t+3];let s=Math.min(n,n+o)-r,f=Math.min(i,i+l)-r,u=Math.max(n,n+o)+r,d=Math.max(i,i+l)+r;if(e[t+18]<e[t+16]||e[t+19]<e[t+17])return!0;for(const p of qg){const _=t+(p===60?24:44);if(p!==16&&!(e[_]>0||e[_+1]>0||e[_+2]>0||e[_+3]>0))continue;const h=t+p;if(s=Math.max(s,e[h]-2),f=Math.max(f,e[h+1]-2),u=Math.min(u,Math.max(e[h],e[h+2])+2),d=Math.min(d,Math.max(e[h+1],e[h+3])+2),u<s||d<f)return!0}return!1}const qg=[16,60,40];x.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*L||r.length<n){sl.delete(e);return}const i=new Float32Array(n*L),o=new Int32Array(n);i.set(t.length===i.length?t:t.subarray(0,i.length));let l=!1,s=!0,f=!0;for(let u=0;u<n;u++){const d=u*L,p=i[d+5];o[u]=r[u],p===13&&(l=!0);const _=$m(i,d);(_<0||!Number.isFinite(_))&&(s=!1);for(let h=0;s&&h<4;h++)(!Number.isFinite(i[d+h])||!Number.isFinite(i[d+16+h]))&&(s=!1);(Math.round(p)===8||_>=0&&Qm(i,d,_))&&(f=!1);for(let h=d;f&&h<d+L;h++)(Object.is(i[h],-0)||Number.isNaN(i[h]))&&(f=!1)}sl.set(e,{owner:te,a:i,masks:o,n,heads:l,allCullable:s,copy:f})};function Jm(e,t,r,n){for(let i=16;i<20;i++)(i<18?e[t+i]<r[n+i]:e[t+i]>r[n+i])&&(e[t+i]=r[n+i])}function Zm(e,t,r,n,i,o){const l=n?n[i]:0,s=n?n[i+1]:0,f=ya?-1:$m(e,t);if(f>=0&&o){const p=e[t],_=e[t+1],h=e[t+2],g=e[t+3];if(n[i+18]<n[i+16]||n[i+19]<n[i+17]||Math.max(p,p+h)+l+f<n[i+16]-2||Math.min(p,p+h)+l-f>n[i+18]+2||Math.max(_,_+g)+s+f<n[i+17]-2||Math.min(_,_+g)+s-f>n[i+19]+2)return}const u=zr*L,d=pn;if(d.set(e.subarray(t,t+L),u),n){d[u]+=l,d[u+1]+=s;for(let p=0;p<4;p++){const _=p&1?s:l;r&1<<p&&(d[u+16+p]+=_),r&16<<p&&(d[u+40+p]+=_),r&16384<<p&&(d[u+60+p]+=_)}if(d[u+5]===17)for(let p=32;p<40;p+=2)d[u+p]+=l,d[u+p+1]+=s;else r&256&&(d[u+33]+=l,d[u+34]+=s),r&512&&(d[u+52]+=s),r&1024&&(d[u+54]+=s),r&2048&&(d[u+56]+=l),r&4096&&(d[u+58]+=l);o&&Jm(d,u,n,i)}f>=0&&Qm(d,u,f)||(zr++,ya?ya--:Math.round(d[u+5])===8&&(ya=Math.max(0,Math.trunc(Math.fround(d[u+12]+.5)))))}function eh(e,t,r,n){const i=Math.min(r,Math.max(1,e[t+14]|0)),o=n<jm&&sl.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(o&&o.owner===te&&(o.heads||l>=0&&l<=o.n-i)){const u=!!(e[t+16]||e[t+17]||e[t+18]||e[t+19]);if(!n&&!ya&&e[t+11]>=1&&o.allCullable)return i;if(!o.heads&&o.copy&&!ya&&!u&&e[t]===0&&e[t+1]===0)return pn.set(l===0&&i===o.n?o.a:o.a.subarray(l*L,(l+i)*L),zr*L),zr+=i,i;for(let d=o.heads?0:l;d<o.n&&s<i;d++){const p=d*L;if(o.a[p+5]!==13){Zm(o.a,p,o.masks[d],e,t,u),s++;continue}const _=n*20;mn.set(o.a.subarray(p,p+20),_),mn[_]+=e[t],mn[_+1]+=e[t+1],mn[_+15]+=e[t+15],u&&(mn[_+16]||mn[_+17]||mn[_+18]||mn[_+19]?Jm(mn,_,e,t):mn.set(e.subarray(t+16,t+20),_+16)),s+=eh(mn,_,i-s,n+1)}}const f=Math.min(i-s,ya);return f&&(pn.fill(0,zr*L,(zr+f)*L),zr+=f,ya-=f),i}function Xg(e,t){const r=pn,n=1-t;let i=0;for(let o=e;o<zr;o++){const l=o*L,s=r[l+5];if(s===14){i++;continue}s===15&&(i=Math.max(0,i-1)),!i&&(r[l+11]*=n,s===0||s===16?r[l+15]*=n:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function th(e,t){let r=0;for(;r<t&&e[r*L+5]!==13;)r++;if(r>=t)return!1;pn.length<t*L&&(pn=new Float32Array(2*t*L)),zr=ya=0;for(let n=0;n<t;){const i=n*L;if(e[i+5]!==13)Zm(e,i,0,null,0,!1),n++;else{const o=zr;n+=eh(e,i,t-n,0),e[i+11]&&Xg(o,e[i+11])}}return!0}x.present=(e,t,r,n,i)=>{!(Ct&&Ve.canPresentQuiet?.())&&th(e,t)&&(e=pn,t=zr);const o=Ve.present(e,t,r,n,i);return o==="deferred"&&te===0&&(e0=!0),bn!==null&&o==="presented"&&zg(),o};function rh(){return Ct&&!et&&!ar&&At.length===0&&!sn&&!!_e&&pt&&_e.w===$.width&&_e.h===$.height}function nh(){return rh()&&!_a&&!_f()&&it<0&&!ga&&bn===null}function Wg(){return nh()?(Ct=!1,!0):!1}let Mt=-1;function pf(e){if(Mt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>sa&&(console.warn("invar: instances past "+sa*64+" not drawn: "+t),r=sa),!Vr||r>xo){let l=xo||16;for(;l<r;)l*=2;l>sa&&(l=r),Vr&&a.deleteTexture(Vr),Vr=Pp(Cd,l),xo=l}a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,Vr);const n=Math.min(t,r*64),i=n>>6,o=n&63;i>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,0,Cd,i,a.RGBA,a.FLOAT,c,0),o>0&&a.texSubImage2D(a.TEXTURE_2D,0,0,i,o*16,1,a.RGBA,a.FLOAT,c,i*64*L),a.activeTexture(a.TEXTURE0),Mt=e}function ah(e,t){let r=0,n=0,i=0;for(let o=e;o<t;){if(Math.round(c[o*L+5])===8){o+=1+Q0(o,t);continue}const l=c[o*L+20]|0;let s=o+1;if(l<0){for(;s<t&&(c[s*L+20]|0)===l;)s++;if(l!==i){i=l;const f=Ne&&!qc&&jo.get(o),u=f&&f.end===s?f.m:Hi(o,s,t);u&&(!Ne||!ru(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=s}(r>oa||n>la)&&(Vp(r,n),Un())}function mf(e,t,r,n,i,o=1,l=$.width,s=$.height,f=fe){cn.clear();const u=e*L;Wc=x.env("INVAR_STRIPS")!=="0",ks=x.env("INVAR_FAST_RECT")!=="0",Wt=!1,Ne=i;const d=Ge,p=Ne,_=Z[0],h=Z[1],g=Z[2],y=Z[3];Er=l,Tr=s,Rn=f,a.bindFramebuffer(a.FRAMEBUFFER,Ge),a.viewport(0,0,l,s),i?(a.enable(a.SCISSOR_TEST),a.scissor(Z[0],Z[1],Z[2],Z[3])):a.disable(a.SCISSOR_TEST);let m=0;if(e&&o===1&&ks&&l<=4096&&s<=4096&&Number.isInteger(f)&&f>=1&&f<=4&&c[0]===0&&c[1]===0&&c[2]*f===l&&c[3]*f===s&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&iu(0,l/f,s/f,c[8],c[9],c[10]))for(a.clearColor(c[8],c[9],c[10],1),m=1;m<e&&Ss(m);){const U=m*L;if(c[U+8]!==c[8]||c[U+9]!==c[9]||c[U+10]!==c[10]||c[U+11]!==1)break;m++}else a.clearColor(t,r,n,o);if(a.clear(a.COLOR_BUFFER_BIT),e===0){i&&(a.disable(a.SCISSOR_TEST),Ne=!1);return}const v=gp(e,f),A=Oi(16,qa,v),b=Oi(1,Vf,v);Qe=null,xt.fill(0),Ze.fill(0),ms.fill(0),hs=0,_s=0,Lr=0,X0(),a.bindVertexArray(Qn),Mt!==e&&pf(e),Un();let w=e;for(;w>0&&Math.round(c[(w-1)*L+5])===12;)w--;$o||nu(e,l/f,s/f,f);const E=e>0?fi:null,T=new Map;zc.clear();let M=0,k=!1,D=!1,S=-1;if(!m&&o>=1&&f>0){const U=l/f,B=s/f;for(;m<w&&iu(m,U,B,t,r,n);)m++}const P=[];let Q=0;const W=Lo,X=2/(f>0?f:1),N=i?[Z[0]/f-X,(s-(Z[1]+Z[3]))/f-X,(Z[0]+Z[2])/f+X,(s-Z[1])/f+X]:null;let q=null;for(;m<e;){const U=c[m*L+20]|0,B=Math.round(c[m*L+5]);if(B===12){m++;continue}if(J0(B)&&(M=0),B===14){if(P.length>=Dc){Q++,m++;continue}const O=m*L,z=Math.abs(c[O+7]),j=z<=0&&c[O+6]>.5,[J,pe,de,he]=Gc(c,O,z,f,l,s),ue=de-J,Ie=he-pe,tt=s-(pe+Ie);if(ue<=0||Ie<=0||!j&&z<=0){P.push({px0:J,py0:pe,pb0:tt,w:ue,h:Ie,sigma:j?-1:z,active:!1}),m++;continue}if(i&&P.length===0&&(de+2<=Z[0]||J>=Z[0]+Z[2]+2||tt+Ie+2<=Z[1]||tt>=Z[1]+Z[3]+2)){const jt=Dp(m,e,!0);if(jt>=0){!j&&(!Ae||ue>an||Ie>on)&&(a.activeTexture(a.TEXTURE2),Fc(ue,Ie),Un()),m=jt+1;continue}}const we=P.length,Yt={px0:J,py0:pe,pb0:tt,w:ue,h:Ie,sigma:j?-1:z,active:!0};if(!we&&!j&&z>0&&Number.isFinite(z)&&ue>0&&Ie>0){const jt=Dp(m,e);if(Yt.bits=Fp(m,jt),Yt.bits&&G1(Yt,l,s,f)){Yt.cachedLevel=Mr.k,P.push(Yt),m=jt;continue}}const fo=we===0&&!j&&J===0&&tt===0&&O1(m,e);let wn=we===0&&!j&&J===0&&tt>0&&!!Yt.bits&&!ai&&!ri&&!ni&&!Gi&&!zi&&c[O+5]===14;if(wn){const jt=m+1+Yt.bits.length/L;wn=c[jt*L+5]===15;for(let sr=m+1;wn&&sr<jt;sr++){const bt=sr*L;wn=c[bt+5]===0&&c[bt+6]===0&&c[bt+21]===0&&c[bt+22]===0&&!(E&&E[sr])&&c[bt+53]===0&&c[bt+55]===0&&c[bt+57]===0&&c[bt+59]===0}}const Wr=fo||wn;if(Wr?Fc(ue,Ie):q1(we,l,s),we===0&&m+1<e&&c[O+5]===14&&c[O+L+5]===15&&c[O+7]>0&&Number.isFinite(z)&&Sp(O)&&Sp(O+L)){Fc(ue,Ie),Un(),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Ee),m+=2;continue}!D&&S>=0&&(ah(S,e),D=!0),Yt.direct=Wr,P.push(Yt),Wr&&(Mr=null),Ge=Wr?Ae[0].fb:rr[we],Ne=!0,Z[0]=J,Z[1]=tt,Z[2]=ue,Z[3]=Ie,a.bindFramebuffer(a.FRAMEBUFFER,Ge),a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),Un(),m++;continue}if(B===15){if(Q>0){Q--,m++;continue}if(P.length===0){m++;continue}const O=P.pop();if(!O.active){m++;continue}const z=P.length,j=O.sigma<0;let J=O.cachedLevel??0;if(!j&&O.cachedLevel===void 0){Mr=null,O.direct||Fc(O.w,O.h);const de=ko(O.sigma*f,3,!1);J=de.k;const he=de.sg,ue=[O.w,0,0,0],Ie=[O.h,0,0,0];for(let we=1;we<=3;we++)ue[we]=ue[we-1]+1>>1,Ie[we]=Ie[we-1]+1>>1;a.disable(a.BLEND),a.disable(a.SCISSOR_TEST),O.direct||(a.bindFramebuffer(a.FRAMEBUFFER,Ae[0].fb),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.bindFramebuffer(a.READ_FRAMEBUFFER,rr[z]),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ae[0].fb),a.blitFramebuffer(O.px0,O.pb0,O.px0+O.w,O.pb0+O.h,0,0,O.w,O.h,a.COLOR_BUFFER_BIT,a.NEAREST));let tt=!0;for(let we=1;we<=J&&tt;we++)tt=Be(Ae[we-1],ue[we-1],Ie[we-1],Ae[we],ue[we],Ie[we],1,0,0,0,!0);if(tt&&he>.3){const we=z1(J);tt=Be(Ae[J],ue[J],Ie[J],we,ue[J],Ie[J],2,he,1,0,!0)&&Be(we,ue[J],Ie[J],Ae[J],ue[J],Ie[J],2,he,0,1,!0)}tt?O.bits&&Ae[J]?.t&&!Uc()&&(Mr={...O,tw:l,th:s,sc:f,blPyW:an,blPyH:on,k:J,bits:O.bits.slice()}):J=0}let pe=P.length-1;for(;pe>=0&&!P[pe].active;)pe--;if(pe>=0){const de=P[pe];Ge=rr[pe],Ne=!0,Z[0]=de.px0,Z[1]=de.pb0,Z[2]=de.w,Z[3]=de.h}else Ge=d,Ne=p,Z[0]=_,Z[1]=h,Z[2]=g,Z[3]=y;if(Un(),Xe.set(c.subarray(m*L,(m+1)*L)),Xe[0]=O.px0/f,Xe[1]=O.py0/f,Xe[2]=O.w/f,Xe[3]=O.h/f,Xe[4]=0,Xe[5]=4,Xe[6]=0,Xe[7]=0,Xe[8]=1,Xe[9]=1,Xe[10]=1,j)Xe[12]=O.px0/l,Xe[13]=(O.pb0+O.h)/s,Xe[14]=O.w/l,Xe[15]=-O.h/s;else{const de=1<<J,he=Ae[J].w,ue=Ae[J].h;Xe[12]=0,Xe[13]=O.h/(de*ue),Xe[14]=O.w/(de*he),Xe[15]=-O.h/(de*ue)}Xe[20]=Xe[21]=Xe[22]=Xe[23]=0,Xe.fill(0,32,40),Fo(4),C0(1),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,j?Ar[z]:Ae[J].t),Np(Xe),a.drawArraysInstanced(a.TRIANGLES,0,6,1),a.bindTexture(a.TEXTURE_2D,Vr||Ee),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Ee),m++;continue}if(B===8){let O=Math.round(c[m*L+12]);O<0&&(O=0),m+1+O>e&&(O=e-m-1);const z=m*L;if(O<=0||c[z+11]<=.001||c[z+2]<=0||c[z+3]<=0){m+=1+O;continue}li=!0;const j=An(),J=Math.max(c[z+7],0),pe=Math.max(c[z+14],0),de=J*3+pe+4;let he=c[z],ue=c[z+1],Ie=c[z]+c[z+2],tt=c[z+1]+c[z+3],we=1e9,Yt=1e9,fo=-1e9,wn=-1e9,Wr=!1,jt=!1;for(let Ye=m+1;Ye<m+1+O;Ye++){const xe=Ye*L,mo=Math.round(c[xe+5]);if(mo===12||c[xe+2]<=0||c[xe+3]<=0)continue;mo!==17&&c[xe+32]!==0&&(Wr=!0);const Ga=mo===0&&c[xe+23]<-.5&&c[xe+21]===0&&c[xe+22]===0,ki=mo===2?Math.abs(c[xe+7])*3+(c[xe+20]<=-2.5?14:2):Ga?c[xe+23]<=-2.5?14:9:1,ho=c[xe]-ki,Je=c[xe+1]-ki,Wf=c[xe]+c[xe+2]+ki,Kf=c[xe+1]+c[xe+3]+ki;ho<he&&(he=ho),Je<ue&&(ue=Je),Wf>Ie&&(Ie=Wf),Kf>tt&&(tt=Kf),ho<we&&(we=ho),Je<Yt&&(Yt=Je),Wf>fo&&(fo=Wf),Kf>wn&&(wn=Kf),jt=!0}if(!jt){m+=1+O;continue}let sr=c[z]-de,bt=c[z+1]-de,Mi=c[z]+c[z+2]+de,Yn=c[z+1]+c[z+3]+de;if(!Wr&&c[z+32]===0){const Ye=J*3+2;if(sr=Math.max(sr,we-Ye),bt=Math.max(bt,Yt-Ye),Mi=Math.min(Mi,fo+Ye),Yn=Math.min(Yn,wn+Ye),Mi<=sr||Yn<=bt){m+=1+O;continue}}else sr=he-de,bt=ue-de,Mi=Ie+de,Yn=tt+de;const Ia=Math.floor(sr*j)/j,kd=Math.floor(bt*j)/j,Ba=Math.min(Math.max(1,Math.ceil((Mi-Ia)*j)),Math.max(Zr(),2048)),yn=Math.min(Math.max(1,Math.ceil((Yn-kd)*j)),Math.max(en(),2048));if(N&&!P.length&&!Vi(q||(q=Oc(Yo(e))),m,N)){for(let Ye=m+1;Ye<=m+O;Ye++){const xe=c[Ye*L+20]|0;xe>0&&xe<=qr&&!Ke.get(xe)?.tex&&(Wt=!0)}(!ot||Ba>rn||yn>nn)&&(a.activeTexture(a.TEXTURE2),Yp(Ba,yn),Un()),m+=1+O;continue}Yp(Ba,yn);const Vv=Qe;a.bindFramebuffer(a.FRAMEBUFFER,ot[0].fb),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Ee),a.viewport(0,0,Ba,yn),a.enable(a.SCISSOR_TEST),a.scissor(0,0,Ba,yn),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.disable(a.SCISSOR_TEST),a.enable(a.BLEND),Gi=Ia,zi=kd,ri=Ba/j,ni=yn/j,ai=yn,wt++;let Oa=m+1,I_=m+1+O;for(;Oa<I_;){const Ye=c[Oa*L+20]|0,xe=Math.round(c[Oa*L+5]);if(xe===5||xe===6||xe===8||xe===9||xe===12||xe===14||xe===15||Ye<0){Oa++;continue}const mo=Ii(xe);let Ga=Oa+1;for(;Ga<I_&&(c[Ga*L+20]|0)===Ye;){const Je=Math.round(c[Ga*L+5]);if(Je===5||Je===6||Je===8||Je===9||Je===12||Je===14||Je===15||(mo?Je!==xe:Ii(Je)))break;Ga++}let ki=Ee,ho=1;if(Ye>qr){const Je=$i(Ye);if(!Je||!Je.tex){Oa=Ga;continue}ki=Je.tex}else if(Ye>0){const Je=Ke.get(Ye);Je&&Je.tex?(ki=Je.tex,ho=Je.mips||1):Wt=!0}a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,ki),Fo(mo?xe:vr),C0(ho),va(Oa,Ga-Oa),Oa=Ga}const uo=[Ba,Ba+1>>1,(Ba+1>>1)+1>>1],po=[yn,yn+1>>1,(yn+1>>1)+1>>1],B_=J*j;let{k:ht,sg:Sd}=ko(B_,2,!0);if(B_>.25){a.disable(a.BLEND),bs();let Ye=!0;for(let xe=1;xe<=ht&&Ye;xe++)Ye=Be(ot[xe-1],uo[xe-1],po[xe-1],ot[xe],uo[xe],po[xe],1,0,0,0);Ye&&Sd>.3&&(Ye=Be(ot[ht],uo[ht],po[ht],ot[3],uo[ht],po[ht],2,Sd,1,0)&&Be(ot[3],uo[ht],po[ht],ot[ht],uo[ht],po[ht],2,Sd,0,1)),Ye||(ht=0)}else ht=0;Gi=0,zi=0,ri=0,ni=0,ai=0,Qe=ot[ht].t;const zf=ot[ht].w,qf=ot[ht].h,Xf=1<<ht;xt[0]=j/Xf/zf,xt[1]=-j/Xf/qf,xt[2]=-(Ia*j)/Xf/zf,xt[3]=(yn+kd*j)/Xf/qf,Ze[0]=.5/zf,Ze[1]=.5/qf,Ze[2]=(uo[ht]-.5)/zf,Ze[3]=(po[ht]-.5)/qf,Un(),Fo(8),va(m,1),Qe=Vv,a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||Ee),m+=1+O;continue}const Y=B===9,V=U>=0&&B!==6&&Ii(B),ne=U===0&&B===0&&Ss(m)&&up(),me=U===0&&!ne,se=me?A0(B,m*L):B;let ce=se;me&&(se===16||se===1)&&os(m*L,f)&&(ce=se===16?A:b);const De=E&&U>=0?E[m]:0;let R=m+1;for(;R<e&&(c[R*L+20]|0)===U;){const O=Math.round(c[R*L+5]);if(O===8||O===14||O===15||O===9!==Y||(U<0||V?O!==B:!Y&&Ii(O))||U===0&&B===0&&Ss(R)!==ne||me&&(B===0||B===11)&&A0(B,R*L)!==se||U>=0&&(E?E[R]:0)!==De)break;ce!==se&&!os(R*L,f)&&(ce=se),R++}if(U<0){const O=U!==M;li=!0,S<0&&(S=m);const z=O&&i&&!P.length&&jo.get(m);if(z&&z.end===R&&!Rs.has(U)&&ru(z.m,2)){M=U,k=!1,m=R;continue}if(D||(D=!0,ah(S,e)),U!==M&&(k=gg(m,R,e,w,t,r,n,W,E),M=U,k&&P.length===0&&Xc>=0&&Rs.has(U)&&(zc.add(Xc),T.set(U,{bt:Qe,map:Float32Array.from(xt),uvc:Float32Array.from(Ze)}))),k){P.length===0&&Wp(m,R,ms,Dr,O);const j=B===6&&c[m*L+23]>0;if(B===6&&!j){let J=m;for(;J<R;){const pe=yc(J*L);let de=J+1;for(;de<R&&yc(de*L)===pe;)de++;Fo(Oi(pe,_o[pe],v)),va(J,de-J),J=de}}else{const J=B===6?6:Ii(B)?B:vr;Fo(J),va(m,j?1:R-m)}}m=R;continue}const F=R;if(ne){for(;m<R&&c[m*L+11]===0;)m++;if(m===R)continue;for(;c[(R-1)*L+11]===0;)R--}if(Ne&&N&&P.length===0&&!Y&&B!==17&&(U===0||U>qr||Ke.get(U)?.tex)){const O=q||(q=Oc(Yo(e)));let z=!1;for(let j=m;j<R;j++)if(Vi(O,j,N)){z=!0;break}if(!z){m=F;continue}}let K=!1,G=null,oe=null,le=null;if(De<0){const O=T.get(De);O&&(G=Qe,oe=Float32Array.from(xt),le=Float32Array.from(Ze),Qe=O.bt,xt.set(O.map),Ze.set(O.uvc),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||Ee),wt++,K=!0)}const ge=()=>{K&&(Qe=G,xt.set(oe),Ze.set(le),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,Qe||Ee),wt++)};ne?(rt=jn,Xt(jn),a.uniform2f(Xl,l/f,s/f),a.uniform1f(Wl,f),a.uniform1f(Kl,s-kc()),a.uniform1i(Hl,Ap())):(me&&V&&(ce=Oi(ce,_o[ce],v)),Fo(V?ce:vr));const mt=Y?null:$i(U),Hn=te===0||U>hf&&U<=We,Vn=!mt||!mt.tex?null:Hn?mt.tex:Bv(ae[te],U,mt);if(!Y&&U>qr&&!Vn){U>We&&(Wt=!0),ge(),m=F;continue}!Y&&U>0&&U<=qr&&!Vn&&(Wt=!0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Vn||Ee),ne||C0(Vn&&U>0&&U<=qr&&mt&&mt.mips?mt.mips:1),Y?(a.enable(a.BLEND),a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),va(m,R-m),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA)):U===0?Eg(m,R,e):va(m,R-m),ge(),m=F}zc.clear(),P.length>0&&(Ge=d,Ne=p,Z[0]=_,Z[1]=h,Z[2]=g,Z[3]=y,a.bindFramebuffer(a.FRAMEBUFFER,Ge)),(i||P.length>0)&&a.disable(a.SCISSOR_TEST),Ne=!1}const be=new Map,hf=8388608,to=e=>e.kind===1||e.kind===6;function cl(e){e.inPicture&&!H&&Se(e.wid,()=>{Mt=Jr=-1,et=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Zs(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function Os(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!H&&!e.doc.hidden&&Se(e.wid,()=>K0(e.wid)))}function _f(){for(const e of be.values())if(e.wid===te&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function Kg(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const i=at();if((i?e.wgpuView:e.tex&&e.context===a&&e.glGen===wr)&&!e.videoDirty)return e.videoValid;try{if(i){if(!R_(e,t))return!1}else{if(!a||a.isContextLost()||r>sa||n>sa||(a.activeTexture(a.TEXTURE1),(!e.tex||e.context!==a||e.glGen!==wr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=a,e.glGen=wr,e.tex=yd(),!e.tex)))return!1;a.bindTexture(a.TEXTURE_2D,e.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t)}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Aa++,!0}function ih(e,t){if(!be.size)return t();Er=$.width,Tr=$.height,Rn=fe;const r=Yo(e),n=[],i=c;for(const o of be.values())to(o)&&o.wid===te&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],s=l*L,f=be.get(i[s+20]-hf);if(!f||!to(f)||f.wid!==te||f.clip.style.display==="none")continue;const u=Math.max(0,i[s],i[s+16]),d=Math.max(0,i[s+1],i[s+17]),p=Math.min(Er/fe,i[s]+i[s+2],i[s+18]),_=Math.min(Tr/fe,i[s+1]+i[s+3],i[s+19]);if(!(p<=u||_<=d))for(const[h,g]of r.tidAt){if(g[0]<=l||r.kind[g[0]]!==5&&r.kind[g[0]]!==6)continue;const y=am(r,h,e,fe,null);if(!y||p<=y[0]||u>=y[2]||_<=y[1]||d>=y[3])continue;const m=f.videoRect,v=!!f.inPicture;f.sampled=!0,f.videoRect=[u,d,p-u,_-d],f.inPicture=f.videoValid=Kg(f),v!==f.inPicture&&(Mt=Jr=-1,f.inPicture||Aa++),Ct&&!et&&(v!==f.inPicture||f.inPicture&&f.videoDirty)&&(At.push(f.videoRect),m&&ar&&At.push(m)),f.videoDirty=f.doc.hidden,f.inPicture&&n.push(l);break}}for(const o of be.values())if(!(o.wid!==te||!o.videoRect||o.sampled)){if(o.inPicture&&(Mt=Jr=-1,Aa++),o.inPicture&&Ct&&!et){const[l,s,f,u]=o.videoRect;At.push(o.videoRect),ar&&At.push([l+si/fe,s+ci/fe,f,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=i[o*L+5]=4;try{return t()}finally{for(const o of n)i[o*L+5]=9,r.f32===i&&(r.kind[o]=9)}}function oh(e,t,r){t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null;const n=(o,l)=>{if(t.frameRequest=null,t.frameRaf=null,H||!be.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,Os(t)),kt(e),!H&&!r.paused&&!r.ended&&be.has(e)?i():t.frameGoing=!1},i=()=>{if(H){t.frameGoing=!1;return}r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback(n):t.frameRaf=requestAnimationFrame(n)};r.addEventListener("playing",()=>{!H&&!t.frameGoing&&(t.frameGoing=!0,i())})}function lh(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=null,e.frameGoing=!1}const Hg=-5,Gs=-6;function sh(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function Vg(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?Hg:Gs}const zs=(e,t,r)=>!H&&be.get(e)===t&&t.camGen===r;function gf(e){const t=e.stream;e.stream=null,sh(t),lh(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,cl(e)}function ch(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&Se(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function qs(e,t,r){gf(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Ta(e,t,-1),kt(e)}function fh(e,t){const r=++t.camGen;gf(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,ch(t),kt(e);const n=ra.navigator||(typeof navigator<"u"?navigator:null),i=n?n.mediaDevices:null;if(ra.isSecureContext===!1||!i||typeof i.getUserMedia!="function"){qs(e,t,Gs);return}const o=l=>{try{return Promise.resolve(i.getUserMedia(l))}catch(s){return Promise.reject(s)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(zs(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!zs(e,t,r)){sh(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{zs(e,t,r)&&t.stream===l&&qs(e,t,Gs)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,ch(t),t.el.srcObject=l;const f=()=>{zs(e,t,r)&&t.stream===l&&qs(e,t,Gs)};let u;try{u=t.el.play?.()}catch{f();return}u&&typeof u.catch=="function"&&u.catch(f),kt(e)},l=>{zs(e,t,r)&&qs(e,t,Vg(l))})}let uh=0,Yg=0,Bn=null;function Uu(){if(!Bn){Bn=Le.createElement("div"),Bn.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Le.body.insertBefore(Bn,Le.body.firstChild);const e=$||Le.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Bn}const jg=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),$g=`<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};Object.defineProperty(window,'mbuiHost',{configurable:true,get:function(){return window.invarHost},set:function(v){window.invarHost=v}});addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>`,Nu=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},dh=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of be.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Nu(t),x.requestFrame())};window.addEventListener("message",dh);const xf=e=>`${x.siteName||"mbui"}-preview-${e}`,Qg=e=>e.startsWith(xf("")),Iu=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},vf=(e,t)=>{e.bridged!==!1&&Iu(e,{said:JSON.stringify(t)})},Jg=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},Zg=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),ex=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Iu(e,{gone:t.id})):t.type==="socket"?vf(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?vf(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?vf(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&vf(e,{p:"sendBinary",sid:t.sid,b64:Jg(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Iu(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},ro=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},bf=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:xf("nav"),action:t,path:r},e.origin)},ph=e=>{if(!(typeof e.data?.type!="string"||!Qg(e.data.type)))for(const t of be.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(xf("").length);if(r==="ready"&&!t.port){const{port1:n,port2:i}=new MessageChannel;t.port=n,n.onmessage=o=>ex(t,o.data),e.source.postMessage({type:xf("port"),streams:!0},t.origin,[i])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",ph);let Ea=null,hn=[];const tx=e=>e.kind===3&&e.seen&&e.touch!=="through",Bu=()=>{if(!$||!Dl)return;const e=[...be.values()].filter(r=>(r.wid||0)===te&&tx(r));$.style.pointerEvents=e.length?"none":"",e.length&&!Ea&&(Ea=Le.createElement("div"),Ea.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Le.body.insertBefore(Ea,Uu()),Dl(Ea));const t=e.flatMap(r=>r.covers);for(;hn.length>t.length;)hn.pop().remove();t.forEach(([r,n,i,o],l)=>{hn[l]||(hn[l]=Le.createElement("div"),hn[l].style.cssText="position:fixed;z-index:2;touch-action:none",Le.body.appendChild(hn[l]),Dl(hn[l])),Object.assign(hn[l].style,{left:r+"px",top:n+"px",width:i-r+"px",height:o-n+"px"})})},wf=e=>{(e===0||yi(e))&&Se(e,Bu)};x.viewSiteNext=e=>{const t=be.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=be.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},x.viewSiteHead=(e,t,r,n)=>{const i=be.get(e);!i||i.kind!==3||ro(i,{id:t,head:{status:r,headers:JSON.parse(n)}})},x.viewSiteChunk=(e,t,r)=>{const n=be.get(e);if(!n||n.kind!==3)return;const i=new Uint8Array(r);ro(n,{id:t,chunk:i},[i.buffer])},x.viewSiteEnd=(e,t,r)=>{const n=be.get(e);!n||n.kind!==3||ro(n,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=be.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=be.get(e);r&&r.kind===3&&bf(r,"go",t)},x.viewTell=(e,t,r)=>{const n=be.get(e);if(n&&t===5){n.clip.style.zIndex=String(++uh);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",wf(n.wid||0);else if(t===4){const i=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<i.length;o+=4)n.covers.push(i.slice(o,o+4));wf(n.wid||0)}else if(t===7){const[i,o,l,s,f]=JSON.parse(r);if(o==="open")ro(n,{type:"socket-open",sid:i,protocol:l});else if(o==="text")ro(n,{type:"socket-message",sid:i,text:l});else if(o==="binary"){const u=Zg(l);ro(n,{type:"socket-message",sid:i,binary:u},[u.buffer])}else o==="close"&&ro(n,{type:"socket-close",sid:i,code:l,reason:s,failed:f})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),Nu(n))};const Ta=(e,t,r)=>{t.ready||!be.has(e)||(t.ready=!0,Pe(Hd,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==6&&!(e===3&&x.siteFrame)||e===6&&t!=="front"&&t!=="back")return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),f=t.slice(s+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(f)?null:JSON.parse(f)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(p=>p==="media_ask"||p==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,s),!d||/[\r\u0000]/.test(t))return 0}const n=++Yg,i=s=>(Le||document).createElement(s),o=i("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===6?"#000":"#fff");const l={kind:e,clip:o,wid:te,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(jg(l),e===1){const s=i("video");s.playsInline=!0;for(const f of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(f,()=>Os(l));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=s.duration*1e3,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,kt(n)}),s.addEventListener("loadeddata",()=>{l.info[6]=1,Ta(n,l,1),kt(n)}),s.addEventListener("error",()=>{l.state<0||(l.state=s.error?.code===4||s.error?.code===3?-4:-1,Ta(n,l,-1),kt(n))});for(const f of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(f,()=>kt(n));s.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const f=l.pendingSeek;l.pendingSeek=null;const u=Math.max(0,f.ms/1e3);f.near&&typeof s.fastSeek=="function"?s.fastSeek(u):s.currentTime=u}kt(n)}),oh(n,l,s),l.el=s,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=f=>{const u={id:++l.nextRead,offset:f,length:4194304};l.reads.push(u),l.waiting.set(u.id,u),l.ready||Pe(Hd,n,0),x.requestFrame()},l.ask(0)}else if(e===6){const s=i("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const d of["loadeddata","emptied","resize"])s.addEventListener(d,()=>Os(l));l.id=n,s.addEventListener("error",()=>{l.stream&&be.get(n)===l&&qs(n,l,Gs)});const f=()=>{!l.stream||!s.videoWidth||!s.videoHeight||(l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,kt(n))};s.addEventListener("loadedmetadata",f),s.addEventListener("resize",f);const u=()=>{!l.stream||s.error||l.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(l.state=1,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,l.info[6]=1,Ta(n,l,1),kt(n))};s.addEventListener("loadeddata",u),s.addEventListener("playing",u),oh(n,l,s),l.el=s,l.front=t==="front",l.mirrored=l.front,l.camGen=0,l.stream=null}else if(e===3){const s=i("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const f=new URL(x.siteFrame,location.href);l.origin=f.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},f.searchParams.set("n",l.nonce),f.searchParams.set("path",t),s.src=f.href,s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ta(n,l,1),kt(n)}),s.addEventListener("error",()=>{l.state=-1,Ta(n,l,-1),kt(n)}),l.el=s}else{const s=i("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ta(n,l,1),l.there=!0,Nu(l),kt(n)}),s.addEventListener("error",()=>{l.state=-1,Ta(n,l,-1),kt(n)}),l.said=[],l.scripts=[],l.there=!1,s.srcdoc=$g+t,l.info[5]=new TextEncoder().encode(t).length,l.el=s}return o.appendChild(l.el),o.style.zIndex=String(++uh),l.layer=Uu(),l.doc=Le,l.layer.appendChild(o),be.set(n,l),e===6&&fh(n,l),n},x.viewPlace=(e,t,r,n,i,o,l,s,f,u,d=0,p=0,_=0,h=0)=>{const g=be.get(e);if(!g)return;const y=Uu();if(g.layer!==y){const T=g.wid||0;if(to(g)&&cl(g),g.wid=te,g.layer=y,g.doc!==Le)if(g.doc=Le,g.kind===3){g.port&&(g.port.close(),g.port=null);try{const M=new URL(g.el.src,location.href);M.searchParams.set("path",g.at&&g.at.path||"/"),g.el.src=M.href}catch{}}else g.kind===2&&(g.there=!1);y.appendChild(g.clip),T!==te&&wf(T)}to(g)&&!u&&g.inPicture&&Os(g),Object.assign(g.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,s-o)+"px",height:Math.max(0,f-l)+"px",display:u?"block":"none"});const m=Math.max(0,Math.min(n,i)/2),v=1.5/(fe||1),A=T=>{const M=Math.min(Math.abs(T),m);if(!(M>0))return 0;const k=T<0?0:Math.min(Math.max((m-M)/(.25*M),0),1),D=2+.8284271247461903*k,S=Math.min(M*(1+.25*k),m),P=(Math.SQRT2*S*(1-2**(-1/D))*.995-v)/(Math.SQRT2-1);return Math.max(0,Math.min(P,M*(1-1.5*Math.sqrt(v/M))))},b=[d,p,_,h].map(A),w=b.some(T=>T>0);g.kind===6&&g.mirrored&&b.splice(0,4,b[1],b[0],b[3],b[2]);const E=g.scale||1;if(Object.assign(g.el.style,{left:t-o+"px",top:r-l+"px",width:n/E+"px",height:i/E+"px",borderRadius:w?b.map(T=>T/E+"px").join(" "):"",overflow:w?"hidden":""}),(g.kind===3||g.kind===6)&&(g.placed=[t,r,n,i,o,l,s,f,u,d,p,_,h]),g.kind===3&&(g.el.style.transform=E===1?"":`scale(${E})`,g.seen=u&&s>o&&f>l?[o,l,s,f]:null,Bu()),u&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const T=fe||1,M=g.el.getBoundingClientRect(),k=g.clip.getBoundingClientRect(),D=$||(Le||document).querySelector("canvas"),S=D?D.getBoundingClientRect():{left:0,top:0},P=X=>X.toFixed(4),Q=(ra.getComputedStyle?ra:window).getComputedStyle(g.el),W=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(X=>parseFloat(Q[X])||0);x.log(`VIEWAT ${e} ${P((M.left-S.left)*T)} ${P((M.top-S.top)*T)} ${P(M.width*T)} ${P(M.height*T)} ${P((k.left-S.left)*T)} ${P((k.top-S.top)*T)} ${P((k.right-S.left)*T)} ${P((k.bottom-S.top)*T)} ${P(Math.max(...W)*T)} ${W.map(X=>P(X*T)).join(" ")}`)}},x.viewClose=e=>{const t=be.get(e);t&&(be.delete(e),t.still=null,t.grab=void 0,t.kind===1&&(lh(t),cl(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===6&&(t.camGen++,gf(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),wf(t.wid||0))},x.viewControl=(e,t,r)=>{const n=be.get(e);if(n&&n.kind===3){t===5?bf(n,"back"):t===6?bf(n,"forward"):t===7?bf(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&x.viewPlace(e,...n.placed));return}if(n&&n.kind===6){if(t===30){const o=r>0;o!==n.front&&(n.front=o,fh(e,n));return}if(t!==21&&t!==22&&t!==23)return}else if(!n||n.kind!==1)return;const i=(o,l)=>{const s=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(s):n.el.currentTime=s};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,i(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,i(r,o))}else if(t===4)n.el.playbackRate=r;else if(t===10)n.el.volume=Math.max(0,Math.min(1,r));else if(t===21||t===22){const o=t===21?mh(n):null;n.still=o&&o.length?o:null,n.grab=n.still?"2":"-1",Pe(Vd,e,n.still?1:-1),Ui.delete(Vd+":"+e)}else t===23&&(n.grab=void 0,n.still=null)},x.viewText=(e,t)=>{const r=be.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},x.viewStill=e=>{const t=be.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return mh(t)};function mh(e){if(!e||!e.el||typeof document>"u")return new Uint8Array(0);const t=e.el,r=(t.tagName||"").toUpperCase();if(r!=="VIDEO"&&r!=="CANVAS")return new Uint8Array(0);if(r==="VIDEO"&&typeof t.readyState=="number"&&t.readyState<2)return new Uint8Array(0);const n=r==="VIDEO"?t.videoWidth|0:t.width|0,i=r==="VIDEO"?t.videoHeight|0:t.height|0;if(n<=0||i<=0)return new Uint8Array(0);try{const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)return new Uint8Array(0);e.kind===6&&e.mirrored&&(l.translate(n,0),l.scale(-1,1)),l.drawImage(t,0,0,n,i);const s=o.toDataURL("image/png"),f=s.indexOf(",");if(f<0)return new Uint8Array(0);const u=atob(s.slice(f+1)),d=new Uint8Array(u.length);for(let p=0;p<u.length;p++)d[p]=u.charCodeAt(p);return d}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=be.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,i=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=i+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const Ou=new Float64Array(10);function kt(e){const t=be.get(e);if(!t)return;const r=x.viewInfo(e,Ou);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,i)=>n===Ou[i])||(t.stoodState=r,t.stoodSaid=Array.from(Ou),Pe(n1,e,0))}x.viewReadNext=(e,t)=>{const r=be.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},x.viewReadAnswer=(e,t,r,n,i)=>{const o=be.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!i||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Ta(e,o,-1),kt(e);return}const s=new Uint8Array(r);if(o.parts.push(s),o.have+=s.length,l.got=(l.got||0)+s.length,o.info[5]=o.have,kt(e),n>=0&&(o.total=n),!i){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const Ke=new Map;let Gu=0;function rx(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),i=r.getUint32(12,!0);return n<=0||i<=0||n>16384||i>16384||n*i*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:i,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*i*4)}}function hh(e,t,r,n,i,o,l,s){const f=t*r,u=f*2;for(let d=l;d<s;d++){const p=d*r,_=(d+1)*r,h=Math.floor(p/o),g=Math.floor((_-1)/o),y=d*i*4;for(let m=0;m<i;m++){const v=m*t,A=(m+1)*t,b=Math.floor(v/i),w=Math.floor((A-1)/i),E=b===w?t:(b+1)*i-v,T=b===w?0:A-w*i;let M=0,k=0,D=0,S=0;for(let q=h;q<=g;q++){const U=q*o>p?q*o:p,Y=((q+1)*o<_?(q+1)*o:_)-U,V=q*t*4,ne=V+b*4;let me=e[ne]*E,se=e[ne+1]*E,ce=e[ne+2]*E,De=e[ne+3]*E;if(b+1<w){let R=0,F=0,K=0,G=0;for(let oe=b+1;oe<w;oe++){const le=V+oe*4;R+=e[le],F+=e[le+1],K+=e[le+2],G+=e[le+3]}me+=R*i,se+=F*i,ce+=K*i,De+=G*i}if(w>b){const R=V+w*4;me+=e[R]*T,se+=e[R+1]*T,ce+=e[R+2]*T,De+=e[R+3]*T}M+=me*Y,k+=se*Y,D+=ce*Y,S+=De*Y}let P=Math.floor((S*2+f)/u);P>255&&(P=255);let Q=Math.floor((M*2+f)/u),W=Math.floor((k*2+f)/u),X=Math.floor((D*2+f)/u);Q>P&&(Q=P),W>P&&(W=P),X>P&&(X=P);const N=y+m*4;n[N]=Q,n[N+1]=W,n[N+2]=X,n[N+3]=P}}}function $v(e,t,r,n,i){const o=new Uint8Array(n*i*4);if(n<=t&&i<=r)return hh(e,t,r,o,n,i,0,i),o;const l=t/n,s=r/i;for(let f=0;f<i;f++){const u=(f+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,_=u<0||u>=r-1?0:u-d,h=1-_,g=d*t*4,y=p*t*4,m=f*n*4;for(let v=0;v<n;v++){const A=(v+.5)*l-.5,b=A<0?0:A>=t?t-1:Math.floor(A),w=b+1<t?b+1:t-1,E=A<0||A>=t-1?0:A-b,T=1-E,M=g+b*4,k=g+w*4,D=y+b*4,S=y+w*4,P=T*h,Q=E*h,W=T*_,X=E*_;let N=Math.round(e[M+3]*P+e[k+3]*Q+e[D+3]*W+e[S+3]*X);N<0?N=0:N>255&&(N=255);const q=m+v*4;for(let U=0;U<3;U++){let B=Math.round(e[M+U]*P+e[k+U]*Q+e[D+U]*W+e[S+U]*X);B<0?B=0:B>N&&(B=N),o[q+U]=B}o[q+3]=N}}return o}async function zu(e,t,r,n,i,o){const l=new Uint8Array(n*i*4),s=262144,f=Math.max(1,Math.ceil(r/i)),u=Math.max(1,t*f);if(u<=s){const g=Math.max(1,Math.min(i,Math.floor(s/u)));for(let y=0;y<i;y+=g){if(await new Promise(m=>setTimeout(m,0)),!o())return null;hh(e,t,r,l,n,i,y,Math.min(i,y+g))}return l}const d=t*r,p=d*2,_=Math.max(1,Math.floor(s/Math.max(1,t))),h=new Float64Array(n*4);for(let g=0;g<i;g++){const y=g*r,m=(g+1)*r,v=Math.floor(y/i),A=Math.floor((m-1)/i);h.fill(0);for(let w=v;w<=A;w+=_){if(await new Promise(T=>setTimeout(T,0)),!o())return null;const E=Math.min(A,w+_-1);for(let T=w;T<=E;T++){const M=T*i>y?T*i:y,D=((T+1)*i<m?(T+1)*i:m)-M,S=T*t*4;for(let P=0;P<n;P++){const Q=P*t,W=(P+1)*t,X=Math.floor(Q/n),N=Math.floor((W-1)/n),q=X===N?t:(X+1)*n-Q,U=X===N?0:W-N*n,B=S+X*4;let Y=e[B]*q,V=e[B+1]*q,ne=e[B+2]*q,me=e[B+3]*q;if(X+1<N){let ce=0,De=0,R=0,F=0;for(let K=X+1;K<N;K++){const G=S+K*4;ce+=e[G],De+=e[G+1],R+=e[G+2],F+=e[G+3]}Y+=ce*n,V+=De*n,ne+=R*n,me+=F*n}if(N>X){const ce=S+N*4;Y+=e[ce]*U,V+=e[ce+1]*U,ne+=e[ce+2]*U,me+=e[ce+3]*U}const se=P*4;h[se]+=Y*D,h[se+1]+=V*D,h[se+2]+=ne*D,h[se+3]+=me*D}}}const b=g*n*4;for(let w=0;w<n;w++){const E=w*4;let T=Math.floor((h[E+3]*2+d)/p);T>255&&(T=255);let M=Math.floor((h[E]*2+d)/p),k=Math.floor((h[E+1]*2+d)/p),D=Math.floor((h[E+2]*2+d)/p);M>T&&(M=T),k>T&&(k=T),D>T&&(D=T);const S=b+w*4;l[S]=M,l[S+1]=k,l[S+2]=D,l[S+3]=T}}return l}function yf(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Ra(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function Xs(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const nx=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function ax(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return nx.some(r=>r.test(t))}async function ix(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const i=t>0?Math.min(t,300):300;return[i,i]}async function _h(e,t){const r=await ax(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,i=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((h,g)=>{o.onload=h,o.onerror=()=>g(new Error("image did not load")),o.src=i}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,s=o.naturalHeight||o.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await ix(n,t)}const f=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*f)),d=Math.max(1,Math.round(s*f)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(s),blob:n}}finally{URL.revokeObjectURL(i)}}async function Ef(e,t,r){const n=Ke.get(e),i=ArrayBuffer.isView(t);if(i){const o=rx(t);if(o!==null){const l=n.gen=(n.gen||0)+1,s=()=>Ke.get(e)===n&&n.gen===l;if(await Promise.resolve(),!s())return;if(!o.ok){n.state=-1,Pe(He,e,-1),x.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(re==="pending"&&(await x.ready,!s()||H))return;if(re==="none"){n.state=-1,Pe(He,e,-1),x.requestFrame();return}if(re==="webgpu"){if(!at()){n.state=0,n.lostRecoverable=!0;return}const y=Re.device.limits&&Re.device.limits.maxTextureDimension2D||4096,m=r>0?Math.min(r,y):y;let v=o.w,A=o.h,b=o.pixels;if(Math.max(v,A)>m){const T=m/Math.max(v,A);if(v=Math.max(1,Math.min(m,Math.round(o.w*T))),A=Math.max(1,Math.min(m,Math.round(o.h*T))),b=await zu(o.pixels,o.w,o.h,v,A,s),b===null||!s())return;if(!at()){n.state=0,n.lostRecoverable=!0;return}}const w=b!==o.pixels;if(w){const T=xd(n,b.byteLength);if(T==="fallback")return;if(T==="fail"){n.state=-1,Pe(He,e,-1),x.requestFrame();return}}const E=T_(v,A,b);if(E?Object.assign(n,{state:1,tex:null,wgpuTex:E.tex,wgpuView:E.view,w:v,h:A,ow:o.w,oh:o.h,mips:E.mips,cpuPixels:b,cpuPixelsOwned:w,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(w&&(Lt=Math.max(0,Lt-b.byteLength)),n.state=-1),!s())return;Pe(He,e,n.state),x.requestFrame();return}let f=Xr();if(!f||f.isContextLost&&f.isContextLost()){n.state=-1,n.lostRecoverable=!0,Pe(He,e,-1),x.requestFrame();return}const u=yf(f),d=r>0?Math.min(r,u):u;let p=o.w,_=o.h,h=o.pixels;if(Math.max(p,_)>d){const y=d/Math.max(p,_);if(p=Math.max(1,Math.min(d,Math.round(o.w*y))),_=Math.max(1,Math.min(d,Math.round(o.h*y))),h=await zu(o.pixels,o.w,o.h,p,_,s),h===null||!s())return;if(f=Xr(),!f||f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}Ra(f);const g=f.createTexture();if(g){if(f.bindTexture(f.TEXTURE_2D,g),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,p,_,0,f.RGBA,f.UNSIGNED_BYTE,h),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),!!(f.isContextLost&&f.isContextLost())){f.deleteTexture(g),n.state=0,n.lostRecoverable=!0;return}Xs(f)?(f.deleteTexture(g),n.state=-1):Object.assign(n,{state:1,tex:g,w:p,h:_,ow:o.w,oh:o.h,mips:cs(p,_),bytes:t,blob:null,maxPx:r,lostRecoverable:!1})}else{if(f.isContextLost&&f.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!s())return;const u=Xr();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!s())return;Pe(He,e,n.state),x.requestFrame();return}}try{const o=i?new Blob([t]):t;let l,s,f,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:s,oh:f,blob:u}=await _h(o,r));else{let _=null;try{_=await createImageBitmap(o)}catch{_=null}if(_){l=_,s=l.width,f=l.height;const h=Math.max(s,f),g=h<=4096&&r>0&&h<=r*2?1:r>0?Math.min(1,r/h):1;if(g<1){const y=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*g)),resizeHeight:Math.max(1,Math.round(f*g)),resizeQuality:"high"});l.close(),l=y}}else({bmp:l,ow:s,oh:f,blob:u}=await _h(o,r))}if(!Ke.has(e)||re==="pending"&&(await x.ready,!Ke.has(e)||H))return l.close();if(re==="none"){l.close(),n.state=-1,Pe(He,e,-1),x.requestFrame();return}if(re==="webgpu"){if(!at()){l.close(),n.state=0,n.lostRecoverable=!0;return}const _=l.width*l.height*4;n.blob=u,n.maxPx=r;const h=xd(n,_);if(h==="fallback"){l.close();return}if(h==="fail"){l.close(),n.state=-1,Pe(He,e,-1),x.requestFrame();return}const g=Mv(l),y=g?Tv(l):null;l.close(),!g||!y?(Lt=Math.max(0,Lt-_),g&&g.tex&&Zs(g.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:g.w,h:g.h,ow:s,oh:f,mips:g.mips,cpuPixels:y,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Pe(He,e,n.state),x.requestFrame();return}const d=Xr(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:p,w:l.width,h:l.height,ow:s,oh:f,mips:cs(l.width,l.height),blob:u,maxPx:r}),l.close()}catch{if(!Ke.has(e))return;n.state=-1}Pe(He,e,n.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++Gu;return Ke.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>Ef(r,n,t)).catch(()=>{const n=Ke.get(r);!n||n.state!==0||(n.state=-1,Pe(He,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++Gu;return Ke.set(r,{state:0}),Ef(r,e,t),r},x.imageInfo=(e,t)=>{const r=Ke.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=Ke.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let f=0;f<s;f++)t[f]=r.cpuPixels[f];return 1}if(!r.tex)return 0;const n=Xr();if(!n)return 0;const i=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,s);for(let f=0;f<s.length;f++)t[f]=s[f]}return n.bindFramebuffer(n.FRAMEBUFFER,i),n.deleteFramebuffer(o),l?1:0},x.imageFree=e=>{const t=Ke.get(e);if(t&&(t.wgpuTex&&(Zs(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Lt=Math.max(0,Lt-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Xr();r&&r.deleteTexture(t.tex)}Ke.delete(e),Ui.delete(He+":"+e),Ei(e)};const qu=4096,fl=new Map;let ox=0;x.pdfProvider=null;function gh(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=Ke.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Xr(),n=at()?Re.device.limits&&Re.device.limits.maxTextureDimension2D||qu:r?yf(r):qu,i=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(i,n,qu));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const s=Ke.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,Pe(He,t.id,-1),x.requestFrame();return}if(re==="pending"){await x.ready;const h=Ke.get(t.id);if(!h||h!==s||h.gen!==t.gen||e.closed||H)return}if(re==="none"){s.state=-1,Pe(He,t.id,-1),x.requestFrame();return}if(re==="webgpu"){if(!at()){s.state=0,s.lostRecoverable=!0;return}const h=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),g=xd(s,h.byteLength);if(g==="fallback")return;if(g==="fail"){s.state=-1,Pe(He,t.id,-1),x.requestFrame();return}const y=T_(l.w,l.h,h);if(!y){Lt=Math.max(0,Lt-h.byteLength),s.state=-1,Pe(He,t.id,-1),x.requestFrame();return}const m=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),v=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:y.tex,wgpuView:y.view,w:l.w,h:l.h,ow:m,oh:v,mips:y.mips,cpuPixels:h,cpuPixelsOwned:!0,lostRecoverable:!1}),Pe(He,t.id,1),x.requestFrame();return}const f=Xr();if(!f||f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}Ra(f);const u=f.createTexture();if(!u){if(f.isContextLost&&f.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,Pe(He,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(f.bindTexture(f.TEXTURE_2D,u),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.pixelStorei(f.UNPACK_ALIGNMENT,4),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,l.w,l.h,0,f.RGBA,f.UNSIGNED_BYTE,d),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR_MIPMAP_LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.generateMipmap(f.TEXTURE_2D),f.isContextLost&&f.isContextLost()){f.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(Xs(f)){f.deleteTexture(u),s.state=-1,Pe(He,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),_=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:_,mips:cs(l.w,l.h),lostRecoverable:!1}),Pe(He,t.id,1),x.requestFrame()},()=>{const l=Ke.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Pe(He,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,gh(e)})}function Xu(e,t){const r=fl.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Pe(He,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),gh(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++ox,n=typeof AbortController=="function"?new AbortController:null,i={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return fl.set(r,i),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(i.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){i.state=-1,i.pages=-1,Pe(gc,r,-1),x.requestFrame();return}i.handle=o.handle!==void 0?o.handle:r,i.pages=o.pages,i.sizes=o.sizes,i.state=1,Pe(gc,r,1),x.requestFrame()},()=>{i.closed||(i.state=-1,i.pages=-1,Pe(gc,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=fl.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=fl.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const n=++Gu,i={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return Ke.set(n,i),Xu(n,i),n},x.pdfClose=e=>{const t=fl.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const i=Ke.get(n.id);i&&i.gen===n.gen&&(i.state=-1,Pe(He,n.id,-1))}if(fl.delete(e),Ui.delete(gc+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const qr=4194304,lx=5e3,sx=2e3,cx=.95,fx=60,ux=.04,dx=500,px=200,mx=10,hx=180,Nt=new Map;let _x=0,Aa=0;const gx=1500;let Tf=!1;const xh=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(Tf=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,n=null;const i=()=>{r||(r=!0,n!==null&&(typeof clearTimeout=="function"&&clearTimeout(n),n=null),t())};typeof setTimeout=="function"&&(n=setTimeout(()=>{n=null,i()},gx));try{e.then(o=>{Tf=!!(o&&o.supported),i()},()=>{i()})}catch{i()}})})();x.h264Here=()=>Tf?1:0;const _n=e=>String(e),vh=3;function On(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),x.requestFrame()}}function xx(e,t,r){const n=r-t/1e3;let i=r-e.lastArrivalMs>=px;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>dx&&(e.samples=[],e.lows=[],e.holdMs=0,i=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:n,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-lx;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const f=e.lows[0].offset;s.late=n-f;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-sx;p--)u.push(e.samples[p].late);u.sort((p,_)=>p-_);const d=Math.min(fx,u[Math.floor(cx*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*ux),e.lastArrivalMs=r,{base:f,immediate:i}}function Wu(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function vx(e,t){let r=0;for(;r<e.paced.length&&Wu(e,e.paced[r],t);)r++;return r}function bh(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function bx(e,t,r,n,i){return e<=2?"idle":e>mx||i>hx?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function wh(e,t,r=0){let n=vx(e,t);const i=bx(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(i==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),i!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=bh(o,t);On(e,l>0?`d ${_n(o.ts)} ${l}`:`d ${_n(o.ts)}`)}while(i==="overrun"&&n>2);n<=2&&(e.backlogSince=null),i==="catchUp"&&(e.lastCatchUp=t)}}function yh(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=bh(t,r);On(e,n>0?`f ${_n(t.ts)} ${t.w} ${t.h} ${n}`:`f ${_n(t.ts)} ${t.w} ${t.h}`)}function Eh(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>wx(e)))}function wx(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();wh(e,t,1);let r=!1;e.paced.length&&Wu(e,e.paced[0],t)&&(yh(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&Eh(e)}function yx(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),wh(e,r),n&&e.paced.length&&Wu(e,e.paced[0],r)&&yh(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Eh(e)}function Ex(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Ku(e){const t=e.decodedSinceStart>0;if(Ws(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=vh){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}On(e,"b")}function Th(e){if(Ws(e),!e.config||e.closed||!Tf||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const i=n.timestamp;for(;e.inside.length&&e.inside[0]<=i;)e.inside.shift();const o=e.arrivals.get(i);o&&e.arrivals.delete(i);for(const s of e.arrivals.keys())if(s<i)e.arrivals.delete(s);else break;const l=performance.now();yx(e,{ts:i,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-i/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),Ku(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=vh&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Ws(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&On(e,"d "+_n(t)),e.inside=[],Ex(e),e.needKey=!0}x.streamOpen=()=>{const e=++_x;return Nt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},x.streamH264=(e,t,r,n)=>{const i=Nt.get(e);if(!i)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<o.length;d++)s+=l(o[d]);const f=o.length>=4&&o[0]===1?`${r}x${n}:${s}`:null,u=f!==i.configKey;i.configKey=f,i.config=f?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(i.failStreak=0,i.configBad=!1),!i.config||i.configBad?Ws(i):Th(i)},x.streamFrame=(e,t,r,n)=>{const i=Nt.get(e);if(!i)return;if(i.decoder&&i.decoder.state==="closed"&&Ku(i),!i.decoder&&(!r||!i.config||i.configBad||!Th(i))||i.needKey&&!r)return On(i,"d "+_n(n));i.needKey=!1;const o=performance.now(),l=xx(i,n,o);i.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{i.inside.push(n),i.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{i.inside=i.inside.filter(f=>f!==n),i.arrivals.delete(n),On(i,"d "+_n(n)),Ku(i);return}i.inside.length>=2&&On(i,"d "+_n(i.inside.shift()))},x.streamFlush=(e,t)=>{const r=Nt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Ws(r))},x.streamJpeg=(e,t,r)=>{const n=Nt.get(e);if(!n)return;const i=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(i).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),On(n,`f ${_n(r)} ${o.width} ${o.height}`)},()=>On(n,"d "+_n(r))))},x.streamNext=e=>{const t=Nt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function ul(e){if(!e.shown)return;if(re==="webgpu"){at()&&R_(e);return}const t=Xr();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown))}x.streamShow=(e,t)=>{const r=Nt.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const i=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==i&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=i.frame,r.shownGen=(r.shownGen||0)+1,Aa++,ul(r)},x.streamClose=e=>{const t=Nt.get(e);if(t){Ws(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(Zs(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Xr();r&&r.deleteTexture(t.tex)}Nt.delete(e),Aa++,Ei(qr+e)}};const Tx=new Intl.Segmenter(void 0,{granularity:"grapheme"}),Ma=document.createElement("canvas").getContext("2d"),Hu=16384,Rx=512,Rh=64,hr=new Map,_i=new Map,dl=new Map;let Ht=0,pl=0;const Vu=new Map,Ah=Array.from({length:128},(e,t)=>String.fromCharCode(t)),ka=[];let Ks=0,ze=null;const Ax=512,Mh=4*1024*1024,Mx=512,kx=32,Sx=5,Dx=3,kh=120,Sh=120,Fx=150,_r=new Map;let ml=0;const Gn=new Set;let no=0,ao=0,Dh=0,Sa=null;const Da=document.createElement("canvas"),hl=Da.getContext("2d",{willReadFrequently:!0});Da.width=Da.height=0;let Rf="",Hs="";const Yu=e=>{e!==Rf&&(Ma.font=e,Rf=e)},zn=new Set,_l=e=>{const t=e>>8&31;return t?zn.has(t)?t:0:e&2?zn.has(3)?3:0:e&4?0:e&16&&zn.has(2)?2:zn.has(1)?1:0},gl=new Map,Lx=e=>{const t=gl.get(e)||0;return t>0&&t!==e&&zn.has(t)?`"mbface${t}", `:""},xl=(e,t,r)=>{const n=r&2?z_:r&4?G_:O_,i=_l(r),o=i&&r&32?ju(r):null,l=o&&Bx(i,o)?`"mbface${i}${o.suffix}", `:"",s=i&&r&64&&Ox(i)?`"mbface${i}n", `:"",f=i?Lx(i):"";return`${r&1?"italic ":""}${t} ${e}px ${i?`${l}${s}"mbface${i}", ${f}${n}`:n}`},Fa=new Map,gn=new Map,io=[{suffix:"t",feats:'"tnum" 1',kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',kind:3,faces:new Map,cjk:new Map}],ju=e=>io[e&64?1:0],Fh=e=>{if(!(e&32))return!1;const t=_l(e);return t!==0&&ju(e).faces.get(t)===!0},Px=(e,t,r)=>{const n=js(e,t);return n.featureSettings=n.featureSettings?`${n.featureSettings}, ${r.feats}`:r.feats,n},$u=(e,t,r)=>{try{return new FontFace(`mbface${e}${r.suffix}`,t.src,Px(e,t.weight,r))}catch{return null}},Cx=e=>io.filter((t,r)=>t.faces.has(e)||r===0&&e<Vs),Lh=(e,t,r)=>Promise.all(r.map(n=>{const i=$u(e,t,n);return i?i.load().then(()=>[n,i],()=>[n,null]):[n,null]})),Ph=(e,t,r,n,i)=>{for(const[o,l]of r)l&&wl(e,t,o.kind,l,n,i)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},Ux=(e,t,r,n,i)=>{const o=$u(e,t,r);return o?o.load().then(()=>wl(e,t,r.kind,o,n,i),()=>!1):Promise.resolve(!1)},Nx=(e,t,r,n,i)=>{(St.get(e)||0)===r&&(n?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(n||i)&&(bl(e),gr(),x.requestFrame()))},Ix=(e,t,r)=>{const n=La.get(e);return(n||[]).map(([i,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=new FontFace(`mbface${e}${t.suffix}`,i,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(St.get(e)||0)!==r||La.get(e)!==n?!1:(yl.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},Af=(e,t,r)=>{const n=La.get(e);if(!n)return Promise.resolve([]);const i=t.cjk.get(e);if(i&&i.gen===r&&i.files===n)return i.all;const o=Promise.all(Ix(e,t,r));return t.cjk.set(e,{gen:r,files:n,all:o}),o},Bx=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const n=St.get(e)||0,i=gi.get(e)||0,o=[...Fa.get(e)||[]];return Promise.all([Promise.all(o.map(l=>Ux(e,l,t,n,i))),Af(e,t,n)]).then(([l,s])=>{Nx(e,t,n,l.some(Boolean),s.some(Boolean))},()=>{}),!1},Ox=e=>{const t=gn.get(e);if(t!==void 0)return t;gn.set(e,!1);const r=St.get(e)||0,n=gi.get(e)||0,i=La.get(e),o=[...Fa.get(e)||[]];let l=!1;const s=o.map(f=>{const u=js(e,f.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=new FontFace(`mbface${e}n`,f.src,u);return d.load().then(()=>{wl(e,f,1,d,r,n)&&(bl(e),l=!0)},()=>{})});for(const[f,,u]of i||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=new FontFace(`mbface${e}n`,f,d);s.push(p.load().then(()=>{(St.get(e)||0)===r&&La.get(e)===i&&(yl.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(St.get(e)||0)===r&&(l?(gn.set(e,!0),bl(e),gr(),x.requestFrame()):gn.get(e)===!1&&(gn.set(e,!0),gr(),x.requestFrame()))},()=>{}),!1},Gx=(e,t,r)=>{Fa.has(e)||Fa.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return Fa.get(e).push(n),n};let Mf=!1,kf=!1;const Vs=7,gr=()=>{xi(),Rf=Hs="",hr.clear(),_i.clear(),dl.clear(),Ht=0,pl++,ze=null,Ks++,kf=!1,Mf=!0},zx=e=>{let t=!1;const r=[];for(const[n,i]of gl)i!==e||n===e||(n<Vs?t=!0:r.push(n));return{whole:t,tries:r}},Qu=e=>{const t=e>0&&e<32?zx(e):{whole:!1,tries:[]};for(const r of t.tries)vl(r),dl.delete(r);if(t.whole){gr();return}if(e>=Vs&&e<32){xi(),Rf=Hs="",hr.clear(),_i.clear(),dl.delete(e),Ht=0,pl++,ze=null;return}gr()},qx=65536;function Xx(){Fi||!Mf&&ka.length<=qx||((!Mf||kf)&&gr(),xi(),Vu.clear(),ka.length=0,Mf=!1)}const St=new Map,gi=new Map,Ju=new Map,Ys=new Set,Wx=e=>{const t=(St.get(e)||0)+1;return St.set(e,t),t},Ch=e=>{const t=(gi.get(e)||0)+1;return gi.set(e,t),t},vl=e=>{if(e<Vs)return 0;const t=(Ju.get(e)||0)+1;return Ju.set(e,t),t},bl=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of Fa.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of yl.get(e)||[])t(r)},Kx=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],wl=(e,t,r,n,i,o)=>{if((St.get(e)||0)!==i)return!1;const[l,s]=Kx[r],f=t[l];return f&&t[s]>=o?!1:(f&&document.fonts.delete(f),t[l]=n,t[s]=o,document.fonts.add(n),!0)},js=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),Ys.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},Zu=(e,t,r)=>{const n=St.get(e)||0,i=gi.get(e)||0;let o;try{o=new FontFace(`mbface${e}`,t,js(e,r))}catch(p){return(St.get(e)||0)===n&&Ya("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const s=new Promise(p=>{l=p}),f=Gx(e,t,r);f.settle=(p,_)=>{f.settled||(f.settled=!0,(St.get(e)||0)===n?(Ya("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:_}),l(!!p)):l(!1))};const u=Cx(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([Lh(e,f,u),...u.map(p=>Af(e,p,n))]);return o.load().then(()=>d).then(([p])=>{if((St.get(e)||0)!==n){f.settle(!1);return}if((gi.get(e)||0)===i){if(!wl(e,f,0,o,n,i)){f.settle(!1);return}Ph(e,f,p,n,i),bl(e),zn.add(e),vl(e),gr(),x.requestFrame(),f.settle(!0)}},p=>{if((St.get(e)||0)!==n){f.settle(!1);return}(gi.get(e)||0)===i&&f.settle(!1,p)}),s},ed=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>ed(e)?(Zu(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>ed(e)?(Zu(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>ed(e)?Zu(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(Ys.has(e)===r)return;r?Ys.add(e):Ys.delete(e);const n=Fa.get(e);if(!n||!n.length||typeof FontFace!="function")return;const i=St.get(e)||0,o=Ch(e),l=gn.has(e),s=io.filter(_=>_.faces.has(e)),f=[...n],u=[],d=[],p=()=>(St.get(e)||0)===i&&(gi.get(e)||0)===o;for(const _ of f){const h=!_.settled;let g;try{g=new FontFace(`mbface${e}`,_.src,js(e,_.weight))}catch(y){h&&_.settle&&p()&&_.settle(!1,y);continue}if(h){const y=Promise.all([Lh(e,_,s),...s.map(m=>Af(e,m,i))]);g.load().then(()=>y).then(([m])=>{p()&&wl(e,_,0,g,i,o)&&(Ph(e,_,m,i,o),zn.add(e),bl(e),vl(e),gr(),x.requestFrame(),!_.settled&&_.settle&&_.settle(!0))},m=>{p()&&!_.settled&&_.settle&&_.settle(!1,m)})}else d.push(g.load().then(()=>{u.push({entry:_,kind:0,ff:g})},()=>{}))}if(l)for(const _ of f){const h=js(e,_.weight);h.featureSettings=h.featureSettings?`${h.featureSettings}, "pwid" 1`:'"pwid" 1';let g;try{g=new FontFace(`mbface${e}n`,_.src,h)}catch{continue}d.push(g.load().then(()=>{u.push({entry:_,kind:1,ff:g})},()=>{}))}for(const _ of s)for(const h of f){if(!h.settled)continue;const g=$u(e,h,_);g&&d.push(g.load().then(()=>{u.push({entry:h,kind:_.kind,ff:g})},()=>{}))}d.length&&Promise.all(d).then(()=>{if(!p())return;let _=0;const h=new Set;for(const{entry:g,kind:y,ff:m}of u)wl(e,g,y,m,i,o)&&(_++,h.add(y));if(_){zn.add(e),bl(e),l&&gn.get(e)===!1&&gn.set(e,!0);for(const g of s)h.has(g.kind)&&g.faces.get(e)!==!0&&g.faces.set(e,!0);vl(e),gr(),x.requestFrame()}})},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(gl.get(e)||0)!==r&&(r?gl.set(e,r):gl.delete(e),vl(e),Qu(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const Hx="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",Vx=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],Yx={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},jx=(e,t)=>{const r=[];for(const n of e){for(const i of Yx[t])r.push(`local(${JSON.stringify(`${n} ${i}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${i}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},La=new Map,yl=new Map,Uh=e=>{La.delete(e);for(const t of io)t.cjk.delete(e);for(const t of yl.get(e)||[])document.fonts.delete(t);yl.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,i=Array.isArray(r)&&r.length?r.map(String):Vx;Uh(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+n));o.push([jx(i,p),d,{weight:String(d),unicodeRange:Hx}])}La.set(e,o);const l=[];yl.set(e,l);const s=gn.has(e),f=io.filter(d=>d.faces.has(e)),u=(d,[p,,_],h)=>{const g=new FontFace(d,p,{..._,...h});return g.load().then(()=>La.get(e)!==o?!1:(document.fonts.add(g),l.push(g),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...s?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...f.map(d=>Af(e,d,St.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{La.get(e)!==o||!d.some(p=>p)||(zn.add(e),gr(),x.requestFrame())}),!0},x.faceClear=e=>{Wx(e),Ch(e),vl(e);const t=Fa.get(e);if(Ys.delete(e),Fa.delete(e),t)for(const i of t)!i.settled&&i.settle&&i.settle(!1);Uh(e),gn.delete(e);for(const i of io)i.faces.delete(e);const r=gl.delete(e);if(!zn.delete(e)){r&&Qu(e);return}const n=[`mbface${e}`,`mbface${e}n`,...io.map(i=>`mbface${e}${i.suffix}`)];for(const i of[...document.fonts])n.includes(i.family.replace(/"/g,""))&&document.fonts.delete(i);Qu(e)},x.fontMetrics=(e,t,r,n)=>{const i=xl(e,t,r);let o=_i.get(i);if(o===void 0){Yu(i);const l=Ma.measureText("H"),s=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],_i.size>256&&_i.clear(),_i.set(i,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const $x=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const n=xl(e,t,r);let i=_i.get(n);return i===void 0&&(x.fontMetrics(e,t,r,$x),i=_i.get(n),i===void 0)?-1:i[3]};const Nh=(e,t,r)=>{const n=_l(r),i=n>=Vs&&Ju.get(n)||0,o=i?e+""+t+""+r+""+i:e+""+t+""+r;let l=Vu.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},Vu.set(o,l)),l},El=(e,t,r,n,i)=>{let o=e.ascii[t];return o<0&&(o=ka.length,ka.push({c:Ah[t],size:r,weight:n,style:i}),e.ascii[t]=o),o},oo=(e,t,r,n,i)=>{let o=e.other.get(t);return o===void 0&&(o=ka.length,ka.push({c:t,size:r,weight:n,style:i}),e.other.set(t,o)),o},Qx=(e,t,r,n)=>{const i=Nh(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return El(i,o,t,r,n)}return oo(i,e,t,r,n)};x.textKey=Qx;const Ih=e=>{let t=hr.get(e);if(t!==void 0)return hr.size>64&&(hr.delete(e),hr.set(e,t)),t;if(hr.size>=Rx){const r=hr.keys().next().value,n=hr.get(r);hr.delete(r),Ht-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},hr.set(e,t),t},Tl=e=>{if(Ht<Hu)return;for(const[r,n]of hr)if(n!==e&&(hr.delete(r),Ht-=n.count,Ht<Hu))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,Ht-=t,Ht<Hu)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,Ht-=e.count,e.count=0)},lo=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=Ma.measureText(Ah[t]).width,Tl(e),e.asciiAdv[t]=r,e.count++,Ht++),r},Rl=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return lo(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=Ma.measureText(t).width,Tl(e),e.charAdv.set(t,r),e.count++,Ht++),r},Jx=(e,t,r,n)=>{const i=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=i.get(o);return l===void 0&&(l=Ma.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Tl(e),i.set(o,l),e.count++,Ht++),l},td=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let i=n.get(t);return i===void 0&&(i=Ma.measureText(t).width,Tl(e),n.set(t,i),e.count++,Ht++),i},rd=e=>e.length===1&&e>="0"&&e<="9",Bh=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=lo(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},Oh=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},Zx=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,Gh=e=>e===32||e===9||e===10||e===12288,zh=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let xn=256,Sf=new Uint16Array(xn),xr=new Float64Array(xn),It=new Float64Array(xn),Df=new Float64Array(xn);const nd=e=>{if(!(e<=xn)){for(;xn<e;)xn<<=1;Sf=new Uint16Array(xn),xr=new Float64Array(xn),It=new Float64Array(xn),Df=new Float64Array(xn)}},qh=(e,t,r,n,i)=>{nd(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);Sf[d]=p,xr[d]=lo(e,p)}const o=n?t.split("").join("\u200C"):t,l=Ma.measureText(o).width;let s=xr[0];It[0]=0;for(let d=1;d<r;d++){const p=Jx(e,Sf[d-1],Sf[d],n);s+=p-xr[d-1],It[d]=s-xr[d]}const f=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>f){It[0]=0;for(let d=1;d<r-1;d++){const p=n?o.slice(0,d*2+1):t.slice(0,d+1);It[d]=td(e,p,n)-xr[d]}It[r-1]=l-xr[r-1]}const u=i?new Float64Array(r):Df;for(let d=0;d<r;d++){const _=(d+1<r?It[d+1]:l)-It[d];u[d]=_>0?_:0}return u},ev=(e,t,r,n,i)=>{nd(r);for(let f=0;f<r;f++){const u=t.charCodeAt(f);xr[f]=u<128?lo(e,u):Rl(e,t[f])}const o=n?t.split("").join("\u200C"):t;It[0]=0;let l=xr[0];for(let f=1;f<r;f++){const u=n?o.slice(0,f*2+1):t.slice(0,f+1);l=td(e,u,n),It[f]=l-xr[f]}const s=i?new Float64Array(r):Df;for(let f=0;f<r;f++){const d=(f+1<r?It[f+1]:l)-It[f];s[f]=d>0?d:0}return s};x.glyphInkBBox=(e,t,r,n,i)=>{if(!i||i.length<7)return-1;if(!e.length)return 0;const o=Math.floor(i.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),s=x.shape(e,t,r,n,l);if(s<0||s>o)return-1;for(let f=0;f<s;f++){const u=f*4,d=f*7,p=l[u],_=l[u+1];i[d]=p,i[d+1]=_,i[d+2]=l[u+2];const h=e.slice(p,p+_);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(h)){i.fill(0,d+3,d+7);continue}const g=Ma.measureText(h);if(![g.actualBoundingBoxLeft,g.actualBoundingBoxRight,g.actualBoundingBoxAscent,g.actualBoundingBoxDescent].every(Number.isFinite))return-1;i[d+3]=-g.actualBoundingBoxLeft,i[d+4]=-g.actualBoundingBoxAscent,i[d+5]=g.actualBoundingBoxRight,i[d+6]=g.actualBoundingBoxDescent}return s},x.shape=(e,t,r,n,i)=>{const o=e.length;if(o===0)return 0;const l=xl(t,r,n);Yu(l);const s=Ih(l),f=Nh(t,r,n),u=i.length/4,d=(n&8)!==0,p=(n&32)!==0&&!Fh(n),_=p?Bh(s):0;let h=!0;for(let b=0;b<o;b++)if(!Zx(e.charCodeAt(b))){h=!1;break}if(h){const b=d?s.wordAdvNoLig:s.wordAdv;let w=0,E=0;for(;E<o&&w<u;){const T=e.charCodeAt(E);if(Gh(T)){let q=0,U=-1;T!==10&&(q=T<128?lo(s,T):Rl(s,e[E]),T!==32&&T!==9&&(U=oo(f,e[E],t,r,n)));const B=w*4;i[B]=E,i[B+1]=1,i[B+2]=q,i[B+3]=U,w++,E++;continue}const M=E;let k=T>=33&&T<=126,D=T>=13312&&T<=40959,S=E+1;for(;S<o;){const q=e.charCodeAt(S);if(Gh(q))break;const U=q>=13312&&q<=40959;if(D&&U)break;(q<33||q>126)&&(k=!1),D=U,S++}const P=S-M;if(P===1){let q=T<128?lo(s,T):Rl(s,e[M]);q<0&&(q=0),p&&T>=48&&T<=57&&(q=_);const U=T<128?El(f,T,t,r,n):oo(f,e[M],t,r,n),B=w*4;i[B]=M,i[B+1]=1,i[B+2]=q,i[B+3]=U,w++,E=S;continue}const Q=e.slice(M,S),W=P<=Rh;let X=W?b.get(Q):void 0;X===void 0&&(X=k?qh(s,Q,P,d,W):ev(s,Q,P,d,W),W&&(Tl(s),b.set(Q,X),s.count++,Ht++));const N=Math.min(P,u-w);for(let q=0;q<N;q++){const U=e.charCodeAt(M+q);let B=X[q];p&&U>=48&&U<=57&&(B=_);const Y=U<128?El(f,U,t,r,n):oo(f,e[M+q],t,r,n),V=w*4;i[V]=M+q,i[V+1]=1,i[V+2]=B,i[V+3]=Y,w++}E=S}return w}const g=[...Tx.segment(e)],y=b=>/^\s+$/.test(b),m=d?s.wordAdvNoLig:s.wordAdv;let v=0,A=0;for(;A<g.length&&v<u;){const b=g[A],w=b.segment;if(y(w)){let X=0,N=-1;w!==`
`&&(X=Rl(s,w),w!==" "&&w!=="	"&&(N=w.length===1&&w.charCodeAt(0)<128?El(f,w.charCodeAt(0),t,r,n):oo(f,w,t,r,n)));const q=v*4;i[q]=b.index,i[q+1]=w.length,i[q+2]=X,i[q+3]=N,v++,A++;continue}const E=A;let T=w.length===1&&w.charCodeAt(0)>=33&&w.charCodeAt(0)<=126,M=Oh(w),k=A+1;for(;k<g.length;){const X=g[k].segment;if(y(X))break;const N=Oh(X);if(M&&N)break;(X.length!==1||X.charCodeAt(0)<33||X.charCodeAt(0)>126)&&(T=!1),M=N,k++}const D=k-E;if(D===1){let X=Rl(s,w);X<0&&(X=0),p&&rd(w)&&(X=_);const N=w.length===1&&w.charCodeAt(0)<128?El(f,w.charCodeAt(0),t,r,n):oo(f,w,t,r,n),q=v*4;i[q]=b.index,i[q+1]=w.length,i[q+2]=X,i[q+3]=N,v++,A=k;continue}const S=e.slice(g[E].index,g[k-1].index+g[k-1].segment.length),P=D<=Rh;let Q=P?m.get(S):void 0;if(Q===void 0){if(T)Q=qh(s,S,D,d,P);else{nd(D);for(let U=0;U<D;U++)xr[U]=Rl(s,g[E+U].segment);It[0]=0;let X=xr[0],N=g[E].segment;for(let U=1;U<D;U++)N=d?N+"\u200C"+g[E+U].segment:e.slice(g[E].index,g[E+U].index+g[E+U].segment.length),X=td(s,N,d),It[U]=X-xr[U];const q=P?new Float64Array(D):Df;for(let U=0;U<D;U++){const Y=(U+1<D?It[U+1]:X)-It[U];q[U]=Y>0?Y:0}Q=q}P&&(Tl(s),m.set(S,Q),s.count++,Ht++)}const W=Math.min(D,u-v);for(let X=0;X<W;X++){const N=g[E+X],q=N.segment;let U=Q[X];p&&rd(q)&&(U=_);const B=q.length===1&&q.charCodeAt(0)<128?El(f,q.charCodeAt(0),t,r,n):oo(f,q,t,r,n),Y=v*4;i[Y]=N.index,i[Y+1]=q.length,i[Y+2]=U,i[Y+3]=B,v++}A=k}return v},x.atlasGeneration=()=>(kf=!0,Ks),x.atlasSize=e=>e?0:4096;const tv=e=>e===1?.25:e===2?-.5:e===3?-.25:0,ad=Object.freeze({empty:!0,bytes:0,scanned:-1});function Xh(e,t,r=!1){const n=fe,i=t>>>26&7;if(e.bgen!==pl){const w=xl(e.size,e.weight,e.style);Yu(w);const E=Ma.measureText(e.c);if(e.bl=E.actualBoundingBoxLeft,e.br=E.actualBoundingBoxRight,e.ba=E.actualBoundingBoxAscent,e.bd=E.actualBoundingBoxDescent,e.style&32&&rd(e.c)&&!Fh(e.style)){const T=Ih(w);e.tabShift=(Bh(T)-lo(T,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=pl}const o=e.tabShift*n+(i<4?tv(i):0),l=2,s=Math.floor(-e.bl*n+o)-l,f=Math.ceil(e.br*n+o)+l,u=Math.ceil(e.ba*n),d=Math.ceil(e.bd*n),p=f-s,_=u+d+2*l;if(p<=2*l||_<=2*l||p>512+2*(l-1)||_>512+2*(l-1))return ad;(p>Da.width||_>Da.height)&&(Da.width=Math.max(Da.width,Math.ceil(p/64)*64),Da.height=Math.max(Da.height,Math.ceil(_/64)*64),Hs="",hl.fillStyle="#000",hl.textBaseline="alphabetic"),hl.clearRect(0,0,p,_);const h=xl(e.size*n,e.weight,e.style);h!==Hs&&(hl.font=h,Hs=h),hl.fillText(e.c,-s+o,l+u);const g=hl.getImageData(0,0,p,_);let y=0,m=-1;r?m=zh(e.c)||_l(e.style)>0?Wh(g):0:y=Kh(e,()=>Wh(g));const v=nv(g);if(!v||v.img.width>512||v.img.height>512)return m<0?ad:{empty:!0,bytes:0,scanned:m};const A=v.img.width,b=v.img.height;return{empty:!1,key:t,img:v.img,pw:A,ph:b,color:y,scanned:m,w:A/n,h:b/n,ox:(s+v.dx)/n,oy:(v.dy-u-l)/n,bytes:A*b*4}}const Wh=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function Kh(e,t){let r=zh(e.c),n=0,i=0;if(!r&&(n=_l(e.style),n>0)){const l=dl.get(n)||0,s=e.c.charCodeAt(0);i=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(i||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(n>0){const l=dl.get(n)||0;dl.set(n,l|i|(o?4:0))}return o}function rv(e,t){if(t.empty){ze=null,e.w=0;return}ze={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function nv(e){const t=e.width,r=e.height,n=e.data;let i=r,o=-1,l=t,s=-1;for(let h=0;h<r;h++){const g=h*t*4+3;let y=0;for(;y<t&&n[g+y*4]===0;)y++;if(y===t)continue;let m=t-1;for(;n[g+m*4]===0;)m--;i===r&&(i=h),o=h,y<l&&(l=y),m>s&&(s=m)}if(o<0)return null;const f=s-l+1,u=o-i+1,d=f+2,p=u+2;if(d===t&&p===r&&l===1&&i===1)return{img:e,dx:0,dy:0};const _=new ImageData(d,p);if(f<=64&&u>2&&n.byteOffset%4===0){const h=new Uint32Array(n.buffer,n.byteOffset,t*r),g=new Uint32Array(_.data.buffer,_.data.byteOffset,d*p);for(let y=0;y<u;y++){let m=(y+i)*t+l,v=(y+1)*d+1;for(let A=0;A<f;A++)g[v++]=h[m++]}}else for(let h=0;h<u;h++){const g=((h+i)*t+l)*4;_.data.set(n.subarray(g,g+f*4),((h+1)*d+1)*4)}return{img:_,dx:l-1,dy:i-1}}x.glyph=(e,t)=>{const r=e>=0?ka[e&67108863]:void 0;if(!r){for(let i=0;i<8;i++)t[i]=0;return}let n=null;if(_r.size!==0){const i=_r.get(e);if(i!==void 0&&(_r.delete(e),ml-=i.r.bytes,i.e===r&&i.bgen===pl&&i.dpr===fe&&i.gen===Ks&&(n=i.r,n.scanned>=0))){const o=Kh(r,()=>n.scanned);n=n.empty?ad:{...n,color:o,scanned:-1}}}n===null&&(Gn.size!==0&&Gn.delete(e),n=Xh(r,e)),rv(r,n),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!H&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Gn.size<Mx;r++){const n=e[r]|0;(n&-268435456)!==0||!ka[n&67108863]||_r.has(n)||Gn.add(n)}$s(0)}};const av=(e,t,r)=>{if(!(r.bytes>Mh)){for(;_r.size!==0&&(_r.size>=Ax||ml+r.bytes>Mh);){const n=_r.keys().next().value;ml-=_r.get(n).r.bytes,_r.delete(n)}_r.set(e,{e:t,r,bgen:pl,dpr:fe,gen:Ks}),ml+=r.bytes}};function xi(){_r.clear(),ml=0,Gn.clear(),no&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(no),no=0),ao&&(clearTimeout(ao),ao=0),Sa&&(document.removeEventListener("visibilitychange",Sa),Sa=null)}function iv(){Sa||(Sa=()=>{document.hidden||(document.removeEventListener("visibilitychange",Sa),Sa=null,$s(0))},document.addEventListener("visibilitychange",Sa))}const ov=e=>{const t=_l(e.style);return t?e.style&32&&ju(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&gn.get(t)===void 0:!1};function $s(e){if(!(H||no||ao||Sa||Gn.size===0)&&typeof requestIdleCallback=="function"){if(e>0){ao=setTimeout(()=>{ao=0,$s(0)},e);return}no=requestIdleCallback(sv)}}const lv=e=>{if(H||Fi||te!==0||e<Dh||yr.size>0||e-Yl<Sh||Te||Jt||Ot)return!0;if(!Mn)return!1;for(let t=0;t<nt;t++){const r=ae[t];if(!(t===te||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<Sh||r.prewarmInFlight||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function sv(e){if(no=0,H)return;if(typeof document<"u"&&document.hidden){iv();return}const t=performance.now();if(lv(t)){$s(kh);return}let r=0;for(;r<kx&&Gn.size!==0&&performance.now()-t<Sx&&(!e||e.timeRemaining()>=Dx);){const n=Gn.values().next().value;Gn.delete(n);const i=ka[n&67108863];!i||_r.has(n)||ov(i)||(av(n,i,Xh(i,n,!0)),r++)}$s(r===0?kh:0)}x.glyphAheadStats=()=>({entries:_r.size,bytes:ml,queued:Gn.size,idle:no!==0,timer:ao!==0});const Hh=(e,t,r,n,i,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t),o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let s=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,ze.pw,ze.ph,1,e.RGBA,e.UNSIGNED_BYTE,i)}catch{s=!1}finally{o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}return s},id=[],od=()=>{xi(),Ks++,kf=!1;const e=id[te]||(id[te]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,x.requestFrame())},Vh=()=>{const e=id[te];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},Yh=500;let jh=-1/0;const cv=()=>cd().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:$t)),$h=()=>{od(),x.requestFrame()},ld=()=>{if(!cv())return;const e=performance.now();if(e-jh<Yh){Mp();return}jh=e;let t=!1;for(const[r,n]of cd()){if(!r||r.isContextLost()||(n?n.atlasTex:$t))continue;const i=Sc(r,Qt);i&&(n?n.atlasTex=i:$t=i,t=!0)}t&&$h()};x.glyphPut=(e,t,r)=>{if(!ze||ze.key!==e)return!1;ld();const n=Math.floor(r/4096);if(n<0||n>=Qt||t+ze.pw>4096||r-n*4096+ze.ph>4096)return ze=null,!1;if(re==="webgpu"){const u=at()?kv(t,r,ze.img):!1,d=ze.pw,p=ze.ph;if(ze=null,!u)return od(),!1;const _=Dt[n];return _[0]=Math.min(4096,Math.max(_[0],t+d)),_[1]=Math.min(4096,Math.max(_[1],r-n*4096+p)),!0}const i=!!ze.color;let o=Hh(a,$t,t,r,ze.img,i);if(Mn)for(let u=0;u<nt;u++){const d=ae[u];u!==te&&d&&!d.closed&&d.gl&&(Hh(d.gl,d.atlasTex,t,r,ze.img,i)||(o=!1))}const l=ze.pw,s=ze.ph;if(ze=null,!o)return od(),!1;const f=Dt[n];return f[0]=Math.min(4096,Math.max(f[0],t+l)),f[1]=Math.min(4096,Math.max(f[1],r-n*4096+s)),!0},x.glyphPicture=(e,t)=>{if(!ze||ze.key!==e)return!1;const r=ze.pw*ze.ph;if(t.length<r*4)return!1;const n=ze.img.data;for(let i=0;i<r*4;i+=4){const o=n[i+3];ze.color?(t[i]=Math.round(n[i]*o/255),t[i+1]=Math.round(n[i+1]*o/255),t[i+2]=Math.round(n[i+2]*o/255)):t[i]=t[i+1]=t[i+2]=o,t[i+3]=o}return!0};let sd=null,Qh=null,Al=null;x.atlasPut=(e,t,r,n,i)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=Qt||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(i.length<l)return!1;if(!Al||l>Al.length){let _=Al?Al.length:1024;for(;_<l;)_*=2;_>16777216&&(_=16777216),sd=new ArrayBuffer(_*4),Qh=new Uint8Array(sd),Al=new Uint32Array(sd)}for(let p=0;p<l;p++)Al[p]=(i[p]&255)*16843009>>>0;const s=Qh.subarray(0,l*4);if(re==="webgpu"){if(!at()||!Sv(e,t,r,n,s))return!1;const p=Dt[o];return p[0]=Math.min(4096,Math.max(p[0],e+r)),p[1]=Math.min(4096,Math.max(p[1],t-o*4096+n)),!0}ld();const f=(p,_)=>{if(!_||p.isContextLost()===!0)return!1;p.bindTexture(p.TEXTURE_2D_ARRAY,_);try{p.texSubImage3D(p.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,p.RGBA,p.UNSIGNED_BYTE,s)}catch{return!1}return!0};let u=f(a,$t);if(Mn)for(let p=0;p<nt;p++){const _=ae[p];p!==te&&_&&!_.closed&&_.gl&&!f(_.gl,_.atlasTex)&&(u=!1)}if(!u)return!1;const d=Dt[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const cd=()=>{const e=[[a,null]];if(Mn)for(let t=0;t<nt;t++){const r=ae[t];t!==te&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),$f)},x.atlasPagesNow=e=>e?1:Qt,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===Qt)return!0;if(t<1||t>x.atlasPagesMost(!1))return!1;if(re==="webgpu"){if(!at()||!Dv(t))return!1;for(Qt=t,Dt.length=Math.min(Dt.length,t);Dt.length<t;)Dt.push([0,0]);return!0}const r=Math.min(t,Qt),n=[];let i=!0;for(const[l,s]of cd()){if(!l||l.isContextLost())continue;const f=s?s.atlasTex:$t,u=Sc(l,t);if(!u){i=!1;break}if(f&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let _=0;_<r;_++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,f,0,_),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,_,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(n.push([l,s,u,f]),l.getError()!==l.NO_ERROR){i=!1;break}}if(!i){for(const[l,,s]of n)l.deleteTexture(s);return!1}let o=!1;for(const[l,s,f,u]of n)s?s.atlasTex=f:$t=f,u?l.deleteTexture(u):o=!0;for(Qt=t,Dt.length=Math.min(Dt.length,t);Dt.length<t;)Dt.push([0,0]);return o&&$h(),!0},window.__mbref={};let Pa=null,vn=null,bn=null;const Jh=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,n)=>{Pa=document.createElement("canvas"),Pa.width=Math.round(e*r),Pa.height=Math.round(t*r),vn=Pa.getContext("2d"),vn.fillStyle=Jh(n),vn.fillRect(0,0,Pa.width,Pa.height),vn.scale(r,r)},x.refText=(e,t,r,n,i,o,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!vn)return;vn.font=xl(t,r,n),vn.fillStyle=Jh(l),vn.textBaseline="alphabetic",vn.fillText(e,i,o);const f=vn.measureText(e);s[0]=f.width,s[1]=-f.actualBoundingBoxLeft,s[2]=-f.actualBoundingBoxAscent,s[3]=f.actualBoundingBoxRight,s[4]=f.actualBoundingBoxDescent},x.refEnd=e=>Pa?(window.__mbref[e]=Pa.toDataURL("image/png"),Pa=vn=null,!0):!1,x.refFrame=e=>(bn=e,!0);let so=!1,qn=!1,Ca=!1,Ml=0,Ff=0,Lf=20,Xn=null,kl=null;function fv(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,i=r.slice(n,t);if(!i)return 0;try{const o=ra.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(kl||(kl=Le.createElement("canvas")?.getContext?.("2d")||null),kl&&typeof kl.measureText=="function"){kl.font=l;let s=i;if(i.includes("	")){s="";for(const f of i)s+=f==="	"?" ".repeat(8-s.length%8):f}return Math.round(kl.measureText(s).width)}}catch{}return e.scrollLeft||0}let vi="";function Zh(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const Pf=()=>Qs===4&&cr?cr:$e,Sl=e=>e!=null&&(e===$e||cr!=null&&e===cr);x.setIme=(e,t,r,n,i,o,l,s)=>{so=e;const f=Pf(),u=f===$e?cr:$e;if(e&&qn&&Le.activeElement===f?Xn=[t,r,i]:(Xn=null,Ml=t,Ff=r,Lf=i,f===$e&&f.style.width&&(f.style.width=""),f.style.left=`${t}px`,f.style.top=`${r}px`,f.style.height=`${i}px`),u&&(u.value&&(u.value=""),Le.activeElement===u&&(Js=!0,u.blur(),Js=!1)),e&&!qn){const d=f.value!==o||f.selectionStart!==l||f.selectionEnd!==s;f.value!==o&&(f.value=o),(f.selectionStart!==l||f.selectionEnd!==s)&&f.setSelectionRange(l,s),d&&typeof f.scrollWidth=="number"&&(l===0&&s===0?(f.scrollTop=0,f.scrollLeft=0):l===o.length&&s===o.length&&(f.scrollTop=f.scrollHeight,f.scrollLeft=f.scrollWidth)),vi=o}e||(qn=!1,Ca=!1,Xn=null,$e&&$e.style&&($e.style.width=""),cr&&cr.value&&(cr.value="",f===cr&&(vi="")),Sl(Le.activeElement)&&Le.activeElement.blur()),e&&Le.activeElement!==f&&f.focus({preventScroll:!0})};const e_=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let Qs=0,Js=!1;x.imeAction=e=>{const t=e_[e]?e:0;if(t===Qs)return;const r=Pf();Qs=t;const n=Pf(),i=e_[t];for(const o of["inputmode","enterkeyhint","autocorrect"])i[o]?n.setAttribute(o,i[o]):n.removeAttribute(o);r!==n&&(qn=!1,Ca=!1,Xn=null,r&&r.style&&(r.style.width=""),r.value="",vi=""),Le.activeElement===r&&(qn=!1,Ca=!1,Xn=null,r&&r.style&&(r.style.width=""),Js=!0,r.blur(),Js=!1)};function uv(e,t,r){const n=Math.min(e.length,t.length);let i=t.length-r;if(i>e.length||!e.endsWith(t.slice(r)))for(i=0;i<n&&e[e.length-1-i]===t[t.length-1-i];)i++;let o=0;for(;o<n-i&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,i>0&&(t.charCodeAt(t.length-i)&64512)===56320&&i--,[o,e.length-i,t.slice(o,t.length-i)]}function Cf(e){if(!ta){const t=$.getBoundingClientRect();Ql=t.left,Jl=t.top,ta=!0}return[e.clientX-Ql,e.clientY-Jl]}function t_(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function dv(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,n=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(n)?e:e+(r-n)}let fd=-1;function Ua(e,t,r,n,i){const[o,l]=Cf(t),s=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;fd=s>0?dv(s,i!==void 0?i:t_(t)):s;try{ye.pointer(e,o,l,r)}finally{fd=-1}}const r_=()=>{const e=ra.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Dl=null;function n_(e=window,t=0){const r=(R,F,K,G)=>R.addEventListener(F,oe=>Se(t,()=>K(oe)),G),n=()=>!!ye&&!H&&re!=="pending"&&re!=="none"&&(Li||!fc()||_t),i=(R,F,K,G)=>R.addEventListener(F,oe=>Se(t,()=>{n()&&K(oe)}),G),o=i,l=(R,F)=>F?typeof R=="boolean"?{capture:R,signal:F}:R?{...R,signal:F}:{signal:F}:R,s=R=>R.pointerType==="touch",f=R=>(R.shiftKey?1:0)|(R.ctrlKey?2:0)|(R.altKey?4:0)|(R.metaKey?8:0),u=(R,F=!1)=>{Il=R,Li&&ye&&(F||R!==Hf)&&ye.key(0,R)},d=(R,F)=>{const K=G=>G.button===2?2:G.button===1?3:0;i(R,"pointerdown",G=>{G.preventDefault(),u(f(G));const oe=R===$?$:Ea||R,le=G.pointerId|0;if(yr.set(le,{isTouch:s(G),el:oe}),oe&&typeof oe.setPointerCapture=="function")try{oe.setPointerCapture(G.pointerId)}catch{}s(G)?(Ua(10,G,G.pointerId),r_()&&Nd()):(G.button===0||G.button===1||G.button===2)&&Ua(0,G,K(G)),so&&Pf().focus({preventScroll:!0})},l(void 0,F)),i(R,"pointermove",G=>{if(s(G)){const oe=typeof G.getCoalescedEvents=="function"?G.getCoalescedEvents():null;if(oe&&oe.length>0)for(let le=0;le<oe.length;le++)Ua(le+1<oe.length?14:11,oe[le],G.pointerId,G.timeStamp,t_(G));else Ua(11,G,G.pointerId)}else Ua(1,G,0)},l(void 0,F)),i(R,"pointerup",G=>{yr.delete(G.pointerId|0),s(G)?(Ua(12,G,G.pointerId),r_()&&Nd()):(G.button===0||G.button===1||G.button===2)&&Ua(2,G,K(G))},l(void 0,F)),i(R,"touchend",G=>{so&&G.cancelable&&G.preventDefault()},l({passive:!1},F)),i(R,"pointercancel",G=>(yr.delete(G.pointerId|0),s(G)?Ua(13,G,G.pointerId):Ua(3,G,0)),l(void 0,F)),i(R,"pointerleave",G=>{const oe=G.relatedTarget,le=oe===$||oe!=null&&(oe===Ea||hn.includes(oe));G.pointerType==="mouse"&&!le&&ye.pointer(7,-1,-1,0)},l(void 0,F)),r(R,"contextmenu",G=>G.preventDefault(),l(void 0,F)),r(R,"auxclick",G=>{G.button===1&&G.preventDefault()},l(void 0,F)),i(R,"wheel",G=>{const oe=G.deltaMode===1?16:G.deltaMode===2?Tt:1,[le,ge]=Cf(G),mt=(G.shiftKey?1:0)|(G.ctrlKey?18:0)|(G.altKey?4:0)|(G.metaKey?8:0);Me&&(Me.wheelUntil=performance.now()+ei),Dh=performance.now()+Fx,x.wheelKept=!0,ye.wheel(le,ge,G.deltaX*oe,G.deltaY*oe,(G.deltaMode===1?4:0)|mt<<4),(!G.ctrlKey||x.wheelKept)&&G.preventDefault()},l({passive:!1},F))};Dl=d;const p={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},_={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},h=R=>/^Key[A-Z]$/.test(R)?R.slice(3).toLowerCase():/^Digit[0-9]$/.test(R)?R.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[R]||"",g=new Set(["r","w","t","n","l","q","v"]),y=new Set(["Shift","Control","Alt","Meta","OS"]),m=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),v=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),A=new Map;Rd.set(t,A);const b=new Map,w=R=>{y.has(R.key)&&u(f(R),!0)};i(e,"keydown",R=>{if((R.key==="Meta"||R.key==="OS")&&Ri()===8){for(const F of A.values())F.meta=!0;for(const F of b.values())F.meta=!0}else if(!m.has(R.key)&&!v.has(R.code)){const F=R.code||R.key;F&&(A.set(F,{meta:!!R.metaKey}),Td=Td+1&2147483647)}w(R)},!0),i(e,"keyup",w,!0);const E=R=>ve?.(a1,0,R?1:0),T=(R,F,K)=>{F&&R&&b.set(R.code||R.key,{code:F,meta:!!R.metaKey}),ye.key(F,K)},M=(R,F)=>{ye.key(R,F),ve?.(_c,R,F)},k=()=>{if(A.clear(),E(!1),b.size){const R=[...b.values()];b.clear();for(const F of R)ve?.(_c,F.code,0)}u(0,!0)};i(e,"keyup",R=>{if(R.key==="Meta"||R.key==="OS"){if(Ri()===8)for(const[G,oe]of A)oe.meta&&A.delete(G)}else{const G=R.code||R.key;G&&A.delete(G)}if(R.code==="Space"&&E(!1),R.isComposing||R.keyCode===229)return;if(R.key==="Meta"||R.key==="OS"){if(Ri()===8){const G=f(R),oe=[];for(const[le,ge]of b)ge.meta&&(b.delete(le),oe.push(ge.code));for(const le of oe)ve?.(_c,le,G)}return}const F=R.code||R.key;R.key==="ContextMenu"&&(Sl(R.target)||!R.target?.isContentEditable&&!["INPUT","TEXTAREA","SELECT"].includes(R.target?.tagName))&&R.preventDefault();const K=b.get(F);K&&(b.delete(F),ve?.(_c,K.code,f(R)))},!0),r(e,"contextmenu",R=>{!R.target?.isContentEditable&&!["INPUT","TEXTAREA","SELECT"].includes(R.target?.tagName)&&R.preventDefault()}),r(e,"blur",k);let D=0,S=!1,P=NaN,Q=NaN,W=null;const X=R=>{const F=R.dataTransfer&&R.dataTransfer.types;return F?typeof F.contains=="function"&&!Array.isArray(F)?F.contains("Files"):Array.from(F).includes("Files"):!1},N=R=>{R.wid=t,x.post("invar.drop",JSON.stringify(R),null)},q=R=>{S=!0;const[F,K]=Cf(R);if(F===P&&K===Q)return;P=F,Q=K;const G=JSON.stringify({type:"over",x:F,y:K,wid:t});if(W&&zt.length>0&&zt[zt.length-1]===W){W[1]=G,W[3]=hc("invar.drop")+hc(G);return}const oe=zt.length;x.post("invar.drop",G,null),W=zt.length===oe+1?zt[oe]:null},U=R=>{const F=S;D=0,S=!1,P=NaN,Q=NaN,W=null,F&&R&&N({type:"left"})};r(e,"dragenter",R=>{X(R)&&(R.preventDefault(),D++,q(R))}),r(e,"dragover",R=>{if(X(R)){if(R.preventDefault(),R.dataTransfer)try{R.dataTransfer.dropEffect="copy"}catch{}q(R)}}),r(e,"dragleave",R=>{S&&(D=Math.max(0,D-1),D===0&&U(!0))}),r(e,"drop",R=>{if(!X(R)){U(!0);return}R.preventDefault(),U(!1);const[F,K]=Cf(R),G=x.dropFiles(R.dataTransfer);G>0?N({type:"drop",x:F,y:K,pick:G,paths:[]}):N({type:"left"})}),r(e,"blur",()=>U(!0)),r(e,"pagehide",()=>{A.clear(),Rd.delete(t)}),r(Le,"visibilitychange",()=>{Le.hidden&&k()});const B=R=>Ri()===8?R.metaKey:R.ctrlKey,Y=(R,F)=>B(R)&&(g.has(F)&&!(F==="l"&&R.shiftKey)||!R.altKey&&!(R.ctrlKey&&R.metaKey)&&["+","=","-","0"].includes(F)),V=R=>{if(Ri()!==8||!R.ctrlKey||R.metaKey)return 0;const F=/^[a-z]$/i.test(R.key)?R.key.toLowerCase():/^Key[A-Z]$/.test(R.code)?R.code.slice(3).toLowerCase():R.key;return R.altKey?{b:20,f:21}[F]||0:R.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(F)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[F]||0},ne=[$e,cr].filter(Boolean);for(const R of ne)r(R,"contextmenu",F=>F.preventDefault()),o(R,"keydown",F=>{if(F.isComposing||F.keyCode===229)return;const K=f(F);if(Ti&&_[F.key]){T(F,_[F.key],K),F.preventDefault();return}if(Ti&&(F.metaKey||F.ctrlKey||F.altKey)&&!p[F.key]){if(F.getModifierState?.("AltGraph")&&!F.metaKey)return;const ge=F.key.length===1&&F.key.charCodeAt(0)>=32&&F.key.charCodeAt(0)<127?F.key.toLowerCase():h(F.code);ge&&!Y(F,ge)&&(T(F,1e3+ge.charCodeAt(0),K),F.preventDefault());return}if(!Ti&&Ri()===8&&F.ctrlKey&&!F.altKey&&!F.metaKey&&!F.shiftKey&&F.key.toLowerCase()==="o"){T(F,7,1),ye.key(3,0),F.preventDefault();return}const G=!Ti&&V(F);if(G){T(F,G,F.shiftKey?1:0),F.preventDefault();return}if((F.metaKey||F.ctrlKey)&&!p[F.key]){const le=F.key.toLowerCase(),ge=B(F)?{a:12,c:13,x:14}[le]:void 0;ge?(T(F,ge,K),F.preventDefault()):le.length===1&&!Y(F,le)&&(T(F,1e3+le.charCodeAt(0),K),F.preventDefault());return}if(!Ti&&F.key==="F10"&&K===1){T(F,51,K),F.preventDefault();return}const oe=p[F.key];oe&&(T(F,oe,K),F.preventDefault())});i(e,"keydown",R=>{const F=R===Bf;if(F&&(Bf=null),R.defaultPrevented&&!F||Sl(R.target)||so||R.isComposing||R.keyCode===229||R.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(R.target?.tagName)||!Ti&&R.altKey&&!R.shiftKey&&!R.ctrlKey&&!R.metaKey&&R.key==="ArrowLeft"&&p_(R))return;const K=f(R);if(!Ti&&R.key==="F10"&&K===1){T(R,51,K),R.preventDefault();return}const G=p[R.key];if(G){T(R,G,K),R.preventDefault();return}const oe=R.key.length===1?R.key.toLowerCase():"";if(!oe||Y(R,oe))return;R.code==="Space"&&!R.repeat&&E(!0);const le=B(R)?{a:12,c:13,x:14}[oe]:void 0;T(R,le??1e3+oe.charCodeAt(0),K),R.preventDefault()}),i(e,"mouseup",R=>{R.button===3&&p_(R)});for(const R of ne)o(R,"input",F=>{if(F.isComposing||qn)return;const K=vi,G=R.value;vi=G;const[oe,le,ge]=uv(K,G,R.selectionStart);if(oe===le&&ge===`
`){M(7,0);return}le>oe&&ye.text(3,"",oe,le),(le>oe||ge)&&ye.text(0,ge,0,0)});for(const R of ne)r(R,"blur",()=>{!Js&&so&&Gf()>0&&!Sl(Le.activeElement)&&(ye.text(7,"",0,0),x.requestFrame())});const me=R=>{const F=[...R.clipboardData?.files||[]];if(F.length)Ad={files:F,text:R.clipboardData.getData("text/plain")||""},M(1118,Ri());else{const K=R.clipboardData?.getData("text/plain")||"";if(K&&Sl(R.target))ye.text(0,K,0,0);else if(K)return}R.preventDefault()};for(const R of ne)o(R,"paste",me);i(e,"paste",R=>{Sl(R.target)||me(R)});for(const R of ne)o(R,"compositionstart",()=>{if(qn=!0,Ca=!1,Xn=null,R===$e){const F=fv(R),K=Math.max(R.scrollWidth||0,F)+1024;R.style.left=`${Ml-F}px`,R.style.width=`${K}px`,R.scrollLeft=0}}),o(R,"compositionupdate",F=>{const K=F.data||"";K&&(Ca=!0),ye.text(1,K,K.length,0)});for(const R of ne)o(R,"compositionend",F=>{const K=Ca;qn=!1,Ca=!1;const G=Xn;if(Xn=null,R===$e&&(R.style.width=""),G&&(F.data||!K)){const[oe,le,ge]=G;Ml=oe,Ff=le,Lf=ge,R.style.left=`${oe}px`,R.style.top=`${le}px`,R.style.height=`${ge}px`}else R===$e&&(R.style.left=`${Ml}px`);vi=R.value,ye.text(1,"",0,0),F.data&&ye.text(0,F.data,0,0)});const se=()=>Se(t,()=>{Eo=!0,ta=!1,x.requestFrame()});r(e,"resize",se),r(e,"scroll",()=>{ta=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{ta=!1,x.requestFrame()}),r(e.visualViewport,"scroll",()=>{ta=!1,x.requestFrame()}));const ce=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),De=R=>{if(Zt)try{Zt.abort()}catch{}Zt=typeof AbortController=="function"?new AbortController:null;const F=Zt?Zt.signal:void 0;if(er){try{er.disconnect()}catch{}er=null}d(R,F),t===0?(R.addEventListener("webglcontextlost",mv,l(void 0,F)),R.addEventListener("webglcontextrestored",()=>Se(0,hv),l(void 0,F))):(R.addEventListener("webglcontextlost",K=>{K.preventDefault(),Se(t,_0)},l(void 0,F)),R.addEventListener("webglcontextrestored",()=>Se(t,()=>{ti(),Ko(),Mt=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),Ed(),x.requestFrame()}),l(void 0,F))),ce&&(er=new ce(se),er.observe(R))};if(Ha=De,De($),e.matchMedia){let R;const F=()=>{R&&R.removeEventListener("change",K),R=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),R.addEventListener("change",K)},K=()=>{F(),x.requestFrame()};F()}}const pv=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{Le.body.style.cursor=pv[e]||"default"},x.setSystemTip=e=>{const t=$||Le.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{if(n&&i.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),i.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function a_(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function i_(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function o_(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,i=r.height;if(!(n>0&&i>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(n,i),f=s.getContext("2d");if(!f)throw new Error("no 2d context");return f.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=i;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,f)=>o.toBlob(u=>u?s(u):f(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=a_(),r=i_();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=o_(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let ud=0;const bi=new Map;function l_(){if(!bi.size)return;const e=Array.from(bi.values());bi.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if(H)return 0;const t=a_(),r=i_();if(!t||!t.write||!r)return 0;let n,i;const o=new Promise((d,p)=>{n=d,i=p});o.catch(()=>{});const l=ud=ud>=1073741823?1:ud+1,s={resolveBlob:n,rejectBlob:i,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},f=d=>{if(s.doneFired||s.cancelled||H)return;s.doneFired=!0,bi.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=s.onDone;s.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,i(d),0}return bi.set(l,s),Promise.resolve(u).then(()=>f(!0),()=>f(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=bi.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||H)){r.finishCalled=!0;try{const n=o_(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(i=>{r.cancelled||H||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(i))},i=>{r.cancelled||H||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},x.clipboardImageCancel=e=>{const t=bi.get(e);t&&(bi.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let Vt=null,s_=[];x.textMenuOwn=e=>{s_=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,n,i,o)=>{if(!e){Vt&&(Vt.remove(),Vt=null);return}if(!Vt){Vt=document.createElement("div"),Vt.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])Vt.addEventListener(d,p=>p.stopPropagation());document.body.append(Vt)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>ye.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>ye.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,Ri())],[8,l?"\u5168\u9009":"Select all",()=>ye.key(12,0)],...s_.map((d,p)=>[64,d,()=>ye.key(60+p,0)])];Vt.replaceChildren();for(const[d,p,_]of s){if(!(o&d)||!p)continue;const h=document.createElement("button");h.textContent=p,h.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",h.addEventListener("click",g=>{g.stopPropagation(),Vt&&(Vt.remove(),Vt=null),_(),x.requestFrame()}),Vt.append(h)}const f=$.getBoundingClientRect(),u=r-48;Vt.style.left=f.left+t+n/2+"px",Vt.style.top=f.top+(u>=8?u:r+i+12)+"px"};const c_=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!c_)return-1;const r=c_.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Ud&&t.splice(0,t.length-Ud)},x.benchMode=()=>Number(rc.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>fd;const dd=new Map,wi=new Map,Uf=[],f_=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=dd.get(e);if(!t&&(t=matchMedia(e),dd.set(e,t),t)){const r=n=>{wi.set(e,!!(n&&"matches"in n?n.matches:t.matches)),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),wi.set(e,!!t.matches),Uf.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),wi.set(e,!!t.matches),Uf.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var u_=()=>{for(const e of Uf)e();Uf.length=0,dd.clear(),wi.clear()};if(x.mediaMatches=e=>{if(wi.has(e))return wi.get(e);const t=f_(e);return wi.has(e)?wi.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])f_(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let pd=null,d_=!1;x.setBack=e=>{pd=e},x.backEnabled=e=>{d_=e};const p_=e=>!pd||!d_?!1:(e.preventDefault(),pd(2,0,1,0),!0);let Fl=null,Ll=!1;const mv=e=>{e.preventDefault(),Kc(!0),Se(0,_0),Fl&&requestAnimationFrame(()=>Fl.restoreContext())},hv=()=>{if(Qt=1,Dt=[[0,0]],Mn)for(let e=0;e<nt;e++){const t=ae[e];e===te||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Sc(t.gl,1))}ti(),Ko(),st.clear();for(const e of fn.values())e.prog=null;Ds=null,Jo=null,Zo=null,el=null,tl=null,rl=null,ct=null,Mt=-1,gr();for(const e of Nt.values())e.tex=null,ul(e);for(const[e,t]of Ke)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Ui.delete(He+":"+e),t.pdf?Xu(e,t):Ef(e,t.bytes||t.blob,t.maxPx));Fl=null,Ll=!0,ve&&ve(f0,0,0),x.requestFrame()};x.drive=e=>Ve.drive(e);const _v=4*1024*1024;let C=null,I=0,md=42;const or=new Map;let m_=1;const h_=typeof TextDecoder<"u"?new TextDecoder:null,hd=e=>{if(h_)return h_.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let co=null;function gv(){if(C)return Promise.resolve(C);if(co)return co;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=tc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),co=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const i=new Uint8Array(n,0,4);return i[0]!==0||i[1]!==97||i[2]!==115||i[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const i=n.instance.exports,o=i.ghostty_alloc(0,4096);if(!o)return null;C=i,I=o;try{const l=i.ghostty_type_json(),s=new Uint8Array(i.memory.buffer);let f=l;for(;s[f]!==0;)f++;const d=JSON.parse(hd(s.subarray(l,f)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(md=d)}catch{}return C}).then(n=>(n||(co=null),n)).catch(()=>(co=null,null)),co}catch{return co=null,Promise.resolve(null)}}function __(e){const t=new DataView(C.memory.buffer),r=new Uint8Array(C.memory.buffer),n=I+440,i=l=>(t.setUint16(n,l,!0),r[n+2]=0,C.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return i(1)&&(o|=1),i(2004)&&(o|=2),r[I]=0,C.ghostty_terminal_get(e.term,11,I)===0&&r[I]!==0&&(o|=4),t.setInt32(I,0,!0),C.ghostty_terminal_get(e.term,6,I)===0&&t.getInt32(I,!0)===1&&(o|=8),i(1007)&&(o|=16),i(1004)&&(o|=32),C.ghostty_terminal_get(e.term,31,I+112)===0&&(o|=64),r[I]=1,(C.ghostty_terminal_get(e.term,32,I)!==0||r[I]!==0)&&(o|=128),o}function g_(e,t){if(!C)return null;const r=e>0?e:1,n=t>0?t:1;if(C.ghostty_terminal_new(0,I,r,n)!==0)return null;const i=new DataView(C.memory.buffer).getUint32(I,!0);if(C.ghostty_render_state_new(0,I)!==0)return C.ghostty_terminal_free(i),null;const o=new DataView(C.memory.buffer).getUint32(I,!0);if(C.ghostty_render_state_row_iterator_new(0,I)!==0)return C.ghostty_render_state_free(o),C.ghostty_terminal_free(i),null;const l=new DataView(C.memory.buffer).getUint32(I,!0);if(C.ghostty_render_state_row_cells_new(0,I)!==0)return C.ghostty_render_state_row_iterator_free(l),C.ghostty_render_state_free(o),C.ghostty_terminal_free(i),null;const s=new DataView(C.memory.buffer).getUint32(I,!0);new DataView(C.memory.buffer).setUint32(I,_v,!0),C.ghostty_terminal_set(i,28,I);let f=0,u=0;return C.ghostty_mouse_encoder_new(0,I)===0&&(f=new DataView(C.memory.buffer).getUint32(I,!0),new Uint8Array(C.memory.buffer)[I]=1,C.ghostty_mouse_encoder_set(f,5,I)),C.ghostty_mouse_event_new(0,I)===0&&(u=new DataView(C.memory.buffer).getUint32(I,!0)),{term:i,render:o,rowIt:l,cells:s,mouse:f,mouseEv:u}}function x_(e,t){const r=t.length;if(r<=2816)new Uint8Array(C.memory.buffer).set(t,I+1280),C.ghostty_terminal_vt_write(e.term,I+1280,r);else{const n=C.ghostty_alloc(0,r);if(!n)return;new Uint8Array(C.memory.buffer).set(t,n),C.ghostty_terminal_vt_write(e.term,n,r),C.ghostty_free(0,n,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!C){const l=m_++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return or.set(l,s),gv().then(f=>{const u=or.get(l);if(!u||!u.pending)return;const d=f?g_(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,x.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let _=0;_<p.length;_++){const h=p[_];h.op==="write"?x_(u,h.data):h.op==="resize"?(C.ghostty_terminal_resize(u.term,h.cols,h.rows,h.cw,h.ch),u.mouseSynced=!1):h.op==="scroll"&&v_(u,h.kind,h.value)}x.requestFrame()}),l}const i=g_(r,n);if(!i)return 0;const o=m_++;return or.set(o,{...i,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},x.termWrite=(e,t)=>{const r=or.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}C&&x_(r,t)}},x.termResize=(e,t,r,n,i)=>{const o=or.get(e);if(!o||o.closed)return;const l=t>0?t:1,s=r>0?r:1,f=n>0?n:8,u=i>0?i:16;if(o.pending){o.cols=l,o.rows=s,o.pendingOps.push({op:"resize",cols:l,rows:s,cw:f,ch:u});return}C&&(C.ghostty_terminal_resize(o.term,l,s,f,u),o.mouseSynced=!1)},x.termModes=e=>{const t=or.get(e);return t&&t.closed?-1:t&&!t.pending&&C?__(t):0},x.termFrame=(e,t)=>{const r=or.get(e);if(!r||r.pending||r.closed||!C||C.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);t&1&&(n.setInt32(I,2,!0),C.ghostty_render_state_set(r.render,1,I)),C.ghostty_render_state_get(r.render,1,I);const o=n.getUint16(I,!0);C.ghostty_render_state_get(r.render,2,I);const l=n.getUint16(I,!0);C.ghostty_render_state_get(r.render,3,I);const s=n.getInt32(I,!0);i[I]=0,C.ghostty_render_state_get(r.render,11,I);const f=i[I]!==0;i[I]=0,C.ghostty_render_state_get(r.render,14,I);const u=i[I]!==0;i[I]=0,C.ghostty_render_state_get(r.render,12,I);const d=i[I]!==0;n.setInt32(I,1,!0),C.ghostty_render_state_get(r.render,10,I);const p=n.getInt32(I,!0);let _=0,h=0,g=!1;u&&(C.ghostty_render_state_get(r.render,15,I),_=n.getUint16(I,!0),C.ghostty_render_state_get(r.render,16,I),h=n.getUint16(I,!0),i[I]=0,C.ghostty_render_state_get(r.render,17,I),g=i[I]!==0);const y=C.ghostty_terminal_get(r.term,18,I)===0,m=y?i[I]:0,v=y?i[I+1]:0,A=y?i[I+2]:0,b=C.ghostty_terminal_get(r.term,19,I)===0,w=b?i[I]:0,E=b?i[I+1]:0,T=b?i[I+2]:0,M=C.ghostty_terminal_get(r.term,20,I)===0,k=M?i[I]:0,D=M?i[I+1]:0,S=M?i[I+2]:0;let P=0;f&&u&&(P|=1),d&&(P|=2),g&&(P|=4),M&&(P|=8),y&&(P|=16),b&&(P|=32);const Q=__(r);n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);const W=I+16;n.setBigUint64(W,0n,!0),n.setBigUint64(W+8,0n,!0),n.setBigUint64(W+16,0n,!0),C.ghostty_terminal_get(r.term,9,W);const X=Number(n.getBigUint64(W,!0)&0xffffffffn)>>>0,N=Number(n.getBigUint64(W+8,!0)&0xffffffffn)>>>0,q=Number(n.getBigUint64(W+16,!0)&0xffffffffn)>>>0;let U=r.buf,B=0;const Y=ge=>{if(B+ge<=U.length)return;let mt=U.length*2;for(;mt<B+ge;)mt*=2;const Hn=new Uint8Array(mt);Hn.set(U.subarray(0,B)),U=r.buf=Hn},V=ge=>{Y(1),U[B++]=ge&255},ne=ge=>{Y(2),U[B++]=ge&255,U[B++]=ge>>>8&255},me=ge=>{Y(4),U[B++]=ge&255,U[B++]=ge>>>8&255,U[B++]=ge>>>16&255,U[B++]=ge>>>24&255};V(1),V(s===2?2:s===1?1:0),ne(o),ne(l),ne(_),ne(h),V(p>=0&&p<=3?p:1),V(P),ne(Q),V(m),V(v),V(A),V(w),V(E),V(T),V(k),V(D),V(S),V(0),me(X),me(N),me(q);const se=B;ne(0),me(0);let ce=0,De=!1;const R=I+512,F=I+256,K=I+160,G=I+176,oe=I+192,le=BigInt(md);if(s!==0&&(n.setUint32(I,r.rowIt,!0),C.ghostty_render_state_get(r.render,4,I)===0))for(;C.ghostty_render_state_row_iterator_next_dirty(r.rowIt,I);){n=new DataView(C.memory.buffer),i=new Uint8Array(C.memory.buffer);const ge=n.getUint16(I,!0);n.setUint32(F,8,!0);let mt=65535,Hn=65535;C.ghostty_render_state_row_get(r.rowIt,4,F)===0&&(mt=n.getUint16(F+4,!0),Hn=n.getUint16(F+6,!0)),ne(ge),ne(mt),ne(Hn);const Vn=B;ne(0);let O=0;if(n.setUint32(I,r.cells,!0),C.ghostty_render_state_row_get(r.rowIt,3,I)===0){let z=0;for(;C.ghostty_render_state_row_cells_next(r.cells);){const j=z++;let J=0;if(C.ghostty_render_state_row_cells_get(r.cells,1,I)===0){const Ia=n.getBigUint64(I,!0);J=Number(Ia>>le&3n)}if(J===2||J===3)continue;n.setUint32(G,oe,!0),n.setUint32(G+4,64,!0),n.setUint32(G+8,0,!0);let pe=C.ghostty_render_state_row_cells_get(r.cells,9,G)===0?n.getUint32(G+8,!0):0;pe===1&&i[oe]===32&&(pe=0),pe>64&&(pe=64),i.fill(0,K,K+16),C.ghostty_render_state_row_cells_get(r.cells,2,K);const de=n.getUint16(K+12,!0)&2047,he=C.ghostty_render_state_row_cells_get(r.cells,6,I)===0,ue=he?i[I]:0,Ie=he?i[I+1]:0,tt=he?i[I+2]:0,we=C.ghostty_render_state_row_cells_get(r.cells,5,I)===0,Yt=we?i[I]:0,fo=we?i[I+1]:0,wn=we?i[I+2]:0;let Wr=!1,jt=0,sr=0,bt=0;const Mi=i[K+8];if(Mi===2)jt=i[K+9],sr=i[K+10],bt=i[K+11],Wr=!0;else if(Mi===1&&(De||(De=C.ghostty_render_state_get(r.render,9,R)===0),De)){const Ia=i[K+9]*3;jt=i[R+Ia],sr=i[R+Ia+1],bt=i[R+Ia+2],Wr=!0}if(pe===0&&!we&&(de&2e3)===0)continue;let Yn=de;he&&(Yn|=2048),we&&(Yn|=4096),Wr&&(Yn|=8192),ne(j),V(J===1?2:1),V(pe),ne(Yn),he&&(V(ue),V(Ie),V(tt)),we&&(V(Yt),V(fo),V(wn)),Wr&&(V(jt),V(sr),V(bt)),pe>0&&(Y(pe),U.set(i.subarray(oe,oe+pe),B),B+=pe),O++}}U[Vn]=O&255,U[Vn+1]=O>>>8&255,ce++}return C.ghostty_render_state_clean(r.render),U[se]=ce&255,U[se+1]=ce>>>8&255,U.slice(0,B)};function v_(e,t,r){const n=I+88,i=new DataView(C.memory.buffer);if(new Uint8Array(C.memory.buffer).fill(0,n,n+24),t===0)i.setInt32(n,2,!0),i.setInt32(n+8,r|0,!0);else if(t===1)i.setInt32(n,0,!0);else if(t===2)i.setInt32(n,1,!0);else if(t===3)i.setInt32(n,3,!0),i.setUint32(n+8,r>0?r>>>0:0,!0);else return;C.ghostty_terminal_scroll_viewport(e.term,n)}x.termScroll=(e,t,r)=>{const n=or.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}C&&v_(n,t,r)}},x.termSelect=(e,t,r,n,i,o)=>{const l=or.get(e);if(!l||l.pending||l.closed||!C)return 0;const s=I+112;if(t===0)return l.dragActive=!1,C.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(C.memory.buffer).fill(0,s,s+20),C.ghostty_terminal_select_all(l.term,s)===0&&C.ghostty_terminal_set(l.term,22,s)===0?1:0;const f=new DataView(C.memory.buffer),u=new Uint8Array(C.memory.buffer);C.ghostty_terminal_get(l.term,1,I);const d=Math.max(1,f.getUint16(I,!0));C.ghostty_terminal_get(l.term,2,I);const p=Math.max(1,f.getUint16(I,!0)),_=(w,E)=>w<=0?0:w>=E?E-1:w|0,h=_(r,d),g=_(n,p),y=_(i,d),m=_(o,p),v=I+40,A=I+64,b=I+136;if(u.fill(0,v,v+48),f.setInt32(v,1,!0),f.setUint16(v+8,h,!0),f.setUint32(v+12,g,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,b,b+24),C.ghostty_terminal_grid_ref(l.term,v,b+4)!==0?0:(f.setUint32(b,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?C.ghostty_terminal_select_word(l.term,b,s):C.ghostty_terminal_select_line(l.term,b,s))===0&&C.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const w=I+16;f.setBigUint64(w+8,0n,!0),C.ghostty_terminal_get(l.term,9,w);const E=Number(f.getBigUint64(w+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=h,l.dragScreenY0=E+g,l.dragActive=!0}return u.fill(0,v,v+48),f.setInt32(v,2,!0),f.setUint16(v+8,l.dragScreenX0,!0),f.setUint32(v+12,l.dragScreenY0>>>0,!0),f.setInt32(A,1,!0),f.setUint16(A+8,y,!0),f.setUint32(A+12,m,!0),u.fill(0,s,s+20),C.ghostty_terminal_grid_ref(l.term,v,s)!==0||C.ghostty_terminal_grid_ref(l.term,A,s+8)!==0?0:C.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function xv(e,t){if(C.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(C.memory.buffer),n=new Uint8Array(C.memory.buffer);if(r.setUint32(I,e.rowIt,!0),C.ghostty_render_state_get(e.render,4,I)!==0)return"";const i=I+256,o=I+176,l=I+192,s=BigInt(md),f=[];for(;C.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(C.memory.buffer),n=new Uint8Array(C.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(i,8,!0),C.ghostty_render_state_row_get(e.rowIt,4,i)!==0)continue;u=r.getUint16(i+4,!0),d=r.getUint16(i+6,!0)}if(r.setUint32(I,e.cells,!0),C.ghostty_render_state_row_get(e.rowIt,3,I)!==0)continue;let p=0,_="";for(;C.ghostty_render_state_row_cells_next(e.cells);){const h=p++;if(h<u||h>d)continue;if(C.ghostty_render_state_row_cells_get(e.cells,1,I)===0){const y=Number(r.getBigUint64(I,!0)>>s&3n);if(y===2||y===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const g=C.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;_+=g>0?hd(n.subarray(l,l+Math.min(g,64))):" "}f.push(_.replace(/ +$/,""))}for(;!t&&f.length>0&&f[f.length-1]==="";)f.pop();return f.join(`
`)}x.termText=(e,t)=>{const r=or.get(e);if(!r||r.pending||r.closed||!C)return"";const n=I+112;if(t!==0&&C.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&C.ghostty_formatter_terminal_new&&C.ghostty_formatter_terminal_new(0,I,r.term)===0){let i=new DataView(C.memory.buffer),o=new Uint8Array(C.memory.buffer);const l=i.getUint32(I,!0);o[I]=1,C.ghostty_formatter_set(l,3,I),C.ghostty_formatter_set(l,2,I),C.ghostty_formatter_set(l,4,n);let s="";if(C.ghostty_formatter_format_alloc(l,0,I,I+4)===0){i=new DataView(C.memory.buffer),o=new Uint8Array(C.memory.buffer);const f=i.getUint32(I,!0),u=i.getUint32(I+4,!0);f&&u&&(s=hd(o.subarray(f,f+u))),C.ghostty_free(0,f,u)}return C.ghostty_formatter_free(l),s}return xv(r,t!==0)},x.termMouse=(e,t,r,n,i,o,l,s,f,u)=>{const d=or.get(e);if(!d||d.pending||d.closed||!C||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(C.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(C.memory.buffer),_=new Uint8Array(C.memory.buffer);_[I]=d.mouseButtons!==0?1:0,C.ghostty_mouse_encoder_set(d.mouse,4,I);const h=I+264;_.fill(0,h,h+36),p.setUint32(h,36,!0),p.setUint32(h+4,l>0?l:1,!0),p.setUint32(h+8,s>0?s:1,!0),p.setUint32(h+12,f>0?f:1,!0),p.setUint32(h+16,u>0?u:1,!0),C.ghostty_mouse_encoder_set(d.mouse,3,h),C.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?C.ghostty_mouse_event_set_button(d.mouseEv,r):C.ghostty_mouse_event_clear_button(d.mouseEv),C.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const g=I+432;p.setFloat32(g,i<0?0:i,!0),p.setFloat32(g+4,o<0?0:o,!0),C.ghostty_mouse_event_set_position(d.mouseEv,g);const y=I+304;if(p.setUint32(I,0,!0),C.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,y,128,I)!==0)return new Uint8Array(0);const m=new DataView(C.memory.buffer).getUint32(I,!0);return m?new Uint8Array(C.memory.buffer).slice(y,y+m):new Uint8Array(0)},x.termClose=e=>{const t=or.get(e);t&&(or.delete(e),!(t.pending||t.closed||!C)&&(t.mouseEv&&C.ghostty_mouse_event_free(t.mouseEv),t.mouse&&C.ghostty_mouse_encoder_free(t.mouse),C.ghostty_render_state_row_cells_free(t.cells),C.ghostty_render_state_row_iterator_free(t.rowIt),C.ghostty_render_state_free(t.render),C.ghostty_terminal_free(t.term),or.delete(e)))};const Qv=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Jv=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,vv=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,_d=3;function Zs(e){if(e){Re&&Re.cancelPendingMipmap&&Re.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const b_=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let Oe=null,ec=null,gd=null,Pl=null;function lr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function bv(e){if(Oe)return Oe;if(typeof e!="function")return null;let t=null;try{t=e(Rv())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<b_.length;r++)if(typeof t[b_[r]]!="function")return null;return Oe=t,Oe}function w_(e,t){typeof t=="function"&&(_t||H||re==="webgl2"||re==="none"||dr&&dr.settled||(gd=e,ec=t,dr&&!dr.settled&&typeof dr.onCompanion=="function"&&dr.onCompanion(e===_d?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{w_(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&w_(e.abi,e.factory)}function wv(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(tc&&typeof URL=="function")try{const n=e?new URL(tc,e):new URL(tc),i=new URL("./host_webgpu.js",n);return n.search&&(i.search=n.search),i.href}catch{}return"./host_webgpu.js"}function y_(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,i=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&i>=64&&o>=262144}function xd(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Lt=Math.max(0,Lt-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Lt+t<=W_?(Lt+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!_t&&!H&&re==="webgpu"?(Se(0,()=>Wn("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function Cl(){if(Pl){const t=Pl;Pl=null,t({cancelled:!0})}if(!dr)return;const e=dr;if(dr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,lr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const yv=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function Nf(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function Ev(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&yv.test(r[n]))return!0}return!1}function E_(){if(dr||_t||H||!fc())return dr;const e=Nf();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const i={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};i.promise=new Promise(u=>{n=u}),i.settle=u=>{if(i.settled){u&&u.device&&lr(u.device);return}if(i.settled=!0,i.onCompanion=null,i.timer&&(clearTimeout(i.timer),i.timer=0),i.script&&(i.script.onload=null,i.script.onerror=null,i.script=null),!u||!u.ok){if(i.device){const d=i.device;i.device=null,lr(d)}u&&u.device&&lr(u.device)}n(u)},i.promise.catch(()=>{}),dr=i;let o=null,l=null,s=!1;const f=()=>{if(s||i.settled||i.cancelled||H||!o||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{i.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(i.settled||i.cancelled||H)){if(!d||!d.ok){i.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}i.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{i.settled||i.cancelled||H||i.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(i.onCompanion=u=>{if(i.settled||i.cancelled||H)return;if(!u||!u.ok||typeof u.factory!="function"){i.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=bv(u.factory);if(!d){i.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,f()},i.timer=setTimeout(()=>{i.timedOut=!0,i.timer=0,i.settle({ok:!1,reason:"wgpu-timeout"})},r),ec)i.onCompanion(gd===_d?{ok:!0,factory:ec}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")i.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=wv();if(!u)i.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");i.script=d,d.async=!0,d.src=u,d.onload=()=>{i.settled||i.cancelled||H||(ec?i.onCompanion(gd===_d?{ok:!0,factory:ec}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):i.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{i.settled||i.cancelled||H||i.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?i.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{i.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!i.settled&&!i.cancelled&&!H&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||H)return;if(!u)try{u=await e.requestAdapter({})}catch{i.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(i.settled||i.cancelled||H)return;if(!u){i.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=r0();if((!d||d==="auto")&&Ev(u)){i.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!y_(u.limits)){i.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{p=await u.requestDevice()}catch{i.settle({ok:!1,reason:"wgpu-device-error"});return}if(i.settled||i.cancelled||H){lr(p);return}if(!p){i.settle({ok:!1,reason:"wgpu-no-device"});return}if(i.device=p,p.limits&&!y_(p.limits)){i.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",h=>{const g=h&&h.error?String(h.error.message||h.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+g)});const _=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:_},f()}catch{i.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{i.settle({ok:!1,reason:"wgpu-probe-error"})}),i}function Tv(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const i=n.getContext("2d");if(!i)return null;i.drawImage(e,0,0);const l=i.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let f=0;f<s.length;f+=4){const u=l[f+3];u===255?(s[f]=l[f],s[f+1]=l[f+1],s[f+2]=l[f+2],s[f+3]=255):u===0?(s[f]=0,s[f+1]=0,s[f+2]=0,s[f+3]=0):(s[f]=(l[f]*u+127)/255|0,s[f+1]=(l[f+1]*u+127)/255|0,s[f+2]=(l[f+2]*u+127)/255|0,s[f+3]=u)}return s}catch{return null}}function Rv(){return{AD_MAX:lt,AD_PEAK_W:Lc,ATLAS:4096,BLUR_LAYERS:Dc,FRAME_SNAP_ID_MAX:vm,FRAME_SNAP_ID_MIN:xm,GLASS_SLOTS:br,H:x,INST:L,LAYER_TEX:We,MB_BLUR_2D_PX:Op,MB_BLUR_2D_SG:O0,MB_BLUR_7X7_SG:G0,MB_WINS:nt,MB_X4_SG:gs,STREAM_TEX:qr,VEIL_MAX:Dn,VEIL_SETTLE_SEC:zp,VEIL_TAU:Gp,adAdvanceCurMask:Wp,adCollectAndMatch:Xp,adFillUniforms:X0,adFinalizeFrame:H0,adNextDt:W0,bandOut:xa,bareTextBox:go,blur2dLooks:tm,blurDownsamplePlan:ko,blurParams:ds,boxHits:Vi,captureKeys:cn,closeGlassParts:Zp,computeDonorPlan:nu,customShaders:fn,cut:Z,damageBounds:jo,damageHits:As,damagePinnedSlots:Yi,destroyDeviceOnce:lr,donorEligTids:Rs,fallbackToWebGL2:Wn,finishPresent:Lu,frameBoxes:Oc,frameIndex:Yo,freeVideoPicture:cl,gadBox:Pn,ggb:ms,glassIdleTick:Cc,gmap:xt,grabLevels:Z0,grabOf:Hi,grabSame:om,blurLayerBounds:Gc,blurBitsShiftEq:Lp,grabShiftSame:lm,grad:I0,gshape:N0,guvc:Ze,images:Ke,inWin:Se,invalidateWgpuSurfaces:$0,isRedundantClearRect:iu,isSimpleRect:Ss,isWgpuActive:at,layers:st,liquidKindFor:yc,mbBands:gm,meshExactInt:ui,mipCount:cs,outsideCut:ru,plainBlurBits:Fp,plainClip:os,progLevelPx:R0,rememberCapture:Ms,resetsGlassBinding:J0,rtH:en,rtScale:An,rtW:Zr,shiftStretched:Bc,shotAt:it,slotGone:Na,slotsForget:Ei,slotsInvalidate:Kp,slotsInvalidateLayer:Wo,streams:Nt,takeParts:Jp,texSourceOf:$i,underSame:fm,underShiftSame:sm,underTake:eu,veilAssign:q0,views:be,webglBackend:Nc,webglGlassLightAngle:jp,webglRenderDirty:$p,webglRenderScrollShift:Qp,wins:ae,withVideoPictures:ih,writeRefFrameDataUrl:Cu,get activeBackendKind(){return re},set activeBackendKind(e){re=e},get adCurDt(){return Uo},set adCurDt(e){Uo=e},get adCurMask(){return Lr},set adCurMask(e){Lr=e},get adFrameSerial(){return Dr},set adFrameSerial(e){Dr=e},get adMode(){return nr},set adMode(e){nr=e},get adSameAgain(){return Io},set adSameAgain(e){Io=e},get adSettling(){return _a},set adSettling(e){_a=e},get adSlots(){return Ue},set adSlots(e){Ue=e},get adStreamsSeen(){return No},set adStreamsSeen(e){No=e},get adToldSame(){return Bo},set adToldSame(e){Bo=e},get atlasPagesN(){return Qt},set atlasPagesN(e){Qt=e},get canvas(){return $},set canvas(e){$=e},get cb(){return ye},set cb(e){ye=e},get contextAnew(){return Ll},set contextAnew(e){Ll=e},get cssH(){return Tt},set cssH(e){Tt=e},get cssW(){return Gt},set cssW(e){Gt=e},get curH(){return Tr},set curH(e){Tr=e},get curScale(){return Rn},set curScale(e){Rn=e},get curW(){return Er},set curW(e){Er=e},get cutOn(){return Ne},set cutOn(e){Ne=e},get deviceGen(){return yt},set deviceGen(e){yt=e},get dirty(){return At},set dirty(e){At=e},get dirtyTold(){return Ct},set dirtyTold(e){Ct=e},get dirtyWhole(){return et},set dirtyWhole(e){et=e},get donorOfBuf(){return fi},set donorOfBuf(e){fi=e},get donorPlanReady(){return $o},set donorPlanReady(e){$o=e},get dpr(){return fe},set dpr(e){e!==fe&&xi(),fe=e},get drewMissing(){return Wt},set drewMissing(e){Wt=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return Cn},set f32Gen(e){Cn=e},get fallbackLocked(){return _t},set fallbackLocked(e){_t=e},get fastRectOn(){return ks},set fastRectOn(e){ks=e},get firstFrameSubmitted(){return Fd},set firstFrameSubmitted(e){Fd=e},get gadN(){return qo},set gadN(e){qo=e},get glassDrawn(){return li},set glassDrawn(e){li=e},get glassLightAngle(){return Pr},set glassLightAngle(e){Pr=e},get glassSlotsClock(){return Lo},set glassSlotsClock(e){Lo=e},get gn(){return hs},set gn(e){hs=e},get gthrough(){return _s},set gthrough(e){_s=e},get lastB(){return zo},set lastB(e){zo=e},get lastG(){return Go},set lastG(e){Go=e},get lastKept(){return Fr},set lastKept(e){Fr=e},get lastN(){return oi},set lastN(e){oi=e},get lastR(){return Oo},set lastR(e){Oo=e},get missing(){return sn},set missing(e){sn=e},get refFrameName(){return bn},set refFrameName(e){bn=e},get renderBackend(){return Ve},set renderBackend(e){Ve=e},get rendering(){return ga},set rendering(e){ga=e},get shiftCh(){return Vo},set shiftCh(e){Vo=e},get shiftCw(){return Ho},set shiftCw(e){Ho=e},get shiftCx(){return Wi},set shiftCx(e){Wi=e},get shiftCy(){return Ki},set shiftCy(e){Ki=e},get shiftDxPx(){return si},set shiftDxPx(e){si=e},get shiftDyPx(){return ci},set shiftDyPx(e){ci=e},get shiftHas(){return ar},set shiftHas(e){ar=e},get stopped(){return H},set stopped(e){H=e},get streamShows(){return Aa},set streamShows(e){Aa=e},get stripsOn(){return Wc},set stripsOn(e){Wc=e},get underIdx(){return kr},set underIdx(e){kr=e},get underNowN(){return fa},set underNowN(e){fa=e},get underPicked(){return ua},set underPicked(e){ua=e},get underRows(){return dt},set underRows(e){dt=e},get underRowsN(){return Po},set underRowsN(e){Po=e},get veil(){return ee},set veil(e){ee=e},get videoPending(){return _f},set videoPending(e){_f=e},get wgpuFramePipelinesPending(){return lc},set wgpuFramePipelinesPending(e){lc=e},get wgpuLayerGen(){return Ld},set wgpuLayerGen(e){Ld=e},get wgpuPipelinesPending(){return Zf},set wgpuPipelinesPending(e){Zf=e},get wgpuState(){return Re},set wgpuState(e){Re=e},get wgpuWin(){return qe},set wgpuWin(e){qe=e},get winActive(){return te},set winActive(e){te=e}}}function Av(e){Oe&&Oe.destroyWgpuWin(e)}function If(){Oe?Oe.destroyWgpuDevice():(Zf=0,lc=0)}function T_(e,t,r){return Oe?Oe.wgpuUploadRgbaTexture(e,t,r):null}function Mv(e){return Oe?Oe.wgpuUploadBitmapTexture(e):null}function R_(e,t=null){return Oe?Oe.wgpuUploadStream(e,t):!1}function kv(e,t,r){return Oe?Oe.wgpuPutGlyph(e,t,r):!1}function Sv(e,t,r,n,i){return Oe?Oe.wgpuAtlasPut(e,t,r,n,i):!1}function Dv(e){return Oe?Oe.wgpuAtlasResizePages(e):!1}function Fv(e,t,r,n,i,o){return Oe?Oe.wgpuLayerRender(e,t,r,n,i,o):0}function A_(e){return Oe?Oe.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function Lv(e){return Oe?Oe.wgpuSetupPopupWindow(e):!1}function vd(e,t){const n=(t||Le||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const i of[...e.attributes])i&&i.name&&i.name!=="style"&&i.name!=="id"&&i.name!=="class"&&n.setAttribute(i.name,i.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function Pv(){if(kn&&(cancelAnimationFrame(kn),kn=0),na=!1,Mo(),as(),ii){try{cancelAnimationFrame(ii)}catch{}ii=0}for(let e=1;e<nt;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,vc(t.prewarmTimer,t.prewarmIsIdle),wc(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function M_(e,t,r=!1,n=te){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(yr&&yr.size>0){const i=[...yr.entries()];yr.clear();const o=[];for(const[l,s]of i){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&ye&&typeof ye.pointer=="function"){const l=n>0?ae[n]:null,s=()=>{if(!(H||!ye||typeof ye.pointer!="function"))for(let f=0;f<o.length&&!(H||!ye||typeof ye.pointer!="function"||n>0&&(ae[n]!==l||!l||l.closed||l.closing));f++){const[u,d]=o[f];try{ye.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{H||n>0&&(ae[n]!==l||!l||l.closed||l.closing)||Se(n,s)}):s()}}}function Cv(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;Ra(e);const i=e.createTexture();return i?(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||Xs(e)?(e.deleteTexture(i),null):i):null}function Wn(e,t,r=!1){if(_t||H)return!1;const n=re==="webgpu",i=!!(r||Fi);_t=!0,yt++,Cl(),Kc(!0,i),Pv(),If();const o=$;if(t&&o){if(M_(o,Le,i,0),Zt){try{Zt.abort()}catch{}Zt=null}if(er){try{er.disconnect()}catch{}er=null}$=vd(o,Le),ae[0]&&(ae[0].canvas=$)}$l=!1,Jf=!1,Ve=Nc,n&&(Qt=1,Dt=[[0,0]]);try{ti()}catch(l){return a=null,re="none",Fe=e+"+webgl2-failed",Va("none",Fe),x.stop(),Ya("invar:fatal",{backend:"none",reason:Fe,error:l}),!1}if(re="webgl2",Fe=e,Va("webgl2",e),t&&typeof Ha=="function"&&Ha($),n){Ko(),st.clear();for(const s of fn.values())s.prog=null,s.wgpu=null;Ds=null,Jo=null,Zo=null,el=null,tl=null,rl=null,ct=null,Mt=-1,gr();for(const s of Nt.values())s.tex=null,s.wgpuTex=null,s.wgpuView=null,ul(s);const l=yf(a);for(const[s,f]of Ke)if(!(f.state!==1&&!f.lostRecoverable&&!(f.state===0&&(f.bytes||f.blob||f.pdf)))){if(f.state===1&&f.cpuPixels&&f.w>0&&f.h>0&&f.w<=l&&f.h<=l&&f.cpuPixels.byteLength>=f.w*f.h*4){const u=Cv(a,f.w,f.h,f.cpuPixels);if(u){f.cpuPixelsOwned&&(Lt=Math.max(0,Lt-f.cpuPixels.byteLength)),Object.assign(f,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:cs(f.w,f.h),lostRecoverable:!1});continue}}f.gen=(f.gen||0)+1,f.cpuPixelsOwned&&f.cpuPixels&&(Lt=Math.max(0,Lt-f.cpuPixels.byteLength)),Object.assign(f,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Ui.delete(He+":"+s),f.pdf?Xu(s,f):Ef(s,f.bytes||f.blob,f.maxPx)}for(let s=1;s<nt;s++){const f=ae[s];if(!f||f.closed||f.closing)continue;let u=!1;if(Se(s,()=>{try{if(M_($,Le,i,s),Zt){try{Zt.abort()}catch{}Zt=null}if(er){try{er.disconnect()}catch{}er=null}$=vd($,Le),f.canvas=$,ti(),Ko(),Mt=-1,f.texs.clear(),Ed(),typeof Ha=="function"&&Ha($),u=!0}catch(d){x.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),!u){Na(f,!0);try{f.win.close()}catch{}}}Ll=!0,ve&&(i?queueMicrotask(()=>{!H&&ve&&ve(f0,1,0)}):ve(f0,0,0))}else for(const l of Nt.values())l.shown&&!l.tex&&ul(l);return Ya("invar:backend",{backend:"webgl2",fallbackReason:e,gen:yt}),et=!0,pt=!1,x.requestFrame(),!0}function bd(e,t){a=null,re="none",Fe=e,Va("none",Fe),x.stop(),Ya("invar:fatal",{backend:"none",reason:Fe,error:t})}let Ul=null;function k_({warmPipelines:e=!1}={}){if(H)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(Ul)return e?Ul.then(async n=>H?{backend:"none",fallbackReason:"stopped"}:re==="webgpu"&&Re&&Re.backend?(await Re.backend.warmCorePipelines({requireKind0:!0}),H?{backend:"none",fallbackReason:"stopped"}:{backend:re,fallbackReason:Fe}):n):Ul;if(re!=="pending")return e&&re==="webgpu"&&Re&&Re.backend?Re.backend.warmCorePipelines({requireKind0:!0}).then(()=>H?{backend:"none",fallbackReason:"stopped"}:{backend:re,fallbackReason:Fe}):Promise.resolve({backend:re,fallbackReason:Fe});const t=(async()=>{const n=++yt,i=cc();if(i==="webgpu"&&!_t){const A=n0();A&&(_t=!0,Fe=A)}if(i!=="webgpu"||_t){if(Cl(),re==="pending"){try{ti()}catch(A){const b=Fe?Fe+"+webgl2-failed":"webgl2-failed";throw bd(b,A),A}Va("webgl2",Fe),Fe&&Ya("invar:backend",{backend:"webgl2",fallbackReason:Fe,gen:yt})}return H?{backend:"none",fallbackReason:"stopped"}:{backend:re,fallbackReason:Fe}}if(!Nf()){if(!Wn("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:re,fallbackReason:Fe}}const l=dr||E_(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(H)return s&&s.device&&lr(s.device),{backend:"none",fallbackReason:"stopped"};if(_t||yt!==n)return s&&s.device&&lr(s.device),{backend:re,fallbackReason:Fe};if(!s||!s.ok||!Oe){if(s&&s.device&&lr(s.device),!Wn(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:re,fallbackReason:Fe}}const{device:f,surfFmt:u}=s;let d=null;try{d=$.getContext("webgpu")}catch{d=null}if(!d){if(lr(f),!Wn("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:re,fallbackReason:Fe}}$l=!0;let p=null,_=null;const h=typeof f.pushErrorScope=="function"&&typeof f.popErrorScope=="function";let g=!1;const y=f.lost&&typeof f.lost.then=="function"?f.lost.then(A=>({lost:!0,info:A})):new Promise(()=>{});try{h&&(f.pushErrorScope("validation"),f.pushErrorScope("out-of-memory"),f.pushErrorScope("internal"),g=!0),d.configure({device:f,format:u,alphaMode:"premultiplied",usage:vv}),Jf=!0;const A=f.createCommandEncoder();if(f.queue.submit([A.finish()]),g){g=!1;let b=null;const w=new Promise(S=>{b=S,Pl=S}),E=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),T=Number.isFinite(E)&&E>0?E:3e3;let M=0;const k=new Promise(S=>{M=setTimeout(()=>{M=0,S({timedOut:!0})},T)}),D=Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]);D.catch(()=>{});try{const S=await Promise.race([D.then(P=>({errs:P})),y,w,k]);if(!(S&&S.cancelled)){if(S&&S.timedOut)p="wgpu-init-scope-timeout";else if(S&&S.lost)_="wgpu-lost-before-frame:"+(S.info&&S.info.reason||"unknown");else if(S&&S.errs){const P=S.errs.find(Boolean);P&&(p="wgpu-init-scope-error:"+(P.message||String(P)))}}}finally{M&&(clearTimeout(M),M=0),Pl===b&&(Pl=null)}}}catch{g&&(g=!1,Promise.all([f.popErrorScope(),f.popErrorScope(),f.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(H)return lr(f),{backend:"none",fallbackReason:"stopped"};if(_t||yt!==n)return lr(f),{backend:re,fallbackReason:Fe};if(p||_){if(lr(f),!Wn(p||_,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:re,fallbackReason:Fe}}const m=n;let v=null;try{$f=Math.min(256,(f.limits&&f.limits.maxTextureArrayLayers)|0||256),v=Oe.createWebGPUBackend(s)}catch{if(lr(f),!Wn("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:re,fallbackReason:Fe}}Re=v.state,l&&l.device===f&&(l.device=null),qe={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=qe),Ve=v,f.lost&&typeof f.lost.then=="function"&&f.lost.then(A=>{H||f.__invarDestroyed||A&&A.reason==="destroyed"||yt!==m||re!=="webgpu"||Se(0,()=>Wn("wgpu-device-lost:"+(A&&A.reason||"unknown"),!0))}).catch(()=>{}),Va("webgpu",null),Ya("invar:backend",{backend:"webgpu",fallbackReason:null,gen:yt});for(const A of Nt.values())A.shown&&!A.wgpuTex&&ul(A);return e?await v.warmCorePipelines({requireKind0:!0}):v.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),H?{backend:"none",fallbackReason:"stopped"}:{backend:re,fallbackReason:Fe}})();Ul=t;const r=()=>{Ul===t&&(Ul=null)};return t.then(r,r),t}x.run=(e,t,r,n,i,o)=>{document.title=e,$=document.getElementById("c"),Bn&&$&&$.style&&($.style.zIndex="1"),$e=document.getElementById("ime"),$e&&$e.style&&($e.style.whiteSpace="pre",$e.style.overflowWrap="normal",$e.style.pointerEvents="none",$e.style.tabSize="8"),cr=Zh(document,$e),ll("graphics");let s=cc()==="webgpu"&&!_t,f=null;if(s){const d=n0();d?(_t=!0,Fe=d,s=!1,f=d):Nf()||(_t=!0,Fe="wgpu-unsupported",s=!1,f="wgpu-unsupported")}let u=null;if(!s){Cl();try{ti()}catch(d){bd(f?f+"+webgl2-failed":"webgl2-failed",d);return}Va(Ve.kind,Fe),Fe&&Ya("invar:backend",{backend:"webgl2",fallbackReason:Fe,gen:yt});for(const d of Nt.values())d.shown&&!d.tex&&ul(d)}n_(),be.size&&Bu(),qv(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:s0,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:Zt,rebindCanvasEl:Ha,activePointers:yr},window.addEventListener("pagehide",()=>{for(let d=1;d<nt;d++){const p=ae[d];if(p&&!p.closed){Na(p,!1);try{p.win.close()}catch{}}}}),Hf=0,ye={frame:t,pointer:r,wheel:n,key:(d,p)=>{Hf=p,i(d,p)},text:o},window.__mb=ye,u0(),ll("firstFrame"),s?(u=k_({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([xh,u]).then(()=>{H||re==="none"||re==="pending"||(Li=!0,x.requestFrame())})):xh.then(()=>{H||re==="none"||(Li=!0,x.requestFrame())})};const Uv=17,S_=new Map;function Nv(e){Object.assign(e,{canvas:$,gl:a,vs:Tn,vsAd:Hr,prog:jf,progs:ft,progFlat:Xa,ufVp:ql,progRect:jn,urVp:Xl,urScale:Wl,urTop:Kl,urBlur:Hl,progGen:wt,progNow:rt,postProgs:$n,adProg:Fn,adPeakProg:Ln,vao:Qn,quadBuf:ic,instTex:Vr,instTexRows:xo,blCompTex:vo,glBound:Vl,maxTex2d:sa,atlasTex:$t,standTex:Ee,ta:$e,pw:cr,U:o0,ADU:Sr,ADPU:da,extParallel:bo,pvs:wo,progsAll:yo,glGen:wr,prewarmQueued:Wa,prewarmTimer:Jn,prewarmIsIdle:Ka,prewarmInFlight:Te,prewarmPlan:Me,prewarmPolls:Ft,prewarmNeedIdle:Zn,prewarmTarget:Qr,shaderWaitRaf:Jt,shaderWaitStart:Bt,shaderWaitReadyCount:Si,shaderWaitHidden:ea,shaderDeferred:Ot,presentedOnce:Di,lastPresentAt:Yl,startNeededGen:Jr,startNeededScale:ja,startNeededPending:Et,pendingFences:$a,pendingProgs:gt,pendingFlat:Yr,pendingRect:jr,pendingPostProgs:$r,pendingAd:fr,pendingAdPeak:ur,cssW:Gt,cssH:Tt,dpr:fe,curW:Er,curH:Tr,curScale:Rn,rectLeft:Ql,rectTop:Jl,rectValid:ta,sizeDirty:Eo,sizeObserver:er,lv:ie,lvW:oa,lvH:la,bdTex:Qe,lensLv:ot,lensW:rn,lensH:nn,lensOx:Gi,lensOy:zi,lensVpW:ri,lensVpH:ni,lensPh:ai,blTex:Ar,blFb:rr,blW:fs,blH:us,blPy:Ae,blPyW:an,blPyH:on,blPyCache:Mr,glassSlots:ut,glassSlotsClock:Lo,glassFrameSeq:ps,adTex:pa,adFb:ma,adPeakTex:ha,adPeakFb:qi,adCur:Xi,adSlots:Ue,veil:ee,adLastTime:Co,adFrameSerial:Dr,adSettling:_a,adRaf:ii,adStreamsSeen:No,adSameAgain:Io,lastN:oi,lastR:Oo,lastG:Go,lastB:zo,lastKept:Fr,f32:c,cv:_e,cv2:je,cvOk:pt,ufVpW:ws,ufVpH:ys,target:Ge,dirty:At,dirtyWhole:et,dirtyTold:Ct,shiftHas:ar,shiftCx:Wi,shiftCy:Ki,shiftCw:Ho,shiftCh:Vo,shiftDxPx:si,shiftDyPx:ci,missing:sn,drewMissing:Wt,cutOn:Ne,glassLightAngle:Pr,uploadedFor:Mt,imeActive:so,composing:qn,compHasData:Ca,imeX:Ml,imeY:Ff,imeH:Lf,imePendingPos:Xn,taHad:vi,imeKind:Qs,viewLayer:Bn,under:Ea,coverBoxes:hn,takePresses:Dl,doc:Le,hostWin:ra,glassIdle:Xo,wgpuWin:qe,canvasAbort:Zt,rebindCanvasEl:Ha,activePointers:yr})}function Iv(e){({canvas:$,gl:a,vs:Tn,vsAd:Hr,prog:jf,progs:ft,progFlat:Xa,ufVp:ql,progRect:jn,urVp:Xl,urScale:Wl,urTop:Kl,urBlur:Hl,progGen:wt,progNow:rt,postProgs:$n,adProg:Fn,adPeakProg:Ln,vao:Qn,quadBuf:ic,instTex:Vr,instTexRows:xo,blCompTex:vo,glBound:Vl,maxTex2d:sa,atlasTex:$t,standTex:Ee,ta:$e,pw:cr,U:o0,ADU:Sr,ADPU:da,extParallel:bo,pvs:wo,progsAll:yo,glGen:wr,prewarmQueued:Wa,prewarmTimer:Jn,prewarmIsIdle:Ka,prewarmInFlight:Te,prewarmPlan:Me,prewarmPolls:Ft,prewarmNeedIdle:Zn,prewarmTarget:Qr,shaderWaitRaf:Jt,shaderWaitStart:Bt,shaderWaitReadyCount:Si,shaderWaitHidden:ea,shaderDeferred:Ot,presentedOnce:Di,lastPresentAt:Yl,startNeededGen:Jr,startNeededScale:ja,startNeededPending:Et,pendingFences:$a,pendingProgs:gt,pendingFlat:Yr,pendingRect:jr,pendingPostProgs:$r,pendingAd:fr,pendingAdPeak:ur,cssW:Gt,cssH:Tt,dpr:fe,curW:Er,curH:Tr,curScale:Rn,rectLeft:Ql,rectTop:Jl,rectValid:ta,sizeDirty:Eo,sizeObserver:er,lv:ie,lvW:oa,lvH:la,bdTex:Qe,lensLv:ot,lensW:rn,lensH:nn,lensOx:Gi,lensOy:zi,lensVpW:ri,lensVpH:ni,lensPh:ai,blTex:Ar,blFb:rr,blW:fs,blH:us,blPy:Ae,blPyW:an,blPyH:on,blPyCache:Mr,glassSlots:ut,glassSlotsClock:Lo,glassFrameSeq:ps,adTex:pa,adFb:ma,adPeakTex:ha,adPeakFb:qi,adCur:Xi,adSlots:Ue,veil:ee,adLastTime:Co,adFrameSerial:Dr,adSettling:_a,adRaf:ii,adStreamsSeen:No,adSameAgain:Io,lastN:oi,lastR:Oo,lastG:Go,lastB:zo,lastKept:Fr,f32:c,cv:_e,cv2:je,cvOk:pt,ufVpW:ws,ufVpH:ys,target:Ge,dirty:At,dirtyWhole:et,dirtyTold:Ct,shiftHas:ar,shiftCx:Wi,shiftCy:Ki,shiftCw:Ho,shiftCh:Vo,shiftDxPx:si,shiftDyPx:ci,missing:sn,drewMissing:Wt,cutOn:Ne,glassLightAngle:Pr,uploadedFor:Mt,imeActive:so,composing:qn,compHasData:Ca,imeX:Ml,imeY:Ff,imeH:Lf,imePendingPos:Xn,taHad:vi,imeKind:Qs,viewLayer:Bn,under:Ea,coverBoxes:hn,takePresses:Dl,doc:Le,hostWin:ra,glassIdle:Xo,wgpuWin:qe,canvasAbort:Zt,rebindCanvasEl:Ha,activePointers:yr}=e)}function wd(e){if(e===te)return!0;const t=ae[e],r=ae[te];return!t||!r||e!==0&&t.closed?!1:(Nv(r),Iv(t),te=e,!0)}function Se(e,t){if(e===te)return t();const r=te;if(wd(e))try{return t()}finally{wd(r)}}const Xr=()=>te===0||!ae[0]?a:ae[0].gl,yi=e=>{const t=e>0&&e<nt?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},D_=()=>it<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function F_(e,t,r,n,i){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),i===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,i);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),s}function yd(){const e=a.createTexture();return e?(a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),e):null}function Bv(e,t,r){if(!e||!a)return null;let n=e.texs.get(t);if(t>qr&&t<=We){if(!r.shown)return null;const d=r.shownGen||0;if(n&&n.gen===d)return n.tex;if(a.isContextLost&&a.isContextLost())return null;if(a.activeTexture(a.TEXTURE1),!n){const p=yd();if(!p)return null;n={tex:p,gen:-1},e.texs.set(t,n)}return a.bindTexture(a.TEXTURE_2D,n.tex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r.shown),n.gen=d,n.tex}if(n)return n.tex||null;if(a.isContextLost&&a.isContextLost())return null;const i=F_(ae[0].gl,r.tex,r.w,r.h);if(!i)return null;const o=yf(a);let l=r.w,s=r.h,f=i;if(l>o||s>o){const d=o/Math.max(l,s);l=Math.max(1,Math.min(o,Math.round(r.w*d))),s=Math.max(1,Math.min(o,Math.round(r.h*d)));const p=a,_=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1};e.texs.set(t,h);const g=()=>!e.closed&&e.texs.get(t)===h&&$i(t)===r&&r.tex===_;return zu(i,r.w,r.h,l,s,g).then(y=>{if(!y||!g()){e.texs.get(t)===h&&e.texs.delete(t);return}const m=e.gl||p;if(!m||m.isContextLost&&m.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{m.activeTexture(m.TEXTURE1),Ra(m);const v=m.createTexture();if(!v){e.texs.get(t)===h&&e.texs.delete(t);return}if(m.bindTexture(m.TEXTURE_2D,v),m.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),m.pixelStorei(m.UNPACK_ALIGNMENT,4),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,l,s,0,m.RGBA,m.UNSIGNED_BYTE,y),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAG_FILTER,m.LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),m.generateMipmap(m.TEXTURE_2D),Xs(m)||m.isContextLost&&m.isContextLost()){m.deleteTexture(v),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=v,h.pending=!1,e.cvOk=!1,e.glassSlots){const A=Math.fround(t);for(let b=0;b<br;b++)xs(e.glassSlots[b],A)&&(e.glassSlots[b].valid=!1,e.glassSlots[b].refs=null)}x.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}a.activeTexture(a.TEXTURE1),Ra(a);const u=yd();return u?(a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,l,s,0,a.RGBA,a.UNSIGNED_BYTE,f),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D),Xs(a)||a.isContextLost&&a.isContextLost()?(a.deleteTexture(u),null):(e.texs.set(t,{tex:u,gen:0}),u)):null}function Ei(e){if(Mn)for(let t=1;t<nt;t++){const r=ae[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===te?a:r.gl).deleteTexture(n.tex)}catch{}}}function Ed(){if(!(!ae[0]||!ae[0].atlasTex||!$t))for(let e=0;e<Dt.length&&e<Qt;e++){const[t,r]=Dt[e];if(!t||!r)continue;const n=F_(ae[0].gl,ae[0].atlasTex,t,r,e);n&&(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,$t),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,a.RGBA,a.UNSIGNED_BYTE,n))}}function Na(e,t){if(e.closed)return;te===e.wid&&wd(0),e.closed=!0;for(const[n,i]of sl)i.owner===e.wid&&sl.delete(n);Mn--;try{const n=e.win.innerWidth,i=e.win.innerHeight;e.role&&n>0&&i>0&&S_.set(e.role,{w:n,h:i,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,e.wgpuWin&&(Av(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const i of[e.atlasTex,e.standTex])i&&r.deleteTexture(i);for(const i of e.lv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.lensLv||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blPy||[])r.deleteTexture(i.t),r.deleteFramebuffer(i.fb);for(const i of e.blTex||[])i&&r.deleteTexture(i);for(const i of e.blFb||[])i&&r.deleteFramebuffer(i);for(const i of e.glassSlots||[])i.bt&&(r.deleteFramebuffer(i.bfb),r.deleteTexture(i.bt));for(const i of e.adFb||[])i&&r.deleteFramebuffer(i);for(const i of e.adTex||[])i&&r.deleteTexture(i);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const i of e.progs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.postProgs||[])i&&i.p&&r.deleteProgram(i.p);for(const i of e.pendingProgs||[])Rr(i,r);for(const i of e.pendingPostProgs||[])Rr(i,r);is(e.pendingFences,r);for(const i of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Rr(i,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Rr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const i of e.veil.fb)i&&r.deleteFramebuffer(i);for(const i of e.veil.tex)i&&r.deleteTexture(i)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const i of e.vsAd.values())r.deleteShader(i);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}vc(e.prewarmTimer,e.prewarmIsIdle),wc(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(En).fill(null),postProgs:new Array(Kr+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Kr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(En).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Yf(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:z0(),veil:Pc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(L),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of be.values())n.wid===e.wid&&(to(n)&&cl(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(!t){ae[e.wid]===e&&(ae[e.wid]=null),x.tellState&&x.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),ve&&ve(Uv,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame()})}function Ov(){for(let e=1;e<nt;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Na(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(()=>L_(t))}}}function L_(e){if(e.pending=!1,e.raf=0,!(H||e.closed||e.closing)){if(e.win.closed){Na(e,!0);return}!Li||!ye||window.__done!==void 0||Se(e.wid,()=>{u0(),Fi=!0,Vh();const t=performance.now();e.wake.at=-1,Ja=t;try{ye.frame(Gt,Math.max(1,Tt),fe,t)}finally{Ja=-1,Fi=!1}})}}function Gv(e){if(!D_()||!ae[0]||!ye||re==="pending"||re==="none")return 0;let t=1;for(;t<nt&&ae[t];)t++;if(t>=nt)return 0;let r={};if(e.startsWith("{"))try{const D=JSON.parse(e);D&&typeof D=="object"&&(r=D)}catch{}if(r&&r.overlay===!0)return 0;const n=D=>typeof D=="number"&&D>0&&Number.isFinite(D)?Math.round(D):0,i=typeof r.role=="string"?r.role:"",o=i?S_.get(i):null,l=o?o.w:n(r.w)||Math.round(Gt||900),s=o?o.h:n(r.h)||Math.round(Tt||700),f=n(r.minW),u=n(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let D=1;D<nt;D++){const S=yi(D);if(!(!S||!i||S.role!==i))try{d=S.win.screenX+28,p=S.win.screenY+28}catch{}}const _=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let h=null;try{h=window.open("about:blank","",`popup=yes,width=${l},height=${s}${_}`)}catch{h=null}if(!h)return 0;let g=null;try{g=h.document}catch{g=null}if(!g||!g.body){try{h.close()}catch{}return 0}const y=ae[0],m=document;let v="";try{v=window.getComputedStyle(m.body).backgroundColor||""}catch{v=""}g.title=String(r.title||m.title||"");const A=g.createElement("style");A.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${v||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(g.head||g.documentElement).appendChild(A);const b=g.createElement("canvas"),w=g.createElement("textarea"),E=te===0?$e:y.ta;for(const D of E&&E.attributes?[...E.attributes]:[])D.name!=="id"&&D.name!=="style"&&w.setAttribute(D.name,D.value);g.body.appendChild(b),g.body.appendChild(w);const T=Zh(g,w),M={wid:t,win:h,role:i,minW:f,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},texs:new Map,canvas:b,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(En).fill(null),postProgs:new Array(Kr+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Kr+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(En).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:w,pw:T,U:{},cssW:0,cssH:0,dpr:h.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:Yf(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:z0(),veil:Pc(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(L*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:g,hostWin:h,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map};ae[t]=M,Mn++;let k=!1;if(Se(t,()=>{try{if(re==="webgpu"){if(!Lv(M))throw new Error("WebGPU popup context setup failed")}else ti(),Ed();n_(h,t),zv(M),k=!0}catch(D){x.log("window "+t+": "+D)}}),!k){Na(M,!1);try{h.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function zv(e){const t=e.win,r=e.wid,n=l=>{Il=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{Il=0});const i=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",i),t.addEventListener("blur",i);try{e.doc.addEventListener("visibilitychange",i)}catch{}t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(Bf=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",dh),t.addEventListener("message",ph);const o=()=>{e.closed||Na(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const Nl=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=Nl(document);for(let t=1;t<nt;t++){const r=yi(t);r&&(e|=Nl(r.doc))}return e},x.windowsSaid=()=>{let e=String(Nl(document));for(let t=1;t<nt;t++){const r=yi(t);r&&(e+=","+t+":"+Nl(r.doc))}return e},x.windows=(e,t,r)=>{if(e===0)return D_()?1:0;if(e===1)return Gv(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=yi(t);if(!n)return 0;if(n.win.closed)return Na(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=yi(t);return n?(n.closing=!0,queueMicrotask(()=>{Na(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return te;if(e===5){const n=t<0?te:t,i=String(r||"");if(n===0)return document.title=i,1;const o=yi(n);if(!o)return 0;try{o.doc.title=i}catch{return 0}return 1}if(e===8){if(t===0)return 8|Nl(document);const n=yi(t);return n?8|Nl(n.doc):0}return 0};let Il=0,Bf=null,Td=0;const Rd=new Map;x.modsHeld=()=>Il,x.nonModKeysHeld=()=>{let e=0;for(const t of Rd.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>Td;let Bl=null,P_="0,0,0,0",C_=!1;function Of(){if(!Bl&&document.body&&document.body.appendChild){Bl=document.createElement("div");const s=Bl.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(Bl)}if(!Bl||!window.getComputedStyle)return;const e=window.getComputedStyle(Bl),t=s=>{const f=parseFloat(s);return f>0?f:0},r=t(e.paddingTop),n=t(e.paddingRight),i=t(e.paddingLeft),o=Gf()>0?0:t(e.paddingBottom),l=[r,o,i,n].join(",");l!==P_&&(P_=l,x.post("system",JSON.stringify({bars:{top:r,bottom:o,left:i,right:n}})))}x.barsNow=Of;const U_=()=>location.pathname+location.search+location.hash;x.historyLocation=U_,x.historyPush=e=>{history.pushState(null,"",e)},x.historyReplace=e=>{history.replaceState(null,"",e)},x.historyBack=()=>{history.back()},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>q_,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function qv(){const e=n=>{Il=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{Il=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&(Bf=n,n.preventDefault())},{capture:!0});const r=()=>{Of()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{x.post("history",JSON.stringify({location:U_()}))}),C_=!0,Of()}x.renderInit=(e,t,r)=>{yt++,Cl(),If(),ga=!0,$=document.getElementById("c"),$l&&$&&($=vd($,Le),ae[0]&&(ae[0].canvas=$)),Bn&&$&&$.style&&($.style.zIndex="1"),$l=!1,Jf=!1,Gt=e,Tt=t,fe!==r&&xi(),fe=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",_t=!0,Ve=Nc;try{ti()}catch(n){throw bd("webgl2-failed",n),n}Va(Ve.kind,null)},x.renderInitAsync=async(e,t,r)=>(ga=!0,$=document.getElementById("c"),Bn&&$&&$.style&&($.style.zIndex="1"),Gt=e,Tt=t,fe!==r&&xi(),fe=r,$.width=Math.round(e*r),$.height=Math.round(t*r),$.style.width=e+"px",$.style.height=t+"px",re==="webgpu"&&qe&&(qe.cvOk=!1,qe.swapOk=!1,Fr=!1),k_({warmPipelines:!0})),x.renderPixels=()=>Ve.readCanvasRgba(),x.renderPixelsAsync=async()=>Ve.kind==="webgpu"&&typeof Ve.readCanvasRgbaAsync=="function"?Ve.readCanvasRgbaAsync():Ve.readCanvasRgba(),x.renderInfo=()=>Ve.info(),x.renderGrabOf=(e,t,r,n)=>{const i=n*L,o=c;c=new Float32Array(i+L),c.set(e.subarray(0,i));try{const l=Hi(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=o}};let Ti=!1;x.keyCatch=e=>{Ti=!!e};function Gf(){if(te!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Tt-e.height-e.offsetTop;return t>=1?t:0}x.imeInset=Gf;const N_=1<<30,Xv=32<<20,Wv=16*1024*1024,Kn=new Map;let Kv=1,Ad=null;const Ri=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function Hv(e){if(e.type==="image/png")return e.size<=N_?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Xv)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>Wv)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(i=>r.toBlob(i,"image/png"));return n?n.size<=N_?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=Kv++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};Kn.set(e,t);const r=Ad;return Ad=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const i of r.files)i.size>1024*1024*1024||t.files.push([i.name||(i.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await i.arrayBuffer())])}else if(n&&n.read)for(const i of await n.read()){i.types.includes("text/plain")&&(t.text=await(await i.getType("text/plain")).text());const o=i.types.find(l=>l.startsWith("image/"));if(o)try{const[l,s]=await Hv(await i.getType(o));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Pe(t1,e,1),x.requestFrame()})(),e},x.clipState=e=>Kn.has(e)?Kn.get(e).state:-1,x.clipPicture=e=>(Kn.get(e)||{}).picture||0,x.clipText=e=>(Kn.get(e)||{}).text||"",x.clipPng=e=>(Kn.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(Kn.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(Kn.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(Kn.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{Kn.delete(e)},x.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Ai=null,Md=!1;x.keepAwake=e=>{Md=!!e,e&&!Ai&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Md){t.release();return}Ai=t,t.addEventListener("release",()=>{Ai===t&&(Ai=null)})}).catch(()=>{}):!e&&Ai&&(Ai.release().catch(()=>{}),Ai=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Md&&!Ai&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,fc()&&Nf()&&E_()})();
